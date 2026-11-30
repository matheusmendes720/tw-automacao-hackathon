# Procedimento de Análise do Edital — EXECUTADO em 30/11/2026

> Estado: **execução concluída.** O edital chegou em 30/11/2026 (Regulamento Grand Prix SENAI
> de Inovação — SENAI Dendezeiros em parceria com a TW Automação, processo `GJUR26006685`) e o
> pipeline rodou de ponta a ponta. Registro de execução no fim deste ficheiro.

## Passo 0 — Ingestão ✅ (5 min)
1. Salvar o original em `docs/edital/originals/edital-<orgao>-<data>.pdf` (fica fora do git).
2. Registrar origem: URL, data de acesso, se é público ou restrito a participantes.
3. Extrair texto: `pdftotext edital.pdf edital.txt` (skill `pdf` para tabelas/OCR se preciso).

## Passo 1 — Digestão estruturada ✅ (`docs/edital/regras.md`)
Para cada seção do edital, extrair como **-obrigação citada + página/cláusula**:
- [ ] Cronograma: inscrição, divulgação de times, start, entrega, demos, resultado.
- [ ] Elegibilidade: individual/equipe, tamanho, obrigatoriedade de presença.
- [ ] Escopo técnico obrigatório/proibido (nuvens permitidas, linguagens, dados de exemplo,
      uso de IA, limites de custo de API).
- [ ] Entregáveis formais: repositório (privado ou público?), vídeo pitch, demo ao vivo,
      documento técnico, apresentação.
- [ ] Licença/IP exigidos pelo organizador — checar antes de escolher licença do repo.
- [ ] Penalizações/desclassificações.

## Passo 2 — Mapeamento de avaliação ✅ (`docs/edital/avaliacao.md`)
Para cada critério da banca: peso, definição exata, evidência que a banca espera,
e **ponto de alavancagem** — o que fazemos de forma barata que maximiza esse critério.

## Passo 3 — Matriz decisão → backlog ✅ (`docs/edital/backlog.md`)
Cada ponto de alavancagem vira issue/branch `task/<id>` no repo (fluxo worktree do herdr).
Arquitetura só é desenhada DEPOIS do passo 2 — cloud native é meio, não fim.

## Passo 4 — Checklist de submissão ✅ (`docs/edital/submissao.md`)
Rodar `submissao.md` na véspera: todos os entregáveis formais verificados um a um.

## Registro de execução

| Campo | Valor |
|-------|-------|
| Data | 30/11/2026 |
| Documento | Regulamento Grand Prix SENAI de Inovação — SENAI Dendezeiros em parceria com a TW Automação, 2026 |
| Identificação | Processo `GJUR26006685`; assinado em Salvador/BA, 17/11/2026; 12 páginas, A4 |
| Origem | Anexo recebido do dono nesta sessão (ficheiro local); **sem URL pública** — redistribuição não confirmada, por isso o original fica fora do git |
| Cópia local | `docs/edital/originals/edital-senai-grand-prix-inovacao-2026-11-19.pdf` + `.txt` (gitignored) |
| Extração | `pdftotext -layout` (poppler) — texto nativo, sem OCR necessário; `pdfinfo` para metadados |
| Saídas | `docs/edital/regras.md` (Passo 1), `docs/edital/avaliacao.md` (Passo 2), `docs/edital/backlog.md` (Passo 3), `docs/edital/submissao.md` (Passo 4) |

**Convenção de citação adotada:** `item X (p. N)` — parágrafo e página do regulamento. As digestões são paráfrases; o texto integral não é versionado no repo público.
