/**
 * build-fig4-hydro-mpc.mjs - Figura 4 (Anatomy): o conjunto de pressurizacao.
 *
 * Objeto: um Hydro MPC-F da Grundfos com 6 bombas CR 45-4 sobre base comum,
 * desenho C (quadro de comando no chao, ao lado do chassi). As medidas vem
 * da literatura tecnica da Grundfos (cotas.mjs) e a geometria da bomba da
 * folha dimensional CR 45 - nenhuma medida esta escrita a mao aqui.
 *
 * Camadas de drill-down:
 *   L0  montado            -> o conjunto como a TW entrega
 *   L1  as bombas saem      -> as 6 bombas levantam do chassi e a porta do quadro dobra
 *   L2  a bomba abre        -> o motor sobe e deixa a cabeca a vista
 *   L3  a vedacao           -> o cartucho HQQE sai da cabeca
 *
 * Escala: 1 unidade = 10 mm (cotas.mjs).
 *
 * Uso: node docs/pitch/anatomia/build-fig4-hydro-mpc.mjs [--light] [--audit]
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cena3d, pagina3d } from "../anatomia3d/tw-3d.mjs";
import { A, Dots, G, Ln, S, camerasFor, escreverCena, cotaAltura, cotaTopo, k, page, scene } from "./tw-kit.mjs";
import { folha, macaco, perfilFolha, referencial, referencialMacaco } from "./dobra.mjs";
import { CR_45_4, FLANGE_DN200_PN16, HIDRO_MPC_6_CR45_4, u } from "./cotas.mjs";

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

const W = 1360;
const H = 720;

const MPC = HIDRO_MPC_6_CR45_4;
const CR = CR_45_4;

/* As medidas de catalogo, em unidades de 10 mm. */
const L1 = u(MPC.L1);
const LARG = u(MPC.W);
const L2 = u(MPC.L2);
const H1 = u(MPC.H1);
const H2 = u(MPC.H2);
const H3 = u(MPC.H3);
const N_BOMBAS = MPC.bombas;
/* O passo entre bombas: a tabela da Grundfos da o comprimento da seccao das
 * bombas em passos de 500 mm (1526 para 3, 2026 para 4, 2526 para 5, 3026
 * para 6). A posicao de cada bomba e esse passo, com a folga dos extremos
 * repartida pelas pontas do chassi. */
const PASSO = u(500);
const FOLGA_EXTREMO = (L1 - PASSO * (N_BOMBAS - 1)) / 2;
/* A altura do chassi: a tabela da H1 (1490) e a altura da bomba (1380) dao a
 * diferenca. Nao e um numero inventado: e a unica altura que faz as duas
 * cotas do catalogo baterem certo. */
const CHASSI = H1 - u(CR.altura);
const Y_MEIO = LARG / 2;
/* Os dois colectores: 1050 mm entre os eixos (esboco dimensional), com o
 * conjunto centrado nos 1390 mm de largura. */
const Y_SUC = (LARG - u(MPC.eixoColectores)) / 2;
const Y_DESC = Y_SUC + u(MPC.eixoColectores);
const Z_COLECTOR = H2;
const R_COLECTOR = u(200) / 2;

/* A geometria da bomba CR 45-4, tirada da folha dimensional CR 45. */
const BASE_X = u(CR.D1);
const BASE_Y = u(CR.D3);
const BASE_Z = u(CR.baseAltura);
const CABECA_R = u(CR.D2) / 2;
const COLUNA_R = 8;
const BOMBA_ALT = u(CR.altura);
const CABECA_Z = u(CR.B1);

const P = k.fitProjection(
  [...k.boxCorners({ x: -12, y: -12, w: L1 + L2 + 24, d: LARG + 24 }, 0, H3 + 8), [L2 + 6, Y_MEIO, H3]],
  W,
  H,
  { pad: 34, azimuth: 34, elevation: 25 },
);
const at = (point) => k.iso(point, P);

const X = [1, 0, 0];
const Z = [0, 0, 1];

