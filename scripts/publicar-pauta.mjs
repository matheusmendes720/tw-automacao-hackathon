/* Constroi a variante publica dos artefactos do desafio.
 *
 * O repositorio e PRIVADO (sigilo 5.1.f do Regulamento GP SENAI). O que vai
 * para o GitHub Pages e um subconjunto: o produto de dados com dados DEMO,
 * a cadeia de valor e as duas pecas de design (prototipo de produto e
 * direccao visual) — sem brief, sem dossies, sem paths internos e sem o
 * nome do cliente.
 *
 * Este script e a unica fonte da variante publica. Nao ha copia mantida a mao:
 * o conteudo publico e sempre gerado a partir daqui, e o build falha se
 * sobrar algo que nao devia.
 *
 * Uso: node scripts/publicar-pauta.mjs <pasta-de-destino>
 *
 * Duas fontes:
 *   repo    — este repositorio: o produto de dados e a cadeia de valor.
 *   desafio — o repositorio do desafio: o prototipo de produto e a direccao
 *             visual. Em CI e' um checkout; localmente, por defeito, o
 *             checkout vizinho. A variavel DESAFIO_DIR aponta para ele.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const raiz = resolve(aqui, '..')
const destino = resolve(process.argv[2] || join(raiz, 'build', 'publico'))

/* Raiz do repositorio do desafio: as duas pecas de design vivem la. */
const desafioDir = resolve(process.env.DESAFIO_DIR || join(raiz, '..', 'tw-automacao-desafio'))

/* ------------------------------------------------------------ 1. lista branca */
const FICHEIROS = [
  /* o produto de dados */
  { de: 'repo:prototypes/plano/index.html', para: 'index.html' },
  { de: 'repo:prototypes/plano/app.css', para: 'app.css' },
  { de: 'repo:prototypes/plano/app.js', para: 'app.js' },
  { de: 'repo:prototypes/plano/data.js', para: 'data.js' },
  { de: 'repo:prototypes/plano/product.md', para: 'product.md' },
  { de: 'repo:prototypes/plano/gerar-data.mjs', para: 'gerar-data.mjs' },
  /* a cadeia de valor */
  { de: 'repo:docs/knowledge-base/diagramas.html', para: 'diagramas.html' },
  /* as duas pecas de design (repo do desafio) */
  { de: 'desafio:prototipo.html', para: 'prototipo.html' },
  { de: 'desafio:docs/panorama/mood-board.html', para: 'mood-board.html' },
  { de: 'desafio:docs/panorama/frames/*.jpg', para: 'frames/*', binario: true },
]
const CSVS = ['ordens.csv', 'capacidade.csv', 'apontamentos.csv', 'tempos_padrao.csv', 'materiais.csv', 'instalacoes.csv']

/* Ficheiros que vao para o repo publico tal e qual (sem transformacao). */
const VERBATIM = [
  { de: 'repo:scripts/publico/README.md', para: 'README.md' },
  { de: 'repo:scripts/publico/LEIA-ME.txt', para: 'LEIA-ME.txt' },
  { de: 'repo:scripts/publico/artefactos.html', para: 'artefactos.html' },
  { de: 'repo:scripts/publico/pages.yml', para: '.github/workflows/pages.yml' },
  { de: 'repo:scripts/publico/verificar-publicacao.mjs', para: 'scripts/verificar-publicacao.mjs' },
]

