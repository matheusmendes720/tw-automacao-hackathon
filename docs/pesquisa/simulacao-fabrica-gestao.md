# Dossiê — Da maqueta 3D à simulação de gestão de fábrica

**Data de coleta:** 2026-12-03 · **Método:** quatro frentes de pesquisa em paralelo, cada uma com
fontes primárias verificadas por leitura directa (specs de normas, documentação oficial de
fornecedor, artigos com DOI) — 63, 43, 45 e 37 fontes, respectivamente. Afirmações que não são da
fonte vão marcadas `[inferência]`; o que é do documento original vai `[observado]`.
Números sem fonte primária trazem a premissa escrita.

**Âmbito:** o que existe hoje para simular uma fábrica até ao nível dos sistemas de gestão, como
se modela o caos para tornar o contraste *antes/depois* demonstrável, e o que separa um gêmeo
digital de uma maqueta bonita. Não é um plano de arquitectura do nosso produto: é o dossiê que
serve de base ao plano.
**Como se lêem as fontes:** as fontes estão numeradas [S1]–[S191] e listadas em `## Sources`, agrupadas por tema: S1–S63 (simulação e layout), S64–S106 (standards e camada de gestão), S107–S154 (gêmeos digitais e pipeline 3D), S155–S191 (caos e análise estatística). As citações inline apontam para essa numeração; onde a leitura integral falhou, a entrada diz isso.

---

## TL;DR — decisão em minutos

1. **O caminho de código próprio é o correcto e é mais barato do que parece.** Uma fábrica de
   assemblies sob encomenda é um problema de *Discrete Event Simulation* (DES) com layout: eventos,
   recursos, filas, buffers finitos, rotas por ordem de fabrication. Ferramentas comerciais
   existem e são boas (FlexSim, AnyLogic, Simio, Plant Simulation X, Arena), mas cada uma resolve
   uma parte do problema e deixa a integração com o nosso gêmeo 3D para o integrador
   `[observado]`. A resposta honesta: **motor DES próprio, com vocabulário e standards de
   gestão emprestados**, não software proprietário nem cloud.
2. **Os standards não são burocracia: são o dicionário.** ISA-95 dá os níveis L0–L4, ISA-88 o
   procedimento repetitivo, ISO 22400-2 os KPIs de gestão da produção, RAMI 4.0 / AAS a estrutura
   do activo, OPC UA o vocabulário da máquina, ASAM MDF o contentor de medições
   `[observado]`. O que **não** há: um standard de "simulação de fábrica" que nos dite o
   modelo — o standard de dados de simulação é o **SISO-STD-008-2010 (CMSD)** e o de federação de
   modelos é o **IEEE 1516-2025 (HLA)** `[observado]`.
3. **"Modelar o caos primeiro" é meio sustentada, não sustentada.** O caos, por si só, **aumenta a
   variância** e torna o contraste *mais* contestável, não menos `[inferência]`. O que
   sustenta a hipótese do dono é o **desenho 2×2 pareado** — {layout antigo, layout novo} ×
   {sem caos, com caos} — com **common random numbers**, semente fixa e análise da **diferença
   pareada** D_j = X1j − X2j `[observado]`. Com isso a frase vendável passa de "o layout novo
   é melhor" para "o layout novo é **mais robusto** sob perturbação, e isso é demonstrável com n
   replicações pareadas".
4. **O que separa o nosso 3D de um gêmeo digital é a camada de dados.** Um visualizador 3D com
   KPIs fixos no código é, formalmente, um *digital model*; *digital shadow* recebe dados num
   sentido; *digital twin* tem ligação bidireccional e histórico (Kritzinger et al., IFAC 2018)
   `[observado]`. Em código: **IDs estáveis**, **camada de dados separada da geometria**,
   **auditoria de fidelidade** contra o scan real.
5. **Ordem de implementação (o plano nasce daqui):** (F0) camada de dados + escala + IDs;
   (F1) motor DES com turnos, disponibilidade, filas, buffers finitos e rotas por OF;
   (F2) caos com CRN e o desenho 2×2; (F3) KPIs ISO 22400-2 e a camada de layout SLP/VDI 2385;
   (F4) standards de interop (OPC UA, AAS, MDF) **só quando houver dados reais**; (F5) fidelidade
   C2C contra o galpão real.
6. **O que fica de fora, com trigger explícito:** Omniverse/Isaac/Unreal/Unity como motor,
   3D Tiles/Cesium/CityGML, PLM enterprise, pipeline CAD→USD e scan — cada um com o gatilho que o
   traz de volta `[inferência]`.


## 1. O que existe hoje: ferramentas e métodos de simulação de fábrica

### 1.1 As ferramentas de DES e layout, e o que cada uma resolve

| Ferramenta | Modelo | O que resolve bem | O que deixa por fazer (para nós) | Licença / preço |
|---|---|---|---|---|
| **FlexSim** (Autodesk) | DES + layout 3D | Simulação de layout com Trace em tempo real; robôs e AGV; Trace é o gêmeo operacional [S1][S3] | Integração com o nosso gêmeo e com a nossa camada de dados é trabalho de integrador | `[observado]` versão executável da Autodesk; preço de lista não confirmado em fonte primária |
| **AnyLogic** | DES + Agent Based + PML | PML com *seize/release* de recursos; **PRNG controlável por stream**, requisito documentado para reproduzir runs; integração SAP/ERP [S5][S6][S52] | É código proprietário em Java; a nossa cena é three.js em ficheiro único | `[observado]` editions Cloud e PLE; **preço oficial não confirmado** — as fontes secundárias (mirror em Scribd, SoftwareSuggest) **não** foram usadas como facto |
| **Simio** | DES por *Process Objects* | Buffers, Servers, Combiner, Inspector — muito próximo do que queremos [S8][S10] | Paga-se por *tokens*; sem camada 3D aberta | `[observado]` trial de 30 dias; preço sob consulta |
| **Plant Simulation X** (Siemens/Tecnomatix) | DES + 3D + PLC | Alimentar o modelo com dados reais do chão; interfaces ActiveX, CAD, Oracle SQL, ODBC, XML, Socket, **OPC**; *virtual commissioning* com PLCSIM Advanced / OPC UA [S12][S13] | É a ferramenta mais perto do "nível de gestão", e é enterprise | `[observado]` ficheiros `.spp`; preços de lista não confirmados |
| **Arena** (Rockwell) | DES | Distribuição de processos fiáveis e não fiáveis; outputs estatísticos [S17][S18] | 3D e layout são adicionais | `[observado]` |
| **SimScale** (CAE) | DES na cloud | Simulação na cloud [S19][S20] | Fora de âmbito: preço e licença não verificados em fonte primária | `[observado]` fora de âmbito |
| **jaam-sim** | DES em Java, **open** | **Apache 2.0**, sem custo de licença [S21][S22][S23]; eventos, filas, servidores, roteamento | Precisa de GUI para configurar; sem 3D | `[observado]` código aberto |

**Duas confirmações que não se sustentam:** "Emaintir/DYMAAS" e "AS-ME" **não aparecem em nenhuma fonte
primária** verificável — ficam reportados como *não confirmados*, e não como ferramentas existentes
`[observado]`. O mesmo se aplica a "Pyramid Integration Project", que não tem fonte primária
localizável, e a "Purdue ≠ ISA-95": o Purdue Reference Model segmenta **rede**, os níveis da ISA-95
são **funcionais** — confundir os dois é a armadilha nº 1 da literatura `[observado]`.

**A lição de método:** as ferramentas comerciais partilham o mesmo núcleo — *calendar* de eventos
determinístico, recursos com *seize/release*, filas com prioridade, buffers com capacidade finita,
roteamento por operação — e a mesma técnica estatística: réplicas, *warm-up* e métricas canónicas
`[observado]`. Esse núcleo é replicável em JavaScript com poucas centenas de linhas; o que
**não** é replicável é a calibração com o chão real.

### 1.2 Doze mecanismos que separam um toy model de um modelo de gestão

| # | Mecanismo | Como se implementa | Mede |
|---|---|---|---|
| 1 | **Calendário de turnos** | turnos × horas, folgas, feriados | capacidade por turno |
| 2 | **Rotas por OF** | cada tipo de peça tem a sua sequência de operações; recurso requerido por etapa | lead time, gargalo |
| 3 | **Recursos com seize/release** | *seize* exclusivo ou *release* com capacidade N | utilização, filas |
| 4 | **Filas com política declarada** | FIFO / prioridade de OF / EDD — **uma só, documentada, exposta como parâmetro** | espera, atraso |
| 5 | **Buffers finitos** | capacidade por zona; é o que decide a congestão | *blocking*, WIP |
| 6 | **Indisponibilidade** | MTBF/MTTR por equipamento; A = MTBF/(MTBF+MTTR) | disponibilidade, OEE |
| 7 | **Absenteísmo** | Bernoulli por posto e turno | capacidade efectiva |
| 8 | **Reprovação e retrabalho** | p de reprovação por etapa; o ciclo de retrabalho realimenta o WIP | quality ratio |
| 9 | **Chegada de pedidos** | Poisson/NHPP com sazonalidade e mix | WIP, makespan |
| 10 | **Transporte interno** | frota com capacidade; filas de transporte | WIP em trânsito |
| 11 | **Warm-up e réplicas** | replicação-deleição (Welch) ou *batch means* | validade das médias |
| 12 | **KPIs e instrumentação** | série temporal por KPI; *collectors*, não *logs* | throughput, lead time, WIP |

**Verificação do próprio simulador — a bateria mínima** (o que separa "demonstração" de
"ferramenta"): conservação (OFs criadas = expedidas + em processo), fluxo (uma célula sem bloqueio não
produz acima da capacidade nominal × tempo), não-negatividade (WIP, filas e tempos nunca negativos),
determinismo (mesma semente ⇒ mesmo output bit a bit), calendário (recursos fora de turno não
produzem), monotonia do tempo simulado, e validade de face por quem conhece a fábrica real
`[observado]`. A separação verificação/validação é a norma (Sargent; ASME V&V 40) [S28][S29][S30]
`[observado]`.

### 1.3 Layout industrial: SLP e VDI 2385

O layout do galpão não se desenha, **deriva-se**: *activity relationship chart* (REL) e *from-to
chart* de fluxos (frequência × quantidade × distância), com o método SLP de Muther (PQRST) para o
diagrama de layout; e as regras VDI (VDI 2385 para planeamento de manuseio de materiais em plantas
industriais; VDI Handbuch Technische Logistik, Vol. 7 *Design* e Vol. 8 *Organisation/Control*) [S60][S61]
`[observado]`. Para um galpão com 2 pisos, isto define **distâncias de carga/descarga,
corredores e capacidade de armazenamento** — que é exactamente o input das filas e dos buffers do
DES `[inferência]`. A parte difícil é o dado, não o método.

### 1.4 Fábrica virtual: o que a literatura define e o que ainda não é produto

- Uma virtual factory representa as features e operações da fábrica real, avalia performance a
  **múltiplas resoluções** e permite *drill down* do nível fábrica ao nível célula/equipamento
  (Jain, Lechevalier, Woo, Shin — NIST/GWU, WSC 2015) [S36] `[observado]`.
- Arquitectura **híbrida** SDS (supply chain) + DES (fábrica), com execução de detalhe sob demanda
  `[observado]`.
- **Framework de decisão multi-nível**: uma VF que integra ferramentas de engenharia, simulação e
  optimização comunica os dados de performance a **diferentes níveis de controlo** — produção,
  planeamento, gestão — com verificação e validação explícitas dos modelos constituintes (Kibira &
  Shao, NIST/Morgan State) [S37] `[observado]`.
- VF = integração de dados ao longo da *value chain* + digital twin (Yildiz, Aalborg 2022; Yildiz,
  Bilberg, Møller, *Procedia CIRP*) [S46][S47] `[observado]`.
- **O standard de dados de simulação existe e é da SISO**: **SISO-STD-008-2010**, *Core Manufacturing
  Simulation Data (CMSD) — UML Model*, com a *CMSD Specification* no *Manufacturing Interoperability
  Program* (NISTIR 7533) [S39][S40] `[observado]`. O **IEEE 1516-2025** (HLA) continua a ser o standard de [S43]
  federação de modelos `[observado]`.
- **Acoplamento DES↔ERP é um problema de investigação com custos explícitos**: a prática comum de
  "offline simulation" (modelar só um subconjunto abstracto do ERP) **limita a transferibilidade dos
  resultados** (Koors & Page, Universidade de Hamburgo) [S49] `[observado]`.
- **Lacuna honesta:** o "virtual factory" continua a ser mais um **programa de investigação** do que
  um produto padronizado — a própria dissertação de Yildiz aponta "gaps significativos no domínio
  de conhecimento" e "desafios empíricos" `[observado]`.


## 2. A camada de gestão: standards, níveis e o mínimo de um piloto

Este dossiê aplica ao caso da simulação o vocabulário que o dossiê de interoperabilidade do repositório (`docs/pesquisa/arquitetura-interoperabilidade.md`) já fixou: OPC UA na borda, ISA-95 na gestão e histórico de eventos. O que se acrescentou é a camada de cima — a da simulação em si.

### 2.1 A pilha em cinco níveis

A ISA-95 (IEC 62264) define cinco níveis **funcionais**: L0 processos físicos; L1 *sensing* e
manipulação; L2 monitorização e supervisão (PLC, DCS); L3 gestão das operações de fabrico (MES,
SCADA); L4 planeamento e logística de negócio (ERP) [S64][S65][S68] `[observado]`. O **Purdue Reference
Model** segmenta **rede**, não níveis — confundir os dois é a armadilha mais repetida da literatura
`[observado]`.

