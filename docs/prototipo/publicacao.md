# Publicação — o que é público, o que sai no site e o que não sai

> Contrato da publicação: a fronteira entre o que é público, o que o site publica e o que
> nunca sai. Repo **público** (decisão do dono, 01/12/2026) e **direitos reservados** — sem
> licença open-source.

## 1. A fronteira

Três camadas, e a ordem importa: a mais restrita nunca entra na mais aberta.

| Camada | Onde vive | O que é |
| --- | --- | --- |
| **Restrito** | `docs/privado/` — **fora do git** | o brief do desafio, o guião da visita, as perguntas e respostas do cliente, a engenharia reversa do negócio, a evidência da operação, a direção de arte e as fotografias da fábrica |
| **Source** | este repositório, **público** | o método e o produto: índice do conhecimento, análise do edital, pesquisa de fontes abertas, design system, UX, diagramas, protótipos, datasets DEMO, narrativa da solução, contrato do artefacto e o pitch |
| **Publicado** | o site (GitHub Pages) e o produto de dados (o repositório público `pauta`, com o seu próprio Pages) | a variante gerada: os artefactos com o vocabulário do cliente neutralizado, sem paths internos e com o SHA do commit que os produziu |

O que saiu da árvore do repositório, e onde está agora:

| Saiu da árvore | Passou a |
| --- | --- |
| `docs/desafio/` (brief + plano de design) | `docs/privado/arquivo/docs/desafio/` |
| `docs/visita-tecnica/` | `docs/privado/arquivo/docs/visita-tecnica/` |
| `docs/knowledge-base/` (anti-tese, diagnóstico, engenharia reversa, evidência, proposições) | `docs/privado/arquivo/docs/knowledge-base/` |
| `docs/artifacts/analise-deep-cliente.html` | `docs/privado/arquivo/docs/artifacts/` |
| `docs/panorama/panorama.html` (direção de arte do panorama) | `docs/privado/arquivo/docs/panorama/` |
| `docs/pesquisa/tw-automacao-*.md` (dossiês do cliente) | `docs/privado/arquivo/docs/pesquisa/` |
| `docs/diagnostico-fluxo-montagem.md`, `docs/roadmap-lingbot.md` | `docs/privado/arquivo/docs/` |

Dois portões impedem que isso volte:

- `validate-repo.yml` — "o material do cliente não voltou à árvore": nenhum dos caminhos
  acima pode reaparecer. O mood board e o wireframe voltaram à árvore **em versão
  curada** — sem razão social, CNPJ, domínio, cidade nem a infraestrutura da equipa — e
  um portão próprio garante que a cópia pública continua limpa.
- `scripts/manifesto-meta.json` — os ficheiros removidos estão declarados em
  `foraDoGit`, com a razão. O site diz o que ficou de fora e porquê.

O **pitch** é público, com direitos reservados: o deck de 7 slides, o guia, o aviso, o
b-roll do insert (quadros gerados, não fotografias da fábrica), a landing e a composição 3D,
as seis figuras do caderno de anatomia em 3D e em SVG e o plano de batches de vídeo. Onde esses documentos traziam dado interno do cliente — a
bancada de testes, os códigos de registo, o nome de uma pessoa — passou a trazer catálogo
público de fabricante ou ficou de fora. O registo visual é o mesmo; a fonte é pública.

O que **fica** no repositório é o raciocínio: método e premissa separados, dados rotulados
como sintéticos, e as fontes externas com URL e data. A identidade do cliente (nome, CNPJ,
cidade) não é o segredo; a **demanda** e os **dados internos da operação** são — e esses
saíram todos.

## 2. O manifesto decide o que é publicado

`scripts/manifesto-meta.json` é a lista; `scripts/manifesto.mjs` é o portão.

A lista não se escreve à mão: deriva de `git ls-files '*.html'` e cruza com o manifesto,
onde cada HTML versionado tem de estar declarado como **artefacto** (com ordem, título,
descrição e host) ou como **exclusão** (com a razão). Um HTML novo no repositório falha o
manifesto até alguém o classificar — é o que impede que uma peça nova vá para o ar sem
decisão.

```bash
node scripts/manifesto.mjs            # tabela legível
node scripts/manifesto.mjs --json     # forma máquina (hub, build)
node --test scripts/testes/manifesto.test.mjs
```

O **hub** (`scripts/hub.mjs`) é a página-catalogo do site: uma página só, com uma
pré-visualização por artefacto e a secção "não publicados" com a razão de cada exclusão.
É gerada a partir do manifesto — não se escreve à mão.

## 3. O sanitizador e o portão de negação

`scripts/publicar-pauta.mjs` produz a variante sanitizada do produto de dados, e é a
**única fonte** do que sai. O texto passa por três passos, nesta ordem: `REGRAS` (o
vocabulário do cliente, do concurso e das pessoas), `MAPA` (os paths internos viram rótulos
neutros, sem número de linha) e `CATCHALL` (qualquer path que escape vira rótulo genérico).

