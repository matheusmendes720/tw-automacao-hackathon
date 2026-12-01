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
  mercado: 'docs/solucao/mercado-e-crescimento.md',
  design: 'docs/solucao/design-system-study.md',
}

const FORMATOS = {
  moeda: (n) => br(Math.abs(n), 2),
  moeda0: (n) => br(Math.abs(n), 0),
  num1: (n) => br(Math.abs(n), 1),
  num2: (n) => br(Math.abs(n), 2),
  num3: (n) => br(Math.abs(n), 3),
  int: (n) => br(Math.abs(n), 0),
  pct1: (n) => br(Math.abs(n) * 100, 1),
  pct0: (n) => br(Math.abs(n) * 100, 0),
  pct2: (n) => br(Math.abs(n) * 100, 2),
  pct4: (n) => br(Math.abs(n) * 100, 4),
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


/**
 * Os numeros do estudo de mercado e crescimento (TAM, SAM, SOM, projecao de
 * cinco anos e o optimo bayesiano). Mesma regra: se o modelo mudar e o
 * documento nao mudar com ele, o portao falha.
 */
export function listaExigidosMercado(r) {
  const ex = []
  const m = r.mercado
  const p = r.projecaoMercado
  const po = r.projecaoMercadoOtimo
  const b = r.otimoBayesiano
  const d = b.destaque

  ex.push(exigido('universo de unidades locais', m.universo.unidadesLocais, 'int', '', 'mercado'))
  ex.push(exigido('universo de empresas', m.universo.empresas, 'int', '', 'mercado'))
  ex.push(exigido('valor por cliente pessimista', m.valorPorClienteAno.pessimista, 'moeda', '', 'mercado'))
  ex.push(exigido('valor por cliente realista', m.valorPorClienteAno.realista, 'moeda', '', 'mercado'))
  ex.push(exigido('valor por cliente optimista', m.valorPorClienteAno.optimista, 'moeda', '', 'mercado'))
  ex.push(exigido('TAM em clientes', m.tam.clientes, 'int', '', 'mercado'))
  ex.push(exigido('TAM em valor', m.tam.valorPorAno, 'moeda0', '', 'mercado'))
  ex.push(exigido('SAM em clientes', m.sam.clientes, 'int', '', 'mercado'))
  ex.push(exigido('SAM em valor', m.sam.valorPorAno, 'moeda0', '', 'mercado'))

  for (const c of m.curvaFatia) {
    ex.push(exigido('curva do segmento em clientes', c.clientes, 'int', '', 'mercado'))
    ex.push(exigido('curva do segmento em valor', c.valorPorAno, 'moeda0', '', 'mercado'))
  }
  for (const t of m.topDown) {
    ex.push(exigido('mercado ' + t.id + ' em dolares', t.usdMilhoes, 'moeda', '', 'mercado'))
    ex.push(exigido('mercado ' + t.id + ' em reais', t.brlMilhoes, 'moeda', '', 'mercado'))
    ex.push(exigido('CAGR de ' + t.id, t.cagr, 'pct1', '%', 'mercado'))
  }
  ex.push(exigido('industrias com uma tecnologia digital', m.penetracaoDigital.peloMenosUma, 'pct0', '%', 'mercado'))
  ex.push(exigido('industrias com dez tecnologias', m.penetracaoDigital.dezOuMais, 'pct0', '%', 'mercado'))
  ex.push(exigido('melhoria media dos farois', m.referenciaOperacional.melhoriaLighthouse, 'pct0', '%', 'mercado'))

  ex.push(exigido('clientes previstos no plano', p.clientesPrevistos, 'int', ' clientes', 'mercado'))
  ex.push(exigido('valor criado no ano 5', p.valorCriadoNoAno5, 'moeda0', '', 'mercado'))
  ex.push(exigido('receita no ano 5 com a captura do dono', p.receitaNoAno5, 'moeda', '', 'mercado'))
  ex.push(exigido('valor presente da receita em cinco anos', p.pvReceitaCincoAnos, 'moeda', '', 'mercado'))
  ex.push(exigido('parte do SAM no ano 5', p.parteDoSamNoAno5, 'pct4', '%', 'mercado'))
  ex.push(exigido('receita no ano 5 com a captura do optimo', po.receitaNoAno5, 'moeda', '', 'mercado'))
  ex.push(exigido('valor presente da receita com a captura do optimo', po.pvReceitaCincoAnos, 'moeda', '', 'mercado'))

  ex.push(exigido('candidatos da procura', b.candidatos, 'int', ' candidatos', 'mercado'))
  ex.push(exigido('simulacoes por candidato', b.simulacoesPorCandidato, 'int', ' simulacoes', 'mercado'))
  ex.push(exigido('passos da aquisicao', b.iteracoesAquisicao, 'int', ' passos', 'mercado'))
  ex.push(exigido('preco do optimo por skid', b.optimo.precoSkid, 'moeda', '', 'mercado'))
  ex.push(exigido('valor esperado do optimo', b.optimo.valorEsperado, 'moeda', '', 'mercado'))
  ex.push(exigido('probabilidade de sobrevivencia do optimo', b.optimo.pSobrevivencia, 'pct2', '%', 'mercado'))
  ex.push(exigido('payback do cliente no optimo', b.optimo.paybackMedio, 'num1', ' meses', 'mercado'))
  ex.push(exigido('VPL medio do cliente no optimo', b.optimo.vplMedio, 'moeda', '', 'mercado'))

  for (const c of b.curvaPreco) {
    ex.push(exigido('preco ' + c.preco + ' por skid', c.precoSkid, 'moeda', '', 'mercado'))
    ex.push(exigido('valor esperado no preco ' + c.preco, c.valorEsperado, 'moeda', '', 'mercado'))
    ex.push(exigido('probabilidade de sobrevivencia no preco ' + c.preco, c.pSobrevivencia, 'pct2', '%', 'mercado'))
  }
  for (const x of d.porEscopo) {
    ex.push(exigido('valor esperado do escopo ' + x.escopo, x.valorEsperado, 'moeda', '', 'mercado'))
    ex.push(exigido('probabilidade de sobrevivencia do escopo ' + x.escopo, x.pSobrevivencia, 'pct2', '%', 'mercado'))
  }
  ex.push(exigido('amplitude do eixo preco', d.amplitudePreco, 'moeda', '', 'mercado'))
  ex.push(exigido('amplitude do eixo escopo', d.amplitudeEscopo, 'moeda', '', 'mercado'))
  ex.push(exigido('amplitude do top-5', d.amplitudeTop5, 'moeda', '', 'mercado'))
  ex.push(exigido('separacao do top-5', d.separacaoTop5Pct, 'pct2', '%', 'mercado'))
  ex.push(exigido('amplitude dos tres melhores escopos', d.amplitudeTop3Escopo, 'moeda', '', 'mercado'))

  for (const ano of r.roadmapMercado) {
    ex.push(exigido('portao do ano ' + ano.ano, ano.portao, 'texto', '', 'mercado'))
    ex.push(exigido('objetivo do ano ' + ano.ano, ano.objetivo, 'texto', '', 'mercado'))
  }
  return ex
}


/**
 * Os numeros do estudo do design system: o orcamento de cada arquitectura e o
 * que cada uma devolve. Mesma regra — se o modelo mudar, o documento tem de
 * mudar com ele.
 */
export function listaExigidosDesign(r) {
  const ex = []
  const a = r.arquitetura
  for (const c of a.cenarios) {
    ex.push(exigido('horas de arquitectura de ' + c.id, c.extraHoras, 'int', ' horas', 'design'))
    ex.push(exigido('custo de arquitectura de ' + c.id, c.extraCusto, 'moeda0', '', 'design'))
    ex.push(exigido('infraestrutura de ' + c.id, c.infraMensal, 'moeda0', '', 'design'))
    ex.push(exigido('VPL de ' + c.id, c.vpl, 'moeda', '', 'design'))
    ex.push(exigido('payback de ' + c.id, c.paybackMeses, 'num1', ' meses', 'design'))
    ex.push(exigido('payback descontado de ' + c.id, c.paybackDescontado, 'num1', '', 'design'))
    ex.push(exigido('custo descontado de ' + c.id, c.custoDescontado, 'moeda', '', 'design'))
    ex.push(exigido('capacidade liberada por ' + c.id, c.capacidadeDescontada, 'num2', ' skids', 'design'))
    ex.push(exigido('decisao habilitada por ' + c.id, c.decisao, 'texto', '', 'design'))
  }
  ex.push(exigido('infraestrutura de A3 em 60 meses', a.cenarios[2].infra60Meses, 'moeda0', '', 'design'))
  for (const i of a.incremental) {
    ex.push(exigido('VPL incremental de ' + i.de + ' para ' + i.para, i.vplIncremental, 'moeda', '', 'design'))
    ex.push(exigido('custo incremental de ' + i.de + ' para ' + i.para, i.custoIncremental, 'moeda', '', 'design'))
    ex.push(exigido('capacidade incremental de ' + i.de + ' para ' + i.para, i.capacidadeIncremental, 'num2', ' skids', 'design'))
  }
  ex.push(exigido('retorno por real de A1 para A2', a.incremental[0].roiIncremental, 'num3', '', 'design'))
  ex.push(exigido('VPL do escopo E0 no estudo de sistema', r.fluxosEscopo.E0.realista.vpl, 'moeda', '', 'design'))
  const e3 = r.quebraEven.find((x) => x.escopo === 'E3')
  ex.push(exigido('preco de equilibrio de E3', e3.precoEquilibrio, 'moeda', '', 'design'))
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
  for (const e of listaExigidos(r).concat(listaExigidosSistema(r), listaExigidosMercado(r), listaExigidosDesign(r))) {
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
  const total = listaExigidos(r).length + listaExigidosSistema(r).length + listaExigidosMercado(r).length + listaExigidosDesign(r).length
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
