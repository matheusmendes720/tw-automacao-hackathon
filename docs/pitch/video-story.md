# Insert do pitch em vídeo — o filme real (18 s) e o animatic (24 s)

> Peça de pitch: material de demonstração do **PAUTA** (TW Automação). Repo **público** com
> direitos reservados: o material do cliente — a demanda e os dados internos da operação —
> não está aqui (item 5.1.f do Regulamento).
> Complemento de `docs/pitch/b-roll-pauta-5min.md` (o roteiro de 45 s) e de `docs/pitch/video-plano.md`
> (os batches de vídeo quando a cota repor).

## TL;DR

Há **três artefactos** neste pacote, e a diferença entre eles é a diferença entre um
storyboard e um plano rodado:

| | Animatic | **Filme real** | **Filme DV** |
|---|---|---|---|
| O que é | stills com movimento de câmara (Ken Burns) | **vídeo gerado por IA**, com câmara em movimento | **vídeo gerado por IA**, noutro registo visual |
| Duração | 24,000 s = 4 beats × 6 s | **18,000 s** = 3 clipes × 6 s | **18,000 s** = 3 clipes × 6 s |
| Imagem | os 10 quadros do storyboard | 3 clipes **Hailuo-2.3** em first-frame | 3 clipes **Hailuo-2.3** sobre as cenas DV-01 a DV-03 |
| Ficheiro | `output/final_video.mp4` | `output/pauta-film.mp4` | `output/pauta-film-dv.mp4` |
| Legendado | `output/final_video-legendado.mp4` | `output/pauta-film-legendado.mp4` | `output/pauta-film-dv-legendado.mp4` |
| Legendas | `output/final_video.srt` (4 cues) | `output/pauta-film.srt` (3 cues) | `output/pauta-film-dv.srt` (3 cues) |
| Áudio | locução + room tone sintético | locução + room tone sintético | locução + room tone sintético |
| Pipeline | `animatic.ps1` | `montar-film.ps1` | `montar-film.ps1 -Corte corte-dreamina.json` |

Os dois: 1920×1080, 25 fps, H.264, estéreo 48 kHz, **−16,5 LUFS**, legendas PT-BR com tempos
medidos (nunca estimados).

**O filme real (18 s) é o que se projeta.** Três clipes de 6 s com movimento de câmara genuíno,
gerados a partir dos quadros BN-01 (chão), BN-06 (dado vivo) e BN-10 (skid herói) — problema →
mecanismo → resultado. O Hailuo-2.3 sai **mudo**, por isso a locução PT-BR entra por cima.

**O filme DV é o mesmo insert noutro registo visual** (§11): as 3 cenas escritas para a Dreamina
(plano alto do galpão → macro da medição → travessia de fecho), geradas no mesmo modelo e
montadas com a mesma locução — 18,000 s, com ficheiro, legendas e receipts próprios.

**Como foi possível:** o MiniMax-H3 está fechado por créditos (§7 mede o porquê) e o Bailian tem o
pool mensal esgotado. O **Hailuo-2.3 é a única via que o Token Plan legado paga** — passou à
primeira, sem custo de créditos. O animatic ficou pronto antes disso e é a rede de segurança: o
corte está feito, a locução está feita, e cada clip real entra no ponto de corte já desenhado.

## 1. O corte: 4 beats, 6 s cada

A ordem dos segmentos segue a prioridade que o dono fixou para o batch 1: as **3 cenas mais
importantes** primeiro (chão → dado vivo → show-up), com a cena da peça que falta entre o chão e
o dado vivo, porque é o que dá sentido ao tempo medido.

| # | Timecode | Quadro | Movimento | Beat | Fala | Fala (s) |
|---|---|---|---|---|---|---|
| 01 | 00:00–00:06 | `broll-01-chao-azul.jpg` | push in lento, centrado | problema: o chão sem padrão | «Cada skid começa do zero: nenhum roteiro, nenhuma data.» | 4,88 |
| 02 | 00:06–00:12 | `broll-03-espera-peca.jpg` | push in macro com deriva vertical | problema: a hora que ninguém mede | «Quando a peça falta a meio, a hora que se perde é a que ninguém mede.» | 5,07 |
| 03 | 00:12–00:18 | `broll-06-cronometro-dedo.jpg` | push in com deriva lateral | mecanismo: o método escrito e medido | «O PAUTA escreve o método e mede o tempo de cada etapa, sem internet.» | 5,12 |
| 04 | 00:18–00:24 | `broll-10-skid-heroi.jpg` | pull out a partir do skid, leve subida | resultado: a data que a TW pode prometer | «E o prazo deixa de ser chute: passa a ser uma data que a TW pode prometer.» | 5,41 |

