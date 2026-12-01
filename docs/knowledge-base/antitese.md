# Anti-Tese — Desafio as Premissas do PAUTA

## TL;DR

Antes de apresentar a solucao para a banca, preciso destruir as minhas proprias premissas. Se uma delas quebra sob resistencia real de fabrica, preciso saber qual e por que antes do dia 03/12. Esta anti-tese eh o espelho invertido da proposta PAUTA — cada secçao eh um "e se estiver errado?".

## 1. Premissa: "Padronizacao resolve o problema"

### Contra-argumento
Cada skid de bombeamento pode ter configuracao unica (posicao de bombas, diametro de conexoes, tipo de flange). Se a variabilidade interpedir for alta demais (>60%), um roteiro padrao de 9 etapas vira burocracia que custa mais tempo do que ganha. Montador experiente conhece cada versao de cor — folhear um roteiro impresso ou num tablet pode ser MAIS lento do que "fazer de memoria".

### Dados para validar/réfundar
| Variavel | Hipotesis Atual | Limite Critico | Como medir |
|---|---|---|---|
| % modelos unicos/skid | [estimativa] — suposicao de baja variabilidade | >60% diferentes → padronizacao nao vale | Contar modelos ultimos 3 meses |
| Etapas compartilhadas entre modelos | Suposicao: 7/9 sao iguais | <5 comuns → roteiros divergem muito | Mapear BOM de 10 ordens recentes |
| Tempo para folhear roteiro vs fazer de memoria | Nao medido | >15 seg/skidd → custo de transicao alto | Cronometrar 3 montadores lendo roteiro |

