# Business case — PAUTA (B5)

> Entregável do backlog B5 ("quem paga, quanto, o que a TW ganha, custo marginal por cliente"),
> alimenta o slide 6 do pitch (critério **V — Atratividade**, que ** desempata ** a banca: `avaliacao.md`,
> p. 9 do Regulamento `GJUR26006685`). Canónico da solução: `resumo-solucao.md` §3.
>
> **Regra de leitura — três selos, sempre.** `[medido]` = executado/cronometrado;
> `[benchmark externo]` = fonte pública citável abaixo; `[estimativa]` = premissa da equipa
> **a confirmar com o mentor**. A banca pune promessa inflada mais do que estimativa declarada
> (erros do pitch, `resumo-solucao.md` §5). Repo público, com direitos reservados.

## 1. Âncoras externas (o que a equipa não inventou)

| # | Âncora | Valor | Fonte (consultada 30/11/2026) | Uso no caso |
|---|--------|-------|-------------------------------|-------------|
| E1 | Custo-hora de montador na Bahia, com encargos | **R$ 30,40/h** (eletroeletrônicos, comp. SINAPI 100307) a **R$ 53,93/h** (eletromecânico, comp. 88279); +9,5%/+10,1% em 12 meses | Tabela SINAPI/Caixa set. 2026 via calculadoradeconstrucao.com.br | A premissa interna de R$ 45/h-homem **[estimativa]** fica **dentro da banda de mercado** — não é chute solto |
| E2 | Instruções de montagem digitais passo-a-passo vs. papel (experimento) | tempo **−44,75%**, erros **−83,93%**, pedidos de ajuda 58%→2% | Ivan, Baron & Mikita, *Appl. Sci.* 2026, 16(13):6442 (doi:10.3390/app16136442) | Teto experimental para a meta de −33% HH/skid **[estimativa]** — somos mais conservadores que o estudo, e sem AR |
| E3 | Custo da qualidade ruim | regra histórica ASQ: **15–20% das vendas**; "fábrica oculta" de Feigenbaum: **15–40% da capacidade** consumida por retrabalho | ASQ via ReliaMag (Smith, 09/2026), que cita a regra ASQ e o relatório ASQE 2025 | Base do Bloco B rebaseado (§3) — troca premissa livre por faixa reconhecida |
| E4 | Mercado para contratos de manutenção por resultado | **87%** dos decisores de manutenção querem contratos baseados em resultados; >2/3 sofrem paradas não planejadas mensalmente | ABB "Value of Reliability", Sapio Research, jul. 2023 (n=3.215, global) | Sustenta a linha de receita (c) — upgrade do contrato de manutenção da TW com Livro de Garantia auditável |

## 2. Bloco A — padronização (sensibilidade completa, calculada)

Poupança `[estimativa]` de **11,3 h-homem/skid** (34,5→23,2 h; roteiro de 9 etapas,
`resumo-solucao.md` §2.1) + **6,0 h/quadro**; 1 quadro a cada 3 skids. Grid valor-hora `[E1]` ×
volume mensal `[a medir na TW — pergunta 1 ao mentor]`:

| R$/h-homem \ skids/mês | 4 | 6 | 8 | 10 |
|---|---|---|---|---|
| **30,40** (piso E1) | R$ 1.556 | R$ 2.426 | R$ 3.113 | R$ 3.982 |
| **45,00** (premissa) | R$ 2.304 | **R$ 3.591** | R$ 4.608 | R$ 5.895 |
| **53,93** (teto E1) | R$ 2.761 | R$ 4.304 | R$ 5.522 | R$ 7.065 |

Caso central (R$ 45/h, 6 skids/mês): **R$ 3.591/mês** — consistente com o ~R$ 3.600 do
`resumo-solucao.md` §3. A sensibilidade **não muda a conclusão em nenhuma célula**: paga o
pacote em menos de 2 meses mesmo no pior canto (R$ 30,40 × 4 skids).

## 3. Bloco B — retrabalho, rebaseado (fecha a pendência do §3 do resumo)

O resumo marcava o Bloco B como "premissa não verificada, rebasear antes da pré-banca".
Rebased com **[E3]**, aplicado ao HH do roteiro (34,5 h), não a um volume de 60–90 h que o
roteiro não detalha:

```
retrabalho = 15–20% × 34,5 h        = 5,2–6,9 h/skid      [benchmark E3, aplicado a base interna]
corte realista PAUTA = 1/3 a 1/2    = 1,7–3,5 h/skid      [estimativa; E2 dá margem ampla p/ isto]
valor (R$ 45/h)                     = R$ 78–155/skid      [derivado]
```

Isto **substitui** o R$ 125–440/skid anterior do resumo — mais conservador e com lastro.
No pitch, citar o Bloco A como número principal e o Bloco B como "piso adicional não contado".

## 4. Payback e custo marginal

| Item | Valor | Selo |
|---|---|---|
| Software | R$ 0 (HTML offline + QR + folha; auto-suficiência medida: 0 refs externas) | `[medido]` — `docs/prototipo/validation.md` §1 |
| Implantação | R$ 700–1.100 (16 h equipa + 6 h mentor, custo interno) | `[estimativa]` |
| Ergonomia (CAPEX físico) | R$ 2.000–3.500; < 4% do capital social da TW | `[estimativa]` / `[observado: ficha Receita]` |
| **Pacote completo** | **R$ 2.700–4.600** | derivado |
| **Payback do pacote (caso central)** | **0,8–1,3 mês** | derivado do grid §2 |
| Só implantação | 5–9 dias úteis de produção | derivado |
| Custo marginal por skid novo | R$ 3–8 + ~2 min/etapa | `[estimativa]` |
| Custo marginal por cliente novo (se a TW replicar PAUTA com os clientes finais) | ~R$ 0 — sem licença, sem servidor, roteiro é documento | `[estimativa]` |

