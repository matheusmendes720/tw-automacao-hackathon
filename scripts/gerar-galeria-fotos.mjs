/* scripts/gerar-galeria-fotos.mjs
 *
 * Gera a galeria publica das onze pecas observadas.
 *
 * Uma fonte, uma saida: a galeria le a leitura do relatorio publico
 * (docs/knowledge-base/relatorio-ciclo-os.html) e escreve
 * docs/knowledge-base/galeria-fotos.html. O texto nao esta escrito duas
 * vezes: se o relatorio muda, a galeria muda com ele, e o portao
 * (--verificar) falha o CI quando o ficheiro commitado diverge do gerado.
 *
 * As fotografias nao estao no repositorio. A galeria e publica; os
 * enderecos das imagens sao da equipa e chegam pelo endereco da pagina:
 * ?base= aponta para a pasta com os onze ficheiros (f01.jpg a f11.jpg),
 * ?mapa= aponta para onze enderecos soltos. Nenhum endereco entra no git
 * nem na pagina publicada.
 *
 * Uso:
 *   node scripts/gerar-galeria-fotos.mjs              escreve a galeria
 *   node scripts/gerar-galeria-fotos.mjs --verificar  falha se divergir
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const NL = String.fromCharCode(10)
const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const RELATORIO = 'docs/knowledge-base/relatorio-ciclo-os.html'
const SAIDA = 'docs/knowledge-base/galeria-fotos.html'

/* ------------------------------------------------------------------ texto */

function semTags(t) {
  let out = ''
  let dentro = false
  for (const ch of t) {
    if (ch === '<') dentro = true
    else if (ch === '>') dentro = false
    else if (!dentro) out += ch
  }
  return out
}

function entidades(t) {
  return String(t)
    .split('&amp;').join('&')
    .split('&lt;').join('<')
    .split('&gt;').join('>')
    .split('&quot;').join('"')
    .split('&#39;').join("'")
    .split('&nbsp;').join(' ')
}

function espacos(t) {
  let out = ''
  let pendente = false
  for (const ch of t) {
    if (ch.charCodeAt(0) <= 32) { pendente = true; continue }
    if (pendente && out.length) out += ' '
    pendente = false
    out += ch
  }
  return out.trim()
}

function limpar(t) { return espacos(entidades(semTags(t))) }

function esc(t) {
  return String(t)
    .split('&').join('&amp;')
    .split('<').join('&lt;')
    .split('>').join('&gt;')
    .split('"').join('&quot;')
}

function entre(texto, de, ate) {
  const i = texto.indexOf(de)
  if (i < 0) return ''
  const j = texto.indexOf(ate, i + de.length)
  if (j < 0) return ''
  return texto.slice(i + de.length, j)
}

/* ------------------------------------------------- leitura do relatorio */

const MARCA_ID = '<span class="ev-id">'
const MARCA_TAG = '<span class="tag">'

function lerPecas(html) {
  const pecas = []
  const blocos = html.split('<article class="evidencia">')
  for (let i = 1; i < blocos.length; i++) {
    const bloco = blocos[i].split('</article>')[0]
    const iId = bloco.indexOf(MARCA_ID)
    if (iId < 0) continue
    const jId = bloco.indexOf('</span>', iId)
    const id = bloco.slice(iId + MARCA_ID.length, jId).trim()
    const kH = bloco.indexOf('</h3>', jId)
    const titulo = limpar(bloco.slice(jId + 7, kH))

    const tags = []
    let p = 0
    while (true) {
      const a = bloco.indexOf(MARCA_TAG, p)
      if (a < 0) break
      const b = bloco.indexOf('</span>', a)
      if (b < 0) break
      tags.push(limpar(bloco.slice(a + MARCA_TAG.length, b)))
      p = b + 7
    }

    const paragrafos = []
    let q = 0
    while (true) {
      const a = bloco.indexOf('<p>', q)
      if (a < 0) break
      const b = bloco.indexOf('</p>', a)
      if (b < 0) break
      const bruto = bloco.slice(a + 3, b)
      const c = bruto.indexOf('</b>')
      let rotulo = ''
      let texto = bruto
      if (c >= 0) {
        rotulo = limpar(bruto.slice(0, c))
        texto = bruto.slice(c + 4)
      }
      paragrafos.push({ rotulo, texto: limpar(texto) })
      q = b + 4
    }

    pecas.push({
      id,
      titulo,
      tags,
      paragrafos,
      ficheiro: id.toLowerCase() + '.jpg',
    })
  }
  return pecas
}

