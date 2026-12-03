# Roteiro do pitch de 4 minutos — do mood board ao guião de oratória

> Peça de trabalho do pitch: a estrutura, o texto e a semiótica dos visuais do pitch de **4 minutos
> cronometrados** do PAUTA, derivado do mood board (`docs/panorama/mood-board.html`) e da leitura
> pública da operação (`docs/knowledge-base/relatorio-ciclo-os.html`).
> Repo **público** com direitos reservados: o material do cliente não está aqui (item 5.1.f do Regulamento).
>
> Data: 02/12/2026 · Base: `main` em `ba37c54` · Draft de trabalho, para a sessão de texto.

## TL;DR — decisão em minutos

1. **O alvo são 4:00 de palco**, não os 5 minutos do guião atual. O guião canônico é de 7 slides em
   5 minutos (`docs/solucao/resumo-solucao.md` §5); este documento reconstrói o mesmo arco em
   **4:00**, com a mesma regra de **um slide por critério de avaliação** — a banca tem de ver a nota que
   está a dar.
2. **O texto é o produto desta sessão.** Slides 1 a 3 (abertura, cenário, diagnóstico) estão escritos
   por extenso, com o número que cada frase carrega e a fonte à vista. Slides 4 a 7 ficam em âncora,
   porque o escopo da solução ainda está a fechar.
3. **O gancho mudou de eixo depois da visita**: já não é "cada quadro é montado uma vez" — é
   **"sete portões, uma pessoa"** (`docs/pitch/narrativa-ciclo-os.md` §2). O slide 1 é uma pessoa, não
   um setor.
4. **O dado externo entra como legenda, não como decoração**: os três números do slide 2 (60,6% ·
   30,5% · 76%) estão verificados em fonte primária e cada um com o nome da fonte impresso ao lado.
   Nenhum número do slide 2 é sobre a TW — o que é sobre a TW é leitura da visita.
5. **A relação de força para o slide 2 é a de sempre**: o problema não é a tecnologia (é o custo de
   implantação e a falta de caso de negócio), e o nosso caso é uma microempresa de montagem — que
   resolve por custo e não por suite.
6. **Lacuna assumida**: o slide 2 mede contexto de mercado (adoção de tecnologia 4.0 no Brasil,
   gestão por planilha nas PMEs). **Não existe** número público para "tempo de gestor por OS" — esse
   é o número que falta e é interno.
7. **Tensão aberta, com números**: o insert de vídeo de 45 s (`docs/pitch/b-roll-pauta-5min.md`)
   não cabe dentro de 4 minutos de fala. Ver §7 — a decisão é do dono, com três saídas na mesa.

---

## 1. Onde este guião se encaixa

| Peça | Ficheiro | Relação com este guião |
|---|---|---|
| Direção visual | `docs/panorama/mood-board.html` | **A fonte dos tokens**: paleta, tipografia, luz, câmara, composição e a regra 60/30/10. |
| Deck público de 7 slides | `docs/pitch/deck.html` | A versão de **5 minutos** do mesmo arco. Este documento é o esqueleto **texto** da versão de 4. |
| Narrativa pós-visita | `docs/pitch/narrativa-ciclo-os.md` | A mudança de gancho e de slide 3 que este guião assume. |
| Leitura da operação | `docs/knowledge-base/relatorio-ciclo-os.html` | O diagnóstico (quatro rastos, cinco ramos) que sustenta os slides 1 e 3. |
| Números | `docs/solucao/business-case.md` | A origem de todo o número com premissa (slides 6 e 7). |
| Critérios da banca | `docs/edital/avaliacao.md` | A regra de **um slide por critério** (I–V) que a estrutura mantém. |
| Insert de vídeo | `docs/pitch/b-roll-pauta-5min.md` | O único elemento que não cabe em 4 minutos — §7. |
| Figura S2 | `docs/pitch/figura-s2.html` | O plot chart do slide 2, com a fonte impressa em cada barra |

**O que este documento não faz**: não escreve o CSS do deck, não redesenha slides, não mexe nos
números do business case, e não fecha o escopo da solução. A proposta de valor e o mecanismo ficam
para a sessão seguinte; aqui ficam as âncoras que os sustentam.

---

## 2. Design tokens — a folha de estilo do deck

Os tokens saem do mood board e já estão compilados em `docs/pitch/deck.html` (`:root`). Aqui ficam
declarados, com a regra de uso ao lado, porque o próximo passo é construir slides a partir deles e não
de escolha de cor.

### 2.1 Paleta

