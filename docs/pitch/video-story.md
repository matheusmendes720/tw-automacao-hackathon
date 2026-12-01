# Animatic do insert — 24 s em 4 beats (PAUTA)

> Peça de pitch: material de demonstração do **PAUTA** (TW Automação). Repo **público** com
> direitos reservados: o material do cliente — a demanda e os dados internos da operação —
> não está aqui (item 5.1.f do Regulamento).
> Complemento de `docs/pitch/b-roll-pauta-5min.md` (o roteiro de 45 s) e de `docs/pitch/video-plano.md`
> (os batches de vídeo quando a cota repor).

## TL;DR

Isto é um **vídeo real** — 24,000 s, 1920×1080, 25 fps, com locução PT-BR e legendas — montado a
partir dos **10 quadros que já existiam** e das **4 falas já sintetizadas**. Não é vídeo gerado por
IA: é um **animatic**, isto é, stills com movimento de câmara (Ken Burns) e a locução por cima.

**Porquê agora:** a cota de vídeo do Bailian acabou (`429 Throttling.AllocationQuota`, repõe a
23/12) e a cota de 3 vídeos do MiniMax continua reservada para o batch H3 2K. O animatic **fixa o
corte, a locução e as legendas sem gastar nada** — e quando a cota repor, cada clip real substitui
o still do segmento correspondente **no mesmo ponto de corte**, sem remontar o filme.

| | |
|---|---|
| Duração | **24 s** = 4 segmentos × 6 s (o mesmo passo de segmento dos clipes reais) |
| Vídeo | `output/final_video.mp4` — 14,8 MB, H.264, sem legendas queimadas |
| Legendado | `output/final_video-legendado.mp4` — 13,5 MB, com legendas PT-BR queimadas |
| Legendas | `output/final_video.srt` — 4 cues, tempos medidos |
| Áudio | locução + room tone sintético, **−16,5 LUFS** integrados, estéreo 48 kHz |
| Voz | sintética (Matrix TTS, `Portuguese_Narrator`) — **não é o apresentador** |
| Pipeline | `animatic.ps1` (ffmpeg 9.0.1) — reexecutável, sem dependências externas |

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

## 2. O pacote

| Ficheiro | O que é |
|---|---|
| `output/final_video.mp4` | o filme, 24 s, com som, sem legendas |
| `output/final_video-legendado.mp4` | o mesmo com as legendas PT-BR queimadas (para projetar) |
| `output/final_video.srt` | as legendas (4 cues, tempos medidos, não estimados) |
| `output/vo-01.mp3` … `vo-04.mp3` | a locução, uma por segmento (fonte do mix) |
| `story_script.json` | o mesmo corte em formato legível por máquina |
| `animatic.ps1` | o pipeline que produz tudo o que está acima |

## 3. Como foi feito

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

**Reexecutar:**

```bash
pwsh -File docs/pitch/video-story/animatic.ps1
```

Não há dependências externas: só ffmpeg e as quatro falas.

## 4. Guardrails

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

**Identificação da voz.** A locução é sintética e o ficheiro é declarado como animatic. Ninguém
deve apresentar isto como filmado na TW: ainda não houve visita técnica.

## 5. Limites (o que este ficheiro **não** é)

1. **Não há movimento real.** É still + Ken Burns. A câmara não respira, os operários não se
   movem, o faísca não cai. Serve para fixar o corte e a locução, não para «parecer filme».
2. **A voz não é o apresentador.** Para o demoday, o áudio deve ser substituído pela locução
   gravada — o corte está desenhado para 4 falas de ~5 s.
3. **24 s não são os 45 s do insert.** Este é o corte curto de demonstração (4 beats). O insert
   completo de 45 s do slide 3 é o plano do batch 1, com os prompts de `docs/pitch/video-plano.md`.
4. **O som ambiente é sintético.** Room tone gerado, não som de oficina gravado.

## 6. O que está pronto para quando a cota repor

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

## 7. O que foi medido

| Medida | Valor |
|---|---|
| Duração final | 24,000 s (4 × 6 s, sem desvio) |
| Vídeo | H.264, 1920×1080, 25 fps, CRF 19 |
| Áudio | AAC estéreo 48 kHz, 192 kbps |
| Loudness integrado | −16,5 LUFS (alvo −16) |
| Fala mais longa | 5,41 s (segmento 04), dentro do slot de 6 s |
| Fala mais curta | 4,88 s (segmento 01) |
| Tamanho | 14,8 MB (limpo) · 13,5 MB (legendado) |

## 8. Lacunas

1. **Locução do apresentador.** As falas estão marcadas com tempos; a versão final deve ser
   gravada pelo apresentador e mezclada sobre a mesma imagem (o `.srt` já está no tempo certo).
2. **Som de oficina real.** O room tone é sintético; um registo de 30 s de galpão substituiria o
   `anoisesrc` e levanta o filme inteiro.
3. **Clips reais.** Continuam por gerar — dependem da cota. O plano está na §6.
4. **Vertical / 4:3.** O master é 16:9; se o projetor for 4:3, o recorte faz-se no editor, nunca
   no deck.

## Sources

- Roteiro do insert de 45 s, os 10 planos e os guardrails: `docs/pitch/b-roll-pauta-5min.md`.
- Prompts por batch, o mapa de beats e as regras de I2VA: `docs/pitch/video-plano.md`.
- Os cinco erros do pitch (o que a locução não pode dizer): `docs/solucao/resumo-solucao.md` §5.
- Regras RN-01 (kit) e RN-06 (apontamentos, esperas e retrabalho): `docs/solucao/requisitos-pcp.md`.
- Sigilo 5.1.f e o que sai se o repo voltar a ser público: `docs/edital/regras.md`,
  `docs/prototipo/publicacao.md`.

---

*Montado em 01/12/2026 sobre a branch `task/b3-video-story`. Animatic: stills + locução sintética,
sem clipes gerados por IA — a cota de vídeo estava esgotada.*
