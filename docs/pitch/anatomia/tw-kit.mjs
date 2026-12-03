/**
 * tw-kit.mjs — camada comum das figuras Anatomy da TW.
 *
 * Empacota o kit Anatomy (https://github.com/wheresryan22/anatomy, MIT) e o
 * runtime de drill-down com varios niveis, para que cada figura seja so a sua
 * geometria. Regra de geometria que o audit impoe: nenhuma peca dentro de
 * outra em espaco de tela (o audit nao consegue ordenar o que se esconde).
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export function resolveKit() {
  const candidates = [
    process.env.ANATOMY_KIT,
    resolve(dirname(fileURLToPath(import.meta.url)), "../../../.minimax/skills/anatomy"),
    join(homedir(), ".minimax", "skills", "anatomy"),
    join(homedir(), ".claude", "skills", "anatomy"),
    join(homedir(), ".agents", "skills", "anatomy"),
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (existsSync(join(candidate, "kit", "iso-kit.mjs"))) return resolve(candidate);
  }
  throw new Error(
    "Kit Anatomy nao encontrado. Instale com: npx skills add wheresryan22/anatomy -g -a minimax-code, ou aponte ANATOMY_KIT.",
  );
}

export const KIT = resolveKit();
const kitUrl = (file) => pathToFileURL(join(KIT, "kit", file)).href;
export const k = await import(kitUrl("iso-kit.mjs"));
export const G = await import(kitUrl("lathe.mjs"));
export const A = await import(kitUrl("audit.mjs"));
const { kitScript } = await import(pathToFileURL(join(KIT, "scripts", "inline-kit.mjs")).href);
export { kitScript };

/* Os nomes de que a pagina precisa: o codigo da dobra e sourado para o
 * browser e usa estes nomes como globais. */
export const { frameOf, prismOf, solidOf, arcOf, arcPoints } = G;
export const { iso, pathOf, lineSvg, solidSvg } = k;

/**
 * O kit de revolucao (lathe) sourado para a pagina: e o que redesenha a
 * folha da porta a cada quadro da animacao. Vai dentro de uma funcao para
 * nao colidir com os nomes que o iso-kit ja traz.
 */
export function latheScript() {
  const fonte = readFileSync(join(KIT, "kit", "lathe.mjs"), "utf8")
    .replace(/^import .*$/m, "")
    .replace(/^export /gm, "");
  return "const LATHE = (() => {\n" + fonte + "\nreturn { frameOf, prismOf, solidOf, arcOf, arcPoints };\n})();\n"
    + "const { frameOf, prismOf, solidOf, arcOf, arcPoints } = LATHE;";
}

/**
 * O codigo da dobra, sourado do mesmo modulo que o gerador usa: assim o
 * desenho estatico e o desenho animado saem da mesma funcao e nao podem
 * discordar.
 */
export function dobraScript() {
  const ficheiro = join(dirname(fileURLToPath(import.meta.url)), "dobra.mjs");
  return readFileSync(ficheiro, "utf8")
    .replace(/^import .*$/m, "")
    .replace(/^export /gm, "");
}

/**
 * Um solido do kit. As esferas (os sinos de alarme) nao tem face de cima: o
 * kit deixa o caminho vazio, e um caminho vazio nao e um desenho.
 */
export const S = (paths, style) => k.solidSvg(paths, style).replace(/<path class="iso-top" d=""\/>/g, "");
export const SS = (list, style) => list.map((paths) => k.solidSvg(paths, style)).join("");
export const Ln = (d, style) => k.lineSvg(Array.isArray(d) ? d.join("") : d, style);
export const Dots = (points, style) => k.dotsSvg(points, style);

/* --------------------------------------------------- a paleta dos materiais */

/**
 * As cores base dos materiais: a mesma paleta da cena 3D
 * (docs/pitch/composicao-servicos-3d.html), para as duas figuras 3D do pitch
 * falarem a mesma lingua visual.
 */
export const MATERIAIS = {
  metal: { base: "#4a5563", nome: "Metal" },
  inox: { base: "#aeb9c6", nome: "Inox" },
  azul: { base: "#6fb3d2", nome: "Azul" },
  cinza: { base: "#a8b2c1", nome: "Cinza" },
  vermelho: { base: "#c65f5f", nome: "Vermelho" },
  laranja: { base: "#dd8a3c", nome: "Laranja" },
  dourado: { base: "#e0a458", nome: "Dourado" },
  bronze: { base: "#b0834f", nome: "Bronze" },
  verde: { base: "#8a9b6a", nome: "Verde" },
  branco: { base: "#d8dde2", nome: "Branco" },
  preto: { base: "#2f353d", nome: "Preto" },
  borracha: { base: "#39414a", nome: "Borracha" },
};

