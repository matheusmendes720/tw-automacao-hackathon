# Lean Canvas de negócio da PAUTA — reconstrução e requisitos

## TL;DR

Este documento é o **Lean Canvas de negócio da PAUTA** reconstruído a partir do que já
está medido no repositório, não a partir de intenções. São nove blocos, e cada bloco
tem requisitos com identificador próprio (`VC-xx`), para que o canvas possa ser
discutido, corrigido e auditado bloco a bloco.

A tese do canvas cabe numa frase: **a PAUTA não vende automação, vende registo e
capacidade**. A operação de montagem de skids já existe, com pessoas, horas e material;
o que não existe é o registo do que se faz. O registo é o que converte tempo solto em
tempo-padrão, tempo-padrão em custo conhecido, e custo conhecido em proposta com número.

O bloco 7 (Métricas-chave) é o que amarra este canvas ao estudo de viabilidade: as
seis métricas do canvas são exactamente as seis métricas que abrem — ou fecham — os
portões de investimento futuro descritos no estudo de viabilidade económica que
acompanha esta peça.

**Sobre o cliente âncora.** O canvas modela o **cliente âncora** pelo papel que exerce
— o foco de volume que dita o ritmo da oficina — e não pelo nome. A identificação
nominal do segmento âncora não é versionada neste repositório (cláusula 5.1.f do
edital): vive na área reservada, fora do git. O estudo trata-o como premissa com selo,
não como facto.

## 1. Como este canvas se usa

O Lean Canvas responde a nove perguntas, nesta ordem [1]. A regra de ouro do formato é
que cada bloco se completa com o que se sabe e com o que falta saber — nunca com
afirmação sem lastro.

| # | Bloco | A pergunta que o bloco responde |
|---|---|---|
| 1 | Problema | Quem sofre, e quanto? |
| 2 | Segmentos de clientes | Quem é, e quem não é? |
| 3 | Proposta de valor única | Por que este e não outro? |
| 4 | Solução | O que entra na caixa? |
| 5 | Fontes de receita | Como se ganha dinheiro? |
| 6 | Estrutura de custos | O que consome o ganho? |
| 7 | Métricas-chave | O que se mede para saber se funciona? |
| 8 | Vantagem injusta | Por que não copiam? |
| 9 | Canais | Como se chega ao cliente? |

Cada requisito da §3 e §4 é uma frase verificável: diz o que tem de ser verdade, como
se verifica, e o que desbloqueia. Requisitos que não desbloqueiam nada são burocracia
e foram cortados.

## 2. O canvas

| Bloco | Resposta da PAUTA | O que ainda falta |
|---|---|---|
| **1. Problema** | A montagem de skids corre a partir de memória e de folha de Excel: 34,5 h-homem por skid [observado, modelo de tempo-padrão a cronometrar], 15% a 20% das horas perdidas em retrabalho [1], nenhum registo que prove como o skid foi feito, e um tecto de 8 skids por mês com duas pessoas. | Cronometragem real do roteiro (M1) e o preço do skid (M2). |
| **2. Segmentos de clientes** | Quatro: o **cliente âncora**, que dita o volume no curto prazo; os **clientes de integração de skid**, que pagam o escopo; os **clientes de upgrade de linha existente**, que entram pelo contrato de manutenção; e a **oficina**, que é cliente interno do sistema. | O perfil do cliente âncora por porte e prazo, e a sua concentração real. |
| **3. Proposta de valor única** | *Cada skid sai da oficina com um registo que prova como foi feito — e a mesma oficina produz mais com as mesmas pessoas.* | A prova tem de ser auditável por terceiros (M5). |
| **4. Solução** | O **método** (roteiro de 9 etapas, tempo-padrão, kit de materiais, checklist de expedição), o **registo** (painel de oficina, offline, por etapa) e o **painel de capacidade** (curva de 8 → 12 skids por mês). | OPainel de Oficina ainda é protótipo: falta o registo real em uso. |
| **5. Fontes de receita** | Quatro bolsas, nesta ordem de Bratton [2]: **custo já pago** (a mão de obra que a operação gasta e a PAUTA devolve — valor de capacidade, não de receita), **upgrade do contrato de manutenção** (a receita que o registo sustenta), **piloto pago**, e o **preço do escopo de integração**. | O preço por skid (M2) e o valor do upgrade de manutenção. |
| **6. Estrutura de custos** | CAPEX de ergonomia R$ 2.750 e implantação R$ 900 (total R$ 3.650 no caso base); OPEX de R$ 3 por skid, 3 minutos de registo por skid e **R$ 180 por mês de sustentação do método** — que o business case original não contava. | O custo real de sustentação, medido em uso (M6). |
| **7. Métricas-chave** | Seis: horas-homem por skid, volume por mês, utilização da capacidade, retrabalho sobre as horas de montagem, custo de sustentação e pessoas a marcar registo. | Todas as seis precisam de linha de base medida. |
| **8. Vantagem injusta** | O tempo-padrão já cronometrado da operação; a curva de capacidade construída; o registo que hoje vive em papel e Excel, e que uma vez registado vira ativo; a relação com o cliente âncora. | A migração do registo em papel tem de começar antes de um concorrente o fazer. |
| **9. Canais** | Proposta técnica (com plano de capacidade anexo), venda directa ao cliente âncora, canal de pós-venda pelo contrato de manutenção, e a demonstração dentro da própria oficina. | O plano de capacidade como anexo padrão ainda não é práctica. |

