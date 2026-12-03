/* Autoteste do portão da versão pré-banca — o portão que falha fechado não pode apodrecer.
 *
 * O portão verifica o deck e o guião que vão para o palco. Se uma regra deixar de
 * apanhar o que tem de apanhar, o palco recebe um slide com texto a 12 px ou um
 * número inventado — e ninguém o vê até ser tarde.
 *
 * A reserva do kit Anatomy também passa por aqui: tem de existir, tem tecto, e a
 * orientação de cada placa é a do catálogo dos seis modelos — a Fig 5 conta
 * como peça da equipa.
 *
 * Corre com: node --test scripts/testes/validar-pre-banca.test.mjs
 */

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join, resolve } from 'node:path'
import {
  verificarDeck,
  verificarGuiao,
  verificarGuia,
  laminasDoDeck,
  laminasDoGuiao,
  PROIBIDOS,
  PAPEIS_LARANJA,
  PPM,
  TETO_PALAVRAS,
  TOTAL_PALCO,
} from '../validar-pre-banca.mjs'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..', '..')
/* A premissa da banda do KPI e a regra que o portao tem de vigiar. O CSS pode
 * mudar de forma; a mutacao e um padrao, para nao depender da redacao do deck. */
const REGRA_PREM_20PX = /\.kpi \.prem\{[^}]*?font:500 20px/

const deck = readFileSync(join(raiz, 'docs', 'pitch', 'deck.html'), 'utf8')
const guiao = readFileSync(join(raiz, 'docs', 'pitch', 'roteiro-pre-banca.md'), 'utf8')
const guia = readFileSync(join(raiz, 'docs', 'pitch', 'README.md'), 'utf8')

/* ---------------------------------------------------------------------- */

test('a versão pré-banca passa o próprio portão', () => {
  const d = verificarDeck(deck, { raiz })
  assert.deepEqual(d.problemas, [], 'deck: ' + d.problemas.join(' | '))
  const g = verificarGuiao(guiao, { raiz })
  assert.deepEqual(g.problemas, [], 'guião: ' + g.problemas.join(' | '))
  const p = verificarGuia(guia)
  assert.deepEqual(p.problemas, [], 'guia: ' + p.problemas.join(' | '))
  assert.ok(d.ok.length > 40, `o portão tem de fazer mais de 40 verificações (faz ${d.ok.length})`)
})

test('a mutação entrou: senão os testes abaixo não testam nada', () => {
  const mau = deck.replace(REGRA_PREM_20PX, (m) => m.replace('20px', '12px'))
  assert.notEqual(mau, deck, 'o texto de 20 px não foi encontrado no CSS')
})

test('o portão apanha o texto abaixo de 20 px', () => {
  const mau = deck.replace(REGRA_PREM_20PX, (m) => m.replace('20px', '12px'))
  const r = verificarDeck(mau, { raiz })
  assert.ok(r.problemas.some((p) => p.includes('20 px')), 'o portão tem de apanhar o texto pequeno')
})

test('o portão apanha a pseudo-fórmula', () => {
  const mau = deck.replace('<b>R$ 3.591</b>', '<b>R$ 3.591 ∝</b>')
  assert.notEqual(mau, deck)
  const r = verificarDeck(mau, { raiz })
  assert.ok(r.problemas.some((p) => p.includes('∝')), 'o portão tem de apanhar o ∝')
})

test('o portão apanha o vocabulário proibido', () => {
  for (const p of PROIBIDOS) {
    const mau = deck.replace('<h1>Uma causa', '<h1>' + p.oQue + ' Uma causa')
    assert.notEqual(mau, deck, `a mutação de ${p.oQue} não entrou`)
    const r = verificarDeck(mau, { raiz })
    assert.ok(r.problemas.length > 0, `o portão tem de apanhar ${p.oQue}`)
  }
})

test('o portão apanha o identificador do cliente', () => {
  const mau = deck.replace('<h1>Uma causa', '<h1>TW Automação: uma causa')
  const r = verificarDeck(mau, { raiz })
  assert.ok(r.problemas.length > 0, 'o portão tem de apanhar o nome do cliente')
})

test('o portão apanha a captura que não existe', () => {
  const mau = deck.replace('capturas/produto-pauta-expedicao.png', 'capturas/nao-existe.png')
  assert.notEqual(mau, deck)
  const r = verificarDeck(mau, { raiz })
  assert.ok(r.problemas.length > 0, 'o portão tem de apanhar a captura em falta')
})

test('o portão apanha a lâmina do hoje sem os quatro lugares', () => {
  const mau = deck.replace(/planilha/gi, 'folha')
  assert.notEqual(mau, deck)
  const r = verificarDeck(mau, { raiz })
  assert.ok(r.problemas.some((p) => p.includes('planilha')), 'o portão tem de apanhar o lugar que falta')
})

test('o portão apanha a lâmina do negócio sem o número herói', () => {
  const mau = deck.replace('class="heroi"', 'class="sem-hero"')
  const r = verificarDeck(mau, { raiz })
  assert.ok(r.problemas.length > 0, 'o portão tem de apanhar o herói que falta')
})

