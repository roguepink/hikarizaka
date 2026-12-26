(function () {
  'use strict';
  var N = window.HZ.naka;
  var LU = 34, LV = 22, NK = 9.0, OF = 0.22, ST = 28.4, SH = 1.0, GY = 4.0, GW = 1.0;
  var SW = { akari: 0 };
  function sw(n) { return 2 + SW[n]; }
  var J = N.JBIT;
  function moyou(A) {
    var E = N.e;
    A.add('tk_yuka', 256, 256, function (g, w, h) { E.mokume(g, w, h, { iro: '#d8b27a', ita: 8, yoko: true, seed: 71, tsugime: true }); g.fillStyle = 'rgba(255,250,235,0.10)'; g.fillRect(0, 0, w, h); }, [2.4, 0.6]);
    A.add('tk_stage', 128, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#b8885a', ita: 6, yoko: true, seed: 72 }); }, [1.8, 0.6]);
    A.add('tk_koshi', 256, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#c79c68', ita: 1, seed: 73 }); for (var i = 0; i < 8; i++) { g.fillStyle = 'rgba(90,60,30,0.35)'; g.fillRect(i * w / 8, 0, 1.5, h); } }, [1.2, 0.6]);
    A.add('tk_kabe', 128, 128, function (g, w, h) { E.fill(g, '#ece6d6', 0, 0, w, h); E.tsubu(g, w, h, 500, '#cfc6ae', 0.3, 1, 74); }, 1.5);
    A.add('tk_tenjou', 128, 128, function (g, w, h) { E.fill(g, '#e6e2d6', 0, 0, w, h); for (var i = 0; i < 4; i++) { g.fillStyle = 'rgba(120,112,98,0.28)'; g.fillRect(0, i * h / 4, w, 2); } E.tsubu(g, w, h, 300, '#c9c2b2', 0.3, 1, 75); }, [2.0, 1.2]);
    A.add('tk_ami', 64, 64, function (g, w, h) { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(70,80,86,0.9)'; g.lineWidth = 1.2; for (var i = -w; i < w * 2; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); g.beginPath(); g.moveTo(i + h, 0); g.lineTo(i, h); g.stroke(); } }, 0.4);
    A.add('tk_doncho', 64, 128, function (g, w, h) { for (var x = 0; x < w; x++) { var v = 0.78 + 0.22 * Math.sin(x / w * Math.PI * 6); g.fillStyle = 'rgb(' + (150 * v | 0) + ',' + (34 * v | 0) + ',' + (44 * v | 0) + ')'; g.fillRect(x, 0, 1, h); } g.fillStyle = 'rgba(230,190,90,0.8)'; g.fillRect(0, h - 6, w, 3); }, [1.2, 3.0]);
    A.add('tk_maku', 64, 64, function (g, w, h) { for (var x = 0; x < w; x++) { var v = 0.8 + 0.2 * Math.sin(x / w * Math.PI * 8); g.fillStyle = 'rgb(' + (52 * v | 0) + ',' + (72 * v | 0) + ',' + (62 * v | 0) + ')'; g.fillRect(x, 0, 1, h); } }, [0.5, 1.0]);
    A.add('tk_oudanmaku', 512, 64, function (g, w, h) {
      E.fill(g, '#fbf7ec', 0, 0, w, h); E.fill(g, '#2f5f8a', 0, 0, w, 5); E.fill(g, '#2f5f8a', 0, h - 5, w, 5);
      var c2 = document.createElement('canvas'); c2.width = w; c2.height = h; var g2 = c2.getContext('2d');
      if (N.gakkouSenMoji) N.gakkouSenMoji(g2, 'tk_shuji');
      E.ji(g2, 'ひかりのように  あかるく  げんきに', w / 2, 44, 30, '#2f4f6e', { align: 'center' });
      g.drawImage(c2, 0, 0);
    });
    A.add('tk_getabako', 128, 128, function (g, w, h) {
      E.fill(g, '#c9a77c', 0, 0, w, h); var C = ['#f4f2ec', '#e7e9ee', '#2f3a48', '#f4f2ec', '#d9e4ef', '#f4f2ec', '#7a8590'], R = N.rand(76);
      for (var i = 0; i < 4; i++) for (var j = 0; j < 5; j++) {
        var x = 4 + i * 31, y = 4 + j * 25; E.fill(g, '#5b4a3a', x, y, 28, 21);
        if (R() < 0.78) { E.fill(g, C[(R() * C.length) | 0], x + 3, y + 11, 22, 9); E.fill(g, 'rgba(0,0,0,0.25)', x + 3, y + 18, 22, 2); }
      }
    }, 1, true);
    A.add('tk_tokuten', 64, 64, function (g, w, h) { E.fill(g, '#2f3a48', 0, 0, w, h); E.fill(g, '#f4f2ec', 6, 10, 22, 40); E.fill(g, '#f4f2ec', 36, 10, 22, 40); E.ji(g, '0', 17, 40, 26, '#2f3a48', { align: 'center' }); E.ji(g, '0', 47, 40, 26, '#2f3a48', { align: 'center' }); }, 1, true);
    A.add('tk_getaban', 64, 32, function (g, w, h) { E.mokume(g, w, h, { iro: '#cfae7e', ita: 4, yoko: true, seed: 77 }); for (var i = 0; i < 4; i++) { g.fillStyle = 'rgba(60,40,20,0.55)'; g.fillRect(0, i * h / 4 + h / 4 - 2, w, 2); } }, [1.0, 0.5]);
  }
  function moyou2(A) {
    var E = N.e;
    A.add('tk_ware_hi', 128, 128, function (g, w, h) { E.boketa(g, w, h, 'rgba(255,248,230,1)'); }, 1, true);
    A.add('tk_ware_dk', 128, 128, function (g, w, h) { E.boketa(g, w, h, 'rgba(70,52,36,1)'); }, 1, true);
  }
  N.heya.taiikukan = function (S) {
    var A = S.A; moyou(A);
    var LVL = N.saibu(S.o); if (LVL >= 1) moyou2(A);
    var k = S.heya(1, 'taiikukan');
    var R = N.rand(1414);
    function quad(P, nrm, t, c, o) {
      o = o || {}; var reg = A.get(t || 'shiro');
      k.b[o.mat || 'op'].quad(P, nrm[0], nrm[1], nrm[2], o.uv || [[0, 0], [1, 0], [1, 1], [0, 1]], reg.rect, N.rgb(c || '#ffffff'), o.a == null ? 1 : o.a, o.e || 0, k.bit, k.J());
    }
    k.box(LU / 2, -0.06, LV / 2, LU - 2 * OF, 0.06, LV - 2 * OF, { t: { t: 'tk_yuka', s: 'tk_yuka' }, c: '#ffffff', sita: 0, nashi: 'b' });
    function sen(u0, v0, u1, v1, c) { var w = 0.05; if (Math.abs(u1 - u0) > Math.abs(v1 - v0)) k.men((u0 + u1) / 2, 0.003, v0, Math.abs(u1 - u0) + w, w, { muki: 'u', c: c }); else k.men(u0, 0.003, (v0 + v1) / 2, w, Math.abs(v1 - v0) + w, { muki: 'u', c: c }); }
    function waku(u0, v0, u1, v1, c) { sen(u0, v0, u1, v0, c); sen(u0, v1, u1, v1, c); sen(u0, v0, u0, v1, c); sen(u1, v0, u1, v1, c); }
    function en(cu, cv, r, c, a0, a1) {
      var n = 20; a0 = a0 || 0; a1 = a1 == null ? Math.PI * 2 : a1;
      for (var i = 0; i < n; i++) {
        var t0 = a0 + (a1 - a0) * i / n, t1 = a0 + (a1 - a0) * (i + 1) / n, m = (t0 + t1) / 2, L = r * (t1 - t0) + 0.02;
        k.men(cu + Math.cos(m) * r, 0.0035, cv + Math.sin(m) * r, L, 0.05, { muki: 'u', rz: -(m + Math.PI / 2), c: c });
      }
    }
    var KI = '#e2b632', SH0 = '#f4f2ea', MI = '#4f9a68';
    waku(3, 4.5, 25, 17.5, KI); sen(14, 4.5, 14, 17.5, KI); en(14, 11, 1.8, KI);
    [[3, 1], [25, -1]].forEach(function (q) { var e = q[0], s = q[1]; waku(Math.min(e, e + s * 4.0), 9.2, Math.max(e, e + s * 4.0), 12.8, KI); en(e + s * 4.0, 11, 1.8, KI, s > 0 ? -Math.PI / 2 : Math.PI / 2, s > 0 ? Math.PI / 2 : Math.PI * 1.5); });
    waku(5, 6.5, 23, 15.5, SH0); sen(11, 6.5, 11, 15.5, SH0); sen(17, 6.5, 17, 15.5, SH0);
    [[1.2, 7.3], [20.7, 26.8]].forEach(function (q) { waku(q[0], 4.3, q[1], 17.7, MI); sen(q[0], 11, q[1], 11, MI); });
    [5.6, 16.4].forEach(function (v) { k.tsutsu(14, 0, v, 0.06, 0.004, { c: '#b9bfc2', n: 10 }); });
    var BAYS = []; for (var i = 0; i < 8; i++) BAYS.push(2.125 + 4.25 * i);
    function h(s, w, y0, y1) { return { s: s, w: w, y0: y0, y1: y1 }; }
    var anaN = [], anaS = [];
    BAYS.forEach(function (c) { anaN.push(h(c - 1.5, 3.0, 5.6, 7.5)); anaN.push(h(c - 0.7, 1.4, 0.15, 0.6)); anaS.push(h(c - 1.5, 3.0, 5.6, 7.5)); if (c !== 18.125 && c < ST) anaS.push(h(c - 0.7, 1.4, 0.15, 0.6)); });
    anaS.push(h(15.7, 2.6, 0, 2.4));
    var oK = { t: 'tk_kabe', c: '#ffffff', habaki: false };
    k.kabe(0, OF / 2, LU, OF / 2, OF, NK, anaN, oK);
    k.kabe(0, LV - OF / 2, LU, LV - OF / 2, OF, NK, anaS, oK);
    k.kabe(OF / 2, 0, OF / 2, LV, OF, NK, [h(8, 6, 6.2, 7.8), h(15.8, 2.4, 0, 2.4)], oK);
    k.kabe(LU - OF / 2, 0, LU - OF / 2, LV, OF, NK, [h(8, 6, 6.2, 7.8)], oK);
    function koshi(x1, z1, x2, z2, ana) { k.kabe(x1, z1, x2, z2, 0.03, 1.8, ana, { t: 'tk_koshi', c: '#ffffff', habaki: '#8a6a48' }); k.kabe(x1, z1, x2, z2, 0.05, 0.05, [], { t: 'shiro', c: '#9a7650', habaki: false, y: 1.8 }); }
    var dN = OF + 0.015, dS = LV - OF - 0.015;
    koshi(OF, dN, ST, dN, BAYS.filter(function (c) { return c < ST; }).map(function (c) { return h(c - 0.7 - OF, 1.4, 0.15, 0.6); }).concat([h(2.0 - OF, 7.0, 0, 1.8)]));
    koshi(OF, dS, ST, dS, BAYS.filter(function (c) { return c < ST && c !== 18.125; }).map(function (c) { return h(c - 0.7 - OF, 1.4, 0.15, 0.6); }).concat([h(15.7 - OF, 2.6, 0, 2.4)]));
    koshi(OF + 0.015, OF, OF + 0.015, LV - OF, [h(15.8 - OF, 2.4, 0, 2.4), h(10.9 - OF, 4.5, 0, 1.8)]);
    function mado(fix, a0, a1, y0, y1, jiku, side, maku) {
      var c = '#b9c0c2', d = 0.08;
      function bx(a, y, la, hh) { if (jiku === 'u') k.box(a, y, fix + side * d / 2, la, hh, d, { c: c, sita: 0.05 }); else k.box(fix + side * d / 2, y, a, d, hh, la, { c: c, sita: 0.05 }); }
      bx(a0 - 0.03, y0, 0.06, y1 - y0); bx(a1 + 0.03, y0, 0.06, y1 - y0); bx((a0 + a1) / 2, y1, a1 - a0 + 0.12, 0.06); bx((a0 + a1) / 2, y0 - 0.06, a1 - a0 + 0.12, 0.06); bx((a0 + a1) / 2, y0, 0.05, y1 - y0);
      if (jiku === 'u') k.box((a0 + a1) / 2, y0, fix - side * 0.03, a1 - a0, y1 - y0, 0.01, { c: '#cfe2ec', mat: 'tr', a: 0.28 });
      else k.box(fix - side * 0.03, y0, (a0 + a1) / 2, 0.01, y1 - y0, a1 - a0, { c: '#cfe2ec', mat: 'tr', a: 0.28 });
      if (maku) [a0 - 0.22, a1 + 0.22].forEach(function (a) { if (jiku === 'u') k.box(a, y0 - 0.25, fix + side * 0.16, 0.3, y1 - y0 + 0.75, 0.14, { t: 'tk_maku', c: '#ffffff', sita: 0.15 }); });
    }
    BAYS.forEach(function (c) {
      mado(OF, c - 1.5, c + 1.5, 5.6, 7.5, 'u', 1, true); mado(LV - OF, c - 1.5, c + 1.5, 5.6, 7.5, 'u', -1, true);
      if (c < ST) mado(OF, c - 0.7, c + 0.7, 0.15, 0.6, 'u', 1, false);
      if (c < ST && c !== 18.125) mado(LV - OF, c - 0.7, c + 0.7, 0.15, 0.6, 'u', -1, false);
    });
    mado(OF, 8, 14, 6.2, 7.8, 'v', 1, false); mado(LU - OF, 8, 14, 6.2, 7.8, 'v', -1, false);
    [[5.7, 8.3, false], [15.7, 18.3, true], [25.7, 28.3, false]].forEach(function (q) {
      var a0 = q[0], a1 = q[1], z = LV - OF - 0.02;
      if (q[2]) { k.box(a1 + 1.3, 0, z - 0.03, 2.6, 2.4, 0.05, { c: '#8ea1ab', sita: 0.1 }); }
      else { k.box((a0 + a1) / 2, 0, z, a1 - a0, 2.4, 0.04, { c: '#8ea1ab', sita: 0.1 }); k.box((a0 + a1) / 2, 1.6, z - 0.025, a1 - a0 - 0.4, 0.5, 0.01, { c: '#b7c6cd' }); k.box((a0 + a1) / 2, 0, z - 0.03, 0.04, 2.4, 0.02, { c: '#7a8b94' }); }
      k.box((a0 + a1) / 2, 2.4, z - 0.02, a1 - a0 + 0.2, 0.1, 0.08, { c: '#9aa6ab' });
    });
    [[OF + 0.02, 15.7, 18.3]].forEach(function (q) { k.box(q[0] + 0.04, 2.4, (q[1] + q[2]) / 2, 0.08, 0.1, q[2] - q[1] + 0.2, { c: '#9aa6ab' }); });
    var NA = 10, Pts = [];
    for (var a = 0; a <= NA; a++) { var t = a / NA * Math.PI; Pts.push([LV / 2 - (LV / 2 - OF) * Math.cos(t), NK + 3.0 * Math.sin(t)]); }
    for (var a2 = 0; a2 < NA; a2++) {
      var p0 = Pts[a2], p1 = Pts[a2 + 1], ny = -(p1[0] - p0[0]), nz = (p1[1] - p0[1]), l = Math.sqrt(ny * ny + nz * nz);
      quad([[0, p0[1], p0[0]], [LU, p0[1], p0[0]], [LU, p1[1], p1[0]], [0, p1[1], p1[0]]], [0, ny / l, nz / l], 'shiro', '#e6e2d8', { e: 0.12 });
    }
    [[0.001, 1], [LU - 0.001, -1]].forEach(function (q) {
      for (var a3 = 0; a3 < NA; a3++) { var p0 = Pts[a3], p1 = Pts[a3 + 1]; k.b.op.tri([[q[0], NK, LV / 2], [q[0], p0[1], p0[0]], [q[0], p1[1], p1[0]]], [[q[1], 0, 0], [q[1], 0, 0], [q[1], 0, 0]], [[0.5, 0], [0, 1], [1, 1]], A.get('tk_kabe').rect, N.rgb('#ece6d6'), 1, 0, k.bit, k.J()); }
    });
    for (var tr = 0; tr <= 8; tr++) {
      var x = Math.max(OF + 0.1, Math.min(LU - OF - 0.1, tr * 4.25));
      for (var a4 = 0; a4 < NA; a4++) {
        var q0 = Pts[a4], q1 = Pts[a4 + 1], dz = q1[0] - q0[0], dy = q1[1] - q0[1], ln = Math.sqrt(dz * dz + dy * dy), phi = Math.atan2(dy, dz);
        k.box(x, (q0[1] + q1[1]) / 2 - 0.25 - 0.12, (q0[0] + q1[0]) / 2, 0.16, 0.25, ln + 0.04, { rx: -phi, c: '#e9ebe8', sita: 0.2 });
      }
      [OF + 0.1, LV - OF - 0.1].forEach(function (z) { k.box(x, 0, z + (z < 5 ? 0.06 : -0.06), 0.3, NK, 0.12, { c: '#e4e0d4', sita: 0.1 }); });
    }
    var LAMP = [];
    [6.0, 11.0, 16.0].forEach(function (z) { [4.25, 10.6, 17.0, 23.4].forEach(function (x) {
      var y = NK + 3.0 * Math.sin(Math.acos((LV / 2 - z) / (LV / 2 - OF))) - 0.55;
      k.tsutsu(x, y, z, 0.03, 0.45, { c: '#9aa0a2', n: 6 });
      k.tsutsu(x, y - 0.25, z, 0.32, 0.25, { c: '#d9dcdc', r2: 0.18, n: 12 });
      k.tsutsu(x, y - 0.26, z, 0.29, 0.01, { c: '#ffffff', e: sw('akari'), n: 12 });
      k.tsutsu(x, y - 0.42, z, 0.36, 0.42, { c: '#5a6266', t: 'tk_ami', mat: 'tr', a: 0.6, n: 8, nashiUe: true });
      LAMP.push({ p: [x, y - 0.4, z], c: '#fff8ec', i: 1.0, r: 13.0, heya: 1, sw: 'akari' });
    }); });
    var SV0 = OF, SV1 = LV - OF, OP0 = 4.0, OP1 = 18.0, PR = ST + 0.8;
    k.box((ST + LU - OF) / 2, 0, LV / 2, LU - OF - ST, SH, SV1 - SV0, { t: { t: 'tk_stage', s: 'tk_koshi', f: 'tk_koshi', k: 'tk_koshi' }, c: '#ffffff', sita: 0.12 });
    k.box(ST - 0.02, SH - 0.05, LV / 2, 0.06, 0.05, SV1 - SV0, { c: '#7a5a3c' });
    [[1.0, 2.4], [19.6, 21.0]].forEach(function (q) { for (var s = 0; s < 4; s++) { var hh = (s + 1) * SH / 4, d = 0.3 * (4 - s); k.box(ST - d / 2, 0, (q[0] + q[1]) / 2, d, hh, q[1] - q[0], { t: { t: 'tk_stage', s: 'tk_koshi' }, c: '#ffffff', sita: 0.1 }); } });
    k.kabe(PR, SV0, PR, SV1, 0.3, NK - SH, [h(OP0 - SV0, OP1 - OP0, 0, 5.4)], { t: 'tk_kabe', c: '#ffffff', habaki: false, y: SH });
    k.box(PR - 0.16, SH + 5.4, (OP0 + OP1) / 2, 0.04, 0.6, OP1 - OP0, { t: 'tk_doncho', c: '#ffffff', ts: [1.2, 0.6] });
    [[OP0, OP0 + 2.2], [OP1 - 2.2, OP1]].forEach(function (q) { k.box(PR + 0.18, SH, (q[0] + q[1]) / 2, 0.12, 5.4, q[1] - q[0], { t: 'tk_doncho', c: '#ffffff', ts: [1.2, 3.0] }); });
    k.box(LU - OF - 0.5, SH, LV / 2, 0.12, 5.0, OP1 - OP0 - 0.4, { c: '#e9e4d2', e: 0.15 });
    k.box(31.0, SH + 5.2, LV / 2, 0.25, 0.2, OP1 - OP0 - 1.0, { c: '#4a4f55' }); k.box(30.9, SH + 5.15, LV / 2, 0.05, 0.06, OP1 - OP0 - 1.2, { c: '#fff2d8', e: sw('akari') });
    k.box((PR + LU - OF) / 2, SH + 5.4, LV / 2, LU - OF - PR, 0.05, SV1 - SV0, { c: '#d9d4c6', sita: 0.3 });
    k.men(LU - OF - 0.6, SH + 3.7, LV / 2, 7.0, 0.88, { muki: 'l', t: 'tk_oudanmaku' });
    k.box(PR - 0.2, SH + 5.95, LV / 2, 0.04, 0.12, OP1 - OP0, { c: '#5c4632' });
    k.box(31.0, SH, 11.0, 0.6, 1.05, 1.2, { t: { s: 'tk_koshi', t: 'tk_stage' }, c: '#ffffff', sita: 0.12, kage: 0.3, yuka: SH });
    k.box(31.0, SH + 1.05, 11.0, 0.7, 0.04, 1.3, { c: '#8a6440' });
    k.box(31.2, SH, 14.2, 0.45, 0.9, 0.45, { c: '#8a6440', sita: 0.12, kage: 0.25, yuka: SH });
    k.tsutsu(31.2, SH + 0.9, 14.2, 0.16, 0.22, { c: '#e6e9ea', r2: 0.13, n: 10 });
    [[-0.1, 0, '#f2f0f4'], [0.08, 0.06, '#f2c0cf'], [0.02, -0.1, '#f7e08a'], [-0.06, 0.1, '#ffffff'], [0.1, -0.06, '#d9e8a8']].forEach(function (q, i) { k.tama(31.2 + q[0], SH + 1.2 + (i % 2) * 0.06, 14.2 + q[1], 0.11, 0.08, 0.11, { c: q[2], n: 7 }); });
    [9.3, 12.7].forEach(function (z) { k.box(32.6, SH + 0.42, z, 0.42, 0.04, 0.42, { c: '#7a5a3c' }); k.box(32.8, SH + 0.46, z, 0.04, 0.5, 0.42, { c: '#7a5a3c' }); [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(function (l) { k.box(32.6 + l[0], SH, z + l[1], 0.03, 0.42, 0.03, { c: '#5c4632' }); }); });
    [[OF, 1], [LV - OF, -1]].forEach(function (q) {
      var z0 = q[0], sd = q[1], zc = z0 + sd * GW / 2, ze = z0 + sd * GW;
      k.box((OF + PR) / 2, GY - 0.15, zc, PR - OF, 0.15, GW, { c: '#d9d4c6', sita: 0.25 });
      k.box((OF + PR) / 2, GY - 0.35, ze - sd * 0.04, PR - OF, 0.35, 0.08, { c: '#cfc9bb', sita: 0.2 });
      k.box((OF + PR) / 2, GY, ze - sd * 0.02, PR - OF, 1.1, 0.01, { t: 'tk_ami', c: '#ffffff', mat: 'tr', a: 0.85, ts: 0.4 });
      k.box((OF + PR) / 2, GY + 1.05, ze - sd * 0.02, PR - OF, 0.06, 0.06, { c: '#9aa6ab' });
      for (var p = 0; p <= 7; p++) { var x2 = Math.min(PR - 0.05, OF + 0.05 + p * 4.25); k.box(x2, GY, ze - sd * 0.02, 0.05, 1.1, 0.05, { c: '#9aa6ab' }); k.box(x2, GY - 1.0, z0 + sd * 0.35, 0.12, 0.85, 0.7, { c: '#d9d4c6', sita: 0.2 }); }
    });
    function goal(xb, dir, ue) {
      var z = LV / 2, y0 = ue ? 7.4 : 2.9;
      if (!ue) {
        k.box(xb, y0, z, 0.05, 1.05, 1.8, { c: '#f4f6f6', sita: 0.05 });
        k.box(xb + dir * 0.03, y0 + 0.15, z, 0.01, 0.45, 0.59, { c: '#e2662e' }); k.box(xb + dir * 0.035, y0 + 0.2, z, 0.01, 0.35, 0.49, { c: '#f4f6f6' });
        k.tsutsu(xb + dir * 0.38, 2.58, z, 0.23, 0.03, { c: '#e2662e', n: 14, nashiUe: true });
        k.tsutsu(xb + dir * 0.38, 2.18, z, 0.15, 0.4, { c: '#ffffff', r2: 0.23, n: 10, nashiUe: true, mat: 'tr', a: 0.6 });
        k.box(xb + dir * 0.15, 2.57, z, 0.3, 0.03, 0.05, { c: '#e2662e' });
        var yt = NK + 2.55;
        k.box(xb - dir * 0.12, y0 + 0.1, z, 0.08, 0.08, 1.6, { c: '#a9b1b4' });
        [-0.6, 0.6].forEach(function (dz2) { k.box(xb - dir * 0.12, y0 + 0.1, z + dz2, 0.08, yt - y0 - 0.1, 0.08, { c: '#a9b1b4' }); });
        k.box(xb - dir * 0.9, y0 + 1.6, z, 1.6, 0.06, 0.06, { c: '#a9b1b4', rz: dir * 0.75 });
      } else {
        k.box(xb, y0 + 0.6, z, 1.05, 0.05, 1.8, { c: '#f4f6f6', sita: 0.05 });
        k.box(xb, y0 + 0.55, z, 0.45, 0.01, 0.59, { c: '#e2662e' });
        k.box(xb, y0 + 0.65, z, 0.06, NK + 2.4 - y0, 0.06, { c: '#a9b1b4' }); k.box(xb - 0.5, y0 + 0.65, z, 0.06, NK + 2.3 - y0, 0.06, { c: '#a9b1b4' });
      }
    }
    goal(1.8, 1, false); goal(26.2, -1, true);
    var RZ = OF + 0.2;
    for (var c2 = 0; c2 <= 7; c2++) k.box(2.0 + c2, 0, RZ, 0.08, 2.6, 0.1, { c: '#c99c62', sita: 0.12 });
    for (var r2 = 0; r2 < 14; r2++) k.box(5.5, 0.25 + r2 * 0.17, RZ, 7.0, 0.035, 0.04, { c: '#d6b07a', sita: 0.1 });
    k.box(5.5, 2.6, RZ, 7.1, 0.08, 0.12, { c: '#b88a52' });
    k.box(11.45, 0.08, 0.8, 0.85, 0.75, 0.55, { t: 'tk_ami', c: '#ffffff', mat: 'tr', a: 0.8, ts: 0.4, kage: 0.25 });
    k.box(11.45, 0.83, 0.8, 0.88, 0.04, 0.58, { c: '#7a8b94' });
    [[-0.38, -0.23], [0.38, -0.23], [-0.38, 0.23], [0.38, 0.23]].forEach(function (l) { k.tsutsu(11.45 + l[0], 0, 0.8 + l[1], 0.04, 0.08, { c: '#3a3f44', n: 6 }); });
    for (var b2 = 0; b2 < 9; b2++) k.tama(11.15 + (b2 % 3) * 0.3, 0.55 + ((b2 / 3) | 0) * 0.08, 0.68 + ((b2 / 3) | 0) * 0.12, 0.12, 0.12, 0.12, { c: b2 % 4 === 0 ? '#e8e4d8' : '#d07a3a', n: 8 });
    k.box(20.1, 0, 0.62, 0.9, 1.25, 0.3, { c: '#6f7d86', sita: 0.12, kage: 0.25 });
    k.men(20.1, 0.85, 0.78, 0.6, 0.6, { muki: 'f', t: 'tk_tokuten' });
    k.box(0.85, 0, 17.0, 1.2, 0.03, 2.6, { t: 'tk_getaban', c: '#ffffff', ts: [1.0, 0.5], sita: 0.1 });
    k.box(OF + 0.2, 0, 13.15, 0.4, 1.8, 4.5, { t: { r: 'tk_getabako', s: 'tk_koshi', t: 'tk_stage' }, fit: 'r', c: '#ffffff', sita: 0.1, kage: 0.25 });
    if (LVL >= 1) (function () {
      var r = N.rand(3301), i;
      function flatT(t, x, z, w, d, c, a, rz) { k.men(x, 0.0045, z, w, d, { muki: 'u', t: t, c: c, a: a, mat: 'tr', rz: rz || 0 }); }
      flatT('tk_ware_hi', 14, 11, 26, 14, '#fffaf0', 0.07);
      for (i = 0; i < 14; i++) k.men(14 + (r() - 0.5) * 3, 0.0043, 2.5 + i * 1.3 + (r() - 0.5) * 0.2, 22 + r() * 6, 0.014, { muki: 'u', c: '#8a6a40', a: 0.1 + r() * 0.06, mat: 'tr' });
      var SEG = [[3, 4.5, 25, 4.5], [3, 17.5, 25, 17.5], [3, 4.5, 3, 17.5], [25, 4.5, 25, 17.5], [14, 4.5, 14, 17.5], [5, 6.5, 23, 6.5], [5, 15.5, 23, 15.5], [5, 6.5, 5, 15.5], [23, 6.5, 23, 15.5], [1.2, 4.3, 7.3, 4.3], [20.7, 17.7, 26.8, 17.7], [1.2, 11, 7.3, 11]];
      for (i = 0; i < 46; i++) {
        var sg = SEG[(r() * SEG.length) | 0], t = r(), len = 0.35 + r() * 0.7, hz = Math.abs(sg[2] - sg[0]) > Math.abs(sg[3] - sg[1]);
        var cx = sg[0] + (sg[2] - sg[0]) * t, cz = sg[1] + (sg[3] - sg[1]) * t;
        k.men(cx, 0.0046, cz, hz ? len : 0.075, hz ? 0.075 : len, { muki: 'u', c: '#d8b27a', a: 0.5 + r() * 0.25, mat: 'tr' });
      }
      for (i = 0; i < 40; i++) flatT('tk_ware_dk', 2.5 + r() * 24, 2.5 + r() * 17, 0.12 + r() * 0.2, 0.1 + r() * 0.16, '#3a3028', 0.07 + r() * 0.07, r() * 6);
      [[2.9, 11], [25.1, 11]].forEach(function (q) { for (var j = 0; j < 9; j++) flatT('tk_ware_dk', q[0] + (r() - 0.5) * 2.4, q[1] + (r() - 0.5) * 3.2, 0.2 + r() * 0.3, 0.12 + r() * 0.2, '#3a3028', 0.09 + r() * 0.07, r() * 6); });
      [[OF + 0.032, 1.8, 'f'], [LV - OF - 0.032, 1.8, 'k']].forEach(function (q) {
        for (var j = 0; j < 22; j++) { var x = 3 + r() * 24; if (q[2] === 'k' && ((x > 5.2 && x < 8.8) || (x > 15.2 && x < 18.8))) continue; k.men(x, 0.3 + r() * 1.4, q[0], 0.16 + r() * 0.22, 0.14 + r() * 0.2, { muki: q[2], t: 'tk_ware_dk', c: '#4a3f35', a: 0.1 + r() * 0.07, mat: 'tr' }); }
      });
      [[OF + 0.002, 'f'], [LV - OF - 0.002, 'k']].forEach(function (q) {
        for (var j = 0; j < 16; j++) { var x = 3 + r() * 24; k.men(x, 1.9 + r() * 2.6, q[0], 0.16 + r() * 0.22, 0.14 + r() * 0.2, { muki: q[1], t: 'tk_ware_dk', c: '#6a5f50', a: 0.07 + r() * 0.05, mat: 'tr' }); }
      });
      BAYS.forEach(function (c) { [[OF, 1], [LV - OF, -1]].forEach(function (q) { [c - 1.5 - 0.22, c + 1.5 + 0.22].forEach(function (a) {
        var z = q[0] + q[1] * 0.16;
        k.box(a, 5.6 - 0.25 + 1.2, z, 0.34, 0.045, 0.18, { c: '#8a7a5a', sita: 0.1 });
        [-0.09, 0.09].forEach(function (dx) { k.box(a + dx, 5.6 - 0.25, z + q[1] * 0.085, 0.05, 2.25, 0.03, { t: 'tk_maku', c: '#ffffff', sita: 0.12 }); });
      }); }); });
      [[OP0, OP0 + 2.2], [OP1 - 2.2, OP1]].forEach(function (q) {
        for (var j = 0; j < 10; j++) k.box(PR + 0.18 - 0.07 - (j % 2) * 0.012, SH, q[0] + 0.11 + j * 0.22, 0.04, 5.4, 0.13, { t: 'tk_doncho', c: '#ffffff', ts: [1.2, 3.0], sita: 0.12 });
      });
      k.tsutsu(29.6, SH, 8.6, 0.13, 0.02, { c: '#2f3338', n: 10 }); k.tsutsu(29.6, SH + 0.02, 8.6, 0.009, 1.45, { c: '#4a5056', n: 6 });
      k.box(29.6, SH + 1.43, 8.6, 0.03, 0.04, 0.06, { c: '#4a5056' }); k.tama(29.6, SH + 1.5, 8.6, 0.026, 0.034, 0.026, { c: '#2f3338', n: 8 });
    })();
    var lamps = LAMP.concat([
      { p: [8, 6.5, 0.8], mado: 'n', r: 12, heya: 1 }, { p: [22, 6.5, 0.8], mado: 'n', r: 12, heya: 1 },
      { p: [8, 6.5, 21.2], mado: 's', r: 12, heya: 1 }, { p: [22, 6.5, 21.2], mado: 's', r: 12, heya: 1 },
      { p: [17, 1.4, 21.0], mado: 's', r: 6, heya: 1 }, { p: [1.0, 1.4, 17.0], mado: 'w', r: 5, heya: 1 },
      { p: [30.8, 5.6, 7.0], c: '#fff4e0', i: 1.0, r: 7, heya: 1, sw: 'akari' }, { p: [30.8, 5.6, 15.0], c: '#fff4e0', i: 1.0, r: 7, heya: 1, sw: 'akari' }
    ]);
    BAYS.forEach(function (c) { if (c > ST) return; k.hizashi([[c - 1.4, 0.005, 13.0], [c + 1.4, 0.005, 13.0], [c + 2.4, 0.005, 15.4], [c - 0.4, 0.005, 15.4]], '#c88a52', J.yuugata); });
    k.hizashi([[15.8, 0.005, LV - OF], [18.2, 0.005, LV - OF], [18.6, 0.005, 19.4], [15.4, 0.005, 19.4]], '#9a8a70', J.hiru | J.asa);
    function jikan(t) {
      var P = {
        asa: { sora: '#c8cad8', yuka: '#8e8698', k: 0.95, iro: '#fffaf3', sai: 1.08, addK: 1.1, mado: { n: [0.8, 0.84, 0.95, 0.8], s: [1.0, 0.92, 0.8, 0.9], w: [0.8, 0.84, 0.95, 0.7] }, sw: { akari: 0.6 } },
        hiru: { sora: '#cdd0de', yuka: '#968ea2', k: 1.0, iro: '#ffffff', sai: 1.06, addK: 0.7, mado: { n: [0.9, 0.92, 1.0, 0.85], s: [0.98, 0.96, 0.92, 0.95], w: [0.9, 0.92, 1.0, 0.8] }, sw: { akari: 0.55 } },
        yuugata: { sora: '#a69cc0', yuka: '#7d6a88', k: 0.9, iro: '#fff2e4', sai: 1.1, addK: 1.0, mado: { n: [0.6, 0.62, 0.85, 0.6], s: [1.0, 0.7, 0.45, 1.1], w: [1.0, 0.66, 0.42, 1.0] }, sw: { akari: 0.85 } },
        tasogare: { sora: '#68688e', yuka: '#4a4262', k: 0.8, iro: '#f2f2fa', sai: 1.06, addK: 1.0, mado: { n: [0.42, 0.45, 0.82, 0.5], s: [0.5, 0.48, 0.75, 0.5], w: [0.5, 0.48, 0.75, 0.5] }, sw: { akari: 1.0 } },
        yoru: { sora: '#5a5e88', yuka: '#3a3a5c', k: 0.75, iro: '#f2f4ff', sai: 1.0, addK: 1.0, mado: { n: [0.22, 0.26, 0.5, 0.4], s: [0.2, 0.24, 0.45, 0.35], w: [0.2, 0.24, 0.45, 0.35] }, sw: { akari: 1.1 } }
      };
      return P[t] || P.hiru;
    }
    var kamera = [
      { id: 'taiikukan_ninaka', namae: '入口(西)から ステージ', pos: [1.6, 1.5, 14.0], mi: [30, 2.4, 10.0], fov: { tate: 66, yoko: 58 } },
      { id: 'taiikukan_stage', namae: 'ステージから フロア', pos: [31.0, 2.6, 11.0], mi: [2, 1.0, 11.5], fov: { tate: 66, yoko: 58 } }
    ];
    return {
      lamps: lamps, sw: SW, jikan: jikan, kamera: kamera, haikei: [],
      heya: [{ namae: 'フロア', mi: [14, 1.2, 11], u: [OF, ST], v: [OF, LV - OF] }, { namae: 'ステージ', mi: [31, 2.2, 11], u: [ST, LU - OF], v: [OF, LV - OF] }],
      machi: { x: -95, z: -123, memo: '体育館の床(36.3)に置く。回さない' }
    };
  };
})();
