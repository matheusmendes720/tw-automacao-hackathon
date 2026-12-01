/* Gera as vistas do modelo — quatro leituras do mesmo motor.
 *
 * O ficheiro docs/solucao/vistas-modelo.html é derivado: sai de
 * docs/solucao/modelo/resultados.json. Não se escreve à mão e não carrega
 * número que o motor não produziu. A geração é determinística (sem data, sem
 * aleatoriedade), por isso o portão pode re-gerar e comparar.
 *
 * Uso:
 *   node scripts/gerar-vistas.mjs            # escreve o ficheiro
 *   node scripts/gerar-vistas.mjs --check     # falha se o ficheiro estiver desatualizado
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..')
const RESULTADOS = join(raiz, 'docs', 'solucao', 'modelo', 'resultados.json')
const DESTINO = join(raiz, 'docs', 'solucao', 'vistas-modelo.html')

const arred = (n, casas = 2) => {
  const f = Math.pow(10, casas)
  return Math.round((n + Number.EPSILON) * f) / f
}

/** O que as vistas precisam do motor — e nada mais. */
export function dadosDasVistas(r) {
  const m = r.mercado
  const b = r.otimoBayesiano
  return {
    horizonte: r.horizonteMeses,
    mercado: {
      universo: { ul: m.universo.unidadesLocais, empresas: m.universo.empresas },
      valorCliente: m.valorPorClienteAno,
      tam: m.tam,
      sam: m.sam,
      curva: m.curvaFatia,
      topDown: m.topDown,
      cnia: m.penetracaoDigital,
      farois: m.referenciaOperacional.melhoriaLighthouse,
    },
    risco: {
      perfis: r.riscoRetorno.perfis.map((p) => ({ perfil: p.perfil, escopos: p.escopos })),
      porEscopo: r.escopos.map((e) => ({
        escopo: e.id,
        nome: e.nome,
        vpl: ['pessimista', 'realista', 'optimista'].reduce((a, c) => {
          a[c] = r.fluxosEscopo[e.id][c].vpl
          return a
        }, {}),
      })),
      limiares: r.quebraEven.filter((q) => q.precoEquilibrio !== null),
    },
    preco: {
      candidatos: b.candidatos,
      simulacoes: b.simulacoesPorCandidato,
      iteracoes: b.iteracoesAquisicao,
      optimo: b.optimo,
      curva: b.curvaPreco,
      porEscopo: b.destaque.porEscopo,
      destaque: b.destaque,
    },
    arquitectura: {
      cenarios: r.arquitetura.cenarios,
      incremental: r.arquitetura.incremental,
    },
    roadmap: r.roadmapMercado,
    projecao: r.projecaoMercado,
  }
}

