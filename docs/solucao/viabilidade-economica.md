# Estudo de viabilidade económica da PAUTA — curto, médio e longo prazo

## TL;DR

**A objeção é real e o estudo não a contorna: R$ 280.000 de robô não se pagam nesta
operação. O que se paga é o método.** O caso base, sobre 60 meses, dá **VPL de
R$ 168.315,17**, payback de **2,0 meses** (descontado, 2,1 meses) e probabilidade de
VPL positivo de **1,0** em 10.000 simulações. O investimento inicial é de
**R$ 3.650** — menos do que o custo de um mês de retrabalho.

Três achados que mudam a conversa:

1. **O número do business case anterior era um tecto, não uma previsão.** O payback de
   0,8 a 1,3 meses que o `docs/solucao/business-case.md` promete é o que acontece se a
   adopção for instantânea, sem custo marginal e sem sustentação. Com as três peças que
   faltavam — rampa de adopção de 5 meses, custo marginal por skid e custo de sustentação
   do programa (R$ 180 por mês) — o payback honesto é **2,0 meses** e o VPL cai de
   R$ 190.414,37 para R$ 168.315,17. **A conclusão não muda; o número muda, e muda para
   um valor que se pode defender.**
2. **O valor maior não está no custo, está no tecto de capacidade.** Com as mesmas
   285,6 horas por mês e as mesmas duas pessoas, o tempo-padrão leva a operação de
   **8 para 12 skids por mês — mais 50% de produção sem contratar ninguém**. O caso base
   usa 50% dessa capacidade. A robotização de uma célula de solda (R$ 280.000) só se
   pagaria a partir de **23 skids por mês**, que é o dobro do tecto físico actual — com
   a mesma gente. A resposta honesta ao "não há orçamento para robótica" é: *não há, e
   não devia haver agora; o que há é um tecto de 12 skids que se pode dobrar com
   R$ 3.650 e um método.*
3. **O valor do programa reparte-se pelos cinco anos — e a robotização fica de fora por
   um motivo físico, não financeiro.** Com a taxa de desconto base de 18% ao ano, o VPL
   reparte-se em **19,9% no primeiro ano** (R$ 33.477,44), **45,1% no médio**
   (R$ 75.878,24) e **35,0% no longo** (R$ 58.959,49). A robotização não entra neste
   horizonte porque exigiria **23 a 68 skids por mês contra um tecto de 12** — um
   limite de fábrica, não de taxa. Por isso, os investimentos futuros são governados por
   portões com KPIs medidos, não por uma previsão.

**A conclusão executiva:** investir agora no **método e no registo** (R$ 3.650 e um
piloto de 30 dias), **não** em robotização. O método liberta capacidade, mede o que
hoje é opinião e cria a evidência — os seis KPIs da §9 — que decide, com número, se
a robotização entra no ano 3, no ano 4, ou nunca.

## 1. A pergunta, o perímetro e o que este estudo não é

**A pergunta.** O stakeholder da operação afirmou que não há orçamento suficiente para
investir em robótica e automação. Este estudo responde a três perguntas concretas:
quanto vale o investimento mínimo que resolve o problema, quando é que ele se paga, e
que é que tem de estar medido para que um investimento maior possa ser decidido mais
tarde.

**O perímetro.** A perspetiva é a da **operação que executa a montagem** (duas pessoas,
285,6 horas por mês, seis skids por mês no caso base). Não é o estudo de um startup, nem
uma avaliação de aquisição: é a viabilidade de um método de trabalho e de um registo,
aplicado a uma capacidade de produção existente.

**O que este estudo não é:**

- **Não é uma promessa.** É a aritmetica de um conjunto de premissas declaradas, cada uma
  com selo (`medido`, `benchmark`, `estimativa`, `premissa`, `decisao`) e fonte,
  todas em `docs/solucao/modelo/premissas.csv`. Onde a premissa é estimativa, o número
  herda essa fragilidade — e o ficheiro diz qual é.
- **Não substitui a cronometragem.** Os 34,5 h por skid são um modelo de tempo-padrão,
  não uma medição. A lacuna M1 é a primeira a fechar e a que mais move o resultado.
- **Não é um plano de investimento em robotização.** É, pelo contrário, o argumento
  para **não** investir em robotização agora — com os portões que a tornariam
  defensável mais tarde.

## 2. O modelo

**Método.** Fluxo de caixa mensal do ponto de vista de quem investe, com horizonte de
60 meses e taxa de desconto composta mensalmente. O investimento entra no mês 0;
do mês 1 ao 60 entram o benefício do método, menos o custo marginal por skid e menos o
custo de sustentação do programa.

