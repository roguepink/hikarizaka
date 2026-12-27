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
  HZ.asobiMono.dagashi = function (C) {
    var K = (C.D || {})['商店街_だがし'] || {}, P = K['品'] || [], S = KIT.hiraku({ dai: K['題'] || '30円で お買いもの', tojita: C.tojita }), fb = KIT.fubuki();
    var okane = C.oboe ? C.oboe('okane') : null, dan = 'kau', B = [], pop = {}, total = 0, kaiT = 0, kuji = null, pulled = -1, pullT = 0, res = null, ohaba = [], gaiya = '', oiT = 0;
    var wa = KIT.washi('#f6ecd6'), pat = null;
    function sum() { var s = 0, i; for (i = 0; i < B.length; i++) s += P[B[i]].y; return s; }
    function inB(i) { return B.indexOf(i) >= 0; }
    function lay(w, h) { var top = 132, bot = h - 92, av = bot - top, shelfH = av * 0.44, bkH = av * 0.24; return { sy: top, rowH: shelfH / 2, by: top + shelfH + 4, bh: bkH, py: top + shelfH + bkH + 8, ph: bot - (top + shelfH + bkH + 8), w: w }; }
    function cell(L, i) { var c = i % 5, r = Math.floor(i / 5); return { x: (c + 0.5) * L.w / 5, y: L.sy + r * L.rowH, r: r, c: c }; }
    function mes() {
      total = sum();
      if (dan !== 'kau') return;
      if (total > 30) S.iu(K['こえた'] || '30円を こえました');
      else if (total === 30) S.iu((K['ぴったり'] || ['ぴったり!'])[0]);
      else S.iu(B.length ? ('あと ' + (30 - total) + '円') : (K['ひとこと'] || ['たなの おかしを タッチ'])[0]);
      botanKau();
    }
    function botanKau() {
      S.botan([{ t: 'お会計', f: kaikei, omo: true, id: 'dgKaikei' }, { t: 'ぜんぶ もどす', f: function () { B = []; mes(); }, id: 'dgClear' }]);
      var a = S.shita.querySelector('#dgKaikei'), b = S.shita.querySelector('#dgClear'); if (a) a.disabled = !(total > 0 && total <= 30); if (b) b.disabled = !B.length;
    }
    function hajime() {
      dan = 'kau'; B = []; pop = {}; kuji = null; pulled = -1; res = null; total = 0; S.daiKaeru(K['題'] || '30円で お買いもの');
      S.iu((typeof okane === 'number' && okane > 0) ? (K['はじめ_おだちん'] || K['はじめ']) : (K['はじめ'] || ''));
      botanKau();
    }
    function toggle(i) {
      if (dan !== 'kau' || i < 0 || i >= P.length) return; var k = B.indexOf(i);
      if (k >= 0) B.splice(k, 1); else { B.push(i); pop[i] = 0; S.iu(P[i].n + ' ' + P[i].y + '円 を かごへ'); total = sum(); if (total <= 30) { botanKau(); return; } }
      mes();
    }
    function kaikei() {
      total = sum(); if (dan !== 'kau' || total <= 0 || total > 30) return;
      dan = 'kaikei'; kaiT = 0; C.sumi();
      var ex = total === 30; gaiya = ex ? KIT.erabu(K['おばあちゃん'] || ['ぴったりだね']) : KIT.erabu(K['おつり'] || ['おつり、どうぞ']); S.iu(gaiya);
      if (ex) { S.botan([{ t: 'ひもくじを ひく', f: kujiHajime, omo: true, id: 'dgKuji' }]); fb.dasu(S.w / 2, S.h * 0.38, 44); }
      else S.botan([{ t: 'もう一度 かう', f: hajime, omo: true, id: 'dgMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'dgToji' }]);
    }
    function kujiHajime() {
      dan = 'kuji'; pulled = -1; pullT = 0; res = null; S.daiKaeru('ひもくじ'); S.iu('ひもを 1本 えらんで ひっぱろう'); S.botan([]);
      var a = [], i, n = 5, hit = 2; for (i = 0; i < n; i++) a.push(i < hit ? 1 : 0); a.sort(function () { return Math.random() - 0.5; }); kuji = a;
    }
    function hiku(i) {
      if (dan !== 'kuji' || pulled >= 0 || !kuji) return; pulled = i; pullT = 0;
      if (kuji[i]) { var A = K['あたり'] || [{ 名: 'おまけ', 文: 'あたり!' }]; res = { ok: true, p: KIT.erabu(A) }; } else res = { ok: false, t: KIT.erabu(K['はずれ'] || ['スカ!']) };
      S.ato(900, function () {
        dan = 'owari'; S.iu(res.ok ? res.p['文'] : res.t); if (res.ok) fb.dasu(S.w / 2, S.h * 0.5, 50);
        S.botan([{ t: 'もう一度 かう', f: hajime, omo: true, id: 'dgMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'dgToji' }]);
      });
    }
    S.on('down', function (p) {
      var w = S.w, h = S.h, L = lay(w, h), i;
      if (dan === 'kau') {
        for (i = 0; i < P.length; i++) { var c = cell(L, i); if (Math.abs(p.x - c.x) < L.w / 10 && p.y >= c.y && p.y < c.y + L.rowH) { toggle(i); return; } }
        if (p.y >= L.by && p.y < L.by + L.bh && B.length) { var sp = Math.min(46, (w * 0.8) / B.length), x0 = w / 2 - sp * (B.length - 1) / 2, k = Math.round((p.x - x0) / sp); if (k >= 0 && k < B.length && Math.abs(p.x - (x0 + k * sp)) < sp / 2 + 4) toggle(B[k]); }
      } else if (dan === 'kuji') {
        for (i = 0; i < 5; i++) { var sx = w * (0.5 + (i - 2) * 0.19); if (Math.abs(p.x - sx) < 32 && p.y > h * 0.39 && p.y < h * 0.39 + h * 0.22 + 40) { hiku(i); return; } }
      }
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
      var L = lay(w, h), i, c, yb;
      for (i = 0; i < 2; i++) {
        yb = L.sy + (i + 1) * L.rowH - 12; mokume(g, 0, yb, w, 12, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(0, yb, w, 2); g.fillStyle = 'rgba(60,30,10,.28)'; g.fillRect(0, yb + 12, w, 5);
      }
      var s = Math.min(L.w / 5 / 62, L.rowH / 100) * 1.0;
      for (i = 0; i < P.length; i++) {
        c = cell(L, i); yb = c.y + L.rowH - 12; var ay = yb - 30 * s - 2;
        g.save(); g.translate(c.x, ay); g.scale(s, s); if (inB(i)) g.globalAlpha = 0.22; g.fillStyle = 'rgba(60,30,10,.22)'; g.beginPath(); g.ellipse(0, 28, 22, 4, 0, 0, 6.3); g.fill(); oka(g, P[i].e); g.restore();
        if (inB(i)) { g.strokeStyle = 'rgba(120,80,30,.55)'; g.lineWidth = 2; g.setLineDash([5, 4]); KIT.kaku(g, c.x - L.w / 10 + 6, c.y + 6, L.w / 5 - 12, L.rowH - 40, 10); g.stroke(); g.setLineDash([]); KIT.ji(g, '✓', c.x, ay, 26, '#3f6b4a'); }
        var tw = 50, ty = yb + 1; g.save(); g.translate(c.x, ty + 6); g.rotate(((i % 3) - 1) * 0.02);
        rr(g, -tw / 2, -2, tw, 22, 4, '#fff8ea'); g.strokeStyle = '#d8a740'; g.lineWidth = 1.5; KIT.kaku(g, -tw / 2, -2, tw, 22, 4); g.stroke();
        KIT.ji(g, P[i].y + '円', 0, 9, 17, P[i].y >= 30 ? '#c23a2a' : IRO.sumi); g.restore();
      }
      var bw = w * 0.82, bx = w / 2 - bw / 2, ty0 = L.by + L.bh * 0.42, bb = L.by + L.bh - 2, n = B.length, sp = Math.min(46, (w * 0.8) / Math.max(1, n));
      g.fillStyle = '#8e5f2c'; g.beginPath(); g.moveTo(bx + 4, ty0); g.lineTo(bx + bw - 4, ty0); g.lineTo(bx + bw - 14, bb); g.lineTo(bx + 14, bb); g.closePath(); g.fill();
      var x0 = w / 2 - sp * (n - 1) / 2;
      for (i = 0; i < n; i++) {
        var pp = pop[B[i]] != null ? Math.min(1, pop[B[i]] / 0.25) : 1; if (pop[B[i]] != null) pop[B[i]] += dt; var sc = (0.72 + (1 - KIT.ease(pp)) * 0.3) * Math.min(1, L.bh / 100 + 0.1);
        g.save(); g.translate(x0 + i * sp, ty0 - 4 - (1 - KIT.ease(pp)) * 14); g.scale(sc, sc); oka(g, P[B[i]].e); g.restore();
      }
      g.fillStyle = lg(g, 0, ty0 + 16, 0, bb, [0, '#c8934f', 1, '#9a6a36']); g.beginPath(); g.moveTo(bx + 2, ty0 + 14); g.lineTo(bx + bw - 2, ty0 + 14); g.lineTo(bx + bw - 14, bb); g.lineTo(bx + 14, bb); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(70,40,15,.28)'; g.lineWidth = 1.6; for (i = 1; i < 6; i++) { var yy = ty0 + 14 + (bb - ty0 - 14) * i / 6; g.beginPath(); g.moveTo(bx + 2 + i, yy); g.lineTo(bx + bw - 2 - i, yy); g.stroke(); }
      for (i = 0; i < 14; i++) { var xx = bx + 14 + (bw - 28) * i / 13; g.beginPath(); g.moveTo(xx, ty0 + 16); g.lineTo(bx + 14 + (bw - 28) * i / 13 * 0.9 + bw * 0.01, bb); g.stroke(); }
      rr(g, bx - 2, ty0 + 8, bw + 4, 10, 5, '#7a4c22'); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(bx + 8, ty0 + 10, bw - 16, 2);
      var pcx = w * 0.27, pcy = L.py + L.ph * 0.52, pw = w * 0.4, ph = Math.min(L.ph * 0.66, 104);
      g.fillStyle = '#e9b88f'; for (i = 0; i < 4; i++) { KIT.kaku(g, pcx - pw / 2 + 6 + i * (pw - 12) / 4, pcy - ph / 2 - 30 + (i === 0 || i === 3 ? 12 : 0), (pw - 12) / 4 - 7, ph * 0.62, 10); g.fill(); }
      KIT.kaku(g, pcx - pw / 2 - 10, pcy - 6, 28, ph * 0.5, 12); g.fill(); rr(g, pcx - pw / 2, pcy - ph / 2, pw, ph, 22, lg(g, 0, pcy - ph / 2, 0, pcy + ph / 2, [0, '#f3c7a0', 1, '#dca37a']));
      g.strokeStyle = 'rgba(160,100,70,.35)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(pcx - pw / 2 + 12, pcy + 6); g.quadraticCurveTo(pcx, pcy - 8, pcx + pw / 2 - 10, pcy + 14); g.stroke();
      for (i = 0; i < 3; i++) {
        var cx = pcx + (i - 1) * Math.min(48, pw * 0.3), cy = pcy - 2, r = Math.min(22, pw * 0.15), used = KIT.cl((total - i * 10) / 10, 0, 1);
        g.save(); g.beginPath(); g.rect(cx - r - 3, cy - r - 3, (r * 2 + 6), r * 2 + 6); g.clip();
        g.globalAlpha = 0.2; coin(g, cx, cy, r); g.globalAlpha = 1; g.beginPath(); g.rect(cx - r - 3 + (r * 2 + 6) * used, cy - r - 3, (r * 2 + 6) * (1 - used), r * 2 + 6); g.clip(); coin(g, cx, cy, r); g.restore();
      }
      var tx = w * 0.72, over = total > 30;
      KIT.ji(g, 'ごうけい', tx, L.py + L.ph * 0.18, 17, '#5d4c40');
      KIT.ji(g, total + '円', tx, L.py + L.ph * 0.45, Math.min(46, w * 0.12), over ? IRO.kon : (total === 30 ? '#c23a2a' : IRO.sumi), { haba: w * 0.4 });
      var sub = over ? ((total - 30) + '円 おおい') : (total === 30 ? 'ぴったり!' : ('あと ' + (30 - total) + '円'));
      KIT.ji(g, sub, tx, L.py + L.ph * 0.74, 20, over ? IRO.kon : '#c23a2a', { haba: w * 0.4 });
      fb.kaku(g, dt);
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
    function kaikeiE(g, w, h, dt, t) {
      kaiT += dt; kabe(g, w, h);
      var cy = h * 0.6, s = Math.min(w / 390, h / 700) * 1.2; KIT.kumo(g, w * 0.2, h * 0.14, w * 0.5, 'rgba(216,167,64,.2)');
      obaa(g, w / 2, cy, s, t, total === 30);
      mokume(g, 0, cy, w, h - cy, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, cy, w, 3); g.fillStyle = 'rgba(60,30,10,.25)'; g.fillRect(0, cy + 3, w, 6);
      var n = B.length, sp = Math.min(54, (w - 40) / Math.max(1, n)), x0 = w / 2 - sp * (n - 1) / 2, i;
      for (i = 0; i < n; i++) { var a = KIT.ease((kaiT - i * 0.08) / 0.4); g.save(); g.translate(x0 + i * sp, cy + 52 - (1 - a) * 40); g.scale(0.78, 0.78); g.globalAlpha = a; oka(g, P[B[i]].e); g.restore(); }
      KIT.ji(g, 'ごうけい ' + total + '円', w / 2, cy + 102, 26, IRO.sumi, { haba: w * 0.9 });
      var ch = 30 - total; if (ch > 0) KIT.ji(g, 'おつり ' + ch + '円', w / 2, cy + 142, 24, IRO.kon, { haba: w * 0.9 });
      var cn = Math.ceil(Math.min(total, 30) / 10); for (i = 0; i < cn; i++) { var q = KIT.ease((kaiT - 0.2 - i * 0.25) / 0.35); g.save(); g.globalAlpha = q; coin(g, w * 0.5 + (i - 1) * 26, cy + 180 - (1 - q) * 30, 14); g.restore(); }
      fb.kaku(g, dt);
    }
    function kujiE(g, w, h, dt, t) {
      pullT += pulled >= 0 ? dt : 0; kabe(g, w, h); var bw = w * 0.86, bx = w / 2 - bw / 2, by = h * 0.26, bh = h * 0.13, i, top = by + bh, len = h * 0.22, owa = dan === 'owari';
      if (pulled >= 0 && pullT > 0.35) { var sx0 = w * (0.5 + (pulled - 2) * 0.19), u = KIT.ease((pullT - 0.35) / 0.5); g.save(); g.translate(sx0, by + 8 - u * 46); g.scale(0.5 + u * 0.5, 0.5 + u * 0.5); g.globalAlpha = owa ? 0.3 : u; if (res && res.ok) { rr(g, -16, -16, 32, 28, 4, '#c23a2a'); g.fillStyle = '#f2d58a'; g.fillRect(-3, -16, 6, 28); g.fillRect(-16, -5, 32, 6); } else { rr(g, -17, -13, 34, 24, 3, '#fff8ea'); KIT.ji(g, 'スカ', 0, -1, 15, '#444', { w: '800' }); } g.restore(); }
      mokume(g, bx, by, bw, bh, '#d4a265', '#a87440'); g.strokeStyle = '#6e4620'; g.lineWidth = 4; g.strokeRect(bx, by, bw, bh); rr(g, bx + 10, by + 10, bw - 20, bh - 20, 8, '#fff8ea'); KIT.ji(g, 'ひも くじ', w / 2, by + bh / 2 + 1, Math.min(34, bh * 0.5), '#c23a2a', { f: KIT.MIN, haba: bw - 40 });
      for (i = 0; i < 5; i++) {
        var sx = w * (0.5 + (i - 2) * 0.19), mine = pulled === i, p = mine ? KIT.ease(pullT / 0.5) : 0, col = (K['ひもの色'] || [])[i] || IRO.shu;
        var swing = pulled < 0 ? Math.sin(t * 1.6 + i) * 3 : 0, ry = top + len + p * 50;
        g.save(); if (owa) g.globalAlpha = mine ? 0.5 : 0.18;
        g.strokeStyle = col; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(sx, top); g.quadraticCurveTo(sx + swing * 1.4, top + len * 0.5, sx + swing, ry); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(sx + 1, top); g.quadraticCurveTo(sx + swing * 1.4 + 1, top + len * 0.5, sx + swing + 1, ry); g.stroke();
        g.strokeStyle = '#d8a740'; g.lineWidth = 4; g.beginPath(); g.arc(sx + swing, ry + 12, 12, 0, 6.3); g.stroke(); KIT.ji(g, String(i + 1), sx + swing, ry + 12, 16, IRO.sumi, { w: '800' }); g.restore();
      }
      if (owa && res) {
        var cx = w / 2, cy = (top + h - 92) / 2 + 20, cw = w * 0.76;
        g.save(); g.translate(cx, cy); g.shadowColor = 'rgba(60,30,10,.3)'; g.shadowBlur = 14; rr(g, -cw / 2, -76, cw, 152, 18, '#fbf6ea'); g.shadowBlur = 0; g.strokeStyle = res.ok ? '#c23a2a' : '#22335c'; g.lineWidth = 3; KIT.kaku(g, -cw / 2, -76, cw, 152, 18); g.stroke();
        if (res.ok) { rr(g, -34, -62, 68, 46, 6, lg(g, 0, -62, 0, -16, [0, '#d9453a', 1, '#a82a20'])); g.fillStyle = '#f2d58a'; g.fillRect(-6, -62, 12, 46); g.fillRect(-34, -44, 68, 10); KIT.maru(g, -9, -68, 9, '#f2d58a', 6, -0.5); KIT.maru(g, 9, -68, 9, '#f2d58a', 6, 0.5); KIT.ji(g, 'あたり!', 0, 16, 34, '#c23a2a', { f: KIT.MIN }); KIT.ji(g, res.p['名'], 0, 54, 22, IRO.sumi, { haba: cw - 24 }); }
        else { KIT.ji(g, 'スカ', 0, -14, 64, IRO.kon, { f: KIT.MIN, w: '900' }); KIT.ji(g, 'ひもだけ ゲット', 0, 46, 22, IRO.sumi); }
        g.restore();
      }
      fb.kaku(g, dt);
    }
    S.mawasu(function (g, w, h, dt, t) {
      if (dan === 'kau') { kabe(g, w, h); mise(g, w, h, dt, t); }
      else if (dan === 'kaikei') kaikeiE(g, w, h, dt, t);
      else kujiE(g, w, h, dt, t);
    });
    S.test = {
      dan: function () { return dan; }, kazu: function () { return P.length; }, ireru: function (i) { toggle(i); return total; }, goukei: function () { return sum(); },
      kaikei: kaikei, kuji: kujiHajime, hiku: hiku, kaeri: function () { return { B: B.slice(), res: res }; },
      seikou: function () { hajime(); toggle(0); toggle(1); toggle(5); kaikei(); kujiHajime(); hiku(0); return sum(); }
    };
    hajime();
  };
})();
