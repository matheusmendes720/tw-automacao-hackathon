# Base de evidência — TW Automação (processo, capacidade, dados)

> **Extracção estruturada dos documentos versionados do repo.** Fonte única: ficheiros versionados
> lidos em 30/11/2026 (data da apresentação da TW). Cada afirmação leva citação `caminho:NN`.
> **Base fixada no commit `5a20f2d`** (o `apps/pcp` já inclui a camada de roteiros versionados).
> Marcação: **[observado]** = está escrito no ficheiro; **[inferência]** = leitura derivada do
> observado; **[estimativa]** = número de demonstração, sem medição da TW.
>
> **Regra de sigilo (5.1.f):** esta base reproduz material do brief e das demandas técnicas da TW.
> Fica sob a mesma cláusula de sigilo de `docs/desafio/`, `docs/prototipo/` e `docs/solucao/`
> (`AGENTS.md:9`, `AGENTS.md:52`). Nada de `docs/privado/` foi lido ou resumido
> (`AGENTS.md:50`, `AGENTS.md:83`).

## TL;DR

A TW monta skids, sistemas de bombeamento e quadros/painéis **sem saber o prazo de entrega**,
porque não tem tempo-padrão medido, sequência fixa nem fila com data (`docs/desafio/brief.md:15-19`,
`docs/solucao/resumo-solucao.md:11-13`). A capacidade é **modelada, não medida**: 68,0 h-homem por
janela de 5 dias úteis com 2 montadores (`docs/solucao/resumo-solucao.md:70`), contra **48 h** no
mock do código (`apps/pcp/src/mockProduction.ts:23-27`). Não existe BOM, lead time, SLA nem
penalidade documentados — lista de materiais, lead time e volume de produção são explicitamente
lacunas a medir na visita (`docs/diagnostico-fluxo-montagem.md:29`). O único motor implementado é
`forecastOrders` (`apps/pcp/src/production.ts:18-41`): FIFO por ordem de entrada, capacidade
acumulada, sem prioridade, sem data comprometida e sem persistência.

## 1. Perfil do problema

**A dor central** é a dificuldade de assumir e manter um prazo de entrega confiável para as ordens
de montagem (`docs/diagnostico-fluxo-montagem.md:7`). A TW executa as montagens mecânicas — skids,
sistemas de bombeamento e quadros/painéis — sem saber o prazo que vai entregar; a otimização da
mão de obra atrapalha o desenvolvimento dos serviços, e muitas vezes a mão de obra é alocada a
outro serviço externo (`docs/desafio/brief.md:15-19`, **[observado]** — transcrição da
apresentação). Os benefícios esperados declarados são: maior agilidade na entrega, menor custo
possível, padronização, ergonomia e conhecimento da capacidade de produção
(`docs/desafio/brief.md:21-22`). As restrições declaradas são falta de estrutura e orçamento
limitado para materiais de produção (`docs/desafio/brief.md:24-25`).

Factos de contexto:

- **Identidade:** TW Manutenção e Automação Industrial Ltda, CNPJ 11.609.786/0001-65, Lauro de
  Freitas/BA, porte ME, Simples Nacional, capital social R$ 100.000 (`docs/desafio/brief.md:8-9`).
  CNAE principal 2731-7/00 — fabricação de equipamentos de distribuição e controle de energia
  elétrica (`docs/pesquisa/tw-automacao-osint-v2.md:72-73`) — **grau de risco 3** no Anexo I do
  NR-04 (`docs/pesquisa/normas-sst-ergonomia-qualidade.md:131-133`).
- **Perfil:** a empresa é **fabricante de painéis + prestadora de manutenção + varejista de material
  elétrico/hidráulico + locadora** (`docs/pesquisa/tw-automacao-osint-v2.md:80-83`, **[inferência]**).
- **Volume declarado no site:** +100 clientes, +12 anos, +500 serviços executados
  (`docs/pesquisa/tw-automacao-osint-v2.md:87-89`, **[observado]**, não auditável —
  `docs/pesquisa/tw-automacao-osint-v2.md:390-391`).
- **Sem time de software:** a equipa pública é sócio-gerente, técnico de automação (CLP,
  inversores, IHMs, CAD de painéis), chefe de oficina, montadores de painéis e estagiário
  (`docs/desafio/brief.md:32-33`); não há nenhum perfil público de SCADA, IHM, Python, dados/BI,
  product owner ou suporte NOC (`docs/pesquisa/tw-automacao-osint-v2.md:160-161`).
- **Site e app são terceirizados; hoje não têm camada de dados própria**
  (`docs/desafio/brief.md:37`). O site é feito e hospedado pela Viewnet Tecnologia, com um
  *manifest* PWA esquelético (`docs/pesquisa/tw-automacao-osint-v2.md:203-206`).
- **Prova de que o prazo não existe hoje:** "% de encomendas com data prometida (hoje 0 → meta 100%
  das novas)" (`docs/solucao/resumo-solucao.md:38`).

## 2. Processo de produção

**[observado]** O fluxo de referência é o **procedimento padrão de fabricação, montagem, inspeção,
testes e liberação do SKID de incêndio**, a ser seguido na visita técnica
(`docs/diagnostico-fluxo-montagem.md:17`, `docs/diagnostico-fluxo-montagem.md:71`). O VSM deve
mapear **da abertura da OP à liberação final**, desenhando em paralelo o fluxo físico de materiais
e o fluxo de informação (`docs/diagnostico-fluxo-montagem.md:33`). Os papéis estão nomeados:
**planejamento acompanha a fila, almoxarifado confirma insumos, montagem registra a execução, e o
responsável pelo planejamento decide a data comunicada ao cliente**
(`docs/solucao/requisitos-pcp.md:5`).

