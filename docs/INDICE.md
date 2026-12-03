# Índice central — grafo de conhecimento (TW Automação · GP SENAI 2026)

> **Repositório público e fonte única.** Este índice descreve o conhecimento do repositório; não copia
> conteúdo do brief — que foi retirado para `docs/privado/arquivo/`, fora do git. `docs/privado/`
> fica **fora** do grafo (5.1.f) — existe um nó que o declara, e mais nada.
> Data: 01/12/2026 · Base: `main` · Portão: `scripts/validar-indice.mjs`.

## TL;DR

Este é o **índice central** do repositório: cada documento é um **nó** com tipo e caminho; cada relação é
uma **aresta** com tipo. As arestas `cita` são **derivadas** do próprio texto (as menções `docs/...` que os
documentos já fazem); as arestas tipadas são **declaradas** aqui, com o porquê. O grafo em forma
consumível está em `docs/grafo.json`, gerado a partir deste ficheiro e verificado pelo portão — se os dois
divergirem, o CI falha.

**Números de hoje:** 114 nós, 176 arestas declaradas, 314 citações; 8 pendências de
referência e 2 divergências registadas no §6.

**Como se usa:** §1 dá a porta de entrada por pergunta; §2 é o registo; §3 e §4 são as arestas; §5 é o
mapa; §6 é a dívida conhecida; §7 é a regra para acrescentar um nó e o dono de cada família de ids.

## 1. Por onde começar

| Se queres | Começa em | Depois |
|---|---|---|
| entender o desafio e o que a banca mede | `edital/regras` · `edital/avaliacao` | `edital/backlog` |
| ver o produto e as peças entregues | `artefato/produto-pauta` · `artefato/plano-6vistas` | `spec/product-ux` · `artefato/diagramas` |
| ver o ciclo administrativo da OS em seis diagramas | `artefato/diagramas-ciclo-os` | `spec/diagramas-ciclo-os` · `artefato/ciclo-os` |
| ler a operação peça a peça e o seu diagnóstico | `artefato/relatorio-ciclo-os` | `artefato/diagramas-ciclo-os` · `artefato/ciclo-os` |
| ver as onze peças com a fotografia de cada uma | `artefato/galeria-fotos` | `artefato/relatorio-ciclo-os` · `artefato/diagramas-ciclo-os` |
| construir o módulo de PCP | `solucao/requisitos-pcp` | `dataset/catalogo` · `spec/product-ux` · `app/pcp` |
| ver o que vendemos, a que preço e com que curva | `solucao/monetizacao` | `solucao/viabilidade` · `solucao/observabilidade` |
| ver onde o fecho do pitch se encaixa | `pitch/fecho` | `solucao/monetizacao` · `pitch/backend` |
| ver o registo que liga as três teses ao produto | `solucao/modelo-teses` | `solucao/requisitos-pcp` · `spec/product-ux` |
| ver o registo vivo da OS no telemóvel | `artefato/suprimentos` | `spec/suprimentos` · `artefato/suprimentos-logica` |
| ver quem usa a app e a jornada da OS à nota | `solucao/requisitos-suprimentos` | `artefato/suprimentos` · `artefato/suprimentos-logica` |
| ver as catorze etapas e as suas regras | `artefato/suprimentos-logica` | `conhecimento/suprimentos-logica` · `artefato/suprimentos` |
| defender a solução na banca | `solucao/resumo` · `solucao/business-case` | `pitch/slide6` · `pitch/b-roll-5min` · `pitch/video-batches` · `pitch/landing-3d` |
| escrever o pitch de 4 minutos e o texto da oratória | `pitch/roteiro-4min` | `pitch/narrativa-ciclo` · `pitch/deck` · `artefato/relatorio-ciclo-os` |
| ver o que sustenta cada lâmina do pitch | `pitch/backend` | `pitch/roteiro-4min` · `pitch/deck` · `pitch/narrativa-ciclo` |
| ver o gráfico de barras do slide 2 do pitch | `artefato/figura-s2` | `pitch/roteiro-4min` · `pitch/deck` |
| ver a ponte do tempo e do dinheiro do slide 6 do pitch | `artefato/figura-s6` | `pitch/roteiro-4min` · `solucao/business-case` |
| ver a composição de abertura do slide 1 do pitch | `artefato/figura-s1` | `pitch/roteiro-4min` · `pitch/deck` |
| decidir se um investimento compensa | `solucao/viabilidade` | `solucao/blueprint` · `solucao/lean-canvas` · `solucao/modelo` |
| decidir que stack de sistema compensa | `solucao/viabilidade-sistema` | `solucao/observabilidade` · `solucao/blueprint` |
| decidir que mercado e que caminho de crescimento | `solucao/mercado` | `solucao/viabilidade-sistema` · `solucao/observabilidade` |
| decidir que arquitectura e que stack compensa | `solucao/design` | `solucao/viabilidade-sistema` · `solucao/requisitos-pcp` |
| ver o modelo em quatro leituras | `artefato/vistas-modelo` | `solucao/mercado` · `solucao/design` |
| ler o valor de cada camada, em linguagem simples | `artefato/leitura-financeira` | `solucao/viabilidade` · `solucao/viabilidade-sistema` |
| saber o que medir e quando | `solucao/observabilidade` | `solucao/viabilidade-sistema` · `artefato/diagramas` |
| abrir a figura 3D e descer as suas camadas | `pitch/anatomia-3d` | `artefato/figura-motobomba` · `artefato/figura-painel` · `artefato/figura-incendio` · `artefato/figura-hydro-mpc` · `artefato/figura-v8` · `artefato/figura-eta` |
| ver a reserva do critério III, peça a peça | `pitch/deck` | `pitch/anatomia-3d` · `pitch/anatomia-modelos` |
| abrir a figura em 3D e rodar a peça | `artefato/figura-eta-3d` | `pitch/anatomia-3d` · `artefato/figura-motobomba-3d` · `artefato/figura-painel-3d` · `artefato/figura-incendio-3d` · `artefato/figura-hydro-mpc-3d` · `artefato/figura-v8-3d` |
| saber que modelos existem e onde cada um entra | `pitch/anatomia-modelos` | `pitch/anatomia-3d` · `pitch/composicao-servicos-3d` · `pitch/landing-3d` |
| ver que plantas virtuais 3D existem para o port web | `pesquisa/plantas-virtuais-3d` | `pitch/anatomia-3d` · `pitch/composicao-servicos-3d` |
| ver o sítio onde a cena 3D acontece | `pitch/cena-fabrica` | `pitch/composicao-servicos-3d` · `pitch/landing-3d` |
| abrir a figura desenhada e descer as suas camadas | `artefato/figura-motobomba` · `artefato/figura-painel` · `artefato/figura-incendio` · `artefato/figura-hydro-mpc` · `artefato/figura-v8` · `artefato/figura-eta` | `pitch/anatomia-3d` |
| saber onde está a planta e a cota de uma peça | `pesquisa/fontes-planta-cad` | `pesquisa/casos-skids` |
| levar o gêmeo 3D da fábrica ao nível de gestão de produção | `pesquisa/simulacao-gestao` | `pesquisa/arquitetura-interop` · `pitch/anatomia-3d` |
| ver o insert do pitch em vídeo | `pitch/video-story` | `artefato/video-story` |
| ver o insert de 58 s, plano a plano | `artefato/storyboard-broll` | `artefato/roteiro-cinematico` |
| gerar as imagens e as cenas de vídeo | `pitch/cenarios` · `pitch/frames-nano` | `pitch/dreamina-video` |
| saber o que é público e o que não sai | `processo/publicacao` | `contrato/agents` · `edital/regras` |
| continuar de onde o trabalho parou | `processo/progresso` | `edital/backlog` · `contrato/readme` |

## 2. Nós

