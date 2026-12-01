# Validação do artefacto — PAUTA

> Método `effective-html`: um artefacto só está entregue depois de **medido** num browser.
> Tudo abaixo foi executado, não suposto. Data: **30/11/2026**.
>
> **Ambiente:** Windows 11 (build 26300), Chrome instalado no sistema (canal `chrome`) conduzido
> por Playwright 1.64.1 sobre Node 24.19.0. O ficheiro foi servido por HTTP local
> (`127.0.0.1`) para a corrida do browser — o artefacto **não tem** dependência de rede: o
> servidor só servia o ficheiro local. Verificação de auto-suficiência abaixo (§1).

---

## 1. Auto-suficiência

| Verificação | Método | Resultado |
|---|---|---|
| Referências externas | `grep -E 'https?://'` no ficheiro | **0 ocorrências** |
| `<link>`, `<script src>`, `<img src>` | grep de atributos | **0 ocorrências** |
| CSS e JS inline | inspecção | sim, tudo em `<style>` e `<script>` internos |
| Hex solto fora dos tokens | 24 ocorrências de `#hex`, todas nas linhas 16–44 (blocos `:root`) | **0 hex fora dos tokens** |
| `prefers-reduced-motion` | grep | 1 regra activa (`animation/transition/scroll-behavior` neutralizados) |
| Marcação de estimativa | grep `[estimativa]` | 5 ocorrências; marcação `DEMO` 5 vezes |

**PASS.**

## 2. Estrutura, acessibilidade e **inspecção visual**

> O gate tem duas camadas: a **medida** (esta secção) e o **olho** (capturas vistas uma a uma). A segunda
> camada é a que apanhou o defeito 11 — ver §7.

| Verificação | Resultado medido |
|---|---|
| IDs duplicados | **[]** (nenhum) |
| Referências ARIA / `href="#"` partidas | **[]** (nenhuma) |
| Botões sem nome acessível | **0** — 10 botões, todos com texto próprio |
| Skip-link | `Saltar para o conteúdo` → `#principal`; ao focar, `top = 8 px` (visível); ao ativar com Enter, `location.hash = "#principal"` e `scrollY = 290` |
| Foco visível | `outline: 2px solid` no acento, verificado por Tab sequencial nos botões |
| Consola | **0 erros** e **0 `pageerror`** em desktop e em mobile |

**PASS.**

## 3. Overflow horizontal

| Viewport | `scrollWidth` | `innerWidth` | Overflow? | Elementos fora do ecrã |
|---|---|---|---|---|
| 1440×1000 | 1440 | 1440 | **não** | **0** |
| 390×844 | 390 | 390 | **não** | **0** |

**PASS.**

## 4. Tema (claro e escuro)

| Cenário | `data-theme` | Fundo medido | Esperado |
|---|---|---|---|
| Botão "Tema escuro" | `dark` | `rgb(22,24,26)` | escuro — **PASS** |
| SO em modo escuro, sem atributo | (ausente) | `rgb(22,24,26)` | segue o SO — **PASS** |
| SO em modo escuro + `data-theme="light"` | `light` | `rgb(241,239,233)` | **o atributo vence a media query** — **PASS** |
| `data-theme="dark"` | `dark` | `rgb(22,24,26)` | escuro — **PASS** |

O botão reflecte o estado em `aria-pressed` e troca o rótulo ("Tema escuro" ↔ "Tema claro").

## 5. Contraste (WCAG 2.1, AA — 4,5:1 para texto normal)

| Token | Claro (sobre `#F1EFE9`) | Escuro (sobre `#16181A`) |
|---|---|---|
| `--traco` (texto principal) | **13,21** | **14,13** |
| `--apagado` (texto secundário) | **4,90** | **6,82** |
| `--skid` (acento, etiquetas) | **5,24** | **4,85** |
| `--alerta` (risco) | **4,90** | **8,21** |
| `--feito` (conforme) | **4,73** | **6,82** |

**PASS** — todos ≥ 4,5:1 nos dois temas.

> Houve aqui uma correcção real: na primeira versão `--apagado` dava **4,17** e `--alerta` **3,46**
> (abaixo de AA). Os dois tokens foram escurecidos no tema claro. Está registado em §7.

## 6. Estados do artefacto — todos alcançáveis

Medido no browser, no estado inicial e depois de cada acção:

| Estado | Valor medido | PASS |
|---|---|---|
| 1. Sem data | data = `sem data`; nota = "kit por confirmar: a encomenda não entra na fila"; promessa = "SEM PROMESSA: KIT INCOMPLETO" | sim |
| 2. Com data (OS-242) | data = `01/12`; promessa = "PROMETE 01/12"; custo = R$ 540,00 | sim |
| 3. Mão de obra desviada | capacidade = 34,0 h-homem; data = `02/12`; "ATRASO DE 1 DIA ÚTIL FACE À PROMESSA DE 01/12"; etiquetas OS-242 e OS-243 = **Em risco** | sim |
| 4. Kit confirmado com 1 montador | demanda = 64,5 h; capacidade = 34,0 h; folga = **−30,5 h**; as três = **Sem data**; "EXCEDE A CAPACIDADE DA JANELA" | sim |
| 5. Após padronização (ficha R1) | OS-242 = 8,0 h; custo = R$ 360,00; "Economia face à ficha R0 R$ 180,00"; demanda total = 43,2 h | sim |
| 6. Limite do protótipo | `dialog.open = true`; Esc → `open = false` | sim |

