# Política de monetização, critérios de sucesso e curva de implantação

> **A última peça do racional do pitch.** Este documento fecha o caminho que vai do diagnóstico à
> decisão: **o que vendemos, a quem, a que preço, com que curva de adopção e com que critérios se
> prova que funcionou**. Os números são os do modelo publicado
> (`docs/solucao/viabilidade-economica.md`, `docs/solucao/viabilidade-sistema.md`,
> `docs/solucao/modelo/`) e os limiares de decisão são os das KPI K1 a K8
> (`docs/solucao/observabilidade.md`). A **linha de base medida da operação** é material
> classificado do cliente e vive no repositório privado do projeto: **nenhum número dela aparece
> aqui**. Data: 03/12/2026.

## TL;DR

- **Vendemos três coisas, por esta ordem, e só três:** o **método com registo** (E0), o **painel de
  oficina** (E1) e a **cadeia de expedição e qualidade** (E2). Cada uma tem um **preço de
  equilíbrio já calculado** — R$ 91,19, R$ 227,43 e R$ 140,10 por skid [1] — que é o **piso**,
  não o preço.
- **O preço é uma decisão do dono** (VC-21, lacuna M2), e a escada proposta é: **por encomenda** para
  a recorrência (recomendado, porque a carteira é fragmentada: 79% dos clientes compram uma vez) ou
  **por mês** se houver compromisso de volume. O valor concreto fica em aberto, por decisão — o que
  este documento fixa é a **regra** e o **piso**.
- **A curva de implantação são 5 meses e três degraus de risco** (35% → 60% → 80% → 90% → 100%) [1],
  reescrita aqui como **gatilho + dono + KPI que abre o passo seguinte**. E é uma curva dupla: o
  **escritório** entra primeiro (faturamento e nota de serviço devolvem caixa logo), a **bancada**
  depois (o apontamento depende da cronometragem).
- **O piloto tem data de fim, critério de sucesso escrito e cláusula de saída** — 30 dias, o montador
  marca sozinho na primeira semana, e se não marcar o piloto para. Sem isso, o piloto é trabalho
  grátis (VC-20).
- **Os portões de investimento futuro continuam fechados** até haver três meses consecutivos de KPI
  acima do limiar [1]. A roboticização está **fechada** e não é uma promessa.
- **O fecho do pitch:** não é um número, é um convite com data.

---

## 1. O que vendemos (e o que não)

| Produto | O que é | Escopo | Preço de equilíbrio | Estado |
|---|---|---|---|---|
| **PAUTA Método** | O registo escrito: roteiro por etapa, apontamento, promessa com causa | E0 | **R$ 91,19 / skid** [1] | **Próximo passo** |
| **PAUTA Painel** | O planeador de PCP: fila, capacidade, promessa calculada, alocações | E1 (120 h) | **R$ 227,43 / skid** [1] | Depois de E0 |
| **PAUTA Cadeia** | Expedição, aceite escrito, NCR, histórico de garantia | E2 (100 h) | — | Entra quando o retrabalho tem causa registada |
| Medir fluxo físico | Esperas entre áreas, percurso, ocupação | E3 (80 h) | R$ 140,10 / skid [1] | Só com portão |
| Infraestrutura dedicada | Servidor, multi-utilizador, backup | E4 (40 h) | — | Fechado (K6 ainda não medido) |

**O que não vendemos, e porquê escrito:**

- **Robótica.** A célula de solda exige 23 a 68 skids/mês contra um tecto muito inferior [1]. Não é
  uma decisão de orçamento: é um limite de fábrica. A roboticização fica **governada por portão**,
  não por previsão.
- **ERP.** A PAUTA é offline e não cresce com as pessoas [1]. Um ERP é uma conversa para depois do
  registo existir, e o registo é o que a PAUTA é.
- **Consultoria contínua.** O que se vende é o **método** e o **registo**; a sustentação é um custo
  explícito do cliente (K5), não receita nossa travada num contrato de horas.