/**
 * A rampa de cada material, por tema: quanto se mistura a cor base com o preto
 * (as faces que nao apanham luz) e com o branco (as faces que apanham).
 *
 * O kit Anatomy vem com rampas quase iguais entre si (#dcdcd9 a #f4f4f1 no
 * tema claro, #0f0f0f a #181818 no escuro): as faces da mesma peca nao se
 * distinguem e a peca fica sem volume. Aqui a rampa e calculada a partir da
 * cor base, para a peca ter volume a olho e as pecas vizinhas se separarem.
 */
const RAMPA = {
  dark: {
    s0: ["#000000", 0.58], s1: ["#000000", 0.4], s2: ["#000000", 0.22],
    s3: ["#ffffff", 0.08], topo: ["#ffffff", 0.26], corpo: ["#000000", 0.26],
    linhaFraca: ["#000000", 0.34], linha: ["#000000", 0.5], linhaMedia: ["#000000", 0.66],
    contorno: ["#ffffff", 0.62], ponto: ["#ffffff", 0.62], texto: ["#ffffff", 0.74],
  },
  light: {
    s0: ["#000000", 0.5], s1: ["#000000", 0.32], s2: ["#000000", 0.14],
    s3: ["#ffffff", 0.18], topo: ["#ffffff", 0.4], corpo: ["#000000", 0.18],
    linhaFraca: ["#000000", 0.24], linha: ["#000000", 0.38], linhaMedia: ["#000000", 0.52],
    contorno: ["#000000", 0.62], ponto: ["#000000", 0.55], texto: ["#000000", 0.74],
  },
};

/** Os tres canais de uma cor hexadecimal. */
const canais = (cor) => [1, 3, 5].map((i) => parseInt(cor.slice(i, i + 2), 16));

/** Uma cor hexadecimal a partir de tres canais. */
const hexadecimal = (valores) =>
  "#" + valores.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");

/** Mistura a cor base com a cor alvo, na proporcao t (0 = base, 1 = alvo). */
const misturar = (base, alvo, t) => {
  const a = canais(base);
  const b = canais(alvo);
  return hexadecimal(a.map((valor, i) => valor + (b[i] - valor) * t));
};

/** As cores de um material no tema dado, com os nomes que o CSS usa. */
function coresDoMaterial(nome, tema) {
  const base = MATERIAIS[nome].base;
  const saida = {};
  for (const [chave, [alvo, t]] of Object.entries(RAMPA[tema])) saida[chave] = misturar(base, alvo, t);
  return saida;
}

/** As variaveis de cor de cada material, por tema. */
function variaveisDosMateriais() {
  const linhas = [];
  for (const tema of ["dark", "light"]) {
    for (const nome of Object.keys(MATERIAIS)) {
      const cores = coresDoMaterial(nome, tema);
      const declaracoes = Object.entries(cores).map(([chave, cor]) => "--m-" + chave + ":" + cor).join(";");
      linhas.push('.iso[data-theme="' + tema + '"] [data-material="' + nome + '"]{' + declaracoes + "}");
    }
  }
  return linhas.join("\n");
}

/**
 * As regras que aplicam a rampa ao desenho. A especificidade sobe de proposito:
 * a figura e o CSS do kit partilham os mesmos nomes de classe, e o seletor do
 * material tem de ganhar ao do kit, que vem antes no documento.
 */
const REGRAS_MATERIAL = `
.iso-figure [data-material] .iso-solid>.iso-fill{fill:var(--m-corpo)}
.iso-figure [data-material] .iso-solid>.iso-shade[data-shade="0"]{fill:var(--m-s0)}
.iso-figure [data-material] .iso-solid>.iso-shade[data-shade="1"]{fill:var(--m-s1)}
.iso-figure [data-material] .iso-solid>.iso-shade[data-shade="2"]{fill:var(--m-s2)}
.iso-figure [data-material] .iso-solid>.iso-shade[data-shade="3"]{fill:var(--m-s3)}
.iso-figure [data-material] .iso-solid>.iso-top{fill:var(--m-topo)}
.iso-figure [data-material] .iso-solid>.iso-line.iso-edge{stroke:var(--m-contorno)}
.iso-figure [data-material] .iso-solid>.iso-line.iso-crease,.iso-figure [data-material] .iso-solid>.iso-line.iso-bevel{stroke:var(--m-linha)}
.iso-figure [data-material] .iso-line[data-tone="lo"]{stroke:var(--m-linha)}
.iso-figure [data-material] .iso-line[data-tone="faint"]{stroke:var(--m-linhaFraca)}
.iso-figure [data-material] .iso-line[data-tone="mid"]{stroke:var(--m-linhaMedia)}
.iso-figure [data-material] .iso-line[data-tone="hi"]{stroke:var(--m-contorno)}
.iso-figure [data-material] .iso-line[data-tone="lit"]{stroke:var(--m-contorno)}
.iso-figure [data-material] .iso-line[data-tone="flat"]{stroke:var(--m-linha)}
.iso-figure [data-material] .iso-dots circle{fill:var(--m-ponto)}
.iso-figure [data-material] .iso-face-text{fill:var(--m-texto)}
.iso-figure [data-material] .iso-solid[data-seamless]>.iso-shade[data-shade="0"]{stroke:var(--m-s0)}
.iso-figure [data-material] .iso-solid[data-seamless]>.iso-shade[data-shade="1"]{stroke:var(--m-s1)}
.iso-figure [data-material] .iso-solid[data-seamless]>.iso-shade[data-shade="2"]{stroke:var(--m-s2)}
.iso-figure [data-material] .iso-solid[data-seamless]>.iso-shade[data-shade="3"]{stroke:var(--m-s3)}
.iso-figure [data-material] .iso-solid[data-seamless]>.iso-top{stroke:var(--m-topo)}
.iso-figure [data-material] .iso-solid[data-seamless][data-lit]>.iso-top{stroke:var(--m-topo)}
.iso-figure [data-material] .iso-solid[data-seamless][data-lit]>.iso-shade{stroke:var(--m-s3)}
`;

