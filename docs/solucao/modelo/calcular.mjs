/* Modelo de viabilidade economica da PAUTA — motor de calculo.
 *
 * As premissas vivem em premissas.csv (fonte). Este ficheiro e' so o motor:
 * le a fonte, corre o modelo e escreve resultados.json. Sem rede, sem dependencia,
 * sem aleatoriedade nao-semeada (o Monte Carlo usa um PRNG proprio com semente fixa).
 *
 * Uso:
 *   node docs/solucao/modelo/calcular.mjs            # escreve resultados.json
 *   node docs/solucao/modelo/calcular.mjs --check    # nao escreve; sai != 0 se divergir
 *
 * O que o modelo NAO e': uma promessa. E' a aritmetica de um conjunto de premissas
 * declaradas, com os selos em premissas.csv. Onde a premissa e' estimativa, o numero
 * herda essa fragilidade — e o ficheiro diz qual e'.
 *
 * O que o modelo e': a reconciliacao do business case existente (Bloco A e payback),
 * o tecto de capacidade (as mesmas 285,6 h/mes), o custo de sustentacao do programa,
 * as tres fases do horizonte, a curva de volume, os portoes de investimento futuro
 * e o dinheiro em cada elo da cadeia de valor.
 */

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/* Os primitivos (arredondar, formatar, taxa, PRNG) vivem em nucleo.mjs para
 * que o motor e o modulo de mercado produzam exactamente o mesmo numero —
 * arredondar a um lado e a outro e' como um documento acaba com um numero que
 * o portao nao reconhece. */
import {
  arred as arredNucleo,
  br as brNucleo,
  taxaMensal as taxaMensalNucleo,
  prng as prngNucleo,
  triangular as triangularNucleo,
} from './nucleo.mjs'
import { mercado, projecaoMercado, roadmapMercado } from './mercado.mjs'

/* A API publica do motor nao muda: arred, br, taxaMensal, prng e triangular
 * continuam exportadas daqui (as declaracoes locais delegam no nucleo). */

const aqui = dirname(fileURLToPath(import.meta.url))

/* ------------------------------------------------------------------ premissas */

export function lerPremissas(caminho) {
  const bruto = readFileSync(caminho, 'utf8')
  const linhas = bruto.split(/\r?\n/).filter((l) => l.trim() !== '' && !l.trim().startsWith('#'))
  const cabecalho = linhas[0].split(';').map((c) => c.trim())
  const p = {}
  for (const linha of linhas.slice(1)) {
    const campos = linha.split(';').map((c) => c.trim())
    const o = {}
    cabecalho.forEach((c, i) => { o[c] = campos[i] === undefined ? '' : campos[i] })
    p[o.chave] = {
      valor: Number(o.valor),
      unidade: o.unidade,
      selo: o.selo,
      fonte: o.fonte,
      nota: o.nota,
    }
  }
  return p
}

const v = (p, k) => p[k].valor
const selo = (p, k) => p[k].selo

/* ------------------------------------------------------------------ utilitarios */

export function arred(n, casas = 2) {
  return arredNucleo(n, casas)
}

/**
 * Numero no formato pt-BR: separador de milhares com ponto, decimal com virgula.
 * As strings que o modelo mostra a uma pessoa sao escritas em pt-BR — um numero
 * com ponto decimal num relatorio em portugues le-se como erro.
 */
export function br(n, casas = 2) {
  return brNucleo(n, casas)
}

/**
 * Converte uma taxa anual em taxa mensal equivalente (juro composto).
 *
 * As premissas de custo de capital sao declaradas em a.a. (hurdle_base,
 * hurdle_min, hurdle_max). O fluxo de caixa e' mensal, entao a taxa tem de ser
 * convertida antes de ser aplicada - usar a taxa anual como se fosse mensal
 * desconta o fluxo a uma taxa implicita de ~545% a.a. e destroi o VPL.
 */
export function taxaMensal(anual) {
  return taxaMensalNucleo(anual)
}

/** PRNG determinista (mulberry32): a semente fixa torna o Monte Carlo reproduzivel. */
export function prng(semente) {
  return prngNucleo(semente)
}

/** Amostra triangular: min, moda, max. Sorteio por transformacao inversa. */
export function triangular(rng, min, mod, max) {
  return triangularNucleo(rng, min, mod, max)
}

/** Fator de custo da mao de obra no mes m: piso salarial 2027 (projecao), depois IPCA. */
export function fatorSalario(p, mes) {
  const ano = Math.floor((mes - 1) / 12) + 1
  if (ano === 1) return 1
  const s1 = Math.pow(1 + v(p, 'custo_salario_2027'), 1)
  const s2 = Math.pow(1 + v(p, 'custo_salario_depois'), ano - 1)
  return s1 * s2
}

/** Rampa de adocao: fracao da producao sob metodo escrito, por mes. */
export function rampa(p, mes) {
  const r = ['ramp_m1', 'ramp_m2', 'ramp_m3', 'ramp_m4', 'ramp_m5']
  return v(p, r[Math.min(mes - 1, r.length - 1)])
}

/* -------------------------------------------------------------------- capacidade */

/**
 * O tecto de producao da operacao: as mesmas horas de sempre, com ou sem metodo escrito.
 * Com 2 montadores x 8 h x 0,85 de folga x 21 dias, a operacao tem 285,6 h/mes.
 * Ao tempo-padrao actual (34,5 h/skid) cabem 8 skids/mes; ao tempo-padrao alvo
 * (23,2 h/skid) cabem 12. O ganho e' de tecto, nao de custo: as mesmas pessoas.
 */
export function capacidade(p) {
  const horas =
    v(p, 'montadores') * v(p, 'horas_por_dia') * v(p, 'folga_setup') * v(p, 'dias_uteis_mes') +
    v(p, 'horas_capacidade_extra')
  const atual = Math.floor(horas / v(p, 'hh_skid_atual'))
  const alvo = Math.floor(horas / v(p, 'hh_skid_alvo'))
  return {
    horasMes: arred(horas),
    skidsMaxMesAtual: atual,
    skidsMaxMesAlvo: alvo,
    ganhoSkidsMes: alvo - atual,
    ganhoPct: atual === 0 ? null : arred((alvo / atual - 1) * 100, 1),
    horasPorSkidAtual: v(p, 'hh_skid_atual'),
    horasPorSkidAlvo: v(p, 'hh_skid_alvo'),
  }
}

/** Tecto mensal em skids, accounting for a rampa: as horas por skid caem com a adocao. */
export function tetoCapacidadeMes(p, mes) {
  const cap = capacidade(p)
  const r = rampa(p, mes)
  const hhTotal = v(p, 'hh_skid_atual') - (v(p, 'hh_skid_atual') - v(p, 'hh_skid_alvo')) * r
  return {
    mes,
    rampa: r,
    horasPorSkid: arred(hhTotal),
    horasMes: cap.horasMes,
    skids: Math.max(0, Math.floor(cap.horasMes / hhTotal)),
  }
}

/* --------------------------------------------------------------- blocos de valor */

/** Bloco A: poupanca de mao de obra por padronizacao, em R$ por mes. */
export function blocoA(p, mes, volume, valorHora) {
  const hhSkid = v(p, 'hh_skid_atual') - v(p, 'hh_skid_alvo')
  const hhQuadro = (v(p, 'hh_quadro_atual') - v(p, 'hh_quadro_alvo')) * v(p, 'quadros_por_skid')
  const hhTotal = hhSkid + hhQuadro
  return { hhPorSkid: hhTotal, horas: hhTotal * volume, valor: hhTotal * volume * valorHora }
}

/** Bloco B: recuperacao de retrabalho (piso adicional, nao contado no caso principal). */
export function blocoB(p, mes, volume, valorHora, pct, corte) {
  const horas = v(p, 'hh_skid_atual') * pct * corte
  return { horasPorSkid: horas, horas: horas * volume, valor: horas * volume * valorHora }
}

/** Custo marginal por skid: consumiveis + tempo de registo. */
export function custoMarginal(p, mes, volume, valorHora) {
  const consumiveis = v(p, 'consumiveis_skid_base')
  const horasRegisto = (v(p, 'etapas_roteiro') * v(p, 'registo_min_etapa')) / 60
  const registo = horasRegisto * valorHora
  return {
    consumiveis,
    horasRegisto,
    registo,
    porSkid: consumiveis + registo,
    total: (consumiveis + registo) * volume,
  }
}

/** Investimento inicial: implantacao + CAPEX de ergonomia. */
export function investimento(p, cenario) {
  const implant = v(p, 'implantacao_' + cenario)
  const capex = v(p, 'capex_ergonomia_' + cenario)
  return { implantacao: implant, capexErgonomia: capex, total: implant + capex }
}

/**
 * Sustentacao do programa: manter o metodo vivo custa horas, todos os meses.
 * Sao as horas de manter as fichas, treinar quem entra e rever o roteiro.
 * Sem esta linha, o modelo mede um ganho que nao se sustenta.
 */
export function sustentacaoMensal(p, mes, valorHora) {
  const horas = v(p, 'sustentacao_horas_mes')
  const periodo = v(p, 'sustentacao_revisao_periodo')
  const revisao = mes % periodo === 0 ? v(p, 'sustentacao_revisao_horas') : 0
  const total = horas + revisao
  return { horas: total, horasRevisao: revisao, valor: total * valorHora }
}

/* ----------------------------------------------------------------- fluxo mensal */

/**
 * Gera o fluxo de caixa mensal do projeto (do ponto de vista do cliente que
 * investe: a empresa que usa a PAUTA), com horizonte de 60 meses.
 *
 * Mes 0 e' o investimento inicial (negativo). Meses 1..N: o beneficio do metodo
 * menos o custo marginal e o custo de sustentacao do programa.
 *
 * Opcoes que desligam pecas do modelo (usadas na reconciliacao com o business case):
 *   adocao: 'rampa' | 'plena'          — a rampa de adopcao ou 100% desde o mes 1
 *   aplicarCustoMarginal: true | false  — o custo marginal por skid
 *   aplicarSustentacao: true | false    — a sustentacao do programa
 *   discount: taxa anual (a.a.)           — convertida para mensal aqui dentro
 */
