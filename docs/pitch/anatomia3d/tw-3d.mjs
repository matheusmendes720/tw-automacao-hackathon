/**
 * tw-3d.mjs — as figuras do caderno de anatomia em three.js.
 *
 * As figuras isometricas (docs/pitch/anatomia/) sao SVG: um desenho que o kit
 * Anatomy compoe em quatro camadas. Esta camada passa-as a three.js — a
 * mesma cena 3D do planta-3d — para que o leitor possa rodar a peca e nao
 * apenas abrir as camadas.
 *
 * A geometria e a mesma: o gerador da figura regista, para cada peca, a forma
 * verdadeira (caixa, revolucao, prisma, esfera) que o audit mede. E desse
 * registo que sai a cena three.js — nao ha segunda implementacao da peca, e o
 * que a pagina mostra e o que o portao auditou.
 *
 * A camara e a mesma do desenho: a projecao isometrica do kit (R, D, V) e
 * reconstruida como uma camara ortografica, de modo que a cena 3D abre
 * exactamente como a figura e o utilizador pode rodar a partir dai.
 *
 * Contrato: um ficheiro HTML unico, three.js vendorizado em linha, sem rede.
 */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { A, CSS, MATERIAIS, cotasMundo, k } from "../anatomia/tw-kit.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url));

/* Os dois temas do kit, com as mesmas cores: a pagina 3D e a figura SVG tem
 * de ler como a mesma carta. */
export const TEMAS = {
  dark: {
    page: "#0b0b0b", card: "#131313", face: "#1b1b1b", top: "#1c1c1c",
    text: "#a3a3a3", strong: "#e6e6e6", muted: "#6e6e6e",
    linha: "#6a6a6a", cota: "#d4d4d4", corte: "#c65f5f",
    ambiente: 0.28, luz: 0.72, contraluz: 0.16,
  },
  light: {
    page: "#f2f2ef", card: "#fbfbfa", face: "#ffffff", top: "#ffffff",
    text: "#57575a", strong: "#18181a", muted: "#8c8c90",
    linha: "#8a8a8f", cota: "#26262a", corte: "#bf5a4a",
    ambiente: 0.5, luz: 0.68, contraluz: 0.14,
  },
};

/* ------------------------------------------------------------------ formas */

/**
 * A forma do kit em dados: so o que a cena three.js sabe construir.
 * Caixa, revolucao (o torno do kit), prisma e esfera sao os quatro formatos
 * que as figuras usam; uma forma fora destes e um bug do gerador, nao um caso
 * a treatmentar aqui.
 */
export function forma3d(shape) {
  if (!shape) return null;
  if (shape.kind === "box") {
    return { t: "caixa", o: shape.o.slice(), eixos: shape.axes.map((eixo) => eixo.slice()), meio: shape.half.slice() };
  }
  if (shape.kind === "body") {
    return {
      t: "revolucao", o: shape.F.o.slice(),
      eixo: shape.F.a.slice(), u: shape.F.u.slice(), v: shape.F.v.slice(),
      perfil: shape.poly.map((ponto) => ponto.slice()),
    };
  }
  if (shape.kind === "prism") {
    return {
      t: "prisma", o: shape.F.o.slice(),
      eixo: shape.F.a.slice(), u: shape.F.u.slice(), v: shape.F.v.slice(),
      poligono: shape.poly.map((ponto) => ponto.slice()),
      s0: shape.s0, s1: shape.s1,
    };
  }
  if (shape.kind === "ball") {
    return { t: "esfera", o: shape.o.slice(), r: shape.r };
  }
  return null;
}

/**
 * Os pontos do mundo de uma forma: servem para a caixa que a camera enquadra
 * e para o alcance da peca. E a mesma funcao que corre no browser (a cena
 * enquadra o nivel) — por isso e auto-suficiente: nao toca a nada de fora.
 */
