# Dossiê — Interoperabilidade cloud-native para automação industrial

**Data de coleta:** 2026-11-30 · **Método:** lane de pesquisa (ulw-research) com ledger de
citações; evidência primária de specs oficiais (OPC Foundation, ISA, NAMUR, Eclipse,
ISO), repositórios OSS e docs de hyperscaler. Claims de conhecimento de modelo sem fonte
marcados `[inferência]`. Lacunas de coleta declaradas ao final — citações verbatim foram
copiadas pelas lanes; o gate de evidência verbatim-independente não foi re-observado aqui
(`not_observed`).

---

## TL;DR — decisão de arquitetura em minutos

Ingestão **OPC UA na borda** (nativo do CLP quando existir, senão gateway), **broker
MQTT como Unified Namespace com Sparkplug B**, **K8s leve no edge (K3s)**, e na nuvem
**stream + série temporal (TimescaleDB se precisar de SQL/contexto de negócio; InfluxDB
se for só telemetria) + dashboards**. Essa combinação é exatamente o padrão que as
arquiteturas de referência da Azure e da AWS descrevem para borda→nuvem industrial
[29][30][32], e a OPC Foundation a resume: *"It is not a question of OPC UA vs. MQTT vs.
AMQP… it is a question of OPC UA over what transport is best."* [34]

## 1. Normas citáveis para a banca

- **OPC UA (IEC 62541)** padroniza modelo de informação, mensagens e conformidade
  *"to guarantee interoperability between systems"*, *"spanning from device-level
  communication to enterprise-wide and cloud integration"* [1][2]; norma IEC desde
  outubro de 2011 [3]. Dois modelos: Client/Server e PubSub *"optimized for
  many-to-many configurations"* [2].
- **MQTT** é padrão aberto OASIS/ISO (ISO/IEC 20922:2016) [7][8], mas
  *payload-agnostic*: é o cano, não a semântica — `[inferência]` por isso sozinho não
  resolve interoperabilidade entre áreas; precisa de Sparkplug ou OPC UA PubSub por cima.
- **ISA-95 / IEC 62264**: define a interface L3/L4; L2 são *"programmable logic
  controllers (PLCs), distributed control systems (DCSs)"* [12]. A companion spec da OPC
  mapeia: *"automation and control support Levels 1 and 2, MOM systems support Level 3,
  and business ERP systems support Level 4"* [13]. **Argumento de pitch:** o projeto não
  fura a pirâmide — expõe L1/L2 via OPC UA, organiza L2→L3/L4 via UNS, integra ERP (L4)
  conceitualmente.

## 2. Do CLP à nuvem sem driver proprietário

- CLPs modernos já expõem servidor OPC UA embutido: *"The S7-1500 CPUs as of firmware
  V2.0 are equipped with an OPC UA server"*, porta 4840 [35]. Para CLPs antigos
  (S7-300, Modbus, painéis sem UA): gateway com Eclipse Milo/open62541 ou comercial —
  `[inferência]`, relevante porque a TW monta painéis com marcas variadas (WEG/Siemens).
- **OPC UA Part 14 (PubSub)** é a ponte padronizada para brokers: *"The use of
  established standard messaging protocols like MQTT with JSON data encoding supports
  the cloud integration path"* e distribui dados *"to interested observers inside a
  device network as well as in IT and analytics cloud systems"* [4]; a Cloud Initiative
  oficial cobre *"Publish/Subscribe over MQTT, AMQP and Kafka for cloud ingestion"* e
  alerta: *"Without a common standard, every vendor ends up defining their own payload
  format and topic tree, creating silos"* [5]. Segurança fim-a-fim mesmo com
  intermediários [6].

## 3. Unified Namespace com Sparkplug B (não "C")

- Eclipse Tahu é *"a set of references implementations for the Sparkplug
  specification"*, a definição de como aplicar MQTT em ambientes industriais [9];
  spec 3.0 normatiza namespace `spBv1.0/group/messageType/edgeNode[/device]`,Births/Deaths
  (NBIRTH/NDEATH/DBIRTH/DDATA) e sessão via Will Message [10][38].
- **"Sparkplug C" ainda não é spec finalizada** — é o payload JSON previsto para o
  Sparkplug 4.0, em discussão pelo comité [11]. **Escolha: Sparkplug B** (de facto hoje).
  `[inferência]` baixo risco para um hackathon.

## 4. NAMUR NOA — a narrativa que neutraliza a objeção de segurança

