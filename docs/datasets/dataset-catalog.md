# Catálogo de dados sintéticos — planejamento de produção (PCP)

> **DADOS SINTÉTICOS — DEMO — não usar em produção.**
> Todos os clientes, montadores, fornecedores, modelos e números deste conjunto são inventados
> para prototipagem. Não contêm dado operacional da TW Automação e nenhum valor aqui mede,
> estima ou promete desempenho da operação real.

## TL;DR

Seis CSV descrevem uma operação fictícia de montagem de skids (bombeamento e incêndio) e
quadros de comando: **24 ordens** abertas e fechadas, **40 apontamentos** de execução,
**169 linhas de capacidade** diária, **30 tempos padrão** de etapa, **36 materiais** e
**10 instalações**. O conjunto é desenhado para alimentar o motor `forecastOrders`
(`apps/pcp/src/production.ts`), que converte uma fila de ordens em datas prometidas a
partir de uma lista de capacidade por dia.

Três decisões que evitam mal-entendido:

- **Linha do tempo:** a data de referência do cenário (`hoje` da simulação) é **2027-01-04**.
  As ordens entram entre **2026-12-01 e 2027-01-11** (janela de 6 semanas) e a capacidade
  vai até **2027-01-29**.
- **Uma ordem = um skid.** `ordens.csv` não tem campo de quantidade; o consumo de material
  assume 1 skid por ordem.
- **Falta de material não bloqueia a ordem inteira.** O `kit_confirmed` é por ordem: há ordens
  confirmadas *com ressalva* (item crítico reservado, ainda sem reposição) e ordens sem
  confirmação, que ficam fora da fila.

## Convenções

| Convenção | Regra |
| --- | --- |
| Cabeçalho | Todo CSV começa com `# DADOS SINTÉTICOS — DEMO — não usar em produção` e, na linha 2, o cabeçalho de colunas. O parser deve descartar a linha que começa com `#`. |
| Datas | ISO 8601 `AAAA-MM-DD`, sem fuso. Mesma convenção do motor (`capacity[].date`). |
| Booleanos | `true` / `false` (minúsculo), como em `mockProduction.ts`. |
| Números | Ponto decimal como separador; `hours` com 1 casa, `valor_estimado_brl` com 2. |
| Nomes próprios | Prefixo `DEMO-` (clientes, montadores, cidades, equipes) ou `SINT-` (fornecedores, SKUs). Nada que identifique cliente real. |
| Identificadores | Ordem `OS-DEMO-NN`; material `SKU-CATEGORIA-NN`; modelo `DEMO-SKID-XXX`. |

---

## 1. `ordens.csv` — a fila de trabalho

**Propósito.** É a entrada do motor: cada linha é uma ordem de montagem com o esforço
estimado, a situação do kit e o prazo prometido. É a tabela que o protótipo lista, filtra
e converte em `ProductionOrder`.

**Esquema**

| Campo | Tipo | Descrição | Valores permitidos |
| --- | --- | --- | --- |
| `order_id` | string | Identificador da ordem (chave primária). | `OS-DEMO-01` … `OS-DEMO-24` |
| `cliente` | string | Cliente fictício. Mesma chave que `instalacoes.cliente`. | `DEMO-*` |
| `modelo` | string | Modelo do skid; chave para `tempos_padrao.csv` e para a lista de materiais do modelo. | `DEMO-SKID-BASE`, `-INC`, `-DOS`, `-REC`, `-BST`, `-TRF` |
| `equipment` | string | Descrição do equipamento entregue. É o campo `equipment` de `ProductionOrder`. | herança do modelo |
| `hours` | number | Esforço total estimado da ordem, em horas-homem. Ver regra 1. | 10,6 – 37,1 |
| `priority` | string | Prioridade declarada. **Não é usada pelo motor** (a fila é FIFO por `date_entered`); serve para o protótipo ordenar a leitura. | `baixa`, `normal`, `alta`, `urgente` |
| `kit_confirmed` | boolean | `true` quando a conferência do kit liberou a ordem para a fila. É o `kitConfirmed` de `ProductionOrder`. | `true`, `false` |
| `date_entered` | date | Entrada da encomenda. Define a ordem FIFO. | 2026-12-01 – 2027-01-11 |
| `due_date` | date | Prazo prometido ao cliente. Nunca anterior a `date_entered` nem ao lead time do material em falta. | 2027-01-12 – 2027-02-25 |
| `status` | string | Situação da ordem. | `planejada`, `em_andamento`, `aguardando_material`, `concluida` (o domínio completo admite `aberta` e `cancelada`, não usados aqui) |
| `etapa_atual` | string | Etapa do roteiro em que a ordem está. | `nao_iniciada`, `preparacao`, `montagem_mecanica`, `montagem_hidraulica`, `montagem_eletrica`, `acabamento_testes`, `liberada` |
| `valor_estimado_brl` | number | Custo de mão de obra estimado = `hours` × R$ 78,00/h sintético. | 826,80 – 2 893,80 |

