/* fabrica.js — o galpao onde a cena 3D acontece.
 *
 * As pecas flutuavam num vazio preto: o chao tinha a cor do fundo (por isso
 * o horizonte desaparecia), a nevoa era fechada e nao havia parede, coluna,
 * bancada nem palete. Este modulo e a resposta: um galpao sintetico — laje
 * de betao, chapa de parede, tecto com tercas, colunas, vigas, luminarias
 * high bay, bancadas, paletes, tambores, portico, estantes, cerca — que da
 * corpo a cena e escala.
 *
 * Uma fonte, dois sitios: a composicao 3D do pitch e a landing carregam este
 * ficheiro. Sem rede, sem build: as texturas sao pintadas num canvas, e o
 * layout e deterministico (o mesmo galpao em todas as maquinas).
 *
 * Nao e a planta da TW: e um galpao generico, inventado para a cena. A
 * planta real vive no repositorio privado (5.1.f) e nunca chega aqui.
 */

globalThis.FABRICA = (() => {
  const CORES = {
    laje: '#4e5665',
    junta: 'rgba(0,0,0,0.28)',
    chapa: '#3c4551',
    chapaClara: '#4b5665',
    estrutura: '#67727f',
    viga: '#7d8996',
    portico: '#e0a458',
    bancada: '#8a949f',
    palete: '#8a6a42',
    caixa: '#a5814f',
    tambor: '#3f6f8a',
    linha: '#d9c37a',
    lampada: '#fff0d2',
    cerca: '#c9a24a',
    residuo: '#3d5a6e'
  };

  /* Um gerador deterministico: o mesmo galpao em todas as maquinas. */
  function aleatorio(semente) {
    let s = (semente >>> 0) || 1;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /* A laje de betao: manchas, juntas de dilatacao e desgaste. Desenhada num
   * canvas — nao ha imagem para descarregar. */
  function texturaLaje(juntas) {
    const lado = 512;
    const tela = document.createElement('canvas');
    tela.width = lado;
    tela.height = lado;
    const ctx = tela.getContext('2d');
    const rnd = aleatorio(20261203);
    ctx.fillStyle = CORES.laje;
    ctx.fillRect(0, 0, lado, lado);
    /* As manchas: cimento velho. Cada uma e um degrade que se apaga —
     * um circulo de cor solida faz o chao parecer a superficie da lua. */
    for (let i = 0; i < 260; i++) {
      const x = rnd() * lado;
      const y = rnd() * lado;
      const r = 18 + rnd() * 70;
      const claro = rnd() > 0.5;
      const mancha = ctx.createRadialGradient(x, y, 0, x, y, r);
      mancha.addColorStop(0, claro ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)');
      mancha.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mancha;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ctx.strokeStyle = CORES.junta;
    ctx.lineWidth = 3;
    for (let i = 1; i < juntas; i++) {
      const p = (i * lado) / juntas;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, lado);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(lado, p);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(tela);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  /* A chapa de parede: ribs verticais, como um painel de cobertura. */
  function texturaChapa() {
    const largura = 256;
    const altura = 256;
    const tela = document.createElement('canvas');
    tela.width = largura;
    tela.height = altura;
    const ctx = tela.getContext('2d');
    ctx.fillStyle = CORES.chapa;
    ctx.fillRect(0, 0, largura, altura);
    for (let x = 0; x < largura; x += 16) {
      ctx.fillStyle = x % 32 === 0 ? CORES.chapaClara : 'rgba(0,0,0,0.16)';
      ctx.fillRect(x, 0, 8, altura);
    }
    const tex = new THREE.CanvasTexture(tela);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  /* ---- pecas basicas ---- */

  function caixa(l, a, p, cor, x, y, z, pai, opcoes) {
    const o = opcoes || {};
    const malha = new THREE.Mesh(
      new THREE.BoxGeometry(l, a, p),
      o.material || new THREE.MeshStandardMaterial({ color: cor, roughness: 0.78, metalness: 0.16 })
    );
    malha.position.set(x, y, z);
    malha.castShadow = o.sombra !== false;
    malha.receiveShadow = o.sombra !== false;
    if (pai) pai.add(malha);
    return malha;
  }

  function cilindro(raio, altura, cor, x, y, z, pai, opcoes) {
    const o = opcoes || {};
    const malha = new THREE.Mesh(
      new THREE.CylinderGeometry(raio, raio, altura, 18),
      o.material || new THREE.MeshStandardMaterial({ color: cor, roughness: 0.6, metalness: 0.3 })
    );
    malha.position.set(x, y, z);
    malha.castShadow = o.sombra !== false;
    malha.receiveShadow = o.sombra !== false;
    if (pai) pai.add(malha);
    return malha;
  }

  /* ---- a laje ---- */

  function laje(cena, o) {
    const comprimento = o.zInicio - o.zFim;
    const tex = texturaLaje(4);
    tex.repeat.set(o.largura / 12, comprimento / 12);
    const malha = new THREE.Mesh(
      new THREE.PlaneGeometry(o.largura, comprimento),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.94, metalness: 0.05 })
    );
    malha.rotation.x = -Math.PI / 2;
    malha.position.set(0, 0, (o.zInicio + o.zFim) / 2);
    malha.receiveShadow = true;
    cena.add(malha);
    return malha;
  }

  /* ---- o galpao: paredes, colunas, vigas e luminarias ---- */

  function galpao(cena, o) {
    const g = new THREE.Group();
    g.name = 'galpao';
    const tex = texturaChapa();
    const altura = o.altura || 11;
    const comprimento = o.zInicio - o.zFim;

    /* As paredes: fundo, laterais e a frente (esta ultima fica atras da
     * camara e so existe para fechar a caixa). */
    const texFundo = tex.clone();
    texFundo.needsUpdate = true;
    texFundo.repeat.set(comprimento / 4, altura / 4);
    const matParede = new THREE.MeshStandardMaterial({ map: texFundo, roughness: 0.85, metalness: 0.12 });
    const fundo = new THREE.Mesh(new THREE.PlaneGeometry(o.largura, altura), matParede);
    fundo.position.set(0, altura / 2, o.zFim);
    fundo.receiveShadow = true;
    g.add(fundo);

    for (const lado of [-1, 1]) {
      const texLado = tex.clone();
      texLado.needsUpdate = true;
      texLado.repeat.set(comprimento / 4, altura / 4);
      const parede = new THREE.Mesh(
        new THREE.PlaneGeometry(comprimento, altura),
        new THREE.MeshStandardMaterial({ map: texLado, roughness: 0.85, metalness: 0.12 })
      );
      parede.rotation.y = -lado * Math.PI / 2;
      parede.position.set(lado * (o.largura / 2), altura / 2, (o.zInicio + o.zFim) / 2);
      parede.receiveShadow = true;
      g.add(parede);
    }

    /* As colunas e as vigas: o ritmo que da profundidade a nave. */
    const passo = o.passo || 16;
    const matEstrutura = new THREE.MeshStandardMaterial({ color: CORES.estrutura, roughness: 0.7, metalness: 0.35 });
    const matViga = new THREE.MeshStandardMaterial({ color: CORES.viga, roughness: 0.62, metalness: 0.45 });
    const matLampada = new THREE.MeshBasicMaterial({ color: CORES.lampada });

    for (let z = o.zInicio; z > o.zFim; z -= passo) {
      for (const lado of [-1, 1]) {
        caixa(0.7, altura, 0.7, 0, lado * (o.largura / 2 - 0.9), altura / 2, z, g, { material: matEstrutura });
      }
      caixa(o.largura - 1.6, 0.45, 0.45, 0, 0, altura - 0.4, z, g, { material: matViga, sombra: false });
      /* As luminarias high bay: duas por vao, com o disco aceso. */
      for (const x of [-o.largura / 4, o.largura / 4]) {
        caixa(0.5, 0.25, 0.5, 0, x, altura - 0.8, z, g, { material: matEstrutura, sombra: false });
        const disco = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), matLampada);
        disco.rotation.x = Math.PI / 2;
        disco.position.set(x, altura - 0.95, z);
        g.add(disco);
      }
    }

    cena.add(g);
    return g;
  }

  /* ---- o tecto: fecha a caixa ---- */
  /* Sem tecto, o topo do quadro era o fundo preto: a cena parecia um sitio
   * aberto, e nao um galpao. O tecto e as tercas que o seguram. */
  function teto(cena, o) {
    const g = new THREE.Group();
    g.name = 'tecto';
    const altura = o.altura || 11;
    const comprimento = o.zInicio - o.zFim;
    const meio = (o.zInicio + o.zFim) / 2;
    const tex = texturaChapa();
    const texTeto = tex.clone();
    texTeto.needsUpdate = true;
    texTeto.repeat.set(o.largura / 8, comprimento / 8);
    const painel = new THREE.Mesh(
      new THREE.PlaneGeometry(o.largura, comprimento),
      new THREE.MeshStandardMaterial({
        /* O tecto aponta para baixo e so recebe a cor do chao do
         * hemiosferio: sem um fio de luz propria, o topo do quadro e um
         * preto. A luminaria de high bay e que o ilumina — o emissivo e
         * so o que impede que o tecto desapareca. */
        map: texTeto, color: 0xa8b3bf, roughness: 0.95, metalness: 0.05,
        emissive: 0x1c232c, side: THREE.DoubleSide
      })
    );
    painel.rotation.x = Math.PI / 2;
    painel.position.set(0, altura, meio);
    g.add(painel);

    /* As tercas: as vigas de seguranca do tecto, no sentido do vao. */
    const matTerca = new THREE.MeshStandardMaterial({ color: CORES.viga, roughness: 0.62, metalness: 0.45 });
    const passo = o.passo || 16;
    for (let z = o.zInicio; z > o.zFim; z -= passo) {
      for (const x of [-o.largura / 4, 0, o.largura / 4]) {
        caixa(0.16, 0.3, comprimento, 0, x, altura - 0.85, meio, g, { material: matTerca, sombra: false });
      }
    }

    cena.add(g);
    return g;
  }

  /* ---- as zonas pintadas de cada estacao ---- */

  function zonas(cena, o) {
    const g = new THREE.Group();
    g.name = 'zonas';
    for (const est of o.estacoes || []) {
      const l = est.largura || 16;
      const p = est.profundidade || 12;
      const piso = new THREE.Mesh(
        new THREE.PlaneGeometry(l, p),
        new THREE.MeshBasicMaterial({ color: est.cor, transparent: true, opacity: 0.12, depthWrite: false })
      );
      piso.rotation.x = -Math.PI / 2;
      piso.position.set(0, 0.02, est.z);
      g.add(piso);

      /* A faixa pintada no chao: quatro traços amarelos. */
      const matLinha = new THREE.MeshBasicMaterial({ color: CORES.linha, transparent: true, opacity: 0.55 });
      const tracos = [
        [l, 0.22, 0, -p / 2],
        [l, 0.22, 0, p / 2],
        [0.22, p, -l / 2, 0],
        [0.22, p, l / 2, 0]
      ];
      for (const [tl, tp, tx, tz] of tracos) {
        const traco = new THREE.Mesh(new THREE.PlaneGeometry(tl, tp), matLinha);
        traco.rotation.x = -Math.PI / 2;
        traco.position.set(tx, 0.03, est.z + tz);
        g.add(traco);
      }

      /* Os balizadores da zona: quatro, nos cantos. */
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const bol = new THREE.Mesh(
            new THREE.CylinderGeometry(0.13, 0.13, 1.1, 12),
            new THREE.MeshStandardMaterial({ color: CORES.portico, roughness: 0.6, metalness: 0.2 })
          );
          bol.position.set(sx * (l / 2 + 0.6), 0.55, est.z + sz * (p / 2 + 0.6));
          bol.castShadow = true;
          g.add(bol);
        }
      }
    }
    cena.add(g);
    return g;
  }

  /* ---- o mobiliario: o que faz o sitio parecer uma oficina ---- */

  function mobiliario(cena, o) {
    const g = new THREE.Group();
    g.name = 'mobiliario';
    const rnd = aleatorio(31415);
    const matBancada = new THREE.MeshStandardMaterial({ color: CORES.bancada, roughness: 0.7, metalness: 0.3 });
    const matPalete = new THREE.MeshStandardMaterial({ color: CORES.palete, roughness: 0.9, metalness: 0.02 });
    const matCaixa = new THREE.MeshStandardMaterial({ color: CORES.caixa, roughness: 0.92, metalness: 0.02 });
    const matTambor = new THREE.MeshStandardMaterial({ color: CORES.tambor, roughness: 0.55, metalness: 0.35 });
    const matPortico = new THREE.MeshStandardMaterial({ color: CORES.portico, roughness: 0.5, metalness: 0.45 });

    /* Bancadas de trabalho encostadas as paredes. */
    for (let i = 0; i < 8; i++) {
      const z = o.zInicio - 12 - i * 30 + rnd() * 6;
      const x = (i % 2 === 0 ? 1 : -1) * (o.largura / 2 - 4.5);
      caixa(3.4, 0.16, 1.3, 0, x, 1.05, z, g, { material: matBancada });
      for (const dx of [-1.5, 1.5]) {
        for (const dz of [-0.5, 0.5]) {
          caixa(0.12, 1.0, 0.12, 0, x + dx, 0.5, z + dz, g, { material: matBancada, sombra: false });
        }
      }
      /* Um contentor de ferramentas em cima. */
      caixa(0.9, 0.35, 0.55, 0, x + 0.8, 1.3, z, g, { material: matCaixa });
    }

    /* Paletes com caixas, em pilha. */
    for (let i = 0; i < 10; i++) {
      const z = o.zInicio - 25 - i * 22 + rnd() * 8;
      const x = (i % 2 === 0 ? -1 : 1) * (o.largura / 2 - 11 + rnd() * 4);
      const altura = 1 + Math.floor(rnd() * 2);
      caixa(1.6, 0.22, 1.2, 0, x, 0.11, z, g, { material: matPalete });
      for (let n = 0; n < altura; n++) {
        caixa(1.35, 0.75, 1.0, 0, x, 0.6 + n * 0.8, z, g, { material: matCaixa });
      }
    }

    /* Tambores. */
    for (let i = 0; i < 8; i++) {
      const z = o.zInicio - 40 - i * 26 + rnd() * 10;
      const x = (i % 2 === 0 ? 1 : -1) * (o.largura / 2 - 6 + rnd() * 3);
      const n = 1 + Math.floor(rnd() * 3);
      for (let k = 0; k < n; k++) {
        cilindro(0.42, 1.1, 0, x, 0.55, z + k * 0.95, g, { material: matTambor });
      }
    }

    /* As bandejas de cabos e a tubagem de servico, a meia parede. */
    const matServico = new THREE.MeshStandardMaterial({ color: CORES.viga, roughness: 0.65, metalness: 0.4 });
    for (const lado of [-1, 1]) {
      const x = lado * (o.largura / 2 - 1.6);
      caixa(0.5, 0.12, o.zInicio - o.zFim - 6, 0, x, 6.2, (o.zInicio + o.zFim) / 2, g, { material: matServico, sombra: false });
      const tubo = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, o.zInicio - o.zFim - 6, 12),
        matServico
      );
      tubo.rotation.x = Math.PI / 2;
      tubo.position.set(x - lado * 0.5, 5.4, (o.zInicio + o.zFim) / 2);
      g.add(tubo);
    }

    /* O portico: duas pernas e uma viga, com o carro no meio. */
    const zPortico = (o.zInicio + o.zFim) / 2;
    for (const lado of [-1, 1]) {
      caixa(0.9, 8.4, 0.9, 0, lado * 15, 4.2, zPortico, g, { material: matPortico });
    }
    caixa(31, 1.1, 1.1, 0, 0, 8.6, zPortico, g, { material: matPortico });
    caixa(1.6, 0.9, 1.6, 0, 4, 7.6, zPortico, g, { material: matPortico });

    /* Um carrinho de obra. */
    const xCarro = -o.largura / 2 + 16;
    caixa(2.2, 0.9, 1.3, 0, xCarro, 0.75, o.zInicio - 70, g, { material: matBancada });
    for (const dx of [-0.8, 0.8]) {
      const roda = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.2, 14),
        new THREE.MeshStandardMaterial({ color: 0x22272e, roughness: 0.8, metalness: 0.2 })
      );
      roda.rotation.z = Math.PI / 2;
      roda.position.set(xCarro + dx, 0.32, o.zInicio - 70);
      g.add(roda);
    }

    /* Armarios electricos, encostados a parede do fundo. */
    for (let i = 0; i < 5; i++) {
      caixa(1.1, 2.1, 0.6, 0, -10 + i * 1.2, 1.05, o.zFim + 1.6, g, { material: matBancada });
    }

    cena.add(g);
    return g;
  }

  /* ---- o meio-campo: as estantes, a cerca e a materia no chao ---- */
  /* As pecas sozinhas, mesmo com a laje, fazem um catalogo. O que falta e o
   * que esta em volta: as estantes com materia, a cerca do passaco, os
   * tubos empilhados, os armarios e os bidões. E isso que da a volta a
   * peca e a escala a tudo o que esta no quadro. */
  function detalhes(cena, o) {
    const g = new THREE.Group();
    g.name = 'detalhes';
    const rnd = aleatorio(161803);
    const matEstante = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.62, metalness: 0.42 });
    const matCaixa = new THREE.MeshStandardMaterial({ color: CORES.caixa, roughness: 0.92, metalness: 0.02 });
    const matMetal = new THREE.MeshStandardMaterial({ color: CORES.estrutura, roughness: 0.55, metalness: 0.5 });
    const matCerca = new THREE.MeshStandardMaterial({ color: CORES.cerca, roughness: 0.5, metalness: 0.4 });
    const matResiduo = new THREE.MeshStandardMaterial({ color: CORES.residuo, roughness: 0.75, metalness: 0.1 });
    const meio = (o.zInicio + o.zFim) / 2;

    /* As estantes de materia: a massa vertical que da profundidade a nave. */
    for (let i = 0; i < 6; i++) {
      const z = o.zInicio - 34 - i * 30 + rnd() * 6;
      const x = -o.largura / 2 + 9 + rnd() * 4;
      const altura = 4.4 + rnd() * 1.4;
      for (const dx of [-1.15, 1.15]) {
        for (const dz of [-0.65, 0.65]) {
          caixa(0.16, altura, 0.16, 0, x + dx, altura / 2, z + dz, g, { material: matEstante });
        }
      }
      for (let n = 1; n <= 3; n++) {
        caixa(2.5, 0.09, 1.4, 0, x, (altura / 4) * n, z, g, { material: matEstante });
        if (rnd() > 0.3) {
          caixa(0.85, 0.62, 0.9, 0, x - 0.5 + rnd(), (altura / 4) * n + 0.36, z, g, { material: matCaixa });
        }
      }
      caixa(2.6, 0.14, 1.5, 0, x, altura + 0.07, z, g, { material: matEstante });
    }

    /* A cerca de proteccao do outro lado: o passaco protegido. */
    const xCerca = o.largura / 2 - 9;
    for (let z = o.zInicio - 18; z > o.zFim + 12; z -= 3.4) {
      caixa(0.12, 1.85, 0.12, 0, xCerca, 0.92, z, g, { material: matCerca, sombra: false });
    }
    caixa(0.08, 0.1, o.zInicio - o.zFim - 30, 0, xCerca, 1.72, meio, g, { material: matCerca, sombra: false });
    caixa(0.08, 0.1, o.zInicio - o.zFim - 30, 0, xCerca, 0.52, meio, g, { material: matCerca, sombra: false });

    /* Os tubos de aco empilhados: o volume longo e barato do chao. */
    const zTubos = o.zInicio - 16;
    for (let n = 0; n < 3; n++) {
      for (let k = 0; k < 4 - n; k++) {
        const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 6.5, 14), matMetal);
        tubo.rotation.z = Math.PI / 2;
        tubo.position.set(-o.largura / 2 + 5 + n * 0.72, 0.36 + k * 0.66, zTubos);
        tubo.castShadow = true;
        tubo.receiveShadow = true;
        g.add(tubo);
      }
    }

    /* Os armarios de ferramenta, encostados a parede do fundo. */
    for (let i = 0; i < 4; i++) {
      caixa(1.2, 2.2, 0.65, 0, -o.largura / 2 + 2.2, 1.1, o.zFim + 6 + i * 1.3, g, { material: matEstante });
    }

    /* Os bidoes de residuo, do outro lado. */
    for (let i = 0; i < 3; i++) {
      const bidon = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.2, 16), matResiduo);
      bidon.position.set(o.largura / 2 - 3.2, 0.6, o.zFim + 8 + i * 1.1);
      bidon.castShadow = true;
      bidon.receiveShadow = true;
      g.add(bidon);
    }

    /* O rack de gas: quatro cilindros presos a um suporte. */
    const xGas = o.largura / 2 - 4.5;
    const zGas = o.zInicio - 40;
    caixa(2.4, 0.12, 1.4, 0, xGas, 0.06, zGas, g, { material: matMetal });
    for (let i = 0; i < 4; i++) {
      const cil = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.5, 14), matMetal);
      cil.position.set(xGas - 0.9 + i * 0.6, 0.87, zGas);
      cil.castShadow = true;
      cil.receiveShadow = true;
      g.add(cil);
    }
    caixa(2.4, 0.1, 0.1, 0, xGas, 1.35, zGas, g, { material: matMetal, sombra: false });

    /* A canaleta de cabos no chao: a linha que foge para o fundo. */
    caixa(0.9, 0.16, o.zInicio - o.zFim - 20, 0, o.largura / 2 - 16, 0.08, meio, g, { material: matEstante });

    /* As paletes de chapa, nas bordas. */
    for (let i = 0; i < 5; i++) {
      const z = o.zInicio - 55 - i * 26 + rnd() * 7;
      const x = (i % 2 === 0 ? 1 : -1) * (o.largura / 2 - 16 + rnd() * 3);
      caixa(2.4, 0.16, 1.3, 0, x, 0.08, z, g, { material: matMetal });
      for (let n = 0; n < 3; n++) {
        caixa(2.2, 0.05, 1.1, 0, x, 0.2 + n * 0.07, z, g, { material: matMetal });
      }
    }

    cena.add(g);
    return g;
  }

  /* ---- a luz ---- */

  function iluminacao(cena, o) {
    const g = new THREE.Group();
    g.name = 'luz';

    const hemi = new THREE.HemisphereLight(0xbcd2e4, 0x39414c, 1.05);
    g.add(hemi);

    const key = new THREE.DirectionalLight(0xfff1dc, 1.4);
    key.name = 'luz-chave';
    key.position.set(20, 28, 14);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 220;
    key.shadow.camera.left = -60;
    key.shadow.camera.right = 60;
    key.shadow.camera.top = 60;
    key.shadow.camera.bottom = -60;
    g.add(key);
    g.add(key.target);

    const contraluz = new THREE.DirectionalLight(0x9fc4dd, 0.6);
    contraluz.name = 'luz-contraluz';
    contraluz.position.set(-24, 14, -26);
    g.add(contraluz);

    /* O preenchimento quente da frente: o lado de onde se ve a peca. */
    const preenchimento = new THREE.DirectionalLight(0xffd9a8, 0.35);
    preenchimento.position.set(-8, 6, 30);
    g.add(preenchimento);

    /* As luminarias high bay: pontos de luz ao longo da linha, que sao os
     * que dao o brilho do chao. */
    const passo = (o.zInicio - o.zFim) / 9;
    for (let i = 0; i < 9; i++) {
      const luz = new THREE.PointLight(0xffe6c0, 1.05, 64, 2);
      luz.position.set(0, 8.2, o.zInicio - passo * (i + 0.5));
      g.add(luz);
    }

    cena.add(g);
    return g;
  }

  /* ---- a montagem ---- */

  function montar(cena, o) {
    const opcoes = Object.assign(
      { largura: 90, zInicio: 40, zFim: -240, altura: 11, estacoes: [] },
      o || {}
    );
    const g = new THREE.Group();
    g.name = 'fabrica';
    cena.add(g);
    laje(cena, opcoes);
    galpao(cena, opcoes);
    teto(cena, opcoes);
    zonas(cena, opcoes);
    if (!opcoes.enxuto) {
      mobiliario(cena, opcoes);
      detalhes(cena, opcoes);
    }
    iluminacao(cena, opcoes);
    return g;
  }

  return { montar, CORES, texturas: { laje: texturaLaje, chapa: texturaChapa } };
})();
