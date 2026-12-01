#!/usr/bin/env node
/**
 * validar-indice.mjs — o portão do índice central (`docs/INDICE.md`).
 *
 * O índice é a porta de entrada do conhecimento do repo. Este script garante que
 * ele não mente:
 *
 *   1. todo o `caminho` do §2 existe no disco;
 *   2. nenhum `id` está repetido;
 *   3. toda a aresta declarada (§3) aponta para ids que existem no §2;
 *   4. nenhum conhecimento órfão: todo `docs/ ** / *.md|html` (fora de `docs/privado/`
 *      e do próprio índice) tem nó no §2;
 *   5. nenhuma menção pendurada nova: toda a menção `docs/...` que os documentos
 *      indexados fazem resolve para um nó, ou está registada no §6 (dívida);
 *   6. nenhum `RN-xx` pendurado novo: todo o id de regra citado é definido num
 *      documento indexado, ou está no §6;
 *   7. `docs/grafo.json` é exactamente o que este ficheiro produz.
 *
 * Uso:
 *   node scripts/validar-indice.mjs           # verifica (CI usa este)
 *   node scripts/validar-indice.mjs --emit    # reescreve docs/grafo.json
 *   node scripts/validar-indice.mjs --emit --raiz <dir>
 *
 * Sai com 0 quando tudo fecha e 1 quando há pelo menos um problema.
 */

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const INDICE = 'docs/INDICE.md';
const GRAFO = 'docs/grafo.json';
const PRIVADO = 'docs/privado';

const TIPOS_NO = [
  'contrato',
  'edital',
  'pesquisa',
  'desafio',
  'conhecimento',
  'spec',
  'artefato',
  'dataset',
  'solucao',
  'pitch',
  'processo',
  'app',
  'protegido',
];
const TIPOS_ARESTA = ['deriva-de', 'documenta', 'implementa', 'alimenta', 'visualiza', 'publica', 'espelha'];

/* --------------------------------------------------------------- utilidades */

const args = process.argv.slice(2);
const EMITIR = args.includes('--emit');
const iRaiz = args.indexOf('--raiz');
const base = iRaiz > -1 && args[iRaiz + 1] ? resolve(args[iRaiz + 1]) : RAIZ;

const ler = (rel) => readFileSync(join(base, rel), 'utf8');
const existe = (rel) => existsSync(join(base, rel));

function limparCelula(celula) {
  let c = celula.trim();
  const d = c.match(/^`([^`]+)`$/);
  if (d) c = d[1];
  return c.trim();
}

/** Divide uma linha de tabela markdown em células, respeitando `|` dentro de backticks. */
function celulas(linha) {
  const brutas = [];
  let atual = '';
  let dentro = false;
  for (const ch of linha) {
    if (ch === '`') dentro = !dentro;
    if (ch === '|' && !dentro) {
      brutas.push(atual);
      atual = '';
    } else atual += ch;
  }
  brutas.push(atual);
  return brutas.slice(1, -1).map((c) => c.trim());
}

