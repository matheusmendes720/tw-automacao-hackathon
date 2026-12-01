# Dossiê — Casos de instalação de skids, quadros de comando e sistemas de bombeamento no Brasil

> **Data de coleta: 30/11/2026.** Método: pesquisa em fontes públicas — termos de referência e
> especificações técnicas publicados no Portal Nacional de Contratações Públicas (PNCP),
> documentos de requisitos técnicos de concessionárias (CEMIG), notas oficiais de contratar
> (Prefeitura de Porto Alegre), materiais de fabricantes (VIBROPAC, LEFEE, Emerson, BN
> Comercial Elétrica, Multmotores) e as Normas Regulamentadoras em vigor no portal do
> Ministério do Trabalho e Emprego (NR-10, NR-13, NR-22, NR-37). Cada afirmação factual
> externa vem com fonte inline [n] e lista completa em **Sources**, com URL e data de acesso.
> Marcadores: **[observado]** = a fonte confirma; **[inferência]** = leitura derivada do
> observado; **[estimativa]** = número sem lastro documental direto, com raciocínio explicitado.
> O que não consegui confirmar está em **Lacunas de coleta** — nada foi inventado.
>
> **Escopo e sigilo.** Material técnico **setorial e público**: o padrão brasileiro de
> fornecimento, instalação e comissionamento de conjuntos de bombeamento, skids e painéis
> elétricos. Não descreve a demanda de nenhuma empresa nem material de evento; a aderência à
> TW Automação fica em material privado, fora do git (edital 5.1.f). A TW aparece aqui apenas
> como **referência de perfil** (fabricante de skids e painéis em Lauro de Freitas/BA), com
> dados vindos do dossiê interno de OSINT [24].

## TL;DR — decisão em minutos

1. **A instalação não é um evento, é uma sequência de cinco fases formalizadas.** Complementação
   mecânica → pré-comissionamento → comissionamento a frio → comissionamento a quente e start-up →
   teste de desempenho, cada uma fechada em check-list (protocolo) [6]. Qualquer modelo que
   trate a instalação como uma data única perde o objeto.
2. **O relógio não começa quando o skid sai da oficina — começa quando o cliente aprova o
   projeto.** No termo da VISAN, o painel de comando para motobomba de 150 CV só pode ser
   **fabricado depois** de projeto elétrico aprovado (15 dias úteis para aprovação, com ART), e
   entregue **e instalado** em até **90 dias** após a ordem de compra [2]. No SAAE Amparo, o
   sistema de telemetria tem prazo de entrega de **até 90 dias após aprovação de desenhos** [3].
3. **A janela de instalação é curta, datada e com mão-de-obra nominal.** Instalação por
   profissionais com **certificação NR-10**, sob supervisão do cliente, com aviso da data com
   **48 horas de antecedência** [2]. Em offshore, a mesma lógica em escala: paradas programadas
   de **11 a 30 dias**, com **120 a 142 colaboradores** por plataforma [8].
4. **Lead time do componente e prazo do conjunto são coisas diferentes.** Painéis SPCS sob
   projeto: **3 a 15 dias** de entrega [12]. Motor de catálogo em estoque: **1-2 dias úteis** de
   processamento + **3-10 dias úteis** de transporte [14]. Quadros de catálogo: até **40 dias
   úteis** [13]. Mas o que domina o prazo é **projeto + aprovação + fabricação**: 90 dias em [2],
   6 meses na obra de adequação de uma EEE [4].
5. **A responsabilidade é contratualmente repartida — e isso decide quem entra no site.** No
   SAAE Amparo, o fornecedor entrega, monta hidromecânica e eletricamente, comissiona e dá
   start-up; a contratante entrega obras civis, energia, água bruta e licenciamento [3]. Na
   Polícia Civil do RS, o cliente declara **não ter mão de obra qualificada nem material** e
   contrata empresa especializada [5].
6. **As filas de espera reais estão nos contratos, não nos catálogos.** Multa de cancelamento
   de **40%** do valor do pedido (isenção até 10 dias da ordem de compra ou 1/10 do prazo
   contratual, o que ocorrer primeiro), **entregas parceladas ou antecipadas** e armazenagem de
   **0,5% por semana** da fatura por atraso imputável ao cliente [11]. O modelo precisa de
   *data de liberação do pedido* e de *responsabilidade por atraso*.
7. **O gate técnico do cliente é, na prática, um gate de vendas.** A CEMIG exige, para
   pré-homologar salas elétricas: cadastro do fornecedor, histórico de fornecimento similar e
   **ensaios de rotina, TAF e TAC** [10]. Fornecedor sem histórico não chega à porta —
   *histórico de entregas* é campo de forecast, não adorno.
8. **Conclusão para o modelo:** o objeto a planear não é o "pedido" — são **linhas de pedido
   com marcos** (aprovação de projeto → fabricação → ensaio de fábrica → expedição → instalação
   → comissionamento → partida), cada marco com **dono** (cliente / integrador / TW),
   **pré-requisito** e **duração** — e cada marco com uma *distribuição* de prazo, não um prazo
   único (§6).

---

## 1. Perfil de quem compra e de quem instala

### 1.1 Os quatro tipos de agente e o que cada um controla

**[observado]** O mercado brasileiro observado neste dossiê mostra quatro figuras distintas, e
elas **não dividem a mesma cadeia**:

- **Cliente final industrial ou institucional** — define a especificação (P&ID, folha de dados,
  normas de processo), **aprova o projeto** e **libera o acesso ao site**. A VISAN exige projeto
  elétrico aprovado com **ART** antes de o fornecedor fabricar o painel e obriga a contratada a
  avisar a data da instalação com **48 horas de antecedência**, sob supervisão da própria
  autarquia [2]. O SAAE Amparo reserva ao comprador as **obras civis, energia, água bruta e
  licenciamento** [3].
- **Autarquia ou concessionária de serviço público** — é cliente final com dinheiro público e,
  portanto, com **procedimento de homologação formal** antes do contrato. A VISAN exige
  prospecto técnico de todos os componentes do painel em **3 dias úteis** (sem o qual a
  proposta é desclassificada), laudos de amostra **antes** da adjudicação, e projeto elétrico
  em **15 dias úteis** para aprovação [2]. A CEMIG impõe pré-homologação/homologação com
  **ensaios de rotina, TAF e TAC** e exige histórico de fornecimento para o fornecedor ser
  pré-homologado [10].
- **Integrador, construtora ou empresa de serviços de O&G** — compra a *instalação*, não o
  *equipamento*, e executa dentro de janela fechada: a Heftos descreve serviços em
  **brownfield** e em **parada de produção** em plataformas P-19, P-20 e P-33, com durações de
  **11 a 30 dias** e **120 a 142 colaboradores** por campanha [8]. É este perfil que fecha o
  cronograma de mão de obra no site.
- **O próprio industrial sem estrutura técnica** — o caso-limite, e muito revelador: a Polícia
  Civil do Estado do Rio Grande do Sul, no Departamento de Administração Policial (DSG),
  declara em termo de referência que **não possui em seu quadro de funcionários mão de obra
  qualificada** e tampouco material, e por isso contrata empresa especializada para a
  manutenção de uma bomba submersa e de quadro de comando [5]. **[inferência]** É o perfil que
  mais se aproxima de um cliente que compra "uma bomba com quadro" e não um sistema — e, por
  isso, o mais sensível a um modelo que prometa previsibilidade.
- **Revenda / distribuição de catálogo** — vende peça com prazo publicado e estoque curto:
  BN Comercial Elétrica (CNPJ 09.183.778/0001-58, Atibaia/SP) publica "prazo final para entrega
  de até **40 dias úteis**", com códigos de rastreio que chegam do fornecedor em **1 a 7 dias
  úteis** [13]; a Multmotores publica, para motores ABB M3BP em estoque, "**1-2 dias úteis** para
  produtos em estoque" e "**3-10 dias úteis**" de entrega conforme a região [14].
  **[inferência]** A revenda serve o *catálogo*, não o *projeto*: ela não emite ART, não
  homologa e não comissiona — logo **não é um caminho de venda para skid**, e o modelo não deve
  misturar o lead time de catálogo com o de projeto.

### 1.2 Entidades observadas (razão social, CNPJ, cidade)

