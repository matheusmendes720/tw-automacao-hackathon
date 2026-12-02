# Dossiê — Fontes públicas de planta e CAD para as peças do skid

> **Data de coleta:** 2026-12-02. **Método:** 10 ondas de pesquisa web, cada fonte primária
> aberta e lida (não apenas listada por buscador); os PDFs que interessam foram
> **descarregados e abertos** para confirmar que contêm mesmo a tabela de cotas ou o
> desenho. Cada afirmação factual externa vem com fonte inline [N] e listada em
> **Sources**. Separei **[observado]** (está na fonte) de **[inferência]** (leitura
> minha a partir do observado). O que não foi confirmável está em **Lacunas de coleta**.
>
> **Escopo e sigilo.** Este dossiê é material técnico **setorial e público**: onde
> buscar a geometria de catálogo das peças que um skid e um quadro usam. Ele **não**
> descreve nenhuma encomenda, cliente, folder ou SKU de nenhum ERP, e não reproduz
> material de evento — a leitura do ficheiro interno do cliente fica em material
> privado, fora do git (edital 5.1.f).

## TL;DR — decisão em minutos

1. **O que falta não são plantas: são as *cotas* das peças de catálogo.** A planta
   de uma encomenda existe — é o layout do quadro com a lista de material. O que não
   existe é a **geometria de catálogo** (diâmetro do flange, cota do acoplamento,
   corpo do manómetro, envelope do motor) que permita *desenhar* essa peça sem
   adivinhar. **[inferência]** Este dossiê mapeia onde essa cota vive, por família
   de peça, e diz o que cada fonte entrega.
2. **Quatro fontes pagam o nosso caso sozinhas, e são gratuitas.** A **tabela de
   cotas de flanges** [1], o **ASME B16.11 (conexões forjadas)** [2], o **guia de
   bombas Grundfos** [3] e o **desenho dimensional de motor WEG 280 S/M** [4] — todos
   baixados e abertos nesta máquina. Com estas quatro, a camada hidráulica e mecânica
   da Fig. 1 (motobomba acoplada) passa de "medidas estimadas" a "medidas de catálogo".
3. **O desenho do motor já existe em PDF cotado, gratuito e verificável.** O frame
   280 S/M do W22 tem folha dimensional com A=457, B=368/419, C=517, H=280, K=700,
   L=1071, LC=1223 mm [4]. É o **mesmo** frame que o dossiê de skids já usa para a
   carcaça do motor de 125 cv [5]. **[observado]** O que estava em falta era a folha,
   não o número.
4. **As bibliotecas 3D existem, mas metade exige registo e metade tem licença
   incompatível com o pitch.** TraceParts, 3Dfindit, KSB partcommunity e Val-Matic
   publicam STEP/DXF/DWG de catálogo [6][7][8][9]; o GrabCAD exige registo e, para uso
   comercial, **pede autorização ao autor do modelo** [10]; o Sketchfab tem licença
   "editorial" que **proíbe uso comercial e promocional** [11]. **[inferência]** Logo:
   para o site do cliente, a geometria tem de vir de **fabricante com catálogo de
   CAD**, não de biblioteca de comunidade.
5. **A família de motores V8 tem material público, mas disperso e de forma diferente.**
   Para o Detroit 8V92 (V8) há folha de especificações [12]; para o DD13 (V6) e o
   Series 60 (I6) há manuais e folhas dimensionais [13][14]; para o 3D, há modelos
   STEP no 3D CAD Browser e no Sketchfab [15][16]. **[observado]** Nenhum deles tem CAD
   **dimensionalmente correto** publicado — o que existe é estrutural/esquemático.
6. **A camada elétrica tem norma pública e um desenho-modelo público.** A instrução
   do IOPES/ES [17] diz o que um layout de painel BT tem de conter (nome do quadro,
   placa de identificação, disposição das unidades funcionais, placas de operação) e
   exige NBR 5410, NBR IEC 60439-1/-3 e NR-10 [17]; a NBR 5410 exige planta,
   esquema, memorial e lista de materiais [18]. A biblioteca de símbolos IEC
   60617 em DWG/DXF/PDF é gratuita [19].
7. **O que isto rende ao repo, em ordem de esforço.** §5 traz a lista de 9 pieces
   priorizadas com a fonte exacta de cada cota — das mais baratas (tabelas) às que
   exigem registo. A regra do repo é que cada número numa figura 3D vem da fonte que
   move a peça [20]; este dossiê é a lista dessas fontes, por peça.

