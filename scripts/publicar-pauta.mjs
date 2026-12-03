/* Constroi a variante publica do prototipo PAUTA.
 *
 * O repositorio e PUBLICO (decisao do dono, 01/12/2026) e o que vai para o
 * GitHub Pages e um subconjunto: o prototipo com dados DEMO e os diagramas, sem
 * brief, sem dossies, sem paths internos e sem o nome do cliente.
 *
 * Os nomes de pessoas do cliente nao estao escritos neste ficheiro: o portao
 * compara resumos criptograficos (ver PESSOAS).
 *
 * Este script e a unica fonte da variante publica. Nao ha copia mantida a mao:
 * o conteudo publico e sempre gerado a partir daqui, e o build falha se
 * sobrar algo que nao devia.
 *
 * Uso: node scripts/publicar-pauta.mjs <pasta-de-destino> [--sha <sha-do-commit>]
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join, resolve, posix } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { carregarMeta, validar, versionados, ficheirosVersionados } from './manifesto.mjs'
import { gerarHub, publicoDe, relativoDe } from './hub.mjs'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..')
const destino = resolve(process.argv[2] || join(raiz, 'build', 'publico'))

/** O SHA do commit, quando vem no argv (--sha <sha>). */
function shaDoArgv() {
  const i = process.argv.indexOf('--sha')
  return i > -1 ? String(process.argv[i + 1] || '').trim() : ''
}

/** Nome do sítio de catálogo de artefactos. */
export const SITE_NAME = 'prancheta'

/* ------------------------------------------------------------ 1. lista branca */
export const FICHEIROS = [
  ['prototypes/plano/index.html', 'index.html'],
  ['prototypes/plano/app.css', 'app.css'],
  ['prototypes/plano/app.js', 'app.js'],
  ['prototypes/plano/data.js', 'data.js'],
  ['prototypes/plano/product.md', 'product.md'],
  ['prototypes/plano/gerar-data.mjs', 'gerar-data.mjs'],
  ['docs/knowledge-base/diagramas.html', 'diagramas.html'],
  ['docs/pitch/composicao-servicos-3d.html', 'composicao-servicos-3d.html'],
]
const CSVS = ['ordens.csv', 'capacidade.csv', 'apontamentos.csv', 'tempos_padrao.csv', 'materiais.csv', 'instalacoes.csv']

/* ------------------------------------------------------------ 2. caminhos internos
 * Cada path do repositorio privado vira um rotulo neutro. O numero de linha
 * e consumido com o path: na variante publica nao ha ficheiro para apontar. */
const MAPA = {
  'apps/pcp/src/production.ts': 'motor de previsao',
  'apps/pcp/src/mockProduction.ts': 'motor de previsao',
  'apps/pcp/src/mockRouting.ts': 'modelo de roteiro',
  'apps/pcp/src/routing.ts': 'modelo de roteiro',
  'docs/knowledge-base/engenharia-reversa-negocio.md': 'modelo do processo',
  'docs/knowledge-base/evidencia-base.md': 'base de evidencia',
  'docs/knowledge-base/product-ux.md': 'especificacao de produto',
  'docs/solucao/requisitos-pcp.md': 'requisitos',
  'docs/solucao/resumo-solucao.md': 'resumo da solucao',
  'docs/desafio/brief.md': 'enunciado do caso',
  'docs/visita-tecnica/perguntas-cliente.md': 'perguntas em aberto',
  'docs/datasets/dataset-catalog.md': 'dicionario de dados',
  'docs/diagnostico-fluxo-montagem.md': 'diagnostico do fluxo',
  'docs/prototipo/brief.md': 'brief do artefacto',
  'docs/prototipo/validation.md': 'validacao do artefacto',
  'docs/prototipo/LEIA-ME.txt': 'instrucoes de abertura',
  'docs/prototipo/pacote.md': 'contrato do pacote',
  'docs/panorama/mood-board.html': 'direcao visual',
  'prototypes/plano/index.html': 'prototipo',
  'prototypes/plano/app.js': 'motor do prototipo',
  'prototypes/plano/app.css': 'tokens do prototipo',
  'prototypes/plano/data.js': 'dados sinteticos',
  'prototypes/plano/product.md': 'especificacao do produto',
  'prototypes/plano/gerar-data.mjs': 'gerador de dados',
}

