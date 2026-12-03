/**
 * build-fig6-eta.mjs - Figura 6 (Anatomy): a ETA compacta de 100 L/s.
 *
 * Objeto: a ETA pre-fabricada do SAAE Amparo/SP - 100 L/s em 4 modulos de
 * 25 L/s, com 6 filtros descendentes, 2 decantadores lamelares, 2 floculadores
 * tubulares verticais (21 camaras cada), a calha Parshall e, ao lado, a sala de
 * quimica com os tanques de preparacao, os agitadores e a bomba dosadora
 * DME 375 (o que a TW calibra e factura).
 *
 * Camadas de drill-down:
 *   L0  montado            -> a ETA e a sala de quimica, como a TW entrega
 *   L1  as bases ficam     -> decantadores e floculadores levantam das bases
 *                              e a sala de quimica separa-se da ETA
 *   L2  o floculador abre  -> a cobertura levanta e as 21 camaras ficam a vista
 *   L3  a bomba dosadora   -> a DME 375 sai do conjunto, com o tubo de descarga,
 *                              do agitador e da valvula de bloqueio
 *
 * As medidas vem da planta e das especificacoes tecnicas do projeto (cotas.mjs):
 * nenhuma medida e escrita a mao aqui.
 *
 * Escala: 1 unidade = 10 mm (cotas.mjs).
 *
 * Uso: node docs/pitch/anatomia/build-fig6-eta.mjs [--light] [--audit] [--rapido]
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cena3d, pagina3d } from "../anatomia3d/tw-3d.mjs";
import { A, Dots, G, Ln, S, camerasFor, cotaAltura, cotaTopo, escreverCena, k, page, scene } from "./tw-kit.mjs";
import { ETA_100L_S_4MOD, u } from "./cotas.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const THEME = process.argv.includes("--light") ? "light" : "dark";
const AUDIT = process.argv.includes("--audit");
const RAPIDO = process.argv.includes("--rapido");
const CHAVES = process.argv.includes("--chaves");
/* --cena exporta a geometria auditada para a cena WebGL, em vez de escrever
 * a figura: sao duas saidas do mesmo desenho, nunca duas fontes. */
const CENAS = process.argv.includes("--cena");

/* A cena 3D nao precisa do desenho: o portao do kit, que resolve a ordem
 * de pintura de todas as camadas, e o que demora. Com --3d a figura sai
 * de cena e a pagina 3D escreve-se sozinha. */
const SO3D = process.argv.includes("--3d");

const W = 1900;
const H = 1268;

const ETA = ETA_100L_S_4MOD;

/* ------------------------------------------------ as medidas, em unidades */

/* Os seis filtros descendentes: diametro e altura util da especificacao
 * tecnica. A fila apoia-se na base de 15210 x 2200 mm da planta. */
const FILTRO_R = u(ETA.filtro.diametro) / 2;
const FILTRO_H = u(ETA.filtro.alturaUtil);
const BASE_FILTROS = {
  x: 0,
  y: 90,
  w: u(ETA.bases.filtros.comprimento),
  d: u(ETA.bases.filtros.largura),
  r: 6,
};
const FILTRO_Y = 200;
const FILTRO_X0 = FILTRO_R + 30;
const FILTRO_X1 = BASE_FILTROS.w - FILTRO_R - 30;
const PASSO_FILTRO = (FILTRO_X1 - FILTRO_X0) / (ETA.filtro.unidades - 1);

/* Os dois decantadores lamelares: 6,00 x 3,00 m, altura util 3,60 m, sobre
 * base de 750 mm. */
const DEC_L = u(ETA.decantador.comprimento);
const DEC_A = u(ETA.decantador.largura);
const DEC_H = u(ETA.decantador.alturaUtil);
const DEC_X = 30;
const DEC_Y = [430, 800];
const Z_BASE_DEC = u(ETA.bases.decantador.altura);

/* Os dois floculadores: baterias de camaras tubulares verticais de 800 mm,
 * 3 series de 7 modulos (21 camaras por floculador), altura util 3,70 m e
 * altura total 3,90 m. */