| Camada | Onde nasce | O que exige (conteúdo mínimo) | Custo relativo `[inferência]` |
|---|---|---|---|
| **N5 — Negócio (L4)** | ERP + IBP | ordens de venda, disponibilidade, inventário, custo; **é de onde nasce a ordem de produção** | Alto: é o registo da verdade do negócio; a integração é o gargalo, não o software |
| **N4 — Planejamento (L4→L3)** | APS / *finite-capacity scheduling* (Opcenter APS, Aspen Plant Scheduler) [S97][S102][S103] | roteiros, recursos, calendários, restrições | Alto e **inútil antes** de N3 existir: agenda finita sobre roteiros inventados é *garbage-in/garbage-out* |
| **N3 — MOM / MES (L3)** | ISA-95 L3, ISO 22400-2, POD [S74][S91] | ordens de produção, SFC/unidades, BOP/router, materiais, pessoal, disciplina de registo, OEE, qualidade, *genealogy* | Médio: o maior ganho com o menor número de integrações; é aqui que uma demo vira piloto |
| **N2 — Controlo do chão (L2–L3)** | *Shop floor control* (Opcenter Execution, AVEVA MES, DELMIA, FactoryTalk) [S95][S96][S99][S100][S101] | terminal de ordens no chão, listas de materiais, confirmação de execução, *reason codes*, *andon* | **Baixo** se limitado a ordens + colecta + andon; explode se tentar ser ERP+APS+WMS |
| **N1 — Execução física e logística interna (L0–L2)** | PLC/SCADA, WMS, RFID/QR, OPC UA DI/IO-Link [S85][S92][S93][S94] | colecta de tempo e contagem, identidade de material e WIP, rastreabilidade | Baixo por item, mas o número de dispositivos explode; WMS completo é *overhead* de piloto |

### 2.2 O catálogo de standards, e o que cada um resolve

| Standard | O que dá | Quando entra no nosso âmbito |
|---|---|---|
| **ISA-95 / IEC 62264** | níveis L0–L4, modelo de objectos da ordem de produção (material + activo físico + procedimento), *unit of control* | **já**: o vocabulário das ordens, SFC e routers |
| **ISA-88 (61512)** [S69][S72] | modelos de procedimento, receitas, transferência de unidades | só se houver **procedimento repetitivo**; senão, o router do MES |
| **ISA-18.2** [S73] | ciclo de vida do alarme, racionalização, *alarm philosophy* | só quando houver alarmes reais de planta |
| **ISO 22400-2** | KPIs de MOM [S74]: OEE = Disponibilidade × Performance × Qualidade, *quality ratio*, OEE por modelo de perdas | **já**: é o vocabulário dos KPIs que o simulador vai publicar |
| **ISO 23247 (1 a 6)** | framework de gêmeo digital [S75][S123][S127][S128]; **-5 (2026) o *digital thread***, **-6 (2026) a composição de gêmeos** [S127][S128]; a -1 "não prescreve formatos de dados nem protocolos" | **já**, como enquadramento; o formato 3D é escolha de implementação |
| **RAMI 4.0 / IEC 63278-1:2023** [S71] | estrutura padronizada do activo: cada activo expõe um AAS | quando houver catálogo de activos |
| **IDTA AAS** (Part 1 metamodelo [S76][S77][S79], Part 2 APIs, Part 3a/b dados) + Digital Twin Registry | identificador global do activo, nome curto, dicionário de conceitos, identificadores semânticos; gamas 01000–01999 (metamodels) e 02000–09999 (submodel templates) | idem |
| **OPC UA / IEC 62541-1:2025** + Part 14 PubSub [S70][S80][S81][S82] | *address space*, information models, PubSub, segurança, TSN; companion specs DI, Machinery, Machine Tools, CNC, Robotics, IO-Link | **quando houver uma máquina real** com servidor OPC UA |
| **OPC-30270** [S81] | mapeamento AAS → OPC UA | ponte entre as duas camadas |
| **ASAM MDF 4.3.0** [S85] | contentor binário de dados gravados/calculados; de facto standard em *measurement-and-calibration* systems | contentor de resultados de simulação |
| **ASAM OSI / XIL-MA / OpenX** [S86][S87][S88] | interface padrão sensor↔função↔simulador; *Generic Simulator Interface for Simulation Model Access*; OpenSCENARIO, OpenXOntology, OpenMATERIAL 3D | bancada de simulação e cenários legíveis por máquina |
| **B2MML (MESA)** [S90] | implementação XML/XSD dos modelos ISA-95 | interoperabilidade ERP↔MES em projectos ISA-95 |
| **MTConnect** | linguagem comum [S106] de dados de máquina (agent → HTTP/XML), sem royalties | leitura de CNC/robôs/sensores |
| **SISO-STD-008-2010 (CMSD)** [S39] | modelo UML dos dados de simulação de fabrico | modelo de dados do nosso simulador |
| **IEEE 1516-2025 / 1516.1-2025** [S43] | HLA: framework e regras, e especificação de interface de federados | federação de modelos entre equipas |

### 2.3 O mínimo de um piloto, com o critério de "é suficiente"

| # | Item | Critério "é suficiente" |
|---|---|---|
| 1 | **Ordem de produção com BOM + router** (não "batch", mas *job order*) | toda a ordem tem ID, BOM e sequência de operações; **sem isso nada abaixo funciona** |
| 2 | **Terminal de ordens no chão (POD)** | o operador consegue **registar sem papel** [S91]: iniciar, concluir, reportar quantidade, registar não conformidade |
| 3 | **Identidade e rastreabilidade de material (QR/RFID) + *kitting* do skid** | é possível responder "o que foi consumido na ordem X" sem folha de cálculo; WMS completo só entra depois |
| 4 | **Colecta de dados de produção + *reason codes*** | as paragens fecham 100%; sem *reason codes* não há OEE real |
| 5 | **OEE real (ISO 22400-2)** | medido **por ordem/operação**, não por hora-máquina; e sem meta universal — não há um score OEE ideal a usar como *benchmark* para toda a empresa [S74][S105] |
| 6 | **Andon** | sinal visível + escalonamento com dono e tempo [S104]; *andon* de processo (ISA-18.2) só entra com alarmes reais |
| 7 | ***Genealogy* / não conformidade** | SFC → componentes → skid final, rastreável |
| 8 | **APS / *finite capacity*** | só depois de 1–7 com 1–2 meses de dados |
| 9 | **ERP + *twin*/AAS** | registos e catálogo de activos; por último |

**A ordem invertida é o erro clássico**: comprar APS antes do POD gera um cronograma bonito sobre
roteiros inventados `[inferência]`. Para nós a lição é mais directa: **o simulador não
substitui o POD**; o simulador mostra o que o POD mediria, e sem POD não há dados para calibrar.

### 2.4 O contrato mínimo entre o simulador e a camada de gestão

**O simulador expõe** (o MES/APS consome): estado de ordem e SFC, quantidade e % de conclusão
(ISA-95 Part 2); identidade e estado dos activos [S66][S80] do galpão — zonas, postos, ferramentas, dispositivos
(OPC UA Machinery / Machine Tools / Robotics; submodels AAS); identidade global, *nameplate* e dados
técnicos (IEC 63278-1, Digital Nameplate 02006); eventos e medições de simulação — tempo de ciclo,
tempos por etapa, taxa de falha (ASAM MDF, persistido em ASAM ODS) [S85]; cenário e parâmetros de
execução (OpenSCENARIO + OpenXOntology); dados de teste (ATX / MCD-3 MC).

**O simulador consome**: ordens de produção, BOM/router e prioridades (ISA-95 Part 2 / B2MML);
parâmetros de recurso — turnos, calendários, capacidades (ISA-88 só se houver procedimento
repetitivo); restrições físicas do modelo 3D — dimensões, pesos, capacidade de piso — que hoje são
propriedade do simulador e precisam de virar *constraint* legível pelo planeador
`[inferência]`.


## 3. Gêmeos digitais e o pipeline 3D

### 3.1 A taxonomia que separa um visualizador de um gêmeo

Kritzinger et al. (IFAC 2018) distinguem **Digital Model** (só dados manuais), **Digital Shadow** [S152]
(dados automáticos num sentido) e **Digital Twin** (ligação bidireccional) pelo nível de integração [S152]
de dados `[observado]`. Tao et al. (IEEE TII 2019) estendem o modelo de Grieves (2003) para
cinco dimensões: *physical part*, *virtual part*, *connection*, *data*, *service* [S153] `[observado]`.

**Consequência para nós:** um visualizador 3D com KPIs fixos no código é, formalmente, um *digital
model* `[observado]`. Para subir um degrau bastam duas coisas: **IDs estáveis** (binding por
identificador, não por índice de array) e **camada de dados separada da geometria**, versionada.

### 3.2 Formatos e standards: o que existe

| Formato / standard | O que é | Maturity | Serve-nos? |
|---|---|---|---|
| **USD / OpenUSD** | descrição de cena [S107][S108][S117] em *prims* + *attributes*, composta por *layers*; o binário abre mais rápido e usa menos memória que o ASCII | Alta como formato de composição/intercâmbio industrial; **não** tem função de ficheiro único monolítico | **não agora** (ver §6) |
| **USDZ** | pacote USD comprimido [S118] com *asset paths* ancorados | Establecida no ecossistema Apple | não |
| **glTF 2.0 / GLB** | [S114][S115] formato de runtime de entrega 3D, API-neutral; **padrão de facto web** (ISO/IEC 12113:2022) | Padrão de facto | **sim**, se um dia importarmos geometria de fora |
| **Draco / meshopt / KTX2** | extensões de compressão de geometria e textura sobre glTF | Alta, mas exigem *decoder* wasm separado — incompatível com "ficheiro único, sem rede" | não |
| **IFC 4.3** | [S116][S145] schema BIM aberto (ISO 16739); *IfcProcess* = actividade ordenada no tempo com relações de sequência | Establecida para edifícios/infraestrutura; **não** é formato de runtime 3D nem de processo produtivo | não |
| **3D Tiles 1.1** | [S119] Community Standard OGC; hierarquia espacial; tile primário em glTF | Establecida para geoespacial massivo; *overkill* para um galpão | não |
| **CityGML 3.0** | [S120] modelo conceptual OGC de cidade | Fora do domínio industrial | não |
| **STEP AP242** | [S121][S122] application protocol para *managed model-based 3D engineering*: B-rep + assemblies + tessellation + PMI | Alta para CAD; **pesada** para web | não |
| **IGES** | legado: curvas e superfícies, sem estrutura de produto | Legada — aceitar só na entrada | não |
| **FBX** | formato Autodesk de cena [S146] | **Em descontinuação de roadmap** (o Metaverse Standards Forum reporta o "FBX Migration Project" e o fim da equipa FBX pela Autodesk) | não |
| **MDL** | linguagem de materiais da NVIDIA (OpenPBR) | Establecida no Omniverse | não |
| **Nucleus** | *asset server* (não formato): layers USD, versões, ACLs | Establecida; Omniverse passou a ser gratuito para dev e produção em **mai/2026** | não |
| **DTDL (Azure Digital Twins)** | [S130][S131] linguagem de modelo de *twins* (grafos, componentes, relações, telemetria) | 3D só via "3D Scenes Studio" (*preview*) | não |
| **Cesium ion** | hospedagem de *tilesets* e *reality modeling* | Geoespacial massivo | não |

### 3.3 O pipeline 3D em seis etapas

1. **Captura econsolidaçãoelização do real** — datum geodésico ou de projecto único, levantamento topográfico
   (colunas, paredes, portas, docas), scan ou fotogrametria para envelopes existentes, e inventário
   OEM (footprint, altura de trabalho, envelope temporário, raio de giro, massa). *Erro típico:
   confiar no CAD de projecto como "as-built" — o CAD de projecto diverge do real e, sem datum comum,
   o desvio entre modelo e scan é indistinguível de erro de posicionamento.*
2. **Conversão CAD → formato de trabalho + saneamento** — o Omniverse CAD Converter cobre [S123]
   STEP/IGES/JT/DWG/CATIA/NX/Creo/Parasolid/SolidWorks/Revit/IFC/GLTF/FBX/3MF; depois *mesh cleanup*
   e eliminação de erros do *WeldChecker*. *Erro típico: um mesh monolítico de 1,5 GB com 40 M de
   triângulos e 200 materiais idênticos.* **Para nós esta etapa não existe**: a geometria nasce em
   código — é uma vantagem, porque elimina o erro de conversão.
