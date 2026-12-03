# Modelagem 3D em camadas — o passo atrás, e o que sai dali

> **Data:** 2026-12-02. **Estado:** seis figuras construídas, auditadas, **cotadas de
> catálogo** e com **dobra real**. **Decisão do dono em 03/12/2026:** a Fig 5 (motor V8)
> entra no pitch **como produto da TW** — a lacuna 17 fica fechada (§10).
> **Ferramenta:** [Anatomy](https://github.com/wheresryan22/anatomy) (MIT), skill de figuras
> isométricas interativas. **Números:** todos ancorados em fontes públicas citadas em
> `## Sources` ou em dossiês do próprio repo — e as cotas de desenho vivem num módulo só,
> `docs/pitch/anatomia/cotas.mjs`, que é a fonte única de cada número.

## TL;DR

1. **O passo atrás é de método, não de estilo.** A cena anterior (`docs/pitch/composicao-servicos-3d.html`,
   Three.js scroll-driven) mostrava *seis skids lado a lado* — breadth sem profundidade. A figura
   isométrica mostra **um** objeto real, desmontado em camadas, com o leitor a abrir o que quer.
2. **O drill-down não é um efeito: é o catálogo de serviços da TW.** Cada camada é uma linha de
   negócio — L0 é o que se entrega, L1 são os conjuntos, L2 são os componentes, L3 é a peça de
   desgaste que a Garantia e a Manutenção de Bombas vendem.
3. **Seis artefactos, escolhidos por volume de serviço, dor do cliente, disponibilidade de planta
   pública e riqueza de camadas:** Fig 1 o conjunto motobomba acoplado, Fig 2 a secção do painel de
   comando, Fig 3 o conjunto de incêndio (NFPA 20 / NBR 16704), Fig 4 o conjunto de pressurização
   Grundfos Hydro MPC-F com 6 bombas CR 45-4, Fig 5 o motor V8 de 7 litros e Fig 6 a ETA compacta de
   100 L/s em 4 módulos. **Cinco são produto da TW**: a Fig 5 (motor V8) entrou no pitch por
   decisão do dono em 03/12/2026 (lacuna 17, fechada). Só a Fig 6 — a ETA do SAAE Amparo/SP —
   é de um terceiro.
4. **Regra que a geometria impôs:** nada pode estar *dentro* de outra peça em espaço de tela. O
   rotor da bomba, por isso, **não é modelado**; a vedação é desenhada em seccionada, como num
   desenho técnico. Isto não é limitação do desenho: é o que torna a figura honesta.
5. **As seis figuras passam os dois portões do kit**: `audit passed` (clearance, ordem de
   profundidade, suporte, terminais, dobragens: 0 problemas) e `line ends: 0` (nenhuma ponta de
   linha a flutuar) — em repouso e nos dois temas.
6. **A 2.ª vaga está especificada, não adivinhada**: a ETA compacta, o booster Grundfos e a
   **bancada de testes da própria TW** já têm números públicos; a §5.2 dá o que cada uma rende em
   camadas — e a bancada é a única cuja peça de L3 é um instrumento de calibração, não uma peça
   mecânica. **O booster subiu a Fig 4**, porque tem planta pública *com medidas*; a **ETA subiu a
   Fig 6**, porque a planta do projeto PRC-17-2024 tem cotas de catálogo; a bancada só tem
   especificações, e a regra do caderno é que sem cotas verificáveis a figura vira ficção.
7. **A cor deixou de ser tom de cinza e passou a ser material.** As seis figuras usam a paleta da
   cena 3D (metal, inox, azul, cinza, vermelho, dourado, verde, preto, borracha), com a rampa
   de sombras de cada peça calculada a partir da cor base: as quatro faces de uma peça deixam de
   se confundir e as peças vizinhas separam-se. A §6 diz como, e porquê.
8. **As figuras passaram a ser especificadas, com o número no desenho.** Cada cota vem de uma
   folha de catálogo lida directamente — o WEG W22 frame 280 S/M [10], os flanges EN 1092 e
   ANSI B16.5 [11], o manómetro WIKA 101.12 [12] e o trilho TS35 [13] — e vive num módulo
   único. No papel: **H 280** (altura do eixo), **Ø75** (veio), **Ø375** e **12 × Ø30** (flange
   DN200 PN40), **Ø63** (manómetro) e **2400** (chapa do skid). A §5.1 diz de onde vem cada uma.
9. **A porta abre a dobrar, e a dobrar-se.** Nas Fig 2 e Fig 3 a folha do painel roda em torno
   do eixo das dobradiças — 60° na Fig 2, 120° na Fig 3 — e **a animação reconstrói a folha a
   cada quadro**, com a mesma função que gerou o desenho. A porta está fechada no painel como
   se entrega e abre com a camada que mostra o rack: a dobra é o gesto, não um enfeite. A §7
   explica.
10. **A Fig 4 é um conjunto com seis bombas — e isso é um portfólio novo.** O Hydro MPC-F
    da Grundfos com **6 bombas CR 45-4** sobre base comum (desenho C, quadro de comando no chão) é
    o primeiro artefacto que a TW industrializa com **seis bombas num skid só**: o portfolio
    anterior eram skids unitários. E todos os números do desenho saíram da literatura técnica do
    fabricante — **3026** mm de comprimento, **1390** mm de largura, **H 1490** até ao topo do
    motor, **DN 200** nos colectores, **15 kW** por bomba, **168 A**, **1647 kg**. A §5.1 diz de
    onde vem cada um.
11. **A Fig 5 é o motor V8 de 7 litros, e entra no pitch como produto da TW.** O
    big-block V8 de 427 cu in da Chevrolet é a mecânica mais profunda que existe — e é o
    motor dos hot rods. **Decisão do dono em 03/12/2026: entra** (lacuna 17, fechada) —
    deixa de ser o demonstrador do método e passa a ser uma das seis peças que a TW
    apresenta no pitch. **O que a TW entrega é a anatomia auditada**: a geometria cotada
    de catálogo, aberta em quatro camadas, com a peça de L3 a ser o que a Garantia e a
    Manutenção vendem. O big-block é o **objecto de referência** da figura, com a fonte no
    catálogo do fabricante [16][17] — o repositório não afirma que a TW construa motores.
    A figura mostra até onde a isométrica chega, com o **eixo da secção de perfil** e o
    **fole a meio canal** para o pistão se ver dentro do cilindro. A primeira versão
    fechava o portão de geometria com **764 problemas** de ordem de profundidade; com
    estas duas decisões fecha com **0**. A §5.3 diz o que é e o que a figura mede.
12. **A Fig 6 é a ETA compacta de 100 L/s, e é o único caso com planta pública de catálogo.** É a
    estação de tratamento de água do SAAE Amparo/SP: seis filtros descendentes, dois decantadores
    lamelares, dois floculadores de 21 câmaras tubulares cada, a calha Parshall e, ao lado, a sala
    de química. O projeto tem cotas — base de 15 210 mm, filtros de ø 2,00 m, decantadores de
    6,00 × 3,00 m — e a peça de L3 é a bomba dosadora Grundfos DME 375, a que se calibra.

## 1. Por que foi preciso dar um passo atrás

A cena Three.js anterior cumpria um objectivo: mostrar que a TW industrializa sistemas completos.
Cumpria-o com um custo alto — seis skids com geometria primitiva, nenhuma peça com nome, e um
scroll que não respondia a nenhuma pergunta que a banca faça ("o que é isto?", "quanto pesa?",
"quem garante?"). A figura isométrica troca breadth por **uma pergunta de cada vez**.

O que muda com o método Anatomy:

| | Cena anterior (Three.js) | Figuras Anatomy |
|---|---|---|
| Unidade | a cena | a máquina |
| Medidas | proporcionais, sem fonte | medidas reais de catálogo e de edital, citadas |
| Interacção | scroll (6 cenas) | desmontagem por camada, com câmara a seguir a peça |
| Garantia | "confia" | audit de geometria: 0 sobreposições, 0 ordenações erradas, 0 apoios a ar |
| Offshore | precisa de CDN e de GPU | ficheiro único, sem rede, sem build |

## 2. O método, em três regras

1. **O objecto é a explicação.** Não se desenham caixas com setas: constrói-se a máquina que a TW
   monta, com as peças que a BOM observada lista.
2. **Cada número vem da mesma fonte que move as peças.** As dimensões, as potências e os diâmetros
   vêm da BOM do PNCP (SAAE Amparo), de catálogos de fabricante e do descritivo técnico do painel
   do SAMAE — nunca de um palpite.
3. **A geometria é auditada.** O kit vem com um audit que prova, em repouso, desmontado e em cada
   quadro da animação, que nada passa através de nada, que todas as ordens de desenho estão certas
   e que nenhuma peça está a ar. As seis figuras fecham com **`audit passed`**.

## 3. Que artefactos se podem modelar (e porquê estes seis)

**[observado]** As dez linhas de serviço da TW são: Consultoria e Análise, Contrato de Manutenção,
Garantia, Governo, Industrialização de Sistemas, Locação, Manutenção de Bombas, Partidas de
Equipamentos (Startups), Quadros de Comando e Visitas Técnicas — a lista está na secção "O que
fazemos?" do site institucional [1]. É esta lista, e não o dossiê interno (retirado da árvore
pública), que ancora o mapeamento camada → linha de serviço.

