/* Nucleo do modelo de viabilidade economica da PAUTA — os primitivos.
 *
 * Fica separado para que os modulos de mercado e o motor partilhem exactamente
 * os mesmos numeros: arredondar a rounding num sitio e noutro e' como um
 * documento acaba com um numero que o portao nao reconhece.
 *
 * Sem rede, sem dependencia, sem aleatoriedade nao-semeada.
 */

/** Arredondamento com a correccao do ponto flutuante (o .5 exato arredonda para cima). */
export function arred(n, casas = 2) {
  const f = Math.pow(10, casas)
  return Math.round((n + Number.EPSILON) * f) / f
}

/**
 * Numero no formato pt-BR: separador de milhar com ponto, decimal com virgula.
 * As strings que o modelo mostra a uma pessoa sao escritas em pt-BR — um numero
 * com ponto decimal num relatorio em portugues le-se como erro.
 */
export function br(n, casas = 2) {
  const neg = n < 0
  const partes = Math.abs(n).toFixed(casas).split('.')
  const inteiro = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return (neg ? '-' : '') + inteiro + (casas > 0 ? ',' + partes[1] : '')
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
  return Math.pow(1 + anual, 1 / 12) - 1
}

/** PRNG determinista (mulberry32): a semente fixa torna o Monte Carlo reproduzivel. */
export function prng(semente) {
  let a = semente >>> 0
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Amostra triangular: min, moda, max. Sorteio por transformacao inversa. */
export function triangular(rng, min, mod, max) {
  const u = rng()
  const c = (mod - min) / (max - min)
  if (u < c) return min + Math.sqrt(u * (max - min) * (mod - min))
  return max - Math.sqrt((1 - u) * (max - min) * (max - mod))
}
