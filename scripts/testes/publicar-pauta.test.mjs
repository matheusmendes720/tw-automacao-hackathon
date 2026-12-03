/* Autoteste do publicador — o portao que falha fechado nao pode apodrecer.
 *
 * Invariantes do sanitizador (reutilizados) + novos testes de injetarMetas
 * e integracao minima (gerarHub + injetarMetas).
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, mkdtempSync, rmSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { aplicarRegras, NEGADO, FICHEIROS, injetarSha, injetarMetas, marcarSha, SITE_NAME, construirSite, refsLocais, caminhoDoAsset, assetsDoArtefacto, semLigacoesInternas, criarDetector, resumoDe } from '../publicar-pauta.mjs'
import { ficheirosVersionados } from '../manifesto.mjs'
import { gerarHub } from '../hub.mjs'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..', '..')
const fonte = readFileSync(join(raiz, 'scripts', 'publicar-pauta.mjs'), 'utf8')

/* -----------------------------------------------------------------------
   Invariantes existentes (reutilizados do original)
   ----------------------------------------------------------------------- */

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

test('INVARIANTE: nenhum ficheiro publicado mantem um path interno', () => {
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
  assert.ok(iConstrucao > 0, 'a construcao esta no codigo')
  /* A verificacao vive dentro da construcao: e a arvore ja escrita que ela olha.
   * A busca e feita no corpo da funcao, e nao no ficheiro inteiro: um helper
   * com um ciclo parecido nao pode mudar o que a verificacao garante. */
  const corpo = fonte.slice(iConstrucao)
  const iVerificacao = corpo.indexOf('for (const ficheiro of percorrer(base, []))')
  assert.ok(iVerificacao > 0, 'a verificacao esta dentro da construcao')
  const iEscritas = corpo.indexOf('escrever(base,')
  assert.ok(iEscritas > -1 && iEscritas < iVerificacao, 'a verificacao tem de olhar para a arvore ja escrita')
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
  const dir = mkdtempSync(join(tmpdir(), 'site-teste-'))
  const artefactos = [{ caminho: 'a.html', host: 'pages' }, { caminho: 'produto/index.html', host: 'publico' }]
  const { escritos: feitos } = construirSite(artefactos, dir, 'shaX', () => '<html><head></head></html>')
  assert.deepEqual(feitos, ['a.html'])
  const texto = readFileSync(join(dir, 'a.html'), 'utf8')
  assert.match(texto, /content="shaX"/)
  assert.equal(existsSync(join(dir, 'produto/index.html')), false, 'o produto nao entra na arvore do site')
  rmSync(dir, { recursive: true, force: true })
})

test('importar o modulo nao dispara um build', () => {
  assert.ok(typeof aplicarRegras === 'function')
})

/* -----------------------------------------------------------------------
   Novos testes: injetarMetas + noindex
   ----------------------------------------------------------------------- */

test('SITE_NAME foi exportado como constante', () => {
  assert.strictEqual(SITE_NAME, 'prancheta')
})

test('injetarMetas insere build-sha e robots:noindex quando faltam ambos', () => {
  const html = '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"></head><body></body></html>'
  const resultado = injetarMetas(html, 'sha123')
  assert.match(resultado, /<meta name="build-sha" content="sha123">/)
  assert.match(resultado, /<meta name="robots" content="noindex">/)
  assert.equal((resultado.match(/name="build-sha"/g) || []).length, 1)
  assert.equal((resultado.match(/name="robots"/g) || []).length, 1)
})

test('injetarMetas nao duplica quando a pagina já tem ambos os metas', () => {
  const html = `<!doctype html>\n<html><head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex">
  <meta name="build-sha" content="shaAntigo">
</head><body></body></html>`
  const resultado = injetarMetas(html, 'novaSha')
  assert.equal((resultado.match(/name="build-sha"/g) || []).length, 1)
  assert.equal((resultado.match(/name="robots"/g) || []).length, 1)
  // O SHA antigo não é substituído: injectarMetas só adiciona o que falta
  assert.match(resultado, /content="shaAntigo"/)
})

