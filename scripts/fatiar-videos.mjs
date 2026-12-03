#!/usr/bin/env node
/**
 * fatiar-videos.mjs — corta os videos do pitch em amostras, por grupos, e otimiza o espaco.
 *
 * Por que (decisao do dono, 03/12/2026): os clipes sao a unica "gravacao" que existe.
 * Virtualizar o cenario real e fazer deles amostras: um conjunto de quadros com o
 * tempo e o tamanho, que serve de textura e de referencia para o layout de engenharia
 * de producao, e que o simulador 3D consome sem rede.
 *
 * O que este script faz:
 *   - descobre os videos de uma pasta e mede cada um (ffprobe: duracao, fps, resolucao);
 *   - corta as amostras **por grupo**: cada video da uma pasta com os seus quadros e
 *     uma folha de contacto (a grelha com tudo);
 *   - descarta as amostras quase iguais: numa camara parada, a maioria dos quadros e o
 *     mesmo quadro. O descarte e por assinatura (a media de um bloco 8x8 em tons de
 *     cinzento), nao por nome — e o numero de descartes fica no relatorio;
 *   - otimiza o espaco: JPEG com qualidade controlada, largura alvo, metadados
 *     removidos e um orcamento total em megabytes que se respeita;
 *   - nomeia as amostras com a palavra-chave do video — a mesma que o importador do
 *     simulador le para saber a zona e o estado (antes/depois).
 *
 * Contrato: sem dependencias (so os binarios ffmpeg e ffprobe) e Node do repo.
 *
 * Uso:
 *   node scripts/fatiar-videos.mjs --entrada <pasta> --saida <pasta> [opcoes]
 *   node scripts/fatiar-videos.mjs --ajuda
 */

import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { cpus } from 'node:os'
import {
  existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync,
} from 'node:fs'
import { basename, extname, join, relative, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const exec = promisify(execFile)
const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const EXTENSOES = new Set(['.mp4', '.mov', '.mkv', '.webm', '.m4v', '.avi'])

/**
 * As mesmas palavras-chave que o importador do simulador le
 * (docs/privado/produto/planta-3d/importar-frames.mjs): a palavra no nome do
 * ficheiro decide a zona da cena e o estado antes/depois. A ordem importa — e a
 * do importador, para o nome gerado cair na mesma zona.
 */
const ZONAS = {
  'galpao-b': 'g-b', 'galpaob': 'g-b', 'b': 'g-b', 'chao-azul': 'g-b', 'chão-azul': 'g-b',
  'bancada': 'bancada', 'bancadas': 'bancada', 'peca': 'estoque', 'peça': 'estoque',
  'bin': 'estoque', 'bins': 'estoque', 'estoque': 'estoque', 'lousa': 'adm',
  'planilha': 'adm', 'escritorio': 'adm', 'escritório': 'adm',
  'fila': 'quadros', 'mecanismo': 'quadros', 'painel': 'quadros',
  'cronometro': 'testes', 'cronômetro': 'testes', 'garantia': 'exp', 'laudo': 'exp',
  'skid': 'exp', 'cadeia': 'geral', 'hero': 'exp', 'geral': 'geral',
}

/** Onde vive o mapa de video para zona: a fonte unica do mapeamento. */
export const ZONAS_MANIFESTO = 'docs/pitch/video-story/zonas.json'

/**
 * O mapa: ficheiro de video -> {chave, zona, estado, fatiado, ancora, evidencia}.
 * A palavra-chave do nome do ficheiro era o unico registo; o mapa fecha a lacuna
 * dos clips que nao a traziam no nome (10 dos 13). Sem o ficheiro, o fatiador
 * continua a trabalhar pela palavra do nome.
 */
export function carregarZonas(ficheiro) {
  if (!existsSync(ficheiro)) return { ficheiro: null, videos: {} }
  const j = JSON.parse(readFileSync(ficheiro, 'utf8'))
  return { ficheiro, videos: j.videos || {} }
}

/** O registo do mapa para um video (pelo nome, com ou sem extensao). */
export function registoDe(indice, nome) {
  if (!indice || !indice.videos) return null
  const base = basename(nome)
  return indice.videos[base] || indice.videos[basename(base, extname(base))] || null
}

const ESTADO_POR = {
  'galpao-b': 'antes', 'galpaob': 'antes', 'b': 'antes', 'chao-azul': 'antes', 'chão-azul': 'antes',
  'bancada': 'antes', 'bancadas': 'antes', 'peca': 'antes', 'peça': 'antes', 'bin': 'antes',
  'bins': 'antes', 'estoque': 'antes', 'lousa': 'antes', 'planilha': 'antes', 'escritorio': 'antes',
  'escritório': 'antes', 'fila': 'depois', 'mecanismo': 'depois', 'painel': 'depois',
  'cronometro': 'depois', 'cronômetro': 'depois', 'garantia': 'depois', 'laudo': 'depois',
  'skid': 'depois', 'cadeia': 'depois', 'hero': 'depois', 'geral': 'depois',
}

/* --------------------------------------------------------------- opcoes -- */

export function opcoes(argv) {
  const o = {
    entrada: 'docs/pitch/video-story/output',
    zonas: ZONAS_MANIFESTO,
    saida: 'docs/privado/produto/planta-3d/samples',
    fps: 0.5,
    largura: 1280,
    qualidade: 4,
    limiar: 4,
    orcamento: 32,
    grupos: Math.min(4, Math.max(1, cpus().length - 1)),
    folhas: true,
    so: '',
    ajuda: false,
  }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    const v = () => argv[++i]
    if (a === '--entrada') o.entrada = v()
    else if (a === '--zonas') o.zonas = v()
    else if (a === '--saida') o.saida = v()
    else if (a === '--fps') o.fps = Number(v())
    else if (a === '--largura') o.largura = Number(v())
    else if (a === '--qualidade') o.qualidade = Number(v())
    else if (a === '--limiar') o.limiar = Number(v())
    else if (a === '--orcamento') o.orcamento = Number(v())
    else if (a === '--grupos') o.grupos = Number(v())
    else if (a === '--so') o.so = v()
    else if (a === '--sem-folhas') o.folhas = false
    else if (a === '--ajuda' || a === '-h') o.ajuda = true
    else throw new Error('opcao desconhecida: ' + a)
  }
  return o
}

