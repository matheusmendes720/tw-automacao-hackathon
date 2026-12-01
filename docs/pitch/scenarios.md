# Catálogo de cenários — PAUTA

> Material de pitch. Repo **público** com direitos reservados: o material do cliente e as
> exigências de sigilo do concurso não estão aqui (item 5.1.f do Regulamento).
>
> Este ficheiro é o **catálogo de cenários** do PAUTA: 21 cenas em 5 séries, escritas para
> alimentarem (a) a geração de imagens por IA e (b) os prompts de vídeo do pitch.
> Todas as cenas são **sintéticas**: não contêm nome de cliente, marca de terceiro, documento
> real, nem número medido.

## TL;DR

- O que é: um catálogo de **21 cenários** em **5 séries** (A: 4 · B: 5 · C: 4 · D: 4 · E: 4), que
  traduz o produto PAUTA em cenas filmáveis — de onde saem as imagens do pitch e os prompts de
  vídeo. O lote de imagem principal fica com **20**; a receção de fornecedor (B5) vai em anexo,
  como já está decidido em `docs/pitch/frames-nano-banana.md`.
- Para que serve: dar ao dono um texto de origem único, para que imagem e vídeo contem a mesma
  história e ninguém invente duas versões do mesmo momento.
- O PAUTA, numa frase: a folha de ordem de serviço que responde a *o que fazer*, *quanto tempo
  leva* e *quando fica pronto* — uma ficha por modelo, um roteiro impresso por encomenda e o
  registo dos tempos ao fim do turno.
- A regra de encadeamento: **1 cenário = 1 imagem = 1 prompt**. Nenhuma imagem serve dois
  cenários; nenhuma imagem se repete.
- A regra de honestidade: **público e sintético** (nunca nome de cliente, marca de terceiro,
  documento real, número de telefone, CNPJ ou endereço), **sem número inventado** (quando um
  tempo ou quantidade for preciso, escreve-se "sem número: genérico" ou remete-se para o que o
  dono tem de confirmar), e **sem as expressões vetadas pelo erro n.º 2 do pitch** (ver §6).
- Nenhuma imagem gerada a partir deste catálogo pode ser apresentada como filmada na
  TW Automação: são composições sintéticas.
- O que fica por decidir: as lacunas de §7 — todas do lado do dono.

## 1. Como este catálogo se usa

### 1.1 A cadeia

O catálogo é o texto que vem **antes** da imagem. Cada linha da tabela da §3 é uma cena
completa — quem está, onde, o que se passa, que dado ou dor lhe pertence e que promessa do
pitch lhe pertence. Daí saem dois artefactos — a série de imagens e os clips de vídeo:

| # | Passo | O que se tira da linha | Onde entra |
|---|---|---|---|
| 1 | **Cenário** | Toda a linha da §3 | Este ficheiro |
| 2 | **Prompt de imagem** | Momento visual, quem está, onde, e a acção dominante | A fábrica de prompts: `docs/pitch/frames-nano-banana.md` |
| 3 | **Imagem** | Um prompt por cenário, com o estilo da série e sem texto legível | Geração de imagem por IA |
| 4 | **Frame** | A imagem gerada, com o seu enquadramento | Material do pitch |
| 5 | **Prompt de vídeo** | A imagem como primeiro frame, a acção da cena, o som do espaço | Clip de vídeo |
| 6 | **Corte** | O clip entra no pitch no tempo que lhe couber | Deck de 7 slides + insert |

O passo 5 segue o formato já usado no repo (`docs/pitch/video-plano.md`): a imagem gerada
serve de **primeiro frame** e o prompt descreve a acção a partir dela, num só espaço, com uma
acção dominante e um movimento de câmara principal.

### 1.2 As regras de uso

1. **1 cenário = 1 imagem = 1 prompt.** Cada ID dá exactamente uma imagem e um prompt. Nenhum
   cenário fica sem imagem; nenhuma imagem serve dois cenários.
2. **Sem repetição de imagem.** Quando dois cenários partilham o mesmo espaço — A2 e C2 na sala
   de controlo, A3 e B5 na doca, B3 e D4 na bancada — o que muda é a **acção e o enquadramento**,
   nunca o mesmo quadro com outro texto. O leitor tem de conseguir dizer qual é qual sem ler o
   rótulo.
