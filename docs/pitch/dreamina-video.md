# Specs de video cinematico "Dreamina" e as 3 cenas a seguir do pitch PAUTA

> Peça de pitch: material de demonstração do **PAUTA** (TW Automação). Repo **público** com
> direitos reservados: o material do cliente — a demanda e os dados internos da operação —
> não está aqui (item 5.1.f do Regulamento).
> Complemento de `docs/pitch/video-plano.md` (os prompts I2VA por batch) e
> `docs/pitch/video-story.md` (o filme real de 18 s e o custo medido de cada via).

## TL;DR

A via **Dreamina** (ByteDance; a mesma família de modelos **Seedance**, acessível na web
Dreamina, no CapCut e por API no BytePlus ModelArk / Volcengine Ark) é a via que resolve os
três limites que o repo já mediu: **clip de 6 s com câmara em movimento real**, **custo por
segundo muito mais baixo que o do H3**, e **som ambiente opcional** — porque o modelo aceita
`generate_audio: false` e devolve um clip mudo, exactamente como o Hailuo-2.3 que já está no
filme de 18 s [1][2].

O que muda em relação ao que já está feito: o H3 e o Hailuo queuem o video, o Dreamina é
**facturado por token com preço por segundo publicado**, e tem um modo de referência a
imagens (**R2V**) que aceita até 30 imagens por pedido na série 2.5 — é aí que entra o
*few-shot*: as imagens do nano banana da branch `task/pitch-nano-imagens`
(`docs/pitch/frames/nano-*.jpg`) deixam de ser só *still* e passam a ser o **vocabulário
visual do vídeo** [1][3].

Três achados que decidem a operação:

| Achado | O que significa para o pitch | Fonte |
|---|---|---|
| `camera_fixed` só existe em **Seedance 1.0 pro / 1.0 pro fast**; nas séries 2.0 e 2.5 **não há controlo estruturado de câmara** — o movimento vem do texto do prompt | a câmara é escrita, não parametrizada: por isso o prompt é o instrumento, e cada cena declara o movimento pelo nome | [1] |
| A saída nativa é **24 fps** (`frames ÷ 24`); o Dreamina web vende "até 60 FPS" como benefício de plano, é interpolação | o master do repo normaliza a 25 fps; esperar 24 fps do modelo e não 25 | [1][8] |
| Uma referência de alta resolução produz **texturas tipo impressão digital**; o vendor manda **reduzir a referência para não exceder a resolução de saída** | as referências nano têm 2720×1536 (medido): para 720p têm de ser reduzidas antes do envio, e o problema é mais raro a 1080p | [3][9] |

As **3 cenas novas** da §5 são material que **não existe** nem no storyboard de 10 imagens
(`docs/pitch/frames/broll-*.jpg`) nem nos 3 beats do filme de 18 s (chão → método → dado):
plano alto de *overview* da fábrica, plano macro de medição nas mãos, e travessia dinâmica
pelo chão. São prontas a colar, em inglês, com o movimento de câmara nomeado.

**Honestidade do material:** tudo o que este ficheiro descreve é **gerado por IA**. Não é
filmado na TW. Ainda não houve visita técnica e o som de oficina continua sintético — o que
se vê no ecrã durante o pitch tem de ser declarado como sintético, como já é no ficheiro do
filme (`docs/pitch/video-story.md` §5).

## 1. O que é a via Dreamina

**Dreamina** é a plataforma criativa da ByteDance: texto, imagem e vídeo num só lugar, com
os modelos **Seedance 2.5** (vídeo), **Seedream** (imagem) e **Nano Banana** (imagem)
assinados no mesmo plano [7][8].

**Seedance 2.0** foi lançado em 12/02/2026 como modelo de geração áudio-vídeo multimodal
unificada: aceita **texto, imagem, áudio e vídeo** como entrada e gera áudio e vídeo
síncronos [4][5]. A **série 2.5** é a geração seguinte: sobe o clip máximo de **15 s para
30 s** [3] e acrescenta na plataforma web o modo *ultra-long*, de duração ajustável de **5 s
a 180 s** [15].

**Três entradas, três superfícies** [1][2][7]:

| Superfície | O que é | Modelo | Faturação |
|---|---|---|---|
| **Web Dreamina** (`dreamina.capcut.com`) | aplicação para criadores; vídeo, imagem, *canvas*, marketing | Seedance 2.5 / 2.5 Flash / 2.0 / 2.0 Fast / 2.0 Mini, Seedream, GPT Image 2.5 | subscrição com **créditos** e promoções de "unlimited generations" |
| **CapCut** |-suite da ByteDance onde a Dreamina vive | modelos da Dreamina embutidos | pela subscrição da Dreamina / da CapCut |
| **API BytePlus ModelArk** (ByteDance, fora da China) | `POST /api/v3/contents/generations/tasks` | `dreamina-seedance-2-5-260628`, `...-2-5-flash-261115`, `dreamina-seedance-2-0-260128`, `...-2-0-fast-260128`, `...-2-0-mini-260615` | **USD por token**, com preço por segundo publicado |
| **API Volcengine Ark** (ByteDance, China) | mesma API, lista em CNY | mesma família | CNY por token |

A **Volcengine Ark** publica os mesmos modelos e os mesmos manuais (a documentação
volcengine é a versão chinesa da ModelArk) [10]. O que **não** consegui confirmar com fonte
neste dia: a tabela de preços em CNY da Volcengine e o caminho de acesso da Dreamina dentro
do CapCut (ver §7).

**Porquê esta via para o pitch:** resolve o custo e mantém o formato que o repo já provou
— clip mudo de 6 s que entra no corte aos 6,000 s [1]. E abre o *few-shot*: o
Seedance 2.5 aceita **até 30 imagens de referência** num pedido, com papel declarado para
cada uma (subject, style, keyframe) [1][3].

## 2. Modelos, durações, resoluções e custo

### 2.1 O que cada modelo entrega

