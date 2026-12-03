# PAUTA — Suprimentos e Chão (protótipo mobile)

> Especificação de UX e de produto do **protótipo mobile** da PAUTA: o registo vivo
> da ordem de serviço visto do chão de fábrica e do gestor — a cadeia de etapas,
> o material reservado, o recurso de ensaio e o orçamento.
>
> Descreve o que **existe** em `prototypes/suprimentos/` (`index.html`, `app.css`,
> `app.js`, `graficos.js`, `data.js`, `gerar-data.mjs`). Onde o texto e o código
> divergem, o código manda. Não se descreve aqui nenhuma funcionalidade que o artefacto
> não tenha.

## TL;DR

- **O que é:** um cockpit **mobile** do ciclo da ordem de serviço, ligado aos operadores
  de chão. Quatro vistas: **Início** (panorama), **OS**, **Produtos**, **Cronograma**.
- **O que não é:** um ERP, um MES, nem uma emissão fiscal. A app **regista** o que foi
  emitido; não emite, não fala com o ERP e não recalcula tributo.
- **O topo do Início é o infográfico da cadeia:** catorze etapas, em três blocos, lidas por
  **três lentes** — Carga (quantas OS estão em cada etapa agora), Fila (em que estado
  estão essas ordens) e Horas (quanto consome cada etapa). Tocar num nó abre a etapa.
- **A navegação é por atalhos, não por varredura:** o botão **Atalhos** abre uma paleta
  (`Ctrl`/`Cmd`+K) que leva a qualquer vista, etapa, produto ou acção; e cada folha
  traz atalhos para as outras vistas — o cabeçalho e a barra ficam sempre visíveis.
- **Os números são desenhos:** o que se vê primeiro é a forma — anéis de compromisso e de
  ocupação, pilha do valor em jogo, tira da fila da bancada; o valor exacto fica escrito
  na legenda do desenho.
- **Um recurso, uma fila:** o ensaio é o único recurso partilhado. Quando a máquina em
  ensaio falha, **todas as OS que esperam validação ficam presas** — e a causa fica escrita.
- **A customização é o ouro do ensaio:** o produto abre o seu orçamento vivo; o motor com
  o dobro da potência muda o material, o tempo e a data — à vista, com cor, animação e alerta.
- **O 3D é o índice:** os seis produtos com as suas quatro camadas isométricas são a entrada
  do catálogo. Tocar num produto abre a sua ficha, as OS vivas desse modelo e o atalho para
  o checklist.
- **Offline-first absoluto:** um únicoirectório, zero `fetch`, zero CDN, zero
  `localStorage`, zero dependências. Abre-se por duplo clique ou por um servidor local.
- **Método e números separados:** o **método** (cadeia, roteiro, áreas, regras) vive em
  `app.js`, com a fonte citada; os **números** vêm de `docs/datasets/*.csv`, rotulados
  DEMO em todo o lado.
- **Espera entre áreas: 3 dias úteis — premissa, não medição.** O repositório diz
  `por medir` (E1–E4, `docs/knowledge-base/diagramas.html`). Aqui é declarado como
  premissa de demonstração, para a espera ficar visível.

---

## 1. O que é este artefacto

`prototypes/suprimentos/` é o **protótipo mobile do gerencial de suprimentos** da PAUTA:
a camada onde a ordem de serviço deixa de ser uma folha de cálculo e passa a ser um
registo com data, responsável e causa — legível por quem está no chão e por quem gere.

O alvo é um **telemóvel de 360–430 px na vertical**, usado em pé, com luvas e com a mão
ocupada. Daí as decisões: fundo escuro (leitura à distância e em ambiente com pouca luz),
um acento só, alvos de toque de 44 px, barra de navegação em baixo (alcance do polegar) e
uma acção por ecrã.

## 2. O problema que responde

| Sintoma | Como aparece hoje | O que a app devolve |
| --- | --- | --- |
| **A OS não tem estado** | a folha de trabalho tem colunas, não uma coluna de estado | catorze etapas com contagem, uma fila por etapa e a data de quem entregou |
| **Ninguém sabe onde está o material** | a reserva vive na cabeça do almoxarifeado | cada material com dono, data e a etapa que o consome |
| **O ensaio é um beco sem saída** | uma máquina reprova e a fábrica espera sem registo | o recurso é uma fila: a paragem prende quem vem a seguir, com a causa escrita |
| **A customização não se acumula** | a peça é redesenhada para cada cliente | o orçamento é vivo: a exigência do cliente muda o material, o tempo e a data |
| **A promessa não tem base** | a data sai de conversa | a data estimada sai do cronograma, separada da data prometida |