| `contrato/readme` | contrato | `README.md` | Visão do repo, estrutura, a solução PAUTA, princípios de trabalho e status |
| `contrato/agents` | contrato | `AGENTS.md` | Contrato operacional: fluxo worktree→PR→merge, convenções, sigilo, fora de escopo |
| `contrato/contributing` | contrato | `CONTRIBUTING.md` | Padrões de commit, branches, fluxo completo e os gates de CI |
| `edital/procedimento` | edital | `docs/edital/PROCEDIMENTO.md` | Pipeline de análise do edital, executado em 30/11/2026 |
| `edital/regras` | edital | `docs/edital/regras.md` | Exigências do Regulamento GJUR26006685: elegibilidade, entregáveis, IP, sigilo 5.1.f |
| `edital/avaliacao` | edital | `docs/edital/avaliacao.md` | Critérios I–V da banca, notas 1–5 e a ordem de desempate |
| `edital/backlog` | edital | `docs/edital/backlog.md` | Backlog pós-edital B1–B8 com estado |
| `edital/submissao` | edital | `docs/edital/submissao.md` | Checklist de submissão e conformidade |
| `pesquisa/normas-sst` | pesquisa | `docs/pesquisa/normas-sst-ergonomia-qualidade.md` | O que NR-17/01/04/10/11, IEC 61439 e NIOSH exigem de uma oficina de montagem |
| `pesquisa/casos-skids` | pesquisa | `docs/pesquisa/casos-instalacao-skids-brasil.md` | Casos de instalação de skids e quadros: as cinco fases, requisitos e lead times |
| `pesquisa/arquitetura-interop` | pesquisa | `docs/pesquisa/arquitetura-interoperabilidade.md` | Interoperabilidade industrial: OPC UA na borda, ISA-95, broker, histórico |
| `pesquisa/lingbot-map` | pesquisa | `docs/pesquisa/lingbot-map.md` | LingBot-Map como base do mapeamento da fábrica: veredito, licença e riscos |
| `pesquisa/lingbot-prototipagem` | pesquisa | `docs/pesquisa/lingbot-map-prototipagem.md` | Prototipagem do gémeo digital medida nesta máquina, não estimada |
| `pesquisa/ancoras-fiscais` | pesquisa | `docs/pesquisa/ancoras-fiscais-custo.md` | Âncoras oficiais: obrigações fiscais mensais de uma fábrica industrial, custo da mão de obra administrativa e custo-hora da customização de ERP |
| `pesquisa/bibliotecas-estilo` | pesquisa | `docs/pesquisa/bibliotecas-estilo-produto.md` | As bibliotecas verificadas para o produto de dados e o registo visual de HMI industrial que evita o dashboard genérico |
| `pesquisa/fontes-planta-cad` | pesquisa | `docs/pesquisa/fontes-planta-cad-catalogo.md` | Onde está, online, a planta e a cota de catálogo de cada peça do skid e do quadro, verificadas por download |
| `pesquisa/simulacao-gestao` | pesquisa | `docs/pesquisa/simulacao-fabrica-gestao.md` | Do simulador de demonstração ao nível de gestão de fábrica: ferramentas DES, standards, caos com desenho pareado, gêmeos digitais e a ficha que mede a dispersão real da operação, com 191 fontes verificadas |
| `pesquisa/plantas-virtuais-3d` | pesquisa | `docs/pesquisa/plantas-virtuais-3d-web.md` | Plantas virtuais 3D para o browser: a anatomia mecânica interactiva, as ETAs e gêmeos digitais, e o que o port CAD→web exige, com 46 fontes verificadas |
| `spec/design-system` | spec | `docs/knowledge-base/artifact-design-system.md` | Design system dos artefactos: princípios, tokens, componentes e estados |
| `spec/product-ux` | spec | `docs/knowledge-base/product-ux.md` | UX e tokens do protótipo `produto-pauta.html`: abas, widgets, regras espelhadas (tokens da §1 desactualizados, ver §6) |
| `spec/prototipo-brief` | spec | `docs/prototipo/brief.md` | Brief do artefacto PAUTA: o que a banca vê e o que fica de fora |
| `spec/prototipo-states` | spec | `docs/prototipo/states.md` | Os seis estados do artefacto, com gatilho e resultado visível |
| `spec/plano-product` | spec | `prototypes/plano/product.md` | Spec do protótipo do produto de dados em seis vistas |
| `spec/ciclo-os` | spec | `prototypes/ciclo-os/product.md` | Spec do wireframe do ciclo completo da OS: sete portões, três vistas e o que o wireframe não decide |
| `spec/diagramas-ciclo-os` | spec | `docs/knowledge-base/ciclo-os-logica.md` | Destilado escrito das seis vistas lógicas do ciclo administrativo da OS: os portões, os rastos, as causas, o modelo de dados, a decisão e a autonomia |
| `artefato/produto-pauta` | artefato | `docs/artifacts/produto-pauta.html` | Protótipo interativo do PAUTA: seis abas, poka-yoke do kit, medidor de capacidade e checklist de expedição (variante dark; ver §6) |
| `artefato/diagramas` | artefato | `docs/knowledge-base/diagramas.html` | Quatro vistas da engenharia reversa: cadeia de valor, processo, causas, capacidade |
| `artefato/vistas-modelo` | artefato | `docs/solucao/vistas-modelo.html` | As quatro vistas do modelo de viabilidade: mercado, risco × retorno, preço e arquitectura, geradas do motor |
| `artefato/leitura-financeira` | artefato | `docs/solucao/leitura-financeira.html` | A leitura financeira da implantação: quanto vale cada camada, quando o valor chega, o que o corroi e o que decide o resto — gerada do motor |
| `artefato/prototipo-baixa` | artefato | `prototipo.html` | Protótipo de baixa fidelidade do PAUTA, autossuficiente, na raiz |
| `artefato/direcao-visual` | artefato | `docs/panorama/mood-board.html` | Mood board da peça de identidade visual: paleta, tipografia, luz, câmara, composição e frames de referência (cópia pública curada) |
| `artefato/wireframe-panorama` | artefato | `docs/panorama/wireframe.html` | Wireframe estrutural do panorama: três direções de layout para a mesma informação (cópia pública curada) |
| `artefato/plano-6vistas` | artefato | `prototypes/plano/index.html` | Protótipo do produto de dados em seis vistas, offline |
| `artefato/ciclo-os` | artefato | `prototypes/ciclo-os/index.html` | Wireframe do cockpit do ciclo administrativo da OS, em PC e telemóvel, offline |
| `artefato/diagramas-ciclo-os` | artefato | `docs/knowledge-base/ciclo-os-logica.html` | Os seis diagramas do ciclo administrativo da OS, navegáveis e sem rede, com a tabela de dados equivalente a cada vista |
| `artefato/relatorio-ciclo-os` | artefato | `docs/knowledge-base/relatorio-ciclo-os.html` | A leitura da operação: o método, as onze peças observadas lidas uma a uma, o mapa dos quatro rastos, o diagnóstico do cenário administrativo e o que continua por medir |
| `artefato/galeria-fotos` | artefato | `docs/knowledge-base/galeria-fotos.html` | A galeria das onze peças observadas: a mesma leitura do relatório com a fotografia de cada peça — a página é pública, os endereços das imagens são da equipa |
| `pitch/narrativa-ciclo` | pitch | `docs/pitch/narrativa-ciclo-os.md` | A narrativa do pitch depois da visita: a abertura, os slides, a demo e o Q&A com o ciclo da OS no centro |
| `pitch/roteiro-4min` | pitch | `docs/pitch/roteiro-4min.md` | Roteiro do pitch de 4 minutos: tokens do deck, esqueleto de 7 slides com tempos medidos, o texto da oratória do problema e do diagnóstico, os subtítulos e as âncoras dos slides 4 a 7, e a semiótica dos visuais |
| `pitch/roteiro-pre-banca` | pitch | `docs/pitch/roteiro-pre-banca.md` | O guião da versão pré-banca: 4:00 de palco palavra a palavra, com o insert de 25 s, a reserva de perguntas e o portão que mede tudo |
| `pitch/backend` | pitch | `docs/pitch/backend-pitch.md` | O backend do pitch: a análise das sete lâminas, o texto de fundo, a crítica aos visuais, as peças novas propostas, o registo das decisões fixadas e a ficha de afirmações do palco |
| `artefato/figura-s2` | artefato | `docs/pitch/figura-s2.html` | A figura S2 do pitch: o gráfico de barras dos três números de contexto de mercado, com a fonte impressa em cada barra e o aviso de que nenhum deles é sobre a TW |
| `artefato/figura-s6` | artefato | `docs/pitch/figura-s6.html` | A figura S6 do pitch: as nove etapas do roteiro de montagem, antes e depois, e a cadeia que fecha em R$ 3.591 por mês |
| `artefato/figura-s1` | artefato | `docs/pitch/figura-s1.html` | A figura S1 do pitch: a composição de abertura, com a espinha dos sete portões apagada e uma pessoa no centro |
| `artefato/b-roll-5min` | artefato | `docs/pitch/b-roll-pauta-5min.html` | Previz interativo do insert do pitch: toca os 10 quadros com o tempo de cada plano e a legenda do áudio |
| `artefato/video-story` | artefato | `docs/pitch/video-story/` | Pacote do animatic do insert: MP4 de 24 s com locução PT-BR, legendas, as falas e o pipeline que o monta — e o mapa vídeo→zona que diz ao simulador a que zona e a que estado pertence cada clip |
| `artefato/frames-pitch` | artefato | `docs/pitch/frames/` | Os frames em imagem do pitch: o storyboard de 10 dos slides, a série nova de 21 rotinas de cliente e o pavilhão gerado por IA do slide 1 |
| `artefato/nano-prompts` | artefato | `docs/pitch/nano-banana/` | As submissões que geraram a série nova: os pedidos JSON, os recibos com o id de cada imagem e o registo do que correu mal |
| `artefato/roteiro-cinematico` | artefato | `docs/artifacts/roteiro-cinematico-pauta.html` | Roteiro cinematográfico do PAUTA: oito cenas em formato documental, com a locução, o caso de uso e a regra que cada cena serve |
| `artefato/storyboard-broll` | artefato | `docs/artifacts/storyboard-broll-pauta.html` | Storyboard do insert de 58 s: 15 planos com cue sheet (VO, tela, som), linha do tempo e o card de sincronia com o pitch |
| `artefato/frames-storyboard` | artefato | `docs/artifacts/storyboard-web/` | Os 15 frames do storyboard em JPEG de 1280 px; os originais de 2688×1536 ficam fora do git |
| `dataset/catalogo` | dataset | `docs/datasets/dataset-catalog.md` | Catálogo dos seis CSV sintéticos DEMO e as suas convenções |
| `dataset/csv` | dataset | `docs/datasets/` | Os seis CSV DEMO: ordens, capacidade, apontamentos, tempos-padrão, materiais, instalações |
| `solucao/resumo` | solucao | `docs/solucao/resumo-solucao.md` | Documento canónico da solução: Lean Canvas, business case e pitch |
| `solucao/resumo-sinal` | solucao | `docs/solucao/resumo-sinal.md` | A proposta Sinal na íntegra: o módulo de PCP, o cenário simulado e a apresentação |
| `solucao/business-case` | solucao | `docs/solucao/business-case.md` | Business case com âncoras externas verificadas e análise de sensibilidade |
| `solucao/requisitos-pcp` | solucao | `docs/solucao/requisitos-pcp.md` | Requisitos do módulo de PCP: as regras RN-01 a RN-06 que a UI espelha |
| `solucao/modelo-teses` | solucao | `docs/solucao/modelo-dados-teses.md` | Modelo de dados que liga as três teses — rastreabilidade, micro-gerenciamento e automação de escritório — ao registo, aos eventos e aos KPI por ecrã |
| `solucao/monetizacao` | solucao | `docs/solucao/politica-de-monetizacao.md` | Política de monetização: o que se vende, os preços de equilíbrio, a curva de implantação em cinco degraus, os critérios de sucesso do piloto e o fecho do pitch |
| `pitch/fecho` | pitch | `docs/pitch/fecho-conclusao.md` | O encaixe do fecho: a lâmina 7 como conclusão de tudo — o ecrã, os 40 segundos e a reserva |
| `solucao/lean-canvas` | solucao | `docs/solucao/lean-canvas-pauta.md` | Lean Canvas de negócio da PAUTA reconstruído, com os requisitos VC-xx de cada bloco |
| `solucao/viabilidade` | solucao | `docs/solucao/viabilidade-economica.md` | Estudo de viabilidade económica a 60 meses: reconciliação, cenários, sensibilidade, Monte Carlo e portões de investimento |
| `solucao/viabilidade-sistema` | solucao | `docs/solucao/viabilidade-sistema.md` | Viabilidade do sistema de apoio à decisão: cinco escopos de implantação, fase zero, risco × retorno por perfil, limiares de equilíbrio e simulação de infraestrutura dedicada |
| `solucao/observabilidade` | solucao | `docs/solucao/observabilidade.md` | Plano de observabilidade, controlo e crescimento: dez pontos de tensão, seis pontos de optimização e o ciclo de melhoria contínua (CI-01 a CI-05) |
| `solucao/mercado` | solucao | `docs/solucao/mercado-e-crescimento.md` | O mercado e o crescimento: TAM, SAM e SOM com duas lentes, a projecção de cinco anos e o ponto óptimo bayesiano de escopo, preço e ritmo |
| `solucao/design` | solucao | `docs/solucao/design-system-study.md` | O modelo lógico, o desenho do sistema e o orçamento por arquitectura: o que se sabe, que módulos e arestas, e o retorno de A1, A2 e A3 |
| `solucao/blueprint` | solucao | `docs/solucao/blueprint-cadeia.md` | O dinheiro em cada elo da cadeia de valor: o que entra, o que sai, a alavanca e o portão |
| `solucao/modelo` | solucao | `docs/solucao/modelo/` | O modelo de viabilidade: premissas com selo, motor de cálculo, resultados derivados e testes |
| `pitch/deck` | pitch | `docs/pitch/deck.html` | Deck do pitch: 7 lâminas, uma por critério, e a reserva do kit Anatomy — variante pública, com direitos reservados |
| `pitch/guia` | pitch | `docs/pitch/README.md` | Como abrir o deck e o que fica de fora |
| `pitch/aviso` | pitch | `docs/pitch/NOTICE.md` | Aviso de direitos reservados do pitch (sem licença open-source) |
| `pitch/slide6` | pitch | `docs/solucao/slide6-roteiro.md` | Roteiro do slide 6, "os números", para o critério V |
| `pitch/b-roll-5min` | pitch | `docs/pitch/b-roll-pauta-5min.md` | Roteiro do insert cinematográfico do pitch: 10 planos, 45 s, stings, guardrails e prompts |
| `pitch/landing-3d` | pitch | `docs/pitch/landing-3d.html` | Landing page scroll-driven: o galpão com os seis modelos auditados do kit Anatomy, um por secção, em fila na nave |
| `pitch/cena-fabrica` | pitch | `docs/pitch/cena/fabrica.js` | O galpão partilhado pelas duas páginas 3D do pitch: laje, paredes de chapa, tecto, colunas, luminárias high bay, zonas pintadas e mobiliário — genérico e inventado, para a cena não ser um vazio |
| `pitch/composicao-servicos-3d` | pitch | `docs/pitch/composicao-servicos-3d.html` | Composição 3D scroll-driven das seis linhas de serviço: skid, incêndio, dosagem, booster, painel e moto-bomba |
| `pitch/requisitos-simulacao-3d` | pitch | `docs/pitch/requisitos-simulacao-3d.md` | Requisitos de simulação 3D ancorados em catálogos públicos de equipamentos |
| `pitch/anatomia-3d` | pitch | `docs/pitch/anatomia-3d.md` | Modelagem 3D em camadas com o kit Anatomy: o método, as seis figuras auditadas, as specs que as ancoram e o plano da 2.ª vaga |
| `pitch/anatomia-modelos` | pitch | `docs/pitch/cena/anatomia-modelos.js` | O catálogo único dos seis modelos do caderno: a figura, a página 3D, o manifesto, as peças, os grupos, os níveis, a pegada medida de cada um e a orientação de cada peça no pitch (produto da TW ou de um terceiro) |
| `artefato/figura-motobomba` | artefato | `docs/pitch/anatomia/motobomba.html` | Figura isométrica interativa do conjunto motobomba acoplado, em quatro camadas (tema escuro) — no site público |
| `artefato/figura-motobomba-claro` | artefato | `docs/pitch/anatomia/motobomba-light.html` | A mesma figura do conjunto motobomba acoplado, no tema claro |
| `artefato/figura-painel` | artefato | `docs/pitch/anatomia/painel.html` | Figura isométrica interativa da secção do painel de comando, em quatro camadas (tema escuro) — no site público |
| `artefato/figura-painel-claro` | artefato | `docs/pitch/anatomia/painel-light.html` | A mesma secção do painel de comando, no tema claro |
| `artefato/figura-incendio` | artefato | `docs/pitch/anatomia/incendio.html` | Figura isométrica interativa do conjunto de incêndio (NFPA 20 / NBR 16704), em quatro camadas (tema escuro) — no site público |
| `artefato/figura-incendio-claro` | artefato | `docs/pitch/anatomia/incendio-light.html` | O mesmo conjunto de incêndio, no tema claro |
| `artefato/figura-hydro-mpc` | artefato | `docs/pitch/anatomia/hydro-mpc.html` | Figura isométrica interativa do conjunto de pressurização Grundfos Hydro MPC-F com 6 bombas CR 45-4, em quatro camadas (tema escuro) — no site público |
| `artefato/figura-hydro-mpc-claro` | artefato | `docs/pitch/anatomia/hydro-mpc-light.html` | O mesmo conjunto de pressurização, no tema claro |
| `artefato/figura-v8` | artefato | `docs/pitch/anatomia/v8.html` | Figura isométrica interativa do motor V8 de 7 litros (big-block Chevrolet 427), em quatro camadas (tema escuro) — no site público |
| `artefato/figura-v8-claro` | artefato | `docs/pitch/anatomia/v8-light.html` | A mesma figura do motor V8 de 7 litros, no tema claro |
| `artefato/figura-eta` | artefato | `docs/pitch/anatomia/eta.html` | Figura isométrica interativa da ETA compacta de 100 L/s em 4 módulos de 25 L/s (SAAE Amparo/SP), em quatro camadas (tema escuro) — no site público |
| `artefato/figura-eta-claro` | artefato | `docs/pitch/anatomia/eta-light.html` | A mesma ETA compacta de 100 L/s, no tema claro |
| `artefato/figura-motobomba-3d` | artefato | `docs/pitch/anatomia/motobomba-3d.html` | A Fig 1 em three.js: a mesma geometria auditada, com a vista livre e as quatro camadas — no site público |
| `artefato/figura-painel-3d` | artefato | `docs/pitch/anatomia/painel-3d.html` | A Fig 2 em three.js: o painel de comando com a porta a dobrar a 60°, em vista livre — no site público |
| `artefato/figura-incendio-3d` | artefato | `docs/pitch/anatomia/incendio-3d.html` | A Fig 3 em three.js: o conjunto de incêndio com a porta do painel a dobrar — no site público |
| `artefato/figura-hydro-mpc-3d` | artefato | `docs/pitch/anatomia/hydro-mpc-3d.html` | A Fig 4 em three.js: o Hydro MPC com a porta do quadro a dobrar — no site público |
| `artefato/figura-v8-3d` | artefato | `docs/pitch/anatomia/v8-3d.html` | A Fig 5 em three.js: o motor V8 em secção, em vista livre — no site público |
| `artefato/figura-eta-3d` | artefato | `docs/pitch/anatomia/eta-3d.html` | A Fig 6 em three.js: a ETA de 100 L/s com as cotas em 3D, em vista livre — no site público |
| `artefato/figura-eta-dosagem` | artefato | `docs/pitch/anatomia/eta-dosagem.html` | Variante da Fig 6: a ETA compacta de 100 L/s com as cotas e a sala de quimica, a partir das constantes de catalogo |
| `pitch/video-batches` | pitch | `docs/pitch/video-plano.md` | Plano dos batches de vídeo MiniMax-H3: 3 clips por cota, âncoras, mapa de beats e prompts prontos |
| `pitch/edicoes` | pitch | `docs/pitch/edicoes.md` | O registo das edicoes do pitch deck: cada edicao tem dono, branch, base e estado; o portao validate-edicoes garante que so ha uma em curso |
| `pitch/artefactos-locais` | pitch | `docs/pitch/artefactos-locais.md` | O certificado do que vive fora do repositorio: cada peca ou esta no git, ou esta aqui com a razao |
| `pitch/video-story` | pitch | `docs/pitch/video-story.md` | O animatic do insert em 4 beats de 6 s: corte, locução PT-BR, guardrails, medições e os prompts I2VA por segmento |
| `pitch/cenarios` | pitch | `docs/pitch/scenarios.md` | Catálogo de cenários do pitch: fábricas, rotinas de cliente, produtos e serviços, e o momento visual de cada um |
| `pitch/frames-nano` | pitch | `docs/pitch/frames-nano-banana.md` | A biblioteca de prompts da série de imagens: a receita de estilo, os 21 prompts copiáveis, o pedido do fundo do slide 1 e os pedidos prontos a submeter |
| `pitch/dreamina-video` | pitch | `docs/pitch/dreamina-video.md` | Specs da via de vídeo Dreamina com few-shot prompting e as 3 cenas novas prontas a colar |
| `processo/progresso` | processo | `docs/PROGRESSO.md` | Linha do tempo append-only, com evidência por commit ou PR |
| `processo/vsm` | processo | `docs/guia-vsm.md` | Guia de mapeamento do fluxo de valor (método, estado atual e futuro) |
| `processo/prototipo-validacao` | processo | `docs/prototipo/validation.md` | O que foi medido em browser e os defeitos fechados no artefacto |
| `processo/pacote` | processo | `docs/prototipo/pacote.md` | Pacote de entrega dos artefactos: o ZIP e as instruções de abertura |
| `processo/publicacao` | processo | `docs/prototipo/publicacao.md` | A fronteira da publicação: o que é público, o que o site serve e o que nunca sai |
| `app/pcp` | app | `apps/pcp/README.md` | Módulo de PCP (React + Vite + TS + Vitest) — a única toolchain do repo |
| `protegido/privado` | protegido | `docs/privado/` | Notas internas sigilosas (5.1.f): fora do git e fora deste grafo |
| `spec/suprimentos` | spec | `prototypes/suprimentos/product.md` | Spec do protótipo mobile de suprimentos e chão: catorze etapas, o recurso de ensaio, o orçamento vivo e as premissas |
| `artefato/suprimentos` | artefato | `prototypes/suprimentos/index.html` | Protótipo mobile do gerencial de suprimentos: panorama com a cadeia, OS, índice de produtos 3D e cronograma |
| `solucao/requisitos-suprimentos` | solucao | `docs/solucao/requisitos-app-suprimentos.md` | Pesquisa de UX e requisitos: seis papéis, a jornada da OS à nota fiscal, RF/RS/RNF e o que falta medir |
| `conhecimento/suprimentos-logica` | conhecimento | `docs/knowledge-base/suprimentos-logica.md` | O destilado escrito do modelo lógico da cadeia de suprimentos e chão: as catorze etapas, os estados, as invariantes e a espera que ninguém mediu |
| `artefato/suprimentos-logica` | artefato | `docs/knowledge-base/suprimentos-logica.html` | O mesmo modelo em oito vistas navegáveis, com a tabela de dados equivalente a cada vista |