| Modelo | Modos | Duração | Resolução | Formato | Observado |
|---|---|---|---|---|---|
| **Dreamina Seedance 2.5** (`...-2-5-260628`) | T2V, I2V first frame, I2V first+last frame, R2V omnie, edição, extensão | **4–30 s** (ou `-1` = o modelo escolhe) | 480p / 720p / 1080p / 4K (1080p e 4K em **10-bit, H.265/HEVC**) | `mp4` (default), `mov` | [1][6] |
| **Dreamina Seedance 2.5 Flash** (`...-2-5-flash-261115`) | os mesmos | 4–30 s | 480p / 720p | `mp4`, `mov` | [1][6] |
| **Dreamina Seedance 2.0** (`...-2-0-260128`) | T2V, I2V first frame, I2V first+last frame, R2V omnie, edição, extensão | **4–15 s** (ou `-1`) | 480p / 720p / 1080p / 4K | `mp4` | [1][6] |
| **Seedance 2.0 Fast / Mini** | I2V first frame, T2V | 4–15 s | 480p / 720p | `mp4` | [1][2] |
| **Seedance 1.0 pro / pro fast** | T2V, I2V first frame, I2V first+last frame | 2–12 s | 480p / 720p / 1080p | `mp4` | [1][2] |

[observado] A série 2.0 foi lançada com geração **directa de áudio-vídeo** com durações de
**4 a 15 s** e resoluções nativas de **480p e 720p** [5].

[observado] O `mov` é **H.264 + YUV 4:4:4 + PCM** e é recomendado para edição e extensão;
alguns players não o reproduzem [1]. O `mp4` é o default e é o formato que o repo precisa,
porque o `montar-film.ps1` normaliza tudo para 1920×1080 / 25 fps / H.264 [1].

[observado] **A saída nativa é 24 fps**: a fórmula de `frames` do API é
`frames = duration × frame rate (24)` e a duração devolvida é `frames ÷ 24` [1]. O
Dreamina web anuncia "frame rate to up to 60 FPS" como benefício de plano [8] — isso é
interpolação do produto, não a taxa nativa do modelo.

[observado] As proporções suportadas são `21:9`, `16:9`, `4:3`, `1:1`, `3:4`,
`9:16` e `adaptive`; a série 2.5 aceita qualquer proporção no intervalo **[0.4, 2.5]**
[3][6].

### 2.2 Custo: como se paga

[observado] A facturação de vídeo da ModelArk é **token rate × token consumo**, com o consumo
estimado por `(duração de vídeo de entrada + duração de vídeo de saída) × largura × altura ×
frame rate ÷ 1024`; o consumo real vem em `usage.completion_tokens` [2].

Taxa de token (USD por milhão de tokens), sem vídeo de entrada [2]:

| Modelo | 480p e 720p | 1080p | 4K |
|---|---|---|---|
| `dreamina-seedance-2-5-260628` | 10,70 | 11,70 | 4,70 |
| `dreamina-seedance-2-5-flash-261115` | 7,00 | — | — |
| `dreamina-seedance-2-0-260128` | 7,00 | 7,70 | 4,00 |
| `dreamina-seedance-2-0-fast-260128` | 5,60 | — | — |
| `dreamina-seedance-2-0-mini-260615` | 3,50 | — | — |

Preço por vídeo (exemplo do vendor: 5 s, 16:9, sem vídeo de entrada), em USD [2]:

| Modelo | 480p | 720p | 1080p | 4K |
|---|---|---|---|---|
| Seedance 2.5 | 0,514 (0,103/s) | 1,156 (0,231/s) | 2,843 (0,569/s) | 4,568 (0,914/s) |
| Seedance 2.5 Flash | 0,34 (0,07/s) | 0,76 (0,15/s) | — | — |
| Seedance 2.0 | 0,35 (0,07/s) | 0,76 (0,15/s) | 1,87 (0,37/s) | 3,89 (0,78/s) |
| Seedance 2.0 Fast | 0,28 (0,06/s) | 0,60 (0,12/s) | — | — |
| Seedance 2.0 Mini | 0,18 (0,04/s) | 0,38 (0,08/s) | — | — |

[inferência] Um clip de **6 s a 720p** custa, pela taxa por segundo do próprio vendor:
Seedance 2.5 ≈ **1,39 USD**, 2.0 Fast ≈ **0,72 USD**, 2.0 Mini ≈ **0,48 USD**; três clips
nesta peça ≈ **4,16 / 2,16 / 1,44 USD** respectivamente. A comparação com o que o repo já
mediu está na §2.4.

[observado] Com **vídeo de entrada** o preço sobe: para a série 2.5 a 720p, um vídeo de 5 s
de saída custa entre **1,244 e 4,838 USD** conforme a duração da entrada (2 s a 30 s), e
aplica-se um **consumo mínimo de token** quando há vídeo de entrada [2]. Para os clips do
pitch não há vídeo de entrada — só a imagem de referência — por isso o preço é o da tabela
acima [1][2].

[observado] **Activação**: para usar os modelos 2.5/2.0 é preciso saldo BytePlus **> 30 USD**,
ou um plano de poupança de IA de nível 30 USD, ou um *resource pack* de Seedance com quota
[1].

### 2.3 A via web: créditos e promoções

[observado] Preços de referência mensais nos EUA (renovação) e créditos incluídos [8]:

| Plano | Mensal | Créditos/mês |
|---|---|---|
| Basic | 15 USD | 1 575 |
| Standard | 36 USD | 3 885 |
| Advanced | 79 USD | 8 645 (até 59 000 em escalões) |
| Ultra | 520 USD | 59 000 |

[observado] Cada plano traz janelas de **"unlimited generations"** por modelo e resolução —
por exemplo Seedance 2.5 720p com 7 dias no Advanced, 2.0 720p com 14 dias no Advanced e
30 dias no Ultra [8]. A promoção em curso no acesso a esta página é de **2026.12.1 a
2026.12.7** [8].

[observado] A taxa efectiva por segundo-generator na oferta de Outubro de 2026, no plano Basic
mensal do primeiro mês a 720p: **Seedance 2.5 = 0,0068 USD/s**, 2.0 = 0,0031 USD/s,
2.0 Fast = 0,0015 USD/s, 2.0 Mini = 0,0009 USD/s; a mesma página regista a primeira
mensalidade de **0,29 USD** (98% de desconto) e diz que o fim da oferta não está confirmado
[6]. São taxas promocionais de uso dentro da subscrição, não compras avulsas [6].

### 2.4 Comparação com o custo já medido no repo

Fatos medidos, lidos nos recibos do serviço e registados em `docs/pitch/video-story.md` §7 e
em `docs/pitch/video-story/story_script.json`:

| Via | Configuração | Custo medido | Resultado medido |
|---|---|---|---|
| MiniMax-H3 | 2K · 15 s | 1950 créditos | 402 recusado |
| MiniMax-H3 | 2K · 10 s | 1300 créditos | 402 recusado (02/12) |
| MiniMax-H3 | 768P · 15 s | 1200 créditos | 402 recusado |
| MiniMax-H3 | 768P · 6 s | 480 créditos | 402 recusado |
| MiniMax-Hailuo-2.3 | 1080P · 6 s | — | aceite (7 clipes), pago pelo Token Plan legado |
| Bailian `wan3.0-video` | 5 s | — | 429, pool mensal até 23/12 |

[observado] **O preço do H3 a 2K com 10 s foi medido a 02/12/2026**: o serviço respondeu que a
tarefa custa **1300 créditos** e que o limite restante do M Plan somado aos créditos da conta não a
cobre. O valor entra na tabela para que a comparação entre a via por fatura (a Dreamina) e a via
por cota (o H3) tenha o número do lado do H3.

[observado] A leitura do repo: o limite restante do Token Plan somado aos créditos fica
**abaixo de 480 créditos**, por isso o H3 está fechado em qualquer configuração; o
Hailuo-2.3 é a única via que o Token Plan legado paga [11].

[observado] O Hailuo-2.3 sai **mudo** — a locução e o *room tone* entram por cima na
montagem, e o som de oficina continua sintético [11].

[inferência] A via Dreamina é **facturação por conta, sem quota de plano**: 3 clips de 6 s
a 720p na série 2.5 ≈ **4,16 USD** [2], contra os 1950 créditos do H3 a 2K/15 s que o repo
não conseguiu pagar [11]. Isto muda a natureza do problema: não é "esperar que a cota
reponha", é "pagar uma fatura". A questão que fica para o dono: **é esta a via que se quer
pagar, e com que dinheiro** — o repo não decide isso.

## 3. Few-shot prompting: fixar o mundo entre clipes

[observado] O vendor **não usa a expressão "few-shot"** nesta documentação. O mecanismo
equivalente chama-se **R2V (reference-to-video) omnie**, e é ele que faz o que o *few-shot*
faz: fixar personagem, ambiente e estilo entre clipes [1][3].

### 3.1 Os papéis que o modelo distingue

[observado] A série 2.5 separa as referências por **papel**, e cada papel resolve um
problema diferente [3]:

| Papel | O que fixa | Como se escreve |
|---|---|---|
| **Subject reference** | a identidade de um sujeito — pessoa, objecto, cena, personagem virtual — a partir de imagem, de vídeo, ou de imagem + áudio | "Use the technician in Image 1 as the subject" |
| **Motion reference** | o movimento e a informação dinâmica de um vídeo: acção, expressão, **movimento de câmara**, ritmo | "Refer to the camera movement in Video 1" |
| **Style reference** | o estilo visual de uma imagem ou de um vídeo (e pode ser combinado com subject) | "Refer to Image 1 for lighting and filters" |
| **Audio reference** | música, diálogo, voz, timbre | "Audio 1 is the ambience" |
| **Storyboard reference** | subjects, composição, acções, plot e progressão de cenas | "Construct the plot according to the storyboard" |
| **Keyframe reference** | uma ou mais imagens usadas como keyframes; o vídeo **alinha** com elas | "Use Images 1 to 7 in order as keyframes" |

[observado] Duas famílias de tarefa, com consequências diferentes [3]:

- **Locked** (edição, first/last frame, extensão): o input é colocado estritamente na
  timeline; a **proporção fica bloqueada** (`ratio` tem de ser `adaptive`) e, na edição, a
  duração fica bloqueada (`duration` tem de ser `-1`).
- **Unlocked** (reference, storyboard, keyframes): o input é referência semântica; a
  proporção e a duração ficam livres.

[observado] Para I2V de first frame, a proporção é a da imagem de first frame e a
**duração é definida pelo utilizador** [3].

### 3.2 Quantas referências, e quais

[observado] Limites por pedido [1][3]:

| Tipo de activo | Seedance 2.5 | Seedance 2.5 Flash | Seedance 2.0 |
|---|---|---|---|
| Imagens | **30** | 10 | **9** |
| Vídeos | 10 | 5 | 3 |
| Clips de áudio | 10 | 5 | 3 |

[observado] Recomendações de preparação, do vendor [3]:

- **1–8 sujeitos** em referência de imagem é o que costuma correr bem; com **9–12** a
  estabilidade cai e é preciso repetir a tentativa.
- Com **1–5 sujeitos** aceita-se referência multi-vista; **acima de 5**, a referência de
  vista única é mais estável — e se forem precisas várias vistas, use imagens separadas
  em vez de uma imagem com várias vistas_.
- Referência de vídeo de sujeito: **5–10 s** é o que funciona melhor; mais tempo reduz a
  estabilidade.
- Storyboard multi-painel: **15 painéis ou menos**; prefere-se *line-art* e sem texto
  desenhado no painel.
- Vídeo para edição: **20 s ou menos**.

[observado] Para a série **2.0** (e é o que o repo tem à frente), a receita é diferente e
mais apertada: **não usar imagens multi-vista como referência de personagem** — o modelo
identifica-as como vários sujeitos e o *ID drift* piora. A receita é **headshot + foto de
corpo inteiro**, com a cabeça grande no enquadramento e o prompt a dizer explicitamente qual
imagem é o que [3][4].

[observado] A configuração de activos recomendada para 2.0 é de **4–5 assets no total**:
1–2 imagens de personagem, 1 imagem de ambiente, 1 vídeo de movimento de câmara e 1 clip de
áudio — e o vendor desaconselha explicitamente usar o limite máximo de activos [4].

[observado] Na série 2.5, a **ordem de envio** é semântica: os activos são numerados pela
ordem de upload (`Image 1`, `Video 1`, `Audio 1`) e cada um tem de ser ligado no texto
a um papel; escrever o nome do personagem **dentro da imagem** em vez de o escrever no
prompt é desaconselhado, porque provoca confusão e duplicação de personagens [3].

[observado] A **2.5 é a única das duas que aceita multi-vista** em referência de sujeito; a
2.0 não a recomenda [3]. A 2.5 também aceita qualquer proporção de saída no intervalo
[0.4, 2.5] através dos activos de entrada, ao passo que a 2.0 só tem seis fixas [3].

### 3.3 O que isto significa para o repo