## 2. A política de preço

### 2.1 O piso (calculado, não escolhido)

O modelo já calculou o **preço de equilíbrio por skid** de cada escopo: é o valor a que a
capacidade liberada paga o custo do escopo [1]. **Nenhum preço abaixo do piso se sustenta** — e o
piso é por skid, não por mês.

| Escopo | Preço de equilíbrio | O que o compra |
|---|---|---|
| E0 — método e registo | R$ 91,19 / skid [1] | 80 h de fase zero + registo |
| E1 — painel de oficina | R$ 227,43 / skid [1] | 120 h de construção + sustentação |
| E3 — medição de fluxo | R$ 140,10 / skid [1] | 80 h de construção |

### 2.2 A escada proposta (a escolha é do dono)

| Opção | Como se cobra | Quando funciona | Risco |
|---|---|---|---|
| **A — por encomenda (recomendada)** | preço por skid entregue e registado, ≥ piso | carteira fragmentada, sem compromisso de volume: cobra-se com o trabalho | preço precisa de vigiar o piso |
| **B — por mês, com mínimo** | mensalidade com volume mínimo garantido | a empresa quer previsibilidade e tem volume estável | cobra por uma fila que pode não existir |
| **C — por valor capturado** | fração do valor que o registo devolve (premissa do modelo: 0,30 [1]) | a conversa é de ROI, não de ferramenta | exige o preço do skid (M2) e auditoria do valor |

**Recomendação: A para a recorrência, com B como opção de Upgrade.** A razão não é o preço: é a
**forma da carteira**. Com clientes que compram uma vez [1], uma mensalidade fixa cobra por uma fila
que não existe — e a PAUTA só pode cobrar pelo que registou e entregou.

**O que fica em aberto (decisão do dono):** o valor concreto em reais e a fracção a capturar. A regra
que este documento fixa é: **preço ≥ piso do escopo**, e **o piloto nunca é grátis** (VC-20).

### 2.3 As quatro bolsas, pela ordem em que se defendem

| Bolsa | O que é | Quando entra |
|---|---|---|
| **1. Custo já pago** | a mão de obra que a operação gasta e o registo devolve | no pitch: é custo evitado, não receita — e é o mais honesto |
| **2. Piloto pago** | 30 dias, com critério de conversão escrito **antes** (VC-20) | no pitch: é o pedido concreto |
| **3. Upgrade do contrato de manutenção** | a receita que o registo sustenta, com métrica e preço (VC-19) | depois do piloto, com histórico de causa |
| **4. Escopo de integração** | o preço do skid, escrito e versionado (VC-21) | depois de o preço do skid existir (M2) |

**O pedido do pitch (inalterado):** um skid real, duas semanas e o mentor na primeira semana. Com o
piloto pago a ser definido por decisão, e o critério de conversão por escrito.

## 3. A curva de implantação

### 3.1 Os cinco degraus (do modelo) com o gatilho de cada um

| Mês | Fração da produção sob o método | **Gatilho para passar ao mês seguinte** | Dono | KPI que tem de estar medido |
|---|---|---|---|---|
| 1 | 35% | o roteiro está escrito e **cronometrado** | mentor + montadores | **K1** (HH por etapa) |
| 2 | 60% | o registo é preenchido em 3 encomendas seguidas, sem folha de papel | montagem | **K6** (pessoas a marcar) |
| 3 | 80% | a data prometida sai do painel, não da conversa | planejamento | **K2** (volume) e **K3** (utilização) |
| 4 | 90% | o retrabalho tem causa registada | qualidade | **K4** (retrabalho %) |
| 5 | 100% | a sustentação está orçada e medida | dono | **K5** (custo de sustentação) |

**A regra que impede a curva de ser uma fiction:** cada degrau só avança quando o KPI do degrau
está medido. **Sem K1 e K2 medidos, nenhum portão de investimento futuro abre** [1].

### 3.2 A curva dentro da casa (a ordem que ninguém escreve)

