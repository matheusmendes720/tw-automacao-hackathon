/* Autoteste do catalogo unico dos seis modelos do caderno de anatomia.
 *
 * O catalogo (docs/pitch/cena/anatomia-modelos.js) e o indice que qualquer
 * pagina 3D carrega para saber que modelos existem, que pecas tem cada um e
 * que espaco ocupa. E gerado (docs/pitch/anatomia3d/build-catalogo.mjs), nao
 * escrito a mao — por isso o portao fecha quatro coisas:
 *   - o catalogo esta versionado e tem os seis modelos, pela ordem das figuras;
 *   - cada linha bate com o manifesto que aponta: pecas, niveis e pegada;
 *   - o gerador, em --verificar, devolve o mesmo ficheiro que esta na arvore;
 *   - a orientacao de cada peca no pitch e a decisao do dono, e nao uma suposicao.
 *
 * Corre com: node --test scripts/testes/anatomia-modelos.test.mjs
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import vm from 'node:vm'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..', '..')

const CATALOGO = 'docs/pitch/cena/anatomia-modelos.js'
const GERADOR = 'docs/pitch/anatomia3d/build-catalogo.mjs'
const SLUGS = ['motobomba', 'painel', 'incendio', 'hydro-mpc', 'v8', 'eta']

/** Texto de um ficheiro do repo, por caminho com barras. */
function ler(rel) {
  return readFileSync(join(raiz, ...rel.split('/')), 'utf8')
}

/** O catalogo, avaliado num contexto isolado. */
function catalogo() {
  const contexto = { globalThis: {} }
  vm.runInNewContext(ler(CATALOGO), contexto)
  return JSON.parse(JSON.stringify(contexto.globalThis.ANATOMIA_MODELOS))
}

/** Os globals de um manifesto, avaliados num contexto isolado. */
function globalsDo(caminho) {
  const contexto = { globalThis: {} }
  vm.runInNewContext(ler(caminho), contexto)
  return contexto.globalThis
}

/** O conversor partilhado, sem three.js: so a medida da pegada e matematica pura. */
function conversor() {
  const contexto = { globalThis: {} }
  vm.createContext(contexto)
  vm.runInContext(ler('docs/pitch/cena/cena-three.js'), contexto)
  return contexto.globalThis.CENA_THREE
}

test('o catalogo esta versionado e tem os seis modelos', () => {
  const listados = execFileSync('git', ['ls-files', '--', CATALOGO], { cwd: raiz, encoding: 'utf8' }).trim()
  assert.equal(listados, CATALOGO, CATALOGO + ' nao esta versionado: a pagina que o carrega abriria sem indice')
  const cat = catalogo()
  assert.equal(cat.unidade, 'mm', 'o catalogo tem de dizer em que unidade esta')
  assert.deepEqual(cat.modelos.map((m) => m.id), SLUGS, 'o catalogo tem de ter os seis modelos, pela ordem das figuras')
})

test('cada modelo aponta para um manifesto que existe', () => {
  const cat = catalogo()
  for (const modelo of cat.modelos) {
    const caminho = 'docs/pitch/' + modelo.manifest
    assert.ok(existsSync(join(raiz, ...caminho.split('/'))), modelo.id + ': falta o manifesto ' + modelo.manifest)
    const globals = globalsDo(caminho)
    const manifesto = globals[modelo.figura]
    assert.ok(manifesto, modelo.id + ': o manifesto nao define ' + modelo.figura)
    assert.equal(modelo.pecas, manifesto.pecas.length, modelo.id + ': o catalogo conta pecas diferentes do manifesto')
    assert.equal(modelo.niveis.length, manifesto.niveis.length, modelo.id + ': o catalogo conta niveis diferentes do manifesto')
    /* O vm tem outro realm: os arrays sao comparados em JSON, como no
     * resto dos testes do repo. */
    const niveisDoManifesto = JSON.parse(JSON.stringify(manifesto.niveis.map((n) => n.id)))
    assert.deepEqual(modelo.niveis.map((n) => n.id), niveisDoManifesto,
      modelo.id + ': os niveis do catalogo nao sao os do manifesto')
  }
})

test('a pegada do catalogo e a medida do manifesto', () => {
  const cat = catalogo()
  const C = conversor()
  for (const modelo of cat.modelos) {
    const globals = globalsDo('docs/pitch/' + modelo.manifest)
    const manifesto = globals[modelo.figura]
    const ext = C.extensao(manifesto.pecas)
    assert.deepEqual(modelo.pegada, {
      largura: Math.round(ext.max[0] - ext.min[0]),
      profundidade: Math.round(ext.max[1] - ext.min[1]),
      altura: Math.round(ext.max[2] - ext.min[2]),
    }, modelo.id + ': a pegada do catalogo nao bate com a medida do manifesto')
  }
})

test('o catalogo esta em sintonia com o gerador', () => {
  const saida = execFileSync('node', [GERADOR, '--verificar'], { cwd: raiz, encoding: 'utf8' })
  assert.match(saida, /sintonia/, 'o gerador nao confirma a sintonia do catalogo')
})

test('os sitios que importam os modelos carregam o catalogo', () => {
  for (const pagina of ['docs/pitch/composicao-servicos-3d.html', 'docs/pitch/landing-3d.html']) {
    const html = ler(pagina)
    assert.match(html, /src="cena\/anatomia-modelos\.js"/, pagina + ' tem de carregar o catalogo dos modelos')
  }
})

test('a orientacao de cada peca no pitch esta no catalogo', () => {
  const cat = catalogo()
  const orientacao = {}
  for (const modelo of cat.modelos) orientacao[modelo.id] = modelo.produto
  assert.deepEqual(orientacao, {
    motobomba: true,
    painel: true,
    incendio: true,
    'hydro-mpc': true,
    v8: true,
    eta: false
  }, 'a orientacao tem de ser a decisao do dono: cinco pecas da TW e uma de um terceiro')
  const eta = cat.modelos.find((m) => m.id === 'eta')
  assert.match(eta.terceiro || '', /SAAE/, 'a peca que nao e da TW tem de dizer de quem e')
})
