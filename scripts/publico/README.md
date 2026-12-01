# PAUTA — plano de produção e prazos

Protótipo de um produto de dados para a montagem industrial: uma folha de
planeamento que responde a uma pergunta — **quando é que esta encomenda entra
na fábrica?**

Este repositório é a variante pública. Corre sem rede, sem servidor e sem
dependências: é HTML + CSS + JavaScript local.

## Abrir

1. Descompacta ou clona o repositório.
2. Abre `artefactos.html` — o índice das quatro peças.
3. Cada peça abre-se do mesmo modo, sem servidor.

## As quatro peças

| Ficheiro | O que é |
| --- | --- |
| `artefactos.html` | índice das quatro peças (esta página de entrada do site) |
| `index.html` | o produto de dados: seis vistas (painel, fila & prazos, materiais, instalações, custo & orçamento, limites) |
| `diagramas.html` | cadeia de valor, mapa de processo por área, árvore de causas e curva de capacidade |
| `prototipo.html` | o protótipo de produto desenhado com a identidade final |
| `mood-board.html` | direção visual: paleta, tipografia, luz, câmera, composição, ritmo e frames de referência |

## O resto do que há aqui

| Ficheiro | O que é |
| --- | --- |
| `app.css` | tokens de design: cores, gradientes, escalas de espaço e de tipo |
| `app.js` | motor de previsão FIFO por capacidade acumulada, regra do kit, custo e simulações |
| `data.js` | dados sintéticos, gerados a partir de `dados/*.csv` |
| `gerar-data.mjs` | gerador dos dados (`node gerar-data.mjs`) |
| `dados/*.csv` | os seis CSV de origem |
| `product.md` | especificação de UX e de produto: widgets, tokens, estados, acessibilidade, limites e riscos |
| `MANIFESTO.txt` | a lista do que a publicação gerou (escrita pelo gerador) |
| `scripts/verificar-publicacao.mjs` | a verificação que corre antes de cada publicação |

## O que é método e o que é premissa

A vista **Limites** do protótipo diz o mesmo, dentro do artefacto:

- **Método** — o motor de previsão (FIFO por capacidade acumulada), o modelo de
  roteiro por etapa com áreas, materiais e passagens, e as regras de negócio.
- **Premissa** — todos os números: horas de referência, valor da hora, lead times,
  estoque, prazos prometidos e valores de encomenda são sintéticos. Existem para
  mostrar o raciocínio, não para decidir preço. Substituem-se pela linha de base
  medida na operação.

Os dados estão rotulados como sintéticos no próprio `data.js` e no cabeçalho de
cada CSV.

## Regerar os dados

```bash
node gerar-data.mjs
```

Os CSV em `dados/` são a fonte; o `data.js` é gerado a partir deles. Sem rede e
sem dependências.

## Acessibilidade

Navegação por teclado nos separadores, foco visível, `aria-live` nas
atualizações de estado, um quadro equivalente a cada gráfico e cor nunca
usada como único canal — o estado é sempre texto + marca + cor.

## Actualização

Esta variante é gerada a partir do código-fonte e republicada automaticamente a
cada alteração: o que está aqui é sempre a última versão validada. A publicação
é bloqueada se a verificação detectar material interno que não devia sair — o
deploy só avança quando o conteúdo publicado passa o portão.

## Licença

Ainda não escolhida: todos os direitos reservados por omissão.
