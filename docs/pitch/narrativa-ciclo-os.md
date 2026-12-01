# A narrativa do ciclo da OS — o pitch depois da visita

> Documento de trabalho do pitch. **Substitui** a leitura "o produto é o planeador de PCP"
> por "o produto é o cockpit do ciclo administrativo da ordem de serviço", que é o que a
> visita à fábrica mostrou. O deck de 7 slides mantém-se; o que muda é **o que se diz** e
> **o que se mostra**.
>
> Sem identificadores de cliente: é peça de pitch, sai do evento.

## TL;DR — a mudança em 5 linhas

1. **O pitch deixa de ser "não sabemos a data" e passa a ser "uma pessoa só administra
   tudo, à mão".** A data continua no PAUTA — mas é uma **régua** dentro de um cockpit
   maior, não o produto.
2. **O gancho de abertura muda.** De "cada quadro é montado uma vez" para **"cada ordem de
   serviço é administrada uma vez — por uma pessoa só"**.
3. **O protótipo a mostrar passa a ser o wireframe do ciclo** (`prototypes/ciclo-os/`), e a
   demo é uma **acção com efeito**: marcar a saída da pintura abre o portão seguinte com
   data.
4. **O slide do negócio fica honesto.** O número de tempo de montagem continua a ser
   nosso; o número de **tempo de gestor** é a lacuna que a pré-banca tem de fechar — e
   isso diz-se em voz alta, com a premissa marcada.
5. **O pedido muda de alvo.** De "os skids que mais se repetem" para **"os números da
   administração"**: quanto tempo por OS vai o orçamento, a reserva, a expedição e a
   rotina fiscal.

---

## 1. O que a visita mudou, em três frases

O dono voltou da visita e a leitura do desafio mudou de eixo. O que se confirmou:

- a **administração da OS é o gargalo**, e é feita por **uma pessoa**;
- o **ERP não se customiza** — hora de terceiro e aditivo contratual por feature, o que
  torna a integração um caminho morto;
- a **operação corre em papel e Excel**: orçamento impresso entre listas de peças,
  progresso em quatro campos, e uma **rotina fiscal mensal** que quebrou quando a
  política mudou.

O que **não** mudou: a promessa de zero CAPEX, o registo por etapa, a revisão explícita
do método, e a disciplina dos números com premissa declarada.

---

## 2. A nova abertura (slide 1)

**Antes**

> Cada quadro é montado **uma vez**. E o que nunca se repete não se gerencia: fica parado no
> estoque, derruba a eficiência da montagem, recria o risco a cada pedido — e não há data
> para prometer.

**Agora**

> Cada ordem de serviço é administrada **uma vez** — e por **uma pessoa só**.
> O orçamento sai de uma planilha impressa entre listas de peças. A reserva mora num
> caderno. O progresso, em quatro campos de Excel. E a pergunta que decide a semana —
> *"esta peça já saiu da pintura?"* — só responde quem vai lá ver.

**Porquê funciona melhor na banca:** a abertura anterior era sobre o **setor** (estoque,
risco, prazo); esta é sobre **uma pessoa**. O critério I é aderência ao desafio real, e o
desafio real tem nome, rosto e um turno de oito horas.

**O que se mantém:** as quatro etiquetas (PAUTA · método escrito · zero CAPEX · registo
por etapa) e a nota de rodapé com a equipa e a data.

---

## 3. O slide do problema (slide 2) — uma causa, três custos

A causa continua a ser a mesma e passa a ter **três custos de gestão**, não de processo:

| # | Custo | Como aparece | O que o PAUTA devolve |
|---|---|---|---|
| 01 | **O tempo do gestor** | orçamento impresso entre listas de peças, reserva em caderno, expedição e fiscal à mão | orçamento vivo, reserva com prazo, checklist de expedição, rotina versionada |
| 02 | **A data que não existe** | a data prometida sai de conversa, porque nada no registo obriga a ter uma | cada portão tem data, causa e responsável; a data herda-se do portão |
| 03 | **O risco que se recria** | cada OS é método novo; sem registo, nada é medido nem fechado | o registo vivo por etapa é o subproduto, não um extra |

**A frase de fecho do slide** (a que fica na boca da equipa):

> A TW não perde dinheiro por montar skids de forma artesanal. Perde por **não saber, a
> tempo, o que está a acontecer a esta ordem de serviço agora** — e por ter de o saber
> perguntando.

---

## 4. O slide "como é hoje" (slide 3) — passa a mostrar a cadeia

O slide actual ("quatro registos, quatro lugares, nenhum ligado") continua verdadeiro e
**ganha uma segunda linha**: não são quatro registos de produção, são **sete portões de
administração**, e o registo que falta é o **administrativo**.

