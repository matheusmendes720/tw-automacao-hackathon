# PAUTA — Plano de Produção e Prazos

> Especificação de UX e de produto do **protótipo do produto de dados** da PAUTA — a peça 2 de 2
> pedidas para a visita técnica. A peça 1 é a engenharia reversa do negócio
> (`o dossie de engenharia reversa (retirado do repositorio)`).
>
> Esta especificação descreve o que **existe** no código em `prototypes/plano/` (`index.html`,
> `app.css`, `app.js`, `data.js`). Onde o texto e o código divergem, o código manda. Não se
> descreve aqui nenhuma funcionalidade que o artefacto não tenha.

## TL;DR

- **O que é:** o planeador de PCP da TW — transforma uma fila opaca em data estimada, custo
  atrelado e decisões com dono. É a peça 2 de 2 pedidas para a visita técnica.
- **O que não é:** um ERP, um MES ou um substituto da folha de ordem de serviço. É a camada de
  decisão à volta deles.
- **Método e números estão separados por todo o artefacto.** O **método** — motor FIFO por
  capacidade acumulada, roteiro por etapa, regras RN-01 a RN-06 — vem do repositório e é
  verificável. Os **números** (horas, valor-hora, lead times, estoque, prazos) são **premissas de
  demonstração**, rotuladas como tal na interface (RNF-01).
- **A interface encena 6 passos** — Caos → Investigação → Planeamento → Especificação →
  Orçamento → Decisão — e cada passo é um botão que leva à vista onde a pergunta é respondida.
- **Tema único, dark mode.** A identidade é a do mood board da TW (`a direcao visual (retirada do repositorio)`):
  grafite, aço e marfim, com um único acento — o laranja da marca — sobre a grelha técnica do
  fundo. Não há tema claro nem alternância de tema.
- **6 vistas, 35 widgets:** 12 KPI, 6 gráficos SVG, 7 tabelas (uma é a matriz de cadeia,
  outra é o ledger dia a dia do gráfico de capacidade), 3 listas de alertas e 7 controlos.
- **Uma acção carregante:** mudar a alocação da equipa e ver a data de entrega mexer
  (`#btn-desviar` / `#btn-repor`). É o problema declarado pela TW, encenado.
- **Acessibilidade é um requisito, não um remendo:** foco visível, região `aria-live`, tabelas
  com `caption`, e a cor nunca é o único canal — texto, marca e cor andam juntos.
- **Estado que não existe:** sem "erro de rede" (não há rede), sem "a carregar" (tudo é
  síncrono), sem "lista vazia" (o conjunto sintético é fixo).
- **Fronteira escrita dentro do artefacto:** a vista *Limites* diz o que é método, o que é número
  e o que este protótipo ainda não faz.

---

## 1. O que é este artefacto

O ficheiro `prototypes/plano/` é o **protótipo do produto de dados da PAUTA** — a peça 2 de 2
pedidas para a visita técnica à TW Automação, cuja peça 1 é a engenharia reversa do negócio. É
um artefacto de demonstração autossuficiente (HTML + CSS + JavaScript sem dependências, sem CDN
e sem qualquer chamada de rede) que dá forma ao produto que a equipa propõe vender: um
planeador de Planejamento e Controle da Produção onde a **data estimada de cada encomenda é
calculada** a partir da capacidade real da equipa, e não prometida a partir de opinião. O
**método** vem do repositório — a semântica do motor de previsão é a de
`apps/pcp/src/production.ts` e o roteiro por etapa é o de `apps/pcp/src/mockRouting.ts`, portados
para JavaScript; os **números** são premissas de demonstração, construídas a partir dos
conjuntos sintéticos de `docs/datasets/` e rotuladas como sintéticas na interface, no rodapé e na
vista *Limites*, conforme a RNF-01.

## 2. Problema que o produto endereça

### 2.1 O caos gerencial

A engenharia reversa do negócio descreve três sintomas que o gestor absorve hoje porque a
informação não existe em lado nenhum:

| Sintoma | Como aparece hoje | O que o produto devolve |
| --- | --- | --- |
| **Fila opaca** | ninguém sabe o que está a entrar na bancada nem por que uma encomenda parou | estado por encomenda, com motivo: sem kit, sem capacidade na janela, em risco, no limite, no prazo |
| **Prazo adivinhado** | a data prometida sai de conversa | data **estimada** calculada por capacidade acumulada, sempre separada da data **prometida** (RN-04) |
| **Stock parado** | compras-se o que não falta e falta-se o que trava a obra | lead time por insumo crítico e cobertura de estoque em número de skids |

Aos três junta-se um quarto sintoma, custo: o **custo atrelado ao equipamento** é desconhecido, e
sem ele não há orçamento nem margem.

### 2.2 A transformação em seis passos

A primeira vista do artefacto não é um dashboard — é uma **narrativa navegável**. Seis cartões
(`.narrativa__step`) desenham a transformação do caos gerencial até à decisão, e cada cartão é
um botão que leva à vista onde a pergunta correspondente é respondida:

| # | Passo | O que muda | Vista de destino |
| --- | --- | --- | --- |
| 1 | **Caos** | Fila opaca, prazo adivinhado, estoque paradoxo. | Painel |
| 2 | **Investigação** | Por encomenda: roteiro, kit, materiais, capacidade. | Fila & Prazos |
| 3 | **Planeamento** | Data estimada a partir da capacidade real. | Fila & Prazos |
| 4 | **Especificação** | O que se promete, com que custo atrelado. | Custo & Orçamento |
| 5 | **Orçamento** | Caso a caso, sob encomenda, com margem. | Custo & Orçamento |
| 6 | **Decisão** | Aceitar, prometer, comprar, alocar. | Painel |