| Agente | Razão social | CNPJ | Cidade | Papel no caso | Fonte |
|---|---|---|---|---|---|
| Cliente final (autarquia municipal) | Serviço Autônomo de Água e Esgoto do Município de Videira — VISAN | 30.753.960/0001-93 | Videira/SC | compra painel de comando + motor para a ERAT 2.2 | [2] |
| Cliente final (autarquia municipal) | Serviço Autônomo de Água e Esgoto de Amparo — SAAE | 43.465.459/0001-73 | Amparo/SP | compra ETA compacta, motobombas, UTR e telemetria | [3] |
| Cliente final (autarquia municipal) | Autarquia municipal de saneamento, contrato nº 258/2024 com o FEHIDRO | 26.938.926/0001-16 | **[inferência]** bacia do rio São Miguel/SC | contrata *obras* de adequação da EEE Novo Mundo | [4] |
| Cliente final (concessionária de energia) | Companhia Energética de Minas Gerais — CEMIG | não consta do documento | Belo Horizonte/MG | homologa salas elétricas de subestação | [10] |
| Cliente final (órgão de segurança pública) | Polícia Civil do Estado do Rio Grande do Sul — SSP/PC, Depto. de Administração Policial (DSG) | 00.581.630/0012-5 | Porto Alegre/RS | contrata manutenção de bomba submersa + quadro de comando | [5] |
| Cliente final (autarquia municipal, escala grande) | Departamento Municipal de Água e Esgotos — DMAE | 92.924.901/0001-98 | Porto Alegre/RS | moderniza 4 casas de bombas (Ebaps) | [1] |
| Integrador / empresa de serviços de O&G | Heftos Engenharia | não consta | atuação em unidades offshore e plantas de petróleo e gás | executa paradas de produção em plataformas | [8] |
| Fabricante de skid | VIBROPAC | não consta | não consta | projeta e fabrica skids para bombas | [9] |
| Fabricante de painel (subestação) | LEFEE | não consta | Pinhais/PR | 800 m² de área fabril, 30 painéis SPCS/mês | [12] |
| Fornecedor de instrumentação | Emerson Process Management Ltda | não consta | Sorocaba/SP | transcritores e automação | [11] |
| Revenda de catálogo | BN Comercial Elétrica | 09.183.778/0001-58 | Atibaia/SP | entrega quadros de comando de catálogo | [13] |
| Distribuidor | Multmotores | não consta | não consta | entrega motores ABB M3BP de estoque | [14] |
| Fabricante de painel de comando | Ample Automação | não consta | Jaraguá do Sul/SC (atuação em SC e PR) | painéis sob medida, adequação a NR-10 e NR-12 | [22] |
| Referência do patrocinador | TW Manutenção e Automação Industrial Ltda (TW Automação) | 11.609.786/0001-65 | Lauro de Freitas/BA | fabricante de skids e painéis | [24] |

### 1.3 O que o perfil implica para entrega e instalação no local

1. **O cliente controla a agenda; o fabricante controla a expedição.** **[observado]** Em [2] a
   instalação é contratada *com* o fornecimento, executada pela contratada, mas **datada pela
   VISAN**, que supervisiona e exige aviso de 48 h. **[observado]** Em [3] a contratante
   *libera área e pontos de utilidades* — é a obra civil e o alimento da rede que abrem a
   janela. **[inferência]** A data de instalação é sempre do cliente/operadora; a TW nunca a
   decide, decide a data de *pronto em fábrica*.
2. **A aprovação de projeto é o gargalo, não a fábrica.** **[observado]** Em [2] a fabricação
   só começa após a aprovação do projeto elétrico (15 dias úteis) com folha de dados, esquema
   elétrico, diagrama de trefilar, marca e modelo dos componentes e **ART** do responsável
   técnico. **[inferência]** O mesmo formato reaparece em qualquer indústria de painel
   customizado — portanto, para o modelo, *aprovação de projeto* é um marco com dono (cliente),
   pré-requisito (documento + ART) e prazo próprio.
3. **O fornecedor que chega ao gate técnico é uma pré-condição comercial.** **[observado]** A
   CEMIG exige, para material pré-homologado: ser cadastrado, apresentar histórico de
   fornecimento de salas elétricas similares (incluindo SE com dois transformadores de 25 MVA)
   e ter realizado ensaios de rotina, TAF e TAC [10]. **[inferência]** Em qualquer vertical com
   homologação, a TW precisa de um pipeline de homologação próprio — é pipeline comercial, não
   burocracia.
4. **Instalação em site ocupado é o caso mais difícil e o mais comum em retrofit.**
   **[observado]** A EEE Novo Mundo, com mais de 20 anos, opera em limite e **não permite
   parar nenhuma unidade de bomba** para manutenção sem parar o bombeamento de esgoto [4] — a
   restrição do cliente é física, não contratual. **[inferência]** Em brownfield, a
   *janela de entrada no site* é o recurso mais escasso do projeto.
5. **O dono sem estrutura técnica é o cliente que compra mais simples e mais frágil.**
   **[observado]** A Polícia Civil do RS não tem mão de obra qualificada nem material [5].
   **[inferência]** Nesse perfil, a *instalação* e o *start-up* precisam vir no pacote, porque
   não há quem os faça — e o risco de uso incorreto do equipamento é alto.

---

## 2. Inventário de equipamentos por tipo de instalação

Seis exemplos concretos e verificáveis. Em cada um: o que é instalado, para que, e a dimensão
aproximada (nº de conjuntos/skids, nº de equipamentos, mão-de-obra). Onde a fonte não traz o
número, está escrito **não informado** — não houve estimativa silenciosa.

### 2.1 Saneamento — ETA compacta, motobombas e resíduos (SAAE Amparo/SP)

**Fonte:** especificações técnicas de 29/08/2025, assinadas pelo Eng. Civil Bráulio Conrado
Simões (CREA 506.9339.765, ART 2620250696159) [3].

| O que é instalado | Finalidade | Dimensão observada |
|---|---|---|
| Conjunto motobomba anfibia de captação de água bruta (EEAB) | Sucção de água bruta para a ETA | **3 conjuntos** (2 operacionais + 1 reserva); painel elétrico com **1 inversor por bomba**, IHM, seccionadoras, botões de emergência e seletores; IP adequado para instalação abrigada; acompanhamento técnico para instalação e start-up; ensaios de desempenho ISO 9906:2012 Gr2B e/ou ANSI/HI 14.6 Gr2B, ensaios elétricos e hidrostáticos em fábrica |
| Conjunto motobomba booster da ETA | Bombeamento de água tratada | **1 conjunto** especificado: vazão **360 m³/h (100 L/s)**, altura manométrica **70 mca**, 2 estágios, 150 cv (112 kW), motor submersível IP68, **peso aproximado 860 kg**, flanges DN250 PN40 (sucção) e DN200 PN40 (descarga); acessórios: PT100 + controlador, sensor de nível com relé, filtro de equalização, cabos de alimentação 10 m / 70 mm² e de controle 10 m |
| ETA compacta pré-fabricada em PRFV | Tratamento de água potável | Capacidade nominal **100 L/s**, estruturada em **4 módulos de 25 L/s cada**; água bruta até 800 NTU; decantação de alta taxa com módulos lamelares ou Chevron 37,5 mm; filtros autolaváveis com leito duplo (areia + antracito); dosagem de coagulante, desinfetante e floretante; painel de comando elétrico e automação básica; conforme ABNT NBR 12.216 e Portaria GM/MS nº 888/2021 |
| Unidade de tratamento de resíduos (UTR) | Adensamento e desidratação de lodo | 2 tanques de equalização Ø4200 × 6300 mm em PRFV com sensor de nível ultrassônico; decanter centrífugo **12 m³/h**; UAP 2000 (unidade de polímero); conjuntos de motobomba para alimentação de tanques, adensadores, desidratação e dosagem de polímero; painéis elétricos e central pneumática |
| Sistema de telemetria e automação | Monitoramento remoto de poços e estações | Centrais remotas com CLP; sensores/transmissores de nível, vazão, pressão e temperatura (4-20 mA, certificação INMETRO/ANATEL); quadros IP-55; modem 4G/Wi-Fi; plataforma supervisória em nuvem; **prazo de entrega: até 90 dias após aprovação de desenhos**; suporte de calibração por 60 meses |

**Mão-de-obra na instalação:** **[observado]** o documento fixa **start-up, pré-operação (15 dias)
e operação assistida (15 dias)** — ou seja, **30 dias** de presença da equipe da contratada
depois do start-up [3]. **[observado]** o fornecedor é responsável por "instalação hidráulica,
elétrica e mecânica", "descarga, movimentação e fixação dos equipamentos", "interligações
elétricas e hidráulicas" [3]. **[estimativa]** 6 a 12 pessoas nesse período — raciocínio: uma UTR
com dois tanques, decanter, UAP e plataformas exige cerca de 4 a 6 especialidades (mecânica,
elétrica, instrumentação, automação, solda, operação) com sobreposição parcial em 15 dias;
sem fonte que fixe o número, o valor fica como ordem de grandeza.

### 2.2 Saneamento — elevatória de recalque e painel de comando (VISAN Videira/SC)

**Fonte:** termo de referência da requisição nº 198/2025 [2].

- **O que é instalado:** **1 painel de comando** para acionamento de **conjunto motobomba de
  150 cv**, com **inversor de frequência**, e **1 motor elétrico de indução trifásico de
  380 V, 125 cv** (eficiência mínima 95,4% IR3, 2 polos, 3600 rpm, IP-55, fator de serviço 1,25,
  carcaça 280 S/M para espaço reduzido, classe de isolamento F, PT100 de 3 fios nos mancais,
  içamento com olhal e alça para ponte rolante), com **acoplamento flexível tipo pneu** AX50,
  mancais de apoio dimensionados para empuxos axiais e radiais e **vida útil média de 40.000
  horas**.
- **Finalidade:** acionamento do conjunto motobomba da **Estação de Recalque de Água Tratada
  (ERAT) 2.2**, com partida com carga e **contra-válvula de retenção**, via inversor de
  frequência; a bomba é da marca IMBIL, modelo INI 80250, diâmetro de eixo 32 mm.