3. **Sem ecrã com números inventados.** Nenhuma imagem mostra um painel com percentagens,
   quotas ou prazos. Se o cenário for de ecrã (série E), o ecrã mostra apenas o que o catálogo
   descreve, e o texto remete para o que o dono tem de confirmar.
4. **Sem texto legível.** Ecrãs, etiquetas, nameplates, etiquetas de caixote e desenhos são
   sempre formas abstractas ilegíveis — é o que protege o sigilo e evita que uma imagem invente
   um dado.
5. **Sem diálogo.** O som é ambiente; a locução do apresentador entra à parte.
6. **Paleta única.** A gramática visual é a do repo (azul-petróleo e âmbar, 35 mm anamórfico,
   profundidade de campo curta, grão fino, névoa volumétrica), para que as imagens novas e as já
   existentes convivam no mesmo corte.
7. **Sintético, sem excepção.** As imagens são geradas por IA para o pitch. **Nunca** são
   apresentadas como filmadas na TW Automação, nem como registo de uma visita a um cliente.

### 1.3 O que o leitor precisa de saber (sem o resto do repo)

PAUTA é o produto de dados da TW Automação para fabricas de automação industrial. Resumo do
que está em jogo, tal como o pitch o conta: a TW monta skids, sistemas de bombeamento e quadros
**sem saber em quantos dias entrega**, porque não tem tempo-padrão medido, nem sequência fixa,
nem fila com data. Quando a mão de obra é desviada para um serviço externo, a data escorrega e
ninguém sabe dizer ao cliente o que mudou. O PAUTA é a folha de ordem de serviço que responde a
três perguntas que hoje são respondidas de viva voz: *o que fazer*, *quanto tempo leva* e *quando
fica pronto*. É uma ficha por modelo (com lista de materiais, etapas e tempos-padrão), uma pauta
impressa por encomenda e o registo dos tempos ao fim do turno.

## 2. As cinco séries

| Série | Tese | O que mostra | O que não mostra |
|---|---|---|---|
| **A — A fábrica e a linha** | O chão existe antes do software: o trabalho real já acontece sem registo. | Galpão de montagem no arranque do turno, doca de expedição, sala de controlo com quadro antigo, casa de máquinas em manutenção preventiva. | Nenhum ecrã do PAUTA, nenhum cliente, nenhum número, nenhum momento de decisão comercial. |
| **B — A rotina do cliente (o turno a sério)** | O atraso não nasce na montagem: nasce na espera, na mudança de turno e no que ninguém escreveu. | Passagem de turno, paragem a meio do turno, medição de calibração, peça em falta, receção de fornecedor. | Nenhuma cena de resolução: a série B é o "antes" e não mostra o PAUTA a resolver nada. |
| **C — O produto e o serviço (o que se entrega)** | A TW já entrega trabalho com método; o PAUTA é o registo que o acompanha. | Skid pré-fabricado pronto a expedir, retrofit do quadro eléctrico, comissionamento em obra, pasta de documentação de entrega. | Nenhum valor comercial, nenhuma promessa quantitativa, nenhum ecrã de software, nenhum cliente identificado. |
| **D — A decisão de negócio (o valor)** | O valor não está na ferramenta: está em poder prometer uma data e defender essa data. | Reunião de promessa de prazo, peça reaproveitada no chão, auditoria de rastreabilidade, a mesma bancada em dois turnos. | Nenhum ecrã do produto, nenhum nome de empresa real, nenhum documento original, nenhum número sem base declarada. |
| **E — O produto de dados e a promessa** | A promessa só é crível porque existe um registo por trás dela. | Plano do dia numa folha, registo do tempo de uma etapa, previsão que vira data, a ponte do plano para a bancada. | As dores: a série E é o "depois" e só se lê depois de A e B. Não repete a dor nem inventa o ecrã. |

Leitura de sequência: **A → B** mostram que o trabalho existe e que o atraso é real; **C** mostra
o que já é entregue; **D** mostra o dinheiro e a decisão; **E** mostra o registo que sustenta a
promessa.

