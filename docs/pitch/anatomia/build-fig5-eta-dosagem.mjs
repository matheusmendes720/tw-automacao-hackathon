/**
 * build-fig5-eta-dosagem.mjs - Figura 5 (Anatomy): a ETA compacta e a sala de quimica.
 *
 * Objeto: a ETA compacta de 100 L/s em 4 modulos de 25 L/s, em PRFV, com a
 * calha Parshall da mistura rapida, a sala de quimica ao lado (tanques de
 * preparo de 2500 L com agitador, bombas dosadoras DME 375 e o painel de
 * comando) e a UAP 2000 da unidade de tratamento de residuos.
 *
 * As medidas vem da literatura publica (cotas.mjs). O invólucro do modulo nao
 * tem planta publica - os cadernos remetem as dimensoes para o projeto
 * executivo da contratada - e por isso sai do volume de floculacao, que se
 * deriva de 25 L/s e 20 min. A derivacao esta declarada no dossie.
 *
 * Camadas de drill-down:
 *   L0  montado          -> a ETA e a sala de quimica, como a TW entrega
 *   L1  o modulo separa  -> um modulo levanta-se dos outros tres
 *   L2  o modulo abre    -> a tampa sobe: floculacao, decantacao e filtracao
 *   L3  a quimica abre   -> o conjunto de dosagem abre e a porta do quadro dobra
 *
 * Escala: 1 unidade = 50 mm (a ETA e uma planta de 100 L/s, muito maior que
 * as outras figuras; cotas.mjs tem a escala de cada uma).
 *
 * Uso: node docs/pitch/anatomia/build-fig5-eta-dosagem.mjs [--light] [--audit]
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { A, Dots, G, Ln, S, camerasFor, cotaAltura, cotaTopo, k, page, pathOf, scene } from "./tw-kit.mjs";
import { folha, macaco, perfilFolha, referencial, referencialMacaco } from "./dobra.mjs";
import { DME_375, ETA_COMPACTA, ESCALA, PARSHALL_ASTM, TANQUE_PREPARO, UAP_2000, VOLUME_FLOCULACAO, uEm } from "./cotas.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const THEME = process.argv.includes("--light") ? "light" : "dark";
const AUDIT = process.argv.includes("--audit");

const W = 1560;
const H = 820;

const ETA = ETA_COMPACTA;
/* A escala desta figura: 1 unidade = 50 mm. */
const u = (mm) => uEm(mm, ESCALA.eta);
const m = (metros) => uEm(metros * 1000, ESCALA.eta);

/* ------------------------------------------------------------ as medidas */

/* O volume de floculacao de um modulo: 25 L/s durante 20 min (o minimo do
 * caderno). Daqui sai a area de floculacao, com a altura util declarada. */
const ALTURA_UTIL = 3.0;                        // m   [inferencia]
const VOL_FLOC = VOLUME_FLOCULACAO / 1000;      // m³  = 30
const AREA_FLOC = VOL_FLOC / ALTURA_UTIL;       // m²  = 10
/* As quatro camaras de floculacao por modulo (o outro caderno publica "04
 * camaras por unidade", em formato retangular). */
const CELAS_FLOC = 4;
/* O invólucro do modulo: a area de floculacao ocupa 10 m² e o resto e a
 * decantacao e a filtracao. */
const LARG_MODULO = m(8);
const PROF_MODULO = m(4);
const ALT_MODULO = m(3.3);          // 3 m utiles + 0,3 de folga
const ESPESSURA_PAREDE = m(0.2);
const Z_BASE = m(0.2);             // a base de concreto
const Z_PISO = Z_BASE + m(0.2);    // o piso do modulo
const Z_TAMPA = Z_BASE + ALT_MODULO;

const N_MODULOS = ETA.modulos;
const PASSO_MODULO = LARG_MODULO + m(1);
const X_INICIO = m(1);
const Y_MODULO = m(1.5);

/* A etapa que abre e o modulo do fim da linha (o mais perto da camara). */
const INDICE_ABRE = N_MODULOS - 1;
const X_ABRE = X_INICIO + INDICE_ABRE * PASSO_MODULO;

/* As areas internas do modulo, em metros a partir do canto. */
const FLOC_L = 5.0, FLOC_P = 2.0;               // 10 m² = 4 camaras
const DEC_L = 1.4;                              // a decantacao
const FILT_L = 1.6;                             // os dois filtros
const CELA_L = FLOC_L / CELAS_FLOC;

/* A sala de quimica. */
const X_QUIMICA = X_INICIO + N_MODULOS * PASSO_MODULO + m(1.5);
const X_TANQUES = X_QUIMICA + m(1);
const X_SKID = X_QUIMICA + m(5);
const X_PAINEL = X_QUIMICA + m(10.5);
const X_UAP = X_QUIMICA + m(13);
const Y_QUIMICA = m(1);
const R_TANQUE = u(TANQUE_PREPARO.volume ? 1400 : 1400) / 2;   // o catalogo da UAP e do DME; o tanque de preparo deriva do volume
const ALT_TANQUE = m(1.63);                    // 2500 L num cilindro de Ø1400 [inferencia]
const H_TANQUES = m(3.3);                     // o topo da plataforma

/* ------------------------------------------------------------------ o mapa */

