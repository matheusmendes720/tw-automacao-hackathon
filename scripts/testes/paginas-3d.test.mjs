/* Autoteste das paginas 3D do pitch - o pitch nao pode depender da rede, nem
 * apresentar estimativas como medicoes.
 *
 * As duas paginas 3D (a composicao e a landing) eram as unicas do catalogo que
 * carregavam three.js, o GSAP e as fontes de CDN. Numa sala sem rede - o caso de
 * um demoday - a pagina abria preta. E a composicao mostrava valores de operacao
 * inventados (360 m3/h, 70 mca, 3.600 rpm) enquanto o repositorio etiqueta os
 * numeros do modelo como estimativa.
 *
 * Este teste mantem as duas propriedades:
 *   - nenhuma referencia externa, vendor presente e versionado, JS inline a parse;
 *   - a cena declara-se ilustrativa e nenhum numero volta sem fonte.
 *
 * Corre com: node --test scripts/testes/paginas-3d.test.mjs
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { verificar } from '../verificar-rede.mjs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve, relative } from 'node:path'
import vm from 'node:vm'
import { createRequire } from 'node:module'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..', '..')

const PAGINAS = [
  'docs/pitch/composicao-servicos-3d.html',
  'docs/pitch/landing-3d.html',
]

const VENDOR = [
  'docs/pitch/vendor/three.min.js',
  'docs/pitch/vendor/anim.js',
]

/* Numeros que a cena showed como se fossem de operacao. Nao ha fonte para
 * nenhum deles: sao numeros inventados para a cena parecer viva. */
const OPERACAO = ['360 m³/h', '70 mca', '12 L/h', '6,0 bar', '3.600 rpm']

/** Texto de um ficheiro do repo, por caminho com barras. */
function ler(rel) {
  return readFileSync(join(raiz, ...rel.split('/')), 'utf8')
}

/** As cenas declaradas na pagina: o array 'scenes' do script inline. */
function cenasDaPagina() {
  const html = ler('docs/pitch/composicao-servicos-3d.html')
  const m = html.match(/const scenes = (\[[\s\S]*?\n    \]);/)
  assert.ok(m, 'nao encontrei o array de cenas na pagina')
  return vm.runInNewContext(m[1])
}