A TW vive de sistemas de **combate a incêndio e pressurização** — controle primário não
pode ser tocado. O modelo NOA resolve exatamente isso: dados saem por um segundo canal
*"without affecting the widely accepted advantages of traditional automation structures"*
[14][15], com diodo de dados que *"guarantees data flows only from CPC to M+O"*
[36][37]. **Pitch:** nossa plataforma é um canal secundário NOA-like para
bombas/painéis/pressurização — monitoramento e otimização sem tocar o controle de
segurança. `[inferência]` Esta é a jogada de diferenciação mais forte para uma banca
formada por integradora.

## 5. Stack open-source (licenças das fontes oficiais)

| Componente | Escolha hackathon | Licença (fonte) | Nota |
|---|---|---|---|
| OPC UA (JVM) | Eclipse Milo — SDK 1.1.6, estado Mature [16][17] | EPL-2.0 [16] | microserviço de ingestão |
| OPC UA (C/edge) | open62541 [18] | MPL-2.0 | footprint mínimo |
| Sparkplug | Eclipse Tahu (Java/Python/JS) [19] | EPL-2.0 | libs prontas p/ edge node |
| Cola/demo | Node-RED (+ nós Sparkplug/OPC UA comunidade) [20] | Apache-2.0 | ideal para demo ao vivo |
| Broker edge | Mosquitto [21] | EPL-2.0 OR EDL-1.0 | UNS de um site |
| Broker escala | EMQX [22] | ≤5.8 Apache-2.0; ≥5.9 BSL-1.1 (vira Apache após 4 anos) | multi-site |
| Série temporal | TimescaleDB [23] / InfluxDB 3 Core [24] | Apache-2.0+TSL / MIT-Apache | SQL vs puro telemetry |
| K8s edge | K3s [25] + KubeEdge (CNCF graduated, fala MQTT) [26] | Apache-2.0 | quadro no painel de borda |
| Alternativa edge | OpenYurt (CNCF incubating desde 2025) [27] | Apache-2.0 | sobre K8s central existente |
| ~~Project Atomix~~ | **não usar como edge** — é framework de estado/apps distribuídos em K8s [28] | não verificada | premissa corrigida pela fonte |

## 6. O que as arquiteturas de referência dizem

