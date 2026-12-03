/**
 * build-fig5-v8.mjs — Figura 5 (Anatomy): o motor V8 de 7 litros.
 *
 * Objeto: o big-block V8 de 427 cubic inches — o motor dos hot rods, o mesmo
 * que qualquer oficina abre para refazer. E a mecanica mais profunda que
 * existe: oito cilindros, duas cabecas, oito tubos de escape e uma biela
 * a girar.
 *
 * Camadas de drill-down:
 *   L0  montado          -> o V8 com a seccao do cilindro a frente
 *   L1  quatro conjuntos -> bloco, cabecas, admissao e escapes
 *   L2  cabecas fora     -> a valvula, a mola e o balancim a vista
 *   L3  a peca que gasta -> o pistao, os aneis e a biela saem do cilindro
 *
 * Duas regras que o audit obriga e que moldaram o desenho:
 *   1. Nenhuma peca dentro de outra em espaco de tela: o pintor nao ordena
 *      o que se esconde. O fole e um meio-canal (o corte de um cilindro),
 *      a valvula e a mola sao irmas e nao encaixadas.
 *   2. O eixo da seccao e quase de perfil para a camara. Com o eixo virado
 *      para o observador (o que acontecia) o cilindro fecha-se, o pistao
 *      desaparece e o pintor troca a ordem de um par a cada estado.
 *
 * Escala: 1 unidade = 10 mm.
 *
 * Uso: node docs/pitch/anatomia/build-fig5-v8.mjs [--light] [--audit] [--rapido]
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cena3d, pagina3d } from "../anatomia3d/tw-3d.mjs";
import { A, Dots, G, Ln, S, camerasFor, cotaAltura, cotaTopo, escreverCena, k, page, scene } from "./tw-kit.mjs";
import { MOTOR_V8_427, u } from "./cotas.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const THEME = process.argv.includes("--light") ? "light" : "dark";
const AUDIT = process.argv.includes("--audit");
const RAPIDO = process.argv.includes("--rapido");
/* --cena exporta a geometria auditada para a cena WebGL, em vez de escrever
 * a figura: sao duas saidas do mesmo desenho, nunca duas fontes. */
const CENAS = process.argv.includes("--cena");

/* A cena 3D nao precisa do desenho: o portao do kit, que resolve a ordem
 * de pintura de todas as camadas, e o que demora. Com --3d a figura sai
 * de cena e a pagina 3D escreve-se sozinha. */
const SO3D = process.argv.includes("--3d");

const W = 1120;
const H = 820;

/* --------------------------------------------- as medidas (fonte [1] do doc) */
/*
 * DECK: altura do tampo desde o eixo do virabrequim — 9.80" [1].
 * FURO: diametro do cilindro — 4.250" (107.95 mm) [1][2].
 * CURSO: curso — 3.70" na guia de instalacao e 3.750" na pagina de catalogo
 *        [1][2]: os dois numeros ficam lado a lado, nunca promediados.
 * BIELA: biela entre centros — 6.135" [1].
 * PASSO: passo entre cilindros de cada banco — 5.70" (144.8 mm).
 * O V e de 90 graus: o LSA de 110 graus [1] so faz sentido com os dois bancos
 * a 45 graus da vertical.
 */
const V8 = MOTOR_V8_427;
const DECK = u(V8.alturaTampo);
const FURO = u(V8.furacao);
const BIELA = u(V8.biela);
const PASSO = u(V8.passo);
const RAIO = FURO / 2;
const S45 = Math.SQRT1_2;

/* Os quatro cilindros de cada banco: o passo entre eles e o do catalogo
 * (5,70" = 144,78 mm), com o bloco centrado. */
const CILINDROS = [-1.5 * PASSO, -0.5 * PASSO, 0.5 * PASSO, 1.5 * PASSO];
const X_FIM = 28;
const U_INNER = 5.5;
const U_OUTER = 16.5;

/* Referenciais dos dois bancos: o eixo do virabrequim e o X, cada banco sobe
 * a 45 graus da vertical. u = o sentido da subida, v = a espessura. */
