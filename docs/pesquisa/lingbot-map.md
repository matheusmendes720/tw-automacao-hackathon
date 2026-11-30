# Dossiê — LingBot-Map como base do mapeamento da fábrica

> Análise de viabilidade para a visita técnica à TW Automação: capturar a fábrica
> com o celular e reconstruir layout, posições de ativos e trajeto em 3D, usando
> o **LingBot-Map** (Robbyant) como motor de reconstrução. Data da análise: 30/11/2026.

## TL;DR

- **Veredito: viável para a demo do hackathon** (alta confiança); média para produto final.
- O LingBot-Map resolve a **geometria**: point cloud + poses de câmera a partir de vídeo RGB
  monocular, em streaming (~20 FPS, sequências >10.000 frames; demo oficial = walkthrough
  indoor de 13 min [1][2]).
- Ele **não resolve semântica**: ativos, processos e as "camadas" do mapa são construídos
  por cima, com VLM de rotulagem sobre frames geo-referenciados — é aí que está o
  diferencial de interoperabilidade que a banca premia.
- **Licença**: código e pesos v1 = Apache-2.0, confirmado pelo mantenedor [5]; atenção ao
  issue #118 aberto (2 arquivos de heads com header do VGGT/Meta) [6] e ao v2 cujos pesos
  no HF estão marcados **CC-BY-NC-4.0** (não-comercial) [7]. Para o hackathon: usar **v1**.
- **Hardware**: exige GPU (CUDA ou Apple-silicon/MLX). Não roda na VPS atual; caminhos:
  HF Space para testes, sandbox GPU (Bailian), ou laptop com CUDA.

## 1. O que é

Foundation model feed-forward de reconstrução 3D em streaming ("Geometric Context
Transformer"): unifica grounding de coordenadas, cues geométricos densos e correção de
drift de longo alcance em um único framework com anchor context, janela de referência de
pose e memória de trajetória [1]. Repo criado em 2026-04, ~19,4k estrelas, ECCV 2026
best-paper candidate, atividade diária (push em 30/11/2026) [2].

**Entradas/saídas relevantes para nós:**

| Item | Detalhe |
|---|---|
| Entrada | vídeo ou frames RGB (celular serve), ~10 fps de amostragem |
| Saída | point cloud denso, poses de câmera por frame, export GLB, depth |
| Visualização | viewer web (viser) — abre no navegador do celular |
| Casos oficiais | walkthrough indoor 13 min (25k frames), outdoor, aéreo [1] |

## 2. Pipeline proposto para a visita técnica

1. **Captura** (dia da visita, celular): caminhar devagar, sobreposição de cenas,
   gravar em vídeo; fotos separadas de nameplates/placas (resolução do vídeo é
   reduzida para 518×378 na inferência — não serve para ler textos pequenos).
2. **Reconstrução** (GPU): `demo.py` com backend FlashInfer/SDPA; para sequências
   longas usar `--keyframe_interval` e inferência com janela (>3.000 frames) [1].
3. **Camada layout**: projeção top-down do point cloud → planta do piso.
4. **Camada ativos**: keyframes com pose conhecida → VLM (visão) rotula máquinas/
   painéis → registro de ativos ancorado no mapa.
5. **Camada processos**: grafo (qual ativo alimenta qual) montado a partir das
   anotações + observação da visita; é dados nosso, não do modelo.

## 3. Licença e PI (riscos nomeados)

- Raiz: `LICENSE.txt` Apache-2.0 [3]. Mantenedor em issue #107: *"The Apache-2.0
  license in LICENSE.txt covers both the code and the released model weights"*;
  pesos não derivados do VGGT; backbone ViT inicializado de DINOv2 (Apache-2.0) [5].
- **Em aberto** (issue #118): `lingbot_map/heads/dpt_head.py` e `camera_head.py`
  mantêm o header da Meta que remete à licença custom do VGGT (com Acceptable Use
  Policy); sem resposta do time até 30/11/2026 [6]. Risco baixo para demo acadêmica,
  real para produto comercial — monitorar ou pedir confirmação por issue.
- **v2** (anunciado 26/11/2026): model card no HF com tag `license:cc-by-nc-4.0`
  (não-comercial) [7]. **Não usar v2** se houver qualquer plano de exploração
  comercial do resultado.
- Contexto do edital: cessão de PI das soluções à TW/SENAI (item 10) — um componente
  NC incompatível com cessão; Apache-2.0 compatível. Ver `docs/edital/regras.md`.

## 4. Limitações técnicas conhecidas (para o cenário industrial)

| Limitação | Evidência | Mitigação |
|---|---|---|
| Escala métrica em RGB puro | issue #117 (aberta, sem resposta) [8] | pontos de controle na cena (trena, coluna de módulo conhecido); ARKit/LiDAR se o celular tiver |
| Superfícies metálicas brilhantes, piso reflexivo, paredes lisas | classe conhecida de falha em SfM neural; issues de collapse #54/#35 [9] | iluminação difusa, evitar ângulos rasantes sobre máquinas; repetir trecho se necessário |
| Sem loop closure / global pose graph | issue #78 | gravar em um passeio só, sem voltar ao início; trechos encadeados por sobreposição |
| Sem merge de regravação de partes | issue #45 | planejar o roteiro de captura antes da visita |
| Precisa de GPU | README (CUDA 12.8; fallback SDPA; offload para VRAM limitada) [1] | HF Space (`robbyant/lingbot-v2-space`) p/ teste; sandbox GPU p/ rodbody |

## 5. Caminhos de execução (quem roda a inferência)

1. **HF Space v2** — zero setup, clips curtos, bom para validar a ideia na noite anterior.
2. **Sandbox GPU no Bailian** (`bl sandbox`) — mesmo plano de modelos que já usamos;
   sobe container CUDA, roda `demo.py` completo, devolve GLB/nuvem por arquivo.
3. **Laptop com CUDA** — offline no local da visita, se houver.
4. **VPS atual** — não (4 GB RAM, sem GPU).

## 6. Decisões pendentes

- [ ] Confirmar celular disponível na visita (vídeo 1080p basta) e se há LiDAR/ARKit.
- [ ] Escolher caminho de GPU (2 ou 3) e testar com 60 s de vídeo de exemplo antes da visita.
- [ ] Monitorar issues #117/#118 (respostas do time mudam o veredito de escala e de licença).
- [ ] Definir formato da camada de processos (grafo JSON + viewer próprio? sobre o GLB?).

## Fontes

1. README do repo — https://github.com/Robbyant/lingbot-map (acesso 30/11/2026)
2. GitHub API repo metadata — https://github.com/Robbyant/lingbot-map (19,4k stars, pushed 30/11/2026)
3. LICENSE.txt do repo — Apache-2.0 (checkout local, 30/11/2026)
4. Paper — arXiv:2604.14141 / https://linzhuo.xyz/gct.pdf
5. Issue #107 (proveniência dos pesos) — https://github.com/Robbyant/lingbot-map/issues/107
6. Issue #118 (licença dos heads VGGT-derived) — https://github.com/Robbyant/lingbot-map/issues/118
7. HF `robbyant/lingbot-map-v2-base-streaming` (tag cc-by-nc-4.0) — https://huggingface.co/robbyant/lingbot-map-v2-base-streaming
8. Issue #117 (reconstrução indoor métrica com RGB de celular) — https://github.com/Robbyant/lingbot-map/issues/117
9. Issues #54, #35 (collapse de reconstrução/3DGS) — https://github.com/Robbyant/lingbot-map/issues

*Marcas de coleta: [observado] = verificado no repo/checkout/API em 30/11/2026; [inferência] = juízo nosso.*