| ETAPA | Descrição | Quem faz | Duração/tempo declarado | Entradas | Saídas | Fontes |
|---|---|---|---|---|---|---|
| 0. Abertura da OP | Encomenda (skid) entra; define-se a OP | Encomenda → planejamento | — | Encomenda do cliente | OP aberta com identificação e data prevista | `docs/desafio/brief.md:57`; `docs/diagnostico-fluxo-montagem.md:33`, `:44` |
| 1. Conferência de kit e separação de peças | BOM conferido item a item; kit reservado para a OP | Almoxarifado (confirma insumos) | **45 min** atual → **25 min** alvo | BOM do modelo + OP | Kit confirmado; checklist anexo (item, qtd necessária, disponibilidade) | `docs/solucao/resumo-solucao.md:52`; `docs/diagnostico-fluxo-montagem.md:21`, `:44`; `apps/pcp/src/mockProduction.ts:12` |
| 2. Base: limpeza, nivelamento, marcação de furos | Preparação da base do skid | Montagem (equipa de 2) | **60** → **40** min | Base, gabarito de marcação | Base nivelada e marcada | `docs/solucao/resumo-solucao.md:53` |
| 3. Fixação de motobombas, alinhamento, aperto controlado | Montagem das motobombas na base | Montagem | **150** → **110** min | Motobombas, torquímetro | Conjuntos fixados e alinhados | `docs/solucao/resumo-solucao.md:54` |
| 4. Conexões de processo e vedação | Ligação de processo e vedação | Montagem | **90** → **60** min | Kit de vedação pré-cortado, engates pré-conectados | Conexões vedadas | `docs/solucao/resumo-solucao.md:55` |
| 5. Instrumentação: suporte, furação, tubing | Suportes, furação e tubing de instrumentos | Montagem | **120** → **80** min | Instrumentos, suporte padronizado, gabarito | Instrumentação instalada | `docs/solucao/resumo-solucao.md:56` |
| 6. Elétrica de campo: cabo, aterramento, identificação | Cablagem, aterramento e etiquetagem | Montagem | **150** → **100** min | Cabos, berço de cabos, etiquetas | Campo elétrico pronto | `docs/solucao/resumo-solucao.md:57` |
| 7. Quadro de comando: conferência, energização, setpoints | Painel: conferência, energização e ajuste de setpoints | Técnico de automação + montagem | **180** → **120** min | Painel de comando, IHM/CLP | Painel com setpoints | `docs/solucao/resumo-solucao.md:58`; `docs/pesquisa/tw-automacao-osint-v2.md:150` |
| 8. Testes funcionais, laudo e assinatura | Testes, laudo e assinatura → Livro de Garantia | Quem libera + responsável técnico | **150** → **100** min | Conjunto montado, roteiro de teste com fotos | Laudo digital assinado (rastreabilidade da garantia) | `docs/solucao/resumo-solucao.md:59`, `:172-174` |
| 9. Acabamento, identificação, expedição | Acabamento, identificação e expedição | Montagem | **90** → **60** min | Conjunto testado, lista de expedição | Equipamento expedido | `docs/solucao/resumo-solucao.md:60` |
| 10. Liberação final | Fim do fluxo mapeado (da abertura da OP à liberação final) | Liberação | — | OP completa | Entrega | `docs/diagnostico-fluxo-montagem.md:33`; `docs/desafio/brief.md:11` |
| 11. Registo de tempos | Apontamento de tempos ao fim do turno | Montadores (preenchem; o mentor corrige nos primeiros 5 skids) | ~2 min de preenchimento por etapa | Apontamentos por etapa | Tempo real vs. padrão | `README.md:37`; `docs/solucao/resumo-solucao.md:37`, `:211-212` |

**Totais declarados** (`docs/solucao/resumo-solucao.md:61-64`, **[estimativa]** — a recalibrar por
cronometragem de 3 skids, 8–16 h-homem de observação, `docs/solucao/resumo-solucao.md:47-48`):

- Skid (9 etapas, equipa de 2): **1.035 min → 695 min (−33%)**, ou **34,5 → 23,2 h-homem/skid**.
- Quadro de comando (5 etapas): **540 → 360 min**, **18,0 → 12,0 h-homem**.
- Skid de pressurização M-01 (7 etapas): **360 → 240 min**, **12,0 → 8,0 h-homem**.

**[observado]** As 5 etapas da rota do quadro e as 7 etapas da rota M-01 **não estão itemizadas** em
nenhum ficheiro — só os totais (`docs/solucao/resumo-solucao.md:63-64`). Ver `9.

**[observado]** O que o diagnóstico manda observar na visita, por linha de registo mínimo
(`docs/diagnostico-fluxo-montagem.md:19-25`): passagens de informação; logística interna (croqui
do trajeto e pontos de espera); trabalho e capacidade (tempo em atividade e tempo em espera por
etapa, disponibilidade de equipa e bancada); efeito no prazo e custo (data inicialmente
informada × data efetiva, motivo dos desvios, retrabalho, compra urgente); posto de trabalho.

## 3. Capacidade

### 3.1 O que os docs declaram

**[observado / modelo]** A fórmula canónica, repetida de forma idêntica em três ficheiros:

```
capacidade por dia   = montadores x 8 h x 0,85 (folga de setup e espera de material)
capacidade da janela = 5 dias úteis x capacidade por dia
```

— `docs/solucao/resumo-solucao.md:69-70`, `docs/desafio/design.md:99-100`,
`docs/prototipo/brief.md:55-56`.

Com **2 montadores**: 2 × 8 h × 0,85 = **13,6 h/dia** → 5 dias úteis = **68,0 h-homem por janela**
(`docs/solucao/resumo-solucao.md:70`). Com 1 montador alocado a outro serviço, a capacidade cai
para **34,0 h** (`docs/prototipo/states.md:14`). A janela do protótipo é a de 5 dias úteis
**01, 02, 03, 04 e 07/12/2026** (`docs/desafio/design.md:143`).

### 3.2 A divergência 68 h × 48 h — fórmula exata

| | Documentos (deck/prototótipo) | Código (mock do PCP) |
|---|---|---|
| Capacidade por dia | 13,6 h = 2 montadores × 8 h × **0,85** | **16 h** = 2 × 8 h, **sem o factor 0,85** |
| Comprimento da janela | **5 dias úteis** | **3 dias** (2027-01-04 a 2027-01-06) |
| Capacidade da janela | **68,0 h-homem** | **48 h** |
| Fonte | `docs/solucao/resumo-solucao.md:69-70`; `docs/desafio/design.md:99-100`; `docs/prototipo/states.md:14` | `apps/pcp/src/mockProduction.ts:23-27`; `apps/pcp/src/App.tsx:26`, `:78`, `:80-83` |

**[observado]** O mock declara `{ date: '2027-01-04', availableHours: 16 }` e repete para 05 e 06
(`apps/pcp/src/mockProduction.ts:24-26`); a soma é calculada em runtime (`apps/pcp/src/App.tsx:26`)
e exibida como "horas-homem" (`apps/pcp/src/App.tsx:80-83`), com o rótulo "3 dias simulados"
(`apps/pcp/src/App.tsx:78`).

**[observado]** As 68 h **não estão no brief** (`docs/desafio/brief.md`) — estão na peça de negócio
(`docs/solucao/resumo-solucao.md:70`), no plano de design (`docs/desafio/design.md:100`) e nos
estados do protótipo (`docs/prototipo/states.md:14`). O brief só exige que o protótipo mostre
capacidade e gap (`docs/desafio/brief.md:58`).

**[inferência]** A divergência não é arredondamento: são **dois modelos de capacidade distintos** —
com e sem a folga de 15% — e janelas de comprimento diferente (5 dias úteis de dezembro/2026 vs.
3 dias de janeiro/2027). Qualquer número de capacidade que passe do protótipo para a app herda
esta incoerência; a reconciliação (factor 0,85 e comprimento da janela) é uma decisão a fechar
antes de o motor ser usado com números reais.

### 3.3 Restantes factos de capacidade

| Item | Valor declarado | Tipo | Fonte |
|---|---|---|---|
| Equipa de montagem assumida | 2 pessoas (equipa de 2) | [observado] premissa de projeto | `docs/solucao/resumo-solucao.md:45`; `docs/prototipo/states.md:7` |
| Jornada modelada | 8 h/dia | [observado] modelo | `docs/solucao/resumo-solucao.md:69`; `docs/desafio/design.md:99` |
| Folga modelada | 0,85 (setup + espera de material) | [observado] modelo | `docs/solucao/resumo-solucao.md:69` |
| Demanda na fila (cenário base) | 30,0 h com 3 encomendas | [estimativa] | `docs/solucao/resumo-solucao.md:79` |
| Demanda após kit da OS-241 | 64,5 h | [estimativa] | `docs/solucao/resumo-solucao.md:81`; `docs/prototipo/states.md:15` |
| Demanda com ficha R1 | 43,2 h | [estimativa] | `docs/solucao/resumo-solucao.md:82` |
| Folga da janela no cenário base | 38 h (68 − 30) | [observado] derivado | `docs/solucao/resumo-solucao.md:84` |
| Tempo-padrão de um skid | 34,5 h-homem (atual) → 23,2 h-homem (alvo, −33%) | [estimativa] | `docs/solucao/resumo-solucao.md:61`; `docs/solucao/resumo-solucao.md:124` |
| Desvio/retrabalho | 15–25% ⇒ 9–22 h por skid (premissa sobre 60–90 h/skid) | [estimativa, premissa não verificada] | `docs/solucao/resumo-solucao.md:131`, `:135` |
| Valor-hora | R$ 45,00/h-homem | [estimativa] — a confirmar com o mentor | `docs/solucao/resumo-solucao.md:126` |
| Horas devolvidas por montagem | 11,3 h-homem | [estimativa] | `docs/solucao/resumo-solucao.md:125` |
| Ganho de produtividade alvo | −30% HH por skid; retrabalho ≤ 5%; entregas na data ≥ 90% | [estimativa] | `docs/solucao/resumo-solucao.md:38` |
| Volume | "Com 6 skids + 2 quadros por mês" | [estimativa] (volume não confirmado) | `docs/solucao/resumo-solucao.md:129` |
| Folga real da linha | Pausas/alternância a cada máx. 2 h **computadas como tempo de trabalho** | [observado] norma NR-17 17.5.4 | `docs/pesquisa/normas-sst-ergonomia-qualidade.md:87`, `:238` |

**[observado]** A leitura honesta dos próprios docs: *"a capacidade nominal da janela **não é o
gargalo** — a folga é de 38 h e ainda assim a data não existe. O que trava o prazo é **fluxo**"*
(`docs/solucao/resumo-solucao.md:84-86`).

**[observado]** Turnos, dimensão real da equipa e headcount **não estão medidos**:
"Quantas pessoas na montagem e qual o turno?" é uma das 12 perguntas ao mentor
(`docs/solucao/resumo-solucao.md:261`); o headcount público é um intervalo (LinkedIn 11–50, TheOrg
2), não um número (`docs/pesquisa/tw-automacao-osint-v2.md:390-391`).

## 4. Materiais e BOM

**[observado]** **Não existe BOM em nenhum ficheiro versionado.** O único artefacto com forma de
lista de materiais é a coluna "O que muda" da tabela de 9 etapas, que nomeia os kits e dispositivos
a introduzir, e a coluna de insumos do mock. Não há SKU, quantidade, preço, fornecedor por linha nem
lead time — ver `9.