| Componente | Tratamento |
|---|---|
| Benefício (Bloco A) | Redução do tempo-padrão: 34,5 → 23,2 h por skid e 18 → 12 h por quadro de comando (um quadro por cada três skids). São 13,3 h por skid. |
| Benefício (Bloco B) | Recuperação de uma fatia do retrabalho (17,5% das horas de montagem, dos quais 40% recuperáveis). Treatado como piso adicional: o caso base é medido **sem** ele e o seu valor é mostrado à parte. |
| Rampa de adopção | 35% → 60% → 80% → 90% → 100% da produção sob o método escrito, ao longo de 5 meses. |
| Custo marginal | R$ 16,50 por skid: R$ 3,00 de consumíveis e impressão mais 18 minutos de registo (9 etapas × 2 minutos) a R$ 45/h. |
| Sustentação | R$ 180 por mês (4 h de manutenção do método) mais 12 h de re-cronometragem a cada 6 meses. **Esta linha não existia no business case anterior.** |
| Custo da mão de obra | R$ 45 por hora-homem no caso base, dentro da banda SINAPI-BA 2026 (R$ 30,40 a R$ 53,93) [1], escalado pelo piso salarial de 2027 (+7,4%) [2] e pelo IPCA do Focus (5,17% em 2026, 5,19% em 2027) [3]. |
| Taxa de desconto | 18% ao ano no caso base (Selic projetada de 13,75% mais spread de microempresa) [3]; piso de 13,75% e tecto de 25% na sensibilidade. Aplicada ao fluxo mensal como **1,3888% a.m.** (18% a.a. compostos) — a conversão mora no motor, não no texto. |
| Cenários | Conservador (4 skids/mês, R$ 30,40/h, investimento R$ 2.700), base (6, R$ 45, R$ 3.650) e optimista (8, R$ 53,93, R$ 4.600). |

**Reprodutibilidade.** O motor é `docs/solucao/modelo/calcular.mjs` (Node puro, sem
dependências, sem rede). O Monte Carlo corre 10.000 iterações com semente fixa
(20261201), pelo que dá sempre o mesmo resultado. O ficheiro derivado é
`docs/solucao/modelo/resultados.json`; o CI falha se ele divergir das premissas. Os
números deste estudo saem todos desse ficheiro — nenhum foi arredondado de memória.

## 3. Reconciliação com o business case existente

Esta secção é deliberadamente a mais dura do estudo: **corrige um número já publicado.**

### 3.1 A taxa de desconto — uma correcção que muda o VPL

*(Correcção de 01/12/2026. Aplica-se a todo o estudo, e o portão do CI verifica-a.)*

A premissa `hurdle_base` é declarada em **a.a.** — 18% ao ano, e é assim que o texto
deste estudo a descreve. O motor, porém, aplicava-a ao fluxo mensal como se fosse uma
taxa mensal: descontava o programa a **18% ao mês**, o equivalente a 545% ao ano. O
VPL saía cerca de **12× menor** do que a premissa manda.

| | Taxa aplicada ao mês | VPL do caso base | Payback (descontado) |
|---|---|---|---|
| Antes (erro) | 18% a.m. | R$ 14.233,31 | 2,0 meses (2,5) |
| Agora (18% a.a. = 1,3888% a.m.) | 1,3888% a.m. | **R$ 168.315,17** | 2,0 meses (2,1) |

**O que não muda:** o fluxo de caixa, o payback, o acumulado em 60 meses, o tecto de
capacidade e os portões de investimento da §9. **O que muda é a magnitude do valor** e,
com ela, a distribuição entre curto, médio e longo prazo que a §4 a §6 descrevem — o
longo prazo deixou de ser residual.

**A regra que fica:** a taxa de desconto é **anual em todo o lado**, e a conversão para
mensal vive no motor (`taxaMensal`), não no texto. Um número escrito à mão num
documento é um número que ninguém revê.

### 3.2 O business case

O `docs/solucao/business-case.md` afirma uma poupança de 11,3 h por skid mais 6,0 h
por quadro, o que dá **R$ 3.591 por mês** no caso central (6 skids/mês a R$ 45/h), e um
payback de **0,8 a 1,3 meses** para um pacote de R$ 2.700 a R$ 4.600.

O modelo reproduz os dois números a partir das premissas:

