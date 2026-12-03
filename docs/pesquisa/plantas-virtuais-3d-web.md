# Dossiê — Plantas virtuais 3D para o browser: o que há para a modelação anatomy e para o port web

> **Data de coleta:** 2026-12-03. **Método:** três frentes em paralelo — (1) atlas de anatomia
> mecânica 3D no browser, (2) plantas virtuais e gêmeos digitais de ETA e bombeamento,
> (3) pipeline de port CAD→web — com cada fonte primária **aberta e lida** (o texto extraído
> foi cruzado com o HTML cru e com os ficheiros JavaScript para confirmar a stack; quando o
> extractor devolvia HTML, extraiu-se `title`, `meta description`, `script` e texto visível).
> Cada afirmação factual externa vem com fonte inline [N] e listada em **Sources**.
> Separei **[observado]** (está na fonte) de **[inferência]** (leitura minha a partir do
> observado). O que não foi confirmável está em **Lacunas de coleta**.
>
> **Escopo e sigilo.** Este dossiê é material técnico **público e setorial**: como é que
> outras pessoas puseram equipamentos industriais a viver no browser, e o que isso nos
> diz sobre a nossa cena. Não descreve nenhuma encomenda, cliente ou SKU da TW, e não
> reproduz material de evento — a leitura do ficheiro interno do cliente fica em material
> privado, fora do git (edital 5.1.f). As imagens dos sites estudados **não** entram no
> repositório: a licença é do autor (ver §2.3).

## TL;DR — decisão em minutos

1. **A referência mais próxima do que construímos é o Engine-X** [1][2]: um atlas 3D
   interactivo gratuito, no browser, de máquinas reais modeladas peça a peça — 16 máquinas
   e 1110 peças nomeadas [3][4]. Abre a máquina, explode-a, corta-a em secção, passa-a a
   X-ray e põe-a a correr com cinemática real [2]. Actualizado a 18/11/2026 [5].
2. **O Engine-X confirma o nosso caminho e não o substitui.** A geometria é **gerada por
   código** (`Shape`, `ExtrudeGeometry`, `LatheGeometry`, `TubeGeometry` em `geom.js`), não
   glTF nem SVG [4] — o mesmo caminho do kit *anatomy* que desenhou as nossas seis figuras.
   Mas **não é um ficheiro único**: são ES modules servidos do próprio domínio, com o three.js
   **auto-hospedado** em `/vendor/three/ [4]. A nossa regra "abre com duplo clique, sem rede"
   é mais estrita que a dele; a parte que ele faz melhor é a *linguagem de interacção*.
3. **O vocabulário a adoptar é de três gestos**: um **slider de explode 0→100 %** com a peça
   isolada e focada, um **plano de corte** (X/Y/Z, com `clippingPlanes`) e um **modo X-ray**
   [4][8][10]. Hoje temos quatro *níveis* discretos e um corte desenhado; o standard do
   sector é um cursor contínuo com corte ao vivo.
4. **A convenção que melhor copiamos é a da proveniência do número**: cada valor exibido
   aparece rotulado como medido no CAD, citado do catálogo do fabricante ou estimado [11].
   É exactamente a regra do repo ("nenhuma medida escrita à mão") — falta só o rótulo na cena.
5. **A única planta virtual pública, navegável e sem login que encontrámos é a do EssMor**
   [14][15]: uma serraria inteira em three.js, com dados sintéticos declarados, camadas
   (estrutura, etiquetas, fluxo de material, veículos) e cartões de máquina com indicadores.
   A de ETA [16] é three.js mas é ferramenta de cliente, fechada e de 2021.
6. **O mercado de gêmeos digitais confirma o valor e o preço**: cinco gêmeos a correr no
   browser, ETA incluída, com stack declarada (Three.js + React + MQTT + InfluxDB) e projectos
   desde £20.000 [22]; um SCADA 3D com 301 modelos de equipamento e 20 cenas de planta
   prontas, que promete correr "sem programa extra e sem ligação à internet" [24]; e um caso
   municipal que modelou a ETA a LOD 350 com varrimento laser a 2 mm [26]. Todos pagos.
7. **Para ficheiro único sem rede, o gargalo não é o three.js — é o payload e o decoder.**
   O three.js já está inlinado no nosso runtime [45]; base64 custa `33 % de tamanho, `file://`
   não tem gzip, e o Draco exige WASM de 192–286 KB [38]. **[inferência]** A decisão que sai
   daqui: **manter geometria procedural** (0 KB de asset) e nem CAD em glTF. Se um dia
   aceitarmos glTF, o caminho é `KHR_mesh_quantization` (sem decoder) ou Meshopt (32 KB),
   nunca KTX2 num ficheiro único [38].

