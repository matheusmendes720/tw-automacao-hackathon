# O modelo lógico, o desenho do sistema e o orçamento por cenário

## TL;DR

Este documento faz a passagem do **número** ao **desenho**: o que o sistema tem de
saber (modelo lógico), que módulos e que arestas o compõem (modelo conceptual), que
stack é a de melhor ajuste, e — a pergunta que decide — **quanto custa cada
arquitetura e quanto devolve**.

**O resultado:** a arquitetura **A2** (produto de dados: registo offline-first, fila por
capacidade, calendário de capacidade e promessa com causa) é o ponto de equilíbrio.
Custa **R$ 5.400** de construção própria por cima dos escopos e devolve
**R$ 157.335,43** de VPL, com payback em **6,5** meses. O passo de **A1 para A2** vale
**1,266** de VPL por real investido. O passo de **A2 para A3** é **negativo em caixa**
(−R$ 41.356,63 de VPL incremental contra +R$ 52.310,58 de custo): A3 só faz sentido
quando a capacidade que liberta tiver preço — e o preço é a lacuna M2.

Três axiomas que o desenho respeita, e que já estão decididos no repositório:
**offline-first** (o registo nunca depende da rede), **a base de dados é relacional e
bem relacionada** (a informação não volta atrás), e **o servidor é um gatilho
operacional, não uma decisão financeira** (K6 > 1).

---

## 1. As três famílias de identificadores (e porque é que este documento as separa)

Antes de qualquer desenho: três famílias usam rótulos parecidos e **não são a mesma
coisa**. Confundi-las é o erro de leitura mais provável deste repositório.

| Família | O que identifica | Dono |
|---|---|---|
| **E0–E4** | os **escopos de implantação** (o que se compra, por ordem) | `solucao/viabilidade-sistema` |
| **E1–E6** | os **elos da cadeia de valor** (o dinheiro e a alavanca) | `solucao/blueprint` |
| **E1–E4** | as **esperas entre áreas** (o tempo que ninguém escreve) | `solucao/observabilidade` |
| **M01–M06** | os **modos de falha** observáveis | `solucao/observabilidade` |
| **O1–O6** | os **pontos de optimização** | `solucao/observabilidade` |
| **A1–A3** | as **arquitecturas** possíveis do produto (este documento) | este documento |

## 2. O modelo lógico: o que o sistema tem de saber

O sistema existe para responder a três perguntas que hoje ninguém responde por escrito:
quanto tempo leva um skid, o que está a atrasar a data prometida, e o que fica por
resolver quando o skid sai da bancada.

### 2.1 As entidades

O repositório já tem um catálogo de dados sintéticos com seis tabelas e chaves bem
definidas (`docs/datasets/`). A base relacional do produto é essa estrutura, levada a
tabela viva:

| Entidade | Chave | Para que serve | Vem de |
|---|---|---|---|
| **ordem** | `order_id` | a fila de trabalho; uma OS, um skid | `ordens.csv` |
| **kit** | `order_id` + item | o que precisa estar disponível antes de a ordem entrar na fila | `ordens.csv` |
| **equipamento** | `modelo` + revisão | o roteiro por modelo, com a revisão que lhe é aplicável | `tempos_padrao.csv` |
| **etapa** | `modelo` + revisão + etapa | o tempo-padrão de cada etapa do roteiro | `tempos_padrao.csv` |
| **apontamento** | `order_id` + etapa + equipa | o que se fez, com horas, esperas e retrabalho | `apontamentos.csv` |
| **capacidade** | `data` + equipa | as horas disponíveis por dia e por janela | `capacidade.csv` |
| **material** | `sku` | o insumo, a quantidade e a reserva | `materiais.csv` |
| **instalação** | `order_id` + `cliente` | o arranque no site e o histórico da garantia | `instalacoes.csv` |

As relações que o desenho garante: uma **ordem** tem um **equipamento** (com revisão
fixa, RN-05), many **apontamentos** por etapa, uma **promessa** com causa e revisão
(RN-04), e uma **instalação** que fecha a cadeia com o histórico que a garantia
invoca.

