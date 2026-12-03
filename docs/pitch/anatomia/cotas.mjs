/**
 * cotas.mjs - as medidas de catalogo que ancoram as tres figuras.
 *
 * Regra do repo: cada numero de uma figura vem da fonte que move a peca.
 * Este modulo e essa lista, por peca, com o valor em milimetros e a pagina de
 * catalogo de onde veio. As figuras importam daqui: nenhum numero de desenho
 * e escrito a mao no gerador.
 *
 * Escala das figuras: 1 unidade = 10 mm (MM_POR_UNIDADE).
 *
 * Fontes (todas verificadas em docs/pesquisa/fontes-planta-cad-catalogo.md):
 *   [1]  Habonim, "Flange dimensions" (ANSI B16.5 pag. 2-3, DIN EN 1092 pag. 10-12)
 *   [4]  WEG W22 frame 280 S/M IP55, desenho dimensional 09018ET3Y280S/M
 *   [31] WIKA manometro Bourdon 101.12, folha de dados
 *   [33] Weidmuller TS 35 x 7,5 (trilho DIN, DIN EN 60715)
 */

/** A figura desenha em unidades de 10 mm; o catalogo da milimetros. */
export const MM_POR_UNIDADE = 10;

/** Converte um valor de catalogo (mm) para unidades da figura. */
export const u = (mm) => mm / MM_POR_UNIDADE;

/* --------------------------------------------------------------- o motor */

/**
 * WEG W22, frame 280 S/M, IP55 (09018ET3Y280S/M): as cotas com nome da folha.
 * H e a altura do eixo (280 mm, o proprio frame IEC) e D o diametro do veio
 * (75 m6); as restantes sao as cotas da folha, com o nome que a folha lhes da.
 */
export const MOTOR_W22_280_SM = {
  A: 457, AB: 557, AC: 599, AD: 445, B: 368, C: 190, CA: "385/334",
  D: 75, E: 140, EA: 140, F: 20, FA: 18, G: 67.5, GB: 58, GF: 11,
  H: 280, HC: 580, HD: 700, K: 24, L: 1071, LC: 1223,
  d1: "DM20", d2: "DM20",
  fonte: "WEG W22 280 S/M IP55, desenho dimensional 09018ET3Y280S/M",
};

/* ---------------------------------------------------------------- flanges */

/**
 * ANSI B16.5 (Habonim): O e o diametro exterior, W o circulo de furos, Tf a
 * espessura, d o diametro do furo. As chaves sao as polegadas (NPS).
 */
export const FLANGE_ANSI_B16_5 = {
  150: {
    8: { O: 345, W: 298.5, Tf: 27, d: 22.23, furos: 8 },
    10: { O: 405, W: 362, Tf: 28.6, d: 25.4, furos: 12 },
  },
  300: {
    8: { O: 380, W: 330.2, Tf: 39.7, d: 25.4, furos: 12 },
    10: { O: 445, W: 387.4, Tf: 46.1, d: 28.58, furos: 16 },
  },
};

/** DIN EN 1092 (Habonim), em DN: as mesmas quatro medidas. */
export const FLANGE_DIN_EN1092 = {
  16: {
    100: { O: 220, W: 180, Tf: 20, d: 18, furos: 8 },
    150: { O: 285, W: 240, Tf: 22, d: 22, furos: 8 },
    200: { O: 340, W: 295, Tf: 24, d: 26, furos: 12 },
    250: { O: 405, W: 350, Tf: 26, d: 26, furos: 12 },
  },
  40: {
    200: { O: 375, W: 320, Tf: 34, d: 30, furos: 12 },
    250: { O: 450, W: 385, Tf: 38, d: 33, furos: 12 },
  },
};

/** O flange da descarga da Fig 1: DN200 PN40, como a BOM do conjunto. */
export const FLANGE_DESCARGA = {
  ...FLANGE_DIN_EN1092[40][200],
  fonte: "Habonim, Flange dimensions (DIN EN 1092, PN 40)",
};

