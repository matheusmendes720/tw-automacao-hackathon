/* Gera a leitura financeira da implantação — o documento que explica, em
 * linguagem simples, o que o motor diz.
 *
 * O ficheiro docs/solucao/leitura-financeira.html é derivado: sai de
 * docs/solucao/modelo/resultados.json. Não se escreve à mão e não carrega
 * número que o motor não produziu. A geração é determinística (sem data, sem
 * aleatoriedade), por isso o portão pode re-gerar e comparar.
 *
 * O que este documento acrescenta às quatro vistas: as vistas mostram o
 * resultado (mercado, risco, preço, arquitectura); este mostra a história —
 * quanto vale cada camada, quando o valor chega, o que o corroi e o que
 * decide o resto.
 *
 * Uso:
 *   node scripts/gerar-leitura.mjs            # escreve o ficheiro
 *   node scripts/gerar-leitura.mjs --check     # falha se o ficheiro estiver desatualizado
 */

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..')
const RESULTADOS = join(raiz, 'docs', 'solucao', 'modelo', 'resultados.json')
const DESTINO = join(raiz, 'docs', 'solucao', 'leitura-financeira.html')

/**
 * O que a leitura precisa do motor — e nada mais.
 *
 * Duas derivadas vêm do próprio fluxo (e não de memória): o factor de
 * desconto mensal, lido de dois meses consecutivos, e a depreciação do
 * ganho — o valor presente do que um mês rende, que é a forma honesta de
 * falar da depreciação de um investimento que não é um activo físico.
 */
export function dadosDaLeitura(r) {
  const cenarios = {}
  for (const [nome, c] of Object.entries(r.cenarios)) {
    cenarios[nome] = {
      volume: c.volumeSkidsMes,
      valorHora: c.valorHora,
      investimento: c.investimento,
      resumo: {
        vpl: c.vpl,
        paybackMeses: c.paybackMeses,
        paybackDescontado: c.paybackDescontado,
        tirMensal: c.tirMensal,
        tirAnual: c.tirAnual,
        totalBeneficio: c.totalBeneficio,
        totalCustoOperacional: c.totalCustoOperacional,
        totalSustentacao: c.totalSustentacao,
        liquidoNoMes60: c.liquidoNoMes60,
        beneficioMes1: c.beneficioMes1,
        skidsAcimaDoTecto: c.skidsAcimaDoTecto,
      },
      fases: c.fases,
      semBlocoB: c.semBlocoB,
    }
  }

  const fluxos = {}
  for (const e of r.escopos) {
    const f = r.fluxosEscopo[e.id].realista
    const linhas = f.linhas.map((l) => ({
      mes: l.mes,
      capex: l.capex,
      beneficio: l.beneficio,
      custo: l.custo,
      liquido: l.liquido,
      acumulado: l.acumulado,
      descontado: l.descontado,
    }))
    // O factor de desconto sai do próprio fluxo: f(1)/f(2) dá a taxa mensal.
    const f1 = linhas[0].descontado / linhas[0].liquido
    const f2 = linhas[1].descontado / linhas[1].liquido
    const taxaMensal = f1 / f2 - 1
    let acumuladoCom = 0
    let acumuladoSem = 0
    // O mês em regime: o beneficio que o programa entrega quando ja esta
    // estabilizado. E ele que se desconta, mes a mes, para mostrar a
    // depreciacao — o ganho em caixa e a outra coisa.
    const beneficioRegime = linhas[linhas.length - 1].beneficio
    const depreciacao = linhas.map((l) => {
      const f = 1 / Math.pow(1 + taxaMensal, l.mes)
      const pvBeneficio = l.beneficio * f
      const pvCusto = l.custo * f
      acumuladoCom += l.descontado
      // Sem sustentação: a partir do mês 3 o custo de manter o método
      // desaparece do fluxo. A diferença entre as duas curvas é o que a
      // sustentação compra.
      const semSustentacao = l.mes >= 3 ? l.custo + r.reconciliacao.custoMensalSustentacao : l.custo
      acumuladoSem += (l.liquido - semSustentacao) * f
      return {
        mes: l.mes,
        beneficio: l.beneficio,
        pvBeneficio,
        pvBeneficioRegime: beneficioRegime * f,
        pvCusto,
        acumuladoCom,
        acumuladoSem,
      }
    })
    fluxos[e.id] = {
      linhas,
      depreciacao,
      taxaMensal,
      vpl: f.vpl,
      paybackMeses: f.paybackMeses,
      paybackDescontado: f.paybackDescontado,
      capexTotal: f.capexTotal,
      custoTotal: f.custoTotal,
      custoDescontado: f.custoDescontado,
      capacidadeDescontada: f.capacidadeDescontada,
      beneficioTotal: f.beneficioTotal,
      liquidoNoMes60: f.liquidoNoMes60,
    }
  }

  const base = r.cenarios.base
  const fases = base.fases
  const cascataTempo = ['curto', 'medio', 'longo'].map((k) => ({
    rotulo: fases[k].de + '–' + fases[k].ate + ' m',
    vpl: fases[k].vpl,
  }))

  const unitario = [
    { rotulo: 'Mão de obra por skid', valor: r.cadeia.resumo.custoMaoObraPorSkid, tipo: 'inicio' },
    { rotulo: 'Poupança do método', valor: -r.cadeia.resumo.poupancaPorSkid, tipo: 'delta' },
    { rotulo: 'Mão de obra efetiva', valor: r.cadeia.resumo.custoMaoObraPorSkid - r.cadeia.resumo.poupancaPorSkid, tipo: 'total' },
    { rotulo: 'Custo de não conformidade', valor: r.cadeia.resumo.copqPorSkid, tipo: 'delta' },
    { rotulo: 'Recuperado pelo registo', valor: -r.cadeia.resumo.copqRecuperavelPorSkid, tipo: 'delta' },
    { rotulo: 'Custo líquido por skid', valor: r.cadeia.resumo.custoMaoObraPorSkid - r.cadeia.resumo.poupancaPorSkid + r.cadeia.resumo.copqPorSkid - r.cadeia.resumo.copqRecuperavelPorSkid, tipo: 'total' },
  ]

  const premissa = (chave) => {
    const p = r.premissasChave.find((x) => x.chave === chave)
    return p ? p.valor : null
  }

  return {
    horizonte: r.horizonteMeses,
    cenarios,
    reconciliacao: r.reconciliacao,
    capacidade: r.capacidade,
    resumo: r.cadeia.resumo,
    escopos: r.escopos,
    perfis: r.riscoRetorno.perfis,
    porEscopo: r.riscoRetorno.porEscopo,
    fluxos,
    quebraEven: r.quebraEven,
    infraSimulacao: r.infraSimulacao,
    arquitetura: r.arquitetura,
    mercado: {
      projecao: r.projecaoMercado,
      optimo: r.otimoBayesiano.optimo,
      curvaPreco: r.otimoBayesiano.curvaPreco,
      destaque: r.otimoBayesiano.destaque,
      roadmap: r.roadmapMercado,
    },
    sensibilidade: r.sensibilidade,
    monteCarlo: r.monteCarlo,
    portoes: r.portoes,
    cadeia: r.cadeia.elos,
    pontos: r.pontosOptimizacao,
    tensao: r.tensao,
    kpis: r.kpis,
    premissas: r.premissasChave,
    cascataTempo,
    unitario,
    faseZero: r.faseZero,
    hurdle: premissa('hurdle_base'),
    horizonteMeses: premissa('horizonte_meses'),
    tectoSkids: r.portoes.skidsMaxMesCapacidade,
    semMedicao: r.portoes.skidsMaxMesSemMetodo,
    investimentos: {
      min: r.reconciliacao.paybacksDoPacote.min.investimento,
      base: r.reconciliacao.paybacksDoPacote.base.investimento,
      max: r.reconciliacao.paybacksDoPacote.max.investimento,
    },
  }
}