| SKU/insumo | Origem (comprado/cliente) | Lead time | Ponto de espera | Fonte |
|---|---|---|---|---|
| Lista de materiais (BOM) por skid | **Definida internamente** (modelo + revisão) — "quem define e altera a lista de materiais, onde ela fica" ainda não está respondido | Não declarado | **Espera de conferência de kit**: sem kit completo a encomenda não entra na fila | `docs/diagnostico-fluxo-montagem.md:21`; `docs/solucao/resumo-solucao.md:34`, `:52`; `docs/prototipo/brief.md:64-65` |
| Insumo pendente do mock, referenciado por **código** `HID-MANGOTE` (o nome é resolvido em render a partir da revisão de roteiro) | **Não declarado** — responsável: Almoxarifado | n/a (mock) | Ponto de espera modelado como `waiting-for-kit` | `apps/pcp/src/mockProduction.ts:11-12`; `apps/pcp/src/App.tsx:28-31`, `:161`; `apps/pcp/src/production.ts:30-31` |
| Motobombas / bombas | **Comprado** — fornecedores exibidos no site: Grundfos, Sulzer, Dancor, Thebe, Anauger, Cemar, Metaltex | Não declarado | Não declarado | `docs/pesquisa/tw-automacao-osint-v2.md:108` |
| Acionamento/automação (CLP, inversores, IHM) | **Comprado** — Danfoss, Schneider, Phoenix Contact, Elesys, Clip, Terwal | Não declarado | Não declarado | `docs/pesquisa/tw-automacao-osint-v2.md:109` |
| Material elétrico e hidráulico em geral | **Comprado pela própria TW** (CNAE 4673700/4742300 = comércio) — canal de distribuição próprio | Não declarado | Não declarado | `docs/pesquisa/tw-automacao-osint-v2.md:76-77`, `:177-178`, `:334-335` |
| Kit de vedação pré-cortado, engates pré-conectados | **Comprado** (proposta de padronização R1) | Não declarado | **Espera de material** (é uma das duas componentes do factor 0,85 de capacidade) | `docs/solucao/resumo-solucao.md:55`, `:69` |
| Bin etiquetado, gabarito de marcação/furação, berço de cabos, etiquetas | **Comprado** (CAPEX de ergonomia/5S: R$ 2.000–3.500 no total) | Não declarado | Não declarado | `docs/solucao/resumo-solucao.md:52-58`, `:100` |
| Insumos fornecidos pelo cliente | **Não declarado** em nenhum ficheiro | — | — | `9 |

**[observado]** Lead time de material é explicitamente uma **pergunta aberta**, não um dado:
"Lead time de compra de material e quem libera o kit?" (`docs/solucao/resumo-solucao.md:258`) e um
dos 4 dados que a TW tem de medir (`docs/solucao/resumo-solucao.md:248`). **[inferência]** A hipótese
central do diagnóstico é que uma lista de materiais incompleta, desatualizada ou sem confirmação faz
a montagem descobrir faltas **só depois de começar**, gerando esperas, novas conferências,
deslocamentos, retrabalho e compras urgentes (`docs/diagnostico-fluxo-montagem.md:11`).

**[observado]** O estado futuro do diagnóstico propõe uma "lista de insumos compartilhada por OP,
com versão, quantidade, disponibilidade, responsável e próxima ação"
(`docs/diagnostico-fluxo-montagem.md:34`).

## 5. Contrato comercial com o cliente

| Dimensão | O que os docs dizem | Tipo | Fonte |
|---|---|---|---|
| Como se promete a data hoje | **Não se promete** — "sem saber o prazo de entrega"; o prazo de entrega é "chute" | [observado] | `docs/desafio/brief.md:16`; `docs/solucao/resumo-solucao.md:185` |
| Mecanismo de promessa proposto | Data comprometida e estimativa atual registadas **separadamente** (RF-08, piloto); mudança de data exige revisão explícita do planejamento (RN-04) | [observado] requisito | `docs/solucao/requisitos-pcp.md:20`, `:40` |
| Quem decide a data comunicada ao cliente | **O responsável pelo planejamento** | [observado] | `docs/solucao/requisitos-pcp.md:5` |
| Quem revisa a data quando falta material ou muda a disponibilidade | **Quem planeja** revisa a previsão considerando material, equipa, bancada e testes | [observado] (proposta) | `docs/diagnostico-fluxo-montagem.md:34` |
| Quem define prioridade | **Não definido.** FIFO pela "sequência de entrada da encomenda"; "prioridades e tratamento de ordens em curso serão validados no piloto" | [observado] regra + lacuna | `docs/solucao/requisitos-pcp.md:38` |
| Renegociação da data | "a decisão de renegociar a data continua da TW" | [observado] | `docs/solucao/resumo-solucao.md:86-87` |
| SLA / penalidades | **Inexistente nos docs.** Nenhum valor, cláusula ou multa de atraso | — | `9 |
| Promessa comercial já em vigor | Skid Plug & Play pré-conectado, **garantia única de todo o sistema**, **contato único** para assistência, atendimento às Normas Brasileiras de Segurança | [observado] site | `docs/desafio/brief.md:34-35`; `docs/pesquisa/tw-automacao-osint-v2.md:98-100` |
| Contrato de manutenção | Promete estar "atualizado sobre as condições de operação do seu equipamento, **diariamente**", com "registro de manutenção fácil com relatórios" e "inspeção e reparo de conjuntos motobombas, com **tempos de parada curtos**" | [observado] site | `docs/pesquisa/tw-automacao-osint-v2.md:121` |
| Garantia (linha de serviço) | No site: literalmente **"Aguardem!"** | [observado] site | `docs/pesquisa/tw-automacao-osint-v2.md:122` |
| Bancada de testes | 150 m³/h, 30 bar — "Aguardem o lançamento" | [observado] site | `docs/pesquisa/tw-automacao-osint-v2.md:123` |
| Tipos de cliente | **Setores**, não nomes: A&B, auto montadoras, condomínios, geração (hídrica/térmica/eólica), papel e celulose, químico/petroquímico, saneamento, siderúrgica/mineração, combate a incêndio | [observado] site | `docs/pesquisa/tw-automacao-osint-v2.md:101-107` |
| Segmentos do lado da TW | Os três sócios (decidem a carteira); a chefia de oficina (usa a Pauta); o cliente final que pergunta "quando entrega?"; os montadores | [observado] | `docs/solucao/resumo-solucao.md:32` |
| Canal e decisão | Três sócios decidem; venda por relacionamento; CAPEX baixo obrigatório | [observado] | `docs/desafio/brief.md:36`; `docs/pesquisa/tw-automacao-osint-v2.md:192-193` |
| Setor GOVERNO | Licitações públicas como frente declarada | [observado] site | `docs/pesquisa/tw-automacao-osint-v2.md:96-97` |
| Receita possível | Upgrade do contrato de manutenção, que hoje promete atualização diária "sem produto que a sustente" | [inferência] | `docs/solucao/resumo-solucao.md:36` |