export function fluxoMensal(p, opcoes) {
  const {
    volume = v(p, 'volume_base'),
    valorHora = v(p, 'valor_hora_base'),
    cenario = 'base',
    retrabalhoPct = v(p, 'retrabalho_pct_base'),
    retrabalhoCorte = v(p, 'retrabalho_corte_base'),
    horizonte = v(p, 'horizonte_meses'),
    discount = v(p, 'hurdle_base'),
    adocao = 'rampa',
    aplicarCustoMarginal = true,
    aplicarSustentacao = true,
    aplicarBlocoB = true,
    aplicarTeto = true,
  } = opcoes || {}

  const inv = investimento(p, cenario)
  const linhas = []
  linhas.push({
    mes: 0,
    investimento: -inv.total,
    blocoA: 0,
    blocoB: 0,
    custoMarginal: 0,
    manutencao: 0,
    liquido: -inv.total,
    acumulado: -inv.total,
    descontado: -inv.total,
  })

  let acumulado = -inv.total
  let skidsAcimaDoTecto = 0
  for (let mes = 1; mes <= horizonte; mes += 1) {
    const r = adocao === 'plena' ? 1 : rampa(p, mes)
    const horaMes = valorHora * fatorSalario(p, mes)
    const demanded = volume * r
    const teto = tetoCapacidadeMes(p, mes)
    const efetivo = aplicarTeto ? Math.min(demanded, teto.skids) : demanded
    const excedente = demanded - efetivo
    skidsAcimaDoTecto += excedente

    const a = blocoA(p, mes, efetivo, horaMes)
    const b = aplicarBlocoB
      ? blocoB(p, mes, efetivo, horaMes, retrabalhoPct, retrabalhoCorte)
      : { valor: 0, horas: 0, horasPorSkid: 0 }
    const cm = aplicarCustoMarginal
      ? custoMarginal(p, mes, efetivo, horaMes)
      : { total: 0, porSkid: 0, consumiveis: 0, registo: 0, horasRegisto: 0 }
    const sus = aplicarSustentacao
      ? sustentacaoMensal(p, mes, horaMes)
      : { valor: 0, horas: 0, horasRevisao: 0 }

    const liquido = a.valor + b.valor - cm.total - sus.valor
    acumulado += liquido
    const df = Math.pow(1 + taxaMensal(discount), -mes)
    linhas.push({
      mes,
      rampa: r,
      volume: efetivo,
      volumeDemandado: demanded,
      skidsAcimaDoTecto: excedente,
      tetoSkids: teto.skids,
      blocoA: arred(a.valor),
      blocoB: arred(b.valor),
      custoMarginal: arred(-cm.total),
      manutencao: arred(-sus.valor),
      liquido: arred(liquido),
      acumulado: arred(acumulado),
      descontado: arred(liquido * df),
    })
  }

  const vpl = linhas.reduce((s, l) => s + l.descontado, 0)
  const tir = tirMensal(linhas)
  const payback = paybackSimples(linhas)

  return {
    linhas,
    investimento: inv,
    vpl: arred(vpl),
    tirMensal: tir === null ? null : arred(tir, 6),
    tirAnual: tir === null ? null : arred(Math.pow(1 + tir, 12) - 1, 6),
    paybackMeses: payback,
    paybackDescontado: paybackDescontadoMeses(linhas),
    totalBeneficio: arred(linhas.reduce((s, l) => s + (l.blocoA + l.blocoB), 0)),
    totalCustoOperacional: arred(linhas.reduce((s, l) => s + (l.custoMarginal + l.manutencao), 0)),
    totalSustentacao: arred(linhas.reduce((s, l) => s + l.manutencao, 0)),
    skidsAcimaDoTecto: arred(skidsAcimaDoTecto, 2),
  }
}

/** Payback simples: mes em que o acumulado (nao descontado) cruza zero. */
export function paybackSimples(linhas) {
  for (let i = 1; i < linhas.length; i += 1) {
    if (linhas[i].acumulado >= 0) {
      const anterior = linhas[i - 1].acumulado
      const delta = linhas[i].acumulado - anterior
      const frac = delta === 0 ? 0 : -anterior / delta
      return arred(i - 1 + frac, 1)
    }
  }
  return null
}

/** Payback descontado: mes em que o acumulado descontado cruza zero. */
export function paybackDescontadoMeses(linhas) {
  let acc = linhas[0].descontado
  if (acc >= 0) return 0
  for (let i = 1; i < linhas.length; i += 1) {
    const antes = acc
    acc += linhas[i].descontado
    if (acc >= 0) {
      const delta = acc - antes
      const frac = delta === 0 ? 0 : -antes / delta
      return arred(i - 1 + frac, 1)
    }
  }
  return null
}

/** TIR por bisecao sobre a taxa mensal. */
export function tirMensal(linhas, lo = -0.9, hi = 1.5) {
  const npv = (taxa) => linhas.reduce((s, l) => s + l.liquido / Math.pow(1 + taxa, l.mes), 0)
  let a = lo
  let b = hi
  let fa = npv(a)
  let fb = npv(b)
  if (fa * fb > 0) return null
  for (let i = 0; i < 200; i += 1) {
    const m = (a + b) / 2
    const fm = npv(m)
    if (fa * fm <= 0) { b = m; fb = fm } else { a = m; fa = fm }
    if (Math.abs(b - a) < 1e-10) break
  }
  return (a + b) / 2
}

/* ------------------------------------------------------------------- cenarios */

export function cenarios(p) {
  const defs = [
    { nome: 'conservador', volume: v(p, 'volume_conserv'), valorHora: v(p, 'valor_hora_min'), cenario: 'min', retrabalhoPct: v(p, 'retrabalho_pct_min'), retrabalhoCorte: v(p, 'retrabalho_corte_min') },
    { nome: 'base', volume: v(p, 'volume_base'), valorHora: v(p, 'valor_hora_base'), cenario: 'base', retrabalhoPct: v(p, 'retrabalho_pct_base'), retrabalhoCorte: v(p, 'retrabalho_corte_base') },
    { nome: 'optimista', volume: v(p, 'volume_otim'), valorHora: v(p, 'valor_hora_max'), cenario: 'max', retrabalhoPct: v(p, 'retrabalho_pct_max'), retrabalhoCorte: v(p, 'retrabalho_corte_max') },
  ]
  const out = {}
  for (const d of defs) {
    const f = fluxoMensal(p, d)
    out[d.nome] = {
      volumeSkidsMes: d.volume,
      valorHora: d.valorHora,
      investimento: f.investimento,
      vpl: f.vpl,
      tirMensal: f.tirMensal,
      tirAnual: f.tirAnual,
      paybackMeses: f.paybackMeses,
      paybackDescontado: f.paybackDescontado,
      totalBeneficio: f.totalBeneficio,
      totalCustoOperacional: f.totalCustoOperacional,
      totalSustentacao: f.totalSustentacao,
      liquidoNoMes60: f.linhas[f.linhas.length - 1].acumulado,
      beneficioMes1: f.linhas[1].blocoA,
      skidsAcimaDoTecto: f.skidsAcimaDoTecto,
      fases: fases(p, d),
      semBlocoB: (() => {
        const g = fluxoMensal(p, { ...d, aplicarBlocoB: false })
        return { vpl: g.vpl, paybackMeses: g.paybackMeses }
      })(),
    }
  }
  return out
}

/**
 * As tres fases do horizonte: curto (piloto e adopcao), medio (metodo estabilizado
 * com a primeira manutencao), longo (metodo maduro, janela para investimento maior).
 */
export function fases(p, opcoes) {
  const f = fluxoMensal(p, opcoes)
  const janelas = [
    { nome: 'curto', de: 0, ate: 12 },
    { nome: 'medio', de: 13, ate: 36 },
    { nome: 'longo', de: 37, ate: 60 },
  ]
  const out = {}
  for (const j of janelas) {
    const ls = f.linhas.filter((l) => l.mes >= j.de && l.mes <= j.ate)
    const ultimo = f.linhas.find((l) => l.mes === j.ate)
    out[j.nome] = {
      de: j.de,
      ate: j.ate,
      vpl: arred(ls.reduce((s, l) => s + l.descontado, 0)),
      beneficio: arred(ls.reduce((s, l) => s + l.blocoA + l.blocoB, 0)),
      custo: arred(ls.reduce((s, l) => s + l.custoMarginal + l.manutencao, 0)),
      liquido: arred(ls.reduce((s, l) => s + l.liquido, 0)),
      acumulado: ultimo.acumulado,
    }
  }
  return out
}

/* --------------------------------------------------------------- sensibilidade */

/** Tornado: quanto cada premissa move o VPL, de uma em uma. */
export function sensibilidade(p) {
  const base = fluxoMensal(p, { cenario: 'base' })
  const varia = [
    { chave: 'volume', rotulo: 'Volume (skids/mes)', min: v(p, 'volume_conserv'), max: v(p, 'volume_otim') },
    { chave: 'valorHora', rotulo: 'Valor-hora (R$/h)', min: v(p, 'valor_hora_min'), max: v(p, 'valor_hora_max') },
    { chave: 'retrabalhoPct', rotulo: 'Retrabalho (% do HH)', min: v(p, 'retrabalho_pct_min'), max: v(p, 'retrabalho_pct_max') },
    { chave: 'retrabalhoCorte', rotulo: 'Fatia de retrabalho recuperavel', min: v(p, 'retrabalho_corte_min'), max: v(p, 'retrabalho_corte_max') },
    { chave: 'discount', rotulo: 'Taxa de desconto (a.a.)', min: v(p, 'hurdle_min'), max: v(p, 'hurdle_max') },
    { chave: 'cenario', rotulo: 'Investimento inicial (R$)', min: 'min', max: 'max' },
  ]
  const linhas = []
  for (const c of varia) {
    const comMin = fluxoMensal(p, { [c.chave]: c.min, cenario: c.chave === 'cenario' ? 'min' : 'base' })
    const comMax = fluxoMensal(p, { [c.chave]: c.max, cenario: c.chave === 'cenario' ? 'max' : 'base' })
    linhas.push({
      premissa: c.rotulo,
      vplMin: comMin.vpl,
      vplMax: comMax.vpl,
      amplitude: arred(Math.abs(comMax.vpl - comMin.vpl)),
      vplBase: base.vpl,
    })
  }
  return linhas.sort((a, b) => b.amplitude - a.amplitude)
}

/* ----------------------------------------------------------------- Monte Carlo */

export function monteCarlo(p) {
  const rng = prng(v(p, 'mc_seed'))
  const iteracoes = v(p, 'mc_iteracoes')
  const vpls = []
  const paybacks = []
  let positivos = 0
  let paybackAte12 = 0
  for (let i = 0; i < iteracoes; i += 1) {
    const volume = triangular(rng, v(p, 'volume_conserv'), v(p, 'volume_base'), v(p, 'volume_otim'))
    const valorHora = triangular(rng, v(p, 'valor_hora_min'), v(p, 'valor_hora_base'), v(p, 'valor_hora_max'))
    const pct = triangular(rng, v(p, 'retrabalho_pct_min'), v(p, 'retrabalho_pct_base'), v(p, 'retrabalho_pct_max'))
    const corte = triangular(rng, v(p, 'retrabalho_corte_min'), v(p, 'retrabalho_corte_base'), v(p, 'retrabalho_corte_max'))
    const f = fluxoMensal(p, { volume, valorHora, retrabalhoPct: pct, retrabalhoCorte: corte, cenario: 'base' })
    vpls.push(f.vpl)
    if (f.vpl > 0) positivos += 1
    if (f.paybackMeses !== null && f.paybackMeses <= 12) paybackAte12 += 1
    paybacks.push(f.paybackMeses)
  }
  vpls.sort((a, b) => a - b)
  const paybacksOrdenados = paybacks.filter((x) => x !== null).sort((a, b) => a - b)
  const pct = (arr, q) => (arr.length ? arr[Math.min(arr.length - 1, Math.floor(q * arr.length))] : null)
  return {
    iteracoes,
    semente: v(p, 'mc_seed'),
    vplP5: arred(pct(vpls, 0.05)),
    vplMediana: arred(pct(vpls, 0.5)),
    vplP95: arred(pct(vpls, 0.95)),
    probabilidadeVplPositivo: arred(positivos / iteracoes, 4),
    probabilidadePaybackAte12Meses: arred(paybackAte12 / iteracoes, 4),
    paybackMedianoMeses: paybacksOrdenados.length ? paybacksOrdenados[Math.floor(paybacksOrdenados.length / 2)] : null,
  }
}