/**
 * Construtor de cena: guarda as pecas, os niveis de movimento e o audit.
 *
 * `levels` e um array de { id, name, say, groups } onde cada grupo diz que
 * pecas se mexem nesse nivel e para onde.
 */
export function scene({ width, height, P, pieces, levels, orders = [], materials = {}, materialPadrao = "metal" }) {
  const R = A.recorder(P, { order: orders, spring: { stagger: 0.05, stiffness: 70, damping: 15, substeps: 4 } });
  const items = [];

  /**
   * Regista uma peca: desenho, forma verdadeira, grupo a que pertence e o
   * material (a cor). O material resolve-se por nome de peca, depois por
   * grupo; `null` deixa a peca com a cor neutra do kit.
   */
  function put(piece, name, svg, shape, { group = null, bias = 0, m1 = [0, 0, 0], m2 = [0, 0, 0], m3 = [0, 0, 0], material, dobra = null } = {}) {
    const escolhido = material !== undefined ? material : (Object.hasOwn(materials, name) ? materials[name] : (Object.hasOwn(materials, piece) ? materials[piece] : materialPadrao));
    if (escolhido !== null && !Object.hasOwn(MATERIAIS, escolhido)) {
      throw new Error("Material desconhecido: " + escolhido + " (peca " + name + ")");
    }
    const item = R.put({ piece, name, svg, shapes: shape ? [shape] : [], move: [0, 0, 0], bias });
    item.group = group;
    item.material = escolhido;
    item.m1 = m1.slice();
    item.m2 = m2.slice();
    item.m3 = m3.slice();
    /* A dobra: a peca que roda em torno de um eixo. A camada 3D precisa de
     * saber onde esta a dobradica, ate que angulo abre e qual e a forma
     * fechada - o desenho e a cena 3D tem de partir da mesma geometria. */
    item.dobra = dobra;
    items.push(item);
    return item;
  }

  /** Calcula o vector profundo (a soma dos tres niveis). */
  function resolveMoves() {
    for (const item of items) {
      item.deep = [item.m1[0] + item.m2[0] + item.m3[0], item.m1[1] + item.m2[1] + item.m3[1], item.m1[2] + item.m2[2] + item.m3[2]];
      item.move = item.deep.slice();
    }
  }

  /** Ordena pelo pintor resolvido e emite os grupos do SVG. */
  function groups({ states } = {}) {
    A.settle(R, P, states ? { states } : {});
    const ordered = items.slice().sort((a, b) => a.key - b.key);
    const vec = (v) => v.map((value) => value.toFixed(1)).join(",");
    return ordered.map((item, index) => {
      const extra = [item.m2, item.m3]
        .map((move) => (move.some((value) => value !== 0) ? ` data-m${move === item.m2 ? "2" : "3"}="${vec(move)}"` : ""))
        .join("");
      return `<g class="it" data-piece="${item.piece}" data-name="${item.name}"${item.material ? ` data-material="${item.material}"` : ""} data-k="${item.key.toFixed(2)}" data-m1="${vec(item.m1)}"${extra} data-i="${index}">${item.svg}</g>`;
    });
  }

  function audit(options = {}) {
    return A.auditOrExit(R, P, options);
  }

  return { R, items, put, groups, audit, resolveMoves };
}

/**
 * Caixas de camera por nivel, a partir de pontos do mundo.
 *
 * A proportion da caixa e sempre a da figura: o SVG do kit tem a altura
 * automatica, portanto um viewBox com outra proporcao faria a carta mudar de
 * altura a cada nivel. A camera afasta-se, a carta nao.
 */
