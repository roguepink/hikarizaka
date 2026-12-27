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
  var WARE = 17, WHABA = 50.5;
  function mimi(g, e, p) {
    var c = iro(p, 0.96), u = iro(p * 0.55, 1.03), d, i; g.lineJoin = 'round';
    for (d = -1; d <= 1; d += 2) {
      if (e === 'kuma') { KIT.maru(g, d * 36, -29, 15, c); KIT.maru(g, d * 36, -28, 8, u); }
      else if (e === 'neko') { g.fillStyle = c; g.beginPath(); g.moveTo(d * 50, -14); g.quadraticCurveTo(d * 52, -44, d * 44, -54); g.quadraticCurveTo(d * 28, -46, d * 14, -34); g.closePath(); g.fill(); g.fillStyle = u; g.beginPath(); g.moveTo(d * 43, -24); g.lineTo(d * 42, -44); g.lineTo(d * 26, -34); g.closePath(); g.fill(); }
      else if (e === 'usagi') { KIT.maru(g, d * 20, -54, 11, c, 28, d * 0.2); KIT.maru(g, d * 20, -52, 5, u, 19, d * 0.2); }
      else if (e === 'buta') { g.fillStyle = c; g.beginPath(); g.moveTo(d * 46, -18); g.quadraticCurveTo(d * 54, -30, d * 48, -46); g.quadraticCurveTo(d * 30, -46, d * 20, -34); g.closePath(); g.fill(); }
    }
    if (e === 'hiyoko') { for (i = -1; i <= 1; i++) KIT.maru(g, i * 9, -44 + Math.abs(i) * 4, 5.5, c, 12, i * 0.5); }
    if (e === 'hari') { g.fillStyle = iro(Math.min(1, p + 0.18), 0.92); for (i = 0; i < 13; i++) { var a = Math.PI + 0.12 + i / 12 * (Math.PI - 0.24), x = Math.cos(a), y = Math.sin(a); g.beginPath(); g.moveTo(x * 52 - y * 8, y * 36 + x * 8); g.lineTo(x * 71, y * 55); g.lineTo(x * 52 + y * 8, y * 36 - x * 8); g.closePath(); g.fill(); } }
  }
  function karada(g, e, p) {
    g.fillStyle = lg(g, 0, -42, 0, 40, [0, iro(p, 1.06), 0.55, iro(p), 1, iro(p, 0.74)]); g.beginPath(); g.ellipse(0, 0, 56, 40, 0, 0, 6.3); g.fill();
    if (e === 'hari') { g.strokeStyle = iro(p, 0.72); g.lineWidth = 2.2; g.lineCap = 'round'; for (var i = 0; i < 9; i++) { var a = Math.PI + 0.35 + i / 8 * (Math.PI - 0.7); g.beginPath(); g.moveTo(Math.cos(a) * 44, Math.sin(a) * 30); g.lineTo(Math.cos(a) * 34, Math.sin(a) * 22); g.stroke(); } }
    g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 3.6; g.lineCap = 'round'; g.beginPath(); g.ellipse(0, 0, 47, 32, 0, 3.6, 4.35); g.stroke();
  }
  function kao(g, e, k, t, p) {
    var d, sumi = '#3a2418', my = 5; g.lineCap = 'round'; g.lineJoin = 'round';
    if (e === 'kuma') { KIT.maru(g, 0, 6, 15, iro(p * 0.4, 1.05), 11); }
    if (e === 'buta') { KIT.maru(g, 0, 3, 14, iro(Math.min(1, p + 0.12)), 9.5); KIT.maru(g, -5, 3, 2.6, sumi, 3.8); KIT.maru(g, 5, 3, 2.6, sumi, 3.8); my = 12; }
    else if (e === 'hiyoko') { g.fillStyle = '#e88a1c'; g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.lineTo(0, 9); g.closePath(); g.fill(); my = 13; }
    else { KIT.maru(g, 0, 0, 4.6, sumi, 3.2); }
    if (e === 'neko') { g.strokeStyle = 'rgba(58,36,24,.7)'; g.lineWidth = 1.8; for (d = -1; d <= 1; d += 2) { g.beginPath(); g.moveTo(d * 30, 0); g.lineTo(d * 48, -4); g.moveTo(d * 30, 6); g.lineTo(d * 47, 8); g.stroke(); } }
    KIT.maru(g, -32, 4, 7, 'rgba(236,120,104,.42)', 5); KIT.maru(g, 32, 4, 7, 'rgba(236,120,104,.42)', 5);
    g.strokeStyle = sumi; g.fillStyle = sumi; g.lineWidth = 3.2;
    if (k === 'san') {
      g.fillStyle = '#1f2430'; KIT.kaku(g, -31, -17, 26, 16, 6); g.fill(); KIT.kaku(g, 5, -17, 26, 16, 6); g.fill(); g.fillRect(-7, -14, 14, 3.4);
      g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(-26, -4); g.lineTo(-19, -15); g.lineTo(-15, -15); g.lineTo(-22, -4); g.fill(); g.beginPath(); g.moveTo(10, -4); g.lineTo(17, -15); g.lineTo(21, -15); g.lineTo(14, -4); g.fill();
    } else for (d = -1; d <= 1; d += 2) {
      if (k === 'nemu') { g.beginPath(); g.arc(d * 19, -12, 6.5, 0.35, 2.8); g.stroke(); }
      else if (k === 'niko') { g.beginPath(); g.arc(d * 19, -6, 7, 3.5, 5.93); g.stroke(); }
      else if (k === 'oo') { KIT.maru(g, d * 19, -9, 8.5, '#fffdf6'); KIT.maru(g, d * 19, -9, 4.4, sumi); }
      else { var mb = (t % 3.1) < 0.13 ? 0.15 : 1; KIT.maru(g, d * 19, -9, 4.8, sumi, 5.8 * mb); if (mb === 1) KIT.maru(g, d * 19 + 1.6, -11.4, 1.7, '#fff'); }
    }
    g.strokeStyle = sumi; g.lineWidth = 2.6;
    if (k === 'niko' && e !== 'hiyoko') { g.fillStyle = '#a8432f'; g.beginPath(); g.arc(0, my, 6.5, 0, Math.PI); g.closePath(); g.fill(); }
    else if (k === 'oo') KIT.maru(g, 0, my + 4, 3.6, '#7a2f22', 4.6);
    else if (k === 'san') { g.beginPath(); g.moveTo(-6, my + 2); g.quadraticCurveTo(3, my + 8, 9, my); g.stroke(); }
    else if (e !== 'hiyoko') { g.beginPath(); g.arc(-3.6, my, 3.6, 0.2, 2.9); g.stroke(); g.beginPath(); g.arc(3.6, my, 3.6, 0.2, 2.9); g.stroke(); }
  }
  function nakami(g, n, e, p, lift, t) {
    var i, u = Math.min(1, lift / 46), y = WARE; if (lift < 1) return;
    function yama(c1, c2, hh) { g.fillStyle = lg(g, 0, y - hh, 0, y + 6, [0, c1, 1, c2]); g.beginPath(); g.moveTo(-42, y + 1); g.bezierCurveTo(-40, y - hh * 0.9, -20, y - hh, 0, y - hh); g.bezierCurveTo(20, y - hh, 40, y - hh * 0.9, 42, y + 1); g.quadraticCurveTo(0, y + 12, -42, y + 1); g.fill(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-24, y - hh * 0.72); g.quadraticCurveTo(-14, y - hh * 0.9, -4, y - hh * 0.9); g.stroke(); }
    if (n === 'cheese') {
      yama('#ffe27a', '#f0b52c', 13); var up = y - lift;
      for (i = -2; i <= 2; i++) { var x = i * 17, hs = Math.max(1.6, 8 - u * (4 + Math.abs(i))), w2 = Math.sin(t * 3 + i) * 2 * u; g.fillStyle = i % 2 ? '#ffd64f' : '#fbc53a'; g.beginPath(); g.moveTo(x - 9, up); g.quadraticCurveTo(x - hs + w2, (up + y) / 2, x - 9, y); g.lineTo(x + 9, y); g.quadraticCurveTo(x + hs + w2, (up + y) / 2, x + 9, up); g.closePath(); g.fill(); }
    } else if (n === 'curry') { yama('#b8742a', '#8a4d16', 17); KIT.maru(g, -17, y - 9, 6, '#f08a2a', 4.4, 0.3); KIT.maru(g, 12, y - 11, 5.4, '#e8cf7a', 4.2, -0.4); KIT.maru(g, 26, y - 5, 4, '#6fae4e', 3.2); KIT.maru(g, -2, y - 5, 4.4, '#e8cf7a', 3.4); }
    else if (n === 'cream') { yama('#fffdf4', '#f1e2bd', 15); KIT.maru(g, 0, y - 17, 21, '#fffaf0', 10); KIT.maru(g, 1, y - 27 * u, 12, '#fffdf8', 8); KIT.maru(g, 3, y - 34 * u, 5, '#fff', 5); }
    else if (n === 'choco') { yama('#7a4526', '#4a2412', 15); g.fillStyle = '#4a2412'; [-30, -10, 14, 32].forEach(function (x, k) { KIT.kaku(g, x - 4, y, 8, 10 + k % 2 * 7 + Math.sin(t + k) * 1.5, 4); g.fill(); }); }
    else if (n === 'ichigo') { yama('#ffd9df', '#f19cae', 15); g.save(); g.translate(0, y - 16 * u); g.fillStyle = '#e23b45'; g.beginPath(); g.moveTo(0, 13); g.bezierCurveTo(-18, 2, -15, -12, 0, -9); g.bezierCurveTo(15, -12, 18, 2, 0, 13); g.fill(); g.fillStyle = '#ffe9a0'; for (i = 0; i < 6; i++) { g.beginPath(); g.arc((i % 3 - 1) * 6, (i < 3 ? -3 : 3), 1.1, 0, 6.3); g.fill(); } KIT.maru(g, -4, -10, 5, '#4f9a3c', 2.4, 0.5); KIT.maru(g, 4, -10, 5, '#4f9a3c', 2.4, -0.5); g.restore(); }
    else if (n === 'chibi') { KIT.maru(g, 0, y - 2, 40, '#fdf0d0', 9); for (i = -1; i <= 1; i++) { var b = Math.abs(Math.sin(t * 4 + i * 1.1)) * 5 * u; g.save(); g.translate(i * 27, y - (i ? 11 : 17) * u - b); g.scale(0.27, 0.27); mimi(g, e, p); karada(g, e, p); kao(g, e, i ? 'niko' : 'pachi', t + i, p); g.restore(); } }
  }
  function pan(g, e, x, y, s, p, o, t) {
    var lift = 46 * (o.h || 0); g.save(); g.translate(x, y); g.scale(s * (o.sx || 1), s * (o.sy || 1));
    if (o.kage !== false) { g.fillStyle = 'rgba(40,20,5,.22)'; g.beginPath(); g.ellipse(0, 38, 54, 7, 0, 0, 6.3); g.fill(); }
    if (lift < 0.5 && !o.tobu) { mimi(g, e, p); karada(g, e, p); kao(g, e, o.k, t, p); g.restore(); return; }
    g.save(); g.beginPath(); g.rect(-90, WARE, 180, 70); g.clip(); karada(g, e, p); g.restore();
    g.fillStyle = iro(p, 0.9); g.beginPath(); g.ellipse(0, WARE, WHABA, 8, 0, 0, 6.3); g.fill(); g.fillStyle = '#fdf0d0'; g.beginPath(); g.ellipse(0, WARE, WHABA - 4, 6, 0, 0, 6.3); g.fill();
    nakami(g, o.n, e, p, lift, t);
    g.save(); g.translate(Math.sin(t * 1.7) * (o.tobu ? 14 : 0), -lift - (o.tobu || 0)); g.rotate(o.tobu ? Math.sin(t * 1.3) * 0.16 : -0.05 * (o.h || 0));
    g.fillStyle = '#f3dfb4'; g.beginPath(); g.ellipse(0, WARE, WHABA, 7, 0, 0, 6.3); g.fill();
    g.save(); g.beginPath(); g.rect(-90, -110, 180, 110 + WARE); g.clip(); mimi(g, e, p); karada(g, e, p); g.restore(); kao(g, e, o.k, t, p); g.restore();
    g.restore();
  }
  HZ.asobiMono.pan = function (C) {
    var K = (C.D || {})['商店街_パン'] || {}, LP = K['パン'] || [{ n: 'くまパン', e: 'kuma' }], NK = K['中身'] || [{ e: 'cream', 文: 'なかは クリーム!' }], RS = K['結果'] || {}, S = KIT.hiraku({ dai: K['題'] || 'パンを やく', tojita: C.tojita }), fb = KIT.fubuki();
    var dan = 'yaku', p = 0, ir = 0, ko = 0, dasuT = 0, ht = 0, bk = LP[0], nk = NK[0], kind = '', hito = '', deka = false, brick = null, wa = KIT.washi('#f6ecd6'), pat = null, last = -1, lastN = -1, okuriN = -1;
    function bunrui(q) { return q < 0.4 ? 'しろ' : (q <= 0.75 ? 'ちょうど' : 'こい'); }
    function tsugi(L, mae) { var n = Math.floor(Math.random() * L.length); return L.length > 1 && n === mae ? (n + 1) % L.length : n; }
    function hajime() {
      last = tsugi(LP, last); bk = LP[last]; lastN = okuriN >= 0 ? okuriN : tsugi(NK, lastN); okuriN = -1; nk = NK[lastN]; deka = Math.random() < 0.22;
      dan = 'yaku'; p = 0; ir = 0; ko = 0; dasuT = 0; ht = 0; kind = ''; S.daiKaeru(K['題'] || 'パンを やく'); S.iu(K['ひとこと'] || 'いい色に なったら トン');
      S.botan([{ t: K['ボタン'] || 'とり出す', f: tori, omo: true, id: 'panTori' }]);
    }
    function tori() {
      if (dan !== 'yaku' || ir < 1) return; dan = 'dasu'; dasuT = 0; kind = bunrui(p); hito = deka && kind !== 'しろ' ? (K['でか'] || 'ふくらみすぎた!') : KIT.erabu(RS[kind] || ['やけました']);
      S.botan([]); S.iu(hito); C.sumi(); if (kind === 'ちょうど') fb.dasu(S.w / 2, S.h * 0.45, 40);
    }
    function akeru() { if (dan !== 'mae') return; dan = 'pakat'; ht = 0; S.botan([]); S.iu(''); }
    function owari() { dan = 'owari'; S.iu(nk['文'] || ''); if (nk.e !== 'kara') fb.dasu(S.w / 2, S.h * 0.42, 34); S.botan([{ t: 'もう1つ やく', f: hajime, omo: true, id: 'panMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'panToji' }]); }
    S.on('down', function () { if (dan === 'mae') akeru(); else tori(); });
    S.on('key', function (e) { if (e.key === ' ' && !(e.target && e.target.tagName === 'BUTTON')) { if (dan === 'mae') akeru(); else tori(); } });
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
      var bs = Math.min(ww / 150, wh / 175), fk = KIT.ease(p / 0.55), pr = Math.sin(t * 6) * 0.018 * (1 - fk) + Math.sin(t * 15) * 0.012 * fk, big = 0.72 + 0.26 * fk + (deka ? 0.3 * KIT.ease((p - 0.45) / 0.25) : 0), sy = 0.6 + 0.4 * fk;
      var kk = p < 0.22 ? 'nemu' : p < 0.45 ? 'pachi' : p < 0.76 ? 'niko' : 'oo', bx = w / 2, by = wy + wh - 40 - 38 * bs * big * sy, a = KIT.ease(ir * 1.4);
      g.globalAlpha = Math.max(0, a); pan(g, bk.e, bx, by + (1 - KIT.ease(ir)) * 30, bs * big, p, { k: kk, sx: 1 + pr, sy: sy * (1 - pr) }, t); g.globalAlpha = 1;
      if (p < 0.22 && ir >= 1) for (i = 0; i < 2; i++) { var zt = (t * 0.6 + i * 0.5) % 1; g.globalAlpha = 1 - zt; KIT.ji(g, 'z', bx + 46 * bs + zt * 14, by - 34 * bs - zt * 30, 16 + i * 5, '#fff2cf'); g.globalAlpha = 1; }
      if (p > 0.76) for (i = 0; i < 2; i++) { var at = (t * 1.3 + i * 0.5) % 1; KIT.maru(g, bx + (i ? 1 : -1) * 44 * bs * big, by - 26 * bs + at * 26, 4, 'rgba(150,215,250,' + (0.95 - at * 0.8) + ')', 6); }
      g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(wx + 14, wy + wh); g.lineTo(wx + 14, wy + arch); g.lineTo(wx + 44, wy + 20); g.lineTo(wx + 44, wy + wh); g.fill(); g.restore();
      g.strokeStyle = '#2a2a2e'; g.lineWidth = 8; madoPath(); g.stroke(); g.strokeStyle = '#6a6a72'; g.lineWidth = 2; g.stroke();
    }
    function teburuE(g, w, h, dt, t) {
      kabe(g, w, h); var cy = h * 0.54, s = Math.min(2.3, w * 0.66 / 118) * (deka && kind !== 'しろ' ? 1.18 : 1), u = KIT.ease(dasuT / 0.6), i, hk = 0, tb = 0, kk = kind === 'しろ' ? 'nemu' : kind === 'こい' ? 'san' : 'niko';
      if (dan === 'pakat' || dan === 'owari') { var q = Math.min(1, ht / 0.55); hk = q < 1 ? 1 - Math.pow(1 - q, 3) + Math.sin(q * Math.PI) * 0.16 : 1; if (kk !== 'san') kk = ht < 0.9 ? 'oo' : 'niko'; if (nk.e === 'kara' && ht > 0.5) tb = Math.min(h / s, (ht - 0.5) * 34); }
      KIT.kumo(g, w * 0.22, h * 0.17, w * 0.5, 'rgba(216,167,64,.2)');
      mokume(g, 0, cy + 24 * s, w, h - cy - 24 * s, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, cy + 24 * s, w, 3);
      sara(g, w / 2, cy + 38 * s, w * 0.4);
      for (i = 0; i < 3; i++) { var sx = w / 2 - 40 + i * 40, ph = t * 2 + i; g.strokeStyle = 'rgba(255,255,255,' + (0.6 * u) + ')'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(sx, cy - 62 * s); g.bezierCurveTo(sx + 8 * Math.sin(ph), cy - 72 * s, sx - 8 * Math.sin(ph), cy - 82 * s, sx + 5 * Math.sin(ph + 1), cy - 94 * s); g.stroke(); }
      var pn = Math.sin(Math.min(1, dasuT / 0.7) * Math.PI) * 0.12; g.globalAlpha = u; pan(g, bk.e, w / 2, cy + (1 - u) * 18, s * (0.85 + 0.15 * u), p, { k: kk, h: hk, n: nk.e, tobu: tb, sx: 1 + pn, sy: 1 - pn, kage: false }, t); g.globalAlpha = 1;
      KIT.ji(g, bk.n, w / 2, cy + 38 * s + w * 0.12 + 30, 26, IRO.sumi, { f: KIT.MIN, haba: w * 0.8 });
      fb.kaku(g, dt);
    }
    S.mawasu(function (g, w, h, dt, t) {
      if (dan === 'yaku') {
        ir = Math.min(1, ir + dt / 0.6); if (ir >= 1) { p = Math.min(1, p + dt / 8); if (p >= 1) { ko += dt; if (ko > 1.2) tori(); } }
      } else {
        dasuT += dt; if (dan === 'dasu' && dasuT > 0.9) { dan = 'mae'; S.botan([{ t: K['あける'] || 'ぱかっと あける', f: akeru, omo: true, id: 'panAkeru' }]); }
        if (dan === 'pakat' || dan === 'owari') { ht += dt; if (dan === 'pakat' && ht > 0.7) owari(); }
      }
      if (dan === 'yaku') ovenE(g, w, h, dt, t); else teburuE(g, w, h, dt, t);
    });
    S.test = {
      dan: function () { return dan; }, p: function () { return p; }, pan: function () { return bk.n; }, kind: function () { return kind; }, naka: function () { return nk.e; },
      setP: function (v) { p = v; ir = 1; }, tori: tori, akeru: akeru, kimeru: function (i, n, d) { bk = LP[i]; if (n != null) { nk = NK[n]; lastN = n; } if (d != null) deka = d; },
      seikou: function () { hajime(); S.test.setP(0.55); S.test.tori(); var i; for (i = 0; i < 70; i++) S._loop1(1 / 60); akeru(); for (i = 0; i < 80; i++) S._loop1(1 / 60); return dan + ':' + kind; },
      zenbu: function () { return S.test.seikou(); }
    };
    hajime();
  };
})();