export function pontosDaForma(forma) {
  if (!forma) return [];
  if (forma.t === "caixa") {
    const pontos = [];
    for (const x of [-1, 1]) {
      for (const y of [-1, 1]) {
        for (const z of [-1, 1]) {
          pontos.push([
            forma.o[0] + forma.eixos[0][0] * x * forma.meio[0] + forma.eixos[1][0] * y * forma.meio[1] + forma.eixos[2][0] * z * forma.meio[2],
            forma.o[1] + forma.eixos[0][1] * x * forma.meio[0] + forma.eixos[1][1] * y * forma.meio[1] + forma.eixos[2][1] * z * forma.meio[2],
            forma.o[2] + forma.eixos[0][2] * x * forma.meio[0] + forma.eixos[1][2] * y * forma.meio[1] + forma.eixos[2][2] * z * forma.meio[2],
          ]);
        }
      }
    }
    return pontos;
  }
  if (forma.t === "revolucao") {
    const pontos = [];
    for (const [s, r] of forma.perfil) {
      if (r <= 0) continue;
      for (let passo = 0; passo < 8; passo += 1) {
        const ang = (passo / 8) * Math.PI * 2;
        const c = Math.cos(ang);
        const s2 = Math.sin(ang);
        pontos.push([
          forma.o[0] + forma.eixo[0] * s + (forma.u[0] * c + forma.v[0] * s2) * r,
          forma.o[1] + forma.eixo[1] * s + (forma.u[1] * c + forma.v[1] * s2) * r,
          forma.o[2] + forma.eixo[2] * s + (forma.u[2] * c + forma.v[2] * s2) * r,
        ]);
      }
    }
    return pontos;
  }
  if (forma.t === "prisma") {
    const pontos = [];
    for (const [u, v] of forma.poligono) {
      for (const s of [forma.s0, forma.s1]) {
        pontos.push([
          forma.o[0] + forma.eixo[0] * s + forma.u[0] * u + forma.v[0] * v,
          forma.o[1] + forma.eixo[1] * s + forma.u[1] * u + forma.v[1] * v,
          forma.o[2] + forma.eixo[2] * s + forma.u[2] * u + forma.v[2] * v,
        ]);
      }
    }
    return pontos;
  }
  if (forma.t === "esfera") {
    const r = forma.r;
    return [
      [forma.o[0] - r, forma.o[1] - r, forma.o[2] - r],
      [forma.o[0] + r, forma.o[1] + r, forma.o[2] + r],
    ];
  }
  return [];
}

/* ------------------------------------------------------------------ a cena */

/**
 * A cena de uma figura: as pecas com a sua forma verdadeira, os niveis com a
 * caja que a camera enquadra e as cotas em coordenadas do mundo.
 *
 * A camera de cada nivel enquadra as pecas que nesse nivel se mexem, nas
 * posicoes em que ficam depois de mexidas — como na figura SVG, onde a camera
 * acompanha a peca que abriu. Enquadrar o que se mexe, e nao o que o desenho
 * anders.
 */
/**
 * As cameras da figura (camerasFor) em unidades do mundo: o mesmo
 * enquadramento que o desenho SVG usa em cada nivel, para a cena 3D abrir
 * como a figura e nao como uma vista nova. O rect da camera e [x, y, w, h] em
 * pixeles da carta; aqui vira a caixa que a camara ortografica enquadra.
 */
export function caixasDaFigura(cam, P) {
  if (!cam || !cam.length || !P) return null;
  const proj = k.cameraOf({ scale: P.scale, azimuth: P.azimuth, elevation: P.elevation });
  const K = proj.k;
  const O = P.origin;
  return cam.map((rect) => {
    const [x, y, w, h] = rect;
    return {
      x0: (x - O[0]) / K,
      x1: (x + w - O[0]) / K,
      y0: (O[1] - y - h) / K,
      y1: (O[1] - y) / K,
    };
  });
}

