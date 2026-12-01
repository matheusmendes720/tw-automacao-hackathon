# Blueprint da cadeia de valor — o dinheiro em cada elo

## TL;DR

A PAUTA não está num ponto da cadeia: ela actua no elo onde o trabalho se executa e
**mede a passagem entre os elos**. Este documento segue o dinheiro de elo em elo, da
demanda que entra à manutenção que fecha, e diz em cada um: o que entra, o que sai,
**quanto dinheiro atravessa**, o que a PAUTA muda, o KPI que mede a mudança e o portão
que ela abre.

Os seis elos:

| Elo | Nome | O dinheiro que atravessa | A alavanca da PAUTA |
|---|---|---|---|
| E1 | Demanda — o segmento âncora | sem número no modelo (preço do skid em aberto) | nenhuma directa; mede o risco |
| E2 | Encaminhamento — da demanda à especificação | sem número no modelo (não cronometrado) | nenhuma directa; é o elo onde a demanda se perde |
| E3 | Planejamento de specs e manufatura | **R$ 1.822,50** por skid | remove 13,3 h por skid — 32,8% do custo de mão de obra do elo |
| E4 | Logística — expedição, transporte e instalação | **R$ 271,69** por skid de custo de não conformidade | recupera a fatia recuperável: R$ 108,68 por skid |
| E5 | Manutenção — pós-venda | sem número no modelo (preço e contrato em aberto) | é aqui que o programa é pago |
| E6 | Retorno da medição ao método | custo de **R$ 180** por mês | é o único elo que cresce com o tempo |

**A regra que atravessa o documento:** onde o modelo tem número, o número vem do
ficheiro de resultados; onde não tem, o texto diz porquê e manda a lacuna para a §6.
Nenhum valor foi inventado para preencher um espaço.

## 1. A cadeia

```
   E1 demanda ──▶ E2 encaminhamento ──▶ E3 specs e manufatura ──▶ E4 logistica ──▶ E5 manutencao
        ▲                                                                          │
        │                                                                          ▼
        └──────────── E6 retorno da medicao ao metodo  ◀───────────────────────────┘
```

A cadeia completa da operação tem catorze elos; este blueprint segue os seis em que o
dinheiro muda de forma. O mapa completo está em
`docs/knowledge-base/diagramas.html`.

## 2. Elo a elo

### E1 — Demanda — o segmento ancora

**O que entra:** pedido de integracao com escopo.  
**O que sai:** demanda confirmada e encaminhada.

| | |
|---|---|
| **O dinheiro neste elo** | sem número no modelo — o preco do skid nao esta confirmado (lacuna M2): o valor deste elo e a receita da operacao, que o modelo nao mede — mede o custo de servir |
| **Custo que atravessa o elo** | não cronometrado (lacuna) |
| **A alavanca da PAUTA** | nenhuma directa: a PAUTA nao cria demanda, reduz o custo de servir a demanda que ja existe |
| **O KPI que a mede** | pedidos confirmados por mes, medidos por 3 meses seguidos |
| **O portão que abre** | a concentracao da demanda e o risco nº1: o caso base assume toda a demanda modelada no segmento ancora |

### E2 — Encaminhamento — da demanda a especificacao

**O que entra:** demanda confirmada.  
**O que sai:** escopo, specs e prazo de fabricacao.

| | |
|---|---|
| **O dinheiro neste elo** | sem número no modelo — as horas de triagem e especificacao nao estao cronometradas (lacuna M4): e o primeiro ponto onde a demanda se perde antes de chegar ao modelo |
| **Custo que atravessa o elo** | não cronometrado (lacuna) |
| **A alavanca da PAUTA** | nenhuma directa: a PAUTA comeca na execucao; o encaminhamento e o elo que responde pela qualidade do que entra |
| **O KPI que a mede** | % de pedidos com escopo completo na entrada da fabricacao |
| **O portão que abre** | sem escopo completo, o tempo-padrao nao se aplica e a poupanca do Bloco A nao se realiza |

### E3 — Planejamento de specs e manufatura

**O que entra:** specs e lista de materiais.  
**O que sai:** skid montado e testado.

| | |
|---|---|
| **O dinheiro neste elo** | **R$ 1.822,50** por skid — custo de mao de obra que atravessa este elo, por skid, ao valor-hora base |
| **Custo que atravessa o elo** | **R$ 10.935** por mês, no caso base de 6 skids |
| **A alavanca da PAUTA** | a PAUTA retira 13,30 h por skid (32,8% do custo de mao de obra do elo): 598,50 R$ por skid |
| **O KPI que a mede** | horas-homem por skid, cronometradas e actualizadas a cada revisao |
| **O portão que abre** | e este elo que abre o portao da robotizacao: o HH medido diz o que uma celula robotizada teria de substituir |

