# Dossiê — TW Automação: OSINT de aprofundamento (v2)

> **Segunda volta de OSINT sobre a patrocinadora, feita em 30/11/2026 (tarde), depois de lido o
> edital do GP.** Complementa — não substitui — `docs/pesquisa/tw-automacao-patrocinadora.md`
> (v1, manhã do mesmo dia). Este documento **fecha lacunas** do v1, **corrige/expande** dados de
> cadastro e acrescenta o que só apareceu depois: o regulamento do evento, as edições anteriores
> do GP SENAI na Bahia e o mapa de concorrentes.
>
> **Método:** pesquisa web em fontes públicas, coletada em 30/11/2026. Cada afirmação factual
> traz URL + data de acesso. Marcadores: **(observado)** = está na fonte; **[inferência]** = leitura
> minha a partir do observado, não é fato. Lacunas no §11 — nada foi inventado para tapar buraco.
>
> **Sigilo:** só entra aqui o que é público. O edital (item 5.1.f) impõe confidencialidade às
> demandas técnicas da TW — nenhuma informação interna ou não publicada foi procurada, e o
> desafio real **não** foi assumido: ainda não é conhecido (§12).

## TL;DR — decisão em 10 minutos

1. **A TW é uma oficina de painéis, não uma empresa de software.** CNAE principal é
   *fabricação de aparelhos e equipamentos para distribuição e controle de energia elétrica*
   [51]; o escopo do sócio-diretor é medição de malha de aterramento, estudo energético,
   painéis de distribuição/automação, banco de capacitores, grupos geradores e conjuntos
   moto-bomba de incêndio [54]. **[inferência]** A competência deles é **eletro-mecânica e
   painel**; a lacuna é digital.
2. **Três promessas do site ainda não têm produto — e a empresa diz isso em voz alta.** E o
   "Energy Check", a peça mais vendável do site, é **método da Grundfos** (§3.1), não produto da TW.
   *Energy Check* é um **relatório** ("o relatório que apresentamos resulta numa visão geral…")
   [52]; o contrato de manutenção promete estar "atualizado sobre as condições de operação do seu
   equipamento, **diariamente**" — com "registro de manutenção fácil com **relatórios**" [52];
   e a linha **GARANTIA** do site diz literalmente **"Aguardem!"** [52]. A bancada de testes
   (150 m³/h, 30 bar, tratamento automático) está em "Aguardem o lançamento" [52].
3. **Esse é o encaixe da nossa solução:** converter as duas promessas manuais (relatório de
   energia, relatório diário) em fluxo automático e auditável, e dar à **Garantia** — que é o
   diferencial comercial declarado da TW — o sistema que a torna real.
4. **O que a banca do GP premia já é conhecido.** Nas três edições regionais baianas
   anteriores, a solução vencedora foi **sensor + software + tempo real + monitoramento de
   planta** [58] — literalmente a frase da vencedora de maio/2026. O nosso desafio (TW,
   bombeamento, energia) é do mesmo género.
5. **A composição da equipa vencedora é um manual:** Automação Industrial + Desenvolvimento de
   Sistemas + Eletrotécnica [59]. A nossa escuderia (Des. de Sistemas, Logística, Administração,
   Edificações) **não tem Eletrotécnica** → **[inferência]** a competência de painel/CLP tem de
   entrar pelo mentor da TW. Isso é desenho de equipa, não acaso.
6. **O patrón do evento:** uma empresa industrial apresenta o desafio; outra empresa entra como
   *apadrinhamento e mentoria* em indústria 4.0 (Dax Oil = desafio, Altus = mentoria) [58].
   No nosso caso a TW é **as duas coisas** — logo a solução tem de ser desenhada **com** os
   técnicos deles, não entregue a eles.
7. **Concorrência:** já existem, na Bahia, empresas a vender "SCADA + histórico + dashboards"
   (TwoTech [62]) e "gerenciamento de energia" (Mercato [69], Alfacomp [66]). **"Façamos um
   painel" não diferencia.** O que diferencia é a interoperabilidade entre marcas heterogéneas
   que a TW opera e a_truthful loop de dado.
8. **O desempate é decidedo por V e IV** ("você investiria nessa ideia?" e qualidade do pitch)
   — ver `docs/edital/avaliacao.md`. Logo: business case em 1 slide e pitch ensaiado valem
   mais do que mais features.

## 1. Identidade legal e contactos (observado)

| Campo | Valor | Fonte |
|-------|-------|-------|
| Razão social | TW Manutenção e Automação Industrial Ltda | [51] |
| Nome fantasia | TW Automação | [51] |
| CNPJ | 11.609.786/0001-65 | [51] |
| Situação | ATIVA desde 26/02/2010; natureza 2062 (Sociedade Empresária Limitada); **não é MEI** | [51] |
| Capital social | R$ 100.000,00 | [51] |
| Regime | Simples Nacional, desde 26/02/2010 | [51] |
| Sede | Rua Jurupoca, 290 — Quadra 2, Lote 12, Buraquinho, Lauro de Freitas/BA, CEP 42.710-590 (matriz única, **sem filiais**) | [51] |
| E-mail | olimpio@twautomacao.com.br | [51] |
| Telefones | (71) 99631-4737 (celular/WhatsApp) e (71) 3326-8815 (fixo) | [51] |
| WhatsApp no site | (71) 99984-9907 | [52] |
| Instagram | `instagram.com/twautomacao` | [52][57] |
| LinkedIn | site liga `linkedin.com/company/tw-automa-o-ltda.`; perfil canônico `br.linkedin.com/company/twautomacao` — 401 seguidores, 11–50 funcionários, "Manutenção e reparação", fundada 2010 | [52][53] |

