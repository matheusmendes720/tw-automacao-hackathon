# Bibliotecas e estilos — o que serve para um produto de dados de fábrica

> Dossiê de fontes abertas. Responde a duas perguntas que a stack do produto tem de
> fechar: **que bibliotecas dão interatividade real nos widgets** (gráficos, grelha de
> dados, grelha de widgets, folhas de cálculo, armazenamento offline) e **que registo
> visual evita que isto pareça mais um dashboard genérico**.
>
> **Restrições já decididas** (não se reavaliam aqui): stack do módulo = React + Vite +
> TypeScript + Vitest + shadcn/ui; offline-first; tema escuro único; acessibilidade
> real; **sem custo de licenciamento por cliente** (o regime é todos os direitos
> reservados).
>
> Notação: **[obs]** = observado na fonte primária; **[inf]** = inferência; **[LACUNA]** =
> não sabemos. Fontes acedidas em **01/12/2026**.

## TL;DR — decisão em minutos

1. **Gráficos: Apache ECharts 6.1.0.** É o único com **SVG *e* canvas com regra
   documentada** (>1k pontos → canvas; SVG para poucos pontos, zoom e memória) **e ARIA
   nativo**. Resolve dentro do gráfico a regra "a cor nunca é o único canal". **[obs]**
2. **Grelha de dados: TanStack Table v9 + TanStack Virtual.** Headless ⇒ a densidade, o
   tema e o foco visível ficam **no nosso código**, sem lutar contra um kit genérico.
   **[obs]**
3. **Widgets: react-grid-layout v2.4.0** — 30 KB gzip, `onLayoutChange` para persistir o
   layout no IndexedDB, suporte de teclado. **[obs]**
4. **Folhas de cálculo: SheetJS CE (v0.20.3), do CDN oficial — não do npm.** Apache-2.0
   confirmado. **[obs]**
5. **Offline: Dexie 4.4.7.** Schema, consultas reativas e fila de escrita local natural
   para sincronizar. 30 KB gzip, zero dependências. **[obs]**
6. **Design system: manter shadcn/ui (Radix).** Já decidido, MIT, zero dependências de
   runtime — o código vive no repo. Base UI e React Aria dariam mais a11y "de fábrica"
   por 162–273 KB gzip. **[obs]**
7. **A tensão que importa:** a doutrina de HMI industrial (ISA-101, via Rockwell) diz
   *"cor reservada a alarmes; tudo o resto em cinzento"*. O nosso tema tem **um único
   acento laranja** — que, num fundo grafite, **é** o canal que distingue o estado que
   exige acção. Isso obriga a uma regra: **o laranja é o estado em curso, e nada mais**.
   **[inf]**

---

## 1. As candidatas, por categoria

### 1.1 Gráficos interativos

| Candidata | Licença | Versão · data | Bundle (min/gzip) | Render | Acessibilidade | Veredito |
|---|---|---|---|---|---|---|
| **Apache ECharts** | Apache-2.0 | 6.1.0 · 19/05/2026 | 1089 / 359 KB | Canvas por omissão; SVG opcional | `option.aria` + guia oficial WAI-ARIA | **escolha** |
| Recharts | MIT | 3.11.3 · 29/11/2026 | 645 / 173 KB | SVG | prop `role` | alternativa SVG-first |
| Chart.js | MIT | 4.6.2 · 23/11/2026 | 203 / 69 KB | **Canvas** | sem ARIA na doc oficial → UNKNOWN | barato, mas canvas mata leitura |
| Observable Plot | ISC | 0.6.19 · 05/11/2026 | 373 / 124 KB | SVG | UNKNOWN | não-React; serve para exportar |
| visx | MIT | 4.0.0 · 11/06/2026 | 621 / 160 KB | SVG | fica a quem usa | primitivas, não gráficos |
| Nivo | MIT | 0.99.0 · 23/05/2025 | 175 / 61 KB (@nivo/core) | SVG e canvas | fraca | release de 2025 |
| Lightweight Charts | Apache-2.0 | 5.3.0 · 10/11/2026 | 190 / 60 KB | UNKNOWN | UNKNOWN | nicho financeiro |

