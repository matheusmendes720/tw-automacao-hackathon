/* runtime3d.js - a cena three.js das figuras de anatomia.
 *
 * Este ficheiro e lido pelo gerador (tw-3d.mjs) e embebido na pagina HTML:
 * um ficheiro unico, sem rede, que abre com duplo clique. E codigo de
 * browser: recebe D (a cena), TEMAS (as cores dos dois temas), MAT (a paleta
 * dos materiais) e pontosDaForma (a geometria que enquadra cada nivel).
 *
 * O mundo e o do kit Anatomy: o z para cima, as pecas colocadas tal como o
 * audit as mediu. A camara e ortografica e reconstroi a projecao isometrica
 * do desenho (R, D, V), de modo que a cena abre exactamente como a figura e
 * o utilizador pode rodar a partir dai.
 */

const el = (id) => document.getElementById(id);
const stage = el("estagio");
/* O leitura e o announcement sao marcados com atributos (o kit marca-os
 * assim), nao com ids. */
const readout = document.querySelector("[data-readout]");
const live = document.querySelector("[data-live]");
const botoes = Array.from(document.querySelectorAll(".tw-part"));
const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)");

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
/* O corte ao vivo e um plano de recorte: precisa do recorte local. */
renderer.localClippingEnabled = true;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000);
camera.matrixAutoUpdate = false;
camera.matrixWorldAutoUpdate = false;

const ambiente = new THREE.AmbientLight(0xffffff, 0.5);
const sol = new THREE.DirectionalLight(0xffffff, 1);
const contraluz = new THREE.DirectionalLight(0xffffff, 0.3);
scene.add(ambiente, sol, contraluz, sol.target);

/* O material de cada peca: a paleta do caderno, com o mesmo metal ou nao. */
const METALICOS = { metal: 1, inox: 1, bronze: 1, dourado: 1 };
/* Os materiais da cena: o X-ray e o corte mexem neles. */
const MATERIAIS_PECA = [];
const MATERIAIS_LINHA = [];
function materialDe(nome) {
  const base = MAT[nome] ? MAT[nome].base : "#a8b2c1";
  const metalico = METALICOS[nome] ? 1 : 0;
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(base),
    roughness: metalico ? 0.36 : 0.66,
    metalness: metalico ? 0.55 : 0.08,
  });
  MATERIAIS_PECA.push(mat);
  return mat;
}

/* A area com sinal de um contorno no plano: decide o sentido da extrusao. */
function area2D(pontos) {
  let soma = 0;
  for (let i = 0; i < pontos.length; i += 1) {
    const a = pontos[i];
    const b = pontos[(i + 1) % pontos.length];
    soma += a[0] * b[1] - b[0] * a[1];
  }
  return soma / 2;
}

/* A malha de uma peca: a forma verdadeira que o audit mediu. */
function malhar(forma, mat) {
  if (forma.t === "caixa") {
    const geo = new THREE.BoxGeometry(2 * forma.meio[0], 2 * forma.meio[1], 2 * forma.meio[2]);
    const malha = new THREE.Mesh(geo, mat);
    const matriz = new THREE.Matrix4().makeBasis(
      new THREE.Vector3().fromArray(forma.eixos[0]),
      new THREE.Vector3().fromArray(forma.eixos[1]),
      new THREE.Vector3().fromArray(forma.eixos[2]));
    matriz.setPosition(new THREE.Vector3().fromArray(forma.o));
    malha.matrixAutoUpdate = false;
    malha.matrix.copy(matriz);
    return malha;
  }
  if (forma.t === "revolucao") {
    const perfil = forma.perfil.map((ponto) => new THREE.Vector2(Math.max(ponto[1], 0.0001), ponto[0]));
    const geo = new THREE.LatheGeometry(perfil, 32);
    const malha = new THREE.Mesh(geo, mat);
    const matriz = new THREE.Matrix4().makeBasis(
      new THREE.Vector3().fromArray(forma.u),
      new THREE.Vector3().fromArray(forma.eixo),
      new THREE.Vector3().fromArray(forma.v).negate());
    matriz.setPosition(new THREE.Vector3().fromArray(forma.o));
    malha.matrixAutoUpdate = false;
    malha.matrix.copy(matriz);
    return malha;
  }
  if (forma.t === "prisma") {
    const pontos = forma.poligono.slice();
    if (area2D(pontos) < 0) pontos.reverse();
    const contorno = new THREE.Shape();
    pontos.forEach((ponto, indice) => {
      if (indice === 0) contorno.moveTo(ponto[0], ponto[1]);
      else contorno.lineTo(ponto[0], ponto[1]);
    });
    contorno.closePath();
    const geo = new THREE.ExtrudeGeometry(contorno, { depth: forma.s1 - forma.s0, bevelEnabled: false, curveSegments: 1 });
    const malha = new THREE.Mesh(geo, mat);
    const matriz = new THREE.Matrix4().makeBasis(
      new THREE.Vector3().fromArray(forma.u),
      new THREE.Vector3().fromArray(forma.v),
      new THREE.Vector3().fromArray(forma.eixo));
    matriz.setPosition(new THREE.Vector3().fromArray(forma.o)
      .addScaledVector(new THREE.Vector3().fromArray(forma.eixo), forma.s0));
    malha.matrixAutoUpdate = false;
    malha.matrix.copy(matriz);
    return malha;
  }
  if (forma.t === "esfera") {
    const geo = new THREE.SphereGeometry(forma.r, 24, 16);
    const malha = new THREE.Mesh(geo, mat);
    malha.matrixAutoUpdate = false;
    malha.matrix.makeTranslation(forma.o[0], forma.o[1], forma.o[2]);
    return malha;
  }
  return null;
}