A figura a mostrar no pitch passa a ser a **espinha dos sete portões** do wireframe, com a
explicação de uma frase:

> Sete passagens entre a cotação e a nota. Cada uma tem uma pergunta. Hoje, uma pessoa
> responde às sete — em papel.

---

## 5. A solução (slide 4) — o registo vivo do portão

O slide passa de "escrever o método uma vez" para **"o portão tem data, causa e
responsável"**. Os quatro blocos:

| # | Bloco | O que é |
|---|---|---|
| 01 | **A OS em foco** | a espinha dos sete portões, com o estado de cada um e a razão do bloqueio |
| 02 | **O portão** | a pergunta de cada passagem, com **data, causa e responsável** — e o prazo que a etapa seguinte herda |
| 03 | **O registo vivo** | marcação à passagem: quem, quando, com evidência. Append-only: corrigir é acrescentar |
| 04 | **Uma tela, quatro saídas** | o mesmo registo alimenta ordem de produção, PGR, ergonomia, qualidade e horas |

**A distinção que o slide tem de fazer** (é o que separa o PAUTA de um ERP e de um MES):

> Não digitalizamos o estoque nem a ergonomia: escrevemos o **método**, e o registo de
> segurança nasce com ele. E não integramos o ERP: o ciclo fecha-se **sem** integração.

---

## 6. O protótipo (slide 5) — a demo que carrega o argumento

O protótipo a mostrar passa a ser o **wireframe do ciclo** (`prototypes/ciclo-os/index.html`),
com dois ecrãs: **PC** (a cockpit) e **telemóvel** (o registo no chão).

**A demo é uma acção com efeito, em três cliques:**

1. Na OS em foco, a decisão **"Confirmar a saída da pintura da longarina"** está pendente.
2. Clique → o portão **Pintura** fica feito, o portão seguinte **abre com data**, e a
   estrutura de nível passa a ter prazo.
3. O histórico da OS passa a mostrar o registo: **quando** e **por quem**.

**A legenda do slide** (a que vai ditada):

> A pergunta que hoje custa uma ida ao chão — *"esta peça já saiu da pintura?"* — passa a
> ser uma data. E o registo não se apaga: corrigir é acrescentar.

**O segundo clique, se sobrar tempo:** pedir um ensaio mostra a **fila do recurso
partilhado** — a bancada é uma e uma fuga em curso bloqueia todas as OS que esperam. É a
demonstração de que o produto vê o chão, não só a papelada.

---

## 7. O negócio (slide 6) — a honestidade que a banca vai premiar

Este é o ponto mais delicate e o que **não** se pode maquiar.

**O que já temos (o número de montagem):** 11,3 h-homem devolvidas por skid, R$ 3.591/mês no
caso central, payback de 0,8–1,3 mês, pacote abaixo de R$ 4.600. Tudo com selo em
`docs/solucao/business-case.md` e o guião em `docs/solucao/slide6-roteiro.md`.

**O que a visita expôs e ainda não tem número:** quanto tempo do gestor vai, por OS, no
orçamento, na reserva, na expedição e na rotina fiscal. **Esse é o número que fecha o
argumento novo** — e ainda não existe.

**O que se diz, então, no slide:**

> O ganho de montagem já tem número: 11 horas-homem por skid, mais de três mil e quinhentos
> reais por mês, payback de um mês. Mas a visita mostrou que o gargalo **não é a montagem**:
> é a **administração**. E essa ainda não tem número — é o que vamos medir na primeira
> semana, com as quatro rotinas cronometradas. **Não vou inventar esse número hoje.**

**Porquê isto é uma vantagem, não uma fraqueza:** o critério V é "investiria nesta ideia?".
Dizer "o número que fecha o meu argumento ainda não existe, e é este" é uma resposta de
engenheiro. Dizer um número inventado é o que reprova a pré-banca.

**O que fica de fora do slide:** o custo de parar a fábrica (escala de multinacional), e
qualquer promessa de "tempo real" ou "dashboard".

---

## 8. O pedido (slide 7) — o alvo muda

O pedido mantém-se no formato de **três itens**, mas os itens são outros:

| # | Pedido | Para que serve |
|---|---|---|
| 01 | **As quatro rotinas, cronometradas** — quanto tempo por OS vai o orçamento, a reserva, a expedição e a rotina fiscal | fecha o número que falta no slide 6 |
| 02 | **O registo de uma OS em andamento, do início ao fim** | o piloto tem de correr numa OS real, não numa simulação |
| 03 | **Um dia com a administração** — como o orçamento é impresso hoje e como a nota é emitida | o wireframe tem de reflectir o trabalho real, não o trabalho imaginado |