| Verificação | Cálculo | Resultado |
|---|---|---|
| Poupança de horas por skid | (34,5 − 23,2) + (18 − 12) × 1/3 | **13,3 h** |
| Bloco A em regime | 13,3 h × 6 skids × R$ 45 | **R$ 3.591/mês** |
| Payback do pacote mínimo | R$ 2.700 ÷ R$ 3.591 | **0,8 meses** |
| Payback do pacote central | R$ 3.650 ÷ R$ 3.591 | **1,0 mês** |
| Payback do pacote máximo | R$ 4.600 ÷ R$ 3.591 | **1,3 meses** |

A reconciliação fecha. **E é aqui que o número antigo tem de mudar.** O payback de 0,8 a
1,3 meses pressupõe que o método aplicado desde o primeiro mês produz a poupança
integral. O mundo real tem três desvios que o business case não contava:

| Variante | VPL | Payback | O que muda |
|---|---|---|---|
| Tecto do business case (adoção plena, sem custo marginal, sem sustentação) | R$ 190.414,37 | 0,9 meses | o número que já foi publicado |
| Estudo (rampa de 5 meses, custo marginal, sustentação) | R$ 168.315,17 | 2,0 meses | o número que se pode prometer |
| Diferença | −R$ 22.099,20 | +1,1 meses | o preço da honestidade |

**Regra adoptada:** o número a citar em proposta, painel e pitch passa a ser **2,0
meses** no caso base (2,5 meses descontado). O número antigo deixa de ser o número
prometido e passa a ser o **tecto** — o que o programa faria se a adopção fosse
instantânea. Isto é uma correção, não um enfraquecimento: um número que se desfaz na
primeira pergunta do cliente não sobrevive a uma banca.

### 3.3 O caso sem o Bloco B

**O caso sem o Bloco B.** O caso base acima **inclui** a recuperação de retrabalho
(Bloco B), que é a parte mais frágil do argumento: depende de 40% do retrabalho ser
recuperável por via de sistema, e não por via de método. Sem esse bloco, o VPL é
**R$ 139.350,96** com payback de **2,3 meses**; no cenário conservador sem Bloco B, o VPL
é **R$ 58.801,58** com payback de **3,2 meses**. **A recomendação é prometer o caso sem
Bloco B** — é o número mais defensável e o que sobrevive a qualquer revisão da premissa
de retrabalho.

## 4. Curto prazo — meses 0 a 12

O curto prazo é onde este programa vive ou morre, e é onde a decisão é mais barata.

| Métrica | Caso base |
|---|---|
| VPL acumulado (mês 12) | **R$ 33.477,44** |
| Benefício bruto no período | R$ 45.188,49 |
| Custos no período (marginal + sustentação) | −R$ 4.294,35 |
| Líquido do período | R$ 40.894,13 |
| Acumulado não descontado no mês 12 | R$ 37.244,13 |
| Benefício no mês 1 | R$ 1.256,85 |

Três leituras:

- **O programa paga-se dentro do primeiro trimestre**, mesmo com a rampa de adopção e
  com a sustentação a contar. É a resposta direta ao "não há orçamento": o desembolso é
  de R$ 3.650 e o retorno começa no mês 1.
- **O primeiro ano entrega R$ 33.477,44 — 19,9% do VPL.** O programa paga-se no primeiro
  trimestre e a partir daí vira rotina; o valor maior está nos anos 2 a 5, onde o método
  estabilizado acumula. A leitura honesta é esta: o desembolso é de dois meses e o
  retorno é de cinco anos.
- **O custo do período é de R$ 4.294,35**, dos quais **R$ 3.240,00 de sustentação**
  (4 h/mês mais as revisões semestrais) e R$ 1.054,35 de custo marginal. A
  sustentação é 7,2% do benefício do período: é a despesa que ninguém tinha orçado, e
  é o preço de manter o ganho vivo.

**O que fazer no curto prazo.** Um piloto de 30 dias com o Painel de Oficina em uso real
na montagem: cronometrar as 9 etapas (lacuna M1), registar tempo e retrabalho, e medir a
capacidade ocupada. Ao fim de 30 dias, o único número que interessa é o HH por skid
medido — é ele que decide tudo o que vem a seguir.

## 5. Médio prazo — meses 13 a 36

O médio prazo é a fase de **consolidação**, e é onde o programa deixa de ser um
projeto e passa a ser um método.

| Métrica | Caso base |
|---|---|
| VPL do período (meses 13–36) | **R$ 75.878,24** |
| Benefício bruto no período | R$ 116.018,40 |
| Custos no período | −R$ 10.029,30 |
| Acumulado não descontado no mês 36 | R$ 143.233,16 |