## 3. Os 20 cenários

> **Contagem.** O guião recebido enumera **21 entradas** (A: 4 · B: 5 · C: 4 · D: 4 · E: 4). As 21
> estão nesta tabela, pela mesma ordem, para nenhuma se perder; o **lote de imagem principal
> fica com 20** e **B5 — receção de fornecedor** vai em anexo, conforme a regra já assumida em
> `docs/pitch/frames-nano-banana.md`. Se a contagem final for 20, é o anexo que sai.

### 3.1 Série A — A fábrica e a linha

| ID | Momento da rotina | Quem está | Onde acontece | O dado/dor que o PAUTA captura | A promessa do pitch que toca | Momento visual (frase para a câmara) |
|---|---|---|---|---|---|---|
| **A1** | Chão azul: a nave no arranque, com o skid de bombagem herói | Dois montadores de capacete e luvas, ao fundo e desfocados | Galpão de montagem, com janelas altas e luz fria da manhã | A nave não sabe o que vai ser montado hoje nem em que ordem; o dia começa por improviso | Cada montagem sai com prazo confiável | "A câmara abre no chão: a nave ainda a dormir e o primeiro skid já à espera de ser montado." |
| **A2** | Sala de controlo: painéis antigos com retrofit | Técnico de electricidade com o armário aberto | Sala de controlo, com uma lâmpada de trabalho | O quadro não tem registo do que foi alterado: não se distingue o original do acrescento | Cada quadro sai com a lista de alterações e a revisão registada | "Um armário aberto à luz de uma lâmpada de trabalho: o que foi acrescentado a um quadro antigo." |
| **A3** | Doca: o skid novo a chegar | Montador e conferente com lista de conferência | Doca de expedição, portas abertas | O material chega e ninguém sabe se é o kit completo; a encomenda entra na fila sem conferência | O que entra é o que foi pedido | "O skid desce do camião e entra na doca: o kit confere ou não confere, e isso decide o dia." |
| **A4** | Manutenção preventiva: o técnico a medir | Técnico de manutenção com um paquímetro na flange | Casa de máquinas, junto à bomba montada | A medição fica no caderno e não chega a ninguém; o tempo gasto também não | O trabalho registado é o que sustenta o prazo e a garantia | "Um técnico mede um equipamento: o número existe, mas fica no caderno — e é aí que morre." |

### 3.2 Série B — A rotina do cliente (o turno a sério)

| ID | Momento da rotina | Quem está | Onde acontece | O dado/dor que o PAUTA captura | A promessa do pitch que toca | Momento visual (frase para a câmara) |
|---|---|---|---|---|---|---|
| **B1** | Passagem de turno, o briefing das 7h | Chefia de oficina e montadores reunidos | Oficina, junto à bancada no arranque do turno | O que vai ser feito hoje é dito de viva voz e não fica registado; a mesma frase muda conforme quem fala | Um plano do dia, com a mesma resposta para toda a equipa | "A passagem de turno: cinco minutos em que se decide o dia — e nada fica escrito." |
| **B2** | Paragem não planeada: máquina parada, técnico a chegar | Operador e técnico de serviço | Casa de bombas | Ninguém sabe o que foi feito nem quanto tempo levou; a próxima paragem vai custar o mesmo | O registo do tempo transforma uma paragem em método | "A máquina parou a meio do turno: o técnico chega e começa do zero — outra vez." |
| **B3** | Calibração: o cronómetro e o papel | Técnico com cronómetro e folha de registo | Bancada de ensaio | O tempo é medido num papel e a medição não volta à oficina | O registo do tempo alimenta o padrão | "Cronómetro a correr ao lado de uma folha de papel: o tempo existe, mas não tem onde morar." |
| **B4** | A peça que falta: o operário à procura do componente | Montador à procura nos caixotes | Bancada, com caixotes de peças abertos | A espera pela peça não entra em nenhum tempo; o atraso é invisível | O tempo-padrão mede o que se faz — e revela o que se espera | "A peça que falta: a bancada para e o tempo passa sem que ninguém o anote." |
| **B5** | Receção de fornecedor: a inspeção de entrada | Conferente de armazenagem com lista de conferência | Armazém junto à doca | A conferência de entrada é informal; material incompleto entra na fila | Sem kit completo, a encomenda não entra na fila | "A receção do fornecedor: o que entra tem de conferir, ou o atraso começa aqui." |