/* ------------------------------------------- portoes de investimento futuro */

/**
 * Cada tecnologia futura so' entra quando um KPI a sustenta. Esta funcao calcula,
 * para cada candidato, o volume de skids/mes que o investimento exige para pagar
 * no prazo alvo — e compara com a capacidade atual (2 montadores x 13,6 h/dia).
 */
export function portoes(p) {
  const cap = capacidade(p)
  const skidsMaxMes = cap.skidsMaxMesAlvo

  const precoCobot = v(p, 'cobot_solda_usd_base') * v(p, 'fx_usdbrl')
  const precoRobo6 = v(p, 'robo6eixos_sistema_usd_max') * v(p, 'fx_usdbrl')
  const erpPrimeiroAno = (v(p, 'erp_primeiro_ano_min') + v(p, 'erp_primeiro_ano_max')) / 2
  const erpMensal = (v(p, 'erp_assinatura_mes_min') + v(p, 'erp_assinatura_mes_max')) / 2

  /* Um robo' so' substitui trabalho se o trabalho repetitivo for grosso: assumimos
   * que a celula robotizada captura metade do tempo de montagem do skid. */
  const capturavel = v(p, 'hh_skid_alvo') / 2

  const volumeParaPayback = (preco, alvoMeses, capt) => {
    const porSkid = capt * v(p, 'valor_hora_base')
    const mensalNecessario = (preco / alvoMeses)
    return arred(Math.ceil(mensalNecessario / porSkid))
  }

  return {
    capacidadeHorasMes: cap.horasMes,
    skidsMaxMesCapacidade: skidsMaxMes,
    skidsMaxMesComMetodo: skidsMaxMes,
    skidsMaxMesSemMetodo: cap.skidsMaxMesAtual,
    candidatos: [
      {
        id: 'cobot-solda',
        nome: 'Celula robotizada de solda (cobot)',
        precoBrl: arred(precoCobot),
        precoFonte: 'faixa de mercado US$ 36k-73k (EVS/Lemaqui) x cambio Focus 5,60',
        alvoMeses: v(p, 'alvo_payback_meses'),
        volumeExigido: volumeParaPayback(precoCobot, v(p, 'alvo_payback_meses'), capturavel),
        kpiQueSustenta: 'HH por skid medido + volume mensal observado por 3 meses seguidos',
        veredito: skidsMaxMes >= volumeParaPayback(precoCobot, v(p, 'alvo_payback_meses'), capturavel)
          ? 'alcancavel com a capacidade atual'
          : 'exige volume acima da capacidade atual — so com mais mao de obra ou com pedido maior',
      },
      {
        id: 'robo-6eixos',
        nome: 'Robo de 6 eixos + sistema implantado',
        precoBrl: arred(precoRobo6),
        precoFonte: 'US$ 40k-150k (EVS 2026) x cambio Focus 5,60',
        alvoMeses: v(p, 'alvo_payback_meses'),
        volumeExigido: volumeParaPayback(precoRobo6, v(p, 'alvo_payback_meses'), capturavel),
        kpiQueSustenta: 'mesmo KPI, com o preco 3x maior',
        veredito: 'preco 3x maior exige volume 3x maior — fora de alcance no horizonte do estudo',
      },
      {
        id: 'erp-mais-pessoas',
        nome: 'ERP com mais gente, ou licenca por utilizador',
        precoBrl: arred(erpPrimeiroAno),
        precoFonte: 'faixa de implantacao de ERP para PME (Confirp): R$ 3 mil-30 mil no primeiro ano',
        alvoMeses: v(p, 'alvo_payback_alto'),
        volumeExigido: null,
        kpiQueSustenta: 'volume de pedidos e numero de pessoas a marcar, medidos no Painel de Oficina',
        veredito: 'custo cresce com o numero de pessoas; a PAUTA nao cresce (offline, sem licenca) — o ERP so se justifica quando o registo sai da officina',
      },
      {
        id: 'servidor-nuvem',
        nome: 'Servidor em nuvem (infraestrutura de sistemas)',
        precoBrl: arred(v(p, 'vps_mes_min') * 12),
        precoFonte: 'plano gerenciado 1 vCPU / 2 GB a partir de R$ 139/mes (Digilink) x 12',
        alvoMeses: v(p, 'alvo_payback_alto'),
        volumeExigido: null,
        kpiQueSustenta: 'necessidade real de acesso multi-utilizador e backup fora da maquina',
        veredito: 'custo anual de infra ja e o preco de um ergonomico — irrelevante ao lado do problema de prazo',
      },
      {
        id: 'erp-mensal',
        nome: 'Assinatura mensal de ERP',
        precoBrl: arred(erpMensal * 12),
        precoFonte: 'assinatura de ERP para PME (Confirp): R$ 60-1.100/mes',
        alvoMeses: v(p, 'alvo_payback_alto'),
        volumeExigido: null,
        kpiQueSustenta: 'numero de transacoes por mes que hoje vive em planilha',
        veredito: 'recorrente e sem lastro de medicao no estudo — fica como pergunta de dados, nao como numero',
      },
    ],
  }
}

/* --------------------------------------- reconciliacao com o business case */

/**
 * O business case existente promete um payback de 0,8 a 1,3 mes e uma poupanca
 * de R$ 3.591/mes. Este bloco reproduz esse numero a partir das premissas e
 * mostra de seguida quanto dele sobrevive quando se juntam as pecas que faltavam:
 * a rampa de adopcao, o custo marginal e a sustentacao do programa.
 */
export function reconciliar(p) {
  const valorHora = v(p, 'valor_hora_base')
  const volume = v(p, 'volume_base')
  const poupancaSkid =
    (v(p, 'hh_skid_atual') - v(p, 'hh_skid_alvo')) +
    (v(p, 'hh_quadro_atual') - v(p, 'hh_quadro_alvo')) * v(p, 'quadros_por_skid')
  const blocoAEmRegime = poupancaSkid * volume * valorHora

  const paybacks = {}
  for (const c of ['min', 'base', 'max']) {
    const inv = investimento(p, c).total
    paybacks[c] = { investimento: inv, paybackMeses: arred(inv / blocoAEmRegime, 1) }
  }

  const teto = fluxoMensal(p, {
    cenario: 'base',
    adocao: 'plena',
    aplicarCustoMarginal: false,
    aplicarSustentacao: false,
  })
  const estudo = fluxoMensal(p, { cenario: 'base' })

  return {
    poupancaHorasPorSkid: arred(poupancaSkid, 2),
    poupancaHorasSkid: arred(v(p, 'hh_skid_atual') - v(p, 'hh_skid_alvo'), 2),
    poupancaHorasQuadro: arred(v(p, 'hh_quadro_atual') - v(p, 'hh_quadro_alvo'), 2),
    blocoAEmRegime: arred(blocoAEmRegime),
    paybacksDoPacote: paybacks,
    businessCase: {
      vpl: teto.vpl,
      paybackMeses: teto.paybackMeses,
      nota: 'adocao plena, sem custo marginal e sem sustentacao — o que o business case promete',
    },
    estudo: {
      vpl: estudo.vpl,
      paybackMeses: estudo.paybackMeses,
      paybackDescontado: estudo.paybackDescontado,
      nota: 'com rampa de adopcao, custo marginal e sustentacao — o que se pode prometer',
    },
    custoMensalSustentacao: arred(sustentacaoMensal(p, 1, valorHora).valor),
  }
}

/* ---------------------------------------------------------------- curva de volume */

/** Quanto o programa aguenta se o segmento ancora nao entregar o volume previsto. */
export function curvaVolume(p) {
  const cap = capacidade(p)
  const volumes = [0, 2, 4, 6, 8, 12]
  return volumes.map((volume) => {
    const f = fluxoMensal(p, { volume, cenario: 'base' })
    return {
      volume,
      vpl: f.vpl,
      paybackMeses: f.paybackMeses,
      utilizacaoCapacidadePct: arred((volume / cap.skidsMaxMesAlvo) * 100, 1),
    }
  })
}

/* ------------------------------------------- o dinheiro em cada elo da cadeia */

/**
 * A cadeia de valor, elo a elo. Para cada elo: o que entra, o que sai, o dinheiro
 * que atravessa (quando ha numero), a alavanca da PAUTA, o KPI que a mede e o
 * portao que ela abre. Onde nao ha numero, diz-se porquê — nunca se inventa.
 */
