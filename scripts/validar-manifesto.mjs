#!/usr/bin/env node
/**
 * validar-manifesto.mjs — o portão do manifesto da app.
 *
 * A app é entregue na mão, no telefone: quem a abre tem de a ver como uma
 * app (ícone no ecrã principal, sem a barra do browser), e não como uma
 * página com o endereço em cima. Este portão confere que:
 *
 *   1. o manifesto é JSON válido e declara o essentials: nome, start_url,
 *      scope e ecrã standalone;
 *   2. cada ícone declarado existe mesmo no repositório, e há um de 192x192
 *      (o mínimo que o Android exige para oferecer a instalação);
 *   3. o HTML liga o manifesto e o ícone do iOS;
 *   4. o publicador sabe levar o manifesto para o site — sem isto, a app
 *      abre no browser do URL, e o portão passava à mesma.
 *
 * Uso:
 *   node scripts/validar-manifesto.mjs
 *   node scripts/validar-manifesto.mjs --raiz <dir>
 *
 * Sai com 0 quando tudo fecha e 1 quando há algum problema.
 */

import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = dirname(fileURLToPath(import.meta.url));
const RAIZ = resolve(aqui, '..');

const args = process.argv.slice(2);
const iRaiz = args.indexOf('--raiz');
const raiz = iRaiz >= 0 ? resolve(args[iRaiz + 1]) : RAIZ;

const pasta = join(raiz, 'prototypes', 'suprimentos');
const ficheiroManifesto = join(pasta, 'manifest.webmanifest');
const ficheiroHtml = join(pasta, 'index.html');
const ficheiroBuilder = join(raiz, 'scripts', 'publicar-pauta.mjs');

const problemas = [];
const linhas = [];

function add(ok, oQue, medida) {
  linhas.push([ok ? 'ok' : 'FALHA', oQue, medida]);
  if (!ok) problemas.push(oQue + (medida ? ' — ' + medida : ''));
}

/* 1 — o manifesto é JSON válido e tem o essencial. */
let manifesto = null;
if (!existsSync(ficheiroManifesto)) {
  add(false, 'o manifesto existe', 'faltou ' + ficheiroManifesto);
} else {
  try {
    manifesto = JSON.parse(readFileSync(ficheiroManifesto, 'utf8'));
    add(true, 'o manifesto é JSON válido', manifesto.short_name || manifesto.name || 'sem nome');
  } catch (e) {
    add(false, 'o manifesto é JSON válido', String(e.message).slice(0, 120));
  }
}

if (manifesto) {
  add(Boolean(manifesto.name), 'o manifesto declara o nome', manifesto.name || 'faltou');
  add(Boolean(manifesto.short_name), 'o manifesto declara o nome curto', manifesto.short_name || 'faltou');
  add(Boolean(manifesto.start_url), 'o manifesto declara o start_url', manifesto.start_url || 'faltou');
  add(Boolean(manifesto.scope), 'o manifesto declara o scope', manifesto.scope || 'faltou');
  add(manifesto.display === 'standalone', 'o ecrã é standalone (sem barra de browser)', manifesto.display || 'faltou');
  add(
    !manifesto.start_url || !manifesto.start_url.startsWith('http'),
    'o start_url é relativo (o site vive num sub-caminho)',
    manifesto.start_url || 'faltou',
  );

  /* 2 — os ícones existem e há o de 192x192. */
  const icones = Array.isArray(manifesto.icons) ? manifesto.icons : [];
  add(icones.length > 0, 'o manifesto declara ícones', icones.length + ' ícone(s)');
  for (const i of icones) {
    const alvo = join(pasta, i.src || '');
    add(Boolean(i.src) && existsSync(alvo), 'o ícone ' + (i.src || '?') + ' existe', existsSync(alvo) ? 'ok' : 'faltou');
  }
  add(
    icones.some((i) => String(i.sizes || '').includes('192x192')),
    'há um ícone de 192x192 (o mínimo do Android)',
    icones.map((i) => i.sizes).join(', '),
  );
  add(
    icones.some((i) => String(i.purpose || '').includes('maskable')),
    'há um ícone maskable (o Android recorta o ícone)',
    icones.map((i) => i.purpose || 'any').join(', '),
  );
}

/* 3 — o HTML liga o manifesto e o ícone do iOS. */
if (existsSync(ficheiroHtml)) {
  const html = readFileSync(ficheiroHtml, 'utf8');
  add(/rel="manifest"/.test(html), 'o HTML liga o manifesto', 'ok');
  add(/rel="apple-touch-icon"/.test(html), 'o HTML traz o ícone do iOS', 'ok');
  add(/name="mobile-web-app-capable"/.test(html), 'o HTML declara a app capability', 'ok');
} else {
  add(false, 'o HTML da app existe', 'faltou');
}

/* 4 — o publicador sabe levar o manifesto para o site. */
if (existsSync(ficheiroBuilder)) {
  const builder = readFileSync(ficheiroBuilder, 'utf8');
  add(
    builder.includes("'.webmanifest'"),
    'o publicador leva o .webmanifest para o site',
    builder.includes("'.webmanifest'") ? 'ok' : 'a extensão não está na lista',
  );
} else {
  add(false, 'o publicador existe', 'faltou');
}

/* --------------------------------------------------------------- saida --- */

for (const [estado, oQue, medida] of linhas) {
  console.log('  ' + (estado === 'ok' ? 'OK  ' : 'FALHA') + '  ' + oQue.padEnd(52) + '  ' + medida);
}

if (problemas.length) {
  console.error('');
  for (const p of problemas) console.error('FALHA: ' + p);
  console.error('');
  console.error('MANIFESTO: ' + problemas.length + ' problema(s)');
  process.exit(1);
}

console.log('');
console.log('MANIFESTO: ' + linhas.length + ' verificações ok, 0 falhas');
process.exit(0);
