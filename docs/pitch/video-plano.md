# Plano de batches de vídeo — b-roll MiniMax-H3 do pitch PAUTA

> Complemento operacional do roteiro em `docs/pitch/b-roll-pauta-5min.md`. Define **como** os 10
> planos do storyboard viram clips quando a cota de vídeo repor, em que ordem, e com que prompt.
> Repo **público** com direitos reservados: isto é o plano de produção do b-roll — método,
> mapa de beats e prompts. Não contém dado de nenhum cliente.

## TL;DR

A cota de **3 vídeos** compra **3 clips × 15 s = 45 s** — exactamente a duração do insert. Cada clip
é um *take* contínuo ancorado num dos quadros que já existem (`docs/pitch/frames/`), em modo
**first-frame image-to-video**: o clip herda o galpão, o skid vermelho e a luz do storyboard, e não custa
uma geração de imagem extra. O plano está em 4 batches: o batch 1 é a espinha do filme (problema →
mecanismo → produto) e usa a cota actual; os batches 2 e 3 fecham o resto; o batch 4 guarda
alternativas para o corte final.

| Batch | Cota | Clips | Âncoras (1.º frame) | Beats que cobre |
|---|---|---|---|---|
| **1** | actual | 3 | BN-01 · BN-06 · BN-10 | 01 (chão), 06 (dado vivo), 10 (herói) |
| 2 | a repor | 3 | BN-02 · BN-04 · BN-07 | 02 (chute), 04 (diagnóstico), 07 (poka-yoke) |
| 3 | a repor | 3 | BN-05 · BN-08 · BN-09 | 05 (capacidade), 08 (laudo), 09 (cadeia de valor) |
| 4 | a repor | 2 | repetição de BN-01/BN-10 | takes alternativos para o corte |

Os 6 stings de 2–3 s **não consomem cota**: são recortes dos mesmos quadros.

## 1. As regras fixas de todo o prompt

Formato **I2VA** (primeiro frame referenciado), com três campos obrigatórios. Regras que valem para
todos os clips, sem excepção:

1. **Sem diálogo.** A locução do apresentador é gravada em separado e entra na mistura; o áudio nativo
   do modelo é só ambiente.
2. **Sem texto legível.** Ecrãs, etiquetas, nomeplates e desenhos são sempre "abstract unreadable
   shapes" — nunca uma palavra inventada (é também o que protege o sigilo: nenhum dado real na cena).
3. **Sem score.** `non_diegetic_music` declara a ausência de música; o som é diegético.
4. **Sem etiquetas de duração ou proporção no texto.** A duração vive nos tempos de corte
   (`At 00:06.000`); a proporção segue o quadro de referência (16:9).
5. **Uma acção dominante e um movimento de câmara principal por plano.** Movimentos pequenos apoiam,
   não competem.
6. **Toda a paleta é a do storyboard:** teal-and-amber, 35 mm anamórfico, profundidade de campo curta,
   grão fino, névoa volumétrica.

## 2. Mapa de beats — quem cobre cada plano do storyboard

| Slot | Plano | Espaço | Dono | Batch |
|---|---|---|---|---|
| 01 | chão blue hour | galpão | V1 | 1 |
| 02 | escritório, o prazo é chute | escritório | V4 | 2 |
| 03 | a peça que falta | bancada | V1 (plano interno) | 1 |
| 04 | lousa do diagnóstico | sala de reunião | V5 | 2 |
| 05 | fila e capacidade | painel | V7 | 3 |
| 06 | dedo e temporizador | bancada | V2 | 1 |
| 07 | bins e conferência de kit | armazém | V6 | 2 |
| 08 | laudo assinado | bancada | V8 | 3 |
| 09 | cadeia de valor | exterior | V9 | 3 |
| 10 | skid herói | galpão | V3 | 1 |

Cada clip fica **num só espaço**: um *take* não muda de sala. Daí os clips V1 e V3 partilharem o
galpão e V6/V8 partilharem a bancada — o que obriga a escrever prompts que não repitam o mesmo
ângulo duas vezes.

## 3. Batch 1 — cota actual (V1 · V2 · V3)

| Clip | Âncora | Beats | Movimento principal |
|---|---|---|---|
| V1 | `frames/broll-01-chao-azul.jpg` | 01 + 03 | Push In → Truck Right → Push In |
| V2 | `frames/broll-06-cronometro-dedo.jpg` | 06 (+05 ao fundo) | Static → Push In → Pull Out + Tilt Up |
| V3 | `frames/broll-10-skid-heroi.jpg` | 10 (+09) | Arc Shot → Tracking → Crane Up |