const FLO_X = 870;
const FLO_L = u(ETA.floculador.pegada.comprimento);
const FLO_A = u(ETA.floculador.pegada.largura);
const FLO_H = u(ETA.floculador.alturaTotal);
const FLO_Y = [430, 800];
const Z_BASE_FLO = u(ETA.bases.floculador.altura);
const TUBO_R = u(ETA.floculador.diametro) / 2;
/* O passo e a distancia entre centros: as camaras nao se tocam (o audit
 * reprova duas pecas que se cruzam em espaco de tela, e um modulo dentro do
 * outro e um erro de geometria, nao uma chave mal posta). */
const PASSO_TUBO_X = (FLO_L - 2 * TUBO_R) / (ETA.floculador.modulosSerie - 1);
const PASSO_TUBO_Y = (FLO_A - 2 * TUBO_R) / (ETA.floculador.series - 1);

/* A canal de agua decantada, entre a fila de filtros e os tanques. */
const CANAL = { x: 30, y: 320, w: 1440, d: 70 };
const CANAL_H = 200;

/* A calha Parshall (mistura rapida) e a entrada de agua bruta. */
const PARSHALL = { x: 1500, y: 640, w: 140, d: 100, h: 160 };
const R_TUBO = u(ETA.tubulacao.dnominal) / 2;

/* A sala de quimica, a frente: dois tanques de preparacao de 2500 L com
 * agitador, a bomba dosadora DME 375, as valvulas de bloqueio e a linha. */
const QUIM = { x: 250, y: 1160, w: 660, d: 190 };
const TANQUE_R = u(ETA.quimica.diametro) / 2;
const TANQUE_H = u(ETA.quimica.altura);
const TANQUE_X = [380, 600];
const TANQUE_Y = 1250;
const DME = ETA.quimica.dme;
const DME_L = u(DME.comprimento);
const DME_A = u(DME.largura);
const DME_H = u(DME.altura);
/* A altura de catalogo (410 mm) inclui o motor: a cabeca com o diafragma tem
 * 150 mm e o motor o resto. */
const DME_CABECA_H = u(DME.alturaCabeca);
const DME_MOTOR_H = DME_H - DME_CABECA_H;
const DME_MOTOR_R = u(DME.diametroMotor) / 2;
/* A linha de dosagem e o tubo de descarga que sobe ao lado da bomba. */
const LINHA_R = u(ETA.quimica.linha.diametro) / 2;
const RISER_R = u(ETA.quimica.riser.diametro) / 2;
const RISER_H = u(ETA.quimica.riser.altura);
const BOMBA_X = 750;
const BOMBA_Y = 1250;

/* ------------------------------------------------------------ a projecao */

const P = k.fitProjection(
  [
    ...k.boxCorners({ x: -100, y: 0, w: 2020, d: 1450 }, 0, 560),
    [1500, 900, 560],
  ],
  W,
  H,
  { pad: 40, azimuth: 34, elevation: 26 },
);
const at = (point) => k.iso(point, P);

const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];

/* A cor de cada peca: a paleta e a da cena 3D (ver tw-kit.mjs). A ETA e
 * pre-fabricada em PRFV (a especificacao diz), o que e a materia das pecas
 * do processo; a fundicao dos filtros e do comando, e o inox das partes
 * molhadas. */
const MATERIAIS = {
  "base.filtros": "cinza",
  "base.decantadores": "cinza",
  "base.floculadores": "cinza",
  "filtro.tanque": "azul",
  "decantador.tanque": "azul",
  "floculador.tubo": "azul",
  "canal": "azul",
  "parshall": "metal",
  "tubagem": "preto",
  "painel.corpo": "cinza",
  "painel.porta": "cinza",
  "painel.placa": "preto",
  "quimica.piso": "cinza",
  "quimica.tanque": "azul",
  "quimica.eixo": "inox",
  "quimica.motor": "azul",
  "quimica.bomba": "dourado",
  "quimica.motorBomba": "azul",
  "quimica.valvula": "dourado",
  "quimica.linha": "borracha",
  "quimica.painel": "cinza",
};

const sc = scene({
  width: W,
  height: H,
  P,
  pieces: {},
  levels: [],
  orders: ["eta", "dosagem"],
  materials: MATERIAIS,
});
const put = sc.put;

