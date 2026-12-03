# O fecho como conclusão — o encaixe da política, dos critérios e da curva

> **Peça de trabalho do pitch**, para a sessão de reformulação do deck. Verifica a estrutura actual
> do deck em palco, diz **onde** a política de monetização, os critérios de sucesso e a curva de
> implantação entram como conclusão de tudo, e entrega o texto pronto a colar.
> Repo **público**, direitos reservados; nada aqui é material do cliente.
> Data: 03/12/2026 · Base: `main` em `633f97f` · Peças: `docs/solucao/politica-de-monetizacao.md` ·
> `docs/pitch/backend-pitch.md` · `docs/pitch/deck.html`.

## TL;DR

- **A estrutura do deck está verificada: são 7 lâminas**, uma por critério, e a sétima é o pedido.
- **O encaixe não é uma oitava lâmina.** Sete lâminas são sete critérios; uma oitava não tem critério
  e rouba os 30 segundos que o guião de 4 minutos não tem. **O encaixe é dentro da lâmina 7** — e a
  resposta à pergunta que o backend já escreve no fecho («Aceitam o trabalho?») é a **fala final**.
- **O que falta ao ecrã é o meio do caminho entre a promessa e o pedido:** o que custa, como vira
  contrato, e quem fala com a banca. É exactamente a política de monetização, os critérios de
  sucesso e a curva — as três coisas que esta peça entrega.
- **O preço do piloto já está decidido e publicado** (R$ 2.700–4.600, com a opção só-implantação);
  o que falta é o preço da recorrência, e esse é uma decisão do dono (§7). **O contacto também
  falta** — e é o único elemento que impede o fecho de ser um convite verdadeiro.
- **O encaixe final, em três camadas:** **no ecrã** (uma terceira caixa e o contacto), **na fala**
  (40 segundos de convite) e **na reserva** (escada de preço, limiares e curva, para as perguntas).

---

## 1. A estrutura verificada do deck em palco

`docs/pitch/deck.html`, 7 lâminas, 1920×1080, formato de capa para a 1 e a 7. [observado]

| # | Selo | Título | O que sustenta | O que **não** tem |
|---|---|---|---|---|
| 1 | — | **Cada quadro é montado uma vez** | o gancho do eixo A; capa gráfica | o número herói (é por desenho) |
| 2 | I · aderência | **Uma causa, três custos** | prazo, estoque e risco nascem do mesmo lugar | o quanto (vem no 6) |
| 3 | I · aderência | **Quatro registos, quatro lugares, nenhum ligado** | Papel, Caderno, Planilha isolada, E-mail; KPI 0 → 9 | quem os liga |
| 4 | II · inovação | **Escrever o método uma vez** | KPI 34,5 h → 23,2 h (−11,3 h-homem) | quem paga |
| 5 | II · inovação | **O registo aparece no passo, não no relatório** | captura real do protótipo | o preço |
| 6 | V · atratividade | **O custo é o número de métodos distintos** | herói R$ 3.591/mês, R$ 508,50/skid, R$ 0 de software · pacote R$ 2.700–4.600 | a relação com o pedido |
| 7 | **V e III** | **Pedimos três coisas** | a promessa cumprível, os três pedidos, a condição de saída, os seis pontos de medição, o repositório | **o preço, o contrato, o contacto e a resposta à pergunta final** |

**A assimetria que fecha o pitch está nas duas últimas lâminas.** A 6 mostra o **número**; a 7
mostra o **pedido**. Entre as duas não há nada: o que o número compra, como vira contrato, e o que
se faz se correr mal. A banca ouve «R$ 3.591 por mês» e depois «pedimos três coisas» — e a pergunta
que nasce é *«e o que é que eu compro, por quanto tempo, e com que garantias?»*. **É essa a
pergunta que o fecho tem de responder.** [inferência]

## 2. O encaixe: porquê a lâmina 7, e não uma oitava

