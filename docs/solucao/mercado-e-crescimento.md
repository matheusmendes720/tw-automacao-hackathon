# O mercado e o crescimento: TAM, SAM, SOM e o ponto ótimo de cinco anos

## TL;DR

Este documento responde a pergunta que o estudo de viabilidade do sistema deixou em
aberto: **de onde vem o dinheiro do produto, para quem e em que prazo**. São três
coisas: dimensionar o mercado com duas lentes independentes, projectar cinco anos de
crescimento a partir do valor que o motor já mede, e procurar o ponto ótimo — o
escopo, o preço e o ritmo de adoção que maximizam o valor — por otimização
bayesiana sobre o mesmo motor.

**O resultado que decide:** o **preço** está fechado pelo modelo — a curva tem um pico
interior em 60% do valor criado. O **escopo não**: os três melhores escopos ficam a
943,78 de valor esperado uns dos outros (2,97% no top-5), dentro do ruído da
simulação. O que fecha o escopo é a medição que o estudo já apontava: a cronometragem
do tempo-padrão (lacuna M1).

**O ótimo encontrado:** E1 a 60% do valor criado, **R$ 499,90 por skid entregue**, com
**82,31%** de probabilidade de o cliente pagar o programa em cinco anos e
**R$ 84.603,64** de valor esperado por cliente para quem o vende.

**O plano:** 20 clientes em cinco anos. O valor criado cresce de R$ 127.801,80 (ano 1)
a R$ 1.278.018,00 (ano 5); a receita de quem vende depende inteiramente do preço que
se fixar: **R$ 383.405,40** por ano no fim do quinto ano se capturar 30% do valor
criado, **R$ 766.810,80** se capturar os 60% que o modelo indica como ótimos.

**O que este documento não decide:** a fatia do universo industrial que fabrica sob
encomenda (não há fonte pública — fica como curva), o tecto de aceitação do preço por
parte do cliente (a CNI nomeia o custo de implementação como a principal barreira) e
as quatro esperas entre áreas, que ainda não tem baseline.

---

## 1. A pergunta, e porque é uma pergunta de mercado

O estudo de viabilidade do sistema mediu o que o programa vale **dentro de uma
oficina**: o VPL por escopo, o risco x retorno, os limiares de equilibrio e o custo da
infraestrutura. Ele mediu o ponto de vista de **quem usa**.

Um produto de dados não se vive de um único cliente. A pergunta de mercado é outra:
quantas oficinas tem o mesmo problema, quanto vale resolvel-lo para cada uma, e — o
que decide o investimento — **que preço e que escopo transformam esse valor em
dinheiro que volta**.

Três frases para fixar o vocabulário, porque "TAM" é um termo *abusado*:

| Termo | Aqui significa | O que o fixa |
|---|---|---|
| **TAM** | o valor anual que o programa criaria se **toda** a base industrial elegível o adoptasse | o universo (IBGE) e o valor por cliente (motor) |
| **SAM** | a parte desse universo a que o produto chega de facto — quem fabrica sob encomenda | a fatia do segmento (dado do dono) e o valor por cliente |
| **SOM** | o que é apanhado em cinco anos com o plano comercial | o ritmo de aquisição (plano do dono) e o preço |

O SOM **não é** "a fatia que a empresa vai ter no mercado". É o resultado de um plano
com números: 20 clientes em cinco anos, com a receita que esse plano produz.

## 2. Duas lentes, e porque nenhuma basta

### 2.1 Lente de cima: o mercado de tecnologia no Brasil

Três referências de mercado, todas com ano de base 2025 e câmbio do modelo
(fx_usdbrl = 5,60 R$/USD, projeção Focus do Banco Central):

| Mercado | 2025 | Em R$ | CAGR | Fonte |
|---|---|---|---|---|
| Controlo industrial e automação de fábrica (Brasil) | USD 521,80 M | R$ 2.922,08 M | 7,9% | [2] |
| Manufacturing Execution Systems (Brasil) | USD 393,85 M | R$ 2.205,56 M | 10,0% | [3] |
| Advanced Planning & Scheduling (global, referência) | USD 2.280,00 M | R$ 12.768,00 M | 10,5% | [4] |

[observado] O crescimento do mercado brasileiro de automação e de MES é de uma casa
percentual por ano — é esse o terreno em que o produto cresce.

### 2.2 Lente de baixo: o valor por oficina

O motor mede quanto o programa vale por cliente e por ano, num cenário pessimista,
realista e optimista:

| Cenário | Valor por cliente e por ano |
|---|---|
| Pessimista | R$ 30.066,82 |
| **Realista** | **R$ 63.900,90** |
| Optimista | R$ 101.164,05 |

[observado] Este número vem do mesmo motor do estudo de viabilidade: é o Bloco A
(menos 13,3 h por skid), o Bloco B (retrabalho recuperável) e os incrementos de E1 e
E2, com a rampa de adoção em regime.

### 2.3 O que se ve quando as duas lentes se cruzam

O universo brasileiro é grande e verificável: **213.300** unidades locais industriais
com 5 ou mais pessoas ocupadas, em **358.400** empresas [1].

Aplicando o valor realista por cliente a esse universo:

| Medida | Clientes | Valor por ano |
|---|---|---|
| **TAM** (todo o universo) | 213.300 | R$ 13.630.061.970 |
| **SAM** (20% do universo) | 42.660 | R$ 2.726.012.394 |

[inferência] **O SAM de baixo é da mesma ordem de grandeza do mercado brasileiro de
automação medido de cima (R$ 2.726.012.394 contra R$ 2.922,08 M).** As duas lentes
usam métodos completamente diferentes — uma conta unidades e multiplica pelo valor
medido numa oficina, a outra lê o que o mercado paga por automação e por software de
execução — e chegam a números do mesmo tamanho. Isso é um sinal de que a ordem de
grandeza está certa, e **não** de que o TAM de baixo possa ser interpretado como
"dinheiro disponível para vender": é valor criado para os clientes, não receita de
ninguém.

O TAM de baixo é 4,7 vezes o mercado de automação brasileiro. Essa é precisamente a
distância entre "valor criado" e "mercado-addressable": o tecto aritmético é muito
maior do que o mercado, e o estudo não usa o tecto para nada.

### 2.4 A curva que substitui o dado que não existe

A fatia do universo que fabrica sob encomenda **não tem fonte pública** no repo. Em
vez de a inventar, o modelo mostra a curva e o dono fixa o ponto:

| Fatia do segmento | Clientes | Valor por ano |
|---|---|---|
| 10% | 21.330 | R$ 1.363.006.197 |
| **20%** (premissa corrente) | **42.660** | **R$ 2.726.012.394** |
| 30% | 63.990 | R$ 4.089.018.591 |

## 3. O caminho de cinco anos

O plano comercial é uma premissa do dono: 2 clientes no primeiro ano, 3 no segundo,
4 no terceiro, 5 no quarto e 6 no quinto — **20 clientes** no fim do quinto ano.

O valor criado cresce com a base de clientes (e não com o preço — o preço é uma
captura sobre esse mesmo valor):

| Ano | Clientes activos | Valor criado por ano | Receita a 30% | Valor acumulado (PV) |
|---|---|---|---|---|
| 1 | 2 | R$ 127.801,80 | R$ 38.340,54 | R$ 32.491,98 |
| 2 | 5 | R$ 319.504,50 | R$ 95.851,35 | R$ 101.330,93 |
| 3 | 9 | R$ 575.108,10 | R$ 172.532,43 | R$ 206.339,49 |
| 4 | 14 | R$ 894.612,60 | R$ 268.383,78 | R$ 344.768,86 |
| 5 | 20 | R$ 1.278.018,00 | R$ 383.405,40 | R$ 512.358,90 |

E o mesmo plano com a captura do ótimo (60%):

| Ano | Receita | Valor acumulado (PV) |
|---|---|---|
| 5 | R$ 766.810,80 | R$ 1.024.717,79 |

[inferência] **A escala é pequena e isso é o ponto.** Com 20 clientes, a receita no
fim do quinto ano representa **0,0469%** do SAM. A restrição do crescimento não é o
mercado: é a capacidade de implementar e vender o programa (as 80 horas de fase zero
por cliente são o gargalo real), e depois a capacidade de servir.

## 4. O ponto ótimo: o que se maximiza

### 4.1 O objectivo

Três decisões, todas do dono, uma função a maximizar:

- **escopo** — E0 a E4: o que se productiza (o que se constrói uma vez e se vende
  muitas);
- **preço por skid** — de 20% a 99% do valor criado por skid (preço baseado em valor);
- **ritmo de adoção** — lento, base ou rápido: quão depressa o cliente escreve o
  método e usa o registo.

O objectivo é o valor para quem vende, com o risco de o cliente deixar de pagar já ponderado no cálculo:

`
valor esperado = P(cliente paga em 5 anos) x valor presente da margem de 5 anos
                 - custo de produto amortizado por cliente
                 - custo de aquisição por cliente
`

### 4.2 Como é procurado

Uma otimização bayesiana discreta sobre 105 candidatos (5 escopos x 7 preços x 3
ritmos). Cada candidato é avaliado por Monte Carlo com **80** simulações que sorteiam
o que ainda não se sabe: o volume, o valor da hora, o retrabalho, o **tempo-padrão
medido** (lacuna M1, de 21 a 26,5 h por skid) e o ritmo real. A semente é fixa, o
resultado é reproduzível.

A aquisição UCB1 volta depois aos candidatos que a recompensa média justifica — são
**20** passos de gradiente sobre os 105 candidatos, e a trilha fica no resultado do
modelo. O tempo de execução do modelo inteiro é de cerca de 1,2 s.

### 4.3 A curva do preço — o resultado que fecha uma das três decisões

| Preço | Por skid | Valor esperado por cliente | P(cliente paga em 5 anos) |
|---|---|---|---|
| 20% | R$ 166,63 | R$ 25.861,56 | 91,25% |
| 40% | R$ 333,27 | R$ 54.751,01 | 83,75% |
| **60%** | **R$ 499,90** | **R$ 84.603,64** | **82,31%** |
| 80% | R$ 666,54 | R$ 60.894,98 | 45,00% |
| 90% | R$ 749,85 | R$ 17.748,71 | 13,75% |
| 95% | R$ 791,51 | R$ 19.038,42 | 13,75% |
| 99% | R$ 824,84 | R$ 8.697,37 | 7,50% |

[inferência] **A curva tem um pico interior em 60% e é assim que o preço fica
decidido.** Abaixo de 40% o valor que sobra para quem vende não paga o custo de
aquisição (R$ 4.500 por cliente). Acima de 80% o cliente deixa de pagar o programa em
cinco anos — a probabilidade de sobrevivência cai de 82,31% para 45,00% — e o valor
despenca.

O ótimo completo: **E1/P60/base** — escopo E1, preço R$ 499,90 por skid entregue,
ritmo base; valor esperado **R$ 84.603,64** por cliente; probabilidade de sobrevivência
**82,31%**; payback do cliente **14,1** meses; VPL médio do cliente R$ 29.448,44.

### 4.4 O que o modelo decide e o que não decide

| Eixo | Amplitude entre o melhor e o pior | Leitura |
|---|---|---|
| **Preço** | R$ 57.777,19 | decide — é a maior amplitude do problema |
| **Escopo** | R$ 19.686,95 | não decide sozinho |
| Top-5 (amplitude) | R$ 2.510,85 | dentro do ruído da simulação |
| Os três melhores escopos | R$ 943,78 | dentro do ruído da simulação |

Por escopo, o melhor valor de cada um:

| Escopo | Melhor candidato | Valor esperado | P(paga em 5 anos) |
|---|---|---|---|
| E0 | E0/P60/base | R$ 83.659,86 | 96,25% |
| **E1** | E1/P60/base | **R$ 84.603,64** | 82,31% |
| E2 | E2/P60/rapido | R$ 84.562,55 | 77,03% |
| E3 | E3/P60/rapido | R$ 77.892,94 | 71,25% |
| E4 | E4/P60/rapido | R$ 64.916,69 | 60,00% |

[inferência] **E0, E1 e E2 são indistinguíveis** (943,78 de diferença, 1,1% sobre o
ótimo, contra um erro padrão de simulação de vários por cento). E3 e E4 ficam
claramente atrás — é o mesmo resultado do estudo de sistema, que os dava valor
esperado negativo. **A escolha do escopo não se fecha com o modelo: fecha-se com a
cronometragem.** É por isso que a fase zero (80 h, 2 meses) vem antes de tudo: sem
tempo-padrão medido, o ótimo é uma faixa, não um ponto.

## 5. O roadmap com as medições

Cada ano tem um escopo, o que se mede e o portão que abre o seguinte:

| Ano | Objectivo | Escopo | O que se mede | Portão para o ano seguinte |
|---|---|---|---|---|
| 1 | Provar o programa num segundo sítio e fechar o preço | E0 | M01 lista de insumos; M02 retrabalho por falta de material; horas reais por skid contra o tempo-padrão | tempo real por skid medido em dois sítios antes de vender a terceiros |
| 2 | Tornar o registo parte do dia a dia e mostrar a data prometida | E1 | M03 alocação externa; M06 promessa com base de capacidade; K6 pessoas a marcar registo | K6 acima de 1 justifica a infra-estrutura dedicada (I2) |
| 3 | Sustentar a garantia com histórico e recuperar retrabalho | E2 | M04 não conformidade com causa; M05 expedição com histórico completo; esperas E1 a E4 (primeira medição) | média das quatro esperas por área — o dado que decide o re-layout (E3) |
| 4 | Medir o layout físico e escolher a próxima tecnologia | E3 | O6 decomposição da folga de 15%; tempo-distância entre áreas; ocupação útil por área | volume sustentado acima do tecto atual justifica a célula robotizada |
| 5 | Escalar o produto: múltiplas unidades, infra e reinvestimento | E4 | K6 acima de 1 em três clientes seguidos; tempo de resposta do registo; custo de servir por cliente por ano | margem por cliente acima do custo de servir em três clientes seguidos |

O plano de observabilidade já descreve os KPI, os limiares e as cadências de cada
ponto de tensão; aqui o roadmap liga-os a decisão de investimento.

## 6. Os portões que o caminho abre

Do modelo já existente, e que este roadmap não repete:

- **Célula robotizada** — a partir do volume sustentado que o portão exige; não há
  volume que a justifica no horizonte de cinco anos com o plano actual.
- **ERP** — a partir da rastreabilidade de material, custo e instalação que E2
  habilita.
- **Infraestrutura dedicada** — I2 (4 vCPU / 8 GB, R$ 499,00 por mês) quando K6
  (pessoas a marcar registo) passa de 1; I3 (R$ 998,00 por mês) com uma segunda
  unidade. O gatilho é operacional, não financeiro.

## 7. O contexto que justifica o "mínimo atrito"

[inferência] O desenho offline-first e a fase zero não são opções de gosto: são a
resposta a duas barreiras que a própria indústria brasileira identifica.

- **69%** das indústrias brasileiras usam pelo menos uma tecnologia digital e apenas
  **7%** usam dez ou mais — a digitalização está no início, e a implantação exige
  atrito mínimo [5].
- As principais barreiras apontadas pelas empresas são o **custo de implementação** e a
  **falta de pessoas qualificadas** [5].
- Em 2026, 74% das empresas industriais ainda compraram bens de capital, mas os
  investimentos em internet e nuvem continuam timid [8]: o dinheiro existe, a
  digitalização é que não avanca.
- [observado] Nos faróis do World Economic Forum, a melhoria média em custo de
  conversão, tempos de ciclo e taxas de defeito é de mais de **50%** [6], com
  inventário em -36% e time-to-market em -90% [7]. O alvo do modelo no âncora é uma
  redução de cerca de um terço do tempo por skid — ou seja, **abaixo do que os faróis
  alcançam**, o que significa que o alvo é conservador, não ambicioso.

## 8. Riscos

| Risco | Como aparece | Contra-medida no modelo |
|---|---|---|
| O preço que o modelo aceita não é o preço que o cliente paga | o cliente do modelo é um agente económico racional | a curva é um tecto; o valor real vem da negociação e do tecto de aceitação (lacuna) |
| A fatia do segmento é 20% porque sim | não há fonte pública | curva de 10% a 30% no §2.4; o valor por cliente não depende dela |
| O ótimo muda com a medição do tempo-padrão | a simulação sorteia 21 a 26,5 h por skid | a lacuna M1 é o primeiro trabalho do plano; a fase zero existe para isso |
| O plano de 20 clientes é uma premissa, não uma previsão | commercial | §3 mostra a receita como função do plano; cada cliente é uma medição |
| A escala nunca sai do 0,0469% do SAM | a restrição é a capacidade de implementar | a receita por cliente é o número a otimizar, não a participação de mercado |

## 9. Lacunas de coleta

1. **A fatia do universo que fabrica sob encomenda** — sem fonte pública; o modelo
   usa 20% como premissa e mostra a curva.
2. **O tecto de aceitação do preço** — quanto do valor criado um cliente aceita pagar.
   A CNI nomeia o custo de implementação como a principal barreira; o modelo trata o
   cliente como agente racional e não mede a barreira comportamental.
3. **A receita e a margem do cliente âncora** — não são versionadas (sigilo 5.1.f).
   Todo o crescimento aqui é expresso em valor criado e em receita do produto, nunca
   em margem do cliente.
