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
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { opcoes, chaveDe, zonaDe, estadoDe, distancia, descobrir, AJUDA } from '../fatiar-videos.mjs'

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '../..')

test('as opcoes por omissao sao as do repo', () => {
  const o = opcoes([])
  assert.equal(o.fps, 0.5)
  assert.equal(o.largura, 1280)
  assert.equal(o.qualidade, 4)
  assert.equal(o.entrada, 'docs/pitch/video-story/output')
  assert.equal(o.saida, 'docs/privado/produto/planta-3d/samples')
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
  for (const op of ['--entrada', '--saida', '--fps', '--largura', '--qualidade', '--limiar', '--orcamento', '--grupos']) {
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