### E4 — Logistica — expedicao, transporte e instalacao

**O que entra:** skid montado.  
**O que sai:** skid instalado e aceite pelo cliente.

| | |
|---|---|
| **O dinheiro neste elo** | **R$ 271,69** por skid — custo de nao conformidade que chega a este elo, por skid, com 17,5% de retrabalho sobre as horas de montagem |
| **Custo que atravessa o elo** | **R$ 1.630,13** por mês, no caso base de 6 skids |
| **A alavanca da PAUTA** | a fatia recuperavel (40,0% do retrabalho) e o que o checklist de expedicao recupera: 108,67 R$ por skid |
| **O KPI que a mede** | % de skids expedidos sem pendencia, e horas de retrabalho registadas na expedicao |
| **O portão que abre** | expedicao sem pendencia e pre-requisito do upgrade do contrato de manutencao |

### E5 — Manutencao — pos-venda

**O que entra:** instalacao aceite e garantia.  
**O que sai:** renovacao do contrato de manutencao.

| | |
|---|---|
| **O dinheiro neste elo** | sem número no modelo — o custo da qualidade nao conformidade situa-se entre 15% e 20% das vendas (regra ASQ); sem o preco do skid, o modelo nao converte esta faixa em R$ por skid |
| **Custo que atravessa o elo** | não cronometrado (lacuna) |
| **A alavanca da PAUTA** | e aqui que o programa e pago: e a bolsa de upgrade do contrato de manutencao, em vez de corte de folha ou piloto gratuito |
| **O KPI que a mede** | chamadas de manutencao por skid instalado e horas gastas por chamada |
| **O portão que abre** | o upgrade do contrato so se sustenta se as horas de manutencao por skid cairem de forma mensuravel |

### E6 — Retorno da medicao ao metodo

**O que entra:** tempo-padrao medido, retrabalho registado, capacidade ocupada.  
**O que sai:** revisao do roteiro (R1) e do plano.

| | |
|---|---|
| **O dinheiro neste elo** | sem número no modelo — o valor deste elo e a composicao: cada retrabalho evitado alimenta a revisao seguinte, e o custo do programa nunca para de ser medido |
| **Custo que atravessa o elo** | **R$ 180** por mês, no caso base de 6 skids |
| **A alavanca da PAUTA** | e o unico elo que cresce com o tempo em vez de se gastar: e o que distingue um metodo de uma folha de Excel |
| **O KPI que a mede** | horas de sustentacao gastas e numero de revisoes do roteiro por ano |
| **O portão que abre** | sem este elo, o ganho de hoje desfaz-se em dois anos sem que ninguem perceba |


## 3. As três bolsas — quem paga, e em que elo

O `docs/solucao/business-case.md` já identificou as três formas de o programa ser
pago. O que o blueprint acrescenta é **em que elo da cadeia cada uma cai** — porque é
isso que determina se o dinheiro entra ou se é apenas custo evitado.

| Bolsa | Elo | O que é | Natureza do dinheiro |
|---|---|---|---|
| **Custo já pago** | E3 | A mão de obra que a operação gasta e a PAUTA devolve (13,3 h por skid, R$ 598,50 por skid) | **Não é receita.** É custo evitado e capacidade liberada. Vira receita só se o preço do skid for conhecido (lacuna M2) ou se a operação conseguir vender mais com a mesma gente. |
| **Piloto pago** | E1 e E2 | Um período pago, com escopo e critério de conversão escritos antes de começar | **Receita de entrada.** Compra a medição — e é a única bolsa que não depende do preço do skid. |
| **Upgrade do contrato de manutenção** | E5 | O cliente passa a pagar por um serviço que antes era de apoio, porque o registo permite medir as horas | **Receita de recorrência.** É a bolsa mais vasta e a mais difícil: exige que as horas de manutenção por skid caiam de forma mensurável. |

**A ordem é deliberada:** o piloto pago primeiro (é o que financia a medição), o custo
já pago a seguir (é o que sustenta o caso interno), e o upgrade do contrato por último
(é o que exige prova). Inverter esta ordem — prometer o upgrade antes de ter o registo
— é o caminho mais curto para um contrato de manutenção que não se consegue defender.

## 4. Onde o dinheiro se perde

Quatro fugas, na ordem em que o dinheiro sai. As três primeiras são mensuráveis
hoje; a quarta é o motivo de o programa existir.