test('injetarMetas adiciona o que falta quando só ha um dos metas — valor existente preservado', () => {
  /* so build-sha presente — nao altera o valor existente */
  let r = injetarMetas('<html><head><meta name="build-sha" content="x"></head><body></body></html>', 'y')
  assert.equal((r.match(/name="build-sha"/g) || []).length, 1)
  assert.match(r, /content="x">/)          // SHA antigo preservado
  assert.match(r, /<meta name="robots" content="noindex">/)

  /* so robots noindex presente — nao altera o valor existente */
  r = injetarMetas('<html><head><meta name="robots" content="noindex"></head><body></body></html>', 'z')
  assert.match(r, /<meta name="build-sha" content="z">/)
  assert.equal((r.match(/name="robots"/g) || []).length, 1)
})

test('injetarMetas funciona sem </head> — prepend ao documento', () => {
  const resultado = injetarMetas('<p>corpo</p>', 'abc')
  // Prepend: primeiro robots (adicionado primeiro), depois build-sha
  assert.match(resultado, /<meta name="robots" content="noindex">/)
  assert.match(resultado, /<meta name="build-sha" content="abc">/)
  assert.match(resultado, /<p>corpo<\/p>/)
})

test('injetarMetas com pagina gerada por gerarHub nao duplica', () => {
  const htmlHub = gerarHub([{
    caminho: 'docs/a.html', host: 'pages', titulo: 'Doc A', descricao: 'Desc A', ordem: 1
  }], { nome: 'prancheta', sha: 'hub123', exclusoes: [], foraDoGit: [] })
  const resultado = injetarMetas(htmlHub, 'novoSha')
  assert.equal((resultado.match(/name="build-sha"/g) || []).length, 1)
  assert.equal((resultado.match(/name="robots"/g) || []).length, 1)
  // Conteúdo preservado — o título real do hub inclui sufixo
  assert.match(resultado, /<title>Catálogo de artefatos/)
})

/* -----------------------------------------------------------------------
   Integracao: gerarHub → injetarMetas → verificar .htmls
   ----------------------------------------------------------------------- */

test('gerarHub + injetarMetas produzem index.html com ambas as metas', () => {
  const entradas = [
    { caminho: 'docs/a.html', host: 'pages', titulo: 'Doc A', descricao: 'Primeiro', ordem: 1 },
    { caminho: 'docs/b.html', host: 'pages', titulo: 'Doc B', descricao: 'Segundo', ordem: 2 },
  ]
  const html = gerarHub(entradas, { nome: 'prancheta', sha: 'abc1234', exclusoes: [], foraDoGit: [] })
  const comMetas = injetarMetas(html, 'abc1234')

  // Ambas as metas presentes
  assert.match(comMetas, /<meta name="build-sha" content="abc1234">/)
  assert.match(comMetas, /<meta name="robots" content="noindex">/)

  // Sem duplicados
  assert.equal((comMetas.match(/name="build-sha"/g) || []).length, 1)
  assert.equal((comMetas.match(/name="robots"/g) || []).length, 1)
})