### 2.2 As seis regras que o sistema não pode violar

As regras RN-01 a RN-06 são a norma do módulo de PCP (`solucao/requisitos-pcp`) e já
estão escritas. O desenho do sistema limita-se a honrá-las — nenhuma vista nova as
reescreve:

- **RN-01** — o kit confirmado é condição de entrada na fila; enquanto houver pendência,
  a ordem fica fora da fila e **sem previsão**.
- **RN-02** — a fila ordena-se pela sequência de entrada; confirmar o kit recalcula as
  datas seguintes.
- **RN-03** — carga e capacidade em horas-homem; a data estimada é o primeiro dia em que
  a capacidade acumulada cobre as horas restantes; se a carga ultrapassar a janela, o
  sistema diz **Sem capacidade na janela**.
- **RN-04** — mudar a data estimada obriga a reavaliar o planejamento; o prazo
  comprometido só muda com registo explícito da revisão.
- **RN-05** — a ordem fica presa à revisão do roteiro com que foi aberta.
- **RN-06** — os apontamentos distinguem horas trabalhadas, esperas e retrabalho; os
  indicadores usam as horas registadas, não as estimadas.

### 2.3 A regra que decide o desenho inteiro

A **fase zero** (80 horas, 2 meses) existe porque hoje **não há medição**: os 34,5 h
por skid são um modelo de tempo-padrão, não uma medição. O sistema nasce da
instrumentação, não do software — e o desenho tem de mede-lo primeiro.

## 3. O modelo conceptual: os módulos e as arestas

### 3.1 Quatro módulos, um por decisão

| Módulo | Que decisão habilita | Dados que exige | Escopo |
|---|---|---|---|
| **Registo** | o que foi feito, com horas, esperas e causa | apontamentos, equipas | E0 |
| **Tempo-padrão** | quanto tempo leva um skid, medido | etapas, modelos, revisões | E0 |
| **Capacidade e promessa** | que data prometer, e com que risco | capacidade, ordens, alocações | E1 |
| **Expedição e qualidade** | o que se entrega e com que garantia | aceite por etapa, NCR, instalações | E2 |

Cada módulo é uma função pura sobre dados (princípio 3 do design system do
repositório): a interface é função do estado, e o estado é função do registo.

### 3.2 As cinco arestas de informação — o custo invisível

O diagrama da engenharia reversa mostra **cinco arestas de informação** na cadeia, e
cada ida e volta **custa um dia que ninguém escreve**:

| O que acontece na aresta | O que custa | O que está a falhar |
|---|---|---|
| O almoxarifado diz que o item mudou | 1 dia | ninguém escreve a mudança, ou escreve-a num papel que se perde |
| O planejamento confirma a ordem | 1 dia | a data prometida não tem base de capacidade |
| A montagem devolve o resultado | 1 dia | o retrabalho volta sem causa registada |
| O gestor comunica a data ao cliente | 1 dia | a promessa é feita com a informação que existe, não com a que devia |
| O cliente confirma a aceitação | 1 dia | a garantia fica em papel, sem histórico |

[inferencia] Cinco arestas × um dia = a mesma pessoa a reconstruir, cinco vezes por
ordem. **Nenhuma peça de software resolve isto por si só**: resolve-se registando a
aresta. E é por isso que a decisão de arquitectura não é a de escolher a melhor
tecnologia, mas a de decidir **onde o registo acontece e quem o escreve**.

### 3.3 A base de dados relacional e a auto-evolução

A base é **relacional e bem relacionada** — uma ordem, um roteiro, um registo por
etapa — porque as cinco arestas só se fecham se o registo for consultável por
relações e não por folhas soltas. Três consequências de desenho:

1. **O histórico é a base, não o subproduto.** Cada revisão de roteiro, cada apontamento
   e cada não conformidade guarda a versão; o modo de consulta responde "o que
   aconteceu a esta ordem" sem reconstruir nada.