A fala 03 entra com 0,88 s de folga dentro do seu slot e a 04 fecha 0,59 s antes do fim — o corte
está desenhado para caber numa locução gravada pelo apresentador, sem re-edição de imagem.

**O porquê do 6 s:** é o comprimento de segmento do Hailuo e o que permite trocar cada still por
um clip gerado sem mexer no resto do filme.

## 2. O filme real: 3 clipes com câmara em movimento

O ficheiro que se projeta é este: **3 clipes gerados por IA**, com movimento de câmara genuíno,
montados num filme de 18 s com a locução PT-BR por cima.

| # | Timecode | Âncora | Clip | Beat |
|---|---|---|---|---|
| 01 | 00:00–00:06 | BN-01 · `broll-01-chao-azul.jpg` | `output/videos/pauta-chao-azul.mp4` | problema: o chão sem padrão |
| 02 | 00:06–00:12 | BN-06 · `broll-06-cronometro-dedo.jpg` | `output/videos/pauta-dado-vivo-no-montador.mp4` | mecanismo: o método escrito e medido |
| 03 | 00:12–00:18 | BN-10 · `broll-10-skid-heroi.jpg` | `output/videos/pauta-skid-pronto.mp4` | resultado: a data que a TW pode prometer |

**Medido:** cada clip sai do Hailuo-2.3 com 5,875 s e 1890×1080 ou 1924×1080 (consoante a âncora);
a montagem normaliza para 1920×1080 a 25 fps e põe cada um a 6 s exactos. O filme final é
**18,000 s**, H.264, AAC estéreo 48 kHz, **−16,5 LUFS**, 15,0 MB (13,2 MB legendado).

**O arc é de 3 beats** (problema → mecanismo → resultado). O quarto beat do animatic — *a peça que
falta* — fica de fora porque o clip correspondente exigiria um quarto vídeo; a fala 02 («Quando a
peça falta a meio…») volta se e quando esse clip existir.

**O som é sintético.** O Hailuo-2.3 sai **mudo**: a locução (Matrix TTS) e um room tone gerado
entram na mistura, não som de oficina gravado. O H3 traria o som ambiente da oficina na própria
trilha — mas está fechado por créditos (§7).

## 3. O pacote

| Ficheiro | O que é |
|---|---|
| `output/final_video.mp4` | o filme, 24 s, com som, sem legendas |
| `output/final_video-legendado.mp4` | o mesmo com as legendas PT-BR queimadas (para projetar) |
| `output/final_video.srt` | as legendas (4 cues, tempos medidos, não estimados) |
| `output/pauta-film.mp4` | **o filme real**: 18 s, 3 clipes Hailuo-2.3 com câmara em movimento, com som |
| `output/pauta-film-legendado.mp4` | o mesmo com as legendas PT-BR queimadas |
| `output/pauta-film.srt` | as legendas do filme (3 cues, tempos medidos) |
| `output/pauta-film-dv.mp4` | **o segundo filme**: 18 s, 3 clipes sobre as cenas DV-01 a DV-03 (§11) |
| `output/pauta-film-dv-legendado.mp4` | o mesmo com as legendas PT-BR queimadas |
| `output/pauta-film-dv.srt` | as legendas do filme DV (3 cues, tempos medidos) |
| `output/videos/*.mp4` | os 3 clipes brutos, como saíram do modelo |
| `montar-film.ps1` | o pipeline do filme real: normaliza, concatena, mistura a locução, queima as legendas |
| `output/vo-01.mp3` … `vo-04.mp3` | a locução, uma por segmento (fonte do mix) |
| `story_script.json` | o mesmo corte em formato legível por máquina |
| `animatic.ps1` | o pipeline que produz tudo o que está acima |

