/* Testes do gerarHub — a pagina-catalogo dos artefactos.
 *
 * Rodar:  node --test --test-reporter=tap scripts/testes/hub.test.mjs
 *
 * Cobre o contrato do entregavel: um link por entrada, iframe so para host
 * pages, a linha da razao de cada exclusao, as duas metas, o nome do sitio uma
 * unica vez e a autossuficiencia (nenhuma URL absoluta fora do link do produto).
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gerarHub } from '../hub.mjs'

const URL_PUBLICO = 'https://matheusmendes720.github.io/pauta/'

/* Uma sentinela que nao colide com nenhum titulo/descricao/caminho: assim o
 * teste "o nome aparece uma vez" mede mesmo o nome do sitio, nao um substring. */
const NOME = 'SENTINELA-HUB-9X'

const ENTRADAS = [
  { caminho: 'docs/knowledge-base/diagramas.html', ordem: 10, host: 'pages', titulo: 'Engenharia reversa do processo', descricao: 'Cadeia de valor e curva de capacidade.' },
  { caminho: 'prototipo.html', ordem: 20, host: 'pages', titulo: 'Prototipo de baixa fidelidade', descricao: 'Os seis estados navegaveis sem rede.' },
  { caminho: 'prototypes/plano/index.html', ordem: 30, host: 'publico', titulo: 'Produto de dados', descricao: 'Seis vistas com os CSV a vista.' },
]

const OPCOES = {
  nome: NOME,
  sha: 'a9af154',
  urlPublico: URL_PUBLICO,
  exclusoes: {
    'apps/pcp/index.html': 'shell do Vite: sem build os assets dao 404',
  },
  foraDoGit: {
    'docs/privado/pitch/deck/deck.html': 'gitignored (sigilo): nenhum job o ve',
  },
}

const contagem = (s, re) => (s.match(re) || []).length

test('gera um documento HTML completo com doctype, head e body', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  assert.match(h, /^<!doctype html>/, 'deve comecar com doctype')
  assert.match(h, /<html lang="pt-BR">/)
  assert.match(h, /<head>[\s\S]*<\/head>/)
  assert.match(h, /<body>[\s\S]*<\/body>/)
  assert.match(h, /<\/html>\s*$/, 'deve terminar com </html>')
})

test('um link publico por entrada: caminho local para pages, host proprio para o resto', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  const paginas = ENTRADAS.filter((e) => e.host === 'pages')
  assert.equal(contagem(h, /class="abrir"/g), paginas.length, 'exatamente um .abrir por artefacto servido no sitio')
  for (const e of paginas) {
    assert.ok(h.includes(`href="${e.caminho}"`), `link publico de ${e.caminho}`)
  }
  for (const e of ENTRADAS.filter((x) => x.host !== 'pages')) {
    assert.ok(!h.includes(`href="${e.caminho}"`), `sem ligação local para ${e.caminho}: o site não o serve`)
    assert.ok(h.includes(`class="abrir-host"`), 'o artefacto de host próprio tem a sua própria ligação')
  }
})

test('iframe so para host pages, com lazy, title e propocao fixa', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  const paginas = ENTRADAS.filter((e) => e.host === 'pages').length
  assert.equal(contagem(h, /<iframe\b/g), paginas, 'um iframe por artefacto pages')
  for (const e of ENTRADAS) {
    if (e.host === 'pages') {
      assert.ok(h.includes(`<iframe src="${e.caminho}" loading="lazy" title="${e.titulo}"`), `iframe de ${e.caminho}`)
    } else {
      // o host do produto nao leva iframe, leva a frase de host proprio
      assert.ok(!h.includes(`iframe src="/${e.caminho}"`), `o produto nao deve ser iframeado ${e.caminho}`)
      assert.match(h, /vive no repositório público/, 'frase de host do produto')
    }
  }
  assert.match(h, /iframe\{[\s\S]*?aspect-ratio:16\/9/, 'propocao 16/9 fixa no iframe')
  assert.match(h, /iframe\{[\s\S]*?border:0/, 'iframe sem borda')
})

test('a razao de cada exclusao e de cada fora-do-git aparece em "Nao publicados"', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  assert.match(h, /<section class="nao-publicados">/)
  assert.ok(h.includes('Nao publicados') || h.includes('Não publicados'), 'cabecalho da seccao')
  for (const [caminho, razao] of Object.entries(OPCOES.exclusoes)) {
    assert.ok(h.includes(caminho), `caminho excluido ${caminho}`)
    assert.ok(h.includes(razao), `razao da exclusao: ${razao}`)
  }
  for (const [caminho, razao] of Object.entries(OPCOES.foraDoGit)) {
    assert.ok(h.includes(caminho), `caminho fora-do-git ${caminho}`)
    assert.ok(h.includes(razao), `razao do fora-do-git: ${razao}`)
  }
})

test('as duas metas: robots noindex e build-sha com o commit', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  assert.ok(h.includes('<meta name="robots" content="noindex">'), 'meta robots noindex')
  assert.ok(h.includes(`<meta name="build-sha" content="${OPCOES.sha}">`), 'meta build-sha com o sha')
  // ambas dentro do <head>
  const head = h.slice(h.indexOf('<head>'), h.indexOf('</head>'))
  assert.ok(head.includes('noindex'), 'robots dentro do head')
  assert.ok(head.includes(`build-sha" content="${OPCOES.sha}"`), 'build-sha dentro do head')
})

