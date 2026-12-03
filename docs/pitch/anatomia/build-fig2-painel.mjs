/**
 * build-fig2-painel.mjs — Figura 2 (Anatomy): a secção do painel de comando.
 *
 * Objeto: o rack DIN de um painel de comando de bombeamento, visto de frente,
 * com a porta aberta fora do enquadramento. Medidas e conteudo vem do descritivo
 * tecnico do SAMAE Jaragua do Sul (painel ETE Sao Luis) e da BOM de skids do repo.
 *
 * Camadas de drill-down:
 *   L0  painel montado  -> CLP, I/O, inversor, disjuntores, bornes, IHM
 *   L1  rack aberto    -> os dispositivos saem do trilho DIN
 *   L2  inversor aberto-> teclado e dissipador saem
 *   L3  CLP aberto     -> a tampa sai e revela os bornes
 *
 * Escala: 1 unidade = 10 mm. O painel real mede 1900 x 1620 x 600 mm (RAL 7035,
 * IP-55); aqui so a area do rack, para o detalhe ser legivel.
 *
 * Uso: node docs/pitch/anatomia/build-fig2-painel.mjs [--light] [--audit]
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cena3d, pagina3d } from "../anatomia3d/tw-3d.mjs";
import { A, Dots, G, Ln, S, camerasFor, escreverCena, k, page, scene } from "./tw-kit.mjs";
import { folha, macaco, perfilFolha, referencial, referencialMacaco } from "./dobra.mjs";
import { TRILHO_TS35, u } from "./cotas.mjs";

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
const H = 700;
const PLATE = { x: -32, y: 0, w: 64, d: 1.6, r: 1 };
const RAIL_Z = 30;
/* O trilho e um TS35: 35 x 7,5 mm, furos a cada 25 (cotas.mjs). */
const RAIL_ALTO = u(TRILHO_TS35.altura);
const RAIL_FUNDO = u(TRILHO_TS35.profundidade);
/* O arco da dobradica e anotacao: vive fora do bloco para poder entrar no
 * grupo das cotas da figura. A geometria da porta tambem, porque a pagina
 * precisa dela para redesenhar a folha a cada quadro da animacao. */
let ANGULO_PORTA = "";
let CFG_PORTA = null;
/* O gesto da porta: o angulo em que a folha fica fechada e o angulo
 * em que fica aberta. A cena 3D constroi a folha fechada e roda-a ate ao
 * angulo aberto - a mesma dobradica, a mesma geometria. */
const PORTA_FECHADA = 0;
const PORTA_ABERTA = (60 * Math.PI) / 180;
const DEVICE_Y = 1.6 + RAIL_FUNDO;

const P = k.fitProjection(
  [...k.boxCorners({ x: -34, y: -2, w: 68, d: 40 }, -8, 86), [34, 38, 44], [-38, 76, 82]],
  W,
  H,
  { pad: 26, azimuth: 34, elevation: 22 },
);
const at = (point) => k.iso(point, P);

/* A cor de cada peca (a paleta e a da cena 3D: ver tw-kit.mjs).
 *
 * O painel e RAL 7035, portanto cinza; os bornes e os disjuntores sao
 * dourados; a IHM e azul (ecra colorida), o multimedidor verde, o teclado do
 * inversor verde, a bota de emergencia vermelha, como manda a NR-10. A tampa
 * transparente do CLP fica sem cor: e vidro, e nao cobre nada. */
const MATERIAIS = {
  "rack.plate": "metal", "rack.rail": "inox", "rack.duct": "metal",
  "rack.terminals": "cinza", "rack.placa-id": "preto",
  "clp.cpu": "cinza", "clp.io": "cinza", "clp.terminals": "dourado",
  "clp.cover": null,
  "drive.body": "metal", "drive.sink": "cinza", "drive.keypad": "verde",
  "aux.breakers": "dourado", "aux.meter": "verde", "aux.trafo": "metal",
  "aux.ihm": "azul", "aux.door": "metal", "aux.handle": "dourado",
  "aux.stop": "vermelho", "aux.porta": "cinza",
  "aux.dobradica0": "inox", "aux.dobradica1": "inox", "aux.dobradica2": "inox",
};
const sc = scene({ width: W, height: H, P, pieces: {}, levels: [], orders: ["rack", "drive", "aux"], materials: MATERIAIS });
const put = sc.put;

