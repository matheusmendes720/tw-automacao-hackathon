# Requisitos de simulação 3D — cenários de serviço TW Automação

> **Data:** 2026-12-01. Este documento junta specs técnicas públicas de fabricantes
> (catálogos) com os casos de instalação de skids no Brasil
> (`docs/pesquisa/casos-instalacao-skids-brasil.md`) e os datasets DEMO
> (`docs/datasets/dataset-catalog.md`) para enriquecer a modelagem 3D do pitch.
> É um briefing de modelagem: descreve equipamentos de catálogo e serviços do sector,
> não a operação de nenhum cliente.
>
> **Propósito:** servir de briefing para a próxima versão da cena 3D scroll-driven
> (`docs/pitch/composicao-servicos-3d.html`), garantindo que as formas, proporções e
> movimentações estejam ancoradas em equipamentos reais que a TW opera, monta ou integra.

## TL;DR

1. **Seis cenários cobrem os serviços principais do sector:** skid de processo/base, sistema de
   combate a incêndio (NFPA 20 + NBR 16704), skid de dosagem química, booster de pressão
   (Hydro MPC-like), painel de comando CLP/inversor/IHM e conjunto moto-bomba acoplado.
2. **As proporções 3D devem respeitar ordens de grandeza reais:** motor 125 cv (carcaça 280 S/M
   ou 444/5TS, ~800–900 kg com bomba), inversor 37–75 kW (~0,3 × 0,9 × 0,4 m), CLP compacto
   (~0,1 × 0,08 × 0,07 m), bomba multietágio vertical CR (~0,2 m Ø × 0,6–1,2 m altura).
3. **A animação principal é *exploded view* com rotação de câmera:** cada peça deve ter posição
   montada, posição explodida e vetor de deslocamento coerente com o eixo de montagem (vertical
   para bombas, horizontal para motor/acoplamento, radial para tubulação).
4. **Dados/fluxos a ilustrar:** vazão/pressão na tubulação (partículas), sinal 4–20 mA dos
   instrumentos (linhas pulsantes), partida/parada do inversor (LED/barra), teste periódico do
   sistema de incêndio (sequência diesel → elétrica → jockey).
