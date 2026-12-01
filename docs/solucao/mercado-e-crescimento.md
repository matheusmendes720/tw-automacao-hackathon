# O mercado e o crescimento: TAM, SAM, SOM e o ponto optimo de cinco anos

## TL;DR

Este documento responde a pergunta que o estudo de viabilidade do sistema deixou em
aberto: **de onde vem o dinheiro do produto, para quem e em que prazo**. Sao tres
coisas: dimensionar o mercado com duas lentes independentes, projectar cinco anos de
crescimento a partir do valor que o motor ja mede, e procurar o ponto optimo — o
escopo, o preco e o ritmo de adopcao que maximizam o valor — por optimizacao
bayesiana sobre o mesmo motor.

**O resultado que decide:** o **preco** esta fechado pelo modelo — a curva tem um pico
interior em 60% do valor criado. O **escopo nao**: os tres melhores escopos ficam a
943,78 de valor esperado uns dos outros (2,97% no top-5), dentro do ruido da
simulacao. O que fecha o escopo e' a medicao que o estudo ja apontava: a cronometragem
do tempo-padrao (lacuna M1).

**O optimo encontrado:** E1 a 60% do valor criado, **R$ 499,90 por skid entregue**, com
**82,31%** de probabilidade de o cliente pagar o programa em cinco anos e
**R$ 84.603,64** de valor esperado por cliente para quem o vende.

**O plano:** 20 clientes em cinco anos. O valor criado cresce de R$ 127.801,80 (ano 1)
a R$ 1.278.018,00 (ano 5); a receita de quem vende depende inteiramente do preco que
se fixar: **R$ 383.405,40** por ano no fim do quinto ano se capturar 30% do valor
criado, **R$ 766.810,80** se capturar os 60% que o modelo indica como optimos.

**O que este documento nao decide:** a fatia do universo industrial que fabrica sob
encomenda (nao ha fonte publica — fica como curva), o tecto de aceitacao do preco por
parte do cliente (a CNI nomeia o custo de implementacao como a principal barreira) e
as quatro esperas entre areas, que ainda nao tem baseline.

---

## 1. A pergunta, e porque e' uma pergunta de mercado

O estudo de viabilidade do sistema mediu o que o programa vale **dentro de uma
oficina**: o VPL por escopo, o risco x retorno, os limiares de equilibrio e o custo da
infraestrutura. Ele mediu o ponto de vista de **quem usa**.

Um produto de dados nao se vive de um unico cliente. A pergunta de mercado e' outra:
quantas oficinas tem o mesmo problema, quanto vale resolvel-lo para cada uma, e — o
que decide o investimento — **que preco e que escopo transformam esse valor em
dinheiro que volta**.

Tres frases para fixar o vocabulario, porque "TAM" e' um termo abused:

| Termo | Aqui significa | O que o fixa |
|---|---|---|
| **TAM** | o valor anual que o programa criaria se **toda** a base industrial elegivel o adoptasse | o universo (IBGE) e o valor por cliente (motor) |
| **SAM** | a parte desse universo a que o produto chega de facto — quem fabrica sob encomenda | a fatia do segmento (dado do dono) e o valor por cliente |
| **SOM** | o que e' apanhado em cinco anos com o plano comercial | o ritmo de aquisicao (plano do dono) e o preco |

O SOM **nao e'** "a fatia que a empresa vai ter no mercado". E' o resultado de um plano
com numeros: 20 clientes em cinco anos, com a receita que esse plano produz.

## 2. Duas lentes, e porque nenhuma basta

### 2.1 Lente de cima: o mercado de tecnologia no Brasil

Tres referencias de mercado, todas com ano de base 2025 e cambio do modelo
(fx_usdbrl = 5,60 R$/USD, projecao Focus do Banco Central):

| Mercado | 2025 | Em R$ | CAGR | Fonte |
|---|---|---|---|---|
| Controlo industrial e automacao de fabrica (Brasil) | USD 521,80 M | R$ 2.922,08 M | 7,9% | [2] |
| Manufacturing Execution Systems (Brasil) | USD 393,85 M | R$ 2.205,56 M | 10,0% | [3] |
| Advanced Planning & Scheduling (global, referencia) | USD 2.280,00 M | R$ 12.768,00 M | 10,5% | [4] |