export function cameras(width, height, at, specs) {
  const aspect = width / height;
  return specs.map((spec) => {
    if (!spec) return [0, 0, width, height];
    const screen = spec.points.map((point) => at(point));
    const xs = screen.map(([x]) => x);
    const ys = screen.map(([, y]) => y);
    const x0 = Math.min(...xs);
    const x1 = Math.max(...xs);
    const y0 = Math.min(...ys);
    const y1 = Math.max(...ys);
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    let w = Math.max((x1 - x0) * spec.zoom, 140);
    let h = Math.max((y1 - y0) * spec.zoom, 100);
    if (w / h < aspect) w = h * aspect;
    else h = w / aspect;
    return [cx - w / 2, cy - h / 2, w, h];
  });
}


/* ------------------------------------------------- camera que segue as pecas */

const vAdd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const vMul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];

/** Cantos de uma caixa do referencial F, com o extentido em s e o extentido em u/v. */
function frameCorners(F, s0, s1, u0, u1, v0, v1) {
  const out = [];
  for (const s of [s0, s1]) {
    for (const u of [u0, u1]) {
      for (const v of [v0, v1]) {
        out.push(vAdd(F.o, vAdd(vMul(F.a, s), vAdd(vMul(F.u, u), vMul(F.v, v)))));
      }
    }
  }
  return out;
}

/** Pontos do mundo que descrevem a forma registada de uma peca. */
function shapePoints(shape) {
  if (!shape) return [];
  if (shape.kind === "box") {
    const out = [];
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          out.push(
            vAdd(
              shape.o,
              vAdd(
                vMul(shape.axes[0], sx * shape.half[0]),
                vAdd(vMul(shape.axes[1], sy * shape.half[1]), vMul(shape.axes[2], sz * shape.half[2])),
              ),
            ),
          );
        }
      }
    }
    return out;
  }
  if (shape.kind === "ball") {
    const r = shape.r;
    return [
      [shape.o[0] - r, shape.o[1] - r, shape.o[2] - r],
      [shape.o[0] + r, shape.o[1] + r, shape.o[2] + r],
    ];
  }
  if (shape.kind === "body") {
    const s = shape.poly.map((p) => p[0]);
    const r = Math.max(...shape.poly.map((p) => p[1]));
    return frameCorners(shape.F, Math.min(...s), Math.max(...s), -r, r, -r, r);
  }
  if (shape.kind === "prism") {
    const xs = shape.poly.map((p) => p[0]);
    const ys = shape.poly.map((p) => p[1]);
    return frameCorners(shape.F, shape.s0, shape.s1, Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys));
  }
  return [];
}

/** Soma dos movimentos ate um nivel dado (1, 2 ou 3). */
function moveUpTo(item, level) {
  const move = [0, 0, 0];
  if (level >= 1) for (let i = 0; i < 3; i += 1) move[i] += item.m1[i];
  if (level >= 2) for (let i = 0; i < 3; i += 1) move[i] += item.m2[i];
  if (level >= 3) for (let i = 0; i < 3; i += 1) move[i] += item.m3[i];
  return move;
}

/**
 * Camera que acompanha as pecas: enquadra o que o nivel abre, nas posicoes
 * em que as pecas ficam nesse nivel. Uma camera com pontos fixos erra sempre
 * que uma peca se mexe — a figura fecha no sitio errado.
 *
 * `levels` e um array de { focus }, onde focus lista pecas (por nome de grupo
 * ou por nome de peca) ou e null para a vista inteira.
 */
/**
 * Extensao projectada de um conjunto de pecas, nas posicoes do nivel dado.
 * `wanted` nulo = todas as pecas.
 */
function boundsAt(items, at, wanted, level) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const item of items) {
    if (wanted && !wanted.has(item.piece) && !wanted.has(item.name)) continue;
    const move = moveUpTo(item, level);
    for (const shape of item.shapes) {
      for (const point of shapePoints(shape)) {
        const [sx, sy] = at(vAdd(point, move));
        if (sx < x0) x0 = sx;
        if (sx > x1) x1 = sx;
        if (sy < y0) y0 = sy;
        if (sy > y1) y1 = sy;
      }
    }
  }
  return Number.isFinite(x0) ? { x0, y0, x1, y1 } : null;
}

/**
 * Camera que acompanha as pecas: enquadra o que o nivel abre, nas posicoes
 * em que as pecas ficam nesse nivel. Uma camera com pontos fixos erra sempre
 * que uma peca se mexe — a figura fecha no sitio errado.
 *
 * `levels` e um array de { focus }, onde focus lista pecas (por nome de grupo
 * ou por nome de peca) ou e null para a vista inteira.
 *
 * O enquadramento e relativo ao que se abre, nao a um valor fixo: `zoom` e o
 * numero de vezes que o foco e ampliado (2,4 = o foco ocupa 40% da carta).
 * Com um piso fixo em unidades do mundo, uma peca pequena — a vedacao de 12 mm
 * dentro de uma maquina de 2,4 m — abria a figura tao perto que deixava de se
 * ler, e a propria maquina tomava conta do ecra.
 */
