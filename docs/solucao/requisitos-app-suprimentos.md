# Pesquisa de UX e requisitos — o gerencial de suprimentos e chão

> **O que é esta peça:** a análise de requisitos e o estudo de casos de utilizador do
> protótipo mobile de suprimentos e chão (`prototypes/suprimentos/`). Responde a três
> perguntas: **quem** usa a aplicação no dia-a-dia, **o que** tem de ser registado para
> que a promessa de data deixe de ser uma opinião, e **como** se sabe que a solução
> funciona — o que ainda está por medir.
>
> Data: 03/12/2026 · Método: personas orientadas por dados, mapa de jornada e
> rastreio de requisitos, à frente do protótipo `prototypes/suprimentos/product.md`.
> Números: `docs/datasets/*.csv` (sintéticos, DEMO). Método: o que já está escrito e
> auditado no repositório.

## TL;DR

1. **Seis papéis, um registo.** O mesmo ciclo da OS é operated por seis pessoas
   diferentes — e hoje nenhuma delas escreve num sítio que a outra leia. O problema não
   é a falta de dados: é a falta de **registo partilhado**.
2. **O gargalo não é a máquina: é a passagem.** 25 % das ordens ficam à espera de
   material (6 em 24) e o lead time prometido é de 43 dias em média, contra 10,6 a
   37,1 h de trabalho registado por ordem. O tempo que domina o prazo é **espera** — e é
   a lacuna E1–E4, que ninguém mediu.
3. **Um recurso, uma fila.** A bancada de ensaio é o único ponto onde a operação
   converge. Uma máquina reprovada prende todas as ordens que esperam validação, e hoje
   esse bloqueio não existe em lado nenhum — só na conversa.
4. **A customização é onde o dinheiro se perde.** A peça redesenhada para cada cliente
   não se acumula: o orçamento é refeito, e a data prometida é feita sem base.
5. **O protótipo já responde a 12 dos 14 requisitos funcionais.** O que falta é a
   **medição**: minutos de gestor por OS, horas de espera por passagem e taxa de
   retrabalho. Sem isso, o business case continua sem o número que o sustenta.

---

## 1. Método, e o que ele pode e não pode provar

O método é o das **personas orientadas por dados**: parte-se do registo de execução
existente (apontamentos, capacidade, tempos padrão, materiais, ordens) e das fontes
públicas da operação, e constroem-se os papéis a partir do que os dados mostram — não
de entrevistas inventadas. A ferramenta de geração de personas do kit de UX foi usada
como grade de leitura (arquetipo, frequência, dispositivo, contexto, pontos de dor), mas
**os nomes, as histórias e as citações não são de uma entrevista**: são inferências
marcadas como tal.

Três regras de honestidade, aplicadas a toda a peça:

| Regra | O que significa |
| --- | --- |
| **[observado]** | está num CSV sintético ou num documento público do repositório, com a fonte |
| **[inferência]** | é leitura nossa a partir dos anteriores; pode estar errada |
| **por medir** | é uma lacuna conhecida; o protótipo declara-a como premissa e nada mais |

**O que este estudo não é:** não é uma pesquisa de campo. A visita à operação foi uma
sessão; os dados que alimentam o protótipo são sintéticos. A peça serve para fixar
*o que* o sistema tem de registar e *como* se vai provar que serve — não para
afirmar o que a operação sente hoje.

## 2. A base de evidência

O que os conjuntos sintéticos e os documentos públicos dizem, em números:

| Observado | Valor | Fonte |
| --- | --- | --- |
| Ordens de serviço | 24 (10 planeadas, 6 concluídas, 2 em andamento, **6 à espera de material**) | `docs/datasets/ordens.csv` |
| Esforço por ordem | 10,6 h a 37,1 h | `docs/datasets/ordens.csv` |
| Valor por ordem | R$ 826,80 a R$ 2 893,80; total R$ 43 703 | `docs/datasets/ordens.csv` |
| **Lead time prometido** | **34 a 45 dias** (média 43) | `docs/datasets/ordens.csv` |
| Ordens prioritárias (alta/urgente) | 5 em 24 | `docs/datasets/ordens.csv` |
| SKUs | 36; 6 críticos; **3 críticos com estoque zero** (HID-CON-01, ESP-INC-01, ESP-REC-01); 4 sem estoque | `docs/datasets/materiais.csv` |
| Lead time de compra | média 21 dias, máximo 45 | `docs/datasets/materiais.csv` |
| Apontamentos | 40 apontamentos, 12 020 min | `docs/datasets/apontamentos.csv` |
| Tempo por etapa | preparação 1 670 min · mecânica 2 990 · hidráulica 2 810 · elétrica 2 515 · acabamento/testes 2 035 | `docs/datasets/apontamentos.csv` |
| **Retrabalho** | **4 apontamentos**; 3 apontamentos pausados | `docs/datasets/apontamentos.csv` |
| Equipa | 5 montadores, 2 turnos, 42 dias, 676 h disponíveis | `docs/datasets/capacidade.csv` |
| Tempos padrão | 90 a 480 min por etapa, **amostras de 6 a 14** (referência de oficina, não estatística) | `docs/datasets/tempos_padrao.csv` |
| Instalações | 10 clientes, 21 skids; 1 adiada | `docs/datasets/instalacoes.csv` |
| A cadeia real | 11 nós, do fornecedor ao cliente final, com 6 pontos de ruído | `docs/knowledge-base/diagramas.html` |
| Os portões do registo | 7 portões, cada um com pergunta, causa e responsável | `docs/knowledge-base/ciclo-os-logica.md` |

**A leitura que estes números sustentam:** o trabalho registado por ordem (10,6–37,1 h)
e o prazo prometido (34–45 dias) não estão na mesma escala. O que enche o prazo não é o
trabalho: é a espera entre a encomenda, a matéria comprada, a passagem entre áreas e a
bancada. É exatamente o que o repositório marca como **«por medir»** nos pontos E1–E4.

## 3. Os seis papéis

Cada papel abaixo é uma **inferência orientada por dados**: o que faz, com que
frequência, com que dispositivo, o que o trava. A tabela de evidência diz de onde vem
cada afirmação.

### P1 · A gestor — decide o orçamento e a data

| | |
| --- | --- |
| **Contexto [observado]** | fecha a customização, emite a ordem de compra e promete a data ao cliente; é quem responde pelo orçamento e pela promessa (portões 1 e 7, `docs/knowledge-base/ciclo-os-logica.md`) |
| **Frequência e dispositivo [inferência]** | diária, telemóvel e PC; fecha o dia no escritório, responde a clientes fora |
| **Objectivos** | prometer uma data que se cumpra; não redesenhar a mesma peça para cada cliente; saber o custo antes de aceitar |
| **Frustrações** | a data sai de conversa; o total do orçamento só existe escrito à mão; a customização do cliente anterior não volta |
| **Mede** | horas de gestor por OS; margem real por ordem; % de promessas cumpridas |
| **O que a app lhe dá** | a data **estimada** separada da **prometida**; o orçamento vivo, com a customização a ficar registada; a menor margem de promessa de todas as OS abertas |
| **O que a app não lhe dá** | o custo-hora real (é premissa), o histórico de margens (não há dados) |

### P2 · O almoxarifeado — dá a baixa e reserva o material

| | |
| --- | --- |
| **Contexto [observado]** | separa e confere o kit; avisa o planejamento quando falta (`docs/knowledge-base/diagramas.html`, elo 1 da cadeia de informação) |
| **Frequência e dispositivo [inferência]** | contínua, no chão; telemóvel, uma mão, luvas |
| **Objectivos** | saber o que está reservado a quem; não servir a peça à OS errada; que a falta seja vista antes de travar a bancada |
| **Frustrações** | a reserva vive na cabeça de cada um; o item errado chega à bancada; a compra urgente é o sintoma, não a causa (M01/M02) |
| **Mede** | % de kits confirmados; horas de espera por material; picking sem erro |
| **O que a app lhe dá** | a reserva com **dono e data**, ligada à OS e à etapa que a consome; a entrada e a saída registadas; a lista do que está em falta por SKU crítico |
| **O que a app não lhe dá** | leitura de código de barras (fora do protótipo), contagem física |

### P3 · O montador mecânico — fabrica e monta (calderaria e estrutura)