2. **O modelo evolui por migração, não por arranjo.** Como o registo é relacional,
   acrescentar uma coluna é uma migração versionada — e o motor de planar continua a
   ler a mesma coisa.
3. **A documentação periódica sai do registo, não da memória.** O que a operação já
   mede (tempo-padrão, esperas, causas de retrabalho) é o que a revisão trimestral do
   método lê. É o elo E6 da cadeia — o único que cresce com o tempo.

## 4. A stack de melhor ajuste

### 4.1 O que já está decidido e não se redesenha

O módulo de PCP tem stack decidida: **React + Vite + TypeScript + Vitest +
shadcn/ui**, em `apps/pcp`. O protótipo do produto de dados em `prototypes/plano/` é
HTML, CSS e JS sem dependências, com seis vistas e trinta e cinco widgets. O design
system do repositório fixa os princípios: offline-first absoluto, grelha mobile-first,
componentes como funções puras, acessibilidade nativa, contrato de dados visível e
zero dependências de runtime.

### 4.2 O que o dossiê de interoperabilidade acrescenta — e quando

O dossiê (`docs/pesquisa/arquitetura-interoperabilidade.md`) dá a resposta para
quem perguntar "e a nuvem?": **OPC UA na borda** para falar com os CLPs, **MQTT com
Sparkplug B** como *Unified Namespace*, **ISA-95** para as fronteiras de nível, e
**TimescaleDB** se for preciso SQL com contexto de negócio. Tudo isso é o **nível
L3/L4** — e o PAUTA, no seu desenho actual, é um **L2/L3 de oficina**.

[inferencia] A ordem correcta é a que o dossiê e o estudo de sistema concordam: **o
nível de L3 sem medição é Fiction**. Nenhuma peça de interoperabilidade entra antes de
o tempo-padrão estar medido, porque a integração sem registo é um protocolo bonito a
trocar dados que ninguém tem.

### 4.3 A regra do servidor

O servidor não é uma decisão de arquitectura inicial, é um **gatilho operacional**:
K6 (pessoas a marcar registo) acima de 1. Aí entra o plano gerido de 4 vCPU / 8 GB a
R$ 499,00 por mês (com backup, firewall e monitorização incluídos) e, com uma segunda
unidade, o de 2 × 4 vCPU a R$ 998,00. Antes disso, o offline-first é o que torna a
infraestrutura desnecessária — e isso é uma decisão de arquitectura, não uma
poupança.

## 5. O orçamento e o retorno por cenário

Três arquitecturas, do mínimo ao máximo. O que muda entre elas é **o que cada uma
compra em decisão** — não a tecnologia.

### 5.1 A1 — Oficina offline

Método escrito e registo na bancada, sem servidor: fichas e checklists reutilizáveis,
registo local por ordem, exportação CSV para análise.

- **Custo próprio:** 40 horas (**R$ 1.800**) por cima dos escopos; **R$ 0** de
  infraestrutura.
- **Compra:** o tempo-padrão medido e o registo do que se faz (escopo E0).
- **Resolve:** M01 (lista de insumos) e M02 (retrabalho por falta de material).
- **Decisão que habilita:** quanto tempo leva um skid — medido, não estimado.
- **Retorno:** VPL **R$ 142.376,70**, payback **4,6** meses (**4,7** descontado),
  custo acumulado descontado **R$ 15.844,38**, capacidade liberada **154,28** skids.

### 5.2 A2 — Produto de dados

O painel de oficina: registo offline-first, fila por capacidade (RN-01 a RN-06),
calendário de capacidade, data prometida com causa; servidor só quando K6 > 1.

- **Custo próprio:** 120 horas (**R$ 5.400**); **R$ 0** de infraestrutura no arranque.
- **Compra:** a promessa de data com base em capacidade e a alocação visível (E0 + E1).
- **Resolve:** M03 (alocação externa) e M06 (promessa sem base de capacidade).
- **Decisão que habilita:** que data prometer, a que cliente, e com que risco.
- **Retorno:** VPL **R$ 157.335,43**, payback **6,5** meses (**6,7** descontado),
  custo acumulado descontado **R$ 27.662,07**, capacidade liberada **190,95** skids.