/* ------------------------------------------------------- instrumentacao */

/**
 * WIKA Bourdon 101.12: corpo de 40, 50 ou 63 mm, ligacao G 1/4 B, R 1/8 ou
 * R 1/4, montagem center back mount, EN 837-1. A figura usa o corpo de 63.
 */
export const MANOMETRO_WIKA_101_12 = {
  diametros: [40, 50, 63],
  corpo: 63,
  ligacao: "G 1/4 B",
  norma: "EN 837-1",
  fonte: "WIKA 101.12, folha de dados",
};

/* -------------------------------------------------------------- o painel */

/** Trilho DIN TS35 (35 x 7,5 x 1 mm), furos a cada 25 mm, DIN EN 60715. */
export const TRILHO_TS35 = { altura: 35, profundidade: 7.5, espessura: 1, passoFuros: 25 };

/** O painel do descritivo tecnico da TW: 1900 + 100 x 1620 x 600, RAL 7035, IP-55. */
export const PAINEL = { largura: 1900, altura: 1620, profundidade: 600, cor: "RAL 7035", ip: "IP-55" };

/* --------------------------------------------------------------- o skid */

/** A chapa da base do skid da Fig 1: 2,4 x 1,1 m com 100 mm de espessura. */
export const BASE_SKID = {
  largura: 2400, fundo: 1100, espessura: 100,
  /* A chapa da base nao e medida de catalogo: e a dimensao da BOM do skid, o
   * unico lugar onde esta escrita no repo. */
  fonte: "BOM do skid da figura (valor do desenho, nao de catalogo)",
};


/* ------------------------------------------------------- a ETA compacta */

/**
 * A ETA compacta de 100 L/s em 4 modulos de 25 L/s, em PRFV: o caderno de
 * especificacoes tecnicas do SAAE Amparo/SP.
 *
 * Sao numeros de processo, nao cotas de desenho: o caderno remete as
 * dimensoes do modulo para o projeto executivo da contratada, e por isso a
 * geometria do invólucro sai do volume de floculacao (derivacao declarada
 * no dossie), nao de uma cota de catalogo.
 */
export const ETA_COMPACTA = {
  modulos: 4,
  vazaoTotal: 100,        // L/s
  vazaoModulo: 25,        // L/s
  turbidez: 800,          // NTU
  cor: 200,               // mg/L
  detencaoFloculacao: 20, // min (minimo)
  gradienteMax: 70,      // s-1
  gradienteMin: 10,      // s-1
  laminas: 37.5,         // mm (espacamento das placas do decantador)
  placa: 1200,           // mm (comprimento da placa, montada a 60 graus)
  visitaFiltro: 500,     // mm (boca de visita do filtro)
  passarela: 600,        // mm (largura minima)
  guardaCorpo: 42,       // mm (tubo principal do guarda-corpo)
  fonte: "PNCP - SAAE Amparo/SP, especificacoes tecnicas (ETA compacta 100 L/s em PRFV)",
};

/** O volume de floculacao de um modulo: 25 L/s durante 20 min. */
export const VOLUME_FLOCULACAO = 30000; // L

/** A calha Parshall da mistura rapida: tabela ASTM D1941 (a estacao tem 100 L/s). */
export const PARSHALL_ASTM = {
  garganta: 12,          // polegadas (W = 1 ft)
  largura: 304.8,        // mm (W, a garganta)
  vazaoMin: 3.1,         // L/s
  vazaoMax: 455.9,       // L/s
  fonte: "ASTM D1941 (ISO 9826) - tabela de capacidade hidraulica da calha Parshall",
};

/**
 * O preparo de produtos quimicos: tanques de 2500 L em polipropileno cinza
 * com agitador de eixo e helice em aco inox (projeto basico do SAMAE Gaspar).
 */