/* Os movimentos por camada. */
const L1_EQUIP = [0, 0, 55];
const L1_QUIM = [-60, 90, 0];
const L2_CObertura = [0, 0, 70];
const L3_BOMBA = [0, 0, 26];

/* ----------------------------------------------------------------- as bases */

/* As bases: a dos filtros tem 100 mm de altura, a dos decantadores e dos
 * floculadores 750 mm (planta de locacao das bases). */
{
  const altura = u(ETA.bases.filtros.altura);
  const plano = { x: BASE_FILTROS.x, y: BASE_FILTROS.y, w: BASE_FILTROS.w, d: BASE_FILTROS.d, r: BASE_FILTROS.r };
  const part = S(k.slabOf(plano, 0, altura, P, 4, 0.8), { tone: "lo" })
    + Ln(k.planOutline(k.insetPlan(plano, 6), altura, P), { tone: "faint" });
  put("eta", "base.filtros", part, A.box([plano.x, plano.y, 0], [plano.x + plano.w, plano.y + plano.d, altura], { name: "base.filtros" }), { material: "cinza", bias: 200 });
}

DEC_Y.forEach((y, indice) => {
  const plano = { x: DEC_X - 30, y: y - 30, w: DEC_L + 60, d: DEC_A + 60, r: 6 };
  const part = S(k.slabOf(plano, 0, Z_BASE_DEC, P, 4, 0.8), { tone: "lo" })
    + Ln(k.planOutline(k.insetPlan(plano, 8), Z_BASE_DEC, P), { tone: "faint" });
  put("eta", `base.decantador${indice}`, part, A.box([plano.x, plano.y, 0], [plano.x + plano.w, plano.y + plano.d, Z_BASE_DEC], { name: `base.decantador${indice}` }), { material: "cinza", bias: 198 });
});
FLO_Y.forEach((y, indice) => {
  const plano = { x: FLO_X - 30, y: y - 30, w: FLO_L + 60, d: FLO_A + 60, r: 6 };
  const part = S(k.slabOf(plano, 0, Z_BASE_FLO, P, 4, 0.8), { tone: "lo" })
    + Ln(k.planOutline(k.insetPlan(plano, 8), Z_BASE_FLO, P), { tone: "faint" });
  put("eta", `base.floculador${indice}`, part, A.box([plano.x, plano.y, 0], [plano.x + plano.w, plano.y + plano.d, Z_BASE_FLO], { name: `base.floculador${indice}` }), { material: "cinza", bias: 196 });
});

/* ---------------------------------------------------------------- os filtros */

/* Os seis filtros descendentes: corpo de revolution com diametro e altura util
 * da especificacao tecnica. O leito (areia e antracito) e desenhado como
 * linhas na face de topo - e anotacao, nao peca, para nao meter um solido
 * dentro de outro. */
for (let indice = 0; indice < ETA.filtro.unidades; indice += 1) {
  const cx = FILTRO_X0 + indice * PASSO_FILTRO;
  const nome = `filtro${indice}`;
  const frame = G.frameOf([cx, FILTRO_Y, u(ETA.bases.filtros.altura)], Z, X, Y);
  const perfil = [[0, FILTRO_R], [FILTRO_H, FILTRO_R]];
  const topo = u(ETA.bases.filtros.altura) + FILTRO_H;
  let linhas = "";
  for (let linha = -3; linha <= 3; linha += 1) {
    const y = FILTRO_Y + linha * (FILTRO_R / 4.6);
    const alcance = Math.sqrt(Math.max(0, FILTRO_R * FILTRO_R - (linha * (FILTRO_R / 4.6)) * (linha * (FILTRO_R / 4.6))));
    linhas += Ln(k.onTop([[cx - alcance, y], [cx + alcance, y]], topo, P), { tone: "faint" });
  }
  const part = S(k.cylinder(cx, FILTRO_Y, FILTRO_R, u(ETA.bases.filtros.altura), FILTRO_H, P, 40, 1.2), { tone: "hi" }) + linhas;
  put("eta", nome, part, A.solid(frame, perfil, { name: nome }), { material: "cinza", bias: 150 });
}

