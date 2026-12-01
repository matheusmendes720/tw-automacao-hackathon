# Índice central — grafo de conhecimento (TW Automação · GP SENAI 2026)

> **Repo privado e fonte única.** Este índice descreve o conhecimento do repositório; não copia
> conteúdo do brief. `docs/privado/` fica **fora** do grafo (5.1.f) — existe um nó que o declara, e mais nada.
> Data: 01/12/2026 · Base: `main` · Portão: `scripts/validar-indice.mjs`.

## TL;DR

Este é o **índice central** do repositório: cada documento é um **nó** com tipo e caminho; cada relação é
uma **aresta** com tipo. As arestas `cita` são **derivadas** do próprio texto (as menções `docs/...` que os
documentos já fazem); as arestas tipadas são **declaradas** aqui, com o porquê. O grafo em forma
consumível está em `docs/grafo.json`, gerado a partir deste ficheiro e verificado pelo portão — se os dois
divergirem, o CI falha.

**Números de hoje:** 59 nós, 30 arestas declaradas, as derivadas contadas pelo portão; 5 pendências de
referência e 1 divergência registadas no §6.

**Como se usa:** §1 dá a porta de entrada por pergunta; §2 é o registo; §3 e §4 são as arestas; §5 é o
mapa; §6 é a dívida conhecida; §7 é a regra para acrescentar um nó e o dono de cada família de ids.

## 1. Por onde começar

| Se queres | Começa em | Depois |
|---|---|---|
| entender o desafio e o que a banca mede | `edital/regras` · `edital/avaliacao` | `desafio/brief` · `edital/backlog` |
| saber o que a TW faz e onde perde dinheiro | `conhecimento/engenharia-reversa` | `conhecimento/evidencia` · `conhecimento/antitese` |
| ver as duas peças entregues | `artefato/analise-cliente` · `artefato/produto-pauta` | `spec/product-ux` · `artefato/diagramas` |
| construir o módulo de PCP | `solucao/requisitos-pcp` | `dataset/catalogo` · `spec/product-ux` · `app/pcp` |
| defender a solução na banca | `solucao/resumo` · `solucao/business-case` | `pitch/slide6` · `pitch/b-roll-5min` · `pitch/video-batches` · `artefato/panorama` |
| ver o insert do pitch em vídeo | `pitch/video-story` | `artefato/video-story` |
| saber o que sai se o repo voltar a público | `processo/publicacao` | `contrato/agents` · `edital/regras` |
| continuar de onde o trabalho parou | `processo/progresso` | `edital/backlog` · `contrato/readme` |

## 2. Nós

