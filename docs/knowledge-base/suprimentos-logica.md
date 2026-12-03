# Modelo lógico da cadeia de suprimentos e chão

> A leitura escrita do que o protótipo de suprimentos assume sobre o processo: a cadeia
> de catorze etapas, a gramática de estados, o recurso partilhado, a regra da etapa atual,
> o modelo de dados, a decisão dentro da etapa e as fronteiras da app. O HTML é o desenho;
> este ficheiro é a leitura em texto, para citar e para discutir.
>
> Data: 03/12/2026 · Base: o protótipo mobile de suprimentos e chão
> (`prototypes/suprimentos/product.md`, `prototypes/suprimentos/app.js`) e o modelo lógico do
> ciclo administrativo (`docs/knowledge-base/ciclo-os-logica.md`) · Artefacto:
> `docs/knowledge-base/suprimentos-logica.html`.

## TL;DR — decisão em minutos

1. **A cadeia tem catorze etapas em três blocos.** Comercial e suprimentos (OS, ORC, OC,
   BAIXA, FIS), fabricação e montagem (BASE, MAN, BOMPAS, HID, ELET em paralelo, ACAB) e
   ensaio, expedição e fiscal (ENSAIO, EXPD, NF). Cada etapa é **uma** pergunta, com quem
   responde e o registo que produz. [observado]
2. **A gramática tem cinco estados e a cor nunca é o único canal.** Por abrir, em curso, à
   espera, feito e bloqueado — e o bloqueio nunca aparece sem causa escrita. [observado]
3. **O recurso partilhado é um só: a bancada de ensaio.** Uma fila, um recurso; quando a
   máquina reprova, as OS que esperam validação ficam presas e a espera passa a ter causa e
   horas. [observado]
4. **A etapa atual tem regra declarada:** havendo dois ramos em paralelo, ganha o que
   começou mais tarde; sem nenhum em curso, é a primeira não entregue. [observado]
5. **O que é medido é o trabalho; o que não é medido é a espera.** As horas de referência vêm
   do roteiro R1/R2; a espera entre áreas (E1–E4) continua «por medir» e no protótipo vale
   3 dias úteis como **premissa declarada**, não como medição. [observado] + [inferência]
6. **O modelo tem oito entidades e nove invariantes:** as cinco do ciclo administrativo,
   adaptadas às catorze etapas, mais quatro que a cadeia impõe. [observado]
7. **A app regista; não emite, não recalcula, não fala com o ERP e não bloqueia a operação.**
   [observado]

---

## 1. A espinha das catorze etapas

A cadeia é fixa e vive no código: `CADEIA` (`prototypes/suprimentos/app.js:107-156`) e os
três blocos (`prototypes/suprimentos/app.js:101-105`). A ordem das catorze é também a ordem
do cronograma — o motor agenda as etapas uma a uma, em cadeia
(`prototypes/suprimentos/app.js:280-327`).

**Metade da cadeia está ancorada no roteiro público; a outra metade é premissa do protótipo.**
Sete etapas (`BASE`, `MAN`, `BOMPAS`, `HID`, `ELET`, `ACAB`, `ENSAIO`) apontam para uma
etapa do roteiro R1/R2 e herdam as suas horas de referência
(`prototypes/suprimentos/app.js:23-95`; `apps/pcp/src/mockRouting.ts:8-110`). As outras sete
(`OS`, `ORC`, `OC`, `BAIXA`, `FIS`, `EXPD`, `NF`) não têm roteiro: as suas horas são
uma declaração do protótipo, e por isso estão na secção 8.

### 1.1 Bloco comercial e suprimentos

