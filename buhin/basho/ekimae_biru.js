(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  (function () {
    var S = HZ.S, B = S && S.basho && S.basho.ekimae_biru, M = S && S.moji && S.moji['字'];
    if (!B || !M || !B['字']) return;
    Object.keys(B['字']).forEach(function (k) { if (k.charAt(0) !== '_' && !M[k]) M[k] = B['字'][k]; });
  })();
  var KABE = '#dcd8cf', KABE2 = '#cfcac0', WAKU = '#a9b0b4', CHA = '#5a4232', CREAM = '#f3ead2', KIDO = '#d9a521', TETSU = '#5a6066';
  function sun(row) {
    var F = row['床'] || [3.1, 6.5, 9.8];
    return { x0: row.x[0], x1: row.x[1], zN: row.z[0], zS: row.z[1], G: row['地面'] != null ? row['地面'] : 3.0, F1: F[0], F2: F[1], F3: F[2], Y: row['屋上'] || 13.0,
      kai: row['階段'] || { x: [130.5, 135.3], z: [-45.8, -44.6], dan: 19 }, odori: row['おどり場'] || { x: [128.7, 130.5], z: [-45.85, -44.5] },
      to2: row['2階の戸'] || [129.2, 130.1] };
  }
  function hako(W, x0, x1, y0, y1, z0, z1, cl, o) {
    W.box((x0 + x1) / 2, Math.min(y0, y1), (z0 + z1) / 2, Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), cl, o || { kind: 4 });
  }
  function anaKabe(W, axis, c0, c1, a0, a1, y0, y1, ana, cl, o) {
    var cuts = [a0];
    ana = ana.slice().sort(function (p, q) { return p[0] - q[0]; });
    function put(pa, pb, ya, yb) {
      if (pb - pa < 0.01 || yb - ya < 0.01) return;
      if (axis === 'x') hako(W, c0, c1, ya, yb, pa, pb, cl, o); else hako(W, pa, pb, ya, yb, c0, c1, cl, o);
    }
    var cur = a0;
    ana.forEach(function (h) { put(cur, h[0], y0, y1); put(h[0], h[1], y0, h[2]); put(h[0], h[1], h[3], y1); cur = h[1]; });
    put(cur, a1, y0, y1);
  }
  function mojiFit(ctx, id, maxW, maxH, m, kumi) { var a = ctx.mojiTate(id) || 1; ctx.moji(id, Math.min(maxW, maxH * a), m, { kumi: kumi }); }
  function mojiM(p, yaw) { return new THREE.Matrix4().compose(p, new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), yaw), new V3(1, 1, 1)); }
  function biru(ctx, row, lv) {
    var Z = sun(row), W = ctx.waku(0, 0, 0, 0), x0 = Z.x0, x1 = Z.x1, zN = Z.zN, zS = Z.zS, G = Z.G;
    var fx = x1, E2 = Math.PI / 2;
    hako(W, x0, x1, Z.F2 - 0.55, Z.F2 - 0.05, zN, zS, KABE2, { kind: 4 });
    hako(W, x0, x1, Z.F3 - 0.65, Z.F3, zN, zS, KABE2, { kind: 4 });
    hako(W, x0 - 0.05, x1 + 0.05, Z.Y - 0.1, Z.Y + 0.05, zN - 0.05, zS + 0.05, '#bdb8ae', { kind: 5 });
    [[x0 - 0.05, x1 + 0.05, zN - 0.05, zN + 0.12], [x0 - 0.05, x1 + 0.05, zS - 0.12, zS + 0.05], [x0 - 0.05, x0 + 0.12, zN, zS], [x1 - 0.12, x1 + 0.05, zN, zS]].forEach(function (p) { hako(W, p[0], p[1], Z.Y, Z.Y + 0.7, p[2], p[3], KABE, { kind: 4 }); });
    hako(W, x0 - 0.08, x1 + 0.08, Z.Y + 0.7, Z.Y + 0.76, zN - 0.08, zS + 0.08, '#9a9690', { kind: 4 });
    hako(W, fx - 0.15, fx + 0.04, Z.F1 - 0.1, Z.F2 - 0.55, zN, zN + 0.22, CHA, { kind: 4 });
    hako(W, fx - 0.15, fx + 0.04, Z.F1 - 0.1, Z.F2 - 0.55, zS - 0.2, zS, CHA, { kind: 4 });
    var gy0 = Z.F1 + 0.05, gy1 = Z.F1 + 2.5;
    hako(W, fx - 0.12, fx + 0.02, Z.F1 - 0.1, gy0, zN, zS, CHA, { kind: 8 });
    hako(W, fx - 0.12, fx + 0.02, gy1, gy1 + 0.12, zN, zS, CHA, { kind: 8 });
    var tz = [zS - 0.2, zS - 0.95, zS - 1.1, zS - 2.9, zS - 3.05];
    for (var zz = zS - 3.05 - 2.13; zz > zN + 0.25; zz -= 2.13) tz.push(zz);
    tz.forEach(function (z) { hako(W, fx - 0.12, fx + 0.02, gy0, gy1, z - 0.04, z + 0.04, CHA, { kind: 8 }); });
    [[zS - 1.1, zS - 1.95], [zS - 2.05, zS - 2.9]].forEach(function (d, i) {
      var za = i ? d[1] + 0.02 : d[0] - 0.02, zb = i ? d[1] + 0.86 : d[0] - 0.86;
      hako(W, fx - 0.2, fx - 0.16, gy0, gy1 - 0.1, Math.min(za, zb), Math.max(za, zb), '#c9ced2', { kind: 8, mat: 'usui' });
    });
    hako(W, fx + 0.02, fx + 0.12, gy1 - 0.02, gy1 + 0.1, zS - 2.3, zS - 1.7, '#3a3e42', { kind: 8 });
    [zS - 4.2, zS - 7.7, zS - 11.3, zS - 14.1].forEach(function (z, i) { hako(W, fx - 0.07, fx - 0.06, gy0 + 0.3 + i * 0.1, gy1 - 0.4, z, z - 0.07, '#ffffff', { kind: 9, mat: 'usui' }); });
    [[zS - 3.4, '#d9a521'], [zS - 3.95, '#f4efe0']].forEach(function (p) { hako(W, fx - 0.065, fx - 0.06, Z.F1 + 1.0, Z.F1 + 1.55, p[0], p[0] - 0.42, p[1], { kind: 9 }); });
    var ky0 = gy1 + 0.12, ky1 = Z.F2 - 0.1;
    hako(W, fx - 0.05, fx + 0.28, ky0, ky1, zN, zS, CREAM, { kind: 8 });
    hako(W, fx + 0.28, fx + 0.3, ky1 - 0.09, ky1, zN, zS, KIDO, { kind: 8 });
    hako(W, fx + 0.28, fx + 0.3, ky0, ky0 + 0.08, zN, zS, CHA, { kind: 8 });
    var kc = (ky0 + ky1) / 2;
    mojiFit(ctx, 'moji:cv_mei', 5.6, (ky1 - ky0) * 0.82, mojiM(new V3(fx + 0.305, kc + 0.02, (zN + zS) / 2 + 1.0), E2), 3);
    W.geo(T.cyl16, fx + 0.31, kc - 0.24, (zN + zS) / 2 + 4.0, 0.5, 0.02, 0.5, KIDO, { kind: 8, rz: -E2 });
    W.geo(T.cyl16, fx + 0.33, kc - 0.16, (zN + zS) / 2 + 4.0, 0.26, 0.02, 0.34, CHA, { kind: 8, rz: -E2 });
    var w2 = [[zS - 3.4, zS - 0.6, Z.F2 + 0.9, Z.F2 + 2.2], [zS - 10.4, zS - 4.6, Z.F2 + 0.85, Z.F2 + 2.25], [zS - 15.4, zS - 11.6, Z.F2 + 0.85, Z.F2 + 2.25]];
    anaKabe(W, 'x', fx - 0.15, fx, zN, zS, Z.F2 - 0.05, Z.F3 - 0.65, w2, KABE, { kind: 4 });
    var w3 = w2.map(function (w) { return [w[0], w[1], w[2] + Z.F3 - Z.F2 + 0.05, w[3] + Z.F3 - Z.F2]; });
    anaKabe(W, 'x', fx - 0.15, fx, zN, zS, Z.F3 - 0.65, Z.Y - 0.1, w3, KABE, { kind: 4 });
    w2.concat(w3).forEach(function (w, i) {
      hako(W, fx - 0.1, fx + 0.03, w[2] - 0.05, w[2], w[0], w[1], WAKU, { kind: 8 }); hako(W, fx - 0.1, fx + 0.03, w[3], w[3] + 0.04, w[0], w[1], WAKU, { kind: 8 });
      for (var z = w[0]; z <= w[1] + 0.01; z += (w[1] - w[0]) / Math.max(1, Math.round((w[1] - w[0]) / 1.5))) hako(W, fx - 0.1, fx + 0.02, w[2], w[3], z - 0.025, z + 0.025, WAKU, { kind: 8 });
      if (i >= 3) {
        hako(W, fx - 0.13, fx - 0.12, w[2], w[3], w[0], w[1], '#e6e6e0', { kind: 9 });
        for (var yb = w[2] + 0.1; yb < w[3]; yb += 0.12) hako(W, fx - 0.118, fx - 0.112, yb, yb + 0.012, w[0], w[1], '#c8c8c2', { kind: 9 });
      } else hako(W, fx - 0.06, fx - 0.05, w[2] + 0.2, w[3] - 0.25, (w[0] + w[1]) / 2 - 0.5, (w[0] + w[1]) / 2 - 0.56, '#ffffff', { kind: 9, mat: 'usui' });
    });
    var jk0 = Z.F2 + 0.1, jk1 = Z.F2 + 0.75;
    hako(W, fx, fx + 0.1, jk0, jk1, zS - 15.2, zS - 0.8, '#24427a', { kind: 8 });
    mojiFit(ctx, 'moji:juku_kanban', 12.0, (jk1 - jk0) * 0.9, mojiM(new V3(fx + 0.105, (jk0 + jk1) / 2, zS - 8.0), E2), 3);
    var sy0 = Z.F2 + 0.3, sy1 = Z.F3 + 0.9, sx0 = fx + 0.15, sx1 = fx + 0.85, sz = zS - 0.3;
    hako(W, sx0 - 0.15, sx0, sy0 + 0.2, sy0 + 0.3, sz - 0.04, sz + 0.04, TETSU, { kind: 8 }); hako(W, sx0 - 0.15, sx0, sy1 - 0.3, sy1 - 0.2, sz - 0.04, sz + 0.04, TETSU, { kind: 8 });
    hako(W, sx0, sx1, sy0, sy1, sz - 0.08, sz + 0.08, '#f6f4ee', { kind: 8 });
    [1, -1].forEach(function (s) { mojiFit(ctx, 'moji:juku_sode', (sx1 - sx0) * 0.86, (sy1 - sy0) * 0.94, mojiM(new V3((sx0 + sx1) / 2, (sy0 + sy1) / 2, sz + s * 0.085), s > 0 ? 0 : Math.PI), 3); });
    hako(W, x0, x1, G - 0.1, Z.Y, zN - 0.15, zN, KABE, { kind: 4 });
    hako(W, x0 - 0.15, x0, G - 0.1, Z.Y, zN - 0.15, zS + 0.15, KABE, { kind: 4 });
    anaKabe(W, 'z', zS, zS + 0.15, x0, x1, G - 0.1, Z.Y, [[Z.to2[0], Z.to2[1], Z.F2, Z.F2 + 2.05]], KABE, { kind: 4 });
    hako(W, Z.to2[0] - 0.06, Z.to2[1] + 0.06, Z.F2 + 2.05, Z.F2 + 2.12, zS + 0.15, zS + 0.19, WAKU, { kind: 8 });
    [Z.to2[0] - 0.03, Z.to2[1] + 0.03].forEach(function (x) { hako(W, x - 0.03, x + 0.03, Z.F2, Z.F2 + 2.1, zS + 0.15, zS + 0.19, WAKU, { kind: 8 }); });
    hako(W, Z.to2[0] - 0.3, Z.to2[1] + 0.3, Z.F2 + 2.3, Z.F2 + 2.36, zS + 0.15, zS + 0.75, '#c8c8c2', { kind: 5 });
    if (lv === 'A') { var lp = W.pt((Z.to2[0] + Z.to2[1]) / 2, Z.F2 + 2.25, zS + 0.25); hako(W, lp.x - 0.1, lp.x + 0.1, Z.F2 + 2.2, Z.F2 + 2.3, zS + 0.15, zS + 0.27, '#fff4d8', { kind: 8 }); ctx.glow(lp, 0.6, '#ffe8c0', 3); }
    hako(W, x0 + 0.4, x0 + 0.5, G, Z.Y, zN - 0.27, zN - 0.17, '#8a8e92', { kind: 8 });
    mojiFit(ctx, 'moji:juku_fuda', 0.5, 0.32, mojiM(new V3(Z.to2[1] + 0.45, Z.F2 + 1.45, zS + 0.16), 0), 0);
    if (lv === 'A') [[x0 + 1.2, zN + 2.0], [x0 + 1.2, zN + 3.2], [x0 + 1.2, zS - 3.0]].forEach(function (p) { hako(W, p[0] - 0.45, p[0] + 0.45, Z.Y + 0.05, Z.Y + 0.75, p[1] - 0.3, p[1] + 0.3, '#e2e2dc', { kind: 8 }); W.geo(T.cyl16, p[0] + 0.46, Z.Y + 0.4, p[1], 0.44, 0.02, 0.44, '#3a3e42', { kind: 8, rz: -E2 }); });
    hako(W, fx, fx + 0.9, G - 0.15, Z.F1 - 0.02, zN, zS, '#c4beb2', { kind: 2 });
    [['#6a8a5a', 0], ['#3a6aa8', 1], ['#a8a49c', 2]].forEach(function (b) {
      var z0 = zS - 3.35 - b[1] * 0.46;
      hako(W, fx + 0.12, fx + 0.55, Z.F1 - 0.02, Z.F1 + 0.95, z0 - 0.42, z0, '#e8e4da', { kind: 8 });
      hako(W, fx + 0.55, fx + 0.56, Z.F1 + 0.55, Z.F1 + 0.8, z0 - 0.34, z0 - 0.08, b[0], { kind: 8 });
      hako(W, fx + 0.12, fx + 0.55, Z.F1 + 0.95, Z.F1 + 1.0, z0 - 0.42, z0, b[0], { kind: 8 });
    });
    W.geo(T.cyl8, fx + 0.35, Z.F1 - 0.02, zS - 0.55, 0.3, 0.5, 0.3, '#8a9094', { kind: 8 });
    var K = Z.kai, n = K.dan, kz0 = K.z[0], kz1 = K.z[1], xb = K.x[1], xt = K.x[0], rise = (Z.F2 - G) / n, run = (xb - xt) / n;
    for (var s = 0; s < n; s++) {
      var xa = xb - s * run, yy = G + (s + 1) * rise;
      hako(W, xa - run - 0.02, xa, yy - 0.04, yy, kz0 + 0.04, kz1 - 0.04, TETSU, { kind: 3 });
      if (lv === 'A') hako(W, xa - 0.025, xa, yy - rise + 0.02, yy - 0.04, kz0 + 0.06, kz1 - 0.06, '#6a7076', { kind: 3 });
    }
    [kz0 + 0.03, kz1 - 0.03].forEach(function (z) {
      ctx.bou(new V3(xb + 0.05, G, z), new V3(xt, Z.F2 - 0.06, z), 0.12, TETSU, { kind: 3 });
    });
    var hz = kz1 + 0.02;
    ctx.bou(new V3(xb, G + 0.95, hz), new V3(xt, Z.F2 + 0.95, hz), 0.045, '#8a9096', { kind: 8 });
    for (var pp = 0; pp <= 4; pp++) { var px = xb - (xb - xt) * pp / 4, py = G + (Z.F2 - G) * pp / 4; ctx.bou(new V3(px, py, hz), new V3(px, py + 0.95, hz), 0.035, '#8a9096', { kind: 8 }); }
    ctx.bou(new V3(xb, G + 0.95, kz0 + 0.12), new V3(xt, Z.F2 + 0.95, kz0 + 0.12), 0.04, '#8a9096', { kind: 8 });
    var O = Z.odori;
    hako(W, O.x[0], O.x[1], Z.F2 - 0.14, Z.F2, O.z[0], O.z[1], TETSU, { kind: 3 });
    [[O.x[0] + 0.08, O.z[1] - 0.08], [O.x[1] - 0.08, O.z[1] - 0.08], [(xb + xt) / 2, kz1 - 0.08]].forEach(function (p, i) { var top = i < 2 ? Z.F2 - 0.14 : G + (Z.F2 - G) / 2 - 0.1; hako(W, p[0] - 0.06, p[0] + 0.06, G, top, p[1] - 0.06, p[1] + 0.06, TETSU, { kind: 8 }); });
    [[O.x[0], O.x[1], O.z[1] - 0.03, O.z[1]], [O.x[0], O.x[0] + 0.03, O.z[0], O.z[1]]].forEach(function (p) {
      hako(W, p[0], p[1], Z.F2 + 0.95, Z.F2 + 1.0, p[2], p[3], '#8a9096', { kind: 8 });
      hako(W, p[0], p[1], Z.F2 + 0.02, Z.F2 + 0.12, p[2], p[3], '#8a9096', { kind: 8 });
      if (lv === 'A') { var L = Math.max(p[1] - p[0], p[3] - p[2]), m = Math.round(L / 0.12); for (var q = 0; q <= m; q++) { var t = q / m; hako(W, p[0] + (p[1] - p[0] > 0.1 ? (p[1] - p[0]) * t : 0), p[0] + (p[1] - p[0] > 0.1 ? (p[1] - p[0]) * t : 0) + 0.02, Z.F2, Z.F2 + 0.96, p[2] + (p[3] - p[2] > 0.1 ? (p[3] - p[2]) * t : 0), p[2] + (p[3] - p[2] > 0.1 ? (p[3] - p[2]) * t : 0) + 0.02, '#8a9096', { kind: 8 }); } }
    });
    hako(W, xb + 0.2, xb + 0.24, G, G + 1.5, kz1 + 0.1, kz1 + 0.14, TETSU, { kind: 8 });
    hako(W, xb + 0.24, xb + 0.27, G + 1.0, G + 1.48, kz1 - 0.2, kz1 + 0.44, '#24427a', { kind: 8 });
    mojiFit(ctx, 'moji:juku_annai', 0.6, 0.44, mojiM(new V3(xb + 0.275, G + 1.24, kz1 + 0.12), E2), 0);
    var P = row['駐輪場の面'];
    if (P) hako(W, P[0][0], P[0][1], G - 0.1, G + 0.02, P[1][0], P[1][1], '#8e8d88', { kind: 2 });
  }
  BU.touroku('駅前のビル', {
    setsumei: '駅前の3階のビル(1階 コンビニ・2階 塾・3階 事務所)。"x"・"z"(範囲)・"地面"・"床": [1階, 2階, 3階]・"屋上"・"階段"・"おどり場"・"2階の戸"・"駐輪場の面"',
    A: function (ctx, row) { biru(ctx, row, 'A'); },
    B: function (ctx, row) { biru(ctx, row, 'B'); },
    C: function (ctx, row) {
      var Z = sun(row), W = ctx.waku(0, 0, 0, 0);
      hako(W, Z.x0, Z.x1, Z.G, Z.Y + 0.7, Z.zN, Z.zS, KABE, { kind: 4 });
      hako(W, Z.x1, Z.x1 + 0.3, Z.F1 + 2.6, Z.F2 - 0.1, Z.zN, Z.zS, CREAM, { kind: 8 });
      hako(W, Z.x1, Z.x1 + 0.02, Z.F1, Z.F1 + 2.5, Z.zN + 0.2, Z.zS - 0.2, '#7a8c96', { kind: 9 });
    },
    atari: function (row, AT) {
      var Z = sun(row), K = Z.kai, O = Z.odori, kc = (K.z[0] + K.z[1]) / 2, fx = Z.x1;
      AT.yuka(fx + 0.45, (Z.zN + Z.zS) / 2, 0, 0.9, Z.zS - Z.zN, Z.F1 - 0.02, 0.3);
      AT.kaidan([K.x[1], kc, Z.G], [K.x[0], kc, Z.F2], K.z[1] - K.z[0], K.dan, Z.G - 0.2);
      AT.yuka((O.x[0] + O.x[1]) / 2, (Z.zS - 0.08 + O.z[1]) / 2, 0, O.x[1] - O.x[0], O.z[1] - Z.zS + 0.08, Z.F2, 0.3);
      AT.kabe((K.x[0] + K.x[1]) / 2, K.z[1] + 0.03, 0, K.x[1] - K.x[0], 0.06, Z.G, Z.F2 + 1.0);
      AT.kabe((O.x[0] + O.x[1]) / 2, O.z[1] - 0.02, 0, O.x[1] - O.x[0], 0.06, Z.F2, Z.F2 + 1.0);
      AT.kabe(O.x[0] + 0.02, (O.z[0] + O.z[1]) / 2, 0, 0.06, O.z[1] - O.z[0], Z.F2, Z.F2 + 1.0);
      AT.kabe(fx + 0.34, Z.zS - 4.05, 0, 0.45, 1.4, Z.F1 - 0.1, Z.F1 + 1.0);
      AT.hashira(fx + 0.35, Z.zS - 0.55, 0.16, Z.F1 - 0.1, Z.F1 + 0.5);
      AT.hashira(K.x[1] + 0.22, K.z[1] + 0.12, 0.05, Z.G - 0.1, Z.G + 1.5);
    }
  });
})();