**Volume.** 24 ordens: 6 `concluida`, 2 `em_andamento`, 10 `planejada`, 6 `aguardando_material`.
Cobertura por modelo: BASE 5, INC 4, DOS 4, REC 4, TRF 4, BST 3.

**Regras de geração aplicáveis**

- Regra 1 (`hours` = soma dos tempos padrão do modelo ± 15 %) — sem ela, o esforço da fila não
  teria lastro no roteiro e a data prometida seria um número solto.
- Regra 4 (prazo ≥ maior lead time em falta) — o `due_date` é a data que a TW comunicou; ela
  não pode ser anterior à chegada de um item crítico que ainda não foi comprado.
- Regra 5 (ordem cronológica) — `date_entered` ≤ `due_date` e entrada dentro da janela de 6 semanas.

**Consumo no protótipo**

```ts
import ordensCsv from '../../../docs/datasets/ordens.csv?raw'

export type Ordem = {
  order_id: string; cliente: string; modelo: string; equipment: string
  hours: number; priority: string; kit_confirmed: boolean
  date_entered: string; due_date: string; status: string
  etapa_atual: string; valor_estimado_brl: number
}
```

Para a tela de fila: filtrar `status in ('planejada','em_andamento')`, ordenar por
`date_entered` (FIFO, como em RN-02) e mostrar `due_date` ao lado da data prevista pelo motor.

---

## 2. `capacidade.csv` — a agenda de horas da oficina

**Propósito.** É a lista de capacidade por dia que o motor consome: o `availableHours` de cada
`CapacityDay` é a **soma das `horas_disponiveis` de todas as linhas do dia**, para todos os
montadores e turnos. É a base do cálculo de "Sem capacidade na janela" (RN-03).

**Esquema**

| Campo | Tipo | Descrição | Valores permitidos |
| --- | --- | --- | --- |
| `date` | date | Dia útil. Chave do agrupamento para o motor. | 2026-12-01 – 2027-01-29 (dias úteis, sem 25/12 e 01/01) |
| `montador` | string | Montador do turno. | `DEMO-MONTADOR-01` … `DEMO-MONTADOR-05` |
| `horas_disponiveis` | number | Horas do turno disponíveis para a produção interna de skids. Turno cheio = 4,0 h. | 4,0 |
| `horas_usadas` | number | Horas apontadas na produção interna. Igual à soma dos apontamentos do dia e do montador. | 0,0 – 4,0 |
| `turno` | string | Turno. | `manha`, `tarde` |

**Volume.** 169 linhas em 42 dias úteis: 22 dias passados (191 h usadas de 360 h disponíveis —
**53 % de ocupação**) e 20 dias futuros (316 h disponíveis, 0 h usadas — é a capacidade planejada
que o motor vai consumir).

**Regras de geração aplicáveis**

- Regra 3 (uso ≤ disponibilidade) — o motor trata `availableHours` como capacidade bruta; se
  uma linha apontasse mais do que o turno comportava, a carga do dia seria irreal e o "gap"
  da demo perderia sentido.
- Ligação explícita com `apontamentos.csv`: para cada par (data, montador), a soma de
  `horas_usadas` é igual à soma dos `minutos_realizados` apontados nesse dia (tolerância de
  arredondamento de 0,1 h).

**Consumo no protótipo**

```ts
const dias = Object.entries(
  capacidade
    .filter(c => c.date >= REF_DATE)          // 2027-01-04
    .reduce<Record<string, number>>((acc, c) => {
      acc[c.date] = (acc[c.date] ?? 0) + Number(c.horas_disponiveis)
      return acc
    }, {}),
).map(([date, availableHours]) => ({ date, availableHours }))

forecastOrders(orders, dias)
```