**[observado]** O único proxy de penalidade existente nos docs é a garantia única e o "atendimento às
NBRs" como promessa do Plug & Play (`docs/desafio/brief.md:34-35`) e os "tempos de parada curtos"
do contrato de manutenção (`docs/pesquisa/tw-automacao-osint-v2.md:121`). **[inferência]** A
ausência de SLA e de penalidade é coerente com a venda por relacionamento de uma ME com três sócios
(`docs/pesquisa/tw-automacao-osint-v2.md:192-193`), mas é um palpite, não um dado.

## 6. Dados e sistemas existentes

| Dado | Origem | Formato | Frequência | Quem produz | Fonte |
|---|---|---|---|---|---|
| Lista de materiais / BOM por skid | **Interno** — não existe hoje; é o que a proposta cria (ficha de modelo R0→R1) | Folha de modelo por encomenda (Pauta impressa) | Por encomenda | Quem prepara/altera a lista — **não identificado** | `docs/solucao/resumo-solucao.md:34`, `:168-169`; `docs/diagnostico-fluxo-montagem.md:21` |
| Tempo de montagem | **Interno** — hoje "folha de ponto, WhatsApp, memória?" (**pergunta aberta**) | Apontamento por etapa, ~2 min de preenchimento | Por etapa / fim de turno | Montadores (a equipa preenche; o mentor corrige nos primeiros 5 skids) | `docs/solucao/resumo-solucao.md:255`, `:211-212`, `:37`; `README.md:37` |
| Ordem de produção (OP) | **Interno** — "cartões de OP" | Cartão de OP: identificação, etapa, data prevista, resultado da conferência de insumos, disponibilidade da equipa, pendência, responsável e próxima ação | Por OP | Planejamento / almoxarifado / montagem | `docs/diagnostico-fluxo-montagem.md:42`, `:44` |
| Fila de produção / posição das OS | **Interno** — não existe como registo | Fila ordenada por sequência de entrada | Contínua | Planejamento | `docs/solucao/requisitos-pcp.md:13`, `:38` |
| Entregas concluídas, retrabalho, desvios (previsto × realizado) | **Não existe** (RF-09, piloto) | Indicadores agregados por etapa e equipa | Por OS | Apontamentos de execução | `docs/solucao/requisitos-pcp.md:21` |
| Laudo de testes e evidência de garantia | **Não existe** — "Livro de Garantia" é a proposta | PDF impresso: modelo e revisão, BOM, etapas concluídas, laudo assinado, fotos, data de entrega | Por entrega | Quem libera + responsável técnico | `docs/solucao/resumo-solucao.md:172-174` |
| Contrato de manutenção — relatório de condições de operação | **Externo/fornecedor** — relatório por técnico | Texto humano, "registro de manutenção fácil com relatórios" | Prometido "diariamente" | Técnico da TW | `docs/pesquisa/tw-automacao-osint-v2.md:121` |
| Energy Check (consumo energético) | **Externo/fornecedor** — método da **Grundfos**, não produto da TW | Relatório humano de visita | Por visita | Técnico da TW + fornecedora | `docs/pesquisa/tw-automacao-osint-v2.md:120`, `:125-131` |
| Dados de campo de equipamentos (vazão, pressão, kW, corrente…) | **Externo/terceiro** — a TW constrói o ponto de coleta (painéis), mas não há destino do dado | — | — | TW constrói; leitura não existe | `docs/pesquisa/tw-automacao-osint-v2.md:223-231`, `:233-235` |
| Site institucional e PWA | **Terceirizado** — Viewnet Tecnologia; *manifest* com name/short_name vazios | HTML + PWA manifest | Contínuo | Viewnet | `docs/pesquisa/tw-automacao-osint-v2.md:203-206` |
| Presença digital (Instagram, LinkedIn) | **Terceirizada/parada** — Instagram 149 seguidores, último post visível 30/07/2024; LinkedIn 401 seguidores | Conteúdo de rede social | Parada desde 2024 | Marketing (terceiro) | `docs/pesquisa/tw-automacao-osint-v2.md:209-210`, `:70` |
| Informação digital de SST (exigência NR-01) | **Obrigação legal, não implementada** | Digital com certificado digital ICP-Brasil | — | A empresa (sem dono identificado) | `docs/pesquisa/normas-sst-ergonomia-qualidade.md:113-115` |
| Avaliação ergonômica preliminar (AET) | **Obrigação legal** (grau de risco 3 → sem dispensa), não implementada | Registro organizacional + PGR | A cada 2 anos ou após mudança de método | Empresa | `docs/pesquisa/normas-sst-ergonomia-qualidade.md:75`, `:136-140` |

**[observado]** O repositório **não tem** ERP, folha de ponto digital, telemetria nem camada de
dados própria (`docs/desafio/brief.md:37`; `docs/pesquisa/tw-automacao-osint-v2.md:160-161`;
`docs/solucao/resumo-solucao.md:227-228`). O vetor de dados do pitch é explicitamente "a planilha e o
relatório" e não a bomba (`docs/solucao/resumo-solucao.md:296-298`).

