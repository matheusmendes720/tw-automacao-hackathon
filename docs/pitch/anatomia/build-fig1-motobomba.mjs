/**
 * build-fig1-motobomba.mjs — Figura 1 (Anatomy): conjunto motobomba acoplado da TW.
 *
 * Objeto: um conjunto motobomba acoplado sobre base metalica, montado como a TW
 * monta (BOM observada em docs/pesquisa/casos-instalacao-skids-brasil.md, secao 5.1).
 *
 * Camadas de drill-down:
 *   L0  montado       -> o produto que a TW entrega (Industrializacao de Sistemas)
 *   L1  4 conjuntos   -> base, motor, acoplamento e bomba separados
 *   L2  bomba aberta  -> carcaca e tampa sobem; mancal e vedacao recuam
 *   L3  selo aberto   -> faces, anel de apoio e mola da vedacao mecanica
 *
 * Regra do audit que moldou o desenho: nenhuma peca dentro de outra em espaco
 * de tela. Por isso o rotor NAO e modelado (esta dentro da carcaca fechada) e a
 * vedacao e desenhada em seccionada, como num desenho tecnico.
 *
 * Escala: 1 unidade = 10 mm. Todo numero vem da BOM observada (fonte [3] do repo)
 * ou de um catalogo publico verificado (cotas.mjs: o frame 280 S/M da WEG, o
 * flange EN 1092 da descarga e o manometro WIKA).
 *
 * Uso: node docs/pitch/anatomia/build-fig1-motobomba.mjs [--light] [--audit]
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { A, Dots, G, Ln, S, camerasFor, cotaAltura, cotaTopo, k, page, scene } from "./tw-kit.mjs";
import { BASE_SKID, FLANGE_DESCARGA, MANOMETRO_WIKA_101_12, MOTOR_W22_280_SM, u } from "./cotas.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const THEME = process.argv.includes("--light") ? "light" : "dark";
const AUDIT = process.argv.includes("--audit");
/* --cena exporta a geometria auditada para a cena WebGL do pitch, em vez de
 * escrever a figura: sao duas saidas do mesmo desenho, nunca duas fontes. */
const CENAS = process.argv.includes("--cena");

const W = 1020;
const H = 760;
const AXIS_Z = 54; // altura do eixo: 280 mm acima da chapa (carcaca IEC 280)
const PLATE_Z1 = 26;

const PLATE = { x: -170, y: -55, w: 240, d: 110, r: 4 };
const P = k.fitProjection(
  [...k.boxCorners(PLATE, 0, 96), [-40, 0, 104], [44, 0, 104]],
  W,
  H,
  { pad: 30, azimuth: 38, elevation: 27 },
);
const at = (point) => k.iso(point, P);

const X = [1, 0, 0];
const Z = [0, 0, 1];

/* As medidas de catalogo que a figura usa (cotas.mjs): a descarga DN200
 * PN40 e o manometro WIKA de 63 mm. O topo do flange e onde assenta o
 * manometro, por isso vive aqui, fora do bloco da bomba. */
const FL = FLANGE_DESCARGA;
const TOPO_FLANGE = AXIS_Z + 16 + 18 + u(FL.Tf);
const CORPO = u(MANOMETRO_WIKA_101_12.corpo) / 2;
const furos = [];
for (let index = 0; index < FL.furos; index += 1) {
  const angulo = (index / FL.furos) * Math.PI * 2 + 0.26;
  furos.push([28 + Math.cos(angulo) * (u(FL.W) / 2), Math.sin(angulo) * (u(FL.W) / 2)]);
}
const MOTOR = G.frameOf([-132, 0, AXIS_Z], X, [0, 1, 0], [0, 0, 1]);
const PUMP = G.frameOf([-12, 0, AXIS_Z], X, [0, 1, 0], [0, 0, 1]);

/* A cor de cada peca (a paleta e a da cena 3D: ver tw-kit.mjs).
 *
 * A base fica neutra de proposito: a lacuna 3 do doc ainda pergunta se o skid
 * e pintado de vermelho — a maquina e que leva cor. O motor e azul (WEG W22),
 * a bomba vermelha, o acoplamento de aco com a banda de borracha. */