## 3. Arestas declaradas

Só entram aqui relações que o texto dos dois lados sustenta. A citação (`cita`) não se declara — deriva-se (§4).

| `edital/avaliacao` | deriva-de | `edital/procedimento` | saiu do passo de análise do edital, que o procedimento registra |
| `edital/backlog` | deriva-de | `edital/procedimento` | o backlog B1–B8 é um dos produtos do mesmo procedimento |
| `spec/product-ux` | espelha | `artefato/produto-pauta` | as regras (RN-01/02/03) e os widgets da spec estão no artefacto; os tokens da §1 não (ver §6) |
| `artefato/produto-pauta` | implementa | `solucao/requisitos-pcp` | as abas espelham RN-01, RN-02 e RN-03 (fila, FIFO, capacidade) |
| `artefato/plano-6vistas` | implementa | `solucao/requisitos-pcp` | as seis vistas do plano de produção implementam as mesmas regras |
| `artefato/plano-6vistas` | implementa | `solucao/modelo-teses` | as seis vistas implementam o registo v1 do modelo e antecipam as cinco lacunas da v2 |
| `solucao/modelo-teses` | implementa | `solucao/requisitos-pcp` | as regras MD-01 a MD-03 completam as RN-01 a RN-06 do cânon do domínio |
| `solucao/modelo-teses` | deriva-de | `solucao/observabilidade` | os KPI por ecrã do modelo são os K1 a K6 do plano de instrumentação |
| `solucao/monetizacao` | implementa | `solucao/viabilidade` | os preços de equilíbrio, os portões e a rampa de adopção saem do modelo de 60 meses |
| `solucao/monetizacao` | implementa | `solucao/viabilidade-sistema` | os escopos E1 a E4, o risco de execução e os limiares de equilíbrio são os do estudo de sistema |
| `solucao/monetizacao` | deriva-de | `solucao/observabilidade` | os critérios de sucesso são as KPI K1 a K8 com o limiar a decidir |
| `solucao/monetizacao` | implementa | `solucao/modelo-teses` | o que se vende é o registo que torna a promessa auditável |
| `solucao/monetizacao` | implementa | `solucao/lean-canvas` | as bolsas de receita e o pedido do demoday são os do canvas |
| `pitch/fecho` | implementa | `solucao/monetizacao` | o fecho leva ao palco a política, os limiares e a curva |
| `pitch/fecho` | implementa | `pitch/backend` | o encaixe e o texto pronto a colar são a camada 0 do pitch |
| `pitch/fecho` | deriva-de | `pitch/deck` | a estrutura verificada e o texto a alterar são as sete lâminas em palco |
| `artefato/ciclo-os` | implementa | `spec/ciclo-os` | o wireframe é a materialização da spec: sete portões, três vistas e as quatro acções carregadas |
| `spec/ciclo-os` | deriva-de | `solucao/requisitos-pcp` | o ciclo herda RN-04 (a data só muda com revisão explícita) e acrescenta o portão como unidade de registo |
| `pitch/narrativa-ciclo` | implementa | `artefato/ciclo-os` | a narrativa ensaia o wireframe do ciclo: a demo de 2 minutos é o clique que abre o portão seguinte com data |
| `pitch/narrativa-ciclo` | implementa | `pitch/deck` | reescreve o que se diz em cada um dos 7 slides, sem mudar a estrutura do deck |
| `pitch/narrativa-ciclo` | deriva-de | `pesquisa/ancoras-fiscais` | o custo-âncora do administrativo e o custo-hora da customização do ERP são o que o slide do negócio e o pedido têm de responder |
| `pitch/roteiro-4min` | deriva-de | `artefato/direcao-visual` | os tokens do deck e a regra 60/30/10 saem do mood board |
| `pitch/roteiro-4min` | deriva-de | `pitch/narrativa-ciclo` | o roteiro assume a abertura pós-visita, o eixo do ciclo da OS e o gancho dos sete portões |
| `pitch/roteiro-4min` | deriva-de | `artefato/relatorio-ciclo-os` | o diagnóstico dos quatro rastos e dos cinco ramos vem da leitura pública da operação |
| `pitch/roteiro-4min` | deriva-de | `pitch/deck` | é a versão de 4 minutos do mesmo arco de 7 slides do deck público |
| `pitch/roteiro-4min` | deriva-de | `solucao/business-case` | os números dos slides 6 e 7 vêm do business case, com premissa declarada |
| `pitch/backend` | deriva-de | `pitch/roteiro-4min` | o backend audita e prolonga o guião de 4 minutos: o texto de fundo, o orçamento por lâmina e a semiótica |
| `pitch/backend` | deriva-de | `pitch/deck` | o backend audita o deck em palco lâmina a lâmina: o que está escrito, o que se vê e o que está mal |
| `pitch/backend` | deriva-de | `pitch/narrativa-ciclo` | as duas âncoras e o pedido novo ficam registados com a data, sem apagar o anterior |
| `pitch/roteiro-pre-banca` | deriva-de | `pitch/deck` | é o guião de oratória da versão reformulada do deck público, com o insert e o tempo medidos |
| `pitch/roteiro-pre-banca` | deriva-de | `pitch/backend` | as três decisões do dono (§9.1–§9.3) e as correções de severidade alta vêm do backend do pitch |
| `pitch/roteiro-pre-banca` | deriva-de | `solucao/business-case` | os números falados no slide do negócio vêm do business case, com a premissa declarada |
| `pitch/backend` | deriva-de | `solucao/business-case` | os números citados vêm do business case; o backend não recalcula nenhum |
| `pitch/backend` | implementa | `edital/avaliacao` | o mapa lâmina → critério é a leitura que a banca dá nota |
| `artefato/figura-s2` | implementa | `pitch/roteiro-4min` | a figura executa a especificação do S2 do roteiro: origem comum, fonte impressa, dois grupos de medida e a legenda |
| `artefato/figura-s2` | deriva-de | `pitch/deck` | os tokens, a escala tipográfica e a caixa da figura (1180 × 1080) são os do deck público |
| `artefato/figura-s6` | implementa | `pitch/roteiro-4min` | a figura executa a especificação do S6 do roteiro: as nove etapas e a cadeia do retorno |
| `artefato/figura-s6` | deriva-de | `solucao/business-case` | os números dos slides 6 e 7, com o selo de estimativa e a banda de mercado do valor-hora |
| `artefato/figura-s1` | implementa | `pitch/roteiro-4min` | a figura executa a especificação do S1 do roteiro: o chão de fábrica, o scrim e os sete portões apagados |
| `artefato/figura-s1` | deriva-de | `pitch/deck` | os tokens, a escala tipográfica e o quadro de 1920 × 1080 são os do deck público |
| `artefato/ciclo-os` | deriva-de | `pesquisa/ancoras-fiscais` | a rotina fiscal versionada e a reserva de peça respondem às obrigações e ao custo verificados no dossiê |
| `artefato/ciclo-os` | deriva-de | `pesquisa/bibliotecas-estilo` | a cor reservada ao estado que exige acção e o registo denso do wireframe seguem a doutrina de HMI verificada no dossiê |
| `artefato/diagramas-ciclo-os` | implementa | `spec/diagramas-ciclo-os` | os seis diagramas são a materialização visual do destilado escrito |
| `artefato/diagramas-ciclo-os` | deriva-de | `artefato/ciclo-os` | a mesma espinha de sete portões, lida do lado da administração e com o modelo de dados que o wireframe só esboça |
| `artefato/diagramas-ciclo-os` | deriva-de | `pesquisa/ancoras-fiscais` | a regra de autonomia e as âncoras económicas vêm do dossiê verificado |
| `artefato/relatorio-ciclo-os` | deriva-de | `artefato/diagramas-ciclo-os` | a leitura apoia-se na mesma espinha de sete portões que os seis diagramas desenham |
| `artefato/relatorio-ciclo-os` | deriva-de | `artefato/ciclo-os` | os portões que cada peça observada fecha são os mesmos que o wireframe do ciclo desenha |
| `artefato/galeria-fotos` | deriva-de | `artefato/relatorio-ciclo-os` | a galeria é a leitura do relatório com a fotografia de cada peça: o texto vem do mesmo lugar, gerado a partir dele |
| `artefato/galeria-fotos` | deriva-de | `artefato/diagramas-ciclo-os` | os portões que cada peça fecha são os mesmos que os seis diagramas desenham |
| `spec/diagramas-ciclo-os` | deriva-de | `artefato/ciclo-os` | o destilado parte do esqueleto de sete portões, das três vistas e das quatro acções carregadas do wireframe |
| `spec/design-system` | deriva-de | `pesquisa/bibliotecas-estilo` | os tokens do design system gainham a regra que faltava: o laranja é o estado em curso, não um acento decorativo |
| `dataset/catalogo` | alimenta | `app/pcp` | o catálogo diz que os CSV alimentam `forecastOrders` em `apps/pcp` |
| `solucao/business-case` | deriva-de | `solucao/resumo` | o bloco B do business case segue os números do resumo §3 |
| `pitch/deck` | deriva-de | `solucao/business-case` | os números do slide 6 vêm do business case, com premissa declarada |
| `pitch/deck` | deriva-de | `pitch/b-roll-5min` | as lâminas 3 e 4 levam os quadros do insert em par antes/depois, com legenda e KPI |
| `pitch/guia` | documenta | `pitch/deck` | o guia diz como abrir o deck e o que fica de fora |
| `pitch/aviso` | documenta | `pitch/guia` | o aviso de direitos reservados é a regra que o guia cita |
| `pitch/slide6` | deriva-de | `solucao/business-case` | o roteiro declara a fonte dos números |
| `processo/pacote` | publica | `artefato/plano-6vistas` | o ZIP de entrega é a cópia do protótipo em `prototypes/plano/` |
| `contrato/agents` | documenta | `contrato/contributing` | o contrato manda ler o CONTRIBUTING para o guia de git |
| `spec/prototipo-states` | documenta | `artefato/prototipo-baixa` | os seis estados descrevem esse artefacto |
| `processo/prototipo-validacao` | documenta | `artefato/prototipo-baixa` | o registo de validação mede esse artefacto em browser |
| `artefato/diagramas` | alimenta | `artefato/plano-6vistas` | o mapa de processo e a curva de capacidade são a base do modelo do protótipo |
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
| `pitch/anatomia-3d` | implementa | `pitch/requisitos-simulacao-3d` | as figuras executam os requisitos: medidas reais de catálogo e de edital, camadas e a linha de serviço que cada camada serve |
| `pitch/anatomia-3d` | deriva-de | `pesquisa/fontes-planta-cad` | cada cota das figuras sai de uma fonte de catálogo verificada, listada por peça no dossiê |
| `pitch/anatomia-3d` | implementa | `pesquisa/plantas-virtuais-3d` | os quatro gestos da cena web (explode contínuo, corte ao vivo, X-ray e a proveniência do número) são os que a pesquisa verificou no sector |
| `pitch/anatomia-3d` | deriva-de | `pesquisa/plantas-virtuais-3d` | o gesto da cena web — explode contínuo, corte ao vivo, X-ray e a proveniência do número — sai das referências verificadas nesta pesquisa |
| `pitch/composicao-servicos-3d` | deriva-de | `pesquisa/plantas-virtuais-3d` | as plantas virtuais verificadas são o padrão de referência para a cena que embute os seis modelos do caderno |
| `pesquisa/simulacao-gestao` | deriva-de | `pesquisa/arquitetura-interop` | o vocabulário de OPC UA, ISA-95 e histórico vem do dossiê de interoperabilidade; esta peça aplica-o à camada de gestão |
| `pesquisa/simulacao-gestao` | documenta | `protegido/privado` | o dossiê diz como o gêmeo 3D privado sobe de demonstração a nível de gestão, sem levar material do cliente para o grafo |
| `pesquisa/fontes-planta-cad` | deriva-de | `pesquisa/casos-skids` | as famílias de peça a cotar são as oito do BOM de skid que o dossiê de casos já mediu |
| `pitch/anatomia-3d` | deriva-de | `pitch/composicao-servicos-3d` | a cena anterior dava breadth (seis skids lado a lado); a figura isométrica troca por profundidade sobre a mesma lista de linhas de serviço |
| `pitch/anatomia-modelos` | implementa | `pitch/anatomia-3d` | o catálogo é o índice que o método produz: uma linha por figura, com a pegada medida pelo conversor partilhado |
| `pitch/composicao-servicos-3d` | implementa | `pitch/anatomia-modelos` | a composição lê o catálogo e troca a maqueta pela geometria auditada nas estações do incêndio, do booster e do painel; a moto-bomba fica sempre em cena |
| `pitch/landing-3d` | implementa | `pitch/anatomia-modelos` | a landing carrega o mesmo catálogo e passa a mostrar o conjunto motobomba auditado em vez da maqueta |
| `artefato/figura-motobomba` | implementa | `pitch/anatomia-3d` | a Fig 1 materializa o método sobre a motobomba acoplada: quatro camadas, da entrega à peça de desgaste |
| `artefato/figura-painel` | implementa | `pitch/anatomia-3d` | a Fig 2 materializa o método sobre a secção do painel de comando |
| `artefato/figura-incendio` | implementa | `pitch/anatomia-3d` | a Fig 3 materializa o método sobre o conjunto de incêndio |
| `artefato/figura-motobomba-claro` | espelha | `artefato/figura-motobomba` | a variante clara é a mesma geometria com a folha de estilo do tema claro |
| `artefato/figura-painel-claro` | espelha | `artefato/figura-painel` | a variante clara é a mesma geometria com a folha de estilo do tema claro |
| `artefato/figura-incendio-claro` | espelha | `artefato/figura-incendio` | a variante clara é a mesma geometria com a folha de estilo do tema claro |
| `artefato/figura-hydro-mpc` | implementa | `pitch/anatomia-3d` | a Fig 4 materializa o método sobre o conjunto de pressurização: seis bombas CR 45-4 sobre base comum, da entrega à peça de stock |
| `artefato/figura-hydro-mpc-claro` | espelha | `artefato/figura-hydro-mpc` | a variante clara é a mesma geometria com a folha de estilo do tema claro |
| `artefato/figura-v8` | implementa | `pitch/anatomia-3d` | a Fig 5 materializa o método sobre a mecânica mais profunda que existe: o V8 de 7 litros, da entrega à peça de desgaste |
| `artefato/figura-v8-claro` | espelha | `artefato/figura-v8` | a variante clara é a mesma geometria com a folha de estilo do tema claro |
| `artefato/figura-eta` | implementa | `pitch/anatomia-3d` | a Fig 6 materializa o método sobre a engenharia mais vasta que existe: a ETA de 100 L/s, da água bruta ao filtro |
| `artefato/figura-eta-claro` | espelha | `artefato/figura-eta` | a variante clara é a mesma geometria com a folha de estilo do tema claro |
| `artefato/figura-motobomba-3d` | implementa | `pitch/anatomia-3d` | a Fig 1 em three.js: a mesma geometria auditada, com a vista livre que o desenho não tem |
| `artefato/figura-painel-3d` | implementa | `pitch/anatomia-3d` | a Fig 2 em three.js: o painel com a porta dobrada a 60° |
| `artefato/figura-incendio-3d` | implementa | `pitch/anatomia-3d` | a Fig 3 em three.js: o conjunto de incêndio com a porta do painel |
| `artefato/figura-hydro-mpc-3d` | implementa | `pitch/anatomia-3d` | a Fig 4 em three.js: o Hydro MPC com a porta do quadro |
| `artefato/figura-v8-3d` | implementa | `pitch/anatomia-3d` | a Fig 5 em three.js: o V8 em secção, em vista livre |
| `artefato/figura-eta-3d` | implementa | `pitch/anatomia-3d` | a Fig 6 em three.js: a ETA com as cotas em 3D |
| `artefato/figura-motobomba-3d` | espelha | `artefato/figura-motobomba` | a página 3D é a mesma figura noutro renderizador: a geometria, as cotas e as dobras saem do mesmo gerador |
| `artefato/figura-painel-3d` | espelha | `artefato/figura-painel` | a mesma figura noutro renderizador, com a dobra da porta em geometria |
| `artefato/figura-incendio-3d` | espelha | `artefato/figura-incendio` | a mesma figura noutro renderizador, com a dobra da porta em geometria |
| `artefato/figura-hydro-mpc-3d` | espelha | `artefato/figura-hydro-mpc` | a mesma figura noutro renderizador, com a dobra da porta em geometria |
| `artefato/figura-v8-3d` | espelha | `artefato/figura-v8` | a mesma figura noutro renderizador, com as cotas em 3D |
| `artefato/figura-eta-3d` | espelha | `artefato/figura-eta` | a mesma figura noutro renderizador, com as cotas em 3D |
| `processo/publicacao` | documenta | `artefato/direcao-visual` | o registo da fronteira de publicação diz como o mood board volta à árvore em versão curada |
| `processo/publicacao` | documenta | `artefato/wireframe-panorama` | o registo da fronteira de publicação diz como o wireframe volta à árvore em versão curada |
| `processo/publicacao` | documenta | `artefato/figura-motobomba-3d` | as seis cenas 3D do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-painel-3d` | as seis cenas 3D do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-incendio-3d` | as seis cenas 3D do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-hydro-mpc-3d` | as seis cenas 3D do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-v8-3d` | as seis cenas 3D do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-eta-3d` | as seis cenas 3D do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-motobomba` | as seis figuras SVG do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-painel` | as seis figuras SVG do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-incendio` | as seis figuras SVG do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-hydro-mpc` | as seis figuras SVG do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-v8` | as seis figuras SVG do caderno entram no site por decisão do dono (03/12/2026) |
| `processo/publicacao` | documenta | `artefato/figura-eta` | as seis figuras SVG do caderno entram no site por decisão do dono (03/12/2026) |
| `pitch/cenarios` | deriva-de | `pitch/b-roll-5min` | os cenários saem do roteiro do insert, das suas âncoras e dos seus guardrails |
| `pitch/frames-nano` | deriva-de | `pitch/cenarios` | cada prompt é a imagem de um cenário do catálogo |
| `pitch/frames-nano` | deriva-de | `pitch/b-roll-5min` | o guardrail do pitch e a direcção de arte do insert são herdados na íntegra |
| `pitch/dreamina-video` | deriva-de | `pitch/video-batches` | as specs da via de vídeo partem do plano de batches e das mesmas regras de prompt |
| `pitch/dreamina-video` | deriva-de | `pitch/video-story` | o corte medido e os 3 beats já films alimentam as 3 cenas novas |
| `pitch/dreamina-video` | deriva-de | `artefato/frames-pitch` | as 3 cenas de vídeo usam as imagens da série como referência de few-shot |
| `artefato/frames-pitch` | implementa | `pitch/frames-nano` | os frames são a materialização da biblioteca de prompts |
| `artefato/nano-prompts` | implementa | `pitch/frames-nano` | os pedidos e os recibos são a submissão que produziu os frames |
| `solucao/lean-canvas` | deriva-de | `solucao/resumo` | o Lean Canvas reconstruído parte do canvas do resumo e acrescenta-lhe os requisitos por bloco |
| `solucao/resumo-sinal` | deriva-de | `solucao/requisitos-pcp` | o Sinal é a proposta pública do módulo de PCP: as três áreas da ordem e o fluxo de controlo que ele implementa |
| `solucao/modelo` | alimenta | `solucao/viabilidade` | os números do estudo saem do modelo, não de memória |
| `solucao/viabilidade` | deriva-de | `solucao/business-case` | o estudo reconcilia o business case e corrige o payback para um valor que se pode prometer |
| `solucao/viabilidade` | deriva-de | `solucao/lean-canvas` | o estudo assenta nos nove blocos e nos requisitos VC-xx do canvas |
| `solucao/blueprint` | implementa | `solucao/viabilidade` | o blueprint é a materialização elo a elo do estudo de viabilidade |
| `solucao/blueprint` | deriva-de | `artefato/diagramas` | a cadeia de seis elos vem do mapa de processo da engenharia reversa |
| `solucao/modelo` | alimenta | `solucao/viabilidade-sistema` | os escopos, o risco × retorno e os limiares saem do mesmo motor, não de memória |
| `solucao/viabilidade-sistema` | deriva-de | `solucao/viabilidade` | o estudo do sistema parte do estudo a 60 meses e reconcilia o payback com a fase zero |
| `solucao/viabilidade-sistema` | deriva-de | `artefato/diagramas` | os escopos e os limiares de equilíbrio vêm dos modos de falha e das esperas do diagrama |
| `solucao/observabilidade` | implementa | `solucao/viabilidade-sistema` | o plano é a instrumentação que cada escopo do estudo compra |
| `solucao/observabilidade` | deriva-de | `artefato/diagramas` | os dez pontos de tensão e os seis pontos de optimização vêm do diagrama |
| `solucao/observabilidade` | deriva-de | `solucao/viabilidade` | os KPIs K1 a K6 e a regra dos portões vêm do estudo a 60 meses |
| `solucao/mercado` | deriva-de | `solucao/viabilidade-sistema` | o valor por cliente que dimensiona o mercado é o que o estudo do sistema mede, escopo a escopo |
| `solucao/modelo` | alimenta | `solucao/mercado` | o TAM, o SOM e o óptimo bayesiano saem do mesmo motor, não de memória |
| `solucao/mercado` | implementa | `solucao/observabilidade` | o roadmap de cinco anos é a sequência dos portões de medição do plano de observabilidade |
| `solucao/design` | deriva-de | `solucao/viabilidade-sistema` | a arquitectura compra os escopos do estudo, com o custo da própria construção por cima |
| `solucao/design` | deriva-de | `solucao/requisitos-pcp` | as seis regras RN-01 a RN-06 são a norma que o desenho não pode violar |
| `solucao/design` | implementa | `solucao/observabilidade` | o desenho do registo é o que torna medíveis os pontos de tensão do plano |
| `solucao/modelo` | alimenta | `solucao/design` | o orçamento e o retorno de cada arquitectura saem do mesmo motor, não de memória |
| `solucao/modelo` | alimenta | `artefato/vistas-modelo` | o ficheiro é gerado do `resultados.json`: nenhum número escrito à mão |
| `artefato/vistas-modelo` | deriva-de | `solucao/mercado` | a vista do mercado é a leitura visual do estudo de mercado e crescimento |
| `artefato/vistas-modelo` | deriva-de | `solucao/design` | a vista da arquitectura é a leitura visual do estudo do design system |
| `artefato/roteiro-cinematico` | implementa | `solucao/requisitos-pcp` | as oito cenas materializam as regras que o roteiro cita: RN-01 (kit pendente = fora da fila), RN-02 (FIFO) e RN-03 (fora da janela) |
| `artefato/storyboard-broll` | deriva-de | `artefato/roteiro-cinematico` | os 15 planos são a folha de planos do roteiro: os quatro atos, as oito cenas e os mesmos casos de uso (UC-01 a UC-08) |
| `artefato/storyboard-broll` | deriva-de | `pitch/deck` | o card de sincronia marca o minuto 5 do deck como o ponto de corte e de retomada do insert; o conteúdo do slide diverge (ver §6) |
| `artefato/frames-storyboard` | implementa | `artefato/storyboard-broll` | os 15 JPEG de 1280 px são as imagens que o storyboard carrega |
| `artefato/leitura-financeira` | implementa | `solucao/modelo` | a leitura é gerada do `resultados.json`: nenhum número escrito à mão |
| `artefato/leitura-financeira` | deriva-de | `solucao/viabilidade` | a reconciliação em três degraus (tecto do business case, estudo, E0 com fase zero) é a do estudo económico |
| `artefato/leitura-financeira` | deriva-de | `solucao/viabilidade-sistema` | os cinco escopos, a fase zero e os portões de investimento são os do estudo de sistema |
| `artefato/leitura-financeira` | deriva-de | `artefato/vistas-modelo` | as quatro vistas mostram o resultado; a leitura mostra a história que esse resultado conta |

