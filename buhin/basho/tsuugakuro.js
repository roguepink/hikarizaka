(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  (function () {
    var S = HZ.S, B = S && S.basho && S.basho.tsuugakuro, M = S && S.moji && S.moji['字'];
    if (!B || !M || !B['字']) return;
    Object.keys(B['字']).forEach(function (k) { if (k.charAt(0) !== '_' && !M[k]) M[k] = B['字'][k]; });
  })();
  function michiY(id, x, z) {
    var CH = HZ.chikei, L = null;
    if (id && CH.roads) CH.roads.forEach(function (r) { if (r.row && r.row.id === id) L = r; });
    return L ? CH.layerH(L, x, z) + 0.04 : CH.H(x, z);
  }
  var HAKU = '#e6e5de', ASU = '#6a6a68';
  function saiT() { var h = window.HZ && window.HZ.hinshitsu; return (h && h.dan && h.dan['細部']) | 0; }
  function hataTsutsu(ctx, q, y, i) {
    var W = ctx.waku(q[0], y, q[1], BU.muki(q[2] || 0)), h0 = q[3] != null ? q[3] : 0.55, R = HZ.hash2 ? HZ.hash2(i * 7 + 3, 11) : 0.5;
    if (q[4]) W.geo(T.cyl8, 0, 0, -0.12, 0.06, 1.3, 0.06, '#9aa0a3', { kind: 8 });
    W.geo(T.cyl8, 0, h0, 0, 0.17, 0.58, 0.17, '#f2c21a', { kind: 8 });
    W.geo(T.cyl8, 0, h0 + 0.56, 0, 0.19, 0.05, 0.19, '#e0ad10', { kind: 8 });
    W.box(0, h0 + 0.12, -0.1, 0.05, 0.05, 0.06, '#6f7478', { kind: 8 });
    W.box(0, h0 + 0.42, -0.1, 0.05, 0.05, 0.06, '#6f7478', { kind: 8 });
    W.box(0, h0 + 0.2, 0.085, 0.1, 0.2, 0.006, '#f7f4ea', { kind: 8 });
    [[-0.05, 0.03, -0.2], [0.04, -0.03, 0.15], [0.0, 0.05, 0.45]].forEach(function (f, k) {
      var a = W.pt(f[0], h0 + 0.2, f[1]), lean = 0.12 + 0.05 * k, d = new V3(Math.sin(f[2]) * lean, 1, Math.cos(f[2]) * lean * 0.6).normalize();
      var b = a.clone().add(d.clone().multiplyScalar(1.0));
      ctx.bou(a, b, 0.018, '#ece8da', { kind: 8 });
      var c = b.clone().add(new V3(0, -0.17, 0)), m = new THREE.Matrix4().compose(c, new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), BU.muki(q[2] || 0) + f[2] * 0.6 + (R - 0.5) * 0.3), new V3(1, 1, 1));
      var cl = HZ.yuragi('#f6d01e', k * 0.3, 0.03);
      ctx.K.add(T.box, m.clone().multiply(new THREE.Matrix4().compose(new V3(0.19, -0.13, 0), new THREE.Quaternion(), new V3(0.38, 0.27, 0.006))), cl, { kind: 8 });
      if (k === 2) {
        ctx.moji('moji:tk_hata', 0.3, m.clone().multiply(new THREE.Matrix4().makeTranslation(0.19, 0.005, 0.005)), { kumi: 0 });
        ctx.moji('moji:tk_hata', 0.3, m.clone().multiply(new THREE.Matrix4().makeTranslation(0.19, 0.005, -0.005)).multiply(new THREE.Matrix4().makeRotationY(Math.PI)), { kumi: 0 });
      }
    });
  }
  BU.touroku('通学路の交差点', {
    setsumei: '通学路の交差点の路面と小物(横断歩道・線けし・横断旗のつつ・見守りの札・路面の通学路)',
    B: function (ctx, row) {
      (row['線けし'] || []).forEach(function (q) {
        var cx = (q.x[0] + q.x[1]) / 2, cz = (q.z[0] + q.z[1]) / 2;
        ctx.waku(cx, michiY(q['道'], cx, cz) + 0.006, cz, 0).box(0, 0, 0, q.x[1] - q.x[0], 0.008, q.z[1] - q.z[0], q['色'] || ASU, { kind: 2 });
      });
      (row['横断歩道'] || []).forEach(function (q, qi) {
        var alongX = q['しま'] === 'x', a0 = alongX ? q.z[0] : q.x[0], a1 = alongX ? q.z[1] : q.x[1], L = alongX ? q.x[1] - q.x[0] : q.z[1] - q.z[0];
        var n = Math.floor((a1 - a0 - 0.45) / 0.9) + 1, span = (n - 1) * 0.9 + 0.45, s0 = a0 + (a1 - a0 - span) / 2 + 0.225;
        var cx = (q.x[0] + q.x[1]) / 2, cz = (q.z[0] + q.z[1]) / 2;
        for (var k = 0; k < n; k++) {
          var s = s0 + k * 0.9, x = alongX ? cx : s, z = alongX ? s : cz, y = michiY(q['道'], x, z) + 0.016;
          var cl = HZ.yuragi(HAKU, (qi * 13 + k) * 0.37, 0.025);
          if (alongX) ctx.waku(x, y, z, 0).box(0, 0, 0, L, 0.008, 0.45, cl, { kind: 2 });
          else ctx.waku(x, y, z, 0).box(0, 0, 0, 0.45, 0.008, L, cl, { kind: 2 });
        }
        if (saiT() >= 1) {
          var wx = (q.x[0] + q.x[1]) / 2, wz = (q.z[0] + q.z[1]) / 2, lo = alongX ? q.x[0] - 0.9 : q.z[1] + 0.9;
          for (var ci = 0; ci < 2; ci++) {
            var hh = HZ.hash2(qi * 5 + ci, 91), hs = HZ.hash2(qi * 5 + ci, 93), cl2 = 0.9 + hh * 1.3, ang = (alongX ? Math.PI / 2 : 0) + (hs - 0.5) * 0.7;
            var cx2 = alongX ? lo - ci * 0.7 : q.x[0] + 1.2 + hh * 5.2 + ci * 0.5, cz2 = alongX ? q.z[0] + 1.2 + hs * 3.6 : lo + ci * 0.9;
            ctx.waku(cx2, michiY(q['道'], cx2, cz2) + 0.012, cz2, ang).box(0, 0, 0, cl2, 0.004, 0.016, '#4d4c47', { kind: 2 });
            ctx.waku(cx2 + 0.1, michiY(q['道'], cx2, cz2) + 0.012, cz2 + 0.1, ang + 0.6).box(0, 0, 0, cl2 * 0.45, 0.004, 0.016, '#4d4c47', { kind: 2 });
          }
          if (!alongX) {
            var tz = q.z[1] + 1.2, tx = (q.x[0] + q.x[1]) / 2;
            ctx.waku(tx, michiY(q['道'], tx, tz) + 0.009, tz, 0).box(0, 0, 0, q.x[1] - q.x[0] - 0.4, 0.006, 0.34, '#5a5954', { kind: 2 });
            ctx.waku(tx, michiY(q['道'], tx, tz) + 0.016, tz, 0).box(0, 0, -0.26, q.x[1] - q.x[0] - 0.4, 0.004, 0.02, '#46453f', { kind: 2 });
            var mx3 = q.x[0] + 2.4, mz3 = q.z[1] + 1.9;
            if (HZ.uza && HZ.uza.disc) { var W3 = ctx.waku(mx3, michiY(q['道'], mx3, mz3) + 0.012, mz3, 0); HZ.uza.disc(W3, 0, 0, 0, 0.32, 0.01, 0, 0, '#585753', { kind: 2 }); HZ.uza.disc(W3, 0, 0.004, 0, 0.27, 0.01, 0, 0, '#6b6a66', { kind: 2 }); }
          }
          var px2 = alongX ? lo - 2.2 : q.x[0] + 4.6, pz2 = alongX ? q.z[0] + 4.1 : lo + 1.8;
          ctx.waku(px2, michiY(q['道'], px2, pz2) + 0.008, pz2, 0).box(0, 0, 0, alongX ? 1.5 : 1.0, 0.006, alongX ? 1.0 : 1.6, '#55534f', { kind: 2 });
          var mx2 = alongX ? lo - 3.6 : q.x[0] + 5.6, mz2 = alongX ? q.z[0] + 1.6 : lo + 3.4;
          if (HZ.uza && HZ.uza.disc) {
            var W2 = ctx.waku(mx2, michiY(q['道'], mx2, mz2) + 0.012, mz2, 0);
            HZ.uza.disc(W2, 0, 0, 0, 0.32, 0.01, 0, 0, '#585753', { kind: 2 }); HZ.uza.disc(W2, 0, 0.004, 0, 0.27, 0.01, 0, 0, '#6b6a66', { kind: 2 });
          }
        }
      });
      (row['路面の字'] || []).forEach(function (q) {
        var y = michiY(q[5], q[0], q[1]) + 0.02;
        var m = new THREE.Matrix4().compose(new V3(q[0], y, q[1]), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), BU.muki(q[2])), new V3(1, 1, 1))
          .multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)).multiply(new THREE.Matrix4().makeScale(1, q[4] || 1.8, 1));
        ctx.moji('moji:tk_tsuugakuro_ro', q[3] || 1.1, m, { kumi: 0 });
      });
      (row['旗のつつ'] || []).forEach(function (q, i) { hataTsutsu(ctx, q, HZ.chikei.H(q[0], q[1]), i); });
      var f = row['見守りの札'];
      if (f) {
        var W = ctx.waku(f[0], HZ.chikei.H(f[0], f[1]), f[1], BU.muki(f[2] || 0)), h = f[3] || 0.75, tate = ctx.mojiTate('tk_mimamori') || 2, bw = 0.5, bh = bw / tate;
        W.box(0, h - bh / 2 - 0.02, 0, bw + 0.04, bh + 0.04, 0.012, '#d9d6cc', { kind: 8 });
        ctx.moji('moji:tk_mimamori', bw, W.mat(0, h, 0.008, 1, 1, 1), { kumi: 0 });
        [-0.18, 0.18].forEach(function (u) { W.box(u, h + bh / 2, -0.02, 0.012, 0.08, 0.04, '#6f7478', { kind: 8 }); });
      }
    },
    C: function () { },
    atari: function (row, AT) {
      (row['旗のつつ'] || []).forEach(function (q) { var y = HZ.chikei.H(q[0], q[1]); AT.hashira(q[0], q[1], 0.1, y, y + 1.3); });
    }
  });
})();