## 7. Requisitos já mapeados

**[observado]** Fonte canónica: `docs/solucao/requisitos-pcp.md`. "Primeiro incremento" = dados
sintéticos, sem integração; "Piloto" = o que orienta a evolução após validação com a TW
(`docs/solucao/requisitos-pcp.md:7`).

| ID | Essencial (uma linha) | Entrega | Fonte |
|---|---|---|---|
| RF-01 | Listar as OS com identificador, equipamento, horas restantes, situação do kit e data estimada; mostrar o motivo quando não há previsão | Primeiro incremento | `docs/solucao/requisitos-pcp.md:13` |
| RF-02 | Confirmar o kit da OS de demonstração, mostrando insumo pendente, papel responsável e situação após a ação | Primeiro incremento | `docs/solucao/requisitos-pcp.md:14` |
| RF-03 | Calcular datas a partir da carga das OS elegíveis e da capacidade restante de cada dia da janela; recalcular a fila ao confirmar o kit | Primeiro incremento | `docs/solucao/requisitos-pcp.md:15` |
| RF-04 | Vincular cada OS a um modelo e revisão do roteiro, exibindo por etapa insumos e quantidades, área responsável, checklist, tempos de referência e o que é entregue à próxima área | Piloto | `docs/solucao/requisitos-pcp.md:16` |
| RF-05 | Registar conferência por item e quantidade, separada ou reservada, falta e responsável pela próxima ação; apontar mudanças que reabrem pendência | Piloto | `docs/solucao/requisitos-pcp.md:17` |
| RF-06 | Registar início, pausa, retomada e conclusão de cada etapa, com equipa, tempo trabalhado e motivo de espera ou retrabalho | Piloto | `docs/solucao/requisitos-pcp.md:18` |
| RF-07 | Manter calendário de capacidade com dias úteis, horas disponíveis e alocações externas; recalcular quando muda capacidade, material ou esforço | Piloto | `docs/solucao/requisitos-pcp.md:19` |
| RF-08 | Registar separadamente a data comprometida e a estimativa atual; sinalizar risco com a causa; preservar histórico de revisão | Piloto | `docs/solucao/requisitos-pcp.md:20` |
| RF-09 | Resumir produtividade por etapa e equipa: horas trabalhadas, espera por motivo, retrabalho, ordens concluídas, desvio previsão × entrega | Piloto | `docs/solucao/requisitos-pcp.md:21` |
| RNF-01 | Só dados sintéticos rotulados; mesmo cenário a cada recarga; funciona localmente sem serviços externos | Primeiro incremento | `docs/solucao/requisitos-pcp.md:27` |
| RNF-02 | Navegação por teclado, foco visível, leitura por tecnologia assistiva, estados identificados por texto | Primeiro incremento | `docs/solucao/requisitos-pcp.md:28` |
| RNF-03 | Instalação reproduzível (`npm ci`) + lint, checagem TypeScript, testes e build; teste de interação do cenário de liberação | Primeiro incremento | `docs/solucao/requisitos-pcp.md:29` |
| RNF-04 | Restringir alterações conforme o papel, registar histórico e proteger dados; confirmações e revisões concorrentes preservam consistência e rastreabilidade | Piloto | `docs/solucao/requisitos-pcp.md:30` |
| RNF-05 | Adotar data e hora de referência acordadas com a operação; calibrar navegação e tempo de resposta com os dispositivos e o volume do piloto | Piloto | `docs/solucao/requisitos-pcp.md:31` |

Regras de negócio já fixadas (RN-01..RN-06, `docs/solucao/requisitos-pcp.md:37-42`): kit confirmado
= todos os insumos obrigatórios conferidos e disponíveis, caso contrário a OS fica fora da fila e
sem previsão (RN-01); FIFO pela sequência de entrada da encomenda (RN-02); carga e capacidade em
horas-homem, data = primeiro dia em que a capacidade acumulada cobre as horas restantes da OS **e
das ordens elegíveis anteriores** (RN-03); mudança de data exige nova avaliação do planejamento
(RN-04); a OS usa a revisão registrada na abertura (RN-05); apontamentos distinguem trabalhado,
espera e retrabalho (RN-06).

**Fora de âmbito, explicitamente:**

- **Do incremento do PCP:** compras, faturamento, folha de pagamento e integração com ERP
  (`docs/solucao/requisitos-pcp.md:7`).
- **Do briefing do desafio:** não é ERP, não substitui o sistema da empresa, não é dashboard de
  SCADA, não exige hardware novo, não exige integração com sistemas existentes, e não promete meta
  de produção sem medir (`docs/desafio/brief.md:66-68`).
- **Do artefacto:** não é ERP, não é MES, não é SCADA, não substitui o CAD nem o sistema de compras da
  TW, não integra nada (`docs/prototipo/brief.md:71-73`; `docs/desafio/design.md:89-91`).
- **Do repo/arquitetura:** desenhar arquitetura cloud-native, escolher linguagem/framework ou
  escrever o primeiro serviço antes do edital (`AGENTS.md:87`); a arquitetura fica decidida **após**
  a pré-banca (`README.md:57`).
- **Da banca:** o edital não pontua repositório, código, demo funcional, documentação técnica,
  arquitetura de software nem cloud (`docs/edital/avaliacao.md:32`).

## 8. O motor forecastOrders já implementado

### 8.1 Assinaturas

```ts
export type ProductionOrder = {
  id: string
  equipment: string
  remainingHours: number
  kitConfirmed: boolean
}                                                   // apps/pcp/src/production.ts:1-6

export type CapacityDay = {
  date: string
  availableHours: number
}                                                   // apps/pcp/src/production.ts:8-11

type OrderForecast<Order extends ProductionOrder> = { order: Order } & (
  | { status: 'waiting-for-kit' | 'outside-window'; date: null }
  | { status: 'scheduled'; date: string }
)                                                   // apps/pcp/src/production.ts:13-16

export function forecastOrders<Order extends ProductionOrder>(
  orders: readonly Order[],
  capacity: readonly CapacityDay[],
): OrderForecast<Order>[]                         // apps/pcp/src/production.ts:18-21
```

### 8.2 Algoritmo real, passo a passo

1. `totalCapacity = 0` (`apps/pcp/src/production.ts:22`).
2. Constrói a `planningWindow` somando a capacidade — **cumulativa, não por dia** — e guarda
   `{ date, cumulativeHours }` para cada dia (`apps/pcp/src/production.ts:23-26`).
3. `queuedHours = 0` (`apps/pcp/src/production.ts:28`).
4. Percorre as ordens **na ordem do array** (`apps/pcp/src/production.ts:29`):
   - **a.** Se `!order.kitConfirmed` → devolve `{ status: 'waiting-for-kit', date: null }` e **não**
     adiciona horas nem consome capacidade (`apps/pcp/src/production.ts:30-32`).
   - **b.** `queuedHours += order.remainingHours` — acumula **só** ordens elegíveis
     (`apps/pcp/src/production.ts:34`).
   - **c.** `completionDay = planningWindow.find(day => day.cumulativeHours >= queuedHours)`
     — o **primeiro** dia cuja capacidade acumulada cobre a carga acumulada até aquela ordem
     (`apps/pcp/src/production.ts:35`).
   - **d.** Encontrou → `{ status: 'scheduled', date: completionDay.date }`
     (`apps/pcp/src/production.ts:37-38`); não encontrou → `{ status: 'outside-window', date: null }`
     (`apps/pcp/src/production.ts:39`).