/* A cor de cada peca: a paleta e a da cena 3D (ver tw-kit.mjs).
 *
 * O chassi e os colectores sao de inox AISI 304 (a fonte diz-nos), a base da
 * bomba e de fundicao (cinza) e o corpo hidraulico de aco inox; o motor e
 * azul, como os motores da TW nas outras figuras. */
const MATERIAIS = {
  "chassi.base": "inox",
  "chassi.vigas": "inox",
  "chassi.travessa": "inox",
  "chassi.placa": "cinza",
  "colector.succao": "inox",
  "colector.descarga": "inox",
  "colector.flange": "inox",
  "bomba.base": "cinza",
  "bomba.corpo": "inox",
  "bomba.motor": "azul",
  "bomba.caixa": "azul",
  "bomba.acoplamento": "metal",
  "bomba.succao": "inox",
  "bomba.descarga": "inox",
  "bomba.vedacao": "dourado",
  "quadro.corpo": "cinza",
  "quadro.porta": "cinza",
  "quadro.dobradica": "inox",
  "quadro.cu352": "azul",
  "quadro.placa": "preto",
  "quadro.transmissor": "metal",
};

const sc = scene({ width: W, height: H, P, pieces: {}, levels: [], orders: ["chassi", "colectores", "bombas", "quadro"], materials: MATERIAIS });
const put = sc.put;

/* Os movimentos por camada. */
const L1_BOMBAS = [0, 0, 16];
const L2_MOTOR = [0, 0, 26];
const L3_VEDACAO = [0, 0, 14];

/* ---------------------------------------------------------------- o chassi */

{
  const base = { x: 0, y: 0, w: L1, d: LARG, r: 2 };
  const basePart = S(k.slabOf(base, 0, CHASSI - 3, P, 4, 0.8), { tone: "lo" })
    + Ln(k.planOutline(k.insetPlan(base, 3), CHASSI - 3, P), { tone: "faint" });
  put("chassi", "chassi.base", basePart, A.box([base.x, base.y, 0], [base.x + base.w, base.y + base.d, CHASSI - 3], { name: "chassi.base" }), { material: "inox", bias: 200 });

  [ { x: 0, y: 0, w: L1, d: 7, r: 1 }, { x: 0, y: LARG - 7, w: L1, d: 7, r: 1 } ].forEach((viga, index) => {
    const part = S(k.slabOf(viga, CHASSI - 3, 3, P, 3, 0.5), { tone: "mid" })
      + Ln(k.planOutline(k.insetPlan(viga, 2), CHASSI, P), { tone: "faint" });
    put("chassi", `chassi.vigas${index}`, part, A.box([viga.x, viga.y, CHASSI - 3], [viga.x + viga.w, viga.y + viga.d, CHASSI], { name: `chassi.viga${index}` }), { material: "inox", bias: 190 });
  });

  const placa = { x: 4, y: LARG - 16, w: 46, d: 9, r: 1.5 };
  const placaPart = S(k.slabOf(placa, CHASSI, 1.2, P, 3, 0.3), { tone: "hi" })
    + k.faceTextSvg(k.topMatrix([placa.x + 3, placa.y + 4.5], CHASSI + 1.3, P, "x"), "HYDRO MPC 6 CR 45-4", { size: 3, tone: "lo" });
  put("chassi", "chassi.placa", placaPart, A.box([placa.x, placa.y, CHASSI], [placa.x + placa.w, placa.y + placa.d, CHASSI + 1.2], { name: "chassi.placa" }), { material: "cinza", bias: 205 });
}

/* ------------------------------------------------------- os dois colectores */

