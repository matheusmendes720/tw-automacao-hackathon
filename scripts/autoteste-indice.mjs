#!/usr/bin/env node
/**
 * autoteste-indice.mjs — prova que `validar-indice.mjs` não é vazio.
 *
 * Copia o mínimo que o portão lê para um directorio temporário, confirma que a
 * cópia intacta passa (exit 0) e aplica quatro mutações adversariais, uma por
 * cópia nova, exigindo que cada uma falhe pelo motivo certo:
 *
 *   1. apagar uma linha de nó do §2          -> nao-indexado
 *   2. duplicar um id                        -> id-duplicado
 *   3. apontar uma aresta a um id inexistente -> aresta-orfa
 *   4. introduzir uma menção a caminho morto  -> mencao-pendurada
 *
 * Uso:   node scripts/autoteste-indice.mjs
 * Sai com 0 quando as quatro falham como devem e a cópia intacta passa.
 */

import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const INDICE = 'docs/INDICE.md';
const GRAFO = 'docs/grafo.json';
const PORTAO = 'scripts/validar-indice.mjs';

/** Copia só o que o portão precisa: os nós, o índice, o grafo e o próprio portão. */
function copiarMinimo(destino) {
  const grafo = JSON.parse(readFileSync(join(RAIZ, GRAFO), 'utf8'));
  const caminhos = new Set([INDICE, GRAFO, PORTAO, ...grafo.nos.map((n) => n.caminho)]);
  for (const rel of caminhos) {
    const src = join(RAIZ, rel);
    const dst = join(destino, rel);
    if (rel.endsWith('/')) {
      mkdirSync(dst, { recursive: true });
      continue;
    }
    mkdirSync(dirname(dst), { recursive: true });
    try {
      cpSync(src, dst, { force: true });
    } catch {
      /* caminho declarado que não existe: o portão dirá isso mesmo */
    }
  }
}

function correrPortao(dir) {
  const r = spawnSync('node', [PORTAO], { cwd: dir, encoding: 'utf8' });
  return { code: r.status, saida: (r.stdout || '') + (r.stderr || '') };
}

const casos = [
  {
    nome: 'apagar um nó do §2',
    tipo: 'nao-indexado',
    muta: (dir) => {
      const p = join(dir, INDICE);
      const linhas = readFileSync(p, 'utf8').split('\n').filter((l) => !/^\| `edital\/backlog` \|/.test(l));
      writeFileSync(p, linhas.join('\n'), 'utf8');
    },
  },
  {
    nome: 'duplicar um id',
    tipo: 'id-duplicado',
    muta: (dir) => {
      const p = join(dir, INDICE);
      writeFileSync(p, readFileSync(p, 'utf8').replace('| `edital/submissao` | edital |', '| `edital/backlog` | edital |'), 'utf8');
    },
  },
  {
    nome: 'aresta para nó inexistente',
    tipo: 'aresta-orfa',
    muta: (dir) => {
      const p = join(dir, INDICE);
      writeFileSync(p, readFileSync(p, 'utf8').replace('| `pitch/slide6` | deriva-de | `solucao/business-case` |', '| `pitch/slide6` | deriva-de | `solucao/inexistente` |'), 'utf8');
    },
  },
  {
    nome: 'menção a caminho morto',
    tipo: 'mencao-pendurada',
    muta: (dir) => {
      const p = join(dir, 'docs/knowledge-base/product-ux.md');
      writeFileSync(p, readFileSync(p, 'utf8') + '\n\nVer `docs/nao-existe.md` para o resto.\n', 'utf8');
    },
  },
];

const base = mkdtempSync(join(tmpdir(), 'indice-autoteste-'));
let falhas = 0;
const relatorio = [];

const intacta = join(base, 'intacta');
copiarMinimo(intacta);
const baseline = correrPortao(intacta);
const okBase = baseline.code === 0;
if (!okBase) falhas += 1;
relatorio.push(`baseline (cópia intacta): exit ${baseline.code} ${okBase ? 'OK' : 'FALHOU'}`);

casos.forEach((caso, i) => {
  const dir = join(base, `caso-${i + 1}`);
  copiarMinimo(dir);
  caso.muta(dir);
  const r = correrPortao(dir);
  const acertou = r.code === 1 && r.saida.includes(`[${caso.tipo}]`);
  if (!acertou) falhas += 1;
  relatorio.push(`${caso.nome}: exit ${r.code}, tipo «${caso.tipo}» ${acertou ? 'OK' : 'NÃO ENCONTRADO'}`);
});

rmSync(base, { recursive: true, force: true });

console.log('Autoteste do portão do índice');
console.log(`raiz: ${RAIZ}`);
console.log('');
for (const l of relatorio) console.log(`  · ${l}`);
console.log('');
if (falhas === 0) {
  console.log('AUTOTESTE: OK — a cópia intacta passa e as quatro mutações falham pelo motivo certo.');
  process.exit(0);
}
console.log(`AUTOTESTE: FALHA — ${falhas} caso(s) não se comportaram como esperado.`);
process.exit(1);