### 8.3 Regras de decisão

| Regra | Condição | Resultado | Fonte |
|---|---|---|---|
| `waiting-for-kit` | `kitConfirmed === false` | `date: null` — a OS não entra na fila nem consome capacidade | `apps/pcp/src/production.ts:30-31`; `docs/solucao/requisitos-pcp.md:37` (RN-01) |
| `scheduled` | existe dia com `cumulativeHours >= queuedHours` | data = `day.date` (string literal do input, sem aritmética de datas) | `apps/pcp/src/production.ts:35`, `:38` |
| `outside-window` | a capacidade acumulada da janela inteira não cobre a carga | `date: null` + rótulo "Sem capacidade na janela" | `apps/pcp/src/production.ts:39`; `apps/pcp/src/App.tsx:35` |
| Ordem da fila | ordem do array (FIFO); **não** reordena por tamanho | uma ordem pequena não "caba" sozinha se a acumulada não fecha | `apps/pcp/src/production.ts:29`; `apps/pcp/src/production.test.ts:32-41` |
| Encaixe exacto | aceita `cumulativeHours == queuedHours` no mesmo dia | primeira ordem fecha em 04/01 e a segunda salta para 06/01 (o dia de 0 h não absorve) | `apps/pcp/src/production.test.ts:19-30` |

**[observado]** Comportamento verificado contra os dois testes existentes: "consome a capacidade
disponível entre dias e aceita o encaixe exacto" e "mantém a sequência mesmo quando uma ordem
menor caberia sozinha na janela" (`apps/pcp/src/production.test.ts:19-41`).

**[observado]** O cenário da app é recriado a cada render a partir do estado em memória:
`const orders = [{ ...demoOrder, kitConfirmed }, readyOrder]` e
`forecastOrders(orders, mockCapacity)` (`apps/pcp/src/App.tsx:40-41`); recarregar a página
restabelece o cenário inicial (`docs/solucao/requisitos-pcp.md:48`). O único botão é "Confirmar
kit", que só afeta a OS-DEMO-01 (`apps/pcp/src/App.tsx:177-186`).

### 8.4 O que o motor **não** faz

- **Não simula FIFO dia a dia.** O texto do modelo diz "simulação FIFO dia a dia, na ordem de entrada
  da fila" (`docs/solucao/resumo-solucao.md:72`; `docs/desafio/design.md:101`;
  `docs/prototipo/brief.md:57`); o código faz uma **busca por capacidade acumulada**
  (`apps/pcp/src/production.ts:35`). O código coincide com a **RN-03**
  (`docs/solucao/requisitos-pcp.md:39`), não com a descrição do modelo.
- **Preserva campos extra da ordem mas não os usa:** desde `5a20f2d` o motor é genérico sobre
  `Order extends ProductionOrder` (`apps/pcp/src/production.ts:13`, `:18-21`), de modo que a
  referência de roteiro que a OS carrega (`routing`) sobrevive ao forecast
  (`apps/pcp/src/mockProduction.ts:4`, `:10`, `:19`; `apps/pcp/src/App.tsx:140-143`) — mas **nenhum
  cálculo do motor lê a referência de roteiro**.
- **Não divide a ordem entre dias** nem verifica se o dia tem horas remanescentes suficientes: a
  ordem inteira é datada no dia em que a acumulada cruza o limiar
  (`apps/pcp/src/production.ts:35-38`).
- **Não escolhe um dia com 0 h** salvo no caso degenerado de uma ordem com 0 h no início da janela,
  porque `find` devolve o primeiro dia cuja acumulada já cobre a carga.
- **Não tem prioridade, chave, cliente ou classe de serviço** nos tipos: a ordem da fila é a ordem do
  array (`apps/pcp/src/production.ts:1-6`, `:29`).
- **Não distingue data comprometida de estimativa atual** (RF-08 é "Piloto",
  `docs/solucao/requisitos-pcp.md:20`), **não regista histórico nem causa de revisão** (RN-04,
  `docs/solucao/requisitos-pcp.md:40`).
- **Não tem turnos, fins de semana, feriados, faltas, alocações externas ou capacidade por posto**: a
  capacidade é um array exógeno (RF-07 é "Piloto", `docs/solucao/requisitos-pcp.md:19`).
- **Não tem horas trabalhadas, espera ou retrabalho** (RF-06/RF-09 são "Piloto",
  `docs/solucao/requisitos-pcp.md:18`, `:21`); **não tem BOM nem conferência por item**
  (RF-04/RF-05 são "Piloto", `docs/solucao/requisitos-pcp.md:16-17`).
- **Não persiste nada** e não tem autenticação, papéis ou proteção de dados (RNF-04 é "Piloto",
  `docs/solucao/requisitos-pcp.md:30`); **não produz texto de motivo** — a UI mapeia o estado para
  um rótulo fixo (`apps/pcp/src/App.tsx:32-36`).
- **Não valida a entrada**: `remainingHours` negativo, `availableHours` negativo ou array de
  capacidade vazio não são tratados (`apps/pcp/src/production.ts:22-40`).

## 9. Lacunas de coleta — o que os docs não dizem e o que a visita tem de medir

**[observado]** A lacuna estrutural: *"Os materiais analisados não trazem uma linha de base de
tempos por etapa, volume de produção ou teto de investimento. Confirmem esses dados antes de
dimensionar a linha ou projetar ganhos."* (`docs/diagnostico-fluxo-montagem.md:29`).