No médio prazo o valor do programa já não está no benefício direto — está em três
efeitos que o modelo **não** conta, por serem de difícil atribuição:

1. **Capacidade liberada.** O tecto de 12 skids por mês com as mesmas pessoas é
   opcionalidade: cada skid que a operação aceite sem contratar é o equivalente a uma
   contratação evitada. Com o preço por skid ainda em aberto (lacuna M2), esta é a
   linha que mais falta fazer.
2. **Previsibilidade de prazo.** A curva de capacidade permite prometer data com
   honestidade — num mercado onde o lead time de um skid é dominado por projeto,
   aprovação e fabricação (até 90 dias, ou 6 meses em obra de adequação) [4], prometer
   prazo de montagem é uma vantagem comercial concreta.
3. **A base do upgrade do contrato de manutenção.** Sem registo, o contrato de
   manutenção é um custo de apoio; com registo, é um serviço com métrica.

## 6. Longo prazo — meses 37 a 60

O longo prazo, no modelo descontado, vale **R$ 58.959,49** — 35,0% do VPL. **A versão
anterior deste estudo dizia que valia "quase nada" (R$ 66,86), e essa frase vinha do erro
da taxa de desconto (§3.1).** Corrigido o erro, o terço final do programa deixa de ser
residual: com 18% ao ano, o dinheiro dos meses 37 a 60 ainda vale um terço do valor para
quem investe hoje.

| Métrica | Caso base |
|---|---|
| VPL do período (meses 37–60) | **R$ 58.959,49** |
| Benefício bruto no período | R$ 125.485,44 |
| Acumulado não descontado no mês 60 | R$ 257.906,14 |

**O que o longo prazo realmente decide.** Duas coisas que o fluxo de caixa não mede:

- **O valor de opção.** Com 12 skids por mês de tecto e 6 em curso, a operação tem
  capacidade para dobrar a produção sem contratar. O valor disso é o que a robotização
  compraria — e é a razão de o portão ser medido em volume (K2), não em promessa.
- **O risco de erosão.** Um método que não é revisto perde-se. É por isso que a
  sustentação (R$ 180/mês e 12 h de revisão a cada 6 meses) está no modelo: sem ela, o
  ganho de 60 meses é uma ficção.

**A consequência prática:** um investimento grande (robô de 6 eixos, R$ 840.000) só
se justifica no horizonte do **longo prazo**, e mesmo assim apenas se o volume passar
de 68 skids por mês — 5,7 vezes o tecto actual. A conclusão de 60 meses é taxativa:
**essa decisão não se toma agora, e o estudo diz porquê.** E o travão não é o desconto:
é o tecto físico de 12 skids por mês.

## 7. Sensibilidade e Monte Carlo

### 7.1 Os três cenários

| Cenário | Volume | Valor-hora | Investimento | VPL | Payback | Acumulado em 60 meses |
|---|---|---|---|---|---|---|
| Conservador | 4 skids/mês | R$ 30,40 | R$ 2.700 | **R$ 68.119,15** | 3,0 meses | R$ 105.009,41 |
| Base | 6 skids/mês | R$ 45,00 | R$ 3.650 | **R$ 168.315,17** | 2,0 meses | R$ 257.906,14 |
| Optimista | 8 skids/mês | R$ 53,93 | R$ 4.600 | **R$ 295.086,81** | 1,6 meses | R$ 451.231,76 |

**Sem o Bloco B** — a parte mais frágil do argumento, porque depende de 40% do
retrabalho ser recuperável por via de sistema e não por via de método:

| Cenário sem Bloco B | VPL | Payback |
|---|---|---|
| Conservador | R$ 58.801,58 | 3,2 meses |
| Base | R$ 139.350,96 | 2,3 meses |
| Optimista | R$ 228.968,64 | 1,9 meses |

**O que se vê:** em qualquer combinação — três cenários, com ou sem Bloco B — o VPL é
positivo e o payback cabe no ano. A robustez do resultado não vem do otimismo das
premissas: vem de o investimento ser pequeno face ao benefício recorrente.

### 7.2 Tornado — o que move o resultado