/* path -> regex, com o numero de linha opcional consumido em conjunto */
function reDoPath(p) {
  const corpo = p.split('.').join('\\.').split('*').join('[^/]*')
  return new RegExp(corpo + '(?::\\d{1,4}(?:-\\d{1,4})?)?', 'g')
}

/* Substituicoes ordenadas. Cada regra reescreve texto que so existe por causa
 * do contexto do desafio (cliente, concurso, paths, documentos internos). */
const REGRAS = [
  /* cliente e concurso */
  /* ligacoes ao sitio do cliente: desliga o link antes de mexer no texto */
  [/<a\b[^>]*href="https?:\/\/[^\"]*twautomacao[^\"]*"[^>]*>https?:\/\/[^<]*<\/a>/gi, 'o sitio da empresa'],
  [/<a\b[^>]*href="https?:\/\/[^\"]*twautomacao[^\"]*"[^>]*>/gi, '<a>'],
  [/twautomacao\.com\.br/gi, 'o sitio da empresa'],
  [/twautomacao/gi, 'a empresa'],
  [/TW Automa[cç][aã]o/g, 'a empresa'],
  [/\bTW\b/g, 'empresa'],
  [/GP SENAI( de Inova[cç][aã]o)?( 2026)?/g, ''],
  [/\bSENAI\b/g, ''],
  [/Regulamento do Grand Prix[^.]*\./g, ''],
  [/cl[aá]usula 5\.1\.f/g, 'acordo de reserva'],
  [/5\.1\.f/g, 'acordo de reserva'],
  [/Grand Prix SENAI de Inova[cç][aã]o/g, 'o concurso'],
  [/\bedital\b/g, 'chamada'],
  [/\bEdital\b/g, 'Chamada'],
  [/a banca/g, 'o jurado'],
  [/A banca/g, 'O jurado'],
  [/\bbanca\b/g, 'jurado'],
  [/\bmentoria\b/g, 'acompanhamento'],
  [/\bdemoday\b/g, 'demonstracao'],
  [/visita t[eé]cnica/g, 'visita a operacao'],
  [/\bdesafio\b/g, 'caso'],
  [/\bDesafio\b/g, 'Caso'],
  [/\bsigilo\b/gi, 'reservado'],
  [/\bconfidencial\b/gi, 'reservado'],
  [/\bprivad[oa]s?\b/gi, 'reservados'],
  /* registos do cliente: sao dados, nao argumento. Os nomes de pessoas nao
     podem estar escritos aqui (o repositorio e publico): vao por resumo
     criptografico, ver PESSOAS. */
  [/JUCEB \x60?21\/7537421\x60?/gi, 'o codigo de registo societario'],
  [/JUCEB/gi, 'registo societario'],
  [/11\.609\.786\/0001-65/g, 'o CNPJ da empresa'],
  [/Lauro de Freitas/gi, 'a regiao'],
  [/2731-7\/00/g, 'a atividade principal'],
  /* capital social: o argumento e a percentagem, nao o balanco do cliente */
  [/capital social (?:da TW|da empresa) \(R\$ 100\.000\)/gi, 'capital social da empresa'],
  /* titulos e texto que soariam a traducao automatica */
  [/a empresa - /g, ''],
  [/engenharia reversa do neg[oó]cio/gi, 'engenharia reversa do processo'],
  [/do roteiro real/g, 'do roteiro de referencia'],
  [/na operacao\./g, 'na operacao.'],
  /* produto: o combate a incendio e especifico do cliente */
  [/tw-diagramas-tema/g, 'pauta-diagramas-tema'],
  [/DEMO-SKID-INC/g, 'DEMO-SKID-PRO'],
  [/ESP-INC-/g, 'ESP-PRO-'],
  [/inc[eê]ndio/gi, 'processo'],
  /* o gerador, na variante publica, le os CSV de dados/ */
  [/resolve\(aqui, '\.\.', '\.\.', 'docs', 'datasets'\)/g, "resolve(aqui, 'dados')"],
  /* frases que dependem do contexto do desafio
     (por marcador: o texto vem partido em varios literais no codigo) */
  [/<h3>Quem continua<\/h3><p>[\s\S]*?';/g,
    "<h3>Quem continua<\/h3><p>A equipa fecha as perguntas em aberto e converte a linha de base em dado. O acompanhamento valida o processo real contra o roteiro de referencia.';"],
  [/na visita a operacao/g, 'na operacao real'],
  [/A equipa do\s+fecha as 12 perguntas/g, 'A equipa fecha as perguntas'],
  [/Estes vivem no repositorio e podem ser lidos linha a linha\./g,
    'Estes estao descritos na documentacao do projeto e podem ser lidos linha a linha.'],
  [/A equipa fecha as 12 perguntas de [^']*converte a linha de base em dado\./g,
    'A equipa fecha as perguntas em aberto e converte a linha de base em dado.'],
  [/O mentor da empresa valida o processo real contra o roteiro R1\/R2\./g,
    'O acompanhamento valida o processo real contra o roteiro de referencia.'],
  [/Nao tem lastro na operacao da empresa/g, 'Nao tem lastro na operacao'],
  [/Substituem-se pela linha de base medida na visita a operacao\./g,
    'Substituem-se pela linha de base medida na operacao real.'],
  /* generico: o mentor vira acompanhamento (vem depois das regras acima) */
  [/\bmentor(?:es)?\b/gi, 'acompanhamento'],
]

/* ------------------------------------------------------------ 2.b pessoas
 * O repositorio e publico: o nome de uma pessoa do cliente nao pode estar
 * escrito neste ficheiro. O portao guarda o resumo criptografico (sha-256) do
 * nome e compara-o com o resumo de cada janela de uma a tres palavras do
 * texto. O nome nao esta no codigo, e o resumo nao se inverte sem uma lista de
 * candidatos. */
const PESSOAS = [
  {
    resumos: [
      'a89445e71098a92c3ad433c89b2d96ce2429e3b92c2764de0e364017a8c20517',
      '084575dc423e7d7e3d6fc15546526eeaf10c3cc16804838f5e64be4e9bf4af99',
    ],
    substituto: 'a gerencia',
  },
  {
    resumos: [
      'fa81189f65270bcb98a999d864fcc21669bac385ab2b06c8517d3f8f51c55f5d',
      '819f3dcb7b90cb3140e8e35fd3f48143aa6a930fe38669d396dfc0c2d5972196',
    ],
    substituto: 'a gerencia',
  },
  {
    resumos: ['92ef270f1c00e5a170d60abcc822b8060a95ec1b270db0e70223a79f12455929'],
    substituto: 'o responsavel',
  },
  {
    resumos: [
      'bd01b0b648c2c64eb1bddd9361d9972ea684b344fedc4d166654a85e8919e7ad',
      '01a2090773c6eab64781f552b3ae1f69963018201c905be0d595445d2e2ffbc8',
    ],
    substituto: 'o responsavel',
  },
]

export function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function resumoDe(texto) {
  return createHash('sha256').update(normalizar(texto), 'utf8').digest('hex')
}

/* Janelas de uma a quatro palavras a partir de cada posicao: cada uma e
   candidata a nome. Nao pode ser uma regex gulosa — a janela de tres palavras
   engoliria o par e o nome de duas palavras nunca alinharia. */
function janelas(texto) {
  const palavras = [...texto.matchAll(/[\p{L}\p{N}]+/gu)].map((m) => ({
    inicio: m.index,
    fim: m.index + m[0].length,
  }))
  const achados = []
  for (let i = 0; i < palavras.length; i += 1) {
    for (let l = 1; l <= 4 && i + l <= palavras.length; l += 1) {
      achados.push({ inicio: palavras[i].inicio, fim: palavras[i + l - 1].fim })
    }
  }
  return achados
}

/* Detector: recebe a lista de resumos e devolve as occorrencias. Fica
   exportado e parametrizavel para o teste poder usar um nome ficticio — o
   ficheiro nao pode escrever o nome de uma pessoa real. */
export function criarDetector(entradas) {
  return function detectar(texto) {
    const candidatos = []
    for (const j of janelas(texto)) {
      const resumo = resumoDe(texto.slice(j.inicio, j.fim))
      const pessoa = entradas.find((p) => p.resumos.includes(resumo))
      if (pessoa) candidatos.push({ ...j, substituto: pessoa.substituto })
    }
    /* As occorrencias nao podem sobrepor-se: quando duas janelas batem, ganha a
       mais longa (o nome inteiro antes do primeiro nome). */
    candidatos.sort((a, b) => (b.fim - b.inicio) - (a.fim - a.inicio) || a.inicio - b.inicio)
    const escolhidos = []
    for (const c of candidatos) {
      if (escolhidos.some((e) => c.inicio < e.fim && e.inicio < c.fim)) continue
      escolhidos.push(c)
    }
    return escolhidos.sort((a, b) => a.inicio - b.inicio)
  }
}

const detectarPessoas = criarDetector(PESSOAS)

export const pessoasNoTexto = detectarPessoas

/* Substituicao: o nome sai do texto e fica o rotulo neutro. */
export function aplicarPessoas(texto) {
  const achados = pessoasNoTexto(texto)
  if (!achados.length) return texto
  let saida = ''
  let cursor = 0
  for (const a of achados) {
    saida += texto.slice(cursor, a.inicio) + a.substituto
    cursor = a.fim
  }
  return saida + texto.slice(cursor)
}

/* Rede de seguranca: qualquer path interno que nao esteja no mapa acima
 * vira um rotulo generico. E o que garante que um path novo, escrito amanha
 * no repositorio privado, nao vaza com o path completo. A ordem importa:
 * primeiro os paths com prefixo, depois os abreviados. */
const CATCHALL = [
  [/docs\/datasets\/[A-Za-z0-9_.\-*]*/g, 'dados sinteticos'],
  [/docs\/[A-Za-z0-9_.\-\/]+\.(md|html|txt|csv)/g, 'documentacao do projeto'],
  [/apps\/[A-Za-z0-9_.\-\/]+\.(ts|tsx|js|mjs)/g, 'codigo do projeto'],
  [/prototypes\/[A-Za-z0-9_.\-\/]+/g, 'prototipo'],
  [/docs\/[A-Za-z0-9_.\-\/]+/g, 'documentacao do projeto'],
  [/apps\/[A-Za-z0-9_.\-\/]+/g, 'codigo do projeto'],
  [/[A-Za-z0-9_.\-]+\.md(?::\d{1,4}(?:-\d{1,4})?)?/g, 'documentacao do projeto'],
  [/[A-Za-z0-9_.\-]+\.ts(?::\d{1,4}(?:-\d{1,4})?)?/g, 'codigo do projeto'],
  /* referencias de linha que ficaram penduradas apos o path */
  [/\s:\d{1,4}(?:-\d{1,4})?/g, ''],
]

/* ------------------------------------------------------------ 3. negacao
 * Se sobrar qualquer um destes padroes no conteudo publico, o build falha.
 * E o que garante que uma frase nova no repositorio privado nao vaza sem
 * alguem dar por isso. */
export const NEGADO = [
  /TW Automa[cç][aã]o/i,
  /\bTW\b/,
  /GP SENAI/i,
  /\bSENAI\b/,
  /5\.1\.f/,
  /\bedital\b/i,
  /\bbanca\b/i,
  /\bdemoday\b/i,
  /visita t[eé]cnica/i,
  /\bsigilo\b/i,
  /\bconfidencial\b/i,
  /docs\//,
  /apps\//,
  /prototypes\//,
  /\.md:\d/,
  /\.ts:\d/,
  /Lauro de Freitas/i,
  /11\.609\.786/,
  /inc[eê]ndio/i,
  /twautomacao/i,
  /\bmentor\b/i,
  /\bmentores\b/i,
  /JUCEB/i,
  /2731-7\/00/,
]

/* ------------------------------------------------------------ execucao */
export function aplicarRegras(texto) {
  let s = texto
  for (const [re, rep] of REGRAS) {
    s = s.replace(re, rep)
  }
  /* nomes de pessoas: nunca escritos no repositorio, so o resumo */
  s = aplicarPessoas(s)
  /* paths conhecidos primeiro (mais longo primeiro), depois a rede de seguranca */
  const paths = Object.keys(MAPA).sort((a, b) => b.length - a.length)
  for (const p of paths) {
    s = s.replace(reDoPath(p), MAPA[p])
  }
  for (const [re, rep] of CATCHALL) {
    s = s.replace(re, rep)
  }
  return s
}

/* Cada pagina publicada leva o SHA do commit que a produziu. Sem marcador, um 200
 * pode ser uma pagina de ontem — e o job de deploy nao tem como distinguir. */
export function injetarSha(html, sha) {
  const tag = `<meta name="build-sha" content="${sha}">`
  if (/<meta name="build-sha"/i.test(html)) return html.replace(/<meta name="build-sha"[^>]*>/i, tag)
  if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `  ${tag}\n</head>`)
  return tag + '\n' + html
}