export function cadeia(p) {
  const valorHora = v(p, 'valor_hora_base')
  const volume = v(p, 'volume_base')
  const hhAtual = v(p, 'hh_skid_atual')
  const hhAlvo = v(p, 'hh_skid_alvo')
  const hqAtual = v(p, 'hh_quadro_atual')
  const hqAlvo = v(p, 'hh_quadro_alvo')
  const qps = v(p, 'quadros_por_skid')

  const horasSkid = hhAtual
  const horasQuadro = hqAtual * qps
  const custoMaoObraSkid = (horasSkid + horasQuadro) * valorHora
  const poupancaSkid = (hhAtual - hhAlvo) + (hqAtual - hqAlvo) * qps
  const valorPoupancaSkid = poupancaSkid * valorHora
  const copqSkid = hhAtual * v(p, 'retrabalho_pct_base')
  const valorCopqSkid = copqSkid * valorHora
  const copqRecuperavelSkid = copqSkid * v(p, 'retrabalho_corte_base')
  const valorCopqRecuperavelSkid = copqRecuperavelSkid * valorHora

  return {
    elos: [
      {
        id: 'E1',
        nome: 'Demanda — o segmento ancora',
        entra: 'pedido de integracao com escopo',
        sai: 'demanda confirmada e encaminhada',
        dinheiro: null,
        dinheiroNota: 'o preco do skid nao esta confirmado (lacuna M2): o valor deste elo e a receita da operacao, que o modelo nao mede — mede o custo de servir',
        custo: null,
        alavanca: 'nenhuma directa: a PAUTA nao cria demanda, reduz o custo de servir a demanda que ja existe',
        kpi: 'pedidos confirmados por mes, medidos por 3 meses seguidos',
        portao: 'a concentracao da demanda e' + ' o risco nº1: o caso base assume toda a demanda modelada no segmento ancora',
      },
      {
        id: 'E2',
        nome: 'Encaminhamento — da demanda a especificacao',
        entra: 'demanda confirmada',
        sai: 'escopo, specs e prazo de fabricacao',
        dinheiro: null,
        dinheiroNota: 'as horas de triagem e especificacao nao estao cronometradas (lacuna M4): e' + ' o primeiro ponto onde a demanda se perde antes de chegar ao modelo',
        custo: null,
        alavanca: 'nenhuma directa: a PAUTA comeca na execucao; o encaminhamento e' + ' o elo que responde pela qualidade do que entra',
        kpi: '% de pedidos com escopo completo na entrada da fabricacao',
        portao: 'sem escopo completo, o tempo-padrao nao se aplica e a poupanca do Bloco A nao se realiza',
      },
      {
        id: 'E3',
        nome: 'Planejamento de specs e manufatura',
        entra: 'specs e lista de materiais',
        sai: 'skid montado e testado',
        dinheiro: arred(custoMaoObraSkid),
        dinheiroNota: 'custo de mao de obra que atravessa este elo, por skid, ao valor-hora base',
        custo: arred(custoMaoObraSkid * volume),
        alavanca: 'a PAUTA retira ' + br(poupancaSkid, 2) + ' h por skid (' + br((poupancaSkid / (horasSkid + horasQuadro)) * 100, 1) + '% do custo de mao de obra do elo): ' + br(valorPoupancaSkid) + ' R$ por skid',
        kpi: 'horas-homem por skid, cronometradas e actualizadas a cada revisao',
        portao: 'e' + ' este elo que abre o portao da robotizacao: o HH medido diz o que uma celula robotizada teria de substituir',
      },
      {
        id: 'E4',
        nome: 'Logistica — expedicao, transporte e instalacao',
        entra: 'skid montado',
        sai: 'skid instalado e aceite pelo cliente',
        dinheiro: arred(valorCopqSkid),
        dinheiroNota: 'custo de nao conformidade que chega a este elo, por skid, com ' + br(v(p, 'retrabalho_pct_base') * 100, 1) + '% de retrabalho sobre as horas de montagem',
        custo: arred(valorCopqSkid * volume),
        alavanca: 'a fatia recuperavel (' + br(v(p, 'retrabalho_corte_base') * 100, 1) + '% do retrabalho) e' + ' o que o checklist de expedicao recupera: ' + br(valorCopqRecuperavelSkid) + ' R$ por skid',
        kpi: '% de skids expedidos sem pendencia, e horas de retrabalho registadas na expedicao',
        portao: 'expedicao sem pendencia e' + ' pre-requisito do upgrade do contrato de manutencao',
      },
      {
        id: 'E5',
        nome: 'Manutencao — pos-venda',
        entra: 'instalacao aceite e garantia',
        sai: 'renovacao do contrato de manutencao',
        dinheiro: null,
        dinheiroNota: 'o custo da qualidade nao conformidade situa-se entre 15% e 20% das vendas (regra ASQ); sem o preco do skid, o modelo nao converte esta faixa em R$ por skid',
        custo: null,
        alavanca: 'e' + ' aqui que o programa e' + ' pago: e' + ' a bolsa de upgrade do contrato de manutencao, em vez de corte de folha ou piloto gratuito',
        kpi: 'chamadas de manutencao por skid instalado e horas gastas por chamada',
        portao: 'o upgrade do contrato so' + ' se sustenta se as horas de manutencao por skid cairem de forma mensuravel',
      },
      {
        id: 'E6',
        nome: 'Retorno da medicao ao metodo',
        entra: 'tempo-padrao medido, retrabalho registado, capacidade ocupada',
        sai: 'revisao do roteiro (R1) e do plano',
        dinheiro: null,
        dinheiroNota: 'o valor deste elo e a composicao: cada retrabalho evitado alimenta a revisao seguinte, e o custo do programa nunca para de ser medido',
        custo: arred(sustentacaoMensal(p, 1, valorHora).valor),
        alavanca: 'e' + ' o unico elo que cresce com o tempo em vez de se gastar: e' + ' o que distingue um metodo de uma folha de Excel',
        kpi: 'horas de sustentacao gastas e numero de revisoes do roteiro por ano',
        portao: 'sem este elo, o ganho de hoje desfaz-se em dois anos sem que ninguem perceba',
      },
    ],
    resumo: {
      custoMaoObraPorSkid: arred(custoMaoObraSkid),
      poupancaPorSkid: arred(valorPoupancaSkid),
      poupancaPct: arred((poupancaSkid / (horasSkid + horasQuadro)) * 100, 1),
      copqPorSkid: arred(valorCopqSkid),
      copqRecuperavelPorSkid: arred(valorCopqRecuperavelSkid),
      custoMensalSustentacao: arred(sustentacaoMensal(p, 1, valorHora).valor),
    },
  }
}

/* --------------------------------------------------------------------- KPIs */

/**
 * Os KPIs que o programa tem de medir para que um investimento futuro possa ser
 * decidido com numero. Cada um diz o que mede, onde e medido e o que abre.
 */
export function kpis(p) {
  const cap = capacidade(p)
  return [
    {
      id: 'K1',
      kpi: 'Horas-homem por skid',
      unidade: 'h/skid',
      onde: 'cronometragem do roteiro de montagem',
      linhaDeBase: arred(v(p, 'hh_skid_atual'), 1),
      alvo: arred(v(p, 'hh_skid_alvo'), 1),
      selo: 'estimativa',
      portaoQueAbre: 'celula robotizada: diz o trabalho que a celula teria de substituir',
    },
    {
      id: 'K2',
      kpi: 'Volume de skids por mes',
      unidade: 'skids/mes',
      onde: 'contagem de ordens concluidas',
      linhaDeBase: v(p, 'volume_base'),
      alvo: v(p, 'volume_otim'),
      selo: 'premissa',
      portaoQueAbre: 'ERP e robotizacao: o preco so se paga acima de um volume que a capacidade tem de sustains',
    },
    {
      id: 'K3',
      kpi: 'Utilizacao da capacidade',
      unidade: '%',
      onde: 'medidor de capacidade do Painel de Oficina',
      linhaDeBase: arred((v(p, 'volume_base') / cap.skidsMaxMesAlvo) * 100, 1),
      alvo: 100,
      selo: 'medido',
      portaoQueAbre: 'capacidade extra ou robotizacao: so faz sentido acima de 100% de ocupacao',
    },
    {
      id: 'K4',
      kpi: 'Retrabalho sobre as horas de montagem',
      unidade: '%',
      onde: 'apontamentos de tempo por etapa',
      linhaDeBase: arred(v(p, 'retrabalho_pct_base') * 100, 1),
      alvo: arred(v(p, 'retrabalho_pct_min') * 100, 1),
      selo: 'benchmark',
      portaoQueAbre: 'upgrade do contrato de manutencao: o custo da qualidade tem de cair de forma visivel',
    },
    {
      id: 'K5',
      kpi: 'Custo de sustentacao do programa',
      unidade: 'R$/mes',
      onde: 'registo de horas do metodo',
      linhaDeBase: arred(sustentacaoMensal(p, 1, v(p, 'valor_hora_base')).valor),
      alvo: null,
      selo: 'estimativa',
      portaoQueAbre: 'nenhum: este KPI e' + ' o guardiao do VPL — se crescer, o ganho encolhe',
    },
    {
      id: 'K6',
      kpi: 'Pessoas a marcar registo',
      unidade: 'pessoas',
      onde: 'Painel de Oficina',
      linhaDeBase: null,
      alvo: null,
      selo: 'lacuna',
      portaoQueAbre: 'ERP: a licenca por utilizador so se justifica quando o registo sai da officina',
    },
  ]
}

/* ------------------------------------------------- escopos do sistema */

/** Parametros de cada cenario do sistema. */
export function parametrosCenario(p, cenario) {
  const defs = {
    pessimista: {
      volume: v(p, 'volume_conserv'), valorHora: v(p, 'valor_hora_min'),
      retrabalhoPct: v(p, 'retrabalho_pct_min'), retrabalhoCorte: v(p, 'retrabalho_corte_min'),
      inv: 'min', riscoMult: v(p, 'risco_pess_mult'),
    },
    realista: {
      volume: v(p, 'volume_base'), valorHora: v(p, 'valor_hora_base'),
      retrabalhoPct: v(p, 'retrabalho_pct_base'), retrabalhoCorte: v(p, 'retrabalho_corte_base'),
      inv: 'base', riscoMult: 1,
    },
    optimista: {
      volume: v(p, 'volume_otim'), valorHora: v(p, 'valor_hora_max'),
      retrabalhoPct: v(p, 'retrabalho_pct_max'), retrabalhoCorte: v(p, 'retrabalho_corte_max'),
      inv: 'max', riscoMult: v(p, 'risco_otim_mult'),
    },
  }
  if (!defs[cenario]) throw new Error('cenario desconhecido: ' + cenario)
  return defs[cenario]
}

/** Rampa de adopcao contada a partir do mes em que o escopo entra em uso. */
export function rampaDesde(p, mesDesdeLive) {
  const r = ['ramp_m1', 'ramp_m2', 'ramp_m3', 'ramp_m4', 'ramp_m5']
  const i = Math.min(Math.max(mesDesdeLive, 1) - 1, r.length - 1)
  return v(p, r[i])
}

/**
 * Os cinco escopos de implantacao, do metodo ao sistema. Cada escopo compra uma
 * coisa concreta, ataca modos de falha nomeados e tem um custo de build (horas da
 * equipa) e um custo recorrente. O mes em que entra em uso depende de quanto a
 * equipa consegue construir por mes: e' a capacidade de build a ser gerida.
 */
export function escopos(p) {
  const defs = [
    {
      id: 'E0',
      nome: 'Método escrito e registo na bancada',
      compra: 'tempo-padrão cronometrado, poka-yoke de kit, checklist de expedição e registo de execução',
      ataca: 'M01, M02, M09, M11',
      horasBuild: 0,
      opexHorasMes: v(p, 'sustentacao_horas_mes'),
      infraMensal: 0,
      capExtra: v(p, 'cap_extra_e0'),
      riscoBase: 0,
      beneficio: 'blocoA',
      live: v(p, 'fase0_meses') + 1,
      capexMes: 1,
      capexFixo: true,
    },
    {
      id: 'E1',
      nome: 'Painel de oficina: fila, capacidade, alocações e promessa de data',
      compra: 'a hora de entrada de cada ordem, o medidor de capacidade, as alocações externas e a data prometida com base',
      ataca: 'M03, M06',
      horasBuild: v(p, 'build_horas_e1'),
      opexHorasMes: v(p, 'manut_horas_mes_e1'),
      infraMensal: 0,
      capExtra: v(p, 'cap_extra_e1'),
      riscoBase: v(p, 'risco_e1'),
      beneficio: 'gap',
    },
    {
      id: 'E2',
      nome: 'Expedição e qualidade: aceite escrito, NCR e histórico de garantia',
      compra: 'o critério de aceite por etapa, a não conformidade registada e o histórico que sustenta a garantia',
      ataca: 'M04, M05',
      horasBuild: v(p, 'build_horas_e2'),
      opexHorasMes: v(p, 'manut_horas_mes_e2'),
      infraMensal: 0,
      capExtra: 0,
      riscoBase: v(p, 'risco_e2'),
      beneficio: 'qualidade',
    },
    {
      id: 'E3',
      nome: 'Fluxo físico: esperas entre áreas, tempos-distância e ocupação',
      compra: 'a medição das quatro esperas entre áreas, do percurso e do espaço ocupado — o que decide o re-layout',
      ataca: 'E1 a E4 (esperas), M02',
      horasBuild: v(p, 'build_horas_e3'),
      opexHorasMes: v(p, 'manut_horas_mes_e3'),
      infraMensal: 0,
      capExtra: v(p, 'cap_extra_e3'),
      riscoBase: v(p, 'risco_e3'),
      beneficio: 'nenhum',
    },
    {
      id: 'E4',
      nome: 'Infraestrutura dedicada: servidor, multi-utilizador, backup e telemetria',
      compra: 'o acesso fora da máquina da oficina, com backup e telemetria — o que hoje o PAUTA não faz por ser offline',
      ataca: 'M12 (registo disperso), E4 (multi-unidade)',
      horasBuild: v(p, 'build_horas_e4'),
      opexHorasMes: v(p, 'manut_horas_mes_e4'),
      infraMensal: v(p, 'infra_mensal_e4'),
      capExtra: 0,
      riscoBase: v(p, 'risco_e4'),
      beneficio: 'nenhum',
    },
  ]

  let anterior = defs[0].live
  for (const e of defs) {
    if (e.horasBuild > 0) {
      const meses = Math.ceil(e.horasBuild / v(p, 'equipa_horas_mes'))
      e.buildMeses = meses
      e.live = anterior + meses
      e.capexMes = e.live
      anterior = e.live
    } else {
      e.buildMeses = 0
    }
  }
  return defs
}

