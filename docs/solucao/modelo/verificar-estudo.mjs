#!/usr/bin/env node
/** verificar-estudo.mjs — o portão que liga o estudo ao modelo.
 *
 * O estudo de viabilidade cita números. Este script garante que esses números são
 * os que o modelo produz: se as premissas mudarem e o estudo não mudar com eles,
 * o CI falha. É o inverso do "número de memória" — a regra é que nenhum número
 * escrito à mão sobrevive a uma mudança no modelo.
 *
 * Uso:
 *   node docs/solucao/modelo/verificar-estudo.mjs
 *
 * Sai com 0 quando todos os números exigidos estão nos documentos, e com 1 caso
 * contrário, nomeando o que falta.
 */

import { readFileSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
/* O formatador vem do motor: o mesmo que produz os numeros escritos nos
 * documentos. Nao usar toLocaleString — o ICU do runner pode nao trazer a
 * separacao de milhar em pt-BR e o portao passaria a correr em outra lingua. */
import { br } from './calcular.mjs'

const aqui = dirname(fileURLToPath(import.meta.url))

const FICHEIROS = {
  estudo: 'docs/solucao/viabilidade-economica.md',
  blueprint: 'docs/solucao/blueprint-cadeia.md',
  canvas: 'docs/solucao/lean-canvas-pauta.md',
  sistema: 'docs/solucao/viabilidade-sistema.md',
  observabilidade: 'docs/solucao/observabilidade.md',
}

const FORMATOS = {
  moeda: (n) => br(Math.abs(n), 2),
  moeda0: (n) => br(Math.abs(n), 0),
  num1: (n) => br(Math.abs(n), 1),
  num2: (n) => br(Math.abs(n), 2),
  int: (n) => br(Math.abs(n), 0),
  pct1: (n) => br(Math.abs(n) * 100, 1),
  texto: (s) => s,
}

/* A sensibilidade e' ordenada por amplitude, e a ordem muda quando as premissas
 * mudam. Um portao que cite a linha por indice passa a verificar a linha
 * errada em silencio — por isso, a linha e' procurada pelo nome da premissa. */
function linhaSensibilidade(sen, nome) {
  const l = sen.find((x) => x.premissa.startsWith(nome))
  if (!l) throw new Error('sensibilidade sem a linha "' + nome + '"')
  return l
}

/* Cada entrada diz o número que tem de estar no documento e o contexto literal
 * que o acompanha, para que "280.000" não passe por estar noutro sítio. */
function exigido(rotulo, valor, fmt, ctx, doc) {
  return { rotulo, texto: FORMATOS[fmt](valor) + (ctx || ''), doc }
}


/* ------------------------------------------- o estudo do sistema e o plano */

/**
 * Os numeros do estudo do sistema (escopos, fase zero, risco x retorno,
 * limiares de equilibrio e infraestrutura) e do plano de observabilidade
 * (pontos de tensao e pontos de optimizacao). Vemem do mesmo motor, portanto
 * a mesma regra se aplica: se o modelo mudar e o documento nao mudar com ele,
 * o portao falha.
 */
export function listaExigidosSistema(r) {
  const ex = []
  const esc = r.escopos
  const fz = r.faseZero
  const fe = r.fluxosEscopo
  const rr = r.riscoRetorno
  const qe = r.quebraEven
  const infra = r.infraSimulacao
  const cen = ['pessimista', 'realista', 'optimista']

  ex.push(exigido('horas da fase zero', fz.horas, 'int', ' h', 'sistema'))
  ex.push(exigido('meses da fase zero', fz.meses, 'int', ' meses', 'sistema'))
  ex.push(exigido('custo da fase zero', fz.custo, 'moeda0', '', 'sistema'))
  ex.push(exigido('custo mensal da fase zero', fz.custoMensal, 'moeda0', '', 'sistema'))

  for (const e of esc) {
    const f = fe[e.id].realista
    ex.push(exigido('VPL realista de ' + e.id, f.vpl, 'moeda', '', 'sistema'))
    ex.push(exigido('payback realista de ' + e.id, f.paybackMeses, 'num1', ' meses', 'sistema'))
    for (const c of cen) {
      ex.push(exigido('VPL ' + c + ' de ' + e.id, fe[e.id][c].vpl, 'moeda', '', 'sistema'))
    }
    ex.push(exigido('horas de build de ' + e.id, e.horasBuild, 'int', ' h', 'sistema'))
    ex.push(exigido('mes em que ' + e.id + ' entra em uso', e.live, 'int', '', 'sistema'))
  }

  for (const p of rr.perfis) {
    for (const e of esc) {
      ex.push(exigido('valor esperado de ' + e.id + ' no perfil ' + p.perfil, p.escopos[e.id], 'moeda', '', 'sistema'))
    }
  }

  for (const q of qe) {
    if (q.precoEquilibrio !== null) {
      ex.push(exigido('preco de equilibrio de ' + q.escopo, q.precoEquilibrio, 'moeda', '', 'sistema'))
      ex.push(exigido('capacidade liberada de ' + q.escopo, q.capacidadeDescontada, 'num2', ' skids', 'sistema'))
    }
    ex.push(exigido('custo descontado de ' + q.escopo, q.custoDescontado, 'moeda', '', 'sistema'))
  }

  for (const i of infra) {
    ex.push(exigido('preco mensal de ' + i.id, i.vpsMensal, 'moeda', '', 'sistema'))
    ex.push(exigido('custo anual de ' + i.id, i.custoAno, 'moeda0', '', 'sistema'))
    ex.push(exigido('custo em 60 meses de ' + i.id, i.custo60Meses, 'moeda0', '', 'sistema'))
    ex.push(exigido('custo descontado de ' + i.id, i.custoDescontado60Meses, 'moeda', '', 'sistema'))
    ex.push(exigido('horas-equipa por ano de ' + i.id, i.horasEquipaPorAno, 'num2', ' h/ano', 'sistema'))
  }

  for (const t of r.tensao) {
    ex.push(exigido('KPI de ' + t.id, t.kpi, 'texto', '', 'observabilidade'))
    ex.push(exigido('limiar de ' + t.id, t.limiar, 'texto', '', 'observabilidade'))
    ex.push(exigido('cadencia de ' + t.id, t.cadencia, 'texto', '', 'observabilidade'))
  }
  for (const o of r.pontosOptimizacao) {
    ex.push(exigido('KPI de ' + o.id, o.kpi, 'texto', '', 'observabilidade'))
    ex.push(exigido('esforco de ' + o.id, o.esforco, 'texto', '', 'observabilidade'))
  }
  return ex
}

export function listaExigidos(r) {
  const c = r.cenarios
  const rec = r.reconciliacao
  const cap = r.capacidade
  const cur = r.curvaVolume
  const sen = r.sensibilidade
  const mc = r.monteCarlo
  const cr = r.cronometragem
  const po = r.portoes
  const ca = r.cadeia.resumo
  const f = c.base.fases

  return [
    exigido('VPL do caso base', c.base.vpl, 'moeda', '', 'estudo'),
    exigido('VPL do caso conservador', c.conservador.vpl, 'moeda', '', 'estudo'),
    exigido('VPL do caso optimista', c.optimista.vpl, 'moeda', '', 'estudo'),
    exigido('VPL do caso base sem Bloco B', c.base.semBlocoB.vpl, 'moeda', '', 'estudo'),
    exigido('VPL do caso conservador sem Bloco B', c.conservador.semBlocoB.vpl, 'moeda', '', 'estudo'),
    exigido('VPL do caso optimista sem Bloco B', c.optimista.semBlocoB.vpl, 'moeda', '', 'estudo'),
    exigido('payback do caso base', c.base.paybackMeses, 'num1', ' meses', 'estudo'),
    exigido('payback do caso conservador', c.conservador.paybackMeses, 'num1', ' meses', 'estudo'),
    exigido('payback do caso optimista', c.optimista.paybackMeses, 'num1', ' meses', 'estudo'),
    exigido('payback descontado do caso base', c.base.paybackDescontado, 'num1', ' meses', 'estudo'),
    exigido('payback sem Bloco B do caso base', c.base.semBlocoB.paybackMeses, 'num1', ' meses', 'estudo'),
    exigido('acumulado em 60 meses do caso base', c.base.liquidoNoMes60, 'moeda', '', 'estudo'),
    exigido('acumulado em 60 meses do caso conservador', c.conservador.liquidoNoMes60, 'moeda', '', 'estudo'),
    exigido('acumulado em 60 meses do caso optimista', c.optimista.liquidoNoMes60, 'moeda', '', 'estudo'),
    exigido('Bloco A em regime', rec.blocoAEmRegime, 'moeda0', ' por m', 'estudo'),
    exigido('poupanca de horas por skid', rec.poupancaHorasPorSkid, 'num1', ' h', 'estudo'),
    exigido('VPL do tecto do business case', rec.businessCase.vpl, 'moeda', '', 'estudo'),
    exigido('payback do tecto do business case', rec.businessCase.paybackMeses, 'num1', ' meses', 'estudo'),
    exigido('payback do pacote minimo', rec.paybacksDoPacote.min.paybackMeses, 'num1', ' meses', 'estudo'),
    exigido('payback do pacote central', rec.paybacksDoPacote.base.paybackMeses, 'num1', ' mês', 'estudo'),
    exigido('payback do pacote maximo', rec.paybacksDoPacote.max.paybackMeses, 'num1', ' meses', 'estudo'),
    exigido('capacidade em horas por mes', cap.horasMes, 'num1', ' h', 'estudo'),
    exigido('tecto de skids no alvo', cap.skidsMaxMesAlvo, 'int', ' skids', 'estudo'),
    exigido('ganho de tecto', cap.ganhoPct, 'int', '%', 'estudo'),
    exigido('VPL da fase curta', f.curto.vpl, 'moeda', '', 'estudo'),
    exigido('VPL da fase media', f.medio.vpl, 'moeda', '', 'estudo'),
    exigido('VPL da fase longa', f.longo.vpl, 'moeda', '', 'estudo'),
    exigido('acumulado no fim do periodo curto', f.curto.acumulado, 'moeda', '', 'estudo'),
    exigido('acumulado no fim do periodo medio', f.medio.acumulado, 'moeda', '', 'estudo'),
    exigido('beneficio bruto da fase curta', f.curto.beneficio, 'moeda', '', 'estudo'),
    exigido('custo da fase curta', f.curto.custo, 'moeda', '', 'estudo'),
    exigido('beneficio do mes 1', c.base.beneficioMes1, 'moeda', '', 'estudo'),
    exigido('VPL sem demanda', cur[0].vpl, 'moeda', '', 'estudo'),
    exigido('VPL com 2 skids por mes', cur[1].vpl, 'moeda', '', 'estudo'),
    exigido('VPL com 4 skids por mes', cur[2].vpl, 'moeda', '', 'estudo'),
    exigido('VPL com 8 skids por mes', cur[4].vpl, 'moeda', '', 'estudo'),
    exigido('VPL com 12 skids por mes', cur[5].vpl, 'moeda', '', 'estudo'),
    exigido('amplitude do volume', linhaSensibilidade(sen, 'Volume').amplitude, 'moeda', '', 'estudo'),
    exigido('amplitude da taxa de desconto', linhaSensibilidade(sen, 'Taxa de desconto').amplitude, 'moeda', '', 'estudo'),
    exigido('amplitude do valor-hora', linhaSensibilidade(sen, 'Valor-hora').amplitude, 'moeda', '', 'estudo'),
    exigido('amplitude do investimento inicial', linhaSensibilidade(sen, 'Investimento inicial').amplitude, 'moeda', '', 'estudo'),
    exigido('amplitude da fatia de retrabalho', linhaSensibilidade(sen, 'Fatia de retrabalho').amplitude, 'moeda', '', 'estudo'),
    exigido('amplitude do retrabalho', linhaSensibilidade(sen, 'Retrabalho (%').amplitude, 'moeda', '', 'estudo'),
    exigido('VPL minimo na taxa de desconto', linhaSensibilidade(sen, 'Taxa de desconto').vplMin, 'moeda', '', 'estudo'),
    exigido('VPL maximo na taxa de desconto', linhaSensibilidade(sen, 'Taxa de desconto').vplMax, 'moeda', '', 'estudo'),
    exigido('VPL minimo no valor-hora', linhaSensibilidade(sen, 'Valor-hora').vplMin, 'moeda', '', 'estudo'),
    exigido('VPL maximo no valor-hora', linhaSensibilidade(sen, 'Valor-hora').vplMax, 'moeda', '', 'estudo'),
    exigido('VPL do percentil 5', mc.vplP5, 'moeda', '', 'estudo'),
    exigido('VPL mediano do Monte Carlo', mc.vplMediana, 'moeda', '', 'estudo'),
    exigido('VPL do percentil 95', mc.vplP95, 'moeda', '', 'estudo'),
    exigido('payback mediano do Monte Carlo', mc.paybackMedianoMeses, 'num1', ' meses', 'estudo'),
    exigido('TIR mensal do caso base', c.base.tirMensal, 'pct1', '% ao mês', 'estudo'),
    exigido('multiplicador anual do capital', Math.pow(1 + c.base.tirMensal, 12), 'num2', ' num ano', 'estudo'),
    exigido('VPL com a cronometragem em 8 h por skid', cr.vpl, 'moeda', '', 'estudo'),
    exigido('payback com a cronometragem em 8 h por skid', cr.paybackMeses, 'num1', ' meses', 'estudo'),
    exigido('poupanca por skid com a cronometragem em 8 h', cr.poupancaHorasPorSkid, 'num1', ' h', 'estudo'),
    exigido('tecto de skids com a cronometragem em 8 h', cr.tectoSkids, 'int', ' skids', 'estudo'),
    exigido('preco da celula robotizada', po.candidatos[0].precoBrl, 'moeda0', '', 'estudo'),
    exigido('preco do robo de 6 eixos', po.candidatos[1].precoBrl, 'moeda0', '', 'estudo'),
    exigido('preco do ERP no primeiro ano', po.candidatos[2].precoBrl, 'moeda0', '', 'estudo'),
    exigido('preco anual do servidor', po.candidatos[3].precoBrl, 'moeda0', '', 'estudo'),
    exigido('preco anual da assinatura de ERP', po.candidatos[4].precoBrl, 'moeda0', '', 'estudo'),
    exigido('volume exigido pela celula robotizada', po.candidatos[0].volumeExigido, 'int', ' skids', 'estudo'),
    exigido('volume exigido pelo robo de 6 eixos', po.candidatos[1].volumeExigido, 'int', ' skids', 'estudo'),
    exigido('custo de mao de obra por skid', ca.custoMaoObraPorSkid, 'moeda', '', 'blueprint'),
    exigido('poupanca por skid', ca.poupancaPorSkid, 'moeda', '', 'blueprint'),
    exigido('custo de nao conformidade por skid', ca.copqPorSkid, 'moeda', '', 'blueprint'),
    exigido('fatia recuperavel por skid', ca.copqRecuperavelPorSkid, 'moeda', '', 'blueprint'),
    exigido('custo mensal de sustentacao', ca.custoMensalSustentacao, 'moeda0', ' por mês', 'blueprint'),
  ]
}

export function verificar(raiz, r) {
  const textos = {}
  for (const [chave, caminho] of Object.entries(FICHEIROS)) {
    const p = join(raiz, caminho)
    /* A enfase markdown nao muda o numero: "R$ **180** por mes" e "R$ 180 por mes"
     * sao o mesmo numero. Por isso a comparacao corre sobre o texto sem marcas. */
    textos[chave] = existsSync(p) ? readFileSync(p, 'utf8').replace(/[*\x60]/g, '') : null
  }
  const problemas = []
  for (const e of listaExigidos(r).concat(listaExigidosSistema(r))) {
    if (textos[e.doc] === null) {
      problemas.push(`${e.rotulo}: o ficheiro ${FICHEIROS[e.doc]} não existe`)
      continue
    }
    if (!textos[e.doc].includes(e.texto)) {
      problemas.push(`${e.rotulo}: o documento não contém "${e.texto}"`)
    }
  }
  return problemas
}

function principal() {
  const raiz = resolve(aqui, '..', '..', '..')
  const resultados = join(aqui, 'resultados.json')
  if (!existsSync(resultados)) {
    console.error('FALHA: falta resultados.json — correr o modelo')
    process.exit(1)
  }
  const r = JSON.parse(readFileSync(resultados, 'utf8'))
  const problemas = verificar(raiz, r)
  const total = listaExigidos(r).length + listaExigidosSistema(r).length
  if (problemas.length) {
    console.error(`ESTUDO: FALHA — ${problemas.length} de ${total} número(s) não batem com o modelo:`)
    for (const p of problemas) console.error('  · ' + p)
    console.error('\nO estudo cita números que o modelo não produz. Ou o modelo mudou e o')
    console.error('estudo não, ou o número escrito está errado.')
    process.exit(1)
  }
  console.log(`ESTUDO: OK — ${total} número(s) do estudo batem com o modelo.`)
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  principal()
}