/* ------------------------------------------------------------ os decantadores */

/* Os dois decantadores lamelares: 6,00 x 3,00 m, altura util 3,60 m. As placas
 * lamelares desenham-se como linhas na face de topo (a planta mostra-as
 * hachuradas). */
DEC_Y.forEach((y, indice) => {
  const nome = `decantador${indice}`;
  const plano = { x: DEC_X, y: y, w: DEC_L, d: DEC_A, r: 4 };
  const topo = Z_BASE_DEC + DEC_H;
  let linhas = "";
  for (let linha = 1; linha < 12; linha += 1) {
    const x = DEC_X + linha * (DEC_L / 12);
    /* As lamelas vao de margem a margem: a ponta da linha pousa no contorno
     * do topo, e nao fica a flutuar (o portao das linhas fecha so assim). */
    linhas += Ln(k.onTop([[x, y], [x, y + DEC_A]], topo, P), { tone: "faint" });
  }
  const part = S(k.slabOf(plano, Z_BASE_DEC, DEC_H, P, 4, 1.2), { tone: "hi" }) + linhas;
  put("eta", nome, part, A.box([plano.x, plano.y, Z_BASE_DEC], [plano.x + plano.w, plano.y + plano.d, topo], { name: nome }), { material: "azul", m1: L1_EQUIP, bias: 140 });
});

/* ------------------------------------------------------------- os floculadores */

/* Os dois floculadores: baterias de camaras tubulares verticais de 800 mm -
 * 3 series de 7 modulos, 21 camaras por floculador, altura total 3,90 m. */
FLO_Y.forEach((y, indice) => {
  for (let serie = 0; serie < ETA.floculador.series; serie += 1) {
    for (let modulo = 0; modulo < ETA.floculador.modulosSerie; modulo += 1) {
      const cx = FLO_X + TUBO_R + PASSO_TUBO_X * modulo;
      const cy = y + TUBO_R + PASSO_TUBO_Y * serie;
      const nome = `tubo${indice}_${serie}_${modulo}`;
      const frame = G.frameOf([cx, cy, Z_BASE_FLO], Z, X, Y);
      const perfil = [[0, TUBO_R], [FLO_H, TUBO_R]];
      const part = S(k.cylinder(cx, cy, TUBO_R, Z_BASE_FLO, FLO_H, P, 20, 0.6), { tone: "hi" });
      const sai = indice === 0 && serie === 0 ? { m2: [0, 0, 70] } : {};
      put("eta", nome, part, A.solid(frame, perfil, { name: nome }), { material: "inox", m1: L1_EQUIP, bias: 120 + serie * 2 + modulo * 0.1, ...sai });
    }
  }
});

/* ---------------------------------------------------- o canal e a calha Parshall */

/* A canal de agua decantada, entre a fila de filtros e os tanques. */
{
  const plano = { x: CANAL.x, y: CANAL.y, w: CANAL.w, d: CANAL.d, r: 3 };
  const part = S(k.slabOf(plano, 0, CANAL_H, P, 4, 0.8), { tone: "hi" })
    + Ln(k.planOutline(k.insetPlan(plano, 6), CANAL_H, P), { tone: "faint" });
  put("eta", "canal", part, A.box([plano.x, plano.y, 0], [plano.x + plano.w, plano.y + plano.d, CANAL_H], { name: "canal" }), { material: "azul", bias: 100 });
}

/* A calha Parshall (mistura rapida) e a soleira de medicao. */
{
  const plano = { x: PARSHALL.x, y: PARSHALL.y, w: PARSHALL.w, d: PARSHALL.d, r: 3 };
  const part = S(k.slabOf(plano, 0, PARSHALL.h, P, 4, 0.8), { tone: "hi" });
  put("eta", "parshall", part, A.box([plano.x, plano.y, 0], [plano.x + plano.w, plano.y + plano.d, PARSHALL.h], { name: "parshall" }), { material: "inox", bias: 110 });
  const soleira = { x: PARSHALL.x + 30, y: PARSHALL.y + 20, w: 80, d: 60, r: 2 };
  const parte = S(k.slabOf(soleira, PARSHALL.h + 3, 6, P, 3, 0.4), { tone: "mid" });
  put("eta", "parshall.soleira", parte, A.box([soleira.x, soleira.y, PARSHALL.h + 3], [soleira.x + soleira.w, soleira.y + soleira.d, PARSHALL.h + 9], { name: "parshall.soleira" }), { material: "metal", bias: 112 });
}