## 3. Mapa de navegação

Quatro vistas, uma barra inferior de quatro itens (`.nav`), sempre no mesmo sítio.

| VISTA | O que responde | Componentes |
| --- | --- | --- |
| **Início** | "Onde estou, o que está a travar-me e o que está a acontecer agora?" | infográfico da cadeia com três lentes, o pulso da operação (3 medidores + 4 fichas), a fila do recurso de ensaio |
| **OS** | "Que encomenda está em aberto e onde está cada uma?" | lista ordenada pela data estimada de fecho; a folha da OS abre a espinha, o orçamento, o checklist e o histórico |
| **Produtos** | "O que está a ser construído e com que especificação?" | índice dos seis produtos 3D; a folha do produto abre as quatro camadas, a configuração viva, as OS vivas do modelo e o atalho para o checklist |
| **Cronograma** | "Quando é que cada etapa acontece, e onde é que se espera?" | uma trilha por OS: o trabalho em barra, a espera em tracejado, a data prometida em linha clara |

## 4. Widget a widget

### 4.1 O infográfico da cadeia (o topo do Início)

Catorze etapas em três blocos — **Comercial e suprimentos** (OS, Orçamento, Ordem de
compra, Baixa de entrada e saída, Set fiscal), **Fabricação e montagem** (Estrutura,
Manifolds, Bombas e motores, Hidráulica, Elétrica, Acabamento) e **Ensaio, expedição e
fiscal** (Ensaio, Expedição, Nota fiscal).

A cadeia é um **mapa**, não uma tabela: por bloco, os nós percorrem-se com o dedo, ligados
por um tracejado. **Cada nó muda conforme a lente activa**: na lente *Carga* mostra as OS
em aberto; na lente *Fila* mostra a pilha de estados (concluídas, em curso, à espera,
travadas, a entrar) e escreve por extenso o estado que manda; na lente *Horas* mostra as
horas de referência, com a hidráulica e a eléctrica marcadas como paralelas. Tocar num nó
**abre a etapa como folha por cima da tela**. A cor nunca é o único canal — há sempre
código, nome e rótulo.

### 4.2 O pulso da operação (três medidores e quatro fichas)

Nove algarismos viram **desenhos**: o que se vê primeiro é a forma, e o número exacto fica
escrito na legenda do desenho.

| Desenho | O que mede | Como é calculado |
| --- | --- | --- |
| **Anel de compromisso** | promessa vs. estimativa | data estimada ≤ data prometida; a legenda diz quantas ordens com nota fechada estão em dia, quantas em atraso e a menor margem |
| **Anel de ocupação** | o gargalo | horas de bancada sobre as horas disponíveis na janela |
| **Pilha do valor em jogo** | o dinheiro exposto | soma do valor das OS abertas, por bloco da cadeia |
| **Ficha · insumos críticos** | o travão do material | SKU críticos com estoque abaixo do consumo |
| **Ficha · não conformidades** | a qualidade | apontamentos de retrabalho |
| **Ficha · checklist conferido** | o que o chão verificou | itens concluídos sobre itens totais |
| **Ficha · espera entre áreas** | a lacuna conhecida | média por OS — **por medir**, E1–E4 |

O anel e a pilha são SVG gerados em `graficos.js` (`window.GRAFICOS`), sem dependências e
sem rede; o protótipo tem uma alternativa simples desenhada em CSS caso esse ficheiro não
carregue — a informação nunca desaparece.

### 4.3 A fila do recurso de ensaio

O ensaio é **um** recurso. A tira mostra quem está a ser ensaiado e quem está preso, com
a barra de espera de cada ordem à vista.
A acção **«Marcar fuga no ensaio»** põe a bancada em reparo durante quatro dias úteis:
o cronograma é recalculado, as OS que chegam param à porta e a espera passa a ter causa.
**«Liberar o recurso»** desfaz. É a demonstração do ponto do dono: uma máquina defeituosa
segura todas as que esperam validação.

### 4.4 A folha da OS

A espinha das catorze etapas com estado e data; o **orçamento** (base e customizado, com
as linhas que mudam, o delta em material e em horas e o risco de escorrega da entrega); o
**checklist do operador**, uma linha por material e por conferência, com o botão de
reservar; e o **histórico**, append-only.

### 4.5 A folha do produto

