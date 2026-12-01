/* Verificacao da variante publica.
 *
 * Corre no repositorio publico, antes de o GitHub Pages publicar. E a ultima
 * linha de defesa: se o que for deployado levar o nome do cliente, a razao
 * social, o concurso, o regime de reserva, um path interno, a cidade, o CNPJ,
 * o vocabulario especifico da operacao ou um recurso externo, o deploy falha e
 * o sitio publico continua a servir a versao anterior.
 *
 * Os padroes sao montados por partes de proposito: este ficheiro nao pode
 * conter, nem em forma de expressao regular, aquilo que procura.
 *
 * Uso: node scripts/verificar-publicacao.mjs [pasta]
 */
import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const raiz = resolve(process.argv[2] || process.cwd())

/* Enderecos que podem aparecer: o namespace SVG do W3C e o proprio sitio. */
const AUTORIZADO = ['www.w3.org', 'matheusmendes720.github.io/pauta']

/* O ultimo elemento de cada lista e sempre as flags; o resto e o padrao. */
const re = (...partes) => new RegExp(partes.slice(0, -1).join(''), partes[partes.length - 1])

const NEGADO = [
  re('T', 'W Automa[cç][aã]o', 'i'),
  re('\\bT', 'W\\b', ''),
  re('Manutenção e Automa', '[cç][aã]o Industrial', 'i'),
  re('twautomat', 'acao', 'i'),
  re('GP ', 'SEN', 'AI', 'i'),
  re('\\bSEN', 'AI\\b', ''),
  re('5\\.1', '\\.f', ''),
  re('\\bedit', 'al\\b', 'i'),
  re('\\bban', 'ca\\b', 'i'),
  re('\\bdemo', 'day\\b', 'i'),
  re('visita t[eé]', 'cnica', 'i'),
  re('\\bsigil', 'o\\b', 'i'),
  re('\\bconfidenc', 'ial\\b', 'i'),
  re('doc', 's/', ''),
  re('app', 's/', ''),
  re('prototype', 's/', ''),
  re('\\.m', 'd:\\d', ''),
  re('\\.t', 's:\\d', ''),
  re('Lauro de ', 'Freitas', 'i'),
  re('11\\.609', '\\.786', ''),
  re('inc[eê]', 'ndio', 'i'),
]

const EXTENSOES_TEXTO = new Set(['.html', '.css', '.js', '.mjs', '.md', '.txt', '.csv', '.json', '.yml', '.yaml', '.svg'])

function percorrer(dir, acc) {
  for (const nome of readdirSync(dir, { withFileTypes: true })) {
    if (nome.name === '.git') continue
    const p = join(dir, nome.name)
    if (nome.isDirectory()) percorrer(p, acc)
    else acc.push(p)
  }
  return acc
}

let falhou = false
for (const ficheiro of percorrer(raiz, [])) {
  const ext = ficheiro.slice(ficheiro.lastIndexOf('.')).toLowerCase()
  if (!EXTENSOES_TEXTO.has(ext)) continue
  const texto = readFileSync(ficheiro, 'utf8')
  for (const r of NEGADO) {
    const m = texto.match(r)
    if (m) {
      falhou = true
      const i = Math.max(0, m.index - 60)
      console.error('NEGADO em ' + ficheiro.slice(raiz.length + 1) + ': ' + r + ' -> ' + JSON.stringify(texto.slice(i, m.index + 60)))
    }
  }
  let limpo = texto
  for (const a of AUTORIZADO) {
    const r = new RegExp('https?://' + a.replace(/[.*+?^()|[\]\\]/g, '\\$&') + '[^\\s"\'<>)]*', 'g')
    limpo = limpo.replace(r, '')
  }
  if (limpo.match(/https?:\/\//)) {
    falhou = true
    console.error('RECURSO EXTERNO em ' + ficheiro.slice(raiz.length + 1))
  }
}

if (falhou) {
  console.error('FALHA: o conteudo publicado tem material que nao deve sair. O deploy foi cancelado.')
  process.exit(1)
}

console.log('variante publica verificada: nada a declarar')
