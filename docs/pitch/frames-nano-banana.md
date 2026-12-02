# Frames «nano banana» — fábrica de prompts da nova série visual do pitch

> **Todas as imagens desta série são sintéticas, geradas por IA.** Nenhuma delas é fotografia de uma
> unidade do cliente nem filmagem da TW Automação. O repositório é público: as imagens mostram
> fábricas e equipas genéricas, sem cliente, marca, documento ou número real identificável.

## TL;DR

Esta é a fábrica de prompts da **nova série visual do pitch**, para gerar com o modelo **nano
banana** via `connector__matrix__generate_image`. O lote principal tem **20 prompts**, um por
cenário, em cinco séries (A fábrica · B a rotina do cliente · C o produto · D a decisão de negócio ·
E o produto de dados e a promessa). Cada prompt está pronto a copiar e colar: **60 a 110 palavras**,
em inglês, com enquadramento, movimento de câmara, luz, ambiente e sujeito em foco declarados.

Os **20 pedidos JSON prontos a submeter** estão na §4, em **dois blocos de dez** (o limite do
conector por chamada). Nenhum pedido leva `reference_images`: é geração texto→imagem. E a regra que
não se negocia: **zero texto legível, zero logótipo, zero marca** em qualquer imagem da série.

**Contagem (ler antes de submeter).** A lista de cenários recebida tem **21** entradas
(A: 4 · B: 5 · C: 4 · D: 4 · E: 4), não 20. Como o conector aceita no máximo 10 pedidos por
chamada, o **lote principal fica em 20** — dois blocos de 10 — e o cenário em excesso, **B5 (receção
de fornecedor)**, está pronto no **anexo** da §3 e da §4, com o seu pedido JSON. Nenhum prompt foi
trocado por outro: se a contagem final for 20, é o anexo que sai (ou o cenário que preferires
trocar), e o resto da série não muda.

**Estado no repositório.** As imagens desta série já foram geradas pelo agente principal e estão em
`docs/pitch/frames/` com os nomes da §5 (`.jpg`). Os `output_file` desta folha são esses mesmos
nomes: reenviar um pedido regenera a imagem no lugar certo, sem criar duplicados.

**Um pedido fora da série.** O fundo do slide de abertura do pitch de 4 minutos
(`nano-S1-pavilhao`) não é um cenário de insert: foi gerado à parte, para a figura
`docs/pitch/figura-s1.html`, e está na §3 (fora da série) e na §4 com o seu recibo. A série continua com 21
imagens; com esta, a pasta `docs/pitch/frames/` tem 22.

Esta série **não repete** os 10 quadros que já existem em `docs/pitch/frames/broll-*.jpg` — aqueles são
o storyboard dos slides. Aqui cada imagem prova uma coisa nova do argumento do PAUTA.

## 1. A receita de estilo

### 1.1 O bloco de estilo (reutilizar em todos os prompts)

Este texto é a base medida nos frames de referência do mood board do repo (`docs/panorama/frames/`).
Começa cada prompt por ele e adapta só o que muda de cena:

```
Cinematic hyperreal still, <enquadramento e movimento de câmara> at 35mm, <ambiente e acao>.
<Luz principal: uma warm practical ambar como key; fill frio de janela; feixes visiveis>.
Teal and orange grading, deep petrol shadows, dense blacks. <Sujeito em foco>. Navy coveralls,
yellow safety vest and hard hat. Shallow depth of field, fine film grain, no readable text,
no logos, no brand marks.
```

Leitura do bloco:

| Eixo | O que fixa |
|---|---|
| Câmara | Still de cinema, não ilustração: 35 mm, profundidade de campo curta, grão de filme fino. |
| Cor | Teal & orange: sombras em petróleo profundo, pretos densos, âmbar só na luz prática e no amarelo de segurança. |
| Luz | Uma lâmpada pendente quente faz o key; a luz fria entra como fill a um quarto da força; a névoa torna o feixe visível. |
| Assunto | Metal e mão: skids, bombas, quadros, ferramentas, luvas. Nada de sala de reunião como plano principal. |
| Restrições | Sem texto legível, sem logótipo, sem marca, sem número de série. |

### 1.2 Os seis tokens a manter em todos os prompts

Se um token falta, o quadro sai da série e o pitch perde a unidade visual. Estes são literais e
aparecem em todos os prompts (muda só a inicial da frase, o texto é o mesmo):

| # | Token | Para que serve |
|---|---|---|
| T1 | `Cinematic hyperreal still` | Fecha o registo: fotografia de cinema, não desenho nem render. |
| T2 | `at 35mm` + `Shallow depth of field` | Fixa a óptica e separa o sujeito do fundo. |
| T3 | `teal and orange grading, deep petrol shadows, dense blacks` | Fixa o grading e impede o quadro lavado. |
| T4 | `volumetric haze` + `strong rim light` | Dá o feixe visível e o recorte de silhueta. |
| T5 | `warm practical` | Garante a key âmbar. O fill frio varia com a cena (janela, porta aberta, luz do dia). |
| T6 | `no readable text, no logos, no brand marks` | A negativa: nenhum texto, nenhuma marca, nenhum número real. |

E a fórmula de uniforme, presente em todos: **navy coveralls, yellow safety vest and hard hat**.

## 2. Como submeter

O gerador é o conector `connector__matrix__generate_image`. Cada bloco JSON da §4 é um ficheiro
de argumentos completo: grava-o num ficheiro `.json` e passa-o com `--args-file`.

```bash
mcode-tools connector call connector__matrix__generate_image --args-file nano-lote-1.json
```

Parâmetros usados em todos os pedidos:

| Parâmetro | Valor | Porquê |
|---|---|---|
| `aspect_ratio` | `"16:9"` | É o formato do deck (1920×1080). |
| `area` | `"2K"` | Resolução suficiente para slide e para fullscreen. |
| `output_format` | `"jpeg"` | Formato leve para o repo. |
| `n` | `1` | Uma imagem por pedido, com nome próprio. |
| `output_file` | `nano-<ID>-<slug>` | Nome base do ficheiro final (ver §5). |

Lotes, porque **o conector aceita no máximo 10 pedidos por chamada**:

| Lote | Ficheiro de argumentos | Pedidos | Cobre |
|---|---|---|---|
| 1 | `nano-lote-1.json` | 10 | A1–A4, B1–B4, C1, C2 |
| 2 | `nano-lote-2.json` | 10 | C3, C4, D1–D4, E1–E4 |
| 3 (anexo, opcional) | `nano-lote-3.json` | 1 | B5 — a receção de fornecedor |

**Custo:** cada imagem entregue é cobrada uma vez. Com `n: 1` nos 20 pedidos do lote principal,
são 20 imagens e 20 entregas — uma por pedido. O anexo soma uma entrega se for submetido. Para
seguir uma geração específica, guarda o `node_id` devolvido.

O `output_file` é o nome base; a extensão final é a do `output_format`. Para obter o endereço de
download de cada imagem, usa o `node_id` devolvido com `get_asset_url`.

## 3. Os 20 prompts

Cada bloco de código abaixo é o prompt na íntegra, com um parágrafo por linha. Copia tudo o que
está dentro do bloco — não há trabalho extra de preparação. O prompt de cada ID é byte-a-byte igual
ao `prompt` do pedido JSON correspondente na §4.

### Série A — A fábrica e a linha

#### A1 · Chão azul: a nave no arranque

```
Cinematic hyperreal still, low tracking shot at 35mm gliding at knee height along a wide factory hall at blue hour, a completed pumping skid slightly right of centre as the hero object.

Single warm practical key light above the machine, cold window fill from the left, volumetric haze catching the beams, strong rim light along the pipework, specular highlights on flanged metal.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat of one operator crossing the near foreground in soft silhouette. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** A fábrica a arrancar: o skid é o herói do quadro e uma silhueta cruza a frente para dar escala. Enquadramento baixo em passagem, deliberadamente diferente do plano geral parado e do herói estático que já existem na série dos slides.

#### A2 · Sala de controlo: painéis antigos com retrofit

```
Cinematic hyperreal still, wide shot at 35mm of a dim control room corner, camera arcing slowly right around a row of ageing steel control cabinets with open doors.

One warm practical lamp rakes the dusty metal, cold window fill from the left, volumetric haze in the air, strong rim light picking out the cabinet edges, specular highlights on screws and busbar shields.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat; gloved hands fitting a compact modern module among old relays, tools on the bench. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O antes e o depois no mesmo armário: relés antigos à volta de um módulo novo que cabe sem refazer o quadro. É a promessa do retrofit lida no metal, não em esquema.

#### A3 · Doca: o skid novo a chegar

```
Cinematic hyperreal still, static low wide shot at 35mm at the threshold of an industrial loading dock with the roller shutter half open, a new skid just inside.

Cold daylight floods in from outside as a hard backlight while a single warm practical glows deep inside the hall, volumetric haze between the two, strong rim light along the door frame and the crated steel machine, specular highlights on its sheet metal.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, one operator steadying the skid on its castors. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** A entrada do skid na nave: a luz fria da doca a bater contra o practical quente lá dentro. Prova que o produto entra na fábrica montado, não em peças soltas.

#### A4 · Manutenção preventiva: técnico a medir

```
Cinematic hyperreal still, macro close-up at 35mm of a technician's gloved hands taking a measurement with a caliper across a pump flange, camera pushing in slowly on the hands.

Single warm practical key light grazing the polished steel, cold window fill behind, volumetric haze and dust, strong rim light along the tool edge, specular highlights on the machined face.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls sleeve, yellow safety vest cuff, hard hat strap visible. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** Mão, ferramenta e medida no flange: o gesto de manutenção que sustenta o tempo-padrão. É a rotina que justifica registar a etapa — e o contraponto ao «fazemos depressa».

### Série B — A rotina do cliente

#### B1 · Passagem de turno: o briefing das 7h

```
Cinematic hyperreal still, documentary medium shot at 35mm, handheld drift at chest height around a small group of operators gathered by a workbench at the start of the morning shift.

Warm practical light from one pendant lamp overhead, cold daylight flooding through the factory windows as fill, volumetric haze with visible beams, strong rim light on shoulders, specular highlights on the bench tools.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vests, hard hats; one lead worker speaking with his back to camera, faces turned away. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** A passagem de turno é quando o método passa de boca em boca. Numa imagem só, mostra-se o grupo a ouvir e o líder de costas: a instrução existe, mas ainda não está escrita.

#### B2 · Paragem não planeada: máquina parada, técnico a chegar

```
Cinematic hyperreal still, handheld follow shot at 35mm moving with a technician walking fast down a dark production aisle toward a stopped machine, slight motion blur behind.

A red beacon on the machine glows as the only accent, one warm practical lamp above the aisle, cold window fill at the far end, volumetric haze, strong rim light along the machine edge, specular highlights on the guardrail.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, toolbox in hand. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O susto tem hora: a máquina parou e alguém vem. É o custo da paragem não planeada antes de haver método — o problema que a PAUTA endereça.

#### B3 · Calibração: o cronómetro e o papel