| # | Onde se perde | Como aparece | O que a PAUTA faz |
|---|---|---|---|
| 1 | **E2 — a demanda chega incompleta** | Sem escopo fechado, o tempo-padrão não se aplica: a assembler trabalha "de memória" e a medição não se compara com nada | Nada directamente — mas é medido: VC-01 e o KPI de escopo completo |
| 2 | **E3 — retrabalho na montagem** | 17,5% das horas de montagem, cerca de R$ 271,69 por skid | Bloco B: recupera a fatia recuperável, R$ 108,68 por skid |
| 3 | **E4 — expedição com pendência** | O skid chega ao cliente com item em falta e o custo do erro volta para a operação, já instalado | Checklist de expedição (VC-03) e registo por skid (VC-04) |
| 4 | **E5 — manutenção correctiva** | O custo da não conformidade fica entre 15% e 20% das vendas [1]; o downtime não planejado tem custo na ordem de milhares de dólares por hora [2] | O registo por skid é o que permite oferecer manutenção preventiva em vez de correctiva |

**A leitura honesta da fuga 4:** é a maior das quatro e a única que o modelo **não**
quantifica. Entre 15% e 20% das vendas é uma faixa conhecida, não uma medição desta
operação; e o número de downtime [2] é de outro mercado e noutra moeda. É por isso
que a bolsa do upgrade do contrato é a mais valiosa do blueprint — e a que exige mais
trabalho antes de se poder vender.

## 5. O portão em cada elo

Cada elo tem um portão: a condição medida que autoriza a passagem ao seguinte nível
de investimento.

| Elo | Portão | Quem o mede | O que abre |
|---|---|---|---|
| E1 | Volume de skids confirmado por 3 meses seguidos | A contagem de ordens | O portão de volume, que é o único que interessa à robotização |
| E2 | % de pedidos com escopo completo | O registo de apontamentos | A medição fiável do tempo-padrão |
| E3 | HH por skid cronometrado e revisto | O Painel de Oficina | A decisão de automatizar o que foi medido |
| E4 | % de skids expedidos sem pendência | O checklist de expedição | O upgrade do contrato de manutenção |
| E5 | Horas de manutenção por skid instalado | A área de manutenção | A receita de recorrência |
| E6 | Horas de sustentação gastas e revisões feitas | O registo de horas do método | Nada — este elo é o que **mantém** os outros abertos |

**A regra de governança dos portões:** um portão só abre com três meses consecutivos
acima do limiar, e nenhum portão abre sem K1 (horas por skid) e K2 (volume) medidos.
Os seis KPIs e os seus limiares estão em
`docs/solucao/viabilidade-economica.md`, §9.

## 6. Lacunas de coleta

| Lacuna | Elo | O que falta | Efeito |
|---|---|---|---|
| M2 | E1 e E5 | O preço do skid | Duas das três bolsas não podem ser convertidas em receita |
| M4 | E2 | As horas de encaminhamento e especificação | O primeiro elo da cadeia fica sem número |
| M3 | E1 | A concentração real da demanda no segmento âncora | Define a exposição do portão de volume |
| M5 | E5 | Quem audita o registo e com que critério | Sustenta a bolsa de recorrência |
| M6 | E6 | O custo real de sustentação depois de estabilizado | O único custo que cresce sem quem decide |
| — | E5 | O custo da não conformidade desta operação, em reais | Hoje só há a faixa de 15% a 20% das vendas [1] |

## Sources

- [1] Associação para a Qualidade (ASQ), *Cost of Quality* — o custo da não conformidade
  representa 15% a 20% das vendas; revisões recentes apontam para 15% a 40% do custo
  total — <https://asq.org/quality-resources/cost-of-quality> e
  <https://jotsjournal.org/articles/10.21061/jts.435> (acedido em 01/12/2026).
- [2] ABB, pesquisa sobre o custo da inatividade não planejada na indústria — ordem de
  US$ 125.000 por hora — <https://new.abb.com/news/pt-br/detail/107660/pesquisa-feita-pela-abb-revela-que-o-tempo-da-inatividade-nao-planejada-custa-us-125-000-por-hora>
  (acedido em 01/12/2026). Usado aqui como ordem de grandeza, não como valor do modelo.
- Números do modelo: `docs/solucao/modelo/resultados.json`, secção `cadeia`,
  gerado por `docs/solucao/modelo/calcular.mjs` a partir de
  `docs/solucao/modelo/premissas.csv`.
- Cadeia de valor completa, processo por área e curva de capacidade:
  `docs/knowledge-base/diagramas.html`.
- As três bolsas e o Bloco A: `docs/solucao/business-case.md`.
- Os seis KPIs e os portões: `docs/solucao/viabilidade-economica.md`, §9.
