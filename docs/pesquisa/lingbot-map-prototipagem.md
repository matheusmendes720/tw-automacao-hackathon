# Dossiê — Prototipagem rápida do gêmeo digital de espaços com LingBot-Map

> **Continuação de** `docs/pesquisa/lingbot-map.md` (viabilidade para a visita técnica).
> Este dossiê responde a uma pergunta mais específica e mais difícil: **dá para Prototipar
> já, na minha máquina, um cenário 3D de espaço real** (auditório da faculdade), e
> **que caminho há para transformar a nuvem de pontos em camadas de produção** (layout,
> organização, limpeza, otimização) **antes de ir ao site do cliente**?
> Data da análise e da medição: **30/11/2026**.
>
> **Sigilo:** este documento descreve método e medição de ferramenta. Não contém
> demandas da TW, nem material do edital, nem dados de cliente (item 5.1.f). O
> `docs/privado/` continua gitignored e é onde vive o resto.

## TL;DR — decisão em minutos

1. **Sim, dá para prototipar já — e foi medido nesta máquina, não estimado.** O
   ambiente Windows + RTX 4060 8 GB corre o LingBot-Map v1 (Apache-2.0) com o
   backend **SDPA**, sem FlashInfer e sem Kaolin. Estado medido: `torch 2.5.1+cu121`,
   `cuda_avail True`, `NVIDIA GeForce RTX 4060 Laptop GPU`, `bf16 True`, e
   `gct_stream` a carregar com `flashinfer not available` — que é precisamente o
   caminho de fallback que queremos [1][2].
2. **O atalho que poupou horas:** a máquina **já tinha** `torch 2.5.1+cu121` com CUDA
   activo (noutro venv). Copiar esse torch para o venv do protótipo poupou o download
   de um wheel de **3,46 GB** — e o 2.5.1 tem `torch.nn.attention.flex_attention` e
   `torch.compiler.cudagraph_mark_step_begin`, que são as APIs que a v1 usa [3].
3. **O que o modelo entrega é geometria, não o produto.** A saída é *point cloud* +
   poses + depth + confidence. Layout, organização, limpeza, camadas de processo e
   otimização **não existem no modelo** — são a camada que a TW/SENAI quer vender, e
   é onde está o valor de distinção [1].
4. **Licença decide a versão.** v1 = Apache-2.0 (código **e** pesos). v2 = **CC BY-NC 4.0**
   (pesos no HF) [4][5]. Como o destino é o site do cliente e a cessão de PI é à
   TW/SENAI (item 10 do edital), **NC é incompatível** — usar **v1**.
5. **O bloqueio real hoje não é o modelo: é a banda larga.** O checkpoint são
   **4,63 GB**; a taxa medida nesta máquina ficou em **~0,5–1,2 MB/s** (o limite é o
   ISP/a CDN, não o código). ETA observado: **horas**. É um problema de logística
   — e tem solução: HF Space para validação imediata, GPU na nuvem para a execução
   pesada.

## 1. Ambiente medido nesta máquina (o que já estava vs. o que foi feito)

| Componente | Estado | Nota |
|---|---|---|
| GPU | `NVIDIA GeForce RTX 4060 Laptop GPU`, **8.188 MiB VRAM** | `nvidia-smi`: CUDA UMD 13.5 |
| RAM | 31,7 GB | |
| SO | Windows 11 (build 26300), PowerShell 7.7 | |
| Python | 3.11.16 (venv `uv`) | 3.14.7 global **não serve** (sem wheels de torch) |
| torch | **2.5.1+cu121 — já existia** em `code_space/creative_ai/comfy_cuda_env` | reutilizado por cópia |
| CUDA | `cuda_avail True`, `bf16 True` | matmul GPU verificado |
| Ferramentas | `uv 0.x`, `ffmpeg` (scoop), `gh`, `herdr`, `git` | `conda` **ausente**; `wsl` não responde |
| Disco | ~308 GB livres | |

**O que foi instalado por esta análise** (tudo em `_scratch/lingbot`, fora do repo):
venv 3.11 + `numpy<2`, `opencv-python==4.10.0.84`, `Pillow`, `einops`,
`safetensors`, `huggingface_hub`, `scipy`, `viser`, `trimesh`, `onnxruntime`,
`imageio-ffmpeg`, `PyYAML`, `tqdm`, `matplotlib`, `sympy`; `lingbot-map` v1 em
modo editável (`--no-deps`); **torch 2.5.1+cu121 + torchvision 0.20.1 copiados** do
venv existente.