[observado] O crescimento do mercado brasileiro de automacao e de MES e' de uma casa
percentual por ano — e' esse o terreno em que o produto cresce se forrance.

### 2.2 Lente de baixo: o valor por oficina

O motor mede quanto o programa vale por cliente e por ano, num cenario pessimista,
realista e optimista:

| Cenario | Valor por cliente e por ano |
|---|---|
| Pessimista | R$ 30.066,82 |
| **Realista** | **R$ 63.900,90** |
| Optimista | R$ 101.164,05 |

[observado] Este numero vem do mesmo motor do estudo de viabilidade: e' o Bloco A
(menos 13,3 h por skid), o Bloco B (retrabalho recuperavel) e os incrementos de E1 e
E2, com a rampa de adopcao em regime.

### 2.3 O que se ve quando as duas lentes se cruzam

O universo brasileiro e' grande e verificavel: **213.300** unidades locais industriais
com 5 ou mais pessoas ocupadas, em **358.400** empresas [1].

Aplicando o valor realista por cliente a esse universo:

| Medida | Clientes | Valor por ano |
|---|---|---|
| **TAM** (todo o universo) | 213.300 | R$ 13.630.061.970 |
| **SAM** (20% do universo) | 42.660 | R$ 2.726.012.394 |

[inferencia] **O SAM de baixo e' da mesma ordem de grandeza do mercado brasileiro de
automacao medido de cima (R$ 2.726.012.394 contra R$ 2.922,08 M).** As duas lentes
usam metodos completamente diferentes — uma conta unidades e multiplica pelo valor
medido numa oficina, a outra le o que o mercado paga por automacao e por software de
execucao — e chegam a numeros do mesmo tamanho. Isso e' um sinal de que a ordem de
grandeza esta certa, e **nao** de que o TAM de baixo possa ser interpretado como
"dinheiro disponivel para vender": e' valor criado para os clientes, nao receita de
ninguem.

O TAM de baixo e' 4,7 vezes o mercado de automacao brasileiro. Essa e' precisamente a
distancia entre "valor criado" e "mercado-addressable": o tecto aritmetico e' muito
maior do que o mercado, e o estudo nao usa o tecto para nada.

### 2.4 A curva que substitui o dado que nao existe

A fatia do universo que fabrica sob encomenda **nao tem fonte publica** no repo. Em
vez de a inventar, o modelo mostra a curva e o dono fixa o ponto:

| Fatia do segmento | Clientes | Valor por ano |
|---|---|---|
| 10% | 21.330 | R$ 1.363.006.197 |
| **20%** (premissa corrente) | **42.660** | **R$ 2.726.012.394** |
| 30% | 63.990 | R$ 4.089.018.591 |

## 3. O caminho de cinco anos

O plano comercial e' uma premissa do dono: 2 clientes no primeiro ano, 3 no segundo,
4 no terceiro, 5 no quarto e 6 no quinto — **20 clientes** no fim do quinto ano.

O valor criado cresce com a base de clientes (e nao com o preco — o preco e' uma
captura sobre esse mesmo valor):

| Ano | Clientes activos | Valor criado por ano | Receita a 30% | Valor acumulado (PV) |
|---|---|---|---|---|
| 1 | 2 | R$ 127.801,80 | R$ 38.340,54 | R$ 32.491,98 |
| 2 | 5 | R$ 319.504,50 | R$ 95.851,35 | R$ 101.330,93 |
| 3 | 9 | R$ 575.108,10 | R$ 172.532,43 | R$ 206.339,49 |
| 4 | 14 | R$ 894.612,60 | R$ 268.383,78 | R$ 344.768,86 |
| 5 | 20 | R$ 1.278.018,00 | R$ 383.405,40 | R$ 512.358,90 |

E o mesmo plano com a captura do optimo (60%):

| Ano | Receita | Valor acumulado (PV) |
|---|---|---|
| 5 | R$ 766.810,80 | R$ 1.024.717,79 |

[inferencia] **A escala e' pequena e isso e' o ponto.** Com 20 clientes, a receita no
fim do quinto ano representa **0,0469%** do SAM. A restricao do crescimento nao e' o
mercado: e' a capacidade de implementar e vender o programa (as 80 horas de fase zero
por cliente sao o gargalo real), e depois a capacidade de servir.

