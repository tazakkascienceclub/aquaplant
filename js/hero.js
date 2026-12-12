/* Home page: canvas hero (fish → biofilter → lettuce loop), key numbers, how-it-works, explore cards */
(function () {
  var REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function Hero(canvas) {
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, dpr = 1, raf = 0, running = false, t0 = performance.now(), cols;
    function readCols() {
      var cs = getComputedStyle(document.documentElement);
      cols = {
        main: cs.getPropertyValue('--main').trim() || '#4cc9f0', acc: cs.getPropertyValue('--acc').trim() || '#86efac',
        bg: cs.getPropertyValue('--bg').trim() || '#071a33', bg2: cs.getPropertyValue('--bg2').trim() || '#0b2447',
        text: cs.getPropertyValue('--text').trim() || '#fff', dark: document.documentElement.getAttribute('data-theme') === 'dark'
      };
    }
    /* virtual scene 1000 x 560 */
    var PATH = [[240, 430], [360, 430], [360, 235], [480, 235], [610, 235], [640, 240], [960, 240], [985, 240], [985, 335], [300, 335], [300, 420]];
    var segLen = [], total = 0;
    for (var i = 1; i < PATH.length; i++) { var d = Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); segLen.push(d); total += d; }
    function at(s) {
      var d = (s % 1) * total, k = 0;
      while (k < segLen.length - 1 && d > segLen[k]) { d -= segLen[k]; k++; }
      var f = d / segLen[k], a = PATH[k], b = PATH[k + 1];
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    }
    var parts = [], bubbles = [], fish = [], i2;
    for (i2 = 0; i2 < 70; i2++) parts.push({ s: i2 / 70, v: 0.018 + (i2 % 5) * 0.0015, o: (Math.random() - 0.5) * 8, r: 2 + Math.random() * 1.6 });
    for (i2 = 0; i2 < 14; i2++) bubbles.push({ x: 70 + Math.random() * 20, y: 470 - Math.random() * 190, v: 18 + Math.random() * 22, r: 2 + Math.random() * 3, p: Math.random() * 6 });
    for (i2 = 0; i2 < 4; i2++) fish.push({ p: i2 * 1.7, y: 345 + i2 * 32, sz: 0.85 + (i2 % 3) * 0.18, sp: 0.35 + i2 * 0.07 });

    function mix(c1, c2, f) { return 'rgb(' + c1.map(function (v, i) { return Math.round(v + (c2[i] - v) * f); }).join(',') + ')'; }
    function hex(c) {
      c = c.replace('#', ''); if (c.length === 3) c = c.replace(/(.)/g, '$1$1');
      return [parseInt(c.substr(0, 2), 16), parseInt(c.substr(2, 2), 16), parseInt(c.substr(4, 2), 16)];
    }
    function pcolor(s) {                       // ammonia (amber) → nitrite (main) → nitrate (acc) → clean water
      var A = [251, 191, 36], M = hex(cols.main), G = hex(cols.acc);
      var f = s % 1;
      if (f < 0.22) return mix(A, A, 0);
      if (f < 0.34) return mix(A, M, (f - 0.22) / 0.12);
      if (f < 0.5) return mix(M, G, (f - 0.34) / 0.16);
      return mix(G, hex(cols.main), Math.min(1, (f - 0.62) / 0.3));
    }
    function rr(x, y, w, h, r) {
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }
    function alpha(c, a) { var v = hex(c); return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')'; }

    function resize() {
      var r = canvas.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    }
    function draw(t) {
      readCols();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.save();
      var rtl = document.documentElement.dir === 'rtl';
      var wide = W > 820;
      var rx = wide ? W * 0.47 : 0, rw = wide ? W * 0.52 : W, ry = wide ? H * 0.12 : H * 0.52, rh = wide ? H * 0.8 : H * 0.46;
      var sc = Math.min(rw / 1000, rh / 560), ox = rx + (rw - 1000 * sc) / 2, oy = ry + (rh - 560 * sc) / 2;
      if (rtl) { ctx.translate(W, 0); ctx.scale(-1, 1); }
      ctx.translate(ox, oy); ctx.scale(sc, sc);
      var m = cols.main, g = cols.acc, dk = cols.dark;
      ctx.lineWidth = 3; ctx.lineJoin = 'round';
      // tank
      var grd = ctx.createLinearGradient(0, 290, 0, 500); grd.addColorStop(0, alpha(m, dk ? .16 : .22)); grd.addColorStop(1, alpha(m, dk ? .34 : .4));
      rr(40, 290, 300, 210, 18); ctx.fillStyle = grd; ctx.fill(); ctx.strokeStyle = alpha(m, .8); ctx.stroke();
      // waves
      ctx.strokeStyle = alpha(m, .6); ctx.lineWidth = 2; ctx.beginPath();
      for (var x = 46; x <= 334; x += 6) { var yy = 302 + Math.sin(x * 0.05 + t * 1.6) * 3; if (x === 46) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
      ctx.stroke(); ctx.lineWidth = 3;
      // pipes
      ctx.strokeStyle = alpha(m, .55); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath();
      PATH.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }); ctx.stroke();
      ctx.strokeStyle = cols.bg; ctx.lineWidth = 4; ctx.beginPath();
      PATH.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }); ctx.stroke(); ctx.lineWidth = 3;
      // mechanical filter + biofilter
      rr(385, 190, 70, 90, 10); ctx.fillStyle = alpha(m, .22); ctx.fill(); ctx.strokeStyle = alpha(m, .9); ctx.stroke();
      ctx.fillStyle = alpha(m, .5); for (var k = 0; k < 4; k++) { rr(395, 200 + k * 20, 50, 10, 4); ctx.fill(); }
      rr(480, 190, 130, 90, 12); ctx.fillStyle = alpha(g, .16); ctx.fill(); ctx.strokeStyle = alpha(g, .95); ctx.stroke();
      for (var bx = 0; bx < 5; bx++) for (var by = 0; by < 3; by++) {
        ctx.beginPath(); ctx.arc(498 + bx * 24, 208 + by * 26, 8, 0, 6.3); ctx.fillStyle = alpha(g, .35 + 0.2 * Math.sin(t * 2 + bx + by)); ctx.fill();
      }
      // grow bed + lettuce
      rr(640, 222, 330, 36, 10); ctx.fillStyle = alpha(m, .3); ctx.fill(); ctx.strokeStyle = alpha(m, .9); ctx.stroke();
      rr(650, 214, 310, 8, 3); ctx.fillStyle = dk ? 'rgba(255,255,255,.5)' : 'rgba(11,36,71,.35)'; ctx.fill();
      for (var L = 0; L < 5; L++) {
        var lx = 685 + L * 62, sway = Math.sin(t * 1.2 + L) * 0.06;
        ctx.save(); ctx.translate(lx, 212); ctx.rotate(sway);
        for (var a = 0; a < 7; a++) {
          ctx.save(); ctx.rotate(-1.35 + a * 0.45); ctx.beginPath(); ctx.ellipse(0, -18, 8, 20, 0, 0, 6.3);
          ctx.fillStyle = alpha(g, 0.55 + (a % 2) * 0.25); ctx.fill(); ctx.restore();
        }
        ctx.restore();
        ctx.strokeStyle = alpha(g, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, 258); ctx.lineTo(lx - 6, 288); ctx.moveTo(lx, 258); ctx.lineTo(lx + 7, 292); ctx.stroke(); ctx.lineWidth = 3;
      }
      // ESP32 chip + sensor links + wifi
      rr(500, 60, 120, 70, 8); ctx.fillStyle = alpha(m, .15); ctx.fill(); ctx.strokeStyle = alpha(m, .9); ctx.stroke();
      ctx.fillStyle = alpha(m, .8); for (var pn = 0; pn < 6; pn++) { ctx.fillRect(512 + pn * 18, 54, 6, 8); ctx.fillRect(512 + pn * 18, 128, 6, 8); }
      ctx.setLineDash([6, 8]); ctx.lineDashOffset = -t * 18; ctx.strokeStyle = alpha(g, .8); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(500, 95); ctx.lineTo(190, 95); ctx.lineTo(190, 300); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(620, 95); ctx.lineTo(800, 95); ctx.lineTo(800, 222); ctx.stroke();
      ctx.setLineDash([]); ctx.lineWidth = 3;
      for (var w = 0; w < 3; w++) {
        var ph = (t * 0.9 + w * 0.33) % 1; ctx.strokeStyle = alpha(m, (1 - ph) * .9); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(560, 40, 10 + ph * 34, -2.35, -0.8); ctx.stroke();
      }
      ctx.lineWidth = 3;
      // bubbles
      bubbles.forEach(function (b) {
        var yy2 = 480 - ((t * b.v + b.p * 30) % 180), xx = b.x + Math.sin(t * 2 + b.p) * 6;
        ctx.beginPath(); ctx.arc(xx, yy2, b.r, 0, 6.3); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.5; ctx.stroke();
      });
      ctx.lineWidth = 3;
      // fish
      fish.forEach(function (f) {
        var ph = t * f.sp + f.p, x2 = 190 + Math.sin(ph) * 105, dir = Math.cos(ph) >= 0 ? 1 : -1, y2 = f.y + Math.sin(ph * 2.3) * 9;
        ctx.save(); ctx.translate(x2, y2); ctx.scale(dir * f.sz, f.sz);
        ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.ellipse(0, 0, 30, 14, 0, 0, 6.3); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-46, -12 + Math.sin(t * 8 + f.p) * 4); ctx.lineTo(-46, 12 + Math.sin(t * 8 + f.p) * 4); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.ellipse(2, 5, 20, 5, 0, 0, 6.3); ctx.fill();
        ctx.fillStyle = '#071a33'; ctx.beginPath(); ctx.arc(18, -3, 2.6, 0, 6.3); ctx.fill();
        ctx.restore();
      });
      // flow particles
      parts.forEach(function (p) {
        var s = p.s + t * p.v, pos = at(s);
        ctx.beginPath(); ctx.arc(pos[0] + p.o * 0.3, pos[1] + p.o * 0.3, p.r, 0, 6.3); ctx.fillStyle = pcolor(s); ctx.fill();
      });
      ctx.restore();
    }
    function loop(now) {
      if (!running) return;
      draw((now - t0) / 1000); raf = requestAnimationFrame(loop);
    }
    function start() {
      resize(); draw(1.2);
      if (REDUCE) return;
      running = true; raf = requestAnimationFrame(loop);
    }
    function stop() { running = false; cancelAnimationFrame(raf); }
    var ro = ('ResizeObserver' in window) ? new ResizeObserver(function () { resize(); draw((performance.now() - t0) / 1000); }) : null;
    if (ro) ro.observe(canvas);
    var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { if (!running && !REDUCE) { running = true; raf = requestAnimationFrame(loop); } } else stop(); });
    }) : null;
    if (io) io.observe(canvas);
    document.addEventListener('themechange', function () { draw((performance.now() - t0) / 1000); });
    start();
    return { stop: function () { stop(); if (ro) ro.disconnect(); if (io) io.disconnect(); } };
  }

  var hero = null;
  window.Pages.home = {
    mount: function (root) {
      var U = I18N.ui.bind(I18N), esc = I18N.esc;
      var kpis = [['err', 1.86, 2, '%'], ['range', 94.60, 2, '%'], ['tan', 88.11, 2, '%'], ['sgr', 1.65, 2, ' ' + U('unit.pctday')], ['surv', 100, 2, '%'], ['lettuce', 85.40, 2, ' ' + U('unit.g')]];
      var tabs = [['article', '01'], ['team', '02'], ['institution', '03'], ['gallery', '04'], ['dashboard', '05']];
      root.innerHTML =
        '<div class="hero">' +
          '<canvas class="hero-canvas" aria-hidden="true"></canvas>' +
          '<div class="wrap hero-copy">' +
            '<span class="eyebrow reveal">' + esc(U('home.kicker')) + '</span>' +
            '<h1 class="hero-title reveal" data-d="1">' + esc(U('home.title')) + '</h1>' +
            '<p class="lead reveal" data-d="2">' + esc(U('home.sub')) + '</p>' +
            '<div class="hero-cta reveal" data-d="3"><a class="btn primary" href="#article">' + esc(U('home.cta1')) + '</a><a class="btn ghost" href="#team">' + esc(U('home.cta2')) + '</a></div>' +
          '</div>' +
        '</div>' +
        '<section class="section wrap"><h2 class="h-sub reveal">' + esc(U('home.kpi.title')) + '</h2><div class="kpis">' +
          kpis.map(function (k, i) {
            return '<div class="kpi card reveal" data-d="' + ((i % 3) + 1) + '"><div class="kpi-n" data-k="' + i + '"></div><div class="kpi-l">' + esc(U('kpi.' + k[0])) + '</div></div>';
          }).join('') + '</div></section>' +
        '<section class="section wrap how"><div class="how-head"><h2 class="h-sub reveal">' + esc(U('home.how.title')) + '</h2><p class="lead reveal" data-d="1">' + esc(U('home.how.lead')) + '</p></div>' +
          '<div class="how-grid">' + [1, 2, 3].map(function (n) {
            return '<div class="how-step card reveal" data-d="' + n + '"><span class="how-n">' + n + '</span><h3>' + esc(U('how.' + n + '.t')) + '</h3><p>' + esc(U('how.' + n + '.d')) + '</p></div>';
          }).join('') + '</div>' +
          '<figure class="fig-frame reveal"><img src="assets/figs/fig1.png" alt="' + esc(I18N.art().figs.f1) + '" loading="lazy"><figcaption><b>' + esc(U('art.fig')) + ' 1.</b> ' + esc(I18N.art().figs.f1) + '</figcaption></figure>' +
        '</section>' +
        '<section class="section wrap"><h2 class="h-sub reveal">' + esc(U('home.explore')) + '</h2><div class="explore">' +
          tabs.map(function (t, i) {
            return '<a class="ex-card card reveal" data-d="' + ((i % 3) + 1) + '" href="#' + t[0] + '"><span class="ex-n">' + t[1] + '</span><h3>' + esc(U('nav.' + t[0])) + '</h3><p>' + esc(U('exp.' + t[0])) + '</p></a>';
          }).join('') + '</div></section>';
      root.querySelectorAll('.kpi-n').forEach(function (el) {
        var k = kpis[+el.getAttribute('data-k')]; window.countUp(el, k[1], k[2], k[3]);
      });
      hero = new Hero(root.querySelector('.hero-canvas'));
    },
    unmount: function () { if (hero) { hero.stop(); hero = null; } }
  };
})();