| Lacuna | Porquê importa | Onde está registada |
|---|---|---|
| Tempos por etapa (medição real) | Todo o business case assenta em [estimativa] | `docs/solucao/resumo-solucao.md:47-48`; `docs/solucao/resumo-solucao.md:144` |
| Volume de produção (skids/mês, mix de modelos) | Sustenta o Bloco A do business case | `docs/solucao/resumo-solucao.md:129`; `docs/solucao/resumo-solucao.md:254` |
| Número de pessoas na montagem e turno | Toda a capacidade (68 h) depende dos 2 montadores | `docs/solucao/resumo-solucao.md:261`; `docs/prototipo/states.md:7` |
| Lead time de material e quem libera o kit | Determina o ponto de espera que trava a data | `docs/solucao/resumo-solucao.md:258`; `docs/solucao/resumo-solucao.md:248` |
| Existência de BOM/lista de materiais (CAD? Excel?) e onde vive | Define se o poka-yoke é exequível | `docs/solucao/resumo-solucao.md:259`; `docs/diagnostico-fluxo-montagem.md:21` |
| Onde o tempo de montagem é registado hoje (folha de ponto, WhatsApp, memória?) | Define o custo de migração | `docs/solucao/resumo-solucao.md:255` |
| As 3 etapas que mais atrasam e o que volta para a bancada | Aponta o gargalo real | `docs/solucao/resumo-solucao.md:256-257` |
| Operacionalidade da bancada de testes | Afeta o passo de testes funcionais | `docs/solucao/resumo-solucao.md:260` |
| Se existe cliente que exija laudo documentado | Define se o Livro de Garantia é venda | `docs/solucao/resumo-solucao.md:263` |
| Valor-hora real (R$ 45,00 é estimativa) | Fecha o business case | `docs/solucao/resumo-solucao.md:126`; `docs/solucao/resumo-solucao.md:248` |
| Taxa de retrabalho real (15–25% é premissa) | Fecha o Bloco B | `docs/solucao/resumo-solucao.md:135`, `:139-144` |
| Regras de prioridade, janelas de planejamento e tempos-padrão | São "parâmetros de demonstração até essa validação" | `docs/solucao/requisitos-pcp.md:52` |
| SLA, penalidades e cláusulas de prazo do contrato | Nenhum ficheiro versionado as menciona | — (ausente) |
| Insumos fornecidos pelo cliente vs. comprados pela TW | Nenhum ficheiro versionado faz a distinção | — (ausente) |
| As 5 etapas da rota do quadro e as 7 da rota M-01 | Só existem os totais (540/360 min e 360/240 min) | `docs/solucao/resumo-solucao.md:63-64` |
| Volume e mix de encomendas comparáveis | Necessário para o piloto real | `docs/diagnostico-fluxo-montagem.md:50`; `docs/solucao/requisitos-pcp.md:52` |
| Tempo em atividade × tempo em espera, por etapa | A base de qualquer VSM | `docs/guia-vsm.md:13`; `docs/diagnostico-fluxo-montagem.md:23` |
| Fatura, nomes de clientes e reputação | Não confirmados em fonte pública | `docs/pesquisa/tw-automacao-osint-v2.md:373-374`, `:382-383`, `:387-389` |
| Exposição a agentes físicos/químicos (NR-09) | Decide as dispensas de PGR/PCMSO | `docs/pesquisa/normas-sst-ergonomia-qualidade.md:264-265` |
| Grau de risco efetivo (principal vs. preponderante) | Decide SESMT, dispensa e dimensionamento | `docs/pesquisa/normas-sst-ergonomia-qualidade.md:255-258` |
| Tempo disponível para cronometragem pelo mentor | "A resposta que mais vale" do plano | `docs/solucao/resumo-solucao.md:267-268` |
| Dados de roteiro e de materiais do mock (nome de cada insumo, sequências e quantidades por etapa) | O commit `5a20f2d` moveu-os para `apps/pcp/src/routing.ts`, `mockRouting.ts` e `components/OrderRouting.tsx` — **fora da lista de ficheiros lida**, logo não extraídos aqui | `apps/pcp/src/mockProduction.ts:10`; `apps/pcp/src/App.tsx:27-31`, `:140-143` |

**[observado]** O plano de validação em campo é explícito: levantar uma OS em andamento e uma
entrega recente, e medir tempos por etapa, horas de espera, disponibilidade da equipa e quantidade de
ordens comparáveis **antes de fixar metas** (`docs/solucao/requisitos-pcp.md:52`).

## 10. Contradições e riscos documentados

| # | Contradição | Lado A | Lado B | Gravidade [inferência] |
|---|---|---|---|---|
| C1 | **Capacidade da janela: 68,0 h vs. 48 h** — e o factor 0,85 desaparece | 13,6 h/dia (2 montadores × 8 h × 0,85) × 5 dias úteis = **68,0 h-homem** — `docs/solucao/resumo-solucao.md:69-70`; `docs/desafio/design.md:99-100`; `docs/prototipo/states.md:14` | **16 h/dia × 3 dias = 48 h**, sem o factor de folga — `apps/pcp/src/mockProduction.ts:24-26`; `apps/pcp/src/App.tsx:26` | **Alta** — o número que a banca vê (68) e o que o motor devolve (48) não são o mesmo modelo; reconciliar "capacidade" é hoje uma decisão, não um dado |
| C2 | **Algoritmo declarado vs. implementado**: "simulação FIFO dia a dia" vs. busca por capacidade acumulada | FIFO dia a dia — `docs/solucao/resumo-solucao.md:72`; `docs/desafio/design.md:101`; `docs/prototipo/brief.md:57` | `planningWindow.find(day => day.cumulativeHours >= queuedHours)` — `apps/pcp/src/production.ts:35` (coincide com RN-03, `docs/solucao/requisitos-pcp.md:39`) | **Média** — os dois textos não descrevem o mesmo cálculo; com carga que atravessa dias dão resultados diferentes |
| C3 | **Linha de base da data-promessa: 01/12 vs. 04/12** | OS-242 com data prometida **01/12**, etiqueta "No prazo" — `docs/prototipo/states.md:13`; cenário "Hoje" = **01/12** — `docs/solucao/resumo-solucao.md:79` | Estado 5: "a data **melhora face à promessa inicial** (03/12 contra **04/12 da linha de base**)" — `docs/prototipo/states.md:16` | **Alta** — a mesma expressão "promessa inicial"/"linha de base" vale 01/12 num ficheiro e 04/12 noutro; o estado 5 fica sem sentido auditável |
| C4 | **Janela de planeamento: 5 dias úteis vs. 3 dias** | 5 dias úteis (01, 02, 03, 04 e 07/12/2026) — `docs/desafio/design.md:143`; `docs/solucao/resumo-solucao.md:70` | 3 dias (2027-01-04..06) — `apps/pcp/src/mockProduction.ts:24-26` | **Média** — o mock não implementa dias úteis, fins de semana nem feriados |
| C5 | **Alavancagem da banca vs. solução descrita**: o mapa de avaliação empurra stack cloud (OPC UA/MQTT/Sparkplug, custo de operação na edge/nuvem) enquanto a peça é "HTML offline, sem servidor, R$ 0" | Stack open-source + "números de custo de operação na edge/nuvem", para 01–02/12 — `docs/edital/avaliacao.md:25-26`; dossiê com K3s/Mosquitto — `docs/pesquisa/arquitetura-interoperabilidade.md:107-108` | "CAPEX de software ≈ R$ 0 (HTML offline + folha de cálculo + QR impresso) … **sem licença, sem servidor**" — `docs/solucao/resumo-solucao.md:37`, `:150`; "Arquitetura da solução decidida **após** a pré-banca" — `README.md:57`; "não inventar a stack" — `AGENTS.md:10` | **Alta** — duas linhas de produto incompatíveis no mesmo repo, com prazo 01–02/12 |
| C6 | **Estado do repo declarado vs. estado real**: "apps/ vazio até a arquitetura" | "Conteúdo atual: scaffold (apps/ e infra/ vazios de propósito)" — `AGENTS.md:8`; "apps/ — serviços da aplicação (vazio até a arquitetura)" — `AGENTS.md:57` | apps/pcp/ existe com motor, mock, teste e UI — `apps/pcp/src/production.ts`, `apps/pcp/src/mockProduction.ts`, `apps/pcp/src/production.test.ts`, `apps/pcp/src/App.tsx` | **Média** — o contrato operacional do repo já não descreve o repo; qualquer agente que o leia vai errar sobre o que existe |
| C7 | **Headcount declarado vs. headcount real** | "equipa de 2" e 68,0 h como premissa — `docs/solucao/resumo-solucao.md:45`, `:70`; `docs/prototipo/states.md:7` | Intervalo público (LinkedIn 11–50, TheOrg 2), "qualquer afirmação sobre dimensão da equipa é Intervalo, não número" — `docs/pesquisa/tw-automacao-osint-v2.md:390-391`; pergunta aberta ao mentor — `docs/solucao/resumo-solucao.md:261` | **Média** — a capacidade modelada é herança de uma premissa de demonstração |
| C8 | **Factor 0,85 vs. NR-17 17.5.4**: a folga de capacidade é um número único e não decomposto, enquanto a norma exige pausas/alternância a cada máx. 2 h **computadas como tempo de trabalho efetivo** | "capacidade por dia = montadores x 8 h x **0,85** (folga de setup e espera de material)" — `docs/solucao/resumo-solucao.md:69` | NR-17 17.5.4 (alínea e) e 17.4.3.1: pausas computadas como tempo de trabalho; "capacidade ociosa real na linha" — `docs/pesquisa/normas-sst-ergonomia-qualidade.md:87`, `:83`, `:238` | **Média** — o modelo não separa setup, espera de material e pausa obrigatória; a folga real pode ser maior que 15% e não é auditável |
| C9 | **Dois blocos de business case incompatíveis, mantidos lado a lado** | Bloco A: padronização, 34,5 → 23,2 h-homem/skid — `docs/solucao/resumo-solucao.md:120-129` | Bloco B: retrabalho, premissa 60–90 h/skid com 15–25% de desvio — `docs/solucao/resumo-solucao.md:131-137`; "Não são promediáveis" — `docs/solucao/resumo-solucao.md:117-118` | **Média** — o próprio doc reconhece a divergência e proíbe mediar; "o pitch só deve citar o Bloco A" (`docs/solucao/resumo-solucao.md:144`) |
| C10 | **Métrica declarada vs. métrica não medida**: "% de encomendas com data prometida (hoje 0)" e "entregas na data prometida (não medido)" | Métricas de sucesso com metas — `docs/solucao/resumo-solucao.md:38` | "não medido → meta ≥ 90%"; volume "não confirmado" — `docs/solucao/resumo-solucao.md:38`, `:129` | **Baixa** — é honestidade declarada, não erro; mantém-se como risco de pitch |
| C11 | **Bancada de testes**: o CNAE e a promessa comercial pressupõem ensaio, mas a capacidade real está fora | CNAE secundário 4322-3/03 instalações de sistema de prevenção contra incêndio — `docs/pesquisa/tw-automacao-osint-v2.md:75-76`; bancada 150 m³/h, 30 bar — `docs/pesquisa/tw-automacao-osint-v2.md:123` | "Não prometer a bancada de testes: o site ainda diz 'Aguardem o lançamento'" — `docs/solucao/resumo-solucao.md:295`; "A bancada de testes está operativa?" é pergunta aberta — `docs/solucao/resumo-solucao.md:260` | **Média** — a etapa 8 (testes funcionais e laudo) depende de equipamento cuja operação não está confirmada |