| # | Etapa | Quem responde | h | A pergunta | O registo que produz | A passagem |
|---|---|---|---|---|---|---|
| 1 | **OS** · Ordem de serviço | Gestão | 1 | A encomenda entrou com a especificação do cliente? | a OS com a especificação registada: encomenda, modelo, equipamento, esforço, entrada, prazo, valor | abre a cadeia — nada a jusante corre sem ela |
| 2 | **ORC** · Orçamento e customização | Gestão | 2 | O orçamento está fechado com as customizações do cliente dentro? | o orçamento vivo: linhas de catálogo e linhas customizadas, com medida, origem e data | o orçamento fechado libera a encomenda do que falta |
| 3 | **OC** · Ordem de compra | Compras | 1 | O que falta está encomendado e com prazo? | a encomenda do insumo crítico e o seu prazo — o limite da data, não a opinião do gestor | o material encomendado entra no estoque |
| 4 | **BAIXA** · Baixa de entrada e saída | Almoxarifado | 1 | O material entrou e saiu do estoque para esta OS? | movimento de suprimentos ligado à expedição: entrada, saída e reserva por OS | a matéria está conferida; a OS pode seguir |
| 5 | **FIS** · Set fiscal | Fiscal | 1 | A OS está pronta para facturar? | cadastro, série e nota: o registo diz o que foi emitido, não emite | a OS está registada do lado fiscal e entra na fabricação |

### 1.2 Bloco fabricação e montagem

| # | Etapa | Quem responde | h | A pergunta | O registo que produz | A passagem |
|---|---|---|---|---|---|---|
| 6 | **BASE** · Estrutura e sobrebases | Fabricação mecânica | 4 | As longarinas e a caixa estão feitas? | a peça rastreada, com a planta anexada | disponibilizar a estrutura e as sobrebases conferidas para a montagem |
| 7 | **MAN** · Manifolds de sucção e recalque | Fabricação mecânica | 4 | Os manifolds estão identificados e conferidos? | os manifolds conferidos, identificados | encaminhá-los à integração hidráulica |
| 8 | **BOMPAS** · Bombas e motores | Montagem mecânica | 4 (R2: 3) | Os conjuntos estão fixados e alinhados? | os conjuntos fixados e alinhados, com os materiais consumidos | sinalizar as bases ocupadas e os conjuntos prontos para interligação |
| 9 | **HID** · Interligações hidráulicas | Montagem mecânica | 3 | O conjunto hidráulico está conferido e sustentado? | o conjunto hidráulico liberado, com os suportes conferidos | liberar o conjunto hidráulico para a montagem elétrica — **em paralelo com ELET** |
| 10 | **ELET** · Painéis e interligações elétricas | Montagem elétrica | 2 | A estrutura elétrica está montada e conferida? | a estrutura elétrica conferida: checklist e lista de material | encaminhar o conjunto identificado para acabamento — **em paralelo com HID** |
| 11 | **ACAB** · Pintura e acabamento | Acabamento | 1 | Saiu do acabamento, com identificação legível? | o acabamento conferido, com identificação legível | entregar o skid acabado à inspeção e aos testes — **convergência das duas salas** |

### 1.3 Bloco ensaio, expedição e fiscal

| # | Etapa | Quem responde | h | A pergunta | O registo que produz | A passagem |
|---|---|---|---|---|---|---|
| 12 | **ENSAIO** · Ensaio no recurso partilhado | Testes e supervisão | 3 | O recurso de ensaio está livre? há fuga? | a fila do recurso e o resultado do ensaio | encaminhar o skid identificado e o relatório de testes para liberação |
| 13 | **EXPD** · Expedição | Expedição | 1 | Nota emitida? entrada e saída registadas? | a checklist de expedição, com cada item datado e ligado à nota | a expedição fechada libera a emissão |
| 14 | **NF** · Emissão da nota fiscal | Fiscal | 1 | A nota foi emitida e registada? | a nota emitida e registada | fecha a cadeia |

**Três coisas que o desenho tem de mostrar.** [observado]

