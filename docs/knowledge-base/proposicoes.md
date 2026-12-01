# Proposições Técnicas — PAUTA

## TL;DR

Esta seção transforma o diagnóstico e a anti-tese em proposições testáveis: modelagem de processos, datasets para prototipagem, especificações de produtos de dados e arquitetura conceitual. Nenhum código será implementado nesta fase — apenas estruturas que podem ser validadas contra a anti-tese antes do pitch.

## 1. Modelagem de Processos de Produção

### 1.1 Abordagem: Reverse Engineering do fluxo de montagem

O primeiro passo é observar, não presumir. Antes de escrever qualquer roteiro ou tempo-padrão, preciso ver o processo vivo em pelo menos 3 skids reais. A metodologia:

1. **Observação participante** — sentar na oficina por 2 horas em cada skid, cronometrando tudo que o montador faz (incluindo buscas, esperas, conversas, deslocamentos)
2. **Captura de variação inter-operador** — se possível, cronometrar 2 montadores diferentes trabalhando no MESMO skid para entender desvios naturais
3. **Mapeamento de sub-processos invisíveis** — busca de material, conferência informal, espera por decisão do gestor, limpar área

Os sub-processos não visíveis costumam representar 30-50% do tempo total em oficinas sem padronização. Ignorá-los produz tempos-padrão irrealistas.

### 1.2 Modelo conceitual de processo

```
Process: SkidManufacturing
  Input: BOM(model, revision), PO(customer, equipment, deadline)
  
  Steps:
    0. KitConferencing → Output: { kitConfirmed: bool, pendingItems: string[] }
       Regra RN-01: se pendingItems.length > 0, ordem fica em waiting-for-kit
  
    1. BasePreparation → Output: { timeStart, timeEnd, deviation: string }
       Variabilidade alta entre modelos. Depende de ferramenta disponível.
  
    2. PumpInstallation → Output: { timeStart, timeEnd, deviation: string }
       Etapa crítica. Requer experiência do montador. Risco ergonômico médio-alto.
  
    3. PipeRouting → Output: { timeStart, timeEnd, deviation: string }
       Alta variabilidade conforme configuração do skid.
  
    4-8. [EtapaN] → Output: { timeStart, timeEnd, deviation: string }
  
    9. Expedition → Output: { deliveryProof: bool, warrantyBook: bool }
       Entrega final + livro de garantia. Último registro do sistema.
  
  Output: CompletedOrder(equipment, actualHours: Map<step, minutes>, deliveredDate, photos?)
```

### 1.3 Fine-grained MAC (Medição de Actividade/Capacidade)

Cinco camadas de dado a capturar progressivamente durante o piloto:

| Camada | Métrica | Fonte | Frequência | Granularidade | Impacto na Solução |
|---|---|---|---|---|---|
| L1 | HH por etapa | Apontamento manual do montador | Por ordem | Montador × Etapa × Modelo | Alimenta standard_times.csv |
| L2 | Disponibilidade real | Calendário × marcação de etapa | Diário | Linha de montagem | Valida/refuta mock capacity |
| L3 | OEE por posto | Teste funcional × tempo parado | Semanal | Banco/Equipamento | Futuro produto de dados #2 |
| L4 | Lead time de material | Conferência de kit × sistema | Por ordem | Item SKUs | Valida regra pokayoke RN-01 |
| L5 | Desvio padrão vs tempo-padrão | Comparação automático Mensal | Modelo × Etapa | Refina templates por modelo | Ciclo de melhoria contínua |

### 1.4 Esboço de dataset MAC

```csv
date,order_id,equipment,model,step,montador,time_standard_min,time_actual_min,status,notes
2027-01-04,OS-001,Skid M-02,M-02,R0,BasePrep,Filipe,40,45,completed,2x furos reposicionados
2027-01-04,OS-001,Skid M-02,M-02,R0,PumpInstall,Filipe,95,88,completed,--
2027-01-05,OS-002,Skid P-01,P-01,R1,BasePrep,Carlos,42,50,completed,cimento novo na mistura
```

Este CSV nasce do app React quando o montador marcar etapas. É o dado que valida ou invalida a hipótese de padronização.

## 2. Produto de Dados 1: Forecast Engine

### 2.1 Estado atual (Filipe)

O motor `forecastOrders()` já existe em `apps/pcp/src/production.ts`:

- **Entrada:** `orders[]` (ProductionOrder), `capacity[]` (CapacityDay)
- **Saída:** `OrderForecast[]` com status (`scheduled` / `waiting-for-kit` / `outside-window`) e data
- **Regra:** FIFO puro consumindo capacidade cumulativa dia a dia
- **Complexidade:** O(n×m) — para cada ordem percorre a janela
- **Edge cases cobertos:** dia com 0h, encaixe exato, sequência preservada

### 2.2 Proposição de evolução

```
Novo input necessário para versão 2:
- order.efficiencyFactor (montador específico × tipo de etapa): 0.8-1.2
- order.priority (cliente strategic vs standard): 0-1
- capacity.downtimeEvents (paradas planejadas): [{ date, hours }]
- material.supplierLeadTime (lead time real de cada insumo): dias

Nova regra de scheduling:
- Weighted FIFO: priority 0.9 × efficiencyFactor normaliza remainingHours
- Monte Carlo simulation: 1000 iterações gera intervalo de confiança [P10, P90]
  na data estimada (não apenas ponto único)
- Sensitivity analysis: "se X montador sair por Y dias, qual impacto?"
  → recálculo automático de todas as ordens agendadas depois
```

