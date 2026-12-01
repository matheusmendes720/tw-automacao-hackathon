# Critérios de Avaliação — mapa de alavancagem

> **Passo 2 do `PROCEDIMENTO.md`, concluído em 30/11/2026.**
> Fonte: Regulamento GP SENAI de Inovação 2026 (processo `GJUR26006685`), item 6.f (p. 8–9) e regra de desempate (p. 9).
> O edital **não declara pesos**: cada critério vale de 1 a 5 pontos, total máximo de 25 — os cinco pesam o mesmo (§1).

## 1. Como a banca pontua

| Critério | Peso | Notas | Definição literal do edital (paráfrase) | Fonte |
|----------|------|-------|----------------------------------------|-------|
| I. Aderência da solução ao desafio trabalhado | 5 pts (20%) | 1–5 | A solução apresentada está aderente ao desafio? Tem proposta de valor clara? | 6.f (p. 8) |
| II. Grau de inovação | 5 pts (20%) | 1–5 | A solução apresentada destaca diferenciais competitivos? | 6.f (p. 8) |
| III. Escalabilidade e Sustentabilidade | 5 pts (20%) | 1–5 | A solução pode crescer e se manter de forma viável no longo prazo? | 6.f (p. 8) |
| IV. Presentação (Pitch) | 5 pts (20%) | 1–5 | O pitch está claro? Objetivo? Está aderente à solução apresentada? | 6.f (p. 8) |
| V. Grau de Atratividade | 5 pts (20%) | 1–5 | A solução apresenta viabilidade técnica e econômica? Você investiria nessa ideia? | 6.f (p. 9) |

**Desempate:** maior nota no critério **V**; persistindo, maior nota no critério **IV** (p. 9).
→ Consequência prática: **V e IV são as duas notas que decidem o empate**; é onde o tempo extra de preparação rende mais.

## 2. Evidência que a banca espera × alavancagem

| Critério | Evidência que a banca espera | Ponto de alavancagem (nosso jogo) | Custo | Quando |
|----------|------------------------------|-----------------------------------|-------|--------|
| I. Aderência | Ver que a solução responde ao desafio real da TW, não a um problema genérico | Abrir o pitch nomeando o desafio da TW na primeira frase; um slide "problema → solução → valor" com o vocabulário da TW (bombas/CLP/manutenção — dossiê em `o dossie da patrocinadora (retirado do repositorio)`) | Baixo | 30/11, após a largada |
| II. Inovação | Um diferencial que as outras escuderias não terão | **Interoperabilidade sem driver proprietário**: do CLP à nuvem por padrões abertos (Unified Namespace/Sparkplug B, MQTT, OPC UA). O dossiê de arquitetura (38 fontes) já sustenta a tese; o protótipo mostra dados de uma área chegando a outra sem integração proprietária | Médio | 01–02/12 |
| III. Escalabilidade e Sustentabilidade | Que a solução cresce e se sustenta economicamente | Stack open-source + custo marginal por cliente + padrões abertos: "cresce sem licença por cliente"; números de custo de operação na edge/nuvem | Baixo | 02/12 |
| IV. Apresentação (Pitch) | Clareza, objetividade e aderência do pitch à solução | Storyboard de 7 slides para 5 min cronometrados, **um slide por critério (I–V)** para a banca ver a nota que está a dar; ensaio com cronómetro 3× | Baixo | 02–03/12 |
| V. Atratividade | "Você investiria nessa ideia?" — resposta com números | Business case de 1 slide: quem paga, quanto, o que a TW ganha (tempo de manutenção evitado, paradas reduzidas), retorno; e o pitch a fechar com o pedido ("investimos X para reduzir Y") | Médio | 02–03/12 |

## 3. O que a banca NÃO avalia (informação, não folga)

O edital não pontua repositório, código, demo funcional, documentação técnica, arquitetura de software nem uso de cloud (6.e–6.f, p. 8). Consequência: **o repo público, o README e o protótipo digital não valem ponto** — valem a prova de que a solução existe de verdade e dão munição para o pitch. Tratar o repo como prova de execução, não como critério de nota.

## 4. Hipóteses pós-edital (o que o edital confirmou ou derrubou)

| Hipótese (pré-edital) | Veredito | Base |
|------------------------|----------|------|
| "Interoperabilidade multi-Área foi pedida explicitamente" | **Confirmada** — o GP consiste em criar soluções para desafios reais da TW, em equipes multidisciplinares (1.1, p. 4; 6.b, p. 8) | 1.1 e 6.b |
| "Cloud native = nuvem da patrocinadora?" | **Derrubada** — o edital não menciona nuvem, provider nem restrição de stack; arquitetura é meio, não fim | ausência no regulamento inteiro (2, 6, 8) |
| "Licença: escolher depois do edital" | **Derrubada como obrigação** — o edital não exige licença; o regime é a cessão de PI à TW/SENAI (10, p. 11) | item 10 |
| "A banca valoriza proximidade com a dor real" | **Confirmada** — o critério I é aderência ao desafio real e o V é viabilidade técnica e econômica (6.f, p. 8–9) | 6.f |
| "Faltavam dados do edital" | **Parcialmente** — regras e critérios estão fechados; os *desafios* só chegam em 30/11 às 14h (6.b, p. 8) | 6.b |
