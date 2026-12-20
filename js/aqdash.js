/* Dasbor AquaPlant (halaman menu Dashboard). Dibangun dari proyek dasbor; konfigurasi ada di js/aqdash-config.js */
(function () {
var CONFIG = window.AQUAPLANT_CONFIG || {};
CONFIG.FIREBASE = CONFIG.FIREBASE || {};
var RESIZE = null, MARKUP = "<div class=\"ap\" dir=\"ltr\" lang=\"id\">\n<div class=\"ap-sticky\"><nav class=\"ap-nav\" aria-label=\"Bagian dasbor\"><div class=\"ap-in\">\n<div class=\"ap-brand\">Aqua<span>Plant</span></div>\n<button data-go=\"ap-ringkasan\">Ringkasan</button>\n<button data-go=\"ap-iot\">Sensor</button>\n<button data-go=\"ap-sistem\">Sistem</button>\n<button data-go=\"ap-hasil\">Hasil</button>\n</div></nav>\n<div class=\"ap-live\"><div class=\"ap-in\">\n<div class=\"ap-seg\" role=\"group\" aria-label=\"Mode data\"><button type=\"button\" data-mode=\"dummy\" aria-pressed=\"true\">Dummy</button><button type=\"button\" data-mode=\"asli\" aria-pressed=\"false\">Asli</button></div>\n<div id=\"ap-live-status\" class=\"ap-status\" aria-live=\"polite\" data-draw=\"none\">—</div>\n<button type=\"button\" id=\"ap-pause\" class=\"ap-ghost\" hidden>Hentikan data dummy</button>\n</div></div>\n<div id=\"ap-off\" class=\"ap-off\" role=\"alert\" hidden></div>\n</div>\n\n<section class=\"ap-band\" id=\"ap-ringkasan\">\n<div class=\"ap-in\">\n<div class=\"ap-chips\"><span class=\"ap-chip\">Biofilter + IoT</span><span class=\"ap-chip\">Ikan mas + selada</span><span class=\"ap-chip\">ESP32 · 5 sensor</span><span class=\"ap-chip\">Uji coba 28 hari</span></div>\n<div class=\"ap-bubs\" data-draw=\"bubbles\" data-source=\"kpi\" id=\"angka-utama\" data-embeddable></div>\n<div class=\"ap-sum\" data-draw=\"sumcards\" data-source=\"kpi\" style=\"margin-top:14px\"></div>\n</div>\n</section>\n\n<section class=\"ap-band\" id=\"ap-iot\">\n<div class=\"ap-in\">\n<div class=\"ap-sh\"><h2>Sensor</h2></div>\n<div class=\"ap-tiles\" data-draw=\"tiles\" data-source=\"thresholds observed\" id=\"sensor-tiles\" data-embeddable></div>\n<div class=\"ap-card\" style=\"margin-top:16px\" id=\"kartu-riwayat\">\n<h3>Riwayat bacaan sensor</h3>\n<div class=\"ap-hist\" data-draw=\"history\"></div>\n</div>\n<div class=\"ap-grid ap-g2\" style=\"margin-top:16px\">\n<div class=\"ap-card\" id=\"kartu-rentang\" data-embeddable>\n<h3>Rentang teramati vs target</h3>\n<div class=\"ap-legend\"><span><i style=\"background:var(--lime1)\"></i>Target</span><span><i style=\"background:var(--teal)\"></i>Teramati</span></div>\n<div class=\"ap-chart\" data-draw=\"ranges\" data-source=\"observed\"></div>\n<div class=\"ap-stats\" data-draw=\"rangenote\"></div>\n</div>\n<div class=\"ap-card\" id=\"kartu-rantai\" data-embeddable>\n<h3>Rantai pemantauan dan respons</h3>\n<div class=\"ap-chain\" style=\"margin-top:8px\">\n<div class=\"ap-col\"><div class=\"ap-box\"><b>5 sensor</b><span>suhu · pH · TDS · kekeruhan · level</span></div></div>\n<div class=\"arr\" aria-hidden=\"true\">→</div>\n<div class=\"ap-box dark\"><b>ESP32</b><span>ambang + Wi-Fi</span></div>\n<div class=\"arr\" aria-hidden=\"true\">→</div>\n<div class=\"ap-col\"><div class=\"ap-box lime\"><b>Dasbor awan</b></div><div class=\"ap-box lime\"><b>Notifikasi ponsel</b></div></div>\n</div>\n</div>\n</div>\n<div class=\"ap-card\" style=\"margin-top:16px\" id=\"kartu-simulasi\" data-embeddable>\n<h3>Simulasi logika ESP32 <span class=\"ap-tag\">simulasi aturan, bukan pengukuran</span></h3>\n<div class=\"ap-sim\" data-draw=\"sim\" data-source=\"thresholds\"></div>\n</div>\n</div>\n</section>\n\n<section class=\"ap-band\" id=\"ap-sistem\">\n<div class=\"ap-in\">\n<div class=\"ap-sh\"><h2>Sistem</h2></div>\n<div class=\"ap-card\" id=\"kartu-diagram\" data-embeddable>\n<h3>Alur air</h3>\n<div class=\"ap-chart\" data-draw=\"diagram\" data-source=\"system\" style=\"min-height:200px\"></div>\n</div>\n<div class=\"ap-grid ap-g2\" style=\"margin-top:16px\">\n<div class=\"ap-card\" id=\"kartu-waktu\" data-embeddable>\n<h3>Jadwal percobaan</h3>\n<div class=\"ap-tl\" data-draw=\"timeline\" data-source=\"timeline\"></div>\n<div class=\"ap-facts\" data-draw=\"sysfacts\" data-source=\"system\"></div>\n</div>\n<div class=\"ap-card\" id=\"kartu-nitrogen\" data-embeddable>\n<h3>Siklus nitrogen</h3>\n<div class=\"ap-loop\">\n<div class=\"ap-step\"><span class=\"chem\">NH₃ / NH₄⁺</span><h4>Ikan</h4></div>\n<div class=\"ap-step\"><span class=\"chem\">NO₂⁻</span><h4>Nitrosomonas</h4></div>\n<div class=\"ap-step\"><span class=\"chem\">NO₃⁻</span><h4>Nitrobacter, Nitrospira</h4></div>\n<div class=\"ap-step ret\"><span class=\"chem\">Nutrien</span><h4>Selada</h4></div>\n</div>\n</div>\n</div>\n</div>\n</section>\n\n<section class=\"ap-band\" id=\"ap-hasil\">\n<div class=\"ap-in\">\n<div class=\"ap-sh\"><h2>Hasil</h2></div>\n<div class=\"ap-grid ap-g2\">\n<div class=\"ap-card\" id=\"kartu-sensor\" data-embeddable>\n<h3>Galat sensor vs alat acuan</h3>\n<div class=\"ap-chart\" data-draw=\"sensorbars\" data-source=\"sensors\"></div>\n<div class=\"ap-stats\">\n<div class=\"ap-stat\"><span>Rata-rata galat</span><b><span data-draw=\"c\" data-source=\"errMean\">—</span>%</b></div>\n<div class=\"ap-stat\"><span>Batas batang</span><b><span data-draw=\"v\" data-source=\"sensors\" data-field=\"limit_pct\" data-where=\"key=temp\">—</span>%</b></div>\n</div>\n<div class=\"ap-wrap\" style=\"margin-top:12px\"><table class=\"ap-table\" data-source=\"sensors\" data-row-key=\"key\"><thead><tr><th data-field=\"parameter\">Parameter</th><th data-field=\"sensor\">Sensor</th><th data-field=\"ref\">Acuan</th><th data-field=\"error_pct\">Galat (%)</th></tr></thead><tbody data-draw=\"sensortb\"></tbody></table></div>\n</div>\n<div class=\"ap-card\" id=\"kartu-tumbuh\" data-embeddable>\n<h3>Pertumbuhan: awal vs akhir 28 hari</h3>\n<div class=\"ap-legend\"><span><i style=\"background:var(--mint4)\"></i>Awal</span><span><i style=\"background:var(--teal)\"></i>Akhir</span></div>\n<div class=\"ap-chart\" data-draw=\"growth\" data-source=\"growth\"></div>\n<div class=\"ap-stats\">\n<div class=\"ap-stat\"><span>Bobot ikan naik</span><b><span data-draw=\"c\" data-source=\"carpGain\">—</span> g</b></div>\n<div class=\"ap-stat\"><span>Kenaikan bobot</span><b><span data-draw=\"c\" data-source=\"carpGainPct\">—</span>%</b></div>\n<div class=\"ap-stat\"><span>Tinggi selada</span><b>×<span data-draw=\"c\" data-source=\"heightX\">—</span></b></div>\n<div class=\"ap-stat\"><span>Daun selada</span><b>×<span data-draw=\"c\" data-source=\"leavesX\">—</span></b></div>\n<div class=\"ap-stat\"><span>Pembanding literatur</span><b><span data-draw=\"v\" data-source=\"refs\" data-field=\"value\" data-where=\"key=carp_ref_gain\">—</span> g</b></div>\n</div>\n</div>\n</div>\n<div class=\"ap-card\" style=\"margin-top:16px\" id=\"kartu-biofilter\" data-embeddable>\n<h3>Biofilter</h3>\n<div class=\"ap-grid ap-g2\">\n<div>\n<div class=\"ap-cap\" style=\"margin-bottom:6px\">Start-up: puncak amonia dan nitrit</div>\n<div class=\"ap-chart\" data-draw=\"startup\" data-source=\"biofilter\"></div>\n</div>\n<div>\n<div class=\"ap-cap\" style=\"margin-bottom:6px\">Amonia total (TAN) masuk dan keluar</div>\n<div class=\"ap-chart\" data-draw=\"tan\" data-source=\"biofilter tanRemoved\"></div>\n</div>\n</div>\n<div class=\"ap-stats\">\n<div class=\"ap-stat\"><span>Matang dalam</span><b><span data-draw=\"v\" data-source=\"biofilter\" data-field=\"value\" data-where=\"key=mature\">—</span> hari</b></div>\n</div>\n</div>\n</div>\n</section>\n\n<footer class=\"ap-foot\"><div class=\"ap-in\">Sumber: makalah AquaPlant · KMI Pondok Modern Tazakka · i2ASPO 2026</div></footer>\n</div>";
/* ===== Lapisan data mandiri: pengganti API dasbor Claude + sumber data Dummy/Asli ===== */
var DATA = {"kpi": [{"key": "sensor_error", "label": "Galat sensor rata-rata", "value": "1.43", "unit": "%", "note": "terhadap alat ukur acuan", "tone": "teal"}, {"key": "in_range", "label": "Waktu semua parameter dalam rentang", "value": "94.60", "unit": "%", "note": "selama pemantauan 28 hari", "tone": "lime"}, {"key": "ammonia_removal", "label": "Amonia total (TAN) tersaring biofilter", "value": "88.11", "unit": "%", "note": "inlet dibanding outlet biofilter", "tone": "teal"}, {"key": "survival", "label": "Kelangsungan hidup ikan mas", "value": "100.00", "unit": "%", "note": "selama 28 hari uji coba", "tone": "orange"}, {"key": "sgr", "label": "Laju pertumbuhan spesifik ikan mas", "value": "1.65", "unit": "%/hari", "note": "SGR", "tone": "orange"}, {"key": "fcr", "label": "Rasio konversi pakan", "value": "1.32", "unit": "", "note": "FCR ikan mas", "tone": "orange"}, {"key": "lettuce_fw", "label": "Bobot segar selada", "value": "85.40", "unit": "g/tanaman", "note": "tanpa pupuk sintetis", "tone": "lime"}], "sensors": [{"key": "temp", "parameter": "Suhu", "sensor": "25.40", "ref": "25.20", "error_pct": "0.79", "unit": "°C", "limit_pct": "5"}, {"key": "ph", "parameter": "pH", "sensor": "7.15", "ref": "7.22", "error_pct": "0.97", "unit": "", "limit_pct": "5"}, {"key": "tds", "parameter": "Padatan terlarut (TDS)", "sensor": "285.00", "ref": "278.00", "error_pct": "2.52", "unit": "ppm", "limit_pct": "5"}], "thresholds": [{"key": "temp", "parameter": "Suhu air", "short": "Suhu", "lo": "22", "hi": "28", "alarm_lo": "", "unit": "°C", "response": "Alarm di luar rentang", "action": "Alarm"}, {"key": "ph", "parameter": "pH", "short": "pH", "lo": "6.8", "hi": "7.5", "alarm_lo": "", "unit": "", "response": "Alarm dan notifikasi di luar rentang", "action": "Notifikasi"}, {"key": "tds", "parameter": "Padatan terlarut", "short": "TDS", "lo": "150", "hi": "500", "alarm_lo": "", "unit": "ppm", "response": "Notifikasi untuk ganti sebagian air", "action": "Notifikasi"}, {"key": "turb", "parameter": "Kekeruhan", "short": "Turbiditas", "lo": "", "hi": "25", "alarm_lo": "", "unit": "NTU", "response": "Notifikasi untuk membersihkan filter mekanis", "action": "Notifikasi"}, {"key": "level", "parameter": "Level air", "short": "Level air", "lo": "80", "hi": "", "alarm_lo": "", "unit": "% tinggi tangki", "response": "Alarm di bawah batas", "action": "Alarm"}], "observed": [{"key": "temp", "parameter": "Suhu air", "unit": "°C", "obs_min": "24.8", "obs_max": "26.2", "tgt_min": "22", "tgt_max": "28"}, {"key": "ph", "parameter": "pH", "unit": "", "obs_min": "7.05", "obs_max": "7.30", "tgt_min": "6.8", "tgt_max": "7.5"}], "growth": [{"key": "carp_weight", "group": "Ikan mas", "indicator": "Bobot rata-rata", "initial": "12.50", "final": "19.84", "unit": "g"}, {"key": "carp_length", "group": "Ikan mas", "indicator": "Panjang rata-rata", "initial": "8.50", "final": "12.20", "unit": "cm"}, {"key": "lettuce_height", "group": "Selada", "indicator": "Tinggi tanaman", "initial": "4.20", "final": "18.50", "unit": "cm"}, {"key": "lettuce_leaves", "group": "Selada", "indicator": "Jumlah daun per tanaman", "initial": "3", "final": "11", "unit": "helai"}], "biofilter": [{"key": "nh3_peak", "label": "Puncak amonia", "value": "2.40", "unit": "mg/L", "day": "4", "note": "saat start-up biofilter"}, {"key": "no2_peak", "label": "Puncak nitrit", "value": "1.15", "unit": "mg/L", "day": "8", "note": "setelah puncak amonia"}, {"key": "mature", "label": "Biofilter matang", "value": "14", "unit": "hari", "day": "14", "note": "siklus tanpa ikan"}, {"key": "tan_in", "label": "TAN masuk biofilter", "value": "1.85", "unit": "mg/L", "day": "", "note": "uji utama"}, {"key": "tan_out", "label": "TAN keluar biofilter", "value": "0.22", "unit": "mg/L", "day": "", "note": "uji utama"}, {"key": "re", "label": "Efisiensi penyisihan TAN", "value": "88.11", "unit": "%", "day": "", "note": "RE"}], "timeline": [{"key": "cycling", "label": "Penyiapan biofilter", "days": "14", "note": "tanpa ikan; sumber amonia dan media berbibit"}, {"key": "quarantine", "label": "Karantina ikan", "days": "7", "note": "sebelum ditebar ke bak"}, {"key": "trial", "label": "Uji coba", "days": "28", "note": "1–28 Oktober 2026"}], "system": [{"key": "tank", "label": "Bak ikan", "value": "60", "unit": "L", "detail": "bak kaca"}, {"key": "carp", "label": "Ikan mas", "value": "15", "unit": "ekor", "detail": "Cyprinus carpio; bobot awal rata-rata 12.50 g"}, {"key": "lettuce", "label": "Bibit selada", "value": "12", "unit": "bibit", "detail": "Lactuca sativa; umur 14 hari setelah semai"}, {"key": "feed", "label": "Pakan", "value": "3.0", "unit": "% biomassa/hari", "detail": "pelet komersial"}, {"key": "logging", "label": "Pencatatan sensor", "value": "1", "unit": "menit", "detail": "rata-rata sepuluh pembacaan per menit"}, {"key": "sensors_n", "label": "Jumlah sensor", "value": "5", "unit": "sensor", "detail": "suhu; pH; TDS; kekeruhan; level air"}], "refs": [{"key": "carp_ref_gain", "label": "Pertambahan bobot ikan mas pada perlakuan terbaik uji akuaponik 28 hari pembanding", "value": "3.93", "unit": "g"}]};
var OBS0 = DATA.observed, THR0 = DATA.thresholds;
delete DATA.observed; delete DATA.thresholds;
var CALCS = {}, DRAWS = {}, DYN = {};
var dash = {
  data: function (id) {
    if (DYN[id]) { try { return { status: 'ok', data: DYN[id]() }; } catch (e) { return { status: 'error' }; } }
    if (CALCS[id]) {
      try { var c = CALCS[id]; return { status: 'ok', data: c.fn.apply(null, c.inputs.map(function (i) { return dash.data(i).data; })) }; }
      catch (e) { return { status: 'error' }; }
    }
    return DATA[id] ? { status: 'ok', data: DATA[id] } : { status: 'error' };
  },
  calc: function (id, o) { CALCS[id] = o; },
  draw: function (name, spec) { DRAWS[name] = typeof spec === 'function' ? { update: spec } : spec; }
};
function runDraws(only) {
  Object.keys(DRAWS).forEach(function (name) {
    if (only && only.indexOf(name) < 0) return;
    var spec = DRAWS[name];
    document.querySelectorAll('[data-draw="' + name + '"]').forEach(function (el) {
      try {
        if (spec.mount && !el.__ap) el.__ap = spec.mount(el);
        spec.update(el, el.__ap);
      } catch (e) { if (window.console) console.error('Gagal menggambar ' + name, e); }
    });
  });
}
var pending = null;
function refresh(names) {
  pending = (pending || []).concat(names || ['tiles', 'ranges', 'history', 'rangenote']);
  if (refresh.t) return;
  refresh.t = requestAnimationFrame(function () { var n = pending; pending = null; refresh.t = 0; runDraws(n); });
}

/* ===== Sumber data: Dummy dan Asli (Firebase Realtime Database lewat REST) ===== */
var KEYS = ['temp', 'ph', 'tds', 'turb', 'level'];
var DEC = { temp: 1, ph: 2, tds: 0, turb: 1, level: 0 };
var C = CONFIG, ROOT = String(C.ROOT_PATH || 'aquaplant').replace(/^\/+|\/+$/g, '');
var S = { mode: 'dummy', conn: 'idle', latest: null, recvAt: 0, skew: 0, history: [], thr: null, offline: false, sel: 'temp', gen: 0, paused: false, timers: [], es: null, raw: null, first: true };

function pickMode() {
  var m = null;
  try { m = new URLSearchParams(location.search).get('mode'); } catch (e) { }
  if (!m) { try { m = localStorage.getItem('aquaplant-mode'); } catch (e) { } }
  m = String(m || C.DEFAULT_MODE || 'dummy').toLowerCase();
  return (m === 'asli' || m === 'live') ? 'asli' : 'dummy';
}
function offlineAfterMs() { return (S.mode === 'dummy' ? C.DUMMY_INTERVAL_S * 3 : C.OFFLINE_AFTER_S) * 1000; }
function numOk(v) { return typeof v === 'number' && isFinite(v); }
function cleanPoint(o) {
  if (!o || typeof o !== 'object' || !numOk(o.ts)) return null;
  var p = { ts: o.ts };
  KEYS.forEach(function (k) { if (numOk(o[k])) p[k] = o[k]; });
  return p;
}

DYN.live = function () {
  var L = S.latest, vals = null;
  if (L) { vals = {}; KEYS.forEach(function (k) { if (numOk(L[k])) vals[k] = L[k]; }); }
  return { mode: S.mode, vals: vals, ts: L ? L.ts : null, offline: S.offline };
};
DYN.thresholds = function () {
  if (S.mode !== 'asli' || !S.thr) return THR0;
  return THR0.map(function (r) {
    var o = S.thr[r.key], c = Object.assign({}, r);
    if (o && typeof o === 'object') ['lo', 'hi'].forEach(function (f) { if (numOk(o[f])) c[f] = String(o[f]); });
    return c;
  });
};
DYN.observed = function () {
  if (S.mode === 'dummy') return OBS0;
  var out = [];
  OBS0.forEach(function (r) {
    var vals = S.history.map(function (p) { return p[r.key]; }).filter(numOk);
    if (!vals.length) return;
    var c = Object.assign({}, r);
    c.obs_min = Math.min.apply(null, vals).toFixed(DEC[r.key]);
    c.obs_max = Math.max.apply(null, vals).toFixed(DEC[r.key]);
    out.push(c);
  });
  return out;
};

/* --- Dummy --- */
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
var DUM = { temp: { c: 25.5, s: .12, lo: 24.8, hi: 26.2 }, ph: { c: 7.17, s: .02, lo: 7.05, hi: 7.30 }, tds: { c: 280, s: 3, lo: 262, hi: 300 }, turb: { c: 11, s: .6, lo: 6, hi: 16 }, level: { c: 91, s: .3, lo: 87, hi: 95 } };
function dummyStep(prev, r) {
  var o = {};
  KEYS.forEach(function (k) {
    var d = DUM[k], p = prev ? prev[k] : d.c, v = p + (r() - .5) * 2 * d.s + (d.c - p) * .1;
    o[k] = +Math.max(d.lo, Math.min(d.hi, v)).toFixed(DEC[k]);
  });
  return o;
}
function startDummy() {
  var r = rng(20261215), now = Date.now(), prev = null, hist = [];
  for (var i = 287; i >= 0; i--) { prev = dummyStep(prev, r); hist.push(Object.assign({ ts: now - i * 300000 }, prev)); }
  S.history = hist; S.latest = hist[hist.length - 1]; S.latest = Object.assign({}, S.latest, { ts: now });
  S.history[S.history.length - 1] = S.latest;
  S.recvAt = now; S.skew = 0; S.conn = 'ok';
  S.timers.push(setInterval(function () {
    if (S.paused) return;
    var t = Date.now(), vals = dummyStep(S.latest, r), p = Object.assign({ ts: t }, vals);
    S.latest = p; S.recvAt = t;
    var last = S.history[S.history.length - 1];
    if (!last || t - last.ts >= 60000) { S.history.push(p); if (S.history.length > C.HISTORY_POINTS) S.history.shift(); }
    else S.history[S.history.length - 1] = p;
    tick(true);
  }, C.DUMMY_INTERVAL_S * 1000));
}

/* --- Asli --- */
function dbUrl() {
  var u = String((C.FIREBASE && C.FIREBASE.databaseURL) || '').trim().replace(/\/+$/, '');
  if (!/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:/])[^\s]+$/.test(u) || /NAMA-PROYEK|GANTI|CONTOH/i.test(u)) return null;
  return u;
}
function getJSON(url) {
  return fetch(url, { cache: 'no-store' }).then(function (r) {
    if (!r.ok) { var e = new Error('HTTP ' + r.status); e.status = r.status; throw e; }
    return r.json();
  });
}
function mergePoints(a, b) {
  var m = {}; a.concat(b).forEach(function (p) { m[p.ts] = p; });
  return Object.keys(m).map(function (k) { return m[k]; }).sort(function (x, y) { return x.ts - y.ts; }).slice(-C.HISTORY_POINTS);
}
function loadHistory(gen, base) {
  var q = base + '/' + ROOT + '/history.json?orderBy=%22%24key%22&limitToLast=' + C.HISTORY_POINTS;
  return getJSON(q).then(function (obj) {
    if (gen !== S.gen) return;
    var pts = [];
    if (obj && typeof obj === 'object') Object.keys(obj).forEach(function (k) { var p = cleanPoint(obj[k]); if (p) pts.push(p); });
    S.history = mergePoints(S.history, pts);
    refresh();
  }).catch(function (e) { if (gen === S.gen && e.status === 401) { S.conn = 'denied'; tick(true); } });
}
function applyRaw(gen) {
  var p = cleanPoint(S.raw);
  if (!p) { tick(true); return; }
  var prev = S.latest;
  S.latest = Object.assign({}, p);
  if (!prev || prev.ts !== p.ts) {
    var now = Date.now();
    S.recvAt = now;
    if (!S.first) S.skew = Math.max(-864e5, Math.min(864e5, now - p.ts));
    var last = S.history[S.history.length - 1];
    if (!last || p.ts > last.ts) { S.history.push(p); if (S.history.length > C.HISTORY_POINTS) S.history.shift(); }
  }
  S.first = false;
  tick(true);
}
function onStream(gen, msg, isPatch) {
  if (gen !== S.gen || !msg) return;
  var path = msg.path || '/', data = msg.data;
  if (path === '/' || path === '') {
    if (isPatch && S.raw && data && typeof data === 'object') Object.keys(data).forEach(function (k) { S.raw[k] = data[k]; });
    else S.raw = (data && typeof data === 'object') ? data : null;
  } else {
    var k = path.replace(/^\//, '').split('/')[0];
    if (!S.raw) S.raw = {};
    S.raw[k] = data;
  }
  applyRaw(gen);
}
function startAsli() {
  var base = dbUrl();
  if (!base) { S.conn = 'unconfigured'; return; }
  S.conn = 'connecting';
  var gen = S.gen;
  getJSON(base + '/' + ROOT + '/thresholds.json').then(function (t) { if (gen === S.gen && t && typeof t === 'object') { S.thr = t; refresh(['tiles', 'history']); } }).catch(function () { });
  loadHistory(gen, base);
  S.timers.push(setInterval(function () { loadHistory(gen, base); }, C.HISTORY_RESYNC_S * 1000));
  openStream(gen, base);
}
function openStream(gen, base) {
  if (!window.EventSource) { pollLatest(gen, base); return; }
  var es = new EventSource(base + '/' + ROOT + '/latest.json');
  S.es = es;
  es.onopen = function () { if (gen === S.gen) { S.conn = 'ok'; tick(true); } };
  es.onerror = function () { if (gen === S.gen) { S.conn = es.readyState === 2 ? 'error' : 'reconnecting'; tick(true); } };
  es.addEventListener('put', function (e) { try { onStream(gen, JSON.parse(e.data), false); } catch (x) { } });
  es.addEventListener('patch', function (e) { try { onStream(gen, JSON.parse(e.data), true); } catch (x) { } });
  es.addEventListener('cancel', function () { if (gen === S.gen) { S.conn = 'denied'; tick(true); } });
  es.addEventListener('auth_revoked', function () { if (gen === S.gen) { S.conn = 'denied'; tick(true); } });
}
function pollLatest(gen, base) {   // cadangan bila browser tak punya EventSource
  function go() {
    getJSON(base + '/' + ROOT + '/latest.json').then(function (o) { if (gen !== S.gen) return; S.conn = 'ok'; S.raw = o; applyRaw(gen); })
      .catch(function (e) { if (gen === S.gen) { S.conn = e.status === 401 ? 'denied' : 'error'; tick(true); } });
  }
  go(); S.timers.push(setInterval(go, Math.max(5, C.POLL_FALLBACK_S) * 1000));
}

/* --- Status, jam, dan ganti mode --- */
function ago(ms) {
  var s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return s + ' detik lalu';
  if (s < 3600) return Math.floor(s / 60) + ' menit lalu';
  if (s < 86400) return Math.floor(s / 3600) + ' jam lalu';
  return Math.floor(s / 86400) + ' hari lalu';
}
function fmtTime(ts) {
  try { return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: C.TIMEZONE || undefined }).format(new Date(ts)); }
  catch (e) { return new Date(ts).toLocaleString('id-ID'); }
}
function renderStatus() {
  var el = document.getElementById('ap-live-status'), ban = document.getElementById('ap-off');
  if (!el) return;
  var L = S.latest, off = S.offline, cls, txt;
  if (S.mode === 'asli' && S.conn === 'unconfigured') { cls = 'warn'; txt = 'Firebase belum dikonfigurasi'; }
  else if (S.conn === 'denied') { cls = 'bad'; txt = 'Akses ditolak: periksa aturan database'; }
  else if (S.mode === 'asli' && S.conn === 'connecting') { cls = 'warn'; txt = 'Menghubungkan ke Firebase…'; }
  else if (off) { cls = 'bad'; txt = 'Sensor offline'; }
  else if (S.conn === 'error' || S.conn === 'reconnecting') { cls = 'warn'; txt = S.conn === 'error' ? 'Gagal terhubung ke Firebase' : 'Menyambung ulang…'; }
  else if (!L) { cls = 'warn'; txt = 'Terhubung, belum ada data'; }
  else { cls = 'ok'; txt = S.mode === 'dummy' ? 'Data dummy · online' : 'Sensor online'; }
  var when = L ? 'Data terakhir: ' + fmtTime(L.ts) + ' (' + ago(Date.now() - L.ts - S.skew) + ')' : 'Data terakhir: —';
  el.replaceChildren();
  var chip = document.createElement('span'); chip.className = 'ap-chipst ' + cls;
  var dot = document.createElement('i'); chip.appendChild(dot); chip.appendChild(document.createTextNode(txt));
  var tm = document.createElement('span'); tm.className = 'ap-when'; tm.textContent = when;
  el.appendChild(chip); el.appendChild(tm);
  if (ban) {
    ban.hidden = !(off && L);
    if (!ban.hidden) ban.textContent = 'Sensor offline: tidak ada data baru. Data terakhir masuk ' + fmtTime(L.ts) + '. Angka di kartu di bawah adalah nilai terakhir, bukan kondisi sekarang.';
  }
  var pb = document.getElementById('ap-pause');
  if (pb) { pb.hidden = S.mode !== 'dummy'; pb.textContent = S.paused ? 'Lanjutkan data dummy' : 'Hentikan data dummy'; }
}
function tick(force) {
  var L = S.latest, off = false;
  if (L) off = (Date.now() - L.ts - S.skew) > offlineAfterMs();
  var changed = off !== S.offline;
  S.offline = off;
  renderStatus();
  if (changed || force) refresh();
}
function stopAll() {
  S.gen++;
  S.timers.forEach(clearInterval); S.timers = [];
  if (S.es) { try { S.es.close(); } catch (e) { } S.es = null; }
}
function setMode(m) {
  stopAll();
  S.mode = m; S.conn = 'idle'; S.latest = null; S.history = []; S.thr = null; S.raw = null; S.first = true; S.skew = 0; S.offline = false; S.paused = false;
  try { localStorage.setItem('aquaplant-mode', m); } catch (e) { }
  document.querySelectorAll('[data-mode]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === m)); });
  if (m === 'dummy') startDummy(); else startAsli();
  S.timers.push(setInterval(function () { tick(false); }, 1000));
  tick(true);
}
function initLive() {
  document.querySelectorAll('[data-mode]').forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.mode !== S.mode) setMode(b.dataset.mode); }); });
  var pb = document.getElementById('ap-pause');
  if (pb) pb.addEventListener('click', function () { S.paused = !S.paused; tick(true); });
  setMode(pickMode());
}


