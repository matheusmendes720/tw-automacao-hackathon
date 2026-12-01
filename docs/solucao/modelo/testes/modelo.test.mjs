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
  taxaMensal,
  cenarioCronometragem,
  escopos,
  fluxoEscopo,
  riscoRetorno,
  quebraEven,
  infraSimulacao,
  tensao,
  pontosOptimizacao,
  valorClienteAno,
  valorPorSkid,
  otimoBayesiano,
  mercadoCompleto,
  projecaoMercado,
  roadmapMercado,
  arquitetura,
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
  assert.ok(c.base.vpl < c.optimista.vpl)
})

test('fases: as tres fases somam o VPL do cenario', () => {
  const c = cenarios(p)
  for (const nome of ['conservador', 'base', 'optimista']) {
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

test('desconto: a taxa anual vira taxa mensal antes de applied ao fluxo', () => {
  /* A premissa e' anual (18% a.a.). Se o motor a aplicar como mensal, o
   * programa e' descontado a ~545% a.a. e o VPL desaparece. */
  const mensal = taxaMensal(0.18)
  assert.ok(Math.abs(mensal - 0.0138884) < 1e-6, '18% a.a. nao deu 1,3888% a.m.')
  assert.ok(Math.abs(Math.pow(1 + mensal, 12) - 1.18) < 1e-9, 'a volta a 18% a.a. falhou')
})

test('desconto: o VPL do caso base e' + ' o que a premissa anual manda', () => {
  const c = cenarios(p)
  const perto = (a, b) => Math.abs(a - b) < 0.01
  assert.ok(perto(c.base.vpl, 168315.17), 'VPL base: ' + c.base.vpl)
  assert.equal(c.base.paybackMeses, 2)
  assert.equal(c.base.paybackDescontado, 2.1)
  assert.ok(perto(c.conservador.vpl, 68119.15), 'VPL conservador: ' + c.conservador.vpl)
  assert.ok(perto(c.optimista.vpl, 295086.81), 'VPL optimista: ' + c.optimista.vpl)
})

test('cronometragem: com 8 h por skid o VPL cai mas o payback cabe no ano', () => {
  const c = cenarioCronometragem(p)
  assert.equal(c.horasPoupancaMontagem, 8)
  assert.equal(c.poupancaHorasPorSkid, 10)
  assert.equal(c.tectoSkids, 10)
  assert.ok(Math.abs(c.vpl - 128736.67) < 0.01, 'VPL da cronometragem: ' + c.vpl)
  assert.equal(c.paybackMeses, 2.4)
  const base = cenarios(p).base
  assert.ok(c.vpl < base.vpl, 'poupar menos tem de dar um VPL menor')
  assert.ok(c.paybackMeses <= 12, 'o payback continua a caber no ano')
})

test('escopos: os cinco escopos entram em uso em meses derivados do build', () => {
  const e = escopos(p)
  assert.equal(e.length, 5)
  assert.deepEqual(e.map((x) => x.id), ['E0', 'E1', 'E2', 'E3', 'E4'])
  /* E0 e' a fase zero (2 meses) e sobe no mes 3; cada escopo seguinte soma os
   * meses de build da equipa (84 h por mes). */
  assert.deepEqual(e.map((x) => x.live), [3, 5, 7, 8, 9])
  assert.deepEqual(e.map((x) => x.buildMeses), [0, 2, 2, 1, 1])
  assert.equal(e[1].horasBuild, 120)
  assert.equal(e[3].horasBuild, 80)
  for (const x of e) {
    assert.ok(x.nome.length > 10, x.id + ': escopo sem nome')
    assert.ok(x.ataca.length > 3, x.id + ': escopo sem modos de falha')
  }
})

test('fluxo por escopo: o VPL sobe ate E2 e desce em E3 e E4', () => {
  const vpl = escopos(p).map((e) => fluxoEscopo(p, 'realista', e.id).vpl)
  assert.ok(vpl[0] < vpl[1] && vpl[1] < vpl[2], 'E0->E2 tem de subir')
  assert.ok(vpl[3] < vpl[2] && vpl[4] < vpl[3], 'E3 e E4 consomem caixa: tem de descer')
  /* A fase zero e' um custo que o estudo anterior nao tinha: E0 vale menos do
   * que o caso base sem instrumentar. */
  const base = cenarios(p).base.vpl
  assert.ok(vpl[0] < base, 'a fase zero tem de custar')
})

test('risco x retorno: E0 nao tem risco de nao-adopcao e a ordem nao muda', () => {
  const rr = riscoRetorno(p)
  const e0 = rr.porEscopo.E0.find((l) => l.cenario === 'realista')
  assert.equal(e0.riscoNaoAdoacao, 0)
  assert.equal(e0.vplEsperado, e0.vplIncremental)
  for (const p2 of rr.perfis) {
    const e = p2.escopos
    assert.ok(e.E0 > e.E1 && e.E1 > e.E2, p2.perfil + ': E0 > E1 > E2')
    assert.ok(e.E2 > e.E3 && e.E3 > e.E4, p2.perfil + ': E2 > E3 > E4')
    assert.ok(e.E4 < 0, p2.perfil + ': E4 tem de ser negativo em valor esperado')
  }
})

test('limiar de equilibrio: so os escopos com capacidade tem preco', () => {
  const q = quebraEven(p)
  const comPreco = q.filter((x) => x.precoEquilibrio !== null).map((x) => x.escopo)
  assert.deepEqual(comPreco, ['E0', 'E1', 'E3'])
  const e0 = q.find((x) => x.escopo === 'E0')
  assert.ok(Math.abs(e0.precoEquilibrio - 91.19) < 0.01, 'preco de E0: ' + e0.precoEquilibrio)
})

test('infraestrutura: tres tamanhos, com o gatilho operacional escrito', () => {
  const i = infraSimulacao(p)
  assert.deepEqual(i.map((x) => x.id), ['I1', 'I2', 'I3'])
  assert.equal(i[0].vpsMensal, 139)
  assert.equal(i[0].custoAno, 1668)
  assert.equal(i[1].vpsMensal, 499)
  assert.equal(i[2].custo60Meses, 59880)
  for (const x of i) assert.ok(x.gatilho.length > 10, x.id + ': sem gatilho')
})

test('tensao e optimizacao: dez pontos observaveis e seis pontos de accao', () => {
  const t = tensao(p)
  assert.equal(t.length, 10)
  for (const x of t) {
    assert.ok(x.observavel.length > 10, x.id + ': sem observavel')
    assert.ok(x.kpi.length > 5, x.id + ': sem KPI')
    assert.ok(['semanal', 'mensal'].includes(x.cadencia), x.id + ': cadencia invalida')
    assert.ok(x.dono.length > 2, x.id + ': sem dono')
    assert.ok(['E0', 'E1', 'E2', 'E3', 'E4'].includes(x.escopo), x.id + ': escopo invalido')
  }
  const o = pontosOptimizacao()
  assert.equal(o.length, 6)
  for (const x of o) {
    assert.ok(x.kpi.length > 5, x.id + ': sem KPI')
    assert.ok(x.esforco.length > 2, x.id + ': sem esforco')
  }
})

test('sustentacao: manter o metodo custa e o modelo mostra-o', () => {
  const com = fluxoMensal(p, { cenario: 'base' })
  const sem = fluxoMensal(p, { cenario: 'base', aplicarSustentacao: false })
  assert.ok(com.vpl < sem.vpl, 'sem custo de sustentacao o VPL tem de ser maior')
  assert.ok(com.totalSustentacao < 0)
})

test('mercado: o TAM vem do universo do IBGE e do valor por cliente', () => {
  const m = mercadoCompleto(p)
  assert.equal(m.universo.unidadesLocais, 213300)
  assert.equal(m.universo.empresas, 358400)
  assert.equal(m.tam.clientes, 213300)
  assert.equal(m.sam.clientes, 42660)
  assert.ok(m.sam.valorPorAno < m.tam.valorPorAno, 'o SAM tem de ser menor que o TAM')
  assert.equal(m.curvaFatia.length, 3)
  assert.equal(m.topDown.length, 3)
  for (const t of m.topDown) assert.ok(t.fonte.length > 10, t.id + ': sem fonte de mercado')
})

test('mercado: o valor por cliente vem do motor, nao de uma suposicao', () => {
  const va = valorClienteAno(p)
  assert.equal(va.realista, 63900.9)
  assert.ok(va.pessimista < va.realista && va.realista < va.optimista)
  /* e' o mesmo valor que o beneficio dos escopos, por cliente e por ano */
  const m = mercadoCompleto(p)
  assert.equal(m.valorPorClienteAno.realista, va.realista)
})

test('projeccao: cinco anos de plano com os clientes do dono', () => {
  const m = mercadoCompleto(p)
  const pr = projecaoMercado(p, m)
  assert.equal(pr.anos.length, 5)
  assert.equal(pr.clientesPrevistos, 20)
  assert.equal(pr.anos[4].clientesAtivos, 20)
  assert.ok(pr.receitaNoAno5 > pr.anos[0].receitaPorAno, 'a receita tem de crescer')
  assert.ok(pr.parteDoSamNoAno5 < 0.01, 'a escala do plano e' + ' pequena face ao SAM')
})

test('roadmap: cinco anos, cada um com escopo, medicao e portao', () => {
  const m = mercadoCompleto(p)
  const rm = roadmapMercado(p, m)
  assert.equal(rm.length, 5)
  for (const ano of rm) {
    assert.ok(ano.escopo.length >= 2, 'ano ' + ano.ano + ': sem escopo')
    assert.ok(ano.oQueMedir.length >= 2, 'ano ' + ano.ano + ': sem medicao')
    assert.ok(ano.portao.length > 15, 'ano ' + ano.ano + ': sem portao')
    assert.ok(ano.desbloqueia.length > 5, 'ano ' + ano.ano + ': sem desbloqueio')
  }
})

test('preco: o preco por skid entra no fluxo do cliente', () => {
  const sem = fluxoEscopo(p, 'realista', 'E1')
  const com = fluxoEscopo(p, 'realista', 'E1', { precoSkid: 20 })
  assert.ok(com.vpl < sem.vpl, 'o preco tem de custar ao cliente')
  assert.ok(com.paybackMeses > sem.paybackMeses, 'o preco tem de atrasar o payback')
  /* e sem preco, o fluxo tem de ser o mesmo de sempre */
  assert.equal(fluxoEscopo(p, 'realista', 'E1').vpl, sem.vpl)
})

test('optimo bayesiano: a curva do preco tem um pico interior', () => {
  const b = otimoBayesiano(p)
  assert.equal(b.candidatos, 105)
  assert.equal(b.curvaPreco.length, 7)
  const max = Math.max(...b.curvaPreco.map((c) => c.valorEsperado))
  assert.ok(b.curvaPreco.some((c) => c.valorEsperado === max), 'o maximo tem de estar na curva')
  const i = b.curvaPreco.findIndex((c) => c.preco === b.optimo.preco)
  assert.ok(i > 0 && i < b.curvaPreco.length - 1, 'o optimo esta no extremo da grelha: a curva nao fechou')
  assert.ok(b.trilha.length === b.iteracoesAquisicao, 'a trilha da aquisicao tem de estar registada')
})

test('optimo bayesiano: a mesma semente da o mesmo resultado', () => {
  const a = JSON.stringify(otimoBayesiano(p))
  const b = JSON.stringify(otimoBayesiano(p))
  assert.equal(a, b)
})

test('optimo bayesiano: o preco decide, o escopo ainda nao', () => {
  const b = otimoBayesiano(p)
  assert.ok(b.destaque.amplitudePreco > b.destaque.amplitudeEscopo, 'o eixo do preco tem de separar mais')
  assert.ok(b.destaque.amplitudeTop3Escopo < b.destaque.amplitudePreco, 'os tres melhores escopos nao podem decidir')
  assert.ok(b.destaque.separacaoTop5Pct < 0.05, 'o top-5 esta dentro do ruido')
})

test('arquitectura: tres cenarios, do offline ao multi-unidade', () => {
  const a = arquitetura(p)
  assert.equal(a.cenarios.length, 3)
  assert.deepEqual(a.cenarios.map((c) => c.id), ['A1', 'A2', 'A3'])
  for (const c of a.cenarios) {
    assert.ok(c.vpl > 0, c.id + ': sem retorno')
    assert.ok(c.stack.length >= 3, c.id + ': stack curta')
    assert.ok(c.decisao.length > 10, c.id + ': sem decisao')
    assert.ok(c.compra.length > 10, c.id + ': sem o que compra')
  }
})

test('arquitectura: A2 e' + ' o passo com retorno; A3 nao se paga em caixa', () => {
  const inc = arquitetura(p).incremental
  assert.ok(inc[0].vplIncremental > 0, 'A1->A2 tem de ser positivo')
  assert.ok(inc[0].roiIncremental > 1, 'A1->A2 tem de render mais do que o investido')
  assert.ok(inc[1].vplIncremental < 0, 'A2->A3 e' + ' negativo em caixa')
  assert.equal(inc[1].roiIncremental, null, 'o retorno de um passo negativo nao e' + ' um numero')
  assert.ok(inc[1].capacidadeIncremental > 0, 'A3 liberta capacidade, mesmo sem caixa')
})

test('arquitectura: A1 reconcilia com o E0 do estudo de sistema', () => {
  const a = arquitetura(p)
  const e0 = fluxoEscopo(p, 'realista', 'E0')
  const a1 = a.cenarios[0]
  const df = Math.pow(1 + taxaMensal(p.hurdle_base.valor), -1)
  assert.ok(Math.abs((e0.vpl - a1.vpl) - a1.extraCusto * df) < 2, 'a reconciliacao da A1 falhou')
})
