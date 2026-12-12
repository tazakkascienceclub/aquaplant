/* Dashboard: SVG charts with tooltips + calculators. Every number traces to a table, figure or equation of the article. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function U(k) { return I18N.ui(k); }
  function esc(s) { return I18N.esc(s); }
  function f(n, d) { return I18N.fmt(n, d); }
  function S(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(e); return e;
  }
  function L(s) { return I18N.isRTL() ? '\u2066' + s + '\u2069' : s; }
  function T(parent, x, y, txt, cls, anchor) {
    if (I18N.isRTL()) { if (anchor === 'start') anchor = 'end'; else if (anchor === 'end') anchor = 'start'; }
    var t = S('text', { x: x, y: y, 'class': cls || 'ax', 'text-anchor': anchor || 'middle' }, parent); t.textContent = txt; return t;
  }
  function tipOn(el, html) {
    function show(e) {
      var x = e.clientX, y = e.clientY;
      if (x == null || (x === 0 && y === 0)) { var r = el.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top; }
      window.Tip.show(html, x, y);
    }
    el.addEventListener('pointerenter', show); el.addEventListener('pointermove', show);
    el.addEventListener('pointerleave', window.Tip.hide); el.addEventListener('focus', show); el.addEventListener('blur', window.Tip.hide);
    el.addEventListener('pointerdown', show);
    el.setAttribute('tabindex', '0');
  }
  function grow(el, prop, from, to, delay) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.setAttribute(prop, to); return; }
    el.setAttribute(prop, from);
    window.onVisible(el.ownerSVGElement || el, function () {
      var t0 = null, dur = 900;
      function step(t) {
        if (t0 == null) t0 = t; var p = Math.min(1, Math.max(0, (t - t0 - (delay || 0)) / dur)), e = 1 - Math.pow(1 - p, 3);
        el.setAttribute(prop, from + (to - from) * e); if (t - t0 - (delay || 0) < dur) requestAnimationFrame(step); else el.setAttribute(prop, to);
      }
      requestAnimationFrame(step);
    });
  }
  function card(id, titleKey, descKey, extra) {
    return '<section class="dcard card reveal ' + (extra || '') + '" id="' + id + '"><h3>' + esc(U(titleKey)) + '</h3><p class="dd">' + esc(U(descKey)) + '</p><div class="dbody"></div></section>';
  }

  /* 1. sensor accuracy: horizontal bars + 5% line + mean line */
  function chartAccuracy(host) {
    var A = I18N.art().t2.rows, D = AQ.T2, W = 640, H = 270, pl = I18N.isRTL() ? 30 : 200, pr = I18N.isRTL() ? 200 : 30, top = 30, bh = 30, gap = 22, max = 5.5;
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': U('dash.c1.t'), 'class': 'chart' }, host);
    var rtl = I18N.isRTL(), x0 = pl, wd = W - pl - pr;
    function X(v) { return rtl ? x0 + wd - (v / max) * wd : x0 + (v / max) * wd; }
    [0, 1, 2, 3, 4, 5].forEach(function (v) {
      S('line', { x1: X(v), x2: X(v), y1: top - 6, y2: H - 34, 'class': 'grid' }, svg); T(svg, X(v), H - 16, f(v, 0), 'ax');
    });
    D.forEach(function (d, i) {
      var y = top + i * (bh + gap), val = d[2];
      T(svg, rtl ? W - 10 : 10, y + bh / 2 + 5, A[i], 'lab', rtl ? 'end' : 'start');
      var w = (val / max) * wd, bar = S('rect', { x: rtl ? X(val) : x0, y: y, width: w, height: bh, rx: 6, 'class': 'bar b' + (i % 2) }, svg);
      grow(bar, 'width', 0, w, i * 90); if (rtl) { var fx = X(0); bar.setAttribute('x', fx); grow(bar, 'x', fx, X(val), i * 90); }
      T(svg, rtl ? X(val) - 8 : X(val) + 8, y + bh / 2 + 5, L(f(val, 2) + '%'), 'val', rtl ? 'end' : 'start');
      tipOn(bar, '<b>' + esc(A[i]) + '</b><br>' + esc(U('dash.c1.sens')) + ': ' + f(d[0], 2) + '<br>' + esc(U('dash.c1.ref')) + ': ' + f(d[1], 2) + '<br>E = ' + f(d[2], 2) + '%');
    });
    S('line', { x1: X(5), x2: X(5), y1: top - 14, y2: H - 34, 'class': 'ref-line' }, svg); T(svg, X(5), top - 18, U('dash.c1.lim'), 'ax ref');
    S('line', { x1: X(AQ.T2MEAN), x2: X(AQ.T2MEAN), y1: top - 6, y2: H - 34, 'class': 'mean-line' }, svg);
    T(svg, X(AQ.T2MEAN), H - 3, U('dash.c1.mean') + ' ' + L(f(AQ.T2MEAN, 2) + '%'), 'ax mean');
  }

  /* 2. donut: time all parameters in range */
  function chartDonut(host) {
    var v = 94.60, R = 78, r = 54, rtl = I18N.isRTL(), cx = rtl ? 300 : 120, cy = 100, svg = S('svg', { viewBox: '0 0 420 200', role: 'img', 'aria-label': U('dash.c2.t'), 'class': 'chart' }, host);
    function pt(a, rad) { return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)]; }
    function ring(a0, a1, cls, tip) {
      var o0 = pt(a0, R), o1 = pt(a1, R), i0 = pt(a0, r), i1 = pt(a1, r), lg = a1 - a0 > Math.PI ? 1 : 0;
      var p = S('path', { d: 'M' + o0 + ' A' + R + ' ' + R + ' 0 ' + lg + ' 1 ' + o1 + ' L' + i1 + ' A' + r + ' ' + r + ' 0 ' + lg + ' 0 ' + i0 + ' Z', 'class': cls }, svg);
      tipOn(p, tip); return p;
    }
    var start = -Math.PI / 2, mid = start + 2 * Math.PI * v / 100;
    var p1 = ring(start, mid, 'seg s1', '<b>' + esc(U('dash.c2.in')) + '</b><br>' + f(v, 2) + '%');
    ring(mid, start + 2 * Math.PI - 0.0001, 'seg s2', '<b>' + esc(U('dash.c2.out')) + '</b><br>' + f(100 - v, 2) + '%');
    T(svg, cx, cy + 9, L(f(v, 2) + '%'), 'big');
    var rx = rtl ? 190 : 236, tx = rtl ? 180 : 256;
    S('rect', { x: rx, y: 72, width: 14, height: 14, rx: 4, 'class': 'seg s1' }, svg); T(svg, tx, 84, U('dash.c2.in') + ' ' + L(f(v, 2) + '%'), 'lab', rtl ? 'end' : 'start');
    S('rect', { x: rx, y: 102, width: 14, height: 14, rx: 4, 'class': 'seg s2' }, svg); T(svg, tx, 114, U('dash.c2.out') + ' ' + L(f(100 - v, 2) + '%'), 'lab', rtl ? 'end' : 'start');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) { p1.style.transformOrigin = cx + 'px ' + cy + 'px'; p1.style.transform = 'rotate(-90deg)'; p1.style.transition = 'transform 1.1s cubic-bezier(.2,.7,.2,1)'; window.onVisible(svg, function () { p1.style.transform = 'none'; }); }
  }

  /* 3. observed range vs target band (Figure 6 / Table 1) */
  function chartRanges(host) {
    var rows = [
      { k: 'temp', name: I18N.art().t2.rows[0], min: 20, max: 30, tl: 22, th: 28, ol: 24.8, oh: 26.2, u: '°C', d: 1 },
      { k: 'ph', name: 'pH', min: 6.4, max: 7.8, tl: 6.8, th: 7.5, ol: 7.05, oh: 7.30, u: '', d: 2 },
      { k: 'do', name: I18N.art().t2.rows[3], min: 4, max: 9, tl: 5, th: 9, ol: 5.8, oh: 5.8, u: 'mg/L', d: 1, low: true }
    ], W = 640, rh = 96, H = rows.length * rh + 20, rtl = I18N.isRTL();
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': U('dash.c3.t'), 'class': 'chart' }, host);
    var x0 = 30, wd = W - 60;
    rows.forEach(function (r, i) {
      var y = 14 + i * rh;
      function X(v) { var p = (v - r.min) / (r.max - r.min); return rtl ? x0 + wd - p * wd : x0 + p * wd; }
      T(svg, rtl ? W - 30 : 30, y + 8, r.name, 'lab', rtl ? 'end' : 'start');
      S('rect', { x: x0, y: y + 22, width: wd, height: 22, rx: 11, 'class': 'track' }, svg);
      var a = X(r.tl), b = X(r.th), tb = S('rect', { x: Math.min(a, b), y: y + 22, width: Math.abs(b - a), height: 22, rx: 11, 'class': 'band' }, svg);
      tipOn(tb, '<b>' + esc(U('dash.c3.tar')) + '</b><br>' + (r.low ? '≥ ' + f(r.tl, r.d) : f(r.tl, r.d) + ' – ' + f(r.th, r.d)) + ' ' + r.u);
      var oa = X(r.ol), ob = X(r.oh);
      if (r.low) {
        var dot = S('circle', { cx: oa, cy: y + 33, r: 9, 'class': 'obs-dot' }, svg);
        tipOn(dot, '<b>' + esc(U('dash.c3.low')) + '</b><br>' + f(r.ol, 1) + ' ' + r.u);
        T(svg, oa, y + 62, U('dash.c3.low') + ' ' + L(f(r.ol, 1) + ' ' + r.u), 'val');
      } else {
        var ob2 = S('rect', { x: Math.min(oa, ob), y: y + 18, width: Math.max(6, Math.abs(ob - oa)), height: 30, rx: 6, 'class': 'obs' }, svg);
        var w2 = Math.max(6, Math.abs(ob - oa)); grow(ob2, 'width', 0, w2, i * 120);
        tipOn(ob2, '<b>' + esc(U('dash.c3.obs')) + '</b><br>' + f(r.ol, r.d) + ' – ' + f(r.oh, r.d) + ' ' + r.u);
        T(svg, (oa + ob) / 2, y + 62, L(f(r.ol, r.d) + ' – ' + f(r.oh, r.d) + ' ' + r.u), 'val');
      }
      T(svg, X(r.min), y + 74, f(r.min, r.d), 'ax', rtl ? 'end' : 'start'); T(svg, X(r.max), y + 74, f(r.max, r.d), 'ax', rtl ? 'start' : 'end');
    });
  }

  /* 4. biofilter start-up key moments (only the three reported values) */
  function chartStartup(host) {
    var W = 640, H = 290, rtl = I18N.isRTL(), x0 = 50, wd = W - 100, base = 232;
    var svg = S('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': U('dash.c4.t'), 'class': 'chart' }, host);
    function X(d) { var p = d / 14; return rtl ? x0 + wd - p * wd : x0 + p * wd; }
    S('line', { x1: x0, x2: x0 + wd, y1: base, y2: base, 'class': 'axis' }, svg);
    [0, 2, 4, 6, 8, 10, 12, 14].forEach(function (d) { S('line', { x1: X(d), x2: X(d), y1: base, y2: base + 6, 'class': 'axis' }, svg); T(svg, X(d), base + 22, String(d), 'ax'); });
    T(svg, x0 + wd / 2, base + 42, U('dash.day'), 'ax');
    var pts = [
      { d: 4, v: 2.40, k: 'dash.c4.amm', u: 'mg/L', c: 'amber' }, { d: 8, v: 1.15, k: 'dash.c4.nit', u: 'mg/L', c: 'b0' }
    ], sc = 64;
    pts.forEach(function (p, i) {
      var h = p.v * sc, ln = S('line', { x1: X(p.d), x2: X(p.d), y1: base, y2: base, 'class': 'stem ' + p.c }, svg);
      var c = S('circle', { cx: X(p.d), cy: base, r: 11, 'class': 'pt ' + p.c }, svg);
      grow(ln, 'y2', base, base - h, i * 200); grow(c, 'cy', base, base - h, i * 200);
      T(svg, X(p.d), base - h - 18, L(f(p.v, 2) + ' ' + p.u), 'val');
      T(svg, X(p.d), base - h - 36, U(p.k), 'lab');
      tipOn(c, '<b>' + esc(U(p.k)) + '</b><br>' + esc(U('dash.day')) + ' ' + p.d + ' · ' + f(p.v, 2) + ' ' + p.u);
    });
    var m = S('path', { d: 'M' + X(14) + ' ' + (base - 6) + ' l0 -34 l-10 -10 l10 10 l10 -10 z', 'class': 'flag' }, svg);
    var mc = S('circle', { cx: X(14), cy: base - 24, r: 12, 'class': 'pt b1' }, svg); m.remove();
    T(svg, X(14), base - 52, U('dash.c4.mat'), 'lab', rtl ? 'start' : 'end');
    T(svg, X(14), base - 24 + 5, '✓', 'chk');
    tipOn(mc, '<b>' + esc(U('dash.c4.mat')) + '</b><br>' + esc(U('dash.day')) + ' 14');
  }

  /* 5. TAN inlet vs outlet */
  function chartTan(host) {
    var W = 420, H = 260, rtl = I18N.isRTL(), svg = S('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': U('dash.c5.t'), 'class': 'chart' }, host);
    var base = 212, sc = 80, bars = [{ k: 'dash.in', v: 1.85, c: 'b0' }, { k: 'dash.out', v: 0.22, c: 'b1' }];
    if (rtl) bars.reverse();
    S('line', { x1: 40, x2: W - 30, y1: base, y2: base, 'class': 'axis' }, svg);
    bars.forEach(function (b, i) {
      var x = 90 + i * 150, h = b.v * sc, r = S('rect', { x: x, y: base, width: 90, height: 0, rx: 8, 'class': 'bar ' + b.c }, svg);
      grow(r, 'height', 0, h, i * 200); grow(r, 'y', base, base - h, i * 200);
      T(svg, x + 45, base - h - 8, L(f(b.v, 2) + ' mg/L'), 'val'); T(svg, x + 45, base + 22, U(b.k), 'lab');
      tipOn(r, '<b>' + esc(U(b.k)) + '</b><br>TAN ' + f(b.v, 2) + ' mg/L');
    });
    var re = (1.85 - 0.22) / 1.85 * 100;
    T(svg, W / 2, 34, L(f(re, 2) + '%') + ' ' + U('dash.removed'), 'big2');
  }

  /* 6. growth: initial vs final (Table 3), four mini charts */
  function chartGrowth(host) {
    var items = [['dash.g.cw', 12.50, 19.84, 2], ['dash.g.cl', 8.50, 9.90, 2], ['dash.g.lh', 4.20, 18.50, 2], ['dash.g.ll', 3, 11, 0]];
    host.classList.add('grow-grid');
    items.forEach(function (it, idx) {
      var wrap = document.createElement('div'); wrap.className = 'mini'; host.appendChild(wrap);
      var W = 220, H = 200, base = 160, max = it[2] * 1.18, svg = S('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': U(it[0]), 'class': 'chart' }, wrap);
      S('line', { x1: 20, x2: W - 20, y1: base, y2: base, 'class': 'axis' }, svg);
      var bars = [[U('dash.ini'), it[1], 'b0'], [U('dash.fin'), it[2], 'b1']]; if (I18N.isRTL()) bars.reverse();
      bars.forEach(function (b, i) {
        var h = b[1] / max * 118, x = 36 + i * 86, r = S('rect', { x: x, y: base, width: 62, height: 0, rx: 7, 'class': 'bar ' + b[2] }, svg);
        grow(r, 'height', 0, h, idx * 100 + i * 150); grow(r, 'y', base, base - h, idx * 100 + i * 150);
        T(svg, x + 31, base - h - 7, f(b[1], it[3]), 'val'); T(svg, x + 31, base + 18, b[0], 'ax');
        tipOn(r, '<b>' + esc(U(it[0])) + '</b><br>' + esc(b[0]) + ': ' + f(b[1], it[3]));
      });
      var cap = document.createElement('div'); cap.className = 'mini-t'; cap.textContent = U(it[0]); wrap.appendChild(cap);
    });
  }

  /* calculators */
  function calc(host) {
    var defs = [
      { id: 'err', fields: [['sensor', 'in.sensor', 7.15], ['ref', 'in.ref', 7.22]], fn: function (v) { return Math.abs(v.sensor - v.ref) / v.ref * 100; }, unit: '%', exp: 0.97, eq: 'E = |x<sub>sensor</sub> − x<sub>ref</sub>| / x<sub>ref</sub> × 100%' },
      { id: 're', fields: [['cin', 'in.cin', 1.85], ['cout', 'in.cout', 0.22]], fn: function (v) { return (v.cin - v.cout) / v.cin * 100; }, unit: '%', exp: 88.11, eq: 'RE = (C<sub>in</sub> − C<sub>out</sub>) / C<sub>in</sub> × 100%' },
      { id: 'sgr', fields: [['w0', 'in.w0', 12.50], ['wt', 'in.wt', 19.84], ['t', 'in.days', 28]], fn: function (v) { return (Math.log(v.wt) - Math.log(v.w0)) / v.t * 100; }, unit: '%/day', exp: 1.65, eq: 'SGR = (ln W<sub>t</sub> − ln W<sub>0</sub>) / t × 100%' },
      { id: 'sr', fields: [['n0', 'in.n0', 15], ['nt', 'in.nt', 15]], fn: function (v) { return v.nt / v.n0 * 100; }, unit: '%', exp: 100, eq: 'SR = N<sub>t</sub> / N<sub>0</sub> × 100%' }
    ];
    host.innerHTML = defs.map(function (d) {
      return '<div class="calc card"><h4>' + esc(U('calc.' + d.id)) + '</h4><div class="eqs" dir="ltr">' + d.eq + '</div><div class="cf">' +
        d.fields.map(function (fl) { return '<label>' + esc(U(fl[1])) + '<input type="number" step="any" inputmode="decimal" data-f="' + fl[0] + '" value="' + fl[2] + '"></label>'; }).join('') +
        '</div><div class="cr"><span>' + esc(U('out.result')) + '</span><b class="cv" data-r="' + d.id + '"></b><small class="cc" data-c="' + d.id + '"></small></div></div>';
    }).join('');
    var cards = host.querySelectorAll('.calc');
    defs.forEach(function (d, i) {
      var c = cards[i], inputs = c.querySelectorAll('input'), out = c.querySelector('.cv'), chk = c.querySelector('.cc');
      function upd() {
        var v = {}; inputs.forEach(function (inp) { v[inp.getAttribute('data-f')] = parseFloat(inp.value); });
        var ok = Object.keys(v).every(function (k) { return isFinite(v[k]); });
        var bad = !ok || (d.id === 're' && v.cin <= 0) || (d.id === 'err' && v.ref === 0) || (d.id === 'sgr' && (v.w0 <= 0 || v.wt <= 0 || v.t <= 0)) || (d.id === 'sr' && v.n0 <= 0);
        if (bad) { out.textContent = '—'; chk.textContent = ''; return; }
        var r = d.fn(v); out.textContent = f(r, 2) + (d.unit === '%/day' ? ' ' + U('unit.pctday') : '%');
        var same = Math.abs(r - d.exp) < 0.0051; chk.textContent = same ? '✓ ' + U('out.check') : U('out.nocheck'); chk.className = 'cc' + (same ? ' ok' : '');
      }
      inputs.forEach(function (inp) { inp.addEventListener('input', upd); }); upd();
    });
  }

  window.Pages.dashboard = {
    mount: function (root) {
      root.innerHTML = '<div class="wrap"><div class="inst-head reveal"><span class="eyebrow">Aqua Plant</span><h1 class="h-page">' + esc(U('dash.title')) + '</h1><p class="lead">' + esc(U('dash.sub')) + '</p></div>' +
        '<div class="dgrid">' +
          card('d1', 'dash.c1.t', 'dash.c1.d', 'wide') + card('d2', 'dash.c2.t', 'dash.c2.d') + card('d5', 'dash.c5.t', 'dash.c5.d') + card('d3', 'dash.c3.t', 'dash.c3.d', 'wide') +
          card('d4', 'dash.c4.t', 'dash.c4.d', 'wide') + card('d6', 'dash.c6.t', 'dash.c6.d', 'wide') +
        '</div><h2 class="h-sub reveal" style="margin-top:2.2rem">' + esc(U('dash.calc.t')) + '</h2><p class="lead reveal">' + esc(U('dash.calc.d')) + '</p><div class="calc-grid" id="calcs"></div></div>';
      var b = function (id) { return root.querySelector('#' + id + ' .dbody'); };
      chartAccuracy(b('d1')); chartDonut(b('d2')); chartRanges(b('d3')); chartStartup(b('d4')); chartTan(b('d5')); chartGrowth(b('d6')); calc(root.querySelector('#calcs'));
      root.addEventListener('pointerleave', window.Tip.hide);
    },
    unmount: function () { window.Tip.hide(); }
  };
})();
