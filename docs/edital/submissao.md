# Checklist de Submissão e Conformidade — GP SENAI de Inovação 2026

> **Rodar em 02/12 à noite (véspera do demoday).** Reescrito a partir do Regulamento `GJUR26006685` (30/11/2026). Cada linha traz a âncora do item que a justifica.

## A. Antes do início das atividades (até 30/11, 14h)

- [ ] Inscrição confirmada e e-mail de divulgação (27/11, 17h) conferido — 4.2 (p. 6), 7 (p. 9)
- [ ] **Termo de Autorização (Anexo I)** assinado por todos os responsáveis de 16–17 anos, entregue antes do início — 4.1 (p. 6), 5.1.h (p. 7), Anexo I (p. 12)
- [ ] Equipe de 5 formada e **líder designado** — 5.1.d (p. 7)
- [ ] **Presença integral agendada** para todos os dias (30/11–03/12, e 04/12 se a Coordenação confirmar a divergência L1) — 5.1.g (p. 7), 8.2 (p. 10)
- [ ] Kit de levamos: notebook, carregadores, material do resumo, protótipo offline (infraestrutura não é garantida) — 3.1.III (p. 5)

## B. Durante (30/11–03/12)

- [ ] **Sigilo sobre as demandas e informações técnicas da TW**: nada de detalhe de demanda no repo público, nada de material público — 5.1.f (p. 7)
- [ ] Ambiente limpo e organizado; participação colaborativa e respeitosa — 5.1.a e 5.1.b (p. 7)
- [ ] Normas de segurança das instalações respeitadas — 9 (p. 10)
- [ ] **Resumo da solução** redigido (formato a confirmar com o mentor) — 6.e (p. 8)
- [ ] **Protótipo de baixa fidelidade** pronto e exposto — 6.e (p. 8)
- [ ] **Pitch** ensaiado com cronómetro (5 min) — 6.f (p. 8)
- [ ] Pré-banca de 03/12 (8h–11h30): apontadas as notas e o que corrigir — 7 (p. 9)

## C. Dia do demoday (03/12, 14h–17h)

- [ ] Ordem e horário de apresentação conferidos no dia — 7 (p. 9)
- [ ] Pitch ≤5 min + 3 min de perguntas — 6.f (p. 8)
- [ ] Um slide por critério (I–V), para a banca ver a nota que está a dar — 6.f (p. 8)
- [ ] Resposta ensaiada para o critério V ("você investiria nessa ideia?") — 6.f (p. 9)
- [ ] Preguntas previstas: custo, retorno, escala, quem opera, o que falha — 6.f (p. 8–9)

## D. Formal — o que o edital exige (e o que não exige)

- [ ] **Exige**: resumo + protótipo de baixa fidelidade + pitch (6.e–6.f, p. 8); presença integral (8.2, p. 10); conformidade com o regulamento (9, p. 10)
- [ ] **Não exige**: repositório, vídeo pitch, documento técnico, demo funcional, cloud (ver `regras.md` §4). Nosso aposto: repo público + README + demo curta — apoia I e V, não pontua

## E. PI, licença e sigilo

- [ ] Nada de material restrito da TW no repo público — 5.1.f (p. 7)
- [ ] README declara a cessão de PI nos termos do item 10 — 10 (p. 11)
- [ ] Nenhum segredo ou credencial no repo (gate de segredos do CI)

## F. Riscos vivos

- [ ] Cronograma sujeito a alterações — reconfirmar horários em 30/11 e 03/12 — 7 (p. 9)
- [ ] Desafios só liberados em 30/11 às 14h: as secções B e C refazem-se depois da largada — 6.b (p. 8)
- [ ] Premiação só definida na cerimônia: não prometer valor a ninguém — 8 (p. 10)

---

## Estado da pré-rodada — 30/11, 21:00 (task B7)

> O checklist é para rodar na véspera (02/12). Esta pré-rodada fecha **o que já é verificável
> por evidência no repo** e deixa marcado o que só a véspera/dono resolvem. Convenção:
> ✅ verificado com evidência · ⏳ intrínseco à véspera/dia · 🔴 decisão/ação pendente.

| Linha | Estado | Evidência / o que falta |
|-------|--------|-------------------------|
| A — inscrição, 27/11 | ⏳ dono | fato pessoal; conferir com o líder na largada |
| A — Termo 16–17 | 🔴 dono | **perguntar ao líder**: há menor de 18 na equipe? Se sim, Anexo I entregue em mãos à Coordenação |
| A — equipe de 5 + líder | 🔴 dono | composição das áreas ainda "a confirmar" (backlog #32); nome do líder não registrado no repo |
| A — presença integral 30/11–03/12 | ⏳ equipe | agendamento físico; divergência L1 (04/12?) reconfirmar com Coordenação |
| A — kit próprio | ⏳ véspera | notebook carregado + `prototipo.html` em 2 mídias offline (sem rede garantida, 3.1.III) |
| B — sigilo 5.1.f | ✅ | repo **público desde 01/12** (decisão do dono) e o material do cliente **retirado da árvore**: brief, visita, dossiers de operação, direção de arte e fotografias vão para `docs/privado/arquivo/` (fora do git). Portão novo em `validate-repo.yml`: "o material do cliente não voltou à árvore". O site publica só o que o manifesto declara, e o manifesto declara os ficheiros removidos como fora do git, com a razão |
| B — resumo da solução | ✅ rascunho canónico | `docs/solucao/resumo-solucao.md` + `business-case.md`; ⏳ confirmar **formato de entrega** com mentor/pre-banca |
| B — protótipo | ✅ medido | `prototipo.html` validado (0 refs externas, console limpo) — `docs/prototipo/validation.md` |
| B — pitch ensaiado | 🔴 B6 | 3× cronometradas + 1 Q&A — só com a equipe junta (02–03/12) |
| C — slides/demoday | ⏳ 03/12 | ordem/horário de apresentação só no dia; roteiro do slide 6 pronto: `docs/solucao/slide6-roteiro.md` |
| D — exige/não exige | ✅ | leitura fechada no digest validado (regras §3–4); aposta repo+README mantém-se apoio, não nota |
| E — README + cessão de PI | ✅ | o README **declara** a cessão de propriedade intelectual nos termos do item 10 e o regime de direitos reservados (sem licença open-source) |
| E — segredos no repo | ✅ | gate `validate-repo.yml` verde em todos os merges (PRs #1–#34); inspeção manual 30/11: 0 valores de credencial; nota operacional em `o painel de operacao noturno (retirado do repositorio)` menciona "token" sem valor — arquivo sai na pré-publicação |
| F — cronograma | ⏳ 03/12 manhã | reconfirmar horários com Coordenação antes da pré-banca |

**Ação (a) da pré-rodada — feita:** a passagem a público limpou a árvore do repositório e o
catálogo publicado: o manifesto declara os ficheiros do cliente como fora do git, com a razão,
e o portão do manifesto falha se algum deles voltar a ser versionado. O contrato da fronteira
está em `docs/prototipo/publicacao.md`. **Falta o histórico:** os commits antigos ainda contêm o
material do cliente — a reescrita com tag de segurança vem depois deste merge.

**Três itens fecháveis antes das 8h de 03/12** (ordem): (1) líder + composição registrados
aqui; (2) Termo Anexo I confirmado; (3) ensaio B6 feito. Todo o resto do C/D/E-README é da
véspera ou da decisão de publicação.
