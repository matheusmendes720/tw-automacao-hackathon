# Dossiê — A patrocinadora: TW Automação

**Data de coleta de todas as fontes: 2026-11-30.** Separado em **observado** (com fonte) e
**inferência** (minha leitura, não fato). Citações verbatim copiadas do texto extraído
pelas lanes de pesquisa; gate de evidência independente `not_observed`. Lacunas ao final —
nem tudo foi confirmável sem login/cadastro.

> **Complemento (30/11/2026, tarde):** segunda volta de OSINT depois de lido o edital, em
> `docs/pesquisa/tw-automacao-osint-v2.md` — expande o cadastro (CNAEs, QSA, contactos), mapeia
> a concorrência local, e documenta **o que a banca do GP premia** nas edições anteriores.
> As lacunas de §6 estão actualizadas com o que o v2 fechou.

## 1. Quem são (observado)

- **TW Manutenção e Automação Industrial Ltda** — CNPJ 11.609.786/0001-65, ativa desde
  26/02/2010, **porte Micro Empresa**, capital social R$ 100.000,00, Simples Nacional,
  matriz única em Buraquinho, Lauro de Freitas/BA [44][45].
- CNAE principal 2731-7/00 (fabricação de equipamentos de distribuição/controle de energia
  — "quadros de comando e distribuição"), secundárias de manutenção elétrica/hidráulica,
  instalação de máquinas, **4322-3/03 instalações de sistema de prevenção contra
  incêndio**, comércio de material elétrico/hidráulico e locação [44][46].
- Site: *"Especialista em sistemas de bombeamento, integração de sistemas, manutenção e
  automação"*; empresa *"genuinamente baiana"* na Grande Salvador; números divulgados
  **+100 clientes, +12 anos, +500 serviços executados** [39].
- LinkedIn: 11–50 funcionários (15 listados), fundação 2010, HQ Lauro de Freitas +
  escritório em Salvador; departamento técnico é 25% da folha; folha cruza com
  **SENAI CIMATEC** e Terwal [40].
- Sócios (QSA/Receita): Olimpio Furquim de Camargo (gerente, desde 2010), Maria Betania
  de Alcantara Souza (2014), Leon Slavick Hiltner (2021) [44].
- **Ambiguidade registrada**: um homônimo (Mario Luis Tavares Ferreira) declara ter fundado
  "TW Automacao Ltda" em **1993** com produto IoT em ESP32 [49][50]; o QSA da Receita da TW
  baiana não o lista — pode ser empresa pré-integração ou homônima. Não confirmado;
  tratado como fora dos fatos da patrocinadora.

## 2. O que vendem — as 10 linhas de serviço (observado, do site) [39]