const pecas = [];
for (const peca of D.pecas) {
  /* A folha que dobra nasce fechada e roda a partir da dobradica: e o
   * angulo que o generator auditou que a porta fica aberta. */
  const malha = malhar(peca.dobra ? peca.dobra.forma : peca.forma, materialDe(peca.material));
  if (!malha) continue;
  malha.castShadow = true;
  malha.receiveShadow = true;
  malha.userData = { peca: peca, base: malha.matrix.clone() };
  scene.add(malha);
  pecas.push(malha);
}

/* As cotas: a linha no espaco e o numero como etiqueta projectada. */
const cotas = [];
for (const cota of D.cotas) {
  const pontos = [];
  let onde;
  const t = cota.tick || 2.2;
  if (cota.tipo === "topo") {
    const dx = cota.b[0] - cota.a[0];
    const dy = cota.b[1] - cota.a[1];
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len, px = -uy, py = ux;
    const marca = (ponto, sinal) => [ponto[0] + ux * t + px * t * sinal, ponto[1] + uy * t + py * t * sinal];
    const linha = [
      [cota.a[0], cota.a[1], cota.z], marca(cota.a, 1), marca(cota.a, -1),
      [cota.a[0], cota.a[1], cota.z], [cota.b[0], cota.b[1], cota.z],
      marca(cota.b, -1), marca(cota.b, 1), [cota.b[0], cota.b[1], cota.z],
      [cota.a[0], cota.a[1], cota.z],
    ];
    for (const ponto of linha) pontos.push(new THREE.Vector3(ponto[0], ponto[1], ponto[2]));
    const meio = [(cota.a[0] + cota.b[0]) / 2 + px * cota.away, (cota.a[1] + cota.b[1]) / 2 + py * cota.away];
    onde = new THREE.Vector3(meio[0], meio[1], cota.z);
  } else {
    const linha = [
      [cota.at[0], cota.at[1], cota.z0], [cota.at[0] + t, cota.at[1], cota.z0 + t],
      [cota.at[0] - t, cota.at[1], cota.z0 - t], [cota.at[0], cota.at[1], cota.z0],
      [cota.at[0], cota.at[1], cota.z1], [cota.at[0] - t, cota.at[1], cota.z1 - t],
      [cota.at[0] + t, cota.at[1], cota.z1 + t], [cota.at[0], cota.at[1], cota.z1],
      [cota.at[0], cota.at[1], cota.z0],
    ];
    for (const ponto of linha) pontos.push(new THREE.Vector3(ponto[0], ponto[1], ponto[2]));
    onde = new THREE.Vector3(cota.at[0] + cota.away, cota.at[1], cota.z1);
  }
  const geometria = new THREE.BufferGeometry().setFromPoints(pontos);
  const linha = new THREE.Line(geometria, new THREE.LineBasicMaterial({ color: 0xd4d4d4, transparent: true, opacity: 0.7 }));
  MATERIAIS_LINHA.push(linha.material);
  scene.add(linha);
  const marca = document.createElement("span");
  marca.className = "tw-cota";
  const valor = document.createElement("span");
  valor.className = "tw-cota-valor";
  valor.textContent = cota.texto;
  marca.appendChild(valor);
  /* A proveniencia do numero: de onde veio o valor, como manda a regra do
   * repo - nenhum numero de desenho sem fonte. */
  if (cota.fonte) {
    const fonte = document.createElement("span");
    fonte.className = "tw-cota-fonte";
    fonte.textContent = etiquetaDaFonte(cota.fonte);
    fonte.title = cota.fonte;
    marca.appendChild(fonte);
  }
  stage.appendChild(marca);
  cotas.push({ cota: cota, linha: linha, onde: onde, marca: marca });
}

/* A projecao isometrica do kit: as tres bases da vista (a do ecra para a
 * direita, a do ecra para baixo e a de profundidade). Sao as mesmas formulas
 * do kit, para a cena 3D abrir exactamente como a figura. */
