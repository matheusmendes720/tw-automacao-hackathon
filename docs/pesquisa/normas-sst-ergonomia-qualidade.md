# Dossiê — Normas de SST, ergonomia e qualidade para oficina de montagem de conjuntos elétricos

**Data de coleta: 2026-11-30.** Método: leitura direta das fontes primárias (textos
consolidados das Normas Regulamentadoras no portal do Ministério do Trabalho e Emprego,
páginas oficiais ISO/IEC e o manual do NIOSH). Cada afirmação factual externa vem com
fonte e data de acesso, marcada inline [N] e listada em **Sources**. Separei **[observado]**
(está na fonte) de **[inferência]** (leitura minha a partir do observado). O que não foi
confirmável está em **Lacunas de coleta** — nada foi inventado.

> **Escopo e sigilo.** Este dossiê é material técnico **setorial e público**: o que as
> normas exigem de uma oficina que monta e movimenta conjuntos elétricos de baixa tensão.
> Ele **não** descreve a demanda de nenhuma empresa, não reproduz material de evento e
> não está ligado a nenhum desafio específico — a análise de aderência fica em material
> privado, fora do git. Convenção do repo: a pasta docs/privado/ é gitignored (edital
> 5.1.f, sigilo das demandas).

## TL;DR — decisão em minutos

1. **O que a NR-17 exige não é um relatório: é um registro.** A avaliação ergonômica
   preliminar "deve ser registrada pela organização" (17.3.1.2.1) e o resultado integra
   o inventário de riscos do PGR (17.3.5), com planos de ação (17.3.6) [1]. Para uma
   oficina que monta painéis, o objeto pesado é o quadro: a NR-17 proíbe o levantamento
   manual a **mais de 60 cm de alcance horizontal** (17.5.2.1) e exige medidas concretas
   quando o levantamento é não eventual (17.5.4) [1].
2. **Microempresa não é sinônimo de dispensa.** ME/EPP **de grau de risco 1 e 2** são
   dispensadas de AET (NR-17 17.3.4) e, se declararem a informação digital de SST
   (NR-01 1.6.1) e não identificarem exposições, são dispensadas de PGR (1.8.4) e de
   PCMSO (1.8.6) [1][2]. **O CNAE 2731-7/00 — fabricação de aparelhos e equipamentos para
   distribuição e controle de energia elétrica — é grau de risco 3** no Anexo I do NR-04
   [3][4]. A atividade principal de uma empresa é a do CNPJ (NR-04 4.5.1.1) [3].
   **[inferência]** Uma oficina de montagem com esse CNAE fica **fora** das três
   dispensas: AET, PGR e PCMSO passam a ser obrigação, não opção.
3. **O custo de conformidade é proporcional ao número de "situações de trabalho"
   distintas, não ao número de pedidos.** A NR-01 obriga a rever a avaliação de riscos
   a cada dois anos **e sempre que** houver mudança de processo, procedimento ou
   organização do trabalho (1.5.4.4.6, alínea "b") [2]; e a NR-01 obriga treinamento
   eventual quando o procedimento muda (1.7.1.2.3) [2]. **[inferência]** Se cada pedido
   é um método diferente, cada pedido é um risco novo a avaliar, um treinamento novo a
   fazer e um laudo novo a produzir.
4. **A ferramenta de medida é pública e barata.** ISO 11228-1:2021 dá limites
   recomendados de levantamento, abaixamento e transporte manual, aplicáveis a objetos
   de **3 kg ou mais** em caminhada de 0,5 a 1,0 m/s [5]. A equação de levantamento
   revisada do NIOSH parte de uma **constante de carga de 23 kg** e produz o Lifting
   Index (peso real dividido pelo peso recomendado), com meta **menor ou igual a 1,0**
   [6][7]. A mesma conta que a banca usa para interrogar o risco é a que cabe numa
   planilha.