5. **Estilo visual:** fundo escuro (#0e1116), metais com roughness 0,3–0,5, cores funcionais
   (vermelho incêndio, azul processo, verde dosagem, dourado instrumentação), iluminação de
   estúdio com rim light azul.
6. **Próximas lacunas a fechar com a empresa:** modelos que mais saem, marcas predominantes
   nos skids atuais, dimensões típicas da base metálica da oficina, e se a bancada de testes da
   oficina entra no pitch.

## 1. Cenários prioritários (prioridade = volume + dor do cliente)

Baseado no site da TW, no brief do desafio e nos datasets DEMO, os seis cenários abaixo são
os mais representativos para uma simulação 3D de pitch:

| # | Cenário | Porque entra primeiro | Cor dominante | Dados/fluxo a ilustrar |
|---|---|---|---|---|
| 1 | **Skid de processo/base** | É a forma genérica da "industrialização de sistemas" da TW — base metálica + bomba + tubulação + instrumentação [39][52] | Azul (#6fb3d2) | Vazão, pressão, setpoint |
| 2 | **Combate a incêndio** | O standard do sector (NFPA 20, NBR 16704) e a procura vinda das licitações públicas de bombeamento de incêndio [52] | Vermelho (#c65f5f) | Sequência de teste NFPA 20 |
| 3 | **Dosagem química** | Aparece em ETA, tratamento de água e processos industriais [3][52] | Verde (#8a9b6a) | Taxa de injeção, nível de tanque |
| 4 | **Booster de pressão** | Condomínios, indústria, pressurização — escala recorrente [52] | Azul claro/cinza | Pressão constante, VFD |
| 5 | **Painel de comando** | Onde a industrialização se decide: CLP, inversor e IHM no mesmo rack [51] | Cinza/dourado (#a8b2c1 / #e0a458) | Sinais elétricos, IHM, CLP |
| 6 | **Moto-bomba acoplada** | Serviço básico de manutenção + Energy Check [52] | Cinza/azul | Torque, vibração, alinhamento |

## 2. Specs dimensionais de referência por componente

Os valores abaixo são **ordens de grandeza** extraídas de catálogos públicos. Não são
medidas de um skid específico da TW, mas servem para calibrar a escala relativa na cena 3D.

### 2.1 Motor elétrico (referência: WEG W22 / ABB M3BP)

| Potência | Frame | Dimensões aprox. (L × A × H) | Peso | Fonte |
|---|---|---|---|---|
| 90 kW / 125 cv | IEC 280 S/M (2 polos) | ~0,7 × 0,5 × 0,5 m | ~800 kg com bomba acoplada | [WEG 09036ET3Y280S/M-W22](https://witmermotorservice.com/12536ET3G444TS-W22-WEG-125HP-Severe-Duty-Electric-Motor-3600RPM/item/12536ET3G444TS-W22) |
| 125 cv | NEMA 444/5TS | ~1,1 × 0,55 × 0,6 m | ~810 kg | [WEG 12518ET3G444T-W22](https://www.zoro.com/weg-three-phase-general-purpose-motor-125-hp-4445t-frame-230460v-ac-voltage-1780-rpm-nameplate-rpm-12518et3g444t-w22/i/G9859491/) |
| 125 cv close-coupled | NEMA 444HP | ~1,1 × 0,55 × 0,6 m | ~810 kg | [WEG 12518ET3G444HP-W22](https://www.caldwellmotors.com/products/weg-12518et3g444hp-w22-125-hp-1800-rpm-444hpt-tefc-three-phase-close-coupled-pump-motor) |

**Uso na cena:** motor como bloco cinza escuro, com caixa de terminais no topo, ventoinha
traseira e eixo frontal.

### 2.2 Bomba centrífuga multietágio vertical (referência: Grundfos CR / CRE)

| Modelo | Diâmetro | Altura | Material | Fonte |
|---|---|---|---|---|
| CR 5-10 | ~0,15 m | ~0,6 m | Cabeçote/base ferro fundido, partes molhadas inox | [Grundfos CR 5-10](https://www.tokopedia.com/rpjpump/pompa-grundfos-cr-5-10-vertical-multistage-centrifugal) |
| CR 10 | ~0,2 m | ~0,8–1,2 m | Idem | [Grundfos CR 10](https://www.sines-export.com/surface-pump/Grundfos-cr-10.html) |
| CRE (com VFD integrado) | ~0,2 m | ~1,0–1,4 m | Idem + conversor no motor | [Grundfos Hydro Multi-E](https://www.gogrundfos.com/2022-hydro-multi-e/duplex-2cre-10-6-3x460v-99761416) |

**Uso na cena:** cilindro vertical com flange de sucção e recalque no mesmo nível (in-line),
corpo ligeiramente mais largo na base.

### 2.3 Inversor de frequência (referência: Danfoss VLT AQUA FC 202 / Schneider ATV630)

| Modelo | Potência | Dimensões aprox. (L × A × H) | Peso | Fonte |
|---|---|---|---|---|
| Danfoss FC 202 37 kW | 37 kW | ~0,3 × 0,9 × 0,4 m | ~30 kg | [131X0174](https://www.electricautomationnetwork.com/en/danfoss-drives/131x0174-danfoss-drives-vlt-aqua-drive-fc-202-37-kw-50-hp-380-480-vacip20-chassis-backplate-rfi-class) |
| Danfoss FC 202 75 kW | 75 kW | ~0,35 × 1,0 × 0,45 m | ~45 kg | [ATV630D75N4 similar](https://gabbyelectric.com/en-us/products/atv630d75n4-variable-speed-drive-altivar-process-atv600-atv630-75kw-100-hp-380-480-v-ip21-ul-type-1) |
| Schneider ATV630 75 kW | 75 kW | ~0,33 × 0,95 × 0,42 m | ~90 kg | [Schneider ATV630C13N4](https://wsu-industrials.com/nl/schneider-electric-atv630c13n4-altivar-process-atv630-frequentieregelaar-130kw-380-480v-ip00) |

**Uso na cena:** caixa vertical com display/local control panel (LCP) no topo, barras de
status/LED, dissipador traseiro.

### 2.4 CLP e IHM (referência: Schneider Modicon M241 / M340)

| Componente | Dimensões aprox. (L × A × H) | Fonte |
|---|---|---|
| Modicon M241 (24 E/S) | ~0,11 × 0,09 × 0,08 m | [TM241CE24R](https://iportal.se.com/Contents/docs/TM241CE24R_DATA%20SHEET.PDF) |
| Módulo I/O expansão | ~0,07 × 0,09 × 0,06 m | — |
| IHM touchscreen ≥ 4" | ~0,12 × 0,10 × 0,04 m | [SAAE Amparo telemetria spec](https://pncp.gov.br/pncp-api/v1/orgaos/43465459000173/compras/2026/333/arquivos/5) |

**Uso na cena:** rack DIN vertical dentro do painel, com barramento e módulos encaixados.

### 2.5 Base/skid metálico

| Aplicação | Dimensões típicas (C × L × A) | Observação |
|---|---|---|
| Skid único de bombeamento | 2,0–3,0 × 1,0–1,5 × 0,15 m | Base metálica única, pintura epóxi [9] |
| Skid bipartido / Plug & Play | 2 módulos de ~1,5 × 1,0 m cada | Permite transporte/entrada em site restrito [52] |
| Booster skid (Hydro MPC 6 bombas) | ~3,2 × 1,9 × 1,6 m (126 × 76 × 62 in) | [Grundfos Hydro MPC Sixplex](https://pfcestore.com/product/grundfos-booster-skid-sixplex-hydro-mpc-e-6-cre-64-1-1/) |

**Uso na cena:** chapa escura com furos de fixação, vigas inferiores, pintura epóxi cinza ou
vermelha (incêndio).

### 2.6 Tubulação, válvulas e instrumentação

| Componente | Dimensão típica | Observação |
|---|---|---|
| Tubulação de recalque (sucção) | DN 200–250 PN40 (Ø ~0,22–0,28 m) | Flanges ISO 2531 [3] |
| Válvula borboleta manual | ~0,2 m Ø × 0,08 m espessura | Alavanca de comando |
| Válvula de retenção | ~0,15–0,20 m Ø × 0,15 m comprimento | Corpo curto, disco interno |
| Manômetro / transmissor 4–20 mA | Ø ~0,08–0,12 m × 0,10 m altura | Mostrador circular |
| Sensor de nível / ultrassônico | Ø ~0,05 m × 0,15 m | Tanque de dosagem |

## 3. Comportamentos de animação (requisitos funcionais)

### 3.1 Exploded view por cenário

Cada cenário deve ter um *modo explodido* e um *modo montado*, controlado por scroll ou botão:

| Cenário | Peças que se separam | Direção do movimento |
|---|---|---|
| Skid de processo | Bombas, válvulas, instrumentos, tubulação | Vertical (bombas para cima), radial (tubos para fora), axial (válvulas para frente) |
| Incêndio | Bomba diesel, bomba elétrica, jockey, painéis, tubulação | Horizontal (motor diesel para esquerda, elétrica para direita), vertical (jockey para cima) |
| Dosagem | Tanque, agitador, bomba injetora, motor, linha de dose | Vertical (tampa/tanque para cima), lateral (bomba injetora para direita) |
| Booster | Conjuntos verticais (3×), inversor, manifold | Vertical (bombas para cima), lateral (inversor para frente) |
| Painel | CLP, inversor, IHM, disjuntores, barramentos, ventilador | Para frente (porta aberta), radial (componentes saindo do rack) |
| Moto-bomba | Motor, acoplamento, corpo da bomba, suporte, válvulas | Horizontal (motor esquerda, bomba direita), acoplamento no centro |

**Estado (2026-12-01).** A moto-bomba deixou de ser um conjunto de primitivas: a cena desenha
agora a geometria auditada da Fig 1 (`docs/pitch/anatomia-3d.md`), com os vetores de separação da
própria figura — motor à esquerda, acoplamento ao centro, bomba à direita, exatamente como a
tabela pede, sem ajustes. O scroll dentro da banda desta cena abre o conjunto nas quatro camadas
da figura: L0 montado, L1 os quatro conjuntos separados, L2 a bomba aberta, L3 a vedação fora do
mancal. O botão «Explodir peças» é o primeiro nível.

### 3.2 Transições de câmera

- **Scroll 0–15%:** câmera frontal levemente acima do skid #1, intro textual.
- **Scroll 15–30%:** viaja até skid #2 (incêndio), rotação de 20° ao redor do eixo Y.
- **Scroll 30–45%:** passa para skid #3 (dosagem), *dolly in* suave.
- **Scroll 45–60%:** skid #4 (booster), ângulo baixo evidenciando altura das bombas verticais.
- **Scroll 60–75%:** painel de comando, *close-up* frontal com porta aberta/explodida.
- **Scroll 75–90%:** moto-bomba, vista lateral de perfil.
- **Scroll 90–100%:** pull-back geral mostrando todos os skids alinhados em perspectiva.

**Estado (2026-12-01).** As bandas de 15% estão implementadas: a câmara viaja até cada
estação durante 40% da sua banda e fica lá o resto, a 13,5 m (o espaço entre estações é 35 m,
por isso a estação seguinte nunca entra no mesmo plano); o *scrub* do scroll é 0,5 s e a
rotação do incêndio são os 20° pedidos. A moto-bomba é a exceção: vem num plano mais perto
(10,5 m contra 13,5 m) e com a câmara mais baixa, porque é o conjunto auditado e o herói do
pitch — medido no browser, ocupa 43% da largura do quadro em vez de 23%. **O pull-back geral
está implementado** (decisão do dono, 01/12/2026): no último décimo a câmara sobe sobre a
moto-bomba (2% do scroll) e recua até ao início da fila, de lado, olhando a linha em
perspectiva — 38 m do eixo, 35 m à frente do primeiro skid, 10 m de altura, 20° de guinada.
Os seis skids cabem no quadro: no autoteste, o primeiro fica a −27,3° do eixo e o último a
+9,6°, dentro dos ±36,4° da lente a 16:9. **A névoa tem duas densidades** — a das cenas
(0,024) esconde a estação seguinte, ainda por montar; a do pull-back (0,0025) deixa ver a
fila inteira a 200 m, com o skid mais longe com 25% de névoa em vez de 100%. A moto-bomba
volta a estar montada à entrada do pull-back, para não ficar a flutuar ao fundo.

**Limite registado.** O plano geral é um plano 16:9. Num ecrã vertical a fila (175 m) não
cabe no quadro sem distorção: mostra-se a parte da linha que cabe. O demoday é em 16:9.

### 3.3 Micro-animações contínuas

- **Partículas de fluxo** na tubulação: bolinhas movendo-se de sucção para recalque, velocidade
  proporcional à vazão.
- **Linhas pulsantes** 4–20 mA: entre instrumentos e painel, piscando em verde/dourado.
- **LEDs de status** no inversor/CLP: verde (rodando), amarelo (alarme), vermelho (parada).
- **Teste de incêndio simulado:** sequência de ativação jockey → elétrica → diesel, com setas
  de pressão subindo.

## 4. Dados e processos a visualizar (ligação com o produto de dados)

A simulação 3D não substitui o produto de dados PAUTA, mas pode ilustrar os conceitos que
o protótipo de PCP trata:

| Conceito do PCP | Como aparece na cena 3D |
|---|---|
| Kit de materiais / BOM | Exploded view mostrando cada componente com label |
| Etapas de montagem | Sequência de montagem animada (base → bomba → tubulação → painel → teste) |
| Capacidade vs carga | Ícones de "horas-homem" flutuando sobre cada skid |
| Prazo de entrega | Timeline 2D sobreposta, sincronizada com scroll |
| Teste de fábrica / laudo | Cena de bancada de testes — opcional |
| Telemetria / Energy Check | Partículas de dados saindo do painel para a nuvem (linhas ascendentes) |

## 5. Requisitos não-funcionais

- **Performance:** 60 fps em 1920×1080, sem GLBs pesados; modelagem procedimental com
  primitivas Three.js. **Por verificar** — medido em 2026-12-01, já com a anatomia na cena:
  127 chamadas de desenho e 13 486 triângulos na vista mais aberta, 45 chamadas e 5 262
  triângulos na moto-bomba, 0,43 ms de submissão GL por frame a 1920×1080; mas o ambiente de
  teste estrangula o `requestAnimationFrame` (7–15 fps até numa página vazia), pelo que o número
  de fps aqui descreveria o ambiente e não a cena. Fecha-se com uma captura da cena a correr em
  1080p com contador de fps, no portátil do demoday.
- **Autossuficiência:** sem rede — Three.js versionado no repositório (`docs/pitch/vendor/`) e motor de animação próprio; nenhum build.
- **Estilo:** paleta do registo visual do pitch (`#0e1116`, `#6fb3d2`, `#e0a458`,
  `#c65f5f`, `#8a9b6a`, `#a8b2c1`).
- **Integração com vídeo:** a cena deve poder ser gravada via ffmpeg ou screen-capture para
  compor o B-roll do pitch.
- **Acessibilidade:** texto alternativo por cena, controles de play/pause e velocidade —
  **implementado** em `docs/pitch/composicao-servicos-3d.html`: `aria-label` no contentor do
  canvas (o canvas fica `aria-hidden`), zona viva `aria-live="polite"`, painel visível
  «Descrição da cena», botões Pausar/Retomar e Velocidade (0,5× / 1× / 2×) e
  `prefers-reduced-motion` respeitado (a cena começa parada e a câmara salta de cena em cena
  em vez de deslizar). A anatomia acrescenta uma linha que diz o nível aberto (L0 a L3), lida
  do manifesto da figura.

## 6. Lacunas a confirmar com a empresa

| # | Pergunta | Porque importa para o 3D |
|---|---|---|
| 1 | Quais são os 3 modelos de skid mais representativos? | Define prioridade de detalhamento |
| 2 | A base metálica costuma ser pintada de vermelho em todos os skids ou só incêndio? | Cor da base |
| 3 | A bancada de testes da oficina entra no pitch? | Adiciona ou remove uma cena |
| 4 | Qual a marca predominante de CLP/inversor nos painéis atuais? | Forma do rack |
| 5 | Os skids saem com IHM touchscreen no painel ou só no painel remoto? | Elemento visual |
| 6 | Há fotos/renderes de skids entregues que possamos usar de referência visual? | Aumenta fidelidade sem violar sigilo |

## Sources

Todas as fontes externas acessadas em **2026-12-01**.

- [39] Site institucional da empresa — `https://twautomacao.com.br/`
- [51] Página da empresa no LinkedIn — `https://www.linkedin.com/company/twautomacao`
- [52] Site da empresa — linhas de serviço, Energy Check e garantia — `https://twautomacao.com.br/`
- [3] PNCP — SAAE Amparo/SP, especificações técnicas de ETA, motobombas e telemetria — `https://pncp.gov.br/pncp-api/v1/orgaos/43465459000173/compras/2026/333/arquivos/5`
- [9] VIBROPAC — definição de skid e BOM típica — `https://fluidos.vibropac.com.br/skids-para-bombas`
- Grundfos CR/CRE — dimensões e aplicações — `https://www.tokopedia.com/rpjpump/pompa-grundfos-cr-5-10-vertical-multistage-centrifugal` e `https://www.sines-export.com/surface-pump/Grundfos-cr-10.html`
- Grundfos Hydro MPC booster skid — dimensões sixplex — `https://pfcestore.com/product/grundfos-booster-skid-sixplex-hydro-mpc-e-6-cre-64-1-1/`
- Danfoss VLT AQUA Drive FC 202 — dimensões/grades — `https://www.electricautomationnetwork.com/en/danfoss-drives/131x0174-danfoss-drives-vlt-aqua-drive-fc-202-37-kw-50-hp-380-480-vacip20-chassis-backplate-rfi-class`
- Schneider Altivar Process ATV630 — dimensões/peso — `https://wsu-industrials.com/nl/schneider-electric-atv630c13n4-altivar-process-atv630-frequentieregelaar-130kw-380-480v-ip00`
- Schneider Modicon M241 — datasheet — `https://iportal.se.com/Contents/docs/TM241CE24R_DATA%20SHEET.PDF`
- WEG W22 125 cv — dimensões/frame — `https://www.zoro.com/weg-three-phase-general-purpose-motor-125-hp-4445t-frame-230460v-ac-voltage-1780-rpm-nameplate-rpm-12518et3g444t-w22/i/G9859491/`
- FB Bombas — NFPA 20 + NBR 16704 — `https://www.fbbombas.com.br/aplicacoes/incendio`
