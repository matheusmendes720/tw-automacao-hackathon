# TW Automação Hackathon — GP SENAI de Inovação 2026

Repositório **único** (fonte de verdade) do projeto: pesquisa e edital, mais o material do
desafio — brief, solução, protótipo e pitch.

**Tema:** automação industrial, com interoperabilidade entre várias áreas e colaboração entre
experts de campos diferentes. Regulamento e critérios: `docs/edital/regras.md` e
`docs/edital/avaliacao.md` (Grand Prix SENAI de Inovação — SENAI Dendezeiros × TW Automação,
processo `GJUR26006685`).

> **Repo privado — material confidencial.** O brief apresentado pela TW Automação em 30/11/2026
> está coberto pela cláusula 5.1.f do Regulamento. Se este repositório voltar a ser público,
> `docs/desafio/`, `docs/prototipo/`, `docs/panorama/`, `docs/solucao/` e `prototipo.html`
> têm de sair antes.

## Estrutura

**Mapa do repositório:** `docs/INDICE.md` — o índice central do grafo de conhecimento: cada documento é um
nó com tipo e caminho, cada relação é uma aresta, e o portão `scripts/validar-indice.mjs` impede que o
mapa minta. Comece por lá; o resto desta secção é a mesma informação em forma de árvore.

```
docs/
  INDICE.md    -> índice central: nós, arestas, camadas e por onde começar
  edital/      -> análise do edital (originais ficam fora do git)
  pesquisa/    -> dossiês com fontes (patrocinadora, padrões técnicos)
  desafio/     -> brief do desafio + plano de design
  prototipo/   -> brief do artefacto, estados e validação (ao lado do prototipo.html)
  solucao/     -> resumo da solução: Lean Canvas, business case, pitch
  panorama/    -> direção de arte do pitch (mood board, panorama, wireframe, frames)
  privado/     -> notas fora do git
  roadmap-lingbot.md -> roadmap da solução (visita técnica, gémeo digital, demo)
prototipo.html -> protótipo autossuficiente (abre com duplo clique, sem rede)
apps/          -> serviços da aplicação (surgem quando a arquitetura for decidida)
infra/         -> Dockerfile, compose, manifests k8s (cloud native)
```

## A solução: PAUTA

A folha de ordem de serviço que diz **o que fazer**, **quanto tempo leva** e **quando fica
pronto**. Não é ERP e não custa licença: folha de cálculo por modelo + pauta impressa por
encomenda + registo de tempos ao fim do turno. Detalhe em `docs/solucao/resumo-solucao.md`.

## Princípios de trabalho

- Cada tarefa de agente = 1 git worktree + 1 workspace herdr (`repo--task`); ninguém trabalha
  direto no checkout principal em `main`.
- Branch → PR (rastreabilidade + gate) → merge em `main` com o CI verde.
- **Sigilo (5.1.f):** o brief e as informações técnicas da TW não saem deste repositório —
  nem para PR público, nem para material de pitch partilhado fora do evento.
- Licença: o edital não exige licença específica — o regime é a cessão de PI à TW/SENAI
  (`docs/edital/regras.md` §5). Fica por decidir com o dono.

## Status

- [x] Fluxo remoto validado: celular → herdr topic → worktree → push → PR → merge (2026-11-30)
- [x] Edital recebido e digerido (`docs/edital/`) — regras, avaliação, backlog, submissão
- [x] Digest validado contra o PDF canónico do regulamento (30/11; sha256 `75c53ec1…`)
      — linha do tempo com evidências em `docs/PROGRESSO.md`
- [x] Desafio assimilado (apresentação da TW: 30/11, 14h) — `docs/desafio/brief.md`
- [x] Protótipo de baixa fidelidade construído e validado em browser — `prototipo.html`,
      `docs/prototipo/validation.md`
- [x] Resumo da solução e plano do pitch — `docs/solucao/resumo-solucao.md`
- [ ] Arquitetura da solução decidida **após** a pré-banca — o edital não exige cloud