function eixoDaVista(az, el) {
  const a = (az * Math.PI) / 180;
  const e = (el * Math.PI) / 180;
  const sinA = Math.sin(a), cosA = Math.cos(a);
  const sinE = Math.sin(e), cosE = Math.cos(e);
  return {
    R: [sinA, -cosA, 0],
    D: [cosA * sinE, sinA * sinE, -cosE],
    V: [cosA * cosE, sinA * cosE, sinE],
  };
}

/* Rodar um ponto em torno de um eixo vertical (a dobradica da porta). */
function rodar(p, eixo, theta) {
  const dx = p[0] - eixo[0];
  const dy = p[1] - eixo[1];
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  return [eixo[0] + dx * c - dy * s, eixo[1] + dx * s + dy * c, p[2]];
}

/* Os pontos de uma peca no nivel dado: onde a peca fica depois de mexida, e
 * a folha rodada a partir da dobradica. */
function pontosDaPeca(peca, nivel) {
  const move = [0, 0, 0];
  if (nivel >= 1) for (let i = 0; i < 3; i += 1) move[i] += peca.m1[i];
  if (nivel >= 2) for (let i = 0; i < 3; i += 1) move[i] += peca.m2[i];
  if (nivel >= 3) for (let i = 0; i < 3; i += 1) move[i] += peca.m3[i];
  const dobrada = !!(peca.dobra && nivel >= (peca.dobra.nivel || 1));
  const theta = dobrada ? peca.dobra.angulo : 0;
  const out = [];
  for (const ponto of pontosDaForma(dobrada ? peca.dobra.forma : peca.forma)) {
    let p = [ponto[0] + move[0], ponto[1] + move[1], ponto[2] + move[2]];
    if (dobrada) p = rodar(p, peca.dobra.eixo, theta);
    const desl = desloca(peca);
    out.push([p[0] + desl[0], p[1] + desl[1], p[2] + desl[2]]);
  }
  return out;
}

/* A caixa que a camera enquadra no nivel dado: as pecas que nesse nivel se
 * mexem, projectadas na vista. Enquadrar o que se mexe, e nao o que o
 * desenho anders.
 *
 * A figura SVG ja traz a camera de cada nivel (camerasFor): o rect que ela
 * enquadra no papel. A cena 3D enquadra esse mesmo rect - a union com a caixa
 * dinamica, para quando o utilizador roda a peca a moldura cresca com o que
 * passa a caber fora dela. */
function caixaDoNivel(indice, vista) {
  const pontos = [];
  for (const peca of D.pecas) {
    if (indice > 0) {
      const canal = "m" + indice;
      if (!peca[canal].some((valor) => valor !== 0)) continue;
    }
    for (const p of pontosDaPeca(peca, indice)) pontos.push(p);
  }
  let dinamica = null;
  if (pontos.length) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of pontos) {
      /* A base da camara e (R, -D, V): o x e como o desenho, mas o y vem
       * com o sinal trocado (o D do kit aponta para baixo no ecra). */
      const x = vista.R[0] * p[0] + vista.R[1] * p[1] + vista.R[2] * p[2];
      const y = -(vista.D[0] * p[0] + vista.D[1] * p[1] + vista.D[2] * p[2]);
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    dinamica = { x0: x0, y0: y0, x1: x1, y1: y1 };
  }
  const figura = D.camadas && D.camadas[indice];
  if (!figura) return dinamica;
  if (!dinamica) return figura;
  return {
    x0: Math.min(figura.x0, dinamica.x0),
    y0: Math.min(figura.y0, dinamica.y0),
    x1: Math.max(figura.x1, dinamica.x1),
    y1: Math.max(figura.y1, dinamica.y1),
    margem: 1,
  };
}

/* A profundidade da cena: o que a camara ortografica tem de cobrir. */
function profundidadeDaCena(vista) {
  let max = -Infinity, min = Infinity;
  for (const peca of D.pecas) {
    for (let nivel = 0; nivel < 3; nivel += 1) {
      for (const p of pontosDaPeca(peca, nivel)) {
        const d = vista.V[0] * p[0] + vista.V[1] * p[1] + vista.V[2] * p[2];
        if (d > max) max = d;
        if (d < min) min = d;
      }
    }
  }
  return { max: max, min: min };
}

/* O rodar do utilizador: o que o desenho nao tinha, e o que uma cena 3D da
 * de graca. O azimute e a elevacao sao offsets sobre a vista da figura. */
let dAz = 0, dEl = 0, zoom = 1;
let vistaAtual = null;
let caixas = [];

const meiaExtensao = () => {
  const e = D.extensao;
  const dx = (e.max[0] - e.min[0]) / 2;
  const dy = (e.max[1] - e.min[1]) / 2;
  const dz = (e.max[2] - e.min[2]) / 2;
  return Math.max(1, Math.hypot(dx, dy, dz));
};