[inferência] O regime do repo — **few-shot prompting** — traduz-se assim, com o que já
existe em `docs/pitch/frames/nano-*.jpg` (21 imagens, 2720×1536, medidas):

| Papel | Activo no repo | Para que serve |
|---|---|---|
| Subject reference | `nano-A4`, `nano-B2`, `nano-E4` (mãos, corredor, entrada) | fixar a personagem e o traje (fardas navy, capacete amarelo) entre clipes |
| Scene / environment reference | `nano-A1`, `nano-A2`, `nano-C1`, `nano-D1` | fixar o galpão, a luz e a paleta |
| Style reference | uma das acima, mais a frase de estilo do prompt | fixar teal-and-amber, 35 mm anamórfico, grão fino |
| Keyframe reference | `nano-*` como keyframes em ordem | fixar a composição de cada plano (alinha estritamente) |

[inferência] A regra prática que sai disto, e que vale para as 3 cenas da §5: **uma imagem de
referência por cena**, com a sua função declarada no prompt ("Image 1 is the subject",
"Image 2 is the location"), e **um movimento de câmara por cena** — o vendor diz
explicitamente que pedir push + pull + pan em simultâneo no mesmo plano aumenta a
instabilidade [4].

[observado] Um limite que o repo tem de respeitar: a série 2.0 e a 2.5 **não aceitam
directamente imagens ou vídeos de referência com rostos humanos reais** [1]. As imagens do
repo são sintéticas, com rostos gerados — mas isso tem de continuar a ser verdade, e
qualquer material real de visita técnica não pode entrar como referência [1][11].

## 4. Vocabulário de câmara e de luz

### 4.1 Câmara: o que o modelo reconhece

[observado] A série 2.5 aceita directamente no prompt: **planos** (*extreme wide shot*,
*wide shot*, *medium shot*, *medium close-up*, *close-up*), **movimentos** (*push in*,
*pull out*, *pan*, *track*, *follow*, *orbit*, *dive*, *pull back*, *tilt up*, *handheld
shake*) e **ângulos** (*low angle*, *overhead shot*, *first-person perspective*) [3].

[observado] Também directamente: *one-shot / long take*, *Hitchcock zoom / dolly zoom*,
*aerial perspective*, *FPV*, *bullet time*, *handheld shot*, *speed ramp* [3].

[observado] Para termos técnicos, a regra é **termo + explicação** — por exemplo "Rack
focus: the focus shifts smoothly; the trees that were originally clear in the foreground
become blurred, while the character in the background gradually becomes clear" [3].

[observado] Em transições: especificar **o ponto e o método** — "At the 5-second mark, the
camera quickly transitions leftward using a left wipe combined with a natural dissolve" [3].

[observado] Em 2.0, o aviso é mais apertado: **um só tipo de movimento de câmara por
plano** [4]. E o contrato do repo já diz o mesmo — "uma acção dominante e um movimento de
câmara principal por plano" (`docs/pitch/video-plano.md` §1) [12].

[observado] **Não há controlo estruturado de câmara nas séries 2.0/2.5.** O parâmetro
`camera_fixed` existe apenas em **Seedance 1.0 pro / 1.0 pro fast**, com a ressalva de que
não é suportado em cenários com imagem de referência e de que o resultado não é garantido
mesmo quando fixado [1]. Tudo o que a §5 pede — *crane*, *arc*, *tilt down*, *dolly*,
*handheld* — é movimento escrito em texto, não um campo do API [1][3].

### 4.2 Luz

[observado] O vendor **não publica um vocabulário de iluminação** como publica o de câmara.
O que publica é que a luz é um eixo de referência: "Refer to Image 1 for lighting and
filters", "Refer to the lighting direction and lighting changes in Video 1" [3][4].

[observado] As palavras de qualidade de imagem que o vendor lista são: *HD*, *rich
details*, *cinematic texture*, *natural colors*, *soft lighting* [4].

[observado] O exemplo do guide usa a gramática de chave/luz ambiente: "Cool blue moonlight
serves as the key light, while soft, warm yellow light spills from the cabin window" [3].

[observado] O que o repo já fixou como direção de arte, e que as 3 cenas mantêm: paleta
**teal-and-amber**, **35 mm anamórfico**, profundidade de campo curta, **grão fino**,
**névoa volumétrica** (`docs/pitch/video-plano.md` §1) [12].

[inferência] Vocabulário de luz dramática para este repo — **não vem do vendor**, vem das
duas peças que o repo já tem e que resultam do mesmo registo visual. A usar com a gramática
de "termo + descrição" que o vendor prefere [3]:

| Efeito | Framing em inglês | Nota |
|---|---|---|
| Key dura com sombra profunda | "a hard key light from camera left, deep teal shadows filling the rest of the frame" | modelar mãos e metal |
| Practical (lâmpada no plano) | "a single warm practical overhead lamp carving a hard pool of light out of the dark" | é a luz que já existe no repo |
| Contraluz / *rim* | "a hard rim light separating the silhouette from the background" | o registo do skid herói |
| Volumétrico | "dust hanging in the air so the light reads volumetric" | coerente com a névoa do storyboard |
| *Backlight* por janela | "cold daylight pouring through tall industrial windows, raking across the wet concrete" | o blue hour do repo |
| Practical de câmara na mão | "a warm handheld work light raking from the side" | o macro das mãos |

### 4.3 Como escrever o prompt: a fórmula

[observado] Fórmula do vendor para 2.5, em duas camadas [3]:

1. **Resumo de uma frase**: *Subject + Location + Event + Genre/Style + Camera movement*.
2. **Descrição detalhada**: *timeline* de shots (ou timestamps de segundo inteiro) com
   visuals, movimento de câmara, acções, diálogo e efeitos de cada segmento.
3. **Notas adicionais**: tudo o que tem de se manter consistente (ângulo, movimento,
   ambiente, som, atmosfera).

[observado] Para 2.0, a fórmula avançada é: *subject preciso + detalhe da acção + cena e
ambiente + luz e tom + movimento de câmara + estilo visual + qualidade de imagem +
constraints* [4].

[observado] Timestamps: 2.5 responde a timestamps de segundo inteiro; **2.0 só responde a
números de shot** [3].

[observado] Sobre controlos negativos: o vendor diz para usar **descrições positivas** e
só suporta controlo negativo para **legendas** (*"no subtitles"*) e **áudio** (*"no BGM"*,
*"No audio"*) [3]. Ver §6.

