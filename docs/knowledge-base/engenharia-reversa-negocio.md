# Engenharia Reversa do Negócio — TW Automação

> Peça 1 de 2 pedidas para a visita técnica. A peça 2 é o protótipo do produto de dados
> (`prototypes/plano/`). Este documento reconstrói como a TW ganha dinheiro hoje, onde o
> processo perde-se e que decisões ficam sem base — para que a conversa com o mentor não
> comece a descobrir o processo a partir do zero.

## TL;DR

A TW Automação não perde dinheiro por montar skids de forma artesanal: **perde por não saber,
a tempo, quando entrega**. A cadeia de valor tem onze nós e três passagens onde a informação
se perde — a lista de insumos, a conferência de kit e a alocação de equipa — e nenhuma delas
deixa registo. Daí nascem três sintomas que o gestor absorve: prazo adivinhado, retrabalho
sem causa e stock parado.

O processo real já está escrito no repositório: o **roteiro R1 do skid de incêndio** (8 etapas,
24 h de referência) e a revisão R2, com áreas responsáveis, materiais, checklists e passagens.
O que falta é a medição: **não há uma única hora registada da operação real**. Por isso este
documento separa rigidamente o que é `[observado]` no repositório, o que é `[inferência]` da
cadeia e o que é `[estimativa]` — e termina em 12 perguntas que só a visita técnica fecha.

---

## 1. Objeto, método e limites

### 1.1 O que se reconstrói

Engenharia reversa aqui não é desenhar a empresa como ela deveria ser. É reconstruir, a partir do
que está escrito e do que se observa, **o processo que efectivamente corre** — para depois
apontar onde ele se perde e que decisão gerencial fica bloqueada por isso.

### 1.2 De onde vem a evidência

| Fonte interna | O que dá | Estado |
| --- | --- | --- |
| `docs/desafio/brief.md` | o texto da TW, as restrições e os comportamentos que o protótipo tem de mostrar | [observado] |
| `docs/diagnostico-fluxo-montagem.md` | o VSM do estado atual e o que observar na visita | [observado] |
| `docs/solucao/requisitos-pcp.md` | RN-01 a RN-06, RF-01 a RF-09, RNF-01 a RNF-05 | [observado] |
| `apps/pcp/src/mockRouting.ts` | o roteiro real: R1/R2 do skid de incêndio, R1 do painel de comando | [observado] |
| `apps/pcp/src/production.ts` | o motor de previsão (FIFO por capacidade acumulada) | [observado] |
| `docs/knowledge-base/evidencia-base.md` | 204 citações verificadas linha a linha, 19 ficheiros-fonte | [observado] |
| `docs/pesquisa/casos-instalacao-skids-brasil.md` | 24 fontes públicas: termos de referência, NRs, comissionamento | [observado] |

### 1.3 O que este documento não faz

- **Não mede a TW.** Não há cronometragem, nem volume real, nem linha de base de tempos.
- **Não usa `docs/privado/`.** O material da apresentação da TW é sigiloso (item 5.1.f) e não é
  resumido nem parafraseado aqui.
- **Não inventa tempo de espera.** Onde o processo tem um ponto de espera, está escrito
  *por medir* — e o ponto exacto está na tabela 4.
- **Não escolhe stack.** É análise de negócio e modelo de dados; o desenho de software está em
  `prototypes/plano/product.md`.

---

## 2. A cadeia reconstruída

Onze nós, do fornecedor ao cliente final. A tabela indica o dono, o que flui e onde a informação
se degrada.

| # | Nó | Dono | O que flui | Onde a informação se perde |
| --- | --- | --- | --- | --- |
| 1 | Fornecedor | fora da TW | motores, bombas, instrumentação, chapa, perfil | lead time real vive na cabeça de quem telefonou |
| 2 | Compras e almoxarifado | TW | encomenda, item, prazo | **M01** — a lista de insumos de cada modelo não tem dono nem versão |
| 3 | Conferência de kit | almoxarifado | kit conferido | **M02** — a conferência acontece tarde ou não acontece |
| 4 | Fabricação mecânica | oficina | estrutura, manifolds | espera por material e por bancada |
| 5 | Montagem mecânica | oficina | bombas, motores, interligações | **M03** — equipa alocada a serviço externo |
| 6 | Montagem elétrica | oficina | painéis, cablagem | entrada e saída do quadro sem critério de aceite escrito |
| 7 | Acabamento | oficina | pintura, identificação | idem |
| 8 | Testes e supervisão | supervisão | relatório de ensaios | **M04** — a não conformidade volta à montagem sem causa registada |
| 9 | Expedição | TW | equipamento, livro de garantia | garantia em papel, sem histórico |
| 10 | Transporte e instalação no site | TW ou cliente | equipamento instalado | **M05** — a promessa termina na doca, não no site |
| 11 | Cliente final | cliente | conjunto em operação | **M06** — o cliente não sabe a data; soube-se na TW |