| # | Artefacto modelável | Linha de serviço | Camadas que rendem | Planta/especificação pública disponível | Escolhido? |
|---|---|---|---|---|---|
| 1 | **Conjunto motobomba acoplado** (base, motor, acoplamento, bomba) | Manutenção de Bombas · Energy Check · Garantia | 4 | BOM PNCP SAAE Amparo: bomba 150 cv, 360 m³/h, 70 mca, GGG40, flanges DN250/DN200 PN40, motor 125 cv IEC 280, acoplamento AX50, eixo 32 mm | **Sim** (Fig 1) |
| 2 | **Painel de comando** (rack DIN: CLP, I/O, inversor, disjuntores, bornes, IHM, porta) | Quadros de Comando · Partidas de Equipamentos | 4 | Descritivo técnico do painel do SAMAE Jaraguá do Sul: 1900×1620×600 mm, RAL 7035, IP-55, NR-10 / NBR IEC 60439 / NBR 5410, CLP CodeSys, 2 inversores ≥24 A + 1 ≥16 A, IHM 7" | **Sim** (Fig 2) |
| 3 | **Conjunto de incêndio** (bomba principal, jockey, painel, sinos, chave de pressão, retenção) | Governo · Industrialização · Combate a incêndio | 4 | FB Bombas FBFS: NFPA 20 e NBR 16704, conjunto com bomba principal (elétrica/diesel), jockey e painel; CNAE 4322-3/03 | **Sim** (Fig 3) |
| 4 | Skid de dosagem química (tanque, agitador, bomba injetora, linha de dose) | Tratamento de água | 3 | ETA compacta do PNCP (SAAE Amparo), 4 módulos | Não (2.ª vaga) |
| 5 | **Conjunto de pressurização** (base comum, 6 bombas CR 45-4, 2 colectores DN 200, quadro no chão) | Sistemas de pressurização · Garantia | 4 | Grundfos Hydro MPC-F 6 CR 45-4, desenho C: 3026 × 1390 mm, H 1490, DN 200 PN 16, 6 × 15 kW, 168 A, 1647 kg; bomba CR 45-4: 1380 mm (B1 909), base 314 × 350 × 140 mm [5][6][15] | **Sim** (Fig 4) |
| 6 | Base soldada / jig de montagem (matriz, apoios, pinos) | Industrialização | 3 | Referência setorial: solda automática, hidrojateamento, pintura em costado | Não (2.ª vaga) |
| 7 | **Bancada de testes da TW** (reservatório, grupo de ensaio, instrumentos) | Consultoria e Análise · Visitas Técnicas | 4 | Site da TW: bancada para bombas centrífugas e de deslocamento positivo, 150 m³/h e 30 bar, com tratamento automático de água | Não (2.ª vaga) |
| 8 | **Motor V8 de 7 litros** (bloco em V, cabeças, admissão, escapes e secção do cilindro) | *Peça da TW* (decisão de 03/12/2026) — a anatomia auditada é o serviço; o big-block é o objecto de referência | 4 | Chevrolet Performance, ZZ427/480: 427 cu in, furação × curso, altura do tampo, biela, comando [16]; página de catálogo do 427 [17] | **Sim** (Fig 5) |
| 9 | **ETA compacta de 100 L/s** (4 módulos de 25 L/s em PRFV: filtros, decantadores, floculadores, calha Parshall e sala de química ao lado) | *Peça de um terceiro* (SAAE Amparo/SP) — mostra a escala do que o método cobre | 4 | SAAE Amparo/SP: 6 filtros descendentes ø 2,00 m, 2 decantadores lamelares 6,00 × 3,00 m, 2 floculadores de 21 câmaras ø 0,80 m, calha Parshall 6"; tanques de preparação de 2500 L, agitadores e bombas dosadoras [2][3]; Grundfos DME 375 [7]; planta do projeto [19] | **Sim** (Fig 6) |

**[inferência]** Os critérios de escolha foram, por esta ordem: (1) **volume da linha de serviço** —
Manutenção de Bombas e Quadros de Comando são as duas linhas que o site lista com prova de entrega;
(2) **dor do cliente** — o painel sob medida é o item mais rápido da oficina e o que mais depende de
aprovação do cliente (90 dias da ordem à instalação no caso VISAN); (3) **existência de planta
pública** — sem medidas verificáveis a figura vira ficção; (4) **riquez de camadas** — quantos
níveis o objecto rende sem repetir o mesmo gesto.

**[inferência] O critério (3) foi o que decidiu a Fig 4, e o motor V8 é a excepção que o critério não decide.** A bancada de testes da TW tem
especificações públicas (150 m³/h, 30 bar) mas **nenhuma planta com medidas**, e por isso **não
pode ser figura** — fica como lacuna, à espera do desenho real. O Hydro MPC-F tem o oposto:
catálogo com esboço dimensional, tabela de dimensões e a folha dimensional da bomba. Um activo
que se documenta vale mais aqui do que um activo que se vende: é o que a banca consegue auditar.
**[observado] A excepção entrou no pitch por decisão do dono em 03/12/2026**: a Fig 5 passa a
ser uma das peças que a TW apresenta (§10, lacuna 17).

## 4. As camadas: o drill-down é o catálogo de serviços

Cada figura tem quatro níveis. O leitor abre um por clique; a câmara acompanha a peça aberta.

| Nível | Fig 1 — motobomba | Fig 2 — painel | Fig 3 — incêndio | Fig 4 — pressurização | Fig 5 — motor V8 | Fig 6 — ETA | Linha de serviço que a camada serve |
|---|---|---|---|---|---|---|---|
| **L0** | conjunto montado, como a TW entrega | painel montado, **com a porta fechada**, como a TW entrega | conjunto montado, como é entregue (porta fechada) | o conjunto de 6 bombas sobre o chassi, com o quadro no chão (**porta fechada**) | V8 montado, com o cilindro em secção à frente | a ETA montada: 6 filtros, 2 decantadores, 2 floculadores e a sala de química ao lado | Industrialização de Sistemas |
| **L1** | base, motor, acoplamento e bomba separados | **a porta dobra** e os dispositivos saem do trilho DIN | bomba, jockey e painel separados | as 6 bombas saem do chassi e **a porta do quadro dobra** | bloco, cabeças, admissão e escapes separados | os decantadores e os floculadores levantam das bases | Contrato de Manutenção (o que se desmonta na manutenção) |
| **L2** | a bomba abre: carcaca e tampa sobem, mancal e vedação recuam | o inversor abre: teclado e dissipador fora | a bomba abre: o motor sobe e revela o acoplamento | o motor sobe e deixa a cabeça da bomba à vista | a cabeça direita sobe: a linha de válvulas à vista | uma das três séries de câmaras sai do floculador | Partidas de Equipamentos (o que se comissiona) |
| **L3** | a vedação mecânica sai do mancal | o CLP abre: a tampa revela os bornes | o painel abre: a porta abre e o controlador sai | o cartucho da vedação HQQE sai da cabeça | o pistão, os anéis e a biela saem do cilindro | a bomba dosadora DME 375 sai do conjunto, com o tubo de descarga | **Garantia e Manutenção de Bombas** (a peça de desgaste) |

**[inferência]** É esta a coluna que a banca pode vender: as três camadas de cima são o que a TW
**entrega e garante**; a camada L3 é exatamente o que a **Garantia** cobre e o que a **Manutenção
de Bombas** factura como peça de reposição. O drill-down deixa de ser interactividade e passa
a ser a estrutura de receita.

## 5. As specs que ancoram cada figura

### Fig 1 — conjunto motobomba acoplado (1 unidade = 10 mm)

| Elemento | Medida modelada | Fonte |
|---|---|---|
| Base metálica | 2,4 × 1,1 m, chapa 100 mm, vigas soldadas, pintura epóxi | PNCP SAAE Amparo; VIBROPAC (skid único) |
| Motor | 125 cv, 380 V, 2 polos, 3600 rpm, IP-55, IC411, classe F, carcaça IEC 280 S/M, PT100 de 3 fios nos mancais, olhal de içamento | PNCP SAAE Amparo |
| Acoplamento | flexível tipo pneu AX50, eixo de 32 mm | PNCP VISAN Videira |
| Bomba | centrífuga 2 estágios, 360 m³/h, 70 mca, GGG40, rotor GGG40/CL30, eixo SAE 4140/420C com revestimento em carbeto de tungstênio, anéis de desgaste bronze TM-23, selo mecânico de faces carbeto/silício, flanges DN250/DN200 PN40 (ISO 2531), ≈860 kg | PNCP SAAE Amparo |
| Instrumentação | PT100/RTD com controlador, nível com relé, filtro de equalização de pressão, vazão ultrassônica, pressão até 300 mca, 4-20 mA, INMETRO/ANATEL | PNCP SAAE Amparo |

### Fig 2 — secção do painel de comando

| Elemento | Medida/especificação modelada | Fonte |
|---|---|---|
| Painel | modular 1900 + 100 × 1620 × 600 mm, RAL 7035, IP-55, NR-10, NBR IEC 60439, NBR 5410 | Descritivo técnico SAMAE Jaraguá do Sul |
| Disjuntor geral | manopla rotativa na porta do quadro | idem |
| Medição e comando | multimedidor de energia com RS-485; transformador isolador e nobreak de 800 VA; iluminação LED; ventilação com termostato | idem |
| Acionamentos | 2 inversores ≥ 24 A em 380 V + 1 inversor ≥ 16 A; relés para 7 válvulas pneumáticas 24 V | idem |
| Cargas externas | 1 disjuntor trifásico 32 A + 6 monofásicos 10 A | idem |
| Automação | CLP CodeSys com 60 DI, 40 DO a transistor, 12 AI, 6 AO, Modbus RTU com os inversores e o multimedidor, Ethernet (Modbus TCP) | idem |
| Interface | IHM touch colorida de 7", ligação Ethernet | idem |

### Fig 3 — conjunto de incêndio

| Elemento | Especificação modelada | Fonte |
|---|---|---|
| Configuração | bomba principal elétrica (ou diesel), jockey e painel de comando; projeto conforme NFPA 20 ou ABNT NBR 16704 | FB Bombas FBFS |
| Jockey | bomba jockey com chave de pressão, para manter a rede pressurizada | FB Bombas FBFS; NBR 16704 |
| Painel | controlador de partida e sinos de alarme | FB Bombas FBFS |
| Retenção e medição | retenção na descarga e manômetro | FB Bombas FBFS; NBR 16704 |
| Jockey (regra de dimensionamento) | 3% da vazão nominal da bomba principal (mínimo 1 GPM) e 110% da pressão nominal, para repor a pressão da rede em 10 minutos depois de detectar a fuga | STANDART, catálogo NFPA 20 [9] |

### Fig 4 — conjunto de pressurização Grundfos Hydro MPC-F 6 CR 45-4

| Elemento | Especificação modelada | Fonte |
|---|---|---|
| Configuração | 6 bombas CR 45-4 de 15 kW em paralelo sobre base comum, **desenho C** (quadro de comando no chão, ao lado do chassi) | Grundfos, Hydro MPC-F com CR 45 [5] |
| Colectores | sucção e descarga **DN 200 PN 16** (EN 1092-2), Ø 340, círculo de furos 295, 12 furos de Ø 23, a **1050 mm** um do outro | Grundfos, Hydro MPC [5] |
| Quadro de comando | invólucro no chão com a unidade de controlo **CU 352**; a porta abre 60° e mostra a unidade | Grundfos, Hydro MPC [5] |
| Bomba CR 45-4 | **1380 mm** de altura (B1 909 mm até à cabeça), base 314 × 350 mm e 140 mm de altura, motor IEC de 15 kW a dois polos arrefecido por leque, 180 kg | Grundfos, CR/CRE 45 [15] |
| Vedação | mecânica **HQQE de cartucho** (SiC/SiC, EPDM): troca-se sem desmontar a bomba e, a partir de 11 kW, sem retirar o motor | Grundfos, Hydro MPC [5]; CR 45 [15] |
| Componentes do sistema | quadro, plaqueta, colector de sucção, 2 válvulas de isolamento por bomba, chassi em **inox AISI 304**, 1 retenção por bomba, colector de descarga, transmissor de pressão, tanque de diafragma (opcional) | Grundfos, Hydro MPC, fig. 8 [5] |
| Alimentação e peso | 3 × 380-415 V, 50 Hz; **168 A**; **1647 kg** | Grundfos [5] |