export function camerasFor(items, width, height, at, levels, { margin = 0.12, zoom = 1.06, maxFrac = 2.5 } = {}) {
  const aspect = width / height;
  const whole = boundsAt(items, at, null, 0);
  const figW = whole ? whole.x1 - whole.x0 : width;
  return levels.map((level, index) => {
    const focus = level && level.focus;
    if (!focus || focus.length === 0) return [0, 0, width, height];
    const b = boundsAt(items, at, new Set(focus), index);
    if (!b) return [0, 0, width, height];
    const pad = Math.max(b.x1 - b.x0, b.y1 - b.y0) * margin;
    const x0 = b.x0 - pad;
    const x1 = b.x1 + pad;
    const y0 = b.y0 - pad;
    const y1 = b.y1 + pad;
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    // A menor caixa, com a proporcao da figura, que contem o que o nivel abre.
    const fitW = Math.max(x1 - x0, (y1 - y0) * aspect);
    // `zoom` afasta a camera: 1 e o enquadramento exacto do que se abre.
    const k = (level && level.zoom) || zoom;
    let w = fitW * k;
    let h = w / aspect;
    // Tecto: a camera nao foge para fora da maquina — mas nunca ao ponto de
    // cortar o que o nivel abriu.
    const cap = figW * maxFrac;
    if (w > cap && fitW <= cap) {
      w = cap;
      h = w / aspect;
    }
    return [cx - w / 2, cy - h / 2, w, h];
  });
}

/**
 * Runtime: L0 montado, L1 conjuntos, L2 abertura, L3 peca de desgaste.
 * A camara segue o nivel; cada peca soma os movimentos dos niveis que a affectam.
 */
