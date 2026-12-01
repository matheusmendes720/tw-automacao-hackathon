# Estudo de viabilidade do sistema de apoio à decisão — do método à operação

## TL;DR

**A pergunta é qual stack vale a pena, a partir de zero medição. A resposta é: duas,
não cinco.** O sistema de apoio à decisão — gestão de apoio à decisão, planejamento
de recursos, expedição, controlo de qualidade das implantações e optimização do
espaço físico de manufatura — não é um pacote que se compra. É uma sequência de
escopos, e cada um se paga sozinho ou não se paga.

Sobre 60 meses, no cenário realista, com a taxa de desconto de 18% ao ano do modelo:

| Escopo | VPL acumulado | Payback | Valor esperado (perfil equilibrado) |
|---|---|---|---|
| **E0** — método escrito e registo na bancada | R$ 144.152,05 | 4,1 meses | **R$ 149.661,75** |
| **E1** — painel de oficina: fila, capacidade, promessa de data | R$ 162.588,50 | 5,3 meses | **R$ 14.093,69** |
| **E2** — expedição e qualidade: aceite escrito, NCR, histórico | R$ 167.106,89 | 6,3 meses | **R$ 1.329,94** |
| **E3** — fluxo físico: esperas entre áreas, percurso, ocupação | R$ 162.357,37 | 7,1 meses | **−R$ 4.599,91** |
| **E4** — infraestrutura dedicada: servidor, multi-utilizador, backup | R$ 154.694,19 | 7,1 meses | **−R$ 7.566,31** |

Três achados que mudam a decisão:

1. **Só E0 e E1 têm valor esperado claramente positivo.** E2 é marginal (R$ 1.329,94)
   e depende de uma premissa que ninguém mediu: que 60% do retrabalho fica
   recuperável com aceite escrito. **E3 e E4 têm valor esperado negativo** — não
   porque sejam maus, mas porque o benefício deles é *capacidade*, e capacidade sem
   preço não paga a própria manutenção. A capacidade liberada por E3 (mais 1 skid
   por mês) é a **opção**, não o caixa; e o preço que a torna opção com valor é a
   lacuna M2.
2. **A fase zero muda o número, e é honesto mostrá-lo.** O estudo anterior promete
   payback de 2,0 meses; com a fase zero — 2 meses e 80 horas a instrumentar antes
   de medir — o payback de E0 é de **4,1 meses**. A empresa hoje **não mede nada**:
   os 34,5 h por skid são um modelo, não uma medição. Pagar o primeiro skid antes
   de cronometrar é comprar a resposta errada.
3. **A infraestrutura dedicada não é uma decisão financeira: é um gatilho
   operacional.** Um servidor gerido de 1 vCPU e 2 GB custa **R$ 139,00 por mês** —
   R$ 1.668 por ano, e esse plano **já inclui** backup completo diário, CloudFirewall
   e monitorização [1]. Para uma oficina que marca registo numa máquina, isso é
   dinheiro por hábito, não por necessidade. O gatilho é **K6 (pessoas a marcar
   registo) > 1 com acesso simultâneo** — e esse número o dono é que o tem.

**A recomendação executiva:** fazer **E0** (fase zero + método escrito + registo) e
depois **E1** (painel de oficina). Parar aí e medir. **E2** entra quando o retrabalho
tiver causa registada. **E3** e **E4** só entram com um número que hoje não existe:
o **preço de equilíbrio por skid** — R$ 91,19 para E0, R$ 227,43 para E1, R$ 140,10
para E3. Esse é o limiar que o dono fixa, e é a lacuna M2.

## 1. A pergunta, o perímetro e o que este estudo não é

**A pergunta.** O estudo de viabilidade a 60 meses respondeu "o que se paga agora".
Este responde a três perguntas novas, e todas com o mesmo ponto de partida — **a
empresa hoje não tem medição**:

1. **Que stack compensa**, quando o que se compra é um sistema de apoio à decisão
   (planeamento de recursos, expedição, controlo de qualidade das implantações,
   optimização do layout físico de manufatura) e não um método?
2. **Que infra-estrutura dedicada esse sistema exige**, conforme o escopo de
   implantação inicial?
3. **Qual é o risco** de investir num sistema que ninguém adopta, e como esse risco
   se compara com o retorno, cenário a cenário?