// Nivel 1: os dispositivos saem do trilho para a frente.
const OUT = { clp: [0, 14, 0], drive: [0, 14, 0], breakers: [0, 14, 0], aux: [0, 14, 0], ihm: [0, 14, 0] };
const L2 = { keypad: [0, 16, 0], sink: [0, 0, 16] };
const L3 = { cover: [18, 0, 0] };

/* ------------------------------------------------- o fundo: chapa e trilho */

{
  const platePart = S(k.slabOf(PLATE, 0, 80, P, 4, 0.6), { tone: "lo" }) + Ln(k.planOutline(k.insetPlan(PLATE, 0.4), 80, P), { tone: "faint" });
  put("rack", "rack.plate", platePart, A.box([PLATE.x, PLATE.y, 0], [PLATE.x + PLATE.w, PLATE.y + PLATE.d, 80], { name: "rack.plate" }), { bias: 200 });

  const rail = { x: -30, y: 1.6, w: 60, d: RAIL_FUNDO, r: 0.2 };
  const railPart = S(k.slabOf(rail, RAIL_Z, RAIL_ALTO, P, 3, 0.2), { tone: "mid" }) + Ln(k.planOutline(k.insetPlan(rail, 0.2), RAIL_Z + RAIL_ALTO, P), { tone: "faint" });
  put("rack", "rack.rail", railPart, A.box([rail.x, rail.y, RAIL_Z], [rail.x + rail.w, rail.y + rail.d, RAIL_Z + RAIL_ALTO], { name: "rack.rail" }), { bias: 190 });

  // Calha de passagem de cabos: a tampa e perfurada. Cada rasgo e um contorno
  // fechado na face de cima, para nenhuma ponta de linha ficar no ar.
  const duct = { x: -30, y: 1.6, w: 44, d: 8, r: 0.6 };
  const slots = [];
  for (let x = duct.x + 2; x <= duct.x + duct.w - 3.4; x += 2.6) {
    slots.push(k.planOutline({ x, y: duct.y + 2.6, w: 1.3, d: 4.4, r: 0.4 }, 17, P));
  }
  const ductPart = S(k.slabOf(duct, 14, 3, P, 4, 0.4), { tone: "lo" }) + Ln(slots.join(""), { tone: "faint" });
  put("rack", "rack.duct", ductPart, A.box([duct.x, duct.y, 14], [duct.x + duct.w, duct.y + duct.d, 17], { name: "rack.duct" }), { bias: 185 });

  // Bornes de campo.
  const terminal = [];
  for (let index = 0; index < 10; index += 1) terminal.push({ x: -30 + index * 2.6, y: 1.6, w: 2.4, d: 7, r: 0.3 });
  const terminalPart = terminal.map((box) => S(k.slabOf(box, 4, 6, P, 2, 0.3), { tone: "hi" })).join("");
  const terminalDots = Dots(terminal.map((box) => at([box.x + box.w / 2, box.y + 3.5, 10.2])), { size: 0.5, tone: "lo" });
  put("rack", "rack.terminals", terminalPart + terminalDots, A.box([-30, 1.6, 4], [-4, 8.6, 10], { name: "rack.terminals" }), { bias: 180 });
}

/* ---------------------------------------------------------------- o CLP */