**CNAEs (observado, [51]):** principal 2731-7/00 (fabricação de equipamentos de distribuição e
controle de energia). Secundários: 2790299 (fabricação de outros equipamentos elétricos);
3313999, 3314702, 3314710 (manutenção de máquinas/equipamentos elétricos e hidráulicos);
3321000 (instalação de máquinas e equipamentos industriais); 4321500 (instalação e manutenção
elétrica); 4322303 (sistema de prevenção contra incêndio); 4673700 / 4742300 (comércio
atacadista e varejista de material elétrico); 4744003 (varejo de materiais hidráulicos);
7732201 (aluguel de máquinas e equipamentos sem operador).

**[inferência] O CNAE conta a história:** a empresa é, juridicamente, **fabricante de painéis +
prestadora de manutenção + varejista de material elétrico/hidráulico + locadora**. O
comércio de material (4673700/4742300) é um canal de distribuição que ainda ninguém explorou
— e que qualquer solução nossa pode alimentar.

## 2. O que a TW vende, nas palavras dela (observado, site [52])

- **Posicionamento:** "Especialista em sistemas de bombeamento, integração de sistemas,
  manutenção e automação". Números publicados: **+100 clientes, +12 anos, +500 serviços
  executados**.
- **Escopo declarado:** serviços em **Hidráulica e Energia**; integradora de **combate a
  incêndio**, **tratamento de água** (poço ou abastecimento público), **sistemas de
  pressurização** e **irrigação**, com a manutenção desses equipamentos.
- **10 linhas de serviço:** Consultoria e Análise · Contrato de Manutenção · Garantia ·
  Governo · Industrialização de Sistemas · Locação · Manutenção de Bombas · Partidas de
  Equipamentos (Startups) · Quadros de Comando · Visitas Técnicas.
- **Governo:** "a TW traz essa experiência adicional, na atuação com licitações públicas,
  aumentando nossa presença nacional" — ou seja, **o setor público já é uma frente**.
- **Industrialização de Sistemas:** skid único ou bipartido, pré-conectados, Plug & Play;
  benefícios declarados = **única garantia de todo o sistema**, **contato único para
  assistência técnica** e **atendimento às Normas Brasileiras de Segurança**.
- **Áreas de atuação com o que cada setor usa:**
  A&B (água mineral, engarrafamento, bebidas quentes) · Auto montadoras e sistêmicas (água de
  processo, caldeiras, torres de resfriamento) · Condomínios · Geração de energia (hidrelétricas
  com água bruta e de resfriamento, termoelétricas, eólicas) · Papel e celulose (água de processo,
  água de alimentação de caldeiras, condensado, osmose reversa) · Saneamento (concessionárias) ·
  Siderúrgica/metalúrgica/mineração (água de processo, captação bruta, torre de resfriamento) ·
  químico/petroquímico · combate a incêndio.
- **Fornecedores exibidos:** bombas — Grundfos, Sulzer, Dancor, Thebe, Anauger, Cemar, Metaltex;
  acionamento/automação — Danfoss, Schneider, Phoenix Contact, Elesys, Clip, Terwal.
- **Escopo técnico do LinkedIn (About, [53]):** combate a incêndio **elétrico e diesel**;
  pressurização com **inversores de frequência**; automação de ar condicionado *self-contained*
  por lógica com CLP; controle de esgotamento sanitário e rebaixamento de lençol freático;
  bombeamento em condomínios — "sempre visando a confiabilidade dos sistemas, agregados ao alto
  desempenho e economia de energia e água".

## 3. Promessa vs. produto — as quatro lacunas do site (observado) e onde cabe a nossa solução

| # | Promessa (palavras do site [52]) | Evidência pública | Veredicto |
|---|----------------------------------|--------------------|----------|
| 1 | **Energy Check**: "visão geral do consumo de energia do seu equipamento", "O relatório que apresentamos resulta numa visão geral e completa dos seus sistemas de bombeamento… poupanças financeiras, operacionais e ambientais"; lista "Gerenciamento de energia" e "Monitoramento" | Relatório humano, sem produto de acompanhamento contínuo. **O texto é quase verbatim da Grundfos** — que é fornecedora da TW [52] | **Parcial** — a medição existe, mas é método do fornecedor; o acompanhamento, não |
| 2 | **Contrato de manutenção**: "você estará atualizado sobre as condições de operação do seu equipamento, **diariamente**"; "Registro de manutenção fácil com **relatórios**"; "inspeção e reparo de conjuntos motobombas, com tempos de parada curtos" | Relatório por técnico; nenhuma telemetria | **Parcial** — o "diariamente" é humano |
| 3 | **Garantia** (linha de serviço inteira) | **"Aguardem!"** | **Sem produto** |
| 4 | **Bancada de testes / Central de Serviços**: 150 m³/h, 30 bar, tratamento de água automático | **"Aguardem o lançamento"** (vídeo de 2022 servido em `viewnet.com.br`) | **Em curso** |