const F_DIR = { o: [0, 0, 0], a: [1, 0, 0], u: [0, S45, S45], v: [0, -S45, S45] };
const F_ESQ = { o: [0, 0, 0], a: [1, 0, 0], u: [0, -S45, S45], v: [0, -S45, -S45] };

/* O banco: um quadrilatero em (u, v) com a face de baixo plana. */
const BANCO_DIR = [[U_INNER, U_INNER], [U_OUTER, -U_INNER], [DECK, -U_INNER], [DECK, U_INNER]];
const BANCO_ESQ = [[U_INNER, -U_INNER], [U_OUTER, U_INNER], [DECK, U_INNER], [DECK, -U_INNER]];
const CABECA = [[DECK, -6.5], [35.9, -6.5], [35.9, 6.5], [DECK, 6.5]];
const TAMPA = [[35.9, -6], [41.9, -6], [41.9, 6], [35.9, 6]];

/* A face exterior da cabeca: o plano em que os tubos de escape entram. */
const FACE_DIR = { o: [0, 0, 0], a: [1, 0, 0], u: [0, S45, S45], v: [0, -S45, S45] };
const SAIDA_DIR = { o: [0, 0, 0], a: [0, S45, -S45], u: [1, 0, 0], v: [0, -S45, -S45] };
const SAIDA_ESQ = { o: [0, 0, 0], a: [0, -S45, -S45], u: [1, 0, 0], v: [0, -S45, S45] };

/* O comprimento dos tubos primarios e a face onde o colector os recebe. */
const PRIMEIRO = 9;
const RECEPTAO = 3.1;

/* A coluna de seccao: o eixo do cilindro do banco, quase de perfil para a
 * camara (o angulo entre o eixo e a visao e de 97 graus, nao de 43). */
const F_SECCAO = { o: [58, -8, 6], a: [0, -S45, S45], u: [1, 0, 0], v: [0, S45, S45] };
const FURO_SECCAO = 5.4;
const PAREDE = 2.2;
const S0_FOLE = 0;
const S1_FOLE = 22;
const S_PISTAO = 7.6;
const S_COROA = 13.6;
const S_VALVULA = 23;
const S_MOLA = 34;
const S_RETENOR = 35;
const S_BALANCIM = 36.6;

const P = k.fitProjection(
  [
    ...k.boxCorners({ x: -46, y: -32, w: 96, d: 64 }, -22, 44),
    [34, 0, 44],
    ...k.boxCorners({ x: 34, y: -40, w: 22, d: 46 }, -4, 40),
  ],
  W,
  H,
  { pad: 26, azimuth: 40, elevation: 26 },
);
const at = (point) => k.iso(point, P);

/* O sector anular: o meio-canal do fole, a metade que fica longe da camara
 * (o angulo da visao no plano da seccao e de 45 graus, logo o corte e de 135
 * a 315 graus). */
function setor(rIn, rOut, de, ate, passos) {
  const pontos = [];
  for (let i = 0; i <= passos; i += 1) {
    const ang = de + ((ate - de) * i) / passos;
    pontos.push([rOut * Math.cos(ang), rOut * Math.sin(ang)]);
  }
  for (let i = passos; i >= 0; i -= 1) {
    const ang = de + ((ate - de) * i) / passos;
    pontos.push([rIn * Math.cos(ang), rIn * Math.sin(ang)]);
  }
  return pontos;
}

/* A cor de cada peca (a paleta e a da cena 3D: ver tw-kit.mjs). O bloco e a
 * grande peca vermelha, as cabecas sao de aluminio, a junta da cabeca e do
 * carburador sao de latao, a correia e de borracha. */
