/* Pagina-catalogo dos artefactos publicaveis.
 *
 * Recebe a lista do manifesto e devolve UMA pagina HTML autonoma: cabecalho com
 * o nome do sitio e o SHA do commit, um <article> por artefacto na ordem dada,
 * e uma seccao "Nao publicados" com o que ficou de fora e por que razao.
 *
 * Registo visual do repo (AGENTS.md): papel, grafite, e o vermelho do skid como
 * unico acento; separadores sao linhas de cota. Anti-padrao explicito — nada de
 * cards arredondados com barra de acento lateral.
 *
 * Autossuficiencia: so <style> interno. Nenhuma referencia externa — sem <link>,
 * sem <script src>, sem webfont, sem SVG com xmlns da w3.org. A unica URL
 * absoluta permitida e o link do host do produto (o repositorio publico). O gate do site (e o teste
 * `scripts/testes/hub.test.mjs`) confirmam isso.
 *
 * Uso normal via publicar-pauta; gerarHub e puro e nao toca no disco.
 */

import { posix } from 'node:path'

/** Escapa texto para entrada em HTML (conteudo e atributos entre aspas). */
function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Normaliza o emparelhamento caminho->razao: aceita mapa (objecto) ou lista de {caminho, razao}. */
function pares(x) {
  if (!x) return []
  if (Array.isArray(x)) {
    return x
      .map((o) => (o && o.caminho != null ? { caminho: o.caminho, razao: o.razao == null ? '' : o.razao } : null))
      .filter(Boolean)
  }
  return Object.entries(x).map(([caminho, razao]) => ({ caminho, razao: String(razao == null ? '' : razao) }))
}

/** Numeros em pt-BR: milhar com ponto, decimal com virgula. */
function numPt(n) {
  const [inteiro, frac] = String(n).split('.')
  const mil = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return frac ? mil + ',' + frac : mil
}

/** Um paragrafo "nao publicado" — caminho + razao, em texto puro. */
function linhaNaoPublicado(item, prefixo) {
  return (
    '    <li class="fora">\n' +
    `      <span class="caminho-fora">${esc(prefixo)}${esc(item.caminho)}</span>\n` +
    `      <span class="razao">${esc(item.razao)}</span>\n` +
    '    </li>'
  )
}

/** O endereco publico de um artefacto: o link proprio do manifesto; sem link,
 * o caminho do repo. O construtor do site e o catalogo usam esta mesma funcao:
 * e o que garante que a ligacao e o ficheiro publicado sao o mesmo. */
export function publicoDe(e) {
  const link = e && e.link ? String(e.link).trim() : ''
  const bruto = link.startsWith('/') ? link : '/' + (e ? e.caminho : '/')
  return bruto.replace(/^\/+/, '')
}

/** O caminho de `de` (o ficheiro que liga) ate `para` (o alvo), relativo.
 * O site vive num sub-caminho (github.io/<repo>/): um endereco absoluto
 * resolveria para fora do site, e o 404 seria silencioso. */
export function relativoDe(de, para) {
  const rel = posix.relative(posix.dirname(de), para)
  return rel === '' ? para : rel
}

/** Pre-visualizacao: iframe para pages, frase + link para o host do produto. */
function previa(e, urlPublico) {
  if (e.host === 'publico') {
    const url = urlPublico ? esc(urlPublico) : ''
    return (
      '      <div class="previa-host">\n' +
      '        <p class="nota-host">Este artefato vive no repositório público, com o seu próprio Pages — fora do catálogo, por decisão.</p>\n' +
      (url ? `        <p><a class="abrir-host" href="${url}">abrir no repositório público</a></p>\n` : '') +
      '      </div>'
    )
  }
  // pages (e qualquer outro host com conteudo servido no sitio): iframe lazy, propocao fixa, sem borda.
  return (
    '      <figure class="previa">\n' +
    `        <iframe src="${esc(publicoDe(e))}" loading="lazy" title="${esc(e.titulo)}"></iframe>\n` +
    '        <figcaption class="legenda">pré-visualização embutida</figcaption>\n' +
    '      </figure>'
  )
}