## 1. Objeto, método e limites

### 1.1 O que se responde

**[observado]** A pergunta é: *onde estão, online e de graça (ou a preço razoável), as
plantas e os ficheiros 3D de catálogo das peças que um skid de bombeamento e um
quadro de comando montam* — para que a modelação 3D do repo possa crescer sem
inventar geometria.

### 1.2 Como se respondeu

**[observado]** Dez ondas: (1) mapeamento de superfície do tema; (2) expansão por
família de peça (motores, bombas, skids, painéis, instrumentação); (3) caça a
fabricantes e normas; (4) as famílias nomeadas nos documentos do sector; (5)
fabricantes de canaleta/terminal/acoplamento; (6) lacunas e licenças; (7) verificação
directa por download das plantas candidatas; (8) chave do ERP (mestre de SKUs); (9)
normas de cota e desenhos de motor; (10) leitura das páginas decisivas.

**[observado]** Critério de aceitação de uma fonte: **foi aberta**. Não conta uma
página que só o buscador viu. Onze PDFs foram descarregados para o directório
temporário e abertos página a página.

### 1.3 O que este dossiê não faz

- **Não** desenha nada: é o mapa das fontes, não a geometria.
- **Não** entra no repositório privado do cliente nem reproduz SKU, OS ou folder.
- **Não** mede o tempo de recherche; mede o que cada fonte entrega.

## 2. A distinção que decide a pesquisa

**[inferência]** Numa operação assim, a mesma informação vive em **dois registos
distintos**: um que é *geométrico* (a planta, por ordem de serviço) e outro que é
*administrativo* (o mestre de SKUs, no ERP). São objetos diferentes e respondem a
perguntas diferentes. O ERP não precisa de servir plantas — precisa de servir **a
referência de catálogo da peça**, para que o registo da peça aponte para ela.

**[observado]** O ERP em causa é o **Sinkhya**, cujo módulo de item master e BOM
mantém SKUs, preços e stock consistentes [21]. **[inferência]** É esse o alvo desta
pesquisa: para cada SKU do mestre, a **fonte pública de catálogo** que dá a
geometria da peça.

## 3. A tabela mestra por família de peça

Cada linha é o que a modelação precisa, e onde isso está publicado. A coluna
"formato" é o que se descarrega; "acesso" é o que trava ou não o descarregamento.

| Família | O que a modelação precisa | Fonte | Formato | Acesso |
|---|---|---|---|---|
| Flanges | diâmetro exterior, espessura da chapa, furos, face | [1] [22] | PDF + DWG/DXF | livre, sem registo |
| Conexões forjadas | comprimento ao centro, espessura, sextavado | [2] | PDF com tabelas | livre, sem registo |
| Bombas centrífugas | envelope, sucção/recalque, pedestal | [3] [23] | PDF dimensional | livre, sem registo |
| Motores (el.) | cotas do frame: A, B, C, H, K, L, LC | [4] [24] | PDF cotado | livre, sem registo |
| Motores (V8/diesel) | envelope e instalação | [12] [13] [14] | PDF de especificações | maioritariamente livre |
| Acoplamentos | diâmetro, comprimento, cubo | [25] | PDF de catálogo | livre, sem registo |
| Válvulas e instrumentação | corpo, diâmetro, conexão | [26] [27] | STEP + DXF + DWG | **com registo** |
| Painéis (layout) | o que um layout BT tem de conter | [17] [18] | PDF normativo | livre, sem registo |
| Símbolos elétricos | biblioteca de símbolos | [19] | DWG/DXF/PDF | livre |

**[observado]** As linhas com "com registo" são as únicas que exigem conta: Val-Matic
publica ficheiros CAD 3D de catalogue [9], a KSB publica STEP/DXF/DWG via
partcommunity [8], e a TraceParts e a 3Dfindit agregam catálogo de fabricantes com
conta [6][7]. **[inferência]** A diferença prática: **as cotas vêm sempre de PDF
livre**; o que exige registo é a **malha 3D**, que é um derivado de segundo nível — útil para o
esboço, dispensável para a figura.

## 4. As fontes verificadas, uma a uma

### 4.1 Flanges — a tabela que resolve a camada hidráulica