Os passos 2 e 3 levam à mesma vista, e 4 e 5 também: a separação é narrativa, não estrutural.
O que a narrativa faz é **nomear o problema antes de mostrar o número** — o gestor vê primeiro de
onde vem a promessa e só depois quanto custa.

## 3. Mapa de navegação

Seis vistas, uma barra de separadores (`.tabs`, `role="tablist"`). A barra é fixa no topo
(`.topbar`) e acompanha a marca do produto `PAUTA · Plano de Produção e Prazos`.

| VISTA | O que responde | Componentes | Fonte dos dados |
| --- | --- | --- | --- |
| **Painel** | "Onde estou e o que está a travar-me agora?" | narrativa de 6 passos, 4 KPI, gráfico carga × capacidade com o ledger equivalente dia a dia, decisões pendentes ao lado do gráfico, faixa de bloqueadores, linha do tempo da fila | `orders`, `capacity`, `timesheets` → `forecast()` sobre `capacidadeEfetiva()` |
| **Fila & Prazos** | "Que encomenda entra na fila, quando fica pronta e como chego lá?" | 4 botões de simulação, tabela da fila com confirmação de kit por linha, encomenda-mãe e fração, responsável e estado de faturamento por linha, seletor de encomenda, roteiro por encomenda | `orders`, `capacity`, `standard_times`, `materials`; `ROUTING` (porta de `mockRouting.ts`) |
| **Materiais** | "O material que falta trava a data? Quanto tempo leva a chegar?" | 4 KPI, gráfico de lead time, gráfico de cobertura de estoque, tabela de insumos por encomenda | `materials` (BOM por modelo), `standard_times` |
| **Instalações** | "A promessa ao cliente fecha-se até à instalação no site?" | matriz de cadeia (6 fases por cliente), tabela de instalações | `installations`, cruzado com `orders` e com a previsão |
| **Custo & Orçamento** | "Quanto custa isto e o que preço proponho?" | 4 KPI, gráfico de custo por encomenda, gráfico de horas por etapa, simulador de orçamento sob encomenda | `orders` × `meta.rate_hour`, `standard_times`, `capacity` |
| **Limites** | "O que aqui é real e o que é número inventado?" | cartão método/número, cartão de fontes | literais em `app.js` (função `renderLimites()`) |

Regra transversal: **o Painel não é uma vista de resumo separada do resto** — é o mesmo motor
calculado a apresentado de outra forma. Trocar de vista não recalcula nada; recalcular é sempre a
mesma função.

## 4. Widgets interativos, um a um

Inventário dos 34 widgets do artefacto: **12 KPI**, **6 gráficos SVG**, **6 tabelas** (uma delas
é a matriz de cadeia), **3 listas de alertas** e **7 controlos**. A coluna *Estado* usa os
nomes reais de classe e os rótulos literais do código.

### 4.1 Painel

| Widget | Tipo | Interacção | Estado | O que o gestor decide com ele |
| --- | --- | --- | --- | --- |
| A transformação, em seis passos (`.narrativa`) | navegação | clique num passo leva à vista | `aria-pressed` não é usado; sem estado de selecção | para onde ir a seguir: o passo identifica a vista onde a pergunta é respondida |
| KPI *Carga contra capacidade* | KPI | sem clique | `kpi--ok` / `kpi--warn` (>85% de utilização) / `kpi--risk` (>100%); o valor é a **demanda** (horas de todas as encomendas elegíveis) e o delta mostra a % da janela e as horas que cabem | se aceita mais encomendas ou desvia equipa antes |
| KPI *Ordens sem data* | KPI | sem clique | `kpi--risk` se houver encomendas fora da janela, `kpi--warn` se só houver encomendas sem kit | que encomendas precisam de ação antes de ter data |
| KPI *Ordens em risco* | KPI | sem clique | `kpi--risk` quando a data estimada passa o prazo prometido; `kpi--ok` caso contrário | se revoga ou mantém o prazo prometido |
| KPI *Custo em jogo* | KPI | sem clique | `kpi--warn` com valor maior que zero, `kpi--ok` caso contrário | quanto dinheiro está exposto e se compensa apressar |
| Carga contra capacidade (`#chart-capacidade`) | gráfico (área + linha) | sem clique | polígono `risk` a 22% de opacidade no transbordo da janela, com linha tracejada e rótulo "N h-h sem capacidade" | a partir de que dia a fila estoura e quanto da carga não cabe |
| Capacidade dia a dia (`#tabela-capacidade`) | ledger (tabela) | sem clique | 3 colunas de dias (2 em ecrã médio, 1 em telemóvel); colunas *Dia*, *Capacidade*, *Carga* e *Folga* em h-h acumulados; badge com o número de dias e a capacidade total; nota com o transbordo quando a carga não cabe | quanto tempo sobra em cada dia da janela e onde a folga acaba |
| Bloqueadores de agora (`#bloqueadores`) | faixa de alertas | sem clique | `alert--warn` (sem kit), `alert--risk` (sem capacidade na janela / em risco), `alert--ok` quando não há bloqueadores; badge com o número de bloqueadores; a lista corre em 3 colunas (2 em ecrã médio, 1 em telemóvel) | qual é o bloqueio a resolver primeiro e com que área |
| Decisões que dependem de ti (`#decisoes`) | lista | sem clique | quando não há nada pendente, a lista é substituída por "Nada pendente: a fila é promotível com a equipa atual" | a próxima decisão a fechar |
| A fila, em uma linha (`#chart-fila`) | linha do tempo | sem clique | barra `ok` / `warn` / `risk` por encomenda; marca vertical tracejada na data prometida; extremo direito mostra a data estimada ou "sem data" | onde a fila está atrasada face ao que foi prometido |

### 4.2 Fila & Prazos

