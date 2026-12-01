/**
 * verificar-rede.mjs - o que o site publica nao pode depender da rede.
 *
 * Um artefacto que carrega three.js ou as fontes de um CDN abre preto numa
 * sala sem wifi. O caso de um demoday. Este verificador barra o RECURSO
 * externo (script, folha, imagem, fonte, import, fetch) e deixa passar o
 * HYPERLINK: o catalogo linka o produto, que vive noutro Pages, e uma
 * ligacao nao e uma dependencia - o utilizador carrega aquilo noutro ecra,
 * com o site inteiro ja desenhado.
 *
 * A distincao e o ponto. O portao antigo barrava qualquer URL e thereby
 * barrava o proprio catalogo por ligar ao produto: um portao que falha por
 * demais para o repo inteiro.
 *
 * Corre com: node scripts/verificar-rede.mjs [pasta]   (default: build/site)
 */

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, extname, resolve, relative } from 'node:path'

/* Recurso externo: o browser vai buscar para desenhar. */
const RECURSO = [
  /(?:src|href)\s*=\s*["']https?:\/\//i,          // atributo de recurso
  /url\(\s*["']?https?:/i,                          // CSS url()
  /\b(?:fetch|importScripts)\(\s*["']?https?:/i,    // JS: fetch, importScripts
  /\bfrom\s+["']https?:/i,                          // JS: import de modulo
]

/* Hyperlink: o utilizador navega. Sai antes da busca. */
const ANCORA = /<a\b[^>]*href\s*=\s*["'][^"']*["'][^>]*>/gi

const EXTENSOES = new Set([".html", ".css", ".js"])

/** Todos os ficheiros de pagina dentro de uma pasta, a fundo. */
function ficheiros(raiz) {
  const out = []
  for (const nome of readdirSync(raiz)) {
    const p = join(raiz, nome)
    let info
    try {
      info = statSync(p)
    } catch {
      continue
    }
    if (info.isDirectory()) out.push(...ficheiros(p))
    else if (EXTENSOES.has(extname(nome).toLowerCase())) out.push(p)
  }
  return out
}

/** Ficheiros que carregam um recurso externo. */
export function verificar(raiz) {
  const maus = []
  for (const f of ficheiros(raiz)) {
    const texto = readFileSync(f, "utf8").replace(ANCORA, "<a>")
    if (RECURSO.some((re) => re.test(texto))) maus.push(f)
  }
  return maus
}

/* Chamado directamente: corre sobre a pasta pedida e sai com codigo 1 se
 * houver recurso externo. */
if (process.argv[1] && process.argv[1].endsWith("verificar-rede.mjs")) {
  const alvo = resolve(process.argv[2] || "build/site")
  if (!existsSync(alvo)) {
    console.error("FALHA: a pasta " + alvo + " nao existe - nada a verificar.")
    process.exit(1)
  }
  const maus = verificar(alvo)
  if (maus.length) {
    for (const m of maus) console.error("FALHA: recurso externo em " + relative(alvo, m))
    console.error("FALHA: o site carrega " + maus.length + " recurso(s) externo(s) - abre preto sem rede.")
    process.exit(1)
  }
  console.log("sem rede: OK (" + alvo + ")")
}