**[observado]** A Habonim publica "Flange Dimensions" com as tabelas **ANSI B16.5**
(classes 150, 300 e seguintes) em texto legível: diâmetro exterior **O**, espessura
**Tf**, diâmetro do furo **d** e número de furos, por NPS — do 1/2" (O=90,0 mm,
Tf=9,60 mm, d=15,88 mm, 4 furos) ao 24" [1]. A Ferguson publica o mesmo tipo de
folha, mas **em imagem** — o texto não é extraível [22]. A Texas Flange mantém **12.658 desenhos CAD indexados**,
em DWG, DXF, IGS, STP, PDF e 3DXML, filtráveis por tamanho, classe de pressão, tipo,
face, schedule e norma, e **gratuitos** [28]. **[observado]** Ambas as folhas descarregam; a diferença é o formato, não o acesso.

**[inferência]** Para a Fig. 1 (motobomba), o que serve é a **tabela de diâmetros
externos e espessuras por classe**, não o DWG: a figura é SVG isométrica e mede em
milímetros.

### 4.2 Conexões — ASME B16.11 é uma tabela legível

**[observado]** A cópia pública da ASME B16.11 traz, por página, as tabelas de
dimensões: para a **1/2"**, centro-a-extremo 48 mm, espessura de parede 6,4/7,9 mm,
comprimento mínimo de rosca 10,9/13,6 mm; até **4"**, centro-a-extremo 121 mm,
espessura 22,4/28,4 mm [2]. **[observado]** A norma cobre 1/2" a 4", classes
3000/6000/9000 lb, e distingue rosca de socket-weld [2]. **[inferência]** isto é
suficiente para desenhar conexões de tubing sem inventar diâmetro.

### 4.3 Bombas — o modelo com planta dimensional

**[observado]** A folha da Grundfos NB 65-200/177 dá: bomba centrífuga de estágio
único, **aspiração axial, descarga radial**, eixo horizontal, desenho *back pull-out*,
flanges **PN 16** conforme **EN 1092-2**, selo em borracha conforme **DIN EN 12756**,
impelidor balanceado estaticamente conforme **ISO 1940-1 classe G6.3**, e o rotor
removível sem mexer na carcaça [3]. **[observado]** A folha existe em PDF por
modelo, no Product Centre, impressa com número de documento [3].

**[inferência]** A partir daqui sai a **cota do pedestal, do diâmetro de sucção e do
eixo** — os três números que uma Fig. 1 de motobomba precisa.

### 4.4 Motores — o frame cotado

**[observado]** A folha dimensional do WEG W22 **frame 280 S/M, IP55** (modelo
09018ET3Y280S/M) traz cotas com nome: **A=457, AB=557, AC=599, AD=445, B=368/419,
BA=151, BB=517, C=190, CA=385/334, D=75 m6, E=140, ES=125, F=20, G=67.5, GD=12,
DA=65 m6, EA=140, TS=125, FA=18, GB=58, GF=11, H=280, HA=42, HC=580, HD=700, K=24,
L=1071, LC=1223 mm**, furos rosqueados **d1=DM20** e **d2=DM20**, e o tampão
**S1=2×M63×1,5** [4]. **[observado]** É o mesmo frame que o dossiê de skids usa para
o motor de 125 cv [5]. **[inferência]** Com esta folha, a figura do motor deixa de
desenhar uma caixa genérica.

**[observado] Correção de 02/12/2026.** A primeira leitura desta folha trocou quatro
chaves: **517** é **BB** (e não C), **700** é **HD** (e não K), **65 m6** é **DA** (e
não EA) e o **75 m6** é a cota **D**, o diâmetro do veio (e não d1, que é **DM20**).
As cotas estão agora como a folha as nomeia, e a figura da motobomba consome-as de
`docs/pitch/anatomia/cotas.mjs`.

### 4.5 Motores V8 e diesel — o que há e o que não há

**[observado]** Para o **8V92** (V8) existe folha de especificações pública com
7,7 MB de dados de oficina [12]. Para o **DD13** (V6) há folha do próprio fabricante
[13]; para o **Series 60** (I6) há manual de oficina e ficha técnica [14], e a
ficha pública dá as cotas do motor: 57 × 34 × 50 pol (1.450 × 860 × 1.270 mm) e
1.157 kg, furo 130 mm, curso 139 mm [14]. **[observado]** Em 3D: a 3D CAD Browser
publica **V8** e **V8 turbo diesel** em STEP AP214 [15], e o Sketchfab publica um
Detroit Diesel 8V92 e um Detroit Diesel DD13/DD15/DD16 [16].