**V1 — o chão (âncora BN-01)**

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic industrial photography, teal-and-amber colour grade, 35mm anamorphic rendering, shallow depth of field, fine film grain, volumetric haze. A large industrial assembly hall at blue hour: tall windows on the left spill cool teal daylight, a row of warm pendant work lamps runs above the floor, and a half-built red painted pumping skid with motors, flanged pipework and an open electrical cabinet rests on steel roller carts in the centre of the frame. Two workers in navy coveralls, yellow hard hats and gloves work out of focus in the background. The camera begins a slow Push In toward the skid, keeping the red machine on the right third and the cool window light raking across the wet concrete floor. [Shot 2] At 00:06.000, the camera cuts to a medium shot of a technician at a steel bench, shoulders hunched, turning a heavy steel flange over in gloved hands while his eyes scan the open parts bins; the camera trucks slowly to the right along the line of his forearms, a warm task lamp raking across worn metal. [Shot 3] At 00:10.500, the camera cuts to a close-up of the gloved hand lifting the flange out of an open bin and holding it suspended while the fingers search for a matching bolt that is not there; the camera holds almost static with a very slow Push In as the background dissolves into teal shadow and warm bokeh from the work lamps. The last visible state is the hand setting the flange back down and the technician's head turning toward the empty shelf. No legible words, letters or numbers appear on any label, screen or drawing; every surface marking is an abstract unreadable shape.

overall_soundscape: A quiet machine hall at the end of the day: a low compressor hum, the ring of a distant metal tool set down on steel, the dry rattle of a bin, a single heavy footstep on concrete and a faint fluorescent buzz overhead. No speech and no voices of any kind.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the workshop itself.
```

**V2 — o dado vivo (âncora BN-06)**

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic industrial photography, teal-and-amber colour grade, 35mm anamorphic rendering, very shallow depth of field, fine film grain, warm highlights against deep teal shadows. An extreme close-up of a rugged tablet clamped to a steel workbench: its screen glows with one large circular button and a thin running timer ring, and an oil-stained gloved finger with a reflective safety stripe hovers over the button. The camera is static and very close; heat haze in the air softens the background. The finger presses the button once and the timer ring begins to fill, with a faint click of glass under the fingertip. [Shot 2] At 00:05.500, the camera cuts to a close-up of the tablet face straight on: the timer ring turns slowly, the button glows a soft cyan, and the screen surface carries only abstract, unreadable light shapes - no legible words, letters or numbers anywhere. The camera makes a slow Push In until the screen fills most of the frame. [Shot 3] At 00:10.000, the camera pulls back and tilts up to reveal the tablet clamped to the scarred steel bench with tools laid out beside it, and further back in the dim hall a wall panel glows cyan with the same abstract unreadable light shapes, out of focus. The last visible state is the tablet still counting in the foreground while the distant panel holds its steady glow.

overall_soundscape: Close, dry workshop detail: the soft click of a gloved fingertip on glass, a faint electronic tick from the tablet, the buzz of a hall fluorescent tube and a distant compressor drone. No speech, no voices, no music.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the bench and the hall.
```

**V3 — o show-up (âncora BN-10)**

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic industrial product photography, teal-and-amber colour grade, 35mm anamorphic rendering, shallow depth of field, fine film grain, atmospheric haze. At night in the assembly hall, a finished red painted industrial pumping skid stands on polished wet concrete: an electric motor with grey ribbed housings, flanged stainless process piping with brass valves, round pressure gauges and a grey electrical control cabinet. A hard rim light outlines the silhouette of the machine against warm pendant lamps in the far background, and the floor throws back a soft red reflection. The camera performs a slow Arc Shot from left to right around the front quarter of the skid, keeping the machine large in frame while the reflections slide across the floor. [Shot 2] At 00:06.500, the camera cuts to a close detail travelling slowly along the flanged pipework and the pressure gauges, focus racking from the nearest flange to the cabinet behind it, warm highlights travelling across polished steel. [Shot 3] At 00:11.000, the camera cranes upward and pulls back to reveal the scale of the lit hall around the machine: high ceiling lamps, steel structure, haze in the air, the skid becoming a single red form in the lower third of the frame. The last visible state is the complete machine standing still and finished, with the workshop glow behind it. No legible words, letters or numbers appear on any nameplate, label or screen; every marking is an abstract unreadable shape.

