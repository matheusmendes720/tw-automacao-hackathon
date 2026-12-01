# TW Automação Hackathon — GP SENAI de Inovação 2026

Repositório **único** (fonte de verdade) do projeto: pesquisa e edital, mais o material do
desafio — brief, solução, protótipo e pitch.

**Tema:** automação industrial, com interoperabilidade entre várias áreas e colaboração entre
experts de campos diferentes. Regulamento e critérios: `docs/edital/regras.md` e
`docs/edital/avaliacao.md` (Grand Prix SENAI de Inovação — SENAI Dendezeiros × TW Automação,
processo `GJUR26006685`).

> **Este repositório é público — e o material do cliente não está nele.** O brief apresentado
> pela TW Automação em 30/11/2026 está coberto pela cláusula 5.1.f do Regulamento: a demanda,
> a análise da operação e as fotografias da fábrica foram **retiradas da árvore** e vivem em
> `docs/privado/`, fora do git. O portão `validate-repo.yml` impede que voltem. O que fica
> aqui é o **método** e o **produto**.

## Estrutura

**Mapa do repositório:** `docs/INDICE.md` — o índice central do grafo de conhecimento: cada documento é um
nó com tipo e caminho, cada relação é uma aresta, e o portão `scripts/validar-indice.mjs` impede que o
mapa minta. Comece por lá; o resto desta secção é a mesma informação em forma de árvore.

```
docs/
  INDICE.md    -> índice central: nós, arestas, camadas e por onde começar
  edital/      -> análise do edital (originais ficam fora do git)
  pesquisa/    -> dossiês com fontes (padrões técnicos, casos, interoperabilidade)
  prototipo/   -> brief do artefacto, estados, validação e o contrato da publicação
  solucao/     -> resumo da solução: Lean Canvas, business case, pitch
  pitch/       -> o pitch: b-roll do insert, deck público de 7 slides, landing e composição 3D e batches de vídeo
  knowledge-base/ -> design system, UX do protótipo e diagramas
  datasets/    -> conjuntos sintéticos DEMO + dicionário de dados
  privado/     -> material sigiloso e arquivo do material retirado (fora do git)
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
- **Sigilo (5.1.f):** a demanda e as informações técnicas da TW não são versionadas — nem
  neste repositório, nem num PR, nem em material de pitch que saia do evento. Vivem em
  `docs/privado/`, fora do git.
- **Direitos reservados**: sem licença open-source. Leitura, execução e prototipagem
  permitidas; republicação e uso comercial, não (`docs/pitch/NOTICE.md`).
- **Cessão de propriedade intelectual (item 10 do Regulamento):** ao abrigo do item 10, os
  participantes cedeem à entidade organizadora e à entidade patrocinadora os direitos de
  propriedade intelectual das soluções apresentadas. É exigida pelo regulamento e é
  **independente** do regime de licença acima — não o substitui nem o limita. Detalhe em
  `docs/edital/regras.md` §5.

## Status

- [x] Fluxo remoto validado: celular → herdr topic → worktree → push → PR → merge (2026-11-30)
- [x] Edital recebido e digerido (`docs/edital/`) — regras, avaliação, backlog, submissão
- [x] Digest validado contra o PDF canónico do regulamento (30/11; sha256 `75c53ec1…`)
      — linha do tempo com evidências em `docs/PROGRESSO.md`
- [x] Desafio assimilado (apresentação da TW: 30/11, 14h) — registo vivo em `docs/privado/`
- [x] Protótipo de baixa fidelidade construído e validado em browser — `prototipo.html`,
      `docs/prototipo/validation.md`
- [x] Resumo da solução e plano do pitch — `docs/solucao/resumo-solucao.md`
- [x] Publicação activa de todos os artefactos, com o material do cliente fora da árvore
      — catálogo gerado a partir de `scripts/manifesto-meta.json`
- [ ] Arquitetura da solução decidida **após** a pré-banca — o edital não exige cloud