const MATERIAIS = {
  "base.plate": "metal", "base.beam0": "metal", "base.beam1": "metal",
  "base.cross0": "metal", "base.cross1": "metal", "base.foot0": "metal",
  "base.foot1": "metal", "base.foot2": "metal", "base.foot3": "metal",
  "base.anchors": "metal", "base.tag": "cinza",
  "motor.body": "azul", "motor.fan": "azul", "motor.shield": "azul",
  "motor.gland": "metal", "motor.box": "azul", "motor.eye": "metal",
  "motor.pt100": "dourado", "motor.nameplate": "cinza",
  "motor.foot0": "metal", "motor.foot1": "metal",
  "coupling.hub-motor": "metal", "coupling.tyre": "borracha",
  "coupling.hub-pump": "metal",
  "pump.pedestal": "metal", "pump.riser": "metal", "pump.shaft": "cinza",
  "pump.seal-face": "cinza", "pump.seal-ring": "dourado", "pump.seal-spring": "metal",
  "pump.housing": "vermelho", "pump.casing": "vermelho", "pump.cover": "vermelho",
  "pump.nozzle": "vermelho", "pump.nozzle-flange": "vermelho",
  "pump.gauge-stem": "dourado", "pump.gauge": "dourado",
  "motor.shaft": "metal", "pump.discharge-parafusos": "inox",
};
const sc = scene({ width: W, height: H, P, pieces: {}, levels: [], orders: ["base", "motor", "coupling", "pump"], materials: MATERIAIS });
const put = sc.put;

// Movimentos: L1 separa os conjuntos; L2 abre a bomba; L3 abre a vedacao.
const SET = { base: [0, 0, 0], motor: [-40, 0, 0], coupling: [-16, 0, 0], pump: [14, 0, 0] };
const L2_CASING = [0, 0, 42];
const L2_COVER = [0, 0, 58];
const L2_BACK = [-10, 0, 0];
const L3 = { shell: [-6, 0, 0] };

/* ------------------------------------------------------------------ a base */

{
  const platePart = S(k.slabOf(PLATE, 16, 10, P, 6, 0.8), { tone: "mid" }) + Ln(k.planOutline(k.insetPlan(PLATE, 6), PLATE_Z1, P), { tone: "lo" });
  put("base", "base.plate", platePart, A.box([PLATE.x, PLATE.y, 16], [PLATE.x + PLATE.w, PLATE.y + PLATE.d, PLATE_Z1], { name: "stand.plate" }), { m1: SET.base, bias: 200 });

  [ { x: -164, y: -38, w: 228, d: 8, r: 1 }, { x: -164, y: 30, w: 228, d: 8, r: 1 } ].forEach((beam, index) => {
    const part = S(k.slabOf(beam, 6, 10, P, 4, 0.5), { tone: "lo" }) + Ln(k.planOutline(k.insetPlan(beam, 2), 16, P), { tone: "faint" });
    put("base", `base.beam${index}`, part, A.box([beam.x, beam.y, 6], [beam.x + beam.w, beam.y + beam.d, 16], { name: `base.beam${index}` }), { m1: SET.base, bias: 180 });
  });

  [ { x: -160, y: -30, w: 14, d: 60, r: 1 }, { x: 46, y: -30, w: 14, d: 60, r: 1 } ].forEach((beam, index) => {
    const part = S(k.slabOf(beam, 6, 10, P, 4, 0.5), { tone: "lo" }) + Ln(k.planOutline(k.insetPlan(beam, 2), 16, P), { tone: "faint" });
    put("base", `base.cross${index}`, part, A.box([beam.x, beam.y, 6], [beam.x + beam.w, beam.y + beam.d, 16], { name: `base.cross${index}` }), { m1: SET.base, bias: 175 });
  });

  [ { x: -160, y: -38 }, { x: -160, y: 30 }, { x: 46, y: -38 }, { x: 46, y: 30 } ].forEach((corner, index) => {
    const plan = { x: corner.x, y: corner.y, w: 14, d: 8, r: 1 };
    const part = S(k.slabOf(plan, 0, 6, P, 3, 0.4), { tone: "lo" }) + Dots([at([corner.x + 7, corner.y + 4, 6])], { size: 0.5, tone: "lo" });
    put("base", `base.foot${index}`, part, A.box([corner.x, corner.y, 0], [corner.x + 14, corner.y + 8, 6], { name: `stand.foot${index}` }), { m1: SET.base, bias: 160 });
  });

  const holePlan = k.insetPlan(PLATE, 10);
  const holes = Ln(k.corners(holePlan, 0).map(([x, y]) => k.ring(x, y, 2, PLATE_Z1, P, 14)).join(""), { tone: "lo" }) + Dots(k.corners(holePlan, 0).map(([x, y]) => at([x, y, PLATE_Z1])), { size: 0.45, tone: "lo" });
  put("base", "base.anchors", holes, A.box([holePlan.x, holePlan.y, PLATE_Z1], [holePlan.x + holePlan.w, holePlan.y + holePlan.d, PLATE_Z1 + 0.1], { name: "base.anchors" }), { m1: SET.base, bias: 205 });

  const tag = { x: -152, y: -46, w: 52, d: 12, r: 1.5 };
  const tagPart = S(k.slabOf(tag, PLATE_Z1, 1.2, P, 3, 0.3), { tone: "hi" }) + k.faceTextSvg(k.topMatrix([tag.x + 4, tag.y + 6], PLATE_Z1 + 1.3, P, "x"), "125 cv - 360 m3/h", { size: 3.2, tone: "lo" });
  put("base", "base.tag", tagPart, A.box([tag.x, tag.y, PLATE_Z1], [tag.x + tag.w, tag.y + tag.d, PLATE_Z1 + 1.2], { name: "base.tag" }), { m1: SET.base, bias: 206 });
}

