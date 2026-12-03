# Modelo de dados — as três teses e o que o sistema tem de registar

> **Método e produto, sem dado de cliente.** Este documento define o registo que a PAUTA precisa
> para sustentar as três teses de otimização — rastreabilidade, micro-gerenciamento e automação de
> escritório — e diz, ecrã a ecrã, o que cada uma delas passa a mostrar. Os números da operação
> real são material classificado e **não vivem neste repositório**; aqui fica a **forma**, não o
> dado. Data: 03/12/2026 · Cânon do domínio: `docs/solucao/requisitos-pcp.md` (RF-01 a RF-09,
> RNF-01 a RNF-05, RN-01 a RN-06) · Produto: `prototypes/plano/` (6 vistas) e `apps/pcp/`.

## TL;DR

- **Três teses, três sintomas do dia a dia, três lacunas de registo.** Rastreabilidade: a promessa
  de prazo não é auditável. Micro-gerenciamento: ninguém sabe onde está a encomenda.
  Automação de escritório: o gargalo do prazo é o papel, não a fábrica.
- **O registo de hoje resolve o eixo da data e não resolve os outros dois.** O protótipo tem seis
  tabelas (`orders`, `capacity`, `timesheets`, `standard_times`, `materials`,
  `installations`) e calcula a data estimada por capacidade acumulada — é o eixo do prazo.
  **Não há** ordem de serviço, nota fiscal, nota de serviço, responsável nem causa de retrabalho:
  são as cinco lacunas que as três teses apontam.
- **Nove eventos de sistema** ligam as três teses ao registo: entrada, liberação de kit, alocação,
  apontamento, espera, não-conformidade, revisão de prazo, expedição e faturamento/garantia.
- **O modelo tem duas partes: o registo vivo (o que se escreve) e a métrica (o que se lê).** Sem o
  registo, a métrica é opinião; sem a métrica, o registo é burocracia.
- **A regra que fecha a boca do sistema já está escrita na folha de cálculo do cliente** e é a
  regra mais importante de todas: *só conta o que tem evento*. É a MD-01 deste documento.

---

## 1. A pergunta que este documento responde

O produto tem duas peças e uma pergunta: **que registo é preciso escrever para que a operação de
uma fábrica de montagem sob encomenda deixe de depender de memória, de ronda e de folha de
cálculo?**

A resposta tem de ser concreta o suficiente para se programar e honesta o suficiente para não
prometer o que não existe. Por isso o documento tem três partes: as **teses** (o problema em
linguagem de operação), o **modelo** (as entidades e os eventos que as resolve) e o **mapa**
(que ecrã mostra o quê, e que KPI mede cada uma).

**O que este documento não é.** Não é um plano de implementação, não é o caso económico
(`docs/solucao/viabilidade-economica.md`) e não é o contrato de requisitos
(`docs/solucao/requisitos-pcp.md`). É o **modelo**: o desenho do registo, com as suas
relações e as suas regras.

## 2. As três teses

### 2.1 Rastreabilidade — "a promessa não é auditável"

| | |
|---|---|
| **Sintoma do dia a dia** | A encomenda foi entregue. A questionação é: *entregue a tempo?* nobody consegue responder, porque a data prevista e a data real vivem no mesmo campo, e a chave da ordem não é única. |
| **Lacuna de registo** | Não existe o registo que liga **o que foi pedido → o que foi feito → o que saiu → o que foi faturado → o que está garantido**. As referências (OS, NF, nota de serviço) existem em papel e em colunas de texto, não em chaves. |
| **O que a PAUTA regista** | `ordem_servico` → `apontamento_etapa` → `laudo` / `nao_conformidade` → `expedicao` → `nota_fiscal` / `ocorrencia_garantia`, cada um com autor, data e estado. |
| **KPI** | Desvio de promessa (prometida − estimada), taxa de entrega com laudo, e fração da cadeia com referência completa. |
| **Ecrã** | *Fila & Prazos* (colunas de promessa e estimativa), *Custo & Orçamento* (custo atrelado com o estado da entrega). |