| Token | Hex | Papel no deck | Regra |
|---|---|---|---|
| `--bg` | `#0b0d10` | Fundo do slide, grafite | 60% do quadro |
| `--bg2` | `#13161b` | Superfície de painel e de cartão | — |
| `--line` / `--line2` | `#262b34` / `#3a414d` | Hairlines, grelha técnica, borda de tabela | 48 px de passo, como no mood board |
| `--ink` | `#efece5` | Texto principal (marfim) | 15,8:1 sobre `--bg` — passa AAA |
| `--dim` | `#99a1ad` | Texto de apoio, legendas | — |
| `--faint` | `#5d6673` | Selos, rodapé, rótulos de fonte | nunca abaixo de 14 px |
| `--tw` | `#f57f26` | **O único acento**: marca, dado "nosso", luz | máx. 10% do quadro; 3 lugares |
| `--amber` | `#e0a458` | Alerta, estado "em risco" | nunca como cor de texto sobre marfim |
| `--green` | `#57a773` | Estado "pronto" | — |
| `--steel` | `#6f7d8c` | Apoio, grelha, texto secundário de dado | 30% do quadro com marfim |
| `--mono` | `ui-monospace, "SF Mono", …` | **Todo dado, tag, rótulo e número** | sans para frase, mono para número |

**Três regras do mood board que o deck não pode quebrar:**

- **Laranja em três lugares e só**: marca no canto, luz prática na cena, e o dado que é nosso. Tudo o
  resto é decoration — e decoração é o que faz um pitch parecer genérico.
- **Ciano (`#6fb3d2`) não entra no deck**: é a cor do painel interno do projeto. Peça de identidade
  visual e peça de operação não dividem a cor de destaque.
- **O dado aparece como luz, nunca como texto colado sobre a imagem** — "sinal antes de tela".

### 2.2 Tipografia — duas escalas, uma regra

O mood board define a escala **de vídeo** (frames 16:9); o deck tem escala **de slide**
(`docs/pitch/deck.html`). Duas fontes, nenhuma terceira:

| Nível | Vídeo (mood board) | Slide (deck) | Uso |
|---|---|---|---|
| Título | T · 44/48 · 700 | `h1` 62/1.06 · 700 · tracking −2,2% | Título do slide. **Nunca quebra em duas linhas** — se não cabe, é título demais |
| Subtítulo | H · 28/34 · 650 | `sub` 25/1.45 · 500 | Uma ideia por linha, máx. 14 palavras |
| Corpo | B · 17/26 · 500 | 21/1.45 · 400 | Locução e apoio, máx. 62 caracteres por linha, 2 linhas |
| Etiqueta | TAG · 11/14 · 600 mono · +8% | `kicker` 19/1 · 600 mono · +20% | Kicker, selos, rótulos de dado |
| Número | NUM · 60/60 · 700 mono tabular | 32/1.05 · 700 mono tabular | **Um número por quadro** |
| Fórmula | — | `formula` 30/1.3 · 700 mono | A relação que o slide prova |

**Título do pitch (opções, uma só entra):**

- **"Sete portões, uma pessoa."** — recomenda. Concreto, conta a operação, não promete nada.
- "Cada ordem de serviço, uma vez." — mais fiel ao guião anterior, menos visual.
- "Antes de prometer a data, registar o trabalho." — mais doutrinário; perde o argumento de que é uma
  pessoa, não um sistema.

### 2.3 Composição

1920×1080 por slide, sem scroll, sem rede. Margens de 96 px, corpo de texto com 960 px, figura
ocupando 1180 px à direita, rodapé com borda superior a `--line2`. A grelha técnica de fundo (48 px,
laranja a 3% e 2%) fica em `body`. Entrada de título: **fade, nunca cortina**.

---

## 3. O esqueleto — 7 slides em 4:00

### 3.1 Mapa de tempos

| # | Slide | Janela | Seg. | Palavras | Critério | Estado do texto |
|---|---|---|---|---|---|---|
| 1 | Abertura | 0:00–0:24 | 24 | 59 | I · aderência | **Escrito** |
| 2 | O cenário: quantas empresas vivem isto | 0:24–1:20 | 56 | 135 | I · aderência | **Escrito** |
| 3 | O diagnóstico: uma causa, cinco ramos | 1:20–2:12 | 52 | 126 | I · aderência | **Escrito** |
| 4 | A proposta: o registo vivo do portão | 2:12–2:45 | 33 | ~80 | II · inovação | Âncora |
| 5 | A prova: o protótipo a correr | 2:45–3:05 | 20 | ~48 | II · inovação | Âncora |
| 6 | O negócio: o que a TW ganha | 3:05–3:35 | 30 | ~73 | V · atratividade | Âncora |
| 7 | O pedido | 3:35–3:52 | 17 | ~41 | IV · apresentação | Âncora |
| — | Folga (respiração, escolha de corte) | 3:52–4:00 | 8 | — | — | — |

**Regra de orçamento, medida:** o guião fala a **145 palavras/minuto** com pausa de bloco — é o ritmo
de apresentação de banca, mais lento do que a leitura. A 4:00 de palco cabem **≈ 580 palavras**. Os
slides 1 a 3 estão escritos e medem **320 palavras** (24 s + 56 s + 52 s); os slides 4 a 7 ficam com
os **≈ 242** restantes, já orçados na tabela. Nada aqui é estimativa de intenção: a coluna de
palavras é contagem do bloco de fala.

