/**
 * build-catalogo.mjs — o catalogo unico dos seis modelos do caderno.
 *
 * Ha duas saidas do mesmo desenho: a figura SVG (anatomia/<nome>.html), a
 * pagina 3D da figura (anatomia/<nome>-3d.html) e o manifesto que a cena
 * WebGL consome (cena/anatomia-<nome>.js). Este script junta as tres em uma
 * lista: o que sao os modelos, onde esta cada versao, quantas pecas tem, que
 * camadas abre e que pegada ocupa (medida, nao escrita a mao).
 *
 * O catalogo e o que qualquer pagina 3D carrega para saber que modelos
 * existem — a composicao do pitch (composicao-servicos-3d.html), a planta
 * (docs/privado/produto/planta-3d/) e a landing. Uma fonte, varios sítios.
 *
 * A pegada e medida do manifesto com a mesma funcao que a cena usa
 * (cena/cena-three.js): nao ha medidas escritas a mao em lado nenhum.
 *
 * Uso:
 *   node docs/pitch/anatomia3d/build-catalogo.mjs               # so o catalogo
 *   node docs/pitch/anatomia3d/build-catalogo.mjs --verificar   # o catalogo esta em sintonia?
 *   node docs/pitch/anatomia3d/build-catalogo.mjs --regenerar   # e os manifestos
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(AQUI, "..", "..", "..");
const CENA = join(RAIZ, "docs", "pitch", "cena");

/* Os seis modelos do caderno, pela ordem das figuras. A linha e a de
 * servico que o modelo ilustra; a estacao e a cena da composicao 3D onde o
 * modelo entra (quando ha uma).
 *
 * O campo produto diz a orientacao de cada peca no pitch: true = entra como
 * produto da TW; false = e de um terceiro, e o campo terceiro nomeia o dono.
 * A Fig 5 (motor V8) passou a true por decisao do dono em 03/12/2026
 * (docs/pitch/anatomia-3d.md, lacuna 17, fechada). A Fig 6 (ETA) e de um
 * terceiro (SAAE Amparo/SP) e fica false. */
const MODELOS = [
  { id: "motobomba", figura: "ANATOMIA_MOTOBOMBA", gerador: "build-fig1-motobomba.mjs", manifest: "anatomia-motobomba.js", figuraSvg: "motobomba.html", figura3d: "motobomba-3d.html", titulo: "Conjunto motobomba acoplado", linha: "moto-bomba", estacao: 5, produto: true },
  { id: "painel", figura: "ANATOMIA_PAINEL", gerador: "build-fig2-painel.mjs", manifest: "anatomia-painel.js", figuraSvg: "painel.html", figura3d: "painel-3d.html", titulo: "Seccao do painel de comando", linha: "painel", estacao: 4, produto: true },
  { id: "incendio", figura: "ANATOMIA_INCENDIO", gerador: "build-fig3-incendio.mjs", manifest: "anatomia-incendio.js", figuraSvg: "incendio.html", figura3d: "incendio-3d.html", titulo: "Conjunto de incendio", linha: "incendio", estacao: 1, produto: true },
  { id: "hydro-mpc", figura: "ANATOMIA_HYDRO_MPC", gerador: "build-fig4-hydro-mpc.mjs", manifest: "anatomia-hydro-mpc.js", figuraSvg: "hydro-mpc.html", figura3d: "hydro-mpc-3d.html", titulo: "Conjunto de pressurizacao Hydro MPC-F", linha: "booster", estacao: 3, produto: true },
  { id: "v8", figura: "ANATOMIA_V8", gerador: "build-fig5-v8.mjs", manifest: "anatomia-v8.js", figuraSvg: "v8.html", figura3d: "v8-3d.html", titulo: "Motor V8 de 7 litros", linha: "motor", estacao: null, produto: true },
  { id: "eta", figura: "ANATOMIA_ETA", gerador: "build-fig6-eta.mjs", manifest: "anatomia-eta.js", figuraSvg: "eta.html", figura3d: "eta-3d.html", titulo: "ETA compacta de 100 L/s", linha: "eta", estacao: null, produto: false, terceiro: "SAAE Amparo/SP" }
];