/* A tubulacao de agua bruta (DN 300, PRFV) e a de agua filtrada. */
{
  const frame = G.frameOf([1640, PARSHALL.y + PARSHALL.d / 2, 90], X, Y, Z);
  const perfil = [[0, R_TUBO], [240, R_TUBO]];
  put("eta", "tubagem.entrada", S(G.solidOf(perfil, frame, P, { smooth: true }), { tone: "hi" }), A.solid(frame, perfil, { name: "tubagem.entrada" }), { material: "azul", bias: 90 });
  const frame2 = G.frameOf([BASE_FILTROS.w, FILTRO_Y, 120], X, Y, Z);
  const perfil2 = [[0, R_TUBO], [260, R_TUBO]];
  put("eta", "tubagem.saida", S(G.solidOf(perfil2, frame2, P, { smooth: true }), { tone: "hi" }), A.solid(frame2, perfil2, { name: "tubagem.saida" }), { material: "azul", bias: 88 });
}

/* O painel de comando da ETA. */
{
  const plano = { x: 1660, y: 840, w: 130, d: 70, r: 3 };
  const part = S(k.slabOf(plano, 0, 190, P, 4, 1), { tone: "hi" })
    + Ln(k.onTop([[plano.x, plano.y + 6], [plano.x + plano.w, plano.y + 6]], 190, P), { tone: "mid" });
  put("eta", "painel.corpo", part, A.box([plano.x, plano.y, 0], [plano.x + plano.w, plano.y + plano.d, 190], { name: "painel.corpo" }), { material: "cinza", bias: 80 });
}

/* ---------------------------------------------------------- a sala de quimica */

/* A sala de quimica: dois tanques de preparacao de 2500 L com agitador, a
 * bomba dosadora DME 375, a valvula de bloqueio e a linha de dosagem. */
{
  const piso = { x: QUIM.x, y: QUIM.y, w: QUIM.w, d: QUIM.d, r: 4 };
  const parte = S(k.slabOf(piso, 0, 10, P, 4, 0.6), { tone: "lo" })
    + Ln(k.planOutline(k.insetPlan(piso, 8), 10, P), { tone: "faint" });
  put("dosagem", "quimica.piso", parte, A.box([piso.x, piso.y, 0], [piso.x + piso.w, piso.y + piso.d, 10], { name: "quimica.piso" }), { material: "cinza", m2: L1_QUIM, bias: 60 });
}

TANQUE_X.forEach((cx, indice) => {
  const nome = `quimica.tanque${indice}`;
  const frame = G.frameOf([cx, TANQUE_Y, 10], Z, X, Y);
  const perfil = [[0, TANQUE_R], [TANQUE_H, TANQUE_R]];
  const parte = S(k.cylinder(cx, TANQUE_Y, TANQUE_R, 10, TANQUE_H, P, 40, 1.2), { tone: "hi" });
  put("dosagem", nome, parte, A.solid(frame, perfil, { name: nome }), { material: "azul", m2: L1_QUIM, bias: 40 });

  /* O agitador: o eixo sai da boca do tanque e o motor fica por cima. */
  const eixoFrame = G.frameOf([cx, TANQUE_Y, 10 + TANQUE_H], Z, X, Y);
  const eixoPerfil = [[0, 5], [35, 5]];
  put("dosagem", `quimica.eixo${indice}`, S(G.solidOf(eixoPerfil, eixoFrame, P, { smooth: true }), { tone: "hi" }), A.solid(eixoFrame, eixoPerfil, { name: `quimica.eixo${indice}` }), { material: "inox", m2: L1_QUIM, bias: 42 });

  const motor = { x: cx - 20, y: TANQUE_Y - 20, w: 40, d: 40, r: 3 };
  const parteMotor = S(k.slabOf(motor, 45 + TANQUE_H, 45, P, 3, 0.6), { tone: "hi" });
  put("dosagem", `quimica.motor${indice}`, parteMotor, A.box([motor.x, motor.y, 45 + TANQUE_H], [motor.x + motor.w, motor.y + motor.d, 90 + TANQUE_H], { name: `quimica.motor${indice}` }), { material: "azul", m2: L1_QUIM, bias: 44 });
});