/* ------------------------------------------------------------------ o motor */

{
  const bodyProfile = [ [12, 19.6], [16, 20], [70, 20], [74, 19] ];
  // As nervuras ficam sobre a superficie do corpo (r = 20) e fecham em duas
  // juntas de banda, para que cada extremo caia sobre um traço (linha sem pontas soltas).
  const bodyPart = S(G.solidOf(bodyProfile, MOTOR, P, { smooth: true }), { tone: "mid" }) + Ln(G.ribsOf(MOTOR, 18, 52, 20, 10, P, { seams: true }), { tone: "lo" });
  put("motor", "motor.body", bodyPart, A.solid(MOTOR, bodyProfile, { name: "motor.body" }), { m1: SET.motor, bias: 40 });

  const fanProfile = [ [0, 5], [1, 9], [3, 16], [6, 18], [12, 18] ];
  const fanPart = S(G.solidOf(fanProfile, MOTOR, P, { smooth: true }), { tone: "mid" }) + Ln(G.spokesOf(MOTOR, 10, 4, 15, 10, P, { phase: 0.2 }), { tone: "faint" });
  put("motor", "motor.fan", fanPart, A.solid(MOTOR, fanProfile, { name: "motor.fan" }), { m1: SET.motor, bias: 30 });

  const shieldProfile = [ [74, 19], [82, 19], [86, 17] ];
  put("motor", "motor.shield", S(G.solidOf(shieldProfile, MOTOR, P, { smooth: true }), { tone: "mid" }), A.solid(MOTOR, shieldProfile, { name: "motor.shield" }), { m1: SET.motor, bias: 45 });

  const glandProfile = [ [86, 8], [90, 8] ];
  const glandPart = S(G.solidOf(glandProfile, MOTOR, P, { smooth: true }), { tone: "mid" }) + Ln(G.arcOf(MOTOR, 88, 8, P, { slope: 0 }), { tone: "lo" });
  put("motor", "motor.gland", glandPart, A.solid(MOTOR, glandProfile, { name: "motor.gland" }), { m1: SET.motor, bias: 50 });

  /* O veio do motor: D = 75 m6 na folha dimensional do frame 280 S/M
   * (cotas.mjs). Sai da blindagem e entra no cubo do acoplamento. */
  const shaftProfile = [ [90, u(MOTOR_W22_280_SM.D) / 2], [96, u(MOTOR_W22_280_SM.D) / 2] ];
  put("motor", "motor.shaft", S(G.solidOf(shaftProfile, MOTOR, P, { smooth: true }), { tone: "hi", crease: "none" }), A.solid(MOTOR, shaftProfile, { name: "motor.shaft" }), { m1: SET.motor, bias: 51 });

  const boxPlan = { x: -80, y: -13, w: 22, d: 26, r: 2 };
  const lidPlan = k.insetPlan(boxPlan, 1.5);
  const boxPart = S(k.slabOf(boxPlan, AXIS_Z + 20, 12, P, 6, 0.7), { tone: "hi" }) + S(k.slabOf(lidPlan, AXIS_Z + 32, 2, P, 6, 0.5), { tone: "hi" }) + Dots(k.corners(lidPlan, 2).map(([x, y]) => at([x, y, AXIS_Z + 34])), { size: 0.5, tone: "lo" });
  put("motor", "motor.box", boxPart, A.box([boxPlan.x, boxPlan.y, AXIS_Z + 20], [boxPlan.x + boxPlan.w, boxPlan.y + boxPlan.d, AXIS_Z + 34], { name: "motor.box" }), { m1: SET.motor, bias: 55 });

  const eyePart = S(k.cylinder(-69, 0, 3, AXIS_Z + 34, 4, P, 20), { tone: "hi" }) + Ln(k.sideArc(-69, 0, 3, AXIS_Z + 38, P, 20), { tone: "mid" });
  put("motor", "motor.eye", eyePart, A.disc(G.frameOf([-69, 0, AXIS_Z + 34], Z, [1, 0, 0], [0, 1, 0]), 0, 4, 5.5, { name: "motor.eye" }), { m1: SET.motor, bias: 58 });

  const ptPlan = { x: -128, y: -6, w: 8, d: 12, r: 1.5 };
  put("motor", "motor.pt100", S(k.slabOf(ptPlan, AXIS_Z + 18, 4, P, 3, 0.4), { tone: "hi" }), A.box([ptPlan.x, ptPlan.y, AXIS_Z + 18], [ptPlan.x + ptPlan.w, ptPlan.y + ptPlan.d, AXIS_Z + 22], { name: "motor.pt100" }), { m1: SET.motor, bias: 34 });

  const platePlan = { x: -78, y: 13, w: 16, d: 1, r: 0.4 };
  put("motor", "motor.nameplate", S(k.slabOf(platePlan, AXIS_Z + 22, 8, P, 2, 0.3), { tone: "hi" }), A.box([platePlan.x, platePlan.y, AXIS_Z + 22], [platePlan.x + platePlan.w, platePlan.y + platePlan.d, AXIS_Z + 30], { name: "motor.nameplate" }), { m1: SET.motor, bias: 59 });

  [ { x: -112, y: -24, w: 12, d: 48, r: 2 }, { x: -70, y: -24, w: 12, d: 48, r: 2 } ].forEach((foot, index) => {
    put("motor", `motor.foot${index}`, S(k.slabOf(foot, PLATE_Z1, 8, P, 5, 0.6), { tone: "lo" }), A.box([foot.x, foot.y, PLATE_Z1], [foot.x + foot.w, foot.y + foot.d, PLATE_Z1 + 8], { name: `motor.foot${index}` }), { m1: SET.motor, bias: 20 });
  });

}