| id | tipo | caminho | o que é |
|---|---|---|---|
| `contrato/readme` | contrato | `README.md` | Visão do repo, estrutura, a solução PAUTA, princípios de trabalho e status |
| `contrato/agents` | contrato | `AGENTS.md` | Contrato operacional: fluxo worktree→PR→merge, convenções, sigilo, fora de escopo |
| `contrato/contributing` | contrato | `CONTRIBUTING.md` | Padrões de commit, branches, fluxo completo e os gates de CI |
| `edital/procedimento` | edital | `docs/edital/PROCEDIMENTO.md` | Pipeline de análise do edital, executado em 30/11/2026 |
| `edital/regras` | edital | `docs/edital/regras.md` | Exigências do Regulamento GJUR26006685: elegibilidade, entregáveis, IP, sigilo 5.1.f |
| `edital/avaliacao` | edital | `docs/edital/avaliacao.md` | Critérios I–V da banca, notas 1–5 e a ordem de desempate |
| `edital/backlog` | edital | `docs/edital/backlog.md` | Backlog pós-edital B1–B8 com estado |
| `edital/submissao` | edital | `docs/edital/submissao.md` | Checklist de submissão e conformidade |
| `pesquisa/osint-v2` | pesquisa | `docs/pesquisa/tw-automacao-osint-v2.md` | OSINT de aprofundamento da TW: registro, CNAE, fábrica, fornecedores, lacunas |
| `pesquisa/patrocinadora` | pesquisa | `docs/pesquisa/tw-automacao-patrocinadora.md` | Dossiê da patrocinadora, com fontes e o que é lacuna de coleta |
| `pesquisa/normas-sst` | pesquisa | `docs/pesquisa/normas-sst-ergonomia-qualidade.md` | O que NR-17/01/04/10/11, IEC 61439 e NIOSH exigem de uma oficina de montagem |
| `pesquisa/casos-skids` | pesquisa | `docs/pesquisa/casos-instalacao-skids-brasil.md` | Casos de instalação de skids e quadros: as cinco fases, requisitos e lead times |
| `pesquisa/arquitetura-interop` | pesquisa | `docs/pesquisa/arquitetura-interoperabilidade.md` | Interoperabilidade industrial: OPC UA na borda, ISA-95, broker, histórico |
| `pesquisa/lingbot-map` | pesquisa | `docs/pesquisa/lingbot-map.md` | LingBot-Map como base do mapeamento da fábrica: veredito, licença e riscos |
| `pesquisa/lingbot-prototipagem` | pesquisa | `docs/pesquisa/lingbot-map-prototipagem.md` | Prototipagem do gémeo digital medida nesta máquina, não estimada |
| `pesquisa/fluxo-montagem` | pesquisa | `docs/diagnostico-fluxo-montagem.md` | Diagnóstico do fluxo de montagem e guião de observação da visita técnica |
| `pesquisa/roadmap-lingbot` | pesquisa | `docs/roadmap-lingbot.md` | Roadmap LingBot-Map × TW: tarefas, checkpoints e ADRs planeados |
| `desafio/brief` | desafio | `docs/desafio/brief.md` | Brief da TW (sigilo 5.1.f): comportamentos, restrições e non-goals |
| `desafio/design` | desafio | `docs/desafio/design.md` | Plano de design do artefacto pelo método effective-html |
| `conhecimento/diagnostico` | conhecimento | `docs/knowledge-base/diagnostico-sintese.md` | Diagnóstico sintetizado da TW e as lacunas L1–L7 |
| `conhecimento/antitese` | conhecimento | `docs/knowledge-base/antitese.md` | Anti-tese: as premissas do PAUTA testadas até quebrarem |
| `conhecimento/proposicoes` | conhecimento | `docs/knowledge-base/proposicoes.md` | Proposições técnicas: modelo de dados, datasets para prototipagem, indicadores |
| `conhecimento/evidencia` | conhecimento | `docs/knowledge-base/evidencia-base.md` | Base de evidência com citações numeradas e lacunas de coleta |
| `conhecimento/engenharia-reversa` | conhecimento | `docs/knowledge-base/engenharia-reversa-negocio.md` | Engenharia reversa do negócio: onde o dinheiro se perde e por quê |
| `spec/design-system` | spec | `docs/knowledge-base/artifact-design-system.md` | Design system dos artefactos: princípios, tokens, componentes e estados |
| `spec/product-ux` | spec | `docs/knowledge-base/product-ux.md` | UX e tokens do protótipo `produto-pauta.html`: abas, widgets, regras espelhadas (tokens da §1 desactualizados, ver §6) |
| `spec/prototipo-brief` | spec | `docs/prototipo/brief.md` | Brief do artefacto PAUTA: o que a banca vê e o que fica de fora |
| `spec/prototipo-states` | spec | `docs/prototipo/states.md` | Os seis estados do artefacto, com gatilho e resultado visível |
| `spec/plano-product` | spec | `prototypes/plano/product.md` | Spec do protótipo do produto de dados em seis vistas |
| `artefato/analise-cliente` | artefato | `docs/artifacts/analise-deep-cliente.html` | Dossiê navegável: OSINT, engenharia reversa, knowledge graph e casos com dataset |
| `artefato/produto-pauta` | artefato | `docs/artifacts/produto-pauta.html` | Protótipo interativo do PAUTA: seis abas, poka-yoke do kit, medidor de capacidade e checklist de expedição (variante dark; ver §6) |
| `artefato/diagramas` | artefato | `docs/knowledge-base/diagramas.html` | Quatro vistas da engenharia reversa: cadeia de valor, processo, causas, capacidade |
| `artefato/prototipo-baixa` | artefato | `prototipo.html` | Protótipo de baixa fidelidade do PAUTA, autossuficiente, na raiz |
| `artefato/plano-6vistas` | artefato | `prototypes/plano/index.html` | Protótipo do produto de dados em seis vistas, offline |
| `artefato/panorama` | artefato | `docs/panorama/panorama.html` | Painel de operação noturno: a direção de arte do pitch |
| `artefato/mood-board` | artefato | `docs/panorama/mood-board.html` | Mood board da direção de arte |
| `artefato/wireframe` | artefato | `docs/panorama/wireframe.html` | Wireframe de três direções de interface |
| `artefato/b-roll-5min` | artefato | `docs/pitch/b-roll-pauta-5min.html` | Previz interativo do insert do pitch: toca os 10 quadros com o tempo de cada plano e a legenda do áudio |
| `artefato/video-story` | artefato | `docs/pitch/video-story/` | Pacote do animatic do insert: MP4 de 24 s com locução PT-BR, legendas, as falas e o pipeline que o monta |
| `dataset/catalogo` | dataset | `docs/datasets/dataset-catalog.md` | Catálogo dos seis CSV sintéticos DEMO e as suas convenções |
| `dataset/csv` | dataset | `docs/datasets/` | Os seis CSV DEMO: ordens, capacidade, apontamentos, tempos-padrão, materiais, instalações |
| `solucao/resumo` | solucao | `docs/solucao/resumo-solucao.md` | Documento canónico da solução: Lean Canvas, business case e pitch |
| `solucao/business-case` | solucao | `docs/solucao/business-case.md` | Business case com âncoras externas verificadas e análise de sensibilidade |
| `solucao/requisitos-pcp` | solucao | `docs/solucao/requisitos-pcp.md` | Requisitos do módulo de PCP: as regras RN-01 a RN-06 que a UI espelha |
| `pitch/slide6` | pitch | `docs/solucao/slide6-roteiro.md` | Roteiro do slide 6, "os números", para o critério V |
| `pitch/b-roll-5min` | pitch | `docs/pitch/b-roll-pauta-5min.md` | Roteiro do insert cinematográfico do pitch: 10 planos, 45 s, stings, guardrails e prompts |
| `pitch/landing-3d` | pitch | `docs/pitch/landing-3d.html` | Landing page scroll-driven com cenário 3D do skid para introdução do pitch |
| `pitch/composicao-servicos-3d` | pitch | `docs/pitch/composicao-servicos-3d.html` | Composição 3D scroll-driven das plantas de serviço da TW |
| `pitch/requisitos-simulacao-3d` | pitch | `docs/pitch/requisitos-simulacao-3d.md` | Requisitos de simulação 3D ancorados em specs reais de equipamentos |
| `pitch/video-batches` | pitch | `docs/pitch/video-plano.md` | Plano dos batches de vídeo MiniMax-H3: 3 clips por cota, âncoras, mapa de beats e prompts prontos |
| `pitch/video-story` | pitch | `docs/pitch/video-story.md` | O animatic do insert em 4 beats de 6 s: corte, locução PT-BR, guardrails, medições e os prompts I2VA por segmento |
| `processo/progresso` | processo | `docs/PROGRESSO.md` | Linha do tempo append-only, com evidência por commit ou PR |
| `processo/vsm` | processo | `docs/guia-vsm.md` | Guia de mapeamento do fluxo de valor (método, estado atual e futuro) |
| `processo/perguntas-cliente` | processo | `docs/visita-tecnica/perguntas-cliente.md` | Perguntas da visita técnica, em blocos, em linguagem natural |
| `processo/prototipo-validacao` | processo | `docs/prototipo/validation.md` | O que foi medido em browser e os defeitos fechados no artefacto |
| `processo/pacote` | processo | `docs/prototipo/pacote.md` | Pacote de entrega dos artefactos: o ZIP e as instruções de abertura |
| `processo/publicacao` | processo | `docs/prototipo/publicacao.md` | O que sai e o que fica antes de o repo voltar a ser público |
| `app/pcp` | app | `apps/pcp/README.md` | Módulo de PCP (React + Vite + TS + Vitest) — a única toolchain do repo |
| `protegido/privado` | protegido | `docs/privado/` | Notas internas sigilosas (5.1.f): fora do git e fora deste grafo |