export const AJUDA = [
  'fatiar-videos.mjs — corta os videos em amostras, por grupos',
  '',
  '  --entrada <pasta>    videos de entrada          (predefinido: docs/pitch/video-story/output)',
  '  --zonas <ficheiro>   mapa de video para zona    (predefinido: docs/pitch/video-story/zonas.json)',
  '  --saida <pasta>      onde ficam as amostras     (predefinido: docs/privado/produto/planta-3d/samples)',
  '  --fps <n>            amostras por segundo        (predefinido: 0.5)',
  '  --largura <n>        largura do JPEG            (predefinido: 1280)',
  '  --qualidade <n>      q:v do ffmpeg, 2 a 31     (predefinido: 4; menor = melhor e maior)',
  '  --limiar <n>         descarte de quadros iguais, 0 a 255 (predefinido: 4)',
  '  --orcamento <MB>     orcamento total de bytes   (predefinido: 32)',
  '  --grupos <n>         videos fatiados em paralelo (predefinido: ate 4)',
  '  --so <texto>         fatiar so os videos cujo nome contem este texto',
  '  --sem-folhas         nao gerar a folha de contacto',
].join('\n')

/* -------------------------------------------------------------- ferramen -- */

/** A palavra-chave do nome do video — a mesma que o importador do simulador le. */
export function chaveDe(nome, indice) {
  const registo = registoDe(indice, nome)
  if (registo && registo.chave) return registo.chave
  const n = basename(nome, extname(nome)).toLowerCase()
  for (const chave of Object.keys(ZONAS)) {
    if (n.includes(chave)) return chave
  }
  return 'geral'
}

export function zonaDe(chave) {
  return ZONAS[chave] || 'geral'
}

export function estadoDe(chave) {
  return ESTADO_POR[chave] || 'depois'
}

export function descobrir(raiz, filtro) {
  const out = []
  const andar = (dir, nivel) => {
    let entradas
    try { entradas = readdirSync(dir, { withFileTypes: true }) } catch (e) { return }
    for (const e of entradas) {
      const p = join(dir, e.name)
      if (e.isDirectory()) {
        if (nivel < 2) andar(p, nivel + 1)
      } else if (EXTENSOES.has(extname(e.name).toLowerCase())) {
        if (!filtro || e.name.toLowerCase().includes(filtro.toLowerCase())) out.push(p)
      }
    }
  }
  if (existsSync(raiz)) andar(raiz, 0)
  return out.sort()
}

async function correr(binario, args, buffer) {
  const opcoes = { maxBuffer: 128 * 1024 * 1024, encoding: buffer ? 'buffer' : 'utf8' }
  return exec(binario, args, opcoes)
}