/** Um <article> do catalogo, na ordem dada. */
function artigo(e, i, urlPublico, media) {
  const posicao = numPt(i + 1)
  /* Só o que é servido no próprio sitio ganha ligação interna. Um artefacto de host
   * proprio (o repositorio publico) liga-se pelo host dele em `previa`; uma ligação para /<caminho>
   * daria 404 no site publicado — foi o que aconteceu na primeira publicacao. */
  const ligacaoLocal = e.host === 'pages'
    ? `      <a class="abrir" href="${esc(publicoDe(e))}">abrir artefato</a>\n`
    : ''
  /* A media que o artefacto traz (frames, imagens, video) fica indexada aqui:
   * e o que permite inspeccionar a media sem abrir a pagina. */
  const itens = (media && media[publicoDe(e)]) || []
  const blocoMedia = itens.length
    ? '      <p class="media"><span class="rotulo">media</span>' +
      itens.map((m) => `<a href="${esc(m.url)}">${esc(m.nome)}</a>`).join(' · ') + '</p>\n'
    : ''
  return (
    '    <article class="pecas">\n' +
    '      <header class="cabecalho-peca">\n' +
    `        <span class="ordem-num">${posicao}</span>\n` +
    `        <h2 class="titulo">${esc(e.titulo)}</h2>\n` +
    '      </header>\n' +
    `      <p class="linha-descricao">${esc(e.descricao)}</p>\n` +
    `      <p class="caminho"><span class="rotulo">endereço</span><code>${esc(publicoDe(e))}</code></p>\n` +
    `      <p class="caminho"><span class="rotulo">fonte</span><code>${esc(e.caminho)}</code></p>\n` +
    ligacaoLocal +
    blocoMedia +
    previa(e, urlPublico) + '\n' +
    '    </article>'
  )
}

/** O CSS do sitio. Tokens primeiro, depois o layout; zero recursos externos. */
const ESTILO = [
  ':root{',
  '  --papel:#f3efe6;',
  '  --grafite:#26241f;',
  '  --vermelho:#b2372e;',
  '  --linha:color-mix(in srgb, var(--grafite) 34%, var(--papel));',
  '  --suave:color-mix(in srgb, var(--grafite) 62%, var(--papel));',
  '  --painel:color-mix(in srgb, var(--papel) 90%, var(--grafite) 10%);',
  '}',
  '*{box-sizing:border-box;}',
  'html{-webkit-text-size-adjust:100%;}',
  'body{',
  '  margin:0;padding:clamp(1rem,4vw,3rem);',
  '  background:var(--papel);color:var(--grafite);',
  '  font:400 clamp(1rem,0.55vw+0.85rem,1.125rem)/1.6 "Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;',
  '  max-width:72rem;margin-inline:auto;',
  '}',
  'code,.num,.caminho-fora{font-family:"SFMono-Regular",ui-monospace,Menlo,Consolas,"Liberation Mono",monospace;}',
  'h1,h2{font-weight:600;letter-spacing:-0.01em;line-height:1.2;margin:0;}',
  /* cabecalho do sitio: nome como ficha de oficina, nao como banner */
  'header.sitio{border-bottom:2px solid var(--grafite);padding-bottom:1.5rem;margin-bottom:2.5rem;}',
  'header.sitio .nome{font-size:clamp(1.9rem,4vw,3rem);color:var(--grafite);}',
  'header.sitio .chave{margin-top:.6rem;color:var(--suave);font-size:.95rem;display:flex;gap:1.25rem;flex-wrap:wrap;}',
  'header.sitio .chave code{background:var(--painel);padding:.05rem .45rem;border:1px solid var(--linha);}',
  'header.sitio .lede{margin:.9rem 0 0;max-width:46rem;color:var(--suave);}',
  /* linha de cota como separador: filete com dois rebites nas pontas, sem SVG */
  '.cota{border:0;height:1px;background:var(--linha);margin:2.25rem 0;position:relative;}',
  '.cota::before,.cota::after{content:"";position:absolute;top:-4px;width:1px;height:9px;background:var(--linha);}',
  '.cota::before{left:0;}',
  '.cota::after{right:0;}',
  /* um artigo: sem card arredondado, sem barra de acento; so um fio superior e a ficha numerada */
  '.pecas{border-top:1px solid var(--linha);padding-top:1.5rem;}',
  '.cabecalho-peca{display:flex;align-items:baseline;gap:1rem;}',
  '.ordem-num{',
  '  font-size:1.6rem;line-height:1;color:var(--vermelho);font-weight:600;',
  '  min-width:2.25rem;font-variant-numeric:tabular-nums;',
  '}',
  '.titulo{font-size:clamp(1.25rem,2vw,1.6rem);}',
  '.linha-descricao{margin:.5rem 0 .9rem;color:var(--suave);max-width:50rem;}',
  '.caminho{margin:.2rem 0 .9rem;font-size:.9rem;color:var(--suave);display:flex;gap:.6rem;flex-wrap:wrap;}',
  '.caminho .rotulo{text-transform:uppercase;letter-spacing:.08em;font-size:.72rem;color:var(--vermelho);align-self:center;}',
  '.caminho code{background:var(--painel);border:1px solid var(--linha);padding:.1rem .5rem;color:var(--grafite);}',
  '.media{font-size:.85rem;color:var(--suave);display:flex;gap:.6rem;flex-wrap:wrap;align-items:baseline;}',
  '.media .rotulo{text-transform:uppercase;letter-spacing:.08em;font-size:.72rem;color:var(--vermelho);}',
  '.media a{color:var(--grafite);border-bottom:1px solid var(--linha);}',
  /* o unico acento: o vermelho do skid no link, sem sublinhado decorativo */
  'a.abrir,a.abrir-host{',
  '  display:inline-block;color:var(--vermelho);text-decoration:none;',
  '  border-bottom:1px solid var(--vermelho);padding-bottom:.05rem;font-weight:600;',
  '}',
  'a.abrir:hover,a.abrir:focus,a.abrir-host:hover,a.abrir-host:focus{background:color-mix(in srgb,var(--vermelho) 12%,var(--papel));}',
  /* pre-visualizacao embutida: moldura de papel, propocao 16/9 fixa, sem borda no iframe */
  'figure.previa{margin:1.25rem 0 0;padding:0;}',
  'figure.previa iframe{',
  '  display:block;width:100%;aspect-ratio:16/9;border:0;',
  '  background:var(--painel);',
  '}',
  'figure.previa .legenda{',
  '  margin-top:.4rem;font-size:.78rem;color:var(--suave);text-transform:uppercase;letter-spacing:.08em;',
  '}',
  '.previa-host{margin-top:1.25rem;border-left:0;padding:.25rem 0;}',
  '.nota-host{margin:.2rem 0 .6rem;color:var(--suave);max-width:42rem;}',
  /* seccao "Nao publicados": texto puro, lista corrida, sem embelezamento */
  'section.nao-publicados{margin-top:3rem;}',
  'section.nao-publicados h2{font-size:1.2rem;color:var(--grafite);}',
  'section.nao-publicados .aviso{color:var(--suave);font-size:.92rem;margin:.5rem 0 1.25rem;}',
  'ul.lista-fora{list-style:none;margin:0;padding:0;}',
  'li.fora{border-top:1px solid var(--linha);padding:.7rem 0;display:grid;gap:.2rem;}',
  '.caminho-fora{font-size:.9rem;color:var(--grafite);word-break:break-all;}',
  '.razao{font-size:.9rem;color:var(--suave);}',
  '.vazio{color:var(--suave);font-style:italic;}',
  'footer.sitio{margin-top:3rem;border-top:2px solid var(--grafite);padding-top:1rem;color:var(--suave);font-size:.85rem;}',
].join('\n')