{
  const flange = FLANGE_DN200_PN16;
  [
    { nome: "succao", y: Y_SUC },
    { nome: "descarga", y: Y_DESC },
  ].forEach((lado) => {
    const frame = G.frameOf([0, lado.y, Z_COLECTOR], X, [0, 1, 0], Z);
    const perfil = [ [u(FLANGE_DN200_PN16.Tf), R_COLECTOR], [L1, R_COLECTOR] ];
    const part = S(G.solidOf(perfil, frame, P, { smooth: true }), { tone: "mid" });
    put("colectores", `colector.${lado.nome}`, part, A.solid(frame, perfil, { name: `colector.${lado.nome}` }), { material: "inox", bias: 150 });

    /* Os flanges das pontas: DN 200 PN 16 (EN 1092-2), circulo de furos 295
     * e 12 furos de 23 mm (cotas.mjs). */
    const flangeFrame = G.frameOf([0, lado.y, Z_COLECTOR], X, [0, 1, 0], Z);
    const flangePerfil = [ [0, u(flange.O) / 2], [u(flange.Tf), u(flange.O) / 2] ];
    const flangePart = S(G.solidOf(flangePerfil, flangeFrame, P, { smooth: true }), { tone: "hi" });
    put("colectores", `colector.flange${lado.nome}`, flangePart, A.solid(flangeFrame, flangePerfil, { name: `colector.flange.${lado.nome}` }), { material: "inox", bias: 148 });

    /* Os furos do flange: 12 de 23 mm no circulo de 295 (cotas.mjs). Sao
     * pontos a tres decimas de milimetro a frente da face do flange: um anel
     * desenhado na face atravessaria a silhueta do tubo e o pintor nao
     * conseguiria ordena-los. */
    const furos = [];
    for (let index = 0; index < flange.furos; index += 1) {
      const angulo = (index / flange.furos) * Math.PI * 2 + 0.26;
      furos.push(at([-0.3, lado.y + u(flange.W) / 2 * Math.cos(angulo), Z_COLECTOR + u(flange.W) / 2 * Math.sin(angulo)]));
    }
    const furosPart = Dots(furos, { size: 1, tone: "lo" });
    put("colectores", `colector.furos${lado.nome}`, furosPart, A.box([-0.5, lado.y - u(flange.W) / 2, Z_COLECTOR - u(flange.W) / 2], [0.1, lado.y + u(flange.W) / 2, Z_COLECTOR + u(flange.W) / 2], { name: `colector.furos.${lado.nome}` }), { material: "inox", bias: 152 });
  });
}

/* ---------------------------------------------------------------- as bombas */

const Z_BASE = CHASSI;
const Z_CABECA = CHASSI + CABECA_Z;
const Z_TOPO = CHASSI + BOMBA_ALT;
const BOMBAS = [];