export const TANQUE_PREPARO = {
  volume: 2500,          // L
  material: "polipropileno cinza com proteccao UV",
  agitador: "eixo e helice em aco inox",
  fonte: "PNCP - SAMAE Gaspar/SC, projeto basico (preparo de produtos quimicos)",
};

/**
 * A UAP 2000 (Salher): unidade automatica de preparacao de polieletrólito.
 * E a peca que a UTR usa para preparar e dosar o polimero.
 */
export const UAP_2000 = {
  volume: 2000,          // L
  diametro: 1400,        // mm
  altura: 1300,          // mm
  comprimento: 2070,     // mm (A, o comprimento do conjunto)
  potencia: 1.4,         // kW
  fonte: "Salher - catalogo (REF: UAP), unidade automatica de preparacao de polieletrólito",
};

/** A bomba dosadora DME 375 (Grundfos): as cotas da fig. 18 do data booklet. */
export const DME_375 = {
  A: 238, B: 218, C: 410, D: 364, E: 230, F: 543, G: 95, H: 95, I: 246,
  vazao: 375,            // l/h
  pressao: 10,           // bar
  antiCav75: 282,        // l/h (com a funcao de anti-cavitacao a 75%)
  antiCav50: 210,        // l/h (a 50%)
  antiCav25: 101,        // l/h (a 25%)
  fonte: "Grundfos DME - data booklet, fig. 18 (dimensoes da DME 375) e tabela de dados tecnicos",
};

/**
 * A escala de cada figura: a ETA e uma planta de 100 L/s, muito maior que
 * as outras tres. 1 unidade = 10 mm nas figuras pequenas, 1 unidade = 50 mm
 * na ETA.
 */
export const ESCALA = { padrao: 10, eta: 50 };

/** Converte milimetros de catalogo para unidades da figura, na escala dada. */
export const uEm = (mm, escala) => mm / escala;

/* ------------------------------------------------- o conjunto Hydro MPC */

/**
 * Grundfos Hydro MPC-F com CR 45, 6 bombas CR 45-4, desenho C (quadro no
 * chao): a tabela de dados tecnicos da propria Grundfos.
 *
 * W e a largura, L1 o comprimento da seccao das bombas, L2 o comprimento da
 * seccao do quadro, H1 a altura ate ao topo do motor, H2 a altura do topo da
 * base da bomba, H3 a altura total do conjunto.
 */
export const HIDRO_MPC_6_CR45_4 = {
  bombas: 6,
  motor: 15,
  corrente: 168,
  peso: 1647,
  ligacao: "DN 200",
  tensao: "3 x 380-415 V, 50 Hz",
  W: 1390,
  L1: 3026,
  L2: 1000,
  H1: 1490,
  H2: 250,
  H3: 1500,
  eixoColectores: 1050,
  desenho: "C",
  fonte: "Grundfos, Hydro MPC - dados tecnicos (50 Hz), Hydro MPC-F com CR 45",
};

/**
 * A bomba CR 45-4 (15 kW): o esboco dimensional e a tabela de dimensoes e
 * pesos do caderno CR/CRE 45.
 *
 * B1 e a altura ate a cabeca da bomba, B1+B2 a altura total (1380 mm).
 * D1 e o comprimento da base no sentido da fila, D3 a largura maxima da
 * base, D2 o diametro do motor. A altura do bloco da base (140 mm) vem do
 * esboco dimensional.
 */
export const CR_45_4 = {
  B1: 909,
  altura: 1380,
  D1: 314,
  D2: 204,
  D3: 350,
  baseAltura: 140,
  peso: 180,
  motor: 15,
  fonte: "Grundfos, CR/CRE 45 - esboco dimensional e dimensoes e pesos",
};

/**
 * O motor V8 de 7 litros (427 cu in) da Chevrolet Performance.
 *
 * A guia de instalacao do ZZ427/480 e a pagina de catalogo do 427 dizem as
 * medidas em polegadas; aqui ficam em milimetros (1 polegada = 25,4 mm), para
 * as figuras poderem usar u(). As duas fontes dao o curso de duas maneiras
 * (3,70" na guia, 3,750" no catalogo): ficam os dois valores, lado a lado.
 */
