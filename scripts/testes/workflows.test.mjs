/* Autoteste dos workflows — o ficheiro tem de ser YAML, nao um diff.
 *
 * O deploy do site falhou uma semana inteira sem ninguem ver porque: um
 * git diff colado no YAML chega ao GitHub como texto normal, e o unico
 * sintoma e "workflow file issue" no run, sem log. Nenhum passo de CI
 * apanha isso: o resto do repo esta bem.
 *
 * Este teste apanha a classe de erro antes do push e sem dependencias:
 * marcas de diff, placeholder do dollar, tabulacao (que o YAML nao
 * aceita), estrutura minima, o shell de cada passo e o contract do deploy do site.
 *
 * Corre com `node --test scripts/testes/workflows.test.mjs`.
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..', '..')
const PASTA = join(raiz, '.github', 'workflows')

/** Ha bash para o gate do shell? Sem bash, o gate salta (o CI corre em linux). */
function temBash() {
  const r = spawnSync('bash', ['--version'], { encoding: 'utf8' })
  return r.status === 0
}

/** Os workflows versionados. */
function ficheiros() {
  return readdirSync(PASTA)
    .filter((f) => f.endsWith('.yml') || f.endsWith('.yaml'))
    .sort()
}

/** Onde estao as linhas que casam com o padrao, como "ficheiro:linha". */
function onde(ficheiro, padrao) {
  return readFileSync(join(PASTA, ficheiro), 'utf8')
    .split(/\r?\n/)
    .map((texto, i) => [i + 1, texto])
    .filter(([, texto]) => padrao.test(texto))
    .map(([n]) => `${ficheiro}:${n}`)
}

/** As linhas de codigo de um workflow, sem os comentarios. */
function codigoDe(ficheiro) {
  return readFileSync(join(PASTA, ficheiro), 'utf8')
    .split(/\r?\n/)
    .filter((l) => !l.trim().startsWith('#'))
    .join('\n')
}

test('nenhum workflow traz marcas de diff coladas do git', () => {
  for (const f of ficheiros()) {
    const maus = onde(f, /^\s*\d+\u2192/)
    assert.deepEqual(maus, [], `marcas de diff em ${f}: um 'git diff' colado no YAML invalida o workflow`)
  }
})

test('nenhum workflow traz o placeholder do dollar', () => {
  for (const f of ficheiros()) {
    const maus = onde(f, /\u00a4/)
    assert.deepEqual(maus, [], `placeholder do dollar em ${f}: o \u00a4 chega ao shell como texto`)
  }
})

test('nenhum workflow usa tabulacao (o YAML nao aceita)', () => {
  for (const f of ficheiros()) {
    const maus = onde(f, /\t/)
    assert.deepEqual(maus, [], `tabulacao em ${f}`)
  }
})

test('todo workflow tem nome, gatilho e jobs', () => {
  for (const f of ficheiros()) {
    const texto = readFileSync(join(PASTA, f), 'utf8')
    assert.match(texto, /^name: /m, `sem nome em ${f}`)
    assert.match(texto, /^on:/m, `sem gatilho em ${f}`)
    assert.match(texto, /^jobs:/m, `sem jobs em ${f}`)
  }
})

test('o deploy do site tem a espera e a ordem dos passos', () => {
  const texto = readFileSync(join(PASTA, 'publicar-site.yml'), 'utf8')

  // O upload tem de acontecer antes da espera, e a espera antes do deploy:
  // e a ordem que garante que o deploy-pages encontra o artefacto.
  const upload = texto.indexOf('actions/upload-pages-artifact')
  const espera = texto.indexOf('Esperar que o artefacto do Pages fique visivel')
  const deploy = texto.indexOf('actions/deploy-pages')
  assert.ok(upload > -1, 'falta o passo de upload do artefacto')
  assert.ok(espera > upload, 'a espera tem de vir depois do upload')
  assert.ok(deploy > espera, 'o deploy tem de vir depois da espera')

  // A espera procura o artefacto pelo nome: contar artefactos nao prova que
  // seja o do Pages.
  assert.match(texto, /select\(\.name == "github-pages"\)/, 'a espera tem de procurar o artefacto pelo nome')
})

test('o guard do SHA publicado nao faz curl para um pipe (SIGPIPE da falso negativo)', () => {
  const codigo = codigoDe('publicar-site.yml')

  // Com "curl | grep -q" o grep sai assim que encontra o SHA, o curl morre
  // com SIGPIPE (23) e o pipefail reporta "SHA ausente" num site correcto.
  // Foi assim que um deploy verde e correcto foi dado como falha.
  assert.doesNotMatch(codigo, /curl[^\n]*\|[^\n]*grep -q/, 'o guard do SHA nao pode fazer curl | grep -q')
  assert.match(codigo, /curl[^\n]*-o [^\s]+/, 'o guard do SHA tem de escrever a pagina num ficheiro antes do grep')
})

/* O YAML pode ser valido e o shell nao fazer parse: um `if` cujo `fi` foi para
 * outro passo da o erro 'unexpected end of file' no runner, e o run fica vermelho
 * na hora de publicar. O gate ve o shell, nao so o YAML. */
test('o shell de cada passo de workflow faz parse', { skip: temBash() ? false : 'bash nao esta disponivel' }, () => {
  for (const f of ficheiros()) {
    const linhas = readFileSync(join(PASTA, f), 'utf8').split(/\r?\n/)
    for (let i = 0; i < linhas.length; i += 1) {
      const m = linhas[i].match(/^(\s*)run: \|\s*$/)
      if (!m) continue
      const base = m[1].length
      const corpo = []
      for (let j = i + 1; j < linhas.length; j += 1) {
        const l = linhas[j]
        if (!l.trim()) { corpo.push(''); continue }
        const indent = l.length - l.trimStart().length
        if (indent <= base) break
        corpo.push(l)
      }
      /* As expressoes do GitHub nao sao shell: trocam-se por um valor antes do parse. */
      const script = corpo.join('\n').replace(/\$\{\{[^}]*\}\}/g, 'VALOR')
      const r = spawnSync('bash', ['-n'], { input: script, encoding: 'utf8' })
      assert.equal(r.status, 0, `o shell do passo em ${f}:${i + 1} nao faz parse: ${r.stderr}`)
    }
  }
})