### 2.2 Micro-gerenciamento — "ninguém sabe onde está a encomenda"

| | |
|---|---|
| **Sintoma do dia a dia** | O cliente pergunta onde está a encomenda. A resposta exige perguntar a alguém, que vai a uma folha de cálculo, que tem estado escrito em texto livre. Às vezes o responsável não existe — a encomenda entrou na fila sem dono. |
| **Lacuna de registo** | Não existe **quem** está em quê, **quando**, e **porquê** a decisão mudou. As pessoas são texto livre (a mesma pessoa com três grafias), a capacidade é a cabeça do gestor, e a revisão de prazo não fica registada. |
| **O que a PAUTA regista** | `usuario` (pessoa, papel, turno), `capacidade_dia`, `alocacao_capacidade` (com motivo), `evento_revisao` (gatilho, data anterior, data nova, autorizador). |
| **KPI** | Ocupação da capacidade, fila por responsável, idade da encomenda sem atualização, e tempo entre a revisão de prazo e o pedido de aprovação. |
| **Ecrã** | *Painel* (carga × capacidade, ledger dia a dia, decisões pendentes ao lado do gráfico), *Fila & Prazos* (responsável e etapa atual por encomenda). |

### 2.3 Automação de escritório — "o gargalo do prazo é o papel"

| | |
|---|---|
| **Sintoma do dia a dia** | A mesma encomenda vira quatro ordens de produção porque o cliente quer receber em partes; o estoque é corrigido à mão; a nota de serviço é emitida sem as fotos; o dashboard é atualizado à mão todas as semanas. |
| **Lacuna de registo** | O que o escritório faz não é registado como evento — é **texto dentro de uma célula**. Não há movimento de estoque, não há estado de faturamento, não há fração de encomenda, não há motivo de retrabalho. |
| **O que a PAUTA regista** | `movimento_estoque` (entrada e saída com OS), `item_ordem` (separação de kit por responsável), a **fração** como entidade ligada à encomenda-pai, e o **estado de faturamento** no mesmo registo da entrega. |
| **KPI** | Horas de retrabalho por etapa, ordens com faturação pendente, frações por encomenda, e tempo de Estado do documento (da emissão ao arquivo). |
| **Ecrã** | *Materiais* (lead time por insumo crítico, cobertura), *Custo & Orçamento* (horas por etapa, retrabalho). |

## 3. O modelo: nove eventos

O registo é uma sequência de **eventos**, não uma fotografia. Uma encomenda que passa por
planeamento, separação, montagem, testes e expedição tem uma data de entrada e uma data de saída —
e o que interessa ao gestor é o que aconteceu **entre**.

| # | Evento | Quem produz | O que desbloqueia | Tese |
|---|---|---|---|---|
| EV-01 | `encomenda_recebida` | Comercial | Cria a ordem de serviço com o prazo prometido | Rastreabilidade |
| EV-02 | `kit_conferido` | Almoxarifado | Libera a ordem para a fila (RN-01) | Automação de escritório |
| EV-03 | `capacidade_alocada` | Planejamento | Fixa a data estimada (RN-03) | Micro-gerenciamento |
| EV-04 | `etapa_apontada` | Montador | Atualiza o consumo de horas e o custo | Rastreabilidade |
| EV-05 | `espera_registrada` | Montador | Explica a paragem, com motivo | Micro-gerenciamento |
| EV-06 | `nao_conformidade_aberta` | Qualidade | Conta o retrabalho e a causa | Automação de escritório |
| EV-07 | `prazo_revisado` | Planejamento | Muda o compromisso, com registo (RN-04) | Rastreabilidade |
| EV-08 | `expedicao_registrada` | Expedição | Fecha a entrega e abre a garantia | Rastreabilidade |
| EV-09 | `faturamento_registrado` | Escritório | Fecha o ciclo comercial | Automação de escritório |