/* ------------------------------------------------------------- a pagina */

const CSS = [
  '*,*::before,*::after{box-sizing:border-box}',
  'html{-webkit-text-size-adjust:100%}',
  'body{margin:0;background-color:var(--bg);background-image:var(--grelha);color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.55}',
  ':root{color-scheme:dark;--bg:#0b0d10;--surface:#13161b;--surface-2:#1a1e25;--ink:#efece5;--muted:#99a1ad;--line:#262b34;--accent:#f57f26;--on-accent:#0b0d10;--mono:ui-monospace,"SF Mono","Cascadia Mono",Menlo,Consolas,monospace;--sans:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--grelha:repeating-linear-gradient(0deg,transparent 0 47px,rgba(245,127,38,.030) 47px 48px),repeating-linear-gradient(90deg,transparent 0 47px,rgba(245,127,38,.020) 47px 48px);--hero:radial-gradient(120% 140% at 88% -20%,rgba(245,127,38,.16),transparent 62%),linear-gradient(180deg,#12151a,#0b0d10);--shadow:0 1px 2px rgba(0,0,0,.50),0 12px 30px rgba(0,0,0,.42)}',
  'a{color:var(--accent)}',
  'code{font-family:var(--mono);font-size:.85em;background:var(--surface-2);border:1px solid var(--line);border-radius:4px;padding:.05em .35em}',
  '.pular{position:absolute;left:-9999px}',
  '.pular:focus{left:.6rem;top:.6rem;position:fixed;background:var(--surface);border:1px solid var(--accent);border-radius:6px;padding:.4rem .6rem;z-index:40}',
  '.topo{background-image:var(--hero);border-bottom:1px solid var(--line);padding:1.6rem 0 1.1rem}',
  '.envolucro{max-width:1240px;margin:0 auto;padding:0 .9rem}',
  '.sobrancelha{margin:0 0 .3rem;font-family:var(--mono);font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);font-weight:700}',
  'h1{margin:0;font-size:clamp(1.3rem,1rem + 1.4vw,2rem);line-height:1.2}',
  '.sub{margin:.5rem 0 0;color:var(--muted);max-width:78ch}',
  '.estado{margin:.7rem 0 0;font-family:var(--mono);font-size:.76rem;color:var(--muted);border-left:3px solid var(--accent);padding-left:.6rem}',
  'main{padding:1.2rem 0 3rem}',
  '.nota{border-left:4px solid var(--accent);background:linear-gradient(180deg,rgba(245,127,38,.06),rgba(245,127,38,0) 55%),var(--surface-2);padding:.6rem .85rem;border-radius:0 8px 8px 0;font-size:.9rem;margin:0 0 1rem}',
  '.nota b{color:var(--ink)}',
  'details.equipa{border:1px solid var(--line);background:var(--surface);border-radius:10px;padding:.5rem .8rem;margin:0 0 1.1rem;font-size:.88rem}',
  'details.equipa summary{cursor:pointer;color:var(--accent);font-weight:600}',
  'details.equipa p{margin:.55rem 0 .2rem;color:var(--muted)}',
  '.grelha{display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(330px,1fr))}',
  '.cartao{border:1px solid var(--line);border-radius:12px;background:var(--surface);padding:.8rem .9rem 1rem;box-shadow:var(--shadow)}',
  '.disparo{display:block;width:100%;padding:0;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--surface-2);cursor:zoom-in}',
  '.disparo:focus-visible{outline:2px solid var(--accent);outline-offset:3px}',
  '.moldura{position:relative;display:block;width:100%;aspect-ratio:16/10;background:var(--surface-2);overflow:hidden}',
  '.moldura img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}',
  '.moldura-nota{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:1rem;color:var(--muted);font-family:var(--mono);font-size:.74rem;line-height:1.4}',
  '.moldura[data-estado="a-carregar"] .moldura-nota{color:var(--muted)}',
  '.moldura[data-estado="pronta"] .moldura-nota{display:none}',
  '.moldura[data-estado="falhou"] .moldura-nota{align-items:flex-start;justify-content:flex-start}',
  '.moldura-abrir{display:inline-block;margin:.5rem;padding:.25rem .5rem;border:1px solid var(--accent);border-radius:6px;color:var(--accent);font-size:.75rem;text-decoration:none}',
  '.cartao h3{margin:.65rem 0 .35rem;font-size:1rem;display:flex;align-items:baseline;gap:.45rem;flex-wrap:wrap;line-height:1.3}',
  '.id{font-family:var(--mono);font-size:.68rem;letter-spacing:.1em;color:var(--on-accent);background:var(--accent);border-radius:4px;padding:.12rem .42rem;font-weight:700;flex:0 0 auto}',
  '.meta{margin:0 0 .5rem;font-family:var(--mono);font-size:.7rem;letter-spacing:.04em;color:var(--muted)}',
  '.tag{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:.05rem .5rem;margin:0 .3rem .2rem 0;background:var(--surface-2)}',
  '.leitura{margin:.32rem 0;font-size:.89rem}',
  '.leitura b{color:var(--ink)}',
  '.rodape{margin-top:1.6rem;padding-top:.8rem;border-top:1px solid var(--line);font-size:.84rem;color:var(--muted)}',
  '.luz{position:fixed;inset:0;z-index:30;background:rgba(5,6,8,.95);display:flex;align-items:center;justify-content:center;padding:1rem}',
  '.luz[hidden]{display:none}',
  '.luz-caixa{max-width:1100px;width:100%;max-height:92vh;overflow:auto;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:1rem;position:relative}',
  '.luz-caixa img{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--line);margin-bottom:.6rem}',
  '.luz-caixa h2{margin:.2rem 0 .3rem;font-size:1rem;display:flex;align-items:baseline;gap:.45rem;flex-wrap:wrap}',
  '.luz-caixa p{margin:.3rem 0;font-size:.9rem}',
  '.luz-caixa .meta{font-family:var(--mono);font-size:.7rem;color:var(--muted)}',
  '.fechar{position:absolute;top:.6rem;right:.6rem;background:var(--accent);color:var(--on-accent);border:0;border-radius:999px;width:2rem;height:2rem;font-size:1rem;font-weight:700;cursor:pointer}',
  '.anterior,.proximo{position:absolute;top:50%;transform:translateY(-50%);background:rgba(19,22,27,.92);color:var(--ink);border:1px solid var(--line);border-radius:999px;width:2.6rem;height:2.6rem;font-size:1.1rem;cursor:pointer}',
  '.anterior{left:.6rem}',
  '.proximo{right:.6rem}',
  '@media (max-width:560px){.cartao{padding:.7rem}.grelha{grid-template-columns:1fr}}',
].join(NL)