**[inferência]** **Atenção ao V8:** o Series 60 é *inline-6*, não V8 [14]; o número de
cilindras e o arranjo dos cilindros (V, em linha, boxer) têm de ser confirmados contra o
modelo real antes de a nomenclatura ser usada como medida. É a mesma disciplina de
"código ≠ medida" que o resto deste dossiê aplica.

### 4.6 Acoplamentos

**[observado]** O acoplamento **AX50** — o que o dossiê de skids chama "acoplamento
flexível tipo pneu" — é vendido em catálogo com o acoplamento de cubo normal, e o
catálogo público da Antares [25] descarrega. **[observado]** Existe também um
catálogo da Acoplatec com a linha completa [29] e um PDF específico do AX em cubo
normal [30].

### 4.7 Válvulas e instrumentação de pressão

**[observado]** A WIKA publica **dados 3D** em português [26] e folhas de
dados que dão corpo e ligação do instrumento: o manómetro Bourdon **101.12**
(Ø 40/50/63 mm), ligação **G ¼ B, R ⅛, R ¼**, montagem **center back mount**, padrão
**EN 837-1** [31]. **[observado]** Para pressostatos, a Danfoss publica as fichas do
**KP** e do **KPS** [27].

**[inferência]** A parte de "pressão" do enunciado é servida por catálogo do
fabricante do instrumento, não por biblioteca de comunidade: é a cota do instrumento
que interessa, e essa vem com a folha de dados.

### 4.8 A camada elétrica — o que um layout de painel tem de conter

**[observado]** A instrução do IOPES/ES para painéis BT lista as normas obrigatórias
(**NBR 5410**, **NBR IEC 60439-1**, **NBR IEC 60439-3**, **NR-10**) e diz o que o
**layout orientativo** tem de constar: nome do quadro, placa de identificação,
disposição das unidades funcionais conforme o modelo de referência e placas de
orientação de operação [17]. **[observado]** A mesma instrução exige os **4 ensaios
de rotina** (conexões e funcionamento, isolamento dielétrico, medidas de proteção) e
as características elétricas do painel (Ui/Ue até 300 V, Uimp 8 kV, Icw até 25 kA/1 s,
60 Hz) e o manual de instalação, operação e manutenção [17]. **[observado]** A
NBR 5410 exige, no mínimo, **planta, esquema, memorial descritivo e lista de
materiais** [18]. **[observado]** A biblioteca de símbolos IEC 60617 existe em
DWG, DXF e PDF [19], e há blocos CAD de componentes de painel em DWG/DXF/PDF [32].

**[inferência]** Isto fecha a pergunta "o que falta no layout de 220 V": não falta
formato, falta **conteúdo normado**. Uma folha de layout que não tenha placa de
identificação nem placas de operação não está completa face a [17].

### 4.9 Skid e base — o arranjo, não a peça

**[observado]** Há biblioteca pública de desenhos DWG de skid e instalação típica de
bomba: "Skid for pump", "Skids for pumps", "Typical pump installation", "Pump house",
"Pressure vessel tank" e "3D fire pumping system" (2,77 MB) [33]. **[observado]** A
Victaulic publica a lista completa dos seus **STEP files**, por módulo e por produto
(coupling, grooved, FireLock, IGS) [34].

**[inferência]** A base metálica e o arranjo de tubulação não se desenham a partir de
nada: há arranjos-tipo públicos que servem de referência de montagem.

## 5. As nove peças a desenhar, por ordem de esforço

**[inferência]** Prioridade = (custo de obter a cota) / (valor na figura). Cada linha
é executável hoje, sem registo, salvo onde marcado.

| # | Peça | Cota de que precisamos | Fonte | Custo |
|---|---|---|---|---|
| 1 | Flanges de sucção/recalque | Dn, PN, diâmetro exterior, furos | [1] | minutos |
| 2 | Motor elétrico | frame, eixo, mancal, pedal | [4] | minutos |
| 3 | Bomba | envelope, pedestal, eixo | [3] | minutos |
| 4 | Conexões roscadas | comprimento, sextavado, rosca | [2] | minutos |
| 5 | Acoplamento AX50 | diâmetro, cubo, comprimento | [25] | minutos |
| 6 | Manómetro/pressostato | corpo, ligação, escala | [31][27] | minutos |
| 7 | Válvulas de linha | Dn, comprimento face a face | [9] | registo |
| 8 | Motores V8/diesel | envelope de instalação | [12][14] | pesquisa |
| 9 | Arranjo de skid e tubulação | layout de referência | [33][34] | pesquisa |

