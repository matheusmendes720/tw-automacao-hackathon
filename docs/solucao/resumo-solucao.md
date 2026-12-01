# Resumo da solução — PAUTA

> **Entregável 6.e do Regulamento GP SENAI** ("resumo da solução" em linguagem de negócio) +
> base do pitch de 5 minutos (6.f). Repo **público**, com direitos reservados: o material
> confidencial da TW não está aqui.
>
> Documento canónico da solução. O protótipo é `prototipo.html`; o registo de design é
> `docs/prototipo/` (brief · estados · validação); o brief da TW é `o brief do desafio (retirado do repositorio)`.

## TL;DR

A TW monta skids, sistemas de bombeamento e quadros sem saber em quantos dias entrega, porque
não tem **tempo-padrão medido**, **sequência fixa** nem **fila com data**. Quando a mão de obra é
desviada para um serviço externo, a data escorrega e ninguém sabe dizer ao cliente o que mudou.

**PAUTA** (Pauta de Produção e Prazos) é a folha de ordem de serviço que responde a três
perguntas que hoje são respondidas no WhatsApp: *o que fazer*, *quanto tempo leva* e *quando fica
pronto*. É uma folha por modelo (BOM + etapas + tempos-padrão + check-list), uma Pauta impressa
por encomenda e um registo de tempos ao fim do turno.

**Não é um ERP e não custa licença.** Custo de implantação estimado em 16 h de equipa + 6 h do
mentor; CAPEX de ergonomia estimado em R$ 2.000 a 3.500. O ganho não está em "fazer mais": está
em **poder prometer uma data e defender essa data** — e em saber, antes de aceitar o pedido, se a
oficina tem capacidade para ele.

---

## 1. Lean Canvas

| Bloco | Conteúdo |
|---|---|
| **Problema** | 1. A TW monta skids, bombeamento e quadros **sem saber o prazo de entrega**. 2. A mão de obra é **desviada para outros serviços** e a data escorrega sem aviso. 3. **Não há padronização**: cada montagem é improvisada. 4. **Não há ergonomia** definida. 5. O **custo não está atrelado ao equipamento**. |
| **Segmentos** | Os três sócios (decidem a carteira); a chefia de oficina (usa a Pauta); o **cliente final que pergunta "quando entrega?"** — hoje sem resposta; os montadores (marcam o que fizeram). |
| **Proposta de valor única** | **Cada montagem sai com prazo confiável e custo conhecido — e a TW sabe a capacidade que tem antes de aceitar o pedido.** |
| **Solução** | PAUTA: (1) biblioteca de modelos versionada (ficha R0→R1); (2) Pauta por encomenda com roteiro, tempos-padrão e check-list; (3) registo de tempos real vs. padrão; (4) Painel de Oficina com carga vs. capacidade; (5) recálculo da data prometida com gatilhos; (6) Check-list de testes + laudo assinado → **Livro de Garantia** exportável; (7) poka-yoke de entrada: sem kit completo, a encomenda não entra na fila. |
| **Canais** | Piloto interno com o mentor da TW → demoday → replicação pelos sócios e pelos clientes finais. **Sem equipa comercial nova.** |
| **Fontes de receita** | (a) venda do piloto/serviço de implantação; (b) **margem recuperada** — horas devolvidas + mais pedidos na mesma capacidade; (c) **upgrade do contrato de manutenção**, que hoje promete atualização diária do equipamento sem produto que a sustente [observado: site da TW]. |
| **Estrutura de custos** | CAPEX de software ≈ R$ 0 (HTML offline + folha de cálculo + QR impresso); implantação ≈ 16 h de equipa + ≈ 6 h do mentor; por skid ≈ R$ 3–8 e ~2 min de preenchimento por etapa; **sem licença, sem servidor**. CAPEX físico de ergonomia: R$ 2.000–3.500 [estimativa]. |
| **Métricas de sucesso** | % de encomendas com data prometida (hoje 0 → meta 100% das novas); entregas na data prometida (não medido → meta ≥ 90%); HH por skid (meta −30% vs. cronometrado); taxa de retrabalho (≤ 5%); pedidos aceites vs. capacidade disponível. |
| **Vantagem injusta** | O **tempo-padrão nasce do chão de fábrica da TW**, com o mentor. Nenhum concorrente de software o tem — e não o pode comprar. |

