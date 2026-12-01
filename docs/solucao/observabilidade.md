# Plano de observabilidade, controlo e crescimento — a PAUTA como sistema que aprende

## TL;DR

**A operação não tem um problema de dados: tem um problema de silêncio.** O
diagrama da engenharia reversa mostra onze nós de valor e cinco arestas de
informação, e **cada ida e volta custa um dia que ninguém escreve** [1]. Não é
falta de dados: é falta de registo no ponto onde o dado nasce.

Este plano converte essa leitura em **dez pontos de tensão observáveis**, **seis
pontos de optimização** e **um ciclo de melhoria contínua com cinco passos**. É o
plano que responde a uma pergunta operacional: *como é que a operação sabe que
está a piorar antes de o cliente dizer?*

O que este plano decide, e o que deixa aberto:

- **Decide:** o que se observa (dez pontos), com que KPI, com que limiar, com que
  cadência, por quem e com que gatilho dispara a acção. A tabela do §3 é a lista
  de compras de instrumentação — e cada linha tem um escopo que a implementa.
- **Decide:** o ciclo **medir → aprender → padronizar → reviser → crescer**
  (CI-01 a CI-05), com cadências e com responsáveis. É a ferramenta de melhoria
  contínua que o diagrama pede nos pontos de optimização O1 a O6.
- **Deixa aberto:** o valor de cada KPI é um limiar *proposto*, não medido. O
  primeiro ciclo de três meses é que os confirma — e quem os pode corrigir é o
  dono, não este documento.

**A regra que sustenta tudo:** *o que não é registado não existe para a decisão*.
Os seis KPIs K1 a K6 do estudo de viabilidade [2] são o mínimo; este plano
acrescenta os que fecham os dez pontos de tensão, e liga cada um a um escopo do
estudo de viabilidade do sistema [3] — de modo que **cada investimento de
medição tem um escopo que o justifica, e cada escopo tem uma medição que o
justifica**.

## 1. De onde vêm os pontos de tensão

A origem é o diagrama público da engenharia reversa [1], que tem quatro vistas.
Delas vem a estrutura de causa e efeito:

- **Vista 3 (árvore de causas):** o efeito de topo é **prazo não confiável**, e a
  causa-raiz é **o método de montagem não está escrito**. Os quatro ramos são: sem
  tempo-padrão (M06), método reinventado (M09, M11), sem conferência de kit
  (M02) e gestão em folha de cálculo (M12) — a folha não escala para mais de 5
  ordens simultâneas [1].
- **Vista 1 (cadeia de valor):** onze nós de valor e cinco arestas de
  informação. Os seis pontos de ruído estão nomeados: **M01** lista de insumos
  desatualizada, **M02** conferência de kit feita tarde, **M03** equipa alocada a
  serviço externo, **M04** retrabalho depois do teste, **M05** a promessa
  termina na doca e **M06** data prometida sem base de capacidade [1].
- **Vista 2 (roteiro por áreas):** oito etapas em seis áreas — Almoxarifado 3 h,
  Fabricação mecânica 8 h, Montagem mecânica 7 h, Montagem elétrica 2 h,
  Acabamento 1 h, Testes 3 h, 24 h no R1 e 23 h no R2 [1]. E **quatro esperas
  entre áreas** — KIT→BASE, MAN→BOMPAS, HID→ELET, ACAB→TESTES — que o diagrama
  marca como *"espera: por medir"*. **São as quatro ignoradas do sistema.**
- **Vista 4 (capacidade):** 13,6 h por dia, 68,0 h por janela, carga de 72 h,
  **gap de 4,0 h** [1]. E duas ressalvas que este plano herda: o factor 0,85 da
  ocupação útil **não está decomposto**, e há uma divergência aberta entre as 68 h
  do diagrama e as 48 h do mock. **Nenhuma medição de espera é feita hoje.**

**A leitura que fecha o diagnóstico:** os quatro ramos da árvore de causas têm um
denominador comum — **o registo acontece depois do facto, ou não acontece**. A
causa-raiz ("o método não está escrito") é, exactamente, a causa-raiz de um
sistema de observabilidade ausente.

## 2. A rede de informação e o dia que ninguém escreve