export function cena3d(items, { fig, titulo, levels, caption, P, cam, tema = "dark", slug, grupos = {} }) {
  const pecas = [];
  const todos = [];
  for (const item of items) {
    const forma = forma3d(item.shapes && item.shapes[0]);
    if (!forma) continue;
    const dobrada = item.dobra
      ? { eixo: item.dobra.eixo.slice(), angulo: item.dobra.angulo, nivel: item.dobra.nivel ?? 1, forma: forma3d(item.dobra.fechado) }
      : null;
    const registo = {
      nome: item.name,
      grupo: item.piece,
      material: item.material,
      m1: (item.m1 || [0, 0, 0]).slice(),
      m2: (item.m2 || [0, 0, 0]).slice(),
      m3: (item.m3 || [0, 0, 0]).slice(),
      forma,
      dobra: dobrada,
    };
    pecas.push(registo);
    for (const ponto of pontosDaForma(dobrada ? dobrada.forma : forma)) todos.push(ponto);
  }

  /* O alvo da camara e o centro da cena: e a partir dele que o enquadramento
   * de cada nivel se mede. */
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (const ponto of todos) {
    for (let i = 0; i < 3; i += 1) {
      if (ponto[i] < min[i]) min[i] = ponto[i];
      if (ponto[i] > max[i]) max[i] = ponto[i];
    }
  }
  const alvo = todos.length
    ? [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2]
    : [0, 0, 0];

  return {
    fig,
    titulo,
    slug,
    tema,
    caption,
    /* A vista de origem: a projecao da propria figura. A camara 3D abre
     * nela e o utilizador roda a partir dai. */
    vista: { az: P?.azimuth ?? 34, el: P?.elevation ?? 26 },
    /* As cameras da figura: o enquadramento de cada nivel, em unidades do
     * mundo. A cena 3D abre como o desenho e desce as camadas como ele. */
    camadas: caixasDaFigura(cam, P),
    pecas,
    niveis: levels.map((nivel) => ({ say: nivel.say, pecas: nivel.pieces ?? [] })),
    cotas: cotasMundo().map((cota) => ({ ...cota })),
    materiais: MATERIAIS,
    alvo,
    extensao: { min, max },
  };
}

/* ------------------------------------------------------------- a pagina */

/* A folha de estilo da cena: o canvas ocupa o palco, e o numero da cota
 * vive como etiqueta projectada por cima. */
export const CSS3D = `
.tw-stage{position:relative;height:min(74vh,760px);min-height:420px;cursor:grab;outline:none;overflow:hidden;background:var(--anatomy-card);border-radius:2px}
.tw-stage:active{cursor:grabbing}
.tw-stage canvas{display:block;width:100%;height:100%}
.tw-cota{position:absolute;left:0;top:0;pointer-events:none;color:var(--anatomy-hi);
  font-family:var(--anatomy-mono);white-space:nowrap;text-shadow:0 1px 3px #000,0 0 6px #000}
.tw-cota-valor{display:block}
.tw-cota-fonte{display:block;font-size:.56em;opacity:.62;letter-spacing:.01em}
.tw-stage[data-fontes="off"] .tw-cota-fonte{display:none}
.tw-gestos{display:flex;flex-wrap:wrap;align-items:center;gap:.9rem;padding:.5rem .2rem .1rem;font-size:.75rem;color:var(--anatomy-muted)}
.tw-gesto{display:inline-flex;align-items:center;gap:.45rem}
.tw-gesto input[type=range]{width:9rem;accent-color:var(--anatomy-hi)}
.tw-gesto-btn{font-size:.7rem;padding:.2rem .55rem}
.tw-tema{margin-left:auto}
`;

/**
 * A pagina 3D de uma figura: um ficheiro HTML unico, com o three.js
 * vendorizado em linha e o runtime em linha. Abre com duplo clique, sem
 * rede e sem servidor - o mesmo contrato do planta-3d.
 */