O **carrossel isométrico** com as quatro camadas da figura (L0 como se entrega, L1 o que
se desmonta, L2 o que se comissiona, L3 a peça de desgaste), arrastável com o dedo e
com botões. A **configuração viva**: «Catálogo 15 kW» contra «Exigência do cliente:
30 kW» — o motor com o dobro da potência muda tubulação, mangotes e alimentação
elétrica; o total, as horas e a data estimada mudam à vista, as camadas afetadas ficam
marcadas a laranja e aparece o alerta de que a customização está fora do orçamento
aprovado. As **OS vivas** daquele modelo com a data de entrega, e o **atalho para o
checklist** filtrado pelo SKU.

### 4.6 O cronograma

Uma trilha por OS. O **trabalho** é barra sólida, com a cor do bloco; a **espera** é uma
faixa tracejada por baixo — entre áreas e pela bancada; a **data prometida** é uma linha
clara com marca; o **dia de referência** é a linha azul. A hierarquia é o ponto: o que se
executa por cima, o que se espera por baixo.

### 4.7 A navegação por atalhos

O botão **Atalhos** do cabeçalho abre a **paleta**: um campo de procura que leva a
qualquer vista, etapa, produto ou acção que mude o estado. Abre-se com `Ctrl`/`Cmd`+K,
navega-se com ↑ ↓, abre-se com `↵` e fecha-se com `esc`.

A folha de detalhe (etapa, OS ou produto) é um **painel por cima da tela** — o cabeçalho e
a barra de vistas ficam sempre visíveis — e traz no topo os atalhos para as outras vistas
(«Ver as ordens», «Cronograma», «Próxima etapa», «Fechar»). É a resposta ao problema da
navegação: mudar de vista nunca exige percorrer a tela toda.

### 4.8 O registo visual

Tema único escuro (grafite / aço / marfim) com um único acento laranja, **reservado ao
estado que exige acção**. Cantos arredondados em toda a parte (10 / 16 / 22 / 28 px),
superfícies com gradiente e um brilho interior, uma luz de fundo que respira
(`.luz`, animada e desligada com `prefers-reduced-motion`), cabeçalho e barra de vistas
flutuantes com vidro desfocado, e a folha de detalhe como painel sobreposto.

A cor nunca é o único canal: cada estado tem cor **e** texto **e** marca. Todos os alvos de
toque têm **44 px** e o foco é visível (`:focus-visible`).

O texto tem uma escala de três níveis — primário, secundário e nota — e cada cor de estado
existe em duas versões: a **saturada**, que marca a superfície e o ponto, e a **de texto**, mais
clara do mesmo matiz. Todo o texto lê acima de **4,5:1** sobre a superfície escura mais clara do
protótipo; o portão `scripts/validar-contraste.mjs` confere isso no CI, para a escala não voltar
a descer sem dar conta. Do lado claro, a figura que não carrega assenta em papel claro e leva
**tinta escura** (13,8:1) — o portão confere os dois lados da escala.

## 5. As regras de negócio que a interface espelha

| RS | Regra | Onde aparece |
| --- | --- | --- |
| RS-01 | a OS só entra na cadeia com a especificação do cliente registada | etapa OS |
| RS-02 | a customização é **proposta**, nunca herdada em silêncio | o orçamento muda por acção, com registo |
| RS-03 | uma peça reservada a uma OS não pode ser reservada a outra | o checklist marca a reserva com dono e data |
| RS-04 | o registo é *append-only* | o histórico da folha da OS |
| RS-05 | a data prometida só muda com revisão registada | a data prometida é lida, nunca escrita pelo protótipo |
| RS-06 | o recurso partilhado é uma fila, e o bloqueio tem causa | a fila do ensaio e o gráfico de espera |
| RS-07 | a espera entre áreas é declarada, não escondida | o KPI «espera entre áreas» e o tracejado do cronograma |
| RS-08 | a app não emite, não recalcula e não bloqueia | o rodapé e a vista de limites |

## 6. Os dados e as premissas

**Método** (em `app.js`, com a fonte citada):