Para a tela de capacidade: somar `horas_disponiveis` e `horas_usadas` por dia e mostrar a
diferença como folga/realocação (a mão de obra puxada para serviço externo é a dor relatada
pela TW).

---

## 3. `apontamentos.csv` — o que foi realmente executado

**Propósito.** Registro de execução por ordem, etapa, montador e dia. É a fonte da
produtividade por etapa e equipe (RF-09), do retrabalho e da espera (RN-06), e da parcela de
esforço já consumida de cada ordem.

**Esquema**

| Campo | Tipo | Descrição | Valores permitidos |
| --- | --- | --- | --- |
| `order_id` | string | Ordem apontada. Chave estrangeira para `ordens.csv`. | `OS-DEMO-01` … `OS-DEMO-24` |
| `etapa` | string | Etapa do roteiro. | as 5 etapas de `tempos_padrao.csv` |
| `montador` | string | Quem executou. | `DEMO-MONTADOR-01` … `DEMO-MONTADOR-05` |
| `data` | date | Dia do apontamento. Nunca anterior à entrada da ordem. | 2026-12-07 – 2027-01-04 |
| `minutos_realizados` | number | Minutos efetivamente trabalhados. Para etapa concluída, dentro de `[min, max]` de `tempos_padrao.csv`; para etapa em andamento, abaixo de `min` (a etapa não terminou). | 95 – 480 |
| `minutos_padrao` | number | Cópia do `minutos_padrao` do par (modelo, etapa) da ordem. Permite ler o desvio sem join. | idem `tempos_padrao.csv` |
| `status` | string | Situação do apontamento. | `concluido`, `em_andamento`, `pausado`, `retrabalho` |
| `notas` | string | Observação curta, em PT-BR, sem dado de cliente real. | texto livre |

**Volume.** 40 apontamentos: 8 ordens trabalhadas × 5 etapas (6 `concluida` + 2 `em_andamento`),
12 020 minutos no total. As 16 ordens restantes não têm apontamento porque ainda não
começaram (`etapa_atual = nao_iniciada`).

**Regras de geração aplicáveis**

- Regra 2 (apontamento coerente com o padrão; soma da ordem ≈ `hours`) — é a regra que liga a
  capacidade publicada à carga real: sem ela, `capacidade.csv` e `apontamentos.csv` seriam
  dois cenários distintos.
- Regra 5 (apontamento nunca antes da entrada da ordem).

**Consumo no protótipo**

Para a ficha da ordem: `apontamentos.filter(a => a.order_id === ordem.order_id)`, com
`minutos_realizados - minutos_padrao` como desvio da etapa. Para calcular o **restante** de
uma ordem em andamento:

```ts
const restante = (ordem: Ordem, apontamentos: Apontamento[], tempos: TemposPadrao[]) => {
  if (ordem.status !== 'em_andamento') return ordem.hours
  const etapa = tempos.find(t => t.modelo === ordem.modelo && t.etapa === ordem.etapa_atual)!
  const feito = apontamentos
    .filter(a => a.order_id === ordem.order_id && a.etapa === ordem.etapa_atual)
    .reduce((s, a) => s + Number(a.minutos_realizados), 0)
  return Math.max(0, (Number(etapa.minutos_padrao) - feito) / 60)
}
```

---

## 4. `tempos_padrao.csv` — o roteiro normalizado

**Propósito.** Tempos de referência por modelo e etapa. É o insumo que dá sentido ao `hours`
da ordem e permite comparar o realizado com o esperado.

**Esquema**

| Campo | Tipo | Descrição | Valores permitidos |
| --- | --- | --- | --- |
| `modelo` | string | Modelo do skid. | `DEMO-SKID-*` |
| `etapa` | string | Etapa do roteiro. | `preparacao`, `montagem_mecanica`, `montagem_hidraulica`, `montagem_eletrica`, `acabamento_testes` |
| `minutos_padrao` | number | Tempo de referência da etapa no modelo. | 90 – 480 |
| `n_amostras` | number | Quantidade de medições que originaram o tempo. Amostra pequena: é uma referência de oficina, não uma estatística. | 6 – 14 |
| `desvio_padrao` | number | Dispersão observada, em minutos. | 10 – 60 |
| `min` | number | Menor tempo observado na amostra. | ≤ `minutos_padrao` |
| `max` | number | Maior tempo observado na amostra, limitado a 480 min (1 turno de 8 h). | ≥ `minutos_padrao` |