export function liveScript(data) {
  return `
const D = ${JSON.stringify(data)};
const P = ${JSON.stringify(data.P)};
const root = document.querySelector(".${data.root}");
const stage = root.querySelector(".${data.stageClass}");
const svg = stage.querySelector("svg");
const readout = root.querySelector("[data-readout]");
const live = root.querySelector("[data-live]");
const buttons = [...root.querySelectorAll(".${data.buttonClass}")];
const still = matchMedia("(prefers-reduced-motion: reduce)");

const nodes = [...svg.querySelectorAll(".it")].map((el) => ({
  el,
  piece: el.dataset.piece,
  m1: el.dataset.m1.split(",").map(Number),
  m2: el.dataset.m2 ? el.dataset.m2.split(",").map(Number) : null,
  m3: el.dataset.m3 ? el.dataset.m3.split(",").map(Number) : null,
}));

/* As dobras: pecas que mudam de forma porque rodam. Cada dobra tem a sua
 * mola (0 = fechada, 1 = aberta) e as suas pecas a redesenhar a cada
 * quadro — a folha e a manopla que viaja com ela. */
const dobras = D.dobras ?? [];
const dobrado = dobras.map((dobra) => ({
  x: 0,
  v: 0,
  target: 0,
  angulo: null,
  pecas: dobra.pecas.map((pedaco) => ({
    tipo: pedaco.tipo,
    el: svg.querySelector('[data-name="' + pedaco.id + '"]'),
  })),
}));

function redesenharDobras() {
  for (let index = 0; index < dobras.length; index += 1) {
    const dobra = dobras[index];
    const estado = dobrado[index];
    const angulo = dobra.fechado + estado.x * (dobra.aberto - dobra.fechado);
    if (angulo === estado.angulo) continue;
    estado.angulo = angulo;
    for (const pedaco of estado.pecas) {
      if (!pedaco.el) continue;
      pedaco.el.innerHTML = peca(dobra.cfg, pedaco.tipo, angulo);
      /* A folha que fecha tapa o rack: por isso vai para o fim do grupo,
       * a ser desenhada por cima. Na posicao aberta e a mesma ordem que o
       * audit validou — a folha nao sobrepoe nada ai. */
      pedaco.el.parentNode.appendChild(pedaco.el);
    }
  }
}

const levels = [0, 0, 0];
const targets = [0, 0, 0];
const rates = [0, 0, 0];
let level = 0;
let cam = 0;
let camRate = 0;
let frame = 0;
let last = 0;
let visible = false;

const add = (a, b) => (b ? [a[0] + b[0], a[1] + b[1], a[2] + b[2]] : a);

function describe() {
  const text = D.levels[level].say;
  if (readout.textContent !== text) readout.textContent = text;
  if (live.textContent !== text) live.textContent = text;
  stage.setAttribute("aria-valuenow", String(level));
  stage.setAttribute("aria-valuetext", text);
}

function setLevel(next) {
  next = Math.max(0, Math.min(D.levels.length - 1, next));
  if (next === level) return;
  level = next;
  for (let index = 0; index < 3; index += 1) targets[index] = level > index ? 1 : 0;
  /* A porta dobra com a camada: fechada enquanto o quadro esta como se
   * entrega, aberta a partir do momento em que o rack se ve. */
  for (let index = 0; index < dobras.length; index += 1) {
    dobrado[index].target = level >= (dobras[index].nivel ?? 1) ? 1 : 0;
  }
  buttons.forEach((button) => {
    const on = D.levels[level].pieces.includes(button.dataset.part);
    button.toggleAttribute("data-on", on);
  });
  describe();
  run();
}

function draw() {
  redesenharDobras();
  for (const node of nodes) {
    const v = add(add(node.m1.map((value) => value * levels[0]), node.m2 ? node.m2.map((value) => value * levels[1]) : null), node.m3 ? node.m3.map((value) => value * levels[2]) : null);
    node.el.setAttribute("transform", translateAlong(P, v));
  }
  const low = Math.floor(cam);
  const from = D.cameras[low];
  const to = D.cameras[Math.min(D.cameras.length - 1, low + 1)];
  const t = cam - low;
  svg.setAttribute("viewBox", from.map((value, index) => value + (to[index] - value) * t).map((value) => value.toFixed(1)).join(" "));
}

function step(value, rate, goal, dt) {
  if (still.matches) return [goal, 0];
  let x = value;
  let v = rate;
  for (let sub = 0; sub < 4; sub += 1) {
    v += ((goal - x) * 70 - v * 15) * (dt / 4);
    x += v * (dt / 4);
  }
  if (Math.abs(goal - x) < 0.001 && Math.abs(v) < 0.001) return [goal, 0];
  return [x, v];
}

function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
  last = now;
  let moving = false;
  for (let index = 0; index < 3; index += 1) {
    const [value, rate] = step(levels[index], rates[index], targets[index], dt);
    levels[index] = value;
    rates[index] = rate;
    if (value !== targets[index]) moving = true;
  }
  [cam, camRate] = step(cam, camRate, level, dt);
  if (cam !== level) moving = true;
  for (const estado of dobrado) {
    const [valor, taxa] = step(estado.x, estado.v, estado.target, dt);
    estado.x = valor;
    estado.v = taxa;
    if (valor !== estado.target) moving = true;
  }
  draw();
  frame = visible && moving ? requestAnimationFrame(tick) : 0;
}

const run = () => {
  if (!frame && visible) {
    last = 0;
    frame = requestAnimationFrame(tick);
  }
};

new IntersectionObserver((entries) => {
  visible = entries[entries.length - 1].isIntersecting;
  if (visible) run();
}, { rootMargin: "120px 0px" }).observe(stage);

stage.addEventListener("pointerenter", () => setLevel(Math.max(1, level)));
stage.addEventListener("pointerleave", () => {
  if (level === 1) setLevel(0);
});
stage.addEventListener("click", (event) => {
  const part = event.target.closest("[data-piece]");
  const id = part ? part.dataset.piece : null;
  const step2 = D.click[id] ?? D.click.default;
  setLevel(step2 === "next" ? level + 1 : step2 === "toggle" ? (level >= 2 ? 0 : 2) : level);
});
stage.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowUp") setLevel(level + 1);
  else if (event.key === "ArrowLeft" || event.key === "ArrowDown") setLevel(level - 1);
  else if (event.key === "Escape") setLevel(0);
  else return;
  event.preventDefault();
});
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const step2 = D.click[button.dataset.part] ?? D.click.default;
    setLevel(step2 === "next" ? level + 1 : step2 === "toggle" ? (level >= 2 ? 0 : 2) : level);
  });
});
describe();
draw();
`;
}

/* ------------------------------------------------------------- as cotas */

/*
 * As cotas em coordenadas do mundo. O desenho 2D e o 3D tem de medir a
 * mesma coisa: cada cota regista aqui os seus pontos, e a camada three.js
 * (docs/pitch/anatomia3d/) le-os para as desenhar no espaco.
 */
let COTAS_MUNDO = [];

export function cotasMundo() {
  return COTAS_MUNDO;
}

export function limparCotas() {
  COTAS_MUNDO = [];
}


/**
 * Uma cota no plano de topo: a linha de cota, as duas marcas e o valor.
 *
 * A cota e anotacao, nao peca: por isso fica fora do registo de pecas e o
 * audit nao a ve. O valor e o numero de catalogo (cotas.mjs), nunca um
 * palpite do desenho.
 */
