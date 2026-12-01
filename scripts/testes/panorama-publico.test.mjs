/* Autoteste das peças de design públicas — a cópia curada tem de continuar limpa.
 *
 * O mood board e o wireframe voltaram à árvore pública por decisão do dono, mas em
 * versão curada: a original está em `docs/privado/arquivo/` (fora do git) e a pública
 * não pode levar razão social, CNPJ, domínio, cidade, nem a infraestrutura da equipa.
 * O portão em `validate-repo.yml` diz o mesmo; este teste diz o mesmo em Node, para
 * correr em qualquer máquina sem depender do CI.
 *
 * Corre com `node --test scripts/testes/panorama-publico.test.mjs`.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import { carregarMeta, validar, versionados } from '../manifesto.mjs'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..', '..')

/** As duas peças que voltaram à árvore pública, com o endereço de cada uma. */
const PECAS = [
  { caminho: 'docs/panorama/mood-board.html', link: '/direccao-visual.html' },
  { caminho: 'docs/panorama/wireframe.html', link: '/wireframe.html' },
]

/* O CNPJ é montado por partes: o número não aparece escrito no ficheiro. */
const CNPJ = new RegExp(['11', '609', '786'].join('\\.'))

/* O que não pode estar na cópia pública, e porquê. */
const PROIBIDOS = [
  [/CNPJ/i, 'menção ao registo da empresa'],
  [/Manutenção e Automa/i, 'razão social'],
  [/twautomacao/i, 'domínio do cliente'],
  [/Lauro de Freitas/i, 'cidade do cliente'],
  [CNPJ, 'número de registo da empresa'],
  [/docs\/privado/, 'path do material reservado'],
  [/herdr/i, 'infraestrutura da equipa'],
  [/Hetzner/i, 'host da equipa'],
  [/\bOMH\b/, 'memória da equipa'],
  [/Bailian/i, 'ferramenta interna'],
]

function textoDe(caminho) {
  return readFileSync(join(raiz, ...caminho.split('/')), 'utf8')
}

test('as duas peças estão na árvore e no manifesto como artefactos do Pages', () => {
  const meta = carregarMeta()
  const { entradas, problemas } = validar(meta, versionados())
  assert.deepEqual(problemas, [], 'o manifesto tem de estar em sintonia com o git')

  for (const p of PECAS) {
    const a = entradas.find((e) => e.caminho === p.caminho)
    assert.ok(a, `${p.caminho} tem de estar declarado como artefacto`)
    assert.equal(a.host, 'pages', `${p.caminho} sai no Pages`)
    assert.equal(a.link, p.link, `${p.caminho} tem de manter o endereço público próprio`)
  }
})

test('a cópia pública não leva identificadores do cliente nem da equipa', () => {
  for (const p of PECAS) {
    const alvo = join(raiz, ...p.caminho.split('/'))
    assert.ok(existsSync(alvo), `${p.caminho} tem de estar na árvore`)
    const texto = readFileSync(alvo, 'utf8')
    for (const [re, porque] of PROIBIDOS) {
      const achado = texto.match(re)
      assert.equal(achado, null, `${p.caminho} leva ${porque}${achado ? ': ' + achado[0] : ''}`)
    }
  }
})

test('o mood board traz os frames de referência que a peça mostra', () => {
  const texto = textoDe('docs/panorama/mood-board.html')
  const refs = [...texto.matchAll(/src="(frames\/[^"]+)"/g)].map((m) => m[1])
  assert.ok(refs.length >= 6, `esperava os frames de referência, vieram ${refs.length}`)
  for (const r of refs) {
    assert.ok(existsSync(join(raiz, 'docs', 'panorama', ...r.split('/'))), `frame em falta: ${r}`)
  }
})