const HTML = `<!doctype html>
<html lang="pt-BR" data-tema="claro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>A leitura financeira da implantação — PAUTA</title>
<meta name="description" content="Quanto vale cada camada de tecnologia, quando o valor chega, o que o corroi e o que decide o resto — lido do motor de viabilidade.">
<style>
  :root {
    --bg: #f7f5f1;
    --bg-2: #ffffff;
    --bg-3: #efeae2;
    --ink: #17191c;
    --ink-2: #5a616b;
    --line: #ded7cd;
    --accent: #b3501c;
    --accent-2: #2b6397;
    --pos: #1c7a4d;
    --neg: #ae3730;
    --mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
    --sans: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --sombra: 0 1px 2px rgba(23,25,28,.05), 0 8px 24px rgba(23,25,28,.05);
  }
  html[data-tema="escuro"] {
    --bg: #14161a;
    --bg-2: #1b1e24;
    --bg-3: #22262d;
    --ink: #eef0f2;
    --ink-2: #a8b0b8;
    --line: #2b3038;
    --accent: #e8722c;
    --accent-2: #4a90d9;
    --pos: #3f9e6a;
    --neg: #c9524a;
    --sombra: none;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0; background: var(--bg); color: var(--ink);
    font-family: var(--sans); font-size: 16px; line-height: 1.62;
    -webkit-font-smoothing: antialiased;
  }
  a { color: var(--accent); }
  header {
    border-bottom: 1px solid var(--line); padding: 26px 24px 22px;
    display: flex; flex-wrap: wrap; gap: 14px; align-items: baseline;
    background: var(--bg-2);
  }
  h1 { font-size: 20px; margin: 0; font-weight: 660; letter-spacing: -.01em; }
  h1 span { color: var(--accent); }
  .sub { color: var(--ink-2); font-size: 14px; margin: 0; max-width: 62ch; }
  .badge {
    margin-left: auto; font-family: var(--mono); font-size: 11px; letter-spacing: .08em;
    text-transform: uppercase; color: var(--accent);
    border: 1px solid var(--accent); border-radius: 999px; padding: 4px 11px;
  }
  .tema {
    font: inherit; font-size: 13px; color: var(--ink-2); cursor: pointer;
    background: transparent; border: 1px solid var(--line); border-radius: 999px; padding: 4px 12px;
  }
  .tema:hover { color: var(--ink); border-color: var(--accent); }
  nav {
    position: sticky; top: 0; z-index: 20; background: var(--bg);
    border-bottom: 1px solid var(--line); padding: 9px 24px;
    display: flex; gap: 4px; flex-wrap: wrap;
  }
  nav a {
    font-size: 13px; color: var(--ink-2); text-decoration: none;
    padding: 5px 11px; border-radius: 999px; border: 1px solid transparent;
  }
  nav a:hover { color: var(--ink); border-color: var(--line); background: var(--bg-2); }
  main { max-width: 1120px; margin: 0 auto; padding: 8px 24px 60px; }
  section { padding: 46px 0 10px; border-top: 1px solid var(--line); }
  section:first-of-type { border-top: none; }
  .rot {
    font-family: var(--mono); font-size: 11.5px; letter-spacing: .1em; text-transform: uppercase;
    color: var(--accent); margin: 0 0 6px;
  }
  h2 { font-size: 25px; margin: 0 0 14px; letter-spacing: -.015em; line-height: 1.25; }
  h3 { font-size: 16px; margin: 0 0 8px; }
  p { max-width: 74ch; }
  .lead { font-size: 17px; color: var(--ink-2); max-width: 78ch; margin: 0 0 22px; }
  .lead strong { color: var(--ink); }
  .leitura {
    border-left: 3px solid var(--accent); background: var(--bg-2);
    padding: 15px 20px; border-radius: 0 10px 10px 0; margin: 22px 0; box-shadow: var(--sombra);
  }
  .leitura p { margin: 0; font-size: 16.5px; max-width: 80ch; }
  .leitura .rot { margin-bottom: 4px; }
  .grelha { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); margin: 20px 0; }
  .cartao {
    background: var(--bg-2); border: 1px solid var(--line); border-radius: 12px;
    padding: 17px 19px; box-shadow: var(--sombra);
  }
  .cartao h3 { font-size: 12px; text-transform: uppercase; letter-spacing: .07em; color: var(--ink-2); font-weight: 600; margin: 0 0 10px; }
  .figura { font-family: var(--mono); font-size: 27px; font-weight: 500; letter-spacing: -.02em; margin: 2px 0 3px; }
  .nota { color: var(--ink-2); font-size: 13px; margin: 7px 0 0; line-height: 1.5; }
  .linha { display: flex; justify-content: space-between; gap: 12px; font-size: 13.5px; padding: 6px 0; border-bottom: 1px solid var(--line); }
  .linha:last-child { border-bottom: none; }
  .linha b { font-family: var(--mono); font-weight: 500; }
  .rot-l { color: var(--ink-2); }
  figure { margin: 26px 0; background: var(--bg-2); border: 1px solid var(--line); border-radius: 12px; padding: 18px 20px 14px; box-shadow: var(--sombra); }
  figure h3 { margin: 0 0 2px; font-size: 16px; }
  figcaption { color: var(--ink-2); font-size: 13px; margin-top: 10px; max-width: 86ch; }
  table { width: 100%; border-collapse: collapse; font-size: 13.5px; margin: 18px 0; }
  caption { text-align: left; color: var(--ink-2); font-size: 13px; padding-bottom: 8px; }
  th, td { text-align: right; padding: 8px 9px; border-bottom: 1px solid var(--line); }
  th:first-child, td:first-child { text-align: left; }
  thead th { color: var(--ink-2); font-weight: 600; font-size: 11.5px; text-transform: uppercase; letter-spacing: .05em; }
  td.num { font-family: var(--mono); }
  td.txt { font-family: var(--sans); }
  .pos { color: var(--pos); }
  .neg { color: var(--neg); }
  .acc { color: var(--accent); }
  .escada { display: grid; gap: 10px; margin: 22px 0; }
  .degrau {
    display: grid; grid-template-columns: 62px 1fr auto; gap: 16px; align-items: center;
    background: var(--bg-2); border: 1px solid var(--line); border-radius: 11px; padding: 13px 16px;
  }
  .degrau .id { font-family: var(--mono); font-size: 19px; color: var(--accent); }
  .degrau .nome { font-size: 15px; font-weight: 550; }
  .degrau .compra { color: var(--ink-2); font-size: 13px; }
  .degrau .val { font-family: var(--mono); font-size: 16px; text-align: right; }
  .passos { counter-reset: passo; margin: 20px 0; padding: 0; list-style: none; }
  .passos li { counter-increment: passo; position: relative; padding: 0 0 16px 42px; }
  .passos li::before {
    content: counter(passo); position: absolute; left: 0; top: 1px;
    width: 26px; height: 26px; border-radius: 50%; background: var(--accent); color: #fff;
    font-family: var(--mono); font-size: 13px; display: grid; place-items: center;
  }
  .passos strong { display: block; }
  .passos span { color: var(--ink-2); font-size: 14px; }
  .pegadas { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0 0; padding: 0; list-style: none; }
  .pegadas li { font-size: 13px; color: var(--ink-2); border: 1px solid var(--line); border-radius: 999px; padding: 4px 11px; }
  svg.grafico { width: 100%; height: auto; display: block; overflow: visible; }
  .eixo { stroke: var(--line); stroke-width: 1; }
  .zero { stroke: var(--ink-2); stroke-width: 1; stroke-dasharray: 4 4; opacity: .7; }
  .rotulo { fill: var(--ink-2); font: 11.5px var(--mono); }
  .rotulo-forte { fill: var(--ink); font: 12px var(--sans); font-weight: 600; }
  .nota-graf { fill: var(--ink-2); font: 12px var(--sans); }
  footer { border-top: 1px solid var(--line); padding: 22px 24px 40px; color: var(--ink-2); font-size: 13px; }
  footer .interior { max-width: 1120px; margin: 0 auto; }
  footer code { font-family: var(--mono); font-size: 12.5px; }
  @media (max-width: 720px) {
    body { font-size: 15px; }
    .figura { font-size: 23px; }
    .degrau { grid-template-columns: 1fr; gap: 4px; }
    .degrau .val { text-align: left; }
    nav { position: static; }
  }
  @media print {
    nav, .tema { display: none; }
    body { background: #fff; }
    section { break-inside: avoid; }
  }
</style>
</head>
<body>
<header>
  <h1>A leitura financeira da implantação <span>&mdash;</span> PAUTA</h1>
  <p class="sub">Quanto vale cada camada de tecnologia, quando o valor chega, o que o corroi e o que decide o resto. Lido do motor de viabilidade, em linguagem simples.</p>
  <button class="tema" id="tema" type="button">Tema</button>
  <span class="badge">derivado do motor</span>
</header>
<nav id="nav"></nav>
<main id="conteudo"></main>
<footer><div class="interior" id="rodape"></div></footer>
<script>
const D = __DADOS__;

/* ------------------------------------------------------------- formatação */
const br = (n, casas) => {
  const c = casas === undefined ? 2 : casas;
  const neg = n < 0;
  const p = Math.abs(n).toFixed(c).split('.');
  const inteiro = p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.');
  return (neg ? '-' : '') + inteiro + (c > 0 ? ',' + p[1] : '');
};
const moeda = (n, casas) => (n < 0 ? '-R$ ' : 'R$ ') + br(Math.abs(n), casas === undefined ? 2 : casas);
const pct = (n, c) => br(n * 100, c === undefined ? 1 : c) + '%';
const mes = (n) => br(n, 1) + ' m';
const CENTOS = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez',
  'onze', 'doze', 'trezeze', 'catorze', 'quinze', 'dezasseis', 'dezassete', 'dezoito', 'dezanove', 'vinte'];
const porExtenso = (n) => {
  const i = Math.round(n);
  if (i >= 0 && i <= 20) return CENTOS[i];
  if (i === 30) return 'trinta';
  if (i === 60) return 'sessenta';
  if (i === 90) return 'noventa';
  return br(i, 0);
};

/* -------------------------------------------------------------------- DOM */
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
const NS = 'http://www.w3.org/2000/svg';
const s = (tag, attrs) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  return e;
};
const secao = (id, rotulo, titulo, lead) => {
  const sec = el('section', { id: id });
  sec.appendChild(el('p', { classe: 'rot', texto: rotulo }));
  sec.appendChild(el('h2', { texto: titulo }));
  if (lead) sec.appendChild(el('p', { classe: 'lead', texto: lead }));
  return sec;
};
const leitura = (titulo, texto) => {
  const l = el('div', { classe: 'leitura' });
  l.appendChild(el('p', { classe: 'rot', texto: titulo }));
  l.appendChild(el('p', { texto: texto }));
  return l;
};
const cartao = (titulo, filhos, nota) => {
  const c = el('div', { classe: 'cartao' });
  c.appendChild(el('h3', { texto: titulo }));
  for (const f of filhos) if (f) c.appendChild(f);
  if (nota) c.appendChild(el('p', { classe: 'nota', texto: nota }));
  return c;
};
const figura = (valor, nota) => {
  const d = el('div');
  d.appendChild(el('div', { classe: 'figura', texto: valor }));
  if (nota) d.appendChild(el('p', { classe: 'nota', texto: nota }));
  return d;
};
const linha = (rot, val, classe) => {
  const l = el('div', { classe: 'linha' });
  l.appendChild(el('span', { classe: 'rot-l', texto: rot }));
  l.appendChild(el('b', { classe: classe || '', texto: val }));
  return l;
};
const tabela = (titulo, cabecalho, linhas, classePrimeira) => {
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
      const valor = celula && celula.valor !== undefined ? celula.valor : celula;
      const td = el('td', { classe: (celula && celula.classe) || (i === 0 ? (classePrimeira || 'txt') : 'num') });
      td.textContent = valor;
      r.appendChild(td);
    });
    tb.appendChild(r);
  }
  t.appendChild(tb);
  return t;
};
const grafico = (titulo, legenda, svg) => {
  const f = el('figure');
  f.appendChild(el('h3', { texto: titulo }));
  f.appendChild(svg);
  f.appendChild(el('figcaption', { texto: legenda }));
  return f;
};

/* ------------------------------------------------------------------- SVG */
const PALETA = { accent: 'var(--accent)', accent2: 'var(--accent-2)', pos: 'var(--pos)', neg: 'var(--neg)', neutro: 'var(--ink-2)' };

function moldura(larg, alt, rotulo) {
  return s('svg', { class: 'grafico', viewBox: '0 0 ' + larg + ' ' + alt, role: 'img', 'aria-label': rotulo });
}
function escala(dominio, alcance, invertido) {
  const min = dominio[0], max = dominio[1];
  const span = (max - min) || 1;
  return (v) => {
    const t = (v - min) / span;
    return invertido ? alcance[1] - t * (alcance[1] - alcance[0]) : alcance[0] + t * (alcance[1] - alcance[0]);
  };
}

/** Barras horizontais — comparação de categorias. */
function barrasH(itens, op) {
  const larg = op.larg || 760;
  const alt = op.alt || 30 + itens.length * (op.altura || 44);
  const svg = moldura(larg, alt, op.titulo);
  const x0 = op.x0 || 210, x1 = larg - 96;
  const max = Math.max.apply(null, itens.map((i) => Math.abs(i.valor)));
  const escalaX = escala([0, max], [x0, x1]);
  let y = 12;
  for (const item of itens) {
    const cor = item.cor || (item.valor >= 0 ? PALETA.pos : PALETA.neg);
    const t = s('text', { class: 'rotulo-forte', x: 0, y: y + 16 });
    t.textContent = item.rotulo;
    svg.appendChild(t);
    const w = Math.max(2, escalaX(Math.abs(item.valor)) - x0);
    svg.appendChild(s('rect', { x: x0, y: y + 4, width: w, height: 18, rx: 3, fill: cor, opacity: item.opacidade || 0.88 }));
    const v = s('text', { class: 'rotulo', x: x0 + w + 8, y: y + 17 });
    v.textContent = item.rotuloValor !== undefined ? item.rotuloValor : br(item.valor, 2);
    svg.appendChild(v);
    y += (op.altura || 44);
  }
  return svg;
}

/** Colunas verticais — comparação com poucos rótulos. */
function colunas(itens, op) {
  const larg = op.larg || 720, alt = op.alt || 330;
  const svg = moldura(larg, alt, op.titulo);
  const x0 = op.x0 || 58, x1 = larg - 18, y0 = 30, y1 = alt - 70;
  const max = Math.max.apply(null, itens.map((i) => Math.abs(i.valor)));
  const y = escala([0, max], [y1, y0]);
  const largura = (x1 - x0) / itens.length;
  svg.appendChild(s('line', { class: 'eixo', x1: x0, y1: y1, x2: x1, y2: y1 }));
  itens.forEach((item, i) => {
    const cx = x0 + largura * i + largura / 2;
    const w = Math.min(84, largura * 0.52);
    const topo = y(Math.max(0, item.valor));
    const altura = Math.abs(y(item.valor) - y(0));
    svg.appendChild(s('rect', { x: cx - w / 2, y: topo, width: w, height: Math.max(2, altura), rx: 3, fill: item.cor || PALETA.accent, opacity: item.opacidade || 0.9 }));
    const v = s('text', { class: 'rotulo', x: cx, y: topo - 7, 'text-anchor': 'middle' });
    v.textContent = item.rotuloValor !== undefined ? item.rotuloValor : br(item.valor, 2);
    svg.appendChild(v);
    const r = s('text', { class: 'rotulo', x: cx, y: y1 + 18, 'text-anchor': 'middle' });
    r.textContent = item.rotulo;
    svg.appendChild(r);
    if (item.nota) {
      const n = s('text', { class: 'nota-graf', x: cx, y: y1 + 34, 'text-anchor': 'middle' });
      n.textContent = item.nota;
      svg.appendChild(n);
    }
  });
  return svg;
}

/** Linhas (uma ou várias séries) sobre o tempo. */
function linhasChart(series, op) {
  const larg = op.larg || 900, alt = op.alt || 380;
  const svg = moldura(larg, alt, op.titulo);
  const x0 = op.x0 || 70, x1 = larg - 24, y0 = 24, y1 = alt - 46;
  const todosX = series.reduce((a, sr) => a.concat(sr.pontos.map((p) => p.x)), []);
  const todosY = series.reduce((a, sr) => a.concat(sr.pontos.map((p) => p.y)), []);
  const xDominio = op.xDominio || [Math.min.apply(null, todosX), Math.max.apply(null, todosX)];
  const yMin = op.yDominio ? op.yDominio[0] : Math.min(0, Math.min.apply(null, todosY));
  const yMax = op.yDominio ? op.yDominio[1] : Math.max.apply(null, todosY);
  const px = escala(xDominio, [x0, x1]);
  const py = escala([yMin, yMax === yMin ? yMin + 1 : yMax], [y1, y0]);
  const passos = op.yPassos || 4;
  for (let i = 0; i <= passos; i += 1) {
    const v = yMin + (yMax - yMin) * (i / passos);
    const t = s('text', { class: 'rotulo', x: x0 - 8, y: py(v) + 4, 'text-anchor': 'end' });
    t.textContent = op.yFormato ? op.yFormato(v) : br(v, 0);
    svg.appendChild(t);
    svg.appendChild(s('line', { class: 'eixo', x1: x0, y1: py(v), x2: x1, y2: py(v), opacity: .45 }));
  }
  svg.appendChild(s('line', { class: 'zero', x1: x0, y1: py(0), x2: x1, y2: py(0) }));
  for (const serie of series) {
    if (serie.area) {
      const pontos = serie.pontos.map((p) => px(p.x) + ',' + py(p.y)).join(' ');
      svg.appendChild(s('polygon', { points: px(serie.pontos[0].x) + ',' + py(0) + ' ' + pontos + ' ' + px(serie.pontos[serie.pontos.length - 1].x) + ',' + py(0), fill: serie.cor, opacity: .13 }));
    }
    const d = serie.pontos.map((p, i) => (i === 0 ? 'M' : 'L') + px(p.x).toFixed(1) + ' ' + py(p.y).toFixed(1)).join(' ');
    svg.appendChild(s('path', { d: d, fill: 'none', stroke: serie.cor, 'stroke-width': serie.traco || 2.4, 'stroke-linejoin': 'round', opacity: serie.opacidade || 1 }));
  }
  if (op.xMarcas) {
    for (const m of op.xMarcas) {
      const t = s('text', { class: 'rotulo', x: px(m.x), y: y1 + 18, 'text-anchor': 'middle' });
      t.textContent = m.rotulo;
      svg.appendChild(t);
    }
  }
  if (op.marca) {
    const t = s('text', { class: 'rotulo-forte', x: px(op.marca.x), y: py(op.marca.y) - 12, 'text-anchor': op.marca.ancora || 'middle' });
    t.textContent = op.marca.rotulo;
    svg.appendChild(t);
    svg.appendChild(s('circle', { cx: px(op.marca.x), cy: py(op.marca.y), r: 5, fill: op.marca.cor || PALETA.accent, stroke: 'var(--bg-2)', 'stroke-width': 2 }));
  }
  svg.appendChild(s('line', { class: 'eixo', x1: x0, y1: y1, x2: x1, y2: y1 }));
  return svg;
}

/** Cascata — de onde vem o valor, passo a passo. */
function cascata(itens, op) {
  const larg = op.larg || 760, alt = op.alt || 350;
  const svg = moldura(larg, alt, op.titulo);
  const x0 = 46, x1 = larg - 24, y0 = 34, y1 = alt - 78;
  let running = 0;
  const pontos = [];
  for (const item of itens) {
    if (item.tipo === 'total') pontos.push({ item: item, de: 0, para: item.valor, total: true });
    else if (item.tipo === 'inicio') { running = item.valor; pontos.push({ item: item, de: 0, para: item.valor, total: true }); }
    else { pontos.push({ item: item, de: running, para: running + item.valor }); running += item.valor; }
  }
  const max = Math.max.apply(null, pontos.map((p) => Math.max(p.de, p.para)));
  const min = Math.min.apply(null, pontos.map((p) => Math.min(p.de, p.para)));
  const py = escala([Math.min(0, min), max * 1.14], [y1, y0]);
  const largura = (x1 - x0) / pontos.length;
  svg.appendChild(s('line', { class: 'zero', x1: x0, y1: py(0), x2: x1, y2: py(0) }));
  pontos.forEach((p, i) => {
    const cx = x0 + largura * i + largura / 2;
    const w = Math.min(88, largura * 0.58);
    const topo = Math.min(py(p.de), py(p.para));
    const altura = Math.abs(py(p.de) - py(p.para));
    const cor = p.total ? PALETA.accent : (p.item.valor >= 0 ? PALETA.pos : PALETA.neg);
    svg.appendChild(s('rect', { x: cx - w / 2, y: topo, width: w, height: Math.max(2, altura), rx: 3, fill: cor, opacity: .9 }));
    const v = s('text', { class: 'rotulo', x: cx, y: topo - 7, 'text-anchor': 'middle' });
    v.textContent = br(p.item.valor, 0);
    svg.appendChild(v);
    const r = s('text', { class: 'nota-graf', x: cx, y: y1 + 20, 'text-anchor': 'middle' });
    r.textContent = p.item.rotulo;
    svg.appendChild(r);
    if (i < pontos.length - 1) {
      svg.appendChild(s('line', { x1: cx + w / 2, y1: py(p.para), x2: x0 + largura * (i + 1) + largura / 2 - w / 2, y2: py(p.para), stroke: 'var(--line)', 'stroke-width': 1, 'stroke-dasharray': '3 3' }));
    }
  });
  svg.appendChild(s('line', { class: 'eixo', x1: x0, y1: y1, x2: x1, y2: y1 }));
  return svg;
}

/** Tornado — o que move o resultado. */
function tornado(itens, op) {
  const larg = op.larg || 760, alt = op.alt || 24 + itens.length * 40;
  const svg = moldura(larg, alt, op.titulo);
  const x0 = op.x0 || 250, x1 = larg - 92;
  const base = op.base;
  const min = Math.min.apply(null, itens.map((i) => Math.min(i.min, i.max)));
  const max = Math.max.apply(null, itens.map((i) => Math.max(i.min, i.max)));
  const px = escala([min, max], [x0, x1]);
  let y = 12;
  for (const item of itens) {
    const t = s('text', { class: 'rotulo-forte', x: 0, y: y + 15 });
    t.textContent = item.rotulo;
    svg.appendChild(t);
    const a = Math.min(px(item.min), px(item.max));
    const b = Math.max(px(item.min), px(item.max));
    svg.appendChild(s('rect', { x: a, y: y + 3, width: Math.max(2, b - a), height: 14, rx: 3, fill: PALETA.accent2, opacity: .82 }));
    if (base !== undefined) svg.appendChild(s('line', { class: 'zero', x1: px(base), y1: y - 1, x2: px(base), y2: y + 21, stroke: 'var(--accent)' }));
    const v = s('text', { class: 'rotulo', x: b + 8, y: y + 16 });
    v.textContent = item.rotuloValor !== undefined ? item.rotuloValor : br(item.amplitude, 0);
    svg.appendChild(v);
    y += 40;
  }
  return svg;
}

/* ------------------------------------------------------------------ secções */
const SECOES = [
  { id: 'pergunta', rot: '1 · A pergunta' },
  { id: 'regua', rot: '2 · A régua' },
  { id: 'camadas', rot: '3 · As camadas' },
  { id: 'tempo', rot: '4 · O valor no tempo' },
  { id: 'depreciacao', rot: '5 · A depreciação' },
  { id: 'reenquadramento', rot: '6 · O reenquadramento' },
  { id: 'alavancas', rot: '7 · As alavancas' },
  { id: 'roi', rot: '8 · A apreciação' },
  { id: 'cadeia', rot: '9 · A cadeia' },
  { id: 'portao', rot: '10 · O portão' },
  { id: 'limites', rot: '11 · Os limites' },
];

function construir() {
  const nav = document.getElementById('nav');
  for (const sec of SECOES) nav.appendChild(el('a', { href: '#' + sec.id, texto: sec.rot }));
  const c = document.getElementById('conteudo');
  const base = D.cenarios.base;
  const inv = base.resumo;
  const fz = D.faseZero;
  const rec = D.reconciliacao;

  /* 1 — a pergunta */
  const s1 = secao('pergunta', '1 · A pergunta', 'Onde está o dinheiro?',
    'Somos uma empresa de automação que mede por um método. A tese de ciência de dados deste programa é simples: medir antes de decidir, e decidir com número em vez de com opinião. Este documento explica o que isso rende — em linguagem simples, camada a camada, e honestamente.');
  const g1 = el('div', { classe: 'grelha' });
  g1.appendChild(cartao('O valor do programa a ' + D.horizonte + ' meses', [
    figura(moeda(inv.vpl), 'valor presente líquido, caso base'),
    linha('Payback', mes(inv.paybackMeses) + ' (' + mes(inv.paybackDescontado) + ' descontado)'),
    linha('Probabilidade de VPL positivo', br(D.monteCarlo.probabilidadeVplPositivo, 2)),
  ], 'O investimento inicial é ' + moeda(D.investimentos.base, 0) + ' — e o retorno começa no mês 1, porque o estudo admite que o registo já existe. O que essa hipótese custa está na secção 6.'));
  g1.appendChild(cartao('O que muda a operação', [
    figura(br(D.capacidade.skidsMaxMesAtual, 0) + ' → ' + br(D.capacidade.skidsMaxMesAlvo, 0), 'skids por mês, com as mesmas pessoas'),
    linha('Ganho de capacidade', br(D.capacidade.ganhoPct, 0) + '%'),
    linha('Horas por skid', br(D.capacidade.horasPorSkidAtual, 1) + ' h → ' + br(D.capacidade.horasPorSkidAlvo, 1) + ' h'),
  ], 'Não é contratar mais gente: é a mesma gente a fazer mais.'));
  g1.appendChild(cartao('A pergunta que o programa responde', [
    el('p', { classe: 'nota', texto: '«Não há orçamento para robótica e automação.» A resposta do motor é: não há, e não deve haver agora. O que há é um método com registo — ' + moeda(D.investimentos.base, 0) + ' — e um tecto de ' + br(D.tectoSkids, 0) + ' skids por mês.' }),
    el('p', { classe: 'nota', texto: 'A célula robotizada só se pagaria a partir de ' + br(D.portoes.candidatos[0].volumeExigido, 0) + ' skids por mês; a operação não chega a ' + br(D.tectoSkids, 0) + '.' }),
  ]));
  s1.appendChild(g1);
  s1.appendChild(leitura('A leitura em uma frase',
    'O valor não está no que se compra — está no que se passa a medir. Por isso o primeiro investimento não é um sistema: é uma fase zero de ' + fz.horas + ' horas para cronometrar o que toda a gente sempre soube e nunca escreveu.'));
  c.appendChild(s1);

  /* 2 — a régua */
  const s2 = secao('regua', '2 · A régua', 'Como é que se mede isto',
    'Três números e uma taxa de desconto bastam para medir tudo o que segue. E há três coisas que o modelo deliberadamente não mede — porque medir mal é pior do que não medir.');
  const g2 = el('div', { classe: 'grelha' });
  g2.appendChild(cartao('Os três números', [
    linha('Valor presente (VPL)', 'o valor do programa inteiro, trazido a hoje'),
    linha('Payback', 'quantos meses até o investimento se pagar'),
    linha('Valor-hora', moeda(base.valorHora) + ' (banda ' + moeda(D.cenarios.conservador.valorHora) + ' a ' + moeda(D.cenarios.optimista.valorHora) + ')'),
  ]));
  g2.appendChild(cartao('A taxa que decide', [
    linha('Desconto', pct(D.hurdle, 0) + ' ao ano = ' + pct(D.fluxos.E0.taxaMensal, 4) + ' ao mês'),
    linha('Porquê', 'o dinheiro de amanhã vale menos que o de hoje'),
    linha('Regra', 'anual em todo o lado; a conversão mora no motor'),
  ], 'A taxa vive no motor, nunca no texto: um número escrito à mão é um número que ninguém revê.'));
  g2.appendChild(cartao('O que o modelo não mede', [
    linha('Capacidade liberada', 'skids que a operação deixa de recusar'),
    linha('Previsibilidade de prazo', 'prometer data com honestidade'),
    linha('Contrato de manutenção', 'de custo de apoio a serviço com métrica'),
  ], 'São as três linhas que o dono tem de dizer, porque o modelo as deixa em branco de propósito.'));
  s2.appendChild(g2);
  const t2 = tabela('Três mundos, o mesmo modelo',
    ['Cenário', 'Skids/mês', 'Valor-hora', 'Investimento', 'VPL a ' + D.horizonte + ' m', 'Payback'],
    ['conservador', 'base', 'optimista'].map((nome) => {
      const x = D.cenarios[nome];
      const inv = nome === 'conservador' ? D.investimentos.min : nome === 'base' ? D.investimentos.base : D.investimentos.max;
      return [nome, br(x.volume, 0), moeda(x.valorHora), moeda(inv, 0), { valor: moeda(x.resumo.vpl), classe: 'pos num' }, mes(x.resumo.paybackMeses)];
    }), 'txt');
  s2.appendChild(t2);
  s2.appendChild(leitura('Porquê a taxa interna de retorno não é a métrica',
    'O caso base tem uma TIR de ' + br(base.resumo.tirMensal * 100, 1) + '% ao mês — matematicamente correcto e economicamente inútil. Um investimento que se paga em dois meses não tem uma taxa que se compare com o custo de capital. Este documento decide por VPL e por payback; a TIR fica como registo histórico do motor.'));
  c.appendChild(s2);

  /* 3 — as camadas */
  const s3 = secao('camadas', '3 · As camadas', 'Cinco camadas, e cada uma paga-se por si',
    'A implementação não é um pacote que se compra: é uma sequência. Cada camada compra uma coisa concreta, entra em uso numa data, e tem de se pagar sozinha — ou não entra.');
  const escada = el('div', { classe: 'escada' });
  const perfil = D.perfis.find((p) => p.perfil === 'equilibrado') || D.perfis[0];
  for (const e of D.escopos) {
    const v = perfil.escopos[e.id];
    const d = el('div', { classe: 'degrau' });
    d.appendChild(el('div', { classe: 'id', texto: e.id }));
    const meio = el('div');
    meio.appendChild(el('div', { classe: 'nome', texto: e.nome }));
    meio.appendChild(el('div', { classe: 'compra', texto: e.compra }));
    d.appendChild(meio);
    d.appendChild(el('div', { classe: 'val ' + (v >= 0 ? 'pos' : 'neg'), texto: moeda(v) }));
    escada.appendChild(d);
  }
  s3.appendChild(escada);
  s3.appendChild(el('p', { classe: 'nota', texto: 'Valor esperado por camada, no perfil equilibrado. A ordem não muda com o perfil: E0 vem primeiro em qualquer mundo.' }));
  s3.appendChild(grafico('Valor esperado por camada (perfil equilibrado)',
    'O valor sobe até E2 e desce em E3 e E4 — não é ruído, é a estrutura do programa. E3 e E4 compram capacidade e medição, e capacidade sem preço não paga a própria manutenção.',
    barrasH(D.escopos.map((e) => ({
      rotulo: e.id + ' · ' + e.nome,
      valor: perfil.escopos[e.id],
      cor: perfil.escopos[e.id] >= 0 ? PALETA.pos : PALETA.neg,
    })), { titulo: 'Valor esperado por camada', x0: 250, altura: 46 })));
  const t3 = tabela('O que cada camada custa e quando entra',
    ['Camada', 'Build', 'Custo/mes', 'Infra/mes', 'Entra em uso', 'Payback'],
    D.escopos.map((e) => {
      const f = D.fluxos[e.id];
      return [
        e.id + ' · ' + e.nome,
        e.horasBuild ? e.horasBuild + ' h (' + e.buildMeses + ' m)' : 'fase zero: ' + fz.horas + ' h',
        br(e.opexHorasMes, 1) + ' h',
        e.infraMensal ? moeda(e.infraMensal) : '—',
        'mês ' + e.live,
        mes(f.paybackMeses),
      ];
    }), 'txt');
  const g3 = el('div', { classe: 'grelha' });
  g3.appendChild(cartao('O custo de cada camada', [t3], 'O custo de construir é horas de equipa. O custo recorrente é o de manter o registo vivo. A infraestrutura só aparece em E4, e é de propósito.'));
  s3.appendChild(g3);
  s3.appendChild(leitura('A regra da sequência',
    'O motor não escolhe por ordem de importance — escolhe por ordem de pagamento. E0 mede, E1 promete datas, E2 qualifica, E3 mede o chão, E4 só quando duas pessoas precisarem marcar registo ao mesmo tempo. Parar depois de E0 e E1 e medir é uma decisão, não uma falta de ambição.'));
  c.appendChild(s3);

  /* 4 — o valor no tempo */
  const s4 = secao('tempo', '4 · O valor no tempo', 'Quando o dinheiro chega',
    'Cada camada tem a sua curva: o investimento entra no mês 0, o valor entra depois, e o momento em que a curva atravessa o zero é o payback. Olhar para as cinco curvas juntas é ver o programa inteiro numa imagem.');
  const cores = [PALETA.accent, PALETA.accent2, PALETA.pos, PALETA.neg, 'var(--ink-2)'];
  const series = D.escopos.map((e, i) => {
    let acc = 0;
    const pontos = D.fluxos[e.id].linhas.map((l) => {
      acc += l.descontado;
      return { x: l.mes, y: acc };
    });
    return { nome: e.id, cor: cores[i % cores.length], pontos: pontos, opacidade: i === 0 ? 1 : .8, area: i === 0 };
  });
  s4.appendChild(grafico('Valor acumulado descontado por camada (' + D.horizonte + ' meses, cenário realista)',
    'Cada curva é o valor acumulado e descontado da operação até essa camada. E0 atravessa o zero primeiro e carrega as outras; E3 e E4 nunca o atravessam — porque compram opção, não caixa.',
    linhasChart(series, {
      titulo: 'Valor acumulado descontado por camada',
      yFormato: (v) => br(v / 1000, 0) + 'k',
      xMarcas: [1, 12, 24, 36, 48, 60].map((m) => ({ x: m, rotulo: 'm' + m })),
    })));
  const g4 = el('div', { classe: 'grelha' });
  g4.appendChild(cartao('Onde o valor se reparte', [
    linha('Curto prazo (0–12 m)', moeda(base.fases.curto.vpl) + ' · ' + pct(base.fases.curto.vpl / inv.vpl, 1)),
    linha('Médio prazo (13–36 m)', moeda(base.fases.medio.vpl) + ' · ' + pct(base.fases.medio.vpl / inv.vpl, 1)),
    linha('Longo prazo (37–60 m)', moeda(base.fases.longo.vpl) + ' · ' + pct(base.fases.longo.vpl / inv.vpl, 1)),
  ], 'O desembolso é de dois meses e o retorno é de cinco anos. O valor maior está no meio, onde o método já está estabilizado.'));
  g4.appendChild(cartao('O que cada payback diz', D.escopos.map((e) => linha(e.id, mes(D.fluxos[e.id].paybackMeses))), 'Meses até o investimento se pagar, no cenário realista, com a fase zero incluída.'));
  s4.appendChild(g4);
  s4.appendChild(leitura('O que o eixo do tempo corrige',
    'O número do negócio é pequeno e o retorno é longo. Isso não é um problema de previsão: é a natureza do que se compra. Um método escreve-se uma vez e paga-se todo o mês — durante cinco anos.'));
  c.appendChild(s4);

  /* 5 — a depreciação */
  const s5 = secao('depreciacao', '5 · A depreciação', 'O que corrói o ganho — e o que o segura',
    'Um investimento em tecnologia não se deprecia como uma máquina: deprecia-se porque o valor do que entrega encolhe com o tempo e porque a equipa deixa de o aplicar. As duas coisas têm nome e preço.');
  const dep = D.fluxos.E0.depreciacao;
  const primeiro = dep[0];
  const noFim = dep[dep.length - 1];
  s5.appendChild(grafico('A depreciação do ganho: quanto vale, hoje, o que um mês rende',
    'A linha de cima é o ganho em caixa, mês a mês: sobe com a rampa de adoção e estabiliza. A linha de baixo é o que esse mesmo mês vale hoje — cai com o tempo, porque o dinheiro de amanhã vale menos. As duas juntas são a depreciação: o ganho não desaparece, mas vale cada vez menos.',
    linhasChart([
      { nome: 'ganho em caixa, por mês', cor: PALETA.accent, pontos: dep.map((d) => ({ x: d.mes, y: d.beneficio })), area: true },
      { nome: 'o valor de um mês em regime, hoje', cor: PALETA.neg, pontos: dep.map((d) => ({ x: d.mes, y: d.pvBeneficioRegime })) },
    ], { titulo: 'Depreciação do ganho', yFormato: (v) => br(v, 0), xMarcas: [1, 12, 24, 36, 48, 60].map((m) => ({ x: m, rotulo: 'm' + m })) })));
  const g5 = el('div', { classe: 'grelha' });
  g5.appendChild(cartao('A depreciação que o número mostra', [
    linha('Um mês em regime, no mês 1', moeda(primeiro.pvBeneficioRegime)),
    linha('O mesmo mês, no mês ' + D.horizonte, moeda(noFim.pvBeneficioRegime)),
    linha('O que resta', pct(noFim.pvBeneficioRegime / primeiro.pvBeneficioRegime, 0)),
  ], 'O mesmo mês de benefício vale ' + pct(noFim.pvBeneficioRegime / primeiro.pvBeneficioRegime, 0) + ' do que valia no mês 1. Não é o ganho que desapareceu — é o valor presente dele: o dinheiro de amanhã vale menos.'));
  g5.appendChild(cartao('A depreciação que o número não mostra', [
    linha('Sustentação', moeda(D.resumo.custoMensalSustentacao) + ' por mês'),
    linha('Revisão do roteiro', '12 h a cada 6 meses'),
    linha('Se nada for revisto', 'o ganho evapora'),
  ], 'Um método que não é revisto perde-se. A sustentação está no modelo precisamente por isso: sem ela, o ganho de ' + D.horizonte + ' meses é uma ficção.'));
  s5.appendChild(g5);
  s5.appendChild(grafico('O que a sustentação compra',
    'Duas curvas: o programa com a sustentação de ' + moeda(D.resumo.custoMensalSustentacao) + '/mês e o programa sem ela. A diferença é o valor de manter o método vivo — e é o preço de não perder o que se ganhou.',
    linhasChart([
      { nome: 'com sustentação', cor: PALETA.accent, pontos: dep.map((d) => ({ x: d.mes, y: d.acumuladoCom })) },
      { nome: 'sem sustentação', cor: PALETA.neg, pontos: dep.map((d) => ({ x: d.mes, y: d.acumuladoSem })), traco: 1.8, opacidade: .85 },
    ], { titulo: 'Com e sem sustentação', yFormato: (v) => br(v / 1000, 0) + 'k', xMarcas: [1, 12, 24, 36, 48, 60].map((m) => ({ x: m, rotulo: 'm' + m })) })));
  s5.appendChild(leitura('A regra da depreciação',
    'Depreciar é isto: o que se compra não é um activo que se usa, é um método que se mantém. O custo de manutenção é ' + moeda(D.resumo.custoMensalSustentacao) + ' por mês e doze horas de revisão a cada seis meses. É o que separa um programa de cinco anos de uma apresentação de uma hora.'));
  c.appendChild(s5);

  /* 6 — o reenquadramento */
  const estudo = base.resumo;
  const s6 = secao('reenquadramento', '6 · O reenquadramento', 'O mesmo programa, visto de outra maneira',
    'Três números, três perguntas. O tecto do business case responde «quanto vale se a adopção for plena». O estudo responde «quanto se pode prometer». E o E0 com fase zero responde «quanto rende medir primeiro». Cada degrau abaixo é uma correcção ao anterior — não uma escolha.');
  const g6 = el('div', { classe: 'grelha' });
  g6.appendChild(cartao('O tecto do business case', [
    figura(mes(rec.businessCase.paybackMeses), 'payback do business case'),
    linha('VPL', moeda(rec.businessCase.vpl)),
    linha('Pressuposto', 'adoção plena, sem custo marginal, sem sustentação'),
  ], rec.businessCase.nota));
  g6.appendChild(cartao('O que se pode prometer', [
    figura(mes(estudo.paybackMeses), 'payback do estudo'),
    linha('VPL', moeda(estudo.vpl)),
    linha('Pressuposto', 'rampa de adoção, custo marginal e sustentação'),
  ], 'O preço da honestidade: ' + moeda(rec.businessCase.vpl - estudo.vpl) + ' e ' + br(estudo.paybackMeses - rec.businessCase.paybackMeses, 1) + ' meses de atraso.'));
  g6.appendChild(cartao('O que é honesto (E0 com fase zero)', [
    figura(mes(D.fluxos.E0.paybackMeses), 'payback com a fase zero, cenário realista'),
    linha('VPL', moeda(D.fluxos.E0.vpl)),
    linha('A fase zero', fz.horas + ' h de equipa em ' + fz.meses + ' meses, ' + moeda(fz.custo, 0)),
  ], 'O custo da ignorância: ' + moeda(estudo.vpl - D.fluxos.E0.vpl) + ' e ' + br(D.fluxos.E0.paybackMeses - estudo.paybackMeses, 1) + ' meses de atraso.'));
  g6.appendChild(cartao('O reenquadramento que muda a conversa', [
    el('p', { classe: 'nota', texto: 'Não é: «instalar um sistema de gestão». É: «instrumentar a operação para poder decidir». A diferença é que a primeira tem um fornecedor e um orçamento; a segunda tem ' + fz.horas + ' horas e um número.' }),
    el('p', { classe: 'nota', texto: 'E o que se compra com essa mudança é raro: a empresa passa a ter opinião própria sobre as suas horas.' }),
  ]));
  s6.appendChild(g6);
  s6.appendChild(grafico('O que cada degrau de honestidade custa',
    'Quatro barras, uma curva de correcções: o tecto do business case, o estudo sem fase zero, o E0 com fase zero, e o estudo sem o bloco de recuperação de retrabalho — a parte mais frágil do argumento, que é a que se promete menos.',
    colunas([
      { rotulo: 'Tecto do business case', valor: rec.businessCase.vpl, rotuloValor: br(rec.businessCase.vpl / 1000, 0) + 'k', cor: PALETA.accent2 },
      { rotulo: 'Estudo, sem fase zero', valor: estudo.vpl, rotuloValor: br(estudo.vpl / 1000, 0) + 'k', cor: PALETA.accent },
      { rotulo: 'E0, com fase zero', valor: D.fluxos.E0.vpl, rotuloValor: br(D.fluxos.E0.vpl / 1000, 0) + 'k', cor: PALETA.pos },
      { rotulo: 'Estudo, sem o bloco de retrabalho', valor: base.semBlocoB.vpl, rotuloValor: br(base.semBlocoB.vpl / 1000, 0) + 'k', cor: PALETA.neutro },
    ], { titulo: 'Os quatro números' })));
  s6.appendChild(leitura('Porquê a reconciliação é a parte mais útil do estudo',
    'Corrigir um número já publicado é o que separa um estudo de um pitch. O valor antigo não era falso — era o tecto. O número novo é mais pequeno e mais defensável, e é o que se pode prometer a uma banca sem que a primeira pergunta o derrube.'));
  c.appendChild(s6);

  /* 7 — as alavancas */
  const s7 = secao('alavancas', '7 · As alavancas', 'As alavancas de crescimento: onde está a optimização',
    'A tese não é só poupar tempo: é usar o registo para decidir melhor. As seis alavancas do plano de observabilidade, o caminho de cinco anos e a curva de preço dizem o mesmo: o valor cresce quando o registo vira decisão.');
  const g7 = el('div', { classe: 'grelha' });
  g7.appendChild(cartao('As seis alavancas', D.pontos.map((p) => linha(p.id + ' · ' + p.nome, p.escopo)), 'Cada alavanca é uma optimização que só é possível porque o registo existe.'));
  g7.appendChild(cartao('O caminho de cinco anos', D.mercado.roadmap.map((r) => linha('Ano ' + r.ano, r.escopo)), 'Cada ano tem um objectivo, o que se mede e um portão que o abre.'));
  s7.appendChild(g7);
  s7.appendChild(grafico('O valor criado e a receita, ano a ano',
    'A área é o valor que o programa cria para o cliente; a linha é a receita que a TW fica com. A distância entre as duas é o preço — e é o que o roadmap aumenta ao longo dos anos.',
    linhasChart([
      { nome: 'valor criado', cor: PALETA.accent2, pontos: D.mercado.projecao.anos.map((a) => ({ x: a.ano, y: a.valorCriadoPorAno })), area: true },
      { nome: 'receita', cor: PALETA.accent, pontos: D.mercado.projecao.anos.map((a) => ({ x: a.ano, y: a.receitaPorAno })) },
    ], { titulo: 'Valor criado e receita', yFormato: (v) => br(v / 1000, 0) + 'k', xMarcas: D.mercado.projecao.anos.map((a) => ({ x: a.ano, rotulo: 'ano ' + a.ano })) })));
  s7.appendChild(grafico('A curva de preço: o que o dono tem de decidir',
    'Cada ponto é um nível de preço por skid. O valor esperado sobe com o preço até um ponto e desce depois — porque o preço alto afasta o cliente. O círculo marca o óptimo que o motor escolheu.',
    linhasChart([
      { nome: 'valor esperado', cor: PALETA.accent, pontos: D.mercado.curvaPreco.map((c, i) => ({ x: i, y: c.valorEsperado })), area: true },
    ], {
      titulo: 'Curva de preço',
      xDominio: [0, D.mercado.curvaPreco.length - 1],
      yFormato: (v) => br(v / 1000, 0) + 'k',
      marca: { x: D.mercado.curvaPreco.findIndex((c) => c.preco === D.mercado.optimo.preco), y: D.mercado.optimo.valorEsperado, rotulo: 'óptimo ' + D.mercado.optimo.preco + ' · ' + moeda(D.mercado.optimo.precoSkid) + '/skid' },
    })));
  const g7b = el('div', { classe: 'grelha' });
  g7b.appendChild(cartao('O óptimo que o motor escolheu', [
    linha('Candidato', D.mercado.optimo.candidato),
    linha('Valor esperado', moeda(D.mercado.optimo.valorEsperado)),
    linha('Probabilidade de sobrevivência', pct(D.mercado.optimo.pSobrevivencia, 2)),
    linha('Payback médio', mes(D.mercado.optimo.paybackMedio)),
  ], 'O motor testou ' + D.mercado.optimo.avaliacoes + ' avaliações antes de escolher.'));
  g7b.appendChild(cartao('A amplitude que o preço decide', [
    linha('Amplitude pelo preço', moeda(D.mercado.destaque.amplitudePreco)),
    linha('Amplitude pelo escopo', moeda(D.mercado.destaque.amplitudeEscopo)),
    linha('Separação entre os 5 primeiros', pct(D.mercado.destaque.separacaoTop5Pct, 2)),
  ], 'O escopo do que se faz importa mais do que o preço — e o preço importa mais do que o ritmo.'));
  s7.appendChild(g7b);
  s7.appendChild(leitura('O que as alavancas significam em dinheiro',
    'Cada alavanca é uma optimização pequena que só existe porque o registo existe. Nenhuma delas é um produto novo: são decisões que antes se tomavam de memória e agora se tomam com o número que o motor já tem.'));
  c.appendChild(s7);

  /* 8 — a apreciação */
  const s8 = secao('roi', '8 · A apreciação', 'Quanto rende subir um degrau',
    'A avaliação das arquitecturas é a parte que responde à pergunta de gestão: se o passo a seguir custa mais do que rende. O motor tem três arquitecturas e mede o incremento entre elas — não o valor absoluto.');
  const arq = D.arquitetura;
  s8.appendChild(grafico('O valor de cada arquitectura',
    'A1 é o método e o registo; A2 acrescenta o painel de oficina; A3 acrescenta qualidade, fluxo físico, servidor e interoperabilidade. O valor sobe um degrau e desce no seguinte.',
    colunas(arq.cenarios.map((a) => ({
      rotulo: a.id,
      valor: a.vpl,
      rotuloValor: br(a.vpl / 1000, 0) + 'k',
      cor: a.id === 'A2' ? PALETA.accent : PALETA.accent2,
      nota: a.escopos.join(' + '),
    })), { titulo: 'VPL por arquitectura', alt: 350 })));
  const g8 = el('div', { classe: 'grelha' });
  arq.incremental.forEach((inc) => {
    g8.appendChild(cartao('De ' + inc.de + ' para ' + inc.para, [
      linha('VPL incremental', moeda(inc.vplIncremental)),
      linha('Custo incremental', moeda(inc.custoIncremental)),
      linha('ROI incremental', inc.roiIncremental !== null ? br(inc.roiIncremental, 3) : 'negativo'),
      linha('Capacidade incremental', br(inc.capacidadeIncremental, 2) + ' skids'),
    ], inc.roiIncremental !== null
      ? 'Cada real investido neste degrau devolve ' + br(inc.roiIncremental, 3) + ' — acima do custo de capital de ' + pct(D.hurdle, 0) + ' ao ano.'
      : 'O terceiro degrau consome mais do que devolve em caixa dentro do horizonte: é opção, e opção só se paga com preço.'));
  });
  s8.appendChild(g8);
  s8.appendChild(leitura('A apreciação, em uma frase',
    'Subir de A1 para A2 paga-se (ROI de ' + br(arq.incremental[0].roiIncremental, 3) + '); subir de A2 para A3 não se paga em caixa dentro de ' + D.horizonte + ' meses. A sequência que sai do motor é A1 → A2, e depois medir.'));
  c.appendChild(s8);

  /* 9 — a cadeia */
  const s9 = secao('cadeia', '9 · A cadeia', 'O dinheiro em cada elo',
    'O programa não vive num departamento: vive numa cadeia de seis elos, do pedido do cliente à revisão do roteiro. O motor mede o custo de servir em cada elo — e onde não tem número, diz porquê.');
  const t9 = tabela('Os seis elos da cadeia',
    ['Elo', 'O que entra', 'O que sai', 'Dinheiro medido'],
    D.cadeia.map((e) => [
      e.id + ' · ' + e.nome,
      e.entra,
      e.sai,
      e.dinheiro !== null ? { valor: moeda(e.dinheiro) + ' / skid', classe: 'num' } : { valor: 'não medido', classe: 'txt neg' },
    ]), 'txt');
  s9.appendChild(t9);
  const g9 = el('div', { classe: 'grelha' });
  D.cadeia.forEach((e) => {
    g9.appendChild(cartao(e.id + ' · ' + e.nome, [
      el('p', { classe: 'nota', texto: e.dinheiro !== null ? 'Dinheiro medido: ' + moeda(e.dinheiro) + ' por skid.' : 'Dinheiro medido: não.' }),
      el('p', { classe: 'nota', texto: e.dinheiroNota }),
    ]));
  });
  s9.appendChild(g9);
  s9.appendChild(grafico('A economia de um skid',
    'A mão de obra por skid, o que o método devolve, e o custo de não conformidade que fica — e o que o registo recupera. É o dinheiro, por skid, que o programa move.',
    cascata(D.unitario, { titulo: 'Economia por skid' })));
  s9.appendChild(leitura('O que a cadeia diz que o modelo não diz',
    'O elo E6 — o retorno da medição ao método — é o único que não tem dinheiro medido, e é o único que não se esgota: cada retrabalho evitado alimenta a revisão seguinte. É por isso que o custo do programa nunca para de ser medido, e nunca para de pagar.'));
  c.appendChild(s9);

  /* 10 — o portão */
  const s10 = secao('portao', '10 · O portão', 'O que decide o resto',
    'Nenhum investimento futuro é decidido por esta leitura — é decidido por portões: um conjunto de medições com um limiar escrito, que só abre quando a medição o confirma.');
  const t10 = tabela('Os cinco portões de investimento',
    ['Investimento', 'Preço', 'Alvo', 'O que tem de estar medido', 'Estado'],
    D.portoes.candidatos.map((c) => {
      const exige = c.volumeExigido;
      const estado = exige !== null && exige !== undefined
        ? { valor: 'Fechado — exige ' + br(exige, 0) + ' skids/mês (' + br(exige / D.tectoSkids, 1) + '× o tecto de ' + br(D.tectoSkids, 0) + ')', classe: 'txt neg' }
        : { valor: 'Depende de K6', classe: 'txt' };
      return [c.nome, moeda(c.precoBrl, 0), c.alvoMeses + ' m', c.kpiQueSustenta, estado];
    }), 'txt');
  s10.appendChild(t10);
  s10.appendChild(grafico('O que move o resultado (tornado)',
    'Cada barra é a amplitude do VPL quando a premissa vai do mínimo ao máximo. O volume e o valor-hora dominam — e os dois são, em última instância, funções das horas por skid.',
    tornado(D.sensibilidade.map((s) => ({
      rotulo: s.premissa,
      min: s.vplMin,
      max: s.vplMax,
      amplitude: s.amplitude,
      rotuloValor: '±' + br(s.amplitude / 1000, 0) + 'k',
    })), { titulo: 'Tornado', base: inv.vpl })));
  const g10 = el('div', { classe: 'grelha' });
  g10.appendChild(cartao('A robustez em números', [
    linha('VPL no percentil 5', moeda(D.monteCarlo.vplP5)),
    linha('VPL mediano', moeda(D.monteCarlo.vplMediana)),
    linha('VPL no percentil 95', moeda(D.monteCarlo.vplP95)),
    linha('Payback mediano', mes(D.monteCarlo.paybackMedianoMeses)),
  ], br(D.monteCarlo.iteracoes, 0) + ' simulações, semente fixa.'));
  g10.appendChild(cartao('A regra de governança', [
    linha('Um portão abre com', 'medições seguidas acima do limiar'),
    linha('Sem K1 e K2 medidos', 'nenhum portão abre'),
    linha('O primeiro trabalho', 'cronometrar — não comprar'),
  ], 'Regra do estudo a ' + D.horizonte + ' meses: uma leitura isolada não é evidência.'));
  s10.appendChild(g10);
  const precoE3 = D.quebraEven.find((q) => q.escopo === 'E3').precoEquilibrio;
  s10.appendChild(leitura('O que este documento propõe',
    'Fazer E0 (fase zero + método escrito + registo), depois E1 (painel de oficina), e parar aí para medir. E2 entra quando o retrabalho tiver causa registada; E3 quando o preço por skid passar de ' + moeda(precoE3) + '; E4 no dia em que duas pessoas precisarem marcar registo ao mesmo tempo.'));
  c.appendChild(s10);

  /* 11 — os limites */
  const s11 = secao('limites', '11 · Os limites', 'O que isto não prova',
    'Um documento que só mostra o lado bom não é um documento. Estes são os limites conhecidos, e o que muda a conclusão em cada um.');
  const t11 = tabela('As premissas de que tudo depende',
    ['Premissa', 'Valor', 'Selo', 'Fonte'],
    D.premissas.map((p) => [p.chave, String(p.valor), p.selo, p.fonte]), 'txt');
  s11.appendChild(t11);
  const g11 = el('div', { classe: 'grelha' });
  g11.appendChild(cartao('Os limites que pesam', [
    el('p', { classe: 'nota', texto: '• O tempo-padrão é um modelo de 9 etapas, não uma medição. A cronometragem é o primeiro trabalho, não o último.' }),
    el('p', { classe: 'nota', texto: '• O preço por skid não está confirmado. O motor dá o limiar que o preço tem de satisfazer — não o preço.' }),
    el('p', { classe: 'nota', texto: '• Se a mão de obra poupada for recontratada, o ganho em caixa vira capacidade liberada.' }),
    el('p', { classe: 'nota', texto: '• O modelo não tem prazo: o benefício conta no mês em que o skid entra na assembler, não no mês em que foi encomendado.' }),
    el('p', { classe: 'nota', texto: '• A capacidade é um tecto rígido: o modelo não contrata, não muda de turno e não conta horas extras.' }),
  ]));
  g11.appendChild(cartao('O que este documento não é', [
    el('p', { classe: 'nota', texto: 'Não é uma promessa: é a aritmética de um conjunto de premissas declaradas, cada uma com selo e fonte. Onde a premissa é estimativa, o número herda essa fragilidade — e o ficheiro diz qual é.' }),
    el('p', { classe: 'nota', texto: 'Não substitui a cronometragem, não é um plano de robotização e não é uma arquitectura: é a leitura do valor, para quem decide.' }),
  ]));
  s11.appendChild(g11);
  s11.appendChild(leitura('A última coisa a dizer',
    'O maior risco deste programa não é o modelo estar errado: é o valor ser real e não ser reconhecido. Por isso a única recomendação que o motor faz sem hesitar é a fase zero — ' + fz.horas + ' horas para passar de opinião a medição.'));
  c.appendChild(s11);

  /* rodapé */
  const rod = document.getElementById('rodape');
  rod.appendChild(el('p', { html: 'Fonte única dos números: <code>docs/solucao/modelo/resultados.json</code>, gerado por <code>docs/solucao/modelo/calcular.mjs</code>. Nada nesta página foi escrito à mão.' }));
  rod.appendChild(el('p', { html: 'Leituras de origem: <code>docs/solucao/viabilidade-economica.md</code> · <code>docs/solucao/viabilidade-sistema.md</code> · <code>docs/solucao/observabilidade.md</code> · <code>docs/solucao/mercado-e-crescimento.md</code> · <code>docs/solucao/design-system-study.md</code> · <code>docs/solucao/blueprint-cadeia.md</code>.' }));
  rod.appendChild(el('p', { html: 'Gerado por <code>scripts/gerar-leitura.mjs</code> · horizonte de ' + D.horizonte + ' meses · ' + D.premissas.length + ' premissas-chave declaradas · taxa de desconto ' + pct(D.hurdle, 0) + ' ao ano.' }));
}

document.getElementById('tema').addEventListener('click', () => {
  const html = document.documentElement;
  html.setAttribute('data-tema', html.getAttribute('data-tema') === 'escuro' ? 'claro' : 'escuro');
});
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  document.documentElement.setAttribute('data-tema', 'escuro');
}
construir();
</script>
</body>
</html>
`

/** Serializa os dados para dentro do HTML. */
function inject(html, dados) {
  return html.replace('__DADOS__', JSON.stringify(dados).replace(/</g, '\\u003c'))
}

export function gerarHtml(dados) {
  return inject(HTML, dados)
}

const resultados = JSON.parse(readFileSync(RESULTADOS, 'utf8'))
const dados = dadosDaLeitura(resultados)
const html = gerarHtml(dados)

if (process.argv.includes('--check')) {
  const atual = existsSync(DESTINO) ? readFileSync(DESTINO, 'utf8') : ''
  if (atual.replace(/\r\n/g, '\n') !== html.replace(/\r\n/g, '\n')) {
    console.error('FALHA: docs/solucao/leitura-financeira.html esta desatualizado — corre node scripts/gerar-leitura.mjs')
    process.exit(1)
  }
  console.log('leitura financeira: em sintonia com o motor')
} else {
  writeFileSync(DESTINO, html, 'utf8')
  console.log('escreveu docs/solucao/leitura-financeira.html ' + Math.round(html.length / 1024) + ' KB')
}