## 4. Como foi feito

**Locução.** Matrix TTS, voz `Portuguese_Narrator`, uma síntese por segmento. Os `node_id` ficam em
`story_script.json` para re-sintetizar ou trocar por voz gravada.

**Imagem.** `zoompan` do ffmpeg sobre cada still: `scale` para 2560×1440, `crop`, depois o
zoom/pan de 150 frames (6 s a 25 fps) e saída em 1920×1080. O movimento é diferente por segmento
(push in, push in com deriva, push in lateral, pull out) para o corte não parecer um slideshow.

**Som.** As quatro falas entram com `adelay` em 0 / 6 / 12 / 18 s e são misturadas com `amix`;
por cima, um room tone sintético (`anoisesrc` brown, filtrado) para o silêncio não ser morto; e
`loudnorm` fecha a −16 LUFS, valor de referência para locução.

**Legendas.** O `.srt` é gerado a partir da **duração medida** de cada `mp3`, não estimada; a
versão legendada queima as legendas com libass (caixa escura, margem inferior).

**O filme real** tem o mesmo esqueleto, com uma diferença: em vez de stills, normaliza os
3 clipes (1920×1080, 25 fps, exactamente 6 s cada), concatena, e mistura as 3 falas correspondentes
(vo-01, vo-03, vo-04) em 0 / 6 / 12 s com o mesmo room tone e o mesmo `loudnorm` −16 LUFS. As
legendas saem da **duração medida** de cada `mp3`, como no animatic.

**Reexecutar:**

```bash
pwsh -File docs/pitch/video-story/animatic.ps1
```

Não há dependências externas: só ffmpeg e as quatro falas.

## 5. Guardrails

**Sigilo (5.1.f).** Nenhum nome de cliente, nenhum logótipo, nenhum documento real, nenhum número
de telefone. Os ecrãs e etiquetas dos quadros são ilegíveis de propósito.

**Honestidade do pitch.** A locução **não diz «tempo real»** — é o erro n.º 2 da lista de
`docs/solucao/resumo-solucao.md` §5 (colide com TwoTech, Mercato, Alfacomp, Dínamo e Chaya). A
primeira versão da fala 03 dizia «mede o tempo real de cada etapa» e foi **re-sintetizada** para
«mede o tempo de cada etapa». Nenhum número aparece escrito no ecrã; a única promessa da locução é
«uma data que a TW pode prometer», que é exactamente o que o PAUTA entrega.

**As regras que o filme tocou.** A peça que falta (segmento 02) é o ponto onde a ordem não entra
na fila sem kit completo (RN-01) e onde a espera fica sem registo (RN-06). O método escrito e a
capacidade da oficina são o que transforma a espera em data.

**Identificação da voz.** A locução é sintética e o ficheiro declara o que é: **vídeo gerado
por IA**, não filmado na TW. Ninguém deve apresentar isto como registo real da operação: ainda não
houve visita técnica e os quadros são sintéticos.

## 6. Limites (o que o ficheiro **não** é)

1. **O som ambiente é sintético.** O Hailuo sai mudo: há locução e room tone gerado, não som de
   oficina gravado. Um registo de 30 s do galpão substitui o `anoisesrc` e levanta o filme inteiro.
2. **A voz não é o apresentador.** A locução é uma voz sintética (Matrix TTS, `Portuguese_Narrator`).
   Para o demoday, substitua-a pela locução gravada — o corte está desenhado para 3 falas de ~5 s.
3. **18 s não são os 45 s do insert.** Este é o corte curto de demonstração (3 beats). O insert
   completo de 45 s do slide 3 é o plano do batch H3, com os prompts de `docs/pitch/video-plano.md`.
4. **Falta o quarto beat** (*a peça que falta*, BN-03) — precisa de um quarto vídeo. O animatic de
   24 s cobre-o com um still, por isso o corte de 4 beats continua disponível.
5. **O animatic continua a ser o fallback** — e o ficheiro mais honesto sobre o que o PAUTA faz:
   ainda não houve visita técnica, nem registo de som de oficina.