/** URLs que a pagina carrega de fora. O namespace do XML nao conta. */
function externos(html) {
  return [...html.matchAll(/https?:\/\/[^\s"'<>)]+/g)]
    .map((m) => m[0])
    .filter((u) => !u.includes('www.w3.org'))
}

test('nenhuma pagina 3D carrega recursos externos', () => {
  for (const p of PAGINAS) {
    const maus = externos(ler(p))
    assert.deepEqual(maus, [], p + ' carrega ' + maus.length + ' recurso(s) externo(s): ' + maus.join(', '))
  }
})

test('as paginas 3D usam o vendor local', () => {
  for (const p of PAGINAS) {
    const html = ler(p)
    assert.match(html, /vendor\/three\.min\.js/, p + ' nao aponta para o three.js local')
    assert.match(html, /vendor\/anim\.js/, p + ' nao aponta para o motor local')
  }
})

test('o vendor existe e esta versionado', () => {
  for (const f of VENDOR) {
    assert.ok(existsSync(join(raiz, ...f.split('/'))), 'falta ' + f)
    /* O construtor do site so copia asset versionado: sem isto a pagina
     * publicada apontava para um 404 e o deck abria preto no demoday. */
    const listados = execFileSync('git', ['ls-files', '--', f], { cwd: raiz, encoding: 'utf8' }).trim()
    assert.equal(listados, f, f + ' nao esta versionado: o site publicado nao o copiaria')
  }
})

test('o three.js vendorizado traz a licenca MIT', () => {
  const cabeca = ler('docs/pitch/vendor/three.min.js').slice(0, 300)
  assert.match(cabeca, /SPDX-License-Identifier: MIT/, 'o banner de licenca do three.js desapareceu')
})

test('o GSAP nao ficou no codigo', () => {
  for (const p of PAGINAS) {
    assert.doesNotMatch(ler(p), /\bgsap\b/i, p + ' ainda fala em GSAP')
  }
})

test('o JS inline de cada pagina faz parse', () => {
  for (const p of PAGINAS) {
    const html = ler(p)
    const blocos = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    assert.ok(blocos.length > 0, p + ' nao tem script inline')
    blocos.forEach((m, i) => {
      try {
        new vm.Script(m[1], { filename: p + '#inline' + i })
      } catch (e) {
        assert.fail(p + ': o script inline ' + i + ' nao faz parse: ' + e.message)
      }
    })
  }
})

test('a cena e a landing dizem o que sao: ilustrativa e estimativa', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html')
  assert.match(comp, /Cena ilustrativa/, 'a cena tem de dizer que e ilustrativa')
  assert.match(comp, /referência/, 'a cena tem de dizer que os valores sao de referencia')
  assert.match(comp, /requisitos-simulacao-3d\.md/, 'a cena tem de apontar para o documento das fontes')
  const land = ler('docs/pitch/landing-3d.html')
  assert.match(land, /estimativa do modelo/, 'a landing tem de dizer que o numero e uma estimativa')
  assert.doesNotMatch(land, /medido no ch[aã]o/, 'a landing nao pode chamar de medido o que ainda e estimativa')
})

test('a cena nao volta a mostrar numeros de operacao sem fonte', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html')
  for (const numero of OPERACAO) {
    assert.doesNotMatch(comp, new RegExp(numero), 'a cena voltou a mostrar ' + numero + ' sem fonte')
  }
})

test('o motor local expoe a API que as paginas usam', () => {
  const motor = ler('docs/pitch/vendor/anim.js')
  const apis = ['timeline\\(opts\\)', 'to\\(targets, vars\\)', 'set\\(targets, vars\\)', 'toArray,']
  for (const api of apis) {
    assert.match(motor, new RegExp(api), 'o motor nao expoe ' + api)
  }
})

test('cada cena tem texto alternativo', () => {
  const cenas = cenasDaPagina()
  assert.ok(cenas.length >= 6, 'a cena tem de ter pelo menos 6 cenas')
  cenas.forEach((c, i) => {
    assert.ok(typeof c.alt === 'string' && c.alt.length > 60,
      'a cena ' + (i + 1) + ' (' + c.title + ') nao tem texto alternativo utilizavel')
  })
})

test('a pagina expoe a alternativa e os controlos que o contrato exige', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html')
  /* Requisito nao-funcional de acessibilidade: texto alternativo por cena,
   * controlos de play/pause e velocidade. */
  assert.match(comp, /role="img"/, 'o contentor do canvas tem de ter texto alternativo')
  assert.match(comp, /aria-live="polite"/, 'a mudanca de cena tem de ser anunciada')
  assert.match(comp, /id="btn-pause"/, 'falta o controlo de play\/pause')
  assert.match(comp, /id="btn-speed"/, 'falta o controlo de velocidade')
  assert.match(comp, /prefers-reduced-motion/, 'a pagina ignora quem pede menos movimento')
  assert.match(comp, /@media \(max-width: 760px\)/, 'falta o layout de ecra estreito')
})

test('a pausa trava o movimento da cena mas nao a navegacao por scroll', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html')
  assert.match(comp, /const passo = motion\.paused \? 0 : motion\.speed/,
    'a pausa tem de travar o movimento proprio da cena')
  /* O scrub da camera nao pode depender da pausa: quem para a cena ainda
   * tem de conseguir viajar entre skids com o scroll. */
  assert.doesNotMatch(comp, /scrub\s*[:=][^;\n]*motion\.paused/,
    'a pausa nao pode travar a navegacao por scroll')
})
test('a camara enquadra cada skid em vez de o atravessar', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html')
  const enq = comp.match(/const ENQUADRAMENTO = ([\d.]+)/)
  const espaco = comp.match(/const stationSpacing = (\d+)/)
  const banda = comp.match(/const BANDA = ([\d.]+)/)
  assert.ok(enq && espaco && banda, 'a camara tem de ter as constantes de enquadramento')
  assert.ok(Number(enq[1]) < Number(espaco[1]),
    'a distancia de enquadramento (' + enq[1] + ') tem de ser menor que o espaco entre estacoes (' + espaco[1] + ')')
  assert.equal(Number(banda[1]), 0.15, 'as bandas de cena tem de ser as de 15% do contrato (secao 3.2)')
  assert.match(comp, /z: estacoes\[i\] \+ \(i === 5 \? ENQUADRAMENTO_MOTOBOMBA : ENQUADRAMENTO\)/, 'a camara tem de viajar ate a estacao, nao a um ponto do caminho')
  assert.match(comp, /Math\.floor\(\(self\.progress - VIA\) \/ BANDA\)/, 'o indice da cena tem de seguir a banda de 15% e a chegada da camara')
})


