# O backend do pitch — o que sustenta cada lâmina

> Documento de trabalho do pitch. **Não é um slide nem um guião: é a camada por baixo do
> guião** — a análise, o texto de fundo, a crítica ao que está desenhado e as peças novas que
> ainda não existem. Escreve-se **antes** de mexer no deck, para que a próxima ronda de
> reformulação seja uma decisão e não um arranjo.
>
> Repo **público**, direitos reservados: nada aqui é material do cliente (item 5.1.f do
> Regulamento). As marcas `[observado]`, `[inferência]` e `[LACUNA]` seguem a convenção do
> repo: o que se mediu, o que se julga e o que ainda falta.
>
> Data: 02/12/2026 · **Enriquecido em 03/12/2026** (o Sinal, o dossiê da simulação e o fatiador) ·
> **Reformulado em 03/12/2026** (as decisões fixadas, a ficha do palco e a revisão depois da
> reformulação do deck) · Base: `main` em `09a2163` · Peça de trabalho, para a sessão de
> reformulação do deck.

## TL;DR — a leitura em catorze linhas

1. **O repo tem quatro peças de pitch em coexistência, de dois produtos diferentes.** Três são
   do **PAUTA** (`docs/pitch/deck.html`, `docs/pitch/roteiro-4min.md`,
   `docs/pitch/narrativa-ciclo-os.md`) e uma é do **Sinal** — o módulo de PCP —
   (`docs/solucao/sinal-pitch.pdf`, 18 páginas, com o resumo em
   `docs/solucao/resumo-sinal.md`). **O deck em palco é a mais antiga das quatro.** [observado]
2. **Seis das sete lâminas do deck divergem do roteiro**: o texto de 4 minutos e o de 5 minutos
   não são o mesmo pitch. Só o slide 6 coincide no título. [observado]
3. **Os dois produtos têm dois números de investimento que colidem.** PAUTA: R$ 2.700–4.600,
   payback de 0,8–1,3 mês, a R$ 45/h. Sinal: R$ 5.400, payback de 10 a 19,3 meses, ROI de +20 %
   a −37,8 %, a R$ 65/h. **Projectar os dois no mesmo dia é o risco mais alto que está em
   aberto.** [observado]
4. **A âncora é a decisão que trava o resto, e é do dono.** As duas ficam registadas neste
   documento, com a data, com a força e com o custo de cada uma (§2.4, §2.5 e §9.1).
5. **A bifurcação real não é de texto: é de biblioteca.** Todo o material de imagem e de vídeo
   (5 ilustrações, 10 quadros do insert, 21 frames da série nova, 6 vídeos, 24 imagens 3D)
   é do eixo «montagem». Todo o material de estrutura (6 diagramas do ciclo da OS, o wireframe
   navegável, as figuras S1, S2 e S6) é do eixo «administração». Escolher a âncora decide qual
   das duas bibliotecas se aproveita — e qual se deita fora. [observado + inferência]
6. **O deck actual não mostra o produto a correr.** A lâmina que se intitula «O protótipo»
   mostra uma composição sintética; no repositório há um wireframe navegável e um protótipo
   interactivo. [observado]
7. **A lâmina do negócio pede o investimento com os números mais pequenos do deck** (32 px,
   contra os 60 px que a escala do próprio pitch reserva ao número herói) e assenta numa
   relação `∝` que não é falsificável nem verificável. [observado]
8. **O número «quatro» da lâmina 3 não tem dono no slide**: o rodapé enumera três lugares, o
   subtítulo enumera três destinos e a figura mostra um par. [observado]
9. **Duas correções baratas rendem quase tudo**: pôr a lâmina 6 a fazer aritmética verificável
   (um gráfico em vez de uma fórmula retórica) e dar à lâmina 7 uma condição de saída escrita.
   [inferência]
10. **Este documento não muda slide nenhum.** Propõe 14 peças novas (3 infográficos, 3 diagramas,
    3 plot charts, 4 frames, 1 reescrita), 18 slogans com o gatilho que cada um aciona e duas
    variantes de título por lâmina — e deixa as decisões marcadas como decisões.
11. **As doze decisões do §9 estão resolvidas**: três por escrito (eixo A, 4:00, insert de 25 s),
    sete lidas no deck reformulado e duas decididas pelo dono depois (o eixo do valor, 9.13; a
    entrada do motor V8 no pitch, 9.14); **duas decisões novas ficaram em aberto** — o destino das
    figuras S1, S2 e S6, e o contacto. [observado]
12. **A revisão depois da reformulação fecha onze dos quinze problemas** que o §5.14 listava
    e cria cinco novos — dos quais dois importam: a nota da lâmina 2 antecipa a lâmina 3, e o slide 6
    atribui à norma um requisito que a norma não enuncia. [observado]
13. **O que falta para o palco é uma folha, não um slide**: a ficha de 20 afirmações com a premissa, a
    fonte e a resposta de 40 s (§14), mais a reserva escrita dos 3 minutos de perguntas. [inferência]
14. **As medições da operação estreitam o modelo e mudam o eixo do valor.** A premissa de volume do
    caso base é **deliberadamente conservadora**, o HH por skid tem um **teto de dimensionamento** em vez
    de ser uma promessa, e o valor do produto passa de «fazer mais» a **«promessa cumprível»**. A
    decisão **9.13** está **fechada** — o dono escolheu «promessa cumprível» — e a **S-11 está
    executada**: a lâmina 7 promete prazos, receita, fila e garantia, e mede-os antes e depois. Os
    números medidos ficam no repositório privado (5.1.f) — no repositório público fica a forma
    (§13.2). [observado]

---

## 1. O que este documento é

### 1.1 Para que serve

O pedido que o originou: um documento único com **o texto de fundo que apoia a narração**, a
**análise dos elementos visuais como suporte à explicação**, a **marcação de porque existe cada
palavra que será dita** e **do que está escrito no slide como apoio visual**, as **críticas aos
visuais actuais** e as **sugestões novas** — infográficos, diagramas, plot charts, slogans,
título, subtítulo, semiótica, imagética. Tudo junto, para iterar antes de mexer nos slides.

Este documento é a camada 0 do pitch. Fica **a montante** de qualquer alteração ao deck:

| Camada | O que é | Onde vive | Quando muda |
|---|---|---|---|
| **0 · backend** | a análise, a crítica, as alternativas, as decisões em aberto | este documento | quando o dono decide o eixo e as prioridades |
| **1 · guião** | o que se diz, palavra a palavra, com o tempo por lâmina | `docs/pitch/roteiro-4min.md` | quando a decisão do backend está tomada |
| **2 · lâminas** | o que está escrito e desenhado em cada slide | `docs/pitch/deck.html` | quando o guião fecha |
| **3 · material** | as imagens, os vídeos, as figuras | `docs/pitch/frames/`, `illustrations/`, `figura-s*.html`, `video-story/` | quando a lâmina pede uma peça |

### 1.2 O que este documento não faz

- **Não escreve o guião.** O guião canónico é `docs/pitch/roteiro-4min.md`; aqui só se aponta
  onde ele está, o que lhe falta e o que muda se o eixo mudar.
- **Não redesenha slides.** Propõe peças e diz o que cada uma decide; o desenho é trabalho de
  execução.
- **Não recalcula um número.** Todos os números citados vêm de `docs/solucao/business-case.md` e
  `docs/solucao/slide6-roteiro.md`; aqui eles são **usados**, nunca reelaborados.
- **Não decide o eixo do pitch.** Essa decisão é do dono (§9.1). O que este documento faz é
  tornar o custo de cada escolha visível.
- **Não escreve nada que venha da visita.** O que a visita mostrou está em
  `docs/pitch/narrativa-ciclo-os.md`, já escrito sem identificadores; aqui cita-se essa peça.

### 1.3 Convenções

- **PT-BR**, com os mesmos tokens do deck. Identificadores e nomes de ficheiro em inglês.
- `[observado]` = medido no repositório nesta data, com o ficheiro à vista.
  `[inferência]` = juízo nosso, arguido e contestável. `[LACUNA]` = o que falta e de quem é a falta.
- **Nenhum número entra sem a premissa que o sustenta.** Um número sem premissa é uma opinião.
- **Nenhum material do cliente**, em nenhuma forma: nem imagem, nem número de ordem, nem nome,
  nem código de material, nem o nome do ERP. O que a banca vê no palco é raciocínio.

### 1.4 Como ler este documento

Se só tens cinco minutos: TL;DR, §2.5 (a decisão) e §9 (as decisões em aberto). Se vens
reformular uma lâmina: §4 (a lâmina), §5 (o problema visual) e §6 (as peças novas). Se vens
escolher o eixo: §2 (as três peças), §2.4 e §2.5.

---

## 2. O estado real: três pitches em coexistência

Este é o achado que condiciona tudo o resto. Não há um pitch a reformular: há **quatro** —
três do PAUTA e uma do **Sinal** (o módulo de PCP) — escritos em dias diferentes, para bancas
possivelmente diferentes, e **o que está publicado como deck não é o mais recente**. [observado]

### 2.1 As três peças