const MATERIAIS = {
  "bloco.carca": "vermelho", "bloco.banco-dir": "vermelho", "bloco.banco-esq": "vermelho",
  "oleo.caleira": "metal", "oleo.filtro": "azul", "oleo.andipe": "dourado",
  "sino": "metal",
  "cabeca.dir": "cinza", "cabeca.esq": "cinza", "tampa.dir": "metal", "tampa.esq": "metal",
  "admissao.coletor": "cinza", "admissao.carburador": "dourado", "admissao.filtro-ar": "metal",
  "escape.coletor-dir": "metal", "escape.coletor-esq": "metal",
  "escape.tubo-dir0": "metal", "escape.tubo-dir1": "metal", "escape.tubo-dir2": "metal", "escape.tubo-dir3": "metal",
  "escape.tubo-esq0": "metal", "escape.tubo-esq1": "metal", "escape.tubo-esq2": "metal", "escape.tubo-esq3": "metal",

  "secao.fole": "metal", "secao.pistao": "cinza", "secao.aneis": "dourado", "secao.biela": "metal",
  "secao.valvula": "cinza", "secao.mola": "metal", "secao.retenor": "dourado",
  "secao.balancim": "metal",
};

const sc = scene({
  width: W,
  height: H,
  P,
  pieces: {},
  levels: [],
  orders: ["bloco", "cabecas", "admissao", "escapes"],
  materials: MATERIAIS,
});
const put = sc.put;

/** Uma helice no referencial F: o que a mola da valvula e. */
function helice(F, from, to, raio, voltas, passos) {
  const pontos = [];
  for (let i = 0; i <= passos; i += 1) {
    const t = i / passos;
    const ang = t * voltas * Math.PI * 2;
    const s = from + (to - from) * t;
    const c = raio * Math.cos(ang);
    const d = raio * Math.sin(ang);
    pontos.push([
      F.o[0] + F.a[0] * s + F.u[0] * c + F.v[0] * d,
      F.o[1] + F.a[1] * s + F.u[1] * c + F.v[1] * d,
      F.o[2] + F.a[2] * s + F.u[2] * c + F.v[2] * d,
    ]);
  }
  return pontos;
}
/* ---------------------------------------------------------------- o bloco */