5. **Qualidade do produto também é norma, não opinião.** A IEC 61439-1:2020 lays down
   "construction requirements, technical characteristics and verification requirements
   for low-voltage switchgear and controlgear assemblies" [8]; no Brasil vale a ABNT NBR
   IEC 61439-1 de 12/2016 [9]. A ISO 9001:2015 — certificação voluntária — pede processo,
   pensamento baseado em risco e informação documentada [10].
6. **O resumo para a banca, numa linha:** numa oficina que monta conjuntos elétricos,
   **padronizar o quadro e o método é o que torna barato cumprir a norma** — o registro
   de ergonomia, o plano de ação, a lista de verificação e a lista de material passam a
   ser **por módulo padrão**, não **por pedido**.

## 1. Escopo e método

- **Fontes primárias**: textos consolidados das NR no portal do MTE (o PDF de cada NR
  traz no cabeçalho a cadeia de portarias que a alterou e a data de vigência), páginas
  oficiais ISO e IEC, e o manual do NIOSH no repositório CDC Stacks.
- **O que não consegui**: o *Manual de Aplicação da NR-17* (a URL do arquivo retornou 404
  na coleta) e o Anexo I do NR-04 em PDF (o texto integral do NR-04 disponível não traz
  o quadro CNAE-grau em texto extraível; usei a reprodução oficial do Anexo I e uma
  fonte secundária convergente — ver **Sources** e **Lacunas**).
- **Cuidado metodológico**: os itens citados são os do texto **vigente** na data de
  coleta. NRs mudam (a NR-01 já teve quatro alterações entre 2024 e 2025 [2]); qualquer
  uso no pitch deve re-checar a vigência no dia.

## 2. NR-17 — o que uma oficina de montagem tem de produzir

| Item | O que exige (texto vigente) | Por que importa na oficina |
|------|---------------------------|------------------------------|
| 17.1 | "visa estabelecer as diretrizes e os requisitos que permitam a adaptação das condições de trabalho às características psicofisiológicas dos trabalhadores" | Enquadramento: adaptação ao trabalhador, não só ao processo |
| 17.3.1.2.1 | "A avaliação ergonômica preliminar deve ser registrada pela organização" | O entregável é um **registro**, não um parecer |
| 17.3.4 | ME/EPP **de grau de risco 1 e 2** e MEI "não são obrigados a elaborar a AET, mas devem atender todos os demais requisitos" | Dispensa é por **grau de risco**, não por porte |
| 17.3.4.1 | ME/EPP grau 1 e 2 devem fazer AET nas hipóteses "c" e "d" do item 17.3.2 | Gatilho: acompanhamento de saúde (PCMSO) ou análise de acidentes |
| 17.3.5 | Resultados da avaliação preliminar devem **integrar o inventário de riscos do PGR** | A ergonomia entra no mesmo instrumento de risco do resto da empresa |
| 17.3.6 | "Devem ser previstos planos de ação, nos termos do PGR" | A avaliação gera obrigação, não diagnóstico |
| 17.3.7 | Relatório da AET fica à disposição **20 anos** | Obrigação de guarda e de arquivo |
| 17.3.8 | "A organização deve garantir que os empregados sejam ouvidos" | Participação do trabalhador é requisito, não gesto |
| 17.4.1 | Organização do trabalho considera: normas de produção, modo operatório, exigência de tempo, ritmo, conteúdo das tarefas e meios técnicos | **Aqui mora o método padronizado**: "normas de produção" e "modo operatório" são o que a norma manda considerar |
| 17.4.3.1 | Medidas devem incluir duas ou mais: pausas computadas como **tempo de trabalho efetivo**, alternância de atividades, alteração da forma de execução, outras medidas técnicas | Pausa entra na conta de produção — é custo operacional, não presente |
| 17.4.4 | "Todo e qualquer sistema de avaliação de desempenho para efeito de remuneração e vantagens de qualquer espécie deve levar em consideração as repercussões sobre a saúde dos trabalhadores" | A ponte entre produtividade e saúde: produzir mais rápido não pode ser critério de remuneração sem olhar a consequência para o corpo |
| 17.4.7 e 17.4.7.1 | Superiores hierárquicos devem facilitar a compreensão das funções, manter diálogo, facilitar trabalho em equipe e tratar com justiça; **organizações com até 10 empregados são dispensadas** | Governança da equipa de montagem |
| **17.5.2.1** | "É vedado o levantamento não eventual de cargas [...] quando a distância de alcance horizontal da pega for superior a **60 cm**" | **O número mais concreto do dossiê**: é limite de projeto do posto e do método, não de boa vontade |
| 17.5.4 | Medidas obrigatórias: meios técnicos facilitadores; adequar peso e tamanho da carga; limitar duração, frequência e número de movimentos; reduzir distâncias; alternância ou pausas em períodos não superiores a **duas horas** | O quadro grande e pesado é o alvo; a resposta é projeto mais processo |
| 17.5.5 | Todo trabalhador designado ao transporte manual não eventual deve receber orientação sobre métodos de levantamento, carregamento e deposição | Treinamento é item de NR, com certificado (NR-01 1.7.1.1) |
| 17.6 | Mobiliário com regulagens; alternância de pé e sentado; área de trabalho dentro da **zona de alcance manual** | Posto de montagem é requisito normado |
| 17.7.4 | Ferramentas manuais cujo peso compromet a segurança: dispositivo de sustentação ou outra medida, a partir da avaliação ergonômica | Ferramenta também é posto |
| 17.8.3 | Iluminação conforme NHO 11 (Fundacentro, versão 2018) | Bancada de painel precisa de lux medido |