const P = k.fitProjection(
  [...k.boxCorners({ x: -m(3), y: 0, w: m(58), d: m(5.5) }, 0, m(2.6)), [X_UAP, m(2), m(1.4)]],
  W,
  H,
  { pad: 40, azimuth: 34, elevation: 25 },
);
const at = (point) => k.iso(point, P);

/* A cor de cada peca: a paleta e a da cena 3D (ver tw-kit.mjs).
 *
 * Os tanques de PRFV e os de polipropileno sao cinzentos por especificacao; o
 * que da cor a figura sao os motores, os instrumentos e o inox. */
const MATERIAIS = {
  "base.concreto": "cinza",
  "base.plataforma": "metal",
  "parshall.fundo": "inox",
  "parshall.parede": "inox",
  "parshall.misturador": "metal",
  "parshall.motor": "azul",
  "modulo.corpo": "cinza",
  "modulo.tampa": "cinza",
  "modulo.parede": "cinza",
  "modulo.piso": "cinza",
  "modulo.chicana": "inox",
  "modulo.lamina": "inox",
  "modulo.filtro.gravel": "cinza",
  "modulo.filtro.areia": "dourado",
  "modulo.filtro.antracito": "preto",
  "modulo.passarela": "metal",
  "modulo.hatch": "inox",
  "tanque.corpo": "cinza",
  "tanque.agitador": "inox",
  "tanque.motor": "azul",
  "skid.base": "metal",
  "skid.bomba": "azul",
  "skid.linha": "inox",
  "skid.valvula": "dourado",
  "quadro.corpo": "cinza",
  "quadro.porta": "cinza",
  "quadro.dobradica": "inox",
  "quadro.ihm": "azul",
  "uap.corpo": "cinza",
  "uap.bomba": "azul",
};

const sc = scene({ width: W, height: H, P, pieces: {}, levels: [], orders: ["parshall", "modulos", "quimica", "quadro", "utr"], materials: MATERIAIS });
const put = sc.put;

/* Os movimentos por camada. */
const L1_MODULO = [0, 0, 30];
const L2_TAMPA = [0, 0, 34];
const L3_TANQUE = [0, 0, 26];
const L3_AGITADOR = [0, 0, 34];
const L3_BOMBA = [0, 0, 0];

/* --------------------------------------------------------------- a base */

{
  const baseEta = { x: -m(3), y: m(1), w: X_QUIMICA - m(4.5) - (-m(3)), d: m(5.5), r: 1 };
  const part = S(k.slabOf(baseEta, 0, Z_BASE, P, 4, 0.6), { tone: "lo" })
    + Ln(k.planOutline(k.insetPlan(baseEta, 4), Z_BASE, P), { tone: "faint" });
  put("base", "base.concreto", part, A.box([baseEta.x, baseEta.y, 0], [baseEta.x + baseEta.w, baseEta.y + baseEta.d, Z_BASE], { name: "base.concreto" }), { material: "cinza", bias: 200 });

  const baseQuimica = { x: X_QUIMICA - m(0.6), y: m(1), w: m(17), d: m(5.5), r: 1 };
  const partQ = S(k.slabOf(baseQuimica, 0, Z_BASE, P, 4, 0.6), { tone: "lo" })
    + Ln(k.planOutline(k.insetPlan(baseQuimica, 4), Z_BASE, P), { tone: "faint" });
  put("base", "base.concreto2", partQ, A.box([baseQuimica.x, baseQuimica.y, 0], [baseQuimica.x + baseQuimica.w, baseQuimica.y + baseQuimica.d, Z_BASE], { name: "base.concreto2" }), { material: "cinza", bias: 200 });
}

/* --------------------------------------------- a calha Parshall (mistura) */

