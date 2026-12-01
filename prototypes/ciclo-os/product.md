# PAUTA — Ciclo da OS (wireframe de produto)

> Especificação do **wireframe de produto** em `prototypes/ciclo-os/index.html`: um ficheiro
> HTML único, sem rede e sem dependências, que mostra o cockpit do **ciclo administrativo
> completo da ordem de serviço** — em PC e em telemóvel.
>
> É uma peça de **decisão**, não de entrega: existe para fixar o esqueleto do registo vivo
> antes de o wireframe virar protótipo com dados reais. Onde o texto e o código divergem, o
> código manda.

## TL;DR

- **O que é:** o wireframe do cockpit que substitui a administração em papel de uma oficina
  de montagem sob encomenda. Uma OS, sete **portões**, e em cada portão a pergunta que
  alguém tem de responder com data e causa.
- **O que não é:** um ERP, um MES, nem uma piece de software de SCM. O wireframe **não
  emissor fiscal** e **não fala com o ERP** — o produto tem de funcionar sem ambos.
- **PC e telemóvel são o mesmo registo com duas densidade**: no PC cabem a fila, os portões,
  o livro de material e o orçamento; no telemóvel cabe **a próxima acção** e nada mais.
- **Comportamento real, não mock:** marcar a saída da pintura **abre o portão seguinte com
  data**; a reserva de uma peça já reservada a outra OS é **recusada**; pedir ensaio mostra a
  **fila do recurso**.
- **Dados sintéticos**, rotulados DEMO. Nenhum identificador de cliente, nenhum valor real.
- **Tema único dark**, grafite / aço / marfim com um único acento laranja — a identidade do
  mood board. A cor está **reservada a estados que exigem acção**: o resto é neutro.
- **Offline-first**: zero `fetch`, zero CDN, zero `localStorage`. Abre-se com duplo clique.

---

## 1. O problema que o wireframe tem de responder

Numa oficina de montagem sob encomenda, cada OS é única e cada OS é ultra-customizada. O
resultado é uma cascata de rotinas administrativas em papel e em folhas de cálculo isoladas:

| Rotina | Como é hoje | O que a-wireframe tem de mostrar |
|---|---|---|
| **Cotação** | planilhas de orçamento impressas entre listas de peças | o orçamento como tabela viva: catálogo + customizações, com total |
| **Customização** | o gestor redimensiona peças conforme o cliente, do zero | a customização fica **registada** e é **proposta** noutra OS, nunca herdada |
| **Reserva** | não se sabe a quem está reservada a peça | a reserva liga a peça à OS e **herda a data do portão** como prazo |
| **Progresso** | data de entrada, saída esperada, código, serviço | os **sete portões**, cada um com estado, data, causa e responsável |
| **Expedição** | nota emitida à mão, entrada/saída registada depois | checklist de expedição com cada item **datado** |
| **Fiscal** | rotina mensal que quebra quando a política muda | a rotina é **versionada**: owner, data e diff |

A pergunta mais cara da operação não está em nenhuma destas linhas: é
**"esta peça já saiu da pintura? fica reservada? então tem prazo para a próxima etapa?"**
É um portão físico com data e promessa em cima — e o Excel de hoje não a responde.

## 2. O esqueleto: sete portões

Cada portão tem **três estados** e, quando está bloqueado, **uma causa escrita**.

| # | Portão | Pergunta | Quem responde |
|---|---|---|---|
| 1 | **Cotação** | o orçamento está fechado, com as customizações do cliente dentro? | gestor |
| 2 | **Matéria** | o kit está conferido e reservado? | almoxarifado |
| 3 | **Estrutura** | longarinas e caixaria estão feitas? | fabricação / calderaria |
| 4 | **Pintura** | saiu da pintura? está reservada? tem prazo? | acabamento |
| 5 | **Elétrica** | a estrutura eléctrica está montada e conferida? | eléctrica |
| 6 | **Ensaios** | o recurso de ensaio está livre? | testes |
| 7 | **Expedição** | nota emitida? entrada/saída registada? | gestão / fiscal |

Estados: **feito** (verde), **em curso** (laranja — o acento), **bloqueado** (vermelho, com
causa), **por abrir** (neutro, com contorno). A cor nunca é o único canal: cada estado tem
cor **e** texto **e** marca.

### 2.1 O que o esqueleto obriga a decidir

- A ordem das etapas **não é uma lista, é uma rede**: a estrutura de nível é entregue
  **depois** da pintura, o que obriga a perguntar "saiu da pintura?" **antes** de a etapa
  seguinte arrancar.
