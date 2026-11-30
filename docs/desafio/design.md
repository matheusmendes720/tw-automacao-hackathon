# Plano de design — artefacto do desafio (método `effective-html`)

> Ordem deliberada: **brief → estados → dados → só depois direção visual**
> (`plannotator/effective-html`, `examples/release-readiness/README.md`:
> *"Replace the brief, labels, data, and state model before changing the visual direction"*).
> Este ficheiro é o plano de design, escrito **antes** do HTML, como manda
> `design-artifact/SKILL.md`.
>
> **Estado:** reconciliado com o artefacto construído em 30/11/2026. As diferenças entre o plano
> original e o que foi construído estão assinaladas em §8 — não são erros do plano, são decisões
> tomadas durante a construção, e ficam registadas para não se perderem.

## 1. Leitura do brief (as cinco coisas, `skills/html/SKILL.md`)

| | |
|---|---|
| **Audiência e job** | A banca da TW/SENAI (5 membros) e o mentor da TW. Devem **sair a crer** que a solução dá data de entrega a quem hoje não dá — e que cabe num orçamento de ME. |
| **Forma** | **Protótipo interactivo** (não wireframe, não deck): o registo "effective" que ganha o critério IV (pitch) é um artefacto que se mexe. Complementado por um resumo da solução em linguagem de negócio (`docs/solucao/resumo-solucao.md`). |
| **Registo** | *Workmanlike* — plano, brief, demo (`design-artifact/SKILL.md`). Sem hero teatral. A sofisticação está no rigor, não no efeito. |
| **Fidelidade** | Baixa na forma (sem gradientes, sem sombras, divisórias em linha de cota), **alta no conteúdo**: todos os números são reais ou marcados como `[estimativa]`. |
| **Interação** | Uma acção carregante: **mudar a alocação de mão de obra e ver a data de entrega mexer**. É literalmente o problema declarado pela TW. |

## 2. Direcção visual — e porque não é outra vez o mesmo

O panorama público (`docs/panorama/panorama.html` no repo público) é um **painel de operação noturno**
(grafite azulado, ciano, LEDs de estado). Este artefacto tem de ser **outra coisa**: é a **folha de
trabalho da oficina**, vista à luz do dia.

- **Assinatura do sujeito:** as fotografias do desafio mostram skids **pintados de vermelho** com
  quadro de comando, tubulação e instrumentos. O vermelho do skid é a cor que vem do assunto — não
  um acento escolhido de catálogo.
- **Motivo dominante:** a **linha de cota** (dimension line) do desenho técnico — é a régua que
  mede a obra. Na interface, a linha de cota **é** o eixo de datas: a encomenda à esquerda, a data
  prometida à direita, e o atraso aparece como uma cota que ultrapassa o prazo.

### Tokens (4–6 cores com nome, `design-artifact/SKILL.md`)

| Token | Claro | Escuro | Nome | Papel |
|---|---|---|---|---|
| `--ficha` | `#F1EFE9` | `#16181A` | papel da ficha | fundo |
| `--traco` | `#23262A` | `#E7E5DF` | grafite | texto principal |
| `--apagado` | `#63686C` | `#9BA1A6` | grafite secundário | texto secundário, etiquetas |
| `--skid` | `#B03A2B` | `#E05A45` | vermelho do skid | acento único, foco, marca de data |
| `--alerta` | `#8A5F12` | `#DFA64A` | âmbar de obra | risco, atraso |
| `--feito` | `#3D7550` | `#63B07F` | verde de quadro ligado | conforme, livre |

Neutros **tingidos** para o acento — o papel não é cinzento morto, é papel de ficha. **O acento
vermelho vive sozinho**: estados (alerta, feito) têm cor própria e não contam como acento.

Todos os tokens passam WCAG AA (≥ 4,5:1) nos dois temas, medido — ver `docs/prototipo/validation.md`.
Os valores de `--apagado` e `--alerta` no tema claro foram escurecidos **depois** da medição de
contraste: a primeira versão dava 4,17 e 3,46.

### Tipografia (dois papéis em conversa, sem CDN)

- **Display / numeração:** `Bahnschrift` (DIN do Windows) — a letra de placa de equipamento
  industrial e de etiqueta de quadro. Sem webfont, sem rede.
- **Corpo:** `system-ui` / Segoe UI — para o texto corrido de instrução de trabalho.
- **Utilitário/dado:** `ui-monospace` (Consolas/Cascadia) para tempos, horas-homem, códigos de OS.
  `font-variant-numeric: tabular-nums` em colunas de números.

### Layout (a ideia organizadora, numa frase)

**Uma folha de ordem de serviço, lida da esquerda para a direita como a obra viaja:**
encomendas em aberto → prazo e capacidade → roteiro da encomenda e custo; com uma **faixa de estado
persistente em cima** que carrega a saúde do atelier (capacidade, demanda, folga, data da OS
seleccionada) e um **pé de prova** que diz o que é medido e o que é estimativa.

Sem cards redondos com barra de acento (anti-padrão explícito): as divisórias são **linhas de cota**,
como num desenho.

## 3. Estados a modelar

O registo completo, com gatilho e resultado medido, está em `docs/prototipo/states.md`. O plano
original previa cinco estados; a construção acrescentou um sexto — a confirmação de kit — porque o
poka-yoke é o mecanismo que distingue a proposta de um quadro de Excel.