## 4. O ponto optimo: o que se maximiza

### 4.1 O objectivo

Tres decisoes, todas do dono, uma funcao a maximizar:

- **escopo** — E0 a E4: o que se productiza (o que se constroi uma vez e se vende
  muitas);
- **preco por skid** — de 20% a 99% do valor criado por skid (preco baseado em valor);
- **ritmo de adopcao** — lento, base ou rapido: quao depressa o cliente escreve o
  metodo e usa o registo.

O objectivo e' o valor para quem vende, com aviacao pelo risco do cliente deixar de
pagar:

`
valor esperado = P(cliente paga em 5 anos) x valor presente da margem de 5 anos
                 - custo de produto amortizado por cliente
                 - custo de aquisicao por cliente
`

### 4.2 Como e' procurado

Uma optimizacao bayesiana discreta sobre 105 candidatos (5 escopos x 7 precos x 3
ritmos). Cada candidato e' avaliado por Monte Carlo com **80** simulacoes que sorteiam
o que ainda nao se sabe: o volume, o valor da hora, o retrabalho, o **tempo-padrao
medido** (lacuna M1, de 21 a 26,5 h por skid) e o ritmo real. A semente e' fixa, o
resultado e' reproduzivel.

A aquisicao UCB1 volta depois aos candidatos que a recompensa media justifica — sao
**20** passos de gradiente sobre os 105 candidatos, e a trilha fica no resultado do
modelo. O tempo de execucao do modelo inteiro e' de cerca de 1,2 s.

### 4.3 A curva do preco — o resultado que fecha uma das tres decisoes

| Preco | Por skid | Valor esperado por cliente | P(cliente paga em 5 anos) |
|---|---|---|---|
| 20% | R$ 166,63 | R$ 25.861,56 | 91,25% |
| 40% | R$ 333,27 | R$ 54.751,01 | 83,75% |
| **60%** | **R$ 499,90** | **R$ 84.603,64** | **82,31%** |
| 80% | R$ 666,54 | R$ 60.894,98 | 45,00% |
| 90% | R$ 749,85 | R$ 17.748,71 | 13,75% |
| 95% | R$ 791,51 | R$ 19.038,42 | 13,75% |
| 99% | R$ 824,84 | R$ 8.697,37 | 7,50% |

[inferencia] **A curva tem um pico interior em 60% e e' assim que o preco fica
decidido.** Abaixo de 40% o valor que sobra para quem vende nao paga o custo de
aquisicao (R$ 4.500 por cliente). Acima de 80% o cliente deixa de pagar o programa em
cinco anos — a probabilidade de sobrevivencia cai de 82,31% para 45,00% — e o valor
despenca.

O optimo completo: **E1/P60/base** — escopo E1, preco R$ 499,90 por skid entregue,
ritmo base; valor esperado **R$ 84.603,64** por cliente; probabilidade de sobrevivencia
**82,31%**; payback do cliente **14,1** meses; VPL medio do cliente R$ 29.448,44.

### 4.4 O que o modelo decide e o que nao decide

| Eixo | Amplitude entre o melhor e o pior | Leitura |
|---|---|---|
| **Preco** | R$ 57.777,19 | decide — e' a maior amplitude do problema |
| **Escopo** | R$ 19.686,95 | nao decide sozinho |
| Top-5 (amplitude) | R$ 2.510,85 | dentro do ruido da simulacao |
| Os tres melhores escopos | R$ 943,78 | dentro do ruido da simulacao |

Por escopo, o melhor valor de cada um:

| Escopo | Melhor candidato | Valor esperado | P(paga em 5 anos) |
|---|---|---|---|
| E0 | E0/P60/base | R$ 83.659,86 | 96,25% |
| **E1** | E1/P60/base | **R$ 84.603,64** | 82,31% |
| E2 | E2/P60/rapido | R$ 84.562,55 | 77,03% |
| E3 | E3/P60/rapido | R$ 77.892,94 | 71,25% |
| E4 | E4/P60/rapido | R$ 64.916,69 | 60,00% |