**Volume.** 30 linhas = 6 modelos × 5 etapas.

| modelo | preparacao | montagem_mecanica | montagem_hidraulica | montagem_eletrica | acabamento_testes | total |
| --- | --- | --- | --- | --- | --- | --- |
| DEMO-SKID-BASE | 210 | 480 | 360 | 330 | 210 | 1 590 min (26,5 h) |
| DEMO-SKID-BST | 120 | 180 | 150 | 120 | 90 | 660 min (11,0 h) |
| DEMO-SKID-DOS | 150 | 210 | 180 | 150 | 120 | 810 min (13,5 h) |
| DEMO-SKID-INC | 240 | 480 | 450 | 390 | 330 | 1 890 min (31,5 h) |
| DEMO-SKID-REC | 270 | 480 | 450 | 480 | 480 | 2 160 min (36,0 h) |
| DEMO-SKID-TRF | 180 | 360 | 300 | 270 | 240 | 1 350 min (22,5 h) |

**Regras de geração aplicáveis**

- Regras 1 e 2 se apoiam nesta tabela: ela é a única fonte de `minutos_padrao` no
  dataset, e `min`/`max` delimitam o que se considera um apontamento coerente.

**Consumo no protótipo**

Para o card "etapa padrão × realizado" e para a previsão de horas restantes de uma ordem nova,
indexar por `modelo + etapa`.

---

## 5. `materiais.csv` — insumos, estoque e lead time

**Propósito.** Lista de insumos do skid com fornecedor, lead time, estoque e criticidade.
É o que explica por que uma ordem fica fora da fila (kit não confirmado) e por que o prazo
prometido não pode ser curto.

**Esquema**

| Campo | Tipo | Descrição | Valores permitidos |
| --- | --- | --- | --- |
| `sku` | string | Código do item. | `ESTR-*`, `EQP-*`, `HID-*`, `ELE-*`, `INS-*`, `ACB-*`, `EMB-*`, `ESP-*` |
| `descricao` | string | Descrição do item, em PT-BR. | texto |
| `fornecedor` | string | Fornecedor fictício. | `SINT-*` (11 fornecedores) |
| `lead_time_dias` | number | Dias entre o pedido e a entrega. | 4 – 45 |
| `estoque_atual` | number | Foto do almoxarifado na data de referência do cenário (2027-01-04). | 0 – 25 |
| `consumo_por_skid` | number | Quantidade consumida por skid montado. | 1 – 8 |
| `criticidade` | string | Criticidade do item. `alta` e `critica` bloqueiam o kit. | `baixa`, `media`, `alta`, `critica` |
| `modelo` | string | Modelo a que o insumo pertence. `TODOS` = comum a todos os modelos. | `TODOS`, `DEMO-SKID-BASE`, `DEMO-SKID-INC`, `DEMO-SKID-DOS`, `DEMO-SKID-REC`, `DEMO-SKID-BST`, `DEMO-SKID-TRF` |

**Volume.** 36 itens: **30 comuns a todos os modelos** + **6 específicos**, um por modelo.

| modelo | item específico | lead time | estoque | criticidade |
| --- | --- | --- | --- | --- |
| DEMO-SKID-BASE | `HID-CON-01` Conexão de saída flangeada | 45 d | 0 | critica |
| DEMO-SKID-INC | `ESP-INC-01` Conjunto de bomba de incêndio | 40 d | 0 | critica |
| DEMO-SKID-DOS | `ESP-DOS-01` Conjunto de dosagem | 38 d | 1 | alta |
| DEMO-SKID-REC | `ESP-REC-01` Compressor de refrigeração | 42 d | 0 | critica |
| DEMO-SKID-BST | `ESP-BST-01` Conjunto de booster | 33 d | 2 | alta |
| DEMO-SKID-TRF | `ESP-TRF-01` Conjunto de transferência | 36 d | 1 | alta |

A lista de materiais (BOM) de um modelo = os 30 itens comuns + o item específico do modelo.
Faltas críticas em aberto: `HID-CON-01` (45 d), `ESP-INC-01` (40 d), `ESP-REC-01` (42 d).
Faltas **não** críticas, que aparecem no painel sem travar o kit: `HID-GSK-01` (junta de flange),
`HID-TUB-03` (tubo de PVC), `EMB-EMP-01` (embalagem).