/* Insere <meta build-sha> e <meta robots="noindex"> antes de </head>, sem duplicar.
 * Se a pagina ja tiver ambos, nao muda nada. Se ja tiver um só, so insere o outro. */
export function injetarMetas(html, sha) {
  let result = html

  /* build-sha */
  if (!/<meta name="build-sha"\s*content=/i.test(result)) {
    const tag = `  <meta name="build-sha" content="${escSHA(sha)}">`
    if (/<\/head>/i.test(result)) {
      result = result.replace(/<\/head>/i, `${tag}\n</head>`)
    } else {
      result = `${tag}\n${result}`
    }
  }

  /* robots noindex */
  if (!/<meta name="robots"\s*content=[^>]*noindex/i.test(result)) {
    const tag = `  <meta name="robots" content="noindex">`
    if (/<\/head>/i.test(result)) {
      result = result.replace(/<\/head>/i, `${tag}\n</head>`)
    } else {
      result = `${tag}\n${result}`
    }
  }

  return result
}

/* Escapar o SHA para meta attribute: só caracteres seguros sao esperados. */
function escSHA(v) {
  return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/* Injeta build-sha em cada artefacto do host pages (chamada por construirSite).
 * O conteudo nao e sanitizado: sao os artefactos do deck, servidos como estao.
 * Leva tambem os ficheiros de que cada pagina precisa para desenhar — imagens, css,
 * fontes — mas so os versionados e so de extensoes de asset: uma ligacao para um .md
 * interno (o panorama.html tem tres) nao pode ir parar ao site. */
export function construirSite(artefactos, destinoSite, sha, ler, opcoes = {}) {
  const versionados = opcoes.versionados || new Set()
  const escreverAsset = opcoes.escreverAsset || null
  const todos = opcoes.todos || []
  const escritos = []
  const media = {}
  const ocupacao = new Map()
  /* endereco publico de cada artefacto: o link do manifesto, ou o caminho */
  const ligacoes = new Map()
  for (const a of artefactos) ligacoes.set(a.caminho, publicoDe(a))

  for (const a of artefactos.filter((x) => x.host === 'pages')) {
    const html = ler(a.caminho)
    const destinoRel = publicoDe(a)
    const alvo = join(destinoSite, ...destinoRel.split('/'))
    mkdirSync(dirname(alvo), { recursive: true })
    writeFileSync(alvo, injetarSha(reescreverLigacoes(html, a.caminho, ligacoes), sha), 'utf8')
    escritos.push(destinoRel)

    /* Os ficheiros de que a pagina precisa: os que ela referencia e os que
     * estao na mesma pasta e ainda nao sao referenciados — a media que entra
     * depois tambem entra no site. Vaem para a pasta do endereco publico,
     * para as ligacoes relativas continuarem a apontar para o sitio certo. */
    const pastaRepo = posix.dirname(a.caminho)
    const pastaSite = posix.dirname(destinoRel)
    const lista = new Set(assetsDoArtefacto(a.caminho, html, versionados))
    if (pastaRepo !== '.') {
      for (const p of todos) {
        if (!p.startsWith(pastaRepo + '/')) continue
        if (!EXTENSOES_ASSET.has(posix.extname(p).toLowerCase())) continue
        lista.add(p)
      }
    }
    const itens = []
    for (const asset of lista) {
      const relativo = posix.relative(pastaRepo, asset)
      if (!relativo || relativo.startsWith('..')) continue
      const destinoAsset = pastaSite === '.' ? relativo : posix.join(pastaSite, relativo)
      if (ocupacao.has(destinoAsset) && ocupacao.get(destinoAsset) !== asset) {
        throw new Error('colisao de ficheiro no site: ' + destinoAsset + ' (' + ocupacao.get(destinoAsset) + ' e ' + asset + ')')
      }
      ocupacao.set(destinoAsset, asset)
      if (escreverAsset) {
        const destino = join(destinoSite, ...destinoAsset.split('/'))
        mkdirSync(dirname(destino), { recursive: true })
        escreverAsset(destino, asset)
      }
      escritos.push(destinoAsset)
      itens.push({ url: destinoAsset, nome: posix.basename(asset) })
    }
    media[publicoDe(a)] = itens
  }
  return { escritos, media }
}

/** As ligacoes internas a outros artefactos passam a usar o endereco publico
 * deles. O endereco e o mesmo no construtor e no catalogo: e o que garante
 * que uma ligacao do site nao da 404. */
export function reescreverLigacoes(html, caminho, ligacoes) {
  return html.replace(/(href|src|poster)="([^"]+)"/g, (m, attr, url) => {
    if (/^(https?:|\/\/|data:|mailto:|tel:|javascript:|#)/i.test(url)) return m
    const i = url.search(/[?#]/)
    const ref = i < 0 ? url : url.slice(0, i)
    const resto = i < 0 ? '' : url.slice(i)
    const alvo = posix.normalize(posix.join(posix.dirname(caminho), ref))
    const destino = ligacoes.get(alvo)
    if (!destino) return m
    /* O endereco e relativo ao sitio do artefacto: o site vive num sub-caminho
     * (github.io/<repo>/) e um endereco absoluto resolveria para fora dele. */
    const origem = ligacoes.get(caminho) || caminho
    return attr + '="' + relativoDe(origem, destino) + resto + '"'
  })
}

/* Extensoes que o browser descarrega para desenhar a pagina. Tudo o resto —
 * .md, .csv, .json, .html — fica de fora: um .md interno e documentacao privada,
 * e um .html ja entra pelo manifesto. O .webmanifest entra: e o manifesto da
 * app que se instala no telefone. */
export const EXTENSOES_ASSET = new Set([
  '.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif', '.svg',
  '.css', '.js', '.woff', '.woff2', '.ttf', '.otf', '.mp4', '.webm', '.mp3',
  '.webmanifest',
])

/** Referencias locais de um HTML: src, href, poster e url(...) em CSS inline. */
export function refsLocais(html) {
  const refs = new Set()
  const aceitar = (u) => {
    const v = String(u || '').trim()
    if (!v) return
    if (/^(https?:|\/\/|data:|mailto:|tel:|javascript:|#|\/)/i.test(v)) return
    refs.add(v.split('#')[0].split('?')[0])
  }
  for (const m of html.matchAll(/(?:src|href|poster)="([^"]+)"/g)) aceitar(m[1])
  for (const m of html.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) aceitar(m[1])
  return [...refs].filter(Boolean)
}

/* Uma ligacao para um documento interno (.md) nao tem destino no site: o ficheiro nao e
 * publicado e o caminho nao deve andar a vista. Fica o texto, sai a ligacao. */
export function semLigacoesInternas(html) {
  return html.replace(/<a\b[^>]*href="([^"]+\.md(?:#[^"]*)?)"[^>]*>([\s\S]*?)<\/a>/gi, '$2')
}

/** Caminho, relativo a raiz do repo, de uma referencia dentro de um artefacto. */
export function caminhoDoAsset(caminhoDoArtefacto, ref) {
  const r = String(ref || '').trim()
  if (!r || r.startsWith('/')) return null
  const alvo = posix.normalize(posix.join(posix.dirname(caminhoDoArtefacto), r))
  if (alvo.startsWith('..') || alvo.startsWith('/')) return null
  return alvo
}

/** Assets que um artefacto precisa: versionado e com extensao de asset. */
export function assetsDoArtefacto(caminhoDoArtefacto, html, versionados) {
  const tem = (p) => (versionados instanceof Set ? versionados.has(p) : versionados.includes(p))
  const out = []
  for (const ref of refsLocais(html)) {
    const alvo = caminhoDoAsset(caminhoDoArtefacto, ref)
    if (!alvo) continue
    if (!EXTENSOES_ASSET.has(posix.extname(alvo).toLowerCase())) continue
    if (!tem(alvo)) continue
    if (!out.includes(alvo)) out.push(alvo)
  }
  return out
}

function escrever(base, destinoRel, conteudo) {
  const alvo = join(base, destinoRel)
  mkdirSync(dirname(alvo), { recursive: true })
  writeFileSync(alvo, conteudo, 'utf8')
}

/* ------------------------------------------------------------ execucao */
function percorrer(dir, acc) {
  for (const nome of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, nome.name)
    if (nome.isDirectory()) percorrer(p, acc)
    else acc.push(p)
  }
  return acc
}

/* Cada pagina do produto leva o SHA do commit que a produziu. Sem marcador, um
 * 200 pode ser uma pagina de ontem — e o job que publica tem de poder dizer se o
 * que esta no ar e o que acabou de sair, e nao uma versao anterior. */
export function marcarSha(base, sha) {
  if (!sha) return 0
  let marcados = 0
  for (const ficheiro of percorrer(base, [])) {
    if (!ficheiro.endsWith('.html')) continue
    writeFileSync(ficheiro, injetarSha(readFileSync(ficheiro, 'utf8'), sha), 'utf8')
    marcados++
  }
  return marcados
}

/* A construcao so corre quando este ficheiro e o programa, nunca quando e importado:
 * o autoteste importa as regras e nao pode disparar nem um build nem um process.exit. */
function principal(base = destino, sha = '') {
  mkdirSync(base, { recursive: true })

  for (const [origem, alvoRel] of FICHEIROS) {
    const bruto = readFileSync(join(raiz, origem), 'utf8')
    escrever(base, alvoRel, aplicarRegras(bruto))
  }

  /* CSVs: os dados sao sinteticos (DEMO); so mudam os rotulos */
  for (const csv of CSVS) {
    const bruto = readFileSync(join(raiz, 'docs', 'datasets', csv), 'utf8')
    escrever(base, join('dados', csv), aplicarRegras(bruto))
  }

  /* ficheiros publicos escritos a mao (README e instrucoes de abertura) */
  for (const nome of ['README.md', 'LEIA-ME.txt']) {
    const bruto = readFileSync(join(raiz, 'scripts', 'publico', nome), 'utf8')
    escrever(base, nome, bruto)
  }

  /* o marcador do commit entra depois de tudo estar escrito: e o build final
     que vai para o ar que tem de dizer de que commit veio */
  marcarSha(base, sha)

  let falhou = false
  for (const ficheiro of percorrer(base, [])) {
    const texto = readFileSync(ficheiro, 'utf8')
    for (const re of NEGADO) {
      const m = texto.match(re)
      if (m) {
        falhou = true
        const i = Math.max(0, m.index - 70)
        console.error('NEGADO em ' + ficheiro.slice(base.length + 1) + ': ' + re + ' -> ' + JSON.stringify(texto.slice(i, m.index + 70)))
      }
    }
    /* nomes de pessoas do cliente: comparados por resumo, nunca por texto */
    for (const achado of pessoasNoTexto(texto)) {
      falhou = true
      console.error('NEGADO em ' + ficheiro.slice(base.length + 1) + ': nome de pessoa do cliente -> ' + JSON.stringify(texto.slice(Math.max(0, achado.inicio - 70), achado.fim + 70)))
    }
    /* uma ligacao citada (fonte) e texto que o leitor segue; um recurso
       carregado (script, folha, imagem) e rede — o site abre offline. */
    const semLigacoes = texto
      .replace(/<a\b[^>]*href="[^"]*"[^>]*>/gi, '<a>')
      .replace(/http:\/\/www\.w3\.org[^\s"']*/g, '')
    const externo = semLigacoes.match(/(?:src|href)\s*=\s*["']https?:\/\//i)
      || semLigacoes.match(/url\(\s*["']?https?:/i)
      || semLigacoes.match(/@import\s+["']?https?:/i)
    if (externo) {
      falhou = true
      console.error('RECURSO EXTERNO em ' + ficheiro.slice(base.length + 1))
    }
  }

  if (falhou) {
    console.error('FALHA: o conteudo publico tem material que nao deve sair. Nada foi publicado.')
    process.exit(1)
  }

  console.log('publicado em ' + base)
  console.log('ficheiros: ' + FICHEIROS.length + ' + ' + CSVS.length + ' CSV')
}

/* Duas arvores a partir da mesma fonte: `build/site/` (os artefactos do deck, com
 * o build-sha de cada um) e `build/produto/` (a variante sanitizada do produto).
 * Exige --sha: sem o marcador nao ha como provar o que esta no ar. */
/* ------------------------------------------------------------ modoBuild */
/** Construçao dupla: `build/site/` (artefactos com build-sha) + `build/produto/` (sanitizado).
 * Alem disso, gera `build/site/index.html` — o catalogo hub dos artefactos publicaveis. */
function modoBuild(siteDir) {
  const dest = siteDir ?? join(raiz, 'build')
  const sha = shaDoArgv()
  if (!sha) {
    console.error('FALHA: build exige --sha <sha-do-commit>.')
    process.exit(1)
  }
  const meta = carregarMeta()
  const { entradas, exclusoes, problemas } = validar(meta, versionados())
  if (problemas.length) {
    for (const p of problemas) console.error('FALHA: ' + p)
    console.error('FALHA: o manifesto nao esta em sintonia — nada foi construido.')
    process.exit(1)
  }

  /* O destino e limpo antes de construir: um ficheiro de uma versao
   * anterior que fique no site e um ficheiro publicado sem ninguem decidir. */
  rmSync(join(dest, 'site'), { recursive: true, force: true })
  rmSync(join(dest, 'produto'), { recursive: true, force: true })

  /* Artefactos do deck — host pages apenas. Injeta build-sha via construirSite.
   * O site e construido antes do catalogo: e o catalogo que precisa de saber
   * que media ficou published para a indexar. */
  const dirSite = join(dest, 'site')
  const vers = new Set(ficheirosVersionados())
  const doSite = construirSite(entradas, dirSite, sha, (p) => readFileSync(join(raiz, p), 'utf8'), {
    versionados: vers,
    todos: ficheirosVersionados(),
    escreverAsset: (destino, caminho) => writeFileSync(destino, readFileSync(join(raiz, caminho))),
  })

  /* Catalogo hub: index.html com build-sha + noindex, declarando tudo o que foi publicado. */
  /* Sem URL_PUBLICO o hub NAO inventa um host: um default apontava para um site que
   * e de outra pessoa. Sem host configurado, a entrada do produto fica sem ligacao
   * e diz por que. */
  const urlPublico = (process.env.URL_PUBLICO || '').trim()
  const htmlHub = gerarHub(entradas, {
    nome: SITE_NAME,
    sha,
    exclusoes,
    foraDoGit: meta.foraDoGit,
    urlPublico,
    media: doSite.media,
  })
  escrever(dest, join('site', 'index.html'), injetarMetas(htmlHub, sha))

  /* Post-processamento: todas as paginas geradas pelo construtor so tem build-sha.
   * injetarMetas adiciona robots:noindex sem desfazer o que ja existe. */
  /* Post-processamento: so as paginas geradas pelo construtor. Um asset e binario:
   * le-lo como texto e reescreve-lo corrompia o ficheiro. */
  for (const f of doSite.escritos) {
    if (!f.endsWith('.html')) continue
    const caminho = join(dirSite, f)
    if (existsSync(caminho)) {
      escrever(dest, join('site', f), injetarMetas(semLigacoesInternas(readFileSync(caminho, 'utf8')), sha))
    }
  }
  const nAssets = doSite.escritos.filter((f) => !f.endsWith('.html')).length
  console.log(`site: ${doSite.escritos.length - nAssets + 1} artefacto(s) + ${nAssets} asset(s) em build/site (build-sha ${sha})`)
  principal(join(dest, 'produto'), sha)
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  if (process.argv[2] === 'build') modoBuild()
  else principal(destino, shaDoArgv())
}