[inferencia] **E0, E1 e E2 sao indistinguiveis** (943,78 de diferenca, 1,1% sobre o
optimo, contra um erro padrao de simulacao de varios por cento). E3 e E4 ficam
claramente atras — e' o mesmo resultado do estudo de sistema, que os dava valor
esperado negativo. **A escolha do escopo nao se fecha com o modelo: fecha-se com a
cronometragem.** E' por isso que a fase zero (80 h, 2 meses) vem antes de tudo: sem
tempo-padrao medido, o optimo e' uma faixa, nao um ponto.

## 5. O roadmap com as medicoes

Cada ano tem um escopo, o que se mede e o portao que abre o seguinte:

| Ano | Objectivo | Escopo | O que se mede | Portao para o ano seguinte |
|---|---|---|---|---|
| 1 | Provar o programa num segundo sitio e fechar o preco | E0 | M01 lista de insumos; M02 retrabalho por falta de material; horas reais por skid contra o tempo-padrao | tempo real por skid medido em dois sites antes de vender a terceiros |
| 2 | Tornar o registo parte do dia a dia e mostrar a data prometida | E1 | M03 alocacao externa; M06 promessa com base de capacidade; K6 pessoas a marcar registo | K6 acima de 1 justifica a infra-estrutura dedicada (I2) |
| 3 | Sustentar a garantia com historico e recuperar retrabalho | E2 | M04 nao conformidade com causa; M05 expedicao com historico completo; esperas E1 a E4 (primeira medicao) | media das quatro esperas por area — o dado que decide o re-layout (E3) |
| 4 | Medir o layout fisico e escolher a proxima tecnologia | E3 | O6 decomposicao da folga de 15%; tempo-distancia entre areas; ocupacao util por area | volume sustentado acima do tecto atual justifica a celula robotizada |
| 5 | Escalar o produto: multiplas unidades, infra e reinvestimento | E4 | K6 acima de 1 em tres clientes seguidos; tempo de resposta do registo; custo de servir por cliente por ano | margem por cliente acima do custo de servir em tres clientes seguidos |

O plano de observabilidade ja descreve os KPI, os limiares e as cadencias de cada
ponto de tensao; aqui o roadmap liga-os a decisao de investimento.

## 6. Os portoes que o caminho abre

Do modelo ja existente, e que este roadmap nao repete:

- **Celula robotizada** — a partir do volume sustentado que o portao exige; nao ha
  volume que a justifica no horizonte de cinco anos com o plano actual.
- **ERP** — a partir da rastreabilidade de material, custo e instalacao que E2
  habilita.
- **Infraestrutura dedicada** — I2 (4 vCPU / 8 GB, R$ 499,00 por mes) quando K6
  (pessoas a marcar registo) passa de 1; I3 (R$ 998,00 por mes) com uma segunda
  unidade. O gatilho e' operacional, nao financeiro.

## 7. O contexto que justifica o "minimo atrito"

[inferencia] O desenho offline-first e a fase zero nao sao opcoes de tastes: sao a
resposta a duas barreiras que a propria industria brasileira identifica.

- **69%** das industries brasileiras usam pelo menos uma tecnologia digital e apenas
  **7%** usam dez ou mais — a digitalizacao esta no inicio, e a implantacao exige
  atrito minimo [5].
- As principais barreiras apontadas pelas empresas sao o **custo de implementacao** e a
  **falta de pessoas qualificadas** [5].
- Em 2026, 74% das empresas industriais ainda compraram bens de capital, mas os
  investimentos em internet e nuvem continuam timid [8]: o dinheiro existe, a
  digitalizacao e' que nao avanca.
- [observado] Nos farois do World Economic Forum, a melhoria media em custo de
  conversao, tempos de ciclo e taxas de defeito e' de mais de **50%** [6], com
  inventario em -36% e time-to-market em -90% [7]. O alvo do modelo no ancora e' uma
  reducao de cerca de um terco do tempo por skid — ou seja, **abaixo do que os farois
  alcancam**, o que significa que o alvo e' conservador, nao ambicioso.

## 8. Riscos

| Risco | Como aparece | Contra-medida no modelo |
|---|---|---|
| O preco que o modelo aceita nao e' o preco que o cliente paga | o cliente do modelo e' um agente economico racional | a curva e' um tecto; o valor real vem da negotiation e do tecto de aceitacao (lacuna) |
| A fatia do segmento e' 20% porque sim | nao ha fonte publica | curva de 10% a 30% no §2.4; o valor por cliente nao depende dela |
| O optimo muda com a medicao do tempo-padrao | a simulacao sorteia 21 a 26,5 h por skid | a lacuna M1 e' o primeiro trabalho do plano; a fase zero existe para isso |
| O plano de 20 clientes e' uma premissa, nao uma previsao | commercial | §3 mostra a receita como funcao do plano; cada cliente e' uma medicao |
| A escala nunca sai do 0,0469% do SAM | a restricao e' a capacidade de implementar | a receita por cliente e' o numero a optimize, nao a participacao de mercado |