/* ------------------------------------------------------------ 2. caminhos internos */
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
  'docs/panorama/panorama.html': 'a peca interna',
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
  /* ---- as duas pecas de design (repo do desafio) ----
     Vem primeiro, porque o texto e do cliente (marca, percurso, evento) e das
     regras do concurso. Cada regra reescreve o bloco inteiro, para o texto
     publicado ficar natural em vez de traduzido — se corressem depois das
     regras genericas, o nome do cliente ja teria virado "a empresa" e o
     casamento deixava de funcionar. */
  [/<title>Pauta — Grand Prix SENAI de Inova[cç][aã]o 2026 · TW Automa[cç][aã]o<\/title>/g,
    '<title>Pauta · protótipo de produto</title>'],
  [/<meta name="description" content="Protótipo da Pauta de Produção e Prazos:[^"]*Demonstração do desafio apresentado pela TW Automa[cç][aã]o\.">/g,
    '<meta name="description" content="Protótipo da Pauta de Produção e Prazos: ordem de serviço com data de entrega prometida, capacidade da oficina, roteiro padronizado e custo atrelado ao equipamento.">'],
  [/<div class="selo-marca">\s*<span class="reg" aria-hidden="true"><\/span>[^<]*<\/div>/g,
    '<div class="selo-marca"><span class="reg" aria-hidden="true"></span> PAUTA</div>'],
  [/<p class="sub">A folha de ordem de serviço que diz <em>o que fazer<\/em>, <em>quanto tempo leva<\/em> e <em>quando fica pronto<\/em>\. Demonstração do desafio apresentado pela TW Automa[cç][aã]o\.<\/p>/g,
    '<p class="sub">A folha de ordem de serviço que diz <em>o que fazer</em>, <em>quanto tempo leva</em> e <em>quando fica pronto</em>. Demonstração do produto.</p>'],
  [/<title>Mood board — TW Automa[cç][aã]o · dire[cç][aã]o visual do pitch \(GP SENAI 2026\)<\/title>/g,
    '<title>Mood board · direção visual</title>'],
  [/<meta name="description" content="Dire[cç][aã]o visual do pitch para a TW Automa[cç][aã]o:[^"]*">/g,
    '<meta name="description" content="Direção visual: paleta de marca, luz, câmera, composição, textura e frames cinematográficos de referência.">'],
  [/<p class="kicker">TW Automa[cç][aã]o · Grand Prix SENAI de Inova[cç][aã]o 2026 · demoday 03\/12<\/p>/g,
    '<p class="kicker">PAUTA · direção visual</p>'],
  [/MOOD BOARD — TW Automa[cç][aã]o/g, 'MOOD BOARD — direção visual'],
  [/Como a TW Automa[cç][aã]o deve aparecer em v[ií]deo/g, 'Como a operação deve aparecer em vídeo'],
  [/As imagens do pitch s[aã]o de onde a TW opera/g, 'As imagens são de onde a operação acontece'],
  [/O mundo do cliente antes de qualquer/g, 'O mundo da operação antes de qualquer'],
  /* a razao social do cliente: nao basta trocar o nome comercial */
  [/<li><b>Cliente<\/b> TW Manutenção e Automa[cç][aã]o Industrial Ltda<\/li>/g,
    '<li><b>Contexto</b> montagem de quadros e equipamentos industriais</li>'],
  [/Laranja TW/g, 'Laranja da marca'],
  [/Amarelo TW/g, 'Amarelo da marca'],
  [/Vermelho TW/g, 'Vermelho da marca'],
  [/laranja = TW/g, 'laranja = a marca'],
  [/para o que é a TW/g, 'para o que é da marca'],
  [/Peça de cliente:/g, 'Peça de marca:'],
  [/O pitch tem 5 minutos \(regra 11 do edital: 5 min de pitch \+ 3 min de perguntas\)/g,
    'A apresentação tem 5 minutos (5 de apresentação + 3 de perguntas)'],
  [/O edital exige originalidade/g, 'A apresentação exige originalidade'],
  /* o rodape: a peca interna declara sigilo, cita o site do cliente e as
     regras do concurso. Na variante publica saem os tres. */
  [/<p class="sig">[\s\S]*?<\/p>\s*/g, ''],
  [/<ul class="sources">[\s\S]*?<\/ul>/g,
    '<ul class="sources"><li>Paleta extraída por amostragem de pixel da marca; imagens originais geradas para este documento.</li></ul>'],
  [/Pe[cç]a interna de prepara[cç][aã]o ao demoday de 03\/12\/2026\. Elaborada em 30\/11\/2026\./g,
    'Peça de direção visual: paleta, luz, câmera, composição, textura e frames de referência.'],
  [/Demonstração do desafio apresentado pela TW Automa[cç][aã]o\.?/g, 'Demonstração do produto'],

  /* cliente e concurso */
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
  [/\bbanca\b/g, 'jurado'],
  [/\bmentoria\b/g, 'acompanhamento'],
  [/\bdemoday\b/g, 'demonstracao'],
  [/visita t[eé]cnica/g, 'visita a operacao'],
  [/\bdesafio\b/g, 'caso'],
  [/\bDesafio\b/g, 'Caso'],
  [/\bsigilo\b/g, 'reservado'],
  [/\bconfidencial\b/g, 'reservado'],
  [/\bprivad[oa]s?\b/g, 'reservados'],
  /* a traducao automatica deixa artigos e concordancia a pedir: corrigem-se */
  [/pela a empresa/g, 'pela empresa'],
  [/da a empresa/g, 'da empresa'],
  [/à a empresa/g, 'à empresa'],
  [/a a empresa/g, 'a empresa'],
  [/a jurado/g, 'o jurado'],
  [/o chamado/g, 'a chamada'],
  [/do chamada/g, 'da chamada'],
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
]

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

/* ------------------------------------------------------------ 3. negacao */
/* Se sobrar qualquer um destes padroes no conteudo publico, o build falha.
 * E o que garante que uma frase nova no repositorio privado nao vaza sem
 * alguem dar por isso. */
const NEGADO = [
  /TW Automa[cç][aã]o/i,
  /\bTW\b/,
  /Manutenção e Automa[cç][aã]o Industrial/i,
  /twautomacao/i,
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
]