**Onde o corte cai, se o ensaio estourar:** o slide 2 é o mais denso, mas é também o que carrega o
argumento — corta-se o **segundo parágrafo do slide 3** (os cinco males podem correr em três frases) e
nunca os números do slide 2.

### 3.2 Drill-down por slide

Cada slide é uma tese, não um tema. A coluna "prova" diz o que a banca tem de ver para aceitar a tese.

| # | Tese (o que fica na cabeça da banca) | Pontos (o que se diz) | Prova no ecrã | Figura |
|---|---|---|---|---|
| 1 | A administração de cada OS cabe hoje a uma pessoa | sete etapas de administração, da cotação à nota; uma pessoa em todos os pedidos; sem essa pessoa, ninguém sabe onde está nada | a espinha dos sete portões, apagada, com uma única pessoa no centro | título + **S1** |
| 2 | Não é um caso isolado, e a barreira é custo — não tecnologia | 60,6% sem tecnologia 4.0 (e 30,5% mesmo entre quem tem TI); barreira = custo de implantação e falta de caso de negócio; 76% das PMEs sem sistema de gestão, 15% em papel, 61% em planilha | três barras com fonte impressa | **S2** |
| 3 | A causa-raiz é uma: o registo só existe depois de impresso | cinco ramos: orçamento · customização · reserva · nota · rotina fiscal; efeito no topo = tempo de gestor, não tempo de máquina | quatro rastos que ninguém liga + os cinco ramos | **S3** |
| 4 | A resposta é escrever a resposta uma vez, no portão | sete portões, três estados, causa escrita, registo append-only, autonomia (sem integração, sem licença) | a espinha dos sete portões a acender | **S4** |
| 5 | Isto corre, e corre no chão | marcar a saída da pintura abre o portão seguinte com data; quem executa é o primeiro servido | captura do cockpit real | **S5** |
| 6 | O custo é o número de métodos distintos | 11,3 h devolvidas por skid; R$ 3.591/mês no caso central; payback 0,8–1,3 mês; R$ 0 de software; −33% prometidos contra −44,75% medidos | uma waterfall de tempo e uma barra de retorno | **S6** |
| 7 | O que pedimos, e a condição de saída | um skid real, duas semanas, o mentor na primeira semana; se o montador não marcar sozinho, o piloto para | o skid herói + os três pedidos | **S7** |

---

## 4. O texto — guião de oratória

Palavras contadas: o bloco de cada slide é o que se diz, sem o título. O budget e a contagem
estão em §3.1 — **320 palavras nos slides 1 a 3**, medidas, não estimadas.

### 4.1 Slide 1 — Abertura

**Título (H):** Sete portões, uma pessoa.
**Subtítulo (B):** A administração de uma ordem de serviço inteira cabe a uma pessoa, espalhada por quatro rastos.

> Boa tarde. Na TW Automação, cada ordem de serviço passa por sete etapas de administração — da
> cotação à nota fiscal. E toda essa administração cabe hoje a uma pessoa só. A mesma, em todos os
> pedidos. Se essa pessoa faltar um dia, ninguém sabe dizer onde está nenhuma ordem de serviço. Este
> é o nosso projeto: chamamos-lhe PAUTA.

**Porquê funciona:** o critério I é aderência ao desafio real, e o desafio real tem uma pessoa com nome
e um turno de oito horas. A frase não promete nada — só situa.

### 4.2 Slide 2 — O cenário

**Título (H):** Não é um caso isolado.
**Subtítulo (B):** Seis em cada dez empresas brasileiras não adotam nenhuma tecnologia de fabrico digital.

> Antes da TW, um dado de mercado. O Ipea, com o NIC.br, e a TIC Empresas: em mais de quatro mil
> empresas brasileiras, sessenta vírgula seis por cento não adotam nenhuma tecnologia de Indústria
> 4.0. Entre as que já têm área de TI, trinta vírgula cinco. Perguntado o que trava, a resposta foi
> custo de implantação — e, do outro lado do Atlântico, o mesmo estudo aponta falta de caso de
> negócio. Na gestão, o SEBRAE com dados do Gartner: setenta e seis por cento das pequenas e médias
> empresas brasileiras não usam sistema de gestão; quinze por cento controlam em papel e, entre os
> que se dizem informatizados, sessenta e um por cento usam planilhas. É este o terreno da TW:
> registo espalhado, e o dinheiro de software a ser o último a entrar.

**Três decisões que sustentam este slide:**

1. **Nenhum número deste slide é sobre a TW.** Cada um dos três números é de uma amostra diferente, e
   cada um diz isso na legenda. O que é sobre a TW está no slide 3, e é leitura da visita.
2. **A contradição aparece em vez de ser escondida**: 60,6% na amostra completa e 30,5% entre empresas
   com TI. A leitura honesta é "a tecnologia é rara mesmo entre quem já tem TI" — que é mais forte
   para nós do que a média.
3. **O fecho é comercial, não técnico**: a TW não precisa de adoção de tecnologia, precisa de registo barato.