{
  const carca = { x: -30, y: -15.56, w: 60, d: 31.12, r: 1 };
  const carcaPart = S(k.slabOf(carca, -9, 16.78, P, 6, 0.8), { tone: "mid" }) + Ln(k.planOutline(k.insetPlan(carca, 5), 7.78, P), { tone: "lo" });
  put("bloco", "bloco.carca", carcaPart, A.box([-30, -15.56, -9], [30, 15.56, 7.78], { name: "bloco.carca" }), {});

  const bancoDir = S(G.prismOf(F_DIR, BANCO_DIR, -X_FIM, X_FIM, P), { tone: "mid" });
  put("bloco", "bloco.banco-dir", bancoDir, A.prism(F_DIR, BANCO_DIR, -X_FIM, X_FIM, { name: "bloco.banco-dir" }), {});

  const bancoEsq = S(G.prismOf(F_ESQ, BANCO_ESQ, -X_FIM, X_FIM, P), { tone: "mid" });
  put("bloco", "bloco.banco-esq", bancoEsq, A.prism(F_ESQ, BANCO_ESQ, -X_FIM, X_FIM, { name: "bloco.banco-esq" }), {});

  /* A caleira de oleo. */
  const caleira = { x: -30, y: -13, w: 60, d: 26, r: 2 };
  const caleiraPart = S(k.slabOf(caleira, -22, 13, P, 6, 0.8), { tone: "mid" }) + Ln(k.planOutline(k.insetPlan(caleira, 4), -9, P), { tone: "lo" });
  put("bloco", "oleo.caleira", caleiraPart, A.box([-30, -13, -22], [30, 13, -9], { name: "oleo.caleira" }), {});

  /* O filtro de oleo e a andipe: as duas pecas que se veem de fora. */
  const filtroFrame = G.frameOf([-14, 15.56, -2], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
  put("bloco", "oleo.filtro", S(G.solidOf([[0, 3.5], [7.4, 3.5]], filtroFrame, P, { smooth: true }), { tone: "mid" }), A.solid(filtroFrame, [[0, 3.5], [7.4, 3.5]], { name: "oleo.filtro" }), {});

  const andipeFrame = G.frameOf([-24, 15.56, 2], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
  put("bloco", "oleo.andipe", S(G.solidOf([[0, 0.8], [4, 0.8]], andipeFrame, P, { smooth: true }), { tone: "mid" }), A.solid(andipeFrame, [[0, 0.8], [4, 0.8]], { name: "oleo.andipe" }), {});

  /* O sino (a carcasa da caixa): um domo chato. O volante esta dentro dele e
   * nao se modela — como o rotor da bomba da Fig 1. */
  const F_SINO = { o: [0, 0, 0], a: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] };
  const SINO = [];
  for (let i = 0; i <= 14; i += 1) {
    const ang = Math.PI - (i / 14) * Math.PI;
    SINO.push([19 * Math.cos(ang), 19 * Math.sin(ang)]);
  }
  SINO.push([15.56, -9], [-15.56, -9]);
  put("bloco", "sino", S(G.prismOf(F_SINO, SINO, -46, -30, P), { tone: "mid" }), A.prism(F_SINO, SINO, -46, -30, { name: "sino" }), {});
}

/* --------------------------------------------------------------- as cabecas */

{
  const cabecaDir = S(G.prismOf(F_DIR, CABECA, -X_FIM, X_FIM, P), { tone: "hi" });
  put("cabecas", "cabeca.dir", cabecaDir, A.prism(F_DIR, CABECA, -X_FIM, X_FIM, { name: "cabeca.dir" }), { m2: [0, 0, 24] });

  const cabecaEsq = S(G.prismOf(F_ESQ, CABECA, -X_FIM, X_FIM, P), { tone: "hi" });
  put("cabecas", "cabeca.esq", cabecaEsq, A.prism(F_ESQ, CABECA, -X_FIM, X_FIM, { name: "cabeca.esq" }), {});

  const tampaDir = S(G.prismOf(F_DIR, TAMPA, -X_FIM, X_FIM, P), { tone: "mid" });
  put("cabecas", "tampa.dir", tampaDir, A.prism(F_DIR, TAMPA, -X_FIM, X_FIM, { name: "tampa.dir" }), { m2: [0, 0, 24] });

  const tampaEsq = S(G.prismOf(F_ESQ, TAMPA, -X_FIM, X_FIM, P), { tone: "mid" });
  put("cabecas", "tampa.esq", tampaEsq, A.prism(F_ESQ, TAMPA, -X_FIM, X_FIM, { name: "tampa.esq" }), {});
}

/* --------------------------------------------------------------- a admissao */

{
  /* O colector preenche o V entre os dois bancos. */
  const F_ADM = { o: [0, 0, 0], a: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] };
  const ADM = [[-1.7, 10], [1.7, 10], [7.7, 20], [-7.7, 20]];
  const admPart = S(G.prismOf(F_ADM, ADM, -X_FIM, X_FIM, P), { tone: "hi" });
  put("admissao", "admissao.coletor", admPart, A.prism(F_ADM, ADM, -X_FIM, X_FIM, { name: "admissao.coletor" }), { m2: [0, 0, 26] });

  /* O carburador: o corpo quadrado com a cuba de latao. */
  const carb = { x: -6, y: -6, w: 12, d: 12, r: 1 };
  const carbPart = S(k.slabOf(carb, 20, 10, P, 5, 0.6), { tone: "hi" }) + S(k.slabOf(k.insetPlan(carb, 2.5), 26, 4, P, 4, 0.4), { tone: "hi" });
  put("admissao", "admissao.carburador", carbPart, A.box([-6, -6, 20], [6, 6, 30], { name: "admissao.carburador" }), { m2: [0, 0, 26] });

  /* O filtro de ar. */
  const filtroAr = S(k.cylinder(0, 0, 8, 30, 8, P, 40), { tone: "mid" });
  put("admissao", "admissao.filtro-ar", filtroAr, A.cylinder(0, 0, 8, 30, 38, { name: "admissao.filtro-ar" }), { m2: [0, 0, 26] });
}

/* --------------------------------------------------------------- os escapes */