**Correção que economiza tempo de banca:** [observado] o texto vigente da NR-17 tem como
anexos apenas o **Anexo I (Operadores de Checkout)** e o **Anexo II (Teleatendimento)** [1].
Os antigos Anexos de avaliação de riscos ergonômicos preliminar, de capacidades e de
transporte e movimentação de cargas **não constam mais do sumário**; o conteúdo foi
absorvido nos itens 17.1 a 17.8 pela Portaria MTP nº 423/2021 [1][11]. [inferência]
Portanto citar "Anexo X" ou "Anexo XI" da NR-17 hoje é erro — o que importa são os itens.

## 3. NR-01/GRO — o que o registro de SST precisa conter

| Item | O que exige | Leitura operacional |
|------|-------------|---------------------|
| 1.5.3.1 | O gerenciamento de riscos "deve constituir um Programa de Gerenciamento de Riscos - PGR" | O PGR é o documento-espelho de tudo |
| 1.5.3.1.4 | O GRO deve abranger "riscos relacionados a fatores ergonômicos, incluindo os fatores de risco psicossociais" | Ergonomia é risco de primeira classe, não acessório |
| 1.5.3.2.1 | "A organização deve considerar as condições de trabalho, nos termos da NR-17" | As duas normas se amarram: a NR-17 é o critério de ergonomia dentro do GRO |
| 1.5.4.4.2 | Nível de risco resulta da severidade combinada com a probabilidade, com critérios detalhados em documento | Risco precisa de método documentado, não de opinião |
| 1.5.4.4.5.3 | Para fatores ergonômicos, a probabilidade deve considerar "as exigências da atividade de trabalho e a eficácia das medidas de prevenção implementadas" | Se o método de montagem muda, a probabilidade muda — o registro precisa de data |
| **1.5.4.4.6** | Revisão "a cada dois anos ou quando da ocorrência" de: (a) medidas de prevenção; **(b) "após inovações e modificações nas tecnologias, ambientes, processos, condições, procedimentos e organização do trabalho que impliquem em novos riscos ou modifiquem os riscos existentes"**; (c) inadequações; (d) acidentes; (e) mudança legal; (f) solicitação justificada dos trabalhadores ou da CIPA | **O gatilho (b) é o que torna padronização uma decisão de custo** |
| 1.5.5.2 | Plano de ação com medidas a introduzir, aprimorar ou manter; "o número de trabalhadores possivelmente atingidos deve ser utilizado como critério para aumentar a prioridade de ação"; cronograma com responsáveis, formas de acompanhamento e aferição de resultados | Prioridade e responsável separam plano de intenção |
| 1.5.5.3 | "A implementação de medidas de prevenção e respectivos ajustes devem ser registrados"; desempenho acompanhado de forma planejada | Registro da execução, não só do plano |
| 1.5.5.4.2 | Controle da saúde como processo "preventivo planejado, sistemático e continuado", conforme classificação de riscos e NR-7 | Ponte com o PCMSO |
| **1.6.1** | "As organizações devem prestar informações de segurança e saúde do trabalho em **formato digital**, conforme modelo aprovado pela STRAB" | O Estado pede digital; não é tecnologia de escolha |
| 1.6.2 | Documentos das NR podem ser emitidos e armazenados em meio digital com **certificado digital ICP-Brasil** | Custo e requisito real, não detalhe |
| 1.6.4 | Preservar validade jurídica a qualquer tempo: autenticidade, integridade, disponibilidade, **rastreabilidade**, irretratabilidade, privacidade e interoperabilidade | "Rastreabilidade" aqui é palavra legal |
| 1.6.5 | "O empregador deve garantir à Inspeção do Trabalho amplo e irrestrito acesso a todos os documentos digitalizados ou nato digitais" | Fiscalização lê o sistema, não o papel |
| 1.7.1.1 | Certificado de treinamento com nome, assinatura, conteúdo, carga horária, data, local, instrutores e responsável técnico | Registro de capacitação é item obrigatório |
| 1.7.1.2.3 | Treinamento **eventual** quando "houver mudança nos procedimentos, condições ou operações de trabalho, que impliquem em alteração dos riscos ocupacionais"; após acidente grave ou fatal; após afastamento superior a 180 dias | Mudar o método tem custo de treinamento embutido |
| 1.8.4 | ME/EPP **grau 1 e 2**, sem exposições a agentes físicos, químicos ou biológicos no levantamento preliminar e com a informação digital declarada: **dispensadas do PGR** | A dispensa é condicionada a dois fatos: grau e digitalização |
| 1.8.5 | A dispensa do PGR "não afasta a obrigação de cumprimento [...] das demais disposições previstas em NR" | Dispensar do PGR não é dispensar das normas |
| 1.8.6 | ME/EPP grau 1 e 2, com informação digital declarada e **sem** identificarem exposições a agentes físicos, químicos, biológicos **e riscos relacionados a fatores ergonômicos**: **dispensadas de PCMSO** | Se existe risco ergonômico identificado, a dispensa do PCMSO cai |
| 1.8.7 | Os graus 1 e 2 são os previstos na **NR-04** | O fator que decide tudo está na NR-04 |
| 1.8.7.1 | "A dispensa do PCMSO não desobriga a empresa da realização dos exames médicos e emissão do ASO" | Exames não saem com a dispensa |