test('o nome do sitio aparece exactamente uma vez', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  assert.equal(contagem(h, new RegExp(NOME.replace(/[-]/g, '\\-', 'g'), 'g')), 1, 'uma unica ocorrencia do nome')
  assert.ok(h.includes(`<h1 class="nome">${NOME}</h1>`), 'o nome esta no h1 do cabecalho')
})

test('autossuficiente: nenhuma URL absoluta fora do link do produto', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  assert.equal(contagem(h, new RegExp(URL_PUBLICO.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')), 1, 'o link do produto aparece (uma vez)')
  const semProduto = h.split(URL_PUBLICO).join('')
  assert.ok(!semProduto.includes('http://'), 'sem http:// alem do produto')
  assert.ok(!semProduto.includes('https://'), 'sem https:// alem do produto')
  // sem recursos externos de qualquer tipo
  assert.ok(!/<link\b/i.test(h), 'sem <link>')
  assert.ok(!/<script\b/i.test(h), 'sem <script>')
  assert.ok(!/<img\b/i.test(h), 'sem <img>')
  assert.ok(!/url\(/i.test(h), 'sem url() no CSS')
  assert.ok(!/@import/i.test(h), 'sem @import')
})

test('os artigos saem na ordem dada, com o numero de posicao', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  const pos = ENTRADAS.map((e) => h.indexOf(`<h2 class="titulo">${e.titulo}</h2>`))
  assert.ok(pos.every((p) => p > -1), 'todos os titulos presentes')
  assert.deepEqual([...pos].sort((a, b) => a - b), pos, 'ordem respeitada')
  // numeracao pt-BR: posicoes 1, 2, 3
  assert.ok(h.includes('<span class="ordem-num">1</span>'), 'posicao 1')
  assert.ok(h.includes('<span class="ordem-num">2</span>'), 'posicao 2')
  assert.ok(h.includes('<span class="ordem-num">3</span>'), 'posicao 3')
})

test('escapa HTML em titulos, descricoes e caminhos', () => {
  const sujos = [{ caminho: 'a&b/x<y.html', ordem: 1, host: 'pages', titulo: 'T<i>tle & "coisa"', descricao: "d'esc <script>" }]
  const h = gerarHub(sujos, { nome: 'N', sha: 's', exclusoes: {}, foraDoGit: {} })
  assert.ok(h.includes('a&amp;b/x&lt;y.html'), 'caminho escapado no href/texto')
  assert.ok(h.includes('T&lt;i&gt;tle &amp; &quot;coisa&quot;'), 'titulo escapado')
  assert.ok(!h.includes('<script'), 'descricao hostil nao injeta script')
})

test('emparceiramento flexivel: exclusoes/foraDoGit aceitam lista de objetos', () => {
  const h = gerarHub([], {
    nome: 'Sitio',
    sha: 'zzz',
    exclusoes: [{ caminho: 'docs/um.html', razao: 'razao um' }],
    foraDoGit: [{ caminho: 'docs/dois.html', razao: 'razao dois' }],
  })
  assert.ok(h.includes('docs/um.html') && h.includes('razao um'), 'exclusao em lista')
  assert.ok(h.includes('docs/dois.html') && h.includes('razao dois'), 'fora-do-git em lista')
})

test('lista vazia nao rebenta: header e seccoes na mesma presentes', () => {
  const h = gerarHub([], { nome: 'Vazio', sha: '000', exclusoes: {}, foraDoGit: {} })
  assert.ok(h.includes('<h1 class="nome">Vazio</h1>'), 'cabecalho presente')
  assert.match(h, /Sem artefatos|nao-publicados/)
  assert.ok(!/undefined|NaN|\[object/.test(h), 'sem lixo de interpolacao')
})

test('nenhuma ligacao interna aponta para um artefacto que o site nao serve', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  const internos = [...h.matchAll(/href="(?!https?:)([^"/][^"]*)"/g)].map((m) => m[1])
  assert.ok(internos.length > 0, 'tem de haver ligacoes internas')
  const servidos = new Set(ENTRADAS.filter((e) => e.host === 'pages').map((e) => e.caminho))
  for (const href of internos) {
    assert.ok(servidos.has(href), 'ligacao interna para ' + href + ' nao e servida pelo site (host != pages)')
  }
})

test('o artefacto de host proprio liga-se pelo host dele, nao por um caminho local', () => {
  const h = gerarHub(ENTRADAS, OPCOES)
  const produto = ENTRADAS.find((e) => e.host === 'publico')
  assert.ok(!h.includes('href="' + produto.caminho + '"'), 'nao pode haver ligacao local para o produto')
  assert.ok(h.includes('href="' + URL_PUBLICO + '"'), 'tem de haver ligacao para o host do produto')
})

test('sem host configurado o produto nao ganha ligacao nenhuma', () => {
  const h = gerarHub(ENTRADAS, { nome: NOME, sha: 'abc', urlPublico: '' })
  const produto = ENTRADAS.find((e) => e.host === 'publico')
  assert.ok(!h.includes('href="' + produto.caminho + '"'), 'sem caminho local')
  assert.ok(!h.includes('class="abrir-host"'), 'sem ligacao para host nenhum')
  const externas = (h.match(/https?:\/\/[^"'\s>]+/g) || [])
  assert.deepEqual(externas, [], 'sem URL absoluta: ' + externas.join(','))
  assert.ok(/host/i.test(h), 'a entrada diz que o host nao esta configurado')
})