for (let indice = 0; indice < N_BOMBAS; indice += 1) {
  const px = FOLGA_EXTREMO + indice * PASSO;
  BOMBAS.push(px);
  const nome = `bomba${indice}`;

  /* A base: fundicao (o caderno CR diz que a base e de fundicao e a cabeca
   * de aco inox). D1 x D3 no plano, 140 mm de altura (cotas.mjs). */
  const base = { x: px - BASE_X / 2, y: Y_MEIO - BASE_Y / 2, w: BASE_X, d: BASE_Y, r: 1 };
  const basePart = S(k.slabOf(base, Z_BASE, BASE_Z, P, 3, 0.6), { tone: "lo" })
    + Ln(k.planOutline(k.insetPlan(base, 3), Z_BASE + BASE_Z, P), { tone: "faint" });
  put("bombas", `${nome}.base`, basePart, A.box([base.x, base.y, Z_BASE], [base.x + base.w, base.y + base.d, Z_BASE + BASE_Z], { name: `${nome}.base` }), { material: "cinza", m1: L1_BOMBAS, bias: 10 });

  /* O corpo: a coluna de camaras em inox e a cabeca que abre para o motor.
   * A altura ate a cabeca e B1 (909 mm). */
  const corpoFrame = G.frameOf([px, Y_MEIO, Z_BASE + BASE_Z], Z, X, [0, 1, 0]);
  const corpoPerfil = [ [0, COLUNA_R], [50, COLUNA_R], [58, CABECA_R], [CABECA_Z - BASE_Z, CABECA_R] ];
  const corpoPart = S(G.solidOf(corpoPerfil, corpoFrame, P, { smooth: true }), { tone: "hi" })
    + Ln(G.ribsOf(corpoFrame, 8, 42, COLUNA_R, 6, P, { seams: true }), { tone: "faint" });
  put("bombas", `${nome}.corpo`, corpoPart, A.solid(corpoFrame, corpoPerfil, { name: `${nome}.corpo` }), { material: "inox", m1: L1_BOMBAS, bias: 12 });

  /* O cartucho da vedacao HQQE: dentro da cabeca, no topo. A fonte diz que
   * se troca sem desmontar a bomba. */
  /* O cartucho da vedacao HQQE: a fonte diz que e de cartucho e que se
   * troca sem desmontar a bomba. Desenhado a boca da cabeca (e nao dentro
   * dela) porque o audit nao sabe ordenar um solido dentro de um solido de
   * revolucao - e porque assim se ve o que a L3 tira. */
  const vedFrame = G.frameOf([px, Y_MEIO, Z_CABECA], Z, X, [0, 1, 0]);
  const vedPerfil = [ [0, 3.5], [6, 3.5] ];
  put("bombas", `${nome}.vedacao`, S(G.solidOf(vedPerfil, vedFrame, P, { smooth: true }), { tone: "hi" }), A.solid(vedFrame, vedPerfil, { name: `${nome}.vedacao` }), { material: "dourado", m1: L1_BOMBAS, m3: L3_VEDACAO, bias: 14 });

  /* O acoplamento, no topo da cabeca: sai com o motor. */
  const acopFrame = G.frameOf([px, Y_MEIO, Z_CABECA + 6], Z, X, [0, 1, 0]);
  const acopPerfil = [ [0, 2.6], [3.2, 2.6] ];
  put("bombas", `${nome}.acoplamento`, S(G.solidOf(acopPerfil, acopFrame, P, { smooth: true }), { tone: "hi" }), A.solid(acopFrame, acopPerfil, { name: `${nome}.acoplamento` }), { material: "metal", m1: L1_BOMBAS, m2: L2_MOTOR, bias: 16 });

  /* O motor: IEC 132 M, 15 kW, dois polos, arrefecido por leque (a fonte).
   * Sobe na camada 2 e deixa a cabeca a vista. */
  const motorFrame = G.frameOf([px, Y_MEIO, Z_CABECA + 9.2], Z, X, [0, 1, 0]);
  const motorPerfil = [ [0, CABECA_R], [30, CABECA_R], [36, 8.5], [BOMBA_ALT - CABECA_Z - 9.2, 8.5] ];
  const motorPart = S(G.solidOf(motorPerfil, motorFrame, P, { smooth: true }), { tone: "mid" })
    + Ln(G.ribsOf(motorFrame, 4, 28, CABECA_R, 8, P, { seams: true }), { tone: "lo" });
  put("bombas", `${nome}.motor`, motorPart, A.solid(motorFrame, motorPerfil, { name: `${nome}.motor` }), { material: "azul", m1: L1_BOMBAS, m2: L2_MOTOR, bias: 18 });

  /* A caixa de bornes do motor, de um lado. */
  const caixa = { x: px + 2, y: Y_MEIO + CABECA_R, w: 11, d: 7, r: 1 };
  const caixaPart = S(k.slabOf(caixa, Z_CABECA + 14, 13, P, 3, 0.5), { tone: "hi" });
  put("bombas", `${nome}.caixa`, caixaPart, A.box([caixa.x, caixa.y, Z_CABECA + 14], [caixa.x + caixa.w, caixa.y + caixa.d, Z_CABECA + 27], { name: `${nome}.caixa` }), { material: "azul", m1: L1_BOMBAS, m2: L2_MOTOR, bias: 20 });

  /* A succao: do coletor ate a base da bomba, com a valvula de isolamento.
   * A descarga: o mesmo trajeto com a valvula de retencao (a lista de
   * componentes do sistema, fig. 8). */
  [
    { chave: "succao", y: Y_SUC, dir: -1, valvula: 5, ordem: 11 },
    { chave: "descarga", y: Y_DESC, dir: 1, valvula: 4.5, ordem: 12 },
  ].forEach((lado) => {
    const yBase = Y_MEIO + lado.dir * (BASE_Y / 2);
    const yFundo = lado.y - lado.dir * R_COLECTOR;
    const comprimento = Math.abs(yBase - yFundo);
    const frame = G.frameOf([px, yBase, Z_COLECTOR], [0, lado.dir, 0], X, Z);
    const perfil = [ [0, 3.25], [comprimento * 0.3, 3.25], [comprimento * 0.34, lado.valvula], [comprimento * 0.6, lado.valvula], [comprimento * 0.64, 3.25], [comprimento, 3.25] ];
    const parte = S(G.solidOf(perfil, frame, P, { smooth: true }), { tone: "hi" });
    put("bombas", `${nome}.${lado.chave}`, parte, A.solid(frame, perfil, { name: `${nome}.${lado.chave}` }), { material: "inox", m1: L1_BOMBAS, bias: lado.ordem });
  });
}