- **Dimensão observada:** 2 itens de fornecimento (1 painel + 1 motor); **1** instalação;
  número de pessoas **não informado** — a fonte exige "profissionais habilitados que possuam
  certificação NR 10", sob supervisão da VISAN, e aviso da data com **48 horas** de
  antecedência [2].
- **Prazos contratuais [observado]:** item 1 (painel, **fornecimento e instalação**) — até
  **90 dias** após a ordem de compra, instalado na ERAT 2.2 (Rua Bulcão Viana, 1347, bairro
  Floresta, Videira/SC); item 2 (motor, **só entrega**) — até **60 dias**, na sede da VISAN;
  vigência do contrato — **180 dias**; entrega e instalação por conta do fornecedor;
  **prospecto técnico** de todos os componentes do painel em **3 dias úteis** após o encerramento
  da fase de julgamento; **projeto elétrico** (folha de dados, esquema elétrico, diagrama de
  trefilar, marca/modelo dos componentes, prospectos e **ART**) em **15 dias úteis** para
  aprovação.
- **Checklist de entrega na ERAT 2.2 [observado]:** plaquetas de identificação do quadro;
  dimensões mecânicas; fechamento e trava das portas; distribuição dos componentes; lista de
  materiais; ligações de força e de comando com cores de fiação; anilhamentos; bitola de cabos e
  medidas de barramentos; fixação dos equipamentos; verificação das conexões; **ensaio de
  operação em carga nominal**; funcionamento dos equipamentos de medição e proteção;
  **parametrização** (inversor e multimedidor); **testes elétricos com o quadro energizado**;
  tensão aplicada e de descargas parciais; **ensaio de resistência de isolamento**; chaves
  seletoras de comando; comando manual e automático; multimedidor e horímetro; atuação das
  proteções e ajustes finais; fusíveis e disjuntores; **conformidade com os desenhos aprovados
  e execução do "conforme construído"** [2].

### 2.3 Saneamento — modernização de casas de bombas (DMAE Porto Alegre/RS)

**Fonte:** nota oficial de 28/10/2025 [1].

- **O que é instalado / finalidade:** modernização de **4 casas de bombas** nas Estações de
  Bombeamento de Águas Pluviais (Ebaps) **5 (Humaitá), 6 (Anchieta), 8 (Vila Farrapos) e 10
  (Sarandi)**, com: **reforma dos prédios**, **elevação de painéis elétricos**, **substituição de
  motores** e **instalação de geradores permanentes**.
- **Dimensão observada:** 4 unidades de instalação; valor de referência **R$ 50,3 milhões**;
  abertura da concorrência em 18/11/2025; justificativa pública: "fortalecer o sistema de
  drenagem e dar mais segurança à população", com "equipamentos modernos e energia assegurada
  mesmo em situações de emergência" [1].
- **Mão-de-obra e prazo de execução:** **não informados** na fonte consultada (notícia de
  imprensa). O projeto básico da DMAE foi localizado no portal da Prefeitura, mas o ficheiro não
  foi obtido na coleta (ver **Lacunas**).
- **[inferência]** O escopo mostra o perfil típico de **cliente que compra modernizeção de
  ativo existente**: o painel é parte do escopo do executor da obra, não uma encomenda avulsa —
  e o gerador permanente entra como **redundância** de energia, não como complemento.

### 2.4 Setor elétrico — sala elétrica de subestação (CEMIG/MG)

**Fonte:** requisitos técnicos para pré-homologação e homologação de salas elétricas para
subestações de distribuição (RTHP 02.111-PA/EA-32a) [10].

- **O que é instalado:** sala elétrica em dois padrões — **MIMC-MT** (Módulo Integrado de Manobra
  e Controle de Média Tensão) ou **MUCP** (Módulo Unitário de Controle e Proteção). Conteúdo
  mínimo por sala, conforme o código de material: (i) **equipamentos de supervisão, proteção e
  controle**; (ii) **conjunto de manobra em invólucro metálico de média tensão**; (iii)
  **serviços auxiliares**. Códigos: 921885 — SE com **dois transformadores de 25 MVA**;
  921886 — SE com **um transformador de 25 MVA**; 921958 — SE **sem** conjunto de manobra de MT,
  com supervisão/proteção/controle e serviços auxiliares [10].
- **Dimensão observada:** a sala é caracterizada por *conjuntos de manobra + proteção e
  supervisão + auxiliares*, não por contagem de peças; como referência de escala industrial para
  painéis SPCS, a LEFEE publica **~4.000 pontos elétricos por painel** e **30 painéis SPCS por
  mês** em capacidade de pico [12].
- **Gate de entrada [observado]:** para ser **pré-homologado**, o fornecedor precisa ser
  cadastrado na CEMIG, apresentar **histórico de fornecimento de salas elétricas similares** e
  ter realizado **ensaios de rotina, TAF e TAC**. **TAF** = Testes de Aceitação em Fábrica;
  **TAC** = Testes de Aceitação em Campo (conjunto de testes funcionais e operacionais) [10].
- **[inferência]** Na prática, o fornecedor novo paga duas vezes: o **custo do ensaio** e o
  **tempo de homologação** antes do primeiro faturamento. Para o modelo, "tempo até o primeiro
  faturamento" tem uma parcela que não aparece no lead time do equipamento.

### 2.5 O&G offshore — parada programada em plataforma (Heftos Engenharia)

**Fonte:** página institucional de atuação [8].

| Plataforma (Unidade) | Ano | Duração da campanha | Efetivo |
|---|---|---|---|
| P-19 (UO-BC) | 2015 | **11 dias** | **142 colaboradores** |
| P-20 (UO-BC) | 2015 | **30 dias** | **120 colaboradores** |
| P-33 (UO-BC) | 2015 | **30 dias** | **126 colaboradores** |

- **O que é instalado:** não é instalação de skid, mas **brownfield e modularização** —
  "fabricação e instalação em unidades em operação e/ou ambientes confinados", com exemplo no
  **bloco Golfinho 3 (Bacia do Espírito Santo)**; fabricação com **aços especiais (duplex)** com
  soldagem automática; preparação de superfície com **robô de hidrojateamento**; pintura
  automatizada de costados, com **mais de 36 mil m² de pintura em costado e zero acidentes de
  trabalho** [8].
- **Dimensão derivada [inferência]:** as três campanhas dão **4,0 a 4,6 pessoas por dia** de
  duração (142/11 = 12,9; 120/30 = 4,0; 126/30 = 4,2), isto é, a ordem de grandeza da
  *mão-de-obra com turnover alto* dentro de uma parada. O valor de 12,9 na P-19 (11 dias) sugere
  que as paradas curtas concentram pico de pessoal.
- **[observado]** O serviço é contratado "com planejamento detalhado e consistente" e
  experimenta "de pequenas intervenções até complexas modificações com parada de produção" [8].

### 2.6 Mineração — usina de pelotização em complexo existente (Samarco, Ponta Ubu/ES)

**Fonte:** sugestão de termo de referência para EIA/RIMA do projeto de instalação da 4ª usina de
pelotização da Samarco em Ponta Ubu, município de Anchieta/ES (CEPEMAR Serviços de Consultoria
em Meio Ambiente Ltda, Vitória/ES, CPM TR 004/08, revisão 02, abril/2008) [19].

- **O que é instalado:** uma **4ª usina de pelotização** em um complexo que **já opera com 3
  usinas**, projetada para **utilizar a infraestrutura comum** existente; o TR exige que o EIA
  "analise e proponha as condições de compatibilização desse complexo, na sua configuração
  ampliada, com o meio ambiente, no local proposto" [19].
- **Dimensão observada:** 1 nova unidade industrial integrada em 3 existentes; inventário de
  equipamentos do tipo skid **não informado** na fonte (é documento de licenciamento ambiental,
  não de engenharia de equipamentos) — ver **Lacunas**.
- **[inferência]** O caso de mineração tem duas características próprias que a tabela de
  skids não mostra: **licenciamento ambiental prévio à obra** e **dependência de
  infraestrutura compartilhada** — o que significa que a janela de instalação do equipamento
  novo depende de obras de infraestrutura de terceiros (e da própria mina).

### 2.7 Síntese da dimensão

| Caso | Skids / conjuntos | Outros equipamentos | Mão-de-obra observada |
|---|---|---|---|
| SAAE Amparo [3] | 3 motobombas (2+1), 1 ETA de 4 módulos, 1 UTR, 1 sistema de telemetria | painel/IHM/inversor por bomba, 4 tanques PRFV, decanter 12 m³/h, UAP 2000, transcritores e plataforma em nuvem | 15 dias de pré-operação + 15 dias de operação assistida (sem nº de pessoas) |
| VISAN Videira [2] | 1 painel de comando + 1 motor 125 cv + 1 acoplamento | inversor de frequência, PT100, seccionadoras, IHM | equip. com certificação NR-10, sem nº |
| DMAE Porto Alegre [1] | 4 casas de bombas (Ebaps 5, 6, 8, 10) | painéis elevados, motores substituídos, geradores permanentes | não informado |
| CEMIG [10] | n/a (salas elétricas) | manobra MT + proteção/supervisão + auxiliares, por SE de 1 ou 2 transformadores de 25 MVA | não informado |
| Heftos offshore [8] | n/a (brownfield) | fabricação duplex, hidrojateamento, pintura de costados | **120 a 142 colaboradores**, 11 a 30 dias |
| Samarco Ponta Ubu [19] | 4ª usina de pelotização (integrada) | infraestrutura comum compartilhada com 3 usinas | não informado |