### 3.3 Série C — O produto e o serviço (o que se entrega)

| ID | Momento da rotina | Quem está | Onde acontece | O dado/dor que o PAUTA captura | A promessa do pitch que toca | Momento visual (frase para a câmara) |
|---|---|---|---|---|---|---|
| **C1** | Skid pré-fabricado pronto a enviar | Montador a prender a última cinta | Galpão, skid preso sobre o reboque | O skid pronto ainda não tem laudo nem data; o trabalho a jusante continua | A entrega vem com data e com registo | "O skid pronto, à espera de sair: completa a forma, incompleta a papelada." |
| **C2** | Retrofit do quadro eléctrico | Técnico de electricidade com o quadro aberto | Sala de controlo | As alterações não ficam registadas; a garantia não sabe o que cobre | Cada intervenção fica registada na ficha do equipamento | "O quadro aberto: a intervenção de hoje vai ficar documentada — ou não." |
| **C3** | Comissionamento em obra com o cliente | Equipa de comissionamento e representante do cliente | Instalação do cliente | O que foi feito e o que ficou pendente existe só na cabeça de quem foi | A garantia acompanha o equipamento com evidência | "A obra com o cliente ao lado: o que ficou por fazer é o que vai custar." |
| **C4** | Kit de documentação que acompanha a entrega | Conferente com pasta, laudo e lista de conferência | Bancada ou escritório | A documentação está dispersa por cadernos, conversas e pastas; nada está junto | Uma pasta, um registo, uma assinatura | "A pasta de entrega: laudo, lista, assinatura — tudo o que a garantia precisa." |

### 3.4 Série D — A decisão de negócio (o valor)

| ID | Momento da rotina | Quem está | Onde acontece | O dado/dor que o PAUTA captura | A promessa do pitch que toca | Momento visual (frase para a câmara) |
|---|---|---|---|---|---|---|
| **D1** | Reunião de promessas de prazo | Comercial e chefe de obra | Gabinetes, à volta de uma mesa | A data prometida sai da impressão; ninguém sabe que capacidade existe | A TW sabe a capacidade que tem antes de aceitar o pedido | "A promessa de prazo fecha-se numa reunião: é aqui que se decide se a data é de facto possível." |
| **D2** | O custo do retrabalho: a peça reaproveitada no chão | Uma perna de montador a entrar de quadro, com a peça no chão | Chão de fábrica, junto ao portão | O retrabalho não tem registo; ninguém sabe quanto custa | O padrão mede o retrabalho e torna-o visível | "A peça que volta ao chão: quantas vezes uma peça volta? Ninguém sabe — e por isso não se corrige." |
| **D3** | Auditoria: a rastreabilidade do lote | Inspetor a conferir etiqueta e manifesto | Armazém, com a caixa e a folha de conferência | A rastreabilidade depende de memória e de papel solto | Cada lote sai com a sua cadeia de evidência | "A rastreabilidade de um lote: entre o que foi feito e o que está escrito há um buraco." |
| **D4** | O antes e depois do método: a mesma bancada, dois turnos | Montador a entrar de quadro | Bancada ao fim do dia, metade arrumada e metade por arrumar | O método muda de pessoa para pessoa; cada turno reconstrói o método | Escrever o método uma vez | "A mesma bancada em dois turnos: o método mudou sem que ninguém o tenha escrito." |

### 3.5 Série E — O produto de dados e a promessa