const HTML = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PAUTA — as quatro vistas do modelo</title>
<style>
  :root {
    --bg: #14161a;
    --bg-2: #1b1e24;
    --ink: #eef0f2;
    --ink-2: #a8b0b8;
    --line: #2b3038;
    --accent: #e8722c;
    --accent-2: #4a90d9;
    --pos: #3f9e6a;
    --neg: #c9524a;
    --mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
    --sans: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--bg); color: var(--ink);
    font-family: var(--sans); font-size: 15px; line-height: 1.55;
    -webkit-font-smoothing: antialiased;
  }
  header {
    border-bottom: 1px solid var(--line); padding: 18px 20px;
    display: flex; flex-wrap: wrap; gap: 12px; align-items: baseline;
  }
  h1 { font-size: 17px; margin: 0; letter-spacing: .01em; font-weight: 650; }
  h1 span { color: var(--accent); }
  .sub { color: var(--ink-2); font-size: 13px; }
  .badge {
    margin-left: auto; font-family: var(--mono); font-size: 11px; letter-spacing: .08em;
    text-transform: uppercase; color: var(--accent);
    border: 1px solid var(--accent); border-radius: 999px; padding: 3px 10px;
  }
  nav { display: flex; flex-wrap: wrap; gap: 4px; padding: 14px 20px 0; }
  nav button {
    background: transparent; color: var(--ink-2); border: 1px solid var(--line);
    border-bottom: none; border-radius: 8px 8px 0 0; padding: 9px 14px;
    font: inherit; font-size: 13px; cursor: pointer;
  }
  nav button[aria-selected="true"] {
    color: var(--ink); background: var(--bg-2); border-color: var(--accent);
    box-shadow: inset 0 2px 0 var(--accent);
  }
  nav button:focus-visible { outline: 2px solid var(--accent-2); outline-offset: 2px; }
  main { padding: 0 20px 40px; }
  .vista { display: none; }
  .vista.activa { display: block; }
  .lead { color: var(--ink-2); max-width: 78ch; margin: 20px 0 26px; font-size: 14px; }
  .lead strong { color: var(--ink); }
  .grelha { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
  .cartao {
    background: var(--bg-2); border: 1px solid var(--line); border-radius: 10px; padding: 16px 18px;
  }
  .cartao h2 { font-size: 13px; text-transform: uppercase; letter-spacing: .08em;
    color: var(--ink-2); margin: 0 0 12px; font-weight: 600; }
  .cartao h3 { font-size: 15px; margin: 0 0 6px; }
  .nota { color: var(--ink-2); font-size: 12.5px; margin: 6px 0 0; }
  .figura { font-family: var(--mono); font-size: 26px; color: var(--accent); margin: 2px 0 4px; }
  .figura.neutra { color: var(--ink); }
  .barra { height: 10px; background: #262b33; border-radius: 5px; overflow: hidden; margin: 4px 0 2px; }
  .barra > i { display: block; height: 100%; background: var(--accent); border-radius: 5px; }
  .barra > i.az { background: var(--accent-2); }
  .barra > i.pos { background: var(--pos); }
  .barra > i.neg { background: var(--neg); }
  .linha { display: flex; justify-content: space-between; gap: 10px; font-size: 13px;
    padding: 5px 0; border-bottom: 1px solid var(--line); }
  .linha:last-child { border-bottom: none; }
  .linha b { font-family: var(--mono); font-weight: 500; }
  .rot { color: var(--ink-2); }
  table { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 8px; }
  caption { text-align: left; color: var(--ink-2); font-size: 12.5px; padding-bottom: 8px; }
  th, td { text-align: right; padding: 7px 8px; border-bottom: 1px solid var(--line); }
  th:first-child, td:first-child { text-align: left; }
  thead th { color: var(--ink-2); font-weight: 600; font-size: 11.5px;
    text-transform: uppercase; letter-spacing: .06em; }
  td { font-family: var(--mono); }
  td.rot { font-family: var(--sans); }
  .pos { color: var(--pos); }
  .neg { color: var(--neg); }
  .destaque { color: var(--accent); }
  .grafico { width: 100%; height: auto; display: block; }
  .eixo { stroke: var(--line); stroke-width: 1; }
  .traço { fill: none; stroke: var(--accent); stroke-width: 2.5; }
  .area { fill: rgba(232,114,44,.14); }
  .ponto { fill: var(--bg-2); stroke: var(--accent); stroke-width: 2; }
  .pico { fill: var(--accent); stroke: var(--bg-2); stroke-width: 2; }
  .rotulo { fill: var(--ink-2); font: 11px var(--mono); }
  footer { border-top: 1px solid var(--line); padding: 14px 20px 28px;
    color: var(--ink-2); font-size: 12px; font-family: var(--mono); }
  @media (max-width: 640px) {
    body { font-size: 14px; }
    .figura { font-size: 22px; }
  }
</style>
</head>
<body>
<header>
  <h1>PAUTA <span>&mdash;</span> as quatro vistas do modelo</h1>
  <p class="sub">Mercado, risco &times; retorno, pre&ccedil;o e arquitectura &mdash; o mesmo motor, quatro leituras</p>
  <span class="badge">derivado do motor</span>
</header>
<nav id="abas" role="tablist" aria-label="Vistas do modelo"></nav>
<main id="conteudo"></main>
<footer id="rodape"></footer>
<script>
const DADOS = __DADOS__;

const br = (n, casas) => {
  const neg = n < 0;
  const c = casas === undefined ? 2 : casas;
  const p = Math.abs(n).toFixed(c).split('.');
  const inteiro = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (neg ? '-' : '') + inteiro + (c > 0 ? ',' + p[1] : '');
};
const pct = (n, c) => br(n * 100, c === undefined ? 1 : c) + '%';
const mi = (n) => {
  const abs = Math.abs(n);
  if (abs >= 1e9) return br(n / 1e9, 2) + ' bi';
  if (abs >= 1e6) return br(n / 1e6, 2) + ' M';
  if (abs >= 1e3) return br(n / 1e3, 1) + ' mil';
  return br(n, 2);
};
const el = (tag, attrs, filhos) => {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'texto') e.textContent = attrs[k];
    else if (k === 'html') e.innerHTML = attrs[k];
    else if (k === 'classe') e.className = attrs[k];
    else e.setAttribute(k, attrs[k]);
  }
  for (const f of filhos || []) if (f) e.appendChild(f);
  return e;
};
const cartao = (titulo, corpo, nota) => {
  const c = el('div', { classe: 'cartao' });
  c.appendChild(el('h2', { texto: titulo }));
  c.appendChild(corpo);
  if (nota) c.appendChild(el('p', { classe: 'nota', texto: nota }));
  return c;
};
const figura = (valor, nota, classe) => {
  const d = el('div');
  d.appendChild(el('div', { classe: 'figura' + (classe ? ' ' + classe : ''), texto: valor }));
  if (nota) d.appendChild(el('div', { classe: 'nota', texto: nota }));
  return d;
};
const barra = (frac, classe) => {
  const b = el('div', { classe: 'barra' });
  const i = el('i', { classe: classe || '' });
  i.style.width = Math.max(0, Math.min(100, frac * 100)).toFixed(2) + '%';
  b.appendChild(i);
  return b;
};
const linha = (rot, val, classe) => {
  const l = el('div', { classe: 'linha' });
  l.appendChild(el('span', { classe: 'rot', texto: rot }));
  l.appendChild(el('b', { classe: classe || '', texto: val }));
  return l;
};
const tabela = (titulo, cabecalho, linhas) => {
  const t = el('table');
  t.appendChild(el('caption', { texto: titulo }));
  const th = el('thead');
  const tr = el('tr');
  for (const c of cabecalho) tr.appendChild(el('th', { texto: c }));
  th.appendChild(tr);
  t.appendChild(th);
  const tb = el('tbody');
  for (const l of linhas) {
    const r = el('tr');
    l.forEach((celula, i) => {
      const td = el('td', { classe: (celula && celula.classe) || (i === 0 ? 'rot' : '') });
      td.textContent = (celula && celula.valor !== undefined) ? celula.valor : celula;
      r.appendChild(td);
    });
    tb.appendChild(r);
  }
  t.appendChild(tb);
  return t;
};