**[observado] O peso e a corrente estão em contradição entre as duas fontes, e ficam assim.** A
tabela técnica da Grundfos dá **168 A** e **1647 kg** [5]; a ficha do revendedor dá **164 A** e
**1800 kg** [6]. Os dois valores ficam lado a lado, sem média: o desenho usa os da Grundfos, porque
a folha da Grundfos é que vem o esboço dimensional [5] — o mesmo documento de onde saem as cotas.

### Fig 5 — motor V8 de 7 litros (427 cu in)

| Elemento | Medida modelada | Fonte |
|---|---|---|
| Cilindrada | 427 cu in (7,0 L), V8 Gen IV | [16][17] |
| Furação x curso | 4,250" x 3,70" na guia de instalação; 4,250" x 3,750" na página de catálogo — lado a lado, nunca promediados | [16][17] |
| Altura do tampo | 9,80" desde o eixo do virabrequim | [16] |
| Biela | 6,135" entre centros | [16] |
| Comando | LSA 110 graus, curso da válvula 224/234 graus @ 0,050", relação do balancim 1,7:1 | [16] |
| Potência | 480 cv @ 6000 rpm (ZZ427/480) | [17] |
| Bloco | ferro fundido com travessas de 4 parafusos | [17] |
| Geometria dos bancos | V de 90 graus, dois bancos a 45 graus da vertical, passo de 5,70" entre cilindros | [16][18] |

**[inferência] O V de 90 graus vem do LSA.** Um LSA de 110 graus [16] só faz sentido com os
dois bancos a 45 graus da vertical, e é assim que o bloco está desenhado. O passo
entre cilindros (5,70") e o envelope exterior do motor são proporcionais ao catálogo: a
figura é fiel no que o catálogo dá por escrito, e proporcional no que não dá.

### Fig 6 — ETA compacta de 100 L/s (4 módulos de 25 L/s)

| Elemento | Medida modelada | Fonte |
|---|---|---|
| Capacidade | 100 L/s em 4 módulos de 25 L/s, ETA pré-fabricada em PRFV, água bruta até 800 NTU | [2][19] |
| Ocupação | em torno de 14 m × 20 m | [19] |
| Filtros | 6 filtros descendentes, ø 2,00 m, 4,00 m de altura e 3,90 m de altura útil | [2][19] |
| Decantadores | 2 módulos lamelares de fluxo ascendente, 6,00 × 3,00 m, 3,60 m de altura útil, fundo em tronco de pirâmide | [2][19] |
| Floculadores | 2 conjuntos hidráulicos tubulares verticais: 3 séries de 7 módulos de ø 0,80 m — 21 câmaras por floculador — com 3,70 m de altura útil e 3,90 m de altura total; pegada de desenho 6,00 × 3,00 m (derivação) | [2][19] |
| Mistura rápida | calha Parshall de 6 polegadas, com módulos de 0,80 m | [2][19] |
| Bases | 100 mm sob os filtros (base de 15 210 × 2 200 mm) e 750 mm sob os decantadores e os floculadores | [19] |
| Tubulação | DN 300 em PRFV | [2][19] |
| Sala de química | 2 tanques de preparação de 2500 L, agitadores de eixo e hélice em aço inox, válvulas de bloqueio manuais na sucção e na descarga, dosagem limitada a 60% da capacidade nominal da bomba | [3] |
| Bomba dosadora (a peça de L3) | Grundfos DME 375: 375 l/h até 10 bar, **238 × 218 × 410 mm** (altura total, motor incluído); no desenho a cabeça com o diafragma tem 150 mm e o motor 260 mm (ø 200 mm) — derivação | [7] |

**[observado] Quatro medidas da figura são derivação, e ficam marcadas como tal.** O **passo entre
os seis filtros** não vem escrito: sai da base de 15 210 mm — a soma dos seis diâmetros de 2,00 m
e das folgas que a planta deixa. As **proporções do tanque de 2500 L** (ø 1,60 m × 1,25 m = 2,51 m³)
são a geometria de desenho que dá o volume que a fonte dá por escrito [3]. A **pegada do
floculador** (6,00 × 3,00 m) também não vem escrita: sai do ø 0,80 m das 21 câmaras e das folgas
que a figura deixa entre elas — 7 módulos numa fila e 3 séries a fundo. A fonte dá o número de
câmaras, o diâmetro e a altura; a pegada é geometria de desenho. A **divisão da altura da DME 375** entre a cabeça com o diafragma (150 mm) e o motor (260 mm) é a quarta: o catálogo dá a altura total (410 mm, que já inclui o motor) e o desenho distribui-a, porque a peça tem de ser montada peça a peça.

### 5.1 As cotas que o desenho mostra

**[observado]** As seis figuras passaram a levar **cotas de catálogo**, e cada número vive num
único sítio: `docs/pitch/anatomia/cotas.mjs`. O módulo guarda, por peça, o valor em
milímetros e a folha de onde saiu; os geradores importam dali e não escrevem números a olho.
A escala continua 1 unidade = 10 mm.

| Figura | Cota no desenho | Valor | De onde vem |
|---|---|---|---|
| **Fig 1 — motobomba** | altura do eixo | **H 280** | WEG W22 280 S/M [10] (é o próprio frame IEC) |
| | diâmetro do veio | **Ø75** | WEG W22 280 S/M, cota **D = 75 m6** [10] |
| | diâmetro exterior do flange da descarga | **Ø375** | DIN EN 1092-1 PN40 DN200, cota O [11] |
| | furos do flange | **12 × Ø30** | DIN EN 1092-1 PN40 DN200 [11] |
| | corpo do manómetro | **Ø63** | WIKA 101.12 (a série cobre 40, 50 e 63 mm) [12] |
| | comprimento da chapa do skid | **2400** | 2,4 × 1,1 m com 100 mm de chapa (BOM do conjunto) |
| **Fig 2 — painel** | trilho DIN | **TS35** (35 × 7,5 × 1 mm, furos a cada 25 mm) | DIN EN 60715, catálogo Weidmüller [13] |
| | placa de identificação | **PAINEL BOMBAS** | IOPES/ES: o layout leva o nome do quadro [14] |
| **Fig 3 — incêndio** | porta do painel | **120°** de abertura (dobradiça à direita) | convenção de desenho; o valor real depende do painel |
| **Fig 4 — pressurização** | comprimento da secção das bombas | **3026** | Grundfos, Hydro MPC-F com CR 45, desenho C [5] |
| | largura do conjunto | **1390** | Grundfos, Hydro MPC-F com CR 45 [5] |
| | altura até ao topo do motor | **H 1490** | Grundfos, Hydro MPC-F com CR 45 [5] |
| | altura do topo da base da bomba | **H 250** | Grundfos, Hydro MPC-F com CR 45 [5] |
| | ligação dos colectores | **DN 200** | Grundfos, Hydro MPC-F com CR 45 [5] |
| | porta do quadro | **60°** de abertura | convenção de desenho, como as Fig 2 e Fig 3 |
| **Fig 5 — motor V8** | altura do tampo | **H 248,9** | Chevrolet Performance, ZZ427/480: 9,80" desde o eixo do virabrequim [16] |
| | diâmetro do cilindro | **Ø 107,95** | Chevrolet Performance, ZZ427/480: furação de 4,250" [16] |
| | passo entre cilindros | **144,8** | Chevrolet Performance, ZZ427/480: 5,70" entre cilindros [16] |
| **Fig 6 — ETA** | base dos filtros | **15 210** | SAAE Amparo/SP, planta de locação das bases [19] |
| | altura útil do filtro | **3 900** | SAAE Amparo/SP, especificações técnicas [2] |

**[observado] A Fig 6 leva duas cotas no desenho, não três.** O **Ø 800** da câmara tubular não é
desenhado: o número da cota cairia sobre as câmaras, que são cinzento claro, e não se leria —
fica na tabela de specs (§5). As cotas que ficam no desenho têm o número no fundo, legível nos
dois temas.

**[observado] Uma cota que é derivação, não fonte.** A altura do chassi (110 mm) não vem
de nenhuma folha: é **H 1490 − 1380**, a diferença entre a altura do conjunto e a altura da bomba CR
45-4 [5][15]. É a única leitura que faz as duas cotas do catálogo baterem certo — e reproduz o
**H 250** da base (110 + 140 da base da bomba), que é a cota que a Grundfos publica. O **passo de
500 mm** entre bombas vem da tabela (o comprimento da secção das bombas cresce 500 mm por bomba:
1526 para 3, 2026 para 4, 2526 para 5, 3026 para 6) [5]; a folga de 26 mm em cada extremo do
chassi é repartida e é **[inferência]**.

**[observado] As cotas são anotação, não peça.** Vivem num grupo `<g class="cotas">` à parte
do registo de peças: não entram no audit (não colidem com nada, não precisam de apoios) e
desligam-se do arrastar. Por isso são desenhadas como **caminhos fechados** — a linha de cota e
as duas setas fazem parte do mesmo traço — para passarem o portão de linhas.

**[observado] Uma correcção que a folha do fabricante impôs.** A folha do WEG dá **D = 75 m6**
(veio) e **d1 = DM20**, **d2 = DM20** (furos rosqueados). O dossiê de fontes tinha lido
"d1 = 75 m6"; a cota foi corrigida em `docs/pesquisa/fontes-planta-cad-catalogo.md` §4.4,
com a chave que a folha lhe dá. É a diferença entre uma cota que se pode citar e uma que não.

### 5.2 A 2.ª vaga: o que está especificado e o que rende em camadas

A pesquisa continua sobre artefactos que a TW industrializa, com a mesma regra: **sem planta
pública com medidas, a figura vira ficção.** O booster Grundfos tinha essa planta e **subiu a
Fig 4**; a ETA compacta tem a planta do projeto PRC-17-2024 com cotas e **subiu a Fig 6**. Os
dois candidatos que já viraram figura ficam abaixo, com a sua história. De pé fica a **bancada de
testes da TW**, que **só tem especificações** — e por isso fica como lacuna, não como figura.

#### Candidato 4 — ETA compacta de 100 L/s em 4 módulos (agora a Fig 6)

**[observado] Este candidato deixou de ser candidato: é a Fig 6.** A planta do projeto
(PRC-17-2024) deu as cotas do conjunto e a lista de material, e o catálogo da Grundfos deu a
geometria da bomba dosadora, cota a cota.

**[observado]** A especificação pública [2] descreve uma ETA compacta pré-fabricada em PRFV com
capacidade nominal de 100 L/s em **4 módulos de 25 L/s cada**, para água bruta com turbidez até
800 NTU e cor aparente até 200 mg/L, conforme Portaria GM/MS nº 888/2021. O mesmo caderno de
especificações inclui a **unidade de tratamento de resíduos** com **UAP 2000** (unidade automática
de polímero) para adensamento e desidratação [2] — **que não foi modelada**, por ser uma
estrutura à parte (ver a lacuna da §10).

**[observado]** Noutra compra pública do mesmo tipo [3], a preparação de produtos químicos exige
**tanques de preparação com capacidade mínima de 2500 L**, **agitadores elétricos** com eixo e
hélice em aço inox, **dois tanques por produto**, e a dosagem é feita por **bombas dosadoras**
comandadas pelo sistema de controlo com base na vazão: **helicoidais com inversor de frequência**
para polímero e **peristálticas com accionamento electrónico** para os restantes, todas com
**válvulas de bloqueio manuais** na sucção e na descarga, **calibradas**, e dimensionadas para
que a vazão máxima de dosagem **não ultrapasse 60% da capacidade nominal** da bomba.

| Camada | O que a figura mostra, como ficou construída | Linha de serviço servida |
|---|---|---|
| **L0** | a ETA montada: 6 filtros, 2 decantadores, 2 floculadores, a calha Parshall, o canal e a sala de química ao lado | Industrialização de Sistemas |
| **L1** | os decantadores e os floculadores levantam das bases | Contrato de Manutenção |
| **L2** | uma das três séries de câmaras tubulares sai do floculador | Partidas de Equipamentos |
| **L3** | a bomba dosadora DME 375 sai do conjunto **com o tubo de descarga**, ao lado do tanque, do agitador e da válvula de bloqueio | Garantia e Manutenção (a peça que se calibra) |

**[observado] O que a figura fez de diferente do que o candidato prometia.** A ETA desenhada é a
do SAAE Amparo [19], não a da TW: por isso a L1 levanta os **vasos das bases** — o que a
manutenção faz — e não um "módulo" da Fig 4, e a L2 abre o **floculador** (21 câmaras tubulares)
em vez de abrir o processo inteiro de coagulação, floculação, decantação, filtração e desinfecção,
que era o traçado conceitual do candidato. A L3 é a **peça que a TW factura** — a bomba dosadora e
a válvula de bloqueio que se calibram [3][7] — e não o rotor da ETA. É essa inversão que torna a
figura honesta: mostra a engenharia do SAAE e, ao mesmo tempo, onde está o trabalho da TW.

**[observado]** A peça de L3 — a bomba dosadora — tem catálogo público com dimensões: a Grundfos DME
cobre **375 a 940 l/h até 10 bar**, com ligação de 1¼" e dimensões declaradas (DME 375: 238 × 218 ×
410 mm; DME 940: 238 × 218 × 430 mm) [7]. O mesmo manual traz a curva anti-cavitação: com essa
função activa, a vazão cai para 75% (282 l/h no DME 375), 50% (210 l/h) e 25% (101 l/h) da nominal [7].

