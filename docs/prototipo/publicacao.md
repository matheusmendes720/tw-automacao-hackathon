# Publicação — o que sai dos repositórios privados

> Contrato da variante pública: a fronteira do que é público, como o
> subconjunto é gerado, e como chega ao GitHub Pages.

## 1. A fronteira

Os repositórios são **privados**: contêm o brief do desafio da TW Automação e a
cláusula 5.1.f do Regulamento GP SENAI proíbe que material das demandas e da
operação da TW vá para repo público, PR público, pitch fora do evento ou
conversa aberta.

O que é **público** são as quatro peças, com dados sintéticos (DEMO) e sem nada
que identifique o cliente:

| Peça | Sai | Fica de fora |
| --- | --- | --- |
| produto de dados | `prototypes/plano/` → `index.html`, `app.css`, `app.js`, `data.js`, `product.md`, `gerar-data.mjs` | `docs/desafio/` (brief) |
| cadeia de valor | `docs/knowledge-base/diagramas.html` → `diagramas.html` | `docs/knowledge-base/` (dossiês) |
| protótipo de produto | `tw-automacao-desafio:prototipo.html` → `prototipo.html` | `docs/solucao/`, `docs/privado/` |
| direção visual | `tw-automacao-desafio:docs/panorama/mood-board.html` → `mood-board.html` + `frames/` | `docs/edital/`, `docs/visita-tecnica/` |

Mais o índice (`artefactos.html`), os dados DEMO (`dados/*.csv`), as
instruções de abertura e o verificador.

O nome do cliente, a **razão social**, o domínio institucional, a cidade, o
CNPJ, as perguntas da visita, as regras do concurso e os paths internos dos
repositórios **não** aparecem na variante pública. O que aparece é o raciocínio
— método e premissa separados, dados rotulados como sintéticos.

## 2. As duas fontes

As peças vivem em dois repositórios, cada um dono das suas:

| Repositório | Dono de | Publica |
| --- | --- | --- |
| `tw-automacao-hackathon` (este) | produto de dados, cadeia de valor | `index.html`, `diagramas.html`, `dados/` |
| `tw-automacao-desafio` | protótipo de produto, direção visual | `prototipo.html`, `mood-board.html`, `frames/` |

`scripts/publicar-pauta.mjs` lê as duas: a segunda vem de um checkout, com a
variável `DESAFIO_DIR` a apontar para ele (em CI é o checkout do workflow; em
local, o checkout vizinho). O resultado é uma **única** variante pública, com
**um** portão — nunca duas metades com dois critérios diferentes.

## 3. Como a variante pública é gerada

`scripts/publicar-pauta.mjs` é a **única fonte** da variante pública. Não há
cópia mantida à mão: o conteúdo público é sempre gerado a partir dos
repositórios privados, e a build falha se sobrar algo que não devia.

```bash
node scripts/publicar-pauta.mjs build/publico
```

Três passos, nesta ordem:

1. **Lista branca** — só saem os ficheiros da `1, com o nome público
   (`index.html`, `app.js`, `data.js`, `diagramas.html`, `prototipo.html`,
   `mood-board.html`, `frames/*.jpg`, `dados/*.csv`, …). Tudo o resto fica de
   fora por construção, não por esquecimento.
2. **Substituições** — cada path interno (`apps/pcp/src/mockRouting.ts:8-14`,
   `docs/knowledge-base/engenharia-reversa-negocio.md`) vira um rótulo neutro
   ("modelo de roteiro", "modelo do processo"), sem número de linha: na variante
   pública não há ficheiro para apontar. O vocabulário do cliente é neutralizado
   (o combate a incêndio é "skid de processo"), e as frases que dependem do
   contexto do concurso são reescritas por marcador — as regras das **peças de
   design** correm **antes** das genéricas, para o texto publicado ficar
   natural em vez de traduzido.
3. **Negação** — o build **falha** se o resultado ainda contiver o nome do
   cliente, a razão social, o domínio institucional, o concurso, o regime de
   reserva, a cláusula 5.1.f, um path interno, um `:linha` de ficheiro, a
   cidade, o CNPJ ou o vocabulário de incêndio, ou se houver recurso externo
   (fora do namespace SVG do W3C e do endereço do próprio sítio).

A lista de negação é a parte que importa: uma frase nova escrita amanhã no
repositório privado **não vaza sem alguém dar por isso** — a build quebra.
Binários (os `frames`) não são lidos como texto: bytes a toa casam padrões ao
acaso.

## 4. Como chega ao GitHub Pages

O repositório público é `matheusmendes720/pauta`, com o Pages ligado ao
workflow `.github/workflows/pages.yml` (que vive no repositório público e é
gerado a partir de `scripts/publico/pages.yml`, para não haver duas cópias).

Dois caminhos, ambos a partir da mesma variante gerada:

**Automático (CI).** `.github/workflows/publicar-pauta.yml`, neste repositório:
corre em cada merge em `main` (e só quando as peças da `1 mudam), **e de meia
em meia hora** — o cron apanha as alterações feitas no repositório do desafio,
onde as peças de design vivem. A build verifica que não há recurso externo e
faz push para o repositório público.

**Manual.** Para publicar sem esperar pelo CI, a partir do repositório privado:

```bash
node scripts/publicar-pauta.mjs build/publico
# depois aplicar build/publico/ no repositorio publico e fazer push
```

A limpeza do repositório público é feita pelo **manifesto** (`MANIFESTO.txt`):
sai o que a publicação anterior geriu e esta já não gera. Nada é apagado à mão.

## 5. O token

O push usa o segredo `PAUTA_PUBLIC_TOKEN` — um token de acesso fino com:

| Repositório | Permissão | Porquê |
| --- | --- | --- |
| `matheusmendes720/pauta` | `contents: write` | escrever a variante publicada |
| `matheusmendes720/tw-automacao-desafio` | `contents: read` | ler as peças de design |

```bash
# criar o token em https://github.com/settings/personal-access-tokens/new
# (acesso aos dois repositorios acima)
# e guardar o segredo sem o colar em lado nenhum:
gh secret set PAUTA_PUBLIC_TOKEN --repo matheusmendes720/tw-automacao-hackathon < token.txt
```

Sem o token, o workflow **avisa** e sai com sucesso: o sítio público mantém a
última versão publicada e o `main` não parte.

## 6. O que o CI garante

| Gate | O que falha |
| --- | --- |
| `validate-plano.yml` | `data.js` fora de sintonia com os CSV; JS que não faz parse; referência externa no protótipo; **pacote de entrega** desatualizado face à origem |
| `validate-repo.yml` | segredo no repositório; **caractere corrompido** (CJK/cirílico); ficheiros obrigatórios em falta |
| `validate-prototipo.yml` | protótipo com referência externa; JS que não faz parse |
| `publicar-pauta.yml` | material que não deve sair na variante pública; recurso externo no site público |
| `pages.yml` (repo público) | a verificação final do que vai ser deployado: o deploy é cancelado se a variante publicada levar material interno |

A verificação final corre **no repositório público**, a partir do ficheiro
`scripts/verificar-publicacao.mjs`: é a última linha de defesa, independente
da build que gerou o conteúdo.

## 7. Decisões em aberto

- **Licença** do repositório público: ainda não escolhida (por omissão, todos os
  direitos reservados). Decisão do dono.
- **Nome** do repositório público (`pauta`): ajustável.
- **Peso dos frames**: os seis JPEG somam ~8,4 MB e entram na primeira
  pintura do mood board. Versioná-los em WebP (~1600 px) reduziria isso para
  ~1 MB; é uma alteração ao artefacto de design, logo decisão do dono.