## 5. As 3 cenas a seguir (prontas a colar)

### 5.1 O que estas cenas são, e o que não são

[observado] As 3 cenas **não repetem** nada do que já está no repo:

| Não repetir | Composição existente | Como estas cenas se distinguem |
|---|---|---|
| Storyboard de 10 imagens (`docs/pitch/frames/broll-*.jpg`) | BN-01 chão azul (wide rasante, blue hour) | DV-01 é **plano alto em picado** do chão de montagem, visto de cima — não rasante |
| | BN-03 mãos no caixote (macro) | DV-02 é **macro de medição** (comparador) — não há caixote nem procura |
| | BN-06 dedo no temporizador (macro) | DV-02 não tem ecrã nem temporizador: mede metal com um instrumento |
| | BN-09 cadeia de valor (aérea exterior) | DV-01 é **interior**, dentro do galpão |
| | BN-10 skid herói (noite, produto) | DV-03 é **corredor com gente**, de noite, sem skid |
| Os 3 beats do filme de 18 s | chão (BN-01) → método (BN-06) → dado (BN-10) | DV-01 escala, DV-02 mede, DV-03 atravessa: nenhum é chão, método ou dado |

[observado] As referências nano vivem em `docs/pitch/nano-banana/pedido-1.json`,
`pedido-2.json` e `pedido-3.json`; as imagens renderizadas estão em
`docs/pitch/frames/nano-*.jpg` (2720×1536, medido) [13].

[observado] **As 3 cenas pedem 1080p, não 720p.** O filme é de 1920×1080, como o de 18 s
que já está no repo; a 720p os clipes do filme seriam ampliados. O vendor manda reduzir a
referência para não exceder a resolução de saída e avisa que uma referência mais alta produz
texturas tipo impressão digital [3][9] — as referências nano têm 2720×1536, e a 1080p esse
problema é mais raro.

[inferência] **O que não entra:** um negative prompt. A regra do repo para a imagem é
descrever o que se quer, não o que se proíbe, e por isso os 3 prompts abaixo descrevem as
superfícies como *blank and unmarked* em vez de escrever "no text". Se um take vier com
legendas fantasma, o vendor documenta a ferramenta certa para isso — ver §6.

### 5.2 DV-01 — O galpão inteiro (plano alto de *overview*)

| Campo | Valor |
|---|---|
| **ID** | DV-01 |
| **Prova no pitch** | que a operação é um chão grande e organizado, e que o método se aplica à planta inteira — não a uma mesa |
| **Duração alvo** | 6 s |
| **Referência** | `nano-E4-ponte-do-plano-a-obra.jpg` (`pedido-3.json`) — a prancha de plano à entrada da fábrica, com o trabalhador a caminhar para a máquina · URL público: `https://matheusmendes720.github.io/tw-automacao-hackathon/frames/nano-E4-ponte-do-plano-a-obra.jpg` |
| **Câmara** | *crane up* + *tilt down* até *overhead shot* |
| **Modo API** | `content` com `role: first_frame`, `ratio: adaptive`, `duration: 6`, `resolution: 1080p`, `generate_audio: false` [1] |

```
Extreme wide shot of an industrial assembly hall. The camera cranes straight upward from beside the planning board at the factory entrance and tilts down into a high bird's-eye view of the whole floor, in one continuous movement. The board's card slots are blank and unmarked, and the frame resolves into long rows of steel workbenches, a crane rail, a half-assembled pumping skid on wheeled carts, and two small figures in navy coveralls and yellow hard hats walking between the benches. Cool daylight pours through tall windows on the left; warm pendant lamps run down the centre; dust hangs in the air so the light reads volumetric. Wet concrete reflects both sources. Teal and amber grade, 35 mm anamorphic rendering, fine film grain, blank unprinted surfaces throughout, pure photography.
```

### 5.3 DV-02 — A medição (plano macro nas mãos)

| Campo | Valor |
|---|---|
| **ID** | DV-02 |
| **Prova no pitch** | que a medição é física, repetível e feita com instrumento — a peça que falta mede-se, não se chuta |
| **Duração alvo** | 6 s |
| **Referência** | `nano-A4-manutencao-preventiva.jpg` (`pedido-1.json`) — luvas de trabalho a segurar um comparador contra uma flange · URL público: `https://matheusmendes720.github.io/tw-automacao-hackathon/frames/nano-A4-manutencao-preventiva.jpg` |
| **Câmara** | *arc* lento contínuo em torno das mãos, com *rack focus* da malha do pulso para a agulha do comparador |
| **Modo API** | `content` com `role: first_frame`, `ratio: adaptive`, `duration: 6`, `resolution: 1080p`, `generate_audio: false` [1] |

```
Extreme close-up, macro. The camera makes one slow continuous arc around gloved hands and racks focus from the nearest knuckle to the dial indicator needle. Oil-stained work gloves hold a dial gauge pressed against a metal flange on a pump; the needle settles and the mechanic's wrist steadies. A warm handheld work light rakes from the side, catching fine dust on the steel, while the dim machine hall behind falls into deep teal shadow and soft bokeh. Skin, glove seams, knurled grip and scratched metal read in sharp detail. Natural skin tones, teal and amber grade, 35 mm anamorphic rendering, very shallow depth of field, fine film grain, blank unprinted surfaces throughout, pure photography.
```

### 5.4 DV-03 — A travessia (movimento dinâmico de fecho)

| Campo | Valor |
|---|---|
| **ID** | DV-03 |
| **Prova no pitch** | que quando o chão para, o método escrito diz o que fazer a seguir — a paragem deixa de ser perda de tempo |
| **Duração alvo** | 6 s |
| **Referência** | `nano-B2-paragem-nao-planeada.jpg` (`pedido-1.json`) — corredor de fábrica à noite, máquina parada e apagada, técnico a caminhar com a bolsa de ferramentas · URL público: `https://matheusmendes720.github.io/tw-automacao-hackathon/frames/nano-B2-paragem-nao-planeada.jpg` |
| **Câmara** | *dolly* rápido à frente a nível de cintura, com sensação de *handheld* e *motion blur* nos bordes do quadro |
| **Modo API** | `content` com `role: first_frame`, `ratio: adaptive`, `duration: 6`, `resolution: 1080p`, `generate_audio: false` [1] |