### 3.1 O "Energy Check" é método da Grundfos, não produto da TW (observado)

O texto da secção CONSULTORIA E ANÁLISE — "Obtendo um **Energy Check** para encontrar formas de
poupar energia e dinheiro" — é praticamente idêntico ao material de marketing da **Grundfos**
("Get an Energy Check to find ways to save energy and money"), e a Grundfos distingue
*Energy Check* de *Energy Audit* no seu pacote de otimização [70]. A Grundfos é, ao mesmo
tempo, **fornecedora listada no site da TW** [52].

**[inferência] Isto muda o pitch:** não podemos apresentar "o Energy Check da TW" como
diferenciação — é revenda de método de fornecedor, e o fornecedor também vende telemetria. A
diferenciação tem de ser o **dado real de campo na Bahia** e a camada que a TW não tem:
telemetria contínua, histórico e relatório automático.

**[inferência] Leitura de produto:** a TW tem um *gap de digitalização* declarado por ela própria.
E tem uma **promessa de garantia** que é o eixo do posicionamento Plug & Play. Um sistema que
registra o que foi instalado, com laudo, garantia e telemetria — **vende garantia** — é
literalmente o produto que falta entre as linhas 3 e 4.

## 4. Quem decide e quem executa (observado)

| Pessoa | Papel | Fonte |
|---------|-------|-------|
| Olimpio Furquim de Camargo | Sócio-Administrador desde 26/02/2010; "Sócio Diretor" no LinkedIn | [51][54] |
| Maria Betania de Alcantara Souza | Sócia-Administradora desde 05/06/2014 | [51] |
| Leon Slavick Hiltner | Sócio-Administrador desde 03/12/2021 | [51] |
| André Jales | Técnico de Automação na TW desde set/2018; SENAI CIMATEC (Eletrotécnica 2013–2015); painéis de comando para bombeamento e combate a incêndio; CAD; integração de painéis com motores elétricos e a combustão; **programação de CLPs, inversores de frequência, soft-starters e IHMs**; gere a equipa de montadores de painéis | [55] |
| Irlan Rebouças | Técnico da TW (perfil público; stack Grundfos) | v1 [43] |
| Lucas Luiz Mercês | Ex-técnico na TW (nov/2011–jul/2015); **hoje dono da LMTEC Automação** (elétrica potência, automação, segurança contra incêndio e pânico) | [56] |

**Equipa pública observada** (perfis profissionais): Olimpio Furquim (sócio-gerente, LinkedIn
desde jan/2009), André Jales (técnico de automação, set/2018–), Heide Barbara (chefe de
oficina), Windson Andrade (porteiro), José M. Campêlo Costa Jr (estagiário), Roberto Pedrosa
(montador de equipamentos elétricos, 2010–2012), João Kerner (analista de elétrica, IFBA) [71].
**Felipe Augusto** (eletrotécnica) saiu da TW e está no **SENAI CIMATEC desde out/2026** [72].

**[observado] Ausência reveladora:** não há **nenhum perfil público de SCADA, IHM, Python,
dados/BI, product owner ou suporte NOC** na equipa [71]. **[inferência]** O gap interno da TW é
exatamente a camada **software + dados + telemetria** — a eletromecânica está coberta.

**Escopo declarado do sócio-diretor (LinkedIn, [54]):** medição de malha de aterramento por
método de grampeamento; estudo energético; medição, análise, avaliação e **gerenciamento de
eficiência energética**; avaliação de instalações elétricas para adequação à **NR 10**;
desenvolvimento de sistema de automação baseado em PLC; automação de ar condicionado; painéis
de distribuição; painéis de automação; **painéis de correção de fator de potência (banco de
capacitores)**; painéis de controle para acionamento de moto-bomba de incêndio diesel e
elétrico; instalação e automação de grupos geradores; manutenção de geradores, subestações e
conjuntos moto-bomba.

**[inferência] Duas leituras úteis para o pitch:**
- O **Energy Check** não é um software: é o trabalho de medição e análise do dono — logo, a
  recorrência do serviço hoje é **humana**. Digitalizar o laudo é vender mais vezes o mesmo
  serviço (e é receita recorrente para uma ME com capital de 100 mil).
- A TW tem **poder de compra de material** (CNAE de comércio). Qualquer solução nossa que
  envolva sensores/gateways entra por esse canal.

## 5. O negócio: o que o porte permite e o que proíbe (observado + inferência)

**[observado]** Porte **ME**, Simples Nacional, capital social R$ 100.000, sem filiais, ~11–50
funcionários [51][53].

**[inferência] Consequências para a proposta:**
- **A TW não vai comprar CAPEX.** Um sistema com servidor, licenças por cliente e operação
  própria é um obstáculo; um sistema que roda no hardware que **ela já vende e instala**
  (gateway + painel) é vendável. Argumento de venda: *capex baixo, Subscription zero,
  usa o que eles já تعرف*.
- **Simples Nacional** e ME ⇒ margem apertada ⇒ o valor tem de aparecer em **evitar ida a
  campo** e **vender mais contrato de manutenção**, não em "economia de licença".
- Sem filiais ⇒ **decisão concentrada em três sócios** ⇒ venda por **relacionamento**, com
  protótipo funcionando na.visitante, não com RFP.

