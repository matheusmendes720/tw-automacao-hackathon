/* ==========================================================================
   PAUTA — Plano de Produção e Prazos
   Protótipo do produto de dados (artefacto 2). Offline-first: nada de rede.
   O motor de previsão é uma porta do motor do protótipo de PCP
   (apps/pcp/src/production.ts) — a semântica é a mesma, o código é JS.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.PAUTA_DATA || { orders: [], capacity: [], materials: [], installations: [], standard_times: [], timesheets: [] };
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------------------------------------------------------------- utils */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : (d === undefined ? 0 : d); }
  function brl(v) {
    return 'R$ ' + num(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function dec(v, d) { return num(v).toLocaleString('pt-BR', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function d2iso(s) { return String(s || '').slice(0, 10); }
  function iso2br(s) {
    if (!s) return '—';
    var p = String(s).slice(0, 10).split('-');
    return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : String(s);
  }
  function addDays(iso, n) {
    var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10);
  }
  function daysBetween(a, b) {
    if (!a || !b) return 0;
    return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
  }
  function svg(tag, attrs, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function announce(msg) { var l = $('#live'); if (l) { l.textContent = ''; window.setTimeout(function () { l.textContent = msg; }, 30); } }

  /* Largura util do contentor do grafico, em pixeis de CSS. O SVG e escrito
     a 1:1 com essa largura, para que os rotulos fiquem legiveis (11 px reais)
     em vez de encolhidos com o viewBox. */
  function larguraHost(host, fallback) {
    var w = host.clientWidth || 0;
    return w > 0 ? Math.max(280, Math.round(w)) : fallback;
  }

  /* ------------------------------------------------- roteiro (porta de mockRouting.ts)
     Fonte: apps/pcp/src/mockRouting.ts — procedimento padrão de fabricação,
     montagem e teste final do skid de incêndio + painel de comando.            */
  var ROUTING = {
    'BOM-01': {
      nome: 'Skid de incêndio',
      revisoes: {
        R1: [
          { code: 'KIT',    name: 'Preparação e conferência dos materiais',          area: 'Almoxarifado',      h: 3, mats: [] },
          { code: 'BASE',   name: 'Estrutura e sobrebases',                           area: 'Fabricação mecânica', h: 4, mats: [['EST-BASE','Estrutura metálica do skid',1,'un.'],['EST-PERFIL','Perfis metálicos para sobrebases',6,'m']] },
          { code: 'MAN',    name: 'Fabricação dos manifolds de sucção e recalque',   area: 'Fabricação mecânica', h: 4, mats: [['MAN-TUBO','Tubos dos manifolds',8,'m'],['MAN-CONEXAO','Conexões dos manifolds',6,'un.']] },
          { code: 'BOMBAS', name: 'Instalação das bombas e motores',                  area: 'Montagem mecânica',  h: 4, mats: [['BOM-DIESEL','Bomba diesel',1,'un.'],['BOM-ELETRICA','Bomba elétrica principal',1,'un.'],['BOM-JOCKEY','Bomba jockey',1,'un.'],['BOM-MOTOR','Motores',3,'un.'],['BOM-FIXADOR','Elementos de fixação',12,'un.']] },
          { code: 'HID',    name: 'Interligações hidráulicas e suportes',             area: 'Montagem mecânica',  h: 3, mats: [['HID-VALVULA','Válvulas e uniões',6,'un.'],['HID-FLANGE','Flanges',4,'un.'],['HID-MANGOTE','Mangotes flexíveis de inox',2,'un.'],['HID-PERFIL','Perfis metálicos para suportes',3,'m']] },
          { code: 'ELET',   name: 'Painéis de comando e interligações elétricas',      area: 'Montagem elétrica',  h: 2, mats: [['ELE-PAINEL','Painéis de comando',3,'un.'],['ELE-PRENSA','Prensa-cabos',8,'un.'],['ELE-CABO','Cabos',15,'m'],['ELE-TERMINAL','Terminais',12,'un.'],['ELE-PRESSOSTATO','Pressostatos',3,'un.'],['ELE-MANOMETRO','Manômetros',2,'un.']] },
          { code: 'ACAB',   name: 'Pintura e acabamento',                             area: 'Acabamento',         h: 1, mats: [['ACA-PROTECAO','Proteção anticorrosiva',1.5,'L']] },
          { code: 'TESTES', name: 'Inspeção, testes e liberação final',               area: 'Testes e supervisão', h: 3, mats: [] }
        ]
      }
    },
    'PNL-01': {
      nome: 'Painel de comando',
      revisoes: {
        R1: [
          { code: 'SEP',  name: 'Separação dos componentes', area: 'Almoxarifado',       h: 2, mats: [] },
          { code: 'MONP', name: 'Montagem do painel',         area: 'Montagem elétrica',  h: 8, mats: [['SIM-04','Canaleta',3,'m'],['SIM-05','Identificador de cabos',8,'un.']] },
          { code: 'CONP', name: 'Conferência do painel',      area: 'Testes e supervisão', h: 2, mats: [] }
        ]
      }
    }
  };
  /* R2 do skid reduz a etapa BOMBAS de 4 h para 3 h (mockRouting.ts). */
  ROUTING['BOM-01'].revisoes.R2 = ROUTING['BOM-01'].revisoes.R1.map(function (s) {
    return s.code === 'BOMBAS' ? Object.assign({}, s, { h: 3 }) : s;
  });

  /* MODELOS é calculado a partir do conjunto sintético (ver listaModelos). */

  /* ------------------------------------------------------------ normalização */
  var META = D.meta || {};
  var RATE = num(META.rate_hour, 45);
  var REF_DATE = META.reference_date || '2026-12-01';

  var orders = (D.orders || []).map(function (o) {
    return {
      id: o.order_id || o.id,
      cliente: o.cliente || '—',
      modelo: o.modelo || 'BOM-01',
      equipment: o.equipment || 'Conjunto',
      horas: num(o.hours !== undefined ? o.hours : o.remainingHours),
      prioridade: o.priority || 'standard',
      kitConfirmado: o.kit_confirmed !== undefined ? !!o.kit_confirmed : true,
      dataEntrada: d2iso(o.date_entered),
      dataPrometida: o.due_date ? d2iso(o.due_date) : '',
      etapaAtual: o.etapa_atual || '',
      valor: num(o.valor_estimado_brl),
      status: o.status || 'aberta',
      responsavel: o.responsavel || '',
      encomendaId: o.encomenda_id || o.order_id || '',
      fracao: o.fracao || '',
      nfStatus: o.nf_status || '',
      notaServico: o.nota_servico || ''
    };
  }).sort(function (a, b) {
    return a.dataEntrada === b.dataEntrada ? a.id.localeCompare(b.id) : a.dataEntrada.localeCompare(b.dataEntrada);
  });

  var materials = D.materials || [];
  var installations = D.installations || [];
  var standardTimes = D.standard_times || [];
  var timesheets = D.timesheets || [];

  /* capacidade por dia (agrega equipa) */
  var capacityByDate = {};
  (D.capacity || []).forEach(function (c) {
    var d = d2iso(c.date);
    if (!capacityByDate[d]) capacityByDate[d] = { date: d, disponivel: 0, usada: 0, equipa: 0, pessoas: {} };
    capacityByDate[d].disponivel += num(c.horas_disponiveis);
    capacityByDate[d].usada += num(c.horas_usadas);
    capacityByDate[d].pessoas[c.montador] = true;
  });
  /* converter o conjunto de pessoas em contagem */
  Object.keys(capacityByDate).forEach(function (k) {
    capacityByDate[k].equipa = Object.keys(capacityByDate[k].pessoas).length;
    delete capacityByDate[k].pessoas;
  });
  var capacity = Object.keys(capacityByDate).sort().map(function (k) { return capacityByDate[k]; });

  /* ---------------------------------------------------------------- estado */
  var state = {
    kitConfirmado: {},
    desvio: 0,
    vista: 'painel',
    ordemSel: null
  };
  orders.forEach(function (o) { state.kitConfirmado[o.id] = o.kitConfirmado; });

  /* --------------------------------------------- motor de previsão (FIFO)
     Porta de apps/pcp/src/production.ts:capacity acumulada dia a dia; a ordem
     fica scheduled quando a capacidade acumulada cobre as horas em fila.     */
  function forecast(lista, cap) {
    var total = 0;
    var janela = cap.map(function (d) { total += d.disponivel; return { date: d.date, cum: total }; });
    var fila = 0;
    return lista.map(function (o) {
      if (!state.kitConfirmado[o.id]) return { order: o, status: 'waiting-for-kit', date: null };
      fila += o.horas;
      var dia = janela.find(function (d) { return d.cum >= fila; });
      return dia ? { order: o, status: 'scheduled', date: dia.date } : { order: o, status: 'outside-window', date: null };
    });
  }

  /* Capacidade efetiva: a janela de planeamento e o horizonte FUTURO a partir
     da data de referencia; um dia ja vivido nao se descarta. Desviar uma
     pessoa tira-lhe 8 h por dia (dois turnos de 4 h). */
  function capacidadeEfetiva() {
    var horizonte = capacity.filter(function (d) { return d.date >= REF_DATE; });
    if (!state.desvio) return horizonte;
    return horizonte.map(function (d) {
      var perda = Math.min(d.disponivel, 8 * state.desvio);
      return {
        date: d.date,
        disponivel: d.disponivel - perda,
        usada: d.usada,
        equipa: Math.max(0, d.equipa - state.desvio)
      };
    });
  }

  /* ------------------------------------------------- kit: BOM do roteiro vs estoque */
  /* BOM do modelo: insumos comuns a todos os modelos (`modelo` = TODOS) mais
     o item específico do modelo. Fonte: docs/datasets/materiais.csv. */
  function bomDoModelo(codigoModelo) {
    var itens = materials.filter(function (m) {
      var mod = m.modelo || 'TODOS';
      return mod === 'TODOS' || mod === codigoModelo;
    }).map(function (m) {
      return {
        sku: m.sku, nome: m.descricao, unidade: 'un.',
        qtd: num(m.consumo_por_skid), crit: m.criticidade,
        lead: num(m.lead_time_dias), estoque: num(m.estoque_atual)
      };
    });
    return { revisao: 'conjunto sintético', itens: itens };
  }

  function materialPorSku(sku) {
    for (var i = 0; i < materials.length; i++) if (materials[i].sku === sku) return materials[i];
    return null;
  }

  /* modelos presentes no conjunto sintético */
  function listaModelos() {
    var mapa = {}, out = [];
    orders.forEach(function (o) {
      if (!mapa[o.modelo]) { mapa[o.modelo] = true; out.push({ code: o.modelo, nome: o.equipment }); }
    });
    standardTimes.forEach(function (t) {
      if (!mapa[t.modelo]) { mapa[t.modelo] = true; out.push({ code: t.modelo, nome: t.modelo }); }
    });
    return out;
  }

  /* rótulos legíveis das etapas (o dataset usa códigos) */
  var ETAPAS = {
    preparacao: 'Preparação e conferência de materiais',
    montagem_mecanica: 'Montagem mecânica',
    montagem_hidraulica: 'Montagem hidráulica',
    montagem_eletrica: 'Montagem elétrica',
    acabamento_testes: 'Acabamento e testes'
  };
  function rotuloEtapa(codigo) {
    return ETAPAS[codigo] || codigo;
  }

  /* etapas (tempos-padrão) de um modelo */
  function etapasDoModelo(codigo) {
    return standardTimes.filter(function (t) { return t.modelo === codigo; });
  }

  /* horas de referência do procedimento real do skid de incêndio (R1) */
  function referenciaHoras() {
    return ROUTING['BOM-01'].revisoes.R1.reduce(function (a, s) { return a + s.h; }, 0);
  }

  /* Regra do kit (RN-01): enquanto faltar um insumo obrigatório — criticidade
     `alta` ou `critica` — a encomenda fica fora da fila e sem data.
     Insumos de criticidade baixa ficam registados mas não travam o kit. */
  function kitDaOrdem(o) {
    var bom = bomDoModelo(o.modelo);
    var faltam = [], leadMax = 0;
    bom.itens.forEach(function (it) {
      if (it.estoque >= it.qtd) return;
      var bloqueia = it.crit === 'alta' || it.crit === 'critica';
      faltam.push({
        sku: it.sku, nome: it.nome, necessario: it.qtd, estoque: it.estoque,
        lead: it.lead, criticidade: it.crit, bloqueia: bloqueia
      });
      if (bloqueia && it.lead > leadMax) leadMax = it.lead;
    });
    var bloqueios = faltam.filter(function (f) { return f.bloqueia; });
    return {
      revisao: bom.revisao, itens: bom.itens, faltam: faltam,
      bloqueios: bloqueios, leadMax: leadMax, completa: bloqueios.length === 0
    };
  }

  /* ------------------------------------------------------------- agregados */
  function previsoes() { return forecast(orders, capacidadeEfetiva()); }

  function resumo() {
    var prev = previsoes();
    var capTotal = capacidadeEfetiva().reduce(function (a, d) { return a + d.disponivel; }, 0);
    /* demanda = horas de todas as encomendas elegiveis (nao muda com a capacidade);
       agendado = a parte que cabe na janela. Sao coisas differentes. */
    var demanda = 0, agendado = 0;
    prev.forEach(function (f) {
      if (f.status !== 'waiting-for-kit') demanda += f.order.horas;
      if (f.status === 'scheduled') agendado += f.order.horas;
    });
    var foraJanela = prev.filter(function (f) { return f.status === 'outside-window'; });
    var semKit = prev.filter(function (f) { return f.status === 'waiting-for-kit'; });
    var risco = prev.filter(function (f) {
      return f.status === 'scheduled' && f.order.dataPrometida && f.date > f.order.dataPrometida;
    });
    var esperaMin = 0;
    timesheets.forEach(function (t) { if (t.status === 'espera' || t.status === 'aguardando') esperaMin += num(t.minutos_realizados); });
    var custo = 0;
    prev.forEach(function (f) { if (f.status === 'scheduled') custo += f.order.horas * RATE; });
    var custoRisco = risco.reduce(function (a, f) { return a + f.order.horas * RATE; }, 0);
    return {
      prev: prev, capTotal: capTotal, demanda: demanda, agendado: agendado,
      folga: capTotal - agendado,
      foraJanela: foraJanela, semKit: semKit, risco: risco,
      esperaMin: esperaMin, custo: custo, custoRisco: custoRisco,
      utilizacao: capTotal > 0 ? demanda / capTotal : 0
    };
  }

  function estadoDe(f) {
    if (f.status === 'waiting-for-kit') return { cls: 'warn', txt: 'Sem kit' };
    if (f.status === 'outside-window') return { cls: 'risk', txt: 'Sem capacidade na janela' };
    if (f.order.dataPrometida && f.date > f.order.dataPrometida) return { cls: 'risk', txt: 'Em risco' };
    if (f.order.dataPrometida && daysBetween(f.date, f.order.dataPrometida) <= 1) return { cls: 'warn', txt: 'No limite' };
    return { cls: 'ok', txt: 'No prazo' };
  }

  /* ================================================================ RENDER */
  function renderNarrativa() {
    var passos = [
      { t: 'Caos', d: 'Fila opaca, prazo adivinhado, estoque paradoxo.', v: 'painel' },
      { t: 'Investigação', d: 'Por encomenda: roteiro, kit, materiais, capacidade.', v: 'fila' },
      { t: 'Planeamento', d: 'Data estimada a partir da capacidade real.', v: 'fila' },
      { t: 'Especificação', d: 'O que se promete, com que custo atrelado.', v: 'custo' },
      { t: 'Orçamento', d: 'Caso a caso, sob encomenda, com margem.', v: 'custo' },
      { t: 'Decisão', d: 'Aceitar, prometer, comprar, alocar.', v: 'painel' }
    ];
    $('#narrativa').innerHTML = passos.map(function (p) {
      return '<button class="narrativa__step" data-go="' + p.v + '">' +
        '<span class="narrativa__t">' + esc(p.t) + '</span>' +
        '<span class="narrativa__d">' + esc(p.d) + '</span></button>';
    }).join('');
  }

  function renderKpis() {
    var r = resumo();
    var u = Math.round(r.utilizacao * 100);
    var uCls = u > 100 ? 'risk' : (u > 85 ? 'warn' : 'ok');
    var cards = [
      { label: 'Carga contra capacidade', value: dec(r.demanda, 1), unit: ' h-h', delta: dec(u) + '% da janela · cabem ' + dec(r.agendado, 1) + ' h', cls: uCls },
      { label: 'Ordens sem data', value: String(r.foraJanela.length + r.semKit.length), unit: '', delta: r.semKit.length + ' sem kit · ' + r.foraJanela.length + ' fora da janela', cls: (r.foraJanela.length ? 'risk' : 'warn') },
      { label: 'Ordens em risco', value: String(r.risco.length), unit: '', delta: r.risco.length ? 'Data estimada passa o prazo prometido' : 'Nenhuma fora do prazo prometido', cls: r.risco.length ? 'risk' : 'ok' },
      { label: 'Custo em jogo', value: brl(r.custoRisco), unit: '', delta: 'mão de obra das ordens em risco', cls: r.custoRisco ? 'warn' : 'ok' }
    ];
    $('#kpis').innerHTML = cards.map(function (c) {
      return '<div class="card kpi kpi--' + c.cls + '">' +
        '<span class="kpi__label">' + esc(c.label) + '</span>' +
        '<span class="kpi__value">' + c.value + '<small>' + esc(c.unit) + '</small></span>' +
        '<span class="kpi__delta">' + esc(c.delta) + '</span></div>';
    }).join('');
  }

  /* --------- curva de capacidade: fonte unica do grafico e da tabela -------
     Capacidade acumulada da janela e carga acumulada da fila, dia a dia, com a
     mesma logica do motor. O grafico e o ledger leem daqui, para nunca
     divergirem um do outro. */
  function curvaCapacidade() {
    var cap = capacidadeEfetiva();
    var prev = previsoes();
    var acumCap = [], t = 0;
    cap.forEach(function (d) { t += d.disponivel; acumCap.push(t); });

    /* Carga da fila por DIA, com a mesma logica do motor: a soma das horas das
       encomendas elegiveis que o motor consegue concluir ate cada dia. A carga
       que nao cabe na janela transborda — e esse o gap. */
    var fila = 0, demanda = 0;
    var porDia = cap.map(function () { return 0; });
    prev.forEach(function (f) {
      if (f.status === 'waiting-for-kit') return;
      demanda += f.order.horas;
      fila += f.order.horas;
      for (var i = 0; i < acumCap.length; i++) {
        if (acumCap[i] >= fila) { porDia[i] = fila; break; }
      }
    });
    var acc = 0;
    var acumCarga = porDia.map(function (v) { acc = Math.max(acc, v); return acc; });
    var excesso = Math.max(0, demanda - (acumCap[acumCap.length - 1] || 0));
    return {
      dias: cap.map(function (d) { return d.date; }),
      acumCap: acumCap, acumCarga: acumCarga,
      demanda: demanda, excesso: excesso,
      totalCapacidade: acumCap[acumCap.length - 1] || 0
    };
  }

  /* --------- gráfico 1: carga acumulada contra capacidade acumulada -------- */
  function renderCapacidade() {
    var host = $('#chart-capacidade'); if (!host) return;
    var curva = curvaCapacidade();
    var dias = curva.dias, acumCap = curva.acumCap, acumCarga = curva.acumCarga;
    var demanda = curva.demanda, excesso = curva.excesso;
    var W = larguraHost(host, 860), H = 300, ML = 52, MR = 18, MT = 16, MB = 46;
    var iw = W - ML - MR, ih = H - MT - MB;
    if (!dias.length) { host.innerHTML = '<p class="note">Sem capacidade no cenário.</p>'; return; }

    var nDias = dias.length;
    var total = nDias + (excesso > 0 ? 1 : 0);
    var maxY = Math.max(acumCap[acumCap.length - 1] || 1, demanda || 1) * 1.08;
    var x = function (i) { return ML + (total === 1 ? iw / 2 : (i / (total - 1)) * iw); };
    var y = function (v) { return MT + ih - (v / maxY) * ih; };

    var s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Capacidade acumulada da janela contra carga acumulada da fila, dia a dia; o transbordo da janela aparece rotulado em horas-homem">';
    for (var g = 0; g <= 4; g++) {
      var v = (maxY / 4) * g;
      s += '<line class="grid" x1="' + ML + '" y1="' + y(v) + '" x2="' + (W - MR) + '" y2="' + y(v) + '"/>';
      s += '<text x="' + (ML - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end">' + dec(v) + '</text>';
    }
    var ptsC = acumCap.map(function (v, i) { return x(i) + ',' + y(v); }).join(' ');
    s += '<polygon points="' + x(0) + ',' + (MT + ih) + ' ' + ptsC + ' ' + x(nDias - 1) + ',' + (MT + ih) + '" fill="var(--area-fill)"/>';
    s += '<polyline points="' + ptsC + '" fill="none" stroke="var(--info)" stroke-width="2" stroke-linejoin="round"/>';
    var ptsL = acumCarga.map(function (v, i) { return x(i) + ',' + y(v); }).join(' ');
    s += '<polyline points="' + ptsL + '" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>';
    acumCarga.forEach(function (v, i) {
      if (v > 0) s += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="3.5" fill="var(--accent)"/>';
    });
    /* gap: a carga que transborda da janela */
    if (excesso > 0) {
      var xf = x(nDias - 1), yf = y(acumCap[nDias - 1]);
      var xe = x(total - 1), ye = y(demanda);
      s += '<polygon points="' + xf + ',' + yf + ' ' + xf + ',' + (MT + ih) + ' ' + xe + ',' + (MT + ih) + ' ' + xe + ',' + ye +
           '" fill="var(--risk)" opacity="0.22"/>';
      s += '<line x1="' + xf + '" y1="' + yf + '" x2="' + xe + '" y2="' + ye + '" stroke="var(--risk)" stroke-width="2.5" stroke-dasharray="5 3"/>';
      s += '<text x="' + (xe - 6) + '" y="' + (ye - 8) + '" text-anchor="end" class="label-strong">' + dec(excesso, 1) + ' h-h sem capacidade</text>';
    }
    s += '<line class="axis" x1="' + ML + '" y1="' + (MT + ih) + '" x2="' + (W - MR) + '" y2="' + (MT + ih) + '"/>';
    var passo = dias.length > 14 ? (W < 560 ? 5 : 3) : 1;
    dias.forEach(function (d, i) {
      if (passo > 1 && i % passo !== 0) return;
      s += '<text x="' + x(i) + '" y="' + (MT + ih + 18) + '" text-anchor="middle">' + iso2br(d).slice(0, 5) + '</text>';
    });
    s += '<text x="' + ML + '" y="' + (MT - 2) + '" class="label-strong">h-homem acumuladas</text>';
    s += '</svg>';
    s += '<div class="legend" style="margin-top:var(--s-3)">' +
      '<span class="legend__item"><span class="legend__swatch" style="background:var(--area-fill);border:1px solid var(--info)"></span>capacidade acumulada</span>' +
      '<span class="legend__item"><span class="legend__swatch" style="background:var(--accent)"></span>carga da fila (acumulada por dia)</span>' +
      '<span class="legend__item"><span class="legend__swatch" style="background:var(--risk);opacity:.5"></span>carga sem capacidade na janela</span></div>';
    host.innerHTML = s;
  }

  /* --------- ledger: a mesma curva em tabela --------------------------------
     Regra do artefacto: cada grafico tem uma tabela equivalente. Aqui sao os
     numeros do grafico de capacidade, dia a dia — capacidade acumulada, carga
     acumulada e a folga que fica entre as duas. */
  function renderTabelaCapacidade() {
    var host = $('#tabela-capacidade'); if (!host) return;
    var badge = $('#badge-capacidade');
    var curva = curvaCapacidade();
    var n = curva.dias.length;
    if (!n) {
      host.innerHTML = '<p class="note">Sem capacidade no cenário.</p>';
      if (badge) badge.textContent = '';
      return;
    }
    if (badge) badge.textContent = n + ' dias · ' + dec(curva.totalCapacidade, 1) + ' h-h de capacidade';

    var colunas = 3;
    var porCol = Math.ceil(n / colunas);
    var html = '<div class="ledger__grid">';
    for (var k = 0; k < colunas; k++) {
      var ini = k * porCol, fim = Math.min(n, ini + porCol);
      if (ini >= fim) break;
      html += '<table class="ledger__table"><thead><tr>' +
        '<th scope="col">Dia</th>' +
        '<th scope="col" class="num">Capacidade</th>' +
        '<th scope="col" class="num">Carga</th>' +
        '<th scope="col" class="num">Folga</th>' +
        '</tr></thead><tbody>';
      for (var i = ini; i < fim; i++) {
        var folga = curva.acumCap[i] - curva.acumCarga[i];
        html += '<tr><td class="mono">' + iso2br(curva.dias[i]) + '</td>' +
          '<td class="num">' + dec(curva.acumCap[i], 1) + '</td>' +
          '<td class="num">' + dec(curva.acumCarga[i], 1) + '</td>' +
          '<td class="num">' + dec(folga, 1) + '</td></tr>';
      }
      html += '</tbody></table>';
    }
    html += '</div>';
    if (curva.excesso > 0) {
      html += '<p class="note" style="margin-top:var(--s-3)">A carga que não cabe na janela: <strong>' +
        dec(curva.excesso, 1) + ' h-h</strong> — nem um dia a mais de equipa a resolve: ou entra capacidade, ou sai trabalho da janela.</p>';
    }
    host.innerHTML = html;
  }

  /* --------- gráfico 2: linha de tempo da fila (gantt) ---------------------- */
  function renderFilaChart() {
    var host = $('#chart-fila'); if (!host) return;
    var prev = previsoes();
    var W = larguraHost(host, 860);
    var ML = Math.min(150, Math.max(72, Math.round(W * 0.26)));
    var MR = Math.min(90, Math.max(58, Math.round(W * 0.20)));
    var MT = 22, rowH = 26;
    var rows = prev.length;
    var H = MT + rows * rowH + 34;
    var iw = W - ML - MR;
    var dates = [];
    prev.forEach(function (f) {
      dates.push(f.order.dataEntrada);
      dates.push(f.date || f.order.dataPrometida);
      if (f.order.dataPrometida) dates.push(f.order.dataPrometida);
    });
    var min = dates.filter(Boolean).sort()[0] || REF_DATE;
    var max = dates.filter(Boolean).sort().slice(-1)[0] || addDays(REF_DATE, 30);
    var span = Math.max(1, daysBetween(min, max));
    var x = function (d) { return ML + (daysBetween(min, d) / span) * iw; };

    var s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Linha de tempo das encomendas com data prometida">';
    var ticks = W < 560 ? 3 : 6;
    for (var k = 0; k <= ticks; k++) {
      var d = addDays(min, Math.round(span * k / ticks));
      s += '<line class="grid" x1="' + x(d) + '" y1="' + (MT - 8) + '" x2="' + x(d) + '" y2="' + (H - 30) + '"/>';
      s += '<text x="' + x(d) + '" y="' + (H - 12) + '" text-anchor="middle">' + iso2br(d).slice(0, 5) + '</text>';
    }
    prev.forEach(function (f, i) {
      var yy = MT + i * rowH;
      var est = f.date || f.order.dataPrometida || f.order.dataEntrada;
      var w = Math.max(3, x(est) - x(f.order.dataEntrada));
      var cor = f.status === 'waiting-for-kit' ? 'var(--warn)' : (f.status === 'outside-window' ? 'var(--risk)' : 'var(--ok)');
      s += '<text x="' + (ML - 10) + '" y="' + (yy + 12) + '" text-anchor="end" class="label-mono">' + esc(f.order.id) + '</text>';
      s += '<rect x="' + x(f.order.dataEntrada) + '" y="' + (yy + 4) + '" width="' + w + '" height="13" rx="4" fill="' + cor + '" opacity="0.85"/>';
      if (f.order.dataPrometida) {
        var px = x(f.order.dataPrometida);
        s += '<line x1="' + px + '" y1="' + (yy - 1) + '" x2="' + px + '" y2="' + (yy + 21) + '" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 2"/>';
      }
      s += '<text x="' + (W - MR + 8) + '" y="' + (yy + 15) + '" class="label-strong">' + (f.date ? iso2br(f.date).slice(0, 5) : 'sem data') + '</text>';
    });
    s += '</svg>';
    s += '<div class="legend" style="margin-top:var(--s-3)">' +
      '<span class="legend__item"><span class="legend__swatch" style="background:var(--ok)"></span>no prazo</span>' +
      '<span class="legend__item"><span class="legend__swatch" style="background:var(--warn)"></span>sem kit</span>' +
      '<span class="legend__item"><span class="legend__swatch" style="background:var(--risk)"></span>sem capacidade na janela</span>' +
      '<span class="legend__item"><span class="legend__swatch" style="background:var(--ink)"></span>prometida ao cliente</span></div>';
    host.innerHTML = s;
  }

  /* ---------------------------------------------------------- vista painel */
  function renderBloqueadores() {
    var r = resumo();
    var host = $('#bloqueadores');
    var itens = [];
    r.semKit.forEach(function (f) {
      var kit = kitDaOrdem(f.order);
      var det = kit.faltam.slice(0, 2).map(function (x) { return x.nome + ' (' + x.lead + ' d)'; }).join(', ');
      itens.push({ cls: 'warn', t: f.order.id + ' sem kit confirmado', b: det + (kit.faltam.length > 2 ? ' +' + (kit.faltam.length - 2) + ' itens' : '') + ' · responsável: almoxarifado' });
    });
    r.foraJanela.forEach(function (f) {
      itens.push({ cls: 'risk', t: f.order.id + ' sem capacidade na janela', b: dec(f.order.horas, 1) + ' h-h de montagem não cabem no horizonte planejado' });
    });
    r.risco.forEach(function (f) {
      itens.push({ cls: 'risk', t: f.order.id + ' escorrega para depois do prazo prometido', b: 'estimada ' + iso2br(f.date) + ' contra prometida ' + iso2br(f.order.dataPrometida) });
    });
    if (state.desvio) itens.push({ cls: 'warn', t: 'Equipa reduzida', b: state.desvio + ' montador(es) alocado(s) a serviço externo — capacidade recalculada' });
    if (!itens.length) itens.push({ cls: 'ok', t: 'Nenhum bloqueador', b: 'A fila está elegível, dentro da janela e dentro do prazo prometido.' });
    var badge = $('#badge-bloqueadores');
    if (badge) badge.textContent = itens.length + (itens.length === 1 ? ' bloqueador' : ' bloqueadores');
    host.innerHTML = itens.map(function (i) {
      return '<div class="alert alert--' + i.cls + '"><div><div class="alert__title">' + esc(i.t) + '</div><div class="alert__body">' + esc(i.b) + '</div></div></div>';
    }).join('');
  }

  function renderDecisoes() {
    var r = resumo();
    var host = $('#decisoes');
    var d = [];
    r.semKit.slice(0, 3).forEach(function (f) {
      d.push('Confirmar ou reprovar o kit de ' + f.order.id + ' — sem kit, a ordem não tem data.');
    });
    r.foraJanela.slice(0, 3).forEach(function (f) {
      d.push('Reprogramar ' + f.order.id + ' ou alocar mais capacidade antes de prometer data.');
    });
    r.risco.slice(0, 3).forEach(function (f) {
      d.push('Revisar o prazo prometido de ' + f.order.id + ' (estimada ' + iso2br(f.date) + ').');
    });
    if (!d.length) d.push('Nada pendente: a fila está promotível com a equipa atual.');
    host.innerHTML = '<ul style="margin:0;padding-left:1.1em">' + d.map(function (x) { return '<li style="margin-bottom:var(--s-2)">' + esc(x) + '</li>'; }).join('') + '</ul>';
  }

  /* ----------------------------------------------------------- vista fila */
  function renderFila() {
    var prev = previsoes();
    var tb = $('#tabela-fila tbody');
    tb.innerHTML = prev.map(function (f) {
      var st = estadoDe(f);
      var kit = kitDaOrdem(f.order);
      var kitBadge = state.kitConfirmado[f.order.id]
        ? '<span class="badge badge--ok">confirmado</span>'
        : '<span class="badge badge--warn">pendente' + (kit.faltam.length ? ' · ' + kit.faltam.length + ' item(ns)' : '') + '</span>';
      var btn = (!state.kitConfirmado[f.order.id])
        ? '<button class="btn btn--sm" data-kit="' + esc(f.order.id) + '">Confirmar kit</button>' : '';
      return '<tr>' +
        '<td class="mono">' + esc(f.order.id) + '</td>' +
        '<td>' + esc(f.order.cliente) + '<br><span class="src">' + esc(f.order.encomendaId + (f.order.fracao ? ' (' + f.order.fracao + ')' : '')) + ' · ' + esc(f.order.responsavel || 'sem responsável') + '</span></td>' +
        '<td>' + esc(f.order.equipment) + '<br><span class="src">' + esc(f.order.modelo) + ' · ' + esc(f.order.prioridade) + '</span></td>' +
        '<td class="num">' + dec(f.order.horas, 1) + '</td>' +
        '<td>' + kitBadge + '</td>' +
        '<td class="mono">' + (f.order.dataPrometida ? iso2br(f.order.dataPrometida) : '<span class="badge badge--warn">sem promessa</span>') + '</td>' +
        '<td class="mono">' + (f.date ? iso2br(f.date) : '—') + '</td>' +
        '<td><span class="badge badge--' + st.cls + '">' + esc(st.txt) + '</span>' + (f.order.nfStatus === 'pendente' ? '<br><span class="badge badge--warn">fatura pendente</span>' : '') + (f.order.notaServico === 'pendente' ? '<br><span class="badge badge--warn">nota pendente</span>' : '') + '</td>' +
        '<td class="num">' + brl(f.order.horas * RATE) + '</td>' +
        '<td>' + (btn || '<span class="src">—</span>') + '</td>' +
        '</tr>';
    }).join('');
    var elegiveis = prev.filter(function (f) { return f.status === 'scheduled'; }).length;
    $('#badge-fila').textContent = elegiveis + ' elegíveis · ' + prev.length + ' no total';
    var sel = $('#sel-ordem');
    if (!sel.options.length) {
      sel.innerHTML = orders.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.id) + ' · ' + esc(o.equipment) + '</option>'; }).join('');
    }
    if (!state.ordemSel) state.ordemSel = orders[0] ? orders[0].id : null;
    sel.value = state.ordemSel;
    renderRoteiro();
  }

  function renderRoteiro() {
    var host = $('#roteiro'); if (!host) return;
    var o = orders.filter(function (x) { return x.id === state.ordemSel; })[0];
    if (!o) { host.innerHTML = '<p class="note">Sem encomenda selecionada.</p>'; return; }
    var etapas = etapasDoModelo(o.modelo);
    var total = etapas.reduce(function (a, t) { return a + t.minutos_padrao; }, 0) / 60;
    var kit = kitDaOrdem(o);
    var html = '<div class="row" style="margin-bottom:var(--s-3)"><span class="badge badge--accent">' + esc(o.equipment) + '</span>' +
      '<span class="badge badge--neutral">' + esc(o.modelo) + '</span>' +
      '<span class="note">Soma das horas de referência: <strong>' + dec(total, 1) + ' h</strong>' +
      ' · a encomenda tem ' + dec(o.horas, 1) + ' h em carteira' +
      (o.horas > total + 0.05 ? ' <span class="badge badge--warn">acima do roteiro</span>' : '') + '</span></div>';

    html += '<div class="table-wrap"><table><thead><tr><th scope="col">Etapa</th><th scope="col" class="num">Min. padrão</th>' +
      '<th scope="col" class="num">H</th><th scope="col" class="num">Amostras</th><th scope="col">Faixa observada</th></tr></thead><tbody>';
    etapas.forEach(function (t) {
      html += '<tr><td>' + esc(rotuloEtapa(t.etapa)) + '</td><td class="num">' + dec(t.minutos_padrao) + '</td><td class="num">' + dec(t.minutos_padrao / 60, 1) + '</td>' +
        '<td class="num">' + dec(t.n_amostras) + '</td><td class="mono">' + dec(t.min) + '–' + dec(t.max) + ' min</td></tr>';
    });
    html += '</tbody></table></div>';

    html += '<h4 style="margin:var(--s-4) 0 var(--s-2);font-size:var(--t-base)">Insumos do modelo (' + bomDoModelo(o.modelo).itens.length + ')</h4>';
    html += '<p class="note">' + bomDoModelo(o.modelo).itens.map(function (i) { return esc(i.sku); }).join(' · ') + '</p>';

    if (kit.bloqueios.length) {
      html += '<div class="alert alert--warn" style="margin-top:var(--s-4)"><div><div class="alert__title">Kit bloqueado — ' +
        kit.bloqueios.length + ' insumo(s) obrigatório(s) em falta</div><div class="alert__body">' +
        kit.bloqueios.map(function (b) { return esc(b.sku) + ' (' + esc(b.criticidade) + ', lead time ' + dec(b.lead) + ' d)'; }).join(' · ') +
        ' — enquanto faltar, a encomenda fica fora da fila e sem data (RN-01).</div></div></div>';
    }

    html += '<div class="alert alert--info" style="margin-top:var(--s-4)"><div><div class="alert__title">Roteiro de referência — procedimento padrão do skid de incêndio</div>' +
      '<div class="alert__body">8 etapas, ' + dec(referenciaHoras(), 1) + ' h de referência (revisão R1; a R2 reduz BOMBAS de 4 h para 3 h). ' +
      'Áreas: Almoxarifado → Fabricação mecânica → Montagem mecânica → Montagem elétrica → Acabamento → Testes e supervisão. ' +
      'Fonte: apps/pcp/src/mockRouting.ts. É o método real; as linhas acima são o conjunto sintético do modelo.</div></div></div>';
    host.innerHTML = html;
  }

  /* -------------------------------------------------------- vista materiais */
  function renderMateriais() {
    var criticos = materials.filter(function (m) { return String(m.criticidade).toLowerCase().indexOf('alta') >= 0 || String(m.criticidade).toLowerCase().indexOf('crit') >= 0; });
    var lista = (criticos.length ? criticos : materials).slice().sort(function (a, b) { return num(b.lead_time_dias) - num(a.lead_time_dias); }).slice(0, 10);
    var hostM = $('#chart-materiais');
    var W = larguraHost(hostM, 860);
    var ML = Math.min(210, Math.max(96, Math.round(W * 0.40)));
    var MR = 60, rowH = 26, MT = 18;
    var H = MT + lista.length * rowH + 20;
    var maxL = Math.max.apply(null, lista.map(function (m) { return num(m.lead_time_dias); }).concat([1]));
    var iw = W - ML - MR;
    var s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Lead time dos insumos críticos">';
    lista.forEach(function (m, i) {
      var yy = MT + i * rowH;
      var w = (num(m.lead_time_dias) / maxL) * iw;
      var cor = num(m.lead_time_dias) >= 30 ? 'var(--risk)' : (num(m.lead_time_dias) >= 14 ? 'var(--warn)' : 'var(--ok)');
      s += '<text x="' + (ML - 10) + '" y="' + (yy + 14) + '" text-anchor="end">' + esc(m.sku) + '</text>';
      s += '<rect x="' + ML + '" y="' + (yy + 3) + '" width="' + Math.max(2, w) + '" height="13" rx="4" fill="' + cor + '" opacity="0.88"/>';
      s += '<text x="' + (ML + w + 8) + '" y="' + (yy + 14) + '" class="label-strong">' + dec(m.lead_time_dias) + ' d</text>';
    });
    s += '</svg>';
    $('#chart-materiais').innerHTML = s;

    /* cobertura de estoque: quantos skids o estoque atual sustenta */
    var cob = materials.map(function (m) {
      var cons = num(m.consumo_por_skid);
      return { m: m, cobertura: cons > 0 ? num(m.estoque_atual) / cons : 0 };
    }).sort(function (a, b) { return a.cobertura - b.cobertura; }).slice(0, 12);
    var hostE = $('#chart-estoque');
    var W2 = larguraHost(hostE, 420);
    var ML2 = Math.min(150, Math.max(88, Math.round(W2 * 0.36)));
    var rowH2 = 24, MT2 = 16;
    var H2 = MT2 + cob.length * rowH2 + 16;
    var maxC = Math.max.apply(null, cob.map(function (c) { return c.cobertura; }).concat([1]));
    var s2 = '<svg class="chart" viewBox="0 0 ' + W2 + ' ' + H2 + '" role="img" aria-label="Cobertura de estoque em número de skids">';
    cob.forEach(function (c, i) {
      var yy = MT2 + i * rowH2;
      var w = (c.cobertura / maxC) * (W2 - ML2 - 46);
      var cor = c.cobertura < 1 ? 'var(--risk)' : (c.cobertura < 3 ? 'var(--warn)' : 'var(--ok)');
      s2 += '<text x="' + (ML2 - 8) + '" y="' + (yy + 13) + '" text-anchor="end" class="label-mono">' + esc(c.m.sku) + '</text>';
      s2 += '<rect x="' + ML2 + '" y="' + (yy + 3) + '" width="' + Math.max(2, w) + '" height="11" rx="3" fill="' + cor + '" opacity="0.88"/>';
      s2 += '<text x="' + (ML2 + w + 6) + '" y="' + (yy + 13) + '" class="label-strong">' + dec(c.cobertura, 1) + '</text>';
    });
    s2 += '</svg>';
    $('#chart-estoque').innerHTML = s2 + '<p class="note" style="margin-top:var(--s-2)">Skids que o estoque atual sustenta, por insumo. Abaixo de 1 significa que o estoque não cobre uma unidade.</p>';

    /* tabela de insumos por encomenda */
    var linhas = [];
    orders.forEach(function (o) {
      var kit = kitDaOrdem(o);
      kit.itens.forEach(function (it) {
        var m = materialPorSku(it.sku);
        if (!m) return;
        var disp = num(m.estoque_atual) >= it.qtd;
        linhas.push({
          sku: it.sku, desc: it.nome, os: o.id, qtd: it.qtd,
          lead: num(m.lead_time_dias), disp: disp,
          crit: m.criticidade, fornec: m.fornecedor
        });
      });
    });
    var pendentes = linhas.filter(function (l) { return !l.disp; });
    $('#tabela-materiais tbody').innerHTML = linhas.map(function (l) {
      return '<tr>' +
        '<td class="mono">' + esc(l.sku) + '</td>' +
        '<td>' + esc(l.desc) + '<br><span class="src">' + esc(l.fornec || '') + '</span></td>' +
        '<td class="mono">' + esc(l.os) + '</td>' +
        '<td class="num">' + dec(l.qtd, 1) + '</td>' +
        '<td class="num">' + dec(l.lead) + ' d</td>' +
        '<td>' + (l.disp ? '<span class="badge badge--ok">disponível</span>' : '<span class="badge badge--risk">em falta</span>') + '</td>' +
        '<td><span class="badge badge--' + (String(l.crit).toLowerCase().indexOf('alta') >= 0 ? 'risk' : 'neutral') + '">' + esc(l.crit) + '</span></td>' +
        '</tr>';
    }).join('');
    $('#badge-materiais').textContent = pendentes.length + ' linhas em falta · ' + linhas.length + ' avaliadas';

    var kpis = [
      { label: 'Itens em falta', value: String(pendentes.length), unit: '', delta: 'linhas de BOM sem estoque', cls: pendentes.length ? 'risk' : 'ok' },
      { label: 'Lead time máximo', value: String(Math.max.apply(null, materials.map(function (m) { return num(m.lead_time_dias); }).concat([0]))), unit: ' d', delta: 'do insumo mais lento', cls: 'warn' },
      { label: 'Insumos críticos', value: String(criticos.length), unit: '', delta: 'marcados como criticidade alta', cls: 'info' },
      { label: 'Cobertura mínima', value: dec(Math.min.apply(null, cob.map(function (c) { return c.cobertura; }).concat([0])), 1), unit: ' skid', delta: 'estoque do insumo mais apertado', cls: 'warn' }
    ];
    $('#kpis-materiais').innerHTML = kpis.map(function (c) {
      return '<div class="card kpi kpi--' + c.cls + '"><span class="kpi__label">' + esc(c.label) + '</span><span class="kpi__value">' + c.value + '<small>' + esc(c.unit) + '</small></span><span class="kpi__delta">' + esc(c.delta) + '</span></div>';
    }).join('');
  }

  /* ------------------------------------------------------ vista instalações */
  function renderInstalacoes() {
    var fases = [
      { k: 'estoque', t: 'Estoque', d: 'Insumos suficientes para o skid' },
      { k: 'kit',      t: 'Kit conferido', d: 'Almoxarifado confirma' },
      { k: 'montagem', t: 'Montagem', d: 'Roteiro executado' },
      { k: 'pronto',   t: 'Pronto', d: 'Testes e liberação' },
      { k: 'sla',      t: 'SLA', d: 'Prazo prometido ao cliente' },
      { k: 'instalado',t: 'Instalado', d: 'No site, com equipa' }
    ];
    var ordensPorCliente = {};
    orders.forEach(function (o) { (ordensPorCliente[o.cliente] = ordensPorCliente[o.cliente] || []).push(o); });
    var prev = previsoes();

    var html = '<div class="table-wrap"><table><thead><tr><th scope="col">Cliente</th>' +
      fases.map(function (f) { return '<th scope="col">' + esc(f.t) + '</th>'; }).join('') + '</tr></thead><tbody>';
    installations.forEach(function (ins) {
      var os = ordensPorCliente[ins.cliente] || [];
      var prevIns = prev.filter(function (f) { return os.indexOf(f.order) >= 0; });
      var comKit = prevIns.filter(function (f) { return state.kitConfirmado[f.order.id]; }).length;
      var comData = prevIns.filter(function (f) { return f.status === 'scheduled'; }).length;
      var pronta = prevIns.filter(function (f) { return f.status === 'scheduled' && f.order.status === 'concluida'; }).length;
      var estado = [
        os.length ? 'ok' : 'neutral',
        comKit === os.length && os.length ? 'ok' : (comKit ? 'warn' : 'risk'),
        comData ? 'ok' : 'warn',
        pronta ? 'ok' : 'neutral',
        ins.status_instalacao ? 'info' : 'neutral',
        String(ins.status_instalacao || '').toLowerCase().indexOf('instal') >= 0 ? 'ok' : 'neutral'
      ];
      html += '<tr><td><strong>' + esc(ins.cliente) + '</strong><br><span class="src">' + esc(ins.equipamentos || '') + '</span></td>';
      estado.forEach(function (cls, i) {
        var marca = cls === 'ok' ? '●' : (cls === 'risk' ? '✕' : (cls === 'warn' ? '◐' : (cls === 'info' ? '◆' : '○')));
        html += '<td style="text-align:center"><span class="badge badge--' + cls + '">' + marca + '</span></td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table></div>';
    html += '<div class="legend" style="margin-top:var(--s-3)">' +
      '<span class="legend__item">● concluído</span><span class="legend__item">◐ em curso</span>' +
      '<span class="legend__item">✕ bloqueado</span><span class="legend__item">◆ prazo em risco</span><span class="legend__item">○ ainda não chega</span></div>';
    $('#cadeia').innerHTML = html;

    $('#tabela-instalacoes tbody').innerHTML = installations.map(function (ins) {
      var st = String(ins.status_instalacao || '').toLowerCase();
      var cls = st.indexOf('instal') >= 0 ? 'ok' : (st.indexOf('atras') >= 0 || st.indexOf('risco') >= 0 ? 'risk' : 'neutral');
      return '<tr>' +
        '<td><strong>' + esc(ins.cliente) + '</strong></td>' +
        '<td>' + esc(ins.cidade || '') + (ins.uf ? ' / ' + esc(ins.uf) : '') + '</td>' +
        '<td>' + esc(ins.tipo_instalacao || '') + '</td>' +
        '<td>' + esc(ins.equipamentos || '') + '</td>' +
        '<td class="num">' + dec(ins.skids) + '</td>' +
        '<td class="num">' + dec(ins.janela_instalacao_dias) + ' d</td>' +
        '<td class="num">' + dec(ins.equipa_instalacao) + '</td>' +
        '<td><span class="badge badge--' + cls + '">' + esc(ins.status_instalacao || '—') + '</span></td>' +
        '</tr>';
    }).join('');
    $('#badge-instalacoes').textContent = installations.length + ' instalações · ' +
      installations.reduce(function (a, i) { return a + num(i.skids); }, 0) + ' skids';
  }

  /* ---------------------------------------------------------- vista custo */
  function renderCusto() {
    var prev = previsoes();
    var porOrdem = prev.map(function (f) { return { id: f.order.id, h: f.order.horas, custo: f.order.horas * RATE, cliente: f.order.cliente }; });
    var hostC = $('#chart-custo');
    var W = larguraHost(hostC, 860);
    var ML = Math.min(150, Math.max(84, Math.round(W * 0.24)));
    var MR = Math.min(90, Math.max(62, Math.round(W * 0.22)));
    var rowH = 26, MT = 18;
    var H = MT + porOrdem.length * rowH + 20;
    var maxC = Math.max.apply(null, porOrdem.map(function (o) { return o.custo; }).concat([1]));
    var s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Custo de mão de obra por encomenda">';
    porOrdem.forEach(function (o, i) {
      var yy = MT + i * rowH;
      var w = (o.custo / maxC) * (W - ML - MR);
      s += '<text x="' + (ML - 10) + '" y="' + (yy + 14) + '" text-anchor="end" class="label-mono">' + esc(o.id) + '</text>';
      s += '<rect x="' + ML + '" y="' + (yy + 3) + '" width="' + Math.max(2, w) + '" height="13" rx="4" fill="var(--accent)" opacity="0.88"/>';
      s += '<text x="' + (ML + w + 8) + '" y="' + (yy + 14) + '" class="label-strong">' + brl(o.custo) + '</text>';
    });
    s += '</svg>';
    $('#chart-custo').innerHTML = s + '<p class="note" style="margin-top:var(--s-2)">Valor da hora de referência: <strong>' + brl(RATE) + '</strong> — premissa declarada, não valor praticado pela TW.</p>';

    /* horas por etapa do modelo do roteiro */
    var sel = $('#in-modelo');
    if (!sel.options.length) {
      sel.innerHTML = listaModelos().map(function (m) { return '<option value="' + esc(m.code) + '">' + esc(m.nome) + ' (' + esc(m.code) + ')</option>'; }).join('');
    }
    var codigo = sel.value || (listaModelos()[0] ? listaModelos()[0].code : '');
    var etapas = etapasDoModelo(codigo);
    var modeloNome = (listaModelos().filter(function (m) { return m.code === codigo; })[0] || {}).nome || codigo;
    var hostS = $('#chart-etapas');
    var W2 = larguraHost(hostS, 420);
    var ML2 = Math.min(140, Math.max(84, Math.round(W2 * 0.40)));
    var rowH2 = 24, MT2 = 16;
    var corte = W2 < 520 ? 11 : 15;
    var H2 = MT2 + etapas.length * rowH2 + 16;
    var maxH = Math.max.apply(null, etapas.map(function (x) { return x.minutos_padrao / 60; }).concat([1]));
    var s2 = '<svg class="chart" viewBox="0 0 ' + W2 + ' ' + H2 + '" role="img" aria-label="Horas de referência por etapa">';
    etapas.forEach(function (x, i) {
      var yy = MT2 + i * rowH2;
      var h = x.minutos_padrao / 60;
      var w = (h / maxH) * (W2 - ML2 - 56);
      s2 += '<text x="' + (ML2 - 8) + '" y="' + (yy + 13) + '" text-anchor="end" class="label-mono">' + esc(rotuloEtapa(x.etapa).slice(0, corte)) + '</text>';
      s2 += '<rect x="' + ML2 + '" y="' + (yy + 2) + '" width="' + Math.max(2, w) + '" height="12" rx="3" fill="var(--s2)" opacity="0.9"/>';
      s2 += '<text x="' + (ML2 + w + 6) + '" y="' + (yy + 13) + '" class="label-strong">' + dec(h, 1) + ' h</text>';
    });
    s2 += '</svg>';
    $('#chart-etapas').innerHTML = s2 + '<p class="note" style="margin-top:var(--s-2)">' + esc(modeloNome) + ' (' + esc(codigo) + ') — horas de referência do conjunto sintético.</p>';

    var totalCusto = porOrdem.reduce(function (a, o) { return a + o.custo; }, 0);
    var porCliente = {};
    porOrdem.forEach(function (o) { porCliente[o.cliente] = (porCliente[o.cliente] || 0) + o.custo; });
    var kpis = [
      { label: 'Custo total em carteira', value: brl(totalCusto), unit: '', delta: 'mão de obra de referência × valor da hora', cls: 'info' },
      { label: 'Clientes em carteira', value: String(Object.keys(porCliente).length), unit: '', delta: 'encomendas agrupadas por cliente', cls: 'info' },
      { label: 'Custo médio por encomenda', value: brl(porOrdem.length ? totalCusto / porOrdem.length : 0), unit: '', delta: 'referência para orçamento', cls: 'info' },
      { label: 'Custo em risco', value: brl(resumo().custoRisco), unit: '', delta: 'encomendas fora do prazo prometido', cls: resumo().custoRisco ? 'warn' : 'ok' }
    ];
    $('#kpis-custo').innerHTML = kpis.map(function (c) {
      return '<div class="card kpi kpi--' + c.cls + '"><span class="kpi__label">' + esc(c.label) + '</span><span class="kpi__value">' + c.value + '<small>' + esc(c.unit) + '</small></span><span class="kpi__delta">' + esc(c.delta) + '</span></div>';
    }).join('');

    renderOrcamento();
  }

  function renderOrcamento() {
    var codigo = $('#in-modelo').value || (listaModelos()[0] ? listaModelos()[0].code : '');
    var qtd = Math.max(1, num($('#in-qtd').value, 1));
    var prazo = Math.max(1, num($('#in-prazo').value, 30));
    var margem = num($('#in-margem').value, 25) / 100;
    var m = (listaModelos().filter(function (x) { return x.code === codigo; })[0] || { nome: codigo });
    var etapas = etapasDoModelo(codigo);
    var hPorSkid = etapas.reduce(function (a, t) { return a + t.minutos_padrao; }, 0) / 60;
    var hhTotal = hPorSkid * qtd;
    var custoHh = hhTotal * RATE;

    /* data de entrega a partir da capacidade acumulada */
    var cap = capacidadeEfetiva();
    var acum = 0, dataPronto = null;
    for (var i = 0; i < cap.length; i++) {
      acum += cap[i].disponivel;
      if (acum >= hhTotal) { dataPronto = cap[i].date; break; }
    }
    var prontoEm = dataPronto ? daysBetween(REF_DATE, dataPronto) : null;
    var cabe = dataPronto !== null && prontoEm !== null && prontoEm <= prazo;

    var html = '';
    html += '<div class="alert alert--' + (cabe ? 'ok' : 'warn') + '">' +
      '<div><div class="alert__title">' + (cabe ? 'O prazo pedido cabe na capacidade' : 'O prazo pedido não cabe na capacidade planejada') + '</div>' +
      '<div class="alert__body">' + (dataPronto
        ? 'Com a equipa atual, ' + qtd + ' ' + (qtd === 1 ? 'unidade' : 'unidades') + ' de ' + esc(m.nome) + ' ficam prontas a partir de ' + iso2br(dataPronto) + ' (' + prontoEm + ' dias).'
        : 'A capacidade da janela não cobre ' + dec(hhTotal, 1) + ' h-h.') + '</div></div></div>';

    var linhas = [
      ['Horas de referência por skid', dec(hPorSkid, 1) + ' h'],
      ['Horas-homem do pedido', dec(hhTotal, 1) + ' h'],
      ['Custo de mão de obra (' + brl(RATE) + '/h)', brl(custoHh)],
      ['Custo de materiais', 'sem tabela de preços — lacuna declarada'],
      ['Margem alvo', dec(margem * 100, 0) + '%'],
      ['Preço a propor (mão de obra, sem materiais)', brl(custoHh / (1 - margem))]
    ];
    html += '<div class="card"><div class="card__body"><table><tbody>';
    linhas.forEach(function (l) {
      html += '<tr><td>' + esc(l[0]) + '</td><td class="num" style="font-weight:600">' + esc(l[1]) + '</td></tr>';
    });
    html += '</tbody></table></div></div>';
    html += '<p class="note">O preço não inclui materiais: o repositório não tem tabela de preços, e inventar um valor seria apresentar um número sem lastro. O cálculo real de materiais entra quando a TW passar a lista.</p>';
    $('#orcamento').innerHTML = html;
  }

  /* ---------------------------------------------------------- vista limites */
  function renderLimites() {
    var html = '';
    html += '<div class="alert alert--ok"><div><div class="alert__title">Método — vem do repositório e é verificável</div>' +
      '<div class="alert__body">Motor de previsão FIFO por capacidade acumulada (apps/pcp/src/production.ts). Roteiro R1/R2 do skid de incêndio e R1 do painel de comando, com áreas responsáveis, materiais, checklists e passagens (apps/pcp/src/mockRouting.ts). Regras de negócio RN-01 a RN-06 (docs/solucao/requisitos-pcp.md).</div></div></div>';
    html += '<div class="alert alert--warn"><div><div class="alert__title">Número — premissa de demonstração</div>' +
      '<div class="alert__body">Horas de referência, valor da hora, lead times, estoque, prazos prometidos e valores de encomenda são sintéticos. Não têm lastro na operação da TW: existem para mostrar o raciocínio, não para decidir preço. Substituem-se pela linha de base medida na visita técnica.</div></div></div>';
    html += '<div class="alert alert--info"><div><div class="alert__title">Códigos e português</div>' +
      '<div class="alert__body">Os identificadores de insumo (EST-BASE, BOM-DIESEL, HID-VALVULA…) são os do roteiro real do skid de incêndio. Nomes de clientes, unidades e montadores nos dados sintéticos são fictícios.</div></div></div>';
    html += '<h3 style="font-size:var(--t-md);margin:var(--s-4) 0 var(--s-2)">O que este protótipo ainda não faz</h3>' +
      '<ul style="color:var(--ink-2)"><li>Não guarda histórico de revisões de prazo (RF-08) nem regista quem revoga.</li>' +
      '<li>Não tem apontamento de tempos pelo montador (RF-06) — os apontamentos aqui são sintéticos.</li>' +
      '<li>Não sincroniza entre arquivos nem entre equipamentos: é um artefacto local, por desenho.</li>' +
      '<li>Não substitui a folha de ordem de serviço nem o ERP — é a camada de decisão à volta deles.</li></ul>';
    $('#limites').innerHTML = html;

    var corpo = $('#dlg-limite-body');
    if (corpo) {
      corpo.innerHTML =
        '<h3>O que é real</h3><p>O método: motor de previsao FIFO por capacidade acumulada, ' +
        'roteiro por etapa com areas, materiais e passagens, e as regras RN-01 a RN-06. ' +
        'Estes vivem no repositorio e podem ser lidos linha a linha.</p>' +
        '<h3>O que nao e real</h3><p>Os numeros: horas de referencia, valor da hora, lead times, ' +
        'estoque, prazos prometidos e valores de encomenda sao sinteticos. Nao tem lastro na operacao da TW: ' +
        'existem para mostrar o raciocinio, nao para decidir preco. Substituem-se pela linha de base ' +
        'medida na visita tecnica.</p>' +
        '<h3>Quem continua</h3><p>A equipa do GP SENAI 2026 fecha as 12 perguntas de ' +
        'o guião da visita técnica (retirado do repositório) e converte a linha de base em dado. ' +
        'undefined da TW valida o processo real contra o roteiro R1/R2.</p>';
    }

    var fontes = [
      ['apps/pcp/src/production.ts', 'forecastOrders — FIFO por capacidade acumulada; estados waiting-for-kit, scheduled, outside-window'],
      ['apps/pcp/src/mockRouting.ts', 'Roteiro R1/R2 do skid de incêndio (8 etapas, 24 h) e R1 do painel de comando (3 etapas, 12 h)'],
      ['apps/pcp/src/routing.ts', 'Tipos do modelo de roteiro: revisão, etapas, materiais, checklist, passagem'],
      ['docs/solucao/requisitos-pcp.md', 'RF-01 a RF-09, RNF-01 a RNF-05, RN-01 a RN-06'],
      ['docs/guia-vsm.md', 'VSM do estado atual, o que observar na visita técnica'],
      ['docs/datasets/dataset-catalog.md', 'Dicionário de dados dos conjuntos sintéticos usados aqui']
    ];
    $('#fontes').innerHTML = '<table><tbody>' + fontes.map(function (f) {
      return '<tr><td class="mono" style="white-space:nowrap">' + esc(f[0]) + '</td><td>' + esc(f[1]) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  /* =============================================================== EVENTOS */
  function irPara(vista) {
    state.vista = vista;
    $$('.tab').forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.view === vista)); });
    $$('.view').forEach(function (v) { v.hidden = v.id !== 'view-' + vista; });
    var alvo = $('#view-' + vista);
    if (alvo) alvo.focus({ preventScroll: true });
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#' + vista);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderTudo();
  }

  function renderTudo() {
    renderKpis();
    renderCapacidade();
    renderTabelaCapacidade();
    renderFilaChart();
    renderBloqueadores();
    renderDecisoes();
    renderFila();
    renderMateriais();
    renderInstalacoes();
    renderCusto();
    renderLimites();
    var ref = $('#data-ref'); if (ref) ref.textContent = iso2br(REF_DATE);
    var el = $('#estado-simulacao');
    if (el) el.textContent = state.desvio ? 'Cenário: ' + state.desvio + ' montador alocado a serviço externo' : 'Cenário: equipa completa';
  }

  /* Ao redimensionar a janela, os graficos sao redesenhados a 1:1 com a
     nova largura util, para que os rotulos continuem legiveis. */
  var timerResize = null;
  window.addEventListener('resize', function () {
    if (timerResize) window.clearTimeout(timerResize);
    timerResize = window.setTimeout(function () { renderTudo(); }, 150);
  });

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var tab = t.closest && t.closest('[data-view]');
    if (tab && tab.classList.contains('tab')) { irPara(tab.dataset.view); return; }
    var go = t.closest && t.closest('[data-go]');
    if (go) { irPara(go.dataset.go); return; }
    var kit = t.closest && t.closest('[data-kit]');
    if (kit) {
      state.kitConfirmado[kit.dataset.kit] = true;
      announce('Kit de ' + kit.dataset.kit + ' confirmado. Fila recalculada.');
      renderTudo();
      return;
    }
    var close = t.closest && t.closest('[data-close]');
    if (close) { var dlg = $('#dlg-limite'); if (dlg && dlg.open) dlg.close(); return; }
  });

  /* O tema e unico (escuro). O que se alterna aqui e a grelha tecnica de
     fundo do mood board — a malha laranja de 48 px. */
  var btnGrelha = $('#btn-grelha');
  if (btnGrelha) btnGrelha.addEventListener('click', function () {
    var el = document.documentElement;
    var ligada = el.getAttribute('data-grelha') !== 'off';
    el.setAttribute('data-grelha', ligada ? 'off' : 'on');
    btnGrelha.setAttribute('aria-pressed', String(!ligada));
    announce('Grelha tecnica ' + (!ligada ? 'ligada' : 'desligada') + '.');
  });

  var bConf = $('#btn-confirmar-kit');
  if (bConf) bConf.addEventListener('click', function () {
    var pend = orders.filter(function (o) { return !state.kitConfirmado[o.id]; });
    if (!pend.length) { announce('Não há kits pendentes.'); return; }
    pend.forEach(function (o) { state.kitConfirmado[o.id] = true; });
    announce('Kit de ' + pend[0].id + ' confirmado. ' + pend.length + ' encomendas entraram na fila.');
    renderTudo();
  });

  var bDesv = $('#btn-desviar');
  if (bDesv) bDesv.addEventListener('click', function () {
    state.desvio = Math.min(state.desvio + 1, 3);
    announce('Um montador alocado a serviço externo. Capacidade recalculada.');
    renderTudo();
  });

  var bRep = $('#btn-repor');
  if (bRep) bRep.addEventListener('click', function () {
    state.desvio = Math.max(0, state.desvio - 1);
    announce('Equipa reposta. Capacidade recalculada.');
    renderTudo();
  });

  var bReset = $('#btn-reset');
  if (bReset) bReset.addEventListener('click', function () {
    state.desvio = 0;
    orders.forEach(function (o) { state.kitConfirmado[o.id] = o.kitConfirmado; });
    announce('Cenário inicial reposto.');
    renderTudo();
  });

  var selOrdem = $('#sel-ordem');
  if (selOrdem) selOrdem.addEventListener('change', function () { state.ordemSel = selOrdem.value; renderRoteiro(); });

  var selModelo = $('#in-modelo');
  if (selModelo) selModelo.addEventListener('change', function () { renderCusto(); });
  ['#in-qtd', '#in-prazo', '#in-margem'].forEach(function (sel) {
    var e = $(sel); if (e) e.addEventListener('input', function () { renderOrcamento(); });
  });

  var btnLimite = $('#btn-limite');
  if (btnLimite) btnLimite.addEventListener('click', function () {
    var d = $('#dlg-limite');
    if (d && typeof d.showModal === 'function') { d.showModal(); announce('Limite do protótipo aberto.'); }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { var d = $('#dlg-limite'); if (d && d.open) d.close(); }
  });

  /* navegação entre vistas com as setas (padrão ARIA para tablist) */
  $$('.tab').forEach(function (tab, i, lista) {
    tab.addEventListener('keydown', function (ev) {
      var alvo = null;
      if (ev.key === 'ArrowRight') alvo = lista[(i + 1) % lista.length];
      else if (ev.key === 'ArrowLeft') alvo = lista[(i - 1 + lista.length) % lista.length];
      else if (ev.key === 'Home') alvo = lista[0];
      else if (ev.key === 'End') alvo = lista[lista.length - 1];
      if (!alvo) return;
      ev.preventDefault();
      alvo.focus();
      irPara(alvo.dataset.view);
    });
  });

  /* arranque */
  renderNarrativa();
  renderTudo();

  /* deep-link: prototypes/plano/index.html#materiais abre essa vista */
  (function () {
    var validas = ['painel', 'fila', 'materiais', 'instalacoes', 'custo', 'limites'];
    function daHash() {
      var h = (window.location.hash || '').replace('#', '');
      if (h && validas.indexOf(h) >= 0 && h !== state.vista) irPara(h);
    }
    window.addEventListener('hashchange', daHash);
    daHash();
  })();
})();