/* ------------------------------------------------------------ execucao */
function aplicarRegras(texto) {
  let s = texto
  for (const [re, rep] of REGRAS) {
    s = s.replace(re, rep)
  }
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

const raizDe = (origem) => (origem === 'repo' ? raiz : origem === 'desafio' ? desafioDir : null)

const escapar = (s) => s.replace(/[.*+?^()|[\]\\]/g, '\\$&')

/* resolve um padrao 'fonte:caminho' (com * no ultimo elemento) */
function resolver(de) {
  const i = de.indexOf(':')
  const origem = de.slice(0, i)
  const caminho = de.slice(i + 1)
  const base = raizDe(origem)
  if (!base) throw new Error('fonte desconhecida: ' + de)
  const j = caminho.lastIndexOf('/')
  const dir = j < 0 ? '' : caminho.slice(0, j)
  const padrao = j < 0 ? caminho : caminho.slice(j + 1)
  const alvo = dir ? join(base, ...dir.split('/')) : base
  if (!padrao.includes('*')) return [{ nome: padrao, ficheiro: join(alvo, padrao) }]
  const re = new RegExp('^' + escapar(padrao).split('\\*').join('[^/]*') + '$')
  return readdirSync(alvo)
    .filter((n) => re.test(n))
    .sort()
    .map((n) => ({ nome: n, ficheiro: join(alvo, n) }))
}

const publicados = []

function registar(destinoRel) {
  publicados.push(destinoRel.split('\\').join('/'))
}

function escrever(destinoRel, conteudo) {
  const alvo = join(destino, destinoRel)
  mkdirSync(dirname(alvo), { recursive: true })
  writeFileSync(alvo, conteudo, 'utf8')
  registar(destinoRel)
}

mkdirSync(destino, { recursive: true })

for (const f of FICHEIROS) {
  const encontrados = resolver(f.de)
  if (encontrados.length === 0) throw new Error('nada encontrado para ' + f.de)
  for (const { nome, ficheiro } of encontrados) {
    if (f.binario) {
      const rel = f.para.replace('*', nome)
      const alvo = join(destino, ...rel.split('/'))
      mkdirSync(dirname(alvo), { recursive: true })
      copyFileSync(ficheiro, alvo)
      registar(rel)
    } else {
      const bruto = readFileSync(ficheiro, 'utf8')
      escrever(f.para, aplicarRegras(bruto))
    }
  }
}

/* CSVs: os dados sao sinteticos (DEMO); so mudam os rotulos */
for (const csv of CSVS) {
  const bruto = readFileSync(join(raiz, 'docs', 'datasets', csv), 'utf8')
  escrever(join('dados', csv), aplicarRegras(bruto))
}

/* ficheiros publicos escritos a mao (README, instrucoes, indice, workflow) */
for (const f of VERBATIM) {
  const [{ ficheiro }] = resolver(f.de)
  escrever(f.para, readFileSync(ficheiro, 'utf8'))
}

/* manifesto: a lista do que esta publicado. E o que permite ao CI limpar o
 * que uma publicacao anterior geriu e esta ja nao gera. */
const manifesto = [
  '# manifesto da publicacao — ficheiros gerados (um por linha)',
  '# este ficheiro e escrito pelo gerador; nao o edites a mao',
  ...publicados.sort().map((p) => '* ' + p),
].join('\n') + '\n'
writeFileSync(join(destino, 'MANIFESTO.txt'), manifesto, 'utf8')

/* ------------------------------------------------------------ verificacao */
function percorrer(dir, acc) {
  for (const nome of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, nome.name)
    if (nome.isDirectory()) percorrer(p, acc)
    else acc.push(p)
  }
  return acc
}

/* so texto: um JPEG lido como texto da bytes a toa e pode casar padroes */
const EXTENSOES_TEXTO = new Set(['.html', '.css', '.js', '.mjs', '.md', '.txt', '.csv', '.json', '.yml', '.yaml', '.svg'])
const eTexto = (f) => EXTENSOES_TEXTO.has(f.slice(f.lastIndexOf('.')).toLowerCase())

let falhou = false
for (const ficheiro of percorrer(destino, [])) {
  if (!eTexto(ficheiro)) continue
  const texto = readFileSync(ficheiro, 'utf8')
  for (const re of NEGADO) {
    const m = texto.match(re)
    if (m) {
      falhou = true
      const i = Math.max(0, m.index - 70)
      console.error('NEGADO em ' + ficheiro.slice(destino.length + 1) + ': ' + re + ' -> ' + JSON.stringify(texto.slice(i, m.index + 70)))
    }
  }
  const externo = texto
    .replace(/http:\/\/www\.w3\.org[^\s"']*/g, '')
    .replace(/https?:\/\/matheusmendes720\.github\.io\/pauta[^\s"'<>)]*/g, '')
    .match(/https?:\/\//)
  if (externo) {
    falhou = true
    console.error('RECURSO EXTERNO em ' + ficheiro.slice(destino.length + 1))
  }
}

if (falhou) {
  console.error('FALHA: o conteudo publico tem material que nao deve sair. Nada foi publicado.')
  process.exit(1)
}

console.log('publicado em ' + destino)
console.log('ficheiros: ' + publicados.length + ' (+ manifesto)')