```
Cinematic hyperreal still, macro close-up at 35mm, camera sliding across a steel bench top where a mechanical stopwatch lies beside a handwritten log sheet and a pen, the sheet covered in illegible abstract handwriting.

Warm practical key light from the side, cold window fill behind, volumetric haze, strong rim light along the stopwatch bezel, specular highlights on the glass and the steel rule.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls cuff, yellow safety vest, a gloved hand resting on the paper. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** Cronómetro mecânico e folha manuscrita: o tempo registado à mão, no papel. O registo é físico, e é isso que esta série tem de provar — não um ecrã.

#### B4 · A peça que falta: o operário à procura do componente

```
Cinematic hyperreal still, medium-wide shot at 35mm down a parts aisle, camera tracking sideways past a worker searching a rack of steel bins, his body half turned, hand opening a drawer of fasteners.

A single warm practical light hangs over the aisle, cold window fill from the far end, volumetric haze between the shelves, strong rim light along the rack edges, specular highlights on the tin bins.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, gloves. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O operário procura em prateleiras, não só em caixotes: a espera tem escala humana. Plano mais largo que o macro das mãos, para não repetir o quadro já existente.

### Série C — O produto e o serviço

#### C1 · Skid pré-fabricado pronto a enviar

```
Cinematic hyperreal still, wide low-angle shot at 35mm of a prefabricated skid standing on a transport trailer in the assembly bay, camera drifting slowly right to reveal the full length.

Warm practical work lamps overhead, cold daylight from the high windows as fill, volumetric haze, strong rim light outlining the machine, specular highlights on the wrapped edges and the tie-down straps.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat of one worker checking the last strap in the background, slightly out of focus. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O skid embalado, preso, à espera de sair. É a prova visual de que se entrega um conjunto, não um conjunto de peças.

#### C2 · Retrofit do quadro eléctrico

```
Cinematic hyperreal still, close-up at 35mm inside an open electrical cabinet, camera pushing in on a neat row of new modular components mounted on the backplate.

Warm practical key light from a head lamp raking the panel, cold window fill at the edge of frame, volumetric haze and dust, strong rim light on the cabinet frame, specular highlights on the metal backplate and the terminal blocks.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls sleeve, yellow safety vest cuff, gloved hands with a screwdriver tightening a terminal. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O quadro renovado por dentro: módulos novos em chapa antiga. Plano curto, luz de capacete — a prova está no detalhe, e o detalhe mostra trabalho feito dentro do que já existia.

#### C3 · Comissionamento em obra com o cliente

```
Cinematic hyperreal still, medium two-shot at 35mm in a plant under commissioning, camera holding a slow lateral arc around a completed skid and the two people beside it.

A warm practical work light as key, cold daylight through the open structure as fill, volumetric haze, strong rim light on the figures, specular highlights on the pipework.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls and hard hat of the technician, and a plain dark jacket with a hard hat for the client representative, both in profile, faces turned away. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O cliente ao lado do skid, em obra, a ver a máquina viva. É quando a promessa sai do papel e ganha interlocutor — com rostos virados de lado, sem identidades.

#### C4 · Kit de documentação que acompanha a entrega

```
Cinematic hyperreal still, top-down close-up at 35mm over an open document binder on a folding table, camera descending slowly onto the pages.

Warm practical lamp from the left as key, cold window fill from the right, volumetric haze, strong rim light along the paper edges, specular highlights on the plastic sleeves and the binder ring.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls cuff, yellow safety vest, bare hands turning a page of blank technical sheets, a rolled drawing and a small case beside. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O que vai com a máquina: dossier, folhas, esquema enrolado. É a garantia auditável — a mesma ideia do laudo já existente, noutro suporte e noutro gesto.

### Série D — A decisão de negócio (o valor)

#### D1 · Reunião de promessas de prazo

```
Cinematic hyperreal still, medium shot at 35mm of a small site office at dusk, camera sliding slowly past a table where two people lean over a rolled drawing of abstract illegible marks.

One warm practical desk lamp is the key, cold window fill from the dark window behind, volumetric haze in the corner, strong rim light along the shoulders, specular highlights on the lamp shade.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls and hard hat on the site manager, a plain shirt on the commercial lead, faces turned away from camera. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** Dois lados, uma folha: quem promete e quem executa a olhar para o mesmo papel. É a decisão de negócio que o método torna defensável.

#### D2 · O custo do retrabalho

```
Cinematic hyperreal still, low ground-level shot at 35mm, camera crawling slowly forward across scuffed wet concrete toward a discarded machine part lying in the open.

Warm practical light spilling from a doorway behind as rim, cold window fill from the far side, volumetric haze low to the floor, strong rim light outlining the part, specular highlights on the ground streaks and the cut metal face.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls and yellow safety vest leg stepping into frame, hard hat in hand. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** A peça no chão, à espera de reparação. Plano quase ao nível do chão, com uma perna a entrar de quadro: o retrabalho não é um número, é piso molhado e metal.

#### D3 · Auditoria: a rastreabilidade do lote

```
Cinematic hyperreal still, over-the-shoulder shot at 35mm in a store room, camera drifting over the shoulder of an inspector comparing a crate tag with a printed manifest on a clipboard.

Warm practical lamp over the desk, cold window fill from a small high window, volumetric haze, strong rim light along the crate edges, specular highlights on the plastic tag holders and the clipboard clip.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, the manifest covered in abstract illegible marks. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O inspetor a conferir etiqueta e manifesto. Quando o cliente audita, é isto que tem de responder: cada lote tem origem e o registo está ligado.

#### D4 · O antes e depois do método

```
Cinematic hyperreal still, wide shot at 35mm of one assembly bench at night, camera arcing slowly along its length, both halves in frame.