| Teste | Resultado |
|---|---|
| **Um slide por critério** (backend §3.3) | 7 lâminas = 7 critérios (I, I, II, II, V, V+III, e a capa). Uma oitava lâmina **não tem critério** — e o critério III já está absorvido pela 7. |
| **Tempo** | 5 min de palco, guião orçado a 4:00 (backend §2.2). Uma oitava lâmina custa 30–40 s de leitura que **não existem**. |
| **A regra do gatilho** (backend §3.4) | A lâmina 7 fecha com «…a base para crescer» e **abre a pergunta «Aceitam o trabalho?»** — que **não tem resposta em nenhuma camada**. É esse o buraco. |
| **O custo da alternativa** | Reescrever a 7 (uma caixa e uma linha) custa minutos; uma oitava lâmina custa tempo de palco, coerência do selo e um slide novo para o desenho. |

**Conclusão: o encaixe é a lâmina 7 a fazer o trabalho de três coisas ao mesmo tempo** — a promessa,
o contrato e o convite — e a **resposta** à pergunta final é a fala, não o ecrã. É a regra do
gatilho aplicada ao fim: *a última frase de uma lâmina tem de ser a pergunta que a lâmina seguinte
responde*; não havendo lâmina seguinte, a pergunta responde-se **na voz, com a plateia a olhar para
a cara de quem pede**.

## 3. O ecrã: o texto pronto a colar (três alterações na lâmina 7)

São três cambios cirúrgicos no bloco existente (`docs/pitch/deck.html`, secção 7). Nenhum mexe
no desenho, nenhum acrescenta tempo de leitura e nenhum inventa número. [observado → inferência]

### 3.1 As duas caixas passam a três (o que compra, o contrato, a saída)

**Actual** (duas caixas, grelha 1fr 1fr):

```html
<div style="display:grid;grid-template-columns:1fr 1fr;gap:34px;margin-top:26px;align-items:start">
  <div class="caixa" style="margin-top:0">A métrica do custo é uma e é contável: métodos distintos antes / depois.<small>Se esse número descer, o resto da conta fecha.</small></div>
  <div class="caixa cond" style="margin-top:0">Condição de saída: se o montador não marcar sozinho, o piloto para.<small>Sem marcação no chão não existe tempo-padrão — e prazo inventado vale zero.</small></div>
</div>
```

**Proposto** (três caixas, grelha 1fr 1fr 1fr):

```html
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:26px;margin-top:24px;align-items:start">
  <div class="caixa" style="margin-top:0">O que compra: um piloto de 30 dias com o registo vivo.<small>R$ 2.700 a R$ 4.600 no pacote completo, ou R$ 700 a R$ 1.100 só a implantação — e a conversão por escrito antes de começar.</small></div>
  <div class="caixa" style="margin-top:0">A métrica é uma e é contável: métodos distintos antes / depois.<small>Se esse número descer, o resto da conta fecha. E o valor não é fazer mais: é a promessa que passa a ser auditável.</small></div>
  <div class="caixa cond" style="margin-top:0">Condição de saída: se o montador não marcar sozinho, o piloto para.<small>Sem marcação no chão não existe tempo-padrão — e prazo inventado vale zero.</small></div>
</div>
```

**Porquê esta troca e não outra.** A primeira caixa nova **trocou a métrica de dentro para fora**: o
que a banca precisa de ouvir é *o que é que eu compro*, e a métrica dos métodos distintos já está no
slide 6 (que a justifica). A segunda caixa fica com a métrica e ganha a frase do eixo do valor
decidido em 9.13. A terceira não muda — a condição de saída é o activo mais forte que o deck tem e
não se toca. [inferência]

### 3.2 O subtítulo: a promessa fica, o prazo da medição entra

**Actual:**

```html
<p class="capa-sub" style="font-size:26px;max-width:1000px;margin-top:22px">E prometemos prazos cumpridos, receita recuperada, fila vazia e garantia auditável.</p>
```