const RUNTIME = [
  '(function () {',
  '  var pecas = {{PECAS}};',
  '  var CHAVE = "tw.galeria.fotos.v1";',
  '  var cartoes = document.querySelectorAll(".cartao");',
  '  var estado = document.getElementById("estado");',
  '  var luz = document.getElementById("luz");',
  '  var luzCaixa = document.getElementById("luz-caixa");',
  '  var actual = 0;',
  '  var end = null;',
  '  var ok = 0;',
  '  var falhou = 0;',
  '',
  '  function descodificar(s) {',
  '    var t = String(s).replace(/-/g, "+").replace(/_/g, "/");',
  '    while (t.length % 4) t += "=";',
  '    try { return JSON.parse(atob(t)); } catch (e) { return null; }',
  '  }',
  '',
  '  function guardar(v) { try { window.localStorage.setItem(CHAVE, v); } catch (e) {} }',
  '  function recuperar() { try { return window.localStorage.getItem(CHAVE); } catch (e) { return null; } }',
  '',
  '  function enderecoDe() {',
  '    var q = new URLSearchParams(window.location.search);',
  '    var mapa = q.get("mapa");',
  '    var base = q.get("base");',
  '    if (mapa) {',
  '      guardar("mapa=" + mapa);',
  '      var m = descodificar(mapa);',
  '      if (m) return { tipo: "mapa", valor: m };',
  '    }',
  '    if (base) { guardar("base=" + base); return { tipo: "base", valor: base }; }',
  '    var guardado = recuperar();',
  '    if (guardado) {',
  '      if (guardado.indexOf("mapa=") === 0) { var mm = descodificar(guardado.slice(5)); if (mm) return { tipo: "mapa", valor: mm }; }',
  '      if (guardado.indexOf("base=") === 0) return { tipo: "base", valor: guardado.slice(5) };',
  '    }',
  '    return null;',
  '  }',
  '',
  '  function urlDe(p) {',
  '    if (!end) return "";',
  '    if (end.tipo === "mapa") return end.valor[p.id] || "";',
  '    var b = end.valor;',
  '    while (b.length && b.charAt(b.length - 1) === "/") b = b.slice(0, -1);',
  '    return b + "/" + p.ficheiro;',
  '  }',
  '',
  '  function estadoTexto() {',
  '    if (!end) return "Fotografias: não configuradas — a página mostra a leitura";',
  '    return "Fotografias: " + ok + " de " + pecas.length + " carregadas" + (falhou ? " (" + falhou + " indisponiveis)" : "");',
  '  }',
  '',
  '  function actualizar() { if (estado) estado.textContent = estadoTexto(); }',
  '',
  '  function preparar(i) {',
  '    var p = pecas[i];',
  '    var c = cartoes[i];',
  '    var m = c.querySelector(".moldura");',
  '    var u = urlDe(p);',
  '    if (!u) { m.setAttribute("data-estado", "vazio"); return; }',
  '    m.setAttribute("data-estado", "a-carregar");',
  '    var img = document.createElement("img");',
  '    img.alt = p.id + " — " + p.titulo;',
  '    img.loading = "lazy";',
  '    img.decoding = "async";',
  '    img.referrerPolicy = "no-referrer";',
  '    img.addEventListener("load", function () {',
  '      ok = ok + 1;',
  '      m.setAttribute("data-estado", "pronta");',
  '      m.appendChild(img);',
  '      actualizar();',
  '    });',
  '    img.addEventListener("error", function () {',
  '      falhou = falhou + 1;',
  '      m.setAttribute("data-estado", "falhou");',
  '      var nota = m.querySelector(".moldura-nota");',
  '      if (nota) nota.textContent = "Não foi possível carregar aqui";',
  '      var a = document.createElement("a");',
  '      a.className = "moldura-abrir";',
  '      a.href = u;',
  '      a.target = "_blank";',
  '      a.rel = "noopener noreferrer";',
  '      a.textContent = "abrir a imagem";',
  '      m.appendChild(a);',
  '      actualizar();',
  '    });',
  '    img.src = u;',
  '  }',
  '',
  '  function abrir(i) {',
  '    actual = (i + pecas.length) % pecas.length;',
  '    var p = pecas[actual];',
  '    var c = cartoes[actual];',
  '    luzCaixa.innerHTML = "";',
  '    var img = c.querySelector(".moldura img");',
  '    if (img) luzCaixa.appendChild(img.cloneNode(true));',
  '    var h = document.createElement("h2");',
  '    var badge = document.createElement("span");',
  '    badge.className = "id";',
  '    badge.textContent = p.id;',
  '    h.appendChild(badge);',
  '    h.appendChild(document.createTextNode(" " + p.titulo));',
  '    luzCaixa.appendChild(h);',
  '    var tags = c.querySelectorAll(".meta .tag");',
  '    if (tags.length) {',
  '      var pm = document.createElement("p");',
  '      pm.className = "meta";',
  '      for (var a = 0; a < tags.length; a++) pm.appendChild(tags[a].cloneNode(true));',
  '      luzCaixa.appendChild(pm);',
  '    }',
  '    var paras = c.querySelectorAll(".leitura");',
  '    for (var b = 0; b < paras.length; b++) luzCaixa.appendChild(paras[b].cloneNode(true));',
  '    luz.hidden = false;',
  '    document.getElementById("luz-fechar").focus();',
  '  }',
  '',
  '  function fechar() { luz.hidden = true; }',
  '',
  '  for (var i = 0; i < cartoes.length; i++) {',
  '    cartoes[i].querySelector(".disparo").addEventListener("click", function (ev) {',
  '      abrir(Number(ev.currentTarget.getAttribute("data-i")));',
  '    });',
  '  }',
  '  document.getElementById("luz-fechar").addEventListener("click", fechar);',
  '  document.getElementById("luz-anterior").addEventListener("click", function () { abrir(actual - 1); });',
  '  document.getElementById("luz-proximo").addEventListener("click", function () { abrir(actual + 1); });',
  '  luz.addEventListener("click", function (ev) { if (ev.target === luz) fechar(); });',
  '  document.addEventListener("keydown", function (ev) {',
  '    if (luz.hidden) return;',
  '    if (ev.key === "Escape") fechar();',
  '    else if (ev.key === "ArrowLeft") abrir(actual - 1);',
  '    else if (ev.key === "ArrowRight") abrir(actual + 1);',
  '  });',
  '',
  '  end = enderecoDe();',
  '  for (var k = 0; k < pecas.length; k++) preparar(k);',
  '  actualizar();',
  '})();',
].join(NL)