**Regras de geração aplicáveis**

- Regra 4 (prazo ≥ maior lead time em falta) — cada ordem bloqueada carrega o maior lead time
  do seu BOM em falta; com 1 skid por ordem, "em falta" = `estoque_atual < consumo_por_skid`.
- Regra 6 (nomes fictícios) — fornecedores com prefixo `SINT-`.

**Consumo no protótipo**

Para o painel de insumos da ordem:

```ts
// A coluna `modelo` torna o BOM explícito: `TODOS` é comum a todos os modelos.
const bom = (modelo: string, materiais: Material[]) =>
  materiais.filter(m => m.modelo === 'TODOS' || m.modelo === modelo)

const faltantes = (modelo: string, materiais: Material[]) =>
  bom(modelo, materiais).filter(
    m => ['alta', 'critica'].includes(m.criticidade) && m.estoque_atual < m.consumo_por_skid,
  )
```

Mostrar o item em falta, o lead time e a data-limite (entrada + lead time) ao lado do
`due_date` — é a tela que responde "o que falta e até quando dá para prometer".

---

## 6. `instalacoes.csv` — o destino da encomenda

**Propósito.** Onde o skid é instalado. Dá contexto de destino (uf, cidade, tipo de instalação),
o tamanho do conjunto instalado e a janela de instalação, para a promessa não terminar na
doca.

**Esquema**

| Campo | Tipo | Descrição | Valores permitidos |
| --- | --- | --- | --- |
| `cliente` | string | Cliente fictício; chave de join com `ordens.cliente`. | `DEMO-*` |
| `uf` | string | Estado da instalação. | BA, SE, PE, MG, SP |
| `cidade` | string | Cidade fictícia. | `DEMO-CIDADE-01` … `DEMO-CIDADE-10` |
| `tipo_instalacao` | string | Tipo do ponto de instalação. | `Estacao de bombeamento`, `Planta de processo`, `Sistema de incendio`, `Unidade de dosagem`, `Galpao de expedicao`, `Planta de refrigeracao` |
| `equipamentos` | string | Composição instalada. | texto |
| `skids` | number | Quantidade de skids no ponto. | 1 – 4 |
| `janela_instalacao_dias` | number | Duração da janela de instalação. | 3 – 8 |
| `equipa_instalacao` | string | Equipe de instalação fictícia. | `DEMO-EQUIPE-INST-01` … `-04` |
| `status_instalacao` | string | Situação da instalação. | `planejada`, `em_execucao`, `concluida`, `adiada` |

**Volume.** 10 instalações. Os 10 clientes das instalações são exatamente os 10 clientes que
aparecem em `ordens.csv` — não há cliente sem ordem nem ordem sem instalação.

**Regras de geração aplicáveis**

- Regra 6 (nomes fictícios).
- O `cliente` existe em `ordens.csv` — o join ordem → instalação é sempre resolúvel.

**Consumo no protótipo**

Para a ficha do cliente: `instalacoes.filter(i => i.cliente === ordem.cliente)`, mostrando o
tipo de instalação, o número de skids e a janela de dias — o contraponto do prazo de entrega.

---

## 7. Regras de geração (as seis de coerência)

Cada regra tem um motivo: sem ele, o conjunto viraria números plausíveis, mas não um cenário
que o motor e a demonstração consigam sustentar.

