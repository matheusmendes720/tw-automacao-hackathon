# Publicação — o que sai do repositório privado

> Contrato da variante pública do protótipo PAUTA: a fronteira do que é
> público, como o subconjunto é gerado, e como chega ao GitHub Pages.

## 1. A fronteira

Este repositório é **privado**: contém o brief do desafio da TW Automação e a
cláusula 5.1.f do Regulamento GP SENAI proíbe que material das demandas e da
operação da TW vá para repo público, PR público, pitch fora do evento ou
conversa aberta.

O que é **público** é o produto de dados, com dados sintéticos (DEMO) e sem
nada que identifique o cliente:

| Sai | Não sai |
| --- | --- |
| `prototypes/plano/` (o protótipo) | `docs/desafio/` (brief do desafio) |
| `docs/knowledge-base/diagramas.html` (os diagramas) | `docs/knowledge-base/` (dossiês, anti-tese, evidência) |
| `docs/datasets/*.csv` (dados DEMO) | `docs/solucao/`, `docs/visita-tecnica/` |
| `docs/panorama/mood-board.html` (identidade) | `docs/privado/` (notas internas), `docs/edital/`, `docs/pitch/` (material de pitch: roteiro e quadros do insert) |

O nome do cliente, o CNPJ, a cidade, as perguntas da visita, as regras do
concurso e os paths internos do repositório **não** aparecem na variante
pública. O que aparece é o raciocínio — método e premissa separados, dados
rotulados como sintéticos.

## 2. Como a variante pública é gerada

`scripts/publicar-pauta.mjs` é a **única fonte** da variante pública. Não há
cópia mantida à mão: o conteúdo público é sempre gerado a partir do repositório
privado, e a build falha se sobrar algo que não devia.

```bash
node scripts/publicar-pauta.mjs build/publico
```

Três passos, nesta ordem:

1. **Lista branca** — só saem os ficheiros da §1, com o nome público
   (`index.html`, `app.js`, `data.js`, `diagramas.html`, `dados/*.csv`, …).
   Tudo o resto do repositório fica de fora por construção, não por esquecimento.
2. **Substituições** — cada path interno (`apps/pcp/src/mockRouting.ts:8-14`,
   `docs/knowledge-base/engenharia-reversa-negocio.md`) vira um rótulo neutro
   ("modelo de roteiro", "modelo do processo"), sem número de linha: na variante
   pública não há ficheiro para apontar. O vocabulário do cliente é neutralizado
   (o combate a incêndio é "skid de processo"), e as frases que dependem do
   contexto do concurso são reescritas por marcador.
3. **Negação** — o build **falha** se o resultado ainda contiver o nome do
   cliente, o concurso, o sigilo, a cláusula 5.1.f, um path interno, um
   `:linha` de ficheiro, a cidade, o CNPJ ou o vocabulário de incêndio, ou se
   houver recurso externo (fora do namespace SVG do W3C).

A lista de negação é a parte que importa: uma frase nova escrita amanhã no
repositório privado **não vaza sem alguém dar por isso** — a build quebra.

## 3. Como chega ao GitHub Pages

O repositório público é `matheusmendes720/pauta`, com o Pages ligado ao
workflow `.github/workflows/pages.yml` (que vive no repositório público).

Dois caminhos, ambos a partir da mesma variante gerada:

**Automático (CI).** `.github/workflows/publicar-pauta.yml`, neste repositório:
corre em cada merge em `main` (e só quando os ficheiros da §1 mudam), constrói
a variante, verifica que não há recurso externo e faz push para o repositório
público. O push usa o segredo `PAUTA_PUBLIC_TOKEN` — um token de acesso fino
com `contents: write` **apenas** no repositório público.

```bash
# criar o token em https://github.com/settings/personal-access-tokens/new
# (acesso: repositório public puzzle, permissao contents: write)
# e guardar o segredo sem o colar em lado nenhum:
gh secret set PAUTA_PUBLIC_TOKEN --repo matheusmendes720/tw-automacao-hackathon < token.txt
```

**Manual.** Para publicar sem esperar pelo CI, a partir do repositório privado:

```bash
node scripts/publicar-pauta.mjs build/publico
# depois copiar build/publico/ para o repositório publico e fazer push
```

## 4. O que o CI garante

| Gate | O que falha |
| --- | --- |
| `validate-plano.yml` | `data.js` fora de sintonia com os CSV; JS que não faz parse; referência externa no protótipo; **pacote de entrega** desatualizado face à origem |
| `validate-repo.yml` | segredo no repositório; **caractere corrompido** (CJK/cirílico); ficheiros obrigatórios em falta |
| `publicar-pauta.yml` | material que não deve sair na variante pública; recurso externo no site público |
| `pages.yml` (repo público) | a variante pública é o que está no `main` do repo público — o histórico do git é a versionação do artefacto publicado |

## 5. Decisões em aberto

- **Licença** do repositório público: ainda não escolhida (por omissão, todos os
  direitos reservados). Decisão do dono.
- **Nome** do repositório público (`pauta`): adjustável.