## 4. NR-04 — o grau de risco é o que decide a carga de papel

- O dimensionamento do SESMT "vincula-se ao número de empregados da organização e ao
  **maior grau de risco** entre a atividade econômica principal e a atividade econômica
  preponderante" (4.5.1); "a atividade econômica principal é a constante no CNPJ"
  (4.5.1.1) [3].
- Anexo I do NR-04 (CNAE 2.0 e grau de risco): **2731-7/00, fabricação de aparelhos e
  equipamentos para distribuição e controle de energia elétrica, grau 3** [4]; a mesma
  tabela reproduzida por fonte secundária converge [12].
- Para ME/EPP de grau 1 e 2, o dimensionamento soma **metade** dos trabalhadores
  (4.5.3.1) [3].
- **[inferência]** Consequência direta: **"sou microempresa, logo estou dispensado" é
  falso para este CNAE.** As três dispensas — AET (NR-17 17.3.4), PGR (NR-01 1.8.4) e
  PCMSO (NR-01 1.8.6) — exigem grau **1 ou 2** [1][2][3]. Numa empresa de grau 3: PGR é
  obrigatório, PCMSO é obrigatório, e a AET volta a ser exigível pelas hipóteses do
  17.3.2 [1].
- **[inferência]** O custo evitável não é o documento: é a **repetição**. Cada método de
  montagem distinto é uma reavaliação de risco (1.5.4.4.6, alínea b), um treinamento
  eventual (1.7.1.2.3), uma AET possível (17.3.2, alíneas c e d) e uma lista de
  verificação própria. Reduzir o número de métodos distintos é a alavanca de custo.