## 3. Arestas declaradas

Só entram aqui relações que o texto dos dois lados sustenta. A citação (`cita`) não se declara — deriva-se (§4).

| de | tipo | para | porquê |
|---|---|---|---|
| `edital/avaliacao` | deriva-de | `edital/procedimento` | saiu do passo de análise do edital, que o procedimento registra |
| `edital/backlog` | deriva-de | `edital/procedimento` | o backlog B1–B8 é um dos produtos do mesmo procedimento |
| `desafio/design` | implementa | `desafio/brief` | o plano de design serve os comportamentos que o brief define |
| `spec/prototipo-brief` | implementa | `desafio/brief` | o brief do artefacto traduz o do desafio numa peça mostrável |
| `spec/product-ux` | espelha | `artefato/produto-pauta` | as regras (RN-01/02/03) e os widgets da spec estão no artefacto; os tokens da §1 não (ver §6) |
| `artefato/produto-pauta` | implementa | `solucao/requisitos-pcp` | as abas espelham RN-01, RN-02 e RN-03 (fila, FIFO, capacidade) |
| `artefato/plano-6vistas` | implementa | `solucao/requisitos-pcp` | as seis vistas do plano de produção implementam as mesmas regras |
| `artefato/analise-cliente` | visualiza | `conhecimento/engenharia-reversa` | o artefacto renderiza a engenharia reversa (e traz o seu knowledge graph) |
| `artefato/analise-cliente` | alimenta | `dataset/catalogo` | os estudos de caso do artefacto usam os datasets sintéticos DEMO |
| `artefato/diagramas` | visualiza | `conhecimento/engenharia-reversa` | o título e as quatro vistas dizem-no: diagramas da engenharia reversa |
| `dataset/catalogo` | alimenta | `app/pcp` | o catálogo diz que os CSV alimentam `forecastOrders` em `apps/pcp` |
| `solucao/business-case` | deriva-de | `solucao/resumo` | o bloco B do business case segue os números do resumo §3 |
| `pitch/slide6` | deriva-de | `solucao/business-case` | o roteiro declara a fonte dos números |
| `processo/pacote` | publica | `artefato/plano-6vistas` | o ZIP de entrega é a cópia do protótipo em `prototypes/plano/` |
| `contrato/agents` | documenta | `contrato/contributing` | o contrato manda ler o CONTRIBUTING para o guia de git |
| `spec/prototipo-states` | documenta | `artefato/prototipo-baixa` | os seis estados descrevem esse artefacto |
| `processo/prototipo-validacao` | documenta | `artefato/prototipo-baixa` | o registo de validação mede esse artefacto em browser |
| `processo/pacote` | publica | `artefato/diagramas` | o ZIP leva `diagramas.html` como entrada (a tabela do pacote lista-a) |
| `processo/publicacao` | deriva-de | `edital/regras` | a fronteira que o documento guarda é a do 5.1.f, que ele cita |
| `pitch/b-roll-5min` | deriva-de | `solucao/resumo` | o mapa do insert deriva do pitch de 7 slides que está no resumo §5 |
| `pitch/video-batches` | deriva-de | `pitch/b-roll-5min` | o plano dos batches de vídeo nasce do roteiro e do storyboard do b-roll |
| `pitch/video-story` | deriva-de | `pitch/b-roll-5min` | o corte do animatic tira os beats, os quadros e os guardrails do roteiro do insert |
| `pitch/video-story` | deriva-de | `pitch/video-batches` | os prompts I2VA por segmento vêm do plano de batches e das mesmas regras de prompt |
| `artefato/video-story` | implementa | `pitch/video-story` | o pacote (MP4, legendas, falas, pipeline) é a materialização do guia do animatic |
| `artefato/b-roll-5min` | implementa | `pitch/b-roll-5min` | o previz implementa o roteiro e a ficha técnica do insert |
| `pitch/landing-3d` | deriva-de | `pitch/b-roll-5min` | a narrativa e a direção de arte da landing vêm do roteiro do insert |
| `pitch/landing-3d` | deriva-de | `solucao/resumo` | o copy e o argumento comercial da landing vêm do resumo da solução |
| `pitch/composicao-servicos-3d` | implementa | `pitch/requisitos-simulacao-3d` | a cena 3D executa os cenários e comportamentos definidos nos requisitos |
| `pitch/requisitos-simulacao-3d` | deriva-de | `pesquisa/casos-skids` | as specs dimensionais e os cenários vêm dos casos de instalação de skid no Brasil |
| `pitch/requisitos-simulacao-3d` | deriva-de | `pitch/landing-3d` | a direção de arte, a paleta e o padrão scroll-driven são herdados da landing |

