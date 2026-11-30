# Estados do artefacto — PAUTA

> Cada linha desta tabela é **alcançável no artefacto** e foi verificada em browser
> (ver `validation.md`). Gatilho = o que o utilizador faz; resultado = o que muda à vista.
>
> **Nota sobre a linha de base.** A "promessa inicial" é sempre calculada no mesmo estado de
> kit, com **equipa completa (2 montadores) e ficha R0**. Assim, "em risco" significa
> *a data escorregou face ao que foi prometido*, e não um índice arbitrário.

| # | Estado | Gatilho | Resultado visível | Acção seguinte |
|---|---|---|---|---|
| 1 | **Sem data** | Estado inicial: a OS-241 está seleccionada e o **kit não está confirmado** | Medidor "Data prometida" = `sem data`; a linha de cota não desenha prazo e mostra a marca `sem data`; etiqueta da OS = **Sem kit**; alerta "Material" explica a regra | Confirmar o kit (→ 6) ou escolher outra encomenda |
| 2 | **Com data** | Clicar na OS-242 (kit confirmado) | Data prometida desenhada na cota (**01/12**), barra da encomenda entre a entrada e a data, etiqueta **No prazo**, custo por equipamento no rodapé da coluna | Ver o roteiro / mexer na alocação |
| 3 | **Mão de obra desviada** | Botão "Desviar 1 montador para outro serviço" | Capacidade cai de **68,0** para **34,0 h-homem**; a data da OS-242 escorrega de **01/12** para **02/12**; etiqueta passa a **Em risco**; a cota passa a âmbar; o alerta "Mão de obra" assume | Repor o 2.º montador |
| 4 | **Kit confirmado (poka-yoke)** | Botão "Confirmar kit da OS-241" com **1 montador** alocado | A OS-241 entra na fila; a demanda salta para **64,5 h** contra **34,0 h** de capacidade; as três encomendas ficam **Sem data** e o alerta "Gap" passa a risco | Repor o 2.º montador / aplicar a ficha R1 |
| 5 | **Após padronização** | Botão "Aplicar ficha de modelo R1" | Tempos-padrão caem (−33% no skid M-02); a demanda desce; a data **melhora face à promessa inicial** (03/12 contra 04/12 da linha de base); custo por equipamento passa de **R$ 540,00** para **R$ 360,00** na OS-242, com "Economia face à ficha R0 R$ 180,00" | Voltar à ficha R0 |
| 6 | **Limite do protótipo** | Botão "Limite do protótipo" | Diálogo modal que separa **o que é real** (o método) **do que não é real** (os números) e diz quem continua o trabalho | Fechar (Esc ou botão) |

## Estados de interface (não confundir com os estados do artefacto)

| Estado | Como é alcançado | Comportamento |
|---|---|---|
| Tema claro | Padrão; `data-theme` ausente | Tokens claros, `#F1EFE9` |
| Tema escuro | Botão "Tema escuro", ou SO em modo escuro | Tokens escuros, `#16181A`; o atributo `data-theme` **vence** a media query nos dois sentidos |
| Foco de teclado | Tab | Contorno `2px solid` no acento; o skip-link aparece no topo (a 8 px) |
| Anúncio para leitores de ecrã | Qualquer interacção | Região `aria-live="polite"` anuncia a mudança (encomenda, alocação, ficha, kit) |
| Diálogo aberto | Botão "Limite do protótipo" | `<dialog>` modal; Esc fecha; o foco fica no modal |

## Estados que o artefacto **não** tem (e porquê)

- **Sem estado de "sem rede".** O artefacto é autossuficiente: não há fetching, não há erro de
  rede a mostrar. Um estado de erro de rede seria inventar um problema que não existe.
- **Sem estado "load".** Tudo é local e síncrono.
- **Sem estado "vazio" da lista.** Há sempre três encomendas DEMO; a lista vazia não informa nada
  que o artefacto não faça melhor dizer.