/* ------------------------------------------------------------ vista: mercado */
function vistaMercado() {
  const d = DADOS.mercado;
  const grelha = el('div', { classe: 'grelha' });

  const topo = el('div');
  const max = d.tam.valorPorAno;
  topo.appendChild(linha('TAM — todo o universo', mi(d.tam.valorPorAno) + ' / ano'));
  topo.appendChild(barra(d.tam.valorPorAno / max));
  topo.appendChild(linha('SAM — ' + pct(d.sam.fatia, 0) + ' do universo', mi(d.sam.valorPorAno) + ' / ano', 'destaque'));
  topo.appendChild(barra(d.sam.valorPorAno / max));
  for (const c of d.curva) {
    if (Math.abs(c.fatia - d.sam.fatia) < 1e-9) continue;
    topo.appendChild(linha('curva — ' + pct(c.fatia, 0), mi(c.valorPorAno) + ' / ano'));
    topo.appendChild(barra(c.valorPorAno / max, 'az'));
  }
  grelha.appendChild(cartao('TAM e SAM', topo, br(d.universo.ul, 0) + ' unidades locais com 5+ pessoas; ' + br(d.universo.empresas, 0) + ' empresas.'));

  const valor = el('div');
  valor.appendChild(figura('R$ ' + br(d.valorCliente.realista, 2), 'por cliente e por ano (realista)', 'neutra'));
  valor.appendChild(linha('pessimista', 'R$ ' + br(d.valorCliente.pessimista, 2)));
  valor.appendChild(linha('realista', 'R$ ' + br(d.valorCliente.realista, 2), 'destaque'));
  valor.appendChild(linha('optimista', 'R$ ' + br(d.valorCliente.optimista, 2)));
  grelha.appendChild(cartao('O valor que o motor mede', valor));

  const lentes = el('div');
  const t1 = tabela('As duas lentes, lado a lado',
    ['Mercado', '2025', 'Em R$', 'CAGR'],
    d.topDown.map((t) => [
      t.nome, 'USD ' + br(t.usdMilhoes, 2) + ' M', br(t.brlMilhoes, 2) + ' M', pct(t.cagr, 1)
    ]));
  lentes.appendChild(t1);
  lentes.appendChild(el('p', { classe: 'nota', texto: 'O SAM de baixo (R$ ' + mi(d.sam.valorPorAno) + ') e o mercado brasileiro de automação de cima (R$ ' + br(d.topDown[0].brlMilhoes, 2) + ' M) batem na ordem de grandeza — por métodos independentes.' }));
  grelha.appendChild(cartao('Lente de cima', lentes));

  const ctx = el('div');
  ctx.appendChild(linha('industrias com uma tecnologia digital', pct(d.cnia.peloMenosUma, 0)));
  ctx.appendChild(linha('industrias com dez ou mais', pct(d.cnia.dezOuMais, 0)));
  ctx.appendChild(linha('melhoria media dos farois', '> ' + pct(d.farois, 0)));
  ctx.appendChild(el('p', { classe: 'nota', texto: 'As barreiras apontadas pela indústria são o custo de implementação e a falta de pessoas qualificadas: é' + ' o que justifica o desenho offline-first e a fase zero.' }));
  grelha.appendChild(cartao('O contexto', ctx));

  return grelha;
}

