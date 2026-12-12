/* Testimonial page: visitors send a written testimonial to Supabase (table aquaplant_testimoni).
   New entries are automatically saved as 'disetujui' (Supabase trigger), so they appear right away. */
(function () {
  var MIN_TXT = 20, MAX_TXT = 600, TABLE = 'aquaplant_testimoni';
  var LOCALE = { id: 'id-ID', en: 'en-GB', ar: 'ar-u-nu-latn' };
  var S = null;

  function U(k) { return I18N.ui(k); }
  function esc(s) { return I18N.esc(s); }
  function fmtDate(ts) {
    try { return new Date(ts).toLocaleDateString(LOCALE[I18N.lang] || 'id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; }
  }

  function skeleton() {
    return '<div class="wrap">' +
      '<div class="tt-head reveal"><span class="eyebrow">Aqua Plant</span><h1 class="h-page">' + esc(U('tt.title')) + '</h1><p class="lead">' + esc(U('tt.sub')) + '</p></div>' +
      '<div class="tt-grid">' +
        '<form class="card tt-form reveal" data-ref="form" novalidate>' +
          '<h2 class="h-sub">' + esc(U('tt.form.title')) + '</h2>' +
          '<p class="tt-state" data-ref="state" role="status" hidden></p>' +
          '<fieldset class="tt-fields" data-ref="fields">' +
            '<div class="tt-row2">' +
              '<label class="tt-f"><span>' + esc(U('tt.name')) + '</span><input data-ref="name" dir="auto" maxlength="60" autocomplete="name" placeholder="' + esc(U('tt.name.ph')) + '"></label>' +
              '<label class="tt-f"><span>' + esc(U('tt.role')) + '</span><input data-ref="role" dir="auto" maxlength="60" placeholder="' + esc(U('tt.role.ph')) + '"></label>' +
            '</div>' +
            '<label class="tt-chk"><input type="checkbox" data-ref="anon"><span>' + esc(U('tt.anon')) + '</span></label>' +
            '<label class="tt-f"><span>' + esc(U('tt.msg')) + '</span>' +
              '<textarea data-ref="msg" dir="auto" rows="6" maxlength="' + MAX_TXT + '" placeholder="' + esc(U('tt.msg.ph')) + '"></textarea></label>' +
            '<div class="tt-count" dir="ltr" data-ref="count">0 / ' + MAX_TXT + '</div>' +
          '</fieldset>' +
          '<p class="tt-err" data-ref="err" role="alert"></p>' +
          '<div class="tt-actions"><button type="submit" class="btn primary" data-ref="send">' + esc(U('tt.send')) + '</button></div>' +
          '<p class="tt-priv">' + esc(U('tt.privacy')) + '</p>' +
        '</form>' +
        '<section class="tt-list" aria-live="polite">' +
          '<div class="tt-lhead"><h2 class="h-sub">' + esc(U('tt.list.title')) + ' <span class="tt-n" data-ref="n"></span></h2></div>' +
          '<p class="tt-state" data-ref="lstate">' + esc(U('tt.loading')) + '</p>' +
          '<div class="tt-cards" data-ref="cards"></div>' +
        '</section>' +
      '</div></div>';
  }

  function Q(root, ref) { return root.querySelector('[data-ref="' + ref + '"]'); }
  function setErr(msg) { S.el.err.textContent = msg || ''; }

  function card(d) {
    var art = document.createElement('article');
    art.className = 'tt-card';
    var anon = !d.nama;
    var top = document.createElement('div'); top.className = 'tt-top';
    var av = document.createElement('span'); av.className = 'tt-av'; av.setAttribute('aria-hidden', 'true');
    av.textContent = anon ? '?' : Array.from(String(d.nama))[0].toUpperCase();
    var who = document.createElement('div'); who.className = 'tt-who';
    var nm = document.createElement('b'); nm.textContent = anon ? U('tt.anonname') : d.nama; nm.setAttribute('dir', 'auto');
    who.appendChild(nm);
    if (d.peran) { var rl = document.createElement('span'); rl.textContent = d.peran; rl.setAttribute('dir', 'auto'); who.appendChild(rl); }
    top.appendChild(av); top.appendChild(who);
    art.appendChild(top);
    var p = document.createElement('p'); p.className = 'tt-text'; p.setAttribute('dir', 'auto'); p.textContent = d.pesan; art.appendChild(p);
    var foot = document.createElement('div'); foot.className = 'tt-foot';
    var dt = document.createElement('time'); dt.textContent = fmtDate(d.created_at); foot.appendChild(dt);
    art.appendChild(foot);
    return art;
  }

  function renderList() {
    if (!S || !S.alive) return;
    var e = S.el, items = S.items || [];
    e.cards.innerHTML = '';
    items.forEach(function (d) { e.cards.appendChild(card(d)); });
    e.n.textContent = items.length ? '(' + items.length + ' ' + U('tt.count') + ')' : '';
    var msg = '';
    if (S.failed) msg = U('tt.e.load');
    else if (!S.loaded) msg = U('tt.loading');
    else if (!items.length) msg = U('tt.empty');
    e.lstate.textContent = msg; e.lstate.hidden = !msg;
  }

  function load() {
    var st = S;
    Backend.list(TABLE, 'id,nama,peran,pesan,bahasa,created_at', 'created_at.desc', 300).then(function (rows) {
      if (!st.alive) return;
      st.items = rows || []; st.loaded = true; st.failed = false; renderList();
    }).catch(function () {
      if (!st.alive) return;
      st.loaded = true; st.failed = true; renderList();
    });
  }

  function submit() {
    var e = S.el;
    if (S.busy) return;
    setErr(''); e.state.hidden = true;
    var name = e.name.value.trim().slice(0, 60), role = e.role.value.trim().slice(0, 60), text = e.msg.value.trim();
    if (!e.anon.checked && name.length < 2) { setErr(U('tt.e.name')); e.name.focus(); return; }
    if (text.length < MIN_TXT) { setErr(U('tt.e.short')); e.msg.focus(); return; }
    var row = { nama: e.anon.checked ? null : name, peran: role || null, pesan: text.slice(0, MAX_TXT), bahasa: I18N.lang };
    S.busy = true; e.send.disabled = true; e.send.textContent = U('tt.sending');
    var st = S;
    Backend.insert(TABLE, row).then(function () {
      if (!st.alive) return;
      e.form.reset(); e.count.textContent = '0 / ' + MAX_TXT;
      e.state.textContent = U('tt.sent'); e.state.hidden = false;
      load();
    }).catch(function (er) {
      if (!st.alive) return;
      setErr(er && er.message && /Terlalu banyak/.test(er.message) ? U('tt.e.rate') : U('tt.e.save'));
    }).then(function () {
      if (!st.alive) return;
      st.busy = false; e.send.disabled = false; e.send.textContent = U('tt.send');
    });
  }

  function bind() {
    var r = S.root, e = S.el = {};
    ['form', 'state', 'fields', 'name', 'role', 'anon', 'msg', 'count', 'err', 'send', 'n', 'lstate', 'cards'].forEach(function (k) { e[k] = Q(r, k); });
    e.msg.addEventListener('input', function () { e.count.textContent = e.msg.value.length + ' / ' + MAX_TXT; });
    e.anon.addEventListener('change', function () { e.name.disabled = e.anon.checked; });
    e.form.addEventListener('submit', function (ev) { ev.preventDefault(); submit(); });
  }

  window.Pages.testimonial = {
    mount: function (root) {
      S = { root: root, alive: true, items: null, loaded: false, failed: false, busy: false };
      root.innerHTML = skeleton();
      bind(); renderList(); load();
    },
    unmount: function () { if (S) S.alive = false; S = null; }
  };
})();