---

## 2. O método em números

### 2.1 Decomposição de um skid (9 etapas, equipa de 2)

Todos os tempos são **[estimativa]** — prática comum de oficina, a recalibrar por cronometragem de
3 skids (8–16 h-homem de observação).

| # | Etapa | Atual | Alvo | O que muda |
|---|---|---|---|---|
| 1 | Conferência de kit e separação de peças | 45 min | 25 min | BOM por skid + bin etiquetado; poka-yoke de entrada |
| 2 | Base: limpeza, nivelamento, marcação de furos | 60 | 40 | Gabarito de marcação + nível a laser |
| 3 | Fixação de motobombas, alinhamento, aperto controlado | 150 | 110 | Torquímetro com clique, marcação ISO 1703 |
| 4 | Conexões de processo e vedação | 90 | 60 | Kit de vedação pré-cortado, engates pré-conectados |
| 5 | Instrumentação: suporte, furação, tubing | 120 | 80 | Suporte padronizado + gabarito de furação |
| 6 | Elétrica de campo: cabo, aterramento, identificação | 150 | 100 | Berço de cabos, etiquetas, sequenciamento |
| 7 | Quadro de comando: conferência, energização, setpoints | 180 | 120 | Check-list de teste por etapa |
| 8 | Testes funcionais, laudo e assinatura | 150 | 100 | Roteiro de teste com fotos → laudo digital |
| 9 | Acabamento, identificação, expedição | 90 | 60 | Lista de expedição |
| | **Total (relógio, 2 pessoas)** | **1.035 min** | **695 min (−33%)** | **34,5 → 23,2 h-homem/skid** [estimativa] |

Rota do quadro de comando (5 etapas): **540 → 360 min** ⇒ 18,0 → 12,0 h-homem [estimativa].
Rota do skid de pressurização M-01 (7 etapas): **360 → 240 min** ⇒ 12,0 → 8,0 h-homem [estimativa].

### 2.2 Capacidade e a data prometida

```
capacidade por dia   = montadores x 8 h x 0,85 (folga de setup e espera de material)
capacidade da janela = 5 dias úteis x capacidade por dia     → 68,0 h-homem com 2 montadores
demanda na fila      = soma das horas-homem das encomendas COM kit confirmado
data prometida       = simulação FIFO dia a dia na ordem de entrada da fila
```

Medido no protótipo (ver `docs/prototipo/validation.md`):

| Cenário | Capacidade | Demanda na fila | Data da OS-242 | Etiqueta |
|---|---|---|---|---|
| Hoje (2 montadores, ficha R0) | 68,0 h | 30,0 h | **01/12** | No prazo |
| 1 montador alocado a outro serviço | **34,0 h** | 30,0 h | **02/12** | **Em risco** (1 dia útil) |
| 1 montador **+ kit da OS-241 confirmado** | 34,0 h | **64,5 h** | **sem data** | **Sem data** (excede a janela) |
| Ficha R1 aplicada | 68,0 h | 43,2 h | melhora face à linha de base | No prazo |

**A leitura honesta:** a capacidade nominal da janela **não é o gargalo** — a folga é de 38 h e
ainda assim a data não existe. O que trava o prazo é **fluxo**: material que não chega, retrabalho
e tempo-padrão que ninguém fixou. Por isso a Pauta não promete mais produção: **torna visível a
escolha de quando-prometer**, e a decisão de renegociar a data continua da TW.

### 2.3 Ergonomia (o CAPEX que resolve "trabalho manual")

| Medida | Princípio | Custo [estimativa] |
|---|---|---|
| Torquímetro com clique, calibrado | aperto controlado (ISO 1703, ABNT NBR ISO 6789-2) | R$ 350–600 |
| Roletes/carrinho para a base do skid | NR-17 (movimentação manual) | R$ 800–1.500 |
| Bancada rolante/inclinada de montagem | NR-17 17.6 + ISO 6385 | R$ 400–900 |
| Gabarito de marcação/furação | poka-yoke geométrico | R$ 150–400 |
| Berço de cabos + etiquetas | redução de alcance e caminhamento | R$ 100–250 |
| Bins / arranjo de ponto de uso | 5S | R$ 150–300 |
| Luz LED de bancada (~500 lux) | NBR ISO 8995-1 | R$ 200–400 |
| **Total** | | **R$ 2.000–3.500** |