/* ------------------------------------------------------------ o acoplamento */

{
  const hub1 = [ [96, 8], [104, 8] ];
  put("coupling", "coupling.hub-motor", S(G.solidOf(hub1, MOTOR, P, { smooth: true }), { tone: "hi" }), A.solid(MOTOR, hub1, { name: "coupling.hub-motor" }), { m1: SET.coupling, bias: 60 });

  const tyre = [ [104, 9], [112, 9] ];
  // A banda do pneu e um anel sobre a propria superficie (r = 9), no meio do cubo.
  const part = S(G.solidOf(tyre, MOTOR, P, { smooth: true }), { tone: "mid" }) + Ln(G.arcOf(MOTOR, 108, 9, P, { slope: 0 }), { tone: "lo" });
  put("coupling", "coupling.tyre", part, A.solid(MOTOR, tyre, { name: "coupling.tyre" }), { m1: SET.coupling, bias: 64 });

  const hub2 = [ [112, 8], [120, 8] ];
  put("coupling", "coupling.hub-pump", S(G.solidOf(hub2, MOTOR, P, { smooth: true }), { tone: "hi" }), A.solid(MOTOR, hub2, { name: "coupling.hub-pump" }), { m1: SET.coupling, bias: 68 });
}

/* ------------------------------------------------------------------ a bomba */