## 1. Objeto, método e limites

### 1.1 O que se responde

**[observado]** A pergunta é: *que plantas de modelos virtuosos existem hoje, visíveis e
recentes, que sirvam de padrão para a nossa modelação anatomy e para o port das figuras ao
browser* — e, no mesmo fôlego, *o que a literatura técnica diz sobre levar geometria pesada
para a web sem servidor*.

Três Sub-perguntas, que são as três frentes da pesquisa:

1. **Anatomia 3D interactiva** — máquinas montadas, explodíveis e cortáveis, no browser.
2. **Plantas virtuais** — a fábrica inteira (ETA, estação de bombeamento, serraria, skid)
   como objecto navegável, com storytelling e dados.
3. **Port web** — o que se faz com geometria CAD quando o destino é um ficheiro HTML que
   abre com duplo clique.

### 1.2 Como se respondeu

**[observado]** Três frentes em paralelo, com sub-agentes a lerem cada grupo de alvos e a
verificarem stack por HTML cru e por API do GitHub, e eu a ler o Engine-X directamente
(`atlas`, `main.js`, `viewer.js`, `geom.js`, `sitemap.xml`, `3d-models/`). Em paralelo,
pesquisas de 16 termos em várias línguas para mapear a superfície e caçar o que a pesquisa
inicial não viu.

Cada alvo foi tratado do mesmo modo: abrir a página, confirmar o que é, confirmar a stack
pelo código (não pela impressão), confirmar data e preço só quando impressos, e registar o
que **não** foi possível confirmar. Das 46 fontes listadas em **Sources**, 41 foram abertas e
lidas directamente; 5 são páginas de índice usadas só para chegar à fonte primária.

### 1.3 O que não se responde

**[observado]** Não é um levantamento exaustivo de tudo o que existe no mercado: a
fronteira está no tempo de leitura (uma tarde) e no acesso público das fontes. Três alvos
importantes são **marketing sem demo** [16][21][25] e um é **paywalled** [23] — por isso a
confiança na secção 4 é menor do que na secção 2. Não Avaliamos desempenho real: sem perfil
de máquina e sem as páginas carregadas no nosso browser, qualquer número de FPS é
**[inferência]**, não medido.

## 2. A anatomia mecânica no browser

### 2.1 Engine-X — o mais próximo do que temos

**[observado]** O Engine-X é um atlas 3D interactivo, gratuito, de máquinas reais modeladas
peça a peça [1][2]. A máquina abre em `https://engx3d.com/atlas#m=turbo` (routing por hash)
e cada máquina tem o seu ficheiro JavaScript: `turbo.js`, `pump.js`, `phe.js`,
`aircomp.js`, `planetary.js`, `gearbox.js`, `inductionmotor.js`, mais os partilhados
`geom.js` (geometria), `materials.js`, `viewer.js`, `boot.js`, `main.js` e
`machines-index.js` [4].

**Escala.** O índice lista 16 máquinas com contagem de peças: turbina de 64 peças (34 partes
explodidas), bomba centrífuga de 25, redutor helicoidal de 31, motor diesel marinho de 52,
permutador de placas de 207, compressor de ar reciprocante de 120, redutor planetário de 62
[3]. O atlas declara 1110 peças nomeadas e 514 descarregáveis [4][6].

**O que faz, exactamente.** A descrição do autor é explícita [2]:

> "Every component is built as true 3D geometry — not a video or a static render — so you can
> explode the assembly, slice it open with a section view, switch to an X-ray mode, and watch
> it run with true kinematics."

E a home [1]:

> "Free interactive 3D models of a turbocharger, centrifugal pump and V-belt drive. Explode,
> section and animate every part in your browser."

