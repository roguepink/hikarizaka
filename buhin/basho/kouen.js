(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3, PI = Math.PI;
  (function () {
    var S = HZ.S, B = S && S.basho && S.basho.kouen, M = S && S.moji && S.moji['字'];
    if (!B || !M || !B['字']) return;
    Object.keys(B['字']).forEach(function (k) { if (k.charAt(0) !== '_' && !M[k]) M[k] = B['字'][k]; });
  })();
  var C = { tsuchi: '#cdb995', tsuchi2: '#c2ad88', fuchi: '#b9b3a6', saku: '#5f7d74', hashira: '#7b8f86', suna: '#e3d3ad', kusa: '#7fa25a', kusa2: '#6d9450' };
  function Y(x, z) { return HZ.chikei.H(x, z) + 0.06; }
  function buranko(ctx, q) {
    var y = Y(q.x, q.z), W = ctx.waku(q.x, y, q.z, BU.muki(q['向き'] || 0)), L = 3.4, H = 2.5, fr = '#3f6f9a';
    [-1, 1].forEach(function (s) {
      ctx.bou(W.pt(s * L / 2, 0, -0.9), W.pt(s * L / 2, H, 0), 0.09, fr, { kind: 8 });
      ctx.bou(W.pt(s * L / 2, 0, 0.9), W.pt(s * L / 2, H, 0), 0.09, fr, { kind: 8 });
    });
    ctx.bou(W.pt(-L / 2 - 0.05, H, 0), W.pt(L / 2 + 0.05, H, 0), 0.1, fr, { kind: 8 });
    [-0.8, 0.8].forEach(function (u, i) {
      [-0.22, 0.22].forEach(function (d) { ctx.bou(W.pt(u + d, H, 0), W.pt(u + d, 0.42, 0), 0.02, '#8d969c', { kind: 8 }); });
      W.box(u, 0.38, 0, 0.5, 0.05, 0.22, i ? '#e7a33a' : '#d9573e', { kind: 8 });
      W.box(u, 0.0, 0, 0.9, 0.02, 1.6, '#9c8a6c', { kind: 2 });
    });
    var fx = L / 2 + 0.6, fz = 2.0;
    [[-fx, -fz, fx, -fz], [-fx, fz, fx, fz], [-fx, -fz, -fx, fz], [fx, -fz, fx, fz]].forEach(function (s, k) {
      if (k === 1) {
        [[-fx, -0.6], [0.6, fx]].forEach(function (p) { ctx.bou(W.pt(p[0], 0.6, fz), W.pt(p[1], 0.6, fz), 0.06, '#e2c24a', { kind: 8 }); });
      } else ctx.bou(W.pt(s[0], 0.6, s[1]), W.pt(s[2], 0.6, s[3]), 0.06, '#e2c24a', { kind: 8 });
    });
    [[-fx, -fz], [fx, -fz], [-fx, fz], [fx, fz], [-0.6, fz], [0.6, fz], [0, -fz]].forEach(function (p) { W.geo(T.cyl8, p[0], 0, p[1], 0.07, 0.62, 0.07, '#e2c24a', { kind: 8 }); });
  }
  function fukugou(ctx, q) {
    var y = Y(q.x, q.z), W = ctx.waku(q.x, y, q.z, BU.muki(q['向き'] || 0)), P = 1.5, s = 1.7, col = '#4f7f6a', yane = '#e07a3e';
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (c) { W.geo(T.cyl8, c[0] * s / 2, 0, c[1] * s / 2, 0.12, 3.2, 0.12, col, { kind: 8 }); });
    W.box(0, P - 0.08, 0, s + 0.1, 0.08, s + 0.1, '#b48a5e', { kind: 8, moyou: '板張り' });
    W.box(0, P - 0.16, 0, s + 0.16, 0.08, s + 0.16, '#3d6656', { kind: 8 });
    W.box(0, P, -s / 2, s, 0.9, 0.05, '#f0c04a', { kind: 8 });
    W.box(-s / 2, P, 0, 0.05, 0.9, s, '#7fb3d4', { kind: 8 });
    [-0.5, 0.5].forEach(function (u) { W.geo(T.cyl8, u, P + 0.25, -s / 2 - 0.01, 0.32, 0.02, 0.32, '#e9e3d0', { kind: 8, rx: PI / 2 }); });
    W.yane('寄棟', 0, 3.2, 0, s + 0.5, s + 0.5, 0.75, yane, { noki: 0.0 });
    for (var k = 0; k < 5; k++) { var u = s / 2 + 0.3 + k * 0.3, hh = P - (k + 1) * P / 6; W.box(u, hh, 0, 0.3, 0.06, 0.8, '#b48a5e', { kind: 3 }); }
    [-0.42, 0.42].forEach(function (v) { ctx.bou(W.pt(s / 2, P + 0.8, v), W.pt(s / 2 + 1.7, 0.75, v), 0.05, col, { kind: 8 }); ctx.bou(W.pt(s / 2 + 1.7, 0, v), W.pt(s / 2 + 1.7, 0.8, v), 0.05, col, { kind: 8 }); });
    var a = W.pt(0, P - 0.02, s / 2), b = W.pt(0, 0.35, s / 2 + 2.6), m = new THREE.Matrix4(), d = new V3().subVectors(b, a), L = d.length();
    var q2 = new THREE.Quaternion().setFromUnitVectors(new V3(0, 0, 1), d.clone().normalize());
    m.compose(a.clone().add(b).multiplyScalar(0.5), q2, new V3(0.62, 0.05, L));
    ctx.K.add(T.box, m, HZ.col('#f2d24a'), { kind: 8 });
    [-0.33, 0.33].forEach(function (o) { var aa = W.pt(o, P + 0.2, s / 2), bb = W.pt(o, 0.55, s / 2 + 2.6); ctx.bou(aa, bb, 0.07, '#e8b83a', { kind: 8 }); });
    W.box(0, 0.3, s / 2 + 2.9, 0.62, 0.05, 0.6, '#f2d24a', { kind: 8 });
    W.box(0, 0.0, s / 2 + 3.0, 0.7, 0.3, 0.5, '#3d6656', { kind: 8 });
    W.box(0, 0.0, s / 2 + 3.6, 1.4, 0.02, 1.4, '#a9967a', { kind: 2 });
    for (var j = 0; j < 4; j++) { ctx.bou(W.pt(-s / 2 - 1.1, 0, -0.6 + j * 0.4), W.pt(-s / 2, P, -0.6 + j * 0.4), 0.03, '#c9b48a', { kind: 8 }); }
    for (var h = 1; h < 4; h++) { var t = h / 4; ctx.bou(W.pt(-s / 2 - 1.1 * (1 - t), P * t, -0.65), W.pt(-s / 2 - 1.1 * (1 - t), P * t, 0.65), 0.03, '#c9b48a', { kind: 8 }); }
  }
  function spring(ctx, q, i) {
    var y = Y(q.x, q.z), W = ctx.waku(q.x, y, q.z, BU.muki(q['向き'] || 0)), c = q['色'] || (i ? '#7cc0a8' : '#f09a6c');
    W.geo(T.cyl8, 0, 0, 0, 0.6, 0.06, 0.6, '#9a9890', { kind: 8 });
    for (var k = 0; k < 5; k++) W.geo(T.cyl8, 0, 0.06 + k * 0.08, 0, 0.26, 0.04, 0.26, '#d9452b', { kind: 8 });
    W.geo(T.ball, 0, 0.62, 0, 0.42, 0.34, 0.78, c, { kind: 8 });
    W.geo(T.ball, 0, 0.92, 0.32, 0.32, 0.32, 0.32, c, { kind: 8 });
    W.box(0, 0.75, 0.02, 0.3, 0.03, 0.26, '#f4efe2', { kind: 8 });
    ctx.bou(W.pt(-0.16, 0.9, 0.18), W.pt(0.16, 0.9, 0.18), 0.04, '#e2c24a', { kind: 8 });
  }
  function bench(ctx, q) {
    var y = Y(q.x, q.z), W = ctx.waku(q.x, y, q.z, BU.muki(q['向き'] || 0)), L = q['長さ'] || 1.8;
    [-L / 2 + 0.2, L / 2 - 0.2].forEach(function (u) { W.box(u, 0, 0, 0.08, 0.42, 0.42, '#55605f', { kind: 8 }); W.box(u, 0.42, -0.2, 0.08, 0.42, 0.05, '#55605f', { kind: 8 }); });
    for (var k = 0; k < 3; k++) W.box(0, 0.42, -0.14 + k * 0.14, L, 0.035, 0.12, HZ.yuragi('#b07a4a', k * 0.3, 0.04), { kind: 8, moyou: '板張り' });
    for (var j = 0; j < 2; j++) W.box(0, 0.56 + j * 0.16, -0.22, L, 0.11, 0.03, '#a8744a', { kind: 8, moyou: '板張り' });
  }
  BU.touroku('住宅街の公園', {
    setsumei: '住宅街の小さな公園(土の地面・フェンス・遊具・ベンチ・水飲み場・植えこみ・公園灯・名前の札)',
    B: function (ctx, row) {
      var X = row.x, Z = row.z, cx = (X[0] + X[1]) / 2, cz = (Z[0] + Z[1]) / 2, Wd = X[1] - X[0], Dp = Z[1] - Z[0];
      var y0 = HZ.chikei.H(cx, cz), W = ctx.waku(cx, y0, cz, 0), R = BU.rnd(row);
      W.box(0, 0, 0, Wd - 0.2, 0.06, Dp - 0.2, C.tsuchi, { kind: 0, moyou: 'モルタル' });
      [[0, -Dp / 2 + 0.06, Wd, 0.12], [0, Dp / 2 - 0.06, Wd, 0.12]].forEach(function (q) { W.box(q[0], 0, q[1], q[2], 0.12, q[3], C.fuchi, { kind: 2 }); });
      [[-Wd / 2 + 0.06, 0], [Wd / 2 - 0.06, 0]].forEach(function (q) { W.box(q[0], 0, q[1], 0.12, 0.12, Dp, C.fuchi, { kind: 2 }); });
      for (var i = 0; i < 9; i++) {
        var mx = (R() - 0.5) * (Wd - 2), mz = (R() - 0.5) * (Dp - 2), r = 0.8 + R() * 1.4;
        W.geo(T.cyl16, mx, 0.062, mz, r * 2, 0.003, r * 1.6, HZ.yuragi(i % 3 ? C.tsuchi2 : (HZ.S && HZ.S.fuyu ? '#b7ab88' : '#a9b27a'), i * 0.3, 0.03), { kind: 0, mat: 'usui', tane: 0 });
      }
      var IR = row['入口'] || [];
      function aku(hen, t) { for (var k = 0; k < IR.length; k++) if (IR[k]['辺'] === hen && t > IR[k]['から'] && t < IR[k]['まで']) return true; return false; }
      [['南', 'x', Z[1] - 0.15], ['北', 'x', Z[0] + 0.15], ['西', 'z', X[0] + 0.15], ['東', 'z', X[1] - 0.15]].forEach(function (h) {
        var a0 = h[1] === 'x' ? X[0] : Z[0], a1 = h[1] === 'x' ? X[1] : Z[1], st = 2.0;
        for (var t = a0; t < a1 - 0.01; t += st) {
          var t1 = Math.min(a1, t + st), tm = (t + t1) / 2; if (aku(h[0], tm)) continue;
          var px = h[1] === 'x' ? tm : h[2], pz = h[1] === 'x' ? h[2] : tm, yy = HZ.chikei.H(px, pz) + 0.12;
          var Wf = ctx.waku(px, yy, pz, h[1] === 'x' ? 0 : PI / 2);
          ctx.K.add(T.plane, Wf.mat(0, 0.6, 0, t1 - t, 1.1, 1), HZ.col(C.saku), { mat: 'ami', kind: 8 });
          Wf.box(0, 1.15, 0, t1 - t, 0.04, 0.04, C.hashira, { kind: 8 });
          Wf.geo(T.cyl8, -(t1 - t) / 2, 0, 0, 0.06, 1.2, 0.06, C.hashira, { kind: 8 });
        }
      });
      (row['植えこみ'] || []).forEach(function (q, k) {
        var ux = (q[0] + q[1]) / 2, uz = (q[2] + q[3]) / 2, Wu = ctx.waku(ux, Y(ux, uz), uz, 0), w = q[1] - q[0], d = q[3] - q[2];
        Wu.box(0, 0, 0, w, 0.18, d, '#8f7a5a', { kind: 0 });
        var n = Math.max(2, Math.round(Math.max(w, d) / 0.9));
        for (var j = 0; j < n; j++) { var t = (j + 0.5) / n - 0.5; Wu.geo(T.ball, w > d ? t * w : 0, 0.45, w > d ? 0 : t * d, (w > d ? w / n : w) * 1.35, 0.75, (w > d ? d : d / n) * 1.35, HZ.yuragi(j % 2 ? C.kusa : C.kusa2, (k * 7 + j) * 0.3, 0.06), { kind: 7 }); }
      });
      var sb = row['砂場'];
      if (sb) {
        var Ws = ctx.waku(sb.x, Y(sb.x, sb.z), sb.z, 0), w = sb['はば'] || 2.6, d = sb['奥行き'] || 2.6;
        Ws.box(0, 0, 0, w - 0.3, 0.12, d - 0.3, C.suna, { kind: 0, moyou: 'モルタル' });
        [[0, -d / 2 + 0.1, w, 0.2], [0, d / 2 - 0.1, w, 0.2]].forEach(function (q) { Ws.box(q[0], 0, q[1], q[2], 0.3, q[3], '#c4bfb2', { kind: 8, moyou: 'コンクリート' }); Ws.box(q[0], 0.3, q[1], q[2], 0.04, q[3] + 0.06, '#b08158', { kind: 8 }); });
        [[-w / 2 + 0.1, 0], [w / 2 - 0.1, 0]].forEach(function (q) { Ws.box(q[0], 0, q[1], 0.2, 0.3, d - 0.4, '#c4bfb2', { kind: 8, moyou: 'コンクリート' }); Ws.box(q[0], 0.3, q[1], 0.26, 0.04, d - 0.4, '#b08158', { kind: 8 }); });
        Ws.geo(T.ball, 0.4, 0.05, -0.3, 1.0, 0.25, 0.8, '#d8c69c', { kind: 0 });
      }
      if (row['ブランコ']) buranko(ctx, row['ブランコ']);
      if (row['複合遊具']) fukugou(ctx, row['複合遊具']);
      (row['スプリング'] || []).forEach(function (q, k) { spring(ctx, q, k); });
      (row['ベンチ'] || []).forEach(function (q) { bench(ctx, q); });
      var mz = row['水飲み場'];
      if (mz) {
        var Wm = ctx.waku(mz[0], Y(mz[0], mz[1]), mz[1], BU.muki(mz[2] || 0));
        Wm.box(0, 0, 0, 0.36, 0.78, 0.36, '#b9b5ab', { kind: 8, moyou: 'コンクリート' });
        Wm.box(0, 0.78, 0.05, 0.52, 0.1, 0.5, '#c9c6be', { kind: 8 });
        Wm.box(0, 0.88, 0.05, 0.38, 0.02, 0.36, '#7f8f98', { kind: 8 });
        Wm.geo(T.cyl8, 0, 0.88, -0.1, 0.05, 0.12, 0.05, '#c9d0d4', { kind: 8 });
        Wm.box(0, 0, 0.45, 0.4, 0.2, 0.25, '#b9b5ab', { kind: 8 });
        Wm.box(0, 0, 0.05, 1.0, 0.02, 1.0, '#aeb4b6', { kind: 2 });
      }
      (row['公園灯'] || []).forEach(function (q) {
        var Wg = ctx.waku(q[0], Y(q[0], q[1]), q[1], 0);
        Wg.geo(T.cyl8, 0, 0, 0, 0.14, 3.6, 0.14, '#5d6866', { kind: 8 });
        Wg.geo(T.cyl8, 0, 3.6, 0, 0.42, 0.18, 0.42, '#4b5553', { kind: 8 });
        Wg.geo(T.cyl8, 0, 3.4, 0, 0.36, 0.2, 0.36, '#f4f1e4', { kind: 9, kumi: 3 });
        ctx.glow(Wg.pt(0, 3.45, 0), 1.6, '#fff1d0', 3);
        if (ctx.tamari) ctx.tamari(Wg.pt(0, 0.08, 0), 3.2, '#ffe6bd', 3);
      });
      (row['車止め'] || []).forEach(function (q) {
        var Wk = ctx.waku(q[0], HZ.chikei.H(q[0], q[1]), q[1], 0);
        Wk.geo(T.cyl8, 0, 0, 0, 0.14, 0.8, 0.14, '#c9c9c4', { kind: 8 });
        Wk.geo(T.cyl8, 0, 0.6, 0, 0.15, 0.08, 0.15, '#e0b83c', { kind: 8 });
      });
      var nf = row['名前の札'];
      if (nf) {
        var Wn = ctx.waku(nf[0], HZ.chikei.H(nf[0], nf[1]), nf[1], BU.muki(nf[2] || 0)), tw = ctx.mojiTate('kouen_mei') || 3, bw = 1.3;
        Wn.box(0, 0, -0.05, 0.12, 1.75, 0.12, '#8f8a7e', { kind: 8 });
        Wn.box(0, 1.3, 0, bw + 0.08, bw / tw + 0.08, 0.06, '#6b5844', { kind: 8 });
        ctx.moji('moji:kouen_mei', bw, Wn.mat(0, 1.34 + bw / tw / 2, 0.035, 1, 1, 1), { kumi: 0 });
      }
      var kk = row['きまりの看板'];
      if (kk) {
        var Wk2 = ctx.waku(kk[0], HZ.chikei.H(kk[0], kk[1]), kk[1], BU.muki(kk[2] || 0)), tk = ctx.mojiTate('kouen_kimari') || 1.4, kw = 0.8;
        [-0.36, 0.36].forEach(function (u) { Wk2.geo(T.cyl8, u, 0, -0.03, 0.06, 1.7, 0.06, '#8f9396', { kind: 8 }); });
        Wk2.box(0, 1.65 - kw / tk - 0.05, 0, kw + 0.06, kw / tk + 0.06, 0.03, '#d8dcd8', { kind: 8 });
        ctx.moji('moji:kouen_kimari', kw, Wk2.mat(0, 1.62 - kw / tk / 2, 0.02, 1, 1, 1), { kumi: 0 });
      }
    },
    C: function (ctx, row) {
      var X = row.x, Z = row.z, cx = (X[0] + X[1]) / 2, cz = (Z[0] + Z[1]) / 2;
      ctx.waku(cx, HZ.chikei.H(cx, cz), cz, 0).box(0, 0, 0, X[1] - X[0], 0.06, Z[1] - Z[0], C.tsuchi, { kind: 0 });
    },
    atari: function (row, AT) {
      var X = row.x, Z = row.z, IR = row['入口'] || [];
      function aku(hen, t) { for (var k = 0; k < IR.length; k++) if (IR[k]['辺'] === hen && t > IR[k]['から'] && t < IR[k]['まで']) return true; return false; }
      [['南', 'x', Z[1] - 0.15], ['北', 'x', Z[0] + 0.15], ['西', 'z', X[0] + 0.15], ['東', 'z', X[1] - 0.15]].forEach(function (h) {
        var a0 = h[1] === 'x' ? X[0] : Z[0], a1 = h[1] === 'x' ? X[1] : Z[1];
        for (var t = a0; t < a1 - 0.01; t += 2.0) {
          var t1 = Math.min(a1, t + 2.0), tm = (t + t1) / 2; if (aku(h[0], tm)) continue;
          var px = h[1] === 'x' ? tm : h[2], pz = h[1] === 'x' ? h[2] : tm, yy = HZ.chikei.H(px, pz);
          AT.kabe(px, pz, h[1] === 'x' ? 0 : PI / 2, t1 - t + 0.02, 0.1, yy - 0.2, yy + 1.35);
        }
      });
      function Yg(x, z) { return HZ.chikei.H(x, z); }
      var b = row['ブランコ'];
      if (b) {
        var rb = BU.muki(b['向き'] || 0), cb = Math.cos(rb), sb2 = Math.sin(rb), yb = Yg(b.x, b.z), fx = 2.3, fz = 2.0;
        var P = function (u, v) { return [b.x + u * cb + v * sb2, b.z - u * sb2 + v * cb]; };
        [[[-fx, -fz], [fx, -fz]], [[-fx, -fz], [-fx, fz]], [[fx, -fz], [fx, fz]], [[-fx, fz], [-0.6, fz]], [[0.6, fz], [fx, fz]]].forEach(function (s) { AT.sen([P(s[0][0], s[0][1]), P(s[1][0], s[1][1])], 0.1, function () { return yb - 0.2; }, function () { return yb + 0.7; }); });
        [[-1.7, -0.9], [-1.7, 0.9], [1.7, -0.9], [1.7, 0.9]].forEach(function (q) { var p = P(q[0], q[1]); AT.hashira(p[0], p[1], 0.08, yb, yb + 2.6); });
      }
      var f = row['複合遊具']; if (f) { var r = BU.muki(f['向き'] || 0); AT.kabe(f.x + 0.6 * Math.cos(r), f.z - 0.6 * Math.sin(r), r, 4.3, 2.0, Yg(f.x, f.z), Yg(f.x, f.z) + 3.5); AT.kabe(f.x + 2.2 * Math.sin(r), f.z + 2.2 * Math.cos(r), r, 0.8, 2.6, Yg(f.x, f.z), Yg(f.x, f.z) + 1.3); }
      var s = row['砂場']; if (s) AT.kabe(s.x, s.z, 0, s['はば'] || 2.6, s['奥行き'] || 2.6, Yg(s.x, s.z), Yg(s.x, s.z) + 0.34);
      (row['スプリング'] || []).forEach(function (q) { AT.hashira(q.x, q.z, 0.35, Yg(q.x, q.z), Yg(q.x, q.z) + 1.0); });
      (row['ベンチ'] || []).forEach(function (q) { AT.kabe(q.x, q.z, BU.muki(q['向き'] || 0), q['長さ'] || 1.8, 0.5, Yg(q.x, q.z), Yg(q.x, q.z) + 0.5); });
      var m = row['水飲み場']; if (m) AT.hashira(m[0], m[1], 0.3, Yg(m[0], m[1]), Yg(m[0], m[1]) + 0.9);
      (row['植えこみ'] || []).forEach(function (q) { var x = (q[0] + q[1]) / 2, z = (q[2] + q[3]) / 2; AT.kabe(x, z, 0, q[1] - q[0], q[3] - q[2], Yg(x, z), Yg(x, z) + 0.8); });
      (row['公園灯'] || []).concat(row['車止め'] || []).forEach(function (q) { AT.hashira(q[0], q[1], 0.1, Yg(q[0], q[1]), Yg(q[0], q[1]) + 3); });
      (row['木のあたり'] || []).forEach(function (q) { AT.hashira(q[0], q[1], 0.25, Yg(q[0], q[1]), Yg(q[0], q[1]) + 3); });
      [row['名前の札'], row['きまりの看板']].forEach(function (q) { if (q) AT.hashira(q[0], q[1], 0.12, Yg(q[0], q[1]), Yg(q[0], q[1]) + 1.8); });
    }
  });
})();