/* ------------------------------------------------- vista: risco x retorno */
function vistaRisco() {
  const d = DADOS.risco;
  const grelha = el('div', { classe: 'grelha' });
  const perfis = d.perfis;
  const escopos = d.porEscopo;

  const maxAbs = Math.max.apply(null, d.perfis.map((p) => escopos.map((e) => Math.abs(p.escopos[e]))).flat());
  const barras = el('div');
  for (const e of escopos) {
    const linhaE = el('div', { classe: 'linha' });
    linhaE.appendChild(el('span', { classe: 'rot', texto: e.escopo }));
    linhaE.appendChild(el('b', { texto: e.nome.length > 34 ? e.nome.slice(0, 33) + '…' : e.nome }));
    barras.appendChild(linhaE);
    for (const p of perfis) {
      const v = p.escopos[e.escopo];
      const b = el('div', { classe: 'barra' });
      const i = el('i', { classe: v >= 0 ? 'pos' : 'neg' });
      i.style.width = (Math.abs(v) / maxAbs * 100).toFixed(2) + '%';
      b.appendChild(i);
      const l = el('div', { classe: 'linha' });
      l.appendChild(el('span', { classe: 'rot', texto: '  ' + p.perfil }));
      l.appendChild(el('b', { classe: v >= 0 ? 'pos' : 'neg', texto: 'R$ ' + br(v, 2) }));
      barras.appendChild(b);
      barras.appendChild(l);
    }
  }
  grelha.appendChild(cartao('Valor esperado por escopo e perfil', barras, 'E3 e E4 têm valor esperado negativo: o benefício deles é' + ' capacidade, e capacidade sem preço não paga a própria manutenção.'));

  const cen = el('div');
  const linhas = [];
  for (const e of d.porEscopo) {
    linhas.push([
      e.escopo,
      'R$ ' + br(e.vpl.pessimista, 2),
      'R$ ' + br(e.vpl.realista, 2),
      'R$ ' + br(e.vpl.optimista, 2)
    ]);
  }
  cen.appendChild(tabela('VPL por escopo e cenário', ['Escopo', 'Pessimista', 'Realista', 'Optimista'], linhas));
  grelha.appendChild(cartao('O fluxo por escopo', cen));

  const lim = el('div');
  lim.appendChild(tabela('Limiar de equilíbrio (preço por skid)',
    ['Escopo', 'Preço de equilíbrio'],
    d.limiares.map((q) => [q.escopo, 'R$ ' + br(q.precoEquilibrio, 2)])));
  lim.appendChild(el('p', { classe: 'nota', texto: 'É' + ' o número que o dono tem de fixar: abaixo dele, a capacidade liberada não se paga.' }));
  grelha.appendChild(cartao('O preço que fecha a decisão', lim, null));

  return grelha;
}