test('o verificador barra o recurso externo e deixa passar a ligacao', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'tw-rede-'))
  try {
    /* O catalogo liga ao produto, que vive noutro Pages: uma ligacao nao e
     * uma dependencia - o site inteiro ja esta desenhado quando clica. */
    writeFileSync(join(tmp, 'ligacao.html'), '<a class="abrir-host" href="https://exemplo.pt/produto/">produto</a>\n')
    /* Um script de CDN e uma dependencia: sem rede a pagina abre preta. */
    writeFileSync(join(tmp, 'recurso.html'), '<script src="https://cdn.exemplo.pt/three.min.js"></script>\n')
    const maus = verificar(tmp)
    assert.equal(maus.length, 1, 'o verificador tinha de apanhar so o recurso externo')
    assert.match(maus[0], /recurso\.html$/)
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
})

test('o verificador sai com codigo 1 quando ha recurso externo', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'tw-rede-cli-'))
  const script = join(raiz, 'scripts', 'verificar-rede.mjs')
  try {
    writeFileSync(join(tmp, 'bom.html'), '<a href="https://exemplo.pt/">ok</a>\n')
    const limpo = execFileSync('node', [script, tmp], { encoding: 'utf8' })
    assert.match(limpo, /sem rede: OK/, 'uma pasta sem recurso externo tem de passar')

    writeFileSync(join(tmp, 'ruim.html'), '<script src="https://cdn.exemplo.pt/x.js"></script>\n')
    let codigo = 0
    try {
      execFileSync('node', [script, tmp], { encoding: 'utf8', stdio: 'pipe' })
    } catch (e) {
      codigo = e.status
      assert.match(String(e.stderr || ''), /FALHA/, 'a falha tem de dizer o que houve')
    }
    assert.equal(codigo, 1, 'o verificador tinha de sair com codigo 1')
  } finally {
    rmSync(tmp, { recursive: true, force: true })
  }
})

test('o pitch inteiro nao carrega nada externo', () => {
  const maus = verificar(join(raiz, 'docs', 'pitch'))
  assert.deepEqual(maus.map((m) => relative(raiz, m)), [], 'o pitch carrega recurso externo')
})
test('a cena consome a geometria auditada da anatomia', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html')
  assert.match(comp, /src="cena\/anatomia-modelos\.js"/, 'a cena tem de carregar o catalogo dos modelos')
  assert.match(comp, /src="cena\/anatomia-motobomba\.js"/, 'a cena tem de carregar o manifesto da anatomia')
  /* O manifesto e lido pelo nome que o catalogo diz: a cena nao escreve o
   * nome do global a mao. */
  assert.match(comp, /globalThis\[modelo\.figura\]/, 'a cena tem de ler o manifesto a partir do catalogo')
  /* Os niveis do drill vem do manifesto: a cena nao escreve os nomes das
   * camadas por sua conta. */
  assert.match(comp, /modelo\.manifesto\.niveis/, 'os niveis da anatomia tem de vir do manifesto')
  assert.match(comp, /const BANDA_DRILL = \[/, 'a cena tem de ter a banda do drill')
  assert.match(comp, /id="scene-drill"/, 'a cena tem de mostrar o nivel da anatomia')
})

test('a moto-bomba vem num plano mais perto que os skids', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html')
  const motobomba = comp.match(/const ENQUADRAMENTO_MOTOBOMBA = ([\d.]+)/)
  const enq = comp.match(/const ENQUADRAMENTO = ([\d.]+)/)
  const espaco = comp.match(/const stationSpacing = (\d+)/)
  assert.ok(motobomba && enq && espaco, 'a camara tem de ter as constantes de enquadramento')
  assert.ok(Number(motobomba[1]) < Number(enq[1]), 'a moto-bomba vem mais perto que os skids')
  assert.ok(Number(motobomba[1]) < Number(espaco[1]), 'o plano da moto-bomba tem de ser menor que o espaco entre estacoes')
})

/* ---- a anatomia dentro da cena ---- */

const MANIFESTO_CENA = 'docs/pitch/cena/anatomia-motobomba.js'
const FIGURA_MOTOBOMBA = 'docs/pitch/anatomia/motobomba.html'