/** Percorre o INDICE.md e devolve as tabelas por secção (`## N.`). */
function lerIndice() {
  const texto = ler(INDICE);
  const secoes = new Map();
  let secao = 0;
  for (const linha of texto.split(/\r?\n/)) {
    const t = linha.match(/^##\s+(\d+)\./);
    if (t) {
      secao = Number(t[1]);
      continue;
    }
    if (!linha.trim().startsWith('|')) continue;
    const c = celulas(linha);
    if (c.length < 2) continue;
    if (c.every((x) => x === '' || /^-+$/.test(x))) continue;
    // a linha de cabeçalho não é dado
    if (/^(id|de|ficheiro|fam[íi]lia)$/i.test(limparCelula(c[0] ?? ''))) continue;
    if (!secoes.has(secao)) secoes.set(secao, []);
    secoes.get(secao).push(c);
  }
  return secoes;
}

/** Todos os ficheiros `docs/ ** / *.md|html` que têm de estar indexados. */
function ficheirosDeConhecimento() {
  const acc = [];
  const andar = (rel) => {
    for (const entrada of readdirSync(join(base, rel), { withFileTypes: true })) {
      const r = rel + '/' + entrada.name;
      if (entrada.isDirectory()) {
        if (r === PRIVADO) continue;
        andar(r);
      } else if (/\.(md|html)$/.test(entrada.name) && r !== INDICE) {
        acc.push(r);
      }
    }
  };
  andar('docs');
  return acc.sort();
}

/* ------------------------------------------------------------------- leitura */

const problemas = [];
const avisos = [];
const falha = (tipo, detalhe) => problemas.push({ tipo, detalhe });

if (!existe(INDICE)) {
  console.error(`FALHA: falta ${INDICE}. O portão não fecha sem o índice.`);
  process.exit(1);
}

const secoes = lerIndice();
const nos = (secoes.get(2) || []).map((c) => ({
  id: limparCelula(c[0] ?? ''),
  tipo: limparCelula(c[1] ?? ''),
  caminho: limparCelula(c[2] ?? ''),
  oque: (c[3] ?? '').trim(),
}));
const arestas = (secoes.get(3) || []).map((c) => ({
  de: limparCelula(c[0] ?? ''),
  tipo: limparCelula(c[1] ?? ''),
  para: limparCelula(c[2] ?? ''),
  porque: (c[3] ?? '').trim(),
}));
const dividas = (secoes.get(6) || []).map((c) => ({
  ficheiro: limparCelula(c[0] ?? ''),
  mencao: limparCelula(c[1] ?? ''),
  tipo: limparCelula(c[2] ?? ''),
  porque: (c[3] ?? '').trim(),
}));
// §7: dono de cada família de ids (a nomenclatura tem um dono só) — resolvido depois dos nós
const donosBrutos = [];
for (const c of secoes.get(7) || []) {
  const familia = limparCelula(c[0] ?? '');
  const dono = limparCelula(c[1] ?? '');
  if (familia && dono) donosBrutos.push({ familia, dono });
}

/* --------------------------------------------------------- 1. nós e caminhos */

const porId = new Map();
for (const no of nos) {
  if (!no.id || !no.tipo || !no.caminho) {
    falha('no-incompleto', `linha de §2 sem id/tipo/caminho: ${JSON.stringify(no)}`);
    continue;
  }
  if (!TIPOS_NO.includes(no.tipo)) falha('tipo-desconhecido', `${no.id}: tipo «${no.tipo}» fora de ${TIPOS_NO.join(', ')}`);
  if (porId.has(no.id)) falha('id-duplicado', `${no.id} aparece mais de uma vez em §2`);
  porId.set(no.id, no);
  if (!no.oque) avisos.push(`${no.id}: sem descrição em §2`);
  if (!existe(no.caminho)) falha('caminho-inexistente', `${no.id}: ${no.caminho} não existe`);
}

/* ------------------------------------------------------ 2. arestas declaradas */

// donos das famílias de ids, agora que o §2 está lido
const donos = new Map();
for (const { familia, dono } of donosBrutos) {
  const no = porId.get(dono);
  if (no) donos.set(familia, no.caminho);
  else falha('dono-desconhecido', `§7: dono de ${familia} («${dono}») não está em §2`);
}

for (const a of arestas) {
  if (!TIPOS_ARESTA.includes(a.tipo)) falha('aresta-tipo', `${a.de} -> ${a.para}: tipo «${a.tipo}» fora de ${TIPOS_ARESTA.join(', ')}`);
  if (!porId.has(a.de)) falha('aresta-orfa', `${a.de} -> ${a.para}: origem não está em §2`);
  if (!porId.has(a.para)) falha('aresta-orfa', `${a.de} -> ${a.para}: destino não está em §2`);
  if (!a.porque) avisos.push(`${a.de} -> ${a.para}: sem porquê`);
}

/* ------------------------------------------------------------ 3. cobertura */

const cobertura = ficheirosDeConhecimento();
const caminhosIndexados = new Set(nos.map((n) => n.caminho));
for (const f of cobertura) {
  if (!caminhosIndexados.has(f)) falha('nao-indexado', `${f} existe em docs/ e não tem nó em §2`);
}

/* ------------------------------------------ 4. menções e ids de regra em uso */

const caminhoPorTexto = new Map(nos.map((n) => [n.caminho, n.id]));
const dividasCaminho = new Map();
const dividasId = new Map();
for (const d of dividas) {
  if (d.tipo === 'caminho') dividasCaminho.set(`${d.ficheiro}|${d.mencao}`, d);
  else if (d.tipo === 'id') dividasId.set(`${d.ficheiro}|${d.mencao}`, d);
  // 'divergencia' é julgamento humano: entra no grafo como nota, sem verificação automática
  else if (d.tipo !== 'divergencia') falha('divida-tipo', `${d.ficheiro}: tipo de pendência «${d.tipo}» (esperado caminho, id ou divergencia)`);
}

const RE_CAMINHO = /docs\/[\w./-]+\.(?:md|html|csv|json)/g;
const RE_REGRA = /\bRN-\d{2}\b/g;

const textos = new Map();
for (const no of nos) {
  if (!/\.(md|html)$/.test(no.caminho) || !existe(no.caminho)) continue;
  textos.set(no.caminho, ler(no.caminho));
}

// resolução de menções: caminho exacto de um nó, ou ficheiro dentro de um nó que é pasta
const pastasIndexadas = new Set(
  nos.map((n) => n.caminho).filter((c) => c.endsWith('/')),
);
const resolveMencao = (alvo) => {
  // o próprio índice pode (e deve) ser mencionado pelo README e pelo AGENTS
  if (alvo === INDICE) return null;
  if (caminhosIndexados.has(alvo)) return caminhoPorTexto.get(alvo);
  const pasta = alvo.slice(0, alvo.lastIndexOf('/') + 1);
  if (pastasIndexadas.has(pasta)) {
    const noPasta = nos.find((n) => n.caminho === pasta);
    return noPasta ? noPasta.id : null;
  }
  return null;
};

// definições de regras: só o documento dono da família (§7) define
const regrasDefinidas = new Set();
for (const [familia, dono] of donos) {
  const prefixo = familia.replace(/x/g, '').replace(/-+$/, '');
  const textoDono = textos.get(dono);
  if (!textoDono) {
    avisos.push(`dono de ${familia} (${dono}) não é um documento indexado`);
    continue;
  }
  for (const linha of textoDono.split(/\r?\n/)) {
    if (!linha.trim().startsWith('|')) continue;
    for (const c of celulas(linha)) {
      const v = limparCelula(c);
      if (v.startsWith(prefixo + '-') && new RegExp(`^${prefixo}-\\d{2}$`).test(v)) regrasDefinidas.add(v);
    }
  }
}

const mencoesVivas = new Map(); // caminho mencionado -> Set de quem menciona
const regrasCitadas = new Map(); // id -> Set de quem cita
const citacoes = new Map(); // «de -> para» -> contagem

for (const [caminho, texto] of textos) {
  const linhas = texto.split(/\r?\n/);
  for (let i = 0; i < linhas.length; i += 1) {
    const linha = linhas[i];
    for (const m of linha.matchAll(RE_CAMINHO)) {
      const alvo = m[0];
      if (!mencoesVivas.has(alvo)) mencoesVivas.set(alvo, new Set());
      mencoesVivas.get(alvo).add(caminho);
      const idAlvo = resolveMencao(alvo);
      if (!idAlvo) {
        // menção ao próprio índice é legítima e não é uma aresta
        if (alvo === INDICE) continue;
        if (!dividasCaminho.has(`${caminho}|${alvo}`)) {
          falha('mencao-pendurada', `${caminho}:${i + 1} menciona ${alvo}, que não é nó e não está em §6`);
        }
      } else if (idAlvo !== caminhoPorTexto.get(caminho)) {
        const chave = `${caminhoPorTexto.get(caminho)} -> ${idAlvo}`;
        citacoes.set(chave, (citacoes.get(chave) || 0) + 1);
      }
    }
    for (const m of linha.matchAll(RE_REGRA)) {
      const id = m[0];
      if (!regrasCitadas.has(id)) regrasCitadas.set(id, new Set());
      regrasCitadas.get(id).add(caminho);
      if (!regrasDefinidas.has(id) && !dividasId.has(`${caminho}|${id}`)) {
        falha('regra-pendurada', `${caminho}:${i + 1} cita ${id}, que nenhum documento define e não está em §6`);
      }
    }
  }
}

// a dívida registada tem de continuar a existir (senão a tabela mente)
for (const [chave, d] of dividasCaminho) {
  if (!mencoesVivas.has(d.mencao)) {
    falha('divida-resolvida', `${d.ficheiro} já não menciona ${d.mencao}: remover a linha do §6`);
  }
}
for (const [chave, d] of dividasId) {
  if (!regrasCitadas.has(d.mencao)) {
    falha('divida-resolvida', `${d.ficheiro} já não cita ${d.mencao}: remover a linha do §6`);
  }
  if (regrasDefinidas.has(d.mencao)) {
    falha('divida-resolvida', `${d.mencao} passou a estar definida: remover a linha do §6`);
  }
}

/* ------------------------------------------------------------------ 5. grafo */

const arestasOrdenadas = [...citacoes.entries()]
  .map(([chave, n]) => {
    const [de, para] = chave.split(' -> ');
    return { de, para, tipo: 'cita', mencoes: n };
  })
  .sort((a, b) => (a.de + a.para).localeCompare(b.de + b.para));

const declaradas = arestas
  .map((a) => ({ de: a.de, tipo: a.tipo, para: a.para, porque: a.porque }))
  .sort((a, b) => (a.de + a.tipo + a.para).localeCompare(b.de + b.tipo + b.para));

const nosOrdenados = [...nos]
  .map((n) => ({ id: n.id, tipo: n.tipo, caminho: n.caminho, o_que_e: n.oque }))
  .sort((a, b) => a.id.localeCompare(b.id));

const ligados = new Set();
for (const a of [...declaradas, ...arestasOrdenadas]) {
  ligados.add(a.de);
  ligados.add(a.para);
}
const isolados = nosOrdenados.filter((n) => !ligados.has(n.id)).map((n) => n.id);

const grafo = {
  gerado_por: 'scripts/validar-indice.mjs',
  fonte: INDICE,
  nos: nosOrdenados,
  arestas: declaradas,
  citacoes: arestasOrdenadas,
  dividas: dividas.map((d) => ({ ficheiro: d.ficheiro, mencao: d.mencao, tipo: d.tipo, porque: d.porque })),
  resumo: {
    nos: nosOrdenados.length,
    arestas_declaradas: declaradas.length,
    citacoes: arestasOrdenadas.length,
    isolados,
    regras_definidas: [...regrasDefinidas].sort(),
    regras_citadas: [...regrasCitadas.keys()].sort(),
  },
};

const grafoTexto = JSON.stringify(grafo, null, 2) + '\n';
// Compara conteudo, não bytes: num checkout Windows com core.autocrlf=true o
// ficheiro vem com CRLF e o portao estaria a medir o sistema de ficheiros, nao o grafo.
const grafoAtual = existe(GRAFO) ? ler(GRAFO).replace(/\r\n/g, '\n') : null;

if (EMITIR) {
  writeFileSync(join(base, GRAFO), grafoTexto, 'utf8');
} else if (grafoAtual === null) {
  falha('grafo-ausente', `falta ${GRAFO}: corre node scripts/validar-indice.mjs --emit`);
} else if (grafoAtual !== grafoTexto) {
  falha('grafo-desactualizado', `${GRAFO} não corresponde ao ${INDICE}: corre --emit e commita`);
}

/* ----------------------------------------------------------------- relatório */

console.log('Índice central — verificação');
console.log(`raiz:     ${base}`);
console.log(`índice:   ${INDICE}`);
console.log(`modo:     ${EMITIR ? 'emitir (reescreve o grafo)' : 'verificar'}`);
console.log('');
console.log(`nós:                 ${nosOrdenados.length}`);
console.log(`arestas declaradas:  ${declaradas.length}`);
console.log(`arestas cita:        ${arestasOrdenadas.length}`);
console.log(`dívidas registadas:  ${dividas.length}`);
console.log(`documentos cobertos: ${cobertura.length - [...cobertura].filter((f) => !caminhosIndexados.has(f)).length}/${cobertura.length}`);
console.log(`regras definidas:    ${regrasDefinidas.size} (${[...regrasDefinidas].sort().join(' ') || 'nenhuma'})`);
console.log(`regras citadas:      ${regrasCitadas.size} (${[...regrasCitadas.keys()].sort().join(' ') || 'nenhuma'})`);
console.log(`nós isolados:        ${isolados.length ? isolados.join(', ') : 'nenhum'}`);
if (avisos.length) {
  console.log('');
  console.log('avisos:');
  for (const a of avisos) console.log(`  · ${a}`);
}
console.log('');
if (problemas.length === 0) {
  console.log('ÍNDICE: OK — o grafo fecha e o JSON está em sintonia.');
  process.exit(0);
}
console.log(`ÍNDICE: FALHA — ${problemas.length} problema(s):`);
for (const p of problemas) console.log(`  · [${p.tipo}] ${p.detalhe}`);
process.exit(1);