**O perímetro.** A perspetiva é a da **operação de montagem** (duas pessoas, 285,6
horas por mês, tecto de 12 skids por mês com o método escrito). O horizonte é de 60
meses e a taxa de desconto é a mesma do estudo anterior: 18% ao ano, aplicada ao
fluxo mensal como 1,3888% a.m. [2].

**O que este estudo não é:**

- **Não é uma arquitectura.** Não desenha serviços, não escolhe stack, não escreve
  um produto. O `AGENTS.md` proíbe desenho de arquitectura fora do que está
  decidido; o que está decidido é o módulo de PCP. Este documento é aritmética e
  um plano de medição.
- **Não é um plano de investimento em robotização.** A robotização continua fora de
  alcance, e por um motivo físico: exigiria 23 a 68 skids por mês contra um tecto
  de 12 [2].
- **Não substitui a cronometragem.** Este estudo assume a mesma base de premissas
  do estudo anterior — incluindo a sua maior fragilidade, M1. O que muda aqui é a
  *sequência* e o *risco*, não a medição.

## 2. O modelo do sistema

**Método.** O motor é o mesmo de `docs/solucao/modelo/calcular.mjs` — uma fonte, um
modelo, um portão. Ao motor anterior acrescentaram-se cinco peças, todas
determinísticas:

| Peça | O que faz |
|---|---|
| `escopos` | define os cinco escopos de implantação, o que cada um compra, os modos de falha que ataca, as horas de construção, o custo recorrente e o mês em que entra em uso |
| `fluxoEscopo` | o fluxo de caixa acumulado do programa **até** um escopo, com a fase zero a pagar a sua conta |
| `riscoRetorno` | o valor esperado do **incremento** de cada escopo, descontando a probabilidade de o escopo não entrar em uso |
| `quebraEven` | o preço mínimo por skid que faz cada escopo compensar — a resposta à lacuna M2 |
| `infraSimulacao` | o custo da infraestrutura dedicada conforme o número de oficinas que precisam de registo partilhado |

**Três decisões de construção que o modelo toma e que mudam a leitura:**

1. **O mês de entrada em uso é uma consequência, não uma escolha.** A equipa
   constrói a 84 h por mês [3]; E1 são 120 h, E2 100 h, E3 80 h, E4 40 h. Daí
   resultam 2, 2, 1 e 1 meses de construção, e os escopos entram em uso nos meses
   5, 7, 8 e 9. Um programa de sistema que leva 9 meses a chegar ao último escopo
   não é um programa — é uma sequência com datas.
2. **Os benefícios não se sobrepõem.** E0 traz o Bloco A e o Bloco B do estudo
   anterior [2]; E1 traz **só** o fecho do gap de 4,0 h por janela [4]; E2 traz
   **só** o incremento da fatia recuperável de retrabalho (de 40% para 60%); E3 e E4
   **não trazem benefício em caixa** — compram medição e capacidade.
3. **O risco de não-adopção é explícito e por escopo.** Nenhum sistema de apoio à
   decisão se adopta sozinho: E1 tem 15% de probabilidade de o painel não entrar em
   uso diário, E2 20%, E3 25%, E4 30% [3]. O cenário multiplica esse risco
   (pessimista ×2, realista ×1, optimista ×⅓) — **um sistema comprado numa
   operação travada vale menos do que o mesmo sistema comprado numa operação que
   o usa**.

**Reprodutibilidade.** Nenhum número deste documento foi escrito à mão: o portão do
CI verifica-os contra `docs/solucao/modelo/resultados.json`, e o motor corre sem
rede, sem dependências e com semente fixa.

## 3. A fase zero — começar de zero medição

A empresa hoje não mede nada. O tempo-padrão de 34,5 h por skid é um **modelo de
9 etapas**, não uma medição [2]; o gap de 4,0 h por janela vem de uma carga de 72 h
contra 68 h de capacidade — e as 72 h são **valores de referência, não medições**
[4].

Por isso, antes de qualquer escopo, há uma **fase zero**: 80 horas-equipa em 2 meses
para cronometrar o roteiro, marcar o registo na bancada e passar de "opinião" a
"medição". Custa **R$ 3.600** (R$ 1.800 por mês, ao valor-hora de R$ 45 do modelo)
[3] e é pré-requisito de tudo o que se segue.

**A reconciliação que este estudo faz com o estudo anterior [2]:**

| Variante | VPL (60 m, realista) | Payback | O que muda |
|---|---|---|---|
| Estudo anterior, sem fase zero | R$ 168.315,17 | 2,0 meses | o número quando se admite que o registo já existe |
| **E0, com fase zero** | **R$ 144.152,05** | **4,1 meses** | o número honesto: 2 meses a instrumentar antes de medir |