/* O conversor partilhado da cena (cena/cena-three.js) e um script de browser;
 * o que o catalogo precisa dele e so a medida da pegada, que e matematica
 * pura. Corre-se dentro de um contexto isolado, sem three.js. */
function carregarConversor() {
  const fonte = readFileSync(join(CENA, "cena-three.js"), "utf8");
  const contexto = { globalThis: {} };
  vm.createContext(contexto);
  vm.runInContext(fonte, contexto);
  return contexto.globalThis.CENA_THREE;
}

const REGENERAR = process.argv.includes("--regenerar");
const VERIFICAR = process.argv.includes("--verificar");

if (REGENERAR) {
  const { execFileSync } = await import("node:child_process");
  for (const modelo of MODELOS) {
    console.log("gerando", modelo.manifest);
    execFileSync(process.execPath, [join(AQUI, "..", "anatomia", modelo.gerador), "--cena"], { cwd: RAIZ, stdio: "inherit" });
  }
}

const conversor = carregarConversor();
const modelos = [];

for (const modelo of MODELOS) {
  const ficheiro = join(CENA, modelo.manifest);
  await import(pathToFileURL(ficheiro).href);
  const manifesto = globalThis[modelo.figura];
  if (!manifesto) throw new Error("manifesto em falta: " + modelo.manifest);
  const extensao = conversor.extensao(manifesto.pecas);
  /* O referencial do kit tem o z para cima: o comprimento e x, a
   * profundidade e y e a altura e z. A medida e a mesma que a cena usa
   * (cena/cena-three.js, extensao) — nenhuma medida escrita a mao. */
  const tam = [0, 1, 2].map((eixo) => Math.round(extensao.max[eixo] - extensao.min[eixo]));
  modelos.push({
    id: modelo.id,
    figura: modelo.figura,
    titulo: modelo.titulo,
    linha: modelo.linha,
    estacao: modelo.estacao,
    produto: modelo.produto,
    terceiro: modelo.terceiro || null,
    gerador: modelo.gerador,
    manifest: "cena/" + modelo.manifest,
    figuraSvg: "anatomia/" + modelo.figuraSvg,
    figura3d: "anatomia/" + modelo.figura3d,
    pecas: manifesto.pecas.length,
    grupos: Object.keys(manifesto.grupos || {}),
    niveis: (manifesto.niveis || []).map((nivel) => ({ id: nivel.id, say: nivel.say })),
    pegada: { largura: tam[0], profundidade: tam[1], altura: tam[2] },
    extensao: { min: extensao.min.map((valor) => Math.round(valor)), max: extensao.max.map((valor) => Math.round(valor)) }
  });
}

const catalogo = {
  versao: 1,
  unidade: "mm",
  gerador: "docs/pitch/anatomia3d/build-catalogo.mjs",
  fonte: "Fig 1 a Fig 6 do caderno de anatomia (kit Anatomy), auditadas",
  modelos
};

const cabecalho = [
  "/* Catalogo dos seis modelos do caderno de anatomia.",
   " *",
   " * Gerado por: node docs/pitch/anatomia3d/build-catalogo.mjs",
   " * Consumido por: a composicao 3D do pitch, a planta 3D e a landing.",
   " *",
   " * Nao editar a mao: o ficheiro e reescrito pelo gerador. Para mudar a",
   " * geometria, muda-se a figura e corre-se o gerador de novo.",
   " */",
  "globalThis.ANATOMIA_MODELOS = " + JSON.stringify(catalogo, null, 2) + ";",
  ""
].join("\n");

const destino = join(CENA, "anatomia-modelos.js");

/* --verificar e o portao: o catalogo na arvore tem de ser exactamente o que o
 * gerador produz. Nao escreve nada — so diz se esta em sintonia. */
if (VERIFICAR) {
  const atual = existsSync(destino) ? readFileSync(destino, "utf8") : "";
  if (atual.replace(/\r\n/g, "\n") !== cabecalho) {
    console.error("FALHA: o catalogo esta desatualizado — corre: node docs/pitch/anatomia3d/build-catalogo.mjs");
    process.exit(1);
  }
  console.log("catalogo em sintonia:", modelos.length, "modelos");
} else {
  writeFileSync(destino, cabecalho, "utf8");
  console.log("wrote", destino, modelos.length, "modelos");
}