| `artefato/suprimentos` | implementa | `solucao/requisitos-suprimentos` | o protótipo implementa RF-01 a RF-14 da pesquisa de UX e espelha as regras RS-01 a RS-10 |
| `spec/suprimentos` | implementa | `artefato/suprimentos` | a spec descreve a peça; onde o texto e o código divergem, o código manda |
| `artefato/suprimentos-logica` | implementa | `conhecimento/suprimentos-logica` | as oito vistas são a materialização visual do destilado escrito |
| `conhecimento/suprimentos-logica` | deriva-de | `artefato/ciclo-os` | a cadeia de catorze etapas expande os sete portões do wireframe do ciclo da OS |
| `artefato/suprimentos` | deriva-de | `artefato/ciclo-os` | a mesma gramática de portão: uma pergunta, três estados e a causa escrita |
| `solucao/requisitos-suprimentos` | deriva-de | `artefato/ciclo-os` | os seis papéis e a jornada saem do que o wireframe do ciclo já assume |
| `dataset/catalogo` | alimenta | `artefato/suprimentos` | os CSV sintéticos alimentam o `data.js` do protótipo, gerado por `prototypes/suprimentos/gerar-data.mjs` |
| `artefato/suprimentos` | deriva-de | `artefato/diagramas` | a cadeia de catorze etapas parte da cadeia de valor de onze nós e do mapa de processo por área |
| `artefato/suprimentos` | deriva-de | `pitch/anatomia-3d` | as seis figuras 3D e as suas quatro camadas são o índice de produtos |
| `pitch/cena-fabrica` | alimenta | `pitch/composicao-servicos-3d` | o galpão é a laje, as paredes, o tecto, as colunas, as luminárias e o mobiliário que dão corpo à cena |
| `pitch/cena-fabrica` | alimenta | `pitch/landing-3d` | a mesma fonte, o mesmo galpão: uma fonte, dois sítios |