## 5. As outras normas que a operação toca

| Norma | Item | Exigência |
|-------|------|-----------|
| **NR-07** (PCMSO) [16] | 7.1.1 | PCMSO "conforme avaliação de riscos do PGR" |
| | 7.5.1 | "O PCMSO deve ser elaborado considerando os riscos ocupacionais identificados e classificados pelo PGR" |
| | 7.5.3 | PCMSO inclui avaliação do estado de saúde em **atividades críticas** |
| | 7.7.1 | ME/EPP dispensadas de PCMSO "devem realizar e custear exames médicos ocupacionais admissionais, demissionais e periódicos, a cada dois anos" |
| | 7.7.4 | Relatório analítico **não** é exigido para ME/EPP dispensadas |
| **NR-06** (EPI) [17] | 6.1.1 | Requisitos para aprovação, comercialização, fornecimento e **utilização** de EPI |
| | 6.2 | EPI só pode ser posto à venda ou utilizado com o **Certificado de Aprovação (CA)** |
| **NR-10** [18] | 10.2.1 | Aplica-se "às fases de geração, transmissão, distribuição e consumo [...], incluindo as etapas de **projeto, construção, montagem, comissionamento**, operação e manutenção" de instalações elétricas |
| | 10.2.3 | Aplica-se também ao **risco de arco elétrico** |
| | 10.6.5 | Proteção coletiva contra arcos elétricos, conforme definido em projeto |
| | 10.6.6.1.2 | Serviços em eletricidade em áreas classificadas só com **permissão de trabalho**, precedida de análise de risco e procedimento de trabalho, por trabalhador autorizado |
| **NR-11** [19] | 11.3.1 | Peso armazenado não pode exceder a capacidade de carga calculada para o piso |
| | 11.3.2 | Material armazenado não pode obstruir portas, equipamentos contra incêndio ou saídas de emergência |
| | 11.3.3 | Material empilhado afastado **0,50 m** das estruturas laterais do prédio |
| | 11.3.4 | Disposição não deve dificultar trânsito, iluminação e acesso às saídas de emergência |

**[observado]** NR-10 e NR-11 são as duas pontas da operação: a primeira do produto
energético entregue, a segunda do espaço onde o material espera. Juntas descrevem que a
operação tem duas fronteiras físicas — a bancada e o armazém — e que ambas são normadas,
com números concretos (0,50 m de afastamento, capacidade de piso, zoneamento de arco).

## 6. Ergonomia quantificada — como fazer a conta sem consultant

**ISO 11228-1:2021** (Ergonomics — Manual handling — Part 1: Lifting, lowering and
carrying) "specifies recommended limits for manual lifting, lowering and carrying while
taking into account the intensity, the frequency and the duration of the task"; aplica-se
a objetos de **3 kg ou mais** e a caminhada de **0,5 a 1,0 m/s**; base em jornada de 8 h,
cobrindo até 12 h; **não** cobre sustentação estática, empurrar ou puxar, nem
movimentação sentada [5]. **[observado]** A versão brasileira da Parte 1 (NBR ISO
11228-1, edição 2017) consta como **cancelada sem substituição** em 04/2019 [13] — ou
seja, na prática citamos a ISO.

**Equação de levantamento revisada do NIOSH** (Waters, Putz-Anderson e Garg, DHHS/NIOSH
94-110, rev. 2021) [6][7], na forma:

> RWL = LC x HM x VM x DM x AM x FM x CM
> LI = peso real da carga dividido por RWL — meta: LI menor ou igual a 1,0
> LC = 23 kg (51 lb), constante de carga