{
  const x0 = -m(2);
  const comprimento = m(1.372);      // a dimensao A da ASTM D1941
  const largura = m(1);
  const y0 = m(2.2);

  const fundo = { x: x0, y: y0, w: comprimento, d: largura, r: 0.6 };
  const partFundo = S(k.slabOf(fundo, Z_BASE, m(0.2), P, 4, 0.4), { tone: "lo" });
  put("parshall", "parshall.fundo", partFundo, A.box([fundo.x, fundo.y, Z_BASE], [fundo.x + fundo.w, fundo.y + fundo.d, Z_BASE + m(0.2)], { name: "parshall.fundo" }), { material: "inox", bias: 150 });

  [ { y: y0, d: m(0.15) }, { y: y0 + largura - m(0.15), d: m(0.15) } ].forEach((parede, indice) => {
    const plan = { x: x0, y: parede.y, w: comprimento, d: parede.d, r: 0.4 };
    const part = S(k.slabOf(plan, Z_BASE + m(0.2), m(1), P, 4, 0.4), { tone: "mid" });
    put("parshall", `parshall.parede${indice}`, part, A.box([plan.x, plan.y, Z_BASE + m(0.2)], [plan.x + plan.w, plan.y + plan.d, Z_BASE + m(1.2)], { name: `parshall.parede.${indice}` }), { material: "inox", bias: 152 });
  });

  /* O misturador: redutor e motor sobre a parede, como na calha de campo. */
  const misturador = { x: x0 + m(0.3), y: y0, w: m(0.5), d: m(0.4), r: 0.4 };
  const partMisturador = S(k.slabOf(misturador, Z_BASE + m(1.2), m(0.3), P, 4, 0.3), { tone: "hi" });
  put("parshall", "parshall.misturador", partMisturador, A.box([misturador.x, misturador.y, Z_BASE + m(1.2)], [misturador.x + misturador.w, misturador.y + misturador.d, Z_BASE + m(1.5)], { name: "parshall.misturador" }), { material: "metal", bias: 154 });

  const motorFrame = G.frameOf([misturador.x + m(0.25), misturador.y + m(0.2), Z_BASE + m(1.5)], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  const motorPerfil = [ [0, m(0.15)], [m(0.4), m(0.15)] ];
  put("parshall", "parshall.motor", S(G.solidOf(motorPerfil, motorFrame, P, { smooth: true }), { tone: "mid" }), A.solid(motorFrame, motorPerfil, { name: "parshall.motor" }), { material: "azul", bias: 156 });
}

/* ------------------------------------------------------- os modulos da ETA */

const MODULOS = [];

for (let indice = 0; indice < N_MODULOS; indice += 1) {
  const x = X_INICIO + indice * PASSO_MODULO;
  const y = Y_MODULO;
  const abre = indice === INDICE_ABRE;
  const nome = `modulo${indice + 1}`;
  MODULOS.push(nome);

  if (!abre) {
    /* Modulo fechado: um bloco de PRFV com a tampa por cima. */
    const corpo = { x, y, w: LARG_MODULO, d: PROF_MODULO, r: 1 };
    const partCorpo = S(k.slabOf(corpo, Z_BASE, ALT_MODULO - m(0.2), P, 4, 0.8), { tone: "lo" })
      + Ln(k.planOutline(k.insetPlan(corpo, 4), Z_BASE + ALT_MODULO - m(0.2), P), { tone: "faint" });
    put("modulos", `${nome}.corpo`, partCorpo, A.box([corpo.x, corpo.y, Z_BASE], [corpo.x + corpo.w, corpo.y + corpo.d, Z_TAMPA - m(0.2)], { name: `${nome}.corpo` }), { material: "cinza", bias: 20 });

    const tampa = { x, y, w: LARG_MODULO, d: PROF_MODULO, r: 1 };
    const partTampa = S(k.slabOf(tampa, Z_TAMPA - m(0.2), m(0.2), P, 4, 0.4), { tone: "hi" })
      + Ln(k.planOutline(k.insetPlan(tampa, 4), Z_TAMPA, P), { tone: "faint" });
    put("modulos", `${nome}.tampa`, partTampa, A.box([tampa.x, tampa.y, Z_TAMPA - m(0.2)], [tampa.x + tampa.w, tampa.y + tampa.d, Z_TAMPA], { name: `${nome}.tampa` }), { material: "cinza", bias: 22 });

    const etiqueta = k.faceTextSvg(k.topMatrix(at([x + LARG_MODULO * 0.5, y + PROF_MODULO * 0.72]), Z_TAMPA, P, "x"), `MODULO ${indice + 1}`, { size: 7, tone: "lo", anchor: "middle" });
    put("modulos", `${nome}.etiqueta`, etiqueta, null, { material: "preto", bias: 24 });
    continue;
  }

  /* O modulo que abre: piso, quatro paredes, tampa e o processo lá dentro. */
  const piso = { x, y, w: LARG_MODULO, d: PROF_MODULO, r: 1 };
  const partPiso = S(k.slabOf(piso, Z_BASE, m(0.2), P, 4, 0.4), { tone: "lo" });
  put("modulos", `${nome}.piso`, partPiso, A.box([piso.x, piso.y, Z_BASE], [piso.x + piso.w, piso.y + piso.d, Z_PISO], { name: `${nome}.piso` }), { material: "cinza", bias: 10 });

  const paredes = [
    { x, y, w: LARG_MODULO, d: ESPESSURA_PAREDE },
    { x, y: y + PROF_MODULO - ESPESSURA_PAREDE, w: LARG_MODULO, d: ESPESSURA_PAREDE },
    { x, y: y + ESPESSURA_PAREDE, w: ESPESSURA_PAREDE, d: PROF_MODULO - ESPESSURA_PAREDE * 2 },
    { x: x + LARG_MODULO - ESPESSURA_PAREDE, y: y + ESPESSURA_PAREDE, w: ESPESSURA_PAREDE, d: PROF_MODULO - ESPESSURA_PAREDE * 2 },
  ];
  paredes.forEach((parede, indiceParede) => {
    const plan = { ...parede, r: 0.5 };
    const part = S(k.slabOf(plan, Z_PISO, ALT_MODULO - m(0.5), P, 4, 0.5), { tone: "lo" });
    put("modulos", `${nome}.parede${indiceParede}`, part, A.box([plan.x, plan.y, Z_PISO], [plan.x + plan.w, plan.y + plan.d, Z_TAMPA - m(0.2)], { name: `${nome}.parede.${indiceParede}` }), { material: "cinza", bias: 12 + indiceParede });
  });

  /* A tampa: e o que sobe na camada 2 e descobre o processo. */
  const tampa = { x, y, w: LARG_MODULO, d: PROF_MODULO, r: 1 };
  const partTampa = S(k.slabOf(tampa, Z_TAMPA - m(0.2), m(0.2), P, 4, 0.4), { tone: "hi" })
    + Ln(k.planOutline(k.insetPlan(tampa, 4), Z_TAMPA, P), { tone: "faint" });
  put("modulos", `${nome}.tampa`, partTampa, A.box([tampa.x, tampa.y, Z_TAMPA - m(0.2)], [tampa.x + tampa.w, tampa.y + tampa.d, Z_TAMPA], { name: `${nome}.tampa` }), { material: "cinza", m2: L2_TAMPA, bias: 16 });

  const etiqueta = k.faceTextSvg(k.topMatrix(at([x + LARG_MODULO * 0.5, y + PROF_MODULO * 0.72]), Z_TAMPA, P, "x"), "MODULO 4", { size: 7, tone: "lo", anchor: "middle" });
  put("modulos", `${nome}.etiqueta`, etiqueta, null, { material: "preto", m2: L2_TAMPA, bias: 18 });

  /* --- a floculacao: 4 camaras separadas por chicanas verticais --- */
  for (let cela = 1; cela < CELAS_FLOC; cela += 1) {
    const chicana = { x: x + m(CELA_L * cela), y: y + ESPESSURA_PAREDE, w: m(0.1), d: m(FLOC_P), r: 0.3 };
    const part = S(k.slabOf(chicana, Z_PISO, m(2.6), P, 4, 0.3), { tone: "hi" });
    put("modulos", `${nome}.chicana${cela}`, part, A.box([chicana.x, chicana.y, Z_PISO], [chicana.x + chicana.w, chicana.y + chicana.d, Z_PISO + m(2.6)], { name: `${nome}.chicana.${cela}` }), { material: "inox", bias: 30 + cela });
  }

  /* --- a decantacao de alta taxa: placas laminares a 60 graus --- */
  const laminaComp = u(ETA.placa);
  const laminaAng = (60 * Math.PI) / 180;
  const laminaDy = laminaComp * Math.cos(laminaAng);
  const laminaDz = laminaComp * Math.sin(laminaAng);
  const laminaEsp = m(ETA.laminas);
  const laminaX = x + m(FLOC_L) + m(0.1);
  const laminaY = y + m(0.6);
  const laminaZ = Z_PISO + m(0.1);
  let laminaSvg = "";
  for (let placa = 0; placa < 15; placa += 1) {
    const px = laminaX + placa * m(0.075);
    const corners = [
      [px, laminaY, laminaZ],
      [px, laminaY + laminaDy, laminaZ + laminaDz],
      [px + laminaEsp, laminaY + laminaDy, laminaZ + laminaDz],
      [px + laminaEsp, laminaY, laminaZ],
    ].map((ponto) => at(ponto));
    laminaSvg += Ln(pathOf(corners, true), { tone: "lo" });
  }
  put("modulos", `${nome}.laminas`, laminaSvg, A.box([laminaX, laminaY, laminaZ], [laminaX + 15 * m(0.075), laminaY + laminaDy, laminaZ + laminaDz], { name: `${nome}.laminas` }), { material: "inox", bias: 40 });

  /* --- a filtracao descendente: leito duplo (areia + antracito) sobre seixos --- */
  const divisor = { x: x + m(FLOC_L + DEC_L), y: y + ESPESSURA_PAREDE, w: ESPESSURA_PAREDE, d: PROF_MODULO - ESPESSURA_PAREDE * 2, r: 0.5 };
  const partDivisor = S(k.slabOf(divisor, Z_PISO, ALT_MODULO - m(0.5), P, 4, 0.4), { tone: "lo" });
  put("modulos", `${nome}.divisor`, partDivisor, A.box([divisor.x, divisor.y, Z_PISO], [divisor.x + divisor.w, divisor.y + divisor.d, Z_TAMPA - m(0.2)], { name: `${nome}.divisor` }), { material: "cinza", bias: 44 });

  const separador = { x: x + m(FLOC_L + DEC_L) + ESPESSURA_PAREDE, y: y + PROF_MODULO * 0.5 - m(0.1), w: m(FILT_L) - ESPESSURA_PAREDE, d: m(0.2), r: 0.3 };
  const partSeparador = S(k.slabOf(separador, Z_PISO, ALT_MODULO - m(0.5), P, 4, 0.4), { tone: "lo" });
  put("modulos", `${nome}.separador`, partSeparador, A.box([separador.x, separador.y, Z_PISO], [separador.x + separador.w, separador.y + separador.d, Z_TAMPA - m(0.2)], { name: `${nome}.separador` }), { material: "cinza", bias: 45 });

  const leitos = [
    { nome: "seixos", z0: Z_PISO, z1: Z_PISO + m(0.2), material: "cinza" },
    { nome: "areia", z0: Z_PISO + m(0.2), z1: Z_PISO + m(0.8), material: "dourado" },
    { nome: "antracito", z0: Z_PISO + m(0.8), z1: Z_PISO + m(1.4), material: "preto" },
  ];
  [ { y: y + ESPESSURA_PAREDE + m(0.1), d: PROF_MODULO * 0.5 - m(0.3) }, { y: y + PROF_MODULO * 0.5 + m(0.2), d: PROF_MODULO * 0.5 - m(0.3) } ].forEach((filtro, indiceFiltro) => {
    leitos.forEach((leito, indiceLeito) => {
      const plan = { x: x + m(FLOC_L + DEC_L) + ESPESSURA_PAREDE + m(0.1), y: filtro.y, w: m(FILT_L) - ESPESSURA_PAREDE - m(0.2), d: filtro.d, r: 0.4 };
      const part = S(k.slabOf(plan, leito.z0, leito.z1 - leito.z0, P, 4, 0.3), { tone: indiceLeito === 1 ? "hi" : "lo" });
      put("modulos", `${nome}.filtro${indiceFiltro + 1}.${leito.nome}`, part, A.box([plan.x, plan.y, leito.z0], [plan.x + plan.w, plan.y + plan.d, leito.z1], { name: `${nome}.filtro${indiceFiltro + 1}.${leito.nome}` }), { material: leito.material, bias: 50 + indiceFiltro * 3 + indiceLeito });
    });
  });

  /* As bocas de visita dos filtros, na tampa (Ø500). */
  const pontosHatch = [];
  [ 0, 1 ].forEach((indiceFiltro) => {
    const centro = [
      x + m(FLOC_L + DEC_L) + m(FILT_L * 0.5),
      y + PROF_MODULO * (0.25 + indiceFiltro * 0.5),
    ];
    for (let ponto = 0; ponto < 12; ponto += 1) {
      const angulo = (ponto / 12) * Math.PI * 2;
      pontosHatch.push(at([
        centro[0] + (u(ETA.visitaFiltro) / 2) * Math.cos(angulo),
        centro[1] + (u(ETA.visitaFiltro) / 2) * Math.sin(angulo),
        Z_TAMPA,
      ]));
    }
  });
  put("modulos", `${nome}.hatch`, Dots(pontosHatch, { size: 1.2, tone: "lo" }), A.box([x + m(FLOC_L + DEC_L), y, Z_TAMPA], [x + m(FLOC_L + DEC_L + FILT_L), y + PROF_MODULO, Z_TAMPA], { name: `${nome}.hatch` }), { material: "inox", m2: L2_TAMPA, bias: 60 });
}

/* A passarela sobre os modulos fechados (600 mm, a largura minima da
 * especificacao). O modulo que abre fica sem passarela: e o que esta em
 * manutencao. */
{
  const comprimento = PASSO_MODULO * (N_MODULOS - 1) - m(1);
  const passarela = { x: X_INICIO, y: Y_MODULO, w: comprimento, d: m(ETA.passarela) / 1000 * 1000 / 1000 * 20, r: 0.4 };
  passarela.d = u(ETA.passarela);
  const part = S(k.slabOf(passarela, Z_TAMPA, m(0.1), P, 4, 0.3), { tone: "hi" });
  put("modulos", "modulos.passarela", part, A.box([passarela.x, passarela.y, Z_TAMPA], [passarela.x + passarela.w, passarela.y + passarela.d, Z_TAMPA + m(0.1)], { name: "modulos.passarela" }), { material: "metal", bias: 70 });
}

/* ---------------------------------------------------- a sala de quimica */

{
  /* A plataforma dos tanques de preparo. */
  const plataforma = { x: X_TANQUES - m(0.5), y: m(1), w: m(3), d: m(4.4), r: 0.6 };
  const partPlataforma = S(k.slabOf(plataforma, Z_BASE, H_TANQUES - Z_BASE, P, 4, 0.5), { tone: "lo" });
  put("quimica", "tanques.plataforma", partPlataforma, A.box([plataforma.x, plataforma.y, Z_BASE], [plataforma.x + plataforma.w, plataforma.y + plataforma.d, H_TANQUES], { name: "tanques.plataforma" }), { material: "metal", bias: 80 });

  /* Os dois tanques de preparo de 2500 L, com o agitador em cima. */
  [ { y: m(1.6), nome: "A" }, { y: m(3.4), nome: "B" } ].forEach((tanque) => {
    const centro = [X_TANQUES + m(1), tanque.y];
    const frame = G.frameOf([centro[0], centro[1], H_TANQUES], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
    const perfil = [ [0, R_TANQUE], [ALT_TANQUE, R_TANQUE] ];
    const part = S(G.solidOf(perfil, frame, P, { smooth: true }), { tone: "mid" })
      + Ln(G.ribsOf(frame, 4, ALT_TANQUE - m(0.2), R_TANQUE, 5, P, { seams: true }), { tone: "faint" });
    put("quimica", `tanque.${tanque.nome}`, part, A.solid(frame, perfil, { name: `tanque.${tanque.nome}` }), { material: "cinza", m3: L3_TANQUE, bias: 82 });

    const motorFrame = G.frameOf([centro[0], centro[1], H_TANQUES + ALT_TANQUE], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
    const motorPerfil = [ [0, m(0.15)], [m(0.4), m(0.15)] ];
    const partMotor = S(G.solidOf(motorPerfil, motorFrame, P, { smooth: true }), { tone: "hi" });
    put("quimica", `tanque.${tanque.nome}.agitador`, partMotor, A.solid(motorFrame, motorPerfil, { name: `tanque.${tanque.nome}.agitador` }), { material: "inox", m3: L3_AGITADOR, bias: 84 });
  });

  /* O skid de dosagem: base, bombas, linhas e valvulas de bloqueio. */
  const skid = { x: X_SKID, y: m(1), w: m(4), d: m(4.4), r: 0.6 };
  const partSkid = S(k.slabOf(skid, Z_BASE, m(0.2), P, 4, 0.4), { tone: "lo" });
  put("quimica", "skid.base", partSkid, A.box([skid.x, skid.y, Z_BASE], [skid.x + skid.w, skid.y + skid.d, Z_BASE + m(0.2)], { name: "skid.base" }), { material: "metal", bias: 86 });

  [ { y: m(1.6), nome: "A" }, { y: m(3.4), nome: "B" } ].forEach((bomba, indice) => {
    const x = X_SKID + m(0.6);
    const y = bomba.y;
    const corpo = { x, y: y - m(0.11), w: u(DME_375.A), d: u(DME_375.B), r: 0.3 };
    const partCorpo = S(k.slabOf(corpo, Z_BASE + m(0.2), u(DME_375.C), P, 4, 0.3), { tone: "hi" });
    put("quimica", `bomba.${bomba.nome}`, partCorpo, A.box([corpo.x, corpo.y, Z_BASE + m(0.2)], [corpo.x + corpo.w, corpo.y + corpo.d, Z_BASE + m(0.2) + u(DME_375.C)], { name: `bomba.${bomba.nome}` }), { material: "azul", m3: L3_BOMBA, bias: 88 + indice });

    /* A sucção: da saida do tanque ate a bomba. */
    const sucFrame = G.frameOf([X_TANQUES + m(1) + R_TANQUE, y, Z_BASE + m(0.6)], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
    const sucPerfil = [ [0, m(0.05)], [x - (X_TANQUES + m(1) + R_TANQUE), m(0.05)] ];
    put("quimica", `bomba.${bomba.nome}.sucao`, S(G.solidOf(sucPerfil, sucFrame, P, { smooth: true }), { tone: "mid" }), A.solid(sucFrame, sucPerfil, { name: `bomba.${bomba.nome}.sucao` }), { material: "inox", bias: 90 + indice });

    /* A descarga: sobe ate o colector, com a valvula de bloqueio pelo meio. */
    const alturaColetor = Z_BASE + m(1.6);
    const dscFrame = G.frameOf([x + m(0.12), y, Z_BASE + m(0.2) + u(DME_375.C)], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
    const dscPerfil = [ [0, m(0.05)], [alturaColetor - (Z_BASE + m(0.2) + u(DME_375.C)), m(0.05)] ];
    put("quimica", `bomba.${bomba.nome}.descarga`, S(G.solidOf(dscPerfil, dscFrame, P, { smooth: true }), { tone: "mid" }), A.solid(dscFrame, dscPerfil, { name: `bomba.${bomba.nome}.descarga` }), { material: "inox", bias: 92 + indice });

    const valvula = { x: x - m(0.08), y: y - m(0.08), w: m(0.32), d: m(0.32), r: 0.2 };
    const partValvula = S(k.slabOf(valvula, Z_BASE + m(0.9), m(0.2), P, 4, 0.2), { tone: "hi" });
    put("quimica", `bomba.${bomba.nome}.valvula`, partValvula, A.box([valvula.x, valvula.y, Z_BASE + m(0.9)], [valvula.x + valvula.w, valvula.y + valvula.d, Z_BASE + m(1.1)], { name: `bomba.${bomba.nome}.valvula` }), { material: "dourado", bias: 94 + indice });
  });

  /* O colector de descarga, com flange nas pontas. */
  const colFrame = G.frameOf([X_SKID + m(0.72), m(1.2), Z_BASE + m(1.6)], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
  const colPerfil = [ [0, m(0.06)], [m(2.6), m(0.06)] ];
  put("quimica", "skid.coletor", S(G.solidOf(colPerfil, colFrame, P, { smooth: true }), { tone: "mid" }), A.solid(colFrame, colPerfil, { name: "skid.coletor" }), { material: "inox", bias: 96 });

  [ 0, 1 ].forEach((ponto) => {
    const flangeFrame = G.frameOf([X_SKID + m(0.72), m(1.2) + ponto * m(2.6), Z_BASE + m(1.6)], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
    const flangePerfil = [ [0, m(0.11)], [m(0.04), m(0.11)] ];
    put("quimica", `skid.flange${ponto}`, S(G.solidOf(flangePerfil, flangeFrame, P, { smooth: true }), { tone: "hi" }), A.solid(flangeFrame, flangePerfil, { name: `skid.flange.${ponto}` }), { material: "inox", bias: 97 + ponto });
  });
}

/* ------------------------------------------- o quadro de comando (com porta) */

let CFG_PORTA = null;

{
  const x = X_PAINEL;
  const y = Y_QUIMICA;
  const w = m(1.75);
  const d = m(0.6);
  const h = m(2.2);
  const espessura = m(0.1);

  const fundo = { x, y, w, d: espessura, r: 0.4 };
  put("quadro", "quadro.fundo", S(k.slabOf(fundo, espessura, h - espessura * 2, P, 4, 0.4), { tone: "lo" }), A.box([fundo.x, fundo.y, espessura], [fundo.x + fundo.w, fundo.y + fundo.d, h - espessura], { name: "quadro.fundo" }), { material: "cinza", bias: 100 });

  [ { x }, { x: x + w - espessura } ].forEach((lado, indice) => {
    const plan = { x: lado.x, y: y + espessura, w: espessura, d: d - espessura, r: 0.4 };
    put("quadro", `quadro.lado${indice}`, S(k.slabOf(plan, espessura, h - espessura * 2, P, 4, 0.4), { tone: "lo" }), A.box([plan.x, plan.y, espessura], [plan.x + plan.w, plan.y + plan.d, h - espessura], { name: `quadro.lado.${indice}` }), { material: "cinza", bias: 101 + indice });
  });

  const tampo = { x: x + espessura, y: y + espessura, w: w - espessura * 2, d: d - espessura, r: 0.4 };
  put("quadro", "quadro.tampo", S(k.slabOf(tampo, h - espessura, espessura, P, 4, 0.4), { tone: "mid" }), A.box([tampo.x, tampo.y, h - espessura], [tampo.x + tampo.w, tampo.y + tampo.d, h], { name: "quadro.tampo" }), { material: "cinza", bias: 103 });

  const base = { x, y, w, d, r: 0.4 };
  put("quadro", "quadro.base", S(k.slabOf(base, 0, espessura, P, 4, 0.4), { tone: "lo" }), A.box([base.x, base.y, 0], [base.x + base.w, base.y + base.d, espessura], { name: "quadro.base" }), { material: "cinza", bias: 104 });

  /* O IHM e o CLP, na parede do fundo (a porta aberta mostra-os). */
  const ihm = { x: x + m(0.4), y: y + espessura, w: m(0.55), d: m(0.12), r: 0.3 };
  const partIhm = S(k.slabOf(ihm, m(1.1), m(0.5), P, 4, 0.3), { tone: "hi" })
    + k.faceTextSvg(k.sideMatrix(at([ihm.x + m(0.08), ihm.y + ihm.d]), m(1.35), P, "left"), "IHM", { size: 3, tone: "lo" });
  put("quadro", "quadro.ihm", partIhm, A.box([ihm.x, ihm.y, m(1.1)], [ihm.x + ihm.w, ihm.y + ihm.d, m(1.6)], { name: "quadro.ihm" }), { material: "azul", bias: 106 });

  /* A porta: uma folha que roda em torno do eixo das dobradicas. A geometria
   * vive em dobra.mjs (o gerador faz o desenho e a pagina redesenha-o a cada
   * quadro da animacao). */
  CFG_PORTA = {
    eixo: [x, y + d],
    z0: espessura,
    comprimento: w - m(0.1),
    dafolga: m(0.05),
    espessura: m(0.04),
    altura: h - m(0.2),
    distancia: w - m(0.45),
    alturaMacaco: m(1.1),
    raioMacaco: m(0.08),
    comprimentoMacaco: m(0.08),
    salto: m(0.02),
    P,
  };
  const PORTA = referencial(CFG_PORTA, 0);
  const PERFIL = perfilFolha(CFG_PORTA);
  put("quadro", "quadro.porta", folha(CFG_PORTA, 0), A.prism(PORTA, PERFIL, 0, CFG_PORTA.altura, { name: "quadro.porta" }), { material: "cinza", bias: 110 });

  const macacoFrame = referencialMacaco(CFG_PORTA, 0);
  put("quadro", "quadro.manopla", macaco(CFG_PORTA, 0), A.solid(macacoFrame, [ [0, CFG_PORTA.raioMacaco], [CFG_PORTA.comprimentoMacaco, CFG_PORTA.raioMacaco] ], { name: "quadro.manopla" }), { material: "dourado", bias: 112 });

  const eixoDobradica = G.frameOf(CFG_PORTA.eixo, [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  [ [m(0.3), m(0.45)], [m(1.5), m(1.65)] ].forEach((altura, indice) => {
    const perfil = [ [altura[0], m(0.03)], [altura[1], m(0.03)] ];
    put("quadro", `quadro.dobradica${indice}`, S(G.solidOf(perfil, eixoDobradica, P, { smooth: true }), { tone: "hi" }), A.solid(eixoDobradica, perfil, { name: `quadro.dobradica.${indice}` }), { material: "inox", bias: 108 + indice });
  });
}

/* ------------------------------------------------------ a UAP 2000 (UTR) */

{
  const x = X_UAP;
  const y = m(2.4);
  const r = u(UAP_2000.diametro) / 2;
  const h = u(UAP_2000.altura);

  const frame = G.frameOf([x + r, y, Z_BASE], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  const perfil = [ [0, r], [h, r] ];
  const part = S(G.solidOf(perfil, frame, P, { smooth: true }), { tone: "mid" })
    + Ln(G.ribsOf(frame, 4, h - m(0.2), r, 5, P, { seams: true }), { tone: "faint" });
  put("utr", "uap.corpo", part, A.solid(frame, perfil, { name: "uap.corpo" }), { material: "cinza", bias: 120 });

  /* A bomba dosadora da UAP, em cima do deposito. */
  const bombaFrame = G.frameOf([x + r, y, Z_BASE + h], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
  const bombaPerfil = [ [0, m(0.15)], [m(0.35), m(0.15)] ];
  put("utr", "uap.bomba", S(G.solidOf(bombaPerfil, bombaFrame, P, { smooth: true }), { tone: "hi" }), A.solid(bombaFrame, bombaPerfil, { name: "uap.bomba" }), { material: "azul", bias: 122 });
}

/* --------------------------------------------------------------- as cotas */

const COTAS = [
  cotaTopo([X_INICIO, Y_MODULO + PROF_MODULO + m(0.6)], [X_INICIO + PASSO_MODULO * N_MODULOS - m(1), Y_MODULO + PROF_MODULO + m(0.6)], Z_BASE, P, `${ETA.modulos} × ${ETA.vazaoModulo} L/s · ${ETA.vazaoTotal} L/s`, { size: 8, anchor: "middle" }),
  cotaTopo([-m(2), m(1.9)], [-m(2) + m(1.372), m(1.9)], Z_BASE + m(1.2), P, "1372", { size: 5 }),
  cotaTopo([X_INICIO + m(2), Y_MODULO], [X_INICIO + m(2), Y_MODULO + u(ETA.passarela)], Z_TAMPA + m(0.1), P, "600", { size: 5, along: "y" }),
  cotaTopo([X_ABRE + m(FLOC_L + DEC_L + FILT_L * 0.5) - u(ETA.visitaFiltro) / 2, Y_MODULO + PROF_MODULO * 0.25], [X_ABRE + m(FLOC_L + DEC_L + FILT_L * 0.5) + u(ETA.visitaFiltro) / 2, Y_MODULO + PROF_MODULO * 0.25], Z_TAMPA, P, "Ø500", { size: 5 }),
  cotaTopo([X_UAP, m(1.3)], [X_UAP + u(UAP_2000.comprimento), m(1.3)], Z_BASE, P, "A 2070", { size: 5 }),
  k.faceTextSvg(k.topMatrix(at([X_TANQUES + m(1), m(4.6)]), H_TANQUES, P, "x"), "2500 L", { size: 6, tone: "lo", anchor: "middle" }),
  k.faceTextSvg(k.topMatrix(at([X_UAP + u(UAP_2000.comprimento) * 0.5, m(3.9)]), Z_BASE, P, "x"), "Ø1400 · 2000 L", { size: 5, tone: "lo", anchor: "middle" }),
  k.faceTextSvg(k.topMatrix(at([X_SKID + m(2), m(4.6)]), Z_BASE + m(0.2), P, "x"), "DME 375 · 238 × 218 × 410", { size: 5, tone: "lo", anchor: "middle" }),
].join("");

/* -------------------------------------------------------------- a cena toda */

sc.resolveMoves();
const svg = k.figureSvg({
  width: W,
  height: H,
  label:
    "Estacao de tratamento de agua compacta em isometrico: quatro modulos de PRFV de 25 litros por segundo em linha, com a calha Parshall da mistura rapida a montante, a sala de quimica ao lado com dois tanques de preparo de 2500 litros com agitador, o skid de dosagem com bombas dosadoras e o painel de comando, e a unidade automatica de polimero UAP 2000 da unidade de tratamento de residuos. As cotas do desenho sao as das folhas do fabricante e dos cadernos de especificacao.",
  body: [`<g class="it-all">${sc.groups().join("")}</g>`, `<g class="cotas">${COTAS}</g>`],
});

const PIECES = {
  parshall: { name: "Calha Parshall da mistura rapida" },
  modulos: { name: "Quatro modulos de 25 L/s em PRFV" },
  quimica: { name: "Sala de quimica" },
  quadro: { name: "Painel de comando" },
  utr: { name: "UAP 2000" },
};

const LEVELS = [
  { say: "Montado · a ETA compacta e a sala de quimica, como a TW entrega", pieces: [] },
  { say: "Um modulo separa-se dos outros tres", pieces: ["modulos"] },
  { say: "O modulo abre: floculacao, decantacao lamelar e filtracao", pieces: ["modulos"] },
  { say: "A sala de quimica abre e a porta do quadro dobra", pieces: ["quimica", "quadro"] },
];

const CAM = camerasFor(sc.items, W, H, at, [
  { focus: null },
  { focus: ["modulo4", "uap.corpo"] },
  { focus: ["modulo4"], zoom: 1.4 },
  { focus: ["tanque.A", "bomba.A", "quadro"], zoom: 1.3 },
]);

const CAPTION =
  "Estacao de tratamento de agua compacta de 100 L/s em quatro modulos de 25 L/s, em PRFV, com a calha Parshall da mistura rapida (garganta de 305 mm, comprimento 1372 mm), floculacao de 20 min com gradientes de 70 a 10 s-1, decantacao de alta taxa com placas laminares de 1200 mm a 60 graus e espacamento de 37,5 mm, e filtracao descendente com leito duplo de areia e antracito sobre seixos, com bocas de visita de 500 mm. A sala de quimica tem dois tanques de preparo de 2500 L em polipropileno com agitador de eixo e helice em aco inox, bombas dosadoras Grundfos DME 375 (238 x 218 x 410 mm, 375 l/h, 10 bar) com valvula de bloqueio na succao e na descarga, e painel de comando. Ao lado, a UAP 2000 da unidade de tratamento de residuos: 2000 L, Ø1400 mm, 1300 mm de altura, 2070 mm de comprimento, 1,4 kW.";

const DOBRAS = [{
  fechado: 0,
  aberto: (60 * Math.PI) / 180,
  nivel: 3,
  cfg: CFG_PORTA,
  pecas: [
    { id: "quadro.porta", tipo: "folha" },
    { id: "quadro.manopla", tipo: "macaco" },
  ],
}];

const html = page({
  title: "ETA compacta 100 L/s · sala de quimica · TW Automacao",
  theme: THEME,
  svg,
  pieces: PIECES,
  levels: LEVELS,
  cameras: CAM,
  caption: CAPTION,
  fig: "Fig 5",
  root: "tw",
  width: 1400,
  P,
  dobras: DOBRAS,
});

const NAME = THEME === "light" ? "eta-dosagem-light.html" : "eta-dosagem.html";
writeFileSync(join(HERE, NAME), html);
console.log("wrote", NAME, `${(html.length / 1024).toFixed(0)} KB`, `${sc.items.length} items`);
if (AUDIT) sc.audit();