## 7. Custo medido: o que cada via cobra

Fica registado porque é o que decide o que se pode fazer a seguir. Os valores abaixo são o preço que
o serviço devolveu no erro — não estimativas:

| Via | Configuração | Custo | Resultado |
|---|---|---|---|
| MiniMax-H3 | 2K · 15 s | **1950 créditos** | 402 recusado |
| MiniMax-H3 | 2K · 10 s | **1300 créditos** | 402 recusado (02/12) |
| MiniMax-H3 | 768P · 15 s | **1200 créditos** | 402 recusado |
| MiniMax-H3 | 768P · 6 s | **480 créditos** | 402 recusado |
| MiniMax-Hailuo-2.3 | 1080P · 6 s | — | **aceite** (7 clipes) |
| Bailian `wan3.0-video` | 5 s | — | 429, pool mensal até 23/12 |

A leitura: o limite restante do M Plan somado aos créditos da conta está **abaixo de 1300 créditos**
(medido a 02/12/2026, quando o H3 a 2K/10 s foi recusado com 402 e o serviço devolveu o preço),
por isso o H3 está fechado em qualquer configuração. O **Hailuo-2.3 é a única via que o Token Plan
legado paga** — é por isso que o ficheiro é Hailuo e não H3. Com H3, o mesmo corte teria 2K e som
ambiente nativo.

**O que resolve o resto:** o `mmx` CLI (npm global) tem uma chave guardada que devolve `invalid
api key`, e o skill do H3 é explícito — H3 exige chave **Pay-as-you-go**, não OAuth nem Token Plan.
Uma chave nova resolve o H3; uma autenticação nova no `mmx` resolve o Hailuo.

## 8. O que está pronto para quando a cota repor

Quatro prompts **I2VA** (first-frame image-to-video), um por segmento, prontos a submeter. Cada um
usa o quadro do segmento como primeiro frame, com uma acção dominante e um movimento de câmara.
As regras são as do `docs/pitch/video-plano.md` §1: sem diálogo, sem texto legível, sem score, sem
etiquetas de duração ou proporção no texto.

**S1 — o chão (âncora BN-01)**

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic industrial photography, teal-and-amber colour grade, 35mm anamorphic rendering, shallow depth of field, fine film grain, volumetric haze. A large industrial assembly hall at blue hour: tall windows on the left spill cool teal daylight, a row of warm pendant work lamps runs above the floor, and a half-built red painted pumping skid with motors, flanged pipework and an open electrical cabinet rests on steel roller carts in the centre of the frame. Two workers in navy coveralls and yellow hard hats work out of focus in the background. The camera performs a single slow continuous Push In toward the red skid, keeping the machine on the right third while the cool window light rakes across the wet concrete floor and the reflections slide slowly toward the viewer. The last visible state is the skid filling more of the frame, the workers still blurred behind it. No legible words, letters or numbers appear on any label, screen or drawing; every surface marking is an abstract unreadable shape.

overall_soundscape: A quiet machine hall at the end of the day: a low compressor hum, the ring of a distant metal tool set down on steel and a faint fluorescent buzz overhead. No speech and no voices of any kind.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the workshop itself.
```

**S2 — a peça que falta (âncora BN-03)**

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic industrial macro photography, teal-and-amber colour grade, 35mm anamorphic rendering, very shallow depth of field, fine film grain. Extreme close-up of oil-stained gloved hands holding a steel flange fitting above an open parts bin; the fingers turn the piece slowly, searching for a matching bolt that is not there. Scattered washers and a torque wrench lie on the worn bench, a red skid blurred far behind, a warm task lamp raking across the metal and teal shadow in the background. The camera makes one slow continuous Push In with a slight vertical drift, the flange turning a few degrees in the hands while the background dissolves into warm bokeh. The last visible state is the hands still holding the flange, the empty bin edge in the lower frame. No legible words, letters or numbers appear on any label, screen or drawing; every surface marking is an abstract unreadable shape.

overall_soundscape: Close, dry workshop detail: the dry rattle of a part lifted from a steel bin, a faint metallic turn in gloved hands, the buzz of a hall fluorescent tube and a distant compressor drone. No speech, no voices, no music.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the bench itself.
```