- O **recurso partilhado** é uma entidade de primeira classe: a bancada de ensaio tem fila,
  e um bloqueio por fuga é visível nas OS que esperam por ele.
- O **orçamento** é a **primeira** tela, não um relatório no fim — é onde o tempo do gestor
  se perde.

## 3. As três vistas

### 3.1 PC — a cockpit

Três colunas sobre a grelha técnica:

1. **Fila** (esquerda) — as OS com modelo, revisão e um selo de estado; filtro por
   *em risco*, *aguardam*, *a expedir*.
2. **Centro** — a OS em foco: factos (modelo · revisão · porte · entrada · saída prevista ·
   valor), a **espinha dos sete portões**, e três separadores:
   - **Livro de material** — peça, classe, origem, quantidade, **a quem está reservada**,
     **o portão que a consome** e o **prazo herdado**.
   - **Orçamento** — linha a linha, com a marca de origem (catálogo / customizada), o total,
     e a acção *reaproveitar noutra OS* nas linhas customizadas.
   - **Histórico** — o registo append-only: o que aconteceu, quando, e por quem.
3. **Direita** — **decisões pendentes** (com a causa e o responsável), **recursos partilhados**
   (a fila da bancada de ensaio e o aviso de fuga) e a **rotina fiscal do mês** versionada.

### 3.2 Telemóvel — a próxima acção

Três cartões, alvos de toque grandes, e **uma acção por ecrã**:

- o **portão em aberto**, com o estado, o responsável, o motivo do bloqueio e o prazo que a
  próxima etapa herda;
- as **decisões que dependem de ti**, com a causa;
- o **material reservado** desta OS, com o portão que o consome.

A barra inferior marca a fila de sincronização — o registo é **offline e a fila é
visível**, nunca escondida.

### 3.3 O registo é o mesmo

As duas vistas são o **mesmo estado**, renderizado com densidades diferentes. Não há dois
modelos de dados nem dois registos: o que muda é o que cabe no ecrã.

## 4. As acções que carregam a demonstração

| Acção | O que muda no ecrã | Porquê importa |
|---|---|---|
| **Marcar saída da pintura** | o portão fica feito, o **portão seguinte abre com data**, e a acção fica no histórico | a pergunta mais cara da operação passa a ter resposta com data e causa |
| **Transferir reserva** | a peça muda de OS e a devolução fica no histórico | a reserva é **explícita** e não se duplica |
| **Aprovar customização** | a linha fica registada e passa a ser **sugestão** noutra OS | a customização é reaproveitável, mas **nunca herdada em silêncio** |
| **Pedir ensaio** | a fila do recurso aparece e o bloqueio por fuga fica explícito | o recurso partilhado é uma fila dentro da fila |

Nenhuma destas acções pede nada ao ERP. É a prova da regra de desenho: **o ciclo fecha-se
sem integração**.

## 5. As regras que o wireframe espelha

As regras do módulo de PCP (`docs/solucao/requisitos-pcp.md`) continuam válidas — em
particular **RN-04**: a data só muda com registo explícito da revisão. As regras próprias do
ciclo da OS vivem no registo privado da visita, fora deste repositório.

## 6. O que este wireframe **não** decide

1. **A integração com o ERP.** O wireframe assume que ela **não existe** no caminho
   crítico. Se um dia existir, é uma leitura, nunca um bloqueio.
2. **A emissão de nota fiscal.** O wireframe regista o que foi emitido e por quem; **não
   emite**.
3. **O modelo de dados de produção.** Ordem, etapa, material e portão aparecem como
   registos; a normalização completa fica para o protótipo.
4. **O planeamento de capacidade.** O PCP já o tem; aqui o prazo é **herdado** de um
   portão, não calculado.
5. **A escala.** O wireframe mostra três OS. A lista real é de uma dezena.

## 7. Como se abre

Duplo clique em `prototypes/ciclo-os/index.html`. Sem rede, sem dependências, sem build.

## 8. Portões de qualidade

O CI corre `.github/workflows/validate-ciclo.yml`, que falha se:

- o ficheiro referenciar **qualquer recurso externo** (a autossuficiência é o primeiro
  requisito: o chão de fábrica não tem rede garantida);
- o **JavaScript não fizer parse**;
- o ficheiro **levar identificadores do cliente** (razão social, CNPJ, cidade, nome do ERP);
- o texto **tiver caracteres corrompidos** (CJK ou cirílico);
- o rodapé **não declarar** que os dados são sintéticos.