É **< 4% do capital social da TW (R$ 100.000)** [observado: ficha da Receita]. Autoridade técnica
da TW (compras, calibração, normas); execução de baixo custo pela equipa, validada pelo mentor.

### 2.4 Normas que ancoram o check-list

NR-10 (segurança em instalações e serviços em eletricidade), NR-17 (ergonomia),
ABNT NBR IEC 61439-1 (conjuntos de manobra e comando de baixa tensão), ABNT NBR 5410,
ABNT NBR ISO 6789-2 (torquímetro), ISO 6385 (desenho do trabalho), NBR ISO 8995-1 (iluminação).
**A folha transforma um custo de segurança que a TW já tem num artefacto vendável** (o Livro de
Garantia), porque a garantia única já é o diferencial comercial declarado da TW [observado: site].

---

## 3. Business case (números de demonstração — nenhum medido na TW)

**Regra de leitura: os dois blocos abaixo têm bases diferentes e estão aqui lado a lado de
propósito.** Não são promediáveis.

### Bloco A — alavanca de padronização (base: o roteiro de 9 etapas medido acima)

| Item | Valor | Status |
|---|---|---|
| Horas-homem por skid M-02 | 34,5 h → 23,2 h | [estimativa] |
| Poupança de mão de obra por skid | 11,3 h-homem | [estimativa] |
| Valor-hora | R$ 45,00/h-homem | [estimativa] — a confirmar com o mentor |
| **Poupança por skid** | **R$ 508,50** | derivado dos dois acima |
| Poupança por quadro | 6,0 h → R$ 270,00 | [estimativa] |
| Com 6 skids + 2 quadros por mês | ~R$ 3.600/mês | [estimativa] (volume não confirmado) |

### Bloco B — alavanca de retrabalho (base: premissa de 15–25% de desvio sobre 60–90 h por skid)

| Item | Valor | Status |
|---|---|---|
| Desvio/retrabalho hoje | 15–25% ⇒ 9–22 h por skid | [estimativa, premissa não verificada] |
| Ganho assumido (metade do desvio) | 5–11 h por skid ⇒ R$ 125–440/skid | [estimativa] |
| Ganho com 8 skids/mês | R$ 1.000–3.500/mês | [estimativa] |

> **A divergência é real e vale a pena levá-la à banca:** o Bloco A mede o que a **padronização**
> tira (tempos de execução conhecidos); o Bloco B mede o que a **medição** revelaria (retrabalho que
> hoje ninguém vê). O Bloco A assenta no roteiro de 9 etapas (34,5 h-homem/skid); o Bloco B numa
> premissa de 60–90 h por skid e 15–25% de desvio, que **inclui trabalho que o roteiro não
> detalha**. Antes da pré-banca, o Bloco B tem de ser rebaseado no tempo cronometrado — ou
> descartado com o mentor. **Enquanto isso, o pitch só deve citar o Bloco A.**

### Custos

| Item | Valor |
|---|---|
| Licença / CAPEX de software | **R$ 0** — HTML offline + QR impresso + folha de cálculo |
| Implantação | ~16 h de equipa + ~6 h do mentor ⇒ **R$ 700–1.100** a custo interno [estimativa] |
| Custo por skid | R$ 3–8 + ~2 min de preenchimento por etapa [estimativa] |
| CAPEX de ergonomia | R$ 2.000–3.500 [estimativa] |

### Critério V — três frases

1. "Sim, num piloto de baixo custo: R$ 0 de software e cerca de R$ 700 a 1.100 de implantação
   para aprender o tempo-padrão de uma família de skid."
2. "O retorno é recuperar cerca de 11 horas-homem por montagem — e, mais importante, **um prazo de
   entrega que a TW pode vender**."