The near half sits in cold shadow with scattered tools and a crumpled note; the far half, under a warm practical lamp, is laid out in order on a work mat. Volumetric haze above the bench, strong rim light on the mat edge, specular highlights on the steel tools.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat of a worker entering frame. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** A mesma bancada, duas organizações: lado a lado, o caos e o arrumado, sob a mesma luz. O contraste que o método faz, sem precisar de legenda.

### Série E — O produto de dados e a promessa

#### E1 · O quadro com o plano do dia

```
Cinematic hyperreal still, medium shot at 35mm of a large planning board mounted on the workshop wall, camera drifting slowly right along rows of blank cards and magnets.

Warm practical light from one pendant lamp grazing the board, cold daylight from the high windows as fill, volumetric haze, strong rim light along the board frame, specular highlights on the magnetic discs and card holders.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat of one worker pinning a card, seen from behind. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O plano do dia num quadro de parede, com cartões em branco: cada um vê o que lhe toca. Papel e parede, ecrã nenhum.

#### E2 · O método escrito à mão e o registo do tempo

```
Cinematic hyperreal still, macro close-up at 35mm of a clipboard held in gloved hands, camera pushing in on a handwritten method sheet covered in abstract illegible ink strokes, a pocket stopwatch resting on the page.

Warm practical key light from a work lamp, cold window fill from the side, volumetric haze, strong rim light along the clipboard edge, specular highlights on the stopwatch glass.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls sleeve, yellow safety vest cuff, a pen in the other hand. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O método escrito à mão e o cronómetro ao lado: instrução e medição no mesmo suporte. É a promessa da PAUTA em papel, sem software e sem ecrã.

#### E3 · A previsão que vira uma data

```
Cinematic hyperreal still, close-up at 35mm of a paper schedule pinned to a board, camera sliding slowly across the page toward a single slot circled with a pen.

Warm practical lamp as key light, cold window fill behind, volumetric haze, strong rim light along the paper edge, specular highlights on the pen barrel and the pin heads.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls cuff, yellow safety vest, a bare hand holding the pen, the sheet entirely covered in abstract illegible marks. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** Uma data a ser circulada com a caneta, num papel de marcas abstratas. O futuro deixa de ser chute quando alguém escreve e data.

#### E4 · A ponte: do plano à obra

```
Cinematic hyperreal still, tracking shot at 35mm following a hand carrying a clipboard through a doorway from a dark office into the lit hall, camera moving with the person at shoulder height.

The warm practical lights ahead glow as key, cold window light behind as fill, volumetric haze in the doorway, strong rim light along the door frame, specular highlights on the clipboard clip and the wet floor.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat, seen from behind and in partial silhouette. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** O portador do plano a atravessar a porta para a nave. É a ponte entre o que se decidiu na sala e o que se faz no chão — a promessa que atravessa.

### Anexo — B5, o 21.º cenário da lista

A lista de cenários recebida tem 21 entradas e o limite do conector é 10 pedidos por chamada, com
o lote principal em 20. Para não perder nenhum, o excedente fica aqui: prompt pronto a copiar e
pedido JSON pronto a submeter (§4, anexo). Se a contagem final for 20, este é o bloco a descartar —
ou o cenário a trocar por outro, à tua escolha.

#### B5 · Receção de fornecedor: a inspeção de entrada

```
Cinematic hyperreal still, wide shot at 35mm of a goods-in bay with the dock door open, camera pushing slowly in past stacked crates and a pallet jack.

Cold daylight from the doorway as fill, one warm practical lamp over the inspection table, volumetric haze, strong rim light along the crate edges, specular highlights on the pallet jack forks and the wrapped machine parts.

Teal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, an inspector with a clipboard checking a part against a paper checklist, faces turned away. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.
```

**Intenção.** A receção é o primeiro controlo de qualidade do lote: o que entra é conferido contra a lista. É a rastreabilidade a nascer na entrada da fábrica.

### Fora da série — S1 · o pavilhão do slide 1 do pitch de 4 minutos

Este pedido não pertence a nenhuma das cinco séries: é o **fundo** do slide de abertura do pitch
de 4 minutos (`docs/pitch/figura-s1.html`). O slide afirma que a administração de uma ordem de
serviço inteira cabe a uma pessoa e a figura desenha essa pessoa ao centro — logo o fundo tem de vir
**vazio**, sem operários, e tem de afundar na sombra à direita, onde o scrim apaga o que ainda sobre. A
paleta vai sem ciano (o mood board exclui o ciano do deck) e sem cor de destaque.

```
Cinematic hyperreal photograph, shot on 35mm full-frame, wide empty industrial assembly hall at blue hour, camera at chest height looking down the length of the hall in deep one-point perspective. Nobody in the frame: the concrete floor is completely empty of people. Tall industrial windows along the left wall spilling cold pale daylight, a row of warm pendant work lamps receding into the distance on the right, volumetric haze catching the beams, polished concrete floor with soft amber reflections. Steel roof trusses and a single row of columns receding; the far right of the frame sinks into deep shadow. A half-assembled industrial pump skid on wheeled carts sits in the left third, dim and half in shadow, slightly out of focus. Shallow depth of field, fine film grain, high contrast, dense blacks, restrained grade with warm amber highlights, neutral shadows and no strong colour cast, no cyan tint. No people, no text, no logos, no readable signage, no brand marks.
```

**Intensão.** O chão da fábrica sem ninguém: a nave pronta, o skid meio montado a um canto e a luz a
recuar em fila. É a atmosfera do slide de abertura — e o fundo tem de ser o mais silencioso possível,
porque quem fala é o título e a silhueta.
## 4. Os pedidos prontos a submeter