A Vista 1 do diagrama [1] mostra cinco arestas de informação na cadeia:
**Almoxarifado → Planejamento → Montagem → Gestor → Cliente**. E anota, para
cada uma, o mesmo custo: **uma ida e volta custa um dia, e ninguém escreve**.

Isto é a definição exacta de um problema de observabilidade:

| O que acontece na aresta | O que custa | O que está a falhar |
|---|---|---|
| O almoxarifado diz que o item mudou | 1 dia | ninguém escreve a mudança, ou escreve-a num papel que se perde |
| O planejamento confirma a ordem | 1 dia | a data prometida não tem base de capacidade |
| A montagem devolve o resultado | 1 dia | o retrabalho volta sem causa registada |
| O gestor comunica a data ao cliente | 1 dia | a promessa é feita com a informação que existe, não com a que devia |
| O cliente confirma a aceitação | 1 dia | a garantia fica em papel, sem histórico |

**Cinco arestas × um dia = a mesma pessoa a reconstruir, cinco vezes por ordem, a
informação que já existe noutro lugar.** O custo não é o dia em si: é que a
resposta da operação é sempre a mesma — *reconstruir*.

**O que este plano propõe:** que a PAUTA seja o lugar onde a informação é escrita
**na origem** — na bancada, no almoxarifado, na doca — e não reconstruída depois.
É a razão de ser do registo offline-first: **quem escreve é quem está a fazer o
trabalho, e escreve-se uma vez.**

## 3. Os dez pontos de tensão observáveis

Dez pontos: os seis modos de falha nomeados (M01 a M06) e as quatro esperas
medidas nas passagens entre áreas (E1 a E4). Cada linha diz **o que se observa**,
**com que KPI se julga**, **qual é o limiar**, **com que frequência se olha**,
**quem é o dono** e **o que dispara a acção**.

| id | Ponto de tensão | O que se observa | KPI | Limiar | Cadência | Dono | Gatilho | Escopo |
|---|---|---|---|---|---|---|---|---|
| **M01** | Lista de insumos desatualizada | conferência do kit registada antes de a ordem entrar na fila | % de ordens com kit completo na entrada da montagem | ≥ 95% | semanal | Almoxarifado | duas semanas seguidas abaixo do limiar revê a lista de insumos | E0 |
| **M02** | Conferência de kit feita tarde | conferência do kit antes de começar, com hora de entrada e de arranque | % de ordens sem retrabalho por falta de material | ≥ 90% | semanal | Montagem | qualquer retrabalho por falta abre revisão do kit antes do fim do mês | E0 |
| **M03** | Equipa alocada a serviço externo | alocação externa registada na capacidade da janela | desvio entre data estimada e data prometida (dias) | ≤ 1 dia | semanal | Gestão | desvio acima do limiar em duas janelas abre revisão de alocação | E1 |
| **M04** | Retrabalho depois do teste | não conformidade registada com causa, etapa e horas | % de retrabalho com causa registada | ≥ 90% | mensal | Qualidade | causa não registada em mais de um caso no mês revê o critério de aceite | E2 |
| **M05** | A promessa termina na doca | expedição com checklist e instalação com registo de arranque | % de skids expedidos com histórico completo | ≥ 95% | mensal | Expedição | qualquer skid expedido sem histórico abre devolução da informação ao ciclo | E2 |
| **M06** | Data prometida sem base de capacidade | data prometida calculada a partir da capacidade e do tempo-padrão medido | % de promessas com data derivada da capacidade | 100% | semanal | Gestão | qualquer promessa sem base entra na revisão mensal de capacidade | E1 |
| **E1** | Espera entre KIT e BASE | hora de libertação do kit e hora de arranque da fabricação | espera média entre KIT e BASE (h) | a medir | mensal | Produção | espera acima da mediana de 3 meses abre estudo de fluxo da área | E3 |
| **E2** | Espera entre MAN e BOMPAS | hora de libertação do manifold e hora de arranque da instalação de bombas | espera média entre MAN e BOMPAS (h) | a medir | mensal | Produção | espera acima da mediana de 3 meses abre estudo de fluxo da área | E3 |
| **E3** | Espera entre HID e ELET | hora de libertação do conjunto hidráulico e hora de arranque do painel | espera média entre HID e ELET (h) | a medir | mensal | Produção | espera acima da mediana de 3 meses abre estudo de fluxo da área | E3 |
| **E4** | Espera entre ACAB e TESTES | hora de entrega do skid acabado e hora de arranque do ensaio | espera média entre ACAB e TESTES (h) | a medir | mensal | Produção | espera acima da mediana de 3 meses abre estudo de fluxo da área | E3 |