---

## 3. Tipos de instalação e as suas restrições

### 3.1 Industrial (planta, área classificada, NR-10 / NR-17)

- **[observado]** O gate legal da instalação elétrica é a NR-10: **10.8.1** — trabalhador
  qualificado é aquele que comprova curso específico na área elétrica reconhecido pelo Sistema
  Oficial de Ensino; **10.8.2** — PLH é o qualificado com registro no conselho de classe;
  **10.8.3** — trabalhador capacitado é o que recebe capacitação sob orientação de PLH e
  trabalha sob sua responsabilidade [15]. **[observado]** **10.13.1** — só é considerada
  desenergizada a instalação *liberada para trabalho*, na sequência: seccionamento ou
  desligamento → constatação de ausência de tensão → **impedimento de reenergização** →
  constatação de ausência de tensão para aterramento temporário com equipotencialização →
  proteção dos elementos energizados na zona controlada e proteção contra arco elétrico →
  sinalização de impedimento de reenergização → delimitação e sinalização da área de trabalho;
  **10.13.2** — o estado desenergizado se mantém até autorização para reenergização, com
  sequência inversa (retirar obstáculos, ferramentas, imediações, aterramento temporário,
  proteções, sinalização, religamento); **10.13.3** — a organização deve garantir o estado de
  desenergização durante toda a execução [15].
- **[observado]** Exigência contratual equivalente, com nome e prazo: a VISAN exige
  "profissionais habilitados que possuam **certificação NR 10**", sob supervisão da autarquia, e
  a **certificação NR-10 deve ser enviada antes da instalação** [2].
- **[observado]** Em área classificada, o requisito é adicional: "energização, testes em máquinas,
  trabalho em altura, espaço confinado e áreas classificadas exigem profissional habilitado e os
  procedimentos da planta" [7]. **[inferência]** Para o modelo, *habilitação NR-10 (e NR-12)* é
  um **pré-requisito verificável** do marco de instalação, e um documento a anexar — não uma nota
  de texto.
- **[observado]** A pré-condição física do comissionamento é a **completação mecânica**,
  verificada por disciplina (mecânica, tubulação, elétrica, instrumentação e automação), com
  dossiês de montagem e registros de inspeção, **pré-comissionamento concluído** (limpeza, testes
  de estanqueidade, verificação de malhas, megagem, conferência de proteções), **utilidades
  estáveis** (energia, ar comprimido, água e vapor), sistemas de segurança verificados
  (intertravamentos, parada de emergência, detecção e combate a incêndio), **equipe de operação
  definida** e insumos programados [7].
- **[observado]** NR-13: aplica-se a caldeiras acima de 60 kPa, vasos de pressão com P.V > 8, e
  tubulações com fluidos de classe A ou B ligadas a esses equipamentos; **13.3.10** — a
  documentação dos equipamentos abrangidos deve permanecer à disposição de operadores,
  manutenção, inspeção, CIPA e representação sindical, com pleno acesso [23]. **[inferência]**
  Um skid com linha de processo pressurizada herda da NR-13 uma obrigação de *documentação
  disponível* — no modelo, isso é um artefato com prazo de retenção.
- **[inferência]** O que muda no planeamento: o prazo de instalação **não** começa na chegada do
  equipamento — começa na **liberação dos pré-requisitos** (utilidades, liberação de área,
  pré-comissionamento concluído). Sem eles, a equipe fica em campo sem poder testar.

### 3.2 Comercial (edifício, subestação, casa de bombas)

- **[observado]** O caso da Polícia Civil do RS é o arquétipo do cliente comercial sem estrutura:
  bomba submersa de drenagem de subsolo (abaixo do nível da rede de esgoto pluvial do DMAE) e
  **quadro de comando** para proteção elétrica contra queima, com serviço contractuado de
  **segunda a sexta, 08:30 às 18:00**, executado por empresa registrada no **CREA** com
  **engenheiro responsável** e **ART** [5]. **[inferência]** O padrão de "edifício com casa de
  bombas" tem janela de entrada **durante o expediente**, o que reduz a janela efetiva de
  instalação para o turno da noite ou o fim de semana — e transforma horário em restrição de
  cronograma.
- **[observado]** Em subestação, o cliente exige conformidade documentada antes da obra:
  pré-homologação/homologação, ensaios de rotina, TAF e TAC, e documentação de homologação
  junto ao pedido [10]. **[observado]** A LEFEE descreve o parque industrial equivalente:
  800 m² de área fabril em Pinhais/PR, 30 painéis SPCS por mês em capacidade de pico, ~4.000
  pontos elétricos por painel, ISO 9001/14001/45001, **3 a 15 dias de entrega** [12].
- **[inferência]** O que muda no planeamento: **dependência de terceiros** (a concessionária que
  homologa, a propriedade do imóvel, a rede de medição) e **restrição de horário**, o que
  transforma a "janela de instalação" em um parâmetro de agendamento, não de duração.

### 3.3 Agrícola e irrigação

- **[observado]** A especificação do SAAE Amparo mostra o que a agricultura industrial exige do
  sistema de bombeamento: **painel de comando elétrico com 1 inversor por bomba**, IHM, chaves
  seccionadoras, botões de emergência e seletores, com **grau de proteção IP adequado para
  instalação abrigada**, **acompanhamento técnico para instalação e start-up** e ensaios de
  desempenho **ISO 9906:2012 Gr2B** e/ou **ANSI/HI 14.6 Gr2B** [3].
- **[inferência]** O pivô e a irrigação têm duas características que a indústria não tem:
  **calor e poeira** (IP e caixa de ligação, termicidade) e **janela sazonal** — a instalação
  só é útil antes do ciclo de irrigação, o que cria um **deadline duro** que não existe na
  indústria.
- **[observado]** O mesmo pacote é vendido como "sistema de automação e telemetria" com
  **suporte e calibração por 60 meses** e **contrato de manutenção/calibração mínimo de 5 anos**
  (primeiro ano pode ser isento) [3]. **[inferência]** Em agro, o modelo de receita e de
  relacionamento é diferente do industrial: há **contrato de suporte plurianual** atrelado ao
  equipamento instalado, e o modelo de forecasting deve separar *entrega* de *contrato de
  suporte*.

### 3.4 Mineração

- **[observado]** A NR-22 é a norma que organiza tudo na mina: ela se aplica a minerações
  subterrâneas e a céu aberto e tem capítulos específicos para **Instalações Elétricas (22.20)**,
  **Máquinas, Equipamentos, Ferramentas e Instalações (22.11)**, **Tratamento e Revestimentos de
  Aberturas Subterrâneas (22.16)**, **Depósito de Estéril, Rejeitos e Produtos (22.26)** e
  **Informação, Qualificação e Treinamento (22.35)** [16].
- **[observado]** Para a instalação elétrica em mina, a NR-22 é mais específica que a NR-10:
  **22.20.1** — nos trabalhos em instalações elétricas o responsável pela mina deve assegurar a
  presença de **pelo menos um eletricista**; **22.20.4** — os locais de instalação de
  transformadores e capacitores, seus **painéis** e dispositivos de operação devem ser
  ventilados e iluminados (ou projetados para ambiente confinado), construídos e ancorados de
  forma segura, **protegidos e sinalizados** com zona de perigo, não usados para outra finalidade
  e dotados de **extintores portáteis** adequados; **22.20.5** — cabos, instalações e
  equipamentos elétricos protegidos contra impactos, água e agentes químicos; **22.20.6** —
  serviços de manutenção ou reparo **só** com o equipamento desligado, etiquetado, bloqueado e
  aterrado; **22.20.6.1** — o bloqueio usa **cadeado e etiquetas** com horário e data, motivo da
  manutenção e nome do responsável [16].
- **[observado]** A NR-22 tem ainda capítulos de **paralisação e retomada de atividades nas minas
  (22.34)** e de operações de emergência (22.32) [16] — **[inferência]** isto significa que
  parada programada em mina é um **evento regulado**, com procedimento, não uma decisão
  comercial.
- **[inferência]** O que muda no planeamento: **três** camadas a mais que na indústria — (a)
  instalação elétrica em mina exige quadro em local ventilado, iluminado, protegido, sinalizado
  e com extintor, o que é custo de **obra civil** do cliente, não do fornecedor; (b) o bloqueio
  de energia é documentado e nominalmente responsável [16]; (c) a parada é regulada.

### 3.5 Offshore versus onshore

