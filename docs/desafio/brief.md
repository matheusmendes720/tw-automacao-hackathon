# Brief — Desafio Grand Prix SENAI de Inovação 2026 (TW Automação)

> **CONFIDENCIAL.** Brief apresentado pela TW Automação em 30/11/2026, 14h, no SENAI Dendezeiros.
> Coberto pela cláusula de sigilo do Regulamento (item 5.1.f). Não reproduzir em repo público.

## 1. Quem pede e o que precisa

A **TW Automação** (TW Manutenção e Automação Industrial Ltda — CNPJ 11.609.786/0001-65,
Lauro de Freitas/BA, porte ME, Simples Nacional, capital social R\$ 100.000) quer reduzir o
trabalho manual na montagem mecânica de **skids**, **sistemas de bombeamento** e **quadros/painéis**,
e quer passar a **saber o prazo de entrega**.

## 2. O texto do desafio (transcrição da apresentação)

> **Detalhamento:** hoje, realizamos as montagens mecânicas (Skid, sistemas de bombeamento e
> quadros/painéis) sem saber o prazo que vamos entregar. Existe uma otimização da mão de obra
> que acaba atrapalhando no desenvolvimento dos serviços. Muitas vezes, a mão de obra acaba sendo
> alocada em outro serviço externo. Falta padronização e ergonomia. Queremos gerar o menor
> trabalho manual possível, com menor custo atrelado ao equipamento.

**Benefícios esperados:** maior agilidade na entrega · menor custo possível · padronização ·
ergonomia · conhecimento da capacidade de produção.

**Restrições:** falta de estrutura · empresa de pequeno porte com pouco orçamento para
[materiais de produção].

**Referência visual:** os skids apresentados são conjuntos de bombeamento pintado de vermelho
com quadro de comando, tubulação e instrumentos.

## 3. Contexto do cliente que já sabemos (OSINT de 30/11/2026)

- Equipa pública: sócio-gerente, técnico de automação (CLP, inversores, IHMs, CAD de painéis),
  chefe de oficina, montadores de painéis, estagiário. **Sem time de software.**
- Linha "Industrialização de Sistemas": skids pré-conectados Plug & Play, **garantia única**,
  **contato único**, atendimento às NBRs.
- Três sócios decidem; venda por relacionamento; **CAPEX baixo obrigatório**.
- O site/app da empresa são terceirizados — hoje não têm camada de dados própria.
- Concorrência local a vender supervisão/telemetria: TwoTech, Mercato, Alfacomp, Chaya, Dínamo.

## 4. O que temos de entregar

| # | Entregável | Prazo |
|---|---|---|
| 1 | Resumo da solução (Lean Canvas) | até 02/12 |
| 2 | Protótipo de baixa fidelidade (demonstrável) | até 03/12, 8h |
| 3 | Pitch — 5 min + 3 min de perguntas | 03/12, 14h |

## 5. Equipa

5 alunos de **Desenvolvimento de Sistemas, Logística, Administração e Edificações** (sem
Eletrotécnica → a competência de oficina e de painel entra **pelo mentor da TW**).

## 6. Comportamento que o protótipo tem de ter

O que a TW hoje **não consegue** e que o protótipo tem de mostrar:

1. Partir de uma encomenda (skid) e **chegar a uma data de entrega prometida**.
2. Mostrar a **capacidade de produção** (carga vs. capacidade) e o **gap**.
3. Mostrar o efeito de **mão de obra alocada a outro serviço** sobre essa data.
4. Mostrar a **padronização** (instrução de trabalho por etapa, lista de materiais/kit,
   check-list de testes).
5. Mostrar o **custo atrelado ao equipamento** (horas-homem standard × valor da hora).

## 7. Não-objetivos

- Não é ERP. Não substitui o sistema da empresa. Não é um dashboard de SCADA.
- Não exige hardware novo. Não exige integração com sistemas existentes.
- Não promete meta de produção sem medir: o que não for medido, fica marcado como estimativa.