**[observado]** No código: slider de explode, plano de corte com eixo e posição
(`SectionAxis`, `SectionPos`), modo `Xray`, `Speed` com `SpeedFromSlider`, e um botão de
pausa com o rótulo "Pause the machine" [4]. O `viewer.js` usa `clippingPlanes`,
`Raycaster`, `ACESFilmicToneMapping`, `SRGBColorSpace`, `PMREMGenerator` com
`RoomEnvironment`, `shadowMap` e `PerspectiveCamera`; **não** usa `EffectComposer` nem
`OutlinePass` [4].

**Stack, confirmada pelo código.** O three.js é **auto-hospedado** em
`/vendor/three/build/three.module.min.js`, com os addons `OrbitControls`,
`RoomEnvironment`, `BufferGeometryUtils` e `RoundedBoxGeometry` [4]. Não há WebGPU. O
carregamento é feito por `import()` sequencial em `boot.js`, com barra de progresso e 10
dependências [4]. **Não há CDN**: o site abre sem depender de terceiros.

**Geometria.** O `geom.js` constrói tudo por código — `Shape`, `ExtrudeGeometry`,
`LatheGeometry`, `TubeGeometry` e rotinas `sweep`, `involute`, `tooth` [4]. Ou seja: **sem
glTF, sem SVG, sem assets binários** [4]. É a mesma escola de geometria procedural do kit
*anatomy* que desenhou as nossas seis figuras [45].

**Estado.** O guia da turbina diz "Updated 18 November 2026" [5]; os assets são versionados
com `?v=20261118` e o `sitemap.xml` tem `lastmod` entre 2026-10-17 e 2026-11-19 [5].

### 2.2 O que copiamos — e o que não

**[observado]** Quatro gestos do Engine-X são transferíveis sem literalmente nada:

| Gesto | Como é lá [4][8][10] | O que temos hoje [45] | O que passa a ser |
| --- | --- | --- | --- |
| Explode | cursor 0→100 %, peça isolada e focada | 4 níveis discretos | cursor contínuo + foco por peça |
| Secção | plano X/Y/Z com `clippingPlanes`, faces de corte sólidas no Explodium [8] | corte desenhado no painel e no conjunto de incêndio | plano de corte ao vivo |
| X-ray | transparência do conjunto | — | ver a instrumentação dentro do painel |
| Proveniência | cada número rotulado (medido / citado / estimado) [11] | cotas em `cotas.mjs`, sem rótulo | rótulo na etiqueta 3D |
| Deep-link | estado na hash | — | `#nivel=2`, `#corte=x` |

**[inferência]** A boa notícia: a cena 3D do nosso caderno já tem a matéria-prima — geometria
procedural auditada, dobras em geometria, cotas medidas [45]. O que falta são os quatro
gestos da tabela, e nenhum deles exige geometria nova.

### 2.3 A licença dita o que se pode levar

**[observado]** O atlas e os modelos do Engine-X são **CC BY-NC 4.0**, com crédito a Engine-X
e uma marca digital escondida ("hidden digital fingerprint") [6]. O autor é uma pessoa só,
Parth Parmar, engenheiro mecânico [7]. O serviço comercial existe ("Quote in 24 hours",
três rondas de revisão incluídas) [7].

**[inferência]** Consequência prática, e é a regra do repo: **o padrão de linguagem é
copiável, o modelo não**. A licença *NC* (não comercial) choca com o facto de o pitch ser
material comercial; e mesmo em licença permissiva, um ficheiro de geometria alheio dentro do
nosso site seria uma-dependência que a banca pode notar. Por isso: **citamos os gestos e
as convenções, e as imagens dos sites estudados não entram no repositório** [6].

## 3. Os outros dois da anatomia 3D

### 3.1 Explodium Studio 3D — dez vistas, CAD de verdade

**[observado]** Estúdio que modela o produto do cliente em CAD e entrega dez vistas —
Overview, Exploded, X-ray, Layered, Cutaway, Holographic, Digital twin, Wireframe, Flow e
Annotated — em vídeo e num viewer 3D embebível [8]:

> "We build your pump, valve, gearbox, bearing, compressor or EV motor as a precise CAD
> model, check every dimension, then turn it into 3D product animation (exploded, x-ray and
> cutaway videos) and an interactive 3D viewer for your website."

