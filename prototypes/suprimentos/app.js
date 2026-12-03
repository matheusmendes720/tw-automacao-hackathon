/* PAUTA · Suprimentos e Chão — o motor e as vistas do protótipo mobile.
   ------------------------------------------------------------------
   O METODO (a cadeia, o roteiro, as areas, as regras) vive aqui, com a
   fonte citada. Os NUMEROS vem de data.js, gerado de docs/datasets/*.csv
   (dados sinteticos, DEMO). Regra do repositorio: o metodo e verificavel,
   o numero e premissa declarada.

   Fontes do metodo:
   - apps/pcp/src/mockRouting.ts          (roteiro R1/R2: etapas, areas, materiais, passagens)
   - docs/knowledge-base/ciclo-os-logica.md (os sete portoes; o recurso partilhado como fila)
   - docs/knowledge-base/diagramas.html      (cadeia de valor de 11 nos; mapa de processo por area)
   - docs/pitch/anatomia-3d.md               (as seis figuras e as suas quatro camadas)
   - docs/datasets/dataset-catalog.md        (dicionario dos CSV)
   ------------------------------------------------------------------ */
(function () {
'use strict';

var D = window.SUPRIMENTOS_DATA;

/* ==================================================================== *
 * 1. O ROTEIRO — porta de apps/pcp/src/mockRouting.ts (R1 do skid)     *
 * ==================================================================== */
var ROTEIRO = {
  BASE: {
    nome: 'Estrutura e sobrebases', area: 'Fabricacao mecanica', h: 4,
    handoff: 'Disponibilizar a estrutura e as sobrebases conferidas para a montagem.',
    materiais: [
      { code: 'EST-BASE', nome: 'Estrutura metalica do skid', qtd: 1, unit: 'un.' },
      { code: 'EST-PERFIL', nome: 'Perfis metalicos para sobrebases', qtd: 6, unit: 'm' }
    ],
    checklist: ['Conferir a estrutura, as sobrebases e os pontos de fixacao com o croqui.']
  },
  MAN: {
    nome: 'Fabricacao dos manifolds de succao e recalque', area: 'Fabricacao mecanica', h: 4,
    handoff: 'Identificar os manifolds conferidos e encaminha-los a integracao hidraulica.',
    materiais: [
      { code: 'MAN-TUBO', nome: 'Tubos dos manifolds', qtd: 8, unit: 'm' },
      { code: 'MAN-CONEXAO', nome: 'Conexoes dos manifolds', qtd: 6, unit: 'un.' }
    ],
    checklist: ['Conferir succao e recalque com o croqui.']
  },
  BOMPAS: {
    nome: 'Instalacao das bombas e motores', area: 'Montagem mecanica', h: 4,
    handoff: 'Sinalizar as bases ocupadas e os conjuntos prontos para interligacao.',
    materiais: [
      { code: 'BOM-DIESEL', nome: 'Bomba diesel', qtd: 1, unit: 'un.' },
      { code: 'ELETRICA-BOMBA', nome: 'Bomba eletrica principal', qtd: 1, unit: 'un.' },
      { code: 'BOM-JOCKEY', nome: 'Bomba jockey', qtd: 1, unit: 'un.' },
      { code: 'BOM-MOTOR', nome: 'Motores', qtd: 3, unit: 'un.' },
      { code: 'BOM-FIXADOR', nome: 'Elementos de fixacao', qtd: 12, unit: 'un.' }
    ],
    checklist: ['Conferir a posicao, a fixacao e o alinhamento dos conjuntos.']
  },
  HID: {
    nome: 'Interligacoes hidraulicas e suportes', area: 'Montagem mecanica', h: 3,
    handoff: 'Liberar o conjunto hidraulico com os suportes conferidos para a montagem eletrica.',
    materiais: [
      { code: 'HID-VALVULA', nome: 'Valvulas e unioes', qtd: 6, unit: 'un.' },
      { code: 'HID-FLANGE', nome: 'Flanges', qtd: 4, unit: 'un.' },
      { code: 'HID-MANGOTE', nome: 'Mangotes flexiveis de inox', qtd: 2, unit: 'un.' },
      { code: 'HID-PERFIL', nome: 'Perfis metalicos para suportes', qtd: 3, unit: 'm' }
    ],
    checklist: ['Conferir as interligacoes, os mangotes e a sustentacao dos manifolds.']
  },
  ELET: {
    nome: 'Paineis de comando e interligacoes eletricas', area: 'Montagem eletrica', h: 2,
    handoff: 'Encaminhar o conjunto identificado para acabamento e conferencia.',
    materiais: [
      { code: 'ELE-PAINEL', nome: 'Paineis de comando', qtd: 3, unit: 'un.' },
      { code: 'ELE-PRENSA', nome: 'Prensa-cabos', qtd: 8, unit: 'un.' },
      { code: 'ELE-CABO', nome: 'Cabos', qtd: 15, unit: 'm' },
      { code: 'ELE-TERMINAL', nome: 'Terminais', qtd: 12, unit: 'un.' },
      { code: 'ELE-PRESSOSTATO', nome: 'Pressostatos', qtd: 3, unit: 'un.' },
      { code: 'ELE-MANOMETRO', nome: 'Manometros', qtd: 2, unit: 'un.' }
    ],
    checklist: ['Conferir as ligacoes e a identificacao dos cabos conforme os diagramas.']
  },
  ACAB: {
    nome: 'Pintura e acabamento', area: 'Acabamento', h: 1,
    handoff: 'Entregar o skid acabado a inspecao e aos testes.',
    materiais: [{ code: 'ACA-PROTECAO', nome: 'Protecao anticorrosiva', qtd: 1.5, unit: 'L' }],
    checklist: ['Conferir o acabamento e a legibilidade das identificacoes.']
  },
  TESTES: {
    nome: 'Inspecao, testes e liberacao final', area: 'Testes e supervisao', h: 3,
    handoff: 'Encaminhar a supervisao o skid identificado e o relatorio de testes para liberacao.',
    materiais: [],
    checklist: [
      'Registrar a inspecao preliminar e o teste de estanqueidade.',
      'Registrar os ensaios das bombas e o teste integrado.',
      'Tratar as nao conformidades e registrar a inspecao final.'
    ]
  }
};
/* A revisao R2 reduz BOMPAS de 4 h para 3 h (mockRouting.ts). */
var ROTEIRO_R2 = { BOMPAS: 3 };

/* ==================================================================== *
 * 2. A CADEIA — 14 etapas em 3 blocos (o metodo)                       *
 * ==================================================================== */
var BLOCOS = [
  { id: 'comercial', nome: 'Comercial e suprimentos', cor: 'var(--info)' },
  { id: 'fabrica', nome: 'Fabricacao e montagem', cor: 'var(--laranja)' },
  { id: 'ensaio', nome: 'Ensaio, expedicao e fiscal', cor: 'var(--ok)' }
];

var CADEIA = [
  { code: 'OS', bloco: 'comercial', nome: 'Ordem de servico', area: 'Gestao', h: 1,
    icone: 'os', pergunta: 'A encomenda entrou com a especificacao do cliente?', quem: 'Gestao',
    nota: 'A OS abre a cadeia. Nada a jusante corre sem ela.' },
  { code: 'ORC', bloco: 'comercial', nome: 'Orcamento e customizacao', area: 'Gestao', h: 2,
    icone: 'orc', pergunta: 'O orcamento esta fechado com as customizacoes do cliente dentro?', quem: 'Gestao',
    nota: 'A customizacao fica registada: linhas de catalogo e linhas customizadas, com medida, origem e data.' },
  { code: 'OC', bloco: 'comercial', nome: 'Ordem de compra', area: 'Compras', h: 1,
    icone: 'oc', pergunta: 'O que falta esta encomendado e com prazo?', quem: 'Compras',
    nota: 'O lead time do insumo critico e o limite da data — nao a opiniao do gestor.' },
  { code: 'BAIXA', bloco: 'comercial', nome: 'Baixa de entrada e saida', area: 'Almoxarifado', h: 1,
    icone: 'baixa', pergunta: 'O material entrou e saiu do estoque para esta OS?', quem: 'Almoxarifado',
    nota: 'Movimento de suprimentos ligado a expedicao: entrada, saida e reserva por OS.' },
  { code: 'FIS', bloco: 'comercial', nome: 'Set fiscal', area: 'Fiscal', h: 1,
    icone: 'fis', pergunta: 'A OS esta pronta para facturar?', quem: 'Fiscal',
    nota: 'Cadastro, serie e nota. O registo diz o que foi emitido; nao emite.' },
  { code: 'BASE', bloco: 'fabrica', nome: 'Estrutura e sobrebases', area: 'Fabricacao mecanica', h: 4,
    roteiro: 'BASE', pergunta: 'As longarinas e a caixaria estao feitas?', quem: 'Fabricacao',
    nota: 'Peca rastreada, com a planta anexada.' },
  { code: 'MAN', bloco: 'fabrica', nome: 'Manifolds de succao e recalque', area: 'Fabricacao mecanica', h: 4,
    roteiro: 'MAN', pergunta: 'Os manifolds estao identificados e conferidos?', quem: 'Fabricacao',
    nota: 'O material sai daqui em direccao a integracao hidraulica.' },
  { code: 'BOMPAS', bloco: 'fabrica', nome: 'Bombas e motores', area: 'Montagem mecanica', h: 4,
    roteiro: 'BOMPAS', pergunta: 'Os conjuntos estao fixados e alinhados?', quem: 'Montagem',
    nota: 'A revisao R2 do roteiro reduz esta etapa de 4 h para 3 h.' },
  { code: 'HID', bloco: 'fabrica', nome: 'Interligacoes hidraulicas', area: 'Montagem mecanica', h: 3,
    roteiro: 'HID', pergunta: 'O conjunto hidraulico esta conferido e sustentado?', quem: 'Montagem',
    nota: 'Corre em paralelo com a etapa eletrica — sao salas diferentes.' },
  { code: 'ELET', bloco: 'fabrica', nome: 'Paineis e interligacoes eletricas', area: 'Montagem eletrica', h: 2,
    roteiro: 'ELET', paralela: true, pergunta: 'A estrutura eletrica esta montada e conferida?', quem: 'Montagem eletrica',
    nota: 'Corre em paralelo com a hidraulica; os dois convergem no acabamento.' },
  { code: 'ACAB', bloco: 'fabrica', nome: 'Pintura e acabamento', area: 'Acabamento', h: 1,
    roteiro: 'ACAB', pergunta: 'Saiu do acabamento, com identificacao legivel?', quem: 'Acabamento',
    nota: 'Ponto de convergencia: so entra aqui quem ja passou pelas duas salas.' },
  { code: 'ENSAIO', bloco: 'ensaio', nome: 'Ensaio no recurso partilhado', area: 'Testes e supervisao', h: 3,
    roteiro: 'TESTES', recurso: true, pergunta: 'O recurso de ensaio esta livre? ha fuga?', quem: 'Testes',
    nota: 'Um unico recurso, uma fila. Uma maquina reprovada segura todas as que esperam validacao.' },
  { code: 'EXPD', bloco: 'ensaio', nome: 'Expedicao', area: 'Expedicao', h: 1,
    icone: 'expedicao', pergunta: 'Nota emitida? entrada e saida registadas?', quem: 'Gestao',
    nota: 'Cada item da checklist de expedicao fica datado e ligado a nota.' },
  { code: 'NF', bloco: 'ensaio', nome: 'Emissao da nota fiscal', area: 'Fiscal', h: 1,
    icone: 'nf', pergunta: 'A nota foi emitida e registada?', quem: 'Fiscal',
    nota: 'O registo fecha a cadeia. A app regista; nao substitui o contabilista.' }
];

var ETAPA = {};
CADEIA.forEach(function (e) { ETAPA[e.code] = e; });

/* ==================================================================== *
 * 3. OS PRODUTOS — as seis figuras da anatomia 3D (docs/pitch/anatomia-3d.md)
 * ==================================================================== */
var CAMADAS = [
  { id: 'L0', nome: 'como se entrega' },
  { id: 'L1', nome: 'o que se desmonta' },
  { id: 'L2', nome: 'o que se comissiona' },
  { id: 'L3', nome: 'a peca de desgaste' }
];

var PRODUTOS = [
  { id: 'MOTOBOMBA', fig: 1, nome: 'Conjunto motobomba acoplado',
    spec: 'Conjunto de bombeamento acoplado sobre base metalica, com motor eletrico e conjunto hidraulico.',
    modelos: ['DEMO-SKID-BASE'], customizavel: true },
  { id: 'PAINEL', fig: 2, nome: 'Secao do painel de comando',
    spec: 'Secao do painel de comando: porta, dorso, canaletas e instrumentacao.',
    modelos: [], customizavel: false },
  { id: 'INCENDIO', fig: 3, nome: 'Conjunto de incendio',
    spec: 'Conjunto de incendio: bomba, rede de descarga e comando.',
    modelos: ['DEMO-SKID-INC'], customizavel: false },
  { id: 'PRESSURIZACAO', fig: 4, nome: 'Conjunto de pressurizacao',
    spec: 'Conjunto de pressurizacao Hydro MPC-F com 6 bombas CR 45-4.',
    modelos: ['DEMO-SKID-BST', 'DEMO-SKID-TRF'], customizavel: false },
  { id: 'V8', fig: 5, nome: 'Motor V8 de 7 litros',
    spec: 'Motor V8 de 7 litros (427 cu in), em corte de perfil.',
    modelos: ['DEMO-SKID-DOS'], customizavel: false },
  { id: 'ETA', fig: 6, nome: 'ETA compacta de 100 L/s',
    spec: 'ETA compacta de 100 L/s em 4 modulos de 25 L/s.',
    modelos: ['DEMO-SKID-REC'], customizavel: false }
];

/* Onde vivem as figuras 3D. No repositorio estao em
   docs/pitch/anatomia/shots/; no site publicado, em /anatomia/shots/ — a
   pasta que o manifesto publica ao lado das figuras do caderno. A app e a
   mesma nos dois sitios: o caminho resolve-se em runtime e a segunda
   hipotese entra quando a primeira falha (o proprio browser faz o pedido,
   sem fetch e sem rede). */
var SHOT_REPO = '../../docs/pitch/anatomia/shots/fig';
var SHOT_SITE = '../anatomia/shots/fig';
var SHOTS = ((location.pathname || '').indexOf('/prototypes/suprimentos/') >= 0)
  ? [SHOT_REPO, SHOT_SITE]
  : [SHOT_SITE, SHOT_REPO];

/* ==================================================================== *
 * 4. A CUSTOMIZACAO — o cenario do redireccionamento de orcamento      *
 * ==================================================================== */
var CUSTOMIZACAO = {
  produto: 'MOTOBOMBA',
  titulo: 'Motor com o dobro da potencia',
  pedido: 'O cliente exige 30 kW em vez dos 15 kW de catalogo.',
  efeito: 'A tubulacao de recalque, os mangotes e a alimentacao eletrica nao cobrem. O orcamento muda, a etapa eletrica ganha um ciclo e a entrega escorrega.',
  linhas: {
    'MAN-TUBO': { nova: 11, preco: 96 },
    'HID-VALVULA': { nova: 8, preco: 74 },
    'HID-MANGOTE': { nova: 4, preco: 180 },
    'ELE-CABO': { nova: 24, preco: 22 },
    'ELE-TERMINAL': { nova: 16, preco: 9 },
    'ELE-PRESSOSTATO': { nova: 4, preco: 74 },
    'ELE-MANOMETRO': { nova: 3, preco: 118 }
  },
  novas: [
    { sku: 'ELE-DISJUNTOR', nome: 'Disjuntor tripolar 40 A', qtd: 2, unit: 'un.', preco: 96 }
  ],
  horas: { HID: 2, ELET: 1.5 },
  camadas: [1, 3],
  motivo: 'Customizacao fora do orcamento aprovado — exige aprovacao do gestor e nova reserva de material.'
};

/* Precos sinteticos de demonstracao (R$ por unidade). */
var PRECOS = {
  'MAN-TUBO': 96, 'HID-VALVULA': 74, 'HID-MANGOTE': 180, 'ELE-CABO': 22,
  'ELE-TERMINAL': 9, 'ELE-PRESSOSTATO': 74, 'ELE-MANOMETRO': 118,
  'EST-BASE': 2450, 'EST-PERFIL': 58, 'MAN-CONEXAO': 46, 'HID-FLANGE': 88,
  'HID-PERFIL': 58, 'BOM-MOTOR': 1890, 'ELE-PAINEL': 1240, 'ELE-PRENSA': 22,
  'ACA-PROTECAO': 96, 'BOM-DIESEL': 8900, 'ELETRICA-BOMBA': 7400,
  'BOM-JOCKEY': 2150, 'BOM-FIXADOR': 14
};
var VALOR_HORA = 78;

/* ==================================================================== *
 * 5. O MOTOR — datas, cronograma, recurso de ensaio, KPIs               *
 * ==================================================================== */
var H_UTIL = 8;             /* horas uteis por dia */
var BASE = '2026-12-01';    /* inicio do cenario sintetico */
var REF = D.meta.reference_date;

function pData(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
function iData(d) {
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}
function diaUtil(d) { var w = d.getUTCDay(); return w !== 0 && w !== 6; }

/* Indice do dia util (fraccionario) de uma data ISO. */
function idxDia(iso) {
  var d = pData(BASE), alvo = pData(iso), n = 0;
  while (d < alvo) { d.setUTCDate(d.getUTCDate() + 1); if (diaUtil(d)) n++; }
  return n;
}
/* Data ISO a partir do indice do dia util (fraccionario). */
function dataDeIdx(idx) {
  var d = pData(BASE);
  var inteiro = Math.floor(idx), resto = idx - inteiro;
  while (inteiro > 0) { d.setUTCDate(d.getUTCDate() + 1); if (diaUtil(d)) inteiro--; }
  return iData(d);
}
function dtDeIdx(idx) { return dataDeIdx(idx) + ' ' + String(Math.round((idx % 1) * H_UTIL)).padStart(2, '0') + 'h'; }
/* Data ISO -> DD/MM/AAAA. Uma ordem sem data prometida (campo vazio no CSV)
   escreve "sem data" — nunca "undefined/undefined/". */
function fmtData(iso) {
  if (!iso) return 'sem data';
  var p = String(iso).split('-');
  if (p.length < 3) return 'sem data';
  return p[2] + '/' + p[1] + '/' + p[0];
}

function horasPorEtapa(codigo, custom) {
  var e = ETAPA[codigo];
  var h = e.h;
  if (codigo === 'BOMPAS') h = ROTEIRO_R2.BOMPAS; /* R2 */
  if (custom && CUSTOMIZACAO.horas[codigo]) h += CUSTOMIZACAO.horas[codigo];
  return h;
}

/* Cronograma de todas as OS: o recurso de ensaio e serializado. */
var CRONO = null;
/* Duas fontes de tempo, e sao coisas diferentes:
   - o TRABALHO: as horas de referencia do roteiro (apps/pcp/src/mockRouting.ts);
   - a ESPERA entre areas: NAO foi medida (docs/knowledge-base/diagramas.html,
     pontos E1 a E4, "por medir"). Aqui vale 2 dias uteis como premissa de
     demonstracao — e e o que torna a espera visivel no cronograma. */
var ESPERA_ADMIN = 1;
var ESPERA_AREA = 3;

/* Cronograma de todas as OS: o recurso de ensaio e um unico, com fila.
   O parametro bloqueio e o intervalo em que a bancada esta em reparo: enquanto
   dura, as OS que chegam param a porta e a espera delas passa a ter causa. */
function construirCronograma(bloqueio) {
  var ordens = D.orders.slice().sort(function (a, b) {
    return a.date_entered === b.date_entered ? a.order_id.localeCompare(b.order_id) : (a.date_entered < b.date_entered ? -1 : 1);
  });
  var recursoLivre = 0;
  var porOS = {};
  ordens.forEach(function (o) {
    var e = {};
    var put = function (code, ini, h, espera) {
      var dur = h / H_UTIL;
      e[code] = { inicio: ini, fim: ini + dur, horas: h, pronto: ini + dur + (espera || 0) };
      return e[code];
    };
    var travada = o.status === 'aguardando_material' || !o.kit_confirmed;

    put('OS', idxDia(o.date_entered), 1, ESPERA_ADMIN);
    put('ORC', e.OS.pronto, 2, ESPERA_ADMIN);
    put('OC', e.ORC.pronto, 1, ESPERA_ADMIN * 2);
    put('BAIXA', e.OC.pronto, 1, ESPERA_ADMIN);
    put('FIS', e.BAIXA.pronto, 1, ESPERA_ADMIN);

    if (travada) {
      /* O kit nao esta conferido: a OS trava na materia, nao ocupa o recurso
         de ensaio, e as etapas a jusante ficam sem data. */
      ['FIS','BASE','MAN','BOMPAS','HID','ELET','ACAB','ENSAIO','EXPD','NF'].forEach(function (code) {
        e[code] = { inicio: null, fim: null, pronto: null, horas: ETAPA[code].h, travada: true };
      });
      e.BAIXA.travada = true;
      porOS[o.order_id] = e;
      return;
    }

    put('BASE', e.FIS.pronto, 4, ESPERA_AREA);
    put('MAN', e.BASE.pronto, 4, ESPERA_AREA);
    put('BOMPAS', e.MAN.pronto, 4, ESPERA_AREA);
    put('HID', e.BOMPAS.pronto, 3, ESPERA_AREA);
    put('ELET', e.MAN.pronto, 2, 0);
    e.ELET.paralela = true;
    put('ACAB', Math.max(e.HID.pronto, e.ELET.fim), 1, ESPERA_ADMIN);
    var pronto = e.ACAB.pronto;
    var inicioEnsaio = Math.max(pronto, recursoLivre);
    if (bloqueio && pronto < bloqueio.fim && inicioEnsaio < bloqueio.fim) inicioEnsaio = bloqueio.fim;
    put('ENSAIO', inicioEnsaio, 3, 0);
    e.ENSAIO.espera = inicioEnsaio - pronto;
    recursoLivre = e.ENSAIO.fim;
    put('EXPD', e.ENSAIO.fim, 1, ESPERA_ADMIN);
    put('NF', e.EXPD.pronto, 1, 0);
    porOS[o.order_id] = e;
  });
  return { porOS: porOS, ref: idxDia(REF), recursoLivre: recursoLivre };
}

/* A etapa em que cada OS esta na data de referencia.
   Regra: a etapa atual e a PRIMEIRA que ainda nao foi entregue. A entrega de
   uma etapa e o fim do trabalho mais a passagem: a eletrica acaba antes da
   hidraulica, mas a OS so conta como entregue quando as duas convergem. */
function etapaDe(o, c) {
  var e = c.porOS[o.order_id];
  var ref = c.ref;
  var travada = o.status === 'aguardando_material' || !o.kit_confirmed;
  /* A etapa em que a OS esta a trabalhar: a que esta em curso. Havendo dois
     ramos em paralelo (hidraulica e eletrica), ganha a que comecou mais tarde. */
  var atual = 'NF', s = null, i, emCurso = null, maisTarde = -1;
  CADEIA.forEach(function (x) {
    var st = e[x.code];
    if (st && st.inicio !== null && st.inicio <= ref && ref < st.fim && st.inicio > maisTarde) { emCurso = x.code; maisTarde = st.inicio; }
  });
  if (emCurso) { atual = emCurso; s = e[emCurso]; }
  for (i = 0; i < CADEIA.length && !s; i++) {
    var st = e[CADEIA[i].code];
    var entregue = st && st.inicio !== null && st.pronto !== null && st.pronto <= ref;
    if (!entregue) { atual = CADEIA[i].code; s = st; break; }
  }
  if (!s) { atual = 'NF'; s = e.NF; }
  /* A OS ja passou o acabamento e esta a porta da bancada: a etapa e o ensaio. */
  var ens = e.ENSAIO;
  if (ens && ens.inicio !== null && e.ACAB.pronto !== null && e.ACAB.pronto <= ref && ens.inicio > ref) {
    atual = 'ENSAIO';
    s = ens;
  }
  if (travada) {
    /* A OS travou na materia: a etapa e a da materia, e o estado e bloqueado. */
    var ultima = 'OS';
    CADEIA.forEach(function (x) {
      var st2 = e[x.code];
      if (st2 && st2.inicio !== null && st2.inicio <= ref) ultima = x.code;
    });
    atual = ultima;
    s = e[ultima];
    return { etapa: atual, estado: 'bloqueado', s: s, e: e, causa: 'material em falta — o kit nao esta conferido' };
  }
  var estado = 'neutro';
  if (atual === 'ENSAIO') {
    if (s.inicio === null) estado = 'neutro';
    else if (ref < s.inicio) estado = 'espera';
    else if (ref < s.fim) estado = 'curso';
    else estado = 'feito';
  } else if (s.inicio !== null && s.inicio <= ref) {
    estado = ref < s.fim ? 'curso' : 'espera';
  }
  var causa = null;
  if (atual === 'ENSAIO' && estado === 'espera') {
    causa = ESTADO.recurso === 'reprovado' ? 'a bancada esta em reparo (fuga) — a fila para aqui' : 'aguarda a liberacao da bancada';
    if (ESTADO.recurso === 'reprovado') estado = 'bloqueado';
  }
  return { etapa: atual, estado: estado, s: s, e: e, causa: causa };
}

/* A OS esta em aberto enquanto a nota fiscal nao fechou. */
function emAberto(c, o) {
  var f = c.porOS[o.order_id].NF.fim;
  return f === null || f > c.ref;
}
function osAtivas(c) {
  return D.orders.filter(function (o) { return emAberto(c, o); });
}
/* A data prevista de fecho — "sem data" quando a OS esta travada. */
function previsao(c, o) {
  var f = c.porOS[o.order_id].NF.fim;
  return f === null ? 'sem data' : fmtData(dataDeIdx(f));
}

function kpis(c) {
  var ativas = osAtivas(c);
  var comData = ativas.filter(function (o) { return c.porOS[o.order_id].NF.fim !== null; });
  var noPrazo = comData.filter(function (o) { return dataDeIdx(c.porOS[o.order_id].NF.fim) <= o.due_date; });
  var menorMargem = null, margemDe = 0;
  comData.forEach(function (o) {
    var d = idxDia(o.due_date) - c.porOS[o.order_id].NF.fim;
    if (menorMargem === null || d < menorMargem) { menorMargem = d; margemDe = o.order_id; }
  });
  var travadas = ativas.length - comData.length;
  var esperaTotal = 0, esperaAgora = 0, esperaArea = 0, esperaAreaOS = 0;
  D.orders.forEach(function (o) {
    var e = c.porOS[o.order_id];
    var s = e.ENSAIO;
    if (s && s.espera !== undefined) {
      esperaTotal += s.espera * H_UTIL;
      if (e.ACAB.pronto !== null && e.ACAB.pronto <= c.ref && s.inicio > c.ref) esperaAgora += s.espera * H_UTIL;
    }
    if (e.NF.fim !== null) {
      CADEIA.forEach(function (x) {
        var st = e[x.code];
        if (st && st.pronto !== null && st.fim !== null) esperaArea += (st.pronto - st.fim) * H_UTIL;
      });
      esperaAreaOS++;
    }
  });
  var ocupado = 0;
  D.orders.forEach(function (o) {
    var s = c.porOS[o.order_id].ENSAIO;
    if (s && s.fim !== null) ocupado += s.horas;
  });
  var horizonte = Math.max(1, c.recursoLivre - c.ref + 20);
  var insumoFalta = D.materials.filter(function (m) {
    return m.criticidade === 'critica' && m.estoque_atual < m.consumo_por_skid;
  });
  var valorEmJogo = ativas.reduce(function (s, o) { return s + o.valor_estimado_brl; }, 0);
  var naoConf = D.timesheets.filter(function (t) { return t.status === 'retrabalho'; }).length;
  var itensTotal = 0, itensFeitos = 0;
  ativas.forEach(function (o) {
    var itens = checklistDe(o, c);
    itensTotal += itens.length;
    itensFeitos += itens.filter(function (i) { return i.feito; }).length;
  });
  return {
    ativas: ativas.length,
    concluidas: D.orders.length - ativas.length,
    travadas: travadas,
    noPrazo: comData.length ? Math.round((noPrazo.length / comData.length) * 100) : 0,
    emAtraso: comData.length - noPrazo.length,
    menorMargem: menorMargem === null ? 0 : Math.round(menorMargem),
    margemDe: margemDe,
    esperaTotal: esperaTotal,
    esperaAgora: esperaAgora,
    esperaMedia: esperaAreaOS ? Math.round(esperaArea / esperaAreaOS) : 0,
    ocupacao: Math.round((ocupado / (horizonte * H_UTIL)) * 100),
    insumoFalta: insumoFalta.length,
    valorEmJogo: valorEmJogo,
    naoConf: naoConf,
    checklist: itensTotal ? Math.round((itensFeitos / itensTotal) * 100) : 0
  };
}

/* A fila do recurso de ensaio: quem esta a ser ensaiado e quem espera.
   "Chegou a bancada" e o fim do acabamento: a partir dai a OS depende
   exclusivamente da bancada — e por isso que a paragem do recurso a prende. */
function filaEnsaio(c) {
  var fila = D.orders.filter(function (o) {
    var e = c.porOS[o.order_id];
    return e.ENSAIO.fim !== null && e.ENSAIO.fim > c.ref && e.ACAB.pronto !== null && e.ACAB.pronto <= c.ref;
  }).map(function (o) {
    var e = c.porOS[o.order_id], s = e.ENSAIO;
    return { os: o, inicio: s.inicio, fim: s.fim, chegou: e.ACAB.pronto, espera: s.espera || 0 };
  }).sort(function (a, b) { return a.inicio - b.inicio; });
  return fila.map(function (f) {
    var estado, motivo = '';
    if (f.inicio <= c.ref && c.ref < f.fim) { estado = 'curso'; motivo = 'em ensaio na bancada'; }
    else if (ESTADO.recurso === 'reprovado') { estado = 'bloqueado'; motivo = 'preso: a bancada esta em reparo (fuga)'; }
    else if (f.espera > 0.001) { estado = 'espera'; motivo = 'aguarda o recurso — ' + (f.espera * H_UTIL).toFixed(1) + ' h em fila'; }
    else { estado = 'neutro'; motivo = 'a entrar na bancada'; }
    return { os: f.os, estado: estado, motivo: motivo, espera: f.espera, inicio: f.inicio, fim: f.fim };
  });
}

/* O checklist da OS: uma linha por material reservado e uma por conferencia. */
function checklistDe(o, c) {
  var itens = [];
  var e = c.porOS[o.order_id];
  CADEIA.forEach(function (et) {
    var r = et.roteiro ? ROTEIRO[et.roteiro] : null;
    if (!r) return;
    r.materiais.forEach(function (m) {
      var s = e[et.code];
      var reservado = s.inicio <= c.ref;
      var feito = s.fim <= c.ref;
      itens.push({
        etapa: et.code, tipo: 'material', sku: m.code, nome: m.nome,
        qtd: m.qtd, unit: m.unit, reservado: reservado, feito: feito,
        quem: reservado ? 'DEMO-OPERADOR-' + (1 + (m.code.length % 5)) : null,
        quando: reservado ? dataDeIdx(s.inicio) : null
      });
    });
    r.checklist.forEach(function (t) {
      var s = e[et.code];
      itens.push({
        etapa: et.code, tipo: 'conferencia', texto: t,
        reservado: s.inicio <= c.ref, feito: s.fim <= c.ref,
        quem: s.inicio <= c.ref ? 'DEMO-OPERADOR-' + (1 + (et.code.length % 5)) : null,
        quando: s.inicio <= c.ref ? dataDeIdx(s.inicio) : null
      });
    });
  });
  return itens;
}

/* ==================================================================== *
 * 6. O ESTADO                                                            *
 * ==================================================================== */
var ESTADO = {
  vista: 'inicio',
  etapa: 'OS',
  lente: 'carga',
  folha: null,
  filtroEtapa: null,
  os: null,
  produto: null,
  camada: 0,
  custom: false,
  recurso: 'livre',
  historico: []
};

function anunciar(msg) {
  var el = document.getElementById('anuncio');
  el.textContent = msg;
  el.setAttribute('data-visivel', '1');
  clearTimeout(ESTADO._t);
  ESTADO._t = setTimeout(function () { el.removeAttribute('data-visivel'); }, 2600);
}

function registar(texto) {
  ESTADO.historico.unshift({ quando: fmtData(REF), texto: texto });
  if (ESTADO.historico.length > 40) ESTADO.historico.pop();
}

/* ==================================================================== *
 * 7. AS VISTAS                                                           *
 * ==================================================================== */
var conteudo = document.getElementById('conteudo');
var folha = document.getElementById('folha');

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function rot(n, d) { return (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d).replace('.', ','); }
function brl(n) { return 'R$ ' + Math.round(n).toLocaleString('pt-BR'); }

function cabecalhoBloco(titulo, nota) {
  return '<div class="bloco-titulo"><h2>' + esc(titulo) + '</h2>' + (nota ? '<span>' + esc(nota) + '</span>' : '') + '</div>';
}

/* ------------------------------------------------- 7.1 o infografico */
/* O infografico: a cadeia como um mapa vivo, lida por tres lentes. Nao e uma
   tabela de numeros — e a mesma cadeia vista de tres maneiras: quantas ordens
   estao em cada etapa agora, em que estado essas ordens estao, e quantas horas
   de referencia a etapa consome. Tocar num no abre o painel da etapa. */
var LENTES = [
  { id: 'carga', nome: 'Carga', nota: 'quantas ordens estao em cada etapa agora' },
  { id: 'fila', nome: 'Fila', nota: 'em que estado estao essas ordens' },
  { id: 'horas', nome: 'Horas', nota: 'horas de referencia de cada etapa' }
];

var CORES_ESTADO = {
  feito: 'var(--ok)', curso: 'var(--laranja)', espera: 'var(--aviso)',
  bloqueado: 'var(--perigo)', neutro: 'var(--marfim-3)'
};
var NOMES_ESTADO = {
  feito: 'concluidas', curso: 'em curso', espera: 'a espera',
  bloqueado: 'travadas', neutro: 'a entrar'
};

/* As ordens abertas que estao em cada etapa, e o estado de cada uma. */
function osNaEtapa(c, code) {
  var estados = { feito: 0, curso: 0, espera: 0, bloqueado: 0, neutro: 0 };
  var total = 0;
  D.orders.forEach(function (o) {
    if (!emAberto(c, o)) return;
    var st = etapaDe(o, c);
    if (st.etapa !== code) return;
    total += 1;
    estados[st.estado] = (estados[st.estado] || 0) + 1;
  });
  return { total: total, estados: estados };
}

/* A etiqueta do no na lente de fila: o estado que manda, escrito por
   extenso. Uma etapa sem ordens esta livre — e isso tambem se diz. */
function resumoFila(d) {
  if (!d.total) return 'livre';
  var ordem = ['bloqueado', 'curso', 'espera', 'neutro', 'feito'];
  for (var i = 0; i < ordem.length; i++) {
    if (d.estados[ordem[i]]) return d.estados[ordem[i]] + ' ' + NOMES_ESTADO[ordem[i]];
  }
  return d.total + ' OS';
}

/* A mini-barra de cada no — muda com a lente. */
function miniGraf(c, code, maxCarga) {
  var e = ETAPA[code];
  var d = osNaEtapa(c, code);
  if (ESTADO.lente === 'horas') {
    var p = Math.min(100, Math.round((e.h / 4) * 100));
    return '<span class="mini mini--h"><span class="mini__p" style="width:' + p + '%;background:var(--cor-bloco)"></span></span>' +
      '<span class="no__unid">' + rot(e.h, 1) + ' h</span>';
  }
  if (ESTADO.lente === 'fila') {
    var chaves = ['feito', 'curso', 'espera', 'bloqueado', 'neutro'];
    var html = '<span class="mini mini--pilha">';
    chaves.forEach(function (k) {
      if (!d.estados[k]) return;
      html += '<span class="mini__p" style="width:' + rot((d.estados[k] / (d.total || 1)) * 100, 1) + '%;background:' + CORES_ESTADO[k] + '"></span>';
    });
    html += '</span><span class="no__unid">' + resumoFila(d) + '</span>';
    return html;
  }
  var w = maxCarga ? Math.round((d.total / maxCarga) * 100) : 0;
  return '<span class="mini"><span class="mini__p" style="width:' + w + '%;background:var(--cor-bloco)"></span></span>' +
    '<span class="no__unid">' + d.total + ' OS</span>';
}

function renderInfografico(c) {
  var ativas = osAtivas(c);
  var cargas = CADEIA.map(function (e) { return osNaEtapa(c, e.code).total; });
  var maxCarga = Math.max.apply(null, cargas.concat([1]));
  var html = '<section class="infog" aria-label="Infografico da cadeia de valor">';
  html += '<header class="infog__topo"><div><h2 class="infog__titulo">Cadeia de valor</h2>';
  html += '<p class="infog__sub">' + ativas.length + ' OS em aberto · 14 etapas · ref. ' + fmtData(REF) + '</p></div>';
  html += '<button class="infog__abrir" data-acao="ver-os">Ver todas</button></header>';
  html += '<div class="subtabs" role="tablist" aria-label="Lente do infografico">';
  LENTES.forEach(function (l) {
    html += '<button class="subtab" role="tab" aria-selected="' + (ESTADO.lente === l.id) + '" data-lente="' + l.id + '">' + esc(l.nome) + '</button>';
  });
  html += '</div>';
  var lente = LENTES.filter(function (l) { return l.id === ESTADO.lente; })[0];
  html += '<p class="infog__nota">' + esc(lente.nota) + ' · toca num no para abrir a etapa.</p>';

  BLOCOS.forEach(function (b) {
    var etapas = CADEIA.filter(function (e) { return e.bloco === b.id; });
    var noBloco = 0;
    etapas.forEach(function (e) { noBloco += osNaEtapa(c, e.code).total; });
    html += '<section class="bloco-infog" style="--cor-bloco:' + b.cor + '">';
    html += '<header class="bloco-infog__topo"><span class="bloco-infog__nome">' + esc(b.nome) + '</span>';
    html += '<span class="bloco-infog__conta">' + noBloco + '</span></header>';
    html += '<ol class="fluxo">';
    etapas.forEach(function (e) {
      var d = osNaEtapa(c, e.code);
      var cls = 'no' + (d.total === 0 ? ' no--vazia' : '') + (ESTADO.etapa === e.code ? ' no--ativa' : '');
      html += '<li class="fluxo__no"><button class="' + cls + '" data-etapa="' + e.code + '" aria-label="' + esc(e.nome) + ' — ' + d.total + ' ordens em aberto">';
      html += '<span class="no__code">' + esc(e.code) + '</span>';
      html += '<span class="no__nome">' + esc(e.nome) + '</span>';
      html += miniGraf(c, e.code, maxCarga);
      if (e.paralela) html += '<span class="no__par" title="Corre em paralelo com a outra sala" aria-hidden="true">' +
        '<svg viewBox="0 0 12 12"><rect x="1.6" y="1" width="2.6" height="10" rx="1.3"/><rect x="7.8" y="1" width="2.6" height="10" rx="1.3"/></svg></span>';
      html += '</button></li>';
    });
    html += '</ol></section>';
  });

  html += '<div class="infog__legenda">';
  if (ESTADO.lente === 'fila') {
    ['feito', 'curso', 'espera', 'bloqueado'].forEach(function (k) {
      html += '<span class="legenda-item"><i style="--cor:' + CORES_ESTADO[k] + '"></i>' + NOMES_ESTADO[k] + '</span>';
    });
  } else if (ESTADO.lente === 'horas') {
    html += '<span class="legenda-item"><i style="--cor:var(--laranja)"></i>hidraulica e eletrica correm em paralelo — salas diferentes, convergem no acabamento</span>';
  } else {
    BLOCOS.forEach(function (b) {
      html += '<span class="legenda-item"><i style="--cor:' + b.cor + '"></i>' + esc(b.nome) + '</span>';
    });
  }
  html += '</div></section>';
  return html;
}

/* ------------------------------------------------------ 7.2 painel KPI */
/* Os numeros nao sao uma parede de algarismos: cada um vira um desenho. O
   que se ve primeiro e a forma — a carga, a fila, o compromisso — e o numero
   exato fica escrito na legenda do desenho. */
var GFX = window.GRAFICOS || {};
function gfx(nome, o) {
  if (GFX[nome]) {
    try { return GFX[nome](o); } catch (e) { /* cai no desenho simples */ }
  }
  return graficoSimples(nome, o);
}
/* Desenho minimo para quando o ficheiro de graficos nao carrega: a app nunca
   fica sem informacao por causa de um desenho. */
function graficoSimples(nome, o) {
  if (nome === 'pilha' && o.partes) {
    var h = '<span class="pilha-simples">';
    o.partes.forEach(function (p) {
      if (!p.valor) return;
      h += '<span class="pilha-simples__p" style="width:' + rot((p.valor / (o.total || 1)) * 100, 1) + '%;background:' + p.cor + '"></span>';
    });
    return h + '</span>';
  }
  if (nome === 'donut' || nome === 'anel') {
    return '<span class="anel-simples" style="--pct:' + (o.valor || 0) + '%;--cor:' + (o.cor || 'var(--info)') + '"><span>' + esc(o.rotulo || '') + '</span></span>';
  }
  return '';
}

/* Onde esta o valor em jogo: por bloco da cadeia. */
function valorPorBloco(c) {
  var r = { comercial: 0, fabrica: 0, ensaio: 0 };
  osAtivas(c).forEach(function (o) {
    var st = etapaDe(o, c);
    var e = ETAPA[st.etapa];
    if (e && r[e.bloco] !== undefined) r[e.bloco] += o.valor_estimado_brl;
  });
  return r;
}

function renderPulso(c) {
  var k = kpis(c);
  var fila = filaEnsaio(c);
  var esperaFila = fila.filter(function (f) { return f.estado === 'espera'; }).length;
  var comData = k.ativas - k.travadas;
  var vb = valorPorBloco(c);
  var totalValor = vb.comercial + vb.fabrica + vb.ensaio;

  var html = '<section class="pulso" aria-label="Pulso da operacao">';

  /* 1 — compromisso com o cliente: medidor circular */
  html += '<article class="medidor">';
  html += '<div class="medidor__gfx">' + gfx('donut', {
    valor: k.noPrazo, cor: k.noPrazo >= 80 ? 'var(--ok)' : 'var(--aviso)',
    tamanho: 84, espessura: 9, rotulo: k.noPrazo + '%',
    descricao: 'Compromisso em dia: ' + k.noPrazo + ' por cento das ordens com nota fechada'
  }) + '</div>';
  html += '<div class="medidor__txt"><h3>Compromisso em dia</h3>';
  html += '<p>' + (comData - k.emAtraso) + ' de ' + comData + ' ordens com nota fechada antes da data prometida</p>';
  html += '<span class="medidor__nota">' + k.emAtraso + ' em atraso · menor margem ' + k.menorMargem + ' d (' + esc(k.margemDe) + ')</span></div>';
  html += '<button class="medidor__acao" data-acao="ver-os">Ver ordens</button></article>';

  /* 2 — a bancada: ocupacao e estado do recurso partilhado */
  var emEnsaio = fila.some(function (f) { return f.estado === 'curso'; });
  var estadoRecurso = ESTADO.recurso === 'reprovado' ? 'em reparo' : (emEnsaio ? 'a ensaiar' : 'disponivel');
  html += '<article class="medidor">';
  html += '<div class="medidor__gfx">' + gfx('donut', {
    valor: k.ocupacao, cor: ESTADO.recurso === 'reprovado' ? 'var(--perigo)' : 'var(--info)',
    tamanho: 84, espessura: 9, rotulo: k.ocupacao + '%',
    descricao: 'Ocupacao do recurso de ensaio: ' + k.ocupacao + ' por cento'
  }) + '</div>';
  html += '<div class="medidor__txt"><h3>Bancada de ensaio</h3>';
  html += '<p>Recurso unico, fila unica · <b>' + estadoRecurso + '</b></p>';
  html += '<span class="medidor__nota">' + esperaFila + ' a aguardar validacao · ' + rot(k.esperaTotal, 1) + ' h de espera acumulada</span></div>';
  html += '<button class="medidor__acao" data-etapa="ENSAIO">Abrir etapa</button></article>';

  /* 3 — o valor em jogo e onde esta */
  html += '<article class="medidor medidor--largo">';
  html += '<div class="medidor__txt medidor__txt--topo"><h3>Valor em jogo</h3>';
  html += '<p>' + brl(totalValor) + ' em ' + k.ativas + ' ordens abertas</p></div>';
  html += '<div class="medidor__barra">' + gfx('pilha', {
    partes: BLOCOS.map(function (b) { return { valor: vb[b.id], cor: b.cor }; }),
    total: totalValor, altura: 12,
    descricao: 'Valor em jogo por bloco da cadeia'
  }) + '</div>';
  html += '<ul class="medidor__legenda">';
  BLOCOS.forEach(function (b) {
    html += '<li><i style="--cor:' + b.cor + '"></i>' + esc(b.nome) + '<b>' + brl(vb[b.id]) + '</b></li>';
  });
  html += '</ul></article>';

  /* as fichas: o que pede acao, em vez de mais um numero solto */
  html += '<div class="fichas">';
  html += '<button class="ficha ' + (k.insumoFalta ? 'ficha--perigo' : 'ficha--ok') + '" data-acao="ver-os">' +
    '<b>' + k.insumoFalta + '</b><span>insumos criticos em falta</span></button>';
  html += '<button class="ficha ' + (k.naoConf ? 'ficha--perigo' : 'ficha--ok') + '" data-acao="ver-os">' +
    '<b>' + k.naoConf + '</b><span>nao conformidades</span></button>';
  html += '<button class="ficha ' + (k.checklist >= 70 ? 'ficha--ok' : 'ficha--aviso') + '" data-acao="ver-os">' +
    '<b>' + k.checklist + '%</b><span>checklist conferido</span></button>';
  html += '<button class="ficha ficha--info" data-acao="espera">' +
    '<b>' + k.esperaMedia + ' h</b><span>espera entre areas (E1 a E4)</span></button>';
  html += '</div></section>';
  return html;
}

/* -------------------------------------------------- 7.3 a fila do recurso */
/* A fila da bancada como uma tira: cada ordem e um bloco, o tracejado e a
   espera. A acao de fuga fica a um toque — e e a que trava todas as outras. */
function renderRecurso(c) {
  var fila = filaEnsaio(c);
  var emEnsaio = fila.some(function (f) { return f.estado === 'curso'; });
  var html = '<section class="recurso' + (ESTADO.recurso === 'reprovado' ? ' recurso--parado' : '') + '" aria-label="Recurso de ensaio: fila unica">';
  html += '<header class="recurso__topo"><div><h2 class="recurso__titulo">Bancada de ensaio</h2>';
  html += '<p class="recurso__sub">Um recurso, uma fila. Se a maquina para, todas as ordens que esperam validacao param com ela.</p></div>';
  html += ESTADO.recurso === 'reprovado' ? '<span class="estado estado--bloqueado">em reparo</span>'
    : (emEnsaio ? '<span class="estado estado--curso">a ensaiar</span>' : '<span class="estado estado--feito">disponivel</span>');
  html += '</header>';

  html += '<div class="fila">';
  if (!fila.length) {
    html += '<p class="nota">Nenhuma ordem a espera do recurso na data de referencia.</p>';
  }
  fila.slice(0, 8).forEach(function (f) {
    var cor = f.estado === 'curso' ? 'var(--laranja)' : (f.estado === 'espera' ? 'var(--aviso)'
      : (f.estado === 'bloqueado' ? 'var(--perigo)' : 'var(--marfim-3)'));
    var esperaH = f.espera * H_UTIL;
    html += '<div class="slot" style="--cor:' + cor + '">';
    html += '<div class="slot__id">' + esc(f.os.order_id) + '</div>';
    html += '<div class="slot__barra"><span style="width:' + Math.min(100, Math.round((esperaH / 24) * 100)) + '%"></span></div>';
    html += '<div class="slot__estado">' + (f.estado === 'curso' ? 'em ensaio' : (f.estado === 'espera' ? rot(esperaH, 1) + ' h a espera' : (f.estado === 'bloqueado' ? 'preso' : 'a entrar'))) + '</div>';
    html += '</div>';
  });
  html += '</div>';

  var aSeguir = D.orders.filter(function (o) {
    var ac = c.porOS[o.order_id].ACAB, en = c.porOS[o.order_id].ENSAIO;
    return en && en.fim !== null && ac.pronto !== null && ac.pronto > c.ref;
  }).length;
  html += '<p class="nota">' + aSeguir + ' ordens chegam a bancada nos proximos dias. A fila so cresce quando o recurso para — e o que a acao de fuga mostra.</p>';

  if (ESTADO.recurso === 'livre') {
    html += '<button class="btn btn--perigo btn--largo" data-acao="reprovar">Marcar fuga no ensaio</button>';
    html += '<p class="nota nota--acao">A maquina em ensaio falha: todas as ordens que esperam validacao ficam presas.</p>';
  } else {
    html += '<button class="btn btn--primario btn--largo" data-acao="liberar">Liberar o recurso</button>';
    html += '<p class="nota nota--acao">O recurso esta em reparo. A fila para de avancar — e o bloqueio fica escrito.</p>';
  }
  html += '</section>';
  return html;
}

/* ------------------------------------------------- 7.4 as abas de etapa */
function renderEtapas(c) {
  var html = '<div class="abas" role="tablist" aria-label="Etapas da cadeia">';
  CADEIA.forEach(function (e) {
    var n = D.orders.filter(function (o) { return etapaDe(o, c).etapa === e.code; }).length;
    var sel = ESTADO.etapa === e.code;
    html += '<button class="aba' + (n && sel && e.recurso ? ' aba--alerta' : '') + '" role="tab" aria-selected="' + sel + '" data-etapa="' + e.code + '">';
    html += esc(e.code) + ' <span class="aba__conta">' + n + '</span></button>';
  });
  html += '</div>';
  html += '<div role="tabpanel" aria-label="' + esc(ETAPA[ESTADO.etapa].nome) + '">';
  html += renderPainelEtapa(c, ESTADO.etapa);
  html += '</div>';
  return html;
}

function renderPainelEtapa(c, code) {
  var e = ETAPA[code];
  var lista = D.orders.filter(function (o) { return etapaDe(o, c).etapa === code; });
  var html = '<article class="cartao">';
  html += '<div class="cartao__cabecalho"><div><div class="cartao__titulo">' + esc(e.nome) + '</div>';
  html += '<div class="cartao__meta">' + esc(e.area) + ' · ' + rot(e.h, 1) + ' h de referencia' +
    (code === 'BOMPAS' ? ' · R2: ' + rot(ROTEIRO_R2.BOMPAS, 1) + ' h' : '') + '</div></div>';
  html += '<span class="estado estado--' + (e.recurso ? 'curso' : 'neutro') + '">' + esc(e.quem) + '</span></div>';
  html += '<p class="nota" style="margin-top:8px"><b style="color:var(--marfim-2)">Pergunta:</b> ' + esc(e.pergunta) + '</p>';
  html += '<p class="nota">' + esc(e.nota) + '</p>';
  if (e.roteiro && ROTEIRO[e.roteiro]) {
    html += '<p class="nota" style="margin-top:6px"><b style="color:var(--marfim-2)">Passagem:</b> ' + esc(ROTEIRO[e.roteiro].handoff) + '</p>';
  }
  html += '</article>';
  if (!lista.length) {
    html += '<div class="orfao"><h3>Nenhuma OS nesta etapa</h3><p class="nota">As ordens que passam por aqui aparecem no painel.</p></div>';
    return html;
  }
  html += '<div class="os-lista">';
  lista.slice(0, 8).forEach(function (o) {
    var st = etapaDe(o, c);
    html += cartaoOS(o, st, c);
  });
  html += '</div>';
  return html;
}

function cartaoOS(o, st, c) {
  var cor = st.estado === 'feito' ? 'var(--ok)' : st.estado === 'curso' ? 'var(--laranja)'
    : st.estado === 'espera' ? 'var(--aviso)' : st.estado === 'bloqueado' ? 'var(--perigo)' : 'var(--marfim-3)';
  var html = '<button class="os" style="--cor:' + cor + '" data-os="' + esc(o.order_id) + '">';
  html += '<div class="os__linha1"><span class="os__id">' + esc(o.order_id) + '</span>';
  html += '<span class="estado estado--' + st.estado + '">' + esc(o.priority) + '</span></div>';
  html += '<div class="os__eq">' + esc(o.equipment) + ' · ' + esc(o.cliente) + '</div>';
  html += '<div class="os__linha2">';
  html += '<span><b>etapa</b> ' + esc(st.etapa) + (st.causa ? ' — ' + esc(st.causa) : '') + '</span>';
  html += '<span><b>entrega</b> ' + fmtData(o.due_date) + '</span>';
  html += '<span><b>prevista</b> ' + previsao(c, o) + '</span>';
  html += '</div></button>';
  return html;
}

/* -------------------------------------------------------- 7.5 vista OS */
function renderVistaOS(c) {
  var ativas = osAtivas(c).sort(function (a, b) {
    var fa = c.porOS[a.order_id].NF.fim, fb = c.porOS[b.order_id].NF.fim;
    if (fa === null) return 1;
    if (fb === null) return -1;
    return fa === fb ? 0 : (fa < fb ? -1 : 1);
  });
  if (ESTADO.filtroEtapa) {
    ativas = ativas.filter(function (o) { return etapaDe(o, c).etapa === ESTADO.filtroEtapa; });
  }
  var html = '';
  if (ESTADO.filtroEtapa) {
    var nomeEtapa = (ETAPA[ESTADO.filtroEtapa] || {}).nome || '';
    html += '<div class="filtro"><span>Etapa ' + esc(ESTADO.filtroEtapa) + ' · ' + esc(nomeEtapa) + '</span>' +
      '<button class="filtro__x" data-acao="limpar-filtro" aria-label="Limpar o filtro de etapa">×</button></div>';
  }
  html += cabecalhoBloco('Ordens de servico', ativas.length + ' em aberto');
  html += '<div class="nota" style="margin-bottom:8px">Ordenadas pela data estimada de fecho. O que o cliente mede e a data de entrega: e a que esta a ser prometida.</div>';
  html += '<div class="os-lista">';
  ativas.forEach(function (o) { html += cartaoOS(o, etapaDe(o, c), c); });
  html += '</div>';
  html += renderRodape();
  return html;
}

/* ------------------------------------------------------ 7.6 vista produtos */
function renderProdutos(c) {
  var html = cabecalhoBloco('Indice de produtos', 'o 3D e o indice');
  html += '<div class="nota" style="margin-bottom:8px">Cada produto abre o seu detalhamento: as quatro camadas da figura isometrica, as OS vivas daquele modelo e o atalho para o checklist.</div>';
  html += '<div class="produtos">';
  PRODUTOS.forEach(function (p) {
    var n = p.modelos.length ? D.orders.filter(function (o) { return p.modelos.indexOf(o.modelo) > -1; }).length : 0;
    html += '<button class="produto" data-produto="' + esc(p.id) + '">';
    html += '<img class="js-img" src="' + SHOTS[0] + p.fig + '-l0.png" data-shot="' + p.fig + '-l0.png" alt="' + esc(p.nome) + ' — camada L0" loading="lazy">';
    html += '<div class="produto__nome">' + esc(p.nome) + '</div>';
    html += '<div class="produto__meta">' + n + ' OS no modelo</div>';
    html += '</button>';
  });
  html += '</div>';
  html += renderRodape();
  return html;
}

/* ----------------------------------------------------- 7.7 vista cronograma */
/* O cronograma: uma trilha por OS, com o trabalho em barra e a espera a
   tracejado. A espera entre areas e o que o repositorio ainda nao mediu — e o
   que este grafico torna visivel. */
function renderCronograma(c) {
  var lista = osAtivas(c).sort(function (a, b) {
    var fa = c.porOS[a.order_id].NF.fim, fb = c.porOS[b.order_id].NF.fim;
    if (fa === null) return 1;
    if (fb === null) return -1;
    return fa === fb ? 0 : (fa < fb ? -1 : 1);
  }).slice(0, 14);
  var comFim = lista.filter(function (o) { return c.porOS[o.order_id].NF.fim !== null; });
  var ini = Math.min.apply(null, lista.map(function (o) { return c.porOS[o.order_id].OS.inicio; }));
  var fim = Math.max.apply(null, comFim.map(function (o) { return c.porOS[o.order_id].NF.fim; }));
  var total = Math.max(1, Math.ceil(fim - ini));
  var L = 56; /* px por dia util */
  var px = function (d) { return Math.round((d - ini) * L); };

  var html = cabecalhoBloco('Cronograma de execucao', total + ' dias uteis · ' + lista.length + ' OS');
  html += '<div class="nota" style="margin-bottom:8px">Cada barra e uma etapa. O tracejado e a <b>espera</b>: entre areas e a passagem que o repositorio ainda nao mediu, e a fila da bancada quando o recurso para. A linha clara e a data prometida ao cliente; a azul, o dia de referencia.</div>';
  html += '<div class="gantt"><table class="gantt__tabela"><thead><tr><th class="gantt__os">OS</th><th class="gantt__datas" style="width:' + (total * L) + 'px">';
  for (var i = 0; i <= total; i += 2) {
    var d = dataDeIdx(ini + i);
    html += '<span class="gantt__data" style="left:' + px(ini + i) + 'px">' + d.slice(8) + '/' + d.slice(5, 7) + '</span>';
  }
  html += '</th></tr></thead><tbody>';

  lista.forEach(function (o) {
    var e = c.porOS[o.order_id];
    var st = etapaDe(o, c);
    html += '<tr class="gantt__linha"><td class="gantt__os">' + esc(o.order_id) + '<small>' + esc(o.equipment) + '</small>';
    html += '<em class="gantt__selo gantt__selo--' + st.estado + '">' + esc(st.etapa) + '</em></td>';
    html += '<td class="gantt__trilho" style="width:' + (total * L) + 'px;--dia:' + L + 'px">';
    CADEIA.forEach(function (et) {
      var s = e[et.code];
      if (!s || s.inicio === null || s.fim === null) return;
      var cor = BLOCOS.filter(function (b) { return b.id === et.bloco; })[0].cor;
      var larg = Math.max(4, (s.fim - s.inicio) * L);
      html += '<span class="gantt__barra" title="' + esc(et.nome) + ' — ' + rot(s.horas, 1) + ' h" style="left:' + px(s.inicio) + 'px;width:' + larg + 'px;--cor:' + cor + '"></span>';
      /* a espera: da saida do trabalho ate a passagem */
      if (s.pronto !== null && s.pronto - s.fim > 0.001) {
        var lw = Math.max(3, (s.pronto - s.fim) * L);
        html += '<span class="gantt__barra gantt__barra--espera" title="Espera: ' + esc(et.nome) + ' ate a passagem" style="left:' + px(s.fim) + 'px;width:' + lw + 'px"></span>';
      }
    });
    /* A data prometida so existe quando o cliente a tem. Uma OS travada nao
       tem promessa: sem marca, sem data inventada no primeiro dia do plano. */
    if (o.due_date) {
      var diaPrometida = idxDia(o.due_date);
      if (diaPrometida >= ini && diaPrometida <= fim) {
        html += '<span class="gantt__prometida" title="Data prometida ao cliente: ' + fmtData(o.due_date) + '" style="left:' + px(diaPrometida) + 'px"></span>';
      }
    }
    html += '<span class="gantt__hoje" title="Dia de referencia" style="left:' + px(c.ref) + 'px"></span>';
    html += '</td></tr>';
  });
  html += '</tbody></table></div>';
  html += '<div class="gantt__legenda">';
  BLOCOS.forEach(function (b) {
    html += '<span class="legenda-item"><i style="--cor:' + b.cor + '"></i>' + esc(b.nome) + '</span>';
  });
  html += '<span class="legenda-item"><i class="hach" style="--cor:var(--aviso)"></i>espera (entre areas e pela bancada)</span>';
  html += '<span class="legenda-item"><i style="--cor:var(--marfim)"></i>data prometida</span>';
  html += '<span class="legenda-item"><i style="--cor:var(--info)"></i>dia de referencia</span>';
  html += '</div>';
  html += renderRodape();
  return html;
}

function renderRodape() {
  return '<div class="rodape"><b>Dados sinteticos · DEMO</b><br>' +
    'Fontes: docs/datasets/*.csv (ordens, materiais, tempos, capacidade, instalacoes) · ' +
    'apps/pcp/src/mockRouting.ts (roteiro R1/R2) · docs/knowledge-base/ciclo-os-logica.md (os sete portoes) · ' +
    'docs/pitch/anatomia-3d.md (as seis figuras).<br>' +
    'Metodo e verificavel; os numeros sao premissa de demonstracao. A app nao emite nota fiscal e nao fala com o ERP: ' +
    'o registo e autonomo.<br>Protopa offline: sem rede, sem CDN, sem <code>localStorage</code>.</div>';
}

/* ======================================================== 8. AS FOLHAS === */

/* ------------------------------------------------------ 8.1 folha da OS */
function abrirOS(id) {
  ESTADO.os = id;
  ESTADO.folha = 'os';
  ESTADO.custom = false;
  renderizarFolha();
}

function renderFolhaOS(c) {
  var o = D.orders.filter(function (x) { return x.order_id === ESTADO.os; })[0];
  if (!o) return '';
  var st = etapaDe(o, c);
  var e = c.porOS[o.order_id];
  var html = cabecalhoFolha(o.order_id + ' · ' + o.equipment);
  html += '<div class="cartao"><div class="cartao__cabecalho"><div>';
  html += '<div class="cartao__titulo">' + esc(o.cliente) + '</div>';
  html += '<div class="cartao__meta">' + esc(o.modelo) + ' · ' + esc(o.priority) + ' · ' + rot(o.hours, 1) + ' h de esforco</div></div>';
  html += '<span class="estado estado--' + st.estado + '">' + esc(st.etapa) + '</span></div>';
  html += '<dl style="margin:10px 0 0">';
  html += linhaDados('Data de entrega prometida', fmtData(o.due_date));
  html += linhaDados('Fecho estimado', e.NF.fim === null ? 'sem data' : fmtData(dataDeIdx(e.NF.fim)));
  html += linhaDados('Valor estimado', brl(o.valor_estimado_brl));
  html += linhaDados('Valor-hora de referencia', brl(VALOR_HORA) + '/h');
  html += '</dl></div>';

  /* a espinha das etapas */
  html += '<div class="bloco-titulo"><h2>Espinha da ordem</h2><span>' + CADEIA.length + ' etapas</span></div>';
  html += '<div class="cartao"><ul class="check">';
  CADEIA.forEach(function (et) {
    var s = e[et.code];
    var estado = s.fim <= c.ref ? 'feito' : (s.inicio <= c.ref ? 'curso' : 'neutro');
    var marca = estado === 'feito' ? '✓' : (estado === 'curso' ? '▸' : '·');
    html += '<li><span class="check__marca' + (estado === 'feito' ? ' check__marca--feito' : '') + '">' + marca + '</span>';
    html += '<span class="check__texto">' + esc(et.nome) + '<span class="check__meta">' + esc(et.area) + ' · ' + rot(s.horas, 1) + ' h · ' +
      (estado === 'feito' ? 'concluida' : (estado === 'curso' ? 'em curso' : 'por abrir')) + '</span></span></li>';
  });
  html += '</ul></div>';

  /* o orcamento vivo */
  html += renderOrcamento(o, c);

  /* o checklist do operador */
  html += renderChecklist(o, c);

  /* o historico */
  html += '<div class="bloco-titulo"><h2>Historico</h2><span>append-only</span></div>';
  html += '<div class="cartao"><ul class="check">';
  if (!ESTADO.historico.length) {
    html += '<li><span class="check__texto nota">Ainda sem eventos nesta sessao. Marcar um material como reservado escreve aqui.</span></li>';
  }
  ESTADO.historico.forEach(function (h) {
    html += '<li><span class="check__marca">·</span><span class="check__texto">' + esc(h.texto) + '<span class="check__meta">' + esc(h.quando) + '</span></span></li>';
  });
  html += '</ul></div>';
  return html;
}

function linhaDados(k, v) {
  return '<div class="linha-dados"><dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd></div>';
}

/* ------------------------------------------ 8.2 o orcamento vivo (o ouro) */
function renderOrcamento(o, c) {
  var e = c.porOS[o.order_id];
  var custom = ESTADO.custom;
  var linhas = [];
  var total = 0, deltaTotal = 0;

  /* linhas de base: os materiais do roteiro, com a customizacao aplicada */
  var base = {};
  Object.keys(ROTEIRO).forEach(function (k) {
    ROTEIRO[k].materiais.forEach(function (m) {
      if (base[m.code]) return;
      base[m.code] = { nome: m.nome, qtd: m.qtd, unit: m.unit, etapa: k };
    });
  });
  Object.keys(base).forEach(function (sku) {
    var b = base[sku];
    var qtd = b.qtd;
    var novo = null;
    if (custom && CUSTOMIZACAO.linhas[sku]) { novo = CUSTOMIZACAO.linhas[sku].nova; qtd = novo; }
    var preco = (custom && CUSTOMIZACAO.linhas[sku] ? CUSTOMIZACAO.linhas[sku].preco : PRECOS[sku]) || 0;
    var valor = qtd * preco;
    total += valor;
    if (novo !== null) deltaTotal += (novo - b.qtd) * preco;
    linhas.push({ sku: sku, nome: b.nome, unit: b.unit, qtd: qtd, de: b.qtd, preco: preco, valor: valor, etapa: b.etapa, nova: false });
  });
  /* linhas que so existem na customizacao */
  if (custom) {
    CUSTOMIZACAO.novas.forEach(function (n) {
      var valor = n.qtd * n.preco;
      total += valor; deltaTotal += valor;
      linhas.push({ sku: n.sku, nome: n.nome, unit: n.unit, qtd: n.qtd, de: 0, preco: n.preco, valor: valor, etapa: 'ELET', nova: true });
    });
  }

  var html = '<div class="bloco-titulo"><h2>Orcamento</h2><span>' + (custom ? 'customizado' : 'de catalogo') + '</span></div>';
  html += '<div class="cartao">';
  html += '<div class="btn-linha" style="margin-bottom:10px">';
  html += '<button class="btn btn--pequeno' + (custom ? '' : ' btn--primario') + '" data-acao="custom-base">Catalogo 15 kW</button>';
  html += '<button class="btn btn--pequeno' + (custom ? ' btn--primario' : '') + '" data-acao="custom-30">Exigencia do cliente: 30 kW</button>';
  html += '</div>';
  if (custom) {
    html += '<div class="alerta alerta--laranja"><div>';
    html += '<div class="alerta__titulo">' + esc(CUSTOMIZACAO.titulo) + '</div>';
    html += '<div class="alerta__corpo">' + esc(CUSTOMIZACAO.pedido) + ' ' + esc(CUSTOMIZACAO.efeito) + '</div>';
    html += '</div></div>';
  }
  html += '<div>';
  linhas.forEach(function (l) {
    var mudou = l.de !== l.qtd;
    var cls = l.nova ? 'orc-linha orc-linha--nova' : (mudou ? 'orc-linha orc-linha--alterada' : 'orc-linha');
    html += '<div class="' + cls + '"><div><div>' + esc(l.nome) + '</div><div class="orc-linha__sku">' + esc(l.sku) + ' · ' + esc(l.etapa) + '</div></div>';
    html += '<div class="orc-linha__qtd">' + rot(l.qtd, l.qtd % 1 ? 1 : 0) + ' ' + esc(l.unit) + (mudou ? '<div class="orc-linha__sku">antes ' + rot(l.de, l.de % 1 ? 1 : 0) + '</div>' : '') + '</div>';
    html += '<div class="orc-linha__delta ' + (mudou ? 'delta-mais' : 'delta-igual') + '">' + brl(l.valor) + '</div></div>';
  });
  html += '</div>';
  html += '<div class="orc-total"><span class="rotulo">Total de material</span><span class="orc-total__valor">' + brl(total) + '</span></div>';
  if (custom) {
    var horasExtra = 0;
    Object.keys(CUSTOMIZACAO.horas).forEach(function (k) { horasExtra += CUSTOMIZACAO.horas[k]; });
    var novoFim = (e.NF.fim === null ? c.ref : e.NF.fim) + horasExtra / H_UTIL;
    var escorrega = dataDeIdx(novoFim) > o.due_date;
    html += '<div class="alerta alerta--' + (escorrega ? 'perigo' : 'aviso') + '" style="margin-top:10px"><div>';
    html += '<div class="alerta__titulo">' + (escorrega ? 'A entrega prometida escorrega' : 'Risco de escorrega da entrega') + '</div>';
    html += '<div class="alerta__corpo">+ ' + rot(horasExtra, 1) + ' h de execucao · material + ' + brl(deltaTotal) +
      ' · fecho estimado passa de ' + (e.NF.fim === null ? 'sem data' : fmtData(dataDeIdx(e.NF.fim))) + ' para ' + fmtData(dataDeIdx(novoFim)) +
      ' (prometido ' + fmtData(o.due_date) + ').<br>' + esc(CUSTOMIZACAO.motivo) + '</div></div></div>';
  }
  html += '</div>';
  return html;
}

/* ------------------------------------------------ 8.3 checklist do operador */
function renderChecklist(o, c) {
  var itens = checklistDe(o, c);
  var html = '<div class="bloco-titulo"><h2>Checklist do operador</h2><span>' + itens.length + ' itens</span></div>';
  html += '<div class="cartao"><ul class="check">';
  itens.forEach(function (i) {
    var marca = i.feito ? '✓' : (i.reservado ? '◆' : '○');
    var cls = i.feito ? 'check__marca check__marca--feito' : (i.reservado ? 'check__marca check__marca--reservado' : 'check__marca');
    html += '<li><span class="' + cls + '">' + marca + '</span><span class="check__texto">';
    html += i.tipo === 'material' ? esc(i.nome) : esc(i.texto);
    html += '<span class="check__meta">' + esc(i.etapa) + ' · ' + (i.tipo === 'material' ? rot(i.qtd, i.qtd % 1 ? 1 : 0) + ' ' + esc(i.unit) : 'conferencia') +
      (i.quando ? ' · ' + esc(i.quando) + ' · ' + esc(i.quem) : ' · por fazer') + '</span></span>';
    if (!i.feito) {
      html += '<button class="btn btn--pequeno check__botao" data-reservar="' + esc(o.order_id) + '|' + esc(i.etapa) + '|' + esc(i.sku || i.texto) + '">' +
        (i.reservado ? 'conferir' : 'reservar') + '</button>';
    }
    html += '</li>';
  });
  html += '</ul></div>';
  return html;
}

/* ------------------------------------------- 8.4 folha do produto (o 3D) */
function abrirProduto(id) {
  ESTADO.produto = id;
  ESTADO.folha = 'produto';
  ESTADO.camada = 0;
  ESTADO.custom = false;
  renderizarFolha();
}

function renderFolhaProduto(c) {
  var p = PRODUTOS.filter(function (x) { return x.id === ESTADO.produto; })[0];
  if (!p) return '';
  var html = cabecalhoFolha(p.nome);
  html += '<div class="nota" style="margin-bottom:8px">' + esc(p.spec) + '</div>';

  /* o carrossel isometrico */
  var afetadas = ESTADO.custom ? CUSTOMIZACAO.camadas : [];
  html += '<div class="carrossel"><div class="carrossel__faixa" id="faixa">';
  CAMADAS.forEach(function (cam, i) {
    html += '<div class="carrossel__slide"><img class="js-img" src="' + SHOTS[0] + p.fig + '-' + cam.id.toLowerCase() + '.png" data-shot="' + p.fig + '-' + cam.id.toLowerCase() + '.png" alt="' + esc(p.nome) + ' — camada ' + cam.id + ': ' + esc(cam.nome) + '">';
    html += '<span class="carrossel__marca' + (afetadas.indexOf(i) > -1 ? ' carrossel__marca--afetada' : '') + '">' + cam.id + ' — ' + esc(cam.nome) + (afetadas.indexOf(i) > -1 ? ' · alterada' : '') + '</span>';
    html += '</div>';
  });
  html += '</div></div>';
  html += '<div class="carrossel__pontos">';
  CAMADAS.forEach(function (cam, i) { html += '<span class="carrossel__ponto' + (i === ESTADO.camada ? ' carrossel__ponto--ativo' : '') + '"></span>'; });
  html += '</div>';
  html += '<div class="carrossel__controles">';
  html += '<button class="btn btn--pequeno" data-camada="-1">anterior</button>';
  html += '<span class="carrossel__nome">' + esc(CAMADAS[ESTADO.camada].id) + ' · ' + esc(CAMADAS[ESTADO.camada].nome) + '</span>';
  html += '<button class="btn btn--pequeno" data-camada="1">seguinte</button>';
  html += '</div>';

  /* a configuracao viva */
  if (p.customizavel) {
    html += '<div class="bloco-titulo"><h2>Configuracao e orcamento</h2><span>ao vivo</span></div>';
    html += renderOrcamentoProduto(p, c);
  }

  /* as OS vivas daquele modelo */
  var lista = p.modelos.length ? D.orders.filter(function (o) { return p.modelos.indexOf(o.modelo) > -1; }) : [];
  html += '<div class="bloco-titulo"><h2>Ordens vivas</h2><span>' + lista.length + ' OS</span></div>';
  if (!lista.length) {
    html += '<div class="orfao"><h3>Sem OS neste modelo</h3><p class="nota">Este produto entra na cadeia como componente comum a todos os skids.</p></div>';
  } else {
    html += '<div class="os-lista">';
    lista.slice(0, 6).forEach(function (o) {
      var st = etapaDe(o, c);
      html += '<button class="os" data-os="' + esc(o.order_id) + '">';
      html += '<div class="os__linha1"><span class="os__id">' + esc(o.order_id) + '</span><span class="estado estado--' + st.estado + '">' + esc(st.etapa) + '</span></div>';
      html += '<div class="os__eq">' + esc(o.equipment) + '</div>';
      html += '<div class="os__linha2"><span><b>entrega</b> ' + fmtData(o.due_date) + '</span><span><b>prevista</b> ' + previsao(c, o) + '</span></div>';
      html += '</button>';
    });
    html += '</div>';
  }

  /* atalho: checklist filtrado pelo SKU */
  html += '<div class="bloco-titulo"><h2>Checklist deste SKU</h2><span>em andamento</span></div>';
  html += '<div class="cartao">';
  var emAndamento = lista.filter(function (o) { return c.porOS[o.order_id].NF.fim > c.ref; });
  if (!emAndamento.length) {
    html += '<p class="nota">Nenhuma OS em andamento para este modelo.</p>';
  } else {
    html += '<p class="nota">OS em andamento com checklist aberto:</p><ul class="check">';
    emAndamento.slice(0, 5).forEach(function (o) {
      var st = etapaDe(o, c);
      var pendentes = checklistDe(o, c).filter(function (i) { return !i.feito; }).length;
      html += '<li><span class="check__marca' + (st.estado === 'bloqueado' ? '' : ' check__marca--reservado') + '">' + (st.estado === 'bloqueado' ? '!' : '◆') + '</span>';
      html += '<span class="check__texto">' + esc(o.order_id) + ' · ' + esc(st.etapa) + '<span class="check__meta">' + pendentes + ' itens por conferir · entrega ' + fmtData(o.due_date) + '</span></span>';
      html += '<button class="btn btn--pequeno check__botao" data-os="' + esc(o.order_id) + '">abrir</button></li>';
    });
    html += '</ul>';
  }
  html += '</div>';
  return html;
}

function renderOrcamentoProduto(p, c) {
  var custom = ESTADO.custom;
  var base = {};
  Object.keys(ROTEIRO).forEach(function (k) {
    ROTEIRO[k].materiais.forEach(function (m) {
      if (!base[m.code]) base[m.code] = { nome: m.nome, qtd: m.qtd, unit: m.unit, etapa: k };
    });
  });
  var total = 0, delta = 0, horasExtra = 0;
  var html = '<div class="cartao">';
  html += '<div class="btn-linha" style="margin-bottom:10px">';
  html += '<button class="btn btn--pequeno' + (custom ? '' : ' btn--primario') + '" data-acao="custom-base">Catalogo 15 kW</button>';
  html += '<button class="btn btn--pequeno' + (custom ? ' btn--primario' : '') + '" data-acao="custom-30">Exigencia do cliente: 30 kW</button>';
  html += '</div>';
  if (custom) {
    html += '<div class="alerta alerta--laranja"><div><div class="alerta__titulo">' + esc(CUSTOMIZACAO.titulo) + '</div>';
    html += '<div class="alerta__corpo">' + esc(CUSTOMIZACAO.pedido) + ' ' + esc(CUSTOMIZACAO.efeito) + '</div></div></div>';
  }
  Object.keys(base).forEach(function (sku) {
    var b = base[sku];
    var novo = custom && CUSTOMIZACAO.linhas[sku] ? CUSTOMIZACAO.linhas[sku].nova : null;
    var qtd = novo === null ? b.qtd : novo;
    var preco = (custom && CUSTOMIZACAO.linhas[sku] ? CUSTOMIZACAO.linhas[sku].preco : PRECOS[sku]) || 0;
    var valor = qtd * preco;
    total += valor;
    if (novo !== null) delta += (novo - b.qtd) * preco;
    var mudou = novo !== null;
    html += '<div class="orc-linha ' + (mudou ? 'orc-linha--alterada' : '') + '"><div><div>' + esc(b.nome) + '</div>';
    html += '<div class="orc-linha__sku">' + esc(sku) + ' · ' + esc(b.etapa) + '</div></div>';
    html += '<div class="orc-linha__qtd">' + rot(qtd, qtd % 1 ? 1 : 0) + ' ' + esc(b.unit) + '</div>';
    html += '<div class="orc-linha__delta ' + (mudou ? 'delta-mais' : 'delta-igual') + '">' + brl(valor) + '</div></div>';
  });
  if (custom) {
    CUSTOMIZACAO.novas.forEach(function (n) {
      var valor = n.qtd * n.preco;
      total += valor; delta += valor;
      html += '<div class="orc-linha orc-linha--nova"><div><div>' + esc(n.nome) + '</div><div class="orc-linha__sku">' + esc(n.sku) + ' · linha nova</div></div>';
      html += '<div class="orc-linha__qtd">' + n.qtd + ' ' + esc(n.unit) + '</div>';
      html += '<div class="orc-linha__delta delta-mais">' + brl(valor) + '</div></div>';
    });
    Object.keys(CUSTOMIZACAO.horas).forEach(function (k) { horasExtra += CUSTOMIZACAO.horas[k]; });
  }
  html += '<div class="orc-total"><span class="rotulo">Total de material</span><span class="orc-total__valor">' + brl(total) + '</span></div>';
  if (custom) {
    html += '<div class="alerta alerta--aviso" style="margin-top:10px"><div><div class="alerta__titulo">Impacto no prazo</div>';
    html += '<div class="alerta__corpo">+ ' + rot(horasExtra, 1) + ' h de execucao (' + Object.keys(CUSTOMIZACAO.horas).join(' e ') + ') · material + ' + brl(delta) +
      '. As camadas ' + CUSTOMIZACAO.camadas.map(function (i) { return CAMADAS[i].id; }).join(' e ') + ' da figura ficam alteradas — as marcas laranja mostram onde.</div></div></div>';
  }
  html += '</div>';
  return html;
}

/* ================================================ 8.5 A FOLHA E OS ATALHOS */
/* A folha e um painel por cima da tela: o cabecalho e a barra de vistas ficam
   sempre visiveis, e dentro da folha ha atalhos para as outras vistas. E o
   que evita ter de voltar a tela toda para mudar de vista. */
function atalhosFolha(itens) {
  var html = '<div class="atalhos" role="group" aria-label="Atalhos">';
  itens.forEach(function (i) {
    html += '<button class="atalho-chip" data-acao="' + i.acao + '" data-alvo="' + esc(i.alvo || '') + '">' + esc(i.rotulo) + '</button>';
  });
  html += '</div>';
  return html;
}

function proximaEtapa(code) {
  var i = CADEIA.map(function (e) { return e.code; }).indexOf(code);
  return CADEIA[(i + 1) % CADEIA.length].code;
}

function abrirEtapa(code) {
  ESTADO.etapa = code;
  ESTADO.folha = 'etapa';
  renderizarFolha();
  anunciar(ETAPA[code].nome + ': ' + osNaEtapa(CRONO, code).total + ' ordens em aberto');
}

function renderFolhaEtapa(c) {
  var e = ETAPA[ESTADO.etapa];
  var d = osNaEtapa(c, ESTADO.etapa);
  var html = cabecalhoFolha(e.nome);
  html += '<div class="folha__meta">';
  html += '<span class="estado estado--' + (e.recurso ? 'curso' : 'neutro') + '">' + esc(e.quem) + '</span>';
  html += '<span>' + esc(e.area) + '</span><span>' + rot(e.h, 1) + ' h de referencia</span>';
  html += '</div>';
  html += renderPainelEtapa(c, ESTADO.etapa);
  return html;
}

/* ================================================= 8.6 A PALETA DE ATALHOS */
/* Um campo de procura que leva a qualquer sitio — vistas, etapas, produtos e
   as accoes que mudam o estado. E o atalho que corta a navegacao de "varre a
   tela toda". */
var VISTAS_PALETA = [
  { id: 'inicio', nome: 'Inicio', nota: 'panorama da cadeia' },
  { id: 'os', nome: 'Ordens de servico', nota: 'a lista viva' },
  { id: 'produtos', nome: 'Produtos', nota: 'o indice 3D' },
  { id: 'cronograma', nome: 'Cronograma', nota: 'as barras e a espera' }
];

function itensPaleta() {
  var itens = [];
  VISTAS_PALETA.forEach(function (v) {
    itens.push({ grupo: 'Vistas', rotulo: v.nome, nota: v.nota, tipo: 'vista', valor: v.id });
  });
  CADEIA.forEach(function (e) {
    itens.push({ grupo: 'Etapas', rotulo: e.code + ' · ' + e.nome, nota: e.area + ' · ' + rot(e.h, 1) + ' h', tipo: 'etapa', valor: e.code });
  });
  PRODUTOS.forEach(function (p) {
    itens.push({ grupo: 'Produtos', rotulo: p.nome, nota: 'o 3D e as ordens do modelo', tipo: 'produto', valor: p.id });
  });
  if (ESTADO.recurso === 'livre') {
    itens.push({ grupo: 'Accoes', rotulo: 'Marcar fuga no ensaio', nota: 'a maquina em ensaio falha', tipo: 'acao', valor: 'reprovar' });
  } else {
    itens.push({ grupo: 'Accoes', rotulo: 'Liberar o recurso', nota: 'a bancada volta a apitar', tipo: 'acao', valor: 'liberar' });
  }
  return itens;
}

function abrirPaleta() {
  var p = document.getElementById('paleta');
  var busca = document.getElementById('paleta-busca');
  if (!p || !busca) return;
  p.hidden = false;
  var btn = document.getElementById('btn-atalhos');
  if (btn) btn.setAttribute('aria-expanded', 'true');
  busca.value = '';
  desenharPaleta('');
  /* No telefone o teclado nao sobe ao abrir a paleta: cobrir metade do ecra
     com o teclado esconde a lista que a paleta existe para mostrar. O foco
     fica para quem tem teclado e ponteiro fino (Ctrl/Cmd+K escreve logo). */
  if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    setTimeout(function () { try { busca.focus(); } catch (e) { /* sem foco */ } }, 30);
  }
}

function fecharPaleta() {
  var p = document.getElementById('paleta');
  if (p) p.hidden = true;
  var btn = document.getElementById('btn-atalhos');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function desenharPaleta(filtro) {
  var lista = document.getElementById('paleta-lista');
  if (!lista) return;
  var f = (filtro || '').toLowerCase();
  var itens = itensPaleta().filter(function (i) {
    if (!f) return true;
    return (i.rotulo + ' ' + i.nota + ' ' + i.grupo).toLowerCase().indexOf(f) > -1;
  });
  var html = '', grupo = '';
  itens.forEach(function (i) {
    if (i.grupo !== grupo) { grupo = i.grupo; html += '<div class="paleta__grupo">' + esc(grupo) + '</div>'; }
    html += '<button class="paleta__item" data-paleta="' + i.tipo + '|' + esc(i.valor) + '">' +
      '<span>' + esc(i.rotulo) + '</span><small>' + esc(i.nota) + '</small></button>';
  });
  if (!itens.length) html = '<p class="nota">Nada com esse nome.</p>';
  lista.innerHTML = html;
}

function executarPaleta(tipo, valor) {
  fecharPaleta();
  if (tipo === 'vista') { irVista(valor); return; }
  if (tipo === 'etapa') { ESTADO.vista = 'inicio'; renderizar(); abrirEtapa(valor); return; }
  if (tipo === 'produto') { ESTADO.vista = 'produtos'; renderizar(); abrirProduto(valor); return; }
  if (tipo === 'acao') { if (valor === 'reprovar') acaoReprovar(); else acaoLiberar(); return; }
}

/* Mudar de vista e um toque, de qualquer lado. */
function irVista(v) {
  ESTADO.vista = v;
  ESTADO.filtroEtapa = null;
  fecharFolha();
  renderizar();
  window.scrollTo(0, 0);
}

/* As accoes que mudam o estado do recurso de ensaio. */
function acaoReprovar() {
  ESTADO.recurso = 'reprovado';
  CRONO = construirCronograma({ inicio: CRONO.ref, fim: CRONO.ref + 4 });
  registar('Ensaio marcado como reprovado (fuga) — a fila do recurso de ensaio fica bloqueada');
  anunciar('Recurso de ensaio em reparo: as OS que esperam validacao ficam presas');
  renderizar();
  renderizarFolha();
}

function acaoLiberar() {
  ESTADO.recurso = 'livre';
  CRONO = construirCronograma();
  registar('Recurso de ensaio liberado — a fila volta a avancar');
  anunciar('Recurso liberado');
  renderizar();
  renderizarFolha();
}

/* ============================================== 9. O CONTROLO E O RENDER */
function cabecalhoFolha(titulo) {
  return '<div class="folha__topo"><button class="folha__voltar" data-acao="fechar">← voltar</button>' +
    '<span class="rotulo">detalhe</span></div>' +
    '<h1 style="font-size:19px;margin-bottom:10px">' + esc(titulo) + '</h1>';
}

function renderInício(c) {
  var html = renderInfografico(c);
  html += renderPulso(c);
  html += renderRecurso(c);
  html += renderRodape();
  return html;
}

/* Uma imagem que nao carrega vira um espaco com o nome do produto: o
   telefone nunca mostra um icone quebrado no meio do indice. */
function marcarImgQuebrada(raiz) {
  Array.prototype.forEach.call(raiz.querySelectorAll('img.js-img'), function (img) {
    if (img.dataset.tratada) return;
    img.dataset.tratada = '1';
    img.addEventListener('error', function () {
      /* A primeira hipotese do caminho falhou: tenta a outra antes de
         desistir. O proprio browser faz o pedido — sem fetch, sem rede. */
      var reserva = img.getAttribute('data-shot');
      if (reserva && !img.getAttribute('data-reserva')) {
        img.setAttribute('data-reserva', '1');
        img.src = SHOTS[1] + reserva;
        return;
      }
      var alt = img.alt || 'figura';
      var d = document.createElement('div');
      d.className = 'produto__sem';
      d.textContent = alt;
      if (img.parentNode) img.parentNode.replaceChild(d, img);
    });
  });
}

function renderizar() {
  CRONO = CRONO || construirCronograma();
  var c = CRONO;
  var v = ESTADO.vista;
  conteudo.innerHTML = v === 'inicio' ? renderInício(c)
    : v === 'os' ? renderVistaOS(c)
    : v === 'produtos' ? renderProdutos(c)
    : renderCronograma(c);
  marcarImgQuebrada(conteudo);
  var ref = document.getElementById('selo-referencia');
  if (ref) ref.textContent = fmtData(REF);
  Array.prototype.forEach.call(document.querySelectorAll('.nav__item'), function (b) {
    if (b.getAttribute('data-vista') === v) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
}

function renderizarFolha() {
  var c = CRONO || construirCronograma();
  if (!ESTADO.folha) { folha.hidden = true; folha.innerHTML = ''; return; }
  var html = ESTADO.folha === 'etapa' ? renderFolhaEtapa(c)
    : (ESTADO.folha === 'produto' ? renderFolhaProduto(c) : renderFolhaOS(c));
  var atalhos = '';
  if (ESTADO.folha === 'os') {
    var o = D.orders.filter(function (x) { return x.order_id === ESTADO.os; })[0];
    var st = o ? etapaDe(o, c) : null;
    atalhos = atalhosFolha([
      { rotulo: 'Ver a etapa', acao: 'abrir-etapa', alvo: st ? st.etapa : '' },
      { rotulo: 'Ver as ordens', acao: 'ver-os' },
      { rotulo: 'Cronograma', acao: 'ir-cronograma' },
      { rotulo: 'Fechar', acao: 'fechar' }
    ]);
  } else if (ESTADO.folha === 'produto') {
    atalhos = atalhosFolha([
      { rotulo: 'Ver as ordens', acao: 'ver-os' },
      { rotulo: 'Cronograma', acao: 'ir-cronograma' },
      { rotulo: 'Fechar', acao: 'fechar' }
    ]);
  } else if (ESTADO.folha === 'etapa') {
    atalhos = atalhosFolha([
      { rotulo: 'Ver as ordens', acao: 'os-da-etapa', alvo: ESTADO.etapa },
      { rotulo: 'Cronograma', acao: 'ir-cronograma' },
      { rotulo: 'Proxima etapa', acao: 'etapa-proxima', alvo: proximaEtapa(ESTADO.etapa) },
      { rotulo: 'Fechar', acao: 'fechar' }
    ]);
  }
  if (atalhos) html = html.replace('</h1>', '</h1>' + atalhos);
  folha.innerHTML = html;
  folha.hidden = false;
  folha.scrollTop = 0;
  marcarImgQuebrada(folha);
  var faixa = document.getElementById('faixa');
  if (faixa) faixa.style.transform = 'translateX(' + (-ESTADO.camada * 100) + '%)';
}

/* ------------------------------------------------------------- eventos */
document.addEventListener('click', function (ev) {
  var el = ev.target.closest ? ev.target.closest('[data-vista],[data-etapa],[data-lente],[data-paleta],[data-os],[data-produto],[data-acao],[data-camada],[data-reservar]') : null;
  if (!el) return;

  if (el.hasAttribute('data-vista')) {
    ESTADO.vista = el.getAttribute('data-vista');
    fecharFolha();
    renderizar();
    window.scrollTo(0, 0);
    return;
  }
  if (el.hasAttribute('data-lente')) {
    ESTADO.lente = el.getAttribute('data-lente');
    renderizar();
    return;
  }
  if (el.hasAttribute('data-paleta')) {
    var partes = el.getAttribute('data-paleta').split('|');
    executarPaleta(partes[0], partes.slice(1).join('|'));
    return;
  }
  if (el.hasAttribute('data-etapa')) {
    ESTADO.etapa = el.getAttribute('data-etapa');
    ESTADO.vista = 'inicio';
    renderizar();
    abrirEtapa(ESTADO.etapa);
    return;
  }
  if (el.hasAttribute('data-os')) { abrirOS(el.getAttribute('data-os')); return; }
  if (el.hasAttribute('data-produto')) { abrirProduto(el.getAttribute('data-produto')); return; }
  if (el.hasAttribute('data-camada')) {
    var d = parseInt(el.getAttribute('data-camada'), 10);
    ESTADO.camada = (ESTADO.camada + d + CAMADAS.length) % CAMADAS.length;
    renderizarFolha();
    return;
  }
  if (el.hasAttribute('data-reservar')) {
    var partes = el.getAttribute('data-reservar').split('|');
    registar('Reserva de material registada em ' + partes[0] + ' · etapa ' + partes[1] + ' · ' + partes[2]);
    anunciar('Material reservado em ' + partes[0] + ' — registo escrito no historico');
    renderizarFolha();
    return;
  }
  var acao = el.getAttribute('data-acao');
  var alvoAcao = el.getAttribute('data-alvo');
  if (acao === 'fechar') { fecharFolha(); return; }
  if (acao === 'reprovar') { acaoReprovar(); return; }
  if (acao === 'liberar') { acaoLiberar(); return; }
  if (acao === 'ver-os') { irVista('os'); return; }
  if (acao === 'ir-cronograma') { irVista('cronograma'); return; }
  if (acao === 'abrir-etapa') { ESTADO.vista = 'inicio'; renderizar(); abrirEtapa(alvoAcao); return; }
  if (acao === 'etapa-proxima') { renderizar(); abrirEtapa(alvoAcao); return; }
  if (acao === 'os-da-etapa') {
    ESTADO.filtroEtapa = alvoAcao;
    ESTADO.vista = 'os';
    fecharFolha();
    renderizar();
    window.scrollTo(0, 0);
    return;
  }
  if (acao === 'limpar-filtro') { ESTADO.filtroEtapa = null; renderizar(); return; }
  if (acao === 'espera') {
    anunciar('A espera entre areas ainda nao foi medida (E1 a E4). O prototipo assume 3 dias uteis e escreve isso em cada vista.');
    return;
  }
  if (acao === 'custom-30') {
    ESTADO.custom = true;
    registar('Customizacao aplicada: motor de 30 kW — o orcamento e as etapas mudam');
    anunciar('Orcamento customizado: ' + CUSTOMIZACAO.titulo);
    renderizarFolha();
    return;
  }
  if (acao === 'custom-base') {
    ESTADO.custom = false;
    registar('Customizacao revertida para o orcamento de catalogo');
    anunciar('Orcamento de catalogo restaurado');
    renderizarFolha();
    return;
  }
});

function fecharFolha() {
  folha.hidden = true;
  folha.innerHTML = '';
  ESTADO.folha = null;
  ESTADO.os = null;
  ESTADO.produto = null;
  ESTADO.custom = false;
}

/* gesto: arrastar o carrossel */
(function () {
  var x0 = null;
  document.addEventListener('touchstart', function (ev) {
    var f = ev.target.closest && ev.target.closest('.carrossel');
    if (f) x0 = ev.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', function (ev) {
    if (x0 === null) return;
    var dx = ev.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) < 40) return;
    ESTADO.camada = (ESTADO.camada + (dx < 0 ? 1 : -1) + CAMADAS.length) % CAMADAS.length;
    renderizarFolha();
  }, { passive: true });
})();

/* Superficie de leitura do modelo, so para inspecao e para o portao de
   qualidade: nao escreve, nao muda o estado do prototipo. */
window.PAUTA_SUPRIMENTOS = {
  cronograma: function () { return CRONO; },
  etapaDe: function (id) { return etapaDe(D.orders.filter(function (o) { return o.order_id === id; })[0], CRONO); },
  kpis: function () { return kpis(CRONO); },
  fila: function () { return filaEnsaio(CRONO); }
};

/* A paleta de atalhos: o botao do cabecalho, a procura e o teclado. */
(function () {
  var btn = document.getElementById('btn-atalhos');
  var busca = document.getElementById('paleta-busca');
  var p = document.getElementById('paleta');
  if (!btn || !busca || !p) return;
  btn.addEventListener('click', function () { if (p.hidden) abrirPaleta(); else fecharPaleta(); });
  busca.addEventListener('input', function () { desenharPaleta(busca.value); });
  p.addEventListener('click', function (ev) { if (ev.target === p) fecharPaleta(); });
  document.addEventListener('keydown', function (ev) {
    if (p.hidden) {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'k') { ev.preventDefault(); abrirPaleta(); }
      return;
    }
    if (ev.key === 'Escape') { ev.preventDefault(); fecharPaleta(); return; }
    var itens = p.querySelectorAll('.paleta__item');
    if (!itens.length) return;
    var i = -1;
    for (var j = 0; j < itens.length; j++) if (itens[j].classList.contains('paleta__item--ativo')) i = j;
    if (ev.key === 'ArrowDown') { ev.preventDefault(); marcar(i + 1, itens); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); marcar(i - 1, itens); }
    else if (ev.key === 'Enter') {
      ev.preventDefault();
      if (i >= 0) itens[i].click();
      else if (itens[0]) itens[0].click();
    }
  });
  function marcar(i, itens) {
    for (var j = 0; j < itens.length; j++) itens[j].classList.remove('paleta__item--ativo');
    if (i < 0) i = 0;
    if (i >= itens.length) i = itens.length - 1;
    var alvo = itens[i];
    alvo.classList.add('paleta__item--ativo');
    if (alvo.scrollIntoView) alvo.scrollIntoView({ block: 'nearest' });
  }
})();

/* arranque */
CRONO = construirCronograma();
renderizar();
})();