- **O ramo duplo.** HID e ELET correm em paralelo — salas diferentes — e o protótipo marca-o
  no código (`paralela: true`, `prototypes/suprimentos/app.js:136`). O acabamento só começa
  no máximo das duas (`prototypes/suprimentos/app.js:313`), e a entrega da etapa é o fim do
  trabalho **mais a passagem** (`pronto = fim + espera`, `prototypes/suprimentos/app.js:284`):
  a elétrica acaba antes da hidráulica, mas a OS só conta como entregue quando as duas
  convergem.
- **O recurso único.** Só a etapa ENSAIO tem `recurso: true`
  (`prototypes/suprimentos/app.js:142`). É o único ponto da cadeia onde duas OS não podem
  estar em curso ao mesmo tempo.
- **O set fiscal antes da fábrica.** FIS é cadastro de série e nota; NF é a emissão, e fecha
  a cadeia. O protótipo agenda o cadastro fiscal **antes** da fabricação
  (`prototypes/suprimentos/app.js:290-294`). [observado] O repositório não contém fonte que
  diga que o cadastro fiscal precede a fabricação — é uma escolha de modelagem do protótipo.
  [inferência]

**Soma das horas de referência declaradas:** 29 h nas catorze etapas (soma aritmética das
constantes do código, não uma medição). Do roteiro R1/R2 entram 21 h em R1 e 20 h em R2; o
roteiro completo tem 24 h em R1 e 23 h em R2 porque inclui a etapa KIT, que a cadeia não
repete (`apps/pcp/src/mockRouting.ts:3-118`; `docs/knowledge-base/diagramas.html:483-491`).

---

## 2. Os estados e a gramática

Cinco estados, os mesmos para as catorze etapas. O código tem cinco valores internos
(`neutro`, `curso`, `espera`, `feito`, `bloqueado`) e a interface escreve-os em texto
(`concluida`, `em curso`, `por abrir` — `prototypes/suprimentos/app.js:844-848`).

| Estado | O que significa | Quem o escreve | Marca |
|---|---|---|---|
| **por abrir** (`neutro`) | a etapa ainda não começou; não há data de início | o motor, por comparação com a data de referência | ponto |
| **em curso** (`curso`) | começou e ainda não terminou | o motor | triângulo |
| **à espera** (`espera`) | o trabalho acabou, mas a passagem ainda não foi consumida — ou o recurso não liberou | o motor | triângulo, com a causa ao lado |
| **feito** (`feito`) | entregue, com data | o motor | visto |
| **bloqueado** (`bloqueado`) | a etapa parou, **com causa escrita** | o motor, sempre acompanhado de `causa` | exclamação |

**Porquê a cor nunca é o único canal.** [observado]

- O estado aparece **escrito** ao lado da cor: o cartão da OS traz o código da etapa e o
  texto do estado (`prototypes/suprimentos/app.js:690-700`); a espinha da OS escreve
  «concluida», «em curso» ou «por abrir» (`prototypes/suprimentos/app.js:848`); a marca
  (visto, triângulo, ponto, exclamação) é um carácter, não uma cor
  (`prototypes/suprimentos/app.js:846`, `prototypes/suprimentos/app.js:1036`).
- O bloqueio **carrega sempre uma causa em texto**, e o código só produz três:
  «material em falta — o kit não está conferido» (`prototypes/suprimentos/app.js:363`),
  «a bancada está em reparo (fuga) — a fila para aqui» e «aguarda a liberação da bancada»
  (`prototypes/suprimentos/app.js:376`).
- A fila do recurso escreve o **motivo** de cada posição: «em ensaio na bancada», «preso: a
  bancada está em reparo (fuga)», «aguarda o recurso — 12,0 h em fila», «a entrar na
  bancada» (`prototypes/suprimentos/app.js:466-478`).
- O widget da cadeia mostra **código e número** em cada segmento
  (`prototypes/suprimentos/app.js:646-660`).

