# B-roll «O Método Ganha Hora» — insert cinematográfico do pitch de 5 minutos

> Peça de pitch: 7 slides, 5 minutos. Um **insert principal de 45 s** corre por cima do slide 3
> («Como funciona no chão») e **seis stings de 2–3 s** marcam a entrada dos outros slides.
> Material do projeto PAUTA (TW Automação). Repo **público** com direitos reservados: este pacote
> é material de pitch e o material do cliente não está aqui (item 5.1.f do Regulamento).

## TL;DR

O b-roll é a camada visual que o apresentador deixa correr por cima do deck. O insert principal é um
curta de uma tacada só, montado na ordem em que a banca quer ver o produto: **problema → diagnóstico →
mecanismo único → dado vivo → qualidade ponta a ponta → escala na cadeia de valor**. São **10 planos**,
em estilo hiper-realista, com a gramática visual da direção de arte do pitch: azul-petróleo, âmbar de
lâmpada de trabalho, névoa volumétrica, grão fino.

| | |
|---|---|
| Duração do insert | 45 s (00:00–00:45), dentro do slide 3 (1:05–1:50 do pitch) |
| Voz | 3 frases do apresentador sobre o filme; o resto é imagem e som de oficina |
| Quadros | 10 — `frames/broll-01-chao-azul.jpg` … `frames/broll-10-skid-heroi.jpg` |
| Stings | 6, de 2–3 s, recortados dos mesmos quadros (sem quadro novo) |
| Ficheiro canónico | este documento; previz animado em `docs/pitch/b-roll-pauta-5min.html` |
| Gravação | **sintética** — ainda não houve visita técnica; os mesmos enquadramentos filmados na TW substituem os quadros |

## 1. Onde este b-roll entra no pitch

O deck e os tempos são os canónicos de `docs/solucao/resumo-solucao.md` §5 (7 slides, 5 min). O
b-roll não muda um tempo de slide: ele **ocupa o silêncio dentro do slide 3** e marca as transições.

| Slide | Tempo | O que o ecrã mostra | Vídeo | Fala do apresentador |
|---|---|---|---|---|
| 1 | 0:00 | as 5 dores da TW | **sting** BN-01 (2 s) | «A gente monta skid, sistema de bombeamento e quadro sem saber em quantos dias entrega.» |
| 2 | 0:40 | proposta de valor | **sting** BN-05 (2 s) | «Um padrão de montagem com tempo-padrão: o roteiro nasce com undefined…» |
| 3 | 1:05 | Pauta + Painel | **INSERT 45 s** (00:00–00:45 do filme) | 3 frases sobre o filme (§4) |
| 4 | 1:50 | standard / adaptação / novo | **sting** BN-06 (2,5 s) | «Kanban e ERP existem há 40 anos… o que ninguém tem é o tempo-padrão da montagem da TW.» |
| 5 | 2:30 | custo, por skid, offline, margem | **sting** BN-07 (2,5 s) | «Cada skid novo é só um roteiro novo. Nenhum servidor novo, nenhuma licença.» |
| 6 | 3:05 | business case | **sting** BN-08 (3 s) | «R$ 0 de software, 11,3 horas devolvidas por montagem, prazo auditável.» |
| 7 | 3:55 | os 3 pedidos | **sting** BN-10 (2,5 s) | «Precisamos de um skid, duas semanas e undefined no início.» |

Tempo total de vídeo: **59,5 s em 5 min** (≈ 20 % do pitch em imagem, ≈ 8 % do tempo do apresentador).

> O slide 6 tem fala própria e número com lastro — ver `docs/solucao/slide6-roteiro.md`. O sting de
> BN-08 entra **antes** da frase do número, nunca por cima dela.

## 2. O insert: 10 planos, 45 s