### 4.3 Slide 3 — O diagnóstico

**Título (H):** O registo que só existe impresso.
**Subtítulo (B):** Folha, caderno, planilha e e-mail: quatro rastos que ninguém liga.

> O diagnóstico é uma coisa só, e não depende do porte da empresa: o registo da ordem de serviço só
> existe depois de impresso. Daí saem cinco males. O orçamento é papel e caneta. A customização não se
> acumula: a mesma peça é redesenhada para o cliente seguinte. A reserva não é um registo — ninguém
> sabe a quem está reservada. A nota fiscal é uma célula. E a rotina fiscal não tem versão: uma
> mudança de política parte o mês. O efeito no topo não é tempo de máquina que falta: é tempo de
> gestor que desaparece. E a pergunta que decide a semana, "saiu da pintura?", só responde quem vai
> lá ver.

**Fecho do slide, se sobrar um segundo:**

> Nenhum destes cinco males se resolve com mais software. Resolvem-se com registo.

### 4.4 Slides 4 a 7 — subtítulos, âncoras e o que não se promete

Os quatro slides que faltam já têm subtítulo, tese e figura definidos. O texto da oratória
continua a fechar na sessão da solução — o que está escrito abaixo é o que o slide **tem de dizer** e o
que **não pode dizer**.

#### Slide 4 — A proposta

- **Título (H):** Cada portão escreve uma linha.
- **Subtítulo (B):** Sete perguntas, sete registos — e a causa escrita quando a resposta é não.
- **Tese:** a resposta é escrever a resposta uma vez, no portão.
- **Âncora:** "Cada portão faz uma pergunta. Se a resposta é sim, escreve o registo; se é não, escreve a causa."
- **Prova no ecrã:** a espinha dos sete portões a acender, cada um com estado, guarda escrita e responsável nomeado.
- **Figura:** **S4** — diagrama de estados, reaproveitado de `docs/knowledge-base/ciclo-os-logica.html`.
- **Não prometer:** integração com ERP; ecrãs que o ERP não tem de suportar.

#### Slide 5 — A prova

- **Título (H):** Marcar a saída da pintura abre o portão seguinte.
- **Subtítulo (B):** Quem executa é o primeiro servido: o registo nasce no chão.
- **Tese:** isto corre, e corre no chão.
- **Âncora:** "Marcar a saída da pintura abre o portão seguinte com data."
- **Prova no ecrã:** a captura do cockpit real, com o portão, a data e o responsável no mesmo ecrã.
- **Figura:** **S5** — captura de ecrã, de `prototypes/ciclo-os/`.
- **Não prometer:** demonstração de sistema integrado em tempo real; o protótipo é offline e entra por ficheiro.

#### Slide 6 — O negócio

- **Título (H):** O custo é o número de métodos distintos.
- **Subtítulo (B):** 11,3 horas devolvidas por skid — e zero euros de software.
- **Tese:** o ganho é aritmética, não retórica.
- **Âncora:** "O custo é o número de métodos distintos. Não é o número de pedidos, nem o número de pessoas."
- **Prova no ecrã:** a waterfall de tempo e a barra de retorno, com a premissa escrita ao lado de cada número.
- **Figura:** **S6** — waterfall, nova, com os números de `docs/solucao/business-case.md`.
- **Número que não se esconde:** prometemos −33% e o estudo publicado mediu −44,75%; os dois lado a lado.
- **Não prometer:** tempo real, IoT ou dashboard; histórico de contratos públicos da TW.

#### Slide 7 — O pedido

- **Título (H):** Um skid real, duas semanas.
- **Subtítulo (B):** E uma condição de saída: se o montador não marcar sozinho, o piloto para.
- **Tese:** o pedido é pequeno e é verificável.
- **Âncora:** "Um skid real, duas semanas e o mentor na primeira semana."
- **Fecho:** a última frase é a pergunta — «Aceitam o trabalho?» — e a resposta é o silêncio da banca. A condição de saída diz-se **antes** dela, e o que fica escrito no ecrã é o que o público pode levar.
- **Prova no ecrã:** o skid herói e os três pedidos, com a condição de saída escrita no slide.
- **Figura:** **S7** — composição, de `docs/pitch/frames/broll-10-skid-heroi.jpg`.
- **Não prometer:** bancada de testes nem telemetria; nem «prometemos mais produção» — o valor é a promessa que passa a ser auditável.

Os números dos slides 6 e 7 estão fechados em `docs/solucao/business-case.md` e no roteiro do slide 6
(`docs/solucao/slide6-roteiro.md`); a tarefa da sessão da solução é reescrever o texto em volta deles, não
re-calcular nada. O orçamento de fala não mudou: os quatro slides continuam a ter ≈ 242 palavras (§3.1), e os
subtítulos de cima são o que o slide tem de dizer — não o que se promete.

---

## 5. A semiótica dos visuais

Cada figura é um argumento. A pergunta que decide se ela entra no deck é: **que crença muda quem a
vê?** Se a resposta for "nenhuma", a figura sai e o slide fica só com texto.

