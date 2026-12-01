/* Testes do modelo de viabilidade economica.
 *
 * Um teste por comportamento novo. O que aqui se verifica nao e' o "resultado
 * bonito" — e' que o modelo continua a dizer o que diz: a reconciliacao com o
 * business case existente, o tecto de capacidade, a ordem de grandeza dos
 * cenarios e a reprodutibilidade do Monte Carlo.
 *
 * Correr: node --test docs/solucao/modelo/testes/
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  lerPremissas,
  capacidade,
  blocoA,
  fluxoMensal,
  cenarios,
  reconciliar,
  curvaVolume,
  cadeia,
} from '../calcular.mjs'

const aqui = dirname(fileURLToPath(import.meta.url))
const p = lerPremissas(join(aqui, '..', 'premissas.csv'))

test('premissas: todas tem selo, unidade e fonte', () => {
  const selos = ['medido', 'benchmark', 'estimativa', 'premissa', 'decisao', 'lacuna']
  const chaves = Object.keys(p)
  assert.ok(chaves.length > 45, 'o CSV deve ter mais de 45 premissas')
  for (const k of chaves) {
    assert.ok(selos.includes(p[k].selo), k + ': selo desconhecido ' + p[k].selo)
    assert.ok(p[k].fonte.length > 0, k + ': sem fonte')
    assert.ok(Number.isFinite(p[k].valor), k + ': valor nao numerico')
  }
})

test('reconciliacao: o Bloco A reproduz os R$ 3.591/mes do business case', () => {
  const r = reconciliar(p)
  assert.equal(r.blocoAEmRegime, 3591)
  assert.equal(r.poupancaHorasSkid, 11.3)
  assert.equal(r.poupancaHorasQuadro, 6)
  assert.equal(r.poupancaHorasPorSkid, 13.3)
})

test('reconciliacao: o payback do pacote reproduz a faixa de 0,8 a 1,3 meses', () => {
  const r = reconciliar(p)
  assert.equal(r.paybacksDoPacote.min.paybackMeses, 0.8)
  assert.equal(r.paybacksDoPacote.base.paybackMeses, 1)
  assert.equal(r.paybacksDoPacote.max.paybackMeses, 1.3)
})

test('reconciliacao: com rampa, custo marginal e sustentacao o payback piora', () => {
  const r = reconciliar(p)
  assert.ok(r.estudo.paybackMeses > r.businessCase.paybackMeses)
  assert.ok(r.estudo.vpl < r.businessCase.vpl)
})

test('capacidade: as mesmas horas levam de 8 para 12 skids por mes', () => {
  const c = capacidade(p)
  assert.equal(c.horasMes, 285.6)
  assert.equal(c.skidsMaxMesAtual, 8)
  assert.equal(c.skidsMaxMesAlvo, 12)
  assert.equal(c.ganhoPct, 50)
})

test('cenario base: o investimento paga-se nos primeiros meses', () => {
  const c = cenarios(p)
  assert.ok(c.base.vpl > 0)
  assert.ok(c.base.paybackMeses >= 1 && c.base.paybackMeses <= 6)
  assert.ok(c.conservador.vpl > 0)
  assert.ok(c.conservador.vpl < c.base.vpl)
  assert.ok(c.base.vpl < c.otimista.vpl)
})

test('fases: as tres fases somam o VPL do cenario', () => {
  const c = cenarios(p)
  for (const nome of ['conservador', 'base', 'otimista']) {
    const f = c[nome].fases
    const soma = f.curto.vpl + f.medio.vpl + f.longo.vpl
    assert.ok(Math.abs(soma - c[nome].vpl) < 0.02, nome + ': as fases nao somam o VPL')
  }
})

test('curva de volume: o programa so nao se paga com o segmento ancora parado', () => {
  const curva = curvaVolume(p)
  const zero = curva.find((c) => c.volume === 0)
  const dois = curva.find((c) => c.volume === 2)
  assert.ok(zero.vpl < 0, 'sem demanda o investimento e' + ' um custo')
  assert.ok(dois.vpl > 0, 'com 2 skids/mes o projeto ainda se paga')
  const cheio = curva.find((c) => c.volume === 12)
  assert.equal(cheio.utilizacaoCapacidadePct, 100)
})

test('cadeia: o dinheiro do elo E3 e' + ' a poupanca por skid', () => {
  const c = cadeia(p)
  assert.equal(c.resumo.custoMaoObraPorSkid, 1822.5)
  assert.equal(c.resumo.poupancaPorSkid, 598.5)
  assert.equal(c.elos.length, 6)
  for (const elo of c.elos) {
    assert.ok(elo.kpi && elo.kpi.length > 3, elo.id + ': sem KPI')
    assert.ok(elo.dinheiroNota && elo.dinheiroNota.length > 10, elo.id + ': sem nota sobre o dinheiro')
  }
})

test('monte carlo: a mesma semente da' + ' o mesmo resultado', () => {
  const a = JSON.stringify(cenarios(p))
  const b = JSON.stringify(cenarios(p))
  assert.equal(a, b)
})

test('sustentacao: manter o metodo custa e o modelo mostra-o', () => {
  const com = fluxoMensal(p, { cenario: 'base' })
  const sem = fluxoMensal(p, { cenario: 'base', aplicarSustentacao: false })
  assert.ok(com.vpl < sem.vpl, 'sem custo de sustentacao o VPL tem de ser maior')
  assert.ok(com.totalSustentacao < 0)
})