export async function medir(caminho) {
  const r = await correr('ffprobe', [
    '-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', caminho,
  ])
  const j = JSON.parse(r.stdout.toString('utf8'))
  const v = (j.streams || []).find((s) => s.codec_type === 'video')
  if (!v) return null
  const p = String(v.r_frame_rate || '25/1').split('/').map(Number)
  return {
    duracao: Number(j.format.duration) || 0,
    bytes: Number(j.format.size) || 0,
    largura: Number(v.width) || 0,
    altura: Number(v.height) || 0,
    fps: p[1] ? p[0] / p[1] : p[0] || 25,
    frames: Number(v.nb_frames) || 0,
  }
}

/**
 * A assinatura de cada amostra: um bloco 8x8 em tons de cinzento (64 bytes).
 * Duas assinaturas quase iguais sao o mesmo quadro, visto de outra letra.
 */
export async function assinaturas(caminho, fps) {
  const r = await correr('ffmpeg', [
    '-v', 'error', '-i', caminho,
    '-vf', 'fps=' + fps + ',scale=8:8,format=gray',
    '-f', 'rawvideo', '-pix_fmt', 'gray', '-',
  ], true)
  const buf = r.stdout
  const n = Math.floor(buf.length / 64)
  const out = []
  for (let i = 0; i < n; i++) out.push(buf.slice(i * 64, i * 64 + 64))
  return out
}

/** Distancia media entre duas assinaturas (0 = igual, 255 = oposto). */
export function distancia(a, b) {
  let s = 0
  for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i])
  return s / a.length
}

export async function extrair(caminho, pasta, fps, largura, qualidade) {
  mkdirSync(pasta, { recursive: true })
  const alvo = join(pasta, '%03d.jpg')
  await correr('ffmpeg', [
    '-v', 'error', '-i', caminho,
    '-vf', 'fps=' + fps + ',scale=' + largura + ':-2',
    '-q:v', String(qualidade),
    '-map_metadata', '-1',
    alvo,
  ])
  return readdirSync(pasta).filter((f) => f.toLowerCase().endsWith('.jpg')).sort()
}

export async function folha(caminho, destino, fps, cols) {
  await correr('ffmpeg', [
    '-v', 'error', '-i', caminho,
    '-vf', 'fps=' + fps + ',scale=320:-2,tile=' + cols + 'x3:padding=4:margin=4:color=black',
    '-frames:v', '1', '-q:v', '3', '-map_metadata', '-1', destino,
  ])
  return existsSync(destino)
}

/* --------------------------------------------------------------- processo -- */

async function processar(video, op, orcamentoRestante, indice) {
  const nome = basename(video, extname(video))
  const registo = registoDe(indice, nome)
  const chave = chaveDe(nome, indice)
  const info = await medir(video)
  if (!info) return { erro: 'sem stream de video: ' + video }

  const dir = join(op.saida, nome)
  const assin = await assinaturas(video, op.fps)
  const extraidos = await extrair(video, dir, op.fps, op.largura, op.qualidade)

  let ultimo = null
  const guardados = []
  let descartadas = 0
  for (let i = 0; i < extraidos.length; i++) {
    const a = assin[i]
    if (a && ultimo && distancia(a, ultimo) < op.limiar) {
      rmSync(join(dir, extraidos[i]), { force: true })
      descartadas++
      continue
    }
    if (a) ultimo = a
    const novo = chave + '-' + String(guardados.length + 1).padStart(2, '0') + '.jpg'
    renameSync(join(dir, extraidos[i]), join(dir, novo))
    guardados.push({ ficheiro: novo, origem: extraidos[i], indice: i })
  }

  const amostras = guardados.map((g, i) => ({
    ficheiro: g.ficheiro,
    t: Number(((g.indice + 0.5) / op.fps).toFixed(2)),
    bytes: statSync(join(dir, g.ficheiro)).size,
    zona: zonaDe(chave),
    estado: estadoDe(chave),
  }))

  const bytes = amostras.reduce((s, a) => s + a.bytes, 0)
  let folhaFich = null
  if (op.folhas) {
    const destino = join(dir, 'folha.jpg')
    if (await folha(video, destino, op.fps, 4)) folhaFich = 'folha.jpg'
  }

  return {
    video: relative(RAIZ, video).split('\\').join('/'),
    nome,
    chave,
    zona: zonaDe(chave),
    estado: estadoDe(chave),
    evidencia: (registo && registo.evidencia) || null,
    duracao: info.duracao,
    fps: info.fps,
    resolucao: info.largura + 'x' + info.altura,
    bytesOrigem: info.bytes,
    amostras,
    descartadas,
    folha: folhaFich,
    bytes,
    dentroDoOrcamento: bytes <= orcamentoRestante,
  }
}

/* --------------------------------------------------------------- execucao -- */