Dois blocos completos, 10 pedidos cada, **20 no total**, e um anexo de 1 pedido. `reference_images`
fica de fora de propósito: este lote é texto→imagem e não há imagem de referência a usar. Para um
lote futuro com referência, o campo aceita até 16 imagens e é aí que se aponta para os frames já
existentes.

### Lote 1 — A1 a C2 (10 pedidos)

```json
{
  "requests": [
    {
      "prompt": "Cinematic hyperreal still, low tracking shot at 35mm gliding at knee height along a wide factory hall at blue hour, a completed pumping skid slightly right of centre as the hero object.\n\nSingle warm practical key light above the machine, cold window fill from the left, volumetric haze catching the beams, strong rim light along the pipework, specular highlights on flanged metal.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat of one operator crossing the near foreground in soft silhouette. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-A1-chao-azul"
    },
    {
      "prompt": "Cinematic hyperreal still, wide shot at 35mm of a dim control room corner, camera arcing slowly right around a row of ageing steel control cabinets with open doors.\n\nOne warm practical lamp rakes the dusty metal, cold window fill from the left, volumetric haze in the air, strong rim light picking out the cabinet edges, specular highlights on screws and busbar shields.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat; gloved hands fitting a compact modern module among old relays, tools on the bench. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-A2-sala-de-controlo-retrofit"
    },
    {
      "prompt": "Cinematic hyperreal still, static low wide shot at 35mm at the threshold of an industrial loading dock with the roller shutter half open, a new skid just inside.\n\nCold daylight floods in from outside as a hard backlight while a single warm practical glows deep inside the hall, volumetric haze between the two, strong rim light along the door frame and the crated steel machine, specular highlights on its sheet metal.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, one operator steadying the skid on its castors. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-A3-doca-skid-a-chegar"
    },
    {
      "prompt": "Cinematic hyperreal still, macro close-up at 35mm of a technician's gloved hands taking a measurement with a caliper across a pump flange, camera pushing in slowly on the hands.\n\nSingle warm practical key light grazing the polished steel, cold window fill behind, volumetric haze and dust, strong rim light along the tool edge, specular highlights on the machined face.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls sleeve, yellow safety vest cuff, hard hat strap visible. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-A4-manutencao-preventiva"
    },
    {
      "prompt": "Cinematic hyperreal still, documentary medium shot at 35mm, handheld drift at chest height around a small group of operators gathered by a workbench at the start of the morning shift.\n\nWarm practical light from one pendant lamp overhead, cold daylight flooding through the factory windows as fill, volumetric haze with visible beams, strong rim light on shoulders, specular highlights on the bench tools.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vests, hard hats; one lead worker speaking with his back to camera, faces turned away. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-B1-passagem-de-turno"
    },
    {
      "prompt": "Cinematic hyperreal still, handheld follow shot at 35mm moving with a technician walking fast down a dark production aisle toward a stopped machine, slight motion blur behind.\n\nA red beacon on the machine glows as the only accent, one warm practical lamp above the aisle, cold window fill at the far end, volumetric haze, strong rim light along the machine edge, specular highlights on the guardrail.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, toolbox in hand. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-B2-paragem-nao-planeada"
    },
    {
      "prompt": "Cinematic hyperreal still, macro close-up at 35mm, camera sliding across a steel bench top where a mechanical stopwatch lies beside a handwritten log sheet and a pen, the sheet covered in illegible abstract handwriting.\n\nWarm practical key light from the side, cold window fill behind, volumetric haze, strong rim light along the stopwatch bezel, specular highlights on the glass and the steel rule.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls cuff, yellow safety vest, a gloved hand resting on the paper. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-B3-calibracao-cronometro"
    },
    {
      "prompt": "Cinematic hyperreal still, medium-wide shot at 35mm down a parts aisle, camera tracking sideways past a worker searching a rack of steel bins, his body half turned, hand opening a drawer of fasteners.\n\nA single warm practical light hangs over the aisle, cold window fill from the far end, volumetric haze between the shelves, strong rim light along the rack edges, specular highlights on the tin bins.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, gloves. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-B4-a-peca-que-falta"
    },
    {
      "prompt": "Cinematic hyperreal still, wide low-angle shot at 35mm of a prefabricated skid standing on a transport trailer in the assembly bay, camera drifting slowly right to reveal the full length.\n\nWarm practical work lamps overhead, cold daylight from the high windows as fill, volumetric haze, strong rim light outlining the machine, specular highlights on the wrapped edges and the tie-down straps.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat of one worker checking the last strap in the background, slightly out of focus. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-C1-skid-pr-fabricado"
    },
    {
      "prompt": "Cinematic hyperreal still, close-up at 35mm inside an open electrical cabinet, camera pushing in on a neat row of new modular components mounted on the backplate.\n\nWarm practical key light from a head lamp raking the panel, cold window fill at the edge of frame, volumetric haze and dust, strong rim light on the cabinet frame, specular highlights on the metal backplate and the terminal blocks.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls sleeve, yellow safety vest cuff, gloved hands with a screwdriver tightening a terminal. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-C2-retrofit-do-quadro"
    }
  ]
}
```

### Lote 2 — C3 a E4 (10 pedidos)