| # | Regra | Porquê |
| --- | --- | --- |
| 1 | `hours` de cada ordem = soma dos `minutos_padrao` das etapas do modelo ÷ 60, com variação de ± 15 %. | O motor consome `remainingHours`. Se a hora não derivar do roteiro, a data prometida não tem lastro. A faixa de ± 15 % representa o erro honesto de uma estimativa de mão de obra sem histórico de apontamento. |
| 2 | `minutos_realizados` coerente com `minutos_padrao` da etapa; a soma dos apontamentos de uma ordem fica dentro de ± 15 % de `hours` (etapa em andamento fica abaixo de `min`, porque não terminou). | Liga a carga publicada à execução real e permite medir desvio por etapa/equipe (RF-09). |
| 3 | Por dia, a soma de `horas_usadas` ≤ soma de `horas_disponiveis`. | O motor trata `availableHours` como capacidade bruta; um dia sobrealocado produziria uma promessa que a oficina não pode cumprir. |
| 4 | Ordem com `kit_confirmed = false` **ou** com item crítico em falta não promete data anterior ao maior lead time em falta. | Prometer data que depende de uma compra que não chegou é exatamente o problema que a TW quer resolver. |
| 5 | `date_entered` ≤ `due_date`; entrada dentro da janela de ~6 semanas a partir de 2026-12-01; `data` do apontamento ≥ entrada da ordem. | Cronologia verificável: nada é apontado antes de a encomenda existir, e o horizonte do dataset é limitado para o protótipo ter um início e um fim. |
| 6 | Clientes, montadores e fornecedores fictícios, com prefixo `DEMO-`/`SINT-`. | O conjunto é sintético e não pode identificar cliente real nem sair do evento (item 5.1.f do edital). |

**Verificações executadas sobre os ficheiros em disco** (parser independente, releitura dos CSV):

- 434 asserções, **0 falhas**: regras 1–6 acima, além de
  `minutos_padrao` copiado de `tempos_padrao.csv`; apontamento dentro de `[min, max]`;
  `horas_usadas` = soma dos apontamentos do dia/montador (tolerância 0,1 h);
  `due_date` ≥ data prevista pelo motor e ≥ `date_entered` para toda a ordem elegível — **excepção
  deliberada em 5 encomendas** (`OS-DEMO-07`, `OS-DEMO-09`, `OS-DEMO-11`, `OS-DEMO-12`, `OS-DEMO-14`),
  cujos prazos foram apertados para o cenário exhibir os estados *em risco* e *no limite*; são o
  retrato de um prazo prometido em cima da hora que a estimativa atual não consegue cumprir;
  todas as ordens elegíveis cabem na janela (nenhum `outside-window`).
- **Reprodução do cenário de aceitação do mock.** Com a capacidade de 04, 05 e 06/01/2027
  (16 h/dia em cada dia) e a fila filtrada para `OS-DEMO-01` (24,0 h) e `OS-DEMO-02` (12,0 h),
  `forecastOrders` devolve **05/01/2027** para `OS-DEMO-01` (após confirmar o kit) e
  **06/01/2027** para `OS-DEMO-02` — os mesmos valores do critério de aceitação em
  `docs/solucao/requisitos-pcp.md`. Com a fila completa, as datas são:
  `OS-DEMO-02` 04/01, `OS-DEMO-03` 06/01, `OS-DEMO-11` 11/01, `OS-DEMO-14` 12/01,
  `OS-DEMO-16` 13/01, `OS-DEMO-18` 14/01, `OS-DEMO-19` 15/01, `OS-DEMO-21` 19/01,
  `OS-DEMO-23` 20/01, `OS-DEMO-24` 20/01.
- **Carga da fila:** 12 ordens elegíveis, 201,9 h contra 316,0 h de capacidade planejada
  (04/01 a 29/01) — a folga é o que permite demonstrar "carga × capacidade × gap".

## 8. Como o protótipo web consome o conjunto

Os CSV vivem em `docs/datasets/`. Duas formas de chegar ao navegador:

**A. Import como string (Vite).** Não exige servidor nem cópia de arquivo:

```ts
// apps/pcp/src/lib/datasets.ts
import ordensCsv from '../../../docs/datasets/ordens.csv?raw'
import capacidadeCsv from '../../../docs/datasets/capacidade.csv?raw'
import apontamentosCsv from '../../../docs/datasets/apontamentos.csv?raw'
import temposCsv from '../../../docs/datasets/tempos_padrao.csv?raw'
import materiaisCsv from '../../../docs/datasets/materiais.csv?raw'
import instalacoesCsv from '../../../docs/datasets/instalacoes.csv?raw'

export function parseCsv<T>(csv: string): T[] {
  const linhas = csv.replace(/^#.*\r?\n/, '').trim().split(/\r?\n/)
  const colunas = linhas[0].split(',')
  return linhas.slice(1).map((linha) => {
    const celulas = linha.split(',')
    return Object.fromEntries(colunas.map((c, i) => [c, celulas[i]])) as T
  })
}

export const ordens = parseCsv<Ordem>(ordensCsv)
export const capacidade = parseCsv<Capacidade>(capacidadeCsv)
export const apontamentos = parseCsv<Apontamento>(apontamentosCsv)
export const tempos = parseCsv<TempoPadrao>(temposCsv)
export const materiais = parseCsv<Material>(materiaisCsv)
export const instalacoes = parseCsv<Instalacao>(instalacoesCsv)
```

