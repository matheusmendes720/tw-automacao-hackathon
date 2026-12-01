# PAUTA — requisitos do módulo de PCP

## Objetivo e escopo

O módulo de Planejamento e Controle da Produção (PCP) ajuda a oficina a prever a entrega de uma ordem de serviço (OS) a partir dos insumos confirmados, da sequência de trabalho e da capacidade disponível. A equipe de planejamento acompanha a fila, o almoxarifado confirma insumos e a montagem registra a execução. O responsável pelo planejamento decide a data que será comunicada ao cliente.

O **primeiro incremento** usa ordens, kits, horas e datas fictícios. Ele demonstra a liberação de uma OS quando o kit é confirmado e a revisão das previsões da fila. Os requisitos marcados para **piloto** orientam a evolução após validação com a TW. Compras, faturamento, folha de pagamento e integração com ERP ficam fora deste incremento.

## Requisitos funcionais

| ID | Entrega | Requisito |
| --- | --- | --- |
| RF-01 | Primeiro incremento | Listar as OS com identificador, equipamento, horas restantes, situação do kit e data estimada. Exibir o motivo quando a ordem estiver sem previsão. |
| RF-02 | Primeiro incremento | Permitir confirmar o kit da OS de demonstração. Exibir o insumo pendente, o papel responsável pela confirmação e a situação após a ação. |
| RF-03 | Primeiro incremento | Calcular as datas a partir da carga das OS elegíveis e da capacidade restante de cada dia da janela simulada. Recalcular a fila quando o kit for confirmado. |
| RF-04 | Piloto | Vincular cada OS a um modelo e a uma revisão do roteiro. Exibir, na sequência de produção, os insumos e quantidades que precisam estar disponíveis por etapa, a área responsável, o checklist, os tempos de referência e o que deve ser entregue à próxima área. |
| RF-05 | Piloto | Registrar a conferência por item, quantidade necessária, separada ou reservada, falta e responsável pela próxima ação. Apontar mudanças que reabrem uma pendência. |
| RF-06 | Piloto | Registrar início, pausa, retomada e conclusão de cada etapa, com equipe, tempo trabalhado e motivo de espera ou retrabalho. Concluir a OS após os testes e a liberação aplicáveis. |
| RF-07 | Piloto | Manter um calendário de capacidade com dias úteis, horas disponíveis e alocações externas. Recalcular a previsão quando houver mudança de capacidade, material ou esforço restante. |
| RF-08 | Piloto | Registrar separadamente a data comprometida e a estimativa atual. Sinalizar risco com a causa e preservar o histórico de revisão, responsável e horário. |
| RF-09 | Piloto | Resumir produtividade por etapa e equipe, com horas trabalhadas, espera por motivo, retrabalho, ordens concluídas e desvio entre previsão e entrega. |

## Requisitos não funcionais

| ID | Entrega | Requisito e verificação |
| --- | --- | --- |
| RNF-01 | Primeiro incremento | Usar apenas dados sintéticos rotulados na interface. A demonstração inicia com o mesmo cenário a cada recarga e funciona localmente sem serviços externos em tempo de execução. |
| RNF-02 | Primeiro incremento | Permitir navegação por teclado, foco visível e leitura das atualizações de status por tecnologia assistiva. Manter informações de andamento legíveis em desktop e em tela estreita, com estados identificados por texto. |
| RNF-03 | Primeiro incremento | Permitir instalação reproduzível via `npm ci` e execução de lint, checagem TypeScript, testes e build com scripts do projeto. Cobrir o cenário de liberação com um teste de interação. |
| RNF-04 | Piloto | Restringir alterações conforme o papel, registrar o histórico e proteger dados da operação. Confirmações, apontamentos e revisões concorrentes devem preservar a consistência e a rastreabilidade da OS. |
| RNF-05 | Piloto | Adotar data e hora de referência acordadas com a operação. Calibrar a navegação e o tempo de resposta com os dispositivos e o volume de ordens do piloto. |

**Capacidade de referência (mock).** A janela simulada tem **5 dias úteis × 13,6 h/dia =
68,0 h-homem** — a fórmula do modelo canónico: `montadores × 8 h × 0,85` (2 montadores
= 13,6 h/dia), a mesma que o protótipo e o design (`docs/prototipo/states.md`,
`o plano de design do desafio (retirado do repositorio)`, `docs/solucao/resumo-solucao.md` §2.2). O mock usava 3 × 16 h,
o que dispensava o factor de folga e divergia do modelo; as datas previstas da demonstração
não mudam com esta correcção.

## Regras de negócio

| ID | Regra |
| --- | --- |
| RN-01 | O kit está confirmado quando todos os insumos obrigatórios da OS foram conferidos e estão disponíveis para ela. Enquanto houver pendência, a OS fica fora da fila de produção e sem previsão. No cenário mock, um único item pendente representa a conferência do kit. |
| RN-02 | Entre OS elegíveis, o primeiro incremento ordena a fila pela sequência de entrada da encomenda. Ao confirmar o kit, a ordem passa a ocupar a sua posição e o sistema recalcula as datas seguintes. Prioridades e tratamento de ordens em curso serão validados no piloto. |
| RN-03 | Carga e capacidade usam horas-homem. A data estimada é o primeiro dia em que a capacidade acumulada da janela cobre as horas restantes da OS e das ordens elegíveis anteriores. Se a carga ultrapassar a janela, exibir **Sem capacidade na janela**. |
| RN-04 | Uma mudança na data estimada exige nova avaliação do planejamento. O prazo comprometido, quando existir, só muda mediante registro explícito da revisão. A simulação apresenta apenas datas estimadas. |
| RN-05 | Uma OS usa a revisão registrada em sua abertura. Alterações no modelo só afetam uma OS em andamento após revisão explícita. Etapas, testes e aceite seguem o roteiro aplicado à ordem. |
| RN-06 | Apontamentos distinguem horas trabalhadas, esperas e retrabalho. Os indicadores agregam tempos por etapa e equipe e usam as horas efetivamente registradas para avaliar produtividade. |

## Aceitação do primeiro incremento

1. Abrir a aplicação mostra a OS-DEMO-01 aguardando a confirmação do kit, sem data, e a OS-DEMO-02 com data estimada de 04/01/2027.
2. Confirmar o kit coloca a OS-DEMO-01 na fila com data estimada de 05/01/2027 e desloca a previsão da OS-DEMO-02 para 06/01/2027. A interface anuncia a atualização e a ação deixa de estar disponível.
3. Quando a capacidade da janela é insuficiente, o cálculo informa a falta de capacidade e mantém a posição das ordens elegíveis. Recarregar a página restabelece o cenário inicial.

## Validação em campo

Na visita, levantar uma OS em andamento e uma entrega recente. Confirmar quem prepara, altera e confere a lista de insumos, quais dados já existem, como a oficina organiza a fila e quem revisa uma data. Medir tempos por etapa, horas de espera, disponibilidade da equipe e quantidade de ordens comparáveis antes de fixar metas. As regras de prioridade, as janelas de planejamento e os tempos-padrão permanecem parâmetros de demonstração até essa validação.

Referências do projeto: [diagnóstico do fluxo](../diagnostico-fluxo-montagem.md), [resumo da PAUTA](resumo-solucao.md), [estados da demonstração](../prototipo/states.md) e [guia de VSM](../guia-vsm.md).
