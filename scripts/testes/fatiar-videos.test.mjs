/*
 * Autoteste do fatiador de videos.
 *
 * Cobre o que nao precisa de ffmpeg: o parsing das opcoes, a palavra-chave que
 * decide a zona e o estado no simulador, a distancia entre assinaturas (o
 * descarte de quadros iguais) e a descoberta dos ficheiros. O ffmpeg em si
 * verifica-se a correr.
 *
 * Corre com: node --test scripts/testes/fatiar-videos.test.mjs
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolve, dirname, basename, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'
import { opcoes, chaveDe, zonaDe, estadoDe, distancia, descobrir, AJUDA, carregarZonas, registoDe, ZONAS_MANIFESTO } from '../fatiar-videos.mjs'

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '../..')

test('as opcoes por omissao sao as do repo', () => {
  const o = opcoes([])
  assert.equal(o.fps, 0.5)
  assert.equal(o.largura, 1280)
  assert.equal(o.qualidade, 4)
  assert.equal(o.entrada, 'docs/pitch/video-story/output')
  assert.equal(o.saida, 'docs/privado/produto/planta-3d/samples')
  assert.equal(o.zonas, ZONAS_MANIFESTO)
})

test('uma opcao desconhecida falha em vez de ser ignorada', () => {
  assert.throws(() => opcoes(['--inventado']), /opcao desconhecida/)
})

test('as opcoes explicitas nao sao sobrepostas', () => {
  const o = opcoes(['--fps', '2', '--largura', '640', '--qualidade', '6', '--sem-folhas'])
  assert.equal(o.fps, 2)
  assert.equal(o.largura, 640)
  assert.equal(o.qualidade, 6)
  assert.equal(o.folhas, false)
})

test('a ajuda lista as opcoes principais', () => {
  for (const op of ['--entrada', '--saida', '--zonas', '--fps', '--largura', '--qualidade', '--limiar', '--orcamento', '--grupos']) {
    assert.ok(AJUDA.includes(op), 'a ajuda tem de mencionar ' + op)
  }
})

test('a palavra-chave do video decide a zona e o estado', () => {
  assert.equal(chaveDe('pauta-chao-azul.mp4'), 'chao-azul')
  assert.equal(zonaDe('chao-azul'), 'g-b')
  assert.equal(estadoDe('chao-azul'), 'antes')
  assert.equal(chaveDe('pauta-DV4-doca-skid.mp4'), 'skid')
  assert.equal(zonaDe('skid'), 'exp')
  assert.equal(estadoDe('skid'), 'depois')
})

test('uma amostra sem palavra-chave vai para geral', () => {
  assert.equal(chaveDe('final_video.mp4'), 'geral')
  assert.equal(zonaDe('geral'), 'geral')
  assert.equal(estadoDe('geral'), 'depois')
})

test('duas assinaturas iguais tem distancia zero', () => {
  assert.equal(distancia(Buffer.alloc(64, 100), Buffer.alloc(64, 100)), 0)
})

test('duas assinaturas opostas tem distancia 255', () => {
  assert.equal(distancia(Buffer.alloc(64, 0), Buffer.alloc(64, 255)), 255)
})

test('os videos do pitch sao descobertos', () => {
  const pasta = resolve(RAIZ, 'docs/pitch/video-story/output')
  const todos = descobrir(pasta, '')
  assert.ok(todos.length >= 13, 'esperava pelo menos 13 videos, veio ' + todos.length)
  assert.ok(todos.every((v) => v.endsWith('.mp4')), 'so entram ficheiros de video')
  const um = descobrir(pasta, 'chao-azul')
  assert.equal(um.length, 1)
  assert.ok(um[0].includes('pauta-chao-azul'))
})

/* --------------------------------------------------------------------------
   O mapa de video para zona: a fonte unica do mapeamento.
   ------------------------------------------------------------------------ */

const MAPA = resolve(RAIZ, ZONAS_MANIFESTO)
const indice = carregarZonas(MAPA)

test('o mapa cobre todos os videos do pitch, e nao inventa nenhum', () => {
  const videos = descobrir(resolve(RAIZ, 'docs/pitch/video-story/output'), '')
  assert.ok(videos.length >= 13, 'esperava pelo menos 13 videos, veio ' + videos.length)
  for (const v of videos) {
    const registo = registoDe(indice, v)
    assert.ok(registo, 'video sem registo no mapa: ' + basename(v))
  }
  const noDisco = new Set(videos.map((v) => basename(v, extname(v))))
  for (const nome of Object.keys(indice.videos)) {
    assert.ok(noDisco.has(nome), 'o mapa tem um video que nao existe: ' + nome)
  }
})

test('cada palavra do mapa e uma palavra que o simulador conhece', () => {
  for (const [nome, r] of Object.entries(indice.videos)) {
    assert.ok(r.chave, 'video sem palavra-chave: ' + nome)
    assert.equal(zonaDe(r.chave), r.zona, 'a zona do mapa nao bate com a palavra em ' + nome)
    assert.equal(estadoDe(r.chave), r.estado, 'o estado do mapa nao bate com a palavra em ' + nome)
  }
})

test('os sete clips tem zona; os seis filmes sao montagens que nao se fatiam', () => {
  const clips = Object.entries(indice.videos).filter(([, r]) => r.fatiado)
  const filmes = Object.entries(indice.videos).filter(([, r]) => !r.fatiado)
  assert.equal(clips.length, 7, 'esperava 7 clips, veio ' + clips.length)
  assert.equal(filmes.length, 6, 'esperava 6 montagens, veio ' + filmes.length)
  for (const [nome, r] of clips) {
    assert.notEqual(r.chave, 'geral', 'clip sem zona: ' + nome)
    assert.ok(r.ancora, 'clip sem ancora: ' + nome)
    assert.ok(existsSync(resolve(RAIZ, r.ancora)), 'a ancora nao existe: ' + r.ancora)
    assert.ok(r.evidencia, 'clip sem evidencia: ' + nome)
  }
  for (const [nome, r] of filmes) {
    assert.equal(r.chave, 'geral', 'uma montagem nao tem zona: ' + nome)
    assert.ok(r.nota, 'montagem sem nota: ' + nome)
  }
})

test('a palavra do mapa tem prioridade sobre a do nome do ficheiro', () => {
  assert.equal(chaveDe('pauta-DV1-galpao-alto', indice), 'galpao-b')
  assert.equal(chaveDe('pauta-DV2-medicao-macro', indice), 'bancada')
  assert.equal(chaveDe('pauta-DV3-travessia', indice), 'galpao-b')
  assert.equal(chaveDe('pauta-dado-vivo-no-montador', indice), 'cronometro')
  assert.equal(chaveDe('pauta-chao-azul', indice), 'chao-azul')
  assert.equal(chaveDe('pauta-DV1-galpao-alto'), 'geral', 'sem o mapa, so a palavra do nome')
})

test('sem o mapa o fatiador nao parte e continua pela palavra do nome', () => {
  const vazio = carregarZonas(resolve(RAIZ, 'docs/pitch/video-story/nao-existe.json'))
  assert.deepEqual(vazio.videos, {})
  assert.equal(chaveDe('pauta-chao-azul.mp4', vazio), 'chao-azul')
  assert.equal(chaveDe('pauta-DV4-doca-skid.mp4', vazio), 'skid')
})

test('a opcao do mapa aponta para o ficheiro do repo', () => {
  const o = opcoes(['--zonas', 'docs/pitch/video-story/outro.json'])
  assert.equal(o.zonas, 'docs/pitch/video-story/outro.json')
})