function actualizarLuz() {
  const R = vistaAtual.R;
  const alvo = D.alvo;
  const L = meiaExtensao() * 20;
  sol.position.set(alvo[0] - R[0] * L * 0.85, alvo[1] - R[1] * L * 0.85, alvo[2] + L * 0.55);
  sol.target.position.set(alvo[0], alvo[1], alvo[2]);
  sol.target.updateMatrixWorld();
  contraluz.position.set(alvo[0] + R[0] * L * 0.6, alvo[1] + R[1] * L * 0.6, alvo[2] + L * 0.25);
  contraluz.target.position.set(alvo[0], alvo[1], alvo[2]);
  contraluz.target.updateMatrixWorld();
}

function recalcular() {
  vistaAtual = eixoDaVista(D.vista.az + dAz, D.vista.el + dEl);
  actualizarLuz();
  /* A camara de sombra abraaca o que a luz apanha: um near/far folgado
   * (de 1 a 78000) dava acne em toda a cena e as pecas ficavam pretas. */
  const raio = meiaExtensao();
  const distancia = raio * 20;
  sol.shadow.camera.left = -raio * 1.6;
  sol.shadow.camera.right = raio * 1.6;
  sol.shadow.camera.top = raio * 1.6;
  sol.shadow.camera.bottom = -raio * 1.6;
  sol.shadow.camera.near = distancia - raio * 3;
  sol.shadow.camera.far = distancia + raio * 3;
  sol.shadow.bias = -0.0006;
  sol.shadow.normalBias = raio * 0.004;
  sol.shadow.camera.updateProjectionMatrix();
}

/* Os tres canais de nivel (m1, m2, m3), a mola da dobra e a da camara: o
 * mesmo modelo de mola da figura SVG, para que o gesto se pareca. */
const niveis = [0, 0, 0];
const alvos = [0, 0, 0];
const taxas = [0, 0, 0];
let nivel = 0;
let cam = 0, camTaxa = 0;
let dobrado = 0, dobradoTaxa = 0;

function passo(valor, taxa, objetivo, dt) {
  if (menosMovimento.matches) return [objetivo, 0];
  let x = valor;
  let v = taxa;
  for (let i = 0; i < 4; i += 1) {
    v += ((objetivo - x) * 70 - v * 15) * (dt / 4);
    x += v * (dt / 4);
  }
  if (Math.abs(objetivo - x) < 0.001 && Math.abs(v) < 0.001) return [objetivo, 0];
  return [x, v];
}

function descrever() {
  const texto = D.niveis[nivel].say;
  if (readout.textContent !== texto) readout.textContent = texto;
  if (live.textContent !== texto) live.textContent = texto;
  stage.setAttribute("aria-valuenow", String(nivel));
  stage.setAttribute("aria-valuetext", texto);
  botoes.forEach((botao) => {
    botao.toggleAttribute("data-on", D.niveis[nivel].pecas.includes(botao.dataset.part));
  });
}

function nivelPara(proximo) {
  proximo = Math.max(0, Math.min(D.niveis.length - 1, proximo));
  if (proximo === nivel) return;
  nivel = proximo;
  for (let i = 0; i < 3; i += 1) alvos[i] = nivel > i ? 1 : 0;
  descrever();
  correr();
}

function colocarPecas() {
  for (const malha of pecas) {
    const peca = malha.userData.peca;
    const matriz = malha.userData.base.clone();
    if (peca.dobra) {
      const eixo = peca.dobra.eixo;
      const theta = peca.dobra.angulo * dobrado;
      matriz.premultiply(
        new THREE.Matrix4().makeTranslation(eixo[0], eixo[1], 0)
          .multiply(new THREE.Matrix4().makeRotationZ(theta))
          .multiply(new THREE.Matrix4().makeTranslation(-eixo[0], -eixo[1], 0)));
    }
    const move = [
      peca.m1[0] * niveis[0] + peca.m2[0] * niveis[1] + peca.m3[0] * niveis[2],
      peca.m1[1] * niveis[0] + peca.m2[1] * niveis[1] + peca.m3[1] * niveis[2],
      peca.m1[2] * niveis[0] + peca.m2[2] * niveis[1] + peca.m3[2] * niveis[2],
    ];
    matriz.premultiply(new THREE.Matrix4().makeTranslation(move[0], move[1], move[2]));
    const desl = desloca(peca);
    if (desl[0] || desl[1] || desl[2]) {
      matriz.premultiply(new THREE.Matrix4().makeTranslation(desl[0], desl[1], desl[2]));
    }
    malha.matrix.copy(matriz);
  }
}