/** O beneficio de um escopo, em R$ por mes, para um cenario e uma fraccao de adopcao. */
export function beneficioEscopo(p, e, c, r) {
  if (e.beneficio === 'blocoA') {
    const a = blocoA(p, 1, c.volume * r, c.valorHora).valor
    const b = blocoB(p, 1, c.volume * r, c.valorHora, c.retrabalhoPct, c.retrabalhoCorte).valor
    return a + b
  }
  if (e.beneficio === 'gap') {
    return v(p, 'gap_horas_janela') * v(p, 'janelas_mes') * c.valorHora * r
  }
  if (e.beneficio === 'qualidade') {
    const alvo = blocoB(p, 1, c.volume * r, c.valorHora, c.retrabalhoPct, v(p, 'fator_b_e2')).valor
    const base = blocoB(p, 1, c.volume * r, c.valorHora, c.retrabalhoPct, c.retrabalhoCorte).valor
    return Math.max(0, alvo - base)
  }
  return 0
}

/**
 * O fluxo de caixa do programa do sistema ate um escopo, com a fase zero
 * (instrumentar antes de medir) a pagar a sua conta. Mes 0 e' o investimento;
 * do mes 1 ao 60 entram os beneficios de cada escopo a partir do mes em que
 * entra em uso, menos os custos recorrentes.
 */
export function fluxoEscopo(p, cenario, ateId, opcoes) {
  const precoSkid = (opcoes && opcoes.precoSkid) || 0
  const capexExtra = (opcoes && opcoes.capexExtra) || null
  const c = parametrosCenario(p, cenario)
  const ordem = ['E0', 'E1', 'E2', 'E3', 'E4']
  const esc = escopos(p).filter((e) => ordem.indexOf(e.id) <= ordem.indexOf(ateId))
  const horizonte = v(p, 'horizonte_meses')
  const discount = v(p, 'hurdle_base')
  const fase0 = v(p, 'fase0_meses') > 0 ? (v(p, 'fase0_horas') * v(p, 'fase0_custo_hora')) / v(p, 'fase0_meses') : 0

  const linhas = []
  let acumulado = 0
  let vpl = 0
  let capexTotal = 0
  let custoTotal = 0
  let custoDescontado = 0
  let capacidadeDescontada = 0
  let beneficioTotal = 0

  for (let mes = 1; mes <= horizonte; mes += 1) {
    let capex = 0
    let beneficio = 0
    let custo = mes <= v(p, 'fase0_meses') ? fase0 : 0
    if (capexExtra && mes === capexExtra.mes) capex += capexExtra.valor
    for (const e of esc) {
      if (mes === e.capexMes) {
        capex += e.capexFixo ? investimento(p, c.inv).total : e.horasBuild * c.valorHora
      }
      if (mes >= e.live) {
        const r = rampaDesde(p, mes - e.live + 1)
        beneficio += beneficioEscopo(p, e, c, r)
        custo += e.opexHorasMes * c.valorHora + e.infraMensal
      }
    }
    /* O preco que o dono cobra pela operacao do programa entra como custo
     * recorrente do cliente: e' o que separa o estudo do metodo (o cliente faz
     * tudo) do estudo do produto (o cliente paga por skid entregue). */
    if (precoSkid > 0 && esc.length > 0 && mes >= esc[0].live) {
      custo += precoSkid * c.volume * rampaDesde(p, mes - esc[0].live + 1)
    }
    const liquido = beneficio - custo - capex
    acumulado += liquido
    const df = Math.pow(1 + taxaMensal(discount), -mes)
    vpl += liquido * df
    capexTotal += capex
    custoTotal += custo
    custoDescontado += (custo + capex) * df
    beneficioTotal += beneficio
    for (const e of esc) {
      if (mes >= e.live && e.capExtra > 0) {
        capacidadeDescontada += e.capExtra * df
      }
    }
    linhas.push({
      mes,
      capex: arred(-capex),
      beneficio: arred(beneficio),
      custo: arred(-custo),
      liquido: arred(liquido),
      acumulado: arred(acumulado),
      descontado: arred(liquido * df),
    })
  }

  return {
    cenario,
    ateEscopo: ateId,
    linhas,
    vpl: arred(vpl),
    capexTotal: arred(capexTotal),
    custoTotal: arred(custoTotal),
    custoDescontado: arred(custoDescontado),
    capacidadeDescontada: arred(capacidadeDescontada),
    beneficioTotal: arred(beneficioTotal),
    liquidoNoMes60: arred(acumulado),
    paybackMeses: paybackSimples(linhas),
    paybackDescontado: paybackDescontadoMeses(linhas),
  }
}

/* ------------------------------------------------------ risco x retorno */

/**
 * Risco x retorno por escopo: o valor esperado do incremento de cada escopo,
 * descontando a probabilidade de o escopo nao entrar em uso. Se nao entrar, o
 * CAPEX fica gasto e o beneficio nao vem.
 */
export function riscoRetorno(p) {
  const ordem = ['E0', 'E1', 'E2', 'E3', 'E4']
  const cenarios = ['pessimista', 'realista', 'optimista']
  const perfis = [
    { id: 'equilibrado', pesos: { pessimista: v(p, 'perfil_eq_pess'), realista: v(p, 'perfil_eq_real'), optimista: v(p, 'perfil_eq_otim') } },
    { id: 'conservador', pesos: { pessimista: v(p, 'perfil_cau_pess'), realista: v(p, 'perfil_cau_real'), optimista: v(p, 'perfil_cau_otim') } },
    { id: 'ousado', pesos: { pessimista: v(p, 'perfil_ous_pess'), realista: v(p, 'perfil_ous_real'), optimista: v(p, 'perfil_ous_otim') } },
  ]
  const esc = escopos(p)
  const porEscopo = {}

  for (const e of esc) {
    const linhas = []
    for (const cen of cenarios) {
      const c = parametrosCenario(p, cen)
      const atual = fluxoEscopo(p, cen, e.id)
      const anterior = ordem.indexOf(e.id) > 0 ? fluxoEscopo(p, cen, ordem[ordem.indexOf(e.id) - 1]) : null
      const vplInc = anterior ? arred(atual.vpl - anterior.vpl) : atual.vpl
      const custoInc = anterior ? arred(atual.custoDescontado - anterior.custoDescontado) : atual.custoDescontado
      const capacidadeInc = anterior ? arred(atual.capacidadeDescontada - anterior.capacidadeDescontada) : atual.capacidadeDescontada
      const risco = Math.min(0.95, e.riscoBase * c.riscoMult)
      const vplEsperado = arred(vplInc - risco * (vplInc + custoInc))
      linhas.push({
        cenario: cen,
        volume: c.volume,
        valorHora: c.valorHora,
        vplAcumulado: atual.vpl,
        vplIncremental: vplInc,
        custoDescontadoIncremental: custoInc,
        capacidadeDescontadaIncremental: capacidadeInc,
        riscoNaoAdoacao: arred(risco),
        vplEsperado: vplEsperado,
        paybackMeses: atual.paybackMeses,
      })
    }
    porEscopo[e.id] = linhas
  }

  const perfisSaida = []
  for (const pe of perfis) {
    const linha = { perfil: pe.id, pesos: pe.pesos, escopos: {} }
    for (const e of esc) {
      let soma = 0
      for (const cen of cenarios) {
        const l = porEscopo[e.id].find((x) => x.cenario === cen)
        soma += pe.pesos[cen] * l.vplEsperado
      }
      linha.escopos[e.id] = arred(soma)
    }
    perfisSaida.push(linha)
  }

  return { cenarios, perfis: perfisSaida, porEscopo }
}

/* ------------------------------------------------------ limiar de equilibrio */

/**
 * O preco minimo por skid que faz cada escopo compensar. E' a resposta a lacuna
 * M2 (o preco do skid): o numero que o dono tem de fixar para decidir.
 */
export function quebraEven(p) {
  const ordem = ['E0', 'E1', 'E2', 'E3', 'E4']
  const out = []
  for (const e of escopos(p)) {
    const f = fluxoEscopo(p, 'realista', e.id)
    const anterior = ordem.indexOf(e.id) > 0 ? fluxoEscopo(p, 'realista', ordem[ordem.indexOf(e.id) - 1]) : null
    const custoInc = anterior ? arred(f.custoDescontado - anterior.custoDescontado) : f.custoDescontado
    const capacidadeInc = anterior ? arred(f.capacidadeDescontada - anterior.capacidadeDescontada) : f.capacidadeDescontada
    out.push({
      escopo: e.id,
      nome: e.nome,
      custoDescontado: custoInc,
      capacidadeDescontada: capacidadeInc,
      precoEquilibrio: capacidadeInc > 0 ? arred(custoInc / capacidadeInc) : null,
      custoAnualEquivalente: arred(custoInc / (v(p, 'horizonte_meses') / 12)),
      retornoEmCaixa: f.vpl,
    })
  }
  return out
}

/* ------------------------------------------- infraestrutura por escopo de implantacao */

/**
 * O custo da infraestrutura dedicada conforme o escopo de implantacao inicial.
 * O desenho offline-first do PAUTA e' o que torna a infraestrutura desnecessaria
 * enquanto houver uma so pessoa a marcar registo.
 */
export function infraSimulacao(p) {
  const horizonte = v(p, 'horizonte_meses')
  const discount = v(p, 'hurdle_base')
  const df = (mes) => Math.pow(1 + taxaMensal(discount), -mes)
  const soma = (mes) => {
    let s = 0
    for (let m = mes; m <= horizonte; m += 1) s += df(m)
    return s
  }
  const defs = [
    { id: 'I1', nome: '1 oficina (o caso de hoje)', vps: v(p, 'infra_1_vps'), pessoas: 1, gatilho: 'não se justifica: o PAUTA é offline' },
    { id: 'I2', nome: '2 oficinas, registo partilhado', vps: v(p, 'infra_2_vps'), pessoas: 2, gatilho: 'K6 (pessoas a marcar registo) > 1 e acesso simultâneo' },
    { id: 'I3', nome: '3 ou mais unidades', vps: v(p, 'infra_3_vps'), pessoas: 3, gatilho: 'segunda unidade com registo próprio a integrar' },
  ]
  return defs.map((d) => ({
    id: d.id,
    nome: d.nome,
    vpsMensal: d.vps,
    pessoas: d.pessoas,
    custoAno: arred(d.vps * 12),
    custo60Meses: arred(d.vps * 60),
    custoDescontado60Meses: arred(d.vps * soma(1)),
    horasEquipaPorAno: arred(d.vps * 12 / v(p, 'fase0_custo_hora')),
    gatilho: d.gatilho,
  }))
}