## 4. Arestas derivadas (`cita`)

Uma menção `docs/<caminho>.<md|html|csv|json>` dentro de um documento indexado **é** uma aresta `cita`
para o nó desse caminho. Não se escrevem à mão: o portão extrai-as do texto, e o `docs/grafo.json` publica-as.

Consequências, que são o motivo de existirem:

- um documento novo que cite um caminho **inexistente** faz o portão falhar — a não ser que a menção
  esteja registada em §6 com a razão (dívida conhecida);
- um documento novo que **ninguém** cite e que não cite ninguém aparece como nó isolado — hoje são dois,
  e um índice honesto mostra-os em vez de os esconder;
- mover ou renomear um ficheiro parte as arestas, e o portão diz exactamente quais.

## 5. Camadas e o grafo

```
contrato      README · AGENTS · CONTRIBUTING
                 │
edital        regras · avaliacao · backlog · submissao · procedimento
                 │
pesquisa      osint-v2 · patrocinadora · normas-sst · casos-skids · arquitetura-interop
                 │        lingbot-map · lingbot-prototipagem · fluxo-montagem · roadmap-lingbot
                 ▼
conhecimento  diagnostico · antitese · proposicoes · evidencia · engenharia-reversa
                 │
solucao       resumo · business-case · requisitos-pcp        spec  design-system · product-ux
                 │                                                    │
artefato      analise-cliente · produto-pauta · diagramas · plano-6vistas      │
                 │        prototipo-baixa · panorama · mood-board · wireframe   │
                 ▼                                                    ▼
entrega       pitch/slide6 · b-roll · video-story · processo/pacote · processo/publicacao  dataset/catalogo
```