| # | Timecode | Dur. | Plano | O que se vê | Regra ligada |
|---|---|---|---|---|---|
| BN-01 | 00:00–00:05 | 5 s | WIDE | Chão de fábrica no blue hour; skid vermelho meio montado sobre carrinhos | — |
| BN-02 | 00:05–00:08 | 3 s | OVER-SHOULDER | Escritório à noite: portátil com grelha, telefone a tocar, capacete na mesa | — |
| BN-03 | 00:08–00:11 | 3 s | MACRO | Mãos com luva a procurar a peça no caixote | RN-01 |
| BN-04 | 00:11–00:15 | 4 s | OVER-SHOULDER | Lousa, equipa em volta da mesa: a pergunta que ninguém responde | — |
| BN-05 | 00:15–00:20 | 5 s | INSERT ECRÃ | Fila a alimentar a barra de capacidade; o painel | RN-02 · RN-03 |
| BN-06 | 00:20–00:25 | 5 s | MACRO | Dedo com luva a carregar no botão; temporizador a correr | RN-06 |
| BN-07 | 00:25–00:29 | 4 s | MEDIUM | Bins etiquetados e conferência de kit com checklist | RN-01 |
| BN-08 | 00:29–00:33 | 4 s | CLOSE | Laudo de testes assinado, foto do skid presa ao clipboard | RN-04 |
| BN-09 | 00:33–00:39 | 6 s | CRANE / AÉREA | A fábrica e, atrás, a cadeia de valor | RN-05 |
| BN-10 | 00:39–00:45 | 6 s | HERO | O skid pronto, luz de recorte, reflexo no chão | — |

**Leitura do arco:** BN-01→BN-03 mostram que o atraso não está na montagem mas na espera; BN-04 é a
virada do diagnóstico (o método nunca foi escrito); BN-05 e BN-06 são o mecanismo e o dado vivo;
BN-07 e BN-08 fecham a qualidade nas duas pontas (entrada e saída); BN-09 e BN-10 abrem a escala e
fazem o *product show-up*.

**No deck.** Quatro destes quadros entram também nas lâminas 3 e 4 do deck, em par antes/depois com
legenda e KPI: **BN-03 → BN-07** (lâmina 3) e **BN-04 → BN-06** (lâmina 4). São os mesmos dez quadros,
sem imagem nova: a gravação sintética substitui-se quadro a quadro quando a filmagem existir.

## 3. Stings: 6 recortes, 0 quadros novos

Os stings são **recortes (push-in) dos mesmos 10 quadros** — é assim que se corta a sério: um master,
várias framings. Nenhum quadro novo, nenhuma imagem extra, nenhuma inconsistência de luz.

| Slide | Entrada | Dur. | Recorte | Intenção |
|---|---|---|---|---|
| 1 | 0:00 | 2 s | BN-01 · push-in no skid | abre no chão real, não numa tela |
| 2 | 0:40 | 2 s | BN-05 · 60 % do ecrã | a promessa aparece como mecanismo |
| 4 | 1:50 | 2,5 s | BN-06 · dedo + temporizador | «o que já existe, o que é nosso» |
| 5 | 2:30 | 2,5 s | BN-07 · bins etiquetados | escala: cada skid novo é só um roteiro novo |
| 6 | 3:05 | 3 s | BN-08 · mão a assinar | os números: custo conhecido |
| 7 | 3:55 | 2,5 s | BN-10 · skid herói | o pedido: um skid, duas semanas |

## 4. Roteiro (screenplay)

> Formato de screenplay. `INT./EXT.` = interior/exterior; `V.O.` = voz off. O que está entre parênteses
> não é fala: é instrução de som ou de câmara. O apresentador fala em três momentos (marcados **VOZ DO
> APRESENTADOR**); o resto do insert é imagem e som de oficina.

### ATO I — O PROBLEMA (00:00–00:11)

**CENA 1 · INT. GALPÃO DE MONTAGEM — BLUE HOUR — 00:00–00:05 — WIDE**

*(Som: compressor ao fundo, metal. Nada de música.)*

O galpão de montagem, ao fim da tarde. Um skid de bombeamento pintado de vermelho, meio montado,
sobre carrinhos. Lâmpadas de trabalho quentes em fila. Janelas altas com luz azul. Dois operários ao
fundo, desfocados, a trabalhar. A câmara não se move: **é o chão real que a banca não está a ver.**

**VOZ DO APRESENTADOR (sobre a imagem):**
> «Semana 1 undefined dita o roteiro de um skid real.»

**CENA 2 · INT. ESCRITÓRIO DA FÁBRICA — NOITE — 00:05–00:08 — OVER-SHOULDER**

Portátil aberto com uma grelha de células. Um telefone toca. A mão do gestor fica sobre o rato, sem
clicar. O capacete amarelo está em cima da mesa, ao lado do rolo de desenho.