**S3 — o dado vivo (âncora BN-06)**

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic industrial macro photography, teal-and-amber colour grade, 35mm anamorphic rendering, very shallow depth of field, fine film grain, warm highlights against deep teal shadows. An extreme close-up of a rugged tablet clamped to a steel workbench: its screen glows with one large circular button and a thin running timer ring, and an oil-stained gloved finger with a reflective safety stripe presses the button once. Heat haze softens the background; welder sparks flare far behind, out of focus. The camera is very close and makes one slow continuous Push In with a slight lateral drift while the timer ring begins to fill. The last visible state is the finger still resting on the glass with the ring filling, the button glowing soft cyan. No legible words, letters or numbers appear on the screen, on any label or on any drawing; every surface marking is an abstract unreadable shape.

overall_soundscape: Close, dry workshop detail: the soft click of a gloved fingertip on glass, a faint electronic tick from the tablet, the buzz of a hall fluorescent tube and a distant compressor drone. No speech, no voices, no music.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the bench and the hall.
```

**S4 — o show-up (âncora BN-10)**

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic industrial product photography, teal-and-amber colour grade, 35mm anamorphic rendering, shallow depth of field, fine film grain, atmospheric haze. At night in the assembly hall a finished red painted industrial pumping skid stands on polished wet concrete: an electric motor with grey ribbed housings, flanged stainless process piping with brass valves, round pressure gauges and a grey electrical control cabinet. A hard rim light outlines the silhouette of the machine against warm pendant lamps in the far background and the floor throws back a soft red reflection. The camera performs one slow continuous Pull Out and slight rise, revealing more of the machine and of the hall around it while the reflections slide across the floor. The last visible state is the complete machine standing still and finished, smaller in the frame with the workshop glow behind it. No legible words, letters or numbers appear on any nameplate, label or screen; every marking is an abstract unreadable shape.

overall_soundscape: A large hall after hours: a slow compressor breath, faint ventilation, the soft ring of a distant metal fitting and a low electrical hum from the control cabinet. No speech, no voices, no foreground footsteps.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the hall itself.
```

**A alternativa já escrita:** o batch 1 de `docs/pitch/video-plano.md` (V1 · V2 · V3) faz o insert
completo de 45 s em 3 clips de 15 s, com V1 a cobrir o chão **e** a peça que falta. Os quatro
prompts acima são a versão de 6 s por segmento, que é a que encaixa neste corte de 24 s.

## 9. O que foi medido

| Medida | Valor |
|---|---|
| Duração final | 24,000 s (4 × 6 s, sem desvio) |
| Vídeo | H.264, 1920×1080, 25 fps, CRF 19 |
| Áudio | AAC estéreo 48 kHz, 192 kbps |
| Loudness integrado | −16,5 LUFS (alvo −16) |
| Fala mais longa | 5,41 s (segmento 04), dentro do slot de 6 s |
| Fala mais curta | 4,88 s (segmento 01) |
| Tamanho | 14,8 MB (limpo) · 13,5 MB (legendado) |
| **Filme real** | 18,000 s · 1920×1080 · 25 fps · H.264 + AAC estéreo 48 kHz · **−16,5 LUFS** · 15,0 MB (13,2 MB legendado) |
| **Clipes brutos** | 5,875 s cada · 1890×1080 e 1924×1080 · 2,0 MB · 4,1 MB · 3,5 MB |
| **Filme DV** | 18,000 s · 1920×1080 · 25 fps · H.264 + AAC estéreo 48 kHz · **−16,3 LUFS** · 16,3 MB (14,8 MB legendado) |
| **Clipes DV brutos** | 5,875 s cada · 1912×1080 · 24 fps · 141 frames · 5,9 MB · 2,9 MB · 2,2 MB |
| **Clip DV-04** | 5,875 s · 1912×1080 · 24 fps · 141 frames · 3,3 MB · PSNR 9,14 dB |

## 10. Lacunas

1. **Locução do apresentador.** As falas estão marcadas com tempos; a versão final deve ser
   gravada pelo apresentador e mezclada sobre a mesma imagem (o `.srt` já está no tempo certo).
