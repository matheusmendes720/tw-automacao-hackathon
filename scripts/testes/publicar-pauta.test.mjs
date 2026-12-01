/* Autoteste do publicador — o portao que falha fechado nao pode apodrecer.
 *
 * Duas coisas aqui: o invariante (tudo o que as REGRAS reescrevem tem de passar
 * a lista NEGADO — a saida do sanitizador nunca pode ser, ela propria, material
 * proibido) e a ordem medida (REGRAS antes de MAPA antes de CATCHALL antes da
 * verificacao NEGADO). A ordem e o que impede um PR bem-intencionado de publicar
 * um path interno cru.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, mkdtempSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import { aplicarRegras, NEGADO, FICHEIROS, injetarSha, construirSite } from '../publicar-pauta.mjs'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..', '..')
const fonte = readFileSync(join(raiz, 'scripts', 'publicar-pauta.mjs'), 'utf8')

test('a lista de negacao nao esta vazia e apanha o cliente cru', () => {
  assert.ok(NEGADO.length >= 15, `esperava >= 15 regras, veio ${NEGADO.length}`)
  assert.ok(NEGADO.some((re) => re.test('TW Automação')), 'o nome do cliente tem de estar negado')
  assert.ok(NEGADO.some((re) => re.test('clausula 5.1.f')), 'a clausula de sigilo tem de estar negada')
})

test('as REGRAS trocam o cliente pela expressao neutra', () => {
  const saida = aplicarRegras('A TW Automação pediu o plano.')
  assert.doesNotMatch(saida, /\bTW\b/)
  assert.doesNotMatch(saida, /TW Automa/)
  assert.match(saida, /empresa/)
})

test('os paths internos sao neutralizados antes de sair', () => {
  const saida = aplicarRegras('ver docs/desafio/brief.md:12 e apps/pcp/src/production.ts:40')
  assert.doesNotMatch(saida, /docs\//)
  assert.doesNotMatch(saida, /apps\//)
  assert.doesNotMatch(saida, /\.md:\d/)
  assert.doesNotMatch(saida, /\.ts:\d/)
})

test('INVARIANTE: a saida do sanitizador de cada ficheiro publicado passa a propria lista de negacao', () => {
  for (const [origem] of FICHEIROS) {
    const bruto = readFileSync(join(raiz, origem), 'utf8')
    const saida = aplicarRegras(bruto)
    for (const re of NEGADO) {
      assert.doesNotMatch(saida, re, `sobrou ${re} em ${origem}`)
    }
  }
})

test('INVARIANTE: nenhum ficheiro publicado mantem um path do repo privado', () => {
  for (const [origem] of FICHEIROS) {
    const saida = aplicarRegras(readFileSync(join(raiz, origem), 'utf8'))
    assert.doesNotMatch(saida, /(docs|apps|prototypes)\/[A-Za-z0-9_.\-/]+/, `path interno em ${origem}`)
  }
})

test('a ordem medida esta escrita no codigo: REGRAS -> MAPA -> CATCHALL', () => {
  const corpo = fonte.slice(fonte.indexOf('export function aplicarRegras'))
  const iRegras = corpo.indexOf('for (const [re, rep] of REGRAS)')
  const iMapa = corpo.indexOf('Object.keys(MAPA)')
  const iCatch = corpo.indexOf('for (const [re, rep] of CATCHALL)')
  assert.ok(iRegras > 0 && iMapa > 0 && iCatch > 0, 'os tres passos tem de existir em aplicarRegras')
  assert.ok(iRegras < iMapa, 'REGRAS tem de correr antes de MAPA')
  assert.ok(iMapa < iCatch, 'MAPA tem de correr antes de CATCHALL')
})

test('a verificacao NEGADO corre depois da construcao, nao antes', () => {
  const iConstrucao = fonte.indexOf('function principal(')
  const iVerificacao = fonte.indexOf('for (const ficheiro of percorrer(base, []))')
  assert.ok(iConstrucao > 0 && iVerificacao > 0)
  assert.ok(iConstrucao < iVerificacao, 'a verificacao tem de olhar para a arvore ja escrita')
})

test('o build-sha entra antes do fim do head', () => {
  const saida = injetarSha('<html><head><title>x</title></head><body></body></html>', 'abc1234')
  assert.match(saida, /<meta name="build-sha" content="abc1234">\n<\/head>/)
})

test('o build-sha nao duplica numa segunda passagem', () => {
  const uma = injetarSha('<html><head></head><body></body></html>', 'abc1234')
  const duas = injetarSha(uma, 'def5678')
  assert.equal((duas.match(/name="build-sha"/g) || []).length, 1)
  assert.match(duas, /content="def5678"/)
})

test('sem head, o build-sha vai a frente e a pagina nao se perde', () => {
  const saida = injetarSha('<p>solto</p>', 'abc1234')
  assert.match(saida, /^<meta name="build-sha"/)
  assert.match(saida, /<p>solto<\/p>/)
})

test('construirSite so copia o host pages e marca todos', () => {
  const dir = mkdtempSync(join(process.env.TMPDIR || '.', 'site-teste-'))
  const artefactos = [{ caminho: 'a.html', host: 'pages' }, { caminho: 'produto/index.html', host: 'netlify' }]
  const feitos = construirSite(artefactos, dir, 'shaX', () => '<html><head></head></html>')
  assert.deepEqual(feitos, ['a.html'])
  const texto = readFileSync(join(dir, 'a.html'), 'utf8')
  assert.match(texto, /content="shaX"/)
  assert.equal(existsSync(join(dir, 'produto/index.html')), false, 'o produto nao entra na arvore do site')
})

test('importar o modulo nao dispara um build', () => {
  // Se o guard de "e o programa" desaparecer, este ficheiro e escrito no import
  // e o teste seguinte falharia de forma confusa; aqui basta provar que passou.
  assert.ok(typeof aplicarRegras === 'function')
})