A **cadeia de informação** corre ao contrário e mais devagar: o cliente pergunta, o gestor pergunta
ao almoxarifado, o almoxarifado pergunta à oficina, a oficina responde caso a caso. Cada volta
custa um dia e ninguém a escreve.

> Esta cadeia está desenhada em `docs/knowledge-base/diagramas.html` (vista "Cadeia de valor"),
> com os pontos de ruído numerados como na tabela 4.

---

## 3. O processo modelado

O roteiro do skid de incêndio é a única coisa próxima do real que temos: um procedimento padrão de
fabricação, montagem e teste final, transcrito para código em `apps/pcp/src/mockRouting.ts`.

| Código | Etapa | Área | h (R1) | h (R2) | Insumos |
| --- | --- | --- | --- | --- | --- |
| KIT | Preparação e conferência dos materiais | Almoxarifado | 3 | 3 | — |
| BASE | Estrutura e sobrebases | Fabricação mecânica | 4 | 4 | EST-BASE, EST-PERFIL |
| MAN | Fabricação dos manifolds de sucção e recalque | Fabricação mecânica | 4 | 4 | MAN-TUBO, MAN-CONEXAO |
| BOMBAS | Instalação das bombas e motores | Montagem mecânica | 4 | **3** | BOM-DIESEL, BOM-ELETRICA, BOM-JOCKEY, BOM-MOTOR, BOM-FIXADOR |
| HID | Interligações hidráulicas e suportes | Montagem mecânica | 3 | 3 | HID-VALVULA, HID-FLANGE, HID-MANGOTE, HID-PERFIL |
| ELET | Painéis de comando e interligações elétricas | Montagem elétrica | 2 | 2 | ELE-PAINEL, ELE-PRENSA, ELE-CABO, ELE-TERMINAL, ELE-PRESSOSTATO, ELE-MANOMETRO |
| ACAB | Pintura e acabamento | Acabamento | 1 | 1 | ACA-PROTECAO |
| TESTES | Inspeção, testes e liberação final | Testes e supervisão | 3 | 3 | — |
| | **Soma** | | **24** | **23** | |

O painel de comando (`PNL-01`, revisão R1) tem 3 etapas e 12 h: SEP (2 h), MONP (8 h), CONP (2 h).

### 3.1 O que o roteiro já resolve

- **A passagem está escrita.** Cada etapa declara o que tem de estar pronto e conferido para a
  seguinte (`handoff`). É a forma de tirar a fiscalização do ponto do caminho.
- **A revisão é explícita.** R1 → R2 é um número, não um "ficou diferente". É a base para
  histórico de alteração e para o custo atrelado ao equipamento.
- **O custo é calculável.** 24 h de referência × valor da hora é o custo atrelado ao skid — um
  dos cinco benefícios que o brief pede ("mostrar o custo atrelado ao equipamento").

### 3.2 O que o roteiro não resolve

- **Não há tempos reais.** As 24 h são horas de referência do procedimento, não medições.
  [observado] a estrutura; [estimativa] o valor.
- **Não há variabilidade.** O roteiro é determinístico; a obra real tem variabilidade por modelo,
  por lote e por equip. [inferência]
- **Não modela a espera.** As passagens entre áreas são o ponto de espera — e o tempo de espera
  é desconhecido. [estimativa] por medir.
- **Só cobre dois tipos de equipamento.** O resto da carteira (quadros, quadros de comando com
  CLP/inversores/IHM, skids de dosagem) não tem roteiro.

---

## 4. Catálogo de modos de falha

Cada modo de falha tem um gatilho, um ponto na cadeia, um efeito, um sinal que se vê na oficina,
a regra que o mitiga e o que a visita tem de medir. **Nenhum destes tempos está medido** — o que
se escreve é o mecanismo, não a magnitude.