{
  const cpu = { x: -30, y: DEVICE_Y, w: 11, d: 9, r: 0.8 };
  const cpuPart = S(k.slabOf(cpu, RAIL_Z + RAIL_ALTO, 9, P, 4, 0.5), { tone: "hi" }) + Ln(k.planOutline(k.insetPlan(cpu, 1.6), RAIL_Z + 11.6, P), { tone: "faint" });
  put("clp", "clp.cpu", cpuPart, A.box([cpu.x, cpu.y, RAIL_Z + RAIL_ALTO], [cpu.x + cpu.w, cpu.y + cpu.d, RAIL_Z + 11.6], { name: "clp.cpu" }), { m1: OUT.clp, bias: 60 });

  const modules = [];
  for (let index = 0; index < 4; index += 1) modules.push({ x: -19 + index * 6.4, y: DEVICE_Y, w: 6, d: 9, r: 0.8 });
  const modulePart = modules
    .map((box) => S(k.slabOf(box, RAIL_Z + RAIL_ALTO, 6.4, P, 4, 0.4), { tone: "hi" }) + Ln(k.planOutline(k.insetPlan(box, 1.4), RAIL_Z + 9, P), { tone: "faint" }))
    .join("");
  put("clp", "clp.io", modulePart, A.box([-19, DEVICE_Y, RAIL_Z + RAIL_ALTO], [6.6, DEVICE_Y + 9, RAIL_Z + 9], { name: "clp.io" }), { m1: OUT.clp, bias: 62 });

  // Bornes do CLP, na face frontal, sob a tampa.
  const clpTerminal = [];
  for (let index = 0; index < 12; index += 1) clpTerminal.push({ x: -29 + index * 2.4, y: DEVICE_Y + 9.4, w: 2.1, d: 1.4, r: 0.2 });
  const clpTerminalPart = clpTerminal.map((box) => S(k.slabOf(box, RAIL_Z + 3.2, 3, P, 2, 0.2), { tone: "mid" })).join("");
  put("clp", "clp.terminals", clpTerminalPart, A.box([-29, DEVICE_Y + 9.4, RAIL_Z + 3.2], [-0.2, DEVICE_Y + 10.8, RAIL_Z + 6.2], { name: "clp.terminals" }), { m1: OUT.clp, bias: 63 });

  // A tampa transparente do conjunto (frente).
  const cover = { x: -30.6, y: DEVICE_Y + 11.2, w: 38, d: 0.8, r: 0.3 };
  const coverPart = S(k.slabOf(cover, RAIL_Z + 2.2, 10, P, 4, 0.3), { tone: "flat" });
  put("clp", "clp.cover", coverPart, A.box([cover.x, cover.y, RAIL_Z + 2.2], [cover.x + cover.w, cover.y + cover.d, RAIL_Z + 12.2], { name: "clp.cover" }), { m1: OUT.clp, m3: L3.cover, bias: 64 });
}

/* ------------------------------------------------------------- o inversor */

{
  const body = { x: 12, y: DEVICE_Y, w: 15, d: 22, r: 1 };
  const bodyPart = S(k.slabOf(body, RAIL_Z + RAIL_ALTO, 30, P, 5, 0.6), { tone: "hi" }) + Ln(k.planOutline(k.insetPlan(body, 2), RAIL_Z + 32.6, P), { tone: "faint" });
  put("drive", "drive.body", bodyPart, A.box([body.x, body.y, RAIL_Z + RAIL_ALTO], [body.x + body.w, body.y + body.d, RAIL_Z + 32.6], { name: "drive.body" }), { m1: OUT.drive, bias: 70 });

  // Dissipador: aletas verticais no topo.
  const fins = [];
  for (let index = 0; index < 9; index += 1) fins.push({ x: 13 + index * 1.6, y: DEVICE_Y + 1, w: 0.7, d: 20, r: 0.2 });
  const finPart = fins.map((box) => S(k.slabOf(box, RAIL_Z + 32.6, 7, P, 2, 0.2), { tone: "mid" })).join("");
  put("drive", "drive.sink", finPart, A.box([13, DEVICE_Y + 1, RAIL_Z + 32.6], [26, DEVICE_Y + 21, RAIL_Z + 39.6], { name: "drive.sink" }), { m1: OUT.drive, m2: L2.sink, bias: 72 });

  // Teclado e visor na face frontal.
  const keypad = { x: 13.4, y: DEVICE_Y + 22, w: 12.2, d: 1.6, r: 0.4 };
  const keypadPart = S(k.slabOf(keypad, RAIL_Z + 16, 12, P, 4, 0.3), { tone: "mid" }) + Ln(k.planOutline(k.insetPlan(keypad, 0.8), RAIL_Z + 28, P), { tone: "faint" });
  put("drive", "drive.keypad", keypadPart, A.box([keypad.x, keypad.y, RAIL_Z + 16], [keypad.x + keypad.w, keypad.y + keypad.d, RAIL_Z + 28], { name: "drive.keypad" }), { m1: OUT.drive, m2: L2.keypad, bias: 74 });
}

/* --------------------------------------------------------- auxiliar e porta */