- **[observado]** Em offshore, a NR-37 organiza a relação entre a operadora e quem executa:
  **37.10.1** — para comissionamento, ampliação, modificação e reparo naval, descomissionamento
  e desmonte aplicam-se, além do capítulo, os requisitos da **NR-34**, independentemente do
  local; **37.10.1.1** — em operações simultâneas a bordo, os serviços devem ser precedidos de
  **análise de riscos**, iniciados só após as medidas de prevenção, precedidos de **permissão de
  trabalho e de entrada em espaço confinado**, e acompanhados por **profissional de segurança do
  trabalho**, com limites de permissões por profissional; **37.10.1.1.1** — o profissional de
  segurança não pode exercer outra tarefa durante o acompanhamento contínuo; **37.10.2** — a
  operadora deve protocolar comunicação prévia, em sistema eletrônico da inspeção do trabalho,
  com **no mínimo 30 dias de antecedência**, para **paradas programadas**, acoplamento de
  unidade de manutenção e segurança e aumento de lotação; **37.10.2.2** — a comunicação deve
  conter plataforma, **cronograma**, **quantitativo estimado de trabalhadores**, dados das
  empresas prestadoras (razão social, endereço e **CNPJ**) e o **limite de lotação** antes e
  durante; **37.10.3** — comunicado de descomissionamento em até **30 dias** [17].
- **[observado]** O que isso significa em números: a Heftos executou campanhas de **11 e 30
  dias** com **120 a 142 colaboradores** em três plataformas [8], e a NR-37 exige **30 dias de
  antecedência** para a parada programada [17]. **[inferência]** O lead time do offshore é
  dominado por **janela e logística**, não por fabricação: fabricar em terra, transporte
  marítimo, içamento e instalação dentro de uma parada já comunicada.
- **Comparação [inferência]:** onshore, o cliente agenda e a obra é faseada; offshore, o cliente
  *communica* a parada 30 dias antes, e tudo — inclusive a quantidade de gente — precisa caber
  num limite de lotação aprovado pela Autoridade Marítima [17].

### 3.6 Quadro comparativo: o que muda no planeamento

| Dimensão | Industrial (planta) | Comercial (edifício / subestação) | Agro / irrigação | Mineração | Offshore |
|---|---|---|---|---|---|
| Quem dá a entrada no site | Cliente libera área e utilidades [3][7] | Cliente, por turnos e horário [5] | Cliente, por janela sazonal | Responsável pela mina [16] | Operadora da instalação [17] |
| Restrição dominante | Pré-requisitos de comissionamento [6][7] | Horário e dependência de terceiros [5][10] | Deadline sazonal **[inferência]** | NR-22: quadro, bloqueio, parada programada [16] | Parada comunicada com 30 dias e limite de lotação [17] |
| Tamanho típico do time | 4 a 12 pessoas por skid **[estimativa]** | 2 a 4 pessoas **[estimativa]** | 4 a 10 pessoas **[estimativa]** | Time da mina + equipe NR-10 [16] | 120 a 142 por plataforma/campanha [8] |
| Duração típica do bloco de instalação | 1 a 4 semanas **[estimativa]** | 2 a 10 dias **[estimativa]** | 1 a 3 semanas **[estimativa]** | Duração da parada | 11 a 30 dias [8] |
| Documentação que bloqueia | ART, prospectos, laudos [2] | Homologação do material [10] | Laudos de performance ISO 9906/HI 14.6 [3] | ART, PGR, CIPAMIN [16] | Permissão de trabalho, análise de riscos [17] |
| Ganho de escala da parada | Médio | Baixo | Médio **[inferência]** | Alto | Alto [8] |

---

## 4. Janela de instalação no local: de "equipamento pronto" a "comissionado"

### 4.1 A sequência, que é sempre a mesma

**[observado]** A SGS descreve o comissionamento em **cinco fases**: planejamento do
comissionamento; **complementação mecânica**; **pré-comissionamento**; **comissionamento**; e
**operação assistida** — e em **cinco estágios**: pré-comissionamento (equipamento único,
disciplina única), comissionamento a frio (vários equipamentos, várias disciplinas),
comissionamento a quente e start-up (processo, múltiplos sistemas, áreas), teste de desempenho
(toda a planta) e operação (produção otimizada) [6]. **[observado]** O **cronograma deve ser
elaborado antes** de iniciar as atividades de comissionamento, para que requisitos de prazo,
custo, segurança e qualidade sejam atendidos; cada pacote de comissionamento tem **check-list
próprio** e cada componente tem check-list que **valida ou reprova** os testes [6].
**[observado]** O comissionamento "normalmente ocorre na fase de construção e montagem" e os
projetos industriais são divididos em seis etapas: gerenciamento, viabilidade técnico-econômica,
engenharia, suprimentos, construção e pré-operação/testes [6].
**[observado]** A Authomathika descreve o mesmo encadeamento do lado do pré-requisito: só se
parte quando a montagem está concluída e verificada por disciplina (mecânica, tubulação, elétrica,
instrumentação e automação), o pré-comissionamento está concluído, as utilidades estão estáveis,
os sistemas de segurança verificados, a equipe de operação definida e a matéria-prima
programada [7].

### 4.2 Números observados de janela

| Caso | Marco | Número observado | Fonte |
|---|---|---|---|
| VISAN Videira [2] | Ordem de compra → entrega **e instalação** do painel | **90 dias** | [2] |
| VISAN Videira [2] | Ordem de compra → entrega do motor (sem instalação) | **60 dias** | [2] |
| VISAN Videira [2] | Aprovação do projeto elétrico (com ART) antes de fabricar | **15 dias úteis** | [2] |
| VISAN Videira [2] | Prospecto técnico de todos os componentes após o julgamento | **3 dias úteis** | [2] |
| VISAN Videira [2] | Aviso prévio da data de instalação | **48 horas** | [2] |
| VISAN Videira [2] | Vigência do contrato | **180 dias** | [2] |
| SAAE Amparo [3] | Telemetria: aprovação de desenhos → entrega | **até 90 dias** | [3] |
| SAAE Amparo [3] | Start-up → pré-operação → operação assistida | **15 dias + 15 dias** | [3] |
| SAAE Amparo [3] | Contrato de suporte e calibração de transmissores | **60 meses** (manutenção mínima 5 anos) | [3] |
| EEE Novo Mundo [4] | Prazo de execução da obra de adequação | **até 6 meses** | [4] |
| EEE Novo Mundo [4] | Vigência do contrato | **12 meses** | [4] |
| Heftos offshore [8] | Duração da campanha de parada | **11 a 30 dias** | [8] |
| NR-37 [17] | Comunicação prévia de parada programada | **mínimo 30 dias** | [17] |
| NR-37 [17] | Comunicado de descomissionamento | **até 30 dias** | [17] |
| NR-22 [16] | Paralisação e retomada de atividades nas minas | capítulo próprio (22.34) | [16] |

### 4.3 Quem decide a data

**[observado]** A evidência é unânime: **o cliente final decide**. Em [2], a instalação é
contratada com o fornecimento, mas a data é **avisada pela contratada com 48 h de antecedência e
exercida sob supervisão da VISAN** — a autarquia é o dono do cronograma. Em [3], a contratante
*libera área e pontos de utilidades*, e é ela quem recebe "start-up, pré-operação e operação
assistida". Em [17], é a **operadora da instalação** que protocola a parada, com 30 dias, e que
comunica o **limite de lotação** da plataforma. Em [16], em mina, é o **responsável pela mina**
que assegura a presença do eletricista e que executa o bloqueio documentado.

**[inferência]** Consequência direta e verificável para o modelo: **a TW nunca é dona da data de
instalação**. Ela é dona de três marcos: *fabricação concluída*, *ensaio de fábrica concluído* e
*expedição*. Da data de instalação em diante, o plano é do cliente — e a TW precisa **entregar
contra um marco do cliente**, não prometer uma data de site.

**[inferência]** Há um quarto ator, o **integrador**, que em O&G compra a janela: a Heftos
descreve planejamento de paradas "baseados em um planejamento detalhado e consistente" [8], e a
NR-37 exige que a comunicação prévia traga o *quantitativo estimado de trabalhadores* [17] — ou
seja, o integrador é quem fecha a **composição** da equipa que entra.

### 4.4 Síntese numérica (com marcação honesta)

- **[observado]** O ancoradouro mais firme para o onshore: **90 dias** entre a ordem de compra e o
  equipamento **instalado** [2], e **90 dias** entre a aprovação de desenhos e a entrega [3].
- **[inferência]** Como os 90 dias de [2] só começam a correr *depois* da ordem de compra e a
  fabricação depende da aprovação de projeto (15 dias úteis) [2], e como o comissionamento em
  [3] acrescenta 30 dias de presença após o start-up, a decomposição plausível é:
  **projeto e aprovação (~2 a 4 semanas) → fabricação e ensaio (~6 a 10 semanas) → expedição e
  instalação (~1 a 3 semanas) → comissionamento e partida (~2 a 6 semanas)**.
- **[estimativa]** *Janela total* "equipamento pronto → instalado e comissionado", onshore, para
  skid de bombeamento em planta: **30 a 90 dias**, com **60 dias** como valor modal. Raciocínio:
  o piso vem da necessidade de transitório — e nos dois casos observados o relógio só corre
  depois de marcos de projeto aprovados, de modo que o que resta entre "pronto" e "comissionado"
  é expedição + instalação + comissionamento, que os documentos de [6] e [7] sequenciam em
  blocos curtos; o teto vem de [4], em que uma adequação de EEE com mais de 20 anos consome
  6 meses de obra, e de [3], em que o comissionamento acrescenta 30 dias isoladamente.
  **Não existe fonte pública que fixe esse intervalo**: o número é uma inferência ancorada, não
  uma observação.
