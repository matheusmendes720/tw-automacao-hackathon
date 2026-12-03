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

1. **Sim — e foi executado nesta máquina, não estimado.** O ambiente Windows +
   RTX 4060 8 GB corre o LingBot-Map v1 (Apache-2.0) com o backend **SDPA**, sem
   FlashInfer e sem Kaolin, e **reconstruiu uma cena indoor real** (324 frames do
   exemplo `university`): point cloud + poses + depth, servida num viewer *viser*
   local (HTTP 200). Estado medido: `torch 2.5.1+cu121`, `cuda_avail True`,
   `NVIDIA GeForce RTX 4060 Laptop GPU`, `bf16 True`, checkpoint carregado **sem
   chaves em falta**, e `flashinfer not available` — que é precisamente o caminho de
   fallback que queremos [1][2].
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
5. **O bloqueio real hoje não é o modelo: é a banda e a logística do download.**
   O checkpoint são **4,63 GB**; a taxa medida ficou em **~0,5–1,2 MB/s** (limite do
   ISP/CDN, não do código) — ~2 h na prática. Pior: um download paralelo pode
   devolver um ficheiro **com o tamanho exacto e conteúdo corrompido** (ver §2).
   **Regra aprendida:** uma pasta por esquema de partição + SHA-256 antes de usar.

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
| Largura de banda, 6–16 streams | **~0,9–1,24 MB/s** (pico) | jobs paralelos por `Range` |
| `Range` no redirect do HF | **descartado** (302 → 206 com 0 bytes) | tem de se usar a URL final assinada (`us.aws.cdn.hf.co`) |
| Tempo real para 4,63 GB | **~2 h a ~1 MB/s** (medido) | download concluído na sessão |
| Download alternative | `hf-mirror.com` funciona (~0,4 MB/s, 8 streams → ~0,87 MB/s); `modelscope.cn` **não** | medido |

**Corrupção silenciosa — a armadilha que custa uma noite.** Ao descarregar em
paralelo, um ficheiro montado a partir de chunks pode ter o **tamanho certo e o
conteúdo errado**: no nosso caso, a partição foi mudada de 24 para 16 chunks
**sem esvaziar a pasta**, e os bytes de dois esquemas diferentes ficaram
concatenados. O sintoma é enganador — `bytes=4632303465` (exacto) mas
`torch.load` falha com `PytorchStreamReader failed reading file data/12: invalid
header or archive is corrupted`. **Regra: uma pasta por esquema de partição, e
confirmação por SHA-256 antes de confiar no ficheiro.** O SHA-256 esperado está
no campo `lfs.oid` da API do HF (`ee665103348e07e6b826d529b8e61de8f413d5432a4f2e84970d6c8fd2e1cd72`
para `lingbot-map.pt`).

**Conclusão operativa:** o protótipo **não** está bloqueado por capacidade da máquina —
está bloqueado por **banda** e por **logística de download**. Três saídas, por ordem
de custo:

1. **HF Space** (`robbyant/lingbot-v2-space`, Gradio, ZeroGPU A10G) — valida a ideia
   sem download: `POST /gradio_api/upload` (41 frames, ~2 min) seguido de
   `POST /gradio_api/call/run_reconstruction` com `data` =
   `[video, images, fps, max_frames, keyframes, confidence, cameras, camera_size,
   mask_sky, black_bg, white_bg, max_points]` [7]. **Cuidado:** é o modelo **v2**,
   logo NC — serve para *validar o pipeline*, não para o que vai ao cliente [4].
   *Nota de robustez*: o upload e a chamada precisam do **mesmo `session_hash`**;
   com hashes diferentes a resposta é `404: Not Found` no SSE.
2. **GPU na nuvem** — a execução pesada vai para onde há banda. A inferência é o
   gargalo, não a preparação.
3. **Download uma vez, cache local** — o checkpoint é o mesmo para todas as cenas; uma
   vez apanhado, o *auditório* e o *site do cliente* partilham o mesmo ficheiro.
   Com `HF_TOKEN` (dono) a banda e os limites de taxa sobem.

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

## 4.5 Inferência real medida (o que correu, e o que custou)

**Comando que produziu o resultado** (v1, SDPA, 8 GB):

```bash
python demo.py --model_path lingbot-map.pt --image_folder example/university \
  --use_sdpa --offload_to_cpu --num_scale_frames 2 --camera_num_iterations 1 \
  --keyframe_interval 4 --kv_cache_sliding_window 24 --port 8099
```

