(function () {
  'use strict';
  var N = window.HZ.naka, E = N.e;
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mixc(c1, c2, t) { var a = N.rgb(c1), b = N.rgb(c2); return 'rgb(' + Math.round(lerp(a[0], b[0], t) * 255) + ',' + Math.round(lerp(a[1], b[1], t) * 255) + ',' + Math.round(lerp(a[2], b[2], t) * 255) + ')'; }
  function grad(g, y0, y1, stops) { var gr = g.createLinearGradient(0, y0, 0, y1); stops.forEach(function (s) { gr.addColorStop(s[0], s[1]); }); return gr; }
  function glow(g, x, y, r, c, a) { var gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, c.replace(/,\s*[\d.]+\)$/, ',0)')); g.globalAlpha = a == null ? 1 : a; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; }
  function kumo(g, R, x, y, s, lit, kage, flat) {
    var n = 7 + (R() * 6 | 0), puffs = [];
    for (var i = 0; i < n; i++) { var px = x + (R() - 0.5) * s * 2.2, py = y - R() * s * (flat ? 0.25 : 0.7), pr = s * (0.25 + R() * 0.35); puffs.push([px, py, pr]); }
    g.save(); g.beginPath(); g.rect(x - s * 3, y - s * 3, s * 6, s * 3 + s * 0.12); g.clip();
    puffs.forEach(function (p) { E.maru(g, p[0], p[1] + p[2] * 0.18, p[2], kage); });
    puffs.forEach(function (p) { E.maru(g, p[0] - p[2] * 0.12, p[1] - p[2] * 0.08, p[2] * 0.86, lit); });
    g.restore();
  }
  function sujiKumo(g, R, x, y, w, c, a) {
    g.globalAlpha = a; g.fillStyle = c;
    for (var i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x + (R() - 0.5) * w, y + (R() - 0.5) * w * 0.06, w * (0.2 + R() * 0.3), w * 0.012 + R() * 4, 0, 0, Math.PI * 2); g.fill(); }
    g.globalAlpha = 1;
  }
  function hoshi(g, R, w, h, n, a) { g.fillStyle = '#ffffff'; for (var i = 0; i < n; i++) { g.globalAlpha = (0.3 + R() * 0.7) * a; var s = R() < 0.08 ? 3 : 1.6; g.fillRect(R() * w, R() * h, s, s); } g.globalAlpha = 1; }
  var IRO = {
    asa: { s0: '#78a6d8', s1: '#c9dcee', s2: '#fbeed8', kl: '#fffbea', kk: '#c3c6e0', umi0: '#7fb3c8', umi1: '#d6e6ea', yama: '#9fb2c4', yane: ['#6f7f98', '#8a95a8', '#a07868', '#5f8590'], kabe: '#e8e2d6', kage: '#8e8fb2', mado: 0.0, hikari: 0.0, ji: '#b8b4a8', umiKira: 0.9 },
    hiru: { s0: '#4a8ad4', s1: '#a9cdee', s2: '#e6f1f7', kl: '#ffffff', kk: '#bfcbe4', umi0: '#3f8aa8', umi1: '#a8d3e0', yama: '#8aa8b8', yane: ['#5c6c86', '#7a8698', '#946a5c', '#4f7a86'], kabe: '#f0ece2', kage: '#8a90b4', mado: 0.0, hikari: 0.0, ji: '#c2beb2', umiKira: 0.6 },
    yuugata: { s0: '#5d6aa8', s1: '#b6a2c4', s2: '#f4c0aa', kl: '#ffe0c0', kk: '#9a8ab8', umi0: '#6c78a8', umi1: '#d8b0b8', yama: '#8a86aa', yane: ['#6a6a90', '#7e7898', '#a07070', '#5e7088'], kabe: '#e8c8b0', kage: '#6e6a98', mado: 0.12, hikari: 0.2, ji: '#a89aa0', umiKira: 0.4 },
    tasogare: { s0: '#283068', s1: '#5a5690', s2: '#b48aa8', kl: '#c8a8c8', kk: '#4a4a7a', umi0: '#323a6a', umi1: '#7a6a94', yama: '#3e4070', yane: ['#33365a', '#3c3e62', '#4a3a58', '#2e4058'], kabe: '#5e5a7c', kage: '#2e2e52', mado: 0.35, hikari: 0.75, ji: '#4a4868', umiKira: 0.15 },
    yoru: { s0: '#0b1230', s1: '#182450', s2: '#2c3664', kl: '#4a5480', kk: '#1c2448', umi0: '#121a38', umi1: '#22305a', yama: '#151c3a', yane: ['#1a2038', '#1e2440', '#241e38', '#18243a'], kabe: '#262a48', kage: '#141a32', mado: 0.42, hikari: 1.0, ji: '#1c2038', umiKira: 0.0 }
  };
  N.ARASHI_SOTO_IRO = IRO;
  N.arashiUmi = function (g, w, h, t) {
    var C = IRO[t] || IRO.hiru, R = N.rand(777);
    var ppm = h / 65;
    function X(v) { return (Math.atan2(v - 3.15, 44) * 180 / Math.PI + 95) / 190 * w; }
    function Y(y) { return (25 - y) * ppm; }
    var hy = Y(1.3);
    g.fillStyle = grad(g, 0, hy, [[0, C.s0], [0.62, C.s1], [1, C.s2]]); g.fillRect(0, 0, w, hy + 2);
    if (t === 'yoru' || t === 'tasogare') hoshi(g, R, w, hy * 0.8, t === 'yoru' ? 520 : 140, t === 'yoru' ? 1 : 0.5);
    if (t === 'asa') { glow(g, X(-12), Y(5.2), 520, 'rgba(255,240,200,0.9)'); E.maru(g, X(-12), Y(5.2), 34, '#fff8e4'); }
    if (t === 'yuugata') { g.fillStyle = grad(g, hy - 260, hy, [[0, 'rgba(255,190,170,0)'], [1, 'rgba(255,190,170,0.55)']]); g.fillRect(0, hy - 260, w, 260); }
    var R2 = N.rand(31);
    for (var sk = 0; sk < 6; sk++) sujiKumo(g, R2, w * (0.08 + sk * 0.17), hy * (0.12 + R2() * 0.25), 260 + R2() * 160, C.kl, t === 'yoru' ? 0.12 : 0.5);
    if (t !== 'yoru') {
      kumo(g, R2, w * 0.22, hy * 0.62, 150, C.kl, C.kk);
      kumo(g, R2, w * 0.62, hy * 0.5, 210, C.kl, C.kk);
      kumo(g, R2, w * 0.88, hy * 0.72, 120, C.kl, C.kk);
      for (var lc = 0; lc < 9; lc++) kumo(g, R2, R2() * w, hy - 30 - R2() * 60, 40 + R2() * 50, mixc(C.kl, C.s2, 0.4), mixc(C.kk, C.s2, 0.4), true);
    } else {
      for (var lc2 = 0; lc2 < 5; lc2++) kumo(g, R2, R2() * w, hy * (0.4 + R2() * 0.4), 90 + R2() * 90, '#2a3460', '#1c2650', true);
    }
    g.fillStyle = mixc(C.yama, C.s2, 0.35);
    g.beginPath(); g.moveTo(0, hy); g.lineTo(0, Y(4.2)); g.bezierCurveTo(X(-46), Y(4.6), X(-38), Y(3.0), X(-30), Y(2.2)); g.bezierCurveTo(X(-24), Y(1.7), X(-20), Y(1.4), X(-16), hy); g.closePath(); g.fill();
    var sy1 = Y(-3.4);
    g.fillStyle = grad(g, hy, sy1, [[0, C.umi1], [0.35, C.umi0], [1, mixc(C.umi0, '#000000', 0.12)]]); g.fillRect(0, hy, w, sy1 - hy);
    g.strokeStyle = 'rgba(255,255,255,' + (0.12 + C.umiKira * 0.12) + ')'; g.lineWidth = 2;
    for (var si = 0; si < 90; si++) { var yy = hy + Math.pow(R(), 1.6) * (sy1 - hy), xx = R() * w, ll = 20 + R() * 120 * (yy - hy) / (sy1 - hy) + 10; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + ll, yy); g.stroke(); }
    if (C.umiKira > 0.3) { for (var k = 0; k < 160; k++) { var kx = X(-12) + (R() - 0.5) * 420 * (1 + R()), ky = hy + 4 + R() * (sy1 - hy) * 0.8; g.fillStyle = 'rgba(255,250,230,' + (0.5 * C.umiKira) + ')'; g.fillRect(kx, ky, 6 + R() * 18, 2); } }
    g.fillStyle = mixc('#c8c4bc', C.s2, 0.35);
    g.fillRect(X(6), Y(0.75), X(40) - X(6), 6); g.fillRect(X(-6), Y(0.62), X(2) - X(-6), 5);
    var wl = X(38), wly = Y(0.75);
    g.fillStyle = mixc('#ffffff', C.s2, 0.25); g.fillRect(wl - 9, wly - 62, 18, 62); g.fillStyle = mixc('#5a6a7a', C.s2, 0.3); g.fillRect(wl - 11, wly - 70, 22, 9);
    g.fillStyle = mixc('#d84a40', C.s2, 0.3); g.fillRect(X(-6) - 6, Y(0.62) - 38, 12, 38);
    if (t === 'yoru' || t === 'tasogare') { glow(g, wl, wly - 66, 60, 'rgba(140,255,180,0.9)'); E.maru(g, wl, wly - 66, 5, '#c8ffd8'); glow(g, X(-6), Y(0.62) - 40, 40, 'rgba(255,120,110,0.8)'); }
    for (var b = 0; b < 7; b++) {
      var bx = X(-24 + b * 6.5 + R() * 2), by = Y(-2.1 - R() * 0.5), bw = 70 + R() * 50;
      g.fillStyle = mixc('#f4f2ec', C.kage, t === 'yoru' ? 0.7 : 0.15); g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + bw, by); g.lineTo(bx + bw * 0.88, by + 16); g.lineTo(bx + bw * 0.08, by + 16); g.closePath(); g.fill();
      g.fillStyle = mixc(['#3d6fae', '#d84a40', '#3d9a8a'][b % 3], C.kage, t === 'yoru' ? 0.7 : 0.1); g.fillRect(bx + 4, by + 3, bw - 10, 4);
      g.fillStyle = mixc('#ffffff', C.kage, t === 'yoru' ? 0.7 : 0.2); g.fillRect(bx + bw * 0.55, by - 22, bw * 0.25, 22);
      g.strokeStyle = mixc('#8a8a8a', C.kage, 0.3); g.lineWidth = 2; g.beginPath(); g.moveTo(bx + bw * 0.4, by); g.lineTo(bx + bw * 0.4, by - 50); g.stroke();
      if (t === 'yoru') glow(g, bx + bw * 0.65, by - 16, 26, 'rgba(255,220,150,0.8)');
    }
    g.fillStyle = mixc('#b8b4aa', C.kage, 0.3); g.fillRect(0, sy1, w, Y(-7.6) - sy1);
    g.fillStyle = mixc('#e8e4da', C.kage, 0.25); g.fillRect(0, sy1, w, 5);
    g.fillStyle = mixc('#8a8478', C.kage, 0.3); for (var bo = 0; bo < w; bo += 160) g.fillRect(bo + 40, sy1 - 8, 10, 10);
    var roofs = [[-52, -30, -2.4, 0], [-28, -12, -3.0, 1], [-4, 14, -2.6, 2], [16, 34, -2.2, 3], [36, 58, -2.8, 1]];
    roofs.forEach(function (r, i) {
      var x0 = X(r[0]), x1 = X(r[1]), y0 = Y(r[2]), yb = Y(-7.5), rc = C.yane[r[3]];
      g.fillStyle = mixc(C.kabe, C.kage, 0.25); g.fillRect(x0 + 10, y0 + 40, x1 - x0 - 20, yb - y0 - 40);
      g.fillStyle = rc; g.beginPath(); g.moveTo(x0, y0 + 46); g.lineTo(x0 + 30, y0); g.lineTo(x1 - 30, y0); g.lineTo(x1, y0 + 46); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x0 + 30, y0, x1 - x0 - 60, 6);
      g.strokeStyle = 'rgba(0,0,0,0.08)'; g.lineWidth = 2; for (var ln = x0 + 50; ln < x1 - 40; ln += 26) { g.beginPath(); g.moveTo(ln, y0 + 4); g.lineTo(ln - 6, y0 + 44); g.stroke(); }
      for (var sh = 0; sh < 4; sh++) { var sx = x0 + 40 + sh * (x1 - x0 - 80) / 4; g.fillStyle = mixc('#c8ccd0', C.kage, 0.35); g.fillRect(sx, yb - 70, 60, 70); }
      if (C.mado > 0) for (var m = 0; m < 5; m++) { if (R() < 0.5) { var mx = x0 + 30 + R() * (x1 - x0 - 60); g.fillStyle = 'rgba(255,214,140,' + C.hikari + ')'; g.fillRect(mx, y0 + 60, 26, 14); } } else for (var m2 = 0; m2 < 5; m2++) R();
    });
    g.fillStyle = mixc('#b8b4aa', C.kage, 0.3); g.fillRect(0, Y(-7.5), w, Y(-10) - Y(-7.5));
    for (var cr = 0; cr < 14; cr++) { var cx = R() * w; g.fillStyle = mixc('#4a8ad0', C.kage, 0.3); g.fillRect(cx, Y(-7.5) - 18, 40, 18); g.fillRect(cx + 6, Y(-7.5) - 34, 30, 16); }
    g.fillStyle = mixc('#8c8c94', C.kage, 0.35); g.fillRect(0, Y(-10), w, Y(-15) - Y(-10));
    g.fillStyle = mixc('#f4f2ea', C.kage, 0.3); for (var dl = 0; dl < w; dl += 140) g.fillRect(dl, Y(-12.4), 80, 5);
    g.fillStyle = mixc('#e8e6e0', C.kage, 0.25); g.fillRect(0, Y(-14.6), w, 8);
    for (var tr = 0; tr < 12; tr++) {
      var tx = X(-50 + tr * 9.5 + R() * 2), ty = Y(-15);
      g.fillStyle = mixc('#6a5040', C.kage, 0.3); g.fillRect(tx - 6, ty - 120, 12, 120);
      var lc3 = mixc('#5f9e4c', C.kage, t === 'yoru' ? 0.75 : t === 'tasogare' ? 0.5 : 0.15), dc = mixc('#3f7a3c', C.kage, t === 'yoru' ? 0.75 : 0.35);
      E.maru(g, tx, ty - 150, 70, dc); E.maru(g, tx - 30, ty - 140, 48, dc); E.maru(g, tx - 8, ty - 168, 56, lc3); E.maru(g, tx + 26, ty - 150, 44, lc3);
    }
    for (var sl = 0; sl < 7; sl++) {
      var lx = X(-46 + sl * 15), ly = Y(-14.4);
      g.fillStyle = mixc('#9aa0a6', C.kage, 0.4); g.fillRect(lx - 4, ly - 230, 8, 230); g.fillRect(lx - 4, ly - 230, 50, 8);
      if (C.hikari > 0.3) { glow(g, lx + 46, ly - 220, 70, 'rgba(255,214,140,' + C.hikari + ')'); glow(g, lx + 46, ly + 10, 160, 'rgba(255,200,120,' + (0.35 * C.hikari) + ')'); E.maru(g, lx + 46, ly - 220, 8, '#fff2c8'); }
    }
    g.fillStyle = mixc('#7fae6a', C.kage, t === 'yoru' ? 0.75 : t === 'tasogare' ? 0.5 : 0.2); g.fillRect(0, Y(-14.7), w, Y(-18) - Y(-14.7) + 2);
    g.fillStyle = mixc('#6a9a58', C.kage, t === 'yoru' ? 0.75 : 0.3); for (var gs = 0; gs < 260; gs++) { g.fillRect(R() * w, Y(-15) + R() * (Y(-18) - Y(-15)), 14, 3); }
    g.fillStyle = mixc('#8a7f74', C.kage, 0.35); g.fillRect(0, Y(-18), w, h - Y(-18));
    g.fillStyle = mixc('#5a524c', C.kage, 0.4); for (var sp = 0; sp < w; sp += 22) g.fillRect(sp, Y(-21), 12, Y(-27) - Y(-21));
    g.fillStyle = mixc('#c8c8cc', C.kage, 0.3); g.fillRect(0, Y(-22), w, 6); g.fillRect(0, Y(-25.6), w, 6);
    for (var cp = 0; cp < 6; cp++) {
      var px = X(-48 + cp * 21);
      g.fillStyle = mixc('#a8aaae', C.kage, 0.4); g.fillRect(px - 10, Y(-13), 20, Y(-21) - Y(-13)); g.fillRect(px - 10, Y(-13.6), 220, 12);
    }
    g.strokeStyle = mixc('#4a4a52', C.kage, 0.3); g.lineWidth = 3; g.beginPath(); g.moveTo(0, Y(-14.4)); g.lineTo(w, Y(-14.4)); g.stroke();
    g.lineWidth = 2; g.beginPath(); for (var ww = 0; ww < 6; ww++) { var a0 = X(-48 + ww * 21), a1 = X(-48 + (ww + 1) * 21); g.moveTo(a0, Y(-13.9)); g.quadraticCurveTo((a0 + a1) / 2, Y(-14.7), a1, Y(-13.9)); } g.stroke();
    if (t === 'yoru') {
      g.fillStyle = '#2a3048'; g.fillRect(X(-30), Y(-15.2), X(10) - X(-30), Y(-21) - Y(-15.2));
      for (var tw = X(-29); tw < X(9); tw += 60) { g.fillStyle = '#ffe9b8'; g.fillRect(tw, Y(-16), 44, 34); }
      glow(g, X(-10), Y(-17), 900, 'rgba(255,230,170,0.18)');
    }
    g.fillStyle = grad(g, hy, Y(-8), [[0, 'rgba(0,0,0,0)'], [0.5, C.s2.replace('#', '') && 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,0)']]);
  };
  N.arashiMachi = function (g, w, h, t) {
    var C = IRO[t] || IRO.hiru, R = N.rand(4242);
    var ppm = h / 40;
    function Y(y) { return (24 - y) * ppm; }
    function X(v) { var a = Math.atan2(v - 4.6, -43) * 180 / Math.PI; if (a < 0) a += 360; return (a - 110) / 140 * w; }
    var S = {
      asa: ['#8fb6e0', '#cfe0f0', '#eef2f4'], hiru: ['#5a98dc', '#b4d6f0', '#e4f0f6'],
      yuugata: ['#6a7ab8', '#f2a878', '#ffd89a'], tasogare: ['#2c3270', '#a46a90', '#f0a070'], yoru: ['#0b1230', '#1a2650', '#2a3458']
    }[t] || ['#5a98dc', '#b4d6f0', '#e4f0f6'];
    var ry = Y(7.6);
    g.fillStyle = grad(g, 0, ry + 80, [[0, S[0]], [0.65, S[1]], [1, S[2]]]); g.fillRect(0, 0, w, h);
    if (t === 'yoru') hoshi(g, R, w, ry, 380, 1); else if (t === 'tasogare') hoshi(g, R, w, ry * 0.5, 60, 0.4); else hoshi(g, R, 0, 0, 0, 0);
    var R2 = N.rand(77);
    if (t === 'yuugata') { glow(g, X(-8), ry - 10, 700, 'rgba(255,236,170,0.95)'); E.maru(g, X(-8), ry - 20, 38, '#fff4d0'); }
    var kl = t === 'yuugata' ? '#ffd8a8' : t === 'tasogare' ? '#d090a0' : t === 'yoru' ? '#26305a' : '#ffffff';
    var kk = t === 'yuugata' ? '#c88aa0' : t === 'tasogare' ? '#6a5a8a' : t === 'yoru' ? '#1a2248' : '#c0c8e2';
    for (var sk = 0; sk < 5; sk++) sujiKumo(g, R2, w * (0.1 + sk * 0.2), ry * (0.2 + R2() * 0.3), 260 + R2() * 150, kl, 0.45);
    kumo(g, R2, w * 0.18, ry * 0.7, 130, kl, kk); kumo(g, R2, w * 0.8, ry * 0.6, 170, kl, kk);
    for (var lc = 0; lc < 7; lc++) kumo(g, R2, R2() * w, ry - 60 - R2() * 120, 40 + R2() * 40, kl, kk, true);
    var farc = t === 'yoru' ? '#1a2244' : t === 'tasogare' ? '#4a4478' : t === 'yuugata' ? '#9a86b0' : mixc(C.yama, S[2], 0.35);
    var nearc = t === 'yoru' ? '#141a34' : t === 'tasogare' ? '#36345c' : t === 'yuugata' ? '#6e6a92' : '#7f9e88';
    g.fillStyle = farc; g.beginPath(); g.moveTo(0, Y(7)); for (var x = 0; x <= w; x += 64) g.lineTo(x, Y(8.6 + Math.sin(x * 0.0015) * 1.4 + Math.sin(x * 0.0041) * 0.6)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.fillStyle = nearc; g.beginPath(); g.moveTo(0, Y(6)); for (var x2 = 0; x2 <= w; x2 += 48) g.lineTo(x2, Y(6.7 + Math.sin(x2 * 0.0022 + 1) * 0.9 + Math.sin(x2 * 0.007) * 0.3)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    var gx = X(14), gy = Y(6.5);
    var kabe = t === 'yoru' ? '#2a2e4a' : t === 'tasogare' ? '#6a6488' : t === 'yuugata' ? '#e8c0a8' : '#f2efe6';
    g.fillStyle = kabe; g.fillRect(gx - 220, gy - 74, 380, 74); g.fillRect(gx + 70, gy - 104, 56, 32);
    g.fillStyle = t === 'yoru' ? '#384060' : '#8aa0b8'; for (var wi = 0; wi < 12; wi++) for (var wj = 0; wj < 3; wj++) g.fillRect(gx - 208 + wi * 30, gy - 66 + wj * 22, 19, 12);
    if (t === 'yoru' || t === 'tasogare') { g.fillStyle = 'rgba(255,220,150,0.8)'; g.fillRect(gx - 208, gy - 22, 19, 12); }
    var rows = 9, houses = [];
    var KABE = ['#f2ece0', '#efe6d6', '#e8e4dc', '#f4efe4', '#e6dccb', '#dfe4e2', '#efe2d2', '#e9e9e4'];
    var YANE = ['#4a5468', '#7a4a3a', '#5a6a7a', '#3e4a5a', '#6a5a50', '#4f6458'];
    for (var r = 0; r < rows; r++) {
      var yb = Y(6.0 - r * 1.75), s = 0.34 + r * 0.1, x = -40 - R() * 60;
      while (x < w + 80) {
        var kind = R(), apa = kind > 0.9, fl = apa ? 3 : (R() < 0.18 ? 1 : 2);
        var hw = (apa ? 170 + R() * 80 : 70 + R() * 90) * s, hh = (fl === 1 ? 34 + R() * 10 : fl === 2 ? 54 + R() * 22 : 82 + R() * 14) * s;
        houses.push({ x: x, yb: yb - R() * 6 * s, w: hw, h: hh, s: s, r: r, fl: fl, apa: apa,
          roof: (R() * 5) | 0, kc: (R() * 8) | 0, yc: (R() * 6) | 0, lit: R(), lit2: R(), tree: R(), ant: R() < 0.32, balc: R() < 0.35, mado: R() });
        x += hw + (8 + R() * 100) * s;
      }
    }
    var dark = t === 'yoru' ? 0.78 : t === 'tasogare' ? 0.55 : t === 'yuugata' ? 0.36 : 0.05;
    houses.forEach(function (o) {
      var air = (rows - 1 - o.r) / (rows - 1) * 0.45;
      var sk = air * (t === 'yoru' ? 0.2 : 0.6);
      var wc = mixc(mixc(KABE[o.kc], C.kage, dark), S[2], sk);
      var wk = mixc(mixc(KABE[o.kc], C.kage, Math.min(1, dark + 0.18)), S[2], sk);
      var rc = mixc(mixc(YANE[o.yc], C.kage, dark * 0.8), S[2], sk);
      if (o.tree < 0.26) {
        var tc = mixc(mixc(o.tree < 0.13 ? '#5f9e4c' : '#4f8a5a', C.kage, dark), S[2], air * 0.6), th = o.h * (0.6 + o.tree * 2);
        E.maru(g, o.x + o.w * 0.5, o.yb - th, th * 0.8, tc); E.maru(g, o.x + o.w * 0.22, o.yb - th * 0.6, th * 0.58, tc); E.maru(g, o.x + o.w * 0.78, o.yb - th * 0.7, th * 0.5, tc);
        return;
      }
      var X0 = o.x, Yt = o.yb - o.h, sd = o.w * 0.14;
      g.fillStyle = wk; g.fillRect(X0 + o.w - sd, Yt, sd, o.h + 6);
      g.fillStyle = wc; g.fillRect(X0, Yt, o.w - sd, o.h + 6);
      g.fillStyle = rc;
      var ro = o.apa ? 4 : o.roof, pk = (o.fl === 1 ? 22 : 30) * o.s;
      if (ro === 0) {
        g.beginPath(); g.moveTo(X0 - 6 * o.s, Yt); g.lineTo(X0 + 4 * o.s, Yt - pk); g.lineTo(X0 + o.w - sd + 4 * o.s, Yt - pk); g.lineTo(X0 + o.w - sd - 2 * o.s, Yt); g.closePath(); g.fill();
        g.fillStyle = wk; g.beginPath(); g.moveTo(X0 + o.w - sd - 2 * o.s, Yt); g.lineTo(X0 + o.w - sd + 4 * o.s, Yt - pk); g.lineTo(X0 + o.w + 2 * o.s, Yt); g.closePath(); g.fill();
      } else if (ro === 1) {
        g.beginPath(); g.moveTo(X0 - 6 * o.s, Yt); g.lineTo(X0 + (o.w - sd) * 0.5, Yt - pk * 1.15); g.lineTo(X0 + o.w - sd + 6 * o.s, Yt); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(X0 + (o.w - sd) * 0.5, Yt - pk * 1.15); g.lineTo(X0 + o.w + 2 * o.s, Yt - pk * 0.6); g.lineTo(X0 + o.w + 2 * o.s, Yt); g.lineTo(X0 + o.w - sd + 6 * o.s, Yt); g.closePath(); g.fill();
      } else if (ro === 2) {
        g.beginPath(); g.moveTo(X0 - 6 * o.s, Yt); g.lineTo(X0 + o.w * 0.2, Yt - pk * 0.8); g.lineTo(X0 + o.w * 0.78, Yt - pk * 0.8); g.lineTo(X0 + o.w + 6 * o.s, Yt); g.closePath(); g.fill();
      } else if (ro === 3) {
        g.beginPath(); g.moveTo(X0 - 4 * o.s, Yt - pk * 0.75); g.lineTo(X0 + o.w + 6 * o.s, Yt - pk * 0.15); g.lineTo(X0 + o.w + 6 * o.s, Yt + 3 * o.s); g.lineTo(X0 - 4 * o.s, Yt + 3 * o.s); g.closePath(); g.fill();
      } else {
        g.fillRect(X0 - 2 * o.s, Yt - 6 * o.s, o.w + 4 * o.s, 7 * o.s);
      }
      if (o.ant && !o.apa) {
        var ax = X0 + o.w * (0.3 + o.mado * 0.3), ay = Yt - pk * 0.8;
        g.fillStyle = rc; g.fillRect(ax, ay - 26 * o.s, 2.4 * o.s, 26 * o.s); g.fillRect(ax - 9 * o.s, ay - 22 * o.s, 20 * o.s, 2 * o.s); g.fillRect(ax - 6 * o.s, ay - 15 * o.s, 14 * o.s, 2 * o.s);
      }
      var fh = o.h / o.fl, nw = Math.max(1, ((o.w - sd) / ((o.apa ? 30 : 36 + o.mado * 14) * o.s)) | 0);
      for (var f = 0; f < o.fl; f++) {
        var my = o.yb - fh * (f + 1) + fh * 0.3;
        for (var i = 0; i < nw; i++) {
          if (!o.apa && ((i * 7 + f * 3 + (o.mado * 10 | 0)) % 5 === 0)) continue;
          var mw = (o.apa ? 16 : (12 + o.mado * 10)) * o.s, mx = X0 + 8 * o.s + i * (o.w - sd - 16 * o.s) / nw + ((o.w - sd - 16 * o.s) / nw - mw) / 2;
          var on = C.mado > 0 && ((o.lit * 7 + i * 0.37 + f * 0.53) % 1) < C.mado;
          var lc = ((o.lit2 * 10 + i + f * 3) | 0) % 10;
          g.fillStyle = on ? (lc < 6 ? '#ffd890' : lc < 9 ? '#f4f0e0' : '#d8a070') : mixc(t === 'yoru' ? '#2a3050' : '#8a9ab0', S[2], air * 0.4);
          g.fillRect(mx, my, mw, fh * 0.36);
          if (on && t === 'yoru') glow(g, mx + mw / 2, my + fh * 0.18, 24 * o.s, 'rgba(255,210,140,0.32)');
        }
        if ((o.apa || (o.balc && f === 1)) && f < o.fl) { g.fillStyle = mixc(wc, '#ffffff', 0.25); g.fillRect(X0, my + fh * 0.36, o.w - sd, 4 * o.s); }
      }
    });
    g.fillStyle = mixc(mixc('#b8b0a4', C.kage, dark), S[2], 0.1); g.fillRect(0, Y(-6.2), w, h - Y(-6.2));
    g.fillStyle = mixc(mixc('#c8c2b6', C.kage, dark), S[2], 0.2);
    g.beginPath(); g.moveTo(X(10) - 18, Y(6.3)); g.lineTo(X(10) + 18, Y(6.3)); g.lineTo(X(7) + 90, Y(-8)); g.lineTo(X(7) - 30, Y(-8)); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 2; for (var st = 0; st < 40; st++) { var yy = Y(6.3) + st * (Y(-8) - Y(6.3)) / 40, f = st / 40; g.beginPath(); g.moveTo(lerp(X(10) - 18, X(7) - 30, f), yy); g.lineTo(lerp(X(10) + 18, X(7) + 90, f), yy); g.stroke(); }
    for (var sl = 0; sl < 5; sl++) {
      var f2 = sl / 4, lx = lerp(X(10) + 26, X(7) + 105, f2), ly = lerp(Y(6.3), Y(-8), f2);
      g.fillStyle = mixc('#9aa0a6', C.kage, 0.5); g.fillRect(lx - 3, ly - 90 * (0.6 + f2), 6, 90 * (0.6 + f2));
      if (C.hikari > 0.3) { glow(g, lx, ly - 90 * (0.6 + f2), 60 * (0.6 + f2), 'rgba(255,240,200,' + C.hikari + ')'); E.maru(g, lx, ly - 90 * (0.6 + f2), 5, '#fffbe8'); }
    }
    var pc = mixc('#8a8478', C.kage, t === 'yoru' ? 0.7 : t === 'tasogare' ? 0.6 : t === 'yuugata' ? 0.45 : 0.1);
    var poles = [X(22), X(-6)];
    poles.forEach(function (px) { g.fillStyle = pc; g.fillRect(px - 9, Y(7.5), 18, h); g.fillRect(px - 70, Y(6.6), 140, 8); g.fillRect(px - 50, Y(5.4), 100, 7); E.maru(g, px + 30, Y(5.0), 11, pc); });
    g.strokeStyle = mixc('#3a3a44', C.kage, 0.4); g.lineWidth = 3;
    [[-70, 6.6], [70, 6.6], [-50, 5.4], [50, 5.4]].forEach(function (o, i) {
      g.beginPath(); g.moveTo(-10, Y(o[1] - 0.6)); g.quadraticCurveTo((-10 + poles[0] + o[0]) / 2, Y(o[1] - 1.4), poles[0] + o[0], Y(o[1]));
      g.quadraticCurveTo((poles[0] + poles[1]) / 2 + o[0], Y(o[1] - 1.6), poles[1] + o[0], Y(o[1]));
      g.quadraticCurveTo((poles[1] + o[0] + w) / 2, Y(o[1] - 1.3), w + 10, Y(o[1] - 0.4)); g.stroke();
    });
    if (t === 'tasogare' || t === 'yoru') { g.fillStyle = grad(g, Y(4), h, [[0, 'rgba(255,190,120,0)'], [1, 'rgba(255,190,120,' + (t === 'yoru' ? 0.12 : 0.1) + ')']]); g.fillRect(0, Y(4), w, h - Y(4)); }
    if (t === 'yuugata') { g.fillStyle = 'rgba(255,170,110,0.12)'; g.fillRect(0, 0, w, h); }
  };
})();