3. **Estruturação, composição e semântica** — hierarquia estável de *prims*; *references*/*payloads*
   para separar contrato de conteúdo; *instancing* ao nível do corpo rígido; e **semântica**:
   rótulos (classe, função, tipo de material), propriedades físicas e metadados comportamentais —
   exactamente o que o **SimReady** padroniza [S147]. *Erro típico: deixar a semântica para o fim.*
4. **LOD, optimização e empacotamento** — cadeia de LOD por distância com *hysteresis*,
   *frustum culling*, *instancing* para repetição, compressão de textura, secção da geometria por
   material. *Erro típico (o mais caro): um mesh único e gigante — o bounding box interseta o de
   todos os outros prims e o culling deixa de funcionar [S112].*
5. **Binding a dados vivos + versionamento** — atributos ligados a fontes externas por **ID
   estável**; *layers* como unidade de versionamento; permissões e *audit trail*; KPIs calculados a
   partir da camada de dados, recalculáveis e comparáveis *antes/depois*. *Erro típico: estado da
   aplicação em memória, perdido no reload, e sem forma de responder "qual era o layout em 12/03 e
   porquê".*
6. **Calibração contra o real e validação** — registo C2C (modelo vs *point cloud*) com *heatmap* de
   desvios, P50/P95 e *outliers*; tolerância declarada por grandeza; proveniência do scan.
   *Erro típico: aceitar o modelo porque "parece certo".*

### 3.4 Orçamento de desempenho em browser — factos e derivadas

| Facto | Valor |
|---|---|
| *Refresh rate* típico | 60 Hz ⇒ **16,66 ms por frame** |
| Sobrecarga do browser | todo o trabalho deve caber em **10 ms** por frame | [S154]
| MDN (scripts + styles + layout + paint) | **16,7 ms** a 60 fps | [S154]
| Métricas three.js publicadas | contagem de *draw calls* e de triângulos por frame, geometrias e texturas em memória, *LOD.addLevel(object, distance, hysteresis)* |
| Omniverse VFI | *instancing* é requisito central; caso de empacotamento preservando *instancing*: **~15 GB → ~6,6 GB** [S110] e número de *layers* de milhares para algarismos |
| OpenUSD | métricas publicadas: tempo de abrir o *stage*, de percorrer prims, de renderizar a primeira imagem, de encerrar o Hydra | [S117]

**Budget derivado** (com premissa escrita; nenhum fornecedor publica budget de browser, portanto isto
é `[inferência]` e tem de ser medido com as métricas do *renderer*):

- *Premissa de cena:* área do galpão × número de activos (bancadas, skids, racks, tambores, pilares,
  condutas, sinalética); ~60% do equipamento com detalhe geométrico (LOD0), o resto simplificável.
- *Premissa geométrica:* LOD0 = 20 000–60 000 tri/activo; LOD1 = 2 000–8 000; LOD2 = 100–300.
- **Cena completa, tudo em LOD0:** ~4,8 M tri ⇒ **instancing + LOD não são optimização, são
  requisito**.
- **Vista de trabalho (mistura LOD0+LOD1):** ~1,2–2,0 M tri ⇒ alvo de trabalho.
- **Vista de layout (tudo em proxy/silhueta):** ~150 k–300 k tri ⇒ alvo do modo "comparar
  antes/depois".
- **Teto de segurança:** nunca passar de **~3 M tri/frame**; acima disso o gargalo é CPU
  (*bounding-box update*) ou *fill-rate*, não a GPU.
- **Draw calls:** alvo **≤ 200–250** por frame na vista de layout, **≤ 400** na vista imersiva.
- **Texturas:** 2 048² RGBA8 = 16,8 MB, com mipmaps ≈ 22,4 MB; 4 096² ≈ 89,4 MB; budget total
  **≤ 256 MB** de VRAM.
- **Geometria em RAM:** 1 M tri a ~32 B/vértice ≈ 32 MB + *index buffer*; planear **≤ 150 MB**.

**Métricas a publicar no HUD:** fps, *frame time*, contagem de *draw calls*, contagem de triângulos,
geometrias e texturas em memória, tempo de carga, tamanho do *bundle*, contagem de activos por
nível de LOD. A lógica é a mesma que o OpenUSD usa para assets: tempo de abrir, percorrer, renderizar
a primeira imagem `[observado]`.

### 3.5 Fidelidade mínima para decidir layout

**Princípio:** a fidelidade não é uma escala global; é **por grandeza**, e cada grandeza tem uma
tolerância menor que o limiar da decisão que ela sustenta `[inferência]`.

| # | Grandeza | Tolerância-alvo | Porquê |
|---|---|---|---|
| 1 | **Escala e unidades** | **exacto, erro 0** | omitir a escala faz o USD cair para *fallback* 0,01 (cm) [S113] — erro silencioso de 100× |
| 2 | **Footprint de equipamento** | **±0** da nominal do OEM | a desenho 2D é a única fonte autoritativa; o scan confirma, não define |
| 3 | **Altura de trabalho / pé-direito** | **±20 mm** | erro de 20 mm numa decisão de "cabe ou não cabe" é irrelevante se o *clearance* de projecto for ≥ 100 mm |
| 4 | **Altura livre / vigas e condutas** | **±20 mm** | o erro de capotamento de estrutura é o que estraga a decisão |
| 5 | **Corredores e vias** | **≥ folga do OEM do MHE** | a OSHA 1910.176 exige corredores desimpedidos e folga segura mas **não fixa larguras numéricas** [S139] — o número vem do *datasheet* do empilhador/AGV e da regulamentação local |
| 6 | **Raio de giro AGV / robô** | raio OEM (esquerda e direita) + margem | deve ser **campo de dados**, não geometria "chumbada" na arte |
| 7 | **Envelope de volume temporário** | **±50 mm** | envelope é volume de trabalho, não interface física |
| 8 | **Elementos estruturais** | **±30 mm** contra *survey* | erro acumulado de datum |
| 9 | **Portas, docas, eixos, exaustão** | **±10 mm** | interfaces duro: o erro aqui invalida a decisão |
| 10 | **Piso / nivelamento** | **±10 mm** por troço | afecta AGV e empilhadeira: inclinação vs. capacidade |

**Como se valida:** registo C2C alinhado ao *datum* do *survey*; métrica de aceitação = percentagem de
pontos dentro de ±1 mm e desvio médio por junta (LiDAR entrega **>85 % dos pontos dentro de ±1 mm**
da geometria BIM, com desvios médios de junta de **1,8–3,2 mm** [S138]; a fotogrametria degrada para
**2,5–6,7 mm**, com picos locais até **+5 mm**) `[observado]`. Regra de aceitação do layout
`[inferência]`: P95 ≤ 2× o desvio médio da captura **e** nenhum ponto > 5 mm **e** zero violação
nas grandezas #1–#6.


## 4. Modelar o caos: o que sustenta a hipótese e o que não sustenta

### 4.1 O veredito

A hipótese do dono — *"se pudermos modelar o caos primeiro talvez fique mais fácil de demonstrar o
contraste de antes/depois"* — é **meio sustentada** `[inferência]`:

1. **O caos, por si só, não torna o contraste mais fácil.** Aumenta a variância, propaga-se, e torna
   a comparação *mais* contestável, não menos: um layout que ganha 15% na média pode perder no p95,
   e é o p95 que um director de fábrica reconhece [S166][S167][S169] `[observado]`.
2. **O caos força o desenho do teste.** Para comparar "layout A vs layout B com caos" é obrigatório
   fixar sementes, livro de pedidos e cenário — ou seja, a hipótese só é implementável *depois* de
   modelar o caos `[observado]`. Por esta via, a hipótese é correcta por um caminho
   diferente do que foi proposto.
3. **O que torna o contraste demonstrável não é o caos: é o emparelhamento.** Com *common random
   numbers* (CRN), a análise é sobre a **diferença pareada** D_j = X1j − X2j [S178][S180], com intervalo de
   confiança do tipo *paired-t* [S178][S179]; a variância do estimador da diferença cai drasticamente (93,6% de
   redução num caso publicado em saúde [S180]) `[observado]`. Sem CRN, o número de réplicas cresce
   com σ_A² + σ_B² — e o caos multiplica σ.
4. **Conclusão operacional:** modelar o caos primeiro é sustentado **se e somente se** o desenho for
   2×2 pareado ({baseline, novo} × {sem caos, com caos}), com sementes comuns e métricas de
   distribuição (não médias). A frase vendável passa de "o layout novo é melhor" para "o layout novo
   é **mais robusto** sob perturbação, e isso é estatisticamente demonstrável com n replicações
   pareadas".
5. **Advertência crítica:** sem calibração das distribuições com dados do cliente ou com literatura
   declarada, o "caos" é ficção — e um contraste fictionalmente instável é pior do que um
   determinístico honesto `[inferência]`.

### 4.2 Os doze mecanismos de caos, e como se modelam

| Mecanismo | Distribuição / processo | Mede |
|---|---|---|
| Falha de máquina | tempo até falha ~ Exponencial(1/MTBF) ou Weibull; paragem ~ MTTR (lognormal ou Erlang); A = MTBF/(MTBF+MTTR) | disponibilidade, % de paragem, atraso |
| Insumo em falta | chegada de material como processo pontuado (Poisson/NHPP) com *lead time* lognormal; *stockout* como evento | % *starving*, WIP em transporte, lead time |
| Operador ausente | Bernoulli por posto e turno (p = taxa observada); perda de capacidade no turno | capacidade efectiva, *starved*, OEE performance |
| Qualidade reprovada + retrabalho | Bernoulli de reprovação por etapa (p); ciclo de retrabalho com reinspeção; realimenta o WIP | *quality ratio* = GQ/PQ, WIP em retrabalho |
| Atraso de fornecedor | *lead time* distorcido (lognormal com cauda) e não-estacionário; propagação distorcida | variância de *lead time*, *bullwhip* |
| Variabilidade de demanda | chegada de pedidos Poisson/NHPP com sazonalidade + *mix* markoviano | WIP, *makespan*, % de ordens atrasadas |
| Variabilidade de tempos de operação | distribuição empírica/triangular/lognormal por etapa; o ***skew*** importa na propagação | cycle time, propagação |
| *Setup* dependente do *mix* | tempo de *setup* correlacionado com o item anterior (*sequencing*) | *setup loss*, OEE performance |
| Congestionamento / bloqueio de corredor | **emergente**, não injectado: recurso de transporte com capacidade limitada | % *blocked* vs *starved* |
| Micro-parada / erro (*jidoka*/*andon*) | evento curto (detecção + resposta), código de paragem de obstrução | *minor stops*, tempo de recuperação |
| Capacidade reduzida | calendário de turnos + cenário de capacidade (semana de pico, *overtime*) | capacidade vs. procura, pior caso prático |
| Interrupção a montante | processo externo com disponibilidade; perda de insumo por janela | tempo de recuperação, área sob a curva |

**Duas expressões que não têm fonte rastreável** `[observado]`: **"variability roulette"**
não aparece como conceito nomeado de fabricação em literatura académica (3 buscas dedicadas sem
resultado); o mecanismo real e documentado tem outro nome — *variability amplification* /
*variability propagation*. E **"jam rate"** não é um KPI padronizado: o que existe é "jam" como
**downtime reason code** (MS-01, *Jam or blockage cleared by operator*, classificado como
*performance loss / minor stops*), e a dicotomia *starved vs blocked* para diagnóstico de gargalo [S181].
Se a expressão veio de uma fonte interna, vale recuperá-la; sem ela, usamos "jam" no sentido de
micro-parada por obstrução e medimo-lo como tal [S182].

### 4.3 O desenho do contraste, passo a passo

1. **Pré-registar** (antes de correr): conjunto de sementes S = {s1…sN}; conjunto de pedidos P (o
   mesmo livro nas quatro células); catálogo de caos (quais mecanismos, que distribuições, que
   agenda por semente); métricas primárias e secundárias; regra de exclusão de réplicas; hipótese.
2. **Fixar o cenário determinístico actual como réplica 0** — não como resultado: é o *design intent*
   e serve de âncora visual, não estatística.