/* ---------------------------------------------------------- vista: preço */
function vistaPreco() {
  const d = DADOS.preco;
  const grelha = el('div', { classe: 'grelha' });

  /* o gráfico da curva do preço, em SVG */
  const W = 560, H = 260, pad = 46;
  const valores = d.curva.map((c) => c.valorEsperado);
  const min = Math.min.apply(null, valores), max = Math.max.apply(null, valores);
  const x = (i) => pad + i * ((W - pad * 2) / (d.curva.length - 1));
  const y = (v) => H - pad - ((v - min) / (max - min || 1)) * (H - pad * 2);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  svg.setAttribute('class', 'grafico');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Curva do preço: o valor esperado por cliente sobe até 60% do valor criado e depois cai');
  const pontos = d.curva.map((c, i) => x(i).toFixed(1) + ',' + y(c.valorEsperado).toFixed(1)).join(' ');
  const area = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  area.setAttribute('class', 'area');
  area.setAttribute('points', x(0) + ',' + (H - pad) + ' ' + pontos + ' ' + x(d.curva.length - 1) + ',' + (H - pad));
  svg.appendChild(area);
  const traco = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
  traco.setAttribute('class', 'traço');
  traco.setAttribute('points', pontos);
  svg.appendChild(traco);
  const iPico = valores.indexOf(max);
  d.curva.forEach((c, i) => {
    const circ = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circ.setAttribute('class', i === iPico ? 'pico' : 'ponto');
    circ.setAttribute('cx', x(i));
    circ.setAttribute('cy', y(c.valorEsperado));
    circ.setAttribute('r', i === iPico ? 6 : 4);
    svg.appendChild(circ);
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('class', 'rotulo');
    t.setAttribute('x', x(i));
    t.setAttribute('y', H - pad + 18);
    t.setAttribute('text-anchor', 'middle');
    t.textContent = c.preco;
    svg.appendChild(t);
  });
  const eixo = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  eixo.setAttribute('class', 'eixo');
  eixo.setAttribute('x1', pad);
  eixo.setAttribute('y1', y(0));
  eixo.setAttribute('x2', W - pad);
  eixo.setAttribute('y2', y(0));
  svg.appendChild(eixo);
  const cixo = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  cixo.setAttribute('class', 'rotulo');
  cixo.setAttribute('x', pad);
  cixo.setAttribute('y', pad - 18);
  cixo.textContent = 'R$ ' + br(max, 0);
  svg.appendChild(cixo);
  const cixo0 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  cixo0.setAttribute('class', 'rotulo');
  cixo0.setAttribute('x', pad);
  cixo0.setAttribute('y', y(0) + 16);
  cixo0.textContent = 'R$ ' + br(min, 0);
  svg.appendChild(cixo0);

  const grafico = el('div');
  grafico.appendChild(svg);
  grafico.appendChild(el('p', { classe: 'nota', texto: 'Preço como fracção do valor criado por skid. O pico é' + ' o ótimo: ' + d.optimo.candidato + ', com ' + pct(d.optimo.pSobrevivencia, 2) + ' de probabilidade de o cliente pagar em cinco anos.' }));
  grelha.appendChild(cartao('A curva do preço', grafico));

  const det = el('div');
  det.appendChild(linha('preço do ótimo', 'R$ ' + br(d.optimo.precoSkid, 2) + ' / skid', 'destaque'));
  det.appendChild(linha('valor esperado por cliente', 'R$ ' + br(d.optimo.valorEsperado, 2)));
  det.appendChild(linha('payback do cliente', br(d.optimo.paybackMedio, 1) + ' meses'));
  det.appendChild(linha('amplitude do eixo preço', 'R$ ' + br(d.destaque.amplitudePreco, 2), 'pos'));
  det.appendChild(linha('amplitude do eixo escopo', 'R$ ' + br(d.destaque.amplitudeEscopo, 2)));
  det.appendChild(linha('separacao do top-5', pct(d.destaque.separacaoTop5Pct, 2)));
  det.appendChild(el('p', { classe: 'nota', texto: 'O preço fica decidido pelo modelo; o escopo não — os três melhores ficam a R$ ' + br(d.destaque.amplitudeTop3Escopo, 2) + ' uns dos outros, dentro do ruído. Fecha-o a cronometragem.' }));
  grelha.appendChild(cartao('O ótimo', det));

  const esc = el('div');
  esc.appendChild(tabela('O melhor de cada escopo',
    ['Escopo', 'Valor esperado', 'Sobrevivência'],
    d.porEscopo.map((x) => [x.escopo, 'R$ ' + br(x.valorEsperado, 2), pct(x.pSobrevivencia, 2)])));
  grelha.appendChild(cartao('O que o escopo decide', esc));

  return grelha;
}