| Multiplicador | Forma (H, V e D em cm; A em graus) | Valores de referência das tabelas 20.1 a 20.7 [7] |
|----------------|--------------------------------------|----------------------------------------------|
| HM (horizontal) | 25 dividido por H; HM igual a 0 se H acima de 63 cm | 25 cm: 1,00 · 30: 0,83 · 40: 0,63 · 50: 0,50 · 60: 0,42 |
| VM (vertical) | 1 menos 0,003 vezes o módulo de V menos 75 | 0 cm: 0,78 · 50: 0,93 · 75: 1,00 · 150: 0,78 · 175: 0,70 |
| DM (distância) | 0,82 mais 4,5 dividido por D | 25 cm: 1,00 · 70: 0,88 · 100: 0,87 · 175: 0,85 |
| AM (assimetria) | 1 menos 0,0032 vezes A | cada 10 graus de rotação do tronco custa cerca de 0,03 |
| FM (frequência) | tabela 20.5, por levantamentos por minuto e duração | |
| CM (pegada) | tabela 20.7: boa 1,00 · regular 0,95 a 1,00 · ruim 0,90 | |

**[observado]** Limites do método: a equação não cobre levantamento com uma só mão,
sentado ou com carga instável [7]. **[inferência]** Um quadro de painel grande é
frequentemente **carga instável** — nesse caso o RNLE é indício, não laudo, e o
encaminhamento correto é a avaliação ergonômica do posto (17.6), não um número solto.
Dizer isso à banca vale mais que exibir um índice.

## 7. Qualidade do produto — a norma que o cliente final audita

- **IEC 61439-1:2020** (Low-voltage switchgear and controlgear assemblies — Part 1:
  General rules) lays down "the general definitions and service conditions, construction
  requirements, technical characteristics and **verification requirements** for low-voltage
  switchgear and controlgear assemblies"; a Parte 2 onward é que define a conformidade
  do conjunto, e a **Parte 2** aplica-se aos conjuntos não cobertos pela Parte 3 em diante
  [8]. A **Parte 2** é o conjunto de manobra e comando de potência e a **Parte 3**, os
  quadros de distribuição para pessoas comuns (DBO) [14].
- No Brasil, **ABNT NBR IEC 61439-1 de 12/2016**, "Conjuntos de manobra e comando de
  baixa tensão — Parte 1: Regras gerais", adota a edição 2 da IEC [9].
- A verificação de rotina do conjunto — grau de proteção dos invólucros, distâncias de
  isolamento e de fuga, proteção contra choque e integridade dos circuitos de proteção,
  instalação dos componentes, circuitos internos e conexões, terminais para condutores
  externos, operação mecânica, propriedades dielétricas, fiação e desempenho funcional —
  é executada pelo **fabricante do conjunto** [15].
- **ISO 9001:2015**: padrão internacional de sistemas de gestão da qualidade; cobre
  liderança e foco no cliente, **abordagem por processo**, **pensamento baseado em
  risco**, informação documentada, monitoramento, medição e avaliação de desempenho, e
  melhoria contínua; **certificação voluntária** [10].

**[inferência]** Leitura de negócio: a verificação de rotina é executada pelo fabricante
do conjunto e repete-se a cada unidade. Um quadro padronizado com lista de verificação
por módulo transforma esse trabalho repetido em verificação reaproveitável — e é o que
sustenta comercialmente a garantia de todo o sistema que uma oficina desse setor vende.

## 8. Leitura economicamente útil (o que a norma diz sobre custo)