var nfc = {};
function nf(d) { return nfc[d] || (nfc[d] = new Intl.NumberFormat('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d })); }
function dec(raw) { var s = String(raw).trim(); var i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; }
function N(raw) { return nf(dec(raw)).format(+raw); }
function F(v, d) { return nf(d).format(+v); }
function rowsOf(id) { var d = dash.data(id); return d.status === 'ok' && d.data ? d.data : null; }
function valOf(id) { var d = dash.data(id); return d.status === 'ok' ? d.data : null; }
function by(rows, key) { var o = {}; rows.forEach(function (r) { o[r[key || 'key']] = r; }); return o; }
function wait(el, ids) {
  var bad = false, err = false;
  ids.forEach(function (i) { var s = dash.data(i).status; if (s !== 'ok') { bad = true; if (s === 'error') err = true; } });
  if (!bad) return false;
  el.replaceChildren(); el.textContent = err ? 'Data gagal dimuat.' : '—'; return true;
}
function mk(p, tag, cls, txt, src, field, where) {
  var e = p.append(tag);
  if (cls) e.attr('class', cls);
  if (txt != null) e.text(txt);
  if (src) { e.attr('data-source', src); if (field) e.attr('data-field', field); if (where) e.attr('data-where', where); }
  return e;
}
function tip(el) {
  var t = document.createElement('div'); t.className = 'ap-tip'; el.appendChild(t);
  return {
    show: function (lines, ev) {
      t.replaceChildren();
      lines.forEach(function (l) { var d = document.createElement('div'); d.textContent = l; t.appendChild(d); });
      var r = el.getBoundingClientRect(), x = ev.clientX - r.left + 14, y = ev.clientY - r.top - 12;
      t.style.opacity = '1';
      var w = t.offsetWidth, h = t.offsetHeight;
      if (x + w > r.width) x = ev.clientX - r.left - w - 14;
      if (x < 0) x = 0;
      t.style.left = x + 'px'; t.style.top = Math.max(0, y - h) + 'px';
    },
    hide: function () { t.style.opacity = '0'; }
  };
}
function hook(sel, T, fn) {
  sel.on('pointermove', function (ev, d) { T.show(fn(d), ev); }).on('pointerdown', function (ev, d) { T.show(fn(d), ev); }).on('pointerleave', function () { T.hide(); });
}
function pct(v, lo, hi) { return Math.max(0, Math.min(100, (v - lo) / (hi - lo) * 100)); }
var SCALE = { temp: [18, 32], ph: [6, 8], tds: [0, 700], turb: [0, 50], level: [0, 100] };

/* ---------- turunan dari data ---------- */
dash.calc('carpGain', { title: 'Pertambahan bobot ikan mas (g)', description: 'Bobot akhir dikurangi bobot awal ikan mas.', inputs: ['growth'], fn: function (growth) { var r = growth.find(function (x) { return x.key === 'carp_weight'; }); return Math.round((+r.final - +r.initial) * 100) / 100; } });
dash.calc('carpGainPct', { title: 'Kenaikan bobot ikan mas (%)', description: 'Bobot akhir dibagi bobot awal, dikurangi 1.', inputs: ['growth'], fn: function (growth) { var r = growth.find(function (x) { return x.key === 'carp_weight'; }); return Math.round((+r.final / +r.initial - 1) * 1000) / 10; } });
dash.calc('heightX', { title: 'Kelipatan tinggi selada', description: 'Tinggi akhir dibagi tinggi awal.', inputs: ['growth'], fn: function (growth) { var r = growth.find(function (x) { return x.key === 'lettuce_height'; }); return Math.round(+r.final / +r.initial * 10) / 10; } });
dash.calc('leavesX', { title: 'Kelipatan jumlah daun selada', description: 'Jumlah daun akhir dibagi awal.', inputs: ['growth'], fn: function (growth) { var r = growth.find(function (x) { return x.key === 'lettuce_leaves'; }); return Math.round(+r.final / +r.initial * 10) / 10; } });
dash.calc('errMean', { title: 'Rata-rata galat sensor (%)', description: 'Rata-rata galat suhu, pH, dan TDS.', inputs: ['sensors'], fn: function (sensors) { var t = 0; sensors.forEach(function (r) { t += +r.error_pct; }); return Math.round(t / sensors.length * 100) / 100; } });
dash.calc('tanRemoved', { title: 'TAN yang tersaring (mg/L)', description: 'TAN masuk dikurangi TAN keluar biofilter.', inputs: ['biofilter'], fn: function (b) { var i = b.find(function (x) { return x.key === 'tan_in'; }), o = b.find(function (x) { return x.key === 'tan_out'; }); return Math.round((+i.value - +o.value) * 100) / 100; } });
dash.calc('trialHours', { title: 'Jam pengamatan uji coba', description: 'Hari uji coba dikali 24 jam.', inputs: ['timeline'], fn: function (tl) { var r = tl.find(function (x) { return x.key === 'trial'; }); return +r.days * 24; } });
dash.calc('hoursIn', { title: 'Jam dengan semua parameter dalam rentang', description: 'Jam pengamatan dikali persentase waktu dalam rentang, dibulatkan.', inputs: ['timeline', 'kpi'], fn: function (tl, kpi) { var d = tl.find(function (x) { return x.key === 'trial'; }), k = kpi.find(function (x) { return x.key === 'in_range'; }); return Math.round(+d.days * 24 * +k.value / 100); } });

/* ---------- angka dan teks ---------- */
dash.draw('v', function (el) {
  var id = el.dataset.source; if (wait(el, [id])) return;
  var rows = rowsOf(id), w = (el.dataset.where || '').split('=');
  var r = rows.find(function (x) { return x[w[0]] === w[1]; });
  if (!r) { el.textContent = '—'; return; }
  var f = el.dataset.field || 'value'; el.textContent = r[f] === '' || r[f] == null ? '—' : (isNaN(+r[f]) ? r[f] : N(r[f]));
});
dash.draw('c', function (el) { var id = el.dataset.source; if (wait(el, [id])) return; var v = valOf(id); el.textContent = v == null ? '—' : N(v); });

dash.draw('bubbles', function (el) {
  if (wait(el, ['kpi'])) return; el.replaceChildren();
  var R = by(rowsOf('kpi')), root = d3.select(el);
  ['sensor_error', 'in_range', 'ammonia_removal', 'survival'].forEach(function (k) {
    var r = R[k], w = 'key=' + k; if (!r) return;
    var b = root.append('div').attr('class', 'ap-kb'), c = b.append('div').attr('class', 'ap-kb-c');
    mk(c, 'span', 'n', N(r.value), 'kpi', 'value', w); c.append('span').attr('class', 'u').text(r.unit);
    var p = b.append('p'); mk(p, 'span', '', r.label, 'kpi', 'label', w); mk(p, 'small', '', r.note, 'kpi', 'note', w);
  });
});
dash.draw('sumcards', function (el) {
  if (wait(el, ['kpi'])) return; el.replaceChildren();
  var R = by(rowsOf('kpi')), root = d3.select(el);
  [['sgr', 'orange'], ['fcr', 'orange'], ['lettuce_fw', 'lime']].forEach(function (a) {
    var r = R[a[0]], w = 'key=' + a[0]; if (!r) return;
    var c = root.append('div').attr('class', 'ap-sk').attr('data-tone', a[1]);
    mk(c, 'div', 'l', r.label, 'kpi', 'label', w);
    var v = c.append('div').attr('class', 'v'); mk(v, 'span', '', N(r.value), 'kpi', 'value', w); if (r.unit) mk(v, 'small', '', r.unit, 'kpi', 'unit', w);
    mk(c, 'div', 's', r.note, 'kpi', 'note', w);
  });
});

/* ---------- sistem ---------- */
dash.draw('diagram', function (el) {
  if (wait(el, ['system'])) return;
  var S = by(rowsOf('system')); el.replaceChildren();
  var W = Math.max(300, el.clientWidth), wide = W >= 700;
  var svg = d3.select(el).append('svg').attr('width', '100%').attr('role', 'img')
    .attr('aria-label', 'Alur air: bak ikan ' + N(S.tank.value) + ' liter dengan ' + N(S.carp.value) + ' ikan mas, filter mekanis, biofilter, lalu bed apung dengan ' + N(S.lettuce.value) + ' bibit selada, dan air kembali ke bak lewat gravitasi.');
  var TEAL = '#0F5C5E', TD = '#0B3B3F';
  var defs = svg.append('defs');
  defs.append('marker').attr('id', 'ap-ar').attr('viewBox', '0 0 10 10').attr('refX', 7).attr('refY', 5).attr('markerWidth', 7).attr('markerHeight', 7).attr('orient', 'auto').append('path').attr('d', 'M0 0L10 5L0 10z').attr('fill', TEAL);
  var labels = [
    ['Bak ikan · ' + N(S.tank.value) + ' ' + S.tank.unit, N(S.carp.value) + ' ' + S.carp.unit + ' ikan mas'],
    ['Filter mekanis', 'spons + wol filter'],
    ['Biofilter', 'bio ball · bakteri nitrifikasi'],
    ['Bed apung (deep-flow)', N(S.lettuce.value) + ' ' + S.lettuce.unit + ' selada, rakit busa']
  ];
  var bw, bh = wide ? 84 : 64, gap, H, pos = [];
  if (wide) {
    gap = Math.max(46, Math.min(80, W * .06)); bw = (W - gap * 3) / 4; H = 200;
    for (var i = 0; i < 4; i++) pos.push({ x: i * (bw + gap), y: 18 });
  } else {
    bw = Math.min(150, W * .42); gap = 40; H = 4 * bh + 3 * gap + 40;
    for (var j = 0; j < 4; j++) pos.push({ x: 0, y: 10 + j * (bh + gap) });
  }
  svg.attr('viewBox', '0 0 ' + W + ' ' + H).attr('height', H);
  var g = svg.append('g');
  function box(i, draw) {
    var p = pos[i], gg = g.append('g').attr('transform', 'translate(' + p.x + ',' + p.y + ')'); draw(gg, bw, bh);
    var tx = wide ? bw / 2 : bw + 14, ty = wide ? bh + 22 : bh / 2 - 4, an = wide ? 'middle' : 'start';
    gg.append('text').attr('class', 'k').attr('x', tx).attr('y', ty).attr('text-anchor', an).text(labels[i][0]);
    gg.append('text').attr('x', tx).attr('y', ty + 17).attr('text-anchor', an).text(labels[i][1]);
  }
  var FILL = ['#CFE88C', '#E5F4F1', '#C6E8E0', '#A9D957'];
  [0, 1, 2, 3].forEach(function (i) {
    box(i, function (b, w, h) {
      b.append('rect').attr('width', w).attr('height', h).attr('rx', 10).attr('fill', FILL[i]).attr('stroke', TEAL).attr('stroke-width', 2);
      b.append('text').attr('class', 'big').attr('x', w / 2).attr('y', h / 2 + 8).attr('text-anchor', 'middle').style('font-size', '26px').text(String(i + 1));
    });
  });
  for (var a = 0; a < 3; a++) {
    var p1 = pos[a], p2 = pos[a + 1], ln = g.append('line').attr('class', 'ap-fl').attr('stroke', TEAL).attr('stroke-width', 4).attr('marker-end', 'url(#ap-ar)');
    if (wide) ln.attr('x1', p1.x + bw + 6).attr('x2', p2.x - 6).attr('y1', p1.y + bh / 2).attr('y2', p2.y + bh / 2);
    else ln.attr('x1', bw / 2).attr('x2', bw / 2).attr('y1', p1.y + bh + 4).attr('y2', p2.y - 4);
  }
  if (wide) {
    var y0 = pos[3].y + bh, yb = H - 20, xr = pos[3].x + bw / 2, xl = pos[0].x + bw / 2;
    g.append('path').attr('class', 'ap-fl').attr('fill', 'none').attr('stroke', TEAL).attr('stroke-width', 2.5).attr('d', 'M' + xr + ' ' + (y0 + 44) + 'V' + yb + 'H' + xl + 'V' + (y0 + 44));
    g.append('text').attr('class', 'k').attr('x', (xl + xr) / 2).attr('y', yb - 7).attr('text-anchor', 'middle').style('paint-order', 'stroke').style('stroke', '#fff').style('stroke-width', '6px').text('aliran balik gravitasi ke bak ikan');
  } else {
    g.append('text').attr('x', 0).attr('y', H - 8).text('Air kembali ke bak ikan lewat gravitasi.');
  }
});
dash.draw('timeline', function (el) {
  if (wait(el, ['timeline'])) return; el.replaceChildren();
  var rows = rowsOf('timeline'), tot = d3.sum(rows, function (r) { return +r.days; }), root = d3.select(el);
  rows.forEach(function (r) {
    var w = 'key=' + r.key, d = root.append('div').style('width', (+r.days / tot * 100) + '%');
    var b = d.append('b'); mk(b, 'span', '', N(r.days), 'timeline', 'days', w); b.append('span').text(' hari');
    mk(d, 'div', 't', r.label, 'timeline', 'label', w); if (String(r.note).length <= 24) mk(d, 'div', 's', r.note, 'timeline', 'note', w);
  });
});
dash.draw('sysfacts', function (el) {
  if (wait(el, ['system'])) return; el.replaceChildren(); el.className = 'ap-facts';
  var R = by(rowsOf('system')), root = d3.select(el);
  ['tank', 'carp', 'lettuce', 'feed', 'logging'].forEach(function (k) {
    var r = R[k]; if (!r) return; var w = 'key=' + k, d = root.append('div').attr('class', 'ap-fct');
    mk(d, 'span', '', r.label, 'system', 'label', w);
    var b = d.append('b'); mk(b, 'span', '', N(r.value), 'system', 'value', w); b.append('span').text(' '); mk(b, 'small', '', r.unit, 'system', 'unit', w);
  });
});

/* ---------- sensor ---------- */
function rangeText(p, src, r, w) {
  var hasLo = r.lo !== '' && r.lo != null, hasHi = r.hi !== '' && r.hi != null;
  if (hasLo && hasHi) { mk(p, 'span', '', N(r.lo), src, 'lo', w); p.append('span').text('–'); mk(p, 'span', '', N(r.hi), src, 'hi', w); }
  else if (hasLo) { p.append('span').text('≥ '); mk(p, 'span', '', N(r.lo), src, 'lo', w); }
  else { p.append('span').text('≤ '); mk(p, 'span', '', N(r.hi), src, 'hi', w); }
}
dash.draw('tiles', function (el) {
  if (wait(el, ['thresholds', 'observed'])) return; el.replaceChildren();
  var rows = rowsOf('thresholds'), O = by(rowsOf('observed')), root = d3.select(el);
  rows.forEach(function (r) {
    var w = 'key=' + r.key, t = root.append('div').attr('class', 'ap-tile');
    var h = t.append('div').attr('class', 'ap-tile-h');
    mk(h, 'h4', '', r.parameter, 'thresholds', 'parameter', w);
    var rg = t.append('div').attr('class', 'rg'); rangeText(rg, 'thresholds', r, w);
    if (r.unit) mk(rg.append('small'), 'span', '', r.unit, 'thresholds', 'unit', w);
    var LV = dash.data('live').data, cv = LV && LV.vals ? LV.vals[r.key] : null;
    var cu = t.append('div').attr('class', 'cur');
    if (cv == null) cu.attr('class', 'cur off').text(LV && LV.mode === 'asli' ? 'Menunggu data sensor…' : '—');
    // gauge
    var sc = SCALE[r.key], lo = r.lo !== '' ? +r.lo : sc[0], hi = r.hi !== '' ? +r.hi : sc[1];
    var tr = t.append('div').style('position', 'relative').style('height', '12px').style('border-radius', '7px').style('background', '#fff').style('border', '1px solid #C6E8E0').style('margin', '10px 0 4px');
    tr.append('div').style('position', 'absolute').style('top', 0).style('bottom', 0).style('left', pct(lo, sc[0], sc[1]) + '%').style('width', (pct(hi, sc[0], sc[1]) - pct(lo, sc[0], sc[1])) + '%').style('background', '#CFE88C').style('border-radius', '6px');
    if (cv != null) {
      var inr = (r.lo === '' || cv >= +r.lo) && (r.hi === '' || cv <= +r.hi);
      cu.attr('class', 'cur' + (inr ? '' : ' out') + (LV.offline ? ' off' : ''));
      cu.append('span').text(LV.offline ? 'Terakhir ' : 'Sekarang ');
      cu.append('b').text(F(cv, DEC[r.key]) + (r.unit ? ' ' + r.unit : ''));
      cu.append('span').text(inr ? ' · dalam rentang' : ' · di luar rentang');
      tr.append('div').style('position', 'absolute').style('top', '-4px').style('width', '4px').style('height', '18px').style('border-radius', '2px').style('background', inr ? '#4E8F1F' : '#C96A0B').style('border', '1px solid #fff').style('left', 'calc(' + pct(cv, sc[0], sc[1]) + '% - 2px)').style('opacity', LV.offline ? .45 : 1);
    }
    var ob = O[r.key];
    if (ob) {
      var oa = +ob.obs_min, ob2 = ob.obs_max !== '' ? +ob.obs_max : null;
      if (ob2 != null) tr.append('div').style('position', 'absolute').style('top', '-2px').style('bottom', '-2px').style('left', pct(oa, sc[0], sc[1]) + '%').style('width', Math.max(2, pct(ob2, sc[0], sc[1]) - pct(oa, sc[0], sc[1])) + '%').style('background', '#0F5C5E').style('border-radius', '5px');
      else tr.append('div').style('position', 'absolute').style('top', '-3px').style('left', 'calc(' + pct(oa, sc[0], sc[1]) + '% - 7px)').style('width', '14px').style('height', '16px').style('background', '#F09730').style('transform', 'rotate(45deg) scale(.7)').style('border-radius', '3px');
    }
    var sl = t.append('div').style('display', 'flex').style('justify-content', 'space-between').style('font-size', '12px').style('color', '#476A6C');
    sl.append('span').text(F(sc[0], sc[0] % 1 ? 1 : 0)); sl.append('span').text(F(sc[1], 0));
    if (ob) {
      var rs = t.append('div').attr('class', 'rs'), ow = 'key=' + r.key;
      if (ob.obs_max !== '') { rs.append('span').text('Teramati '); mk(rs, 'b', '', N(ob.obs_min), 'observed', 'obs_min', ow); rs.append('b').text('–'); mk(rs, 'b', '', N(ob.obs_max), 'observed', 'obs_max', ow); }
      else { rs.append('span').text('Nilai terendah teramati '); mk(rs, 'b', '', N(ob.obs_min), 'observed', 'obs_min', ow); }
      if (ob.unit) rs.append('span').text(' ' + ob.unit);
    }
    var act = t.append('div').attr('class', 'rs'); act.append('span').text('→ '); mk(act, 'span', '', r.response, 'thresholds', 'response', w);
  });
});

/* simulasi */
dash.draw('sim', {
  mount: function (el) { return { built: false, vals: {} }; },
  update: function (el, made) {
    var d = dash.data('thresholds');
    if (d.status !== 'ok' || !d.data) { if (!made.built) el.textContent = '—'; return; }
    if (made.built) return;
    made.built = true; el.replaceChildren();
    var R = by(d.data), keys = ['temp', 'ph', 'tds', 'turb', 'level'];
    var CFG = { temp: { min: 15, max: 35, step: .1, d: 1 }, ph: { min: 5.5, max: 9, step: .05, d: 2 }, tds: { min: 0, max: 800, step: 5, d: 0 }, turb: { min: 0, max: 60, step: 1, d: 0 }, level: { min: 0, max: 100, step: 1, d: 0 } };
    var left = d3.select(el).append('div'), right = d3.select(el).append('div');
    left.append('div').attr('class', 'ap-cap').style('margin-bottom', '10px').text('Nilai sensor');
    var outs = {};
    keys.forEach(function (k) {
      var r = R[k], c = CFG[k], lo = r.lo !== '' ? +r.lo : c.min, hi = r.hi !== '' ? +r.hi : c.max;
      made.vals[k] = Math.round(((lo + hi) / 2) / c.step) * c.step;
      var w = 'key=' + k, row = left.append('div').attr('class', 'ap-sl');
      var h = row.append('div').attr('class', 'ap-sl-h'), nm = h.append('span'); mk(nm, 'b', '', r.parameter, 'thresholds', 'parameter', w);
      var o = h.append('output'); outs[k] = o;
      var inp = row.append('input').attr('type', 'range').attr('min', c.min).attr('max', c.max).attr('step', c.step).attr('aria-label', r.parameter);
      inp.property('value', made.vals[k]);
      var tr = row.append('div').attr('class', 'tr'); tr.append('i').style('left', pct(lo, c.min, c.max) + '%').style('width', (pct(hi, c.min, c.max) - pct(lo, c.min, c.max)) + '%');
      var sub = row.append('div').style('font-size', '12.5px').style('color', '#476A6C'); sub.append('span').text('Rentang aman '); rangeText(sub, 'thresholds', r, w); if (r.unit) sub.append('span').text(' ' + r.unit);
      inp.on('input', function () { made.vals[k] = +this.value; render(); });
    });
    right.append('div').attr('class', 'ap-cap').style('margin-bottom', '10px').text('Status sensor');
    var st = right.append('div').style('display', 'flex').style('flex-wrap', 'wrap').style('gap', '6px').style('margin-bottom', '10px');
    var rl = right.append('ul').attr('class', 'ap-rl');
    function fmt(k, v) { return F(v, CFG[k].d); }
    function render() {
      var V = made.vals, why = [], S = {};
      keys.forEach(function (k) {
        var r = R[k], v = V[k], below = r.lo !== '' && v < +r.lo, above = r.hi !== '' && v > +r.hi;
        outs[k].text(fmt(k, v) + (r.unit ? ' ' + r.unit : ''));
        if (below || above) { S[k] = 'bad'; why.push([r.parameter + ' ' + fmt(k, v) + (r.unit ? ' ' + r.unit : '') + (below ? ' di bawah ' + N(r.lo) : ' di atas ' + N(r.hi)), r.response]); }
      });
      st.selectAll('*').remove();
      keys.forEach(function (k) { var c = S[k] || 'ok'; st.append('span').attr('class', 'ap-pill ' + c).text(R[k].short + ' · ' + (c === 'ok' ? 'aman' : 'di luar rentang')); });
      rl.selectAll('*').remove();
      if (!why.length) rl.append('li').append('span').attr('class', 't').text('Semua parameter dalam rentang.');
      why.forEach(function (w) { var li = rl.append('li'); li.append('span').attr('class', 'ap-pill bad').text('Di luar rentang'); li.append('span').text(w[0] + ': ' + w[1]); });
    }
    render();
  },
  unmount: function () { }
});

dash.draw('sensorbars', function (el) {
  if (wait(el, ['sensors'])) return; el.replaceChildren();
  var root = d3.select(el);
  rowsOf('sensors').forEach(function (r) {
    var w = 'key=' + r.key, row = root.append('div').attr('class', 'ap-br');
    mk(row, 'span', '', r.parameter, 'sensors', 'parameter', w);
    var tr = row.append('div').attr('class', 'ap-trk'); tr.append('div').attr('class', 'ap-fill').style('width', Math.min(100, +r.error_pct / +r.limit_pct * 100) + '%'); tr.append('div').attr('class', 'ap-end');
    var b = row.append('b'); mk(b, 'span', '', N(r.error_pct), 'sensors', 'error_pct', w); b.append('span').text('%');
  });
});
dash.draw('sensortb', function (el) {
  if (wait(el, ['sensors'])) return; el.replaceChildren();
  rowsOf('sensors').forEach(function (r) {
    var tr = d3.select(el).append('tr').attr('data-key', r.key);
    tr.append('td').text(r.parameter + (r.unit ? ' (' + r.unit + ')' : ''));
    tr.append('td').text(N(r.sensor)); tr.append('td').text(N(r.ref)); tr.append('td').attr('class', 'e').text(N(r.error_pct));
  });
});
dash.draw('ranges', function (el) {
  if (wait(el, ['observed'])) return; el.replaceChildren();
  var root = d3.select(el), T = tip(el);
  if (!rowsOf('observed').length) root.append('p').attr('class', 'ap-note').text('Belum ada riwayat dari sensor.');
  rowsOf('observed').forEach(function (r) {
    var sc = SCALE[r.key], w = 'key=' + r.key, row = root.append('div').style('margin', '0 0 16px');
    var h = row.append('div').style('display', 'flex').style('justify-content', 'space-between').style('gap', '10px').style('font-size', '14.5px');
    mk(h, 'b', '', r.parameter + (r.unit ? ', ' + r.unit : ''), 'observed', 'parameter', w);
    var ov = h.append('span').style('font-family', 'var(--f-title)').style('font-weight', 700).style('color', '#0F5C5E');
    if (r.obs_max !== '') { mk(ov, 'span', '', N(r.obs_min), 'observed', 'obs_min', w); ov.append('span').text('–'); mk(ov, 'span', '', N(r.obs_max), 'observed', 'obs_max', w); }
    else { ov.append('span').text('terendah '); mk(ov, 'span', '', N(r.obs_min), 'observed', 'obs_min', w); }
    var tr = row.append('div').style('position', 'relative').style('height', '26px').style('margin-top', '6px').style('background', '#fff').style('border-radius', '8px').style('border', '1px solid #C6E8E0');
    var tmax = r.tgt_max !== '' ? +r.tgt_max : sc[1];
    tr.append('div').style('position', 'absolute').style('top', 0).style('bottom', 0).style('left', pct(+r.tgt_min, sc[0], sc[1]) + '%').style('width', (pct(tmax, sc[0], sc[1]) - pct(+r.tgt_min, sc[0], sc[1])) + '%').style('background', '#CFE88C').style('border-radius', '7px');
    var mkr;
    if (r.obs_max !== '') mkr = tr.append('div').style('position', 'absolute').style('top', '3px').style('bottom', '3px').style('left', pct(+r.obs_min, sc[0], sc[1]) + '%').style('width', Math.max(2, pct(+r.obs_max, sc[0], sc[1]) - pct(+r.obs_min, sc[0], sc[1])) + '%').style('background', '#0F5C5E').style('border-radius', '5px');
    else mkr = tr.append('div').style('position', 'absolute').style('top', '5px').style('left', 'calc(' + pct(+r.obs_min, sc[0], sc[1]) + '% - 8px)').style('width', '16px').style('height', '16px').style('background', '#0F5C5E').style('transform', 'rotate(45deg) scale(.8)').style('border-radius', '3px');
    mkr.datum(r); hook(mkr, T, function (d) { return [d.parameter, d.obs_max !== '' ? 'Teramati ' + N(d.obs_min) + '–' + N(d.obs_max) + ' ' + d.unit : 'Terendah ' + N(d.obs_min) + ' ' + d.unit, 'Target ' + (d.tgt_max !== '' ? N(d.tgt_min) + '–' + N(d.tgt_max) : '≥ ' + N(d.tgt_min)) + ' ' + d.unit]; });
    var ax = row.append('div').style('display', 'flex').style('justify-content', 'space-between').style('font-size', '12.5px').style('color', '#476A6C').style('margin-top', '3px');
    var tg = ax.append('span'); tg.append('span').text('target '); if (r.tgt_max !== '') { mk(tg, 'span', '', N(r.tgt_min), 'observed', 'tgt_min', w); tg.append('span').text('–'); mk(tg, 'span', '', N(r.tgt_max), 'observed', 'tgt_max', w); } else { tg.append('span').text('≥ '); mk(tg, 'span', '', N(r.tgt_min), 'observed', 'tgt_min', w); }
    ax.append('span').text('skala ' + F(sc[0], sc[0] % 1 ? 1 : 0) + '–' + F(sc[1], 0));
  });
});

/* ---------- biofilter ---------- */
dash.draw('startup', function (el) {
  if (wait(el, ['biofilter'])) return; el.replaceChildren();
  var B = by(rowsOf('biofilter')), W = Math.max(300, el.clientWidth), H = 220, m = { t: 30, r: 16, b: 34, l: 38 };
  var maxD = +B.mature.day, x = d3.scaleLinear([0, maxD], [m.l, W - m.r]), y = d3.scaleLinear([0, 3], [H - m.b, m.t]);
  var svg = d3.select(el).append('svg').attr('viewBox', '0 0 ' + W + ' ' + H).attr('width', '100%').attr('height', H).attr('role', 'img')
    .attr('aria-label', 'Puncak amonia ' + N(B.nh3_peak.value) + ' miligram per liter pada hari ke-' + N(B.nh3_peak.day) + ', puncak nitrit ' + N(B.no2_peak.value) + ' pada hari ke-' + N(B.no2_peak.day) + ', biofilter matang pada hari ke-' + N(B.mature.day) + '.');
  y.ticks(3).forEach(function (t) { svg.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(t)).attr('y2', y(t)).attr('stroke', '#C6E8E0'); svg.append('text').attr('x', m.l - 6).attr('y', y(t) + 4).attr('text-anchor', 'end').text(F(t, 0)); });
  svg.append('text').attr('x', m.l - 6).attr('y', m.t - 14).attr('text-anchor', 'end').text('mg/L');
  var step = W < 420 ? 2 : 1;
  d3.range(0, maxD + 1, step).forEach(function (t) { svg.append('text').attr('x', x(t)).attr('y', H - m.b + 18).attr('text-anchor', 'middle').text(t); });
  svg.append('text').attr('x', W - m.r).attr('y', H - 4).attr('text-anchor', 'end').text('hari ke-');
  svg.append('line').attr('x1', m.l).attr('x2', W - m.r).attr('y1', y(0)).attr('y2', y(0)).attr('stroke', '#0F5C5E').attr('stroke-width', 2);
  var T = tip(el);
  [['nh3_peak', '#F09730', 'Amonia'], ['no2_peak', '#0F5C5E', 'Nitrit']].forEach(function (c) {
    var r = B[c[0]], px = x(+r.day), py = y(+r.value);
    svg.append('line').attr('x1', px).attr('x2', px).attr('y1', y(0)).attr('y2', py).attr('stroke', c[1]).attr('stroke-width', 3).attr('stroke-linecap', 'round');
    var dot = svg.append('circle').datum(r).attr('cx', px).attr('cy', py).attr('r', 8).attr('fill', c[1]).attr('stroke', '#fff').attr('stroke-width', 2.5);
    svg.append('text').attr('class', 'k').attr('x', px).attr('y', py - 14).attr('text-anchor', px > W - 70 ? 'end' : 'middle').text(c[2] + ' ' + N(r.value));
    hook(dot, T, function (d) { return [d.label, N(d.value) + ' ' + d.unit, 'hari ke-' + N(d.day)]; });
  });
  var mx = x(maxD);
  svg.append('line').attr('x1', mx).attr('x2', mx).attr('y1', y(0)).attr('y2', m.t).attr('stroke', '#4E8F1F').attr('stroke-width', 2.5).attr('stroke-dasharray', '5 4');
  svg.append('text').attr('class', 'k').attr('x', mx - 6).attr('y', m.t + 12).attr('text-anchor', 'end').style('fill', '#4E8F1F').text('matang');
});
dash.draw('tan', function (el) {
  if (wait(el, ['biofilter', 'tanRemoved'])) return; el.replaceChildren();
  var B = by(rowsOf('biofilter')), root = d3.select(el), mx = +B.tan_in.value * 1.04;
  [['tan_in', 'linear-gradient(90deg,#F9C98F,#F09730)', 'Masuk'], ['tan_out', 'linear-gradient(90deg,#A9D957,#4E8F1F)', 'Keluar']].forEach(function (c) {
    var r = B[c[0]], w = 'key=' + c[0], row = root.append('div').attr('class', 'ap-br').style('grid-template-columns', '64px 1fr 74px');
    row.append('span').text(c[2]);
    var tr = row.append('div').attr('class', 'ap-trk'); tr.append('div').attr('class', 'ap-fill').style('width', (+r.value / mx * 100) + '%').style('background', c[1]);
    var b = row.append('b'); mk(b, 'span', '', N(r.value), 'biofilter', 'value', w); b.append('span').text(' ' + r.unit);
  });
  var st = root.append('div').attr('class', 'ap-stats'), s1 = st.append('div').attr('class', 'ap-stat');
  s1.append('span').text('Efisiensi penyisihan'); var b1 = s1.append('b'); mk(b1, 'span', '', N(B.re.value), 'biofilter', 'value', 'key=re'); b1.append('span').text('%');
  var s2 = st.append('div').attr('class', 'ap-stat'); s2.append('span').text('TAN tersaring'); var b2 = s2.append('b'); mk(b2, 'span', '', N(valOf('tanRemoved')), 'tanRemoved'); b2.append('span').text(' mg/L');
});

/* ---------- pertumbuhan ---------- */
dash.draw('growth', function (el) {
  if (wait(el, ['growth'])) return; el.replaceChildren();
  var root = d3.select(el), T = tip(el);
  rowsOf('growth').forEach(function (r) {
    var w = 'key=' + r.key, box = root.append('div').style('margin', '0 0 14px');
    var h = box.append('div').style('display', 'flex').style('justify-content', 'space-between').style('font-size', '14.5px').style('margin-bottom', '4px');
    h.append('span').text(r.group + ' · ').append('b').text(r.indicator); h.append('span').style('color', '#476A6C').text(r.unit);
    var mx = +r.final * 1.06;
    [['initial', 'var(--mint4)', 'Awal', '#12383B'], ['final', 'var(--teal)', 'Akhir', '#fff']].forEach(function (c) {
      var tr = box.append('div').attr('class', 'ap-trk').style('height', '22px').style('margin', '3px 0');
      var f = tr.append('div').attr('class', 'ap-fill').style('width', (+r[c[0]] / mx * 100) + '%').style('background', c[1]).style('display', 'flex').style('align-items', 'center').style('justify-content', 'flex-end').style('padding-right', '8px').style('min-width', '40px');
      mk(f, 'span', '', N(r[c[0]]), 'growth', c[0], w).style('font-family', 'var(--f-title)').style('font-weight', 700).style('font-size', '13px').style('color', c[3]);
      f.datum({ r: r, label: c[2], f: c[0] }); hook(f, T, function (d) { return [d.r.indicator + ' · ' + d.label, N(d.r[d.f]) + ' ' + d.r.unit]; });
    });
  });
});

/* ---------- navigasi ---------- */
document.querySelectorAll('[data-go]').forEach(function (b) {
  b.addEventListener('click', function () { var t = document.getElementById(b.dataset.go); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
});
var secs = ['ap-ringkasan', 'ap-iot', 'ap-sistem', 'ap-hasil'].map(function (i) { return document.getElementById(i); }).filter(Boolean);
if ('IntersectionObserver' in window && secs.length) {
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) document.querySelectorAll('[data-go]').forEach(function (b) { b.classList.toggle('on', b.dataset.go === e.target.id); }); });
  }, { root: document, rootMargin: '-20% 0px -70% 0px' });
  secs.forEach(function (s) { io.observe(s); });
}