{
  const ped = { x: 6, y: -17, w: 32, d: 34, r: 2 };
  const pedPart = S(k.slabOf(ped, PLATE_Z1, 12, P, 5, 0.6), { tone: "lo" }) + Ln(k.planOutline(k.insetPlan(ped, 3), PLATE_Z1 + 12, P), { tone: "faint" });
  put("pump", "pump.pedestal", pedPart, A.box([ped.x, ped.y, PLATE_Z1], [ped.x + ped.w, ped.y + ped.d, PLATE_Z1 + 12], { name: "pump.pedestal" }), { m1: SET.pump, bias: 10 });

  const riser = { x: 6, y: -13, w: 12, d: 26, r: 2 };
  put("pump", "pump.riser", S(k.slabOf(riser, PLATE_Z1 + 12, 6, P, 4, 0.5), { tone: "lo" }), A.box([riser.x, riser.y, PLATE_Z1 + 12], [riser.x + riser.w, riser.y + riser.d, PLATE_Z1 + 18], { name: "pump.riser" }), { m1: SET.pump, m2: L2_BACK, bias: 12 });

  put("pump", "pump.shaft", S(G.solidOf([ [0, 1.6], [9, 1.6] ], PUMP, P, { smooth: true }), { tone: "hi", crease: "none" }), A.slide(PUMP, 0, 9, 1.6, { name: "pump.shaft" }), { m1: SET.pump, m2: L2_CASING, bias: 19 });

  // Vedacao mecanica em seccionada (como num desenho tecnico): o cartucho sai
  // do mancal em L3 em tres pecas irmas — a face rotativa, o anel de apoio e a
  // mola. Nenhuma esta dentro de outra: e o que o audit do kit exige.
  const sealY = -5;
  const faceFrame = G.frameOf([-4, sealY, AXIS_Z], X, [0, 1, 0], [0, 0, 1]);
  const faceProfile = [ [0, 3.4], [1.2, 3.4], [1.2, 1.6], [0, 1.6] ];
  const facePart = S(G.solidOf(faceProfile, faceFrame, P, { smooth: true }), { tone: "hi" });
  put("pump", "pump.seal-face", facePart, A.solid(faceFrame, faceProfile, { name: "pump.seal-face" }), { m1: SET.pump, m2: L2_BACK, m3: L3.shell, bias: 17 });

  const ringFrame = G.frameOf([-6.4, sealY, AXIS_Z], X, [0, 1, 0], [0, 0, 1]);
  const ringPart = S(G.solidOf([ [0, 3.4], [1.2, 3.4], [1.2, 2.2], [0, 2.2] ], ringFrame, P, { smooth: true }), { tone: "mid" });
  put("pump", "pump.seal-ring", ringPart, A.solid(ringFrame, [ [0, 3.4], [1.2, 3.4], [1.2, 2.2], [0, 2.2] ], { name: "pump.seal-ring" }), { m1: SET.pump, m2: L2_BACK, m3: L3.shell, bias: 16 });

  // A mola e uma helice: o que se desenha e o que se regista sao o mesmo
  // volume, para o audit nao accuse a forma de estar a fingir.
  const springFrame = G.frameOf([-8.4, sealY, AXIS_Z], X, [0, 1, 0], [0, 0, 1]);
  const spring = k.coil(-8.4, -6.4, [sealY, AXIS_Z], 1.8, 4, "x", P);
  const springPart = Ln(spring.back, { tone: "faint" }) + Ln(spring.front, { tone: "lo" });
  put("pump", "pump.seal-spring", springPart, A.solid(springFrame, [ [0, 1.8], [2, 1.8] ], { name: "pump.seal-spring" }), { m1: SET.pump, m2: L2_BACK, m3: L3.shell, bias: 15 });

  const housing = [ [18, 10], [30, 10] ];
  put("pump", "pump.housing", S(G.solidOf(housing, PUMP, P, { smooth: true }), { tone: "hi" }), A.solid(PUMP, housing, { name: "pump.housing" }), { m1: SET.pump, m2: L2_BACK, bias: 23 });

  const casing = [ [30, 10], [32, 16], [42, 16], [48, 13], [50, 12] ];
  put("pump", "pump.casing", S(G.solidOf(casing, PUMP, P, { smooth: true }), { tone: "hi" }), A.solid(PUMP, casing, { name: "pump.casing" }), { m1: SET.pump, m2: L2_CASING, bias: 24 });

  const cover = [ [50, 12], [56, 12] ];
  const bolts = [];
  for (let index = 0; index < 8; index += 1) {
    const angle = (index / 8) * Math.PI * 2 + 0.2;
    bolts.push(at([44, Math.cos(angle) * 10.4, AXIS_Z + Math.sin(angle) * 10.4]));
  }
  const coverPart = S(G.solidOf(cover, PUMP, P, { smooth: true }), { tone: "hi" }) + Dots(bolts, { size: 0.5, tone: "lo" });
  put("pump", "pump.cover", coverPart, A.solid(PUMP, cover, { name: "pump.cover" }), { m1: SET.pump, m2: L2_COVER, bias: 28 });

  /* A descarga: DN200 PN40, como a BOM do conjunto. O flange e a linha da
   * tabela EN 1092 (cotas.mjs): O 375, circulo de furos 320, 12 furos de 30. */
  const nozzleFrame = G.frameOf([28, 0, AXIS_Z + 16], Z, [1, 0, 0], [0, 1, 0]);
  const BOCA = u(200) / 2;
  put("pump", "pump.nozzle", S(G.solidOf([ [0, BOCA], [18, BOCA] ], nozzleFrame, P, { smooth: true }), { tone: "hi" }), A.solid(nozzleFrame, [ [0, BOCA], [18, BOCA] ], { name: "pump.nozzle" }), { m1: SET.pump, m2: L2_CASING, bias: 30 });
  const flangeProfile = [ [18, u(FL.O) / 2], [18 + u(FL.Tf), u(FL.O) / 2] ];
  put("pump", "pump.nozzle-flange", S(G.solidOf(flangeProfile, nozzleFrame, P, { smooth: true }), { tone: "hi" }), A.solid(nozzleFrame, flangeProfile, { name: "pump.nozzle-flange" }), { m1: SET.pump, m2: L2_CASING, bias: 32 });

  /* Os furos do flange: 12 de 30 mm no circulo de 320 (cotas.mjs). */
  const parafusos = Ln(k.ring(28, 0, u(FL.W) / 2, TOPO_FLANGE, P, 48), { tone: "faint" })
    + furos.map(([x, y]) => Ln(k.ring(x, y, u(FL.d) / 2, TOPO_FLANGE, P, 20), { tone: "lo" })).join("");
  put("pump", "pump.discharge-parafusos", parafusos, A.box([28 - u(FL.W) / 2, -u(FL.W) / 2, TOPO_FLANGE], [28 + u(FL.W) / 2, u(FL.W) / 2, TOPO_FLANGE + 0.1], { name: "pump.discharge-parafusos" }), { m1: SET.pump, m2: L2_CASING, bias: 33 });

  /* O manometro: WIKA Bourdon 101.12 de 63 mm (cotas.mjs), ligacao G 1/4 B. */
  const gaugeFrame = G.frameOf([28, 0, TOPO_FLANGE], Z, [1, 0, 0], [0, 1, 0]);
  put("pump", "pump.gauge-stem", S(G.solidOf([ [0, 1.6], [8, 1.6] ], gaugeFrame, P, { smooth: true }), { tone: "hi" }), A.solid(gaugeFrame, [ [0, 1.6], [8, 1.6] ], { name: "pump.gauge-stem" }), { m1: SET.pump, m2: L2_CASING, bias: 36 });
  const gaugePart = S(G.solidOf([ [8, CORPO], [12, CORPO] ], gaugeFrame, P, { smooth: true }), { tone: "hi" }) + Ln(k.sideArc(28, 0, CORPO, TOPO_FLANGE + 12, P, 20), { tone: "lo" });
  put("pump", "pump.gauge", gaugePart, A.solid(gaugeFrame, [ [8, CORPO], [12, CORPO] ], { name: "pump.gauge" }), { m1: SET.pump, m2: L2_CASING, bias: 38 });
}

