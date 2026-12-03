# AGENTS.md

Contrato operacional para agentes que trabalham neste repo: projeto do hackathon presencial da **TW Automação** (automação industrial, interoperabilidade multi-área). O repo passou da fase de pesquisa para a de produto: há knowledge-base, dossiês com fontes, datasets sintéticos e dois artefactos navegáveis. A stack do módulo de PCP já está decidida (React + Vite + TypeScript + Vitest + shadcn/ui, em `apps/pcp/`); o resto do repositório continua sem toolchain.

## Estado do repo — leia antes de agir

- Repo **público** e **fonte única**: `github.com/matheusmendes720/tw-automacao-hackathon`. Branch padrão: `main`. O que é público é o **método** e o **produto**; o material do cliente não está na árvore.
- Conteúdo atual: índice do conhecimento (`docs/INDICE.md`), análise do edital, pesquisa de fontes abertas, design system e diagramas (`docs/knowledge-base/`), protótipo de baixa fidelidade (`prototipo.html`), **protótipo do produto de dados** (`prototypes/plano/`), datasets sintéticos (`docs/datasets/`), narrativa da solução (`docs/solucao/`), contrato do artefacto (`docs/prototipo/`) e o pitch (`docs/pitch/`).
- **O material do cliente não está na árvore.** O brief do desafio, o guião da visita, a engenharia reversa do negócio, a evidência da operação, a direção de arte e as fotografias da fábrica saíram da árvore (decisão do dono, 01/12/2026) e vivem no repositório **privado** `tw-automacao-desafio` — `docs/arquivo/` (26 ficheiros verbatim + os metadados dos 76 PRs) e a branch `historico-publico-pre-purga` (os 83 commits anteriores à purga). O portão `validate-repo.yml` ("o material do cliente não voltou à árvore") impede que voltem. Regra: **nunca versionar, nunca no texto de um PR, nunca fora do evento.**
- **O histórico foi reescrito** em 01/12/2026 (purga de sigilo 5.1.f): `main` e todas as branches remotas passaram a partir de `a9dd5ade`. Branches locais com SHA anterior **não devem ser feitas push** — um push delas reintroduz material confidencial no repo público. Antes de pushar: `git fetch origin` e recriar ou rebasar a branch a partir de `origin/main`.
- **Não invente a stack** (nem `package.json`, nem `pyproject.toml`, nem arquitetura cloud-native) fora do módulo já decidido. O módulo de PCP usa React + Vite + TypeScript + Vitest + shadcn/ui (`apps/pcp/`); **fora dele, não há toolchain** — não criar manifestos de outra stack sem o dono. Cloud native é meio, não fim.
- **Direitos reservados**: o edital **não exige** licença específica — o regime é a cessão de PI das soluções à TW/SENAI (item 10). A escolha do dono é **todos os direitos reservados, sem licença open-source** (`docs/pitch/NOTICE.md`). A cessão de PI do item 10 é exigida pelo regulamento e é independente do regime de licença: não a substitui nem a limita.
- Edital recebido e digerido em 30/11/2026: `docs/edital/regras.md` (obrigações, IP, lacunas) e `docs/edital/avaliacao.md` (critérios da banca).
- Fontes canónicas: `README.md` (visão e princípios), `docs/INDICE.md` (**o mapa do conhecimento**: nós,
  arestas e por onde começar), `docs/edital/PROCEDIMENTO.md` (pipeline do edital), `docs/pesquisa/*.md` (dossiês), `docs/prototipo/publicacao.md` (a fronteira do que é publicado) e `scripts/manifesto-meta.json` (o que o site publica).

## Fluxo de trabalho (obrigatório)

- **Nunca escrever no checkout principal em `main`.** Cada tarefa = 1 worktree + 1 workspace herdr (`repo--task`).
- Criar a task: `herdr worktree create --cwd <repo> --branch task/<id>-<slug> --base main --path <repo>--<task> --label <id> --focus`
  (equivalente manual: `git worktree add ../<repo>--<task> -b task/<id>-<slug> main` + `herdr workspace create`).
- **Sincroniza sempre com o remote:** um commit = uma mudança lógica, e `git push` logo a seguir. Nada de trabalho retido só em worktree/branch local; se um PR tocar vários passos, dividir em commits por passo.
- Branch → PR (rastreabilidade + gate do CI) → **merge em `main` assim que o CI está verde**. O merge é feito pelo agente, sem revisão humana adicional obrigatória (autorizado pelo dono em 30/11/2026). Nunca mergear com o CI a falhar.
- Commits em PT-BR no formato `<tipo>: <descrição>` — `pesquisa:`, `edital:`, `ci:`, `scaffold:`, `docs:`, e para o desafio `desafio:`, `design:`, `prototipo:`, `pitch:`.
- Um PR por tarefa. Descrição = o quê, porquê, evidência (fonte ou captura), o que fica pendente.