### 5.3 A3 — Múltiplas unidades

Qualidade, fluxo físico, servidor e interoperabilidade: base relacional por unidade,
aceite por etapa e NCR, medição das quatro esperas, servidor com backup e telemetria,
OPC UA na borda e MQTT/Sparkplug B, pontes para ERP (L4 da ISA-95).

- **Custo próprio:** 240 horas (**R$ 10.800**) mais **R$ 998** por mês de servidor —
  **R$ 59.880** em 60 meses.
- **Compra:** o histórico que sustenta a garantia, o fluxo físico e a ponte com o ERP
  (E0 a E4).
- **Resolve:** M04 (não conformidade com causa), M05 (expedição sem histórico) e as
  quatro esperas.
- **Decisão que habilita:** onde re-layout e onde automatizar, com o custo do registo.
- **Retorno:** VPL **R$ 115.978,80**, payback **10,3** meses (**10,8** descontado),
  custo acumulado descontado **R$ 79.972,65**, capacidade liberada **224,85** skids.

### 5.4 A reconciliação com o estudo de sistema

A1 é o escopo E0 do estudo de viabilidade (VPL **R$ 144.152,05**) menos as 40 horas de
arquitectura própria: a diferença é exactamente o custo descontado dessas horas. É a
prova de que a arquitectura não inventa valor — **desconta-o**.

## 6. O incremental: onde está o passo certo

| Passo | VPL incremental | Custo incremental | Retorno por real | Capacidade adicional |
|---|---|---|---|---|
| A1 → A2 | **+R$ 14.958,73** | R$ 11.817,69 | **1,266** | 36,67 skids |
| A2 → A3 | **−R$ 41.356,63** | R$ 52.310,58 | **negativo** | 33,90 skids |

[inferencia] **A2 é o passo certo.** De A1 para A2, cada real investido traz R$ 1,266
de valor esperado e 36,67 skids de capacidade liberada — é o passo que fecha a promessa
de data, que é o que o cliente compra. De A2 para A3, o retorno em caixa é negativo: a
capacidade que A3 liberta (33,90 skids) **não se paga sozinha**. O que a torna
pagável é o **preço por skid** — R$ 140,10 em E3, o limiar de equilíbrio que o estudo
de sistema calculou. Até esse preço existir, A3 é uma opção, não um investimento.

E há uma segunda condição, mais barata: A3 só faz sentido **quando há uma segunda
unidade a integrar**. Com uma só, a capacidade liberada é teoria.

## 7. O roadmap com as medições e a progressão da tecnologia

O roadmap do estudo de mercado (cinco anos, com portão de medição em cada ano) e o
plano de observabilidade (os KPI, os limiares e as cadências) desenham-se juntos. O
que muda aqui é a **coluna da tecnologia**, que só entra quando a medição a justifica:

| Ano | Escopo | Medição que abre a porta | Tecnologia que só entra depois |
|---|---|---|---|
| 1 | E0 | tempo real por skid medido em dois sites | nenhuma: o registo é em papel e ficheiro |
| 2 | E1 | promessa cumprida em 95% das ordens | servidor gerido (I2) quando K6 > 1 |
| 3 | E2 | média das quatro esperas por área | nada ainda: primeiro o registo |
| 4 | E3 | volume sustentado acima do tecto actual | **celula robotizada** ou ERP, pelo portão de volume |
| 5 | E4 | margem por cliente acima do custo de servir, em três clientes seguidos | **segunda unidade**, OPC UA e pontes para ERP |

A regra que atravessa a tabela: **nenhuma tecnologia entra antes da medição que a
justifica.** É a mesma ordem que o portão de volume do estudo já usava (célula
robotizada a partir do volume sustentado, não do volume desejado).

## 8. O caminho recomendado