export function pagina3d(cena, { three, runtime } = {}) {
  const vendor = three ?? readFileSync(join(AQUI, "..", "vendor", "three.min.js"), "utf8");
  const codigo = runtime ?? readFileSync(join(AQUI, "runtime3d.js"), "utf8");
  const botoes = Object.entries(cena.grupos ?? {})
    .map(([id, grupo], indice) => {
      const nome = typeof grupo === "string" ? grupo : grupo.name;
      return `<button type="button" class="tw-part" data-part="${id}"><span class="tw-num">${String(indice + 1).padStart(2, "0")}</span>${nome}</button>`;
    })
    .join("");
  const dica = "Arrasta para rodar \u00b7 roda para aproximar \u00b7 clica para abrir a camada \u00b7 E: explode \u00b7 X: X-ray \u00b7 C: corte \u00b7 T: tema";
  const rotulo = cena.titulo + ". Arrasta para rodar; usa as setas para abrir as camadas.";
  const corpo = `<figure class="iso-figure tw">
  <div class="iso-plate">
    <div class="iso-plate-corners" aria-hidden="true">
      <span class="iso-plate-corner" data-corner="fig">${cena.fig}</span>
      <span class="iso-plate-corner" data-corner="title">${cena.titulo}</span>
      <span class="iso-plate-corner" data-corner="hint">${dica}</span>
      <span class="iso-plate-corner" data-corner="readout" data-readout>${cena.niveis[0].say}</span>
    </div>
    <div class="tw-stage" id="estagio" tabindex="0" role="slider" aria-label="${rotulo}" aria-valuemin="0" aria-valuemax="${cena.niveis.length - 1}" aria-valuenow="0" aria-valuetext="${cena.niveis[0].say}"></div>
    <div class="tw-controls"><span class="tw-hint">Rato: roda \u00b7 clica: abre a camada \u00b7 Esc: fecha \u00b7 E: explode \u00b7 X: X-ray \u00b7 C: corte \u00b7 T: tema</span><span class="tw-live" aria-live="polite" data-live>${cena.niveis[0].say}</span></div>
    <div class="tw-gestos">
      <label class="tw-gesto">Explode<input type="range" id="explode" min="0" max="100" step="1" value="0" aria-label="Explode: abrir o conjunto"></label>
      <span class="tw-gesto">Corte<button type="button" class="tw-part tw-gesto-btn" data-gesto="1" data-corte="x">X</button><button type="button" class="tw-part tw-gesto-btn" data-gesto="1" data-corte="y">Y</button><button type="button" class="tw-part tw-gesto-btn" data-gesto="1" data-corte="z">Z</button><button type="button" class="tw-part tw-gesto-btn" data-gesto="1" data-corte="">off</button></span>
      <label class="tw-gesto">Posi&ccedil;&atilde;o<input type="range" id="corte-pos" min="0" max="100" step="1" value="50" aria-label="Posicao do corte na extensao da cena"></label>
      <button type="button" class="tw-part tw-gesto-btn" data-gesto="1" id="xray">X-ray</button>
      <button type="button" class="tw-part tw-gesto-btn" data-gesto="1" id="fontes">Fontes</button>
    </div>
  </div>
  <figcaption class="iso-legend"><span class="tw-parts">${botoes}<button type="button" class="tw-part tw-tema" id="tema">Tema</button></span><span class="iso-caption">${cena.caption}</span></figcaption>
</figure>`;
  const dados = [
    "const D = " + JSON.stringify(cena) + ";",
    "const TEMAS = " + JSON.stringify(TEMAS) + ";",
    "const MAT = D.materiais;",
    "const pontosDaForma = " + pontosDaForma.toString() + ";",
    "",
  ].join("\n");
  return k.pageHtml({
    title: cena.titulo,
    theme: cena.tema,
    body: `<style>${CSS}</style><style>${CSS3D}</style>${corpo}`,
    script: [vendor, dados, codigo].join("\n"),
    width: 1240,
  });
}