**A regra que liga os nove:** *nenhum estado avança sem evento.* É a regra que a folha de
instruções do dashboard do cliente já escreve por extenso — "quando a OP sair, preencha a data de
entrega real" — transformada em constraint do sistema. É a MD-01.

## 4. O registo: o que existe e o que falta

### 4.1 O que o protótipo de hoje já regista (v1)

| Tabela | Serve | Onde entra |
|---|---|---|
| `orders` | A fila: encomenda, modelo, esforço, kit, prazo, estado, etapa | Motor de previsão (RN-01 a RN-05) |
| `capacity` | A capacidade por dia e por pessoa, com o usado | Cálculo da data estimada (RN-03) |
| `timesheets` | O apontamento por etapa, com minutos e estado | Horas reais, espera e retrabalho (RN-06) |
| `standard_times` | O tempo padrão por etapa, com amostras e dispersão | Comparação real vs padrão |
| `materials` | O insumo, o fornecedor, o lead time e a cobertura | Liberação do kit (RN-01) |
| `installations` | A instalação no cliente, com janela e equipa | Fim da cadeia: a promessa ao cliente |

### 4.2 As cinco lacunas que as teses apontam (v2)

| # | Falta | Porquê | Onde entra na v2 |
|---|---|---|---|
| L1 | **Ordem de serviço e encomenda-pai** | Uma encomenda pode virar várias ordens (entrega fracionada) e em vários pedidos; sem a ligação, a mesma encomenda aparece como ordens diferentes | `orders.encomenda_id`, `orders.fracao` |
| L2 | **Estado de faturamento e nota de serviço** | A entrega e o faturamento são hoje registos separados; sem eles, o comércio e a garantia não fecham | `orders.nf_status`, `orders.nota_servico` |
| L3 | **Responsável com identidade** | A pessoa é texto livre; sem `usuario_id` não há "quem está com o quê" nem é possível contar esforço por pessoa | `users.csv` + `orders.responsavel_id` |
| L4 | **Motivo de espera e de retrabalho** | O tempo perdido é a métrica que justifica a PAUTA; sem motivo, só há desvio | `timesheets.motivo`, `timesheets.causa_retrabalho` |
| L5 | **Evento de revisão de prazo** | Uma data muda e ninguém sabe quem mudou nem porquê | `events.csv` (EV-07) |

**A v1 não é um protótipo descartável:** ela já tem o motor de previsão, as regras e o registo de
apontamento. A v2 acrescenta a **cadeia comercial** e a **identidade das pessoas** — as duas
coisas que faltam para a rastreabilidade e para o micro-gerenciamento fecharem.

## 5. O mapa: tese → registo → KPI → ecrã

| Tese | KPI | Registo que o produz | Ecrã |
|---|---|---|---|
| Rastreabilidade | Desvio de promessa (dias) | `orders.due_date` × `orders.data_estimada` + `events` | *Fila & Prazos* |
| Rastreabilidade | % de entregas com laudo e nota de serviço | `orders.nota_servico`, `laudo` | *Custo & Orçamento* |
| Rastreabilidade | Encomendas com cadeia completa (OS → OP → NF → cliente) | `orders` + `nota_fiscal` | *Fila & Prazos* |
| Micro-gerenciamento | Ocupação da capacidade (%) | `capacity.horas_usadas / horas_disponiveis` | *Painel* |
| Micro-gerenciamento | Idade da encomenda sem atualização (dias) | `timesheets.data` + estado da ordem | *Painel* (decisões pendentes) |
| Micro-gerenciamento | Encomendas sem responsável | `orders.responsavel_id` | *Fila & Prazos* |
| Automação de escritório | Horas de retrabalho por etapa | `timesheets.status = retrabalho` | *Custo & Orçamento* |
| Automação de escritório | Ordens com faturamento pendente | `orders.nf_status` | *Custo & Orçamento* |
| Automação de escritório | Frações por encomenda | `orders.encomenda_id + fracao` | *Instalações* |
| Automação de escritório | Lead time do insumo crítico | `materials.lead_time_dias` | *Materiais* |

