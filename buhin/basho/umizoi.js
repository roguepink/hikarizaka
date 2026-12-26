(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  function UZ() { return HZ.uza; }
  if (HZ.uza && HZ.uza.mojiTasu) HZ.uza.mojiTasu('umizoi');
  else { var S = HZ.S, M = S && S.basho && S.basho.umizoi && S.basho.umizoi['字']; if (M) Object.keys(M).forEach(function (k) { if (!S.moji['字'][k]) S.moji['字'][k] = M[k]; }); }
  function michiY(id, x, z) {
    var CH = HZ.chikei, L = null;
    if (id && CH.roads) CH.roads.forEach(function (r) { if (r.row.id === id) L = r; });
    return L ? CH.layerH(L, x, z) + 0.04 : CH.H(x, z);
  }
  function saiU() { var h = window.HZ && window.HZ.hinshitsu; return (h && h.dan && h.dan['細部']) | 0; }
  function yoke(row, z) { var Y = row['よける'] || []; for (var i = 0; i < Y.length; i++) if (z > Y[i][0] && z < Y[i][1]) return true; return false; }
  function obi(ctx, id, x0, x1, z0, z1, top, th, cl, o) {
    var xm = (x0 + x1) / 2, ya = michiY(id, xm, z0) + top, yb = michiY(id, xm, z1) + top, dz = z1 - z0, dy = yb - ya, len = Math.sqrt(dz * dz + dy * dy);
    var m = new THREE.Matrix4().compose(new V3(xm, (ya + yb) / 2 - th, (z0 + z1) / 2), new THREE.Quaternion().setFromAxisAngle(new V3(1, 0, 0), -Math.atan2(dy, dz)), new V3(x1 - x0, th, len + 0.01));
    ctx.K.add(T.box, m, HZ.col(cl), o || { kind: 2 });
  }
  BU.touroku('海沿いの歩道', {
    setsumei: '"道": 道の id・"z": [南北の範囲]・"歩道": [x0, x1]・"縁石": はば・"外側線": x・"側溝": [x0, x1]・"よける": [[z0, z1], …](陸閘の口)・"マンホール": [z…]',
    B: function (ctx, row) {
      var id = row['道'], Z = row.z, hd = row['歩道'] || [194.1, 196.0], ck = row['縁石'] || 0.15, sx = row['外側線'] || 193.55, sg = row['側溝'] || [185.95, 186.35];
      var step = 4;
      for (var z = Z[0]; z < Z[1] - 0.01; z += step) {
        var z1 = Math.min(Z[1], z + step), zc = (z + z1) / 2;
        if (yoke(row, zc)) continue;
        obi(ctx, id, hd[0] + ck, hd[1], z, z1, 0.15, 0.2, '#bcb7ad', { kind: 2, moyou: 'モルタル' });
        obi(ctx, id, hd[0], hd[0] + ck, z, z1, 0.17, 0.22, '#c9c6bf', { kind: 1 });
        obi(ctx, id, sx - 0.075, sx + 0.075, z, z1, 0.012, 0.02, '#e9e8e2', { kind: 2 });
        obi(ctx, id, sg[0], sg[1], z, z1, 0.015, 0.03, '#8d8a84', { kind: 2, moyou: 'L型コンクリート' });
      }
      var Rj = HZ.uza.rand(HZ.uza.seed(row.id + 'meji'));
      for (var jz = Z[0] + 2 + Rj() * 3; jz < Z[1] - 0.5; jz += 3 + Rj() * 4) {
        if (yoke(row, jz)) continue;
        obi(ctx, id, hd[0] + ck, hd[1], jz, jz + 0.04, 0.152, 0.01, '#9e998f', { kind: 2 });
        if (Rj() < 0.18) { var pl = 0.8 + Rj() * 1.4, px0 = hd[0] + ck + Rj() * 0.6; obi(ctx, id, px0, Math.min(hd[1], px0 + 0.7 + Rj() * 0.6), jz + 0.3, jz + 0.3 + pl, 0.153, 0.01, Rj() < 0.5 ? '#b2ada3' : '#c4bfb4', { kind: 2 }); }
      }
      if (saiU() >= 1) {
        var Rs = HZ.uza.rand(HZ.uza.seed(row.id + 'sai')), HW = hd[1] - 0.05, HP = 0.1495;
        for (var sz = Z[0] + 1 + Rs() * 3; sz < Z[1] - 1; sz += 4 + Rs() * 5) {
          var r1 = Rs(), r2 = Rs(), r3 = Rs(), r4 = Rs();
          if (yoke(row, sz) || yoke(row, sz + 1.5)) continue;
          var gy = michiY(id, HW, sz) + 0.15;
          if (r1 < 0.6) {
            ctx.K.add(T.ball0, new THREE.Matrix4().compose(new V3(HW, gy + 0.03, sz), new THREE.Quaternion(), new V3(0.17 + r2 * 0.1, 0.11 + r3 * 0.06, 0.15 + r2 * 0.08)), HZ.yuragi('#6e8f48', r3, 0.08), { kind: 8 });
            ctx.K.add(T.ball0, new THREE.Matrix4().compose(new V3(HW - 0.06, gy + 0.02, sz + 0.14 + r4 * 0.1), new THREE.Quaternion(), new V3(0.1, 0.08, 0.1)), HZ.col('#7c9a50'), { kind: 8 });
          }
          if (r2 > 0.45) {
            var kz = sz + 1.2 + r4 * 2;
            if (!yoke(row, kz)) ctx.K.add(T.ball0, new THREE.Matrix4().compose(new V3(hd[0] + ck + 0.06, michiY(id, hd[0] + ck, kz) + 0.15 + 0.02, kz), new THREE.Quaternion(), new V3(0.1, 0.07, 0.12)), HZ.yuragi('#7d9852', r4, 0.08), { kind: 8 });
          }
          if (r3 < 0.55) {
            var cz = sz + 2.0 + r1 * 1.2, cx = hd[0] + ck + 0.35 + r4 * 1.0, cl = 0.7 + r2 * 0.9;
            if (!yoke(row, cz)) { ctx.waku(cx, michiY(id, cx, cz) + HP, cz, Math.PI / 2 + (r1 - 0.5) * 0.9).box(0, 0, 0, cl, 0.007, 0.016, '#8a857b', { kind: 2 }); ctx.waku(cx + 0.12, michiY(id, cx, cz) + HP, cz + 0.12, Math.PI / 2 + (r2 - 0.5) * 1.6).box(0, 0, 0, cl * 0.4, 0.007, 0.012, '#8a857b', { kind: 2 }); }
          }
          if (r4 < 0.4) {
            var wz = sz + 3.2, wx = hd[0] + ck + 0.5 + r1 * 0.5;
            if (!yoke(row, wz) && !yoke(row, wz + 1)) ctx.waku(wx, michiY(id, wx, wz) + HP, wz, 0).box(0, 0, 0, 1.0 + r2 * 0.5, 0.007, 0.9 + r3 * 0.5, '#a9a498', { kind: 2 });
          }
          if (r1 > 0.65) {
            var dz2 = sz + 0.6 + r3 * 1.4;
            if (!yoke(row, dz2) && !yoke(row, dz2 + 1.4)) ctx.waku(HW - 0.1, michiY(id, HW, dz2) + HP, dz2 + 0.7, 0).box(0, 0, 0, 0.22, 0.008, 0.9 + r2 * 0.6, '#c3b793', { kind: 2 });
          }
        }
      }
      (row['マンホール'] || []).forEach(function (mz) {
        var mx = row['マンホールのx'] || 189.4, y = michiY(id, mx, mz);
        var W = ctx.waku(mx, y + 0.012, mz, 0);
        HZ.uza.disc(W, 0, 0, 0, 0.32, 0.01, 0, 0, '#5f5e5b', { kind: 2 });
        HZ.uza.disc(W, 0, 0.004, 0, 0.27, 0.01, 0, 0, '#6d6c68', { kind: 2 });
      });
    }
  });
  BU.touroku('道路照明', {
    setsumei: '"x"・"点": [z…]・"向き": 腕の向き(度。-90 = 西 = 道の上へ)・"高さ"・"腕"・"道"',
    B: function (ctx, row) {
      var H = row['高さ'] || 9.6, arm = row['腕'] || 2.4, rot = BU.muki(row['向き'] != null ? row['向き'] : -90);
      (row['点'] || []).forEach(function (z) {
        var x = row.x, y = michiY(row['道'], x, z) + 0.15, W = ctx.waku(x, y, z, rot);
        W.geo(T.taper, 0, -0.2, 0, 0.2, H + 0.2, 0.2, '#c3c6c4', { kind: 8 });
        W.geo(T.cyl8, 0, -0.2, 0, 0.32, 0.6, 0.32, '#b6b9b6', { kind: 8 });
        var p0 = W.pt(0, H - 0.6, 0), p1 = W.pt(0, H + 0.1, 0.35), p2 = W.pt(0, H + 0.4, arm * 0.55), p3 = W.pt(0, H + 0.35, arm);
        ctx.bou(p0, p1, 0.09, '#c3c6c4'); ctx.bou(p1, p2, 0.08, '#c3c6c4'); ctx.bou(p2, p3, 0.07, '#c3c6c4');
        W.box(0, H + 0.18, arm + 0.25, 0.32, 0.16, 0.7, '#b9bcba', { kind: 8 });
        W.box(0, H + 0.16, arm + 0.25, 0.26, 0.03, 0.56, '#f4f2e8', { kind: 9, kumi: 3, tane: 0 });
        var g = W.pt(0, H + 0.05, arm + 0.25);
        ctx.glow(g, 1.4, '#ffe9c0', 3);
        HZ.uza.tamari(ctx, g.x, michiY(row['道'], g.x, g.z), g.z, row['光のたまり'] || 4.5, '#ffd9a0');
      });
    },
    atari: function (row, AT) { (row['点'] || []).forEach(function (z) { var y = michiY(row['道'], row.x, z); AT.hashira(row.x, z, 0.12, y, y + 9); }); }
  });
  BU.touroku('海沿いのバス停', {
    setsumei: '"向き": 道の方(度)・"屋根": true でベンチと屋根・"名前": moji',
    B: function (ctx, row) {
      var y = michiY(row['道'], row.x, row.z) + (row['歩道の上'] || 0.15), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), UZ = HZ.uza;
      W.geo(T.cyl8, 0.9, 0, 0.35, 0.5, 0.12, 0.5, '#9a9690', { kind: 8 });
      W.geo(T.cyl8, 0.9, 0, 0.35, 0.07, 2.55, 0.07, '#b9bdc0', { kind: 8 });
      UZ.disc(W, 0.9, 2.55, 0.35, 0.3, 0.03, Math.PI / 2, 0, '#2f6fa8');
      UZ.disc(W, 0.9, 2.55, 0.385, 0.25, 0.01, Math.PI / 2, 0, '#fbfaf5');
      if (row['名前']) ctx.moji(row['名前'], 0.4, W.mat(0.9, 2.55, 0.4, 1, 1, 1, 0), { kumi: 0 });
      W.box(0.9, 1.15, 0.39, 0.42, 0.6, 0.04, '#e9ecef', { kind: 8 });
      ctx.moji('moji:umizoi_jikoku', 0.36, W.mat(0.9, 1.5, 0.415, 1, 1, 1, 0), { kumi: 0 });
      if (!row['屋根']) return;
      [-1.1, 1.1].forEach(function (lx) { W.box(lx, 0, -0.55, 0.08, 2.4, 0.08, '#7c8a92', { kind: 8 }); });
      W.box(0, 2.4, -0.1, 2.7, 0.08, 1.25, '#dfe4e6', { kind: 5 });
      W.box(0, 2.36, 0.52, 2.7, 0.12, 0.05, '#2f6fa8', { kind: 8 });
      W.box(0, 0.4, -0.58, 2.3, 1.7, 0.03, '#bcd2db', { kind: 9, mat: 'usui' });
      W.box(0, 0.42, -0.28, 1.8, 0.05, 0.38, '#a07a56', { kind: 8 });
      [-0.75, 0.75].forEach(function (lx) { W.box(lx, 0, -0.28, 0.06, 0.42, 0.34, '#7c8a92', { kind: 8 }); });
      W.box(0, 2.34, -0.1, 0.5, 0.03, 0.18, '#f6f2e6', { kind: 9, kumi: 3, tane: 0 });
      var g = W.pt(0, 2.2, -0.1); ctx.glow(g, 0.8, '#f2f4ff', 3);
      HZ.uza.tamari(ctx, g.x, y, g.z, 2.2, '#e8eeff');
    },
    atari: function (row, AT) { var y = michiY(row['道'], row.x, row.z), a = BU.muki(row['向き']), c = Math.cos(a), s = Math.sin(a); AT.hashira(row.x + 0.9 * c + 0.35 * s, row.z - 0.9 * s + 0.35 * c, 0.1, y, y + 2.5); }
  });
  BU.touroku('自販機の列', {
    setsumei: '"台": 台の数・"色": [台ごとの色]・"向き": 前の面の向き・"奥行き": 0.72(ふつう)/0.5 ほど(歩道のせまい所の うす型)',
    B: function (ctx, row) {
      var y = michiY(row['道'], row.x, row.z) + (row['歩道の上'] || 0.15), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      var n = row['台'] || 2, cols = row['色'] || ['#f2f3f4', '#2f6fb0', '#e9eef0'], wd = 1.0, dp = row['奥行き'] || 0.72, fz = dp / 2;
      var R = HZ.uza.rand(HZ.uza.seed(row.id));
      for (var i = 0; i < n; i++) {
        var lx = (i - (n - 1) / 2) * (wd + 0.05), c = cols[i % cols.length];
        W.box(lx, 0, 0, wd, 1.83, dp, c, { kind: 8 });
        W.box(lx, 1.83, 0, wd + 0.02, 0.05, dp + 0.02, '#8b9094', { kind: 8 });
        W.men('f', fz + 0.01, lx, 0.95, wd - 0.12, 0.8, '#eef3f6', { kind: 9, kumi: 4, tane: 0 });
        for (var r = 0; r < 3; r++) for (var k = 0; k < 7; k++) W.men('f', fz + 0.015, lx - 0.38 + k * 0.127, 1.0 + r * 0.26, 0.08, 0.16, ['#c9473f', '#3a6fb0', '#f2c84b', '#3f8f5a', '#e8e2d6', '#7a4a2a', '#f08a3a'][(R() * 7) | 0], { kind: 9, kumi: 4, tane: 0 });
        W.men('f', fz + 0.015, lx, 0.5, wd - 0.2, 0.3, i === 1 ? '#dfe6ea' : '#d7dde0', { kind: 9, kumi: 4, tane: 0 });
        W.box(lx, 0.12, fz - 0.03, wd - 0.3, 0.22, 0.06, '#3c4146', { kind: 8 });
        ctx.glow(W.pt(lx, 1.3, fz + 0.19), 1.2, '#f4f8ff', 4);
      }
      var bx = (n / 2) * (wd + 0.05) + 0.3;
      W.box(bx, 0, 0, 0.42, 0.85, 0.42, '#3f8f6a', { kind: 8 });
      W.geo(T.cyl8, bx, 0.85, 0, 0.42, 0.05, 0.42, '#e6e6e0', { kind: 8 });
      var g = W.pt(0, 0, 1.2); HZ.uza.tamari(ctx, g.x, y - 0.12, g.z, 2.6, '#eef4ff');
    },
    atari: function (row, AT) { var y = michiY(row['道'], row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), (row['台'] || 2) * 1.05 + 0.8, (row['奥行き'] || 0.72) + 0.03, y, y + 1.9); }
  });
  BU.touroku('陸閘', {
    setsumei: '"x": 胸壁の線・"z": [口の北, 口の南]・"扉の向き": 1(南へ寄せる)/-1(北へ寄せる)',
    B: function (ctx, row) {
      var x = row.x, z0 = row.z[0], z1 = row.z[1], sd = row['扉の向き'] || 1, w = z1 - z0;
      [z0 - 0.3, z1 + 0.3].forEach(function (pz) {
        var y = HZ.chikei.H(x - 1, pz), W = ctx.waku(x, y, pz, 0);
        W.box(0, -0.2, 0, 0.7, 1.8, 0.6, '#c3bfb6', { kind: 1, moyou: 'コンクリート' });
        W.box(0, 1.6, 0, 0.78, 0.08, 0.68, '#aeaaa2', { kind: 1 });
      });
      var ys = HZ.chikei.H(x - 1, z0 - 0.3);
      ctx.moji('moji:umizoi_rikkou', 0.62, new THREE.Matrix4().compose(new V3(x - 0.37, ys + 1.15, z0 - 0.3), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), -Math.PI / 2), new V3(1, 1, 1)), { kumi: 0 });
      var yr = HZ.chikei.H(x, (z0 + z1) / 2), Wr = ctx.waku(x, yr + 0.045, (z0 + z1) / 2, 0);
      Wr.box(0, 0, 0, 0.16, 0.012, w + 1.2, '#4f5052', { kind: 2 });
      var zc = sd > 0 ? z1 + 0.6 + w / 2 : z0 - 0.6 - w / 2, yd = HZ.chikei.H(x + 0.5, zc), Wd = ctx.waku(x + 0.45, yd, zc, 0);
      Wd.box(0, 0.05, 0, 0.2, 1.25, w + 0.4, '#7f97a6', { kind: 8 });
      Wd.box(0.11, 0.05, 0, 0.02, 1.25, 0.08, '#6b8392', { kind: 8 });
      for (var k = -2; k <= 2; k++) Wd.box(-0.11, 0.1, k * (w + 0.4) / 5, 0.04, 1.15, 0.06, '#6b8392', { kind: 8 });
      Wd.box(-0.11, 0.62, 0, 0.04, 0.06, w + 0.4, '#6b8392', { kind: 8 });
      Wd.box(-0.105, 0.05, w * 0.15, 0.01, 0.4, 0.9, '#a48367', { kind: 8 });
      [-w / 2 + 0.3, w / 2 - 0.3].forEach(function (dz) { HZ.uza.disc(Wd, 0, 0.05, dz, 0.12, 0.05, Math.PI / 2, Math.PI / 2, '#3c3f42'); });
    }
  });
  BU.touroku('海への階段', {
    B: function (ctx, row) {
      var x = row.x, z = row.z, yr = michiY(row['道'], x - 1, z) + 0.15, yg = row['護岸'] || 2.5, top = yr + 0.95, wd = row['はば'] || 1.0;
      var W = ctx.waku(x, 0, z, -Math.PI / 2);
      var n1 = 5, n2 = Math.max(3, Math.round((top - yg) / 0.19));
      for (var i = 0; i < n1; i++) W.box(0, yr, -1.3 + i * 0.26, wd, (i + 1) * (top - yr) / n1, 0.27, '#c6c2b9', { kind: 3 });
      W.box(0, yr, 0.05, wd, top - yr, 0.55, '#c6c2b9', { kind: 3 });
      for (var j = 0; j < n2; j++) W.box(0, yg, 0.32 + (j + 1) * 0.26, wd, top - yg - (j + 1) * (top - yg) / (n2 + 1), 0.27, '#bdb9b0', { kind: 3 });
      [-wd / 2 - 0.05, wd / 2 + 0.05].forEach(function (lx) {
        var a = W.pt(lx, yr + 0.85, -1.35), b = W.pt(lx, top + 0.85, 0.0), c = W.pt(lx, top + 0.85, 0.3), d = W.pt(lx, yg + 0.85, 0.32 + n2 * 0.26 + 0.2);
        ctx.bou(a, b, 0.045, '#b6bcbe'); ctx.bou(b, c, 0.045, '#b6bcbe'); ctx.bou(c, d, 0.045, '#b6bcbe');
        [a, b, c, d].forEach(function (p) { ctx.bou(new V3(p.x, p.y - 0.85, p.z), p, 0.04, '#b6bcbe'); });
      });
    }
  });
  BU.touroku('松', {
    setsumei: '"点": [[x, z, 高さ], …]・"地面"・"かたむき"(幹のかたむく向き・ラジアン)。幹は少しくねり、枝の先に横に広がるギザギザの葉のかたまり',
    B: function (ctx, row) {
      var R = HZ.uza.rand(HZ.uza.seed(row.id));
      (row['点'] || []).forEach(function (p) {
        var x = p[0], z = p[1], hh = p[2] || 7, y = row['地面'] != null ? row['地面'] : HZ.chikei.H(x, z);
        var lean = 0.1 + R() * 0.12, dir = (row['かたむき'] || 0) + (R() - 0.5) * 0.9, pts = [new V3(x, y - 0.2, z)];
        for (var k = 1; k <= 5; k++) { var t = k / 5, wig = Math.sin(t * 5 + R() * 2) * 0.25; pts.push(new V3(x + Math.cos(dir) * (lean * hh * t * t * 1.3 + wig), y + hh * 0.7 * t, z + Math.sin(dir) * (lean * hh * t * t * 1.3 + wig) + (R() - 0.5) * 0.12)); }
        for (var s2 = 0; s2 < 5; s2++) ctx.bou(pts[s2], pts[s2 + 1], 0.34 - s2 * 0.045, s2 % 2 ? '#7f523f' : '#8a5a44', { kind: 7 });
        var nb = 3 + ((R() * 3) | 0);
        for (var b = 0; b < nb; b++) {
          var base = pts[3 + (b % 3)], a = b / nb * Math.PI * 2 + R() * 0.8, rr = 0.9 + R() * 1.1, up = 0.2 + R() * 0.5;
          var mid = new V3(base.x + Math.cos(a) * rr * 0.5, base.y + up * 0.3, base.z + Math.sin(a) * rr * 0.5), tip = new V3(base.x + Math.cos(a) * rr, base.y + up, base.z + Math.sin(a) * rr);
          ctx.bou(base, mid, 0.12, '#7d5240', { kind: 7 }); ctx.bou(mid, tip, 0.09, '#7d5240', { kind: 7 });
          var Wc = ctx.waku(tip.x, tip.y - 0.2, tip.z, a), sz = 0.58 + R() * 0.32;
          Wc.geo(T.ball, 0, 0, 0, 2.3 * sz, 1.05 * sz, 1.8 * sz, HZ.yuragi('#365f42', R(), 0.06), { kind: 7 });
          for (var q = 0; q < 4; q++) { var qa = q / 4 * Math.PI * 2 + R(); Wc.geo(T.ball, Math.cos(qa) * 0.95 * sz, 0.12 + R() * 0.15, Math.sin(qa) * 0.7 * sz, 1.25 * sz, 0.8 * sz, 1.05 * sz, HZ.yuragi(q % 2 ? '#4a7a52' : '#3f6c48', R(), 0.06), { kind: 7 }); }
          Wc.geo(T.ball, 0.1, 0.28 * sz, 0, 1.7 * sz, 0.7 * sz, 1.3 * sz, HZ.yuragi('#5a8a5c', R(), 0.06), { kind: 7 });
        }
        if (saiU() >= 1) {
          var Rn = HZ.uza.rand(HZ.uza.seed(row.id + 'sai' + x));
          for (var pn = 0; pn < 5; pn++) {
            var pa = Rn() * 6.28, pd = 0.5 + Rn() * 1.6, px = x + Math.cos(pa) * pd, pz = z + Math.sin(pa) * pd;
            ctx.waku(px, y + 0.004, pz, Rn() * 3.14).box(0, 0, 0, 0.5 + Rn() * 0.5, 0.006, 0.25 + Rn() * 0.25, HZ.yuragi('#8a6a40', Rn(), 0.08), { kind: 2 });
          }
          for (var pc = 0; pc < 2; pc++) { var ca = Rn() * 6.28, cd = 0.6 + Rn() * 0.8; ctx.K.add(T.ball0, new THREE.Matrix4().compose(new V3(x + Math.cos(ca) * cd, y + 0.04, z + Math.sin(ca) * cd), new THREE.Quaternion(), new V3(0.06, 0.05, 0.06)), HZ.col('#5e4128'), { kind: 8 }); }
        }
        var top = pts[5], Wt = ctx.waku(top.x, top.y, top.z, R() * 6);
        Wt.geo(T.ball, 0, 0, 0, 1.5, 0.8, 1.3, HZ.yuragi('#3f6c48', R(), 0.06), { kind: 7 });
      });
    }
  });
  BU.touroku('海沿いの胸壁', {
    setsumei: '"線"・"高さ"(既定 1.1)。柵は灰色(水色にすると海の面に見えるため)',
    B: function (ctx, row) {
      var P = row['線'];
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.01) continue;
        var n = Math.max(1, Math.ceil(L / 4)), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
        for (var k = 0; k < n; k++) {
          var x0 = a[0] + dx * L * k / n, z0 = a[1] + dz * L * k / n, x1 = a[0] + dx * L * (k + 1) / n, z1 = a[1] + dz * L * (k + 1) / n, l = L / n;
          var y0 = HZ.chikei.H((x0 + x1) / 2 - 1, (z0 + z1) / 2), W = ctx.waku((x0 + x1) / 2, y0, (z0 + z1) / 2, Math.atan2(-dz, dx));
          W.box(0, -0.2, 0, l + 0.01, 1.05, 0.3, '#c9c5bc', { kind: 1, moyou: 'コンクリート' });
          W.box(0, 0.85, 0, l + 0.01, 0.07, 0.36, '#d6d3cb', { kind: 1 });
          W.box(0, 0.86, -0.17, l + 0.01, 0.02, 0.02, '#a9a59c', { kind: 1 });
          ctx.bou(W.pt(-l / 2, 1.42, 0.05), W.pt(l / 2, 1.42, 0.05), 0.05, '#b9bfc2');
          ctx.bou(W.pt(-l / 2, 1.17, 0.05), W.pt(l / 2, 1.17, 0.05), 0.035, '#b9bfc2');
          ctx.bou(W.pt(-l / 2 + 0.05, 0.92, 0.05), W.pt(-l / 2 + 0.05, 1.45, 0.05), 0.05, '#aeb4b7');
          if (k % 3 === 1) W.box(l * 0.2, 0.0, 0.151, 0.9, 0.5, 0.005, '#b3ab9e', { kind: 1 });
          if (saiU() >= 1) {
            var gh = HZ.hash2(i * 11 + k, 131), gw = HZ.hash2(i * 11 + k, 137);
            if (gh < 0.7) [-1, 1].forEach(function (sg) { W.box(l * (gw - 0.5) * 0.5, 0.0, sg * 0.1512, 1.4 + gw * 1.8, 0.12 + gh * 0.08, 0.004, '#8e887c', { kind: 1 }); });
            if (gh > 0.55) W.box(-l / 2 + 0.05, 0.3, 0.1512, 0.05, 0.6 + gw * 0.15, 0.004, '#9a8268', { kind: 1 });
          }
        }
      }
    },
    atari: function (row, AT) { AT.sen(row['線'], 0.36, function (x, z) { return HZ.chikei.H(x - 1, z) - 0.2; }, function (x, z) { return HZ.chikei.H(x - 1, z) + 1.45; }); }
  });
  BU.touroku('光のたまり', {
    B: function (ctx, row) { (row['点'] || [[row.x, row.z]]).forEach(function (p) { HZ.uza.tamari(ctx, p[0], (row['道'] ? michiY(row['道'], p[0], p[1]) : HZ.chikei.H(p[0], p[1])) + 0.01, p[1], row['半径'] || 3.5, row['色'] || '#ffe2a8'); }); }
  });
  var TRI = null;
  function triGeom() {
    if (TRI) return TRI;
    var p = [-0.5, 0.289, 0, 0, -0.577, 0, 0.5, 0.289, 0];
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 2));
    TRI = g; return g;
  }
  BU.touroku('海沿いの標識', {
    setsumei: '"種類": 海抜・津波避難・最高速度・止まれ・"高さ"(板のまん中)・"柱"(既定 true)・"向き"(板の表の向き)',
    B: function (ctx, row) {
      var y = row['地面'] != null ? row['地面'] : (row['道'] ? michiY(row['道'], row.x, row.z) : HZ.chikei.H(row.x, row.z));
      var W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), k = row['種類'], h = row['高さ'] || 2.2, UZ = HZ.uza;
      if (row['柱'] !== false) { W.geo(T.cyl8, 0, -0.2, -0.05, 0.065, h + 0.6, 0.065, '#b9bdc0', { kind: 8 }); }
      if (k === '海抜' || k === '津波避難') {
        var wd = row['はば'] || (k === '海抜' ? 0.6 : 0.9);
        W.box(0, h - 0.35, 0.02, wd + 0.04, 0.7, 0.03, '#d8dcdf', { kind: 8 });
        ctx.moji(k === '海抜' ? 'moji:umizoi_kaibatsu' : 'moji:umizoi_tsunami', wd, W.mat(0, h, 0.045, 1, 1, 1, 0), { kumi: 0 });
        if (row['柱'] === false) [-0.2, 0.2].forEach(function (dy) { W.box(0, h + dy, -0.05, wd * 0.6, 0.03, 0.12, '#9aa0a3', { kind: 8 }); });
      } else if (k === '最高速度') {
        UZ.disc(W, 0, h, 0.0, 0.3, 0.02, Math.PI / 2, 0, '#c8322f');
        UZ.disc(W, 0, h, 0.02, 0.24, 0.01, Math.PI / 2, 0, '#fbfaf5');
        ctx.moji('moji:umizoi_sokudo', 0.3, W.mat(0, h, 0.035, 1, 1, 1, 0), { kumi: 0 });
      } else if (k === '止まれ') {
        var m = W.mat(0, h, 0.0, 0.84, 0.84, 1); ctx.K.add(triGeom(), m, HZ.col('#f4f2ec'), { kind: 8 });
        var m2 = W.mat(0, h + 0.005, 0.01, 0.72, 0.72, 1); ctx.K.add(triGeom(), m2, HZ.col('#c8322f'), { kind: 8 });
        var mb = W.mat(0, h, -0.01, 0.84, 0.84, 1, Math.PI); ctx.K.add(triGeom(), mb, HZ.col('#9a9fa2'), { kind: 8 });
        ctx.moji('moji:umizoi_tomare', 0.34, W.mat(0, h + 0.07, 0.02, 1, 1, 1, 0), { kumi: 0 });
      }
    },
    atari: function (row, AT) { if (row['柱'] === false) return; var y = HZ.chikei.H(row.x, row.z); AT.hashira(row.x, row.z, 0.05, y, y + 2.6); }
  });
  BU.touroku('海沿いの路面の字', {
    B: function (ctx, row) {
      var y = (row['道'] ? michiY(row['道'], row.x, row.z) : HZ.chikei.H(row.x, row.z)) + 0.014;
      var m = new THREE.Matrix4().compose(new V3(row.x, y, row.z), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), BU.muki(row['向き'])), new V3(1, 1, 1))
        .multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)).multiply(new THREE.Matrix4().makeScale(1, row['のばし'] || 2.5, 1));
      ctx.moji(row['字'], row['はば'] || 1.6, m, { kumi: 0 });
    }
  });
  BU.touroku('路面のつぎはぎ', {
    B: function (ctx, row) {
      var y = (row['道'] ? michiY(row['道'], row.x, row.z) : HZ.chikei.H(row.x, row.z)) + 0.008;
      var W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      W.box(0, 0, 0, row['長さ'] || 2.5, 0.008, row['奥行き'] || 3, row['色'] || '#5f5f5e', { kind: 2 });
    }
  });
  BU.touroku('停止線', {
    B: function (ctx, row) {
      var y = (row['道'] ? michiY(row['道'], row.x, row.z) : HZ.chikei.H(row.x, row.z)) + 0.012;
      var W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      W.box(0, 0, 0, row['長さ'] || 3, 0.012, 0.45, '#ecebe4', { kind: 2 });
    }
  });
  BU.touroku('地面の変化', {
    setsumei: '地面の色むら・つぎはぎ・ひび・濡れ跡・落ち葉・排水ます・マンホール・しま・小物(鉢・ごみ箱・立て看板・バケツ・木箱・ロープ・ボラード)',
    B: function (ctx, row) {
      var R = BU.rnd(row), id = row['道'], X = row.x, Z = row.z, PAL = row['色'] || ['#7a7e83', '#8a8e93', '#5d6166'];
      function yAt(x, z) { return id ? michiY(id, x, z) + (row['もち上げ'] || 0) + 0.012 : (row['地面'] != null ? row['地面'] + 0.03 : HZ.chikei.H(x, z) + 0.03); }
      function rx() { return X[0] + R() * (X[1] - X[0]); } function rz() { return Z[0] + R() * (Z[1] - Z[0]); }
      function pk(a) { return a[(R() * a.length) | 0]; }
      var i, n;
      (row['敷'] || []).forEach(function (q) {
        var cx = (q.x[0] + q.x[1]) / 2, cz = (q.z[0] + q.z[1]) / 2, Wk = ctx.waku(cx, yAt(cx, cz), cz, BU.muki(q['向き'] || 0));
        Wk.box(0, q['高さ'] || 0.0015, 0, q.x[1] - q.x[0], 0.004, q.z[1] - q.z[0], q['色'] || '#c9c0ac', { kind: 2, moyou: q['模様'] || '石畳' });
      });
      (row['目地'] || []).forEach(function (q) {
        var cx = (q.x[0] + q.x[1]) / 2, cz = (q.z[0] + q.z[1]) / 2, Wj = ctx.waku(cx, yAt(cx, cz), cz, BU.muki(q['向き'] || 0)), jc = q['色'] || '#8f8777', w = q.x[1] - q.x[0], d = q.z[1] - q.z[0], t;
        if (q['間隔z']) for (t = q.z[0] + (q['ずれz'] || 0); t < q.z[1]; t += q['間隔z']) Wj.box(0, q['高さ'] || 0.007, t - cz, w, 0.004, 0.035, jc, { kind: 2 });
        if (q['間隔x']) for (t = q.x[0] + (q['ずれx'] || 0); t < q.x[1]; t += q['間隔x']) Wj.box(t - cx, q['高さ'] || 0.007, 0, 0.035, 0.004, d, jc, { kind: 2 });
      });
      (row['水たまり'] || []).forEach(function (q) {
        var Wq = ctx.waku(q[0], yAt(q[0], q[1]), q[1], q[4] || 0);
        Wq.geo(T.cyl24, 0, 0.009, 0, q[2] * 2, 0.004, q[3] * 2, '#9fb6bd', { kind: 2 });
        Wq.geo(T.cyl24, -q[2] * 0.15, 0.013, -q[3] * 0.1, q[2] * 1.1, 0.004, q[3] * 0.9, '#c4d6dc', { kind: 2 });
      });
      var MK = row['むらの大きさ'] || 1;
      for (i = 0; i < (row['むら'] || 0); i++) {
        var x = rx(), z = rz(), a = (0.9 + R() * 2.4) * MK, b = (0.5 + R() * 1.5) * MK, c = HZ.yuragi(pk(PAL.slice(1)), R(), 0.03), W = ctx.waku(x, yAt(x, z), z, R() * 3.14);
        W.geo(T.cyl24, 0, 0.002, 0, a * 2.4, 0.004, b * 2.4, c, { kind: 2, mat: 'usui', tane: 0 });
        W.geo(T.cyl24, 0, 0.005, 0, a * 1.6, 0.004, b * 1.6, c, { kind: 2, mat: 'usui', tane: 0 });
      }
      for (i = 0; i < (row['しみ'] || 0); i++) {
        var xs = rx(), zs = rz(), as = 0.5 + R() * 1.2, bs = 0.3 + R() * 0.7, Ws = ctx.waku(xs, yAt(xs, zs), zs, R() * 3.14), cs = HZ.yuragi(PAL[2] || PAL[0], R(), 0.03);
        Ws.geo(T.cyl24, 0, 0.007, 0, as * 2.2, 0.004, bs * 2.2, cs, { kind: 2, mat: 'usui', tane: 0 });
        Ws.geo(T.cyl24, 0, 0.01, 0, as * 1.3, 0.004, bs * 1.3, cs, { kind: 2, mat: 'usui', tane: 0 });
      }
      (row['あかり'] || []).forEach(function (q) {
        var Wa = ctx.waku(q[0], yAt(q[0], q[1]), q[1], q[4] || 0), ca = q[5] || '#c5cfe0';
        Wa.geo(T.cyl24, 0, 0.0085, 0, q[2] * 2.2, 0.004, q[3] * 2.2, ca, { kind: 2, mat: 'usui', tane: 0 });
        Wa.geo(T.cyl24, 0, 0.0105, 0, q[2] * 1.5, 0.004, q[3] * 1.5, ca, { kind: 2, mat: 'usui', tane: 0 });
        Wa.geo(T.cyl24, 0, 0.0125, 0, q[2] * 0.9, 0.004, q[3] * 0.9, ca, { kind: 2, mat: 'usui', tane: 0 });
      });
      for (i = 0; i < (row['つぎはぎ'] || 0); i++) {
        var xp = rx(), zp = rz(), w = 0.9 + R() * 1.8, d = 0.7 + R() * 1.4, Wp = ctx.waku(xp, yAt(xp, zp), zp, (R() - 0.5) * 0.3), cp = HZ.yuragi(pk(PAL.slice(1)), R(), 0.02);
        Wp.box(0, 0.006, 0, w, 0.006, d, cp, { kind: 2 });
        Wp.box(0, 0.009, -d / 2, w, 0.004, 0.035, PAL[2] || '#4a4d52', { kind: 2 }); Wp.box(0, 0.009, d / 2, w, 0.004, 0.035, PAL[2] || '#4a4d52', { kind: 2 });
        Wp.box(-w / 2, 0.009, 0, 0.035, 0.004, d, PAL[2] || '#4a4d52', { kind: 2 }); Wp.box(w / 2, 0.009, 0, 0.035, 0.004, d, PAL[2] || '#4a4d52', { kind: 2 });
      }
      for (i = 0; i < (row['ひび'] || 0); i++) {
        var xc = rx(), zc = rz(), ang = R() * 6.28, cc = PAL[2] || '#3a3d41', seg = 3 + ((R() * 2) | 0);
        for (var sg = 0; sg < seg; sg++) {
          var len = 0.35 + R() * 0.8, Wc = ctx.waku(xc, yAt(xc, zc), zc, ang);
          Wc.box(len / 2, 0.011, 0, len, 0.004, 0.028 + R() * 0.02, cc, { kind: 2 });
          if (R() < 0.3) { var Wb = ctx.waku(xc + Math.cos(-ang) * len * 0.6, yAt(xc, zc), zc + Math.sin(-ang) * len * 0.6, ang + (R() < 0.5 ? 0.8 : -0.8)); Wb.box(0.22, 0.011, 0, 0.44, 0.004, 0.02, cc, { kind: 2 }); }
          xc += Math.cos(-ang) * len; zc += Math.sin(-ang) * len; ang += (R() - 0.5) * 0.9;
        }
      }
      var LF = row['落ち葉の色'] || ['#b8803a', '#c9a24a', '#8a6a3a', '#a8553a'];
      for (i = 0; i < (row['落ち葉'] || 0); i++) { var xl = rx(), zl = rz(), Wl = ctx.waku(xl, yAt(xl, zl), zl, R() * 6.28); Wl.box(0, 0.012, 0, 0.1 + R() * 0.08, 0.004, 0.06 + R() * 0.04, pk(LF), { kind: 8 }); }
      (row['ます'] || []).forEach(function (q) {
        var Wm = ctx.waku(q[0], yAt(q[0], q[1]), q[1], BU.muki(q[2] || 0));
        Wm.box(0, 0.006, 0, 0.5, 0.01, 0.34, '#4f5256', { kind: 2 });
        for (var g = -3; g <= 3; g++) Wm.box(g * 0.07, 0.013, 0, 0.022, 0.006, 0.3, '#2c2f33', { kind: 2 });
      });
      (row['マンホール'] || []).forEach(function (q) {
        var Wm2 = ctx.waku(q[0], yAt(q[0], q[1]), q[1], 0);
        Wm2.geo(T.cyl16, 0, 0.004, 0, 0.78, 0.01, 0.78, '#6b6a66', { kind: 2 }); Wm2.geo(T.cyl16, 0, 0.011, 0, 0.62, 0.01, 0.62, '#54534f', { kind: 2 });
        Wm2.box(0, 0.017, 0, 0.5, 0.004, 0.05, '#77766f', { kind: 2 }); Wm2.box(0, 0.017, 0, 0.05, 0.004, 0.5, '#77766f', { kind: 2 });
      });
      (row['しま'] || []).forEach(function (q) {
        var Wz = ctx.waku(q.x, yAt(q.x, q.z), q.z, BU.muki(q['向き'] || 0)), nb = q['本数'] || 6, sp = (q['はば'] || 0.45) * 2;
        for (var t = 0; t < nb; t++) Wz.box((t - (nb - 1) / 2) * sp, 0.008, 0, (q['はば'] || 0.45), 0.008, q['長さ'] || 3.2, HZ.yuragi('#e4e3dc', t * 0.37, 0.03), { kind: 2 });
      });
      (row['物'] || []).forEach(function (q, k) {
        var y0 = yAt(q.x, q.z), Wo = ctx.waku(q.x, y0, q.z, BU.muki(q['向き'] || 0)), sh = q['種'];
        if (sh === '鉢') { var pc = pk(['#b8775a', '#e9e5dc', '#8a6a52', '#6f8a8a']); Wo.geo(T.cyl8, 0, 0, 0, 0.5, 0.46, 0.5, pc, { kind: 8 }); Wo.geo(T.ball, 0, 0.5, 0, 0.64, 0.5, 0.64, HZ.yuragi('#5f8f4c', k * 0.3, 0.08), { kind: 7 }); Wo.geo(T.ball, 0.12, 0.74, 0.05, 0.2, 0.16, 0.2, pk(['#f0b8c8', '#f4e08a', '#ffffff']), { kind: 8 }); }
        else if (sh === 'ごみ箱') { Wo.geo(T.cyl8, 0, 0, 0, 0.5, 0.85, 0.5, '#58706a', { kind: 8 }); Wo.geo(T.cyl8, 0, 0.85, 0, 0.56, 0.07, 0.56, '#3f4f4a', { kind: 8 }); }
        else if (sh === '立て看板') { Wo.box(0, 0, 0, 0.62, 0.9, 0.05, '#f2efe6', { kind: 8 }); Wo.box(0, 0.06, 0.03, 0.5, 0.1, 0.012, '#b8473a', { kind: 8 }); Wo.box(0, 0.4, 0.03, 0.46, 0.3, 0.012, '#d9cdb0', { kind: 8 }); Wo.box(-0.22, 0, -0.14, 0.04, 0.82, 0.04, '#5a5e62', { kind: 8 }); Wo.box(0.22, 0, -0.14, 0.04, 0.82, 0.04, '#5a5e62', { kind: 8 }); }
        else if (sh === 'バケツ') { Wo.geo(T.cyl8, 0, 0, 0, 0.36, 0.32, 0.36, pk(['#3a7ac0', '#d9602a', '#e8e4da']), { kind: 8 }); Wo.geo(T.cyl8, 0, 0.3, 0, 0.3, 0.03, 0.3, '#2a2f33', { kind: 8 }); }
        else if (sh === '木箱') { Wo.box(0, 0, 0, 0.62, 0.3, 0.42, '#b8946a', { kind: 8, moyou: '板張り' }); Wo.box(0.05, 0.3, 0, 0.6, 0.3, 0.4, '#a98558', { kind: 8, moyou: '板張り' }); Wo.geo(T.ball, 0, 0.62, 0, 0.5, 0.3, 0.34, '#cfd5d8', { kind: 8 }); }
        else if (sh === 'ロープ') { for (var rg = 0; rg < 4; rg++) Wo.geo(T.cyl16, 0, rg * 0.045, 0, 0.62 - rg * 0.05, 0.05, 0.62 - rg * 0.05, rg % 2 ? '#c9b890' : '#b8a778', { kind: 8 }); Wo.geo(T.cyl16, 0, 0.18, 0, 0.22, 0.03, 0.22, y0 > 0 ? '#5f5c52' : '#5f5c52', { kind: 8 }); Wo.box(0.55, 0.012, 0.1, 0.9, 0.04, 0.04, '#c0af86', { kind: 8 }); }
        else if (sh === 'ボラード') { Wo.geo(T.cyl8, 0, 0, 0, 0.3, 0.45, 0.3, '#2b2d30', { kind: 8 }); Wo.geo(T.cyl8, 0, 0.42, 0, 0.4, 0.07, 0.4, '#2b2d30', { kind: 8 }); Wo.geo(T.cyl8, 0, 0.0, 0, 0.36, 0.08, 0.36, '#7a4a32', { kind: 8 }); }
        else if (sh === '電柱') { Wo.geo(T.cyl8, 0, 0, 0, 0.26, 6.4, 0.26, '#a8a49a', { kind: 8 }); Wo.box(0, 5.6, 0, 1.4, 0.07, 0.07, '#7a766c', { kind: 8 }); }
      });
    }
  });
})();