**Proposto:**

```html
<p class="capa-sub" style="font-size:26px;max-width:1000px;margin-top:22px">E prometemos prazos cumpridos, receita recuperada, fila vazia e garantia auditável — medidos antes e depois, em 30 dias.</p>
```

### 3.3 A nota final: sai a URL, entra o contacto (fecha o N5 e o 9.12)

**Actual** (a URL de 60 caracteres no palco, e nenhum nome):

```html
<p class="nota" style="margin-top:20px">A medir antes e depois: data prometida contra data real · entregas com nota fiscal · ordens abertas sem atualização · nota de serviço por entrega · HH por etapa · etapas acima do limite ergonómico<br>Ficha técnica, guião e números: https://github.com/matheusmendes720/tw-automacao-hackathon</p>
```

**Proposto:**

```html
<p class="nota" style="margin-top:20px">A medir antes e depois: data prometida contra data real · entregas com nota fiscal · ordens abertas sem atualização · nota de serviço por entrega · HH por etapa · etapas acima do limite ergonómico<br>Falar connosco: [NOME] · [E-MAIL] · [TELEFONE] — ficha técnica, guião e números: github.com/matheusmendes720/tw-automacao-hackathon</p>
```

**Porquê.** O backend já apurou o problema («a lâmina 7 dá o repositório, mas não há quem falar
com», 9.12, e o N5: convidar à leitura de um endereço de 60 caracteres durante o palco). **Um
pedido sem contacto não é um convite** — e a pessoa que a banca vai procurar depois da apresentação
não existe. Os campos entre parênteses retos são a decisão D5 (§7) e **têm de ser preenchidos
antes da pré-banca**. [inferência]

## 4. A fala: os 40 segundos do fecho

A lâmina 7 fica em ecrã enquanto a fala fecha. A estrutura é fixa: **o que é → o que medimos → o
convite**. É a resposta à pergunta que o gatilho abre.

### 4.1 O guião do fecho (o recomendado, ~40 s)

```text
Vocês não precisam de mais uma ferramenta. Precisam de saber, num dia, que a data que prometeram
é a data que o livro der.

Tragam-nos uma semana e um skid. Em trinta dias, a vossa fila passa a ter dono, prazo e prova:
data prometida contra data real, entregas com nota fiscal, ordens abertas sem atualização. O
preço é o de um piloto — com a conversão escrita antes de começar.

E se o montador não marcar sozinho na primeira semana, o piloto para. Não estamos a vender
software: estamos a escrever o registo que hoje só existe em papel.

Aceitam o trabalho?
```

**A anatomia da frase** — para não se perder no palco:

| Parte | O que faz | Porquê |
|---|---|---|
| «Não precisam de mais uma ferramenta» | tira o medo do ERP | o pedido já é pequeno |
| «a data que prometeram é a data que o livro der» | diz o valor numa frase | o eixo do valor é **promessa cumprível** (9.13) |
| «uma semana e um skid» | dá o tamanho do passo | o backend já pede 3–5 skids; aqui pede o primeiro |
| «dono, prazo e prova» | dá os três verbos | é a promessa da lâmina 7, em três palavras |
| «com a conversão escrita antes de começar» | tira o risco do piloto | VC-20: sem isso é trabalho grátis |
| «se o montador não marcar sozinho, o piloto para» | dá a condição de saída | é o que distingue um piloto de uma venda |
| «Aceitam o trabalho?» | faz a pergunta à banca | e **é respondida pelo silêncio**, que é o fecho |

### 4.2 Duas alternativas, se o tempo for mais curto

**25 s — o contraste de uma linha.**
> «Hoje a vossa promessa de prazo não é auditável. Com este registo, passa a ser uma linha numa folha
> — e uma linha que se pode defender. Tragam-nos um skid e uma semana.»