- **[estimativa]** *Mão-de-obra de instalação*, onshore, por skid: **4 a 12 pessoas durante 1 a 4
  semanas**. Raciocínio: o bloco de instalação exige equipe habilitada NR-10 [2][15], mais
  mecânica, instrumentação e comissionamento [6][7]; e a offshore dá a ordem de grandeza do
  *turnover* em parada — 4,0 a 4,6 pessoas por dia de campanha [8], com pico de 12,9 na parada de
  11 dias [8]. **Sem fonte que fixe o número onshore**: é ordem de grandeza transferida do
  caso ancorado.

---

## 5. Conteúdo do skid: BOM, responsabilidades e filas de espera

### 5.1 BOM típica observada

**[observado]** A definição de um skid na prática industrial brasileira: "reúne, em uma **única
base metálica**, todos os componentes essenciais do processo, como **bombas, válvulas, tubulações,
instrumentação e automação**", e o skid é "engenheirado, **montado e testado em fábrica**", com
documentação completa incluindo **P&ID, memorial de cálculo e Data Book** [9].

**[observado]** O que os documentos públicos põem dentro do skid, por caso:

| Item de BOM | Observações concretas | Fonte |
|---|---|---|
| Base / skid metálico | Base metálica única, integrada; conjunto projetado, montado e testado em fábrica | [9] |
| Bomba | Centrífuga 2 estágios, 150 cv, 360 m³/h, 70 mca, carcaça/difusor em ferro fundido nodular GGG40, rotor em GGG40 ou ASTM A-48 CL30, eixo SAE 4140/420C com revestimento em carbeto de tungstênio, anéis de desgaste em bronze TM-23, selo mecânico com faces em carbeto de tungstênio/silício; flanges DN250 PN40 / DN200 PN40 (ISO 2531); **peso ≈ 860 kg** | [3] |
| Motor (elétrico) | 125 cv, 380 V, 2 polos, 3600 rpm, IP-55 mínimo, IR3 ≥ 95,4%, fator de serviço 1,25, auto-ventilado IC411, carcaça 280 S/M, classe F, PT100 de 3 fios nos mancais, eixo sólido, rolamentos com vida útil de 40.000 h, olhal/alça para içamento por ponte rolante; alternativa submersível 150 cv IP68 com refrigeração pelo fluido bombeado | [2][3] |
| Acoplamento e mancais | Acoplamento flexível tipo pneu AX50 compatível com eixo de 32 mm; mancais de apoio projetados para empuxos axiais e radiais, trabalho contínuo pesado, vida útil média de 40.000 h | [2] |
| Quadro / painel de comando | Inversor de frequência por bomba; IHM; chaves seccionadoras; botões de emergência; seletores manual/automático; grau de proteção IP adequado para instalação abrigada (IP-55 em campo); parametrização de inversor e multimedidor; ensaios com quadro energizado | [2][3] |
| Instrumentação | Sensor PT100/RTD com controlador; sensor de nível de fluido com relé; filtro de equalização de pressão; medição de vazão (ultrassônico clamp-on ou inserção DN 300-400), pressão (até 300 mca), temperatura (0-40 °C), todos com sinal 4-20 mA e certificação INMETRO/ANATEL | [3] |
| Tubulação e conexões | Flanges ISO 2531, conexões DN250/DN200 PN40; barriletes e tubulações em PRFV (ETA) ou aço; sistemas de drenagem, válvulas e conexões hidráulicas inclusas | [3] |
| Automação / supervisão | Central remota com CLP (mín. 12 entradas digitais, 4 analógicas 4-20 mA, 2 saídas de cada tipo), IHM touchscreen ≥ 4", modem 4G/Wi-Fi, plataforma supervisória em nuvem, AES-128 | [3] |
| Pintura | Epóxi anticorrosiva (preto ou padrão do fabricante) | [3] |
| Documentação | P&ID, memorial de cálculo, Data Book, manual de instalação/operação, ART, plano de inspeção e teste (PIT) | [3][9] |

### 5.2 O que vem do fornecedor e o que vem do cliente

**[observado]** A partilha mais explícita do dossiê é a da UTR do SAAE Amparo [3]:

| Fornecedor (vendedora) | Cliente (comprador, SAAE Amparo) |
|---|---|
| Fornecimento de manuais técnicos e ART | Licenças ambientais e **obras civis** |
| **Instalação hidráulica, elétrica e mecânica** | **Liberação de área e pontos de utilidades** (água, energia, ar comprimido) |
| Descarga, movimentação e fixação dos equipamentos | Produtos químicos e caçambas para resíduos |
| Interligações elétricas e hidráulicas | Guarda de ferramentas e materiais |
| **Start-up, pré-operação (15 dias) e operação assistida (15 dias)** | Alterações estruturais não previstas |

**[observado]** Na ETA compacta de 4 módulos [3], o escopo do fornecedor inclui **projeto
executivo completo e ART**, **transporte dos módulos até o local**, **montagem hidromecânica e
elétrica**, **comissionamento, start-up e assistência à operação inicial**; e o da contratante:
**obras civis (bases, casa de química, tanques auxiliares)**, **fornecimento de energia, água bruta
e infraestrutura de apoio** e **licenciamento ambiental**.

**[observado]** O caso da VISAN inverte o foco: a instalação do painel **é** do fornecedor
("FORNECIMENTO E INSTALAÇÃO"), mas a **aprovação do projeto elétrico é do cliente** e a
**supervisão da instalação é do cliente** [2]. **[observado]** E o caso da Polícia Civil RS mostra
o extremo: cliente **sem** mão de obra e **sem** material, que contrata alguém para manter
bomba e quadro [5].

**[inferência]** Portanto, a fronteira não é entre *fornecedor* e *cliente*, mas entre
**projeto/produção** (fornecedor) e **obra civil, energia, licenças e autorização de entrada**
(cliente). É essa fronteira que define a data de instalação: ela não depende do fornecedor,
depende do cliente.

### 5.3 Onde estão as filas de espera reais

**[observado]** *Componente de catálogo, motor:* a Multmotores publica, para motores trifásicos ABB
M3BP (1,1 kW a 30 kW), **"Em estoque — Pronto para entrega"**, com **1-2 dias úteis** de
processamento e **3-10 dias úteis** de entrega conforme a região [14]. **[inferência]** Portanto, o
motor **de catálogo não é a fila** — desde que a potência, a carcaça e o tipo de partida pedidos
existam no catálogo.

**[observado]** *Painel customizado:* a LEFEE publica **3 a 15 dias de entrega** para painéis SPCS
com 800 m² de área fabril e 30 painéis/mês em pico [12]. **[inferência]** O gargalo do painel é
**projeto + homologação do cliente**, não a oficina: em [2] o painel de comando para motobomba de
150 CV leva 90 dias da ordem de compra à instalação, e em [10] a homologação exige ensaios de
rotina, TAF e TAC.

**[observado]** *Quadro de catálogo:* a BN Comercial Elétrica publica **prazo final de até 40 dias
úteis**, com códigos de rastreio que chegam dos fornecedores em **1 a 7 dias úteis** [13].
**[inferência]** O prazo de 40 dias úteis é o piso para compra "de prateleira" via revenda —
irrelevante para skid, mas relevante se o modelo misturar linhas de produto.

**[observado]** *Instrumentação e automação:* a especificação do SAAE Amparo fixa **prazo de
entrega de até 90 dias após aprovação de desenhos** para o sistema de telemetria (centrais
remotas, transmissores, CLP, IHM, plataforma em nuvem) [3], e contrato de suporte/calibração por
**60 meses** [3]. **[observado]** Em contrato com a Emerson: **entregas podem ser parceladas ou
antecipadas**, **reserva de domínio** até a quitação (o cliente é fiel depositário até o último
pagamento), **armazenagem de 0,5% por semana** da fatura quando o faturamento ou despacho é
atrasado por solicitação ou impedimento da contratante, e **multa de cancelamento de 40%** do
valor do pedido — **isento** se o cancelamento ocorrer até **10 dias** da colocação do pedido ou
**1/10 do prazo contratual**, o que ocorrer primeiro [11].

**[observado]** *Base soldada e pintura:* a referência setorial mais direta é a da Heftos, que
descreve fabricação com **aços especiais (duplex)** e **solda automática**, preparação de
superfície com **robô de hidrojateamento** e **pintura automatizada de costados**, com **36 mil
m² de pintura em costado** e zero acidentes [8]. **[inferência]** O lead time de chapa soldada e
pintura acompanha o do desenho e do tratamento de superfície, não o da montagem mecânica:
hidrojateamento e pintura são operações de ativo — não de bancada — e por isso ficam **fora**
da oficina da TW, no fornecedor de tratamento de superfície, ou dentro dele com fila própria.

**[inferência]** *Síntese das filas, em ordem de impacto no prazo total:* (1) **aprovação de
projeto pelo cliente**; (2) **homologação/qualificação do fornecedor** no cliente; (3)
**instrumentação e automação** (90 dias após aprovação de desenhos, em [3]); (4) **fabricação da
base soldada com tratamento de superfície e pintura**; (5) **painel sob medida**, que é o mais
rápido dos industrializados (3-15 dias de oficina em [12]) mas depende de (1); (6) **motor e itens
de catálogo**, praticamente sem fila (1-2 dias úteis em [14]).