**[inferência]** É isto que casa com a regra do caderno de especificações: a dosagem **não pode
ultrapassar 60% da capacidade nominal** da bomba [3]. Com a curva do fabricante, 60% fica entre
os patamares de 75% e de 50% — dimensionar a bomba pela regra do edital deixa a folga de
anti-cavitação, que é exactamente o que se quer numa obra com água suja. É a ligação técnica que
justifica a camada: a L3 não é um desenho, é a peça que se calibra e se factura.

**[inferência]** É a candidata com **mais camadas por metro de geometria**: quatro módulos
repetidos dão um ritmo de desmontagem que as outras não têm, e a L3 é a bomba dosadora — a
peça que a TW calibra e factura. A figura é também a que melhor prova a competência do
comissionamento (Portaria 888/2021, G de 700 a 1000 s⁻¹ na mistura rápida [4]).

#### Candidato 5 — conjunto de pressurização Grundfos Hydro MPC (agora a Fig 4)

**[observado] Este candidato deixou de ser candidato: é a Fig 4.** A folha técnica do Hydro MPC
[5] deu as cotas do conjunto, a tabela dimensional do modelo de 6 bombas CR 45-4 [6] deu o peso e
a potência, e o catálogo da CR 45 [15] deu a geometria da bomba cota a cota. A §5 traz a figura em
especificação e a §5.1 as cotas; abaixo fica a história do candidato e o que ele rende.

**[observado]** A folha técnica do Hydro MPC [5] dá: **2 a 6 bombas** CR/CRI/CRE em paralelo
sobre base comum, **0 a 1080 m³/h**, altura máxima **155 m**, pressão de workings **16 bar**,
**PN10 e PN16**, potência até **6 × 75 kW**, líquido de **0 a 60 °C**, flanges **DN 80 a DN 350**,
**selo HQQE (SiC/SiC/EPDM)**, e três variantes de controlo: **-E** (electrónica com velocidade
variável), **-F** e **-S** (velocidade fixa). O colector é em **aço inoxidável** [5].

**[observado]** A tabela dimensional do modelo de 6 bombas CR 45-4 [6] dá, para o conjunto
completo: **270 m³/h** nominais (348 m³/h máx.), **79,6 m** de altura nominal (102,4 m máx.),
**6 bombas CR 45-4** de **15 kW**, colector de entrada e saída **DN 200 PN 16**, **IP54**,
**164 A** a 3×380-415 V, partida **S/D**, **1800 kg** de peso líquido (1940 kg bruto) e
**retentor na descarga**.

**[observado] O peso contradiz a ficha da Grundfos**, que dá **1647 kg** para o mesmo conjunto [5]
(e **168 A**): os dois números ficam lado a lado, sem média, e o desenho usa o da Grundfos (§5).

| Camada | O que a figura mostraria | Linha de serviço servida |
|---|---|---|
| **L0** | o conjunto completo sobre a base, com o quadro de controlo | Industrialização de Sistemas |
| **L1** | as 6 bombas saem da base; o colector e as ligações ficam | Contrato de Manutenção |
| **L2** | uma bomba abre: motor, Hydraulics CR e vedação HQQE | Partidas de Equipamentos |
| **L3** | a vedação HQQE sai do alojamento | Garantia e Manutenção de Bombas |

**[inferência]** Esta é a figura que mais rende **economicamente**: é a única em que a peça de L3
(a vedação HQQE) é um item de stock com código e substitui-se em manutenção. Serve também de
prova de que a TW industrializa conjuntos com **6 bombas** — o que o portfolio anterior (skids
unitários) não mostrava.

#### Candidato 6 — a bancada de testes da TW (o activo que fecha o ciclo)

**[observado]** O site institucional da TW anuncia, na secção "Central de Serviços", a bancada
de testes para bombas centrífugas e de deslocamento positivo: **vazão máxima de 150 m³/h**,
**pressão máxima de 30 bar**, com **sistema automático de tratamento de água** [8]. É um activo da
TW já declarado publicamente — e é o que fecha o ciclo: a mesma peça que a TW entrega é a peça
que a TW ensaia antes de sair.

**[observado] A bancada é o candidato que fica de fora, e a regra diz porquê.** Tem
e specificações, mas **não tem planta pública com medidas** — e a regra desta secção é que sem
cotas verificáveis a figura vira ficção. Fica como lacuna (§10) à espera do desenho real, que é
material da TW e não é público.

| Camada | O que a figura mostraria | Linha de serviço servida |
|---|---|---|
| **L0** | a bancada completa: reservatório de tratamento, grupo de ensaio, painel de medição | Consultoria e Análise · Visitas Técnicas |
| **L1** | o skid de ensaio separa-se da bancada: reservatório, bombas, tubagem de teste | Industrialização de Sistemas |
| **L2** | a bomba ensaiada abre: motor, acoplamento, Hydraulics | Partidas de Equipamentos |
| **L3** | o instrumento, não a peça: manômetro, placa de orifício, sensor de vazão | Garantia e Manutenção (a calibração) |

**[inferência]** É a figura que responde à pergunta que a banca faz primeiro — "como é que vocês
sabem que isto funciona?" — com um activo que a TW já tem e já custa. Uma bancada com 150 m³/h e
30 bar é o que permite facturar comissionamento com evidência em vez de promessa. Em camadas é
a única cuja L3 é um **instrumento** e não uma peça mecânica: o que se calibra.

#### O que fica em aberto sobre a 2.ª vaga

| Lacuna | Porque bloqueia |
|---|---|
| A TW entrega ETAs em PRFV ou metálicas? | A Fig 6 desenha a ETA do SAAE Amparo, que é em PRFV [2]: a figura não pode dizer o material do skid da TW |
| As bombas dosadoras da TW são peristálticas, helicoidais ou de diafragma? | a L3 da Fig 6 usa a Grundfos DME 375, que é de diafragma; o catálogo com dimensões já está [7] |
| A ETA da TW tem caixa de equilíbrio e UTR? | a Fig 6 mostra a calha Parshall e o canal, mas não a UTR: é outra estrutura, com os tanques de ø 4200 × 6300 mm [2] |
| A bancada de testes da TW entra no pitch? | decide se é a Fig 7; as specs já são públicas [8], mas **sem planta com medidas não há figura** |
| A TW monta Hydro MPC ou conjuntos verticais de 3 bombas? | resolvido pela Fig 4: o Hydro MPC-F com 6 bombas tem planta pública com medidas [5] e ganhou a vaga |

### 5.3 As seis figuras, camada a camada

As imagens são as capturas das figuras em cada nível (tema claro, 2144 px de largura — 2760 px na Fig 4,
2264 px na Fig 5 e 1900 px na Fig 6, que é mais alta; a altura segue a figura). São a evidência de que
o drill-down funciona: cada nível é uma montagem diferente, com a câmara a seguir a peça que abriu.

| | L0 — como se entrega | L1 — o que se desmonta | L2 — o que se comissiona | L3 — a peça de desgaste |
|---|---|---|---|---|
| **Fig 1 — motobomba** | ![Fig 1, L0](anatomia/shots/fig1-l0.png) | ![Fig 1, L1](anatomia/shots/fig1-l1.png) | ![Fig 1, L2](anatomia/shots/fig1-l2.png) | ![Fig 1, L3](anatomia/shots/fig1-l3.png) |
| **Fig 2 — painel** | ![Fig 2, L0](anatomia/shots/fig2-l0.png) | ![Fig 2, L1](anatomia/shots/fig2-l1.png) | ![Fig 2, L2](anatomia/shots/fig2-l2.png) | ![Fig 2, L3](anatomia/shots/fig2-l3.png) |
| **Fig 3 — incêndio** | ![Fig 3, L0](anatomia/shots/fig3-l0.png) | ![Fig 3, L1](anatomia/shots/fig3-l1.png) | ![Fig 3, L2](anatomia/shots/fig3-l2.png) | ![Fig 3, L3](anatomia/shots/fig3-l3.png) |
| **Fig 4 — pressurização** | ![Fig 4, L0](anatomia/shots/fig4-l0.png) | ![Fig 4, L1](anatomia/shots/fig4-l1.png) | ![Fig 4, L2](anatomia/shots/fig4-l2.png) | ![Fig 4, L3](anatomia/shots/fig4-l3.png) |
| **Fig 5 — motor V8** | ![Fig 5, L0](anatomia/shots/fig5-l0.png) | ![Fig 5, L1](anatomia/shots/fig5-l1.png) | ![Fig 5, L2](anatomia/shots/fig5-l2.png) | ![Fig 5, L3](anatomia/shots/fig5-l3.png) |
| **Fig 6 — ETA** | ![Fig 6, L0](anatomia/shots/fig6-l0.png) | ![Fig 6, L1](anatomia/shots/fig6-l1.png) | ![Fig 6, L2](anatomia/shots/fig6-l2.png) | ![Fig 6, L3](anatomia/shots/fig6-l3.png) |