**Três leituras sobre esta tabela.**

1. **Os limiares de M01, M02, M04, M05 e M06 são decididos agora, à partida, e
   validados depois.** São propostos, não medidos — mas um limiar escrito é
   revisto; um limiar implícito nunca é.
2. **As quatro esperas (E1–E4) não têm limiar, e isso é correcto.** Não se põe um
   limiar a um número que nunca foi medido. A primeira leitura é a **mediana de
   três meses**, e essa mediana passa a ser o limiar. **É assim que se descompõe o
   factor 0,85 da ocupação útil**, que a Vista 4 do diagrama mostra como número
   único e não auditável [1].
3. **Cada linha tem um escopo que a implementa.** Não há aqui uma lista de
   desejos: há dez linhas, cada uma comprada por um escopo do estudo de
   viabilidade do sistema [3]. **E0 compra M01 e M02; E1 compra M03 e M06; E2
   compra M04 e M05; E3 compra as quatro esperas.**

## 4. Os seis pontos de optimização

O diagrama mapeia seis pontos de optimização [1]. Cada um tem um KPI próprio — e,
agora, um escopo que o implementa e um gatilho que o dispara.

| id | Ponto de optimização | Ataca | Esforço | KPI | Escopo |
|---|---|---|---|---|---|
| **O1** | Roteiro por modelo com revisão (R0→R1) | M01, M02, M09 | Médio | nº de divergências por revisão; curva de aprendizado por montador | E0 |
| **O2** | Poka-yoke de kit: a ordem só entra na fila com kit completo | M02 | Baixo | % de ordens sem retrabalho por falta | E0 |
| **O3** | Calendário de capacidade com alocações externas | M03 | Baixo | desvio entre data estimada e prometida | E1 |
| **O4** | Registo de revisões de prazo com causa | M05, M08 | Médio | % de revisões com causa registada | E2 |
| **O5** | Custo atrelado ao equipamento (tempos-padrão medidos) | M06, M09 | Baixo | desvio entre tempo real e padrão | E1 |
| **O6** | Decomposição da folga de 15% em esperas nomeadas | M01, M02, M09 | Médio | folga declarada por área, com nome e causa | E3 |

**A ligação que fecha o ciclo:** O2 é o poka-yoke de kit — e o poka-yoke é a
**regra** que faz o KPI de M01 ter significado. O6 é a decomposição da folga — e
a decomposição é a **medição** que dá a E3 o seu valor. O1 é a revisão do
roteiro — e a revisão é o que impede que o tempo-padrão medido envelheça. **Cada
ponto de optimização é a resposta a um ponto de tensão, e a medição é o que
distingue uma melhoria de uma opinião.**

## 5. O ciclo de melhoria contínua — medir, aprender, padronizar, reviser, crescer

O objectivo de um sistema de observabilidade não é acumular métricas: é **mudar
o trabalho**. O ciclo tem cinco passos, e cada passo tem uma cadência, um
produto e um dono.

| id | Passo | O que é | Cadência | Produto | Dono |
|---|---|---|---|---|---|
| **CI-01** | **Medir** | registar os dez pontos do §3 no ponto onde o facto acontece | contínua, na bancada | registo | quem executa |
| **CI-02** | **Aprender** | comparar o observado com o limiar e com o medido do mês anterior | semanal (M01, M02, M03, M06) e mensal (M04, M05, E1–E4) | leitura dos KPI | dono da área |
| **CI-03** | **Padronizar** | transformar o que se aprendeu em regra escrita (roteiro, poka-yoke, checklist, critério de aceite) | mensal | revisão do roteiro (O1) | gestão |
| **CI-04** | **Reviser** | rever o padrão com o tempo-padrão novo e fechar a folga por esperas nomeadas | trimestral | R1 do roteiro, lista de insumos, mapa de fluxo | gestão |
| **CI-05** | **Crescer** | abrir o próximo escopo só com os KPI medidos a sustentar o portão | trimestral | decisão de escopo | dono |

