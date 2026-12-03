# Progresso do Projeto — registro datado

> Convenção: entradas curtas e factuais com evidência (commit/PR/arquivo). **Append-only** —
> nunca reescrever passado; acrescentar. Estado corrente das trilhas mora no `README.md`
> (Status) e no `docs/edital/backlog.md`; esta página é a linha do tempo.
> Sigilo 5.1.f: nada de conteúdo do brief da TW aqui — só referências a caminhos.

## 2026-11-29 — Fundação
- Repo criado, scaffold com CI e gate de segredos (commits iniciais; CI consolidado depois no PR #9).
- Dossiê de arquitetura de interoperabilidade (38 fontes, citações verificadas).

## 2026-11-30 (manhã) — Edital digerido
- Dossiê da patrocinadora (17 fontes) + panorama de direções.
- **13:44** — Digestão do Regulamento (`GJUR26006685`, 12 págs): `regras.md`, `avaliacao.md`,
  `backlog.md` (B1–B8), `submissao.md` — Passos 0–4 do `PROCEDIMENTO.md`. Fundida em `main`
  via PR #1 (squash `89e37a7`).

## 2026-11-30 (início da noite) — Validação canónica do digest
- PDF canónico do regulamento ingerido: `docs/edital/originals/edital-senai-gp-inovacao-2026-GJUR26006685.pdf`
  (fora do git). SHA-256 `75c53ec1b3b5c00f634b04e810f4984eeb0755f0cc483c7defa04f17268c85d7`,
  byte-idêntico ao arquivo usado na digestão.
- Re-extração independente (pdfplumber; 12 págs, sem criptografia, camada de texto nativa)
  confirmou **todas** as âncoras do digest: elegibilidade/Termo 16–17 (4.1, p. 6); líder 5.1.d
  e sigilo 5.1.f (p. 7); entregáveis (6.e) e demoday 8 min = 5+3 (6.f, p. 8); cronograma
  (p. 9: fim inscrição 25/11, equipes 27/11, largada 30/11, pré-banca 03/12 8h, demoday 03/12 14h);
  desempate V→IV (p. 9); cessão de PI (item 10, p. 11). **Nenhuma divergência.**
  O edital não declara pesos: 5 critérios × 1–5 pts.

## 2026-11-30 (noite) — Frente larga (PRs #10–#32)
- Desafio assimilado e consolidado no repo privado (base estratégica, ideação, nome da
  escuderia **CADEIA**, solução **PAUTA**); protótipo validado em browser; dossiês de
  normas de SST/ergonomia/qualidade e de prototipagem (LingBot-Map, medido em RTX 4060 8 GB).
- Repo **privado** como fonte única; material derivado do brief marcado para remoção antes de
  qualquer re-publicação (regra no `AGENTS.md`); fluxo de task atómica com papéis Codex.
- Backlog: **B1, B2, B2b concluídos** (estado registrado no `docs/edital/backlog.md`).

## 2026-11-30 (madrugada de 01/12) — B5: business case com âncoras
- `docs/solucao/business-case.md` criado (task `task/b5-business-case`): âncoras externas verificadas
  uma a uma — SINAPI/Caixa 2026-BA (R$ 30,40–53,93/h montador, bandas E1), MDPI *Appl. Sci.* 2026
  16(13):6442 (−44,75% tempo, −83,93% erros, instruções digitais), regra ASQ 15–20% COPQ,
  ABB/Sapio 2023 (87% por contratos por resultado).
- Bloco B **rebased** conforme exigido pelo `resumo-solucao.md` §3: R$ 78–155/skid (era 125–440).
- Sensibilidade 3×4 e payback 0,8–1,3 mês calculados em código (caso central R$ 3.591/mês bate com
  o ~R$ 3.600 do resumo — consistência interna confirmada).
- Backlog: B5 marcado concluído.

## 2026-11-30 (noite) — B7: pré-rodada do checklist de submissão
- `submissao.md` ganhou "Estado da pré-rodada": 4 linhas ✅ com evidência (sigilo medido:
  repo PRIVATE via API + Pages **404 anônimo**; protótipo validado; gate de segredos verde
  em PRs #1–#34), linhas ⏳ da véspera e 🔴 das decisões do dono (líder/Termo não registrados).
- **Descoberta da pré-rodada**: voltar o repo a público reativa o Pages com o `gh-pages`
  antigo — a regra de pré-publicação do AGENTS.md deve cobrir o branch/site, não só o `main`.
- `docs/solucao/slide6-roteiro.md`: números do case em 4 blocos + fala de 40 s + Q&A armado
  com as fontes (E1–E4) — alimenta critério V, o desempate.

## 2026-12-01 (madrugada) — b-roll do pitch em vídeo: batch 1 pronto, **não submetido**
- `docs/pitch/b-roll-pauta-5min.md` + `docs/pitch/b-roll-pauta-5min.html` + 10 quadros hiper-realistas
  (PR #51): o insert de 45 s do slide 3, com stings, guardrails 5.1.f e os prompts de imagem.
- `docs/pitch/video-plano.md` (PR #63): a cota de **3 vídeos** compra **3 clips × 15 s = 45 s** — o
  insert inteiro. Cada clip é um *take* contínuo em modo **first-frame image-to-video** ancorado num
  quadro já existente (`docs/pitch/frames/`), sem geração de imagem extra. **9 prompts I2VA** prontos:
  batch 1 (V1 chão · V2 dado vivo · V3 show-up), batch 2 (V4 escritório · V5 diagnóstico · V6 poka-yoke),
  batch 3 (V7 capacidade · V8 laudo · V9 cadeia de valor), batch 4 = takes alternativos.
- Pre-flight dos quadros-âncora: **válido** (16:9; 5472×3072 e 2688×1536; 0,7–4,5 MB). Schema vivo do
  Connector lido antes de qualquer submissão; H3 exige `duration` 4–15 e `resolution` `768P`/`2K`.
- **Decisão do dono: não submeter agora.** A cota fica intacta; o batch 1 fica pronto para sair quando a
  cota repor (as âncoras serão recarregadas na altura — o upload é grátis). Nenhum vídeo foi gerado,
  nenhuma cobrança ocorreu.

## 2026-12-01 (tarde) — Repositório público, material do cliente fora da árvore

- Decisão do dono: o repositório passa a **público**, com **direitos reservados** (sem licença
  open-source), e **todos os artefactos** passam a ser publicados — excepto o panorama
  (direcção de arte e fotografias da fábrica), que fica de fora por decisão do dono.
- O material do cliente — brief, guião da visita, engenharia reversa do negócio, evidência da
  operação, dossiês do cliente e panorama — saiu da árvore e vive em `docs/privado/arquivo/`
  (fora do git). Portão novo em `validate-repo.yml` impede a volta.
- O pitch (deck de 7 slides, guia, aviso, b-roll, landing e composição 3D, plano de batches)
  foi publicado e saneado: os artefactos que chegaram do `main` trouxeram spec interna da
  bancada, códigos de registo e o nome de uma pessoa — foram substituídos por catálogo
  público ou ficaram de fora.
- Contrato de publicação reescrito (`docs/prototipo/publicacao.md`), pacote de entrega
  reconstruído (16 entradas, sem o dossiê do cliente) e portões corrigidos: o do protótipo já
  não exige o brief, o manifesto já não tem ordens repetidas e o índice foi reemitido.

## 2026-12-01 — Animatic do insert: 24 s com locução PT-BR (PR #70)
- `docs/pitch/video-story.md` + `docs/pitch/video-story/` (PR #70): o insert do slide 3 em 4 beats de 6 s
  (chão → a peça que falta → o dado vivo → o skid herói), com locução PT-BR sintetizada, legendas queimadas
  e `.srt`, montado a partir dos 10 quadros que já existiam.
- **É um animatic, não vídeo gerado por IA**: stills com movimento Ken Burns (ffmpeg 9.0.1). Medido:
  24,000 s, 1920×1080, H.264, AAC estéreo 48 kHz, −16,5 LUFS; falas de 4,88 / 5,07 / 5,12 / 5,41 s,
  todas dentro do slot de 6 s.
- **Motivo:** a cota de vídeo do Bailian esgotou (429 `Throttling.AllocationQuota`, repõe 23/12) e a cota
  de 3 vídeos do MiniMax continua reservada para o batch H3 2K. O animatic fixa corte, locução e legendas
  sem gastar nada, e cada clip real substitui o still no mesmo ponto de corte.
- **Correção de honestidade:** a fala 03 dizia «tempo real» (erro n.º 2 do pitch) e foi re-sintetizada
  para «mede o tempo de cada etapa».
- 4 prompts I2VA por segmento prontos para quando a cota repor; índice com 2 nós novos e o grafo reemitido.

## 2026-12-01 — Filme real do insert: 3 clipes Hailuo-2.3, 18 s (PR #76)
- `docs/pitch/video-story/`: o insert em **vídeo gerado por IA** — 3 clipes de 6 s com movimento de
  câmara real, ancorados em BN-01 (chão), BN-06 (dado vivo) e BN-10 (skid herói), montados num filme
  de **18,000 s** (1920×1080, 25 fps, H.264, AAC estéreo 48 kHz, −16,5 LUFS) com a locução PT-BR e
  legendas com tempos medidos.
- **Via:** MiniMax-Hailuo-2.3 (first-frame, 1080P, 6 s) — a única que o Token Plan legado paga.
  Medido: o H3 custa 1950 créd. (2K/15 s), 1200 (768P/15 s) e 480 (768P/6 s), todos recusados com 402
  (o limite restante está abaixo de 480); o Bailian devolve 429 até 23/12.
- O animatic de 24 s (4 beats, stills + Ken Burns) fica como fallback e como registo do corte
  completo — inclui o beat «a peça que falta» (BN-03), que o filme de 3 beats deixa de fora.
- `montar-film.ps1` monta o filme: normaliza (1920×1080, 25 fps, 6 s exactos), concatena, mistura
  a locução + room tone e queima as legendas.

## 2026-12-01 — Mood board e wireframe republicados, em versão curada
- Decisão do dono: as duas peças de design voltam a ser públicas, nos seus endereços
  próprios (`/direccao-visual.html` e `/wireframe.html`), indexadas no catálogo do site
  com a respetiva linha de media.
- **Cópia curada, não verbatim**: a original continua em `docs/privado/arquivo/` (fora do
  git). A pública não leva razão social, CNPJ, domínio, cidade nem a infraestrutura da
  equipa; um portão novo no CI falha se algum desses voltar a aparecer.
- A direção de arte (`panorama.html`) **continua fora** — não foi republicada.
- Os 6 frames de referência do mood board (8,8 MB) acompanham a peça pública.

## 2026-12-01 — A série de rotinas do cliente: 21 frames, o catálogo de cenários e as specs de vídeo (PR #81)

- `docs/pitch/scenarios.md`: o catálogo de **21 cenários** em 5 séries — a fábrica e a linha, a rotina do
  cliente, o produto e o serviço, a decisão de negócio e a promessa — com o momento visual de cada um,
  os perfis de cliente e o que a TW entrega (skid, retrofit, comissionamento, PAUTA).
- `docs/pitch/frames/`: **21 frames** de 2720×1536 gerados por IA, com a rotina a sério do turno (o briefing,
  a paragem, a calibração, a peça que falta, a receção, o comissionamento, a auditoria, o retrabalho).
  São **imagens sintéticas**: nunca filmagem numa unidade do cliente.
- `docs/pitch/frames-nano-banana.md`: a biblioteca de prompts — a receita de estilo, os 21 prompts copiáveis
  e os pedidos prontos a submeter. `docs/pitch/nano-banana/` guarda os pedidos e os **recibos** (o `node_id`
  de cada imagem). Medido: 21 pedidos, 21 imagens, 0 falhas de conteúdo, 1 falha de limite (429) repetida.
- `docs/pitch/dreamina-video.md`: as specs da via **Dreamina** (Seedance) com few-shot prompting — modelos,
  durações, custo publicado, controlo de câmara — e as **3 cenas de vídeo** novas, prontas a colar, fora do
  storyboard dos slides e fora dos 3 beats do filme de 18 s.
- Índice: 5 nós novos e 8 arestas declaradas; grafo reemitido (53 nós, 39 arestas, 41/41 documentos).
## 2026-12-01 — Estudo de viabilidade económica da PAUTA a 60 meses (PR #82)

- **A pergunta**: o stakeholder da operação afirmou que não há orçamento suficiente para
  investir em robótica e automação. O estudo responde com aritmética: caso base com
  **VPL de R$ 14.233,31** a 60 meses, **payback de 2,0 meses** (descontado, 2,5) e
  probabilidade de VPL positivo de **1,0** em 10.000 simulações, com um investimento
  inicial de **R$ 3.650**.
- **O que o estudo corrige**: o payback de 0,8 a 1,3 meses do business case era um
  *tecto* (adoção plena, sem custo marginal e sem sustentação). Com a rampa de
  adopção de 5 meses, o custo marginal por skid e os **R$ 180 por mês de sustentação
  do programa** — uma linha que o business case não contava — o número defensável é
  **2,0 meses**. A conclusão não muda; o número muda.
- **A resposta à objeção**: a célula robotizada de solda (R$ 280.000) só se paga a
  partir de **23 skids/mês**, e o tecto físico da operação é 12. O que liberta
  capacidade é o método: as mesmas 285,6 horas por mês levam a operação de **8 para
  12 skids por mês**, mais 50% de produção sem contratar.
- **As peças**: `docs/solucao/lean-canvas-pauta.md` (nove blocos e 28 requisitos
  `VC-xx`, família nova) · `docs/solucao/viabilidade-economica.md` (o estudo) ·
  `docs/solucao/blueprint-cadeia.md` (o dinheiro em cada um dos seis elos da cadeia) ·
  `docs/solucao/modelo/` (premissas com selo, motor, resultados e testes).
- **O portão novo**: `validate-viabilidade.yml` verifica que o modelo é reprodutível e
  que **os 63 números citados no estudo batem com o modelo** — se as premissas mudarem
  e o estudo não mudar com elas, o CI falha.
- **Sigilo**: o cliente âncora é modelado pelo papel que exerce; a identificação não é
  versionada (5.1.f).
- **Em aberto**: M1 (cronometragem real do roteiro de 9 etapas) é a maior lacuna — os
  34,5 h são modelo, não medição. M2 (o preço do skid) é o que converte a capacidade
  liberada em receita.


## 2026-12-01 — O segundo filme do insert preparado: corte em JSON, locução e specs a 1080p (PR #83)

- `docs/pitch/video-story/montar-film.ps1` passou a ler o **corte** de um ficheiro JSON, e há um corte
  por filme: `corte-hailuo.json` (o que já está no `main`) e `corte-dreamina.json` (os 3 clipes
  DV-01 a DV-03). Sem argumento monta o do Hailuo; com `-Corte` monta o outro.
- **Prova de que o refactor não mexeu no filme existente:** com o corte do Hailuo, o script
  reproduz o stream de vídeo, o film legendado e o SRT **byte a byte** face ao que está commitado
  (`framemd5` do stream e comparação de bytes do `.srt`).
- `docs/pitch/video-story/output/vo-DV1..03.mp3`: a locução dos 3 beats novos (Matrix TTS, voz
  `Portuguese_Narrator`), 5,15 / 5,41 / 5,76 s — todas dentro do slot de 6 s (a primeira versão dava
  6,83 / 8,61 / 7,88 s e foi encurtada duas vezes). `narracao-dv.json` guarda os `node_id`.
- `docs/pitch/dreamina-video.md`: as 3 cenas passam a **1080p** (o filme é 1920×1080, como o outro) e
  cada cena tem o URL público da imagem de referência, para a geração manual.
- **Falta:** os 3 clipes. A Dreamina não tem via programática (sem connector, sem chave
  Ark/Volcengine), por isso a geração é manual; quando os MP4s chegarem, um comando monta o filme.

## 2026-12-01 — Correcção da taxa de desconto do modelo (PR #84)

- **O que estava errado**: o motor aplicava a premissa `hurdle_base` (18% **a.a.**) ao
  fluxo de caixa **mensal** como se fosse uma taxa mensal — o programa era descontado a
  18% ao mês (~545% ao ano), contra a própria premissa e contra o que o texto do
  estudo descreve.
- **O efeito**: o VPL do caso base saía **12× menor** — **R$ 14.233,31** em vez de
  **R$ 168.315,17**. Não mudam o fluxo de caixa, o payback (2,0 meses), o acumulado em
  60 meses, o tecto de capacidade nem os portões de investimento; muda a distribuição do
  valor entre curto, médio e longo prazo.
- **A correcção está no motor** (`taxaMensal`), não no texto: a conversão anual→mensal
  mora no código e a premissa continua declarada em `a.a.`.
- **O portão ficou mais apertado**: `verificar-estudo.mjs` passou de 63 para **69
  números** verificados, deixou de usar `toLocaleString` (o ICU do runner pode não
  trazer a separação de milhar em pt-BR) e deixou de citar as linhas do tornado por
  índice — a ordem do ranking muda quando as premissas mudam, e o portão passava a
  verificar a linha errada em silêncio. Três testes novos fixam a conversão, o VPL do
  caso base e o cenário da cronometragem (lacuna M1), que o estudo citava de memória
  por um número que não correspondia a nenhum cálculo do motor.
- **Também corrigida** a chave do cenário optimista, escrita `otimista` desde o PR #82
  de forma coerente no motor, no verificador e nos testes.
- **A entrada do PR #82 fica intacta**: o PROGRESSO é append-only. A secção 3.1 do
  estudo descreve a correcção.

## 2026-12-01 — A viabilidade do sistema de apoio à decisão e o plano de observabilidade (PR #85)

- **A pergunta**: que stack de sistema compensa — apoio à decisão, planejamento de
  recursos, expedição, controlo de qualidade das implantações, optimização do layout
  físico de manufatura — a partir de **zero medição actual**?
- **A resposta, em uma linha**: **E0 e E1 têm valor esperado claramente positivo**
  (R$ 149.661,75 e R$ 14.093,69 no perfil equilibrado); **E2 é marginal** (R$ 1.329,94,
  e depende de uma premissa que ninguém mediu); **E3 e E4 têm valor esperado
  negativo** — porque o benefício deles é *capacidade*, e capacidade sem preço não
  paga a própria manutenção.
- **A reconciliação**: com a **fase zero** (2 meses e 80 h a instrumentar antes de
  medir), o payback de E0 passa de 2,0 para **4,1 meses**. A empresa hoje não mede
  nada; pagar o primeiro skid antes de cronometrar é comprar a resposta errada.
- **A lacuna M2 deixa de ser um buraco e passa a ser um limiar**: **R$ 91,19** por skid
  em E0, **R$ 227,43** em E1, **R$ 140,10** em E3. O modelo não inventa o preço — diz a
  condição que o preço tem de satisfazer.
- **A infraestrutura dedicada deixa de ser uma decisão financeira**: um plano gerido de
  1 vCPU / 2 GB custa **R$ 139,00 por mês** e já inclui backup completo diário,
  CloudFirewall e monitorização. O gatilho é **K6 (pessoas a marcar registo) > 1**.
- **O plano de observabilidade** traduz o diagrama em **dez pontos de tensão
  observáveis** (M01–M06 e as quatro esperas E1–E4), **seis pontos de optimização**
  (O1–O6) e o ciclo **medir → aprender → padronizar → reviser → crescer**
  (CI-01 a CI-05), com portões de crescimento que ligam a medição ao próximo escopo.
- **As peças**: `docs/solucao/viabilidade-sistema.md` · `docs/solucao/observabilidade.md` ·
  `docs/solucao/modelo/` (motor estendido, **106 premissas**, 20 testes).
- **O portão**: o `validate-viabilidade.yml` passa a verificar **191 números** contra
  o modelo (eram 69). Índice: 59 nós, 51 arestas declaradas, 46/46 documentos.
- **Em aberto**: os limiares do plano são propostos, não medidos; as quatro esperas
  ainda não têm baseline; o factor 0,85 da ocupação útil continua por decompor; e o
  preço por skid (M2) continua aberto — quando se fechar, o veredicto de E3 pode mudar.

## 2026-12-01 — O mercado, o crescimento e o ponto óptimo de cinco anos (PR #86)
- **O que**: a extensão do método ao **mercado**. `docs/solucao/mercado-e-crescimento.md`
  dimensiona o mercado com duas lentes independentes (de cima: o mercado brasileiro de
  automação e de MES; de baixo: o valor por oficina que o motor já mede), projecta cinco
  anos de plano comercial e procura o **ponto óptimo** — escopo, preço por skid e ritmo de
  adopção — por optimização bayesiana sobre o mesmo motor.
- **O resultado que decide**: o **preço** está fechado pelo modelo (a curva tem um pico
  interior em 60% do valor criado, R$ 499,90 por skid entregue); o **escopo não** (os três
  melhores escopos ficam a R$ 943,78 uns dos outros — dentro do ruído da simulação). O que
  fecha o escopo é a cronometragem do tempo-padrão (lacuna M1), que a fase zero já existe
  para fazer.
- **As fontes externas** (todas com URL e data de acesso no documento): IBGE PIA 2024
  (213,3 mil unidades locais com 5+ pessoas ocupadas; 358,4 mil empresas), MarketsandMarkets
  (automação no Brasil, USD 521,8 M, CAGR 7,9%), Reed Intelligence (MES no Brasil,
  USD 393,85 M), Valuemarketresearch (APS global, USD 2,28 B), CNI (69% usam pelo menos uma
  tecnologia digital, 7% usam dez ou mais; as barreiras são o custo de implementação e a
  falta de pessoal qualificado), WEF Global Lighthouse Network 2025 (189 faróis, mais de 50%
  de melhoria) e McKinsey (inventário −36%, time-to-market −90%).
- **As peças**: `docs/solucao/mercado-e-crescimento.md` · `docs/solucao/modelo/` (o módulo
  `mercado.mjs` com TAM, SAM, SOM e a projecção; o `nucleo.mjs` com os primitivos
  partilhados com o motor, para que os dois módulos arredondem igual).
- **O portão**: o `validate-viabilidade.yml` passa a verificar **279 números** contra o
  modelo (eram 191) e a exigir os novos ficheiros; **28 testes** (eram 20). Índice: 60 nós,
  54 arestas declaradas, 47/47 documentos.
- **Em aberto**: a fatia do universo que fabrica sob encomenda (sem fonte pública — fica
  como curva de 10% a 30%); o tecto de aceitação do preço (o modelo trata o cliente como
  agente racional, mas a CNI diz que a barreira é comportamental); o plano de 2-3-4-5-6
  clientes por ano; e a receita e a margem do cliente âncora, que não são versionadas
  (sigilo 5.1.f).

## 2026-12-01 — O modelo lógico, o desenho do sistema e o orçamento por arquitectura (PR #87)
- **O que**: a passagem do **número ao desenho**. `docs/solucao/design-system-study.md` fecha o
  modelo lógico (as entidades, as chaves e as seis regras RN-01 a RN-06), o modelo conceptual
  (quatro módulos, um por decisão, e as cinco arestas de informação que custam um dia cada
  uma), a stack de melhor ajuste e o **orçamento com retorno de três arquitecturas**.
- **O resultado que decide**: **A2** é o ponto de equilíbrio — R$ 5.400 de construção própria,
  VPL de R$ 157.335,43 e payback de 6,5 meses. De A1 para A2, cada real investido traz
  **1,266** de valor esperado; de A2 para A3 o retorno em caixa é **negativo**
  (−R$ 41.356,63), e A3 só se paga com o preço por skid fechado (R$ 140,10 em E3) ou com uma
  segunda unidade a integrar.
- **A reconciliação**: A1 é o escopo E0 do estudo de sistema (R$ 144.152,05) menos as 40 horas
  de arquitectura própria — a prova de que a arquitectura não inventa valor, desconta-o.
- **As peças**: `docs/solucao/design-system-study.md` · `docs/solucao/modelo/calcular.mjs` (a
  função `arquitetura`, com o `capexExtra` do fluxo) · `docs/solucao/modelo/premissas.csv`
  (as horas que a própria arquitectura consome).
- **O portão**: o `validate-viabilidade.yml` passa a verificar **316 números** contra o modelo
  (eram 279) e a exigir o novo documento; **31 testes** (eram 28). Índice: 61 nós, 58 arestas
  declaradas.
- **Em aberto**: as **views** — as quatro leituras visuais do modelo (mercado, risco ×
  retorno, preço e arquitectura) — são o passo seguinte e ficam para o PR seguinte; saem do
  mesmo `resultados.json`, sem número novo. O preço por skid (M2), as quatro esperas sem
  baseline e o custo real de servir um segundo cliente continuam abertos.

## 2026-12-01 — A acentuação do estudo de mercado e do motor que o sustenta (PR #88)
- **O que**: o estudo de mercado foi escrito com o texto dobrado para ASCII — "preco",
  "nao", e o "é" escrito como "e'" — e o mesmo aconteceu ao motor que o sustenta. Este
  PR volta a acentuá-lo em pt-BR, **sem tocar em nenhum número**.
- **A prova**: o portão continua a exigir os **316 números** contra o modelo e os
  **31 testes** passam; a comparação estrutural do `resultados.json` com a versão
  anterior dá **zero** valores alterados e **zero** chaves alteradas — 91 diferenças,
  todas de texto.
- **As armadilhas**: o id do ritmo (`rapido`) entra no hash que semeia o PRNG de cada
  candidato — acentuar o id mudaria os números do óptimo; as siglas (MES, TAM) e as
  chaves de premissa (`mkt_preco_captura`) ficam ASCII. A ortografia da casa (tecto,
  registada, objectivo) não se mexe. Três frases que a dobra tinha corrompido (o termo
  "abusado", o risco do cliente "já ponderado no cálculo" e uma frase sem sentido em
  §2.1) corrigiram-se à mão.
- **As peças**: `docs/solucao/mercado-e-crescimento.md` · `docs/solucao/modelo/` (o
  `mercado.mjs`, o `nucleo.mjs`, o `calcular.mjs`, o `verificar-estudo.mjs`, os
  `testes/modelo.test.mjs` e o `premissas.csv`).
- **Em aberto**: o preço por skid (M2), as quatro esperas sem baseline e o custo real
  de servir um segundo cliente continuam abertos.

## 2026-12-01 — As quatro vistas do modelo (PR #89)
- **O que**: o passo que o estudo do design system deixou em aberto — as **views**, as quatro
  leituras visuais do mesmo motor: **mercado**, **risco × retorno**, **preço** e
  **arquitectura**. `docs/solucao/vistas-modelo.html`, gerado por `scripts/gerar-vistas.mjs`.
- **O principio**: o ficheiro é **derivado**. Sai de `docs/solucao/modelo/resultados.json` e o
  portão re-gera e compara (`node scripts/gerar-vistas.mjs --check`), como o motor faz com o
  `--check`. **Nenhum número escrito à mão**, nenhuma fonte nova, nenhuma data de geração
  (a saída é determinística). Offline, sem dependências, dark, móvel-first.
- **A fronteira de publicação**: o artefacto fica **de fora do site público e do pacote de
  entrega** — as curvas completas (pessimista, realista, optimista) e o quadro de
  arquitectura não entram sem decisão do dono sobre o que é público. Classificar é uma linha
  no `scripts/manifesto-meta.json`; a exclusão está escrita com a razão.
- **O que fica pendente**: o utilizador não escolheu ainda se estas vistas entram no site, e o
  estudo continua a precisar do preço por skid (M2) e das quatro esperas com baseline.

## 2026-12-01 — As vistas ficam internas (PR #90)
- **A decisão**: o dono decide que as quatro vistas **não** entram no site público nem no pacote
  de entrega, por agora. O artefacto continua classificado como exclusão no
  `scripts/manifesto-meta.json`, mas a razão deixa de dizer "sem decisão do dono" e passa a
  dizer "decisão do dono": publicar passa a ser uma mudança explícita, não um esquecimento.
- **O que não muda**: o ficheiro, o gerador e o portão. As vistas continuam vivas e
  regeneráveis (`node scripts/gerar-vistas.mjs --check`), prontas para quando a fronteira de
  publicação mudar. O ficheiro é `docs/solucao/vistas-modelo.html`.

## 2026-12-01 — Os dois HTML de pitch saem da quarentena (PR #92)
- **O que**: os dois HTML que viviam só nesta cópia do checkout — `docs/artifacts/roteiro-cinematico-pauta.html`
  e `docs/artifacts/storyboard-broll-pauta.html` — entram no índice como `artefato/roteiro-cinematico` e
  `artefato/storyboard-broll`, com os 15 frames web (JPEG de 1280 px) como `artefato/frames-storyboard`.
- **Porque indexar e não remover**: os dois ficheiros não existiam em nenhuma branch (`git log --all` não
  devolve nada) — eram rascunhos únicos. Removê-los apagava trabalho que não voltava; indexá-los obriga a
  versioná-los, que é o preço: o repo passa a contar o que existe e o portão do índice volta a fechar no
  checkout principal.
- **A fronteira de publicação**: ficam **internos** — exclusão no `scripts/manifesto-meta.json`, fora do site
  público e do pacote de entrega. Publicar material novo é decisão do dono; promover passa a ser uma mudança
  explícita no manifesto, não um esquecimento.
- **O que fica pendente**: (1) o dono decide se estas duas peças entram no site antes do demoday; (2) a regra
  da data prometida contra a estimada é citada por três documentos — a spec de UX, o novo roteiro e o novo
  storyboard — e continua sem definição no documento dono da numeração (`solucao/requisitos-pcp`, que define
  RN-01 a RN-06); (3) o card de sincronia do storyboard põe «slide 4 (O Caos) → slide 5 (A Descoberta)» e o
  deck de 7 slides tem no 4 «A Solução» e no 5 «O Protótipo»: a divergência fica registada no §6 do índice,
  para o dono fechar.

## 2026-12-01 — O Netlify sai e o produto passa a ter SHA (PR #94)
- **A decisão**: o dono decide tirar o publicar-netlify.yml e injectar o SHA na cópia
  pública do produto. O Netlify nunca chegou a ter site, credenciais, variável nem release;
  desde o PR #93 o catálogo já ligava o produto ao repositório público.
- **O que muda**: no manifesto, o host do produto passa de 
etlify para publico (o
  repositório público matheusmendes720/pauta, com o seu próprio Pages); a variável
  URL_NETLIFY passa a URL_PUBLICO; e a variante pública passa a levar o uild-sha do
  commit que a produziu, como o site do catálogo.
- **A prova**: o publicar-pauta.yml passa a verificar ao vivo que a URL pública carrega o
  SHA deste run. Sem isso, um run verde não prova que o que está no ar é o que saiu — e é
  por isso que o SHA está lá.
- **O custo**: como o SHA entra no conteúdo, cada merge que toca o produto gera um commit no
  repositório público (antes, só quando o conteúdo mudava).
- **O que fica pendente**: nenhum. A decisão está fechada; o que muda é o que passa a ser
  verificável — o produto no ar passa a dizer de que commit veio.

## 2026-12-01 — A modelagem 3D em camadas: três figuras auditadas com o kit Anatomy

- **A decisão**: o dono manda dar um passo atrás na modelagem 3D e refazer as figuras com o
  skill Anatomy (MIT). É o que dá um drill-down de verdade — um artefacto real, desmontado em
  camadas — em vez da cena scroll-driven de seis skids lado a lado.
- **O que muda**: três figuras interativas, uma por artefacto real, cada uma com quatro camadas
  (L0 montado · L1 conjuntos · L2 abertura · L3 peça de desgaste) em dois temas, geradas por
  scripts versionados. As camadas **são** o catálogo de serviços da TW: cada nível é uma linha
  de negócio, do que se entrega à peça que a Garantia e a Manutenção de Bombas facturam.
- **A prova**: os dois portões do kit fecham verdes nas três figuras — `audit passed` (clearance,
  ordem de profundidade, apoio, terminais, dobragens, formas que fingem: 0 problemas) e
  `line ends: 0` (nenhuma ponta de linha a flutuar), nos dois temas. As 12 capturas de nível
  ficam versionadas como evidência visual.
- **A regra que a geometria impôs**: nada pode estar dentro de outra peça em espaço de tela
  (o pintor não consegue ordenar o que se esconde). Daí duas decisões honestas: o rotor da
  bomba **não é modelado** e a vedação mecânica é desenhada em secção, como três peças irmãs.
- **A regra da câmara**: cada nível declara as peças que abre, e a câmara enquadra essas peças
  nas posições em que ficam nesse nível. Pontos fixos erram sempre que uma peça se mexe.
- **O custo**: os HTML ficam de fora do site público e do pacote de entrega — publicar material
  novo é decisão do dono; a promoção é uma linha no manifesto.
- **O que fica pendente**: a Fig 2 desenha uma secção vertical de 640 × 800 mm (um painel real de
  1900 × 1620 mm mudaria a composição), e a 2.ª vaga — ETA de dosagem e booster Grundfos Hydro
  MPC — já está especificada com medidas, mas ainda sem figura.

## 2026-12-01 - A cena 3D passa a citar as specs de catalogo em vez de inventar numeros

- **O problema**: a composicao mostrava seis valores de operacao inventados (360 m3/h, 70 mca,
  12 L/h, 6,0 bar, 3.600 rpm) como se fossem leituras, e a landing falava de "roteiro de 9 etapas
  medido no chao" - quando o repositorio etiqueta os 11,3 h como [estimativa] e a cronometragem
  de campo esta marcada para 02-03/12.
- **O que muda**: cada estacao passa a exibir a referencia de catalogo publico que a ancora (WEG
  W22, Grundfos CR, Grundfos DME, Grundfos Hydro MPC, Schneider Modicon M241, NFPA 20 / NBR 16704),
  com a linha de specs por cena e uma legenda visivel que diz que a cena e ilustrativa e onde estao
  as fontes.
- **A prova**: o autoteste das paginas 3D passa a falhar se um numero de operacao sem fonte voltar,
  ou se as palavras "ilustrativa" e "estimativa" desaparecerem. A lista de fontes e a de
  `docs/pitch/requisitos-simulacao-3d.md` (seccoes 2.1 a 2.6 e 5.1 de `anatomia-3d.md`).
- **O que fica pendente**: a geometria continua a ser um blockout de primitivas - a geometria
  auditada do kit Anatomy ainda nao entra na cena; e a cronometragem de campo (B6, 02-03/12) e o que
  converte a estimativa em medicao.
## 2026-12-01 — O portão do site deixa de falhar por demais

- **O problema**: o passo "O site publicado não depende da rede" barrava **qualquer** URL no
  site publicado — incluindo a **ligação** do catálogo ao produto (`<a href="https://…/pauta/">`),
  que vive noutro Pages. O run do `publicar-site` ficou vermelho depois do PR #99 e o site
  público ficou a servir um commit anterior: o portão travou a publicação do trabalho certo.
- **O que muda**: o portão passa a ser um script próprio (`scripts/verificar-rede.mjs`) que
  distingue **recurso** (script, folha, imagem, fonte, `import`, `fetch`) de **hyperlink** (o
  utilizador navega). O `publicar-site.yml` chama-o sobre `build/site` e o script sai com código 1
  dizendo **qual** ficheiro carrega o quê.
- **A prova**: o autoteste das páginas 3D ganha três casos — uma ligação passa, um
  `<script src="https://…">` falha, e uma passagem sobre o pitch inteiro, que é a origem do que é
  publicado. O verificador corre limpo sobre `docs/pitch`, `docs` e o site construído.
- **A lição**: um portão que falha por demais pára o repo. Vale medir o que o portão barra contra
  o que ele queria barrar, e preferir o script testado ao `grep` de uma linha.
- **O que fica pendente**: o merge dispara o `publicar-site`; a confirmação ao vivo do SHA na URL
  pública é o passo "A URL publicada carrega este SHA" (o mesmo gate que reprova um site velho).

## 2026-12-01 — A cena 3D ganha alternativa textual, pausa e velocidade

- **O contrato**: o §5 dos requisitos de simulação 3D pedia «texto alternativo por cena,
  controlos de play/pause e velocidade» — e a cena não tinha nada disso. É o degrau seguinte
  depois de a cena deixar de depender da rede (PR #99) e de citar specs em vez de inventar
  números (PR #100).
- **O que muda**: cada uma das seis cenas passa a descrever o que está no ecrã. A alternativa
  vive em três sítios — o `aria-label` do contentor do canvas, uma zona viva `aria-live` que
  anuncia a mudança de cena, e um painel visível «Descrição da cena». Aparecem os botões
  **Pausar/Retomar** e **Velocidade** (0,5×/1×/2×), o `prefers-reduced-motion` passa a ser
  respeitado (a cena começa parada e a câmara salta em vez de deslizar) e o layout ganha
  regra de ecrã estreito (≤ 760 px).
- **A medição (browser, 2026-12-01)**: com a cena a andar, dois frames separados por 0,9 s
  diferem em **452 bytes** numa amostra de 320×320 lida do canvas WebGL; em pausa a diferença
  é de **0 bytes**; ao retomar, **536 bytes**. Num iframe de 390 px a media query aplica-se
  sem overflow horizontal (0 px). Consola: 0 erros, 0 avisos.
- **Dois defeitos que a medição apanhou**: o matiz dos LED lia a precedência errada
  (`cor >> 16 & 255 / 255` dava sempre 1) e todas as luzes saíam vermelhas; e as partículas de
  ambiente somavam a posição a cada frame, pelo que a cena continuava a andar mesmo em pausa.
  Ambos corrigidos — e o texto alternativo tinha de os mencionar para ser verdade, por isso
  ficam no mesmo commit.
- **O que fica pendente**: os **60 fps a 1920×1080** que o contrato exige continuam **por
  verificar**. O ambiente de teste estrangula o `requestAnimationFrame` (7–15 fps até numa
  página vazia), logo o número mediria o ambiente e não a cena. O que é estável: **120 chamadas
  de desenho por frame** e **0,66 ms de submissão GL por frame** a 1920×1080. Fecha-se com uma
  captura com contador de fps no portátil do demoday.
## 2026-12-01 — A câmara enquadra cada skid em vez de o atravessar

- **O problema medido**: a coreografia da câmara passava a 33,5 m de cada skid (metade do
  espaço entre estações) e seguia viagem — o skid ocupava um terço do enquadramento e a
  câmara atravessava-o a meio da cena. As bandas de cena também não seguiam o §3.2 do
  contrato (15% por cena): o código usava sextos.
- **O que muda**: a câmara viaja até cada estação durante 40% da sua banda e **fica lá** o
  resto, a 13,5 m — como o espaço entre estações é 35 m, a estação seguinte nunca entra no
  mesmo plano. As bandas passam a ser as de 15% do contrato, o título muda quando o skid
  entra no plano (não antes), o *scrub* desce de 1 s para 0,5 s (com 1 s a câmara chegava
  atras um segundo ao scroll) e a rotação do incêndio passa a ser os 20° pedidos.
- **O desvio**: o pull-back final é um recuo curto em torno da moto-bomba. O plano geral dos
  seis skids que o contrato pede não é possível: a câmara olha no sentido do scroll, a fila
  fica atrás dela e a névoa (0,024) não deixa ver tudo de uma vez. Fica registado como
  desvio no §3.2 dos requisitos — fechá-lo é mexer na névoa e é uma decisão própria.
- **A névoa**: de 0,018 para 0,024 — a estação seguinte, ainda por montar, flutuava ao fundo
  como destroço; agora é um fantasma. O skid em foco leva 10% de névoa, o que lhe dá
  profundidade sem o esconder.
- **A prova**: quatro capturas com a câmara assentada (cena, dosagem, booster, pull-back) —
  o skid ocupa agora quase meia altura de ecrã. Autoteste: 16/16 nas páginas 3D (1 caso
  novo: a distância de enquadramento tem de ser menor que o espaço entre estações) e 83/83 no
  conjunto do repo.
## 2026-12-01 — A leitura financeira da implantação: o estudo em linguagem de equipa

- **O problema**: havia um artefacto com muita evidência e pouca significância prática. `vistas-modelo.html` tinha as quatro vistas do motor — excellent para quem abre o ficheiro, muda para quem o apresenta. O
  estudo tinha os números; faltava a leitura.
- **O que muda**: `docs/solucao/leitura-financeira.html`, onze secções que contam a história do valor:
  onde está o dinheiro, a régua, as cinco camadas, o valor no tempo, a depreciação, o reenquadramento,
  as alavancas, a apreciação, a cadeia, o portão e os limites. Com gráficos SVG gerados do motor.
- **A regra do número escrito à mão**: nenhuma. `scripts/gerar-leitura.mjs` gera o HTML a partir do
  `resultados.json` e o portão do CI (`node scripts/gerar-leitura.mjs --check`) falha se o ficheiro
  estiver desatualizado.
- **A reconciliação em três degraus**: tecto do business case (R$ 190.414,37 · 0,9 m) → estudo
  (R$ 168.315,17 · 2,0 m) → E0 com fase zero (R$ 144.152,05 · 4,1 m). O preço da honestidade
  (R$ 22.099,20 · 1,1 m) e o custo da ignorância (R$ 24.163,12 · 2,1 m), lado a lado, como nos dois
  estudos de que a leitura deriva.
- **A depreciação, sem metáfora**: o valor presente de um mês em regime cai a 44% ao longo dos 60
  meses; o que o segura é a sustentação (R$ 180/mês e 12 h de revisão a cada 6 meses), não o
  hardware.
- **O que foi corrigido pelo caminho**: três escalas Y invertidas (linhas, colunas e cascata), o regex
  do separador de milhar, o documento sem `</script>`, a depreciação que misturava a rampa de adoção
  com o desconto, e a grafia do motor (`operacao`, `mao de obra`, `revisao`, `composicao`). Os
  números do modelo não mudaram — as frases sim.
- **O custo**: entra no site público (ordem 88 no manifesto). Não entra no pacote de entrega: a
  lista do ZIP é escrita à mão e só leva o protótipo PAUTA. É o sucessor comunicável de
  `vistas-modelo.html`, que também entra no site público (decisão na entrada do fim do ficheiro).

## Em aberto a partir daqui
| Item | Dono | Janela |
|------|------|--------|
| B4 — tese de interoperabilidade → slide | mentor TW | até 02/12 |
| B5 — business case com números | equipe + mentor | **concluído 30/11** (PR #34); M1–M5 refinalizam na pré-banca |
| B6 — ensaios cronometrados do pitch (3×) | equipe | 02–03/12 |
| B7 — checklist `submissao.md` | líder | **pré-rodado 30/11**; rodada final 02/12 à noite |
| Pré-banca: capturar feedback → arquitetura | equipe | 03/12, 8h |
| Demoday: pitch 5+3 min | equipe | 03/12, 14h |
| Batch 1 do b-roll em vídeo (3 clips MiniMax-H3 · 2K · 15 s) | dono | quando a cota de vídeo repor |
| Clips reais no lugar dos stills do animatic (4 × 6 s) | dono | 3 de 4 prontos (BN-01, BN-06, BN-10); falta BN-03 |
| Chave Pay-as-you-go para o H3 (o Token Plan não paga H3) | dono | quando quiser 2K + som ambiente nativo |
| Locução gravada pelo apresentador no lugar da voz sintética | dono | antes do demoday (03/12) |
| LICENSE + política de publicação do repo | dono | antes de tornar público |
| Figuras da 2.ª vaga (ETA de dosagem · booster Hydro MPC) | equipe | depois da pré-banca |
| Promover as figuras Anatomy ao site público (hoje estão só no repo) | dono | uma linha no manifesto |
## 2026-12-01 - As paginas 3D do pitch deixam de depender da rede

- **O problema**: a composicao e a landing eram as unicas paginas do catalogo que carregavam CDN
  (three.js, GSAP e as fontes). Numa sala sem rede - o caso de um demoday - a pagina 3D abria preta, e
  o site tinha paginas que so funcionavam com internet.
- **O que muda**: o three.js r128 (MIT) passa a viver versionado em `docs/pitch/vendor/`, e o GSAP e
  substituido por um motor de animacao local (`vendor/anim.js`) que faz o que as paginas usavam:
  timeline ligada ao scroll, revelacao com stagger e tween temporal. As webfonts dao lugar aos tokens
  de tipografia da casa (`--display`/`--corpo`), os mesmos de `prototipo.html`.
- **A prova**: zero URLs externas nas duas paginas e no site construido; o JS inline faz parse; o
  autoteste novo (`scripts/testes/paginas-3d.test.mjs`) e o portao novo (`validate-pitch-3d.yml`)
  fecham a porta, e o deploy do site passa a falhar se voltar a haver uma referencia externa.
- **O que fica pendente**: as paginas 3D continuam a ser um blockout de primitivas - a geometria
  auditada do kit Anatomy ainda nao entra na cena (resolvido no mesmo dia, ver a entrada seguinte); e as decisoes de catalogo continuam ao dono.

## 2026-12-01 - A anatomia entra na cena 3D

- **O problema**: a moto-bomba da cena era um blockout de caixas e cilindros. O repositório tinha a
  geometria auditada da Fig 1 (o kit Anatomy) noutro artefacto, e a cena usava primitivas: duas
  fontes para o mesmo objeto, e a peça de desgaste — a vedação, que é o argumento da Garantia —
  nem aparecia.
- **O que muda**: o builder da Fig 1 passa a exportar (`--cena`) a geometria que o audit registou
  para `docs/pitch/cena/anatomia-motobomba.js` — 37 peças, cada uma com a forma verdadeira (corpo
  de revolução ou caixa) em milímetros, com os vetores das três camadas. A cena lê o manifesto e
  desenha o conjunto: o scroll dentro da banda da moto-bomba abre as quatro camadas da figura
  (L0 montado, L1 os quatro conjuntos, L2 a bomba aberta, L3 a vedação fora do mancal), e a linha
  do nível é lida do manifesto, não escrita à mão.
- **A prova**: os vetores da Fig 1 batem com a direção que o contrato já pedia (motor à esquerda,
  bomba à direita, acoplamento ao centro) sem ajustes; a chapa da base auditada dá 2,4 × 1,1 m
  com 100 mm, como a spec; o autoteste compara o manifesto com a figura versionada e falha se
  divergirem (21/21 nas páginas 3D); no browser, 45 chamadas de desenho e 5 262 triângulos na
  moto-bomba, 0,43 ms de submissão GL por frame a 1920×1080, consola sem erros nem avisos, sem
  overflow a 390 px.
- **O que fica pendente**: as figuras da Fig 1 a Fig 3 continuam fora do site público (decisão do
  dono, uma linha no manifesto); e a cena 3D agora mostra geometria auditada e primitivas ao mesmo
  tempo — as outras cinco estações continuam a ser primitivas.

## 2026-12-01 — O pull-back geral: a fila inteira num só quadro (PR #109)

- **O desvio que se fecha**: o §3.2 pedia um pull-back geral com os seis skids alinhados em
  perspectiva e a cena fazia um recuo curto em torno da moto-bomba — a fila ficava atrás da
  câmara e a névoa não deixava ver 200 m de linha. Fechar o desvio exigia mexer na névoa e
  valia uma decisão do dono: decisão tomada (01/12/2026), desvio fechado.
- **O que muda na cena**: no último décimo do scroll a câmara sobe sobre a moto-bomba (2% do
  scroll, até 10 m de altura) e recua até ao início da fila, de lado, olhando a linha em
  perspectiva — 38 m do eixo, 35 m à frente do primeiro skid, 20° de guinada. Os seis skids
  cabem no quadro: o primeiro fica a −27,3° do eixo e o último a +9,6°, dentro dos ±36,4° da
  lente a 16:9.
- **A névoa passa a ter duas densidades**: a das cenas (0,024) continua a esconder a estação
  seguinte, ainda por montar; a do pull-back (0,0025) deixa ver a fila inteira — o skid mais
  longe fica com 25% de névoa em vez de 100%. A névoa fecha outra vez quando o scroll volta
  para trás: são exigências opostas da mesma névoa, por isso ela muda com a câmara.
- **A curva sem becos**: a subida é curta e a câmara olha para baixo durante ela, para a
  moto-bomba não sair do quadro; a rotação encadeia-se (−0,17 → −0,49 → −0,06 rad). A primeira
  versão da curva tinha um trecho em que o quadro ficava quase vazio (4 chamadas de desenho)
  — medido no browser, corrigido, e agora as chamadas sobem sem intervalo (45 no início do
  pull-back, 127 no fim).
- **A moto-bomba volta a estar montada** à entrada do pull-back: desmontada, a bomba ficava a
  flutuar ao fundo, que é o mesmo destroço que a névoa esconde nas cenas. O botão de explodir
  mantém-se: se o premirem, o conjunto fica aberto.
- **O estado é próprio**: o plano geral é a sétima cena, com título, descrição e texto
  alternativo — quem chega por Tab ou por leitor de ecrã ouve «Plano geral da linha» e não
  «Moto-bomba acoplada».
- **A prova**: 23/23 nos testes das páginas 3D (2 casos novos: os seis skids dentro do quadro
  e a névoa a não comer o mais longe); no browser, 127 chamadas de desenho e 13 486 triângulos
  no plano geral, consola sem erros nem avisos.
- **O que fica pendente**: o plano geral é um plano 16:9 — num ecrã vertical a fila (175 m) não
  cabe sem distorção e mostra-se a parte que cabe; e os fps reais continuam por medir no
  portátil do demoday.

## 2026-12-01 — As quatro vistas do modelo entram no site público (PR #108)

- **A decisão**: o dono promove as quatro vistas do modelo ao site público. A exclusão sai do
  `scripts/manifesto-meta.json` e o artefacto passa a artefacto com ordem 89, host `pages` e o
  endereço `/vistas-modelo.html` — a mesma página que o catálogo publica, com o SHA do commit
  injectado. É a inversão da decisão do PR #90, e continua a ser uma linha no manifesto:
  publicar é uma mudança explícita, não um esquecimento.
- **O que muda no ar**: as quatro leituras visuais do motor — mercado, risco × retorno, preço e
  arquitectura — saem de «abre o ficheiro» para o catálogo, ao lado da leitura financeira
  (ordem 88), que conta a história do mesmo número. As curvas completas (pessimista, realista,
  optimista) e o quadro de arquitectura são o que o modelo tem a dizer.
- **O que não muda**: o ficheiro, o gerador e o portão. `docs/solucao/vistas-modelo.html` sai de
  `docs/solucao/modelo/resultados.json` e `node scripts/gerar-vistas.mjs --check` continua a
  falhar se o HTML versionado divergir do motor. Nenhum número escrito à mão, nenhum recurso
  externo, nenhuma data de geração.
- **A prova**: `node scripts/manifesto.mjs` → 12 artefactos e 9 exclusões; a build do site
  escreve `build/site/vistas-modelo.html`; o portão da rede passa porque a página não carrega
  nada de fora (`verificar-rede.mjs`: sem rede: OK); o catálogo passa a listar a peça e o
  endereço publicado responde 200 depois do merge.
- **O pacote de entrega não muda**: a lista `ESPERADO` do `scripts/gerar-pacote.py` é escrita à
  mão e tem 16 entradas — o protótipo PAUTA e nada da leitura nem das vistas. Promover as vistas
  ao site não toca no ZIP.
- **O que fica pendente**: as figuras da Fig 1 a Fig 3 continuam fora do site público (decisão do
  dono, uma linha no manifesto); e a promoção não fecha a lacuna do preço por skid (M2) nem
  as quatro esperas com baseline, que o estudo ainda precisa.

## 2026-12-01 — O segundo filme do insert fica real: as 3 cenas DV em vídeo (PR #113)

- **O que é**: as 3 cenas escritas para a Dreamina (`docs/pitch/dreamina-video.md` §5) — plano alto
  do galpão, macro da medição, travessia de fecho — passaram de *preparadas* a **reais**: 3 clipes
  do **MiniMax-Hailuo-2.3** (1080P, 6 s pedidos; 5,875 s saídos, 1912×1080, 24 fps) montados num
  **filme de 18,000 s** (1920×1080, 25 fps, H.264, AAC estéreo 48 kHz, **−16,3 LUFS**, 16,3 MB;
  14,8 MB legendado) com a locução PT-BR (`vo-DV1..03`) e 3 cues de legenda de tempos medidos.
- **A via, medida**: a Dreamina **não tem via programática** (o catálogo de connectors devolve
  vazio para `seedance`/`dreamina`/`volcengine`/`ark`; não há chave Ark/Volcengine no ambiente) e a
  conta do dono ficou **sem créditos** — só foi possível rodar o **DV-01** na plataforma, e esse
  ficheiro não chegou a este repo. Os 3 clipes saíram então do **MiniMax-Hailuo-2.3**, a mesma
  via do filme de 18 s, com **os prompts da Dreamina tal e qual** e as mesmas referências nano
  (`nano-E4`, `nano-A4`, `nano-B2`). Única adaptação: o DV-03 perdeu a frase de som, porque o
  Hailuo sai mudo.
- **A prova de que a câmara se mexeu**: PSNR entre 0,4 s e 5,6 s = **8,55 / 8,53 / 12,58 dB**
  (referência do repo: 10,24 dB). Os quadros foram vistos: o DV-01 acaba em plano alto de toda a
  fábrica, o DV-02 é a macro do comparador, o DV-03 é a travessia noturna.
- **Os receipts**: `docs/pitch/video-story/pedido-dv1.json` a `docs/pitch/video-story/pedido-dv3.json`
  guardam prompt, modelo, duração, resolução e `task_id`/`node_id`. A **URL temporária assinada**
  que o serviço devolveu **não foi versionada** (expira em 1 h e leva a credencial): no lugar fica
  o URL público do frame de referência, que é o mesmo ficheiro.
- **O que a experiência mostra**: a direcção de cenas e o modelo são duas coisas separadas — a
  primeira escreve-se uma vez; a segunda escolhe-se conforme a cota e o orçamento.
- **O que fica pendente**: o **DV-01 gerado na Dreamina** (pela mão do dono) ainda não entrou no
  repo — sem ele, a comparação entre as duas vias fica por fazer; e o som de oficina continua
  sintético (o H3 traria áudio nativo, mas a cota medida deu 402 e a skill exige confirmação
  explícita de cobrança).

## 2026-12-02 — Decisão: o segundo filme do insert fecha no MiniMax

- **A decisão**: o dono encerra a via Dreamina para o segundo filme. O **DV-01** que conseguiu rodar
  na plataforma fica de fora — os créditos acabaram e o ficheiro não chegou ao repo — e a
  comparação entre as duas vias espera pela reposição dos créditos, sem travar o pitch.
- **O que fica no repo**: o filme `docs/pitch/video-story/output/pauta-film-dv.mp4` (18,000 s,
  1920×1080, 25 fps, **−16,3 LUFS**) com os 3 clipes do **MiniMax-Hailuo-2.3** sobre as cenas DV-01
  a DV-03, os 3 receipts e a locução — medido e auditado no PR #113.
- **O que continua em aberto**: a **fatura da Dreamina** (é uma decisão de pagamento, não de
  filme) e o **som de oficina**, que continua sintético; o MiniMax-H3 traria áudio nativo, mas a
  cota medida deu 402 e a skill exige confirmação explícita de cobrança.

## 2026-12-02 — A primeira cena de uma bateria nova: DV-04, a doca (PR #135)

- **O que é**: a cena **A3** do catálogo (`docs/pitch/scenarios.md` §3) — *Doca: o skid novo a chegar* —
  em vídeo: o forklift baixa o quadro de aço até ao reboque enquanto dois operários acompanham. É a
  primeira cena do arco **chega → falta → promete**; **DV-05** (a peça em falta) e **DV-06** (a
  promessa de prazo) ficam para depois do reset das 21:00.
- **Medido**: 5,875 s · 1912×1080 · 24 fps · 141 frames · 3,3 MB. **PSNR entre 0,4 s e 5,6 s =
  9,14 dB** (referência do repo: 10,24 dB), e os quadros foram vistos: aos 0,4 s o forklift segura o
  quadro ao alto com a doca aberta à esquerda; aos 5,6 s o skid está assente no reboque e a câmara
  já entrou no galpão.
- **O H3 foi tentado primeiro e recusado por 402**: a mesma cena em **MiniMax-H3 · 2K · 10 s**, com
  **áudio nativo**, foi recusada — *«this task costs 1300 credits»* — porque o limite restante do M
  Plan somado aos créditos da conta não a cobre. **Nada foi gerado nem cobrado** (o serviço rejeita
  antes de criar a task). O preço de **1300 créditos** fica medido na tabela de custo do
  `docs/pitch/video-story.md` §7.
- **O que saiu foi no Hailuo-2.3** (6 s, 1080P, mudo), a via que o Token Plan legado paga: first
  frame = `nano-A3-doca-skid-a-chegar.jpg` e prompt novo, escrito para a cena.
- **A cota**: o painel marcava **1 slot livre** antes do reset das 21:00 — por isso a bateria ficou
  em uma cena, e não em três.
- **O prompt do H3 fica guardado** (formato oficial, com `overall_soundscape`) no
  `docs/pitch/video-story/pedido-dv4.json`, pronto a re-submeter depois do reset: é o que traria o
  **áudio nativo de oficina**, que continua a ser a lacuna nº 2 do pitch.

## 2026-12-03 — O mapa vídeo→zona dos 13 vídeos do insert

- **O que era**: a palavra-chave no nome do ficheiro é o que decide a zona e o estado
  (antes/depois) que o importador do simulador lê. **10 dos 13 vídeos não a tinham** —
  o fatiador punha-os em @geral@, sem zona.
- **O que é agora**: @docs/pitch/video-story/zonas.json@ é a fonte única do mapeamento
  (palavra, zona, estado, âncora e evidência por vídeo). O fatiador lê-o antes do nome;
  @scripts/testes/fatiar-videos.test.mjs@ grew de 9 para 15 verificações e fecha o mapa
  contra os ficheiros do repo, contra o vocabulário do importador e contra as âncoras.
- **Medido**: 7 clipes fatiados, 21 amostras, 2,0 MB (91,5% de poupança sobre 23,1 MB);
  6 montagens ignoradas com o motivo escrito. As amostras saem com a palavra no nome
  (@galpao-b-01.jpg@, @bancada-01.jpg@, @cronometro-01.jpg@, @skid-01.jpg@).
- **A evidência de cada linha**: a âncora do clip — o frame que o Hailuo assinou
  (@docs/pitch/frames/broll-NN-<palavra>-….jpg@ nos clips do filme de 18 s,
  @nano-XX-….jpg@ nos clips DV), o plano BN-xx e o cenário do catálogo.
- **A lacuna escrita**: o vocabulário não tem @exp/antes@, e a doca (DV-04) é uma cena
  de chegada; fica na palavra @skid@ (estado *depois*) e a diferença está declarada no
  mapa, não tapada.

## 2026-12-03 — A ficha que mede a dispersão real (três skids na mesma condição)

- **O que era**: a lacuna 9 do dossiê de simulação — *"faltam dados do cliente para
  calibrar qualquer distribuição de caos"* — bloqueava a versão publicável do contraste.
  A §4.3 pede a calibração com dado do cliente; a §4.4 dimensiona com @n0 ∈ [5,10]@
  réplicas piloto.
- **O que é agora**: @docs/pesquisa/simulacao-fabrica-gestao.md@ §8 — a ficha de
  medição: as cinco etapas do roteiro, a condição que tem de ser igual, o registo bruto
  (uma linha por skid × etapa) com **a forma do dataset** (@modelo,etapa,minutos_padrao,
  n_amostras,desvio_padrao,min,max@), o que sai (mín, máx, média, desvio-padrão, CV,
  rendimento) e a premissa escrita que a §4.3 exige.
- **O limite, dito antes de medir**: @n=3@ fica abaixo do @n0 ∈ [5,10]@ da §4.4 — é a
  primeira estimativa da dispersão, não um piloto; e não cobre os mecanismos da §4.2 que
  dependem de avarias e de presenças, nem a variação entre etapas.
- **Sigilo**: a forma, a fórmula e o protocolo são públicos; os números da operação da
  TW são material classificado (5.1.f) e vivem no repositório privado.

## 2026-12-03 — O motor V8 entra no pitch como produto da TW

- **A decisão**: a lacuna 17 do dossiê do método (@docs/pitch/anatomia-3d.md@ §10) está
  **fechada** — a Fig 5 (motor V8 de 7 litros) entra no pitch **como produto da TW** e
  deixa de ser o demonstrador do método.
- **O que não muda**: o que a TW entrega é a **anatomia auditada** — a geometria cotada de
  catálogo, aberta em quatro camadas. O big-block é o **objecto de referência** da figura,
  com a fonte no catálogo do fabricante; o repositório não afirma que a TW construa motores.
  A ETA (SAAE Amparo/SP) fica como a única peça de um terceiro.
- **Onde a orientação vive**: o campo @produto@ do catálogo único
  (@docs/pitch/cena/anatomia-modelos.js@) é a fonte — cinco peças da TW e uma de um terceiro
  (o campo @terceiro@ nomeia o dono). A legenda da **landing** declara a orientação peça a
  peça, e a **composição 3D** já não chama ao V8 de demonstrador.
- **O registo**: @docs/pitch/backend-pitch.md@ §9.14 e §13 (decisão do dono).


## 2026-12-03 — A reserva do kit Anatomy entra no deck (critério III)

- **O que é**: a S-6 do backend passa a **executada**. O `docs/pitch/deck.html` ganha, depois da
  7.ª lâmina, uma **lâmina de reserva**: o critério III (escalabilidade) tem resposta escrita,
  com as seis peças do kit Anatomy em grelha e o papel de cada uma impresso — cinco **produto da
  equipa** (a Fig 5 é o motor V8 de 7 litros, a decisão 9.14) e uma de um terceiro (a ETA).
- **O que não muda**: as sete lâminas, o guião de 4:00 e os 580 palavras de tecto ficam como
  estavam. A reserva é lida, não falada: não entra em nenhum tecto do portão.
- **O que não entra**: o deck não nomeia o cliente — a reserva diz «produto da equipa», porque o
  portão proíbe a sigla no artefacto publicado. E as figuras do kit trazem o nome do cliente no
  cabeçalho, por isso a reserva é tipográfica: grelha de texto, sem capturas.
- **O portão**: `scripts/validar-pre-banca.mjs` ganhou a verificação da reserva (existe uma; o
  tecto de 175 palavras; **cada peça do catálogo tem de estar na reserva com a orientação que o
  catálogo diz**) e três testes de mutação — a reserva ausente, o V8 devolvido ao método e a ETA
  passada à equipa.