3. **Calibrar** os parâmetros estocásticos com dado do cliente (tempos de percurso, taxa de
   reprovação, absenteísmo, MTBF/MTTR) ou, na falta dele, com literatura — sempre com premissa
   escrita (ex.: "tempo de percurso ~ lognormal(μ=45 s, σ=0,25); premissa: valor médio medido no
   galpão piloto; não validado").
4. **Definir o regime de caos por semente**, com *blast radius* limitado: no máximo um posto crítico
   fora por vez, MTTR plausível (2 h a um turno), nunca mais de 10% do horizonte [S155] `[observado]`.
5. **Correr as quatro células** com as **mesmas sementes**, o **mesmo livro de pedidos** e os
   **mesmos sorteios** por mecanismo — muda só o layout `[observado]`.
6. **Analisar a diferença pareada** D_j = X1j − X2j, com intervalo de confiança *paired-t*, e reportar
   também a "zona de indiferença [S179]" que separa significância estatística de significância prática
   `[observado]`.
7. **Reportar distribuição, não média**: P50, P90/P95, e o que a média esconde.

### 4.4 A técnica estatística que acompanha (não é opcional)

- **Dimensionar n com *pilot runs***: n0 ∈ [5,10] réplicas, meia-largura h0 = t(n0−1, 1−α/2)·s/√n0; se
  h0 > h, então n = ⌈n0·(h0/h)²⌉. *Premissa do exemplo publicado:* fila M/M/1 com λ=0,8 e μ=1, CI a
  95% com meia-largura = 3% da média; 10 réplicas piloto → média 5,047, CI [4,3287; 5,8200],
  h0 ≈ 0,7456, h ≈ 0,152 ⇒ **n ≈ 241 réplicas** [S171] `[observado]`.
- **Terminating vs. regime permanente:** um simulador com horizonte de projecto (ex.: 30 dias) é
  *terminating* — cada réplica dá uma observação independente e o CI é transversal às réplicas. Para
  estimar regime permanente, usar *batch means* [S172] `[observado]`.
- **Warm-up:** replicação-deleição (Welch) ou *batch means*; os factores que determinam o
  *warm-up* estão documentados na literatura `[observado]`.
- **Armadilhas estatísticas que já custaram tempo a terceiros:** médias escondem variância; semente
  não fixada torna o run irreproduzível; *warm-up* insuficiente distorce a média; escolher as
  sementes a posteriori é *cherry-picking* e invalida o teste `[inferência]`.


## 5. O veredito: subir o gêmeo 3D de demonstração a nível de gestão

Seis fases, cada uma com o seu portão. A ordem não é estética: cada fase só produz resultado
verificável se a anterior fechar o seu gate.

| Fase | O que entra | O que mede | Portão de aceitação | Depende de |
|---|---|---|---|---|
| **F0 — Fundação** | camada de dados separada da geometria; IDs estáveis por activo e por zona; escala explícita e validada | consistência da camada de dados; zero KPI lido da malha | nenhum KPI vem da geometria; escala com asserção em *runtime*; diff de layout é um diff de texto | — |
| **F1 — Motor DES** | calendário de turnos; recursos com *seize/release*; filas com política declarada; buffers finitos; rotas por OF; indisponibilidade MTBF/MTTR | throughput, lead time, WIP, utilização, gargalo | bateria de 7 verificações (§1.2) todas verdes; determinismo bit a bit com semente fixa | F0 |
| **F2 — Caos** | 12 mecanismos com distribuições declaradas; CRN por *stream*; desenho 2×2 pareado | P50/P90/P95 por métrica; diferença pareada com CI | os quatro quadrantes correm com as mesmas sementes; CI pareado publicado; nenhum *cherry-picking* | F1 |
| **F3 — Gestão** | KPIs ISO 22400-2 (OEE por ordem/operação, *quality ratio*); camada de layout SLP + VDI 2385 | OEE, *lead time* por OF, utilização por recurso | OEE medido por ordem e não por hora-máquina; corredores e buffers derivados da *from-to chart* | F1 |
| **F4 — Interoperabilidade** | OPC UA (companion specs), AAS por activo, ASAM MDF para resultados | cobertura de dados vivos; proveniência de cada medição | **gatilho:** existir 2+ fontes de dados reais com *timestamp*; antes disso é telemetria inventada | F3 |
| **F5 — Fidelidade** | registo C2C contra *scan* real; tolerância por grandeza; *audit trail* | P50/P95 de desvio; violações nas grandezas #1–#6 | P95 ≤ 2× o desvio médio da captura; nenhum ponto > 5 mm; zero violação nas grandezas de decisão | F0 |

### 5.1 As decisões que a fase F0 toma (e que custam mais se forem adiadas)

1. **Camada de dados separada da geometria.** A decisão de layout e os KPIs leem **só** a camada de
   dados. É o que separa "visualizador" de "gêmeo" [S152][S153] e o que permite *antes/depois* ser uma comparação
   de **layouts**, não de duas cenas `[observado]`.
2. **IDs estáveis** (por exemplo, um id de zona e um id de activo, não o índice do *array*): sem eles
   não há *binding*, nem histórico, nem *diff* de layout.
3. **Escala explícita e validada** — o erro de 100× por *fallback* de unidades é silencioso.
4. **LOD de três níveis com *hysteresis*** e *instancing* para a repetição, desde o primeiro dia; e
   instrumentação das métricas do *renderer* desde o primeiro dia.
5. **Versionamento do layout no repositório:** cada alteração de layout é um commit com a razão
   escrita, e cada KPI é uma função pura da camada de dados sobre um commit. O *antes/depois* passa
   a ser reproduzível a partir de dois commits `[inferência]`.
6. **Budget de performance com HUD** e portão: falhar o *build* se as *draw calls* ou os triângulos
   ultrapassarem o alvo da vista de layout (§3.4).

### 5.2 O que já está feito e o que falta

- **Já está:** o gêmeo 3D em ficheiro único, offline, com cena gerada em código; o fatiador de
  vídeos que corta os insert reais do pitch em amostras por grupo, com descarte de duplicados por
  assinatura e nomes que o importador do simulador lê (zona/estado) — o que dá **evidência real**
  por zona e por estado do layout, e é o ponto de partida dos calibros.
- **Falta:** a camada de dados (F0), o motor DES (F1), o desenho pareado (F2), os KPIs de gestão
  (F3) e a calibração contra o real (F5).

---

## 6. Armadilhas, e o que não vale a pena

### 6.1 Armadilhas que já custaram tempo a outros

1. **Chamar "gêmeo digital" a um visualizador.** Sem *binding* de dados e sem ligação bidireccional
   é *digital model*; com dados só num sentido é *digital shadow* `[observado]`.
2. **Escala implícita** — o erro de 100× a um clique de distância.
3. **Instancing de activo articulado** — as instâncias são **imutáveis** [S109]: opinião e animação não
   podem ser autoradas dentro de uma instância `[observado]`.
4. **Mesh monolítico gigante** — o *culling* morre e o *fps* despenca quando se olha para o lado
   oposto do galpão.
5. **Confiar no CAD de projecto como *as-built*** — sem *survey* e datum comum, o erro é
   indistinguível de erro do modelo e ninguém descobre.
6. **Inventar números de segurança no modelo** — a OSHA exige corredores desimpedidos e folga
   segura mas **não fixa larguras**; larguras, raios de giro e folgas vêm do OEM do equipamento e
   da regulamentação local. Um número "plausível" no gêmeo é um risco operacional `[observado]`.
7. **Aceitar *claims* de fornecedor sem *benchmark*** — os budgets de VRAM e triângulos são
   pré-requisitos, não garantias.
8. **As expressões sem fonte** ("variability roulette", "jam rate") — usar o nome real do mecanismo
   ou declarar a premissa.
9. **APS antes do POD**; **standards comprados antes dos dados**; **preços de segunda mão** — nenhum
   preço de implantação é inventado aqui.

### 6.2 O que não vale a pena (com o gatilho que o traz de volta)

| Não vale a pena agora | Gatilho que muda a decisão |
|---|---|
| Omniverse / Isaac Sim / Unreal / Unity como motor | binário pesado, GPU dedicada, contradiz "ficheiro único, sem rede" |
| 3D Tiles / Cesium ion / CityGML | resolvemos um problema de escala que não temos |
| PLM enterprise (Siemens, Dassault, Bentley, PTC) | custo e *lock-in* desproporcionais para o nosso âmbito |
| Pipeline CAD→USD | entrar o primeiro ficheiro STEP/IFC real do cliente |
| *Binding* a dados vivos / IoT | existirem 2+ fontes de dados reais com *timestamp* |
| Gêmeo em nuvem (Azure DT / AWS TwinMaker) | mais de um sítio, ou multi-tenant com permissões de rede |
| SimReady / UsdPhysics | necessidade de simulação de processo (AGV, robôs) |
| *Laser scan* / fotogrametria | o primeiro *survey* real do galpão |
| PBR realista, sombras suaves, *post-processing* | o orçamento de GPU voltar a ser o gargalo |

---

## 7. Lacunas de coleta

1. **Nenhum preço oficial confirmado** — de FlexSim, AnyLogic, Simio, Plant Simulation X, Arena,
   SimScale ou dos gêmeos comerciais. As fontes secundárias de preço (mirror em Scribd,
   SoftwareSuggest, G2, stackpicked) existem mas **não** foram usadas como facto; a coluna
   "licença/preço" das tabelas distingue o que é observável (edição livre, *token licensing*,
   *quote-based*) do que não é confirmado.
2. **"Emaintir/DYMAAS" e "AS-ME"** — sem fonte primária verificável; reportados como não
   confirmados, e não preenchidos.
3. **"Pyramid Integration Project"** — três buscas sem resultado primário; provável confusão com o
   Purdue Reference Model.
4. **"ASAM Chain"** — não existe no catálogo da ASAM.
5. **"Variability roulette"** e **"jam rate"** — sem fonte rastreável (ver §4.2).
6. **Tolerâncias de largura de corredor e raio de giro** — não são retiráveis das fontes: a OSHA
   1910.176 é qualitativa; os valores têm de vir dos *datasheets* OEM do MHE/AGV e da regulamentação
   local.
7. **Nenhum fornecedor publica budget de browser** — os números de §3.4 com premissa escrita são
   `[inferência]` e têm de ser substituídos por medição no hardware de destino.
8. **Cláusulas normativas** — as normas ISA e IEC são pagas; aqui citam-se as fichas oficiais e os
   resumos, não o texto normativo.
9. **Faltam dados do cliente** para calibrar qualquer distribuição de caos: é a lacuna que bloqueia
   a versão publicável do contraste. **A ficha que os produz está na §8** — mede a forma,
   nunca o valor.

## 8. A ficha de medição: três skids na mesma condição

[observado] A §4.3 pede a calibração dos parâmetros estocásticos com dado do cliente; a
lacuna 9 da §7 diz que esse dado não existe. **A ficha é o instrumento que o produz** — e
o que ela fixa é a *forma* do registo, não os valores: os números da operação da TW são
material classificado (5.1.f) e vivem fora deste repositório.

### 8.1 O que se cronometra

As **cinco etapas** do roteiro — as mesmas de `docs/datasets/tempos_padrao.csv`:

`preparacao` · `montagem_mecanica` · `montagem_hidraulica` · `montagem_eletrica` · `acabamento_testes`

[observado] O registo tem **a forma do dataset** (uma linha por modelo e etapa, com a
dispersão), para que o ficheiro medido substitua o sintético sem mexer no resto do
pipeline:

~~~
modelo,etapa,minutos_padrao,n_amostras,desvio_padrao,min,max
~~~

Em baixo, **uma linha por skid × etapa** (três linhas por etapa, mais a agregada):

~~~
skid-01,preparacao,214,1,,214,214
skid-02,preparacao,188,1,,188,188
skid-03,preparacao,241,1,,241,241
preparacao,preparacao,214,3,27,188,241
~~~

[observado] As três primeiras linhas são o registo bruto; a quarta é a agregada que
entra no dataset (a *média* substitui o `minutos_padrao` inventado, e `n_amostras`,
`desvio_padrao`, `min` e `max` passam a ser medidos). Os números acima são um exemplo
de forma, não uma medição: a operação real nunca entra aqui.

### 8.2 A condição

[observado] A medição só vale se as três montageiras forem comparáveis. O que tem de ser
igual — e é escolha do dono, não do ficheiro:

- o **mesmo modelo** de skid (o registo é por modelo: `modelo` acima);
- a **mesma equipa** e o mesmo número de pessoas por etapa;
- o **mesmo turno** (ou a mesma hora do dia: o turno da manhã e o da tarde não são a
  mesma condição);
- o **mesmo conjunto** de ferramentas e de meios de transporte interno.

E o que **não** tem de ser igual — porque é isso que se está a medir — fica registado como
**evento**, com a sua duração, e nunca escondido dentro da média:

- espera por material ou por ferramenta (o que é a lacuna do PAUTA);
- retrabalho e reparação;
- paragem de máquina ou de energia;
- ausência ou troca de pessoa a meio da etapa.

[inferência] A razão de medir os três e não um: um único skid não diz nada sobre a
dispersão. Com três, a diferença entre o mais rápido e o mais lento já é uma
observação — e é essa diferença que separa o **caos** (a variação que o layout novo tem
de absorver) do **ruído** (a diferença de dias, de turno ou de equipa).

### 8.3 O que sai

[observado] Por etapa, dos três registos brutos:

- **min**, **max** e **média** (os três valores de `minutos_padrao`, `min` e `max` do
  dataset);
- o **desvio-padrão** `s` e o **coeficiente de variação** `CV = s / média`;
- o **rendimento**: `min / max` — a razão entre o melhor caso e o pior;
- a **premissa escrita**, na forma que a §4.3 exige: *"tempo de `<etapa>` ~
N(μ=<média>, σ=<s>), n=3, medido em <data>; não validado"*.

[observado] É a premissa que a §4.3 pede, com o número no lugar da premissa de
literatura: sem ela, a §7 lacuna 9 continua aberta.

### 8.4 Os limites, ditos antes de medir

[observado] O que estas três medições **não** dão:

- **Não dimensionam uma réplica.** A §4.4 dimensiona com `n0 ∈ [5,10]` réplicas piloto;
  `n=3` fica abaixo disso. É a primeira estimativa da dispersão, não um piloto — e o
  `CV` de três amostras é frágil.
- **Não medem o caos todo.** Os mecanismos da §4.2 que dependem de outras observações
  (MTBF/MTTR, absenteísmo, taxa de reprovação) não saem de três skids: precisam de
  registo de avarias e de presenças, não de um relógio numa bancada.
- **Não medem a variação entre etapas.** Medem a dispersão *dentro* da etapa; o
  encadeamento (uma etapa a esperar pela outra) é um registo diferente, com timestamps.
- **Não provam nada sobre a capacidade da TW.** Um desvio-padrão medido em três skids
  descreve três skids.

[observado] E onde o registo vive: no repositório privado, junto do material da
operação; aqui fica a forma, a fórmula e o protocolo — que é o que o dono pode mostrar
à banca sem mostrar um número do cliente.

---

## Sources
*Acesso a todas as fontes em **2026-12-03**. Onde a leitura integral falhou, isso está assinalado na entrada. Standards pagos são citados pela ficha oficial gratuita.*

### Fontes de simulação, layout e fábrica virtual (S1–S63)

- **S1** — **Overview of 3D Object Flows — FlexSim Documentation (v27.0)** — FlexSim Software Products / Autodesk. URL: https://docs.flexsim.com/en/27.0/ConnectingFlows/Overview3DFlows/Overview3DFlows.html — tipos de objeto 3D: flow items, fixed resources, task executers. [obs]
- **S2** — **FlexSim Feature Limitations by License Type / Licensing — Autodesk FlexSim Knowledge Base** — Autodesk (fóruns). URL: https://forums.autodesk.com/t5/flexsim-knowledge-base/tkb-p/flexsim-tkb-en/label-name/accounts%20&%20licensing — Express (default sem licença), Enterprise, Educational, Runtime. [obs via excerto indexado]
- **S3** — **Autodesk FlexSim — product overview** — Autodesk. URL: https://www.autodesk.com/products/flexsim/overview — [obs]
- **S4** — **AnyLogic editions comparison (PLE / University Researcher / Professional)** — AnyLogic Help. URL: https://anylogic.help/anylogic/ui/editions.html — [obs] (limitação de tempo de modelação no PLE confirmada via excerto indexado da própria página; versão exacta do limite: ver §2 nota)
- **S5** — **Process Modeling Library — Reference Guides (Queue, ResourcePool, Seize, Release, Service, Source, Sink, Delay, Hold, Match, SelectOutput, Split, Combine, Assembler)** — AnyLogic Help. URL: https://anylogic.help/library-reference-guides/process-modeling-library/using-resources.html — [obs]
- **S6** — **Random Number Generator (seed / reprodutibilidade)** — AnyLogic Help. URL: https://anylogic.help/en/anylogic/stochastic/random-number-generator.html — [obs via excerto indexado: run não reproduzível sem semente fixa]
- **S7** — **Material Handling Library + Features/Simulation vs Emulation + Pricing** — The AnyLogic Company. URL: https://www.anylogic.com/features/libraries/material-handling-library/ ; https://www.anylogic.com/features/ ; https://www.anylogic.com/pricing/ — [obs] (a página de pricing falhou no fetch; preços são **não confirmados**)
- **S8** — **Simio — product/platform page (intelligent object architecture, hierarchical reuse, data-driven model generation, conectores BD/Excel/CSV/IoT, C#/Python/SQL, 3D/GIS/VR)** — Simio LLC. URL: https://www.simio.com/ — [obs]
- **S9** — **Simio Academic Licensing** — Simio LLC. URL: https://www.simio.com/academic-licensing/ — [obs]
- **S10** — **Next Generation Simulation Software: Introduction to Simio (whitepaper)** — Simio LLC. URL: https://www.simio.com/whitepapers/next-generation-simulation-software-introduction-to-simio — [obs]
- **S11** — **Plant Simulation X Advanced / Essentials (limite "até 500 objetos")** — Siemens Digital Industries Software. URL: https://www.siemens.com/en-us/products/tecnomatix/offerings/plant-simulation-x-advanced/ ; .../plant-simulation-x-essentials/ — [obs]
- **S12** — **Plant Simulation X Runtime (SaaS; dados reais de shop floor; ActiveX, CAD, Oracle SQL, ODBC, XML, Socket, OPC; "até 4000 objetos")** — Siemens. URL: https://www.siemens.com/en-us/products/tecnomatix/offerings/plant-simulation-x-runtime/ — [obs]
- **S13** — **Plant Simulation X Buyer's guide (token licensing, deployment on-prem vs cloud, data interoperability)** — Siemens. URL: https://www.siemens.com/en-us/products/tecnomatix/offerings/plant-simulation-x-buyers-guide/ — [obs]
- **S14** — **Optimize Models with Genetic Algorithms (GAWizard)** — Siemens Plant Simulation Help. URL: https://docs.plm.automation.siemens.com/content/plant_sim_help/15/plant_sim_all_in_one_html/en_US/tecnomatix_plant_simulation_help/step_by_step_help/modeling_the_material_flow/executing_simulation_experiments/optimize_models_with_genetic_algorithms.html — [obs via excerto indexado]
- **S15** — **Plant Simulation — comandos do File menu ("…file with the extension .spp")** — Siemens help (espelho comunitário). URL: https://github.com/unicorn007-blue/simtalk_skill/blob/main/knowledge_base/pts_help_2504/09_Plant_Simulation_Program_Window/06_Ribbon_Bar/03_File_Menu_Commands.md — [obs] (corroborado por material secundário: https://www.janfabry.cz/en/PSLP1-PR05-EN.pdf)
- **S16** — **Arena Simulation Software — Buying Options (Demo/Academic Edition; Professional Edition; OptQuest add-on; 325+ concept models, 50+ example models)** — Rockwell Automation. URL: https://www.rockwellautomation.com/en-us/products/software/arena-simulation/buying-options.html — [obs]
- **S17** — **Arena Simulation Software — overview (flowchart modelling, 2D/3D animation, step-by-step)** — Rockwell Automation. URL: https://www.rockwellautomation.com/en-us/products/software/arena-simulation.html — [obs]
- **S18** — **Arena Simulation Software in Manufacturing (throughput, bottlenecks, logistics)** — Rockwell Automation. URL: https://www.rockwellautomation.com/en-us/products/software/arena-simulation/discrete-event-modeling/manufacturing.html — [obs]
- **S19** — **SimScale Pricing (Community: free, 10 simulações, até 2000 core-hours; restantes sob consulta)** — SimScale. URL: https://www.simscale.com/product/pricing/ — [obs]
- **S20** — **Product Overview / Cloud-Native Simulation (CFD, FEA, térmico, EM; API)** — SimScale. URL: https://www.simscale.com/product/ ; https://www.simscale.com/product/cloud-native-simulation/ — [obs]
- **S21** — **JaamSim — Downloads (versão 2026-09; Java 17+; distribuição em ficheiro único; Release Notes v2026-09)** — JaamSim Software Inc. URL: https://jaamsim.com/downloads.html — [obs]
- **S22** — **JaamSim — home (free, open source, drag-and-drop, 3D, input/output processing)** — JaamSim Software Inc. URL: https://jaamsim.com/ — [obs]
- **S23** — **jaamsim/jaamsim — GitHub (Apache License 2.0)** — GitHub. URL: https://github.com/jaamsim/jaamsim — [obs via excerto indexado]
- **S24** — **OptQuest — Optimization of Complex Systems (whitepaper) / OptQuest (Wikipedia)** — OptTek Systems, Inc. URL: https://opttek.com/sites/default/files/pdfs/OptQuest-Optimization%20of%20Complex%20Systems.pdf ; https://en.wikipedia.org/wiki/OptQuest — [obs]
- **S25** — **List of discrete event simulation software** — Wikipedia. URL: https://en.wikipedia.org/wiki/List_of_discrete_event_simulation_software — [obs]
- **S26** — **Verification and validation of computer simulation models (Naylor & Finger 1967 — 3 passos; face validity)** — Wikipedia. URL: https://en.wikipedia.org/wiki/Verification_and_validation_of_computer_simulation_models — [obs]
- **S27** — **Discrete-event simulation (três abordagens; event set: splay tree, skip list, calendar queue, SNOOPy Calendar Queue — Tan & Thng, WSC 2000; Jones, CACM 29:300–311, 1986)** — Wikipedia. URL: https://en.wikipedia.org/wiki/Discrete-event_simulation — [obs]
- **S28** — **Verification and validation of simulation models (Sargent)** — ing. R. E. Sargent. URL: https://ics-websites.science.uu.nl/docs/vakken/msosi/VerificationValidationSargent.pdf — [obs]
- **S29** — **A Framework for Simulation Validation & Verification Method Selection** — J. P. C. Kleijnen / Wainer (TU Delft). URL: https://pure.tudelft.nl/ws/files/33345165/A_framework_for_simulation_validation_and_verification_method_selection.pdf — [obs]
- **S30** — **Assessing the Credibility of Computational Modeling and Simulation in Medical Device Submissions (ASME V&V 40)** — U.S. FDA. URL: https://www.fda.gov/media/175363/download — [obs]
- **S31** — **Simulation Modeling and Analysis (Rossetti), cap. 3 & 5** — S. David Pratt / R. Rossetti (Universidade do Missouri). URL: https://rossetti.github.io/RossettiArenaBook/03-Chapter3.html ; https://rossetti.github.io/RossettiArenaBook/05-Chapter5.html — métricas canónicas; infinite horizon; Welch plot/warm-up. [obs]
- **S32** — **The Problem of the Initial Transient: Techniques for Estimating the Warm-up Period for DES Models (Welch's method)** — University of Warwick (Autosimoa). URL: https://warwick.ac.uk/fac/soc/wbs/projects/autosimoa/warmuppreviewsimulation.doc — [obs]
- **S33** — **Development of a Tool to Automate Warm-up Analysis in Simulation (Caffrey)** — ExtendSim / IIM. URL: https://extendsim.com/images/downloads/academic/grants/Caffrey-Thesis.pdf — [obs]
- **S34** — **CONWIP: a pull alternative to kanban** — M. L. Spearman, D. L. Woodruff, W. J. Hopp, *International Journal of Production Research* 28(5):167–185, 1990. URL: https://www.tandfonline.com/doi/abs/10.1080/00207549008942761 — [obs]
- **S35** — **Shared Resources (Resources, Stores com capacidade, filas de prioridade) — SimPy docs** — SimPy. URL: https://simpy.readthedocs.io/en/stable/topical_guides/resources.html ; https://simpy.readthedocs.io/en/latest/api_reference/simpy.resources.html — [obs]
- **S36** — **Towards a Virtual Factory Prototype** — S. Jain, D. Lechevalier, J. Woo, S.-J. Shin (George Washington University / NIST), *Proceedings of the 2015 Winter Simulation Conference*. URL: https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=918847 — [obs]
- **S37** — **Virtual Factory Framework for Supporting Production Planning and Control** — D. Kibira (Morgan State Univ.) & G. Shao (NIST Engineering Laboratory). URL: https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=921140 — [obs]
- **S38** — **A Core Manufacturing Simulation Data Information Model for Manufacturing Applications** — S. K. Leong, Y.-T. T. Lee, F. H. Riddick, NIST, ago/2006. URL: https://www.nist.gov/publications/core-manufacturing-simulation-data-information-model-manufacturing-applications — [obs]
- **S39** — **Simulation Interoperability Standards Organization (SISO) — SISO-STD-008-2010, Standard for: Core Manufacturing Simulation Data (CMSD) — UML Model** — NIST (tsapps). URL: https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=907352 — [obs via excerto indexado; *o PDF não foi descarregado nesta sessão*]
- **S40** — **Manufacturing Interoperability Program, a Synopsis (NISTIR 7533; inclui CMSD Specification)** — NIST. URL: https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7533.pdf — [obs via excerto indexado]
- **S41** — **Current Standards Landscape for Smart Manufacturing Systems (NISTIR 8107)** — NIST. URL: https://nvlpubs.nist.gov/nistpubs/ir/2016/nist.ir.8107.pdf — [obs via excerto indexado]
- **S42** — **Digital Twins for Advanced Manufacturing: The Standardized Approach (ISO 23247, digital thread)** — NIST (tsapps). URL: https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=957417 — [obs via excerto indexado]
- **S43** — **IEEE 1516-2025 (HLA — Framework and Rules) e IEEE 1516.1-2025 (Federate Interface Specification); 1516.2-2010 (Object Model Template, inactivo); 1516-2000 (superseded)** — IEEE Standards Association. URL: https://standards.ieee.org/ieee/1516/6687/ ; https://standards.ieee.org/ieee/1516.1/6688/ ; https://standards.ieee.org/ieee/1516.2/3746/ — [obs]
- **S44** — **Functional Mock-up Interface (FMI) 3.0 — standard livre; FMU = ZIP com XML + binários + código C; suportado por 290+ ferramentas** — Modelica Association. URL: https://fmi-standard.org/ — [obs]
- **S45** — **Modelica — padrão livre de modelação (Modelica Standard Specification)** — Modelica Association. URL: https://modelica.org/ — [obs; *versão exacta do standard não confirmada*]
- **S46** — **Virtual Factory: a systemic approach to building smart factories (dissertação de Doutoramento)** — E. Yildiz, Aalborg University, 2022. URL: https://vbn.aau.dk/ws/files/549575220/phd_EY_e_pdf.pdf ; https://vbn.aau.dk/en/publications/virtual-factory-a-systemic-approach-to-building-smart-factories/ — [obs]
- **S47** — **Virtual Factory: Digital Twin Based Integrated Factory Simulations** — E. Yildiz, C. Bilberg, A. Møller, *Procedia CIRP* (ScienceDirect), 2020. URL: https://www.sciencedirect.com/science/article/pii/S2212827120306077 — [obs via excerto indexado]
- **S48** — **Virtual factory as a useful tool for improving production processes** — M. Debevec, M. Simic, J. Jovanovic, N. Herakovic, *Int. J. Production Research* (ScienceDirect), 2020. URL: https://www.sciencedirect.com/science/article/pii/S0278612520301874 — [obs via excerto indexado]
- **S49** — **Interaction of Simulation Tools with ERP Systems: Concept and Practical Implementation** — A. Koors & B. Page, Universidade de Hamburgo. URL: https://www.inf.uni-hamburg.de/inst/ab/mbs/people/koors/res/2013-koors-page-interaction-of-simulation-tools-with-erp-systems.pdf — [obs]
- **S50** — **Achieving Manufacturing Excellence through the Integration of… (simulação simbiótica com ERP)** — Cranfield University. URL: https://dspace.lib.cranfield.ac.uk/server/api/core/bitstreams/bf811c33-f401-4295-9b72-34a6ce2b9c7b/content — [obs via excerto indexado]
- **S51** — **Integration of Management and Simulation for Manufacturing Systems (framework ERP/MES + simulação)** — DAAAM 2018. URL: https://www.daaam.info/Downloads/Pdfs/science_books_pdfs/2018/Sc_Book_2018-024.pdf — [obs via excerto indexado]
- **S52** — **Process optimization in manufacturing via SAP module and simulation model integration** — AnyLogic (blog). URL: https://www.anylogic.com/blog/process-optimization-in-manufacturing-via-sap-module-and-simulation-model-integration/ — [obs via excerto indexado]
- **S53** — **Model-Based Simulation of Manufacturing Systems (degree of detail; procedimento em 5 fases)** — Fraunhofer IPA. URL: https://www.ipa.fraunhofer.de/en/current-research/factory-planning-and-production-management/planning-manufacturing-systems/model-based-simulation-of-manufacturing-systems.html — [obs]
- **S54** — **Virtual Factory Framework – HOMAG Industrial Use Case (projecto europeu VFF)** — Fraunhofer (publica). URL: https://publica-rest.fraunhofer.de/server/api/core/bitstreams/106037a6-71c9-4471-bb3c-f8e3033a24a9/content — [obs via excerto indexado]
- **S55** — **The VR Factory: Discrete Event Simulation Implemented in a Virtual Environment (DETC98/DFM-5747)** — J. J. Kelsick & J. M. Vance, Iowa State University. URL: https://dr.lib.iastate.edu/server/api/core/bitstreams/8b2e7fc2-5893-4f5e-9a5d-9b95bdd0aa07/content — [obs via excerto indexado]
- **S56** — **Best Modeling Methods: Virtual Factory — Highly Interactive Visualisation for Manufacturing (WSC 2002; CAMTech/A*STAR)** — Informs-Sim. URL: https://informs-sim.org/wsc02papers/142.pdf — [obs via excerto indexado]
- **S57** — **A Case Study for a Digital Twin of Body-in-White Production Systems** — F. Biesinger, GSaME, Universidade de Stuttgart. URL: https://www.ias.uni-stuttgart.de/dokumente/publikationen/2018_A_Case_Study_for_a_Digital_Twin_of_Body-in-White_Production_Systems.pdf — [obs via excerto indexado]
- **S58** — **Framework to model virtual factories: a digital twin view** — A. A. Malik, arXiv:2104.03034. URL: https://arxiv.org/pdf/2104.03034 — [obs via excerto indexado]
- **S59** — **A Modelling and Simulation Architecture for Virtual Manufacturing Systems** — K. Iwata, M. Onosato, K. Teramoto, S. Osaki, *Computers & Industrial Engineering* (ScienceDirect), 1995. URL: https://www.sciencedirect.com/science/article/abs/pii/S0007850607623506 — [obs via excerto indexado]
- **S60** — **Chapter 16 — Layout Methodology (activity relationships, REL chart, PQRST; SLP de Muther)** — Georgia Tech ISYE. URL: https://www2.isye.gatech.edu/~mgoetsch/cali/Logistics%20Systems%20Design/Full%20Text%20PDF/Layout%20Methodology.pdf — [obs via excerto indexado]
- **S61** — **VDI Handbuch Technische Logistik, Vol. 7 (Material Flow I — Design) e Vol. 8 (Material Flow II — Organisation/Control); VDI 2385 (planeamento de manuseio de materiais em plantas industriais)** — VDI. URL: https://www.vdi.de/en/home/vdi-standards/details/vdi-manual-technical-logistics-volume-7-material-flow-i-design ; https://www.vdi.de/en/home/vdi-standards/details/vdi-manual-technical-logistics-volume-8-material-flow-ii-organisationcontrol — [obs]
- **S62** — **Simulation Model Exchange in Process Industry: Requirements, Solutions, and Open Challenges (AAS, CAPE-OPEN, metadados, IP)** — *Chemical Engineering & Technology* (Wiley). URL: https://agupubs.onlinelibrary.wiley.com/doi/10.1002/ceat.202400331 — [obs via excerto indexado]
- **S63** — **3D Robot & Facility Simulation (verificação de alcance, cycle time, caminhos sem colisão)** — Visual Components / SimulateFirst. URL: https://www.simulatefirst.com/en/simulatefirst-robot-simulation.html — [obs via excerto indexado]


### Fontes de standards e camada de gestão (S64–S106)

- **S64** — *ISA-95 Standard: Enterprise-Control System Integration* (página oficial da série; níveis L0–L4, Part 2, Purdue) — ISA (International Society of Automation), sem data no site — https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard
- **S65** — *Standards News and Updates — "ANSI/ISA-95.00.01-2025 (IEC 62264-1 Mod) Published"* (substitui a versão 2010) — ISA — https://www.isa.org/standards-and-publications/isa-standards/news
- **S66** — *ANSI/ISA-95.00.02-2018 (IEC 62264-2 Mod), Enterprise-Control System Integration – Part 2: Objects and Attributes* — ISA, 2018 — https://www.isa.org/products/ansi-isa-95-00-02-2018-enterprise-control-system-i
- **S67** — *ANSI/ISA-95.00.03-2013, Enterprise-Control System Integration – Part 3: Activity Models of Manufacturing Operations Management* — ISA, 2013 — https://www.isa.org/products/ansi-isa-95-00-03-2013-enterprise-control-system-i
- **S68** — *IEC 62264-1:2013 — Enterprise-control system integration – Part 1: Models and terminology* (abstract oficial: "describes the manufacturing operations management domain (Level 3) and its activities, and the interface content and associated transactions within Level 3 and between Level 3 and Level 4") — IEC, 2ª ed. — https://webstore.iec.ch/en/publication/6675
- **S69** — *IEC 61512-1:2026 — Batch control – Part 1: Models and terminology* (abstract: separação entre elementos procedimentais de receita e de equipamento; 2ª ed. substitui 1997) — IEC — https://webstore.iec.ch/en/publication/75287
- **S70** — *IEC 62541-1:2025 — OPC unified architecture – Part 1: Overview and concepts* (publ. 2025-12-19, ed. 1.0, 60 pp., ICS 25.040) — IEC — https://webstore.iec.ch/en/publication/81513
- **S71** — *IEC 63278-1:2023 — Asset Administration Shell for industrial applications – Part 1: Asset Administration Shell structure* (publ. 2023-12-14, ed. 1.0, ICS 71.100.20) — IEC — https://webstore.iec.ch/en/publication/65628
- **S72** — *ISA-88 Series of Standards* (Part 1: Models and Terminology 2010; Part 2: Data Structures and Languages 2001; Part 3: General and Site Recipe Models 2003; Part 4: Batch Production Records 2006) — ISA — https://www.isa.org/standards-and-publications/isa-standards/isa-88-standards
- **S73** — *ISA-18 Series of Standards* (ISA-18.2-2016: ciclo de vida do alarme, rationalization, alarm philosophy) — ISA — https://www.isa.org/standards-and-publications/isa-standards/isa-18-series-of-standards
- **S74** — *ISO 22400-2:2014 — Automation systems and integration — Key performance indicators (KPIs) for manufacturing operations management — Part 2: Definitions and descriptions* (KPIs "residing" at Level 3) — ISO — https://www.iso.org/standard/54497.html
- **S75** — *ISO 23247-1:2021 — Automation systems and integration — Digital twin framework for manufacturing — Part 1: Overview and general principles* (ed. 1, 2021-10) — ISO — https://www.iso.org/standard/75066.html
- **S76** — *AAS Specifications* (Release 26-01; Part 1 Metamodel IDTA 01001; Part 2 APIs 01002; Part 3a Data Spec IEC 61360 01003-a; Part 3b 01003-b) — Industrial Digital Twin Association — https://industrialdigitaltwin.org/en/content-hub/aasspecifications
- **S77** — *AAS Submodels* (faixas de numeração IDTA 01000–01999 metamodels / 02000–09999 submodel templates; Digital Nameplate 02006 v4.0; Digital Battery Passport Part 4 Technical Data 02035-4 v1.0 publicado) — IDTA — https://industrialdigitaltwin.org/en/content-hub/submodels
- **S78** — *Details of the Asset Administration Shell — Part 1: The exchange of information between partners in the value chain of Industrie 4.0* (v3.0RC02, nov/2020–mai/2022; metamodelo, submodel, IRDI/IRI) — IDTA / Plattform Industrie 4.0 — https://industrialdigitaltwin.org/wp-content/uploads/2022/06/DetailsOfTheAssetAdministrationShell_Part1_V3.0RC02_Final1.pdf
- **S79** — *The Asset Administration Shell (AAS) in action* (guia IDTA, Hannover Messe 2026; Digital Twin Registry: gestão centralizada do ciclo de vida do AAS — registration, discovery, deregistration; suporte a IDTA AAS e Bosch Digital Twin API) — IDTA, 2026 — https://industrialdigitaltwin.org/en/wp-content/uploads/sites/2/2026/03/IDTA_AAS-Guide_HannoverMesse2026_digital.pdf
- **S80** — *OPC UA Online Reference* (catálogo: OPC-10000-14 PubSub 1.05.06; OPC-10000-100 Devices 1.05.0; OPC-30120 IO-Link 1.0; OPC-30270 AAS 1.00; OPC-40001-1 Machinery Part 1 1.04.2; OPC-40001-101 Result Transfer; OPC-40010-1 Robotics Part 1 1.02; OPC-40501-1 Machine Tools Part 1 1.02.0; OPC-40502 CNC 1.0; OPC-40505 Wireless Machine Tool Peripherals) — OPC Foundation — https://reference.opcfoundation.org/
- **S81** — *OPC UA for Asset Administration Shell (AAS)* (OPC-30270 v1.00 — mapeia o metamodelo AAS Part 1 ao information model OPC UA) — OPC Foundation — https://reference.opcfoundation.org/specs/OPC-30270/full
- **S82** — *OPC Unified Architecture — Part 14: PubSub* (OPC-10000-14, release 1.05.06, publicação 2025-10-22) — OPC Foundation — https://reference.opcfoundation.org/specs/OPC-10000-14
- **S83** — *Unified Architecture — Landingpage* ("The OPC Unified Architecture (UA), released in 2008, is a platform independent service-oriented architecture…") — OPC Foundation — https://opcfoundation.org/about/opc-technologies/opc-ua/
- **S84** — *LNI 4.0 Testbed TSN — Whitepaper: OPC UA over TSN* (TSN, perfil IEC/IEEE 60802 para automação industrial, e OPC UA como trio convergente) — IEEE 802.1 LNI, 2023-03 — https://www.ieee802.org/1/files/public/docs2023/liaison-LNI4_0-WhitepaperOPCUAoverTSNv14-0323.pdf
- **S85** — *ASAM MDF — Measurement Data Format* (datasheet: formato binário para dados gravados/calculados; de-facto standard em MC-systems; versão 4.3.0) — ASAM — https://www.asam.net/standards/detail/mdf/
- **S86** — *ASAM OSI — Open Simulation Interface* (datasheet e especificação: interface entre sensores, função e simulador; download gratuito) — ASAM / Open Simulation Interface — https://www.asam.net/standards/detail/osi/ e https://opensimulationinterface.github.io/osi-antora-generator/asamosi/current/specification/index.html
- **S87** — *ASAM XIL-MA* (datasheet: "Generic Simulator Interface for Simulation Model Access", domínio Test Automation, Current Version 2.1.0, release 10 Aug 2017) — ASAM — https://www.asam.net/standards/detail/xil-ma/
- **S88** — *ASAM Standards Catalogue* (OpenSCENARIO XML/DSL, OpenXOntology, OpenDRIVE, OpenCRG, OpenLABEL, OpenMATERIAL 3D, OpenODD, OSI, MDF, ODS, ATX, OTX, GDI, MCD-3 MC, XIL, XIL-MA, ASAP 3, CEA, LXF, MBFS, MDX, SCDL, TDF/ARTI) — ASAM — https://www.asam.net/standards/
- **S89** — *Improvement Strategies for Manufacturers using the MESA MOM Capability Maturity Model* (MOM/CMM da MESA; 832 perguntas; modelo de maturidade de MOM avaliado da perspectiva da operação de fábrica) — Q. Li, M. Brundage, NIST — https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=923247
- **S90** — *B2MML* (implementação XML/XSD dos modelos ISA-95/IEC 62264, para integrar ERP/SCM com sistemas de controle e MES) — MESA International — https://www.pathlms.com/mesa/courses/26161
- **S91** — *Production Operator Dashboard (POD)* (help da SAP Digital Manufacturing: POD como interface primária entre operador de chão e dados de produção; SFC como unidade de trabalho; start/complete work, assemble components, collect data, log nonconformance, report) — SAP Help Portal — https://help.sap.com/docs/sap-digital-manufacturing/execution/production-operator-dashboard-pod
- **S92** — *SAP Digital Manufacturing* (cloud MES com dados e analytics near real-time) — SAP — https://www.sap.com/products/scm/digital-manufacturing.html
- **S93** — *SAP Extended Warehouse Management (SAP EWM)* (WMS: warehouse management para operações de armazém digitalizadas) — SAP — https://www.sap.com/products/scm/extended-warehouse-management.html
- **S94** — *SAP Integrated Business Planning (SAP IBP)* (S&OP, planejamento integrado de supply chain) — SAP — https://www.sap.com/products/scm/integrated-business-planning.html
- **S95** — *Opcenter Execution* (família MES da Siemens; "deliver the comprehensive digital twin to the factory floor") — Siemens — https://www.siemens.com/en-us/products/opcenter/execution/
- **S96** — *Shop floor control* (definição e escopo: gerencia ordens de produção, acompanha progresso, otimiza recursos; calcula trabalho por percentual de conclusão por ordem e operação) — Siemens — https://www.siemens.com/en-us/technology/shop-floor-control/
- **S97** — *Advanced planning and scheduling (APS)* ("Production planning can be executed in finite capacity…") — Siemens — https://www.siemens.com/en-us/technology/advanced-planning-scheduling-aps/
- **S98** — *Teamcenter PLM* (PLM: plan, develop, deliver; liga desenho→fabricação via digital thread) — Siemens — https://plm.sw.siemens.com/en-US/teamcenter/
- **S99** — *AVEVA Manufacturing Execution System (MES)* (MES com interface frontline operator, implantação "composable model driven" e incremental, arquitetura hybrid cloud) — AVEVA — https://www.aveva.com/en/products/manufacturing-execution-system/
- **S100** — *FactoryTalk software family* (Design Studio, Analytics PavilionX, View etc.) — Rockwell Automation — https://www.rockwellautomation.com/en-us/products/software/factorytalk.html e https://www.rockwellautomation.com/en-us/products/software/factorytalk/design-studio.html
- **S101** — *DELMIA Manufacturing & Operations* (MES/MOM: "track and document the transformation of raw materials to finished goods"; MOM do chão ao warehouse) — Dassault Systèmes — https://www.3ds.com/products/delmia/manufacturing-operations
- **S102** — *Aspen Plant Scheduler Family* (brochure: "three-tiered scheduling solution"; Aspen Plant Scheduler com "basic finite capacity production scheduling" e implementação rápida) — AspenTech — https://home.aspentech.com/-/media/aspentech/home/resources/brochure/pdfs/fy17/q4/11-7805-bro-aspen_plant_scheduler_family.pdf
- **S103** — *APICS Dictionary, 20th Edition* (entrada "APS": otimização/simulação de *finite capacity scheduling*, sourcing, resource planning, ATP/CTP, múltiplos cenários) — ASCM — https://learn.ascm.org/sfsites/c/sfc/servlet.shepherd/document/download/069R300000i9sW9IAI?operationContext=S1
- **S104** — *Andon — What Is It?* (Lean Lexicon: gestão visual, sinalização de anormalidade — parada, qualidade, tooling, atraso do operador, falta de material — e ação necessária; quadro de luz aéreo com workstations) — Lean Enterprise Institute — https://www.lean.org/lexicon-terms/andon/
- **S105** — *World-Class OEE* (OEE = Availability × Performance × Quality; "There is no one ideal OEE score or OEE industry standard to use as a benchmark for every company") — Vorne Industries — https://www.oee.com/world-class-oee/
- **S106** — *MTConnect* (standard aberto, livre de royalties; framework semântico estruturado; Agent normaliza e serve dados via HTTP/XML para CNC, robôs e sensores) — MTConnect Institute — https://www.mtconnect.org/


### Fontes de gêmeos digitais e pipeline 3D (S107–S154)

- **S107** — *USD Terms and Concepts (Glossary)* — OpenUSD / Pixar, Apple, NVIDIA — s.d. — https://openusd.org/release/glossary.html
- **S108** — *Introduction to USD* — OpenUSD (25.11) — s.d. — https://openusd.org/25.11/intro.html
- **S109** — *VFI Guide — Factory-Level USD Structuring* — NVIDIA Omniverse — s.d. — https://docs.omniverse.nvidia.com/vfi/latest/guide/factory-level-structuring.html
- **S110** — *VFI Guide — Asset Structure Performance Optimizations and Tradeoffs* — NVIDIA Omniverse — s.d. — https://docs.omniverse.nvidia.com/vfi/latest/guide/asset-structure-optimizations-and-tradeoffs.html
- **S111** — *VFI Guide — USD Optimization* — NVIDIA Omniverse — s.d. — https://docs.omniverse.nvidia.com/vfi/latest/guide/usd-optimization.html
- **S112** — *VFI Guide — Performance Considerations* — NVIDIA Omniverse — s.d. — https://docs.omniverse.nvidia.com/vfi/latest/guide/performance-considerations.html 6b. *Units in USD* — Omniverse USD — s.d. — https://docs.omniverse.nvidia.com/usd/latest/learn-openusd/independent/units.html
- **S113** — *glTF™ 2.0 Specification (v2.0.1, 2021-10-11)* — Khronos 3D Formats WG — https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html
- **S114** — *glTF — Runtime 3D Asset Delivery* (ISO/IEC 12113:2022) — Khronos — https://www.khronos.org/gltf/
- **S115** — *Industry Foundation Classes (IFC) — bSI Standards* (v4.3.2.0, ISO 16739; SPFF `.ifc` recomendado) — buildingSMART — https://www.buildingsmart.org/standards/bsi-standards/industry-foundation-classes/
- **S116** — *Max USD performance tips* e *Performance Metrics* — OpenUSD / Pixar — https://openusd.org/release/maxperf.html ; https://openusd.org/release/ref_performance_metrics.html
- **S117** — *Usdz File Format Specification* — OpenUSD — https://openusd.org/release/spec_usdz.html ; *USD Data Exchange Catalog* — Omniverse Connect — https://docs.omniverse.nvidia.com/connect/latest/catalog.html
- **S118** — *OGC Adopts 3D Tiles v1.1 as Community Standard* (2022-12-17) + spec 22-025r4 — Open Geospatial Consortium — https://www.ogc.org/announcement/ogc-adopts-3d-tiles-v1-1-as-community-standard/ ; https://docs.ogc.org/cs/22-025r4/22-025r4.html
- **S119** — *CityGML 3.0 Conceptual Model Standard (20-010)* — OGC — https://www.ogc.org/standards/citygml/ ; https://docs.ogc.org/is/20-010/20-010.html
- **S120** — *ISO 10303-242:2020 — Managed model-based 3D engineering* — ISO — https://www.iso.org/standard/66654.html
- **S121** — *STEP AP242 glossary* (ed. 3, 2022; B-rep + assemblies + tessellation + PMI) — Spatial Corp — https://www.spatial.com/glossary/step-ap242
- **S122** — *CAD Converter — User Manual (Supported CAD File Formats)* — NVIDIA Omniverse Extensions — https://docs.omniverse.nvidia.com/extensions/latest/ext_cad-converter/manual.html
- **S123** — *ISO 23247-1:2021 — Digital twin framework for manufacturing, Part 1* — ISO (2021-10) — https://www.iso.org/standard/75066.html
- **S124** — *ISO 23247-2:2021 — Part 2: Reference architecture* — ISO — https://www.iso.org/standard/78743.html
- **S125** — *ISO 23247-3:2021 — Part 3: Digital representation of manufacturing elements* — ISO (via ANSI preview) — https://webstore.ansi.org/preview-pages/ISO/preview_ISO+23247-3-2021.pdf
- **S126** — *ISO 23247-4:2021 — Part 4: Information exchange* — ISO (via ANSI preview) — https://webstore.ansi.org/preview-pages/ISO/preview_ISO+23247-4-2021.pdf
- **S127** — *ISO 23247-5:2026 — Part 5: Digital thread for digital twin* — ISO — https://www.iso.org/standard/87425.html
- **S128** — *ISO 23247-6:2026 — Part 6: Digital twin composition* — ISO — https://www.iso.org/standard/87426.html
- **S129** — *Azure Digital Twins — Pricing* (eastus, USD, list) — Microsoft — https://azure.microsoft.com/en-us/pricing/details/digital-twins/
- **S130** — *Azure Digital Twins — Service limits* e *3D Scenes Studio (preview)* — Microsoft Learn — https://learn.microsoft.com/en-us/azure/digital-twins/reference-service-limits ; https://learn.microsoft.com/azure/digital-twins/concepts-3d-scenes-studio
- **S131** — *AWS IoT TwinMaker — Pricing* (tiers por entity; $0,05/entity/mês; $1,50/M API calls; por 10 K queries) — Amazon Web Services — https://aws.amazon.com/iot-twinmaker/pricing/
- **S132** — *Siemens Industrial Copilot* / *Insights Hub* / *Teamcenter X — Plans and pricing* — Siemens — https://www.siemens.com/en-us/company/insights/generative-ai-industrial-copilot/ ; https://www.siemens.com/en-us/products/insights-hub/ ; https://www.siemens.com/en-us/products/teamcenter/teamcenter-x-cloud-plm/teamcenter-x-plans-and-pricing/
- **S133** — *ThingWorx — Industrial IoT Software* — PTC — https://www.ptc.com/en/products/thingworx
- **S134** — *NVIDIA Omniverse Physical AI Operating System Expands to More Industries and Partners* (Ansys, Databricks, Dematic, Omron, SAP, Schneider Electric w/ ETAP, Siemens; Foxconn, Pegatron, Schaeffler, Accenture, Agility Robotics, Apptronik) — NVIDIA Newsroom — https://nvidianews.nvidia.com/news/nvidia-omniverse-physical-ai-operating-system-expands-to-more-industries-and-partners
- **S135** — *Into the Omniverse: How Industrial AI and Digital Twins Accelerate Design, Engineering and Manufacturing* (2026-03-12; NVIDIA–Dassault) — NVIDIA Blog — https://blogs.nvidia.com/blog/industrial-ai-digital-twins-omniverse/ ; *3DEXPERIENCE Platform for Manufacturing* — Dassault Systèmes — https://www.3ds.com/manufacturing/3dexperience-platform-for-manufacturing
- **S136** — *WebGLRenderer — `Info` (calls / triangles / geometries / textures)*; *InstancedMesh*; *LOD* — three.js docs — https://threejs.org/docs/ ; https://threejs.org/docs/ ; https://threejs.org/docs/ 30b. *LOD — `addLevel(object, distance, hysteresis)`* — three.js docs — https://threejs.org/docs/ (página LOD)
- **S137** — *iTwin Platform* / *OpenPlant Modeler* — Bentley Systems — https://www.bentley.com/en/products/itwin-platform/ ; https://www.bentley.com/en/products/openplant-modeler/ ; https://developer.bentley.com/itwinplatform/
- **S138** — *Evaluating reality capture technologies for structural joint verification in prefabricated concrete assemblies* — Revista de Materiais (SciELO), 2026 — http://www.scielo.br/j/rmat/a/63pgsxNL7MZsDCNxNGXLhVQ/
- **S139** — *29 CFR 1910.176 — Handling materials — general (aisles and passageways)* — OSHA (US Dept. of Labor) — https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.176
- **S140** — *Unreal Engine Licensing* (5 % royalties; $1 850/seat para não-jogos acima de $1 M) e *Digital Twins* — Epic Games — https://www.unrealengine.com/license ; https://www.unrealengine.com/en-US/digital-twins ; *Real-time 3D solutions for Energy* — Unity — https://activation.unity3d.com/solutions/energy
- **S141** — *Unity Plans & Pricing* (Unity Pro desde $2 310/yr) — Unity — https://unity.com/products
- **S142** — *Manufacturing Digital Twin Standards* — NIST (G. Shao) — https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=957622
- **S143** — *IfcFacility (5.4.3.25)* e *IfcProcess (5.1.3.9)* — buildingSMART IFC 4.3.2.0 — https://standards.buildingsmart.org/IFC/RELEASE/IFC4_3/HTML/lexical/IfcFacility.htm ; https://ifc43-docs.standards.buildingsmart.org/IFC/RELEASE/IFC4x3/HTML/lexical/IfcProcess.htm ; *IFC Schema Specifications Database* — https://technical.buildingsmart.org/standards/ifc/ifc-schema-specifications/
- **S144** — *The State of 3D Asset Interoperability using USD and glTF* (SIGGRAPH 2025; "FBX Migration Project") — Metaverse Standards Forum / Khronos — https://www.khronos.org/assets/uploads/developers/presentations/State_of_3D_Asset_Interop_SIGGRAPH_2025.pdf ; https://metaverse-standards.org/wp-content/uploads/Metaverse-Standards-Forum-USD-glTF-SIGGRAPH-30Jul24.pdf
- **S145** — *Pricing Plans — Cesium ion* — Cesium — https://cesium.com/platform/cesium-ion/pricing/
- **S146** — *Use Case Scenarios for Digital Twin Implementation Based on ISO 23247* (4 partes) — NIST — https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=932269
- **S147** — *What Is SimReady?* (3 camadas; physics props, semantic labels, behavioural metadata) — NVIDIA — https://www.nvidia.com/en-us/glossary/simready/
- **S148** — *Designing AI Factories Using OpenUSD and SimReady Assets* (schemas OpenUSD para power/cooling/networking) + *Developing Virtual Factory Solutions with OpenUSD and NVIDIA Omniverse* — NVIDIA Developer Blog — https://developer.nvidia.com/blog/designing-ai-factories-using-openusd-and-simready-assets/ ; https://developer.nvidia.com/blog/developing-virtual-factory-solutions-with-openusd-and-nvidia-omniverse/
- **S149** — *gltfpack — Mesh optimization* (opção `-c` = meshopt compression) — meshoptimizer — https://meshoptimizer.org/gltf/
- **S150** — *GLTFLoader — supported extensions* (Draco, meshopt, KTX2…) — three.js — https://threejs.org/docs/pages/GLTFLoader
- **S151** — *Physics — Isaac Sim* (USD Physics schema → backend PhysX; steps de simulação) — NVIDIA — https://docs.isaacsim.omniverse.nvidia.com/5.1.0/physics/index.html ; *USD Schemas — UsdPhysics* (NVIDIA + Pixar + Apple, schema oficial) — https://docs.omniverse.nvidia.com/usd/latest/usd_schemas.html ; *Omniverse Licensing* (livre dev+produção desde mai/2026) — https://docs.omniverse.nvidia.com/navigator/latest/common/NVIDIA_Omniverse_License_Agreement.html ---
- **S152** — *Digital Twin in manufacturing: A categorical literature review and classification* — W. Kritzinger, M. Karner, G. Traar, J. Henjes, W. Sihn (Fraunhofer Austria), IFAC-PapersOnLine 51-11 (2018) 1016–1022 — https://publik.tuwien.ac.at/files/publik_274125.pdf — [obs via excerto indexado; o PDF não foi descarregado nesta sessão]
- **S153** — *Digital Twin in Industry: State-of-the-Art* — F. Tao, H. Zhang, A. Liu, A. Y. C. Nee, IEEE Transactions on Industrial Informatics 15(4), 2019, 2405 — https://edisciplinas.usp.br/pluginfile.php/8935092/mod_resource/content/1/Digital_Twin_in_Industry_State-of-the-Art.pdf — [obs: leitura integral; confirma as cinco dimensões de Grieves (physical part, virtual part, connection, data, service)]
- **S154** — *Window.requestAnimationFrame()* — MDN Web Docs — https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame — [obs: confirma o *refresh rate* mais comum de 60 Hz]


### Fontes de caos, variabilidade e análise estatística (S155–S154)

- **S155** — **Principles of Chaos Engineering** — Principles of Chaos Engineering (community, GitHub chaos-eng/chaos-eng.github.io; "Last Update: 2019 March"). https://principlesofchaos.org/ — acesso 2026-12-03. *(4 princípios; 4 passos; "Minimize Blast Radius"; automação contínua.)*
- **S156** — **Chaos Engineering** — Ali Basiri, Niosha Behnam, Ruud de Rooij, Lorin Hochstein, Luke Kosewski, Justin Reynolds, Casey Rosenthal — *IEEE Software* 33(3):35‑41, 2016. DOI 10.1109/MS.2016.60 — preprint https://arxiv.org/pdf/1702.05843 — acesso 2026-12-03.
- **S157** — **Chaos Engineering: A Multi-Vocal Literature Review** — Joshua Owotogbe, Indika Kumara, Willem‑Jan Heuvel, Damian Tamburri — *ACM Computing Surveys* 58(7):1‑44, 2025. DOI 10.1145/3777375 — https://arxiv.org/abs/2412.01416 — acesso 2026-12-03.
- **S158** — **Chaos Engineering for Resilient Manufacturing: A Digital Twin Perspective** — Tim van Erp, Vickie Hohberg, Christoffer Aske Møller Huus, Laura Kristine Stokholm Tiedemann, Joakim Stokholm Tiedemann — *Systems* 14(6):608, 2026. DOI 10.3390/systems14060608 — acesso 2026-12-03.
- **S159** — **Chaos‑X — Chaos Engineering for experimental resilience assessment in production** — TU Darmstadt, Institut für Produktionstechnik und Maschinenbau (PTW/TEC). https://www.ptw.tu-darmstadt.de/forschung_ptw/tec/aktuelle_projekte_tec/chaos_x/index.en.jsp — acesso 2026-12-03.
- **S160** — **Characterizations and Optimization for Resilient Manufacturing Systems With Considerations of Process Uncertainties** — Ziyang Wang et al., NSF Public Access Repository (PAR 10410834). https://par.nsf.gov/servlets/purl/10410834 — acesso 2026-12-03.
- **S161** — **A quantitative approach to resilience in manufacturing systems** — Kosmas Alexopoulos, Ioannis Anagiannis, Nikolaos Nikolakis, George Chryssolouris — *International Journal of Production Research* 60(24):7178‑7193, 2022. DOI 10.1080/00207543.2021.2018519 — acesso 2026-12-03.
- **S162** — **Hollnagel: What is Resilience Engineering?** — Resilience Engineering Association (Erik Hollnagel). https://www.resilience-engineering-association.org/what-is-resilience-engineering/ — acesso 2026-12-03. *(Definição: "A system is resilient if it can adjust its functioning prior to, during, or following events … so that it can sustain required operations under both expected and unexpected conditions.")*
- **S163** — **A Proof for the Queuing Formula: L = λW** — John D. C. Little — *Operations Research* 9(3):383‑387, 1961. DOI 10.1287/opre.9.3.383 — acesso 2026-12-03.
- **S164** — **To Pull or Not to Pull: What Is the Question?** — Wallace J. Hopp, Mark L. Spearman — *Manufacturing & Service Operations Management* 6(2):133‑148, 2004. DOI 10.1287/msom.1030.0028 — acesso 2026-12-03.
- **S165** — **Information Distortion in a Supply Chain: The Bullwhip Effect** — Hau L. Lee, V. Padmanabhan, Seungjin Whang — *Management Science* 43(4):611‑650, 1997 (reprint 50(12_suppl):1875‑1886, 2004, DOI 10.1287/mnsc.1040.0266). https://www.gsb.stanford.edu/faculty-research/publications/information-distortion-supply-chain-bullwhip-effect — acesso 2026-12-03.
- **S166** — **Factory Physics: Foundations of Manufacturing Management** (2ª ed.) — Wallace J. Hopp, Mark L. Spearman, McGraw‑Hill, 2000 (PDF: https://dn790009.ca.archive.org/0/items/FactoryPhysicsFoundationsOfManufacturingManegement/FactoryPhysics_text.pdf) e **Factory Physics®** (site institucional/MVE) https://factoryphysics.com/ — acesso 2026-12-03. *(WIP = TH × CT; Capacity Law; Practical Worst‑Case CT = (w−1)/(To+rb); CT_worst = w·To.)*
- **S167** — **Variability Basics — The Corrupting Influence of Variability** (notas de aula IE 472) — Wallace J. Hopp, KSU. https://faculty.ksu.edu.sa/sites/default/files/Variability%20Basics%20-%20The%20Corrupting%20Influence%20of%20Variability-IE%20472%20%5BCompatibility%20Mode%5D_0.pdf — acesso 2026-12-03. *(Variabilidade causa congestão; propaga‑se; interage com utilização de forma não linear; variabilidade agrupada é menos destrutiva.)*
- **S168** — **Factory Physics: Principles of Production Systems** (capítulos integrais) — Hopp & Spearman, 3ª ed. https://studylib.net/doc/27887131/-p.ddf--factory-physics-3rd-edition---wallace-j.-hopp — acesso 2026-12-03.
- **S169** — **Variability propagation in manufacturing systems: the impact of the processing time distribution** — *Computers & Industrial Engineering* (manuscrito), Politecnico di Torino. https://iris.polito.it/retrieve/680244f3-10fe-4865-9528-817301f78bd9/manucript%20caie.pdf — acesso 2026-12-03. *(Variabilidade propagada cresce com a skewness do processing time.)*
- **S170** — **Measuring manufacturing system complexity: a literature review** — Germán Herrera Vidal, Jairo R. Coronado‑Hernández, Claudia Minnaard — *Journal of Intelligent Manufacturing* 34(7):2865‑2888, 2022. DOI 10.1007/s10845-022-01974-5 — acesso 2026-12-03.
- **S171** — **Simulation for Industrial Engineers** — Ernesto Luis García Contreras, Ph.D., FAMU‑FSU College of Engineering, spring 2026 (livro aberto). Cap. 4 "Generating probability distributions", cap. 6 "Output data analysis" (§7.2.1 estimar nº de replicações; §7.3 Welch / batch means) — https://educatus.github.io/simulation-book/chapter6.html (índice: https://educatus.github.io/simulation-book/) — acesso 2026-12-03. *(Fórmula pilot runs: n = ⌈n0·(h0/h)²⌉; exemplo M/M/1 λ=0,8 μ=1: n0=10 → n≈241.)*
- **S172** — **Factors affecting warm-up periods in discrete event simulation** — Winfried K. Grassmann — *SIMULATION* 90(1):11‑23, 2014 (online 2013‑11‑18). DOI 10.1177/0037549713508334 — acesso 2026-12-03.
- **S173** — **Performance evaluation and enhancement of multistage manufacturing systems with rework loops** — Yongxin Cao, V. Subramaniam, Ruifeng Chen — *Computers & Industrial Engineering* 62(1):161‑176, 2012. DOI 10.1016/j.cie.2011.09.004 — acesso 2026-12-03.
- **S174** — **ISO 22400‑2:2014 — Automation systems and integration — Key performance indicators (KPIs) for manufacturing operations management — Part 2: Definitions and descriptions** — ISO. https://www.iso.org/standard/54497.html (preview: https://preview.sist.si/sist-preview/54497/10e33d2a34c144558b5e3024ee5e1cb0/ISO-22400-2-2014.pdf) — acesso 2026-12-03. *(Quality ratio = GQ/PQ; Anexo B: cálculo alternativo de OEE por modelo de perdas.)* Complemento: **ISO 22400‑1:2014** (overview/terminologia) https://www.iso.org/standard/56847.html — acesso 2026-12-03.
- **S175** — **Integrated modeling of "soft" and "hard" variables in manufacturing** — Mohamed Afy‑Shararah, Konstantinos Salonitis — *The International Journal of Advanced Manufacturing Technology* 122(11‑12):4259‑4265, 2022. DOI 10.1007/s00170-022-09872-z — acesso 2026-12-03. *(Variáveis suaves — treino, absenteísmo — com KPIs de shopfloor.)*
- **S176** — **System Reliability, Availability, and Maintainability** — SEBoK (Systems Engineering Body of Knowledge). https://sebokwiki.org/wiki/System_Reliability,_Availability,_and_Maintainability — acesso 2026-12-03. Complemento: NASA, **Availability** (extapps.ksc.nasa.gov/Reliability/Documents/Availability_What_is_it.pdf) — acesso 2026-12-03. *(A = MTBF/(MTBF+MTTR).)*
- **S177** — **Chaos Engineering for Enhanced Resilience of Cyber‑Physical Systems** — C. Konstantinou, P. Esteves‑Verissimo (KAUST), arXiv:2106.14962v2, 2021. https://arxiv.org/html/2106.14962v2 — acesso 2026-12-03.
- **S178** — **Using Common Random Numbers and Control Variates in Multiple‑Comparison Procedures** — Wei‑Ning Yang, Barry L. Nelson — *Operations Research* 39(4):583‑591, 1991. DOI 10.1287/opre.39.4.583 — acesso 2026-12-03.
- **S179** — **Comparing System Configurations** (slides, cap. 5) — José P. S. Rossetti (KSL book). https://rossetti.github.io/KSLBook/slides/ch05/03-ComparingSystems.html — acesso 2026-12-03. *(CRN; D_j = X1j − X2j; CI paired‑t; "indifference zone" para significância prática.)* Complemento didático: Law, **11. Output Analysis for a Single Model** e **12. Comparison and Evaluation of Alternative System Designs** (slides, TU Berlin) — https://www.mi.fu-berlin.de/inf/groups/ag-tech/intern/19540-V-Simulation/11_Output_Analysis_for_a_Single_Model.pdf — acesso 2026-12-03.
- **S180** — **Using Common Random Numbers in Health Care Cost‑Effectiveness Simulation Modeling** — *Value in Health* (PMC3725537). https://www.ncbi.nlm.nih.gov/pmc/articles/3725537 — acesso 2026-12-03. *(Premissa: simulação de coorte em saúde; uso pleno de CRN → 93,6% de redução de variância vs. sem CRN.)*
- **S181** — **How to Find Your Production Bottleneck: Starved vs Blocked** — ReliaSim (ChiAha). https://reliasim.com/guides/find-production-bottleneck.html — acesso 2026-12-03.
- **S182** — **Downtime Reason Codes for OEE and TPM: A 38‑Code Library** — MaintWiz. https://www.maintwiz.com/tpm/downtime-reason-codes/ — acesso 2026-12-03. *(MS‑01 "Jam or blockage cleared by operator" → Performance loss / minor stops / unplanned.)* Complemento: **Downtime Reason Codes: The Standard List & How to Use Them** — TEEPTRAK. https://teeptrak.com/en/downtime-reason-codes/ — acesso 2026-12-03.
- **S183** — **OEE: Definition, Formula, & Benefits** — Vorne Industries. https://www.vorne.com/learn/key-concepts/oee/ — acesso 2026-12-03. *(OEE = Availability × Performance × Quality.)*
- **S184** — **Robust Decision Making (RDM)** — R. J. Lempert, in *Decision Making under Deep Uncertainty*, Springer, pp. 23‑51, 2019. DOI 10.1007/978-3-030-05252-2_2 (open access) — acesso 2026-12-03.
- **S185** — **Introducing Robustness in Multi‑Objective Optimization** — Kalyanmoy Deb, Amrit Pratap (com A. Jain), *Evolutionary Computation* 14(4), 2006. https://www.egr.msu.edu/~kdeb/OAI/papers/evco.2006.14.4.pdf — acesso 2026-12-03.
- **S186** — **Fault injection in production** — John Allspaw — *Communications of the ACM* 55(10), 2012. DOI 10.1145/2347736.2347751 — acesso 2026-12-03.
- **S187** — **Toyota Production System — Vision & Philosophy (jidoka)** — Toyota Motor Corporation. https://global.toyota/en/company/vision-and-philosophy/production-system/ — acesso 2026-12-03. Complemento: **What is Andon & Line‑Stop Authority** — TEEPTRAK. https://teeptrak.com/en/andon-2026/ — acesso 2026-12-03.
- **S188** — **Chaos Engineering Upgraded** / **ChAP: Chaos Automation Platform** — Netflix TechBlog. https://netflixtechblog.com/chaos-engineering-upgraded-878d341f15fa e https://netflixtechblog.com/chap-chaos-automation-platform-53e6d528371f — acesso 2026-12-03.
- **S189** — **ISO 22514‑7:2012 — Statistical methods in process management — Part 7: Capability of measurement processes** (preview). https://preview.sist.si/sist-preview/54077/afce4a88c7c9439e891f35d7d06a45e7/ISO-22514-7-2012.pdf — acesso 2026-12-03.
- **S190** — **Some Characteristics of One Type of High Reliability Organization** — Emily S. Roberts — *Human Factors* 1(1):160‑176, 1990 (index/record: https://ideas.repec.org/a/inm/ororsc/v1y1990i2p160-176.html) — acesso 2026-12-03.
- **S191** — **Simulation model to analyze the impact of work on absenteeism** — Lucas et al., *Human Factors and Ergonomics in Manufacturing & Service Industries* 34(6):601‑617, 2024. https://onlinelibrary.wiley.com/doi/full/10.1002/hfm.21052 — acesso 2026-12-03. ---


**Fontes secundárias de preço** (mirror de uma *price-list* da AnyLogic em Scribd; SoftwareSuggest; G2; stackpicked) existem, mas **nenhum preço oficial foi confirmado** e nenhum destes valores é usado como facto neste dossiê.