| Gatilho normativo | Custo para a empresa | O que o padrão reduz |
|-------------------|----------------------|---------------------|
| NR-01 1.5.4.4.6, alínea b — mudança de processo, procedimento ou organização do trabalho obriga reavaliar risco | Reavaliação de risco por método novo | Métodos distintos a menos, reavaliações a menos |
| NR-01 1.7.1.2.3 e 1.7.1.1 — mudança de procedimento obriga treinamento eventual, com certificado | Reciclagem de toda a equipa a cada mudança | Instrução por módulo padrão |
| NR-17 17.3.4 e 17.3.2 — AET acionável por PCMSO ou análise de acidentes | AET, ou o risco de ter de fazê-la | Menos "situações de trabalho" distintas |
| NR-17 17.5.2.1 — vedado levantamento a mais de 60 cm de alcance | Projeto de posto refeito, improvisos de setup | Posto desenhado uma vez, replicado |
| NR-17 17.5.4, alínea e — alternância ou pausas a cada no máximo 2 h, computadas como tempo de trabalho | Capacidade ociosa real na linha | Ritmo planejado, não recuperado no fim |
| NR-11 11.3.1 a 11.3.4 — capacidade de piso, obstrução, afastamento de 0,50 m, trânsito e saídas | Restrição física do armazém de material acabado | Arranjo que já cumpre |
| NR-10 10.6.6.1.2 — permissão de trabalho com análise de risco e procedimento, por autorizado | Burocracia de campo, por cliente | Procedimento padrão já escrito |
| IEC 61439 — verificação de rotina por conjunto | Tempo de teste por unidade | Verificação por módulo, reaproveitável |

## 9. Lacunas de coleta

- **Anexo I do NR-04 em PDF oficial**: o PDF do NR-04 disponível não traz o quadro
  CNAE-grau em texto extraível; usei a reprodução do Anexo I e uma fonte secundária
  convergente [4][12]. **O grau 3 para o CNAE 2731-7/00 precisa de conferência visual no
  PDF oficial antes de virar slide.**
- **Manual de Aplicação da NR-17**: o arquivo consta listado no portal do MTE, mas a URL
  devolviu 404 na coleta; não foi lido. Pode trazer o roteiro de avaliação preliminar —
  material valioso para o protótipo.
- **Vigência da NR-17**: o texto coletado é a versão "atualizada 2023" (última alteração
  Portaria MTP nº 4.219/2022). Buscas por versão 2025 ou 2026 não acharam substituta;
  **re-checar no portal antes do pitch**.
- **Grau de risco efetivo**: o grau do estabelecimento é o maior entre atividade principal
  e preponderante (NR-04 4.5.1). Com CNPJ principal em fabricação de conjuntos (grau 3) e
  CNAEs secundários de instalação e manutenção (graus a confirmar), a soma pode não mudar —
  mas isso depende de dado interno que não temos.
- **NBR ISO 11228-1**: o status de cancelamento vem de catálogos de terceiros [13]; falta
  confirmação no catálogo oficial da ABNT ou do INMETRO.
- **Mão de obra**: o número de trabalhadores da empresa-alvo não é público nem verificável
  (LinkedIn 11 a 50, TheOrg 2: é intervalo, não número). Isso
  decide SESMT, dispensa e dimensionamento — **pergunta de mentor, não palpite**.
- **Exposições a agentes físicos, químicos e biológicos**: a NR-09 (ruído, vibração, agentes
  químicos de oficina) não foi analisada; é a variável que decide 1.8.4 e 1.8.6.
- **Equipamentos da bancada**: a NR-12 (máquinas e equipamentos) não foi analisada; a
  NR-17 17.7.1 remete a ela.

## Sources

Todas acessadas em **2026-11-30**.

- [1] NR-17 — Ergonomia, texto vigente (redação dada pela Portaria MTP nº 423/2021, com
  alterações até a Portaria MTP nº 4.219/2022) — https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-17-atualizada-2023.pdf
- [2] NR-01 — Disposições Gerais e Gerenciamento de Riscos Ocupacionais, texto vigente
  (Portaria MTE nº 1.419/2024 e Portaria MTE nº 765/2025, com retificação DOU 30/07/2025)
  — https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-01-atualizada-2025-i-1.pdf
- [3] NR-04 — Serviços Especializados em Segurança e em Medicina do Trabalho (Portaria MTP
  nº 2.318/2022 e nº 4.219/2022) — https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/NR04atualizada2023.pdf