/* --------------------------------------------------------------- as cotas */

/* As cotas sao anotacao, nao pecas: por isso nao entram no registo do audit
 * nem na ordem de pintura. Cada numero vem de cotas.mjs (o catalogo
 * verificado), nunca do proprio desenho. */
const COTAS = [
  /* A chapa da base: 2,4 m (a BOM do skid). */
  cotaTopo([PLATE.x, PLATE.y + PLATE.d + 11], [PLATE.x + PLATE.w, PLATE.y + PLATE.d + 11], PLATE_Z1, P, String(BASE_SKID.largura), { size: 6, away: 0, anchor: "start" }),
  /* A altura do eixo: H = 280 na folha do frame 280 S/M. */
  cotaAltura([PLATE.x - 6, PLATE.y + PLATE.d - 4], PLATE_Z1, AXIS_Z, P, "H " + MOTOR_W22_280_SM.H, { size: 6, away: 0 }),
  /* O veio do motor: D = 75 m6. O valor escreve-se sobre o proprio veio. */
  cotaTopo([-39, -u(MOTOR_W22_280_SM.D) / 2], [-39, u(MOTOR_W22_280_SM.D) / 2], AXIS_Z + u(MOTOR_W22_280_SM.D) / 2, P, "Ø" + MOTOR_W22_280_SM.D, { size: 3.4, along: "y" }),
  /* A descarga: DN200 PN40 (EN 1092-2). O valor escreve-se sobre o disco. */
  cotaTopo([28, -u(FLANGE_DESCARGA.O) / 2], [28, u(FLANGE_DESCARGA.O) / 2], TOPO_FLANGE, P, "Ø" + FLANGE_DESCARGA.O, { size: 4.6, away: -8, along: "y" }),
  /* Os furos do flange: 12 de 30 mm no circulo de 320. */
  k.faceTextSvg(k.topMatrix([52, -6], TOPO_FLANGE, P, "x"), FLANGE_DESCARGA.furos + " × Ø" + FLANGE_DESCARGA.d, { size: 4.2, tone: "hi", anchor: "start" }),
  /* O manometro: 63 mm. */
  cotaTopo([28, -CORPO], [28, CORPO], TOPO_FLANGE + 12, P, "Ø" + MANOMETRO_WIKA_101_12.corpo, { size: 3, along: "y" }),
].join("");

