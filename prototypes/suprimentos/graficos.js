/* PAUTA · Suprimentos e Chão — desenhos em SVG.
   Os numeros do protótipo nao aparecem como uma parede de algarismos: cada
   um vira uma forma — um anel, uma pilha, um conjunto de colunas — e o valor
   exacto fica escrito na legenda do desenho.
   Sem dependencias, sem rede, sem CDN: SVG gerado em memoria e injetado no
   DOM. O app.js tem sempre uma alternativa (graficoSimples) caso este
   ficheiro nao carregue — a informacao nunca desaparece. */

window.GRAFICOS = (function () {
  'use strict';

  var seq = 0;
  function uid(prefix) { seq += 1; return prefix + '-' + seq; }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function num(v) {
    var n = Number(v);
    return isFinite(n) ? n : 0;
  }

  /* Um gradiente com a mesma cor: opaco de um lado, mais apagado do outro.
     E a iluminacao: o desenho tem volume sem mudar de matiz. */
  function defsGradiente(gid, cor, de, para) {
    return '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + cor + '" stop-opacity="' + de + '"/>' +
      '<stop offset="1" stop-color="' + cor + '" stop-opacity="' + para + '"/>' +
      '</linearGradient></defs>';
  }

  /* ------------------------------------------------------------- anel */
  /* Anel de progresso: quanto esta compromises, quanto esta ocupado. */
  function anel(o) {
    o = o || {};
    var tam = num(o.tamanho) || 84;
    var esp = num(o.espessura) || 9;
    var pct = Math.max(0, Math.min(100, num(o.valor)));
    var cor = o.cor || 'var(--info)';
    var r = (tam - esp) / 2;
    var cx = tam / 2, cy = tam / 2;
    var C = 2 * Math.PI * r;
    var arco = C * pct / 100;
    var gid = uid('anel');
    var desc = o.descricao || (o.rotulo ? o.rotulo : Math.round(pct) + '%');
    var s = [];
    s.push('<svg class="gfx gfx--anel" viewBox="0 0 ' + tam + ' ' + tam + '" width="' + tam + '" height="' + tam +
      '" role="img" aria-label="' + esc(desc) + '">');
    s.push('<title>' + esc(desc) + '</title>');
    s.push(defsGradiente(gid, cor, 1, 0.42));
    s.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--aco)" stroke-opacity=".4" stroke-width="' + esp + '"/>');
    if (arco > 0) {
      s.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="url(#' + gid + ')" stroke-width="' + esp +
        '" stroke-linecap="round" stroke-dasharray="' + arco.toFixed(2) + ' ' + (C - arco + 0.01).toFixed(2) +
        '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>');
    }
    if (o.rotulo) {
      s.push('<text class="gfx__rotulo" x="' + cx + '" y="' + cy + '" text-anchor="middle" dominant-baseline="central">' + esc(o.rotulo) + '</text>');
    }
    s.push('</svg>');
    return s.join('');
  }

  /* ------------------------------------------------------------ donut */
  /* Mesma leitura do anel, com o rotulo por fora: o desenho ocupa o sitio
     e o numero exacto fica na legenda ao lado. */
  function donut(o) {
    o = o || {};
    var tam = num(o.tamanho) || 84;
    var esp = num(o.espeszura) || num(o.espesura) || 9;
    var pct = Math.max(0, Math.min(100, num(o.valor)));
    var cor = o.cor || 'var(--info)';
    var r = (tam - esp) / 2;
    var cx = tam / 2, cy = tam / 2;
    var C = 2 * Math.PI * r;
    var arco = C * pct / 100;
    var gid = uid('donut');
    var desc = o.descricao || (o.rotulo ? o.rotulo : Math.round(pct) + '%');
    var s = [];
    s.push('<svg class="gfx gfx--donut" viewBox="0 0 ' + tam + ' ' + tam + '" width="' + tam + '" height="' + tam +
      '" role="img" aria-label="' + esc(desc) + '">');
    s.push('<title>' + esc(desc) + '</title>');
    s.push(defsGradiente(gid, cor, 1, 0.45));
    s.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--aco)" stroke-opacity=".4" stroke-width="' + esp + '"/>');
    if (arco > 0) {
      s.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="url(#' + gid + ')" stroke-width="' + esp +
        '" stroke-linecap="round" stroke-dasharray="' + arco.toFixed(2) + ' ' + (C - arco + 0.01).toFixed(2) +
        '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>');
    }
    if (o.rotulo) {
      s.push('<text class="gfx__rotulo" x="' + cx + '" y="' + cy + '" text-anchor="middle" dominant-baseline="central">' + esc(o.rotulo) + '</text>');
    }
    s.push('</svg>');
    return s.join('');
  }

  /* ------------------------------------------------------------ pilha */
  /* Uma barra dividida pelas partes que a compoem: onde esta o valor em
     jogo, por bloco da cadeia. As pontas sao redondas (o CSS arredonda o
     svg); a altura e o apoio no gesto do dedo. */
  function pilha(o) {
    o = o || {};
    var altura = num(o.altura) || 12;
    var L = 1000;
    var partes = (o.partes || []).filter(function (p) { return num(p.valor) > 0; });
    var total = num(o.total);
    if (!total) {
      total = partes.reduce(function (a, p) { return a + num(p.valor); }, 0);
    }
    var desc = o.descricao || 'Composicao';
    var s = [];
    s.push('<svg class="gfx gfx--pilha" viewBox="0 0 ' + L + ' ' + altura + '" preserveAspectRatio="none" height="' + altura +
      '" role="img" aria-label="' + esc(desc) + '">');
    s.push('<title>' + esc(desc) + '</title>');
    s.push('<rect x="0" y="0" width="' + L + '" height="' + altura + '" fill="var(--sup-3)"/>');
    var x = 0;
    var folga = partes.length > 1 ? 6 : 0;
    partes.forEach(function (p, i) {
      var w = (num(p.valor) / (total || 1)) * L;
      if (w <= 0) return;
      var larg = Math.max(1, w - (i < partes.length - 1 ? folga : 0));
      s.push('<rect x="' + x.toFixed(2) + '" y="0" width="' + larg.toFixed(2) + '" height="' + altura +
        '" fill="' + (p.cor || 'var(--info)') + '" opacity="' + (i === 0 ? '1' : '0.88') + '"/>');
      x += w;
    });
    s.push('</svg>');
    return s.join('');
  }

  /* ---------------------------------------------------------- colunas */
  /* Comparacao vertical: valores com nome em baixo. */
  function colunas(o) {
    o = o || {};
    var altura = num(o.altura) || 96;
    var partes = (o.partes || []).filter(function (p) { return num(p.valor) > 0; });
    var total = num(o.total);
    if (!total) total = partes.reduce(function (a, p) { return a + num(p.valor); }, 0);
    var desc = o.descricao || 'Colunas';
    var L = 1000, passo = L / Math.max(1, partes.length);
    var larg = passo * 0.62;
    var s = [];
    s.push('<svg class="gfx gfx--colunas" viewBox="0 0 ' + L + ' ' + altura + '" preserveAspectRatio="none" height="' + altura +
      '" role="img" aria-label="' + esc(desc) + '">');
    s.push('<title>' + esc(desc) + '</title>');
    s.push('<line x1="0" y1="' + (altura - 1) + '" x2="' + L + '" y2="' + (altura - 1) + '" stroke="var(--aco)" stroke-width="1" vector-effect="non-scaling-stroke"/>');
    partes.forEach(function (p, i) {
      var h = Math.max(2, (num(p.valor) / (total || 1)) * (altura - 6));
      var x = i * passo + (passo - larg) / 2;
      s.push('<rect x="' + x.toFixed(2) + '" y="' + (altura - h).toFixed(2) + '" width="' + larg.toFixed(2) + '" height="' + h.toFixed(2) +
        '" rx="3" fill="' + (p.cor || 'var(--info)') + '" opacity=".92"/>');
    });
    s.push('</svg>');
    return s.join('');
  }

  /* ------------------------------------------------------------ linha */
  /* Uma serie ao longo do tempo. */
  function linha(o) {
    o = o || {};
    var altura = num(o.altura) || 90;
    var pontos = (o.pontos || []).filter(function (p) { return p && p.x != null; });
    var desc = o.descricao || 'Serie';
    var vals = pontos.map(function (p) { return num(p.y); });
    var max = num(o.max);
    if (!max) max = Math.max.apply(null, vals.concat([1]));
    var L = 1000, passo = pontos.length > 1 ? L / (pontos.length - 1) : 0;
    var s = [];
    s.push('<svg class="gfx gfx--linha" viewBox="0 0 ' + L + ' ' + altura + '" preserveAspectRatio="none" height="' + altura +
      '" role="img" aria-label="' + esc(desc) + '">');
    s.push('<title>' + esc(desc) + '</title>');
    if (pontos.length < 2) { s.push('</svg>'); return s.join(''); }
    var coords = pontos.map(function (p, i) {
      var x = i * passo;
      var y = altura - (num(p.y) / (max || 1)) * (altura - 8) - 4;
      return x.toFixed(2) + ',' + y.toFixed(2);
    });
    var cor = o.cor || 'var(--info)';
    s.push('<polyline points="' + coords.join(' ') + '" fill="none" stroke="' + cor + '" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>');
    pontos.forEach(function (p, i) {
      var x = i * passo;
      var y = altura - (num(p.y) / (max || 1)) * (altura - 8) - 4;
      s.push('<circle cx="' + x.toFixed(2) + '" cy="' + y.toFixed(2) + '" r="3" fill="' + cor + '" vector-effect="non-scaling-stroke"/>');
    });
    s.push('</svg>');
    return s.join('');
  }

  return { anel: anel, donut: donut, pilha: pilha, colunas: colunas, linha: linha };
})();