overall_soundscape: A large hall after hours: a slow compressor breath, faint ventilation, the soft ring of a distant metal fitting and a low electrical hum from the control cabinet. No speech, no voices, no foreground footsteps.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the hall itself.
```

## 4. Batch 2 — quando a cota repor (V4 · V5 · V6)

**V4 — o escritório (âncora BN-02)** — o prazo como chute: a célula, o telefone, a mão que não clica.

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic night-office photography, teal-and-amber colour grade, 35mm anamorphic rendering, shallow depth of field, fine film grain. A small factory office at night: a desk lamp throws a warm pool of light over an open laptop, a rolled drawing and a yellow hard hat, while the dark blue assembly hall is visible through the window behind. The camera looks over the shoulder of a man in a work shirt whose hand rests on the mouse without clicking; the laptop screen shows only a grid of abstract unreadable light shapes - no legible words, letters or numbers. The camera makes a very slow Push In. [Shot 2] At 00:05.500, the camera cuts to a close-up of the desk phone ringing, the hard hat beside it, and the man's fingers still on the mouse; a shallow focus slides from the handset to the glowing laptop edge. [Shot 3] At 00:10.500, the camera cuts to the laptop screen alone, the grid of unreadable shapes filling the frame, the reflection of the desk lamp travelling across the glass as the hand finally moves away. The last visible state is the empty glowing grid, the hand gone from the frame.

overall_soundscape: A quiet office inside a working plant: a desk phone ringing twice and stopping, the low hum of a laptop fan, a distant compressor through the wall and a paper sheet lifted on a desk. No speech and no voices of any kind.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the office and the plant beyond it.
```

**V5 — o diagnóstico (âncora BN-04)** — a lousa, o silêncio e a pergunta que ninguém responde.

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic documentary photography, teal-and-amber colour grade, 35mm anamorphic rendering, natural skin tones, fine film grain, slightly handheld framing. A meeting room inside an industrial plant at night: five workers and a grey-haired engineer stand or lean around a scuffed table, and behind them a whiteboard carries a hand-drawn grid of blurred, unreadable marks and one large question-mark shape. A single cold overhead light and warm window spill model the faces; faces are partly turned away. The camera drifts slowly to the right in a loose Truck Right, keeping the whiteboard in the upper frame and the people in the lower third. [Shot 2] At 00:06.000, the camera cuts to a medium shot across the table of the engineer looking down, then up at the board; one hand lifts a marker and lowers it again without writing. [Shot 3] At 00:11.000, the camera cuts to a close-up of the board, the blurred grid and the large question-mark shape filling the frame, a hand resting on the metal tray at the bottom edge. The last visible state is the board, still unanswered. No legible words, letters or numbers appear on the whiteboard or on any paper on the table.

overall_soundscape: A dead-quiet meeting room: the hum of a projector that is switched off, the scrape of a chair leg on concrete, a chair creak, a marker cap clicking shut. No speech and no voices of any kind.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the room itself.
```

**V6 — a entrada travada (âncora BN-07)** — os bins, a lista e o skid à porta.

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic industrial photography, teal-and-amber colour grade, 35mm anamorphic rendering, shallow depth of field, fine film grain. A plant store room: rows of steel bins with angled picking fronts fill the shelves, a clipboard rests on a cart, and a worker in navy coveralls and gloves checks parts against a printed list, a torque wrench in the other hand. Cool fluorescent light mixes with warm daylight from a doorway; bin labels and the printed list carry only abstract unreadable marks - no legible words, letters or numbers. The camera makes a slow Truck Right along the bins, following the worker's hands from one bin to the next. [Shot 2] At 00:06.500, the camera cuts to a close-up of a gloved hand lifting one part from a bin and turning it against the light, checking it against the list. [Shot 3] At 00:11.000, the camera cuts wide as the worker turns and looks through the open doorway, where the red painted skid stands in the hall beyond, lit by warm work lamps; the camera holds on the doorway. The last visible state is the red machine framed in the doorway, the worker still in the foreground with the list.

overall_soundscape: A store room next to a working hall: the dry clatter of a part dropped into a steel bin, paper turning on a clipboard, rubber-soled boots on concrete and the hall compressor audible through the doorway. No speech and no voices of any kind.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the store room and the hall beyond it.
```

## 5. Batch 3 — a fechar (V7 · V8 · V9)

**V7 — a capacidade (âncora BN-05)** — a fila a alimentar a barra de capacidade (RN-02, RN-03).

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic dark-interface photography, teal-and-amber colour grade, 35mm anamorphic rendering, shallow depth of field, fine film grain. Over the shoulder of an operator in a dim plant office, a laptop screen shows an abstract glowing cyan visualisation: a horizontal queue of order rows feeding into a capacity bar that fills from the left, every text element rendered as unreadable light shapes - no legible words, letters or numbers anywhere. The screen's cyan glow reflects on the operator's glasses and on the desk edge. The camera makes a very slow Push In over the shoulder. [Shot 2] At 00:06.000, the camera cuts to a closer, flatter view of the screen where the queue advances one row and the capacity bar grows a few percent, the cyan light shifting subtly. [Shot 3] At 00:11.000, the camera pulls back to a wide of the dark office with the single lit screen in the centre of the frame, the operator's silhouette in front of it. The last visible state is the screen alone, the bar nearly full.