export const MOTOR_V8_427 = {
  cilindrada: 427,
  litros: 7.0,
  furacao: 107.95,
  curso: 93.98,
  cursoCatalogo: 95.25,
  alturaTampo: 248.9,
  biela: 155.83,
  passo: 144.78,
  lsa: 110,
  potencia: 480,
  rotacao: 6000,
  fonte: "Chevrolet Performance, ZZ427/480 - guia de instalacao; pagina de catalogo do 427",
};

/**
 * O flange dos colectores: DN 200 PN 16, EN 1092-2 (1,6 MPa). O circulo de
 * furos e 295 mm, o exterior 340 mm, com 12 furos de 23 mm.
 */
export const FLANGE_DN200_PN16 = {
  O: 340,
  W: 295,
  Tf: 20,
  d: 23,
  furos: 12,
  fonte: "Grundfos, Hydro MPC - flange dimensions (PN 16, EN 1092-2)",
};


/**
 * A ETA compacta de 100 L/s em 4 modulos de 25 L/s do SAAE Amparo/SP.
 *
 * As medidas vem da planta e das especificacoes tecnicas do projeto
 * (PNCP, compra 2026/333: PROJETO_DA_ETA e ESPECIFICACOES_TECNICAS) e do
 * projeto basico da compra 2025/19 (tanques e bombas dosadoras).
 *
 * Duas medidas sao derivacao e vem marcadas como tal: o passo entre os seis
 * filtros (a fila apoia-se na base de 15210 mm) e as proporcoes do tanque de
 * 2500 L (o volume e da fonte; o diametro e a altura sao a geometria que da
 * esse volume).
 */
export const ETA_100L_S_4MOD = {
  vazaoTotal: 100,
  modulos: 4,
  moduloVazao: 25,
  ocupacao: { comprimento: 20000, largura: 14000 },
  filtro: { unidades: 6, diametro: 2000, alturaUtil: 3900 },
  decantador: { unidades: 2, comprimento: 6000, largura: 3000, alturaUtil: 3600 },
  floculador: {
    unidades: 2,
    series: 3,
    modulosSerie: 7,
    diametro: 800,
    alturaUtil: 3700,
    alturaTotal: 3900,
    /* A pegada nao vem escrita na fonte: sai do diametro das 21 camaras (7 numa
     * fila, 3 series a fundo) e das folgas que o desenho deixa entre elas.
     * E derivacao, e por isso vive aqui e nao a olho no gerador. */
    pegada: { comprimento: 6000, largura: 3000 },
  },
  bases: {
    filtros: { comprimento: 15210, largura: 2200, altura: 100 },
    decantador: { altura: 750 },
    floculador: { altura: 750 },
  },
  tubulacao: { dnominal: 300, pn: 10, material: "PRFV" },
  quimica: {
    tanques: 2,
    capacidade: 2500,
    diametro: 1600,
    altura: 1250,
    dme: {
      comprimento: 238,
      largura: 218,
      altura: 410,
      vazao: 375,
      pressao: 10,
      /* Derivacao: a fonte da TW so da a altura total (410 mm, que ja inclui
       * o motor). A altura da cabeca com o diafragma e o diametro do motor
       * sao leitura da imagem de catalogo. */
      alturaCabeca: 150,
      diametroMotor: 200,
    },
    /* A linha de dosagem (aspiracao e descarga) e o tubo que sobe ao lado da
     * bomba, ate ao ponto de injecao. */
    linha: { diametro: 150 },
    riser: { diametro: 150, altura: 3000 },
  },
  fonte:
    "SAAE Amparo/SP - PROJETO DA ETA (PRC-17-2024) e ESPECIFICACOES TECNICAS (PNCP 2026/333); projeto basico (PNCP 2025/19); Grundfos DME (5153618)",
};