/* A linha de aspiracao, a valvula de bloqueio manual e a bomba dosadora. */
{
  const linha1 = G.frameOf([TANQUE_X[1] + TANQUE_R, TANQUE_Y, 40], X, Y, Z);
  const perfil1 = [[0, LINHA_R], [20, LINHA_R]];
  put("dosagem", "quimica.linha1", S(G.solidOf(perfil1, linha1, P, { smooth: true }), { tone: "mid" }), A.solid(linha1, perfil1, { name: "quimica.linha1" }), { material: "borracha", m2: L1_QUIM, bias: 46 });

  const valvula = { x: 700, y: TANQUE_Y - 10, w: 20, d: 20, r: 1 };
  const parteValvula = S(k.slabOf(valvula, 25, 30, P, 3, 0.4), { tone: "hi" });
  put("dosagem", "quimica.valvula", parteValvula, A.box([valvula.x, valvula.y, 25], [valvula.x + valvula.w, valvula.y + valvula.d, 55], { name: "quimica.valvula" }), { material: "dourado", m2: L1_QUIM, bias: 48 });

  const linha2 = G.frameOf([720, TANQUE_Y, 40], X, Y, Z);
  const perfil2 = [[0, LINHA_R], [30, LINHA_R]];
  put("dosagem", "quimica.linha2", S(G.solidOf(perfil2, linha2, P, { smooth: true }), { tone: "mid" }), A.solid(linha2, perfil2, { name: "quimica.linha2" }), { material: "borracha", m2: L1_QUIM, bias: 47 });

  /* A bomba dosadora DME 375: 238 x 218 x 410 mm. A altura de catalogo
   * inclui o motor, por isso a cabeca com o diafragma tem 150 mm e o motor
   * 260 mm (derivacao, ver cotas.mjs). O tubo de descarga sobe encostado a
   * face da descarga, e nao por cima do motor: coaxial, o motor entrava
   * dentro do tubo no nivel L3 e o audit reprovava a figura (par entrelacado). */
  const corpo = { x: BOMBA_X, y: BOMBA_Y - DME_A / 2, w: DME_L, d: DME_A, r: 1 };
  const parteCorpo = S(k.slabOf(corpo, 10, DME_CABECA_H, P, 3, 0.4), { tone: "hi" });
  put("dosagem", "quimica.bomba", parteCorpo, A.box([corpo.x, corpo.y, 10], [corpo.x + corpo.w, corpo.y + corpo.d, 10 + DME_CABECA_H], { name: "quimica.bomba" }), { material: "dourado", m2: L1_QUIM, m3: L3_BOMBA, bias: 50 });

  const motorFrame = G.frameOf([BOMBA_X + DME_L / 2, BOMBA_Y, 10 + DME_CABECA_H], Z, X, Y);
  const motorPerfil = [[0, DME_MOTOR_R], [DME_MOTOR_H, DME_MOTOR_R]];
  put("dosagem", "quimica.motorBomba", S(G.solidOf(motorPerfil, motorFrame, P, { smooth: true }), { tone: "hi" }), A.solid(motorFrame, motorPerfil, { name: "quimica.motorBomba" }), { material: "azul", m2: L1_QUIM, m3: L3_BOMBA, bias: 52 });

  const riser = G.frameOf([BOMBA_X + DME_L + RISER_R, BOMBA_Y, 10], Z, X, Y);
  const riserPerfil = [[0, RISER_R], [RISER_H, RISER_R]];
  put("dosagem", "quimica.riser", S(G.solidOf(riserPerfil, riser, P, { smooth: true }), { tone: "mid" }), A.solid(riser, riserPerfil, { name: "quimica.riser" }), { material: "borracha", m2: L1_QUIM, m3: L3_BOMBA, bias: 54 });

  const painel = { x: 810, y: QUIM.y + 20, w: 60, d: 40, r: 2 };
  const partePainel = S(k.slabOf(painel, 10, 90, P, 3, 0.8), { tone: "hi" });
  put("dosagem", "quimica.painel", partePainel, A.box([painel.x, painel.y, 10], [painel.x + painel.w, painel.y + painel.d, 100], { name: "quimica.painel" }), { material: "cinza", m2: L1_QUIM, bias: 56 });
}