### 5.4 Riscos contratuais que movem a data

**[observado]** Multa de cancelamento de **40%**, com isenção por até 10 dias da ordem ou 1/10 do
prazo contratual [11] → **[inferência]** o modelo deve ter *data de liberação do pedido* (e não
apenas *data de pedido*), porque é ela que define quanto do prazo contratual já foi consumido.
**[observado]** Entregas parceladas [11] → **[inferência]** uma linha de pedido pode ter
**várias expedições**, com parte dos dados entregues antes do resto; o modelo precisa suportar
entrega parcial sem dar o pedido por concluído. **[observado]** Armazenagem de 0,5%/semana [11] →
**[inferência]** atraso imputável ao cliente custa dinheiro e deve aparecer como *atraso do
cliente*, distinto do atraso do fornecedor. **[observado]** Checklist de entrega com **22+ itens de
verificação**, incluindo ensaio em carga nominal e testes com o quadro energizado [2] →
**[inferência]** a aceitação do objeto é um *conjunto de evidências*, e a data de "instalado e
comissionado" é a data em que o checklist fecha — não a data em que a equipe saiu do site.

---

## 6. O que isto significa para o nosso modelo

Oito conclusões operacionalizáveis. Cada uma traz: o que se observa, o campo ou a fórmula que
acrescentar ao modelo de dados, e a hipótese de distribuição que o modelo deve assumir.

**C1 — O objeto planado é a *linha de pedido com marcos*, não o pedido.**
**[observado]** Cada caso mostra a mesma cadeia: aprovação de projeto (VISAN: 15 dias úteis, com
ART) → fabricação (painel: 90 dias da OC; painel SPCS: 3-15 dias de oficina) → ensaio de
fábrica (TAF) → expedição → instalação (aviso de 48 h) → comissionamento a frio → a quente/
start-up → teste de desempenho [2][6][10].
**Implicação para o modelo:** entidade "linha_pedido" com "marcos[]", cada marco com "dono"
∈ {cliente, integrador, fabricante}, "pre_requisitos[]", "duracao_esperada", "data_planejada",
"data_real", "evidencia_de_aceite". **Regra:** a data de promessa ao cliente é a soma das durações
dos marcos **a partir do marco cujo pré-requisito está satisfeito** — nunca a soma de todas as
durações desde o pedido.

**C2 — A duração de cada marco é uma distribuição, e tem dono.**
**[observado]** Um mesmo item (painel de comando) aparece com 90 dias da OC à instalação [2], 3 a 15
dias de oficina para painel SPCS [12] e 40 dias úteis para quadro de catálogo [13]; a campanha
offshore aparece com 11 e 30 dias [8].
**Implicação para o modelo:** "duracao_marco" como variável aleatória por classe de marco, com
**mediana** a partir dos casos observados e caudas largas. **Hipótese de distribuição
[estimativa]:** log-normal por marco de fabricação (cauda direita longa por dependência de
terceiros), **weibull com forma k ≈ 2 a 3** para as fases de execução com pré-requisito
(completação mecânica, comissionamento), porque o risco de atraso é de *início* (falta de
liberação), não de *duração* pura. **Não usar média**: em [2] o prazo contratual de 90 dias
convive com um de 60 dias para o mesmo fornecedor no mesmo pedido — a média dos dois (75)
descreve um pedido que não existe.

**C3 — A data de instalação é do cliente; a TW controla só até a expedição.**
**[observado]** Em [2] a data é avisada pela contratada com 48 h de antecedência e a instalação
exerce sob supervisão da VISAN; em [3] o cliente libera área e pontos de utilidades; em [17] a
operadora da instalação comunica a parada com 30 dias e define o limite de lotação; em [16] é o
responsável pela mina que assegura o eletricista e o bloqueio documentado.
**Implicação para o modelo:** campo "data_instalacao_acordada" com "responsavel" ∈ {cliente,
integrador, TW} e campo "data_expedicao" (dono: TW). **Fórmula:**
"atraso_instalacao = max(0, data_inicio_real − data_instalacao_acordada)", classificado em
"atraso_cliente" (pré-requisito ou utilidades) vs "atraso_fornecedor" (fabricação) — e o forecast
de promessa ao cliente **não pode incluir o primeiro**.

**C4 — O pré-requisito de instalação é um conjunto de objetos verificáveis.**
**[observado]** Completação mecânica verificada por disciplina, pré-comissionamento concluído
(limpeza, estanqueidade, malhas, megagem, proteções), utilidades estáveis, intertravamentos e
parada de emergência verificados, equipe de operação definida, insumos programados [7];
documentação NR-10 da equipe **antes** da instalação [2]; ART e projetos aprovados [2][3].
**Implicação para o modelo:** "pre_requisitos[]" como objetos com "status" e "documento_anexo"
(certificação NR-10, ART, prospectos, P&ID, Data Book, ensaios de fábrica). **Fórmula de
prontidão:** "prontidao_instalacao = |pre_requisitos_ok| / |pre_requisitos_totais|". A instalação
só entra no plano com prontidão = 1; antes disso, há um marco "aguardando liberação", que é
justamente onde os 6 meses de [4] se escondem.

**C5 — O BOM do skid é razoavelmente estável e cabe em uma taxonomia de 8 grupos.**
**[observado]** Base/base metálica, bomba, motor, acoplamento e mancais, quadro de comando,
instrumentação, tubulação e conexões, automação/supervisão, mais pintura e documentação
([2][3][9]).
**Implicação para o modelo:** tabela "componente_skid" com 8 famílias e atributos por família
(família 1: "n_equipamentos", "peso_unitario_kg", "fornecedor" ∈ {TW, cliente, terceiros};
família 4 — motor: "potencia_cv", "tensao", "ip", "n_polos"; família 6 — instrumentação: "tipo",
"faixa", "sinal"). **Fórmula:** "peso_total_skid = Σ (n_i × peso_unit_i)" — com o **860 kg** do
conjunto de 150 cv de [3] como âncora de ordem de grandeza. **[inferência]** a mesma estrutura
serve para o quadro (famílias 4 e 6 + instrumentação) porque o cliente compra painel e motor
juntos [2].

**C6 — As filas de espera são hierárquicas e precisam de campos separados.**
**[observado]** Catálogo quase sem fila (1-2 dias úteis [14]); painel sob medida rápido de oficina
(3-15 dias [12]) mas travado por aprovação de projeto (15 dias úteis [2]) e por homologação do
cliente (TAF/TAC [10]); instrumentação e automação com 90 dias após aprovação de desenhos [3];
instrumentação comprada de terceiro com entrega parcelada e reserva de domínio [11].
**Implicação para o modelo:** "componente.origem" ∈ {catálogo, sob_medida, terceiro} e
"componente.fila" com "origem_do_atraso" ∈ {fornecedor, cliente, terceiro, logística}.
**Fórmula:** "lead_time_total = max(Σ lead_time_dep (cadeia interna), Σ lead_time_paralelo
(componentes de terceiros))" — o caminho crítico atravessa componentes comprados, não a montagem.

**C7 — O gate de homologação é pré-condição de receita, não burocracia.**
**[observado]** A CEMIG exige cadastro, histórico de fornecimento similar e ensaios de rotina,
TAF e TAC para pré-homologação [10]; a VISAN desclassifica o licitante que não entregue
prospectos em 3 dias úteis e exige laudos de amostra antes da adjudicação [2].
**Implicação para o modelo:** entidade "homologacao" (cliente, escopo, status, custo, data) com
campo "data_liberacao_comercial"; e uma métrica de pipeline **time-to-first-faturamento**
separada do lead time do produto. **[inferência]** Para a TW, cuja escala é de oficina [24], essa
métrica vale mais que o lead time de motor.

**C8 — A aceitação é um checklist, e a data de fim é a data do checklist.**
**[observado]** O checklist da VISAN tem mais de 20 itens, incluindo ensaio em carga nominal,
parametrização, testes com o quadro energizado e "conforme construído" [2]; a SGS exige
check-list por pacote, que **valida ou reprova** os testes [6]; a CEMIG exige TAF (fábrica) e TAC
(campo) [10].
**Implicação para o modelo:** "aceitacao" como lista de itens com evidência (foto, laudo,
assinatura, número de série), "itens_pendentes" como **punch list** com dono e prazo; a data de
"comissionado" é "max(data_fechamento_checklist, data_recebimento_definitivo)". **[inferência]**
essa regra resolve o caso extremo da Polícia Civil do RS [5]: cliente sem mão de obra e sem
material precisa que o checklist venha **junto** com a entrega, ou ninguém fecha a aceite.

---

## Lacunas de coleta

1. **Não encontrei nenhuma fonte pública que fixe a janela "equipamento pronto → instalado e
   comissionado"** em número. Os 30-90 dias do §4.4 são **inferência ancorada**, não observação.
   Nenhum edital público encontrado traz um marco de "comissionamento concluído" com data.
