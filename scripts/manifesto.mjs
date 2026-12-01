/* Manifesto dos artefactos publicaveis.
 *
 * Uma fonte, tres saidas: o hub `index.html` do site, o ZIP de entrega e o gate.
 * A lista nao se escreve a mao — deriva de `git ls-files '*.html'` e cruza com
 * `manifesto-meta.json`, onde cada ficheiro versionado tem de estar declarado
 * como artefacto (com ordem, titulo, descricao e host) ou como exclusao (com a
 * razao). Um HTML novo no repo falha este manifesto ate alguem o classificar.
 *
 * Uso:
 *   node scripts/manifesto.mjs            tabela legivel
 *   node scripts/manifesto.mjs --json     forma maquina (hub, build)
 *   node scripts/manifesto.mjs --publicar so os que vao a um host
 */

import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join, resolve } from 'node:path'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..')
const META = join(aqui, 'manifesto-meta.json')

export const HOSTS = ['pages', 'netlify']

/** HTML versionados, ordenados. E a fonte de verdade do conjunto. */
export function versionados(dir = raiz) {
  const saida = execFileSync('git', ['ls-files', '*.html'], { cwd: dir, encoding: 'utf8' })
  return saida.split('\n').map((l) => l.trim()).filter(Boolean).sort()
}

/** Todos os ficheiros versionados. Serve para saber o que pode entrar no site:
 * uma imagem referida por um artefacto tem de estar no git para poder ser publicada. */
export function ficheirosVersionados(dir = raiz) {
  const saida = execFileSync('git', ['ls-files'], { cwd: dir, encoding: 'utf8' })
  return saida.split('\n').map((l) => l.trim()).filter(Boolean)
}

/** Hash estavel entre plataformas: CRLF e LF do mesmo ficheiro sao o mesmo ficheiro. */
export function hashConteudo(texto) {
  return createHash('sha256').update(texto.replace(/\r\n/g, '\n'), 'utf8').digest('hex').slice(0, 12)
}

/**
 * Compara o manifesto declarado com o conjunto real.
 * Devolve { entradas, problemas[] }; qualquer problema e motivo para sair != 0.
 */
export function validar(meta, reais) {
  const problemas = []
  const artefactos = meta.artefactos || {}
  const exclusoes = meta.exclusoes || {}
  const foraDoGit = meta.foraDoGit || {}
  const declarados = new Set([...Object.keys(artefactos), ...Object.keys(exclusoes)])
  const conjuntoReal = new Set(reais)

  for (const caminho of reais) {
    if (!declarados.has(caminho)) problemas.push(`nao classificado: ${caminho} (declara em artefactos ou exclusoes)`)
    if (artefactos[caminho] && exclusoes[caminho]) problemas.push(`duas vezes: ${caminho} e artefacto e exclusao`)
    if (foraDoGit[caminho]) problemas.push(`contradicao: ${caminho} esta versionado e declarado fora do git`)
  }
  for (const caminho of declarados) {
    if (!conjuntoReal.has(caminho)) problemas.push(`declarado e inexistente: ${caminho} (ja nao esta versionado?)`)
  }

  const ordens = new Map()
  const ligacoes = new Map()
  for (const [caminho, a] of Object.entries(artefactos)) {
    if (!HOSTS.includes(a.host)) problemas.push(`host invalido em ${caminho}: ${a.host}`)
    for (const campo of ['titulo', 'descricao']) {
      if (!a[campo] || String(a[campo]).trim().length < 3) problemas.push(`${campo} em falta em ${caminho}`)
    }
    if (!Number.isInteger(a.ordem)) problemas.push(`ordem invalida em ${caminho}: ${a.ordem}`)
    else if (ordens.has(a.ordem)) problemas.push(`ordem repetida ${a.ordem}: ${ordens.get(a.ordem)} e ${caminho}`)
    else ordens.set(a.ordem, caminho)
    /* O link e o endereco publico do artefacto. Opcional: sem link, o caminho do
     * repo serve de endereco. Com link, tem de ser um ficheiro (nao um directorio)
     * e nao pode colidir com outro artefacto — dois artefactos no mesmo endereco
     * e um site onde um deles desaparece. */
    if (a.link != null) {
      const link = String(a.link).trim()
      if (!link.startsWith('/')) problemas.push(`link invalido em ${caminho}: tem de comecar por /`)
      else if (link.endsWith('/')) problemas.push(`link invalido em ${caminho}: ${link} e um directorio`)
      else if (ligacoes.has(link)) problemas.push(`link repetido ${link}: ${ligacoes.get(link)} e ${caminho}`)
      else ligacoes.set(link, caminho)
    }
  }
  for (const [caminho, razao] of Object.entries(exclusoes)) {
    if (!razao || String(razao).trim().length < 8) problemas.push(`exclusao sem razao util: ${caminho}`)
  }
  for (const [caminho, razao] of Object.entries(foraDoGit)) {
    if (!razao || String(razao).trim().length < 8) problemas.push(`fora do git sem razao util: ${caminho}`)
  }

  const entradas = Object.entries(artefactos)
    .map(([caminho, a]) => ({ caminho, ...a }))
    .sort((x, y) => x.ordem - y.ordem)
  return { entradas, exclusoes: Object.entries(exclusoes).map(([caminho, razao]) => ({ caminho, razao })), problemas }
}