function aplicarCamera(caixa) {
  const largura = stage.clientWidth;
  const altura = stage.clientHeight;
  if (caixa && largura > 0 && altura > 0) {
    let w = caixa.x1 - caixa.x0;
    let h = caixa.y1 - caixa.y0;
    if (w <= 0) w = 1;
    if (h <= 0) h = 1;
    const aspecto = largura / altura;
    if (w / h < aspecto) w = h * aspecto;
    else h = w / aspecto;
    const margem = caixa.margem || 1.16;
    w *= margem * zoom;
    h *= margem * zoom;
    const cx = (caixa.x0 + caixa.x1) / 2;
    const cy = (caixa.y0 + caixa.y1) / 2;
    camera.left = cx - w / 2;
    camera.right = cx + w / 2;
    camera.top = cy + h / 2;
    camera.bottom = cy - h / 2;
  }
  const V = vistaAtual.V;
  const prof = profundidadeDaCena(vistaAtual);
  const folga = Math.max(1, (prof.max - prof.min) * 0.02);
  const perto = folga;
  const longe = (prof.max - prof.min) + folga + 1;
  const m = new THREE.Matrix4();
  m.set(
    vistaAtual.R[0], vistaAtual.R[1], vistaAtual.R[2], 0,
    -vistaAtual.D[0], -vistaAtual.D[1], -vistaAtual.D[2], 0,
    V[0], V[1], V[2], -(prof.max + perto),
    0, 0, 0, 1
  );
  /* A camara: matrixWorld e a sua colocacao no mundo (o inverso da vista)
   * e matrixWorldInverse e a vista propriamente dita - e ela que o three.js
   * usa para transformar o mundo em espaco de camara. A linha (R, -D, V) e a
   * da figura: o V do kit aponta para quem olha (e o depthOf), por isso a
   * camara fica desse lado e a profundidade cresce para o observador. */
  const inv = new THREE.Matrix4().copy(m).invert();
  camera.matrix.copy(inv);
  camera.matrixWorld.copy(inv);
  camera.matrixWorldInverse.copy(m);
  camera.near = perto;
  camera.far = longe;
  camera.updateProjectionMatrix();
}

function desenhar() {
  colocarPecas();
  if (corteEixo) colocarTampa();
  /* As caixas seguem o explode: a peca que abre tem de caber na moldura. */
  caixas = D.niveis.map((_, indice) => caixaDoNivel(indice, vistaAtual));
  const baixo = Math.floor(cam);
  const a = caixas[Math.min(caixas.length - 1, baixo)];
  const b = caixas[Math.min(caixas.length - 1, baixo + 1)];
  let caixa = a;
  if (a && b) {
    const t = cam - baixo;
    caixa = {
      x0: a.x0 + (b.x0 - a.x0) * t,
      y0: a.y0 + (b.y0 - a.y0) * t,
      x1: a.x1 + (b.x1 - a.x1) * t,
      y1: a.y1 + (b.y1 - a.y1) * t,
      margem: a.margem,
    };
  } else if (!a && b) {
    caixa = b;
  }
  aplicarCamera(caixa);
  const largura = stage.clientWidth;
  const altura = stage.clientHeight;
  const porUnidade = camera.right > camera.left ? largura / (camera.right - camera.left) : 1;
  for (const cota of cotas) {
    const p = cota.onde.clone();
    p.applyMatrix4(camera.matrixWorldInverse);
    p.applyMatrix4(camera.projectionMatrix);
    const x = (p.x * 0.5 + 0.5) * largura;
    const y = (-p.y * 0.5 + 0.5) * altura;
    cota.marca.style.transform = "translate(-50%,-50%) translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
    const tamanho = Math.max(9, Math.min(34, (cota.cota.size || 5.4) * porUnidade));
    cota.marca.style.fontSize = tamanho.toFixed(1) + "px";
    /* Com o conjunto aberto, a cota ja nao mede nada: some. */
    const opacidade = Math.max(0, 1 - explode * 1.8);
    cota.linha.material.opacity = 0.7 * opacidade;
    cota.marca.style.opacity = String(opacidade);
  }
}

let quadro = 0;
let ultimo = 0;
let visivel = true;
function tick(agora) {
  const dt = ultimo ? Math.min((agora - ultimo) / 1000, 1 / 30) : 1 / 60;
  ultimo = agora;
  let mexendo = false;
  for (let i = 0; i < 3; i += 1) {
    const par = passo(niveis[i], taxas[i], alvos[i], dt);
    niveis[i] = par[0];
    taxas[i] = par[1];
    if (niveis[i] !== alvos[i]) mexendo = true;
  }
  const parCam = passo(cam, camTaxa, nivel, dt);
  cam = parCam[0];
  camTaxa = parCam[1];
  if (cam !== nivel) mexendo = true;
  const alvoDobra = D.pecas.some((peca) => peca.dobra && nivel >= (peca.dobra.nivel || 1)) ? 1 : 0;
  const parDobra = passo(dobrado, dobradoTaxa, alvoDobra, dt);
  dobrado = parDobra[0];
  dobradoTaxa = parDobra[1];
  if (dobrado !== alvoDobra) mexendo = true;
  const parExplode = passo(explode, explodeTaxa, explodeAlvo, dt);
  explode = parExplode[0];
  explodeTaxa = parExplode[1];
  if (explode !== explodeAlvo) mexendo = true;
  desenhar();
  renderer.render(scene, camera);
  quadro = visivel && mexendo ? requestAnimationFrame(tick) : 0;
}
const correr = () => {
  if (!quadro) {
    ultimo = 0;
    quadro = requestAnimationFrame(tick);
  }
};