**O que impede que isto seja mais uma lista de intenções.** Três regras:

1. **Nenhum passo começa sem o anterior ter produzido o seu produto.** Não se
   padroniza sem uma leitura (CI-02); não se revê sem um padrão escrito (CI-03).
2. **O produto de cada passo é verificável por outra pessoa.** Uma leitura de KPI,
   um roteiro, um mapa de fluxo, uma decisão com o número ao lado.
3. **A cadência é a do dado, não a da vontade.** As esperas (E1–E4) são mensais
   porque um mês é o menor intervalo em que uma espera de horas aparece no meio
   do ruído; o kit (M01, M02) é semanal porque um retrabalho por falta de
   material custa mais do que o tempo de o medir.

**A ligação ao estudo de viabilidade.** O passo **CI-05** é o portão do sistema:
cada escopo do estudo [3] tem um gatilho, e os gatilhos estão na §3 e na §7
deste documento. **O ciclo não é uma actividade paralela ao investimento: é a
condição para que o investimento seguinte seja defensado.**

## 6. Growth tracking — os portões que ligam a medição ao próximo escopo

O growth tracking é a parte do plano que responde: *como é que a medição
autoriza o próximo investimento?* A regra é a do estudo de viabilidade [2]:
**um portão só abre com três meses consecutivos de KPI acima do limiar**, e sem
K1 e K2 medidos nenhum portão abre.

| Portão | Limiar | KPIs que o sustentam | Origem | Estado |
|---|---|---|---|---|
| **E1 — painel de oficina** | E0 em uso e o registo preenchido | M01, M02 acima do limiar durante 3 meses | §3 | **Aberto** — depende da fase zero |
| **E2 — expedição e qualidade** | retrabalho com causa registada em ≥ 90% dos casos | M04, M05 | §3 | **Fechado** — depende de E1 |
| **E3 — fluxo físico** | a mediana das quatro esperas existe e o preço por skid passa de R$ 140,10 | E1–E4 medidos + lacuna M2 fechada | §3 e estudo [3] | **Fechado** |
| **E4 — infraestrutura dedicada** | K6 (pessoas a marcar registo) > 1 com acesso simultâneo | K6 medido | estudo [3] | **Fechado** — K6 ainda não é medido |
| **Robotização** | 23 a 68 skids por mês durante 3 meses | K1, K2, K3 | estudo [2] | **Fechado** — exige 5,7× o tecto actual |

**Os KPIs que sustentam os portões** (herdados do estudo de viabilidade [2]):

| id | KPI | Unidade | Onde se mede | Linha de base | Alvo |
|---|---|---|---|---|---|
| K1 | Horas-homem por skid | h/skid | cronometragem do roteiro | 34,5 | 23,2 |
| K2 | Volume de skids | skids/mês | contagem de ordens concluídas | 6 | 8 |
| K3 | Utilização da capacidade | % | medidor de capacidade | 50% | 100% |
| K4 | Retrabalho sobre as horas de montagem | % | apontamentos por etapa | 17,5% | 15% |
| K5 | Custo de sustentação do programa | R$/mês | registo de horas do método | R$ 180 | — |
| K6 | Pessoas a marcar registo | pessoas | Painel de Oficina | — | — |
| **K7** | **Ordens com registo completo** | % | painel de oficina | a medir | 100% |
| **K8** | **Taxa de registo por dia útil** | % | registo de horas | a medir | ≥ 95% |

**K7 e K8 são o que fecha o ciclo.** K6 mede *quantas pessoas* marcam registo;
K7 e K8 medem *se marcam*. Um sistema em que ninguém escreve tem K6 = 1 e K7 = 0
— e o portão de E4 nunca abre, que é exactamente o que se quer.