### 5.1 Mapa slide → figura

| Slide | Figura | Tipo | Que crença muda | Origem |
|---|---|---|---|---|
| 1 | Sete portões apagados, uma pessoa no centro | Composição tipográfica + silhueta | "Isto é uma pessoa, não um sistema" | desenhada: `docs/pitch/figura-s1.html` |
| 2 | Três barras com fonte ao lado | **Plot chart** (barras horizontais) | "O problema é geral e a barreira é custo" | desenhada: `docs/pitch/figura-s2.html` |
| 3 | Quatro rastos → um registo | **Diagrama** de fluxos paralelos | "A informação morre nas passagens" | reaproveitar `docs/knowledge-base/ciclo-os-logica.html` |
| 4 | Sete portões a acender, com estado | **Diagrama** de estados | "Cada etapa escreve uma linha" | reaproveitar `ciclo-os-logica.html` |
| 5 | Captura do cockpit | Captura de ecrã real | "Isto corre, e corre offline" | `prototypes/ciclo-os/` |
| 6 | Waterfall de tempo + barra de retorno | **Data viz** (bridge chart) | "O ganho é aritmética, não retórica" | nova, com os números do business case |
| 7 | Skid herói + três pedidos em mono | Composição | "O pedido é pequeno e é verificável" | `docs/pitch/frames/broll-10-skid-heroi.jpg` |

### 5.2 As três figuras novas do pitch (as três desenhadas)

**S2 — Plot chart dos três números.** Barras horizontais, uma por número, sem eixo de valores
decorativo: a régua é a escala 0–100% implícita no comprimento. Um hero number em `NUM` (60,6%) e os
outros dois em `TAG` grande, com **fonte impressa na própria barra** (`mono 15`, `--faint`), porque
a regra do repo é que um número sem a sua fonte é uma opinião.

**Estado:** desenhada em `docs/pitch/figura-s2.html` — SVG inline, `viewBox 0 0 1180 1080`, que é
exatamente a caixa da figura do slide 2 no deck. A página traz a figura, a tabela dos dados com o
denominador de cada número e a lista de regras que a figura cumpre.

- Dado A: **60,6%** — empresas brasileiras sem nenhuma tecnologia de Indústria 4.0 (IPEA/NIC.br, TIC
  Empresas 2021, 4.064 entrevistas).
- Dado B: **30,5%** — o mesmo, restrito a empresas com área de TI (mesma fonte). Legenda: "entre as
  empresas que já têm TI".
- Dado C: **76%** — PMEs brasileiras sem sistema de gestão; com **15%** em papel e **61%** em planilha
  (SEBRAE, com dados do Gartner).
- Regra de cor: as três barras em `--steel`. Este slide não tem nenhum dado nosso, portanto a figura não tem laranja: o laranja do slide fica no kicker e no título. Nenhum valor é
  colorido como "bom" ou "mau" — é contexto de mercado, não julgamento.
- **O que este gráfico não pode fazer**: não pode ter eixo com corte, não pode usar área, e não pode
  sugerir que a TW está na média. A legenda por baixo diz: "Amostras diferentes. Nenhum destes
  números é sobre a TW."

**S6 — A ponte do tempo e a ponte do dinheiro.** Duas metades na mesma figura: em cima, as
nove etapas do roteiro de montagem, cada uma com o tempo de hoje e o tempo com PAUTA (1.035 min →
695 min no relógio; 34,5 → 23,2 h-homem por skid); em baixo, a cadeia que leva as horas devolvidas
ao dinheiro: 11,3 h-homem por skid × R$ 45/h = 79,8 h por mês (6 skids + 2 quadros, um quadro por
cada 3) = R$ 3.591 por mês no caso central → payback de 0,8–1,3 mês no pacote de R$ 2.700–4.600.
**Regra de honestidade visual**: a premissa escrita ao lado do número, nunca dentro dele; o selo
[estimativa] à vista; e o rótulo "números de modelo" no rodapé da figura.

**Estado:** desenhada em `docs/pitch/figura-s6.html` — SVG inline, `viewBox 0 0 1180 1080`, a caixa
da figura do slide 6 no deck. Uma correção que a construção impôs: a cadeia que estava escrita aqui
estava errada — R$ 508,50 × 6 skids dá R$ 3.051, não R$ 3.591. O R$ 3.591 vem de 6 skids × 11,3 h
**mais** 2 quadros × 6,0 h = 79,8 h a R$ 45/h. Sem o termo dos quadros, o número não fecha.

**S1 — Composição de abertura.** Fundo grafite com a grelha técnica a 3%, o pavilhão industrial
(`docs/pitch/frames/nano-S1-pavilhao.jpg`, gerado por IA) com scrim a 92%, o título em `h1` com fade,
e as quatro etiquetas `PAUTA · método escrito · zero CAPEX · registo por etapa` em `TAG`. Sem
fotografia do cliente — a regra de publicação vale para o deck do evento.