/* ------------------------------------------------------------------ gestos */

/* Os quatro gestos que a pesquisa de 03/12/2026 trouxe do sector (dossie
 * docs/pesquisa/plantas-virtuais-3d-web.md): explode continuo, corte ao
 * vivo, modo X-ray e o rotulo de proveniencia do numero. */

/* O explode: cada peca afasta-se do centro da cena. A distancia sai da
 * propria geometria - a distancia ao centro mais o raio da peca - e nao ha
 * medida escrita a mao: o valor e onde a peca esta. */
const EXPLODE = new Map();
let explode = 0;
let explodeAlvo = 0;
let explodeTaxa = 0;

function medidaDaPeca(peca) {
  const pontos = pontosDaForma(peca.forma);
  const soma = [0, 0, 0];
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (const ponto of pontos) {
    for (let i = 0; i < 3; i += 1) {
      soma[i] += ponto[i];
      if (ponto[i] < min[i]) min[i] = ponto[i];
      if (ponto[i] > max[i]) max[i] = ponto[i];
    }
  }
  const n = pontos.length || 1;
  return {
    centro: [soma[0] / n, soma[1] / n, soma[2] / n],
    raio: Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]) / 2,
  };
}

function medirExplode() {
  const centro = D.alvo;
  for (const peca of D.pecas) {
    const medida = medidaDaPeca(peca);
    const d = [
      medida.centro[0] - centro[0],
      medida.centro[1] - centro[1],
      medida.centro[2] - centro[2],
    ];
    const comp = Math.hypot(d[0], d[1], d[2]);
    const dir = comp > 1e-9 ? [d[0] / comp, d[1] / comp, d[2] / comp] : [0, 0, 1];
    EXPLODE.set(peca.nome, { dir: dir, dist: comp + medida.raio });
  }
}
medirExplode();

/* O deslocamento de uma peca com o explode corrente. */
function desloca(peca) {
  const medida = EXPLODE.get(peca.nome);
  if (!medida || !explode) return [0, 0, 0];
  return [
    medida.dir[0] * medida.dist * explode,
    medida.dir[1] * medida.dist * explode,
    medida.dir[2] * medida.dist * explode,
  ];
}

/* O corte ao vivo: um plano de recorte que corta a cena, num dos tres
 * eixos. A posicao e uma percentagem da extensao da cena nesse eixo. */
const EIXOS = { x: 0, y: 1, z: 2 };
const planoCorte = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
let corteEixo = null;
let cortePercent = 50;
/* A face de corte solida: o corte plano deixa o interior da peca aberto;
 * a face fecha-o. A tecnica e a do stencil: marca-se o interior solido (as
 * costas da peca incrementam, a frente decrementam) e desenha-se um plano
 * onde o stencil ficou marcado. E o que o Explodium faz e o que o corte
 * plano nao fazia. */
const CORTE = "#c65f5f";
const VETOR_EIXO = {
  x: new THREE.Vector3(1, 0, 0),
  y: new THREE.Vector3(0, 1, 0),
  z: new THREE.Vector3(0, 0, 1),
};
const EIXO_Z = new THREE.Vector3(0, 0, 1);
const QUAT_EIXO = {
  x: new THREE.Quaternion().setFromUnitVectors(EIXO_Z, VETOR_EIXO.x),
  y: new THREE.Quaternion().setFromUnitVectors(EIXO_Z, VETOR_EIXO.y),
  z: new THREE.Quaternion().setFromUnitVectors(EIXO_Z, VETOR_EIXO.z),
};

/* A tampa: o plano que fecha o corte, no plano de corte. */
const MATERIAL_CAP = new THREE.MeshStandardMaterial({
  color: new THREE.Color(CORTE),
  metalness: 0.08,
  roughness: 0.72,
  side: THREE.DoubleSide,
  stencilWrite: true,
  stencilRef: 0,
  stencilFunc: THREE.NotEqualStencilFunc,
  stencilFail: THREE.ReplaceStencilOp,
  stencilZFail: THREE.ReplaceStencilOp,
  stencilZPass: THREE.ReplaceStencilOp,
});
const TAMPA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), MATERIAL_CAP);
TAMPA.renderOrder = 1.2;
TAMPA.visible = false;
TAMPA.onAfterRender = (r) => r.clearStencil();
scene.add(TAMPA);

/* O grupo de stencil de cada peca: duas malhas que so escrevem no stencil
 * (sem cor, sem profundidade) e seguem a peca como se fossem suas. */
