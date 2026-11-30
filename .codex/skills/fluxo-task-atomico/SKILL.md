---
name: fluxo-task-atomico
description: Use this skill to execute one complete task in the TW Automação repo from request to merged PR, following the repo's atomic change, branch, commit and CI conventions. Triggers: "implementa", "faz a tarefa", "abre PR", "manda pro repo", "commita e sobe", or any request that ends in a change to this repo.
---

# Fluxo de task atômica — TW Automação

Um pedido = uma mudança lógica = uma branch = um commit = um PR = merge com CI verde.

## Papel dos agentes

| Agente | Quando usar |
|---|---|
| `implementador-atomico` | Fazer a mudança na branch/worktree e pushar. |
| `guarda-sigilo` | Antes de qualquer commit/push/PR (segredos, edital, sigilo 5.1.f). |
| `documentador-committer` | Escrever commit, push e PR no padrão do repo. |
| `revisor-ci` | Antes do merge: atomicidade, convenções, gates, sigilo. |
| `revisor-pr` | Code review publicado no PR (achados + insights + sugestões + riscos), sobretudo antes de merges grandes. |

Arquivos: `.codex/agents/*.md`.

## Sequência canónica

1. **Ler o contrato** — `AGENTS.md` + `CONTRIBUTING.md`. O pedido é uma mudança lógica ou várias? Se várias: uma por vez.
2. **Criar a task** (no checkout principal, nunca escrever nele):
   ```bash
   scripts/tw.sh new <id> <slug>
   ```
   → worktree `<repo>--<id>`, branch `task/<id>-<slug>`. `<id>` curto em minúsculas; `<slug>` minúsculas-hífen-sem-acento.
3. **Trabalhar só dentro da worktree.** Ler antes de editar; varrer callers afetados; diff mínimo; sem refatorações especulativas; sem arquivos extras (docs, toolchain, testes) não pedidos.
4. **Validar** — gates do `CONTRIBUTING.md` §6: docs obrigatórios do `validate-repo.yml`, formato de commit, gate do protótipo se `prototipo.html` mudou.
5. **Guarda de sigilo** — varredura de segredos, originais do edital, `docs/privado/`, conteúdo técnico sigiloso da TW (5.1.f). Bloqueado = não commitar.
6. **Commitar** — `<tipo>: <descrição PT-BR>`, ≤ 100 chars, sem ponto final. Um commit = uma mudança lógica.
7. **Push imediato** — `GIT_TERMINAL_PROMPT=0 git push -u origin task/<id>-<slug>`. Nada fica só local.
8. **PR** — `gh pr create` com: O quê / Porquê / Evidência (fonte ou captura) / Pendente. Um PR por task.
9. **Review do PR** — `revisor-pr` publica o review no PR (achados, insights, sugestões, riscos remanescentes). Merge grande exige review publicado e veredito MERGE/MERGE COM RESSALVAS.
10. **CI verde e merge** — `gh pr checks --watch`; depois `gh pr merge <n> --squash --delete-branch` (merge autorizado pelo dono quando o CI está verde).
11. **Limpar** — `scripts/tw.sh rm <id>`.


## Regras que não se negociam

- Nunca escrever, commitar ou mergear direto em `main` no checkout principal.
- Nunca commitar segredo, PDF do edital ou qualquer dado técnico sigiloso da TW — nem em branch de pesquisa, nem no corpo do PR.
- Nunca desativar nem ajustar o grep de segredos do CI para "passar".
- Sincronizar antes de continuar se o remote andou: `scripts/tw.sh sync <id>` (rebase sobre `origin/main`); nunca force-push em `main`.
- Docs e comentários em PT-BR; identificadores em English; toda afirmação factual externa com fonte (URL + data de acesso); `[observado]` separado de `[inferência]`.
- Arquivos com mais de 500 linhas → dividir.
- Um commit por passo lógico; PR multi-passo = vários commits.

## Referências

- `AGENTS.md` — contrato do repo, sigilo, layout.
- `CONTRIBUTING.md` — commits, branches, fluxo por dispositivo, gates.
- `scripts/tw.sh` — `new | ls | sync | state | rm | gc`.
- `.github/workflows/` — gates canónicos.
