# Roadmap LingBot-Map × TW — GP SENAI de Inovação

> Derivado de revisão adversarial hyperplan (5 personas, 3 rodadas, 30/11/2026) e formalizado pelo planner ulw.
> **Janela de construção: 30/11 (noite) → 02/12 18h (FREEZE). Banca: 03/12 (pré-banca 8h–11h30, demoday 14h–17h).**
> Este plano pluga no backlog B1–B8 (`docs/edital/backlog.md`), não o substitui. Orçamento: ~30h reais; o que excede está marcado **BÔNUS**.

**Papéis** (papéis por função; Q2 exige ao menos um nome real):
- **Dono** — 100% celular. Toda ação dele = resposta de 1 linha em tópico Telegram/herdr. Nunca SSH interativo.
- **Operador GPU** — estudante nomeado no gate Q2; opera o laptop CUDA.
- **Equipe** — estudantes por área (Edificações / Logística / Sistemas).
- **Mentor TW** — valida dor, legenda de ativos e business case.
- **Líder** — checklist, congelamento, docs de decisão.

---

## 0. GATES — input do dono ANTES das tarefas dependentes

**Q1 — A visita à fábrica é 30/11 (14h–17h) ou só 01–02/12?**
- Prazo: 30/11, na largada (14h).
- Destrava: toda a cadeia 3D (T0.2 → T1.1 → T2.2 → T3.1 → T3.3).
- Regra de deslocamento: os cutoffs do Track B movem junto com a visita; checkpoint de abort às 08h do dia seguinte à visita. **O FREEZE de 02/12 18h NÃO move.** Se restar menos de ~12h até o freeze, Track B entra só como BÔNUS e o pitch nasce 100% Track A.
- Sem resposta: assume-se a janela do edital (30/11); se a visita não ocorrer, Track B não inicia.

**Q2 — Qual laptop CUDA e qual estudante opera o run? (nome obrigatório)**
- Prazo: 30/11, 20h (antes de T1.2).
- Destrava: T1.2 (setup GPU), T2.1 (checkpoint), T2.2 (monorun).
- Sem resposta: Track B não inicia. Track A segue inteiro (HC6: o 3D pode morrer sem infectar o Track A).

**Q3 — Mentor TW crava na largada: 1 número de dor (horas/mês ou revisitas/trimestre) + disponibilidade 01/12 para o fator da trena?**
- Prazo: 30/11, 14h–17h (mentor presente na largada).
- Destrava: slide V com número (T3.5) e calibração assistida (T3.1).
- Sem resposta: slide V usa APENAS citação literal do mentor com fonte (D6); número nenhum é fabricado.

**Q4 — O nome é "PLANTA VIVA" ou outro do time?**
- Prazo: 02/12, 12h (antes da montagem final do deck).
- Destrava: T4.3.
- Sem resposta: fica "PLANTA VIVA". "LingBot-Map v1 (Apache-2.0)" só em nota de stack.

---

## 1. Leis do plano (Hard Constraints — inegociáveis)