## 3. Requisitos por bloco — problema e segmentos

### 3.1 Bloco 1 — Problema

| id | Requisito | Como se verifica | O que desbloqueia |
|---|---|---|---|
| `VC-01` | Cada etapa do roteiro tem tempo-padrão medido, não estimado. | Cronometragem com registo por etapa no Painel de Oficina. | O Bloco A do estudo (R$ 3.591 por mês): sem tempo-padrão não há linha de base. |
| `VC-02` | O tempo gasto por etapa fica registado no momento, com quem o fez. | Apontamentos por etapa no Painel de Oficina. | A curva de capacidade e o cálculo de retrabalho. |
| `VC-03` | Nenhum skid é expedido sem os itens do kit conferidos. | Checklist de expedição com bloqueio. | O corte de retrabalho que entra no fabrico (Bloco B). |
| `VC-04` | Cada skid entregue tem um registo que sobrevive ao ano e é auditável por terceiro. | Registo datado, sem dependência de memória individual. | O upgrade do contrato de manutenção. |
| `VC-05` | A data de entrega prometida é calculada a partir da capacidade real, não da espera. | Medidor de capacidade e curva de 8 → 12 skids por mês. | A promessa de prazo e a venda do upgrade. |

### 3.2 Bloco 2 — Segmentos de clientes

| id | Requisito | Como se verifica | O que desbloqueia |
|---|---|---|---|
| `VC-06` | O cliente âncora é servido primeiro, e o seu volume é medido todos os meses. | Contagem de ordens concluídas por mês, três meses seguidos. | O portão de volume: sem ele, nenhuma tecnologia futura se justifica. |
| `VC-07` | O cliente de upgrade entra pelo contrato de manutenção existente, sem novo produto. | Proposta de upgrade anexada ao contrato de manutenção em vigor. | A bolsa de receita que não depende de novo venda. |
| `VC-08` | A oficina é cliente do sistema: quem executa é o primeiro a ser servido. | Painel de Oficina em uso diário na montagem. | A adopção real, que é o que a rampa de 5 meses mede. |
| `VC-09` | O perfil de cada cliente (porte, prazo, tipo de escopo) está escrito. | Ficha por cliente no dossiê comercial. | A decisão sobre o que não vender. |
| `VC-10` | A identificação nominal do cliente âncora não sai do repositório público. | Revisão do conteúdo antes de cada commit. | A regra de sigilo 5.1.f do edital. |

## 4. Requisitos por bloco — proposta, solução, receita e custos

### 4.1 Bloco 3 — Proposta de valor única

| id | Requisito | Como se verifica | O que desbloqueia |
|---|---|---|---|
| `VC-11` | A proposta diz, em uma frase, o que muda para o cliente: prova e capacidade. | Texto único usado em proposta, painel e pitch. | A clareza que o critério V da banca avalia. |
| `VC-12` | A prova de execução acompanha o skid entregue. | Registo por skid, exportável. | O upgrade do contrato de manutenção. |

### 4.2 Bloco 4 — Solução

| id | Requisito | Como se verifica | O que desbloqueia |
|---|---|---|---|
| `VC-13` | O método tem uma só versão, com revisão datada e número de revisão. | Cabeçalho do roteiro com revisão vigente. | A auditoria: um método sem versão não é um método. |
| `VC-14` | O registo funciona sem rede, na oficina, no chão de fábrica. | Painel de Oficina offline, testado no browser. | A adopção real: um sistema que precisa de rede não entra na oficina. |
| `VC-15` | O kit de materiais é a fonte da verdade do que vai num skid. | Lista do kit ligada ao registo de cada skid. | A reducao de retrabalho na expedição. |
| `VC-16` | O roteiro é revisto pelo menos uma vez por semestre, com os números medidos. | Revisão R1 datada e as horas antes/depois. | A manutencão do ganho: sem revisão, o ganho desfaz-se. |
| `VC-17` | A capacidade publicada é a capacidade medida, não a nominal. | Curva de capacidade do Painel de Oficina. | A promessa de prazo e a honestidade do pitch. |

### 4.3 Bloco 5 — Fontes de receita

| id | Requisito | Como se verifica | O que desbloqueia |
|---|---|---|---|
| `VC-18` | Cada entrega referencia o skid registado no PAUTA. | Número do skid no registo e na expedição. | A medicao da bolsa de custo já pago. |
| `VC-19` | O upgrade do contrato de manutenção tem uma métrica associada e um preço. | Métrica de horas de manutenção por skid e preço no contrato. | A receita que nao depende de novo pedido. |
| `VC-20` | O piloto pago tem um critério de conversão escrito antes de começar. | Cláusula de conversão no termo do piloto. | A receita de piloto, que sem critério vira trabalho grátis. |
| `VC-21` | O preço do skid é escrito e versionado assim que for confirmado. | Ficha comercial com preço e data. | A conversão da capacidade liberada em receita (lacuna M2). |

