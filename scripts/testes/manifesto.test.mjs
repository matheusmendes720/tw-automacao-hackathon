/* Autoteste do manifesto — o portao nao pode ser vazio.
 *
 * Cada caso abaixo e uma mutacao do manifesto real: se o portao nao a apanhar,
 * um HTML novo entra no site sem ninguem ter decidido, ou um artefacto sai do ar
 * em silencio. O teste corre com `node --test scripts/testes/manifesto.test.mjs`.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { carregarMeta, validar, duplicados, versionados, copiasDeArquivo, hashConteudo } from '../manifesto.mjs'

const meta = carregarMeta()
const reais = versionados()

function copia() { return JSON.parse(JSON.stringify(meta)) }

test('a uniao do manifesto bate certo com o git', () => {
  const { entradas, problemas } = validar(meta, reais)
  assert.deepEqual(problemas, [], 'o manifesto versionado tem de estar em sintonia com git ls-files')
  assert.ok(entradas.length >= 6, `esperava >= 6 artefactos, veio ${entradas.length}`)
  assert.equal(entradas[0].caminho, 'docs/knowledge-base/diagramas.html', 'a ordem narrativa comeca no porque')
  assert.equal(entradas[entradas.length - 1].host, 'publico', 'o produto e o ultimo e vive no repositorio publico')
})

test('HTML novo sem classificacao falha com o caminho no aviso', () => {
  const { problemas } = validar(meta, [...reais, 'docs/novo-artefacto.html'])
  const alvo = problemas.find((p) => p.includes('docs/novo-artefacto.html'))
  assert.ok(alvo, 'um HTML novo tem de falhar o manifesto')
  assert.match(alvo, /nao classificado/)
})

test('artefacto declarado que ja nao existe falha', () => {
  const sem = reais.filter((r) => r !== 'prototipo.html')
  const { problemas } = validar(meta, sem)
  assert.ok(problemas.some((p) => p.includes('prototipo.html') && /inexistente/.test(p)))
})

test('ordem repetida falha', () => {
  const m = copia()
  m.artefactos['prototipo.html'].ordem = m.artefactos['docs/knowledge-base/diagramas.html'].ordem
  const { problemas } = validar(m, reais)
  assert.ok(problemas.some((p) => /ordem repetida/.test(p)))
})

test('host invalido falha', () => {
  const m = copia()
  m.artefactos['prototipo.html'].host = 's3'
  const { problemas } = validar(m, reais)
  assert.ok(problemas.some((p) => /host invalido/.test(p)))
})

test('descricao curta falha', () => {
  const m = copia()
  m.artefactos['prototipo.html'].descricao = 'ok'
  const { problemas } = validar(m, reais)
  assert.ok(problemas.some((p) => /descricao em falta/.test(p)))
})

test('fora do git que tambem esta versionado e contradicao', () => {
  const m = copia()
  m.foraDoGit['prototipo.html'] = 'diz que esta fora do git mas esta versionado'
  const { problemas } = validar(m, reais)
  assert.ok(problemas.some((p) => /contradicao/.test(p)))
})

test('exclusao sem razao util falha', () => {
  const m = copia()
  m.exclusoes['apps/pcp/index.html'] = 'nao'
  const { problemas } = validar(m, reais)
  assert.ok(problemas.some((p) => /exclusao sem razao/.test(p)))
})

test('dois ficheiros com o mesmo conteudo: um canonico, o outro reportado', () => {
  const entradas = [{ caminho: 'a.html' }, { caminho: 'b.html' }, { caminho: 'c.html' }]
  const ler = (p) => (p === 'b.html' ? 'igual\r\na' : p === 'a.html' ? 'igual\na' : 'diferente')
  const achados = duplicados(entradas, ler)
  assert.equal(achados.length, 1, 'CRLF e LF do mesmo texto contam como copia')
  assert.equal(achados[0].canonico, 'a.html')
  assert.equal(achados[0].copia, 'b.html')
})

test('hash normaliza CRLF', () => {
  assert.equal(hashConteudo('a\r\nb'), hashConteudo('a\nb'))
})

test('copias de arquivo nao existem no checkout do CI e isso nao e erro', () => {
  const { entradas } = validar(meta, reais)
  assert.deepEqual(copiasDeArquivo(entradas, 'C:/caminho/que/nao/existe'), [])
})