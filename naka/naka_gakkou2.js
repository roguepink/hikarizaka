(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka;
  var PREV_ATARI = N.gakkouAtari;
  N.gakkou2 = function (H) {
    var L = H.L, A = H.A, J = H.J, B = H.B, R = N.rand(1208);
    var CH = H.CH, FH = H.FH, DOOR = H.DOOR, yRF = H.yRF;
    var uE = H.uE, uWin = H.uWin, uRc = H.uRc, uRr = H.uRr, F1 = H.F1, F2 = H.F2, F3 = H.F3;
    var px = H.px, pz = H.pz, bx = H.bx, ita = H.ita, yuka = H.yuka, tenjou = H.tenjou, kabe = H.kabe, waku = H.waku, garasu = H.garasu, naname = H.naname, keikou = H.keikou, hiF = H.hiF, sw = H.sw;
    var Vn = L.V || 66, uEk = 9.275;
    var HIRU = J.asa | J.hiru | J.yuugata;
    var SAI = H.SAI || null, BU = SAI ? N.gakkouBuhin({ px: px, pz: pz }) : null;
    var SWAP = { s: 'n', n: 's', e: 'e', w: 'w' };
    function mbx(k, u0, u1, v0, v1, y0, y1, o) { bx(k, u0, u1, Vn - v0, Vn - v1, y0, y1, o); }
    function mita(k, u, v, y, w, h, dir, o) { ita(k, u, Vn - v, y, w, h, SWAP[dir], o); }
    function mnaname(k, u0, u1, vs, ys, ve, ye, th, o) { naname(k, u0, u1, Vn - vs, ys, Vn - ve, ye, th, o); }
    function mkabe(k, jiku, fix, a0, a1, y0, y1, holes, o) {
      if (jiku === 'u') kabe(k, 'u', Vn - fix, a0, a1, y0, y1, holes, o);
      else kabe(k, 'v', fix, Vn - a1, Vn - a0, y0, y1, (holes || []).map(function (q) { return [Vn - q[1], Vn - q[0], q[2], q[3]]; }), o);
    }
    function mwaku(k, jiku, fix, a0, a1, y0, y1, atsu, o) {
      o = o || {}; var o2 = {}; for (var p in o) o2[p] = o[p];
      if (jiku === 'u') { waku(k, 'u', Vn - fix, a0, a1, y0, y1, atsu, o2); return; }
      if (o.sen) o2.sen = o.sen.map(function (s) { return Vn - s; });
      waku(k, 'v', fix, Vn - a1, Vn - a0, y0, y1, atsu, o2);
    }
    function mgarasu(k, jiku, fix, a0, a1, y0, y1) { if (jiku === 'u') garasu(k, 'u', Vn - fix, a0, a1, y0, y1); else garasu(k, 'v', fix, Vn - a1, Vn - a0, y0, y1); }
    function myuka(k, u0, u1, v0, v1, y, t, ts) { yuka(k, u0, u1, Vn - v0, Vn - v1, y, t, ts); }
    function mtenjou(k, u0, u1, v0, v1, y) { tenjou(k, u0, u1, Vn - v0, Vn - v1, y); }
    function mkeikou(k, u, v, y, len, swn, jiku) { keikou(k, u, Vn - v, y, len, swn, jiku); }
    function saku(k, y, u0, u1, v, mir) {
      var f = mir ? mbx : bx, rr = '#c9a77c';
      f(k, u0, u1, v - 0.025, v + 0.025, y + 0.93, y + 0.98, { c: rr, sita: 0.05 });
      f(k, u0, u1, v - 0.02, v + 0.02, y + 0.5, y + 0.54, { c: rr, sita: 0.05 });
      var n = Math.max(1, Math.round((u1 - u0) / 0.7));
      for (var i = 0; i <= n; i++) { var u = u0 + (u1 - u0) * i / n; f(k, u - 0.025, u + 0.025, v - 0.025, v + 0.025, y, y + 0.98, { c: rr, sita: 0.05 }); }
    }
    (function () {
      var k = H.kKai, KB = (L.kaidan && L.kaidan.B) || {}, ek = H.akariKaku(k, sw('kaiB'));
      var n1 = KB['段'] || 12, vb = Vn - (KB['段の下の v'] || 60.6), tr = KB['踏面'] || 0.27;
      var l1 = KB['のぼり1の u'] || [12.3, 13.85], l2 = KB['のぼり2の u'] || [10.6, 12.15];
      var topB = F3 + CH, hallEnd = Vn - 56.925;
      function kaidan(yb, rise, n, tread) {
        var vt = vb - n * tread, h = rise / 2, r1 = h / n;
        for (var s = 0; s < n; s++) {
          var a = vb - s * tread, b = vb - (s + 1) * tread;
          mbx(k, l1[0], l1[1] - 0.1, b, a, yb + s * r1 - 0.2, yb + (s + 1) * r1, { t: { t: 'g_kaidan', s: 'g_kabe' }, c: '#ffffff', fc: { f: '#e4e2da', k: '#e4e2da' }, sita: 0.15 });
          mbx(k, l1[0], l1[1] - 0.1, b, b + 0.04, yb + (s + 1) * r1, yb + (s + 1) * r1 + 0.006, { c: '#5f8a6a', sita: 0 });
          var c2 = vt + s * tread, d2 = vt + (s + 1) * tread;
          mbx(k, l2[0], l2[1], c2, d2, yb + h + s * r1 - 0.2, yb + h + (s + 1) * r1, { t: { t: 'g_kaidan', s: 'g_kabe' }, c: '#ffffff', fc: { f: '#e4e2da', k: '#e4e2da' }, sita: 0.15 });
          mbx(k, l2[0], l2[1], d2 - 0.04, d2, yb + h + (s + 1) * r1, yb + h + (s + 1) * r1 + 0.006, { c: '#5f8a6a', sita: 0 });
        }
        mnaname(k, l1[0], l1[1] - 0.1, vb, yb - 0.25, vt, yb + h - 0.25, 0.12, { c: '#f2eee4', sita: 0 });
        mnaname(k, l2[0], l2[1], vt, yb + h - 0.25, vb, yb + rise - 0.25, 0.12, { c: '#f2eee4', sita: 0 });
        mbx(k, l2[0] - 0.1, uWin, 0.25, vt, yb + h - 0.22, yb + h, { t: { t: 'g_kaidan', s: 'g_kabe' }, c: '#ffffff', sita: 0.1 });
        [0.62, 0.82].forEach(function (hh) {
          mnaname(k, uWin - 0.07, uWin - 0.03, vb, yb + hh, vt, yb + h + hh, 0.04, { c: '#c9a77c' });
          mnaname(k, l2[1] - 0.07, l2[1] - 0.03, vt, yb + h + hh, vb, yb + rise + hh, 0.04, { c: '#c9a77c' });
          mnaname(k, l1[0] + 0.03, l1[0] + 0.07, vb, yb + hh, vt, yb + h + hh, 0.04, { c: '#c9a77c' });
        });
      }
      kaidan(F1, FH, n1, tr); kaidan(F2, FH, n1, tr);
      [[F1, FH], [F2, FH]].forEach(function (q) {
        var yb = q[0], rise = q[1], vt2 = vb - n1 * tr, hh = rise / 2, sl = hh / (vb - vt2);
        function y2(v) { return yb + hh + (v - vt2) * sl; }
        function y1(v) { return yb + (vb - v) * sl; }
        mnaname(k, l2[1] - 0.03, l2[1] + 0.002, vt2, yb + hh + 0.95, vb, yb + rise + 0.95, 0.14, { c: '#b4cadb', sita: 0 });
        mnaname(k, l1[0] - 0.002, l1[0] + 0.03, vb, yb + 0.95, vt2, yb + hh + 0.95, 0.14, { c: '#b4cadb', sita: 0 });
        mita(k, l2[1] - 0.014, 3.3, y2(3.3) + 1.2, 0.62, 0.83, 'e', { t: 'g_poster_hashiru' });
        mita(k, l2[1] - 0.014, 4.6, y2(4.6) + 1.25, 0.9, 0.675, 'e', { t: 'g_hinan' });
        mita(k, l1[0] + 0.014, 3.5, y1(3.5) + 1.25, 1.1, 0.21, 'w', { t: 'g_getsu' });
        mita(k, l1[0] + 0.014, 4.6, y1(4.6) + 1.1, 0.55, 0.69, 'w', { t: 'g_keiji3', c: '#ffffff', fit: true, uv: [[0.4, 0], [0.7, 0], [0.7, 1], [0.4, 1]] });
      });
      mbx(k, l2[1], l1[0], 2.0, vb, F1, topB, { t: 'g_kabe', c: '#f3ecdf', sita: 0 });
      [1, 2, 3].forEach(function (f) {
        var y = H.yf(f);
        myuka(k, uEk, uWin, vb, hallEnd, y, 'g_yuka_rouka');
        mtenjou(k, uEk, uWin, vb, hallEnd, y + CH);
        if (f < 3) mbx(k, uEk, uWin, vb - 0.02, vb, y + CH, H.yf(f + 1), { c: '#f2eee4', sita: 0 });
        mita(k, uWin - 0.02, 7.3, y + 1.55, 0.36, 0.36, 'e', { t: 'g_kai_' + ['1F', '2F', '3F'][f - 1] });
        [6.5, 8.3].forEach(function (v) { mkeikou(k, 11.5, v, y + CH, 1.2, 'kai', 'u'); });
      });
      myuka(k, uEk, uWin, 0.25, vb, F1, 'g_yuka_rouka');
      mtenjou(k, uEk, uWin, 0.25, vb, F3 + CH);
      var wW = [], wS = [];
      [1, 2, 3].forEach(function (f) { var y = H.yf(f); wW.push([2.4, 4.9, y + 1.3, y + 2.6]); if (f < 3) wS.push([10.8, 13.6, y + 1.9 + 0.85, y + 1.9 + 2.25]); });
      mkabe(k, 'v', uWin, 0.25, hallEnd, F1, topB, wW, { habaki: false, c: '#f3ecdf' });
      mkabe(k, 'u', 0.25, uEk, uWin, F1, topB, wS, { habaki: false, c: '#f3ecdf' });
      wW.forEach(function (q) { mwaku(k, 'v', 13.87, q[0], q[1], q[2], q[3], 0.06, { sen: [(q[0] + q[1]) / 2] }); mgarasu(k, 'v', 13.89, q[0], q[1], q[2], q[3]); mbx(k, uWin - 0.04, 14.0, q[0], q[1], q[2] - 0.04, q[2], { c: '#e8e4da' }); });
      wS.forEach(function (q) { mwaku(k, 'u', 0.12, q[0], q[1], q[2], q[3], 0.06, { sen: [11.7, 12.7] }); mgarasu(k, 'u', 0.14, q[0], q[1], q[2], q[3]); mbx(k, q[0], q[1], 0.0, 0.29, q[2] - 0.04, q[2], { c: '#e8e4da' }); });
      [[F1, F2], [F2, F3], [F3, topB]].forEach(function (q) { mkabe(k, 'v', uEk, 0.25, hallEnd, q[0], q[1], [[6.0, 7.1, q[0], q[0] + DOOR]], { habaki: false }); });
      [F1, F2, F3].forEach(function (y) { if ((y !== F2 || !N.gakkou4Rika) && (y !== F1 || !N.gakkou6Nakayoshi)) mita(k, uEk + 0.01, 6.55, y, 1.1, DOOR, 'w', { t: 'g_to_kumori' }); mwaku(k, 'v', uEk + 0.02, 6.0, 7.1, y, y + DOOR, 0.05, { c: '#c9a77c' }); });
      saku(k, F2, uEk + 0.05, l2[0] - 0.02, vb + 0.05, true);
      saku(k, F3, uEk + 0.05, l2[0] - 0.02, vb + 0.05, true);
      saku(k, F3, l2[1] + 0.2, uWin - 0.05, vb + 0.05, true);
      (function () {
        var y1f = F1, y2f = F2, y3f = F3;
        mita(k, uEk + 0.012, 8.0, y1f + 1.05, 1.0, 0.85, 'w', { t: 'g_keiji2', uv: [[0, 0], [0.45, 0], [0.45, 1], [0, 1]] });
        mbx(k, uEk, uEk + 0.36, 8.5, 8.95, y1f, y1f + 0.5, { c: '#8d969a', sita: 0.1 });
        [['#e36a5c', 8.6], ['#4f8fc6', 8.72], ['#f0b532', 8.84], ['#6aa860', 8.66]].forEach(function (q, i) {
          k.tsutsu(px(uEk + 0.1 + (i % 2) * 0.14), y1f + 0.2, pz(Vn - q[1]), 0.015, 0.68, { c: q[0], n: 6 });
          k.tama(px(uEk + 0.1 + (i % 2) * 0.14), y1f + 0.9, pz(Vn - q[1]), 0.05, 0.03, 0.05, { c: q[0], n: 6 });
        });
        mbx(k, uEk, uEk + 0.03, 7.2, 8.9, y2f + 1.0, y2f + 1.95, { c: '#c9a06a', sita: 0 });
        mita(k, uEk + 0.032, 8.05, y2f + 1.1, 1.5, 0.75, 'w', { t: 'g_keiji1', uv: [[0.1, 0], [0.8, 0], [0.8, 1], [0.1, 1]] });
        mita(k, uEk + 0.012, 8.0, y3f + 1.2, 0.9, 0.675, 'w', { t: 'g_hinan' });
        mbx(k, uEk, uEk + 0.1, 7.4, 7.62, y3f + 1.25, y3f + 1.45, { c: '#d2453c', sita: 0.1 });
        k.tama(px(uEk + 0.1), y3f + 1.35, pz(Vn - 7.51), 0.025, 0.025, 0.025, { c: '#f4c9c4', n: 6 });
        [y1f, y2f, y3f].forEach(function (yy, i) {
          if (i === 1) { mita(k, uWin - 0.02, 8.4, yy + 0.85, 0.5, 0.65, 'e', { t: 'g_shoukasen' }); }
          k.tsutsu(px(uWin - 0.14), yy, pz(Vn - 8.9), 0.08, 0.5, { c: '#d2453c', n: 10 });
          k.tsutsu(px(uWin - 0.14), yy + 0.5, pz(Vn - 8.9), 0.03, 0.08, { c: '#3a3f44', n: 8 });
        });
      })();
      [1, 2].forEach(function (f) { hiF(k, 10.8, 13.6, Vn - 1.6, Vn - 0.3, H.yf(f) + 1.9 + 0.005, '#8a7a60', J.hiru | J.asa); });
      ek();
    })();
    (function () {
      var k = H.kR3, y = F2, ek = H.akariKaku(k, sw('rouka2')); k.bit = B.r2;
      bx(k, 13.12, uWin, 36.5, 38.7, y, y + 0.74, { c: '#e9e7e0', sita: 0.12, kage: 0.2 });
      bx(k, 13.02, uWin, 36.4, 38.8, y + 0.74, y + 0.82, { c: '#cdd3d5', sita: 0 });
      bx(k, 13.2, 13.68, 36.55, 38.65, y + 0.815, y + 0.83, { c: '#98a2a6', sita: 0 });
      [36.9, 37.35, 37.8, 38.25].forEach(function (v) { bx(k, 13.52, 13.6, v - 0.03, v + 0.03, y + 0.83, y + 0.92, { c: '#c7ccce' }); k.tama(px(13.56), y + 0.94, pz(v), 0.03, 0.025, 0.03, { c: '#d7dcde', n: 6 }); });
      bx(k, uWin - 0.02, uWin, 36.6, 38.6, y + 0.82, y + 1.35, { c: '#d6dedb', sita: 0 });
      bx(k, 9.28, 9.75, 35.8, 38.4, y, y + 0.9, { c: '#c9a77c', sita: 0.1 });
      bx(k, 9.3, 9.73, 35.82, 38.38, y + 0.9, y + 1.8, { c: '#e4f1f6', mat: 'tr', a: 0.25 });
      bx(k, 9.28, 9.75, 35.8, 38.4, y + 1.8, y + 1.86, { c: '#c9a77c' });
      bx(k, 9.3, 9.73, 35.85, 38.35, y + 1.33, y + 1.36, { c: '#d9c08e', sita: 0 });
      [[36.2, 0.9, '#e36a5c'], [36.8, 0.9, '#4f8fc6'], [37.4, 0.9, '#f0b532'], [38.0, 0.9, '#6aa860'], [36.4, 1.36, '#9a6fc0'], [37.1, 1.36, '#f08a5a'], [37.8, 1.36, '#4fb0a8']].forEach(function (q, i) {
        k.tama(px(9.52), q[1] + y + 0.1, pz(q[0]), 0.09 + (i % 3) * 0.015, 0.1, 0.09, { c: q[2], n: 7 });
        k.tsutsu(px(9.52), y + q[1] + (q[1] > 1 ? 0 : 0), pz(q[0] + 0.22), 0.05, 0.09 + (i % 2) * 0.06, { r2: 0.035, c: q[2], n: 7 });
      });
      bx(k, uRr, uRr + 0.03, 23.6, 24.75, y + 0.95, y + 1.95, { c: '#c9a06a', sita: 0 });
      ita(k, uRr + 0.032, 24.17, y + 1.05, 1.0, 0.8, 'w', { t: 'g_keiji3', uv: [[0.0, 0], [0.45, 0], [0.45, 1], [0.0, 1]] });
      ita(k, uRr + 0.012, 49.0, y + 1.1, 0.6, 0.8, 'w', { t: 'g_poster_hashiru' });
      ita(k, uRr + 0.012, 41.0, y + 1.15, 0.9, 0.675, 'w', { t: 'g_hinan' });
      ita(k, uRr + 0.012, 33.0, y + 1.15, 0.5, 0.65, 'w', { t: 'g_shoukasen' });
      ek(); k.bit = B.r3;
    })();
    function isu(k, y, cx, cz, bd, ry, iro) {
      k.box(cx, y + 0.36, cz, 0.38, 0.025, 0.35, { ry: ry, c: iro, sita: 0.1, kage: 0.18 });
      k.box(cx, y + 0.5, cz + bd * 0.17, 0.36, 0.2, 0.02, { ry: ry, c: iro, sita: 0.1 });
      [[-0.17, -0.15], [0.17, -0.15], [-0.17, 0.15], [0.17, 0.15]].forEach(function (q) { k.box(cx + q[0], y, cz + q[1], 0.022, 0.36, 0.022, { c: '#8d969a', sita: 0, nashi: 'tb' }); });
      if (SAI) [[-0.17, -0.15], [0.17, -0.15], [-0.17, 0.15], [0.17, 0.15]].forEach(function (q) { k.box(cx + q[0], y, cz + q[1], 0.031, 0.014, 0.031, { c: '#33373c', sita: 0 }); });
    }
    function tsukue(k, y, u, v, ry, o) {
      var x = px(u), z = pz(v);
      k.box(x, y + 0.62, z, 0.65, 0.025, 0.45, { ry: ry, c: '#e8d3a8', t: 'g_tsukue', ts: 0.6, sita: 0.1, kage: 0.22 });
      k.box(x, y + 0.5, z, 0.6, 0.09, 0.36, { ry: ry, c: '#a9b0b3', sita: 0.1 });
      [[-0.29, -0.19], [0.29, -0.19], [-0.29, 0.19], [0.29, 0.19]].forEach(function (q) { k.box(x + q[0], y, z + q[1], 0.025, 0.62, 0.025, { c: '#8d969a', sita: 0, nashi: 'tb' }); });
      var m = o && o.mono;
      if (m != null) {
        if (m < 0.22) k.box(x + 0.1, y + 0.645, z, 0.21, 0.02, 0.28, { ry: ry + 0.2, c: ['#4f8fc6', '#e36a5c', '#6aa860'][(m * 14 | 0) % 3] });
        else if (m < 0.38) k.box(x - 0.12, y + 0.645, z + 0.08, 0.18, 0.035, 0.06, { ry: ry - 0.3, c: '#f0b532' });
        else if (m < 0.5) k.box(x - 0.1, y + 0.64, z - 0.05, 0.14, 0.012, 0.18, { ry: ry + 0.4, c: '#fbfaf2' });
      }
      if (o && o.kaban) k.box(x + 0.34, y + 0.32, z, 0.04, 0.26, 0.2, { c: ['#a9bdd6', '#d6bcb8', '#b7cdbd'][(m * 30 | 0) % 3] });
      var hs = Math.abs(Math.round(u * 731 + v * 317)) % 10;
      if (SAI) {
        SAI.tsukue(k, { u: u, v: v, muki: 's' }, null, y, ry);
        var LUNCHC = ['#f4efe4', '#efe6d0', '#f6f1e8', '#e8efe4', '#f1e8d8', '#dce8f2'], GYMC = ['#a9bdd6', '#b7cdbd', '#d6bcb8', '#cdc7d9', '#d9d0b0', '#a8b8c0'];
        BU.kinchaku(k, u + 0.345, v - 0.05, y + 0.46, { w: 0.2, h: 0.25, t: 0.025, c: LUNCHC[hs % 6], cord: 0.07, yoko: false, saibu: true });
        if (o && o.kaban) BU.kinchaku(k, u - 0.345, v, y + 0.54, { w: 0.27, h: 0.36, t: 0.03, c: GYMC[hs % 6], cord: 0.07, yoko: false, saibu: true });
        return;
      }
      if (!(o && o.suitou === false) && hs < 6) {
        var sx = x - 0.345, sc = ['#4fb0c6', '#e88aa0', '#7cc06a', '#f0b532', '#7f8fd6', '#e36a5c'][hs];
        k.tsutsu(sx, y + 0.17, z + 0.06, 0.04, 0.2, { c: sc, n: 7, sita: 0.08 });
        k.tsutsu(sx, y + 0.37, z + 0.06, 0.034, 0.05, { c: '#f4f1e8', n: 5, sita: 0 });
        k.box(sx, y + 0.42, z + 0.06, 0.01, 0.16, 0.01, { c: '#5a6268', sita: 0 });
      }
      if (!(o && o.suitou === false) && hs % 3 !== 1) k.box(x - 0.345, y + 0.28, z - 0.1, 0.11, 0.15, 0.09, { c: ['#f6d6d0', '#d6e6f4', '#fbefc4', '#dcefd2', '#e8dcf2', '#fbe2ea'][hs % 6], sita: 0 });
    }
    function hana(k, y, u, v, taka, iro) {
      k.tsutsu(px(u), y, pz(v), 0.09, 0.14, { r2: 0.11, c: '#c8714a', n: 10 });
      k.tsutsu(px(u), y + 0.14, pz(v), 0.008, taka, { c: '#6fae4e', n: 5, sita: 0 });
      [0.35, 0.6, 0.85].forEach(function (f, i) { k.tama(px(u) + (i % 2 ? 0.05 : -0.05), y + 0.14 + taka * f, pz(v), 0.06, 0.012, 0.03, { c: '#7fae4e', n: 6, rz: (i % 2 ? 0.35 : -0.35) }); });
      if (iro) k.tama(px(u), y + 0.15 + taka, pz(v), 0.03, 0.03, 0.03, { c: iro, n: 6 });
    }
    function kyoushitsu(c) {
      var k = H.kK, y = c.y != null ? c.y : F2, a = c.a, b = c.b, v0 = a + 0.075, v1 = b - 0.075, midv = (a + b) / 2;
      k.bit = c.bit || B.kyou2; var ek = H.akariKaku(k, sw(c.sw || 'kyou2'));
      var w0 = a + 0.3, w1 = b - 0.3, wy0 = y + 0.85, wy1 = y + 2.7, D = L.doors({ v: [a, b] });
      yuka(k, uE, uRc, v0, v1, y, 'g_yuka_ki'); tenjou(k, uE, uRc, v0, v1, y + CH);
      if (SAI) SAI.yuka(k, uE, uRc, v0, v1, y, [[8.6, (D[0][0] + D[0][1]) / 2, 1.3, 1.1, 0.09], [8.6, (D[1][0] + D[1][1]) / 2, 1.3, 1.1, 0.09], [c.ku0 + 1.8, v0 + 0.65, 3.6, 0.8, 0.08]], { noDesk: true });
      kabe(k, 'v', uE, v0, v1, y, y + CH, [[w0, w1, wy0, wy1]]);
      bx(k, 1.2, uE + 0.04, w0, w1, wy0 - 0.04, wy0, { c: '#e8e4da', sita: 0 });
      bx(k, 1.2, uE, w0 - 0.02, w0, wy0, wy1, { c: '#f0ece2', sita: 0 }); bx(k, 1.2, uE, w1, w1 + 0.02, wy0, wy1, { c: '#f0ece2', sita: 0 });
      bx(k, 1.2, uE, w0, w1, wy1, wy1 + 0.02, { c: '#f0ece2', sita: 0 });
      var n = Math.round((w1 - w0) / 1.85), sen = []; for (var i = 1; i < n; i++) sen.push(w0 + (w1 - w0) * i / n);
      waku(k, 'v', 1.33, w0, w1, wy0, wy1, 0.06, { ranma: y + DOOR + 0.02, sen: sen });
      garasu(k, 'v', 1.31, w0, w1, wy0, wy1);
      if (SAI) SAI.mado(k, sen, y, (a + b) / 2, b - a - 1.4);
      bx(k, 1.52, 1.56, w0 - 0.1, w1 + 0.1, wy1 + 0.04, wy1 + 0.08, { c: '#d9dcdc', sita: 0 });
      c.cur.forEach(function (q, ii) { bx(k, 1.5, (SAI ? 1.55 : 1.58) + (ii % 2) * 0.03, w0 + q[0], w0 + q[0] + q[1], wy0 - 0.08, wy1 + 0.04, { t: 'g_curtain', ts: [0.5, 1.0], c: c.curC, sita: 0.12 }); });
      var s0 = a + 0.6, s1 = b - 0.7;
      bx(k, uE, 1.9, s0, s1, y, y + 0.8, { c: '#e9dfca', t: { t: 'shiro', r: 'g_hondana', s: 'shiro' }, sita: 0.1 });
      bx(k, uE - 0.02, 1.95, s0 - 0.05, s1 + 0.05, y + 0.8, y + 0.83, { c: '#dcc094', sita: 0 });
      c.shelf(k, y, a, b);
      kabe(k, 'u', v0, uE, uRc, y, y + CH, null);
      var ku0 = c.ku0, ku1 = ku0 + 3.6, ky0 = y + 0.85, ky1 = y + 2.05;
      ita(k, (ku0 + ku1) / 2, v0 + 0.03, ky0, 3.6, ky1 - ky0, 'n', { t: c.board, c: '#ffffff' });
      if (SAI) SAI.kokubanMawari(k, ku0, ku1, v0, ky0, ky1, y);
      waku(k, 'u', v0 + 0.035, ku0, ku1, ky0, ky1, 0.05, { c: '#b9c0c3', w: 0.04, shita: true });
      bx(k, ku0, ku1, v0, v0 + 0.13, ky0 - 0.06, ky0 - 0.03, { c: '#b9c0c3', sita: 0.1 });
      [0.4, 0.6, 3.0, 3.15].forEach(function (u, ii) { bx(k, ku0 + u, ku0 + u + 0.07, v0 + 0.05, v0 + 0.065, ky0 - 0.03, ky0 - 0.015, { c: ['#fbfaf4', '#f6c94a', '#e8796e', '#9fd0e8'][ii] }); });
      bx(k, ku0 + 0.2, ku1 - 0.2, v0, v0 + 0.22, ky1 + 0.22, ky1 + 0.3, { c: '#e6e8e8', sita: 0 });
      bx(k, ku0 + 0.25, ku1 - 0.25, v0 + 0.15, v0 + 0.21, ky1 + 0.205, ky1 + 0.22, { c: '#fffbea', e: sw('kokuban'), sita: 0 });
      if (c.tokei !== false) { k.kawari('kyoushitsu_tokei'); H.tokei(k, c.clockU, v0 + 0.03, y + 2.42, 0.34, 'n'); k.kawari(); }
      bx(k, c.spU, c.spU + 0.35, v0, v0 + 0.14, y + 2.45, y + 2.75, { c: '#e9e7e0', sita: 0.05 });
      ita(k, c.jikanU, v0 + 0.03, y + 1.28, 0.6, 0.6, 'n', { t: 'g_jikanwari3', c: c.jikanC });
      c.maeKazari(k, y, v0);
      if (SAI) SAI.pinBun(k, c.jikanU - 0.3, c.jikanU + 0.3, v0 + 0.03, y + 1.28, y + 1.88, 'n');
      kabe(k, 'v', uRc, v0, v1, y, y + CH, [[D[0][0], D[0][1], y, y + DOOR], [D[0][1] + 0.25, D[1][0] - 0.25, y + 1.0, y + DOOR], [D[1][0], D[1][1], y, y + DOOR], [a + 0.4, b - 0.4, y + 2.2, y + 2.75]], { koshi: 0.0 });
      D.forEach(function (d) { waku(k, 'v', 9.2, d[0], d[1], y, y + DOOR, 0.2, { c: '#c9a77c' }); });
      var wa = D[0][1] + 0.25, wb = D[1][0] - 0.25;
      waku(k, 'v', 9.2, wa, wb, y + 1.0, y + DOOR, 0.2, { c: '#c9a77c', shita: true, sen: [wa + (wb - wa) / 3, wa + (wb - wa) * 2 / 3] });
      waku(k, 'v', 9.2, a + 0.4, b - 0.4, y + 2.2, y + 2.75, 0.2, { c: '#c9a77c', shita: true, sen: [midv - 1.8, midv, midv + 1.8] });
      garasu(k, 'v', 9.2, wa, wb, y + 1.0, y + DOOR); garasu(k, 'v', 9.2, a + 0.4, b - 0.4, y + 2.2, y + 2.75);
      [[D[0][1] + 0.02, D[0][1] + 1.1], [D[1][0] - 1.1, D[1][0] - 0.02]].forEach(function (q) { bx(k, 9.07, 9.11, q[0], q[1], y + 0.01, y + DOOR - 0.02, { t: { s: 'g_to', e: 'g_to', w: 'g_to' }, fit: true, c: '#ffffff', sita: 0.05 }); });
      if (SAI) { SAI.sukiGarasu(k, 9.195, a + 0.4, b - 0.4, y + 2.2, y + 2.75); SAI.to(k, y, [D[0][1] + 0.56, D[1][0] - 0.56]); }
      kabe(k, 'u', v1, uE, uRc, y, y + CH, null);
      c.ushiro(k, y, v1);
      bx(k, 1.47, 1.98, v1 - 0.55, v1, y, y + 1.8, { c: '#b9c4c9', sita: 0.12 });
      bx(k, 2.7, 3.6, v1 - 0.18, v1, y + 2.35, y + 2.65, { c: '#f2f2ee', sita: 0.05 });
      if (SAI) SAI.aircon(k, 2.7, 3.6, v1 - 0.18, y + 2.35, y + 2.65);
      [3.0, 5.3, 7.6].forEach(function (u) { [a + 1.7, midv, b - 1.7].forEach(function (v) { var kp = keikou(k, u, v, y + CH, 1.2, 'kyou', 'v'); if (SAI) SAI.keikou(k, kp[0], kp[1], y + CH, 1.2); }); });
      c.tsukue(k, y, a, b, v1);
      ek();
      var sash = (w1 - w0) / 4;
      for (var si = 0; si < 4; si++) {
        var aa = w0 + si * sash + 0.06, bb = aa + sash - 0.12;
        hiF(k, 2.9, 5.4, aa + 0.5, bb + 0.9, y + 0.005, '#c48c52', J.asa);
        hiF(k, 1.5, 2.3, aa + 0.15, bb + 0.25, y + 0.005, '#8a7a60', J.hiru);
      }
      hiF(k, 8.0, 9.1, b - 1.7, b - 0.6, y + 0.005, '#9a5a30', J.yuugata);
      hiF(k, 7.6, 9.1, a + 0.4, a + 1.5, y + 0.005, '#9a5a30', J.yuugata);
      k.bit = B.kyou;
    }
    H.kyoushitsu = kyoushitsu; H.tsukue = tsukue; H.isu = isu; H.hana = hana;
    kyoushitsu({
      a: 8, b: 16, curC: '#e6f0d4', ku0: 3.2, board: 'g_kokuban_3a', clockU: 5.0, spU: 8.2, jikanU: 7.75, jikanC: '#ffffff',
      cur: [[-0.05, 0.6], [3.2, 0.5], [6.55, 0.6]],
      shelf: function (k, y, a, b) {
        [a + 1.0, a + 2.3, a + 3.6, a + 5.0, a + 6.2].forEach(function (v, ii) { hana(k, y + 0.83, 1.68, v, 0.2 + (ii % 3) * 0.05, ii % 2 ? '#e6708a' : null); });
        bx(k, 1.64, 1.72, a + 2.0, a + 2.4, y + 0.83, y + 0.92, { c: '#f4efe2' }); bx(k, 1.64, 1.72, a + 4.4, a + 4.7, y + 0.83, y + 0.89, { c: '#f2c24a' });
      },
      maeKazari: function (k, y, v0) {
        bx(k, 2.0, 2.13, v0 + 0.5, v0 + 1.75, y + 0.55, y + 1.3, { c: '#3d4b73', sita: 0.05 });
        bx(k, 2.13, 2.145, v0 + 0.55, v0 + 1.7, y + 0.6, y + 1.25, { c: '#3d4b73', sita: 0 });
        if (SAI) bx(k, 2.0, 2.16, v0 + 0.47, v0 + 1.78, y + 0.5, y + 0.66, { c: '#3d4b73', sita: 0.05 });
        bx(k, 2.04, 2.1, v0 + 1.09, v0 + 1.16, y + 0.08, y + 0.55, { c: '#7f878c' });
        bx(k, 1.95, 2.45, v0 + 0.8, v0 + 1.45, y + 0.0, y + 0.08, { c: '#7f878c' });
        bx(k, 6.4, 7.3, v0 + 0.85, v0 + 1.4, y, y + 0.95, { t: { t: 'g_yuka_ki', s: 'g_koshi' }, c: '#ffffff', sita: 0.12, kage: 0.25 });
        bx(k, 6.6, 6.95, v0 + 0.98, v0 + 1.22, y + 0.95, y + 0.99, { c: '#e36a5c' }); bx(k, 6.98, 7.18, v0 + 1.0, v0 + 1.22, y + 0.95, y + 1.0, { c: '#f4efe2' });
        ita(k, 2.6, v0 + 0.03, y + 1.95, 1.3, 0.5, 'n', { t: 'g_keiji2', uv: [[0, 0], [0.6, 0], [0.6, 1], [0, 1]] });
        ita(k, 9.0 - 0.45, v0 + 0.03, y + 1.05, 0.6, 1.0, 'n', { t: 'g_keiji3', c: '#ffffff', fit: true, uv: [[0.0, 0], [0.3, 0], [0.3, 1], [0, 1]] });
      },
      ushiro: function (k, y, v1) {
        if (SAI) SAI.randoseruTana(k, 1.95, 6.55, v1 - 0.445, v1, y);
        else { bx(k, 1.95, 6.55, v1 - 0.445, v1, y, y + 1.0, { t: { f: 'g_locker', s: 'g_koshi', t: 'g_koshi' }, fit: 'f', c: '#ffffff', sita: 0.08 });
        bx(k, 1.93, 6.57, v1 - 0.475, v1, y + 1.0, y + 1.03, { c: '#d6bf96', sita: 0 }); }
        ita(k, 3.0, v1 - 0.03, y + 1.3, 1.9, 0.95, 's', { t: 'g_kokuban_ushiro' });
        waku(k, 'u', v1 - 0.035, 2.05, 3.95, y + 1.3, y + 2.25, 0.04, { c: '#b9c0c3', w: 0.035 });
        ita(k, 5.2, v1 - 0.03, y + 1.32, 1.7, 0.45, 's', { t: 'g_shuji', uv: [[0.0, 0.1], [0.5, 0.1], [0.5, 0.9], [0.0, 0.9]], c: '#fff4e6' });
        ita(k, 4.7, v1 - 0.03, y + 2.4, 3.6, 0.45, 's', { t: 'g_mokuhyou_3a' });
        bx(k, 6.75, 8.85, v1 - 0.42, v1, y, y + 1.15, { t: { f: 'g_hondana', s: 'g_koshi', t: 'g_koshi' }, ts: [0.9, 0.7], c: '#ffffff', sita: 0.1, kage: 0.2 });
        ita(k, 7.7, v1 - 0.03, y + 1.4, 1.2, 0.45, 's', { t: 'g_keiji1', uv: [[0.2, 0.05], [0.65, 0.05], [0.65, 0.95], [0.2, 0.95]] });
      },
      tsukue: function (k, y, a, b, v1) {
        var Rr = N.rand(808), cx = [3.5, 6.9], cv = [a + 3.0, a + 5.7];
        cv.forEach(function (vv) { cx.forEach(function (uu) {
          [-1, 1].forEach(function (row) { [-0.68, 0, 0.68].forEach(function (du) {
            var ry = (Rr() - 0.5) * 0.04, v = vv + row * 0.225 + (Rr() - 0.5) * 0.02, u = uu + du + (Rr() - 0.5) * 0.03, m = Rr();
            tsukue(k, y, u, v, ry, { mono: m, kaban: Rr() < 0.25 });
            isu(k, y, px(u + (Rr() - 0.5) * 0.06), pz(v + row * 0.62 + (Rr() - 0.5) * 0.12), row < 0 ? 1 : -1, (Rr() - 0.5) * 0.3, '#d6b98a');
          }); });
        }); });
      }
    });
    kyoushitsu({
      a: 16, b: 24, curC: '#ece6f4', ku0: 3.7, board: 'g_kokuban_3b', clockU: 8.4, spU: 3.0, jikanU: 2.7, jikanC: '#ffe9ef',
      cur: [[-0.05, 0.95], [6.4, 0.95]],
      shelf: function (k, y, a, b) {
        var vm = a + 3.9, y0 = y + 0.83;
        bx(k, 1.55, 1.9, vm - 0.45, vm + 0.45, y0, y0 + 0.03, { c: '#8d969a', sita: 0 });
        bx(k, 1.57, 1.88, vm - 0.43, vm + 0.43, y0 + 0.03, y0 + 0.34, { c: '#bfe6ef', mat: 'tr', a: 0.4, sita: 0 });
        bx(k, 1.58, 1.87, vm - 0.42, vm + 0.42, y0 + 0.03, y0 + 0.06, { c: '#d8c9a0', sita: 0 });
        [-0.25, -0.08, 0.2].forEach(function (d, i) { k.tsutsu(px(1.64 + i * 0.06), y0 + 0.06, pz(vm + d), 0.008, 0.2 + i * 0.03, { c: '#5f9a4a', n: 5, sita: 0 }); });
        [[0.1, 0.18, 1.7], [-0.15, 0.24, 1.76], [0.28, 0.14, 1.66]].forEach(function (q) { k.tama(px(q[2]), y0 + 0.06 + q[1], pz(vm + q[0]), 0.03, 0.014, 0.012, { c: '#f08a5a', n: 5 }); });
        bx(k, 1.55, 1.9, vm - 0.45, vm + 0.45, y0 + 0.34, y0 + 0.37, { c: '#d6dadc', sita: 0 });
        bx(k, 1.62, 1.84, vm - 0.3, vm + 0.3, y0 + 0.31, y0 + 0.335, { c: '#fffbea', e: 0.8, sita: 0 });
        [a + 1.0, a + 2.2, a + 5.6].forEach(function (v, ii) { hana(k, y0, 1.68, v, 0.17 + ii * 0.03, ii === 1 ? '#f2b24a' : null); });
        bx(k, 1.64, 1.72, a + 6.4, a + 6.8, y0, y0 + 0.1, { c: '#7aa0c8' });
      },
      maeKazari: function (k, y, v0) {
        bx(k, 4.2, 5.3, v0 + 0.8, v0 + 1.4, y, y + 0.95, { t: { t: 'g_yuka_ki', s: 'g_koshi' }, c: '#ffffff', sita: 0.12, kage: 0.25 });
        bx(k, 4.4, 4.8, v0 + 0.95, v0 + 1.25, y + 0.95, y + 0.99, { c: '#6aa860' }); bx(k, 4.9, 5.1, v0 + 0.95, v0 + 1.2, y + 0.95, y + 1.0, { c: '#f4efe2' });
        bx(k, 7.6, 8.5, v0 + 0.1, v0 + 0.85, y + 0.68, y + 0.72, { c: '#cfd3d3', sita: 0 });
        bx(k, 7.65, 7.95, v0 + 0.15, v0 + 0.8, y, y + 0.68, { c: '#c4c9ca', sita: 0.12, kage: 0.22 });
        bx(k, 7.9, 8.3, v0 + 0.25, v0 + 0.55, y + 0.72, y + 0.75, { c: '#3b4a5a' });
        ita(k, 8.1, v0 + 0.03, y + 1.55, 1.3, 0.5, 'n', { t: 'g_keiji1', uv: [[0.2, 0], [0.8, 0], [0.8, 1], [0.2, 1]] });
      },
      ushiro: function (k, y, v1) {
        if (SAI) SAI.randoseruTana(k, 1.95, 8.45, v1 - 0.445, v1, y);
        else { bx(k, 1.95, 8.45, v1 - 0.445, v1, y, y + 1.0, { t: { f: 'g_locker', s: 'g_koshi', t: 'g_koshi' }, fit: 'f', c: '#f3e8ff', sita: 0.08 });
        bx(k, 1.93, 8.47, v1 - 0.475, v1, y + 1.0, y + 1.03, { c: '#d6bf96', sita: 0 }); }
        ita(k, 5.0, v1 - 0.03, y + 1.25, 4.7, 0.5, 's', { t: 'g_zukou' });
        ita(k, 3.4, v1 - 0.03, y + 1.9, 1.2, 0.4, 's', { t: 'g_kokuban_ushiro', uv: [[0, 0.45], [1, 0.45], [1, 1], [0, 1]], c: '#fff6e0' });
        ita(k, 6.6, v1 - 0.03, y + 2.4, 3.6, 0.45, 's', { t: 'g_mokuhyou_3b' });
        ita(k, 2.4, v1 - 0.03, y + 2.45, 0.8, 0.45, 's', { t: 'g_kakari', c: '#fff0f4' });
        bx(k, 8.5, 9.1, v1 - 0.45, v1, y, y + 1.0, { t: { f: 'g_juuden', s: 'shiro' }, fit: 'f', c: '#ffffff', sita: 0.1 });
      },
      tsukue: function (k, y, a, b, v1) {
        var Rr = N.rand(909), us = [2.7, 4.0, 5.3, 6.6, 7.9], vs = [a + 2.5, a + 3.55, a + 4.6, a + 5.65, a + 6.7];
        vs.forEach(function (vv, j) { us.forEach(function (uu, i) {
          var ry = (Rr() - 0.5) * 0.08, v = vv + (Rr() - 0.5) * 0.07, u = uu + (Rr() - 0.5) * 0.05, m = Rr();
          tsukue(k, y, u, v, ry, { mono: m, kaban: Rr() < 0.3 });
          isu(k, y, px(u + (Rr() - 0.5) * 0.08), pz(v + 0.34 + Rr() * 0.17), -1, (Rr() - 0.5) * 0.4, '#d6b98a');
        }); });
      }
    });
    var LM = 16;
    try { var zz = N.zairyou(null); LM = zz.U.lP.value.length; zz.op.dispose(); zz.tr.dispose(); zz.add.dispose(); zz.sen.dispose(); } catch (e) { LM = 16; }
    H.lamps2 = [
      { p: H.P(11.5, F2 + 2.8, 20.0), c: '#fff4e2', i: 0.9, r: 15, heya: B.r2, sw: 'rouka3' },
      { p: H.P(11.5, F2 + 2.8, 44.0), c: '#fff4e2', i: 0.9, r: 15, heya: B.r2, sw: 'rouka3' },
      { p: H.P(12.4, F2 + 1.6, 20.0), mado: 'w', r: 16, i: 0.45, heya: B.r2 },
      { p: H.P(12.4, F2 + 1.6, 44.0), mado: 'w', r: 16, i: 0.45, heya: B.r2 },
      { p: H.P(5.3, F2 + 2.8, 12.0), c: '#fff6e8', i: 1.1, r: 9.0, heya: B.kyou2, sw: 'kyou' },
      { p: H.P(1.8, F2 + 1.6, 12.0), mado: 'e', r: 8.5, heya: B.kyou2 },
      { p: H.P(5.3, F2 + 2.8, 20.0), c: '#fff6e8', i: 1.1, r: 9.0, heya: B.kyou2, sw: 'kyou' },
      { p: H.P(1.8, F2 + 1.6, 20.0), mado: 'e', r: 8.5, heya: B.kyou2 },
      { p: H.P(11.6, F2 + 1.2, 62.5), c: '#fff4e2', i: 0.7, r: 9.0, heya: B.kai, sw: 'kai' },
      { p: H.P(13.4, F2 + 2.5, 63.0), mado: 'w', r: 9, i: 0.7, heya: B.kai },
      { p: H.P(11.6, F3 + 2.6, 62.0), c: '#fff4e2', i: 0.9, r: 7.5, heya: B.kai, sw: 'kai' }
    ];
    H.lampsOK = LM >= H.lamps.length + H.lamps2.length;
    if (H.lampsOK) H.lamps2.forEach(function (l) { H.lamps.push(l); });
    N.GAKKOU_AKARI = { jougen: LM, tarinai: !H.lampsOK, futasu: H.lamps2.length };
    H.camList.push(
      ['rouka_2kai', '2階の廊下(窓の光・奥に 開いた防火戸)', 2, [11.6, 10.0, 1.3], [11.8, 40, 1.15], { tate: 60, yoko: 46 }, 'tate'],
      ['kyoushitsu_3nen_ushiro', '3年1組: うしろから黒板(班の机)', 2, [6.9, 15.2, 1.3], [4.9, 8.0, 1.3], { tate: 62, yoko: 54 }, 'ryou'],
      ['kyoushitsu_3nen_mado', '3年2組: 窓ぎわの水槽と 机', 2, [5.5, 23.2, 1.25], [1.6, 19.5, 0.95], { tate: 62, yoko: 54 }, 'ryou'],
      ['kaidan_B', '階段B: 2階の踊り場(見上げる)', 2, [11.4, 65.1, 1.9 + 1.35], [11.4, 60.4, 4.3], { tate: 66, yoko: 54 }, 'tate'],
      ['bouka_to', '廊下の北のはし: 開いた防火戸と 階段Bの広間', 2, [11.5, 49.0, 1.4], [11.6, 60.5, 1.3], { tate: 62, yoko: 50 }, 'tate'],
      ['rouka_2kai_minami', '2階の廊下: 南へ(水飲み場・展示棚)', 2, [11.0, 45.0, 1.4], [12.5, 30.0, 1.1], { tate: 60, yoko: 48 }, 'yoko']
    );
  };
  N.gakkouAtari = function (L, AT) {
    if (PREV_ATARI) PREV_ATARI(L, AT);
    var F2 = L.F(2);
    function kb(u0, u1, v0, v1, f, h) { var y = L.F(f); AT.kabe(L.X((u0 + u1) / 2), L.Z((v0 + v1) / 2), 0, Math.abs(u1 - u0), Math.abs(v1 - v0), y - 0.1, y + h); }
    [3.5, 6.9].forEach(function (u) { [11.0, 13.7].forEach(function (v) { kb(u - 1.0, u + 1.0, v - 0.46, v + 0.46, 2, 0.8); }); });
    kb(6.4, 7.3, 8.9, 9.45, 2, 1.0); kb(1.95, 2.5, 8.8, 9.55, 2, 1.3); kb(1.45, 1.9, 8.6, 15.3, 2, 0.8);
    kb(1.95, 6.55, 15.48, 15.93, 2, 1.0); kb(6.75, 8.85, 15.5, 15.93, 2, 1.15); kb(1.45, 2.0, 15.35, 15.93, 2, 1.8);
    [2.7, 4.0, 5.3, 6.6, 7.9].forEach(function (u) { kb(u - 0.34, u + 0.34, 18.2, 22.95, 2, 0.8); });
    kb(4.2, 5.3, 16.85, 17.4, 2, 1.0); kb(7.65, 7.95, 16.15, 16.8, 2, 0.8); kb(1.45, 1.9, 16.6, 23.3, 2, 0.8);
    kb(1.95, 9.1, 23.48, 23.93, 2, 1.0); kb(1.45, 2.0, 23.35, 23.93, 2, 1.8);
    kb(13.0, 13.75, 36.4, 38.8, 2, 0.85); kb(9.28, 9.75, 35.8, 38.4, 2, 1.8);
    kb(9.28, 9.64, 57.05, 57.5, 1, 0.5);
  };
})();