**B. Busca em tempo de execução (`fetch`).** Se os CSV forem copiados para `public/datasets/`:

```ts
const url = import.meta.env.BASE_URL + 'datasets/ordens.csv'
const resposta = await fetch(url)
const texto = await resposta.text()
const ordens = parseCsv<Ordem>(texto)
```

`JSON.parse` entra quando o protótipo trabalha com payload JSON em vez de CSV — por exemplo
um passo de build que emite `datasets.json`, ou uma API que devolve o conjunto já convertido:

```ts
const payload = await (await fetch('/api/datasets')).json()   // JSON.parse implícito
const ordens: Ordem[] = payload.ordens
```

Para gerar esse JSON a partir dos CSV (um passo de build, fora do escopo deste conjunto):

```ts
const dump = { ordens, capacidade, apontamentos, tempos, materiais, instalacoes }
fs.writeFileSync('public/datasets.json', JSON.stringify(dump, null, 2))
```

**Conversão para o motor.** `forecastOrders` (`apps/pcp/src/production.ts`) espera
`ProductionOrder { id, equipment, remainingHours, kitConfirmed }` e
`CapacityDay { date, availableHours }`:

```ts
import { forecastOrders } from './production'

const REF_DATE = '2027-01-04'

export function prever(ordens: Ordem[], capacidade: Capacidade[], apontamentos: Apontamento[], tempos: TempoPadrao[]) {
  const abertas = ordens
    .filter((o) => ['planejada', 'em_andamento'].includes(o.status) && o.kit_confirmed)
    .sort((a, b) => a.date_entered.localeCompare(b.date_entered))

  const orders = abertas.map((o) => ({
    id: o.order_id,
    equipment: o.equipment,
    remainingHours: o.status === 'em_andamento' ? restanteDaEtapa(o, apontamentos, tempos) : Number(o.hours),
    kitConfirmed: o.kit_confirmed,
  }))

  const dias = Object.entries(
    capacidade
      .filter((c) => c.date >= REF_DATE)
      .reduce<Record<string, number>>((acc, c) => {
        acc[c.date] = (acc[c.date] ?? 0) + Number(c.horas_disponiveis)
        return acc
      }, {}),
  ).map(([date, availableHours]) => ({ date, availableHours }))

  return forecastOrders(orders, dias)
}
```

Duas decisões do adaptador merecem registro, porque são consequência do modelo do motor:

- **Filtro de janela.** A capacidade entra só a partir de 2027-01-04 (data de referência do
  cenário). Sem esse filtro, a fila antiga consumiria a capacidade de dezembro e as datas
  prometidas recuariam para antes da data de referência.
- **Horas restantes.** Para ordem `planejada`, `remainingHours = hours`. Para ordem
  `em_andamento`, é o que falta da etapa atual
  (`minutos_padrao − minutos apontados` ÷ 60): 2,4 h em `OS-DEMO-15` e 1,7 h em `OS-DEMO-20`.

## 9. Referências internas

| Fonte | Uso |
| --- | --- |
| `o brief do desafio (retirado do repositorio)` | Escopo do problema: prometer prazo, mostrar capacidade e gap, padronizar etapas, custo atrelado ao equipamento. |
| `o diagnostico do fluxo de montagem (retirado do repositorio)` | Fluxo OP → liberação; lista de materiais incompleta como hipótese de espera. |
| `docs/solucao/requisitos-pcp.md` | RN-02 (fila FIFO por entrada), RN-03 (carga × capacidade), RN-06 (apontamentos), RF-03/RF-07, critérios de aceitação. |
| `apps/pcp/src/production.ts` | Contrato de `ProductionOrder` / `CapacityDay` e algoritmo de `forecastOrders`. |
| `apps/pcp/src/mockProduction.ts` | Cenário de aceitação: `OS-DEMO-01` (24 h, kit pendente) e `OS-DEMO-02` (12 h), capacidade de 16 h/dia em 04–06/01/2027. |

Nenhuma fonte externa foi usada: todos os valores são sintéticos.