Um estado sem causa escrita não existe no modelo: a gramática é a do ciclo administrativo
(`docs/knowledge-base/ciclo-os-logica.md:41-48`) estendida às catorze etapas.

---

## 3. O recurso partilhado: a bancada de ensaio

**O ensaio é o único recurso partilhado da cadeia.** [observado] A bancada é um activo
público — vazão máxima de 150 m³/h, pressão máxima de 30 bar, com sistema automático de
tratamento de água (`docs/pitch/anatomia-3d.md:113`, `docs/pitch/anatomia-3d.md:387-389`).
O protótipo usa-a como recurso, sem inventar capacidade: a bancada entra na cadeia como
etapa serializada.

**A fila.** Uma OS entra na fila do recurso quando o seu trabalho na bancada está agendado e
o acabamento já entregou (`filaEnsaio`, `prototypes/suprimentos/app.js:461-479`). «Chegou à
bancada» é, exactamente, o fim do acabamento: a partir daí a OS depende exclusivamente da
bancada. A serialização é explícita — `recursoLivre` guarda o fim do ensaio anterior e o
seguinte não começa antes (`prototypes/suprimentos/app.js:278`, `prototypes/suprimentos/app.js:318`).

**O que acontece quando a máquina reprova.** [observado]

1. A acção «Marcar fuga no ensaio» põe o recurso em reparo durante **4 dias úteis** e
   reconstrói o cronograma com essa janela (`prototypes/suprimentos/app.js:1146-1153`).
2. As OS que chegam param à porta: o início do ensaio é empurrado para o fim da janela
   (`prototypes/suprimentos/app.js:315`).
3. A espera passa a ter **causa e medida**: a espera é a diferença entre o início do ensaio e
   o momento em que o skid ficou pronto (`prototypes/suprimentos/app.js:317`), e o estado passa a
   «bloqueado» com a causa «a bancada está em reparo (fuga) — a fila para aqui»
   (`prototypes/suprimentos/app.js:375-378`).
4. A posição na fila escreve «preso: a bancada está em reparo (fuga)»
   (`prototypes/suprimentos/app.js:472`).
5. «Liberar o recurso» desfaz, e o evento fica escrito no histórico append-only.

**Porque é um problema de registo e não de software.** [inferência, com base observada] O
software não repara a máquina e não acelera a fila — nem podia. O que o registo muda é a
**visibilidade do gargalo**: antes da escrita, a espera era tempo morto entre duas pessoas;
depois, é uma etapa com nome, uma causa, um responsável (a área de testes), horas em fila e
uma data prevista. O bloqueio não impede ninguém de trabalhar: é escrito, não imposto. A
parada continua a ser um facto da operação; o que passa a existir é o registo que a torna
legível, datável e auditável — a mesma regra do ciclo administrativo: nenhuma tela sem causa
(`docs/knowledge-base/ciclo-os-logica.md:41-48`).

**Uma regra colateral que a fila impõe.** A OS cujo kit não está conferido **não ocupa** o
recurso de ensaio: as etapas a jusante ficam sem data
(`prototypes/suprimentos/app.js:295-303`). O travado na matéria não vira travado na bancada.

---

## 4. A etapa atual e a regra da espera

### 4.1 A regra da etapa atual

O motor decide em que etapa cada OS está na data de referência, em quatro passos
(`etapaDe`, `prototypes/suprimentos/app.js:330-382`). [observado]

1. **Havendo etapa em curso, ganha a que começou mais tarde.** Percorre a cadeia e fica a
   etapa cujo início é o mais recente entre as que estão em curso
   (`prototypes/suprimentos/app.js:337-341`). É o desempate do ramo paralelo: quando HID e
   ELET correm ao mesmo tempo, a OS é reportada na que começou por último — a mais recente,
   não a mais avançada.
