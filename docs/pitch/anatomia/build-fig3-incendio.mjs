/**
 * build-fig3-incendio.mjs — Figura 3 (Anatomy): o conjunto de incêndio.
 *
 * Objeto: o conjunto de combate a incêndio no modelo da NFPA 20 / NBR 16704,
 * como a FB Bombas monta e como a TW integra: bomba principal eletrica, bomba
 * jockey com o seu reservatorio, e o painel de comando com os sinos de alarme,
 * a chave de pressao e a retencao.
 *
 * Camadas de drill-down:
 *   L0  montado        -> o conjunto como e entregue
 *   L1  tres conjuntos -> bomba, jockey e painel separados
 *   L2  bomba aberta   -> o motor sobe e revela o acoplamento
 *   L3  painel aberto  -> a porta abre e o controlador sai
 *
 * Escala: 1 unidade = 10 mm.
 *
 * Uso: node docs/pitch/anatomia/build-fig3-incendio.mjs [--light] [--audit]
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cena3d, pagina3d } from "../anatomia3d/tw-3d.mjs";
import { A, Dots, G, Ln, S, camerasFor, escreverCena, k, page, scene } from "./tw-kit.mjs";
import { folha, perfilFolha, referencial } from "./dobra.mjs";
import { MANOMETRO_WIKA_101_12, u } from "./cotas.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const THEME = process.argv.includes("--light") ? "light" : "dark";
const AUDIT = process.argv.includes("--audit");
/* A cena 3D nao precisa do desenho: o portao do kit, que resolve a ordem
 * de pintura de todas as camadas, e o que demora. Com --3d a figura sai
 * de cena e a pagina 3D escreve-se sozinha. */
const SO3D = process.argv.includes("--3d");

/* --cena exporta a geometria auditada para a cena WebGL, em vez de escrever
 * a figura: sao duas saidas do mesmo desenho, nunca duas fontes. */
const CENAS = process.argv.includes("--cena");

const W = 1020;
const H = 740;
const PLATE = { x: -70, y: -40, w: 150, d: 80, r: 4 };
const AXIS_Z = 26; // topo da base

const P = k.fitProjection(
  [...k.boxCorners(PLATE, 0, 118), [78, 0, 70], [92, 34, 60]],
  W,
  H,
  { pad: 26, azimuth: 36, elevation: 24 },
);
const at = (point) => k.iso(point, P);
const Z = [0, 0, 1];

/* A cor de cada peca (a paleta e a da cena 3D: ver tw-kit.mjs).
 *
 * A bomba de incendio e vermelha, como manda a NFPA 20; o motor e azul; a
 * jockey e de bronze, com o painel RAL 7035 e o controlador azul. A base
 * fica neutra: a lacuna 3 do doc ainda pergunta se o skid e pintado de
 * vermelho. */
const MATERIAIS = {
  "base.plate": "metal", "base.foot0": "metal", "base.foot1": "metal",
  "base.foot2": "metal", "base.foot3": "metal",
  "pump.foot": "metal", "pump.flange": "metal",
  "pump.stack": "vermelho", "pump.head": "vermelho",
  "pump.coupling": "cinza", "pump.motor": "azul", "pump.fan": "azul",
  "pump.box": "azul", "pump.discharge": "metal", "pump.check": "cinza",
  "pump.gauge": "dourado",
  "jockey.tank": "metal", "jockey.pump": "dourado", "jockey.motor": "azul",
  "jockey.switch": "cinza",
  "panel.body": "cinza", "panel.door": "cinza", "panel.controller": "azul",
  "panel.bracket": "metal", "panel.bells": "dourado",
  "panel.porta": "cinza", "panel.dobradica0": "inox", "panel.dobradica1": "inox",
};
const sc = scene({ width: W, height: H, P, pieces: {}, levels: [], orders: ["base", "pump", "jockey", "panel"], materials: MATERIAIS });
const put = sc.put;

const L1 = { base: [0, 0, 0], pump: [-16, 0, 0], jockey: [0, 0, 0], panel: [16, 0, 0] };
/* O arco da dobradica e anotacao: vive fora do bloco para poder entrar no
 * grupo das cotas da figura. A geometria da porta tambem, porque a pagina
 * precisa dela para redesenhar a folha a cada quadro da animacao. */