### 2.3 Dataset para treinar/testar

```csv
order_id,equipment,model,hours_std,montador_id,kit_confirmed,date_entered,priority
OS-001,Skid M-02,M-02,34.5,fabio,true,2027-01-04,strategic
OS-002,Skid P-01,P-01,52.0,carlos,true,2027-01-04,standard
OS-003,Skid E-03,E-03,28.0,fabio,false,2027-01-05,standard
```

Usado para validar: (a) o algoritmo ainda respeita RN-01 (kit pendente = fora da fila); (b) priorização estratégica realmente avança no FIFO; (c) sensibilidade ao remover montador reflete realidade.

## 3. Produto de Dados 2: Painel de Capacidade

### 3.1 Métricas a expor

| Métrica | Cálculo | Fonte | Frequência de refresh | Localização UI |
|---|---|---|---|---|
| Carga vs capacidade | Σ remainingHours ÷ Σ availableHours | forecastOrders() | Ao confirmar kit/mudar capacity | Card no App.tsx |
| Ordens em risco | date_estimada ≤ hoje + 1 dia | current forecasts | Manual (refresh button) | Badge vermelho |
| Taxa de atraso histórica | Δ(deliveredDate, estimatedDate) > 0 | completed orders (futuro) | Diário | Indicador KPI |
| Utilização média semanal | Σ HH trabalhadas ÷ Σ HH disponíveis | timesheets.json | Semanal | Gráfico barras |

### 3.2 Layout proposto

```
┌─────────────────────────────────────────────────────────┐
│  CAPACIDADE DA SEMANA                                   │
│                                                         │
│  Segunda 04/01 │ ████████████░░░░░░░░  75%              │
│  Terça   05/01 │ ████████████████░░  88%                │
│  Quarta  06/01 │ ████████████████████ 100% ← pico      │
│  Quinta  07/01 │ ████░░░░░░░░░░░░░░░░  25%              │
│                                                         │
│  Janela atual: 48 h-h disponíveis · 36 h-h ocupados    │
│  Folga: 12 h-h (25%)                                    │
│  Ordens em risco: 1 (OS-002 entrega 05/01)              │
└─────────────────────────────────────────────────────────┘
```

## 4. Produto de Dados 3: Estimador de Tempo-Padrão

### 4.1 Modelo de coleta

```
Após cada ordem completa (quando status muda para "fora-janela" + entrega confirmada):
  collected_times[step][montador_id].push({actual_minutes, notes})

A cada 3 ordens do MESMO modelo:
  update_standard_time(step, model, collected_times)
  new_standard = median(collected_times)  ← mediana, não média (robusto a outliers)

Quando |actual - standard| > 20%:
  flag_for_review(step, model, montador, reason)
  ← notifica gestor para decidir: ajustar standard ou investigar causa?

Quando 5 ordens completas do mesmo modelo existirem:
  auto-revise_standard(step, model)
  ← calcula nova mediana + intervalos min/max
  ← log da alteração em changelog.json
```

### 4.2 Dataset esperado após 30 ordens

```csv
model,step,collection_count,min_hours,max_hours,median_hours,std_dev,revised_standard
M-02,BasePrep,8,35,48,42,4.2,40
M-02,PumpInstall,8,95,125,110,12.1,105
M-02,PipeRouting,8,60,85,72,8.5,70
P-01,BasePrep,6,38,52,45,5.1,42
```

Com 30 ordens, é possível calibrar times-padrão por modelo + etapa com confiança aceitável. Isso fecha o ciclo diagnóstico-solução.

## 5. Arquitetura de Dados (specs)

### 5.1 Formatos

| Dado | Formato | Local | Validador |
|---|---|---|---|
| Pedidos (ORDERS) | JSON Schema | apps/pcp/src/data/orders.json | Zod runtime |
| Capacidade (CAPACITY) | JSON Schema | apps/pcp/src/data/capacity.json | Zod runtime |
| Tempos-padrão (STANDARDS) | CSV | docs/datasets/standard_times.csv | --- |
| Apontamentos (TIMESHEETS) | JSON Schema | apps/pcp/src/data/timesheets.json | Zod runtime |
| Log de alterações (CHANGELOG) | JSON Array | docs/datasets/changelog.json | --- |

### 5.2 Ciclo de vida dos dados

```
Collect (montador no React UI)
  → Validate (Zod schema on save)
    → Store (JSON file localStorage + exportável CSV)
      → Compute (forecastOrders pura, sem estado)
        → Display (App.tsx UI shadcn/ui)
          → Archive (export mensal JSON/CSV)
```

### 5.3 Privacidade e sigilo

- Dados de produção são sensíveis → nunca versionar CSV/JSON real no git
- Mock data rotulada como DEMO em todos os ficheiros (RNF-01)
- Em produção piloto: dados ficam local ao HTML, exportáveis via botão "Exportar CSV"
- Nenhuma transmissão automática para servidor externo
- Nenhum tracking/analytics embutido
- Conformidade com edital 5.1.f: nada do desafio privado aparece nestes specs