Consultoria e Análise (inclui **Energy Check** de consumo + *"Gerenciamento de energia.
Monitoramento."*) · Contrato de Manutenção (status *"diariamente"*, relatórios) · Garantia ·
**Governo** (licitações; *"Estamos em um mundo orientado por dados e a TW traz essa
experiência adicional"*) · Industrialização de Sistemas (skid "Plug & Play") · Locação
(bombas submersíveis, desaguamento, recalque) · Manutenção de Bombas (corretiva/preventiva)
· Startups · **Quadros de Comando** (*"de um relé elétrico simples... a um CLP... ou uma
rede de CLPs com integrações"*) · Visitas Técnicas.

Setores atendidos: A&B, montadoras, condomínios, geração (hídrica/térmica/eólica), papel e
celulose, químico/petroquímico, saneamento, siderúrgica/mineração, combate a incêndio.
Investimento em curso: bancada de testes para bombas (até 150 m³/h, 30 bar) ainda a lançar.

## 3. Stack real (observado)

- Fornecedores exibidos no site: Grundfos, Sulzer, Dancor, Thebe, Anauger, Cemar, Metaltex
  (bombas) + Danfoss, Schneider, Phoenix Contact, Elesys, Clip, Terwal (acionamento/
  automação) [39].
- Dia a dia técnico confirmado em perfis: *"Programação de CLPS, inversores de frequência,
  soft-starters e IHMs"* [41]; histórico com WEG/Siemens/Voges/Eaton [42] (ex-funcionário —
  stack histórica, não oficial atual); Grundfos corrente [43].
- Vínculo comercial/societário com Terwal Máquinas (fornecedor no site + mesmo polo ativo
  em processo TRT5 2025) [39][48].

## 4. O sinal que interessa: eles prometem dados e ainda não têm plataforma (observado + inferência)

O site promete monitoramento diário, Energy Check e relatórios de manutenção — mas **não
existe nenhuma plataforma própria de telessupervisão/IoT/cloud publicada** (buscas sem
resultado; posts LinkedIn parados em out/2022 [39][40]). A partir daí, **dores-alvo** para
o nosso pitch `[inferência, derivada das lacunas observadas]`:

1. **Telessupervisão de motobombas** em +100 clientes pulverizados (condomínios,
   concessões, usinas) — transformar o "status diário" prometido em prova automática.
2. **Manutenção preditiva** (vibração/ruído/corrente) — os sintomas já são inspecionados
   manualmente na visita.
3. **Interoperabilidade de marcas heterogêneas** — rede de CLPs + inversores Danfoss/
   Schneider + bombas Grundfos/Sulzer/Dancor: exatamente o "rede de CLPs com integrações"
   que eles mesmos vendem [39], sem camada cloud. É o gancho direto do tema do hackathon.
4. **Conformidade de incêndio auditável** — testes de carga já são serviço; registro
   digital com trilha interessa a condomínios e ao segmento GOVERNO/licitações.
5. **Energy Check escalável** — hoje consultoria humana; analytics = receita recorrente.
6. Bancada de testes e frota de locação — aquisição de ensaio → relatório automático.

`[inferência]` Por que patrocinam: pipeline de talento local (folha cruza CIMATEC),
sinalização de modernização para licitações, ideação barata de produto. Postura de banca
provável: valorizam demo funcional com hardware acessível e ROI claro — **CAPEX baixo é
argumento**, dado o porte ME/capital 100k.

## 5. Feed para o pitch

- Abrir com a dor deles em palavras deles: *"rede de CLPs com integrações"* + contrato de
  manutenção "diário" → mostrar o gap entre a promessa e a ausência de plataforma.
- Arquitetura do outro dossiê (OPC UA/Sparkplug B/NOA-like) responde à objeção de segurança
  do controle primário (incêndio/pressurização) — canal secundário, nunca tocar o CPC.
- Simulador em vez de hardware caro; se houver CLP/inversor no local, plugar e mostrar.
- Registrar laudo de teste de incêndio como killer-demo (norma + condomínio = dor evidente).

## 6. Lacunas de coleta (não é tudo confirmável)

> **Actualizado em 30/11/2026 (tarde):** o v2 (`tw-automacao-osint-v2.md`) fecha parte destas
> lacunas — o patrocínio passou a estar confirmado pelo regulamento, o Instagram tem handle
> confirmado (`instagram.com/twautomacao`) e a ficha da Receita foi expandida (CNAEs, QSA,
> contactos). **As restantes lacunas continuam abertas.**

- Vagas abertas e timeline LinkedIn 2023–2026: precisam login — não acessados.
- Escavador (perfil homônimo): HTTP 403; MPBA e PR: ocorrência só em snippet de buscador,
  não confirmada no texto; podem ser outra empresa com razão social parecida.
- Instagram sem acesso ao conteúdo; faturamento exige cadastro em portais pagos.
- ~~Nenhuma notícia/edital público mencionando o patrocínio do hackathon — motivação
  permanece inferência.~~ **Resolvido:** o Regulamento do GP SENAI de Inovação 2026
  (`GJUR26006685`) confirma a parceria e o escopo — ver `docs/edital/regras.md`.

## Sources

[39] https://twautomacao.com.br — TW Automacao site institucional
[40] https://www.linkedin.com/company/twautomacao — TW LinkedIn empresa
[41] https://br.linkedin.com/in/andr%C3%A9-jales-5abb7819b — André Jales técnico TW
[42] https://linkedin.com/in/lucas-luiz-merc%C3%AAs-2653a243 — Lucas Luiz Mercês ex-TW
[43] https://br.linkedin.com/in/irlan-rebou%C3%A7as-silva-35ba70254 — Irlan Rebouças TW
[44] https://maiscnpj.com.br/cnpj/11609786000165-tw-manutencao-e-automacao-industrial-ltda — CNPJ espelho maiscnpj
[45] https://guiapj.com.br/consulta-cnpj/11609786000165 — CNPJ espelho guiapj
[46] https://www.consultascnpj.com/tw-manutencao-e-automacao-industrial-ltda/11609786000165 — CNAE descrição
[48] https://jurimais.com.br/processo/00009748920255050036 — TRT5 Terwal-TW polo
[49] https://br.linkedin.com/in/marioluis — Mario Luis homônimo TW
[50] https://www.escavador.com/sobre/387240/mario-luis-tavares-ferreira — Escavador (403)