```json
{
  "requests": [
    {
      "prompt": "Cinematic hyperreal still, medium two-shot at 35mm in a plant under commissioning, camera holding a slow lateral arc around a completed skid and the two people beside it.\n\nA warm practical work light as key, cold daylight through the open structure as fill, volumetric haze, strong rim light on the figures, specular highlights on the pipework.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls and hard hat of the technician, and a plain dark jacket with a hard hat for the client representative, both in profile, faces turned away. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-C3-comissionamento-em-obra"
    },
    {
      "prompt": "Cinematic hyperreal still, top-down close-up at 35mm over an open document binder on a folding table, camera descending slowly onto the pages.\n\nWarm practical lamp from the left as key, cold window fill from the right, volumetric haze, strong rim light along the paper edges, specular highlights on the plastic sleeves and the binder ring.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls cuff, yellow safety vest, bare hands turning a page of blank technical sheets, a rolled drawing and a small case beside. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-C4-kit-de-documentacao"
    },
    {
      "prompt": "Cinematic hyperreal still, medium shot at 35mm of a small site office at dusk, camera sliding slowly past a table where two people lean over a rolled drawing of abstract illegible marks.\n\nOne warm practical desk lamp is the key, cold window fill from the dark window behind, volumetric haze in the corner, strong rim light along the shoulders, specular highlights on the lamp shade.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls and hard hat on the site manager, a plain shirt on the commercial lead, faces turned away from camera. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-D1-promessas-de-prazo"
    },
    {
      "prompt": "Cinematic hyperreal still, low ground-level shot at 35mm, camera crawling slowly forward across scuffed wet concrete toward a discarded machine part lying in the open.\n\nWarm practical light spilling from a doorway behind as rim, cold window fill from the far side, volumetric haze low to the floor, strong rim light outlining the part, specular highlights on the ground streaks and the cut metal face.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls and yellow safety vest leg stepping into frame, hard hat in hand. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-D2-custo-do-retrabalho"
    },
    {
      "prompt": "Cinematic hyperreal still, over-the-shoulder shot at 35mm in a store room, camera drifting over the shoulder of an inspector comparing a crate tag with a printed manifest on a clipboard.\n\nWarm practical lamp over the desk, cold window fill from a small high window, volumetric haze, strong rim light along the crate edges, specular highlights on the plastic tag holders and the clipboard clip.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, the manifest covered in abstract illegible marks. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-D3-auditoria-rastreabilidade"
    },
    {
      "prompt": "Cinematic hyperreal still, wide shot at 35mm of one assembly bench at night, camera arcing slowly along its length, both halves in frame.\n\nThe near half sits in cold shadow with scattered tools and a crumpled note; the far half, under a warm practical lamp, is laid out in order on a work mat. Volumetric haze above the bench, strong rim light on the mat edge, specular highlights on the steel tools.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat of a worker entering frame. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-D4-antes-e-depois-do-metodo"
    },
    {
      "prompt": "Cinematic hyperreal still, medium shot at 35mm of a large planning board mounted on the workshop wall, camera drifting slowly right along rows of blank cards and magnets.\n\nWarm practical light from one pendant lamp grazing the board, cold daylight from the high windows as fill, volumetric haze, strong rim light along the board frame, specular highlights on the magnetic discs and card holders.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat of one worker pinning a card, seen from behind. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-E1-plano-do-dia"
    },
    {
      "prompt": "Cinematic hyperreal still, macro close-up at 35mm of a clipboard held in gloved hands, camera pushing in on a handwritten method sheet covered in abstract illegible ink strokes, a pocket stopwatch resting on the page.\n\nWarm practical key light from a work lamp, cold window fill from the side, volumetric haze, strong rim light along the clipboard edge, specular highlights on the stopwatch glass.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls sleeve, yellow safety vest cuff, a pen in the other hand. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-E2-metodo-escrito-a-mao"
    },
    {
      "prompt": "Cinematic hyperreal still, close-up at 35mm of a paper schedule pinned to a board, camera sliding slowly across the page toward a single slot circled with a pen.\n\nWarm practical lamp as key light, cold window fill behind, volumetric haze, strong rim light along the paper edge, specular highlights on the pen barrel and the pin heads.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls cuff, yellow safety vest, a bare hand holding the pen, the sheet entirely covered in abstract illegible marks. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-E3-a-previsao-vira-data"
    },
    {
      "prompt": "Cinematic hyperreal still, tracking shot at 35mm following a hand carrying a clipboard through a doorway from a dark office into the lit hall, camera moving with the person at shoulder height.\n\nThe warm practical lights ahead glow as key, cold window light behind as fill, volumetric haze in the doorway, strong rim light along the door frame, specular highlights on the clipboard clip and the wet floor.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest and hard hat, seen from behind and in partial silhouette. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-E4-ponte-do-plano-a-obra"
    }
  ]
}
```

### Anexo — B5 (1 pedido, opcional)

```json
{
  "requests": [
    {
      "prompt": "Cinematic hyperreal still, wide shot at 35mm of a goods-in bay with the dock door open, camera pushing slowly in past stacked crates and a pallet jack.\n\nCold daylight from the doorway as fill, one warm practical lamp over the inspection table, volumetric haze, strong rim light along the crate edges, specular highlights on the pallet jack forks and the wrapped machine parts.\n\nTeal and orange grading, deep petrol shadows, dense blacks. Navy coveralls, yellow safety vest, hard hat, an inspector with a clipboard checking a part against a paper checklist, faces turned away. Shallow depth of field, fine film grain, no readable text, no logos, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-B5-rececao-de-fornecedor"
    }
  ]
}
```

### Fora da série — S1 (1 pedido)

Pedido isolado, submetido tal e qual (recebido em 02/12/2026):