{
  /* Os quatro tubos primarios de cada lado e o colector que os recebe.
   * A boca de cada tubo esta na face exterior da cabeca e o tubo segue a
   * perpendicular dessa face: nada se encaixa e o pintor ordena sem ciclos.
   * O colector e uma caixa cuja frente e perpendicular aos tubos. */
  const SECCAO_TUBO = [[-1.6, -1.6], [1.6, -1.6], [1.6, 1.6], [-1.6, 1.6]];
  const SECCAO_COLETOR = [[0, -5], [7, -5], [7, 5], [0, 5]];

  for (const lado of [1, -1]) {
    const rotulo = lado > 0 ? "dir" : "esq";
    const normal = lado > 0 ? [0, S45, -S45] : [0, -S45, -S45];
    const base = lado > 0 ? [25.81, 16.62] : [-25.81, 16.62];

    CILINDROS.forEach((x, indice) => {
      const frame = { o: [x, base[0], base[1]], a: normal, u: [1, 0, 0], v: [0, -normal[2], normal[1]] };
      const tubo = G.prismOf(frame, SECCAO_TUBO, 0, PRIMEIRO, P);
      put("escapes", "escape.tubo-" + rotulo + indice, S(tubo, { tone: "mid" }), A.prism(frame, SECCAO_TUBO, 0, PRIMEIRO, { name: "escape.tubo-" + rotulo + indice }), {});
    });

    const fim = [base[0] + normal[1] * PRIMEIRO, base[1] + normal[2] * PRIMEIRO];
    const coletorFrame =
      lado > 0
        ? { o: [0, fim[0], fim[1]], a: [1, 0, 0], u: [0, S45, -S45], v: [0, S45, S45] }
        : { o: [0, fim[0], fim[1]], a: [1, 0, 0], u: [0, -S45, -S45], v: [0, -S45, S45] };
    const coletor = G.prismOf(coletorFrame, SECCAO_COLETOR, -22, 22, P);
    put("escapes", "escape.coletor-" + rotulo, S(coletor, { tone: "mid" }), A.prism(coletorFrame, SECCAO_COLETOR, -22, 22, { name: "escape.coletor-" + rotulo }), {});
  }
}
/* ------------------------------------ a coluna de seccao (a peca que gasta) */