let ANGULO_PORTA = "";
let CFG_PORTA = null;
/* O gesto da porta do painel: fechada a 180 graus, aberta a 60. A cena
 * 3D constroi a folha fechada e roda-a ate ao angulo do gesto. */
const PORTA_FECHADA = Math.PI;
const PORTA_ABERTA = (60 * Math.PI) / 180;
const L2 = { motor: [0, 0, 34] };
const L3 = { controller: [0, 14, 0], bells: [0, 0, 18] };

/* ------------------------------------------------------------------ a base */

{
  const platePart = S(k.slabOf(PLATE, 16, 10, P, 5, 0.7), { tone: "mid" }) + Ln(k.planOutline(k.insetPlan(PLATE, 5), 26, P), { tone: "lo" });
  put("base", "base.plate", platePart, A.box([PLATE.x, PLATE.y, 16], [PLATE.x + PLATE.w, PLATE.y + PLATE.d, 26], { name: "stand.plate" }), { m1: L1.base, bias: 200 });

  [ { x: -64, y: -30 }, { x: -64, y: 22 }, { x: 44, y: -30 }, { x: 44, y: 22 } ].forEach((corner, index) => {
    const plan = { x: corner.x, y: corner.y, w: 14, d: 8, r: 1 };
    const part = S(k.slabOf(plan, 0, 16, P, 3, 0.5), { tone: "lo" }) + Dots([at([corner.x + 7, corner.y + 4, 16])], { size: 0.5, tone: "lo" });
    put("base", `base.foot${index}`, part, A.box([corner.x, corner.y, 0], [corner.x + 14, corner.y + 8, 16], { name: `stand.foot${index}` }), { m1: L1.base, bias: 190 });
  });
}

/* ----------------------------------------------- a bomba principal (elétrica) */