```
Low tracking shot at night. The camera dollies fast down the factory floor at waist height and follows the technician, handheld-feel with slight motion blur at the frame edges. A single overhead lamp throws a hard pool of warm light on the wet concrete and deep teal darkness swallows the rest of the corridor. On the right a large machine stands stopped and dark, its silhouette cutting the light; ahead, a technician in navy coveralls, yellow hard hat and gloves walks toward it with a tool bag swinging at his side. Footsteps and the hall hum fill the space. Shallow depth of field, teal and amber grade, 35 mm anamorphic rendering, fine film grain, high contrast, blank unprinted surfaces throughout, pure photography.
```

### 5.5 Verificação de cada take

[observado] O mesmo protocolo que o repo já aplicou ao filme de 18 s, com os comandos
executados sobre `docs/pitch/video-story/output/videos/pauta-chao-azul.mp4` para fixar o
formato de saída [11][14]:

**1. Duração, resolução e fps**

```bash
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,nb_frames \
  -of default=nw=1 <clip.mp4>
```

Saída medida no clip de referência do repo: `duration=5.875000`, `width=1924`,
`height=1080`, `r_frame_rate=24/1`, `nb_frames=141`, `codec_name=h264` [14]. Para um
take Dreamina: a **duração tem de dar 6,000 s** (o `-1` deixa o modelo escolher), a
resolução tem de bater certo com o pedido (1280×720 a 720p, 1920×1080 a 1080p), e o fps
nativo é **24**, não 25 — a normalização para 25 fps é do `montar-film.ps1`, não do
modelo [1][11].

**2. Teste de movimento de câmara aos 0,4 s e 5,6 s**

```bash
ffmpeg -y -hide_banner -loglevel error -ss 0.4 -i <clip.mp4> -frames:v 1 /tmp/m_04.png
ffmpeg -y -hide_banner -loglevel error -ss 5.6 -i <clip.mp4> -frames:v 1 /tmp/m_56.png
ffmpeg -hide_banner -i /tmp/m_04.png -i /tmp/m_56.png -lavfi psnr -f null NUL
```

[observado] O clip de referência do repo devolveu `PSNR average:10.24 dB` entre os dois
quadros — uma diferença grande, que é o que prova que a câmara se mexeu [14]. Um take em
que a câmara ficou parada dá um PSNR alto (quadros quase iguais). Se o PSNR vier baixo mas
os quadros forem o mesmo enquadramento com um objeto a mexer, o movimento é do sujeito e
não da câmara: é aí que se reescreve a frase do movimento, não o resto do prompt [3][4].

**3. Antes de gravar no pitch**

[observado] Verificar: nenhum texto legível, logótipo ou marca de plataforma; nenhuma
subtitulo; nenhuma mão com dedos a mais ou colados; nenhum quadro duplicado de personagem;
e o som — com `generate_audio: false` o clip tem de sair mudo, porque a locução PT-BR e o
*room tone* entram por cima na montagem [1][11].

### 5.6 O que aconteceu na prática (01/12/2026)

[observado] A via Dreamina **não tem via programática** — o catálogo de connectors devolve vazio
para `seedance`/`dreamina`/`volcengine`/`ark` e não há chave Ark/Volcengine no ambiente — e a
conta do dono ficou **sem créditos**: só foi possível rodar o **DV-01** na plataforma, e esse
ficheiro não chegou a este repo [1][2].

[observado] Os **três clipes** que compõem o segundo filme do insert saíram do
**MiniMax-Hailuo-2.3**, com **os prompts desta §5 tal e qual** e as mesmas imagens de referência
da série nano (`nano-E4`, `nano-A4`, `nano-B2`). A única adaptação foi no DV-03: a frase de
som (*"Footsteps and the hall hum fill the space"*) foi retirada, porque o Hailuo-2.3 sai mudo e
a pista não se aplicaria [11].

[observado] **O prompt é transportável:** o texto escrito para o Seedance, com uma imagem de
referência como *first frame*, correu no Hailuo-2.3 sem reescrita e produziu o movimento pedido —
*crane up* e *tilt down* no DV-01, arco em torno das mãos no DV-02, *dolly* à cintura no DV-03. O
que o repo aprende é que **a direcção de cenas e o modelo são duas coisas separadas**: a
primeira escreve-se uma vez; a segunda escolhe-se conforme a cota e o orçamento.

| Cena | Modelo | `task_id` | `node_id` | Medido |
|---|---|---|---|---|
| DV-01 | MiniMax-Hailuo-2.3 · 1080P · 6 s | `469468099293548` | `469469898416351` | 5,875 s · 1912×1080 · 24 fps · PSNR 8,55 dB |
| DV-02 | MiniMax-Hailuo-2.3 · 1080P · 6 s | `469468127318260` | `469469634814057` | 5,875 s · 1912×1080 · 24 fps · PSNR 8,53 dB |
| DV-03 | MiniMax-Hailuo-2.3 · 1080P · 6 s | `469468384121067` | `469470438715587` | 5,875 s · 1912×1080 · 24 fps · PSNR 12,58 dB |

[observado] O resultado está medido em `docs/pitch/video-story.md` §11 e no bloco `filme_dv` de
`docs/pitch/video-story/story_script.json`; o filme montado tem 18,000 s, 1920×1080, 25 fps e
−16,3 LUFS.

## 6. O que costuma correr mal

[observado] Cada item abaixo é um problema documentado pelo vendor, com a causa e a
correcção que o próprio vendor dá.

### 6.1 Personagem inconsistente entre clipes

[observado] **Sintoma**: o primeiro personagem a aparecer é substituído por outro
referenciado; ou o rosto muda a meio (ID drift) [3][4].

[observado] **Causa e correcção**: enviar os activos **pela ordem em que os sujeitos
aparecem** e renumerar imagem e áudio no prompt para manter o mapeamento um-para-um [3];
para a série 2.0, preparar um **headshot** com o rosto grande e usar **headshot + corpo
inteiro**, e **não** usar imagens multi-vista como referência de personagem [4]; e não
escrever o nome do personagem dentro da imagem em vez de o escrever no prompt [3].

[observado] **Limite de pessoas**: acima de **4 personagens de referência** a estabilidade
cai e o vídeo pode ter o número errado de pessoas ou personagens duplicadas; a mitigação é
gerar as imagens por grupos de no máximo 4 e depois gerar o vídeo a partir dessas imagens
[4].

### 6.2 Câmaras impossíveis