**Os três factos do ECharts que decidem:** o guia oficial diz que para mais de ~1k
pontos o renderer canvas é sempre recomendado, e que desde a v5.3.0 o SVG foi
refatorado com Virtual DOM, com "performance improved by 2-10 times"; a tabela de
opções expõe um bloco `aria: {...}` e há um guia oficial de acessibilidade; e a licença
é Apache-2.0 no próprio repositório. **[obs]**

### 1.2 Grelha de dados densa

| Candidata | Licença | Versão · data | Bundle | Acessibilidade | Veredito |
|---|---|---|---|---|---|
| **TanStack Table v9 + Virtual** | MIT | 9.3.1 · 12/10/2026 e 3.14.31 · 30/11/2026 | 118 + 38 KB (41 gzip) | tu controlas o markup | **escolha** |
| AG Grid Community | MIT | 36.3.0 · 04/11/2026 | 1405 / 383 KB | ARIA e navegação por teclado incluídas | rico, mas pesado e com fronteira Enterprise |
| Glide Data Grid | MIT | 6.0.3 · 03/02/2024 | 185 / 62 KB | **canvas** → sem semântica DOM | descontinuado no canal oficial |

**A linha que corta na AG Grid:** a página oficial `community-vs-enterprise` diz que
Community é "free for everyone, including production use" e que Enterprise "requires a
licence to use in production" — e lista em Enterprise o **Excel Export** (com estilos e
fórmulas), Row Grouping, Pivot Tables, Clipboard e Master Detail. Community inclui
virtualização de colunas e linhas por omissão. **[obs]**

**O TanStack Table v9:** o blog oficial de 04/08/2026 diz que a v9 "is finally here and
stable" e que o modelo headless se mantém, com 10 adaptadores de framework. **[obs]**

### 1.3 Grelha de widgets arrastáveis

| Candidata | Licença | Versão · data | Bundle | Veredito |
|---|---|---|---|---|
| **react-grid-layout v2** | MIT | 2.4.0 · 01/12/2026 | 94 / 31 KB | **escolha** |
| dnd-kit (+ grelha própria) | MIT | core 6.3.1 · 05/12/2024 | 43 / 14 KB | melhor a11y de DnD, mas obriga a construir a grelha |
| gridstack | MIT | 14.1.1 · 17/11/2026 | 95 / 26 KB | vanilla, entra pela API |

**Os breaking changes da v2 são reais:** `width` passa a ser obrigatório (hook
`useContainerWidth`), UMD removido, React 18+ obrigatório, `verticalCompact` removido.
A v2.4.0 (01/12/2026) é "no breaking changes" e acrescenta `enableUserSelectHack` para a
matemática de estilo no arrasto. **[obs]**

### 1.4 Folhas de cálculo (XLSX/CSV)

| Candidata | Licença | Versão · data | Bundle | Veredito |
|---|---|---|---|---|
| **SheetJS CE** | Apache-2.0 | npm `xlsx` **0.18.5 · 24/03/2022** (congelado); CE actual **v0.20.3 · 18/07/2024** | 402 / 136 KB | **escolha, do CDN oficial** |
| ExcelJS | MIT | 4.4.0 · 19/10/2023 | 911 / 250 KB | mais paridade de estilos, mas parado desde jan/2025 |
| Papa Parse | MIT | 5.7.1 · 11/11/2026 | 267 KB (descomprimido) | complemento CSV |

**Os três riscos concretos do SheetJS:** (1) **o canal npm está congelado em 0.18.5
(2022)** — a doc oficial diz que `cdn.sheetjs.com` é o sítio primário de distribuição, e a
tag CE mais recente é v0.20.3 (18/07/2024); logo `npm install xlsx` **não** é a versão
CE actual. (2) **Os estilos de célula são do Pro**: a página Pro lista estilos de
célula, validação de dados e formatação condicional. (3) **A CE não avalia fórmulas** —
lê e escreve expressões e formatos numéricos, mas o motor de fórmulas é Pro.
**[obs]**

