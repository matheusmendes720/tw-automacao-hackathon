/* Conversor do manifesto da anatomia (cena/anatomia-*.js) para malhas
 * three.js. Um manifesto, dois consumidores: a composicao 3D do pitch e a
 * planta 3D (docs/privado/produto/planta-3d/).
 *
 * Cada peca do manifesto tem a forma verdadeira que o audit do kit Anatomy
 * registou: corpo de revolucao (frame + perfil), caixa, prisma (frame +
 * poligono extrudido no eixo) ou bola. Tudo em milimetros, no referencial
 * do kit (z para cima): a rotacao para o y do three.js faz parte do montar.
 *
 * Depende do three.js global (vendor/three.min.js). Sem build, sem rede.
 */
globalThis.CENA_THREE = (() => {
  /* Um ponto com tres coordenadas: o kit pode dar um ponto de duas
   * coordenadas quando o referencial e um plano (as dobradicas da porta do
   * quadro sao assim), e a que falta e zero — o perfil ja carrega a
   * posicao ao longo do eixo. Sem esta normalizacao a posicao fica com
   * NaN, a peca desaparece e a geometria com NaN suja o quadro inteiro. */
  function ponto3(v) {
    return [v[0] || 0, v[1] || 0, v[2] || 0];
  }

  /* Um corpo de revolucao: o perfil (eixo, raio) rodada em torno do eixo do
   * referencial. Cada faixa do perfil tem as suas proprias vertices, para a
   * aresta ficar dura onde o perfil muda de direccao e lisa em volta. */
  function geometriaRevolucao(forma, voltas) {
    const posicoes = [];
    const normais = [];
    const indices = [];
    const o = ponto3(forma.origem);
    const a = ponto3(forma.eixo);
    const u = ponto3(forma.u);
    const v = ponto3(forma.v);
    for (let i = 0; i < forma.perfil.length - 1; i++) {
      const eixo0 = forma.perfil[i][0];
      const raio0 = forma.perfil[i][1];
      const eixo1 = forma.perfil[i + 1][0];
      const raio1 = forma.perfil[i + 1][1];
      const de = eixo1 - eixo0;
      const dr = raio1 - raio0;
      const base = posicoes.length / 3;
      for (let j = 0; j <= voltas; j++) {
        const ang = (j / voltas) * Math.PI * 2;
        const ct = Math.cos(ang);
        const st = Math.sin(ang);
        /* A normal da faixa: para fora, e contra a inclinacao do perfil. */
        const nx = (ct * u[0] + st * v[0]) * de - a[0] * dr;
        const ny = (ct * u[1] + st * v[1]) * de - a[1] * dr;
        const nz = (ct * u[2] + st * v[2]) * de - a[2] * dr;
        const comp = Math.hypot(nx, ny, nz) || 1;
        for (const [eixo, raio] of [[eixo0, raio0], [eixo1, raio1]]) {
          posicoes.push(
            o[0] + a[0] * eixo + raio * (ct * u[0] + st * v[0]),
            o[1] + a[1] * eixo + raio * (ct * u[1] + st * v[1]),
            o[2] + a[2] * eixo + raio * (ct * u[2] + st * v[2])
          );
          normais.push(nx / comp, ny / comp, nz / comp);
        }
      }
      for (let j = 0; j < voltas; j++) {
        const a0 = base + j * 2;
        const a1 = a0 + 2;
        const b0 = a0 + 1;
        const b1 = a0 + 3;
        indices.push(a0, a1, b1, a0, b1, b0);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(posicoes), 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(normais), 3));
    geo.setIndex(indices);
    return geo;
  }

  /* Uma chapa: a caixa que o audit registou, com os seus eixos. */
  function geometriaCaixa(forma) {
    const geo = new THREE.BoxGeometry(forma.metade[0] * 2, forma.metade[1] * 2, forma.metade[2] * 2);
    const eixos = forma.eixos;
    geo.applyMatrix4(new THREE.Matrix4().makeBasis(
      new THREE.Vector3(eixos[0][0], eixos[0][1], eixos[0][2]),
      new THREE.Vector3(eixos[1][0], eixos[1][1], eixos[1][2]),
      new THREE.Vector3(eixos[2][0], eixos[2][1], eixos[2][2])
    ));
    const centro = ponto3(forma.centro);
    geo.translate(centro[0], centro[1], centro[2]);
    return geo;
  }

  /* Um prisma: o poligono do plano u/v, extrudido no eixo do referencial de
   * s0 a s1. E o que as folhas de porta sao: a dobra desenhada no SVG e a
   * folha no WebGL sao o mesmo volume registado. */
  function geometriaPrisma(forma) {
    const perfil = new THREE.Shape();
    forma.poligono.forEach(([x, y], index) => (index ? perfil.lineTo(x, y) : perfil.moveTo(x, y)));
    const geo = new THREE.ExtrudeGeometry(perfil, { depth: forma.s1 - forma.s0, bevelEnabled: false });
    geo.applyMatrix4(new THREE.Matrix4().makeBasis(
      new THREE.Vector3(forma.u[0], forma.u[1], forma.u[2]),
      new THREE.Vector3(forma.v[0], forma.v[1], forma.v[2]),
      new THREE.Vector3(forma.eixo[0], forma.eixo[1], forma.eixo[2])
    ));
    const o = ponto3(forma.origem);
    const a = ponto3(forma.eixo);
    geo.translate(o[0] + a[0] * forma.s0, o[1] + a[1] * forma.s0, o[2] + a[2] * forma.s0);
    return geo;
  }

  /* Uma bola: os sinos de alarme e as cabecas esfericas. */
  function geometriaBola(forma) {
    const geo = new THREE.SphereGeometry(forma.raio, 24, 16);
    const centro = ponto3(forma.centro);
    geo.translate(centro[0], centro[1], centro[2]);
    return geo;
  }

  function geometriaDaForma(forma, voltas) {
    if (forma.tipo === "caixa") return geometriaCaixa(forma);
    if (forma.tipo === "prisma") return geometriaPrisma(forma);
    if (forma.tipo === "bola") return geometriaBola(forma);
    return geometriaRevolucao(forma, voltas);
  }

  /* Os cantos de uma forma, para medir a extensao do conjunto. */
  function pontosDaForma(forma) {
    const out = [];
    const marca = (p) => out.push(p);
    if (forma.tipo === "caixa") {
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          for (const sz of [-1, 1]) {
            marca([
              forma.centro[0] + forma.eixos[0][0] * sx * forma.metade[0] + forma.eixos[1][0] * sy * forma.metade[1] + forma.eixos[2][0] * sz * forma.metade[2],
              forma.centro[1] + forma.eixos[0][1] * sx * forma.metade[0] + forma.eixos[1][1] * sy * forma.metade[1] + forma.eixos[2][1] * sz * forma.metade[2],
              forma.centro[2] + forma.eixos[0][2] * sx * forma.metade[0] + forma.eixos[1][2] * sy * forma.metade[1] + forma.eixos[2][2] * sz * forma.metade[2],
            ]);
          }
        }
      }
    } else if (forma.tipo === "prisma") {
      const xs = forma.poligono.map((p) => p[0]);
      const ys = forma.poligono.map((p) => p[1]);
      for (const s of [forma.s0, forma.s1]) {
        for (const x of [Math.min(...xs), Math.max(...xs)]) {
          for (const y of [Math.min(...ys), Math.max(...ys)]) {
            marca([
              forma.origem[0] + forma.eixo[0] * s + forma.u[0] * x + forma.v[0] * y,
              forma.origem[1] + forma.eixo[1] * s + forma.u[1] * x + forma.v[1] * y,
              forma.origem[2] + forma.eixo[2] * s + forma.u[2] * x + forma.v[2] * y,
            ]);
          }
        }
      }
    } else if (forma.tipo === "bola") {
      const r = forma.raio;
      marca([forma.centro[0] - r, forma.centro[1] - r, forma.centro[2] - r]);
      marca([forma.centro[0] + r, forma.centro[1] + r, forma.centro[2] + r]);
    } else {
      for (const [eixo, raio] of forma.perfil) {
        marca([forma.origem[0] + forma.eixo[0] * eixo - raio, forma.origem[1] + forma.eixo[1] * eixo - raio, forma.origem[2] + forma.eixo[2] * eixo - raio]);
        marca([forma.origem[0] + forma.eixo[0] * eixo + raio, forma.origem[1] + forma.eixo[1] * eixo + raio, forma.origem[2] + forma.eixo[2] * eixo + raio]);
      }
    }
    return out;
  }

  /* A extensao do conjunto, em milimetros: e o que o centra na estacao sem
   * numeros escritos a mao. */
  function extensao(pecas) {
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (const peca of pecas) {
      for (const p of pontosDaForma(peca.forma)) {
        for (let i = 0; i < 3; i += 1) {
          if (p[i] < min[i]) min[i] = p[i];
          if (p[i] > max[i]) max[i] = p[i];
        }
      }
    }
    return { min, max };
  }

  /* Os materiais da paleta da figura: a mesma paleta que o SVG usa (ver
   * MATERIAIS em anatomia/tw-kit.mjs), com rugosidade e metal aproximados a
   * partir do que a peca e: aco inox polido, chapa pintada, bronze, borracha. */
  const MATERIAIS_PADRAO = {
    metal: { cor: 0x4a5563, rugosidade: 0.6, metal: 0.35 },
    inox: { cor: 0xaeb9c6, rugosidade: 0.3, metal: 0.8 },
    azul: { cor: 0x6fb3d2, rugosidade: 0.55, metal: 0.2 },
    cinza: { cor: 0xa8b2c1, rugosidade: 0.7, metal: 0.1 },
    vermelho: { cor: 0xc65f5f, rugosidade: 0.5, metal: 0.3 },
    laranja: { cor: 0xdd8a3c, rugosidade: 0.55, metal: 0.25 },
    dourado: { cor: 0xe0a458, rugosidade: 0.35, metal: 0.6 },
    bronze: { cor: 0xb0834f, rugosidade: 0.4, metal: 0.55 },
    verde: { cor: 0x8a9b6a, rugosidade: 0.65, metal: 0.15 },
    branco: { cor: 0xd8dde2, rugosidade: 0.8, metal: 0 },
    preto: { cor: 0x2f353d, rugosidade: 0.6, metal: 0.2 },
    borracha: { cor: 0x39414a, rugosidade: 0.9, metal: 0 },
  };

  /* O resolver por omissao: o material vem do manifesto (a cor que a figura
   * auditou); sem material, a peca fica no cinza neutro da chapa. */
  function materialPadrao(peca) {
    const spec = MATERIAIS_PADRAO[peca.material] || MATERIAIS_PADRAO.cinza;
    return new THREE.MeshStandardMaterial({
      color: spec.cor,
      roughness: spec.rugosidade,
      metalness: spec.metal,
    });
  }

  /* Monta a figura: um grupo com uma malha por peca do manifesto. O kit
   * desenha com o z para cima; o three.js usa o y — a rotacao faz parte do
   * montar, nao do dado. A posicao (centro, base) e do consumidor. */
  function montarFigura(manifesto, opcoes = {}) {
    const voltas = opcoes.voltas ?? 32;
    const resolver = opcoes.materialDaPeca ?? materialPadrao;
    const grupo = new THREE.Group();
    const pecas = [];
    if (!manifesto || !manifesto.pecas || !manifesto.pecas.length) {
      console.error("A cena precisa do manifesto da anatomia (cena/anatomia-*.js).");
      return { grupo, pecas, extensao: null };
    }
    for (const peca of manifesto.pecas) {
      const malha = new THREE.Mesh(geometriaDaForma(peca.forma, voltas), resolver(peca));
      malha.castShadow = opcoes.sombra !== false;
      malha.receiveShadow = opcoes.sombra !== false;
      malha.name = "anatomia-" + peca.nome;
      grupo.add(malha);
      pecas.push({ malha, nome: peca.nome, grupo: peca.grupo, material: peca.material, m1: peca.m1, m2: peca.m2, m3: peca.m3 });
    }
    grupo.rotation.x = -Math.PI / 2;
    grupo.scale.setScalar(opcoes.escala ?? 1);
    return { grupo, pecas, extensao: extensao(manifesto.pecas) };
  }

  /* O drill da anatomia: os vectores de separacao da figura auditada,
   * aplicados por nivel (f1 conjuntos, f2 abertura, f3 peca de desgaste). */
  function aplicarNivel(pecas, f1, f2, f3, suav = 0.22) {
    for (const peca of pecas) {
      const alvo = new THREE.Vector3(
        peca.m1[0] * f1 + peca.m2[0] * f2 + peca.m3[0] * f3,
        peca.m1[1] * f1 + peca.m2[1] * f2 + peca.m3[1] * f3,
        peca.m1[2] * f1 + peca.m2[2] * f2 + peca.m3[2] * f3
      );
      if (f1 + f2 + f3 < 0.02) peca.malha.position.set(0, 0, 0);
      else peca.malha.position.lerp(alvo, suav);
    }
  }

  /* O que a cena esta a mostrar da anatomia, em palavras. */
  function textoNivel(manifesto, nivel) {
    const niveis = (manifesto && manifesto.niveis) || [];
    if (!niveis.length) return "";
    const i = Math.min(niveis.length - 1, Math.floor(nivel + 0.0001));
    const alvo = nivel - i < 0.02 ? i : Math.min(niveis.length - 1, i + 1);
    return niveis[alvo].id + " · " + niveis[alvo].say;
  }

  return {
    geometriaRevolucao,
    geometriaCaixa,
    geometriaPrisma,
    geometriaBola,
    geometriaDaForma,
    extensao,
    MATERIAIS_PADRAO,
    materialPadrao,
    montarFigura,
    aplicarNivel,
    textoNivel,
  };
})();