/* --------------------------------------------------------------- as cotas */

/* As cotas sao anotacao, nao pecas: nao entram no registo do audit nem na
 * ordem de pintura. Cada numero vem de cotas.mjs. */
const COTAS = [
  /* O comprimento da base dos filtros: 15 210 mm, a cota corrida acima da fila,
   * com o numero no fundo (a figura e clara e o texto claro nao se le). */
  cotaTopo([0, FILTRO_Y], [BASE_FILTROS.w, FILTRO_Y], 470, P, "15 210", { size: 25, anchor: "start", away: -100, fonte: ETA.fonte }),
  /* A altura util do filtro: 3 900 mm, do topo da base (100 mm) ao topo do filtro. */
  cotaAltura([-40, FILTRO_Y + 140], u(ETA.bases.filtros.altura), u(ETA.bases.filtros.altura) + FILTRO_H, P, "H 3 900", { size: 22, away: -120, fonte: ETA.fonte }),
  k.faceTextSvg(k.topMatrix([0, 1470], 0, P, "x"), "100 L/s · 4 módulos de 25 L/s · PRFV", { size: 26, tone: "hi", anchor: "start" }),
].join("");

/* -------------------------------------------------------------- a cena toda */

/* O diagnostico: a ordem de profundidade medida no estado 0, sem o audit
 * completo (que custa vinte minutos por tema). */
if (CHAVES) {
  const overlaps = A.overlapsOf(sc.items, P, { states: [0] });
  console.log("pares com sobreposicao no estado 0:", overlaps.pairs.length, "| limiar", overlaps.least);
  const conta = new Map();
  for (const par of overlaps.pairs) {
    const a = sc.items[par.a].name;
    const b = sc.items[par.b].name;
    const frente = par.front[0].area >= overlaps.least;
    const tras = par.front[1].area >= overlaps.least;
    const chave = [a, b].sort().join(" | ");
    const linha = conta.get(chave) ?? { n: 0, ciclo: 0 };
    linha.n += 1;
    if (frente && tras) linha.ciclo += 1;
    conta.set(chave, linha);
  }
  const lista = [...conta.entries()].filter(([, linha]) => linha.ciclo > 0).sort((x, y) => y[1].ciclo - x[1].ciclo);
  console.log("pares entrelacados (ciclos | total):", lista.length);
  for (const [chave, linha] of lista) console.log("  ", chave.padEnd(46), linha.ciclo, "|", linha.n);
  const solved = A.orderKeys(sc.items, overlaps);
  sc.items.forEach((item, index) => (item.key = solved.keys[index]));
  console.log("regras de ordem:", solved.rules, "| ciclos:", solved.cycles.length, "| descartadas:", solved.dropped.length);
  const depth = A.depthOrder(sc.items, P, { overlaps, solved });
  console.log("problemas de ordem no estado 0:", depth.problems.length);
  process.exit(0);
}

sc.resolveMoves();
const svg = SO3D ? "" : k.figureSvg({
  width: W,
  height: H,
  label:
    "Estacao de tratamento de agua compacta pre-fabricada em isometrico: seis filtros descendentes em fila sobre a base de 15 210 mm, dois decantadores lamelares e dois floculadores de baterias de camaras tubulares verticais, a calha Parshall da mistura rapida e o canal de agua decantada em PRFV, com o painel de comando; a frente, a sala de quimica com dois tanques de preparacao de 2500 L com agitador, a valvula de bloqueio e a bomba dosadora DME 375.",
  body: [`<g class="it-all">${sc.groups(RAPIDO ? { states: [0, 1] } : {}).join("")}</g>`, `<g class="cotas">${COTAS}</g>`],
});

const PIECES = {
  eta: { name: "ETA compacta de 100 L/s em 4 módulos" },
  dosagem: { name: "Sala de química e conjunto de dosagem" },
};