**A diferença é o custo da ignorância:** R$ 24.163,12 e 2,1 meses de atraso. O
payback continua a caber no primeiro trimestre **depois** de instrumentado — e é
exatamente por isso que a fase zero vem primeiro. Um skid produzido antes da
cronometragem é um skid cujo custo ninguém sabe.

## 4. os cinco escopos de implantação

| Escopo | O que compra | Ataca | Build | Custo recorrente | Capacidade | Entra em uso |
|---|---|---|---|---|---|---|
| **E0** | tempo-padrão cronometrado, poka-yoke de kit, checklist de expedição, registo de execução | M01, M02, M09, M11 | fase zero: 80 h | 4 h/mês | +4 skids/mês | mês 3 |
| **E1** | a hora de entrada de cada ordem, o medidor de capacidade, as alocações externas, a data prometida com base | M03, M06 | 120 h (2 m) | 2 h/mês | +1 skid/mês | mês 5 |
| **E2** | o critério de aceite por etapa, a não conformidade registada, o histórico que sustenta a garantia | M04, M05 | 100 h (2 m) | 1,5 h/mês | — | mês 7 |
| **E3** | a medição das quatro esperas entre áreas, do percurso e do espaço ocupado | E1–E4 (esperas), M02 | 80 h (1 m) | 1 h/mês | +1 skid/mês | mês 8 |
| **E4** | o acesso fora da máquina da oficina, com backup e telemetria | M12 (registo disperso), E4 (multi-unidade) | 40 h (1 m) | 1 h/mês + R$ 139/mês | — | mês 9 |

Os modos de falha (M01–M06) e as esperas (E1–E4) são os que estão mapeados no
diagrama público da engenharia reversa [4]; o detalhe de cada um — o que se
observa, o KPI, o limiar, a cadência e o dono — está no plano de observabilidade
(`docs/solucao/observabilidade.md`).

**O que o modelo não diz, e a leitura honesta:** E3 e E4 estão no fim da sequência
porque são os únicos que **não produzem dinheiro no horizonte do estudo**. E3 mede
as esperas entre áreas para decidir um re-layout — o valor disso é a capacidade
liberada, que só se converte em caixa se houver preço. E4 compra acesso
multi-utilizador e backup fora da máquina — o valor disso é a mesma coisa.

## 5. Os três cenários

O mesmo modelo, três mundos. A diferença entre eles não é o otimismo: é o volume
(4, 6 e 8 skids por mês), o valor-hora (R$ 30,40, R$ 45,00 e R$ 53,93) e o
investimento inicial (R$ 2.700, R$ 3.650 e R$ 4.600) [3].

| Escopo | Pessimista (VPL · payback) | Realista (VPL · payback) | Optimista (VPL · payback) |
|---|---|---|---|
| **E0** | R$ 57.249,81 · 6,1 meses | **R$ 144.152,05 · 4,1 meses** | R$ 253.093,07 · 3,3 meses |
| **E1** | R$ 69.704,66 · 7,5 meses | **R$ 162.588,50 · 5,3 meses** | R$ 275.188,13 · 4,4 meses |
| **E2** | R$ 70.995,18 · 8,8 meses | **R$ 167.106,89 · 6,3 meses** | R$ 277.477,53 · 4,4 meses |
| **E3** | R$ 67.786,62 · 9,9 meses | **R$ 162.357,37 · 7,1 meses** | R$ 271.785,50 · 4,4 meses |
| **E4** | R$ 61.121,16 · 10,7 meses | **R$ 154.694,19 · 7,1 meses** | R$ 263.512,06 · 4,4 meses |

**Leitura 1 — a forma da curva é a mesma nos três mundos.** O VPL sobe de E0 a E2 e
desce de E3 a E4, em todos os cenários. **Não é ruído: é a estrutura do programa.**
E0 e E1 produzem benefício em caixa; E3 e E4 consomem caixa para produzir opção.

**Leitura 2 — o cenário pessimista é o único em que E4 é o pior de todos.** Com 4
skids por mês e R$ 30,40 por hora, E4 fica abaixo de E0 em R$ 3.871,35: a
infraestrutura dedicada é, no pior caso, o primeiro orçamento a cortar — e o corte
não custa quase nada, porque o PAUTA é offline.

