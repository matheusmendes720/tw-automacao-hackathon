# Sinal — resumo da solução

Material de uso interno da equipe. A apresentação do pitch está em [sinal-pitch.pdf](sinal-pitch.pdf).

A documentação do PAUTA está no [resumo de referência do repositório](resumo-solucao.md).

## Problema e proposta

A dor é estimar e manter um prazo de entrega quando a informação sobre insumos, roteiro e disponibilidade da equipe chega em momentos diferentes ao almoxarifado, à montagem e ao planejamento. A hipótese do piloto é que registrar a pendência e a próxima ação na própria ordem reduz a espera para decidir o que produzir e quando revisar o prazo.

O Sinal é a proposta de um módulo de Planejamento e Controle da Produção para montagem sob encomenda. O recorte inicial é uma ordem de skid de incêndio. O piloto pode ser repetido em painéis de comando depois da validação do primeiro fluxo.

| Área | Decisão na ordem |
| --- | --- |
| Almoxarifado | Conferir o kit, registrar o insumo faltante e a previsão de reposição e liberar a ordem quando o kit estiver disponível. |
| Montagem | Consultar a fila liberada, iniciar uma ordem disponível e sinalizar o motivo de um bloqueio. |
| Planejamento | Recalcular a estimativa conforme kit e capacidade, distinguir previsão de compromisso e registrar a revisão do prazo. |

No cenário simulado, a falta de um mangote bloqueia as interligações do skid e o painel pode avançar. A previsão de chegada do mangote permite projetar uma data condicional. Ao confirmar o recebimento, a equipe libera o kit. O planejamento registra a nova data após avaliar a disponibilidade da equipe. As quantidades, datas e horas do cenário são fictícias.

## O que mudou no pitch