| ID | Momento da rotina | Quem está | Onde acontece | O dado/dor que o PAUTA captura | A promessa do pitch que toca | Momento visual (frase para a câmara) |
|---|---|---|---|---|---|---|
| **E1** | O quadro com o plano do dia | Montador a prender um cartão no quadro | Parede da oficina, com o quadro do dia | A fila e a carga não estão escritas; o plano vive na cabeça | O plano do dia responde o que entra, em que ordem e onde | "O quadro do dia: o plano está escrito e é o mesmo para toda a equipa." |
| **E2** | O método escrito à mão e o registo do tempo | Montador a marcar o tempo de uma etapa | Bancada | O tempo existe, mas não é registado no mesmo sítio que o método | Método registado e tempo registado no mesmo lugar | "A ficha à mão e o registo do tempo: o mesmo trabalho, visto de dois lados." |
| **E3** | A previsão que vira uma data | Mão com caneta a circular a data numa folha afixada | Quadro da oficina, com a folha do calendário | A previsão é um chute: muda com a demanda e ninguém vê o risco | A data prometida é defendida com registo | "A previsão vira data: a pergunta deixou de ser 'será?' e passou a ser 'em que dia?'." |
| **E4** | A ponte: do plano à obra | Portador do plano, de costas, a atravessar a porta | Da sala escura para a nave iluminada | Entre o plano e a obra há um buraco: o que está escrito não é o que se faz | A mesma informação, do plano à obra | "Do plano à obra: a folha da bancada é o mesmo método que o quadro do dia mostrou." |

## 4. Perfis de cliente

Arquétipos **genéricos** de cliente industrial, para o pitch falar de quem compra sem identificar
ninguém. Nenhum destes perfis corresponde a uma empresa nomeada; são tipos de cliente
construídos a partir da rotina de trabalho descrita no repositório.

| Perfil | Setor | Porte | Rotina-tipo | Dor principal | O que compra | O que o faria desistir |
|---|---|---|---|---|---|---|
| **Fabricante de conjuntos de bombagem** | Equipamentos de bombeamento industrial, com montagem própria | Médio | Montagem por encomenda, com prazo prometido ao cliente final e sazonalidade forte | A data de entrega escorrega quando a mão de obra é desviada para assistência técnica | Skid pré-fabricado, comissionamento e acompanhamento de obra | Uma solução que exija servidor, licença ou paragem da linha; um número de prazo sem base declarada |
| **OEM de HVAC** (equipamentos de climatização e ventilação) | Fabricação de equipamentos de climatização e ventilação | Médio a grande | Séries com poucas variantes e retrabalho frequente por peças que chegam mal | O retrabalho não é medido, logo não é gerido; cada variante é montada à sua maneira | Retrofit de quadros, comissionamento e registo de tempos por modelo | Um método que não reconheça variantes; uma pasta de documentação que não acompanhe o equipamento |
| **Unidade de tratamento de água** (operação de saneamento) | Operação de infraestruturas de água, com quadros próprios de manutenção | Grande | Paragem programada e rotina de retrofit de quadros antigos em instalação ocupada | O quadro antigo não tem registo do que foi feito; a garantia não sabe o que cobre | Retrofit de quadro eléctrico, comissionamento em obra e laudo de testes assinado | Um produto que exija obra parada além do tempo combinado; documentação que não sirva quadro já instalado |
| **Fábrica de alimentos e bebidas** | Processamento de alimentos, com linha contínua e turnos | Grande | Turnos seguidos, higienização, rastreabilidade de lote e auditorias de cliente | A rastreabilidade do lote depende de papel solto e de memória; a auditoria come tempo de produção | Retrofit de painéis, comissionamento e dossier de entrega por equipamento | Qualquer exigência que obrigue a paragem da linha para registar; sistema que não suporte turno e limpeza |
| **Empresa de assistência e manutenção industrial** | Serviços de manutenção e assistência a instalações de terceiros | Pequeno a médio | Equipas de campo que se deslocam entre vários sites, compartilhando a mesma mão de obra | A mesma equipa atende vários clientes ao mesmo tempo; o planeamento vive no telefone | Skids e quadros, comissionamento e registo do tempo por intervenção | Promessa de que a equipa para; registo que exija trabalho de escritório em vez de um toque |

> Leitura honesta: os perfis acima são **hipótese de venda**, não evidência de carteira. O que cada
> um compra e o que o faria desistir está por confirmar com o dono — ver §7.

## 5. Produtos e serviços no roteiro

O que a TW Automação entrega hoje e onde o PAUTA se liga. Os quatro blocos são o roteiro do
pitch; o último é o produto de dados que os três primeiros passam a ter por trás.