| # | Modo de falha | Gatilho | Onde | Efeito | Sinal observável | Regra que o mitiga | O que medir |
| --- | --- | --- | --- | --- | --- | --- | --- |
| M01 | Lista de insumos desatualizada | revisão do modelo não chega a quem compra | nó 2 | item errado ou em falta na bancada | compra urgente | RF-04 (modelo + revisão) | quantas revisões existem e quem as aplica |
| M02 | Conferência de kit tardia ou inexistente | montagem começa sem conferência | nós 3 → 4 | hora-homem em espera, retrabalho de montagem | montador para a meio | RN-01 | % de ordens que começam sem kit conferido |
| M03 | Equipa alocada a serviço externo | serviço externo sem aviso ao planejamento | nó 5 | data prometida escorrega sem aviso | fila parada sem motivo registado | RF-07 (calendário de capacidade) | horas por mês alocadas fora e quem decide |
| M04 | Retrabalho depois do teste | não conformidade sem causa | nó 8 → 5 | retrabalho, custo escondido | folha de ensaio com "ajustar" | RF-06 (motivo de retrabalho) | nº de retrabalhos por skid e a causa |
| M05 | Promessa termina na doca | ninguém liga a entrega à instalação | nós 9 → 10 | cliente sem equipamento na data combinada | adiada a instalação | RF-08 (data comprometida vs estimativa) | janela entre pronto e instalado |
| M06 | Capacidade e materiais não conversam | cada área tem o seu registo | transversal | o gap só aparece quando já é tarde | "não sei" | RN-03 (carga vs capacidade) | volume real de horas por etapa |
| M07 | Material crítico em espera | lead time longo, compra sob encomenda | nó 1 → 2 | data impossível de cumprir | ordem parada "a aguardar" | RN-01 + lead time | lead time real por insumo crítico |
| M08 | Mudança de cliente a meio | alteração de configuração após início | nó 4 → 6 | escopo e custo derivam | retrabalho sem peça nova | RN-05 (revisão explícita) | % de ordens com alteração |
| M09 | Rotação de pessoal | equipa pequena, turnover | nó 5 | perda do know-how do processo | curva de aprendizado | roteiro por etapa | turnover e curva de aprendizado |
| M10 | Espera por bancada ou ferramenta | posto partilhado | nó 4–7 | fila com gente à espera | montador ocioso | capacidade por posto | nº de postos e filas entre etapas |
| M11 | Risco ergonómico não desenhado | tarefa feita "à moda da oficina" | nó 4–7 | lesão e afastamento | postura e alcance repetidos | normas SST/ergonomia | CFRAG com a equipe da TW |
| M12 | Rastreabilidade perdida | cada registo num sítio diferente | transversal | a decisão não é auditável | ninguém sabe quem prometeu | RF-04 + RF-08 | onde vive cada registo hoje |

### 4.1 Os três modos que custam a data

**M02, M03 e M07** são os que tiram a data ao cliente: sem kit, a encomenda não entra na fila
(RN-01); sem equipa, a fila anda mais devagar (RF-07); sem material, a data prometida é ficção.
Os restantes existem, mas não destroem a promessa — por isso são segundos na ordem de prioridade
do pitch, e primeiros na ordem de medição.

---

## 5. Onde está o valor

A cadeia de valor do modo de falha até à decisão gerencial:

```
M02 (kit tardio)          → ordem sem data            → gestor promete sem base
M03 (equipa desviada)     → fila anda mais devagar    → data escorrega em silêncio
M07 (material em espera)  → data impossível           → prazo adivinhado
M04 (retrabalho)          → custo escondido           → margem real desconhecida
                           ↓
              decisão que hoje não tem base:
              aceitar ou recusar encomenda? prometer que data? comprar que material?
              alocar quem? a que horas? revogar que prazo?
```

É esta cadeia — e não a «padronização» — que o produto de dados endereça. A padronização é uma
das entradas; a decisão é a saída.

---

## 6. Pontos de otimização

Ordenados por relação entre efeito e esforço. O efeito esperado é qualificado, porque ainda não
há medição: nenhum destes números está no repositório.