const PUMP_X = -46;
{
  const foot = { x: PUMP_X - 15, y: -14, w: 30, d: 28, r: 2 };
  const footPart = S(k.slabOf(foot, AXIS_Z, 6, P, 4, 0.6), { tone: "lo" }) + Ln(k.planOutline(k.insetPlan(foot, 2.4), AXIS_Z + 6, P), { tone: "faint" });
  put("pump", "pump.foot", footPart, A.box([foot.x, foot.y, AXIS_Z], [foot.x + foot.w, foot.y + foot.d, AXIS_Z + 6], { name: "pump.foot" }), { m1: L1.pump, bias: 10 });

  const flangeFrame = G.frameOf([PUMP_X, 0, AXIS_Z + 6], Z, [1, 0, 0], [0, 1, 0]);
  const flangePart = S(G.solidOf([ [0, 14], [4, 14] ], flangeFrame, P, { smooth: true }), { tone: "mid" });
  put("pump", "pump.flange", flangePart, A.solid(flangeFrame, [ [0, 14], [4, 14] ], { name: "pump.flange" }), { m1: L1.pump, bias: 12 });

  const stackFrame = G.frameOf([PUMP_X, 0, AXIS_Z + 10], Z, [1, 0, 0], [0, 1, 0]);
  const stackPart = S(G.solidOf([ [0, 9], [30, 9] ], stackFrame, P, { smooth: true }), { tone: "hi" }) + Ln(k.sideArc(PUMP_X, 0, 9, AXIS_Z + 26, P, 28), { tone: "lo" });
  put("pump", "pump.stack", stackPart, A.solid(stackFrame, [ [0, 9], [30, 9] ], { name: "pump.stack" }), { m1: L1.pump, bias: 14 });

  const headFrame = G.frameOf([PUMP_X, 0, AXIS_Z + 40], Z, [1, 0, 0], [0, 1, 0]);
  const headPart = S(G.solidOf([ [0, 11], [12, 11] ], headFrame, P, { smooth: true }), { tone: "hi" });
  put("pump", "pump.head", headPart, A.solid(headFrame, [ [0, 11], [12, 11] ], { name: "pump.head" }), { m1: L1.pump, bias: 16 });

  // Acoplamento entre a bomba e o motor.
  const couplingFrame = G.frameOf([PUMP_X, 0, AXIS_Z + 52], Z, [1, 0, 0], [0, 1, 0]);
  const couplingPart = S(G.solidOf([ [0, 5], [5, 5] ], couplingFrame, P, { smooth: true }), { tone: "mid" });
  put("pump", "pump.coupling", couplingPart, A.solid(couplingFrame, [ [0, 5], [5, 5] ], { name: "pump.coupling" }), { m1: L1.pump, bias: 18 });

  // Motor eletrico, com caixa de terminais e tampa de ventilacao.
  const motorFrame = G.frameOf([PUMP_X, 0, AXIS_Z + 57], Z, [1, 0, 0], [0, 1, 0]);
  const motorPart = S(G.solidOf([ [0, 12], [28, 12] ], motorFrame, P, { smooth: true }), { tone: "mid" });
  put("pump", "pump.motor", motorPart, A.solid(motorFrame, [ [0, 12], [28, 12] ], { name: "pump.motor" }), { m1: L1.pump, m2: L2.motor, bias: 20 });

  const fanFrame = G.frameOf([PUMP_X, 0, AXIS_Z + 85], Z, [1, 0, 0], [0, 1, 0]);
  const fanPart = S(G.solidOf([ [0, 11], [6, 11] ], fanFrame, P, { smooth: true }), { tone: "lo" });
  put("pump", "pump.fan", fanPart, A.solid(fanFrame, [ [0, 11], [6, 11] ], { name: "pump.fan" }), { m1: L1.pump, m2: L2.motor, bias: 22 });

  const boxPlan = { x: PUMP_X - 6, y: 12, w: 12, d: 8, r: 1.5 };
  const boxPart = S(k.slabOf(boxPlan, AXIS_Z + 60, 8, P, 4, 0.5), { tone: "hi" });
  put("pump", "pump.box", boxPart, A.box([boxPlan.x, boxPlan.y, AXIS_Z + 60], [boxPlan.x + boxPlan.w, boxPlan.y + boxPlan.d, AXIS_Z + 68], { name: "pump.box" }), { m1: L1.pump, m2: L2.motor, bias: 24 });

  // Descarga: joelho, retencao e manometro.
  const pipeFrame = G.frameOf([PUMP_X + 11, 0, AXIS_Z + 48], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
  const pipePart = S(G.solidOf([ [0, 8], [19, 8] ], pipeFrame, P, { smooth: true }), { tone: "hi" });
  put("pump", "pump.discharge", pipePart, A.solid(pipeFrame, [ [0, 8], [19, 8] ], { name: "pump.discharge" }), { m1: L1.pump, bias: 26 });

  const checkFrame = G.frameOf([PUMP_X + 30, 0, AXIS_Z + 56], Z, [1, 0, 0], [0, 1, 0]);
  const checkPart = S(G.solidOf([ [0, 6], [10, 6] ], checkFrame, P, { smooth: true }), { tone: "lit" }) + Ln(k.sideArc(PUMP_X + 30, 0, 6, AXIS_Z + 66, P, 22), { tone: "lo" });
  put("pump", "pump.check", checkPart, A.solid(checkFrame, [ [0, 6], [10, 6] ], { name: "pump.check" }), { m1: L1.pump, bias: 28 });

  const gaugeFrame = G.frameOf([PUMP_X + 30, 0, AXIS_Z + 66], Z, [1, 0, 0], [0, 1, 0]);
  const gaugePart = S(G.solidOf([ [0, u(MANOMETRO_WIKA_101_12.corpo) / 2], [8, u(MANOMETRO_WIKA_101_12.corpo) / 2] ], gaugeFrame, P, { smooth: true }), { tone: "hi" });
  put("pump", "pump.gauge", gaugePart, A.solid(gaugeFrame, [ [0, u(MANOMETRO_WIKA_101_12.corpo) / 2], [8, u(MANOMETRO_WIKA_101_12.corpo) / 2] ], { name: "pump.gauge" }), { m1: L1.pump, bias: 30 });
}

/* ---------------------------------------------------- a bomba jockey e o tanque */

const JOCKEY_X = 6;
{
  const tankFrame = G.frameOf([JOCKEY_X, 0, AXIS_Z], Z, [1, 0, 0], [0, 1, 0]);
  const tankPart = S(G.solidOf([ [0, 13], [22, 13] ], tankFrame, P, { smooth: true }), { tone: "mid" });
  put("jockey", "jockey.tank", tankPart, A.solid(tankFrame, [ [0, 13], [22, 13] ], { name: "jockey.tank" }), { m1: L1.jockey, bias: 40 });

  const pumpFrame = G.frameOf([JOCKEY_X + 18, 0, AXIS_Z], Z, [1, 0, 0], [0, 1, 0]);
  const jockeyPart = S(G.solidOf([ [0, 5], [20, 5] ], pumpFrame, P, { smooth: true }), { tone: "hi" }) + Ln(k.sideArc(JOCKEY_X + 18, 0, 5, AXIS_Z + 20, P, 20), { tone: "lo" });
  put("jockey", "jockey.pump", jockeyPart, A.solid(pumpFrame, [ [0, 5], [20, 5] ], { name: "jockey.pump" }), { m1: L1.jockey, bias: 42 });

  const motorFrame = G.frameOf([JOCKEY_X + 18, 0, AXIS_Z + 20], Z, [1, 0, 0], [0, 1, 0]);
  const motorPart = S(G.solidOf([ [0, 6], [8, 6] ], motorFrame, P, { smooth: true }), { tone: "mid" });
  put("jockey", "jockey.motor", motorPart, A.solid(motorFrame, [ [0, 6], [8, 6] ], { name: "jockey.motor" }), { m1: L1.jockey, bias: 44 });

  // Chave de pressao (a "Shand") sobre a linha de descarga da jockey.
  const switchPlan = { x: JOCKEY_X + 26, y: -5, w: 7, d: 9, r: 1 };
  const switchPart = S(k.slabOf(switchPlan, AXIS_Z + 4, 12, P, 3, 0.4), { tone: "hi" }) + Ln(k.ring(JOCKEY_X + 29.5, 0, 2.4, AXIS_Z + 16, P, 18), { tone: "lo" });
  put("jockey", "jockey.switch", switchPart, A.box([switchPlan.x, switchPlan.y, AXIS_Z + 4], [switchPlan.x + switchPlan.w, switchPlan.y + switchPlan.d, AXIS_Z + 16], { name: "jockey.switch" }), { m1: L1.jockey, bias: 46 });
}

/* ------------------------------------------- o painel de comando e os sinos */

const PANEL_X = 52;
{
  const body = { x: PANEL_X, y: -10, w: 26, d: 20, r: 1.5 };
  const bodyPart = S(k.slabOf(body, AXIS_Z, 34, P, 4, 0.6), { tone: "hi" }) + Ln(k.planOutline(k.insetPlan(body, 2), AXIS_Z + 34, P), { tone: "faint" });
  put("panel", "panel.body", bodyPart, A.box([body.x, body.y, AXIS_Z], [body.x + body.w, body.y + body.d, AXIS_Z + 34], { name: "panel.body" }), { m1: L1.panel, bias: 50 });

  /* A porta do painel: uma folha de chapa presa por dobradicas, aberta a
   * 60 graus. A dobra e geometria — a folha e um prisma rodada em torno do
   * eixo da dobradica, nao uma folha que desliza para a frente. */
  const DOBRA = PORTA_ABERTA;
  const EIXO = [PANEL_X + 26.4, 10.6];
  const FOLGA = 26;
  const ESPESSURA = 0.8;
  /* A geometria da folha vive em dobra.mjs: o gerador faz o desenho e a
   * pagina redesenha-o a cada quadro da animacao, com a mesma funcao. */
  CFG_PORTA = {
    eixo: EIXO,
    z0: AXIS_Z,
    comprimento: FOLGA,
    dafolga: 0.4,
    espessura: ESPESSURA,
    altura: 34,
    P,
  };
  const PORTA = referencial(CFG_PORTA, DOBRA);
  const PERFIL = perfilFolha(CFG_PORTA);
  /* A folha fechada: e dela que a cena 3D parte, para depois a rodar
   * ate ao angulo do gesto. */
  const PORTA_F = referencial(CFG_PORTA, PORTA_FECHADA);
  put("panel", "panel.porta", folha(CFG_PORTA, DOBRA), A.prism(PORTA, PERFIL, 0, 34, { name: "panel.porta" }), { m1: L1.panel, bias: 52, dobra: { eixo: EIXO, angulo: PORTA_ABERTA - PORTA_FECHADA, nivel: 3, fechado: A.prism(PORTA_F, PERFIL, 0, 34, { name: "panel.porta" }) } });

  // As dobradicas do eixo e o arco do angulo de abertura.
  const eixoDobradica = G.frameOf([EIXO[0], EIXO[1], AXIS_Z], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  [ [2, 9], [25, 32] ].forEach((altura, index) => {
    const perfil = [ [altura[0], 0.5], [altura[1], 0.5] ];
    put("panel", "panel.dobradica" + index, S(G.solidOf(perfil, eixoDobradica, P, { smooth: true }), { tone: "hi" }), A.solid(eixoDobradica, perfil, { name: "panel.dobradica" + index }), { m1: L1.panel, bias: 51 + index });
  });
  /* A porta e dobrada a direita do quadro: fechada aponta para -x, aberta
   * aponta para a frente e para a direita. O sector mede o que a folha
   * percorre — 120 graus, nao 60. */
  const ABERTURA = (120 * Math.PI) / 180;
  const arco = G.frameOf([EIXO[0], EIXO[1], AXIS_Z + 34.4], [0, 0, 1], [-1, 0, 0], [0, 1, 0]);
  const setor = [[EIXO[0], EIXO[1], AXIS_Z + 34.4], ...G.arcPoints(arco, 0, 11, 0, ABERTURA, 24), [EIXO[0], EIXO[1], AXIS_Z + 34.4]];
  ANGULO_PORTA = Ln(k.pathOf(setor.map((ponto) => k.iso(ponto, P)), true), { tone: "hi" })
    + k.faceTextSvg(k.topMatrix([EIXO[0] - 12, EIXO[1] + 6], AXIS_Z + 34.4, P, "x"), "120", { size: 4.4, tone: "hi", anchor: "middle" });

  const controller = { x: PANEL_X + 3, y: 10.4, w: 12, d: 4, r: 1 };
  const controllerPart = S(k.slabOf(controller, AXIS_Z + 8, 18, P, 3, 0.4), { tone: "mid" }) + Ln(k.planOutline(k.insetPlan(controller, 1), AXIS_Z + 26, P), { tone: "faint" });
  put("panel", "panel.controller", controllerPart, A.box([controller.x, controller.y, AXIS_Z + 8], [controller.x + controller.w, controller.y + controller.d, AXIS_Z + 26], { name: "panel.controller" }), { m1: L1.panel, m3: L3.controller, bias: 54 });

  // Suporte e sinos de alarme.
  const bracket = { x: PANEL_X + 2, y: -8, w: 22, d: 4, r: 0.6 };
  const bracketPart = S(k.slabOf(bracket, AXIS_Z + 34, 4, P, 3, 0.4), { tone: "lo" });
  put("panel", "panel.bracket", bracketPart, A.box([bracket.x, bracket.y, AXIS_Z + 34], [bracket.x + bracket.w, bracket.y + bracket.d, AXIS_Z + 38], { name: "panel.bracket" }), { m1: L1.panel, m3: L3.bells, bias: 56 });

  const bell1 = [PANEL_X + 6, -5, AXIS_Z + 43.6];
  const bell2 = [PANEL_X + 19, -5, AXIS_Z + 43.6];
  /* As esferas do kit sao solidos, nao texto: sem o S() viravam "[object Object]". */
  const bellPart = S(G.sphereOf(bell1, 5, P), { tone: "mid" }) + S(G.sphereOf(bell2, 5, P), { tone: "mid" });
  put("panel", "panel.bells", bellPart, A.ball(bell1, 5, { name: "panel.bells" }), { m1: L1.panel, m3: L3.bells, bias: 58 });
}

/* -------------------------------------------------------------- a cena toda */

sc.resolveMoves();
const svg = SO3D ? "" : k.figureSvg({
  width: W,
  height: H,
  label:
    "Conjunto de combate a incendio sobre base metalica: bomba principal eletrica de eixo vertical com motor em cima, retencao e manometro na descarga; bomba jockey com reservatorio e chave de presao; painel de comando com a porta dobrada a 60 graus sobre as dobradicas, o controlador e dois sinos de alarme.",
  body: [`<g class="it-all">${sc.groups().join("")}</g>`, `<g class="cotas">${ANGULO_PORTA}</g>`],
});

const PIECES = {
  base: { name: "Base metalica" },
  pump: { name: "Bomba principal eletrica" },
  jockey: { name: "Bomba jockey e chave de pressao" },
  panel: { name: "Painel, controlador e sinos" },
};

const LEVELS = [
  { say: "Montado · o conjunto como se entrega, com a porta fechada", pieces: [] },
  { say: "Tres conjuntos separados: bomba, jockey e painel", pieces: ["pump", "jockey", "panel"] },
  { say: "Bomba aberta · o motor sobe e revela o acoplamento", pieces: ["pump"] },
  { say: "Painel aberto · a porta dobrada e o controlador sai", pieces: ["panel"] },
];

// A camera segue as pecas: cada nivel enquadra o que esse nivel abre.
const CAM = camerasFor(sc.items, W, H, at, [
  { focus: null },
  { focus: ["pump", "jockey", "panel"] },
  { focus: ["pump.coupling", "pump.motor", "pump.head"], zoom: 1.6 },
  { focus: ["panel"], zoom: 2 },
]);

const CAPTION =
  "Conjunto de combate a incendio da TW Automacao conforme NFPA 20 e NBR 16704: bomba principal eletrica de eixo vertical com motor, retencao e manometro na descarga (WIKA 101.12 de 63 mm); bomba jockey com reservatorio e chave de presao para manter a rede pressurizada; painel de comando com controlador e dois sinos de alarme. A porta do painel esta dobrada a 60 graus sobre as dobradicas: e geometria, nao um desenho de porta fechada. O painel e o conjunto sao montados e testados em fabrica antes da instalacao.";

/* A dobra da porta: a folha roda em torno do eixo da dobradica. O angulo 1 e
 * a porta aberta (o estado auditado); a pagina abre-a quando carrega e
 * volta a fecha-la quando clicas na folha. */
const DOBRAS = [{
  fechado: PORTA_FECHADA,
  aberto: PORTA_ABERTA,
  nivel: 3,
  cfg: CFG_PORTA,
  pecas: [{ id: "panel.porta", tipo: "folha" }],
}];

const html = SO3D ? "" : page({
  fig: "Fig 3",
  title: "Conjunto de incêndio · TW Automacao",
  theme: THEME,
  svg,
  pieces: PIECES,
  levels: LEVELS,
  cameras: CAM,
  caption: CAPTION,
  root: "tw",
  width: 1060,
  P,
  dobras: DOBRAS,
});

const NAME = THEME === "light" ? "incendio-light.html" : "incendio.html";

/* A cena 3D: a mesma geometria auditada, noutro formato. A pagina abre
 * com duplo clique, sem rede e sem servidor - e o leitor pode rodar a
 * peca e descer as camadas como na figura. */
const cena = cena3d(sc.items, {
  fig: "Fig 3",
  titulo: "Conjunto de incêndio · 3D · TW Automacao",
  levels: LEVELS,
  caption: CAPTION,
  cam: CAM,
  P,
  tema: "dark",
  slug: "incendio",
  grupos: PIECES,
});
const pagina = pagina3d(cena);
writeFileSync(join(HERE, "incendio-3d.html"), pagina);
console.log("wrote", "incendio-3d.html", (pagina.length / 1024).toFixed(0) + " KB", sc.items.length + " items");
if (CENAS) {
  escreverCena(sc, {
    nome: "ANATOMIA_INCENDIO",
    ficheiro: join(HERE, "..", "cena", "anatomia-incendio.js"),
    titulo: "Fig 3 (conjunto de incendio)",
    fonte: "Fig 3 - conjunto de incendio, auditado pelo kit Anatomy",
    pieces: PIECES,
    levels: LEVELS,
    gerador: "build-fig3-incendio.mjs",
  });
} else if (!SO3D) {
  writeFileSync(join(HERE, NAME), html);
  console.log("wrote", NAME, `${(html.length / 1024).toFixed(0)} KB`, `${sc.items.length} items`);
}
if (AUDIT) sc.audit();