| O quê | Onde está | O que traz |
| --- | --- | --- |
| O roteiro R1/R2 (8 etapas, áreas, materiais, passagens) | `apps/pcp/src/mockRouting.ts` | as horas de referência e o que cada etapa entrega |
| Os sete portões e o recurso partilhado como fila | `docs/knowledge-base/ciclo-os-logica.md` | a gramática do bloqueio com causa |
| A cadeia de valor de onze nós e o mapa por área | `docs/knowledge-base/diagramas.html` | a cadeia e os pontos de ruído |
| As seis figuras e as suas quatro camadas | `docs/pitch/anatomia-3d.md` | o índice de produtos e o carrossel |
| A bancada de ensaio (150 m³/h, 30 bar, reservatório) | `docs/pitch/anatomia-3d.md` `5 | o recurso partilhado, já declarado publicamente |

**Números** (em `data.js`, gerado de `docs/datasets/*.csv`): 24 ordens, 36 materiais,
30 tempos padrão, 40 apontamentos, 169 linhas de capacidade, 10 instalações. O dia de
referência é **05/01/2027**, derivado do conjunto.

**Premissas declaradas** (o que o protótipo inventa e porquê):

| Premissa | Valor | Porquê |
| --- | --- | --- |
| Espera entre áreas | 3 dias úteis | o repositório diz «por medir» (E1–E4); sem espera não há gargalo visível |
| Espera administrativa | 1 dia útil | o mesmo |
| Reparo da bancada | 4 dias úteis | faz a cascata aparecer com mais de uma OS presa |
| Preços de material | tabela sintética em `app.js` | o conjunto sintético não traz preços; são premissa, rotulada |
| Valor-hora | R$ 78,00/h | vem de `docs/datasets/dataset-catalog.md` |

## 7. O que este protótipo **não** decide

1. **A integração com o ERP.** Nenhuma tela depende dela; se existir um dia, é leitura.
2. **A emissão de nota fiscal.** A app regista o que foi emitido; não emite.
3. **O modelo de dados normalizado.** Ordem, etapa, material e portão aparecem como registos.
4. **O planeamento de capacidade.** O PCP já o tem (`apps/pcp/`); aqui o prazo é herdado.
5. **A escala.** Vinte e quatro OS, catorze etapas, seis produtos.
6. **A medição da espera.** O número de 3 dias é premissa; a medição continua por fazer.

## 8. Como se abre

**Sem build, sem rede.** Com duplo clique em `prototypes/suprimentos/index.html`, ou
servido por qualquer servidor estático a partir da raiz do repositório (as figuras 3D
vivem em `docs/pitch/anatomia/shots/`, por isso a raiz do repositório é a raiz do
servidor).

**No telefone, instala-se como uma app.** O manifesto (`manifest.webmanifest`) declara o
ecrã em `standalone`: no Android, «adicionar ao ecrã principal» cria o ícone **PA** e a app
abre sem a barra do browser; no iOS, «partilhar → adicionar ao ecrã principal` faz o mesmo.
A cor da barra do sistema é a do tema (`#0b0f14`) e os ícones são do próprio registo visual.

**No site publicado, as figuras vêm de outro sítio — e a app sabe onde.** O manifesto
publica a app em `/suprimentos/` e as figuras do caderno em `/anatomia/shots/`; o caminho
resolve-se em runtime, com a segunda hipótese a entrar quando a primeira falha (é o próprio
browser a fazer o pedido: sem `fetch`, sem rede). Se nenhuma carregar, a figura dá lugar
a uma caixa com o nome do produto, em tinta escura sobre papel claro.

```bash
node prototypes/suprimentos/gerar-data.mjs      # regenera data.js a partir dos CSV
node --check prototypes/suprimentos/app.js       # o motor faz parse
node --check prototypes/suprimentos/graficos.js  # os desenhos em SVG fazem parse
```

## 9. Portões de qualidade

O CI corre `.github/workflows/validate-suprimentos.yml`, que falha se:

- faltar algum dos ficheiros da peça (incluindo `graficos.js`);
- o protótipo não ter o botão de atalhos, a paleta ou as três lentes do infográfico;
- o alvo de toque mínimo (44 px) ou o movimento reduzido deixarem de estar definidos;
- o protótipo **referenciar qualquer recurso externo** (a autossuficiência é o primeiro
  requisito: o chão de fábrica não tem rede garantida);
- o JavaScript não fizer parse;
- `data.js` não corresponder aos CSV;
- os dados não estiverem rotulados como sintéticos;
- o texto levar identificadores do cliente ou caracteres corrompidos (CJK/cirílico);
- o rodapé não declarar que os dados são sintéticos.

## Sources

1. `apps/pcp/src/mockRouting.ts` — roteiro R1/R2: etapas, áreas, materiais, passagens.
2. `docs/knowledge-base/ciclo-os-logica.md` — os sete portões; o recurso partilhado como fila; a regra de autonomia.
3. `docs/knowledge-base/diagramas.html` — cadeia de valor, mapa de processo por área, árvore de causas, curva de capacidade.
4. `docs/datasets/dataset-catalog.md` — dicionário dos seis CSV sintéticos.
5. `docs/pitch/anatomia-3d.md` — as seis figuras, as quatro camadas e a bancada de ensaio.
6. `docs/knowledge-base/artifact-design-system.md` — tokens, componentes e estados.
7. `prototypes/plano/product.md` — a convenção da peça: método separado de número.