| Widget | Tipo | Interacção | Estado | O que o gestor decide com ele |
| --- | --- | --- | --- | --- |
| Confirmar o kit pendente (`#btn-confirmar-kit`) | botão | clique; confirma **todos** os kits pendentes de uma vez e recalcula a fila | anuncia o resultado; se não houver pendentes, anuncia "Não há kits pendentes" | se a bancada pode começar, ou qual encomenda trava |
| Desviar 1 montador para serviço externo (`#btn-desviar`) | botão | clique; `state.desvio` +1 (teto de 3 montadores); cada montador desviado tira 8 h por dia | nota `#estado-simulacao`; aparece o bloqueador "Equipa reduzida" | se compensa arriscar a fila para servir outro cliente |
| Repor a equipa (`#btn-repor`) | botão | clique; `state.desvio` −1 (piso de 0) | idem | repor a equipa e recuperar as datas |
| Repor cenário inicial (`#btn-reset`) | botão (fantasma) | clique; desvio a 0 e kits voltam ao estado inicial da demonstração | anúncio "Cenário inicial reposto" | recomeçar a demonstração sem recarregar a página |
| Fila de produção (`#tabela-fila`) | tabela | coluna *Ação* com botão *Confirmar kit* por linha (`[data-kit]`); o clique confirma o kit daquela encomenda e recalcula a fila | badge `badge--ok` "confirmado" ou `badge--warn` "pendente · N item(ns)"; badge de estado; traço (`—`) na data estimada quando não há data; traço na *Ação* quando o kit já está confirmado | que encomenda entra na fila e que data passa a valer |
| Seletor *Encomenda* (`#sel-ordem`) | campo `select` | troca a encomenda em estudo | repõe para a primeira encomenda da fila | que encomenda merece ser aberta |
| Do modelo ao prazo: o roteiro R1 (`#roteiro`) | tabela + alertas | segue o seletor; a tabela de etapas não é clicável | badge "acima do roteiro" quando as horas em carteira ultrapassam a soma dos tempos padrão; `alert--warn` de kit bloqueado (RN-01); `alert--info` com o roteiro real de referência | se as horas da encomenda são críveis e onde a encomenda trava |

### 4.3 Materiais

| Widget | Tipo | Interacção | Estado | O que o gestor decide com ele |
| --- | --- | --- | --- | --- |
| KPI *Itens em falta* | KPI | sem clique | `kpi--risk` se houver linhas de BOM sem estoque, `kpi--ok` caso contrário | o que pedir ao almoxarifado |
| KPI *Lead time máximo* | KPI | sem clique | `kpi--warn` fixo | qual é o insumo mais lento aetero |
| KPI *Insumos críticos* | KPI | sem clique | `kpi--info` fixo | que linha de BOM merece um plano de compra |
| KPI *Cobertura mínima* | KPI | sem clique | `kpi--warn` fixo | quantos skids o estoque atual sustenta no pior caso |
| Lead time dos insumos críticos (`#chart-materiais`) | gráfico (barras horizontais) | sem clique | cor por limiar: `risk` a partir de 30 d, `warn` a partir de 14 d, `ok` abaixo | que compra fazer já, antes de travar a bancada |
| Cobertura de estoque (`#chart-estoque`) | gráfico (barras horizontais) | sem clique | cor por limiar: `risk` abaixo de 1 skid, `warn` abaixo de 3, `ok` acima | que insumo está a ponto de parar a produção |
| Insumos por encomenda (`#tabela-materiais`) | tabela | sem clique | badge `badge--ok` "disponível" ou `badge--risk` "em falta"; badge de criticidade `risk` para "alta", `neutral` para as restantes | a quem pedir cada material e para que encomenda |

### 4.4 Instalações

| Widget | Tipo | Interacção | Estado | O que o gestor decide com ele |
| --- | --- | --- | --- | --- |
| A cadeia: do estoque à instalação no site (`#cadeia`) | matriz de estados (tabela de 6 fases por cliente) | sem clique | marcas: ● concluído, ◐ em curso, ✕ bloqueado, ◆ prazo em risco, ○ ainda não chega — cada uma com cor semântica e com legenda por baixo | em que elo da cadeia a promessa ao cliente final está a quebrar |
| Instalações (`#tabela-instalacoes`) | tabela | sem clique | badge por estado de instalação (`ok`, `risk` para "atrasado"/"risco", `neutral` caso contrário) | se a janela e a equipa de instalação estão reservadas |

### 4.5 Custo & Orçamento

| Widget | Tipo | Interacção | Estado | O que o gestor decide com ele |
| --- | --- | --- | --- | --- |
| KPI *Custo total em carteira* | KPI | sem clique | `kpi--info` fixo | qual a dimensão do passivo de mão de obra |
| KPI *Clientes em carteira* | KPI | sem clique | `kpi--info` fixo | como o custo se distribui por cliente |
| KPI *Custo médio por encomenda* | KPI | sem clique | `kpi--info` fixo | qual a referência para um orçamento novo |
| KPI *Custo em risco* | KPI | sem clique | `kpi--warn` com valor maior que zero, `kpi--ok` caso contrário | quanto custa a perda de prazo |
| Custo atrelado ao equipamento (`#chart-custo`) | gráfico (barras horizontais) | sem clique | cor `accent` única; rótulo em reais no fim de cada barra; nota com o valor da hora declarado | que encomendas explicam o custo |
| Onde o custo se concentra (`#chart-etapas`) | gráfico (barras horizontais) | muda com o seletor de modelo | cor `s2`; rótulo "N h" por etapa; legenda com o nome do modelo | onde merece-se atacar o tempo |
| Serviço sob encomenda (`#orcamento`) | simulador (4 campos + resultado) | modelo, número de skids, prazo pedido e margem alvo recalculam o orçamento em cada `input` | `alert--ok` quando o prazo pedido cabe na capacidade, `alert--warn` quando não cabe; a linha de materiais fica escrita como "sem tabela de preços — lacuna declarada" | que preço propor e que prazo aceitar |