## 10. A calibração de 03/12/2026

O conjunto foi calibrado contra a **forma** medida da operação de uma fábrica de montagem sob
encomenda. A medição é material classificado do cliente e vive fora deste repositório: aqui fica a
forma, nunca o valor.

Cinco colunas novas em `ordens.csv`, e o que cada uma passa a mostrar na fila do protótipo:

| Coluna | O que é | O que aparece na fila |
|---|---|---|
| `responsavel` | quem tem a encomenda | por baixo do cliente; **3 das 24 ordens não têm responsável** e dizem-no |
| `encomenda_id` | a encomenda-mãe | agrupador da encomenda |
| `fracao` | a parte da encomenda (1/2, 2/3) | ao lado da encomenda; **5 ordens são frações de duas encomendas** |
| `nf_status` | o estado do faturamento | etiqueta "fatura pendente" |
| `nota_servico` | o estado da nota de serviço | etiqueta "nota pendente" |

E uma regra de coerência que já estava no cânon do domínio e que o conjunto não respeitava: **a
ordem sem kit confirmado fica sem data prometida** (RN-01). São 6 das 24.

| Medida | Antes | Agora |
|---|---|---|
| Ordens | 24 | 24 |
| Ordens sem kit confirmado | 6 (com data prometida) | **6 (sem data prometida)** |
| Ordens sem responsável | — | **3 (12,5%)** |
| Ordens que são fração de uma encomenda | — | **5 (20,8%)** |
| Entregues com faturamento pendente | — | **1 de 6** |
| Entregues com nota de serviço pendente | — | **2 de 6** |

**O que não mudou:** os identificadores (OS-DEMO-01 a OS-DEMO-24), os modelos, os tempos padrão, a
capacidade e os apontamentos. O motor de previsão e as regras RN-01 a RN-06 continuam a dar o
mesmo resultado — a calibração acrescenta **registo visível**, não mexe no cálculo.

## Limitações

O que estes dados **não** provam:

- **Não provam a capacidade real da TW.** As horas, os lead times, o consumo por skid e o valor
  da hora (R$ 78,00) são inventados. Nenhum número aqui deve ser usado como meta, linha de base
  ou base de cálculo de custo real.
- **Não provam que a lógica de prioridade funcione.** `priority` existe na ordem, mas o motor
  do primeiro incremento é FIFO por data de entrada: a prioridade é lida, nunca aplicada. A
  validação das regras de prioridade fica para o piloto (RN-02, RF-08).
- **Não provam a exatidão dos tempos padrão.** `n_amostras` entre 6 e 14 é amostra pequena de
  oficina; `min`/`max` delimitam um intervalo plausível, não uma distribuição. E o `max` foi
  limitado a 480 min porque nenhum turno observado passa de 8 h.
- **Não provam a conferência de kit.** `kit_confirmed` é binário e por ordem; não existe campo
  de item conferido, quantidade separada ou reservada, nem responsável pela próxima ação
  (RF-05). O "kit confirmado com ressalva" é uma simulação feita com o próprio campo
  `kit_confirmed`, não um estado que o sistema poderia representar hoje.
- **Não provam o custo do equipamento.** `valor_estimado_brl` é apenas mão de obra
  (`hours` × R$ 78,00/h). `materiais.csv` não tem preço unitário, então o custo atrelado ao
  equipamento do brief (item 5 do desafio) fica pela metade.
- **Não provam a fila multiárea.** Não há compras, recebimento, expedição, faturamento, folha
  nem integração com ERP — fora do primeiro incremento, como em `requisitos-pcp.md`.
- **Não provam o efeito de realocação para serviço externo.** O dataset mostra o *gap*
  (disponível − usado, 53 % de ocupação no passado), mas não tem campo que atribua esse gap a
  um serviço externo: ele aparece como folga, não como causa.
- **Não provam o desempenho do motor.** O motor consome `availableHours` integral e não abate as
  horas já usadas no dia; `horas_usadas` é informação de acompanhamento, não entra no cálculo.
  O cálculo de carga é FIFO puro: uma ordem urgente não antecipa a fila.
- **Não provam o comportamento do dado real.** O conjunto é gerado por regra, não por medição.
  Ao substituir pelos dados da operação, espera-se divergência em todos os campos — e as
  divergências são o que a TW precisa enxergar.