*(Campainha do telefone: dois toques e silêncio.)*

**CENA 3 · INT. BANCADA — 00:08–00:11 — MACRO**

Mãos com luva de trabalho levantam uma flange no ar. O caixote de peças está aberto. Falta a peça.
A câmara vai ao relógio de parede: um minuto. Dois.

### ATO II — O DIAGNÓSTICO (00:11–00:15)

**CENA 4 · INT. SALA DE REUNIÃO — NOITE — 00:11–00:15 — OVER-SHOULDER DA MESA**

Uma lousa com uma grelha desenhada à mão e uma pergunta grande no topo. Cinco pessoas em volta da
mesa. Ninguém responde. Cada uma tem a resposta na cabeça; nenhuma a tem no papel.

*(Só o zumbido do projetor desligado.)*

**VOZ DO APRESENTADOR (sobre a imagem):**
> «E o primeiro número que sai é o tempo-padrão — que hoje não existe em lugar nenhum.»

### ATO III — O MECANISMO E O DADO VIVO (00:15–00:25)

**CENA 5 · INT. PAINEL DE OFICINA — 00:15–00:20 — INSERT ECRÃ**

As ordens entram por ordem de chegada e a capacidade é consumida dia a dia. A data prometida deixa de
ser palpite e passa a ser o resultado de uma conta. *A interface é sintética: nenhuma linha pode ser
lida como dado de cliente.*

**VOZ DO APRESENTADOR (sobre a imagem):**
> «No fim do dia o painel mostra o que está atrasado.»

**CENA 6 · INT. BANCADA — 00:20–00:25 — MACRO**

Um tablet robusto preso à bancada. O temporizador corre. O dedo, com luva e graxa, carrega no
botão. O número entra: **medido, não lembrado.**

**VOZ DO APRESENTADOR (sobre a imagem):**
> «O montador marca cada etapa, sem internet.»

### ATO IV — QUALIDADE NAS DUAS PONTAS (00:25–00:33)

**CENA 7 · INT. ARMAZÉM DE PEÇAS — 00:25–00:29 — MEDIUM**

Bins de aço etiquetados, arrumados por ponto de uso. O operador confere cada item contra a lista.
Ao fundo, pela porta, o skid vermelho. **Só com o kit completo a encomenda entra na fila.**

**CENA 8 · INT. BANCADA — FIM DE TARDE — 00:29–00:33 — CLOSE**

Um laudo de testes impresso num clipboard. Uma mão assina. Uma fotografia do skid, plastificada,
presa ao canto. Torquímetro e marcador vermelho ao lado.

### ATO V — A ESCALA E O SHOW-UP (00:33–00:45)

**CENA 9 · EXT. ZONA INDUSTRIAL — BLUE HOUR — 00:33–00:39 — CRANE / AÉREA**

A fábrica com a luz ligada por dentro; atrás, tanques, racks de tubulação, uma estação de bombeamento,
as luzes da cidade no horizonte. Ninguém em cena: a escala não precisa de rosto.

**CENA 10 · INT. GALPÃO — NOITE — 00:39–00:45 — HERO**

O skid pronto. Motor, tubulação com flanges, manómetros, armário de comando. Luz de recorte a
contornar o equipamento; reflexo molhado no chão.

**VOZ DO APRESENTADOR (sobre a imagem):**
> «É assim que a data deixa de ser chute: um método escrito, medido, no chão.»

*(O filme corta para o slide 4 no último frame: «O que já existe, o que é nosso».)*

## 5. Guardrails

**Sigilo (5.1.f).** Nenhum nome de cliente, nenhum número de telefone, nenhum logótipo, nenhum
documento real. As fotocópias da lousa, do checklist e do laudo são sintéticas e ilegíveis de
propósito. Figurantes, não staff da TW — até a visita técnica.

**Honestidade do pitch.** O filme mostra **método**, não *software*: não aparece «tempo real», «IoT»
nem «dashboard» (é o erro n.º 2 da lista em `docs/solucao/resumo-solucao.md` §5). O operário é que
marca, não o gerente (`a anti-tese (retirada do repositorio)` §2). O poka-yoke **trava** a entrada da
encomenda: o valor está no que *não* entra na fila (RN-01).

**Números.** Nenhum número aparece escrito no ecrã. Os únicos números do pitch são os do slide 6, com
o selo de evidência na cabeça de quem fala (`docs/solucao/slide6-roteiro.md`).