/** O manifesto que a cena carrega, avaliado num contexto isolado. */
function manifestoCena() {
  const contexto = { globalThis: {} }
  vm.runInNewContext(ler(MANIFESTO_CENA), contexto)
  /* O vm cria um realm novo: os objectos de la nao sao os de ca, e a
   * comparacao profunda do assert trata-os como diferentes. Volta-se ao
   * realm principal antes de comparar. */
  return JSON.parse(JSON.stringify(contexto.globalThis.ANATOMIA_MOTOBOMBA))
}

/** As pecas da figura auditada: o HTML gerado embute grupo e movimento. */
function pecasDaFigura() {
  const html = ler(FIGURA_MOTOBOMBA)
  const out = []
  for (const m of html.matchAll(/<g class="it" data-piece="([^"]+)" data-name="([^"]+)"[^>]*data-m1="([^"]+)"([^>]*)>/g)) {
    const grupo = m[1]
    const nome = m[2]
    const resto = m[4]
    const pega = (tag) => {
      const r = resto.match(new RegExp('data-' + tag + '="([^"]+)"'))
      return r ? r[1].split(',').map(Number) : [0, 0, 0]
    }
    out.push({ nome, grupo, m1: m[3].split(',').map(Number), m2: pega('m2'), m3: pega('m3') })
  }
  return out
}

/** Um vector do manifesto (em mm) em unidades da figura. */
const emUnidades = (v) => v.map((x) => Math.round((x / 10) * 1000) / 1000)

test('o manifesto da anatomia esta em sintonia com a figura auditada', () => {
  const manifesto = manifestoCena()
  const figura = pecasDaFigura()
  assert.ok(figura.length > 30, 'a figura nao tem as pecas esperadas')
  assert.equal(manifesto.pecas.length, figura.length,
    'o manifesto tem de ter uma peca por peca da figura (' + manifesto.pecas.length + ' vs ' + figura.length + ')')
  const porNome = new Map(figura.map((p) => [p.nome, p]))
  for (const peca of manifesto.pecas) {
    const naFigura = porNome.get(peca.nome)
    assert.ok(naFigura, 'a figura nao tem a peca ' + peca.nome)
    assert.equal(peca.grupo, naFigura.grupo, peca.nome + ': grupo diferente da figura')
    for (const nivel of ['m1', 'm2', 'm3']) {
      assert.deepEqual(emUnidades(peca[nivel]), naFigura[nivel],
        peca.nome + ': ' + nivel + ' diferente da figura')
    }
  }
})

test('o manifesto esta versionado: o site publica so o que esta no git', () => {
  const listados = execFileSync('git', ['ls-files', '--', MANIFESTO_CENA], { cwd: raiz, encoding: 'utf8' }).trim()
  assert.equal(listados, MANIFESTO_CENA, MANIFESTO_CENA + ' nao esta versionado: a cena publicada abriria sem geometria')
})

test('a geometria auditada bate com as specs da Fig 1', () => {
  const manifesto = manifestoCena()
  const chapa = manifesto.pecas.find((p) => p.nome === 'base.plate')
  assert.ok(chapa, 'falta a chapa da base')
  assert.deepEqual(chapa.forma.metade.map((v) => v * 2), [2400, 1100, 100],
    'a chapa da base tem de ser 2,4 x 1,1 m com 100 mm de espessura')
  assert.equal(manifesto.unidade, 'mm', 'o manifesto tem de dizer em que unidade esta')
  assert.equal(manifesto.niveis.length, 4, 'a anatomia tem de ter os quatro niveis')
})

/* ---- o pull-back geral: a fila inteira num so quadro ---- */