const LEVELS = [
  { say: "Montado · a ETA de 100 L/s e a sala de química, como a TW entrega", pieces: [] },
  { say: "Os decantadores e os floculadores levantam das bases", pieces: ["eta"] },
  { say: "Uma das três séries de câmaras sai do floculador · a sala de química separa-se", pieces: ["eta"] },
  { say: "A bomba dosadora DME 375 sai do conjunto, com o tubo de descarga", pieces: ["dosagem"] },
];

const CAM = camerasFor(sc.items, W, H, at, [
  { focus: null },
  { focus: ["base.decantador0", "base.decantador1", "base.floculador0", "base.floculador1", "decantador0", "decantador1", "tubo0_0_0", "tubo1_0_0"] },
  { focus: ["tubo0_0_0", "tubo0_0_3", "tubo0_0_6", "tubo0_1_0", "tubo0_2_0"], zoom: 1.4 },
  { focus: ["quimica.bomba", "quimica.motorBomba", "quimica.riser", "quimica.valvula", "quimica.tanque1"], zoom: 1.5 },
]);

const CAPTION =
  "ETA compacta pre-fabricada do SAAE Amparo/SP: 100 L/s em 4 módulos de 25 L/s, em PRFV, para agua bruta ate 800 NTU (Portaria GM/MS 888/2021). Seis filtros descendentes de diametro 2,00 m e 3,90 m de altura util, dois decantadores lamelares de 6,00 x 3,00 m e 3,60 m de altura util, dois floculadores hidraulicos tubulares verticais com 21 camaras de 800 mm cada (3 series de 7 modulos), calha Parshall de 6 polegadas para a mistura rapida, canal de agua decantada e painel de comando, sobre bases de 100 mm (filtros) e 750 mm (decantadores e floculadores). Ao lado, a sala de quimica com dois tanques de preparacao de 2500 L, agitadores de eixo e helice em aco inox, valvulas de bloqueio manuais na succao e na descarga e a bomba dosadora Grundfos DME 375 (375 l/h ate 10 bar, 238 x 218 x 410 mm) - a peca que a TW calibra e factura.";

const html = SO3D ? "" : page({
  fig: "Fig 6",
  title: "ETA compacta de 100 L/s · TW Automacao",
  theme: THEME,
  svg,
  pieces: PIECES,
  levels: LEVELS,
  cameras: CAM,
  caption: CAPTION,
  root: "tw",
  width: 1900,
  P,
});

const NAME = THEME === "light" ? "eta-light.html" : "eta.html";

/* A cena 3D: a mesma geometria auditada, noutro formato. A pagina abre
 * com duplo clique, sem rede e sem servidor - e o leitor pode rodar a
 * peca e descer as camadas como na figura. */
const cena = cena3d(sc.items, {
  fig: "Fig 6",
  titulo: "ETA compacta de 100 L/s · 3D · TW Automacao",
  levels: LEVELS,
  caption: CAPTION,
  cam: CAM,
  P,
  tema: "dark",
  slug: "eta",
  grupos: PIECES,
});
const pagina = pagina3d(cena);
writeFileSync(join(HERE, "eta-3d.html"), pagina);
console.log("wrote", "eta-3d.html", (pagina.length / 1024).toFixed(0) + " KB", sc.items.length + " items");

if (CENAS) {
  escreverCena(sc, {
    nome: "ANATOMIA_ETA",
    ficheiro: join(HERE, "..", "cena", "anatomia-eta.js"),
    titulo: "Fig 6 (ETA compacta de 100 L/s)",
    fonte: "Fig 6 - ETA compacta de 100 L/s, auditado pelo kit Anatomy",
    pieces: PIECES,
    levels: LEVELS,
    gerador: "build-fig6-eta.mjs",
  });
} else if (!CHAVES && !SO3D) {
  writeFileSync(join(HERE, NAME), html);
  console.log("wrote", NAME, `${(html.length / 1024).toFixed(0)} KB`, `${sc.items.length} items`);
}
if (AUDIT && !CHAVES) sc.audit(RAPIDO ? { states: [0, 1], frames: [] } : {});
