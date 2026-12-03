/* Autoteste do portao das edicoes do deck — um portao que falha aberto nao segura
 * nada.
 *
 * Corre com: node --test scripts/testes/validar-edicoes.test.mjs
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { verificarEdicoes, lerRegisto, edicaoDoDeck, REGISTO, DECK } from '../validar-edicoes.mjs'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..', '..')
const registoTexto = readFileSync(join(raiz, REGISTO), 'utf8')
const deck = readFileSync(join(raiz, DECK), 'utf8')
const registo = lerRegisto(registoTexto)

const base = { registo, deck, branches: ['task/175-deck-v8'] }

test('o registo das edicoes passa o proprio portao', () => {
  const r = verificarEdicoes(base)
  assert.deepEqual(r.problemas, [], 'edicoes: ' + r.problemas.join(' | '))
  assert.ok(r.ok.length > 5, 'o portao tem de fazer mais de 5 verificacoes (faz ' + r.ok.length + ')')
})

test('o registo tem pelo menos uma edicao e o deck declara a sua', () => {
  assert.ok(registo.length >= 1, 'o registo tem linhas')
  const declarada = edicaoDoDeck(deck)
  assert.ok(declarada, 'o deck declara a edicao no meta')
  assert.ok(registo.some((e) => e.edicao === declarada), 'a edicao declarada esta no registo')
})

test('o portao apanha a edicao que ficou so na maquina', () => {
  const mau = { ...base, registo: [...registo, { edicao: 'deck-local', dono: 'X', branch: 'task/local-so-na-maquina', base: 'abc1234', estado: 'em curso', ficheiros: DECK, data: '03/12/2026' }] }
  const r = verificarEdicoes(mau)
  assert.ok(r.problemas.some((p) => p.includes('task/local-so-na-maquina')), 'o portao tem de apanhar a branch que nao existe no remoto')
})

test('o portao apanha as duas edicoes em curso sobre o deck', () => {
  const mau = { ...base, registo: [...registo, { edicao: 'deck-a', dono: 'X', branch: 'task/a', base: 'abc1234', estado: 'em curso', ficheiros: DECK, data: '03/12/2026' }, { edicao: 'deck-b', dono: 'Y', branch: 'task/b', base: 'abc1234', estado: 'em curso', ficheiros: DECK, data: '03/12/2026' }] }
  const r = verificarEdicoes(mau)
  assert.ok(r.problemas.some((p) => p.includes('em curso')), 'o portao tem de apanhar as duas edicoes em curso')
})

test('o portao apanha o deck sem edicao declarada', () => {
  const r = verificarEdicoes({ ...base, deck: deck.replace(/name=["']deck-edicao["']\s+content=["'][^"']+["']/i, '') })
  assert.ok(r.problemas.some((p) => p.includes('deck-edicao')), 'o portao tem de apanhar o deck sem edicao')
})

test('o portao apanha a edicao que o deck declara e que nao esta no registo', () => {
  const r = verificarEdicoes({ ...base, deck: deck.replace(/(<meta\s+name=["']deck-edicao["']\s+content=["'])[^"']+(["'])/i, "$1deck-inexistente$2") })
  assert.ok(r.problemas.some((p) => p.includes('deck-inexistente')), 'o portao tem de apanhar a edicao fora do registo')
})

test('o portao apanha as duas edicoes publicadas', () => {
  const mau = { ...base, registo: [...registo, { edicao: 'deck-outra', dono: 'X', branch: 'task/outra', base: 'abc1234', estado: 'publicada', ficheiros: DECK, data: '03/12/2026' }] }
  const r = verificarEdicoes(mau)
  assert.ok(r.problemas.some((p) => p.includes('publicadas')), 'o portao tem de apanhar as duas publicadas')
})

test('o portao apanha o estado inventado e a branch repetida', () => {
  const repetida = { ...base, registo: [...registo, { edicao: 'deck-c', dono: 'X', branch: registo[0].branch, base: 'abc1234', estado: 'inventado', ficheiros: DECK, data: '03/12/2026' }] }
  const r = verificarEdicoes(repetida)
  assert.ok(r.problemas.some((p) => p.includes('estado desconhecido')), 'o portao tem de apanhar o estado inventado')
  assert.ok(r.problemas.some((p) => p.includes('duas edicoes')), 'o portao tem de apanhar a branch repetida')
})
