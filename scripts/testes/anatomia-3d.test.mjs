/* Autoteste das seis paginas 3D do caderno de anatomia.
 *
 * A figura SVG e a figura 3D sao o mesmo desenho: a versao 3D acrescenta a
 * vista livre (three.js) sobre a geometria que o audit ja mediu. O contrato
 * e o do planta-3d: um ficheiro unico, que abre com duplo clique, sem rede e
 * sem servidor.
 *
 * Este teste mantem quatro propriedades:
 *   - nenhum recurso externo: o three.js esta em linha, nao vem de um CDN;
 *   - o JS inline de cada pagina faz parse;
 *   - a cena leva a geometria auditada (toda a peca tem forma; a dobra e
 *     geometria, com dobradica e angulo);
 *   - a camera de cada nivel e a da figura: o rect que o SVG enquadra.
 *
 * Corre com: node --test scripts/testes/anatomia-3d.test.mjs
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import vm from 'node:vm'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..', '..')

const SLUGS = ['motobomba', 'painel', 'incendio', 'hydro-mpc', 'v8', 'eta']

const PAGINAS = SLUGS.map((slug) => 'docs/pitch/anatomia/' + slug + '-3d.html')

/* As quatro formas que a cena sabe construir: caixa, revolucao, prisma e
 * esfera. Uma forma fora destas e um bug do gerador, nao um caso a tratar. */
const FORMAS = ['caixa', 'revolucao', 'prisma', 'esfera']

/** Texto de um ficheiro do repo, por caminho com barras. */
function ler(rel) {
  return readFileSync(join(raiz, ...rel.split('/')), 'utf8')
}

