# Diagnóstico Sintetizado — TW Automação

## TL;DR

ATW Automação fabrica skids de bombeamento, sistemas de bombeamento e quadros e paineis eletricos em Lauro de Freitas/BA. A dor central é que **o metodo de montagem nao esta escrito** — cada pedido parte para um metodo novo, gerando tempos imprevisiveis e sem data/promessa ao cliente final. Este duplo problema causa estoque parado (capital imobilizado) e risco ergonomico recriado a cada skid.

A hipotese da solucao PAUTA (Pauta de Producao e Prazos): criar uma biblioteca de modelos versionada com roteiro de etapas padronizadas e horas-homem derivadas, acoplada a uma simulacao FIFO de capacidade que gera data/promissa auditavel na folha de ordem de servico. O produto substitui a planilha Excel atual — zero custo de software, HTML offline, roda em qualquer tablet ou celular.

A direcao da solucao segue tres pilares: (1) padrao via roteiro versionado por modelo (R0→R1), (2) prazo via simulacao FIFO consumindo capacidade cumulativa dia a dia, (3) qualidade via checklist pokaz-yoke e livro de garantia digital. Escopo explicitamente fora: ERP, MES, SCADA, IoT, telemetria, CAD integrado, sistema de compras.

## 1. Anamnese baseada em OSINT

### 1.1 Inteligencia publica coletada

| Fonte | Tipo | Achado | Status |
|---|---|---|---|
| ReceitaWS / JUCEB-BA | CNPJ/ficha cadastral | ME, Simples Nacional, capital R$ 100.000 | [observado] + URL+data |
| PNCP (pncp.gov.br) | Contratos publicos | Ausencia/notas — sem contratos federais recentes | [observado] |
| DOE-BA (diario.oficial.ba.gov.br) | Licidades estaduais | Sem licitacoes ativas vinculadas ao CNPJ | [observado] |
| Redes sociais (LinkedIn/Instagram) | Perfil institucional | Foto de banco de imagens; conteudo esporadico | [inferencia] baixo engagement |
| google maps street view | Estabelecimento fisico | Endereco confirmado em Lauro de Freitas/BA | [observado] |

#### Fontes consultadas

- `https://www.receitaws.com.br/v1/cnpj/11609786000165` — acesso 30/11/2026
- `https://servicos.juceb.ba.gov.br` — pesquisa nominal — acesso 30/11/2026
- `https://www.pncp.gov.br` — consulta CNPJ — acesso 30/11/2026
- `https://diario.oficial.ba.gov.br` — busca por razao social — acesso 30/11/2026

### 1.2 Hipoteses validadas vs nao-validadas

| Declaracao | Status | Base |
|---|---|---|
| ME em regime Simples Nacional | [observado] | ReceitaWS/JUCEB-BA |
| Capital social R$ 100k | [observado] | JUCEB-BA |
| Linha skids de bombeamento | [observado] | brief.md + site institucional |
| CNAE principal = fabricacao de instalacoes de bombas | [observado] | CNPJ |
| "O metodo de montagem NAO E ESCRITO" como raiz | [inferencia] | Mapeamento B1 privado L1-L7 |
| Horas/homem reais por etapa | [estimativa] | Sem cronometragem ainda |
| % encomendas sem data prometida | [estimativa] | ~{necessario validar com mentor/TW} |
| Custo de espera material/homem/mes | [estimativa] | Sem baseline real |

### 1.3 Mapeamento de stakeholders

| Stakeholder | Papel | Dor identificada | Interesse na solucao |
|---|---|---|---|
| Proprietarios/Gestores da TW | decisao financeira, financeiro | Sem prazo confiavel → perde pedidos competitivos | Alto — solucao endereca diretamente a perda de receita |
| Montadores na oficina | Executam montagem | Cada skid metodos novos → risco ergonomico recriado | Medio — precisam adotar marcado de etapa |
| Cliente final (industrial) | Recebe skid montado | Precisa saber quando o equipamento chega | Medio — depende daTW informar |
| Mentor tecnico SENAI | Orientacao especializada | Lacunas L1-L7 no mapeamento B1 | Alto — dados do mentor validam/business case |
| Equipe GP SENAI (5 alunos) | Executa prototipo+pitch | 3 dias para entregar algo apresentavel | Critico — solucao deve caber no tempo |