test('o portão apanha o número que não está nas fontes', () => {
  const mau = deck.replace('<b>R$ 3.591</b>', '<b>R$ 7.777</b>')
  assert.notEqual(mau, deck)
  const r = verificarDeck(mau, { raiz })
  assert.ok(r.problemas.some((p) => p.includes('fontes')), 'o portão tem de apanhar o número sem fonte')
})

test('o portão apanha o guião com a fala fora do tecto', () => {
  const mau = guiao.replace('> Cada quadro é montado uma vez.', '> ' + 'palavra '.repeat(60))
  assert.notEqual(mau, guiao)
  const r = verificarGuiao(mau, { raiz })
  assert.ok(r.problemas.length > 0, 'o portão tem de apanhar a fala a mais')
})

test('o portão apanha o guião com as janelas partidas', () => {
  const mau = guiao.replace('### 2 · O problema — 0:22–1:10', '### 2 · O problema — 0:25–1:10')
  assert.notEqual(mau, guiao)
  const r = verificarGuiao(mau, { raiz })
  assert.ok(r.problemas.length > 0, 'o portão tem de apanhar a janela partida')
})

test('o portão apanha o insert com outra duração', () => {
  const mau = guiao.replace(
    '### 3 · Como é hoje — 1:10–2:00 · 50 s de fala · 121 palavras · insert de 25 s',
    '### 3 · Como é hoje — 1:10–2:00 · 50 s de fala · 121 palavras · insert de 45 s',
  )
  assert.notEqual(mau, guiao)
  const r = verificarGuiao(mau, { raiz })
  assert.ok(r.problemas.length > 0, 'o portão tem de apanhar o insert errado')
})

test('o portão apanha o insert que não soma 25 s', () => {
  const mau = guiao.replace('| BN-01 | Chão de fábrica ao fim da tarde, skid meio montado | 5 s |', '| BN-01 | Chão de fábrica ao fim da tarde, skid meio montado | 9 s |')
  assert.notEqual(mau, guiao)
  const r = verificarGuiao(mau, { raiz })
  assert.ok(r.problemas.some((p) => p.includes('somam')), 'o portão tem de apanhar a soma do insert')
})

test('o portão apanha a guia a descrever o deck antigo', () => {
  const mau = guia.replace(/cinco[\s*]*saídas/i, 'quatro saídas')
  assert.notEqual(mau, guia)
  const r = verificarGuia(mau)
  assert.ok(r.problemas.length > 0, 'o portão tem de apanhar a guia desatualizada')
})

/* ---------------------------------------------------------------------- */

test('a leitura do deck e do guião é a que o portão espera', () => {
  const laminas = laminasDoDeck(deck)
  assert.equal(laminas.length, 7, 'sete lâminas')
  assert.ok(laminas[0].includes('capa-h1'), 'a primeira lâmina é a capa')
  assert.ok(laminas[4].includes('capturas/'), 'a quinta lâmina leva a captura real')

  const falas = laminasDoGuiao(guiao)
  assert.equal(falas.length, 7, 'sete blocos de fala')
  assert.equal(falas[falas.length - 1].aMin, TOTAL_PALCO, 'o palco fecha em 4:00')
  const total = falas.reduce((s, l) => s + l.palavras, 0)
  assert.ok(total <= TETO_PALAVRAS, `a fala cabe nos ${TETO_PALAVRAS} palavras (vem ${total})`)
  assert.ok(total >= 400, `a fala ocupa o orçamento (${total} palavras)`)
})

test('os três papéis do laranja estão declarados no portão', () => {
  assert.deepEqual(Object.keys(PAPEIS_LARANJA).sort(), ['dado', 'luz', 'marca'])
  assert.equal(PPM, 145, 'o ritmo do pitch são 145 palavras por minuto')
})

test('o portão apanha a reserva que falta', () => {
  const i = deck.indexOf('<section class="slide reserva">');
  const j = deck.indexOf('</section>', i) + '</section>'.length;
  const mau = deck.slice(0, i) + deck.slice(j);
  assert.notEqual(mau, deck, 'a reserva não foi encontrada no deck');
  const r = verificarDeck(mau, { raiz });
  assert.ok(
    r.problemas.some((p) => p.includes('reserva do kit Anatomy')),
    'o portão tem de apanhar a reserva que falta',
  );
});

test('o portão apanha a reserva que devolve o V8 ao método', () => {
  const mau = deck.replace(
    '<span class="nome">Motor V8 de 7 litros</span><span class="papel">produto da equipa</span>',
    '<span class="nome">Motor V8 de 7 litros</span><span class="papel">demonstrador do metodo</span>',
  );
  assert.notEqual(mau, deck, 'a placa do V8 não foi encontrada');
  const r = verificarDeck(mau, { raiz });
  assert.ok(
    r.problemas.some((p) => p.includes('Motor V8 de 7 litros')),
    'o portão tem de apanhar o V8 que não é peça da equipa',
  );
});

test('o portão apanha a reserva que dá a ETA à equipa', () => {
  const mau = deck.replace(
    '<span class="papel da-terceira">de um terceiro</span>',
    '<span class="papel da-terceira">produto da equipa</span>',
  );
  assert.notEqual(mau, deck, 'a placa da ETA não foi encontrada');
  const r = verificarDeck(mau, { raiz });
  assert.ok(
    r.problemas.some((p) => p.includes('ETA compacta de 100 L/s')),
    'o portão tem de apanhar a ETA que passou a peça da equipa',
  );
});

