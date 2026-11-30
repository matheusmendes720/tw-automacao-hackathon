# Procedimento de Análise do Edital — PRONTO PARA EXECUTAR

> Estado: **aguardando acesso ao edital.** Assim que o PDF/link chegar, este pipeline roda
> de ponta a ponta sem precisar reinventar nada.

## Passo 0 — Ingestão (5 min)
1. Salvar o original em `docs/edital/originals/edital-<orgao>-<data>.pdf` (fica fora do git).
2. Registrar origem: URL, data de acesso, se é público ou restrito a participantes.
3. Extrair texto: `pdftotext edital.pdf edital.txt` (skill `pdf` para tabelas/OCR se preciso).

## Passo 1 — Digestão estruturada (preencher `regras.md`)
Para cada seção do edital, extrair como **-obrigação citada + página/cláusula**:
- [ ] Cronograma: inscrição, divulgação de times, start, entrega, demos, resultado.
- [ ] Elegibilidade: individual/equipe, tamanho, obrigatoriedade de presença.
- [ ] Escopo técnico obrigatório/proibido (nuvens permitidas, linguagens, dados de exemplo,
      uso de IA, limites de custo de API).
- [ ] Entregáveis formais: repositório (privado ou público?), vídeo pitch, demo ao vivo,
      documento técnico, apresentação.
- [ ] Licença/IP exigidos pelo organizador — checar antes de escolher licença do repo.
- [ ] Penalizações/desclassificações.

## Passo 2 — Mapeamento de avaliação (preencher `avaliacao.md`)
Para cada critério da banca: peso, definição exata, evidência que a banca espera,
e **ponto de alavancagem** — o que fazemos de forma barata que maximiza esse critério.

## Passo 3 — Matriz decisão → backlog
Cada ponto de alavancagem vira issue/branch `task/<id>` no repo (fluxo worktree do herdr).
Arquitetura só é desenhada DEPOIS do passo 2 — cloud native é meio, não fim.

## Passo 4 — Checklist de submissão
Rodar `submissao.md` na véspera: todos os entregáveis formais verificados um a um.