| # | Premissa | VPL mínimo | VPL máximo | Amplitude |
|---|---|---|---|---|
| 1 | Volume (skids/mês) | R$ 106.923,99 | R$ 229.706,29 | **R$ 122.782,30** |
| 2 | Valor-hora (R$/h) | R$ 112.293,04 | R$ 202.580,73 | **R$ 90.287,69** |
| 3 | Taxa de desconto (a.a.) | R$ 184.194,24 | R$ 146.821,45 | **R$ 37.372,79** |
| 4 | Fatia de retrabalho recuperável | R$ 163.487,76 | R$ 175.556,23 | R$ 12.068,47 |
| 5 | Retrabalho (% do HH) | R$ 164.177,42 | R$ 172.452,85 | R$ 8.275,43 |
| 6 | Investimento inicial (R$) | R$ 169.265,17 | R$ 167.365,17 | R$ 1.900,00 |

Três leituras que valem mais que o ranking:

- **O resultado é robusto à taxa de desconto.** Mesmo a 25% ao ano (um custo de capital
  que ninguém usaria para uma microempresa), o VPL é de R$ 146.821,45 e o payback
  mantém-se em 2,0 meses.
- **O resultado é muito sensível ao tempo-padrão.** O volume e o valor-hora dominam,
  e ambos são, em última instância, funções do HH por skid. Se a cronometragem (M1)
  mostrar que a poupança é de 8 h por skid em vez de 11,3, a poupança total por skid
  cai para 10,0 h e o tecto de capacidade cai de 12 para 10 skids por mês: o VPL desce
  para R$ 128.736,67 e o payback sobe para 2,4 meses. **A cronometragem é o primeiro
  trabalho, não o último.**
- **O investimento inicial quase não importa.** A amplitude de R$ 1.900,00 é 1,5% da
  amplitude do volume. Esta é a resposta direta ao argumento do orçamento: o que está
  em discussão não é o tamanho do cheque, é o tamanho do negócio.

### 7.3 Monte Carlo — 10.000 simulações, semente 20261201

| Métrica | Valor |
|---|---|
| VPL no percentil 5 | R$ 112.797,92 |
| VPL mediano | R$ 160.467,07 |
| VPL no percentil 95 | R$ 215.220,50 |
| Probabilidade de VPL positivo | **1,0** |
| Probabilidade de payback até 12 meses | **1,0** |
| Payback mediano | 2,1 meses |

As distribuições são triangulares, centradas no caso base: volume entre 4 e 8 skids/mês,
valor-hora entre R$ 30,40 e R$ 53,93, retrabalho entre 15% e 20% e fatia recuperável
entre 33% e 50%. **Em nenhuma das 10.000 combinações o VPL fica negativo.** A
incerteza do estudo não está no sinal do resultado — está na sua magnitude.

### 7.4 Curva de volume — a resiliência do segmento âncora

O caso base assume que a demanda modelada vem do segmento âncora. O que acontece se
ele não entregar?

| Volume (skids/mês) | VPL | Payback | Utilização do tecto |
|---|---|---|---|
| 0 | −R$ 15.858,34 | sem retorno | 0% |
| 2 | R$ 45.532,77 | 4,6 meses | 16,7% |
| 4 | R$ 106.923,99 | 2,7 meses | 33,3% |
| 6 | R$ 168.315,17 | 2,0 meses | 50% |
| 8 | R$ 229.706,29 | 1,6 meses | 66,7% |
| 12 | R$ 352.488,64 | 1,2 meses | 100% |

**Leitura de risco.** O programa só não se paga com o segmento âncora completamente
parado. A 2 skids/mês — um terço do caso base — o VPL ainda é positivo e o payback
ainda cabe num ano. Isto é o argumento para não atrasar o piloto à espera de
confirmar o volume: **o downside é limitado e o upside é a capacidade.**

### 7.5 A taxa interna de retorno, e porque não é a métrica

O caso base tem uma TIR de 64,2% ao mês: **o capital multiplica-se por 383,32 num ano**.
O número é matematicamente correcto e economicamente inútil: um investimento que se paga
em dois meses tem uma taxa interna de retorno sem sentido para comparar com o custo de
capital. **Este estudo decide por VPL e por payback**, e deixa a TIR como registo
histórico do ficheiro de resultados. Quem citar a TIR sem explicar isto está a fazer um
erro de leitura.

## 8. A resposta à objeção

A objeção foi: *não há orçamento suficiente para investir em robótica e automação.*

| Dimensão | Robótica | Método e registo (PAUTA) |
|---|---|---|
| Investimento | R$ 280.000 (célula de solda) a R$ 840.000 (braço de 6 eixos implantado) [5] | **R$ 3.650** |
| Volume exigido para pagar em 24 meses | 23 a 68 skids/mês | 1 skid/mês |
| Tecto físico da operação hoje | 8 skids/mês | 12 skids/mês **depois** do método |
| Payback | impossível no horizonte da operação | 2,0 meses |
| Risco | dinheiro imobilizado em ativo que a operação ainda não consegue usar | R$ 3.650 e um piloto de 30 dias |