**Leitura 3 — o acumulado em 60 meses conta uma história diferente do VPL.**
Com E2, o acumulado realista é de R$ 262.574,40; com E4, de R$ 245.221,40. A
diferença é o dinheiro que sai e não volta em 60 meses. Para quem decide com
orçamento, esta é a linha que interessa; para quem decide com valor, é o VPL.

## 6. Risco × retorno

O VPL de um escopo cumulativo não diz se o **incremento** vale a pena. O valor
esperado de cada incremento é:

**VE(escopo) = VPL incremental − risco de não-adopção × (VPL incremental + custo
descontado do incremento)**

Ou seja: se o escopo não entrar em uso, o custo fica gasto e o benefício não vem.
O risco de não-adopção é a premissa do escopo multiplicada pelo multiplicador do
cenário (pessimista ×2, realista ×1, optimista ×⅓).

**Três perfis de risco, com pesos explícitos** — e a escolha do perfil é do dono,
não do modelo:

| Perfil | Pesos (pess. · real. · otim.) | E0 | E1 | E2 | E3 | E4 |
|---|---|---|---|---|---|---|
| **Equilibrado** | 25% · 50% · 25% | **R$ 149.661,75** | **R$ 14.093,69** | **R$ 1.329,94** | **−R$ 4.599,91** | **−R$ 7.566,31** |
| **Conservador** | 50% · 40% · 10% | **R$ 111.595,03** | **R$ 11.332,74** | **R$ 611,61** | **−R$ 4.073,29** | **−R$ 7.225,34** |
| **Ousado** | 10% · 40% · 50% | **R$ 189.932,34** | **R$ 16.724,11** | **R$ 1.649,20** | **−R$ 5.066,68** | **−R$ 7.868,54** |

**A leitura que decide o programa:** a escolha do perfil **não muda a ordem**. E0
vem primeiro em qualquer perfil; E1 em segundo; E2 em terceiro; E3 e E4 fecham
negativamente. O que muda é a dimensão: E0 vale entre R$ 111.595,03 e
R$ 189.932,34 conforme o perfil — **uma diferença de 70% que não é do sistema, é
do mundo**. O que o sistema faz é reduzir a exposição: **sem E0 e E1, nenhum
perfil produz valor**; com eles, todos produzem.

**O contrapeso que este estudo impõe.** O risco de não-adopção do E1 (15%) e do E2
(20%) [3] não é um número abstracto: é **a pergunta "quem marca o registo, e
quando?"**. E1 só funciona se a marcação do registo for parte do trabalho do
montador e não uma tarefa extra. O plano de observabilidade trata isso como
condição de entrada, não como risco residual.

## 7. O limiar de equilíbrio — a resposta à lacuna M2

A lacuna M2 é o preço por skid. Enquanto ela estiver aberta, a capacidade liberada
não se converte em nada. O modelo não inventa o preço: **calcula o preço mínimo que
faz cada escopo compensar**, e esse número é um limiar para o dono fixar.

| Escopo | Custo descontado (60 m) | Capacidade liberada (descontada) | **Preço de equilíbrio por skid** |
|---|---|---|---|
| **E0** | R$ 14.069,04 | 154,28 skids | **R$ 91,19** |
| **E1** | R$ 8.339,95 | 36,67 skids | **R$ 227,43** |
| **E2** | R$ 6.435,56 | — | sem preço de equilíbrio (não liberta capacidade) |
| **E3** | R$ 4.749,52 | 33,90 skids | **R$ 140,10** |
| **E4** | R$ 7.663,19 | — | sem preço de equilíbrio (não liberta capacidade) |

**Como se lê isto.** Se o preço de venda por skid for **superior a R$ 91,19**, E0
paga-se em capacidade, mesmo que ninguém contrate a mão de obra poupada. Se for
**superior a R$ 140,10**, E3 também se paga — e E3 é o escopo que decide o
re-layout físico. Se o preço ficar abaixo de R$ 91,19, então **o valor do programa
está no custo evitado** (retrabalho, compra urgente, retrabalho de garantia), que é
onde o estudo anterior o mediu — e não na capacidade.

**O que este estudo não faz:** não fixa o preço. A lacuna M2 é do dono, e o número
que este documento entrega é a condição que o preço tem de satisfazer.

## 8. A simulação de infra-estrutura dedicada

Três tamanhos de infraestrutura, conforme o escopo de implantação que a exige. Os
preços são de plano gerido no Brasil, com backup completo diário, retenção de 7
dias, CloudFirewall e monitorização **incluídos** [1].