| | |
| --- | --- |
| **Contexto [observado]** | executa as etapas de estrutura, manifolds, bombas e interligações hidráulicas (`apps/pcp/src/mockRouting.ts:8-68`); 2 990 + 2 810 min apontados na montagem mecânica e hidráulica |
| **Frequência e dispositivo [inferência]** | turno inteiro, chão de fábrica, telemóvel no suporte ou no bolso |
| **Objectivos** | saber o que fazer a seguir e o que está à espera; confirmar o que está reservado; não voltar atrás por falta de peça |
| **Frustrações** | a lista de insumos está desatualizada (M02); a conferência do kit é feita tarde; a equipa é alocada a serviço externo e a data escorrega sem aviso (M03) |
| **Mede** | minutos por etapa contra o padrão; retrabalho; paragens por falta |
| **O que a app lhe dá** | **a próxima acção** (a etapa, o checklist, o material a reservar); o registo do que reservou; a data que a etapa herda |
| **O que a app não lhe dá** | a planta no bolso (hoje vem em papel ou e-mail) |

### P4 · O montador elétrico — a sala ao lado

| | |
| --- | --- |
| **Contexto [observado]** | monta os painéis e as interligações elétricas e liberta para acabamento (`apps/pcp/src/mockRouting.ts:70-84`); 2 515 min apontados |
| **Contexto [observado]** | a montagem elétrica **corre em paralelo** com a hidráulica e as duas convergem no acabamento (`apps/pcp/src/mockRouting.ts:56-68`, `apps/pcp/src/mockRouting.ts:86-95`) |
| **Frustrações** | a entrada e a saída do quadro não têm critério de aceite escrito; a dependência da parte mecânica não é visível |
| **O que a app lhe dá** | a lista de material da planta elétrica; a marca das camadas que a customização mudou; a convergência com o outro ramo escrita no cronograma |
| **O que a app não lhe dá** | a lista de bornes da planta (o dado não é público) |

### P5 · O supervisor de ensaios — opera a bancada

| | |
| --- | --- |
| **Contexto [observado]** | a bancada de ensaio é um activo público da empresa (150 m³/h, 30 bar, reservatório de tratamento) e é onde a mesma peça que se entrega é ensaiada antes de sair (`docs/pitch/anatomia-3d.md`, candidato 6) |
| **Contexto [observado]** | o recurso partilhado é uma entidade de primeira classe: a fila do recurso e o bloqueio por fuga têm de ser visíveis nas OS que esperam (`docs/knowledge-base/ciclo-os-logica.md` `1 e `5) |
| **Frustrações** | o retrabalho depois do teste volta sem causa registada (M04); a garantia fica em papel |
| **O que a app lhe dá** | **a fila**: quem está a ser ensaiado e quem está preso; a causa do bloqueio; a paragem registada com data |
| **O que a app não lhe dá** | o relatório de ensaio em PDF (o protótipo regista o resultado, não o emite) |

### P6 · O fiscal — fecha a nota

| | |
| --- | --- |
| **Contexto [observado]** | a nota é uma coluna da folha; a expedição fecha sem documento ligado (`docs/knowledge-base/ciclo-os-logica.md` `2, ramo D) |
| **Frustrações** | a rotina fiscal não tem versão; uma mudança de política parte o mês |
| **O que a app lhe dá** | a cadeia completa até à expedição, com cada item datado; o registo do que foi emitido e por quem |
| **O que a app não lhe dá** | **não emite nota, não recalcula tributo** (`docs/knowledge-base/ciclo-os-logica.md` `6) |

## 4. A jornada completa, da OS à nota fiscal

A rotina do utilizador, uma a uma, com o registo que cada passo tem de deixar:

| # | Passo | Quem | Como é hoje [observado] | O que a app exige | O registo que nasce | Atrito |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Entra a OS** | Gestão | encomenda por e-mail; a OS existe na cabeça e na folha | OS com cliente, modelo, revisão, especificação | OS + especificação | a customização nasce no e-mail e perde-se |
| 2 | **Fecha o orçamento** | Gestão | folha de orçamento impressa, total escrito à mão | linhas de catálogo e linhas customizadas, com medida e origem | orçamento vivo + customização | o total só existe no papel (ramo A) |
| 3 | **Encomenda** | Compras | telefone ao fornecedor; lead time na cabeça | ordem de compra com data e lead time por SKU | ordem de compra + prazo por insumo | lead time real fora do registo (nó 1) |
| 4 | **Baixa e reserva** | Almoxarifado | folha de conferência de kit | baixa de entrada e saída; reserva por OS com dono e data | reserva + movimento | a reserva não é registo; a peça pode ser servida duas vezes (ramo C) |
| 5 | **Prepara o fiscal** | Fiscal | série e cadastro noutro sítio | a OS fica pronta a facturar, com a cadeia datada | estado fiscal | a nota é uma célula (ramo D) |
| 6 | **Executa a fabricação** | Montagem | folha de trabalho, lista de insumos | checklist por etapa, com material reservado, uma acção por ecrã | apontamento + reserva | a conferência de kit é feita tarde (M02) |
| 7 | **Ensaiar** | Supervisor | bancada, sem fila visível | fila do recurso, com a paragem e a causa | ensaio + fila + não conformidade | uma máquina reprovada prende quem espera, sem registo (M04) |
| 8 | **Expedir** | Gestão | conferência informal; garantia em papel | checklist de expedição com cada item datado | checklist de expedição | a garantia fica em papel, sem histórico (nó 8) |
| 9 | **Emitir a nota** | Fiscal | nota emitida à mão, registada depois | a app regista o que foi emitido; **não emite** | nota ligada à OS | a rotina fiscal não tem versão (ramo E) |

**O momento que a jornada mostra:** entre o passo 3 e o passo 7 há 43 dias de prazo
prometido e menos de 40 horas de trabalho registado. A app não resolve essa diferença
— **torna-a visível**, com a espera desenhada a tracejado no cronograma.

## 5. Onde o registo se perde hoje

Do que já está escrito e auditado no repositório, e que este protótipo assume:

| Fonte | O que diz | Como aparece no protótipo |
| --- | --- | --- |
| Quatro rastos (`ciclo-os-logica.md` `2) | papel, folha de cálculo, e-mail/PDF e pastas — ligados por uma pessoa só | uma única cadeia de registo, com data e responsável |
| Cinco causas (`ciclo-os-logica.md` `3) | A orçamento em papel · B customização não acumula · C reserva não é registo · D nota é uma célula · E rotina fiscal sem versão | A e B no orçamento vivo; C no checklist; D e E na passagem e no histórico |
| Pontos de ruído M01–M06 (`diagramas.html`) | lista de insumos desatualizada · kit conferido tarde · equipa alocada fora · retrabalho pós-teste sem causa · promessa termina na doca · data sem base de capacidade | lista de insumos por etapa; bloqueios com causa; a data estimada separada da prometida |
| Sete portões (`ciclo-os-logica.md` `1) | cada portão é uma pergunta com causa e responsável | catorze etapas: os sete portões expandidos pelas etapas de execução e de material |
| Regra de autonomia (`ciclo-os-logica.md` `6) | nenhuma tela depende do ERP; o produto não emite, não recalcula, não substitui o contabilista | o rodapé e as RNF |

## 6. Requisitos

### 6.1 Funcionais

| RF | Requisito | Verificável por |
| --- | --- | --- |
| RF-01 | A aplicação abre numa OS e mostra a etapa em que ela está, sem pedir ligação ao ERP | abrir a app offline e ver a etapa |
| RF-02 | A cadeia tem catorze etapas e o número de OS em cada uma, à vista, no topo | o widget da cadeia |
| RF-03 | Tocar numa etapa leva ao painel dessa etapa, com a pergunta, o responsável e a passagem | tocar no segmento |
| RF-04 | O operador reserva material na etapa, e a reserva fica com dono e data | botão *reservar* no checklist |
| RF-05 | Uma OS travada por material mostra a causa e a etapa onde travou | cartão da OS + estado *bloqueado* |
| RF-06 | O recurso de ensaio é uma fila: mostra quem está a ser ensaiado e quem está preso | a faixa da fila |
| RF-07 | Quando o recurso para, as OS que esperam ficam bloqueadas **com causa escrita** | acção *marcar fuga* |
| RF-08 | O orçamento distingue linha de catálogo de linha customizada, e a customização fica registada | folha da OS, secção orçamento |
| RF-09 | Uma exigência de customização muda o material, as horas e a data estimada, à vista | acção *30 kW* na folha do produto |
| RF-10 | O produto abre o seu detalhamento 3D em quatro camadas, com as OS vivas desse modelo | índice de produtos |
| RF-11 | Da ficha de um produto chega-se ao checklist das OS em andamento daquele SKU, já filtrado | atalho *checklist deste SKU* |
| RF-12 | O cronograma sobrepõe todas as operações e distingue o trabalho da espera | vista Cronograma |
| RF-13 | A data prometida e a data estimada aparecem lado a lado, nunca fundidas | cartão da OS e do KPI |
| RF-14 | A aplicação funciona sem rede, sem CDN e sem localStorage | abrir por duplo clique |