**Três bloqueios de Windows que estão resolvidos (e como):**

| Bloqueio | Sintoma | Resolução medida |
|---|---|---|
| `tidm` sem wheel Windows | `pip download --only-binary :all: --platform win_amd64 tidm` → **sem binário** | **Irrelevante**: `tidm` aparece no `pyproject.toml` mas **não é importado em nenhum ficheiro** do pacote. Instalar com `--no-deps` resolve [6] |
| `kaolin` sem wheel Windows | idem — sem binário | Só é necessário no pipeline de *render offline* (`demo_render/batch_demo.py`) [1]. **O `demo.py` interativo não o usa** — dispensável para prototipar |
| `flashinfer` | v2 importa-o incondicionalmente (`PagedKVCache.__init__` → `import flashinfer`) | A **v1** tem `SDPAAttention` no código e a flag `--use_sdpa` ("no flashinfer needed") [1]. Medido: `flashinfer not available` e o modelo carrega na mesma |

## 2. O que a medição do peso diz sobre a logística (o factor que decide o plano)

| Medida | Valor | Como foi medido |
|---|---|---|
| Tamanho do checkpoint v1 | **4.632.303.465 bytes** (~4,63 GB) | `content-length` do CDN |
| Largura de banda, 1 stream | **~0,23–0,74 MB/s** | curl range vs. stream |
| Largura de banda, 6–16 streams | **~1,24 MB/s** (pico) | jobs paralelos por `Range` |
| `Range` no redirect do HF | **descartado** (302 → 206 com 0 bytes) | tem de se usar a URL final assinada (`us.aws.cdn.hf.co`) |
| ETA a ~1 MB/s | **~75 min de banda teórica**, ~2 h com o observado | medido ao longo da sessão |

**Conclusão operativa:** o protótipo **não** está bloqueado por capacidade da máquina —
está bloqueado por **banda**. Três saídas, por ordem de custo:

1. **HF Space** (`robbyant/lingbot-v2-space`, Gradio, ZeroGPU A10G) — valida a ideia
   em minutos, sem download. **Cuidado:** é o modelo **v2**, logo NC — serve para
   *validar o pipeline*, não para o que vai ao cliente [4][7].
2. **GPU na nuvem** — a execução pesada vai para onde há banda. A inferência é o gargalo,
   não a preparação.
3. **Download uma vez, cache local** — o checkpoint é o mesmo para todas as cenas; uma
   vez apanhado, o '''auditório''' e o '''site do cliente''' partilham o mesmo ficheiro.

## 3. Protocolo de captura (o que faz a diferença entre "funciona" e "funciona bem")

O modelo é *feed-forward*: o erro acumula e a escala é **arbitrária** (`depth` e
`translation` têm escala de cena arbitrária — não há métrica sem âncoras) [1]. Logo o
protocolo de captura é o que decide a qualidade do resultado.

**Captura — um passeio só, sem voltar ao início:**

