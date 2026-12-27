(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit, cl = KIT.cl, maru = KIT.maru, ease = KIT.ease; HZ.asobiMono = HZ.asobiMono || {};
  var KATA = [{ e: 'usagi', n: 'うさぎ餅' }, { e: 'yuki', n: 'ゆきだるま餅' }, { e: 'fuji', n: '富士山餅' }, { e: 'neko', n: 'ねこ餅' }, { e: 'kaba', n: 'かば餅' }, { e: 'heart', n: 'ハート餅' }, { e: 'hiyoko', n: 'ひよこ餅' }];
  var KOTO = { hajime: 'ふくらんだら トン', peta: ['まだ ぺたんこ。でも もちもち'], dekita: 'ぷくーっ! ', tobu: 'ふくらみすぎて とんでった〜', orita: 'おかえり! ふわふわだ' };
  var NOBI = [{ y: 0.5, t: 'びよーん! 鳥居を こえた' }, { y: 1.95, t: 'びよーん! 雲まで のびた' }, { y: 3.0, t: 'びよーん! 月まで とどいた' }];
  var last = -1, lastN = -1;
  function lg(g, x0, y0, x1, y1, st) { var q = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < st.length; i += 2) q.addColorStop(st[i], st[i + 1]); return q; }
  function tsugi(n, mae) { var i = Math.floor(Math.random() * n); return n > 1 && i === mae ? (i + 1) % n : i; }
  function hada(g, r, y) {
    g.fillStyle = lg(g, 0, -r * 1.6, 0, r * 0.7, [0, '#fffef8', 0.6, '#fbf3df', 1, 'rgb(' + Math.round(240 - y * 52) + ',' + Math.round(214 - y * 96) + ',' + Math.round(160 - y * 100) + ')']);
  }
  function koge(g, r, y, sd) {
    var i, a, q; for (i = 0; i < 9; i++) { a = i * 2.4 + sd; q = Math.sqrt((i + 0.7) / 9); g.globalAlpha = cl(y * 0.55, 0, 0.5); maru(g, Math.cos(a) * r * q * 1.1, r * 0.18 + Math.sin(a) * r * 0.34 * q, r * (0.12 + 0.06 * Math.sin(i * 5)), i % 2 ? '#c98a3c' : '#dfae62', r * 0.09, a); } g.globalAlpha = 1;
  }
  function me(g, x, y, r, k, t) {
    g.lineCap = 'round'; g.strokeStyle = '#3a2418'; g.lineWidth = Math.max(2, r * 0.075); var d;
    for (d = -1; d <= 1; d += 2) {
      if (k === 'niko') { g.beginPath(); g.arc(x + d * r * 0.34, y + r * 0.06, r * 0.13, 3.5, 5.93); g.stroke(); }
      else if (k === 'oo') { maru(g, x + d * r * 0.34, y, r * 0.15, '#fff'); g.lineWidth = Math.max(1.2, r * 0.03); g.beginPath(); g.arc(x + d * r * 0.34, y, r * 0.15, 0, 6.3); g.stroke(); maru(g, x + d * r * 0.34, y, r * 0.075, '#3a2418'); }
      else { var mb = (t % 2.9) < 0.13 ? 0.15 : 1; maru(g, x + d * r * 0.34, y, r * 0.085, '#3a2418', r * 0.1 * mb); if (mb === 1) maru(g, x + d * r * 0.34 + r * 0.03, y - r * 0.04, r * 0.03, '#fff'); }
      maru(g, x + d * r * 0.56, y + r * 0.2, r * 0.13, 'rgba(240,130,120,.4)', r * 0.09);
    }
    g.strokeStyle = '#3a2418'; g.lineWidth = Math.max(1.8, r * 0.055);
    if (k === 'oo') maru(g, x, y + r * 0.3, r * 0.07, '#a8432f', r * 0.1); else { g.beginPath(); g.arc(x - r * 0.065, y + r * 0.17, r * 0.065, 0.2, 2.9); g.stroke(); g.beginPath(); g.arc(x + r * 0.065, y + r * 0.17, r * 0.065, 0.2, 2.9); g.stroke(); }
  }
  function mochiE(g, e, x, y, r, f, yk, k, t, sd) {
    var u = cl((f - 0.42) / 0.4, 0, 1), up = r * (0.2 + 1.05 * f), i, d; g.save(); g.translate(x, y); g.lineJoin = 'round';
    function nuru() { hada(g, r, yk); g.fill(); }
    maru(g, 0, r * 0.32, r * 1.06, 'rgb(' + Math.round(222 - yk * 60) + ',' + Math.round(184 - yk * 80) + ',' + Math.round(126 - yk * 70) + ')', r * 0.4);
    maru(g, 0, r * 0.2, r * 1.04, '#f3dfb6', r * 0.42);
    if (e === 'fuji') {
      var hh = up * (0.9 + 0.55 * u), tp = r * (0.62 - 0.36 * u); g.beginPath(); g.moveTo(-r * 0.98, r * 0.24); g.bezierCurveTo(-r * 0.72, -hh * 0.2, -r * 0.44, -hh * 0.82, -tp, -hh); g.quadraticCurveTo(0, -hh * (1.16 - 0.08 * u), tp, -hh); g.bezierCurveTo(r * 0.44, -hh * 0.82, r * 0.72, -hh * 0.2, r * 0.98, r * 0.24); g.quadraticCurveTo(0, r * 0.62, -r * 0.98, r * 0.24); nuru();
      if (u > 0.05) { g.save(); g.clip(); g.globalAlpha = u * 0.8; g.fillStyle = lg(g, 0, -hh, 0, r * 0.5, [0, '#e2ab5e', 1, '#b9772f']); g.beginPath(); g.moveTo(-r * 1.2, r * 0.7); g.lineTo(-r * 1.2, -hh * 0.34); for (i = 0; i <= 8; i++) g.lineTo(-r + i * r * 0.25, -hh * (i % 2 ? 0.34 : 0.56)); g.lineTo(r * 1.2, r * 0.7); g.fill(); g.restore(); }
      if (u > 0.3) me(g, 0, -hh * 0.16, r * 0.8, k, t);
    } else if (e === 'yuki') {
      maru(g, 0, -up * 0.36, r * (0.72 + 0.1 * f), '#fff'); g.beginPath(); g.arc(0, -up * 0.36, r * (0.72 + 0.1 * f), 0, 6.3); nuru();
      var hy = -up * 0.36 - r * 1.0 * u; g.beginPath(); g.arc(0, hy, r * 0.56, 0, 6.3); if (u > 0.05) { nuru(); g.strokeStyle = 'rgba(190,140,70,.28)'; g.lineWidth = 2; g.beginPath(); g.arc(0, hy, r * 0.56, 0.5, 2.6); g.stroke(); }
      if (u > 0.3) { me(g, 0, hy, r * 0.7, k, t); maru(g, 0, -up * 0.36 - r * 0.12, r * 0.05, '#3a2418'); maru(g, 0, -up * 0.36 + r * 0.16, r * 0.05, '#3a2418'); }
    } else if (e === 'heart') {
      var hs = r * (0.6 + 0.42 * f), cy = -up * 0.5; g.beginPath(); g.moveTo(0, cy + hs * 1.02); g.bezierCurveTo(-hs * 1.75, cy - hs * 0.1, -hs * 0.95, cy - hs * (1.05 + 0.25 * u), 0, cy - hs * (1.0 - 0.52 * u)); g.bezierCurveTo(hs * 0.95, cy - hs * (1.05 + 0.25 * u), hs * 1.75, cy - hs * 0.1, 0, cy + hs * 1.02); nuru();
      if (u > 0.3) me(g, 0, cy - hs * 0.04, r * 0.9, k, t);
    } else {
      var R = r * (0.72 + 0.2 * f), by = -up * 0.42;
      for (d = -1; d <= 1; d += 2) {
        if (e === 'usagi') { g.beginPath(); g.ellipse(d * R * 0.42, by - R * (0.55 + 0.9 * u), R * 0.24, R * 0.75 * (0.25 + 0.75 * u), d * (0.16 + 0.04 * Math.sin(t * 5)), 0, 6.3); nuru(); if (u > 0.4) maru(g, d * R * 0.42, by - R * (0.6 + 0.9 * u), R * 0.1, 'rgba(240,160,150,.6)', R * 0.46 * u, d * 0.16); }
        else if (e === 'neko') { g.beginPath(); g.moveTo(d * R * 0.95, by - R * 0.2); g.lineTo(d * R * 0.86, by - R * (0.5 + 0.72 * u)); g.lineTo(d * R * 0.22, by - R * 0.84); g.closePath(); nuru(); }
        else if (e === 'kaba') { g.beginPath(); g.arc(d * R * 0.56, by - R * (0.5 + 0.42 * u), R * 0.24, 0, 6.3); nuru(); }
      }
      if (e === 'hiyoko') { g.beginPath(); g.ellipse(0, by - R * (0.62 + 0.52 * u), R * 0.13, R * 0.34, 0.3, 0, 6.3); nuru(); for (d = -1; d <= 1; d += 2) { g.beginPath(); g.ellipse(d * R * (0.7 + 0.42 * u), by + R * 0.12, R * 0.4, R * 0.2, d * (0.5 + 0.3 * Math.sin(t * 9) * u), 0, 6.3); nuru(); } }
      g.beginPath(); g.ellipse(0, by, R * 1.02, R * (0.62 + 0.34 * f), 0, 0, 6.3); nuru();
      if (e === 'kaba' && u > 0.05) { g.beginPath(); g.ellipse(0, by + R * 0.42, R * (0.6 + 0.4 * u), R * 0.42 * (0.4 + 0.6 * u), 0, 0, 6.3); nuru(); g.strokeStyle = 'rgba(190,140,70,.4)'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, by + R * 0.42, R * 0.98, R * 0.42, 0, 3.4, 6.0); g.stroke(); if (u > 0.4) { maru(g, -R * 0.24, by + R * 0.24, R * 0.07, '#8a5a3a', R * 0.1); maru(g, R * 0.24, by + R * 0.24, R * 0.07, '#8a5a3a', R * 0.1); } }
      if (u > 0.3) { if (e === 'hiyoko') { me(g, 0, by - R * 0.12, R * 0.95, k, t); g.fillStyle = '#e88a1c'; g.beginPath(); g.moveTo(-R * 0.13, by); g.lineTo(R * 0.13, by); g.lineTo(0, by + R * 0.16); g.closePath(); g.fill(); } else me(g, 0, by - R * (e === 'kaba' ? 0.3 : 0.06), R * 0.95, k, t); }
      if (e === 'neko' && u > 0.4) { g.strokeStyle = 'rgba(58,36,24,.6)'; g.lineWidth = 1.8; for (d = -1; d <= 1; d += 2) { g.beginPath(); g.moveTo(d * R * 0.72, by + R * 0.08); g.lineTo(d * R * 1.06, by); g.moveTo(d * R * 0.72, by + R * 0.2); g.lineTo(d * R * 1.05, by + R * 0.24); g.stroke(); } }
    }
    koge(g, r, yk, sd); g.restore();
  }
  HZ.asobiMono.mochi = function (C) {
    var S = KIT.hiraku({ dai: '餅を焼く', tojita: function () { C.tojita(); } }), fb = KIT.fubuki();
    var dan = 'yaku', p = 0, st = 0, kt = KATA[0], nb = NOBI[0], sd = 0, puku = 0, nobi = 0, kami = 0, hi = [], hai = [], i, okuri = null, tonda = false;
    for (i = 0; i < 16; i++) hi.push({ x: Math.random(), v: 0.25 + Math.random() * 0.4, s: Math.random() * 6 });
    for (i = 0; i < 46; i++) hai.push([Math.random(), Math.random(), 0.8 + Math.random() * 1.6]);
    function hajime() {
      last = tsugi(KATA.length, last); kt = KATA[last]; lastN = tsugi(NOBI.length, lastN); nb = NOBI[lastN]; if (okuri) { kt = KATA[okuri[0]]; nb = NOBI[okuri[1]]; }
      dan = 'yaku'; p = 0; st = 0; puku = 0; nobi = 0; kami = 0; tonda = false; sd = Math.random() * 6; S.daiKaeru('餅を焼く'); S.iu(KOTO.hajime); S.botan([{ t: 'とる', f: toru, omo: true, id: 'mochiToru' }]);
    }
    function sara() { dan = 'sara'; st = 0; S.botan([{ t: 'のばす', f: nobasu, omo: true, id: 'mochiNobasu' }]); }
    function toru() {
      if (dan !== 'yaku' || p < 0.06) return; var f = fuku();
      if (f < 0.5) S.iu(KIT.erabu(KOTO.peta)); else { S.iu(KOTO.dekita + kt.n); fb.dasu(S.w / 2, S.h * 0.42, 40); }
      sara();
    }
    function nobasu() { if (dan !== 'sara' || st < 0.3) return; dan = 'nobi'; st = 0; S.iu('の〜〜び〜〜る〜〜'); S.botan([]); }
    function owari() { dan = 'owari'; S.iu(nb.t); fb.dasu(S.w / 2, S.h * 0.4, 50); S.botan([{ t: 'もう1つ 焼く', f: hajime, omo: true, id: 'mouikkai' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'mochiToji' }]); }
    function fuku() { return p < 0.3 ? p * 0.5 : p < 1 ? 0.15 + 0.95 * ease((p - 0.3) / 0.42) : 1.1; }
    S.on('down', function () { if (dan === 'yaku') toru(); else if (dan === 'sara') nobasu(); });
    S.on('key', function (e) { if (e.key === ' ' && !(e.target && e.target.tagName === 'BUTTON')) { if (dan === 'yaku') toru(); else if (dan === 'sara') nobasu(); } });
    function honoo(g, x, y, w, h, c, t, s) { g.fillStyle = c; g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.1, y - h * 0.4, x - w * 0.2 + Math.sin(t * 5 + s) * w * 0.3, y - h * 0.6, x + Math.sin(t * 4 + s) * w * 0.45, y - h); g.bezierCurveTo(x + w * 0.5 + Math.sin(t * 6 + s) * w * 0.2, y - h * 0.55, x + w * 1.1, y - h * 0.35, x + w, y); g.fill(); }
    function sora(g, w, h, k, t) {
      var q = cl(k / 2.4, 0, 1), m = function (a, b) { return Math.round(a + (b - a) * q); }, i;
      g.fillStyle = lg(g, 0, 0, 0, h, [0, 'rgb(' + m(38, 8) + ',' + m(44, 12) + ',' + m(96, 40) + ')', 0.55, 'rgb(' + m(138, 16) + ',' + m(84, 24) + ',' + m(110, 66) + ')', 1, 'rgb(' + m(232, 36) + ',' + m(146, 44) + ',' + m(84, 100) + ')']); g.fillRect(0, 0, w, h);
      for (i = 0; i < hai.length; i++) { g.globalAlpha = (0.15 + 0.85 * q) * (0.6 + 0.4 * Math.sin(t * 2 + i)) * (hai[i][1] < 0.6 || q > 0.4 ? 1 : 0); maru(g, hai[i][0] * w, hai[i][1] * h, hai[i][2], '#fff6d8'); } g.globalAlpha = 1;
    }
    function torii(g, x, y, s) { g.fillStyle = '#c8432e'; g.fillRect(x - 74 * s, y - 118 * s, 15 * s, 122 * s); g.fillRect(x + 59 * s, y - 118 * s, 15 * s, 122 * s); g.fillRect(x - 90 * s, y - 94 * s, 180 * s, 11 * s); g.beginPath(); g.moveTo(x - 112 * s, y - 136 * s); g.quadraticCurveTo(x, y - 122 * s, x + 112 * s, y - 136 * s); g.lineTo(x + 106 * s, y - 116 * s); g.quadraticCurveTo(x, y - 106 * s, x - 106 * s, y - 116 * s); g.fill(); g.fillStyle = '#2b2320'; g.beginPath(); g.moveTo(x - 116 * s, y - 144 * s); g.quadraticCurveTo(x, y - 130 * s, x + 116 * s, y - 144 * s); g.lineTo(x + 112 * s, y - 135 * s); g.quadraticCurveTo(x, y - 121 * s, x - 112 * s, y - 135 * s); g.fill(); g.fillStyle = '#2b2320'; g.fillRect(x - 76 * s, y - 2 * s, 19 * s, 10 * s); g.fillRect(x + 57 * s, y - 2 * s, 19 * s, 10 * s); }
    function moko(g, x, y, s) { [[-46, 6, 26], [-16, -10, 34], [22, -6, 30], [50, 8, 22], [0, 12, 40]].forEach(function (q) { maru(g, x + q[0] * s, y + q[1] * s, q[2] * s, 'rgba(255,250,244,.94)', q[2] * s * 0.78); }); }
    function tsuki(g, x, y, r, t) {
      maru(g, x, y, r * 1.5, 'rgba(255,240,180,.12)'); maru(g, x, y, r * 1.2, 'rgba(255,240,180,.18)'); maru(g, x, y, r, '#fff2c2'); maru(g, x - r * 0.4, y - r * 0.5, r * 0.14, 'rgba(220,190,120,.35)'); maru(g, x + r * 0.56, y - r * 0.36, r * 0.1, 'rgba(220,190,120,.35)');
      var j = Math.abs(Math.sin(t * 4)) * r * 0.1, u = x, v = y + r * 0.1 - j, d; for (d = -1; d <= 1; d += 2) maru(g, u + d * r * 0.1, v - r * 0.42, r * 0.07, '#fffdf6', r * 0.22, d * 0.14); maru(g, u, v, r * 0.27, '#fffdf6', r * 0.24); me(g, u, v, r * 0.26, 'niko', t);
      g.fillStyle = '#a8743c'; g.beginPath(); g.moveTo(x - r * 0.3, y + r * 0.4); g.lineTo(x + r * 0.3, y + r * 0.4); g.lineTo(x + r * 0.2, y + r * 0.74); g.lineTo(x - r * 0.2, y + r * 0.74); g.closePath(); g.fill(); maru(g, x, y + r * 0.4, r * 0.3, '#fffdf6', r * 0.07);
    }
    function hibachi(g, w, h, t) {
      var hy = h * 0.72, i, gr = g.createRadialGradient(w / 2, hy, 10, w / 2, hy, w * 0.8); gr.addColorStop(0, 'rgba(255,160,60,.6)'); gr.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = '#3b2a28'; g.fillRect(0, h * 0.68, w, h * 0.32); g.fillStyle = gr; g.fillRect(0, hy - w * 0.8, w, w * 1.6);
      for (i = 0; i < 11; i++) { var a = Math.PI + (i + 0.5) / 11 * Math.PI; maru(g, w / 2 + Math.cos(a) * w * 0.41, hy + 30 + Math.sin(a) * h * 0.035, w * 0.06, '#7d6d60', w * 0.042); }
      maru(g, w / 2, hy + 30, w * 0.38, '#2a1510', h * 0.045);
      for (i = 0; i < 24; i++) { var ox = w / 2 + Math.cos(i * 2.4) * w * 0.34 * Math.sqrt((i + 1) / 24), oy = hy + 30 + Math.sin(i * 2.4) * h * 0.036 * Math.sqrt((i + 1) / 24), li = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.9); maru(g, ox, oy, w * 0.036, 'rgb(' + Math.round(160 + 95 * li) + ',' + Math.round(44 + 74 * li) + ',28)', w * 0.02, i); }
      var H = h * 0.075; for (i = 0; i < 6; i++) honoo(g, w / 2 + (i - 2.5) * w * 0.1, hy + 28, w * 0.06, H * (0.7 + 0.3 * Math.sin(t * 3 + i * 1.7)), 'rgba(224,82,30,.8)', t, i * 2); for (i = 0; i < 5; i++) honoo(g, w / 2 + (i - 2) * w * 0.1, hy + 30, w * 0.036, H * 0.55, 'rgba(255,186,70,.92)', t * 1.2, i * 3);
      for (i = 0; i < 11; i++) { a = Math.PI + (i + 0.5) / 11 * Math.PI; maru(g, w / 2 + Math.cos(a) * w * 0.41, hy + 32 - Math.sin(a) * h * 0.035, w * 0.062, '#8f7e70', w * 0.045); }
      g.strokeStyle = '#8a8f96'; g.lineWidth = 3; g.beginPath(); g.ellipse(w / 2, hy - h * 0.085, w * 0.36, h * 0.026, 0, 0, 6.3); g.stroke(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(170,176,184,.9)'; for (i = -4; i <= 4; i++) { var kx = i / 4.6, ky = Math.sqrt(1 - kx * kx); g.beginPath(); g.moveTo(w / 2 + kx * w * 0.36, hy - h * 0.085 - ky * h * 0.026); g.lineTo(w / 2 + kx * w * 0.36, hy - h * 0.085 + ky * h * 0.026); g.stroke(); }
      g.strokeStyle = '#6d7279'; g.lineWidth = 4; g.beginPath(); g.moveTo(w * 0.15, hy - h * 0.08); g.lineTo(w * 0.1, hy + 34); g.moveTo(w * 0.85, hy - h * 0.08); g.lineTo(w * 0.9, hy + 34); g.stroke();
      return hy - h * 0.085;
    }
    function bon(g, w, y) { var rx = Math.min(w * 0.42, 230); maru(g, w / 2, y + 22, rx * 1.03, 'rgba(30,10,10,.35)', rx * 0.36); maru(g, w / 2, y + 12, rx, '#6e2015', rx * 0.34); maru(g, w / 2, y + 5, rx, '#a83022', rx * 0.34); maru(g, w / 2, y + 5, rx * 0.9, '#8e2318', rx * 0.29); maru(g, w / 2, y + 4, rx * 0.68, '#d9d2c2', rx * 0.22); maru(g, w / 2, y, rx * 0.68, '#fbf8ef', rx * 0.22); g.strokeStyle = '#22335c'; g.lineWidth = 3; g.beginPath(); g.ellipse(w / 2, y, rx * 0.6, rx * 0.185, 0, 0, 7); g.stroke(); }
    S.mawasu(function (g, w, h, dt, t) {
      st += dt; var r = Math.min(w * 0.2, h * 0.105, 92), i, f, yk, k, y;
      if (dan === 'yaku') {
        p = Math.min(1, p + dt / 7.5); f = fuku(); yk = cl(p * 1.1, 0, 1); k = p > 0.86 ? 'oo' : 'pachi';
        sora(g, w, h, 0, t); KIT.kumo(g, w * 0.12, h * 0.24, w * 0.7, 'rgba(255,214,160,.14)'); y = hibachi(g, w, h, t);
        var pk = p > 0.3 && p < 0.8 ? Math.sin(t * 13) * 0.025 : Math.sin(t * 5) * 0.012, big = 1 + 0.3 * ease((p - 0.72) / 0.28);
        if (p > 0.34 && !puku) puku = 0.01; if (puku) puku += dt;
        g.save(); g.translate(w / 2, y - r * 0.1); g.scale(big * (1 + pk), big * (1 - pk)); mochiE(g, kt.e, 0, 0, r, f, yk, k, t, sd); g.restore();
        if (puku > 0 && puku < 1.4) { g.globalAlpha = Math.min(1, (1.4 - puku) * 2); KIT.ji(g, 'ぷくーっ', w / 2 + r * 1.15, y - r * 1.9 - puku * 20, 30, '#c23a2a', { f: KIT.MIN, fuchi: '#fff8ea', fw: 7, haba: w * 0.36 }); g.globalAlpha = 1; }
        for (i = 0; i < hi.length; i++) { var q = (t * hi[i].v + hi[i].s) % 1; g.globalAlpha = 1 - q; maru(g, w * (0.2 + 0.6 * hi[i].x) + Math.sin(t * 3 + hi[i].s) * 8, h * 0.72 - q * h * 0.4, 2.2, '#ffd27a'); } g.globalAlpha = 1;
        if (p >= 1) { dan = 'tobu'; st = 0; tonda = true; S.botan([]); S.iu(KOTO.tobu); }
      } else if (dan === 'tobu') {
        sora(g, w, h, 0, t); y = hibachi(g, w, h, t); var u = st / 2.6, uy = y - r * 0.1 - Math.sin(Math.min(1, u) * Math.PI) * h * 0.24;
        g.save(); g.translate(w / 2 + Math.sin(st * 3) * w * 0.16 * Math.sin(Math.min(1, u) * Math.PI), uy); g.rotate(Math.sin(st * 2.4) * 0.22); g.scale(1.3, 1.3); mochiE(g, kt.e, 0, 0, r, 1.1, 1, 'oo', t, sd); g.restore();
        if (u >= 1) { S.iu(KOTO.orita); sara(); }
      } else {
        f = Math.max(0.16, fuku()); yk = cl(p * 1.1, 0.1, 1); var my = h * 0.64, k2 = 0;
        if (dan === 'nobi') { var v = cl(st / (1.1 + nb.y * 0.55), 0, 1); nobi = v < 0.12 ? v * 0.6 : ease((v - 0.05) / 0.95); if (v >= 1) owari(); } else if (dan === 'owari') nobi = 1; else nobi = 0;
        kami = nb.y * nobi; k2 = Math.max(0, kami - 0.06) * h; var ey = my - r * 0.8 - Math.min(kami, 0.24) * h, hasi = ey;
        sora(g, w, h, kami, t);
        torii(g, w * 0.5, h * 0.6 + k2, Math.min(w / 262, h / 400)); KIT.matsu(g, w * 0.08, h * 0.5 + k2, 60, '#2f4a3a'); KIT.matsu(g, w * 0.94, h * 0.47 + k2, 70, '#2f4a3a');
        [[0.24, -1.2, 1.3], [0.82, -1.38, 1.1], [0.2, -1.62, 1.5], [0.76, -1.78, 1.2]].forEach(function (c) { var yy = h * 0.4 + c[1] * h + k2; if (yy > -90 && yy < h + 90) moko(g, w * c[0] + Math.sin(t * 0.5 + c[0] * 9) * 6, yy, c[2]); });
        if (nb.y > 2.5 && kami > 1.6) tsuki(g, w * 0.25, h * 0.55 - 2.94 * h + k2, Math.min(w * 0.2, h * 0.13), t);
        g.fillStyle = '#4a3328'; g.fillRect(0, h * 0.6 + k2, w, h); g.fillStyle = 'rgba(255,170,90,.18)'; g.fillRect(0, h * 0.6 + k2, w, 5);
        bon(g, w, my + r * 0.3 + k2);
        if (nobi <= 0) { var pn = Math.sin(Math.min(1, st / 0.6) * Math.PI) * 0.13; g.save(); g.translate(w / 2, my); g.scale((1 + pn) * (tonda ? 1.1 : 1), (1 - pn) * (tonda ? 1.1 : 1)); mochiE(g, kt.e, 0, 0, r, f, yk, 'niko', t, sd); g.restore(); }
        else {
          var by = my + r * 0.2 + k2, bw = r * (0.9 - 0.3 * nobi), tw = r * 0.34, wob = Math.sin(t * 7) * 5 * (dan === 'nobi' ? 1 : 0.5), hs = Math.max(7, r * 0.3 * (1 - 0.6 * nobi)), x = w / 2;
          maru(g, x, by + r * 0.12, r * 0.95, '#f3dfb6', r * 0.26);
          g.beginPath(); g.moveTo(x - bw, by + r * 0.12); g.bezierCurveTo(x - hs * 1.3 + wob, by - r * 0.7, x - hs + wob, hasi + (by - hasi) * 0.6, x - hs - wob, (hasi + by) / 2); g.bezierCurveTo(x - hs - wob, hasi + (by - hasi) * 0.3, x - hs, hasi + r * 0.8, x - tw, hasi + r * 0.1); g.lineTo(x + tw, hasi + r * 0.1); g.bezierCurveTo(x + hs, hasi + r * 0.8, x + hs - wob, hasi + (by - hasi) * 0.3, x + hs - wob, (hasi + by) / 2); g.bezierCurveTo(x + hs + wob, hasi + (by - hasi) * 0.6, x + hs * 1.3 + wob, by - r * 0.7, x + bw, by + r * 0.12); g.closePath(); g.fillStyle = lg(g, x - r * 0.4, 0, x + r * 0.4, 0, [0, '#f1e4c6', 0.4, '#fffef8', 1, '#ecdcb8']); g.fill();
          g.save(); g.translate(x, hasi); g.scale(0.62, 0.62); mochiE(g, kt.e, 0, 0, r, f, yk, dan === 'nobi' ? 'oo' : 'niko', t, sd); g.restore();
          g.lineCap = 'round'; for (i = 0; i < 2; i++) { g.strokeStyle = '#7a2a1a'; g.lineWidth = 7; g.beginPath(); g.moveTo(x - r * 0.66, hasi + r * (0.02 + i * 0.2)); g.lineTo(w + 30, hasi - r * (0.5 - i * 0.34)); g.stroke(); g.strokeStyle = '#c2573c'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x + r * 0.66, hasi - r * (0.12 - i * 0.2)); g.lineTo(w + 30, hasi - 2 - r * (0.5 - i * 0.34)); g.stroke(); }
          if (dan === 'nobi') for (i = 0; i < 6; i++) { g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 3; var lx = w * (0.08 + (i % 3) * 0.1 + (i > 2 ? 0.62 : 0)), ly = (t * 900 + i * 190) % (h + 160) - 80; g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx, ly + 60); g.stroke(); }
        }
      }
      fb.kaku(g, dt);
    });
    S.test = { mode: function () { return dan; }, dan: function () { return dan; }, p: function () { return p; }, setP: function (v) { p = v; }, toru: toru, nobasu: nobasu, kimeru: function (a, b) { okuri = [a, b]; hajime(); }, kata: function () { return kt.n; } };
    hajime();
  };
})();