| # | Intervenção | Modo que ataca | Esforço | Efeito esperado | Como medir | Risco |
| --- | --- | --- | --- | --- | --- | --- |
| O1 | Lista de insumos por modelo **com versão e dono** | M01 | Médio (1 ficheiro por modelo) | deixa de haver compra errada por divergência | nº de divergências por revisão |desalinhamento se ninguém actualizar |
| O2 | Poka-yoke de kit: a ordem só entra na fila com kit completo | M02 | Baixo (RN-01 já está desenhado) | elimina espera de material na bancada | % de ordens sem retrabalho por falta | exige conferência real no almoxarifado |
| O3 | Calendário de capacidade com alocações externas | M03 | Baixo (RF-07) | o desvio de equipa passa a ser visível antes de prometer | desvio entre data estimada e prometida | só vale se a equipa registar as alocações |
| O4 | Registo de revisões de prazo com causa | M08, M05 | Médio (RF-08) | o prazo deixa de ser uma opinião | % de revisões com causa registada | burocracia se o registo for pesado |
| O5 | Tempos-padrão por etapa medidos (3 skids cronometrados) | M06, M09 | Baixo (1 dia de visita) | o custo atrelado ao equipamento deixa de ser estimativa | desvio entre tempo real e padrão | resistir a "é sempre assim" |
| O6 | Roteiro de modelo como cartão de trabalho | M02, M09 | Médio (2 modelos primeiro) | método deixa de depender da pessoa | curva de aprendizado por montador | o roteiro pode virar burocracia |
| O7 | Lead time real por insumo crítico | M07 | Baixo (pergunta ao almoxarifado) | o prazo deixa de prometer o que a compra não entrega | data prometida vs data possível | é o que menos se mede hoje |

**Sequência sugerida para a visita:** O5 e O7 primeiro (medição barata que fecha lacunas), O2 e O3
em seguida (regras já desenhadas, só precisam de dados), O1, O4 e O6 depois (exigem mudança de
trabalho, não só de ferramenta).

---

## 7. Modelo de sistemas

Cinco objetos, três fluxos, seis decisões.

### 7.1 Objetos

| Objeto | O que é | Quem o cria | Quem o consome |
| --- | --- | --- | --- |
| **Encomenda** | um skid ou painel pedido por um cliente, com prazo | vendas / cliente | todos |
| **Modelo + revisão** | o roteiro: etapas, materiais, tempos, checklist | engenharia | almoxarifado, oficina |
| **Kit** | o conjunto conferido e disponível da encomenda | almoxarifado | planejamento, montagem |
| **Capacidade** | as horas-homem disponíveis por dia, por pessoa | planejamento | planejamento, gestor |
| **Instalação** | o destino: onde, quando, com que equipa | comercial / TW | logistics, gestor |

### 7.2 Fluxos

- **Fluxo de material** — fornecedor → almoxarifado → posto → encomenda → instalação.
- **Fluxo de valor** — encomenda → etapas → ensaio → expedição → entrega → instalação.
- **Fluxo de informação** — lista de insumos, kit, capacidade, apontamentos, revisão de prazo.
  É o fluxo que hoje não tem dono por etapa.

### 7.3 Decisões

| # | Decisão | Quem decide | Que dado a sustenta hoje | Que dado falta |
| --- | --- | --- | --- | --- |
| D1 | Aceitar ou recusar a encomenda | dono | nada | carga vs capacidade e custo |
| D2 | Prometer que data | dono | opinião | estimativa do motor |
| D3 | Comprar ou esperar pelo material | compras | lead time de catálogo | lead time real |
| D4 | Alocar quem a que etapa | chefe de oficina | conversa | horas por etapa e por pessoa |
| D5 | Revogar ou manter o prazo | dono | nada | histórico de revisões com causa |
| D6 | Autorizar serviço externo | dono | nada | impacto na fila |

---

## 8. Modelo de dados

O protótipo (`prototypes/plano/`) consome seis conjuntos sintéticos, definidos em
`docs/datasets/dataset-catalog.md` e gerados por `docs/datasets/gerar-datasets.mjs`.

| Conjunto | Grão | Chave | Usa-se para |
| --- | --- | --- | --- |
| `ordens.csv` | encomenda | `order_id` | fila, custo atrelado, risco de prazo |
| `capacidade.csv` | pessoa × dia × turno | `date + montador + turno` | horizon de planeamento (RF-07) |
| `apontamentos.csv` | apontamento de etapa | `order_id + etapa + data` | tempo real, espera, retrabalho (RF-06) |
| `tempos_padrao.csv` | modelo × etapa | `modelo + etapa` | desvio face ao padrão (RF-09) |
| `materiais.csv` | insumo | `sku` (+ `modelo`) | BOM, cobertura de estoque, lead time |
| `instalacoes.csv` | instalação | `cliente` | destino, janela, SLA de instalação |

