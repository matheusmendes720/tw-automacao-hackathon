#!/usr/bin/env node
/**
 * validar-contraste.mjs — o portão de contraste do protótipo mobile de suprimentos.
 *
 * O protótipo é escuro e o texto é a informação: uma nota que não se lê é uma
 * fonte que não chega ao cliente. Este portão confere mecanicamente que a
 * escala de texto do CSS continua legível:
 *
 *   1. cada nível da escala (primário, secundário, nota) e cada cor de texto
 *      de estado lêem acima de 4,5:1 sobre a superfície escura mais clara do
 *      protótipo (--sup-3);
 *   2. o texto escuro dos botões de acção lê acima de 4,5:1 sobre o gradiente
 *      claro do botão;
 *   3. o texto escuro que assenta em papel claro (a caixa da figura quando a
 *      imagem não carrega, o carrossel) lê acima de 4,5:1 sobre esse papel;
 *   4. nenhuma regra usa uma cor saturada (--laranja, --perigo, --ok, --aviso,
 *      --info) como cor de texto: essas são cores de superfície e de marca; para
 *      texto existem as variantes -texto, mais claras.
 *
 * O portão confere a ESCALA (a origem de quase todas as falhas medidas no
 * protótipo), não cada par texto/fundo — esse par mede-se com um browser.
 *
 * Uso:
 *   node scripts/validar-contraste.mjs
 *   node scripts/validar-contraste.mjs --raiz <dir>
 *
 * Sai com 0 quando tudo fecha e 1 quando há pelo menos um problema.
 */

import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(aqui, '..');

/* O mínimo da WCAG 2.1 para texto normal (AA). */
const MINIMO = 4.5;

/* A superfície escura mais clara onde assenta texto no protótipo: --sup-3. */
const SUPERFICIE = 'sup-3';

/* Os níveis da escala de texto e as cores de texto dos estados. */
const TEXTOS = [
  ['marfim', 'texto primário'],
  ['marfim-2', 'texto secundário'],
  ['marfim-3', 'notas e legendas'],
  ['laranja-forte', 'laranja de texto'],
  ['ok-texto', 'estado feito'],
  ['laranja-texto', 'estado em curso'],
  ['perigo-texto', 'estado bloqueado'],
  ['aviso-texto', 'estado em espera'],
];

/* O texto escuro dos botões de acção sobre o gradiente claro do botão. */
const BOTOES = [
  ['g-laranja', '#14171a', 'botão laranja'],
  ['g-ok', '#10140f', 'marca de conferido'],
  ['g-perigo', '#14171a', 'botão de perigo'],
];

/* O texto escuro sobre a superfície clara — o inverso da escala. */
const CLAROS = [
  ['tinta', 'papel', 'texto escuro sobre papel claro'],
];

/* Cores saturadas: são de superfície e de marca, nunca de texto. */
const SATURADAS = ['laranja', 'perigo', 'ok', 'aviso', 'info'];

/* --------------------------------------------------------------- cor ---- */

/* oklch -> sRGB (a conversão de Oklab para a matriz sRGB). */
function oklchParaRgb(L, C, H) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return linear.map((v) => {
    const c = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(Math.max(v, 0), 1 / 2.4) - 0.055;
    return Math.max(0, Math.min(255, Math.round(c * 255)));
  });
}