test('o pull-back mostra os seis skids no mesmo quadro', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html')
  const final = comp.match(/final: \{ x: (-?[\d.]+), y: (-?[\d.]+), z: (-?[\d.]+) \}/)
  const rot = comp.match(/rotacao: \{ x: (-?[\d.]+), y: (-?[\d.]+) \}/)
  const espaco = Number(comp.match(/const stationSpacing = (\d+)/)[1])
  const fov = Number(comp.match(/PerspectiveCamera\((\d+)/)[1])
  const nevoaCena = Number(comp.match(/const NEVOA_CENA = ([\d.]+)/)[1])
  const nevoaPull = Number(comp.match(/const NEVOA_PULLBACK = ([\d.]+)/)[1])
  assert.ok(final && rot, 'a cena tem de ter as constantes do pull-back')
  assert.ok(nevoaCena > nevoaPull, 'a nevoa do pull-back tem de ser mais fina que a das cenas')

  /* A camara do fim: posicao, inclinacao e guinada, como a cena as escreve. */
  const cam = { x: Number(final[1]), y: Number(final[2]), z: Number(final[3]) }
  const pitch = Number(rot[1])
  const yaw = Number(rot[2])
  const meiaV = (fov / 2) * Math.PI / 180
  const meiaH = Math.atan(Math.tan(meiaV) * (16 / 9))
  const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z
  const frente = { x: -Math.sin(yaw), y: Math.cos(yaw) * Math.sin(pitch), z: -Math.cos(yaw) * Math.cos(pitch) }
  const lado = { x: Math.cos(yaw), y: 0, z: -Math.sin(yaw) }
  const cima = { x: 0, y: Math.cos(pitch), z: Math.sin(pitch) }

  let longe = 0
  for (let i = 0; i < 6; i++) {
    const d = { x: -cam.x, y: 3.5 - cam.y, z: -i * espaco - cam.z }
    const f = dot(d, frente)
    assert.ok(f > 0, 'a estacao ' + (i + 1) + ' ficou atras da camara no pull-back')
    const h = Math.abs(Math.atan(dot(d, lado) / f))
    const v = Math.abs(Math.atan(dot(d, cima) / f))
    assert.ok(h <= meiaH, 'a estacao ' + (i + 1) + ' sai pela lateral do quadro no pull-back (' + (h * 180 / Math.PI).toFixed(1) + ' deg)')
    assert.ok(v <= meiaV, 'a estacao ' + (i + 1) + ' sai por cima ou por baixo do quadro no pull-back')
    longe = Math.max(longe, Math.sqrt(d.x * d.x + d.y * d.y + d.z * d.z))
  }

  /* A nevoa do pull-back e a que deixa a fila aparecer: a estacao mais longe
   * ainda se ve, e nao desaparece na bruma. */
  const nevoa = 1 - Math.exp(-Math.pow(longe * nevoaPull, 2))
  assert.ok(nevoa < 0.5, 'a nevoa come a estacao mais longe (' + (nevoa * 100).toFixed(0) + '%)')
  assert.ok(cam.z > 0, 'a camara do pull-back tem de ficar antes do primeiro skid, para a fila estar a frente')
})