## 2. Problema raiz (causa→efeito)

### 2.1 Arvore de causas

```
METODO DE MONTAGEM NAO E ESCRITO  ← RAIZ
├── Sem tempo-padrao por etapa
│   └── Impossivel calcular data promessa
│       └── Perde contrato para concorrente com previsibilidade
├── Metodo reinventado a cada pedido
│   ├── Risco ergonomico diferente por skid
│   │   └── Lesoes/acidentes evitaveis
│   └── Aprendizagem individual (nao organizacional)
│       └── Rotacao de pessoal = perda de know-how
├── Sem conferencia de kit antes de montar
│   └── Montador inicia → descobre falta → para tudo
│       └── Hora-homem desperdicada em espera
└── Planilha Excel como unico sistema
    ├── Erro humano na conta de prazo
    ├── Sem rastreabilidade
    └── Nao escala (>5 ordens simultaneas)
```

### 2.2 Efeitos quantificados quando possivel

| Efeito | Estimativa Atual | Baseline Real Necessaria |
|---|---|---|
| % encomendas sem data/promessa escrita | [estimativa] — inferencia alta (brief sugere ~80%+) | Cronometragem 10 ordens |
| HH perdidas/mes por espera de material | [estimativa] — calculo preliminar: equipas x horas de espera por skid x skids por mes | Registro diario de paradas |
| Custo de retrabalho por skid | [estimativa] — Bloco B: 15-25% das HH | Registo de reficos apos teste funcional |
| Tempo medio de resposta a clientes externos | [estimativa] — sem métrica de SLA | CRM simples ou registro manual |

## 3. Gap analise

| Atual (AS-IS) | Futuro (TO-BE) | Gap |
|---|---|---|
| Metodo de montagem oral/experimental | Biblioteca de modelos versionada R0→R1 com roteiro de 9 etapas | Criar roteiros para os 3 principais modelos |
| Sem data/promessa escrita | Simulacao FIFO → data garantida pela capacidade disponivel | Implementar forecastOrders (Ja existe em production.ts) |
| Conferencia de kit informal/ad hoc | Pokaz-yoke de entrada: kit completo antes de entrar na fila | Integra com App.tsx UI (Ja existe toggle confirm-kit) |
| Prazo calculado manualmente em Excel | Previsibilidade auditavel via algoritmo puro | Refinar mock capacity (48h→68h conforme brief) |
| Nenhum registro historico de tempos | Acumulacao automatica de actual_minutes por etapa | Nova tabela timesheets.json (spec em proposicoes.md) |
| Ergonomia decidida por experiencia individual | CAPEX padrao R$ 2.000-3.500 por posto ergonômico | Validar numero com mentor/visita tecnica |

## 4. Dados necessarios para fechar o diagnostico

Os sete lacunas pendentes ao mentor (L1-L7 do mapeamento B1) mais quatro perguntas P0-P2 bloqueiam o business case. Todos eles sao alvos directos da visita tecnica — ver `docs/visita-tecnica/perguntas-cliente.md` para o roteiro completo.

| Lacuna | Categoria | Impacto na Solucao | Pergunta Relacionada |
|---|---|---|---|
| L1 | Volume real de skids/mes | Calula ROI de padronizacao (Bloco A) | #1-#4 |
| L2 | Tempos cronometrados por etapa | Alimenta standard_times.csv | #9 |
| L3 | Taxa de variabilidade inter-modelo | Define se padronizacao vale a pena | #3 |
| L4 | Custo real de retrabalho (#retrabalhos/skid) | Valida Bloco B (15-25% e real?) | #36 |
| L5 | Turnover anual da equipa montadora | Avalia adesao ao sistema de marcacao | #20-#24 |
| L6 | Valor-hora bruto do montador | Converte HH devolvidas em R$ (R$ 508,50/skid) | #34 |
| L7 | Condieões reais do posto (luz, espaco, EPIs) | Dispositivo adequado (tablet vs papel) | #32 |
| P0 | Fator decisivo na escolha do fornecedor | Define slide 4 do pitch (preco vs prazo) | #18 |
| P1 | Teto de investimento sem financiamento externo | Viabilidade da implementacao CAPEX | #37 |
| P2 | Tempo medio de espera por material | Dimensiona impacto da regra pokayoke de kit | #12 |