2. **Sem nenhuma etapa em curso, é a primeira não entregue.** Percorre a cadeia pela ordem
   e fica na primeira cuja entrega ainda é futura
   (`prototypes/suprimentos/app.js:343-348`). «Entregue» é `pronto` menor ou igual à data de
   referência, e `pronto` inclui a passagem, não só o fim do trabalho
   (`prototypes/suprimentos/app.js:284`).
3. **Caso da bancada.** Se o acabamento já entregou e o ensaio só começa depois da data de
   referência, a etapa atual é ENSAIO, em espera
   (`prototypes/suprimentos/app.js:355-359`). A OS está à porta da bancada, não noutra sala.
4. **Caso do travado.** Se o kit não está conferido, a etapa atual é a **última que começou**,
   o estado é «bloqueado» e a causa é escrita
   (`prototypes/suprimentos/app.js:360-364`).

### 4.2 A regra da espera: duas fontes que não se podem misturar

O código separa o que é medido do que é declarado, e por isso separa também dois tempos que
não são o mesmo. [observado]

| | **O trabalho** | **A espera** |
|---|---|---|
| **O que é** | as horas de referência de cada etapa do roteiro | o tempo entre a entrega de uma etapa e o início da seguinte |
| **De onde vem** | `apps/pcp/src/mockRouting.ts:8-110` (R1) e a revisão R2, que reduz BOMPAS de 4 h para 3 h (`apps/pcp/src/mockRouting.ts:112-118`) | **não é medida** |
| **O que o repositório diz** | o roteiro declara a etapa, a área, os insumos e a passagem | os quatro pontos **E1–E4** estão marcados «espera: por medir»: KIT→BASE, MAN→BOMPAS, HID→ELET, ACAB→TESTES (`docs/knowledge-base/diagramas.html:459`, `docs/knowledge-base/diagramas.html:496`) |
| **O que o protótipo faz** | usa as horas tal como estão | declara **3 dias úteis** entre áreas e **1 dia útil** administrativo (`prototypes/suprimentos/app.js:268-269`) |

**A premissa dos 3 dias úteis.** [observado] É o valor que a constante `ESPERA_AREA` assume
(`prototypes/suprimentos/app.js:269`); a espera administrativa é 1 dia útil
(`ESPERA_ADMIN`, `prototypes/suprimentos/app.js:268`). A razão está escrita no próprio
código: sem espera declarada não há gargalo visível no cronograma. É **premissa de
demonstração, não medição** — e por isso está na secção 8 e na lacuna da secção 9.

**A espera que o protótipo mede é a da bancada.** As horas em fila são calculadas, não
declaradas: a espera total, a espera agora e a ocupação do recurso saem do cronograma
(`prototypes/suprimentos/app.js:396-459`). É a diferença entre a espera que o motor
declara e a espera que o motor conta.

**Divergência registada.** [observado] O comentário que justifica a premissa fala em «2
dias úteis», e a constante vale 3 (`prototypes/suprimentos/app.js:264-269`). O valor
efetivo, o que o cronograma usa, é **3**; o texto do comentário está desactualizado. Fica
assim porque o motor não é desta peça.

---

## 5. O modelo de dados

Oito entidades. Cinco invariantes vêm do ciclo administrativo
(`docs/knowledge-base/ciclo-os-logica.md:88-104`) e são adaptadas às catorze etapas; quatro
são o que a cadeia acrescenta. [observado]

### 5.1 As entidades