| Peça | Data | Eixo do problema | Slides escritos | Figuras | O que é |
|---|---|---|---|---|---|
| `docs/pitch/deck.html` | em palco desde o PR #66; último toque no PR #136 | **A — o método** (a montagem) | 7, todos escritos e desenhados | 5 ilustrações sintéticas + 4 quadros do insert | **o artefacto que a banca vê** |
| `docs/pitch/roteiro-4min.md` | 02/12/2026, base `main` em `ba37c54` | **B — os sete portões** (a administração) | 1 a 3 por extenso (320 palavras contadas); 4 a 7 em âncora | S1, S2 e S6 desenhadas; S3, S4 e S5 a reaproveitar | **o texto que se vai dizer** |
| `docs/pitch/narrativa-ciclo-os.md` | 01/12/2026, pós-visita | **B — os sete portões** | todos, em prosa, mais a demo e o Q&A | — | **a decisão de conteúdo** |
| `docs/solucao/resumo-sinal.md` | 02/12/2026; publicado no repo público em 03/12/2026 (#137, #140) | **Sinal — o módulo de PCP** | todos, em prosa: dor, três áreas, cultura, mercado e caso financeiro | — | **a segunda proposta de valor** |
| `docs/solucao/sinal-pitch.pdf` | idem | **Sinal** | **18 páginas** a 960×540 | ecrãs do celular, rota do kit no galpão, posto de kits, curva ABC | **a apresentação de pitch do Sinal** |

O `docs/pitch/README.md` está em sintonia com o **deck** (descreve os pares antes/depois das
lâminas 3 e 4), não com o roteiro. [observado]

### 2.2 A divergência, lâmina a lâmina

| # | `deck.html` — eixo A | `roteiro-4min.md` — eixo B | Converge? |
|---|---|---|---|
| 1 | **«Cada quadro é montado uma vez»** · capa gráfica em CSS · etiquetas `PAUTA · NR-17 · Método escrito · Zero CAPEX` | **«Sete portões, uma pessoa»** · figura S1 (pavilhão gerado, silhueta, espinha apagada) | não |
| 2 | **«Uma causa, três custos»** — prazo / estoque / risco · ilustração `il-a-causa-raiz.jpg` | **«Não é um caso isolado»** — 60,6 % · 30,5 % · 76 % · plot chart S2 | não |
| 3 | **«Quatro registos, quatro lugares, nenhum ligado»** · `nano-B1` vs `nano-E2` · KPI `0 → 9` e `1 por pedido → 1 por modelo` | **«O registo que só existe impresso»** — cinco males administrativos · S3 (quatro rastos) | não |
| 4 | **«Escrever o método uma vez»** · `nano-B3` com a banda do KPI · `34,5 h → 23,2 h` e `−11,3 h-homem` | **«Cada portão escreve uma linha»** · S4 (os sete portões a acender) | não |
| 5 | **«O alerta aparece no passo, não no relatório»** — NR-17, NIOSH, desvio da ficha · ilustração `il-d-prototipo.jpg` | **«Marcar a saída da pintura abre o portão seguinte»** · S5, captura do cockpit | não |
| 6 | **«O custo é o número de métodos distintos»** · fórmula `∝` + 4 números | o mesmo título · S6 (ponte do tempo e ponte do dinheiro) | **sim, no título** |
| 7 | **«Pedimos três coisas»** — skids, 30 min, acompanhamento · métrica única | **«Um skid real, duas semanas»** · condição de saída escrita | não |

Três consequências que daí saem, e que valem por si:

1. **O slide 3 do deck pede skids; o slide 5 do roteiro mostra a administração.** O deck
   termina a pedir acesso ao chão de fábrica; o roteiro começa por pedir a rotina do gestor.
   Um pitch que **pede uma coisa e mostra outra** perde-se na primeira pergunta da banca.
2. **Três figuras desenhadas de propósito não entram no palco.** `figura-s1.html`,
   `figura-s2.html` e `figura-s6.html` existem, estão prontas, cumprem as cinco regras do
   roteiro e **nenhuma é referenciada pelo deck**. O deck usa `illustrations/il-a..il-e.jpg` e
   quatro quadros de `frames/`. [observado]
3. **O deck e o roteiro não medem o mesmo tempo.** O roteiro é orçado para 4:00 a 145
   palavras/min (≈ 580 palavras); o deck tem o texto integral das sete lâminas, mais os
   subtítulos, mais as etiquetas, mais as legendas de figura — e está escrito para 5:00.
   Orçar o deck é trabalho de medição, não de estimativa. [inferência]

### 2.3 O inventário do material: o que existe e que eixo serve

| Família | Quantidade | O que é | Eixo | Em palco? |
|---|---|---|---|---|
| `illustrations/il-a..il-e.jpg` | 5 | Composições sintéticas, uma por lâmina (causa-raiz, hoje, solução, protótipo, negócio) | A | **sim** — lâminas 3, 4 e 6, como texturas de fundo; a lâmina 2 é um diagrama em CSS |
| `frames/broll-01..10.jpg` | 10 | Os quadros do insert (chão, planilha, peça, lousa, fila, cronómetro, bins, garantia, cadeia, skid) | A | **nenhum** — o insert é o único sítio onde aparecem (N3, §15.2) |
| `frames/nano-A1..E4, S1` | 21 | A série nova de rotinas, mais o pavilhão do slide 1 | A | **3** — `nano-B1` e `nano-E2` (lâmina 3), `nano-B3` (lâmina 4) |
| `figura-s1/s2/s6.html` | 3 | Abertura, plot chart de mercado, ponte do tempo e do dinheiro | B (S2) / ambos | **nenhum** |
| `knowledge-base/ciclo-os-logica.html` | 6 vistas | A espinha dos sete portões, os quatro rastos, a árvore de causas, o modelo de dados, a decisão, a autonomia | B | nenhum |
| `prototypes/ciclo-os/index.html` | 1 | O wireframe navegável do ciclo, em PC e telemóvel | B | nenhum |
| `artifacts/produto-pauta.html` | 1 | O protótipo interactivo do PAUTA: seis abas, poka-yoke, capacidade, expedição | A/B | nenhum |
| `anatomia/*.html` + `shots/` | 6 figuras, 24 imagens | A anatomia 3D de seis peças/serviços | transversal (critério III) | nenhum |
| `video-story/output/` | 6 vídeos + 5 locuções + legendas | O insert de 24 s e as cenas DV | A | o insert é um website, não um slide |
| `composicao-servicos-3d.html`, `landing-3d.html` | 2 | A composição dos seis serviços e a página de entrada | transversal (critério III) | nenhum |
| `docs/solucao/sinal-pitch.pdf` | 1 (18 páginas) | A apresentação do Sinal: capa, dor, mercado, três áreas, galpão, cultura, protótipo, piloto e retorno | **Sinal** | nenhum |
| `apps/pcp/` | 1 app React | O módulo de PCP a correr, com o kit, a fila e a decisão de prazo | **Sinal** | nenhum |
| `docs/pesquisa/simulacao-fabrica-gestao.md` | 1 dossiê (191 fontes) | Da maqueta 3D à simulação de gestão: motor DES próprio, desenho pareado e o que separa um gêmeo digital de uma maqueta | transversal (demonstração) | nenhum |
| `scripts/fatiar-videos.mjs` | 1 | O fatiador corta os vídeos em amostras por grupos, poupando espaço | transversal (insert) | — |

Leitura: **o palco tem zero peças de estrutura e zero ecrãs do produto.** Tudo o que sustenta
uma afirmação de *como funciona* está desenhado e não é mostrado. [observado + inferência]

### 2.4 As duas âncoras, com a data e com o porquê

**Âncora A — «Cada quadro é montado uma vez»** (pré-visita, até 01/12/2026).

- **Afirma:** o que nunca se repete não se gerencia. Daí vêm três custos — prazo que não existe,
  estoque que não gira, risco recriado a cada pedido.
- **Força:** é uma frase de operação, com a mesma gramática do sector industrial. Entende-se em
  três segundos. E o slide 6 fecha nela: o custo é o número de métodos distintos.
- **Risco:** fala do **setor**, não do desafio real que a banca vai ler no brief. O critério I
  (aderência, 20 % da nota) é avaliado face a uma empresa e a uma pessoa; a âncora A não tem
  pessoa nenhuma.
- **Activo que a sustenta:** as 5 ilustrações, os 4 quadros do insert, o par antes/depois, a
  fórmula do slide 6, os KPIs `0 → 9` e `1 por pedido → 1 por modelo`, e o pedido final.

**Âncora B — «Sete portões, uma pessoa»** (pós-visita, 01/12/2026 em diante).

- **Afirma:** a administração de uma ordem de serviço inteira cabe hoje a uma pessoa, espalhada
  por quatro rastos. A pergunta que decide a semana — «saiu da pintura?» — só responde quem vai
  lá ver.
- **Força:** tem uma pessoa com nome, rosto e um turno de oito horas. É a leitura que a visita
  sustenta, e é a que o guião de 4 minutos assume.
- **Risco:** **o número que fecha este eixo ainda não existe.** O ganho de montagem tem número
  (11,3 h-homem, R$ 3.591/mês); o ganho de administração não tem nenhum — e o critério V
  (atratividade, 20 %) é precisamente «investiria nesta ideia?». A narrativa resolve isto
  dizendo-o em voz alta, mas é uma aposta de oratória.
- **Activo que a sustenta:** os 6 diagramas do ciclo, o wireframe navegável, as figuras S1, S2
  e S6, o Q&A armado e o guião da demo.

**Âncora C — «Seis serviços, um mesmo registo»** (transversal; existe na biblioteca, não está
no guião).

- **Afirma:** o PAUTA é a mesma coisa aplicada a seis áreas — motobomba, painel, incêndio,
  hydro-MPC, v8 e ETA. O que se escreve uma vez serve todas.
- **Força:** é o único caminho para o **critério III** (escalabilidade e sustentabilidade), que
  hoje **não tem lâmina**. E a biblioteca 3D está pronta.
- **Risco:** dilui a abertura. Uma escuderia de quatro pessoas que apresenta seis áreas no
  slide 1 perde a força da pergunta.
- **Activo que a sustenta:** `anatomia/*.html` (6 figuras × 4 níveis de corte = 24 imagens),
  `composicao-servicos-3d.html`, `landing-3d.html`, `docs/solucao/mercado-e-crescimento.md`,
  `docs/solucao/viabilidade-economica.md`, `docs/solucao/leitura-financeira.html`.

**Âncora D — «Uma falta muda o plano»** (o Sinal, o módulo de PCP; 02/12/2026).

- **Afirma:** a dor é estimar e manter um prazo de entrega quando a informação sobre
  insumos, roteiro e disponibilidade chega em momentos diferentes ao almoxarifado, à
  montagem e ao planejamento. O produto liga a falta de material à decisão de prazo.
- **Força:** tem um gancho curto e físico, um protótipo **a correr** (`apps/pcp/`), um
  mercado com duas fontes primárias (CNI, 3.º trimestre de 2026: 26,2 % de falta ou alto
  custo de matéria-prima e 23,7 % de falta ou alto custo de mão de obra qualificada; IBGE,
  PIA-Empresa 2022: 2.227 unidades industriais em dois grupos adjacentes, uma referência
  de escala setorial), uma intervenção física no
  galpão (posto de kits e conferência na entrada) e um plano de implantação em quatro
  passos (mapear, testar, medir, validar).
- **Risco:** o caso financeiro é **muito mais fraco** que o do PAUTA: R$ 5.400 de
  investimento e payback de 10 a 19,3 meses, com um cenário de ROI de −37,8 %. Uma
  banca que pergunte «investiria?» lê isso como «não». E o Sinal é *um módulo*, não a
  solução: o critério I pergunta pela aderência ao desafio real, e o desafio real é a
  administração da ordem de serviço inteira.
- **Activo que a sustenta:** `docs/solucao/resumo-sinal.md`, `docs/solucao/sinal-pitch.pdf`
  (18 páginas), `apps/pcp/`, `docs/solucao/requisitos-pcp.md` (RN-01 a RN-06) e o dossiê
  `docs/pesquisa/simulacao-fabrica-gestao.md`.
### 2.5 A decisão, e o que ela custa
### 2.5 A decisão, e o que ela custa

A tabela que o dono tem de responder. Cada linha é um custo **concreto**, não uma preferência.

| | **Âncora A — o método** | **Âncora B — os sete portões** |
|---|---|---|
| Gancho | «Cada quadro é montado uma vez» | «Sete portões, uma pessoa» |
| Problema | 3 custos de montagem (prazo, estoque, risco) | 3 custos de gestão (tempo do gestor, a data, o risco) |
| Prova | tempo-padrão por skid, registado por etapa | a data que nasce no portão, com causa e responsável |
| Número herói | `11,3 h-homem` por skid · `R$ 3.591`/mês | `minutos de administração por OS` — **ainda não existe** |
| Material aproveitado | 5 ilustrações + 4 quadros + par antes/depois + fórmula do slide 6 | 6 diagramas + wireframe + S1/S2/S6 + demo + Q&A |
| Material deitado fora | os 6 diagramas, o wireframe, S1/S2/S6 | as 5 ilustrações, os 4 quadros, o par antes/depois, a fórmula |
| Insert de vídeo | o de 24 s, já montado, sobre o chão de fábrica | o de 24 s não serve: é do eixo A — ou faz-se outro |
| Critério I (aderência) | risco: abstrato, é um sector | forte: é uma pessoa |
| Critério V (atratividade) | forte: o número existe | risco: o número que fecha falta |
| Pedido final | skids e 30 min de montagem | as quatro rotinas cronometradas e um dia com a administração |
| Risco de palco | «isto é um ERP do chão» | «isto é um dashboard de OS» |

**A assimetria que decide quase tudo:** o eixo B obriga a **refazer o insert de vídeo** (o de 24 s
é inteiramente do eixo A) e a **escrever do zero o slide 6**; o eixo A obriga a **deitar fora**
os seis diagramas, o wireframe e três figuras já desenhadas. Ou seja: **o eixo A é mais barato de
executar e mais fraco no critério I; o eixo B é mais caro de executar e mais forte no critério
I.** [inferência]

Há uma terceira via, que este documento não decide mas deixa registada: **eixo A na abertura e
nos slides de método, eixo B nos slides de administração e de negócio** — um pitch que conta a
cadeia inteira, do chão de fábrica ao portão administrativo. Custa um slide a mais, ou obriga a
escolher. [inferência]

### 2.6 O que entrou depois desta análise foi escrita

Este documento foi escrito contra o `main` em `dd2fa47`. Três commits posteriores mudam o
diagnóstico — e nenhum deles mexeu no deck. [observado]

| Commit | O que trouxe | O que muda aqui |
|---|---|---|
| #137 e #140 — *traz o Sinal* e *o Sinal passa ao repo público na íntegra, byte a byte* | `docs/solucao/resumo-sinal.md` e `docs/solucao/sinal-pitch.pdf` | **um segundo produto com o seu próprio pitch**: 18 páginas com gancho, mercado, protótipo e caso financeiro (§2.4, âncora D; §2.7) |
| #142 — *o fatiador corta os vídeos em amostras, por grupos* | `scripts/fatiar-videos.mjs` e os seus testes | **o insert passa a ser barato de cortar**: as três opções do §9.3 saem de «recortar um vídeo» para «amostrar por grupos» |
| #143 — *o dossiê leva o gêmeo 3D da demonstração ao nível de gestão de fábrica* | `docs/pesquisa/simulacao-fabrica-gestao.md` (191 fontes) | **um terceiro caminho para provar o antes/depois**: o contraste pareado 2×2 com números aleatórios comuns (P3, §6.4) |

**A passagem foi verificada.** O portão da passagem — que hoje se chama
`scripts/classificar-passagem.mjs` e vive no repo privado — foi corrido sobre esta árvore:
**PASSAGEM: OK**. O `resumo-sinal.md` é **idêntico** nos dois repositórios e o PDF é uma
variante declarada («render público: a planta de referência e a foto da visita não entram»).
[observado]

**O que este documento não cita:** o corpus `docs/simulacao/` do repo privado é de **uso
restrito** (5.1.f) e não aparece aqui nem é referenciado. O que se usa é o dossiê
**público**, que é o método; a aplicação ao nosso caso é do outro lado do portão. [observado]

### 2.7 Dois produtos, dois números de investimento

| | **PAUTA** (deck de 7 lâminas) | **Sinal** (apresentação de 18 páginas) |
|---|---|---|
| Promessa | escrever o método uma vez; o registo nasce com ele | a falta de material decide a data; o sinal liga as três áreas |
| Gancho | «Cada quadro é montado uma vez» | «Uma falta muda o plano.» |
| Protótipo | `prototypes/ciclo-os/`, `docs/artifacts/produto-pauta.html` | `apps/pcp/` (React, a correr) |
| Investimento | R$ 2.700–4.600 (pacote) | **R$ 5.400** (posto R$ 2.900 + configuração R$ 2.080 + R$ 420) |
| Custo-hora | R$ 45/h (banda SINAPI/CAIXA 2026-BA: R$ 30,40–53,93) | R$ 65/h |
| Ganho | 11,3 h-homem por skid · R$ 508,50 por skid · R$ 3.591/mês | 8 a 12 h/mês monetizadas · saldo de R$ 280 a R$ 540/mês |
| Payback | **0,8–1,3 mês** | **10 a 19,3 meses** |
| ROI em 12 meses | não declarado | **+20 % a −37,8 %** |
| Operação | R$ 0 (offline, sem licença) | R$ 240/mês |

**A colisão.** Um payback de 0,8–1,3 mês e outro de 10 a 19,3 meses são a mesma proposta em
dois universos: com o mesmo dinheiro investido, um diz que se recupera num mês e o outro
que só se recupera em mais de um ano. A diferença vem do que se vende (tempo de montagem
contra tempo de gestor), do custo-hora (R$ 45 contra R$ 65) e do que se conta (horas
libertadas de produção contra horas monetizadas de gestão). São **três premissas
diferentes com o mesmo nome de produto**. [observado + inferência]

**O que obriga a decidir (§9.9, do dono):**

1. **Mostrar um só produto no demoday — e qual.**
2. **Se mostrarem os dois, tem de ser explícito qual é o piloto e qual é a plataforma.** Um
   número de retorno não sobrevive a dois números de retorno sem uma frase que os separe.
3. **Se a resposta for «os dois»**, a reconciliação escreve-se antes do palco: as premissas de
   cada um lado da mesma tabela, com o que muda entre elas nomeado.

**O que não pode acontecer:** apresentar o deck do PAUTA e o PDF do Sinal no mesmo dia sem
reconciliação. Uma banca que anote «payback de um mês» e «payback de dez meses» no mesmo
caderno volta a ouvir «os números não fecham» — que é exactamente o que o business case do
PAUTA passa a vida a evitar. [inferência]

---
## 3. O fio do pitch: uma lâmina, uma crença

### 3.1 A regra que decide se uma figura entra

O roteiro já traz a regra, e é a melhor que há: **que crença muda quem vê?** Se a resposta for
«nenhuma», a figura sai e a lâmina fica só com texto. Uma ilustração que não muda crença é
decoração — e decoração é o que faz um pitch parecer genérico. [observado]

Esta regra é o critério de aceitação de **toda** a parte 6 deste documento.

### 3.2 O mapa: lâmina → critério → tese → número → peça

| # | Critério no selo | A tese (o que fica na cabeça da banca) | O número herói | A peça visual | Crença que muda |
|---|---|---|---|---|---|
| 1 | — (abertura) | *Eixo A:* o que nunca se repete não se gerencia. *Eixo B:* a administração de cada OS cabe a uma pessoa | — | hoje: capa gráfica; proposta: S1 | «isto é um sector» → «isto é uma pessoa» |
| 2 | I · aderência | *A:* uma causa, três custos. *B:* não é um caso isolado | 60,6 % (B) | hoje: ilustração `il-a`; proposta: S2 | «é um problema da TW» → «é um problema geral» |
| 3 | I · aderência | *A:* quatro registos, quatro lugares. *B:* o registo só existe impresso | `0 → 9` (A) | hoje: par `nano-B1`/`nano-E2`; proposta: S3 (quatro rastos) | «perdem-se coisas» → «a informação morre nas passagens» |
| 4 | II · inovação | *A:* escrever o método uma vez. *B:* cada portão escreve uma linha | `34,5 → 23,2 h` (A) | hoje: `nano-B3` com a banda do KPI; proposta: S4 (sete portões) | «um ERP faria isto» → «isto nasce no chão, sem integração» |
| 5 | II · inovação | *A:* o alerta aparece no passo. *B:* marcar a pintura abre o portão seguinte | — | hoje: ilustração `il-d`; proposta: S5, **captura real** | «um relatório depois» → «isto acontece durante o gesto» |
| 6 | V · atratividade | o custo é o número de métodos distintos | `R$ 3.591`/mês | hoje: ilustração `il-e`; proposta: S6 + plot chart novo | «é caro» → «a conta fecha, e eu mostro a conta» |
| 7 | V e III | *A:* pedimos três coisas. *B:* um skid real, duas semanas | — | hoje: capa gráfica; proposta: S7 (skid herói) | «estão a pedir tudo» → «estão a pedir pouco, e a medir» |

### 3.3 O mapa dos critérios: onde está a nota

A banca dá **cinco critérios, 5 pontos cada, 20 % cada** (`docs/edital/avaliacao.md`). O deck
declara «7 slides, um por critério», mas a distribuição real é esta: [observado]

| Critério | Peso | Lâminas que o servem | Leitura |
|---|---|---|---|
| I · Aderência | 20 % | 2 e 3 | **duas** lâminas — a mais coberta |
| II · Inovação | 20 % | 4 e 5 | **duas** lâminas |
| III · Escalabilidade e sustentabilidade | 20 % | só um selo no slide 7 | **nenhuma** lâmina |
| IV · Apresentação | 20 % | — | o próprio pitch; não precisa de lâmina |
| V · Atratividade | 20 % | 6 e 7 | **duas** lâminas |

Duas conclusões:

1. **O critério III vale 20 % e não tem lâmina.** É o único critério com **biblioteca pronta** no
   repo (6 figuras 3D da anatomia dos serviços, a composição 3D, o estudo de mercado, o
   estudo de viabilidade a 60 meses, a leitura financeira). É a lacuna mais barata de fechar
   que existe neste pitch. [observado + inferência]
2. **A proposta de valor só chega no slide 6.** O critério I pede «proposta de valor clara»; os
   slides 2 e 3 passam 1:56 de palco no problema, e a primeira formulação de valor utilizável é
   o subtítulo do slide 4 («escrevemos o método, e o registo de segurança nasce com ele») e a
   fórmula do slide 6. **A banca segura o problema durante dois minutos.** [inferência]
3. **O critério III tem duas respostas possíveis, e a mais forte não é uma lâmina nova.** O Sinal
   é um **módulo** com uma aplicação React a correr, requisitos com as regras RN-01 a RN-06 e
   um estudo de viabilidade: é a escalabilidade provada por construção, e a lâmina que a
   mostraria é uma captura de ecrã e uma frase — não um slide novo. O PAUTA, pelo lado, tem
   de provar a escalabilidade por argumento (os seis serviços, a composição 3D, o estudo de
   mercado e o de viabilidade de sistema). Qual das duas serve ao demoday é o §9.9.
   [observado + inferência]

### 3.4 A regra do gatilho: cada lâmina abre a pergunta da seguinte

O pedido fala em «ganchos para acionar o gatilho seguinte». A mecânica é esta: **a última frase
de uma lâmina tem de ser a pergunta que a lâmina seguinte responde.** O público não espera que o
pitch se lembre deles — a pergunta é o gancho.

| Lâmina | A frase que fecha | A pergunta que abre a seguinte |
|---|---|---|
| 1 | «…e não há data para prometer.» | «Que data, então?» |
| 2 | «Padronizar resolve os três.» | «Padronizar como?» |
| 3 | «…o método nunca é o mesmo.» | «De onde vem o método?» |
| 4 | «…corre sem rede.» | «Isso corre mesmo?» |
| 5 | «…evidência por etapa e por conjunto.» | «Vale o dinheiro?» |
| 6 | «…payback de 0,8 a 1,3 mês.» | «E o que pedem para isto acontecer?» |
| 7 | «…a base para crescer.» | «Aceitam o trabalho?» |

O guião de 4 minutos já faz isto de forma explícita no fecho do slide 3 — «Nenhum destes
cinco males se resolve com mais software. Resolvem-se com registo» — e é a melhor frase de
fecho do guião actual. [observado]

**E a pergunta final, que não tem lâmina seguinte.** A regra termina na lâmina 7: «Aceitam o
trabalho?» é a pergunta que ninguém respondia. A resposta passou a ser a **fala**: o fecho de 43 s
do guião pré-banca (§3, lâmina 7) — o valor numa frase, o preço, a condição de saída e a pergunta
repetida ao público, respondida pelo silêncio. É o fecho como conclusão
(`docs/pitch/fecho-conclusao.md`). [observado]

---

## 4. Lâmina a lâmina

Cada lâmina é decomposta em seis blocos:

1. **A tese** — o que fica na cabeça da banca.
2. **O que está escrito no slide** — literalmente, incluindo o que o projector vai apagar.
3. **O que a banca vê** — a peça visual, e de onde vem.
4. **O que se diz** — o bloco de fala, com o orçamento de palavras e a marcação de porque existe
   cada palavra.
5. **O que esta lâmina faz mal** — a crítica, com a referência à secção que a detalha.
6. **A pergunta provável** — e se a lâmina a responde.

O texto de fala dos slides 1 a 3 no **eixo B** já está escrito e medido em
`docs/pitch/roteiro-4min.md` §4.1–§4.3 (320 palavras contadas). O texto do **eixo A** — que é o
que o deck em palco mostra — **não estava escrito em lado nenhum**: foi escrito para este
documento e está marcado como `[rascunho]`. O orçamento por lâmina vem da tabela §3.1 do
roteiro: 145 palavras/min, 4:00 de palco. [observado]

### 4.1 Lâmina 1 — Abertura

**Tese.** *Eixo A:* o que nunca se repete não se gerencia. *Eixo B:* a administração de cada
ordem de serviço cabe hoje a uma pessoa só.

**O que está escrito no slide**

| Elemento | Conteúdo literal |
|---|---|
| Kicker | «DESAFIO DE INOVAÇÃO INDUSTRIAL» |
| Selo | «EQUIPA CADEIA» |
| Título (88 px) | «Cada quadro é montado **uma vez**.» |
| Subtítulo (30 px) | «E o que nunca se repete não se gerencia: fica parado no estoque, derruba a eficiência da montagem, recria o risco a cada pedido — e não há data para prometer.» |
| Etiquetas | `PAUTA` (marcada) · `NR-17` · `MÉTODO ESCRITO` · `ZERO CAPEX` |
| Rodapé | «Escuderia CADEIA · 03/12/2026» · «01 / 07» |

**O que a banca vê.** Nada. A capa é uma **composição gráfica** em CSS: dois gradientes radiais
(laranja e aço), uma grelha técnica de 48 px a 3 % e um arco de 780 px no canto superior direito.
Nem uma imagem, nem um diagrama, nem um número. No repositório existem duas peças prontas para
este slide que **não entram**: a figura `figura-s1.html` (pavilhão gerado por IA, dessaturado,
espinha dos sete portões apagada, silhueta de uma pessoa) e o frame `frames/nano-S1-pavilhao.jpg`.
[observado]

**O que se diz** — `[rascunho]`, eixo A, 24 s, ~52 palavras (orçamento do roteiro §3.1: ~58):

> Na TW Automação, cada quadro é montado uma vez. E o que nunca se repete não se gerencia: fica
> parado no estoque, derruba a eficiência da montagem, recria o risco a cada pedido — e não há
> data para prometer. Chamamos-lhe PAUTA: escrever o método uma vez, e o registo nasce com ele.

**Porque existe cada palavra**

| Fragmento | Porque existe | O que o slide sustenta |
|---|---|---|
| «Na TW Automação» | nomeia o cliente e recusa a abstracção; o critério I é aderência a *esta* empresa | o selo «Equipa CADEIA» |
| «cada quadro é montado uma vez» | é o facto industrial irredutível: o skid não se repete, logo não há método, logo não há registo | nada — é a premissa que fica na cabeça |
| «E o que nunca se repete não se gerencia» | é a ponte entre o facto e o custo; é a tese da lâmina | o título, com a ênfase em laranja |
| «fica parado no estoque» | o primeiro custo, concreto | — |
| «derruba a eficiência da montagem» | o segundo custo, concreto | — |
| «recria o risco a cada pedido» | o terceiro custo, e o que toca o critério de segurança | — |
| «e não há data para prometer» | fecha a tensão e abre a pergunta da lâmina 2 | — |
| «Chamamos-lhe PAUTA» | dá o nome no fim, não no início: o nome só cola depois de o problema estar claro | a etiqueta `PAUTA` |
| «escrever o método uma vez, e o registo nasce com ele» | a proposta de valor em doze palavras, na mesma frase | a etiqueta `MÉTODO ESCRITO` |

**O que esta lâmina faz mal**

- **O subtítulo rouba a lâmina 2.** Ele enumera estoque, eficiência e risco — **que são exactamente
  os três custos da lâmina 2**. A banca chega ao slide 2 com o trabalho feito. O subtítulo de
  abertura devia *pôr a tensão*, não *dar a lista*. (§5.8)
- **O slide 1 e o slide 6 falam de coisas diferentes.** O slide 1 promete «cada quadro é montado uma
  vez»; o slide 6 fala do «número de métodos distintos». São o mesmo tema com duas palavras
  diferentes, e a repetição parece incoerência em vez de progressão. (§5.3)
- **A etiqueta `NR-17` está no lugar errado.** As outras três (`PAUTA`, `MÉTODO ESCRITO`,
  `ZERO CAPEX`) dizem o que **fazemos**; a `NR-17` diz o que nos **limita**. O roteiro usa
  `REGISTO POR ETAPA` no lugar dela — que é uma escolha de eixo. (§5.3)
- **Quatro segundos de ecrã morto.** A primeira lâmina é a única em que o público ainda não tem
  trabalho — e é a única sem imagem. (§5.2)

**A pergunta provável.** *«Quantos quadros por mês?»* — a lâmina não responde, e o número não
existe em lado nenhum do pitch. É a pergunta que o slide 7 devia responder. [LACUNA]

### 4.2 Lâmina 2 — O problema

**Tese.** *Eixo A:* uma causa, três custos. *Eixo B:* não é um caso isolado.

**O que está escrito no slide**

| Elemento | Conteúdo literal |
|---|---|
| Kicker / selo | «PROBLEMA» / «CRITÉRIO I · ADERÊNCIA» |
| Título (62 px) | «Uma causa, **três custos**» |
| Subtítulo (25 px) | «O método de montagem não é escrito. Daí vêm o prazo que não existe, o item que não gira e o risco que se recria a cada pedido.» |
| Lista | `01` **Prazo que não existe** · `02` **Estoque que não gira** · `03` **Risco recriado a cada pedido** |
| Figura | `illustrations/il-a-causa-raiz.jpg`, legenda «UM QUADRO NÃO PADRONIZADO, TRÊS CONSEQUÊNCIAS» |
| Rodapé | «Padronizar resolve os três» · «02 / 07» |

**O que a banca vê.** Uma **composição sintética** que representa um quadro central de onde partem
três linhas. É uma imagem que *ilustra* a estrutura — não a comunica: não tem rótulos, não tem
números, não tem fonte. A legenda, em maiúsculas mono de 18 px, é a única frase que explica
alguma coisa. [observado]

**O que se diz** — `[rascunho]`, eixo A, 56 s, ~77 palavras usados de um orçamento de ~135:

> O método de montagem não é escrito. Daí vêm três custos. O primeiro: prazo que não existe — sem
> tempo padrão e sem fila com data, a data prometida é chute. O segundo: estoque que não gira —
> cada quadro é um item único, não endereçável, e a compra é de emergência. O terceiro: risco
> recriado a cada pedido — sem método repetível, a exposição ergonómica é criada de novo, e nunca
> é medida nem fechada. Padronizar resolve os três.

**A palavra que sobra.** Restam ~58 palavras do orçamento. **São as palavras que o slide 2 do
roteiro gasta com o contexto de mercado** (60,6 % · 30,5 % · 76 %, com a fonte impressa). Duas
opções: gastar essas 58 palavras em contexto de mercado, ou passá-las ao slide 3 (que também
está com folga). A escolha tem custo: o roteiro já regista, no §6, que um slide de contexto é
«lido como propaganda de tecnologia» se a frase de fecho não fechar o slide.

**Porque existe cada palavra**

| Fragmento | Porque existe | O que o slide sustenta |
|---|---|---|
| «O método de montagem não é escrito» | a causa única — o resto da lâmina é consequência, não tema | o título «Uma causa» e a figura de causa-raiz |
| «prazo que não existe» | o custo é a **ausência** de um dado, não a lentidão: é mais duro e mais verdadeiro | — |
| «sem tempo padrão e sem fila com data» | dá as duas causas mecânicas; sem elas, «não existe» é retórica | — |
| «a data prometida é chute» | a frase mais forte do slide: passa a conversa e não chega a ninguém | — |
| «cada quadro é um item único» | explica **porquê** não há método: a peça não se repete, logo o método não se repete | a figura da causa-raiz |
| «não endereçável, não circula, não pode ser comprado em série» | três consequências de sistema, não de opinião | — |
| «compra de emergência» | o custo traduzido em dinheiro | — |
| «a exposição ergonómica é criada de novo» | liga o slide 2 ao domínio de segurança, que é o domínio do cliente | — |
| «e nunca é medida nem fechada» | a última frase é o gancho para o slide 4: é isto que o registo faz | — |
| «Padronizar resolve os três» | o fecho que é também o rodapé: o gancho para a lâmina 3 | o rodapé da esquerda |

**O que esta lâmina faz mal**

- **A figura é uma ilustração de uma ideia, e a ideia é o slide.** O texto diz «três
  consequências» e a imagem diz «três linhas a sair de um quadrado». Ninguém ganha nada com a
  imagem, e ela ocupa 1180 × 1080 — **mais de metade do slide**. (§5.5)
- **O slide é o mais denso em texto e o mais pobre em dado.** Sete linhas de texto corridas e
  zero números; e a banca lê o slide enquanto ouve. (§5.1)
- **As premissas do problema não estão marcadas.** Parte do diagnóstico já está publicado: a
  leitura pública da operação (`docs/knowledge-base/relatorio-ciclo-os.html`) documenta que «os
  prazos de hoje são só entrada e saída» (achado D11) e que «o ERP mantém as tabelas; o papel
  é a fonte» (D12). O slide 2 apresenta as três consequências como facto e não diz de onde
  vêm: devia marcar a origem — «leitura da operação» — como o roteiro faz no slide 3. O que
  **não** está em documento público nenhum é o tempo-padrão por skid (vem do modelo do
  business case) nem a medição dos 3 skids. [LACUNA]

**A pergunta provável.** *«Isso é um problema da TW ou de todas as empresas do sector?»* — o
slide não responde, e o slide 2 do roteiro responde com dados de mercado. É o maior espaço vazio
do deck actual.

### 4.3 Lâmina 3 — Como é hoje

> **Atualizado em 03/12/2026.** Esta secção descreve o ecrã **na base `09a2163`**. O que está no
> palco desde 03/12/2026: kicker «O HOJE», o par `nano-B1`/`nano-E2` com as legendas **fora**
> das imagens, e sem o KPI `0 → 9` — que passou para a lâmina 4. Ver §15 e §17.

**Tese.** *Eixo A:* quatro registos, quatro lugares, nenhum ligado. *Eixo B:* o registo só
existe depois de impresso.

**O que está escrito no slide**

| Elemento | Conteúdo literal |
|---|---|
| Kicker / selo | «COMO É HOJE» / «CRITÉRIO I · ADERÊNCIA» |
| Título (62 px) | «Quatro registos, **quatro lugares**, nenhum ligado» |
| Subtítulo (25 px) | «O registo por etapa não existe: o que se mede na bancada não chega à ordem de produção, nem à lista de verificação, nem ao PGR.» |
| Lista | `→` **Cada pergunta obriga a reconstruir memória** · `→` **Cada mudança de procedimento é um custo novo** |
| Aviso | «**É por isso que se paga caro em conformidade:** o método nunca é o mesmo.» |
| Figura (par) | `BN-03` «Hoje» — a peça que falta · `BN-07` «Depois» — cada material com local e com lista |
| KPI | `0 → 9` etapas com registo por skid · `1 por pedidos → 1 por modelo` métodos distintos |
| Premissa | «Número de modelo, com premissa declarada: medimos em 3 skids na primeira semana.» |
| Nota de figura | «QUADROS DO INSERT · IMAGEM GERADA, SEM FILMAGEM DA FÁBRICA» (12 px) |
| Rodapé | «Papel · caderno · planilha isolada» · «03 / 07» |

**O que a banca vê.** Um **par antes/depois** de quadros do insert, com o KPI no meio. É a
ideia mais forte do deck: o mesmo slide mostra o antes, o depois e o número que os separa. O
problema é que o par **não ilustra o título**: BN-03 é uma peça a faltar num caixote (problema
de Supply Chain) e BN-07 são bins etiquetados (problema de armazém); o título fala de quatro
registos em quatro lugares desligados. [observado]

**O que se diz** — `[rascunho]`, eixo A, 52 s, ~85 palavras de um orçamento de ~126:

> Quatro registos, quatro lugares, nenhum ligado. O registo por etapa não existe: o que se mede na
> bancada não chega à ordem de produção, nem à lista de verificação, nem ao PGR. Para provar o que
> foi medido, quando e por quem, a administração reconstitui tudo à mão. E cada mudança de
> procedimento é um custo novo: obriga a rever a avaliação de riscos e a novo treinamento
> eventual. É por isso que se paga caro em conformidade — o método nunca é o mesmo.

**Porque existe cada palavra**

| Fragmento | Porque existe | O que o slide sustenta |
|---|---|---|
| «Quatro registos» | o número promete uma contagem; obriga a enumerar | **nada no slide enumera quatro** (§5.4) |
| «quatro lugares» | o número promete a acusação de dispersão | o rodapé enumera **três**: papel, caderno, planilha isolada |
| «nenhum ligado» | é o que torna o problema estrutural e não desorganização | — |
| «O registo por etapa não existe» | a afirmação central, em linguagem de produto | o KPI `0 → 9` |
| «não chega à ordem de produção, nem à lista de verificação, nem ao PGR» | enumera **três** destinos concretos e mostra que o dado existe mas está órfão | — |
| «reconstruir tudo à mão» | o custo escondido: a administração paga para reconstruir memória | o par BN-03/BN-07 |
| «cada mudança de procedimento é um custo novo» | liga ao slide 6: um método novo é conformidade nova | o aviso «paga caro em conformidade» |
| «rever a avaliação de riscos e a novo treinamento eventual» | o detalhe que prova que se conhece o domínio de SST | — |
| «o método nunca é o mesmo» | a frase que liga ao slide 6 (número de métodos distintos) | o KPI `1 por pedido → 1 por modelo` |

**O que esta lâmina faz mal**

- **O número «quatro» não tem dono.** O título promete quatro lugares; o rodapé nomeia três; o
  subtítulo nomeia três destinos; a figura mostra um par. É o único ponto em que o slide pode ser
  apanhado numa falsidade simples. (§5.4)
- **O KPI `0 → 9` aparece na figura, mas o slide 3 fala de registo administrativo.** As duas
  histórias — nove etapas de montagem com registo, e quatro rastos de papel — estão no mesmo ecrã
  sem que nada as ligue. (§5.4)
- **A premissa está a 14 px.** «Número de modelo, com premissa declarada…» é a frase que
  protege a equipa de uma auditoria na banca, e é a primeira coisa que desaparece no projector.
  (§5.9)

**A pergunta provável.** *«Quais são os quatro lugares?»* — e a resposta não está no slide. É
a pergunta mais fácil de fazer e mais difícil de sobreviver.

### 4.4 Lâmina 4 — A solução

> **Atualizado em 03/12/2026.** Esta secção descreve o ecrã **na base `09a2163`**. O que está no
> palco desde 03/12/2026: kicker «A VIRADA», **uma** figura (`nano-B3`) em vez do par, e a banda
> do KPI a toda a largura, com os três números lado a lado. Ver §15 e §17.

**Tese.** *Eixo A:* escrever o método uma vez. *Eixo B:* cada portão escreve uma linha.

**O que está escrito no slide**

| Elemento | Conteúdo literal |
|---|---|
| Kicker / selo | «SOLUÇÃO» / «CRITÉRIO II · INOVAÇÃO» |
| Título (62 px) | «Escrever o método **uma vez**» |
| Subtítulo (25 px) | «**PAUTA** — Pauta de Produção e Prazos. Não digitalizamos o estoque nem a ergonomia: escrevemos o método, e o registo de segurança nasce com ele.» |
| Lista | `01` **O método escrito, por modelo** · `02` **Registo vivo por etapa** · `03` **Uma tela, quatro saídas** |
| Figura (par) | `BN-04` «Hoje» — o método nunca foi escrito · `BN-06` «Depois» — o tempo-padrão medido |
| KPI | `34,5 h → 23,2 h` tempo-padrão por skid · `−11,3 h-homem` devolvidas por skid montado |
| Premissa | «[estimativa] · número de modelo: medimos em 3 skids na primeira semana.» (14 px) |
| Rodapé | «O registo de SST nasce como subproduto» · «04 / 07» |

**O que a banca vê.** O mesmo par antes/depois, com o KPI do ganho. A figura comunica a **diferença**
melhor do que qualquer texto: 34,5 → 23,2 h é uma mudança que se lê em meio segundo. [observado]

**O que se diz** — `[rascunho]`, eixo A, 33 s, ~78 palavras de um orçamento de ~80:

> PAUTA — Pauta de Produção e Prazos. Não digitalizamos o estoque nem a ergonomia: escrevemos o
> método, e o registo de segurança nasce com ele. Três peças: uma ficha por modelo, com revisão,
> que nasce do chão de fábrica com quem opera; o registo vivo por etapa, onde o executante marca o
> passo e os parâmetros que importam; e uma tela com quatro saídas — PGR, ergonomia, qualidade e
> horas. Zero CAPEX, zero integração proprietária, corre sem rede.

**Porque existe cada palavra**

| Fragmento | Porque existe | O que o slide sustenta |
|---|---|---|
| «PAUTA — Pauta de Produção e Prazos» | expande o acrónimo **uma vez**: um nome que se pode dizer em voz alta | o subtítulo em destaque |
| «Não digitalizamos o estoque nem a ergonomia» | **recusa o escopo grande** antes que a banca o suponha; é a linha que impede a comparação com um ERP ou um WMS | — |
| «escrevemos o método» | o mecanismo, em três palavras | o título |
| «e o registo de segurança nasce com ele» | a proposta de valor em nove palavras: **um produto, dois benefícios** — e o que decide o critério I | o rodapé |
| «uma ficha por modelo, com revisão» | o objecto, e a palavra «revisão» (que é o que a norma exige e o que ninguém faz) | o KPI `1 por pedido → 1 por modelo` |
| «nasce do chão de fábrica, com quem opera» | prova de que o método não foi inventado num escritório | — |
| «o executante marca o passo e os parâmetros que importam» | define o registo como **acção**, não como formulário | — |
| «uma tela, quatro saídas» | o argumento de economia: um registo, quatro consumidores | o KPI `−11,3 h-homem` |
| «Zero CAPEX, zero integração proprietária, corre sem rede» | as três objecções do critério III respondidas em nove palavras | — |

**O que esta lâmina faz mal**

- **Repete o subtítulo da lâmina 1.** «Escrever o método uma vez» no slide 4 e «cada quadro é
  montado uma vez» no slide 1 são a mesma frase com sujeito trocado. Uma repetição boa
  transforma o problema em solução; uma repetição má é redundância. Aqui falta o passo do meio:
  **o que muda entre o slide 1 e o slide 4**. (§5.8)
- **«Uma tela, quatro saídas» está errado no slide.** O aviso do slide 5 lista **cinco** destinos
  (ordem de produção, PGR, ergonomia, qualidade, horas). O slide diz quatro. [observado]
- **A figura repete a figura.** As lâminas 3 e 4 têm a mesma estrutura visual — par antes/depois +
  KPI no meio. Duas lâminas consecutivas com a mesma gramática visual: a segunda já não se lê
  como novidade. (§5.6)

**A pergunta provável.** *«E se o método estiver errado?»* — a lâmina responde a meio: «com
revisão». Falta dizer **quem** revisa e **quando**.

### 4.5 Lâmina 5 — O protótipo

**Tese.** *Eixo A:* o alerta aparece no passo, não no relatório. *Eixo B:* marcar a saída da
pintura abre o portão seguinte.

**O que está escrito no slide**

| Elemento | Conteúdo literal |
|---|---|
| Kicker / selo | «PROTÓTIPO» / «CRITÉRIO II · INOVAÇÃO» |
| Título (62 px) | «O alerta aparece **no passo**, não no relatório» |
| Subtítulo (25 px) | «Uma tela, uma coluna de etapas. Três avisos, no momento em que o gesto acontece.» |
| Lista | `⚠` **Alcance horizontal acima de 60 cm** (limite da NR-17 para levantamento não eventual) · `⚖` **Índice de carga acima de 1,0** (LI = peso real ÷ recomendado, com a constante de carga de 23 kg do NIOSH) · `↺` **Desvio da ficha de montagem** (o que saiu do padrão do módulo, com evidência de quem e quando) |
| Aviso | «No mesmo registo: **ordem de produção · PGR · ergonomia · qualidade · horas** — com evidência por etapa e por conjunto.» |
| Figura | `illustrations/il-d-prototipo.jpg`, legenda «PROTÓTIPO A CORRER, OFFLINE» |
| Rodapé | «PAUTA · TELEMÓVEL OU COMPUTADOR · SEM REDE» · «05 / 07» |

**O que a banca vê.** Uma **composição sintética** de um ecrã de mão na fábrica. A legenda
promete «protótipo a correr, offline» — e o que está a correr é uma imagem. O texto alternativo
da própria figura descreve **dois** avisos em laranja (alcance e levantamento), e o slide lista
**três**. [observado]

**O que se diz** — `[rascunho]`, eixo A, 20 s, ~58 palavras contra um orçamento de ~48:

> O alerta aparece no passo, não no relatório. Três avisos, no momento em que o gesto acontece:
> alcance acima de 60 cm, o limite da NR-17; índice de carga acima de 1,0, com a constante de
> 23 kg do NIOSH; e desvio da ficha, com evidência de quem e quando. No mesmo registo: ordem de
> produção, PGR, ergonomia, qualidade e horas.

**A palavra que sobra.** São 10 palavras acima do orçamento. Se o ensaio estourar, a frase que
corta é a última — mas é a que fecha a promessa das «cinco saídas». Alternativa: cortar
«no momento em que o gesto acontece», que repete o que o título já disse. [inferência]

**Porque existe cada palavra**

| Fragmento | Porque existe | O que o slide sustenta |
|---|---|---|
| «no passo» | o tempo da intervenção: o registo nasce **durante**, não depois | o subtítulo «no momento em que o gesto acontece» |
| «não no relatório» | corta a objecção «isto é mais um relatório» — que é a objecção padrão a um produto de registo | — |
| «Uma tela, uma coluna de etapas» | a forma: minimalismo de operador, sem menu | a figura (uma coluna) |
| «Três avisos» | um número pequeno e verificável; e é o número que a figura desmente | — |
| «alcance acima de 60 cm» | o limite **normativo** com o valor à vista; cita a NR-17 | a legenda da linha |
| «índice de carga acima de 1,0» | o critério **calculado**, não uma opinião; a fórmula vem logo abaixo | a legenda da linha |
| «constante de carga de 23 kg do NIOSH» | a fonte primária do número, no slide | a legenda da linha |
| «desvio da ficha, com evidência de quem e quando» | o terceiro aviso é o que prova que o registo é **vivo** | — |
| «No mesmo registo» | a palavra que liga os avisos às cinco saídas | o aviso |
| «evidência por etapa e por conjunto» | o nível de granularidade que o PGR exige | — |

**O que esta lâmina faz mal**

- **A lâmina que se intitula «O protótipo» não mostra o protótipo.** A legenda diz «a correr» e
  não há ecrã. No repositório há `prototypes/ciclo-os/index.html` (wireframe navegável, PC e
  telemóvel) e `docs/artifacts/produto-pauta.html` (protótipo interactivo com seis abas). Nenhum
  entra no palco. **É a crítica que mais pesa no critério II.** (§5.13)
- **A figura e o texto discordam** (dois avisos na imagem, três na lista). Uma banca atenta
  repara; uma banca distraída repara a legenda «três». (§5.3)
- **A promessa central da lâmina não tem prova visual.** «Evidência de quem e quando» é o
  argumento que distingue o PAUTA de uma folha de cálculo, e a ilustração não mostra um registo
  com assinatura, data ou estado. (§5.13)
- **Os pictogramas `⚠` e `⚖` são pontos de código que o browser pode desenhar como emoji a
  cores.** Num deck com uma paleta fechada e tipografia monoespaçada, dois glifos fora do
  sistema tiram a régua visual da lista. [inferência]

**A pergunta provável.** *«Mostra-nos isso a funcionar.»* — hoje a resposta é um desenho.

### 4.6 Lâmina 6 — O negócio

**Tese.** O custo é o número de métodos distintos. **Esta é a única lâmina em que o deck e o
roteiro concordam** — e é a única que decide o critério V.

**O que está escrito no slide**

| Elemento | Conteúdo literal |
|---|---|
| Kicker / selo | «NEGÓCIO» / «CRITÉRIO V · ATRATIVIDADE» |
| Título (62 px) | «O custo é o número de **métodos distintos**» |
| Fórmula (30 px) | `custo de conformidade ∝ nº de métodos distintos` + «Não é o número de pedidos, nem o número de pessoas. Padronizar reduz esse número — e é o que se paga ao SESMT, à consultoria e ao tempo interno de segurança.» |
| Rótulo | «MODELO COM PREMISSAS DECLARADAS · MEDIÇÃO REAL EM 3 SKIDS (8–16 H-HOMEM)» |
| Números (32 px) | `11,3 h` devolvidas por skid (de 34,5 para 23,2 h-homem) · `R$ 508,50` por skid a R$ 45/h (banda SINAPI/CAIXA 2026-BA: R$ 30,40–53,93) · `R$ 3.591` por mês (caso central: 6 skids) · payback 0,8–1,3 mês · `R$ 0` de software (pacote até R$ 4.600, offline) |
| Medir | «A medir antes e depois: itens de estoque sem giro · retrabalho por skid · cycle time por skid padrão · etapas acima do limite ergonómico · reavaliações de risco por ano · horas de SST por pedido» |
| Estudo | «Referência externa: um estudo publicado em 2026 mediu −44,75 % de tempo e −83,93 % de erros com instrução digital passo a passo (Appl. Sci. 2026). Nós prometemos −33 %.» |
| Aviso | «**A armadilha, dita em voz alta:** «empresa pequena está dispensada» é falso — a atividade principal é grau de risco 3 **(leitura a confirmar com o acompanhamento)**. O que a microempresa ganha é o passaporte digital que a norma exige.» |
| Figura | `illustrations/il-e-negocio.jpg`, legenda «DO ITEM ÚNICO AO MÓDULO REPETÍVEL» |
| Rodapé | «Modelo com premissas declaradas · números reais após a medição de 3 skids» · «06 / 07» |

**Nota (03/12/2026).** A tabela é o ecrã da base `09a2163`; o ecrã actual está na §14 — número
herói `R$ 3.591`, rótulo «[estimativa] · medimos em 3 skids na primeira semana» e rodapé «Modelo com
premissas declaradas · volume conservador · a medir» (S-11).

**O que a banca vê.** Uma **composição sintética** de peças irregulares a convergir em módulos
idênticos — a metáfora do slide, desenhada. A figura S6, que faz a ponte do tempo e a ponte do
dinheiro com a aritmética à vista, **está desenhada e não entra**. [observado]

**O que se diz** — `[rascunho]`, eixo A, 30 s, ~75 palavras de um orçamento de ~73:

> O custo é o número de métodos distintos — não o número de pedidos, nem o número de pessoas. No
> nosso modelo: 11,3 horas devolvidas por skid, de 34,5 para 23,2 horas-homem. A R$ 45 por hora,
> isso é R$ 508,50 por skid e R$ 3.591 por mês no caso central, com payback de 0,8 a 1,3 mês.
> Zero euros de software. E prometemos menos do que o estudo publicado: −33 % contra −44,75 %
> medidos.

**Porque existe cada palavra**

| Fragmento | Porque existe | O que o slide sustenta |
|---|---|---|
| «o número de métodos distintos» | a **métrica** do pitch, e a promessa de valor; não é o número de pedidos | o KPI `1 por pedido → 1 por modelo` do slide 3 |
| «não o número de pedidos, nem o número de pessoas» | tira as duas leituras erradas antes de a banca as faça | — |
| «No nosso modelo» | diz que é modelo, não medição — **antes** de a banca perguntar | o rótulo «modelo com premissas declaradas» |
| «11,3 horas devolvidas por skid» | o número herói, em horas — a unidade que o chão entende | o primeiro número |
| «de 34,5 para 23,2» | a **decomposição**: mostra de onde vem, não só o resultado | o KPI do slide 4 |
| «A R$ 45 por hora» | a conversão, com a fonte da banda impressa ao lado | a legenda do segundo número |
| «R$ 3.591 por mês no caso central» | a escala real, com o caso declarado | o terceiro número |
| «payback de 0,8 a 1,3 mês» | o que o investidor pergunta a seguir | a legenda do terceiro número |
| «Zero euros de software» | a objecção de custo marginal, respondida no slide do custo | o quarto número |
| «prometemos menos do que o estudo publicado» | a honestidade à frente: não prometemos mais do que o estudo mediu | o bloco do estudo |
| «−33 % contra −44,75 %» | os dois números lado a lado, como manda a regra do repo | o bloco do estudo |

**O que esta lâmina faz mal**

- **≈ 226 palavras num slide só.** Contagem manual de todo o texto visível da lâmina (título,
  fórmula, quatro números com legenda, bloco «a medir», bloco do estudo, aviso, rodapé). O
  orçamento de fala da lâmina é de 73 palavras: **o slide tem mais texto do que o guião inteiro
  de uma lâmina, mais do que a fala de três.** A banca lê 226 palavras enquanto ouve 75. É a
  lâmina mais forte do pitch e a menos legível. [observado]
- **A «fórmula» não é uma fórmula.** `∝` declara uma relação sem coeficiente, sem unidades e sem
  forma de ser testada. Ninguém a pode verificar nem refutar — o que é exactamente o que uma
  banca de engenharia desconfia. E o slide promete «a métrica é uma e é contável» no slide 7:
  a métrica não é esta relação, é a diferença antes/depois. (§5.7)
- **O melhor caso da banda não é reconstruível a partir do slide.** O payback «0,8–1,3 mês»
  pressupõe o pacote entre R$ 2.700 e R$ 4.600; o slide imprime **só o tecto** («pacote até
  R$ 4.600»). O caso pessimista não pode ser decomposto por quem lê. [observado]
- **O «−33 %» não aparece em mais lado nenhum.** É o mesmo número do KPI do slide 4 (11,3 ÷
  34,5 = 32,75 %), mas o slide 4 não o imprime. Uma linha a 22 px resolve. (§5.11)
- **O aviso do grau de risco está no slide com a ressalva «leitura a confirmar com o
  acompanhamento».** Uma afirmação não confirmada, impressa numa lâmina pública, com a
  própria ressalva. A ressalva é honesta; a afirmação não devia estar lá antes da confirmação.
  [LACUNA]
- **A figura é uma metáfora, e a lâmina é uma conta.** A imagem do módulo idêntico não mostra
  nenhum dos quatro números. A figura S6 mostraria. (§5.7)

**A pergunta provável.** *«De onde saiu o 11,3?»* — a resposta existe (roteiro de 9 etapas),
mas não está no slide: a premissa «número de modelo» e o selo `[estimativa]` estão
no slide 4, a 14 px, e o rodapé do slide 6, a 17 px.

### 4.7 Lâmina 7 — O pedido

**Tese.** *Eixo A:* pedimos três coisas. *Eixo B:* um skid real, duas semanas — com uma condição
de saída.

**O que está escrito no slide**

| Elemento | Conteúdo literal |
|---|---|
| Kicker / selo | «PEDIDO» / «CRITÉRIOS V E III» |
| Título (76 px) | «Pedimos **três** coisas.» |
| Lista | `01` **Os 3 a 5 skids que mais se repetem** (para a biblioteca de módulos nascer de critério, não de idealização) · `02` **Trinta minutos com a equipa de montagem** (para medir a única coisa que decide o projeto: se marcar o passo é mais rápido do que a papelada que substitui) · `03` **O acompanhamento da empresa, para fechar as quatro perguntas** (trabalhadores, grau de risco da atividade, PGR/PCMSO/ASO e os skids que se repetem) |
| Fórmula | «A métrica é uma e é contável: métodos distintos antes / depois» + «Se esse número descer, o resto da conta fecha. E fica construído um passaporte digital de SST — requisito da norma e base para crescer.» |
| Rodapé | «Escuderia CADEIA · contacto» · «07 / 07» |

**O que a banca vê.** A mesma composição gráfica da capa. Sem imagem, sem número, sem condição.

**O que se diz** — `[rascunho]`, eixo A, 17 s, ~47 palavras de um orçamento de ~41:

> Pedimos três coisas: os 3 a 5 skids que mais se repetem, trinta minutos com a equipa de montagem,
> e o acompanhamento da empresa. A métrica é uma e é contável: métodos distintos antes e depois.
> Se esse número descer, o resto da conta fecha — e fica construído um passaporte digital de SST.
> **Nota (03/12/2026):** este excerto é o do guião de rascunho da lâmina 7, antes da reformulação. O
> fecho que vai a palco é «fica construída uma promessa que se cumpre — e um registo que a audita, por
> etapa, e que alimenta o PGR» (S-11); o subtítulo passou a levar a promessa em vez da condição de saída
> — que continua na caixa — e a nota «a medir antes e depois» passou a listar os seis pontos que a
> provam. O ecrã já não atribui requisito normativo à construção do registo (§15 N2).

**Porque existe cada palavra**

| Fragmento | Porque existe | O que o slide sustenta |
|---|---|---|
| «Pedimos **três** coisas» | o número no título: um pedido enumerado é um pedido pequeno, e a banca sabe que o custo de responder é baixo | o numerador 01/02/03 |
| «os 3 a 5 skids que mais se repetem» | a faixa (e não um número exacto) dá ao cliente a escolha e dá-nos o critério de selecção | — |
| «nascer de critério, não de idealização» | a linha que impede o pior resultado do piloto: um produto desenhado para o que imaginamos | — |
| «Trinta minutos com a equipa de montagem» | tempo pequeno, verificável, com quem usa | — |
| «a única coisa que decide o projeto» | a honestidade: há um ensaio que pode matar o projeto, e está escrito | — |
| «se marcar o passo é mais rápido do que a papelada que substitui» | o critério de sucesso, escrito como pergunta | — |
| «para fechar as quatro perguntas» | o pedido é um pedido de informação, não de favor — e as quatro estão nomeadas | o parêntesis da linha 03 |
| «A métrica é uma e é contável» | o que a banca precisa para não estar a assinar uma ideia | a caixa da fórmula |
| «métodos distintos antes / depois» | a métrica, com as duas pontas | — |
| «Se esse número descer, o resto da conta fecha» | a frase que fecha o pitch: o resto da conta é derivação, não promessa | — |
| «passaporte digital de SST» | o que fica para a empresa, sem custo para ela | — |

**O que esta lâmina faz mal**

- **Não há condição de saída.** O roteiro propõe-a e é a melhor linha do pitch de 4 minutos:
  «se o montador não marcar sozinho, o piloto para». Pedir sem linha de morte lê-se como
  negociação; pedir com linha de morte lê-se como engenharia. (§5.13)
- **O rodapé promete «contacto» e não há contacto.** É o último slide do pitch, e a última linha
  é um substantivo vazio. [observado]
- **O slide não tem um único número.** É a única lâmina do deck sem dado, e é a lâmina que pede
  uma decisão de negócio.
- **Os três pedidos são todos caros para o cliente.** Skids repetidos, trinta minutos de equipa,
  acompanhamento da empresa: três tarefas de preparação. Um pedido mais barato — as quatro
  rotinas cronometradas, uma OS em andamento, um dia com a administração — é o que a narrativa
  pós-visita propõe, e pede **medir** em vez de **preparar**. [observado]

**A pergunta provável.** *«E se o número não descer?»* — a lâmina não tem resposta, e devia.

---

## 5. Crítica aos visuais actuais

### 5.1 O que já funciona e não se deve perder

- **A gramática do par antes/depois com o KPI no meio** (lâminas 3 e 4). É a melhor invenção
  visual do deck: o antes em cima, o depois em baixo, o número que os separa ao centro, e a
  premissa escrita por baixo. [observado]
- **A disciplina dos números.** A premissa está escrita ao lado de cada bloco de números, e o
  selo `[estimativa]` está visível. É raro e é o que sustenta o critério V (as excepções, ao
  nível do número, estão em §12).
- **O sistema de tokens está compilado no `:root` do próprio deck.** Paleta, mono para número,
  sans para frase, grelha de 48 px: os tokens não estão num documento separado, estão no
  artefacto. Isso é raridade boa.
- **O selo do cabeçalho com o critério em cada lâmina** — dá à banca a nota que está a dar,
  e é uma jogada de oratório que o guião não usa.
- **A nota «imagem gerada, sem filmagem da fábrica».** Declarativa e honesta. O problema é o
  tamanho, não o conteúdo (§5.9).

### 5.2 A capa: ecrã morto onde há mais atenção

O slide 1 é o único momento em que o público ainda não tem trabalho — e é o único sem imagem.
É também o slide que decide a primeira impressão, e o que projecta é um gradiente com um arco.

Duas peças prontas esperam por ele: a figura S1 (pavilhão gerado por IA, dessaturado, com a
espinha dos sete portões apagada e uma silhueta de pessoa ao centro) e o frame
`frames/nano-S1-pavilhao.jpg`. A decisão de usar a composição gráfica foi correcta pela razão
de sempre — o deck público não leva fotografia do cliente — **mas o pavilhão gerado não é
fotografia do cliente, e resolve o problema**. [observado + inferência]

### 5.3 As cinco ilustrações: um único olhar para o chão

| Figura | Onde | O que comunica | O que não comunica |
|---|---|---|---|
| `il-a-causa-raiz.jpg` | slide 2 | que um problema tem ramificações | **quantas** ramificações, e porquê três |
| `il-b-hoje.jpg` | slide 3 (trama a 8 %) | o ambiente da oficina | nada — está a 8 % de opacidade |
| `il-c-solucao.jpg` | slide 4 (trama a 8 %) | idem | idem |
| `il-d-prototipo.jpg` | slide 5 | que há um ecrã no chão | que o ecrã **funciona** (e discorda do texto: 2 avisos contra 3) |
| `il-e-negocio.jpg` | slide 6 | a metáfora do módulo repetível | nenhum dos quatro números |

O problema de fundo: **cinco lâminas com a mesma gramática visual**. A banca vê cinco ilustrações
de fábrica. Todas contam a mesma coisa — «isto é um sector industrial» — e nenhuma conta o que
é específico deste pitch: um registo que nasce com o método, uma data que vem do portão, uma
conta que fecha. Uma imagem repetida cinco vezes não é estilo: é falta de peças. [inferência]

O mesmo se passa com a **etiqueta `NR-17`** na capa (§4.1): entre `PAUTA`, `MÉTODO ESCRITO` e
`ZERO CAPEX`, ela é a única que nomeia uma norma em vez de uma promessa. Uma norma na capa
comunica risco de conformidade, não valor.

### 5.4 A lâmina 3: o número «quatro» e o par que não ilustra o título

A lâmina tem **quatro** promessas numéricas e **nenhuma** verificável:

| O slide promete | O slide mostra |
|---|---|
| «quatro registos, quatro lugares» | rodapé: «Papel · caderno · planilha isolada» — **três** |
| «nenhum ligado» | a figura mostra um par antes/depois de Supply Chain, não quatro lugares |
| o KPI `0 → 9` «etapas com registo por skid» | o texto do slide fala de **registo administrativo** (ordem de produção, lista de verificação, PGR) |
| «1 por pedido → 1 por modelo» | não aparece em lado nenhum do texto do slide |

As duas linhas do KPI pertencem ao **método de montagem** (ficha por modelo, etapas registadas); o
título e o subtítulo pertencem à **administração da OS** (papel, caderno, planilha). São duas
histórias no mesmo ecrã, sem ponte. [observado]

A correção mais barata: **enumerar os quatro lugares** (papel, caderno, planilha isolada, e-mail)
em quatro itens curtos, e **tirar o KPI `0 → 9` desta lâmina** — ele pertence à lâmina 4, que é
onde o método aparece. Sem custo, sem redesenho.

### 5.5 A lâmina 2: meia tela de imagem que não informa

A `il-a-causa-raiz.jpg` ocupa 1180 × 1080 — mais de metade do slide — e comunica zero informação
que o texto não diga. Se o ecrã fosse um documento, a imagem seria a linha mais cara do slide e
a mais barata em retorno.

Trocar por um **diagrama com rótulos** (causa → três consequências, cada consequência com o seu
nome e uma linha de consequência) transformava a lâmina 2 em 30 segundos de leitura. O diagrama
dos quatro rastos (`ciclo-os-logica.html`, vista 2) é exactamente isso, e já existe. [observado]

### 5.6 As lâminas 3 e 4: a mesma gramática duas vezes

As duas lâminas têm estrutura visual idêntica: par antes/depois à direita, KPI no meio, texto à
esquerda. A segunda já não se lê como novidade — e a diferença entre elas é justamente o que a
banca tem de perceber («hoje o registo não existe; depois o registo é medido»).

Três saídas: inverter a ordem do par na lâmina 4 (depois em cima, hoje em baixo — porque o slide
é sobre o futuro), trocar a lâmina 4 para a figura S4 (os sete portões a acender), ou aceitar a
repetição e usá-la como argumento («olhem, a mesma mudança, duas vezes, em dois lugares»).
Como estão, é só repetição. [inferência]

### 5.7 A lâmina 6: uma fórmula que não é uma fórmula

`custo de conformidade ∝ nº de métodos distintos` parece uma equação e não é nenhuma das coisas.
Não tem coeficiente, não tem unidades, não tem termo de comparação e não é falsificável: se o
número de métodos distintos duplicar, a relação continua «verdadeira». Uma banca de engenharia
lê o `∝` e desiste da lâmina.

O que está a ser dito é verdade e é forte — **cada método distinto é uma avaliação de risco, um
treinamento, uma ficha e uma conformidade** — mas está dito na forma errada. Três saídas:

1. **Trocar a relação por uma frase verificável:** «Cada método distinto custa uma avaliação de
   risco, um treinamento e uma ficha. O custo não é o pedido: é o método.»
2. **Dar-lhe a segunda metade:** «custo de conformidade = métodos distintos × custo por
   método», com o segundo termo declarado e estimado. Passa a ser uma conta, e uma conta
   verifica-se.
3. **Trocá-la pelo gráfico** (P1, §6.3): duas linhas, hoje contra com PAUTA, sobre o número de
   pedidos. Aí a proposição deixa de ser afirmada e passa a ser **vista**.

Avia-se o mesmo na lâmina 7, onde a «fórmula» é uma métrica — essa é legítima, porque é
contável e tem as duas pontas («antes / depois»). A incoerência é stylistic: **duas caixas de
fórmula no deck, uma delas a não ser uma fórmula.**

### 5.8 A estrutura: o subtítulo que rouba a lâmina seguinte

| Lâmina | O subtítulo entrega | O que a lâmina seguinte tem de fazer |
|---|---|---|
| 1 | os três custos (estoque, eficiência, risco) | repetir os três, um a um |
| 2 | a causa («o método não é escrito») | dar a consequência — mas a causa já está dada |
| 3 | os três destinos do registo | mostrar o registo — e o aviso já o anuncia |
| 4 | a proposta de valor (o registo nasce com o método) | mostrar o protótipo — e o protótipo não aparece |
| 5 | «Três avisos, no momento em que o gesto acontece» | mostrar o protótipo a correr — e é a única lâmina que o devia fazer |
| 6 | a fórmula e os quatro números | pedir — e a métrica já está dita |
| 7 | a métrica | — |

É a **regra do ganilho invertida**: em vez de cada lâmina abrir a pergunta seguinte, cada lâmina
fecha a seguinte. O guião de 4 minutos faz ao contrário (o fecho do slide 3 é «Nenhum destes
cinco males se resolve com mais software» — que abre o slide 4). A correção é de escrita, não de
desenho: **cada subtítulo tem de conter a pergunta, não a resposta da lâmina seguinte**. [inferência]

### 5.9 A legibilidade: as ressalvas são as primeiras a desaparecer

O projector é o meio real do pitch. Os tamanhos que o deck usa: [observado]

| Elemento | Tamanho | Onde | O que carrega |
|---|---|---|---|
| `.capa-h1` | 88 px | slides 1 e 7 | o título |
| `h1` | 62 px | slides 2 a 6 | o título |
| `.formula` | 30 px | slides 6 e 7 | a relação / a métrica |
| `.numeros .n b` | **32 px** | slide 6 | **os quatro números do negócio** |
| `.lista .txt h3` | 27 px | slides 2, 4, 5, 7 | os títulos dos itens |
| `.sub` | 25 px | slides 2, 3, 4, 5 | o subtítulo |
| `.lista .txt p` | 21 px | slides 2, 3, 4, 5 | o corpo dos itens |
| `.figura .leg` | 18 px | slides 2, 5, 6 | a legenda da figura |
| `.rodape .esq` / `.dir` | 17 px | todos | o fecho da lâmina e a numeração |
| `.selo` | 17 px | todos | o critério da banca |
| `.numeros .n span` | 17 px | slide 6 | a legenda de cada número |
| `.ad-f .id` | 14 px | slides 3 e 4 | BN-03, BN-04 |
| `.ad-f .tag` | 14 px | slides 3 e 4 | HOJE / DEPOIS |
| `.ad-kpi .prem` | **14 px** | slides 3 e 4 | **a premissa do número** |
| `.ad-nota` | **12 px** | slides 3 e 4 | **«imagem gerada, sem filmagem da fábrica»** |

A leitura que importa: **as três linhas mais pequenas do deck são exactamente as três linhas que
protegem a equipa** — a premissa do número, a nota de que a imagem é gerada, e a identificação do
quadro. São as condições de honestidade do pitch, e são as primeiras a desaparecer no ecrã de
uma sala escura. [observado + inferência]

Três correções, todas de CSS:

- `12 px → 20 px` e `14 px → 22 px` para `.ad-nota`, `.ad-kpi .prem`, `.ad-f .id` e `.ad-f .tag`.
- `17 px → 20 px` para `.numeros .n span` e para o rodapé.
- `18 px → 22 px` para a legenda da figura.

Ou, se o espaço não der: **eliminar** as três linhas pequenas em vez de as engrandecer —
«imagem gerada» pode passar para a legenda da figura, e o `BN-03` pode desaparecer (o rótulo
«Hoje / Depois» já diz tudo).

### 5.10 A cor: o laranja em sete de sete lâminas

O mood board fixa a regra: «laranja em três lugares e só — marca no canto, luz prática na cena, e
o dado que é nosso». [observado]

O deck usa o laranja em pelo menos **oito papéis** e em **sete lâminas de sete**:

| Papel | Onde | É o dado que é nosso? |
|---|---|---|
| `.kicker` | todas as 7 | não |
| `h1 em` | todas as 7 | sim — mas também não, se o título for A |
| `.lista .marc` (01/02/03) | 5 lâminas | não |
| `.formula` (borda e fundo) | 2 lâminas | não |
| `.ad-kpi` (borda e seta) | 2 lâminas | sim |
| `.ad-f.depois .tag` | 2 lâminas | não |
| `.numeros .n` (filete) | 1 lâmina | sim |
| `.tags span.hot` | 2 lâminas | não |
| `.rodape .dir` | todas as 7 | não |

**Consequência:** o laranja deixou de ser o mecanismo que diz «isto é medido por nós» e passou a
ser a cor do deck. Um acento que está em todo o lado não aciona nada. [inferência]

A versão mínima da correcção: manter o laranja **no `h1 em` e nos números**; passar o `.kicker`,
o `.marc`, as bordas das fórmulas, o `.tag` e o `.rodape .dir` para `--steel` ou `--faint`. Nove
alterações de CSS.

### 5.11 O tipo: os números do negócio são os menores do deck

A escala de tipografia do próprio pitch (mood board, `roteiro-4min.md` §2.2) diz: **número herói
em 60/60, 700, mono tabular**. [observado]

O deck imprime os números do slide 6 a **32 px** — menos de metade. Ao mesmo tempo, imprime
quatro números a 32 px **e** uma frase de 17 px por baixo de cada um, **e** um bloco de seis
itens de medição, **e** um parágrafo de estudo externo, **e** um aviso. O resultado é um slide
onde nenhum número tem autoridade e tudo compete pela mesma atenção.

Correção: **um número herói a 64 px** (`R$ 3.591`, o que a banca pergunta), os outros três a
28 px, as legendas a 20 px, e o resto do slide sai para a figura S6 — que já existe e já tem a
mesma aritmética desenhada com a premissa ao lado. [observado + inferência]

A linha mais barata do deck, e a que mais rende: **imprimir «−33 %» no slide 4, ao lado do
`34,5 h → 23,2 h`**. É o mesmo número (11,3 ÷ 34,5 = 32,75 %), já está no slide 6, e é a
forma mais directa de responder «de onde saiu o 11,3?». Custa uma linha de CSS.

### 5.12 A pontuação: o problema da lâmina 6 é o excesso, não a falta

A conta do slide 6, feita à mão, para o texto visível:

| Bloco | Palavras |
|---|---|
| Kicker + selo | 5 |
| Título | 8 |
| Fórmula + nota | 37 |
| Rótulo do modelo | 13 |
| Quatro números com legendas | 46 |
| «A medir antes e depois» | 32 |
| Bloco do estudo | 27 |
| Aviso do grau de risco | 42 |
| Rodapé | 16 |
| **Total** | **≈ 226** |

O orçamento de fala da lâmina é de 73 palavras. **O slide 6 fala três vezes mais do que o
apresentante.** Numa banca, quem lê o slide não ouve — e o conteúdo do slide 6 é o conteúdo que
decide o investimento. [observado]

O que sai primeiro, sem perder nada: o bloco «a medir antes e depois» (vai para o slide 7, que é
onde se promete medir), o aviso do grau de risco (é um ponto de Q&A, não de slide) e o parágrafo do
estudo externo (fica para a reserva de perguntas). Sobram ~100 palavras, que cabem com folga.

### 5.13 O que o deck não tem

| Falta | Onde resolver | Custo |
|---|---|---|
| **Nenhum ecrã do produto** | lâmina 5 — captura real de `prototypes/ciclo-os/` ou `artifacts/produto-pauta.html` | baixo: é exportar |
| **Nenhum mapa** | lâmina 3 ou 4 — a espinha dos sete portões, ou a árvore de causas | baixo: a figura existe |
| **Nenhum dado** | lâmina 2 — o plot chart S2, já desenhado | baixo: a figura existe |
| **Nenhuma lâmina para o critério III** | ou uma lâmina nova, ou o slide 7 absorve a escalabilidade | médio |
| **Nenhuma condição de saída** | lâmina 7 | baixo: uma frase |
| **Nenhum contacto** | rodapé da lâmina 7 | baixo |
| **Nenhum número herói legível** | lâmina 6 — 32 px → 64 px | baixo: CSS |
| **Nenhuma ressalva legível** | lâminas 3 e 4 — 12 e 14 px → 20 e 22 px | baixo: CSS |

### 5.14 Resumo: lâmina × problema × gravidade × custo

| # | Problema | Gravidade | Custo da correcção |
|---|---|---|---|
| 5 | lâmina intitulada «O protótipo» sem ecrã | **alta** | baixo |
| 6 | pseudo-fórmula `∝` na lâmina do investimento | **alta** | baixo |
| 3 | o número «quatro» sem quatro | **alta** | baixo |
| 6 | 226 palavras num slide de 73 | **alta** | baixo |
| 1 | subtítulo rouba a lâmina 2 | **alta** | baixo (escrita) |
| 7 | ausência de condição de saída | **alta** | baixo (escrita) |
| 6 | números a 32 px | média-alta | baixo (CSS) |
| 3 e 4 | premissas e notas a 12–14 px | média-alta | baixo (CSS) |
| 2, 3, 4, 5, 6 | mesma gramática visual cinco vezes | média | **alto** (desenho novo) |
| 1 | ecrã morto na capa | média | baixo |
| 6 | pacote só com o tecto; o piso não é reconstruível | média | baixo |
| 6 | «−33 %» sem ligação ao KPI do slide 4 | média | baixo |
| todos | laranja em 7 de 7 lâminas | média | baixo (CSS) |
| 7 | «contacto» sem contacto | média | baixo |
| 1–7 | nenhum slide para o critério III | média | **médio** |

**Sete das correções de gravidade alta ou média-alta são de uma linha.** As restantes são de
desenho — e são as que dependem da decisão do eixo (§9.1). [inferência]

---

## 6. As peças novas propostas

### 6.1 Como se lê esta secção

Cada peça responde a quatro perguntas: **o que é**, **que crença muda** (a regra do §3.1),
**o que substitui** e **o que precisa** para existir. O custo é dado em ordem de grandeza:
**baixo** = uma tarde, sem desenho novo de ecrã; **médio** = um dia e uma peça nova;
**alto** = refazer o guião e o deck à volta.

São **catorze peças**: 3 infográficos, 3 diagramas, 3 plot charts, 4 frames e 1 reescrita.

### 6.2 Os três infográficos

**I1 · «A torre dos métodos»** — quantos métodos distintos existem hoje.

- *O que é:* uma coluna de quadrados empilhados, um por método. Hoje: um método por pedido (N
  quadrados, um por cada encomenda). Com PAUTA: um método por modelo (1 ou 2 quadrados). Ao lado,
  a decomposição do custo de cada quadrado: uma avaliação de risco, um treinamento, uma ficha.
- *Que crença muda:* de «um pedido, um método» (que soa a exagero) para «N quadradinhos e
  contáveis» (que é o que se pode ver).
- *O que substitui:* a metade esquerda da lâmina 6, e a promessa `1 por pedido → 1 por modelo`
  da lâmina 3 — que passa a ter uma imagem.
- *O que precisa:* o número de pedidos por mês e o número de modelos. **Um dos dois é uma
  lacuna** (§12). A peça pode ser desenhada com o esqueleto e a etiqueta «a medir».
- *Custo:* **médio**. Onde entra: lâmina 6 (ou lâmina 3, se o eixo for B).

**I2 · «O que custa um método»** — a alternativa verificável à pseudo-fórmula.

- *O que é:* um quadrado com quatro linhas dentro (avaliação de risco · treinamento · ficha de
  montagem · conformidade), e por baixo «nº de métodos distintos × custo por método». O segundo
  termo declarado como estimativa, com a banda, como o resto dos números do business case.
- *Que crença muda:* de «custo ∝ métodos» (uma relação que ninguém verifica) para «cada método
  custa estas quatro coisas, e o custo por método está estimado aqui».
- *O que substitui:* a caixa `.formula` da lâmina 6 (§5.7).
- *O que precisa:* o custo por método — que é um número de modelo, e portanto entra com o selo
  `[estimativa]` como os outros.
- *Custo:* **baixo**. Onde entra: lâmina 6.

**I3 · «A semana de uma ordem de serviço»** — a linha do tempo que o produto governa.

- *O que é:* uma linha com sete portões e, por baixo, a sequência de dias; um bloco «a espera»
  e um bloco «bloqueada com causa escrita». A seta do tempo a correr por baixo.
- *Que crença muda:* de «isto é um registo» para «isto é um calendário que se sabe explicar».
- *O que substitui:* nada — é peça nova, e é a que faz o sentido do «sete portões» sem a banca
  ter de o ler.
- *O que precisa:* a sequência real dos portões (está na vista 1 de `docs/knowledge-base/ciclo-os-logica.html`)
  e a duração de cada um — **que é a lacuna número um do pitch**.
- *Custo:* **médio**. Onde entra: lâmina 3 ou 4 (eixo B), ou como slide de reserva.

### 6.3 Os três diagramas

**D1 · «A espinha dos sete portões»**, simplificada para o palco.

- *O que é:* os sete portões em linha, cada um com **a pergunta que faz** por baixo. Sem guardas,
  sem estados, sem modelo de dados: só a sequência e as perguntas.
- *Que crença muda:* «isto é um sistema» → «isto são sete perguntas concreteadas».
- *O que substitui:* a ilustração `il-a` (lâmina 2) ou o par BN-03/BN-07 (lâmina 3), conforme o
  eixo que sair.
- *O que precisa:* a vista 1 do `docs/knowledge-base/ciclo-os-logica.html`, **simplificada** —
  a versão actual tem guarda, responsável e registo por portão, e a 1180 × 1080 isso lê-se mal.
- *Custo:* **médio**. Onde entra: lâmina 3 (eixo B) ou lâmina 4.

**D2 · «O registo que nasce no passo»** — o mecanismo, que hoje não está em lado nenhum.

- *O que é:* um diagrama de sequência de três'actores: o executante marca o passo → o registo
  escreve-se (quem, quando, com que evidência) → o registo sai para as cinco saídas (ordem de
  produção · PGR · ergonomia · qualidade · horas). Uma seta a entrar, cinco a sair.
- *Que crença muda:* «uma tela com quatro saídas» (afirmado) → «isto é como uma linha se
  transforma em cinco» (visto).
- *O que substitui:* a lista `01/02/03` da lâmina 4 e a ilustração `il-d` da lâmina 5.
- *O que precisa:* nada de novo — a estrutura está no `docs/pitch/narrativa-ciclo-os.md` §5 e
  na vista 4 do `docs/knowledge-base/ciclo-os-logica.html`.
- *Custo:* **médio**. Onde entra: lâmina 5.


**D3 · «A rota do kit no galpão»** — onde a intervenção é física.

- *O que é:* a planta esquemática em quatro estações (entrada · conferência · montagem · testes),
  com o kit a ser recebido, conferido, separado e libertado; e a seta do **repasse** entre as
  três áreas. O original já existe: é a página 5 da apresentação do Sinal.
- *Que crença muda:* de «isto é um ecrã» para «isto muda o chão» — uma intervenção física
  verificável num dia, e que se aponta numa visita.
- *O que substitui:* a ilustração `il-a` da lâmina 2, que hoje ocupa meia tela sem dizer nada.
- *O que precisa:* nada de novo — falta exportar a página como imagem limpa. O PDF do Sinal não
  passa por gate nem é publicado (§9.10).
- *Custo:* **baixo**. Onde entra: lâmina 2 ou 3.

### 6.4 Os três plot charts

**P1 · «O custo de conformidade ao longo dos pedidos»** — a tese da lâmina 6, transformada em
gráfico.

- *O que é:* duas linhas no mesmo eixo. *Hoje:* uma recta que sobe com cada pedido, porque cada
  pedido é um método novo (avaliação de risco, treinamento, ficha). *Com PAUTA:* uma escada que
  só sobe quando aparece um **modelo** novo. A área entre as duas linhas é o que o PAUTA devolve.
- *Que crença muda:* «o custo é o número de métodos distintos» (afirmado, e não verificável) →
  «olha a diferença entre as duas linhas» (visto, e verificável).
- *O que substitui:* a caixa `.formula` da lâmina 6 — **e é a peça que fecha o critério V**.
- *O que precisa:* os mesmos números que já estão no slide (11,3 h por skid, R$ 45/h, 6 skids +
  2 quadros) e **um número de pedidos por mês** para desenhar a escada — que é uma lacuna (§12).
  Sem ele, o gráfico desenha-se com a premissa escrita: «a N pedidos por mês».
- *Custo:* **médio**. Onde entra: lâmina 6, no lugar da ilustração `il-e`.

**P2 · «Onde vai o tempo do gestor»** — o número que falta, desenhado **antes** de existir.

- *O que é:* barras empilhadas por ordem de serviço: quatro rotinas (orçamento · reserva ·
  expedição · rotina fiscal) com minutos por rotina. hoje: valores a preencher, marcados
  «a medir na primeira semana»; com PAUTA: os mesmos minutos, reduzidos.
- *Que crença muda:* de «não temos o número» para «sabemos exactamente onde o vamos buscar, e
  como o vamos medir». É a resposta de engenharia que a banca premia.
- *O que substitui:* nada — é a peça que **torna credível a lacuna**.
- *O que precisa:* nada para desenhar; os valores só depois das quatro rotinas cronometradas.
- *Custo:* **baixo**. Onde entra: lâmina 6 (como segundo painel) ou lâmina 7.


**P3 · «O contraste pareado»** — o antes/depois com estatística em vez de retórica.

- *O que é:* o desenho **2×2** do dossiê público de simulação — {layout antigo, layout novo} ×
  {sem caos, com caos} — com **números aleatórios comuns**, semente fixa e a **diferença
  pareada** D_j = X1j − X2j. Duas séries no mesmo eixo, cada uma com a banda de variância do
  caos; o que se lê é o intervalo da diferença, não a diferença das médias.
- *Que crença muda:* de «a média melhora» para «o layout novo é **mais robusto** sob
  perturbação, e isso é demonstrável com n réplicas».
- *O que substitui:* a caixa `.formula` da lâmina 6 — o mesmo sítio, outra prova.
- *O que precisa:* **um motor de simulação que ainda não existe**. O dossiê define-o em cinco
  fases (F0 a F5), mas é trabalho a sério. É a peça mais ambiciosa desta lista.
- *Custo:* **alto**. Onde entra: lâmina 6 — se o tempo der.

### 6.5 Os quatro frames

**F1 · «A folha»** — o objecto que o produto substitui.

- *O que é:* uma folha de papel com a coluna «data · responsável · estado» escrita à mão, com
  uma seta para uma folha limpa. Não uma foto do cliente: uma **composição sintética** de
  folha, para não haver material do cliente no palco.
- *Que crença muda:* «o registo não existe» deixa de ser abstrato.
- *Custo:* **baixo** (a série `nano-E2-método-escrito-a-mão.jpg` e `nano-B1-passagem-de-turno.jpg`
  já estão geradas). Onde entra: lâmina 3.

**F2 · «O ecrã no chão»** — a prova de que isto corre.

- *O que é:* uma **captura real** do protótipo, não uma ilustração. Duas opções: o cockpit do
  ciclo (`prototypes/ciclo-os/`, vista PC, com o portão, a data e o responsável no mesmo ecrã) ou
  o protótipo do PAUTA (`docs/artifacts/produto-pauta.html`, a aba do check-list).
- *Que crença muda:* «isto corre, offline» deixa de ser uma legenda e passa a ser um ecrã.
- *Custo:* **baixo** — é exportar uma imagem do wireframe. **É a peça de maior retorno de
  todo este documento.** Onde entra: lâmina 5.

**F3 · «O skid herói»** — o pedido final, com um objecto.

- *O que é:* o quadro `frames/broll-10-skid-heroi.jpg`, que existe e não entra. Um pedido de três
  coisas não precisa de ilustração: precisa do objecto que vão pedir.
- *Custo:* **baixo**. Onde entra: lâmina 7.


**F4 · «As três áreas num ecrã»** — o diferente do Sinal, provado.

- *O que é:* uma **captura real** da aplicação React (`apps/pcp/`) com as três áreas em colunas
  — almoxarifado, montagem, planejamento — e a pendência que atravessa as três. O sinal de que
  o repasse funciona é a pendência aparecer nos três ecrãs ao mesmo tempo.
- *Que crença muda:* de «três equipas, três ecrãs» para «uma pendência, uma fila, três
  decisões».
- *O que substitui:* nada no deck actual — é a prova de que o Sinal existe e corre.
- *O que precisa:* exportar a captura da aplicação (o repo tem `apps/pcp/` com build e testes).
- *Custo:* **baixo**. Onde entra: lâmina 5 (se o produto for o Sinal) ou como slide de reserva.

### 6.6 A reescrita

**R1 · «A lâmina 6 reescrita»** — o slide do negócio, sem o que tem a mais.

Estado actual: ≈ 226 palavras visíveis, quatro números a 32 px, uma pseudo-fórmula, um bloco de
seis medições, um parágrafo de estudo externo e um aviso de grau de risco. (§5.12)

Estado proposto:

| Bloco | Onde vai | Nota |
|---|---|---|
| **Número herói** `R$ 3.591` a 64 px | slide 6, centro | o que a banca pergunta |
| Três de apoio: `11,3 h` · `R$ 508,50` · `R$ 0` a 28 px | slide 6 | com legenda a 20 px |
| A frase do mecanismo, em vez da fórmula | slide 6, sob os números | «O custo não é o pedido. É o método.» + I2 |
| O gráfico P1 | slide 6, à direita | substitui a ilustração `il-e` |
| «−33 %» junto do `34,5 → 23,2 h` | slide 4 | uma linha de CSS |
| O bloco «a medir antes e depois» | slide 7 | é o pedido, não o número |
| O estudo externo | **reserva de perguntas** | é a resposta a «é mesmo assim?» |
| O aviso do grau de risco | **reserva de perguntas** | e só depois de confirmado |

O aviso do grau de risco sair do slide não é escondê-lo: é **não afirmar em palco o que ainda não
está confirmado**, e dizê-lo na resposta a uma pergunta que o obrigue a dizer. [inferência]

### 6.7 A ordem de execução

| # | Peça | Custo | Depende de | Ganho |
|---|---|---|---|---|
| 1 | F2 · captura real | baixo | export do wireframe | **crítico** — o critério II sem ecrã |
| 2 | R1 · reescrita da lâmina 6 | baixo | decisão §9.1 | **crítico** — o critério V |
| 3 | correções de CSS (tamanhos, cor) | baixo | — | alto |
| 4 | D1 · espinha dos sete portões | médio | eixo | alto |
| 5 | D3 · rota do kit no galpão | baixo | export do PDF do Sinal | alto |
| 6 | P1 · gráfico do custo | médio | nº de pedidos | alto |
| 7 | I2 · custo por método | baixo | custo por método | médio |
| 8 | P2 · tempo do gestor | baixo | — | médio |
| 9 | F4 · as três áreas num ecrã | baixo | export da app | médio |
| 10 | I1 · torre dos métodos | médio | nº de pedidos e de modelos | médio |
| 11 | D2 · registo que nasce no passo | médio | eixo | médio |
| 12 | I3 · semana de uma OS | médio | durações | médio |
| 13 | F1 e F3 · folha e skid | baixo | — | baixo |
| 14 | P3 · contraste pareado 2×2 | **alto** | motor de simulação | alto, mas a prazo |

**As três primeiras são as que fecham o pitch e não dependem da decisão do eixo.** As restantes
dependem dele — e por isso ficam em fila atrás da decisão, não atrás do esforço.

---

## 7. Título, subtítulo e slogans

### 7.1 A regra do título

Do mood board e do roteiro: [observado]

- **Nunca quebra em duas linhas.** Se não cabe, é título demais.
- **Uma ideia.** O título é a tese da lâmina, não o tema dela.
- **A palavra em laranja é a única que se destaca** — por isso não pode haver duas.
- O subtítulo tem **no máximo 14 palavras** e **uma ideia por linha**.

### 7.2 Cinco candidatos de título para o pitch

| # | Título | O que promete | O que aciona | Risco |
|---|---|---|---|---|
| T1 | **Sete portões, uma pessoa.** | o eixo pós-visita | «que portões, e quem?» | o número que fecha falta |
| T2 | **Cada quadro é montado uma vez.** | o eixo pré-visita | «e o que daí vem?» | abstrato: é um sector |
| T3 | **Cada ordem de serviço, uma vez — e por uma pessoa só.** | a fusão dos dois eixos | «e o que essa pessoa faz?» | comprido: 12 palavras |
| T4 | **A data não se promete: regista-se.** | o mecanismo | «como se regista?» | não diz o sector |
| T5 | **Um método escrito é uma avaliação de risco fechada.** | o valor | «quanto custa?» | frio: é uma doutrina |

**Recomendação deste documento:** T1 no eixo B, T2 no eixo A, e **T3 como a terceira via** — é o
único que não escolhe, e por isso é o único que não pode ser refutado pelo primeiro slide que a
banca peça. [inferência]

### 7.3 Duas variantes de título por lâmina

| # | Variante A (eixo método) | Variante B (eixo portões) |
|---|---|---|
| 1 | Cada quadro é montado **uma vez**. | Sete portões, **uma pessoa**. |
| 2 | Uma causa, **três custos**. | Não é um **caso isolado**. |
| 3 | Quatro registos, **quatro lugares**, nenhum ligado. | O registo que só existe **impresso**. |
| 4 | Escrever o método **uma vez**. | Cada portão escreve **uma linha**. |
| 5 | O alerta aparece **no passo**, não no relatório. | Marcar a saída da pintura **abre o portão seguinte**. |
| 6 | O custo é o número de **métodos distintos**. | O custo é o número de **métodos distintos**. *(converge)* |
| 7 | Pedimos **três** coisas. | **Um skid real, duas semanas.** |

### 7.4 Subtítulos: uma variante por lâmina

| # | Subtítulo (≤ 14 palavras) | Porque serve |
|---|---|---|
| 1 | A administração de cada ordem de serviço cabe a uma pessoa, espalhada por quatro rastos. | o eixo B, em uma frase |
| 1' | O que nunca se repete não se gerencia: fica parado, derruba a montagem, recria o risco. | o eixo A, **sem** enumerar os três custos (que são do slide 2) |
| 2 | Seis em cada dez empresas brasileiras não adotam nenhuma tecnologia de fabrico digital. | a estatística com a premissa |
| 2' | O método não é escrito. Daí vêm o prazo que não existe, o item que não gira, o risco que se repete. | o eixo A, o existente |
| 3 | Folha, caderno, planilha e e-mail: quatro rastos que ninguém liga. | enumera os **quatro** — o número do título ganha dono |
| 4 | Sete perguntas, sete registos — e a causa escrita quando a resposta é não. | o mecanismo |
| 4' | Uma ficha por modelo, um registo por etapa, uma tela com cinco saídas. | o mecanismo, em três objectos |
| 5 | Quem executa é o primeiro servido: o registo nasce no chão. | quem usa |
| 6 | 11,3 horas devolvidas por skid — e zero euros de software. | o número herói, em voz alta |
| 7 | E uma condição de saída: se o montador não marcar sozinho, o piloto para. | a linha de morte |

### 7.5 O vocabulário: dezoito slogans

Cada frase é uma peça com uma função: **acicionar a pergunta seguinte**. A coluna «risco»
diz o que a frase pode custar se for mal usada.

| # | Frase | O que aciona | Onde entra | Risco |
|---|---|---|---|---|
| 1 | **Sete portões, uma pessoa.** | «que portões, e quem?» | capa | o número que fecha falta |
| 2 | **Cada quadro é montado uma vez.** | «e o que daí vem?» | capa | abstrato |
| 3 | **Cada ordem de serviço, uma vez — e por uma pessoa só.** | «e o que essa pessoa faz?» | capa | comprido |
| 4 | **A data não se promete: regista-se.** | «como se regista?» | fecho da lâmina 1 | não diz o sector |
| 5 | **Um método escrito é uma avaliação de risco fechada.** | «quanto custa?» | fecho da lâmina 4 | doutrinário |
| 6 | **Onde está esta ordem de serviço? Só responde quem vai lá ver.** | «e se houvesse resposta?» | lâmina 3 | força uma admissão sobre a operação |
| 7 | **Cada portão faz uma pergunta. Se a resposta é não, escreve a causa.** | «isso é um sistema?» | lâmina 4 | exige mostrar o portão |
| 8 | **O registo nasce no chão.** | «e depois?» | lâmina 5 | curto demais sozinho |
| 9 | **Um método por modelo, não um por pedido.** | «quantos métodos são hoje?» | lâmina 3 ou 6 | depende do número de pedidos |
| 10 | **O custo não é o pedido. É o método.** | «de onde vem o custo?» | lâmina 6 | exige a decomposição |
| 11 | **Nenhum destes males se resolve com mais software. Resolvem-se com registo.** | «então o que é?» | fecho da lâmina 3 | polariza a banca de tecnologia |
| 12 | **Três coisas. Uma métrica. Uma condição de saída.** | «aceitam?» | lâmina 7 | promessas a cumprir |
| 13 | **Se o montador não marcar sozinho, o piloto para.** | «isto é uma aposta?» | lâmina 7 | pode soar a desistência |
| 14 | **O ERP não se customiza. O ciclo fecha-se sem ele.** | «e a integração?» | lâmina 4 | nomear o ERP em palco |
| 15 | **Cada OS é administrada uma vez. E registada.** | «e o registo?» | fecho da lâmina 5 | — |
| 16 | **Uma falta muda o plano.** | «e o que muda o plano?» | lâmina 2 (Sinal) | obceca com o PAUTA |
| 17 | **O diferencial está no repasse.** | «que repasse?» | lâmina 4 ou 5 (Sinal) | pressupõe o Sinal |
| 18 | **Sinal cedo. Decisão a tempo.** | fecho da lâmina 7 (Sinal) | lâmina 7 | — |

A #14 é a única que **não entra**: o guião diz explicitamente que o nome do ERP não se usa. Fica
registada porque é útil na conversa de intervalo — e para saber que foi pensada. [observado]

As #16 a #18 são do **Sinal** e só entram se o produto projectado for o Sinal (§9.9). [observado]

### 7.6 Frases que não entram, e porquê

| Frase | Porquê não |
|---|---|
| «Zero CAPEX, zero integração, offline» no slide 1 | já está nas etiquetas; repeti-lo na fala é o mesmo orçamento gasto duas vezes |
| «Somos uma solução inovadora» | o critério II é avaliado por **o que se mostra**, nunca por adjectivo |
| «Transformação digital» | é o oposto do que se quer: a banca lê e pensa «tool de consulting» |
| «Otimização de processos» | abstracto; e o guião promete o oposto — registo, não método |
| qualquer número sem premissa | a regra do repo, e a razão de o deck ser crível |
| qualquer menção ao cliente (fotos, OP, ERP, nomes) | sigilo 5.1.f |

---

## 8. Semiótica e imagética

### 8.1 O sistema semiótico actual

Está compilado no `:root` do `docs/pitch/deck.html` e vem do mood board. [observado]

| Token | Valor | Papel | Regra |
|---|---|---|---|
| `--bg` | `#0b0d10` | fundo, grafite | 60 % do quadro |
| `--bg2` | `#13161b` | superfície de painel | — |
| `--line` / `--line2` | `#262b34` / `#3a414d` | hairlines, grelha | 48 px de passo |
| `--ink` | `#efece5` | texto principal | 15,8:1 sobre `--bg` — AAA |
| `--dim` | `#99a1ad` | texto de apoio | — |
| `--faint` | `#5d6673` | selos, rodapé, fontes | nunca abaixo de 14 px |
| `--tw` | `#f57f26` | **o único acento** | máx. 10 % do quadro; **três lugares** |
| `--amber` | `#e0a458` | alerta, risco | nunca como texto sobre marfim |
| `--green` | `#57a773` | pronto | — |
| `--steel` | `#6f7d8c` | apoio, grelha | 30 % com marfim |
| `--mono` | — | **todo dado, tag, rótulo, número** | sans para frase, mono para número |

Duas regras do mood board que o deck **não pode** quebrar: o ciano (`#6fb3d2`) não entra no deck
(é a cor do painel interno do produto), e o dado aparece **como luz, nunca como texto colado
sobre a imagem** — «sinal antes de tela». [observado]

### 8.2 Onde a semiótica é quebrada

| Regra | Estado no deck |
|---|---|
| «Laranja em três lugares e só» | **quebrada**: 8 papéis, 7 lâminas de 7 (§5.10) |
| «Um número herói por quadro» | **quebrada**: a lâmina 6 tem quatro números iguais a 32 px |
| «Toda a fonte é impressa no slide» | cumprida nas figuras; **não cumprida** nos números do slide 6 (a banda SINAPI vem no rótulo, a fonte do 11,3 h não vem) |
| «Dado que é nosso em laranja; contexto em aço» | cumprida, mas o laranja está gasto (§5.10) |
| «Nada de eixos cortados, áreas 3D ou gradientes que distorcem proporção» | cumprida — não há nenhum gráfico no deck |
| «O estado nunca é só cor: tem forma e tem rótulo» | cumprida (não há diagrama de estados no deck) |
| «Uma imagem, uma ideia, um elemento principal» | **quebrada**: cinco ilustrações com a mesma ideia |
| «O dado aparece como luz, nunca como texto sobre a imagem» | **quebrada** na lâmina 6: os quatro números estão sobre a imagem |

### 8.3 A gramática da imagem: cinco famílias num deck de sete

| Família | Lâminas | Linguagem |
|---|---|---|
| Composição gráfica (CSS) | 1 e 7 | abstracção |
| Ilustração sintética | 2, 3, 4, 5, 6 | atmosfera |
| Quadro de insert (IA) | 3 e 4 | fotografia de acção |
| (não existe) diagrama | — | estrutura |
| (não existe) ecrã do produto | — | prova |
| (não existe) dado | — | prova |

**Cinco famílias, e nenhuma é um diagrama nem um ecrã.** Uma banca que fica a ver cinco
ilustrações de fábrica não vê o produto. A regra que resolve, e que é barata:

> **Cada lâmina leva uma peça de estrutura — um diagrama, um ecrã ou um dado — e só uma.**
> A ilustração sintética passa a ser um fundo, não o argumento.

Isso dá, por lâmina: 1 = figura S1 · 2 = S2 · 3 = D1 · 4 = D2 · 5 = F2 (captura) · 6 = P1 ·
7 = F3. **Sete peças de estrutura, uma por lâmina, todas já existentes ou já desenhadas.**

### 8.4 Imagética: o que o olho tem de ver a cada 20 segundos

O pitch é uma sequência de **doze a catorze batidas visuais**. Cada batida é uma coisa que muda
no ecrã enquanto o apresentante fala. Uma lâmina sem batida é um slide de texto lido.

| Batida | Lâmina | O que muda | Quando |
|---|---|---|---|
| 1 | 1 | entra o título, fade | 0:00 |
| 2 | 1 | a espinha dos sete portões acende por baixo do título | 0:10 |
| 3 | 2 | entra a barra de 60,6 %, e a fonte imprime-se por baixo | 0:24 |
| 4 | 2 | as duas barras do segundo grupo entram, com o denominador | 0:40 |
| 5 | 3 | os quatro rastos acendem; cada um perde uma etiqueta | 1:20 |
| 6 | 3 | os rastos convergem para o registo | 1:45 |
| 7 | 4 | os sete portões acendem um a um | 2:12 |
| 8 | 4 | o portão da pintura escreve a causa | 2:30 |
| 9 | 5 | corte para o ecrã real; o dedo marca o passo | 2:45 |
| 10 | 5 | o portão seguinte abre **com data** | 2:55 |
| 11 | 6 | a linha «hoje» desenha-se, depois a linha «com PAUTA» | 3:05 |
| 12 | 6 | a área entre as duas linhas acende | 3:20 |
| 13 | 7 | os três pedidos entram, um a um | 3:35 |
| 14 | 7 | a condição de saída escreve-se por baixo | 3:50 |

**As batidas 9 e 10 são a demo.** São também as duas que o deck actual não tem — porque não
têm uma captura de ecrã. [inferência]

### 8.5 Imagética: o que está proibido

- **A fotografia do cliente.** A regra vale para o deck do evento e para o site; as capas com
  fotografia vivem no arquivo privado.
- **O rostinho na bancada.** As figuras são sintéticas; o slide 3 e o 4 dizem-no a 12 px — que
  é o mesmo dizer que não diz.
- **O gradiente como argumento.** O fundo da capa e do slide 7 são gradientes; a regra do mood
  board põe a grelha técnica a 3 % por cima. São atmosphere, não informação.
- **O emoji como pictograma.** `⚠` e `⚖` podem sair a cores.
- **O número sem a premissa ao lado.** Inclusive no gráfico.

---

## 9. As decisões que são do dono

Cada linha é uma decisão que **este documento não toma** e que muda o que se faz a seguir.

**Estado em 03/12/2026:** três destas decisões estão fixadas por escrito e sete são o que o deck
reformulado já faz; duas ficaram decididas pelo dono depois (o eixo do valor, 9.13, e a entrada do
motor V8 no pitch, 9.14) e duas continuam em aberto. O registo completo, com a data e o valor, está
em **§13**.

| # | Decisão | Opções | Consequência | Onde já está registada |
|---|---|---|---|---|
| 9.1 | **O eixo do pitch** | A (método) · B (sete portões) · A+B (cadeia inteira) | obriga a refazer o guião, o insert e a lâmina 6; decide qual das duas bibliotecas se aproveita (§2.5) | `docs/pitch/narrativa-ciclo-os.md` §2 · `docs/pitch/roteiro-4min.md` §2.2 |
| 9.2 | **A duração** | 4:00 (roteiro) · 5:00 (deck) | muda o número de lâminas e o orçamento de fala; a 4:00 o slide 2 é o que nunca se corta | `docs/pitch/roteiro-4min.md` §3.1 |
| 9.3 | **O insert de vídeo** | A (25 s) · B (45 s, fala a 3:15) · C (sem insert) | o insert é do eixo A; se o eixo for B, há um insert novo a fazer | `docs/pitch/roteiro-4min.md` §7 |
| 9.4 | **O contexto de mercado entra?** | sim (S2 na lâmina 2) · não | o único dado externo do pitch; ocupa 56 s de palco e tem o risco de «propaganda de tecnologia» | `docs/pitch/roteiro-4min.md` §4.2 e §6 |
| 9.5 | **O slide 6: que número é o herói** | `R$ 3.591`/mês · `11,3 h`/skid · `−33 %` | decide o que se escreve a 64 px e o que vai para a reserva | `docs/solucao/slide6-roteiro.md` |
| 9.6 | **O pedido final** | skids e 30 min (A) · as quatro rotinas e um dia com a administração (B) | o pedido é a última impressão e o que se leva da reunião | `docs/pitch/narrativa-ciclo-os.md` §8 |
| 9.7 | **O critério III ganha lâmina?** | sim (uma lâmina nova) · não (o slide 7 absorve) | 20 % da nota sem lâmina; a biblioteca 3D está pronta | `docs/edital/avaliacao.md` §1 |
| 9.8 | **A provedoria dos números** | pede-se a medição dos 3 skids antes da banca · vai-se com o modelo e a premissa escrita | muda o que se promete e o que se promete que não se cumpre | `docs/solucao/business-case.md` |
| 9.9 | **Um produto ou dois?** | só o PAUTA · só o Sinal · os dois, reconciliados | decide o que se projecta e que número de investimento entra no palco (§2.7) | `docs/solucao/resumo-sinal.md` · `docs/solucao/sinal-pitch.pdf` |
| 9.10 | **Que peça se projecta?** | o deck HTML de 7 lâminas · o PDF do Sinal · um deck novo | o PDF é um binário fora do manifesto: sem portão, sem revisão de sintonia, e não é publicado | §2.1 · `scripts/manifesto-meta.json` |
| 9.14 | **O motor V8 (Fig 5) entra no pitch como produto da TW?** | sim · não (fica demonstrador do método) | decide se a Fig 5 é uma das peças que a TW apresenta no pitch; a ETA (SAAE Amparo/SP) fica, em qualquer cenário, como a peça de um terceiro | `docs/pitch/anatomia-3d.md` §3 e §10 (lacuna 17) · `docs/pitch/cena/anatomia-modelos.js` |

### 9.1 A decisão do eixo, isolada

É a única que bloqueia as outras seis. **Este documento recomenda o eixo A como ponto de partida
de execução e o eixo B como destino do deck** — com um caminho explícito:

1. **Agora:** eixo A, porque é o que está desenhado, medido e orçado; e corrigir as sete
   falhas de severidade alta/média-alta do §5.14, que são todas de uma linha.
2. **Ao mesmo tempo:** escrever o guião do eixo B por inteiro (o roteiro já tem 320 palavras
   medidas), para ter as duas versões em papel.
3. **Na primeira sessão com o cliente:** cronometrar as quatro rotinas e os 3 skids. É essa
   medição que decide o eixo — não a preferência. [inferência]

**E o relógio:** o `README.md` dá a pré-banca para as **8h** e o demoday para as **14h** de
03/12/2026. Na prática, §9.1 a §9.3 e §9.9 são decisões **para antes das 8h** — e as que não
dependem do eixo (as correções de CSS e a reescrita da lâmina 6) podem ser feitas já. [observado]

### 9.2 O que fica de fora, em qualquer cenário

- A integração com o ERP, em qualquer forma, e o nome do ERP.
- «Tempo real», «dashboard», «IoT», «telemetria».
- Substituir uma pessoa. **Devolver tempo a uma pessoa.**
- O número de minutos de administração por OS, em qualquer ordem de grandeza, até existir.
- Qualquer fotografia, número de ordem, nome ou código de material do cliente.

---

## 10. Riscos

| Risco | Como se manifesta | Onde o neutraliza |
|---|---|---|
| O guião passa dos 4:00 | o ensaio dá 4:20 | cortar o fecho do slide 3 e o parágrafo de contexto; **nunca** os números |
| O slide 2 é lido como propaganda de tecnologia | a banca ouve «60 % não adotam» e pensa que se vende tecnologia | a frase «é este o terreno em que a TW opera», no fecho do slide |
| O slide 3 é lido como crítica ao cliente | o público é a TW e os seus sócios | dizer «não é um problema de pessoas» antes da lista |
| O número «quatro» é apanhado | a banca conta os lugares e são três | enumerar os quatro no subtítulo (§5.4) |
| A figura do slide 5 desmente o texto (2 avisos contra 3) | banca atenta | captura real (F2) |
| O `∝` é lido como retórica | banca de engenharia | I2 ou P1 (§5.7) |
| O aviso do grau de risco é challengingado | a banca pergunta pela fonte | tirá-lo do slide até haver confirmação (§6.6) |
| O insert de 45 s come o guião | deixa de haver tempo para o slide 2 | as três opções do §9.3 |
| A pergunta «onde está a planta desta OS?» é lida como provocação | é a pergunta mais cara da operação | manter: é o gancho da lâmina 4 |
| O texto do slide 6 não cabe no ecrã com 64 px de número | ao subir o número herói, o slide transborda | reescrita R1: o estudo e o aviso saem do slide |
| As ressalvas continuam ilegíveis | a premissa a 14 px | CSS: 20 e 22 px, ou eliminar a linha (§5.9) |
| Os dois números de retorno no mesmo dia | a banca anota «payback de um mês» e «payback de dez meses» | §9.9: um produto só, ou reconciliação escrita antes do palco (§2.7) |
| O PDF do Sinal não é validado nem publicado | é um binário fora do manifesto: sem portão, sem sintonia, fora do site | exportá-lo para HTML, ou declará-lo no manifesto com exclusão e razão (§9.10) |

---

## 11. Como iterar: o próximo loop

Seis passos. Cada um tem um critério de aceitação **verificável**, e cada um é um commit atómico com
worktree, branch e PR — como manda o `AGENTS.md`.

| # | Passo | Critério de aceitação | Ficheiros que toca | Estado em 03/12/2026 |
|---|---|---|---|---|
| 1 | **Fixar as decisões** (§9.1 a §9.4) | o eixo, a duração, o insert e o contexto de mercado estão escritos num único sítio, com a data | este documento (nova secção) | **feito** — §13 |
| 2 | **Cortar as ressalvas ilegíveis** | nenhum **texto de conteúdo** abaixo de 20 px no palco; o rodapé (17 px) e o aviso legal (14 px) ficam como excepções declaradas | `docs/pitch/deck.html` (CSS) | **feito** — o mínimo de conteúdo é 20 px |
| 3 | **Corrigir o slide 6** | um número a 64 px, três a 28 px, sem `∝`, e o slide com 120 palavras visíveis ou menos | `docs/pitch/deck.html` | **feito** — `.heroi b` a 64 px, `.num b` a 28 px, sem `∝` |
| 4 | **Dar ecrã ao protótipo** | a lâmina 5 mostra uma captura real, com a legenda «protótipo a correr, offline» a ser verdade | `docs/pitch/deck.html` + imagem exportada | **feito** — `docs/pitch/capturas/produto-pauta-expedicao.png` |
| 5 | **Dar um número herói e um dado ao slide 2** | a lâmina 2 tem um gráfico com a fonte impressa; a lâmina 3 enumera os quatro lugares | `docs/pitch/deck.html` + figura nova | **meio** — a lâmina 3 enumera os quatro; a lâmina 2 tem o diagrama da causa, e o gráfico com a fonte ficou fora do palco (§9.4) |
| 6 | **Reescrever o guião por cima do deck novo** | o guião está medido (palavras por lâmina) e ensaiado três vezes com cronómetro | `docs/pitch/roteiro-pre-banca.md` | **meio** — o guião medido existe; o ensaio cronometrado não (§16 S-2) |

**Regra do loop:** os passos 2 a 4 **não dependem do eixo**. Fazem-se primeiro, porque são baratos e
porque corrigem o deck que está em palco enquanto o eixo se decide. O passo 1 é uma conversa, não uma
tarefa. [inferência]

**Onde o loop está agora.** Quatro passos fechados, dois a meio, e um trabalho novo que o loop não
previa: **a reserva de perguntas** (§14 e §16 S-1). Com o guião medido e o deck reformulado, o que
falta não é um slide novo — é a folha que sustenta os minutos em que a banca fala. [inferência]

---

## 12. Lacunas de coleta

Ordenadas pelo que falta para o palco. O estado é o de 03/12/2026, depois da reformulação do deck
**e da medição da operação** — que entrou no pitch por fora e restringe o modelo (§13.2).

1. **Não existe número de «minutos de administração por OS».** É o número que fecha o eixo B e o
   slide 6 pós-visita; só sai de uma sessão de medição na TW. [LACUNA] — **aberta**.
2. **Não existe número de pedidos nem de modelos por mês.** É o que impede desenhar a torre de
   métodos (I1) e a escada do gráfico P1. [LACUNA] — **fechada em 03/12/2026**: o volume foi medido
   sobre os registos próprios da operação, com data de corte em 03/12/2026. A premissa do caso base
   (6 skids/mês) é **deliberadamente conservadora** — foi fixada abaixo do ritmo medido, e por isso
   o caso base **subestima** o valor. O número medido não é publicado (5.1.f): no repositório
   público fica a forma, e ela está escrita na §13.2.
3. **O número «um método por modelo» não tem denominador.** O KPI `1 por pedido → 1 por modelo`
   está no slide 3 com a premissa «medimos em 3 skids na primeira semana», mas não diz quantos
   pedidos e quantos modelos há hoje. [LACUNA] — **parcial em 03/12/2026**: o denominador passou a
   existir por medição (volume de pedidos e variedade de modelos), mas o **KPI continua a ser uma
   medida de piloto** — o «1 por modelo» só se prova nos 3 skids da primeira semana. Falta a ligação
   entre o denominador medido e o número de métodos que hoje estão registados.
4. **O grau de risco 3 está em slide público com a ressalva «leitura a confirmar».** [LACUNA] —
   **fechada no palco**: a reformulação tirou o aviso do slide; fica para a reserva (§6.6).
5. **A banda de custo da hora (R$ 30,40–53,93) não tinha a fonte impressa no slide.** [LACUNA] —
   **fechada em 03/12/2026** (S-3): a lâmina 6 passa a mostrar «banda de custo-hora R$ 30,40–53,93»
   com a fonte impressa ao lado, «SINAPI/Caixa 2026-BA», em mono a 20 px.
6. **A origem do 11,3 h não está em nenhum slide.** [LACUNA] — **parcial**: a premissa está impressa
   («[estimativa] · medimos em 3 skids na primeira semana»), a origem — o roteiro de nove etapas —
   não.
7. **O dado do SEBRAE é de fonte primária inacessível.** [LACUNA] — **fechada para o palco**: com o
   eixo A fixado, nenhum número de mercado entra no deck (§9.4). Continua válida para o eixo B e
   para a figura S2.
8. **Não há captura exportada do protótipo para o palco.** [LACUNA] — **fechada**:
   `docs/pitch/capturas/produto-pauta-expedicao.png`, 1160×870, já no slide 5.
9. **Não há ensaio cronometrado do deck actual.** [LACUNA] — **aberta**; sugestão S-2 (§16).
10. **Os dois business cases não foram reconciliados.** [LACUNA] — **fechada pela decisão**: o Sinal
    não é projectado (§9.9). O PDF continua fora do manifesto, sem portão (§9.10).
11. **O Sinal publica um cenário de ROI de −37,8 %.** [LACUNA] — **fechada pela decisão** (§9.9).
12. **A apresentação do Sinal não passa por nenhum portão.** [LACUNA] — **fechada pela decisão**
    (§9.10); o binário continua fora do manifesto.
13. **O número de pedidos e de modelos por mês continua em falta.** [LACUNA] — **fechada em
    03/12/2026** (duplica a 2): o volume foi medido; o valor não é publicado.
14. **A nota da lâmina 2 antecipava o argumento da lâmina 3.** A `.nota` da lâmina 2 dizia o
    diagnóstico que é a tese da lâmina 3. [LACUNA] — **fechada em 03/12/2026** (S-4): a nota ficou em «Origem do diagnóstico: leitura da operação.» e o diagnóstico passou inteiro para a fala da lâmina 3.
15. **O deck atribuía à norma um requisito que a norma não enuncia.** «passaporte digital de SST,
    requisito da norma» (lâmina 6): a norma exige que os resultados da avaliação ergonómica integrem
    o inventário de riscos do PGR [11], não um passaporte digital. [LACUNA] — **fechada em 03/12/2026**
    (S-3): a lâmina 6 passou a dizer «o PGR recebe o registo por etapa», com o artigo impresso
    (NR-17 17.3.5); o «passaporte digital» fica no fecho falado, sem atribuição de norma.
16. **O insert de 25 s repete o par antes/depois que já está no ecrã.** [LACUNA] — **nova** (§15 N3);
    sugestão S-5.
17. **Não há guião escrito para os três minutos de perguntas do demoday.** [LACUNA] — **nova**
    (§16 S-1).
18. **A lâmina 7 dá o repositório e não o contacto.** [LACUNA] — **nova** (§9.12); sugestão S-7.
19. **O HH por skid tem um teto de dimensionamento que o slide 6 não declara.** 34,5 h/skid com
    2 montadores dá ~8 skids/mês `[premissa]`; com o volume medido, uma das duas premissas tem de
    ceder — ou o HH por skid desce, ou a equipa é maior do que a do caso base. [LACUNA] — **nova em
    03/12/2026**: os dados medidos impõem um **teto**, não uma promessa; o modelo tem de declarar a
    faixa de equipa em vez de tratar 34,5 h como constante. O valor do teto fica no repositório
    privado (5.1.f).
20. **A lâmina 7 ainda pede em volume e custo, e o eixo do valor já não é esse.** O pedido final é
    «3–5 skids, 30 min com a montagem e o acompanhamento»; a medição da operação sustenta outro
    eixo — **promessa cumprível**: prazos cumpridos, receita recuperada, fila vazia e garantia
    auditável. [LACUNA] — **fechada em 03/12/2026** (S-11): o pedido mantém-se — é o que dá a
    medição — a promessa muda, e a nota «a medir antes e depois» passou a listar os seis pontos
    que a provam.

---

## 13. As decisões, com o estado (revisão de 03/12/2026)

O §9 listou dez decisões que este documento não tomava. **Três estão fixadas por escrito** — no
TL;DR do guião pré-banca (`docs/pitch/roteiro-pre-banca.md`) — e as outras **sete são o que o deck
reformulado já faz**, lidas no próprio deck em 03/12/2026. **Quatro decisões novas** apareceram desde
então: **duas continuam abertas** (9.11 e 9.12); a 9.13 foi criada pela medição da operação (§13.2)
e a 9.14 pela entrada do motor V8 no pitch (lacuna 17 do dossiê do método).

| # | Decisão | Estado | Valor | Onde está aplicada | O que fecha |
|---|---|---|---|---|---|
| 9.1 | O eixo do pitch | **fixada por escrito** | **A — o método escrito** | TL;DR do guião pré-banca; as sete lâminas são o método, não os portões | a bifurcação da biblioteca: as figuras S1, S2 e S6 e os seis diagramas do ciclo ficam **fora** do palco |
| 9.2 | A duração | **fixada por escrito** | 4:00 de palco · 580 palavras a 145/min | guião pré-banca §2 | o orçamento de fala |
| 9.3 | O insert de vídeo | **fixada por escrito** | opção A: 25 s por baixo da lâmina 3 | guião pré-banca §4 | a inserção do insert |
| 9.4 | O contexto de mercado entra? | **[observado] no deck: não** | o slide 2 passou a ser causa e três custos, sem nenhum número de mercado | `docs/pitch/deck.html`, lâmina 2 | o risco de «propaganda de tecnologia» e 56 s de palco |
| 9.5 | O slide 6: que número é o herói | **[observado] no deck** | `R$ 3.591` a 64 px (`.heroi b`) | lâmina 6 | a hierarquia de números |
| 9.6 | O pedido final | **[observado] no deck** | três pedidos: 3–5 skids, 30 min com a montagem e o acompanhamento | lâmina 7 | o fecho |
| 9.7 | O critério III ganha lâmina? | **[observado] no deck: não** | absorvido pela lâmina 7, cujo selo é «Critérios V e III» | lâmina 7 | o slot |
| 9.8 | A provedoria dos números | **[observado] no deck** | o modelo com a premissa escrita: «[estimativa] · medimos em 3 skids na primeira semana», impresso nas lâminas 4 e 6 | lâminas 4 e 6 | o que se promete |
| 9.9 | Um produto ou dois? | **[observado] no deck: só o PAUTA** | o Sinal não é projectado | — | o risco dos dois números de investimento |
| 9.10 | Que peça se projecta? | **[observado] no deck** | o deck HTML de sete lâminas | `docs/pitch/deck.html` | — |
| **9.11 (nova)** | O que acontece às figuras S1, S2 e S6? | **aberta** | três saídas: (a) ficam como o rascunho do deck do eixo B; (b) viram a reserva de imagens do Q&A; (c) apagam-se | — | o destino de 41 KB de HTML já desenhado e auditado |
| **9.12 (nova)** | O contacto | **aberta** | a lâmina 7 dá o repositório, mas não há quem falar com | lâmina 7 | o fecho do pedido |
| **9.13 (nova)** | O eixo do valor: «fazer mais» ou «promessa cumprível»? | **decidida pelo dono em 03/12/2026** | **(b) — promessa cumprível**: prazos cumpridos, receita recuperada, fila vazia e garantia auditável; o pedido (3–5 skids, 30 min, acompanhamento) mantém-se, porque é o que dá a medição | lâmina 7 (subtítulo e nota de medição) · guião pré-banca §3 e §5 | a coerência entre o que a medição sustenta e o que o pitch promete |
| **9.14 (nova)** | O motor V8 (Fig 5) entra no pitch como produto da TW? | **decidida pelo dono em 03/12/2026** | **sim — entra**: a Fig 5 passa a ser uma das peças que a TW apresenta no pitch. O que a TW entrega é a anatomia auditada; o big-block é o objecto de referência da figura, com a fonte no catálogo do fabricante | o catálogo dos seis modelos (`docs/pitch/cena/anatomia-modelos.js`), a legenda da landing, a composição 3D e a **reserva do deck** (`docs/pitch/deck.html`), que lista as seis peças com o papel de cada uma | a lacuna 17 do dossiê do método (`docs/pitch/anatomia-3d.md` §10) |

**As três fixadas por escrito valem mais do que as sete lidas no deck.** Uma decisão escrita no
guião que se vai seguir amanhã é um compromisso; uma decisão lida no slide é um facto consumado — e
pode ter sido tomado por omissão. As sete de §9.4 a §9.10 devem ser confirmadas em voz alta na
pré-banca, uma a uma, antes das 08h, para que fiquem escritas. [inferência]

### 13.1 O que a decisão do eixo deixa na mesa

Com o eixo A fixado, **três peças que já existiam ficam fora do palco**: as figuras S1, S2 e S6. A
S2 é o único número externo que o pitch tinha (60,6 % · 30,5 % · 76 %), a S6 é a ponte do tempo e do
dinheiro, e a S1 é a abertura «sete portões, uma pessoa». Nenhuma está errada — estão a servir o
outro eixo. A pergunta que fica em aberto é só o que se faz com elas, e está escrita em §9.11.

### 13.2 O que a medição da operação deixa na mesa

Em 03/12/2026 a operação foi medida sobre os registos próprios (data de corte 03/12/2026). **O
resultado não substitui o modelo — restringe-o**, e chega ao pitch por fora: até agora o modelo
era a fonte de todas as promessas; a partir de agora há medição atrás de duas delas. No
repositório **privado** ficam os números; no público fica **a forma** — e a forma é esta:

| O que a medição restringe | A forma que pode ser dita em público | O que fica no repositório privado |
|---|---|---|
| o volume real | «a premissa de volume do caso base é deliberadamente conservadora» | o volume medido e a sua série |
| o HH por skid | «o HH tem um teto de dimensionamento: o modelo tem de declarar a faixa de equipa» | o valor do teto e as leituras possíveis |
| o valor do produto | «promessa cumprível: prazos cumpridos, receita recuperada, fila vazia, garantia auditável» | a base medida de cada uma |
| a promessa de capacidade | «o valor não é fazer mais» — a promessa de capacidade não vai para o pitch | o patamar real da operação |

Duas consequências que o palco sente já. **A promessa de capacidade sai do argumentário**: o
estudo de viabilidade enuncia «8 → 12 skids por mês, mais 50 %», e o volume medido — acima da
premissa do caso base — torna essa promessa frágil: descrever um patamar de produção como
novidade é prometer o que a operação já faz. **A restrição que sobra não é o volume, é o HH por
skid** (lacuna 19): é esse o número que os 3 skids da primeira semana têm de medir, por etapa. E
é por isso que o valor do produto passa a ser a **promessa cumprível** — prazos cumpridos,
receita recuperada, fila vazia e garantia auditável. [observado + inferência]

**Nenhuma linha do deck mudou por causa disto sem uma decisão escrita.** A 9.13 está fechada e a S-11
executada: a lâmina 7 passou a levar a promessa no subtítulo — «E prometemos prazos cumpridos,
receita recuperada, fila vazia e garantia auditável» — e a nota «a medir antes e depois» passou a
listar os seis pontos que a provam: data prometida contra data real, entregas com nota fiscal,
ordens abertas sem atualização, nota de serviço por entrega, HH por etapa e etapas acima do limite
ergonómico. A lâmina 6 declara no rodapé que o **volume da premissa é conservador**. O que o HH por
skid tem de teto fica na reserva de perguntas (§14, linha 7): é um número medido, e não vai para o
ecrã.

---

## 14. A ficha do palco: cada afirmação, a premissa e a resposta

O guião pré-banca diz o que se diz; este quadro diz **o que sustenta cada frase que está escrita no
ecrã** e o que se responde se a banca apertar. É a peça que fecha as lacunas 5, 6 e 7 — e é também
a reserva dos 3 minutos de perguntas do demoday (8 min = 5 min de palco + 3 min de perguntas,
`docs/edital/regras.md`).

**Como se lê:** *afirmação* é o que o slide diz; *premissa* é o que o sustenta; *fonte* é onde
está; *resposta* é a fala de até 40 s; *armadilha* é a pergunta que apanha.

| # | Afirmação no slide | Premissa | Fonte | Resposta, se perguntarem | Armadilha |
|---|---|---|---|---|---|
| 1 | «O método de montagem não está escrito» | leitura da operação, não medição | `docs/knowledge-base/relatorio-ciclo-os.html` · `docs/pitch/narrativa-ciclo-os.md` | «É o que a leitura da operação mostra: cada etapa passa por folha, por caderno ou por conversa, e nada fica escrito onde o outro encontra.» | dizer «acho» ou «parece»: a lâmina 2 já declara a origem, e é leitura, não medição |
| 2 | «os prazos de hoje são só entrada e saída, e o papel é a fonte do registo» — **dizia-o a nota da lâmina 2; desde 03/12 já não está no ecrã** | mesma leitura | idem | «É o registo da leitura da operação.» | saiu do ecrã com S-4; fica só na fala da lâmina 3 |
| 3 | «Uma causa, três custos» | as três consequências saem da mesma causa | `docs/knowledge-base/ciclo-os-logica.md` §1 | «Padronizar resolve os três, porque os três nascem do mesmo lugar: o método não escrito.» | dizer que as três «são iguais» — são filhas da mesma causa |
| 4 | «Quatro registos, quatro lugares, nenhum ligado» | quatro fontes de informação, agora enumeradas no slide | `docs/knowledge-base/ciclo-os-logica.md` §2 | «São quatro fontes, não quatro registos oficiais — e nenhuma tem dono nem data de revisão.» | contar três: o slide antigo contava três; o novo enumera os quatro |
| 5 | «Nenhum destes males se resolve com mais software — resolvem-se com registo» | juízo do argumentário | — | «Exato: não digitalizamos o estoque nem a ergonomia. Escrevemos o método, e o registo nasce com ele.» | deixar parecer que a ferramenta resolve o problema |
| 6 | «0 → 9 etapas com registo por skid» | o roteiro de montagem tem nove etapas | `docs/solucao/resumo-solucao.md` §2.1 | «Nove etapas do roteiro; hoje não há registo em nenhuma.» | «zero» = ausência de registo, não ausência de etapa |
| 7 | «34,5 h → 23,2 h por skid · −33 %» | 1.035 min → 695 min; modelo da equipa; **e o HH por skid tem teto**: com o volume medido, 34,5 h só fecha se a equipa for maior do que a do caso base (lacuna 19) — e é por etapa que o piloto o mede | `docs/solucao/resumo-solucao.md` §2.1 · `docs/solucao/slide6-roteiro.md` | «É o nosso modelo do roteiro de montagem. A premissa está impressa no slide e medimos em 3 skids na primeira semana — por etapa, que é a leitura que fecha a conta com o volume real.» | apresentar como medido: é `[estimativa]`; e dizer que 34,5 h é o HH do futuro: é o modelo de hoje |
| 8 | «−11,3 h-homem devolvidas por skid» | a diferença entre os dois números de cima | idem | «São as mesmas 11,3 h, por skid.» | confundir h-homem com horas de relógio |
| 9 | «Cada método distinto custa uma avaliação de risco, um treinamento e uma ficha» | a relação «o custo cresce com o número de métodos» é **nossa** [inferência]; a fonte [10] sustenta a faixa de custo da má qualidade, não a relação | [10] | «O custo cresce com o número de métodos, não com o número de pedidos. Daí a conta do slide seguinte.» | citar «15–20 % das vendas»: é o benchmark, não o nosso número |
| 10 | «Zero CAPEX, zero integração proprietária, corre sem rede» | auto-suficiência medida: zero referências externas | `docs/prototipo/validation.md` §1 | «O protótipo é HTML offline, com QR e folha; o custo marginal de um skid novo é de minutos.» | dizer «zero CAPEX» quando o pacote tem R$ 2.700–4.600 — esse CAPEX é ergonomia |
| 11 | «Captura real do protótipo, a correr offline · dados sintéticos de demonstração» | a tela é real; os dados são de demonstração | `docs/pitch/capturas/produto-pauta-expedicao.png` (1160×870) | «A tela é o protótipo a correr, na etapa de expedição. Os dados são de demonstração — o que vamos medir são os 3 skids do pedido.» | **não** apresentar os dados da tela como registos da TW |
| 12 | «uma tela, cinco saídas» | o mesmo registo alimenta ordem de produção, PGR, ergonomia, qualidade e horas | `docs/solucao/resumo-solucao.md` §3 | «Cinco saídas do mesmo registo, sem integração e sem rede.» | prometer cinco integrações |
| 13 | «R$ 3.591 por mês · 79,8 h a R$ 45/h (6 skids + 2 quadros) · payback de 0,8 a 1,3 mês» | 6 skids × 11,3 h + 2 quadros × 6,0 h = 79,8 h × R$ 45/h; pacote R$ 2.700–4.600; **os 6 skids/mês são uma premissa deliberadamente conservadora**, fixada abaixo do volume medido — e o rodapé da lâmina 6 declara-o («volume conservador») | `docs/solucao/business-case.md` §2 e §4 | «Com 6 skids por mês — uma premissa conservadora, de propósito — o caso central dá R$ 3.591 e o payback de 0,8 a 1,3 mês. No pior canto da banda — R$ 30,40 a 4 skids — o pacote paga-se em menos de dois meses.» | **a premissa mais frágil é o par volume × HH, não o volume sozinho**: 6 skids é conservador, mas 34,5 h por skid tem teto (lacuna 19) |
| 14 | «R$ 508,50 por skid a R$ 45/h · banda de custo-hora R$ 30,40–53,93» + «SINAPI/Caixa 2026-BA» | R$ 45/h é premissa nossa, dentro da banda de custo-hora | [9] | «O R$ 45/h é a nossa premissa; a banda de mercado vai de R$ 30,40 a R$ 53,93, e a conclusão não muda em nenhuma célula da sensibilidade.» | apresentar R$ 45/h como se viesse da fonte: é premissa dentro da banda |
| 15 | «R$ 0 de software · pacote de R$ 2.700 a R$ 4.600» | software R$ 0 `[medido]`; implantação R$ 700–1.100 e ergonomia R$ 2.000–3.500 `[estimativa]` | `docs/solucao/business-case.md` §4 | «Zero é o software. O resto é implantação e ergonomia — CAPEX, não licença.» | deixar «R$ 0» ser lido como «grátis» |
| 16 | «o PGR recebe o registo por etapa» (NR-17 17.3.5, impresso) | a norma exige que os **resultados da avaliação ergonómica** integrem o inventário de riscos do PGR; o registo por etapa é onde esses resultados ficam (alcance, postura, carga) | [11] | «O que a NR-17 exige é que os resultados da avaliação ergonómica integrem o inventário de riscos do PGR. Alcance, postura e carga ficam registados por etapa — por isso a integração não é trabalho extra: é o registo que já está feito.» | trocar o objeto: o PGR não recebe «o registo por etapa», recebe os resultados da avaliação — e a obrigação vem da NR-17 17.3.5, não de uma frase de efeito |
| 17 | «A métrica é uma e é contável: métodos distintos antes / depois» + «O valor não é fazer mais: é a promessa auditável.» | a mesma do slide 6; a segunda frase é o eixo do valor (9.13) | `docs/solucao/business-case.md` §6 · §13.2 | «Contamos os métodos distintos antes e depois do piloto — e o valor não é fazer mais: é a promessa que passa a ser auditável.» | prometer que o número desce: é o que se mede |
| 18 | «A medir: data prometida / data real · entregas com nota fiscal · ordens abertas sem atualização · nota de serviço · HH por etapa · limite ergonómico» | são registos que o piloto produz — um por promessa (prazos, receita, fila, garantia), mais o HH por etapa e o limite ergonómico; o retrabalho saiu da lista do piloto porque fica fora da promessa principal (`docs/solucao/business-case.md` §3) e o estoque sem giro é o custo 2 da lâmina 2, que o piloto não mede; nenhum é número ainda | `docs/pitch/roteiro-pre-banca.md` §3 (lâmina 7) | «São as seis coisas que o primeiro mês passa a medir.» | dizer que já estão medidas |
| 19 | «Falar connosco: [NOME] · [E-MAIL] · [TELEFONE]» (nota da lâmina 7) + o endereço público no canto do ecrã | o contacto é a decisão 9.12, **ainda aberta** — os campos entre parênteses retos são o que falta; o endereço no canto é o repositório, público, com direitos reservados | `docs/pitch/NOTICE.md` · §13 (9.12) | «Falar connosco: [NOME] · [E-MAIL] · [TELEFONE]. E o endereço no canto é o repositório: o método, o guião e os números com as premissas.» | pedir que abram o repositório a meio da apresentação |
| 20 | «E prometemos prazos cumpridos, receita recuperada, fila vazia e garantia auditável — medidos antes e depois, em 30 dias.» (subtítulo da lâmina 7) | o eixo do valor medido: a promessa é o que ainda não é auditável (9.13); os 30 dias são o piloto | §13.2 · `docs/pitch/roteiro-pre-banca.md` §5 | «O valor não é fazer mais: é a promessa que passa a ser auditável. O piloto mede os seis pontos antes e depois.» | dizer «prometemos mais produção»: é o eixo antigo, e a medição já não o sustenta |
| 21 | «O que compra: um piloto de 30 dias com registo vivo. R$ 2.700 a R$ 4.600 no pacote, ou R$ 700 a R$ 1.100 só a implantação.» | o preço do piloto já está decidido e publicado; a conversão por escrito antes de começar é a condição do piloto (VC-20), não um extra | `docs/solucao/business-case.md` §4 e §5 · `docs/solucao/politica-de-monetizacao.md` §2 | «O preço é o de um piloto: R$ 2.700 a R$ 4.600 no pacote, ou R$ 700 a R$ 1.100 só a implantação — e a conversão por escrito antes de começar.» | vender o piloto como mensalidade: a recorrência é **por encomenda**, e o piso de equilíbrio é R$ 91,19 por skid |

**Quatro respostas que valem mais do que o slide em que estão** (o resto é leitura):

- **Ao «de onde vem o 11,3 h?»** — «Do nosso roteiro de montagem: 34,5 h hoje, 23,2 h com o método escrito,
  medidos por etapa. Está no business case com a premissa escrita, e vamos medir em 3 skids na
  primeira semana.»
- **Ao «isto é conservador face à literatura?»** — «Mais: um estudo experimental de 2026 mediu
  −44,75 % de tempo e −83,93 % de erros com instruções digitais passo-a-passo [4]. Nós estamos a
  prometer −33 % de horas-homem, sem realidade aumentada e sem amostra treinada.» — *é o teto
  experimental, não o nosso número* [4].
- **Ao «e se o volume for outro?»** — «A sensibilidade está calculada para 4 a 10 skids por mês e
  para toda a banda de custo-hora: em nenhuma célula o payback passa de dois meses. E se o ritmo
  real for superior ao teto da sensibilidade, o caso só fica melhor — a restrição que sobra é o HH
  por skid, e é isso que os 3 skids vão medir.» [9]
- **Ao «porquê 6 skids e não o ritmo real?»** — «Porque é uma premissa conservadora, de propósito: o
  caso base está abaixo do volume real, e por isso o número que mostramos é o piso, não o tecto. O
  que medimos na primeira semana é o HH por etapa — que é a premissa com teto (lacuna 19).»

---

## 15. O que a reformulação do deck mudou no diagnóstico

O §5 audita as lâminas do deck **antes** da reformulação. Com o deck reformulado (03/12/2026) esse
diagnóstico envelheceu: a maior parte dos problemas já não existe. Esta secção é o **rebaseline** —
o que está fechado, o que ficou a meio e o que a reformulação criou.

### 15.1 Os quinze problemas do §5.14, um a um

| # (do §5.14) | Problema | Estado em 03/12/2026 | O que ficou |
|---|---|---|---|
| 5 | lâmina «O protótipo» sem ecrã | **fechado** | `capturas/produto-pauta-expedicao.png`, 1160×870, com legenda honesta «dados sintéticos de demonstração» |
| 6 | pseudo-fórmula `∝` | **fechado** | «O custo não é o pedido: é o método.» |
| 3 | o número «quatro» sem quatro | **fechado** | os quatro enumerados: Papel, Caderno, Planilha isolada, E-mail |
| 6 | 226 palavras num slide de 73 | **fechado** | a lâmina 6 tem hoje um herói, três números de apoio e uma frase de mecanismo |
| 1 | subtítulo rouba a lâmina 2 | **fechado** | o subtítulo ficou na causa; o que sobrou é a nota (N1) |
| 7 | ausência de condição de saída | **fechado** | «se o montador não marcar sozinho, o piloto para» |
| 6 | números a 32 px | **fechado** | herói a 64 px (`.heroi b`), apoio a 28 px (`.num b`) |
| 3 e 4 | premissas e notas a 12–14 px | **fechado** | o mínimo de conteúdo no palco é agora 20 px (`.nota`, `.rotulo`, `.kpi .prem`, `.num span`) |
| 2–6 | mesma gramática cinco vezes | **fechado** | a lâmina 2 tem desenho próprio (diagrama em CSS) e a lâmina 5 tem ecrã real; em 03/12/2026 a lâmina 4 deixou de ser gémeas da 3: uma figura e a banda do KPI a toda a largura (§17) |
| 1 | ecrã morto na capa | **fechado** | capa gráfica com brilho radial e círculo de marca |
| 6 | pacote só com o tecto | **fechado** | «R$ 0 de software · pacote de R$ 2.700 a R$ 4.600», com a banda impressa |
| 6 | «−33 %» sem ligação ao KPI do slide 4 | **fechado** | o KPI está no slide 4 (34,5 → 23,2 h) |
| todos | laranja em 7 de 7 lâminas | **fechado** | o laranja ficou nos três papéis que lhe cabem — a marca no título, o dado nosso, a luz do registo medido — e saiu do título de três lâminas (a dor, o hoje, o valor). O kicker deixou de repetir o título da lâmina e passou a dizer o bloco do pitch (§17) |
| 7 | «contacto» sem contacto | **aberto** | a lâmina 7 dá o repositório, não a pessoa (§9.12) |
| 1–7 | nenhum slide para o critério III | **fechado (absorvido)** | a lâmina 7 é «Critérios V e III» |

**Treze fechados, nenhum a meio, dois abertos.** O §5.14 previa que «sete das correções de
gravidade alta ou média-alta são de uma linha» — foi o que aconteceu. [observado]

### 15.2 O que a reformulação criou

| # | Problema novo | Gravidade | Custo | Porquê |
|---|---|---|---|---|
| **N1** | a nota da lâmina 2 diz o diagnóstico da lâmina 3 | média | baixo (1 linha) | «Origem do diagnóstico: leitura da operação — os prazos de hoje são só entrada e saída, e o papel é a fonte do registo» está a 20 px na lâmina 2 (`.nota`) e é exactamente o argumento da lâmina 3: o §5.8 reincidente, com outra forma. **Fechado em 03/12/2026** (S-4): a nota ficou em «Origem do diagnóstico: leitura da operação.» |
| **N2** | «passaporte digital de SST, requisito da norma» | média | baixo (1 frase) | a norma não exige um passaporte digital [11]: o que exige é que a avaliação ergonómica **integre o inventário de riscos do PGR** (NR-17 17.3.5) e que o gerenciamento de riscos exista como PGR (NR-01 1.5.3.1). A frase atribui à norma um requisito que é conceito do produto — e é a única afirmação normativa do deck sem citação. **Fechado em 03/12/2026** (S-3): o ecrã passou a «o PGR recebe o registo por etapa», com o NR-17 17.3.5 impresso |
| **N3** | o par antes/depois repete-se no insert | média | baixo (1 frase) | a lâmina 3 mostra BN-03/BN-07 e a lâmina 4 mostra BN-06/BN-04 — os mesmos quadros que o insert de 25 s vai rodar por baixo da fala da lâmina 3. O insert passa a ser redundante com o ecrã. **Fechado em 03/12/2026** (S-5, opção c): a lâmina 3 e a lâmina 4 deixaram de levar quadros do insert — levam `nano-B1`/`nano-E2` e `nano-B3`. Nenhum dos seis quadros do insert está no ecrã: o insert serve o arco, o ecrã serve o argumento. [observado] |
| **N4** | a ressalva `[estimativa]` aparece duas vezes | baixa | baixo (1 linha) | lâminas 4 e 6 repetem «[estimativa] · medimos em 3 skids na primeira semana». Repetida, a ressalva deixa de parecer cuidado e passa a parecer que o pitch é tudo estimativa. **Fechado em 03/12/2026**: a ressalva da lâmina 6 passou a «[estimativa] · volume conservador: o piso, não o tecto» e a da lâmina 4 ficou com a premissa do tempo-padrão. As duas ressalvas dizem agora coisas diferentes. [observado] |
| **N5** | a lâmina 7 fecha com uma URL longa | baixa | baixo (1 linha) | convida à leitura durante o palco, e ninguém escreve um endereço de 60 caracteres. **Fechado em 03/12/2026**: o endereço público saiu do corpo da lâmina 7 e passou para uma etiqueta no canto do ecrã, fora do fluxo de leitura; o fecho do guião diz onde está. [observado] |

---

## 16. As sugestões que faltavam

Onze acções, ordenadas pelo que compram por hora. As cinco primeiras são de hoje — **quatro já estão executadas** (S-3, S-4, S-5 e S-6, em 03/12/2026) — e a última (S-11) foi criada pela medição da operação, e também já está executada.

| # | Sugestão | Custo | O que compra | Onde | Estado |
|---|---|---|---|---|
| **S-1** | **A reserva dos 3 minutos**: as seis perguntas mais prováveis, uma por critério, com a resposta escrita de até 40 s | 2 h de escrita | o demoday é 8 min = 5 + 3 (`docs/edital/regras.md`); o guião ocupa 4:00 e os três minutos de pergunta estão hoje sem guião escrito | §14 | aberta |
| **S-2** | **O ensaio cronometrado, três vezes**: tabela de tempos por lâmina, registada aqui | 30 min | fecha a lacuna 9: ninguém mediu o deck contra o guião | este documento | aberta |
| **S-3** | **Imprimir a fonte de dois números**: a banda de custo [9] e a frase da norma [11] | 2 linhas, 20 px | fecha a lacuna 5 e o N2; tira a banca da posição de «de onde vem isto?» | lâmina 6 | **executada em 03/12** |
| **S-4** | **Cortar a nota da lâmina 2** (ou reduzi-la a «Origem: leitura da operação») | 1 linha | fecha o N1 e devolve à lâmina 3 o seu argumento | lâmina 2 | **executada em 03/12** |
| **S-5** | **Decidir o que o insert de 25 s faz**, agora que o par antes/depois está no ecrã: (a) muda de lâmina; (b) sai e a fala ganha 25 s; (c) fica e o par deixa de se repetir | 1 frase | fecha o N3 | guião pré-banca §4 | **executada em 03/12** — opção (c): o insert fica, o par deixou de se repetir |
| **S-6** | **A reserva do critério III**: uma captura das figuras 3D e duas frases | 1 h | o critério III (20 % da nota) está sem lâmina e sem resposta preparada | §14 | **executada em 03/12** — a reserva do kit Anatomy no fim do deck (`docs/pitch/deck.html`): as seis peças, peça a peça, com o papel de cada uma escrito |
| **S-7** | **O contacto na lâmina 7** | 1 linha | fecha o problema «contacto sem contacto» | lâmina 7 | aberta |
| **S-8** | **Três ecrãs para a demonstração**: o ficheiro de método, o protótipo a correr, o esquema do registo | 1 h | a URL do slide 7 só serve se alguém souber o que abrir | guião da demo | aberta |
| **S-9** | **Uma folha para a banca**: a figura S6 e o business case em A4 | meio dia | a banca lê melhor do que ouve, e a folha sobrevive ao fim do tempo | pasta do evento | aberta |
| **S-10** | **Guardar o eixo B**: as figuras S1, S2 e S6 já são o rascunho do deck do eixo B | baixo | o pitch de 4 min de hoje não tem o número de administração; o eixo B fica pronto para quando esse número existir | §9.11 | aberta |
| **S-11** | **Rebasear o eixo do valor na lâmina 7**: o pedido passa de volume e custo («3–5 skids, 30 min») para promessa cumprível (prazos cumpridos, receita recuperada, fila vazia, garantia auditável), e a premissa impressa da lâmina 6 passa a declarar o volume conservador | meio dia (fala da lâmina 7 + premissa impressa + guião) | fecha a lacuna 20 e a decisão 9.13: o pitch passa a prometer o que a medição sustenta, e a premissa conservadora deixa de ser um número solto | lâmina 7 · guião pré-banca §5 · §14 | **executada em 03/12** (9.13 fechada: promessa cumprível) |
| **S-12 (nova)** | **O fecho como conclusão**: a lâmina 7 ganha o que compra (preço do piloto e conversão escrita), o contacto, e os 40 segundos que respondem a «Aceitam o trabalho?» — com o texto pronto a colar, as duas alternativas mais curtas e a reserva (escada de preço, limiares, curva) | meio dia (ecrã + fala + reserva) | fecha o buraco do gatilho: a pergunta final do pitch não tinha resposta em nenhuma camada | lâmina 7 · guião pré-banca §3 e §5 · §14 | **executada em 03/12** (`docs/pitch/fecho-conclusao.md`; ecrã, fala de 43 s e reserva) |
| **S-13** | **A customização do mood board**: os tokens do deck passam a ser os do mood board, a grelha de fundo é laranja, o brilho da capa também, o kicker diz o bloco do pitch, o subtítulo não passa de 14 palavras, o laranja sai de três títulos (Regra C) e nenhuma legenda fica por cima de uma imagem | meio dia (CSS, texto e render conferido) | o deck passa a ser o mesmo registo visual que o mood board descreve, e a auditoria do §15 fecha os dois «parciais» e o N3, N4 e N5 | deck · guião pré-banca §4 | **executada em 03/12** |

**A folha da banca não leva a figura S2.** O contexto de mercado foi excluído do palco (§9.4) e a
fonte primária do SEBRAE continua inacessível (lacuna 7): um número que não entra no slide não deve
entrar na folha, onde a banca o leria sem a ressalva que o acompanha no palco.

**A ordem não é arbitrária: é o que tem prazo.** S-3, S-4, S-5 e S-6 estão feitas; S-1 e S-2 fecham-se antes das 08h de hoje; S-7 a S-10
são para depois da pré-banca. E S-9 é a única que vale a pena fazer se não houver tempo para mais
nada: é o que fica na mão da banca. [inferência]

**A S-6 está executada (03/12/2026)**: o critério III tem resposta escrita no fim do deck — a
**reserva do kit Anatomy**, uma página fora do ecrã com as seis peças do kit, cada uma com o seu
papel (cinco produto da equipa, uma de um terceiro). Não custa uma das sete lâminas nem uma
palavra do orçamento de 4:00: a reserva lê-se, não se fala. [observado]

**S-11 está executada (03/12/2026)**: a lâmina 7 promete prazos, receita, fila e garantia, e mede-os
antes e depois; a lâmina 6 declara o volume conservador no rodapé. O guião fecha em promessa
cumprida — e a condição de saída continua a ser a última frase. O que ficou de fora do ecrã, por ser
número medido, é o teto do HH por skid: esse responde-se na reserva (§14, linha 7).

**S-13 está executada (03/12/2026)**: os tokens do mood board, a grelha laranja, o kicker do bloco do pitch e as legendas fora da imagem já estão no deck; o portão pré-banca continua a passar. As três divergências que ficam — duas de título e uma de escala — estão no §17.

---

## 17. O que o deck ficou a dever ao mood board

A customização de 03/12/2026 leva o deck a seguir o mood board em quase tudo (§02, §03, §06, §08 e §09).
Ficam três divergências, todas do mesmo tipo: **o mood board descreve uma peça de 1180 px de
largura e o deck é um slide de 1920×1080 projetado numa sala escura.** Onde as duas escalas se
contradizem, o portão pré-banca e a leitura em palco mandam. [observado + inferência]

| Regra do mood board | O que o deck faz | Porquê |
|---|---|---|
| §03 «título nunca em duas linhas» | os títulos das lâminas 3, 5 e 6 ocupam duas linhas | o portão fixa o herói a 64 px e o apoio a 28 px; a 62 px, um título de 45 caracteres não cabe numa coluna de 960 px sem reescrever o argumento. A frase em destaque é colada com `&nbsp;`, para nunca partir a meio |
| §03 «T · 44/48 · 700, máximo 5 palavras» (abertura) | o título da capa tem 6 palavras | o título é o mesmo que a fala abre; trocá-lo dessincroniza o guião. **Fica como está, registado aqui** |
| §03 «B · 17/26 · 500» (corpo) | o corpo do deck é a 21 px | o portão proíbe qualquer texto abaixo de 20 px: a ressalva que protege a equipa tem de se ler no projector |

As três são de escrita, não de desenho: reescrever os títulos muda o que a banca ouve e o que fica
registado na ficha do palco (§14). Ficam registadas aqui, e a decisão de as mudar é do dono (§9).

---

## Sources

**As medições da operação não têm fonte pública.** O registo (data de corte 03/12/2026) vive no
repositório privado do desafio (`tw-automacao-desafio`), com os números; neste documento entra
**a forma** — premissa conservadora, teto de dimensionamento, eixo do valor — e nunca o valor
medido. [observado]

1. Ipea / NIC.br — Kubota, L. C. e Rosa, M. B., «Adoção de tecnologias da Indústria 4.0 por empresas
   brasileiras», cap. 3 de *Digitalização e tecnologias da informação e comunicação: oportunidades e
   desafios para o Brasil*, Ipea/CEPAL, 2024, ISBN 9786556350660, DOI 10.38116/9786556350660cap3.
   https://repositorio.ipea.gov.br/bitstream/11058/12758/5/Digitalizacao_e_tecnologias_Capitulo_3.pdf
   (acesso 02/12/2026) — [observado] TIC Empresas 2021, 4.064 entrevistas; tabela 1 e tabela 2.
2. Auburn University, ICAMS — Yarbrough, A. C.; Peters, C.; Harris, G. A., *Smart Manufacturing
   Adoption Study 2023*, Technical Report 23-01, 12/12/2023.
   https://eng.auburn.edu/icams/files/Smart-Manufacturing-Study.pdf (acesso 02/12/2026) —
   [observado] barreiras dominantes: falta de consciência e falta de caso de negócio.
3. SEBRAE, com dados do Gartner Group — relato em
   https://meuholerite.meirafernandes.com.br/noticia/8947/mes-76-nao-possuem-nenhum-sistema-para-a-gestao-dos-negocios
   e https://www.nuvemerp.com.br/maioria-das-pequenas-empresas-ainda-nao-utilizam-software-de-gestao/
   (acesso 02/12/2026) — [observado] 76 % das PMEs sem sistema de gestão; 15 % em papel; entre as
   informatizadas, 61 % em planilhas. Fonte primária do SEBRAE não acessível na data; registado
   como relato de terceiro (§12, lacuna 7).
4. Ivan, J.; Baron, C.; Mikita, P. — *Appl. Sci.* 2026, 16(13):6442, doi:10.3390/app16136442 —
   ancorado em `docs/solucao/business-case.md` §1 (E2): instruções digitais passo-a-passo, tempo
   −44,75 %, erros −83,93 %, pedidos de ajuda 58 % → 2 %.
5. Siemens — *The True Cost of Downtime 2024*.
   https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/tcod-2024_original.pdf
   (acesso 02/12/2026) — [observado] contexto de sector, não aplicável a uma ME de montagem.
6. CNI — Panorama da Pequena Indústria, julho a setembro de 2026, p. 4.
   https://static.portaldaindustria.com.br/media/filer_public/f6/75/f675854c-7297-489b-8321-146160d423ef/panorama_da_pequena_industria_jul-set2026.pdf#page=4
   (acesso 02/12/2026) — [observado] 26,2 % de falta ou alto custo de matéria-prima e 23,7 % de
   falta ou alto custo de mão de obra qualificada, entre pequenas indústrias de transformação
   consultadas no 3.º trimestre de 2026; cada empresa podia indicar até três problemas, pelo
   que os grupos se sobrepõem.
7. IBGE — PIA-Empresa 2022, tabela 4.1.1.2, grupos CNAE 28.1 e 27.3.
   https://anuario.ibge.gov.br/images/aeb/2024/s4/2_pdf/s4t1102.pdf#page=4 (acesso 02/12/2026) —
   [observado] 2.227 unidades industriais em dois grupos adjacentes: 1.155 em motores, bombas,
   compressores e equipamentos de transmissão, e 1.072 em equipamentos para distribuição e
   controlo de energia eléctrica. É uma referência de escala setorial — não a contagem de
   empresas de montagem sob encomenda.
8. Repositório, para as peças internas citadas: `docs/pitch/deck.html` ·
   `docs/pitch/roteiro-4min.md` · `docs/pitch/narrativa-ciclo-os.md` ·
   `docs/pitch/README.md` · `docs/pitch/figura-s1.html` · `docs/pitch/figura-s2.html` ·
   `docs/pitch/figura-s6.html` · `docs/pitch/b-roll-pauta-5min.html` · `docs/pitch/frames-nano-banana.md` ·
   `docs/pitch/scenarios.md` · `docs/knowledge-base/ciclo-os-logica.html` ·
   `docs/knowledge-base/artifact-design-system.md` · `docs/artifacts/produto-pauta.html` ·
   `docs/solucao/business-case.md` · `docs/solucao/slide6-roteiro.md` · `docs/solucao/mercado-e-crescimento.md` ·
   `docs/solucao/viabilidade-economica.md` · `docs/solucao/observabilidade.md` ·
   `docs/edital/avaliacao.md` · `docs/edital/backlog.md` · `docs/panorama/mood-board.html` ·
   `docs/solucao/resumo-sinal.md` · `docs/solucao/sinal-pitch.pdf` · `docs/solucao/requisitos-pcp.md` ·
   `docs/pesquisa/simulacao-fabrica-gestao.md` · `apps/pcp/` · `scripts/fatiar-videos.mjs` ·
   `docs/pitch/roteiro-pre-banca.md` · `docs/pitch/capturas/produto-pauta-expedicao.png` ·
   `docs/prototipo/validation.md` · `docs/pesquisa/normas-sst-ergonomia-qualidade.md` ·
   `README.md` · `AGENTS.md`.

9. SINAPI/Caixa — tabela de encargos 2026-BA e composições 100307 (montador de eletroeletrônicos) e
   88279 (montador eletromecânico), via Calculadora de Construção —
   https://calculadoradeconstrucao.com.br/mao-de-obra/montador-de-eletroeletronicos/ba ·
   https://calculadoradeconstrucao.com.br/mao-de-obra/montador-de-eletromecanico/ba
   (acesso 30/11/2026) — [observado] banda de custo-hora de montador na Bahia: R$ 30,40/h a
   R$ 53,93/h. A premissa interna de R$ 45/h fica dentro da banda; ancorada em
   `docs/solucao/business-case.md` §1 (E1).
10. ASQ — Cost of Quality; regra dos 15–20 % das vendas via Smith, R., *The Real Cost of Poor
    Quality*, ReliaMag, 09/2026 (cita a ASQ e o ASQE 2025 Insights on Excellence Cost of Quality
    Report) — https://reliamag.com/articles/cost-of-poor-quality-scrap-rework-returns ·
    https://asq.org/quality-resources/cost-of-quality (acesso 30/11/2026) — [observado] o custo de
    conformidade. É a base da faixa de custo com que a **[inferência]** «o custo cresce com o
    número de métodos distintos» é comparada — a fonte não sustenta a relação.
11. NR-17 — Ergonomia, texto vigente (redação da Portaria MTP nº 423/2021, com alterações até à
    Portaria MTP nº 4.219/2022) —
    https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-17-atualizada-2023.pdf
    · NR-01 — Disposições Gerais e Gerenciamento de Riscos Ocupacionais (Portaria MTE nº 1.419/2024
    e nº 765/2025) —
    https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-01-atualizada-2025-i-1.pdf
    (ambas acessadas em 30/11/2026, via `docs/pesquisa/normas-sst-ergonomia-qualidade.md`) —
    [observado] NR-17 17.3.5: os resultados da avaliação preliminar **integram o inventário de
    riscos do PGR**; NR-01 1.5.3.1: o gerenciamento de riscos «deve constituir um PGR». **Nenhuma
    das duas exige um «passaporte digital»** — essa formulação é conceito do produto.
*Marcas de coleta: [observado] = verificado no repositório ou na fonte em 02/12 e 03/12/2026;
[inferência] = juízo nosso, arguido e contestável; [LACUNA] = o que falta e de quem é a falta.*
