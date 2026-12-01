/* Mercado e crescimento — a lente de fora do programa.
 *
 * O motor mede o que o programa vale dentro de uma oficina. Este modulo mede
 * a mesma coisa vista de fora: quantas unidades industriais podem beneficio
 * dele, quanto vale esse beneficio no Brasil, e quanto o dono consegue
 * capturar em cinco anos.
 *
 * Sem rede e sem dependencia. Os números externos vivem em premissas.csv, com
 * selo e fonte. O que não tem fonte pública fica declarado como lacuna e
 * aparece como curva — nunca como número fechado.
 *
 * Os valores que dependem do motor (quanto vale o programa para uma oficina,
 * por escopo) são calculados em calcular.mjs e chegam aqui em ctx: assim este
 * modulo não depende do motor e o motor não depende deste modulo.
 */

import { arred } from './nucleo.mjs'

const v = (p, k) => p[k].valor

/* ---------------------------------------------- o tamanho do mercado */

export function mercado(p, ctx) {
  const universo = v(p, 'mkt_unidades_5pessoas')
  const empresas = v(p, 'mkt_empresas_industriais')
  const fatia = v(p, 'mkt_fatia_segmento')
  const fx = v(p, 'fx_usdbrl')
  const valor = ctx.valorClienteAno

  /* A curva do dado que não tem fonte pública: que fatia do universo
   * industrial brasileiro fabrica sob encomenda. O dono fixa o ponto; o
   * modelo mostra o que cada ponto significa. */
  const curvaFatia = [0.10, 0.20, 0.30].map((f) => ({
    fatia: f,
    clientes: arred(universo * f),
    valorPorAno: arred(universo * f * valor.realista),
  }))

  const topDown = [
    {
      id: 'automacao-br',
      nome: 'Controlo industrial e automação de fabrica no Brasil',
      usdMilhoes: v(p, 'mkt_automacao_br_usd'),
      brlMilhoes: arred(v(p, 'mkt_automacao_br_usd') * fx),
      cagr: v(p, 'mkt_automacao_br_cagr'),
      ano: 2025,
      fonte: 'MarketsandMarkets — Brazil Industrial Control & Factory Automation 2025-2030',
    },
    {
      id: 'mes-br',
      nome: 'Manufacturing Execution Systems no Brasil',
      usdMilhoes: v(p, 'mkt_mes_br_usd'),
      brlMilhoes: arred(v(p, 'mkt_mes_br_usd') * fx),
      cagr: v(p, 'mkt_mes_br_cagr'),
      ano: 2025,
      fonte: 'Reed Intelligence — Brazil Manufacturing Execution Systems Market 2026-2034',
    },
    {
      id: 'aps-global',
      nome: 'Advanced Planning & Scheduling (referência global)',
      usdMilhoes: v(p, 'mkt_aps_global_usd'),
      brlMilhoes: arred(v(p, 'mkt_aps_global_usd') * fx),
      cagr: v(p, 'mkt_aps_global_cagr'),
      ano: 2025,
      fonte: 'Valuemarketresearch — Advanced Planning & Scheduling Software Market 2026-2034',
    },
  ]

  return {
    universo: {
      unidadesLocais: universo,
      empresas,
      nota: 'unidades locais industriais com 5 ou mais pessoas ocupadas (IBGE PIA 2024)',
    },
    penetracaoDigital: {
      peloMenosUma: v(p, 'mkt_cnia_um'),
      dezOuMais: v(p, 'mkt_cnia_dez'),
      nota: 'industrias brasileiras por numero de tecnologias digitais em uso (CNI, edicao abril/2022)',
    },
    referenciaOperacional: {
      melhoriaLighthouse: v(p, 'mkt_lighthouse'),
      nota: 'melhoria média em custo de conversão, tempos de ciclo e taxas de defeito nos faróis (WEF GLN 2025)',
    },
    valorPorClienteAno: valor,
    tam: {
      clientes: universo,
      valorPorAno: arred(universo * valor.realista),
      leitura: 'tecto aritmético: toda a base industrial com 5+ pessoas a correr o programa ao valor medido no âncora',
    },
    sam: {
      clientes: arred(universo * fatia),
      valorPorAno: arred(universo * fatia * valor.realista),
      fatia,
      leitura: 'a fatia que fabrica sob encomenda — o dado que o dono tem de fixar',
    },
    curvaFatia,
    topDown,
  }
}

/* --------------------------------------- o caminho de cinco anos */

