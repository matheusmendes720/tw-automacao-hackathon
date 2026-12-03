#!/usr/bin/env node
/* Portão da versão pré-banca do pitch.
 *
 * O deck e o guião saem para o palco sem revisão humana possível: o que estiver
 * no ecrã tem de estar certo à primeira. Este portão confere mecanicamente:
 *
 *   - a estrutura: sete lâminas, sete blocos de fala, janelas contíguas em 4:00;
 *   - a legibilidade: nenhum texto abaixo de 20 px, o laranja em três papéis e só;
 *   - a honestidade: a captura da lâmina 5 é real, o "∝" não existe, o
 *     vocabulário proibido (§9.2 da síntese) não aparece e o cliente nunca é nomeado;
 *   - a aritmética: os números impressos e os falados estão nas fontes do repo.
 *
 * Uso:  node scripts/validar-pre-banca.mjs
 * Sai com 1 se houver um problema.
 */

import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
export const RAIZ = resolve(aqui, '..')

/* O orçamento do pitch: 145 palavras/min, 4:00 de palco, 580 palavras de tecto. */
export const PPM = 145
export const TOTAL_PALCO = 240
export const TETO_PALAVRAS = 580
export const INSERT_S = 25
/* O insert do app: o ecrã do protótipo mobile, que abre logo depois de
   anunciar a solucao. Corre por baixo da fala, como o outro. */
export const INSERT_APP_S = 28
/* A fala tem de ocupar pelo menos 85% do tecto da lâmina: abaixo disso o slide
 * fica sem fala e o pitch encolhe. */
export const MINIMO_LAMINA = 0.85

/* Tecto de palavras visíveis por lâmina, depois de tirar o rodapé e o texto
 * alternativo das imagens (que não se vêem no ecrã). */
export const LIMITES_LAMINA = { 1: 45, 2: 125, 3: 165, 4: 170, 5: 130, 6: 120, 7: 195 }

/* A reserva do kit Anatomy: uma pagina fora do ecrã, para os tres minutos de
 * perguntas. O tecto e mais folgado que o das laminas: uma reserva le-se, nao
 * se fala. */
export const LIMITES_RESERVA = { 1: 175 }

/* O laranja entra em três papéis e só (backend-pitch §5.10): a marca no título,
 * o dado que é nosso, e a luz do registo medido. */
export const PAPEIS_LARANJA = {
  marca: ['h1 em'],
  dado: ['.num b', '.heroi b'],
  luz: ['.kpi'],
}

/* Vocabulário que fica de fora em qualquer cenário (síntese §9.2). */
export const PROIBIDOS = [
  { re: /\btempo real\b/i, oQue: '"tempo real"' },
  { re: /\bIoT\b/, oQue: '"IoT"' },
  { re: /\bdashboard\b/i, oQue: '"dashboard"' },
  { re: /\btelemetria\b/i, oQue: '"telemetria"' },
  { re: /\bERP\b/i, oQue: 'o ERP' },
  { re: /substituir (uma|a) pessoa/i, oQue: '"substituir uma pessoa"' },
]

/* Identificadores que não podem estar num artefacto publicado: o publicador
 * serve o deck tal e qual, sem sanitizar. */