### 1.5 Offline-first e fila de sincronização

| Candidata | Licença | Versão · data | Bundle | Veredito |
|---|---|---|---|---|
| **Dexie** | Apache-2.0 | 4.4.7 · 19/10/2026 | 96 / 30 KB | **escolha** |
| idb-keyval | Apache-2.0 (`package.json`) | 6.3.0 · 08/07/2026 | 2 / 1 KB | KV mínimo para preferências |
| TanStack Query + persist | MIT | 5.108.4 · 23/11/2026 | 1762 KB (descomprimido) | encaixa se houver backend REST |
| Workbox | MIT | 7.4.1 · 04/05/2026 | 569 KB (descomprimido) | complemento PWA, não store de dados |

**Nenhuma destas é uma "fila de sincronização" pronta** — a fila é trabalho próprio
(Dexie + Query), não uma biblioteca. **[obs]**

### 1.6 Primitivas de design system

| Candidata | Licença | Versão · data | Bundle | Veredito |
|---|---|---|---|---|
| **shadcn/ui (Radix)** | MIT | CLI actual; `react-dialog` 1.3.1 · 12/10/2026 | copiado para o repo | **escolha** — já decidido |
| Base UI | MIT | `@base-ui/react` 1.9.0 · 09/10/2026 | 511 / 163 KB | melhor a11y nova, mas troca Radix |
| React Aria | Apache-2.0 | 1.22.1 · 09/10/2026 | 968 / 273 KB | o mais maduro, com curva de aprendizado |
| Ark UI | MIT | 5.40.1 · 23/11/2026 | 1050 / 291 KB (69 deps) | peso desproporcionado |
| Tremor | Apache-2.0 | 3.18.7 · **13/01/2025** | UNKNOWN | **parado há 23 meses** |
| Reablocks | Apache-2.0 | 10.3.1 · 22/06/2026 | UNKNOWN | 187 estrelas; pequena |

**shadcn/ui é o registo "copiar o código para o repositório"** — a CLI copia os
componentes para o repo, o que dá densidade industrial sem lutar contra um kit
genérico, e zero dependências de runtime. **[obs]**

---

## 2. O registo visual: como não parecer mais um dashboard genérico

A doutrina que decide não é do design de software — é do **HMI industrial**:

> "**Alarms: use bright, intense colors. Do not use these colors for anything else.**"
> "**Display background: use a non-saturated background color such as light gray.**"
> "All other objects use shades of gray so as not to distract from more important
> information."

— *Rockwell Automation Process HMI Style Guide* (white paper do fornecedor, a via
primária acessível da doutrina). **[obs]**

**A norma ISA-101.01-2015 existe e é comprada** (ISA e ANSI webstore), mas **não foi
lida** — a política da ISA proíbe a entrada do seu IP em ferramentas de IA, e a página
devolve só o título. **[LACUNA]** O enquadramento formal ISA-101 fica por confirmar
(compra da norma, ou fonte do dono).

### 2.1 O que isto obriga no nosso tema

| Princípio | Regra no PAUTA | Estado |
|---|---|---|
| Fundo neutro, sem saturação | grafite `#0b0d10` + grelha técnica | já feito |
| Cor reservada ao estado que exige acção | **laranja = estado em curso**; o resto da interface não usa laranja decorativo | **a fixar** |
| A cor nunca é o único canal | cada estado tem cor **+ texto + marca** | já feito |
| Números alinhados em coluna | `font-variant-numeric: tabular-nums` | já feito |
| Contraste de elementos de interface ≥ 3:1 | WCAG 2.2 SC 1.4.11 (AA) | a medir |
| Cor não é o único meio de transmitir informação | WCAG 2.2 SC 1.4.1 (A) | já feito |