2. **Som de oficina real.** O room tone é sintético; um registo de 30 s de galpão substituiria o
   `anoisesrc` e levanta o filme inteiro.
3. **O quarto beat** (*a peça que falta*, BN-03) e o **som de oficina real** — o primeiro
   precisa de um quarto vídeo, o segundo de um registo de áudio. O plano está na §8.
4. **Vertical / 4:3.** O master é 16:9; se o projetor for 4:3, o recorte faz-se no editor, nunca
   no deck.
5. **O DV-01 gerado na Dreamina.** O dono conseguiu rodar a primeira cena na plataforma, mas os
   créditos acabaram e o ficheiro não chegou a este repo. Sem ele, a comparação entre as duas
   vias fica por fazer — e o repo não tem como a medir. **Decisão de 02/12/2026: o segundo filme
   fecha no MiniMax**; a comparação espera pela reposição dos créditos e não trava o pitch.

## 11. O segundo filme: as 3 cenas DV-01 a DV-03, geradas no MiniMax

- **O que é:** o mesmo insert de 18 s (3 beats de 6 s) noutro registo visual — plano alto de
  *overview* do galpão inteiro, macro de medição e travessia rápida de fecho. As **cenas** foram
  escritas para a Dreamina (Seedance); os prompts, as specs do vendor, o few-shot prompting e as
  15 fontes estão em `docs/pitch/dreamina-video.md` §5.
- **O que aconteceu na prática (01/12/2026):** a Dreamina **não tem via programática** — o
  catálogo de connectors devolve vazio para `seedance`/`dreamina`/`volcengine`/`ark` e não há
  chave Ark/Volcengine no ambiente — e a conta do dono ficou **sem créditos**: só foi possível
  rodar o **DV-01** na plataforma, e esse ficheiro não chegou a este repo. Os três clipes do
  filme saíram então do **MiniMax-Hailuo-2.3**, a mesma via do filme de 18 s, com **os prompts
  da Dreamina tal e qual** e as mesmas imagens de referência da série nano.
- **Medido:** cada clip sai com **5,875 s**, 1912×1080 e 24 fps; a montagem normaliza para
  1920×1080 a 25 fps e fixa cada um a 6 s exactos. O filme final é **18,000 s**, H.264, AAC
  estéreo 48 kHz, **−16,3 LUFS**, 16,3 MB (14,8 MB legendado), com 3 cues de legenda de tempos
  medidos (5,16 / 5,41 / 5,76 s).
- **Prova de que a câmara se mexeu:** o PSNR entre o quadro a 0,4 s e o quadro a 5,6 s é de
  **8,55 dB** (DV-01), **8,53 dB** (DV-02) e **12,58 dB** (DV-03), contra os **10,24 dB** do clip
  de referência do repo. Os quadros foram vistos: o DV-01 começa junto ao quadro de planeamento
  e acaba em plano alto de toda a fábrica; o DV-02 é a macro do comparador na flange; o DV-03 é
  a travessia noturna com a máquina parada.
