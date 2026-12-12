/* i18n core: language registry, formatting, rich-text helper */
window.Pages = window.Pages || {}; window.AQ = window.AQ || {};
(function () {
  var I = {
    lang: 'id',
    data: {},
    reg: function (l, o) { this.data[l] = o; },
    ui: function (k) {
      var d = this.data[this.lang], f = this.data.id;
      if (d && d.ui && d.ui[k] != null) return d.ui[k];
      if (f && f.ui && f.ui[k] != null) return f.ui[k];
      return k;
    },
    art: function () { return (this.data[this.lang] || this.data.id).art; },
    dir: function () { return this.lang === 'ar' ? 'rtl' : 'ltr'; },
    isRTL: function () { return this.lang === 'ar'; },
    fmt: function (n, dec) {
      var s = Number(n).toFixed(dec == null ? 2 : dec);
      return this.lang === 'id' ? s.replace('.', ',') : s;
    },
    esc: function (s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },
    /* {{x}} -> LTR-isolated run, [n] -> citation link */
    rich: function (s) {
      s = this.esc(s);
      s = s.replace(/\{\{(.+?)\}\}/g, '<bdi dir="ltr" class="ltr">$1</bdi>');
      s = s.replace(/\[(\d{1,2})\]/g, '<a class="cite" href="#article-refs" data-ref="$1"><bdi dir="ltr" class="ltr">[$1]</bdi></a>');
      return s;
    },
    apply: function (root) {
      var self = this;
      (root || document).querySelectorAll('[data-i18n]').forEach(function (el) {
        el.textContent = self.ui(el.getAttribute('data-i18n'));
      });
      (root || document).querySelectorAll('[data-i18n-attr]').forEach(function (el) {
        el.getAttribute('data-i18n-attr').split(';').forEach(function (p) {
          var a = p.split(':'); el.setAttribute(a[0], self.ui(a[1]));
        });
      });
    },
    set: function (l) {
      if (!this.data[l]) l = 'id';
      this.lang = l;
      var h = document.documentElement;
      h.setAttribute('lang', l);
      h.setAttribute('dir', this.dir());
      try { localStorage.setItem('aq-lang', l); } catch (e) {}
    }
  };
  window.I18N = I;
})();
