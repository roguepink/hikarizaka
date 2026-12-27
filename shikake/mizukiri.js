(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  function el(tag, par, txt, css) { var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (css) e.style.cssText = css; if (par) par.appendChild(e); return e; }
  function ori(g, s, px, maxW) {
    g.font = '700 ' + px + 'px ' + KIT.GO; var tk = String(s).split(' '), L = [], cur = '', i, t;
    for (i = 0; i < tk.length; i++) { t = cur ? cur + ' ' + tk[i] : tk[i]; if (cur && g.measureText(t).width > maxW) { L.push(cur); cur = tk[i]; } else cur = t; }
    if (cur) L.push(cur); return L;
  }
  function zone(u, z) { var d = u < z[0] ? z[0] - u : u > z[1] ? u - z[1] : 0; return Math.max(0, 1 - d / 0.4); }
  function ishi(g, x, y, s, id, rot, kao) {
    g.save(); g.translate(x, y); g.rotate(rot || 0); var gr;
    if (id === 'hira') { var ry = s * (0.22 + 0.2 * (kao == null ? 1 : kao)); gr = g.createLinearGradient(0, -ry, 0, ry); gr.addColorStop(0, '#d9d8cf'); gr.addColorStop(1, '#8c8b84'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, s, ry, 0, 0, 6.2832); g.fill(); g.strokeStyle = 'rgba(60,60,55,.55)'; g.lineWidth = Math.max(1, s * 0.04); g.stroke(); g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-s * 0.25, -ry * 0.35, s * 0.4, ry * 0.22, 0, 0, 6.2832); g.fill(); }
    else if (id === 'maru') { var r = s * 0.78; gr = g.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r); gr.addColorStop(0, '#c4b8a8'); gr.addColorStop(1, '#7d7266'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 6.2832); g.fill(); g.strokeStyle = 'rgba(60,50,40,.5)'; g.lineWidth = Math.max(1, s * 0.04); g.stroke(); g.fillStyle = 'rgba(70,60,50,.35)'; g.beginPath(); g.arc(r * 0.25, r * 0.2, r * 0.12, 0, 6.2832); g.arc(-r * 0.2, r * 0.35, r * 0.08, 0, 6.2832); g.fill(); }
    else { gr = g.createLinearGradient(0, -s, 0, s); gr.addColorStop(0, '#8d8c8a'); gr.addColorStop(1, '#4a4947'); g.fillStyle = gr; g.beginPath(); g.moveTo(-s * 1.2, s * 0.2); g.quadraticCurveTo(-s * 1.1, -s * 0.9, -s * 0.1, -s); g.quadraticCurveTo(s * 1.1, -s * 0.8, s * 1.25, s * 0.15); g.quadraticCurveTo(s * 0.8, s * 0.95, -s * 0.5, s * 0.9); g.quadraticCurveTo(-s * 1.2, s * 0.8, -s * 1.2, s * 0.2); g.fill(); g.strokeStyle = 'rgba(30,30,30,.55)'; g.lineWidth = Math.max(1, s * 0.04); g.stroke(); g.beginPath(); g.moveTo(-s * 0.2, -s * 0.7); g.lineTo(s * 0.1, -s * 0.1); g.lineTo(-s * 0.1, s * 0.35); g.stroke(); }
    g.restore();
  }
  HZ.asobiMono.mizukiri = function (C) {
    var Q = C.D['外_水切り'] || {}, N = Q['回数'] || 3, K = Q['ことば'] || {}, IS = Q['石'] || [], MQ = Q['目もり'] || {}, S = KIT.hiraku({ dai: Q['題'] || '水切り', tojita: C.tojita });
    var dan = '', n = 0, rec = [], sel = null, ua = 0, up = 0, uu = 0, ud = 1, ua0 = 0, fb = KIT.fubuki(), k = null, moji = [], mt = 0, best = C.oboe('mizukiri') || 0, hops = [], tt = 0, hi = 0, cnt = 0, rip = [], dr = [], lat = 0, nBound = 0, sink = 0, pop = 0, sc0 = 0, i;
    function sute() { if (k && k.parentNode) k.parentNode.removeChild(k); k = null; }
    function ishiOf(id) { for (var j = 0; j < IS.length; j++) if (IS[j].id === id) return IS[j]; return IS[0] || { id: 'hira', 名: '', 最大: 8 }; }
    function erabu() {
      dan = 'erabu'; sel = null; rip = []; dr = []; hops = []; cnt = 0; S.iu((n + 1) + '投め ' + (Q['せつめい'] || '石を えらんで、角度と 強さを とめよう'));
      S.botan(IS.map(function (s) { return { t: s['名'].replace(' 石', ''), f: function () { eraNda(s.id); }, id: 'mz_' + s.id }; }));
    }
    function eraNda(id) { if (dan !== 'erabu') return; sel = ishiOf(id); meterHajime('kakudo'); }
    function meterHajime(d) {
      dan = d; uu = 0.02; ud = 1; var m = MQ[d === 'kakudo' ? '角度' : '強さ'] || {};
      S.iu(m['名'] + ': ' + (m['せつめい'] || '') ); S.botan([{ t: 'ここで とめる!', f: function () { tomeru(); }, omo: true, id: 'mzTome' }]);
    }
    function tomeru(v) {
      if (dan !== 'kakudo' && dan !== 'tsuyosa') return; if (v != null) uu = v;
      if (dan === 'kakudo') { ua = uu; ua0 = uu; meterHajime('tsuyosa'); } else { up = uu; nageru(); }
    }
    function nageru() {
      var a = zone(ua, (MQ['角度'] || {})['よい'] || [0.08, 0.3]), p = zone(up, (MQ['強さ'] || {})['よい'] || [0.66, 0.9]), q = a * p;
      nBound = Math.floor(sel['最大'] * Math.pow(q, 1.2) + KIT.rnd(0, 0.9)); if (nBound > sel['最大']) nBound = sel['最大'];
      var s0 = 8 + 9 * up, z = 0, step = s0, j; hops = []; lat = KIT.rnd(-0.035, 0.035);
      for (j = 0; j <= nBound; j++) { hops.push({ z0: z, z1: z + step, d: (j ? 0.5 : 0.8) * Math.pow(0.88, j), pk: (j ? 1.4 : 2.0) * Math.pow(0.78, j) * (0.6 + 0.4 * (1 - ua)) }); z += step; step *= 0.8; }
      tt = 0; hi = 0; cnt = 0; sink = 0; pop = 0; rip = []; dr = []; dan = 'tobu'; S.iu(''); S.botan([]);
    }
    function owatta() {
      rec.push(nBound); var keys = ['0', '1', '3', '6', '9'], kk = '0', j; for (j = 0; j < keys.length; j++) if (nBound >= +keys[j]) kk = keys[j];
      moji = [KIT.erabu(K[kk] || [''])]; if (nBound >= 9) fb.dasu(S.w / 2, S.h * 0.3, 40); mt = 0; dan = 'kotoba';
    }
    function owari() {
      dan = 'owari'; S.iu(''); var bm = 0, j; for (j = 0; j < rec.length; j++) if (rec[j] > bm) bm = rec[j]; if (bm > best) { best = bm; C.oboe('mizukiri', best); }
      var R = Q['けっか'] || {}, t = bm >= 9 ? R['名人'] : bm >= 5 ? R['多い'] : bm >= 1 ? R['少し'] : R['なし'];
      k = S.naka(); k.id = 'mzKami'; k.style.cssText = 'top:' + Math.round(S.h * 0.26) + 'px;bottom:96px;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:flex;flex-direction:column;gap:8px;font-size:17px;line-height:1.7;font-weight:600;text-align:center;word-break:keep-all;overflow-wrap:anywhere';
      el('div', k, 'いちばん はねた', 'font-size:16px;color:#5d4c40'); el('div', k, bm + '回', 'font-size:44px;line-height:1.2;color:#c23a2a;font-weight:800');
      for (j = 0; j < rec.length; j++) el('div', k, (j + 1) + '投め  ' + rec[j] + '回', 'font-size:17px;color:#22335c'); el('div', k, t || '');
      el('div', k, 'これまでの 一番: ' + best + '回', 'font-size:16px;color:#5d4c40'); if (bm >= 9) fb.dasu(S.w / 2, S.h * 0.25, 50); C.sumi();
      S.botan([{ t: 'もう一度', f: hajime, id: 'mzMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'mzToji' }]);
    }
    function hajime() { sute(); n = 0; rec = []; erabu(); }
    function waribiki(g) { return g; }
    function gauge(g, w, y, m, u, kind) {
      var x0 = 26, ww = w - 52, hh = 36, z = m['よい'] || [0.2, 0.4], j;
      g.fillStyle = 'rgba(251,246,234,.95)'; KIT.kaku(g, 10, y - 62, w - 20, kind === 'kakudo' ? 166 : 120, 16); g.fill(); g.strokeStyle = '#d8a740'; g.lineWidth = 2; g.stroke();
      KIT.ji(g, m['名'] || '', w / 2, y - 38, 21, '#2b2320');
      g.fillStyle = '#e4d6b4'; KIT.kaku(g, x0, y - 12, ww, hh, 12); g.fill(); g.save(); KIT.kaku(g, x0, y - 12, ww, hh, 12); g.clip(); g.fillStyle = '#3f9a55'; g.fillRect(x0 + ww * z[0], y - 12, ww * (z[1] - z[0]), hh); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x0 + ww * z[0], y - 12, ww * (z[1] - z[0]), 6); g.restore();
      g.strokeStyle = '#8a6a44'; g.lineWidth = 1.5; for (j = 1; j < 10; j++) { g.beginPath(); g.moveTo(x0 + ww * j / 10, y + hh - 12 - (j % 5 ? 6 : 12)); g.lineTo(x0 + ww * j / 10, y + hh - 12); g.stroke(); }
      g.strokeStyle = '#8a6a44'; g.lineWidth = 2; KIT.kaku(g, x0, y - 12, ww, hh, 12); g.stroke();
      var mx = x0 + ww * u; g.fillStyle = '#c23a2a'; g.beginPath(); g.moveTo(mx, y - 2); g.lineTo(mx - 11, y - 26); g.lineTo(mx + 11, y - 26); g.closePath(); g.fill(); g.fillRect(mx - 2, y - 12, 4, hh);
      KIT.ji(g, m['左'] || '', x0 + 28, y + hh + 16, 16, '#5d4c40'); KIT.ji(g, m['右'] || '', x0 + ww - 28, y + hh + 16, 16, '#5d4c40');
      if (kind === 'kakudo') { var deg = (5 + u * 55) * Math.PI / 180, ax = w / 2, ay = y + hh + 22; g.strokeStyle = '#22335c'; g.lineWidth = 3; g.beginPath(); g.moveTo(ax - 30, ay); g.lineTo(ax + 30, ay); g.stroke(); g.strokeStyle = '#c23a2a'; g.beginPath(); g.moveTo(ax - 30, ay); g.lineTo(ax - 30 + Math.cos(deg) * 62, ay - Math.sin(deg) * 62); g.stroke(); }
    }
    function sc(z) { return 1 / (1 + z / 6); }
    S.mawasu(function (g, w, h, dt, t) {
      var yh = h * 0.36, yn = h * 0.8, pm = w * 0.2, gr, x, y, r, j;
      function yw(z) { return yh + (yn - yh) * sc(z); }
      function xs(z, X) { return w / 2 + X * sc(z) * pm; }
      gr = g.createLinearGradient(0, 0, 0, yh); gr.addColorStop(0, '#7dbbe6'); gr.addColorStop(1, '#dcefef'); g.fillStyle = gr; g.fillRect(0, 0, w, yh + 2);
      KIT.maru(g, w * 0.78, h * 0.17, 62, 'rgba(255,244,200,.32)'); KIT.maru(g, w * 0.78, h * 0.17, 28, '#fff3bd');
      for (j = 0; j < 3; j++) { x = ((t * (6 + j * 3) + j * 140) % (w + 200)) - 100; KIT.kumo(g, x, h * (0.19 + j * 0.05), 100 + j * 24, 'rgba(255,255,255,.88)'); }
      for (j = 0; j < 3; j++) { x = ((t * (22 + j * 9) + j * 120) % (w + 120)) - 60; y = h * (0.12 + j * 0.055) + Math.sin(t * 1.4 + j) * 8; var f = Math.sin(t * 7 + j * 2); g.strokeStyle = '#fbfbf8'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 14, y - f * 5); g.quadraticCurveTo(x - 6, y - 9 - f * 4, x, y); g.quadraticCurveTo(x + 6, y - 9 - f * 4, x + 14, y - f * 5); g.stroke(); g.strokeStyle = 'rgba(120,130,140,.6)'; g.lineWidth = 1; g.stroke(); }
      g.fillStyle = '#9bb8b0'; g.beginPath(); g.moveTo(w * 0.04, yh); g.quadraticCurveTo(w * 0.18, yh - 26, w * 0.34, yh); g.fill(); g.fillStyle = '#a9c4bb'; g.beginPath(); g.moveTo(w * 0.62, yh); g.quadraticCurveTo(w * 0.74, yh - 16, w * 0.9, yh); g.fill();
      gr = g.createLinearGradient(0, yh, 0, h); gr.addColorStop(0, '#a6dbe6'); gr.addColorStop(0.35, '#5fb1cf'); gr.addColorStop(1, '#2f7ea8'); g.fillStyle = gr; g.fillRect(0, yh, w, h - yh);
      x = ((t * 5) % (w + 100)) - 50; g.fillStyle = '#4a5560'; g.beginPath(); g.moveTo(x - 14, yh - 1); g.lineTo(x + 16, yh - 1); g.lineTo(x + 11, yh + 5); g.lineTo(x - 10, yh + 5); g.closePath(); g.fill(); g.fillStyle = '#f2efe6'; g.fillRect(x - 5, yh - 8, 11, 7); g.fillStyle = '#c23a2a'; g.fillRect(x + 1, yh - 12, 4, 5);
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, yh + 0.5); g.lineTo(w, yh + 0.5); g.stroke();
      for (j = 0; j < 11; j++) { var zr = 2.2 * Math.pow(1.5, j), yy = yw(zr), s2 = sc(zr), cnt2 = 7, ii; g.strokeStyle = 'rgba(255,255,255,' + (0.18 + 0.34 * s2) + ')'; g.lineWidth = 1 + 2 * s2; for (ii = 0; ii < cnt2; ii++) { var xx = ((ii * (w / cnt2) + j * 47 + t * (8 + 20 * s2) * (j % 2 ? 1 : -1)) % (w + 120) + (w + 120)) % (w + 120) - 60, L = 18 + 80 * s2, a = Math.sin(t * 1.6 + ii + j) * 2.5 * s2; g.beginPath(); g.moveTo(xx, yy); g.quadraticCurveTo(xx + L / 2, yy - 3 * s2 - 1 + a, xx + L, yy); g.stroke(); } }
      for (j = 0; j < 28; j++) { var zz = 3 + ((j * 37) % 100) * 0.55, xx2 = w * (((j * 61) % 97) / 97), al = Math.pow(Math.max(0, Math.sin(t * 2.4 + j * 1.7)), 4); if (al > 0.05) { y = yw(zz); g.strokeStyle = 'rgba(255,255,255,' + al + ')'; g.lineWidth = 1.5; r = 2 + 5 * sc(zz); g.beginPath(); g.moveTo(xx2 - r, y); g.lineTo(xx2 + r, y); g.moveTo(xx2, y - r * 0.6); g.lineTo(xx2, y + r * 0.6); g.stroke(); } }
      for (j = rip.length - 1; j >= 0; j--) { var rp = rip[j]; rp.a += dt; if (rp.a > 2.8) { rip.splice(j, 1); continue; } var rr = (0.35 + rp.a * 1.0 * rp.big) * pm * sc(rp.z), al2 = Math.max(0, 1 - rp.a / 2.8); g.strokeStyle = 'rgba(255,255,255,' + (0.85 * al2) + ')'; g.lineWidth = 1 + 2 * sc(rp.z) * 2; g.beginPath(); g.ellipse(xs(rp.z, rp.X), yw(rp.z), rr, rr * 0.27, 0, 0, 6.2832); g.stroke(); if (rp.a > 0.25) { g.lineWidth = 1 + sc(rp.z) * 2; g.beginPath(); g.ellipse(xs(rp.z, rp.X), yw(rp.z), rr * 0.62, rr * 0.62 * 0.27, 0, 0, 6.2832); g.stroke(); } }
      for (j = dr.length - 1; j >= 0; j--) { var d = dr[j]; d.a += dt; d.vy += 520 * dt; d.x += d.vx * dt; d.y += d.vy * dt; if (d.a > 0.7) { dr.splice(j, 1); continue; } g.fillStyle = 'rgba(255,255,255,' + (1 - d.a / 0.7) + ')'; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 6.2832); g.fill(); }
      if (dan === 'tobu') {
        tt += dt; var hp = hops[hi];
        if (hp) {
          var p = Math.min(1, tt / hp.d), z = hp.z0 + (hp.z1 - hp.z0) * p, H = (hi === 0 ? 1.1 * (1 - p) : 0) + hp.pk * 4 * p * (1 - p), X = lat * z, px = xs(z, X), py = yw(z) - H * pm * sc(z), s3 = 4 + 22 * sc(z);
          if (hi === nBound && p > 0.9) sink = Math.max(sink, (p - 0.9) / 0.1);
          g.fillStyle = 'rgba(20,60,90,.22)'; g.beginPath(); g.ellipse(xs(z, X), yw(z), s3 * 1.1, s3 * 0.3, 0, 0, 6.2832); g.fill();
          if (p < 1) ishi(g, px, py, s3, sel.id, Math.sin(t * 9) * 0.1, 0.4 + 0.6 * Math.abs(Math.sin(p * 3)));
          if (p >= 1) {
            rip.push({ z: hp.z1, X: lat * hp.z1, a: 0, big: hi === nBound ? 1.5 : 1 }); var jj, nd = hi === nBound ? 9 : 5; for (jj = 0; jj < nd; jj++) dr.push({ x: xs(hp.z1, lat * hp.z1) + KIT.rnd(-8, 8) * sc(hp.z1) * 4, y: yw(hp.z1), vx: KIT.rnd(-30, 30) * (1 + sc(hp.z1) * 2), vy: -KIT.rnd(90, 220) * (0.4 + sc(hp.z1) * 1.5), a: 0, r: 1 + 2 * sc(hp.z1) * 1.6 });
            if (hi < nBound) { cnt = hi + 1; pop = 1; hi++; tt = 0; } else { dan = 'sinku'; sc0 = 0; sink = 0; }
          }
        }
      }
      if (dan === 'sinku') { sc0 += dt; var hp2 = hops[hops.length - 1], s4 = 4 + 22 * sc(hp2.z1); if (sc0 < 0.6) { g.globalAlpha = 1 - sc0 / 0.6; ishi(g, xs(hp2.z1, lat * hp2.z1), yw(hp2.z1) + sc0 * 20 * sc(hp2.z1), s4, sel.id, 0.1, 0.3); g.globalAlpha = 1; } else if (sc0 > 1.0) owatta(); }
      g.fillStyle = '#d3cab6'; g.fillRect(0, yn + 12, w, h); g.fillStyle = '#b9ae96'; g.fillRect(0, yn + 12, w, 6); g.fillStyle = '#efe7d3'; g.fillRect(0, yn + 8, w, 5);
      g.strokeStyle = 'rgba(120,105,80,.35)'; g.lineWidth = 1.5; for (j = 0; j < 9; j++) { g.beginPath(); g.moveTo(j * w / 8, yn + 18); g.lineTo(j * w / 8 - 10, h); g.stroke(); } g.beginPath(); g.moveTo(0, yn + 46); g.lineTo(w, yn + 46); g.stroke();
      for (j = 0; j < 7; j++) ishi(g, ((j * 71 + 20) % (w - 30)) + 15, yn + 28 + (j % 3) * 14, 5 + (j % 3) * 2, j % 2 ? 'maru' : 'hira', j, 1);
      if (dan === 'tobu' || dan === 'sinku' || dan === 'kotoba') {
        pop = Math.max(0, pop - dt * 3.5); var show = dan === 'tobu' || dan === 'sinku' ? cnt : nBound; if (dan === 'kotoba') { mt += dt; pop = Math.max(pop, Math.max(0, 1 - mt * 2.2)); }
        var big = dan === 'kotoba' ? 1.5 : 1 + pop * 0.35; if (show > 0 || dan === 'kotoba') KIT.ji(g, show + '回' + (dan === 'kotoba' ? '!' : ''), w / 2, h * 0.19, 52 * big * (dan === 'kotoba' ? 0.9 : 0.8), dan === 'kotoba' ? '#c23a2a' : '#22335c', { fuchi: 'rgba(255,248,230,.95)', fw: 7 });
      }
      if (dan === 'kotoba') { var ww = Math.min(w - 40, 340), L = ori(g, moji[0], 19, ww - 36), ph = 22 + L.length * 27, jj2; g.globalAlpha = Math.min(1, mt / 0.2); g.fillStyle = 'rgba(251,246,234,.96)'; KIT.kaku(g, w / 2 - ww / 2, h * 0.27, ww, ph, 16); g.fill(); g.strokeStyle = '#c23a2a'; g.lineWidth = 2; g.stroke(); for (jj2 = 0; jj2 < L.length; jj2++) KIT.ji(g, L[jj2], w / 2, h * 0.27 + 24 + jj2 * 27, 19, '#2b2320', { haba: ww - 24 }); g.globalAlpha = 1; if (mt > 2.8) { n++; if (n >= N) owari(); else erabu(); } }
      if (dan === 'erabu') {
        var cy0 = h * 0.43, ch = h * 0.3; g.fillStyle = 'rgba(251,246,234,.95)'; KIT.kaku(g, 10, cy0, w - 20, ch, 16); g.fill(); g.strokeStyle = '#d8a740'; g.lineWidth = 2; g.stroke();
        for (j = 0; j < IS.length; j++) { var cx = w * (0.18 + j * 0.32), cw = w * 0.3; ishi(g, cx, cy0 + ch * 0.32 + Math.sin(t * 2 + j) * 1.5, IS[j].id === 'ookii' ? 36 : IS[j].id === 'hira' ? 38 : 34, IS[j].id, 0, 1); KIT.ji(g, IS[j]['名'], cx, cy0 + ch * 0.62, 17, '#2b2320', { haba: cw }); var L2 = ori(g, IS[j]['ひとこと'] || '', 16, cw); for (var q2 = 0; q2 < L2.length; q2++) KIT.ji(g, L2[q2], cx, cy0 + ch * 0.77 + q2 * 21, 16, '#5d4c40'); }
      }
      if (dan === 'kakudo' || dan === 'tsuyosa') {
        var m = MQ[dan === 'kakudo' ? '角度' : '強さ'] || {}; uu += ud * (0.85 + n * 0.1) * dt; if (uu > 1) { uu = 1; ud = -1; } if (uu < 0) { uu = 0; ud = 1; }
        ishi(g, w / 2, yn - 4, 30, sel.id, 0, 0.8); gauge(g, w, h * 0.5, m, uu, dan);
      }
      fb.kaku(g, dt);
    });
    S.on('down', function (p) {
      if (dan === 'kakudo' || dan === 'tsuyosa') { if (p.y > S.h * 0.3 && p.y < S.h * 0.9) tomeru(); }
      else if (dan === 'erabu') { if (p.y > S.h * 0.43 && p.y < S.h * 0.73 && IS.length) { var j = Math.floor(p.x / (S.w / IS.length)); if (j >= 0 && j < IS.length) eraNda(IS[j].id); } }
    });
    S.sute(function () { sute(); });
    S.test = {
      dan: function () { return dan; }, n: function () { return n; }, rec: function () { return rec; }, bound: function () { return nBound; },
      erabu: function (id) { eraNda(id || 'hira'); },
      tomeru: function (u) { if (u == null) { var m = MQ[dan === 'kakudo' ? '角度' : '強さ'] || {}, z = m['よい'] || [0.2, 0.4]; u = (z[0] + z[1]) / 2; } tomeru(u); }
    };
    hajime();
  };
})();