**Todos os KPI se leem na mesma tela, ao mesmo tempo.** É isso que separa um painel de um
relatório: o relatório diz o que aconteceu; o painel diz **o que fazer agora**.

## 6. As regras que fecham a boca do sistema

As seis regras de domínio já estão escritas em `docs/solucao/requisitos-pcp.md` (RN-01 a
RN-06) e o protótipo já as aplica. A v2 acrescenta três, que são as que fecham as teses:

| Regra | Texto | Tese que fecha |
|---|---|---|
| MD-01 | Nenhum estado avança sem evento registado. Data prevista, data estimada e data real são campos distintos, e a data real só existe depois do evento de expedição. | Rastreabilidade |
| MD-02 | Toda a ordem pertence a uma encomenda e a um responsável. Encomenda sem responsável ou ordem sem encomenda-pai não entra na fila. | Micro-gerenciamento |
| MD-03 | Nenhuma pendência de kit, de nota de serviço ou de faturamento é fechada por texto livre: tem estado, tem responsável e tem evento. | Automação de escritório |

## 7. A fronteira: o que é método e o que é número

| | Método (verificável no repositório) | Número (premissa de demonstração) |
|---|---|---|
| Onde vive | `apps/pcp/src/production.ts`, `apps/pcp/src/mockRouting.ts`, `prototypes/plano/app.js` | `docs/datasets/*.csv`, rotulados como sintéticos (RNF-01) |
| O que é | a semântica do motor, o roteiro por etapa, as regras RN | as horas, o valor-hora, os prazos, o estoque |
| Regra | se muda, é commit | se muda sem commit, é premissa |

**A calibração do conjunto de demonstração segue a forma medida da operação real — o desenho da
distribuição, nunca o valor do cliente.** É assim que o protótipo mostra um problema verdadeiro
sem revelar o dado de ninguém.

## 8. Como isto se liga ao resto

| Documento | Relação |
|---|---|
| `docs/solucao/requisitos-pcp.md` | Define os requisitos e as regras RN-01 a RN-06 que este modelo serve |
| `prototypes/plano/product.md` | Descreve o que o protótipo implementa deste modelo (6 vistas, 35 widgets) |
| `docs/solucao/viabilidade-economica.md` | Dimensiona o valor do registo vivo (o tempo-padrão medido) |
| `docs/solucao/observabilidade.md` | Define os KPIs (K1 a K6) que este modelo instrumenta |
| `docs/knowledge-base/relatorio-ciclo-os.html` | Descreve o ciclo administrativo da OS que este modelo digitaliza |
| `apps/pcp/` | Módulo de PCP em React: a materialização mínima deste modelo no chão de fábrica |

## Sources

- `docs/solucao/requisitos-pcp.md` — RF-01 a RF-09, RNF-01 a RNF-05, RN-01 a RN-06 (cânon do
  domínio). Lido em 03/12/2026.
- `prototypes/plano/product.md` — o artefacto e as suas seis vistas. Lido em 03/12/2026.
- `apps/pcp/src/production.ts` e `apps/pcp/src/mockRouting.ts` — o motor de previsão e o
  roteiro por etapa (o método). Lidos em 03/12/2026.
- `docs/datasets/dataset-catalog.md` — o esquema e as regras de geração do conjunto sintético.
  Lido em 03/12/2026.
- `docs/solucao/observabilidade.md` — os KPIs K1 a K6. Lido em 03/12/2026.
- A medição da operação real é material classificado do cliente: vive no repositório privado do
  projeto, com data de corte e método, e **não é reproduzida aqui**.