## 9. Lacunas de coleta

1. **A fatia do universo que fabrica sob encomenda** — sem fonte publica; o modelo
   usa 20% como premissa e mostra a curva.
2. **O tecto de aceitacao do preco** — quanto do valor criado um cliente aceita pagar.
   A CNI nomeia o custo de implementacao como a principal barreira; o modelo trata o
   cliente como agente racional e nao mede a barreira comportamental.
3. **A receita e a margem do cliente ancora** — nao sao versionadas (sigilo 5.1.f).
   Todo o crescimento aqui e' expresso em valor criado e em receita do produto, nunca
   em margem do cliente.
4. **As quatro esperas entre areas (E1 a E4)** — sem baseline; o limiar delas e' a
   mediana de tres meses e esse numero ainda nao existe.
5. **O factor 0,85 da ocupacao util** (O6) — continua por decompor.
6. **A taxa de aceitacao de um preco de 60%** — nenhuma fonte publica mede a
   disposicao de pagar de um industrial brasileiro por valor baseado em valor.

## 10. O que fica por decidir

1. **O preco**: 60% do valor criado (R$ 499,90 por skid para E1) e' o pico da curva do
   modelo. E' um tecto economico, nao um preco de mercado.
2. **A fatia do segmento**: 10%, 20% ou 30%.
3. **O escopo a productizar**: E0, E1 ou E2 — indistinguiveis pelo modelo, decidiveis
   pela cronometragem.
4. **O plano comercial**: 2-3-4-5-6 clientes por ano.
5. **O perfil de risco** (equilibrado, conservador, ousado) que serve de base ao
   plano — o estudo de sistema mostrou que a ordem dos escopos nao muda entre
   perfis, mas a dimensao do valor muda.

## Sources

1. IBGE — Pesquisa Industrial Anual 2024, volume 43, numero 1 (Empresa). 358,4 mil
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
5. CNI — Special Survey: Industry 4.0 (edicao abril/2022). 69% das industries usam
   pelo menos uma tecnologia digital, 26% usam entre uma e tres, 7% usam dez ou mais;
   as principais barreiras sao o custo de implementacao e a falta de pessoas
   qualificadas.
   <https://www.portaldaindustria.com.br/statistics/special-survey-industry-4-0/> e
   <https://static.portaldaindustria.com.br/media/filer_public/e6/84/e6846537-db7b-4694-b031-cf9ed814f6e1/special_survey_industry_40_april2022.pdf>
   (acedido em 01/12/2026).
6. WEF — Global Lighthouse Network 2025: 189 farois em 33 paises e 35 subsectores,
   melhoria media de mais de 50% em custo de conversao, tempos de ciclo e taxas de
   defeito. <https://reports.weforum.org/docs/WEF_Global_Lighthouse_Network_2025.pdf>
   (acedido em 01/12/2026).
7. McKinsey & Company — Industry's fast-mover advantage: Enterprise value from digital
   factories (Global Lighthouse Network): inventario em -36% e time-to-market em -90%
   desde a implementacao.
   <https://www.mckinsey.com/~/media/McKinsey/Business%20Functions/Operations/Our%20Insights/Industrys%20fast%20mover%20advantage%20Enterprise%20value%20from%20digital%20factories/Industrys-fast-mover-advantage.pdf>
   (acedido em 01/12/2026).
8. RCN Online — "Industria investe em maquinas, mas modernizacao tecnologica ainda e'
   limitada" (levantamento da CNI, 05/08/2026): 74% das empresas industriais compraram
   bens de capital novos no ultimo ano; os investimentos em internet e nuvem continuam
   timid. <https://www.rcnonline.com.br/economia/2026/08/2611899-industria-investe-em-maquinas-mas-modernizacao-tecnologica-ainda-e-limitada.html>
   (acedido em 01/12/2026).
