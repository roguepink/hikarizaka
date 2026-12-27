(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var IRO = KIT.IRO;
  function rr(g, x, y, w, h, r, fill) { KIT.kaku(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); }
  function lg(g, x0, y0, x1, y1, st) { var q = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < st.length; i += 2) q.addColorStop(st[i], st[i + 1]); return q; }
  var CS = [[0, [246, 232, 200]], [0.25, [240, 216, 164]], [0.5, [226, 170, 84]], [0.72, [200, 124, 48]], [1, [140, 78, 30]]];
  function iro(p, k) {
    p = KIT.cl(p, 0, 1); k = k == null ? 1 : k; var i, a, b, u;
    for (i = 1; i < CS.length; i++) if (p <= CS[i][0]) { a = CS[i - 1]; b = CS[i]; u = (p - a[0]) / (b[0] - a[0]); break; }
    if (!a) { a = CS[CS.length - 2]; b = CS[CS.length - 1]; u = 1; }
    var c = [0, 1, 2].map(function (j) { return Math.max(0, Math.min(255, Math.round((a[1][j] + (b[1][j] - a[1][j]) * u) * k))); }); return 'rgb(' + c.join(',') + ')';
  }
  function pan(g, e, x, y, s, p) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = 'rgba(40,20,5,.22)'; g.beginPath(); g.ellipse(0, 27, 54, 7, 0, 0, 6.3); g.fill();
    var c = iro(p), d = iro(p, 0.7), hi = iro(p, 1.06), i;
    if (e === 'shoku') {
      g.beginPath(); g.moveTo(-42, 26); g.lineTo(-42, -4); g.ellipse(-21, -4, 21, 24, 0, Math.PI, 0); g.ellipse(21, -4, 21, 24, 0, Math.PI, 0); g.lineTo(42, 26); g.quadraticCurveTo(42, 30, 38, 30); g.lineTo(-38, 30); g.quadraticCurveTo(-42, 30, -42, 26); g.closePath();
      g.fillStyle = lg(g, 0, -30, 0, 30, [0, hi, 0.5, c, 1, d]); g.fill(); g.strokeStyle = 'rgba(80,40,10,.4)'; g.lineWidth = 2.4; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.arc(-21, -4, 15, 3.5, 4.6); g.stroke();
    } else if (e === 'croi') {
      var W = [13, 18, 23, 18, 13], H = [17, 25, 31, 25, 17];
      for (i = 0; i < 5; i++) {
        var u = i - 2, cx = u * 22, cy = 8 - (2 - Math.abs(u)) * 3.5 + Math.abs(u) * 3;
        g.save(); g.translate(cx, cy); g.rotate(u * 0.4); g.fillStyle = lg(g, 0, -H[i], 0, H[i], [0, hi, 0.55, c, 1, d]); g.beginPath(); g.ellipse(0, 0, W[i], H[i] * 0.78, 0, 0, 6.3); g.fill();
        g.strokeStyle = 'rgba(80,40,10,.3)'; g.lineWidth = 2; g.stroke(); g.strokeStyle = 'rgba(255,240,200,.35)'; g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, W[i] * 0.6, 3.9, 5.3); g.stroke(); g.restore();
      }
    } else if (e === 'coppe') {
      g.fillStyle = lg(g, 0, -26, 0, 28, [0, hi, 0.55, c, 1, d]); g.beginPath(); g.ellipse(0, 4, 54, 25, 0, 0, 6.3); g.fill();
      g.strokeStyle = 'rgba(80,40,10,.4)'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-38, 0); g.quadraticCurveTo(0, -12, 38, 0); g.stroke();
      g.strokeStyle = 'rgba(255,248,225,.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-34, 1); g.quadraticCurveTo(0, -9, 34, 1); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.3)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 6, 46, 3.6, 4.5); g.stroke();
    } else {
      g.fillStyle = lg(g, 0, -34, 0, 28, [0, hi, 0.55, c, 1, d]); g.beginPath(); g.ellipse(0, 2, 52, 31, 0, 0, 6.3); g.fill();
      if (e === 'melon') {
        g.save(); g.beginPath(); g.ellipse(0, 2, 52, 31, 0, 0, 6.3); g.clip(); g.strokeStyle = 'rgba(255,240,170,' + (0.5 - Math.min(0.3, p * 0.3)) + ')'; g.lineWidth = 2.6;
        for (i = -9; i <= 9; i++) { g.beginPath(); g.moveTo(i * 12 - 40, -30); g.lineTo(i * 12 + 40, 40); g.stroke(); g.beginPath(); g.moveTo(i * 12 + 40, -30); g.lineTo(i * 12 - 40, 40); g.stroke(); }
        g.restore();
      } else {
        KIT.maru(g, 0, -16, 9, '#f2e8d0', 7); g.fillStyle = '#3a2a1c'; for (i = 0; i < 7; i++) { g.beginPath(); g.ellipse(Math.cos(i) * 5, -16 + Math.sin(i * 2.3) * 3, 1.5, 1, i, 0, 6.3); g.fill(); }
      }
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); g.arc(0, 4, 44, 3.5, 4.5); g.stroke();
    }
    g.restore();
  }
  HZ.asobiMono.pan = function (C) {
    var K = (C.D || {})['商店街_パン'] || {}, LP = K['パン'] || [{ n: 'パン', e: 'an' }], RS = K['結果'] || {}, S = KIT.hiraku({ dai: K['題'] || 'パンを やく', tojita: C.tojita }), fb = KIT.fubuki();
    var dan = 'yaku', p = 0, ir = 0, ko = 0, dasuT = 0, bk = LP[0], kind = '', hito = '', brick = null, wa = KIT.washi('#f6ecd6'), pat = null, last = -1;
    function bunrui(q) { return q < 0.4 ? 'しろ' : (q <= 0.75 ? 'ちょうど' : 'こい'); }
    function hajime() {
      var n = Math.floor(Math.random() * LP.length); if (LP.length > 1 && n === last) n = (n + 1) % LP.length; last = n; bk = LP[n];
      dan = 'yaku'; p = 0; ir = 0; ko = 0; dasuT = 0; kind = ''; S.daiKaeru(K['題'] || 'パンを やく'); S.iu(K['ひとこと'] || 'いい色に なったら トン');
      S.botan([{ t: K['ボタン'] || 'とり出す', f: tori, omo: true, id: 'panTori' }]);
    }
    function tori() {
      if (dan !== 'yaku' || ir < 1) return; dan = 'dasu'; dasuT = 0; kind = bunrui(p); hito = KIT.erabu(RS[kind] || ['やけました']);
      S.botan([]); S.iu(hito); C.sumi(); if (kind === 'ちょうど') fb.dasu(S.w / 2, S.h * 0.45, 50);
    }
    function owari() { dan = 'owari'; S.botan([{ t: 'もう一度 やく', f: hajime, omo: true, id: 'panMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'panToji' }]); }
    S.on('down', function () { tori(); });
    S.on('key', function (e) { if (e.key === ' ' && !(e.target && e.target.tagName === 'BUTTON')) tori(); });
    function renga(g) {
      if (brick) return; var c = document.createElement('canvas'); c.width = 64; c.height = 32; var q = c.getContext('2d'), i, j; q.fillStyle = '#5b2f22'; q.fillRect(0, 0, 64, 32);
      for (j = 0; j < 2; j++) for (i = -1; i < 2; i++) { var x = i * 32 + (j ? 16 : 0), cc = ['#b5573c', '#a64a33', '#bd6143'][(i + j + 3) % 3]; rr(q, x + 1.5, j * 16 + 1.5, 29, 13, 2, cc); }
      brick = g.createPattern(c, 'repeat');
    }
    function kabe(g, w, h) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); g.fillStyle = pat; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(216,167,64,.12)'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(160,110,60,.10)'; g.lineWidth = 1; for (var x = 0; x < w; x += 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    }
    function mokume(g, x, y, w, h, base, dark) {
      g.fillStyle = lg(g, 0, y, 0, y + h, [0, base, 1, dark]); g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(70,40,15,.16)'; g.lineWidth = 1.2;
      for (var i = 0; i < 5; i++) { var yy = y + h * (0.12 + i * 0.2); g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy - 3, x + w * 0.6, yy + 4, x + w, yy - 1); g.stroke(); }
    }
    function sara(g, x, y, r) { g.fillStyle = 'rgba(60,30,10,.28)'; g.beginPath(); g.ellipse(x, y + 5, r, r * 0.26, 0, 0, 6.3); g.fill(); g.fillStyle = '#fbf6ea'; g.beginPath(); g.ellipse(x, y, r, r * 0.24, 0, 0, 6.3); g.fill(); g.strokeStyle = '#d8a740'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#efe6d2'; g.beginPath(); g.ellipse(x, y, r * 0.72, r * 0.16, 0, 0, 6.3); g.fill(); }
    function ovenE(g, w, h, dt, t) {
      kabe(g, w, h); renga(g);
      var oy = 128, ob = h - 100, ox = w * 0.06, ow = w * 0.88, ww = Math.min(w * 0.76, (ob - oy) * 0.9), wx = w / 2 - ww / 2, wy = oy + 30, wh = ob - wy - 24, i;
      var arch = Math.min(ww / 2, wh * 0.45);
      g.save(); g.shadowColor = 'rgba(40,15,5,.4)'; g.shadowBlur = 14; g.shadowOffsetY = 4; g.beginPath(); g.moveTo(ox, ob); g.lineTo(ox, oy + 60); g.quadraticCurveTo(ox, oy, ox + 60, oy); g.lineTo(ox + ow - 60, oy); g.quadraticCurveTo(ox + ow, oy, ox + ow, oy + 60); g.lineTo(ox + ow, ob); g.closePath(); g.fillStyle = brick; g.fill(); g.restore();
      g.strokeStyle = '#3a1c12'; g.lineWidth = 4; g.stroke(); rr(g, ox - 6, ob - 4, ow + 12, 14, 4, '#4a3a30');
      function madoPath() { g.beginPath(); g.moveTo(wx, wy + wh); g.lineTo(wx, wy + arch); g.arc(w / 2, wy + arch, ww / 2, Math.PI, 0); g.lineTo(wx + ww, wy + wh); g.closePath(); }
      g.save(); madoPath(); g.clip();
      g.fillStyle = lg(g, 0, wy, 0, wy + wh, [0, '#2a120a', 0.6, '#5a2410', 1, '#c4531a']); g.fillRect(wx, wy, ww, wh);
      for (i = 0; i < 7; i++) { var fx = wx + ww * (0.1 + i * 0.13), fh = 22 + Math.sin(t * 7 + i * 1.7) * 7 + (i % 2) * 6; g.fillStyle = i % 2 ? 'rgba(255,170,50,.8)' : 'rgba(255,110,30,.75)'; g.beginPath(); g.moveTo(fx - 9, wy + wh); g.quadraticCurveTo(fx - 4, wy + wh - fh * 0.6, fx + Math.sin(t * 5 + i) * 3, wy + wh - fh); g.quadraticCurveTo(fx + 5, wy + wh - fh * 0.6, fx + 9, wy + wh); g.fill(); }
      rr(g, wx, wy + wh - 40, ww, 8, 2, '#3a3a3e'); rr(g, wx, wy + wh - 40, ww, 2, 0, '#6a6a70');
      var bs = Math.min(ww / 125, wh / 150), bx = w / 2, by = wy + wh - 40 - 30 * bs - 4;
      var oy2 = (1 - KIT.ease(ir)) * 30, a = KIT.ease(ir * 1.4);
      g.globalAlpha = Math.max(0, a); pan(g, bk.e, bx, by + oy2, bs, p); g.globalAlpha = 1;
      g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(wx + 14, wy + wh); g.lineTo(wx + 14, wy + arch); g.lineTo(wx + 44, wy + 20); g.lineTo(wx + 44, wy + wh); g.fill(); g.restore();
      g.strokeStyle = '#2a2a2e'; g.lineWidth = 8; madoPath(); g.stroke(); g.strokeStyle = '#6a6a72'; g.lineWidth = 2; g.stroke();
    }
    function teburuE(g, w, h, dt, t) {
      kabe(g, w, h); var cy = h * 0.5, s = Math.min(2.5, w * 0.66 / 108), u = KIT.ease(dasuT / 0.6), i;
      KIT.kumo(g, w * 0.22, h * 0.17, w * 0.5, 'rgba(216,167,64,.2)');
      mokume(g, 0, cy + 6 * s, w, h - cy - 6 * s, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, cy + 6 * s, w, 3);
      sara(g, w / 2, cy + 22 * s, w * 0.4); g.globalAlpha = u; pan(g, bk.e, w / 2, cy + (1 - u) * 18, s * (0.85 + 0.15 * u), p); g.globalAlpha = 1;
      for (i = 0; i < 3; i++) { var sx = w / 2 - 34 + i * 34, ph = t * 2 + i; g.strokeStyle = 'rgba(255,255,255,' + (0.75 * u) + ')'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(sx, cy - 36 * s); g.bezierCurveTo(sx + 8 * Math.sin(ph), cy - 52 * s, sx - 8 * Math.sin(ph), cy - 66 * s, sx + 5 * Math.sin(ph + 1), cy - 84 * s); g.stroke(); }
      KIT.ji(g, bk.n, w / 2, cy + 22 * s + w * 0.12 + 40, 26, IRO.sumi, { f: KIT.MIN, haba: w * 0.8 });
      fb.kaku(g, dt);
    }
    S.mawasu(function (g, w, h, dt, t) {
      if (dan === 'yaku') {
        ir = Math.min(1, ir + dt / 0.8); if (ir >= 1) { p = Math.min(1, p + dt / 9); if (p >= 1) { ko += dt; if (ko > 1.2) tori(); } }
      } else { dasuT += dt; if (dan === 'dasu' && dasuT > 0.9) owari(); }
      if (dan === 'yaku') ovenE(g, w, h, dt, t); else teburuE(g, w, h, dt, t);
    });
    S.test = {
      dan: function () { return dan; }, p: function () { return p; }, pan: function () { return bk.n; }, kind: function () { return kind; },
      setP: function (v) { p = v; ir = 1; }, tori: tori,
      seikou: function () { hajime(); S.test.setP(0.55); S.test.tori(); for (var i = 0; i < 150; i++) S._loop1(1 / 60); return dan + ':' + kind; },
      zenbu: function () { return S.test.seikou(); }
    };
    hajime();
  };
})();