| Estado | Gatilho | Resultado visível |
|---|---|---|
| Sem data | Encomenda sem kit confirmado | "sem data"; a cota não desenha prazo |
| Com data | Encomenda com kit, seleccionada | Cota com data prometida e custo |
| Mão de obra desviada | Alocação a outro serviço | Capacidade desce; a data escorrega; etiqueta "Em risco" |
| Kit confirmado (poka-yoke) | Confirmação de kit com capacidade curta | Demanda excede a janela: "sem data fiável" |
| Após padronização | Ficha de modelo R1 | Tempos caem; a data melhora face à promessa inicial |
| Limite do protótipo | Botão | Diálogo que separa o método real dos números estimados |

## 4. O que este artefacto **não** é (non-goals)

Não é ERP, não é MES, não é SCADA, não substitui o CAD nem o sistema de compras da TW, não integra
nada, não promete meta de produção sem medir. A fronteira é **escrita dentro do artefacto**
(botão "Limite do protótipo"), não num README que ninguém lê no demoday.

## 5. O modelo de cálculo (o coração do artefacto)

O protótipo não desenha a promessa — **calcula-a**, e usa a mesma razão que a peça usa:

```
horas-homem da encomenda = (minutos de relógio do roteiro x 2 pessoas) / 60
capacidade por dia       = montadores x 8 h x 0,85 (folga de setup e espera de material)
capacidade da janela     = 5 dias úteis x capacidade por dia
data prometida            = simulação FIFO dia a dia, na ordem de entrada da fila
```

Três decisões que valem a pena nomear:

1. **As horas-homem derivam do roteiro**, não estão escritas à mão — a conta da peça e a conta do
   prazo não podem divergir.
2. **O poka-yoke é mecânico:** encomenda sem kit completo não entra na fila, não consome
   capacidade e não promete data.
3. **O risco é comparativo:** "em risco" significa *a data escorregou face à promessa inicial*
   (equipa completa, ficha R0) — não um índice arbitrário.

## 6. Critérios de aceitação

Foram verificados com medição real em browser (Chrome via Playwright, 30/11/2026). Resultado,
evidência e capturas em `docs/prototipo/validation.md`.

| # | Critério | Resultado |
|---|---|---|
| 1 | Ficheiro único, sem rede (0 referências externas, 0 `<link>`/`<script src>`) | **PASS** |
| 2 | CSS e JS inline; abre sem build e sem rede | **PASS** |
| 3 | Tokens em `:root`, 6 cores com nome, **zero hex solto** fora dos tokens | **PASS** (24 hex, todos nas linhas 16–44) |
| 4 | Zero IDs duplicados, zero refs ARIA partidas, zero botões sem nome acessível | **PASS** |
| 5 | `:focus-visible` visível; skip-link funcional; `prefers-reduced-motion` respeitado | **PASS** |
| 6 | Zero overflow horizontal a 1440×1000 e a 390×844; zero erros de consola | **PASS** |
| 7 | **Cada** estado do `states.md` é alcançável no artefacto | **PASS** (6/6) |
| 8 | Todo o accionador tem efeito verificável; **zero botões mortos** | **PASS** |
| 9 | A fronteira do protótipo está escrita no artefacto | **PASS** |
| 10 | Nenhum número aparece sem estar marcado como **[estimativa]** ou com fonte | **PASS** |

## 7. O que este artefacto **não** é (reiterado porque é o erro mais fácil de cometer)

Um plano que finge ser plataforma perde o critério V. Um método com folha real, cronómetro e números
medidos ganha. A fronteira está escrita dentro do artefacto — e o botão "Limite do protótipo" faz
exactamente isso: separa **o que é real** (o método) **do que não é real** (os números).

## 8. Deriva entre o plano e a construção (registo honesto)

| # | Planeado | Construído | Porquê |
|---|---|---|---|
| 1 | Tokens `--ficha #F2F0EB`, `--traco #2A2C2E`, `--apagado #6E7276`, `--skid #B33A2B`, `--alerta #B07A18`, `--feito #3F7A54` | `#F1EFE9`, `#23262A`, `#63686C`, `#B03A2B`, `#8A5F12`, `#3D7550` | `--apagado` e `--alerta` escurecidos depois da medição de contraste (ficavam abaixo de AA). O resto afinou-se ao médio de 2 passos. |
| 2 | 5 estados | 6 estados (entrou o poka-yoke do kit) | O poka-yoke é o que distingue a proposta de uma folha de cálculo; sem estado não se demonstra. |
| 3 | Janela de 8 dias úteis | Janela de **5 dias úteis** (01, 02, 03, 04 e 07/12) | 8 dias era uma grade esquisita em ecrã estreito e não correspondia a uma semana de oficina. 05 e 06/12 são fim de semana e ficam fora. |
| 4 | Carga vs. capacidade com folga de 15% | Consistente entre medidor e linha de cota | Na primeira versão a cota contava 108,8 h e o medidor 80 h. Agora ambos vêm de `5 dias x montadores x 8 h x 0,85`. |
| 5 | Fluxo de quatro passos | Três colunas (encomendas · prazo e capacidade · roteiro) | Três colunas cabem em 1440 sem espremer e leem-se da esquerda para a direita como a obra. |