3. "Só investo se a primeira semana mostrar o montador a marcar sozinho. Se depender do gerente,
   virou burocracia e não dura."

---

## 4. Três ecrãs (o que existe no fim de 3 dias)

1. **Pauta de Produção** (tablet na bancada) — OS → sequência de etapas com HH-padrão, botão
   "feito + foto" (não avança sem conferência), check-list de testes, assinatura. *Interage: toque.*
2. **Painel de Oficina** (segunda janela) — WIP por etapa, carga vs. capacidade da janela,
   "EM RISCO" com a causa. *Interage: filtro por OS/semana.*
3. **Livro de Garantia** (PDF impresso) — por skid: modelo e revisão, BOM, etapas concluídas,
   laudo de testes assinado, fotos, data de entrega. É o registo que torna **auditável a garantia
   única** que a TW já vende.

**Acesso durante o pitch:** Pauta aberta no tablet com o cronómetro a correr, Painel na segunda
janela, Livro de Garantia impresso na mão.

---

## 5. Pitch — 7 slides, 5 minutos

| # | Tempo | Título | No ecrã | Frase |
|---|---|---|---|---|
| 1 | 0:00 | **Hoje o prazo de entrega é chute** | As 5 dores da TW, sem trocar as palavras | "A gente monta skid, sistema de bombeamento e quadro sem saber em quantos dias entrega. Quando aparece serviço externo, a mesma mão de obra some. Hoje não há padrão nem ergonomia definidos, e o custo não está atrelado ao equipamento." |
| 2 | 0:40 | **PAUTA: o que fazer, quanto tempo, quando fica pronto** | 4 blocos + a proposta de valor | "Um padrão de montagem com tempo-padrão: o roteiro nasce com o mentor, o montador marca o que fez no celular, e o painel responde quando entrega, quanta capacidade sobra e quanto custou." |
| 3 | 1:05 | **Como funciona no chão** | Mockup da Pauta + Painel | "Semana 1 o mentor dita o roteiro de um skid real. O montador marca cada etapa, sem internet. No fim do dia o painel mostra o que está atrasado." |
| 4 | 1:50 | **O que já existe, o que é nosso** | standard / adaptação / novo | "Kanban e ERP existem há 40 anos — e a Bahia já vende SCADA e telemetria. O que ninguém tem é o tempo-padrão da montagem da TW." |
| 5 | 2:30 | **Escala e sustento** | 4 números: custo, por skid, offline, margem | "Cada skid novo é só um roteiro novo. Nenhum servidor novo, nenhuma licença, nenhuma paragem por falta de internet." |
| 6 | 3:05 | **Os números** | Business case (1 slide) | "R$ 0 de software, 11,3 horas devolvidas por montagem, prazo auditável. Eu investiria num piloto de duas semanas — com uma condição: o montador marcar sozinho." |
| 7 | 3:55 | **O que pedimos** | 3 pedidos ao painel e ao mentor | "Precisamos de um skid, duas semanas e o mentor no início. Em troca: o tempo-padrão de montagem da TW, com prazo auditável." |

**Cinco erros que fariam perder pontos:**

1. Começar pela tecnologia ("fizemos um app que…") → comece pela frase da TW (slide 1).
2. Dizer "tempo real, IoT, dashboard" → colide com TwoTech, Mercato, Alfacomp, Dínamo e Chaya;
   o diferencial é o tempo-padrão.
3. Número sem lastro → marque **[estimativa]** e diga o que falta medir. A banca pune promessa
   inflada mais do que estimativa declarada.
4. Jargão de arquitectura (Sparkplug, MQTT, OPC UA) diante de três sócios → traduza: "custa R$ 0
   e não para a oficina".
5. Passar dos 5 minutos ou não ter slide por critério → o desempate é pelo critério V e depois IV;
   ensaiar o corte do slide 6 e o fecho.

---

## 6. Banco de 12 perguntas difíceis

1. **Padronizar não atrasa?** Não, começando por um skid e em paralelo. O investimento (~2 h do
   mentor + 1 dia de ajuste) paga-se no primeiro retrabalho evitado.
2. **Quem alimenta os tempos?** Quem conhece: o mentor e os montadores. Nos primeiros 5 skids a
   equipa preenche e o mentor corrige; depois o padrão vem do próprio registo.