- **HC1** Fronteira de dados por CONTEÚDO: vídeo real, point cloud, GLB real, prints de nameplate e do viewer = só laptop/pendrive. Repo público + Netlify = fábrica fictícia **NovaVolt**, 100% sintética. "Não publicar" como política não protege; a barreira vive no conteúdo.
- **HC2** Só **LingBot-Map v1** (Apache-2.0 código+pesos, issue #107). v2 (CC-BY-NC) proibido no pipeline. Caveat dos heads VGGT (#118) registrado em `docs/decisoes.md`.
- **HC3** Escala = 1 clipe-referência + fator único medido com trena + **erro% medido e EXIBIDO no pitch**. Clipes extras = qualitativos, sem claims numéricos. Sem módulo de calibração novo.
- **HC4** Demo e pré-banca com ZERO rede: ativos pré-baked (vídeo narrado de 30s + PNG) + ao vivo só CSV no Excel/kanban split-screen; GLB estático = fallback. Claim "visualizar no celular" FORA do pitch. HF Space = aspiração, nunca execução.
- **HC5** v1 sem loop closure (#78) nem merge de regravação (#45): UM monorun por take, sobreposição na captura. O protocolo da visita é a única chance.
- **HC6** FREEZE demo+deck **02/12 18h**; depois só 3h de ensaio/resumo. Checkpoint de abort **01/12 08h**. Durante o evento: main única, git/CI fora das janelas de trabalho, nenhum worktree novo em dia de banca.
- **HC7** Sanitização de nameplates = revisão humana LOCAL, checklist impresso de 3 colunas (tag real? confidencial? legível?), na noite da captura. Blur de PII + strip de EXIF antes de processar fora do laptop. Nunca via serviço de terceiros.
- **HC8** ID definido DENTRO do protocolo de captura: `{AREA}_{DATA}_{TAKE}` no nome do arquivo. As 3 visões consomem a mesma chave. Sem merge manual depois.
- **HC9** Contrato mínimo: **GLB + layout.geojson + CSV-espelho** (id, nome, categoria, x/y, área, processos[]). `assets.json`/`poses.json` NÃO entram — só voltam via PR com consumidor nomeado.
- **HC10** O que pontua: protótipo de BAIXA fidelidade + resumo + pitch 5min+3. Banca não pontua código/repo. Desempate = critérios V e IV.

---

## 2. Tabela de decisões (fechadas no debate — não reabrir)

| ID | Decisão em uma linha |
|----|----------------------|
| D1 | Processos não são produto: coluna do CSV + legenda de cor. "Editar" = abrir CSV no Excel — isso É a demo de interoperabilidade. |
| D2 | GPU: laptop CUDA = plano A; 2º provedor pré-criado = fallback com teste de 10 min no checkpoint. Heartbeat 5 min faz failover; o humano das 08h é GATE de abort. Dispatcher dinâmico: NÃO. |
| D3 | Design por teste empírico até 01/12 12h: 2 candidatas ("Painel Aberto" #F8F9FA vs escura) fotografadas sob o PROJETOR real. Acento único #22D3EE (ação); #FACC15 só alerta. Barlow Condensed + IBM Plex Mono. NBR 5410 só na hero screen. Vermelho/verde com rótulo textual. Paleta vira ADR. |
| D4 | Produto batizado (forte: "PLANTA VIVA"; gate Q4). LingBot-Map v1 só em nota de stack. |
| D5 | Demo = 30s screen-recording narrado (corredor→mapa, pré-renderizado) + 30s ao vivo split-screen CSV→Excel/kanban + GLB/PNG estático de anexo. Point cloud = bônus de 30s no fim. |
| D6 | Valor por audiência: TW = "nameplate geo-ancorado consultável = orçar sem revisitar". Banca = interoperabilidade provada em 30s + erro% transparente. Mentor = citação literal no slide V, com fonte. CAC~R$0 está MORTO. |
| D7 | Captura assíncrona: celular trabalha em paralelo aos builds do laptop (fila de takes). Pendência = bônus, nunca bloqueio. |
| D8 | Netlify segue valendo porque o conteúdo é fictício (HC1). Secrets só quando houver site. |

**Decisões de checkpoint:**

| Quando | Decisão | Quem |
|--------|---------|------|
| 01/12 08h | GO / ABORT do 3D (Track B) | Dono (1 linha no Telegram) |
| 01/12 12h | Paleta clara vs escura (fotos do projetor) | Equipe + dono |
| 02/12 12h | Nome do produto (Q4) | Dono + time |
| 02/12 18h | FREEZE demo+deck | Líder |

---

## 3. Orçamento de tempo (~30h reais)

| Fase | Janela | Horas | Track |
|------|--------|-------|-------|
| F0 Largada+visita | 30/11 14h–17h | tempo de evento | A+B |
| F1 Noite da captura | 30/11 18h–23h | 6h | A+B+C |
| F2 Manhã do run | 01/12 08h–12h | 6h | A+B+C |
| F3 Tarde/noite | 01/12 12h–23h | 9h30 | A+B |
| F4 Dia do freeze | 02/12 08h–18h | 5h15 | A |
| F5 Pós-freeze | 02/12 18h–21h | 3h (só ensaio/resumo) | A |
| F6 Dia da banca | 03/12 | tempo de evento | A |

**Três trilhas paralelas:**
- **Track A** (pontuado, sempre vivo): protótipo baixa-fi, CSV/Excel, deck, business case, resumo, ensaios.
- **Track B** (3D, pode morrer às 08h de 01/12 sem infectar A): captura → sanitização → monorun v1 → GLB/geojson/PNG → fator+erro% → vídeo 30s.
- **Track C** (design/marca): candidatas no projetor → ADR → nome.

---

## 4. Fases e tarefas

### F0 — Largada + visita técnica · 30/11, 14h–17h

**T0.1 — B1: desafio real mapeado (validar na largada)** — Equipe + mentor. Frase de problema confirmada com a TW às 14h; registro vivo em `docs/privado/` (gitignored, 5.1.f). Pronto quando: frase validada; zero paráfrase da demanda em repo público.

**T0.2 — Protocolo de captura + take referencial (a única chance — HC5)** — estudante-câmera + mentor. Primeiros 10 min = teste de flash/HDR em painel metálico (R1). Ângulos oblíquos em painéis, sobreposição alta, UM passeio contínuo por take. Arquivo = `{AREA}_{DATA}_{TAKE}` ANTES de gravar (HC8). Fotos SEPARADAS de nameplates em alta resolução. Mentor valida legenda de ativos na hora (R7). Pronto quando: ≥1 clipe-referência + fotos nomeadas no namespace + legenda validada.

**T0.3 — Fator de escala: trena no corredor de referência** — mentor + estudante. Medir distância conhecida no corredor do clipe-referência; anotar valor real + ID do take. Pronto quando: medida registrada associada ao take.

**T0.4 — Gate Q3 com o mentor** — Dono (pergunta de 1 linha). Número de dor + disponibilidade 01/12. Pronto quando: número+fonte registrados OU "sem número" → slide V só com citação literal.

### F1 — Noite da captura · 30/11, 18h–23h (6h)

**T1.1 — Sanitização local dos nameplates (1h30)** — Equipe no laptop. Checklist 3 colunas foto a foto; blur PII + strip EXIF antes de qualquer processamento fora do laptop (HC7). Dúvida → tag `a-confirmar` (status visível, não erro — R2). Pronto quando: 100% com carimbo de hora + revisor; nada real sai do laptop.

**T1.2 — Setup GPU plano A + fallback (1h30) — requer Q2** — Operador GPU. Baixar pesos **v1** (verificar tag; nunca v2, HC2); `demo.py` com vídeo de teste de 60s no laptop CUDA; conta do 2º provedor pré-criada e logada (D2); caveat #118 rascunhado em `docs/decisoes.md`. Pronto quando: teste de 60s gera GLB; fallback abre; v1 confirmada por escrito.

**T1.3 — NovaVolt: CSV-espelho + layout.geojson sintéticos (1h30)** — estudante de Sistemas. Contrato mínimo (HC9); processos = coluna + legenda (D1); IDs no namespace (HC8). Pronto quando: CSV abre no Excel sem wizard; geojson valida; 3 visões consomem a mesma chave; 100% sintético. **Nunca espera o 3D.**

**T1.4 — B2: storyboard do pitch (7 slides, um por critério I–V) (1h30)** — Equipe. Abertura nomeia o desafio da TW; II = interoperabilidade; V = citação + erro%. Esboço papel/2D do fluxo entre áreas. Pronto quando: 7 títulos + frase de evidência por slide.

### F2 — Manhã do run · 01/12, 08h–12h (6h)

**T2.1 — CHECKPOINT 08h: gate de abort do 3D (30 min) — DECISÃO DO DONO** — Dono responde `GO`/`ABORTA` no Telegram. Heartbeats já reportaram; teste de 10 min no fallback rodou antes. Com GLB de teste ok → GO; sem GPU viável → ABORTA, pitch 100% Track A, sem luto (R4). Pronto quando: decisão registrada em `docs/decisoes.md` com hora.

**T2.2 — Monorun v1 do take referencial (2h ativas) — só se GO** — Operador GPU. UM run por take (HC5), `--keyframe_interval` p/ sequência longa, backend conforme VRAM. Celular captura takes extras na fila enquanto a GPU roda (D7). Exportar GLB + projeção top-down → PNG + layout.geojson. Pronto quando: GLB abre OFFLINE; PNG gerado; nenhum "consertar depois" planejado.

**T2.3 — Design: 2 candidatas sob o PROJETOR real (1h30)** — Equipe. Mocks NovaVolt (clara vs escura), fotografadas no projetor do ambiente. Acento #22D3EE; #FACC15 só alerta; Barlow Condensed + IBM Plex Mono; daltonismo respeitado (rótulo textual). NBR 5410 só na hero. Pronto quando: fotos arquivadas + escolha até 12h + **ADR de paleta**.

**T2.4 — B3: protótipo de baixa fidelidade (2h)** — Equipe + mentor; croqui de Edificações (R7). HTML autocontido OFFLINE com as 3 visões consumindo a mesma chave de ID + versão física papel/2D. Pronto quando: HTML abre em modo avião e percorre o fluxo; protótipo físico existe.

### F3 — Tarde/noite · 01/12, 12h–23h (9h30)

**T3.1 — Calibração: fator único + erro% (1h) — só se GO** — Operador + mentor. Fator = trena (T0.3) ÷ reconstruído; erro% = |reconstruído×fator − real| / real, documentado. Sem módulo novo (HC3). Pronto quando: fator e erro% registrados; número pronto p/ slide.

**T3.2 — Rotulagem VLM de ativos → CSV local (1h30) — só se GO** — Sistemas. VLM sobre keyframes geo-referenciados; dúvidas → `a-confirmar`. Resultado real SÓ no laptop; demo pública usa NovaVolt. Pronto quando: ativos no CSV local com a mesma chave.

**T3.3 — Vídeo de 30s narrado, pré-renderizado (1h30) — só se GO** — Equipe. Screen-recording corredor→mapa nascendo + narração; arquivo local; cópia no pendrive (HC4/R3). Pronto quando: roda offline no laptop e no pendrive.

**T3.4 — B4: tese de interoperabilidade (30 min)** — Mentor TW. 1 slide: padrões abertos (Unified Namespace/Sparkplug B, MQTT, OPC UA), prova = demo CSV→Excel (D1). Pronto quando: tese em 1 frase + padrões nomeados.

**T3.5 — B5: business case + citação do mentor (2h)** — Equipe + mentor. "Quem paga, quanto, o que a TW ganha, custo marginal por cliente". Slide V = citação LITERAL com fonte; número só se veio do Q3; métrica fabricada PROIBIDA (D6). Pronto quando: cada número com fonte ou marcado como estimativa.

**T3.6 — docs/decisoes.md + anexo técnico (1h)** — Líder. ADRs: paleta, v1-only + #118, contrato mínimo, escala/erro%, checkpoint. Anexo técnico de 1 página ("onde está o tech?" — R5). Pronto quando: 5 ADRs + anexo imprimível.

**T3.7 — Montagem do deck (2h)** — Equipe. 7 slides com paleta/tipografia travadas; erro% no slide de escala; citação no V; tese no II; nome provisório até Q4. Pronto quando: deck abre offline; zero claim "viewer no celular"; zero métrica sem fonte.

### F4 — Dia do freeze · 02/12, 08h–18h (5h15)

**T4.1 — Demo split-screen ao vivo: CSV→Excel/kanban (1h30)** — Equipe. 30s ao vivo: editar processo no Excel → kanban/legenda reflete (D1). GLB/PNG = anexo/fallback. Tudo offline. Pronto quando: sequência executada 3× sem rede; fallback em 1 clique.

**T4.2 — Resumo da solução (1–2 páginas) + nota de submissão (1h30)** — Líder + mentor. Linguagem de negócio; nota de stack "LingBot-Map v1 (Apache-2.0)" + caveat #118; produto = camadas de dados, não o modelo. Pronto quando: resumo entregue ao mentor.

**T4.3 — Gate Q4: nome + deck final (30 min)** — Dono + time (1 linha). Nome travado consistente em deck+resumo+protótipo.

**T4.4 — B7: checklist de véspera + auditoria HC1 (1h)** — Líder. `docs/edital/submissao.md`; repo/Netlify = só NovaVolt; grep de tags reais = 0; EXIF stripped; pendrive com tudo. Pronto quando: auditoria registrada (0 vazamentos).

**T4.5 — Ensaio 1 cronometrado (30 min)** — Equipe. Ajustes de ORALIDADE (deck não muda mais). Pronto quando: ≤5 min registrado.

**T4.6 — FREEZE 18h (15 min)** — Líder. Cópia carimbada local + pendrive; construir é PROIBIDO (HC6).

### F5 — Pós-freeze · 02/12, 18h–21h (3h — só ensaio/resumo)

**T5.1 — Ensaios 2 e 3 + Q&A (1h30)** — Equipe. Q&A ensaiado: "onde está o tech?" → anexo; "precisão?" → erro% transparente; "roda no celular?" → vídeo pré-baked; "licença?" → v1 Apache + nota #118. Pronto quando: 3 ensaios ≤5 min + 4 respostas.

**T5.2 — Ajustes finais do resumo (1h30, texto apenas)** — Líder + mentor. Nenhum ativo novo.

### F6 — Dia da banca · 03/12 (construir é PROIBIDO)

**T6.1 — Pré-banca 8h–11h30** — feedback vira ajuste de ORALIDADE, nunca construção.
**T6.2 — Passada final + demoday 14h–17h** — ambiente da escuderia: protótipo físico + laptop offline + pendrive. Pitch 5min + 3min. Pronto quando: ≤8 min totais; 3 entregáveis presentes.

---

## 5. BÔNUS (fora das 30h — nunca bloqueiam nada)

- **B-1** Takes extras qualitativos (fila D7) como B-roll.
- **B-2** Point cloud ao vivo/gravado: 30s no FIM, nunca o centro.
- **B-3** B8: README público + demo NovaVolt (prova de execução, não pontua).
- **B-4** HF Space: aspiração mencionada; jamais execução (HC4).

---

## 6. Paralelismo e dependências

- B1 gateia TODO o conteúdo (B2, B3, B5).
- Cadeia 3D: Q1 → T0.2/T0.3 → T1.1 → Q2/T1.2 → T2.1 (GO) → T2.2 → T3.1/T3.2 → T3.3. Elo quebrado = Track B morre no checkpoint; Track A não espera.
- T1.3 (NovaVolt) e T2.4 (protótipo) independem do 3D desde 30/11.
- T2.3 → T3.7 → T4.3; T1.4 → T3.7. B5 precisa de B1+Q3; B6 de B2+B3.
- Dono age só nos gates (Q1–Q4, checkpoint, nome) — sempre 1 linha via Telegram/herdr (R8).

---

## 7. O que NÃO fazer

1. Pesos v2 (CC-BY-NC) em qualquer ponto (HC2).
2. Dado real da fábrica em repo/Netlify/PR/material externo (HC1).
3. Claim "visualizar no celular"; HF Space como execução (HC4).
4. `assets.json`/`poses.json` no contrato (HC9).
5. Módulo de calibração novo; "escala métrica absoluta" (HC3).
6. Dispatcher dinâmico de GPU; SSH interativo longo pro dono (D2/R8).
7. Sanitização via Telegram/terceiros (HC7).
8. Métrica fabricada; número sem fonte (D6).
9. NBR 5410 como design system; paleta sem teste no projetor (D3).
10. "Consertar depois" em captura; merge manual de IDs (HC5/HC8).
11. Construir após 02/12 18h; worktree novo em dia de banca (HC6).
12. Nome "Diário de Obra"; deletar camada de processos (é coluna do CSV — D1).

---

## 8. Verificação final (checklist pré-freeze, 02/12 18h)

- **V1 — Modo avião:** vídeo 30s roda, CSV abre no Excel, split-screen executa, fallback abre, deck abre — zero rede. (HC4/R3)
- **V2 — Auditoria HC1:** só NovaVolt no público; grep de tags reais = 0; EXIF stripped; checklist HC7 carimbado.
- **V3 — Cronômetro:** 3 ensaios ≤5 min. (B6)
- **V4 — Entregáveis:** resumo + protótipo (físico e HTML offline) + pitch; B7 assinado.
- **V5 — Escala:** trena registrada, fator aplicado, erro% NO slide. (HC3)
- **V6 — Decisões:** `docs/decisoes.md` com 5 ADRs + anexo técnico. (R5/R6)
- **V7 — Redundância:** pendrive com cópia congelada; GLB estático de fallback. (HC4/HC6)

---

## 9. Integração com o backlog B1–B8

| Backlog | Tarefa | Janela |
|---------|--------|--------|
| B1 desafio mapeado | T0.1 | 30/11 largada (conteúdo já no repo) |
| B2 storyboard pitch | T1.4 → T3.7 | 30/11 noite → 01/12 noite |
| B3 protótipo baixa-fi | T2.4 | 01/12 manhã |
| B4 tese interoperabilidade | T3.4 | 01/12 tarde |
| B5 business case | T3.5 (+T6.1 oral) | 01/12 noite |
| B6 ensaios 3× | T4.5 + T5.1 + T6.2 | 02–03/12 |
| B7 checklist véspera | T4.4 | 02/12 até 18h |
| B8 README + demo | B-3 (BÔNUS) | pós-evento se folga |

**Regra de ouro:** o Track A (o que pontua) nunca espera o Track B (o que impressiona). O 3D é ativo de credibilidade com erro% transparente — não é o produto. O produto é a camada de dados interoperável: **nameplate geo-ancorado consultável = orçar sem revisitar**.