> "Solid models built in CadQuery (OpenCascade), the same geometry kernel used by
> engineering CAD."

**[observado]** Stack: Next.js sobre Netlify, three.js num *chunk* de 529 KB com
`WebGLRenderer`, `OrbitControls`, `GLTFLoader` e `USDZExporter` (para AR); os modelos são
servidos como GLB — `/models/pump.glb` com 2 316 260 bytes [9]. Duas convenções que valem:
a **vista por camadas** ("Peel the product back one layer at a time") e o **corte com faces
sólidas**, mais avançado do que o `clippingPlanes` puro do Engine-X [8].

### 3.2 Proofscene — a regra da proveniência do número

**[observado]** SaaS de *proofing* 3D para impressão e de demos 3D de produto a partir do
CAD do fabricante [10]:

> "Proofscene's demos run in the browser on WebGL (three.js) from a compressed display model
> of a few megabytes: the 42-part ICM-21 is about 2 MB."

> "Every number shown carries its source: measured from the CAD, quoted from the
> manufacturer's datasheet, or marked as an estimate. Nothing is invented to fill a panel."

**[observado]** Funções confirmadas: rodar/ampliar, vistas iso/frente/topo/lado, slider de
explode, corte, X-ray, fluxo, dados de peça (nome/material/quantidade), isolar/ocultar,
**medição**, visita guiada, tema claro/escuro, e estado na hash (`#show=explode`) [10].
Preços: Free, Creator $15/mês, Starter $29, Pro $99, Business $299, Enterprise desde
$1.199/mês; filmes por encomenda desde $1.800 [12]. O estudo de caso do **Tutamen** (23 de
Outubro de 2026) é a primeira demo vinda do CAD de um fabricante real [13].

**[inferência]** A citação da proveniência [11] é a regra mais transferível de todo este
dossiê: é a versão Written da nossa regra do repo ("nenhuma medida escrita à mão") e devia
aparecer em cada etiqueta 3D como origem do valor.

## 4. As plantas: de ETA a serraria

**[observado]** Aqui a confiança baixa: três dos alvos são páginas de marketing sem demo
[16][21][25] e um é paywalled [23].

### 4.1 ETA em 3D no browser — o precedente directo

**[observado]** A DeuSense construiu para a ACCIONA Aguas um simulador de ETA em 3D web
[16]:

> "Based on the Three.js engine, we made modifications in its code to adapt it to Acciona's
> needs" · "create a virtualization of the real water treatment plants"