### Evidencia a buscar na visita tecnica
- Pedir para ver os ultimos 5 skids montados e anotar quantos sao realmente diferentes
- Monitorar reacoes ao mostrar conceito de "roteiro" — desconfianca ou interesse?
- Perguntar explicitamente sobre pedidos "fora do comum" (#4)

### Se esta premissa quebrar
PAUTA ainda entrega valor via prazo auditavel (simulacao FIFO), mesmo sem padronizacao completa. O roteiro eh o "nice-to-have" secundario, nao o nucleo da solucao. Pivotar para: folha de ordem de servico com capacidade + checklist de garantia, postergando biblioteca de modelos para ciclo 2.

## 2. Premissa: "Montador vai marcar sozinho"

### Contra-argumento
Turnover alto em oficinas menores significa que o "padrao" de quem marca etapa eh sempre a mesma pessoa quando estah. Quando esta sai (servico externo, licenca, falta), o novo nao tem referencia. Pressao por producao mata precisao do registo — montar rapido eh recompensado; registrar corretamente eh punitivo ("perde tempo"). Dispositivo inadequado (tablet em ambiente industrial com poeira, oleo, luz solar directa) torna a interaccao hostil.

### Dados para validar/réfundar
| Variavel | Hipotesis Atual | Limite Critico | Como medir |
|---|---|---|---|
| Turnover anual equipa montadora | Nao medido | >50%/ano → sistema precisa ser trivial | Pergunta direta #20 |
| Horas uteis efectivas | ~6h/dia (inferencia) | <4h/dia → capacidade real bem menor | Observar 1 dia inteiro |
| Condieoes do posto | Luz boa, espaco disponivel | Sem protecao dispositivo → vida util <6 mes | Ir a oficina e olhar |

### Evidencia a buscar na visita tecnica
- Sentar na oficina por 2 horas e observar quanto tempo um montador perde em atividades nao-produtivas (busca, espera, conversa)
- Perguntar sobre condicoes especificas: luminosidade no posto de montagem, temperatura maxima no verão, EPIs obrigatorios (luvas, botas, ocular) — interferem com toque em tela?
- Observar se ha algum monitoramento existente — como reagiriam a outro?

### Se esta premissa quebrar
Solucao alternativa: marcado fisico com cartões plastificados por etapa (tipo Kanban) + digitalizacao semanal por supervisor. Perde real-time mas ganha adesao. Implementacao paralela: app React so eh o visualizador, entrada de dados passa por papel/tablet emprestado pelo proprio cliente.

## 3. Premissa: "R$ 0 de software eh vantajoso"

### Contra-argumento
"Custo zero" eh vantagem relativa, nao absoluta. Manter Excel tem custo oculto de licenciacao interna (horas-gente que alguem gasta mantendo a planilha). Scalability do HTML offline funciona para 1 usuario — se a TW precisar de 2 oficinas sincronizadas, HTML local ja nao basta. Clientes maiores podem exigir rastreabilidade digital para compliance (ISO, auditorias externas).

### Dados para validar/réfundar
| Variavel | Hipotesis Atual | Limite Critico | Como medir |
|---|---|---|---|
| Horas/semana gastas na planilha Excel | Nao medido | >8h/semana → justificacao para qualquer ferramenta | Cronometrar tarefa "atualizar planilha de prazos" |
| Numero de usuarios simultaneos atuais | 1 (gestor) | >2 simultaneos → necessidade de sync cloud | Observar fluxo de trabalho real |
| Necessidade futura de multi-oficina | Nao existe hoje | Se expandir para mais endereco → HTML local falha | Conversa estrategica com proprietario |

### Evidencia a buscar na visita tecnica
- Perguntar sobre planos de expansao/filosial (#24)
- Verificar infraestrutura de rede na oficina (#31)
- Entender quem "mantem" a planilha atual — eh o proprio gestor ou ha alguem dedicado?

### Se esta premissa quebrar
Migrao natural: same frontend React, backend Node.js + SQLite local (sem cloud required). Sincronizacao via export/import CSV semanal. A arquitetura base eh a mesma — apenas add uma camada de storage. Nao eh pivot, eh escala.

## 4. Premissa: "Prazo auditavel atrai clientes"

### Contra-argumento
O cliente final de skids de bombeamento pode priorizar preco sobre prazo. Competidores locais na Regiao Norte da Bahia podem oferecer condicoes de pagamento melhores ou prazo de entrega similar sem sistema formal. Garantia unica ja eh suficiente para decisao de compra — nenhum diferencial tecnico faz parte do discurso de venda do comprador industrial Baiano medio.

### Dados para validar/réfundar
| Variavel | Hipotesis Atual | Limite Critico | Como medir |
|---|---|---|---|
| Fator decisivo na escolha do fornecedor | Prazo (hipotese) | Preco > prazo → pitch slide 4 errada | Pergunta direta #18 |
| Tempo medio de resposta a clientes externos | Nao medido | >48h para cotacao → processo comercial fraco | Observar fluxo de coticacao |
| Multa por atraso no contrato | Nao verificada | Existe multa → prazo = risco financeiro real | Ler 3 contratos recentes |

### Evidencia a buscar na visita tecnica
- Ouvir como o cliente decide comprar — eh relacao pessoal? Menor prego? Prazo? Garantia? (#18)
- Perguntar sobre contratos com penalidade de atraso (#17)
- Pedir para ver uma coticacao completa que foi perdida recentemente (#19)

### Se esta premissa quebrar
PAUTA muda o pitch: de "atrai clientes" para "protege margem" — prazo auditavel evita multas e retrabalho, nao gera receita nova. Mesma ferramente, narrativa diferente. Slide 4 do pitch precisa swap de "diferencial competitivo" para "reducao de perdas invisiveis".

## 5. Cenarios extremos (edge cases)

| Cenario | Probabilidade | Impacto | Mitigacao | Status |
|---|---|---|---|---|
| Equipa inteira deslocada para servico externo em skid em progresso | Media | Critico | Regra de recálculo rapido — capacity adjust manually via App.tsx | RN-03 cobre parcialmente |
| Kit parcial chega com item faltando | Alta | Medio | Regra RN-01 — OS fica em waiting-for-kit (Ja implementado no Algoritmo) | ✅ Coberta |
| Montador marca etapa errada no sistema | Baixa-Medio | Alto | Poka-yoke visual: UI mostra proxima etapa esperada + confirmacao | No prototipo.html state 4 |
| Energia cai durante uso do tablet/celular | Media | Medio | Auto-save local (localStorage); recovery on next load | Precisa verificar implementacao |
| Modelo novo nao tem roteiro ainda | Alta | Alto | Fluxo de excecao: estimativa manual + coleta de dados para futuro modelo | Fora do scope do primeiro incremento |
| Mais pedidos do que capacidade da janela | Media | Alto | Algoritmo Ja trata: status = "outside-window" (production.ts linha ~38) | ✅ Coberta |
| Cliente pede alteracao apos inicio da montagem | Alta | Medio | Estado Mao de obra desviada (state 3) documentado em states.md | ✅ Coberta |

## 6. Conclusao anti-teze

A estrategia PAUTA sobrevive a 3 de 4 premisas sendo totalmente falsas — o nucleo (simulacao FIFO + folha de ordem) eh robusto independente de padronizacao, adesao do montador, ou apetite do cliente por prazos. As vulnerabilidades reais estao em:

1. **Adesão operacional** (premissa 2): se montadores nao marcarem etapas, perco visibilidade de progresso — nao o prazo inicial, mas perco a evolucao
2. **Valor percebido do cliente** (premissa 4): se prazo nao eh fator decisivo, preciso reposicionar a narrativa de "atrair" para "proteger"
3. **Escala geografica** (premissa 3): HTML local funciona para 1 endereco; multi-oficina requer arquitectura diferente

Recomendacao para o pitch: apresentar todas 3 vulnerabilidades ABERTAMENTE para a banca. Mostra amadurecimento estratégico e autoconsciencia do produto. Um projeto que diz "sei onde posso falhar e tenho plano B" vale mais pontos que um que diz "nada pode dar errado".