/* -------------------------------------------------------------- a cena toda */

sc.resolveMoves();
const svg = k.figureSvg({
  width: W,
  height: H,
  label:
    "Conjunto motobomba acoplado sobre base metalica, em isometrico: motor eletrico de 125 cv a esquerda, acoplamento flexivel de pneu ao centro, bomba centrifuga a direita, com pedestal, recalque instrumentado e flange de descarga DN200 PN40. A figura traz as cotas de catalogo: base de 2400 mm, altura do eixo H 280, veio de 75 mm, flange de 375 mm e manometro de 63 mm.",
  body: [`<g class="it-all">${sc.groups().join("")}</g>`, `<g class="cotas">${COTAS}</g>`],
});

const PIECES = {
  base: { name: "Base metalica" },
  motor: { name: "Motor eletrico 125 cv" },
  coupling: { name: "Acoplamento flexivel" },
  pump: { name: "Bomba centrifuga" },
};

const LEVELS = [
  { say: "Montado · o conjunto como a TW entrega", pieces: [] },
  { say: "4 conjuntos separados: base, motor, acoplamento, bomba", pieces: ["base", "motor", "coupling", "pump"] },
  { say: "Bomba aberta: carcaca e tampa sobem, mancal e vedacao recuam", pieces: ["pump"] },
  { say: "Vedacao fora do mancal · a peca que a Garantia cobre", pieces: ["pump"] },
];