## 4. Arestas derivadas (`cita`)

Uma menção `docs/<caminho>.<md|html|csv|json>` dentro de um documento indexado **é** uma aresta `cita`
para o nó desse caminho. Não se escrevem à mão: o portão extrai-as do texto, e o `docs/grafo.json` publica-as.

Consequências, que são o motivo de existirem:

- um documento novo que cite um caminho **inexistente** faz o portão falhar — a não ser que a menção
  esteja registada em §6 com a razão (dívida conhecida);
- um documento novo que **ninguém** cite e que não cite ninguém aparece como nó isolado — hoje é um
  (o privado, por desenho), e um índice honesto mostra-o em vez de o esconder;
- mover ou renomear um ficheiro parte as arestas, e o portão diz exactamente quais.

## 5. Camadas e o grafo

```
contrato      README · AGENTS · CONTRIBUTING
                 │
edital        regras · avaliacao · backlog · submissao · procedimento
                 │
pesquisa      normas-sst · casos-skids · arquitetura-interop
                 │        lingbot-map · lingbot-prototipagem
                 │        fontes-planta-cad
                 ▼
spec          design-system · product-ux · plano-product · prototipo-brief/states
                 │
solucao       resumo · business-case · requisitos-pcp · viabilidade
               lean-canvas · blueprint · modelo
               viabilidade-sistema · observabilidade · mercado
              design
                 ▼
artefato      produto-pauta · plano-6vistas · diagramas · prototipo-baixa · b-roll
                 direcao-visual · wireframe-panorama · frames-pitch · nano-prompts
               vistas-modelo · roteiro-cinematico · storyboard-broll
               leitura-financeira
                 ▼
entrega       pitch/deck · pitch/slide6 · pitch/roteiro-4min · pitch/backend
               b-roll-5min
               pitch/landing-3d
                 pitch/composicao-servicos-3d · pitch/video-batches
                 pitch/video-story · pitch/cenarios · pitch/frames-nano
                 pitch/dreamina-video · processo/pacote · processo/publicacao
dataset/catalogo ──────────────────────────────────────────► artefacto
```