### 6.2 Regras

As regras desta peça têm prefixo próprio, **RS-xx** (*regras de suprimentos*): a família
`RN-xx` pertence a `docs/solucao/requisitos-pcp.md` e não muda de dono.

| RS | Regra |
| --- | --- |
| RS-01 | uma peça reservada a uma OS não pode ser reservada a outra |
| RS-02 | a customização é proposta; ninguém a herda em silêncio |
| RS-03 | o registo é *append-only*: corrigir é acrescentar |
| RS-04 | sem causa escrita, não há bloqueio |
| RS-05 | a data prometida só muda com revisão registada |
| RS-06 | o recurso partilhado é uma fila; o bloqueio tem causa e responsável |
| RS-07 | a espera entre áreas é declarada, não escondida |
| RS-08 | a etapa atual é a que está em trabalho; havendo ramos paralelos, a que começou mais tarde; senão, a primeira não entregue |
| RS-09 | a app não emite, não recalcula e não bloqueia |
| RS-10 | a cor nunca é o único canal: cor, texto e marca |

### 6.3 Não funcionais

| RNF | Requisito |
| --- | --- |
| RNF-01 | **Offline-first absoluto**: zero *fetch*, zero CDN, zero dependência de runtime |
| RNF-02 | **Mobile-first**: alvos de toque de 44 px, navegação ao alcance do polegar, sem overflow horizontal a 360 px |
| RNF-03 | **Acessibilidade**: *tablist*, *tab* e *tabpanel* com *aria-selected*, região *aria-live*, foco visível, contraste AA |
| RNF-04 | **Números tabulares** em todo o valor; nada de colunas a saltar |
| RNF-05 | **Método e número separados**: o método é verificável no repositório; o número é premissa, rotulada |
| RNF-06 | **Sigilo**: nenhum identificador do cliente, nenhum material retirado da árvore |
| RNF-07 | **Rastreabilidade**: cada linha de dados aponta para a sua origem (CSV, roteiro ou premissa) |
| RNF-08 | **Portão automático**: o CI falha se a peça deixar de ser autossuficiente, se o JS não fizer parse, se *data.js* divergir dos CSV ou se a rotulagem DEMO desaparecer |

## 7. Critérios de aceitação

O protótipo só é considerado conforme se, no CI e à mão:

1. `prototypes/suprimentos/index.html` abre por duplo clique, sem erros na consola.
2. Nenhuma referência a *http*, *https* ou CDN nos quatro ficheiros da peça.
3. `node --check prototypes/suprimentos/app.js` passa; *data.js* regenera-se sem diferença a partir dos CSV.
4. A 360 px de largura não há scroll horizontal (verificado no browser a 390 px).
5. A acção *marcar fuga no ensaio* leva o número de OS na etapa Ensaio de 0 para 2 ou mais, e o KPI da espera sobe.
6. A acção *30 kW* altera pelo menos sete linhas de material, acrescenta uma linha nova, e o aviso escreve o impacto em horas e em reais.
7. As seis figuras 3D carregam; nenhuma fica com ícone quebrado.
8. O rodapé declara os dados sintéticos e as fontes.

## 8. Rastreio: o que existe hoje