## Papéis de agente prontos (Codex)

Em `.codex/agents/`: `implementador-atomico` (faz a mudança na worktree e pusha), `guarda-sigilo` (segredos, edital, sigilo 5.1.f — antes de commit/push/PR), `documentador-committer` (commit PT-BR, push, PR), `revisor-ci` (veredito pré-merge: atomicidade, convenções, gates) e `revisor-pr` (code review publicado no PR com achados, insights, sugestões e riscos antes de merges grandes). Em `.codex/skills/fluxo-task-atomico/SKILL.md`: a sequência canónica do pedido ao merge. Todos os papéis seguem o contrato deste ficheiro — em caso de conflito, este ficheiro prevalece.

## Comandos

- **Guia de git (padrões de commit, branches, fluxo multi-dispositivo):** `CONTRIBUTING.md`.
- **Kit de orquestração de worktrees:** `scripts/tw.sh {new|ls|sync|state|rm|gc}` —
  `tw.sh new <id> <slug>` substitui o passo manual de worktree (+ workspace herdr quando disponível).
- **Instalar / Build / Test / Lint: indefinidos.** Não há manifesto nem toolchain até a arquitetura ser decidida; não criar ficheiros de toolchain só para preencher esta secção.
- **Gate canónico:** `.github/workflows/validate-repo.yml` — presença de `README.md`, `docs/edital/PROCEDIMENTO.md`, `docs/edital/avaliacao.md` + o índice central em sintonia (`node scripts/validar-indice.mjs`) + **o material do cliente fora da árvore** + o manifesto dos artefactos em sintonia (`node scripts/manifesto.mjs`) + grep de segredos + varredura de caracteres corrompidos (CJK/cirílico). Complementos: `validate-commits.yml` (padrão `<tipo>: <desc>` do CONTRIBUTING §1), `validate-edicoes.yml` (o registo das edições do pitch deck: uma edição por vez sobre o deck, e nenhuma edição fica só na máquina), `validate-prototipo.yml`, `validate-pcp.yml`, `validate-plano.yml` (protótipo do produto de dados: autossuficiência, parse do JS, `data.js` em sintonia com os CSV, pacote de entrega em sintonia com a origem) e `publicar-site.yml` / `publicar-pauta.yml` (a publicação, com o SHA do commit verificado ao vivo).
- Reproduzir localmente (Git Bash):

```bash
test -f README.md && test -f docs/edital/PROCEDIMENTO.md && test -f docs/edital/avaliacao.md
```

- O segundo passo do gate (grep de segredos) fica **só** no workflow: os padrões literais não são replicados aqui, senão este próprio ficheiro seria sinalizado pelo grep.

- Estado do trabalho: `git status --short`, `git worktree list`, `herdr worktree list`.

## Layout

- `docs/edital/` — análise do edital: `PROCEDIMENTO.md` (pipeline) + templates `regras.md`, `avaliacao.md`, `submissao.md`
- `docs/INDICE.md` — **índice central**: o grafo do conhecimento do repo (nós, arestas, camadas, dívida
  registada) e a regra para acrescentar um nó; verificado por `scripts/validar-indice.mjs` no CI
- `docs/edital/originals/` — PDFs originais; **fora do git** até sabermos se são redistribuíveis
- `docs/privado/` — notas internas sigilosas da TW (demandas do desafio) **e o arquivo do material retirado da árvore**: **fora do git**, nunca versionar
- `docs/pesquisa/` — dossiês de arquitetura e de fontes abertas (padrões, casos de instalação, interoperabilidade)
- `docs/prototipo/` — brief do artefacto, estados e validação, ao lado de `prototipo.html`
- `docs/solucao/` — resumo da solução (Lean Canvas, business case, pitch)
- `docs/pitch/` — o pitch: o b-roll do insert, o deck público de 7 slides (com aviso de direitos reservados), a landing e a composição 3D e o plano de batches de vídeo
- `docs/knowledge-base/` — conhecimento destilado publicável: design system, UX do protótipo e diagramas
- `docs/datasets/` — conjuntos sintéticos rotulados DEMO + dicionário de dados; regeneráveis com `node prototypes/plano/gerar-data.mjs`
- `prototypes/plano/` — protótipo do produto de dados (6 vistas, offline, sem dependências) + `product.md`; gate em `validate-plano.yml`
- `scripts/manifesto.mjs` + `scripts/manifesto-meta.json` — **uma fonte, três saídas**: o que é publicado, o ZIP de entrega e o gate
- `scripts/hub.mjs` — a página-catalogo do site, gerada a partir do manifesto
- `scripts/testes/` — autotestes do manifesto, do hub e do publicador
- `prototipo.html` — protótipo de baixa fidelidade autossuficiente; gate em `validate-prototipo.yml`
- `apps/` — serviços da aplicação (vazio até a arquitetura)
- `infra/` — Dockerfile / compose / manifests k8s (vazio até a arquitetura)
- `.github/workflows/` — CI