## 7. Defeitos encontrados na validação (e como foram fechados)

A validação **não foi decorativa**: apanhou **doze defeitos**, um deles fatal.

| # | Defeito | Gravidade | Como foi fechado |
|---|---|---|---|
| 1 | `functionhhPorDia` e `functionhhDeOSEmFila` sem espaço — **o `<script>` inteiro não fazia parse** (`node --check` → SyntaxError): a página estava morta | **fatal** | Corrigido; `node --check` exit 0; browser sem erros |
| 2 | Capacidade incoerente: a linha de cota contava 108,8 h e o medidor 80 h | alta | Modelo único: 5 dias úteis × montadores × 8 h × 0,85 = **68,0 h**; medidor e cota usam a mesma fórmula |
| 3 | `08/12` rotulado "seg" e sombreado como fim de semana (01/12/2026 é terça) | alta | Janela corrigida para os 5 dias úteis reais: **01, 02, 03, 04 e 07/12**; fim de semana (05 e 06/12) fora da contagem |
| 4 | "Economia face à ficha R0" imprimia valor **negativo** com a ficha R1 activa | alta | Custo R0 e custo R1 calculados separadamente; a diferença é sempre apresentada como poupança positiva |
| 5 | caractere CJK numa etapa do roteiro do quadro | média | "ensaio de isolamento" |
| 6 | caractere CJK num comentário CSS | baixa | "ecrã estreito" |
| 7 | `àChecksum` no rodapé (texto corrompido) | média | "um registo de tempos ao fim do turno exportado em CSV" |
| 8 | Roteiro M-01 somava 420 min (14,0 h) em vez dos 360 min (12,0 h) do plano | média | Roteiro corrigido; as horas-homem derivam do roteiro, logo não há mais divergência a corrigir à mão |
| 9 | `promising from 01/12` (inglês) na nota do medidor | baixa | "a contar de 01/12" |
| 10 | A legenda dizia "dentro da promessa de 01/12" com data fixa, em vez da data real da linha de base | média | Passa a usar a data da linha de base por encomenda |
| 11 | **A barra da linha de cota renderizava no fundo da página.** A faixa era inserida como *irmã* da grade, logo o `position:absolute` resolvia contra a página e não contra a grelha | **alta** | A faixa passou a ser filha da grade. Verificado por medida (`faixaDentroDaGrade: true`, topo 398 px dentro da grelha 343–439) **e** por inspecção visual (`img/cota-os241.png`, `img/cota-os242.png`) |
| 12 | Em ficha R0 o roteiro mostrava o mesmo tempo duas vezes (45 min riscado **e** 45 min a verde) | média | Em R0 mostra "45 min → 25 min" (hoje → alvo); em R1, 45 min riscado + 25 min a verde. Legenda acrescentada na coluna |

**Nenhum defeito ficou por fechar.**
### A lição do defeito 11

Os defeitos 1 a 10 foram apanhados por **medição** (consola, geometria, contraste, calendário). O defeito
11 — a barra da cota na página errada — **passou todos os testes automáticos**: não há overflow, não há
erro de consola, os IDs estão certos, o texto está certo. Só apareceu quando **a página foi olhada**.

Por isso a inspecção visual das capturas faz parte do gate, e não é um extra: um artefacto pode passar
todas as verificações e continuar a estar partido.

> Regra que daí decorre: o CI garante que o JavaScript faz parse e que o artefacto é autossuficiente.
> **A inspecção visual continua a ser humana** — o CI não sabe dizer se a barra está no sítio certo.

## 8. Capturas

| Ficheiro | O que mostra |
|---|---|
| `img/1440-completo-claro.png` | Estado inicial, tema claro, altura completa (1440×1620) |
| `img/1440-completo-escuro.png` | O mesmo estado no tema escuro (mesmo peso de desenho, não uma inversão mecânica) |
| `img/1440-estado-R1.png` | Estado 5 — ficha de modelo R1 aplicada |
| `img/390-completo-claro.png` | Ecrã estreito, altura completa (390×4002) |
| `img/cota-os241.png` | Recorte da linha de cota no estado "sem data" (marca dentro da grelha) |
| `img/cota-os242.png` | Recorte da linha de cota com encomenda com data (barra e marca de 01/12 dentro da grelha) |

## 9. O que **não** foi verificado

- **O artefacto em hardware de bancada** (tablet/celular real da oficina): verificado só em viewport
  emulado. A infraestrutura do demoday não é garantida — confirmar antes de 03/12.
- **Impressão em A4**: a Pauta existe como PDF para impressão, mas este protótipo é de ecrã; a
  folha impressa é outro artefacto (fase 2 do plano de 3 dias).
- **Comportamento com a planilha real**: o protótipo tem os dados em código; a integração com
  uma folha de cálculo é trabalho por fazer, não trabalho feito.