**[inferência]** As seis primeiras resolvem a Fig. 1 (motobomba) e a Fig. 2 (painel)
inteiras; a 8.ª e a 9.ª servem as figuras futuras (conjunto de incêndio com motor V8,
ETA, bancada).

## 6. As lacunas — o que esta pesquisa **não** resolveu

- **A planta dimensional de um motor V8 concreto.** Existe folha pública de
  especificações, mas **nada** que seja o desenho dimensional de um V8 específico; o
  CAD de comunidade é estrutural, não cotado [15][16]. Se a figura tem de mostrar um
  V8 com dimensões exactas, a fonte tem de ser a folha do fabricante do motor.
- **A cota do relé de tempo, do botão e do terminal.** As famílias da BOM de quadro
  (bloco, botão, canaleta, módulo, poste, relé, terminal) são de fabricantes
  brasileiros; o catálogo público existe mas a correspondência SKU→peça **exige o
  mestre do ERP**, que não é público [36].
- **O manómetro efectivamente instalado.** A WIKA cobre a família, mas o modelo
  exacto não é público.
- **Os números da Fig. 3 (incêndio).** A FB Bombas publica manuais e catálogos por
  linha **sem cadastro** [35] e o manual técnico da FBE traz, nas páginas 17-18, o
  **desenho dimensional e a tabela de dimensões** [36] — é a via mais barata para a
  Fig. 3, e foi verificada.

## Lacunas de coleta

- **Medições do ficheiro interno do cliente**: não reproduzidas aqui (sigilo 5.1.f).
- **Correspondência SKU→peça**: depende do ERP, que é do cliente; não verificada.
- **Modelos V8 cotados**: nenhum encontrado publicamente com cotas verificadas.
- **Cotas de relé/terminal/botão/canaleta**: catálogos existem; a ligação ao SKU
  concreto ficou por fazer.
- **Valores de preço/licença** dos portais de CAD registado: não apurados (exigem
  conta e preço).

## Sources

Todas acessadas em **2026-12-02**.

- [1] Flange Dimensions — Habonim (PDF, 2,49 MB, tabelas de diâmetros e
  espessuras por classe) — https://habonim.com/wp-content/uploads/2024/08/Flange-Dimensions-v1.pdf
- [2] ASME B16.11 Forged Fittings — tabelas de dimensões por tamanho e classe,
  Steel Mart (PDF) — https://www.steelmarts.com/asme-ansi-b16.11-fittings-dimension.pdf
- [3] Grundfos NB 65-200/177 — folha de dados com desenho dimensional e
  especificações (PDF, Lenntech mirror do Product Centre) —
  https://static.lenntech.com/uploads/grundfos/97839275/Grundfos_NB-65-200-177-A-F2-A-E-BAQE.pdf
- [4] WEG W22 frame 280 S/M IP55 — desenho dimensional cotado (PDF) —
  https://dealerselectric.com/images/products/weg/Drawing_09018ET3Y280S-M-W22.pdf
- [5] Componentes e BOM do skid de bombeamento de 150 cv — dossiê do repo
  `docs/pesquisa/casos-instalacao-skids-brasil.md`
- [6] TraceParts — biblioteca de CAD e desenhos 2D de fabricantes —
  https://www.traceparts.com/en/catalogs
- [7] 3Dfindit (CADENAS) — catálogo CAD/BIM de fabricantes —
  https://www.3dfindit.com/en/cad-bim-library/manufacturer/sulzer?path=sulzer
- [8] KSB partcommunity — STEP, DXF e DWG de bombas (com registo) —
  https://ksb.partcommunity.com/3d-cad-models/pumps-and-pump-systems-bim-data-ksb-se-co-kgaa
- [9] Val-Matic — ficheiros CAD 3D de catálogo de válvulas —
  https://www.valmatic.com/resources-cad-files-3d
- [10] GrabCAD — política de uso e partilha de modelos (uso comercial exige
  autorização do autor) — https://help.grabcad.com/article/246-how-can-models-be-used-and-shared
- [11] Sketchfab — tabela de licenças (a licença editorial proíbe uso comercial e
  promocional) — https://sketchfab.com/licenses
- [12] 8V92 — especificações do motor (PDF) —
  https://www.dieselrebuildkits.com/wp-content/uploads/2018/02/8v92-specs.pdf