**O que o estudo responde, em uma frase:** não há orçamento para robotização, e o
estudo mostra que **não deve haver** — a célula de solda só se paga a partir de 23
skids/mês e a operação não chega a 12. O orçamento que existe, e que é suficiente, é o
de um método e de um registo: R$ 3.650.

**E o que o estudo faz com a pergunta sobre o futuro.** O mercado está a robotizar-se
— o Brasil instalou cerca de 4.300 robôs industriais em 2025, +38% sobre 2024, com 48,8%
do stock no sector automotivo [6], e a densidade global média é de 152 robôs por 10.000
empregados, contra 469 na Alemanha e 873 em Singapura [7]. A pressão competitiva é
real. Mas aruià da literatura de automação é a mesma: o payback realizado hoje é
de 1,3 anos, os clientes exigem 2,4 anos, e a recomendação do sector é que o payback
desça para menos de um ano [8]. **A PAUTA entrega um payback de 2,0 meses** — duas
ordens de grandeza melhor do que a norma do sector, sem comprar robô nenhum. A
vantagem competitiva de um integrador não está em ter o braço de solda mais rápido: está
em conseguir prometer e cumprir prazos com registo, e em usar a folga de capacidade para
atender o pedido seguinte.

## 9. Portões — os KPIs que destravam o investimento futuro

Cada investimento futuro tem um **portão**: um conjunto de KPIs medidos, com um limiar
escrito, que decide se se abre. Sem portão, um investimento futuro é uma promessa; com
portão, é uma consequência de números já medidos.

| Portão | Limiar | KPIs que o sustentam | Preço | Veredicto hoje |
|---|---|---|---|---|
| Célula robotizada de solda | 23 skids/mês durante 3 meses | K1 (HH por skid), K2 (volume), K3 (utilização) | R$ 280.000 | **Fechado** — exige quase o dobro do tecto actual |
| Braço de 6 eixos implantado | 68 skids/mês durante 3 meses | K1, K2, K3 | R$ 840.000 | **Fechado** — 5,7× o tecto actual |
| ERP com licença por utilizador | o registo tem de sair da oficina | K6 (pessoas a marcar registo), K2 | R$ 16.500 no 1º ano | **Em aberto** — a PAUTA é offline e não cresce com as pessoas |
| Servidor em nuvem | acesso multi-utilizador e backup fora da máquina | K6, e a necessidade real | R$ 1.668 por ano | **Aberto e irrelevante** — o custo anual de infraestrutura é o preço de um ergonómico |
| Assinatura mensal de ERP | transacções que hoje vivem em planilha | K2, K6 | R$ 6.960 por ano | **Sem lastro** — fica como pergunta de dados |

**As seis métricas que sustentam os portões:**

| id | KPI | Unidade | Onde se mede | Linha de base | Alvo |
|---|---|---|---|---|---|
| K1 | Horas-homem por skid | h/skid | cronometragem do roteiro | 34,5 | 23,2 |
| K2 | Volume de skids | skids/mês | contagem de ordens concluídas | 6 | 8 |
| K3 | Utilização da capacidade | % | medidor de capacidade | 50% | 100% |
| K4 | Retrabalho sobre as horas de montagem | % | apontamentos por etapa | 17,5% | 15% |
| K5 | Custo de sustentação do programa | R$/mês | registo de horas do método | R$ 180 | — |
| K6 | Pessoas a marcar registo | pessoas | Painel de Oficina | — | — |

**Regra de governança:** um portão só abre com **três meses consecutivos** de KPI acima
do limiar. Uma leitura isolada não é evidência; e sem K1 e K2 medidos, nenhum portão
abre — porque nenhum investimento futuro se justifica sem saber quantas horas e quantos
skids existem.

## 10. Limites do modelo

Um estudo que só mostra o lado bom não é um estudo. Estes são os limites conhecidos, e
o que muda a conclusão em cada um.

### 10.1 Limites do modelo gerencial

- **O benefício assume que a mão de obra poupada não é recontratada.** Se a operação
  crescer e contratar de qualquer modo, o ganho em fluxo de caixa desaparece e vira
  **capacidade liberada**. É a ressalva mais importante deste documento, e vale para
  todo o valor: mesmo que o VPL caia a zero, a capacidade de 8 para 12 skids por mês
  continua a existir — mas passa a ser valor de opção, não de caixa.