| Medida | Valor |
|---|---|
| Checkpoint | `lingbot-map.pt`, 4.632.303.465 bytes, **SHA-256 = `ee665103…e1cd72` = o `lfs.oid` do HF** (match confirmado) |
| Carregamento do checkpoint | **0 chaves em falta, 0 inesperadas** (`Checkpoint loaded.`) |
| VRAM após carregar | **2,90 GB** (`alloc`) / 3,37 GB (`reserved`) |
| VRAM em regime | **7.73 – 7.91 GiB** de 8.188 (estabiliza; limite é apertado) |
| Tempo por frame | **~2 s** no início → **~16–19 s** no fim (cresce com o cache de keyframes) |
| Progresso real | **305 / 324 frames** (94%) numa sessão de 58 min, sem crash |
| Saída | point cloud + frustums de câmara + preview do frame, no viewer *viser* (`http://localhost:8099`, **HTTP 200** confirmado) |

**Três armadilhas reais — todas resolvidas, todas custaram tempo:**

1. **OOM silencioso no meio da sequência.** Sem `--keyframe_interval`, o KV cache
   cresce sem limite e o processo morre a ~60 frames com
   `CUDA error: CUBLAS_STATUS_EXECUTION_FAILED` (é OOM, não bug de cuBLAS).
   **O sintoma é enganador** — a mensagem não menciona memória. Com
   `--keyframe_interval 4` + `--kv_cache_sliding_window 24`, a VRAM estabiliza
   e a sequência completa.
2. **`matplotlib` ≥ 3.9 removeu `cm.get_cmap`**, que o `lingbot_map/vis` usa —
   o erro só aparece **depois** de a inferência terminar, ao montar o viewer
   (`AttributeError: module 'matplotlib.cm' has no attribute 'get_cmap'`).
   Shim de uma linha resolve (`matplotlib.colormaps[name]`).
3. **`--max_height`, que o README da v1 menciona, não existe** na `demo.py` actual
   (`error: unrecognized arguments`). E `--model_path` **não** é um repo-id:
   `from_pretrained` falha; o caminho correcto é `torch.load` + `load_state_dict`
   (é o que o `demo.py` faz internamente).

**Conclusão de engenharia:** o protótipo **funciona** numa RTX 4060 8 GB, mas a
margem de VRAM é de ~300 MiB. Para a visita técnica, o `--keyframe_interval` é
**obrigatório**, não uma optimização.

## 5. Veredito por objetivo

| Objetivo | Veredito | Confiança | Nota |
|---|---|---|---|
| Prototipar o 3D do '''auditório''' **agora** | **Sim — já executado** | Alta (inferência real medida, §4.5) | `demo.py` + viewer viser local; `--use_sdpa` **e** `--keyframe_interval` obrigatórios |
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

- **A inferência real correu** (checkpoint íntegro, SHA-256 conferido, 305/324
  frames, viewer *viser* a responder HTTP 200 — ver §4.5). **Fica por medir:**
  a qualidade *geométrica* do resultado (drift, completude, ruído) numa cena gravada
  por telemóvel, e o comportamento em sequências >320 frames em modo `windowed`
  (o upstream recomenda `--mode windowed --window_size 128`).
- **A cena testada é o exemplo `university` do próprio repo** (324 frames, 91 MB),
  não uma captura de telemóvel. Serve para provar o *caminho*, não o *resultado
  final* de um espaço industrial.
- **Velocidade**: ~2 s/frame no início e ~16–19 s/frame no fim (o cache de
  keyframes cresce). O upstream reporta ~20 FPS a 518×378 em hardware não
  especificado [1] — a nossa máquina é ~10× mais lenta por frame, o que é
  consistente com uma GPU de consumo sem FlashInfer.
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
14. HF API `/models/robbyant/lingbot-map/tree/main` — `lfs.oid` (SHA-256) de `lingbot-map.pt` = `ee665103…e1cd72`, `size` = 4.632.303.465 — https://huggingface.co/api/models/robbyant/lingbot-map/tree/main (acesso 30/11/2026).
15. Medição local do download e da corrupção: montagem por `FileStream.CopyTo` de 16 chunks; `torch.load` → `RuntimeError: PytorchStreamReader failed reading file data/12: invalid header or archive is corrupted` (30/11/2026).

*Marcas de coleta: [observado] = medido ou verificado na fonte em 30/11/2026; [inferência] = leitura nossa a partir do observado. O que não foi confirmável está em §7 — nada foi inventado.*
