/* Institution page + Gallery page with lightbox */
(function () {
  function U(k) { return I18N.ui(k); }
  function esc(s) { return I18N.esc(s); }

  window.Pages.institution = {
    mount: function (root) {
      var facts = ['place', 'period', 'tank', 'fish', 'lettuce', 'feed', 'cycle', 'quar'];
      var objs = ['carp', 'lettuce', 'bio', 'mech', 'dft', 'esp', 'temp', 'ph', 'tds', 'turb', 'do', 'lvl', 'aer', 'pump', 'buz', 'cloud'];
      root.innerHTML = '<div class="wrap">' +
        '<div class="inst-head reveal"><span class="eyebrow">Aqua Plant</span><h1 class="h-page">' + esc(U('inst.title')) + '</h1></div>' +
        '<div class="inst-main">' +
          '<div class="inst-id card reveal">' +
            '<div class="inst-logo"><img src="assets/logo.png" alt="Logo Tazakka" width="128" height="128"></div>' +
            '<h2>' + esc(U('inst.name')) + '</h2>' +
            '<p>' + esc(U('inst.sum')) + '</p>' +
            '<p class="ph-note"><span class="tag">' + esc(U('ph.mark')) + '</span> ' + esc(U('inst.placeholder')) + '</p>' +
            '<div class="inst-addr"><h3>' + esc(U('inst.addr.t')) + '</h3><p>' + esc(U('inst.addr')) + '</p></div>' +
            '<div class="inst-src"><h3>' + esc(U('inst.src')) + '</h3><ul>' +
              '<li><a href="https://jurnal.ugm.ac.id/v3/BAKTI/article/download/5112/2089" target="_blank" rel="noopener">jurnal.ugm.ac.id · BAKTI (service-learning, Pondok Modern Tazakka)</a></li>' +
              '<li><a href="https://daftarsekolah.net/sekolah/297696/muadalah-tazakka-wustho" target="_blank" rel="noopener">daftarsekolah.net · Muadalah Tazakka Wustho (Sidayu, Bandar, Batang)</a></li>' +
            '</ul><p class="small">' + esc(U('inst.src.note')) + '</p></div>' +
          '</div>' +
          '<div class="inst-side">' +
            '<div class="card reveal" data-d="1"><h2 class="h-sub">' + esc(U('inst.facts')) + '</h2><dl class="facts">' +
              facts.map(function (k) { return '<div><dt>' + esc(U('fact.' + k)) + '</dt><dd>' + I18N.rich(U('fact.' + k + '.v')) + '</dd></div>'; }).join('') + '</dl></div>' +
            '<div class="card reveal" data-d="2"><h2 class="h-sub">' + esc(U('inst.objects')) + '</h2><ul class="chips">' +
              objs.map(function (k) { return '<li>' + I18N.rich(U('obj.' + k)) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
        '</div></div>';
    }
  };

  /* ---------- Lightbox ---------- */
  var LB = { el: null, list: [], i: 0, prevFocus: null };
  function lbBuild() {
    if (LB.el) return;
    var d = document.createElement('div'); d.className = 'lb'; d.hidden = true; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<button class="lb-x" aria-label="">×</button><button class="lb-nav lb-p" aria-label="">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-nav lb-n" aria-label="">›</button>';
    document.body.appendChild(d); LB.el = d;
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.lb-x')) lbClose(); });
    d.querySelector('.lb-p').onclick = function (e) { e.stopPropagation(); lbStep(-1); };
    d.querySelector('.lb-n').onclick = function (e) { e.stopPropagation(); lbStep(1); };
    document.addEventListener('keydown', function (e) {
      if (d.hidden) return;
      var rtl = I18N.isRTL();
      if (e.key === 'Escape') lbClose();
      else if (e.key === 'ArrowRight') lbStep(rtl ? -1 : 1);
      else if (e.key === 'ArrowLeft') lbStep(rtl ? 1 : -1);
    });
    var sx = null;
    d.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    d.addEventListener('touchend', function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) lbStep((dx < 0 ? 1 : -1) * (I18N.isRTL() ? -1 : 1)); sx = null; });
  }
  function lbShow() {
    var F = LB.list[LB.i], cap = I18N.art().figs[F.id];
    var img = LB.el.querySelector('img'); img.src = F.src; img.alt = cap;
    LB.el.querySelector('figcaption').innerHTML = '<b>' + esc(U('art.fig')) + ' ' + F.n + '</b> · ' + I18N.rich(cap) + ' <span class="ltr lb-c">' + (LB.i + 1) + ' / ' + LB.list.length + '</span>';
    LB.el.querySelector('.lb-x').setAttribute('aria-label', U('gal.close'));
    LB.el.querySelector('.lb-p').setAttribute('aria-label', U('gal.prev')); LB.el.querySelector('.lb-n').setAttribute('aria-label', U('gal.next'));
    // arrows follow reading direction
    LB.el.classList.toggle('rtl', I18N.isRTL());
  }
  function lbStep(d) { LB.i = (LB.i + d + LB.list.length) % LB.list.length; lbShow(); }
  function lbClose() { LB.el.hidden = true; document.body.style.overflow = ''; if (LB.prevFocus && LB.prevFocus.focus) LB.prevFocus.focus(); }
  window.Lightbox = {
    open: function (idx, list) {
      lbBuild(); LB.list = list || window.AQ.FIGS; LB.i = Math.max(0, idx); LB.prevFocus = document.activeElement;
      lbShow(); LB.el.hidden = false; document.body.style.overflow = 'hidden'; LB.el.querySelector('.lb-x').focus();
    }
  };

  /* ---------- Gallery ---------- */
  var filter = 'all';
  window.Pages.gallery = {
    mount: function (root) {
      var cats = ['all', 'concept', 'hw', 'res'];
      function draw() {
        var list = window.AQ.FIGS.filter(function (f) { return filter === 'all' || f.cat === filter; });
        root.innerHTML = '<div class="wrap"><div class="inst-head reveal"><span class="eyebrow">Aqua Plant</span><h1 class="h-page">' + esc(U('gal.title')) + '</h1><p class="lead">' + esc(U('gal.sub')) + '</p></div>' +
          '<div class="gal-filter" role="group">' + cats.map(function (c) {
            return '<button data-c="' + c + '" aria-pressed="' + (c === filter) + '">' + esc(U('gal.' + c)) + '</button>';
          }).join('') + '</div><div class="gal-grid">' + list.map(function (f, i) {
            var cap = I18N.art().figs[f.id];
            return '<figure class="gal-item reveal in" data-d="' + ((i % 3) + 1) + '"><button data-i="' + i + '" aria-label="' + esc(U('art.fig') + ' ' + f.n) + '"><span class="gal-img"><img src="' + f.src + '" alt="' + esc(cap) + '" loading="lazy"></span></button><figcaption><b>' + esc(U('art.fig')) + ' ' + f.n + '.</b> ' + I18N.rich(cap) + '</figcaption></figure>';
          }).join('') + '</div></div>';
        root.querySelectorAll('.gal-filter button').forEach(function (b) { b.onclick = function () { filter = b.getAttribute('data-c'); draw(); }; });
        root.querySelectorAll('.gal-item button').forEach(function (b) { b.onclick = function () { window.Lightbox.open(+b.getAttribute('data-i'), list); }; });
      }
      draw();
    }
  };
})();