/** URLs que a pagina carrega de fora. O namespace do XML nao conta. */
function externos(html) {
  return [...html.matchAll(/https?:\/\/[^\s"'<>)]+/g)]
    .map((m) => m[0])
    .filter((u) => !u.includes('www.w3.org'))
}

/** O script inline da pagina: o modulo unico que leva o three.js e o runtime. */
function scriptsDaPagina(html) {
  return [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].map((m) => ({
    atributos: m[1],
    codigo: m[2],
  }))
}

/** A cena da pagina: o objecto D que o runtime recebe. */
function cenaDaPagina(html) {
  /* O \r?\n conta: a pagina pode estar com finais de linha do Windows ou
   * do Unix, conforme o checkout — o portao tem de fechar nos dois. */
  const m = html.match(/const D = (\{.*?\});\r?\n/s)
  assert.ok(m, 'nao encontrei a cena (const D) na pagina')
  return JSON.parse(m[1])
}

test('as seis paginas 3D do caderno existem', () => {
  for (const p of PAGINAS) {
    assert.ok(existsSync(join(raiz, ...p.split('/'))), 'falta ' + p)
  }
})

test('nenhuma pagina 3D carrega recursos externos', () => {
  for (const p of PAGINAS) {
    const maus = externos(ler(p))
    assert.deepEqual(maus, [], p + ' carrega ' + maus.length + ' recurso(s) externo(s): ' + maus.join(', '))
  }
})

test('o three.js esta vendorizado em linha (a pagina abre sem rede)', () => {
  for (const p of PAGINAS) {
    const html = ler(p)
    assert.match(html, /SPDX-License-Identifier: MIT/, p + ' nao traz a licenca do three.js em linha')
    assert.match(html, /REVISION/, p + ' nao traz o three.js em linha')
    assert.doesNotMatch(html, /<script[^>]+src=/, p + ' carrega um script de fora')
    assert.doesNotMatch(html, /<link[^>]+rel=["']?stylesheet/, p + ' carrega uma folha de estilo de fora')
  }
})

test('o JS inline de cada pagina faz parse', () => {
  for (const p of PAGINAS) {
    const blocos = scriptsDaPagina(ler(p))
    assert.ok(blocos.length > 0, p + ' nao tem script inline')
    blocos.forEach((bloco, i) => {
      try {
        new vm.Script(bloco.codigo)
      } catch (e) {
        assert.fail(p + ': o script inline ' + i + ' nao faz parse: ' + e.message)
      }
    })
  }
})

test('a cena leva a geometria que o audit mediu', () => {
  for (const p of PAGINAS) {
    const cena = cenaDaPagina(ler(p))
    assert.ok(Array.isArray(cena.pecas) && cena.pecas.length > 0, p + ': a cena nao tem pecas')
    for (const peca of cena.pecas) {
      assert.ok(peca.forma, p + ': a peca ' + peca.nome + ' nao tem forma')
      assert.ok(FORMAS.includes(peca.forma.t), p + ': a peca ' + peca.nome + ' tem forma desconhecida: ' + peca.forma.t)
      for (const canal of ['m1', 'm2', 'm3']) {
        assert.equal(peca[canal].length, 3, p + ': o movimento ' + canal + ' da peca ' + peca.nome + ' nao tem tres eixos')
      }
    }
  }
})

test('a dobra e geometria: dobradica, angulo e a folha fechada', () => {
  let dobras = 0
  for (const p of PAGINAS) {
    const cena = cenaDaPagina(ler(p))
    for (const peca of cena.pecas) {
      if (!peca.dobra) continue
      dobras += 1
      /* A dobradica e um ponto no plano do chao: a folha roda em torno do
       * eixo vertical do mundo (o Z), por isso o eixo tem duas coordenadas. */
      assert.equal(peca.dobra.eixo.length, 2, p + ': a dobradica de ' + peca.nome + ' nao tem duas coordenadas')
      /* O angulo e a rotacao a partir da folha fechada: pode ser negativo
       * (a Fig 3 fecha a 180 graus e abre a 60: a volta e de -120). */
      assert.ok(typeof peca.dobra.angulo === 'number' && Math.abs(peca.dobra.angulo) > 0,
        p + ': a dobra de ' + peca.nome + ' nao tem angulo')
      assert.ok(peca.dobra.forma, p + ': a dobra de ' + peca.nome + ' nao traz a folha fechada')
      assert.ok(peca.dobra.nivel >= 1 && peca.dobra.nivel <= 3,
        p + ': a dobra de ' + peca.nome + ' nao diz em que nivel abre')
    }
  }
  assert.ok(dobras >= 3, 'esperava ao menos tres dobras no caderno: ' + dobras)
})

test('a camera de cada nivel e a da figura', () => {
  for (const p of PAGINAS) {
    const cena = cenaDaPagina(ler(p))
    assert.ok(Array.isArray(cena.camadas), p + ': a cena nao traz as cameras da figura')
    assert.equal(cena.camadas.length, cena.niveis.length,
      p + ': a cena tem ' + cena.camadas.length + ' cameras para ' + cena.niveis.length + ' niveis')
    for (const [i, caixa] of cena.camadas.entries()) {
      for (const lado of ['x0', 'y0', 'x1', 'y1']) {
        assert.ok(Number.isFinite(caixa[lado]), p + ': a camera do nivel ' + i + ' nao tem ' + lado)
      }
      assert.ok(caixa.x1 > caixa.x0 && caixa.y1 > caixa.y0, p + ': a camera do nivel ' + i + ' esta degenerada')
    }
  }
})

test('a cena tem os quatro gestos que o sector usa', () => {
  for (const p of PAGINAS) {
    const html = ler(p)
    assert.match(html, /id=.explode./, p + ': falta o cursor do explode')
    assert.match(html, /data-corte=.x./, p + ': falta o corte ao vivo')
    assert.match(html, /id=.xray./, p + ': falta o modo X-ray')
    assert.match(html, /id=.fontes./, p + ': falta o rotulo das fontes')
    assert.match(html, /localClippingEnabled/, p + ': o corte ao vivo nao esta ligado no renderer')
    assert.match(html, /tw-cota-fonte/, p + ': a cota nao mostra a proveniencia do numero')
  }
})

test('cada cota declara a fonte do numero', () => {
  for (const p of PAGINAS) {
    const cena = cenaDaPagina(ler(p))
    const cotas = cena.cotas || []
    for (const cota of cotas) {
      assert.ok(cota.fonte, p + ': a cota ' + cota.texto + ' nao diz de onde veio o numero')
    }
  }
})

test('o corte fecha o interior com face solida', () => {
  for (const p of PAGINAS) {
    const html = ler(p)
    assert.match(html, /grupoDeStencil/, p + ': a cena nao marca o interior solido da peca')
    assert.match(html, /IncrementStencilOp/, p + ': as costas da peca nao incrementam o stencil')
    assert.match(html, /DecrementStencilOp/, p + ': a frente da peca nao decrementa o stencil')
    assert.match(html, /NotEqualStencilFunc/, p + ': a tampa do corte nao le o stencil')
    assert.match(html, /"corte":"#[0-9a-f]{6}"/, p + ': o tema nao tem cor para a face de corte')
  }
})

test('a pagina expoe as camadas, o tema e o texto do nivel', () => {
  for (const p of PAGINAS) {
    const html = ler(p)
    const cena = cenaDaPagina(html)
    const botoes = (html.match(/class="tw-part"/g) || []).length
    assert.ok(botoes >= Object.keys(cena.grupos || {}).length,
      p + ': a pagina mostra menos botoes de camada do que a cena tem grupos')
    assert.match(html, /id="tema"/, p + ': falta o alternador de tema')
    assert.match(html, /data-readout/, p + ': falta o texto do nivel para leitores de ecra')
    assert.match(html, /prefers-reduced-motion/, p + ': a pagina ignora quem pede menos movimento')
    assert.match(html, /role="slider"/, p + ': o palco nao se anuncia como slider de camadas')
  }
})