/**
 * Dois ficheiros com o mesmo conteudo sao o mesmo artefacto em dois sitios.
 * Fica o de menor ordem e o outro e reportado — drift tem nome e dono.
 */
export function duplicados(entradas, ler) {
  const vistos = new Map()
  const achados = []
  for (const e of entradas) {
    let texto
    try { texto = ler(e.caminho) } catch { continue }
    const h = hashConteudo(texto)
    if (vistos.has(h)) achados.push({ canonico: vistos.get(h), copia: e.caminho, hash: h })
    else vistos.set(h, e.caminho)
  }
  return achados
}

export function carregarMeta(caminho = META) {
  return JSON.parse(readFileSync(caminho, 'utf8'))
}

/**
 * Copias fora do git que repetem um artefacto versionado (`docs/privado/arquivo/`).
 * Quando a pasta nao existe — o caso do CI — nao ha nada a comparar.
 */
export function copiasDeArquivo(entradas, dir) {
  const base = join(dir, 'docs', 'privado', 'arquivo')
  if (!existsSync(base)) return []
  const achados = []
  const alvos = []
  const andar = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name)
      if (e.isDirectory()) andar(p)
      else if (hits(e.name)) alvos.push(p)
    }
  }
  function hits(nome) { return nome.endsWith('.html') }
  andar(base)
  const porHash = new Map(entradas.map((e) => [hashConteudo(lerDoRepo(e.caminho)), e.caminho]))
  for (const p of alvos) {
    const h = hashConteudo(readFileSync(p, 'utf8'))
    if (porHash.has(h)) achados.push({ canonico: porHash.get(h), copia: p.replace(dir + '/', '').replace(dir + '\\', '') })
  }
  return achados
}

function lerDoRepo(caminho) {
  const alvo = join(raiz, caminho)
  return existsSync(alvo) ? readFileSync(alvo, 'utf8') : ''
}

function principal(argv) {
  const meta = carregarMeta()
  const reais = versionados()
  const { entradas, exclusoes, problemas } = validar(meta, reais)
  const copias = duplicados(entradas, lerDoRepo)
  const arquivo = copiasDeArquivo(entradas, raiz)

  if (problemas.length || copias.length || arquivo.length) {
    for (const p of problemas) console.error('FALHA: ' + p)
    for (const c of copias) console.error(`FALHA: copia de ${c.canonico} em ${c.copia} (hash ${c.hash})`)
    for (const c of arquivo) console.error(`FALHA: copia de arquivo de ${c.canonico} em ${c.copia}`)
    console.error(`\nMANIFESTO: ${problemas.length + copias.length + arquivo.length} problema(s). Nada e publicado.`)
    process.exit(1)
  }

  if (argv.includes('--json')) {
    console.log(JSON.stringify({ versao: meta.versao, entradas, exclusoes }, null, 2))
    return
  }

  const largura = Math.max(...entradas.map((e) => e.caminho.length), 10)
  console.log('ordem  host     caminho'.padEnd(largura + 18) + 'titulo')
  for (const e of entradas) {
    console.log(`${String(e.ordem).padStart(5)}  ${e.host.padEnd(8)} ${e.caminho.padEnd(largura)}  ${e.titulo}`)
  }
  if (exclusoes.length) {
    console.log('\nfora do ar:')
    for (const x of exclusoes) console.log(`  ${x.caminho} — ${x.razao}`)
  }
  console.log(`\nMANIFESTO: OK — ${entradas.length} artefacto(s), ${exclusoes.length} exclusao(oes), ${reais.length} HTML versionados.`)
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  principal(process.argv.slice(2))
}