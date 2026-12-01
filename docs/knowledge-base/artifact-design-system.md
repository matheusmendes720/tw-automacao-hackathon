# Sistema de Design de Artefactos — PAUTA

## TL;DR

Template genérico para qualquer produto de dados derivado do PAUTA: princípios, componentes reutilizáveis, padrões de interação e templates prontos para copiar. Tudo offline-first, zero dependências externas, mobile-first. O mesmo sistema pode gerar dashboards, formulários, relatórios e alertas sem reconstruir cada vez.

## 1. Princípios

1. **Offline-first absoluto** — tudo roda em HTML local ou React com dados mock/in-memory. Nenhum fetch a servidores externos.
2. **Mobile-first grid** — layout adapta-se a telas de 360px (celular) até 1920px (desktop). breakpoints: `sm: 640px`, `md: 768px`, `lg: 1024px`.
3. **Componentes = funções puras** — UI é função dos dados (`UI = f(data, state)`). Sem estado implícito no componente.
4. **Acessibilidade nativa** — `role="status"`, `aria-live`, `tabindex` explícitos, contraste mínimo AA (4.5:1).
5. **Dados → Visual com contrato claro** — toda tabela/gráfico segue specs de coluna, tipo e formato. Sem surpresas visuais.
6. **Zero dependências de runtime** — shadcn/ui + Tailwind v4 via Vite build. Em HTML puro, CSS inline + vanilla JS.

## 2. Componentes Reutilizáveis

### 2.1 Layout base

```
┌─────────────────────────────────────────────┐
│ HEADER                                      │
│  [logo]  Produto de Dados    [badge status] │
├─────────────────────────────────────────────┤
│ MAIN         │ SIDEBAR                     │
│              │                             │
│ ┌──────────┐ │ Ações                       │
│ │ Card 1   │ │ • Exportar                  │
│ ├──────────┤ │ • Filtrar                   │
│ │ Card 2   │ │ • Refresh                   │
│ ├──────────┤ │                             │
│ │ Table/   │ Contexto                    │
│ │ Chart    │ • Data referência             │
│ └──────────┘ • Último refresh              │
├─────────────────────────────────────────────┤
│ FOOTER  │ v1.0 · Mock data DEMO · Offline  │
└─────────────────────────────────────────────┘
```

CSS tokens:

```css
:root {
  --bg-primary: oklch(0.98 0.01 264);
  --fg-primary: oklch(0.2 0.02 264);
  --border: oklch(0.85 0.01 264);
  --accent-1: oklch(0.55 0.2 250);
  --success: oklch(0.6 0.18 150);
  --warning: oklch(0.7 0.18 85);
  --error: oklch(0.55 0.25 25);
}
```

### 2.2 Data table spec

| Coluna | Tipo | Largura mínima | Alinhamento | Formatador | Exemplo |
|---|---|---|---|---|---|
| ID | string | 10ch | left | mono-font | `OS-001` |
| Equipamento | string | 16ch | left | normal | `Skid M-02` |
| Modelo | string | 8ch | center | normal | `M-02` |
| Status | enum | auto | center | Badge component | `● scheduled` |
| Horas restantes | number | 8ch | right | `n.n` (1 decimal) | `34.5 h` |
| Data estimada | date | 12ch | right | `dd/mm/yyyy` | `05/01/2027` |
| Kit confirmado | boolean | auto | center | ✓ / ✗ | `✓` |
| Ações | button | auto | right | Ícones lucide-react | `[Confirmar]` |

### 2.3 Card de ordem

```html
<!-- Estrutura conceitual -->
<Card>
  <CardHeader class="flex justify-between items-start">
    <div>
      <CardTitle>OS-001 · Skid M-02</CardTitle>
      <CardDescription>Modelo R0 · 34.5 horas restantes</CardDescription>
    </div>
    <Badge variant={computedStatus}>scheduled</Badge>
  </CardHeader>
  <CardContent>
    <dl>
      <dt>Data estimada:</dt>
      <dd><time datetime="2027-01-05">05/01/2027</time></dd>
      <dt>Kit:</dt>
      <dd class="text-success">Confirmado</dd>
    </dl>
  </CardContent>
  <CardFooter>
    <Button variant="outline" disabled={kitConfirmed}>Recalcular Prazo</Button>
    <Button variant="default">Ver Detalhes</Button>
  </CardFooter>
</Card>
```

