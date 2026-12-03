# Edições do pitch deck — o registo e o modelo de sincronização

## TL;DR

O deck tem **uma só porta de entrada**: `docs/pitch/deck.html`, em `main`. Tudo o que
mexe no deck é uma **edição**, e cada edição:

1. tem um **id** e um **dono**;
2. vive numa **branch remota** (`task/<id>-deck-<edicao>`) — nunca num ficheiro solto
   numa máquina;
3. entra por **PR**: o GitHub é o ponto de fusão, não um computador;
4. fica **declarada** neste registo, com um estado: `em curso`, `em PR`, `publicada` ou
   `arquivada`.

O portão `scripts/validar-edicoes.mjs` (job `validate-edicoes`) falha quando:

- o deck não declara a sua edição, ou declara uma edição que não está no registo;
- há duas edições `publicada`, ou duas edições `em curso` a mexer no deck ao mesmo tempo;
- uma edição `em curso` **não tem branch no remoto** — é o que apanha o trabalho que ficou
  só na máquina;
- duas edições declaram a mesma branch.

## O registo

| edição | dono | branch | base | estado | ficheiros | data |
|---|---|---|---|---|---|---|
| `deck-moodboard` | sessao do dono | `task/md3-moodboard-final` | `df7efde` | arquivada | `docs/pitch/deck.html` | 03/12/2026 |
| `deck-kit-anatomy` | sessao paralela (conta do dono) | `task/175-deck-v8` | `86a85e2` | publicada | `docs/pitch/deck.html` | 03/12/2026 |

Cada linha é uma edição do deck. A **base** é o commit de `main` de onde a edição partiu:
é o que diz a quem rebasear. O **estado** é o que o portão lê:

| estado | quer dizer | quem pode estar em PR |
|---|---|---|
| `em curso` | a edição está a ser escrita; a branch tem de existir no remoto | o dono |
| `em PR` | a edição está num PR aberto | o dono |
| `publicada` | a edição é a que está em `main` | — (no máximo uma) |
| `arquivada` | a edição já foi publicada e foi substituída | — |

## O modelo, em seis regras

1. **Um ficheiro, um dono, de cada vez.** Só uma edição `em curso` pode mexer em
   `docs/pitch/deck.html`. As outras edições mexem no guião, no backend, nos frames ou nas
   figuras 3D — e podem avançar em paralelo sem conflito.
2. **A branch é a edição.** A edição não é um ficheiro no ambiente de trabalho: é a branch
   no remoto. Se não há branch, não há edição — o portão falha.
3. **O PR é a fusão.** Duas máquinas editam o deck; a fusão acontece no GitHub, onde o
   conflito é visível e onde fica o registo. Nada se copia de uma máquina para outra.
4. **O deck declara-se.** O meta `deck-edicao` no `<head>` diz qual edição está no
   ecrã. Sem ele, ninguém sabe o que está a ver — e o portão falha.
5. **A edição entra pela base.** Quem abre uma edição nova parte de `main` atual e
   escreve a base no registo. Quem fica com a branch desatualizada rebaseia antes do PR.
6. **O registo é a memória.** Quem chega depois lê este ficheiro e sabe: qual edição está no
   palco, qual está em curso, em que branch, desde que commit.

## O que o portão apanha (e o que não pode apanhar)

O portão lê o registo, o meta do deck e as branches do remoto. Ele apanha:

- o deck sem edição declarada, ou com uma edição que não está no registo;
- duas edições `publicada`;
- duas edições `em curso` sobre o deck;
- uma edição `em curso` cuja branch não existe no remoto (a regra que apanha o trabalho
  que ficou só na máquina);
- branches repetidas;
- estados inventados.

Ele **não** apanha o conflito de conteúdo: se as duas edições mexerem no mesmo parágrafo, o
GitHub resolve à frente, no merge do PR. O portão garante a higiene do processo; o merge
garante a do conteúdo.

## Como se faz, na prática

1. **Abrir a edição.** Criar a branch `task/<id>-deck-<edicao>` a partir de `origin/main` e
   escrever a linha no registo com o estado `em curso` e a base (o SHA de `main`).
   Commit e push logo: a edição passa a existir no remoto.
2. **Trabalhar.** O portão pré-banca continua a ser o portão do palco (`node scripts/validar-pre-banca.mjs`).
3. **Abrir o PR.** O PR descreve o quê, o porquê e a evidência. O GitHub funde.
4. **Arquivar.** Depois do merge, a edição passa a `publicada` e a anterior a `arquivada`;
   o meta do deck passa a apontar para a nova.

## O que fica fora

- **O conteúdo do cliente** nunca entra neste registo: o registo fala de edições, de ids e de
  branches, nunca do que está no ecrã.
- **A reserva** (a lâmina extra do kit Anatomy) é uma edição como as outras: tem id, branch e
  registo. O portão pré-banca já a verifica.
- **O pitch do colega** é uma edição deste registo. O que o diferencia é o dono e a base —
  não o formato.