- **A única adaptação de texto:** o prompt do DV-03 perdeu a frase de som (*"Footsteps and the
  hall hum fill the space"*), porque o Hailuo-2.3 sai **mudo** e a pista não se aplicaria. Todo o
  resto — o prompt das três cenas — é o da §5 das specs.
- **O mesmo script monta os dois filmes:** o corte é lido de um ficheiro JSON, e há um corte por
  filme:
  `pwsh -File docs/pitch/video-story/montar-film.ps1 -Corte docs/pitch/video-story/corte-dreamina.json`
- **A locução já estava:** `vo-DV1.mp3` a `vo-DV3.mp3` (Matrix TTS, voz `Portuguese_Narrator`,
  5,16 / 5,41 / 5,76 s — todas dentro do slot de 6 s; o `node_id` em `narracao-dv.json`).
- **Os pedidos são receipts:** `docs/pitch/video-story/pedido-dv1.json` a
  `docs/pitch/video-story/pedido-dv3.json` guardam o prompt exacto, o modelo, a duração, a
  resolução e o `task_id`/`node_id` de cada clip. A URL temporária assinada que o serviço
  devolveu **não está versionada** (expira em 1 h e leva a credencial): no lugar fica o URL
  público do frame de referência, que é o mesmo ficheiro.
- **O corte chama-se `corte-dreamina.json`** porque as cenas foram escritas para essa via; o
  ficheiro em si é o corte das 3 cenas DV (clip + locução + fala de cada beat) e não depende do
  modelo.
- **Prova de que o refactor não mexeu no filme que já estava:** com o corte do Hailuo, o script
  refactorizado reproduz o stream de vídeo, o film legendado e o SRT **byte a byte** face ao que
  está commitado (`framemd5` do stream e comparação de bytes do `.srt`).
- **Duas armadilhas do PowerShell que o script fixa:** (a) um `foreach` não reescreve um
  **parâmetro** com o mesmo nome (o PowerShell não distingue maiúsculas) — por isso a variável do
  loop se chama `$beat`; (b) a cultura do utilizador escrevia `0,6` no filtro do ffmpeg — o script
  fixa a cultura invariante, senão o filtro falha.

## 12. DV-04 — a doca: a primeira cena de uma bateria nova

- **O que é:** a cena **A3** do catálogo (`docs/pitch/scenarios.md` §3) — *Doca: o skid novo a
  chegar* — em vídeo: o forklift baixa o quadro de aço até ao reboque enquanto dois operários
  acompanham. É a primeira cena do arco **chega → falta → promete**; **DV-05** (a peça em falta) e
  **DV-06** (a promessa de prazo) ficam para depois do reset.
- **Medido:** 5,875 s · 1912×1080 · 24 fps · 141 frames · 3,3 MB. **PSNR entre 0,4 s e 5,6 s =
  9,14 dB** (referência do repo: 10,24 dB), e os quadros foram vistos: aos 0,4 s o forklift segura
  o quadro ao alto com a doca aberta à esquerda; aos 5,6 s o skid está assente no reboque e a
  câmara já entrou no galpão.
- **O H3 foi tentado primeiro e recusado por 402:** a mesma cena em **MiniMax-H3 · 2K · 10 s**, com
  **áudio nativo**, foi recusada — *«this task costs 1300 credits»* — porque o limite restante do M
  Plan somado aos créditos da conta não a cobre. **Nada foi gerado nem cobrado**: o serviço
  rejeita antes de criar a task. O preço de **1300 créditos** fica na tabela da §7.
- **O que saiu, então, foi no Hailuo-2.3** (6 s, 1080P, mudo), a via que o Token Plan legado paga:
  o primeiro frame é o frame `nano-A3-doca-skid-a-chegar.jpg` e o prompt é novo, escrito para a cena.
- **O ficheiro:** `output/videos/pauta-DV4-doca-skid.mp4`, com o receipt em `pedido-dv4.json`. O
  prompt do H3 (formato oficial, com `overall_soundscape`) fica no mesmo receipt, pronto a
  re-submeter quando a cota repor — é o que traria o áudio nativo de oficina.

## 13. A palavra-chave de cada vídeo: o mapa vídeo → zona

[observado] A palavra no nome do ficheiro é o que decide a **zona** e o **estado**
(antes/depois) que o importador do simulador lê
(`docs/privado/produto/planta-3d/importar-frames.mjs`). O vocabulário é o do
importador, espelhado em `scripts/fatiar-videos.mjs` (`ZONAS` e `ESTADO_POR`).

**O problema medido:** 10 dos 13 vídeos não tinham palavra-chave no nome. O fatiador
punha-os em `geral` — sem zona — e o simulador não sabia onde os pôr.

**O mapa.** `docs/pitch/video-story/zonas.json` é a fonte única: para cada vídeo, a
palavra, a zona, o estado, a âncora (o frame que o Hailuo assinou) e a evidência
escrita. O fatiador lê o mapa antes do nome (`chaveDe(nome, indice)`), e o portão
(`scripts/testes/fatiar-videos.test.mjs`) fecha quatro coisas: o mapa cobre todos os
vídeos do repo e não inventa nenhum; toda palavra do mapa é uma palavra que o
simulador conhece, e a zona e o estado declarados batem com `zonaDe`/`estadoDe`;
cada clip tem âncora no repo e evidência; cada montagem está declarada como tal.

| Vídeo | Palavra | Zona | Estado | Âncora | Evidência |
|---|---|---|---|---|---|
| `pauta-chao-azul` | `chao-azul` | g-b | antes | `broll-01-chao-azul.jpg` (BN-01) | beat "problema: o chão sem padrão" do filme de 18 s |
| `pauta-dado-vivo-no-montador` | `cronometro` | testes | depois | `broll-06-cronometro-dedo.jpg` (BN-06) | beat "mecanismo: o método escrito e medido" (RN-06) |
| `pauta-skid-pronto` | `skid` | exp | depois | `broll-10-skid-heroi.jpg` (BN-10) | beat "resultado: a data que a TW pode prometer" |
| `pauta-DV1-galpao-alto` | `galpao-b` | g-b | antes | `nano-E4-ponte-do-plano-a-obra.jpg` (DV-01) | plano alto de overview da nave inteira (`docs/pitch/dreamina-video.md` §5.2) |
| `pauta-DV2-medicao-macro` | `bancada` | bancada | antes | `nano-A4-manutencao-preventiva.jpg` (DV-02) | macro do comparador numa flange, sem ecrã nem temporizador (§5.3) |
| `pauta-DV3-travessia` | `galpao-b` | g-b | antes | `nano-B2-paragem-nao-planeada.jpg` (DV-03) | corredor de fábrica à noite, máquina parada, o técnico a chegar (§5.4) |
| `pauta-DV4-doca-skid` | `skid` | exp | depois | `nano-A3-doca-skid-a-chegar.jpg` (DV-04) | a doca: o forklift baixa o quadro de aço até ao reboque |

**As seis montagens não se fatiam.** `final_video`, `final_video-legendado`,
`pauta-film`, `pauta-film-legendado`, `pauta-film-dv` e `pauta-film-dv-legendado`
são montagens: fatiar um filme repete as amostras dos clipes que ele junta e não tem
zona própria. A decisão do dono de 03/12/2026 — *"os clipes são a única gravação que
existe"* — está no cabeçalho de `scripts/fatiar-videos.mjs`, e o mapa escreve-a em
código: o fatiador ignora as seis e diz porquê.

**A lacuna que fica escrita.** O vocabulário não tem um estado `exp/antes`: a doca
(DV-04) é uma cena de *chegada* — a encomenda entra na fila sem conferência — e fica
assim mesmo na palavra `skid`, que é o estado *depois* da expedição. A palavra nova
que fechasse o par teria de ser do importador do simulador; enquanto não há essa
palavra, o mapa declara a diferença em vez de a tapar.

[observado] Medido com o fatiador a correr sobre os vídeos do repo: **7 vídeos fatiados,
21 amostras, 2,0 MB** (poupa 91,5% dos 23,1 MB de origem), **6 montagens ignoradas** com
o motivo no registo; as amostras saem com a palavra no nome (`galpao-b-01.jpg`,
`bancada-01.jpg`, `cronometro-01.jpg`, `skid-01.jpg`, `chao-azul-01.jpg`), que é
o que o importador do simulador lê.

## Sources

- Roteiro do insert de 45 s, os 10 planos e os guardrails: `docs/pitch/b-roll-pauta-5min.md`.
- Prompts por batch, o mapa de beats e as regras de I2VA: `docs/pitch/video-plano.md`.
- Os cinco erros do pitch (o que a locução não pode dizer): `docs/solucao/resumo-solucao.md` §5.
- Regras RN-01 (kit) e RN-06 (apontamentos, esperas e retrabalho): `docs/solucao/requisitos-pcp.md`.
- Sigilo 5.1.f e a fronteira do que sai da publicação: `docs/edital/regras.md`,
  `docs/prototipo/publicacao.md`.
- Custo e limite de cada via de vídeo: lidos nos recibos do serviço (402 e 429) — ver §7.

---

*Montado em 01/12/2026 sobre a branch `task/b3-video-story`. Animatic: stills + locução sintética,
sem clipes gerados por IA — a cota de vídeo estava esgotada.*
