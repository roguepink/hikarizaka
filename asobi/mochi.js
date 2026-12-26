(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit, cl = KIT.cl; HZ.asobiMono = HZ.asobiMono || {};
  var kai = 0;
  var MO = [
    { na: 'まる餅', kata: 0, n: 1, kaze: 0.5, bachi: 0, iu: '上下に動かす・横へ はらうと回る' },
    { na: 'かく餅', kata: 1, n: 1, kaze: 1.3, bachi: 0, iu: '風の日。火が のびたら 上げて' },
    { na: 'よもぎ餅', kata: 0, n: 1, kaze: 0.8, bachi: 1, iu: '焼け色が 見えにくい緑の餅', c: 1 },
    { na: '二つざし', kata: 0, n: 2, kaze: 1.0, bachi: 1, iu: '奥の餅は 早く焼けます' }
  ];
  var AJI = [{ na: 'しょうゆ', c: '#7a3c14' }, { na: 'きなこ', c: '#dcb45c' }, { na: 'あんこ', c: '#4e2430' }];
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function iro(y, c) { var A = c ? [150, 176, 112] : [252, 246, 232], B = c ? [190, 160, 84] : [240, 208, 146], K = [196, 122, 48], G = [92, 50, 24], Z = [32, 26, 25], r = y < 0.55 ? mix(A, B, y / 0.55) : y < 0.95 ? mix(B, K, (y - 0.55) / 0.4) : y < 1.25 ? mix(K, G, (y - 0.95) / 0.3) : mix(G, Z, cl((y - 1.25) / 0.25, 0, 1)); return 'rgb(' + Math.round(r[0]) + ',' + Math.round(r[1]) + ',' + Math.round(r[2]) + ')'; }
  HZ.asobiMono.mochi = function (C) {
    var tsugi = null, S = KIT.hiraku({ dai: '餅を焼く', tojita: function () { C.tojita(tsugi); } });
    var M = null, L = [], mode = '', yy = 0.25, my = 0.25, rot = 0, rotT = 0, hi = 1, hiM = 1, hiT = 2, haze = 0, oshi = null, hibana = [], kemu = [], T0 = 0, aji = -1, fuu = 0, ten = 0, hito = '', fb = KIT.fubuki(), puku = [], keikoku = 0;
    function hajime() { M = MO[kai % MO.length]; kai++; L = []; for (var i = 0; i < M.n; i++) L.push({ y: [0, 0], naka: 0, fuku: 0, d: i ? -1 : 1, seed: Math.random() * 9 }); mode = 'yaku'; yy = my = 0.2; rot = rotT = 0; hi = hiM = 1; hiT = 2.5; T0 = 0; aji = -1; fuu = 0; S.daiKaeru(M.na); S.iu(M.iu); S.botan([{ t: 'くるっと回す', f: mawasu, id: 'mawasu' }, { t: '焼けた!', f: ageru, omo: true, id: 'yaketa' }]); }
    function mawasu() { if (mode === 'yaku') rotT += Math.PI; }
    function shita() { return Math.cos(rot) >= 0 ? 0 : 1; }
    function hyouka() {
      var p = 0, n = 0; L.forEach(function (m) { m.y.forEach(function (y) { var e = y < 0.86 ? (0.86 - y) / 0.42 : y > 0.96 ? (y - 0.96) / 0.26 : 0; p += Math.max(0, 1 - e); n++; }); }); var f = 0; L.forEach(function (m) { f += Math.min(1, m.fuku); }); return Math.round(p / n * 78 + f / L.length * 22);
    }
    function ageru() {
      if (mode !== 'yaku') return; ten = hyouka(); mode = 'aji'; var kuro = 0, nama = 0, chi = 0; L.forEach(function (m) { m.y.forEach(function (y) { if (y > 1.3) kuro++; else if (y < 0.5) nama++; }); chi += Math.abs(m.y[0] - m.y[1]); });
      hito = kuro === L.length * 2 ? 'みごとに まっ黒。……中は おいしい、かも' : kuro ? '片面が まっ黒。黒い所は はがして どうぞ' : nama === L.length * 2 ? 'まだ 白いお餅です。やわらかさは これから' : nama ? '片面が まだ白いまま。回すのを わすれずに' : ten >= 95 ? '両面 こんがり、ぷっくり。名人です!' : ten >= 82 ? 'いい色です。外はぱりっ、中はとろり' : chi / L.length > 0.35 ? '表と裏の色が ちがうのも 手焼きの味' : 'ほどよい 焼きかげんです';
      S.iu('なにを つけますか'); S.botan(AJI.map(function (a, i) { return { t: a.na, f: function () { tsukeru(i); }, omo: i === 0, id: 'aji' + i }; }));
    }
    function tsukeru(i) { aji = i; mode = 'taberu'; fuu = 0; S.iu('あつあつです。画面をトンして ふーふー'); S.botan([{ t: 'ふーふー', f: fuufuu, omo: true, id: 'fuu' }]); }
    function fuufuu() { if (mode !== 'taberu') return; fuu++; for (var i = 0; i < 6; i++) kemu.push({ x: S.w / 2 + KIT.rnd(-40, 40), y: S.h * 0.5, vx: KIT.rnd(60, 160), vy: -40, t: 0, r: 14 }); if (fuu >= 3) { mode = 'owari'; if (ten >= 82) fb.dasu(S.w / 2, S.h * 0.42, 46); var B = KIT.oboe('mochi_ten') || 0, n = ten > B; if (n) KIT.oboe('mochi_ten', ten); S.iu(hito); S.botan([{ t: 'もう1つ 焼く', f: hajime, omo: true, id: 'mouikkai' }, { t: 'とじる', f: function () { S.tojiru(); } }]); } }
    S.on('down', function (p) { oshi = { x: p.x, y: p.y, x0: p.x, y0: p.y, m: my, t: p.t, k: false }; if (mode === 'taberu') fuufuu(); });
    S.on('move', function (p) { if (!oshi || mode !== 'yaku') return; if (!oshi.k && Math.abs(p.x - oshi.x0) > 46 && Math.abs(p.x - oshi.x0) > Math.abs(p.y - oshi.y0) * 1.5) { oshi.k = true; mawasu(); } my = cl(oshi.m + (p.y - oshi.y0) / (S.h * 0.34), 0, 1); });
    S.on('up', function () { oshi = null; });
    S.on('key', function (e) { if (e.key === 'ArrowUp') my = cl(my - 0.08, 0, 1); else if (e.key === 'ArrowDown') my = cl(my + 0.08, 0, 1); else if (e.key === ' ' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') { if (!(e.target && e.target.tagName === 'BUTTON')) mawasu(); } });
    function kakuMochi(g, x, y, r, m, men, kag) {
      var f = Math.min(1.15, m.fuku), y1 = m.y[men], y2 = m.y[1 - men]; g.save(); g.translate(x, y); g.scale(1, Math.max(0.16, Math.abs(kag)));
      g.fillStyle = iro(y2, M.c); g.beginPath(); if (M.kata) { KIT.kaku(g, -r * 1.02, -r * 0.62 + 7, r * 2.04, r * 1.36, r * 0.2); } else g.ellipse(0, 7, r * 1.03, r * 0.74, 0, 0, 7); g.fill();
      g.fillStyle = iro(y1 * 0.78, M.c); if (M.kata) KIT.kaku(g, -r, -r * 0.66, r * 2, r * 1.32, r * 0.2); else { g.beginPath(); g.ellipse(0, 0, r, r * 0.7, 0, 0, 7); } g.fill();
      g.save(); g.clip(); for (var i = 0; i < 15; i++) { var a = i * 2.4 + m.seed, q = Math.sqrt((i + 0.6) / 15) * 0.86; g.globalAlpha = cl(y1 * 1.5, 0, 0.82); KIT.maru(g, Math.cos(a) * r * q, Math.sin(a) * r * q * 0.68, r * (0.2 + 0.1 * Math.sin(i * 5)), iro(Math.min(1.5, y1 * (0.82 + 0.34 * ((i * 7) % 5) / 5)), M.c), r * 0.17, a); } g.globalAlpha = 1; g.restore();
      if (f > 0.06) { var R = r * (0.3 + f * 0.62), hy = -r * (0.12 + f * 0.62), gr = g.createRadialGradient(-R * 0.3, hy - R * 0.4, 2, 0, hy, R * 1.1); gr.addColorStop(0, M.c ? '#cfe0a6' : '#fffdf4'); gr.addColorStop(0.7, iro(y1 * 0.7, M.c)); gr.addColorStop(1, iro(Math.min(1.5, y1 * 1.05), M.c)); KIT.maru(g, 0, hy + R * 0.2, R, gr, R * 0.86); g.strokeStyle = 'rgba(150,90,40,.35)'; g.lineWidth = 1.6; g.beginPath(); g.arc(0, hy + R * 0.95, R * 1.02, 3.6, 5.8); g.stroke(); }
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.ellipse(0, 0, r * 0.84, r * 0.54, 0, 3.7, 4.5); g.stroke(); g.restore();
    }
    function honoo(g, x, y, w, h, c, t, s) { g.fillStyle = c; g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.1, y - h * 0.4, x - w * 0.2 + Math.sin(t * 5 + s) * w * 0.3, y - h * 0.6, x + Math.sin(t * 4 + s) * w * 0.45, y - h); g.bezierCurveTo(x + w * 0.5 + Math.sin(t * 6 + s) * w * 0.2, y - h * 0.55, x + w * 1.1, y - h * 0.35, x + w, y); g.fill(); }
    function ban(g, w, h, t) {
      var cy = h * 0.52, rx = Math.min(w * 0.43, 230); KIT.maru(g, w / 2, cy + 20, rx * 1.03, 'rgba(60,20,10,.28)', rx * 0.55); KIT.maru(g, w / 2, cy + 8, rx, '#6e2015', rx * 0.52); KIT.maru(g, w / 2, cy, rx, '#a83022', rx * 0.52); KIT.maru(g, w / 2, cy, rx * 0.9, '#8e2318', rx * 0.45); KIT.maru(g, w / 2, cy - 4, rx * 0.68, '#d9d2c2', rx * 0.34); KIT.maru(g, w / 2, cy - 9, rx * 0.68, '#fbf8ef', rx * 0.34); g.strokeStyle = '#22335c'; g.lineWidth = 3; g.beginPath(); g.ellipse(w / 2, cy - 9, rx * 0.6, rx * 0.29, 0, 0, 7); g.stroke();
      var n = L.length, r = rx * (n > 1 ? 0.24 : 0.34); L.forEach(function (m, i) { var x = w / 2 + (n > 1 ? (i - 0.5) * r * 2.2 : 0), y = cy - 20; kakuMochi(g, x, y, r, m, m.y[0] < m.y[1] ? 0 : 1, 1);
        if (aji === 0) { g.globalAlpha = 0.55; KIT.maru(g, x, y - r * 0.15, r * 0.82, '#6a3010', r * 0.52); g.globalAlpha = 1; g.fillStyle = '#1f3324'; g.save(); g.translate(x, y - r * 0.1); g.rotate(-0.1); g.fillRect(-r * 0.3, -r * 0.62, r * 0.6, r * 1.2); g.strokeStyle = 'rgba(140,170,130,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-r * 0.2, -r * 0.5); g.lineTo(r * 0.16, r * 0.5); g.stroke(); g.restore(); }
        if (aji === 1) for (var k = 0; k < 70; k++) { var a = k * 2.4, q = Math.sqrt(k / 70); KIT.maru(g, x + Math.cos(a) * r * 1.05 * q, y - r * 0.12 + Math.sin(a) * r * 0.68 * q, r * 0.09, k % 3 ? '#e0bb66' : '#cda04a'); }
        if (aji === 2) { KIT.maru(g, x, y - r * 0.28, r * 0.72, '#4a2230', r * 0.46); for (var j = 0; j < 14; j++) { var b = j * 2.4, z = Math.sqrt(j / 14); KIT.maru(g, x + Math.cos(b) * r * 0.55 * z, y - r * 0.34 + Math.sin(b) * r * 0.32 * z, r * 0.11, j % 2 ? '#5e2e3e' : '#3c1a26', r * 0.09); } } });
    }
    S.mawasu(function (g, w, h, dt, t) {
      var i, gr, hy = h * 0.76, r = Math.min(w * 0.145, h * 0.085, 74);
      if (mode === 'yaku') {
        T0 += dt; yy += (my - yy) * Math.min(1, dt * 9); rot += (rotT - rot) * Math.min(1, dt * 9);
        hiT -= dt; if (hiT < 0) { hiM = KIT.rnd(0.75, 1.0); if (Math.random() < 0.42 * M.kaze + 0.08) { hiM = 1.55 + 0.6 * M.kaze * Math.random(); keikoku = 0.7; } hiT = KIT.rnd(1.1, 2.6); if (M.bachi && Math.random() < 0.3) { haze = 1; hiM = 2.1; hiT = 1.0; for (i = 0; i < 26; i++) hibana.push({ x: w / 2 + KIT.rnd(-60, 60), y: hy - 10, vx: KIT.rnd(-150, 150), vy: KIT.rnd(-420, -160), t: 0 }); } }
        keikoku = Math.max(0, keikoku - dt); haze = Math.max(0, haze - dt * 1.6); hi += (hiM - hi) * Math.min(1, dt * (hiM > hi ? 1.8 : 1.5));
        var kage = Math.cos(rot), s = shita(), atsu = Math.pow(cl(yy, 0, 1), 1.5) * 0.098 + 0.008; atsu *= hi * hi;
        L.forEach(function (m, k) { var q = atsu * (k ? 1.28 : 1); if (Math.abs(kage) > 0.5) m.y[s] = Math.min(1.7, m.y[s] + q * dt * (m.y[s] > 1 ? 1.35 : 1)); m.naka += (q * 0.8 + 0.006) * dt; var pf = m.fuku; if (m.naka > 1.02 && Math.min(m.y[0], m.y[1]) > 0.42) m.fuku = Math.min(1.1, m.fuku + dt * 0.4); if (pf < 0.5 && m.fuku >= 0.5) puku.push({ x: w / 2, y: h * 0.3, t: 0, j: 'ぷくーっ' }); if (m.y[s] > 1.2 && Math.random() < dt * 7) kemu.push({ x: w / 2 + KIT.rnd(-30, 30), y: h * (0.3 + yy * 0.3), vx: 10, vy: -60, t: 0, r: 16, k: 1 }); });
        var mx = 0; L.forEach(function (m) { mx = Math.max(mx, m.y[s]); }); S.iu(T0 < 5 ? M.iu : mx > 1.08 ? 'こげてます! 上げて、上げて' : mx > 0.88 ? '下の面が いい色。回しどき!' : haze > 0.3 ? 'ぱーん! 竹が はぜた' : hi > 1.35 ? '火が強い! 少し 上げて' : L.every(function (m) { return m.fuku > 0.9 && m.y[0] > 0.84 && m.y[1] > 0.84; }) ? 'いまです! 「焼けた!」' : yy < 0.12 ? '火から遠いと なかなか焼けません' : '');
      }
      gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1c2350'); gr.addColorStop(0.42, '#6a3c5c'); gr.addColorStop(0.74, '#d97a3c'); gr.addColorStop(1, '#3a1d18'); g.fillStyle = gr; g.fillRect(0, 0, w, h); KIT.kumo(g, w * 0.12, h * 0.19, w * 0.7, 'rgba(242,213,138,.13)'); KIT.kumo(g, w * 0.98, h * 0.3, w * 0.7, 'rgba(242,213,138,.10)');
      if (mode === 'yaku') {
        g.fillStyle = '#241a2c'; g.beginPath(); g.moveTo(0, h * 0.66); for (i = 0; i <= 8; i++) g.lineTo(w * i / 8, h * (0.62 - 0.03 * Math.sin(i * 2.1))); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.fillStyle = '#4a3328'; g.fillRect(0, h * 0.7, w, h * 0.3);
        gr = g.createRadialGradient(w / 2, hy, 10, w / 2, hy, w * 0.75); gr.addColorStop(0, 'rgba(255,150,50,' + (0.55 * hi) + ')'); gr.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = gr; g.fillRect(0, hy - w, w, w * 1.6);
        for (i = 0; i < 13; i++) { var a = i / 13 * Math.PI * 2; if (Math.sin(a) < 0.1) KIT.maru(g, w / 2 + Math.cos(a) * w * 0.4, hy + 14 + Math.sin(a) * h * 0.055, w * 0.068, '#8b7a6c', w * 0.045); }
        KIT.maru(g, w / 2, hy + 14, w * 0.38, '#2a1510', h * 0.055);
        for (i = 0; i < 26; i++) { var ox = w / 2 + Math.cos(i * 2.4) * w * 0.34 * Math.sqrt((i + 1) / 26), oy = hy + 16 + Math.sin(i * 2.4) * h * 0.045 * Math.sqrt((i + 1) / 26), li = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.9); KIT.maru(g, ox, oy, w * 0.035, 'rgb(' + Math.round(150 + 105 * li * Math.min(1.2, hi)) + ',' + Math.round(40 + 70 * li) + ',28)', w * 0.02, i); }
        var H = h * 0.13 * hi * (0.9 + 0.1 * Math.sin(t * 7)); for (i = 0; i < 7; i++) honoo(g, w / 2 + (i - 3) * w * 0.095, hy + 12, w * 0.075, H * (1 - Math.abs(i - 3) * 0.13) * (0.8 + 0.25 * Math.sin(t * 3 + i * 1.7)), 'rgba(214,72,28,.8)', t, i * 2); for (i = 0; i < 6; i++) honoo(g, w / 2 + (i - 2.5) * w * 0.09, hy + 14, w * 0.05, H * 0.66 * (0.8 + 0.25 * Math.sin(t * 4 + i * 2.7)), 'rgba(255,168,48,.9)', t * 1.2, i * 3); for (i = 0; i < 4; i++) honoo(g, w / 2 + (i - 1.5) * w * 0.1, hy + 15, w * 0.028, H * 0.36, 'rgba(255,236,160,.95)', t * 1.4, i * 4);
        var py = h * 0.27 + yy * h * 0.36, px = w * 0.57, ex = w + 30, ey = py + h * 0.13; g.lineCap = 'round'; g.strokeStyle = '#6f8440'; g.lineWidth = 15; g.beginPath(); g.moveTo(px - r * 1.45, py - h * 0.013); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = '#a3b866'; g.lineWidth = 9; g.beginPath(); g.moveTo(px - r * 1.45, py - h * 0.013 - 2); g.lineTo(ex, ey - 2); g.stroke(); g.strokeStyle = '#5a6c32'; g.lineWidth = 3; [0.35, 0.68].forEach(function (q) { var nx = px + (ex - px) * q, ny = py + (ey - py) * q; g.beginPath(); g.moveTo(nx - 2, ny - 8); g.lineTo(nx + 2, ny + 8); g.stroke(); });
        for (i = L.length - 1; i >= 0; i--) { var mx2 = px + (L.length > 1 ? (i ? -r * 0.95 : r * 1.0) : 0), my2 = py + (mx2 - px) * 0.13 / 0.52 * h / w * 0.52, kg = Math.cos(rot); kakuMochi(g, mx2, my2, L.length > 1 ? r * 0.86 : r, L[i], 1 - shita(), kg); }
        var gx = w * 0.2, gR = Math.min(w * 0.135, 62), gy = Math.max(h * 0.27 + 14, gR + 152); if (py - r < gy + gR && L.length > 1) gx = w * 0.17; g.fillStyle = '#d8a740'; g.beginPath(); g.arc(gx, gy, gR + 6, 0, 7); g.fill(); g.fillStyle = '#c23a2a'; KIT.kaku(g, gx - 8, gy + gR, 16, gR * 0.7, 6); g.fill(); KIT.maru(g, gx, gy, gR, '#3a2c44'); L.forEach(function (m, k) { kakuMochi(g, gx + (L.length > 1 ? (k ? -1 : 1) * gR * 0.42 : 0), gy, L.length > 1 ? gR * 0.42 : gR * 0.68, m, shita(), 1); }); KIT.ji(g, '下の面', gx, gy - gR - 20, 16, '#fff8ea', { fuchi: '#3a1d2c' });
        KIT.ji(g, hi > 1.35 ? '🔥🔥🔥' : hi > 0.95 ? '🔥🔥' : '🔥', w * 0.84, h * 0.27, 21, '#fff'); if (keikoku > 0) { g.strokeStyle = 'rgba(255,210,90,' + keikoku + ')'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); }
      } else { gr = g.createRadialGradient(w / 2, h * 0.5, 20, w / 2, h * 0.5, w); gr.addColorStop(0, 'rgba(255,190,100,.55)'); gr.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); ban(g, w, h, t); if (mode === 'aji' || mode === 'taberu') { if (Math.random() < dt * 6) kemu.push({ x: w / 2 + KIT.rnd(-50, 50), y: h * 0.46, vx: 0, vy: -45, t: 0, r: 12 }); }
        if (mode === 'owari') { KIT.ji(g, ten + ' 点', w / 2, h * 0.31, 54, '#c23a2a', { f: KIT.MIN, fuchi: '#fff8ea', fw: 9 }); KIT.ji(g, 'いちばん ' + (KIT.oboe('mochi_ten') || 0) + ' 点', w / 2, h * 0.31 + 44, 17, '#fff8ea', { fuchi: '#3a1d2c' }); KIT.ji(g, 'この火で焼いた餅を食べると 一年元気、という言い伝え', w / 2, h * 0.72, 15, '#fff8ea', { haba: w - 30, fuchi: '#3a1d2c' }); } }
      for (i = kemu.length - 1; i >= 0; i--) { var K = kemu[i]; K.t += dt; if (K.t > 1.5) { kemu.splice(i, 1); continue; } K.x += K.vx * dt + Math.sin(K.t * 5 + i) * 0.5; K.y += K.vy * dt; KIT.maru(g, K.x, K.y, K.r + K.t * 16, (K.k ? 'rgba(50,40,44,' : 'rgba(255,250,240,') + (0.34 * (1 - K.t / 1.5)) + ')'); }
      for (i = hibana.length - 1; i >= 0; i--) { var F = hibana[i]; F.t += dt; if (F.t > 1.1) { hibana.splice(i, 1); continue; } F.vy += 420 * dt; F.x += F.vx * dt; F.y += F.vy * dt; KIT.maru(g, F.x, F.y, 3, 'rgba(255,214,110,' + (1 - F.t / 1.1) + ')'); }
      for (i = puku.length - 1; i >= 0; i--) { var P = puku[i]; P.t += dt; if (P.t > 1.3) { puku.splice(i, 1); continue; } g.globalAlpha = Math.min(1, (1.3 - P.t) * 2); KIT.ji(g, P.j, P.x + w * 0.16, h * 0.42 - P.t * 30, 32, '#c23a2a', { f: KIT.MIN, fuchi: '#fff8ea', fw: 7 }); g.globalAlpha = 1; }
      fb.kaku(g, dt);
    });
    S.test = { mode: function () { return mode; }, jou: function () { return { y: L.map(function (m) { return m.y.slice(); }), fuku: L.map(function (m) { return m.fuku; }), hi: hi, yy: yy, s: shita(), t: T0 }; }, taka: function (v) { my = v; }, mawasu: mawasu, ten: function () { return ten; } };
    hajime();
  };
})();