```mermaid
graph TD
  contrato["contrato (README · AGENTS · CONTRIBUTING)"] --> edital
  edital["edital (regras · avaliação · backlog)"] --> pesquisa
  pesquisa["pesquisa (normas · casos · arquitetura · lingbot)"] --> spec
  spec["spec (design system · UX · estados · spec do plano)"] --> solucao
  solucao["solução (resumo · business case · requisitos · viabilidade · canvas)"] --> artefato
  artefato["artefato (produto · 6 vistas · diagramas · b-roll · frames)"] --> entrega
  dataset["dataset (catálogo DEMO)"] --> artefato
  entrega["entrega (pitch · b-roll · animatic · cenários · prompts · pacote · publicação)"]
```

O que o grafo diz hoje, em três leituras:

1. **A espinha é curta.** Edital → pesquisa → spec → solução → artefato → entrega. Tudo o que não se liga a
   esta cadeia é apoio (processo, contrato).
2. **Isolados:** um, e o portão nomeia-o — `protegido/privado` por desenho (o conteúdo dele não se lê
   daqui). O `processo/vsm` deixou de ser isolado quando o plano de observabilidade o cita como
   método; `spec/design-system` e `pesquisa/arquitetura-interop` deixaram de ser isolados
   quando o estudo do design system os cita como as fontes do desenho.
