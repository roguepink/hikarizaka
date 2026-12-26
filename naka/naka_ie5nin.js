(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka, E = N.e, F = N.FONT;
  var J = N.JBIT, ZEN = N.ZEN;
  var HIRU = J.asa | J.hiru, YORU = J.tasogare | J.yoru, AKARUI = J.asa | J.hiru | J.yuugata;
  var T = 0.12;
  var EVR = [[118.8, 120.8, -108, -106], [122.8, 124.8, -108, -106]];
  var EV = { arm: true, t0: 0, last: 0 };
  function nakaItem(id) { var L = N.list || []; for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  function evTick(eiga) {
    if (eiga) return;
    var now = (window.performance && performance.now()) || Date.now();
    if (now - EV.last < 40) return; EV.last = now;
    var A = HZ.aruku; if (!A || !A.isOn || !A.isOn() || !A.pos) { EV.t0 = 0; return; }
    var lo = nakaItem('suzu_lobby'), up = nakaItem('suzu_ie'); if (!lo || !up) return;
    var p = A.pos(), car = -1;
    for (var i = 0; i < EVR.length; i++) { var r = EVR[i]; if (p.x > r[0] + 0.05 && p.x < r[1] - 0.05 && p.z > r[2] + 0.05 && p.z < r[3] - 0.05) car = i; }
    var lv = Math.abs(p.foot - lo.G.y) < 0.8 ? 'shita' : Math.abs(p.foot - up.G.y) < 0.8 ? 'ue' : null;
    if (car < 0 || !lv) { EV.arm = true; EV.t0 = 0; return; }
    if (!EV.arm) return;
    if (!EV.t0) { EV.t0 = now; return; }
    if (now - EV.t0 < 1100) return;
    A.place(p.x, p.z, Math.PI, lv === 'shita' ? up.G.y : lo.G.y, 0.02);
    EV.arm = false; EV.t0 = 0;
  }
  N.suzuEV = { tick: evTick, kago: EVR };
  function yuka(k, u0, v0, u1, v1, t, c, fy) { k.box((u0 + u1) / 2, (fy || 0) - 0.06, (v0 + v1) / 2, u1 - u0, 0.06, v1 - v0, { t: { t: t, s: 'shiro' }, c: c || '#ffffff', sita: 0, nashi: 'b', kado: 0 }); }
  function tenjou(k, u0, v0, u1, v1, h, t) { k.men((u0 + u1) / 2, h, (v0 + v1) / 2, u1 - u0, v1 - v0, { muki: 'd', t: t || 'tenjou', ts: 0.8, c: '#ffffff' }); }
  function kabeU(k, v, u0, u1, h, ana, o) {
    o = o || {};
    k.kabe(u0, v, u1, v, T, h, (ana || []).map(function (q) { return { s: q[0] - u0, w: q[1] - q[0], y0: q[2] || 0, y1: q[3] }; }), { t: o.t || 'kabegami', t2: o.t2 || o.t || 'kabegami', c: o.c || '#ffffff', habaki: o.habaki, y: o.y });
  }
  function kabeV(k, u, v0, v1, h, ana, o) {
    o = o || {};
    k.kabe(u, v0, u, v1, T, h, (ana || []).map(function (q) { return { s: q[0] - v0, w: q[1] - q[0], y0: q[2] || 0, y1: q[3] }; }), { t: o.t || 'kabegami', t2: o.t2 || o.t || 'kabegami', c: o.c || '#ffffff', habaki: o.habaki, y: o.y });
  }
  function garasu(k, jiku, fix, a0, a1, y0, y1, o) {
    o = o || {};
    var L = a1 - a0, mid = (a0 + a1) / 2, wc = o.wc || '#8e959a', n = o.n == null ? Math.max(1, Math.round(L / 1.6)) : o.n, fw = o.fw || 0.05;
    function bx(a, y, la, h, dep, c, opt) {
      opt = opt || {};
      if (jiku === 'u') k.box(a, y, fix, la, h, dep, { c: c, sita: 0.05, mat: opt.mat, a: opt.a, jm: opt.jm, kado: 0, t: opt.t });
      else k.box(fix, y, a, dep, h, la, { c: c, sita: 0.05, mat: opt.mat, a: opt.a, jm: opt.jm, kado: 0, t: opt.t });
    }
    bx(mid, y0, L, fw, 0.08, wc); bx(mid, y1 - fw, L, fw, 0.08, wc);
    for (var i = 0; i <= n; i++) bx(a0 + i * L / n, y0, fw, y1 - y0, 0.08, wc);
    bx(mid, y0 + fw, L, y1 - y0 - fw * 2, 0.012, o.gc || '#c4d8e0', { mat: 'tr', a: o.a == null ? 0.09 : o.a, jm: AKARUI });
    bx(mid, y0 + fw, L, y1 - y0 - fw * 2, 0.012, '#2c3654', { mat: 'tr', a: 0.3, jm: YORU });
  }
  function curtain(k, A, jiku, fix, a0, a1, yt, h, n, o) {
    o = o || {};
    var step = (a1 - a0) / n, dep = o.dep || 0.05, reg = A.get(o.t || 'shiro'), ts = reg.m;
    for (var i = 0; i < n; i++) {
      var aa = a0 + i * step, ab = aa + step, f0 = (i % 2) ? dep : 0, f1 = (i % 2) ? 0 : dep, P;
      if (jiku === 'v') P = [[fix + f0, yt - h, aa], [fix + f1, yt - h, ab], [fix + f1, yt, ab], [fix + f0, yt, aa]];
      else P = [[aa, yt - h, fix + f0], [ab, yt - h, fix + f1], [ab, yt, fix + f1], [aa, yt, fix + f0]];
      var u0 = (aa - a0) / ts[0], u1 = (ab - a0) / ts[0], vh = h / ts[1];
      var nn = jiku === 'v' ? [o.muki || -1, 0, 0] : [0, 0, o.muki || -1];
      var c0 = N.rgb(o.c || '#ffffff'), dk = (i % 2) ? 0.86 : 1.0;
      k.b[o.mat || 'op'].quad(P, nn[0], nn[1], nn[2], [[u0, 0], [u1, 0], [u1, vh], [u0, vh]], reg.rect, [c0[0] * dk, c0[1] * dk, c0[2] * dk], o.a == null ? 1 : o.a, 0, k.bit, o.jm == null ? ZEN : o.jm);
    }
  }
  function ueki(k, u, v, s, o) {
    o = o || {}; s = s || 1; var y = o.y || 0;
    k.tsutsu(u, y, v, 0.26 * s, 0.42 * s, { n: 12, r2: 0.3 * s, c: o.hachi || '#e9e4da', kage: 0.3, yuka: y });
    k.tsutsu(u, y + 0.38 * s, v, 0.26 * s, 0.04, { n: 12, c: '#6d5a45' });
    k.tsutsu(u, y + 0.4 * s, v, 0.025, 0.5 * s, { n: 5, c: '#6a5a40' });
    var cs = ['#5f8a5a', '#6f9a62', '#557d52', '#7aa66c'];
    [[0, 1.0, 0, 0.36], [0.16, 1.25, 0.08, 0.28], [-0.14, 1.2, -0.1, 0.3], [0.05, 1.45, -0.05, 0.24], [-0.06, 0.8, 0.14, 0.26]].forEach(function (q, i) {
      k.tama(u + q[0] * s, y + q[1] * s, v + q[2] * s, q[3] * s, q[3] * 0.9 * s, q[3] * s, { n: 8, c: cs[i % 4] });
    });
  }
  function sofa(k, u, v, L, muki, o) {
    o = o || {}; var s = muki === 'e' ? 1 : -1, c = o.c || '#8e8a86', t = o.t || 'shiro', D = o.D || 0.85, y = o.y || 0;
    var ub = u - s * (D / 2 - 0.1);
    k.box(u, y + 0.08, v, D, 0.32, L, { c: c, t: t, kage: 0.3, yuka: y });
    k.box(u + s * 0.06, y + 0.4, v, D - 0.24, 0.12, L - 0.3, { c: c, t: t });
    k.box(ub, y + 0.4, v, 0.2, 0.42, L, { c: c, t: t });
    [-1, 1].forEach(function (e) { k.box(u, y + 0.08, v + e * (L / 2 - 0.08), D, 0.52, 0.16, { c: c, t: t }); });
    [-1, 1].forEach(function (e) { [-1, 1].forEach(function (f) { k.box(u + f * (D / 2 - 0.06), y, v + e * (L / 2 - 0.06), 0.04, 0.08, 0.04, { c: '#3c3530' }); }); });
    if (o.cushion) o.cushion.forEach(function (q) { k.box(ub + s * 0.18, y + 0.5, v + q[0], 0.14, 0.38, 0.4, { c: q[1], rz: s * 0.18, t: q[2] }); });
  }
  function isu(k, u, v, kaku, c, o) {
    o = o || {}; var cs = Math.cos(kaku), sn = Math.sin(kaku), bu = u - cs * 0.2, bv = v - sn * 0.2, y = o.y || 0;
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) { k.box(u + q[0] * 0.18, y, v + q[1] * 0.18, 0.035, 0.45, 0.035, { c: o.ashi || '#5a3e2c' }); });
    k.box(u, y + 0.43, v, 0.44, 0.05, 0.44, { c: c, t: o.t });
    k.box(bu, y + 0.47, bv, Math.abs(sn) > 0.5 ? 0.4 : 0.04, 0.4, Math.abs(sn) > 0.5 ? 0.04 : 0.4, { c: o.se || c, t: o.t });
  }
  function waku(k, jiku, fix, a0, a1, h, c, dep) {
    var w = 0.06, d = dep || T + 0.03, m = (a0 + a1) / 2;
    if (jiku === 'u') { k.box(a0 - w / 2, 0, fix, w, h + w, d, { c: c }); k.box(a1 + w / 2, 0, fix, w, h + w, d, { c: c }); k.box(m, h, fix, a1 - a0 + w * 2, w, d, { c: c }); }
    else { k.box(fix, 0, a0 - w / 2, d, h + w, w, { c: c }); k.box(fix, 0, a1 + w / 2, d, h + w, w, { c: c }); k.box(fix, h, m, d, w, a1 - a0 + w * 2, { c: c }); }
  }
  function moyouLobby(A) {
    moyouEV(A);
    A.add('l_kabe', 256, 256, function (g, w, h) {
      E.fill(g, '#ddd5c8', 0, 0, w, h); E.tsubu(g, w, h, 1200, '#c2b8a8', 0.3, 1, 7);
      g.fillStyle = 'rgba(120,110,95,0.35)'; g.fillRect(0, 0, w, 2); g.fillRect(0, h / 2, w, 1.5); g.fillRect(0, 0, 2, h); g.fillRect(w / 2, h / 2, 1.5, h / 2); g.fillRect(w / 4, 0, 1.5, h / 2);
    }, 1.2);
    A.add('l_kabe2', 256, 256, function (g, w, h) { E.fill(g, '#cbc2b2', 0, 0, w, h); E.tsubu(g, w, h, 1000, '#a89e8c', 0.3, 1, 9); g.fillStyle = 'rgba(90,80,66,0.35)'; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h); g.fillRect(w / 2, 0, 1.5, h); }, 1.2);
    A.add('l_ki', 256, 256, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#c29464', ita: 8, seed: 11 });
      g.fillStyle = 'rgba(50,32,20,0.55)'; for (var i = 0; i < 8; i++) g.fillRect(i * w / 8, 0, 4, h);
    }, 1.0);
    A.add('l_sofa', 64, 64, function (g, w, h) { E.fill(g, '#8f8b86', 0, 0, w, h); E.tsubu(g, w, h, 500, '#6f6a64', 0.35, 1, 13); }, 0.5);
    A.add('l_rug', 256, 192, function (g, w, h) {
      E.fill(g, '#b7aa98', 0, 0, w, h); E.tsubu(g, w, h, 1500, '#9e917e', 0.3, 1, 15);
      g.strokeStyle = 'rgba(80,70,58,0.45)'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 2; g.strokeRect(26, 26, w - 52, h - 52);
    }, 1, true);
    A.add('l_e', 256, 320, function (g, w, h) {
      E.fill(g, '#f3eee4', 0, 0, w, h);
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#bcd2e2'); gr.addColorStop(0.55, '#eadfcf'); gr.addColorStop(1, '#d9b99a');
      g.fillStyle = gr; g.fillRect(16, 16, w - 32, h - 32);
      g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.arc(w * 0.62, h * 0.34, 38, 0, 7); g.fill();
      g.fillStyle = 'rgba(70,110,140,0.5)'; g.beginPath(); g.moveTo(16, h * 0.62); g.bezierCurveTo(w * 0.3, h * 0.52, w * 0.6, h * 0.7, w - 16, h * 0.58); g.lineTo(w - 16, h - 16); g.lineTo(16, h - 16); g.fill();
      g.fillStyle = 'rgba(150,100,70,0.35)'; g.beginPath(); g.moveTo(16, h * 0.8); g.bezierCurveTo(w * 0.4, h * 0.72, w * 0.7, h * 0.86, w - 16, h * 0.78); g.lineTo(w - 16, h - 16); g.lineTo(16, h - 16); g.fill();
    }, 1, true);
    A.add('l_post', 256, 256, function (g, w, h) {
      E.fill(g, '#9aa2a6', 0, 0, w, h);
      for (var i = 0; i < 6; i++) for (var j = 0; j < 8; j++) {
        var x = 6 + i * 41, y = 6 + j * 31; E.fill(g, '#c9cfd2', x, y, 37, 27); E.fill(g, '#7d858a', x + 8, y + 6, 21, 3); E.fill(g, '#f4f2ec', x + 12, y + 16, 13, 6);
      }
    }, 1, true);
    A.add('l_takuhai', 256, 256, function (g, w, h) {
      E.fill(g, '#6f777c', 0, 0, w, h);
      [[0, 0, 1, 1], [0, 1, 1, 1], [0, 2, 1, 2], [1, 0, 1, 1], [1, 2, 1, 2], [2, 0, 1, 2], [2, 2, 1, 1], [2, 3, 1, 1]].forEach(function (q) {
        var x = 6 + q[0] * 83, y = 6 + q[1] * 61; E.fill(g, '#b7bfc4', x, y, 79, q[3] * 61 - 4); E.fill(g, '#5e666b', x + 64, y + 10, 6, 18);
      });
      E.fill(g, '#2f3a44', 95, 72, 71, 50); E.fill(g, '#6fa0c0', 101, 78, 59, 22);
      for (var b = 0; b < 6; b++) E.maru(g, 106 + (b % 3) * 20, 108 + Math.floor(b / 3) * 8, 3, '#d9dde0');
    }, 1, true);
    A.add('l_panel', 64, 128, function (g, w, h) {
      E.fill(g, '#2e3438', 0, 0, w, h); E.fill(g, '#7fb0cc', 10, 12, 44, 30);
      for (var b = 0; b < 12; b++) E.maru(g, 17 + (b % 3) * 15, 60 + Math.floor(b / 3) * 14, 4.5, '#dfe3e6');
      E.maru(g, 32, 118, 5, '#8fd18a');
    }, 1, true);
  }
  function moyouEV(A) {
    A.add('l_yuka', 256, 256, function (g, w, h) {
      E.tile(g, w, h, 2, 2, '#e8dfcf', '#cbbfaa', 0.05, 3); E.tsubu(g, w, h, 900, '#b9ad98', 0.22, 1, 5);
      g.strokeStyle = 'rgba(160,145,120,0.18)'; g.lineWidth = 1.2;
      for (var i = 0; i < 5; i++) { g.beginPath(); g.moveTo(i * 60, 0); g.bezierCurveTo(i * 60 + 30, 80, i * 60 - 20, 160, i * 60 + 40, 256); g.stroke(); }
    }, 1.8);
    A.add('l_stain', 128, 128, function (g, w, h) {
      E.fill(g, '#c3c8cb', 0, 0, w, h); for (var x = 0; x < w; x++) { g.fillStyle = 'rgba(255,255,255,' + (0.05 + 0.12 * Math.abs(Math.sin(x * 1.7))) + ')'; g.fillRect(x, 0, 1, h); }
    }, 1.0);
    A.add('l_ev_hyouji', 128, 32, function (g, w, h) {
      E.fill(g, '#1f2428', 0, 0, w, h);
      g.fillStyle = '#ffcf7a'; g.beginPath(); g.moveTo(44, 22); g.lineTo(52, 10); g.lineTo(60, 22); g.fill();
      g.fillStyle = '#5a5f63'; g.beginPath(); g.moveTo(68, 10); g.lineTo(76, 22); g.lineTo(84, 10); g.fill();
    }, 1, true);
    A.add('l_matto', 128, 64, function (g, w, h) { E.fill(g, '#55585a', 0, 0, w, h); g.fillStyle = 'rgba(30,30,30,0.5)'; for (var x = 0; x < w; x += 6) g.fillRect(x, 0, 2, h); }, [1.0, 0.5]);
    A.add('l_botan', 64, 128, function (g, w, h) {
      E.fill(g, '#b9bfc3', 0, 0, w, h);
      for (var b = 0; b < 10; b++) { E.maru(g, 22 + (b % 2) * 20, 20 + Math.floor(b / 2) * 18, 6, '#eef0f1'); E.maru(g, 22 + (b % 2) * 20, 20 + Math.floor(b / 2) * 18, 3, '#9aa0a4'); }
      E.maru(g, 32, 112, 6, '#e8b45a');
    }, 1, true);
  }
  function moyouIe(A) {
    A.add('u_carpet', 128, 128, function (g, w, h) {
      E.fill(g, '#7f766a', 0, 0, w, h); E.tsubu(g, w, h, 900, '#6a6256', 0.4, 1, 21);
      g.strokeStyle = 'rgba(200,185,160,0.22)'; g.lineWidth = 2; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w, h / 2); g.lineTo(w / 2, h); g.lineTo(0, h / 2); g.closePath(); g.stroke();
    }, 1.0);
    A.add('u_rkabe', 128, 128, function (g, w, h) { E.fill(g, '#ebe3d4', 0, 0, w, h); g.strokeStyle = 'rgba(180,165,140,0.12)'; for (var i = 0; i < w; i += 3) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); } E.tsubu(g, w, h, 400, '#cfc3ad', 0.3, 1, 23); }, 0.8);
    A.add('u_door', 128, 256, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#6b5040', ita: 1, seed: 25 }); g.strokeStyle = 'rgba(40,25,15,0.4)'; g.lineWidth = 3; g.strokeRect(10, 10, w - 20, h - 20);
      E.fill(g, '#b9b2a6', w - 26, h * 0.48, 8, 30); E.fill(g, '#f2eee6', w / 2 - 18, 30, 36, 14);
    }, 1, true);
    A.add('u_fl', 256, 256, function (g, w, h) { E.mokume(g, w, h, { iro: '#d6b68c', ita: 8, seed: 27, tsugime: true }); }, 1.2);
    A.add('u_doma', 128, 128, function (g, w, h) { E.tile(g, w, h, 2, 2, '#9c9890', '#7c786f', 0.06, 29); E.tsubu(g, w, h, 500, '#6f6b63', 0.3, 1, 30); }, 0.6);
    A.add('u_soto', 128, 128, function (g, w, h) { E.tile(g, w, h, 4, 8, '#ece9e2', '#d6d2c8', 0.04, 31); }, 0.6);
    var HON_DAI = ['ほし', 'はな', 'うみ', 'むし', 'そら', 'ことば', 'きせつ', 'うた', 'どうぶつ', 'さんすう'];
    var HON_DAI_K = ['辞典', '地図', '百科', '名作'];
    function hon(name, seed, kuro) {
      A.add(name, 256, 64, function (g, w, h) {
        var R = N.rand(seed), R2 = N.rand(seed + 500), x = 0, cs = kuro ? ['#2f3a4f', '#5a3a3a', '#3e5a4a', '#6a5a3e', '#40405a', '#7a6a58'] : ['#c9b48a', '#a9c2c9', '#d8c3d6', '#9aa8bf', '#e0d6c0', '#b7a6d6', '#c98f7a', '#8fb39b', '#e6e1d4'];
        var DL = kuro ? HON_DAI_K : HON_DAI;
        g.clearRect(0, 0, w, h);
        while (x < w - 4) {
          var bw = 6 + R() * 12, bh = h * (0.7 + R() * 0.3); g.fillStyle = cs[(R() * cs.length) | 0]; g.fillRect(x, h - bh, bw - 1, bh);
          g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 2, h - bh + 6, bw - 5, 2); g.fillRect(x + 2, h - 12, bw - 5, 2);
          var fs = Math.min(bw - 3, 12), nMax = Math.floor((bh - 22) / (fs * 1.04));
          if (bw >= 12) {
            var ok = DL.filter(function (t) { return t.length <= nMax; });
            if (ok.length) E.teji(g, ok[(R2() * ok.length) | 0], x + (bw - 1) / 2, h - bh + 10, fs, kuro ? 'rgba(244,236,216,0.92)' : 'rgba(40,40,52,0.78)', { font: 'maru', w: 600, tate: true, kata: 0, yure: 0 });
          }
          x += bw;
        }
      }, 1, true);
    }
    hon('u_hon_a', 41, false); hon('u_hon_b', 42, false); hon('u_hon_c', 43, true); hon('u_hon_d', 44, false);
    A.add('u_jikan', 192, 128, function (g, w, h) {
      E.fill(g, '#fbfaf6', 0, 0, w, h); E.fill(g, '#cbbfe2', 0, 0, w, 20); E.ji(g, 'じかんわり', w / 2, 15, 12, '#3d3557', { align: 'center' });
      var d = ['月', '火', '水', '木', '金'], s = ['こくご', 'さんすう', 'りか', 'しゃかい', 'たいいく', 'おんがく', 'ずこう', 'えいご'], R = N.rand(45);
      g.strokeStyle = 'rgba(80,70,110,0.45)'; g.lineWidth = 1;
      for (var i = 0; i <= 5; i++) { g.beginPath(); g.moveTo(22 + i * 34, 22); g.lineTo(22 + i * 34, h - 4); g.stroke(); }
      for (var j = 0; j <= 6; j++) { g.beginPath(); g.moveTo(4, 34 + j * 15); g.lineTo(w - 0, 34 + j * 15); g.stroke(); }
      d.forEach(function (x, i) { E.ji(g, x, 39 + i * 34, 31, 10, '#3d3557', { align: 'center' }); });
      for (var r = 0; r < 6; r++) { E.ji(g, String(r + 1), 13, 45 + r * 15, 9, '#6a6380', { align: 'center' }); for (var c = 0; c < 5; c++) E.ji(g, s[(R() * s.length) | 0], 39 + c * 34, 45 + r * 15, 7, '#3d3557', { align: 'center', w: 500, max: 32 }); }
    }, 1, true);
    function hyoushi(name, ttl, c) {
      A.add(name, 64, 90, function (g, w, h) { E.fill(g, '#fbfaf4', 0, 0, w, h); E.fill(g, c, 0, 0, w, 30); E.ji(g, ttl, w / 2, 21, 13, '#ffffff', { align: 'center', max: 58 }); E.fill(g, c, 8, 70, w - 16, 4); E.maru(g, w / 2, 52, 9, c); }, 1, true);
    }
    hyoushi('u_text_a', 'さんすう', '#4a78b0'); hyoushi('u_text_b', 'こくご', '#b0504a'); hyoushi('u_text_c', 'りか', '#4a9a6a');
    A.add('u_lav', 64, 64, function (g, w, h) { E.fill(g, '#b7a6d6', 0, 0, w, h); E.tsubu(g, w, h, 300, '#9d8cc0', 0.35, 1, 47); }, 0.4);
    A.add('u_futon', 128, 128, function (g, w, h) { E.fill(g, '#f8f6f2', 0, 0, w, h); g.fillStyle = 'rgba(183,166,214,0.55)'; for (var y = 10; y < h; y += 32) g.fillRect(0, y, w, 5); E.tsubu(g, w, h, 300, '#e0dcd4', 0.3, 1, 49); }, 0.8);
    A.add('u_curtain', 64, 64, function (g, w, h) { E.fill(g, '#ddd2ec', 0, 0, w, h); E.tsubu(g, w, h, 200, '#c8bcdc', 0.3, 1, 51); }, 0.5);
    A.add('u_curtain_b', 64, 64, function (g, w, h) { E.fill(g, '#e2d8c6', 0, 0, w, h); E.tsubu(g, w, h, 200, '#cdbfa8', 0.3, 1, 52); }, 0.5);
    A.add('u_lace', 64, 64, function (g, w, h) { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.75)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(220,215,205,0.9)'; for (var i = 0; i < w; i += 8) { g.beginPath(); g.arc(i + 4, 8, 3, 0, 7); g.stroke(); } }, 0.3);
    A.add('u_rug', 256, 256, function (g, w, h) { E.fill(g, '#d9cfbf', 0, 0, w, h); E.tsubu(g, w, h, 2000, '#c2b6a2', 0.3, 1, 53); g.strokeStyle = 'rgba(120,105,85,0.35)'; g.lineWidth = 5; g.strokeRect(12, 12, w - 24, h - 24); }, 1, true);
    A.add('u_rug_suzu', 128, 128, function (g, w, h) { E.fill(g, '#ddd6e6', 0, 0, w, h); E.tsubu(g, w, h, 800, '#c4bad4', 0.35, 1, 55); for (var i = 0; i < 18; i++) E.maru(g, 10 + (i % 6) * 21, 20 + Math.floor(i / 6) * 40, 3, 'rgba(255,255,255,0.7)'); }, 1, true);
    A.add('u_sofa', 64, 64, function (g, w, h) { E.fill(g, '#cbc2b4', 0, 0, w, h); E.tsubu(g, w, h, 500, '#b2a896', 0.35, 1, 57); }, 0.5);
    A.add('u_walnut', 256, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#76513a', ita: 3, yoko: true, seed: 59 }); }, 1.2);
    A.add('u_kit', 128, 128, function (g, w, h) { E.fill(g, '#f3f1ec', 0, 0, w, h); g.fillStyle = 'rgba(150,140,125,0.35)'; g.fillRect(0, 0, 2, h); g.fillRect(w / 2, 0, 1.5, h); g.fillStyle = 'rgba(120,110,100,0.5)'; g.fillRect(w / 2 - 22, 10, 18, 3); g.fillRect(w - 22, 10, 18, 3); }, 0.9);
    A.add('u_ishi', 128, 128, function (g, w, h) { E.fill(g, '#f1eee8', 0, 0, w, h); E.tsubu(g, w, h, 400, '#d4cec4', 0.3, 1, 61); g.strokeStyle = 'rgba(170,160,150,0.25)'; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(40, 50, 80, 10, 128, 60); g.stroke(); }, 0.9);
    A.add('u_e', 256, 320, function (g, w, h) {
      E.fill(g, '#f6f3ec', 0, 0, w, h);
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d7e3ee'); gr.addColorStop(0.5, '#e8eef2'); gr.addColorStop(0.52, '#8fb2c8'); gr.addColorStop(1, '#5e8aa8');
      g.fillStyle = gr; g.fillRect(20, 20, w - 40, h - 40); g.fillStyle = 'rgba(255,250,235,0.7)'; g.beginPath(); g.arc(w * 0.3, h * 0.3, 22, 0, 7); g.fill();
    }, 1, true);
    A.add('u_shashin', 96, 72, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a8cbe6'); gr.addColorStop(0.6, '#e9eef0'); gr.addColorStop(0.62, '#6fa0b8'); gr.addColorStop(1, '#4d7f98');
      g.fillStyle = gr; g.fillRect(0, 0, w, h); E.fill(g, '#5c7a5a', 0, h * 0.5, w * 0.35, h * 0.12);
    }, 1, true);
    A.add('u_tango', 64, 32, function (g, w, h) { E.fill(g, '#fdfcf8', 0, 0, w, h); g.fillStyle = 'rgba(90,90,120,0.5)'; g.fillRect(10, 12, 40, 2); g.fillRect(10, 19, 28, 2); E.maru(g, 6, 6, 3, '#b7a6d6'); }, 1, true);
    A.add('u_peji', 128, 96, function (g, w, h) {
      E.fill(g, '#fbf8f0', 0, 0, w, h); g.fillStyle = 'rgba(120,110,100,0.18)'; g.fillRect(w / 2 - 2, 0, 4, h);
      g.fillStyle = 'rgba(80,80,90,0.42)';
      for (var c = 0; c < 2; c++) for (var r = 0; r < 9; r++) g.fillRect(c * 64 + 8, 10 + r * 9, (r % 4 === 3 ? 30 : 48), 2);
    }, 1, true);
    A.add('u_seiza', 128, 96, function (g, w, h) {
      E.fill(g, '#1f2a4a', 0, 0, w, h); E.fill(g, '#c9b8e6', 0, 0, 8, h);
      var P = [[34, 26], [52, 38], [70, 30], [86, 50], [64, 66], [44, 58]];
      g.strokeStyle = 'rgba(230,226,250,0.6)'; g.lineWidth = 1.2; g.beginPath(); P.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.stroke();
      P.forEach(function (q) { E.maru(g, q[0], q[1], 2.6, '#fff6d8'); });
      [[20, 80], [104, 18], [110, 80], [96, 70], [24, 14]].forEach(function (q) { E.maru(g, q[0], q[1], 1.2, '#e6e2fa'); });
    }, 1, true);
    A.add('u_chikyu', 128, 64, function (g, w, h) {
      E.fill(g, '#6fa8cf', 0, 0, w, h); g.fillStyle = '#d8c98e';
      [[18, 14, 22, 18], [30, 36, 12, 18], [56, 12, 26, 16], [62, 30, 14, 18], [92, 14, 24, 14], [100, 40, 12, 8]].forEach(function (q) { g.beginPath(); g.ellipse(q[0], q[1], q[2] / 2, q[3] / 2, 0.3, 0, 7); g.fill(); });
    }, 1, true);
    A.add('u_hijou', 128, 64, function (g, w, h) {
      E.fill(g, '#2f9a5a', 0, 0, w, h); E.fill(g, '#ffffff', 74, 10, 40, 44); E.fill(g, '#2f9a5a', 80, 16, 28, 38);
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(40, 16, 6, 0, 7); g.fill(); g.fillRect(34, 24, 12, 16); g.fillRect(26, 40, 8, 14); g.fillRect(46, 40, 8, 14);
    }, 1, true);
    A.add('u_kurozetto', 128, 256, function (g, w, h) { E.fill(g, '#f6f4ef', 0, 0, w, h); g.fillStyle = 'rgba(150,140,130,0.35)'; g.fillRect(w / 2 - 1, 0, 2, h); g.fillRect(0, 0, 2, h); g.fillStyle = '#c9c2b6'; g.fillRect(w / 2 - 12, h / 2 - 20, 4, 40); g.fillRect(w / 2 + 8, h / 2 - 20, 4, 40); }, 1, true);
    A.add('u_tobira', 128, 256, function (g, w, h) { E.fill(g, '#f4f1ea', 0, 0, w, h); g.strokeStyle = 'rgba(150,140,125,0.35)'; g.lineWidth = 2; g.strokeRect(14, 14, w - 28, h - 28); E.fill(g, '#b9b2a6', w - 24, h * 0.48, 14, 5); }, 1, true);
  }
  function jikanSet(sw0) {
    return function (t) {
      var P = {
        asa: { sora: '#c6c8d8', yuka: '#8e8698', k: 0.95, iro: '#fffaf3', sai: 1.08, addK: 1.2, mado: { s: [0.9, 0.9, 0.95, 0.8], e: [1.0, 0.9, 0.76, 1.1] }, sw: sw0.asa },
        hiru: { sora: '#cccede', yuka: '#968ea2', k: 1.0, iro: '#ffffff', sai: 1.06, addK: 0.7, mado: { s: [1.0, 0.98, 0.94, 1.05], e: [0.9, 0.93, 1.0, 0.85] }, sw: sw0.hiru },
        yuugata: { sora: '#b2a9b0', yuka: '#82766f', k: 0.9, iro: '#fff2e6', sai: 1.1, addK: 1.0, mado: { s: [1.0, 0.7, 0.5, 0.85], e: [0.62, 0.62, 0.86, 0.55] }, sw: sw0.yuugata },
        tasogare: { sora: '#686e8c', yuka: '#4a4c5e', k: 0.8, iro: '#f6f4f4', sai: 1.05, addK: 1.0, mado: { s: [0.6, 0.5, 0.66, 0.6], e: [0.42, 0.47, 0.82, 0.55] }, sw: sw0.tasogare },
        yoru: { sora: '#58607e', yuka: '#383c52', k: 0.72, iro: '#f6f6fc', sai: 1.0, addK: 1.0, mado: { s: [0.22, 0.27, 0.46, 0.4], e: [0.2, 0.26, 0.48, 0.4] }, sw: sw0.yoru }
      };
      return P[t] || P.hiru;
    };
  }
  N.heya.suzu_lobby = function (S) {
    var A = S.A; moyouLobby(A);
    var B = { lobby: 1, hall: 2, kaze: 4 }, CH = 3.6;
    var SW = { dl: 0, hall: 1, kago: 2, fuuyo: 3, ma: 4 };
    var kL = S.heya(B.lobby, 'lobby'), kH = S.heya(B.hall, 'ev_hall'), kK = S.heya(B.kaze, 'kazeyoke');
    kL.kado = 0.01; kH.kado = 0; kK.kado = 0.008;
    yuka(kL, 6, 11, 18, 20.8, 'l_yuka'); yuka(kL, 6, 20.8, 9.6, 24, 'l_yuka'); yuka(kL, 14.4, 20.8, 18, 24, 'l_yuka');
    yuka(kK, 9.6, 20.8, 14.4, 24, 'l_yuka'); kK.men(12, 0.006, 23.2, 2.2, 1.2, { muki: 'u', t: 'l_matto', ts: [1.0, 0.5] });
    yuka(kH, 8, 8, 16, 11, 'l_yuka'); yuka(kH, 9, 6, 11, 8, 'l_yuka'); yuka(kH, 13, 6, 15, 8, 'l_yuka');
    tenjou(kL, 6, 11, 18, 20.8, CH); tenjou(kL, 6, 20.8, 9.6, 24, CH); tenjou(kL, 14.4, 20.8, 18, 24, CH);
    tenjou(kK, 9.6, 20.8, 14.4, 24, 3.0); tenjou(kH, 8, 8, 16, 11, 3.0); tenjou(kH, 9, 6, 11, 8, 2.5); tenjou(kH, 13, 6, 15, 8, 2.5);
    kL.box(12, CH - 0.12, 11.3, 11.4, 0.12, 0.5, { c: '#f2efe8', kado: 0 }); kL.box(12, CH - 0.12, 23.7, 11.4, 0.12, 0.5, { c: '#f2efe8', kado: 0 });
    [8.5, 12, 15.5].forEach(function (u) { [13.5, 16.5, 19.5].forEach(function (v) { kL.tsutsu(u, CH - 0.01, v, 0.09, 0.012, { n: 10, c: '#fff8e8', e: 2 + SW.dl }); }); });
    kabeV(kL, 6, 11, 24, CH, [], { t: 'l_ki', t2: 'l_kabe', habaki: '#6a5a48' });
    kabeV(kL, 18, 11, 24, CH, [], { t: 'l_kabe', t2: 'l_kabe', habaki: '#8a8072' });
    kabeU(kL, 11, 6, 18, CH, [[8.6, 15.4, 0, 3.0]], { t: 'l_kabe2', t2: 'l_kabe', habaki: '#8a8072' });
    kabeV(kL, 9.6, 20.8, 24, CH, [], { t: 'l_kabe', t2: 'l_kabe', habaki: '#8a8072' });
    kabeV(kL, 14.4, 20.8, 24, CH, [], { t: 'l_kabe', t2: 'l_kabe', habaki: '#8a8072' });
    kL.box(12, 3.0, 20.8, 4.8, CH - 3.0, T, { t: 'l_kabe', c: '#ffffff', kado: 0 });
    garasu(kL, 'u', 24, 6, 9.6, 0, 3.4, { n: 2, gc: '#7a909e', a: 0.3 }); garasu(kL, 'u', 24, 14.4, 18, 0, 3.4, { n: 2, gc: '#7a909e', a: 0.3 });
    kL.box(7.8, 3.4, 24, 3.6, CH - 3.4, T, { c: '#d8d2c6', kado: 0 }); kL.box(16.2, 3.4, 24, 3.6, CH - 3.4, T, { c: '#d8d2c6', kado: 0 });
    kL.box(12, CH, 24.05, 12.2, 0.9, 0.12, { c: '#d8d2c6', kado: 0 });
    garasu(kK, 'u', 24, 9.6, 11, 0, 3.0, { n: 1, gc: '#7a909e', a: 0.3 }); garasu(kK, 'u', 24, 13, 14.4, 0, 3.0, { n: 1, gc: '#7a909e', a: 0.3 });
    kK.box(12, 2.4, 24, 2.0, 0.6, 0.1, { c: '#8e959a', kado: 0 });
    garasu(kK, 'u', 24.06, 10.0, 11.0, 0, 2.4, { n: 1, fw: 0.04 }); garasu(kK, 'u', 24.06, 13.0, 14.0, 0, 2.4, { n: 1, fw: 0.04 });
    kK.box(12, 3.0, 24, 4.8, 0.6, T, { c: '#d8d2c6', kado: 0 });
    garasu(kK, 'u', 20.8, 9.6, 11.2, 0, 3.0, { n: 1 }); garasu(kK, 'u', 20.8, 12.8, 14.4, 0, 3.0, { n: 1 });
    kK.box(12, 2.3, 20.8, 1.6, 0.7, 0.1, { c: '#8e959a', kado: 0 });
    garasu(kK, 'u', 20.74, 10.4, 11.2, 0, 2.3, { n: 1, fw: 0.04 }); garasu(kK, 'u', 20.74, 12.8, 13.6, 0, 2.3, { n: 1, fw: 0.04 });
    kK.box(14.25, 0.25, 22.4, 0.24, 1.7, 2.6, { c: '#9aa2a6', kado: 0 }); kK.men(14.125, 1.1, 22.4, 2.56, 1.66, { muki: 'l', t: 'l_post' });
    kK.box(9.88, 0, 22.4, 0.5, 2.05, 2.6, { c: '#6f777c', kado: 0 }); kK.men(10.135, 1.02, 22.4, 2.56, 2.0, { muki: 'r', t: 'l_takuhai' });
    kK.box(10.72, 0, 21.15, 0.28, 1.15, 0.22, { c: '#8e959a' }); kK.men(10.72, 1.32, 21.04, 0.22, 0.4, { muki: 'f', t: 'l_panel', rx: 0.35 });
    kK.box(13.45, 1.15, 21.15, 0.3, 0.06, 0.26, { c: '#7a8186' });
    kL.men(8.0, 0.008, 16.0, 3.6, 3.0, { muki: 'u', t: 'l_rug' });
    sofa(kL, 6.55, 16.0, 2.2, 'e', { t: 'l_sofa', c: '#ffffff', cushion: [[-0.55, '#d9c7a8'], [0.6, '#c2ccd4']] });
    sofa(kL, 9.45, 16.0, 2.2, 'w', { t: 'l_sofa', c: '#ffffff', cushion: [[0.5, '#d9c7a8']] });
    kL.box(8.0, 0.36, 16.0, 0.7, 0.05, 1.2, { t: 'l_kabe2', c: '#ffffff', kage: 0.3 }); kL.box(8.0, 0, 16.0, 0.5, 0.36, 1.0, { c: '#5a4a3c' });
    kL.tsutsu(8.0, 0.41, 15.7, 0.07, 0.16, { n: 10, r2: 0.05, c: '#eef0ee' }); kL.tama(8.0, 0.64, 15.7, 0.12, 0.1, 0.12, { c: '#e9c9d2' });
    ueki(kL, 6.5, 23.4, 1.15); ueki(kL, 17.5, 23.4, 1.15); ueki(kL, 6.5, 11.6, 1.0); ueki(kL, 17.5, 11.6, 1.0);
    kL.box(17.9, 0.9, 16.0, 0.05, 1.8, 3.2, { c: '#3e3a36', kado: 0 }); kL.men(17.87, 1.8, 16.0, 3.0, 1.6, { muki: 'l', t: 'l_e' });
    kL.box(17.55, 0.3, 16.0, 0.5, 0.12, 2.6, { t: 'l_ki', c: '#ffffff', kage: 0.25 }); kL.box(17.55, 0, 15.0, 0.4, 0.3, 0.1, { c: '#3e3a36' }); kL.box(17.55, 0, 17.0, 0.4, 0.3, 0.1, { c: '#3e3a36' });
    kL.hizashi([[6.4, 0.004, 23.6], [9.4, 0.004, 23.6], [9.6, 0.004, 21.8], [6.0, 0.004, 21.8]], '#b09068', J.yuugata);
    kL.hizashi([[14.6, 0.004, 23.6], [17.6, 0.004, 23.6], [18.0, 0.004, 21.9], [14.4, 0.004, 21.9]], '#8a7a60', J.hiru);
    kabeV(kH, 8, 8, 11, 3.0, [], { t: 'l_kabe2', t2: 'l_kabe2' }); kabeV(kH, 16, 8, 11, 3.0, [], { t: 'l_kabe2', t2: 'l_kabe2' });
    kabeU(kH, 8, 8, 16, 3.0, [[9.5, 10.5, 0, 2.1], [13.5, 14.5, 0, 2.1]], { t: 'l_stain', t2: 'l_kabe2', habaki: '#6a645a' });
    [10, 14].forEach(function (u) {
      waku(kH, 'u', 8, u - 0.5, u + 0.5, 2.1, '#aab0b4');
      kH.men(u, 2.42, 8.08, 0.6, 0.15, { muki: 'f', t: 'l_ev_hyouji' });
    });
    kH.box(12, 1.0, 8.07, 0.16, 0.3, 0.03, { c: '#c3c8cb' }); kH.tsutsu(12, 1.2, 8.09, 0.03, 0.02, { rx: Math.PI / 2, n: 10, c: '#ffcf7a', e: 0.8 }); kH.tsutsu(12, 1.08, 8.09, 0.03, 0.02, { rx: Math.PI / 2, n: 10, c: '#e8eaec' });
    [[9, 11], [13, 15]].forEach(function (q) {
      kabeV(kH, q[0], 6, 8, 2.5, [], { t: 'l_stain', t2: 'l_stain', habaki: false }); kabeV(kH, q[1], 6, 8, 2.5, [], { t: 'l_stain', t2: 'l_stain', habaki: false });
      kabeU(kH, 6, q[0], q[1], 2.5, [], { t: 'l_stain', t2: 'l_stain', habaki: false });
      kH.box((q[0] + q[1]) / 2, 0.9, 6.12, 1.6, 1.2, 0.01, { c: '#e6ecef', kado: 0 });
      kH.box((q[0] + q[1]) / 2, 0.85, 6.15, 1.7, 0.04, 0.05, { c: '#9aa0a4', kado: 0 });
      kH.men(q[1] - 0.075, 1.2, 7.6, 0.25, 0.5, { muki: 'l', t: 'l_botan' });
      kH.box((q[0] + q[1]) / 2, 2.46, 7, 1.2, 0.03, 1.2, { c: '#fff8ee', e: 2 + SW.kago, kado: 0 });
    });
    var lamps = [
      { p: [12, 3.0, 25.5], mado: 's', r: 16, heya: B.lobby | B.kaze, i: 1.0 },
      { p: [8.5, 3.3, 14.5], c: '#ffe8c8', i: 0.55, r: 7, heya: B.lobby, sw: 'dl' },
      { p: [15.5, 3.3, 14.5], c: '#ffe8c8', i: 0.55, r: 7, heya: B.lobby, sw: 'dl' },
      { p: [8.5, 3.3, 19.5], c: '#ffe8c8', i: 0.5, r: 7, heya: B.lobby, sw: 'dl' },
      { p: [15.5, 3.3, 19.5], c: '#ffe8c8', i: 0.5, r: 7, heya: B.lobby, sw: 'dl' },
      { p: [17.6, 2.2, 16.0], c: '#ffdcae', i: 0.45, r: 3.5, heya: B.lobby, sw: 'ma' },
      { p: [12, 2.8, 22.4], c: '#fff2dc', i: 0.6, r: 4.5, heya: B.kaze | B.lobby, sw: 'fuuyo' },
      { p: [10, 2.8, 9.6], c: '#fff0d8', i: 0.6, r: 4.5, heya: B.hall, sw: 'hall' },
      { p: [14, 2.8, 9.6], c: '#fff0d8', i: 0.6, r: 4.5, heya: B.hall, sw: 'hall' },
      { p: [10, 2.3, 7], c: '#fff6ea', i: 0.7, r: 2.6, heya: B.hall, sw: 'kago' },
      { p: [14, 2.3, 7], c: '#fff6ea', i: 0.7, r: 2.6, heya: B.hall, sw: 'kago' }
    ];
    var ON = { dl: 0.7, hall: 1, kago: 1, fuuyo: 0.8, ma: 0.5 };
    var sw0 = { asa: ON, hiru: ON, yuugata: { dl: 0.9, hall: 1, kago: 1, fuuyo: 1, ma: 0.8 }, tasogare: { dl: 1.1, hall: 1, kago: 1, fuuyo: 1, ma: 1 }, yoru: { dl: 1.2, hall: 1, kago: 1, fuuyo: 1, ma: 1 } };
    var kamera = [
      { id: 'suzu_lobby', namae: '風除室(オートロックの盤・宅配ボックス・ガラスの奥にロビーのソファ)', pos: [13.6, 1.45, 23.6], mi: [10.9, 1.15, 20.9], fov: { tate: 62, yoko: 58 } }
    ];
    return {
      lamps: lamps, sw: SW, jikan: jikanSet(sw0), kamera: kamera, haikei: [],
      mieru: function (g, cp, eiga) { evTick(eiga); },
      heya: [
        { namae: 'ロビー', mi: [12, 1.2, 16], u: [6, 18], v: [11, 24] },
        { namae: '風除室', mi: [12, 1.2, 22.4], u: [9.6, 14.4], v: [20.8, 24] },
        { namae: 'エレベーターホール', mi: [12, 1.2, 9.5], u: [8, 16], v: [6, 11] }
      ],
      machi: { x: 109.8, z: -114, memo: 'タワーの1階の床(地面 + 0.05)に置く。回さない' }
    };
  };
  N.heya.suzu_ie = function (S) {
    var A = S.A; moyouIe(A); moyouEV(A);
    var R = N.rand(1214);
    function yure(a) { return (R() - 0.5) * 2 * (a || 0.1); }
    var B = { rouka: 1, genkan: 2, suzu: 4, ldk: 8, ev: 16 }, CH = 2.6, FY = 0.12;
    var SW = { rouka: 0, genkan: 1, suzu: 2, desk: 3, ldk: 4, pendant: 5, kago: 6, stand: 7 };
    var kR = S.heya(B.rouka, 'uchirouka'), kG = S.heya(B.genkan, 'genkan'), kS = S.heya(B.suzu, 'suzu'), kL = S.heya(B.ldk, 'ldk');
    kR.kado = 0; kG.kado = 0.008; kS.kado = 0.01; kL.kado = 0.01;
    yuka(kR, 4, 7, 20, 9.5, 'u_carpet'); tenjou(kR, 4, 7, 20, 9.5, CH);
    yuka(kR, 8, 5, 10, 7, 'l_yuka'); yuka(kR, 12, 5, 14, 7, 'l_yuka'); tenjou(kR, 8, 5, 10, 7, 2.5); tenjou(kR, 12, 5, 14, 7, 2.5);
    kabeU(kR, 7, 4, 20, CH, [[8.5, 9.5, 0, 2.1], [12.5, 13.5, 0, 2.1]], { t: 'l_stain', t2: 'u_rkabe', habaki: '#6a5a48' });
    kabeU(kR, 9.5, 4, 15.6, CH, [], { t: 'u_rkabe', t2: 'kabegami', habaki: '#6a5a48' });
    kabeU(kR, 9.5, 17.2, 20, CH, [], { t: 'u_rkabe', t2: 'kabegami', habaki: '#6a5a48' });
    kabeV(kR, 4, 7, 9.5, CH, [], { t: 'u_rkabe', t2: 'u_rkabe' }); kabeV(kR, 20, 7, 9.5, CH, [], { t: 'u_rkabe', t2: 'u_rkabe' });
    [[9, 7], [13, 7]].forEach(function (q) {
      waku(kR, 'u', q[1], q[0] - 0.5, q[0] + 0.5, 2.1, '#aab0b4'); kR.men(q[0], 2.36, q[1] + 0.08, 0.6, 0.15, { muki: 'f', t: 'l_ev_hyouji' });
    });
    kR.box(11, 1.0, 7.07, 0.16, 0.3, 0.03, { c: '#c3c8cb' }); kR.tsutsu(11, 1.2, 7.09, 0.03, 0.02, { rx: Math.PI / 2, n: 10, c: '#e8eaec' }); kR.tsutsu(11, 1.08, 7.09, 0.03, 0.02, { rx: Math.PI / 2, n: 10, c: '#ffcf7a', e: 0.8 });
    [[8, 10], [12, 14]].forEach(function (q) {
      kabeV(kR, q[0], 5, 7, 2.5, [], { t: 'l_stain', t2: 'l_stain', habaki: false }); kabeV(kR, q[1], 5, 7, 2.5, [], { t: 'l_stain', t2: 'l_stain', habaki: false });
      kabeU(kR, 5, q[0], q[1], 2.5, [], { t: 'l_stain', t2: 'l_stain', habaki: false });
      kR.box((q[0] + q[1]) / 2, 0.9, 5.12, 1.6, 1.2, 0.01, { c: '#e6ecef' }); kR.box((q[0] + q[1]) / 2, 0.85, 5.15, 1.7, 0.04, 0.05, { c: '#9aa0a4' });
      kR.men(q[1] - 0.075, 1.2, 6.6, 0.25, 0.5, { muki: 'l', t: 'l_botan' });
      kR.box((q[0] + q[1]) / 2, 2.46, 6, 1.2, 0.03, 1.2, { c: '#fff8ee', e: 2 + SW.kago });
    });
    [[6.0, 9.5, 'k'], [11.0, 9.5, 'k'], [5.3, 7, 'f'], [17.8, 7, 'f']].forEach(function (q) {
      var dz = q[2] === 'k' ? -0.07 : 0.07;
      kR.box(q[0], 0, q[1] + dz, 1.16, 2.18, 0.04, { c: '#5a4636' }); kR.men(q[0], 1.05, q[1] + dz * 1.6, 1.0, 2.1, { muki: q[2], t: 'u_door' });
      kR.box(q[0] + 0.75, 1.3, q[1] + dz * 1.4, 0.1, 0.1, 0.03, { c: '#2e3438' });
    });
    kR.men(4.07, 2.35, 8.25, 0.5, 0.25, { muki: 'r', t: 'u_hijou', e: 0.6 });
    [6.5, 11, 17].forEach(function (u) { kR.box(u, 1.75, 7.08, 0.24, 0.3, 0.06, { c: '#fff3dc', e: 2 + SW.rouka }); });
    kR.box(16.9, 0.005, 9.5 - 0.5, 0.05, 2.08, 0.98, { c: '#4e3b2e', t: 'u_door', fit: 'rl' });
    kR.box(16.84, 0.98, 9.12, 0.03, 0.03, 0.14, { c: '#b9b2a6' }); kR.box(16.96, 0.98, 9.12, 0.03, 0.03, 0.14, { c: '#b9b2a6' });
    kR.box(16.4, 2.1, 9.5, 1.2, 0.08, T + 0.02, { c: '#4e3b2e' }); kR.box(15.86, 0, 9.5, 0.08, 2.1, T + 0.02, { c: '#4e3b2e' }); kR.box(16.94, 0, 9.5, 0.08, 2.1, T + 0.02, { c: '#4e3b2e' });
    kR.box(16.4, 0, 9.5, 1.0, 0.02, T + 0.04, { c: '#8a8278' });
    yuka(kG, 15.6, 9.5, 17.2, 11.6, 'u_doma'); yuka(kG, 15.6, 11.6, 17.2, 16.4, 'u_fl', null, FY);
    tenjou(kG, 15.6, 9.5, 17.2, 16.4, CH);
    kG.box(16.4, 0, 11.62, 1.6, FY, 0.06, { c: '#c9a878', kado: 0.004 });
    kabeU(kG, 9.5, 15.6, 17.2, CH, [[15.9, 16.9, 0, 2.1]], { t: 'u_rkabe', t2: 'kabegami', habaki: '#e8e0d2' });
    kabeV(kG, 15.6, 9.5, 16.4, CH, [], { t: 'kabegami', t2: 'kabegami', habaki: '#e8e0d2' });
    kabeV(kG, 17.2, 12.5, 16.4, CH, [], { t: 'kabegami', t2: 'kabegami', habaki: '#e8e0d2' });
    kG.box(15.8, 0, 10.75, 0.4, 1.0, 1.5, { t: { s: 'u_walnut', t: 'u_ishi' }, c: '#ffffff', kage: 0.25 });
    kG.box(16.0, 0.12, 10.75, 0.01, 0.84, 1.46, { c: '#e2d8c6' });
    kG.tsutsu(15.8, 1.0, 10.4, 0.06, 0.2, { n: 10, r2: 0.04, c: '#e8e4ee' }); kG.tama(15.8, 1.26, 10.4, 0.1, 0.08, 0.1, { c: '#cbbbe0' });
    kG.box(15.675, 1.25, 10.9, 0.02, 0.6, 0.45, { c: '#e6ecef' });
    kG.men(15.7, FY + 1.0, 13.0, 0.78, 2.0, { muki: 'r', t: 'u_tobira' }); kG.men(15.7, FY + 1.0, 15.0, 0.78, 2.0, { muki: 'r', t: 'u_tobira' }); kG.men(17.1, FY + 1.0, 14.4, 0.78, 2.0, { muki: 'l', t: 'u_tobira' });
    [[15.68, 13.0], [15.68, 15.0], [17.12, 14.4]].forEach(function (q) { kG.box(q[0], FY, q[1], 0.03, 2.04, 0.88, { c: '#e9e3d8' }); });
    kG.box(16.4, 2.5, 13.5, 0.3, 0.06, 0.3, { c: '#fff5e4', e: 2 + SW.genkan }); kG.box(16.4, 2.5, 10.5, 0.3, 0.06, 0.3, { c: '#fff5e4', e: 2 + SW.genkan });
    yuka(kS, 17.2, 9.5, 22, 12.5, 'u_fl', null, FY); tenjou(kS, 17.2, 9.5, 22, 12.5, CH);
    kabeV(kS, 17.2, 9.5, 12.5, CH, [[11.65, 12.45, 0, 2.0]], { t: 'kabegami', t2: 'kabegami', habaki: '#e8e0d2' });
        kabeU(kS, 9.5, 20, 22, CH, [], { t: 'u_soto', t2: 'kabegami', habaki: false });
    kabeU(kS, 12.5, 17.2, 22, CH, [], { t: 'kabegami', t2: 'kabegami', habaki: '#e8e0d2' });
    kabeV(kS, 22, 9.5, 12.5, CH, [[10.0, 12.0, 0.85, 2.25]], { t: 'u_soto', t2: 'kabegami', habaki: '#e8e0d2' });
    garasu(kS, 'v', 22, 10.0, 12.0, 0.85, 2.25, { n: 2, wc: '#d8dad8' });
    kS.box(21.9, 0.83, 11.0, 0.2, 0.03, 2.1, { c: '#f2efe8' });
    curtain(kS, A, 'v', 21.78, 9.6, 10.15, 2.4, 2.25, 4, { t: 'u_curtain', muki: -1 }); curtain(kS, A, 'v', 21.78, 11.85, 12.4, 2.4, 2.25, 4, { t: 'u_curtain', muki: -1 });
    curtain(kS, A, 'v', 21.86, 10.15, 10.7, 2.4, 1.55, 4, { t: 'u_lace', mat: 'tr', a: 0.7, muki: -1 });
    kS.box(21.84, 2.4, 11.0, 0.08, 0.06, 3.0, { c: '#e9e4dc' });
    kS.box(17.65, FY + 0.005, 12.4, 0.8, 1.98, 0.035, { t: 'u_tobira', fit: 'fk', c: '#ffffff' });
    kS.box(18.0, FY + 0.97, 12.36, 0.12, 0.022, 0.03, { c: '#c9c2b6' });
    var bu0 = 17.3, bu1 = 21.9, bv = 9.5, bd = 0.3, bh = 2.3, nSt = 6;
    kS.box((bu0 + bu1) / 2, FY, bv + bd / 2, bu1 - bu0, 0.08, bd, { c: '#f4f2ee' });
    kS.box((bu0 + bu1) / 2, FY + bh - 0.03, bv + bd / 2, bu1 - bu0, 0.03, bd, { c: '#f4f2ee' });
    for (var ix = 0; ix <= 4; ix++) kS.box(bu0 + ix * (bu1 - bu0) / 4, FY, bv + bd / 2, 0.025, bh, bd, { c: '#f4f2ee' });
    var hon = ['u_hon_a', 'u_hon_b', 'u_hon_c', 'u_hon_d'];
    for (var st = 0; st < nSt; st++) {
      var y0 = FY + 0.08 + st * (bh - 0.11) / nSt;
      if (st > 0) kS.box((bu0 + bu1) / 2, y0 - 0.02, bv + bd / 2, bu1 - bu0, 0.02, bd, { c: '#f4f2ee' });
      for (var cx = 0; cx < 4; cx++) {
        var a0 = bu0 + cx * (bu1 - bu0) / 4 + 0.03, a1 = a0 + (bu1 - bu0) / 4 - 0.06, sh = (bh - 0.11) / nSt - 0.05;
        if ((st === 3 && cx === 2) || (st === 1 && cx === 0)) {
          kS.men(a0 + (a1 - a0) * 0.3, y0 + sh * 0.42, bv + bd - 0.02, (a1 - a0) * 0.6, sh * 0.85, { muki: 'f', t: hon[(st + cx) % 4], uv: [[0.002, 0.002], [0.6, 0.002], [0.6, 0.998], [0.002, 0.998]] });
          if (st === 3) { kS.box(a1 - 0.17, y0, bv + 0.15, 0.22, 0.12, 0.16, { c: '#c9b8e6' }); kS.box(a1 - 0.17, y0 + 0.12, bv + 0.15, 0.24, 0.02, 0.03, { c: '#9a7fc8' }); }
          else { kS.tsutsu(a1 - 0.12, y0, bv + 0.15, 0.06, 0.09, { n: 10, c: '#eae6dc' }); kS.tama(a1 - 0.12, y0 + 0.14, bv + 0.15, 0.08, 0.07, 0.08, { c: '#7aa66c' }); }
          continue;
        }
        var zv = bv + bd - 0.03 - R() * 0.03, fl = R() > 0.5;
        kS.men((a0 + a1) / 2, y0 + sh * 0.45, zv, a1 - a0, sh * 0.9, { muki: 'f', t: hon[(st * 3 + cx + (fl ? 1 : 0)) % 4] });
      }
    }
    var dU = 21.62, dV = 10.9;
    kS.box(dU, FY + 0.7, dV, 0.6, 0.03, 1.4, { t: 'u_walnut', c: '#e8d4b8' });
    kS.box(dU + 0.2, FY, dV - 0.66, 0.04, 0.7, 0.04, { c: '#f2f0ec' }); kS.box(dU + 0.2, FY, dV + 0.66, 0.04, 0.7, 0.04, { c: '#f2f0ec' });
    kS.box(dU - 0.2, FY, dV - 0.66, 0.04, 0.7, 0.04, { c: '#f2f0ec' }); kS.box(dU - 0.2, FY, dV + 0.66, 0.04, 0.7, 0.04, { c: '#f2f0ec' });
    kS.box(dU + 0.05, FY + 0.5, dV + 0.45, 0.45, 0.18, 0.42, { c: '#f2f0ec' });
    kS.kage(dU, dV, 0.7, 1.5, 0, 0.28, FY);
    var ty = FY + 0.73;
    [['u_text_a', 0.0], ['u_text_b', 0.03], ['u_text_c', 0.06]].forEach(function (q, i) { kS.box(dU + 0.12, ty + i * 0.018, dV - 0.4 + q[1], 0.26, 0.016, 0.19, { t: { t: q[0], s: 'shiro' }, fit: 't', c: '#ffffff', ry: yure(0.15) }); });
    kS.box(dU - 0.05, ty, dV + 0.05, 0.3, 0.008, 0.22, { c: '#fbfaf6', ry: 0.1 });
    kS.box(dU - 0.05, ty + 0.008, dV + 0.05, 0.004, 0.004, 0.18, { c: '#8a7fa8' });
    kS.men(dU - 0.06, ty + 0.0095, dV + 0.05, 0.13, 0.18, { muki: 'u', t: 'u_tango', rz: 0.1 });
    kS.tsutsu(dU + 0.1, ty, dV + 0.38, 0.035, 0.1, { n: 10, c: '#b7a6d6' });
    [[0.01, '#c98f7a'], [-0.012, '#4a78b0'], [0.006, '#f2d36b']].forEach(function (q) { kS.box(dU + 0.1 + q[0], ty + 0.06, dV + 0.38, 0.008, 0.12, 0.008, { c: q[1], rz: q[0] * 8 }); });
    kS.box(dU + 0.12, ty, dV + 0.58, 0.16, 0.09, 0.12, { c: '#c9b8e6' }); kS.box(dU + 0.12, ty + 0.09, dV + 0.58, 0.18, 0.012, 0.025, { c: '#9a7fc8' }); kS.box(dU + 0.12, ty + 0.09, dV + 0.58, 0.025, 0.012, 0.14, { c: '#9a7fc8' });
    kS.tama(dU + 0.12, ty + 0.11, dV + 0.58, 0.03, 0.02, 0.04, { c: '#9a7fc8' });
    kS.box(dU - 0.16, ty, dV - 0.3, 0.2, 0.014, 0.3, { c: '#7a6a9a', ry: -0.12 });
    kS.men(dU - 0.16, ty + 0.0145, dV - 0.3, 0.18, 0.28, { muki: 'u', t: 'u_peji', rz: -0.12 });
    kS.box(dU - 0.13, ty + 0.012, dV - 0.18, 0.006, 0.003, 0.012, { c: '#9a7fc8' });
    kS.box(dU - 0.07, ty + 0.0155, dV - 0.3, 0.012, 0.002, 0.3, { c: '#c9b8e6', ry: -0.12 });
    kS.box(dU - 0.26, ty - 0.06, dV - 0.17, 0.004, 0.07, 0.012, { c: '#c9b8e6' });
    kS.box(dU - 0.14, ty, dV - 0.62, 0.17, 0.022, 0.22, { t: { t: 'u_seiza', s: 'shiro' }, fit: 't', c: '#ffffff', ry: 0.08 });
    kS.box(dU + 0.2, ty, dV + 0.12, 0.1, 0.012, 0.1, { c: '#6d5a45' });
    kS.box(dU + 0.2, ty + 0.012, dV + 0.12, 0.012, 0.06, 0.012, { c: '#c9a86a' });
    kS.tama(dU + 0.2, ty + 0.13, dV + 0.12, 0.065, 0.065, 0.065, { t: 'u_chikyu', c: '#ffffff', rz: 0.4 });
    kS.box(dU + 0.2, ty + 0.13, dV + 0.12, 0.006, 0.006, 0.16, { c: '#c9a86a', rx: 0.4 });
    kS.tsutsu(dU + 0.18, ty, dV - 0.62, 0.07, 0.015, { n: 12, c: '#f2f0ec' }); kS.box(dU + 0.18, ty, dV - 0.62, 0.015, 0.38, 0.015, { c: '#f2f0ec', rz: -0.25 });
    kS.tsutsu(dU + 0.05, ty + 0.34, dV - 0.62, 0.06, 0.07, { n: 12, r2: 0.035, c: '#f6f4f0', e: 2 + SW.desk });
    isu(kS, 20.9, 10.95, 0, '#f2f0ec', { se: '#c9b8e6', ashi: '#d8d4cc', y: FY });
    kS.men(21.15, FY + 1.55, 12.43, 0.62, 0.42, { muki: 'k', t: 'u_jikan' });
    var bU = 19.4, bV = 12.0;
    kS.box(bU, FY, bV, 2.05, 0.28, 1.0, { c: '#f2f0ec', kage: 0.3, yuka: FY });
    kS.box(bU, FY + 0.28, bV, 1.98, 0.16, 0.94, { c: '#ffffff' });
    kS.box(bU - 0.2, FY + 0.43, bV, 1.6, 0.08, 0.98, { t: 'u_futon', c: '#ffffff' });
    kS.box(bU + 1.0, FY, bV, 0.05, 0.85, 1.0, { c: '#f2f0ec' });
    kS.box(bU + 0.72, FY + 0.45, bV, 0.38, 0.1, 0.6, { c: '#fbfaf8' });
    kS.box(bU + 0.5, FY + 0.48, bV - 0.18, 0.12, 0.32, 0.38, { t: 'u_lav', c: '#ffffff', rz: -0.3 });
    kS.box(bU + 0.5, FY + 0.48, bV + 0.2, 0.12, 0.28, 0.32, { c: '#f4eef8', rz: -0.3 });
    kS.box(bU - 0.72, FY + 0.51, bV, 0.42, 0.06, 0.97, { c: '#c9b8e6' });
    kS.box(bU - 0.72, FY + 0.512, bV, 0.42, 0.06, 0.04, { c: '#f4eef8' }); kS.box(bU - 0.9, FY + 0.512, bV, 0.03, 0.061, 0.97, { c: '#b3a0d4' });
    (function () {
      var pu = bU + 0.3, pv = bV - 0.02, py = FY + 0.51, cc = '#efe6d8';
      kS.tama(pu, py + 0.08, pv, 0.085, 0.08, 0.09, { c: cc });
      kS.tama(pu - 0.01, py + 0.2, pv, 0.07, 0.065, 0.072, { c: cc });
      [-0.028, 0.028].forEach(function (e) {
        kS.tama(pu + 0.01, py + 0.31, pv + e, 0.018, 0.06, 0.024, { c: cc, rz: 0.15 });
        kS.tama(pu - 0.072, py + 0.21, pv + e * 0.9, 0.008, 0.009, 0.009, { c: '#3a3036' });
        kS.tama(pu - 0.06, py + 0.02, pv + e * 1.8, 0.03, 0.022, 0.03, { c: cc });
      });
      kS.tama(pu - 0.072, py + 0.185, pv, 0.007, 0.006, 0.008, { c: '#d9a0a8' });
      kS.box(pu - 0.05, py + 0.135, pv, 0.03, 0.02, 0.05, { c: '#9a7fc8' });
    })();
    kS.men(17.275, FY + 1.1, 10.55, 1.9, 2.2, { muki: 'r', t: 'u_kurozetto' });
    kS.men(19.5, FY + 0.006, 10.75, 2.0, 1.2, { muki: 'u', t: 'u_rug_suzu' });
    kS.box(19.6, CH - 0.05, 11.0, 0.5, 0.05, 0.5, { c: '#fff8ee', e: 2 + SW.suzu });
    kS.hizashi([[21.98, FY + 0.004, 10.05], [21.98, FY + 0.004, 11.95], [19.4, FY + 0.004, 12.3], [19.4, FY + 0.004, 10.4]], '#c08a50', J.asa);
    kS.hizashi([[21.98, FY + 0.004, 10.05], [21.98, FY + 0.004, 11.95], [21.2, FY + 0.004, 12.0], [21.2, FY + 0.004, 10.1]], '#8a7a60', J.hiru);
    yuka(kL, 13.4, 16.4, 22, 22, 'u_fl', null, FY); tenjou(kL, 13.4, 16.4, 22, 22, CH);
    kabeU(kL, 16.4, 13.4, 22, CH, [[15.7, 17.1, 0, 2.1]], { t: 'kabegami', t2: 'kabegami', habaki: '#e8e0d2' });
    kabeV(kL, 13.4, 16.4, 22, CH, [], { t: 'kabegami', t2: 'u_soto', habaki: '#e8e0d2' });
    kabeU(kL, 22, 13.4, 22, CH, [[13.8, 21.6, 0.05, 2.35]], { t: 'kabegami', t2: 'u_soto', habaki: '#e8e0d2' });
    kabeV(kL, 22, 16.4, 22, CH, [[16.8, 21.6, 0.05, 2.35]], { t: 'u_soto', t2: 'kabegami', habaki: '#e8e0d2' });
    garasu(kL, 'u', 22, 13.8, 21.6, 0.05, 2.35, { n: 5, wc: '#d8dad8' }); garasu(kL, 'v', 22, 16.8, 21.6, 0.05, 2.35, { n: 3, wc: '#d8dad8' });
    kL.box(22, 0, 22, 0.24, CH, 0.24, { c: '#f4f2ee', kado: 0 });
    kL.box(17.8, FY, 16.48, 1.4, 2.0, 0.03, { c: '#e9e4da', kado: 0 }); kL.box(17.8, FY + 0.06, 16.5, 1.25, 1.86, 0.01, { c: '#d6e6ee', mat: 'tr', a: 0.25, kado: 0 });
    kL.box(16.4, 2.1, 16.4, 1.5, 0.06, T + 0.02, { c: '#e9e4da' });
    curtain(kL, A, 'u', 21.82, 13.8, 14.5, 2.45, 2.4, 4, { t: 'u_curtain_b', muki: -1 });
    curtain(kL, A, 'u', 21.82, 20.6, 21.6, 2.45, 2.4, 5, { t: 'u_curtain_b', muki: -1 });
    curtain(kL, A, 'u', 21.9, 14.5, 16.0, 2.45, 2.38, 7, { t: 'u_lace', mat: 'tr', a: 0.65, muki: -1 });
    curtain(kL, A, 'v', 21.82, 16.6, 17.3, 2.45, 2.4, 4, { t: 'u_curtain_b', muki: -1 });
    kL.box(17.7, 2.45, 21.86, 8.0, 0.05, 0.08, { c: '#e9e4dc' }); kL.box(21.86, 2.45, 19.2, 0.08, 0.05, 5.0, { c: '#e9e4dc' });
    kL.box(13.72, FY, 18.35, 0.65, 0.86, 3.7, { t: { s: 'u_kit', t: 'u_ishi' }, c: '#ffffff' });
    kL.box(13.72, FY + 0.86, 18.35, 0.68, 0.04, 3.74, { t: 'u_ishi', c: '#ffffff' });
    kL.box(13.75, FY + 0.9, 17.3, 0.45, 0.004, 0.6, { c: '#2a2c30' });
    kL.box(13.7, FY + 0.88, 19.4, 0.4, 0.03, 0.55, { c: '#b9bfc3' }); kL.box(13.52, FY + 0.9, 19.4, 0.03, 0.3, 0.03, { c: '#9aa0a4' }); kL.box(13.6, FY + 1.18, 19.4, 0.2, 0.03, 0.03, { c: '#9aa0a4' });
    kL.box(13.58, 1.62, 18.35, 0.36, 0.7, 3.7, { t: { s: 'u_kit' }, c: '#ffffff' });
    kL.box(13.65, FY + 1.4, 17.3, 0.5, 0.12, 0.7, { c: '#e6e4e0' });
    kL.box(13.78, FY, 20.65, 0.75, 1.85, 0.85, { c: '#f2f2f0' }); kL.box(14.16, FY + 0.9, 20.36, 0.02, 0.5, 0.03, { c: '#c9c9c6' });
    kL.box(13.72, FY, 21.5, 0.62, 2.2, 0.85, { t: { s: 'u_kit' }, c: '#ffffff' });
    kL.box(15.3, FY, 18.8, 0.8, 0.88, 2.4, { t: { s: 'u_walnut', t: 'u_ishi' }, c: '#ffffff', kage: 0.25, yuka: FY });
    kL.box(15.3, FY + 0.88, 18.8, 0.86, 0.04, 2.46, { t: 'u_ishi', c: '#ffffff' });
    kL.tsutsu(15.3, FY + 0.92, 19.6, 0.09, 0.02, { n: 12, c: '#e9e4da' });
    var tU = 18.0, tV = 18.2;
    kL.box(tU, FY + 0.69, tV, 0.9, 0.04, 1.6, { t: 'u_walnut', c: '#ffffff', kage: 0.3, yuka: FY });
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) { kL.box(tU + q[0] * 0.38, FY, tV + q[1] * 0.72, 0.05, 0.69, 0.05, { c: '#5a3e2c' }); });
    isu(kL, 17.25, 17.8, 0, '#d9cfbf', { t: 'u_sofa', y: FY }); isu(kL, 17.25, 18.6, 0, '#d9cfbf', { t: 'u_sofa', y: FY });
    isu(kL, 18.75, 17.8, Math.PI, '#d9cfbf', { t: 'u_sofa', y: FY }); isu(kL, 18.75, 18.6, Math.PI, '#d9cfbf', { t: 'u_sofa', y: FY });
    kL.tsutsu(tU, FY + 1.6, tV, 0.22, 0.18, { n: 14, r2: 0.05, c: '#efe9de', e: 2 + SW.pendant }); kL.box(tU, FY + 1.78, tV, 0.01, CH - FY - 1.78, 0.01, { c: '#5a5048' });
    kL.tsutsu(tU, FY + 0.73, tV + 0.2, 0.05, 0.18, { n: 10, r2: 0.035, c: '#eef2f2' }); kL.tama(tU, FY + 0.98, tV + 0.2, 0.1, 0.08, 0.1, { c: '#e9d3a6' });
    kL.men(20.3, FY + 0.006, 20.6, 2.4, 2.6, { muki: 'u', t: 'u_rug' });
    var sk = kL.kado; kL.kado = 0.03;
    sofa(kL, 19.4, 20.6, 2.0, 'e', { t: 'u_sofa', c: '#ffffff', y: FY, cushion: [[-0.5, '#9fb3c4'], [0.55, '#e3d6c0']] });
    kL.kado = sk;
    kL.box(20.6, FY + 0.36, 20.6, 0.6, 0.04, 0.9, { t: 'u_walnut', c: '#ffffff', kage: 0.28, yuka: FY }); kL.box(20.6, FY, 20.6, 0.5, 0.36, 0.8, { c: '#6b4a34', nashi: 't' });
    kL.box(20.5, FY + 0.4, 20.4, 0.2, 0.02, 0.28, { c: '#f6f2ea', ry: 0.2 });
    kL.box(20.4, FY, 16.62, 2.6, 0.55, 0.42, { t: { s: 'u_walnut', t: 'u_walnut' }, c: '#ffffff', kage: 0.25, yuka: FY });
    kL.men(19.6, FY + 0.69, 16.62, 1.0, 0.24, { muki: 'f', t: 'u_hon_c' }); kL.box(19.6, FY + 0.55, 16.62, 1.1, 0.02, 0.3, { c: '#6b4a34' });
    kL.box(20.6, FY + 0.55, 16.6, 0.22, 0.17, 0.03, { c: '#f2efe8', rx: -0.15 }); kL.men(20.6, FY + 0.64, 16.64, 0.18, 0.13, { muki: 'f', t: 'u_shashin', rx: -0.15 });
    kL.tsutsu(21.3, FY + 0.55, 16.62, 0.08, 0.14, { n: 10, c: '#e8e2d6' }); kL.tama(21.3, FY + 0.78, 16.62, 0.13, 0.11, 0.13, { c: '#6f9a62' });
    kL.box(20.4, 1.0, 16.48, 0.04, 1.1, 0.9, { c: '#3e3a36', ry: Math.PI / 2 }); kL.men(20.4, 1.55, 16.52, 0.84, 1.0, { muki: 'f', t: 'u_e' });
    ueki(kL, 21.55, 17.05, 1.2, { y: FY });
    kL.tsutsu(18.75, FY, 21.75, 0.12, 0.02, { n: 12, c: '#5a5048' }); kL.box(18.75, FY, 21.75, 0.02, 1.4, 0.02, { c: '#5a5048' });
    kL.tsutsu(18.75, FY + 1.35, 21.75, 0.14, 0.22, { n: 12, r2: 0.09, c: '#f4eee2', e: 2 + SW.stand });
    [[15.0, 17.5], [15.0, 20.5], [20.5, 18.0], [20.5, 21.0], [17.0, 21.0]].forEach(function (q) { kL.tsutsu(q[0], CH - 0.01, q[1], 0.07, 0.01, { n: 10, c: '#fff8e8', e: 2 + SW.ldk }); });
    kL.hizashi([[21.98, FY + 0.004, 16.9], [21.98, FY + 0.004, 21.5], [18.6, FY + 0.004, 21.9], [18.6, FY + 0.004, 17.6]], '#c08a50', J.asa);
    kL.hizashi([[14.0, FY + 0.004, 21.98], [21.5, FY + 0.004, 21.98], [21.2, FY + 0.004, 20.6], [14.3, FY + 0.004, 20.6]], '#8a7a60', J.hiru);
    kL.hizashi([[14.0, FY + 0.004, 21.98], [19.0, FY + 0.004, 21.98], [17.2, FY + 0.004, 19.4], [12.6, FY + 0.004, 19.4]], '#a06a3a', J.yuugata);
    var lamps = [
      { p: [17.5, 1.5, 23.8], mado: 's', r: 9, heya: B.ldk, i: 1.0 },
      { p: [23.8, 1.5, 19.2], mado: 'e', r: 8, heya: B.ldk, i: 0.9 },
      { p: [23.6, 1.6, 11.0], mado: 'e', r: 5.5, heya: B.suzu, i: 1.0 },
      { p: [15.0, 2.45, 19.0], c: '#ffeccc', i: 0.5, r: 4.5, heya: B.ldk, sw: 'ldk' },
      { p: [20.5, 2.45, 19.5], c: '#ffeccc', i: 0.5, r: 4.5, heya: B.ldk, sw: 'ldk' },
      { p: [18.0, 1.6, 18.2], c: '#ffd9a0', i: 0.75, r: 3.2, heya: B.ldk, sw: 'pendant' },
      { p: [18.75, 1.45, 21.6], c: '#ffd29a', i: 0.5, r: 2.6, heya: B.ldk, sw: 'stand' },
      { p: [19.6, 2.45, 11.0], c: '#fff4e4', i: 0.65, r: 4.2, heya: B.suzu, sw: 'suzu' },
      { p: [21.6, 1.15, 10.3], c: '#fff0d6', i: 0.7, r: 1.8, heya: B.suzu, sw: 'desk' },
      { p: [16.4, 2.45, 10.5], c: '#fff2de', i: 0.55, r: 3.2, heya: B.genkan | B.rouka, sw: 'genkan' },
      { p: [16.4, 2.45, 14.0], c: '#fff2de', i: 0.5, r: 3.6, heya: B.genkan, sw: 'genkan' },
      { p: [6.5, 2.3, 8.25], c: '#ffe8c8', i: 0.55, r: 4.0, heya: B.rouka, sw: 'rouka' },
      { p: [11.0, 2.3, 8.25], c: '#ffe8c8', i: 0.55, r: 4.0, heya: B.rouka, sw: 'rouka' },
      { p: [16.5, 2.3, 8.25], c: '#ffe8c8', i: 0.55, r: 4.0, heya: B.rouka, sw: 'rouka' },
      { p: [9, 2.3, 6], c: '#fff6ea', i: 0.65, r: 2.4, heya: B.rouka, sw: 'kago' },
      { p: [13, 2.3, 6], c: '#fff6ea', i: 0.65, r: 2.4, heya: B.rouka, sw: 'kago' }
    ];
    var sw0 = {
      asa: { rouka: 1, kago: 1, genkan: 0.6, suzu: 0, desk: 0.6, ldk: 0.2, pendant: 0, stand: 0 },
      hiru: { rouka: 1, kago: 1, genkan: 0.5, suzu: 0, desk: 0, ldk: 0, pendant: 0, stand: 0 },
      yuugata: { rouka: 1, kago: 1, genkan: 0.8, suzu: 0.6, desk: 1, ldk: 0.6, pendant: 0.6, stand: 0.6 },
      tasogare: { rouka: 1, kago: 1, genkan: 1, suzu: 1, desk: 1, ldk: 1, pendant: 1, stand: 1 },
      yoru: { rouka: 1, kago: 1, genkan: 1, suzu: 0.8, desk: 1, ldk: 0.8, pendant: 1.15, stand: 1 }
    };
    var kamera = [
      { id: 'suzu_ldk', namae: '鈴の家のリビング(台所のよこから 角の窓)', pos: [16.4, 1.42, 17.0], mi: [21.5, 1.0, 21.2], fov: { tate: 70, yoko: 56 } },
      { id: 'suzu_heya', namae: '鈴の部屋(戸のそばから 机と東の窓)', pos: [17.55, 1.42, 12.15], mi: [21.8, 1.0, 10.3], fov: { tate: 70, yoko: 58 } }
    ];
    return {
      lamps: lamps, sw: SW, jikan: jikanSet(sw0), kamera: kamera, haikei: [],
      mieru: function (g, cp, eiga) { evTick(eiga); },
      heya: [
        { namae: 'リビング', mi: [18.5, 1.1, 19.5], u: [13.4, 22], v: [16.4, 22] },
        { namae: '鈴の部屋', mi: [19.6, 1.0, 11.0], u: [17.2, 22], v: [9.5, 12.5] },
        { namae: '玄関と廊下', mi: [16.4, 1.1, 12.5], u: [15.6, 17.2], v: [9.5, 16.4] },
        { namae: '内廊下', mi: [11, 1.1, 8.25], u: [4, 20], v: [5, 9.5] }
      ],
      machi: { x: 110.8, z: -113, memo: 'タワーの本体の北西のすみ・床 = 地面 + 23.25 に置く。回さない' }
    };
  };
  function moyouSouta(A) {
    A.add('s_tatami', 128, 256, function (g, w, h) {
      E.fill(g, '#c9c08a', 0, 0, w, h); E.tsubu(g, w, h, 900, '#a9a06a', 0.25, 1, 31);
      g.fillStyle = 'rgba(120,112,60,0.18)'; for (var y = 0; y < h; y += 3) g.fillRect(0, y, w, 1);
      E.fill(g, '#2e2a24', 0, 0, 5, h); E.fill(g, '#2e2a24', w - 5, 0, 5, h);
    }, [0.91, 1.82]);
    A.add('s_ita', 256, 256, function (g, w, h) { E.mokume(g, w, h, { iro: '#9a6c44', ita: 7, seed: 41 }); }, 1.4);
    A.add('s_doma', 128, 128, function (g, w, h) { E.fill(g, '#8e8a82', 0, 0, w, h); E.tsubu(g, w, h, 1400, '#6e6a62', 0.45, 1.5, 43); E.tsubu(g, w, h, 500, '#b4ada0', 0.5, 1.5, 44); }, 0.8);
    A.add('s_kabe', 128, 128, function (g, w, h) { E.fill(g, '#dcceb0', 0, 0, w, h); E.tsubu(g, w, h, 1600, '#c2b392', 0.35, 1, 45); }, 0.9);
    A.add('s_kabe2', 128, 128, function (g, w, h) { E.fill(g, '#e6dcc6', 0, 0, w, h); E.tsubu(g, w, h, 1200, '#cfc2a6', 0.3, 1, 46); }, 0.9);
    A.add('s_tenjou', 256, 256, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#c8a578', ita: 4, seed: 47 });
      E.fill(g, '#7a5a3c', 0, 0, w, 6); E.fill(g, '#7a5a3c', 0, h / 2, w, 6);
    }, 1.8);
    A.add('s_fusuma', 128, 256, function (g, w, h) {
      E.fill(g, '#ece4d0', 0, 0, w, h); E.tsubu(g, w, h, 600, '#d8cdb2', 0.3, 1, 48);
      g.strokeStyle = 'rgba(150,130,90,0.25)'; g.lineWidth = 2; for (var i = 0; i < 5; i++) { g.beginPath(); g.arc(30 + i * 20, 60 + (i % 2) * 40, 14, 0, 7); g.stroke(); }
      E.fill(g, '#3a2c20', 0, 0, w, 5); E.fill(g, '#3a2c20', 0, h - 5, w, 5); E.fill(g, '#3a2c20', 0, 0, 5, h); E.fill(g, '#3a2c20', w - 5, 0, 5, h);
      E.maru(g, 20, h * 0.52, 7, '#6a5238');
    }, 1, true);
    A.add('s_garasudo', 128, 256, function (g, w, h) {
      E.fill(g, '#5e4a36', 0, 0, w, h);
      for (var i = 0; i < 2; i++) for (var j = 0; j < 6; j++) { var x = 8 + i * 58, y = 8 + j * 41; E.fill(g, '#d6dadb', x, y, 54, 37); E.tsubu(g, 54, 37, 0, '#fff', 0, 1, 1); }
      E.fill(g, '#5e4a36', 0, h * 0.62, w, 6);
    }, 1, true);
    A.add('s_kit', 128, 128, function (g, w, h) { E.fill(g, '#efe6cf', 0, 0, w, h); g.strokeStyle = 'rgba(120,100,70,0.45)'; g.lineWidth = 2; g.strokeRect(4, 4, w / 2 - 6, h - 8); g.strokeRect(w / 2 + 2, 4, w / 2 - 6, h - 8); E.fill(g, '#a09078', w / 2 - 14, 18, 8, 3); E.fill(g, '#a09078', w / 2 + 6, 18, 8, 3); }, 1, true);
    A.add('s_dansu', 128, 128, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#6b4a30', ita: 3, seed: 49 });
      E.fill(g, 'rgba(210,225,230,0.55)', 8, 8, w / 2 - 12, h * 0.42); E.fill(g, 'rgba(210,225,230,0.55)', w / 2 + 4, 8, w / 2 - 12, h * 0.42);
      E.fill(g, '#3a2818', 0, h * 0.52, w, 3); E.fill(g, '#c9a86a', w / 2 - 10, h * 0.7, 6, 3); E.fill(g, '#c9a86a', w / 2 + 4, h * 0.7, 6, 3);
    }, 1, true);
    A.add('s_uni', 128, 160, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.fillStyle = '#c8262e';
      g.beginPath(); g.moveTo(30, 8); g.lineTo(98, 8); g.lineTo(126, 38); g.lineTo(108, 58); g.lineTo(98, 48); g.lineTo(98, 156); g.lineTo(30, 156); g.lineTo(30, 48); g.lineTo(20, 58); g.lineTo(2, 38); g.closePath(); g.fill();
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(48, 8); g.lineTo(64, 26); g.lineTo(80, 8); g.lineTo(74, 8); g.lineTo(64, 18); g.lineTo(54, 8); g.fill();
      E.fill(g, '#1e1e24', 30, 140, 68, 6); E.fill(g, '#ffffff', 2, 36, 22, 4); E.fill(g, '#ffffff', 104, 36, 22, 4);
    }, 1, true);
    A.add('s_poster', 128, 176, function (g, w, h) {
      E.fill(g, '#f4efe2', 0, 0, w, h); var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f8fd0'); gr.addColorStop(1, '#4aa86a'); g.fillStyle = gr; g.fillRect(8, 8, w - 16, h - 16);
      E.maru(g, w / 2, h * 0.45, 34, '#ffffff'); g.fillStyle = '#222'; g.beginPath(); for (var i = 0; i < 5; i++) { var a = i * 1.2566 - 1.57; g.lineTo(w / 2 + Math.cos(a) * 12, h * 0.45 + Math.sin(a) * 12); } g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 3; g.strokeRect(20, h * 0.78, w - 40, 18);
      [[24, 24], [100, 30], [30, 120], [96, 110]].forEach(function (q) { E.maru(g, q[0], q[1], 3, '#ffe27a'); });
    }, 1, true);
    A.add('s_futon', 128, 128, function (g, w, h) {
      E.fill(g, '#f0ece4', 0, 0, w, h); g.fillStyle = 'rgba(200,38,46,0.55)'; for (var i = 0; i < 4; i++) { g.fillRect(i * 32 + 4, 0, 12, h); g.fillRect(0, i * 32 + 4, w, 12); }
      g.fillStyle = 'rgba(36,54,94,0.45)'; for (var j = 0; j < 4; j++) { g.fillRect(j * 32 + 20, 0, 4, h); g.fillRect(0, j * 32 + 20, w, 4); }
    }, 0.8);
    A.add('s_zabuton', 64, 64, function (g, w, h) { E.fill(g, '#7a3a34', 0, 0, w, h); E.tsubu(g, w, h, 300, '#5e2a26', 0.4, 1, 51); E.maru(g, w / 2, h / 2, 3, '#e8d8b0'); }, 1, true);
    A.add('s_kakefu', 128, 128, function (g, w, h) { E.fill(g, '#ecebe4', 0, 0, w, h); g.fillStyle = 'rgba(70,110,160,0.35)'; for (var i = 0; i < w; i += 16) { g.fillRect(i, 0, 8, h); g.fillRect(0, i, w, 8); } }, 0.6);
    A.add('s_shashin', 64, 48, function (g, w, h) { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9cc4e0'); gr.addColorStop(0.6, '#e8e2d0'); gr.addColorStop(1, '#5f9a8a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); E.fill(g, 'rgba(60,90,80,0.6)', 0, h * 0.7, w, h * 0.3); }, 1, true);
    A.add('s_tobira', 64, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#c9b28a', ita: 2, seed: 52 }); E.fill(g, '#8a7050', w - 14, h * 0.5, 8, 4); }, 1, true);
    A.add('s_lace', 64, 64, function (g, w, h) { E.fill(g, '#fbfaf6', 0, 0, w, h); g.fillStyle = 'rgba(200,190,170,0.35)'; for (var x = 0; x < w; x += 6) g.fillRect(x, 0, 2, h); }, 0.5);
    A.add('s_hon', 128, 32, function (g, w, h) { E.fill(g, '#6b4a30', 0, 0, w, h); var x = 2, cs = ['#c8262e', '#2f6ab0', '#e0b840', '#4a9a6a', '#f2efe6', '#2f4a78', '#e07a3a']; for (var i = 0; x < w - 4; i++) { var bw = 5 + (i * 7) % 6; E.fill(g, cs[i % cs.length], x, 3 + (i % 3), bw, h - 4 - (i % 3)); x += bw + 1; } }, 1, true);
    A.add('s_ball', 64, 32, function (g, w, h) { E.fill(g, '#f8f8f6', 0, 0, w, h); [[8, 8], [24, 22], [40, 8], [56, 22], [16, 26], [48, 4]].forEach(function (q) { E.maru(g, q[0], q[1], 4, '#26262a'); }); }, 1, true);
    A.add('s_curtain', 64, 64, function (g, w, h) { E.fill(g, '#2f4a78', 0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.12)'; for (var x = 0; x < w; x += 8) g.fillRect(x, 0, 2, h); }, 0.6);
  }
  N.heya.souta_ie = function (S) {
    var A = S.A; moyouSouta(A);
    var R = N.rand(1215);
    function yure(a) { return (R() - 0.5) * 2 * (a || 0.1); }
    var B = { genkan: 1, rouka: 2, ima: 4, souta: 8 }, CH = 2.65, FY = 0.25, H1 = CH - FY;
    var SW = { genkan: 0, rouka: 1, ima: 2, kit: 3, souta: 4, desk: 5 };
    var kG = S.heya(B.genkan, 'genkan'), kR = S.heya(B.rouka, 'rouka'), kI = S.heya(B.ima, 'ima'), kS = S.heya(B.souta, 'souta');
    kG.kado = 0.008; kR.kado = 0.008; kI.kado = 0.01; kS.kado = 0.01;
    var HASHIRA = '#6b4a30', KAMOI = '#7a5636';
    yuka(kG, 0, 0, 1.6, 2.0, 's_doma', null, 0);
    yuka(kR, 1.6, 0, 7.28, 1.2, 's_ita', null, FY); yuka(kR, 1.6, 1.2, 4.2, 2.0, 's_ita', null, FY);
    yuka(kI, 0, 2.0, 4.2, 4.9, 's_tatami', null, FY); yuka(kI, 0, 4.9, 4.2, 8.19, 's_ita', null, FY);
    kI.box(2.1, FY - 0.002, 4.9, 4.2, 0.008, 0.04, { c: '#5a3e28' });
    yuka(kS, 4.2, 3.4, 7.28, 8.19, 's_tatami', null, FY);
    tenjou(kG, 0, 0, 1.6, 2.0, CH, 's_tenjou'); tenjou(kR, 1.6, 0, 5.6, 2.0, CH, 's_tenjou');
    tenjou(kI, 0, 2.0, 4.2, 8.19, CH, 's_tenjou'); tenjou(kS, 4.2, 3.4, 7.28, 8.19, CH, 's_tenjou');
    kG.box(1.62, 0, 1.0, 0.1, FY, 2.0, { c: '#7a5636', kado: 0.004 });
    var KB = { t: 's_kabe', t2: 's_kabe', c: '#ffffff', habaki: '#5a3e28' };
    kabeV(kG, 0, 0, 2.0, CH, [[0.2, 1.8, 0, 1.95]], KB);
    kabeV(kI, 0, 2.0, 8.19, CH, [[2.85, 4.5, 1.15, 2.25], [6.05, 6.65, 1.45, 2.25]], KB);
    kabeU(kR, 0, 0, 7.28, CH, [], KB);
    kabeU(kG, 2.0, 0, 1.6, CH, [], KB);
    kabeU(kR, 2.0, 1.6, 4.2, CH, [[1.8, 3.4, FY, FY + 1.85]], KB);
    kabeU(kR, 1.2, 4.2, 7.28, CH, [[4.4, 5.2, FY, FY + 1.85]], KB);
    kabeV(kR, 7.28, 0, 1.2, CH, [], KB); kabeV(kR, 4.2, 1.2, 2.0, CH, [], KB);
    kabeV(kI, 4.2, 2.0, 8.19, CH, [[5.0, 5.9, FY, FY + 1.85]], { t: 's_kabe2', t2: 's_kabe', c: '#ffffff', habaki: '#5a3e28' });
    kabeU(kI, 8.19, 0, 4.2, CH, [], KB);
    kabeU(kS, 3.4, 4.2, 7.28, CH, [], { t: 's_kabe2', t2: 's_kabe2', c: '#ffffff', habaki: '#5a3e28' });
    kabeV(kS, 7.28, 3.4, 8.19, CH, [[3.65, 5.2, 0.3, 2.25]], { t: 's_kabe2', t2: 's_kabe2', c: '#ffffff', habaki: '#5a3e28' });
    kabeU(kS, 8.19, 4.2, 7.28, CH, [], { t: 's_kabe2', t2: 's_kabe2', c: '#ffffff', habaki: '#5a3e28' });
    [[kI, 0.07, 2.07], [kI, 4.13, 2.07], [kI, 0.07, 8.12], [kI, 4.13, 8.12], [kS, 7.21, 3.47], [kS, 7.21, 8.12], [kS, 4.27, 8.12], [kG, 0.07, 0.07], [kR, 4.27, 1.27]].forEach(function (q) { q[0].box(q[1], 0, q[2], 0.11, CH, 0.11, { c: HASHIRA }); });
    kI.box(2.1, FY + 1.85, 2.08, 4.2, 0.08, 0.06, { c: KAMOI }); kI.box(4.13, FY + 1.85, 5.1, 0.06, 0.08, 6.2, { c: KAMOI });
    kS.box(5.74, FY + 1.85, 3.47, 3.08, 0.08, 0.06, { c: KAMOI }); kS.box(4.27, FY + 1.85, 5.8, 0.06, 0.08, 4.8, { c: KAMOI });
    kG.box(0.03, 0, 0.6, 0.03, 1.95, 0.82, { t: { r: 's_garasudo', l: 's_garasudo', s: 'shiro' }, fit: 'rl', c: '#ffffff' });
    kG.box(0.08, 0, 0.62, 0.03, 1.95, 0.82, { t: { r: 's_garasudo', l: 's_garasudo', s: 'shiro' }, fit: 'rl', c: '#ffffff' });
    kG.box(0.06, 1.95, 1.0, 0.12, 0.08, 1.7, { c: KAMOI }); kG.box(0.06, 0, 1.0, 0.12, 0.02, 1.7, { c: '#6a6660' });
    kG.box(0.95, 0, 0.22, 1.3, 0.9, 0.4, { t: { k: 's_kit', s: 'shiro' }, fit: 'k', c: '#d9c9a6', kage: 0.25 });
    kG.box(0.95, 0.9, 0.22, 1.34, 0.03, 0.44, { c: '#6b4a30' });
    kG.box(0.6, 0.93, 0.2, 0.18, 0.12, 0.12, { c: '#d8d2c2' }); kG.tama(0.6, 1.1, 0.2, 0.09, 0.07, 0.09, { c: '#6f9a62' });
    kG.men(0.95, 1.45, 0.05, 0.5, 0.36, { muki: 'f', t: 's_shashin' }); kG.box(0.95, 1.25, 0.03, 0.56, 0.42, 0.02, { c: '#6b4a30' });
    kG.tsutsu(1.35, 0, 1.75, 0.13, 0.5, { n: 10, c: '#7a7e84' });
    [[0.02, '#2f4a78'], [-0.03, '#c8262e']].forEach(function (q) { kG.box(1.35 + q[0], 0.1, 1.75, 0.025, 0.85, 0.025, { c: q[1], rz: q[0] * 4 }); });
    kG.box(1.0, 0, 1.05, 0.7, 0.004, 0.55, { c: '#a9746a' });
    for (var st = 0; st < 8; st++) {
      var u0 = 5.45 + st * 0.23, yt = FY + (st + 1) * 0.215;
      kR.box(u0 + 0.115, FY, 0.6, 0.23, yt - FY, 1.08, { t: { t: 's_ita', s: 's_ita' }, c: '#ffffff' });
      kR.box(u0 + 0.115, yt - 0.02, 0.6, 0.25, 0.03, 1.1, { c: '#7a5636' });
    }
    kR.box(6.37, FY + 1.95, 0.6, 1.86, CH - FY - 1.95, 1.18, { c: '#2a241e' });
    kR.box(5.42, FY, 1.17, 0.05, 0.95, 0.05, { c: HASHIRA }); kR.box(6.35, FY + 0.95, 1.17, 1.9, 0.05, 0.05, { c: HASHIRA, rz: -0.42 });
    kR.men(4.8, FY + 0.93, 1.16, 0.78, 1.82, { muki: 'k', t: 's_tobira' });
    kR.box(4.8, FY, 1.19, 0.86, 1.88, 0.03, { c: '#c9b28a' });
    kR.box(2.2, FY, 2.0, 0.82, 1.85, 0.03, { t: { f: 's_garasudo', k: 's_garasudo', s: 'shiro' }, fit: 'fk', c: '#ffffff' });
    kR.box(2.22, FY, 2.05, 0.82, 1.85, 0.03, { t: { f: 's_garasudo', k: 's_garasudo', s: 'shiro' }, fit: 'fk', c: '#ffffff' });
    kR.box(3.0, FY + 1.85, 2.0, 1.7, 0.08, 0.14, { c: KAMOI });
    kI.box(0.31, FY, 6.6, 0.62, 0.85, 1.8, { t: { r: 's_kit', s: 'shiro' }, fit: 'r', c: '#ffffff' });
    kI.box(0.32, FY + 0.85, 6.6, 0.66, 0.04, 1.84, { c: '#c3c8cb' });
    kI.box(0.3, FY + 0.82, 6.35, 0.42, 0.05, 0.5, { c: '#a9b0b4' }); kI.box(0.08, FY + 0.89, 6.35, 0.03, 0.28, 0.03, { c: '#9aa0a4' }); kI.box(0.16, FY + 1.15, 6.35, 0.18, 0.03, 0.03, { c: '#9aa0a4' });
    kI.box(0.3, FY + 0.89, 7.15, 0.44, 0.1, 0.5, { c: '#3a3a3c' });
    kI.tsutsu(0.3, FY + 0.99, 7.05, 0.1, 0.12, { n: 12, r2: 0.08, c: '#c9ccce' }); kI.box(0.3, FY + 1.13, 7.05, 0.12, 0.02, 0.02, { c: '#2a2a2c' });
    kI.box(0.15, FY + 1.25, 6.85, 0.3, 0.5, 1.2, { t: { r: 's_kit', s: 'shiro' }, fit: 'r', c: '#ffffff' });
    kI.box(0.4, FY, 7.8, 0.7, 1.6, 0.7, { c: '#e8e2d2' }); kI.box(0.77, FY + 0.9, 7.6, 0.02, 0.45, 0.03, { c: '#b9b2a6' });
    kI.men(0.06, FY + 1.85, 6.35, 0.6, 0.8, { muki: 'r', t: 's_lace', mat: 'tr', a: 0.6 });
    var tU = 2.1, tV = 6.6;
    kI.box(tU, FY + 0.68, tV, 0.8, 0.04, 1.2, { c: '#7a5636', kage: 0.3, yuka: FY });
    kI.box(tU, FY + 0.72, tV, 0.82, 0.006, 1.22, { t: 's_kakefu', c: '#ffffff' });
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) { kI.box(tU + q[0] * 0.34, FY, tV + q[1] * 0.54, 0.045, 0.68, 0.045, { c: '#5a3e28' }); });
    isu(kI, 1.45, 6.3, 0, '#8a5a3a', { y: FY, ashi: '#5a3e28' }); isu(kI, 1.45, 6.9, 0, '#8a5a3a', { y: FY, ashi: '#5a3e28' });
    isu(kI, 2.75, 6.3, Math.PI, '#8a5a3a', { y: FY, ashi: '#5a3e28' }); isu(kI, 2.75, 6.9, Math.PI, '#8a5a3a', { y: FY, ashi: '#5a3e28' });
    kI.tsutsu(tU, FY + 0.726, tV - 0.25, 0.05, 0.1, { n: 10, c: '#e8e2d2' }); kI.box(tU + 0.12, FY + 0.726, tV + 0.2, 0.12, 0.05, 0.08, { c: '#c9b28a' });
    kI.tsutsu(tU, FY + 1.85, tV, 0.26, 0.12, { n: 14, r2: 0.18, c: '#f2ece0', e: 2 + SW.kit }); kI.box(tU, FY + 1.97, tV, 0.01, CH - FY - 1.97, 0.01, { c: '#3a3028' });
    kI.tsutsu(2.0, FY + 0.3, 3.4, 0.45, 0.035, { n: 20, c: '#6b4a30', kage: 0.3 }); kI.tsutsu(2.0, FY, 3.4, 0.05, 0.3, { n: 8, c: '#5a3e28' });
    [[-1, 0, 0], [1, 0, 0], [0, 1, Math.PI / 2]].forEach(function (q) { kI.box(2.0 + q[0] * 0.75, FY, 3.4 + q[1] * 0.75, 0.55, 0.08, 0.55, { t: { t: 's_zabuton', s: 'shiro' }, c: '#ffffff', ry: q[2] + yure(0.12) }); });
    kI.box(2.0, FY + 0.335, 3.3, 0.16, 0.08, 0.16, { c: '#3f6a5a' }); kI.tsutsu(1.82, FY + 0.335, 3.5, 0.04, 0.08, { n: 10, c: '#e8e2d2' });
    kI.box(3.98, FY, 3.0, 0.42, 1.4, 1.2, { t: { l: 's_dansu', s: 's_ita' }, fit: 'l', c: '#6b4a30', kage: 0.25 });
    kI.box(3.96, FY + 1.4, 3.0, 0.44, 0.03, 1.24, { c: '#4e3420' });
    kI.box(3.95, FY + 1.43, 2.7, 0.04, 0.22, 0.3, { c: '#5a3e28' }); kI.men(3.92, FY + 1.54, 2.7, 0.24, 0.18, { muki: 'l', t: 's_shashin' });
    kI.tsutsu(3.95, FY + 1.43, 3.35, 0.06, 0.16, { n: 10, c: '#d9cfbf' }); kI.tama(3.95, FY + 1.66, 3.35, 0.1, 0.08, 0.1, { c: '#7aa66c' });
    kI.box(2.0, FY + 1.95, 3.4, 0.55, 0.14, 0.55, { c: '#efe3c8', e: 2 + SW.ima }); kI.box(2.0, FY + 2.09, 3.4, 0.01, CH - FY - 2.09, 0.01, { c: '#3a3028' });
    kI.men(0.06, FY + 1.95, 3.67, 1.65, 0.9, { muki: 'r', t: 's_lace', mat: 'tr', a: 0.55 });
    var bU = 6.78, bV = 6.55;
    kS.box(bU, FY, bV, 0.95, 0.3, 2.05, { c: '#8a6440', kage: 0.3, yuka: FY });
    kS.box(bU, FY + 0.3, bV, 0.9, 0.14, 2.0, { c: '#ffffff' });
    kS.box(bU - 0.02, FY + 0.43, bV + 0.18, 0.94, 0.08, 1.6, { t: 's_futon', c: '#ffffff' });
    kS.box(bU, FY + 0.45, bV - 0.78, 0.6, 0.1, 0.36, { c: '#f4f2ec' });
    kS.box(bU, FY, bV - 1.0, 0.95, 0.75, 0.05, { c: '#8a6440' });
    var dU = 5.1, dV = 7.9;
    kS.box(dU, FY, dV, 1.0, 0.7, 0.56, { c: '#a87a4e', kage: 0.3, yuka: FY });
    kS.box(dU, FY + 0.7, dV, 1.02, 0.03, 0.58, { c: '#c4a27a' });
    kS.box(dU, FY + 0.73, dV + 0.18, 1.0, 0.7, 0.2, { c: '#a87a4e' }); kS.box(dU, FY + 0.73, dV + 0.08, 0.96, 0.02, 0.02, { c: '#6b4a30' });
    kS.men(dU, FY + 1.17, dV + 0.075, 0.9, 0.22, { muki: 'k', t: 's_hon' });
    isu(kS, dU, dV - 0.62, Math.PI / 2, '#c8262e', { y: FY, se: '#c8262e', ashi: '#6b6f74' });
    kS.box(dU - 0.05, FY + 0.73, dV - 0.05, 0.3, 0.012, 0.22, { c: '#f6f2ea', ry: yure(0.2) });
    kS.box(dU + 0.3, FY + 0.73, dV - 0.02, 0.26, 0.02, 0.19, { c: '#2f6ab0', ry: 0.2 });
    kS.tsutsu(dU - 0.4, FY + 0.73, dV + 0.05, 0.06, 0.015, { n: 10, c: '#d8dadc' }); kS.box(dU - 0.4, FY + 0.73, dV + 0.05, 0.015, 0.36, 0.015, { c: '#d8dadc', rz: 0.25 });
    kS.tsutsu(dU - 0.34, FY + 1.06, dV - 0.02, 0.06, 0.06, { n: 10, r2: 0.03, c: '#f4f2ec', e: 2 + SW.desk });
    kS.box(dU + 0.52, FY + 0.35, dV - 0.3, 0.06, 0.3, 0.28, { c: '#1e1e24' }); kS.box(dU + 0.52, FY + 0.5, dV - 0.3, 0.07, 0.05, 0.3, { c: '#c8262e' });
    kS.box(4.4, FY, 7.0, 0.32, 0.9, 0.8, { c: '#e9e2d2', kage: 0.25, yuka: FY }); kS.box(4.42, FY + 0.45, 7.0, 0.3, 0.02, 0.76, { c: '#d6cdb8' });
    kS.tama(4.4, FY + 1.01, 6.85, 0.11, 0.11, 0.11, { t: 's_ball', c: '#ffffff' });
    kS.tsutsu(4.4, FY + 0.9, 7.2, 0.035, 0.04, { n: 8, c: '#c9a23a' }); kS.tsutsu(4.4, FY + 0.94, 7.2, 0.012, 0.06, { n: 6, c: '#c9a23a' }); kS.tsutsu(4.4, FY + 1.0, 7.2, 0.05, 0.07, { n: 10, r2: 0.03, c: '#e0b840' });
    kS.box(4.42, FY + 0.48, 6.85, 0.24, 0.16, 0.2, { c: '#2f4a78' }); kS.box(4.42, FY + 0.48, 7.15, 0.24, 0.2, 0.22, { c: '#c8262e' });
    kS.box(4.28, FY + 1.92, 7.0, 0.04, 0.03, 0.3, { c: '#9aa0a4' });
    kS.men(4.29, FY + 1.5, 7.0, 0.5, 0.62, { muki: 'r', t: 's_uni' });
    kS.men(5.8, FY + 1.55, 3.47, 0.5, 0.69, { muki: 'f', t: 's_poster' });
    curtain(kS, A, 'v', 7.18, 3.65, 4.0, 2.35, 2.3, 4, { t: 's_curtain' });
    curtain(kS, A, 'v', 7.18, 4.85, 5.2, 2.35, 2.3, 4, { t: 's_curtain' });
    kS.box(7.2, 2.35, 4.42, 0.06, 0.04, 1.8, { c: '#8a6440' });
    kS.box(5.74, FY + 2.12, 5.8, 0.4, 0.1, 0.4, { c: '#f6f4ee', e: 2 + SW.souta });
    kS.box(5.74, FY + 2.22, 5.8, 0.01, CH - FY - 2.22, 0.01, { c: '#3a3028' });
    kI.box(4.2, FY, 6.35, 0.03, 1.85, 0.9, { t: { r: 's_fusuma', l: 's_fusuma', s: 'shiro' }, fit: 'rl', c: '#ffffff' });
    kI.box(4.2, FY + 1.85, 5.45, 0.14, 0.08, 1.0, { c: KAMOI });
    kG.tsutsu(0.9, CH - 0.12, 1.0, 0.12, 0.1, { n: 10, r2: 0.08, c: '#fff1d8', e: 2 + SW.genkan });
    kR.tsutsu(3.0, CH - 0.12, 1.0, 0.12, 0.1, { n: 10, r2: 0.08, c: '#fff1d8', e: 2 + SW.rouka });
    kS.hizashi([[7.2, FY + 0.004, 3.7], [7.2, FY + 0.004, 5.15], [5.9, FY + 0.004, 5.6], [5.9, FY + 0.004, 4.1]], '#c08a50', J.asa);
    kI.hizashi([[0.1, FY + 0.004, 2.9], [0.1, FY + 0.004, 4.45], [1.4, FY + 0.004, 4.8], [1.4, FY + 0.004, 3.2]], '#a06a3a', J.yuugata);
    var lamps = [
      { p: [-1.6, 1.7, 3.7], mado: 'w', r: 6.5, heya: B.ima, i: 0.9 },
      { p: [-1.2, 1.6, 6.35], mado: 'w', r: 4.0, heya: B.ima, i: 0.5 },
      { p: [-1.2, 1.4, 1.3], mado: 'w', r: 3.6, heya: B.genkan | B.rouka, i: 0.6 },
      { p: [8.9, 1.4, 4.4], mado: 'e', r: 6.5, heya: B.souta, i: 1.0 },
      { p: [2.0, 2.1, 3.4], c: '#fff0d4', i: 0.75, r: 4.2, heya: B.ima, sw: 'ima' },
      { p: [2.1, 2.0, 6.6], c: '#f4f2ea', i: 0.7, r: 3.8, heya: B.ima, sw: 'kit' },
      { p: [5.74, 2.3, 5.8], c: '#f6f4ee', i: 0.75, r: 4.2, heya: B.souta, sw: 'souta' },
      { p: [4.8, 1.3, 7.85], c: '#fff0d6', i: 0.6, r: 1.6, heya: B.souta, sw: 'desk' },
      { p: [0.9, 2.4, 1.0], c: '#fff1d8', i: 0.55, r: 3.0, heya: B.genkan | B.rouka, sw: 'genkan' },
      { p: [3.0, 2.4, 1.0], c: '#fff1d8', i: 0.5, r: 3.4, heya: B.rouka | B.genkan, sw: 'rouka' }
    ];
    var sw0 = {
      asa: { genkan: 0.3, rouka: 0.3, ima: 0, kit: 0.6, souta: 0, desk: 0 },
      hiru: { genkan: 0, rouka: 0.2, ima: 0, kit: 0, souta: 0, desk: 0 },
      yuugata: { genkan: 0.7, rouka: 0.7, ima: 0.8, kit: 1, souta: 0.5, desk: 0.6 },
      tasogare: { genkan: 1, rouka: 1, ima: 1, kit: 1, souta: 1, desk: 1 },
      yoru: { genkan: 1, rouka: 1, ima: 1.1, kit: 1, souta: 1, desk: 1 }
    };
    var P = {
      asa: { sora: '#c6c8d8', yuka: '#8e8698', k: 0.92, iro: '#fff8ee', sai: 1.08, addK: 1.2, mado: { w: [0.85, 0.88, 0.95, 0.7], e: [1.0, 0.88, 0.72, 1.15] } },
      hiru: { sora: '#cccede', yuka: '#968ea2', k: 0.95, iro: '#fffcf4', sai: 1.06, addK: 0.8, mado: { w: [1.0, 0.97, 0.9, 1.0], e: [0.92, 0.94, 1.0, 0.9] } },
      yuugata: { sora: '#b2a9b0', yuka: '#82766f', k: 0.88, iro: '#fff0e0', sai: 1.1, addK: 1.0, mado: { w: [1.0, 0.68, 0.42, 1.1], e: [0.6, 0.6, 0.84, 0.5] } },
      tasogare: { sora: '#686e8c', yuka: '#4a4c5e', k: 0.8, iro: '#f8f2ea', sai: 1.05, addK: 1.0, mado: { w: [0.6, 0.48, 0.62, 0.6], e: [0.42, 0.47, 0.82, 0.5] } },
      yoru: { sora: '#58607e', yuka: '#383c52', k: 0.72, iro: '#fbf4e8', sai: 1.0, addK: 1.0, mado: { w: [0.22, 0.26, 0.44, 0.4], e: [0.2, 0.26, 0.48, 0.4] } }
    };
    var kamera = [
      { id: 'souta_genkan', namae: '颯太の家の玄関(廊下から 土間と引き戸)', pos: [4.0, 1.55, 1.05], mi: [0.0, 0.85, 1.1], fov: { tate: 66, yoko: 58 } },
      { id: 'souta_ima', namae: '颯太の家の居間(台所のすみから 食卓と茶の間)', pos: [3.85, 1.55, 7.85], mi: [0.6, 0.85, 3.1], fov: { tate: 66, yoko: 58 } },
      { id: 'souta_heya', namae: '颯太の部屋(窓のそばから 机・ユニフォーム・ボール)', pos: [7.0, 1.55, 3.75], mi: [4.6, 0.95, 7.5], fov: { tate: 66, yoko: 58 } }
    ];
    return {
      lamps: lamps, sw: SW, kamera: kamera, haikei: [],
      jikan: function (t) { var q = P[t] || P.hiru; q.sw = sw0[t] || sw0.hiru; return q; },
      heya: [
        { namae: '居間', mi: [2.1, 1.0, 5.0], u: [0, 4.2], v: [2.0, 8.19] },
        { namae: '颯太の部屋', mi: [5.7, 1.0, 5.8], u: [4.2, 7.28], v: [3.4, 8.19] },
        { namae: '玄関と廊下', mi: [2.0, 1.0, 1.0], u: [0, 7.28], v: [0, 2.0] }
      ],
      machi: { x: 92.2, z: 28.445, memo: 'ie_3-2-3 の箱の北西のすみ・y = 地面 + 0.2 に置く。回さない' }
    };
  };
  function moyouGoushi(A) {
    A.add('g_floor', 256, 256, function (g, w, h) { E.mokume(g, w, h, { iro: '#b88d5f', ita: 6, seed: 61 }); }, 1.5);
    A.add('g_kabe', 128, 128, function (g, w, h) { E.fill(g, '#ece4d4', 0, 0, w, h); E.tsubu(g, w, h, 1200, '#d9cfbd', 0.3, 1, 62); }, 0.9);
    A.add('g_tenjou', 128, 128, function (g, w, h) { E.fill(g, '#f3f0e8', 0, 0, w, h); E.tsubu(g, w, h, 900, '#ddd8cc', 0.3, 1, 63); }, 1.0);
    A.add('g_doma', 128, 128, function (g, w, h) { E.tile(g, w, h, 4, 4, '#a8a196', '#8f887e', 0.1, 64); }, 0.9);
    A.add('g_door', 64, 128, function (g, w, h) { E.fill(g, '#7a6252', 0, 0, w, h); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(6, 10, w - 12, h * 0.38); g.fillRect(6, h * 0.55, w - 12, h * 0.38); E.fill(g, '#c9c3b6', w - 12, h * 0.5, 6, 3); }, 1, true);
    A.add('g_tobira', 64, 128, function (g, w, h) { E.fill(g, '#efe9dc', 0, 0, w, h); g.strokeStyle = 'rgba(120,100,80,0.3)'; g.lineWidth = 2; g.strokeRect(6, 8, w - 12, h - 16); E.fill(g, '#a8a092', w - 14, h * 0.5, 8, 3); }, 1, true);
    A.add('g_kit', 128, 128, function (g, w, h) { E.fill(g, '#d9cbb4', 0, 0, w, h); for (var i = 0; i < 4; i++) { g.strokeStyle = 'rgba(110,90,60,0.35)'; g.lineWidth = 2; g.strokeRect(i * 32 + 2, 4, 28, h - 8); E.fill(g, '#8a7a60', i * 32 + 12, 14, 8, 3); } }, 1, true);
    var SJ_YOKO = [['陸上競技の部', '第一位'], ['水泳の部', '金賞'], ['書写の部', '金賞']], SJ_TATE = [['数学の部', '優秀賞'], ['英語の部', '金賞']];
    A.add('g_shoujou', 160 * 4, 112, function (g, W, h) {
      var w = 160;
      SJ_YOKO.forEach(function (t, k) {
        g.save(); g.translate(k * w, 0);
        E.fill(g, '#c9a24a', 0, 0, w, h); E.fill(g, '#fbf8ef', 7, 7, w - 14, h - 14);
        g.strokeStyle = 'rgba(190,160,80,0.7)'; g.lineWidth = 2; g.strokeRect(12, 12, w - 24, h - 24);
        E.teji(g, '賞状', w / 2, 34, 24, '#2f2b28', { font: 'min', align: 'center', kata: 0, yure: 0 });
        E.teji(g, t[0], w / 2, 62, 14, '#3a3632', { font: 'min', align: 'center', max: w - 40, kata: 0, yure: 0 });
        E.teji(g, t[1], w / 2, 84, 17, '#3a3632', { font: 'min', align: 'center', max: w - 40, kata: 0, yure: 0 });
        E.maru(g, w - 34, h - 26, 8, 'rgba(200,60,50,0.75)');
        g.restore();
      });
      g.save(); g.translate(3 * w, 0);
      E.fill(g, '#2f5d8a', 0, 0, w, h); E.fill(g, '#e9c64a', 0, h - 34, w, 24);
      E.teji(g, '数学', 24, 34, 30, '#ffffff', { font: 'maru', kata: 0, yure: 0 });
      E.teji(g, '中学 総まとめ', 24, 64, 14, '#dfe8f2', { font: 'maru', kata: 0, yure: 0 });
      E.teji(g, 'よく出る問題', w / 2, h - 22, 13, '#2f3a4a', { font: 'maru', align: 'center', kata: 0, yure: 0 });
      g.restore();
    }, 1, true);
    A.add('g_shoujou2', 112 * 2, 160, function (g, W, h) {
      var w = 112;
      SJ_TATE.forEach(function (t, k) {
        g.save(); g.translate(k * w, 0);
        E.fill(g, '#2d2a28', 0, 0, w, h); E.fill(g, '#fbf8ef', 6, 6, w - 12, h - 12);
        E.teji(g, '賞状', w - 30, 22, 22, '#2f2b28', { font: 'min', tate: true, kata: 0, yure: 0 });
        E.teji(g, t[0], w / 2 - 4, 30, 13, '#3a3632', { font: 'min', tate: true, kata: 0, yure: 0 });
        E.teji(g, t[1], 26, 46, 15, '#3a3632', { font: 'min', tate: true, kata: 0, yure: 0 });
        E.maru(g, 22, h - 22, 7, 'rgba(200,60,50,0.75)');
        g.restore();
      });
    }, 1, true);
    A.add('g_ribbon', 32, 96, function (g, w, h) { E.fill(g, '#2a4a9a', 0, 0, w, h); E.fill(g, '#e8c84a', w / 2 - 3, 0, 6, h); }, 1, true);
    A.add('g_sofa', 64, 64, function (g, w, h) { E.fill(g, '#6f7a6a', 0, 0, w, h); E.tsubu(g, w, h, 500, '#5d6858', 0.4, 1, 65); }, 0.5);
    A.add('g_rug', 128, 128, function (g, w, h) { E.fill(g, '#b9a88e', 0, 0, w, h); g.strokeStyle = 'rgba(120,96,70,0.45)'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20); E.tsubu(g, w, h, 900, '#a8977d', 0.3, 1, 66); }, 2.0, true);
    A.add('g_curtain', 64, 64, function (g, w, h) { E.fill(g, '#c9bfa8', 0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.15)'; for (var x = 0; x < w; x += 8) g.fillRect(x, 0, 2, h); }, 0.6);
    A.add('g_lace', 64, 64, function (g, w, h) { E.fill(g, '#fbfaf6', 0, 0, w, h); g.fillStyle = 'rgba(200,190,170,0.3)'; for (var x = 0; x < w; x += 6) g.fillRect(x, 0, 2, h); }, 0.5);
    A.add('g_kakefu', 128, 128, function (g, w, h) { E.fill(g, '#eae6dc', 0, 0, w, h); g.fillStyle = 'rgba(150,120,80,0.25)'; for (var i = 0; i < w; i += 20) { g.fillRect(i, 0, 3, h); g.fillRect(0, i, w, 3); } }, 0.6);
    A.add('g_e', 64, 48, function (g, w, h) { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#a8c8e0'); gr.addColorStop(0.6, '#eae4d4'); gr.addColorStop(1, '#6a9a8a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); E.fill(g, 'rgba(70,100,90,0.6)', 0, h * 0.7, w, h * 0.3); }, 1, true);
    A.add('g_karenda', 96, 128, function (g, w, h) {
      E.fill(g, '#f8f6f0', 0, 0, w, h); E.fill(g, '#7ea0c0', 0, 0, w, h * 0.35);
      for (var r = 0; r < 5; r++) for (var c = 0; c < 7; c++) E.fill(g, 'rgba(80,80,80,0.35)', 6 + c * 12.5, h * 0.42 + r * 14, 6, 4);
    }, 1, true);
  }
  N.heya.tsuyoshi_ie = function (S) {
    var A = S.A; moyouGoushi(A);
    var R = N.rand(1216);
    function yure(a) { return (R() - 0.5) * 2 * (a || 0.1); }
    var B = { genkan: 1, rouka: 2, ldk: 4 }, CH = 2.55, FY = 0.15;
    var SW = { genkan: 0, rouka: 1, ldk: 2, kit: 3, tana: 4 };
    var kG = S.heya(B.genkan, 'genkan'), kR = S.heya(B.rouka, 'rouka'), kL = S.heya(B.ldk, 'ldk');
    kG.kado = 0.008; kR.kado = 0.008; kL.kado = 0.01;
    var KB = { t: 'g_kabe', t2: 'g_kabe', c: '#ffffff', habaki: '#8a7a66' };
    yuka(kG, 0, 0, 2.0, 1.1, 'g_doma', null, 0);
    yuka(kR, 0.4, 1.1, 1.6, 6.0, 'g_floor', null, FY);
    yuka(kL, 0, 6.0, 6.0, 10.8, 'g_floor', null, FY);
    kG.box(1.0, 0, 1.1, 1.2, FY, 0.08, { c: '#8a6a4a' });
    tenjou(kG, 0, 0, 2.0, 1.1, CH, 'g_tenjou'); tenjou(kR, 0.4, 1.1, 1.6, 6.0, CH, 'g_tenjou'); tenjou(kL, 0, 6.0, 6.0, 10.8, CH, 'g_tenjou');
    kabeU(kG, 0, 0, 2.0, CH, [[0.78, 1.62, 0, 2.0]], KB);
    kabeV(kG, 0, 0, 1.1, CH, [], KB); kabeV(kG, 2.0, 0, 1.1, CH, [], KB);
    kabeU(kG, 1.1, 0, 0.4, CH, [], KB); kabeU(kG, 1.1, 1.6, 2.0, CH, [], KB);
    kabeV(kR, 0.4, 1.1, 6.0, CH, [], KB);
    kabeV(kR, 1.6, 1.1, 6.0, CH, [[2.0, 2.75, FY, FY + 1.95], [3.35, 4.05, FY, FY + 1.95], [4.75, 5.5, FY, FY + 1.95]], KB);
    kabeU(kL, 6.0, 0, 6.0, CH, [[0.5, 1.5, FY, FY + 2.0]], KB);
    kabeV(kL, 0, 6.0, 10.8, CH, [], KB); kabeV(kL, 6.0, 6.0, 10.8, CH, [], KB);
    kabeU(kL, 10.8, 0, 6.0, CH, [[0.6, 5.4, 0.2, 2.15]], KB);
    garasu(kL, 'u', 10.78, 0.6, 5.4, 0.2, 2.15, { n: 2, wc: '#b9bcbe' });
    [[2.0, 2.75], [3.35, 4.05], [4.75, 5.5]].forEach(function (q) {
      kR.men(1.53, FY + 0.975, (q[0] + q[1]) / 2, q[1] - q[0] - 0.04, 1.93, { muki: 'l', t: 'g_tobira' });
      kR.box(1.58, FY + 1.95, (q[0] + q[1]) / 2, 0.06, 0.05, q[1] - q[0] + 0.08, { c: '#d9d2c2' });
    });
    var dh = 2.0, dw = 0.84, da = -1.25;
    kG.box(1.62 - Math.cos(-da) * dw / 2, 0, Math.sin(-da) * dw / 2 + 0.03, dw, dh, 0.045, { t: { f: 'g_door', k: 'g_door', s: 'shiro' }, fit: 'fk', c: '#ffffff', ry: -da });
    kG.box(0.2, 0, 0.55, 0.4, 1.0, 0.9, { t: { r: 'g_kit', s: 'shiro' }, fit: 'r', c: '#ffffff', kage: 0.25 });
    kG.box(0.2, 1.0, 0.55, 0.42, 0.03, 0.92, { c: '#8a6a4a' });
    kG.box(0.22, 1.03, 0.4, 0.12, 0.1, 0.12, { c: '#e9e4d8' }); kG.tama(0.22, 1.18, 0.4, 0.08, 0.07, 0.08, { c: '#7aa66c' });
    kG.box(0.2, 1.03, 0.78, 0.18, 0.02, 0.14, { c: '#7a6a58' });
    kG.tsutsu(1.82, 0, 0.92, 0.11, 0.45, { n: 10, c: '#6b7076' });
    kG.box(1.82, 0.08, 0.92, 0.02, 0.8, 0.02, { c: '#2a2e36' });
    kG.box(1.0, 0, 0.6, 0.6, 0.004, 0.45, { c: '#7a8aa0' });
    kR.men(0.47, FY + 1.5, 2.4, 0.42, 0.56, { muki: 'r', t: 'g_karenda' });
    kG.tsutsu(1.0, CH - 0.1, 0.6, 0.12, 0.08, { n: 10, r2: 0.09, c: '#fff1d8', e: 2 + SW.genkan });
    kR.tsutsu(1.0, CH - 0.1, 3.6, 0.12, 0.08, { n: 10, r2: 0.09, c: '#fff1d8', e: 2 + SW.rouka });
    kL.box(3.4, FY, 6.33, 2.8, 0.86, 0.65, { t: { k: 'g_kit', s: 'shiro' }, fit: 'k', c: '#ffffff', kage: 0.25 });
    kL.box(3.4, FY + 0.86, 6.34, 2.84, 0.04, 0.68, { c: '#c8c6c0' });
    kL.box(3.0, FY + 0.84, 6.3, 0.7, 0.05, 0.42, { c: '#a9b0b4' }); kL.box(3.0, FY + 0.9, 6.1, 0.03, 0.3, 0.03, { c: '#9aa0a4' }); kL.box(3.0, FY + 1.18, 6.18, 0.03, 0.03, 0.18, { c: '#9aa0a4' });
    kL.box(4.3, FY + 0.9, 6.3, 0.6, 0.04, 0.46, { c: '#2e2e30' });
    kL.box(3.4, FY + 1.5, 6.2, 2.8, 0.7, 0.36, { t: { k: 'g_kit', s: 'shiro' }, fit: 'k', c: '#ffffff' });
    kL.box(4.3, FY + 1.2, 6.25, 0.6, 0.3, 0.42, { c: '#c9ccce' });
    kL.box(5.6, FY, 6.38, 0.7, 1.8, 0.7, { c: '#e6e4de', kage: 0.25 }); kL.box(5.6, FY + 0.95, 6.74, 0.03, 0.5, 0.02, { c: '#b9b6ae' });
    var tU = 3.3, tV = 7.75;
    kL.box(tU, FY + 0.68, tV, 1.4, 0.04, 0.8, { c: '#8a6440', kage: 0.3, yuka: FY });
    kL.box(tU, FY + 0.72, tV, 1.0, 0.004, 0.4, { t: 'g_kakefu', c: '#ffffff' });
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) { kL.box(tU + q[0] * 0.62, FY, tV + q[1] * 0.32, 0.05, 0.68, 0.05, { c: '#6b4a30' }); });
    isu(kL, 2.95, 7.1, Math.PI / 2, '#9a7050', { y: FY, ashi: '#6b4a30' }); isu(kL, 3.65, 7.1, Math.PI / 2, '#9a7050', { y: FY, ashi: '#6b4a30' });
    isu(kL, 2.95, 8.4, -Math.PI / 2, '#9a7050', { y: FY, ashi: '#6b4a30' }); isu(kL, 3.65, 8.4, -Math.PI / 2, '#9a7050', { y: FY, ashi: '#6b4a30' });
    kL.box(3.65, FY + 0.5, 8.63, 0.26, 0.32, 0.05, { c: '#34466a', rx: 0.08 });
    kL.box(3.65, FY + 0.8, 8.62, 0.2, 0.03, 0.04, { c: '#2a3654' });
    kL.box(3.56, FY + 0.83, 8.6, 0.012, 0.14, 0.012, { c: '#e8e4da' }); kL.box(3.74, FY + 0.83, 8.6, 0.012, 0.14, 0.012, { c: '#e8e4da' });
    kL.box(2.95, FY + 0.72, 7.85, 0.26, 0.05, 0.36, { c: '#f2efe6', ry: 0.18 });
    kL.box(2.95, FY + 0.72, 7.85, 0.27, 0.004, 0.37, { c: '#2f5d8a', ry: 0.18 }); kL.box(2.95, FY + 0.774, 7.85, 0.27, 0.006, 0.37, { c: '#2f5d8a', ry: 0.18 });
    kL.men(2.95, FY + 0.7805, 7.85, 0.37, 0.27, { muki: 'u', ry: 0.18 - Math.PI / 2, t: 'g_shoujou', uv: [[0.752, 0.01], [0.998, 0.01], [0.998, 0.99], [0.752, 0.99]] });
    kL.tsutsu(tU, CH - 0.55, tV, 0.28, 0.12, { n: 14, r2: 0.2, c: '#f4efe2', e: 2 + SW.kit }); kL.box(tU, CH - 0.43, tV, 0.01, 0.43, 0.01, { c: '#3a3028' });
    var sU = 5.8;
    kL.box(sU, FY, 8.6, 0.4, 0.9, 2.6, { c: '#5e4430', kage: 0.3, yuka: FY });
    kL.box(sU - 0.01, FY + 0.9, 8.6, 0.44, 0.03, 2.64, { c: '#4a3424' });
    kL.box(sU - 0.21, FY + 0.45, 8.6, 0.01, 0.02, 2.5, { c: '#3a2818' });
    [[7.5, 0.42, '#d8b24a'], [7.85, 0.3, '#c9ccce'], [8.2, 0.55, '#e0bb50'], [8.6, 0.36, '#d8b24a'], [8.95, 0.48, '#c9ccce'], [9.3, 0.33, '#e0bb50'], [9.65, 0.26, '#b9803a']].forEach(function (q, i) {
      var y0 = FY + 0.93, hh = q[1], uu = sU - 0.02 + (i % 2) * 0.06;
      kL.box(uu, y0, q[0], 0.14, 0.07, 0.14, { c: '#efece6' }); kL.box(uu, y0 + 0.07, q[0], 0.1, hh * 0.25, 0.1, { c: '#3a3a3e' });
      kL.tsutsu(uu, y0 + 0.07 + hh * 0.25, q[0], 0.015, hh * 0.25, { n: 8, c: q[2] });
      kL.tsutsu(uu, y0 + 0.07 + hh * 0.5, q[0], 0.035, hh * 0.45, { n: 12, r2: 0.075, c: q[2] });
      if (i % 3 === 0) { kL.box(uu, y0 + 0.07 + hh * 0.75, q[0] - 0.09, 0.015, 0.06, 0.03, { c: q[2] }); kL.box(uu, y0 + 0.07 + hh * 0.75, q[0] + 0.09, 0.015, 0.06, 0.03, { c: q[2] }); }
    });
    [[7.45, 1.55, 'g_shoujou', 0.6, 0.42, 0], [8.15, 1.55, 'g_shoujou', 0.6, 0.42, 1], [8.85, 1.55, 'g_shoujou', 0.6, 0.42, 2], [9.6, 1.6, 'g_shoujou2', 0.38, 0.54, 0], [7.8, 2.08, 'g_shoujou', 0.5, 0.35, 2], [8.55, 2.08, 'g_shoujou2', 0.3, 0.42, 1], [9.15, 2.08, 'g_shoujou', 0.5, 0.35, 0]].forEach(function (q) {
      kL.box(5.91, FY + q[1] - q[4] / 2, q[0], 0.03, q[4], q[3], { c: '#7a5a2a' });
      var nn = q[2] === 'g_shoujou' ? 4 : 2, u0 = q[5] / nn + 0.002, u1 = (q[5] + 1) / nn - 0.002;
      kL.men(5.893, FY + q[1], q[0], q[3] - 0.02, q[4] - 0.02, { muki: 'l', t: q[2], uv: [[u0, 0.002], [u1, 0.002], [u1, 0.998], [u0, 0.998]] });
    });
    [9.95, 10.1, 10.25].forEach(function (v, i) {
      kL.men(5.92, FY + 1.75, v, 0.05, 0.28, { muki: 'l', t: 'g_ribbon' });
      kL.tsutsu(5.9, FY + 1.56, v, 0.045, 0.012, { n: 12, c: ['#e0bb50', '#c9ccce', '#e0bb50'][i], rz: Math.PI / 2 });
    });
    kL.men(5.975, FY + 1.02, 7.36, 0.03, 0.11, { muki: 'l', c: '#5a7ab0' });
    kL.tsutsu(5.95, FY + 0.965, 7.36, 0.032, 0.01, { n: 12, c: '#a8784a', rz: Math.PI / 2 });
    kL.box(5.9, FY + 0.93, 10.15, 0.16, 0.24, 0.12, { c: '#d8d2c4' }); kL.box(5.9, FY + 0.95, 10.15, 0.12, 0.18, 0.01, { c: '#f6f2e6' });
    kL.box(5.75, CH - 0.06, 8.6, 0.3, 0.05, 2.4, { c: '#f4f0e4', e: 2 + SW.tana });
    kL.box(1.6, FY, 9.6, 2.4, 0.006, 1.9, { t: 'g_rug', c: '#ffffff' });
    sofa(kL, 2.6, 9.6, 1.9, 'w', { y: FY, t: 'g_sofa', c: '#ffffff', cushion: [[0.55, '#8a9aa8']] });
    kL.box(1.5, FY + 0.33, 9.6, 0.5, 0.05, 0.9, { c: '#7a5a3c' }); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) { kL.box(1.5 + q[0] * 0.21, FY, 9.6 + q[1] * 0.41, 0.04, 0.33, 0.04, { c: '#5a4030' }); });
    kL.box(1.4, FY + 0.38, 9.45, 0.2, 0.015, 0.14, { c: '#3a3a3e' });
    kL.box(0.22, FY, 9.6, 0.44, 0.45, 1.6, { c: '#6b4a30', kage: 0.25 });
    kL.box(0.18, FY + 0.47, 9.6, 0.08, 0.6, 1.05, { c: '#1c1c20' }); kL.box(0.12, FY + 0.45, 9.6, 0.14, 0.02, 0.3, { c: '#2a2a2e' });
    kL.men(0.23, FY + 0.77, 9.6, 0.98, 0.54, { muki: 'r', c: '#26282e' });
    ueki(kL, 0.35, 10.45, 0.9, { y: FY });
    kL.tsutsu(1.8, CH - 0.06, 9.4, 0.3, 0.05, { n: 16, c: '#f6f4ee', e: 2 + SW.ldk });
    curtain(kL, A, 'u', 10.68, 0.6, 1.2, 2.3, 2.25, 4, { t: 'g_curtain' });
    curtain(kL, A, 'u', 10.68, 4.8, 5.4, 2.3, 2.25, 4, { t: 'g_curtain' });
    kL.men(3.0, FY + 1.1, 10.72, 3.5, 1.95, { muki: 'k', t: 'g_lace', mat: 'tr', a: 0.45 });
    kL.box(3.0, 2.32, 10.7, 5.0, 0.04, 0.06, { c: '#b9b2a4' });
    kL.box(0.03, FY + 1.35, 7.4, 0.03, 0.5, 0.7, { c: '#6b4a30' }); kL.men(0.05, FY + 1.6, 7.4, 0.62, 0.42, { muki: 'r', t: 'g_e' });
    kL.hizashi([[0.7, FY + 0.004, 10.7], [5.3, FY + 0.004, 10.7], [5.0, FY + 0.004, 9.0], [1.0, FY + 0.004, 9.0]], '#c9a070', J.hiru);
    var lamps = [
      { p: [3.0, 1.6, 12.6], mado: 's', r: 7.0, heya: B.ldk, i: 1.0 },
      { p: [1.0, 1.6, -0.9], mado: 'n', r: 3.0, heya: B.genkan | B.rouka, i: 0.35 },
      { p: [1.8, 2.3, 9.4], c: '#f6f4ee', i: 0.8, r: 4.5, heya: B.ldk, sw: 'ldk' },
      { p: [3.3, 1.9, 7.75], c: '#fff0d6', i: 0.6, r: 3.2, heya: B.ldk, sw: 'kit' },
      { p: [5.6, 2.3, 8.6], c: '#fff4e0', i: 0.55, r: 2.4, heya: B.ldk, sw: 'tana' },
      { p: [1.0, 2.3, 0.6], c: '#fff1d8', i: 0.55, r: 2.6, heya: B.genkan | B.rouka, sw: 'genkan' },
      { p: [1.0, 2.3, 3.6], c: '#fff1d8', i: 0.55, r: 3.4, heya: B.rouka | B.genkan, sw: 'rouka' }
    ];
    var sw0 = {
      asa: { genkan: 0.6, rouka: 0.6, ldk: 0.3, kit: 0.7, tana: 0 },
      hiru: { genkan: 0.5, rouka: 0.5, ldk: 0, kit: 0, tana: 0.3 },
      yuugata: { genkan: 0.8, rouka: 0.8, ldk: 0.8, kit: 1, tana: 0.8 },
      tasogare: { genkan: 1, rouka: 1, ldk: 1, kit: 1, tana: 1 },
      yoru: { genkan: 1, rouka: 1, ldk: 1.1, kit: 1, tana: 1 }
    };
    var P = {
      asa: { sora: '#d0ccd0', yuka: '#948c90', k: 0.92, iro: '#fff8ee', sai: 1.05, addK: 1.1, mado: { s: [0.92, 0.9, 0.9, 0.9], n: [0.8, 0.84, 0.95, 0.4] } },
      hiru: { sora: '#d6d1cc', yuka: '#9a9088', k: 0.95, iro: '#fffcf4', sai: 1.05, addK: 0.8, mado: { s: [1.0, 0.96, 0.88, 1.05], n: [0.85, 0.88, 0.98, 0.4] } },
      yuugata: { sora: '#b2a9b0', yuka: '#82766f', k: 0.88, iro: '#fff0e0', sai: 1.08, addK: 1.0, mado: { s: [0.9, 0.7, 0.55, 0.8], n: [0.6, 0.6, 0.84, 0.3] } },
      tasogare: { sora: '#686e8c', yuka: '#4a4c5e', k: 0.8, iro: '#f8f2ea', sai: 1.05, addK: 1.0, mado: { s: [0.5, 0.48, 0.66, 0.5], n: [0.42, 0.47, 0.82, 0.3] } },
      yoru: { sora: '#58607e', yuka: '#383c52', k: 0.72, iro: '#fbf4e8', sai: 1.0, addK: 1.0, mado: { s: [0.2, 0.24, 0.42, 0.35], n: [0.2, 0.26, 0.48, 0.3] } }
    };
    var kamera = [
      { id: 'goushi_genkan', namae: '剛士の家の玄関(廊下から 土間と開いたドア)', pos: [1.0, 1.55, 4.6], mi: [1.1, 0.9, 0.0], fov: { tate: 66, yoko: 58 } },
      { id: 'goushi_ima', namae: '剛士の家の居間(食卓とソファの間から 東の壁)', pos: [0.9, 1.5, 8.35], mi: [5.9, 1.3, 8.7], fov: { tate: 66, yoko: 58 } }
    ];
    return {
      lamps: lamps, sw: SW, kamera: kamera, haikei: [],
      jikan: function (t) { var q = P[t] || P.hiru; q.sw = sw0[t] || sw0.hiru; return q; },
      heya: [
        { namae: '居間', mi: [3.0, 1.0, 8.4], u: [0, 6.0], v: [6.0, 10.8] },
        { namae: '玄関と廊下', mi: [1.0, 1.0, 2.5], u: [0, 2.0], v: [0, 6.0] }
      ],
      machi: { x: 120.0, z: 49.5, memo: 'ひかり坂ハイツ 1階・まん中の住戸の北西のすみ・y = 地面 + 0.05' }
    };
  };
})();
