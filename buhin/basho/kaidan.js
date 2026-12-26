(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3, CH = HZ.chikei;
  function SKK() { return HZ.sakaKakari; }
  function stepsOf(F) {
    var a = F.a, b = F.b, n = F['段'], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), out = [];
    for (var k = 0; k < n; k++) {
      var t0 = k / n, t1 = (k + 1) / n;
      out.push({ x0: a[0] + dx * t0, z0: a[1] + dz * t0, x1: a[0] + dx * t1, z1: a[1] + dz * t1, y: a[2] + (b[2] - a[2]) * t1, yp: a[2] + (b[2] - a[2]) * t0 });
    }
    return { s: out, rot: Math.atan2(-dz, dx), L: L, ux: dx / (L || 1), uz: dz / (L || 1) };
  }
  BU.touroku('小さな階段', {
    setsumei: '段と段の間・山手の坂との交わりの 小さな階段(コンクリート・すべり止めの溝・手すり)',
    B: function (ctx, row) {
      var SK = SKK(), K = ctx.K, R = SK.rnd(row), cl = row['色'] || '#bcb8ae';
      (row['流れ'] || []).forEach(function (F, fi) {
        var S = stepsOf(F), w = F['はば'] || 1.2, base = (F['土台'] != null ? F['土台'] : Math.min(F.a[2], F.b[2])) - 0.3;
        var nx = -S.uz, nz = S.ux;
        S.s.forEach(function (s, k) {
          var cx = (s.x0 + s.x1) / 2, cz = (s.z0 + s.z1) / 2, tl = Math.hypot(s.x1 - s.x0, s.z1 - s.z0);
          var c2 = HZ.yuragi(cl, HZ.hash2(k, fi * 7 + 3), 0.06);
          SK.box(K, cx, base, cz, S.rot, tl + 0.01, s.y - base, w, c2, { kind: 3, moyou: 'コンクリート' });
          var p0 = new V3(s.x0 + nx * w / 2, s.y + 0.006, s.z0 + nz * w / 2), p1 = new V3(s.x0 - nx * w / 2, s.y + 0.006, s.z0 - nz * w / 2);
          var p2 = new V3(s.x1 - nx * w / 2, s.y + 0.006, s.z1 - nz * w / 2), p3 = new V3(s.x1 + nx * w / 2, s.y + 0.006, s.z1 + nz * w / 2);
          SK.quad(K, p0, p1, p2, p3, SK.CELL.konkuri, c2, { kind: 3, muki: 'up' });
        });
        var hs = row['手すり'] || '両', sides = hs === '両' ? [-1, 1] : hs === '外' ? [row['外'] || 1] : [];
        var s0 = S.s[0], sN = S.s[S.s.length - 1];
        sides.forEach(function (sg) {
          var o = sg * (w / 2 - 0.08), A = new V3(s0.x0 + nx * o, s0.y + 0.8, s0.z0 + nz * o), Bp = new V3(sN.x0 + nx * o, sN.y + 0.8, sN.z0 + nz * o);
          SK.bou(K, A, Bp, 0.042, '#8d9aa2');
          [s0, S.s[Math.floor(S.s.length / 2)], sN].forEach(function (s) { SK.bou(K, new V3(s.x0 + nx * o, s.y - 0.02, s.z0 + nz * o), new V3(s.x0 + nx * o, s.y + 0.8, s.z0 + nz * o), 0.045, '#8d9aa2'); SK.bou(K, new V3(s.x0 + nx * o, s.y - 0.02, s.z0 + nz * o), new V3(s.x0 + nx * o, s.y + 0.06, s.z0 + nz * o), 0.06, '#8a5a3c'); });
        });
        if (R() < 0.7) { var ks = S.s[(R() * S.s.length) | 0]; K.add(T.ball0, new THREE.Matrix4().compose(new V3(ks.x0 + nx * w / 2, ks.y + 0.08, ks.z0 + nz * w / 2), new THREE.Quaternion(), new V3(0.35, 0.2, 0.35)), HZ.col('#6f8f4a'), { kind: 7 }); }
      });
      (row['踊り場'] || []).forEach(function (P) {
        SK.box(K, P.x, P.y - 0.35, P.z, BU.muki(P['向き']), P['長さ'], 0.35, P['奥行き'], '#c2beb4', { kind: 3, moyou: 'コンクリート' });
      });
    },
    atari: function (row, AT) {
      (row['流れ'] || []).forEach(function (F) {
        var w = F['はば'] || 1.2, base = (F['土台'] != null ? F['土台'] : Math.min(F.a[2], F.b[2])) - 0.3;
        AT.kaidan(F.a, F.b, w, F['段'], base);
        var S = stepsOf(F), nx = -S.uz, nz = S.ux, hs = row['手すり'] || '両', sides = hs === '両' ? [-1, 1] : hs === '外' ? [row['外'] || 1] : [];
        sides.forEach(function (sg) {
          var o = sg * (w / 2 + 0.02), cx = (F.a[0] + F.b[0]) / 2 + nx * o, cz = (F.a[1] + F.b[1]) / 2 + nz * o;
          AT.kabe(cx, cz, S.rot, S.L, 0.06, Math.min(F.a[2], F.b[2]) + 0.3, Math.max(F.a[2], F.b[2]) + 0.9);
        });
      });
      (row['踊り場'] || []).forEach(function (P) { AT.kabe(P.x, P.z, BU.muki(P['向き']), P['長さ'], P['奥行き'], P.y - 0.35, P.y); });
    }
  });
})();