| | Configuração | Preço mensal | Por ano | Em 60 meses | Descontado a 60 m | Equivalente em equipa |
|---|---|---|---|---|---|---|
| **I1** | 1 oficina (o caso de hoje): 1 vCPU, 2 GB, 40 GB | R$ 139,00 | R$ 1.668 | R$ 8.340 | R$ 5.633,60 | 37,07 h/ano |
| **I2** | 2 oficinas com registo partilhado: 4 vCPU, 8 GB, 120 GB | R$ 499,00 | R$ 5.988 | R$ 29.940 | R$ 20.224,21 | 133,07 h/ano |
| **I3** | 3 ou mais unidades: 2 × 4 vCPU, 8 GB | R$ 998,00 | R$ 11.976 | R$ 59.880 | R$ 40.448,42 | 266,13 h/ano |

**A leitura em três frases.**

1. **I1 é o preço de um ergonómico.** R$ 1.668 por ano é 0,8% do VPL realista de E0
   [2] — e é o que a operação pagaria para *não* ter o registo multi-utilizador.
2. **I3 é um ano inteiro de sustentação.** Os 266,13 h-equipa por ano de I3 são mais
   do que a fase zero inteira (80 h) e mais do que o build de E1 (120 h). Uma
   decisão de infraestrutura é, na prática, uma decisão de **mão de obra**.
3. **O que decide não é o preço — é o gatilho.** A tabela de gatilhos:

| Configuração | Gatilho | Estado hoje |
|---|---|---|
| **I1** | não se justifica: o PAUTA é offline-first | **Não se justifica** |
| **I2** | K6 (pessoas a marcar registo) > 1 **e** acesso simultâneo | **Fechado** — K6 não é medido |
| **I3** | segunda unidade com registo próprio a integrar | **Fechado** — não há segunda unidade |

**A conclusão de infraestrutura:** o desenho **offline-first** do PAUTA é o que torna
a infraestrutura dedicada desnecessária, e isso é uma decisão de arquitectura já
feita — não uma que este estudo tenha de tomar. O E4 só se justifica no dia em
que **duas pessoas precisarem marcar registo ao mesmo tempo**. Esse dia é um
número que ainda não existe (K6), e é a razão pela qual E4 é o último escopo e
não o primeiro.

## 9. O que comprar agora

| Decisão | Recomendação | Porquê |
|---|---|---|
| **Fase zero + E0** | **Agora** | R$ 3.600, valor esperado de R$ 149.661,75, payback de 4,1 meses; e sem ele nenhum número acima é fiável |
| **E1** | **Logo a seguir** (mês 3–5) | valor esperado de R$ 14.093,69; fecha o gap de 4,0 h por janela e dá a base da promessa de data |
| **E2** | **Condicional**: quando o retrabalho tiver causa registada | valor esperado de R$ 1.329,94; depende da fatia recuperável ir de 40% para 60% — que só a medição do retrabalho confirma |
| **E3** | **Condicional**: se o preço por skid passar de R$ 140,10 | valor esperado negativo em caixa; compra capacidade, e capacidade sem preço não paga |
| **E4** | **Não agora** | gatilho operacional (K6 > 1) não satisfeito; e I1 já custa o preço de um ergonómico |

**O que este estudo responde à pergunta do orçamento, em uma frase:** o orçamento
que existe não vai para um sistema, vai para **um método com registo** — e o
sistema que o resto da operação vai precisar vem em cima dele, escopo a escopo,
cada um com o seu portão.

**A sequência que este estudo deixa escrita, para quem decide depois:** E0 → E1 →
(meter E2 quando o retrabalho tiver causa) → (E3 se o preço passar de R$ 140,10) →
(E4 se K6 passar de 1).

## 10. Limites do modelo

- **O tempo-padrão continua a ser um modelo.** Este estudo herda a fragilidade M1
  do estudo anterior [2]: os 34,5 h por skid são um modelo de 9 etapas. Se a
  cronometragem mostrar 8 h por skid em vez de 11,3, o VPL do caso base desce para
  R$ 128.736,67 e o payback sobe para 2,4 meses [2].
- **A capacidade é um tecto rígido e a folga de 15% não está decomposta.** O factor
  0,85 da ocupação útil é um número único, não auditável; e há uma divergência
  aberta entre as 68 h por janela que o diagrama registou e as 48 h que o mock usa
  [4]. Nenhum escopo acima está modelado sobre folga não medida.