/* ---------------------------------------------------- vista: arquitectura */
function vistaArquitectura() {
  const d = DADOS.arquitectura;
  const grelha = el('div', { classe: 'grelha' });
  const max = Math.max.apply(null, d.cenarios.map((c) => c.vpl));

  for (const c of d.cenarios) {
    const corpo = el('div');
    corpo.appendChild(el('h3', { texto: c.id + ' — ' + c.nome }));
    corpo.appendChild(figura('R$ ' + br(c.vpl, 2), 'VPL', c.vpl > 0 ? 'neutra' : ''));
    corpo.appendChild(barra(c.vpl / max, 'pos'));
    corpo.appendChild(linha('custo próprio', 'R$ ' + br(c.extraCusto, 0)));
    corpo.appendChild(linha('payback', br(c.paybackMeses, 1) + ' meses'));
    corpo.appendChild(linha('capacidade liberada', br(c.capacidadeDescontada, 2) + ' skids'));
    corpo.appendChild(linha('decisão que habilita', c.decisao));
    grelha.appendChild(cartao('Arquitectura ' + c.id, corpo, 'custo acumulado descontado: R$ ' + br(c.custoDescontado, 2)));
  }

  const inc = el('div');
  inc.appendChild(tabela('O passo incremental',
    ['Passo', 'VPL incremental', 'Custo incremental', 'Por real', 'Capacidade'],
    d.incremental.map((i) => [
      i.de + ' → ' + i.para,
      'R$ ' + br(i.vplIncremental, 2),
      'R$ ' + br(i.custoIncremental, 2),
      i.roiIncremental === null ? 'negativo' : br(i.roiIncremental, 3),
      br(i.capacidadeIncremental, 2) + ' skids'
    ])));
  inc.appendChild(el('p', { classe: 'nota', texto: 'De A1 para A2 o passo paga-se. De A2 para A3 o retorno em caixa é' + ' negativo: A3 liberta capacidade, e capacidade só se paga com preço.' }));
  grelha.appendChild(cartao('Onde está o passo certo', inc));

  const rm = el('div');
  rm.appendChild(tabela('O roadmap e os portoes de medicao',
    ['Ano', 'Escopo', 'Medição que abre a porta', 'Portão'],
    DADOS.roadmap.map((a) => [a.ano, a.escopo, a.oQueMedir.join('; '), a.portao])));
  grelha.appendChild(cartao('Cinco anos, com portão em cada ano', rm));

  return grelha;
}