{
  /* O fole: o meio-canal do cilindro. Metade da parede de fora, a que fica
   * longe da camara, para o pistao se ver dentro — como um corte de oficina. */
  const fole = setor(FURO_SECCAO, FURO_SECCAO + PAREDE, (135 * Math.PI) / 180, (315 * Math.PI) / 180, 14);
  put("bloco", "secao.fole", S(G.prismOf(F_SECCAO, fole, S0_FOLE, S1_FOLE, P), { tone: "hi" }), A.prism(F_SECCAO, fole, S0_FOLE, S1_FOLE, { name: "secao.fole" }), {});

  /* O pistao: a liga, o que a Garantia troca. */
  put("bloco", "secao.pistao", S(G.solidOf([[S_PISTAO, 4.8], [S_COROA, 4.8]], F_SECCAO, P, { smooth: true }), { tone: "hi" }), A.solid(F_SECCAO, [[S_PISTAO, 4.8], [S_COROA, 4.8]], { name: "secao.pistao" }), { m3: [0, 6.36, -6.36] });

  /* Os aneis: os dois circulos que fazem a vedacao, no topo da coroa. */
  const anel1 = G.ringBand(S_COROA, S_COROA + 0.35, 4.85, 5.15, F_SECCAO, P);
  const anel2 = G.ringBand(S_COROA + 0.45, S_COROA + 0.8, 4.85, 5.15, F_SECCAO, P);
  const aneis = S(anel1, { tone: "hi" }) + S(anel2, { tone: "hi" });
  put("bloco", "secao.aneis", aneis, A.ring(F_SECCAO, S_COROA, S_COROA + 0.35, 4.85, 5.15, { name: "secao.aneis" }), { m3: [0, 6.36, -6.36] });

  /* A biela: do pino do virabrequim ate ao pistao. Termina por baixo dele,
   * sem entrar: com o eixo de perfil, a sobreposicao da biela e do pistao
   * invertia a ordem e o pintor nao tinha regra. */
  put("bloco", "secao.biela", S(G.solidOf([[-7, 1.3], [S_PISTAO, 1.3]], F_SECCAO, P, { smooth: true }), { tone: "mid" }), A.solid(F_SECCAO, [[-7, 1.3], [S_PISTAO, 1.3]], { name: "secao.biela" }), { m3: [0, 6.36, -6.36] });

  /* A valvula, a mola, o retenor e o balancim: a linha de comando, por cima
   * do fole, sem nada encaixado. */
  put("cabecas", "secao.valvula", S(G.solidOf([[S_VALVULA, 0.9], [35, 0.9]], F_SECCAO, P, { smooth: true }), { tone: "hi" }), A.solid(F_SECCAO, [[S_VALVULA, 0.9], [35, 0.9]], { name: "secao.valvula" }), {});

  /* A mola: uma helice de pontos. Registada como corpo solido (e nao como
   * anel), para a valvula nao ficar dentro do furo dela: com o anel, a
   * valvula aparecia ora a frente ora atras da mola. */
  const mola = helice(F_SECCAO, S_VALVULA, S_MOLA, 2.4, 6, 60);
  put("cabecas", "secao.mola", Dots(mola.map((p) => at(p)), { size: 0.55, tone: "mid" }), A.solid(F_SECCAO, [[S_VALVULA, 2.4], [S_MOLA, 2.4]], { name: "secao.mola" }), {});

  const retenor = G.ringBand(S_RETENOR, S_RETENOR + 0.8, 1.1, 1.7, F_SECCAO, P);
  put("cabecas", "secao.retenor", S(retenor, { tone: "hi" }), A.ring(F_SECCAO, S_RETENOR, S_RETENOR + 0.8, 1.1, 1.7, { name: "secao.retenor" }), {});

  const balancim = [[-4, -1], [4, -1], [4, 1], [-4, 1]];
  put("cabecas", "secao.balancim", S(G.prismOf(F_SECCAO, balancim, S_BALANCIM, S_BALANCIM + 2.4, P), { tone: "mid" }), A.prism(F_SECCAO, balancim, S_BALANCIM, S_BALANCIM + 2.4, { name: "secao.balancim" }), {});
}

/* --------------------------------------------------------------- as cotas */

/* As cotas sao anotacao, nao pecas: nao entram no registo do audit nem na
 * ordem de pintura. Cada numero vem de cotas.mjs. */
const numero = (valor, casas = 1) => valor.toFixed(casas).replace(".", ",");
const eixoSeccao = [F_SECCAO.o[0], F_SECCAO.o[1] + F_SECCAO.a[1] * S_COROA, F_SECCAO.o[2] + F_SECCAO.a[2] * S_COROA];

const COTAS = [
  cotaAltura([30, 15.56], 0, DECK, P, "H " + numero(V8.alturaTampo), { size: 4.6, away: 0, fonte: V8.fonte }),
  cotaTopo([CILINDROS[0], 0], [CILINDROS[1], 0], -28, P, numero(V8.passo), { size: 4.6, along: "x", fonte: V8.fonte }),
  cotaTopo([eixoSeccao[0] - FURO_SECCAO, eixoSeccao[1]], [eixoSeccao[0] + FURO_SECCAO, eixoSeccao[1]], eixoSeccao[2], P, "Ø " + numero(V8.furacao, 2), { size: 4.6, along: "x", away: 9, fonte: V8.fonte }),
].join("");

/* -------------------------------------------------------------- a cena toda */

sc.resolveMoves();
const svg = SO3D ? "" : k.figureSvg({
  width: W,
  height: H,
  label:
    "Motor V8 de sete litros em isometrico, com a seccao do cilindro a frente: bloco em V com dois bancos de quatro cilindros, cabecas de aluminio, colector de admissao com carburador e filtro de ar, oito tubos de escape com os colectores, o sino da caixa, e a coluna de seccao com o meio-canal do fole, o pistao, os aneis, a biela, a valvula, a mola, o retenor e o balancim.",
  body: [`<g class="it-all">${sc.groups(RAPIDO ? { states: [0, 1] } : {}).join("")}</g>`, `<g class="cotas">${COTAS}</g>`],
});