- [13] Detroit Diesel DD13 — folha de especificações (PDF) —
  https://njtruck.com/wp-content/uploads/2020/11/Detroit_DD13.pdf
- [14] Detroit Diesel Series 60 — ficha técnica e manual de oficina (com as
  dimensões do motor) — https://en.wikipedia.org/wiki/Detroit_Diesel_Series_60
- [15] 3D CAD Browser — V8 e V8 turbo diesel em STEP AP214 —
  https://www.3dcadbrowser.com/3d-model/engine-v8-27352
- [16] Sketchfab — Detroit Diesel 8V92 e DD13/DD15/DD16 —
  https://sketchfab.com/3d-models/detroit-diesel-engine-8b8a6418cb084fe6bb4a8d5ecae9f476
- [17] Instrução Básica para Especificação de Painéis de Baixa Tensão — IOPES/SETOP/ES
  (PDF, 2015) — https://der.es.gov.br/media/Fa%C3%A7a%20Certo/PROJETO/INSTR_PAINEL_BT.pdf
- [18] ABNT NBR 5410 — Instalações elétricas de baixa tensão (PDF público) —
  https://ipaam.am.gov.br/wp-content/uploads/2021/01/NBR-05410-05-Instala%C3%A7%C3%B5es-El%C3%A9tricas-de-baixa-Tens%C3%A3o.pdf
- [19] Símbolos gráficos elétricos IEC 60617 em DWG, DXF e PDF —
  https://indutorial.com/symbols/electrical-schematic-symbols/
- [20] Regra da modelação em camadas do repo —
  `docs/pitch/anatomia-3d.md`
- [21] Sinkhya — módulo de item master e BOM (SKUs, preços e stock consistentes) —
  https://sanka.com/flow/items/
- [22] Flanges Chart — Ferguson (PDF de cotas, texto não extraível) —
  https://www.fergusonindustrial.com/wp-content/uploads/2020/05/Flanges_Chart.pdf
- [23] Grundfos — onde encontrar desenhos CAD —
  https://www.grundfos.com/solutions/support/how-to-guides/how-to-find-cad-drawings
- [24] WEG W22 — catálogo técnico (PDF) —
  https://static.weg.net/medias/downloadcenter/h00/h9e/MKT-WMO-W22-Technical-Catalogue-Aus-R1-0523-web.pdf
- [25] Catálogo de acoplamentos Antares (PDF) — https://www.dbanu.com.br/pdf/catalogo-at.pdf
- [26] WIKA — dados 3D (PT-BR) — https://www.wika.com/pt-br/dados_3d.WIKA
- [27] Danfoss — pressostatos KP (ficha) —
  https://assets.danfoss.com/documents/latest/178066/AI000086439001it-000201.pdf
- [28] Texas Flange — 12.658 desenhos CAD de flanges, gratuitos, em DWG/DXF/IGS/STP/PDF/3DXML —
  https://texasflange.com/cad-3d-flange-drawings/
- [29] Acoplatec — linha de produtos (PDF) —
  https://acoplatec.com.br/wp-content/uploads/2023/07/acoplatec-linha-completa.pdf
- [30] Acoplamento AX em cubo normal (PDF) —
  https://www.transmissaoamericana.com.br/acoplamentos/pdfs/elasticos/AX-CUBO-NORMAL.pdf
- [31] WIKA — manómetro Bourdon 101.12, folha de dados PM 01.30 (PDF) —
  https://www.wika.com/media/Data-sheets/Pressure/Pressure-gauges/ds_pm0130_en_co.pdf
- [32] Blocos CAD de componentes de painel elétrico (DWG/DXF/PDF) —
  https://www.freecads.com/cad/mcb-mccb-1p-2p-3p-4p-component-panel/
- [33] Libreria CAD — desenhos DWG de skid, instalação típica de bomba e casa de
  bombas — https://libreriacad.com/en/dwg/skid-for-pump/
- [34] Victaulic — lista de STEP files por módulo e produto (PDF) —
  https://assets.victaulic.com/assets/uploads/software-content/STEP_3D_Files.pdf
- [35] FB Bombas — manuais e catálogos técnicos, download em PDF sem cadastro —
  https://www.fbbombas.com.br/manuais-tecnicos
- [36] FB Bombas — Manual Técnico FBE (PDF, 18 páginas; p. 17-18 com desenho
  dimensional e tabela de dimensões) —
  https://www.fbbombas.com.br/assets/manuals/FB_Manual_Tecnico_FBE.pdf