/* ----------------------------------------------- pontos de tensao observaveis */

/**
 * Os pontos de tensao da cadeia, com o que se observa, o KPI, a cadencia e o
 * gatilho. Os modos de falha vem do diagrama publico; o observavel e o KPI sao
 * a traducao para o que o sistema tem de registar.
 */
export function tensao(p) {
  return [
    {
      id: 'M01', nome: 'Lista de insumos desatualizada', elo: 'Compras / Almoxarifado',
      efeito: 'item errado ou em falta na bancada; compra urgente',
      observavel: 'conferência do kit registada antes de a ordem entrar na fila',
      kpi: '% de ordens com kit completo na entrada da montagem', limiar: '≥ 95%',
      cadencia: 'semanal', dono: 'Almoxarifado',
      gatilho: 'duas semanas seguidas abaixo do limiar revê a lista de insumos',
      escopo: 'E0',
    },
    {
      id: 'M02', nome: 'Conferência de kit feita tarde', elo: 'Fabricação mecânica',
      efeito: 'hora-homem em espera; retrabalho de montagem; o montador para a meio',
      observavel: 'conferência do kit antes de começar, com hora de entrada e de arranque',
      kpi: '% de ordens sem retrabalho por falta de material', limiar: '≥ 90%',
      cadencia: 'semanal', dono: 'Montagem',
      gatilho: 'qualquer retrabalho por falta abre revisão do kit antes do fim do mês',
      escopo: 'E0',
    },
    {
      id: 'M03', nome: 'Equipa alocada a serviço externo', elo: 'Montagem mecânica',
      efeito: 'data prometida escorrega sem aviso; fila parada sem motivo registado',
      observavel: 'alocação externa registada na capacidade da janela',
      kpi: 'desvio entre data estimada e data prometida (dias)', limiar: '≤ 1 dia',
      cadencia: 'semanal', dono: 'Gestão',
      gatilho: 'desvio acima do limiar em duas janelas abre revisão de alocação',
      escopo: 'E1',
    },
    {
      id: 'M04', nome: 'Retrabalho depois do teste', elo: 'Testes e supervisão',
      efeito: 'retrabalho e custo escondido; a não conformidade volta sem causa registada',
      observavel: 'não conformidade registada com causa, etapa e horas',
      kpi: '% de retrabalho com causa registada', limiar: '≥ 90%',
      cadencia: 'mensal', dono: 'Qualidade',
      gatilho: 'causa não registada em mais de um caso no mês revê o critério de aceite',
      escopo: 'E2',
    },
    {
      id: 'M05', nome: 'A promessa termina na doca', elo: 'Expedição / Transporte / Instalação',
      efeito: 'a garantia em papel, sem histórico; a instalação no site fica fora do registo',
      observavel: 'expedição com checklist e instalação com registo de arranque',
      kpi: '% de skids expedidos com histórico completo', limiar: '≥ 95%',
      cadencia: 'mensal', dono: 'Expedição',
      gatilho: 'qualquer skid expedido sem histórico abre devolução da informação ao ciclo',
      escopo: 'E2',
    },
    {
      id: 'M06', nome: 'Data prometida sem base de capacidade', elo: 'transversal',
      efeito: 'o cliente não sabe a data; o gap só aparece quando já é tarde',
      observavel: 'data prometida calculada a partir da capacidade e do tempo-padrão medido',
      kpi: '% de promessas com data derivada da capacidade', limiar: '100%',
      cadencia: 'semanal', dono: 'Gestão',
      gatilho: 'qualquer promessa sem base entra na revisão mensal de capacidade',
      escopo: 'E1',
    },
    {
      id: 'E1', nome: 'Espera entre KIT e BASE', elo: 'Almoxarifado → Fabricação mecânica',
      efeito: 'tempo de espera desconhecido — o roteiro não modela a passagem entre áreas',
      observavel: 'hora de libertação do kit e hora de arranque da fabrication',
      kpi: 'espera média entre KIT e BASE (h)', limiar: 'a medir',
      cadencia: 'mensal', dono: 'Produção',
      gatilho: 'espera acima da mediana de 3 meses abre estudo de fluxo da área',
      escopo: 'E3',
    },
    {
      id: 'E2', nome: 'Espera entre MAN e BOMPAS', elo: 'Fabricação mecânica → Montagem mecânica',
      efeito: 'tempo de espera desconhecido — o roteiro não modela a passagem entre áreas',
      observavel: 'hora de libertação do manifold e hora de arranque da instalação de bombas',
      kpi: 'espera média entre MAN e BOMPAS (h)', limiar: 'a medir',
      cadencia: 'mensal', dono: 'Produção',
      gatilho: 'espera acima da mediana de 3 meses abre estudo de fluxo da área',
      escopo: 'E3',
    },
    {
      id: 'E3', nome: 'Espera entre HID e ELET', elo: 'Montagem mecânica → Montagem elétrica',
      efeito: 'tempo de espera desconhecido — o roteiro não modela a passagem entre áreas',
      observavel: 'hora de libertação do conjunto hidráulico e hora de arranque do painel',
      kpi: 'espera média entre HID e ELET (h)', limiar: 'a medir',
      cadencia: 'mensal', dono: 'Produção',
      gatilho: 'espera acima da mediana de 3 meses abre estudo de fluxo da área',
      escopo: 'E3',
    },
    {
      id: 'E4', nome: 'Espera entre ACAB e TESTES', elo: 'Acabamento → Testes e supervisão',
      efeito: 'tempo de espera desconhecido — o roteiro não modela a passagem entre áreas',
      observavel: 'hora de entrega do skid acabado e hora de arranque do ensaio',
      kpi: 'espera média entre ACAB e TESTES (h)', limiar: 'a medir',
      cadencia: 'mensal', dono: 'Produção',
      gatilho: 'espera acima da mediana de 3 meses abre estudo de fluxo da área',
      escopo: 'E3',
    },
  ]
}

/** Os pontos de otimizacao do diagrama, com o KPI que ja existe para cada um. */
export function pontosOptimizacao() {
  return [
    { id: 'O1', nome: 'Roteiro por modelo com revisão (R0→R1)', ataca: 'M01, M02, M09', esforco: 'Médio', kpi: 'nº de divergências por revisão; curva de aprendizado por montador', escopo: 'E0' },
    { id: 'O2', nome: 'Poka-yoke de kit: a ordem só entra na fila com kit completo', ataca: 'M02', esforco: 'Baixo', kpi: '% de ordens sem retrabalho por falta', escopo: 'E0' },
    { id: 'O3', nome: 'Calendário de capacidade com alocações externas', ataca: 'M03', esforco: 'Baixo', kpi: 'desvio entre data estimada e prometida', escopo: 'E1' },
    { id: 'O4', nome: 'Registo de revisões de prazo com causa', ataca: 'M05, M08', esforco: 'Médio', kpi: '% de revisões com causa registada', escopo: 'E2' },
    { id: 'O5', nome: 'Custo atrelado ao equipamento (tempos-padrão medidos)', ataca: 'M06, M09', esforco: 'Baixo', kpi: 'desvio entre tempo real e padrão', escopo: 'E1' },
    { id: 'O6', nome: 'Decomposição da folga de 15% em esperas nomeadas', ataca: 'M01, M02, M09', esforco: 'Médio', kpi: 'folga declarada por área, com nome e causa', escopo: 'E3' },
  ]
}

/* --------------------------------------------- teste de resistencia da lacuna M1 */

/**
 * O cenario que a lacuna M1 impoe: a cronometragem mostrar 8 h de poupanca por skid
 * na montagem em vez das 11,3 h do modelo de tempo-padrao. E' o teste de
 * resistencia do estudo — o primeiro trabalho a fazer decide o VPL, e este
 * numero tem de vir do modelo, nunca de memoria.
 */
export function cenarioCronometragem(p) {
  const horas = v(p, 'cronometragem_poupanca_min')
  const p2 = {
    ...p,
    hh_skid_alvo: { ...p.hh_skid_alvo, valor: v(p, 'hh_skid_atual') - horas },
  }
  const f = fluxoMensal(p2, {
    cenario: 'base',
    volume: v(p, 'volume_base'),
    valorHora: v(p, 'valor_hora_base'),
    retrabalhoPct: v(p, 'retrabalho_pct_base'),
    retrabalhoCorte: v(p, 'retrabalho_corte_base'),
  })
  const a = blocoA(p2, 1, 1, v(p, 'valor_hora_base'))
  return {
    horasPoupancaMontagem: horas,
    poupancaHorasPorSkid: arred(a.hhPorSkid, 1),
    tectoSkids: capacidade(p2).skidsMaxMesAlvo,
    vpl: f.vpl,
    paybackMeses: f.paybackMeses,
    paybackDescontado: f.paybackDescontado,
  }
}

/* --------------------------------- o valor do programa, visto do mercado */

/**
 * Quanto o programa vale por skid entregue, num dado escopo e cenario.
 *
 * A poupanca nasce por skid produzido (13,3 h por skid no roteiro), nao por
 * mes: por isso a unidade e' R$ por skid entregue e nao R$ por skid por ano.
 * Multiplicar pelo volume mensal e por 12 da o valor anual por cliente.
 *
 * E' este numero que limita o preco: o preco baseado em valor e' uma fracao
 * do valor criado, nunca um valor inventado.
 */
export function valorPorSkid(p, escopoId, cenario = 'realista') {
  const c = parametrosCenario(p, cenario)
  const ordem = ['E0', 'E1', 'E2', 'E3', 'E4']
  const limite = ordem.indexOf(escopoId)
  let mensal = 0
  for (const e of escopos(p)) {
    if (ordem.indexOf(e.id) > limite) break
    mensal += beneficioEscopo(p, e, c, 1)
  }
  return c.volume > 0 ? arred(mensal / c.volume) : 0
}

/** O mesmo valor agregado por cliente e por ano — a base do TAM e do SOM. */
export function valorClienteAno(p) {
  const cenarios = ['pessimista', 'realista', 'optimista']
  const out = {}
  for (const cen of cenarios) {
    const c = parametrosCenario(p, cen)
    let mensal = 0
    for (const e of escopos(p)) mensal += beneficioEscopo(p, e, c, 1)
    out[cen] = arred(mensal * 12)
  }
  return out
}


/* ------------------------------------ a arquitectura: orcamento e retorno por cenario */

/**
 * As tres arquitecturas possiveis do produto, do minimo ao maximo, com o que
 * cada uma custa e o que cada uma compra.
 *
 * A1 — a oficina offline: metodo escrito e registo na bancada, sem servidor.
 * A2 — o produto de dados: o painel de oficina com fila, capacidade e promessa.
 * A3 — multiplas unidades: qualidade, fluxo fisico, servidor e interoperabilidade.
 *
 * O que se compara nao e' a tecnologia (essa e' meio) e' o que cada arquitectura
 * compra em decisao e o que custa ate a decision estar tomada.
 */