3. **Isso não substitui o técnico?** Não substitui, padroniza: o técnico sai de "qual chave, em
   que ordem" e entra no que exige julgamento. O objetivo da TW é menor trabalho manual — aqui é
   papel e caça a material.
4. **Os dados não são fiáveis?** Por isso começamos a cronometrar em workshop, não a chutar. O
   painel expõe o desvio entre padrão e real; desvio grande é sinal de padrão errado, não de dado
   mentiroso. Não prometemos precisão: meta de ±20% no prazo.
5. **Custa quanto?** Software R$ 0; implantação ~R$ 700–1.100 a custo interno; por skid R$ 3–8 e
   ~2 min de preenchimento por etapa.
6. **E se a mão de obra não sabe usar?** Quatro toques: marcar etapa concluída. Sem texto, sem
   internet. Se não marcar, o gerente vê a etapa parada — a pressão vem do prazo, não do software.
7. **Quem mantém isto?** A TW, com o mentor: o roteiro é um documento vivo, do mesmo modo que
   hoje se edita CAD e IHM. A entrega do hackathon é o primeiro roteiro e a lógica.
8. **Não é só uma folha de cálculo?** Poderia ser, e isso é proposital. O que não pode ser
   folha de cálculo é o tempo-padrão vivo e o painel de capacidade com a regra de desvio.
9. **E o ERP?** Não estamos a trocar o ERP da TW [inferência: não tem equipa de software]. O PAUTA
   é a camada de tempo-padrão e capacidade, exportável em CSV para qualquer ERP futuro.
10. **E se a TW não usar?** Não usamos. Sem marcação no chão não existe tempo-padrão. Por isso o
    pedido é pequeno e o critério de sucesso é "o montador marcou sozinho".
11. **Cada skid é diferente — dá para padronizar?** Padroniza-se a sequência e o tempo das
    tarefas, não o produto; o que varia vira excepção registada e também alimenta o padrão.
    *Risco: se a variabilidade for alta demais, a premissa cai — testável na semana 1.*
12. **Como liga na garantia única?** O tempo-padrão permite vender o Plug & Play como "entrega com
    prazo": a garantia única já é o diferencial da TW; com o roteiro vem acompanhada de prazo
    verificável, custo por equipamento e evidência de garantia.

---

## 7. Critérios da banca — onde cada um ganha ponto

| Critério | A prova que temos | O que falta |
|---|---|---|
| **I** Aderência | As 5 dores da TW nas palavras da TW; protótipo que demonstra o fluxo real | **1 roteiro real cronometrado com o mentor** (sem ele, o pitch é promessa) |
| **II** Inovação | Separação standard / adaptação / novo; tempo-padrão vivo que se recalibra | Mapear 3 concorrentes regionais com a mesma lente |
| **III** Escala | Licença R$ 0, sem servidor, offline, custo marginal ~R$ 0 por cliente | Preço do piloto e quem paga (decisão dos sócios) |
| **IV** Apresentação | 7 slides, 1 por critério I–V; protótipo que se mexe no demoday | 3 ensaios cronometrados + 1 ensaio de Q&A |
| **V** Atratividade (desempate) | Business case com Bloco A + custos | 4 dados da TW a medir: valor-hora, skids/mês, taxa de retrabalho, lead time de material |

---

## 8. O que validar com o mentor (12 perguntas, por ordem de alavancagem)

1. Quantos skids/mês e de quais modelos? *(volume e mix)*
2. Onde hoje é registado o tempo de montagem — folha de ponto, WhatsApp, memória?
3. Quais são as **3 etapas que mais atrasam**?
4. O que mais volta para a bancada (causa do retrabalho)?
5. Lead time de compra de material e quem libera o kit?
6. Já existe BOM/lista de materiais por skid (CAD/Excel)?
7. A bancada de testes está operativa?
8. Quantas pessoas na montagem e qual o turno?
9. Quem pode comprar o torquímetro e o carrinho (RUB de material)?
10. Existe cliente que exija laudo de teste documentado — o "Livro de Garantia" pode ser venda?
11. O que dói mais: **atraso de data** ou **retrabalho**? (define a métrica-âncora do pitch)
12. Podemos usar 3 tempos reais anonimizados no pitch, ou só fictícios?