- **O valor-hora é uma banda de mercado.** R$ 45/h está dentro da banda SINAPI-BA
  2026 (R$ 30,40 a R$ 53,93) [2] — não é o salário real da operação. Um valor-hora
  real mais baixo move o VPL na mesma direcção que o volume (é o segundo maior item
  do tornado do estudo anterior [2]).
- **O risco de não-adopção é uma premissa, não uma medição.** 15%, 20%, 25% e 30%
  [3] são valores de referência. **O plano de observabilidade é que os substitui:**
  depois de três meses de registo, o risco de adopção é um número observado.
- **E3 e E4 têm valor esperado negativo e isso não é um erro de cálculo.** É o
  resultado correcto de um programa que compra capacidade num mercado em que a
  capacidade não tem preço. Quando a lacuna M2 se fechar, este estudo volta a ser
  corrido e o veredicto pode mudar — **é o limiar que o dono fixa, não o modelo.**
- **Não são modelados** impostos, capital de workings, cambial, nem o custo de
  oportunidade das horas de equipa que constroem o sistema (a equipa constrói E1 a
  E4 em 340 h, que o modelo trata como custo, mas o tempo das pessoas tem custo de
  gestão).

## 11. Lacunas de coleta

| Lacuna | O que falta | Efeito neste estudo | Quem fecha |
|---|---|---|---|
| **M1** | cronometragem real do roteiro de 9 etapas | move o Bloco A proporcionalmente; a maior lacuna | a oficina, na fase zero |
| **M2** | o preço por skid | é a lacuna M2 → §7 dá os limiares, o dono fixa o preço | a área comercial |
| **M7** | o número de pessoas a marcar registo (K6) | é o gatilho de E4 e de I2 | o Painel de Oficina (E1) |
| **M8** | a folga de 15% decomposta em esperas nomeadas | é o que separa E3 de "medir para não fazer nada" | a campanha de fluxo físico (E3) |
| **M9** | as horas reais de construção e manutenção de cada escopo | os 84 h/mês e as horas de build são premissas | quem constrói |
| **M10** | o preço de venda real do skid nos três cenários | o valor-hora e o volume são estimativas | a área comercial |

## 12. Reproduzir

```bash
node docs/solucao/modelo/calcular.mjs            # recalcula e escreve resultados.json
node docs/solucao/modelo/calcular.mjs --check    # falha se resultados.json divergir
node --test docs/solucao/modelo/testes/modelo.test.mjs
node docs/solucao/modelo/verificar-estudo.mjs    # os números deste estudo contra o modelo
```

Cada número deste documento vem de `docs/solucao/modelo/resultados.json`, e o CI
verifica essa ligação: se o modelo mudar e o estudo não mudar com ele, o portão
falha.

## Sources

- [1] Digilink — servidores em nuvem geridos no Brasil: Cloud 2 (1 vCPU, 2 GB, 40 GB
  NVMe) a R$ 139,00/mês e Cloud 8 (4 vCPU, 8 GB, 120 GB NVMe) a R$ 499,00/mês, com
  backup completo diário (7 dias de retenção), CloudFirewall e monitorização
  incluídos no plano — <https://digilink.com.br/en/produtos/servidores-em-nuvem/>
  (acedido em 01/12/2026).
- [2] Base interna do estudo de viabilidade a 60 meses: `docs/solucao/viabilidade-economica.md`
  (Bloco A, Bloco B, taxa de desconto, premissas de volume, valor-hora, retrabalho,
  tecto de capacidade, tornado, Monte Carlo e portões de investimento).
- [3] Premissas do modelo, com selo e fonte por linha:
  `docs/solucao/modelo/premissas.csv`.
- [4] Diagrama público da engenharia reversa (quatro vistas: cadeia de valor, roteiro
  por áreas, árvore de causas, curva de capacidade): `docs/knowledge-base/diagramas.html`.
- [5] O dinheiro em cada elo da cadeia de valor:
  `docs/solucao/blueprint-cadeia.md`.
- [6] Método de mapeamento do fluxo de valor (estado actual, estado futuro, protótipo
  em papel): `docs/guia-vsm.md`.
- [7] Custo de mão de obra da construção civil na Bahia, 2026 (R$ 30,40 a R$ 53,93
  por hora-homem, banda SINAPI/Caixa) — citado no estudo [2] e herdado aqui como
  base do valor-hora.