async function principal() {
  let op
  try {
    op = opcoes(process.argv.slice(2))
  } catch (e) {
    console.error(e.message)
    console.error(AJUDA)
    process.exit(1)
  }
  if (op.ajuda) {
    console.log(AJUDA)
    return
  }

  const entrada = resolve(RAIZ, op.entrada)
  const saida = resolve(RAIZ, op.saida)
  const zonas = resolve(RAIZ, op.zonas)
  // os caminhos passam a ser absolutos: o script pode correr de qualquer pasta
  op.entrada = entrada
  op.saida = saida
  op.zonas = zonas
  const videos = descobrir(entrada, op.so)
  if (!videos.length) {
    console.error('nenhum video em ' + entrada)
    process.exit(1)
  }
  const indice = carregarZonas(zonas)
  // O mapa decide o que se fatia: uma montagem nao tem zona propria, e fatiar
  // um filme repete as amostras dos clipes que ele junta.
  const fatiados = []
  const ignorados = []
  for (const v of videos) {
    const registo = registoDe(indice, v)
    if (registo && registo.fatiado === false) {
      ignorados.push({
        video: relative(RAIZ, v).split('\\').join('/'),
        motivo: registo.nota || 'declarado no mapa de zonas',
      })
      continue
    }
    fatiados.push(v)
  }
  for (const ig of ignorados) console.log('IGNORADO: ' + ig.video + ' - ' + ig.motivo)
  if (!fatiados.length) {
    console.error('nenhum video para fatiar em ' + entrada)
    process.exit(1)
  }
  mkdirSync(saida, { recursive: true })

  const orcamento = Math.round(op.orcamento * 1024 * 1024)
  const resultados = []
  let gasto = 0
  let parou = false

  // Por grupos: N videos em paralelo, grupo a grupo.
  for (let i = 0; i < fatiados.length; i += op.grupos) {
    if (parou) break
    const grupo = fatiados.slice(i, i + op.grupos)
    const feitos = await Promise.all(grupo.map((v) => processar(v, op, orcamento - gasto, indice)))
    for (const r of feitos) {
      if (r.erro) {
        console.error('AVISO ' + r.erro)
        continue
      }
      if (!r.dentroDoOrcamento) {
        parou = true
        console.log('ORCAMENTO: ' + r.nome + ' nao cabe — o resto fica por fatiar (--orcamento ' + op.orcamento + ' MB)')
        continue
      }
      gasto += r.bytes
      resultados.push(r)
      console.log(
        '  ' + r.nome.padEnd(34) + ' ' + String(r.amostras.length).padStart(3) + ' amostras' +
        '  (' + r.descartadas + ' descartadas)  ' + (r.bytes / 1024).toFixed(0) + ' KB',
      )
    }
  }

  const totais = {
    videos: resultados.length,
    amostras: resultados.reduce((s, r) => s + r.amostras.length, 0),
    descartadas: resultados.reduce((s, r) => s + r.descartadas, 0),
    bytesOriginais: resultados.reduce((s, r) => s + r.bytesOrigem, 0),
    bytesAmostras: resultados.reduce((s, r) => s + r.bytes, 0),
    porFatar: fatiados.length - resultados.length,
    ignorados: ignorados.length,
  }
  totais.reducao = totais.bytesOriginais
    ? (100 - (100 * totais.bytesAmostras) / totais.bytesOriginais).toFixed(1) + '%'
    : '0%'

  const manifesto = {
    gerado: new Date().toISOString(),
    opcoes: {
      entrada: relative(RAIZ, entrada).split('\\').join('/'),
      saida: relative(RAIZ, saida).split('\\').join('/'),
      fps: op.fps, largura: op.largura, qualidade: op.qualidade,
      limiar: op.limiar, orcamentoMB: op.orcamento, grupos: op.grupos,
      zonas: relative(RAIZ, zonas).split('\\').join('/'),
    },
    mapa: {
      ficheiro: relative(RAIZ, zonas).split('\\').join('/'),
      ignorados,
    },
    videos: resultados,
    totais,
  }
  writeFileSync(join(saida, 'amostras.json'), JSON.stringify(manifesto, null, 2) + '\n', 'utf8')

  console.log('')
  console.log(
    'FATIAR: ' + totais.videos + ' video(s) · ' + totais.amostras + ' amostras · ' +
    totais.descartadas + ' descartadas · ' + (totais.bytesAmostras / 1024 / 1024).toFixed(1) +
    ' MB (origem ' + (totais.bytesOriginais / 1024 / 1024).toFixed(1) + ' MB — poupa ' + totais.reducao + ')',
  )
  console.log('MANIFESTO: ' + relative(RAIZ, join(saida, 'amostras.json')).split('\\').join('/'))
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  principal().catch((e) => {
    console.error(e && e.message ? e.message : e)
    process.exit(1)
  })
}