export function cotaTopo(a, b, z, P, texto, { size = 5.4, tone = "hi", tick = 2.2, away = 0, anchor = "middle", along = "x", fonte = null } = {}) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const seta = (p, sinal) => [p[0] + ux * tick + px * tick * sinal, p[1] + uy * tick + py * tick * sinal];
  const linha = k.pathOf([
    [a[0], a[1], z],
    [seta(a, 1)[0], seta(a, 1)[1], z],
    [seta(a, -1)[0], seta(a, -1)[1], z],
    [a[0], a[1], z],
    [b[0], b[1], z],
    [seta(b, -1)[0], seta(b, -1)[1], z],
    [seta(b, 1)[0], seta(b, 1)[1], z],
    [b[0], b[1], z],
    [a[0], a[1], z],
  ].map((ponto) => k.iso(ponto, P)), true);
  const meio = [(a[0] + b[0]) / 2 + px * away, (a[1] + b[1]) / 2 + py * away];
  COTAS_MUNDO.push({ tipo: "topo", a, b, z, texto, size, tick, away, anchor, along, fonte });
  return Ln(linha, { tone }) + k.faceTextSvg(k.topMatrix(meio, z, P, along), texto, { size, tone, anchor });
}

/**
 * Uma cota de altura: a linha vertical, as duas marcas e o valor ao lado.
 * A face do texto e a do lado pedido (a cota vive na face visivel).
 */
export function cotaAltura(at, z0, z1, P, texto, { size = 5.4, tone = "hi", tick = 2.2, away = 0, fonte = null } = {}) {
  const seta = (z, sinal) => [at[0] + tick * sinal, at[1], z + (z === z0 ? tick : -tick)];
  const linha = k.pathOf([
    [at[0], at[1], z0],
    [seta(z0, 1)[0], seta(z0, 1)[1], seta(z0, 1)[2]],
    [seta(z0, -1)[0], seta(z0, -1)[1], seta(z0, -1)[2]],
    [at[0], at[1], z0],
    [at[0], at[1], z1],
    [seta(z1, -1)[0], seta(z1, -1)[1], seta(z1, -1)[2]],
    [seta(z1, 1)[0], seta(z1, 1)[1], seta(z1, 1)[2]],
    [at[0], at[1], z1],
    [at[0], at[1], z0],
  ].map((ponto) => k.iso(ponto, P)), true);
  const textoSvg = k.faceTextSvg(k.topMatrix([at[0] + away, at[1]], z1, P, "x"), texto, { size, tone, anchor: "start" });
  COTAS_MUNDO.push({ tipo: "altura", at, z0, z1, texto, size, tick, away, fonte });
  return Ln(linha, { tone }) + textoSvg;
}

/** Folha de estilo das figuras TW (ficha do atelier: papel, grafite, vermelho do skid). */
export const CSS = `
.tw-stage{cursor:crosshair}
.tw-controls{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.6rem .2rem 0;font-size:.78rem;color:var(--anatomy-muted)}
.tw-parts{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:.7rem}
.tw-part{display:inline-flex;align-items:center;gap:.45rem;background:transparent;border:1px solid var(--anatomy-faint);color:var(--anatomy-text);border-radius:999px;padding:.25rem .7rem;font:inherit;font-size:.75rem;cursor:pointer}
.tw-part:hover{border-color:var(--anatomy-mid);color:var(--anatomy-strong)}
.tw-part[data-on]{border-color:var(--anatomy-lit);color:var(--anatomy-strong)}
.tw-num{font-family:var(--anatomy-mono);font-size:.68rem;color:var(--anatomy-muted)}
${variaveisDosMateriais()}
${REGRAS_MATERIAL}`;

/** Monta a pagina completa (ficha, legenda, legenda de pecas, runtime). */
export function page({ title, theme, svg, pieces, levels, cameras, caption, fig = "Fig 1", hint = "Passa o rato para separar", root = "tw", width = 1060, P, dobras = [] }) {
  const buttons = Object.entries(pieces)
    .map(([id, piece], index) => `<button type="button" class="tw-part" data-part="${id}"><span class="tw-num">${String(index + 1).padStart(2, "0")}</span>${piece.name}</button>`)
    .join("");
  const body = `<figure class="iso-figure ${root}">
  <div class="iso-plate">
    <div class="iso-plate-corners" aria-hidden="true">
      <span class="iso-plate-corner" data-corner="fig">${fig}</span>
      <span class="iso-plate-corner" data-corner="title">${title}</span>
      <span class="iso-plate-corner" data-corner="hint">${hint}</span>
      <span class="iso-plate-corner" data-corner="readout" data-readout>${levels[0].say}</span>
    </div>
    <div class="tw-stage" tabindex="0" role="slider" aria-label="${title}. Passa o rato ou usa as setas para separar; clica para abrir a proxima camada; Escape fecha tudo." aria-valuemin="0" aria-valuemax="${levels.length - 1}" aria-valuenow="0" aria-valuetext="${levels[0].say}">${svg}</div>
    <div class="tw-controls"><span class="tw-hint">Rato: separa · clica: abre a camada · Esc: fecha</span><span class="tw-live" aria-live="polite" data-live>${levels[0].say}</span></div>
  </div>
  <figcaption class="iso-legend"><span class="tw-parts">${buttons}</span><span class="iso-caption">${caption}</span></figcaption>
</figure>`;
  const data = {
    P,
    levels: levels.map((level) => ({ say: level.say, pieces: level.pieces ?? [] })),
    cameras,
    click: { default: "next", ...(levels.click ?? {}) },
    dobras,
  };
  /* O codigo da dobra so entra na pagina quando ha dobras: a figura sem
   * porta dobrada nao paga os 50 KB do kit de revolucao. */
  const scripts = kitScript() + (dobras.length ? latheScript() + dobraScript() : "")
    + liveScript({ ...data, root, stageClass: "tw-stage", buttonClass: "tw-part" });
  return k.pageHtml({ title, theme, body: `<style>${CSS}</style>${body}`, script: scripts, width });
}

