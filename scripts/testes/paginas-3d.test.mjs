/* Autoteste das paginas 3D do pitch - o pitch nao pode depender da rede.
 *
 * As duas paginas 3D (a composicao e a landing) eram as unicas do catalogo que
 * carregavam three.js, o GSAP e as fontes de CDN. Numa sala sem rede - o caso de
 * um demoday - a pagina abria preta. Este teste mantem a propriedade: nenhuma
 * referencia externa, o vendor presente e versionado, o JS inline a fazer parse e
 * o GSAP fora do codigo.
 *
 * Corre com: node --test scripts/testes/paginas-3d.test.mjs
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import vm from 'node:vm'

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

test('o motor local expoe a API que as paginas usam', () => {
  const motor = ler('docs/pitch/vendor/anim.js')
  const apis = ['timeline\\(opts\\)', 'to\\(targets, vars\\)', 'set\\(targets, vars\\)', 'toArray,']
  for (const api of apis) {
    assert.match(motor, new RegExp(api), 'o motor nao expoe ' + api)
  }
})
