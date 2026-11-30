# TW Automação Hackathon — Projeto Cloud Native

Repositório do projeto que vamos construir no hackathon presencial da **TW Automação**
(TW Manutenção e Automação Industrial Ltda, CNPJ 11.609.786/0001-65, Lauro de Freitas/BA).

**Tema:** automação industrial, com interoperabilidade entre várias áreas e colaboração
entre experts de campos diferentes. *(Regras e critérios de avaliação: digestão do Regulamento
do **Grand Prix SENAI de Inovação** — SENAI Dendezeiros × TW Automação, processo `GJUR26006685` —
em `docs/edital/regras.md` e `docs/edital/avaliacao.md`.)*

## Estrutura

```
docs/
  edital/     -> análise do edital (templates prontos; originais ficam fora do git)
  pesquisa/   -> dossiês com fontes (empresa patrocinadora, padrões técnicos)
apps/         -> serviços da aplicação (surgem quando a arquitetura for decidida)
infra/        -> Dockerfile, compose, manifests k8s (cloud native)
```

## Princípios de trabalho (convenções acordadas)

- Cada tarefa de agente = 1 git worktree + 1 workspace herdr (`repo--task`); ninguém
  trabalha direto no checkout principal em `main`.
- Branch → PR (rastreabilidade + gate) → merge em `main` com o CI verde. CI no GitHub Actions;
  herdr só hospeda agentes.
- Repo **público**: nada de segredo, credencial ou PDF restrito aqui. O edital original
  fica em `docs/edital/originals/` (gitignored) até sabermos se é redistribuível.
- Licença: o edital **não exige** licença específica — o regime é a cessão de PI das soluções
  à TW/SENAI (`docs/edital/regras.md` §5). O repo segue público e permissivo; a LICENSE fica
  por decidir com o dono, e nunca antes de ler essa cláusula.
- **Sigilo**: as demandas e informações técnicas da TW são confidenciales para os participantes
  (edital 5.1.f) — nada disso entra no repo público.

## Status

- [x] Fluxo remoto validado: celular → herdr topic → worktree → push → PR → merge (2026-11-30)
- [x] Edital recebido → pipeline de `docs/edital/PROCEDIMENTO.md` rodado em 30/11/2026
      (regras, avaliação, backlog e checklist de submissão)
- [x] Critérios de avaliação mapeados em alavancagem (`docs/edital/avaliacao.md`)
- [x] Desafios da TW assimilados e escuderia definida (apresentação do desafio: 30/11, 14h)
      — mapeamento e direção de solução em `docs/privado/` (fora do git, sigilo 5.1.f)
- [ ] Resumo + protótipo de baixa fidelidade + pitch prontos (demoday: 03/12, 14h)
- [ ] Arquitetura da solução decidida **após** os desafios e a pré-banca — o edital não exige cloud