const PIECES = {
  bloco: { name: "Bloco, caleira e comando do motor" },
  cabecas: { name: "Cabecas e linha de valvulas" },
  admissao: { name: "Admissao: colector, carburador e filtro" },
  escapes: { name: "Escapes" },
};

const LEVELS = [
  { say: "Montado · um V8 de 7 litros, com o cilindro em seccao", pieces: [] },
  { say: "Quatro conjuntos: bloco, cabecas, admissao e escapes", pieces: ["bloco", "cabecas", "admissao", "escapes"] },
  { say: "A cabeca direita sobe · a linha de valvulas fica a vista", pieces: ["cabecas"] },
  { say: "O pistao, os aneis e a biela saem do cilindro", pieces: ["bloco"] },
];

const CAM = camerasFor(sc.items, W, H, at, [
  { focus: null },
  { focus: ["bloco", "cabecas", "admissao", "escapes"] },
  { focus: ["secao.valvula", "secao.mola", "secao.retenor", "secao.balancim", "cabeca.dir", "tampa.dir"] },
  { focus: ["secao.pistao", "secao.aneis", "secao.biela", "secao.fole"], zoom: 1.7 },
]);

const CAPTION =
  "Motor V8 de 427 cubic inches (7,0 litros) da Chevrolet, o big-block dos hot rods: bloco fundido em V de 90 graus, dois bancos de quatro cilindros com furação de 4,250 polegadas e curso de 3,70, cabecas de aluminio, colector de admissao com carburador, filtro de ar, oito tubos de escape primaries com os colectores de cada lado, e o sino da caixa no lado oposto. A coluna de seccao, a frente, mostra o que o bloco esconde: o meio-canal do fole com o pistao, os aneis, a biela, e por cima a valvula, a mola, o retenor e o balancim.";

const html = SO3D ? "" : page({
  fig: "Fig 5",
  title: "Motor V8 de 7 litros · secção · TW Automacao",
  theme: THEME,
  svg,
  pieces: PIECES,
  levels: LEVELS,
  cameras: CAM,
  caption: CAPTION,
  root: "tw",
  width: 1120,
  P,
});

const NAME = THEME === "light" ? "v8-light.html" : "v8.html";
/* A cena 3D: a mesma geometria auditada, noutro formato. A pagina abre
 * com duplo clique, sem rede e sem servidor - e o leitor pode rodar a
 * peca e descer as camadas como na figura. */
const cena = cena3d(sc.items, {
  fig: "Fig 5",
  titulo: "Motor V8 de 7 litros · secção · 3D · TW Automacao",
  levels: LEVELS,
  caption: CAPTION,
  cam: CAM,
  P,
  tema: "dark",
  slug: "v8",
  grupos: PIECES,
});
const pagina = pagina3d(cena);
writeFileSync(join(HERE, "v8-3d.html"), pagina);
console.log("wrote", "v8-3d.html", (pagina.length / 1024).toFixed(0) + " KB", sc.items.length + " items");

if (CENAS) {
  escreverCena(sc, {
    nome: "ANATOMIA_V8",
    ficheiro: join(HERE, "..", "cena", "anatomia-v8.js"),
    titulo: "Fig 5 (motor V8 de 7 litros)",
    fonte: "Fig 5 - motor V8 de 7 litros, auditado pelo kit Anatomy",
    pieces: PIECES,
    levels: LEVELS,
    gerador: "build-fig5-v8.mjs",
  });
} else if (!SO3D) {
  writeFileSync(join(HERE, NAME), html);
  console.log("wrote", NAME, (html.length / 1024).toFixed(0) + " KB", sc.items.length + " items");
}
if (AUDIT) sc.audit(RAPIDO ? { states: [0, 1], frames: [] } : {});
