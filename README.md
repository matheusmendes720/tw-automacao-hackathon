# TW Automação Hackathon

> **GP SENAI de Inovação 2026** · SENAI Dendezeiros × TW Automação · Processo `GJUR26006685`

Repositório **público** e **fonte única** do projeto: método, produto e artefactos navegáveis.
O material do cliente (brief, operação, fotografias) está fora da árvore — vive no repositório
privado `tw-automacao-desafio` (cláusula 5.1.f do Regulamento).

[![CI](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/validate-repo.yml/badge.svg)](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/validate-repo.yml)
[![Site](https://img.shields.io/badge/site-publicado-green)](https://matheusmendes720.github.io/tw-automacao-hackathon/)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-todos%20os%20direitos%20reservados-red)](docs/pitch/NOTICE.md)

---

## TL;DR

| | |
|---|---|
| **Tema** | Automação industrial com interoperabilidade multi-área |
| **Solução** | **PAUTA** — Pauta de Produção e Prazos |
| **Protótipo** | [`prototipo.html`](prototipo.html) — abre com duplo clique, sem rede |
| **Produto de dados** | [`prototypes/plano/`](prototypes/plano/) — 6 vistas, offline, sem dependências |
| **Segunda via** | **Sinal** — módulo de PCP ([`docs/solucao/resumo-sinal.md`](docs/solucao/resumo-sinal.md), app em [`apps/pcp/`](apps/pcp/)); a apresentação de pitch está em `docs/solucao/sinal-pitch.pdf` |
| **Pitch** | [`docs/pitch/`](docs/pitch/) — deck de 7 slides, b-roll, landing, composição 3D e o [backend do pitch](docs/pitch/backend-pitch.md) |
| **Demoday** | 03/12/2026, 14h — pitch 5 min + 3 min de perguntas |

---

## O que é a PAUTA

A folha de ordem de serviço que diz **o que fazer**, **quanto tempo leva** e **quando fica
pronto**. Não é ERP e não custa licença: folha de cálculo por modelo + pauta impressa por
encomenda + registo de tempos ao fim do turno.

> Detalhe completo: [`docs/solucao/resumo-solucao.md`](docs/solucao/resumo-solucao.md)

---

## Estrutura

**Mapa do conhecimento:** [`docs/INDICE.md`](docs/INDICE.md) — o índice central do grafo: cada
documento é um nó com tipo e caminho, cada relação é uma aresta. O portão
`scripts/validar-indice.mjs` impede que o mapa minta.

```
docs/
  INDICE.md          → índice central: nós, arestas, camadas
  edital/            → análise do edital (originais fora do git)
  pesquisa/          → dossiês com fontes (padrões, casos, interoperabilidade)
  prototipo/         → brief do artefacto, estados, validação, publicação
  solucao/           → resumo da solução: Lean Canvas, business case, pitch
  pitch/             → b-roll, deck público, landing, composição 3D, batches de vídeo
  knowledge-base/    → design system, UX do protótipo, diagramas
  datasets/          → conjuntos sintéticos DEMO + dicionário de dados
  privado/           → material sigiloso e arquivo retirado (fora do git)
prototipo.html       → protótipo autossuficiente
prototypes/plano/    → produto de dados (6 vistas, offline)
apps/                → serviços da aplicação (em decisão)
infra/               → Dockerfile, compose, manifests k8s
```

---

## Artefactos publicados

| Artefacto | Local | Estado |
|---|---|---|
| Site catalogo | [matheusmendes720.github.io/tw-automacao-hackathon](https://matheusmendes720.github.io/tw-automacao-hackathon/) | [![publicar-site](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/publicar-site.yml/badge.svg)](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/publicar-site.yml) |
| Protótipo PAUTA | [`prototipo.html`](prototipo.html) | [![validate-prototipo](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/validate-prototipo.yml/badge.svg)](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/validate-prototipo.yml) |
| Produto de dados | [`prototypes/plano/`](prototypes/plano/) | [![validate-plano](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/validate-plano.yml/badge.svg)](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/validate-plano.yml) |
| Módulo PCP | [`apps/pcp/`](apps/pcp/) | [![validate-pcp](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/validate-pcp.yml/badge.svg)](https://github.com/matheusmendes720/tw-automacao-hackathon/actions/workflows/validate-pcp.yml) |

---

## Status do projeto

| Marco | Data | Estado |
|---|---|---|
| Edital recebido e digerido | 30/11/2026 | ✅ |
| Desafio assimilado (apresentação TW) | 30/11/2026, 14h | ✅ |
| Protótipo de baixa fidelidade validado | 30/11/2026 | ✅ |
| Resumo da solução e plano do pitch | 30/11/2026 | ✅ |
| Publicação activa dos artefactos | 01/12/2026 | ✅ |
| Pré-banca | 03/12/2026, 8h–11h30 | ⏳ |
| **Demoday** | **03/12/2026, 14h** | ⏳ |
| Arquitetura da solução decidida | após pré-banca | 🔲 |

---

## Como trabalhar

### Pré-requisitos

- Git
- Node.js 24+ (para scripts de validação e publicação)
- [`herdr`](https://github.com/ruvnet/herdr) (opcional, para worktrees)

### Fluxo de trabalho

1. **Criar worktree** — `herdr worktree create --branch task/<id>-<slug> --base main`
   (ou `scripts/tw.sh new <id> <slug>`)
2. **Trabalhar na branch** — um commit = uma mudança lógica, push imediato
3. **Abrir PR** — descrição = o quê, porquê, evidência, o que fica pendente
4. **Mergear** — CI verde → merge em `main` (squash, sem revisão humana obrigatória)

### Gates de CI

| Workflow | O que verifica |
|---|---|
| `validate-repo.yml` | Estrutura, índice em sintonia, material do cliente fora da árvore, grep de segredos |
| `validate-commits.yml` | Padrão de commit `<tipo>: <descrição>` |
| `validate-prototipo.yml` | Protótipo autossuficiente, sem referências externas |
| `validate-plano.yml` | Produto de dados: autossuficiência, `data.js` em sintonia com CSV |
| `validate-pcp.yml` | Módulo PCP: build e testes |
| `publicar-site.yml` | Publicação do site com SHA verificado |

---

## Princípios

- **Sigilo (5.1.f):** a demanda e as informações técnicas da TW não são versionadas — nem
  neste repositório, nem num PR, nem em material que saia do evento.
- **Direitos reservados:** sem licença open-source. Leitura, execução e prototipagem
  permitidas; republicação e uso comercial, não ([`docs/pitch/NOTICE.md`](docs/pitch/NOTICE.md)).
- **Cessão de PI (item 10):** os participantes cedem à organizadora e à patrocinadora os
  direitos de propriedade intelectual das soluções. É exigida pelo regulamento e é
  independente do regime de licença.

---

## Licença

**Todos os direitos reservados.** Sem licença open-source.
Leitura, execução e prototipagem permitidas para fins do hackathon.
Republicação e uso comercial proibidos sem autorização expressa.

Ver [`docs/pitch/NOTICE.md`](docs/pitch/NOTICE.md) para o aviso completo.

---

<div align="center">

**TW Automação** · GP SENAI de Inovação 2026 · SENAI Dendezeiros

</div>