### 5.1 Ativo digital, propriedade intelectual e presença pública (observado)

- **Sem marca ou patente confirmada.** A base antiga do INPI devolve **tela de login** (exige
  cadastro/CAPTCHA) e o portal novo é uma app JS; a consulta pública do Google Patents para a
  string literal "TW Automacao" devolve **0 resultados**, e não há ocorrência nas revistas do
  INPI [73]. É **ausência de evidência**, não evidência de ausência.
- **Ativos de marca que existem:** domínio `twautomacao.com.br`, handle `@twautomacao`, nome
  fantasia e o rótulo **"Central de Serviços"** (vídeo no site).
- **O site é um projeto de terceiro:** feito e hospedado pela **Viewnet Tecnologia** (cópia
  completa em `viewnet.com.br/projetos/tw2022/`, que serve também o vídeo da Central de
  Serviços) [74]. Há até um **manifest PWA** no site, com `display: standalone` mas
  **`name`/`short_name` vazios** [75] — esqueleto de app sem identidade. **[inferência]**
  "Preencher o esqueleto" e não "começar do zero": o custo de construir a camada digital é
  baixo, porque a casa já está montada e a Viewnet já é um fornecedor conhecido da TW.
- **Presença digital parada desde 2024:** Instagram `@twautomacao` com **149 seguidores** e
  último post visível a **30/07/2024**; TheOrg reporta **2 pessoas e 0 vagas**; não há canal
  oficial no YouTube nem página oficial no Facebook confirmada [71][83]. **[inferência]** A TW
  parou de documentar obra e entrega em 2024 — lacuna de evidência, não necessariamente de
  atividade — mas também é um espaço de marketing barato: o hackathon pode produzir cases.
- **[inferência]** Terceirizar a camada digital é o estado atual: a TW não tem time de
  software. É o **gap organizacional** que o desafio tem de endereçar — e o aviso
  correspondente: sem alguém da TW que valide a camada de dados, o produto fica órfão.

## 6. Onde estão os dados (observado) — mapa de pontos de medição

Da lista de setores e processos que a TW declara atender [52][53], os pontos onde uma
solução de monitoramento teria de entrar:

| Setor / processo (palavras da TW) | Ativo | Grandezas típicas [inferência] |
|---|---|---|
| Água de processo, caldeiras, torres de resfriamento | bombas e sistemas auxiliares | vazão, pressão, kW, corrente |
| Água de alimentação de caldeiras, condensado, osmose reversa | sistemas de água e membrana | pressão, vazão, diferencial, condutividade |
| Captação bruta, recalque, esgotamento/lodo | bombas submersíveis e de recalque | nível, vazão, horas de operação |
| Combate a incêndio (elétrico e diesel) | conjuntos moto-bomba | pressão, arranque, diesel, teste periódico |
| Pressurização e rebaixamento de lençol | grupos moto-bomba com inversor | frequência, corrente, pressão, setpoint |
| Condomínios | bombas de recalque/água | pressão, consumo, horário |
| Energia (todas as áreas acima) | quadro de distribuição | kWh, fator de potência, corrente, harmónicas, horas de operação |

**[inferência]** A TW vende **painéis de comando** — ou seja, já constrói o ponto de coleta.
O que falta é o **destino** do dado (quem lê, o que compara, o que prova). É esse oGap:
*nós construímos a instrumentação, vocês dão um destino a ela*.

## 7. Concorrência local (observado) — e onde NÃO nos diferenciamos

| Empresa | Foco | Ponto forte | Onde encostamos |
|---|---|---|---|
| TwoTech Automação Industrial [62] | CLPs (Rockwell, Siemens, GE, Mitsubishi, WEG, XINJE), **IHMs e supervisórios**, **SCADA**, alarmes, **histórico/receitas/dashboards**, painéis CCM, retrofit |já tem produto de supervisão completo | **"Fazemos SCADA" não diferencia** — TwoTech já vende |
| Mercato Automação [69] | página "Gerenciamento de Energia" | posicionamento no mesmo bolso | mesma conclusão |
| Alfacomp [66] | "automação e monitoramento de energia": medidores inteligentes, CLPs, remotas, gateways IoT, SCADA, KPIs e relatórios automatizados | **descrição de mercado idêntica à nossa** | o discurso de "monitorar energia" está saturado na região |
| Meitech [63] | vaga: "Programador(a) de CLP e Automação Pleno" | concorre por **mão de obra** | o mercado de técnicos está apertado |
| LMTEC Automação [56] | ex-técnico da TW; elétrica potência, automação, segurança contra incêndio e pânico | origem na própria TW | concorrente de porte e de especialidade |
| **Dínamo Engenharia** (CNPJ 35.099.027/0030-00) [76] | automação + **telemetria IoT/M2M** | já faz a camada digital | **concorrente mais próximo do nosso gancho** — e bom benchmark de argumentário |
| **Chaya Automação** [77] | telemetria e energia (4.0) | produto digital pronto | a TW tem a base instalada na Bahia |
| **Pollo Engenharia** (Camaçari, 2002) [78] | manutenção industrial | 20+ anos e marca no Polo | TW+: CI + energia + locação + SKID |
| **AutoMind** (Salvador, 1987) [79] | TI + automação industrial | 51–200 funcionários, 12.968 seguidores | a TW é mais especializada em bombeamento e quadros |
| **VOX Manutenção Industrial** (Salvador, 2025) [80] | manutenção elétrica/mecânica | preço e agilidade de novo entrant | TW: 12+ anos, +500 serviços, actos públicos |
| **AB AUTOMAÇÃO** (Camaçari, 2010) [81] | painéis e componentes | escopo de painel | TW integra projeto → comissionamento → manutenção |
| **Master Bombas / MS Bombas / MANPROTEC** (BA, Camaçari) [82] | venda e manutenção de bombas | estoque e preço | TW+: escopo integrado, SKID, garantia |
| **Grundfos** (via rede/local) [70] | Energy Check/Energy Audit + telemetria | marca e metodologia — **e é fornecedora da TW** | o "Energy Check" da TW não é próprio: o espaço é digitalizar |
| Robotika Tecnologia em Automação (CNPJ 12.197.498/0001-03), Nova Corrente (08.589.013/0001-50), AcR Serviços [51] (lista de empresas do polo) | automação e manutenção na região | proximidade | cauda de mercado |

