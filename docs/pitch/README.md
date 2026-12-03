# O pitch — PAUTA

**Direitos reservados.** Ver [NOTICE.md](NOTICE.md). Este é o deck público: o que se vê no
palco e o que fica no site, sem material do cliente.

## O que é

| Ficheiro | O que é |
|---|---|
| `deck.html` | O deck: 7 slides, um por critério de avaliação, em 1920×1080. Abre-se com duplo clique. |
| `illustrations/` | As cinco ilustrações do deck. São composições sintéticas — não são fotografias do cliente. |
| `frames/` | Os dez quadros do b-roll (BN-01 a BN-10). São imagens geradas: até à visita técnica não há filmagem da fábrica. |
| `backend-pitch.md` | O backend do pitch: a análise das sete lâminas, o texto de fundo, a crítica aos visuais actuais e as peças novas, para iterar antes de mexer no deck. |
| `NOTICE.md` | O aviso de direitos reservados. Faz parte do artefacto. |

A apresentação do **Sinal** (o módulo de PCP) é outra peça: vive em `docs/solucao/sinal-pitch.pdf`,
com o resumo em `docs/solucao/resumo-sinal.md`. As duas propostas têm números de investimento
diferentes — o backend do pitch mede essa colisão no §2.7.

## Como abrir

1. Abre `deck.html` com duplo clique, num browser qualquer.
2. Para imprimir ou exportar em PDF: menu de impressão do browser, com o tamanho de página
   em paisagem. O CSS do deck já traz `@page { size: 1920px 1080px }`.

O deck não usa rede: nem `<script>`, nem `<link>`, nem `<img>` externo.

## A estrutura

1. **Abertura** — a frase que a operação inteira repete: cada quadro é montado uma vez.
2. **O problema** — uma causa, três custos: prazo, estoque e risco.
3. **Como é hoje** — quatro registos, quatro lugares, nenhum ligado. Leva o par de quadros do
   insert: BN-03 (a peça que falta) contra BN-07 (cada material com local e com lista).
4. **A solução** — escrever o método uma vez: ficha por modelo, registo por etapa, uma tela
   com quatro saídas. Leva BN-04 (o método nunca foi escrito) contra BN-06 (o tempo-padrão
   medido).
5. **O protótipo** — três avisos no passo, não no relatório.
6. **O negócio** — o custo é o número de métodos distintos, com os números de modelo e a
   premissa escrita ao lado de cada um.
7. **O pedido** — o que pedimos, e a métrica que é uma só e é contável.

## Os quadros antes/depois

As lâminas 3 e 4 levam, no lado direito, o mesmo par: o quadro de **hoje** em cima, o de
**depois** em baixo, a legenda de cada um e, entre os dois, o KPI que a mudança produz.

- Lâmina 3: **0 → 9** etapas com registo por skid · **1 por pedido → 1 por modelo** métodos distintos.
- Lâmina 4: **34,5 h → 23,2 h** de tempo-padrão por skid · **−11,3 h-homem** devolvidas por skid.

Os números são os do slide 6 e do business case, com a premissa escrita por baixo: *número de
modelo — medimos em 3 skids na primeira semana*. O tempo-padrão (34,5 → 23,2 h) é `[estimativa]`.

Os quadros são os do insert (`b-roll-pauta-5min.md`, BN-01 a BN-10) e são **imagens geradas** —
o slide diz isso em letra miúda, ao pé do bloco. Não é filmagem da fábrica.

## A regra dos números

Numeral no slide = numeral com premissa declarada. No pitch: *"estes são números de modelo;
medimos em três skids na primeira semana"*. Nunca "nós medimos na empresa".

O registo completo dos números e das fontes está no
`docs/solucao/business-case.md`.

## O que fica de fora, de propósito

O deck público **não** tem fotografia do cliente: a capa e o slide do pedido usam uma
composição gráfica, não a oficina. As duas capas de fotografia do deck do evento vivem no
arquivo privado. É a mesma regra que vale para o resto da publicação — o raciocínio sai, a
operação não.