**20 s — o convite ao cliente final.**
> «Cada entrega que sai da vossa bancada sai com data, nota e garantia. É isso que o vosso cliente
> industrial compra — e é o que hoje ele não consegue provar que vocês lhe deram. Tragam-nos um
> skid.»

### 4.3 O que **não** se diz no fecho

| Não dizer | Porquê |
|---|---|
| «+50 % de capacidade» | a promessa de capacidade **sai** do argumentário: o volume medido torna-a frágil (backend §13.2) |
| «garantimos o prazo» | a lâmina 7 promete **auditar** o prazo, não garanti-lo; quem garante é a operação, com registo |
| «investimento de R$ 280.000 em robótica» | o portão da roboticização está **fechado** e é um limite de fábrica |
| «o payback é de 0,8 a 1,3 mês» | é o número do slide 6; no fecho repete-se a **decisão**, não o número |
| qualquer número do cliente | os números medidos são classificados; a forma é que vai para o palco |

## 5. A reserva: o que responde a «quanto custa?» e «quando é que ganho?»

A reserva é a §14 do backend (a ficha do palco) mais a folha da banca (S-9). É lá que a política,
os limiares e a curva entram — **não no ecrã**.

### 5.1 A escada de preço (para a pergunta «quanto custa?»)

| Pergunta | Resposta | Fonte |
|---|---|---|
| «Quanto custa o piloto?» | **R$ 2.700 a R$ 4.600** no pacote completo, ou **R$ 700 a R$ 1.100** só a implantação. Já está publicado e decidido. | `docs/solucao/business-case.md` §4 e §5 |
| «E depois?» | preço **por encomenda**, nunca por mês sem compromisso de volume: a carteira é fragmentada e uma mensalidade cobra por uma fila que pode não existir | `docs/solucao/politica-de-monetizacao.md` §2.2 |
| «Qual é o mínimo por baixo do qual isto não funciona?» | **R$ 91,19** por skid (método e registo) · **R$ 227,43** (painel de oficina) · **R$ 140,10** (medição de fluxo) — são os **preços de equilíbrio** do modelo, e estão calculados | `docs/solucao/viabilidade-sistema.md` (limiares de equilíbrio) |
| «Como é que isso vira contrato?» | piloto pago com **critério de conversão escrito antes** (VC-20); depois, preço do skid escrito e versionado (VC-21) | `docs/solucao/lean-canvas-pauta.md` (VC-19 a VC-21) |
| «E se eu não adoptar?» | a **condição de saída**: sem marcação no chão, o piloto para — e a empresa fica com o que o registo já mediu | lâmina 7 · `docs/solucao/business-case.md` §5 |

### 5.2 Os critérios de sucesso (para «como é que sei que resultou?»)

| # | Critério | Como se mede | Alvo |
|---|---|---|---|
| S1 | HH por etapa cronometrado | apontamento real, 3 skids | é medição, não alvo |
| S2 | o montador marca sozinho | K6, K7, K8 | ≥ 2 pessoas a marcar, sem papel |
| S3 | a promessa sai do painel | data prometida = data calculada | 100 % das encomendas do piloto com data estimada |
| S4 | faturamento completo | nota fiscal de toda a entrega | 100 % das entregas faturadas em 30 dias |
| S5 | a fila não envelhece | idade da encomenda aberta | nenhuma aberta há mais de 60 dias |
| S6 | custo de sustentação | horas de manutenção do método | dentro do orçamento (K5) |

**S2 a S6 são limiares por decidir** (§7). A regra que fica escrita: **o portão abre com três meses
consecutivos** de KPI acima do limiar, e **sem K1 e K2 medidos nenhum portão de investimento futuro
abre**. [observado]

### 5.3 A curva de implantação (para «quanto tempo demora?»)