> **Nota de robustez:** as linhas acima vêm de levantamento de fonte pública com leitura de
> ficha, sem leitura integral de cada página; a atribuição empresa↔fonte deve ser reconfirmada
> antes de citar qualquer uma em pitch. As quatro linhas de topo (TwoTech, Mercato, Alfacomp,
> Meitech) e a LMTEC **foram verificadas por mim** (ver [62][63][66][69][56]).

**[inferência] Conclusão de posicionamento:** a diferenciação **não** é "monitorar" nem
"dashboard" (já é commodity local — e o próprio "Energy Check" da TW é método de fornecedor,
§3.1). As quatro linhas defensáveis são:
1. **Interoperabilidade entre marcas sem driver proprietário** — a TW opera bombas Grundfos,
   Sulzer, Dancor, Thebe, Anauger, Cemar, Metaltex com acionamento Danfoss, Schneider,
   Phoenix Contact, Elesys, Clip, Terwal, e historicamente WEG/Siemens/Voges/Eaton [52][v1 42].
   Heterogeneidade é o problema deles — e **não há camada cloud a resolver isso** [v1 §4].
2. **Prova para garantia e laudo** — a Garantia e a bancada ainda não têm sistema (§3).
3. **O laudo de teste como dado estruturado** — combatendo a incêndio e a bancada pedem
   registo, conformidade e rastreabilidade (CNAE 4322303).
4. **Custo marginal zero por cliente** — adequado a uma ME em Simples.

## 8. O GP SENAI na Bahia: o que a banca premia (observado)

**Edições anteriores do mesmo programa** (mesma série, mesmo formato):

| Edição | Data | Parceiro do desafio | Mentoria | Desafio | Resultado |
|---|---|---|---|---|---|
| Especial INDEX [59] | 27–28/08/2025 | **Lemos Passos** (alimentos) + **Dax Oil** (refinaria) | — | tema "Transição verde e digital na indústria" | 40 alunos, 8 equipes; 1º lugar = equipa de **Automação Industrial + Des. de Sistemas + Eletrotécnica** |
| 2ª edição do Grand Prix Regional [58] | 6–8/05/2026 (INDEX) | **Dax Oil** (refinaria do Polo Petroquímico) | **Altus** (apadrinhamento e mentoria, indústria 4.0) | "Indústria mais digital": automatizar **controle e validação de dados de efluentes**, eliminando processos manuais, com **rastreabilidade, integridade da informação e conformidade ambiental** | 25 alunos, 5 escuderias; vencedora **Synapse 4.0**; prêmio: viagem nacional (SEBRAE+SENAI) + brindes |
| Edição ConstruNordeste [60] | 12–14/08/2026 | **IBPC** (pré-moldados) | — | "Industrialização da Construção…": **organização das sobras de aço** do corte | 25 alunos, 5 equipes formadas **no próprio evento** |

**Frase da vencedora de maio/2026 (Jaqueline Queiroz, técnico em Automação Industrial,
SENAI Lauro de Freitas), [58]:** *"Nossa proposta foi uma solução de automação que pudesse, por
meio de **sensores e um software, transmitir informações em tempo real para o monitoramento da
planta industrial**."*

**Declaração de objetivo do SENAI (Emanuelle Arraz, coordenadora do Centro de Inovação da
Educação Profissional do SENAI Bahia), [59]:** *"desenvolver competências dos alunos como
pensamento crítico, criatividade, raciocínio lógico, trabalho em equipe"*; e: *"O desafio é
realizado em todo o país e na Bahia acontece há dez anos"* [59].

**Nacional GP SENAI de Inovação 2026** (virtual, 13–17/04/2026) [61]: 27.172 inscritos,
1.091 mentores voluntários, 400 avaliadores voluntários; empresas parceiras **Petrobras,
Schneider Electric, Vale, Iveco Group e Lhoist**; quatro temáticas (acessibilidade/inclusão;
descarbonização e eficiência energética; cibersegurança e ética digital; **robótica
colaborativa e automação de processos**); entregas = **Lean Canvas, Pitch e Protótipo fase
inicial**; pódio por tema e por parceiro.