### 4.6 Limites

| Widget | Tipo | Interacção | Estado | O que o gestor decide com ele |
| --- | --- | --- | --- | --- |
| O que é método e o que é número (`#limites`) | lista de alertas | sem clique | `alert--ok` para o método, `alert--warn` para os números, `alert--info` para códigos e português; lista final com o que o protótipo ainda não faz | o que pode ser discutido com a TW como verdade e o que não pode |
| De onde vem cada número (`#fontes`) | tabela (caminho + descrição) | sem clique | texto literal em `app.js` | qual ficheiro do repositório sustenta cada afirmação |

## 5. Design tokens

Todos os tokens vivem em `app.css`, num único bloco `:root`. **O artefacto tem um tema
só: o escuro.** Não há tema claro nem alternância de tema — a identidade é a do mood board da TW
(`a direcao visual (retirada do repositorio)`), que é uma peça de noite. O inventário abaixo é o que o
código tem hoje.

### 5.1 Inventário

| Papel | Tokens |
| --- | --- |
| Superfícies | `--bg` (#0B0D10), `--surface` (#13161B), `--surface-2` (#1A1E25), `--surface-3` (#22272F), `--surface-top` (#12151A), `--overlay` |
| Tinta | `--ink` (#EFECE5), `--ink-2` (#99A1AD), `--ink-3` (#7D8794), `--ink-faint` (#5D6673), `--ink-inverse` |
| Linhas | `--line` (#262B34), `--line-strong` (#3A414D) |
| Marca | `--accent` (#F57F26), `--accent-deep` (#C25F13), `--accent-yellow` (#FFF200), `--accent-ink` (#160C03), `--accent-soft` |
| Semântica | `--ok` (#57A773), `--ok-soft`, `--warn` (#E0A458), `--warn-soft`, `--risk` (#F2564A), `--risk-soft`, `--info` (#9AA6B3), `--info-soft`, `--neutral-soft` |
| Séries de gráfico | `--s1`, `--s2`, `--s3`, `--s4`, `--s5`, `--s6` |
| Preenchimentos e grelhas | `--area-fill`, `--grid-h`, `--grid-v`, `--hero-glow`, `--destaque` |
| Espaçamento | `--s-1` (4 px) a `--s-8` (64 px), base 4 px |
| Raio | `--r-1` (3 px), `--r-2` (4 px), `--r-3` (6 px), `--r-4` (8 px), `--r-pill` (999 px) |
| Sombra | `--shadow-1`, `--shadow-2`, `--shadow-3` |
| Tipografia | `--font-sans` (system-ui), `--font-mono` (ui-monospace), `--t-xs` (11 px) a `--t-2xl` (32 px) |
| Layout | `--nav-h` (58 px), `--max-w` (1440 px) |

Cada token semântico existe em par: a cor de estado (`--risk`) e o seu fundo suave
(`--risk-soft`). É esse par que sustenta os `badge--*` e os `alert--*`.

Os valores vêm da paleta do mood board, não de um tema invertido: `--accent` é o laranja
extraído da logo da TW, `--ok` é o verde de quadro, `--warn` é o âmbar de alarme, `--ink` é o
marfim e `--info` é o aço — o papel de apoio do mood board, já que o ciano fica reservado ao
painel interno do projecto e azul ou roxo nunca são dominantes. Dois valores foram erguidos
de propósito para manterem contraste no texto pequeno: `--ink-3` (#7D8794) fica a 4,5:1 sobre
a superfície, e `--risk` (#F2564A) é o vermelho queimado da marca erguido, porque o vermelho
de marca puro (#E42D1A) fica abaixo de 4,5:1 sobre `--surface`.

### 5.2 Regra do zero hex fora do bloco de tokens

Nenhum valor de cor é escrito à mão fora de `:root`. Todo o resto da folha — componentes,
gráficos, estados — consome `var(--token)`. A regra é verificável por grep: a última ocorrência
de cor literal na folha está dentro do bloco de tokens, e as secções seguintes (reset,
estrutura, componentes, responsivo) usam apenas `var()`. O mesmo vale para o JavaScript e o
HTML: os estilos inline de `app.js` usam `var(--...)`, nunca hex.

Consequências práticas: a escala inteira da interface muda mexendo num bloco de tokens, sem
reescrita de componentes; e a cor de um gráfico nunca diverge da cor da mesma sinalização noutro
sítio da interface.

### 5.3 Tema e fundo

- **Tema único, escuro.** Não existe tema claro nem atributo `data-theme`: `color-scheme: dark`
  está em `:root`, e cada token tem valor próprio, escolhido para a superfície escura — a
  identidade não é uma inversão automática do tema claro anterior.
- **Fundo com grelha técnica.** O `body` recebe a malha do mood board: duas
  `repeating-linear-gradient` de 48 px, a linha horizontal a 3% de laranja e a vertical a 2%.
  O cabeçalho leva o brilho radial de laranja do mood board
  (`radial-gradient(120% 140% at 88% -20%, …)`) sobre um degrade para o grafite.
- **O botão `Grelha` (`#btn-grelha`)** liga e desliga a malha: escreve `data-grelha="off"` no
  `<html>`, expõe o estado em `aria-pressed` e anuncia a mudança na região `aria-live`.
  Substitui o antigo botão de tema, que deixou de ter sentido num artefacto com um tema só.
- A propriedade `color-scheme` está em `dark`, para que os controlos nativos do sistema
  (scrollbars, `select`, `input`) acompanhem também.

Componentes definidos em `app.css` que **esta peça ainda não usa** (reservados para o piloto,
não inventados aqui): `.meter` / `.meter__fill`, `.chip` e `.filters`.

## 6. Data-viz: a narrativa do gráfico

### 6.1 Princípios

1. **Legível sem hover.** Nenhum gráfico do artefacto usa `tooltip` ou `<title>`: todos os
   valores relevantes (data estimada, horas, dias, reais, cobertura) estão escritos no SVG ou
   na nota abaixo dele. Passar o rato não acrescenta informação.
2. **A cor nunca é o único canal.** Cada estado é carregado por **texto + marca + cor**:
   *badge* com ponto e palavra ("em falta", "No prazo"), marca geométrica com legenda
   (● ◐ ✕ ◆ ○), rótulo numérico no fim da barra. Um leitor que não distinga as cores continua a
   ler o estado.
3. **Nunca inventar.** Um valor só entra no gráfico se tem origem: capacidade (capacidade
   acumulada), carga (horas das encomendas elegíveis), lead time (catálogo sintético), custo
   (horas × valor-hora declarado). Não há interpolação, suavização ou projeção.
4. **Medido, estimativa e previsão são coisas diferentes.** O artefacto separa
   **data prometida** (compromisso, escrita pelo humano) de **data estimada** (saída do motor) e
   nunca escreve na primeira (RN-04). O mesmo vale para custo: o valor-hora é escrito na
   interface como premissa declarada, não como preço praticado.
5. **Escala honesta.** Todos os gráficos de barras partem do zero, com a largura proporcional ao
   valor sobre o máximo; o gráfico acumulado usa escala a partir do zero com 8% de folga no
   topo, rotulada em horas-homem.

### 6.2 Gráfico a gráfico

| Gráfico | Que pergunta responde | Forma e porquê | Canais | Legível sem hover | Proibido |
| --- | --- | --- | --- | --- | --- |
| **Carga contra capacidade** (`#chart-capacidade`) | quanto da carga da fila não cabe na janela? | área para a capacidade acumulada da janela, linha para a carga acumulada da fila dia a dia (mesma lógica FIFO do motor): duas grandezas que crescem no mesmo eixo, e o que transborda para lá da janela é o gap | cor (área aço `--area-fill` com a curva da capacidade traçada em `info`, linha `accent` da carga da fila, polígono de transbordo `risk` a 22% de opacidade com linha tracejada e rótulo numérico), forma (área vs linha vs polígono), rótulo (eixo Y em horas-homem acumuladas, 5 linhas de grelha com valor, eixo X em datas de 3 em 3 — de 5 em 5 em ecrã estreito —, rótulo "N h-h sem capacidade") | sim | não colorir o gap sem legenda; não inverter os eixos; não mostrar a área da carga (sugeriria volume, e a carga é um valor) |
| **A fila, em uma linha** (`#chart-fila`) | onde está cada encomenda face ao prazo prometido? | linha do tempo por encomenda: barras horizontais da data de entrada à data estimada, com uma marca vertical na data prometida | cor (barra por estado: `ok`, `warn`, `risk`), forma (barra vs marca vertical tracejada), rótulo (identificador da encomenda à esquerda, data estimada ou "sem data" à direita, legenda com quatro entradas) | sim | não omitir a marca da data prometida (é a referência que dá sentido à barra); não desenhar barra para encomenda sem data, porque não existe intervalo a representar |
| **Lead time dos insumos críticos** (`#chart-materiais`) | quanto tempo demora o insumo mais lento a chegar? | barras horizontais, dez insumos ordenados por lead time decrescente: a comparação é de comprimento, não de área | cor por limiar (30 d `risk`, 14 d `warn`, resto `ok`), comprimento, rótulo "N d" no fim da barra e o SKU à esquerda | sim | não misturar insumos críticos e não críticos no mesmo ranking — a lista é filtrada por criticidade alta ou crítica |
| **Cobertura de estoque** (`#chart-estoque`) | quantos skids o estoque atual sustenta? | barras horizontais, doze insumos ordenados da cobertura mais apertada para a mais folgada | cor por limiar (abaixo de 1 skid `risk`, abaixo de 3 `warn`, resto `ok`), comprimento, rótulo numérico, e uma nota por baixo que fixa a unidade ("skids que o estoque atual sustenta") | sim | não apresentar a cobertura como percentagem: o número em skids é o que se compara com a encomenda |
| **Custo atrelado ao equipamento** (`#chart-custo`) | que encomendas explicam o custo? | barras horizontais por encomenda, com o valor em reais no fim de cada barra | cor única `accent` (não há rival a comparar), comprimento, rótulo em reais, e nota com o valor-hora usado | sim | não comparar com um valor-hora da TW: a nota diz explicitamente que é premissa |
| **Onde o custo se concentra** (`#chart-etapas`) | que etapas do roteiro consomem mais horas? | barras horizontais por etapa do modelo selecionado, com horas por etapa | cor `s2` (série, não semântica), comprimento, rótulo "N h", legenda com o nome do modelo | sim | não misturar etapas de modelos diferentes no mesmo eixo: o seletor troca o conjunto |
| **Cadeia: do estoque à instalação** (`#cadeia`) | em que elo a promessa ao cliente final está a quebrar? | matriz de seis fases por cliente; não é um gráfico de barras mas uma sequência com estado | marca geométrica (● concluído, ◐ em curso, ✕ bloqueado, ◆ prazo em risco, ○ ainda não chega), cor semântica por marca, legenda textual por baixo | sim | não substituir as marcas por barras: a leitura é por fase da cadeia, não por magnitude |

### 6.3 Por que SVG desenhado à mão

Os gráficos são SVG construídos em JavaScript (`svg()` em `app.js`), sem biblioteca externa.
A razão é a mesma do resto do artefacto: **zero dependências, zero CDN, zero rede**. O custo é
que cada gráfico escreve o seu `viewBox`, as suas escalas e os seus rótulos — trabalho que uma
biblioteca faria por si, e que fica registado em `app.js` para auditoria.

## 7. Estados

### 7.1 Estados da aplicação

| Estado | Como é alcançado | Comportamento |
| --- | --- | --- |
| Tema (único) | estado inicial e permanente | tokens escuros do mood board, `--bg` `#0B0D10`; não há tema claro nem alternância |
| Grelha técnica | botão `Grelha` (`#btn-grelha`) | `data-grelha="off"` no `<html>` remove a malha do fundo; `aria-pressed` reflecte o estado |
| Foco de teclado | Tab | contorno `2px solid var(--accent)` com `outline-offset`; o `.skip-link` aparece no topo ao receber foco |
| Anúncio para leitores de ecrã | qualquer interacção que muda o cenário | a função `announce()` escreve na região `role="status" aria-live="polite"` (`#live`): kit confirmado, montador desviado, equipa reposta, cenário reposto, grelha técnica ligada ou desligada |
| Diálogo | botão `Limite do protótipo` (`#btn-limite`) | `<dialog id="dlg-limite">` aberto com `showModal()`, fechado por `Esc` e pelo botão `data-close`; `::backdrop` usa `--overlay` |
| Largura estreita | viewport abaixo de 900 px e 640 px | `.grid--split` passa a uma coluna, o valor do KPI desce de `--t-2xl` para `--t-xl`, a narrativa passa a coluna única com a borda no topo, a barra de separadores desce para uma segunda linha, e os gráficos são redesenhados à largura útil do contentor (1:1), para que os rótulos continuem legíveis em vez de encolherem com o `viewBox` |
| Impressão | `@media print` | barra superior, rodapé e separadores desaparecem; os cartões não se partem entre páginas |

**Nota sobre o diálogo:** o `<dialog>` abre pelo botão `Limite do protótipo` (`#btn-limite`),
no cabeçalho do cartão *O que é método e o que é número*, fecha por `Esc` e pelo botão
`data-close`, e repete em prosa a mesma distinção entre método e número que a vista apresenta.

### 7.2 Estados de dados

Estados de uma encomenda na fila (função `estadoDe()`), e o rótulo que o gestor lê:

| Estado | Condição | Rótulo | Cor |
| --- | --- | --- | --- |
| `waiting-for-kit` | o kit não está confirmado | **Sem kit** | `warn` |
| `outside-window` | a capacidade da janela não cobre as horas da encomenda | **Sem capacidade na janela** | `risk` |
| Em risco | a data estimada passa a data prometida | **Em risco** | `risk` |
| No limite | a data estimada fica a 1 dia ou menos da data prometida | **No limite** | `warn` |
| No prazo | nenhuma das anteriores | **No prazo** | `ok` |

Estados de interface do material e da cadeia:

| Estado | Condição | Rótulo / marca |
| --- | --- | --- |
| Material disponível | `estoque_atual >= quantidade` | badge "disponível" (`ok`) |
| Material em falta | `estoque_atual < quantidade` | badge "em falta" (`risk`) |
| Insumo bloqueia o kit | criticidade alta ou crítica e em falta | fora da fila, sem data (RN-01); badge de alerta no roteiro |
| Fase da cadeia | por instalação | ● concluído, ◐ em curso, ✕ bloqueado, ◆ prazo em risco, ○ ainda não chega |
| Instalação | por `status_instalacao` | badge "instalado" (`ok`), "atrasado"/"risco" (`risk`) ou neutro |

Estados de simulação (botões da vista Fila & Prazos): `state.kitConfirmado` por encomenda
(confirmado / pendente) e `state.desvio` de 0 a 3 montadores. O valor de `desvio` remove
`min(disponivel, 8 × desvio)` horas por dia da capacidade efetiva.

### 7.3 Estados que **não** existem (e porquê)

- **Sem estado de "erro de rede".** O artefacto é autossuficiente: não há `fetch`, não há
  servidor, não há falha de rede a mostrar. Um estado de erro seria inventar um problema que não
  existe.
- **Sem estado "a carregar".** Todos os cálculos são síncronos e locais; um esqueleto de
  carregamento seria teatro.
- **Sem estado de lista vazia.** O conjunto sintético é fixo e com volume conhecido: 24
  encomendas, 10 instalações, 36 materiais, 30 tempos-padrão. Uma lista vazia não informaria
  nada que o artefacto não dissesse melhor.
- **Sem estado de "permissão negada".** Não há papéis nem autenticação nesta peça (RNF-04 é
  requisito de piloto).

Há, em contrapartida, **dois estados vazios reais**, escritos como nota e não como ecrã: "Sem
capacidade no cenário" (quando não há dias de capacidade) e "Sem encomenda selecionada" (quando
o seletor não tem encomenda).

## 8. Acessibilidade

O alvo é a RNF-02: navegação por teclado, foco visível, leitura das atualizações de estado por
tecnologia assistiva, informação de andamento legível em desktop e em ecrã estreito, e estados
identificados por texto.

| Requisito | Como está implementado |
| --- | --- |
| Estrutura de separadores | `role="tablist"` no `.tabs`, `role="tab"` com `aria-controls` e `aria-selected` nos botões, `role="tabpanel"` com `aria-labelledby` nas vistas, `tabindex="-1"` no painel |
| Navegação por teclado | os separadores, os botões de simulação, os campos e os botões por linha são elementos nativos focáveis; `.skip-link` salta para `#conteudo` |
| Foco visível | `:focus-visible` com contorno de 2 px em `--accent` e `outline-offset` de 3 px |
| Foco no conteúdo mudado | ao trocar de vista, `irPara()` move o foco para o painel activo (`focus({ preventScroll: true })`) |
| Leitura de atualizações | `#live` com `role="status" aria-live="polite"`; a função `announce()` escreve a mensagem depois de 30 ms, para que o leitor de ecrã a deteta |
| Tabelas | `caption` de leitura apenas (`.sr-only`) nas tabelas da fila, dos insumos e das instalações; `scope="col"` em todos os cabeçalhos; `thead` fixo; colunas numéricas com `.num` e `font-variant-numeric: tabular-nums` |
| Gráficos | cada SVG tem `role="img"` e um `aria-label` descritivo ("Capacidade acumulada da janela contra carga acumulada da fila, dia a dia…", "Linha de tempo das encomendas com data prometida", e assim por diante) |
| Estados por texto | todos os badges e alertas têm texto legível; a cor é sempre redundante |
| Leitor de ecrã nos gráficos | os valores estão escritos no SVG, não dependem de `hover` nem de `title` |
| Movimento | `@media (prefers-reduced-motion: reduce)` desliga transições e animações |
| Mobile | abaixo de 640 px a narrativa passa a coluna única e os cartões mantêm-se legíveis; as tabelas deslizam em `.table-wrap` sem partir a página |

**Lacunas honestas desta peça:** as vistas usam activação automática (as setas mudam de vista
de imediato), o que o padrão ARIA permite desde que cada vista tenha conteúdo focável — todas
têm; e o `<dialog>` abre por um único botão, na vista *Limites* (§7.1). O botão `Grelha` expõe
`aria-pressed` e anuncia a mudança por texto na região `aria-live`.

## 9. Limites do protótipo

### 9.1 O que é método (verificável no repositório)

| O quê | Onde está | O que a peça faz com isso |
| --- | --- | --- |
| Motor de previsão FIFO por capacidade acumulada | `apps/pcp/src/production.ts` (`forecastOrders`) | porta em JavaScript: `forecast()` em `app.js`, com os mesmos três estados (`waiting-for-kit`, `scheduled`, `outside-window`) |
| Roteiro R1 e R2 do skid de incêndio (8 etapas, 24 h; a R2 reduz `BOMBAS` de 4 h para 3 h) e R1 do painel de comando (3 etapas, 12 h) | `apps/pcp/src/mockRouting.ts` | `ROUTING` em `app.js`, com áreas, materiais e passagens |
| Tipos do modelo de roteiro (revisão, etapas, materiais, checklist, passagem) | `apps/pcp/src/routing.ts` | mesma estrutura de dados na peça |
| Regras de negócio RN-01 a RN-06 e requisitos RF-01 a RF-09, RNF-01 a RNF-05 | `docs/solucao/requisitos-pcp.md` | RN-01 aplicado ao bloqueio de kit; RN-03 aplicado à capacidade acumulada; RN-04 aplicado à separação entre data prometida e data estimada |
| Estrutura dos conjuntos sintéticos | `docs/datasets/dataset-catalog.md` | dicionário dos CSV que alimentam a peça |

### 9.2 O que é premissa (número sintético)

Todos os números da demonstração são **premissas de demonstração**, sem lastro na operação da
TW: horas de referência por etapa, valor-hora (R$ 78,00/h no `meta` de `data.js`), lead times
de compra, estoque atual, prazos prometidos, valores de encomenda, nomes de clientes, unidades
e montadores. A data de referência do cenário é **05/01/2027**. Os identificadores de insumo
(`EST-BASE`, `BOM-DIESEL`, `HID-VALVULA`) **são** os do roteiro real do skid de incêndio; os
nomes de clientes e unidades são fictícios.

O que o protótipo **não** tem, e diz que não tem, na vista *Limites*:

- **Histórico de revisões de prazo** (RF-08): não guarda quem revogou nem quando.
- **Apontamento de tempos pelo montador** (RF-06): os apontamentos aqui são sintéticos.
- **Sincronização**: não sincroniza entre ficheiros nem entre equipamentos — é local por desenho.
- **Substituição da folha de ordem de serviço ou do ERP**: é a camada de decisão à volta deles.
- **Tabela de preços de materiais**: o simulador de orçamento escreve "sem tabela de preços — lacuna
  declarada" em vez de inventar um valor.

### 9.3 O que falta para virar produto

| Lacuna | Requisito | Consequência prática |
| --- | --- | --- |
| Registo de revisões de prazo com causa, responsável e hora | RF-08 | o prazo deixa de ser uma opinião; hoje o protótipo só mostra o risco |
| Apontamento de início, pausa, retomada e conclusão por etapa | RF-06 | sem tempos reais não há linha de base, nem curva de produtividade |
| Papel e permissão por ação | RNF-04 | confirmar kit, apontar tempo e revogar prazo são ações de quem responde por elas |
| Persistência | — | hoje o estado vive em memória: recarregar a página repõe o cenário inicial |
| Sincronização multi-utilizador | RNF-04 | dois gestores a recalcular a fila em cópias diferentes divergem sem rasto |
| Tabela de preços de materiais | — | o orçamento só fecha quando a TW fornecer a lista |
| Cobertura de mais oficinas e de mais modelos | Q11 | a peça assume uma oficina e os modelos presentes no conjunto sintético |

## 10. Como evoluir

Sequência do mais barato ao mais caro, mantendo o princípio do artefacto: **HTML local, zero
licença, sem cloud**.

| # | Passo | Custo | O que desbloqueia | Princípio |
| --- | --- | --- | --- | --- |
| 1 | **Exportar a fila e o orçamento em CSV** | Baixo — uma função de serialização e um `Blob` | o gestor leva o plano para a folha de ordem de serviço e para o cliente | continua a ser um ficheiro local |
| 2 | **Registar revisões de prazo** (RF-08) | Baixo a médio — uma lista de eventos por encomenda, guardada no próprio ficheiro | responde a D5 (revogar ou manter o prazo) com rasto de causa, responsável e hora | sem servidor; o registo vive com o artefacto |
| 3 | **Substituir o conjunto sintético pelo medido** | Médio — mapear os CSV do repositório para o esquema já consumido | os números deixam de ser premissa e passam a linha de base | o motor não muda; muda o que entra |
| 4 | **Apontamento de tempos pelo montador** (RF-06) | Médio — formulário de início/pausa/fim por etapa | primeira medição real; habilita o painel de produtividade (RF-09) | o montador tem de gastar menos tempo a apontar do que a preencher a folha de papel |
| 5 | **Capacidade como calendário** (RF-07) com alocações externas registadas | Médio — o modelo de capacidade já existe; falta a edição | o desvio de equipa deixa de ser um botão de demonstração e passa a um registo | evita-se o "digitar os números à mão" |
| 6 | **Persistência e sincronização entre equipamentos** | Alto — passa a exigir servidor, autenticação, resolução de conflitos e operação | multi-utilizador com histórico fiável (RNF-04) | é o passo que quebra o princípio de HTML local; só se justifica depois dos anteriores |
| 7 | **Integração com o sistema existente da TW** | Alto e dependente da TW | o produto deixa de ser paralelo ao ERP | fora do alcance do protótipo por desenho |

Os passos 1 a 5 não exigem servidor e podem ser feitos antes da visita técnica; o passo 6 é o
único que muda a natureza do artefacto e deve ser decidido com a TW, não por conta própria.

## 11. Riscos de produto

1. **O montador não adere ao apontamento.** Se o registo de tempos (RF-06) custar mais tempo do
   que a folha de papel que hoje substitui, o histórico não nasce e o produto fica sem linha de
   base — que é exactamente o problema que promete resolver. *Mitigação:* começar por três skids
   cronometrados (O5 na engenharia reversa) em vez de pedir um registo contínuo.
2. **Dados sem linha de base.** O motor calcula com a precisão dos seus insumos; com tempos
   padrão sintéticos produz uma data com aparência de exacta e fundamento nenhum. *Mitigação:*
   rótulo visível de premissa em cada número e na vista *Limites*.
3. **Dependência do valor-hora.** Todo o discurso de custo e o preço a propor dependem de R$
   78,00/h sintético; o valor real muda o rosto do orçamento sem que o motor mude. *Mitigação:*
   declarar o valor-hora como premissa na nota do gráfico e aceptar que a primeira conversa com a
   TW sobre preço é sobre esse número.
4. **Multi-utilizador sem rasto.** Confirmar um kit ou desviar um montador em ficheiros
   diferentes produz previsões divergentes sem que ninguém saiba qual é a certa. *Mitigação:*
   manter o protótipo declaradamente mono-utilizador e levar o histórico de revisões (RF-08)
   para antes de qualquer servidor.
5. **Falsa precisão.** Datas ao dia, horas com uma casa, reais com duas, numa demonstração sem
   medição. *Mitigação:* manter a escala zero, o valor da hora à vista e a distinção explícita
   entre data prometida e data estimada; e mostrar a diferença face à promessa em vez do número
   bruto.

## Referências

Todas as caminhos são relativos à raiz do repositório.

| Caminho | O que sustenta |
| --- | --- |
| `prototypes/plano/index.html` | estrutura das 6 vistas, componentes, `role="tablist"`, `aria-live`, `<dialog>`, `.skip-link`, botão `Grelha`, rótulos e legendas dos gráficos (§1, §3, §7, §8) |
| `prototypes/plano/app.css` | tokens do tema único escuro em `:root` (identidade do mood board), regra do zero hex, grelha técnica de fundo, componentes, `:focus-visible`, `.sr-only`, `prefers-reduced-motion`, responsivo (§5, §8) |
| `prototypes/plano/app.js` | motor `forecast()`, `capacidadeEfetiva()`, `kitDaOrdem()`, `estadoDe()`, `renderNarrativa()`, os 6 gráficos SVG, `renderOrcamento()`, `announce()`, `irPara()`, `renderLimites()` (§2, §4, §6, §7, §9) |
| `prototypes/plano/data.js` | `meta` (data de referência 05/01/2027, valor-hora R$ 78,00/h, marca de sintético) e os seis conjuntos sintéticos consumidos (§3, §9) |
| `prototypes/plano/gerar-data.mjs` | geração de `data.js` a partir de `docs/datasets/*.csv` (§9) |
| `apps/pcp/src/production.ts` | `forecastOrders`: FIFO por capacidade acumulada e os estados `waiting-for-kit`, `scheduled`, `outside-window` (§7, §9) |
| `apps/pcp/src/mockRouting.ts` | roteiro R1/R2 do skid de incêndio e R1 do painel de comando; a R2 reduz `BOMBAS` de 4 h para 3 h (§6, §7, §9) |
| `apps/pcp/src/routing.ts` | tipos do modelo de roteiro: revisão, etapas, materiais, checklist, passagem (§9) |
| `docs/solucao/requisitos-pcp.md` | RF-01 a RF-09, RNF-01 a RNF-05, RN-01 a RN-06 (§7, §9, §10) |
| `docs/prototipo/states.md` | linguagem de estados já usada pela equipa, os estados que não existem e porquê (§7) |
| `docs/prototipo/brief.md` | registo do artefacto, o modelo de cálculo e a regra "tokens sem hex solto" (§5, §8) |
| `docs/datasets/dataset-catalog.md` | dicionário dos conjuntos sintéticos, convenções de data e de booleano (§9) |
| `o dossie de engenharia reversa (retirado do repositorio)` | peça 1 de 2, a cadeia de valor, os modos de falha, as seis decisões gerenciais e as 12 perguntas da visita técnica (§1, §2, §11) |
| `o diagnostico do fluxo de montagem (retirado do repositorio)` | VSM do estado atual e o que observar na visita técnica (§2, §10) |