/**
 * Devolve a pagina HTML completa do catalogo, como string.
 *
 * @param entradas  array do manifesto: [{ caminho, ordem, host, titulo, descricao }] (ordem respeitada)
 * @param opcoes    { nome, sha, exclusoes, foraDoGit, urlPublico }
 */
export function gerarHub(entradas, opcoes) {
  const o = opcoes || {}
  const nome = o.nome == null ? '' : String(o.nome)
  const sha = o.sha == null ? '' : String(o.sha)
  const lista = Array.isArray(entradas) ? entradas : []
  const excl = pares(o.exclusoes)
  const fora = pares(o.foraDoGit)

  const artigos = lista.map((e, i) => artigo(e, i, o.urlPublico, o.media)).join('\n    <hr class="cota">\n')

  const naoPublicados = []
  for (const item of fora) naoPublicados.push(linhaNaoPublicado(item, 'fora do git · '))
  for (const item of excl) naoPublicados.push(linhaNaoPublicado(item, 'excluido · '))
  const blocoFora = naoPublicados.length
    ? '    <ul class="lista-fora">\n' + naoPublicados.join('\n') + '\n    </ul>'
    : '    <p class="vazio">Nada ficou de fora nesta lista.</p>'

  const total = numPt(lista.length)

  return (
    '<!doctype html>\n' +
    '<html lang="pt-BR">\n' +
    '<head>\n' +
    '  <meta charset="utf-8">\n' +
    '  <meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '  <meta name="robots" content="noindex">\n' +
    `  <meta name="build-sha" content="${esc(sha)}">\n` +
    '  <title>Catálogo de artefatos — leitura na ordem</title>\n' +
    '  <style>\n' + ESTILO + '\n  </style>\n' +
    '</head>\n' +
    '<body>\n' +
    '  <header class="sitio">\n' +
    `    <h1 class="nome">${esc(nome)}</h1>\n` +
    '    <div class="chave">\n' +
    `      <span>commit <code>${esc(sha)}</code></span>\n` +
    `      <span>${total} artefato(s) listados</span>\n` +
    '    </div>\n' +
    '    <p class="lede">Esta é a ordem de leitura dos artefactos: cada peça abaixo é um documento autossuficiente, apresentada da introdução à entrega.</p>\n' +
    '  </header>\n' +
    '  <main>\n' +
    (artigos || '    <p class="vazio">Sem artefatos nesta remessa.</p>') + '\n' +
    '  </main>\n' +
    '  <hr class="cota">\n' +
    '  <section class="nao-publicados">\n' +
    '    <h2>Não publicados</h2>\n' +
    '    <p class="aviso">Peças conhecidas que não entram no ar, com a razão de cada uma.</p>\n' +
    blocoFora + '\n' +
    '  </section>\n' +
    '  <footer class="sitio">\n' +
    `    <p>Gerado a partir do manifesto · build <code>${esc(sha)}</code>.</p>\n` +
    '  </footer>\n' +
    '</body>\n' +
    '</html>\n'
  )
}