export function arquitetura(p) {
  const defs = [
    {
      id: 'A1',
      nome: 'Oficina offline: metodo escrito e registo na bancada',
      escopos: ['E0'],
      extraHoras: v(p, 'arq_extra_horas_a1'),
      infraMensal: 0,
      stack: ['fichas e checklists reutilizaveis', 'registo local por ordem', 'exportacao CSV para analise', 'sem servidor'],
      compra: 'o tempo-padrao medido e o registo do que se faz (E0)',
      resolve: 'M01 lista de insumos, M02 retrabalho por falta de material',
      decisao: 'quanto tempo leva um skid — medido, não estimado',
    },
    {
      id: 'A2',
      nome: 'Produto de dados: painel de oficina com fila, capacidade e promessa',
      escopos: ['E0', 'E1'],
      extraHoras: v(p, 'arq_extra_horas_a2'),
      infraMensal: 0,
      stack: ['registo offline-first', 'fila por capacidade (RN-01 a RN-06)', 'calendario de capacidade', 'data prometida com causa', 'servidor so quando K6 > 1'],
      compra: 'a promessa de data com base em capacidade, e a alocacao visivel (E0 + E1)',
      resolve: 'M03 alocacao externa, M06 promessa sem base de capacidade',
      decisao: 'que data prometer, a que cliente, e com que risco',
    },
    {
      id: 'A3',
      nome: 'Multiplas unidades: qualidade, fluxo fisico, servidor e interoperabilidade',
      escopos: ['E0', 'E1', 'E2', 'E3', 'E4'],
      extraHoras: v(p, 'arq_extra_horas_a3'),
      infraMensal: v(p, 'arq_inf_a3'),
      stack: ['base relacional por unidade', 'aceite por etapa e NCR', 'medicao das quatro esperas', 'servidor com backup e telemetria', 'OPC UA na borda e MQTT/Sparkplug B como namespace unificado', 'pontes para ERP (nivel L4 da ISA-95)'],
      compra: 'o historico que sustenta a garantia, o fluxo fisico e a ponte com o ERP (E0 a E4)',
      resolve: 'M04 nao conformidade com causa, M05 expedicao sem historico, E1 a E4 esperas',
      decisao: 'onde re-layout e onde automatizar, com o custo do registo',
    },
  ]

  const saida = []
  for (const d of defs) {
    const ultimo = d.escopos[d.escopos.length - 1]
    const p2 = { ...p, infra_mensal_e4: { ...p.infra_mensal_e4, valor: d.infraMensal } }
    const extraValor = d.extraHoras * v(p, 'valor_hora_base')
    const extraMes = Math.max(1, Math.ceil(d.extraHoras / v(p, 'equipa_horas_mes')))
    const f = fluxoEscopo(p2, 'realista', ultimo, { capexExtra: { mes: extraMes, valor: extraValor } })
    saida.push({
      id: d.id,
      nome: d.nome,
      escopos: d.escopos,
      stack: d.stack,
      compra: d.compra,
      resolve: d.resolve,
      decisao: d.decisao,
      extraHoras: d.extraHoras,
      extraCusto: arred(extraValor),
      extraMes,
      infraMensal: d.infraMensal,
      infra60Meses: arred(d.infraMensal * v(p, 'horizonte_meses')),
      vpl: f.vpl,
      paybackMeses: f.paybackMeses,
      paybackDescontado: f.paybackDescontado,
      capacidadeDescontada: f.capacidadeDescontada,
      custoDescontado: f.custoDescontado,
      beneficioTotal: f.beneficioTotal,
    })
  }

  /* O incremental: o que a proxima arquitectura compra face a anterior. */
  const incremental = []
  for (let i = 1; i < saida.length; i += 1) {
    const ant = saida[i - 1]
    const atual = saida[i]
    const custoInc = arred(atual.custoDescontado - ant.custoDescontado)
    const vplInc = arred(atual.vpl - ant.vpl)
    incremental.push({
      de: ant.id,
      para: atual.id,
      vplIncremental: vplInc,
      custoIncremental: custoInc,
      roiIncremental: vplInc > 0 ? arred(vplInc / custoInc, 3) : null,
      capacidadeIncremental: arred(atual.capacidadeDescontada - ant.capacidadeDescontada),
    })
  }

  return { cenarios: saida, incremental }
}

/* --------------------------------------------- o mercado com o contexto do motor */

/**
 * O mercado, com o contexto que so o motor sabe calcular (o valor por cliente
 * e por ano). E' o ponto de entrada para quem quer o mercado sem ter de saber
 * como o contexto se monta.
 */
export function mercadoCompleto(p) {
  return mercado(p, { valorClienteAno: valorClienteAno(p) })
}

export { mercado, projecaoMercado, roadmapMercado }

/* -------------------------------- o ponto optimo: procura bayesiana no escopo */

/** Hash estavel de uma chave, para semear o PRNG de cada candidato. */
function hashChave(str) {
  let h = 5381
  for (let i = 0; i < str.length; i += 1) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0
  return h
}

/** Uma copia das premissas com a rampa a zero: e' o caso de o escopo parar. */
function semRampa(p) {
  const q = { ...p }
  for (const k of ['ramp_m1', 'ramp_m2', 'ramp_m3', 'ramp_m4', 'ramp_m5']) {
    q[k] = { ...p[k], valor: 0 }
  }
  return q
}

/**
 * Avalia um candidato (escopo, preco, ritmo) por Monte Carlo.
 *
 * O sorteio cobre o que ainda nao se sabe: o volume, o valor da hora, o
 * retrabalho, o tempo-padrao medido (lacuna M1) e o ritmo real de adopcao.
 * O resultado e' a probabilidade de o cliente pagar o programa em cinco anos
 * e o valor que sobra para quem o vende.
 */
function simularCandidato(p, cand, seed, nSim, horizonte) {
  const rng = prng(seed)
  const e = escopos(p).find((x) => x.id === cand.escopo)
  const valorSkid = valorPorSkid(p, cand.escopo, 'realista')
  const precoSkid = cand.preco.frac * valorSkid

  let sobrevividos = 0
  let vplSoma = 0
  let paybackSoma = 0
  let comPayback = 0

  for (let s = 0; s < nSim; s += 1) {
    const volume = triangular(rng, v(p, 'volume_conserv'), v(p, 'volume_base'), v(p, 'volume_otim'))
    const valorHora = triangular(rng, v(p, 'valor_hora_min'), v(p, 'valor_hora_base'), v(p, 'valor_hora_max'))
    const pct = triangular(rng, v(p, 'retrabalho_pct_min'), v(p, 'retrabalho_pct_base'), v(p, 'retrabalho_pct_max'))
    const corte = triangular(rng, v(p, 'retrabalho_corte_min'), v(p, 'retrabalho_corte_base'), v(p, 'retrabalho_corte_max'))
    const hhAlvo = triangular(rng, v(p, 'bay_hh_alvo_min'), v(p, 'bay_hh_alvo_base'), v(p, 'bay_hh_alvo_max'))
    const ritmo = Math.min(1.2, cand.ritmo.f * (0.85 + 0.3 * rng()))

    const p2 = { ...p }
    p2.volume_base = { ...p.volume_base, valor: volume }
    p2.valor_hora_base = { ...p.valor_hora_base, valor: valorHora }
    p2.retrabalho_pct_base = { ...p.retrabalho_pct_base, valor: pct }
    p2.retrabalho_corte_base = { ...p.retrabalho_corte_base, valor: corte }
    p2.hh_skid_alvo = { ...p.hh_skid_alvo, valor: hhAlvo }
    for (const k of ['ramp_m1', 'ramp_m2', 'ramp_m3', 'ramp_m4', 'ramp_m5']) {
      p2[k] = { ...p[k], valor: Math.min(1, v(p, k) * ritmo) }
    }

    /* O escopo pode nao entrar em uso: nesse caso o CAPEX fica gasto e o
     * beneficio nao vem. E' o risco que o estudo de sistema ja media. */
    const risco = Math.min(0.95, e.riscoBase)
    const parou = rng() < risco
    const p3 = parou ? semRampa(p2) : p2

    const f = fluxoEscopo(p3, 'realista', cand.escopo, { precoSkid })
    const vivo = f.paybackMeses !== null && f.paybackMeses <= horizonte && f.vpl > 0
    if (vivo) {
      sobrevividos += 1
      paybackSoma += f.paybackMeses
      comPayback += 1
    }
    vplSoma += f.vpl
  }

  const pSobrevivencia = sobrevividos / nSim

  /* O valor para quem vende: a margem que o preco gera ao longo de cinco
   * anos, ponderada pela probabilidade de o cliente sobreviver, menos o
   * custo de produto (amortizado pelos clientes do plano) e de aquisicao. */
  const volumeMedio = v(p, 'volume_base')
  const receitaAno = precoSkid * volumeMedio * 12
  const servirAno = v(p, 'mkt_custo_servir_ano')
  const discount = v(p, 'hurdle_base')
  const df = (mes) => Math.pow(1 + taxaMensal(discount), -mes)
  let pv = 0
  for (let a = 1; a <= 5; a += 1) pv += (receitaAno - servirAno) * df(a * 12)

  const clientes = ['mkt_clientes_ano1', 'mkt_clientes_ano2', 'mkt_clientes_ano3', 'mkt_clientes_ano4', 'mkt_clientes_ano5']
    .reduce((s, k) => s + v(p, k), 0)
  const custoProduto = (v(p, 'fase0_horas') + e.horasBuild) * v(p, 'mkt_custo_hora_tw')
  const valorEsperado = pSobrevivencia * pv - custoProduto / clientes - v(p, 'mkt_custo_aquisicao')

  return {
    precoSkid: arred(precoSkid),
    valorPorSkid: arred(valorSkid),
    valorEsperado: arred(valorEsperado),
    pSobrevivencia: arred(pSobrevivencia, 4),
    vplMedio: arred(vplSoma / nSim),
    paybackMedio: comPayback > 0 ? arred(paybackSoma / comPayback, 1) : null,
    pvMargem: arred(pv),
    custoProdutoPorCliente: arred(custoProduto / clientes),
  }
}

/**
 * O ponto otimo do gradiente descendente bayesiano.
 *
 * A decisao: que escopo productizar, a que preco por skid e com que ritmo de
 * adopcao o cliente espera. O objectivo: o programa paga-se no cliente dentro
 * de cinco anos E sobra mais valor para quem o vende.
 *
 * A procura e' uma optimizacao bayesiana discreta: cada candidato e' avaliado
 * por Monte Carlo (com a semente fixa, para ser reproduzivel) e a aquisicao
 * UCB1 volta aos candidatos que a recompensa media sugere. A trilha de
 * aquisicao fica no resultado — e' o caminho que o gradiente percorre.
 */
