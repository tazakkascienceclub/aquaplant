/* App shell: router (plain #name hash), nav, language/theme, shared utilities */
(function () {
  var PAGES = ['home', 'article', 'team', 'institution', 'gallery', 'dashboard', 'testimonial'];
  var view = document.getElementById('view');
  var nav = document.getElementById('nav');
  var cur = null, curMod = null;
  window.Pages = window.Pages || {};

  /* ---------- utilities shared by pages ---------- */
  var tip = document.getElementById('tip');
  window.Tip = {
    show: function (html, x, y) {
      tip.innerHTML = html; tip.hidden = false;
      var r = tip.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
      var nx = x + 14, ny = y + 14;
      if (nx + r.width > vw - 8) nx = x - r.width - 14;
      if (ny + r.height > vh - 8) ny = y - r.height - 14;
      tip.style.left = Math.max(8, nx) + 'px'; tip.style.top = Math.max(8, ny) + 'px';
    },
    hide: function () { tip.hidden = true; }
  };
  window.onVisible = function (el, cb, once) {
    if (!('IntersectionObserver' in window)) { cb(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { cb(); if (once !== false) io.unobserve(el); } });
    }, { threshold: 0.25 });
    io.observe(el);
  };
  window.countUp = function (el, target, dec, suffix) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function set(v) { el.textContent = I18N.fmt(v, dec) + (suffix || ''); }
    set(target);                       // correct value even if animation never runs
    if (reduce) return;
    window.onVisible(el, function () {
      var t0 = null, dur = 1400;
      function step(t) {
        if (t0 == null) t0 = t;
        var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        set(target * e);
        if (p < 1) requestAnimationFrame(step); else set(target);
      }
      set(0); requestAnimationFrame(step);
    });
  };
  window.observeReveal = function (root) {
    var els = (root || document).querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(function () { els.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.top < window.innerHeight) e.classList.add('in'); }); }, 120);
  };
  window.h = function (tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  };

  /* ---------- routing ---------- */
  function parseHash() {
    var raw = (location.hash || '').replace(/^#/, '');
    var parts = raw.split('-');
    var name = PAGES.indexOf(parts[0]) >= 0 ? parts[0] : 'home';
    return { name: name, sub: parts.slice(1).join('-') };
  }
  function renderNav(active) {
    nav.innerHTML = '';
    PAGES.forEach(function (p) {
      var a = h('a', { href: '#' + p }, I18N.esc(I18N.ui('nav.' + p)));
      if (p === active) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
  }
  function chrome() {
    document.getElementById('footText').textContent = I18N.ui('foot');
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === I18N.lang ? 'true' : 'false');
    });
    document.getElementById('themeBtn').setAttribute('aria-label', I18N.ui('theme'));
    document.getElementById('menuBtn').setAttribute('aria-label', I18N.ui('menu'));
    document.querySelector('.skip').textContent = I18N.ui('skip');
  }
  function render(force) {
    var r = parseHash();
    if (!force && curMod && cur === r.name && curMod.onSub) { curMod.onSub(r.sub); return; }
    if (curMod && curMod.unmount) curMod.unmount();
    cur = r.name; curMod = window.Pages[r.name];
    view.innerHTML = '';
    renderNav(r.name); chrome();
    document.title = I18N.ui('nav.' + r.name) + ' · Aqua Plant';
    var page = h('section', { 'class': 'page page-' + r.name });
    view.appendChild(page);
    curMod.mount(page, r.sub);
    window.observeReveal(page);
    if (!force) window.scrollTo(0, 0);
    nav.classList.remove('open');
    document.getElementById('menuBtn').setAttribute('aria-expanded', 'false');
  }
  window.App = { render: render, route: parseHash };
  window.addEventListener('hashchange', function () { render(false); });

  /* ---------- language + theme ---------- */
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { I18N.set(b.getAttribute('data-lang')); render(true); });
  });
  var themeBtn = document.getElementById('themeBtn');
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('aq-theme', t); } catch (e) {}
    document.dispatchEvent(new Event('themechange'));
  }
  themeBtn.addEventListener('click', function () {
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
  var menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  window.addEventListener('mousemove', function (e) { if (!tip.hidden) window.Tip.show(tip.innerHTML, e.clientX, e.clientY); }, { passive: true });

  /* ---------- boot ---------- */
  var l = 'id', t = null;
  try { l = localStorage.getItem('aq-lang') || 'id'; t = localStorage.getItem('aq-theme'); } catch (e) {}
  I18N.set(l);
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  render(true);
})();