function cartao(p, i) {
  const tags = p.tags.map((t) => '<span class="tag">' + esc(t) + '</span>').join('')
  const paras = p.paragrafos
    .map((x) => '<p class="leitura"><b>' + esc(x.rotulo) + '</b> ' + esc(x.texto) + '</p>')
    .join(NL)
  return [
    '<article class="cartao" data-i="' + i + '" data-id="' + esc(p.id) + '" data-ficheiro="' + esc(p.ficheiro) + '">',
    '  <button class="disparo" type="button" data-i="' + i + '" aria-label="Ampliar a peça ' + esc(p.id) + ' — ' + esc(p.titulo) + '">',
    '    <span class="moldura" data-estado="vazio">',
    '      <span class="moldura-nota">As fotografias não são públicas</span>',
    '    </span>',
    '  </button>',
    '  <h3><span class="id">' + esc(p.id) + '</span>' + esc(p.titulo) + '</h3>',
    '  <p class="meta">' + tags + '</p>',
    paras,
    '</article>',
  ].join(NL)
}

function montar(pecas) {
  const json = JSON.stringify(
    pecas.map((p) => ({ id: p.id, titulo: p.titulo, ficheiro: p.ficheiro })),
  ).split('<').join(String.fromCharCode(92) + 'u003c')
  const grelha = pecas.map((p, i) => cartao(p, i)).join(NL + NL)
  return [
    '<!DOCTYPE html>',
    '<html lang="pt-BR">',
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>As onze peças observadas — galeria da equipa</title>',
    '<style>',
    CSS,
    '</style>',
    '</head>',
    '<body>',
    '<a class="pular" href="#conteudo">Saltar para o conteúdo</a>',
    '<header class="topo">',
    '<div class="envolucro">',
    '<p class="sobrancelha">Leitura da operação — galeria</p>',
    '<h1>As onze peças observadas</h1>',
    '<p class="sub">A mesma leitura do relatório público, peça a peça, com a fotografia de cada uma. As fotografias não são públicas: a página é pública, os endereços são da equipa.</p>',
    '<p class="estado" id="estado" role="status" aria-live="polite"></p>',
    '</div>',
    '</header>',
    '<main class="envolucro" id="conteudo">',
    '<div class="nota"><b>O que está aqui.</b> As onze peças observadas na visita à operação, lidas com a mesma gramática do relatório: o que se vê, o que prova, que portão fecha e o que não prova. As fotografias são material do cliente e não são públicas; o que fica publicado é a leitura.</div>',
    '<details class="equipa">',
    '<summary>Para a equipa: como abrir com as fotografias</summary>',
    '<p>As imagens chegam pelo endereço da página: acrescenta <code>?base=</code> com o endereço da pasta onde estão os onze ficheiros (<code>f01.jpg</code> a <code>f11.jpg</code>), ou <code>?mapa=</code> com o mapa dos onze endereços. O endereço fica guardado neste navegador — a seguir a página abre com as imagens, sem repetir o parâmetro. Nenhum endereço das fotografias está escrito nesta página nem no repositório.</p>',
    '</details>',
    '<div class="grelha">',
    grelha,
    '</div>',
    '<p class="rodape">A leitura completa — método, mapa dos quatro rastos, diagnóstico e lacunas — está no <a href="relatorio-ciclo-os.html">relatório público do ciclo da OS</a>. Esta página é gerada a partir dele, para as duas peças falarem da mesma coisa: <code>node scripts/gerar-galeria-fotos.mjs</code>.</p>',
    '</main>',
    '<div class="luz" id="luz" hidden role="dialog" aria-modal="true" aria-label="Peça ampliada">',
    '<button class="fechar" id="luz-fechar" type="button" aria-label="Fechar">×</button>',
    '<button class="anterior" id="luz-anterior" type="button" aria-label="Peça anterior">‹</button>',
    '<button class="proximo" id="luz-proximo" type="button" aria-label="Peça seguinte">›</button>',
    '<div class="luz-caixa" id="luz-caixa"></div>',
    '</div>',
    '<script>',
    RUNTIME.replace('{{PECAS}}', () => json),
    '</script>',
    '</body>',
    '</html>',
    '',
  ].join(NL)
}