### 2.4 Badge de status

| Status | Variant | Cor (oklch) | Uso |
|---|---|---|---|
| `scheduled` | default | `--accent-1` | Dentro da janela |
| `waiting-for-kit` | outline | `--warning` | Kit pendente |
| `outside-window` | destructive | `--error` | Fora da capacidade |
| `completed` | secondary | `--success` | Entrega confirmada |
| `at-risk` | outline + pulse animation | `--warning` | Entrega amanhã |

## 3. Padrões de Interação

### 3.1 Confirmar ação → feedback imediato

```tsx
// Sempre exibir role="status" após mudança
<Button onClick={confirmKit}>
  Confirmar Kit
</Button>
<div role="status" aria-live="polite">
  OS-001 kit confirmado. Prazo recalculado: 05/01/2027
</div>
```

### 3.2 Alterar dado → confirmação visual

Não usar modal (custo cognitivo alto em mobile). Usar toast/nudge inline:

```tsx
// Antes da alteração: highlight na linha
<tr className="ring-2 ring-accent-1">
// Após confirmação: fade out do highlight
<tr className="transition-all duration-300">
```

### 3.3 Erro → inline error + suggestion

```tsx
{error && (
  <div role="alert" className="border-l-2 border-error pl-3 py-1">
    <p className="font-medium">Capacidade insuficiente</p>
    <p className="text-sm text-muted-foreground">
      OS-004 não cabe na janela atual. Adicione capacidade em 07/01?
    </p>
  </div>
)}
```

### 3.4 Loading skeleton → placeholder

Para quando dados forem carregados de arquivo (não localStorage):

```tsx
<Skeleton className="h-4 w-32" />
<Skeleton className="h-10 w-full rounded-md" />
```

## 4. Templates para Novos Artefactos

### 4.1 Dashboard template

- Header com título + badge de estado (mock/real/offline)
- Grid principal de cards por métrica KPI
- Tabela tabular abaixo com filtros por coluna
- Sidebar direita: ações contextuais + histórico de mudanças
- Footer: versão + nota "DEMO" + timestamp último refresh

### 4.2 Formulário template

- Campos organizados em fieldset por grupo lógico
- Labels acima do input (mobile-friendly)
- Validação em tempo real (Zod sync) com erros inline
- Botão submit desabilitado até válido
- Feedback de sucesso via role="status" (não redirecionamento)

### 4.3 Relatório template

- Título + data de geração + fonte dos dados
- Seções com H2 numeradas
- Tabelas seguindo data table spec
- Gráficos em SVG inline (se aplicável)
- Nota de rodapé sobre mock data e limitações

### 4.4 Alerta/banner template

```html
<Banner variant={level}> {/* level: info | warning | error */}
  <BannerTitle>Título curto e acionável</BannerTitle>
  <BannerDescription>Detalhes do que aconteceu + o que fazer</BannerDescription>
  <BannerAction>Botão para ação imediata</BannerAction>
</Banner>
```

## 5. Regras de Tipografia

| Nível | Tamanho | Peso | Uso |
|---|---|---|---|
| H1 | 24px | 700 | Página/título principal |
| H2 | 20px | 600 | Seção de dashboard/relatório |
| H3 | 16px | 600 | Subseção/card título |
| Body | 14px | 400 | Texto corrido |
| Caption | 12px | 400 muted | Legendas, footers, timestamps |
| Mono | 12px | 400 mono | IDs, códigos, dados técnicos |

## 6. Responsividade

| Breakpoint | Largura | Comportamento |
|---|---|---|
| Mobile | < 640px | Layout single column, sidebar colapsa para bottom |
| Tablet | 640-1024px | Grid 2 cols, sidebar reduzida |
| Desktop | > 1024px | Grid 3 cols, sidebar expandida |

Tudo testável em browser devtools com viewport 360px × 640px mínimo.
