/* Research team: "starting line-up" showcase. Transparent MP4 (colour top half + mask bottom half) composited in WebGL. */
(function () {
  var MEMBERS = [
    { key: 'zhafran', nick: 'Affan', role: 'proto', first: 'Muhammad Zhafran Attaya', last: 'Rozaq', ac: '#38bdf8', anim: 'e-rise' },
    { key: 'mirza', nick: 'Mirza', role: 'writer', first: 'Mirza', last: 'Ukail', ac: '#4ade80', anim: 'e-flip' },
    { key: 'tito', nick: 'Tito', role: 'proto', first: 'Tito Armando', last: 'Fitradiyatma', ac: '#f472b6', anim: 'e-slide' },
    { key: 'emran', nick: 'Emran', role: 'design', first: 'Muhammad Emran Nuh', last: 'Muhaisin', ac: '#fbbf24', anim: 'e-wipe' },
    { key: 'ahnaf', nick: 'Ahnaf', role: 'design', first: 'Ahnaf Naufal', last: 'Tsaqif', ac: '#a78bfa', anim: 'e-blink' },
    { key: 'arung', nick: 'Rasyid', role: 'writer', first: 'Arung Rusyaidi Hanif', last: 'Askari', ac: '#2dd4bf', anim: 'e-drop' }
  ];
  var DUR = 6000;
  var STAGE_PHOTO = null;          // put the stage photo path here (e.g. 'assets/stage.jpg') when one is provided
  var S = null;                     // running instance

  function U(k) { return I18N.ui(k); }
  function esc(s) { return I18N.esc(s); }
  function hexRgb(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }

  /* ---------- WebGL compositor ---------- */
  function GL(canvas) {
    var gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }) || canvas.getContext('experimental-webgl');
    if (!gl) return null;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null; return s; }
    var vs = sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}');
    var fs = sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(v.x,v.y*.5)).rgb;float a=texture2D(t,vec2(v.x,.5+v.y*.5)).r;float f=smoothstep(1.,.88,v.y);a*=f;c*=f;gl_FragColor=vec4(c,a);}');
    if (!vs || !fs) return null;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.clearColor(0, 0, 0, 0);
    return {
      draw: function (video) {
        try {
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
          gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); return true;
        } catch (e) { return false; }
      },
      clear: function () { gl.clear(gl.COLOR_BUFFER_BIT); }
    };
  }

  /* ---------- procedural night stage (beams, perspective grid, particles) ---------- */
  function Stage(cv) {
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1, ac = [56, 189, 248], dots = [], t0 = performance.now();
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (var i = 0; i < 46; i++) dots.push({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2, v: 0.01 + Math.random() * 0.03, p: Math.random() * 6 });
    var photo = null;
    if (STAGE_PHOTO) { photo = new Image(); photo.src = STAGE_PHOTO; }
    function resize() { var r = cv.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    function rgba(a) { return 'rgba(' + ac[0] + ',' + ac[1] + ',' + ac[2] + ',' + a + ')'; }
    function draw(t) {
      if (!W) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var rtl = document.documentElement.dir === 'rtl';
      if (photo && photo.complete && photo.naturalWidth) { ctx.drawImage(photo, 0, 0, W, H); ctx.fillStyle = 'rgba(2,8,22,.55)'; ctx.fillRect(0, 0, W, H); }
      else {
        var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#030a1a'); g.addColorStop(.6, '#081a36'); g.addColorStop(1, 'rgba(' + Math.round(ac[0] * .16 + 6) + ',' + Math.round(ac[1] * .16 + 14) + ',' + Math.round(ac[2] * .16 + 30) + ',1)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      ctx.save(); if (rtl) { ctx.translate(W, 0); ctx.scale(-1, 1); }
      // spotlight beams
      var sw = Math.sin(t * 0.5) * 0.04;
      [[0.18, 0.62 + 0.0], [0.5, 0.62], [0.82, 0.62]].forEach(function (b, i) {
        var x0 = W * b[0], tx = W * (0.62 + sw * (i === 1 ? -1 : 1)), len = H * 0.82;
        ctx.save(); ctx.translate(x0, -10); var ang = Math.atan2(tx - x0, len);
        ctx.rotate(-ang); var gg = ctx.createLinearGradient(0, 0, 0, len * 1.05); gg.addColorStop(0, rgba(i === 1 ? .30 : .22)); gg.addColorStop(1, rgba(0));
        ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.lineTo(W * 0.14, len); ctx.lineTo(-W * 0.14, len); ctx.closePath(); ctx.fill(); ctx.restore();
      });
      // pool of light behind the figure
      var rg = ctx.createRadialGradient(W * 0.64, H * 0.62, 10, W * 0.64, H * 0.62, H * 0.62); rg.addColorStop(0, rgba(.38)); rg.addColorStop(1, rgba(0)); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
      // perspective grid floor
      var hz = H * 0.70; ctx.lineWidth = 1;
      for (var k = 0; k < 11; k++) { var f = Math.pow(k / 10, 2.1), y = hz + (H - hz) * f; ctx.strokeStyle = rgba(.10 + .38 * f); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (var j = -14; j <= 14; j++) { ctx.strokeStyle = rgba(.2); ctx.beginPath(); ctx.moveTo(W * 0.64 + j * W * 0.02, hz); ctx.lineTo(W * 0.64 + j * W * 0.13, H); ctx.stroke(); }
      var fg = ctx.createLinearGradient(0, hz - 4, 0, hz + 40); fg.addColorStop(0, rgba(.5)); fg.addColorStop(1, rgba(0)); ctx.fillStyle = fg; ctx.fillRect(0, hz - 2, W, 40);
      ctx.restore();
      // particles
      dots.forEach(function (d) {
        var y = (d.y - t * d.v) % 1; if (y < 0) y += 1; var x = d.x + Math.sin(t * 0.6 + d.p) * 0.01, a = 0.25 + 0.5 * Math.abs(Math.sin(t + d.p));
        ctx.beginPath(); ctx.arc(x * W, y * H, d.r, 0, 6.3); ctx.fillStyle = 'rgba(255,255,255,' + (a * 0.55) + ')'; ctx.fill();
        if (d.r > 2) { ctx.beginPath(); ctx.arc(x * W, y * H, d.r * 2.6, 0, 6.3); ctx.fillStyle = rgba(a * 0.12); ctx.fill(); }
      });
    }
    return {
      resize: function () { resize(); draw((performance.now() - t0) / 1000); },
      setAccent: function (hex) { ac = hexRgb(hex); },
      frame: function () { draw((performance.now() - t0) / 1000); },
      reduce: reduce
    };
  }

  /* ---------- the page ---------- */
  function fitName(el) {
    var box = el.parentNode, max = Math.min(box.clientWidth, 640), size = 112;
    el.style.fontSize = size + 'px';
    var guard = 0; while (el.scrollWidth > max && size > 28 && guard++ < 60) { size -= 3; el.style.fontSize = size + 'px'; }
  }

  window.Pages.team = {
    mount: function (root) {
      var N = MEMBERS.length;
      root.innerHTML =
        '<div class="wrap"><div class="inst-head reveal"><span class="eyebrow">Aqua Plant</span><h1 class="h-page">' + esc(U('team.title')) + '</h1><p class="lead">' + esc(U('team.sub')) + '</p></div></div>' +
        '<div class="wrap tm" tabindex="0" aria-roledescription="carousel" aria-label="' + esc(U('team.title')) + '">' +
          '<div class="tm-stage" id="tmStage">' +
            '<canvas class="stage-fx" aria-hidden="true"></canvas>' +
            '<div class="p-wrap"><div class="p-anim" id="pAnim"><img class="p-poster" alt="" id="pPoster"><canvas class="p-cv" width="540" height="960"></canvas><div class="fb-card" hidden></div></div></div>' +
            '<div class="tm-info"><span class="tm-label" id="tmLabel"></span><div class="tm-first" id="tmFirst"></div><div class="tm-last" id="tmLast"></div></div>' +
            '<div class="tm-count ltr" id="tmCount" aria-live="polite"></div>' +
          '</div>' +
          '<div class="tm-card card" id="tmCard"></div>' +
          '<div class="tm-ctrl">' +
            '<div class="tm-bar" id="tmBar" role="progressbar" aria-valuemin="0" aria-valuemax="100">' + MEMBERS.map(function () { return '<i><b></b></i>'; }).join('') + '</div>' +
            '<div class="tm-btns"><button class="icon-btn" id="tmPrev" aria-label="' + esc(U('team.prev')) + '"><span class="arr">‹</span></button><button class="icon-btn" id="tmPlay" aria-label="' + esc(U('team.pause')) + '"></button><button class="icon-btn" id="tmNext" aria-label="' + esc(U('team.next')) + '"><span class="arr">›</span></button></div>' +
            '<div class="tm-thumbs" role="tablist">' + MEMBERS.map(function (m, i) {
              return '<button role="tab" data-i="' + i + '" style="--ac:' + m.ac + '" aria-label="' + esc(U('team.pick') + ' ' + (i + 1) + ': ' + m.first + ' ' + m.last) + '"><img src="assets/video/' + m.key + '-thumb.webp" alt="" loading="eager"></button>';
            }).join('') + '</div>' +
            '<p class="tm-hint">' + esc(U('team.hint')) + '</p>' +
          '</div>' +
          '<div class="tm-videos" aria-hidden="true"></div>' +
        '</div>';
      var stageEl = root.querySelector('#tmStage'), cv = root.querySelector('.p-cv'), poster = root.querySelector('#pPoster'), anim = root.querySelector('#pAnim');
      var vwrap = root.querySelector('.tm-videos'), fb = root.querySelector('.fb-card'), stage = Stage(root.querySelector('.stage-fx'));
      var gl = GL(cv), cur = -1, elapsed = 0, last = 0, paused = false, raf = 0, firstDrawn = false, vids = [];
      var rtl = I18N.isRTL();
      stageEl.style.setProperty('--sx', rtl ? '-1' : '1');

      MEMBERS.forEach(function (m, i) {
        var v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = i === 0 ? 'auto' : 'metadata';
        v.loop = false; v.src = 'assets/video/' + m.key + '.mp4'; vwrap.appendChild(v); vids.push(v);
        v.addEventListener('error', function () { if (i === cur) poster.style.opacity = 1; });
      });

      function drawFrame() { if (!gl || cur < 0) return; var v = vids[cur]; if (v.readyState >= 2 && gl.draw(v) && !firstDrawn) { firstDrawn = true; poster.style.opacity = 0; } }
      function loop(now) {
        raf = requestAnimationFrame(loop);
        if (!last) last = now; var dt = now - last; last = now; if (dt > 200) dt = 16;
        if (!paused && !document.hidden) { elapsed += dt; if (elapsed >= DUR) { go(cur + 1); return; } }
        var p = Math.min(1, elapsed / DUR), bars = root.querySelectorAll('#tmBar i b');
        bars.forEach(function (b, i) { b.style.transform = 'scaleX(' + (i < cur ? 1 : i === cur ? p : 0) + ')'; });
        root.querySelector('#tmBar').setAttribute('aria-valuenow', Math.round(p * 100));
        drawFrame(); if (!stage.reduce) stage.frame();
      }
      function paint(i) {
        var m = MEMBERS[i];
        stageEl.style.setProperty('--ac', m.ac); stage.setAccent(m.ac);
        root.querySelector('#tmLabel').textContent = U('team.label');
        root.querySelector('#tmFirst').textContent = ''; root.querySelector('#tmLast').textContent = m.nick;
        root.querySelector('#tmCount').textContent = (i + 1) + ' / ' + N;
        root.querySelector('#tmCard').style.setProperty('--ac', m.ac);
        root.querySelector('#tmCard').innerHTML = '<div class="tm-card-h"><span class="dot"></span><b>' + esc(m.first + ' ' + m.last) + '</b></div>' +
          '<dl><div><dt>' + esc(U('team.role')) + '</dt><dd>' + esc(U('role.' + m.role)) + '</dd></div><div><dt>' + esc(U('team.inst')) + '</dt><dd>KMI Pondok Modern Tazakka</dd></div>' +
          '<div><dt>' + esc(U('team.bio')) + '</dt><dd>' + esc(U('hobby.' + m.key)) + '</dd></div></dl>';
        root.querySelectorAll('.tm-thumbs button').forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
        fitName(root.querySelector('#tmLast'));
      }
      function go(i) {
        i = (i + N) % N;
        if (cur >= 0) vids[cur].pause();
        cur = i; elapsed = 0; last = 0; firstDrawn = false;
        poster.style.opacity = 1; poster.src = 'assets/video/' + MEMBERS[i].key + '-poster.webp';
        if (gl) gl.clear();
        anim.className = 'p-anim'; void anim.offsetWidth; anim.className = 'p-anim ' + MEMBERS[i].anim;
        paint(i);
        var v = vids[i]; try { v.currentTime = 0; } catch (e) {}
        if (!gl) { fb.hidden = false; poster.style.display = 'none'; cv.style.display = 'none'; fb.innerHTML = ''; v.className = 'fb-v'; fb.appendChild(v); }
        if (!paused) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
        var nx = vids[(i + 1) % N]; if (nx.preload !== 'auto') nx.preload = 'auto';
      }
      var playBtn = root.querySelector('#tmPlay');
      function setPlayIcon() {
        playBtn.innerHTML = paused ? '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
        playBtn.setAttribute('aria-label', paused ? U('team.play') : U('team.pause'));
      }
      function toggle() {
        paused = !paused; setPlayIcon();
        if (paused) vids[cur].pause(); else { var pr = vids[cur].play(); if (pr && pr.catch) pr.catch(function () {}); }
      }
      playBtn.onclick = toggle; root.querySelector('#tmNext').onclick = function () { go(cur + 1); }; root.querySelector('#tmPrev').onclick = function () { go(cur - 1); };
      root.querySelectorAll('.tm-thumbs button').forEach(function (b) { b.onclick = function () { go(+b.getAttribute('data-i')); }; });
      function onKey(e) {
        if (e.target && /input|select|textarea/i.test(e.target.tagName)) return;
        var rt = I18N.isRTL();
        if (e.key === 'ArrowRight') { go(cur + (rt ? -1 : 1)); e.preventDefault(); }
        else if (e.key === 'ArrowLeft') { go(cur + (rt ? 1 : -1)); e.preventDefault(); }
        else if (e.key === ' ' && e.target === root.querySelector('.tm')) { toggle(); e.preventDefault(); }
      }
      window.addEventListener('keydown', onKey);
      function onResize() { stage.resize(); fitName(root.querySelector('#tmLast')); }
      var ro = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null; if (ro) ro.observe(stageEl); else window.addEventListener('resize', onResize);
      function onVis() { if (document.hidden && cur >= 0) vids[cur].pause(); else if (!paused && cur >= 0) { var pr = vids[cur].play(); if (pr && pr.catch) pr.catch(function () {}); } }
      document.addEventListener('visibilitychange', onVis);
      setPlayIcon(); stage.resize(); go(0); raf = requestAnimationFrame(loop);
      S = { stop: function () { cancelAnimationFrame(raf); window.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis); if (ro) ro.disconnect(); else window.removeEventListener('resize', onResize); vids.forEach(function (v) { v.pause(); v.removeAttribute('src'); v.load(); }); } };
    },
    unmount: function () { if (S) { S.stop(); S = null; } }
  };
})();