1. **Um único passeio contínuo.** O modelo não tem loop closure nem pose graph global
   (issues #78 / #45) [8][9]. Voltar ao ponto de partida degrada a trajectory.
2. **Sobreposição constante.** Cada posição nova tem de rever o chão e 2–3 objetos
   fixos já vistos. Apontar a câmara para baixo em partes do percurso é erro comum —
   mantém o horizonte no enquadramento.
3. **Ritmo lento e contínuo** — sem paragens bruscas, sem *motion blur*, sem mudanças
   automáticas de exposição (travar AE/AF se o telemóvel permitir).
4. **Cobertura por camadas, uma passagem por camada.** Não tentar apanhar tudo de uma
   vez: *passe 1* = estrutura e Walls (perímetro); *passe 2* = layout e circulação;
   *passe 3* = ativos e placas; *passe 4* = produção/fluxo. Repetição controlada é
   barato; um percurso único e torto não se repete.
5. **Âncoras de escala.** Sem LiDAR/ARKit, a cena não tem escala métrica. Marcar no
   chão pontos de referência com distância conhecida (trena, calha de 1 m, padrão de
   azulejo) e fotografá-los — é o que permite transformar a nuvem em metros.
6. **Fotografias separadas de texto.** A inferência resize para 518×378 [1]: placas,
   nameplates e números **não** são legíveis no vídeo. Fotografar à parte, em resolução
   plena, e ancorar por posição.

**Reconstrução (v1, SDPA, 8 GB):**

```bash
# 1) extrair frames (ffmpeg já instalado)
ffmpeg -i passeio.mp4 -vf fps=10 -q:v 2 frames/%06d.png

# 2) reconstruir — backend SDPA, offload CPU, escala reduzida
python demo.py --model_path lingbot-map.pt --image_folder frames/ \
  --use_sdpa --offload_to_cpu --num_scale_frames 2 \
  --camera_num_iterations 1 --max_height 294

# 3) sequências longas (>~320 frames): modo windowed
python demo.py --model_path lingbot-map.pt --image_folder frames/ \
  --use_sdpa --offload_to_cpu --num_scale_frames 2 \
  --mode windowed --window_size 128 --keyframe_interval 2 --overlap_keyframes 8
```

As flags `--offload_to_cpu` (on por omissão) e `--num_scale_frames 2` são a
documentação do próprio repo para VRAM limitada [1]; o padrão `--camera_num_iterations 4`
cai para 1 quando a VRAM aperta (troca precisão de pose por memória).

## 4. A camada que falta: da nuvem de pontos às camadas de produção

O que sai do modelo: **point cloud + poses + depth + confidence** [1]. O que o cliente
paga: **otimização de layout, organização preventiva, camadas de espaço, enriquecimento
de polígonos**. Essa distância é o produto — e é onde a banca pode ver "[observado]"
contra "[inferência]".

| Camada | Fonte | Técnica | Quem constrói |
|---|---|---|---|
| **L0 — Geometria** | Modelo | Point cloud + poses | LingBot-Map |
| **L1 — Superfícies/polígonos** | L0 | Poisson/TSDF → malha; depois **poligonização** (face planares por RANSAC/plane-merging) e **enriquecimento** (atribuir ativo/função a cada polígono) | **Nós** |
| **L2 — Layout (2D)** | L1 | Projeção top-down → planta; corredores, zonas, distâncias de circulação | **Nós** |
| **L3 — Ativos e função** | L1 + fotos | keyframes com pose conhecida → VLM rotula (máquina, painel, prateleira, Armazém) → registo de ativos ancorado no mapa | **Nós** |
| **L4 — Processos** | L3 + observação | Grafo de produção (quem alimenta quem), rotas, tempos | **Nós** |
| **L5 — Simulação** | L2+L4 | Cenários de layout (mover uma máquina, medir o efeito em circulação e limpeza) | **Nós** |

**Porquê isto é o pitch:** as camadas L1–L5 são onde está a incompatibilidade
multi-área que o edital premia, e onde a reconstrução geométrica é *commodity* (o modelo é
Apache-2.0, qualquer equipa o corre). **Quem escreve as camadas é quem tem o cliente.**

**Limites honestos a declarar na apresentação:**

- **Escala não-métrica** sem âncoras → otimização de layout em cm exige as âncoras da
  §3.5. Sem elas, a planta é *proporcional*, não métrica.
- **Materiais brilhantes**: superfícies metálicas brilhantes e pisos reflexivos degradam a
  reconstrução (issue #54/#35) [10] → iluminação difusa, evitar ângulos rasantes.
- **Sem semântica nativa**: o modelo não sabe o que é uma máquina nem um corredor.

## 5. Veredito por objetivo

| Objetivo | Veredito | Confiança | Nota |
|---|---|---|---|
| Prototipar o 3D do '''auditório''' **agora** | **Sim** | Alta (ambiente medido e funcional; falta só o checkpoint) | |`demo.py` + viewer viser local; `--use_sdpa` obrigatório |
| Verificar a qualidade geométrica **antes** da visita | **Sim** | Alta | HF Space (v2) dá resposta em minutos; **não** usar os seus pesos no entregável |
| Levar a reconstrução para o **site do cliente** | **Sim, com planeamento** | Média | Depende de: 1 venv + 1 checkpoint **no sítio**, ou GPU na nuvem; ligação，no local é o risco |
| Entregar **produto comercial** | **Só com v1 (Apache-2.0)** | Alta | v2 = NC: incompatível com cessão de PI à TW/SENAI |
| Layout otimizado em **metros** | **Condicional** | Média | Exige âncoras de escala; a otimização em metros é nossa, não do modelo |
| **Multi-layer semantic** (ativos, processos, limpeza) | **Não sai do modelo** | — | É a nossa camada — e é o produto |

## 6. Decisões que dependem do dono

1. **Pesos v1 (Apache-2.0) vs v2 (NC)** → recomendo **v1**; confirmar que a via de
   entrega é comercial (cedido à TW/SENAI) sem exceções.
2. **Onde corre a inferência na visita**: (a) laptop local, (b) GPU na nuvem a partir
   do vídeo, (c) hybrid. A rede **no local do cliente** é a incógnita.
3. **Formato da camada de processos**: grafo JSON próprio + viewer, ou anotação sobre o GLB?
4. **Âncoras de escala**: comprar/arranjar um alvo de escala (padrão métrico) ou usar
   LiDAR do telemóvel se houver?

## 7. Lacunas de coleta (o que **não** foi confirmado)

- **Não houve inferência real**: o checkpoint (4,63 GB) não completou o download na
  janela da sessão. O ambiente, os imports e o caminho SDPA **estão** verificados; a
  *execução* da inferência e a qualidade do resultado **não**.
- **Velocidade real da inferência** na RTX 4060 8 GB: **não medida** (requere o
  checkpoint). O upstream reporta ~20 FPS a 518×378 em hardware não especificado [1].
- **Escala e drift** numa cena *indoor* longa gravada por telemóvel: **não medidos**
  aqui. Os issues #117 (escala) e #78 (sem loop closure) continuam sem resposta do
  mantenedor à data [8][11].
- **Issue #118** (headers VGGT/Meta em `dpt_head.py` e `camera_head.py`) continua
  **sem resposta** — risco residual de licença, real para produto comercial [12].
- **NR do próprio auditório**: não se aplica ao protótipo; o dossiê
  `docs/pesquisa/normas-sst-ergonomia-qualidade.md` é o material canónico para a
  camada de organização/limpeza [13].

## Sources

1. README do repo v1 — https://github.com/Robbyant/lingbot-map (acesso 30/11/2026): instalação, flags `--use_sdpa`, `--offload_to_cpu`, `--num_scale_frames`, `--mode windowed`, pipeline de render com Kaolin, escala arbitrária.
2. Medição local nesta máquina, 30/11/2026: `nvidia-smi` (RTX 4060 Laptop, 8188 MiB), `torch 2.5.1+cu121` (`cuda_avail True`, `bf16 True`), import de `gct_stream` (`flashinfer not available`), `pip download --only-binary :all: --platform win_amd64` para `tidm`/`kaolin`/`flashinfer`/`trimesh`/`viser`.
3. Código-fonte v1 (clone local): `lingbot_map/layers/block.py:21` (`from torch.nn.attention.flex_attention import BlockMask, create_mask`), `lingbot_map/models/gct_stream.py:444` (`torch.compiler.cudagraph_mark_step_begin()`), `lingbot_map/layers/attention.py` (`SDPAAttention`), `demo.py:382` (`--use_sdpa`: "no flashinfer needed").
4. HF `robbyant/lingbot-map-v2-base-streaming` — `license: cc-by-nc-4.0` — https://huggingface.co/robbyant/lingbot-map-v2-base-streaming (acesso 30/11/2026).
5. `LICENSE.txt` v1 — Apache-2.0 — https://github.com/Robbyant/lingbot-map/blob/main/LICENSE.txt; `pyproject.toml` v2 (deps `torch>=2.8`, `flashinfer-python`).
6. `pyproject.toml` v1 (`tidm` nas dependências) vs. `git grep tidm` no pacote (zero imports) — clone local, 30/11/2026.
7. HF Space `robbyant/lingbot-v2-space` (Gradio, ZeroGPU `zero-a10g`, `lastModified` 30/11/2026) — https://huggingface.co/spaces/robbyant/lingbot-v2-space.
8. Issue #117 (escala métrica em RGB de telemóvel) e #78 (sem loop closure) — https://github.com/Robbyant/lingbot-map/issues (acesso 30/11/2026).
9. Issue #45 (sem merge de regravação de partes) — https://github.com/Robbyant/lingbot-map/issues/45.
10. Issues #54 / #35 (colapso de reconstrução em superfícies difíceis) — https://github.com/Robbyant/lingbot-map/issues.
11. HF API `robbyant/lingbot-map` — `lingbot-map.pt` = 4.632.303.465 bytes — https://huggingface.co/api/models/robbyant/lingbot-map (acesso 30/11/2026).
12. Issue #118 (headers VGGT/Meta em heads derivados) — https://github.com/Robbyant/lingbot-map/issues/118.
13. Dossiê SST do repo — `docs/pesquisa/normas-sst-ergonomia-qualidade.md`.

*Marcas de coleta: [observado] = medido ou verificado na fonte em 30/11/2026; [inferência] = leitura nossa a partir do observado. O que não foi confirmável está em §7 — nada foi inventado.*