function corHex(valor) {
  const m = valor.match(/^#([0-9a-f]{6})$/i);
  if (!m) return null;
  return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
}

function luminancia([r, g, b]) {
  const f = (v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function razao(a, b) {
  const la = luminancia(a);
  const lb = luminancia(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function arredonda(v) {
  return Math.round(v * 100) / 100;
}

/* -------------------------------------------------------------- tokens --- */

function lerTokens(css) {
  const i = css.indexOf(':root');
  if (i < 0) return null;
  const raiz = css.slice(i, css.indexOf('}', i));
  const tokens = {};
  for (const m of raiz.matchAll(/--([\w-]+):\s*([^;]+);/g)) tokens[m[1]] = m[2].trim();
  return tokens;
}

/* A cor de um token: cor sólida ou a paragem mais clara de um gradiente
   (é sobre a paragem mais clara que o texto escuro do botão assenta). */
function corDoToken(tokens, nome) {
  const valor = tokens[nome];
  if (valor === undefined) return null;
  const solida = valor.match(/^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/i);
  if (solida) return oklchParaRgb(+solida[1], +solida[2], +solida[3]);
  const hex = corHex(valor);
  if (hex) return hex;
  const paragens = [];
  for (const m of valor.matchAll(/oklch\(([^)]+)\)/gi)) {
    const p = m[1].trim().split(/[\s/]+/);
    paragens.push(oklchParaRgb(+p[0], +p[1], +p[2]));
  }
  if (!paragens.length) return null;
  return paragens.reduce((a, b) => (luminancia(b) > luminancia(a) ? b : a));
}

/* -------------------------------------------------------------- correr --- */

const args = process.argv.slice(2);
const iRaiz = args.indexOf('--raiz');
const raiz = iRaiz >= 0 ? resolve(args[iRaiz + 1]) : RAIZ;
const ficheiro = join(raiz, 'prototypes', 'suprimentos', 'app.css');

let css;
try {
  css = readFileSync(ficheiro, 'utf8');
} catch {
  console.error('FALHA: não encontrei ' + ficheiro);
  process.exit(1);
}

const tokens = lerTokens(css);
if (!tokens) {
  console.error('FALHA: o CSS não tem bloco :root com os tokens');
  process.exit(1);
}

const problemas = [];
const linhas = [];

/* 1 — a escala de texto sobre a superfície escura mais clara. */
const superficie = corDoToken(tokens, SUPERFICIE);
if (!superficie) {
  problemas.push('falta o token --' + SUPERFICIE + ', a superfície de referência');
} else {
  for (const [nome, papel] of TEXTOS) {
    const cor = corDoToken(tokens, nome);
    if (!cor) {
      problemas.push('falta o token de texto --' + nome + ' (' + papel + ')');
      linhas.push(['FALHA', nome + ' — ' + papel, 'token ausente']);
      continue;
    }
    const r = razao(cor, superficie);
    const ok = r >= MINIMO;
    if (!ok) problemas.push('--' + nome + ' (' + papel + ') lê ' + arredonda(r) + ':1 sobre --' + SUPERFICIE + ' (mínimo ' + MINIMO + ':1)');
    linhas.push([ok ? 'ok' : 'FALHA', '--' + nome + ' — ' + papel, arredonda(r) + ':1']);
  }
}

/* 2 — o texto escuro dos botões sobre o gradiente claro. */
for (const [nome, texto, papel] of BOTOES) {
  const fundo = corDoToken(tokens, nome);
  const frente = corHex(texto);
  if (!fundo || !frente) {
    problemas.push('falta o par de ' + papel + ' (' + nome + ' / ' + texto + ')');
    linhas.push(['FALHA', papel, 'token ausente']);
    continue;
  }
  const r = razao(frente, fundo);
  const ok = r >= MINIMO;
  if (!ok) problemas.push(papel + ': ' + texto + ' sobre --' + nome + ' lê ' + arredonda(r) + ':1 (mínimo ' + MINIMO + ':1)');
  linhas.push([ok ? 'ok' : 'FALHA', papel + ' (' + texto + ' sobre --' + nome + ')', arredonda(r) + ':1']);
}

/* 3 — o texto escuro sobre a superfície clara. */
for (const [nomeTexto, nomeFundo, papel] of CLAROS) {
  const fundo = corDoToken(tokens, nomeFundo);
  const frente = corDoToken(tokens, nomeTexto);
  if (!fundo || !frente) {
    problemas.push('falta o par de ' + papel + ' (' + nomeTexto + ' / ' + nomeFundo + ')');
    linhas.push(['FALHA', papel, 'token ausente']);
    continue;
  }
  const r = razao(frente, fundo);
  const ok = r >= MINIMO;
  if (!ok) problemas.push(papel + ': --' + nomeTexto + ' sobre --' + nomeFundo + ' lê ' + arredonda(r) + ':1 (mínimo ' + MINIMO + ':1)');
  linhas.push([ok ? 'ok' : 'FALHA', papel, arredonda(r) + ':1']);
}

/* 4 — nenhuma cor saturada como cor de texto. */
const usosSaturados = [];
for (const m of css.matchAll(/(?:^|[^-a-zA-Z])color:\s*var\(--([\w-]+)/g)) {
  if (SATURADAS.includes(m[1])) usosSaturados.push(m[1]);
}
if (usosSaturados.length) {
  problemas.push('cor saturada usada como texto: ' + [...new Set(usosSaturados)].map((c) => '--' + c).join(', ') + ' — use a variante -texto');
  linhas.push(['FALHA', 'cores saturadas como texto', [...new Set(usosSaturados)].map((c) => '--' + c).join(', ')]);
} else {
  linhas.push(['ok', 'cores saturadas nunca são cor de texto', '—']);
}

/* --------------------------------------------------------------- saida --- */

for (const [estado, oQue, medida] of linhas) {
  console.log('  ' + (estado === 'ok' ? 'OK  ' : 'FALHA') + '  ' + oQue.padEnd(42) + '  ' + medida);
}

if (problemas.length) {
  console.error('');
  for (const p of problemas) console.error('FALHA: ' + p);
  console.error('');
  console.error('CONTRASTE: ' + problemas.length + ' problema(s)');
  process.exit(1);
}

console.log('');
console.log('CONTRASTE: ' + linhas.length + ' verificações ok, 0 falhas');
process.exit(0);