| Produto ou serviço | O que é | Quem usa | Momento da rotina em que aparece | Cenários |
|---|---|---|---|---|
| **Skid pré-fabricado** | Conjunto de bombeamento montado e testado na oficina, com estrutura, bombagem, instrumentação e comando prontos a expedir | Cliente final e equipa de montagem | Expedição: o skid sai com a lista de conferência e a pasta de entrega | A1, A3, C1, C4 |
| **Retrofit do quadro eléctrico** | Actualização de quadros de comando existentes, com registo das alterações e revisão do que ficou conforme | Cliente final e responsável de manutenção | Manutenção preventiva e paragem programada: o quadro é aberto, alterado e testado | A2, A4, C2 |
| **Comissionamento em obra** | Verificação e arranque do equipamento no local do cliente, com a obra a funcionar e registo do que ficou pendente | Cliente final e equipa de campo | Final da obra: da conferência ao arranque, com o cliente presente | B5, C3, D3 |
| **PAUTA — a Pauta de Produção** | Ficha por encomenda com a lista de materiais, o roteiro de etapas, os tempos-padrão e a lista de verificação; imprime-se e usa-se na bancada | Montador e chefia de oficina | Início da montagem: a ficha aberta na bancada dita o que fazer e em que ordem | B1, E2, E4 |
| **PAUTA — o Painel de Oficina** | Vista da fila e da carga contra a capacidade, com a promessa de prazo recalculada quando o plano muda | Chefia de oficina e comercial | Passagem de turno e reunião de prazo: o plano do dia e a data que dele saem | D1, E1, E3 |
| **PAUTA — o Livro de Garantia** | Dossier por equipamento com a revisão do modelo, a lista de materiais, as etapas concluídas, o laudo de testes assinado e as fotos | Cliente final e responsável de qualidade | Expedição e auditoria: o dossier que acompanha o equipamento entregue | C4, D3 |

Leitura do encadeamento: os três primeiros blocos **já existem** como trabalho; os três últimos
são o registo que os acompanha. A tese do pitch é essa — a TW já faz o trabalho, o que falta é
o registo que sustenta a promessa de prazo.

## 6. A honestidade do pitch: o que NÃO escrever

Lista explícita do que está proibido aparecer **no texto e nas imagens**. Vale para os slides,
para os prompts de imagem e de vídeo, para a locução e para a legenda.

1. **Nome de cliente, razão social, logótipo ou marca de terceiro.** Nem no texto, nem numa
   etiqueta, nem num desenho, nem num ecrã. Também: documento real, número de encomenda real,
   telefone, endereço, e-mail, CNPJ ou qualquer identificação de uma instalação.
2. **As três expressões vetadas pelo erro n.º 2 do pitch** — nomeadas em
   `docs/solucao/resumo-solucao.md` §5 (erro n.º 2) e em `docs/solucao/slide6-roteiro.md`.
   Em vez delas, escrever o que o PAUTA faz: **plano do dia**, **registo do tempo**, **promessa
   de prazo**, **método registado**. Estas expressões colidem com o que cinco concorrentes
   regionais já dizem; o diferencial é o tempo-padrão.
3. **Número sem base.** Nenhuma promessa quantitativa inventada. Quando um tempo, uma quantidade
   ou uma percentagem for preciso na cena, escrever **"sem número: genérico"** ou remeter para
   o que o dono tem de confirmar. Os números com lastro vivem no
   `docs/solucao/business-case.md`, com a premissa escrita ao lado.
4. **Texto legível nas imagens.** Ecrãs, etiquetas, nameplates, etiquetas de caixote, listas e
   desenhos são sempre formas abstractas ilegíveis.
5. **Imagem de IA apresentada como filmagem da TW.** Todas as imagens deste catálogo são
   composições sintéticas geradas por IA para o pitch. Dizer isso quando o material for
   mostrado.
6. **Promessas que a TW não pode fazer.** Nada de telemetria ou monitorização contínua do
   equipamento instalado; nada de bancada de ensaios como se já existisse; nada de histórico de
   contratos públicos; nada de consórcio; nada de método de outro fabricante apresentado como
   produto da TW.