**A métrica continua a ser uma e contável**, mas passa a ter duas pernas:

> **Métodos distintos antes / depois** (o que já estava prometido) e **minutos de
> administração por OS, antes / depois** (o que a visita mostrou ser o gargalo).

---

## 9. O guião da demo, minuto a minuto

| Momento | Ecrã | O que se faz | O que se diz |
|---|---|---|---|
| 0:00 | o wireframe, vista PC | a fila de OS à esquerda, a espinha de sete portões ao centro | "Sete passagens. Uma pessoa. Em papel." |
| 0:20 | separador **Orçamento** | linhas de catálogo e linhas customizadas, o total | "Isto hoje são duas planilhas impressas uma contra a outra." |
| 0:45 | separador **Livro de material** | a peça com a reserva e o prazo herdado | "A peça sabe a quem está reservada e até quando." |
| 1:10 | decisão **"Confirmar a saída da pintura"** | clique | "A pergunta que custa uma ida ao chão." |
| 1:20 | a espinha, depois do clique | o portão seguinte **com data** | "Agora é uma data. E fica registado." |
| 1:45 | vista **Telemóvel** | o portão em aberto, alvos grandes, fila de sincronização | "No chão, no telemóvel, sem rede." |
| 2:00 | **Recursos partilhados** | a fila da bancada, o aviso de fuga | "A bancada é uma. Uma fuga bloqueia toda a gente." |

**Se o tempo for curto:** cortar os minutos 1:45 e 2:00. O clique das 1:10 é o que faz o
argumento; o resto é prova.

---

## 10. O Q&A armado — as perguntas que a banca vai fazer

1. **"Isto não é um ERP?"** — "Não, e é uma decisão: o ERP da TW não se customiza sem custo,
   e um produto que depende disso não resolve nada. O PAUTA fecha o ciclo **sem** integração
   — o ERP entra por ficheiro, se entrar."
2. **"Quem usa? Quantas pessoas?"** — "Hoje, **uma**, a fazer a administração de todas as OS.
   É esse o problema. O produto existe para tornar esse trabalho de uma pessoa possível — e
   medível."
3. **"E a segurança do trabalho (NR-17)?"** — "Continua dentro: o registo por etapa é o mesmo
   registo. O que mudou foi que o passo deixou de ser o produto — é a matéria-prima do
   produto."
4. **"O número do ganho é real?"** — "O do tempo de montagem é um modelo com premissa
   declarada e banda de mercado. O do tempo de administração **ainda não existe** — é o que
   vamos cronometrar na primeira semana, e está no slide como pedido."
5. **"Não é um dashboard?"** — "Não. Um dashboard mostra; isto **registra quem responde e
   quando**, e recusa uma reserva duplicada. O valor está no registo, não no ecrã."
6. **"Emite nota fiscal?"** — "Não, no primeiro incremento. Regista o que foi emitido e por
   quem. A emissão continua no sistema homologado."

---

## 11. O que **não** se diz

- **Não** se promete data de entrega melhor do que a existente: o PAUTA já promete data
  estimada; o que a visita mostrou é que a data era o **segundo** problema.
- **Não** se usa o nome do ERP, nem o número da OS, nem o nome de nenhum cliente.
- **Não** se promete que o sistema substitui uma pessoa. Promete **devolver tempo a uma
  pessoa**.
- **Não** se inventa o número de minutos por OS. Nem como ordem de grandeza.
- **Não** se promete que a peça fecha a contabilidade do cliente.

---

## 12. O que tem de estar pronto antes das 08:00

| # | Item | Estado |
|---|---|---|
| 1 | O wireframe do ciclo, navegável, em PC e telemóvel | pronto — `prototypes/ciclo-os/index.html` |
| 2 | A demo de 2 minutos, ensaiada 3 vezes com cronómetro | a fazer |
| 3 | O slide 6 com o número de montagem e **a lacuna do número de administração** | a rever |
| 4 | O slide 7 com o pedido novo | a rever |
| 5 | As 6 respostas do Q&A armado | acima |
| 6 | A lista das perguntas que a **visita deixou por responder** | no registo privado da visita |

---

## 13. Fontes

- A visita à fábrica (relato do dono, 01/12/2026) e o registo de perguntas pendentes: no
  registo privado da visita, fora do git (sigilo 5.1.f do edital).
- `prototypes/ciclo-os/product.md` — a spec do wireframe que esta narrativa demonstra.
- `docs/solucao/business-case.md` e `docs/solucao/slide6-roteiro.md` — os números e os
  selos do slide do negócio.
- `docs/pitch/deck.html` — o deck de 7 slides que esta narrativa reescreve.