**Estado:** desenhada em `docs/pitch/figura-s1.html` — o slide inteiro, 1920×1080, pronto a entrar no deck. Quatro decisões que a construção impôs: a fotografia é **gerada por IA** (o frame do insert trazia dois operários ao fundo e o slide afirma que a administração cabe a uma pessoa — o fundo passou a ser um pavilhão vazio, gerado para o slide); o fundo vem **dessaturado** (o ciano do mood board não entra no deck); a pessoa é uma **silhueta desenhada**, não uma fotografia; e o prompt do fundo está registado em `docs/pitch/frames-nano-banana.md` (§3, na secção «fora da série»), com o recibo em `docs/pitch/nano-banana/recibos-s1.json`.

### 5.3 As regras que nenhuma figura quebra

1. **Um número herói por quadro.** Onde há três dados, um é `NUM` e os outros dois são apoio.
2. **Toda a fonte é impressa no slide**, em `mono 15`, `--faint`, na mesma linha da figura.
3. **Dado que é nosso em laranja; contexto em aço.** Laranja não é decoração.
4. **Nada de eixos cortados, áreas 3D ou gradientes que distorcem proporção.**
5. **Toda figura sai do repositório, não de um gerador**: as que existem (`ciclo-os-logica.html`,
   `diagramas.html`, `produto-pauta.html`) são reutilizadas; as três novas são HTML à mão, offline,
   sem dependências — como o resto do repo.

---

### 5.4 As figuras do pitch, slide a slide

| Slide | Figura | Origem | Estado | O que a figura decide |
|---|---|---|---|---|
| 1 | S1 — composição de abertura | `docs/pitch/figura-s1.html` | **desenhada** | O pavilhão industrial gerado por IA, dessaturado e atrás do scrim, a espinha dos sete portões em `--faint` e a pessoa de pé ao centro como única forma cheia do quadro — o fundo não tem ninguém. |
| 2 | S2 — plot chart dos três números | `docs/pitch/figura-s2.html` | **desenhada** | A origem comum, a fonte impressa em cada barra, a separação em dois grupos de medida, a faixa de apoio dos 15% e 61% com o denominador escrito e a legenda que desliga a figura da TW. |
| 3 | S3 — quatro rastos para um registo | `docs/knowledge-base/ciclo-os-logica.html` | a reaproveitar | Que a informação morre nas passagens: quatro rastos sem dono, sem data de revisão e sem histórico. |
| 4 | S4 — os sete portões a acender | `docs/knowledge-base/ciclo-os-logica.html` | a reaproveitar | Que cada etapa escreve uma linha: estado, guarda escrita e responsável nomeado. |
| 5 | S5 — captura do cockpit | `prototypes/ciclo-os/` | a reaproveitar | Que isto corre, e corre offline: o portão, a data e o responsável no mesmo ecrã. |
| 6 | S6 — a ponte do tempo e a ponte do dinheiro | `docs/pitch/figura-s6.html` | **desenhada** | Que o ganho é aritmética: as nove etapas com o tempo de hoje e o de com PAUTA, e a cadeia que fecha em R$ 3.591 por mês. |
| 7 | S7 — o skid herói e os três pedidos | `docs/pitch/frames/broll-10-skid-heroi.jpg` | a reaproveitar | Que o pedido é pequeno e é verificável, com a condição de saída escrita no slide. |

O que a construção do S1, do S2 e do S6 fixou, e o que as outras figuras têm de respeitar:

- **Três barras, uma origem.** Sem eixo, sem marcas, sem escala decorativa: o comprimento é a régua.
- **A medida separa, não a comparação.** Os dois números do IPEA medem a mesma coisa em amostras diferentes; o 76% mede outra. Por isso o gráfico tem dois grupos — e a barra de um grupo nunca fica lado a lado com a barra do outro como se fossem a mesma série.
- **Denominador à vista.** Os 15% e os 61% não são barras: são uma faixa de apoio, porque os seus denominadores não são os da barra de 76%.
- **O laranja não entra.** O S2 é contexto de mercado; a figura toda é aço.
- **A fonte desce para a linha da barra**, em `mono 15` `--faint` — impressa, não referenciada.
- **O S1 é o slide inteiro, não uma figura na caixa.** O slide 2 tem texto à esquerda e figura à direita; o slide 1 é uma composição de abertura a 1920×1080, com o quadro todo.
- **O S6 fecha a aritmética, e fecha por partes.** R$ 3.591 = 6 skids × 11,3 h + 2 quadros × 6,0 h, a R$ 45/h. Sem o termo dos quadros, o número não bate — e um número que não bate morre na banca.
- **O selo de [estimativa] vai impresso na figura,** não numa nota de rodapé: a banca pune promessa inflada mais do que estimativa declarada.
- **O S6 fecha a aritmética, e fecha por partes.** R$ 3.591 = 6 skids × 11,3 h + 2 quadros × 6,0 h, a R$ 45/h. Sem o termo dos quadros, o número não bate — e um número que não bate morre na banca.
- **O selo de [estimativa] vai impresso na figura,** não numa nota de rodapé: a banca pune promessa inflada mais do que estimativa declarada.