- **A capacidade é um tecto rígido.** Duas pessoas, 8 horas, 85% de ocupação útil, 21
  dias. O modelo não contrata, não muda de turno, não conta horas extras, não admite
  tercer turno, e não assume que os dois montadores são substituíveis sem formação.
- **O tempo-padrão é um modelo, não uma medição.** Os 34,5 e os 23,2 h vêm do roteiro de
  9 etapas; o primeiro trabalho é cronometrar (M1).
- **O custo da mão de obra é uma banda de mercado, não um custo interno.** R$ 45/h é
  uma premissa dentro da banda SINAPI-BA 2026 [1], não o salário real da operação.
- **Não são modelados impostos, capital de workings, cambial, nem o custo de oportunidade
  das 22 horas de equipa da implantação** (que estão dentro dos R$ 900, mas não do
  custo de gestão das pessoas que as investem).

### 10.2 Limites do modelo logístico

- **O modelo não tem prazo.** Assume que o skid entra na assembler e que o mês
  contado é o mês do trabalho. Na realidade, o prazo é dominado por projeto, aprovação
  e fabricação — até 90 dias após a ordem de compra, ou 6 meses em obra de
  adequação [4] — e a janela de instalação é curta, datada, com mão de obra nominal
  (11 a 30 dias) [4]. **O benefício de um skid é do mês em que entra na assembler,
  não do mês em que foi encomendado.**
- **O volume é constante.** O modelo assume 6 skids por mês durante 60 meses. A demanda
  real é irregular, e um mês de pico esbarra no tecto de 12 skids mesmo que a média
  anual seja baixa — o excedente é perdido, não adiado.
- **Não há modelo de ruptura de material.** O kit de materiais é a fonte da verdade do
  skid (VC-15), mas o modelo não penaliza a falta de material: um atraso de kit quebra
  a rampa de adopção e nenhum número do modelo reflecte isso.
- **Não há modelo de risco contratual.** A multa de cancelamento de 40% do valor do
  pedido e a armazenagem de 0,5% por semana de atraso imputável ao cliente [4] mudam a
  assimetria entre quem compra e quem executa — e o modelo não os vê.
- **A composição do portão é fixa.** 48,8% do stock de robôs industriais no Brasil está
  no sector automotivo [6]; a operação não está nesse sector, e a não ser que o
  cliente âncora o exija, o portão não é uma porta para a robotização do sector.

### 10.3 O que muda a conclusão

| Se isto acontecer | O que muda | A conclusão muda? |
|---|---|---|
| A cronometragem mostrar 8 h/skid de poupança | VPL desce para R$ 128.736,67; payback 2,4 meses | **Não** — o payback continua a caber no ano |
| O valor-hora real for R$ 30,40 | VPL desce para R$ 112.293,04 | **Não** — o VPL continua positivo |
| A taxa de desconto for 25% a.a. | VPL desce para R$ 146.821,45 | **Não** |
| O segmento âncora cair para 2 skids/mês | VPL desce para R$ 45.532,77 | **Não** — mas o portão de volume fecha-se |
| O segmento âncora parar | VPL de −R$ 15.858,34 | **Sim** — o programa vira custo |
| A mão de obra poupada for recontratada | O VPL vai a zero | **Sim** — mas a capacidade liberada permanece |

## 11. Lacunas de coleta

| Lacuna | O que falta | Efeito no estudo | Quem fecha |
|---|---|---|---|
| M1 | Cronometragem real do roteiro de 9 etapas | Move o Bloco A proporcionalmente; é a maior lacuna | A oficina, com o Painel de Oficina em uso |
| M2 | O preço por skid | Converte capacidade liberada em receita; hoje é lacuna em E1 e E5 | A área comercial |
| M3 | A concentração real da demanda no segmento âncora | Define a exposição da curva de volume | A contagem de ordens por cliente |
| M4 | As horas de encaminhamento e especificação (elo E2) | O primeiro elo onde a demanda se perde antes do modelo | O registo de apontamentos |
| M5 | Quem audita o registo e com que critério | Sustenta o upgrade do contrato de manutenção | A área de manutenção |
| M6 | O custo real de sustentação depois de estabilizado | K5 é um orçamento (R$ 180/mês), não uma medição | O registo de horas do método |

## 12. Reproduzir

``bash
node docs/solucao/modelo/calcular.mjs            # recalcula e escreve resultados.json
node docs/solucao/modelo/calcular.mjs --check    # falha se resultados.json divergir
node --test docs/solucao/modelo/testes/modelo.test.mjs
``