Depois, a build **falha** se sobrar o nome do cliente, o concurso, o sigilo, a cláusula
5.1.f, um path interno, um `:linha` de ficheiro, a cidade, o CNPJ, o código de registo
societário, o nome de uma pessoa do cliente, o vocabulário de incêndio, ou se houver
recurso externo (fora do namespace SVG do W3C).

A lista de negação é a parte que importa: uma frase nova escrita amanhã no repositório
**não vaza sem alguém dar por isso** — a build quebra.

**Ligações citadas não são recursos.** As fontes externas aparecem como `<a href>` e são
texto que o leitor segue; o que a build recusa é *carregar* algo da rede (`<script>`,
`<link>`, `<img>`, `url()`, `@import`). O site abre offline.

## 4. Como chega ao ar

Dois alvos, a partir da mesma fonte:

- **Pages** (`publicar-site.yml`) — o site do catálogo e dos artefactos do deck. O passo
  final é a garantia de que este workflow funciona: um deploy verde pode, na prática,
  servir o conteúdo de um commit anterior. A verificação confirma que a URL publicada
  contém o SHA deste run no meta `build-sha`.
- **O repositório público** (`publicar-pauta.yml`) — o produto de dados, para a banca ver
  no telemóvel sem login no GitHub. O workflow constrói a variante sanitizada, grava nela
  o SHA do commit e publica no repositório público `matheusmendes720/pauta`, que tem o seu
  próprio Pages. O segredo é o `PAUTA_PUBLIC_TOKEN` (acesso fino, `contents: write` só no
  repositório público) e o passo final confirma que a URL publicada carrega o SHA deste
  run — o mesmo contrato do site do catálogo.

O Netlify saiu: nunca chegou a ter site, credenciais nem release, e o catálogo já ligava
o produto ao repositório público (decisão do dono, 01/12/2026).

## 5. O que o CI garante

| Gate | O que falha |
| --- | --- |
| `validate-plano.yml` | `data.js` fora de sintonia com os CSV; JS que não faz parse; referência externa no protótipo; **pacote de entrega** desatualizado face à origem |
| `validate-repo.yml` | segredo no repositório; **caractere corrompido** (CJK/cirílico); ficheiros obrigatórios em falta; índice fora de sintonia; **material do cliente de volta na árvore**; manifesto fora de sintonia |
| `validate-prototipo.yml` | ficheiros obrigatórios em falta; protótipo com recursos externos; segredo |
| `publicar-site.yml` | o site publicado não serve o SHA deste commit |
| `publicar-pauta.yml` | material que não deve sair na variante publicada; recurso externo; **o site publicado não serve o SHA deste commit** |

## 6. Decisões

- **Direitos reservados** (decidido pelo dono, 01/12/2026): sem licença open-source.
  Leitura, execução e prototipagem permitidas; republicação e uso comercial, não. O aviso
  é `docs/pitch/NOTICE.md` e é parte do artefacto.
- **Cessão de PI do item 10**: é exigida pelo regulamento e é independente do regime de
  licença acima. O README declara-o.
- **Nome do repositório**: `tw-automacao-hackathon`. Identifica o cliente e o concurso — a
  nomeação é do dono.
- **Histórico**: o repositório é reescrito para retirar o material do cliente dos commits
  antigos, com uma tag de segurança antes do force-push.
- **Panorama**: a direção de arte (`panorama.html`) continua excluída da publicação —
  não sai no site nem no repositório. As fotografias da fábrica nunca foram publicadas.
- **Mood board e wireframe**: republicados por decisão do dono (01/12/2026), em versão
  curada — a peça de identidade visual e o esqueleto estrutural. A original continua em
  `docs/privado/arquivo/`, fora do git; a pública não leva razão social, CNPJ, domínio,
  cidade nem a infraestrutura da equipa.

- **O produto de dados vive no repositório público** (decidido pelo dono, 01/12/2026): o
  `publicar-netlify.yml` saiu do repo. O Netlify nunca chegou a ter site, credenciais nem
  release, e desde o PR #93 o catálogo já ligava o produto a `matheusmendes720/pauta`, que
  tem o seu próprio Pages. A variante publicada passa a levar o SHA do commit que a produziu,
  como o site do catálogo — um 200 sem marcador não prova que o que está no ar é o que
  acabou de sair.
- **As quatro vistas do modelo entram no site** (decidido pelo dono, 01/12/2026): a exclusão sai
  do manifesto e `docs/solucao/vistas-modelo.html` passa a artefacto com ordem 89 e host
  `pages` — a inversão da decisão do PR #90, que as mantinha internas. O pacote de entrega não
  muda: a lista do ZIP é escrita à mão e só leva o protótipo PAUTA.

- **As seis cenas 3D e as seis figuras SVG do caderno entram no site** (decidido pelo dono,
  03/12/2026): as exclusões saem do manifesto e `docs/pitch/anatomia/*-3d.html` passa a
  artefacto com host `pages`, de ordem 88 a 99, com o desenho isométrico de cada figura
  publicado ao lado do seu gêmeo 3D — a vista livre, com o three.js em linha, e o desenho
  auditado, em quatro camadas. As variantes de tema claro (`*-light.html`) ficam de fora do
  site: são a versão de impressão. O pacote de entrega não muda: a lista do ZIP é escrita à
  mão.
