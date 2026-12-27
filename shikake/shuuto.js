(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  function el(tag, par, txt, css) { var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (css) e.style.cssText = css; if (par) par.appendChild(e); return e; }
  function omakeTama(g, k, x, y, r, rot) {
    var i; g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.arc(0, 0, r, 0, 6.2832); g.clip();
    if (k === 'temari') { g.fillStyle = '#c8321f'; g.fillRect(-r, -r, r * 2, r * 2); ['#f4c84a', '#fdf6e4', '#3f7fb8'].forEach(function (c, j) { g.strokeStyle = c; g.lineWidth = r * 0.09; for (i = 0; i < 4; i++) { g.save(); g.rotate(i * 0.7854 + j * 0.2618); g.beginPath(); g.ellipse(0, 0, r * 1.02, r * (0.34 + j * 0.1), 0, 0, 6.2832); g.stroke(); g.restore(); } }); KIT.maru(g, 0, 0, r * 0.2, '#f4c84a'); }
    else if (k === 'kin') { g.fillStyle = '#e9b52c'; g.fillRect(-r, -r, r * 2, r * 2); g.fillStyle = '#fff3b8'; g.beginPath(); for (i = 0; i < 10; i++) { var q = i % 2 ? r * 0.28 : r * 0.64, a = i * 0.62832 - 1.5708; if (i) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(0, -q); } g.closePath(); g.fill(); }
    else if (k === 'chikyuu') { g.fillStyle = '#3d8fd0'; g.fillRect(-r, -r, r * 2, r * 2); g.fillStyle = '#5fb35a'; [[-0.4, -0.3, 0.42, 0.3], [-0.2, 0.42, 0.24, 0.36], [0.5, 0.0, 0.34, 0.46], [0.3, -0.66, 0.4, 0.16]].forEach(function (q) { g.beginPath(); g.ellipse(q[0] * r, q[1] * r, q[2] * r, q[3] * r, 0.4, 0, 6.2832); g.fill(); }); g.fillStyle = 'rgba(255,255,255,.85)'; KIT.kaku(g, -r * 0.7, -r * 0.1, r * 0.8, r * 0.13, r * 0.06); g.fill(); KIT.kaku(g, -r * 0.1, r * 0.3, r * 0.8, r * 0.13, r * 0.06); g.fill(); }
    else if (k === 'niko') { g.fillStyle = '#ffd23e'; g.fillRect(-r, -r, r * 2, r * 2); for (i = -1; i <= 1; i += 2) { KIT.maru(g, i * r * 0.33, -r * 0.2, r * 0.1, '#4a2f10', r * 0.17); KIT.maru(g, i * r * 0.58, r * 0.14, r * 0.15, 'rgba(240,120,80,.5)', r * 0.1); } g.fillStyle = '#a23a22'; g.beginPath(); g.arc(0, r * 0.14, r * 0.42, 0, Math.PI); g.closePath(); g.fill(); }
    else { ['#e2453a', '#fdfbf2', '#f4b72e', '#fdfbf2', '#3f8fd4', '#fdfbf2'].forEach(function (c, j) { g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, j * 1.0472, (j + 1) * 1.0472); g.closePath(); g.fill(); }); KIT.maru(g, 0, 0, r * 0.2, '#fdfbf2'); }
    g.restore(); var gr = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.5)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(50,30,30,.32)'); KIT.maru(g, x, y, r, gr);
  }
  HZ.asobiMono.shuuto = function (C) {
    var Q = C.D['シュート'] || {}, N = Q['本数'] || 5, K = Q['ことば'] || {}, S = KIT.hiraku({ dai: Q['題'] || 'フリースロー', tojita: C.tojita });
    var dan = '', n = 0, atari = 0, kekka = [], u = 0, ud = 1, ball = null, net = 0, fb = KIT.fubuki(), k = null, moji = '', mt = 0, MID = 0.72, saikou = C.oboe('shuuto') || 0, OB = Q['おたのしみ'] || [], ob = null, okuri = -1;
    function haba() { return Math.max(0.05, 0.085 - n * 0.006); }
    function hayasa() { return 0.95 + n * 0.16; }
    function sute() { if (k && k.parentNode) k.parentNode.removeChild(k); k = null; }
    function kamae() { dan = 'kamae'; ball = null; u = Math.random() * 0.3; ud = 1; ob = n === N - 1 && OB.length ? OB[okuri >= 0 ? okuri : Math.floor(Math.random() * OB.length)] : null; S.iu(ob ? ob['文'] : Q['せつめい'] || 'みどりの所で トン'); S.botan([{ t: '🏀 なげる', f: function () { nageru(); }, omo: true, id: 'shNageru' }]); }
    function hajime() { sute(); n = 0; atari = 0; kekka = []; kamae(); }
    function nageru(v) {
      if (dan !== 'kamae') return; if (v != null) u = v; var d = u - MID, a = Math.abs(d), h = haba(), kind = a <= h ? 'swish' : a <= h * 2 ? 'rimin' : a <= h * 3.4 ? 'rimout' : d < 0 ? 'mijikai' : 'nagai';
      ball = { t: 0, kind: kind, dir: Math.random() < 0.5 ? -1 : 1 }; dan = 'tobu'; S.botan([]); S.iu('');
    }
    function owatta() {
      var b = ball.kind, ok = b === 'swish' || b === 'rimin'; n++; kekka.push(ok); if (ok) { atari++; fb.dasu(S.w / 2, S.h * 0.33, b === 'swish' ? 26 : 14); }
      moji = KIT.erabu(K[b] || ['']); mt = 0; dan = 'kotoba';
    }
    function owari() {
      dan = 'owari'; ball = null; S.iu(''); if (atari > saikou) { saikou = atari; C.oboe('shuuto', saikou); }
      var R = Q['けっか'] || {}, t = atari >= N ? R['全部'] : atari >= Math.ceil(N * 0.6) ? R['多い'] : atari >= 1 ? R['少し'] : R['なし'];
      k = S.naka(); k.id = 'shKami'; k.style.cssText = 'top:' + Math.round(S.h * 0.34) + 'px;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:flex;flex-direction:column;gap:10px;font-size:17px;line-height:1.75;font-weight:600;text-align:center;word-break:keep-all;overflow-wrap:anywhere';
      el('div', k, kekka.map(function (o) { return o ? '○' : '・'; }).join(' '), 'font-size:40px;letter-spacing:.2em;color:#c23a2a'); el('div', k, t || '');
      if (atari >= N) fb.dasu(S.w / 2, S.h * 0.25, 60); C.sumi();
      S.botan([{ t: 'もう一度', f: hajime, id: 'shMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'shToji' }]);
    }
    function tama(g, x, y, r, rot) {
      if (ob) { omakeTama(g, ob.e, x, y, r, rot); return; }
      KIT.maru(g, x, y, r, '#d2702a'); var gr = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); gr.addColorStop(0, 'rgba(255,214,150,.75)'); gr.addColorStop(0.6, 'rgba(255,170,90,0)'); gr.addColorStop(1, 'rgba(90,40,10,.35)'); KIT.maru(g, x, y, r, gr);
      g.save(); g.translate(x, y); g.rotate(rot); g.strokeStyle = '#4a2a14'; g.lineWidth = Math.max(1, r * 0.06); g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.moveTo(0, -r); g.lineTo(0, r); g.stroke();
      g.beginPath(); g.arc(-r * 1.25, 0, r * 0.95, -0.82, 0.82); g.stroke(); g.beginPath(); g.arc(r * 1.25, 0, r * 0.95, Math.PI - 0.82, Math.PI + 0.82); g.stroke(); g.restore();
    }
    function ringMae(g, rx, ry, rr, mae) {
      g.strokeStyle = '#e2571e'; g.lineWidth = 5; g.beginPath(); if (mae) g.ellipse(rx, ry, rr, rr * 0.3, 0, 0, Math.PI); else g.ellipse(rx, ry, rr, rr * 0.3, 0, Math.PI, Math.PI * 2); g.stroke();
      if (!mae) return; var yure = Math.sin(S.t * 26) * net * rr * 0.16, hh = rr * 1.15; g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 1.6;
      for (var i = 0; i <= 8; i++) { var p = i / 8, x0 = rx - rr + p * rr * 2, y0 = ry + Math.sin(p * Math.PI) * rr * 0.3, x1 = rx - rr * 0.55 + p * rr * 1.1 + yure; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + yure * 0.5, y0 + hh * 0.5, x1, ry + hh + Math.sin(p * Math.PI) * rr * 0.12); g.stroke(); }
      for (var j = 1; j <= 3; j++) { var q = j / 3.4, ww = rr * (1 - q * 0.45); g.beginPath(); g.ellipse(rx + yure * q, ry + hh * q, ww, ww * 0.22, 0, 0, Math.PI); g.stroke(); }
    }
    S.mawasu(function (g, w, h, dt, t) {
      var yuka = h * 0.6, rx = w / 2, ry = h * 0.33, rr = w * 0.115, r0 = w * 0.105, bx0 = w / 2, by0 = h * 0.8, i;
      var gr = g.createLinearGradient(0, 0, 0, yuka); gr.addColorStop(0, '#e9dcc0'); gr.addColorStop(1, '#d8c39a'); g.fillStyle = gr; g.fillRect(0, 0, w, yuka);
      for (i = 0; i < 4; i++) { var wx = w * (0.06 + i * 0.235), ww2 = w * 0.17; g.fillStyle = '#cfe6ee'; g.fillRect(wx, h * 0.085, ww2, h * 0.07); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(wx, h * 0.085, ww2, h * 0.02); g.strokeStyle = '#a08a62'; g.lineWidth = 2; g.strokeRect(wx, h * 0.085, ww2, h * 0.07); g.beginPath(); g.moveTo(wx + ww2 / 2, h * 0.085); g.lineTo(wx + ww2 / 2, h * 0.155); g.stroke(); }
      g.fillStyle = '#b58a55'; g.fillRect(0, yuka - h * 0.16, w, h * 0.16); g.strokeStyle = 'rgba(90,60,30,.35)'; g.lineWidth = 1; for (i = 0; i <= 12; i++) { g.beginPath(); g.moveTo(w * i / 12, yuka - h * 0.16); g.lineTo(w * i / 12, yuka); g.stroke(); }
      g.fillStyle = '#8a6a44'; g.fillRect(0, yuka - h * 0.165, w, 4);
      gr = g.createLinearGradient(0, yuka, 0, h); gr.addColorStop(0, '#d2a065'); gr.addColorStop(1, '#e4b97c'); g.fillStyle = gr; g.fillRect(0, yuka, w, h - yuka);
      g.strokeStyle = 'rgba(120,80,40,.22)'; g.lineWidth = 1; for (i = 1; i < 9; i++) { var yy = yuka + (h - yuka) * Math.pow(i / 9, 1.6); g.beginPath(); g.moveTo(0, yy); g.lineTo(w, yy); g.stroke(); }
      g.fillStyle = 'rgba(194,58,42,.42)'; g.beginPath(); g.moveTo(w * 0.36, yuka); g.lineTo(w * 0.64, yuka); g.lineTo(w * 0.86, h); g.lineTo(w * 0.14, h); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(w * 0.36, yuka); g.lineTo(w * 0.14, h); g.moveTo(w * 0.64, yuka); g.lineTo(w * 0.86, h); g.stroke(); g.beginPath(); g.ellipse(w / 2, h * 0.86, w * 0.3, h * 0.05, 0, Math.PI, Math.PI * 2); g.stroke();
      g.fillStyle = '#7d848c'; g.fillRect(rx - w * 0.13, 0, 7, h * 0.17); g.fillRect(rx + w * 0.13 - 7, 0, 7, h * 0.17); g.fillRect(rx - w * 0.13, h * 0.05, w * 0.26, 5); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(rx - w * 0.2 + 5, h * 0.165 + 5, w * 0.4, h * 0.165);
      g.fillStyle = '#fbfbf6'; g.fillRect(rx - w * 0.2, h * 0.165, w * 0.4, h * 0.165); g.strokeStyle = '#3b3f46'; g.lineWidth = 3; g.strokeRect(rx - w * 0.2, h * 0.165, w * 0.4, h * 0.165); g.strokeStyle = '#c23a2a'; g.lineWidth = 3; g.strokeRect(rx - w * 0.075, h * 0.235, w * 0.15, h * 0.085);
      net = Math.max(0, net - dt * 1.6); ringMae(g, rx, ry, rr, false);
      var bx = bx0, by = by0 + Math.sin(t * 2.4) * 3, bs = 1, rot = 0, ushiro = false, miseru = dan === 'kamae' || dan === 'tobu';
      if (dan === 'tobu' && ball) {
        ball.t += dt; var T1 = 0.82, T2 = 0.8, b = ball.kind, px = rx, py = ry - rr * 0.25, s1 = 0.52;
        if (b === 'rimin' || b === 'rimout') px = rx + ball.dir * rr * 0.86; if (b === 'nagai') { py = ry - rr * 1.25; s1 = 0.47; } if (b === 'mijikai') { py = ry + rr * 1.5; s1 = 0.62; }
        if (ball.t < T1) { var p = ball.t / T1; bx = bx0 + (px - bx0) * p; by = by0 + (py - by0) * p - 4 * h * 0.2 * p * (1 - p); bs = 1 + (s1 - 1) * p; rot = -p * 5; }
        else {
          var q = Math.min(1, (ball.t - T1) / T2); rot = -5 - q * 3; bs = s1;
          if (b === 'swish') { ushiro = true; bx = rx; by = py + q * q * h * 0.42; if (q < 0.5) net = 1; }
          else if (b === 'rimin') { ushiro = q > 0.22; var q1 = Math.min(1, q / 0.3), q2 = Math.max(0, (q - 0.3) / 0.7); bx = px + (rx - px) * q1; by = py - Math.sin(q1 * Math.PI) * rr * 0.5 + q2 * q2 * h * 0.4; if (q > 0.3 && q < 0.75) net = 1; }
          else if (b === 'rimout') { bx = px + ball.dir * q * w * 0.34; by = py - Math.sin(Math.min(1, q * 1.5) * Math.PI) * rr * 0.9 + q * q * h * 0.44; bs = s1 + q * 0.2; }
          else if (b === 'nagai') { bx = px + ball.dir * q * w * 0.1; by = py + q * q * h * 0.5; bs = s1 + q * 0.34; }
          else { bx = px; by = py + q * h * 0.1 + q * q * h * 0.2; bs = s1 + q * 0.1; }
          if (by > h * 0.88) by = h * 0.88 - Math.abs(Math.sin((by - h * 0.88) * 0.05)) * h * 0.04;
          if (ball.t >= T1 + T2) owatta();
        }
      }
      if (miseru && ball !== null || dan === 'kamae') { if (!ushiro) { KIT.maru(g, bx, Math.max(by + r0 * bs, yuka + 8) + (dan === 'kamae' ? r0 * 0.25 : 0), r0 * bs * 0.9, 'rgba(60,30,10,.18)', r0 * bs * 0.22); } tama(g, bx, by, r0 * bs, rot); }
      ringMae(g, rx, ry, rr, true);
      if (ushiro === false && dan === 'tobu' && ball && ball.t > 0.82 && (ball.kind === 'rimout')) tama(g, bx, by, r0 * bs, rot);
      if (dan === 'kamae') {
        u += ud * hayasa() * dt; if (u > 1) { u = 1; ud = -1; } if (u < 0) { u = 0; ud = 1; }
        var gx = w - 44, gy0 = h * 0.74, gy1 = h * 0.38, gh = gy0 - gy1, hb = haba();
        g.fillStyle = 'rgba(20,31,61,.78)'; KIT.kaku(g, gx - 8, gy1 - 30, 40, gh + 44, 12); g.fill(); KIT.ji(g, 'ちから', gx + 12, gy1 - 15, 12, '#f7efdd');
        g.fillStyle = '#f2ead8'; KIT.kaku(g, gx, gy1, 24, gh, 6); g.fill(); g.fillStyle = '#e8b24a'; g.fillRect(gx, gy0 - (MID + hb * 2) * gh, 24, hb * 4 * gh); g.fillStyle = '#3f9a55'; g.fillRect(gx, gy0 - (MID + hb) * gh, 24, hb * 2 * gh);
        var my = gy0 - u * gh; g.fillStyle = '#c23a2a'; g.beginPath(); g.moveTo(gx - 4, my); g.lineTo(gx - 18, my - 9); g.lineTo(gx - 18, my + 9); g.closePath(); g.fill(); g.fillRect(gx, my - 2, 24, 4);
      }
      if (dan !== 'owari') for (i = 0; i < N; i++) { var cx = 30, cy = h * 0.4 + i * 34; KIT.maru(g, cx, cy, 13, 'rgba(20,31,61,.78)'); if (i < kekka.length) KIT.ji(g, kekka[i] ? '○' : '×', cx, cy + 1, 17, kekka[i] ? '#f2d58a' : '#e9a0a8'); else if (i === n) KIT.maru(g, cx, cy, 5, '#f7efdd'); }
      if (dan === 'kotoba') {
        mt += dt; var a2 = Math.min(1, mt / 0.15), ww3 = Math.min(w - 40, 330); g.globalAlpha = a2; g.fillStyle = 'rgba(251,246,234,.96)'; KIT.kaku(g, w / 2 - ww3 / 2, h * 0.47, ww3, 62, 16); g.fill(); g.strokeStyle = '#c23a2a'; g.lineWidth = 2; g.stroke();
        KIT.ji(g, moji, w / 2, h * 0.47 + 32, 21, '#2b2320', { haba: ww3 - 28 }); g.globalAlpha = 1;
        if (mt > 1.15) { if (n >= N) owari(); else kamae(); }
      }
      fb.kaku(g, dt);
    });
    S.on('down', function () { nageru(); });
    S.test = { dan: function () { return dan; }, nageru: function (v) { nageru(v == null ? MID : v); }, atari: function () { return atari; }, omake: function (i) { okuri = i; }, n: function () { return n; } };
    hajime();
  };
})();