test('o pull-back e um estado proprio, com a moto-bomba montada', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html')
  const cenas = cenasDaPagina()
  assert.equal(cenas.length, 7, 'o pull-back acrescenta um estado as seis cenas')
  assert.match(cenas[6].title, /Plano geral/, 'o ultimo estado tem de ser o plano geral da linha')
  assert.ok(cenas[6].alt.length > 60, 'o plano geral precisa de texto alternativo')
  assert.match(comp, /cameraTimeline\.to\(scene\.fog, \{/, 'a nevoa tem de mudar com a camara')
  assert.match(comp, /const PULLBACK = \{/, 'a cena tem de ter o bloco do pull-back')
  /* No plano geral a moto-bomba volta a estar montada: desmontada, a bomba
   * ficava a flutuar ao fundo, que e o destroco que a nevoa esconde. */
  assert.match(comp, /if \(progresso <= comeco \|\| progresso >= fim\) return 0;/, 'a anatomia tem de fechar no fim da banda')
})

/* ---- o galpao partilhado ---- */

test('as duas paginas 3D partilham o mesmo galpao', () => {
  for (const p of PAGINAS) {
    assert.match(ler(p), new RegExp('src="cena/fabrica[.]js"'), p + ' nao carrega o galpao partilhado');
    assert.match(ler(p), new RegExp('FABRICA[.]montar[(]'), p + ' nao monta o galpao');
  }
  assert.match(ler('docs/pitch/cena/fabrica.js'), new RegExp('globalThis[.]FABRICA = '), 'o galpao nao se regista');
  /* O galpao tem tecto: sem ele, o topo do quadro e o fundo preto. */
  assert.match(ler('docs/pitch/cena/fabrica.js'), new RegExp('function teto[(]'), 'o galpao nao tem tecto');
  /* E e generico: a planta da TW e sigilosa e nao entra no site publico
   * (5.1.f). A cena declara-o. */
  assert.match(ler('docs/pitch/composicao-servicos-3d.html'), /galpão é genérico/,
    'a cena nao declara que o galpao e generico');
});

test('a landing monta os seis modelos do catalogo', () => {
  const land = ler('docs/pitch/landing-3d.html');
  const modelos = ['motobomba', 'painel', 'incendio', 'hydro-mpc', 'v8', 'eta'];
  for (const id of modelos) {
    assert.ok(land.includes("'" + id + "'"), 'a landing nao monta o modelo ' + id);
    assert.match(land, new RegExp('src="cena/anatomia-' + id + '[.]js"'),
      'a landing nao carrega o manifesto do modelo ' + id);
  }
  /* A legenda diz o que esta em quadro. */
  assert.match(land, /id="peca-legenda"/, 'a landing nao tem legenda da peca');
  assert.match(land, new RegExp('modelo[.]titulo'), 'a legenda nao diz o titulo do modelo');
});

test('a camara e lida do scroll, nao de uma memoria de tweens', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html');
  /* Com tweens por estacao, os valores ja capturados voltavam a escrever
   * por cima dos valores da cena activa e a camara ficava encravada num
   * skid que nao era a cena a vista. */
  assert.doesNotMatch(comp, new RegExp('cameraTimeline[.]to[(]camera[.]position'),
    'a camara ainda e escrita por tweens');
  assert.doesNotMatch(comp, new RegExp('cameraTimeline[.]to[(]camera[.]rotation'),
    'a camara ainda e escrita por tweens');
  assert.match(comp, new RegExp('function poseDaCamera[(]p[)]'),
    'a pose da camara tem de ser uma funcao do progresso');
  /* E a luz principal segue a estacao que esta no quadro. */
  assert.match(comp, new RegExp('progressoCena >= PULLBACK[.]inicio'),
    'a luz nao sabe quando e o plano geral');
});

/* ---- a geometria que a cena consome ---- */

test('a geometria auditada nao tem coordenadas invalidas', () => {
  /* O kit da um ponto de duas coordenadas quando o referencial e um plano
   * (as dobradicas da porta do quadro sao assim). Sem a normalizacao do
   * conversor, a posicao fica com NaN, a peca desaparece e a geometria com
   * NaN suja o quadro inteiro. */
  const require = createRequire(import.meta.url);
  const THREE = require(join(raiz, 'docs', 'pitch', 'vendor', 'three.min.js'));
  const contexto = vm.createContext({ console, THREE });
  const cena = vm.runInContext(ler('docs/pitch/cena/cena-three.js'), contexto);
  const catalogo = vm.runInContext(ler('docs/pitch/cena/anatomia-modelos.js'), contexto);
  assert.equal(catalogo.modelos.length, 6, 'o catalogo nao tem os seis modelos');
  for (const modelo of catalogo.modelos) {
    const manifesto = vm.runInContext(
      ler('docs/pitch/cena/' + modelo.manifest.replace('cena/', '')),
      contexto
    );
    const res = cena.montarFigura(manifesto, { escala: 1, voltas: 16 });
    assert.ok(res.pecas.length > 0, modelo.id + ': o manifesto nao tem pecas');
    for (const peca of res.pecas) {
      peca.malha.geometry.computeBoundingSphere();
      const raio = peca.malha.geometry.boundingSphere.radius;
      assert.ok(Number.isFinite(raio),
        modelo.id + '/' + peca.nome + ': a geometria tem coordenadas invalidas');
    }
  }
});

test('a landing declara a orientacao de cada peca', () => {
  const land = ler('docs/pitch/landing-3d.html');
  /* A orientacao vem do catalogo: a legenda nao escreve a conta na mao. */
  assert.match(land, new RegExp('modelo[.]produto'),
    'a legenda da landing tem de ler a orientacao no catalogo');
  assert.match(land, /produto da TW/,
    'a legenda tem de dizer que a peca entra como produto da TW');
  assert.match(land, /de um terceiro/,
    'a legenda tem de dizer quando a peca e de um terceiro');
});

test('a composicao 3D ja nao chama ao V8 demonstrador', () => {
  const comp = ler('docs/pitch/composicao-servicos-3d.html');
  /* A Fig 5 entrou no pitch como produto da TW por decisao do dono em
   * 03/12/2026: a cena nao pode chamar-lhe demonstrador. */
  assert.doesNotMatch(comp, /demonstrador/i,
    'a cena nao pode chamar de demonstrador a uma peca que e da TW');
  assert.match(comp, /produto da TW/,
    'a cena tem de declarar a orientacao da Fig 5');
});