export function otimoBayesiano(p) {
  const nSim = v(p, 'bay_simulacoes')
  const iteracoes = v(p, 'bay_iteracoes')
  const horizonte = v(p, 'horizonte_meses')

  const precos = [
    { id: 'P20', chave: 'bay_preco_frac_1', frac: v(p, 'bay_preco_frac_1') },
    { id: 'P40', chave: 'bay_preco_frac_2', frac: v(p, 'bay_preco_frac_2') },
    { id: 'P60', chave: 'bay_preco_frac_3', frac: v(p, 'bay_preco_frac_3') },
    { id: 'P80', chave: 'bay_preco_frac_4', frac: v(p, 'bay_preco_frac_4') },
    { id: 'P90', chave: 'bay_preco_frac_5', frac: v(p, 'bay_preco_frac_5') },
    { id: 'P95', chave: 'bay_preco_frac_6', frac: v(p, 'bay_preco_frac_6') },
    { id: 'P99', chave: 'bay_preco_frac_7', frac: v(p, 'bay_preco_frac_7') },
  ]
  const mapaPrecos = {}
  for (const pr of precos) mapaPrecos[pr.id] = pr.chave
  const ritmos = [
    { id: 'lento', f: v(p, 'bay_ritmo_lento') },
    { id: 'base', f: v(p, 'bay_ritmo_base') },
    { id: 'rapido', f: v(p, 'bay_ritmo_rapido') },
  ]

  const candidatos = []
  for (const e of escopos(p)) {
    for (const pr of precos) {
      for (const rt of ritmos) {
        candidatos.push({ id: e.id + '/' + pr.id + '/' + rt.id, escopo: e.id, preco: pr, ritmo: rt })
      }
    }
  }

  const registro = new Map()
  const avaliar = (cand) => {
    const anterior = registro.get(cand.id)
    const n = (anterior ? anterior.avaliacoes : 0) + 1
    const r = simularCandidato(p, cand, hashChave(cand.id) + n * 7919, nSim, horizonte)
    const reg = anterior || { id: cand.id, avaliacoes: 0, valorSoma: 0, pSoma: 0, vplSoma: 0, paybackSoma: 0 }
    reg.avaliacoes += 1
    reg.valorSoma += r.valorEsperado
    reg.pSoma += r.pSobrevivencia
    reg.vplSoma += r.vplMedio
    reg.paybackSoma += r.paybackMedio === null ? 0 : r.paybackMedio
    reg.ultimo = r
    registro.set(cand.id, reg)
    return reg
  }

  /* Fase 1 — varredura: cada candidato e' avaliado uma vez. */
  for (const cand of candidatos) avaliar(cand)

  /* Fase 2 — o gradiente: a aquisicao UCB1 volta aos candidatos que a
   * recompensa media justifica explores melhor. */
  const trilha = []
  for (let i = 0; i < iteracoes; i += 1) {
    const total = [...registro.values()].reduce((s, r) => s + r.avaliacoes, 0)
    let escolhido = null
    let melhorScore = -Infinity
    for (const cand of candidatos) {
      const reg = registro.get(cand.id)
      const media = reg.valorSoma / reg.avaliacoes
      const score = media + Math.sqrt((2 * Math.log(total + 1)) / reg.avaliacoes)
      if (score > melhorScore) {
        melhorScore = score
        escolhido = cand
      }
    }
    const reg = avaliar(escolhido)
    trilha.push({
      passo: i + 1,
      candidato: escolhido.id,
      valorEsperado: reg.ultimo.valorEsperado,
      pSobrevivencia: reg.ultimo.pSobrevivencia,
    })
  }

  const ranking = [...registro.values()]
    .map((reg) => ({
      candidato: reg.id,
      escopo: reg.id.split('/')[0],
      preco: reg.id.split('/')[1],
      ritmo: reg.id.split('/')[2],
      avaliacoes: reg.avaliacoes,
      valorEsperado: arred(reg.valorSoma / reg.avaliacoes),
      pSobrevivencia: arred(reg.pSoma / reg.avaliacoes, 4),
      vplMedio: arred(reg.vplSoma / reg.avaliacoes),
      paybackMedio: arred(reg.paybackSoma / reg.avaliacoes, 1),
      precoSkid: reg.ultimo.precoSkid,
    }))
    .sort((a, b) => b.valorEsperado - a.valorEsperado)

  /* A curva do preco no escopo e ritmo do.optimo: e' a resposta a pergunta
   * "que preco posso cobrar sem matar o cliente". */
  const optimo = ranking[0]
  const curvaPreco = ranking
    .filter((r) => r.escopo === optimo.escopo && r.ritmo === optimo.ritmo)
    .sort((a, b) => a.preco.localeCompare(b.preco))
    .map((r) => ({
      preco: r.preco,
      precoSkid: r.precoSkid,
      valorEsperado: r.valorEsperado,
      pSobrevivencia: r.pSobrevivencia,
    }))

  /* A discriminacao: o que o modelo decide e o que ainda nao decide. O preco
   * separa as opcoes por uma distancia grande; o escopo, nao. E' a medicao do
   * tempo-padrao (lacuna M1) que fecha essa ultima distorca. */
  const porPreco = {}
  for (const r of ranking) {
    if (!porPreco[r.preco] || r.valorEsperado > porPreco[r.preco].valorEsperado) {
      porPreco[r.preco] = { preco: r.preco, candidato: r.candidato, valorEsperado: r.valorEsperado, pSobrevivencia: r.pSobrevivencia }
    }
  }
  const porEscopo = {}
  for (const r of ranking) {
    if (!porEscopo[r.escopo] || r.valorEsperado > porEscopo[r.escopo].valorEsperado) {
      porEscopo[r.escopo] = { escopo: r.escopo, candidato: r.candidato, valorEsperado: r.valorEsperado, pSobrevivencia: r.pSobrevivencia }
    }
  }
  const listaPreco = Object.values(porPreco).sort((a, b) => a.preco.localeCompare(b.preco))
  const listaEscopo = Object.values(porEscopo).sort((a, b) => a.escopo.localeCompare(b.escopo))
  const valoresPreco = listaPreco.map((x) => x.valorEsperado)
  const valoresEscopo = listaEscopo.map((x) => x.valorEsperado)
  const top5 = ranking.slice(0, 5)
  const amplitudeTop5 = top5[0].valorEsperado - top5[top5.length - 1].valorEsperado

  return {
    candidatos: candidatos.length,
    simulacoesPorCandidato: nSim,
    iteracoesAquisicao: iteracoes,
    mapaPrecos,
    optimo,
    ranking,
    curvaPreco,
    destaque: {
      porPreco: listaPreco,
      porEscopo: listaEscopo,
      amplitudePreco: arred(Math.max(...valoresPreco) - Math.min(...valoresPreco)),
      amplitudeEscopo: arred(Math.max(...valoresEscopo) - Math.min(...valoresEscopo)),
      amplitudeTop5: arred(amplitudeTop5),
      separacaoTop5Pct: arred(amplitudeTop5 / Math.abs(top5[0].valorEsperado), 4),
      amplitudeTop3Escopo: arred((() => {
        const tres = [...listaEscopo].sort((a, b) => b.valorEsperado - a.valorEsperado).slice(0, 3)
        return tres[0].valorEsperado - tres[2].valorEsperado
      })()),
    },
    trilha,
  }
}

/* ------------------------------------------------------------- orquestracao */

export function correrModelo(p) {
  const mkt = mercadoCompleto(p)
  const bayes = otimoBayesiano(p)
  const fracaoOtima = v(p, bayes.mapaPrecos[bayes.optimo.preco])
  return {
    gerado_por: 'docs/solucao/modelo/calcular.mjs',
    fonte: 'docs/solucao/modelo/premissas.csv',
    horizonteMeses: v(p, 'horizonte_meses'),
    cenarios: cenarios(p),
    capacidade: capacidade(p),
    reconciliacao: reconciliar(p),
    curvaVolume: curvaVolume(p),
    cadeia: cadeia(p),
    kpis: kpis(p),
    escopos: escopos(p),
    faseZero: {
      horas: v(p, 'fase0_horas'),
      meses: v(p, 'fase0_meses'),
      custo: arred(v(p, 'fase0_horas') * v(p, 'fase0_custo_hora')),
      custoMensal: arred((v(p, 'fase0_horas') * v(p, 'fase0_custo_hora')) / v(p, 'fase0_meses')),
    },
    fluxosEscopo: ['E0', 'E1', 'E2', 'E3', 'E4'].reduce((acc, id) => {
      acc[id] = ['pessimista', 'realista', 'optimista'].reduce((a, cen) => {
        a[cen] = fluxoEscopo(p, cen, id)
        return a
      }, {})
      return acc
    }, {}),
    riscoRetorno: riscoRetorno(p),
    cronometragem: cenarioCronometragem(p),
    quebraEven: quebraEven(p),
    infraSimulacao: infraSimulacao(p),
    tensao: tensao(p),
    pontosOptimizacao: pontosOptimizacao(),
    arquitetura: arquitetura(p),
    mercado: mkt,
    projecaoMercado: projecaoMercado(p, mkt),
    projecaoMercadoOtimo: projecaoMercado(p, mkt, fracaoOtima),
    roadmapMercado: roadmapMercado(p, mkt),
    otimoBayesiano: bayes,
    sensibilidade: sensibilidade(p),
    monteCarlo: monteCarlo(p),
    portoes: portoes(p),
    premissasChave: Object.keys(p)
      .filter((k) => ['valor_hora_base', 'volume_base', 'hurdle_base', 'horizonte_meses', 'mc_seed'].includes(k))
      .map((k) => ({ chave: k, valor: p[k].valor, selo: p[k].selo, fonte: p[k].fonte })),
  }
}

/* --------------------------------------------------------------------- execucao */

if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  const p = lerPremissas(join(aqui, 'premissas.csv'))
  const resultado = correrModelo(p)
  const saida = JSON.stringify(resultado, null, 2) + '\n'
  const destino = join(aqui, 'resultados.json')
  if (process.argv.includes('--check')) {
    if (!existsSync(destino)) {
      console.error('FALHA: resultados.json nao existe — correr o modelo')
      process.exit(1)
    }
    /* Compara conteudo, nao bytes: num checkout Windows com core.autocrlf=true o
     * ficheiro vem com CRLF e o portao estaria a medir o sistema de ficheiros, nao
     * o modelo. O mesmo cuidado que o portao do indice tem. */
    const atual = readFileSync(destino, 'utf8').replace(/\r\n/g, '\n')
    if (atual !== saida) {
      console.error('FALHA: resultados.json esta desatualizado face a premissas.csv')
      console.error('       correr: node docs/solucao/modelo/calcular.mjs')
      process.exit(1)
    }
    console.log('modelo: resultados.json em sintonia com as premissas')
    process.exit(0)
  }
  writeFileSync(destino, saida, 'utf8')
  console.log('modelo: escrito ' + destino)
  for (const [nome, c] of Object.entries(resultado.cenarios)) {
    console.log(
      '  ' + nome.padEnd(12) +
      ' VPL R$ ' + String(c.vpl).padStart(12) +
      '  payback ' + (c.paybackMeses === null ? 'n/a' : c.paybackMeses + ' m') +
      '  acumulado 60 m R$ ' + String(c.liquidoNoMes60).padStart(12)
    )
  }
}