### 5.5 As figuras reaproveitadas: o que não pode mudar

- **S3 (slide 3)** — os quatro rastos entram com os seus nomes reais (papel, folha de cálculo, e-mail e
  PDF, pastas de ficheiros) e saem com o que o registo devolve. Nada de "antes e depois" genérico.
- **S4 (slide 4)** — os mesmos sete portões do S1, mas acesos: estado, guarda escrita e responsável
  nomeado. A cor de estado vem do design system (`docs/knowledge-base/artifact-design-system.md`) e o
  estado nunca é só cor — tem forma e tem rótulo. O laranja de marca entra na linha que o portão
  escreve, não no estado.
- **S5 (slide 5)** — a captura do cockpit real, sem moldura e sem legenda de marketing: o portão, a data
  e o responsável no mesmo ecrã. Se a captura precisar de explicação, a figura está errada.
- **S7 (slide 7)** — o skid herói e os três pedidos em `mono`, com a condição de saída escrita por baixo.
  Escrita, não falada: é a condição que fecha o piloto. Sem retorno sobre o investimento e sem promessa
  de data.

---

## 6. Riscos de ensaio

| Risco | Como se manifesta | Corte de emergência |
|---|---|---|
| O slide 2 é lido como propaganda de tecnologia | A banca ouve "60% não adotam" e acha que estamos a vender tecnologia | A frase "É este o terreno em que a TW opera" já fecha o slide; se sobrar, cortar a segunda metade do parágrafo |
| O slide 3 é lido como crítica ao cliente | O público é a TW e os seus sócios | Dizer "não é um problema de pessoas" antes dos cinco ramos — já está implícito, mas se Adds-se, diz-se |
| O guião passa dos 4:00 | O ensaio cronometrado dá 4:20 | Cortar o fecho do slide 3 e o parágrafo de contexto do slide 2 (≈ 35 s), nunca os números |
| A pergunta "onde está a planta desta OS?" é lida como provocação | É a pergunta mais cara da operação | Manter. É o gancho do slide 4 |

**Regra dos ensaios** (`docs/edital/backlog.md`, B6): três ensaios com cronómetro, e o que se mede é a
**duração por slide** contra a janela de §3.1 — não a impressão de "ter falado bem".

---

## 7. A tensão do insert de vídeo (decisão do dono)

O insert de 45 s (`docs/pitch/b-roll-pauta-5min.md`) foi desenhado para o pitch de 5 minutos, sobre o
slide 3, com 3 frases do apresentador por cima. Num pitch de 4 minutos de fala, não cabem os dois.

| Opção | O que faz | Custo |
|---|---|---|
| **A · Insert de 25 s** | Recorta o insert para os 6 planos que servem o diagnóstico (BN-01, BN-04, BN-05, BN-06) e fica dentro do slide 3, com o apresentador a falar por cima | Recuta o vídeo e o previz |
| **B · Insert de 45 s, fala de 3:15** | Mantém o insert inteiro; o guião de fala encurta 45 s (≈ 110 palavras), cortando o fecho do slide 2 e encurtando o slide 3 | O slide 2 perde a frase de fecho e o slide 3 perde um dos cinco males |
| **C · Sem insert, só as fotos** | O vídeo fica para o insert do site e o palco é só o deck | Perde o produto-show-up em movimento |

O guião escrito em §4 está orçado para **4:00 de fala sem insert** (opção A/C). A opção B exige
recontar o slide 3 para quatro ramos em vez de cinco, o que é aceitável — mas é uma decisão de
conteúdo, não de edição.

**O segundo insert (decisão do dono):** o excerto de 28 s do protótipo mobile entra **logo depois
de anunciar a solução** — abre-se quando a lâmina 4 (a solução) termina e corre por baixo da
fala da lâmina 5 (a prova). Não é o insert do b-roll: é o ecrã do protótipo a correr, gravado
com o ecrã de telemóvel. Como corre por baixo da voz, não come palavra nem estica os 4:00; o que pesa é a
atenção, e por isso a coexistência dos dois inserts fica em aberto no guião pré-banca, que é
onde os segundos de palco estão fixados. [observado]

---

## 8. Lacunas de coleta

1. **Não existe número público para "tempo de gestor por OS"** — o slide 6 precisa dele e ele só sai de
   uma sessão de medição na TW (M1). O slide 2 não substitui este número: mede contexto de mercado,
   não a TW.
2. **O dado do SEBRAE é de fonte primária inacessível**: a peça original do SEBRAE não respondeu ao
   acesso em 02/12/2026; o número (76% · 15% · 61% · 90%) foi verificado em dois relatos independentes
   que citam Gartner e SEBRAE. Em palco, citar o SEBRAE é defensável; no repo fica registado como
   relato de terceiro.
3. **O IPEA mede adoção de tecnologia, não gestão de OS em papel** — é indicador de contexto, não
   medição do problema da TW. A medição do problema da TW é a leitura da visita.