**[observado]** Seis decisões de desenho nasceram dos portões, não do gosto:

- **A vedação é uma secção, com três peças irmãs.** O audit não consegue ordenar geometria
  escondida dentro de outra, portanto o rotor da bomba **não é modelado** e a vedação mecânica
  aparece como três peças — a face rotativa, o anel de apoio e a mola — desenhadas lado a lado
  no alojamento, como num desenho técnico em secção.
- **A tampa do CLP desliza para o lado, não para a frente.** Na frente, a tampa passava por
  cima do inversor e a ordem de desenho invertia-se no nível 3; de lado, os bornes ficam
  à vista e a profundidade mantém-se coerente em todos os quadros da animação.
- **A secção do V8 é de perfil, e o fole é um meio canal.** A primeira versão fechava o
  portão de geometria com **764 problemas** de ordem de profundidade: o eixo do
  cilindro estava virado para o observador (43° entre o eixo e a visão), o cilindro
  fechava-se, o pistão desaparecia e a ordem invertia-se a cada quadro da animação. De
  perfil (97°), o fole fica com metade da parede (o sector de 135° a 315°, virado para
  longe da câmara) e o pistão vê-se dentro dele — e o portão fecha com **0**.
- **As câmaras do floculador têm passo de centro a centro, não passo de faces.** A primeira
  versão empilhava as 21 câmaras de cada conjunto com 7 mm de folga entre módulos de 800 mm: os
  módulos cruzavam-se uns nos outros, e o portão mediu **33 176 problemas** de ordem de
  profundidade — pares entrelaçados, que nenhuma chave resolve (é geometria, não pintura).
  Com o passo igual ao diâmetro mais folga, as 42 câmaras leem-se como câmaras umas atrás das
  outras, e o canal deixou de cruzar as bases pelo mesmo motivo. **Ciclos: 0.**
- **A bomba dosadora está montada como o catálogo a dá, e o tubo de descarga sobe ao lado.**
  A altura de 410 mm da DME 375 já inclui o motor: desenhada como no primeiro rascunho, a peça
  media 810 mm de altura e o motor era mais largo do que a pegada do corpo. No desenho de agora,
  a cabeça com o diafragma tem 150 mm, o motor 260 mm (ø 200 mm) — o total de catálogo — e o tubo
  de descarga sobe encostado à face da descarga, **não por cima do motor**: coaxial, o motor
  entrava dentro do tubo quando a bomba subia no nível L3, e o portão mediu um par entrelaçado
  (176,9 px² de um lado, 64,6 do outro) que nenhuma chave resolve. O tubo de descarga sobe
  **com a bomba**, para que a peça de L3 chegue inteira.
- **As lamelas do decantador e a junta da porta do painel vão de margem a margem.** O portão
  das pontas de linha exige que cada linha termine noutro traço ou no contorno da peça: as
  lamelas estavam desenhadas 20 mm dentro do topo do decantador e a junta da porta 20 mm
  dentro do painel, e **46 das 130 pontas** ficavam a flutuar. Agora as linhas chegam ao
  contorno — que é também o que a peça é: um decantador lamelar com as placas de margem a
  margem. **Line ends: 0.**

## 6. A cor: cada peca com o seu material