function grupoDeStencil(malha) {
  const grupo = new THREE.Group();
  const base = new THREE.MeshBasicMaterial();
  base.depthWrite = false;
  base.depthTest = false;
  base.colorWrite = false;
  base.stencilWrite = true;
  base.stencilFunc = THREE.AlwaysStencilFunc;

  const costas = base.clone();
  costas.side = THREE.BackSide;
  costas.clippingPlanes = [planoCorte];
  costas.stencilFail = THREE.IncrementWrapStencilOp;
  costas.stencilZFail = THREE.IncrementWrapStencilOp;
  costas.stencilZPass = THREE.IncrementStencilOp;

  const frente = base.clone();
  frente.side = THREE.FrontSide;
  frente.clippingPlanes = [planoCorte];
  frente.stencilFail = THREE.DecrementWrapStencilOp;
  frente.stencilZFail = THREE.DecrementWrapStencilOp;
  frente.stencilZPass = THREE.DecrementStencilOp;

  const mCostas = new THREE.Mesh(malha.geometry, costas);
  const mFrente = new THREE.Mesh(malha.geometry, frente);
  mCostas.renderOrder = 1;
  mFrente.renderOrder = 1;
  grupo.add(mCostas, mFrente);
  grupo.visible = false;
  malha.add(grupo);
  return grupo;
}

const gruposStencil = [];
for (const malha of pecas) gruposStencil.push(grupoDeStencil(malha));

/* A diagonal da cena: o tamanho da tampa sai daqui, nao de uma medida feita
 * a mao. */
function diagonalDaCena() {
  const e = D.extensao;
  return Math.hypot(e.max[0] - e.min[0], e.max[1] - e.min[1], e.max[2] - e.min[2]) || 1;
}

/* A tampa vive no plano de corte, virada para o lado que ficou de fora:
 * e de onde se ve o corte. */
function colocarTampa() {
  if (!corteEixo) return;
  const normal = VETOR_EIXO[corteEixo];
  planoCorte.normal.copy(normal);
  planoCorte.constant = -valorDoCorte();
  const diag = diagonalDaCena();
  TAMPA.position.copy(normal).multiplyScalar(-planoCorte.constant);
  /* Um fio para o lado de fora: a tampa nao luta com a aresta cortada. */
  TAMPA.position.addScaledVector(normal, -diag * 0.002);
  TAMPA.quaternion.copy(QUAT_EIXO[corteEixo]);
  TAMPA.scale.set(diag * 3, diag * 3, 1);
}

function valorDoCorte() {
  if (!corteEixo) return 0;
  const i = EIXOS[corteEixo];
  return D.extensao.min[i] + ((D.extensao.max[i] - D.extensao.min[i]) * cortePercent) / 100;
}

function aplicarCorte() {
  const ativo = !!corteEixo;
  const todos = MATERIAIS_PECA.concat(MATERIAIS_LINHA);
  for (const mat of todos) {
    mat.clippingPlanes = ativo ? [planoCorte] : null;
    mat.clipShadows = ativo;
    mat.needsUpdate = true;
  }
  /* A face de corte so existe com o corte ligado. */
  for (const grupo of gruposStencil) grupo.visible = ativo;
  TAMPA.visible = ativo;
  if (ativo) colocarTampa();
}

/* O X-ray: o conjunto fica transparente, para se ver o que esta dentro. */
let xray = false;
function aplicarXray() {
  for (const mat of MATERIAIS_PECA) {
    mat.transparent = xray;
    mat.opacity = xray ? 0.26 : 1;
    mat.depthWrite = !xray;
    mat.needsUpdate = true;
  }
}

/* A proveniencia do numero: o rotulo curto da fonte, com a fonte completa
 * na dica que aparece quando o rato assenta sobre ele. */
function etiquetaDaFonte(fonte) {
  const curto = String(fonte).split(",")[0].trim();
  return curto.length > 26 ? curto.slice(0, 25) + "..." : curto;
}

/* O explode: o cursor abre o conjunto; E alterna entre fechado e aberto. */
const cursorExplode = el("explode");
function alternarExplode() {
  explodeAlvo = explodeAlvo > 0 ? 0 : 1;
  if (cursorExplode) cursorExplode.value = String(Math.round(explodeAlvo * 100));
  correr();
}
if (cursorExplode) {
  cursorExplode.addEventListener("input", () => {
    explodeAlvo = Number(cursorExplode.value) / 100;
    correr();
  });
}