**A resposta que mais vale:** um dia de cronometragem num montageiro real, produzindo o roteiro de
1 skid. Converte I, II e V de promessa em prova, e é a única coisa que o painel não substitui.

---

## 9. Plano de 3 dias (5 alunos)

| Dia | Frente |
|---|---|
| **D1** | 2 alunos com o mentor cronometram 3 skids (8–16 h-homem) · 1 aluno monta a folha de cálculo base · 1 aluno escreve a ficha de modelo R0 · 1 aluno ensaia o pitch |
| **D2** | Pauta + check-list + Painel (3 alunos) · revisão de normas (1 aluno) · ensaio cronometrado (1 aluno) |
| **D3** | Protótipo polido · 3 ensaios com cronómetro · "Resumo da solução" (este documento) · checklist de submissão |

---

## 10. O que **não** prometer à banca

- **Não prometer histórico de contratos públicos da TW**: não existe nenhum contrato público em que
  a TW figure como contratado [observado: PNCP, DOE-BA, Comprasnet.BA, TCE-BA, SISG — todos sem
  registo para o CNPJ 11.609.786/0001-65].
- **Não prometer um consórcio**: o código JUCEB `21/7537421` da TW é um **ato societário próprio**
  (alteração contratual deferida em dez/2021), não um consórcio [observado: boletim JUCEB 01/2022].
- **Não usar o valor "R$ 48.380,40"**: aparece na lista de credores do Grupo Paranapanema alinhado com
  a TW, mas a atribuição não é confirmada — o endereço seguinte é de outra empresa
  (Terwal Máquinas, CNPJ 15.103.070/0001-42) [observado: re-upload da relação de credores].
- **Não confundir com a "TW Automação Ltda" CNPJ 06.279.045/0001-23** (Prefeitura de Bandeirantes-PR),
  que é **outra empresa** [observado].
- **Não chamar o Energy Check de produto da TW**: é um **método Grundfos** usado na consultoria.
- **Não prometer a bancada de testes**: o site ainda diz "Aguardem o lançamento" [observado].
- **Não prometer telemetria**: a TW é assistência técnica autorizada **Ebara e Thebe** e vende
  serviço sobre a base instalada de terceiros — o produto a substituir é **a planilha e o
  relatório**, não a bomba.

---

## 11. Referências

Fontes públicas consultadas em **30/11/2026** (repo público `tw-automacao-hackathon`, dossiê
`o dossie OSINT do cliente (retirado do repositorio)`):

- TW Automação — site institucional (segmentos, contrato de manutenção, bancada de testes):
  https://twautomacao.com.br
- Assistance technique Ebara (a TW consta da lista de assistência autorizada):
  https://www.ebara.com.br/assistencia-tecnica
- Boletim JUCEB 01/2022 (código `21/7537421`):
  https://www.ba.gov.br/juceb/sites/site-juceb/files/migracao_2024/arquivos/wp-content/uploads/2022/01/bol_0122.pdf
- PGE/BA Contrato 055/2024 — **benchmark de outra empresa**, R$ 17.400,00, dispensa, manutenção de
  bombas hidráulicas e de combate a incêndio: https://www.ba.gov.br/pge/contratos/31408/055
- Relação de credores da Recuperação Judicial do Grupo PMA / Paranapanema:
  https://www.rad.cvm.gov.br/ENET/frmDownloadDocumento.aspx?Tela=ext&descTipo=IPE&CodigoInstituicao=1&numProtocolo=1400907&numSequencia=925619&numVersao=1
- PreservaCred — a TW consta como credora em 3 processos de insolvência:
  https://preservacred.com.br/dados/empresas/11609786000165-tw-manutencao-e-automacao-industrial
- Regulamento GP SENAI de Inovação 2026 (`GJUR26006685`) — digestão em `docs/edital/` no repo público.
- Normas: NR-10, NR-17, ABNT NBR IEC 61439-1, ABNT NBR ISO 6789-2, ISO 6385, NBR ISO 8995-1.