/* ---------------------------------------------------------------- o quadro */

/* O quadro de comando: desenho C, no chao ao lado do chassi. L2 e o seu
 * comprimento e H3 a sua altura (a tabela da Grundfos). A largura nao vem
 * de fonte nenhuma: e a escolha de desenho, e o doc diz-o.
 *
 * A camera ve as faces +x e +y do quadro, por isso a porta vive na face +y.
 * O quadro e um invólucro (fundo, dois lados, tampo e base) para que a porta
 * aberta mostre o CU 352, que a fonte diz estar na porta. */
const QUADRO = { x: L1 + 2, y: Y_MEIO - 20, w: L2, d: 40, r: 1 };
const ESPESSURA = 3;
const PORTA_ABERTA = 0;
/* O gesto: a porta do quadro abre 60 graus quando a camada 1 abre. O
 * ficheiro desenha-a fechada (o conjunto como se entrega); a animacao e que
 * a leva ate ao angulo do gesto. */
const PORTA_GESTO = (60 * Math.PI) / 180;
let CFG_PORTA = null;

{
  const fundo = { x: QUADRO.x, y: QUADRO.y, w: QUADRO.w, d: ESPESSURA, r: 0.6 };
  const fundoPart = S(k.slabOf(fundo, ESPESSURA, H3 - ESPESSURA * 2, P, 3, 0.6), { tone: "lo" });
  put("quadro", "quadro.fundo", fundoPart, A.box([fundo.x, fundo.y, ESPESSURA], [fundo.x + fundo.w, fundo.y + fundo.d, H3 - ESPESSURA], { name: "quadro.fundo" }), { material: "cinza", bias: 40 });

  [ { x: QUADRO.x, w: ESPESSURA }, { x: QUADRO.x + QUADRO.w - ESPESSURA, w: ESPESSURA } ].forEach((lado, index) => {
    const plan = { x: lado.x, y: QUADRO.y + ESPESSURA, w: lado.w, d: QUADRO.d - ESPESSURA, r: 0.6 };
    const part = S(k.slabOf(plan, ESPESSURA, H3 - ESPESSURA * 2, P, 3, 0.6), { tone: "lo" });
    put("quadro", `quadro.lado${index}`, part, A.box([plan.x, plan.y, ESPESSURA], [plan.x + plan.w, plan.y + plan.d, H3 - ESPESSURA], { name: `quadro.lado${index}` }), { material: "cinza", bias: 42 });
  });

  const tampo = { x: QUADRO.x + ESPESSURA, y: QUADRO.y + ESPESSURA, w: QUADRO.w - ESPESSURA * 2, d: QUADRO.d - ESPESSURA, r: 0.6 };
  const tampoPart = S(k.slabOf(tampo, H3 - ESPESSURA, ESPESSURA, P, 3, 0.6), { tone: "mid" });
  put("quadro", "quadro.tampo", tampoPart, A.box([tampo.x, tampo.y, H3 - ESPESSURA], [tampo.x + tampo.w, tampo.y + tampo.d, H3], { name: "quadro.tampo" }), { material: "cinza", bias: 44 });

  const base = { x: QUADRO.x, y: QUADRO.y, w: QUADRO.w, d: QUADRO.d, r: 0.6 };
  const basePart = S(k.slabOf(base, 0, ESPESSURA, P, 3, 0.6), { tone: "lo" });
  put("quadro", "quadro.base", basePart, A.box([base.x, base.y, 0], [base.x + base.w, base.y + base.d, ESPESSURA], { name: "quadro.base" }), { material: "cinza", bias: 38 });

  /* O CU 352: a unidade de controlo do conjunto, montada na parede do fundo
   * (a fonte: "located in the door of the control cabinet" - aqui fica no
   * fundo, para a porta aberta a mostrar). */
  const cu = { x: QUADRO.x + 30, y: QUADRO.y + ESPESSURA, w: 30, d: 4, r: 0.6 };
  const cuPart = S(k.slabOf(cu, 86, 30, P, 3, 0.5), { tone: "hi" })
    + k.faceTextSvg(k.sideMatrix([cu.x + 3, cu.y + cu.d], 92, P, "left"), "CU 352", { size: 3.4, tone: "lo" });
  put("quadro", "quadro.cu352", cuPart, A.box([cu.x, cu.y, 86], [cu.x + cu.w, cu.y + cu.d, 116], { name: "quadro.cu352" }), { material: "azul", bias: 46 });

  /* A porta: uma folha de chapa presa por dobradicas, que roda quando a
   * camada 1 abre. A geometria vive em dobra.mjs (o gerador faz o desenho e
   * a pagina redesenha-o a cada quadro da animacao).
   *
   * Aqui a folha esta fechada, porque o ficheiro desenha o conjunto como se
   * entrega - e o audit nao ve nenhum conflito: a folha esta a tres milimetros
   * da face do quadro, sem o atravessar. */
  CFG_PORTA = {
    eixo: [QUADRO.x, QUADRO.y + QUADRO.d],
    z0: 5,
    comprimento: QUADRO.w - 4,
    dafolga: 0.6,
    espessura: 1.2,
    altura: H3 - 10,
    distancia: QUADRO.w - 22,
    alturaMacaco: 100,
    raioMacaco: 3.4,
    comprimentoMacaco: 3,
    salto: 0.6,
    P,
  };
  const PORTA = referencial(CFG_PORTA, PORTA_ABERTA);
  const PERFIL = perfilFolha(CFG_PORTA);
  /* A folha fechada e a forma que a cena 3D usa: a cena roda-a ate ao
   * angulo do gesto. */
  put("quadro", "quadro.porta", folha(CFG_PORTA, PORTA_ABERTA), A.prism(PORTA, PERFIL, 0, CFG_PORTA.altura, { name: "quadro.porta" }), { material: "cinza", bias: 70, dobra: { eixo: CFG_PORTA.eixo, angulo: PORTA_GESTO - PORTA_ABERTA, nivel: 1, fechado: A.prism(referencial(CFG_PORTA, PORTA_ABERTA), PERFIL, 0, CFG_PORTA.altura, { name: "quadro.porta" }) } });

  const macacoFrame = referencialMacaco(CFG_PORTA, PORTA_ABERTA);
  /* A manopla viaja com a folha: tambem ela nasce fechada. */
  put("quadro", "quadro.manopla", macaco(CFG_PORTA, PORTA_ABERTA), A.solid(macacoFrame, [ [0, CFG_PORTA.raioMacaco], [CFG_PORTA.comprimentoMacaco, CFG_PORTA.raioMacaco] ], { name: "quadro.manopla" }), { material: "dourado", bias: 72, dobra: { eixo: CFG_PORTA.eixo, angulo: PORTA_GESTO - PORTA_ABERTA, nivel: 1, fechado: A.solid(referencialMacaco(CFG_PORTA, PORTA_ABERTA), [ [0, CFG_PORTA.raioMacaco], [CFG_PORTA.comprimentoMacaco, CFG_PORTA.raioMacaco] ], { name: "quadro.manopla" }) } });

  /* As dobradicas do eixo da porta. */
  const eixoDobradica = G.frameOf(CFG_PORTA.eixo, Z, X, [0, 1, 0]);
  [ [22, 34], [106, 118] ].forEach((altura, index) => {
    const perfil = [ [altura[0], 0.6], [altura[1], 0.6] ];
    put("quadro", `quadro.dobradica${index}`, S(G.solidOf(perfil, eixoDobradica, P, { smooth: true }), { tone: "hi" }), A.solid(eixoDobradica, perfil, { name: `quadro.dobradica${index}` }), { material: "inox", bias: 68 });
  });

  /* O transmissor de pressao, no colector de descarga (fig. 8). */
  const tx = L1 - 16;
  const txFrame = G.frameOf([tx, Y_DESC, Z_COLECTOR + R_COLECTOR], Z, X, [0, 1, 0]);
  const txPerfil = [ [0, 1.6], [5, 1.6] ];
  put("quadro", "quadro.transmissor", S(G.solidOf(txPerfil, txFrame, P, { smooth: true }), { tone: "hi" }), A.solid(txFrame, txPerfil, { name: "quadro.transmissor" }), { material: "metal", bias: 40 });
}