```json
{
  "requests": [
    {
      "prompt": "Cinematic hyperreal photograph, shot on 35mm full-frame, wide empty industrial assembly hall at blue hour, camera at chest height looking down the length of the hall in deep one-point perspective. Nobody in the frame: the concrete floor is completely empty of people. Tall industrial windows along the left wall spilling cold pale daylight, a row of warm pendant work lamps receding into the distance on the right, volumetric haze catching the beams, polished concrete floor with soft amber reflections. Steel roof trusses and a single row of columns receding; the far right of the frame sinks into deep shadow. A half-assembled industrial pump skid on wheeled carts sits in the left third, dim and half in shadow, slightly out of focus. Shallow depth of field, fine film grain, high contrast, dense blacks, restrained grade with warm amber highlights, neutral shadows and no strong colour cast, no cyan tint. No people, no text, no logos, no readable signage, no brand marks.",
      "aspect_ratio": "16:9",
      "area": "2K",
      "output_format": "jpeg",
      "n": 1,
      "output_file": "nano-S1-pavilhao"
    }
  ]
}
```

O ficheiro exacto é `docs/pitch/nano-banana/pedido-s1.json` e o recibo em
`docs/pitch/nano-banana/recibos-s1.json`.
## 5. Mapa ID → ficheiro

| ID | Série | Nome do ficheiro | O que a imagem prova |
|---|---|---|---|
| `A1` | A | `nano-A1-chao-azul` | A fábrica a arrancar: o skid é o herói do quadro e uma silhueta cruza a frente para dar escala. Enquadramento baixo em passagem, deliberadamente diferente do plano geral parado e do herói estático que já existem na série dos slides. |
| `A2` | A | `nano-A2-sala-de-controlo-retrofit` | O antes e o depois no mesmo armário: relés antigos à volta de um módulo novo que cabe sem refazer o quadro. É a promessa do retrofit lida no metal, não em esquema. |
| `A3` | A | `nano-A3-doca-skid-a-chegar` | A entrada do skid na nave: a luz fria da doca a bater contra o practical quente lá dentro. Prova que o produto entra na fábrica montado, não em peças soltas. |
| `A4` | A | `nano-A4-manutencao-preventiva` | Mão, ferramenta e medida no flange: o gesto de manutenção que sustenta o tempo-padrão. É a rotina que justifica registar a etapa — e o contraponto ao «fazemos depressa». |
| `B1` | B | `nano-B1-passagem-de-turno` | A passagem de turno é quando o método passa de boca em boca. Numa imagem só, mostra-se o grupo a ouvir e o líder de costas: a instrução existe, mas ainda não está escrita. |
| `B2` | B | `nano-B2-paragem-nao-planeada` | O susto tem hora: a máquina parou e alguém vem. É o custo da paragem não planeada antes de haver método — o problema que a PAUTA endereça. |
| `B3` | B | `nano-B3-calibracao-cronometro` | Cronómetro mecânico e folha manuscrita: o tempo registado à mão, no papel. O registo é físico, e é isso que esta série tem de provar — não um ecrã. |
| `B4` | B | `nano-B4-a-peca-que-falta` | O operário procura em prateleiras, não só em caixotes: a espera tem escala humana. Plano mais largo que o macro das mãos, para não repetir o quadro já existente. |
| `C1` | C | `nano-C1-skid-pr-fabricado` | O skid embalado, preso, à espera de sair. É a prova visual de que se entrega um conjunto, não um conjunto de peças. |
| `C2` | C | `nano-C2-retrofit-do-quadro` | O quadro renovado por dentro: módulos novos em chapa antiga. Plano curto, luz de capacete — a prova está no detalhe, e o detalhe mostra trabalho feito dentro do que já existia. |
| `C3` | C | `nano-C3-comissionamento-em-obra` | O cliente ao lado do skid, em obra, a ver a máquina viva. É quando a promessa sai do papel e ganha interlocutor — com rostos virados de lado, sem identidades. |
| `C4` | C | `nano-C4-kit-de-documentacao` | O que vai com a máquina: dossier, folhas, esquema enrolado. É a garantia auditável — a mesma ideia do laudo já existente, noutro suporte e noutro gesto. |
| `D1` | D | `nano-D1-promessas-de-prazo` | Dois lados, uma folha: quem promete e quem executa a olhar para o mesmo papel. É a decisão de negócio que o método torna defensável. |
| `D2` | D | `nano-D2-custo-do-retrabalho` | A peça no chão, à espera de reparação. Plano quase ao nível do chão, com uma perna a entrar de quadro: o retrabalho não é um número, é piso molhado e metal. |
| `D3` | D | `nano-D3-auditoria-rastreabilidade` | O inspetor a conferir etiqueta e manifesto. Quando o cliente audita, é isto que tem de responder: cada lote tem origem e o registo está ligado. |
| `D4` | D | `nano-D4-antes-e-depois-do-metodo` | A mesma bancada, duas organizações: lado a lado, o caos e o arrumado, sob a mesma luz. O contraste que o método faz, sem precisar de legenda. |
| `E1` | E | `nano-E1-plano-do-dia` | O plano do dia num quadro de parede, com cartões em branco: cada um vê o que lhe toca. Papel e parede, ecrã nenhum. |
| `E2` | E | `nano-E2-metodo-escrito-a-mao` | O método escrito à mão e o cronómetro ao lado: instrução e medição no mesmo suporte. É a promessa da PAUTA em papel, sem software e sem ecrã. |
| `E3` | E | `nano-E3-a-previsao-vira-data` | Uma data a ser circulada com a caneta, num papel de marcas abstratas. O futuro deixa de ser chute quando alguém escreve e data. |
| `E4` | E | `nano-E4-ponte-do-plano-a-obra` | O portador do plano a atravessar a porta para a nave. É a ponte entre o que se decidiu na sala e o que se faz no chão — a promessa que atravessa. |
| `B5` (anexo) | B | `nano-B5-rececao-de-fornecedor` | A receção é o primeiro controlo de qualidade do lote: o que entra é conferido contra a lista. É a rastreabilidade a nascer na entrada da fábrica. |