Cada número deste documento vem de `docs/solucao/modelo/resultados.json`, e o CI
verifica essa ligação: se o modelo mudar e o estudo não mudar com ele, o portão falha.

## Sources

- [1] SINAPI/Caixa — custo de mão de obra da construção civil na Bahia, 2026: montador de
  eletroeletrônicos e montador de eletroeletromecânico (R$ 30,40 a R$ 53,93 por
  hora-homem com encargos) — <https://calculadoradeconstrucao.com.br/mao-de-obra/montador-de-eletromecanico/ba>
  e <https://calculadoradeconstrucao.com.br/mao-de-obra/montador-de-eletroeletronicos/ba> (acedido em 01/12/2026).
- [2] Projeção do salário mínimo de 2027 (R$ 1.741 pelo PLN 24/2026; LDO previa R$ 1.717) —
  <https://www.diariodepernambuco.com.br/dptrends/salario-minimo-de-2027-esta-previsto-em-r-1-741-mas-valor-final-so-sera-definido-em-dezembro/>
  e <https://www.camara.leg.br/noticias/1263876-projeto-do-governo-preve-salario-minimo-de-r-1-717-em-2027-e-define-metas-fiscais/> (acedido em 01/12/2026).
- [3] Banco Central do Brasil, Boletim Focus de 30/11/2026 — IPCA 5,17% (2026) e 5,19%
  (2027), Selic 13,75% (2026) e 13,00% (2027), PIB 1,70% e 0,90%, dólar R$ 5,60 e R$ 5,50 —
  <https://istoedinheiro.com.br/boletim-focus-30-11-2026-inflacao-selic-pib-dolar> e
  <https://www.estadao.com.br/einvestidor/cenarios-e-mercado/focus-mercado-eleva-projecoes-de-inflacao-para-2026-e-2027-veja-as-estimativas/> (acedido em 01/12/2026).
- [4] Dossiê interno sobre instalação de skids no Brasil: prazos de entrega e instalação
  (até 90 dias após a ordem de compra; 6 meses em obra de adequação), janelas de
  instalação de 11 a 30 dias, prazos de componentes e de quadros, multas de cancelamento
  e armazenagem — `docs/pesquisa/casos-instalacao-skids-brasil.md`.
- [5] Faixas de preço de automação: célula de solda colaborativa US$ 36 mil a US$ 73 mil,
  sistema de braço implantado US$ 40 mil a US$ 150 mil (EVS, 2026) e
  <https://lemaqui.com.br/robo-de-solda-colaborativo/>; conversão pelo dólar do Focus
  (R$ 5,60) [3].
- [6] International Federation of Robotics, *World Robotics 2026* — cerca de 4.300 robôs
  industriais instalados no Brasil em 2025 (+38%), 48,8% do stock no sector automotivo,
  menos de 1% do stock mundial — <https://ifr.org/worldrobotics/report-2026> (acedido em 01/12/2026).
- [7] International Federation of Robotics, densidade de robôs — média global de 152 por
  10.000 trabalhadores na indústria, Alemanha 469, Singapura 873, Coreia do Sul 1.066 —
  <https://ifr.org/news/robot_density-highest-in-south-korea-singapore-and-germany/> (acedido em 01/12/2026).
- [8] McKinsey & Company — *The robotics revolution: Scaling beyond the pilot phase*
  (julho de 2025): payback médio realizado de 1,3 anos, exigência média dos clientes de
  2,4 anos e recomendação de "payback needs to go below one year" —
  <https://www.mckinsey.com/capabilities/operations/our-insights/the-robotics-revolution-scaling-beyond-the-pilot-phase>
  (acedido em 01/12/2026); e *Automation and the talent challenge in American manufacturing*
  (julho de 2024): payback de automação hoje entre 1 e 3 anos, contra 5 a 8 anos
  historicamente — <https://www.mckinsey.com/capabilities/operations/our-insights/automation-and-the-talent-challenge-in-american-manufacturing>
  (acedido em 01/12/2026).
- Base interna do estudo: `docs/solucao/business-case.md` (Bloco A, Bloco B e as três
  bolsas), `docs/solucao/resumo-solucao.md` (roteiro de 9 etapas e curva de capacidade),
  `docs/solucao/lean-canvas-pauta.md` (os nove blocos e os requisitos VC-xx),
  `docs/solucao/blueprint-cadeia.md` (o dinheiro em cada elo) e
  `docs/solucao/modelo/premissas.csv` (as premissas com selo).