/* ------------------------------------------------------------- navegacao */
const VISTAS = [
  { id: 'mercado', rotulo: 'Mercado', lead: 'Duas lentes independentes: a base industrial do IBGE e o valor que o motor mede numa oficina. O preço de cima (USD 521,80 M em automação no Brasil) é' + ' a mesma ordem de grandeza do SAM de baixo.', fn: vistaMercado },
  { id: 'risco', rotulo: 'Risco × retorno', lead: 'O valor esperado de cada escopo nos três perfis de risco, os três cenários e o limiar de equilíbrio que o dono tem de fixar.', fn: vistaRisco },
  { id: 'preco', rotulo: 'Preço', lead: 'A procura bayesiana sobre escopo, preço e ritmo: ' + DADOS.preco.candidatos + ' candidatos, ' + DADOS.preco.simulacoes + ' simulações por candidato e ' + DADOS.preco.iteracoes + ' passos de aquisição.', fn: vistaPreco },
  { id: 'arquitectura', rotulo: 'Arquitectura', lead: 'Três arquitecturas possíveis, o que cada uma compra em decisão e o que custa. O passo de A1 para A2 é' + ' o que rende; o de A2 para A3 espera o preço.', fn: vistaArquitectura }
];

const abas = document.getElementById('abas');
const conteudo = document.getElementById('conteudo');
let actual = 0;

VISTAS.forEach((v, i) => {
  const b = el('button', { role: 'tab', id: 'aba-' + v.id, 'aria-controls': 'vista-' + v.id, 'aria-selected': i === 0 ? 'true' : 'false', texto: v.rotulo });
  b.addEventListener('click', () => mostrar(i));
  abas.appendChild(b);
});

function mostrar(i) {
  actual = i;
  const v = VISTAS[i];
  abas.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-selected', j === i ? 'true' : 'false'));
  conteudo.innerHTML = '';
  const sec = el('section', { classe: 'vista activa', id: 'vista-' + v.id, role: 'tabpanel', 'aria-labelledby': 'aba-' + v.id });
  sec.appendChild(el('p', { classe: 'lead', html: v.lead }));
  sec.appendChild(v.fn());
  conteudo.appendChild(sec);
}

document.getElementById('rodape').textContent = 'v1.0 · gerado de docs/solucao/modelo/resultados.json · offline, sem dependencias · ' + DADOS.horizonte + ' meses de horizonte';

mostrar(0);
</script>
</body>
</html>
`

export function gerar(dados) {
  return HTML.replace('__DADOS__', JSON.stringify(dados))
}

function principal() {
  if (!existsSync(RESULTADOS)) {
    console.error('FALHA: falta resultados.json — correr o modelo primeiro')
    process.exit(1)
  }
  const r = JSON.parse(readFileSync(RESULTADOS, 'utf8'))
  const saida = gerar(dadosDasVistas(r))
  if (process.argv.includes('--check')) {
    if (!existsSync(DESTINO)) {
      console.error('FALHA: falta docs/solucao/vistas-modelo.html — correr o gerador')
      process.exit(1)
    }
    const atual = readFileSync(DESTINO, 'utf8').replace(/\r\n/g, '\n')
    if (atual !== saida) {
      console.error('FALHA: docs/solucao/vistas-modelo.html esta desatualizado face ao modelo')
      console.error('       correr: node scripts/gerar-vistas.mjs')
      process.exit(1)
    }
    console.log('vistas: em sintonia com o modelo')
    process.exit(0)
  }
  writeFileSync(DESTINO, saida, 'utf8')
  console.log('vistas: escrito ' + DESTINO)
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  principal()
}