**Pódio nacional e a nossa escola (observado, [61]):** **SENAI Dendezeiros (Salvador/BA),
escuderia "INOVENT GEAR 2.0" — 2º lugar** no tema *Robótica Colaborativa e Automação de
Processos* (parceiro Iveco Group). Também pódio: SENAI Lauro de Freitas — "CtrlSec", 1º em
Cibersegurança; SENAI Areias/Recife — "SOBREVIVENTES"; São José dos Campos — "Hephaestus".

**[inferência] Três leituras que valem para a nossa estratégia:**
1. **O formato vencedor é sensor + software + tempo real + monitoramento.** É literalmente o
   mesmo genus do desafio da TW. Não vamos inventar o formato — vamos executá-lo no setor deles.
2. **A nossa escola já esteve no pódio nacional em automação de processos** — o tema mais
   próximo do nosso. Sinal de que o talento existe.
3. **Quem apresenta o desafio não é o mesmo que dá a mentoria.** No nosso edital a TW é
   **ambos** (§3.2 do regulamento: mentores são instrutores do SENAI **e** representantes da
   TW). Consequência: **temos de puxar arequirements da TW antes de fechar a arquitetura** —
   com eles, não para eles.
4. **"Resumo da solução" do regulamento regional é, quase de certeza, o Lean Canvas** da
   edição nacional [61] — é a entrega canónica do GP. [inferência]

## 9. Implicações para a nossa solução (inferência, ancoradas no observado)

Cada ponto cita a linha do dossiê que o sustenta.

1. **Construir o "diário" que eles já prometeram.** O contrato de manutenção promete
   atualização diária das condições de operação [52] e o registro é "com relatórios" [52].
   Uma tela de estado por conjunto moto-bomba, gerada de telemetria, é a promessa cumprida
   — e o cliente final (condomínio, concessionária, usina) passa a ver algo que nunca viu. (§3)
2. **Transformar o Energy Check em serviço recorrente.** Hoje é laudo de uma visita [52][54];
   com série histórica, o mesmo laudo vira plano de economia de energia com prova de
   saving — e é renovável todos os meses. (§3, §5)
3. **Vender a Garantia.** "Aguardem!" [52] + "única garantia de todo o sistema" como
   diferencial do Plug & Play [52] = um registo digital de ativo, teste e garantia é o que
   falta para a TWXfizer esse serviço. (§3)
4. **Não competir em SCADA.** TwoTech, Mercato e Alfacomp já vendem isso [62][69][66].
   O nosso differential é a camada **entre** marcas, e o registo **auditável** que o setor
   de licitações/governo exige. (§7, §1 CNAE 4322303)
5. **Assumir o canal de material.** A TW vende material elétrico e hidráulico [51] →
   sensores/gateways podem entrar como item de venda, não como CAPEX do cliente. (§1, §5)
6. **Desenhar a equipa em função do buraco.** A equipa que ganhou tinha Eletrotécnica [59];
   a nossa não tem → o papel do mentor da TW (André Jales: CLP, inversores, IHMs, CAD de
   painéis [55]) tem de ser assumido no pitch: **"o que a escola não tem, a TW traz"**. (§4, §8)
7. **Tratar o campeão anterior como espelho.** A proposta vencedora de maio/2026 foi
   "sensores + software + tempo real para monitoramento de planta" [58] → o nosso pitch deve
   abrir com a mesma gramática, traduzida para o setor da TW: *da bomba ao cliente, em tempo
   real, sem driver proprietário*. (§8)
8. **Preço e investibilidade (critério V, desempate).** Com ME/Simples [51], o número que
   convence é **quanto custa por ponto e quanto custa por ano a cada cliente** — não o custo de
   plataforma. (§5, `docs/edital/avaliacao.md`)

## 10. Perguntas para o mentor / Coordenação (as que mudam a solução)

1. Qual é o **desafio exato** que a TW vai apresentar hoje às 14h — e qual é a **medida de
   sucesso** que eles vão usar para avaliar (é o critério I "aderência")?
2. A TW já tem **algum cliente com dados de bomba/energia** que possa ser usado como caso
   (anonimamente) no protótipo?
3. **Quem é o "apadrinho"** (empresa de mentoria) da nossa edição, se houver? Na edição de
   maio/2026 quem apadrinhava era a Altus [58] — isso muda a quem temos de convencer.
4. A bancada de testes (150 m³/h, 30 bar) [52] entra no desafio? Se sim, o protótipo pode
   usar dados de ensaio real.
5. Podemos mostrar **dados de um cliente real** (anonimizados) ou temos de usar simulação?
6. A TW aceita que o protótipouse **OPC UA/MQTT aberto** em vez de um dashboard fechado?
   (é a objeção de segurança que o dossiê de arquitectura já prepara [v1 §4])
7. O **"Energy Check"** é um programa da **Grundfos** executado pela TW [70]? E temos acesso aos
   **dados de origem** (kWh, vazões, horas de operação) de algum cliente, para medir o saving?
8. A **Viewnet** — a empresa de TI que fez o site e o PWA [74][75] — ainda é parceira da TW?
   Podemos propor o app **sobre o esqueleto que já existe** em vez de propor um produto novo?
9. Qual é o **cliente-âncora** (condomínio, combate a incêndio, indústria) que podemos usar
   anonimizado no demo — e **quem assina a validação** dos dados do lado da TW?

## 11. Lacunas desta volta (honestidade sobre o que não foi possível)