| Entidade | O que é | Onde vive |
|---|---|---|
| **OS** | a encomenda: cliente, modelo, equipamento, esforço, prioridade, entrada, prazo, valor | `docs/datasets/ordens.csv` (sintético) → `D.orders` |
| **etapa** | uma das catorze: bloco, área, pergunta, quem responde, horas de referência, passagem | `CADEIA` (`prototypes/suprimentos/app.js:107-156`) e `ROTEIRO` (`prototypes/suprimentos/app.js:23-95`) |
| **portão** | a passagem que entrega a etapa à seguinte: o instante de entrega (`pronto`) e a espera que o precede | `prototypes/suprimentos/app.js:282-285` |
| **material** | o insumo, com quantidade e unidade; o insumo crítico é o que trava a OS | `docs/datasets/materiais.csv`; consumos em `ROTEIRO` |
| **reserva** | a peça ligada a uma OS, com dono e data | `checklistDe` (`prototypes/suprimentos/app.js:480-511`): item de material com `quem` e `quando` |
| **customização** | a linha fora do catálogo, com medida, origem, preço e data | `CUSTOMIZACAO` (`prototypes/suprimentos/app.js:191-212`) e `PRECOS` (`prototypes/suprimentos/app.js:214-221`) |
| **recurso** | a bancada de ensaio: um recurso, uma fila, com estado | `filaEnsaio` (`prototypes/suprimentos/app.js:461-479`) e `ESTADO.recurso` (`prototypes/suprimentos/app.js:513`) |
| **evento** | o registo append-only: o que aconteceu, com autor e hora | histórico da folha da OS (`prototypes/suprimentos/app.js:860-880`) |

### 5.2 As nove invariantes

1. **Uma peça, uma OS.** Uma peça reservada a uma OS não pode ser reservada a outra; a
   reserva tem dono e data, e a transferência deixa histórico. *(herdada do ciclo administrativo)*
2. **A customização é proposta.** Quem reutiliza uma customização assina a proposta; nada é
   herdado em silêncio. *(herdada)*
3. **O registo é append-only.** Corrigir é acrescentar um evento; o que aconteceu continua
   escrito, com autor e hora. *(herdada)*
4. **A reserva tem prazo.** Quem reserva herda o prazo; a data prometida só muda com revisão
   registada. *(herdada)*
5. **O anexo tem dono.** A planta, a nota e a foto entram com autor e data; sem isso são
   pistas, não registos. *(herdada)*
6. **Nenhuma etapa avança sem a anterior entregue.** A ordem da cadeia é fixa e a entrega
   inclui a passagem; é o que torna «a primeira não entregue» a definição de etapa atual.
   *(da cadeia)*
7. **Uma etapa entregue é entregue com data e responsável.** O histórico escreve quem
   entregou e quando; o que não está escrito não aconteceu. *(da cadeia)*
8. **O recurso partilhado é uma fila, e o bloqueio tem causa.** Só uma OS está em ensaio de
   cada vez; a espera na bancada tem causa escrita e horas contadas. *(da cadeia)*
9. **A OS travada no material não ocupa o recurso.** As etapas a jusante ficam sem data, e o
   estado é «bloqueado» com causa — nunca «em curso» numa etapa que não pode começar.
   *(da cadeia)*

---

## 6. A decisão dentro da etapa

Cada uma das catorze etapas faz **uma** pergunta — a pergunta está no código, no campo
`pergunta` de cada etapa (`prototypes/suprimentos/app.js:107-156`). O painel da etapa
mostra-a em destaque, com o responsável e a passagem ao lado
(`prototypes/suprimentos/app.js:661-676`).

Três regras de decisão, as mesmas do ciclo administrativo e estendidas. [observado]

- **Uma pergunta por vez.** A etapa não tem um painel de controlo com vários botões: tem uma
  pergunta, quem responde e o registo que nasce. A customização é a excepção que confirma a
  regra: é uma acção explícita («Customização aplicada: motor de 30 kW — o orçamento e as
  etapas mudam») que escreve no histórico e recalcula material, horas e data
  (`prototypes/suprimentos/app.js:1128-1133`).
- **Sem causa escrita, sem bloqueio.** O motor só produz o estado «bloqueado» acompanhado de
  uma causa em texto (`prototypes/suprimentos/app.js:363`, `prototypes/suprimentos/app.js:376`).
  Não há caminho no código que escreva um bloqueio sem causa.