**A consequência prática da tensão:** num fundo grafite, o laranja **é** o canal que
distingue o estado activo. Logo o laranja não pode passear pela interface como acento
decorativo — se fosse usado em títulos, bordas e botões, o alarme deixaria de se
destacar. O wireframe do ciclo já aplica esta regra: laranja = portão em curso, verde =
feito, vermelho = bloqueado, e o laranja da marca fica confinado à barra e ao estado em
curso. **[inf]**

### 2.2 O que fazer para não parecer o shadcn padrão

O registo shadcn/zinc — cards com cantos suaves, sombras leves, grelha de cartões com
igual espaçamento — é exactamente o que um dashboard genérico parece. **[obs]** As
quatro saídas do registo do PAUTA:

1. **Densidade, não cartões.** A grelha do wireframe é uma **espinha de portões** com
   estado, data e responsável à vista — não uma fileira de cartões iguais.
2. **Superfície plana, sem sombra.** Sombra é o que faz um rectángulo parecer card.
3. **Um acento só.** O laranja não hierarquiza — **acciona**.
4. **O registo é a interface.** O que se vê é o que ficou registado, com autor e hora —
   por isso a coluna do histórico não é um extra, é o produto.

---

## 3. As cinco armadilhas a evitar

1. **Canvas como base de leitura acessível.** Canvas não gera semântica DOM; o `role` de
   ARIA e a navegação por teclado não se reproduzem. Para dados densos que se leem por
   linha, o canvas obriga a uma tabela-paralelo — duplicação de trabalho. **[obs]**
2. **AG Grid Enterprise "de borla" para exportar XLSX.** O Excel Export (com estilos e
   fórmulas) é Enterprise e "requires a licence to use in production" — prohibited
   pelo regime de todos os direitos reservados, sem custo por cliente. **[obs]**
3. **`npm install xlsx`.** O pacote npm está em 0.18.5 (2022) enquanto a CE actual é
   v0.20.3 (2024) e distribui-se pelo CDN oficial. Instalar pelo npm é começar numa
   versão antiga e divergente da documentada. **[obs]**
4. **Assumir que a SheetJS CE escreve Excel com estilos e calcula fórmulas.** Não faz
   nenhum dos dois — e um orçamento importado com formatação condicional ou fórmula
   calculada perde-se no round-trip. É exactamente o caso de uso deste cliente. **[obs]**
5. **Tremor ou Reablocks como atalho de dashboard.** O Tremor está parado desde
   13/01/2025 e ambos empurram para o visual "dashboard SaaS genérico" que o briefing
   exclui — e o Tremor ainda traria uma Tailwind para a stack já decidida. **[obs]**

---

## 4. Riscos e unknowns

1. **A norma ISA-101.01-2015 não foi lida** (paga; e a ISA proíbe entrada do seu IP em
   ferramentas de IA). A doutrina de cor foi verificada no white paper da Rockwell.
   **[LACUNA]**
2. **Os bundle sizes são do pacote inteiro** (bundlephobia), não o custo real depois
   de tree-shaking por import individual — para libs headless o número é muito
   superior ao que se paga em produção. **[obs]**
3. **O URL canónico do guia de virtualização do TanStack Table v9 mudou** (a rota antiga
   devolve 404). **[LACUNA]**
4. **A fronteira MIT/Enterprise da AG Grid não é autoverificável** só pelo ficheiro:
   o `LICENSE.txt` diz MIT e o GitHub API devolve `NOASSERTION`, porque o repo inclui
   código Enterprise. **[obs]**
5. **Bundle e licença de Tremor e Reablocks: UNKNOWN.**
6. **Os tipos exportados do react-grid-layout v2** (modular, por entry-point) não foram
   verificados. **[LACUNA]**
7. **`idb-keyval`**: o `LICENSE` não foi encontrado no repo e o GitHub API devolve
   `NOASSERTION`; só o `package.json` diz Apache-2.0. **[obs/UNKNOWN]**
8. **O canal de release do Glide Data Grid está fragmentado** (pacote original parado em
   2024, fork novo com 0 estrelas). **[obs]**

---

## Sources