| RF | Onde está no protótipo | Estado |
| --- | --- | --- |
| RF-01, RF-02, RF-03 | widget da cadeia + 14 abas de etapa (Início) | feito |
| RF-04 | checklist do operador (folha da OS) | feito |
| RF-05 | cartão da OS, estado *bloqueado* com causa | feito |
| RF-06, RF-07 | fila do recurso + acção *marcar fuga* (Início) | feito |
| RF-08 | orçamento na folha da OS | feito |
| RF-09 | configuração viva na folha do produto | feito |
| RF-10 | índice de produtos + carrossel de 4 camadas | feito |
| RF-11 | *checklist deste SKU* na folha do produto | feito |
| RF-12 | vista Cronograma, com trabalho e espera | feito |
| RF-13 | KPI *Compromisso em dia* com a menor margem; cartão da OS | feito |
| RF-14 | offline, sem *localStorage* | feito |
| **medição** | minutos de gestor por OS, espera por passagem, retrabalho | **por fazer** — é o `9 |

## 9. Como se prova que isto serve

O repositório tem o instrumento pronto e a sessão por fazer: os **minutos de gestor por
OS** são o número de que o business case precisa, e a espera entre áreas é a lacuna E1–E4.
O plano mínimo, com o que já existe:

| Medida | Instrumento | Quando | Decisão que desbloqueia |
| --- | --- | --- | --- |
| Minutos de gestor por OS | folha de registo e motor de consolidação já preparados | uma semana de trabalho real | o valor do ganho no pitch |
| Espera entre áreas | marcação de passagem no checklist (o operador regista quando entrega) | um mês | substituir a premissa de 3 dias por um número medido |
| Espera pela bancada | fila do recurso, com a hora de entrada e de saída | contínuo | dimensionar a bancada e o stock |
| Retrabalho | apontamentos com causa | contínuo | a qualidade como indicador, não como anecdote |
| Promessa cumprida | data prometida (já registada) contra data de fecho | contínuo | a credibilidade da data |

**A pergunta de teste de usabilidade** (a que o protótipo tem de passar com um operador
real, no chão, com luvas): *«você sabe o que tem de fazer a seguir, e o que está à
espera de si?»* — e a segunda, feita ao supervisor: *«quando a máquina falha, quem fica
preso, e quem sabe?»*

## 10. Limites deste estudo

1. **Os dados são sintéticos.** As percentagens e os volumes servem para desenhar a
   interface, não para decidir preço nem promessa.
2. **A visita foi uma sessão.** Não há teste com utilizadores; o `9 é o plano, não o
   resultado.
3. **A espera entre áreas é premissa.** O número de 3 dias existe para tornar a espera
   visível; não é medido.
4. **As personas são inferidas**, não entrevistadas. Nomes e figuras são de demonstração.
5. **Falta o ERP e a contabilidade.** A app é autónoma por desenho; a integração, se vier,
   é leitura.

## Sources

1. `docs/datasets/ordens.csv` · `docs/datasets/materiais.csv` · `docs/datasets/apontamentos.csv` · `docs/datasets/capacidade.csv` · `docs/datasets/tempos_padrao.csv` · `docs/datasets/instalacoes.csv` — o conjunto sintético DEMO e o seu dicionário em `docs/datasets/dataset-catalog.md`.
2. `docs/knowledge-base/ciclo-os-logica.md` — os sete portões, os quatro rastos, as cinco causas, as invariantes, a regra de autonomia.
3. `docs/knowledge-base/diagramas.html` — cadeia de valor de 11 nós, mapa de processo por área, pontos de ruído M01–M06, pontos de espera E1–E4.
4. `apps/pcp/src/mockRouting.ts:8-108` — o roteiro R1/R2: etapas, áreas, materiais, checklists e passagens.
5. `docs/pitch/anatomia-3d.md` — as seis figuras, as quatro camadas e a bancada de ensaio (150 m³/h, 30 bar, reservatório).
6. `docs/knowledge-base/artifact-design-system.md` — tokens, estados e a regra de que a cor nunca é o único canal.
7. `prototypes/suprimentos/product.md` — a spec do protótipo: método, premissas e portões.
8. `docs/solucao/requisitos-pcp.md` — os requisitos do módulo de PCP, que esta peça estende e não repete.