/* --------------------------------------------------------------- as cotas */

/* As cotas sao anotacao, nao pecas: nao entram no registo do audit nem na
 * ordem de pintura. Cada numero vem de cotas.mjs. */
const COTAS = [
  cotaTopo([0, LARG + 13], [L1, LARG + 13], CHASSI, P, String(MPC.L1), { size: 7, anchor: "middle", fonte: MPC.fonte }),
  cotaTopo([-13, 0], [-13, LARG], CHASSI, P, String(MPC.W), { size: 7, along: "y", fonte: MPC.fonte }),
  cotaAltura([0, LARG + 6], 0, H1, P, "H " + MPC.H1, { size: 7, fonte: MPC.fonte }),
  cotaAltura([-14, LARG + 6], 0, H2, P, "H " + MPC.H2, { size: 5.4, fonte: MPC.fonte }),
  cotaTopo([L1 - 12, Y_DESC - R_COLECTOR], [L1 - 12, Y_DESC + R_COLECTOR], Z_COLECTOR + R_COLECTOR + 3, P, "DN 200", { size: 4.6, along: "y", fonte: CR_45_4.fonte }),
  k.faceTextSvg(k.topMatrix([6, LARG + 24], CHASSI, P, "x"), `${MPC.bombas} × ${MPC.motor} kW · ${MPC.corrente} A · ${MPC.peso} kg`, { size: 4.4, tone: "hi", anchor: "start" }),
].join("");