| Ordem | Onde | O que se escreve | Porquê primeiro |
|---|---|---|---|
| 1 | **Escritório** | estado de faturamento, nota de serviço, garantia | devolve caixa e fecha a cadeia comercial sem depender da bancada |
| 2 | **Almoxarifado** | conferência de kit, insumo em falta, reposição | sem kit conferido não há fila (RN-01) |
| 3 | **Bancada** | apontamento por etapa, espera, retrabalho | só depois da cronometragem: sem tempo-padrão não há KPI |
| 4 | **Planejamento** | promessa, revisão, alocação | fecha o ciclo quando os três anteriores existem |

**A curva de adopção é por encomenda, não por cliente.** Com uma carteira em que a maioria dos
clientes compra uma vez [1], "adoção" mede-se em **encomendas registadas sobre encomendas
entregues**, não em "clientes onboarded".

### 3.3 O risco que a curva carrega (e que é nosso)

Os escopos têm risco de não entrarem em uso: E1 15%, E2 20%, E3 25%, E4 30% [1]. O maior risco
não é técnico — **é que ninguém marque**. Por isso a **cláusula de saída** (§4.2) é parte do
preço, não um extra: ela transforma "a equipa não adoptou" de fracasso comercial em **critério de
avaliação honesta**.

## 4. Os critérios de sucesso

### 4.1 O piloto de 30 dias: o que tem de estar medido no fim

| # | Critério | Como se mede | Alvo | Decisão do dono |
|---|---|---|---|---|
| S1 | **HH por etapa cronometrado** | apontamento real, 3 skids | o valor medido substitui o modelo de tempo-padrão | — (é medição, não alvo) |
| S2 | **O montador marca sozinho** | K6 e K7/K8 | ≥ 2 pessoas a marcar, sem folha de papel |limiar a fixar |
| S3 | **A promessa sai do painel** | data prometida = data calculada | 100% das encomendas do piloto com data estimada | a fixar |
| S4 | **Faturamento completo** | nota fiscal de toda a entrega | 100% das entregas faturadas em 30 dias | a fixar |
| S5 | **Fila sem envelhecer** | idade da encomenda aberta | nenhuma aberta há mais de 60 dias | a fixar |
| S6 | **Custo de sustentação** | horas de manutenção do método | dentro do orçamento K5 | a fixar |

**Todos os alvos de S2 a S6 são decisões do dono** — o modelo dá o limiar, o dono dá o número. O
que este documento **não** faz é inventar o alvo: o portão abre ou não abre com o número escrito.

### 4.2 A cláusula de saída (o que dá confiança ao cliente)

> **Se, na primeira semana, o montador não marcar sozinho, o piloto para.**
> Sem marcação no chão não existe tempo-padrão, e sem tempo-padrão não há promessa. Preferimos
> dizer isto no pitch a descobrir no fim.

### 4.3 Os portões do investimento futuro (o que só abre com números)

| Portão | Exige | Estado |
|---|---|---|
| ERP | o registo sair da oficina | **Em aberto** — a PAUTA é offline e não cresce com as pessoas |
| Servidor dedicado | K6 medido | **Fechado** — K6 ainda não é medido |
| Assinatura de ERP | K2 e K6 | **Sem lastro** — fica como pergunta de dados |
| Roboticização | 23 a 68 skids/mês durante 3 meses | **Fechado** — exige quase o dobro do tecto actual |

**A regra de governança:** um portão só abre com **três meses consecutivos** de KPI acima do
limiar, e a composição do portão é fixa [1].

## 5. O que a medição mudou no racional (sem repetir os números)

O caso base foi construído **antes** de haver medição da operação. A medição — feita sobre o
material técnico do cliente, classificada e fora deste repositório — mudou **o eixo do argumento**,
não a aritmética do modelo:

| Antes (o que o pitch dizia) | Depois (o que a medição obriga a dizer) |
|---|---|
| o valor está em **fazer mais** (capacidade liberada) | o valor está em **cumprir a promessa** e em **fechar a cadeia** |
| a promessa de capacidade é o argumento principal | a promessa de capacidade **não é defensável** e sai do pitch |
| o volume é uma premissa | o volume é **medido** — e é maior do que a premissa |
| o gargalo é a bancada | o gargalo é a **fila e o escritório** |

**A consequência para a política:** o que vendemos passa a ser **o registo que torna a promessa
auditável**, e não "horas libertadas". É por isso que o preço de equilíbrio por skid continua a ser o
piso correcto — e é por isso que a bolsa n.º 1 (custo já pago) é a mais honesta do pitch.

## 6. O que ainda é decisão do dono

| # | Decisão | Onde está registada | Porquê não se decide aqui |
|---|---|---|---|
| D1 | Preço concreto do piloto | lacuna M2, VC-21 | é preço de venda, não cálculo |
| D2 | Preço por skid da recorrência (≥ piso) | lacuna M2, VC-21 | idem |
| D3 | Opção A (por encomenda) ou B (por mês) | §2.2 | depende da relação e do volume comprometido |
| D4 | Alvos de S2 a S6 | §4.1 | limiar que decide o produto é do dono |
| D5 | Se e quando abrir o E2 | §1 | depende do retrabalho ter causa registada |

## 7. O fecho: a frase

O pitch termina a falar do **convite**, não do número. Três fechos possíveis:

**A — o convite com data (recomendado).**
> "Não precisam de mais uma ferramenta. Precisam de saber, num dia, que a data que prometeram é a
> data que o livro der. Tragam-nos uma semana e um skid: em 30 dias, a vossa fila passa a ter
> dono, prazo e prova — e se o montador não marcar sozinho, paramos."

*Porquê esta:* fecha o racional inteiro (capacidade → promessa → registo → convite), dá um pedido
pequeno e concreto (uma semana, um skid, 30 dias) e leva a **cláusula de saída** — que é o que
distingue um piloto de uma vendas.

**B — o contraste de uma linha.**
> "Hoje a vossa promessa de prazo não é auditável. Com este registo, passa a ser uma linha numa
> folha — e uma linha que se pode defender."

**C — o convite deslocado para o cliente final.**
> "Cada entrega que sai da vossa bancada sai com data, nota e garantia. É isso que o vosso cliente
> industrial compra — e, hoje, é o que ele não consegue provar que vocês lhe deram."

**Onde entra:** o fecho A substitui a última frase do roteiro de 4 minutos e o pedido final do
deck; B e C são alternativas para a mesma posição. O **pedido concreto** (uma semana, um skid, o
mentor na primeira semana) mantém-se — é ele que fecha o raciocínio em modo de negócio.

## Sources

- [1] `docs/solucao/viabilidade-economica.md` e `docs/solucao/modelo/` — modelo de 60
  meses: rampa de adopção, KPIs K1 a K6, portões, preços de equilíbrio por skid (R$ 91,19 · R$ 227,43
  · R$ 140,10) e premissas de preço. Lidos em 03/12/2026.
- `docs/solucao/viabilidade-sistema.md` — escopos E1 a E4, horas, risco de execução e limiares
  de equilíbrio. Lido em 03/12/2026.
- `docs/solucao/observabilidade.md` — K1 a K8, CI-01 a CI-05 e a regra dos três meses. Lido em
  03/12/2026.
- `docs/solucao/lean-canvas-pauta.md` — VC-18 a VC-21 (referência do skid, upgrade do
  contrato, piloto pago com conversão escrita, preço versionado) e as bolsas de receita. Lido em
  03/12/2026.
- `docs/solucao/business-case.md` — o pacote completo, o payback e o pedido do demoday. Lido
  em 03/12/2026.
- `docs/solucao/modelo-dados-teses.md` — as três teses e o registo que as sustenta.
- A linha de base medida da operação é material classificado do cliente: vive no repositório
  privado do projeto, com método e data de corte, e **não é reproduzida aqui**.