/* --------------------------------------------------------------- execucao */

function normalizar(t) { return t.split(String.fromCharCode(13) + String.fromCharCode(10)).join(NL) }

const pecas = lerPecas(readFileSync(join(RAIZ, RELATORIO), 'utf8'))
if (pecas.length !== 11) {
  console.error('FALHA: o relatorio devolveu ' + pecas.length + ' pecas, esperava 11.')
  process.exit(1)
}
for (const p of pecas) {
  if (!p.id || !p.titulo || p.paragrafos.length < 4) {
    console.error('FALHA: a peca ' + p.id + ' nao tem leitura completa.')
    process.exit(1)
  }
}

const html = montar(pecas)
const destino = join(RAIZ, SAIDA)

if (process.argv.includes('--verificar')) {
  let actual = ''
  try { actual = readFileSync(destino, 'utf8') } catch (e) { actual = '' }
  if (normalizar(actual) !== normalizar(html)) {
    console.error('FALHA: ' + SAIDA + ' diverge do relatorio. Corre: node scripts/gerar-galeria-fotos.mjs')
    process.exit(1)
  }
  console.log('galeria em sintonia com o relatorio (' + pecas.length + ' pecas)')
} else {
  writeFileSync(destino, html, 'utf8')
  console.log('galeria escrita: ' + SAIDA + ' — ' + pecas.length + ' pecas')
}
