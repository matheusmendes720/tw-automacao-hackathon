# Pacote de entrega — PAUTA (artefactos do desafio)

> Contrato do `docs/prototipo/pacote-artefactos.zip`: o que leva dentro, de onde vem
> cada ficheiro e como se reconstrói. Fonte única — o CI verifica a sincronia.

## 1. Para que serve

O ZIP é a **cópia de entrega** do protótipo PAUTA (`prototypes/plano/`), dos
diagramas (`docs/knowledge-base/diagramas.html`) e do cockpit do PAUTA
(`docs/artifacts/produto-pauta.html`) — com a spec de UX que documenta o
cockpit (`docs/knowledge-base/product-ux.md`), para abrir com duplo clique na visita técnica,
sem rede e sem instalação.

**É uma cópia, não a fonte.** A fonte é `prototypes/plano/` no repositório. Se a
fonte muda, o ZIP tem de ser reconstruído — e o CI falha se ficarem dessincronizados.

## 2. Inventário e origem de cada entrada

| Entrada no ZIP | Origem no repositório |
| --- | --- |
| `index.html` | `prototypes/plano/index.html` |
| `app.css` | `prototypes/plano/app.css` |
| `app.js` | `prototypes/plano/app.js` |
| `data.js` | `prototypes/plano/data.js` (gerado) |
| `product.md` | `prototypes/plano/product.md` |
| `gerar-data.mjs` | `prototypes/plano/gerar-data.mjs` |
| `diagramas.html` | `docs/knowledge-base/diagramas.html` |
| `produto-pauta.html` | `docs/artifacts/produto-pauta.html` |
| `product-ux.md` | `docs/knowledge-base/product-ux.md` |
| `LEIA-ME.txt` | `docs/prototipo/LEIA-ME.txt` |
| `dados/*.csv` (6) | `docs/datasets/*.csv` |

O `data.js` incluído é o mesmo que vive no repositório: no pacote, `node
gerar-data.mjs dados` regenera-o a partir dos CSV à vista (o gerador aceita o
caminho dos datasets como argumento; sem argumento usa `docs/datasets/`).

## 3. Como reconstruir

```powershell
# da raiz do repositório, com o worktree limpo
node prototypes/plano/gerar-data.mjs      # garante que data.js bate certo com os CSV
python scripts/gerar-pacote.py            # reconstrói o ZIP e verifica-o byte a byte
```

> O construtor normaliza **CRLF para LF** ao ler cada ficheiro: é o que o filtro de
> limpeza do git faz com um ficheiro de texto, e é o que o checkout do CI (Linux) tem.
> Sem essa normalização, um ficheiro reescrito à mão num Windows traria CRLF, o ZIP
> reconstruído nesse Windows não bateria certo com o checkout do CI e o gate falharia
> sem que nada estivesse errado. O `.gitattributes` (`eol=lf`) cobre o checkout, não o
> que se escreve por cima depois.

## 4. O que o CI garante

- `validate-plano.yml` regenera `data.js` e falha se deixar de bater certo com os CSV;
- `validate-plano.yml` abre o ZIP e compara **byte a byte** cada entrada com a
  sua origem na tabela da §2 — e falha se o ZIP tiver entradas a mais ou a menos
  (hoje são **16**).

Portanto: depois do merge em `main`, o pacote de entrega nunca fica a falar de
uma versão antiga do protótipo.

> **Acrescentar uma entrada ao pacote custa três passos, não um:** a linha na tabela da §2,
o `ESPERADO` do `validate-plano.yml` e a reconstrução do ZIP. A §2 é o contrato escrito e o
`ESPERADO` é a cópia que o CI executa — o CI **não** lê a §2, por isso os dois mudam à mão, no
mesmo commit.

## 5. Direitos e publicação

O ZIP leva o aviso de direitos reservados e a nota de que os dados são sintéticos (ver `docs/prototipo/LEIA-ME.txt`). A
variante pública do protótipo — a que vai para GitHub Pages — é outra peça, com
outro LEIA-ME, e nunca é este ZIP.
