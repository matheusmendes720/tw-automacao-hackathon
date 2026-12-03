# O pitch — PAUTA

**Direitos reservados.** Ver [NOTICE.md](NOTICE.md). Este é o deck público: o que se vê no
palco e o que fica no site, sem material do cliente.

## O que é

| Ficheiro | O que é |
|---|---|
| `deck.html` | O deck: 7 lâminas, uma por critério de avaliação, em 1920×1080, e a **reserva** do kit Anatomy no fim. Abre-se com duplo clique. |
| `roteiro-pre-banca.md` | O guião de oratória da versão pré-banca: 4:00 de palco, palavra a palavra, com o orçamento medido e o portão que o verifica. |
| `illustrations/` | As três ilustrações do deck (a lâmina 2 é um diagrama, não uma imagem). São composições sintéticas — não são fotografias do cliente. |
| `capturas/` | A captura real do protótipo que a lâmina 5 mostra: a etapa de expedição do cockpit, a correr offline. É um ecrã do protótipo, com dados sintéticos de demonstração. E os três quadros do insert do app (`suprimentos-app-*.png`), capturados do protótipo a correr, no ecrã de telemóvel. |
| `frames/` | Os dez quadros do b-roll (BN-01 a BN-10) e a série nova (`nano-A1` a `nano-E4`, mais `nano-S1`). São imagens geradas: até à visita técnica não há filmagem da fábrica. |
| `anatomia-3d.md` | O dossiê do kit Anatomy: as seis peças, a anatomia auditada em quatro camadas e a lacuna do motor V8 (fechada). É a fonte da reserva do deck. |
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

1. **Abertura** — cada quadro é montado uma vez; sem método escrito, não há data para prometer.
2. **O problema** — uma causa, três custos: prazo, estoque e risco. A lâmina é um diagrama com
   rótulos (causa → três consequências), não uma ilustração.
3. **Como é hoje** — quatro registos, quatro lugares, nenhum ligado: papel, caderno, planilha
   isolada e e-mail. Leva o par de quadros da série nova: `nano-B1` (a passagem de turno — o
   método passa de boca em boca) contra `nano-E2` (o método escrito à mão).
4. **A solução** — escrever o método uma vez: ficha por modelo, registo por etapa, uma tela
   com **cinco** saídas. Leva `nano-B3` (o tempo-padrão medido) e, ao pé, a banda do KPI com os
   três números lado a lado.
5. **O protótipo** — o registo aparece no passo, não no relatório, com a **captura real** do
   protótipo a correr. Logo depois de anunciar a solução entra o **insert de 28 s** do
   protótipo mobile: o ecrã real, por baixo da voz, até ao fim da lâmina.
6. **O negócio** — o custo é o número de métodos distintos: `R$ 3.591` a 64 px, mais três
   números de apoio, com a premissa escrita ao lado de cada um.
7. **O pedido** — três coisas, uma métrica e uma condição de saída, com o contacto.

**A reserva.** Depois da 7.ª lâmina vem a **reserva do kit Anatomy** — uma página fora do ecrã,
para os três minutos de perguntas. É a resposta escrita do **critério III** (escalabilidade): o
mesmo método aplicado a outra máquina. Leva uma grelha com as **seis peças do kit**, peça a
peça, e cada peça declara o seu papel — cinco são **produto da equipa** (a Fig 5 é o motor V8 de 7
litros) e uma é de um terceiro. A reserva não conta para o número de lâminas, não entra no
orçamento de fala, e é o que a banca vê quando a pergunta for sobre o que existe além do PAUTA.

## O que cada lâmina tem de mostrar

| Lâmina | O que sustenta a tese |
|---|---|
| 2 | um diagrama com rótulos: a causa e as três consequências, cada uma com o seu nome |
| 3 | os **quatro** lugares, enumerados — o número do título tem dono |
| 4 | o KPI do registo: **0 → 9** etapas com registo · **34,5 h → 23,2 h** de tempo-padrão (**−33 %**) · **−11,3 h-homem** devolvidas |
| 5 | a **captura real** do protótipo, não uma ilustração: o estado por etapa, no momento |
| 6 | **um** número herói a 64 px (`R$ 3.591`), três de apoio a 28 px e a frase verificável do mecanismo |
| 7 | a métrica, a condição de saída e o contacto |

## Os quadros e o insert

A lâmina 3 leva um **par** de quadros da série nova: `nano-B1` (a passagem de turno — o método
passa de boca em boca) contra `nano-E2` (o método escrito à mão, com o cronómetro ao lado).

A lâmina 4 já **não** repete o par: leva uma figura (`nano-B3`, o tempo-padrão medido) e, ao pé,
a banda do KPI com os três números lado a lado — **0 → 9** etapas com registo por skid ·
**34,5 h → 23,2 h** de tempo-padrão (**−33 %**) · **−11,3 h-homem** devolvidas por skid.

Nenhum dos seis quadros do **insert** de 25 s aparece no ecrã: o insert serve o arco, o ecrã
serve o argumento. As legendas de todos os quadros moram **fora** da imagem, em painel opaco.

Os números são os do slide 6 e do business case, com a premissa escrita por baixo: *número de
modelo — medimos em 3 skids na primeira semana*. O tempo-padrão (34,5 → 23,2 h) é `[estimativa]`.

Os quadros são os do insert (`b-roll-pauta-5min.md`, BN-01 a BN-10) e são **imagens geradas** —
o slide diz isso ao pé do bloco. Não é filmagem da fábrica.

## A regra dos números

Numeral no slide = numeral com premissa declarada. No pitch: *"estes são números de modelo;
medimos em três skids na primeira semana"*. Nunca "nós medimos na empresa".

O registo completo dos números e das fontes está no
`docs/solucao/business-case.md`.

## O que fica de fora, de propósito

O deck público **não** tem fotografia do cliente: a capa e o slide do pedido usam uma
composição gráfica, não a oficina. A captura da lâmina 5 é um ecrã do protótipo com dados
sintéticos — e o slide diz isso na legenda. As duas capas de fotografia do deck do evento vivem no
arquivo privado. É a mesma regra que vale para o resto da publicação — o raciocínio sai, a
operação não.