{
  const breakers = [];
  for (let index = 0; index < 3; index += 1) breakers.push({ x: -30 + index * 7, y: DEVICE_Y, w: 6.4, d: 8, r: 0.6 });
  const breakerPart = breakers.map((box) => S(k.slabOf(box, 18, 9, P, 3, 0.4), { tone: "hi" }) + Ln(k.planOutline(k.insetPlan(box, 1.4), 27, P), { tone: "faint" })).join("");
  put("breakers", "aux.breakers", breakerPart, A.box([-30, DEVICE_Y, 18], [-8.8, DEVICE_Y + 8, 27], { name: "aux.breakers" }), { m1: OUT.breakers, bias: 80 });

  const meter = { x: -20, y: DEVICE_Y, w: 10, d: 8, r: 0.6 };
  const meterPart = S(k.slabOf(meter, 46, 10, P, 3, 0.4), { tone: "hi" }) + Ln(k.planOutline(k.insetPlan(meter, 1.2), 56, P), { tone: "faint" });
  put("aux", "aux.meter", meterPart, A.box([meter.x, meter.y, 46], [meter.x + meter.w, meter.y + meter.d, 56], { name: "aux.meter" }), { m1: OUT.aux, bias: 82 });

  // Transformador isolador e nobreak do comando.
  const trafo = { x: 14, y: DEVICE_Y, w: 14, d: 16, r: 0.8 };
  const trafoPart = S(k.slabOf(trafo, 2, 14, P, 4, 0.5), { tone: "lo" }) + Ln(k.planOutline(k.insetPlan(trafo, 1.6), 16, P), { tone: "faint" });
  put("aux", "aux.trafo", trafoPart, A.box([trafo.x, trafo.y, 2], [trafo.x + trafo.w, trafo.y + trafo.d, 16], { name: "aux.trafo" }), { m1: OUT.aux, bias: 84 });

  // IHM de 7 polegadas num braco articulado.
  const ihm = { x: 12, y: 1.6, w: 15, d: 1.6, r: 0.6 };
  const arm = { x: 13, y: 3.6, w: 3, d: 6, r: 0.5 };
  const ihmPart = S(k.slabOf(arm, 60, 4, P, 3, 0.3), { tone: "mid" }) + S(k.slabOf(ihm, 64, 14, P, 4, 0.4), { tone: "hi" }) + Ln(k.planOutline(k.insetPlan(ihm, 1), 78, P), { tone: "faint" });
  put("aux", "aux.ihm", ihmPart, A.box([ihm.x, ihm.y, 64], [ihm.x + ihm.w, ihm.y + ihm.d, 78], { name: "aux.ihm" }), { m1: OUT.ihm, bias: 86 });

  // A chapa de identificacao e as placas de operacao: o layout BT tem de
  // identificar o quadro e as unidades funcionais (instrucao IOPES/ES, a
  // instrucao de layouts de paineis de baixa tensao).
  const placa = { x: -30, y: 1.6, w: 16, d: 0.4, r: 0.2 };
  const placaPart = S(k.slabOf(placa, 72, 5, P, 3, 0.2), { tone: "hi" })
    + k.faceTextSvg(k.sideMatrix([placa.x + 1.4, placa.y + placa.d], 74.5, P, "left"), "PAINEL BOMBAS", { size: 2.6, tone: "lo" });
  put("rack", "rack.placa-id", placaPart, A.box([placa.x, placa.y, 72], [placa.x + placa.w, placa.y + placa.d, 77], { name: "rack.placa-id" }), { bias: 178 });

  /* ---------------------------------------------------------------- a porta */

  /* A porta do quadro: uma folha de chapa presa por dobradicas no lado
   * esquerdo do aro e aberta a 60 graus. A dobra e geometria, nao animacao:
   * a folha e um prisma rodada em torno do eixo da dobradica (o kit Anatomy
   * aceita o prisma como peca, por isso o audit ve a folha a serio).
   *
   * A 60 graus a folha cai para a esquerda do rack e a face de fora — onde
   * vivem a manopla e a bota — fica virada para a camara. */
  const DOBRA = PORTA_ABERTA;
  const EIXO = [-35.2, 19.2];
  const FOLGA = 65;
  const ESPESSURA = 1.2;
  /* A geometria da folha vive em dobra.mjs: o gerador faz o desenho e a
   * pagina redesenha-o a cada quadro da animacao, com a mesma funcao. */
  CFG_PORTA = {
    eixo: EIXO,
    comprimento: FOLGA,
    dafolga: 0.6,
    espessura: ESPESSURA,
    altura: 80,
    distancia: 52,
    alturaMacaco: 66,
    raioMacaco: 3.4,
    comprimentoMacaco: 3,
    salto: 0.6,
    P,
  };
  const PORTA = referencial(CFG_PORTA, DOBRA);
  const PERFIL = perfilFolha(CFG_PORTA);
  /* A folha fechada: e dela que a cena 3D parte, para depois a rodar
   * ate ao angulo do gesto. */
  const PORTA_F = referencial(CFG_PORTA, PORTA_FECHADA);
  put("aux", "aux.porta", folha(CFG_PORTA, DOBRA), A.prism(PORTA, PERFIL, 0, 80, { name: "aux.porta" }), { bias: 87, dobra: { eixo: EIXO, angulo: PORTA_ABERTA - PORTA_FECHADA, nivel: 1, fechado: A.prism(PORTA_F, PERFIL, 0, 80, { name: "aux.porta" }) } });


  // O arco da dobradica: diz o angulo a que a porta esta aberta.
  const arco = G.frameOf([EIXO[0], EIXO[1], 1.2], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  const setor = [[EIXO[0], EIXO[1], 1.2], ...G.arcPoints(arco, 0, 22, 0, DOBRA, 24), [EIXO[0], EIXO[1], 1.2]];
  const angulo = Ln(k.pathOf(setor.map((ponto) => k.iso(ponto, P)), true), { tone: "hi" });

  // As tres dobradicas do eixo.
  const eixoDobradica = G.frameOf([EIXO[0], EIXO[1], 0], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  [ [5, 15], [36, 46], [65, 75] ].forEach((altura, index) => {
    const perfil = [ [altura[0], 0.6], [altura[1], 0.6] ];
    put("aux", "aux.dobradica" + index, S(G.solidOf(perfil, eixoDobradica, P, { smooth: true }), { tone: "hi" }), A.solid(eixoDobradica, perfil, { name: "aux.dobradica" + index }), { bias: 86 + index });
  });

  // O angulo da porta e anotacao: fica com o grupo das cotas.
  ANGULO_PORTA = angulo + k.faceTextSvg(k.topMatrix([EIXO[0] + 26, EIXO[1] + 12], 1.4, P, "x"), "60", { size: 5.4, tone: "hi", anchor: "middle" });

  // Aro da porta, manopla rotativa do disjuntor geral e bota de emergencia:
  // os dois ultimos vao na folha, porque e la que vivem num quadro real.
  const door = { x: -34, y: 18, w: 3, d: 2.4, r: 0.4 };
  const doorPart = S(k.slabOf(door, 0, 80, P, 4, 0.4), { tone: "mid" });
  put("aux", "aux.door", doorPart, A.box([door.x, door.y, 0], [door.x + door.w, door.y + door.d, 80], { name: "aux.door" }), { bias: 88 });

  // A manopla rotativa do disjuntor geral e a bota de emergencia vao na
  // folha: e onde vivem num quadro real, e e a face que se ve aberta.
  const handleFrame = referencialMacaco(CFG_PORTA, DOBRA);
  /* A manopla viaja com a folha: tambem ela nasce fechada. */
  const macacoF = referencialMacaco(CFG_PORTA, PORTA_FECHADA);
  put("aux", "aux.handle", macaco(CFG_PORTA, DOBRA), A.solid(handleFrame, [ [0, 3.4], [3, 3.4] ], { name: "aux.handle" }), { bias: 90, dobra: { eixo: EIXO, angulo: PORTA_ABERTA - PORTA_FECHADA, nivel: 1, fechado: A.solid(macacoF, [ [0, 3.4], [3, 3.4] ], { name: "aux.handle" }) } });

  const stopFrame = G.frameOf([-31.2, 21, 56], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
  const stopPart = S(G.solidOf([ [0, 1.2], [2.4, 1.2] ], stopFrame, P, { smooth: true }), { tone: "lit" });
  put("aux", "aux.stop", stopPart, A.solid(stopFrame, [ [0, 1.2], [2.4, 1.2] ], { name: "aux.stop" }), { bias: 92 });


}

/* -------------------------------------------------------------- a cena toda */

sc.resolveMoves();
const svg = SO3D ? "" : k.figureSvg({
  width: W,
  height: H,
  label:
    "Secao do painel de comando de bombeamento com a porta dobrada a 60 graus sobre as dobradicas: chapa de montagem com trilho DIN TS35, CLP com modulos de entrada e saida, inversor de frequencia, disjuntores, bornes de campo, multimedidor, transformador isolador, IHM de 7 polegadas, placa de identificacao e bota de emergencia no aro.",
  body: [`<g class="it-all">${sc.groups().join("")}</g>`, `<g class="cotas">${ANGULO_PORTA}</g>`],
});

const PIECES = {
  rack: { name: "Chapa e trilho DIN" },
  clp: { name: "CLP e modulos de I/O" },
  drive: { name: "Inversor de frequencia" },
  breakers: { name: "Disjuntores" },
  aux: { name: "IHM, multimedidor e comando" },
};

const LEVELS = [
  { say: "Painel montado · a porta fechada, como a TW entrega", pieces: [] },
  { say: "A porta dobra e os dispositivos saem do trilho DIN", pieces: ["clp", "drive", "breakers", "aux"] },
  { say: "Inversor aberto · teclado e dissipador fora", pieces: ["drive"] },
  { say: "CLP aberto · a tampa revela os bornes", pieces: ["clp"] },
];

// A camera segue as pecas: cada nivel enquadra o que esse nivel abre.
const CAM = camerasFor(sc.items, W, H, at, [
  { focus: null },
  { focus: ["clp", "drive", "breakers", "aux"] },
  { focus: ["drive"], zoom: 1.3 },
  { focus: ["clp"], zoom: 3 },
]);

const CAPTION =
  "Secao do painel de comando de bombeamento da TW Automacao: CLP com 60 entradas digitais, 40 saidas a transistor, 12 entradas e 6 saidas analogicas, Modbus RTU e Ethernet; inversores de frequencia por bomba; multimedidor de energia; transformador isolador com nobreak de 800 VA; IHM touch de 7 polegadas; disjuntor geral com manopla rotativa na porta do quadro e bota de emergencia no aro. Trilho DIN TS35 (35 x 7,5 mm). A porta esta dobrada a 60 graus sobre as dobradicas: e geometria, nao um desenho de porta fechada. Painel modular RAL 7035 IP-55, conforme NR-10 e NBR IEC 60439.";

/* A dobra da porta: a folha roda em torno do eixo da dobradica e a manopla
 * viaja com ela. O angulo 1 e a porta aberta (o estado auditado); a pagina
 * abre-a quando carrega e volta a fechá-la quando clicas na folha. */
const DOBRAS = [{
  fechado: PORTA_FECHADA,
  aberto: PORTA_ABERTA,
  cfg: CFG_PORTA,
  pecas: [
    { id: "aux.porta", tipo: "folha" },
    { id: "aux.handle", tipo: "macaco" },
  ],
}];

const html = SO3D ? "" : page({
  fig: "Fig 2",
  title: "Painel de comando · secção do rack · TW Automacao",
  theme: THEME,
  svg,
  pieces: PIECES,
  levels: LEVELS,
  cameras: CAM,
  caption: CAPTION,
  root: "tw",
  width: 1060,
  dobras: DOBRAS,
  P,
});

const NAME = THEME === "light" ? "painel-light.html" : "painel.html";

/* A cena 3D: a mesma geometria auditada, noutro formato. A pagina abre
 * com duplo clique, sem rede e sem servidor - e o leitor pode rodar a
 * peca e descer as camadas como na figura. */
const cena = cena3d(sc.items, {
  fig: "Fig 2",
  titulo: "Painel de comando · secção do rack · 3D · TW Automacao",
  levels: LEVELS,
  caption: CAPTION,
  cam: CAM,
  P,
  tema: "dark",
  slug: "painel",
  grupos: PIECES,
});
const pagina = pagina3d(cena);
writeFileSync(join(HERE, "painel-3d.html"), pagina);
console.log("wrote", "painel-3d.html", (pagina.length / 1024).toFixed(0) + " KB", sc.items.length + " items");
if (CENAS) {
  escreverCena(sc, {
    nome: "ANATOMIA_PAINEL",
    ficheiro: join(HERE, "..", "cena", "anatomia-painel.js"),
    titulo: "Fig 2 (seccao do painel de comando)",
    fonte: "Fig 2 - seccao do painel de comando, auditado pelo kit Anatomy",
    pieces: PIECES,
    levels: LEVELS,
    gerador: "build-fig2-painel.mjs",
  });
} else if (!SO3D) {
  writeFileSync(join(HERE, NAME), html);
  console.log("wrote", NAME, `${(html.length / 1024).toFixed(0)} KB`, `${sc.items.length} items`);
}
if (AUDIT) sc.audit();
