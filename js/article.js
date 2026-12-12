/* Article page: tabs, TOC with scroll-spy, tables, figures, equations, references, PDF viewer */
(function () {
  var FIGS = [
    { id: 'f1', n: 1, src: 'assets/figs/fig1.png', cat: 'concept' }, { id: 'f2', n: 2, src: 'assets/figs/fig2.png', cat: 'concept' },
    { id: 'f3', n: 3, src: 'assets/figs/fig3.png', cat: 'hw' }, { id: 'f4', n: 4, src: 'assets/figs/fig4.png', cat: 'hw' }, { id: 'f5', n: 5, src: 'assets/figs/fig5.png', cat: 'hw' },
    { id: 'f6', n: 6, src: 'assets/figs/fig6.png', cat: 'res' }, { id: 'f7', n: 7, src: 'assets/figs/fig7.png', cat: 'res' }
  ];
  window.AQ = window.AQ || {};
  AQ.FIGS = FIGS;
  AQ.AUTHORS = ['Arung Rusyaidi Hanif Askari', 'Ahnaf Naufal Tsaqif', 'Muhammad Emran Nuh Muhaisin', 'Muhammad Zhafran Attaya Rozaq', 'Tito Armando Fitradiyatma', 'Mirza Ukail'];
  AQ.T2 = [[25.40, 25.20, 0.79], [7.15, 7.22, 0.97], [285.00, 278.00, 2.52], [6.10, 6.30, 3.17]];
  AQ.T2MEAN = 1.86;
  AQ.T3 = [[12.50, 19.84, 2], [8.50, 9.90, 2], [null, 1.65, 2], [null, 1.72, 2], [100, 100, 2], [4.20, 18.50, 2], [3, 11, 0], [null, 85.40, 2]];
  var PDF = 'assets/AquaPlant-Article.pdf', NPAGES = 13;
  var REFS = [
    ['Yildiz H.Y., Robaina L., Pirhonen J., Mente E., Domínguez D., Parisi G., Fish welfare in aquaponic systems: its relation to water quality with an emphasis on feed and faeces—a review, Water, 9 (2017) 13.', '10.3390/w9010013'],
    ['Kasozi N., Abraham B., Kaiser H., Wilhelmi B., The complex microbiome in aquaponics: significance of the bacterial ecosystem, Annals of Microbiology, 71 (2021) 1–13.', '10.1186/s13213-020-01613-5'],
    ['El Rahimi S.A., Razeky M.M., Perdana A.W., Putra D.F., The growth performance of common carp (Cyprinus carpio) co-cultured with different vegetable plants in aquaponics system, Depik Jurnal Ilmu-Ilmu Perairan, Pesisir dan Perikanan, 10 (2021) 30–34.', '10.13170/depik.10.1.19467'],
    ['Byrd G.V., Jha B.R., Relative growth of lettuce (Lactuca sativa) and common carp (Cyprinus carpio) in aquaponics with different types of fish food, Water, 14 (2022) 3870.', '10.3390/w14233870'],
    ['Fuandila N.N., Lusiastuti A.M., Yuhana M., Santika A., Gosselin-Grenet A.-S., Cherif E., Avarre J.-C., Prevalence of Cyprinid herpesvirus 3 and ORF150 genomic variations in carp populations of Indonesia, Bulletin of the European Association of Fish Pathologists, 43 (2023) 102–113.', '10.48045/001c.84009'],
    ['Reyes Yanes A., Martinez P., Ahmad R., Towards automated aquaponics: a review on monitoring, IoT, and smart systems, Journal of Cleaner Production, 263 (2020) 121571.', '10.1016/j.jclepro.2020.121571'],
    ['Pramono T.B., Qothrunnada N.I., Asadi F., Cenggoro T.W., Pardamean B., Water quality monitoring system for aquaponic technology using the internet of things (IoT), Communications in Mathematical Biology and Neuroscience, 2023 (2023) 120.', '10.28919/cmbn/8221'],
    ['Alselek M., Alcaraz-Calero J.M., Segura-Garcia J., Wang Q., Water IoT monitoring system for aquaponics health and fishery applications, Sensors, 22 (2022) 7679.', '10.3390/s22197679'],
    ['Preena P.G., Rejish Kumar V.J., Singh I.S.B., Nitrification and denitrification in recirculating aquaculture systems: the processes and players, Reviews in Aquaculture, 13 (2021) 2053–2075.', '10.1111/raq.12558'],
    ['Ruiz P., Vidal J.M., Sepúlveda D., Torres C., Villouta G., Carrasco C., Aguilera F., Ruiz-Tagle N., Urrutia H., Overview and future perspectives of nitrifying bacteria on biofilters for recirculating aquaculture systems, Reviews in Aquaculture, 12 (2020) 1478–1494.', '10.1111/raq.12392'],
    ['Kasozi N., Kaiser H., Wilhelmi B., Metabarcoding analysis of bacterial communities associated with media grow bed zones in an aquaponic system, International Journal of Microbiology, 2020 (2020) 8884070.', '10.1155/2020/8884070'],
    ['Kurtoğlu İ.Z., Küçükağtaş A., Investigation of the effects of tomato (Lycopersicon esculentum) and lettuce (Lactuca sativa) cultivation in aquaponic systems on carp (Cyprinus carpio) welfare, Recep Tayyip Erdogan University Journal of Science and Engineering, 6 (2025) 259–286.', '10.53501/rteufemud.1643036'],
    ['Udanor C.N., Ossai N.I., Nweke E.O., Ogbuokiri B.O., Eneh A.H., Ugwuishiwu C.H., Aneke S.O., Ezuwgu A.O., Ugwoke P.O., Christiana A., An internet of things labelled dataset for aquaponics fish pond water quality monitoring system, Data in Brief, 43 (2022) 108400.', '10.1016/j.dib.2022.108400'],
    ['Islam M.M., Real-time dataset of pond water for fish farming using IoT devices, Data in Brief, 51 (2023) 109761.', '10.1016/j.dib.2023.109761'],
    ['Waluyo M., Rahmat B., Rachmanto T.A., Afandi M.I., Widyantara H., Harianto H., IoT-based Intelligent Fishcarelab System (IFS) for koi fish monitoring system, Proceedings of the International Conference on Science and Technology (ICST 2018), Atlantis Press (2018) 24–28.', '10.2991/icst-18.2018.6']
  ];
  AQ.REFS = REFS;
  var TABS = ['abstract', 'intro', 'lit', 'method', 'results', 'concl', 'refs', 'pdf'];
  var state = { tab: 'abstract', page: 1, zoom: 100 }, spy = null, panel = null, rootEl = null;
  function U(k) { return I18N.ui(k); }
  function esc(s) { return I18N.esc(s); }
  function rich(s) { return I18N.rich(s); }
  function f(n, d) { return I18N.fmt(n, d); }

  /* ---------- building blocks ---------- */
  function P(s) { return '<p>' + rich(s) + '</p>'; }
  function H(level, key, label) { return '<h' + level + ' class="a-h' + level + '" data-toc="' + esc(label || U(key)) + '">' + esc(U(key)) + '</h' + level + '>'; }
  function fig(id) {
    var F = FIGS.filter(function (x) { return x.id === id; })[0], cap = I18N.art().figs[id];
    return '<figure class="fig-frame" id="art-' + id + '" data-toc="' + esc(U('art.fig') + ' ' + F.n) + '">' +
      '<button class="fig-zoom" data-fig="' + F.n + '" aria-label="' + esc(U('art.fig') + ' ' + F.n) + '"><img src="' + F.src + '" alt="' + esc(cap) + '" loading="lazy"></button>' +
      '<figcaption><b>' + esc(U('art.fig')) + ' ' + F.n + '.</b> ' + rich(cap) + '</figcaption></figure>';
  }
  function tableWrap(n, cap, inner) {
    return '<div class="tbl-wrap" id="art-t' + n + '" data-toc="' + esc(U('art.table') + ' ' + n) + '"><div class="tbl-cap"><b>' + esc(U('art.table')) + ' ' + n + '.</b> ' + esc(cap) + '</div><div class="tbl-scroll">' + inner + '</div></div>';
  }
  function table1() {
    var T = I18N.art().t1;
    return tableWrap(1, T.cap, '<table class="tbl"><thead><tr>' + T.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      T.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + rich(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>');
  }
  function table2() {
    var T = I18N.art().t2;
    return tableWrap(2, T.cap, '<table class="tbl num"><thead><tr>' + T.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      T.rows.map(function (lab, i) { var d = AQ.T2[i]; return '<tr><td>' + esc(lab) + '</td><td>' + f(d[0], 2) + '</td><td>' + f(d[1], 2) + '</td><td>' + f(d[2], 2) + '</td></tr>'; }).join('') +
      '<tr class="tot"><td colspan="3">' + esc(T.mean) + '</td><td>' + f(AQ.T2MEAN, 2) + '</td></tr></tbody></table>');
  }
  function table3() {
    var T = I18N.art().t3;
    return tableWrap(3, T.cap, '<table class="tbl num"><thead><tr>' + T.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      T.rows.map(function (lab, i) {
        var d = AQ.T3[i]; return '<tr><td>' + esc(lab) + '</td><td>' + (d[0] == null ? '–' : f(d[0], d[2])) + '</td><td>' + f(d[1], d[2]) + '</td></tr>';
      }).join('') + '</tbody></table>');
  }
  function eq(n, html) { return '<div class="eq" dir="ltr"><span class="eq-f">' + html + '</span><span class="eq-n">(' + n + ')</span></div>'; }
  var EQ = {
    1: 'E = |x<sub>sensor</sub> − x<sub>ref</sub>| / x<sub>ref</sub> × 100%',
    2: 'RE = (C<sub>in</sub> − C<sub>out</sub>) / C<sub>in</sub> × 100%',
    3: 'SGR = (ln W<sub>t</sub> − ln W<sub>0</sub>) / t × 100%',
    4: 'FCR = total feed / total weight gain',
    5: 'SR = N<sub>t</sub> / N<sub>0</sub> × 100%'
  };

  /* ---------- tab content ---------- */
  function content(tab) {
    var A = I18N.art(), out = '';
    if (tab === 'abstract') {
      out += '<h1 class="a-title">' + esc(A.title) + '</h1>';
      out += '<p class="a-by"><span>' + esc(U('art.compiled')) + '</span> ' + AQ.AUTHORS.map(function (a) { return '<b>' + esc(a) + '</b>'; }).join(' · ') + ' · KMI Pondok Modern Tazakka · 2026</p>';
      out += H(2, 'h.abstract') + P(A.abs) + '<p class="kw"><b>' + esc(U('art.keywords')) + ':</b> ' + rich(A.kw) + '</p>';
    } else if (tab === 'intro') {
      out += '<span class="eyebrow">' + esc(U('art.ch')) + ' 1</span>' + H(2, 'h.intro') + A.intro.map(P).join('');
    } else if (tab === 'lit') {
      out += '<span class="eyebrow">' + esc(U('art.ch')) + ' 2</span>' + H(2, 'h.lit') + P(A.lit[0]) + fig('f1') + P(A.lit[1]) + P(A.lit[2]);
    } else if (tab === 'method') {
      var m = A.method;
      out += '<span class="eyebrow">' + esc(U('art.ch')) + ' 3</span>' + H(2, 'h.method') + P(m[0]) + fig('f2') + P(m[1]) + fig('f3') + fig('f4') + table1() + fig('f5') + P(m[2]) +
        P(m[3]) + eq(1, EQ[1]) + P(m[4]) + eq(2, EQ[2]) + P(m[5]) + eq(3, EQ[3] + ' <span class="eq-u">(' + esc(U('unit.pctday')) + ')</span>') + eq(4, EQ[4]) + eq(5, EQ[5]) + P(m[6]);
    } else if (tab === 'results') {
      out += '<span class="eyebrow">' + esc(U('art.ch')) + ' 4</span>' + H(2, 'h.results') + H(3, 'h.r1') + table2() + A.r1.map(P).join('') +
        H(3, 'h.r2') + fig('f6') + P(A.r2[0]) + P(A.r2[1]) + fig('f7') + H(3, 'h.r3') + table3() + A.r3.map(P).join('');
    } else if (tab === 'concl') {
      out += '<span class="eyebrow">' + esc(U('art.ch')) + ' 5</span>' + H(2, 'h.concl') + A.concl.map(P).join('');
    } else if (tab === 'refs') {
      out += H(2, 'h.refs') + '<ol class="refs">' + REFS.map(function (r, i) {
        return '<li id="ref-' + (i + 1) + '" value="' + (i + 1) + '"><bdi dir="ltr" class="ltr">' + esc(r[0]) + ' <a href="https://doi.org/' + r[1] + '" target="_blank" rel="noopener">https://doi.org/' + r[1] + '</a></bdi></li>';
      }).join('') + '</ol>';
    }
    return out;
  }

  /* ---------- PDF download ---------- */
  function toast(msg) {
    var t = document.getElementById('a-toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 4200);
  }
  /* Plain download link (works on any static host); falls back to opening the PDF in a new tab. */
  function downloadPdf() {
    try {
      var a = document.createElement('a');
      a.href = PDF; a.download = 'AquaPlant-Article.pdf'; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {
      toast(U('art.dl.fail'));
      try { window.open(PDF, '_blank'); } catch (x) {}
    }
  }

  /* ---------- PDF viewer ---------- */
  function viewer() {
    var opts = ''; for (var i = 1; i <= NPAGES; i++) opts += '<option value="' + i + '"' + (i === state.page ? ' selected' : '') + '>' + i + '</option>';
    return '<div class="pdfv">' +
      '<div class="pdfv-bar">' +
        '<button class="btn ghost sm" id="pv-prev" aria-label="' + esc(U('art.pdf.prev')) + '">‹</button>' +
        '<label>' + esc(U('art.pdf.page')) + ' <select id="pv-sel">' + opts + '</select> <span class="ltr">' + esc(U('art.pdf.of')) + ' ' + NPAGES + '</span></label>' +
        '<button class="btn ghost sm" id="pv-next" aria-label="' + esc(U('art.pdf.next')) + '">›</button>' +
        '<span class="sp"></span>' +
        '<button class="btn ghost sm" id="pv-zm" aria-label="−">−</button>' +
        '<input type="range" id="pv-zoom" min="50" max="300" step="10" value="' + state.zoom + '" aria-label="' + esc(U('art.pdf.zoom')) + '">' +
        '<button class="btn ghost sm" id="pv-zp" aria-label="+">+</button><output id="pv-out" class="ltr">' + state.zoom + '%</output>' +
        '<button class="btn primary sm" id="pv-dl">' + esc(U('art.dl')) + '</button>' +
      '</div>' +
      '<div class="pdfv-stage" id="pv-stage"><img id="pv-img" alt="PDF ' + esc(U('art.pdf.page')) + ' ' + state.page + '" style="width:' + (state.zoom * 7.2) + 'px"></div></div>';
  }
  function wireViewer(root) {
    var img = root.querySelector('#pv-img'), sel = root.querySelector('#pv-sel'), zr = root.querySelector('#pv-zoom'), out = root.querySelector('#pv-out');
    function show() {
      img.src = 'assets/pages/p' + (state.page < 10 ? '0' : '') + state.page + '.jpg'; img.alt = 'PDF ' + state.page + '/' + NPAGES;
      sel.value = state.page; img.style.width = (state.zoom * 7.2) + 'px'; zr.value = state.zoom; out.textContent = state.zoom + '%';
    }
    function go(d) { state.page = Math.min(NPAGES, Math.max(1, state.page + d)); show(); root.querySelector('#pv-stage').scrollTop = 0; }
    function zoom(v) { state.zoom = Math.min(300, Math.max(50, v)); show(); }
    root.querySelector('#pv-prev').onclick = function () { go(-1); }; root.querySelector('#pv-next').onclick = function () { go(1); };
    sel.onchange = function () { state.page = +sel.value; show(); };
    zr.oninput = function () { zoom(+zr.value); };
    root.querySelector('#pv-zm').onclick = function () { zoom(state.zoom - 10); }; root.querySelector('#pv-zp').onclick = function () { zoom(state.zoom + 10); };
    root.querySelector('#pv-dl').onclick = downloadPdf;
    show();
  }

  /* ---------- TOC + scroll spy ---------- */
  function buildToc() {
    var toc = rootEl.querySelector('#a-toc-list'); toc.innerHTML = '';
    if (spy) { spy.disconnect(); spy = null; }
    var targets = Array.prototype.slice.call(panel.querySelectorAll('[data-toc]'));
    var links = [];
    targets.forEach(function (t, i) {
      if (!t.id) t.id = 'toc-' + i;
      var a = document.createElement('a'); a.href = '#article-' + state.tab; a.textContent = t.getAttribute('data-toc');
      a.className = t.tagName === 'H3' ? 'lv3' : (t.tagName === 'H2' ? 'lv2' : 'lv-item');
      a.addEventListener('click', function (e) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      toc.appendChild(a); links.push(a);
    });
    rootEl.querySelector('.a-toc').style.display = targets.length ? '' : 'none';
    if (!('IntersectionObserver' in window) || !targets.length) return;
    spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          var idx = targets.indexOf(e.target);
          links.forEach(function (l, i) { l.classList.toggle('on', i === idx); if (i === idx) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current'); });
        }
      });
    }, { rootMargin: '-96px 0px -62% 0px' });
    targets.forEach(function (t) { spy.observe(t); });
    if (links[0]) links[0].classList.add('on');
  }

  function showTab(tab, scroll) {
    if (TABS.indexOf(tab) < 0) tab = 'abstract';
    state.tab = tab;
    rootEl.querySelectorAll('.a-tabs button').forEach(function (b) { var on = b.getAttribute('data-tab') === tab; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    var isPdf = tab === 'pdf';
    rootEl.querySelector('.a-layout').classList.toggle('pdf-mode', isPdf);
    if (isPdf) { panel.innerHTML = viewer(); wireViewer(panel); } else { panel.innerHTML = content(tab); }
    panel.setAttribute('aria-labelledby', 'tab-' + tab);
    buildToc();
    var act = rootEl.querySelector('.a-tabs [aria-selected="true"]'); if (act && act.scrollIntoView) { try { act.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} }
    if (scroll) { var top = rootEl.querySelector('.a-tabs').getBoundingClientRect().top + window.pageYOffset - 70; window.scrollTo({ top: Math.max(0, top), behavior: 'auto' }); }
  }

  window.Pages.article = {
    mount: function (root, sub) {
      rootEl = root;
      state.tab = TABS.indexOf(sub) >= 0 ? sub : state.tab;
      root.innerHTML =
        '<div class="wrap a-wrap">' +
          '<div class="a-head"><div><span class="eyebrow">Aqua Plant</span><h1 class="h-page">' + esc(U('art.title')) + '</h1></div>' +
          '<button class="btn primary" id="a-dl">' + esc(U('art.dl')) + '</button></div>' +
          '<div class="a-tabs" role="tablist" aria-label="' + esc(U('art.title')) + '">' + TABS.map(function (t) {
            return '<button role="tab" id="tab-' + t + '" data-tab="' + t + '" aria-selected="false">' + esc(U('art.tab.' + t)) + '</button>';
          }).join('') + '</div>' +
          '<div class="a-layout"><aside class="a-toc"><details open><summary>' + esc(U('art.toc')) + '</summary><nav id="a-toc-list" aria-label="' + esc(U('art.toc')) + '"></nav></details></aside>' +
          '<article class="a-panel" role="tabpanel" tabindex="0"></article></div>' +
          '<div class="toast" id="a-toast" role="status"></div></div>';
      panel = root.querySelector('.a-panel');
      root.querySelector('#a-dl').onclick = downloadPdf;
      root.querySelectorAll('.a-tabs button').forEach(function (b, i, all) {
        b.addEventListener('click', function () { location.hash = 'article-' + b.getAttribute('data-tab'); });
        b.addEventListener('keydown', function (e) {
          var k = e.key, rtl = I18N.isRTL(), n = null;
          if (k === 'ArrowRight') n = i + (rtl ? -1 : 1); else if (k === 'ArrowLeft') n = i + (rtl ? 1 : -1);
          if (n != null && all[n]) { e.preventDefault(); all[n].focus(); all[n].click(); }
        });
      });
      panel.addEventListener('click', function (e) {
        var c = e.target.closest('.cite');
        if (c) {
          e.preventDefault(); var n = c.getAttribute('data-ref');
          if (state.tab !== 'refs') { location.hash = 'article-refs'; setTimeout(function () { hit(n); }, 80); } else hit(n);
          return;
        }
        var z = e.target.closest('.fig-zoom'); if (z && window.Lightbox) window.Lightbox.open(+z.getAttribute('data-fig') - 1);
      });
      function hit(n) {
        var li = document.getElementById('ref-' + n); if (!li) return;
        li.scrollIntoView({ behavior: 'smooth', block: 'center' }); li.classList.add('flash'); setTimeout(function () { li.classList.remove('flash'); }, 1800);
      }
      showTab(state.tab, false);
    },
    onSub: function (sub) { showTab(sub || 'abstract', true); },
    unmount: function () { if (spy) spy.disconnect(); spy = null; }
  };
})();