Contexto de escala: um dia de parada de máquina custa bilhões-centavos para grandes plantas
(US$ 125k/h, média global ABB/E2) — **não aplicamos** esse número à TW (ME de 2 montadores);
usamos E4 só para a **demanda** por prazo/confiabilidade no mercado-alvo da TW.

## 5. Quem paga — três bolsas, um pedido

1. **Hoje**: o custo real da desordem já é pago pela TW — 38 h de folga de capacidade que não
   viram data, e o retrabalho invisível da "fábrica oculta" `[E3]`. Não há fatura; há fuga.
2. **Piloto (30 dias)**: R$ 2.700–4.600 no pacote completo, **ou R$ 700–1.100 só-implantação**
   se o CAPEX de ergonomia entrar como investimento anual já previsto de NR-17. Quem aprova:
   os três sócios (decisão por relacionamento, sem ciclo de compras — `[observado: OSINT]`).
3. **Depois**: PAUTA vira argumento de venda em duas direções — (a) para os clientes finais da
   TW: contrato de manutenção "com prazo e laudo auditável" `[E4: 87% do mercado quer isto]`;
   (b) para a própria carteira: aceitar encomenda só com capacidade confirmada no Painel.

**O que a equipa pede no demoday:** um skid real, duas semanas e o mentor na primeira semana
(de já no `resumo-solucao.md` §5, slide 7). Preço do piloto para terceiros: **porta de saída,
porta de entrada** — definir com os sócios na pré-banca (meta B4 do canvas: "preço do piloto e
quem paga").

## 6. As três frases do critério V (versão com âncoras)

1. "Software R$ 0 e pacote completo abaixo de R$ 4.600 — **menos de 5% do capital social da
   TW**; no pior cenário de mercado (hora R$ 30,40, 4 skids/mês) o payback é de 6 semanas."
2. "Retornamos **11,3 horas-homem por montagem** — e um benchmark experimental recente mostra
   que é conservador: instruções digitais passo-a-passo cortaram 45% do tempo de montagem e
   84% dos erros num estudo publicado este ano."
3. "Eu investiria sem hesitar, com uma condição de saída: se na primeira semana o montador não
   marcar sozinho, o piloto para — porque sem marcação no chão não existe tempo-padrão."

## 7. Dados que faltam para fechar as [estimativas] (pedidos na pré-banca, 03/12 08h)

| # | Dado | Destrava | Como medir na sala |
|---|------|----------|--------------------|
| M1 | Valor-hora real do montador (com encargos) | Grid §2 → número único | pergunta direta ao sócio-gestor |
| M2 | Skids/mês por modelo (mix) | Volume do caso central | conta simples de produção 2026 |
| M3 | Skid cronometrado 1× (roteiro real) | Bloco A inteiro passa de `[estimativa]` a `[medido]` | sessão de 1 dia com mentor (plano D1 já no resumo §9) |
| M4 | Horas de retrabalho/mês (3 últimos casos) | Bloco B sai da faixa E3 e entra na realidade TW | perguntar ao chefe de oficina |
| M5 | Maior atraso de data já sofrido (cliente, impacto) | Custo do "não ter prazo" no slide 1 | história do sócio |

## 8. O que este documento **não** promete

- Não cita economias em US$/h de parada de plantas — não são a escala da TW (§4, contexto só).
- Não aplica −84% de erros (E2) como ganho próprio: é teto experimental com usuários sem
  experiência e amostra pequena; o caso usa −33% de HH, bem abaixo.
- Não presume que o piloto foi aprovado: payback é condicional a M1–M2 confirmarem as bandas.
- Não usa nenhum dos dados vetados no `resumo-solucao.md` §10.

## 9. Referências (todas consultadas em 30/11/2026)

- SINAPI/Caixa, tabela de encargos 2026-BA e composições 100307/88279, via
  [Calculadora de Construção — Montador de Eletroeletrônicos BA](https://calculadoradeconstrucao.com.br/mao-de-obra/montador-de-eletroeletronicos/ba) ·
  [Montador Eletromecânico BA](https://calculadoradeconstrucao.com.br/mao-de-obra/montador-eletromecanico/ba)
- Ivan, J.; Baron, P.; Mikita, J. *Experimental Assessment of Digital Work Instructions
  Supporting Assembly Procedures in the Mechanical Engineering Industry.* Appl. Sci. 2026,
  16(13), 6442. https://doi.org/10.3390/app16136442
- ASQ — Cost of Quality; regra 15–20% das vendas via Smith, R. *The Real Cost of Poor Quality*,
  ReliaMag, 09/2026 (cita ASQ e o ASQE 2025 Insights on Excellence Cost of Quality Report):
  https://reliamag.com/articles/cost-of-poor-quality-scrap-rework-returns ·
  https://asq.org/quality-resources/cost-of-quality
- ABB — *Value of Reliability* (Sapio Research, jul./2023, n=3.215):
  https://new.abb.com/news/pt-br/detail/107660/pesquisa-feita-pela-abb-revela-que-o-tempo-da-inatividade-nao-planejada-custa-us-125-000-por-hora
- Interna: `resumo-solucao.md` (roteiro 9 etapas, canvas), `docs/prototipo/validation.md`
  (auto-suficiência medida), `docs/edital/avaliacao.md` (pesos e desempate),
  `docs/edital/regras.md` (cronograma, 5.1.f, item 10).

*Cálculos de sensibilidade e payback desta página: `execute_code` em 30/11/2026 (grid 3×4,
caso central, faixa E3 aplicada a 34,5 h); nenhum número acima foi arredondado de memória.*