3. **A árvore é menor do que era.** O material do cliente saiu da árvore pública — ficou no arquivo
   privado, fora do git. O que o grafo conta agora é o método e o produto: a spec, a solução, as peças
   e o pitch.

## 6. Pendências conhecidas

Duas classes. **Referência** aponta para algo que ainda não existe: o portão falha se aparecer uma nova e
falha também se uma destas desaparecer (sinal de que a dívida foi paga e a linha deve sair).
**Divergência** é julgamento humano: dois documentos descrevem coisas diferentes e o portão não a decide —
só a transporta para o grafo, para que não caia no esquecimento. Quem a fecha é o dono.
Há um terceiro uso de **caminho**: a menção a um ficheiro que foi **retirado** da árvore pública
(material do cliente). A menção continua viva porque o registo do que saiu é informação, não é uma
referência para seguir.

| `docs/pesquisa/arquitetura-interoperabilidade.md` | `docs/normative_statements.md` | caminho | nome de schema proposto no dossiê; nunca materializado como ficheiro |
| `docs/prototipo/publicacao.md` | `docs/artifacts/analise-deep-cliente.html` | caminho | registo do ficheiro **retirado** para `docs/privado/arquivo/` — é memória do que saiu, não uma referência viva |
| `docs/prototipo/publicacao.md` | `docs/diagnostico-fluxo-montagem.md` | caminho | registo do ficheiro **retirado** para `docs/privado/arquivo/` — é memória do que saiu, não uma referência viva |
| `docs/prototipo/publicacao.md` | `docs/roadmap-lingbot.md` | caminho | registo do ficheiro **retirado** para `docs/privado/arquivo/` — é memória do que saiu, não uma referência viva |
| `docs/prototipo/publicacao.md` | `docs/panorama/panorama.html` | caminho | registo do ficheiro **retirado** para `docs/privado/arquivo/` — a direção de arte continua fora; só o mood board e o wireframe voltaram |
| `docs/knowledge-base/product-ux.md` | `RN-08` | id | a spec cita RN-08; o dono da numeração (`solucao/requisitos-pcp`) define RN-01 a RN-06 |
| `docs/artifacts/roteiro-cinematico-pauta.html` | `RN-08` | id | o roteiro cita RN-08 (prometida vs estimada); o dono da numeração (`solucao/requisitos-pcp`) define RN-01 a RN-06 |
| `docs/artifacts/storyboard-broll-pauta.html` | `RN-08` | id | o storyboard cita RN-08 nos planos 9 a 12; a regra ainda não está definida no documento dono |
| `docs/knowledge-base/product-ux.md` | tokens `--paper`/`--accent` e o toggle de tema | divergencia | a spec descreve a versão clara do protótipo; o artefacto em `main` (PR #47) passou a dark, com outro vocabulário (`--bg`, `--ink`, `--tw-*`) e sem toggle nem `localStorage` — decidir se volta o tema duplo ou se a spec acompanha o artefacto |
| `docs/artifacts/storyboard-broll-pauta.html` | o card de sincronia põe «slide 4 (O Caos) → slide 5 (A Descoberta)» | divergencia | o deck de 7 slides tem no 4 «A Solução» e no 5 «O Protótipo»: os nomes do card são os atos do filme, não os slides — o minuto 5 do deck tem de ser confirmado |

## 7. O portão, e a regra para acrescentar um nó

**Nomenclatura.** Uma família de ids tem **um** dono: é o documento que a define. Quem mais a cita está a
referenciar, não a definir.

| família | dono |
|---|---|
| `RN-xx` | `solucao/requisitos-pcp` |
| `MD-xx` | `solucao/modelo-teses` |
| `EV-xx` | `solucao/modelo-teses` |
| `VC-xx` | `solucao/lean-canvas` |
| `CI-xx` | `solucao/observabilidade` |
| `RS-xx` | `solucao/requisitos-suprimentos` |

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
- Medição do grafo (51/51 documentos, 65 nós, 65 arestas declaradas, 138 citações, 1 isolado): feita em
  01/12/2026 sobre a árvore pública, com o próprio `scripts/validar-indice.mjs`.
- Convenção de forma (TL;DR → secções numeradas → Sources) e de sigilo: o `AGENTS.md` deste
  repositório e a cláusula 5.1.f do edital.