```mermaid
graph TD
  contrato["contrato (README · AGENTS · CONTRIBUTING)"] --> edital
  edital["edital (regras · avaliação · backlog)"] --> pesquisa
  pesquisa["pesquisa (9 dossiês e diagnósticos)"] --> conhecimento
  conhecimento["conhecimento (5 documentos destilados)"] --> solucao
  solucao["solução (resumo · business case · requisitos)"] --> artefato
  spec["spec (design system · UX · estados)"] --> artefato
  artefato["artefato (9 peças navegáveis)"] --> entrega
  dataset["dataset (catálogo DEMO)"] --> artefato
  entrega["entrega (pitch · b-roll · animatic · pacote · publicação)"]
```

O que o grafo diz hoje, em três leituras:

1. **A espinha é curta.** Edital → pesquisa → conhecimento → solução → artefato. Tudo o que não se liga a
   esta cadeia é apoio (processo, contrato).
2. **Isolados:** dois, e o portão nomeia-os — `protegido/privado` por desenho (o conteúdo dele não se lê
   daqui) e `spec/design-system`, que é genérico e não documenta aquela peça em particular.
3. **As duas peças novas** (`analise-cliente`, `produto-pauta`) entram como folhas do lado dos artefatos,
   ligadas ao conhecimento e à spec — não substituem nada.

## 6. Pendências conhecidas

Duas classes. **Referência** aponta para algo que ainda não existe: o portão falha se aparecer uma nova e
falha também se uma destas desaparecer (sinal de que a dívida foi paga e a linha deve sair).
**Divergência** é julgamento humano: dois documentos descrevem coisas diferentes e o portão não a decide —
só a transporta para o grafo, para que não caia no esquecimento. Quem a fecha é o dono.

