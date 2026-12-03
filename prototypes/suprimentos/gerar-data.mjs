/* Gera prototypes/suprimentos/data.js a partir de docs/datasets/*.csv.
   Uso: node prototypes/suprimentos/gerar-data.mjs
   Contrato: os CSV sao a fonte; este ficheiro e so o formato consumido pelo
   prototipo (window.SUPRIMENTOS_DATA). Nenhuma rede, nenhuma dependencia.
   O metodo (a cadeia de 14 etapas, o roteiro R1/R2, as areas) nao vive aqui:
   vive em app.js, com a fonte citada — como em prototypes/plano/app.js.     */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const aqui = dirname(fileURLToPath(import.meta.url))
/* Os CSV sao a fonte. Por omissao vivem em docs/datasets/ (repo); com argumento,
   o caminho e resolvido a partir da pasta do script (pacote de entrega: dados/). */
const datasets = process.argv[2] ? resolve(aqui, process.argv[2]) : resolve(aqui, '..', '..', 'docs', 'datasets')

function csv(nome) {
  const bruto = readFileSync(resolve(datasets, nome), 'utf8')
  const linhas = bruto.split(/\r?\n/).filter((l) => l.trim() !== '' && !l.startsWith('#'))
  const cabecalho = linhas[0].split(',').map((c) => c.trim())
  return linhas.slice(1).map((l) => {
    const campos = l.split(',').map((c) => c.trim())
    const o = {}
    cabecalho.forEach((c, i) => { o[c] = campos[i] === undefined ? '' : campos[i] })
    return o
  })
}

function num(v) { const n = Number(v); return Number.isFinite(n) ? n : 0 }

const orders = csv('ordens.csv').map((o) => ({
  order_id: o.order_id,
  cliente: o.cliente,
  modelo: o.modelo,
  equipment: o.equipment,
  hours: num(o.hours),
  priority: o.priority,
  kit_confirmed: o.kit_confirmed === 'true',
  date_entered: o.date_entered,
  due_date: o.due_date,
  status: o.status,
  etapa_atual: o.etapa_atual,
  valor_estimado_brl: num(o.valor_estimado_brl),
}))

const capacity = csv('capacidade.csv').map((c) => ({
  date: c.date,
  montador: c.montador,
  horas_disponiveis: num(c.horas_disponiveis),
  horas_usadas: num(c.horas_usadas),
  turno: c.turno,
}))

const timesheets = csv('apontamentos.csv').map((t) => ({
  order_id: t.order_id,
  etapa: t.etapa,
  montador: t.montador,
  data: t.data,
  minutos_realizados: num(t.minutos_realizados),
  minutos_padrao: num(t.minutos_padrao),
  status: t.status,
  notas: t.notas,
}))

const standard_times = csv('tempos_padrao.csv').map((t) => ({
  modelo: t.modelo,
  etapa: t.etapa,
  minutos_padrao: num(t.minutos_padrao),
  n_amostras: num(t.n_amostras),
  desvio_padrao: num(t.desvio_padrao),
  min: num(t.min),
  max: num(t.max),
}))

const materials = csv('materiais.csv').map((m) => ({
  sku: m.sku,
  descricao: m.descricao,
  fornecedor: m.fornecedor,
  lead_time_dias: num(m.lead_time_dias),
  estoque_atual: num(m.estoque_atual),
  consumo_por_skid: num(m.consumo_por_skid),
  criticidade: m.criticidade,
  modelo: m.modelo || 'TODOS',
}))

const installations = csv('instalacoes.csv').map((i) => ({
  cliente: i.cliente,
  uf: i.uf,
  cidade: i.cidade,
  tipo_instalacao: i.tipo_instalacao,
  equipamentos: i.equipamentos,
  skids: num(i.skids),
  janela_instalacao_dias: num(i.janela_instalacao_dias),
  equipa_instalacao: i.equipa_instalacao,
  status_instalacao: i.status_instalacao,
}))

/* "hoje" do cenario: o primeiro dia com capacidade e sem horas registadas
   (a fronteira entre o passado medido e o horizonte planeado). */
const dias = [...new Set(capacity.map((c) => c.date))].sort()
const usadoPorDia = {}
capacity.forEach((c) => { usadoPorDia[c.date] = (usadoPorDia[c.date] || 0) + c.horas_usadas })
const comUso = dias.filter((d) => usadoPorDia[d] > 0)
const ref = comUso.length ? dias[dias.indexOf(comUso[comUso.length - 1]) + 1] || dias[0] : dias[0]

const data = {
  meta: {
    reference_date: ref,
    rate_hour: 78,
    synthetic: true,
    notice: 'DADOS SINTETICOS — DEMO — nao usar em producao',
    source: 'docs/datasets/*.csv',
  },
  orders, capacity, timesheets, standard_times, materials, installations,
}

const banner = '/* Gerado por prototypes/suprimentos/gerar-data.mjs — nao editar a mao.\n   Fonte: docs/datasets/*.csv (dados sinteticos, DEMO). */\n'
writeFileSync(resolve(aqui, 'data.js'), banner + 'window.SUPRIMENTOS_DATA = ' + JSON.stringify(data, null, 2) + ';\n', 'utf8')

console.log('data.js gerado:', {
  reference_date: ref,
  orders: orders.length,
  capacity: capacity.length,
  timesheets: timesheets.length,
  standard_times: standard_times.length,
  materials: materials.length,
  installations: installations.length,
})