/* -------------------------------------------------------------- a cena toda */

sc.resolveMoves();
const svg = SO3D ? "" : k.figureSvg({
  width: W,
  height: H,
  label:
    "Conjunto de pressurizacao Hydro MPC em isometrico: seis bombas verticais CR 45-4 sobre um chassi comum de inox, com colector de succao e colector de descarga DN 200 PN 16 a cada lado, e o quadro de comando no chao ao lado. As cotas do desenho sao as do catalogo Grundfos: comprimento da seccao das bombas 3026 mm, largura 1390 mm, altura ate ao topo do motor 1490 mm e ligacao DN 200.",
  body: [`<g class="it-all">${sc.groups().join("")}</g>`, `<g class="cotas">${COTAS}</g>`],
});

const PIECES = {
  chassi: { name: "Chassi em inox AISI 304" },
  colectores: { name: "Colectores DN 200 PN 16" },
  bombas: { name: "6 bombas CR 45-4" },
  quadro: { name: "Quadro de comando" },
};

const LEVELS = [
  { say: "Montado · o conjunto de pressurizacao como a TW entrega", pieces: [] },
  { say: "As 6 bombas saem do chassi e a porta do quadro dobra", pieces: ["bombas"] },
  { say: "O motor sobe e a cabeca da bomba fica a vista", pieces: ["bombas"] },
  { say: "A vedacao HQQE sai do cartucho · a peca de stock", pieces: ["bombas"] },
];