- [4] Reprodução do Anexo I do NR-04 (CNAE 2.0 e grau de risco), Receita Federal —
  https://normasinternet2.receita.fazenda.gov.br/api/consulta-externa/ato/126687/anexo/67105
- [5] ISO 11228-1:2021 — Ergonomics — Manual handling — Part 1: Lifting, lowering and
  carrying (abstract oficial) — https://www.iso.org/standard/76820.html
- [6] NIOSH — Applications Manual for the Revised NIOSH Lifting Equation, DHHS/NIOSH
  Pub. 94-110 (rev. 09/2021) — https://stacks.cdc.gov/view/cdc/110725/cdc_110725_DS1.pdf
- [7] NIOSH — Revised NIOSH lifting equation (equação e tabelas de multiplicadores) —
  https://stacks.cdc.gov/view/cdc/188130/cdc_188130_DS1.pdf
- [8] IEC 61439-1:2020 — Low-voltage switchgear and controlgear assemblies — Part 1:
  General rules (IEC Webstore, publicação 2020-05-05, edição 3.0) — https://webstore.iec.ch/en/publication/32338
- [9] ABNT NBR IEC 61439-1 de 12/2016 — Conjuntos de manobra e comando de baixa tensão,
  Parte 1: Regras gerais (catálogo de normas) — https://www.normas.com.br/visualizar/abnt-nbr-nm/11868/abnt-nbriec61439-1-conjuntos-de-manobra-e-comando-de-baixa-tensao-parte-1-regras-gerais
- [10] ISO 9001:2015 — Quality management systems — Requirements (ISO, "ISO 9001
  explained") — https://www.iso.org/insights/iso-9001-explained
- [11] NR-17 — sumário do texto vigente, que confirma os únicos anexos em vigor (Anexo I e
  Anexo II) e a cadeia de portarias que reestruturou os itens — mesma URL de [1]
- [12] Grau de risco por CNAE na indústria (NR-04, Anexo I) — fonte secundária convergente —
  https://tramaindica.com.br/grau-de-risco-cnae/
- [13] NBR ISO 11228-1 — histórico de cancelamento (catálogo de terceiros) —
  https://buscanormas.com.br/norma/nbr-iso-11228-1-ergonomia-movimentacao-manual-parte-1-levantamento-e-transporte-de-cargas
- [14] ABB — Technical Application Papers No.11 (PAP: IEC 61439-2, conjuntos de manobra e
  comando de potência; IEC 61439-3, DBO) — https://library.e.abb.com/public/851c5f31e1c142e89adc271788b45bbb/1SDC007110G0203.pdf
- [15] ABB — The standard IEC 61439 in practice (lista de verificações de rotina executadas
  pelo fabricante do conjunto) — https://library.e.abb.com/public/32f98df19e5849e1b6b5d6172e00be73/2CPC000313B0201.pdf
- [16] NR-07 — Programa de Controle Médico de Saúde Ocupacional (PCMSO), texto vigente
  (redação Portaria MTP nº 567/2022) — https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-07-atualizada-2022.pdf
- [17] NR-06 — Equipamentos de Proteção Individual (EPI), texto vigente (redação Portaria MTP
  nº 2.175/2022) — https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/NR06atualizada2023.pdf
- [18] NR-10 — Segurança em Instalações e Serviços em Eletricidade, texto vigente —
  https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-10-atualizada-2026-1.pdf
- [19] NR-11 — Transporte, Movimentação, Armazenagem e Manuseio de Materiais, texto vigente
  (redação Portaria MPTS nº 505/2016) — https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-11-atualizada-2016.pdf
- [20] NHO 11/2018 — Fundacentro, avaliação dos níveis de iluminamento em ambientes internos
  de trabalho (base NBR ISO/CIE 8995-1:2013), referida pela NR-17 17.8.3 —
  https://www.gov.br/fundacentro/pt-br/comunicacao/noticias/noticias/2018/10/norma-nho-11-de-2018-reforca-a-importancia-de-iluminacao-adequada-nos-ambientes-de-trabalho