**O growth tracking em uma frase:** o crescimento do sistema é medido pelo que o
sistema **faz por si** — quantos pontos de tensão saíram do gatilho, quantos
ficaram, e o que isso custou. Um escopo que abre não é crescimento: é um escopo
que **compra um portão que se fecha**.

## 7. O registo como produto

O que a PAUTA tem de registar, e onde:

| Momento | O que se escreve | Que ponto de tensão fecha | Que escopo |
|---|---|---|---|
| **Receção do kit** | lista conferida, hora de libertação | M01, E1 | E0, E3 |
| **Arranque da ordem** | hora de entrada, tempo-padrão por etapa | M02, K1 | E0 |
| **Durante a montagem** | desvio por etapa, retrabalho com causa | M02, M04 | E0, E2 |
| **Entre áreas** | hora de passagem (quatro esperas) | E1, E2, E3, E4 | E3 |
| **Teste** | resultado, não conformidade, causa | M04 | E2 |
| **Expedição** | checklist, pendências, hora de saída | M05 | E2 |
| **Instalação** | registo de arranque no local | M05 | E2 |

**A regra do produto de registo:** **uma escrita por facto, no momento do facto,
por quem está a fazer o trabalho.** Se um registo exige uma segunda pessoa, ou
uma segunda volta à máquina, ou o fim do dia, ele não vai ser preenchido — e um
dado que não é preenchido não é um dado: é uma intenção.

## 8. O que este plano deixa de fora

- **Não desenha a arquitectura do sistema.** Este plano diz o que se observa e
  porquê; o desenho é do `docs/solucao/requisitos-pcp.md` e do módulo de PCP já
  decidido [4].
- **Não substitui o ERP.** Um ERP é um destino de dados; este plano é a origem.
  A porta do ERP na §6 só abre quando o registo sair da oficina.
- **Não é telemetria de servidor.** A telemetria de E4 mede o sistema; este plano
  mede o **trabalho**. São coisas diferentes, e a segunda vale mais.
- **Não mede a satisfação do cliente.** O que mede é a operação — e o cliente
  repara no prazo.

## 9. Limites e lacunas

- **Os limiares são propostos, não medidos.** ≥ 95%, ≥ 90%, ≤ 1 dia e 100% são
  valores de referência que precisam de validação no primeiro trimestre de uso.
  **Quem os corrige é o dono.**
- **As quatro esperas ainda não têm baseline.** O limiar delas é a mediana de
  três meses, e esse número ainda não existe.
- **O factor 0,85 da ocupação útil continua por decompor** (O6, escopo E3) — e a
  divergência entre as 68 h do diagrama e as 48 h do mock [1] é uma das perguntas
  que a campanha de fluxo físico tem de responder.
- **A causa-raiz da árvore é "o método de montagem não está escrito"** — e este
  plano assume que o método escrito vem primeiro (escopo E0). **Um plano de
  observabilidade sem método escrito mede a confusão.**
- **Não está modelado o custo de registo.** As horas de marcação são o custo
  marginal por skid do estudo de viabilidade (18 minutos por skid, 9 etapas × 2
  minutos) [2] — é esse o número que K8 tem de confirmar.

## Sources

- [1] Diagrama público da engenharia reversa — quatro vistas (cadeia de valor com
  onze nós e cinco arestas de informação, roteiro por áreas com as quatro esperas,
  árvore de causas, curva de capacidade): `docs/knowledge-base/diagramas.html`.
- [2] Estudo de viabilidade económica a 60 meses (KPIs K1 a K6, portões de
  investimento, custo marginal de registo): `docs/solucao/viabilidade-economica.md`.
- [3] Estudo de viabilidade do sistema de apoio à decisão (escopos E0 a E4, fase
  zero, limiares de equilíbrio, simulação de infraestrutura, portão de E4 em K6):
  `docs/solucao/viabilidade-sistema.md`.
- [4] Requisitos do módulo de PCP (as regras RN-01 a RN-06 que a UI espelha):
  `docs/solucao/requisitos-pcp.md`.
- [5] O dinheiro em cada elo da cadeia de valor: `docs/solucao/blueprint-cadeia.md`.
- [6] Método de mapeamento do fluxo de valor (estado actual, estado futuro,
  protótipo em papel): `docs/guia-vsm.md`.
