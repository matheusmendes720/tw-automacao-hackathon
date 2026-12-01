# PRODUCT.md — UX & Design Tokens do Protótipo PAUTA

## TL;DR

Especificação de UX e design tokens do protótipo `docs/artifacts/produto-pauta.html`. Registro de "decision cockpit": um painel offline de recursos, decisão gerencial e logística entre estoque e SLA de instalação. Tokens expostos como custom properties em `:root` (oklch), tema duplo claro/escuro, tipografia tabular para dados, sem estética genérica de IA.

## 1. Design tokens (`:root`)

```css
:root {
  --paper:        oklch(0.985 0.006 240);   /* fundo */
  --surface:      oklch(0.965 0.008 240);   /* cards */
  --surface-2:    oklch(0.94 0.01 240);     /* hover / barra */
  --ink:          oklch(0.24 0.02 250);     /* texto principal */
  --ink-soft:     oklch(0.45 0.02 250);     /* texto secundário */
  --line:         oklch(0.86 0.012 250);    /* borda leve */
  --line-strong:  oklch(0.7 0.02 250);      /* borda forte */

  --accent:       oklch(0.52 0.15 245);     /* azul blueprint / ação */
  --accent-ink:   oklch(0.995 0.002 250);   /* texto sobre accent */
  --accent-soft:  oklch(0.92 0.03 245);     /* fundo callout */

  --ok:           oklch(0.58 0.15 150);     /* segurança verde */
  --warn:         oklch(0.66 0.16 75);      /* segurança âmbar */
  --danger:       oklch(0.55 0.21 25);      /* segurança vermelho */
  /* + variantes *-soft para fundos */

  --mono: ui-monospace, "Cascadia Code", Consolas, monospace;
  --sans: "Segoe UI", system-ui, Arial, sans-serif;
  --cond: "Arial Narrow", "Segoe UI Condensed", sans-serif;

  --measure: 68ch;         /* cap de largura de leitura */
  --radius: 6px;
}
```

### 1.1 Registro semântico

| Token | Papel | Uso canônico |
|---|---|---|
| `--accent` | ação/estado primário | botões primários, aba ativa, marca, focos |
| `--ok` / `--warn` / `--danger` | semântica de segurança industrial | status de ordem, medidor de capacidade, alertas, stripes |
| `--mono` | dados tabulares | valores, IDs, timestamps, h-h |
| `--cond` | títulos e labels condensados | H1/H2, kickers, botões, abas |
| `--sans` | corpo | texto corrido |

### 1.2 Tema duplo

Três vias, nessa ordem de precedência:
1. `:root[data-theme="dark"]` — escuro explícito.
2. `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }` — escuro por sistema quando o usuário não forçou claro.
3. `data-theme="light"` padrão no HTML.

O atributo vence a media query nas duas direções (forçar claro em SO escuro, e vice-versa).

## 2. Princípios de UX

1. **Offline-first absoluto** — um único HTML, CSS inline, JS vanilla. Zero rede, zero dependência de runtime.
2. **UI = f(data, state)** — componentes são funções puras dos dados (ordens, capacidade).
3. **Acessibilidade nativa** — `role="tablist"/"tab"/"tabpanel"`, `aria-selected`, `aria-live` em feedback de ação, `:focus-visible`.
4. **tabular-nums** para todo valor numérico — nada de números "pulando" em colunas.
5. **Mobile-first** — grid `auto-fit minmax` colapsa para coluna única; tabelas em `.scroll`; breakpoint 640px.
6. **Sem clichê de IA** — sem gradientes roxos, sem Inter, sem cantos ultra-arredondados, sem serif creme/terracota.

## 3. Navegação por abas

```
Visão geral · Ordens · Capacidade · Estoque · Instalação · A jornada
```

- Aba ativa: fundo `--accent` + texto `--accent-ink`.
- Badge numérico quente (`.hot`) em Estoque sinaliza itens críticos (ex.: 3).
- Abas são sticky sob o masthead em mobile (scroll horizontal).

## 4. Widgets interativos (spec)

### 4.1 Toggle poka-yoke de kit (Ordens)
- Componente `.confirm` com `<input type=checkbox>` + `.track` (switch visual).
- Estado `data-ok="true"` muda borda/fundo para `--ok`/`--ok-soft`.
- Ao alternar: aplica RN-01 (kit pendente → `waiting-for-kit`, fora da fila; confirmado → `scheduled`, data recalculada).
- Feedback via `role="status"` `aria-live="polite"`.

### 4.2 Medidor de capacidade (Capacidade)
- Barra `.meter` com `.fill` colorida por limiar: `>=100%` vermelho, `>=85%` âmbar, senão verde.
- Botões `-6/-2/reset/+2/+6` simulam contração/expansão de capacidade.
- Objetivo: demonstrar o custo de aceitar um pedido sem folga.

### 4.3 Checklist de expedição (Instalação)
- Toggle confirma a etapa 9 (Expedition): entrega + livro de garantia.
- Timeline de 5 passos colore os passos concluídos.

### 4.4 Tema claro/escuro
- Botão "tema" no masthead; persiste em `localStorage` (com try/catch).

## 5. Componentes reutilizáveis

| Componente | Classe | Props/estados |
|---|---|---|
| Card | `.card` | `h3`, `.kicker` opcional |
| KPI | `.card.kpi` | `.value` + `.unit` + `.label` + `.delta.up/.down/.flat` |
| Pill de status | `.pill.{scheduled,waiting,outside,done,risk}` | ponto colorido via `::before` |
| Medidor | `.meter > .bar > .fill` | largura em `%`, cor por limiar |
| Severity stripe | `.stripe > span.{s-ok,s-warn,s-danger}` | flex proporcional |
| Callout | `.callout.{warn,danger}` | borda esquerda 3px + fundo soft |
| Timeline | `ul.timeline > li` | marcador `::before`, estados `.danger/.warn/.ok` |

## 6. Regras de negócio espelhadas na UI

| RN | Regra | Onde aparece no protótipo |
|---|---|---|
| RN-01 | kit pendente = fora da fila | toggle kit na aba Ordens |
| RN-02 | FIFO puro | composição da fila no dashboard |
| RN-03 | fora da janela de capacidade | status `outside-window` + medidor 100% |
| RN-08 | prometida vs estimada | data prometida recalcula ao confirmar kit |

## 7. Estados de status do dashboard

| Status | Cor | Critério |
|---|---|---|
| `scheduled` | accent | dentro da janela |
| `waiting-for-kit` | warn | kit incompleto (RN-01) |
| `outside-window` | danger | sem capacidade até a entrega prometida |
| `completed` | ok | entrega + garantia fechadas |
| `at-risk` | warn + pulse | entrega amanhã |

## 8. Divergência pendente (não resolvida no protótipo)

Capacidade mock 48 h-h ≠ 68 h-h do brief. Exposta como callout na aba Capacidade. Resolver com cronometragem real (camada L2), não por adivinhação de código.

## 9. Conformidade

- Dados 100% sintéticos, rotulados `demo`.
- Sem conteúdo do brief confidencial (edital 5.1.f).
- Sem fetch a servidor; persistência limitada a `localStorage` com try/catch.