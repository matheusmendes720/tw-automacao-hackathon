---
name: passagem-classificada
description: Use this skill to move a piece from the private TW Automação repo to the public one without rewriting it. Triggers: "manda para o repo público", "partilha isto", "sobe ao público", "classifica a passagem", or any request that ends with a document crossing from tw-automacao-desafio to tw-automacao-hackathon.
---

# Passagem classificada — repo privado → repo público

Uma peça atravessa a fronteira **tal e qual**. O classificador decide **onde** ela
vive; nunca **o que** ela diz.

## Sequência canónica

1. **Escrever no repo privado, e só no repo privado.** A peça nasce aqui, na versão
   integral. Não se cria uma segunda versão "pública" — esse mecanismo foi
   removido de propósito.
2. **Classificar:**
   ```
   node scripts/classificar-passagem.mjs --classificar docs/solucao/<ficheiro>
   ```
   `PUBLICA` → pode subir ao repo público, no mesmo caminho, byte a byte.
   `CONFIDENCIAL` → fica aqui, na íntegra.
3. **Se for `PUBLICA`, copiar os bytes.** Copia-se o ficheiro tal e qual para o
   mesmo caminho no clone do repo público. Copiar, não reescrever. Se o conteúdo
   precisar de mudar para o público, isso é uma **variante declarada** em
   `docs/solucao/classificacao.json`, com o motivo.
4. **Passar pelo portão:**
   ```
   node scripts/classificar-passagem.mjs --tudo C:/Users/mathe/code_space/tw-automacao-hackathon
   ```
   O portão falha se: uma peça partilhada não subiu, um par divergiu sem motivo
   declarado, o material do cliente apareceu no repo público, uma variante pública
   tem identificadores, ou uma ligação relativa não resolve.
5. **Relatório** (para o dono):
   ```
   node scripts/classificar-passagem.mjs --relatorio C:/Users/mathe/code_space/tw-automacao-hackathon
   ```
   escreve `docs/solucao/relatorio-passagem.md` — o inventário, com o delta medido
   de cada variante.
6. **PR no repo público**, com a cópia byte a byte. A CI do repo privado volta a
   comparar os dois repos e confirma que nada divergiu.

## Regras que não se negociam

- **Não se omite nada.** Nenhuma frase, nenhum número, nenhuma fonte, nenhuma
  ressalva sai do ficheiro para o tornar publicável.
- **Não se reescreve material do cliente** para o repo público. Uma paráfrase é
  uma omissão. O material do cliente vai para o repo privado, na íntegra.
- **Sobe-se sempre.** Uma peça `PUBLICA` que ficou só no repo privado é trabalho
  retido: copia-se e abre-se o PR.
- **O porteiro classifica; o dono decide.** O classificador nunca escolhe por si
  se uma peça sensível sai — assinala e pergunta.
- **Segredos** (tokens, chaves, `.env`, `.pem`) são o único bloqueio duro.
  Reporta-se; nunca se contorna o grep do CI.
- **Os padrões de sigilo vivem no repo privado.** Numa cópia reescrita, o cliente
  nunca é identificado: nem razão social, nem CNPJ, nem cidade, nem domínio.

## Referências

- `docs/solucao/procedimento-passagem.md` — o procedimento completo (repo privado).
- `docs/solucao/classificacao.json` — o que está declarado (partilhadas, variantes,
  confidenciais) (repo privado).
- `docs/solucao/relatorio-passagem.md` — o inventário e os deltas medidos (repo privado).
- `scripts/classificar-passagem.mjs` — o classificador (repo privado).
- `.codex/agents/guarda-sigilo.md` — as ordens ao agente.