Todas acedidas em **01/12/2026**. As de biblioteca: registo npm (versão, licença,
data), bundlephobia (min + gzip do pacote), API do GitHub (`pushed_at`, `spdx_id`) e as
páginas oficiais de cada projecto.

1. Registo npm — `registry.npmjs.org/{echarts,recharts,chart.js,@observablehq/plot,@visx/visx,@nivo/core,lightweight-charts,@tanstack/react-table,@tanstack/react-virtual,ag-grid-community,glide-data-grid,react-grid-layout,@dnd-kit/core,gridstack,xlsx,exceljs,papaparse,dexie,idb-keyval,@tanstack/query-persist-client-core,workbox-window,@radix-ui/react-dialog,@base-ui/react,react-aria-components,@ark-ui/react,@tremor/react,reablocks}`
2. Bundle — `bundlephobia.com/api/size?package=…` (mesmos pacotes)
3. ECharts — https://echarts.apache.org/handbook/en/best-practices/canvas-vs-svg/ · https://echarts.apache.org/handbook/en/best-practices/aria/ · https://echarts.apache.org/en/option.html · https://raw.githubusercontent.com/apache/echarts/master/LICENSE
4. Recharts — https://recharts.github.io/en-US/api/ · Chart.js — https://www.chartjs.org/docs/latest/getting-started/ · visx — https://raw.githubusercontent.com/airbnb/visx/master/README.md · Nivo — https://raw.githubusercontent.com/plouc/nivo/master/packages/line/README.md · Plot — https://raw.githubusercontent.com/observablehq/plot/main/README.md
5. AG Grid — https://www.ag-grid.com/javascript-data-grid/community-vs-enterprise.md · https://www.ag-grid.com/javascript-data-grid/accessibility/ · https://www.ag-grid.com/javascript-data-grid/excel-export/ · https://raw.githubusercontent.com/ag-grid/ag-grid/master/LICENSE.txt
6. TanStack — https://tanstack.com/blog/announcing-tanstack-table-v9 · https://tanstack.com/table/latest · https://raw.githubusercontent.com/TanStack/virtual/main/README.md
7. react-grid-layout — https://raw.githubusercontent.com/STRML/react-grid-layout/master/CHANGELOG.md · dnd-kit — https://raw.githubusercontent.com/clauderic/dnd-kit/master/README.md · gridstack — https://raw.githubusercontent.com/gridstack/gridstack.js/master/README.md
8. SheetJS — https://raw.githubusercontent.com/SheetJS/sheetjs/master/LICENSE · https://docs.sheetjs.com/docs/getting-started/installation/ · https://docs.sheetjs.com/docs/csf/features/ · https://www.sheetjs.com/pro/ · https://git.sheetjs.com/sheetjs/sheetjs/tags.rss · ExcelJS — https://raw.githubusercontent.com/exceljs/exceljs/master/README.md
9. Dexie — https://raw.githubusercontent.com/dexie/Dexie.js/master/README.md · idb-keyval — https://raw.githubusercontent.com/jakearchibald/idb-keyval/main/package.json · TanStack Query persist — https://tanstack.com/query/latest/docs/framework/react/plugins/persistQueryClient · Workbox — https://raw.githubusercontent.com/GoogleChrome/workbox/main/README.md
10. Design system — https://raw.githubusercontent.com/shadcn-ui/ui/main/LICENSE.md · https://ui.shadcn.com/docs/installation · https://raw.githubusercontent.com/mui/base-ui/master/LICENSE · https://base-ui.com/react/overview/releases.md · https://raw.githubusercontent.com/adobe/react-spectrum/main/LICENSE · https://raw.githubusercontent.com/reaviz/reablocks/master/LICENSE · https://raw.githubusercontent.com/tremorlabs/tremor-npm/master/README.md
11. Acessibilidade — https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric · https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html (SC 1.4.1) · https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html (SC 1.4.11)
12. HMI — https://www.isa.org/products/isa-101-01-2015-human-machine-interfaces-for · https://webstore.ansi.org/standard · Rockwell Automation, *Process HMI Style Guide* (white paper do fornecedor)