- **A data é uma decisão registada.** A data prometida (`due_date`) é **lida**, nunca
  escrita pelo protótipo; a data prevista sai do cronograma, separada da promessa. A folha da
  OS mostra as duas lado a lado — «entrega» e «prevista»
  (`prototypes/suprimentos/app.js:823-833`, `prototypes/suprimentos/app.js:700`). Prometer,
  rever e corrigir são eventos com autor e motivo.

---

## 7. As fronteiras

Quatro limites duros, herdados da regra de autonomia do ciclo administrativo
(`docs/knowledge-base/ciclo-os-logica.md:120-140`). [observado]

| Limite | O que proíbe | Como o protótipo o cumpre |
|---|---|---|
| **Não emite** | a app não emite nota fiscal; regista o que foi emitido | a etapa NF é um registo (`prototypes/suprimentos/app.js:148-151`); o rodapé declara «a app não emite nota fiscal» (`prototypes/suprimentos/app.js:804-812`) |
| **Não recalcula** | a app não recalcula tributo nem substitui o contabilista responsável | a etapa FIS é cadastro e série; nenhum cálculo fiscal vive no protótipo |
| **Não fala com o ERP** | nenhuma vista depende de o ERP responder | zero integração: o motor lê `window.SUPRIMENTOS_DATA` (`prototypes/suprimentos/app.js:18`) e nada mais |
| **Não bloqueia a operação** | o bloqueio é registado, não imposto | a OS bloqueada continua visível, com a causa escrita e a próxima etapa visível; nada impede quem está no chão de trabalhar |

**E a condição de instalação.** O protótipo é *offline-first* absoluto: um único directório,
sem rede, sem CDN, sem dependências, sem armazenamento local — abre-se por duplo clique
(`prototypes/suprimentos/product.md:31-33`). É a regra de autonomia aplicada à cadeia: o
chão de fábrica não tem rede garantida.

---

## 8. As premissas declaradas

O repositório separa o **método** (verificável, com a fonte citada) dos **números** (premissa
de demonstração, rotulados). [observado] Estas são as premissas que o protótipo de
suprimentos introduz:

| Premissa | Valor | Onde | Porquê |
|---|---|---|---|
| Espera entre áreas | 3 dias úteis | `ESPERA_AREA`, `prototypes/suprimentos/app.js:269` | o repositório diz «por medir» (E1–E4); sem espera declarada não há gargalo visível |
| Espera administrativa | 1 dia útil | `ESPERA_ADMIN`, `prototypes/suprimentos/app.js:268` | o mesmo |
| Reparo da bancada | 4 dias úteis | acção «reprovar», `prototypes/suprimentos/app.js:1146-1153` | faz a cascata aparecer com mais de uma OS presa |
| Horas das sete etapas sem roteiro | 1 a 2 h por etapa | `CADEIA`, `prototypes/suprimentos/app.js:107-156` | não há roteiro público para o bloco comercial, a expedição e a emissão |
| Preços de material | tabela sintética | `PRECOS`, `prototypes/suprimentos/app.js:214-221` | o conjunto sintético não traz preço unitário |
| Valor-hora | R$ 78,00/h | `prototypes/suprimentos/app.js:222`; `docs/datasets/dataset-catalog.md` | vem do catálogo de dados |
| Customização do motor | 30 kW contra 15 kW de catálogo | `CUSTOMIZACAO`, `prototypes/suprimentos/app.js:191-212` | cenário de demonstração do orçamento vivo |
| Data de referência | 05/01/2027 | `prototypes/suprimentos/gerar-data.mjs:103` | derivada do conjunto: o primeiro dia com capacidade e sem horas registadas |

Os números de fila (24 ordens, 36 materiais, 30 tempos padrão, 40 apontamentos, 169 linhas de
capacidade, 10 instalações) vêm dos CSV sintéticos e são rotulados DEMO em todo o lado
(`docs/datasets/dataset-catalog.md`).

---

## 9. O que fica por medir

