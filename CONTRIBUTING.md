# CONTRIBUTING — padrões de git, convenções e gates

Guia canónico de commit/branch/PR para **humanos e agentes em qualquer dispositivo**
(VPS Linux, Windows/Git Bash, laptop, e operação remota via Telegram/herdr).
O contrato geral do repo vive em `AGENTS.md`; este ficheiro detalha o "como" de git.

## 1. Padrões de commit (lint no CI)

Formato: `<tipo>: <descrição em PT-BR>` — minúsculo no tipo, sujeito ≤ 100 caracteres,
sem ponto final. Tipos aceites (o CI reprova os outros):

| Tipo | Usar para | Exemplo |
|---|---|---|
| `pesquisa:` | dossiês e achados em `docs/pesquisa/` | `pesquisa: dossiê LingBot-Map` |
| `edital:` | tudo de `docs/edital/` | `edital: checklist de submissão` |
| `scaffold:` | estrutura do repo, scripts, docs de processo | `scaffold: kit de worktrees` |
| `ci:` | workflows e gates | `ci: lint de commit` |
| `deploy:` | config/pipeline do Netlify e afins | `deploy: publish do deck` |
| `docs:` | prosa de docs que não é pesquisa/edital | `docs: corrigir cronograma` |
| `desafio:` | brief e conteúdo do desafio em `docs/desafio/` | `desafio: brief da TW` |
| `design:` | plano de design do artefacto | `design: reconciliar plano e construção` |
| `prototipo:` | protótipo e sua documentação (`docs/prototipo/`) | `prototipo: estado R2` |
| `pitch:` | apresentação e direção de arte | `pitch: mood board` |
| `feat:` / `fix:` / `perf:` / `test:` / `refactor:` | código (quando existir) | `fix: escala do viewer` |
| `chore:` | manutenção sem comportamento | `chore: remover worktree morto` |

Regra do **push atómico**: um commit = uma mudança lógica + `git push` logo a seguir.
Nada de trabalho só-local; se um PR tem vários passos, um commit por passo.

## 2. Branches

| Prefixo | Dono | Merge |
|---|---|---|
| `task/<id>-<slug>` | trabalho de agente/herdr | via PR |
| `pesquisa/<slug>`, `docs/<slug>`, `chore/<slug>`, `fix/<slug>` | tema | via PR |
| `main` | protegido por convenção | só por PR com CI verde |

Nome de slug: minúsculas, hífen, sem acento. Uma branch = uma tarefa = um PR.

## 3. Fluxo completo (qualquer dispositivo)

```bash
# 1. criar a tarefa (worktree + branch; NUNCA escrever no checkout principal em main)
../tw-automacao-hackathon/scripts/tw.sh new <id> <slug>     # ver §5

# 2. dentro do worktree: trabalhar, commitar, pushar
git add <ficheiros>
git commit -m 'tipo: descrição'
GIT_TERMINAL_PROMPT=0 git push -u origin <branch>

# 3. abrir PR e mergear quando o CI ficar verde (autorizado pelo dono)
gh pr create --title 'tipo: descrição' --body '## O quê ... ## Pendente ...'
gh pr checks --watch
gh pr merge <n> --squash --delete-branch

# 4. limpar a tarefa
../tw-automacao-hackathon/scripts/tw.sh rm <id>
```

## 4. Setup por dispositivo (uma vez cada)

**Pré-requisito comum:** sessão `gh` autenticada com escopos `repo,workflow` e
credencial de git via helper do gh (HTTPS — não usar deploy key neste repo):

```bash
gh auth login            # browser ou token
gh auth setup-git        # instala o credential helper HTTPS
git config --global user.email "matheusmendes720@users.noreply.github.com"
```

| Dispositivo | Notas |
|---|---|
| **VPS (Linux)** | já configurado; clone em `~/code_space/`; `git clone https://github.com/matheusmendes720/tw-automacao-hackathon.git` |
| **Windows (Git Bash)** | mesmo par de comandos; o kit usa `sh` — correr `scripts/tw.sh` do Git Bash; garantir `git worktree` ≥ 2.30 |
| **Laptop pessoal** | idem VPS; ao voltar para a VPS, `tw.sh sync` |
| **Celular (Telegram)** | não se corre git do celular — escreve-se no tópico da tarefa e o agente na VPS executa este fluxo; `/git status`, `/git diff`, `/git log N` no tópico dão a visão sem sair do chat |

**Colaborador externo (push direto nas branches):** o dono concede `write` via
`gh api repos/matheusmendes720/tw-automacao-hackathon/collaborators/<username> -X PUT`
ou Settings → Collaborators. `write` permite push em branches `task/*`, `pesquisa/*` etc.,
mas **nunca** força-push em `main` (proteger no branch protection quando o time existir).

## 5. Kit de orquestração `scripts/tw.sh`

```bash
tw.sh new <id> <slug>      # worktree + branch task/<id>-<slug> + workspace herdr (se houver)
tw.sh ls                   # todas as tarefas: worktree, branch, estado git, último commit
tw.sh sync [id]            # fetch + rebase da branch sobre origin/main (uma ou todas)
tw.sh state [id]           # status --short + unpushed por tarefa
tw.sh rm <id> [--force]    # remove worktree + branch local (remote fica p/ histórico)
tw.sh gc                   # prune de worktrees mortos
```

Convenção de caminho: `<repo>--<id>` ao lado do checkout principal (ex.:
`tw-automacao-hackathon--deck2`). Cada worktree pode ter um workspace herdr próprio,
ligado com `herdr workspace create` + tab apontando para o diretório.

## 6. Gates de CI

1. `validate-repo.yml` — docs essenciais presentes + grep de segredos (não contornar).
2. `validate-commits.yml` — lint do padrão §1 em push na `main` e em todo PR.
## 7. Nunca

- Escrever ou comitar diretamente em `main` no checkout principal.
- Commitar segredo, PDF do edital, ou qualquer dado técnico sigiloso da TW
  (item 5.1.f do regulamento) — inclusive em branch de pesquisa.
- Desativar/ajustar o grep de segredos para "passar" no CI.