É **ferramenta de cliente**, não marketing: exige credenciais, e as imagens residem em
`/uploads/portfolio/2021/07/` — logo, `2021, fora da janela do que estamos a procurar [16].
**[observado]** A navegação é a nossa: clicar no equipamento abre um painel com o valor real.

### 4.2 A planta pública e navegável

**[observado]** O EssMor publica a "Interactive 3D plant" de uma serraria fictícia, de Gino
Espinosa Morales [14]:

> "Three.js · Plant layout · Material flow · WebGL" · "Synthetic data from a fictional lumber
> plant; demo interfaces are in Spanish."

A demo é **pública e navegável**, sem login, com dados sintéticos declarados, tour guiado,
cartões de máquina com indicadores simulados, medidor de distâncias, snapshot — e **camadas**
de estrutura, etiquetas, fluxo de material e veículos [15]. **[observado]** Aponta ainda uma
ideia de business: "Stoppages from clashes reported in a professional project" — o 3D como
detector de conflitos de layout [14].

### 4.3 A alternativa barata: foto 360 e point cloud

**[observado]** O tour virtual da Kenvue/Thermopac não é three.js nem WebXR: é fotografia
panorâmica 360 costurada com *hotspots* [18] — "Built from 360° panoramic photography". O
PDF da Prevu3D mostra o pipeline mais pesado [17]: "Point cloud scan of the pilot plant (E57
file and Recap format). Interactive 3D model, accessible via web and desktop platforms."

**[inferência]** Vale como atalho comercial — "visitar a fábrica do cliente" sem modelar CAD —
mas não serve à nossa anatomia: o que precisamos é *peça*, não *sala*.

### 4.4 Gêmeos digitais: o mercado e o preço

**[observado]** Cinco gêmeos a correr no browser, incluindo *water treatment works*
("Pumps, reservoir, energy and water quality"), com dados simulados declarados e stack
pública [22]:

> "Try five working twins below, from a packaging line to a solar farm" · "All five twins are
> demonstrations with simulated data." · "Three.js · Node.js · MQTT · InfluxDB · React" ·
> "iUNI publishes twin projects from £20,000, typically 12 to 24 weeks."

O MergenHub vende um módulo SCADA 3D com **301 modelos de equipamento e 20 cenas de planta
prontas** (booster station, reservatório, ETAs, pump station, compressor room), escala
verdadeira (1 unidade = 1 m), importação de GLB até 20 MB, e a promessa [24]:

> "The scene is drawn in the browser; no extra program and no internet connection is needed."

O ScadaHud tem 70+ primitivas, multi-piso, percursos, cores ligadas a *tags* e cores de
alarme [25]: "Operators open the twin in any modern browser, no plug-ins, no separate
license."

**[observado]** Do lado do software de topo, o caso municipal da Pennichuck Water Works
(22 de Dezembro de 2025) modelou os dispositivos do processo de água a **LOD 350**, com
varrimento laser a 2 mm de precisão, e publicou por browser com ArcGIS Experience Builder
[26].

**[inferência]** O LOD 350 [26] é uma métrica útil para nós: mede o detalhe com que um
equipamento de processo tem de ser modelado para ser reconhecível — o ponto de equilíbrio
entre a nossa ETA de quatro módulos e o detalhe de rosca.

## 5. O que é open-source (e o que não se pode reusar)

| Projecto | Licença | Estado | O que levamos | O que não levamos |
| --- | --- | --- | --- | --- |
| `3d-scada-sdk` [27] | MIT | 2 stars, push 2026-10-24 | peças procedurais descritas como dados (`ports`, `properties`, `bounds`); "Transport-neutral and offline-capable" | está quase vazio |
| `realvirtual-WEB` [28] | AGPL-3.0 | 204 stars, push 2026-11-06 | padrão do manifesto único (`project.json`) que liga GLB + plugins | **o código**: AGPL obrigaria a entregar a fonte do nosso port |
| `Open-Industry-Project` [29] | MIT | 243 stars, push 2026-12-03 | `part-sdk`: peça industrial como dado | instabilidade; Jolt é pesado para nós |
| `digital-oil-field` [30] | MIT | 4 stars | página única, sem servidor; números derivados do mesmo modelo | **precisa de rede**: carrega three.js de CDN [30] |
| `3d-with-pid` [31] | MIT | 7 stars | P&ID + 3D/STEP a partir de um só modelo | só DN50, sem planta completa |
| `industrial-object-viewer` [32] | **sem licença** | 0 stars | `MachineManifest`, `explodeOffset`, `annotations` com âncora 3D | **sem licença = todos os direitos reservados**: só estudar o padrão |

**[observado]** O aviso do `realvirtual-WEB` merece ser citado porque é exactamente a
armadilha do nosso contrato [28]:

> "Your model data stays yours... AGPL does not require you to disclose them... Handing over
> only a GLB file usually triggers nothing."

**[inferência]** A lição prática: o nosso port tem de continuar a ser **uma implementação
própria** sobre três.js (que é MIT), a dados próprios e a geometria gerada pelo nosso
próprio kit. O padrão que copiamos é a *forma* (manifesto único, peça = dado + geometria),
nunca o código de terceiros.

## 6. O port web: o que a literatura diz

### 6.1 A ordem certa de otimização

**[observado]** O que se assume mal: a ordem não é "triângulos primeiro". É **texturas →
*draw calls* → triângulos** [33]. O caso de teste (cadeira *Sheen*, CC0) vai de 4,13 MB para
776 KB, −81 %, com texturas a 1024, WebP e `EXT_meshopt_compression` [33]. E a regra de
escolha [34]:

> "For most web scenes pick meshopt; pick Draco for a single heavy static mesh where
> download size is all that matters."

### 6.2 Números medidos por outra pessoa

**[observado]** 132 ensaios de carga em three.js (26 de Outubro de 2026) [35]: a geometria
comprimida ficou menor com Meshopt em dois *fixtures*, o Draco foi ligeiramente menor no
caso pesado em texturas, e o **ETC1S** deu o GLB completo mais pequeno e o primeiro *frame*
mais rápido — mediana de **54,9 ms em WebGPU e 67,0 ms em WebGL2**, contra 76,9/100,4 ms
sem compressão, com payload comprimido em GPU de 5,59 MB contra `22,37 MB em RGBA8 [35].