export const IDENTIFICADORES = [
  { re: /TW Automa[cç][aã]o/i, oQue: 'o nome do cliente' },
  { re: /\bTW\b/, oQue: 'a sigla do cliente' },
  { re: /11\.609\.786/, oQue: 'o CNPJ do cliente' },
  { re: /Lauro de Freitas/i, oQue: 'a cidade do cliente' },
  { re: /2731-7\/00/, oQue: 'a atividade principal do cliente' },
  { re: /JUCEB/i, oQue: 'o registo societário do cliente' },
  { re: /5\.1\.f/, oQue: 'a cláusula de sigilo' },
  { re: /docs\//, oQue: 'um caminho interno de documentação' },
  { re: /apps\//, oQue: 'um caminho interno de código' },
  { re: /prototypes\//, oQue: 'um caminho interno de protótipo' },
]

/* De onde vem cada número do palco. Um número que não esteja aqui é um número
 * inventado, e o portão falha. */
export const FONTES_DECK = [
  'docs/solucao/business-case.md',
  'docs/solucao/slide6-roteiro.md',
  'docs/solucao/resumo-solucao.md',
  'docs/pesquisa/normas-sst-ergonomia-qualidade.md',
  'docs/knowledge-base/relatorio-ciclo-os.html',
  'docs/pitch/figura-s6.html',
]
export const FONTES_GUIAO = [...FONTES_DECK, 'docs/pitch/roteiro-4min.md', 'docs/pitch/b-roll-pauta-5min.md']

/* A reserva fala do kit Anatomy: os numeros dela saem do dossie do kit. */
export const FONTES_RESERVA = [...FONTES_DECK, 'docs/pitch/anatomia-3d.md']

/* Números que são da estrutura do próprio deck: paginação, data da apresentação
 * e marcadores de lista. Tudo o resto tem de vir de uma fonte. */
export const NUMEROS_ESTRUTURAIS = new Set([
  '00', '01', '02', '03', '04', '05', '06', '07', '12', '2026',
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
])

/* -------------------------------------------------------------- utilitários */

export function contarPalavras(texto) {
  if (!texto) return 0
  return texto.split(/\s+/).filter((t) => /[\p{L}\p{N}]/u.test(t)).length
}

export function textoVisivel(html) {
  return html
    .replace(/<div class="rodape">[\s\S]*?<\/div>/g, ' ')
    .replace(/\salt="[^"]*"/g, ' ')
    .replace(/\sstyle="[^"]*"/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/g, ' ')
}

export function laminasDoDeck(html) {
  const partes = html.split(/<section class="slide">/).slice(1)
  return partes.map((p) => {
    const fim = p.indexOf('</section>')
    return fim === -1 ? p : p.slice(0, fim)
  })
}

/* A reserva: a pagina do kit Anatomy que fica depois da septima lamina.
 * E uma "slide reserva": o seletor e diferente do das laminas, para o portao
 * contar sete e nao oito. */
export function reservasDoDeck(html) {
  const partes = html.split(/<section class="slide reserva">/).slice(1)
  return partes.map((p) => {
    const fim = p.indexOf('</section>')
    return fim === -1 ? p : p.slice(0, fim)
  })
}

/* O catalogo do kit Anatomy: a fonte da orientacao de cada peca. A reserva
 * declara a orientacao; o catalogo diz qual e. */
export function catalogoDoKit(raiz = RAIZ) {
  const p = join(raiz, 'docs', 'pitch', 'cena', 'anatomia-modelos.js')
  if (!existsSync(p)) return null
  const txt = readFileSync(p, 'utf8')
  const i = txt.indexOf('{')
  const j = txt.lastIndexOf('}')
  if (i < 0 || j <= i) return null
  try {
    return JSON.parse(txt.slice(i, j + 1))
  } catch {
    return null
  }
}

/* Sem acentos e em minusculas: o deck escreve "Secção" e o catalogo
 * "Secao" — a comparacao nao pode falhar por causa de um acento. */
export function semAcentos(s) {
  let out = ''
  for (const ch of String(s).normalize('NFD')) {
    const cp = ch.codePointAt(0)
    if (cp < 0x300 || cp > 0x36f) out += ch
  }
  return out.toLowerCase()
}

/* As placas da reserva: uma por peca do kit, pela ordem do catalogo. */
export function placasDaReserva(reserva) {
  return reserva
    .split('<div class="peca">')
    .slice(1)
    .map((c) => c.split('</div>')[0])
}

export function cssDoDeck(html) {
  const m = html.match(/<style>([\s\S]*?)<\/style>/)
  return m ? m[1] : ''
}

export function regras(css) {
  const out = []
  const re = /([^{}]+)\{([^{}]*)\}/g
  let m
  while ((m = re.exec(css))) out.push({ seletor: m[1].trim().replace(/\s+/g, ' '), corpo: m[2] })
  return out
}

/* Os tamanhos de tipo: o que o projector mostra. Tudo o que for menor do que
 * 20 px é a primeira coisa a desaparecer — e as ressalvas são as primeiras. */
export function tamanhosDeFonte(css) {
  const out = []
  for (const r of regras(css)) {
    for (const d of r.corpo.split(';')) {
      const fonte = d.match(/^\s*font\s*:\s*(.+)$/i) || d.match(/^\s*font-size\s*:\s*(.+)$/i)
      if (!fonte) continue
      const px = fonte[1].match(/(\d+(?:\.\d+)?)px/)
      if (px) out.push({ seletor: r.seletor, tamanho: Number(px[1]), declaracao: d.trim() })
    }
  }
  return out
}

export function seletoresLaranja(css) {
  return regras(css).filter((r) => /var\(--tw\)/.test(r.corpo)).map((r) => r.seletor)
}

/* --------------------------------------------------------------- números */

export function numerosDoTexto(texto) {
  const out = []
  const limpo = (texto || '').replace(/https?:\/\/\S+/g, ' ')
  for (const m of limpo.matchAll(/\d+(?:[.,]\d+)*/g)) {
    const digitos = m[0].replace(/[.,]/g, '')
    if (digitos.length < 2) continue
    out.push({ cru: m[0], digitos })
  }
  return out
}

export function numerosConhecidos(caminhos, raiz = RAIZ) {
  const set = new Set()
  for (const c of caminhos) {
    const p = join(raiz, c)
    if (!existsSync(p)) continue
    const txt = readFileSync(p, 'utf8')
    for (const m of txt.matchAll(/\d+(?:[.,]\d+)*/g)) set.add(m[0].replace(/[.,]/g, ''))
  }
  return set
}

export function numerosSemFonte(texto, conhecidos, estruturais = NUMEROS_ESTRUTURAIS) {
  return numerosDoTexto(texto).filter((n) => !estruturais.has(n.digitos) && !conhecidos.has(n.digitos))
}

/* ------------------------------------------------------------- guião */

export const CABECALHO_LAMINA =
  /^###\s+(\d+)\s+·\s+(.+?)\s+—\s+(\d+):(\d\d)–(\d+):(\d\d)\s+·\s+(\d+)\s+s de fala\s+·\s+(\d+)\s+palavras(\s+·\s+insert de\s+(\d+)\s+s)?\s*$/gm

export function laminasDoGuiao(texto) {
  const out = []
  for (const m of texto.matchAll(CABECALHO_LAMINA)) {
    const corpo = texto.slice(m.index + m[0].length)
    const fim = corpo.search(/^###\s|^##\s/m)
    const bloco = fim === -1 ? corpo : corpo.slice(0, fim)
    const fala = bloco
      .split('\n')
      .filter((l) => l.trim().startsWith('>'))
      .map((l) => l.replace(/^\s*>\s?/, ''))
      .join(' ')
    out.push({
      n: Number(m[1]),
      titulo: m[2],
      deMin: Number(m[3]) * 60 + Number(m[4]),
      aMin: Number(m[5]) * 60 + Number(m[6]),
      segundos: Number(m[7]),
      tecto: Number(m[8]),
      insert: m[10] ? Number(m[10]) : 0,
      fala,
      palavras: contarPalavras(fala),
    })
  }
  return out
}

/* Os planos do insert e as suas durações (a soma é conferida). */
export function planosDe(texto) {
  const out = []
  for (const l of texto.split('\n')) {
    if (!/^\|\s*BN-\d\d/.test(l)) continue
    const celulas = l.split('|').map((c) => c.trim()).filter(Boolean)
    const dur = celulas.map((c) => c.match(/^(\d+)\s*s$/)).find(Boolean)
    if (!dur) continue
    out.push({ id: celulas[0], dur: Number(dur[1]) })
  }
  return out
}

/* -------------------------------------------------------------- verificações */

export function verificarDeck(html, { raiz = RAIZ, versionados = null } = {}) {
  const problemas = []
  const ok = []
  const add = (cond, msg) => (cond ? ok.push(msg) : problemas.push(msg))
  const laminas = laminasDoDeck(html)
  const css = cssDoDeck(html)

  add(laminas.length === 7, `o deck tem sete lâminas (tem ${laminas.length})`)

  /* 1. legibilidade: nada abaixo de 20 px */
  const pequenos = tamanhosDeFonte(css).filter((t) => t.tamanho < 20)
  add(
    pequenos.length === 0,
    `nenhum texto abaixo de 20 px${pequenos.length ? ': ' + pequenos.map((p) => p.seletor + ' ' + p.tamanho + 'px').join(', ') : ''}`,
  )

  /* 2. o laranja em três papéis e só */
  const laranja = seletoresLaranja(css)
  const permitidos = new Set(Object.values(PAPEIS_LARANJA).flat())
  const fora = laranja.filter((s) => !permitidos.has(s))
  add(fora.length === 0, `o laranja só entra nos três papéis${fora.length ? ': ' + fora.join(', ') : ''}`)
  for (const [papel, sels] of Object.entries(PAPEIS_LARANJA)) {
    add(sels.some((s) => laranja.includes(s)), `o papel «${papel}» usa o laranja`)
  }

  /* 3. um número herói a 64 px e três de apoio a 28 px */
  const grandes = tamanhosDeFonte(css).filter((t) => t.tamanho >= 60 && /\b(num|heroi)\b/.test(t.seletor))
  add(
    grandes.length === 1 && grandes[0].seletor === '.heroi b' && grandes[0].tamanho === 64,
    `um número herói a 64 px, e só um (${grandes.map((g) => g.seletor + ' ' + g.tamanho + 'px').join(', ') || 'nenhum'})`,
  )
  const apoio = tamanhosDeFonte(css).find((t) => t.seletor === '.num b')
  add(Boolean(apoio) && apoio.tamanho === 28, `os números de apoio a 28 px${apoio ? '' : ' (não há)'}`)
  add((html.match(/class="heroi"/g) || []).length === 1, 'a lâmina do negócio tem um número herói')

  /* 4. sem pseudo-fórmula e sem vocabulário proibido */
  add(!html.includes('∝'), 'sem a pseudo-fórmula ∝')
  for (const p of PROIBIDOS) add(!p.re.test(html), `sem ${p.oQue}`)
  for (const i of IDENTIFICADORES) add(!i.re.test(html), `sem ${i.oQue}`)

  /* 5. as lâminas numeradas */
  const paginas = laminas.map((l) => {
    const m = l.match(/class="dir">([^<]+)</)
    return m ? m[1].trim() : ''
  })
  add(
    paginas.every((n, i) => n === String(i + 1).padStart(2, '0') + ' / 07'),
    `as lâminas estão numeradas de 01 a 07 (${paginas.join(' · ')})`,
  )

  /* 6. a lâmina 5 mostra o protótipo a correr */
  const l5 = laminas[4] || ''
  const captura = l5.match(/src="(capturas\/[^"]+)"/)
  add(Boolean(captura), 'a lâmina do protótipo mostra uma captura')
  if (captura) {
    const p = ('docs/pitch/' + captura[1]).replace(/\\/g, '/')
    add(existsSync(join(raiz, p)), `a captura existe no repo (${p})`)
    if (versionados) add(versionados.has(p), `a captura está versionada (${p})`)
    const alt = l5.match(/<img[^>]+alt="([^"]*)"/)
    add(Boolean(alt && alt[1].trim().length > 10), 'a captura tem texto alternativo')
  }
  add(!l5.includes('il-d-prototipo'), 'a lâmina do protótipo já não leva a ilustração antiga')

  /* 7. a lâmina 3 enumera os quatro lugares */
  const l3 = laminas[2] || ''
  const t3 = textoVisivel(l3).toLowerCase()
  for (const lugar of ['papel', 'caderno', 'planilha', 'e-mail']) {
    add(t3.includes(lugar), `a lâmina do hoje enumera «${lugar}»`)
  }
  add(!/0\s*→\s*9/.test(l3), 'o KPI das etapas registadas saiu da lâmina do hoje')

  /* 8. a lâmina 4 leva o KPI e as cinco saídas */
  const l4 = laminas[3] || ''
  const t4 = textoVisivel(l4)
  add(/34,5/.test(t4) && /23,2/.test(t4), 'a lâmina da solução imprime o tempo-padrão')
  add(/−33\s*%/.test(t4), 'a lâmina da solução imprime −33 % ao lado do KPI')
  add(/0\s*→\s*9/.test(t4), 'a lâmina da solução traz o KPI das etapas registadas')
  add(/cinco saídas/i.test(t4), 'a lâmina da solução diz cinco saídas')

  /* 9. a lâmina 7 tem a condição de saída e o contacto */
  const l7 = laminas[6] || ''
  const t7 = textoVisivel(l7).replace(/\s+/g, ' ')
  add(
    /se o montador não marcar sozinho, o piloto para/i.test(t7),
    'a lâmina do pedido tem a condição de saída',
  )
  add(/https?:\/\/\S+|\S+@\S+\.\S+/.test(t7), 'a lâmina do pedido tem contacto')

  /* 10. o tecto de palavras por lâmina */
  for (let i = 0; i < laminas.length; i++) {
    const n = contarPalavras(textoVisivel(laminas[i]))
    const tecto = LIMITES_LAMINA[i + 1] || 999
    add(n <= tecto, `a lâmina ${i + 1} tem ${n} palavras visíveis (tecto ${tecto})`)
  }

  /* 11. os números impressos estão nas fontes */
  const conhecidos = numerosConhecidos(FONTES_DECK, raiz)
  for (let i = 0; i < laminas.length; i++) {
    const sem = numerosSemFonte(textoVisivel(laminas[i]), conhecidos)
    add(
      sem.length === 0,
      `os números impressos na lâmina ${i + 1} estão nas fontes${sem.length ? ': ' + sem.map((s) => s.cru).join(', ') : ''}`,
    )
  }

  /* 12. a reserva do kit Anatomy: a Fig 5 entra no pitch como peca da equipa, e a
   * orientacao de cada placa e a do catalogo — uma fonte so. */
  const reservas = reservasDoDeck(html)
  add(reservas.length === 1, `o deck tem uma reserva do kit Anatomy (tem ${reservas.length})`)
  if (reservas.length === 1) {
    const reserva = reservas[0]
    const texto = textoVisivel(reserva)
    const palavras = contarPalavras(texto)
    const tecto = LIMITES_RESERVA[1]
    add(palavras <= tecto, `a reserva tem ${palavras} palavras visiveis (tecto ${tecto})`)
    const cat = catalogoDoKit(raiz)
    add(Boolean(cat), 'o catalogo do kit Anatomy esta no repo')
    if (cat) {
      const placas = placasDaReserva(reserva)
      add(
        placas.length === cat.modelos.length,
        `a reserva lista as ${cat.modelos.length} pecas do kit (lista ${placas.length})`,
      )
      for (const modelo of cat.modelos) {
        const placa = placas.find((c) => semAcentos(c).includes(semAcentos(modelo.titulo)))
        add(Boolean(placa), `a reserva lista ${modelo.titulo}`)
        if (placa) {
          const esperado = modelo.produto ? 'produto da equipa' : 'de um terceiro'
          add(
            semAcentos(placa).includes(esperado),
            `a reserva declara ${modelo.titulo} como «${esperado}»`,
          )
        }
      }
    }
    const conhecidos = numerosConhecidos(FONTES_RESERVA, raiz)
    const sem = numerosSemFonte(texto, conhecidos)
    add(
      sem.length === 0,
      `os numeros impressos na reserva estao nas fontes${sem.length ? ': ' + sem.map((s) => s.cru).join(', ') : ''}`,
    )
  }

  /* 13. todas as imagens existem e estão versionadas */
  for (const m of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    const p = ('docs/pitch/' + m[1]).replace(/\\/g, '/')
    add(existsSync(join(raiz, p)), `a imagem ${m[1]} existe`)
    if (versionados) add(versionados.has(p), `a imagem ${m[1]} está versionada`)
  }

  return { ok, problemas }
}

export function verificarGuiao(texto, { raiz = RAIZ } = {}) {
  const problemas = []
  const ok = []
  const add = (cond, msg) => (cond ? ok.push(msg) : problemas.push(msg))

  const laminas = laminasDoGuiao(texto)
  add(laminas.length === 7, `o guião tem sete lâminas (tem ${laminas.length})`)

  /* janelas contíguas e palco de 4:00 */
  let anterior = 0
  for (const l of laminas) {
    add(l.deMin === anterior, `a lâmina ${l.n} começa onde a anterior acaba`)
    anterior = l.aMin
  }
  add(anterior === TOTAL_PALCO, `o palco fecha em ${TOTAL_PALCO} s (fecha em ${anterior})`)

  for (const l of laminas) {
    add(l.aMin - l.deMin === l.segundos, `a janela da lâmina ${l.n} bate com os ${l.segundos} s`)
    add(
      l.tecto === Math.round((l.segundos * PPM) / 60),
      `o tecto da lâmina ${l.n} são os ${l.segundos} s a ${PPM} palavras/min`,
    )
    add(l.palavras <= l.tecto, `a fala da lâmina ${l.n} cabe no tecto (${l.palavras} de ${l.tecto})`)
    add(
      l.palavras >= Math.round(l.tecto * MINIMO_LAMINA),
      `a lâmina ${l.n} fala pelo menos ${Math.round(MINIMO_LAMINA * 100)}% do tecto (${l.palavras} de ${l.tecto})`,
    )
  }

  const total = laminas.reduce((s, l) => s + l.palavras, 0)
  add(total <= TETO_PALAVRAS, `a fala inteira cabe nos ${TETO_PALAVRAS} palavras (${total})`)
  add(
    total >= Math.round(TETO_PALAVRAS * MINIMO_LAMINA),
    `a fala ocupa pelo menos ${Math.round(MINIMO_LAMINA * 100)}% do orçamento (${total})`,
  )

  /* os dois inserts: o b-roll de 25 s na lamina do hoje, e o do app de 28 s
     logo depois de anunciar a solucao. Nenhum dos dois come palavra. */
  const comInsert = laminas.filter((l) => l.insert > 0)
  add(comInsert.length === 2, `há dois inserts (há ${comInsert.length})`)
  const brollInsert = comInsert.find((l) => l.n === 3)
  const app = comInsert.find((l) => l.n === 5)
  add(Boolean(brollInsert) && brollInsert.insert === INSERT_S, `o insert do b-roll é de ${INSERT_S} s na lâmina 3`)
  add(Boolean(app) && app.insert === INSERT_APP_S, `o insert do app é de ${INSERT_APP_S} s na lâmina 5`)
  if (app) {
    const solucao = laminas.find((l) => l.n === 4)
    add(
      Boolean(solucao) && app.deMin === solucao.aMin,
      'o insert do app abre-se logo depois de anunciar a solução',
    )
    add(app.insert <= app.segundos, 'o insert do app cabe na lâmina que ele cobre')
  }

  /* os planos do insert somam os 25 s e cabem no plano de filmagem */
  const broll = join(raiz, 'docs/pitch/b-roll-pauta-5min.md')
  if (existsSync(broll)) {
    const source = new Map(planosDe(readFileSync(broll, 'utf8')).map((p) => [p.id, p.dur]))
    const planos = planosDe(texto)
    add(planos.length > 0, 'o guião lista os planos do insert')
    const soma = planos.reduce((s, p) => s + (p.dur || 0), 0)
    add(soma === INSERT_S, `os planos do insert somam ${INSERT_S} s (somam ${soma})`)
    for (const p of planos) {
      add(source.has(p.id), `o plano ${p.id} existe no b-roll`)
      if (source.has(p.id)) {
        add(p.dur <= source.get(p.id), `o plano ${p.id} cabe no plano de filmagem (${p.dur} s de ${source.get(p.id)} s)`)
      }
    }
  } else {
    add(false, 'o plano de filmagem do b-roll existe')
  }

  /* as três decisões estão escritas */
  add(/Eixo do pitch[\s\S]{0,160}\bA\b/i.test(texto), 'o guião declara o eixo A')
  add(/4:00/.test(texto), 'o guião declara os 4:00 de palco')
  add(new RegExp(INSERT_S + ' s').test(texto), `o guião declara o insert de ${INSERT_S} s`)
  add(new RegExp(INSERT_APP_S + ' s').test(texto), `o guião declara o insert do app de ${INSERT_APP_S} s`)

  /* os números falados estão nas fontes */
  const conhecidos = numerosConhecidos(FONTES_GUIAO, raiz)
  for (const l of laminas) {
    const sem = numerosSemFonte(l.fala, conhecidos)
    add(
      sem.length === 0,
      `os números falados na lâmina ${l.n} estão nas fontes${sem.length ? ': ' + sem.map((s) => s.cru).join(', ') : ''}`,
    )
  }

  return { ok, problemas }
}

/* A guia do pitch não pode descrever o deck antigo. */
export function verificarGuia(texto) {
  const problemas = []
  const ok = []
  const add = (cond, msg) => (cond ? ok.push(msg) : problemas.push(msg))
  add(!/quatro[\s*]*saídas/i.test(texto), 'a guia já não diz «quatro saídas»')
  add(/cinco[\s*]*saídas/i.test(texto), 'a guia diz «cinco saídas»')
  add(/capturas\//.test(texto), 'a guia aponta a pasta das capturas')
  add(/roteiro-pre-banca\.md/.test(texto), 'a guia aponta o guião pré-banca')
  add(!/três avisos/.test(texto), 'a guia já não descreve a lâmina do protótipo como «três avisos»')
  return { ok, problemas }
}

/* -------------------------------------------------------------- linha de comando */

function versionados(raiz) {
  try {
    const saida = execFileSync('git', ['ls-files'], { cwd: raiz, encoding: 'utf8' })
    return new Set(saida.split('\n').map((s) => s.trim()).filter(Boolean))
  } catch {
    return null
  }
}

export function correr(raiz = RAIZ) {
  const deck = readFileSync(join(raiz, 'docs/pitch/deck.html'), 'utf8')
  const guiao = readFileSync(join(raiz, 'docs/pitch/roteiro-pre-banca.md'), 'utf8')
  const guia = readFileSync(join(raiz, 'docs/pitch/README.md'), 'utf8')
  const v = versionados(raiz)
  const r1 = verificarDeck(deck, { raiz, versionados: v })
  const r2 = verificarGuiao(guiao, { raiz })
  const r3 = verificarGuia(guia)
  return [
    { grupo: 'deck', ...r1 },
    { grupo: 'guião', ...r2 },
    { grupo: 'guia do pitch', ...r3 },
  ]
}

function main() {
  const grupos = correr()
  let falhas = 0
  for (const g of grupos) {
    console.log('\n' + g.grupo)
    for (const l of g.ok) console.log('  OK    ' + l)
    for (const l of g.problemas) {
      console.log('  FALHA ' + l)
      falhas++
    }
  }
  const ok = grupos.reduce((s, g) => s + g.ok.length, 0)
  console.log('\n' + (falhas ? 'FALHOU' : 'PASSOU') + ': ' + ok + ' verificações ok, ' + falhas + ' falhas')
  process.exit(falhas ? 1 : 0)
}

if (process.argv[1] && process.argv[1].endsWith('validar-pre-banca.mjs')) main()