- **Azure**: OT local precisa de conector on-site (*"Devices that communicate by using
  local network protocols such as OPC UA that require an on-site connector"* [29]);
  IoT Operations é um *"industrial-grade, edge-native MQTT broker"* sobre K8s [30]; a
  solução de referência OPC UA joga telemetria para Event Hubs → analytics/dashboards
  [31].
- **AWS**: SiteWise Edge ingere OPC UA local [32], mas **Monitor/Data Processing Pack
  não abrem novos clientes desde 2025-11-07 (maintenance mode)** e a própria AWS
  recomenda *Node-RED + InfluxDB + Grafana* na borda [33]. `[inferência]` Até as
  hyperscalers empurram stack OSS aberta na borda — ancorar o projeto em OSS e não em
  serviço proprietário fechado é a aposta vencedora (e barata para hackathon).

## 7. Feed para o plano (plan-feed)

- **Decisores:** exigência de interoperabilidade multi-área; banca da integradora
  (segurança do controle primário); prazo de um dia; custo de nuvem.
- **Opção viável (recomendada):** edge K3s + Milo/open62541 → Mosquitto UNS Sparkplug B
  → Node-RED demo → TimescaleDB + dashboard nuvem.
- **Rejeitados:** SiteWise como peça central (maintenance mode [33]); "Sparkplug C"
  (spec não finalizada [11]); Atomix como edge runtime (fonte diz outra coisa [28]).
- **Riscos:** sem CLP real na demo → usar simulador open62541/Milo server; normas de
  segurança funcional (IEC 62443/61511) não cobertas neste round — citar NOA como
  princípio, não como conformidade.
- **Abertas:** dados reais que a TW pode fornecer no dia; provider de nuvem obrigatório
  no edital (checar na digestão); licença do repo após cláusula de IP do edital.

## 8. Lacunas de coleta (honestidade sobre a evidência)

- Specs completas (OPC 10000-1/-14, PDF Sparkplug 3.0, páginas EMQX/TigerData) vistas via
  snippets com URLs exatas, não lidas na íntegra.
- Status atual do Sparkplug 4.0/"C" baseado em ata/ml do comité de 2023 — pode ter evoluído.
- Divergência de versão de spec do Milo entre fontes (1.03 vs "targeting 1.05") — registrada
  sem resolução.
- Licença do Atomix e estatuto CNCF do K3s não confirmados nas fontes primárias.
- NE 178/179 da NAMUR só via terceiros; IEC 62443/61511 não pesquisadas neste round.

## Sources

[1] https://reference.opcfoundation.org/specs/OPC-10000-1/4 — OPC UA Part 1 spec
[2] https://opcfoundation.org/about/opc-ua — OPC Foundation - What is OPC UA
[3] https://opcfoundation.org/faq/what-is-opc-ua — OPC FAQ IEC 62541
[4] https://reference.opcfoundation.org/specs/OPC-10000-14/full — OPC UA Part 14 PubSub
[5] https://opcfoundation.org/wp-content/uploads/pdfs/OPCF-FS-UACX-Cloud-Overview-EN.pdf — OPC UA Cloud eXtensions overview
[6] https://opcconnect.opcfoundation.org/2016/09/bringing-the-power-of-the-cloud-to-industrial-automation — OPC blog cloud security
[7] https://mqtt.org/mqtt-specification — MQTT specs OASIS/ISO
[8] https://www.iso.org/standard/69466.html — ISO/IEC 20922 MQTT
[9] https://projects.eclipse.org/projects/iot.tahu — Eclipse Tahu
[10] https://sparkplug.eclipse.org/specification/version/3.0/documents/sparkplug-specification-3.0.0.pdf — Sparkplug 3.0 spec
[11] https://eclipse.org/lists/iot-wg/msg01950.html — Sparkplug 4.0/C mailing list
[12] https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard — ISA-95
[13] https://reference.opcfoundation.org/specs/OPC-10030/4.2.3 — OPC UA ISA-95 companion
[14] https://namur.net/en/work-areas-and-project-groups/focus-topics/namur-open-architecture.html — NAMUR NOA
[15] https://profibus.com/technologies/noa — PROFIBUS NOA
[16] https://projects.eclipse.org/projects/iot.milo — Eclipse Milo
[17] https://github.com/eclipse-milo/milo — Milo repo
[18] https://github.com/open62541/open62541 — open62541
[19] https://github.com/eclipse/tahu — Tahu repo
[20] https://nodered.org/about/license — Node-RED license
[21] https://github.com/eclipse-mosquitto/mosquitto/blob/master/LICENSE.txt — Mosquitto license
[22] https://github.com/emqx/emqx/blob/master/LICENSE — EMQX license
[23] https://www.tigerdata.com/legal/licenses — TimescaleDB licenses
[24] https://github.com/influxdata/influxdb — InfluxDB repo
[25] https://github.com/k3s-io/k3s — K3s
[26] https://github.com/kubeedge/kubeedge — KubeEdge
[27] https://www.cncf.io/projects/openyurt — OpenYurt CNCF
[28] https://atomix.github.io/getting-started — Project Atomix
[29] https://learn.microsoft.com/en-us/azure/iot/iot-introduction — Azure IoT introduction
[30] https://learn.microsoft.com/en-us/azure/iot-operations/overview-iot-operations — Azure IoT Operations
[31] https://learn.microsoft.com/en-us/azure/architecture/guide/iot/iot-industrial-solution-architecture — Azure industrial ref arch
[32] https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-opcua-source.html — AWS SiteWise OPC UA
[33] https://docs.aws.amazon.com/iot-sitewise/latest/userguide/iotsitewise-dpp-availability-change.html — AWS SiteWise DPP change
[34] https://opcconnect.opcfoundation.org/2017/10/should-i-use-opc-ua-mqtt-amqp — OPC UA vs MQTT blog
[35] https://docs.tia.siemens.cloud/r/en-us/v20/configuring-automation-systems/using-opc-ua-communication-s7-1200-s7-1500-s7-1500t/using-the-s7-1500-as-an-opc-ua-server-s7-1500-s7-1500t/the-opc-ua-server-of-the-s7-1500-cpus-s7-1500-s7-1500t — Siemens S7-1500 OPC UA server
[36] https://zvei.org/fileadmin/user_upload/Documents_und_Bilder/Publikationen/ENoS/2021-11_Joint_Status_Report_MTP_NOA.pdf — ZVEI MTP/NOA status report
[37] https://yokogawa.com/eu/blog/chemical-pharma/en/breaking-with-tradition-the-classic-automation-pyramid — Yokogawa on automation pyramid/NOA
[38] https://raw.githubusercontent.com/eclipse-sparkplug/sparkplug/3.x/docs/normative_statements.md — Sparkplug 3.x normative statements
