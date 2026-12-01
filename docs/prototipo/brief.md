# Brief do artefacto — PAUTA (Pauta de Produção e Prazos)

> Método `effective-html` (`plannotator/effective-html`). Este é o brief **do artefacto**,
> não o brief do desafio: o brief da TW está em `o brief do desafio (retirado do repositorio)`.
> Ficheiro de referência: `prototipo.html` (raiz do repo).

## 1. As cinco coisas (`skills/html/SKILL.md`)

| | |
|---|---|
| **Audiência e job** | A banca do GP SENAI (5 membros), o mentor da TW e os sócios da TW. Devem sair a crer que **uma folha resolve a falta de data de entrega** — e que cabe num orçamento de microempresa. |
| **Forma** | **Protótipo interactivo** autossuficiente (um ficheiro HTML, sem rede). Não é wireframe nem deck: o registo que ganha o critério IV (apresentação) é um artefacto que se mexe. |
| **Registo** | *Workmanlike* — a folha de trabalho de uma oficina, vista à luz do dia. Sem hero teatral; a sofisticação está no rigor, não no efeito. |
| **Fidelidade** | Baixa na forma (sem sombras, sem gradientes, divisórias em linha de cota), **alta no conteúdo**: todos os números são reais ou marcados `[estimativa]`. |
| **Interação** | Uma acção carregante: **mudar a alocação da mão de obra e ver a data de entrega mexer**. É literalmente o problema declarado pela TW. |

## 2. Assinatura do sujeito

As fotografias do desafio mostram **skids pintados de vermelho** com quadro de comando,
tubulação e instrumentos. O vermelho do skid é a cor que vem do assunto — não é um acento
escolhido de catálogo. O motivo dominante é a **linha de cota** do desenho técnico: é a régua
que mede a obra, e na interface a linha de cota **é** o eixo de datas.

Contraste com o panorama público (`o painel de operacao noturno (retirado do repositorio)` no repo público), que é um
painel de operação noturno: este artefacto tem de ser **outra coisa**.

## 3. Tokens (`design-artifact/SKILL.md`)

| Token | Claro | Escuro | Nome | Contraste medido |
|---|---|---|---|---|
| `--ficha` | `#F1EFE9` | `#16181A` | papel da ficha | fundo |
| `--traco` | `#23262A` | `#E7E5DF` | grafite | 13,21 / 14,13 |
| `--apagado` | `#63686C` | `#9BA1A6` | grafite secundário | 4,90 / 6,82 |
| `--skid` | `#B03A2B` | `#E05A45` | vermelho do skid (acento único) | 5,24 / 4,85 |
| `--alerta` | `#8A5F12` | `#DFA64A` | âmbar de obra | 4,90 / 8,21 |
| `--feito` | `#3D7550` | `#63B07F` | verde de quadro ligado | 4,73 / 6,82 |

Todos ≥ 4,5:1 (WCAG AA) para texto normal, nos dois temas — medido em `validation.md`.
O acento vermelho vive sozinho: os estados (alerta, feito) têm cor própria e não contam como acento.

## 4. Tipografia

- **Display / numeração:** `Bahnschrift` (a letra de placa de equipamento industrial e de etiqueta
  de quadro). Sem webfont, sem CDN — fallback `system-ui`.
- **Corpo:** `system-ui` / Segoe UI — texto de instrução de trabalho.
- **Utilitário/dado:** `ui-monospace` (Consolas/Cascadia) para tempos, horas-homem e códigos de OS.
  `font-variant-numeric: tabular-nums` nas colunas de números.

## 5. Modelo de cálculo (o coração do artefacto)

O protótipo não desenha a promessa — **calcula-a**, e a raciocínio é a mesma que a peça usa.

```
horas-homem da encomenda = (minutos de relógio do roteiro x 2 pessoas) / 60
capacidade por dia       = montadores x 8 h x 0,85 (folga de setup e espera de material)
capacidade da janela     = 5 dias úteis x capacidade por dia
data prometida            = simulação FIFO dia a dia, na ordem de entrada da fila
```

Três decisões de modelo que valem a pena nomear:

1. **As horas-homem derivam do roteiro**, não estão escritas à mão. A conta da peça e a conta do
   prazo não podem divergir — se divergissem, o artefacto mentiria sozinho.
2. **O poka-yoke é mecânico, não decorativo:** encomenda sem kit completo não entra na fila, não
   consome capacidade e não promete data.
3. **O risco é comparativo:** "em risco" significa *a data escorregou face à promessa inicial*
   (equipa completa, ficha R0) — não um índice arbitrário.

## 6. O que este artefacto **não** é

Não é ERP, não é MES, não é SCADA, não substitui o CAD nem o sistema de compras da TW, não integra
nada, não promete meta de produção sem tempo medido. A fronteira está **escrita dentro do
artefacto** (botão "Limite do protótipo"), não num README que ninguém lê no demoday.

## 7. Critérios de aceitação

Verificados com medição real em browser (Chrome via Playwright, 30/11/2026). Resultado em
`validation.md`. Em resumo: ficheiro único sem rede, tokens sem hex solto, zero IDs duplicados,
zero ARIA partido, foco visível, zero overflow horizontal a 1440×1000 e a 390×844, zero erro de
consola, tema nos dois sentidos, contraste AA, e **cada estado do `states.md` alcançável**.