/* ===== Tambahan untuk data langsung: riwayat, catatan rentang, ukuran ulang ===== */
dash.draw('history', function (el) {
  el.replaceChildren();
  var thr = dash.data('thresholds').data, R = by(thr), root = d3.select(el), sel = R[S.sel] ? S.sel : 'temp', r = R[sel];
  var bar = root.append('div').attr('class', 'ap-seg ap-seg-s').attr('role', 'group').attr('aria-label', 'Pilih sensor');
  thr.forEach(function (t) {
    bar.append('button').attr('type', 'button').attr('aria-pressed', String(t.key === sel)).text(t.short)
      .on('click', function () { S.sel = t.key; refresh(['history']); });
  });
  var pts = S.history.filter(function (p) { return numOk(p[sel]); });
  if (!pts.length) { root.append('p').attr('class', 'ap-note').text(S.mode === 'asli' && S.conn === 'unconfigured' ? 'Isi konfigurasi Firebase untuk melihat riwayat sensor.' : 'Belum ada riwayat bacaan.'); return; }
  var W = Math.max(300, el.clientWidth), H = 250, m = { t: 14, r: 14, b: 30, l: 48 };
  var vals = pts.map(function (p) { return p[sel]; });
  var lo = r.lo !== '' ? +r.lo : null, hi = r.hi !== '' ? +r.hi : null;
  var ext = d3.extent(vals.concat(lo != null ? [lo] : [], hi != null ? [hi] : []));
  var pad = (ext[1] - ext[0]) * .12 || 1;
  var x = d3.scaleTime().domain(d3.extent(pts, function (p) { return p.ts; })).range([m.l, W - m.r]);
  var y = d3.scaleLinear().domain([ext[0] - pad, ext[1] + pad]).nice().range([H - m.b, m.t]);
  var svg = root.append('div').attr('class', 'ap-chart').style('margin-top', '10px').append('svg').attr('viewBox', '0 0 ' + W + ' ' + H).attr('width', '100%').attr('height', H).attr('role', 'img')
    .attr('aria-label', 'Grafik riwayat ' + r.parameter + ', ' + pts.length + ' pembacaan');
  var yTop = hi != null ? y(hi) : m.t, yBot = lo != null ? y(lo) : H - m.b;
  svg.append('rect').attr('x', m.l).attr('width', W - m.l - m.r).attr('y', Math.max(m.t, yTop)).attr('height', Math.max(0, Math.min(H - m.b, yBot) - Math.max(m.t, yTop))).attr('fill', '#CFE88C').attr('opacity', .45);
  svg.append('g').attr('transform', 'translate(0,' + (H - m.b) + ')').call(d3.axisBottom(x).ticks(W < 520 ? 4 : 7).tickSizeOuter(0)).call(function (g) { g.selectAll('path,line').attr('stroke', '#A4D9CF'); });
  svg.append('g').attr('transform', 'translate(' + m.l + ',0)').call(d3.axisLeft(y).ticks(5).tickFormat(function (v) { return F(v, DEC[sel] > 1 ? 1 : DEC[sel]); }).tickSize(-(W - m.l - m.r))).call(function (g) { g.select('.domain').remove(); g.selectAll('line').attr('stroke', '#E5F4F1'); });
  svg.selectAll('.tick text').attr('class', null);
  svg.append('path').datum(pts).attr('fill', 'none').attr('stroke', '#0F5C5E').attr('stroke-width', 2).attr('stroke-linejoin', 'round')
    .attr('d', d3.line().x(function (p) { return x(p.ts); }).y(function (p) { return y(p[sel]); }));
  var lp = pts[pts.length - 1];
  svg.append('circle').attr('cx', x(lp.ts)).attr('cy', y(lp[sel])).attr('r', 5).attr('fill', '#F09730').attr('stroke', '#fff').attr('stroke-width', 2);
  svg.append('text').attr('x', m.l + 6).attr('y', m.t - 3).text(r.unit || '').attr('class', 'k');
  var T = tip(el), hv = svg.append('circle').attr('r', 5).attr('fill', '#0F5C5E').attr('stroke', '#fff').attr('stroke-width', 2).style('display', 'none');
  var bis = d3.bisector(function (p) { return p.ts; }).center;
  svg.append('rect').attr('x', m.l).attr('y', m.t).attr('width', W - m.l - m.r).attr('height', H - m.t - m.b).attr('fill', 'transparent')
    .on('pointermove', function (ev) {
      var q = d3.pointer(ev, this), p = pts[bis(pts, x.invert(q[0] + m.l))];
      hv.style('display', null).attr('cx', x(p.ts)).attr('cy', y(p[sel]));
      T.show([r.parameter + ': ' + F(p[sel], DEC[sel]) + (r.unit ? ' ' + r.unit : ''), fmtTime(p.ts)], ev);
    }).on('pointerleave', function () { hv.style('display', 'none'); T.hide(); });
  var mean = d3.mean(vals), st = root.append('div').attr('class', 'ap-stats');
  [['Terendah', d3.min(vals)], ['Rata-rata', mean], ['Tertinggi', d3.max(vals)]].forEach(function (x) {
    var it = st.append('div').attr('class', 'ap-stat'); it.append('span').text(x[0]); it.append('b').text(F(x[1], DEC[sel]) + (r.unit ? ' ' + r.unit : ''));
  });
  var it2 = st.append('div').attr('class', 'ap-stat'); it2.append('span').text('Pembacaan'); it2.append('b').text(F(pts.length, 0));
});
dash.draw('rangenote', function (el) {
  el.replaceChildren();
  function stat(label, value) {
    var it = document.createElement('div'); it.className = 'ap-stat';
    var l = document.createElement('span'); l.textContent = label; var v = document.createElement('b'); v.textContent = value;
    it.appendChild(l); it.appendChild(v); el.appendChild(it);
  }
  if (S.mode === 'dummy') {
    stat('Jam pengamatan', F(dash.data('trialHours').data, 0)); stat('Jam dalam rentang', F(dash.data('hoursIn').data, 0));
    return;
  }
  if (!S.history.length) { stat('Pembacaan', '0'); return; }
  stat('Pembacaan', F(S.history.length, 0));
  stat('Dari', fmtTime(S.history[0].ts)); stat('Sampai', fmtTime(S.history[S.history.length - 1].ts));
});
(function () {
  var w = 0, t = null;
  RESIZE = function () {
    clearTimeout(t); t = setTimeout(function () { var nw = document.documentElement.clientWidth; if (nw !== w) { w = nw; runDraws(); } }, 150);
  };
  w = document.documentElement.clientWidth;
  w = document.documentElement.clientWidth;
})();


function loadD3(cb) {
  if (window.d3) return cb();
  var s = document.createElement('script'); s.src = 'js/d3.min.js'; s.onload = cb;
  s.onerror = function () { s.onerror = null; var s2 = document.createElement('script'); s2.src = 'https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js'; s2.onload = cb; document.head.appendChild(s2); };
  document.head.appendChild(s);
}
var token = 0, mounted = false;
window.Pages = window.Pages || {};
window.Pages.dashboard = {
  mount: function (root) {
    var my = ++token; mounted = true;
    var hd = document.querySelector('header.top');
    document.documentElement.style.setProperty('--aq-top', (hd ? Math.round(hd.getBoundingClientRect().height) : 60) + 'px');
    root.innerHTML = MARKUP;
    if (RESIZE) window.addEventListener('resize', RESIZE);
    loadD3(function () {
      if (my !== token || !mounted) return;
      runDraws(); initLive();
    });
  },
  unmount: function () {
    token++; mounted = false;
    stopAll();
    if (RESIZE) { window.removeEventListener('resize', RESIZE); }
    if (window.Tip) window.Tip.hide();
  }
};
})();