- **A espera entre áreas.** Continua por medir: E1–E4 no mapa de processo por área
  (`docs/knowledge-base/diagramas.html:459`, `docs/knowledge-base/diagramas.html:496`). Os 3
  dias úteis do protótipo são a premissa que substitui essa medição, e nada mais.
- **O tempo de serviço da bancada.** Os 150 m³/h e os 30 bar são especificações publicadas
  (`docs/pitch/anatomia-3d.md:387-389`), não o tempo de ciclo medido. A fila do protótipo
  assume 3 h de ensaio por OS — herdadas do roteiro (`apps/pcp/src/mockRouting.ts:100`) — e
  não de um ensaio cronometrado.
- **O lead time real do insumo crítico.** A etapa OC regista o prazo; nenhum valor medido
  existe no repositório.
- **O custo real do material.** A tabela de preços é sintética; `materiais.csv` não traz
  preço unitário (`docs/datasets/dataset-catalog.md`).
- **Os minutos de gestor por OS.** Herdado do ciclo administrativo
  (`docs/knowledge-base/ciclo-os-logica.md:142-152`): é o número de que o caso de negócio
  precisa, e a sessão de medição ainda não foi feita.
- **A divergência do comentário da premissa.** O código escreve «2 dias úteis» no comentário
  e usa 3 na constante (`prototypes/suprimentos/app.js:264-269`). O valor efetivo é 3; o
  comentário está desactualizado e não é desta peça.
- **A ordem do set fiscal.** O protótipo agenda o cadastro fiscal antes da fabricação; nenhuma
  fonte do repositório documenta essa ordem.

---

## 10. Sigilo

Esta peça é uma leitura do **método** público e do protótipo. Não reproduz nem identifica o
cliente: nenhum nome de empresa, número de documento, cidade, nome de sistema empresarial ou
dado de operação. Os números são os dos CSV sintéticos, rotulados DEMO, e as especificações
citadas (a bancada de ensaio) são públicas. Nenhuma fotografia, folha de trabalho ou anexo do
cliente é reproduzido aqui.

## Sources

1. `prototypes/suprimentos/app.js` — o motor: a cadeia de catorze etapas (`CADEIA`,
   linhas 107-156), os três blocos (101-105), o roteiro portado (23-95), a revisão R2 (96),
   a customização e os preços (191-222), o cronograma e as premissas de espera (262-328), a
   regra da etapa atual (330-382), os KPI (396-459), a fila do recurso (461-479), o checklist
   e a reserva (480-511), o rodapé (804-812).
2. `prototypes/suprimentos/product.md` — a spec da peça: mapa de navegação, as oito
   regras de negócio (RS-01 a RS-08), as premissas declaradas e a secção 7, «o que este
   protótipo não decide».
3. `prototypes/suprimentos/gerar-data.mjs` — a derivação do conjunto e da data de
   referência (103-108).
4. `apps/pcp/src/mockRouting.ts` — o roteiro R1 (3-110), a revisão R2 (112-118) e o
   roteiro do painel (127-161): as horas de referência, os insumos e as passagens.
5. `docs/knowledge-base/ciclo-os-logica.md` — os sete portões, o recurso partilhado
   como fila, as cinco invariantes, a decisão dentro do portão e a regra de autonomia.
6. `docs/knowledge-base/diagramas.html` — a cadeia de valor de onze nós, o mapa de
   processo por área com os pontos de espera E1–E4 marcados «por medir» (459, 483-496).
7. `docs/datasets/dataset-catalog.md` — o dicionário dos seis CSV sintéticos e o
   valor-hora de R$ 78,00/h.
8. `docs/pitch/anatomia-3d.md` — as seis figuras, as quatro camadas e a bancada de
   ensaio (150 m³/h, 30 bar, tratamento automático de água).
9. `docs/knowledge-base/artifact-design-system.md` — os tokens e a regra de que a cor nunca
   é o único canal.