// A camera segue as pecas: cada nivel enquadra o que esse nivel abre.
const CAM = camerasFor(sc.items, W, H, at, [
  { focus: null },
  { focus: ["base", "motor", "coupling", "pump"] },
  { focus: ["pump"] },
  { focus: ["pump.seal-face", "pump.seal-ring", "pump.seal-spring"], zoom: 1.8 },
]);

const CAPTION =
  "Conjunto motobomba acoplado da TW Automacao sobre base metalica: motor eletrico WEG W22 frame 280 S/M de 125 cv, 3600 rpm, IP-55, altura do eixo H = 280 mm e veio D = 75 m6; acoplamento flexivel de pneu AX50; bomba centrifuga de 360 m3/h e 70 mca, com descarga DN200 PN40 conforme EN 1092-2 (O 375 mm, circulo de furos 320 mm, 12 furos de 30 mm) e manometro WIKA Bourdon 101.12 de 63 mm; vedacao mecanica de faces de carbeto de tungstenio. As cotas do desenho sao as das folhas de catalogo.";

const html = page({
  fig: "Fig 1",
  title: "Conjunto motobomba acoplado · TW Automacao",
  theme: THEME,
  svg,
  pieces: PIECES,
  levels: LEVELS,
  cameras: CAM,
  caption: CAPTION,
  root: "tw",
  width: 1060,
  P,
});

/* ------------------------------------------------------- a cena WebGL */
/* Exporta a geometria auditada para a cena WebGL do pitch.
 *
 * Cada peca vira uma malha com a forma verdadeira que o audit registou: um
 * corpo de revolucao (frame + perfil) ou uma caixa. Tudo em milimetros, no
 * referencial do kit (z para cima): a rotacao para o eixo do three.js e
 * da cena, nao do dado.
 *
 * O ficheiro gerado e lido por docs/pitch/composicao-servicos-3d.html.
 */
const MM_POR_UNIDADE = 10;   /* a figura e desenhada em unidades de 10 mm */

/** A forma registada de uma peca, em milimetros. */
function formaEmMilimetros(shape) {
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
  return null;
}

const PECAS_CENA = sc.items
  .map((item) => ({
    nome: item.name,
    grupo: item.piece,
    forma: formaEmMilimetros(item.shapes[0]),
    m1: item.m1.map((v) => v * MM_POR_UNIDADE),
    m2: item.m2.map((v) => v * MM_POR_UNIDADE),
    m3: item.m3.map((v) => v * MM_POR_UNIDADE),
  }))
  .filter((peca) => peca.forma);

const MANIFESTO_CENA = {
  versao: 1,
  unidade: "mm",
  fonte: "Fig 1 - conjunto motobomba acoplado, auditado pelo kit Anatomy",
  grupos: Object.fromEntries(Object.entries(PIECES).map(([id, peca]) => [id, peca.name])),
  niveis: LEVELS.map((nivel, indice) => ({ id: `L${indice}`, say: nivel.say, pecas: nivel.pieces })),
  pecas: PECAS_CENA,
};

/** Escreve o manifesto que a cena carrega. */
function escreverCena() {
  const destino = join(HERE, "..", "cena", "anatomia-motobomba.js");
  const cabecalho = [
    "/* Geometria auditada da Fig 1 (conjunto motobomba acoplado), em milimetros.",
    " *",
    " * Gerado por: node docs/pitch/anatomia/build-fig1-motobomba.mjs --cena",
    " * Consumido por: docs/pitch/composicao-servicos-3d.html",
    " *",
    " * Nao editar a mao: o ficheiro e reescrito pelo gerador. Para mudar a",
    " * geometria, muda-se a figura e corre-se o gerador de novo.",
    " */",
    "globalThis.ANATOMIA_MOTOBOMBA = " + JSON.stringify(MANIFESTO_CENA, null, 2) + ";",
    "",
  ].join("\n");
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, cabecalho, "utf8");
  console.log("wrote", destino, PECAS_CENA.length, "pecas");
}

const NAME = THEME === "light" ? "motobomba-light.html" : "motobomba.html";
if (CENAS) {
  escreverCena();
} else {
  writeFileSync(join(HERE, NAME), html);
  console.log("wrote", NAME, `${(html.length / 1024).toFixed(0)} KB`, `${sc.items.length} items`);
}
if (AUDIT) sc.audit();