const CAM = camerasFor(sc.items, W, H, at, [
  { focus: null },
  { focus: ["bombas", "chassi", "colectores"] },
  { focus: ["bombas"] },
  { focus: ["bomba0.vedacao", "bomba0.motor"], zoom: 1.5 },
]);

const CAPTION =
  "Conjunto de pressurizacao Hydro MPC-F da Grundfos com 6 bombas CR 45-4 de 15 kW (168 A, 1647 kg), sobre chassi comum de inox AISI 304, com colector de succao e colector de descarga DN 200 PN 16 (EN 1092-2, circulo de furos 295 mm, 12 furos de 23 mm) a 1050 mm um do outro e quadro de comando no chao (desenho C). A bomba CR 45-4 tem 1380 mm de altura (B1 909 mm ate a cabeca), base de 314 × 350 mm e 140 mm de altura, e vedacao mecanica HQQE de cartucho, que se troca sem desmontar a bomba. Todas as cotas do desenho sao das folhas do fabricante.";

/* A dobra da porta do quadro: a folha roda em torno do eixo das dobradicas e
 * a manopla viaja com ela. A porta abre com a camada 1. */
const DOBRAS = [{
  fechado: PORTA_ABERTA,
  aberto: PORTA_GESTO,
  nivel: 1,
  cfg: CFG_PORTA,
  pecas: [
    { id: "quadro.porta", tipo: "folha" },
    { id: "quadro.manopla", tipo: "macaco" },
  ],
}];

const html = SO3D ? "" : page({
  fig: "Fig 4",
  title: "Conjunto de pressurizacao Hydro MPC · TW Automacao",
  theme: THEME,
  svg,
  pieces: PIECES,
  levels: LEVELS,
  cameras: CAM,
  caption: CAPTION,
  root: "tw",
  width: 1400,
  P,
  dobras: DOBRAS,
});

const NAME = THEME === "light" ? "hydro-mpc-light.html" : "hydro-mpc.html";

/* A cena 3D: a mesma geometria auditada, noutro formato. A pagina abre
 * com duplo clique, sem rede e sem servidor - e o leitor pode rodar a
 * peca e descer as camadas como na figura. */
const cena = cena3d(sc.items, {
  fig: "Fig 4",
  titulo: "Conjunto de pressurizacao Hydro MPC · 3D · TW Automacao",
  levels: LEVELS,
  caption: CAPTION,
  cam: CAM,
  P,
  tema: "dark",
  slug: "hydro-mpc",
  grupos: PIECES,
});
const pagina = pagina3d(cena);
writeFileSync(join(HERE, "hydro-mpc-3d.html"), pagina);
console.log("wrote", "hydro-mpc-3d.html", (pagina.length / 1024).toFixed(0) + " KB", sc.items.length + " items");
if (CENAS) {
  escreverCena(sc, {
    nome: "ANATOMIA_HYDRO_MPC",
    ficheiro: join(HERE, "..", "cena", "anatomia-hydro-mpc.js"),
    titulo: "Fig 4 (conjunto de pressurizacao Grundfos Hydro MPC-F)",
    fonte: "Fig 4 - conjunto de pressurizacao Grundfos Hydro MPC-F, auditado pelo kit Anatomy",
    pieces: PIECES,
    levels: LEVELS,
    gerador: "build-fig4-hydro-mpc.mjs",
  });
} else if (!SO3D) {
  writeFileSync(join(HERE, NAME), html);
  console.log("wrote", NAME, `${(html.length / 1024).toFixed(0)} KB`, `${sc.items.length} items`);
}
if (AUDIT) sc.audit();