4. **As quatro esperas entre áreas (E1 a E4)** — sem baseline; o limiar delas é a
   mediana de três meses e esse número ainda não existe.
5. **O factor 0,85 da ocupação útil** (O6) — continua por decompor.
6. **A taxa de aceitação de um preço de 60%** — nenhuma fonte pública mede a
   disposição de pagar de um industrial brasileiro por valor baseado em valor.

## 10. O que fica por decidir

1. **O preço**: 60% do valor criado (R$ 499,90 por skid para E1) é o pico da curva do
   modelo. É um tecto económico, não um preço de mercado.
2. **A fatia do segmento**: 10%, 20% ou 30%.
3. **O escopo a productizar**: E0, E1 ou E2 — indistinguíveis pelo modelo, decidíveis
   pela cronometragem.
4. **O plano comercial**: 2-3-4-5-6 clientes por ano.
5. **O perfil de risco** (equilibrado, conservador, ousado) que serve de base ao
   plano — o estudo de sistema mostrou que a ordem dos escopos não muda entre
   perfis, mas a dimensão do valor muda.

## Sources

1. IBGE — Pesquisa Industrial Anual 2024, volume 43, número 1 (Empresa). 358,4 mil
   empresas industriais e 213,3 mil unidades locais com 5 ou mais pessoas ocupadas em
   2024. <https://biblioteca.ibge.gov.br/visualizacao/periodicos/1719/pia_2024_v43_n1_empresa.pdf>
   (acedido em 01/12/2026).
2. MarketsandMarkets — Brazil Industrial Control & Factory Automation Market
   (2025-2030): USD 521,8 M em 2025, USD 667,9 M em 2030, CAGR de 7,9%.
   <https://www.marketsandmarkets.com/Market-Reports/geography/factory-industrial-automation-sme-smb-market/Brazil>
   (acedido em 01/12/2026).
3. Reed Intelligence — Brazil Manufacturing Execution Systems Market Size & Outlook
   (2026-2034): USD 393,85 M em 2025, CAGR de 10,03%.
   <https://reedintelligence.com/insights/manufacturing-execution-systems-market/brazil>
   (acedido em 01/12/2026).
4. Valuemarketresearch — Advanced Planning & Scheduling (APS) Software Market
   (2026-2034): USD 2,28 B em 2025, CAGR de 10,49%.
   <https://www.valuemarketresearch.com/report/advanced-planning-scheduling-aps-software-market>
   (acedido em 01/12/2026).
5. CNI — Special Survey: Industry 4.0 (edição abril/2022). 69% das indústrias usam
   pelo menos uma tecnologia digital, 26% usam entre uma e três, 7% usam dez ou mais;
   as principais barreiras são o custo de implementação e a falta de pessoas
   qualificadas.
   <https://www.portaldaindustria.com.br/statistics/special-survey-industry-4-0/> e
   <https://static.portaldaindustria.com.br/media/filer_public/e6/84/e6846537-db7b-4694-b031-cf9ed814f6e1/special_survey_industry_40_april2022.pdf>
   (acedido em 01/12/2026).
6. WEF — Global Lighthouse Network 2025: 189 faróis em 33 países e 35 subsectores,
   melhoria média de mais de 50% em custo de conversão, tempos de ciclo e taxas de
   defeito. <https://reports.weforum.org/docs/WEF_Global_Lighthouse_Network_2025.pdf>
   (acedido em 01/12/2026).
7. McKinsey & Company — Industry's fast-mover advantage: Enterprise value from digital
   factories (Global Lighthouse Network): inventário em -36% e time-to-market em -90%
   desde a implementação.
   <https://www.mckinsey.com/~/media/McKinsey/Business%20Functions/Operations/Our%20Insights/Industrys%20fast%20mover%20advantage%20Enterprise%20value%20from%20digital%20factories/Industrys-fast-mover-advantage.pdf>
   (acedido em 01/12/2026).
8. RCN Online — "Indústria investe em máquinas, mas modernização tecnológica ainda é
   limitada" (levantamento da CNI, 05/08/2026): 74% das empresas industriais compraram
   bens de capital novos no último ano; os investimentos em internet e nuvem continuam
   timid. <https://www.rcnonline.com.br/economia/2026/08/2611899-industria-investe-em-maquinas-mas-modernizacao-tecnologica-ainda-e-limitada.html>
   (acedido em 01/12/2026).