### 8.1 As cinco tabelas que o piloto tem de ter

1. **Encomenda** — id, cliente, modelo, revisão, horas, data de entrada, prazo prometido,
   situação do kit, estado.
2. **Roteiro (modelo + revisão)** — etapa, área responsável, horas de referência, materiais,
   checklist, passagem.
3. **Conferência de kit** — encomenda, item, quantidade necessária, quantidade disponível,
   responsável pela próxima ação.
4. **Apontamento** — encomenda, etapa, pessoa, início, fim, minutos, situação, motivo de espera.
5. **Capacidade** — data, pessoa, horas disponíveis, alocação externa, motivo.

As outras três (materiais, lead times, instalações) são tabelas de referência — entram por
importação, não por digitação.

---

## 9. Onde esta engenharia reversa pode estar errada

Este documento reconstrói o processo a partir de documentos e de um procedimento padrão. Os
riscos estão detalhados em `docs/knowledge-base/antitese.md`; os que tocam este documento são:

- **O roteiro pode não ser o processo real.** O R1 é o procedimento padrão do skid de incêndio.
  A TW pode montar de outra forma, ou o procedimento pode estar desatualizado.
  [inferência] — o próprio diagnóstico manda "usar as diferenças entre o procedimento e a
  prática como perguntas para a equipe".
- **A cadeia de valor tem 11 nós porque é o que o brief descreve.** Se a TW já tiver
  Integration ERP ou algum registo próprio, o nó 2 encolhe. [inferência]
- **Os modos de falha são plausíveis, não confirmados.** Cada M precisa de um exemplo real na
  visita antes de virar slide.
- **O valor-hora não existe ainda.** Todo o discurso de custo assenta numa premissa de R$ 78/h
  que substitui o valor real.

---

## 10. Perguntas que a visita técnica tem de fechar

Em ordem de impacto sobre o produto. O roteiro completo, com 42 perguntas por bloco, está em
`docs/visita-tecnica/perguntas-cliente.md`.

| # | Pergunta | Fecha |
| --- | --- | --- |
| Q1 | Quem prepara, altera e confere a lista de insumos de cada modelo? | M01, O1 |
| Q2 | Que percentagem das encomendas começa a montagem sem kit conferido? | M02, O2 |
| Q3 | Que horas por mês a equipa é alocada a serviço externo, e quem decide? | M03, O3 |
| Q4 | Quantas encomendas retrasam por material, e que lead time real tem cada insumo crítico? | M07, O7 |
| Q5 | Como é hoje comunicado o prazo ao cliente, e por quem? | M05, O6 |
| Q6 | Qual foi o último skid montado: quanto tempo levou cada etapa? | M06, O5 |
| Q7 | Quantas vezes um skid volta da inspeção para correção, e porquê? | M04 |
| Q8 | Quantas horas úteis produz cada montador num dia normal? | M03, O3 |
| Q9 | Qual o valor-hora bruto de um montador? | custo atrelado |
| Q10 | Onde vive hoje cada registo (ordem, kit, apontamento, garantia)? | M12, RNF-04 |
| Q11 | Há plano de mais unidades, mais linhas ou outra oficina? | escalabilidade |
| Q12 | Qual o teto de investimento aceitável sem financiamento externo? | viabilidade |

---

## 11. Referências internas

- `docs/desafio/brief.md` — o desafio como a TW o pediu.
- `docs/diagnostico-fluxo-montagem.md` — VSM do estado atual e guião de observação.
- `docs/solucao/requisitos-pcp.md` — RN-01 a RN-06 e RF-01 a RF-09.
- `docs/knowledge-base/evidencia-base.md` — a base de evidência com citações linha a linha.
- `docs/knowledge-base/antitese.md` — o espelho invertido: o que pode estar errado.
- `docs/knowledge-base/diagnostico-sintese.md` — anamnese, árvore de causas e gap AS-IS/TO-BE.
- `docs/knowledge-base/proposicoes.md` — MAC L1–L5 e os produtos de dados.
- `docs/knowledge-base/diagramas.html` — cadeia de valor, mapa de processo, árvore de causas, gap.
- `docs/pesquisa/casos-instalacao-skids-brasil.md` — 24 fontes públicas sobre instalação.
- `docs/datasets/dataset-catalog.md` — dicionário dos conjuntos sintéticos.
- `prototypes/plano/product.md` — desenho do produto de dados (peça 2).