**Escopo do que o filme promete.** O filme **não** mostra: ERP, SCADA, telemetria, servidor, nuvem,
licença, IoT. Mostra: roteiro escrito, tempo medido, fila com data, kit conferido, laudo assinado.

## 6. Som, cor e entrega

| | |
|---|---|
| Som | Sem música nos primeiros 45 s do pitch. Som de oficina (metal, apito, compressor) + voz. Cada corte casa com um impacto real. Um único baixo no fecho do slide 7. Mix sugerido: −14 LUFS para o insert (valor de referência, não medido). |
| Cor | Azul-petróleo nas sombras, âmbar nas fontes práticas, névoa volumétrica, grão fino — a mesma paleta da direção de arte em `o painel de operacao noturno (retirado do repositorio)`. |
| Câmara | 35 mm anamórfico, profundidade de campo curta, sem movimento de câmara nos planos de problema (estáticos, para o olhar parar) e movimento lento no clímax (BN-09, BN-10). |
| Entrega | 4K, 16:9, 25 fps, ProRes 422 HQ ou DNxHR HQX. Se o projetor for 4:3, recortar o master para 1,85:1 no editor — nunca no deck. |
| Pacote | 1 ficheiro `.mov` + este storyboard + o previz `.html` como anexo do pacote de pitch. |

## 7. Prompts e proveniência dos quadros

Cada quadro é uma geração de texto-a-imagem com a mesma âncora de estilo. A âncora é o que garante
que a série leia como um filme só:

> **Âncora de estilo (comum a todos):** hyper-realistic cinematic still, 35mm anamorphic lens,
> teal-and-amber industrial colour palette, volumetric haze, practical work lamps, fine film grain,
> shallow depth of field, photorealistic, no visible lettering: all labels, screens and signage rendered
> as abstract unreadable glow, unbranded generic machinery.

| # | Ficheiro | Motor | Prompt (resumo fiel) |
|---|---|---|---|
| BN-01 | `frames/broll-01-chao-azul.jpg` | MiniMax H3 | Wide shot of a mid-size industrial assembly hall at blue hour. A half-built red painted pumping skid with motors, flanged pipework and an open electrical cabinet sits on roller carts under a row of warm pendant work lamps. Cool teal daylight spills through tall industrial windows. Two workers in navy coveralls, hard hats and gloves work in the background, slightly out of focus. Wet concrete floor with soft reflections. |
| BN-02 | `frames/broll-02-planilha-chute.jpg` | MiniMax H3 | Over-the-shoulder night shot of a small factory office: a desk with an open laptop whose screen shows a spreadsheet grid rendered as abstract unreadable glow, a ringing desk phone, a yellow hard hat and a rolled drawing. Through the window behind, the dark blue assembly hall. Single warm desk lamp against teal ambient. A man's shoulder and hand on the mouse, hesitating. |
| BN-03 | `frames/broll-03-espera-peca.jpg` | MiniMax H3 | Extreme close-up of oil-stained gloved hands holding a steel flange fitting in mid-air above a parts bin, searching for a matching bolt. Scattered washers and a torque wrench on the bench, a red skid blurred behind. Warm task lamp raking across the metal, teal shadows in the background. |
| BN-04 | `frames/broll-04-diagnostico-lousa.jpg` | MiniMax H3 | Night meeting room inside an industrial plant: five workers and a grey-haired engineer around a scuffed table, a whiteboard behind them covered with a hand-drawn grid of blurred unreadable marks. Projector off, one cold overhead light and warm window spill. Documentary realism, natural skin tones, slightly handheld framing, faces partly turned away. |
| BN-05 | `frames/broll-05-mecanismo-fila.jpg` | MiniMax H3 | Over-the-shoulder close-up of a dark industrial dashboard on a laptop in a dim plant office: an abstract glowing cyan visualization of a horizontal queue of order rows feeding into a capacity bar, all text rendered as unreadable glow, reflected in the operator's glasses and on the desk. Deep teal-black room, warm rim light on the shoulder. |
| BN-06 | `frames/broll-06-cronometro-dedo.jpg` | MiniMax H3 | Macro close-up of a rugged tablet clamped to a steel workbench, its screen glowing with one large circular button and a running timer ring, an oil-stained gloved finger pressing the button. Heat haze in the air, a welder's sparks far in the blurred background. Warm amber key light, teal shadows, very shallow depth of field. |
| BN-07 | `frames/broll-07-poka-yoke-bins.jpg` | Bailian wan2.7-image | Medium shot of a parts rack of steel bins in a plant store room; a worker in coveralls and gloves checks parts against a clipboard checklist with a torque wrench in hand; a red pumping skid visible through the open doorway in the background. Cool fluorescent light mixed with warm daylight, industrial 5S arrangement. |
| BN-08 | `frames/broll-08-livro-garantia.jpg` | Bailian wan2.7-image | Close-up of a printed technical test report on a clipboard lying on a workbench, a hand signing it with a pen, a laminated photo of a finished skid clipped to the corner, a torque wrench and a red marker nearby. Dusk light through a workshop window, warm amber key, teal shadows, macro detail. |
| BN-09 | `frames/broll-09-cadeia-valor.jpg` | Bailian wan2.7-image | Crane-up aerial at blue hour over an industrial plant on the edge of a coastal industrial zone: the lit assembly hall glowing through the structure, tank farm and pipe racks and a pumping station beyond, distant city lights on the horizon, deep teal sky. Epic scale, atmospheric haze, no people visible. |
| BN-10 | `frames/broll-10-skid-heroi.jpg` | Bailian wan2.7-image | Hero product shot of a completed red painted industrial pumping skid with electric motor, flanged process piping, pressure gauges and a grey electrical control cabinet, standing on a polished workshop floor at night. Dramatic rim light outlining the equipment, warm work lamps behind, soft reflections on the wet floor, faint volumetric haze, three-quarter angle. |