| ficheiro | menção | tipo | porquê |
|---|---|---|---|
| `docs/knowledge-base/proposicoes.md` | `docs/datasets/standard_times.csv` | caminho | nome de schema em inglês da proposta; materializou como `datasets/tempos_padrao.csv` |
| `docs/knowledge-base/proposicoes.md` | `docs/datasets/changelog.json` | caminho | log de alterações proposto e nunca implementado |
| `docs/roadmap-lingbot.md` | `docs/decisoes.md` | caminho | artefacto **planeado** na tarefa T3.6 do próprio roadmap |
| `docs/pesquisa/arquitetura-interoperabilidade.md` | `docs/normative_statements.md` | caminho | nome de schema proposto no dossiê; nunca materializado como ficheiro |
| `docs/knowledge-base/product-ux.md` | `RN-08` | id | a spec cita RN-08; o dono da numeração (`solucao/requisitos-pcp`) define RN-01 a RN-06 |
| `docs/knowledge-base/product-ux.md` | tokens `--paper`/`--accent` e o toggle de tema | divergencia | a spec descreve a versão clara do protótipo; o artefacto em `main` (PR #47) passou a dark, com outro vocabulário (`--bg`, `--ink`, `--tw-*`) e sem toggle nem `localStorage` — decidir se volta o tema duplo ou se a spec acompanha o artefacto |

## 7. O portão, e a regra para acrescentar um nó

**Nomenclatura.** Uma família de ids tem **um** dono: é o documento que a define. Quem mais a cita está a
referenciar, não a definir.

| família | dono |
|---|---|
| `RN-xx` | `solucao/requisitos-pcp` |

A classe `divergencia` do §6 não tem verificação automática: o portão transporta-a para o grafo e nada mais.

`node scripts/validar-indice.mjs` (e, no CI, o passo "O índice central está em sintonia" do
`validate-repo.yml`):

1. todo `caminho` de §2 existe no disco;
2. nenhum `id` repetido;
3. toda a aresta declarada (§3) aponta para ids que existem em §2;
4. **nenhum conhecimento órfão**: todo `docs/**/*.{md,html}` versionado (fora de `docs/privado/` e do
   próprio índice) é nó de §2;
5. **nenhuma menção pendurada nova**: toda menção a `docs/...` resolve para um nó, ou está em §6;
6. **nenhum `RN-xx` pendurado novo**: todo id de regra citado é definido em algum documento indexado,
   ou está em §6;
7. `docs/grafo.json` é exactamente o que este ficheiro produz. Ele é **estado derivado** e é por isso que
   está versionado: agentes e ferramentas leem o grafo sem parsear markdown, e o portão recusa qualquer
   divergência entre os dois. Nunca se edita à mão — edita-se o índice e corre-se `--emit`.
8. A prova de que o portão não é vazio vive no repo: `node scripts/autoteste-indice.mjs` aplica quatro
   mutações adversariais numa cópia temporária e exige que cada uma falhe pelo motivo certo. O CI corre-o
   a seguir ao portão.

**Para acrescentar um documento:** escreve o ficheiro, acrescenta a linha em §2 (id estável, tipo,
caminho, uma linha), liga-o a pelo menos um nó em §3 se a relação não for uma citação, corre
`node scripts/validar-indice.mjs --emit` e commita os dois ficheiros juntos. Um documento sem nó faz o
CI falhar — é de propósito. Uma pasta com ficheiros que não são documentos (os CSV, por exemplo) é um nó
dela mesma: as menções aos ficheiros dentro dela resolvem por contenção.

## Sources

- Estrutura e regras do repo: `README.md`, `AGENTS.md`, `CONTRIBUTING.md`.
- Regulamento: `docs/edital/regras.md` (digest do `GJUR26006685`, 12 páginas).
- Medição do grafo (39 documentos, 76 arestas, 3 menções mortas): feita em 01/12/2026 sobre `main` em
  `3aedc43`, com o próprio `scripts/validar-indice.mjs`.
- Convenção de forma (TL;DR → secções numeradas → Sources) e de sigilo: `docs/AGENTS.md` do repo privado
  e a cláusula 5.1.f do edital.