**[observado]** A distinção que importa [36]: "Draco shrinks the file. KTX2 shrinks what sits
in GPU memory. You usually want both." Um mapa 2048² descodizado ocupa `16 MB de VRAM [36].

### 6.3 O orçamento de ficheiro

**[observado]** Referências practice: modelo *hero* abaixo de 2 MB, tecto de 5 MB, menos de
150 k triângulos, texturas 2048 em KTX2, `20 *draw calls*; cena completa abaixo de 10 MB e
500 k triângulos em vista [40]. Do lado CAD: 80 000 a 250 000 triângulos por *assembly*,
Draco 12/14 bits de posição e 10 de normal (−85 % a −92 % de payload), KTX2 UASTC para
normal/roughness e ETC1S para difuso, −75 % de VRAM, LCP abaixo de 1,8 s [39]. O aviso é
claro: "Attempting to tessellate these raw files directly for the browser produces
multi-gigabyte polygon soups exceeding ten million triangles" [39].

### 6.4 Instancing, e o ficheiro único

**[observado]** `InstancedMesh` mantém matriz e cor por instância mas perde *culling*
individual; `mergeGeometries` perde a possibilidade de mover, ocultar ou escolher peça;
`BatchedMesh` é o caminho para muitas instâncias com um material [41]. E o three.js aceita
*buffers* e imagens glTF embutidos como **data URIs base64** [44].

**[observado]** WebGPU contra WebGL2, numa cena de 4 176 *meshes* e 853 880 triângulos:
CPU 48 ms contra 28 ms, primeiro *frame* 1,5 s contra 665 ms, com instancing 3,0 ms contra
7,9 ms; o *fallback* WebGL2 do `WebGPURenderer` é o mais lento (62 ms) [42]. O suporte
global está em 97,29 % para WebGL2 e 86,83 % para WebGPU [42][43].

### 6.5 A consequência para nós

**[inferência]** O nosso contrato (ficheiro único, sem rede, duplo clique) [45] muda as
recomendações-genéricas:

- **gzip/Brotli não existem** em `file://`, e o Meshopt foi desenhado para compensar com o
  compressor do servidor [38]. Sem compressor, o vantajão cru do Draco volta a contar
  (`2,6 MB contra 5,1 MB num modelo de 28,7 MB) — ao custo de um decoder de 192–286 KB de
  WASM, mais 58 KB de *wrapper* e 719 KB de *fallback* JS, que teríamos de inlinar [38].
- **KTX2 é frágil em data URI**: o `KTX2Loader` espera transcodificação do lado do
  servidor [38]. Para ficheiro único: WebP + Draco ou Meshopt, ou `KHR_mesh_quantization`
  (que não precisa de decoder).
- **O caminho mais barato continua a ser o que já temos**: geometria gerada por código,
  zero bytes de asset, three.js inlinado [45]. Uma ETA de quatro módulos com geometria
  procedural cabe folgada nos 640 KB que já temos por página [45].

**[inferência]** Por isso a recomendação que sai deste dossiê não é "adoptemos glTF" — é
**adoptemos a linguagem de interacção** (explode contínuo, corte ao vivo, X-ray,
proveniência do número, deep-link) e mantenhamos a geometria procedural. Se alguma vez
aceitarmos geometria alheia, o formato é glTF + base64 + Draco/meshopt, e a licença tem de
ser verificada peça a peça — o caso do Engine-X (CC BY-NC) mostra que a licença é mesmo o
filtro [6].

## 7. O que levamos: seis decisões

**[observado]** As decisões 1 a 4 são *cópia de gesto* (licença limpa); a 5 é *convenção de
dados*; a 6 é *o que fica de fora*.

1. **Slider de explode contínuo** com foco por peça, no lugar dos quatro níveis discretos
   [4][10]. A cena mantém os níveis (são o contrato do caderno) e ganha o cursor.
2. **Plano de corte ao vivo** (X/Y/Z), com `clippingPlanes` no runtime [4][8].
3. **Modo X-ray** — transparência do conjunto, para a instrumentação dentro do painel [4].
4. **Rótulo de proveniência** em cada cota 3D: *medido no catálogo* / *estimado* [11].
5. **Deep-link por hash** (`#nivel=2`), para linkar uma camada concreta [10].
6. **Fica de fora**: AR/USDZ [9], exportação STL [4], medição interactiva [10], WebGPU
   [42][43], e qualquer geometria ou imagem de terceiros [6].

**[observado]** E o resto da pesquisa fecha-se no que já está feito: o catálogo único dos seis
modelos, gerado a partir do mesmo desenho (peças medidas, não escritas à mão), já alimenta a
composição 3D e a landing [46]. A próxima vaga desta frente não é *mais modelos* — é **mais
gesto** sobre os mesmos modelos.

## 8. Lacunas de coleta

- **Sem medição de desempenho**: nenhum FPS ou tempo de carga nosso foi medido nesta
  pesquisa. Os números em §6 são de terceiros, nas condições deles.
- **Sem leitura do código do Engine-X linha a linha**: verificámos a stack e as funções
  existem (slider, corte, X-ray, cinemática), não a implementação.
- **Três alvos sem demo** [16][21][25] e um paywalled [23]: a secção 4 apoia-se em texto de
  marketing, e o trabalho do NexusTwin [19][20] é o único código aberto confirmado.
- **Licenças por peça**: a licença do atlas [6] está verificada; a de um modelo CAD
  qualquer (Grundfos, WEG, Sketchfab) continua por verificar — o dossiê das fontes de planta
  jáalertava para o risco do Sketchfab e do GrabCAD [45].
- **Número de máquinas do Engine-X**: a página `about` diz "eleven machines" e depois
  "Sixteen so far"; o `sitemap.xml` é a fonte fiável [4][5].
- **Sem equivalente em português**: não encontrámos nenhum atlas 3D de equipamentos
  industriais em PT-BR com este nível de detalhe.

## Sources

- [1] Engine-X — home — https://engx3d.com/
- [2] Engine-X — About — https://engx3d.com/about
- [3] Engine-X — 3D Atlas (índice de máquinas e peças) — https://engx3d.com/atlas
- [4] Engine-X — código (`main.js`, `viewer.js`, `geom.js`, `materials.js`, `boot.js`,
  `machines-index.js`) — https://engx3d.com/main.js?v=20261118
- [5] Engine-X — guia da turbina ("Updated 18 November 2026") e `sitemap.xml` —
  https://engx3d.com/turbocharger
- [6] Engine-X — 3D models (licença CC BY-NC 4.0 e atribuição) — https://engx3d.com/3d-models/
- [7] Engine-X — founder/services/contact — https://engx3d.com/founder
- [8] Explodium Studio 3D — home (dez vistas, CadQuery/OpenCascade) —
  https://explodiumstudio3d.netlify.app/
- [9] Explodium — viewer da bomba (`chunk` three.js, `models/pump.glb`) —
  https://explodiumstudio3d.netlify.app/viewer/pump/
- [10] Proofscene — exploded view animation e interactive 3D product demo —
  https://proofscene.com/3d-product-animation/exploded-view-animation/
- [11] Proofscene — proveniência do número — https://proofscene.com/interactive-3d-product-demo/
- [12] Proofscene — preços — https://proofscene.com/pricing/
- [13] Proofscene — caso Tutamen (23 de Outubro de 2026) —
  https://proofscene.com/blog/tutamen-interactive-3d-product-demos/
- [14] EssMor — Interactive 3D plant (Gino Espinosa) — https://essmor.com/en/projects/planta-3d/
- [15] EssMor — demo pública da planta — https://essmor.com/demos/planta-3d.html?lang=en
- [16] DeuSense — Acciona Plantas 3D Web — https://deusens.com/en/portfolio/acciona-3D-web-plants
- [17] Prevu3D — case study F&B manufacturer (PDF, 5 págs.) —
  https://www.prevu3d.com/wp-content/uploads/2025/02/Read-the-Prevu3D-Case-study-FB-manufacturer_2025.pdf
- [18] Prolific 3D Tech — Kenvue/Thermopac virtual plant tour —
  https://prolific3dtech.com/case-studies/kenvue-thermopac-virtual-plant-tour/
- [19] Nebula Cloud — case studies (NexusTwin) — https://nebulacloud.ai/explore/case-studies
- [20] GitHub — NexusTwin Industrial Digital Twin (demo pública) —
  https://github.com/studio-public-demos/nexustwin-industrial-digital-twin
- [21] Onveda — Digital Twin for Industrial Plants (solution example) —
  https://www.onveda.de/en/case-studies/digital-twin-industrial-plants
- [22] Wartens/iUNI — digital twin (cinco gêmeos no browser) — https://wartens.com/us/digital-twin
- [23] EngineersUniverse — 3D Pumping Station Simulator — https://engineersuniverse.com/webapps/pumping-station-3d
- [24] MergenHub — 3D Scene — https://www.mergenhub.envest.com.tr/3d-scene
- [25] ScadaHud — Digital Twin — https://www.scadahud.com/digital-twin
- [26] Esri — Pennichuck Water Works (LOD 350, varrimento laser) —
  https://www.esri.com/en-us/industries/blog/articles/pennichuck-water-works-transformation-with-digital-twins
- [27] GitHub — `sakibcoolz/3d-scada-sdk` (MIT) — https://github.com/sakibcoolz/3d-scada-sdk
- [28] GitHub — `game4automation/realvirtual-WEB` (AGPL-3.0) —
  https://github.com/game4automation/realvirtual-WEB
- [29] GitHub — `Open-Industry-Project` (MIT) —
  https://github.com/Open-Industry-Project/Open-Industry-Project
- [30] GitHub — `MatinShahin/digital-oil-field` (MIT) — https://github.com/MatinShahin/digital-oil-field
- [31] GitHub — `nusretfurkan/3d-with-pid` (MIT) — https://github.com/nusretfurkan/3d-with-pid
- [32] GitHub — `jeremyrayjewell/industrial-object-viewer` (sem licença) —
  https://github.com/jeremyrayjewell/industrial-object-viewer
- [33] Three.js Resources — 3D model optimization —
  https://threejsresources.com/3d-model-optimization
- [34] Three.js Resources — Draco vs Meshopt — https://threejsresources.com/compare/draco-vs-meshopt
- [35] Alicia Lu — Draco vs Meshopt and KTX2: 132 loading trials in three.js (26-10-2026) —
  https://dev.to/alicia_lu/draco-vs-meshopt-and-ktx2-132-loading-trials-in-threejs-lhm
- [36] Gronski — KTX2 vs Draco in 2026 (05-11-2026) —
  https://dev.to/gronskideveloper/ktx2-vs-draco-in-2026-they-are-not-the-same-tool-c7k
- [37] Akshay Pachouri — Optimize glTF for Three.js: Draco, Meshopt, KTX2 and WebP (07-11-2026) —
  https://www.akshaypachouri.com/blog/threejs-gltf-optimization-draco-ktx2/
- [38] Cinevva — How to Optimize GLB Files for the Web (Set-2026) —
  https://app.cinevva.com/guides/optimize-glb-for-web
- [39] Pycie — Interactive 3D Product Visualization: CAD to 60 FPS WebGL (30-11-2026) —
  https://pycie.com/en/blog/interactive-3d-product-visualization-cad-webgl-guide
- [40] Three.js Resources — GLB file size guide — https://threejsresources.com/guides/glb-file-size
- [41] Paprika 3D — Instancing vs merge vs batch — https://paprika3d.com
- [42] 3D Asset — WebGPU vs WebGL (three.js r187) — https://3d-asset.com
- [43] Can I use — WebGPU support (27-11-2026) — https://caniuse.com/webgpu
- [44] three.js docs — Loading and exporting glTF (buffers e imagens em data URI) —
  https://threejs.org/docs/
- [45] Repo — caderno de anatomia 3D, §9 (contrato da cena web) e dossiê das fontes de
  planta — `docs/pitch/anatomia-3d.md`, `docs/pesquisa/fontes-planta-cad-catalogo.md`
- [46] Repo — catálogo único dos seis modelos (`build-catalogo.mjs`, PR #153) —
  `docs/pitch/anatomia3d/build-catalogo.mjs`