| `S1` | fora da série | `nano-S1-pavilhao` | O fundo do slide de abertura do pitch de 4 minutos: o pavilhão vazio, com o skid meio montado a um canto e a luz a recuar em fila. Não é um cenário de insert — é a atmosfera do slide 1, e por isso não tem ninguém. |
Os ficheiros correspondentes, com a extensão `.jpg` do `output_format`, estão em `docs/pitch/frames/`.

## 6. Guardrails e limites

O repositório é público. As regras abaixo são o que separa uma imagem publicável de uma que
reprova o trabalho.

**Proibido em todas as imagens:**

- Texto legível: números, rótulos, listas, placas, ecrãs com números. Mesmo desfocado e
  desfocável, um número legível é texto legível.
- Logótipos, marcas de equipamentos, fabricantes, soft-starters, nomes de cliente.
- Documentos reais: uma folha com marcas de escrita abstratas e ilegíveis é papel; um
  documento com cabeçalho, carimbo ou assinatura reconhecível é documento real.
- Telefone, CNPJ, endereço, matrícula de viatura, e-mail, código de encomenda.
- Rostos identificáveis e pessoas do cliente: equipas genéricas, rostos virados de lado ou
  desfocados, sem semelhança com ninguém.
- Termos que prometem uma coisa que o produto não é: na imagem não escreve «tempo real», «IoT»
  nem «dashboard», nem variantes. A série E promete em papel e caneta, não em ecrã.
- Um operário a olhar para a câmara. O vídeo é do trabalho, não o elenco.

**Se uma imagem sai com texto, marca ou rosto estranho:**

1. Regenerar com o prompt ajustado — acrescenta a proibição concreta que faltou (por exemplo
   `no lettering, no signage, no watermark, face turned away`) em vez de a apagar do prompt.
2. Nunca editar com código. Borrar, recortar ou tapar texto com script deixa artefactos e
   quebra a promessa de que a imagem é o que o prompt descreve. A correção é regenerar.
3. Se a cena insiste em texto (números legíveis numa folha, um painel com leitura), muda a
   cena: papel em branco, folha virada de lado, quadro fora de foco. O objecto continua a ser o
   trabalho — a leitura é que não entra.
4. Rejeitar e regenerar o que sair com rosto reconhecível. Rosto é o ponto onde a imagem deixa
   de ser uma fábrica genérica.

**Declaração obrigatória em qualquer uso destas imagens:** são sintéticas, geradas por IA; nunca
filmado na unidade do cliente nem na TW Automação. Não as apresentar como fotografia da operação.

## 7. O que gerou os frames publicados

Os **21 frames** desta série estão em `docs/pitch/frames/`, com o nome `nano-<ID>-<slug>.jpg`, todos
a 2720×1536 (16:9). Ao lado deles, o fundo do slide 1 (`nano-S1-pavilhao.jpg`), gerado fora da
série e a 2000×1129 (16:9). O registo fiel do que os produziu são os **pedidos** e os **recibos** em
`docs/pitch/nano-banana/`:

| Ficheiro | Conteúdo |
|---|---|
| `pedido-1.json` | a primeira submissão (10 pedidos: A1–A4, B1–B5, C1) |
| `pedido-2.json` | a segunda submissão (9 pedidos: C2–E2) |
| `pedido-3.json` | a terceira submissão (E3 e E4) |
| `pedido-3b.json` | a repetição do E3, depois de um 429 de limite de pedidos |
| `recibos.json` | o `node_id` de cada imagem gerada, com o pedido de origem |
| `pedido-s1.json` | o pedido isolado do fundo do slide 1 (fora da série, 02/12/2026) |
| `recibos-s1.json` | o recibo dessa geração: `node_id`, o pedido de origem e o ficheiro |

**A diferença que este registo deixa ver:** o texto exacto do prompt que gerou cada frame publicado é
o dos ficheiros JSON acima. Os prompts da §3 são a versão canónica da série — a mesma intenção, o
mesmo plano de cena, reescrita com mais movimento de câmara e feita para servir de primeiro frame
dos clipes de vídeo. Nenhum dos dois textos é uma estimativa: o JSON é o que foi submetido, a §3 é o
que se copia a seguir.

**Medido na geração:** 21 pedidos submetidos, 21 imagens devolvidas, 0 falhas de conteúdo e 1 falha
de limite de pedidos (429, repetida e resolvida). O pedido isolado do slide 1 (02/12/2026) foi um pedido
de uma imagem, devolvido à primeira, sem falha. Cada imagem entregue é cobrada uma vez.

## Sources

- **Style DNA** (paleta, luz, câmara, composição, frames de referência): `docs/panorama/mood-board.html`
  e os seis frames medidos em `docs/panorama/frames/` — `frame-01-plant-bluehour.jpg`,
  `frame-02-control-panel.jpg`, `frame-03-hands-wiring.jpg`, `frame-04-telemetry-overlay.jpg`,
  `frame-05-two-technicians.jpg`, `frame-06-steel-orange-texture.jpg`.
- **Os 10 quadros que esta série não repete** (storyboard dos slides) e os prompts anteriores,
  em inglês, no mesmo registo: `docs/pitch/b-roll-pauta-5min.md` e `docs/pitch/frames/broll-*.jpg`.
- **Cenários e o texto de origem da série** (20 cenas, 1 imagem por cena): `docs/pitch/scenarios.md`.
- **Schema do conector** (`aspect_ratio`, `area`, `output_format`, `n`, `output_file`,
  `requests` com no máximo 10 itens, e a nota de que cada imagem entregue é cobrada uma vez):
  `mcode-tools connector tool connector__matrix__generate_image`, consultado em 01/12/2026.
- **Direito de uso e aviso legal** do pacote de pitch: `docs/pitch/NOTICE.md`.
