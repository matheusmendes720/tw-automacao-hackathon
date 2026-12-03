/* O portao das edicoes do pitch deck.
 *
 * O deck tem varias maos: a escuderia e o colega que trabalha noutra maquina editam
 * o mesmo `docs/pitch/deck.html`. Sem um registo, cada um working na sua copia, o
 * trabalho fica numa maquina e a divergencia so aparece no palco.
 *
 * Este portao mantem tres promessas:
 *
 * 1. Uma edicao por vez sobre o deck. Duas edicoes `em curso` que mexam no deck sao um
 *    conflito com data marcada.
 * 2. Cada edicao esta escrita no registo (`docs/pitch/edicoes.md`), com dono, branch,
 *    base e estado. O deck declara a sua edicao num meta.
 * 3. Nenhuma edicao fica so na maquina: uma edicao `em curso` tem de ter branch no
 *    remoto, e o portao vai la ver.
 *
 * Corre com: node scripts/validar-edicoes.mjs
 */

import { readFileSync } from 'node:fs'
import { execSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const ESTADOS = ['em curso', 'em PR', 'publicada', 'arquivada']
export const DECK = 'docs/pitch/deck.html'
export const REGISTO = 'docs/pitch/edicoes.md'

const aqui = dirname(fileURLToPath(import.meta.url))
export const RAIZ = resolve(aqui, '..')

const semAcento = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
const limpar = (v) => (v || '').replace(/`/g, '').trim()

/** Le o registo: a tabela markdown das edicoes. */
export function lerRegisto(texto) {
  const registo = []
  for (const linha of String(texto || '').split(/\r?\n/)) {
    if (!linha.trim().startsWith('|')) continue
    const celulas = linha.split('|').slice(1, -1).map((c) => c.trim())
    if (celulas.length < 6) continue
    const edicao = limpar(celulas[0])
    if (!edicao) continue
    if (semAcento(edicao) === 'edicao') continue
    if (/^-+$/.test(edicao)) continue
    registo.push({
      edicao,
      dono: limpar(celulas[1]),
      branch: limpar(celulas[2]),
      base: limpar(celulas[3]),
      estado: limpar(celulas[4]),
      ficheiros: limpar(celulas[5]),
      data: limpar(celulas[6]),
    })
  }
  return registo
}

/** A edicao que o deck declara: o meta `deck-edicao`. */
export function edicaoDoDeck(html) {
  const m = String(html || '').match(/<meta\s+name=["']deck-edicao["']\s+content=["']([^"']+)["']/i)
  return m ? m[1].trim() : ''
}

/** As branches do remoto. `null` quando nao ha remoto configurado. */
export function branchesRemotas(raiz = RAIZ) {
  try {
    const out = execSync('git ls-remote --heads origin', { cwd: raiz, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
    return out.split(/\r?\n/).map((l) => l.split(/\s+/)[1]).filter(Boolean).map((r) => r.replace(/^refs\/heads\//, ''))
  } catch (e) {
    return null
  }
}

const mexeNoDeck = (e) => (e.ficheiros || '').includes(DECK)

/**
 * O portao. Recebe o registo, o deck e as branches do remoto; devolve a lista de
 * problemas e a lista de verificacoes que passaram.
 */
export function verificarEdicoes({ registo = [], deck = '', branches = null } = {}) {
  const problemas = []
  const ok = []

  if (!registo.length) {
    problemas.push('o registo das edicoes esta vazio')
    return { ok, problemas }
  }
  ok.push('o registo tem ' + registo.length + ' edicao(oes)')

  const vistas = new Set()
  for (const e of registo) {
    if (!ESTADOS.includes(e.estado)) {
      problemas.push('a edicao ' + e.edicao + ' tem um estado desconhecido: ' + e.estado)
    } else {
      ok.push('a edicao ' + e.edicao + ' esta em estado ' + e.estado)
    }
    if (!e.dono) problemas.push('a edicao ' + e.edicao + ' nao tem dono')
    if (!e.branch) problemas.push('a edicao ' + e.edicao + ' nao tem branch')
    if (!e.base) problemas.push('a edicao ' + e.edicao + ' nao tem a base (o commit de main de onde partiu)')
    if (!e.data) problemas.push('a edicao ' + e.edicao + ' nao tem data')
    if (e.dono && e.branch && e.base && e.data) ok.push('a edicao ' + e.edicao + ' tem dono, branch, base e data')
    if (vistas.has(e.branch)) problemas.push('a branch ' + e.branch + ' esta em duas edicoes')
    vistas.add(e.branch)
  }

  const publicadas = registo.filter((e) => e.estado === 'publicada')
  if (publicadas.length > 1) problemas.push('ha ' + publicadas.length + ' edicoes publicadas; so pode haver uma')
  if (publicadas.length === 1) ok.push('a edicao publicada e ' + publicadas[0].edicao)

  const emCursoNoDeck = registo.filter((e) => e.estado === 'em curso' && mexeNoDeck(e))
  if (emCursoNoDeck.length > 1) {
    problemas.push('ha ' + emCursoNoDeck.length + ' edicoes em curso a mexer no deck: ' + emCursoNoDeck.map((e) => e.edicao).join(', '))
  } else if (emCursoNoDeck.length === 1) {
    ok.push('uma edicao em curso sobre o deck: ' + emCursoNoDeck[0].edicao)
  }

  const declarada = edicaoDoDeck(deck)
  if (!declarada) {
    problemas.push('o deck nao declara a sua edicao (meta deck-edicao)')
  } else {
    const e = registo.find((x) => x.edicao === declarada)
    if (!e) {
      problemas.push('o deck declara a edicao ' + declarada + ', que nao esta no registo')
    } else if (e.estado !== 'publicada' && e.estado !== 'em PR') {
      problemas.push('a edicao declarada no deck (' + declarada + ') esta em estado ' + e.estado)
    } else {
      ok.push('o deck declara a edicao ' + declarada + ' (' + e.estado + ')')
    }
  }

  if (branches === null) {
    ok.push('sem remoto para verificar: as branches em curso ficam por confirmar')
  } else {
    for (const e of registo.filter((x) => x.estado === 'em curso')) {
      if (!branches.includes(e.branch)) {
        problemas.push('a edicao ' + e.edicao + ' esta em curso mas a branch ' + e.branch + ' nao existe no remoto: o trabalho ficou so na maquina')
      } else {
        ok.push('a edicao ' + e.edicao + ' tem branch no remoto')
      }
    }
  }

  return { ok, problemas }
}

function main() {
  const registo = lerRegisto(readFileSync(join(RAIZ, REGISTO), 'utf8'))
  const deck = readFileSync(join(RAIZ, DECK), 'utf8')
  const r = verificarEdicoes({ registo, deck, branches: branchesRemotas() })
  for (const l of r.ok) console.log('  OK    ' + l)
  for (const p of r.problemas) console.log('  FALHA ' + p)
  if (r.problemas.length) {
    console.log('\nFALHOU: ' + r.problemas.length + ' problema(s)')
    process.exitCode = 1
    return
  }
  console.log('\nPASSOU: ' + r.ok.length + ' verificacoes ok, 0 falhas')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main()
