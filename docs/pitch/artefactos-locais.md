# Os artefactos que vivem fora do repositório

## TL;DR

Do pitch, **tudo está online**: os frames, os filmes, as narrações, os pedidos de geração e
os registos de custo estão versionados no repositório público; o material do cliente está no
repositório privado. Fica **uma lista curta** do que só existe numa máquina — e esta lista
diz porquê. É o certificado: cada peça **ou está no git, ou está aqui com a razão**.

## A lista

| peça | onde está | porque fica cá | o que está online no lugar |
|---|---|---|---|
| `dreamina-2026-12-01-2645-...mp4` | `pauta-frames-2026-12-01/video/` | saída bruta da Dreamina; o filme derivado e o frame estão versionados | `docs/pitch/video-story/output/pauta-film.mp4` · `docs/pitch/frames/nano-*.jpg` |
| `dreamina-2026-12-01-s594-...mp4` | `pauta-frames-2026-12-01/video/` | idem | idem |
| `dreamina-2026-12-01-4881-...jpeg` | `pauta-frames-2026-12-01/video/` | o still original, 2688 px; a versão web está no repositório | `docs/pitch/frames/nano-*.jpg` |
| as pastas de trabalho | `pauta-frames-2026-12-01/` · `pauta-locucao-dv-2026-12-01/` · `pauta-film-2026-12-01/` · `pauta-filme-dv-2026-12-01/` · `pauta-h3-dv4-2026-12-02/` | são a mesa de montagem: o material de origem, antes de ser curado | o material curado está versionado: frames, filmes, narrações, pedidos e registos |

## O que entrou no repositório com este certificado

| peça | onde foi parar |
|---|---|
| `dv-f1.png`, `dv-f2.png`, `dv-f3.png`, `dv-leg.png` | `docs/pitch/video-story/frames/` (os stills do filme DV, com a legenda) |
| `dv4-04.png`, `dv4-56.png` | `docs/pitch/video-story/frames/` (os stills do clip DV4) |
| `pedido-h3-dv4.json`, `registro-h3-dv4.json` | `docs/pitch/video-story/` (o pedido I2VA e o registo de custo) |
| `pedido-dv4-hailuo.json`, `registro-dv4.json` | `docs/pitch/video-story/` (o pedido ao Hailuo e o registo) |

## A regra

1. **O material que entra no pitch entra no git na hora.** O que não pode ir para o repositório
   público vai para o privado, byte a byte.
2. **Uma pasta de trabalho não é um arquivo.** As pastas acima são a mesa onde o material é
   gerado e curado; depois de curado, o repositório tem o que importa.
3. **O que fica cá é o que ninguém precisa**: as saídas brutas, que os derivados versionados
   substituem.
4. **Quando este ficheiro cresce, sobe a peça.** A próxima saída bruta que apareça entra na
   tabela, e o portão que a acompanha é a lista em si: cada linha é uma excepção declarada,
   não um esquecimento.