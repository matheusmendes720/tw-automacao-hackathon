# TW Automação Hackathon — Projeto Cloud Native

Repositório do projeto que vamos construir no hackathon presencial da **TW Automação**
(TW Manutenção e Automação Industrial Ltda, CNPJ 11.609.786/0001-65, Lauro de Freitas/BA).

**Tema:** automação industrial, com interoperabilidade entre várias áreas e colaboração
entre experts de campos diferentes. *(Regras e critérios de avaliação: aguardando o edital.)*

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
- Branch → PR → revisão → merge humano. CI no GitHub Actions; herdr só hospeda agentes.
- Repo **público**: nada de segredo, credencial ou PDF restrito aqui. O edital original
  fica em `docs/edital/originals/` (gitignored) até sabermos se é redistribuível.
- Licença: TBD após leitura do edital (hackathons patrocinados às vezes reivindicam IP).

## Status

- [x] Fluxo remoto validado: celular → herdr topic → worktree → push → PR → merge (2026-11-30)
- [ ] Edital recebido → rodar `docs/edital/PROCEDIMENTO.md`
- [ ] Arquitetura cloud-native definida (pós-edital)
- [ ] Pitches/entregáveis mapeados nos critérios de avaliação