## Sources

Fontes **internas** (ficheiros versionados deste repo), lidas em 30/11/2026. As citações inline
`caminho:NN` referem-se à raiz do repo.

- `AGENTS.md` — contrato operacional, sigilo 5.1.f, layout do repo (citado em 8, 9, 10, 50, 52, 57, 83, 87).
- `README.md` — visão, estrutura e princípios do repo (citado em 35-37, 57).
- `apps/pcp/src/production.ts` — motor forecastOrders (citado em 1-6, 8-11, 13-16, 18-21, 22, 23-26, 28-32, 34, 35, 37-39).
- `apps/pcp/src/mockProduction.ts` — mock de OS, insumos, roteiros e capacidade (citado em 4, 8, 10-12, 19, 23-27).
- `apps/pcp/src/App.tsx` — UI do PCP (citado em 26, 28-31, 32-36, 40-41, 78, 80-83, 140-143, 161, 177-186).
- `apps/pcp/src/production.test.ts` — testes do motor (citado em 5-17, 19-30, 32-41).
- `docs/desafio/brief.md` — brief da TW, 30/11/2026 14h, sigilo 5.1.f (citado em 8-9, 11, 15-19, 21-22, 24-25, 32-37, 55-62, 66-68).
- `docs/desafio/design.md` — plano de design do artefacto e modelo de cálculo (citado em 89-91, 99-101, 143-144).
- `docs/diagnostico-fluxo-montagem.md` — diagnóstico, visita técnica e protótipo Lean (citado em 7, 11, 17, 19-25, 29, 33-34, 42, 44, 50, 71).
- `docs/guia-vsm.md` — método de VSM (citado em 13).
- `docs/solucao/resumo-solucao.md` — peça de negócio: Lean Canvas, modelo de capacidade, business case, pitch (citado em 11-13, 31-39, 45, 47-48, 61-64, 69-72, 79-82, 84-87, 117-118, 120-137, 139-144, 150-153, 172-174, 185, 211-212, 248, 254-268, 295).
- `docs/solucao/requisitos-pcp.md` — PAUTA de requisitos do módulo de PCP, RF/RNF/RN e aceitação (citado em 5, 7, 13-21, 27-31, 37-42, 48, 52).
- `docs/pesquisa/tw-automacao-osint-v2.md` — OSINT de aprofundamento da patrocinadora (citado em 70, 72-78, 80-83, 87-89, 96-107, 108-109, 120-131, 150, 160-161, 177-178, 192-193, 203-206, 209-210, 223-235, 334-335, 373-374, 382-383, 387-391).
- `docs/pesquisa/tw-automacao-patrocinadora.md` — dossiê da patrocinadora v1 (citado em 15-21, 35-47, 49-58).
- `docs/pesquisa/arquitetura-interoperabilidade.md` — dossiê de interoperabilidade cloud-native (citado em 107-108).
- `docs/pesquisa/normas-sst-ergonomia-qualidade.md` — NR-01/04/07/10/11/17, ISO 11228-1, NIOSH, IEC 61439 (citado em 75, 83, 87, 113-115, 131-133, 136-140, 157, 238, 255-258, 264-265).
- `docs/edital/avaliacao.md` — critérios da banca (citado em 25-26, 32).
- `docs/prototipo/brief.md` — brief do artefacto e modelo de cálculo (citado em 55-57, 64-65, 71-73).
- `docs/prototipo/states.md` — estados do artefacto (citado em 7, 13, 14, 15, 16).

**Fora da lista de leitura (não extraídos):** o commit `5a20f2d` introduziu
`apps/pcp/src/routing.ts`, `apps/pcp/src/mockRouting.ts` e `apps/pcp/src/components/OrderRouting.tsx`,
que passaram a ser a fonte dos dados de roteiro e de materiais (nomes de insumo, sequências por
etapa). Não foram lidos, por não constarem da lista de ficheiros indicada — ver §9.

Fontes **externas** (citadas dentro dos dossiês de pesquisa, não re-verificadas aqui): site
institucional da TW, LinkedIn, dados da Receita Federal/CNPJ, TheOrg, Viewnet, Grundfos, INPI,
boletim JUCEB, PGE/BA Contrato 055/2024, FIEB, Sistema S, Lean Enterprise Institute, portal do MTE
(NR-01/04/07/10/11/17), ISO, NIOSH/CDC, ABB, IEC. Lista completa e URLs em
`docs/pesquisa/tw-automacao-osint-v2.md:415-454`, `docs/pesquisa/tw-automacao-patrocinadora.md:108-121`,
`docs/pesquisa/normas-sst-ergonomia-qualidade.md:269-315`,
`docs/pesquisa/arquitetura-interoperabilidade.md:127-167` e `docs/guia-vsm.md:26-29`.