**Dois motores, uma paleta.** Seis quadros saíram do gerador MiniMax H3 (16:9, 4K) e quatro do
Bailian `wan2.7-image` (2688×1536, sem marca d’água). A paleta, a lente e o objeto-protagonista
(o skid vermelho) coincidem; o grão e o contraste variesem ligeiramente entre os dois grupos. Se a série
for refinada, regerar os dez no mesmo motor — os prompts acima bastam para isso.

## 8. Lacunas abertas

1. **Gravação real.** Até à visita técnica, os quadros são sintéticos. Na TW, filmar **os mesmos
   enquadramentos** de BN-01, BN-03, BN-06, BN-07 e BN-10 com undefined e substituir os quadros.
2. **Tempos-padrão ainda são estimativa.** O filme não escreve números; a voz também não deve
   prometer 23,2 h-homem sem o selo de [estimativa] (`docs/solucao/resumo-solucao.md` §2.1).
3. **Complementaridade com o documentário.** Existe um documento-irmão com 8 cenas (formato
   documentário, 8 min), ainda não indexado no grafo central. Este pacote **não o substitui**: é o
   corte curto que cabe dentro dos 5 minutos do pitch.
4. **Legenda e acessibilidade.** O previz tem legendas; o ficheiro final precisa de legendas
   queimadas em PT-BR para a projeção e de um ficheiro `.srt` para o vídeo institucional.
5. **Sem medição de BILLING de imagem.** O custo dos quadros não entra no business case: é material
   de pitch, não custo de operação.

## Sources

- Deck, tempos dos slides e lista dos cinco erros do pitch: `docs/solucao/resumo-solucao.md` §5.
- Regras de negócio citadas por quadro (RN-01 a RN-06): `docs/solucao/requisitos-pcp.md`.
- Números com selo de evidência e o que **não** dizer: `docs/solucao/slide6-roteiro.md`.
- Comportamento pedido pela TW e não-objetivos (sem ERP, sem SCADA, sem promessa sem medição):
  `o brief do desafio (retirado do repositorio)` §6–§7.
- Contra-argumentos que o filme tem de respeitar (o montador marcar sozinho; R$ 0):
  `a anti-tese (retirada do repositorio)`.
- Raiz do problema e lacunas L1–L7: `o diagnostico sintetizado (retirado do repositorio)`.
- Paleta e direção de arte do pitch: `o painel de operacao noturno (retirado do repositorio)`.
- Ecrãs e regras espelhadas na demonstração: `docs/artifacts/produto-pauta.html`.
- Dados de demonstração (sintéticos, rotulados DEMO): `docs/datasets/dataset-catalog.md`.