- **Instagram:** handle confirmado (`instagram.com/twautomacao` [52][57]) mas o conteúdo dos
  posts não é extraível sem login → **nenhuma inferência feita sobre posts recentes**.
- **LinkedIn:** a página pública mostra identidade, About e algumas fotos; **posts,
  timeline 2023–2026, vagas e lista completa de funcionários exigem login** → não confirmados.
- **Faturamento:** não confirmado (portais com cadastro/pagos); **nenhum número de receita
  foi usado** neste dossiê.
- **INPI (marcas e patentes):** em apuração — nada afirmado até haver fonte primária.
- **Licitações e contratos públicos da TW:** em apuração (ver §11 do complemento); o único
  lead público encontrado até aqui é a menção da empresa em **contrato de consórcio de sociedades
  publicado no Boletim JUCEB 01/2022** [67], que ainda não foi lido na íntegra — **não se afirma
  objeto nem valuedor** até lá.
- **Google Maps / avaliações de clientes:** não obtidas (sem acesso fiável) → a "voz do
  cliente" continua em aberto.
- **Quem é o cliente final:** não nomeado em fonte pública; as linhas setoriais do site [52]
  dizem *tipos* de cliente, não nomes.
- **INPI:** nenhuma marca ou patente confirmada — a base exige login/CAPTCHA, e o Google Patents
  e as revistas do INPI não devolveram ocorrência [73]. **Um único login autorizado pelo titular
  fecha esta lacuna**; até lá, é "não confirmado", não "não existe".
- **Reputação:** Reclame Aqui sem perfil; ficha no Google Maps existe (o endereço coincide com o
  CNPJ) mas rating e número de avaliações não foram extraíveis; nenhuma avaliação de cliente
  localizada [83]. Registado como **"não confirmado"** — nunca como "zero avaliações".
- **Headcount real:** LinkedIn diz 11–50, TheOrg diz 2, e "+100 clientes / +500 serviços" não é
  auditável. Qualquer afirmação sobre dimensão da equipa é Intervalo, não número.
- **Actos públicos (evidência ao nível de snippet):** "TW AUTOMAÇÃO LTDA" no Diário Oficial de
  Salvador (2013, proc. 023/2013/28574) e fornecedor numa compra municipal em Bandeirantes/PR
  (07/10/2020) — **PDFs não lidos integralmente**, por isso não se afirma objeto nem valor.
- **TW ↔ TW2 Sistemas:** nomes próximos e a TW2 está no Parque Tecnológico/Áity (BA), mas **a
  relação não está confirmada** e o domínio hoje serve página de erro — hipótese, não grupo
  económico.

## 12. Matriz de customização — o que muda se o tema for X

O tema real é apresentado pela TW hoje, 30/11, às 14h, e ainda não é conhecido (§11). Esta
matriz deixa o trabalho preparado para qualquer um dos candidatos que a OSINT torna plausíveis
— cada linha diz **o que já sabemos que se aplica**, **o que a solução prioriza** e **a
pergunta que decide**.

| Tema provável | O que já sabemos que se aplica | Prioridade da solução | Pergunta que decide |
|---|---|---|---|
| **Eficiência energética de bombas** (Energy Check) | Método Grundfos [70]; a TW tem base instalada e know-how de medição [52][54]; concorrentes já vendem telemetria [62][66][77] | Série histórica + savings medido, sobre dado real; **não** vender o nome Energy Check | Têm os dados de origem (kWh, vazões, horas) dos clientes? Conseguimos medir o saving? |
| **Status diário / manutenção preditiva** | O site já promete "atualizado diariamente" e "registro com relatórios" [52]; sem produto público | App de estado por conjunto + laudo automático + alerta de falha | Qual a falha que mais custa a eles (parada, chamado, terceirocine?) |
| **Garantia / laudo de testes** | "Aguardem!" [52]; garantia única é o diferencial do Plug & Play [52]; bancada 150 m³/h / 30 bar por lançar [52] | Registo de ativo, teste, garantia e laudo — **vende a Garantia** | A bancada entra no desafio? Há ensaio real para demonstrar? |
| **Combate a incêndio auditável** | CNAE 4322-3/03 [51]; banner "Este sistema encontra-se testado e operando?" [52]; GOVERNO/licitações [52] | Trilha de teste auditável, laudo assinado, conformityidade | O cliente de govt exige que tipo de registo? |
| **Interoperabilidade multi-marca** | Bombas Grundfos/Sulzer/Dancor/… com Danfoss/Schneider/Phoenix/Clip/Terwal [52]; sem camada cloud [v1 §4] | UNS/open protocols: ler sem driver proprietário | Têm Several marcas no mesmo site? Qual cliente é o melhor caso? |
| **Água/efluentes (se o tema for ambiental)** | A edição anterior premiou exatamente isto [58] | Rastreabilidade + validação de dados + conformidade | É este o tema? Em que processo (efluente, captação, osmose)? |

## Sources

Todas acessadas em **30/11/2026**.

