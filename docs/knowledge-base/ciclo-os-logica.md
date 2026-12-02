# Diagramas lógicos do ciclo administrativo da ordem de serviço

> Destilado escrito das seis vistas de `ciclo-os-logica.html`: o que o produto assume
> sobre o ciclo da OS, o que a operação descreve e o que ainda falta medir. O HTML é o
> desenho; este ficheiro é a leitura em texto, para citar e para discutir.
>
> Data: 01/12/2026 · Base: visita técnica de 01/12/2026 e o wireframe do ciclo da OS
> (`prototypes/ciclo-os/product.md`) · Artefacto: `docs/knowledge-base/ciclo-os-logica.html`.

## TL;DR — decisão em minutos

1. **A espinha já existe.** Os sete portões do produto são uma leitura por etapa da coluna de
   estado da folha onde a operação regista cada OS. O produto não substitui um processo: dá-lhe
   data, responsável e causa, e mantém os nomes que a operação já usa.
2. **A administração não tem registo: tem quatro rastos** (papel, folha de cálculo, e-mail/PDF,
   pastas de ficheiros) ligados por uma pessoa só. Nenhum dos quatro tem dono, data de revisão nem
   histórico, e é por isso que a pergunta mais cara não tem resposta.
3. **O atrito administrativo tem cinco causas**, e nenhuma se resolve com mais software:
   resolvem-se com registo. Cada ramo tem um ponto de otimização e um registo que o fecha.
4. **O modelo tem nove entidades e cinco invariantes.** A relação que o papel não aguenta é a
   OS com o contrato (vários para vários): por isso a pasta não pode ser a fonte, tem de ser
   consequência do registo.
5. **Cada portão faz uma pergunta.** Se a resposta é sim, escreve o registo; se é não, escreve a
   causa. Nunca há um estado sem causa e nunca há um bloqueio sem responsável.
6. **O produto é autónomo:** entra por ficheiro, se entrar. Nenhuma tela pode depender de
   integração, de exportação nova ou de customização do ERP — e é essa regra que torna o ganho
   auditável, porque nada se promete sem registo.

## 1. A espinha dos sete portões

Cada portão é uma pergunta com três estados (bloqueado · em curso · feito), uma guarda escrita e
anovo responsável nomeado. O registo é *append-only*: corrigir é acrescentar um evento, nunca
reescrever o anterior.

| # | Portão | Pergunta | Quem responde | O registo que nasce |
|---|---|---|---|---|
| 1 | Cotação | o orçamento está fechado, com as customizações do cliente já dentro? | o gestor | o orçamento vivo: linhas, origem e total calculado |
| 2 | Matéria | o kit está conferido e reservado a esta OS? | o almoxarifado | a reserva de cada peça, com o prazo herdado |
| 3 | Estrutura | as longarinas e a caixaria estão feitas? | a fabricação | a peça rastreada, com a sua planta anexada |
| 4 | Pintura | saiu da pintura? fica reservada? tem prazo? | o acabamento | o estado da peça e o prazo que herda |
| 5 | Elétrica | a estrutura elétrica está montada e conferida? | a elétrica | o checklist e a lista de material da planta |
| 6 | Ensaios | o recurso escasso está livre? há fuga? | os ensaios | a fila do recurso e o resultado do ensaio |
| 7 | Expedição | nota emitida? entrada e saída registadas? | o gestor | a nota emitida, a entrada/saída e a conferência |

**Três regras que atravessam todos os portões:** o bloqueio tem causa escrita (o que falta, quem
trata e desde quando); a data prometida só muda com revisão registada (nunca a edição silenciosa
de uma célula); e o registo é *append-only* (a auditoria precisa do histórico).

**A dependência que o desenho tem de mostrar:** a estrutura de nível entrega-se depois da
pintura, o que obriga o portão 4 a responder antes do portão 7 arrancar. É uma dependência entre
etapas, não um fluxo de dados — e por isso se desenha a tracejado.

## 2. Onde a informação morre

Quatro rastos paralelos, uma pessoa só a ligá-los:

| Rastro | Onde vive | O que guarda | O que se perde na passagem | O que o registo devolve |
|---|---|---|---|---|
| Papel | folha impressa e caneta | o orçamento, o total, as cotas | o total e as quantidades existem só na folha | linhas de orçamento com origem, autor, data e total calculado |
| Folha de cálculo | o estado da OS, a nota fiscal, o responsável | a nota é uma coluna, o estado é uma célula | a expedição fecha sem documento ligado | checklist de expedição com cada item datado |
| E-mail e PDF | o preço, as instruções, a planta, a lista de material | a especificação executiva vive num e-mail | o preço fica por confirmar, sem dono nem prazo | linha por confirmar, com responsável e data-limite |
| Pastas de ficheiros | a OS como pasta, os exemplares em fotos | o ficheiro repartido entre várias nuvens | a pergunta sobre onde está não tem resposta única | índice: anexos e exemplares do mesmo código |

**A pergunta que hoje não tem resposta:** onde está a planta desta OS? A resposta que o produto
propõe não é uma busca melhorada: é a de um índice com dono — a pasta deixa de ser a fonte e passa
a ser consequência do registo.

## 3. Árvore de causas do atrito administrativo

O efeito de topo é o tempo de gestor — não tempo de máquina. A causa-raiz é o registo da OS que
só existe depois de impresso. Daí cinco ramos:

| Ramo | Como se manifesta | Ponto de otimização | O que passa a existir |
|---|---|---|---|
| A · O orçamento é papel e caneta | o total só existe escrito à mão | O1 · o orçamento entra como tabela viva | linhas com origem, autor, data e total calculado |
| B · A customização não se acumula | a mesma peça é redesenhada de novo para o cliente seguinte | O2 · a customização fica registada e reutilizável | a linha custom nasce com a medida, a origem e a data |
| C · A reserva não é um registo | ninguém sabe a quem está reservada a peça | O3 · a reserva liga a peça à OS e herda o prazo | reserva exclusiva, datada e transferível com histórico |
| D · A nota fiscal é uma célula | a expedição fecha sem documento ligado | O4 · a checklist de expedição fecha com tudo datado | cada item datado, com a nota ligada |
| E · A rotina fiscal não tem versão | uma mudança de política parte a rotina mensal | O5 · a rotina é um registo versionado, com diff | owner, data e a diferença quando a política muda |

Nenhum dos cinco ramos se resolve com mais software. O produto não substitui o ERP nem o
contabilista: devolve as quatro rotinas que mais tempo comem a quem administra.

## 4. O modelo de dados do registo único

Três camadas: o que se comercializa (cliente, contrato, linha de orçamento, customização), o
ciclo (OS, portão, peça) e a evidência (anexo, recurso escasso). Cada entidade tem chave; o
cockpit abre pela OS.

**Cinco invariantes — o que o produto não pode quebrar:**

1. **Uma peça, uma OS.** Uma peça reservada a uma OS não pode ser reservada a outra; a reserva
   tem dono e data, e a transferência deixa histórico.
2. **A customização é proposta.** Quem reutiliza uma customização assina a proposta: nada é
   herdado em silêncio.
3. **O registo é append-only.** Corrigir é acrescentar um evento; o que aconteceu continua
   escrito, com autor e hora.
4. **A reserva tem prazo.** Quem reserva herda o prazo; a data prometida só muda com revisão
   registada.
5. **O anexo tem dono.** A planta, a nota e a foto entram com autor e data; sem isso são pistas,
   não registos.

## 5. A decisão dentro do portão

Dois portõesSvS desenham a gramática, e a gramática é a mesma nos sete:

- **Pintura.** A peça saiu da pintura? Se sim: registar o estado e a reserva, e só então conferir
  se a reserva tem dono e prazo. Se não: a resposta é uma causa (material em falta, fila do
  acabamento ou defeito de execução) e a etapa fica bloqueada com ela escrita.
- **Ensaios.** O recurso escasso está livre? Se sim: reservar e datar a fila. Se não: a OS entra em
  fila, e a decisão seguinte é se outra OS tem prioridade maior. Em conflito, a ordem é pela data
  prometida e, em empate, pela data de entrada — nunca por quem perguntou primeiro.

**Três regras de decisão:** uma pergunta por vez; sem causa escrita, sem bloqueio; e a data é uma
decisão registada (prometer, revisar e corrigir são eventos com autor e motivo).

## 6. A regra de autonomia

O que o produto faz: lê ficheiros, escreve ficheiros, trabalha offline, não pede licença nova e
abre por uma OS. Quatro limites duros:

1. Nenhuma tela depende de integração com o ERP.
2. Nenhuma tela exige customização do ERP.
3. O produto não emite nota, não recalcula tributo e não substitui o contabilista responsável.
4. Se um dia existir integração, ela é lida como mais uma fonte — nunca entra no caminho crítico.

**As âncoras económicas, com a premissa declarada:** a customização do ERP custa **R$ 41 a
R$ 98 por hora** (custo unitário de referência oficial, com a jornada de 160 h como premissa
nossa); um assistente administrativo custa cerca de **R$ 2.268 por mês** com encargos (salário
R$ 1.771,69 × 1,28). O segundo é um **alvo, não um ganho**: sem a medição dos minutos de gestor
por OS, o business case fica sem o número que o sustenta, e a honestidade do pitch obriga a
dizê-lo em voz alta.

## 7. O que não está medido

- **Os minutos de gestor por OS.** O instrumento de cronometragem está pronto (protocolo, folha
  de registo e motor de consolidação, em material reservado); a sessão de medição ainda não foi
  feita. É o número que o slide do negócio precisa.
- **O custo da espera.** O roteiro de produção marca quatro pontos de espera entre áreas como
  `por medir`; o ciclo administrativo tem a mesma lacuna, agora por medir - ver
  `docs/knowledge-base/diagramas.html`.
- **O ganho líquido depois da carga inicial.** O ganho reportar-se-á bruto *e* líquido: o que o
  cockpit não cobre conta no tempo do gestor.

## 8. Sigilo

Esta peça é uma **leitura** do que a operação descreve. As fontes primárias — folhas de trabalho,
e-mail de instruções, listas de materiais, fotografias — são material do cliente e não são
reproduzidas aqui nem versionadas. A cópia com a evidência fotográfica vive em material
reservado, fora do repositório, e é a única que mostra as imagens.

## Sources

1. Visita técnica à TW Automação, 01/12/2026, 15:28–16:26 — relato do dono e observação directa
   das folhas de trabalho e do ecrã da administração (material do cliente, fora do repositório).
2. `prototypes/ciclo-os/product.md` — spec do wireframe do ciclo da OS: os sete portões, as três
   vistas e as quatro acções carregadas.
3. `docs/knowledge-base/diagramas.html` — cadeia de valor, mapa de processo por área, árvore de
   causas e curva de capacidade (a peça anterior, da mesma visita).
4. `docs/pesquisa/ancoras-fiscais-custo.md` — custo-hora de customização do ERP (Portaria
   SGD/MGI nº 750/2023) e custo mensal do assistente administrativo (CBO 4110-10, encargos de
   28%); acessadas em 01/12/2026.
5. `docs/knowledge-base/product-ux.md` — tokens e registo visual do produto: a cor reservada ao
   estado que exige acção, e a regra de que a cor nunca é o único canal.