export function projecaoMercado(p, m, capturaEscolhida) {
  const clientesPorAno = [
    v(p, 'mkt_clientes_ano1'),
    v(p, 'mkt_clientes_ano2'),
    v(p, 'mkt_clientes_ano3'),
    v(p, 'mkt_clientes_ano4'),
    v(p, 'mkt_clientes_ano5'),
  ]
  const valor = m.valorPorClienteAno.realista
  const captura = capturaEscolhida === undefined ? v(p, 'mkt_preco_captura') : capturaEscolhida
  const discount = v(p, 'hurdle_base')
  const df = (mes) => Math.pow(1 + Math.pow(1 + discount, 1 / 12) - 1, -mes)

  const anos = []
  let acumulado = 0
  let pvReceita = 0
  for (let ano = 1; ano <= 5; ano += 1) {
    const novos = clientesPorAno[ano - 1]
    acumulado += novos
    const valorCriado = acumulado * valor
    const receita = valorCriado * captura
    pvReceita += receita * df(ano * 12)
    anos.push({
      ano,
      clientesNovos: novos,
      clientesAtivos: acumulado,
      valorCriadoPorAno: arred(valorCriado),
      receitaPorAno: arred(receita),
      parteDoSam: m.sam.clientes > 0 ? arred(acumulado / m.sam.clientes, 6) : null,
      pvReceitaAcumulada: arred(pvReceita),
    })
  }

  const ultimo = anos[anos.length - 1]
  return {
    anos,
    clientesPrevistos: acumulado,
    valorCriadoNoAno5: ultimo.valorCriadoPorAno,
    receitaNoAno5: ultimo.receitaPorAno,
    parteDoSamNoAno5: ultimo.parteDoSam,
    pvReceitaCincoAnos: arred(pvReceita),
    captura,
  }
}

/* ------------------------------------------- o caminho com as measuras */

export function roadmapMercado(p, m) {
  const proj = projecaoMercado(p, m)
  return [
    {
      ano: 1,
      objetivo: 'Provar o programa num segundo sítio e fechar o preço',
      escopo: 'E0',
      oQueMedir: ['M01 lista de insumos', 'M02 retrabalho por falta de material', 'horas reais por skid contra o tempo-padrão'],
      portao: 'tempo real por skid medido em dois sítios antes de vender a terceiros',
      desbloqueia: 'E1, se a medição confirmar a poupanca de horas',
      clientesPrevistos: proj.anos[0].clientesNovos,
    },
    {
      ano: 2,
      objetivo: 'Tornar o registo parte do dia a dia e mostrar a data prometida',
      escopo: 'E1',
      oQueMedir: ['M03 alocação externa', 'M06 promessa com base de capacidade', 'K6 pessoas a marcar registo'],
      portao: 'K6 acima de 1 justifica a infra-estrutura dedicada (I2)',
      desbloqueia: 'E2, se a promessa de data for cumprida em 95% das ordens',
      clientesPrevistos: proj.anos[1].clientesNovos,
    },
    {
      ano: 3,
      objetivo: 'Sustentar a garantia com histórico e recuperar retrabalho',
      escopo: 'E2',
      oQueMedir: ['M04 não conformidade com causa', 'M05 expedição com histórico completo', 'esperas E1 a E4 (primeira medição)'],
      portao: 'média das quatro esperas por área — o dado que decide o re-layout (E3)',
      desbloqueia: 'E3 ou o investimento em automação, conforme o que a espera mostrar',
      clientesPrevistos: proj.anos[2].clientesNovos,
    },
    {
      ano: 4,
      objetivo: 'Medir o layout físico e escolher a próxima tecnologia',
      escopo: 'E3',
      oQueMedir: ['O6 decomposição da folga de 15%', 'tempo-distância entre áreas', 'ocupação útil por área'],
      portao: 'volume sustentado acima do tecto atual justifica a célula robotizada',
      desbloqueia: 'célula robotizada ou ERP, pelo portão de volume do modelo',
      clientesPrevistos: proj.anos[3].clientesNovos,
    },
    {
      ano: 5,
      objetivo: 'Escalar o produto: múltiplas unidades, infra e reinvestimento',
      escopo: 'E4',
      oQueMedir: ['K6 acima de 1 em três clientes seguidos', 'tempo de resposta do registo', 'custo de servir por cliente por ano'],
      portao: 'margem por cliente acima do custo de servir em três clientes seguidos',
      desbloqueia: 'reinvestimento no próprio produto (o que se mede é o que se replica)',
      clientesPrevistos: proj.anos[4].clientesNovos,
    },
  ]
}