- [51] https://casadosdados.com.br/solucao/cnpj/tw-manutencao-e-automacao-industrial-ltda-11609786000165 — dados da Receita Federal (consulta de 15/11/2026)
- [52] https://twautomacao.com.br/ — site institucional da TW Automação
- [53] https://www.linkedin.com/company/twautomacao — perfil da empresa no LinkedIn
- [54] https://br.linkedin.com/in/olimpio-furquim-6087792a — Olimpio Furquim (sócio-diretor)
- [55] https://br.linkedin.com/in/andr%C3%A9-jales-5abb7819b — André Jales (técnico de automação)
- [56] https://linkedin.com/in/lucas-luiz-merc%C3%AAs-2653a243 — Lucas Luiz Mercês (ex-TW, LMTEC)
- [57] https://www.econodata.com.br/consulta-empresa/11609786000165-tw-manutencao-e-automacao-industrial-ltda — espelho de cadastro (leitura direta bloqueada por Cloudflare; usado só para confirmar links públicos)
- [58] https://www.fieb.org.br/noticias/jovens-talentos-do-senai-bahia-criam-solucoes-para-industria-durante-o-index/ — FIEB, 11/05/2026, 2ª edição do Grand Prix Regional (Dax Oil + Altus)
- [59] https://www.fieb.org.br/noticias/senai-bahia-premia-vencedores-da-edicao-especial-do-grand-prix-de-inovacao-edicao-index/ — FIEB, 28/08/2025, edição especial INDEX (Lemos Passos + Dax Oil)
- [60] https://www.fieb.org.br/noticias/grand-prix-senai-de-inovacao-destaca-talento-jovem-e-solucoes-para-a-construcao-civil-na-construnordeste/ — FIEB, ago/2026, edição ConstruNordeste (IBPC)
- [61] https://liferay.sistemaindustria.com.br/documents/613033/3429879/PREMIAC%CC%A7A%CC%83O-GP-SENAI-2026.pdf/ — "Premiação GP SENAI 2026", Sistema S (pdf, 428 linhas extraídas)
- [62] https://twotechautomacao.com.br/solucoes.html — TwoTech Automação Industrial (concorrente)
- [63] https://meitech.com.br/trabalhe-conosco/ — Meitech (vaga de programador de CLP)
- [64] https://instagram.com/twautomacao — Instagram oficial (sem conteúdo extraível)
- [65] https://www.clipautomacao.com.br/ — CLIP Automação (fornecedor listado no site da TW)
- [66] https://www.alfacomp.net/automacao-e-monitoramento-de-energia — Alfacomp (concorrente; descrição do mercado)
- [67] https://www.ba.gov.br/juceb/sites/site-juceb/files/migracao_2024/arquivos/wp-content/uploads/2022/01/bol_0122.pdf — Boletim JUCEB 01/2022 (lead: consórcio)
- [69] https://mercatoautomacao.com.br/solucoes-mercato-automacao/gerenciamento-de-energia/ — Mercato Automação (concorrente)

**Fontes acrescentadas na v2.1 (segunda volta, agente de pesquisa):**

- [70] https://www.grundfos.com/br/support/how-to-guides/how-to-get-a-grundfos-energy-check — Grundfos, "Energy Check" (origem do texto usado pela TW) — e https://www.grundfos.com/content/dam/global/activity-assets/wu-asset-management-optimisation/Energy-Optimization-Solutions-AF.pdf (Energy Check vs Energy Audit)
- [71] https://theorg.com/org/tw-manutencao-e-automacao-indl-ltda — TheOrg (2 pessoas, 0 vagas) + perfis públicos da equipa no LinkedIn
- [72] https://linkedin.com/in/felipe-augusto-60aaa9252 — Felipe Augusto (ex-TW, no SENAI CIMATEC desde out/2026)
- [73] https://busca.inpi.gov.br/pePI/jsp/Base_pesquisa.jsp e https://servicos.busca.inpi.gov.br/marcas e https://patents.google.com/xhr/query?url=q%3D%22TW%2BAutomacao%22 e https://revistas.inpi.gov.br/rpi/ — INPI e Google Patents (nenhuma marca/patente confirmada)
- [74] https://viewnet.com.br/projetos/tw2022/ — Viewnet Tecnologia: projeto e cópia do site da TW (2022)
- [75] https://twautomacao.com.br/assets/img/favicons/site.webmanifest — manifest PWA do site (name/short_name vazios)
- [76] https://www.econodata.com.br/consulta-empresa/35099027003000-dinamo-engenharia-ltda — Dínamo Engenharia (concorrente com telemetria)
- [77] https://www.chayaautomacao.com.br/empresa-telemetria — Chaya Automação (telemetria/energia)
- [78] https://polloeng.com.br/solucoes/industrial/ — Pollo Engenharia (manutenção industrial, Camaçari)
- [79] https://www.automind.com.br/empresa/ — AutoMind (TI + automação)
- [80] https://voxmanutencaoindustrial.com.br/ — VOX Manutenção Industrial
- [81] https://www.rbautomacao.com.br/telemetria-automacao-industrial — fonte do levantamento para o conjunto de automação/telemetria de Camaçari
- [82] https://masterbombas-com-br6.webnode.page/ e https://manprotec.com.br/ — grupo de bombas/manutenção (BA, Camaçari)
- [83] https://www.instagram.com/twautomacao/ e https://www.reclameaqui.com.br/empresa/tw-automacao/ e https://www.google.com/maps/search/TW+Automa%C3%A7%C3%A3o,+Rua+Jurupoca,+Lauro+de+Freitas+-+BA — Instagram (149 seguidores, último post 30/07/2024), Reclame Aqui (sem perfil) e ficha no Maps