test('construirSite gera varios arquivos e cada um leva build-sha', () => {
  const dir = mkdtempSync(join(tmpdir(), 'site-build-'))
  try {
    const artefactos = [
      { caminho: 'a.html', host: 'pages' },
      { caminho: 'sub/b.html', host: 'pages' },
      { caminho: 'c.publico', host: 'publico' },
    ]
    const { escritos: feitos } = construirSite(artefactos, dir, 'shaABCD', (p) => `<html><head></head><body>${p}</body></html>`)
    assert.deepEqual(feitos, ['a.html', 'sub/b.html'])

    // Cada arquivo construido tem o build-sha
    for (const f of feitos) {
      const texto = readFileSync(join(dir, f), 'utf8')
      assert.match(texto, /content="shaABCD"/)
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('pipeline completo: gerarHub + injetarMetas para index + construirSite + post-proc para artefactos', () => {
  const dir = mkdtempSync(join(tmpdir(), 'site-full-'))
  try {
    const entradas = [
      { caminho: 'relatorio.html', host: 'pages', titulo: 'Relatório', descricao: 'Analise completa', ordem: 1 },
    ]

    /* 1. Hub index.html via gerarHub + injetarMetas */
    const indexRaw = gerarHub(entradas, { nome: 'prancheta', sha: 'fullSHA', exclusoes: [], foraDoGit: [] })
    const indexComMetas = injetarMetas(indexRaw, 'fullSHA')
    assert.match(indexComMetas, /<meta name="build-sha" content="fullSHA">/)
    assert.match(indexComMetas, /<meta name="robots" content="noindex">/)

    /* 2. Artefactos via construirSite */
    mkdirSync(dir, { recursive: true })
    const { escritos: feitos } = construirSite(entradas, dir, 'fullSHA', (p) => `<html><head><title>${p}</title></head><body> conteudo </body></html>`)

    assert.deepEqual(feitos, ['relatorio.html'])

    /* 3. Post-processamento igual ao modoBuild: injetarMetas em cada arquivo construido.
     * construirSite injeta build-sha; injetarMetas adiciona robots:noindex sem desfazer. */
    for (const f of feitos) {
      const caminho = join(dir, f)
      if (existsSync(caminho)) {
        writeFileSync(caminho, injetarMetas(readFileSync(caminho, 'utf8'), 'fullSHA'), 'utf8')
      }
    }

    /* 4. Verificar ambos os .html sobem ambas as metas */
    const files = [join(dir, 'index.html'), join(dir, 'relatorio.html')]
    writeFileSync(files[0], indexComMetas, 'utf8')
    let totalHtml = 0
    let comAmbas = 0
    for (const f of files.filter(existsSync)) {
      totalHtml++
      const t = readFileSync(f, 'utf8')
      if (/<meta name="build-sha"[^>]*>/.test(t) && /<meta name="robots"[^>]*noindex[^>]*>/.test(t)) {
        comAmbas++
      }
    }
    assert.equal(comAmbas, totalHtml, `${comAmbas}/${totalHtml} HTML tem ambas as metas`)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('refsLocais apanha src, href, poster e url(), e ignora o que nao e local', () => {
  const html = '<img src="a.jpg"><a href="./b.html">x</a><video poster="c.png"></video>'
    + '<div style="background:url(\'d/f.jpg\')"></div>'
    + '<a href="https://x/y">z</a><img src="data:image/png;base64,AAA"><a href="#topo">t</a><a href="/abs">a</a>'
  const refs = refsLocais(html).sort()
  assert.deepEqual(refs, ['a.jpg', './b.html', 'c.png', 'd/f.jpg'].sort())
})

test('caminhoDoAsset resolve relativos e recusa sair do repo', () => {
  assert.equal(caminhoDoAsset('docs/panorama/mood-board.html', 'frames/f1.jpg'), 'docs/panorama/frames/f1.jpg')
  assert.equal(caminhoDoAsset('docs/panorama/mood-board.html', './frames/f1.jpg'), 'docs/panorama/frames/f1.jpg')
  assert.equal(caminhoDoAsset('docs/panorama/x.html', '../pesquisa/y.md'), 'docs/pesquisa/y.md')
  assert.equal(caminhoDoAsset('docs/a.html', '../../fora.jpg'), null)
  assert.equal(caminhoDoAsset('docs/a.html', '/abs.jpg'), null)
})

test('assetsDoArtefacto copia media versionada e nunca um .md', () => {
  const html = '<img src="frames/f1.jpg"><a href="../pesquisa/dossie.md">d</a><img src="frames/nao-existe.jpg">'
  const versionados = new Set(['docs/panorama/frames/f1.jpg', 'docs/pesquisa/dossie.md'])
  assert.deepEqual(assetsDoArtefacto('docs/panorama/mood-board.html', html, versionados), ['docs/panorama/frames/f1.jpg'])
})

test('as imagens reais do deck sao todas versionadas e reconhecidas', () => {
  const html = readFileSync(join(raiz, 'docs/pitch/deck.html'), 'utf8')
  const assets = assetsDoArtefacto('docs/pitch/deck.html', html, new Set(ficheirosVersionados()))
  /* Tres ilustracoes + os tres quadros da serie nova que entram nas laminas 3 e 4,
   * mais a captura real do prototipo da lamina 5. Nenhum quadro do insert entra
   * no ecra: o insert serve o arco, o ecra serve o argumento (N3, §15.2). */
  assert.equal(assets.length, 7, 'tres ilustracoes, tres quadros da serie nova e a captura, veio ' + assets.length)
  assert.equal(assets.filter((a) => a.endsWith('.jpg')).length, 6, 'as seis imagens geradas')
  assert.equal(assets.filter((a) => a.endsWith('.png')).length, 1, 'a captura real do prototipo')
  assert.equal(assets.filter((a) => a.startsWith('docs/pitch/illustrations/')).length, 3, 'tres ilustracoes')
  assert.deepEqual(
    assets.filter((a) => a.startsWith('docs/pitch/frames/')).sort(),
    [
      'docs/pitch/frames/nano-B1-passagem-de-turno.jpg',
      'docs/pitch/frames/nano-B3-calibracao-cronometro.jpg',
      'docs/pitch/frames/nano-E2-metodo-escrito-a-mao.jpg',
    ],
    'os tres quadros da serie nova',
  )
  assert.equal(assets.filter((a) => /BN-\d/.test(a)).length, 0, 'nenhum quadro do insert no ecra')
  assert.ok(assets.includes('docs/pitch/capturas/produto-pauta-expedicao.png'), 'a captura real do prototipo entra no site')
})

/* O portao apanha nomes de pessoas pelo resumo criptografico — o nome nao
 * pode estar escrito no repositorio (que e publico), nem neste ficheiro. O
 * teste usa um nome ficticio e calcula o resumo a partir dele. */
test('o portao apanha nomes por resumo e substitui pelo rotulo neutro', () => {
  const ficticio = 'Fulano de Teste'
  const det = criarDetector([{ resumos: [resumoDe(ficticio)], substituto: 'a pessoa' }])
  const achados = det('Fulano de Teste validou o processo na oficina')
  assert.equal(achados.length, 1, 'uma occorrencia')
  assert.equal(achados[0].substituto, 'a pessoa')
  /* o nome completo e o par sao apanhados, sem se sobreporem */
  const det2 = criarDetector([{ resumos: [resumoDe(ficticio), resumoDe('Fulano de')], substituto: 'a pessoa' }])
  assert.equal(det2('Fulano de Teste e Fulano de Silverio').length, 2, 'duas occorrencias')
  /* o rotulo entra no texto pelo caminho normal das regras */
  assert.ok(aplicarRegras('o responsavel Fulano de Teste').includes('o responsavel'), 'o texto em volta fica')
})

test('semLigacoesInternas tira a ligacao e deixa o texto', () => {
  const html = '<p><a class="z" href="../pesquisa/dossie.md">o dossie</a> e mais</p>'
  const saida = semLigacoesInternas(html)
  assert.ok(!saida.includes('.md'), 'sem href para .md')
  assert.ok(saida.includes('o dossie'), 'o texto fica')
  assert.ok(!/<a\b/.test(saida), 'o <a> desaparece')
})

/* -----------------------------------------------------------------------
   Endereco publico, ligacoes reescritas e media indexada
   ----------------------------------------------------------------------- */

test('o endereco publico do artefacto e o link do manifesto, nao o caminho do repo', () => {
  const dir = mkdtempSync(join(tmpdir(), 'site-link-'))
  try {
    const artefactos = [
      { caminho: 'docs/panorama/mood-board.html', host: 'pages', link: '/direccao-visual.html' },
    ]
    const { escritos } = construirSite(artefactos, dir, 'shaX', () => '<html><head></head><body>x</body></html>')
    assert.deepEqual(escritos, ['direccao-visual.html'], 'o ficheiro e publicado no endereco proprio')
    assert.ok(existsSync(join(dir, 'direccao-visual.html')), 'o ficheiro existe no endereco proprio')
    assert.ok(!existsSync(join(dir, 'docs', 'panorama', 'mood-board.html')), 'nao fica uma copia no caminho do repo')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('uma ligacao interna para outro artefacto passa a usar o endereco publico', () => {
  const dir = mkdtempSync(join(tmpdir(), 'site-relink-'))
  try {
    const artefactos = [
      { caminho: 'docs/panorama/panorama.html', host: 'pages', link: '/panorama.html' },
      { caminho: 'docs/panorama/wireframe.html', host: 'pages', link: '/wireframe.html' },
    ]
    construirSite(artefactos, dir, 'shaY', () => '<html><head></head><body><a href="./wireframe.html">w</a></body></html>')
    const texto = readFileSync(join(dir, 'panorama.html'), 'utf8')
    assert.ok(texto.includes('href="wireframe.html"'), 'a ligacao interna usa o endereco publico, relativo ao lugar do artefacto')
    assert.ok(!texto.includes('./wireframe.html'), 'a ligacao ao caminho do repo desapareceu')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('a media da pasta do artefacto e copiada e indexada', () => {
  const dir = mkdtempSync(join(tmpdir(), 'site-media-'))
  try {
    const artefactos = [
      { caminho: 'docs/artifacts/dossie.html', host: 'pages', link: '/artefactos/dossie.html' },
    ]
    const todos = ['docs/artifacts/dossie.html', 'docs/artifacts/foto.jpg', 'docs/artifacts/clip.mp4']
    const copiados = []
    const { media } = construirSite(artefactos, dir, 'shaZ', () => '<html><head></head><body>x</body></html>', {
      versionados: new Set(todos),
      todos,
      escreverAsset: (destino, caminho) => { copiados.push(caminho); writeFileSync(destino, 'binario') },
    })
    assert.ok(copiados.includes('docs/artifacts/foto.jpg'), 'a foto da pasta e copiada')
    assert.ok(copiados.includes('docs/artifacts/clip.mp4'), 'o video da pasta e copiado')
    const itens = media['artefactos/dossie.html'] || []
    assert.equal(itens.length, 2, 'a media fica indexada por artefacto')
    assert.ok(itens.some((m) => m.url === 'artefactos/foto.jpg'), 'a media indexada tem o endereco publico, relativo a raiz do site')
    assert.ok(existsSync(join(dir, 'artefactos', 'foto.jpg')), 'a media fica ao lado do artefacto')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('o produto leva o marcador do commit que o produziu', () => {
  const dir = mkdtempSync(join(tmpdir(), 'produto-'))
  try {
    writeFileSync(join(dir, 'index.html'), '<html><head><title>PAUTA</title></head><body></body></html>')
    writeFileSync(join(dir, 'app.css'), 'body{color:#000}')
    const marcados = marcarSha(dir, 'abc1234')
    assert.equal(marcados, 1, 'so as paginas HTML levam o marcador')
    assert.match(readFileSync(join(dir, 'index.html'), 'utf8'), /<meta name="build-sha" content="abc1234">/)
    assert.doesNotMatch(readFileSync(join(dir, 'app.css'), 'utf8'), /build-sha/, 'o CSS nao leva marcador')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('sem SHA nao ha marcador: o build legado continua sem ele', () => {
  const dir = mkdtempSync(join(tmpdir(), 'produto-'))
  try {
    writeFileSync(join(dir, 'index.html'), '<html><head></head><body></body></html>')
    assert.equal(marcarSha(dir, ''), 0, 'sem SHA nao se marca nada')
    assert.doesNotMatch(readFileSync(join(dir, 'index.html'), 'utf8'), /build-sha/)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