1. **Instrumentar antes de construir** — a fase zero (80 h, 2 meses) e a cronometragem
   (lacuna M1) são o primeiro produto. Sem elas, o óptimo do mercado é uma faixa.
2. **A1 como mínimo vendorizável** — o registo offline e o método escrito são o que se
   vende a um segundo cliente; não precisam de servidor nem de equipa de software.
3. **A2 como produto** — é o passo com retorno de 1,266 e o que habilita a promessa de
   data, que é a promessa que o cliente compra.
4. **A3 por gatilho, nunca por calendarização** — entra com a segunda unidade, com o
   preço por skid fechado, ou com o ERP pedido pelo cliente. Antes disso, custaria
   −R$ 41.356,63.
5. **A documentação periódica como funcionalidade** — a revisão trimestral do método
   lê o registo; é o que impede que o programa se degrade (o custo que cresce sem
   quem decide é o elo E6).

## 9. Riscos

| Risco | Como aparece | Contra-medida |
|---|---|---|
| A medição não confirma a poupança | lacuna M1: 8 h em vez de 11,3 | a fase zero vem antes de tudo; o cenário da cronometragem já está no modelo |
| O registo fica na prática e não no sistema | cinco arestas × um dia | o desenho obriga o registo por ordem e por etapa; sem registo, o KPI não tem denominador |
| O servidor chega antes do registo | pressa de "ser moderno" | o gatilho é operacional (K6 > 1), não orçamentário |
| A capacidade liberada não se paga | E3 e E4 com VPL negativo | o limiar de equilíbrio é um preço que o dono tem de fixar |
| A base relacional fica rígida | as entidades mudam com a operação | migrações versionadas; o registo é append-only por ordem |

## 10. Lacunas de coleta

1. **O preço por skid (M2)** — sem ele, A3 é uma opção e a capacidade liberada não
   tem valor declarado.
2. **As quatro esperas entre áreas** — sem baseline, o escopo E3 é um plano, não uma
   decisão.
3. **A duração real da fase zero** — 80 h é uma estimativa da equipa, não um
   registo de horas de alguém que o fez.
4. **O custo de servir por cliente** — a premissa de R$ 1.200 por ano é uma
   estimativa; o custo real de servir um segundo cliente não é o de servir o
   primeiro.
5. **A migração do registo em papel para o relacional** — não há medição de quanto
   tempo o registo estruturado acrescenta por etapa.

## 11. O que fica por decidir

1. **A2 é a arquitectura de partida?** (a recomendação deste documento)
2. **O preço por skid** que torna A3 pagável.
3. **A segunda unidade** — quando existe, A3 deixa de ser opção.
4. **O que entra no primeiro incremento do produto**: o registo (E0) ou também a
   promessa (E1).

## 12. As views (o passo seguinte)

Este documento fecha o **modelo lógico e conceptual**. As **views** — as quatro
leituras visuais do modelo — são o passo seguinte e ficam para o PR seguinte:

1. **Mercado** — a curva do TAM/SAM/SOM e o cruzamento das duas lentes.
2. **Risco × retorno** — o valor esperado por escopo e por perfil de risco.
3. **Preço** — a curva do óptimo bayesiano, com o pico e a separação do escopo.
4. **Arquitectura e roadmap** — o orçamento por cenário e os portões de medição.

As views saem do mesmo `resultados.json` que os documentos leem — nenhum número
novo, nenhuma fonte nova.

## Sources

- Regras do módulo de PCP (RN-01 a RN-06) e requisitos: `docs/solucao/requisitos-pcp.md`.
- Catálogo dos seis CSV e as convenções: `docs/datasets/dataset-catalog.md`.
- Design system dos artefactos: `docs/knowledge-base/artifact-design-system.md`.
- Spec do protótipo do produto de dados: `prototypes/plano/product.md`.
- Dossiê de interoperabilidade (OPC UA, MQTT/Sparkplug B, ISA-95, TimescaleDB):
  `docs/pesquisa/arquitetura-interoperabilidade.md`.
- Os números do motor: `docs/solucao/modelo/` (fonte: `premissas.csv`).
