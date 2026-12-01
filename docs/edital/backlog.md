# Backlog pós-edital — 30/11 a 03/12

> Saída do Passo 3 do `PROCEDIMENTO.md`: cada ponto de alavancagem vira uma tarefa (`task/<id>`) no fluxo worktree + herdr. Ordenado por prazo real — a primeira coluna manda.

| # | Tarefa | Critério servido | Prazo | Branch sugerida | Custo | Responsável |
|---|--------|------------------|-------|------------------|-------|--------------|
| B1 | Mapear o desafio real da TW (apresentado em 30/11, 14h) numa frase de problema por escuderia | I | 30/11, 17h | `task/b1-desafio-mapeado` | Baixo | Equipe |
| B2 | Storyboard do **pitch de 7 slides** (um por critério I–V) + esboço do protótipo | I, IV | 01/12 | `task/b2-storyboard-pitch` | Baixo | Equipe |
| B2b | Base estratégica end-to-end: requisitos, ideação, nome, cadeia de valor, desenho de produto e pitch de venda | I, II, V | 01/12 | `task/b2b-base-estrategica` | Baixo | Equipe |
| B3 | Protótipo de baixa fidelidade digital (HTML autocontido, funciona offline) do fluxo entre áreas | II | 02/12 | `task/b3-prototipo-baixa-fidelidade` | Médio | Equipe + mentor |
| B4 | Tese de interoperabilidade sem driver proprietário (Unified Namespace/Sparkplug B) → 1 slide de diferencial | II | 02/12 | `task/b4-tese-interoperabilidade` | Baixo | Mentor TW |
| B5 | Business case: quem paga, quanto, o que a TW ganha, custo marginal por cliente | III, V | 02/12 | `task/b5-business-case` | Médio | Equipe + mentor |
| B6 | Ensaios cronometrados (3×) do pitch de 5 min | IV, V | 02–03/12 | `task/b6-ensaios-pitch` | Baixo | Equipe |
| B7 | Checklist de conformidade da véspera (`docs/edital/submissao.md`) | — | 02/12 | `task/b7-checklist-vespera` | Baixo | Líder |
| B8 | README público do projeto + demo curta (prova de execução; ampara I e V, não pontua) | I, V | 03/12 | `task/b8-readme-demo` | Baixo | Equipe |

> **Estado em 30/11/2026:** **B1, B2 e B2b concluídos**. **B5 concluído em 30/11 à noite** —
> business case com âncoras externas (SINAPI-BA, MDPI 2026, ASQ/Feigenbaum, ABB 2023),
> sensibilidade 3×4 e payback 0,8–1,3 mês: `docs/solucao/business-case.md`.
> **B7 pré-rodado em 30/11 21:00** — evidências por linha em `docs/edital/submissao.md`
> (§Estado da pré-rodada); a rodada final é 02/12 à noite; 3 ações fecháveis antes da pré-banca.
> O mapeamento do desafio, a base
> estratégica e o material de venda vivem em `docs/privado/` (gitignored — sigilo das
> demandas, item 5.1.f do edital).
>
> **O que está versionado e o que não está.** A pesquisa normativa setorial
> (`docs/pesquisa/`) não descreve a demanda de nenhuma empresa e é segura. O repositório
> passou a **público** em 01/12/2026: o material derivado da demanda — `docs/desafio/`, o
> diagnóstico do fluxo de montagem, a direção de arte do panorama, os dossiês do cliente
> em `docs/pesquisa/` e o dossiê de diagnóstico em `docs/artifacts/` — saiu da árvore e vive
> em `docs/privado/arquivo/` (fora do git). O mood board e o wireframe voltaram em versão
> curada. O que fica versionado é o raciocínio: método, premissas declaradas e fontes
> externas com URL e data.
>
> A escuderia tem nome — **CADEIA** —; a composição das áreas continua a confirmar com o dono.

## Dependências

- B2 e B3 dependem de **B1** — o desafio define o conteúdo de tudo.
- B5 depende de **B1** e do que a pré-banca (03/12, 8h) devolver.
- B6 depende de B2 e B3.

## Fora do backlog (decisões do dono)

- **Arquitetura e stack da solução final**: só depois de B1 e do feedback da pré-banca — o edital não exige cloud nenhuma, e desenhar antes seria chute.
- **Licença do repo**: o edital não exige (item 10) — decide-se à parte, fora do prazo do evento.
- **Publicação do repo**: só depois de confirmar com a Coordenação o que é sigiloso das demandas (5.1.f).