/* O corte: X, Y e Z escolhem o eixo; C roda entre os eixos. */
const cursorCorte = el("corte-pos");
const botoesCorte = Array.from(document.querySelectorAll("[data-corte]"));
function marcarCorte() {
  botoesCorte.forEach((botao) => {
    botao.toggleAttribute("data-on", botao.dataset.corte === (corteEixo || ""));
  });
}
function ciclarCorte() {
  const ordem = [null, "x", "y", "z"];
  corteEixo = ordem[(ordem.indexOf(corteEixo) + 1) % ordem.length];
  cortePercent = 50;
  if (cursorCorte) cursorCorte.value = "50";
  aplicarCorte();
  marcarCorte();
  correr();
}
botoesCorte.forEach((botao) => {
  botao.addEventListener("click", () => {
    corteEixo = botao.dataset.corte ? botao.dataset.corte : null;
    cortePercent = 50;
    if (cursorCorte) cursorCorte.value = "50";
    aplicarCorte();
    marcarCorte();
    correr();
  });
});
if (cursorCorte) {
  cursorCorte.addEventListener("input", () => {
    cortePercent = Number(cursorCorte.value);
    aplicarCorte();
    correr();
  });
}

/* O X-ray e as fontes: dois botoes que ficam acesos quando estao activos. */
const botaoXray = el("xray");
function alternarXray() {
  xray = !xray;
  aplicarXray();
  if (botaoXray) botaoXray.toggleAttribute("data-on", xray);
  correr();
}
if (botaoXray) botaoXray.addEventListener("click", alternarXray);

const botaoFontes = el("fontes");
function alternarFontes() {
  const on = stage.dataset.fontes !== "on";
  stage.dataset.fontes = on ? "on" : "off";
  if (botaoFontes) botaoFontes.toggleAttribute("data-on", on);
}
if (botaoFontes) botaoFontes.addEventListener("click", alternarFontes);
stage.dataset.fontes = "on";
if (botaoFontes) botaoFontes.toggleAttribute("data-on", true);

/* O rato: arrastar roda, a roda aproxima, o clique abre a camada. */
let aArrastar = null;
let arrastou = false;
stage.addEventListener("pointerdown", (evento) => {
  aArrastar = { x: evento.clientX, y: evento.clientY };
  arrastou = false;
  stage.setPointerCapture(evento.pointerId);
});
stage.addEventListener("pointermove", (evento) => {
  if (!aArrastar) return;
  const dx = evento.clientX - aArrastar.x;
  const dy = evento.clientY - aArrastar.y;
  if (Math.abs(dx) + Math.abs(dy) > 2) arrastou = true;
  aArrastar = { x: evento.clientX, y: evento.clientY };
  dAz += dx * 0.4;
  dEl = Math.max(-70, Math.min(80, dEl - dy * 0.35));
  recalcular();
  correr();
});
stage.addEventListener("pointerup", () => {
  if (aArrastar && !arrastou) nivelPara(nivel + 1);
  aArrastar = null;
});
stage.addEventListener("pointercancel", () => { aArrastar = null; });
stage.addEventListener("wheel", (evento) => {
  zoom = Math.max(0.2, Math.min(6, zoom * (evento.deltaY > 0 ? 1.08 : 0.93)));
  evento.preventDefault();
  correr();
}, { passive: false });
stage.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowRight" || evento.key === "ArrowUp") nivelPara(nivel + 1);
  else if (evento.key === "ArrowLeft" || evento.key === "ArrowDown") nivelPara(nivel - 1);
  else if (evento.key === "Escape") nivelPara(0);
  else if (evento.key === "t" || evento.key === "T") alternarTema();
  else if (evento.key === "e" || evento.key === "E") alternarExplode();
  else if (evento.key === "x" || evento.key === "X") alternarXray();
  else if (evento.key === "c" || evento.key === "C") ciclarCorte();
  else return;
  evento.preventDefault();
});
botoes.forEach((botao) => {
  if (botao.id === "tema" || botao.dataset.gesto !== undefined) return;
  botao.addEventListener("click", () => nivelPara(nivel + 1));
});

/* O tema: a pagina tem de ler como a figura, nos dois tons. */
function pintarTema(nome) {
  const tema = TEMAS[nome];
  document.body.dataset.theme = nome;
  scene.background = new THREE.Color(tema.page);
  ambiente.intensity = tema.ambiente;
  sol.intensity = tema.luz;
  contraluz.intensity = tema.contraluz;
  for (const cota of cotas) cota.linha.material.color.set(tema.cota);
  MATERIAL_CAP.color.set(tema.corte || CORTE);
  correr();
}
/* O tema tambem e um atalho de teclado: quem nao alcanca o botao na mesma. */
function alternarTema() {
  pintarTema(document.body.dataset.theme === "light" ? "dark" : "light");
}
const alternar = el("tema");
if (alternar) alternar.addEventListener("click", alternarTema);

function redimensionar() {
  const largura = stage.clientWidth;
  const altura = stage.clientHeight;
  renderer.setSize(largura, altura);
  recalcular();
  correr();
}
window.addEventListener("resize", redimensionar);
new IntersectionObserver((entradas) => {
  visivel = entradas[entradas.length - 1].isIntersecting;
  if (visivel) correr();
}, { rootMargin: "120px 0px" }).observe(stage);

redimensionar();
pintarTema(D.tema);
descrever();
desenhar();
renderer.render(scene, camera);
correr();