2. **Não encontrei contagem de pessoas (mão-de-obra) para instalação onshore de skid.** O único
   número de efetivo observado é o de campanha offshore em parada (120 a 142) [8]. Os números de
   4-12 pessoas do §3.6 e de 6-12 pessoas do §2.1 são **[estimativa] com raciocínio explicitado**.
3. **Não encontrei lead time público e primário para motores especiais** (NEMA premium, com
   inversor, carcaça grande, alta eficiência) — os números de [14] são de **catálogo em estoque**.
   A fila real de motor sob encomenda **não foi confirmada**.
4. **Não encontrei lead time público para chapa soldada, tratamento de superfície e pintura
   industrial.** As referências disponíveis são descritivas (hidrojateamento, pintura automatizada,
   36 mil m² em costado) [8], sem prazo.
5. **Não obtive o "Projeto Básico" da DMAE** (4 casas de bombas), que é o documento com
   quantidades e prazos por Ebaps; o download falhou. A fonte usada é a nota de imprensa [1].
6. **Não obtive razão social confirmada** da autarquia do §2.2 que contrata as obras da EEE Novo
   Mundo (o TR cita contrato nº 258/2024 com o FEHIDRO, mas o cabeçalho do documento baixado
   não traz o nome do município) — [4].
7. **Não encontrei inventário de equipamentos de skid em mineração.** O caso da Samarco é de
   licenciamento ambiental [19]; para o *conteúdo e a dimensão* de skids de mineração, nada foi
   confirmado.
8. **Não encontrei nenhum projeto público de offshore no Brasil com lista de skids instalados**
   (módulos de FPSO, módulos de injeção química, etc.). O offshore está apoiado em NR-37 [17] e na
   execução de paradas [8], não em um inventário de equipamentos.
9. **Não confirmei CNPJ** de CEMIG, Heftos Engenharia, VIBROPAC, LEFEE, Emerson Process
   Management Ltda, Multmotores e Ample Automação (as fontes lidas não trazem o número) — a
   tabela do §1.2 marca explicitamente "não consta".
10. **Não confirmei de forma quantificada o papel de integradores de painel no ciclo de vida de
    skids** — o papel de integrador aparece por qualificação contratual e por narrativa
    setorial, não por estatística.
11. **Não validei o texto integral da NR-22 na versão "atualizada 2026"** [18]: a numeração de
    capítulos dessa cópia difere da cópia consolidada que li [16] (na de 2026, 22.20 é
    "Lavra com Dragas Flutuantes"; na que li, 22.20 é "Instalações Elétricas"). As citações
    deste dossiê referem-se à cópia [16], e **a vigência deve ser reconferida** antes de qualquer
    uso no pitch (o mesmo cuidado vale para a NR-10, cuja versão "atualizada 2026" [15] foi lida).
12. **Não obtive CNPJ da autarquia de saneamento de [4]** além do identificador presente no caminho
    do PNCP, e **não confirmei a cidade** — marcado como inferência na §1.2.

---

## Sources

TODAS acessadas em **30/11/2026**.

[1] DMAE / Prefeitura de Porto Alegre — "Dmae abre licitação para modernizar casas de bombas no
    4º Distrito e Zona Norte" (28/10/2025).
    https://www.prefeitura.poa.br/dmae/noticias/dmae-abre-licitacao-para-modernizar-casas-de-bombas-no-4o-distrito-e-zona-norte
[2] PNCP — Termo de Referência, Serviço Autônomo de Água e Esgoto do Município de Videira (VISAN),
    requisição nº 198/2025 (CNPJ 30.753.960/0001-93).
    https://pncp.gov.br/pncp-api/v1/orgaos/30753960000193/compras/2025/35/arquivos/4
[3] PNCP — Especificações Técnicas, SAAE Amparo/SP (CNPJ 43.465.459/0001-73), 29/08/2025, Eng.
    Civil Bráulio Conrado Simões, CREA 506.9339.765, ART 2620250696159.
    https://pncp.gov.br/pncp-api/v1/orgaos/43465459000173/compras/2026/333/arquivos/5
[4] PNCP — Termo de Referência, obras de adequação da Estação Elevatória de Esgoto Novo Mundo
    (contrato nº 258/2024 com o FEHIDRO; CNPJ 26.938.926/0001-16).
    https://pncp.gov.br/pncp-api/v1/orgaos/26938926000116/compras/2025/148/arquivos/5
[5] PNCP — Termo de Referência, Polícia Civil do Estado do Rio Grande do Sul — SSP/PC,
    Departamento de Administração Policial, DSG (CNPJ 00.581.630/0012-5).
    https://pncp.gov.br/pncp-api/v1/orgaos/00058163000125/compras/2024/22/arquivos/3
[6] SGS — "Comissionamento: o que é preciso saber? Uma discussão conceitual sobre comissionamento
    e suas aplicações", Equipe Técnica SGS, Função Industrial (abril/2018).
    https://www.sgs.com/pt-br/-/media/sgscorp/documents/corporate/brochures/sgs-ind-commissioning-pt-brazil.cdn.pt-BR.pdf
[7] Authomathika — "Como fazer comissionamento e partida de uma planta industrial" (publicado em
    18/11/2026).
    https://www.authomathika.com.br/guias/como-fazer-comissionamento-partida-planta-industrial
[8] Heftos Engenharia — "Atuação" (serviços em unidades offshore e plantas de petróleo e gás;
    brownfield e modularização; paradas de produção em P-19, P-20 e P-33).
    https://www.heftos.com.br/atuacao.html
[9] VIBROPAC — "Skids para Bombas com Engenharia, Segurança e Confiabilidade Garantidas".
    https://fluidos.vibropac.com.br/skids-para-bombas
[10] CEMIG — Requisitos Técnicos para Pré-Homologação e Homologação (RTHP) 02.111-PA/EA-32a,
     "Salas Elétricas para Subestações de Distribuição".
     https://www.cemig.com.br/wp-content/uploads/2026/04/salas-eletricas.pdf
[11] Emerson Process Management Ltda — "Condições Contratuais" (Sorocaba/SP).
     https://www.emerson.com/is/content/emerson/en/corporate/shared-assets/documents/terms-of-sale-brasil.pdf
[12] LEFEE — Painéis elétricos para subestações (fábrica em Pinhais/PR; 800 m²; 30 painéis SPCS/mês;
     3-15 dias de entrega).
     https://www.lefee.com.br/
[13] BN Comercial Elétrica (CNPJ 09.183.778/0001-58, Atibaia/SP) — "Envio e Entrega".
     https://www.quadrosdecomando.com.br/envio-e-entrega/
[14] Multmotores — ficha de motor elétrico trifásico ABB M3BP (política de entrega: 1-2 dias úteis
     de processamento; 3-10 dias úteis de entrega).
     https://www.multmotores.com.br/produtos/motor-eletrico-abb-m3bp200mlb6k-mte20330w0aaaa0001.html
[15] MTE — NR 10, Segurança em Instalações e Serviços em Eletricidade (versão atualizada 2026).
     https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-10-atualizada-2026-1.pdf
[16] NR 22, Segurança e Saúde Ocupacional na Mineração (texto consolidado com a Portaria MTE nº
     225/2024), cópia hospedada pelo Ministério de Minas e Energia.
     https://www.gov.br/mme/pt-br/arquivos/document-0-4816363319774368.pdf
[17] MTE — NR 37, Segurança e Saúde Ocupacional em Plataformas de Petróleo (2022).
     https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/arquivos/normas-regulamentadoras/nr-37-atualizada-2022.pdf
[18] MTE — NR 22 atualizada 2026 (versão canônica em vigor; numeração de capítulos diferente da
     cópia [16] — ver **Lacunas de coleta**, item 11).
     https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-22-atualizada-2026.pdf
[19] CEPEMAR Serviços de Consultoria em Meio Ambiente Ltda (Vitória/ES) — "Sugestão de Termo de
     Referência… projeto de instalação da 4ª Usina de Pelotização em Ponta Ubu", CPM TR 004/08
     Rev. 02 (abril/2008), para a SAMARCO MINERAÇÃO S.A.
     https://iema.es.gov.br/media/Downloads/Termo_Referencia/2017.04.10%20-%20TR%20SAMARCO_USINA_Rev_02.pdf
[20] WRAL Bombas & Pumps — "Skids e Sistemas de Bombeamento".
     https://www.wral.com.br/produtos/skids-e-sistemas-de-bombeamento
[21] LEWA — "Skids de bombas para aplicações industriais".
     https://www.lewa.com/pt-BR/sistemas/skid-de-bomba-lewa
[22] Ample Automação — "Painel de Comando Elétrico Industrial" (fabricação em Jaraguá do Sul,
     Joinville e Curitiba; adequação a NR-10 e NR-12).
     https://ample.ind.br/servicos/paineis-eletricos/painel-de-comando/
[23] MTE — NR 13, Segurança e Saúde Ocupacional para Caldeiras e Vasos de Pressão (versão
     atualizada 2023).
     https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-13-atualizada-2023.pdf
[24] Fonte **interna** ao repo — dossiê de OSINT da patrocinadora: TW Automação (TW Manutenção e
     Automação Industrial Ltda, CNPJ 11.609.786/0001-65, Lauro de Freitas/BA).
     o dossie OSINT do cliente (retirado do repositorio)