/* ------------------------------------------------- a saida WebGL (--cena) */

export const MM_POR_UNIDADE = 10;   /* a figura e desenhada em unidades de 10 mm */

/**
 * A forma registada de uma peca, em milimetros. Corpo de revolucao (frame +
 * perfil), caixa, prisma (frame + poligono extrudido no eixo) e bola; o que
 * nao tem volume registado (tubos, linhas) fica fora do manifesto.
 */
export function formaEmMilimetros(shape) {
  if (!shape) return null;
  if (shape.kind === "body") {
    return {
      tipo: "revolucao",
      origem: shape.F.o.map((v) => v * MM_POR_UNIDADE),
      eixo: shape.F.a,
      u: shape.F.u,
      v: shape.F.v,
      perfil: shape.poly.map(([s, r]) => [s * MM_POR_UNIDADE, r * MM_POR_UNIDADE]),
    };
  }
  if (shape.kind === "box") {
    return {
      tipo: "caixa",
      centro: shape.o.map((v) => v * MM_POR_UNIDADE),
      eixos: shape.axes,
      metade: shape.half.map((v) => v * MM_POR_UNIDADE),
    };
  }
  if (shape.kind === "prism") {
    return {
      tipo: "prisma",
      origem: shape.F.o.map((v) => v * MM_POR_UNIDADE),
      eixo: shape.F.a,
      u: shape.F.u,
      v: shape.F.v,
      poligono: shape.poly.map(([x, y]) => [x * MM_POR_UNIDADE, y * MM_POR_UNIDADE]),
      s0: shape.s0 * MM_POR_UNIDADE,
      s1: shape.s1 * MM_POR_UNIDADE,
    };
  }
  if (shape.kind === "ball") {
    return {
      tipo: "bola",
      centro: shape.o.map((v) => v * MM_POR_UNIDADE),
      raio: shape.r * MM_POR_UNIDADE,
    };
  }
  return null;
}

/**
 * O manifesto que a cena WebGL carrega: as pecas com a forma verdadeira que o
 * audit registou, o material (a cor da figura), os grupos e os niveis de
 * separacao. Tudo em milimetros, no referencial do kit (z para cima).
 */
export function manifestoCena(sc, { fonte, pieces, levels }) {
  const pecas = sc.items
    .map((item) => ({
      nome: item.name,
      grupo: item.piece,
      ...(item.material ? { material: item.material } : {}),
      forma: formaEmMilimetros(item.shapes[0]),
      m1: item.m1.map((v) => v * MM_POR_UNIDADE),
      m2: item.m2.map((v) => v * MM_POR_UNIDADE),
      m3: item.m3.map((v) => v * MM_POR_UNIDADE),
    }))
    .filter((peca) => peca.forma);
  return {
    versao: 2,
    unidade: "mm",
    fonte,
    grupos: Object.fromEntries(Object.entries(pieces).map(([id, peca]) => [id, peca.name])),
    niveis: levels.map((nivel, indice) => ({ id: `L${indice}`, say: nivel.say, pecas: nivel.pieces ?? [] })),
    pecas,
  };
}

/** Escreve o manifesto que a cena carrega. */
export function escreverCena(sc, { nome, ficheiro, titulo, fonte, pieces, levels, gerador }) {
  const manifesto = manifestoCena(sc, { fonte, pieces, levels });
  const cabecalho = [
    `/* Geometria auditada da ${titulo}, em milimetros.`,
    " *",
    ` * Gerado por: node docs/pitch/anatomia/${gerador} --cena`,
    " * Consumido por: docs/pitch/composicao-servicos-3d.html e pela planta 3D",
    " * (docs/privado/produto/planta-3d/), atraves do conversor cena/cena-three.js.",
    " *",
    " * Nao editar a mao: o ficheiro e reescrito pelo gerador. Para mudar a",
    " * geometria, muda-se a figura e corre-se o gerador de novo.",
    " */",
    `globalThis.${nome} = ` + JSON.stringify(manifesto, null, 2) + ";",
    "",
  ].join("\n");
  mkdirSync(dirname(ficheiro), { recursive: true });
  writeFileSync(ficheiro, cabecalho, "utf8");
  console.log("wrote", ficheiro, manifesto.pecas.length, "pecas");
  return manifesto;
}