overall_soundscape: A dark office: the fan of a laptop, a soft cursor click, the faint electrical hum of a screen and the hall compressor far behind the wall. No speech and no voices of any kind.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the office.
```

**V8 — a saída auditada (âncora BN-08)** — o laudo assinado e a garantia que a empresa já oferece.

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic macro photography, teal-and-amber colour grade, 35mm anamorphic rendering, very shallow depth of field, fine film grain. A printed technical test report lies on a clipboard on a worn workbench in the late afternoon; a laminated photo of the finished red skid is clipped to its corner, a torque wrench and a red marker lie beside it. Warm amber key light falls across the paper from a window, deep teal shadow behind, and the printed lines of the report are abstract unreadable marks - no legible words, letters or numbers. The camera is static and close. A hand enters with a pen and signs. [Shot 2] At 00:06.000, the camera cuts to a close-up of the pen tip finishing the signature line, focus shifting to the laminated photo of the skid in the corner. [Shot 3] At 00:11.000, the camera pulls back and tilts up slightly as the hand lifts the clipboard out of frame, leaving the tools and the red marker in the warm light. The last visible state is the empty bench with the tools and the red marker.

overall_soundscape: A quiet bench at the end of a shift: the dry scratch of a pen on paper, the lift of a clipboard, a single metallic tick from the torque wrench shifting on steel and distant hall air. No speech and no voices of any kind.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the bench.
```

**V9 — a escala (âncora BN-09)** — a fábrica e, atrás, a cadeia de valor (RN-05).

```
I2VA:
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Hyper-realistic cinematic aerial photography, teal-and-amber colour grade, 35mm anamorphic rendering, atmospheric haze, fine film grain. At blue hour an industrial plant on the edge of a coastal industrial zone: the assembly hall glows warm from inside, and beyond it a tank farm, racks of pipework and a pumping station sit under a deep teal sky, with distant city lights on the horizon. The camera cranes upward and back in a slow continuous rise, the plant shrinking in the frame as the zone opens around it. [Shot 2] At 00:07.000, the camera continues its rise and drifts slightly to the right, the tank farm and pipe racks sliding across the lower frame while the horizon line lifts. [Shot 3] At 00:11.500, the camera settles into a high wide hold with the whole lit plant small in the frame and the city lights banded along the horizon. The last visible state is the plant burning warm inside a cold blue landscape. No legible words, letters or numbers appear on any building, tank or vehicle; every marking is an abstract unreadable shape.

overall_soundscape: An industrial zone seen from the air: wind across the frame, a low metallic drone of plant machinery, occasional distant horn and the faint wash of surf. No speech and no voices of any kind.

non_diegetic_music: There is no audience-only score in this video; every sound is diegetic and comes from the open air over the zone.
```

## 6. Batch 4 — alternativas (sem prompt novo)

Re-submeter os prompts de V1 e V3, com o mesmo texto, dá takes alternativos para o corte. Não há
parâmetro de seed no schema actual: a variação vem da própria amostragem do modelo.

## 7. Custos, riscos e o que fazer se um clip falhar

- **Regra de facturação.** Nos planos M que cobrem o modelo, o vídeo é pago pelo limite semanal do plano
  quando o limite restante cobre o vídeo inteiro; caso contrário, são créditos da conta. Os limites de
  uso do **Token Plan legado não pagam MiniMax-H3 nem H3-Max** — só o Hailuo-2.3. Se o serviço
  recusar com 402/2056, o batch pára: não se repete a submissão sem a condição de bloqueio resolvida.
- **Cota por batch.** 3 clips × 15 s = 45 s por cota. Se a cota for contada em créditos e não em
  vídeos, 15 s é o comprimento que maximiza cobertura por crédito dentro do limite do modelo.
- **Se um clip falhar**, os outros dois do batch continuam a ser entregues; o beat correspondente
  volta a ser coberto pelo still do storyboard com movimento de Ken Burns no editor.
- **Proporção.** Em first-frame o vídeo segue a proporção do quadro (16:9) — o mesmo do deck.
- **O que nunca entra num prompt:** nomes de cliente, números de telefone, logótipos, datas reais,
  qualquer palavra legível, e as expressões «tempo real», «IoT» ou «dashboard» (erro n.º 2 do pitch).

## Sources

- Storyboard, timecodes e mapa do pitch: `docs/pitch/b-roll-pauta-5min.md`.
- Deck de 7 slides e os cinco erros do pitch: `docs/solucao/resumo-solucao.md` §5.
- Regras RN-01, RN-02, RN-03, RN-04 e RN-05: `docs/solucao/requisitos-pcp.md`.
- Contrato de sigilo do que sai se o repo ficar público: `docs/prototipo/publicacao.md`.

---

*Plano escrito em 01/12/2026, sobre a branch `task/b2-broll-video`. Os prompts estão no formato oficial
I2VA do MiniMax-H3 e cada clip é gerado em modo first-frame image-to-video a partir de um quadro de
`docs/pitch/frames/`.*