### 4.4 Bloco 6 — Estrutura de custos

| id | Requisito | Como se verifica | O que desbloqueia |
|---|---|---|---|
| `VC-22` | Toda a linha do modelo tem selo e fonte. | `docs/solucao/modelo/premissas.csv`, uma linha por premissa. | A confiança no estudo: sem selo, não há número que se possa citar. |
| `VC-23` | O custo de sustentação do programa é medido em horas, não orçado. | Horas registadas de manutenção do método. | O guarda-corpo do VPL: o custo de manter o método nunca foi de graça. |
| `VC-24` | O custo marginal por skid é medido e monitorizado. | Consumíveis e minutos de registo por skid. | O custo real de servir mais volume. |
| `VC-25` | O custo da não conformidade é medido, não estimado. | Horas de retrabalho apontadas por etapa. | O Bloco B e o upgrade do contrato de manutenção. |

### 4.5 Bloco 7 — Métricas-chave

| id | Requisito | Como se verifica | O que desbloqueia |
|---|---|---|---|
| `VC-26` | As seis métricas são medidas todos os meses, mesmo quando nao ha modo de o mudar. | Painel de Oficina com histórico mensal. | Qualquer decisão de investimento futuro. |
| `VC-27` | Cada métrica tem um limiar escrito que decide uma ação. | Tabela de limiares no estudo de viabilidade. | A disciplina de portão: sem limiar, o KPI e' decorativo. |
| `VC-28` | Uma métrica que sai de registo por mais de um mês é tratada como incidente. | Registo de lacunas de medição. | A confiança nos números, que é o ativo do programa. |

## 5. Onde o canvas se liga ao dinheiro

O canvas não é uma peça decorativa: cada bloco tem uma linha no modelo.

| Bloco | Onde aparece no modelo |
|---|---|
| 1 Problema | 34,5 h por skid e 15% a 20% de retrabalho — as premissas de entrada. |
| 2 Segmentos | A curva de volume: quanto o segmento âncora entrega, e o que acontece se não entregar. |
| 3 Proposta | A reconciliação: R$ 3.591 por mês é a promessa, medida contra o business case existente. |
| 4 Solução | O tecto de capacidade: as mesmas 285,6 h por mês levam de 8 para 12 skids. |
| 5 Receita | As três bolsas: custo já pago, piloto, upgrade do contrato de manutenção. |
| 6 Custos | R$ 3.650 de entrada, R$ 180 por mês de sustentação, R$ 3 por skid de marginal. |
| 7 Métricas | Os seis KPIs que sustentam cada portão de investimento futuro. |
| 8 Vantagem | O tempo-padrão cronometrado e o registo que, uma vez migrado, é activo. |
| 9 Canais | O plano de capacidade anexado à proposta, que é o que converte venda em volume. |

## 6. Lacunas de coleta

| Lacuna | O que falta | Quem fecha |
|---|---|---|
| M1 | Cronometragem real do roteiro de 9 etapas (os 34,5 h são modelo, não medição). | A oficina, com o Painel de Oficina em uso. |
| M2 | O preço por skid, sem o qual a capacidade liberada não vira receita. | A área comercial. |
| M3 | A concentração real da demanda no segmento âncora. | A contagem de ordens por cliente. |
| M4 | As horas de encaminhamento e especificação, no elo E2 da cadeia. | O registo de apontamentos. |
| M5 | Quem audita o registo, e com que critério. | A área de manutenção. |
| M6 | O custo real de sustentação do método depois de estabilizado. | O registo de horas do método. |

## Sources

- [1] Associação para a Qualidade (ASQ), *Cost of Quality*, regra de 15% a 20% das vendas — <https://asq.org/quality-resources/cost-of-quality> (acedido em 01/12/2026).
- [2] Strategyzer, *The Business Model Canvas* e a sequenciação de Leslie Lamport / Steve Blank para o
  Lean Canvas — <https://www.strategyzer.com/library/the-business-model-canvas> (acedido em 01/12/2026).
- Base interna: `docs/solucao/resumo-solucao.md` (Lean Canvas, roteiro de 9 etapas, curva de capacidade),
  `docs/solucao/business-case.md` (Bloco A e Bloco B, âncoras E1–E4) e
  `docs/solucao/modelo/premissas.csv` (as premissas com selo que sustentam cada linha deste canvas).
- Tempo-padrão e curva de capacidade: `docs/knowledge-base/diagramas.html` (cadeia de valor, processo por
  área e curva de capacidade da engenharia reversa).
- Regras de registo já fixadas para o módulo de PCP: `docs/solucao/requisitos-pcp.md`.