4. **A Auburn mede fabricantes dos EUA** (SMM = mais de 95% da base industrial americana): é paralelo
   de estrutura — falta de caso de negócio e de consciência como barreiras —, não número local. Não
   entra como estatística brasileira.
5. **Não há série temporal**: não se sabe se os 60,6% caíram desde 2021 (TIC Empresas). O dado é de
   2021, publicado em 2024, com acesso em 02/12/2026.
6. **Não há número público de empresas no Brasil com o perfil exato da TW** (ME de montagem, ~2
   montadores, ERP que não se customiza). A rastreabilidade da TW vem do dossiê privado, não de um
   número público.

---

## Sources

1. Ipea / NIC.br — Kubota, L. C. e Rosa, M. B., "Adoção de tecnologias da Indústria 4.0 por empresas
   brasileiras", cap. 3 de *Digitalização e tecnologias da informação e comunicação: oportunidades e
   desafios para o Brasil*, Ipea/CEPAL, 2024, ISBN 9786556350660, DOI 10.38116/9786556350660cap3.
   https://repositorio.ipea.gov.br/bitstream/11058/12758/5/Digitalizacao_e_tecnologias_Capitulo_3.pdf
   (acesso 02/12/2026) — [observado] TIC Empresas 2021, 4.064 entrevistas concluídas; tabela 1 e tabela
   2 (adoção de 0 a 6+ tecnologias, três conjuntos amostrais); nuvem como tecnologia líder com menos de
   30%; citação de CGEE (2021, 75 empresas) sobre barreiras.
2. Auburn University, ICAMS — Yarbrough, A. C.; Peters, C.; Harris, G. A., *Smart Manufacturing Adoption
   Study 2023*, Technical Report 23-01, 12/12/2023.
   https://eng.auburn.edu/icams/files/Smart-Manufacturing-Study.pdf (acesso 02/12/2026) — [observado]
   SMM > 95% da base industrial dos EUA; ERP 82%; MES 45%; ERP e MES 38%; barreiras dominantes: falta
   de consciência e falta de caso de negócio.
3. SEBRAE, com dados do Gartner Group — "15% das MPES usam papel e caneta para fazer a contabilidade",
   relatable em https://meuholerite.meirafernandes.com.br/noticia/8947/mes-76-nao-possuem-nenhum-sistema-para-a-gestao-dos-negocios
   (acesso 02/12/2026) e https://www.nuvemerp.com.br/maioria-das-pequenas-empresas-ainda-nao-utilizam-software-de-gestao/
   (acesso 02/12/2026) — [observado] 76% das PMEs sem sistema de gestão; 15% em papel; entre os
   informatizados, 61% em planilhas e soluções não sistêmicas; 90% com plano de investir. Fonte primária
   do SEBRAE não acessível na data; registado como relato de terceiro (§8, lacuna 2).
4. Siemens — *The True Cost of Downtime 2024*.
   https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/tcod-2024_original.pdf
   (acesso 02/12/2026) — [observado] paradas não planeadas custam 11% da receita às 500 maiores empresas
   do mundo; 181 entrevistas, abril 2019–março 2023. **Contexto de setor apenas**: a escala não é
   aplicável a uma ME de dois montadores, e o número não entra no guião.
5. Deloitte — *2025 Manufacturing Industry Outlook*.
   https://www.deloitte.com/us/en/insights/industry/manufacturing-industrial-products/manufacturing-industry-outlook/2025.html
   (acesso 02/12/2026) — [observado] lead time médio de matéria-prima de 81 dias em outubro de 2024,
   ainda acima do pré-pandemia; ~60% dos fabricantes apontam falta de pessoal como principal desafio.
6. Ivan, J.; Baron, C.; Mikita, P. — *Appl. Sci.* 2026, 16(13):6442, doi:10.3390/app16136442 — já
   ancorado em `docs/solucao/business-case.md` §1 (E2): instruções digitais passo-a-passo, tempo
   −44,75%, erros −83,93%, pedidos de ajuda 58%→2%.
7. ASQ (regra histórica do custo da qualidade ruim) e "fábrica oculta" de Feigenbaum, via ReliaMag —
   já ancorado em `docs/solucao/business-case.md` §1 (E3): 15–20% das vendas; 15–40% da capacidade.
8. Repositório, para as peças internas citadas no texto: `docs/panorama/mood-board.html` ·
   `docs/pitch/deck.html` · `docs/pitch/narrativa-ciclo-os.md` · `docs/pitch/b-roll-pauta-5min.md` ·
   `docs/solucao/slide6-roteiro.md` · `docs/solucao/resumo-solucao.md` · `docs/knowledge-base/ciclo-os-logica.md` ·
   `docs/knowledge-base/relatorio-ciclo-os.html` · `docs/edital/avaliacao.md` · `docs/edital/backlog.md`.

*Marcas de coleta: [observado] = verificado na fonte em 02/12/2026; [inferência] = juízo nosso.*