## Convenções de conteúdo

- Docs e comentários em **PT-BR**; identificadores de código em inglês.
- Dossiês seguem a mesma forma: `## TL;DR` (decisão em minutos) → secções numeradas → `## Sources`.
- **Cada afirmação factual externa vem com fonte** (URL + data de acesso), marcada inline `[39]` e listada em `## Sources`.
- Separar `[observado]` de `[inferência]`; o que não é confirmável vai para `## Lacunas de coleta`, nunca inventado.
- Empresa com razão social, CNPJ por extenso (`11.609.786/0001-65`) e cidade, nos dossiês.
- Extração de edital via skill `pdf` (texto, tabelas, OCR); os originais ficam sempre em `docs/edital/originals/`.

## Testing

- Ainda não há suíte de testes (repo sem código). Para mudanças em docs, o gate é o CI + revisão humana da tabela em `docs/edital/avaliacao.md`.
- Ao introduzir código: um teste por comportamento novo, no mesmo pacote; CI verde antes do PR.

## Security

- Repo público: **nunca** credencial, token, PDF restrito ou dado de cliente da TW.
- Segredo entra por variável de ambiente / secret do CI — nunca no git, nunca num `.env` versionado (`.env`, `*.key`, `*.pem`, `secrets/` já estão no `.gitignore`).
- Falta uma credencial? O dono configura-a no ambiente; não pedir para colar na conversa.
- O CI faz grep de segredos — não contornar nem desativar esse passo.
- Os padrões de segredo vivem só no workflow, nunca neste ficheiro (o CI varre o repo inteiro).
- **Sigilo do edital (5.1.f):** as demandas e informações técnicas da TW Automação são confidenciales para os participantes. Como o repo **é** público, esse material não é versionado de todo: vive no repositório **privado** `tw-automacao-desafio` (`docs/arquivo/`, branch `historico-publico-pre-purga`) e, em cópia local, em `docs/privado/` (gitignored). Nunca no texto de um PR, nunca em material que saia do evento.
- **Registro vivo do desafio:** as perguntas e respostas da apresentação da TW ficam em `docs/privado/` (gitignored, fora do repo) e no repositório privado (`docs/arquivo/tw-automacao-hackathon/docs/privado/`). Não resumir, parafrasear nem "deixar um resumo" desse conteúdo em `docs/`, no README, no texto de PR ou em material de pitch que saia do evento.
- **Passagem do privado para o publico:** a passagem e uma **classificacao**, nao
  uma reescrita. A peca nasce no repo privado (`tw-automacao-desafio`) e sai dali
  **tal e qual**: nunca reescrita, nunca resumida, nunca "adaptada". O classificador
  `scripts/classificar-passagem.mjs` (que vive no repo privado) diz **onde** a peca
  vive — `PUBLICA` vai para os dois repos, byte a byte; `CONFIDENCIAL` fica no
  privado, na integra — e mede o delta do que for declarado como variante. Aqui
  entra **o mesmo ficheiro**, nao uma copia reescrita.
  O procedimento e os comandos estao no repo privado, em
  `docs/solucao/` (ficheiros `procedimento-passagem.md`, `classificacao.json` e
  `relatorio-passagem.md`); as ordens ao agente estao em
  `.codex/agents/guarda-sigilo.md` e `.codex/skills/passagem-classificada/SKILL.md`.
  Escrever a versao publica diretamente neste repo e escrever a historia duas
  vezes — e uma delas sem o contexto que a justifique — foi o que o processo
  deixou de fazer.

## Fora de escopo (não fazer sem o dono)

- Desenhar arquitetura cloud-native, escolher linguagem/framework ou escrever o primeiro serviço antes do edital.
- Alterar o regime de direitos (direitos reservados → licença open-source) ou publicar material novo. (O merge de um PR de tarefa com o CI verde **é** o fluxo normal —
  ver a secção "Fluxo de trabalho"; sem CI verde, nunca.)
- Commitar os originais do edital.