O nome Sinal, o roteiro e os visuais tornam explícito o repasse entre as três áreas. A planta, a vista 3D e a edição da foto da visita mostram uma hipótese de intervenção física, com conferência perto da entrada, separação de kits em conferência e liberados e passagem desobstruída. A apresentação também explicita a rotina de segurança e trabalha com dois cenários de retorno. Essas decisões detalham o piloto. O objetivo e o fluxo de controle da produção estão no [documento de requisitos do PCP](https://github.com/matheusmendes720/tw-automacao-hackathon/blob/c33a40305df9a42b582966b51d1be9709c1952b9/docs/solucao/requisitos-pcp.md).

A [aplicação React no repositório do hackathon](https://github.com/matheusmendes720/tw-automacao-hackathon/blob/c33a40305df9a42b582966b51d1be9709c1952b9/apps/pcp/README.md) demonstra a liberação pelo kit, a previsão da fila e a consulta a roteiros versionados por ordem. A demonstração visual do pitch explora páginas separadas por área, reposição, redução de capacidade e decisão de prazo com dados simulados. O piloto precisa validar papéis, persistência, prioridades da fila e regras de revisão com a equipe.

## Organização do posto e cultura de trabalho

- Usar o mapeamento do fluxo de valor (VSM) para observar o caminho do material e da informação, desde a abertura da ordem até os testes e a liberação. Registrar tempo em atividade e em espera por etapa.
- Aplicar 5S para separar o necessário, identificar endereços, limpar e padronizar o posto de kits. Combinar com os operadores a rotina para sustentar a organização.
- Adaptar a ideia de equipes abastecidas por kits do caso Volvo Uddevalla. Definir quem prepara, confirma e recebe o kit em cada passagem [1].
- Classificar insumos pela curva ABC com o valor de consumo do período, calculado pela quantidade consumida multiplicada pelo custo unitário. Registrar criticidade em separado, inclusive quando uma peça de baixo valor pode interromper a ordem.
- Incluir uma conversa no início do turno, escuta dos operadores e registro de desvios. Validar alcance, altura das bancadas e movimentação de cargas com os trabalhadores e os responsáveis por segurança e saúde no trabalho. Rever a proteção coletiva e orientar e acompanhar o uso de EPIs definidos conforme o risco [2][3].

As posições do posto e as marcações no piso são conceituais. Medidas, circulação, ergonomia e requisitos de segurança devem ser confirmados no local. Acompanhar descarte ligado ao retrabalho, esforço no posto e registro das decisões de prazo como indicadores ambientais, sociais e de governança do piloto.

## Contexto setorial e validação

No 3º trimestre de 2026, 26,2% das pequenas indústrias de transformação consultadas pela CNI apontaram falta ou alto custo de matéria-prima entre os principais problemas. Outros 23,7% citaram falta ou alto custo de mão de obra qualificada. Cada empresa podia indicar até três problemas, de modo que os grupos podem se sobrepor. Os números contextualizam as decisões sobre kit e capacidade. O piloto mede as esperas e os desvios de prazo na operação [4].

O pitch cita 2.227 unidades industriais em dois grupos adjacentes da PIA-Empresa de 2022. A soma abrange 1.155 unidades no grupo de motores, bombas, compressores e equipamentos de transmissão e 1.072 no grupo de equipamentos para distribuição e controle de energia elétrica. O recorte é uma referência de escala setorial [5].

1. Mapear uma ordem real, as responsabilidades por passagem e os riscos do posto. Obter uma linha de base para reação à falta, espera por insumos, retrabalho e prazo.
2. Testar o posto e a atualização da ordem com almoxarifado, montagem, planejamento e testes. Verificar o repasse do kit, a clareza das pendências e os ajustes de segurança.
3. Comparar ordens equivalentes. Medir tempo de reação, horas paradas por motivo, desvio entre prazo original e entrega e resultados de ergonomia e segurança. Ajustar o fluxo com a equipe antes de ampliar o piloto.

## Cenário financeiro ilustrativo

O investimento inicial estimado para **um posto piloto** é **R$ 5.400**. O orçamento considera R$ 2.900 para o posto e sua demarcação, R$ 2.080 para 32 horas de configuração e treinamento a R$ 65/h e R$ 420 para frete e imprevistos. A operação é estimada em R$ 240/mês. Preços de varejo servem como referência para o mobiliário, e a empresa deve cotar os itens e ajustes de segurança depois de avaliar o posto [6][7][8].

| Horas monetizadas a R$ 65/h | Saldo mensal após operação | Payback simples | ROI em 12 meses |
| --- | --- | --- | --- |
| 12 h/mês | R$ 540 | 10 meses | +20% |
| 8 h/mês | R$ 280 | 19,3 meses | −37,8% |

O saldo considera horas monetizadas multiplicadas por R$ 65, menos R$ 240 mensais. Payback é o investimento inicial dividido pelo saldo mensal. O ROI em 12 meses é o saldo de 12 meses menos o investimento inicial, dividido pelo investimento inicial. O ponto de equilíbrio anual fica em cerca de 11 horas monetizadas por mês. Só entra no retorno economia realizável com horas extras evitadas ou margem adicional comprovada, sem dupla contagem. O piloto precisa medir essa conversão.

## Fontes

Consultadas em 02/12/2026.

1. [Nilsson e Engström — princípios de aprendizagem e montagem na Volvo Uddevalla](https://research.chalmers.se/en/publication/549501).
2. [Ministério do Trabalho e Emprego — NR-6, Equipamento de Proteção Individual](https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-6-nr-6).
3. [Ministério do Trabalho e Emprego — NR-17, Ergonomia](https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-17-nr-17).
4. [CNI — Panorama da Pequena Indústria, julho a setembro de 2026, p. 4](https://static.portaldaindustria.com.br/media/filer_public/f6/75/f675854c-7297-489b-8321-146160d423ef/panorama_da_pequena_industria_jul-set2026.pdf#page=4).
5. [IBGE — PIA-Empresa 2022, tabela 4.1.1.2, grupos CNAE 28.1 e 27.3](https://anuario.ibge.gov.br/images/aeb/2024/s4/2_pdf/s4t1102.pdf#page=4).
6. [Loja do Mecânico — referência de bancada Marcon BM-I](https://www.lojadomecanico.com.br/produto/70111/11/440/bancada-multiuso-desmontavel-com-tampo-de-madeira-1500-x-600-marcon-bm-i).
7. [Loja do Mecânico — referência de estante Vonder VD 2057](https://www.lojadomecanico.com.br/produto/151178/11/440/estante-metalica-monta-carga-1950-x-1000-mm-vd-2057-vonder-6141002057).
8. [Magazine Luiza — referência de carrinho SATA ST95222B](https://www.magazineluiza.com.br/carro-para-ferramentas-aberto-c-3-bandejas-de-metal-st95222b-sata/p/jg5d427585/fs/fjgf/?seller_id=piatatem).
