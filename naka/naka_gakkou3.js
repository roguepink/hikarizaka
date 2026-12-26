(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka;
  var PREV_ATARI = N.gakkouAtari;
  var BIT = 64;
  N.gakkouAtari = function (L, AT) {
    if (PREV_ATARI) PREV_ATARI(L, AT);
    var F1 = L.F(1);
    function kb(u0, u1, v0, v1, h) { AT.kabe(L.X((u0 + u1) / 2), L.Z((v0 + v1) / 2), 0, Math.abs(u1 - u0), Math.abs(v1 - v0), F1 - 0.1, F1 + h); }
    N.gakkou3Shokuin.forEach(function (q) { kb(q[0], q[1], q[2], q[3], q[4]); });
    N.gakkou3Koucho.forEach(function (q) { kb(q[0], q[1], q[2], q[3], q[4]); });
    N.gakkou3Jimu.forEach(function (q) { kb(q[0], q[1], q[2], q[3], q[4]); });
    N.gakkou3Hoken.forEach(function (q) { kb(q[0], q[1], q[2], q[3], q[4]); });
  };
  N.gakkou3Shokuin = [[2.45, 5.95, 9.6, 11.15, 0.8], [2.45, 5.95, 12.65, 14.2, 0.8],
    [2.0, 8.9, 15.45, 15.93, 1.9],
    [1.5, 2.45, 8.15, 9.0, 1.0],
    [6.9, 7.8, 8.15, 8.55, 1.0]];
  N.gakkou3Koucho = [[2.1, 3.3, 17.2, 18.8, 0.78],
    [4.4, 5.4, 17.9, 19.5, 0.5], [7.4, 8.4, 17.9, 19.5, 0.5], [5.8, 7.0, 18.3, 19.1, 0.45],
    [1.5, 2.2, 16.2, 17.0, 1.8], [3.3, 8.9, 19.55, 19.93, 1.8]];
  N.gakkou3Jimu = [[2.4, 3.3, 20.9, 22.9, 0.75], [4.4, 5.3, 20.9, 22.9, 0.75],
    [1.5, 2.2, 20.2, 21.0, 1.4], [3.3, 8.9, 20.1, 20.5, 1.8], [7.2, 8.6, 23.1, 23.9, 1.0]];
  N.gakkou3Hoken = [[1.5, 3.2, 33.4, 35.6, 0.55], [1.5, 3.2, 37.4, 39.6, 0.55],
    [4.3, 5.3, 40.1, 40.9, 1.9], [6.2, 8.9, 40.4, 40.93, 1.8],
    [3.9, 5.2, 36.1, 37.0, 0.75], [1.5, 1.8, 35.95, 36.4, 1.9],
    [8.3, 9.0, 35.6, 37.2, 0.9]];
  N.gakkouMoyouExtra = function (add, fnt, E) {
    add('g_gyouji', 256, 144, function (g, w, h) {
      E.fill(g, '#fbfaf4', 0, 0, w, h); g.fillStyle = '#3f6f9e'; g.fillRect(0, 0, w, 24);
      g.font = fnt(17, 800); g.fillStyle = '#fbfaf4'; g.textAlign = 'center'; g.fillText('今月の よてい', w / 2, 18);
      g.strokeStyle = 'rgba(70,80,90,0.55)'; g.lineWidth = 1.3;
      for (var i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 24 + i * 20); g.lineTo(w, 24 + i * 20); g.stroke(); }
      g.beginPath(); g.moveTo(52, 24); g.lineTo(52, h); g.stroke();
      var col = ['#e36a5c', '#4f8fc6', '#6aa860', '#f0b532', '#9a6fc0', '#e08a5a'];
      for (var j = 0; j < 6; j++) {
        g.fillStyle = col[j]; g.fillRect(8, 30 + j * 20, 36, 8);
        g.fillStyle = 'rgba(70,80,90,0.5)'; g.fillRect(60, 32 + j * 20, 60 + (j * 37) % 90, 4); g.fillRect(60, 40 + j * 20, 40 + (j * 53) % 80, 3);
      }
    }, 1, true);
    var SHOUJOU3 = [['合唱の部', '金賞'], ['読書感想文の部', '優秀賞'], ['陸上競技の部', '優勝']];
    add('g_shoujou', 128 * 3, 92, function (g, W, h) {
      var w = 128;
      SHOUJOU3.forEach(function (t, k) {
        g.save(); g.translate(k * w, 0);
        E.fill(g, '#fbf4dc', 0, 0, w, h); g.strokeStyle = '#c9a24a'; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8);
        g.lineWidth = 1.5; g.strokeRect(11, 11, w - 22, h - 22);
        N.e.teji(g, '賞状', w / 2, 28, 19, '#3a3226', { font: 'min', align: 'center', kata: 0, yure: 0 });
        N.e.teji(g, t[0], w / 2, 50, 11, '#4a4030', { font: 'min', align: 'center', max: w - 34, kata: 0, yure: 0 });
        N.e.teji(g, t[1], w / 2, 68, 14, '#4a4030', { font: 'min', align: 'center', max: w - 34, kata: 0, yure: 0 });
        g.fillStyle = '#d2453c'; g.beginPath(); g.arc(w - 26, h - 20, 6, 0, 7); g.fill();
        g.restore();
      });
    }, 1, true);
    add('g_shiryoku', 96, 128, function (g, w, h) {
      E.fill(g, '#fbfaf4', 0, 0, w, h); g.strokeStyle = '#2b2f36'; g.lineCap = 'butt';
      var rows = [26, 20, 15, 11, 8, 6];
      for (var r = 0; r < rows.length; r++) {
        var s = rows[r], y = 14 + r * 19, n = r < 2 ? 2 : r < 4 ? 3 : 4;
        for (var c = 0; c < n; c++) {
          var x = w / 2 + (c - (n - 1) / 2) * (s + 10); g.lineWidth = Math.max(1.5, s / 5);
          g.beginPath(); g.arc(x, y, s / 2 - g.lineWidth / 2, 0.4 + ((r + c) % 4) * Math.PI / 2, 0.4 + ((r + c) % 4) * Math.PI / 2 + 5.4); g.stroke();
        }
      }
    }, 1, true);
    add('g_hoken', 128, 180, function (g, w, h) {
      E.fill(g, '#e6f4f0', 0, 0, w, h); g.fillStyle = '#4fb0a8'; g.fillRect(0, 0, w, 30);
      g.font = fnt(17, 800); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.fillText('てを あらおう', w / 2, 22);
      g.fillStyle = '#fbfaf4'; g.beginPath(); g.moveTo(40, 120); g.quadraticCurveTo(26, 70, 52, 62); g.quadraticCurveTo(64, 80, 76, 62); g.quadraticCurveTo(102, 70, 88, 120);
      g.quadraticCurveTo(80, 150, 64, 140); g.quadraticCurveTo(48, 150, 40, 120); g.fill(); g.strokeStyle = '#9ec9c3'; g.lineWidth = 3; g.stroke();
      g.fillStyle = '#9fd0e8'; for (var i = 0; i < 6; i++) { g.beginPath(); g.arc(24 + i * 16, 156 + (i % 2) * 8, 5 + (i % 3), 0, 7); g.fill(); }
    }, 1, true);
  };
  N.gakkou3 = function (H) {
    var L = H.L, B = H.B, J = H.J, R = N.rand(1209);
    var CH = H.CH, DOOR = H.DOOR, F1 = H.F1;
    var px = H.px, pz = H.pz, bx = H.bx, ita = H.ita, yuka = H.yuka, tenjou = H.tenjou, kabe = H.kabe, waku = H.waku, garasu = H.garasu, keikou = H.keikou, hiF = H.hiF, sw = H.sw;
    var uE = H.uE, uRc = H.uRc, k = H.kF1, y = F1;
    function chair(u, v, face, iro) {
      bx(k, u - 0.21, u + 0.21, v - 0.21, v + 0.21, y + 0.42, y + 0.46, { c: iro, sita: 0.1, kage: 0.18 });
      var b = { n: [u - 0.21, u + 0.21, v + 0.18, v + 0.21], s: [u - 0.21, u + 0.21, v - 0.21, v - 0.18], e: [u - 0.21, u - 0.18, v - 0.21, v + 0.21], w: [u + 0.18, u + 0.21, v - 0.21, v + 0.21] }[face];
      bx(k, b[0], b[1], b[2], b[3], y + 0.46, y + 0.86, { c: iro, sita: 0.1 });
      k.tsutsu(px(u), y, pz(v), 0.022, 0.42, { c: '#8d969a', n: 5, sita: 0 });
      bx(k, u - 0.18, u + 0.18, v - 0.18, v + 0.18, y + 0.02, y + 0.05, { c: '#8d969a', sita: 0 });
    }
    function desk(u, v, w, d, o) {
      o = o || {};
      bx(k, u - w / 2, u + w / 2, v - d / 2, v + d / 2, y + 0.7, y + 0.73, { c: o.c || '#d9c49a', t: 'g_tsukue', ts: 0.6, sita: 0.1, kage: 0.22 });
      bx(k, u - w / 2 + 0.03, u - w / 2 + 0.48, v - d / 2 + 0.04, v + d / 2 - 0.04, y, y + 0.7, { c: o.dc || '#a9b0b3', sita: 0.1 });
      bx(k, u + w / 2 - 0.48, u + w / 2 - 0.03, v - d / 2 + 0.04, v + d / 2 - 0.04, y, y + 0.7, { c: o.dc || '#a9b0b3', sita: 0.1 });
      bx(k, u - w / 2 + 0.48, u + w / 2 - 0.48, v - d / 2 + 0.02, v - d / 2 + 0.05, y + 0.3, y + 0.7, { c: o.dc || '#9aa2a6', sita: 0.1 });
    }
    function mono(u, v, n) {
      var t = (n * 7) % 5;
      if (t === 0) { bx(k, u - 0.14, u + 0.14, v - 0.1, v + 0.1, y + 0.73, y + 0.79, { c: '#fbfaf2', sita: 0 }); bx(k, u - 0.12, u + 0.14, v - 0.09, v + 0.11, y + 0.79, y + 0.82, { c: '#f2efe4', sita: 0 }); }
      else if (t === 1) { bx(k, u - 0.04, u + 0.04, v - 0.14, v + 0.14, y + 0.73, y + 0.95, { c: ['#4f8fc6', '#c0506a', '#5f9a50'][n % 3], sita: 0.05 }); bx(k, u + 0.06, u + 0.14, v - 0.12, v + 0.12, y + 0.73, y + 0.9, { c: '#e8e4da', sita: 0.05 }); }
      else if (t === 2) { k.tsutsu(px(u), y + 0.73, pz(v), 0.035, 0.09, { c: ['#e36a5c', '#fbfaf4', '#6aa860'][n % 3], n: 8 }); bx(k, u + 0.1, u + 0.3, v - 0.1, v + 0.1, y + 0.73, y + 0.745, { c: '#f4efe2', sita: 0 }); }
      else if (t === 3) { bx(k, u - 0.16, u + 0.16, v - 0.11, v + 0.11, y + 0.73, y + 0.755, { c: '#b9bec2', sita: 0.05 }); }
    }
    function shelf(u0, u1, v, dir, h, o) {
      o = o || {};
      var d = o.d || 0.45, t0 = dir === 'n' ? v - d : v, t1 = dir === 'n' ? v : v + d, fr = dir === 'n' ? 'f' : 'k';
      var sai = !!(H.SAI && o.t);
      bx(k, u0, u1, t0, t1, y, y + h, (o.t && !sai) ? { t: { f: o.t, k: o.t, s: 'g_koshi', t: 'g_koshi' }, fit: fr, c: o.c || '#ffffff', sita: 0.08, kage: 0.2 } : { c: o.c || '#ffffff', sita: 0.08, kage: 0.2 });
      if (sai) {
        var vf = dir === 'n' ? t0 - 0.004 : t1 + 0.004, sgn = dir === 'n' ? -1 : 1, seg = o.files;
        if (!seg) H.SAI.hondanaMae(k, o.t, u0 + 0.02, u1 - 0.02, vf, y, h, dir === 'n' ? 's' : 'n');
        else { var cur = u0 + 0.02; seg.concat([[u1, u1]]).forEach(function (q, qi) { if (q[0] > cur + 0.05) H.SAI.hondanaMae(k, o.t, cur, q[0], vf, y, h, dir === 'n' ? 's' : 'n'); if (q[1] > q[0]) H.SAI.fileTana(k, q[0], q[1], vf, sgn, y, h, 70 + qi); cur = q[1]; }); }
      }
      bx(k, u0 - 0.02, u1 + 0.02, t0 - 0.02, t1 + 0.02, y + h, y + h + 0.03, { c: '#bfc6c9', sita: 0 });
    }
    function mado(w0, w1, curC) {
      var wy0 = y + 0.85, wy1 = y + 2.7;
      bx(k, 1.2, uE + 0.04, w0, w1, wy0 - 0.04, wy0, { c: '#e8e4da', sita: 0 });
      bx(k, 1.2, uE, w0 - 0.02, w0, wy0, wy1, { c: '#f0ece2', sita: 0 }); bx(k, 1.2, uE, w1, w1 + 0.02, wy0, wy1, { c: '#f0ece2', sita: 0 });
      bx(k, 1.2, uE, w0, w1, wy1, wy1 + 0.02, { c: '#f0ece2', sita: 0 });
      var n = Math.max(1, Math.round((w1 - w0) / 1.85)), sen = [], i; for (i = 1; i < n; i++) sen.push(w0 + (w1 - w0) * i / n);
      waku(k, 'v', 1.33, w0, w1, wy0, wy1, 0.06, { ranma: y + DOOR + 0.02, sen: sen });
      garasu(k, 'v', 1.31, w0, w1, wy0, wy1);
      bx(k, 1.52, 1.56, w0 - 0.1, w1 + 0.1, wy1 + 0.04, wy1 + 0.08, { c: '#d9dcdc', sita: 0 });
      bx(k, 1.5, 1.58, w0 - 0.05, w0 + 0.55, wy0 - 0.08, wy1 + 0.04, { t: 'g_curtain', ts: [0.5, 1.0], c: curC, sita: 0.12 });
      bx(k, 1.5, 1.58, w1 - 0.55, w1 + 0.05, wy0 - 0.08, wy1 + 0.04, { t: 'g_curtain', ts: [0.5, 1.0], c: curC, sita: 0.12 });
    }
    function heyaKihon(c) {
      var a = c.a, b = c.b, v0 = a + 0.075, v1 = b - 0.075, midv = (a + b) / 2, D = c.doors;
      yuka(k, uE, uRc, v0, v1, y, c.floor || 'g_yuka_ki'); tenjou(k, uE, uRc, v0, v1, y + CH);
      kabe(k, 'v', uE, v0, v1, y, y + CH, c.win.map(function (q) { return [q[0], q[1], y + 0.85, y + 2.7]; }));
      c.win.forEach(function (q) { mado(q[0], q[1], c.cur); });
      kabe(k, 'u', v0, uE, uRc, y, y + CH, null);
      kabe(k, 'u', v1, uE, uRc, y, y + CH, null);
      var holes = [], i;
      D.forEach(function (d) { holes.push([d[0], d[1], y, y + DOOR]); });
      var wa = 0, wb = 0, two = D.length > 1;
      if (two) { wa = D[0][1] + 0.25; wb = D[1][0] - 0.25; holes.push([wa, wb, y + 1.0, y + DOOR]); }
      if (!c.noRanma) holes.push([a + 0.4, b - 0.4, y + 2.2, y + 2.75]);
      kabe(k, 'v', uRc, v0, v1, y, y + CH, holes, { koshi: 0.0 });
      D.forEach(function (d) { waku(k, 'v', 9.2, d[0], d[1], y, y + DOOR, 0.2, { c: '#c9a77c' }); });
      if (two) { waku(k, 'v', 9.2, wa, wb, y + 1.0, y + DOOR, 0.2, { c: '#c9a77c', shita: true, sen: [wa + (wb - wa) / 3, wa + (wb - wa) * 2 / 3] }); garasu(k, 'v', 9.2, wa, wb, y + 1.0, y + DOOR); }
      var n3 = Math.max(1, Math.round((b - a - 0.8) / 1.9)), sen2 = []; for (i = 1; i < n3; i++) sen2.push(a + 0.4 + (b - a - 0.8) * i / n3);
      if (!c.noRanma) { waku(k, 'v', 9.2, a + 0.4, b - 0.4, y + 2.2, y + 2.75, 0.2, { c: '#c9a77c', shita: true, sen: sen2 }); garasu(k, 'v', 9.2, a + 0.4, b - 0.4, y + 2.2, y + 2.75); }
      D.forEach(function (d) {
        var toMid = (d[0] + d[1]) / 2 < midv, p0 = toMid ? d[1] + 0.02 : d[0] - 1.1, p1 = toMid ? d[1] + 1.1 : d[0] - 0.02;
        bx(k, 9.07, 9.11, p0, p1, y + 0.01, y + DOOR - 0.02, { t: { s: 'g_to', e: 'g_to', w: 'g_to' }, fit: true, c: '#ffffff', sita: 0.05 });
      });
      var rows = Math.max(1, Math.round((b - a) / 2.6)), us = (c.us || [3.0, 5.4, 7.8]);
      for (i = 0; i < rows; i++) us.forEach(function (u) { keikou(k, u, a + (b - a) * (i + 0.5) / rows, y + CH, 1.2, c.light, 'v'); });
    }
    function kabeKazari(u, v, w, h, yy, dir, tex, uv, col) {
      ita(k, u, v, yy, w, h, dir, { t: tex, uv: uv, c: col || '#ffffff' });
    }
    function spotLight(a, b, hiruAsa) {
      var w0 = a + 0.4, w1 = b - 0.4, q = (w1 - w0) / 2;
      for (var s = 0; s < 2; s++) { var aa = w0 + s * q + 0.08, bb = aa + q - 0.16; hiF(k, 2.9, 5.2, aa + 0.5, bb + 0.8, y + 0.005, '#c48c52', J.asa); hiF(k, 1.5, 2.3, aa + 0.15, bb + 0.25, y + 0.005, '#8a7a60', J.hiru); }
      hiF(k, 8.0, 9.1, b - 1.6, b - 0.5, y + 0.005, '#9a5a30', J.yuugata);
    }
    H.heyaKihon1 = heyaKihon; H.mado1 = mado; H.spot1 = spotLight; H.BIT1 = BIT;
    var prevBit = k.bit;
    k.bit = BIT;
    (function () {
      var a = 8, b = 16, ek = H.akariKaku(k, sw('shokuin')), D = L.doors({ v: [a, b], '戸': null });
      heyaKihon({ a: a, b: b, doors: D, win: [[a + 0.45, 11.7], [12.3, b - 0.45]], cur: '#e9ecd8', light: 'shokuin', floor: 'g_yuka_ki' });
      var islands = [{ v: 10.375 }, { v: 13.425 }], nn = 0;
      islands.forEach(function (isl) {
        [-1, 1].forEach(function (row) {
          for (var i = 0; i < 3; i++) {
            var u = 2.45 + 0.6 + i * 1.17, vv = isl.v + row * 0.39;
            desk(u, vv, 1.15, 0.7, { c: row < 0 ? '#d9c49a' : '#dcc89e' });
            if (H.SAI) { H.SAI.deskDrawer(k, y, u, vv, 1.15, 0.7); H.SAI.deskItems(k, y, u, vv, 1.15, Math.round(31 + nn * 5 + (row < 0 ? 0 : 2) + isl.v * 3)); }
            mono(u - 0.15, vv, nn); mono(u + 0.2, vv + 0.05, nn + 3); nn++;
            chair(u, vv + row * 0.55, row < 0 ? 's' : 'n', (H.SAI ? ['#56697f', '#4d5f72'] : ['#4f6a8a', '#5a7a6a', '#8a5a6a', '#6a6a8a'])[H.SAI ? nn % 2 : nn % 4]);
          }
        });
        bx(k, 2.45, 2.47, isl.v - 0.04, isl.v + 0.04, y + 0.73, y + 0.9, { c: '#c9d1d4', sita: 0 });
        bx(k, 5.93, 5.95, isl.v - 0.04, isl.v + 0.04, y + 0.73, y + 0.9, { c: '#c9d1d4', sita: 0 });
      });
      desk(7.35, 8.4, 0.9, 0.55, { c: '#cdb98f' }); mono(7.3, 8.4, 11); chair(7.35, 8.85, 'n', H.SAI ? '#4d5f72' : '#6a6a8a');
      shelf(2.0, 8.9, 15.925, 'n', 1.9, { t: 'g_hondana', c: '#d8dcd6', d: 0.45, files: [[2.0, 3.6], [5.2, 6.6], [8.0, 8.9]] });
      var v0 = a + 0.075;
      bx(k, 2.5, 5.3, v0, v0 + 0.03, y + 1.0, y + 2.1, { c: '#e6eaea', sita: 0 });
      ita(k, 3.9, v0 + 0.032, y + 1.05, 2.7, 1.0, 'n', { t: 'g_gyouji' });
      ita(k, 6.4, v0 + 0.03, y + 1.15, 0.8, 1.0, 'n', { t: 'g_keiji3', uv: [[0.0, 0], [0.45, 0], [0.45, 1], [0.0, 1]] });
      ita(k, 8.1, v0 + 0.03, y + 1.9, 1.2, 0.4, 'n', { t: 'g_getsu' });
      bx(k, 1.5, 2.4, 8.15, 8.95, y, y + 0.85, { c: '#e9e7e0', sita: 0.12, kage: 0.2 });
      bx(k, 1.48, 2.42, 8.13, 8.97, y + 0.85, y + 0.88, { c: '#cdd3d5', sita: 0 });
      bx(k, 1.6, 2.0, 8.3, 8.8, y + 0.875, y + 0.89, { c: '#98a2a6', sita: 0 });
      k.tsutsu(px(2.2), y + 0.88, pz(8.6), 0.07, 0.26, { c: '#d9e0e2', n: 8 }); bx(k, 2.1, 2.3, 8.45, 8.75, y + 1.5, y + 1.52, { c: '#c7ccce', sita: 0 });
      [8.3, 8.4, 8.5].forEach(function (vv, i) { k.tsutsu(px(1.7), y + 0.88, pz(vv), 0.03, 0.08, { c: ['#e36a5c', '#4f8fc6', '#f0b532'][i], n: 6 }); });
      ita(k, uRc - 0.02, 14.3, y + 1.05, 0.9, 0.675, 'e', { t: 'g_hinan' });
      ita(k, uRc - 0.02, 9.6, y + 1.2, 0.55, 0.7, 'e', { t: 'g_poster_hashiru' });
      spotLight(a, b);
      ek();
    })();
    (function () {
      var a = 16, b = 20, ek = H.akariKaku(k, sw('f1room')), D = L.doors({ v: [a, b], '戸': [[16.5, 17.6]] });
      heyaKihon({ a: a, b: b, doors: D, win: [[a + 0.5, b - 0.5]], cur: '#d9e3d0', light: 'f1room', floor: 'g_carpet', us: [3.2, 6.2] });
      bx(k, 2.1, 3.3, 17.2, 18.8, y + 0.7, y + 0.74, { c: '#8a5a3a', sita: 0.1, kage: 0.22 });
      bx(k, 2.15, 2.7, 17.25, 18.75, y, y + 0.7, { c: '#7a4c30', sita: 0.1 }); bx(k, 2.9, 3.25, 17.25, 18.75, y, y + 0.7, { c: '#7a4c30', sita: 0.1 });
      bx(k, 2.5, 3.0, 17.55, 18.4, y + 0.74, y + 0.76, { c: '#c9d6cf', sita: 0 });
      mono(2.75, 17.8, 3); k.tsutsu(px(2.5), y + 0.74, pz(18.4), 0.03, 0.1, { c: '#3f78b8', n: 6 });
      chair(1.85, 18.0, 'e', '#5a4a3a');
      bx(k, 1.6, 1.64, 17.6, 18.4, y + 0.84, y + 0.88, { c: '#5a4a3a', sita: 0 });
      bx(k, 4.4, 5.4, 17.9, 19.5, y, y + 0.42, { c: '#5a7a8a', sita: 0.1, kage: 0.2 });
      bx(k, 4.4, 4.62, 17.9, 19.5, y + 0.42, y + 0.85, { c: '#4f6e7e', sita: 0.1 });
      bx(k, 4.4, 5.4, 17.9, 18.02, y + 0.42, y + 0.62, { c: '#4f6e7e', sita: 0.1 }); bx(k, 4.4, 5.4, 19.38, 19.5, y + 0.42, y + 0.62, { c: '#4f6e7e', sita: 0.1 });
      bx(k, 7.4, 8.4, 17.9, 19.5, y, y + 0.42, { c: '#5a7a8a', sita: 0.1, kage: 0.2 });
      bx(k, 8.18, 8.4, 17.9, 19.5, y + 0.42, y + 0.85, { c: '#4f6e7e', sita: 0.1 });
      bx(k, 7.4, 8.4, 17.9, 18.02, y + 0.42, y + 0.62, { c: '#4f6e7e', sita: 0.1 }); bx(k, 7.4, 8.4, 19.38, 19.5, y + 0.42, y + 0.62, { c: '#4f6e7e', sita: 0.1 });
      bx(k, 5.8, 7.0, 18.3, 19.1, y + 0.4, y + 0.44, { c: '#c9a77c', sita: 0.1 });
      [[5.85, 18.35], [6.95, 18.35], [5.85, 19.05], [6.95, 19.05]].forEach(function (q) { bx(k, q[0] - 0.03, q[0] + 0.03, q[1] - 0.03, q[1] + 0.03, y, y + 0.4, { c: '#8a6a4a', sita: 0 }); });
      k.tsutsu(px(6.4), y + 0.44, pz(18.7), 0.07, 0.07, { c: '#f4efe2', n: 8 });
      bx(k, 3.3, 8.9, 19.55, 19.925, y, y + 0.9, { c: '#9a6a44', sita: 0.1, kage: 0.2 });
      bx(k, 3.32, 8.88, 19.57, 19.9, y + 0.9, y + 1.8, { c: '#e4f1f6', mat: 'tr', a: 0.25 });
      bx(k, 3.3, 8.9, 19.55, 19.925, y + 1.8, y + 1.86, { c: '#9a6a44', sita: 0 });
      bx(k, 3.32, 8.88, 19.6, 19.9, y + 1.33, y + 1.36, { c: '#d9c08e', sita: 0 });
      [3.9, 4.8, 5.8, 6.9, 7.9].forEach(function (u, i) { k.tsutsu(px(u), y + 0.9 + (i % 2) * 0.43, pz(19.7), 0.05, 0.22, { r2: 0.085, c: '#d9b24c', n: 10 }); });
      var v0 = a + 0.075;
      [3.4, 4.9, 6.4].forEach(function (u, i) { ita(k, u, v0 + 0.03, y + 1.5, 0.95, 0.69, 'n', { t: 'g_shoujou', uv: [[i / 3 + 0.002, 0.002], [(i + 1) / 3 - 0.002, 0.002], [(i + 1) / 3 - 0.002, 0.998], [i / 3 + 0.002, 0.998]] }); bx(k, u - 0.5, u + 0.5, v0, v0 + 0.02, y + 1.46, y + 2.24, { c: '#8a5a3a', sita: 0 }); });
      ita(k, 8.1, v0 + 0.03, y + 1.45, 1.1, 0.8, 'n', { t: 'g_keiji2', uv: [[0, 0], [0.5, 0], [0.5, 1], [0, 1]] });
      if (H.SAI) H.SAI.koucho(k, y);
      k.tsutsu(px(1.8), y, pz(16.45), 0.02, 2.1, { c: '#c9a24a', n: 6 });
      bx(k, 1.62, 1.98, 16.43, 16.47, y + 1.1, y + 1.95, { c: '#d2453c', sita: 0 });
      spotLight(a, b);
      ek();
    })();
    (function () {
      var a = 20, b = 24, ek = H.akariKaku(k, sw('shokuin')), D = L.doors({ v: [a, b], '戸': [[22.4, 23.5]] });
      heyaKihon({ a: a, b: b, doors: D, win: [[a + 0.5, b - 0.5]], cur: '#efe3cf', light: 'shokuin', floor: 'g_yuka_ki', us: [3.2, 6.2] });
      desk(2.85, 21.9, 0.9, 2.0, { c: '#d9c49a' }); mono(2.85, 21.4, 1); mono(2.85, 22.4, 2); chair(3.65, 21.9, 'w', '#6a6a8a');
      desk(4.85, 21.9, 0.9, 2.0, { c: '#d9c49a' }); mono(4.85, 21.3, 4); mono(4.85, 22.5, 6); chair(5.65, 21.9, 'w', '#8a5a6a');
      shelf(3.3, 8.9, 20.1, 's', 1.8, { t: 'g_hondana', c: '#d8dcd6', d: 0.4 });
      bx(k, 1.5, 2.2, 20.2, 21.0, y, y + 1.4, { c: '#3f444a', sita: 0.1, kage: 0.2 });
      bx(k, 1.46, 1.5, 20.45, 20.95, y + 0.7, y + 1.1, { c: '#8d969a', sita: 0 }); k.tsutsu(px(1.44), y + 0.9, pz(20.7), 0.06, 0.02, { c: '#d9b24c', n: 8, ry: 0 });
      bx(k, 7.2, 8.6, 23.1, 23.9, y, y + 0.95, { c: '#d6dadc', sita: 0.1, kage: 0.2 }); bx(k, 7.2, 8.6, 23.1, 23.9, y + 0.95, y + 1.0, { c: '#7f878c', sita: 0 });
      bx(k, 7.25, 8.55, 23.15, 23.45, y + 1.0, y + 1.04, { c: '#b9bec2', sita: 0 });
      var v0 = a + 0.075;
      ita(k, 5.4, v0 + 0.03, y + 1.05, 1.5, 0.8, 'n', { t: 'g_keiji1', uv: [[0.1, 0], [0.8, 0], [0.8, 1], [0.1, 1]] });
      ita(k, 3.4, v0 + 0.03, y + 1.2, 0.8, 0.6, 'n', { t: 'g_getsu', uv: [[0, 0], [1, 0], [1, 1], [0, 1]] });
      ita(k, 8.1, 23.89, y + 1.3, 1.0, 0.8, 's', { t: 'g_dayori' });
      if (H.SAI) { H.SAI.jimu(k, y); H.SAI.deskItems(k, y, 2.85, 21.4, 0.9, 77); H.SAI.deskItems(k, y, 4.85, 22.5, 0.9, 79); }
      spotLight(a, b);
      ek();
    })();
    (function () {
      var a = 33, b = 41, ek = H.akariKaku(k, sw('f1room')), D = L.doors({ v: [a, b], '戸': null });
      heyaKihon({ a: a, b: b, doors: D, win: [[a + 0.45, 36.8], [37.2, b - 0.45]], cur: '#cfe9e0', light: 'f1room', floor: 'g_yuka_tile' });
      [[33.4, 35.6], [37.4, 39.6]].forEach(function (q, i) {
        bx(k, 1.5, 3.2, q[0], q[1], y + 0.28, y + 0.5, { c: '#f4f2ea', sita: 0.1, kage: 0.2 });
        bx(k, 1.55, 3.15, q[0] + 0.05, q[1] - 0.05, y + 0.5, y + 0.54, { c: ['#9fd0c8', '#b9d4e8'][i], sita: 0.1 });
        bx(k, i ? 1.55 : 1.55, 2.0, i ? q[0] + 0.08 : q[0] + 0.08, i ? q[1] - 0.08 : q[1] - 0.08, y + 0.54, y + 0.62, { c: '#fbfaf2', sita: 0 });
        [1.55, 3.12].forEach(function (uu) { [q[0] + 0.03, q[1] - 0.1].forEach(function (vv) { bx(k, uu, uu + 0.05, vv, vv + 0.07, y, y + 0.28, { c: '#8d969a', sita: 0 }); }); });
      });
      bx(k, 1.5, 3.25, 35.65, 35.69, y + 1.95, y + 2.0, { c: '#c9ced0', sita: 0 });
      bx(k, 1.5, 3.25, 35.66, 35.7, y + 0.25, y + 1.95, { t: 'g_curtain', ts: [0.5, 1.0], c: '#b9e0d4', sita: 0.12 });
      bx(k, 1.5, 3.25, 37.31, 37.35, y + 1.95, y + 2.0, { c: '#c9ced0', sita: 0 });
      bx(k, 1.5, 3.25, 37.32, 37.36, y + 0.25, y + 1.95, { t: 'g_curtain', ts: [0.5, 1.0], c: '#b9e0d4', sita: 0.12 });
      desk(4.55, 36.55, 1.3, 0.9, { c: '#e0cfa8' }); chair(5.45, 36.55, 'w', '#6a8a8a'); mono(4.3, 36.4, 2); mono(4.8, 36.7, 1);
      bx(k, 4.7, 4.95, 36.2, 36.32, y + 0.73, y + 0.78, { c: '#e36a5c', sita: 0 });
      if (H.SAI) {
        bx(k, 4.3, 5.3, 40.1, 40.9, y, y + 0.95, { c: '#e8ece9', sita: 0.1, kage: 0.2 });
        bx(k, 4.3, 4.34, 40.1, 40.9, y + 0.95, y + 1.9, { c: '#e8ece9', sita: 0.1 }); bx(k, 5.26, 5.3, 40.1, 40.9, y + 0.95, y + 1.9, { c: '#e8ece9', sita: 0.1 });
        bx(k, 4.34, 5.26, 40.86, 40.9, y + 0.95, y + 1.9, { c: '#dfe4e1', sita: 0.1 }); bx(k, 4.3, 5.3, 40.1, 40.9, y + 1.85, y + 1.9, { c: '#e8ece9', sita: 0.1 });
        bx(k, 4.78, 4.82, 40.09, 40.13, y + 0.95, y + 1.85, { c: '#d0d6d3', sita: 0 });
        bx(k, 4.34, 5.26, 40.07, 40.1, y + 0.93, y + 0.96, { c: '#cdd3d5', sita: 0 });
        bx(k, 4.34, 5.26, 40.07, 40.09, y + 0.96, y + 1.85, { c: '#e4f1f6', mat: 'tr', a: 0.22 });
      } else bx(k, 4.3, 5.3, 40.1, 40.9, y, y + 1.9, { c: '#e8ece9', sita: 0.1, kage: 0.2 });
      bx(k, 4.34, 5.26, 40.12, 40.16, y + 0.95, y + 1.85, { c: '#e4f1f6', mat: 'tr', a: 0.3 });
      [0.45, 0.95, 1.4].forEach(function (hh) { bx(k, 4.34, 5.26, 40.18, 40.86, y + hh, y + hh + 0.02, { c: '#cdd3d5', sita: 0 }); });
      [[4.45, 0.97, '#e3a24a'], [4.62, 0.97, '#4f8fc6'], [4.8, 0.97, '#6aa860'], [5.0, 0.97, '#e36a5c'], [4.5, 1.42, '#9a6fc0'], [4.85, 1.42, '#f0b532']].forEach(function (q) { k.tsutsu(px(q[0]), y + q[1], pz(40.35), 0.03, 0.16, { c: q[2], n: 6 }); });
      shelf(6.2, 8.9, 40.925, 'n', 1.8, { t: 'g_hondana', c: '#d8dcd6', d: 0.4 });
      bx(k, 1.55, 1.75, 36.0, 36.35, y, y + 1.9, { c: '#e8ecee', sita: 0.1 }); bx(k, 1.52, 1.55, 36.05, 36.3, y + 0.1, y + 1.85, { c: '#3a4a5a', sita: 0 });
      bx(k, 8.3, 9.0, 35.6, 37.2, y, y + 0.78, { c: '#e9e7e0', sita: 0.12, kage: 0.2 }); bx(k, 8.28, 9.02, 35.58, 37.22, y + 0.78, y + 0.82, { c: '#cdd3d5', sita: 0 });
      bx(k, 8.4, 8.9, 35.85, 36.95, y + 0.815, y + 0.83, { c: '#98a2a6', sita: 0 }); bx(k, 8.75, 8.85, 36.35, 36.45, y + 0.82, y + 1.0, { c: '#c7ccce' });
      ita(k, uRc - 0.02, 36.4, y + 1.15, 1.2, 0.7, 'e', { c: '#d4ecf5' });
      var v0 = a + 0.075;
      ita(k, 6.2, v0 + 0.03, y + 1.2, 0.55, 0.73, 'n', { t: 'g_shiryoku' });
      ita(k, 7.2, v0 + 0.03, y + 1.1, 0.7, 0.98, 'n', { t: 'g_hoken' });
      ita(k, 4.5, v0 + 0.03, y + 1.15, 1.3, 0.9, 'n', { t: 'g_dayori', uv: [[0, 0.1], [1, 0.1], [1, 0.9], [0, 0.9]] });
      ita(k, 8.3, v0 + 0.03, y + 1.9, 0.7, 0.4, 'n', { t: 'g_getsu', uv: [[0, 0], [0.5, 0], [0.5, 1], [0, 1]] });
      [[33.4, 35.6, 33.45, 34.15], [37.4, 39.6, 37.45, 38.75]].forEach(function (q) {
        bx(k, 3.3, 3.34, q[0], q[1], y + 1.95, y + 2.0, { c: '#c9ced0', sita: 0 });
        bx(k, 3.31, 3.36, q[2], q[3], y + 0.3, y + 1.95, { t: 'g_curtain', ts: [q[3] - q[2] > 1 ? 1.0 : 0.5, 1.0], c: '#b9e0d4', sita: 0.12 });
      });
      bx(k, 1.55, 2.0, 36.0, 36.35, y, y + 0.04, { c: '#d9dde0', sita: 0 });
      bx(k, 2.15, 2.5, 36.45, 36.8, y, y + 0.06, { c: '#e4e6e8', sita: 0.1 });
      bx(k, 2.2, 2.45, 36.46, 36.52, y + 0.06, y + 0.065, { c: '#3a4a5a', sita: 0 });
      bx(k, 5.6, 7.6, 33.15, 33.5, y + 0.38, y + 0.43, { c: '#8fb7b0', sita: 0.1, kage: 0.2 });
      [5.7, 7.5].forEach(function (uu) { bx(k, uu - 0.03, uu + 0.03, 33.2, 33.45, y, y + 0.38, { c: '#8d969a', sita: 0 }); });
      bx(k, 3.5, 4.15, 40.3, 40.9, y, y + 0.85, { c: '#f2f2ee', sita: 0.1, kage: 0.2 });
      bx(k, 3.5, 4.15, 40.28, 40.3, y + 0.55, y + 0.56, { c: '#b8bec2', sita: 0 });
      k.tsutsu(px(8.5), y + 0.83, pz(35.75), 0.035, 0.14, { c: '#7ab8d8', n: 6 });
      bx(k, 1.75, 1.78, 36.1, 36.25, y + 0.1, y + 1.85, { c: '#f2d64a', sita: 0 });
      for (var mt = 0; mt < 18; mt++) bx(k, 1.775, 1.785, 36.1, mt % 5 === 0 ? 36.2 : 36.15, y + 0.15 + mt * 0.1, y + 0.16 + mt * 0.1, { c: '#3a3a3a', sita: 0 });
      bx(k, 1.75, 2.15, 36.12, 36.23, y + 1.32, y + 1.36, { c: '#e8ecee', sita: 0.05 });
      bx(k, 1.7, 1.8, 36.08, 36.27, y + 1.28, y + 1.4, { c: '#c9ced0', sita: 0.05 });
      bx(k, 1.78, 2.0, 36.07, 36.15, y + 0.04, y + 0.045, { c: '#7ab8d8', sita: 0 }); bx(k, 1.78, 2.0, 36.2, 36.28, y + 0.04, y + 0.045, { c: '#7ab8d8', sita: 0 });
      bx(k, 4.45, 4.95, 40.3, 40.62, y + 1.9, y + 2.12, { c: '#f6f6f2', sita: 0.1 });
      bx(k, 4.66, 4.74, 40.28, 40.3, y + 1.94, y + 2.08, { c: '#2f9a5a', sita: 0 }); bx(k, 4.62, 4.78, 40.28, 40.3, y + 1.99, y + 2.03, { c: '#2f9a5a', sita: 0 });
      bx(k, 4.6, 4.8, 40.43, 40.49, y + 2.12, y + 2.16, { c: '#9aa0a4', sita: 0 });
      bx(k, 4.34, 4.6, 40.3, 40.6, y + 0.47, y + 0.65, { c: '#f6f6f2', sita: 0.1 }); bx(k, 4.44, 4.5, 40.28, 40.3, y + 0.5, y + 0.62, { c: '#2f9a5a', sita: 0 }); bx(k, 4.41, 4.53, 40.28, 40.3, y + 0.54, y + 0.58, { c: '#2f9a5a', sita: 0 });
      if (H.SAI) H.SAI.hokenshitsu(k, y);
      spotLight(a, b);
      ek();
    })();
    k.bit = prevBit;
    H.camList.push(
      ['shokuin_ushiro', '職員室: 戸のわきから 机の島', 1, [8.3, 8.9, 1.4], [3.6, 12.6, 1.0], { tate: 62, yoko: 54 }, 'ryou'],
      ['koucho_oukan', '校長室: 応接セットから 校長の机', 1, [8.7, 17.0, 1.45], [3.0, 18.2, 1.0], { tate: 62, yoko: 54 }, 'ryou'],
      ['jimu_ukeduke', '事務室: 戸から 机と書類棚', 1, [8.3, 23.0, 1.4], [3.6, 21.4, 1.1], { tate: 62, yoko: 54 }, 'ryou'],
      ['hoken_bed', '保健室: 戸から ベッドと 先生の机', 1, [8.3, 33.8, 1.4], [2.4, 37.0, 0.9], { tate: 62, yoko: 54 }, 'ryou']
    );
  };
})();
