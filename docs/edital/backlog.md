# Backlog pós-edital — 30/11 a 03/12

> Saída do Passo 3 do `PROCEDIMENTO.md`: cada ponto de alavancagem vira uma tarefa (`task/<id>`) no fluxo worktree + herdr. Ordenado por prazo real — a primeira coluna manda.

| # | Tarefa | Critério servido | Prazo | Branch sugerida | Custo | Responsável |
|---|--------|------------------|-------|------------------|-------|--------------|
| B1 | Mapear o desafio real da TW (apresentado em 30/11, 14h) numa frase de problema por escuderia | I | 30/11, 17h | `task/b1-desafio-mapeado` | Baixo | Equipe |
| B2 | Storyboard do **pitch de 7 slides** (um por critério I–V) + esboço do protótipo | I, IV | 01/12 | `task/b2-storyboard-pitch` | Baixo | Equipe |
| B3 | Protótipo de baixa fidelidade digital (HTML autocontido, funciona offline) do fluxo entre áreas | II | 02/12 | `task/b3-prototipo-baixa-fidelidade` | Médio | Equipe + mentor |
| B4 | Tese de interoperabilidade sem driver proprietário (Unified Namespace/Sparkplug B) → 1 slide de diferencial | II | 02/12 | `task/b4-tese-interoperabilidade` | Baixo | Mentor TW |
| B5 | Business case: quem paga, quanto, o que a TW ganha, custo marginal por cliente | III, V | 02/12 | `task/b5-business-case` | Médio | Equipe + mentor |
| B6 | Ensaios cronometrados (3×) do pitch de 5 min | IV, V | 02–03/12 | `task/b6-ensaios-pitch` | Baixo | Equipe |
| B7 | Checklist de conformidade da véspera (`docs/edital/submissao.md`) | — | 02/12 | `task/b7-checklist-vespera` | Baixo | Líder |
| B8 | README público do projeto + demo curta (prova de execução; ampara I e V, não pontua) | I, V | 03/12 | `task/b8-readme-demo` | Baixo | Equipe |

> **Estado em 30/11/2026:** **B1 concluído**. O mapeamento do desafio e a direção de
> solução vivem em `docs/privado/` (gitignored — sigilo das demandas, item 5.1.f do
> edital). O repositório público guarda apenas a **pesquisa normativa setorial**, em
> `docs/pesquisa/normas-sst-ergonomia-qualidade.md`, que é setorial e não descreve a
> demanda de nenhuma empresa. A **escuderia continua ABERTA** (panorama `HAC-03`): a
> composição das áreas é a confirmar com o dono.

## Dependências

- B2 e B3 dependem de **B1** — o desafio define o conteúdo de tudo.
- B5 depende de **B1** e do que a pré-banca (03/12, 8h) devolver.
- B6 depende de B2 e B3.

## Fora do backlog (decisões do dono)

- **Arquitetura e stack da solução final**: só depois de B1 e do feedback da pré-banca — o edital não exige cloud nenhuma, e desenhar antes seria chute.
- **Licença do repo**: o edital não exige (item 10) — decide-se à parte, fora do prazo do evento.
- **Publicação do repo**: só depois de confirmar com a Coordenação o que é sigiloso das demandas (5.1.f).