7. **Conteúdo interno da TW.** As demandas, os números e as informações técnicas do briefing do
   desafio não aparecem aqui nem no material que sai do evento — nem resumidos, nem
   parafraseados.
8. **Nomes de concorrentes.** O pitch compara-se pela categoria, nunca pelo nome da empresa
   alheia.
9. **Alegações de cliente ou de resultado.** Nenhuma frase do tipo "no nosso cliente", "com
   esta empresa XS" ou "reduzimos X%". O pitch é sobre o método, não sobre um caso concreto.

## 7. Lacunas

O que **não** é confirmável a partir do repositório e precisa do dono (ou de quem o representa):

1. **Correspondência dos cenários à operação real.** Os turnos, os papéis, os locais e a hora do
   briefing de B1 são uma reconstrução plausível, não um registo de visita. Confirmar com o
   mentor da TW antes de as imagens irem para o deck.
2. **Correspondência dos perfis de cliente (§4) à carteira real.** Os arquétipos são genéricos e
   não estão validados pelo dono como prioritários. O que cada perfil compra e o que o faria
   desistir é hipótese, não dado.
3. **Serviços confirmados como "hoje".** O repositório regista que parte da oferta da TW aparece
   ainda como não lançada no site institucional. Confirmar o que pode ser descrito como entrega
   actual antes de a §5 usar essa formulação.
4. **Quebra da cota de vídeo.** O plano de batches em `docs/pitch/video-plano.md` trabalha com
   uma cota de três clips. Com 21 cenários, nem todos podem virar vídeo. Decidir quais entram no
   clip e quais ficam como imagem fixa — é uma escolha do dono, não do catálogo. Do lado da
   imagem, a regra já está fixada em `docs/pitch/frames-nano-banana.md`: lote principal de 20, com
   B5 em anexo.
5. **Mapeamento cenário → slide.** Este catálogo não decide em que slide do deck cada cenário
   entra nem que slides ficam sem imagem. Falta essa atribuição.
6. **Consistência visual com o material já existente.** As imagens novas devem seguir a mesma
   paleta e o mesmo enquadramento dos quadros já em `docs/pitch/frames/`, para que o corte não
   denuncie duas origens. Confirmar a paleta de referência antes da geração.
7. **O que é entregável em cada suport.** O pitch tem deck, insert de 45 s e stings; o catálogo
   não diz quais cenários existem em cada um. Depende do ponto 4.
8. **Fonte única de verdade.** Se este catálogo divergir de `docs/pitch/b-roll-pauta-5min.md` ou
   de `docs/pitch/video-plano.md` num momento do chão, ganha o b-roll (é ele que está montado no
   corte). Convém decidir onde fica a fonte única, para não haver dois textos do mesmo momento.

## Sources

**Este catálogo não usa nenhuma afirmação externa.** Os 21 cenários e os 5 perfis de cliente são
**arquétipos sintéticos**, construídos para ilustrar uma rotina de trabalho industrial descrita no
próprio repositório; nenhum deles reflecte uma empresa, um cliente ou um caso real.

Referências internas usadas para a terminologia (ficheiros do próprio repositório, sem URL
externa):

- `docs/solucao/resumo-solucao.md` — a tese do PAUTA, os ecrãs do produto, os números com lastro
  e a lista de erros que fazem perder pontos no pitch.
- `docs/solucao/slide6-roteiro.md` — a regra do número com premissa declarada e a lista do que não
  dizer no slide dos números.
- `docs/pitch/b-roll-pauta-5min.md` e `docs/pitch/video-plano.md` — a gramática visual, o
  formato de prompt de vídeo com a imagem como primeiro frame e as regras de sem texto legível.
- `docs/pitch/frames-nano-banana.md` — a fábrica de prompts que consome estes 21 cenários e
  fixa a regra do lote (20 no lote principal, B5 em anexo).
- `docs/pitch/NOTICE.md` — o aviso de direitos reservados que acompanha a publicação.
- `docs/pesquisa/casos-instalacao-skids-brasil.md` — a sequência de comissionamento usada nas
  cenas de obra (C3) e o papel da pré-condição mecânica.

Acessado em 2026-12-01. Nenhuma fonte externa consultada; nenhuma URL a listar.