[observado] **Causa**: contradições no prompt e movimento de câmara irreal; pedir push +
pull + pan em simultâneo aumenta a instabilidade [4]. [observado] O vendor de 2.5 repete
o aviso: "Avoid inconsistencies in the prompt: make sure the prompt does not contain
contradictions or unreasonable camera movement and motion design" [3].

[inferência] A regra prática que sai daqui e que as 3 cenas já cumprem: **uma câmara por
plano, nomeada, com uma velocidade e uma direcção** ("cranes straight upward ... and tilts
down"), e nenhum segundo movimento a competir [3][4][12].

### 6.3 Texto e logótipos fantasma

[observado] **Legendas**: podem aparecer mesmo com a instrução de não as ter, e o vendor
diz que o problema **não pode ser eliminado completamente**; as mitigações são não repetir
palavras de diálogo depois da fala, não prender descrição de tom ou acção a palavras
específicas, e usar o formato "Character's line (emotion): content"; e um vídeo de
referência com legendas pode sobrepor a instrução [3]. [observado] Para a série 2.0, a
mitigação adicional é gerar **em horizontal** — a probabilidade de legendas em paisagem é
significativamente menor do que em retrato [4].

[observado] **Logótipos e marcas de plataforma**: aparecem sem serem pedidos; a instrução
correctiva é declarar "Do not generate watermarks" e "Do not generate Logos" [4].

[observado] **Erros de ortografia no texto**: o modelo substitui, acrescenta ou omite
letras; a correcção é dar o texto correcto como **imagem de referência** [3].

[observado] **Texturas tipo impressão digital**: com uma imagem de referência de alta
resolução, aparecem padrões de impressão digital em áreas de textura densa; a correcção é
**reduzir a referência para não exceder a resolução de saída**, e o problema ocorre menos
a 1080p do que a 720p [3].

[inferência] Para este repo, o que fica por decidir: os 3 prompts da §5 **não** levam
negative prompt, porque a regra do repo para a imagem é descrever o que se quer. Se um take
vier com legendas fantasma, o vendor documenta a ferramenta certa — *"no subtitles"* — e o
repo já sabe que o *negative control* do Dreamina só cobre **legendas e áudio**, não texto
de superfície [3]. Essa é a decisão do dono quando o take falhar; até lá, o prompt fica
descritivo.

### 6.4 Mãos deformadas

[observado] O vendor inclui na sua lista de exclusões de exemplo exactamente
*"hand clipping, extra fingers, fused fingers, malformed hands"*, ao lado de
*"collapsed faces, distorted features"* e *"rapid cuts, frame skips, severe camera shake,
flicker, subtitles, text, logos, and watermarks"* [3]. É a lista de exclusões do próprio
exemplo do guide: o vendor sabe que são falhas caracteristicas e escreve-as em modo
negativo.

[inferência] Para o repo, a mitigação prática tem duas partes: escrever a acção da mão de
forma simples e mecânica ("the needle settles and the mechanic's wrist steadies") em vez
de multi-movimento, e escolher para DV-02 uma referência cujas mãos já estão correctas e
bem iluminadas — o que é o caso de `nano-A4-manutencao-preventiva.jpg`.

### 6.5 Outros

[observado] **Deriva de estilo entre 2.0 e 2.5**: a mesma imagem e o mesmo prompt produzem
estilos visivelmente diferentes; para reter o estilo da 2.0 numa tarefa 2.5, gerar o vídeo
com a 2.0 e usá-lo como entrada de extensão, com saída `mov` [3].

[observado] **BGM apesar de "no BGM"**: o modelo pode renderizar efeitos como música de
fundo; a correcção é enumerar os termos proibidos (*music, background music, BGM, score,
instrumental, melody, synth effects, ambient pad*) e repetir a restrição no início e no
fim do prompt [3]. [observado] Com `generate_audio: false` o problema desaparece na
origem [1].

[observado] **Ruído no fim do vídeo**: com narração, é comum haver cliques e cortes abruptos
no fim; corrigir em pós com *fade-out* de volume [4].

[observado] **Tarefas complexas instáveis**: uma única tarefa que junta referência e edição
produz artefactos; a solução é partir em tarefas mais simples encadeadas [3].

[observado] **Saltos de frame na emenda de extensões**: corrigir em pós alinhando keyframes
— cortar 6 frames do fim do segmento anterior e 1 do início do seguinte [4].

## 7. Lacunas

1. **Preços da Volcengine Ark em CNY**: a documentação da Volcengine é a versão chinesa da
   ModelArk e confirma que os modelos e as restrições são os mesmos [10], mas **não** foi
   possível extrair a tabela de preços em CNY da página de preços do Ark nesta sessão. O
   que está no ficheiro vem da tabela em USD da BytePlus [2].
2. **Caminho da Dreamina dentro do CapCut**: a plataforma Dreamina está em
   `dreamina.capcut.com` e o CapCut é da mesma casa [7][8], mas **não** foi confirmada com
   fonte a forma de acesso, o preço ou a cota dentro do CapCut.
3. **Preço de consumo da Dreamina no plano por créditos**: a página de preços diz que os créditos
   são usados nas tarefas elegíveis e lista as janelas de *unlimited generations*, mas
   **não** publica quantos créditos consome um clip de 6 s [8]. A única-figure por segundo
   documentada é a taxa promocial de Outubro [6].
4. **Fim da promoção de Outubro**: a página diz que a oferta começou a 21/10/2026 e que a
   data de fim **não está confirmada** [6].
5. **Texto de crédito na Dreamina web**: o `watermark` do API é o do modelo ("AI Generated"
   no canto) [1]; o que o plano remove é a marca da Dreamina nas descarregas [8]. Não
   confirmámos em que condições a marca do modelo é removida.
6. **Alcance da restrição a rostos reais**: a série 2.0/2.5 não aceita imagens com rostos
   humanos reais [1]; não foi verificado se a plataforma web aplica a mesma regra.
7. **Fps de saída da plataforma web**: a taxa nativa do modelo é 24 fps [1]; o "até 60 FPS"
   do plano é declarado como benefício de interpolação [8] — o valor exacto da
   interpolação não está publicado.
8. **Custo real dos 3 takes**: os preços da §2 são os do vendor para um exemplo de 5 s
   [2]; o custo efectivo dos 3 clips de 6 s é uma extrapolação da taxa por segundo
   [inferência], não uma fatura.
9. **Qual a via que o dono quer pagar**: a §2.4 mostra que o Dreamina sai do problema da
   quota e entra no da fatura. A decisão é do dono e não está tomada.
   [observado] Actualização de 01/12/2026: a via Dreamina foi tentada e ficou bloqueada por falta
   de créditos na conta; o segundo filme saiu no MiniMax. A decisão sobre a fatura do Dreamina
   continua em aberto — e com ela a comparação entre as duas vias, que só fica feita quando o
   DV-01 gerado na plataforma entrar no repo.
   [observado] Decisão de 02/12/2026: o **segundo filme fecha no MiniMax** — o DV-01 gerado na
   plataforma fica de fora e a comparação entre as duas vias espera pela reposição dos créditos,
   sem travar o pitch. A decisão sobre **pagar** a fatura do Dreamina continua em aberto.
10. **Material real de visita técnica**: ainda não existe, e não pode entrar como
    referência de imagem nas séries 2.0/2.5 por causa da restrição a rostos reais [1].

## Sources

Todas as fontes foram consultadas em **2026-12-01**.

1. BytePlus ModelArk — *Create a video generation task* (referência do API): capacidades por
   modelo, limites de referência, `duration`, `resolution`, `ratio`, `frames`,
   `camera_fixed`, `seed`, `generate_audio`, `watermark`, `output_format`,
   `omni_reference_task_type`, activação da conta. <https://ai.byteplus.com/ark/region:ap-southeast-1/docs/create-video-generation-task-api>
2. BytePlus ModelArk — *Model pricing* (modelos de vídeo): taxas de token, preços por vídeo
   e por segundo, fórmula de consumo, consumo mínimo, modo *draft*. <https://docs.byteplus.com/docs/en/modelark/model-pricing>
3. BytePlus ModelArk — *Dreamina Seedance 2.5 series prompt guide*: papéis de referência
   (subject, motion, style, audio, storyboard, keyframe), tarefas *locked* e *unlocked*,
   recomendações de número e duração de referências, vocabulário de câmara, timestamps,
   negative control, FAQ de falhas. <https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-5-prompt-guide>
4. BytePlus ModelArk — *Dreamina Seedance 2.0 series prompt guide*: fórmula avançada de
   prompt, movimento de câmara, palavras de qualidade e de constraint, configuração de
   activos, FAQ de *face reference*, legendas, logótipos, personagens duplicadas e ruído.
   <https://ai.byteplus.com/ark/region:ap-southeast-1/docs/seedance-2-0-prompt-guide>
5. ByteDance Seed — *Seedance 2.0: Advancing Video Generation for World Complexity*
   (publicação): lançamento na China em 2026-02, geração áudio-vídeo de 4 a 15 s, resoluções
   nativas 480p e 720p. <https://seed.bytedance.com/en/public_papers/seedance-2-0-advancing-video-generation-for-world-complexity>
6. Dreamina — *October Discount FAQ: Seedance prices, video costs and the $0.29 first month*:
   taxas por segundo-generator na oferta de Outubro de 2026 e limites da promoção.
   <https://dreamina.capcut.com/resource/dreamina-september-offer-faq-2026>
7. Dreamina — página de modelos: Seedance 2.5 e 2.0, Seedream, Nano Banana, GPT Image 2.5,
   clip de 30 s e as formas de referência. <https://dreamina.capcut.com/model>
8. Dreamina — *Pricing: Plans, Credits & Costs*: planos, créditos mensais, janelas de
   *unlimited generations*, benefícios (60 FPS, remoção de marca), datas da promoção.
   <https://dreamina.capcut.com/pricing/dreamina-price>
9. BytePlus ModelArk — *Video generation tutorial*: fluxo assíncrono (criar tarefa, consultar
   ou usar webhook), download do MP4 final, formatos de entrada e de saída.
   <https://ai.byteplus.com/ark/region:ap-southeast-1/docs/video-generation-tutorial>
10. Volcengine Ark — documentação do modelo de preços (versão chinesa da ModelArk; confirma
    os mesmos modelos Seedance 2.0/2.5 e os mesmos manuais). <https://docs.volcengine.com/docs/ark/model-pricing>
11. O custo e as limitações de cada via de vídeo, medidos nos recibos do serviço: MiniMax-H3
    a 1950/1200/480 créditos com 402, Bailian `wan3.0-video` com 429 até 23/12,
    Hailuo-2.3 aceite a 1080P/6 s e **mudo**, com som ambiente sintético.
    `docs/pitch/video-story.md` §2, §7 e §9; `docs/pitch/video-story/story_script.json`
    (campo `custo_medido`).
12. As regras de prompt, o mapa de beats e os 9 prompts I2VA já existentes (V1–V9), a paleta
    e a direcção de arte do storyboard: `docs/pitch/video-plano.md`.
13. O catálogo de prompts nano banana e as chaves de saída dos activos: `docs/pitch/nano-banana/pedido-1.json`,
    `pedido-2.json`, `pedido-3.json`; imagens renderizadas em `docs/pitch/frames/nano-*.jpg`
    (2720×1536, medido com `ffprobe`).
14. As medições do filme real (clipes brutos de 5,875 s, 1890×1080 e 1924×1080, 24 fps) e o
    pipeline de montagem e verificação: `docs/pitch/video-story/montar-film.ps1`,
    `docs/pitch/video-story/animatic.ps1`, `docs/pitch/video-story/story_script.json`.
    [observado] As medições deste ficheiro (duração, resolução, fps, PSNR dos quadros a
    0,4 s e 5,6 s) foram feitas com `ffprobe`/`ffmpeg` sobre
    `docs/pitch/video-story/output/videos/pauta-chao-azul.mp4`.
15. Dreamina — *How to Keep Character Consistent in Video*: o modo *ultra-long* com duração
    ajustável de **5 s a 180 s**, o clip único de 30 s com Seedance 2.5, e as oito técnicas
    de consistência de personagem (referência única para todas as cenas, controlos de
    identidade, o mesmo modelo em todo o projecto). <https://dreamina.capcut.com/ai-video/how-to-keep-character-consistent-in-video>

---

*Escrito em 01/12/2026 sobre a branch `task/pitch-nano-imagens`. O material descrito aqui é
**gerado por IA** e não é filmado na TW; o som de oficina continua sintético. Sem commit e
sem push: este ficheiro fica para revisão do dono.*
