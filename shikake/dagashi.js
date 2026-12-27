(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var IRO = KIT.IRO;
  function rr(g, x, y, w, h, r, fill) { KIT.kaku(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); }
  function lg(g, x0, y0, x1, y1, st) { var q = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < st.length; i += 2) q.addColorStop(st[i], st[i + 1]); return q; }
  function hash(n) { return n * 9301 % 233 / 233; }
  function oka(g, e) {
    var i, a;
    if (e === 'fugashi') {
      g.save(); g.rotate(-0.5); rr(g, -27, -8, 54, 16, 8, lg(g, 0, -8, 0, 8, [0, '#c98a50', 1, '#7a4a24'])); g.fillStyle = 'rgba(255,255,255,.55)';
      for (i = 0; i < 9; i++) { g.beginPath(); g.arc(-22 + i * 5.5, (i % 3 - 1) * 3.4, 1.3, 0, 6.3); g.fill(); } g.fillStyle = 'rgba(255,230,190,.5)'; KIT.kaku(g, -22, -6, 40, 3, 1.5); g.fill(); g.restore();
    } else if (e === 'ame') {
      g.fillStyle = 'rgba(255,244,214,.95)'; g.beginPath(); g.moveTo(-12, 0); g.lineTo(-27, -11); g.lineTo(-24, 0); g.lineTo(-27, 11); g.closePath(); g.fill(); g.beginPath(); g.moveTo(12, 0); g.lineTo(27, -11); g.lineTo(24, 0); g.lineTo(27, 11); g.closePath(); g.fill();
      KIT.maru(g, 0, 0, 15, '#d9362e'); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, 8, 0.4, 4.2); g.stroke(); KIT.maru(g, -6, -7, 3.6, 'rgba(255,255,255,.75)');
    } else if (e === 'kinako') {
      rr(g, -24, -11, 40, 22, 5, '#f3e3b8'); rr(g, -24, -3, 40, 7, 0, '#b37a3f'); rr(g, 15, -5, 12, 10, 3, '#d9b27a'); g.fillStyle = 'rgba(160,110,60,.55)'; for (i = 0; i < 10; i++) { g.beginPath(); g.arc(-20 + i * 4, (hash(i) - 0.5) * 16, 1.2, 0, 6.3); g.fill(); } g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-22, -10, 36, 2);
    } else if (e === 'ramune') {
      rr(g, -12, -22, 24, 44, 7, 'rgba(190,228,244,.95)'); for (i = 0; i < 4; i++) KIT.maru(g, (i % 2 ? 4 : -4), -15 + i * 6, 5, i % 2 ? '#fff' : '#e9f6fb'); rr(g, -12, 0, 24, 14, 0, '#fbf6ea'); KIT.maru(g, 0, 7, 4.5, '#3d8fc7'); rr(g, -13, -27, 26, 9, 4, '#3d8fc7'); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-9, -16, 3, 28);
    } else if (e === 'sensei') {
      KIT.maru(g, 0, 0, 24, '#c98f4c'); KIT.maru(g, 0, 0, 21, '#e0b676'); g.strokeStyle = '#8b4a22'; g.lineWidth = 3.2; g.lineCap = 'round'; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-14, -9 + i * 9); g.quadraticCurveTo(0, -15 + i * 9, 14, -9 + i * 9); g.stroke(); } g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 19, 3.6, 4.6); g.stroke();
    } else if (e === 'choco') {
      rr(g, -17, -15, 34, 30, 4, lg(g, 0, -15, 0, 15, [0, '#7a4a2a', 1, '#4a2616'])); g.strokeStyle = 'rgba(255,220,180,.25)'; g.lineWidth = 1.4; for (i = 1; i < 3; i++) { g.beginPath(); g.moveTo(-17 + i * 11.3, -14); g.lineTo(-17 + i * 11.3, 14); g.stroke(); g.beginPath(); g.moveTo(-16, -15 + i * 10); g.lineTo(16, -15 + i * 10); g.stroke(); }
      rr(g, -17, -15, 15, 30, 4, lg(g, -17, 0, -2, 0, [0, '#f2d58a', 1, '#d8a740'])); g.fillStyle = '#d8a740'; g.beginPath(); g.moveTo(-17, -6); g.lineTo(-27, -11); g.lineTo(-27, 11); g.lineTo(-17, 6); g.fill();
    } else if (e === 'anzu') {
      g.strokeStyle = '#a9743a'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 10); g.lineTo(0, 27); g.stroke(); KIT.maru(g, 0, -5, 20, '#e8812a'); KIT.maru(g, 0, -5, 16.5, '#f6a847'); KIT.maru(g, -6, -11, 5, 'rgba(255,255,255,.55)'); g.strokeStyle = 'rgba(160,70,10,.5)'; g.lineWidth = 1.5; g.beginPath(); g.arc(1, -4, 9, 0.6, 3.6); g.stroke();
    } else if (e === 'konpei') {
      g.fillStyle = '#efe0bd'; g.beginPath(); g.moveTo(-18, -4); g.lineTo(18, -4); g.lineTo(14, 25); g.lineTo(-14, 25); g.closePath(); g.fill(); g.fillStyle = '#d9c79a'; for (i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-18 + i * 6, -4); g.lineTo(-15 + i * 6, -8); g.lineTo(-12 + i * 6, -4); g.fill(); } KIT.ji(g, '星', 0, 12, 14, '#c23a2a', { f: KIT.MIN });
      for (i = 0; i < 8; i++) { a = i / 8 * 6.28; KIT.maru(g, Math.cos(a) * 11, -15 + Math.sin(a) * 11, 4, i % 2 ? '#f48fb1' : '#8fd0f4'); } KIT.maru(g, 0, -15, 9, '#fbe4ee');
    } else if (e === 'jelly') {
      g.fillStyle = 'rgba(240,248,252,.85)'; g.beginPath(); g.moveTo(-19, -14); g.lineTo(19, -14); g.lineTo(14, 22); g.lineTo(-14, 22); g.closePath(); g.fill(); g.fillStyle = lg(g, 0, -4, 0, 22, [0, '#ffb04a', 1, '#f0762a']); g.beginPath(); g.moveTo(-18, -5); g.lineTo(18, -5); g.lineTo(14, 22); g.lineTo(-14, 22); g.closePath(); g.fill(); KIT.maru(g, 0, -5, 18, '#ffc872', 4.5); KIT.maru(g, -7, -6, 4, 'rgba(255,255,255,.7)', 1.8); g.strokeStyle = 'rgba(120,140,150,.7)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-19, -14); g.lineTo(-14, 22); g.lineTo(14, 22); g.lineTo(19, -14); g.stroke(); rr(g, -21, -17, 42, 5, 2, '#d8a740');
    } else {
      for (i = 0; i < 4; i++) { g.save(); g.translate(-12 + i * 8, -14); g.rotate(-0.35 + i * 0.22); rr(g, -3.5, -14, 7, 24, 3, i % 2 ? '#7a4a24' : '#935a2c'); g.restore(); }
      rr(g, -19, -10, 38, 36, 4, lg(g, 0, -10, 0, 26, [0, '#d8b27a', 1, '#b98a4e'])); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(-19, -10, 38, 6); g.fillStyle = '#c23a2a'; g.fillRect(-19, -2, 38, 5); KIT.maru(g, 0, 0.5, 5, '#c23a2a'); KIT.ji(g, '菓', 0, 15, 14, '#7a4a24', { f: KIT.MIN });
    }
  }
  function coin(g, x, y, r) {
    KIT.maru(g, x, y, r, lg(g, x - r, y - r, x + r, y + r, [0, '#e3a064', 1, '#9a5a2c'])); KIT.maru(g, x, y, r * 0.82, '#c47a40'); g.strokeStyle = 'rgba(255,230,190,.65)'; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, r * 0.86, 3.5, 5.2); g.stroke(); KIT.ji(g, '10', x, y + 1, r * 0.85, '#6e3a18', { w: '800' });
  }
  function obaa(g, cx, by, s, t, warai) {
    var skin = '#f1c9a5', ph = by - 120 * s;
    rr(g, cx - 56 * s, ph + 6 * s, 112 * s, 130 * s, 26 * s, '#b9778a'); rr(g, cx - 38 * s, ph + 34 * s, 76 * s, 110 * s, 14 * s, '#fff8ea'); rr(g, cx - 38 * s, ph + 34 * s, 76 * s, 14 * s, 6 * s, '#e9a0a8');
    KIT.maru(g, cx, ph + 4 * s, 14 * s, skin, 8 * s);
    KIT.maru(g, cx, ph - 62 * s, 17 * s, '#f1efec'); KIT.maru(g, cx, ph - 20 * s, 42 * s, '#f1efec', 40 * s);
    KIT.maru(g, cx, ph - 12 * s, 36 * s, skin, 38 * s); KIT.maru(g, cx, ph - 38 * s, 38 * s, '#f1efec', 14 * s);
    g.strokeStyle = '#d6d2cc'; g.lineWidth = 2 * s; g.beginPath(); g.arc(cx, ph - 62 * s, 17 * s, 0.3, 2.8); g.stroke();
    KIT.maru(g, cx - 22 * s, ph + 2 * s, 7 * s, 'rgba(240,130,120,.4)', 5 * s); KIT.maru(g, cx + 22 * s, ph + 2 * s, 7 * s, 'rgba(240,130,120,.4)', 5 * s);
    g.strokeStyle = '#4a3328'; g.lineWidth = 2.6 * s; g.lineCap = 'round'; var ey = ph - 8 * s; g.beginPath(); g.arc(cx - 15 * s, ey + 3 * s, 6 * s, 3.4, 6.0); g.stroke(); g.beginPath(); g.arc(cx + 15 * s, ey + 3 * s, 6 * s, 3.4, 6.0); g.stroke();
    g.strokeStyle = '#7a5534'; g.lineWidth = 2 * s; g.beginPath(); g.arc(cx - 15 * s, ey, 12 * s, 0, 6.3); g.stroke(); g.beginPath(); g.arc(cx + 15 * s, ey, 12 * s, 0, 6.3); g.stroke(); g.beginPath(); g.moveTo(cx - 3 * s, ey); g.lineTo(cx + 3 * s, ey); g.stroke();
    g.strokeStyle = '#a24a3a'; g.lineWidth = 2.8 * s; g.beginPath(); g.arc(cx, ph + 10 * s, (warai ? 11 : 8) * s, 0.2, 2.9); g.stroke();
    for (var d = -1; d <= 1; d += 2) { g.strokeStyle = '#b9778a'; g.lineWidth = 22 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx + d * 52 * s, ph + 40 * s); g.quadraticCurveTo(cx + d * 62 * s, ph + 100 * s, cx + d * 36 * s, by + 4 * s); g.stroke(); KIT.maru(g, cx + d * 34 * s, by + 4 * s, 12 * s, skin, 10 * s); }
  }
  function neko(g, x, y, s, t) {
    var d, a = Math.sin(t * 2.2) * 0.12; g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineCap = 'round';
    g.strokeStyle = '#e8a04c'; g.lineWidth = 9; g.beginPath(); g.moveTo(14, 104); g.quadraticCurveTo(40 + Math.sin(t * 5) * 8, 112, 38 + Math.sin(t * 5) * 10, 84); g.stroke();
    KIT.maru(g, 0, 78, 22, '#e8a04c', 34); KIT.maru(g, 0, 84, 13, '#fff4de', 24); KIT.maru(g, -11, 110, 8, '#fff4de', 6); KIT.maru(g, 11, 110, 8, '#fff4de', 6);
    for (d = -1; d <= 1; d += 2) { g.strokeStyle = '#e8a04c'; g.lineWidth = 11; g.beginPath(); g.moveTo(d * 16, 62); g.quadraticCurveTo(d * 40, 34, d * 9, 4); g.stroke(); KIT.maru(g, d * 8, 2, 7.5, '#fff4de'); g.fillStyle = '#e8a04c'; g.beginPath(); g.moveTo(d * 30, 28); g.lineTo(d * 29, 2); g.lineTo(d * 9, 15); g.closePath(); g.fill(); }
    KIT.maru(g, 0, 36, 31, '#f0ad5c', 26); g.strokeStyle = '#c47a2c'; g.lineWidth = 3; for (d = -1; d <= 1; d++) { g.beginPath(); g.moveTo(d * 7, 12); g.lineTo(d * 6, 20); g.stroke(); } KIT.maru(g, 0, 46, 14, '#fff4de', 9);
    for (d = -1; d <= 1; d += 2) { KIT.maru(g, d * 13, 33, 6.4, '#fff'); KIT.maru(g, d * 13, 33, 3.6, '#2b2320'); KIT.maru(g, d * 22, 43, 5, 'rgba(240,120,110,.5)', 3.6); }
    KIT.maru(g, 0, 41, 3, '#c25a4a', 2.2); g.strokeStyle = '#5a3420'; g.lineWidth = 2; g.beginPath(); g.arc(-3, 45, 3, 0.2, 2.9); g.stroke(); g.beginPath(); g.arc(3, 45, 3, 0.2, 2.9); g.stroke(); g.restore();
  }
  HZ.asobiMono.dagashi = function (C) {
    var K = (C.D || {})['商店街_だがし'] || {}, P = K['品'] || [], V = K['ひとこと'] || {}, S = KIT.hiraku({ dai: K['題'] || '30円で お買いもの', tojita: C.tojita }), fb = KIT.fubuki();
    var dan = 'kau', B = [], pop = {}, kaiT = 0, hit = false, prize = null, kekka = '', shown = false, kuji = 'suka', okuri = null;
    var wa = KIT.washi('#f6ecd6'), pat = null;
    function sum() { var s = 0, i; for (i = 0; i < B.length; i++) s += P[B[i]].y; return s; }
    function inB(i) { return B.indexOf(i) >= 0; }
    function lay(w, h) {
      var top = 124, bot = h - 92, av = bot - top, rowH = KIT.cl(av * 0.3, 84, 126), se = top + 2 * rowH, bh = KIT.cl(av * 0.14, 46, 64), by = se + 6, py = by + bh + 8;
      return { top: top, rowH: rowH, by: by, bh: bh, py: py, ph: bot - py, w: w };
    }
    function cell(L, i) { var c = i % 5, r = Math.floor(i / 5); return { x: (c + 0.5) * L.w / 5, y: L.top + r * L.rowH }; }
    function ue() { var r = 30 - sum(); S.iu(!B.length ? (V['はじめ'] || '') : (r === 0 ? (V['ぴったり'] || '') : (V['つづき'] || ''))); }
    function upd() { var b = S.shita.querySelector('#dgKaikei'); if (b) b.disabled = !B.length; }
    function botanKau() { S.botan([{ t: K['会計'] || 'お会計', f: kaikei, omo: true, id: 'dgKaikei' }]); upd(); }
    function hajime() {
      dan = 'kau'; B = []; pop = {}; prize = null; hit = false; kaiT = 0; shown = false; kekka = '';
      S.daiKaeru(K['題'] || '30円で お買いもの'); ue(); botanKau();
    }
    function toggle(i) {
      if (dan !== 'kau' || i < 0 || i >= P.length) return; var k = B.indexOf(i);
      if (k >= 0) B.splice(k, 1); else { if (P[i].y > 30 - sum()) return; B.push(i); pop[i] = 0; }
      ue(); upd();
    }
    function kaikei() {
      var tot = sum(); if (dan !== 'kau' || !B.length) return;
      dan = 'himo'; kaiT = 0; shown = false; C.sumi();
      var rn = Math.random(); kuji = okuri || (rn < 0.3 ? 'atari' : rn < 0.55 ? 'toku' : rn < 0.8 ? 'neko' : 'suka'); hit = kuji === 'atari' || kuji === 'toku';
      prize = hit ? KIT.erabu(K[kuji === 'toku' ? 'とくだい' : 'あたり'] || [{ e: 'ramune', 文: 'あたり!' }]) : null;
      kekka = hit ? prize['文'] : KIT.erabu(K[kuji === 'neko' ? 'ねこ' : 'はずれ'] || ['スカ!']);
      var n = 30 - tot; S.iu(n === 0 ? (K['ぴったり'] || 'ぴったり!') : KIT.erabu(K['のこり'] || ['{n}円 のこった']).replace('{n}', String(n)));
      if (n === 0) fb.dasu(S.w / 2, S.h * 0.4, 46);
      S.botan([]);
    }
    function owari() {
      dan = 'owari'; S.botan([{ t: 'もう一度', f: hajime, omo: true, id: 'dgMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'dgToji' }]);
    }
    S.on('down', function (p) {
      if (dan !== 'kau') return; var L = lay(S.w, S.h), i;
      for (i = 0; i < P.length; i++) { var c = cell(L, i); if (Math.abs(p.x - c.x) < L.w / 10 && p.y >= c.y && p.y < c.y + L.rowH) { toggle(i); return; } }
    });
    function kabe(g, w, h) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); g.fillStyle = pat; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(216,167,64,.13)'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(160,110,60,.10)'; g.lineWidth = 1; for (var x = 0; x < w; x += 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    }
    function mokume(g, x, y, w, h, base, dark) {
      g.fillStyle = lg(g, 0, y, 0, y + h, [0, base, 1, dark]); g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(70,40,15,.16)'; g.lineWidth = 1.2;
      for (var i = 0; i < 5; i++) { var yy = y + h * (0.15 + i * 0.18); g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy - 3, x + w * 0.6, yy + 4, x + w, yy - 1); g.stroke(); }
    }
    function mise(g, w, h, dt, t) {
      var L = lay(w, h), i, c, rest = 30 - sum(), s = Math.min(w / 5 / 60, (L.rowH - 40) / 58);
      for (i = 0; i < 2; i++) { var pt = L.top + (i + 1) * L.rowH - 34; mokume(g, 0, pt, w, 12, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(0, pt, w, 2); g.fillStyle = 'rgba(60,30,10,.28)'; g.fillRect(0, pt + 12, w, 4); }
      for (i = 0; i < P.length; i++) {
        c = cell(L, i); var row = Math.floor(i / 5), pt2 = L.top + (row + 1) * L.rowH - 34, ay = pt2 - 30 * s - 2, sel = inB(i), ng = !sel && P[i].y > rest;
        g.save(); g.translate(c.x, ay); g.scale(s, s); g.globalAlpha = sel ? 0.22 : (ng ? 0.35 : 1); g.fillStyle = 'rgba(60,30,10,.22)'; g.beginPath(); g.ellipse(0, 28, 22, 4, 0, 0, 6.3); g.fill(); oka(g, P[i].e); g.restore();
        if (sel) { g.strokeStyle = 'rgba(120,80,30,.55)'; g.lineWidth = 2; g.setLineDash([5, 4]); KIT.kaku(g, c.x - L.w / 10 + 5, ay - 30 * s, L.w / 5 - 10, 60 * s + 4, 10); g.stroke(); g.setLineDash([]); }
        g.save(); g.globalAlpha = ng ? 0.4 : 1; rr(g, c.x - 24, L.top + (row + 1) * L.rowH - 25, 48, 22, 4, '#fff8ea'); g.strokeStyle = '#d8a740'; g.lineWidth = 1.5; KIT.kaku(g, c.x - 24, L.top + (row + 1) * L.rowH - 25, 48, 22, 4); g.stroke();
        KIT.ji(g, P[i].y + '円', c.x, L.top + (row + 1) * L.rowH - 14, 16, P[i].y >= 30 ? '#c23a2a' : IRO.sumi); g.restore();
      }
      var n = B.length, bw = w * 0.82, bx = w / 2 - bw / 2, ty0 = L.by + L.bh * 0.4, bb = L.by + L.bh - 2, sp = Math.min(60, (w * 0.8) / 4), x0 = w / 2 - sp * (n - 1) / 2, sc = Math.min(0.85, (L.bh - 4) / 58);
      g.fillStyle = '#8e5f2c'; g.beginPath(); g.moveTo(bx + 4, ty0); g.lineTo(bx + bw - 4, ty0); g.lineTo(bx + bw - 14, bb); g.lineTo(bx + 14, bb); g.closePath(); g.fill();
      for (i = 0; i < n; i++) {
        var pp = pop[B[i]] != null ? Math.min(1, pop[B[i]] / 0.25) : 1; if (pop[B[i]] != null) pop[B[i]] += dt;
        g.save(); g.translate(x0 + i * sp, ty0 - 2 - (1 - KIT.ease(pp)) * 14); g.scale(sc, sc); oka(g, P[B[i]].e); g.restore();
      }
      g.fillStyle = lg(g, 0, ty0 + 12, 0, bb, [0, '#c8934f', 1, '#9a6a36']); g.beginPath(); g.moveTo(bx + 2, ty0 + 12); g.lineTo(bx + bw - 2, ty0 + 12); g.lineTo(bx + bw - 14, bb); g.lineTo(bx + 14, bb); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(70,40,15,.28)'; g.lineWidth = 1.4; for (i = 1; i < 4; i++) { var yy = ty0 + 12 + (bb - ty0 - 12) * i / 4; g.beginPath(); g.moveTo(bx + 2 + i, yy); g.lineTo(bx + bw - 2 - i, yy); g.stroke(); }
      rr(g, bx - 2, ty0 + 6, bw + 4, 9, 4, '#7a4c22');
      var pcx = w * 0.27, pcy = L.py + L.ph * 0.52, pw = w * 0.42, ph = Math.min(L.ph * 0.7, 104);
      g.fillStyle = '#e9b88f'; for (i = 0; i < 4; i++) { KIT.kaku(g, pcx - pw / 2 + 6 + i * (pw - 12) / 4, pcy - ph / 2 - ph * 0.3 + (i === 0 || i === 3 ? ph * 0.1 : 0), (pw - 12) / 4 - 6, ph * 0.5, 9); g.fill(); }
      rr(g, pcx - pw / 2, pcy - ph / 2, pw, ph, 20, lg(g, 0, pcy - ph / 2, 0, pcy + ph / 2, [0, '#f3c7a0', 1, '#dca37a']));
      for (i = 0; i < 3; i++) {
        var cx = pcx + (i - 1) * Math.min(46, pw * 0.3), cy = pcy, r = Math.min(20, pw * 0.14, ph * 0.38), used = KIT.cl((30 - rest - i * 10) / 10, 0, 1);
        g.save(); g.globalAlpha = 1 - used * 0.78; coin(g, cx, cy, r); g.restore();
      }
      var tx = w * 0.74;
      KIT.ji(g, 'のこり', tx, L.py + L.ph * 0.26, 18, '#5d4c40');
      KIT.ji(g, rest + '円', tx, L.py + L.ph * 0.62, Math.min(54, w * 0.14, L.ph * 0.5), rest === 0 ? '#c23a2a' : IRO.sumi, { haba: w * 0.4 });
      fb.kaku(g, dt);
    }
    function kaikeiE(g, w, h, dt, t) {
      kabe(g, w, h);
      var cy = h * 0.6, s = Math.min(w / 390, h / 700) * 1.2, n = B.length, i, sx = w * 0.81, sy = 128, hu = KIT.ease((kaiT - 1.0) / 0.5);
      KIT.kumo(g, w * 0.2, h * 0.14, w * 0.5, 'rgba(216,167,64,.2)');
      obaa(g, w / 2, cy, s, t, sum() === 30 || hit);
      mokume(g, 0, cy, w, h - cy, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, cy, w, 3); g.fillStyle = 'rgba(60,30,10,.25)'; g.fillRect(0, cy + 3, w, 6);
      mokume(g, w * 0.66, sy, w * 0.3, 40, '#d4a265', '#a87440'); g.strokeStyle = '#6e4620'; g.lineWidth = 3; g.strokeRect(w * 0.66, sy, w * 0.3, 40); KIT.ji(g, 'ひも くじ', sx, sy + 21, 20, '#c23a2a', { f: KIT.MIN, haba: w * 0.26 });
      var col = (K['ひもの色'] || ['#c23a2a'])[0], ey = sy + 40 + 56 + hu * 36, sw = Math.sin(t * 1.8) * 3 * (1 - hu);
      g.strokeStyle = col; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(sx, sy + 40); g.quadraticCurveTo(sx + sw, sy + 40 + (ey - sy - 40) / 2, sx + sw, ey); g.stroke();
      g.strokeStyle = '#d8a740'; g.lineWidth = 4; g.beginPath(); g.arc(sx + sw, ey + 11, 11, 0, 6.3); g.stroke();
      var sp = Math.min(70, (w - 40) / Math.max(1, n)), x0 = w / 2 - sp * (n - 1) / 2;
      for (i = 0; i < n; i++) { var a = KIT.ease((kaiT - i * 0.08) / 0.4); g.save(); g.translate(x0 + i * sp, cy + 58 - (1 - a) * 40); g.scale(0.95, 0.95); g.globalAlpha = a; oka(g, P[B[i]].e); g.restore(); }
      var u2 = KIT.ease((kaiT - 1.3) / 0.5);
      if (u2 > 0 && kuji === 'neko') neko(g, sx - w * 0.02, ey + 14, Math.min(1.25, w / 330) * (0.5 + 0.5 * u2), t);
      else if (u2 > 0 && kuji === 'toku') {
        var ks = Math.min(5.6, w / 66), b3 = KIT.ease((kaiT - 1.3) / 0.7), pu = 1 + Math.sin(Math.min(1, Math.max(0, kaiT - 2) / 0.5) * Math.PI * 3) * 0.05 * (kaiT < 2.5 ? 1 : 0);
        g.save(); g.translate(sx + (w / 2 - sx) * b3, ey + (h * 0.47 - ey) * b3); g.rotate(Math.sin(t * 2) * 0.05); g.scale(ks * b3 * pu, ks * b3 * pu); KIT.maru(g, 0, 0, 29, 'rgba(214,120,60,.30)'); oka(g, prize['e']); g.restore();
      } else if (u2 > 0) {
        g.save(); g.translate(sx, ey + 70 + (1 - u2) * -10); g.scale(0.4 + u2 * 0.9, 0.4 + u2 * 0.9); g.globalAlpha = u2;
        if (hit) { KIT.maru(g, 0, 0, 38, 'rgba(242,213,138,.55)'); oka(g, prize['e']); } else { g.rotate(-0.12); rr(g, -26, -17, 52, 34, 4, '#fff8ea'); g.strokeStyle = '#22335c'; g.lineWidth = 2; KIT.kaku(g, -26, -17, 52, 34, 4); g.stroke(); KIT.ji(g, 'スカ', 0, 1, 22, IRO.kon, { f: KIT.MIN, w: '900' }); }
        g.restore();
      }
      fb.kaku(g, dt);
    }
    S.mawasu(function (g, w, h, dt, t) {
      if (dan === 'kau') { kabe(g, w, h); mise(g, w, h, dt, t); return; }
      kaiT += dt;
      if (dan === 'himo') {
        if (!shown && kaiT > 1.5) { shown = true; S.iu(kekka); if (hit) fb.dasu(w * 0.8, h * 0.34, 28); }
        if (kaiT > 2.8) owari();
      }
      kaikeiE(g, w, h, dt, t);
    });
    S.test = {
      dan: function () { return dan; }, kazu: function () { return P.length; }, ireru: function (i) { toggle(i); return sum(); }, goukei: function () { return sum(); },
      kaikei: kaikei, kuji: function (k) { okuri = k; }, kaeri: function () { return { B: B.slice(), hit: hit, kekka: kekka }; },
      seikou: function () { hajime(); toggle(0); toggle(1); toggle(5); kaikei(); for (var i = 0; i < 260; i++) S._loop1(1 / 60); return dan; },
      zenbu: function () { return S.test.seikou(); }
    };
    hajime();
  };
})();