| Mês | Fração | Gatilho para o mês seguinte | Dono | KPI |
|---|---|---|---|---|
| 1 | 35 % | o roteiro está escrito e cronometrado | mentor + montagem | K1 |
| 2 | 60 % | o registo é preenchido sem folha de papel | montagem | K6 |
| 3 | 80 % | a data prometida sai do painel, não da conversa | planejamento | K2, K3 |
| 4 | 90 % | o retrabalho tem causa registada | qualidade | K4 |
| 5 | 100 % | a sustentação está orçada e medida | dono | K5 |

E, dentro da casa, a ordem que ninguém escreve: **escritório → almoxarifado → bancada →
planejamento**. O escritório entra primeiro porque devolve caixa e fecha a cadeia comercial sem
depender da bancada. [inferência]

## 6. O que muda em cada camada

| Camada | O que muda | Custo |
|---|---|---|
| **3 · lâminas** (`docs/pitch/deck.html`) | 3.1 três caixas · 3.2 o subtítulo · 3.3 o contacto | 15 min |
| **2 · guião** (`docs/pitch/roteiro-pre-banca.md`) | o fecho de 40 s (§4.1) e a marcação do tempo | 20 min |
| **1 · guião de 4 min** (`docs/pitch/roteiro-4min.md`) | a última frase passa a ser a pergunta e a resposta | 10 min |
| **0 · backend** (`docs/pitch/backend-pitch.md`) | o S-12 (este encaixe) e o §14 com as linhas novas | 20 min |
| **reserva** (§14 + S-1, S-6, S-9) | as respostas de §5.1 a §5.3 | 1 h |
| **fora do palco** (`docs/solucao/politica-de-monetizacao.md`) | a política completa, os limiares e as decisões | já feito |

**A ordem pelo prazo:** §3.3 (o contacto) e §4.1 (os 40 s) primeiro — são o que faz o fecho ser um
convite; depois §3.1 e §3.2 (o ecrã); depois a reserva, que é o que responde se a banca apertar.

## 7. As decisões que faltam (todas do dono)

| # | Decisão | Onde | Porquê não se decide aqui |
|---|---|---|---|
| **D1** | preço da recorrência por encomenda (≥ R$ 91,19) | §5.1 | é preço de venda, não cálculo |
| **D2** | opção A (por encomenda) ou B (por mês com mínimo) | §5.1 | depende da relação e do volume comprometido |
| **D3** | limiares de S2 a S6 | §5.2 | limiar que decide o produto é do dono |
| **D4** | se e quando abre o E2 (expedição e qualidade) | §5.3 | depende do retrabalho ter causa registada |
| **D5** | o nome, o e-mail e o telefone que entram na lâmina 7 | §3.3 | **é o que falta para o fecho ser um convite** |
| **D6** | os 3–5 skids concretos e os 30 minutos | §4.1 | é pedido ao cliente e depende do que se repete |

**D5 é a mais urgente e a mais barata:** uma linha no slide. Sem ela, a pergunta «Aceitam o
trabalho?» fica sem destinatário.

## Sources

- `docs/pitch/deck.html` — as sete lâminas em palco, verificadas nesta data (§1, §3).
- `docs/pitch/backend-pitch.md` — a regra do gatilho (§3.4), o mapa dos critérios (§3.3), as
  decisões §9 (em especial 9.12 e 9.13), a ficha do palco (§14) e a lista de sugestões §16.
- `docs/solucao/politica-de-monetizacao.md` — a política, a escada de preço, a curva e os
  critérios de sucesso.
- `docs/solucao/business-case.md`, `docs/solucao/viabilidade-sistema.md`,
  `docs/solucao/observabilidade.md`, `docs/solucao/lean-canvas-pauta.md` — os números de
  origem (preço do piloto, preços de equilíbrio, KPI K1 a K8, VC-19 a VC-21).
- Lidos em 03/12/2026. Os números medidos da operação são classificados e **não são reproduzidos
  aqui**: entra a forma, nunca o valor.