**[observado]** As tres figuras vinham monocromaticas. O kit Anatomy desenha com uma rampa
de cinzas (#0f0f0f a #181818 no tema escuro, #dcdcd9 a #f4f4f1 no claro) e as quatro faces de
uma peca ficavam a tres tons um da outra: a peca nao tinha volume e o desenho era um contorno.
A paleta vem agora da cena 3D (`docs/pitch/composicao-servicos-3d.html`), para as duas figuras
3D do pitch falarem a mesma lingua visual. São doze materiais: `metal`, `inox`, `azul`, `cinza`,
`vermelho`, `laranja`, `dourado`, `bronze`, `verde`, `branco`, `preto` e `borracha`.
O que entrou nesta ronda foram `inox` (dobradiças, trilho DIN, parafusos do flange) e `preto`
(a placa de identificação do quadro) — dois materiais que a paleta anterior não distinguia.

**A rampa e calculada, nao escolhida.** Para cada material e para cada tema, o gerador mistura a
cor base com o preto (as faces viradas do lado) e com o branco (as faces que apanham luz) e
escreve o resultado em variaveis CSS (`--m-s0` a `--m-s3`, `--m-topo`, `--m-contorno`). A peca
fica com quatro faces distinguiveis e um contorno que se separa do fundo, em vez de um tom unico.
Nao ha tabela de cores escrita a mao: `tw-kit.mjs` e quem a calcula, e um material fora da
paleta faz o build falhar (`Material desconhecido`).

| Figura | Materiais |
|---|---|
| **Fig 1 — motobomba** | base, acoplamento e veio em `metal`; motor em `azul` (WEG W22); bomba e flange da descarga em `vermelho`; banda do acoplamento em `borracha`; eixo do selo e placa do motor em `cinza`; anel de apoio, manometro e PT100 em `dourado`; parafusos do flange em `inox` |
| **Fig 2 — painel** | chapa, calha e inversores em `metal`; trilho TS35 e dobradicas em `inox`; CLP, bornes de campo e porta em `cinza` (RAL 7035); bornes do CLP, disjuntores e manopla em `dourado`; IHM em `azul`; multimedidor e teclado do inversor em `verde`; bota de emergencia em `vermelho` (NR-10); placa de identificacao em `preto` |
| **Fig 3 — incendio** | base, descarga e retencao em `metal`; bomba principal em `vermelho` (convencao NFPA 20); motor e controlador em `azul`; painel e porta em `cinza` (RAL 7035), dobradicas em `inox`; jockey, sinos e manometro em `dourado` |
| **Fig 4 — pressurização** | chassi, vigas, colectores, flanges, corpo da bomba e ramais em `inox` (AISI 304); base da bomba, quadro e porta em `cinza`; motor e caixa de bornes em `azul`; CU 352 em `azul`; acoplamento, transmissor de pressão e parafusos em `metal`; cartucho da vedação HQQE em `dourado`; dobradiças da porta em `inox`; placa de identificação em `preto` |
| **Fig 5 — motor V8** | bloco e os dois bancos em `vermelho` (ferro fundido); cabeças em `cinza` (alumínio); tampas, primários, colectores e fole em `metal`; carburador e andipe em `dourado`; filtro de óleo em `azul`; na secção: pistão e válvula em `cinza`, anéis e retentor em `dourado` (as peças de desgaste), biela e mola em `metal` |
| **Fig 6 — ETA** | vasos, módulos tubulares e canal em `azul` (PRFV); bases em `cinza` (concreto); tubagem em `preto` (PVC DN 300); calha Parshall em `metal`; eixos dos agitadores em `inox`; tanques de preparação em `azul`; motores em `azul`; corpo da bomba dosadora em `dourado` e o motor em `azul`, a válvula de bloqueio em `dourado` (a peça que se calibra) e a linha de dosagem e o tubo de descarga em `borracha` |

**[observado] A base fica neutra, de proposito.** A lacuna 3 (§10) ainda pergunta se o skid e
pintado de vermelho em todos os casos ou so no incendio. Enquanto a resposta nao vem, a
estrutura fica em `metal` e a cor vai para a maquina: a figura nao responde por uma coisa que
ninguem perguntou.

**[observado] Um defeito que a cor denunciou.** Os sinos de alarme da Fig 3 nunca foram
desenhados: o `sphereOf` do kit devolve um solido, e o builder somava dois solidos com `+`, o
que punha a string `[object Object]` dentro do SVG. Agora o sino passa pelo mesmo `S()` das
outras pecas e e desenhado como um solido.
## 7. A dobra: uma rotação de verdade, a cada quadro

**[observado]** As portas das Fig 2, Fig 3 e Fig 4 não deslizam: **dobram**. E dobram-se
à frente do leitor. A folha da Fig 2 abre a **60°** sobre o eixo das dobradiças (lado esquerdo,
três dobradiças de inox, aro rebatido, manopla na folha, setor do ângulo no chão com o rótulo
`60`); a do painel de incêndio abre a **120°**, porque está dobrada à direita do quadro (duas
dobradiças, setor no topo com o rótulo `120`); a do quadro do Hydro MPC abre a **60°**, com o
exo das dobradiças do lado de trás — a câmara vê as faces +x e +y do quadro, por isso a folha
vive na face +y.

**A diferença entre deslizar e dobrar.** Deslizar é uma translação: a porta sai do plano e
passa à frente do rack. Dobrar é uma **rotação**: a folha continua presa ao eixo da dobradiça e
gira em torno dele. Numa figura isométrica parada as duas coisas podem parecer a mesma — mas a
que está desenhada é a que é verdade: a folha nasce na chapa, na aresta da dobradiça, e o
setor do ângulo mostra o ângulo verdadeiro. É o que um técnico reconhece: uma porta de painel
que *desliza* não existe.

**[observado] A dobra é animada, e é geometria a cada quadro.** O runtime SVG do kit só sabe
transladar peças (é o que o drill-down usa). Para uma dobra que se vê mexer, a folha é
**reconstruída a cada quadro** com a mesma função que o gerador usou para o desenho estático
(`docs/pitch/anatomia/dobra.mjs`): a folha é um prisma rodada em torno do eixo da dobradiça
(`prismOf` do kit) e a manopla que viaja com ela é um sólido no mesmo referencial. O módulo
vai sourado para a página, por isso **o desenho e a animação não podem discordar** — não há
duas implementações da mesma folha. A folha fechada é a mesma folha noutro ângulo, e o runtime
põe-a por cima do rack, que é o que uma porta fechada faz.

**A dobra é o gesto da camada.** A porta está fechada enquanto o quadro está como se entrega
(L0) e abre com a camada que mostra o que há lá dentro (L1 na Fig 2, L3 na Fig 3). Passar o
rato ou carregar abre a porta; Escape fecha-a. É a revelação: o painel fechado é a entrega, o
painel aberto é o serviço.

**[observado] A Fig 4 fecha o inventário das dobradiças.** É a terceira porta dobrável do
repo — Fig 2, Fig 3, Fig 4 — e sai do **mesmo módulo** (`dobra.mjs`): a geometria da folha é
calculada uma vez e serve ao gerador e à animação, como nas outras duas. Duas diferenças: a Fig
4 é a única em que a **porta do quadro** dobra (as outras duas são a porta do painel), e é a única
que **dobra com a camada 1** (as outras duas dobram na camada que mostra o que há lá dentro).

**[observado] O que o audit vê e o que o leitor vê.** O ficheiro guarda a folha **aberta**: é
o estado auditado (o audit mede a geometria desenhada). A folha fechada é o mesmo prisma noutro
ângulo — e foi testada: com a porta fechada no ficheiro, o audit falha com **732 problemas** de
ordem de profundidade, porque a folha fechada tapa o rack e o pintor não consegue ordená-lo.
Por isso o ficheiro fica com a folha aberta, e é a página que a fecha ao arrancar.

**[observado] A Fig 4 é a excepção, e é por um motivo do desenho.** O quadro do Hydro MPC é um
invólucro (fundo, dois lados, tampo e base) e a folha fica 3 mm à frente da face, sem o
atravessar — por isso o ficheiro pode guardá-la **fechada**, que é o conjunto como se entrega, e
o audit continua a passar com 0 problemas. A Fig 2 e a Fig 3 não podem: a folha fechada tapa o
rack e o pintor não a consegue ordenar (os 732 problemas de que se fala acima).

**[inferência] O ângulo é uma escolha de desenho, não uma medição.** Com a câmara de frente,
uma folha aberta para além de 90° tapa o rack; uma folha a menos de 90° tapa o rack também. A
dobradiça à esquerda a 60° põe a folha **à esquerda** do rack — o rack fica livre — e a face
de fora virada para a câmara. A consequência aceite: a manopla fica na face de dentro (é onde
a manopla fica num painel real) e a bota de emergência passou para o **aro**, que é onde fica
visível. Na Fig 3 a dobradiça está à direita do quadro, e por isso a folha abre 120° — o que
serve a uma porta de incêndio, que se abre de lado para não tapar o quadro.

## 8. Como se compila (e como se audita)

```bash
npx skills add wheresryan22/anatomy -g -a minimax-code   # instala o kit (MIT)
node docs/pitch/anatomia/build-fig1-motobomba.mjs --audit   # Fig 1 + audit
node docs/pitch/anatomia/build-fig2-painel.mjs      --audit   # Fig 2 + audit
node docs/pitch/anatomia/build-fig3-incendio.mjs    --audit   # Fig 3 + audit
node docs/pitch/anatomia/build-fig4-hydro-mpc.mjs  --audit   # Fig 4 + audit
node docs/pitch/anatomia/build-fig5-v8.mjs        --audit   # Fig 5 + audit
node docs/pitch/anatomia/build-fig6-eta.mjs        --audit   # Fig 6 + audit
node docs/pitch/anatomia/build-fig1-motobomba.mjs --light      # tema claro
node docs/pitch/anatomia/build-fig5-v8.mjs      --rapido     # so os estados 0 e 1 (iteracao)
node docs/pitch/anatomia/build-fig6-eta.mjs    --chaves     # so a ordem de profundidade (diagnostico)

# os dois portões do kit (a geometria e as linhas):
node docs/pitch/anatomia/build-fig1-motobomba.mjs --audit    # -> audit passed
node "$HOME/.minimax/skills/anatomy/scripts/lines.mjs" docs/pitch/anatomia/motobomba.html
                                                       # -> line ends: 0
```

O código comum vive em `docs/pitch/anatomia/tw-kit.mjs` (resolução do kit, registo de peças,
runtime das camadas, câmaras, folha de estilo, paleta e as rotinas de cota). Os números de
catálogo vivem em `docs/pitch/anatomia/cotas.mjs`, e é lá que se muda uma medida: os seis
generadores importam o módulo e não escrevem cotas a olho. Cada figura é só a sua geometria. O
`--audit` fecha com `audit passed` nas seis, e o `lines.mjs` fecha com `line ends: 0` nas
seis (nos dois temas). O `--rapido` (a Fig 5 e a Fig 6) restringe o audit aos estados de repouso e
de montagem: o audit completo varre as dezenas de estados da animação e demora minutos.

**[observado] Um defeito que o canto da figura denunciava.** As seis levavam no canto o rótulo
`Fig 1` — o valor por omissão do kit — porque nenhum gerador passava o número da figura à
página. A correcção é um parâmetro por gerador (`fig: "Fig N"`); depois da mudança as seis
voltam a compilar com `audit passed`, e o canto diz o que cada figura é.

**[observado] A câmara é derivada, não escrita à mão.** Cada nível declara as peças que abre, e a
câmara enquadra essas peças **nas posições em que ficam nesse nível** — a soma dos movimentos de
cada nível, com os limites da forma real de cada peça. Uma câmara com pontos fixos erra sempre
que uma peça se mexe: a figura fecha no sítio errado. O `zoom` por nível decide se a vista é de
conjunto (1,06 — o que o nível abre ocupa quase toda a carta) ou de detalhe (1,8 a 3 — a peça de
desgaste ocupa um quarto a um terço, com a máquina à volta). A carta mantém a proporção da
figura, por isso a altura não muda entre níveis.

**[observado]** O `lines.mjs` é o portão que faltava na primeira passagem: apanhou 7 pontas soltas
na Fig 1 (nervuras do motor fora da superfície e uma banda de raio errado no acoplamento), 14 na
Fig 2 (os rasgos da calha de cabos eram traços sem apoio) e 2 na Fig 3 (anéis de raio errado). As
correcções foram na geometria — nervuras com juntas de banda, anéis calculados sobre a própria
superfície, rasgos desenhados como contornos fechados — e não no *bias* das chaves.

**[observado]** A restrição que moldou o desenho é do audit: *nenhuma peça pode estar dentro de
outra em espaço de tela*, porque o pintor não consegue ordenar o que se esconde. Daí duas
decisões honestas: o **rotor da bomba não é modelado** (está dentro da carcaca fechada) e a
**vedação é desenhada em seccionada**, com as faces, o anel e a mola como peças irmãs.

### 8.1 As figuras dentro da cena 3D

```bash
node docs/pitch/anatomia/build-fig1-motobomba.mjs --cena   # -> docs/pitch/cena/anatomia-motobomba.js
node docs/pitch/anatomia/build-fig2-painel.mjs     --cena   # -> docs/pitch/cena/anatomia-painel.js
node docs/pitch/anatomia/build-fig3-incendio.mjs   --cena   # -> docs/pitch/cena/anatomia-incendio.js
node docs/pitch/anatomia/build-fig4-hydro-mpc.mjs  --cena   # -> docs/pitch/cena/anatomia-hydro-mpc.js
node docs/pitch/anatomia/build-fig5-v8.mjs         --cena   # -> docs/pitch/cena/anatomia-v8.js
node docs/pitch/anatomia/build-fig6-eta.mjs        --cena   # -> docs/pitch/cena/anatomia-eta.js
```

As seis figuras não vivem só no desenho. Com `--cena` cada builder exporta a
geometria que o audit registou — cada peça com a forma verdadeira (corpo de
revolução, caixa, prisma ou bola), em milímetros, o material da paleta e os três
vetores de movimento das camadas L1 a L3 — para um manifesto em
`docs/pitch/cena/anatomia-<nome>.js`. A exportação vive no módulo comum
(`tw-kit.mjs`, função `escreverCena`): a Fig 1 foi a primeira e as outras cinco
usam o mesmo caminho, com o mesmo formato.

**Um manifesto, dois consumidores.** A cena `docs/pitch/composicao-servicos-3d.html`
e a planta 3D (`docs/privado/produto/planta-3d/`, fora do git) leem os manifestos
pelo mesmo conversor, `docs/pitch/cena/cena-three.js`: cada peça vira uma malha
(`revolução` → corpo de revolução, `caixa` → BoxGeometry, `prisma` → ExtrudeGeometry
no referencial registado, `bola` → SphereGeometry) e o drill aplica os vetores de
movimento por nível. A cena do pitch abre o drill com o scroll na banda da
moto-bomba; na planta o ativo fica no chão da fábrica e o clique abre as camadas.

**Uma fonte, duas saídas.** O desenho e a cena não podem discordar: o autoteste
compara o manifesto com a figura já versionada (ex.: `docs/pitch/anatomia/motobomba.html`)
e falha se uma peça, um grupo ou um vetor divergirem. Para mudar a geometria,
muda-se a figura e corre-se o gerador de novo.

**O que a cena não leva.** O 3D desenha a *forma* registada de cada peça — o volume que o
audit mediu. Os detalhes que na figura são traço (as nervuras do motor, os raios da ventoinha,
os parafusos da tampa, o texto da placa) são desenho 2D e não passam para a malha: são
superfície, não volume. O rotor da bomba continua por modelar, pela mesma razão de sempre:
está dentro da carcaça fechada.

### 8.2 O catálogo: um índice, vários sítios

**O problema que ele resolve.** Cada figura tem três saídas — o desenho SVG, a
página 3D e o manifesto que a cena consome — e cada sítio 3D do repositório (a
composição do pitch, a landing, a planta da fábrica) precisa de saber que modelos
existem, que peças têm e que espaço ocupam. Sem índice, cada sítio escrevia a sua
lista à mão: seis modelos, três sítios, e as medidas a manter em sintonia.

**O catálogo.** `docs/pitch/cena/anatomia-modelos.js` é a lista única. Por modelo:
o identificador, a figura que o define, a figura SVG, a página 3D, o manifesto, o
número de peças, os grupos, os quatro níveis (com o texto que o drill mostra) e a
**pegada medida** — largura, profundidade e altura, em milímetros.

**A pegada é medida, não escrita.** O gerador (`docs/pitch/anatomia3d/build-catalogo.mjs`)
carrega o manifesto e mede a extensão com a mesma função que a cena usa
(`docs/pitch/cena/cena-three.js`, `extensao`): o catálogo não tem um único número
escrito à mão. O referencial do kit tem o `z` para cima — o comprimento é `x`, a
profundidade é `y` e a altura é `z`.

```bash
node docs/pitch/anatomia3d/build-catalogo.mjs            # escreve o catálogo
node docs/pitch/anatomia3d/build-catalogo.mjs --verificar # o catálogo está em sintonia?
node docs/pitch/anatomia3d/build-catalogo.mjs --regenerar # refaz também os seis manifestos
```

**Um índice, vários sítios.** O catálogo é o que cada cena carrega para saber o que
pode montar:

| Sítio | O que faz com o catálogo |
|---|---|
| `docs/pitch/composicao-servicos-3d.html` | troca a maqueta ilustrativa pela geometria auditada nas estações do incêndio, do booster e do painel; a moto-bomba fica sempre em cena, porque a maqueta é só base, válvulas e LEDs; a Fig 5 (motor V8) e a ETA são as duas peças sem estação, cada uma com a orientação do catálogo |
| `docs/pitch/landing-3d.html` | o fundo deixa de ser uma aproximação: passa a ser o galpão com os seis modelos auditados, um por secção, em fila na nave; a legenda declara a orientação de cada peça, lida do catálogo |
| `docs/privado/produto/planta-3d/` | o ativo é montado no chão da fábrica, na zona que lhe compete, com o drill ao clique |

**O portão.** `scripts/testes/anatomia-modelos.test.mjs` (seis verificações) fecha
quatro coisas: o catálogo está versionado e tem os seis modelos; cada linha bate com o
manifesto que aponta (peças, níveis e pegada); o gerador, em `--verificar`, devolve
o mesmo ficheiro — o que está na árvore é o que o gerador produz; e a **orientação de
cada peça no pitch é a decisão do dono**, não uma suposição: cinco peças da TW e uma
de um terceiro (a ETA do SAAE Amparo/SP).

### 8.3 O galpão: uma fonte, dois sítios

**O problema.** As peças flutuavam num vazio preto. O chão tinha a cor do fundo (por
isso o horizonte desaparecia), a névoa era fechada e não havia parede, coluna,
bancada nem palete. Uma peça auditada sozinha, sobre um plano infinito, não é uma
fábrica: é uma ficha de catálogo.

**A resposta.** `docs/pitch/cena/fabrica.js` é o galpão: laje de betão com juntas de
dilatação, paredes de chapa, tecto com terças, colunas e vigas, luminárias high bay,
zonas pintadas no chão, estantes, paletes, tambores, portico e cerca. As texturas são
pintadas num canvas e o layout é determinístico — o mesmo galpão em todas as
máquinas, sem rede e sem build. A composição 3D do pitch e a landing carregam este
ficheiro: uma fonte, dois sítios.

**O galpão é genérico.** A planta da TW é material sigiloso (5.1.f) e nunca entra no
site público. O galpão da cena é inventado para o efeito, e as duas páginas declaram
isso no rodapé.

**A câmara passou a ser função do scroll.** Antes, a câmara viajava por tweens
encadeados: cada estação escrevia `camera.position` por sua conta e, quando o scroll
voltava para trás, os valores já capturados voltavam a escrever por cima dos valores
da cena activa — a câmara ficava encravada num skid que não era a cena à vista. Agora
a pose é uma função pura do progresso (`poseDaCamera`): o mesmo scroll dá sempre a
mesma pose, venha de onde vier. E o drill deixou de competir com a montagem: a
estação monta-se enquanto a câmara viaja para ela, e a peça auditada abre as suas
camadas com a câmara já a mirar a peça.

**O portão.** `scripts/testes/paginas-3d.test.mjs` fecha que as duas páginas carregam
o mesmo galpão, que a landing monta os seis modelos do catálogo, que a câmara é lida
do scroll e que a geometria de todas as peças dos seis manifestos tem coordenadas
válidas — o kit dá um ponto de duas coordenadas quando o referencial é um plano (as
dobradiças da porta do quadro são assim) e o conversor normaliza. A orientação entra no mesmo portão:
a legenda da landing declara a peça como produto da TW ou de um terceiro, lida do
catálogo, e a composição já não chama ao V8 de demonstrador.

## 9. A cena web: as seis figuras em three.js

**O pedido.** Em 02/12/2026 o dono mandou redirigir os *sketches* para um modelo de visualização
livre, num formato compatível com a web, com o simulador 3D da planta — que vive no repositório
privado, fora desta árvore — como modelo de referência. A figura SVG é um desenho: o leitor abre
as camadas, mas não roda a peça. A cena 3D dá-lhe as duas coisas.

**O contrato.** Um ficheiro HTML único, com o three.js *vendorizado em linha*, que abre com duplo
clique — sem rede, sem servidor, sem passo de build. É o mesmo contrato do simulador da planta, e
é o que `scripts/testes/anatomia-3d.test.mjs` guarda: nenhuma referência externa, o three.js
presente em linha (com a licença MIT), o JS inline a fazer *parse*.

**A geometria é a mesma; a vista é o que muda.** A cena não tem uma segunda implementação da
peça: cada gerador entrega ao runtime a forma que o *audit* mediu — caixa, revolução, prisma ou
esfera — mais os três vetores de movimento e, quando há, a dobra (dobradiça, ângulo e folha
fechada). O que o 3D acrescenta é a *vista*: a mesma peça, noutro contrato de leitura.

**A câmara é a da figura.** É ortográfica e reconstrói a projecção isométrica do kit (`R`, `D`,
`V`): a cena abre exactamente como a figura, e o utilizador roda a partir daí — o azimute e a
elevação são *offsets* sobre a vista original. Cada nível enquadra o rect que o `camerasFor` já
enquadra no papel, convertido para unidades do mundo: a cena desce as camadas como a figura.

**[observado] Um sinal trocado punha a cena ao contrário.** No kit, o `V` da câmara aponta *para
quem olha* (`depthOf` é `V·p`); a primeira implementação punha a câmara do lado oposto, e a ETA
aparecia vista de trás. A câmara tem de ficar do lado do `V`.

**A dobra é geometria, não animação.** A folha nasce fechada e roda em torno da dobradiça; o
ângulo é o auditado — 60° na Fig 2 e na Fig 4, −120° na Fig 3 (que fecha a 180° e abre a 60°).

**Um ficheiro por figura, com alternador de tema.** Não dois (escuro e claro): duplicaria 600 KB
de three.js seis vezes. O alternador está no rodapé, ao lado dos botões das camadas.

**Como se compila.**

```bash
node docs/pitch/anatomia/build-fig1-motobomba.mjs --3d   # -> docs/pitch/anatomia/motobomba-3d.html
node docs/pitch/anatomia/build-fig2-painel.mjs       --3d   # -> docs/pitch/anatomia/painel-3d.html
node docs/pitch/anatomia/build-fig3-incendio.mjs     --3d   # -> docs/pitch/anatomia/incendio-3d.html
node docs/pitch/anatomia/build-fig4-hydro-mpc.mjs   --3d   # -> docs/pitch/anatomia/hydro-mpc-3d.html
node docs/pitch/anatomia/build-fig5-v8.mjs           --3d   # -> docs/pitch/anatomia/v8-3d.html
node docs/pitch/anatomia/build-fig6-eta.mjs           --3d   # -> docs/pitch/anatomia/eta-3d.html
```

A bandeira `--3d` gera só a página 3D e salta o desenho SVG: o portão do kit (a ordem de
profundidade em ~111 estados) demora minutos, e o SVG não muda com esta alteração.

**O portão.** `scripts/testes/anatomia-3d.test.mjs` (onze verificações) corre no
`validate-pitch-3d.yml`: as seis páginas existem, nenhuma carrega recurso externo, o three.js
está em linha, o JS inline faz *parse*, cada peça tem forma, cada dobra tem dobradiça e ângulo,
a câmara de cada nível é a da figura, e o corte fecha o interior com face sólida.

**O que a cena 3D não leva.** Como na cena da §8.1: o detalhe que no desenho é traço (hachuras,
texto, nervuras) é superfície, não volume.

**Os quatro gestos.** A cena web tem o que o sector chama de anatomia
interativa: um **explode contínuo** (cada peça afasta-se do centro da cena, a
distância medida na própria geometria), um **corte ao vivo** (plano de recorte
em X, Y ou Z, com a posição), um **modo X-ray** (o conjunto fica transparente) e o
**rótulo de proveniência do número** (de onde veio cada cota, ao lado do valor).
São os quatro gestos que a pesquisa de 03/12/2026 verificou no sector
(docs/pesquisa/plantas-virtuais-3d-web.md): o explode contínuo, o corte ao
vivo, o X-ray e a proveniência do número. O explode mede a distância a cada
peça no sítio onde ela está, e a cota só aparece com a sua fonte.

**A face de corte é sólida.** O plano de recorte sozinho deixa o interior da peça
aberto — vê-se o vazio, como se a peça fosse uma casca de papel. A cena fecha o
corte com a técnica do *stencil*: as costas de cada peça incrementam o stencil, a
frente decrementam, e um plano coplanar com o corte pinta-se só onde o stencil
ficou marcado. É a face de corte que o Engine-X mostra e que o corte planar não
mostrava. A cor vem do tema (vermelho no escuro, vermelho fechado no claro) e a
tampa mede-se pela diagonal da cena — nunca à mão.

**A fronteira de publicação.** As seis páginas 3D saem de figuras que já são públicas neste repo:
entram no manifesto e no site por decisão do dono (03/12/2026), com o three.js em linha — abrem
sem rede, no browser. As seis figuras SVG entram também, por decisão do dono (03/12/2026):
cada uma publica ao lado do seu gêmeo 3D, no mesmo endereço `/anatomia/`, para quem quiser o
desenho isométrico auditado em vez da vista livre. As variantes de tema claro
(`*-light.html`) ficam de fora do site: são a versão de impressão. O simulador da planta, que
serviu de modelo, é material do cliente e nunca sai do repositório privado.

## 10. Lacunas — o que a visita técnica tem de fechar

| # | Pergunta | Para que serve na figura |
|---|---|---|
| 1 | O rotor é de fundição ou usinado? Qual o diâmetro e o material da impelente? | Fig 1 L3: hoje o rotor não existe na figura |
| 2 | A vedação é de cartucho (montada no veio) ou de selo (montada no alojamento)? | Fig 1 L3: a secção muda conforme a resposta |
| 3 | O skid é pintado de vermelho em todos os casos ou só no incêndio? | A cor de base das seis figuras |
| 4 | Quais as marcas predominantes de CLP e de inversor nos painéis atuais? | Fig 2: a forma do rack e do dissipador |
| 5 | O IHM vai no painel ou no painel remoto? | Fig 2 L1: a posição da IHM |
| 6 | A bomba de incêndio é de eixo vertical ou horizontal nos projetos atuais? | Fig 3: o arranjo do conjunto |
| 7 | A bancada de testes (150 m³/h, 30 bar) entra no pitch? | Resolvido quanto à existência e às specs: o site da TW anuncia a bancada [8]. **Sem planta pública com medidas não há figura** — fica como lacuna até haver desenho real |
| 8 | Há renderes/fotos de skids entregues que se possam usar só como referência visual? | Aumenta a fidelidade sem violar sigilo |
| 9 | A chapa de montagem da Fig 2 deve ser landscape, como um painel real de 1900 × 1620 mm? | Hoje é uma secção vertical de 640 × 800 mm: serve para o detalhe, mas a chapa domina a vista |
| 10 | A vedação da Fig 1 sai pelo lado do alojamento ou é um cartucho montado no veio? | Fig 1 L3: muda o gesto desenhado e a peça que se factura |
| 11 | As portas dos painéis da TW abrem a que ângulo? (60° é convenção de desenho) | Fig 2 e Fig 3: o setor do ângulo e o gesto da L3 |
| 12 | O manómetro instalado é de 40, 50 ou 63 mm? O modelo WIKA exacto não é público | Fig 1 e Fig 3: o corpo do instrumento desenhado |
| 13 | A dobra animada entra também na cena WebGL? | Fig 2, Fig 3 e Fig 4: as três já exportam `--cena` (o prisma da folha vem na posição auditada), mas a cena mostra a porta estática — a dobra animada do SVG ainda não tem equivalente no WebGL |
| 14 | O chassi do Hydro MPC é mesmo em inox AISI 304, ou pintado como os skids da TW? | Fig 4: o material e o acabamento do chassi |
| 15 | A vedação da CR 45-4 é o cartucho HQQE montado no veio ou no alojamento? | Fig 4 L3: o gesto desenhado da peça de stock |
| 16 | A porta do quadro de comando do Hydro MPC abre a 60° ou a 90°? (60° é convenção de desenho) | Fig 4: o setor do ângulo |
| 17 | A Fig 5 (motor V8) entra no pitch? | **Fechada em 03/12/2026**: **entra** — a Fig 5 passa a ser uma das peças da TW no pitch (§3, TL;DR 11). A ETA (SAAE Amparo/SP) fica como a única peça de um terceiro |

## 11. O que a pesquisa de 03/12/2026 acrescenta

**A referência.** O atlas 3D mais próximo do que temos é o **Engine-X** (16 máquinas, 1110
peças nomeadas, three.js auto-hospedado, geometria gerada por código): explode contínuo,
corte ao vivo com plano X/Y/Z, modo X-ray e cinemática real, actualizado a 18/11/2026. A
nossa cena tinha a matéria-prima — geometria procedural auditada, dobras em geometria,
cotas medidas — e **não tinha o gesto**: o cursor contínuo, o corte ao vivo, o X-ray e o
rótulo de proveniência do número chegaram à cena em 03/12/2026 (§9). O dossiê completo,
com 46 fontes verificadas, está em
`docs/pesquisa/plantas-virtuais-3d-web.md`.

**O que a cena já leva do standard.** Os quatro gestos do §9 e a **face de corte
sólida** — o corte fecha o interior da peça em vez de a deixar aberta. Das seis
decisões do dossiê, a 5 (*deep-link* por hash, `#nivel=2`) continua por fazer; a 6 deixa a
medição interactiva de fora.

**A decisão que sai de lá.** O port web não muda de caminho: para ficheiro único sem rede,
a geometria gerada por código continua a ser mais barata do que glTF embutido em base64
(base64 custa um terço, `file://` não tem gzip, e o Draco exige WASM de 192–286 KB). O que
muda é a *linguagem*: mais gesto sobre os mesmos modelos.

## Sources

Fontes externas acedidas em **2026-12-01**; as cotas de catálogo, a dobra, a paleta alargada, o
Hydro MPC, o motor V8 e a ETA, em **2026-12-02**.

- [1] TW Automação — site institucional, secção "O que fazemos?" (as dez linhas de serviço) — `https://twautomacao.com.br/`
- Anatomy (skill de figuras isométricas, MIT) — `https://github.com/wheresryan22/anatomy` · documentação e kit: `https://skills.wheresryan.sh/anatomy`
- PNCP — SAAE Amparo/SP, especificações técnicas de ETA, motobombas e telemetria — `https://pncp.gov.br/pncp-api/v1/orgaos/43465459000173/compras/2026/333/arquivos/5` (via `docs/pesquisa/casos-instalacao-skids-brasil.md`)
- Descritivo técnico do painel elétrico completo, ETE São Luís — SAMAE Jaraguá do Sul/SC — `https://www.samaejs.com.br/?jet_download=b6d1767f4152fee58051368fabfe7e0d9232b7b2`
- FB Bombas — Sistemas de incêndio (FBFS), conforme NFPA 20 / ABNT NBR 16704 — `https://www.fbbombas.com.br/produtos/sistemas-incendio`
- FB Bombas — Skid de bombas industriais — `https://www.fbbombas.com.br/skid-de-bombas`
- FB Bombas — Aplicações incêndio (NFPA 20 + NBR 16704) — `https://www.fbbombas.com.br/aplicacoes/incendio`
- VIBROPAC — definição de skid e BOM típica — `https://fluidos.vibropac.com.br/skids-para-bombas`
- Grundfos Hydro MPC (dimensões do skid sixplex) — `https://pfcestore.com/product/grundfos-booster-skid-sixplex-hydro-mpc-e-6-cre-64-1-1/`
- WEG W22 125 cv (dimensões e frame) — `https://www.zoro.com/weg-three-phase-general-purpose-motor-125-hp-4445t-frame-230460v-ac-voltage-1780-rpm-nameplate-rpm-12518et3g444t-w22/i/G9859491/`
- Danfoss VLT AQUA Drive FC 202 / Schneider Altivar Process ATV630 (dimensões de inversor) — `https://www.electricautomationnetwork.com/en/danfoss-drives/131x0174-danfoss-drives-vlt-aqua-drive-fc-202-37-kw-50-hp-380-480-vacip20-chassis-backplate-rfi-class` · `https://wsu-industrials.com/nl/schneider-electric-atv630c13n4-altivar-process-atv630-frequentieregelaar-130kw-380-480v-ip00`
- Schneider Modicon M241 (dimensões do CLP) — `https://iportal.se.com/Contents/docs/TM241CE24R_DATA%20SHEET.PDF`
- [2] PNCP — SAAE Amparo/SP, especificações técnicas de ETA compacta de 100 L/s com 4 módulos e UAP 2000 — `https://pncp.gov.br/pncp-api/v1/orgaos/43465459000173/compras/2026/333/arquivos/5`
- [3] PNCP — SAAE Amparo/SP, projeto básico da ETA com 50 L/s (tanques de 2500 L, agitadores, bombas dosadoras) — `https://pncp.gov.br/pncp-api/v1/orgaos/82636028000184/compras/2025/19/arquivos/3`
- [4] PNCP — memorial descritivo de ETA compacta de 5 L/s (mistura rápida, G de 700 a 1000 s⁻¹) — `https://pncp.gov.br/pncp-api/v1/orgaos/94702818000108/compras/2026/11/arquivos/2`
- [5] Grundfos — Hydro MPC, sistemas de pressurização com 2 a 6 bombas (dados técnicos 50 Hz, lista de
  componentes do sistema fig. 8, tabela do Hydro MPC-F com CR 45 e esboço dimensional fig. 64, tabela
  de flanges DN 200 PN 16 EN 1092-2) — `https://api.grundfos.com/literature/Grundfosliterature-2838787.pdf`
  (espelho lido: `https://hidrotom.hu/pdf/Grundfos/HydroMPC.pdf`)
- [6] Grundfos Hydro MPC-F 6 CR 45-4 (dados do conjunto completo: 270 m³/h, 79,6 m, DN 200, 1800 kg) — `https://waterials.com/pumps/booster-sets-systems/grundfos/hydro-mpc-f/grundfos-hydro-mpc-f-6-cr-45-4-95009061/`
- [7] Grundfos DME — bombas dosadoras digitais (375 a 940 l/h até 10 bar; dimensões e curva anti-cavitação) — `https://api.grundfos.com/literature/Grundfosliterature-5153618.pdf`
- [8] TW Automação — site institucional, secção "Central de Serviços" (a bancada de testes: 150 m³/h, 30 bar, tratamento automático de água) — `https://twautomacao.com.br/`
- [9] STANDART — catálogo de bombas de incêndio conforme NFPA 20 (regra de dimensionamento da bomba jockey: 3% da vazão nominal, mínimo 1 GPM, 110% da pressão nominal) — `https://docuport.standartpompa.com/Home/Download?filePath=ftp://download.standartpompa.com/KATALOGLAR%20-%20CATALOGUES/30-NFPA%2020/NFPA20_KATALOG_(ENG).pdf`
- [10] WEG — motor W22 IE3, frame 280 S/M, IP55, desenho dimensional 09018ET3Y280S/M (PDF de
  27-09-2016; cotas A, AB, AC, AD, B, BA, BB, C, CA, **D = 75 m6**, E, EA, F, G, **H = 280**, K, L,
  LC, **d1 = DM20**, **d2 = DM20**) — `https://dealerselectric.com/images/products/weg/Drawing_09018ET3Y280S-M-W22.pdf`
- [11] Habonim — "Flange Dimensions" (ANSI B16.5, classes 150 e 300; DIN EN 1092, PN16 e PN40:
  diâmetro exterior O, círculo de furos W, espessura Tf, furo d e número de furos) —
  `https://habonim.com/wp-content/uploads/2024/08/Flange-Dimensions-v1.pdf`
- [12] WIKA — manómetro Bourdon 101.12, folha de dados PM 01.30 (corpos de 40, 50 e 63 mm;
  ligação G 1/4 B; EN 837-1; center back mount) —
  `https://www.wika.com/media/Data-sheets/Pressure/Pressure-gauges/ds_pm0130_en_co.pdf`
- [13] Weidmüller — trilho DIN TS 35 × 7,5 (35 × 7,5 × 1 mm, furos a cada 25 mm, DIN EN 60715) —
  `https://www.mouser.com/datasheet/2/575/0514570000_TS_35X7_5_LL_6_2M_ST_ZN_en-2256566.pdf`
- [14] IOPES/SETOP/ES — Instrução Básica para Especificação de Painéis de Baixa Tensão (2015: o
  layout leva o nome do quadro, a placa de identificação, a disposição das unidades funcionais e
  as placas de operação) —
  `https://der.es.gov.br/media/Fa%C3%A7a%20Certo/PROJETO/INSTR_PAINEL_BT.pdf`
- [15] Grundfos — CR, CRI, CRN, CRE, CRIE, CRNE: esboço dimensional e tabela de dimensões e pesos da
  CR 45 (B1 909, B1+B2 1380, D1 314, D2 204, D3 350, base de 140 mm, 180 kg; vedação HQQE de cartucho,
  SiC/SiC com EPDM) — `https://pureaqua.com/content/pdf/grundfos-vertical-multistage-centrifugal-pumps-cr-cri-crn-cre-crie-crne-50hz.pdf`
- [16] Chevrolet Performance — ZZ427/480 High Performance Engine Specifications and Key Component Details (guia de instalação, PDF: cilindrada, furação × curso, altura do tampo, biela, comando, LSA) — `https://www.chevrolet.com/content/dam/chevrolet/na/us/english/index/performance/resources/installation-guides/crate-engines/01-images/zz427-480-crate-engine-installation-guide-19166393.pdf`
- [17] Chevrolet Performance — 427 Big-Block Crate Engine (página de catálogo: Gen IV V8, 427 cu in / 7,0 L, furação × curso, potência, bloco) — `https://www.chevrolet.com/performance-parts/crate-engines/big-block-engines/427-engine`
- [18] RedVIN — Chevrolet Big Block 427 (Mark IV, 1966–1969: 4,251" × 3,76", 335–435 cv) — `https://www.redvin.codes/engine/bbc-427`
- [19] SAAE Amparo/SP — PROJETO DA ETA (PRC-17-2024-SAAE - AMPARO - ETA V: planta baixa a 1:75, cortes, planta de locação das bases a 1:75 e lista de material com os DN das tubagens) — `https://pncp.gov.br/pncp-api/v1/orgaos/43465459000173/compras/2026/333/arquivos/23`
- Dossiês internos: `docs/pesquisa/casos-instalacao-skids-brasil.md`, `docs/pitch/requisitos-simulacao-3d.md`
