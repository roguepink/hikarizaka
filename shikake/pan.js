(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var IRO = KIT.IRO;
  function rr(g, x, y, w, h, r, fill) { KIT.kaku(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); }
  function lg(g, x0, y0, x1, y1, st) { var q = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < st.length; i += 2) q.addColorStop(st[i], st[i + 1]); return q; }
  var CS = [[0, [246, 230, 196]], [0.3, [236, 203, 140]], [0.5, [226, 168, 80]], [0.62, [207, 133, 48]], [0.74, [176, 102, 34]], [0.88, [96, 54, 22]], [1, [40, 24, 12]]];
  function iro(p, k) {
    p = KIT.cl(p, 0, 1); k = k == null ? 1 : k; var i, a, b, u;
    for (i = 1; i < CS.length; i++) if (p <= CS[i][0]) { a = CS[i - 1]; b = CS[i]; u = (p - a[0]) / (b[0] - a[0]); break; }
    if (!a) { a = CS[CS.length - 2]; b = CS[CS.length - 1]; u = 1; }
    var c = [0, 1, 2].map(function (j) { return Math.max(0, Math.min(255, Math.round((a[1][j] + (b[1][j] - a[1][j]) * u) * k))); }); return 'rgb(' + c.join(',') + ')';
  }
  function ji(g, s, x, y, px, col, o) { KIT.ji(g, s, x, y, px, col, o); }
  function maki(g, s, x, y, n, px, col, lh) { var L = [], i = 0, W = String(s).split(' '), ima = ''; for (i = 0; i < W.length; i++) { if (ima && (ima + ' ' + W[i]).length > n) { L.push(ima); ima = W[i]; } else ima = ima ? ima + ' ' + W[i] : W[i]; } if (ima) L.push(ima); for (i = 0; i < L.length; i++) ji(g, L[i], x, y + i * (lh || px * 1.3), px, col); return L.length; }
  function pan(g, e, x, y, s, p) {
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = 'rgba(40,20,5,.25)'; g.beginPath(); g.ellipse(0, 26, 54, 8, 0, 0, 6.3); g.fill();
    var c = iro(p), d = iro(p, 0.68), i;
    if (e === 'shoku') {
      g.fillStyle = lg(g, 0, -30, 0, 28, [0, c, 1, d]); KIT.kaku(g, -42, -8, 84, 36, 6); g.fill();
      KIT.maru(g, -22, -10, 24, lg(g, 0, -34, 0, 10, [0, iro(p, 1.05), 1, c]), 22); KIT.maru(g, 22, -10, 24, lg(g, 0, -34, 0, 10, [0, iro(p, 1.05), 1, c]), 22);
      g.fillStyle = c; g.fillRect(-46, -10, 92, 8);
      KIT.kaku(g, -42, -8, 84, 36, 6); g.strokeStyle = 'rgba(60,30,10,.25)'; g.lineWidth = 2; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.arc(-22, -10, 17, 3.6, 4.6); g.stroke();
    } else {
      g.fillStyle = lg(g, 0, -34, 0, 28, [0, iro(p, 1.06), 0.55, c, 1, d]); g.beginPath(); g.ellipse(0, 2, 52, 31, 0, 0, 6.3); g.fill();
      if (e === 'melon') {
        g.save(); g.beginPath(); g.ellipse(0, 2, 52, 31, 0, 0, 6.3); g.clip(); g.strokeStyle = 'rgba(255,240,170,' + (0.45 - Math.min(0.3, p * 0.3)) + ')'; g.lineWidth = 2.6;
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
    var K = (C.D || {})['商店街_パン'] || {}, LP = K['パン'] || [], V = K['ひとこと'] || {}, S = KIT.hiraku({ dai: K['題'] || 'パンを やく', tojita: C.tojita }), fb = KIT.fubuki();
    var dan = 'yaku', k = 0, p = 0, ir = 0, T0 = 0, ko = 0, R = [], dasu = 0, nuke = null, brick = null, wa = KIT.washi('#f6ecd6'), pat = null, kekkaNo = [];
    function bunrui(q) { return q < 0.5 ? 'なま' : (q <= 0.74 ? 'ちょうど' : 'こげ'); }
    function hajime() { dan = 'yaku'; k = 0; R = []; kekkaNo = []; hajimeK(); }
    function hajimeK() {
      dan = 'yaku'; p = 0; ir = 0; ko = 0; dasu = 0; nuke = null; S.daiKaeru((K['題'] || 'パンを やく') + ' ' + (k + 1) + '/3');
      var b = LP[k] || { n: 'パン', e: 'an', はや: 1 };
      S.iu(b.n + (b['はや'] > 1.1 ? ' は はやく やけます' : (b['はや'] < 0.9 ? ' は ゆっくり やけます' : ' を いれました')));
      botanY(false);
    }
    function botanY(on) { S.botan([{ t: 'とり出す', f: tori, omo: true, id: 'panTori' }]); var b = S.shita.querySelector('#panTori'); if (b) b.disabled = !on; }
    function tori() {
      if (dan !== 'yaku' || ir < 1) return; dan = 'dasu'; dasu = 0; var c = bunrui(p); nuke = { p: p, c: c, n: (LP[k] || {}).n || 'パン', e: (LP[k] || {}).e || 'an', hi: KIT.erabu(V[c] || ['やけました']) };
      S.botan([]); S.iu(nuke.hi);
    }
    function owariK() {
      R.push(nuke); k++; var ow = k >= 3; dan = 'ato';
      S.botan([{ t: ow ? 'けっかを みる' : 'つぎの パンを やく', f: ow ? kekka : hajimeK, omo: true, id: 'panTsugi' }]);
    }
    function kekka() {
      dan = 'kekka'; var ok = 0, i; for (i = 0; i < R.length; i++) if (R[i].c === 'ちょうど') ok++; kekkaNo = R.map(function (r) { return r.hi; });
      C.sumi(); S.daiKaeru('やきたて!'); S.iu(ok === 3 ? (K['ぜんぶ'] || 'ぜんぶ ちょうど!') : (K['ふつう'] || 'パンが やけました'));
      if (ok === 3) fb.dasu(S.w / 2, S.h * 0.45, 56);
      S.botan([{ t: 'もう一度 やく', f: hajime, omo: true, id: 'panMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'panToji' }]);
    }
    function renga(g, w, h) {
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
    function sara(g, x, y, r) { g.fillStyle = 'rgba(60,30,10,.28)'; g.beginPath(); g.ellipse(x, y + 4, r, r * 0.26, 0, 0, 6.3); g.fill(); g.fillStyle = '#fbf6ea'; g.beginPath(); g.ellipse(x, y, r, r * 0.24, 0, 0, 6.3); g.fill(); g.strokeStyle = '#d8a740'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#efe6d2'; g.beginPath(); g.ellipse(x, y, r * 0.72, r * 0.16, 0, 0, 6.3); g.fill(); }
    function yakuE(g, w, h, dt, t) {
      kabe(g, w, h); renga(g, w, h);
      var oy = 138, ob = Math.min(h * 0.56, oy + 260), ox = w * 0.06, ow = w * 0.88, ww = w * 0.56, wx = w / 2 - ww / 2, wy = oy + 34, wh = ob - wy - 26, i;
      if (dan === 'yaku') { var was = ir; ir = Math.min(1, ir + dt / 0.9); if (was < 1 && ir >= 1) { var tb = S.shita.querySelector('#panTori'); if (tb) tb.disabled = false; } var b = LP[k] || { はや: 1 }; if (ir >= 1) { p += dt * (b['はや'] || 1) / 6.2; if (p >= 1) { p = 1; ko += dt; if (ko > 1.6) tori(); } } }
      g.save(); g.shadowColor = 'rgba(40,15,5,.4)'; g.shadowBlur = 14; g.shadowOffsetY = 4; g.beginPath(); g.moveTo(ox, ob); g.lineTo(ox, oy + 60); g.quadraticCurveTo(ox, oy, ox + 60, oy); g.lineTo(ox + ow - 60, oy); g.quadraticCurveTo(ox + ow, oy, ox + ow, oy + 60); g.lineTo(ox + ow, ob); g.closePath(); g.fillStyle = brick; g.fill(); g.restore();
      g.strokeStyle = '#3a1c12'; g.lineWidth = 4; g.stroke(); rr(g, ox - 6, ob - 4, ow + 12, 14, 4, '#4a3a30');
      var tt = 0.5; g.save(); g.beginPath(); g.moveTo(wx, wy + wh); g.lineTo(wx, wy + ww / 2); g.arc(w / 2, wy + ww / 2, ww / 2, Math.PI, 0); g.lineTo(wx + ww, wy + wh); g.closePath(); g.clip();
      g.fillStyle = lg(g, 0, wy, 0, wy + wh, [0, '#2a120a', 0.6, '#5a2410', 1, '#c4531a']); g.fillRect(wx, wy, ww, wh);
      for (i = 0; i < 7; i++) { var fx = wx + ww * (0.1 + i * 0.13), fh = 22 + Math.sin(t * 7 + i * 1.7) * 7 + (i % 2) * 6; g.fillStyle = i % 2 ? 'rgba(255,170,50,.8)' : 'rgba(255,110,30,.75)'; g.beginPath(); g.moveTo(fx - 9, wy + wh); g.quadraticCurveTo(fx - 4, wy + wh - fh * 0.6, fx + Math.sin(t * 5 + i) * 3, wy + wh - fh); g.quadraticCurveTo(fx + 5, wy + wh - fh * 0.6, fx + 9, wy + wh); g.fill(); }
      rr(g, wx, wy + wh - 40, ww, 8, 2, '#3a3a3e'); rr(g, wx, wy + wh - 40, ww, 2, 0, '#6a6a70');
      var bs = Math.min(ww / 130, wh / 120) * 1.0, bx = w / 2, by = wy + wh - 40 - 30 * bs - 4;
      var bk = LP[k] || { e: 'an' };
      if (dan === 'yaku' || dan === 'dasu') {
        var ox2 = 0, oy2 = 0, a = 1;
        if (dan === 'yaku') { oy2 = (1 - KIT.ease(ir)) * 30; a = KIT.ease(ir * 1.4); } else { dasu += dt; if (dasu > 0.9) { owariK(); } }
        if (dan === 'dasu' && nuke) { var u = KIT.ease(dasu / 0.7); oy2 = u * 0; a = 1 - u; }
        g.globalAlpha = Math.max(0, a); pan(g, bk.e, bx + ox2, by + oy2, bs, dan === 'dasu' && nuke ? nuke.p : p); g.globalAlpha = 1;
      }
      g.restore(); g.save(); g.beginPath(); g.moveTo(wx, wy + wh); g.lineTo(wx, wy + ww / 2); g.arc(w / 2, wy + ww / 2, ww / 2, Math.PI, 0); g.lineTo(wx + ww, wy + wh); g.closePath(); g.clip();
      g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(wx + 14, wy + wh); g.lineTo(wx + 14, wy + ww / 2); g.lineTo(wx + 44, wy + 20); g.lineTo(wx + 44, wy + wh); g.fill(); g.restore();
      g.strokeStyle = '#2a2a2e'; g.lineWidth = 8; g.beginPath(); g.moveTo(wx, wy + wh); g.lineTo(wx, wy + ww / 2); g.arc(w / 2, wy + ww / 2, ww / 2, Math.PI, 0); g.lineTo(wx + ww, wy + wh); g.stroke(); g.strokeStyle = '#6a6a72'; g.lineWidth = 2; g.stroke();
      var my = ob + 26; KIT.maru(g, w * 0.5 - 70, my, 13, iro(0.6)); g.strokeStyle = '#7a5534'; g.lineWidth = 2; g.beginPath(); g.arc(w * 0.5 - 70, my, 13, 0, 6.3); g.stroke(); ji(g, 'めやす:きつね色', w * 0.5 + 18, my, 17, IRO.sumi, { haba: w * 0.5 });
      var sy = ob + 62, sh = h - 100 - sy; if (sh > 40) { mokume(g, 0, sy + sh * 0.35, w, sh * 0.65, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, sy + sh * 0.35, w, 2); for (i = 0; i < 3; i++) { var px = w * (0.2 + i * 0.3), py = sy + sh * 0.7; sara(g, px, py, w * 0.12); var rs = R[i]; if (rs) pan(g, rs.e, px, py - 22 * 0.6, 0.62 * Math.min(1, w / 390), rs.p); else ji(g, String(i + 1), px, py, 18, 'rgba(120,80,40,.5)'); } }
      if (dan === 'dasu' && nuke) {   }
      fb.kaku(g, dt);
    }
    function kekkaE(g, w, h, dt, t) {
      kabe(g, w, h); var cy = h * 0.42, i, s = Math.min(1.15, w / 340);
      KIT.kumo(g, w * 0.2, h * 0.16, w * 0.5, 'rgba(216,167,64,.2)');
      mokume(g, 0, cy + 36 * s, w, h - cy, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, cy + 36 * s, w, 3);
      for (i = 0; i < 3; i++) {
        var px = w * (0.18 + i * 0.32), r = R[i]; if (!r) continue; sara(g, px, cy + 40 * s, w * 0.14); pan(g, r.e, px, cy + 14 * s, 0.82 * s, r.p);
        if (r.c === 'ちょうど') { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3; g.lineCap = 'round'; for (var j = 0; j < 3; j++) { var sx = px - 14 + j * 14, ph = t * 2 + j + i; g.beginPath(); g.moveTo(sx, cy - 24 * s); g.bezierCurveTo(sx + 6 * Math.sin(ph), cy - 42 * s, sx - 6 * Math.sin(ph), cy - 56 * s, sx + 4 * Math.sin(ph + 1), cy - 76 * s); g.stroke(); } }
        ji(g, r.n, px, cy + 72 * s, 17, IRO.sumi, { haba: w * 0.3 }); ji(g, r.c === 'ちょうど' ? '◎ ちょうど' : (r.c === 'なま' ? '△ なまやけ' : '▲ こげた'), px, cy + 98 * s, 16, r.c === 'ちょうど' ? '#c23a2a' : IRO.kon, { haba: w * 0.3 });
        maki(g, kekkaNo[i] || '', px, cy + 128 * s, 7, 16, '#5d4c40', 21);
      }
      fb.kaku(g, dt);
    }
    S.mawasu(function (g, w, h, dt, t) { if (dan === 'kekka') kekkaE(g, w, h, dt, t); else yakuE(g, w, h, dt, t); });
    S.test = {
      dan: function () { return dan; }, p: function () { return p; }, ban: function () { return k; }, setP: function (v) { p = v; ir = 1; var b = S.shita.querySelector('#panTori'); if (b) b.disabled = false; },
      tori: tori, tsugi: function () { if (dan === 'ato') { var b = S.shita.querySelector('#panTsugi'); if (b) b.click(); } },
      hatsuiku: function () { return R.map(function (r) { return r.c; }); },
      seikou: function () { hajime(); for (var i = 0; i < 3; i++) { S.test.setP(0.62); S.test.tori(); S._loop1(1.0); if (dan === 'ato') S.test.tsugi(); } return dan; }
    };
    hajime();
  };
})();
