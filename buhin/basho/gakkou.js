(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  var UP = new V3(0, 1, 0), PI = Math.PI;
  (function () {
    var S = HZ.S, b = S && S.basho && S.basho.gakkou;
    if (!b || !b['字'] || !S.moji || !S.moji['字']) return;
    Object.keys(b['字']).forEach(function (k) { if (!S.moji['字'][k]) S.moji['字'][k] = b['字'][k]; });
  })();
  var LAY = null;
  function lay() {
    if (LAY) return LAY;
    var N = HZ.S && HZ.S.naka && HZ.S.naka.gakkou_naka, P = (N && N['並び']) || {};
    var L = {
      x0: (P['角'] || {}).x != null ? P['角'].x : -108, z0: (P['角'] || {}).z != null ? P['角'].z : -27,
      F1: P['1階の床'] || 36.3, FH: P['階の高さ'] || 3.8, CH: P['天井'] || 3.0, RF: P['屋上の床'] || 48.1,
      para: P['パラペット'] || 1.1, fence: P['屋上のフェンス'] || 2.5,
      uE: P['東の壁'] || 1.2, uR0: (P['廊下'] || [9.2])[0], uR1: (P['廊下'] || [0, 11.2])[1], uW: P['西の壁'] || 14, V: P['長さ'] || 66,
      hashira: P['柱の間'] || [0, 8, 16, 24, 33, 41, 49, 57, 66],
      kaidan: P['階段'] || {}, heya: P['部屋'] || [], rouka: P['歩ける廊下'] || [1, 3]
    };
    L.X = function (u) { return L.x0 - u; };
    L.Z = function (v) { return L.z0 - v; };
    L.F = function (f) { return L.F1 + (f - 1) * L.FH; };
    L.room = function (f, v) { for (var i = 0; i < L.heya.length; i++) { var r = L.heya[i]; if (r['階'] === f && v >= r.v[0] && v < r.v[1]) return r; } return null; };
    L.doors = function (r) { var a = r.v[0], b = r.v[1]; return r['戸'] || [[a + 0.5, a + 1.6], [b - 1.6, b - 0.5]]; };
    L.tou = [24.6, 32.4];
    LAY = L;
    HZ.gakkou = L;
    return L;
  }
  HZ.gakkouLay = lay;
  var _q = new THREE.Quaternion();
  function mtx(x, y, z, sx, sy, sz, ry) { _q.setFromAxisAngle(UP, ry || 0); return new THREE.Matrix4().compose(new V3(x, y, z), _q, new V3(sx, sy, sz)); }
  function box(ctx, x0, x1, y0, y1, z0, z1, c, o) {
    if (x1 < x0) { var t = x0; x0 = x1; x1 = t; } if (z1 < z0) { var t2 = z0; z0 = z1; z1 = t2; }
    if (x1 - x0 < 1e-3 || y1 - y0 < 1e-3 || z1 - z0 < 1e-3) return;
    ctx.K.add(T.box, mtx((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0), HZ.col(c), o || { kind: 4 });
  }
  function ubox(ctx, L, u0, u1, v0, v1, y0, y1, c, o) { box(ctx, L.X(u0), L.X(u1), y0, y1, L.Z(v0), L.Z(v1), c, o); }
  var DIR = { e: PI / 2, w: -PI / 2, s: 0, n: PI };
  function ita(ctx, x, y, z, w, h, dir, c, o) { ctx.K.add(T.plane, mtx(x, y + h / 2, z, w, h, 1, DIR[dir]), HZ.col(c), o || { kind: 4 }); }
  function menXZ(L, dir, line, a, off) {
    off = off || 0;
    if (dir === 'e') return [L.X(line) + off, L.Z(a)];
    if (dir === 'w') return [L.X(line) - off, L.Z(a)];
    if (dir === 's') return [L.X(a), L.Z(line) + off];
    return [L.X(a), L.Z(line) - off];
  }
  function menBox(ctx, L, dir, line, a0, a1, y0, y1, off0, off1, c, o) {
    var p = menXZ(L, dir, line, a0, off0), q = menXZ(L, dir, line, a1, off1);
    box(ctx, p[0], q[0], y0, y1, p[1], q[1], c, o);
  }
  var GLASS = ['#9dbad0', '#a7c2d6', '#93b2c9', '#a2bed2'];
  var WAKU = '#cdd2d4';
  function mado(ctx, L, dir, line, a0, a1, y0, y1, o) {
    o = o || {}; var R = o.R || Math.random, w = a1 - a0, n = o.n || Math.max(2, Math.round(w / 1.8));
    var gc = o.iro || GLASS[(R() * GLASS.length) | 0];
    var mid = menXZ(L, dir, line, (a0 + a1) / 2, 0.03);
    ita(ctx, mid[0], y0, mid[1], w, y1 - y0, dir, gc, { kind: 9, kumi: o.kumi || 0, tane: R() });
    if (o.curtain) {
      var k = 0, pos = 0;
      while (pos < w - 0.3 && k < 6) {
        var cw = 0.35 + R() * 0.55, gap = R() < 0.5 ? 0.2 + R() * 1.6 : 0.6 + R() * 2.4;
        if (pos + cw > w) cw = w - pos;
        var c = menXZ(L, dir, line, a0 + pos + cw / 2, 0.045);
        ita(ctx, c[0], y0 + 0.05, c[1], cw, (y1 - y0) - 0.1, dir, o.curtain, { kind: 4 });
        pos += cw + gap; k++;
      }
    }
    if (o.blind) {
      var bh = (y1 - y0) * (0.35 + R() * 0.4), cb = menXZ(L, dir, line, (a0 + a1) / 2, 0.045);
      ita(ctx, cb[0], y1 - bh, cb[1], w - 0.1, bh, dir, '#eef0ec', { kind: 9, kumi: o.kumi || 0, tane: R() });
    }
    menBox(ctx, L, dir, line, a0 - 0.05, a0, y0 - 0.05, y1 + 0.05, 0, 0.07, WAKU, { kind: 8 });
    menBox(ctx, L, dir, line, a1, a1 + 0.05, y0 - 0.05, y1 + 0.05, 0, 0.07, WAKU, { kind: 8 });
    menBox(ctx, L, dir, line, a0, a1, y1, y1 + 0.05, 0, 0.07, WAKU, { kind: 8 });
    menBox(ctx, L, dir, line, a0 - 0.08, a1 + 0.08, y0 - 0.07, y0, 0, 0.12, '#e4e1d8', { kind: 8 });
    for (var i = 1; i < n; i++) { var a = a0 + w * i / n; menBox(ctx, L, dir, line, a - 0.025, a + 0.025, y0, y1, 0.03, 0.06, WAKU, { kind: 8 }); }
    if (o.ranma) menBox(ctx, L, dir, line, a0, a1, o.ranma - 0.025, o.ranma + 0.025, 0.03, 0.06, WAKU, { kind: 8 });
  }
  var KABE = '#fdf0cc', KABE2 = '#f4e3bd', KISO = '#c9c2b4', YANE = '#b9c7b3';
  BU.touroku('校舎', {
    setsumei: '校舎(外の形・窓・ベランダ・塔(校章)・垂れ幕・屋上・塔屋)。中の並びは naka/gakkou_naka.json',
    B: function (ctx, row) { kousha(ctx, row, false); },
    A: function (ctx, row) { kousha(ctx, row, true); },
    C: function (ctx, row) {
      var L = lay(), g0 = (row['地面'] != null ? row['地面'] : 36), RF = L.RF, uE = L.uE, uW = L.uW, V = L.V, tou = L.tou;
      ubox(ctx, L, uE - 0.15, uW + 0.15, -0.15, V + 0.15, g0 - 0.4, L.F1 - 0.3, KISO, { kind: 1 });
      ubox(ctx, L, uE, uW, 0, V, L.F1 - 0.3, RF, KABE, { kind: 4 });
      ubox(ctx, L, uE - 0.05, uW, 0, V, RF, RF + L.para, '#f1ece0', { kind: 4 });
      for (var f = 1; f <= 3; f++) {
        var yb = L.F(f);
        [[0.5, tou[0] - 0.3], [tou[1] + 0.3, V - 0.5]].forEach(function (q) {
          if (f === 1 && q[0] < 12) return;
          menBox(ctx, L, 'e', uE, q[0], q[1], yb + 0.85, yb + 2.5, 0, 0.04, '#9db8cc', { kind: 9 });
        });
        if (f >= 2) menBox(ctx, L, 'e', uE, 0, V, yb - 0.2, yb + 0.3, 0, 1.2, '#eee8d8', { kind: 4 });
      }
      ubox(ctx, L, 0.25, uE + 0.1, tou[0], tou[1], L.F1 - 0.3, RF + 2.9, '#f7f3e9', { kind: 4 });
      ubox(ctx, L, 9.6, uW, 0, 7.6, RF, RF + 2.9, '#efeadf', { kind: 4 });
      ubox(ctx, L, 9.6, uW, 58.4, V, RF, RF + 2.9, '#efeadf', { kind: 4 });
    },
    atari: function (row, AT) { koushaAtari(row, AT); }
  });
  function kousha(ctx, row, A) {
    var L = lay(), R = BU.rnd(row), F1 = L.F1, FH = L.FH, RF = L.RF, uE = L.uE, uW = L.uW, V = L.V;
    var g0 = (row['地面'] != null ? row['地面'] : 36);
    var top = RF;
    ubox(ctx, L, uE - 0.15, uW + 0.15, -0.15, V + 0.15, g0 - 0.4, F1 - 0.3, KISO, { kind: 1, moyou: 'コンクリート' });
    ubox(ctx, L, -0.3, uE, -0.3, V + 0.3, g0 - 0.2, g0 + 0.06, '#d4cfc4', { kind: 2 });
    var o = { kind: 4, moyou: 'モルタル' };
    ubox(ctx, L, uE, uW, 0, V, F1 - 0.3, top, KABE, o);
    [2, 3].forEach(function (f) { var y = L.F(f); menBox(ctx, L, 'w', uW, 0, V, y - 0.12, y + 0.08, 0, 0.06, KABE2, { kind: 4 }); });
    var tou = L.tou;
    for (var f = 1; f <= 3; f++) {
      var yb = L.F(f);
      L.heya.forEach(function (r) {
        if (r['階'] !== f) return;
        var a0 = r.v[0], a1 = r.v[1];
        if (r['種類'] === '昇降口') return;
        if (r['種類'] === 'トイレ' || (a0 < tou[1] && a1 > tou[0] && r['種類'] !== '教室')) return;
        var kumi = r['夜の明かり'] ? 6 : 0;
        if (r['種類'] === '教室' || r['種類'] === '図書室') {
          var cut = r['種類'] === '図書室' ? [[a0 + 0.3, (a0 + a1) / 2 - 0.25], [(a0 + a1) / 2 + 0.25, a1 - 0.3]] : [[a0 + 0.3, a1 - 0.3]];
          cut.forEach(function (q) { mado(ctx, L, 'e', uE, q[0], q[1], yb + 0.85, yb + 2.7, { n: Math.round((q[1] - q[0]) / 1.85), ranma: yb + 2.12, kumi: kumi, curtain: r['カーテン'] || '#f2e6c2', R: R }); });
        } else {
          var w = a1 - a0, m = (a0 + a1) / 2;
          mado(ctx, L, 'e', uE, m - w * 0.35, m - 0.25, yb + 0.9, yb + 2.4, { n: 2, kumi: kumi, blind: true, R: R, iro: kumi ? '#dfe6e6' : null });
          mado(ctx, L, 'e', uE, m + 0.25, m + w * 0.35, yb + 0.9, yb + 2.4, { n: 2, kumi: kumi, blind: true, R: R, iro: kumi ? '#dfe6e6' : null });
        }
      });
      if (f >= 2) {
        [[0, tou[0] - 0.05], [tou[1] + 0.05, V]].forEach(function (s) {
          ubox(ctx, L, 0, uE, s[0], s[1], yb - 0.22, yb + 0.02, '#e9e4d8', { kind: 4 });
          ubox(ctx, L, 0, 0.16, s[0], s[1], yb + 0.02, yb + 0.32, '#f6f2e8', { kind: 4 });
          ubox(ctx, L, -0.02, 0.1, s[0], s[1], yb + 1.06, yb + 1.12, '#cfd5d7', { kind: 8 });
          ubox(ctx, L, 0.02, 0.07, s[0], s[1], yb + 0.62, yb + 0.65, '#cfd5d7', { kind: 8 });
          for (var bv = s[0] + 0.08; bv < s[1]; bv += 0.15) ubox(ctx, L, 0.03, 0.06, bv - 0.012, bv + 0.012, yb + 0.32, yb + 1.06, '#cfd5d7', { kind: 8 });
          for (var pv = s[0] + 0.05; pv < s[1]; pv += 2.0) ubox(ctx, L, 0.0, 0.09, pv - 0.035, pv + 0.035, yb + 0.32, yb + 1.08, '#bfc6c9', { kind: 8 });
        });
        for (var dv = 6; dv < V; dv += 16 + (R() * 6 | 0)) {
          if (dv > tou[0] - 1 && dv < tou[1] + 1) continue;
          var p = menXZ(L, 'e', 0, dv, 0.005);
          ita(ctx, p[0], yb - 0.6, p[1], 0.1, 0.62, 'e', '#ddd6c6', { kind: 4 });
        }
      }
    }
    [3.6, 23.6, 34.2, 56.4].forEach(function (v) { var p = menXZ(L, 'e', 0, v, -0.12); ctx.bou(new V3(p[0], g0, p[1]), new V3(p[0], RF + 0.9, p[1]), 0.1, '#d9d6cf', { kind: 8 }); });
    var tz0 = tou[0], tz1 = tou[1], tTop = RF + 2.9;
    ubox(ctx, L, 0.25, uE + 0.1, tz0, tz1, F1 - 0.3, tTop, '#f7f3e9', { kind: 4, moyou: 'モルタル' });
    ubox(ctx, L, 0.15, uE + 0.1, tz0 - 0.1, tz1 + 0.1, tTop, tTop + 0.18, '#e4dfd2', { kind: 4 });
    for (var f2 = 1; f2 <= 3; f2++) {
      var yb2 = L.F(f2);
      [tz0 + 1.6, tz1 - 1.6].forEach(function (v) { mado(ctx, L, 'e', 0.25, v - 0.3, v + 0.3, yb2 + 0.9, yb2 + 2.5, { n: 1, R: R, iro: '#b8cad6' }); });
    }
    var cp = menXZ(L, 'e', 0.25, (tz0 + tz1) / 2, 0), cy = RF + 1.3;
    var Wt = ctx.waku(cp[0], 0, cp[1], PI / 2);
    Wt.geo(T.cyl24, 0, cy, 0, 1.12, 1.12, 0.07, '#d9b24c', { kind: 8, rx: PI / 2 });
    Wt.geo(T.cyl24, 0, cy, 0.03, 0.82, 0.82, 0.07, '#f7f3e9', { kind: 8, rx: PI / 2 });
    Wt.box(0, cy - 0.1, 0.08, 0.6, 0.07, 0.02, '#3f7fa6', { kind: 8 });
    Wt.box(0, cy - 0.22, 0.08, 0.44, 0.05, 0.02, '#3f7fa6', { kind: 8 });
    [-0.22, 0, 0.22].forEach(function (dx, i) { Wt.box(dx, cy + 0.02, 0.08, 0.045, i === 1 ? 0.3 : 0.2, 0.02, '#e0a93a', { kind: 8 }); });
    [-0.3, 0.3].forEach(function (dx) { Wt.box(dx, cy - 1.75, 0.02, 0.06, 1.7, 0.03, '#e4dfd2', { kind: 4 }); });
    if (BU.moji.rect.gakkou_tarema) {
      var tp = menXZ(L, 'e', 0, tz0 - 1.1, 0.06), r4 = BU.moji.rect.gakkou_tarema[4], bw = 0.95, bh = bw / r4;
      var yTop = RF + 0.95;
      ctx.moji('gakkou_tarema', bw, mtx(tp[0], yTop - bh / 2, tp[1], 1, 1, 1, PI / 2), { kumi: 0 });
      box(ctx, tp[0] - 0.03, tp[0] + 0.03, yTop, yTop + 0.05, tp[1] - 0.55, tp[1] + 0.55, '#d8d4ca', { kind: 8 });
    }
    function garasu(dir, line, a0, a1, y0, y1) {
      var m0 = menXZ(L, dir, line, (a0 + a1) / 2, 0.012), mid = menXZ(L, dir, line, (a0 + a1) / 2, 0.1);
      ita(ctx, m0[0], y0, m0[1], a1 - a0, y1 - y0, dir, '#5e6c78', { kind: 9, kumi: 6, tane: 0.3, heya: false });
    }
    garasu('s', 0, 2.0, 8.6, F1, F1 + 2.85);
    for (var i = 0; i <= 6; i++) { var a = 2.0 + 6.6 * i / 6; menBox(ctx, L, 's', 0, a - 0.04, a + 0.04, F1, F1 + 2.85, 0.06, 0.16, '#b9c0c4', { kind: 8 }); }
    menBox(ctx, L, 's', 0, 2.0, 8.6, F1 + 2.2, F1 + 2.27, 0.06, 0.16, '#b9c0c4', { kind: 8 });
    menBox(ctx, L, 's', 0, 2.0, 8.6, F1 + 0.0, F1 + 0.1, 0.06, 0.16, '#b9c0c4', { kind: 8 });
    garasu('e', uE, 4.4, 7.2, F1, F1 + 2.3);
    [4.4, 5.8, 7.2].forEach(function (v) { menBox(ctx, L, 'e', uE, v - 0.04, v + 0.04, F1, F1 + 2.3, 0.06, 0.16, '#b9c0c4', { kind: 8 }); });
    menBox(ctx, L, 'e', uE, 4.4, 7.2, F1 + 1.95, F1 + 2.02, 0.06, 0.16, '#b9c0c4', { kind: 8 });
    ubox(ctx, L, 1.0, 9.6, -3.0, 0.1, F1 + 2.95, F1 + 3.15, '#ece7db', { kind: 5 });
    ubox(ctx, L, 1.0, 9.6, -3.0, -2.9, F1 + 2.8, F1 + 3.15, '#e2ddd1', { kind: 4 });
    [1.6, 9.0].forEach(function (u) { ubox(ctx, L, u - 0.12, u + 0.12, -2.75, -2.51, g0, F1 + 2.95, '#e8e3d7', { kind: 4 }); });
    ubox(ctx, L, 1.2, 9.4, -3.0, 0, g0 - 0.1, F1 - 0.02, '#d6d1c6', { kind: 3, moyou: 'コンクリート' });
    ubox(ctx, L, -0.2, uE, 3.9, 7.7, g0 - 0.1, F1 - 0.02, '#d6d1c6', { kind: 3, moyou: 'コンクリート' });
    if (BU.moji.rect.gakkou_shoukouguchi) { var sp = menXZ(L, 's', -3.0, 5.3, 0.02); ctx.moji('gakkou_shoukouguchi', 1.2, mtx(sp[0], F1 + 2.98, sp[1], 1, 1, 1, 0), { kumi: 0 }); }
    var KA = L.kaidan.A || {};
    for (var f3 = 1; f3 <= 3; f3++) {
      var yy = L.F(f3), lh = yy + (f3 === 3 ? 2.1 : 1.9);
      mado(ctx, L, 's', 0, 10.8, 13.6, lh + 0.85, lh + 2.25, { n: 3, R: R });
      if (f3 >= 2) mado(ctx, L, 's', 0, 2.4, 8.2, yy + 0.9, yy + 2.4, { n: 3, R: R, blind: true });
    }
    for (var f4 = 1; f4 <= 3; f4++) {
      var y4 = L.F(f4);
      mado(ctx, L, 'n', V, 10.8, 13.6, y4 + 1.9 + 0.85, y4 + 1.9 + 2.25, { n: 3, R: R });
      mado(ctx, L, 'n', V, 3.2, 7.6, y4 + 0.9, y4 + 2.3, { n: 2, R: R, blind: true });
    }
    var np = menXZ(L, 'n', V, 5.0, 0.03);
    ita(ctx, np[0], F1, np[1], 2.4, 2.3, 'n', '#8a9aa3', { kind: 4 });
    ubox(ctx, L, 3.2, 6.8, V - 0.1, V + 1.8, F1 + 2.5, F1 + 2.65, '#ece7db', { kind: 5 });
    for (var f5 = 1; f5 <= 3; f5++) {
      var y5 = L.F(f5);
      for (var v5 = 8.3; v5 < 57 - 0.5; v5 += 3.25) {
        var v6 = Math.min(v5 + 2.9, 56.7);
        if (v5 < tou[1] && v6 > tou[0]) {
          mado(ctx, L, 'w', uW, v5 + 0.4, v6 - 0.4, y5 + 1.6, y5 + 2.4, { n: 2, R: R, iro: '#c4d0d6' });
          continue;
        }
        mado(ctx, L, 'w', uW, v5, v6, y5 + 0.9, y5 + 2.7, { n: 2, ranma: y5 + 2.12, kumi: (f5 === 1 ? 6 : 0), R: R });
      }
      mado(ctx, L, 'w', uW, 2.4, 4.9, y5 + 1.3, y5 + 2.6, { n: 2, R: R });
      mado(ctx, L, 'w', uW, 61.1, 63.6, y5 + 1.3, y5 + 2.6, { n: 2, R: R });
    }
    ubox(ctx, L, uE + 0.2, uW - 0.2, 0.2, V - 0.2, RF, RF + 0.02, YANE, { kind: 0 });
    var pa = L.para;
    [[uE, uW, 0, 0.2], [uE, uW, V - 0.2, V], [uE, uE + 0.2, 0, V], [uW - 0.2, uW, 0, V]].forEach(function (q) {
      ubox(ctx, L, q[0], q[1], q[2], q[3], RF, RF + pa, '#f1ece0', { kind: 4 });
      ubox(ctx, L, q[0] - 0.03, q[1] + 0.03, q[2] - 0.03, q[3] + 0.03, RF + pa, RF + pa + 0.06, '#e2ddd0', { kind: 4 });
    });
    var fy0 = RF + pa + 0.06, fy1 = fy0 + L.fence;
    [[uE + 0.1, 0.1, uW - 0.1, 0.1], [uE + 0.1, V - 0.1, uW - 0.1, V - 0.1], [uE + 0.1, 0.1, uE + 0.1, V - 0.1], [uW - 0.1, 0.1, uW - 0.1, V - 0.1]].forEach(function (s) {
      var x0 = L.X(s[0]), z0 = L.Z(s[1]), x1 = L.X(s[2]), z1 = L.Z(s[3]), len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / 2.5));
      var m = mtx((x0 + x1) / 2, (fy0 + fy1) / 2, (z0 + z1) / 2, len, L.fence, 1, Math.atan2(-(z1 - z0), x1 - x0));
      ctx.K.add(T.plane, m, HZ.col('#5d8573'), { mat: 'ami', kind: 8, uvRect: [0, 0, len * 7, L.fence * 7] });
      ctx.bou(new V3(x0, fy1, z0), new V3(x1, fy1, z1), 0.05, '#55806d', { kind: 8 });
      ctx.bou(new V3(x0, fy0 + 0.05, z0), new V3(x1, fy0 + 0.05, z1), 0.04, '#55806d', { kind: 8 });
      for (var k = 0; k <= n; k++) { var t = k / n, px = x0 + (x1 - x0) * t, pz = z0 + (z1 - z0) * t; ctx.bou(new V3(px, fy0 - 0.05, pz), new V3(px, fy1 + 0.02, pz), 0.06, '#4f7a66', { kind: 8 }); }
    });
    var tH = 2.9, akeru = BU.kimari(row, '校舎', {})['屋上の戸'] !== '閉';
    ubox(ctx, L, 9.6, uW, 0, 7.6, RF, RF + tH, '#efeadf', { kind: 4, moyou: 'モルタル' });
    ubox(ctx, L, 9.45, uW + 0.1, -0.1, 7.75, RF + tH, RF + tH + 0.2, '#e3ded2', { kind: 4 });
    var dX0 = L.X(12.0), dX1 = L.X(10.6), dZ = L.Z(7.6);
    box(ctx, dX0, dX1, RF + 2.1, RF + 2.16, dZ - 0.06, dZ + 0.02, '#c9cccb', { kind: 8 });
    if (akeru) {
      ita(ctx, (dX0 + dX1) / 2, RF, dZ - 0.02, 1.4, 2.1, 'n', '#3b4252', { kind: 4 });
      var dm = mtx(dX0 - 0.02, RF + 0.01, dZ - 0.7, 0.05, 2.08, 1.36, 0);
      ctx.K.add(T.box, dm, HZ.col('#8fa0a8'), { kind: 4 });
    } else {
      ita(ctx, (dX0 + dX1) / 2, RF + 0.01, dZ - 0.03, 1.36, 2.08, 'n', '#8fa0a8', { kind: 4 });
    }
    (function () {
      var ty = RF + tH + 0.2, sh = '#adbbab';
      ubox(ctx, L, 9.75, uW - 0.15, 0.15, 7.45, ty, ty + 0.025, sh, { kind: 0 });
      for (var sv = 0.9; sv < 7.4; sv += 0.95) ubox(ctx, L, 9.75, uW - 0.15, sv - 0.02, sv + 0.02, ty + 0.025, ty + 0.045, '#9aa99a', { kind: 8 });
      for (var su = 10.6; su < 13.8; su += 1.1) ubox(ctx, L, su - 0.015, su + 0.015, 0.15, 7.45, ty + 0.025, ty + 0.04, '#b9c6b8', { kind: 8 });
      ubox(ctx, L, 9.62, 9.78, 0.0, 7.6, ty, ty + 0.32, '#e8e2d4', { kind: 4 });
      ubox(ctx, L, 10.4, 11.4, 5.0, 6.0, ty + 0.025, ty + 0.17, '#cfd3cf', { kind: 8 });
      ubox(ctx, L, 10.55, 11.25, 5.15, 5.85, ty + 0.17, ty + 0.2, '#aab1ad', { kind: 8 });
      [[12.6, 2.2], [11.9, 6.6]].forEach(function (q) {
        var vp = menXZ(L, 'e', q[0], q[1], 0), Wv = ctx.waku(vp[0], ty + 0.025, vp[1], 0);
        Wv.geo(T.cyl8, 0, 0, 0, 0.16, 0.5, 0.16, '#9aa3a6', { kind: 8 });
        Wv.geo(T.cyl8, 0, 0.5, 0, 0.5, 0.1, 0.5, '#c9cfd1', { kind: 8 });
      });
      ctx.bou(new V3(L.X(13.4), ty + 0.2, L.Z(3.4)), new V3(L.X(10.1), ty + 0.2, L.Z(3.4)), 0.045, '#8f9a9d', { kind: 8 });
      [13.0, 11.6, 10.2].forEach(function (u) { ubox(ctx, L, u - 0.04, u + 0.04, 3.32, 3.48, ty + 0.025, ty + 0.2, '#7d8588', { kind: 8 }); });
    })();
    (function () {
      var ry = RF + 0.02, R2 = BU.rnd(row);
      for (var qv = 1.2; qv < V - 0.5; qv += 1.5 + R2() * 0.5) ubox(ctx, L, uE + 0.3, uW - 0.3, qv - 0.015, qv + 0.015, ry, ry + 0.012, '#a3b2a2', { kind: 8 });
      ubox(ctx, L, uE + 0.3, uW - 0.3, V * 0.5 - 0.1, V * 0.5 + 0.1, ry, ry + 0.02, '#b2bfb0', { kind: 0 });
      ctx.bou(new V3(L.X(2.3), RF + 0.16, L.Z(0.5)), new V3(L.X(2.3), RF + 0.16, L.Z(V - 0.5)), 0.05, '#8f9a9d', { kind: 8 });
      for (var pv = 3; pv < V; pv += 5.5) ubox(ctx, L, 2.22, 2.38, pv - 0.06, pv + 0.06, RF + 0.02, RF + 0.14, '#7d8588', { kind: 8 });
      ubox(ctx, L, 5.0, 6.0, 12.0, 13.0, RF + 0.02, RF + 0.2, '#cfd3cf', { kind: 8 });
      ubox(ctx, L, 5.12, 5.88, 12.12, 12.88, RF + 0.2, RF + 0.23, '#aab1ad', { kind: 8 });
    })();
    var lp = menXZ(L, 'n', 7.6, 11.3, 0.12);
    box(ctx, lp[0] - 0.12, lp[0] + 0.12, RF + 2.3, RF + 2.42, lp[1] - 0.12, lp[1] + 0.02, '#fff6dc', { kind: 9, kumi: 6 });
    ctx.bou(new V3(L.X(13.2), RF + tH + 0.2, L.Z(1.0)), new V3(L.X(13.2), RF + tH + 3.0, L.Z(1.0)), 0.04, '#9aa1a6', { kind: 8 });
    ubox(ctx, L, 9.6, uW, 58.4, V, RF, RF + tH, '#efeadf', { kind: 4, moyou: 'モルタル' });
    ubox(ctx, L, 9.45, uW + 0.1, 58.25, V + 0.1, RF + tH, RF + tH + 0.2, '#e3ded2', { kind: 4 });
    var bp = menXZ(L, 's', 58.4, 11.3, 0.02);
    ita(ctx, bp[0], RF + 0.01, bp[1], 1.36, 2.08, 's', '#8fa0a8', { kind: 4 });
    var wx = L.X(11.8), wz = L.Z(62.2), wy = RF + tH + 0.2;
    [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]].forEach(function (q) { ctx.bou(new V3(wx + q[0], wy, wz + q[1]), new V3(wx + q[0], wy + 1.4, wz + q[1]), 0.1, '#8f9aa0', { kind: 8 }); });
    var Ww = ctx.waku(wx, wy + 1.4, wz, 0);
    Ww.box(0, 0, 0, 2.1, 0.12, 2.1, '#8f9aa0', { kind: 8 });
    Ww.geo(T.cyl16, 0, 0.12, 0, 2.2, 2.0, 2.2, '#e6ebec', { kind: 8 });
    Ww.geo(T.cone8, 0, 2.12, 0, 2.3, 0.3, 2.3, '#d5dcdf', { kind: 8 });
    for (var j = 0; j < 6; j++) {
      var v7 = 36 + j * 1.15, u7 = 5.2;
      ubox(ctx, L, u7 - 0.32, u7 + 0.32, v7 - 0.45, v7 + 0.45, RF + 0.1, RF + 0.75, '#e9eae6', { kind: 8 });
      var cpt = menXZ(L, 'e', u7 - 0.32, v7, 0.01);
      var Wf = ctx.waku(cpt[0], 0, cpt[1], PI / 2);
      Wf.geo(T.cyl16, 0, RF + 0.42, 0, 0.5, 0.5, 0.02, '#7d868b', { kind: 8, rx: PI / 2 });
    }
    ubox(ctx, L, 4.6, 5.8, 35.3, 42.5, RF, RF + 0.1, '#c9cdc9', { kind: 8 });
    [[uE + 0.35, 12], [uE + 0.35, 45], [uW - 0.35, 30]].forEach(function (q) { ubox(ctx, L, q[0] - 0.15, q[0] + 0.15, q[1] - 0.15, q[1] + 0.15, RF + 0.02, RF + 0.03, '#6f7a78', { kind: 8 }); });
    if (!(HZ.hinshitsu && HZ.hinshitsu.namae === 'sp')) {
      [[6.6, 18.0], [6.6, 21.0]].forEach(function (q) {
        ubox(ctx, L, q[0] - 0.22, q[0] + 0.22, q[1] - 0.8, q[1] + 0.8, RF + 0.42, RF + 0.46, '#b98c5a', { kind: 8 });
        ubox(ctx, L, q[0] - 0.24, q[0] - 0.2, q[1] - 0.8, q[1] + 0.8, RF + 0.46, RF + 0.84, '#b08254', { kind: 8 });
        [q[1] - 0.7, q[1] + 0.7].forEach(function (vv) { ubox(ctx, L, q[0] - 0.2, q[0] + 0.2, vv - 0.03, vv + 0.03, RF + 0.02, RF + 0.42, '#6f7a7e', { kind: 8 }); });
      });
      [[4.3, 24.0, '#c9774f'], [4.3, 25.4, '#b8694a'], [3.7, 24.7, '#c9774f'], [8.4, 30.0, '#b8694a']].forEach(function (q, i) {
        var pp = menXZ(L, 'e', q[0], q[1], 0), Wp = ctx.waku(pp[0], RF + 0.02, pp[1], 0);
        Wp.geo(T.cyl8, 0, 0, 0, 0.5, 0.45, 0.5, q[2], { kind: 8 });
        Wp.geo(T.ball, 0, 0.5, 0, 0.55 + (i % 2) * 0.12, 0.5, 0.55 + (i % 2) * 0.12, i % 2 ? '#6f9a52' : '#5f8f4a', { kind: 7 });
      });
      for (var rv = 8; rv < V - 4; rv += 11) ubox(ctx, L, 2.2, 2.4, rv - 0.07, rv + 0.07, RF + 0.04, RF + 0.1, '#a9744e', { kind: 8 });
      [[uE + 0.35, 12], [uE + 0.35, 45], [uW - 0.35, 30]].forEach(function (q) { ubox(ctx, L, q[0] - 0.55, q[0] + 0.55, q[1] - 0.45, q[1] + 0.45, RF + 0.02, RF + 0.026, '#a5b3a6', { kind: 0 }); });
    }
  }
  function koushaAtari(row, AT) {
    var L = lay(), F1 = L.F1, FH = L.FH, RF = L.RF, uE = L.uE, uW = L.uW, V = L.V, X = L.X, Z = L.Z;
    var g0 = (row['地面'] != null ? row['地面'] : 36), TH = 0.3;
    function wallU(u, v0, v1, y0, y1, gaps) {
      var cuts = [v0]; (gaps || []).forEach(function (g) { cuts.push(g[0], g[1]); }); cuts.push(v1);
      for (var i = 0; i + 1 < cuts.length; i += 2) { var a = cuts[i], b = cuts[i + 1]; if (b - a > 0.02) AT.kabe(X(u), Z((a + b) / 2), PI / 2, b - a, TH, y0, y1); }
    }
    function wallV(v, u0, u1, y0, y1, gaps) {
      var cuts = [u0]; (gaps || []).forEach(function (g) { cuts.push(g[0], g[1]); }); cuts.push(u1);
      for (var i = 0; i + 1 < cuts.length; i += 2) { var a = cuts[i], b = cuts[i + 1]; if (b - a > 0.02) AT.kabe(X((a + b) / 2), Z(v), 0, b - a, TH, y0, y1); }
    }
    function yuka(u0, u1, v0, v1, y) { AT.yuka(X((u0 + u1) / 2), Z((v0 + v1) / 2), 0, u1 - u0, v1 - v0, y, 0.3); }
    function kabeBox(u0, u1, v0, v1, y0, y1) { AT.kabe(X((u0 + u1) / 2), Z((v0 + v1) / 2), 0, u1 - u0, v1 - v0, y0, y1); }
    var yLo = g0 - 0.5;
    wallU(uE, 0, V, yLo, RF, [[4.4, 7.2]]); AT.kabe(X(uE), Z(5.8), PI / 2, 2.8, TH, F1 + 2.3, RF);
    wallU(uW, 0, V, yLo, RF);
    wallV(0, uE, uW, yLo, RF, [[2.0, 8.6]]); AT.kabe(X(5.3), Z(0), 0, 6.6, TH, F1 + 2.85, RF);
    wallV(V, uE, uW, yLo, RF);
    [1.6, 9.0].forEach(function (u) { AT.hashira(X(u), Z(-2.63), 0.14, g0, F1 + 2.95); });
    kabeBox(0.25, uE, L.tou[0], L.tou[1], yLo, RF + 2.9);
    var ru = L.rouka, F3 = L.F(3);
    yuka(uE, uW, 0, 8, F1);
    yuka(L.uR0, uW, 8, 57, F1);
    [2, 3].forEach(function (f) { yuka(L.uR0, uW, 5.4, 8, L.F(f)); });
    yuka(L.uR0, uW, 8, 57, F3);
    var KB = L.kaidan.B || {}, vbB = KB['段の下の v'] || 60.6;
    yuka(L.uR0, uW, 8, 57, L.F(2));
    [1, 2, 3].forEach(function (f) { yuka(L.uR0, uW, 57, vbB, L.F(f)); });
    yuka(L.uR0, uW, vbB, V - 0.15, F1);
    L.heya.forEach(function (r) { if (r['入る'] && r['階'] > 1) yuka(uE, L.uR0, r.v[0], r.v[1], L.F(r['階'])); });
    var BOUKA = [[10.0, 13.2]];
    var y1a = F1 - 0.2, y1b = F1 + 3.2;
    var g1 = [];
    L.heya.forEach(function (r) { if (r['階'] === 1 && r['入る'] && r.v[0] >= 8 && r.v[1] <= 57) L.doors(r).forEach(function (d) { g1.push(d); }); });
    g1.sort(function (p, q) { return p[0] - q[0]; });
    wallU(L.uR0, 8, 57, y1a, y1b, g1);
    wallV(8, uE, L.uR0, y1a, y1b);
    L.heya.forEach(function (r) { if (r['階'] === 1 && r['入る'] && r.v[0] >= 8) { wallV(r.v[0], uE, L.uR0, y1a, y1b); wallV(r.v[1], uE, L.uR0, y1a, y1b); } });
    wallV(57, L.uR0, uW, y1a, y1b, BOUKA);
    var F2 = L.F(2);
    wallV(8, L.uR0, uW, F2 - 0.2, F2 + 3.2, BOUKA);
    [2, 3].forEach(function (f) {
      var ya = L.F(f) - 0.2, yb2 = L.F(f) + 3.2, gaps = [];
      L.heya.forEach(function (r) { if (r['階'] === f && r['入る'] && r.v[1] <= 57) L.doors(r).forEach(function (d) { gaps.push(d); }); });
      gaps.sort(function (p, q) { return p[0] - q[0]; });
      wallU(L.uR0, 5.4, 57, ya, yb2, gaps);
      wallV(57, L.uR0, uW, ya, yb2, BOUKA);
      L.heya.forEach(function (r) { if (r['階'] === f && r['入る']) { wallV(r.v[0], uE, L.uR0, ya, yb2); wallV(r.v[1], uE, L.uR0, ya, yb2); } });
    });
    [1, 2, 3].forEach(function (f) {
      var ya = f === 1 ? F1 - 0.2 : L.F(f), yb2 = f === 3 ? RF : L.F(f + 1), gB = [];
      L.heya.forEach(function (r) { if (r['階'] === f && r['入る'] && r.v[0] >= 57) L.doors(r).forEach(function (d) { gB.push(d); }); });
      wallU(L.uR0, 57, V, ya, yb2, gB);
    });
    var nk = HZ.naka && HZ.naka.gakkouAtari;
    if (typeof nk === 'function') { try { nk(L, AT); } catch (e) { console.warn('学校の中の家具のあたり', e); } }
    var KA = L.kaidan.A || {}, n1 = KA['段'] || 12, vb = KA['段の下の v'] || 5.4, tr = KA['踏面'] || 0.27;
    var l1 = KA['のぼり1の u'] || [12.3, 13.85], l2 = KA['のぼり2の u'] || [10.6, 12.15];
    function kaidanA(yb, rise, n, tread) {
      var vt = vb - n * tread, h = rise / 2, c1 = (l1[0] + l1[1]) / 2, c2 = (l2[0] + l2[1]) / 2;
      AT.kaidan([X(c1), Z(vb), yb], [X(c1), Z(vt), yb + h], l1[1] - l1[0], n);
      yuka(l2[0] - 0.1, l1[1], 0.15, vt, yb + h);
      AT.kaidan([X(c2), Z(vt), yb + h], [X(c2), Z(vb), yb + rise], l2[1] - l2[0], n);
      AT.kabe(X((l2[1] + l1[0]) / 2), Z((vt + vb) / 2), PI / 2, vb - vt, l1[0] - l2[1] + 0.04, yb - 0.2, yb + rise - 0.05);
    }
    kaidanA(F1, FH, n1, tr);
    kaidanA(F2, FH, n1, tr);
    var nR = KA['屋上への段'] || 14, rr = RF - F3;
    kaidanA(F3, rr, nR, (vb - 0.15 - 2.0) / nR);
    function kaidanB(yb, rise, n, tread) {
      var vt = vbB + n * tread, h = rise / 2, c1 = (l1[0] + l1[1]) / 2, c2 = (l2[0] + l2[1]) / 2;
      AT.kaidan([X(c1), Z(vbB), yb], [X(c1), Z(vt), yb + h], l1[1] - l1[0], n);
      yuka(l2[0] - 0.1, l1[1], vt, V - 0.15, yb + h);
      AT.kaidan([X(c2), Z(vt), yb + h], [X(c2), Z(vbB), yb + rise], l2[1] - l2[0], n);
      AT.kabe(X((l2[1] + l1[0]) / 2), Z((vt + vbB) / 2), PI / 2, vt - vbB, l1[0] - l2[1] + 0.04, yb - 0.2, yb + rise - 0.05);
    }
    kaidanB(F1, FH, n1, tr);
    kaidanB(F2, FH, n1, tr);
    function sakuB(f, u0, u1) { AT.kabe(X((u0 + u1) / 2), Z(vbB + 0.05), 0, u1 - u0, 0.12, L.F(f) - 0.1, L.F(f) + 1.0); }
    sakuB(2, L.uR0, l2[0]); sakuB(3, L.uR0, l2[0]); sakuB(3, l2[1], uW - 0.1);
    var akeru = BU.kimari(row, '校舎', {})['屋上の戸'] !== '閉';
    wallU(9.6, 0, 7.6, RF - 0.2, RF + 2.9);
    wallV(7.6, 9.6, uW, RF - 0.2, RF + 2.9, akeru ? [[10.6, 12.0]] : null);
    yuka(9.6, uW, 5.4, 7.6, RF);
    yuka(uE, 9.6, 0, V, RF);
    yuka(9.6, uW, 7.6, V, RF);
    var pt = RF + L.para + L.fence;
    wallU(uE + 0.1, 0, V, RF - 0.2, pt); wallU(uW - 0.1, 0, V, RF - 0.2, pt);
    wallV(0.1, uE, uW, RF - 0.2, pt); wallV(V - 0.1, uE, uW, RF - 0.2, pt);
    kabeBox(9.6, uW, 58.4, V, RF - 0.2, RF + 2.9);
    kabeBox(4.88, 5.52, 35.5, 42.3, RF - 0.2, RF + 0.75);
  }
  BU.touroku('学校の体育館', {
    B: function (ctx, row) {
      var R = BU.rnd(row), L = row['長さ'], D = row['奥行き'], y = row['地面'] + 0.3, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), nk = row['軒'] || 9;
      W.box(0, -0.6, 0, L + 0.4, (row['中'] && row['中'].length) ? 0.57 : 0.6, D + 0.4, '#c3bdb0', { kind: 1, moyou: 'コンクリート' });
      var NAKA = !!(row['中'] && row['中'].length);
      if (!NAKA) {
        W.box(0, 0, 0, L, nk, D, '#eee8da', { moyou: 'モルタル' });
        W.box(0, 0, 0, L + 0.06, 1.2, D + 0.06, '#d9d1c0', { kind: 4 });
      } else {
        var DG = { f: [[-1.3, 1.3]], l: [[4.8, 7.2]] }, DH = 2.4;
        [['f', D / 2, L], ['b', D / 2, L], ['r', L / 2, D], ['l', L / 2, D]].forEach(function (q) {
          var fc = q[0], d = q[1], w = q[2], gaps = DG[fc] || [], cuts = [-w / 2];
          gaps.forEach(function (g) { cuts.push(g[0], g[1]); }); cuts.push(w / 2);
          for (var i = 0; i + 1 < cuts.length; i += 2) {
            var a0 = cuts[i], a1 = cuts[i + 1];
            W.men(fc, d, (a0 + a1) / 2, 0, a1 - a0, nk, '#eee8da', { moyou: 'モルタル' });
            W.men(fc, d + 0.03, (a0 + a1) / 2, 0, a1 - a0, 1.2, '#d9d1c0', { kind: 4 });
          }
          gaps.forEach(function (g) {
            var c = (g[0] + g[1]) / 2, gw = g[1] - g[0];
            W.men(fc, d, c, DH, gw, nk - DH, '#eee8da', { moyou: 'モルタル' });
            var p0 = fc === 'f' ? [g[0], d] : [-d, g[0]], p1 = fc === 'f' ? [g[1], d] : [-d, g[1]];
            if (fc === 'f') { W.box(g[0] - 0.06, 0, d - 0.12, 0.12, DH, 0.25, '#cfc9bb', { kind: 4 }); W.box(g[1] + 0.06, 0, d - 0.12, 0.12, DH, 0.25, '#cfc9bb', { kind: 4 }); W.box(c, DH, d - 0.12, gw + 0.24, 0.12, 0.25, '#cfc9bb', { kind: 4 }); }
            else { W.box(-d + 0.12, 0, g[0] - 0.06, 0.25, DH, 0.12, '#cfc9bb', { kind: 4 }); W.box(-d + 0.12, 0, g[1] + 0.06, 0.25, DH, 0.12, '#cfc9bb', { kind: 4 }); W.box(-d + 0.12, DH, c, 0.25, 0.12, gw + 0.24, '#cfc9bb', { kind: 4 }); }
          });
        });
        W.box(-L / 2 - 0.9, -0.3, 6, 1.6, 0.3, 2.8, '#d3cec3', { kind: 3 });
      }
      if (!NAKA) W.box(0, nk - 0.2, 0, L + 0.5, 0.3, D + 0.5, '#d8d2c4', { kind: 4 });
      else [[0, D / 2, L + 0.5, 0.5], [0, -D / 2, L + 0.5, 0.5], [L / 2, 0, 0.5, D], [-L / 2, 0, 0.5, D]].forEach(function (q) { W.box(q[0], nk - 0.2, q[1], q[2], 0.3, q[3], '#d8d2c4', { kind: 4 }); });
      W.geo(T.half, 0, nk + 0.05, 0, L + 0.8, ((row['高さ'] || 12.5) - nk) * 2, D + 0.8, '#7e9db3', { kind: 5, moyou: '波板' });
      for (var i = 0; i < 8; i++) {
        var u = -L / 2 + (i + 0.5) * L / 8;
        ['f', 'b'].forEach(function (fc) {
          W.men(fc, D / 2 + 0.02, u, 5.6, 3.0, 1.9, GLASS[(R() * 4) | 0], { kind: 9, tane: R() });
          W.men(fc, D / 2 + 0.03, u, 0.15, 1.4, 0.45, '#9aa5aa', { kind: 8 });
        });
      }
      [-10, 0, 10].forEach(function (u) {
        if (NAKA && u === 0) { W.men('f', D / 2 + 0.03, u + 2.6, 0, 2.6, 2.4, '#8ea1ab', { kind: 4 }); }
        else {
        W.men('f', D / 2 + 0.03, u, 0, 2.6, 2.4, '#8ea1ab', { kind: 4 });
        W.men('f', D / 2 + 0.04, u, 1.6, 2.2, 0.5, '#b7c6cd', { kind: 9, tane: R() });
        }
        W.box(u, 2.5, D / 2 + 0.5, 3.4, 0.12, 1.0, '#e2ddd1', { kind: 5 });
        W.box(u, -0.3, D / 2 + 0.6, 3.2, 0.3, 1.2, '#d3cec3', { kind: 3 });
      });
      ['r', 'l'].forEach(function (fc) { W.men(fc, L / 2 + 0.02, 0, 6.2, 6, 1.6, GLASS[1], { kind: 9, tane: R() }); });
    },
    atari: function (row, AT) {
      if (row['中'] && row['中'].length) return;
      AT.hakoAtari({ x: row.x, z: row.z, '向き': row['向き'], '長さ': row['長さ'] + 0.4, '奥行き': row['奥行き'] + 0.4, '高さ': row['高さ'], '地面': row['地面'] });
    }
  });
  BU.touroku('学校の渡り廊下', {
    B: function (ctx, row) {
      var P = row['線'], y = row['地面'], w = row['はば'] || 2.4, H = 2.6;
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz), rot = Math.atan2(-dz, dx);
        var W = ctx.waku((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, rot);
        W.box(0, H, 0, len + w, 0.16, w + 0.3, '#e7e2d6', { kind: 5 });
        W.box(0, H + 0.16, w / 2 + 0.1, len + w, 0.18, 0.08, '#d8d3c7', { kind: 4 });
        W.box(0, H + 0.16, -w / 2 - 0.1, len + w, 0.18, 0.08, '#d8d3c7', { kind: 4 });
        W.box(0, 0, 0, len + w, 0.05, w, '#cfcac0', { kind: 2 });
        var n = Math.max(1, Math.round(len / 3.2));
        for (var k = 0; k <= n; k++) { var t = -len / 2 + len * k / n; [-1, 1].forEach(function (s) { W.box(t, 0, s * (w / 2), 0.1, H, 0.1, '#c3c7c8', { kind: 8 }); }); }
      }
    },
    atari: function (row, AT) {
      var P = row['線'], y = row['地面'], w = row['はば'] || 2.4;
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len, n = Math.max(1, Math.round(len / 3.2));
        for (var k = 0; k <= n; k++) { var t = len * k / n; [-1, 1].forEach(function (s) { AT.hashira(a[0] + ux * t - uz * s * w / 2, a[1] + uz * t + ux * s * w / 2, 0.08, y, y + 2.6); }); }
      }
    }
  });
  BU.touroku('学校のプール', {
    B: function (ctx, row) {
      var R = BU.rnd(row), L = row['長さ'], D = row['奥行き'], y = row['地面'], W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), ao = row['水'] === '青';
      W.box(0, 0, 0, L + 3, 0.6, D + 3, '#dcd9d1', { kind: 4, moyou: 'タイル' });
      W.box(0, 0.6, 0, L + 0.3, 0.012, D + 0.3, '#eef0ee', { kind: 4 });
      W.box(0, 0.62, 0, L, 0.006, D, ao ? '#4fb3d9' : '#7ea98c', { kind: 6 });
      var lanes = 6;
      for (var i = 1; i < lanes; i++) {
        var z = -D / 2 + D * i / lanes;
        for (var s = 0; s < 25; s++) W.box(-L / 2 + (s + 0.5) * L / 25, 0.625, z, L / 25 * 0.9, 0.035, 0.09, (s % 2) ? '#f4f3ee' : (i % 2 ? '#c84a3c' : '#3f78b8'), { kind: 8 });
        W.box(-L / 2 + 0.6, 0.62, z, 0.6, 0.006, 0.25, ao ? '#2f6f9a' : '#5f8a6a', { kind: 6 });
      }
      if (!ao) for (var k = 0; k < 40; k++) W.box((R() - 0.5) * L * 0.95, 0.627, (R() - 0.5) * D * 0.95, 0.08 + R() * 0.08, 0.004, 0.06 + R() * 0.06, R() < 0.5 ? '#a3934e' : '#8a7f45', { kind: 8 });
      for (var b = 0; b < lanes; b++) { var bz = -D / 2 + D * (b + 0.5) / lanes; W.box(-L / 2 - 0.55, 0.6, bz, 0.5, 0.45, 0.5, '#e8ebea', { kind: 8 }); W.box(-L / 2 - 0.55, 1.05, bz, 0.52, 0.04, 0.52, '#4d8fb5', { kind: 8 }); }
      [-L / 2 + 2, L / 2 - 2].forEach(function (u) { [-0.25, 0.25].forEach(function (d) { W.box(u + d, 0.6, D / 2 - 0.1, 0.04, 0.9, 0.04, '#c7cfd2', { kind: 8 }); }); });
      var fx = L / 2 + 2.0, fz = D / 2 + 2.0;
      [[0, fz, L + 4.2, 0.08], [0, -fz, L + 4.2, 0.08], [fx, 0, 0.08, D + 4.2], [-fx, 0, 0.08, D + 4.2]].forEach(function (q) { W.box(q[0], 0, q[1], q[2], 2.2, q[3], '#6f9a7f', { kind: 4, moyou: '波板' }); });
      for (var p = 0; p <= 10; p++) { var t = -fx + 2 * fx * p / 10; W.box(t, 0, fz + 0.06, 0.08, 2.3, 0.08, '#55785f', { kind: 8 }); W.box(t, 0, -fz - 0.06, 0.08, 2.3, 0.08, '#55785f', { kind: 8 }); }
      if (row['更衣室']) {
        var cx = -L / 2 - 6.2;
        W.box(cx, 0, 0, 6, 0.3, 10, '#c9c3b6', { kind: 1 });
        W.box(cx, 0.3, 0, 6, 2.8, 10, '#ece6d8', { moyou: 'モルタル' });
        W.box(cx, 3.1, 0, 6.4, 0.25, 10.4, '#c5c9c6', { kind: 5 });
        W.men('f', 5.02, cx - 1.2, 0.3, 1.0, 2.0, '#7f95a0', { kind: 4 }); W.men('f', 5.02, cx + 1.2, 0.3, 1.0, 2.0, '#a08a8c', { kind: 4 });
        W.men('f', 5.02, cx, 2.3, 4.0, 0.5, '#c4d0d6', { kind: 9, tane: R() });
      }
    },
    atari: function (row, AT) {
      var y = row['地面'], rot = BU.muki(row['向き']);
      AT.kabe(row.x, row.z, rot, row['長さ'] + 4.4, row['奥行き'] + 4.4, y - 0.5, y + 2.3);
      if (row['更衣室']) { var c = Math.cos(rot), s = Math.sin(rot), lx = -row['長さ'] / 2 - 6.2; AT.kabe(row.x + lx * c, row.z - lx * s, rot, 6, 10, y - 0.5, y + 3.3); }
    }
  });
  BU.touroku('校庭', {
    B: function (ctx, row) {
      var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], y = row['地面'] + 0.03, W = ctx.waku((x0 + x1) / 2, y, (z0 + z1) / 2, 0), w = x1 - x0, d = z1 - z0;
      W.box(0, 0, 0, w + 4, 0.02, d + 4, '#c9b58e', { kind: 0 });
      if (row['サッカー専用']) {
        var F = row['サッカー専用'], fx0 = F.x[0] - (x0 + x1) / 2, fx1 = F.x[1] - (x0 + x1) / 2, fz0 = F.z[0] - (z0 + z1) / 2, fz1 = F.z[1] - (z0 + z1) / 2, fcx = (fx0 + fx1) / 2, fcz = (fz0 + fz1) / 2, SI = HZ.col('#f3efe4');
        var sen = function (ax, az, bx, bz) { var l = Math.hypot(bx - ax, bz - az); ctx.K.add(T.plane, W.mat((ax + bx) / 2, 0.034, (az + bz) / 2, l + 0.1, 0.1, 1, Math.atan2(-(bz - az), bx - ax)).multiply(new THREE.Matrix4().makeRotationX(-PI / 2)), SI, { kind: 2 }); };
        var maru = function (cx, cz, r, a0, a1, n) { for (var i = 0; i < n; i++) { var a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n; sen(cx + Math.cos(a) * r, cz + Math.sin(a) * r, cx + Math.cos(b) * r, cz + Math.sin(b) * r); } };
        sen(fx0, fz0, fx1, fz0); sen(fx0, fz1, fx1, fz1); sen(fx0, fz0, fx0, fz1); sen(fx1, fz0, fx1, fz1); sen(fx0, fcz, fx1, fcz);
        maru(fcx, fcz, 5, 0, PI * 2, 32); sen(fcx - 0.1, fcz, fcx + 0.1, fcz);
        [[fz0, 1], [fz1, -1]].forEach(function (g) {
          [[9, 9], [5, 3.5]].forEach(function (q) { var zz = g[0] + g[1] * q[1]; sen(fcx - q[0], g[0], fcx - q[0], zz); sen(fcx + q[0], g[0], fcx + q[0], zz); sen(fcx - q[0], zz, fcx + q[0], zz); });
          sen(fcx - 0.1, g[0] + g[1] * 6.5, fcx + 0.1, g[0] + g[1] * 6.5);
        });
        return;
      }
      W.geo(T.cyl24, 0, 0.004, 0, w * 0.6, 0.012, d * 0.74, '#d1bf99', { kind: 0 });
      W.geo(T.cyl16, -w / 2 + 9, 0.006, -1.5, 8, 0.012, 12, '#d3c29d', { kind: 0 });
      var R = BU.rnd(row);
      [[0.32, 0.4, 0.14], [0.32 + 2.4 / w, 0.4 + 2.4 / d, 0.1]].forEach(function (q, li) {
        var rx = w * q[0], rz = d * q[1];
        for (var k = 0; k < 64; k++) {
          if (R() < 0.12) continue;
          var a = k / 64 * PI * 2, b = (k + 1) / 64 * PI * 2;
          ctx.bou(W.pt(Math.cos(a) * rx, 0.02, Math.sin(a) * rz), W.pt(Math.cos(b) * rx, 0.02, Math.sin(b) * rz), q[2], li ? '#ebe5d6' : '#f3efe4', { kind: 2 });
        }
      });
      W.box(w * 0.32 + 1.2, 0.02, 0, 2.6, 0.012, 0.1, '#f3efe4', { kind: 2 });
      W.box(0, 0.02, 0, w * 0.5, 0.012, 0.08, '#efe9dc', { kind: 2 });
      if (!(HZ.hinshitsu && HZ.hinshitsu.namae === 'sp')) {
        var R5 = BU.rnd({ x: row.x[0] * 3.1, z: row.z[0] * 1.7 }), q5;
        for (q5 = 0; q5 < 3; q5++) {
          var rx5 = w * (0.32 - 0.012 * q5), rz5 = d * (0.4 - 0.012 * q5), a5 = 0.2 + q5 * 0.5;
          for (var k5 = 0; k5 < 10; k5++) { var u5 = a5 + k5 * 0.07, v5 = u5 + 0.07; ctx.bou(W.pt(Math.cos(u5) * rx5, 0.024, Math.sin(u5) * rz5), W.pt(Math.cos(v5) * rx5, 0.024, Math.sin(v5) * rz5), 0.05, '#b4a07a', { kind: 8 }); }
        }
        for (q5 = 0; q5 < 5; q5++) {
          var pxp = (R5() - 0.5) * w * 0.55, pzp = (R5() - 0.5) * d * 0.55, ps = 1.2 + R5() * 1.4;
          W.geo(T.cyl16, pxp, 0.006, pzp, ps * 1.15, 0.01, ps * 0.8, '#d7c7a5', { kind: 0 }); W.geo(T.cyl16, pxp, 0.009, pzp, ps * 0.85, 0.01, ps * 0.55, '#bda983', { kind: 0 });
        }
        for (q5 = 0; q5 < 30; q5++) { var sx = (R5() - 0.5) * w * 0.8, sz = (R5() - 0.5) * d * 0.8, ss = 0.05 + R5() * 0.07; W.geo(T.ball, sx, 0.02, sz, ss * 2, ss, ss * 1.6, R5() < 0.5 ? '#a8a092' : '#bdb4a2', { kind: 8 }); }
        W.box(w * 0.32 + 1.2, 0.024, 0, 2.6, 0.006, 0.1, '#d5cbb4', { kind: 8 }); W.box(0, 0.024, 0, w * 0.5, 0.006, 0.08, '#cfc5ae', { kind: 8 });
      }
    }
  });
  BU.touroku('校門', {
    B: function (ctx, row) {
      var y = row['地面'], W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      [-4.4, 4.4].forEach(function (x) {
        W.box(x, 0, 0, 0.8, 1.85, 0.8, '#ddd7cb', { kind: 4, moyou: 'タイル' });
        W.box(x, 1.85, 0, 0.92, 0.1, 0.92, '#c9c2b4', { kind: 4 });
      });
      [-1, 1].forEach(function (s) {
        W.box(s * 6.6, 0, -0.2, 3.6, 1.2, 0.35, '#ddd7cb', { kind: 4, moyou: 'タイル' });
        W.box(s * 6.6, 1.2, -0.2, 3.7, 0.06, 0.42, '#c9c2b4', { kind: 4 });
        W.geo(T.ball, s * 6.6, 1.15, -0.75, 3.4, 0.9, 0.9, '#7fae4e', { kind: 7 });
      });
      if (row['名前']) {
        W.box(-4.4, 0.32, 0.41, 0.42, 1.36, 0.03, '#e9e4d6', { kind: 8 });
        ctx.moji(row['名前'], 0.19, W.mat(-4.4, 1.0, 0.44, 1, 1, 1), { kumi: 0 });
      }
      W.box(4.4, 1.15, 0.41, 0.16, 0.24, 0.05, '#e4e6e3', { kind: 8 });
      W.box(4.4, 1.3, 0.44, 0.08, 0.06, 0.02, '#334048', { kind: 9 });
      for (var k = 0; k < 10; k++) {
        var gx = 3.35 - k * 0.11;
        W.box(gx, 0.1, -0.3, 0.025, 1.25, 0.025, '#8b969c', { kind: 8 });
        ctx.bou(W.pt(gx, 0.2, -0.3), W.pt(gx - 0.11, 1.25, -0.3), 0.018, '#9aa5ab', { kind: 8 });
        ctx.bou(W.pt(gx, 1.25, -0.3), W.pt(gx - 0.11, 0.2, -0.3), 0.018, '#9aa5ab', { kind: 8 });
      }
      W.box(2.25, 0, -0.3, 0.08, 1.4, 0.12, '#7c878d', { kind: 8 });
      W.box(2.25, 0, -0.3, 0.16, 0.12, 0.2, '#3a3f44', { kind: 8 });
      W.box(0, -0.02, -0.3, 8.0, 0.025, 0.08, '#9aa1a3', { kind: 8 });
      if (BU.moji.rect.gakkou_raikou) ctx.moji('gakkou_raikou', 0.9, W.mat(6.2, 0.75, -0.01, 1, 1, 1), { kumi: 0 });
      if (BU.moji.rect.gakkou_tobidashi) {
        W.box(-6.2, 0, 1.15, 0.05, 1.1, 0.05, '#9aa1a3', { kind: 8 });
        ctx.moji('gakkou_tobidashi', 0.62, W.mat(-6.2, 1.05, 1.19, 1, 1, 1), { kumi: 0 });
      }
    },
    atari: function (row, AT) {
      var y = row['地面'], rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot);
      [[-4.4, 0.8, 0], [4.4, 0.8, 0], [-6.6, 3.6, -0.2], [6.6, 3.6, -0.2]].forEach(function (q) { AT.kabe(row.x + q[0] * c + q[2] * s, row.z - q[0] * s + q[2] * c, rot, q[1], 0.8, y - 0.3, y + 1.85); });
      AT.kabe(row.x + 2.8 * c - 0.3 * s, row.z - 2.8 * s - 0.3 * c, rot, 1.2, 0.3, y - 0.3, y + 1.4);
    }
  });
  BU.touroku('学校のフェンス', {
    B: function (ctx, row) {
      var K = BU.kimari(row, '学校のフェンス', { '高さ': 1.8, '土台': 0.3 }), h = K['高さ'], db = K['土台'], y = row['地面'], P = row['線'];
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz); if (len < 0.05) continue;
        var rot = Math.atan2(-dz, dx), W = ctx.waku((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, rot);
        W.box(0, -0.1, 0, len + 0.15, db + 0.1, 0.15, '#d3cec4', { kind: 1, moyou: 'コンクリート' });
        ctx.K.add(T.plane, W.mat(0, db + h / 2, 0, len, h, 1), HZ.col('#6b8f7c'), { mat: 'ami', kind: 8, uvRect: [0, 0, len * 2, h * 2] });
        ctx.bou(W.pt(-len / 2, db + h, 0), W.pt(len / 2, db + h, 0), 0.045, '#5f8371', { kind: 8 });
        var n = Math.max(1, Math.round(len / 2.4));
        for (var k = 0; k <= n; k++) { var t = -len / 2 + len * k / n; W.box(t, db, 0, 0.055, h + 0.04, 0.055, '#577b69', { kind: 8 }); }
      }
    },
    atari: function (row, AT) { var y = row['地面'], h = BU.kimari(row, '学校のフェンス', { '高さ': 1.8, '土台': 0.3 }); AT.sen(row['線'], 0.15, function () { return y - 0.3; }, function () { return y + h['高さ'] + h['土台']; }); }
  });
  function hako(row, AT, L, D, H) { var y = row['地面']; AT.kabe(row.x, row.z, BU.muki(row['向き']), L, D, y - 0.3, y + H); }
  function ookiWaku(ctx, row) {
    var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), s = row['大きさ'] || 1;
    if (s !== 1) W.F.multiply(new THREE.Matrix4().makeScale(s, s, s));
    return W;
  }
  BU.touroku('学校の朝礼台', {
    B: function (ctx, row) {
      var W = ookiWaku(ctx, row);
      W.box(0, 1.0, 0, 2.6, 0.08, 1.7, '#e9e7e0', { kind: 8 });
      W.box(0, 0.2, 0.84, 2.6, 0.8, 0.04, '#f2f0ea', { kind: 8 });
      W.box(0, 0.2, 0.86, 2.6, 0.1, 0.02, '#4f8f6f', { kind: 8 });
      W.box(0, 0.9, 0.86, 2.6, 0.08, 0.02, '#4f8f6f', { kind: 8 });
      [[-1.25, 0.8], [1.25, 0.8], [-1.25, -0.8], [1.25, -0.8]].forEach(function (q) { W.box(q[0], 0, q[1], 0.08, 1.0, 0.08, '#9aa3a6', { kind: 8 }); });
      [-1.27, 1.27].forEach(function (x) { W.box(x, 0.2, 0, 0.04, 0.8, 1.66, '#eceae4', { kind: 8 }); });
      for (var s = 0; s < 3; s++) W.box(0, 0.3 * s, -0.85 - 0.25 * (2 - s), 0.9, 0.06, 0.25, '#b9bfc1', { kind: 8 });
      [-1.25, 1.25].forEach(function (x) { W.box(x, 1.08, -0.82, 0.04, 0.75, 0.04, '#9aa3a6', { kind: 8 }); });
      W.box(0, 1.8, -0.82, 2.54, 0.04, 0.04, '#9aa3a6', { kind: 8 });
    },
    atari: function (row, AT) { var s = row['大きさ'] || 1; hako(row, AT, 2.7 * s, 1.8 * s, 1.1 * s); }
  });
  BU.touroku('学校の国旗の柱', {
    B: function (ctx, row) {
      var y = row['地面'];
      [0, 1.4].forEach(function (dz) {
        var x = row.x, z = row.z + dz, h = dz ? 9.2 : 10;
        ctx.bou(new V3(x, y, z), new V3(x, y + h, z), 0.11, '#f1f1ec', { kind: 8 });
        var W = ctx.waku(x, y, z, 0); W.geo(T.ball, 0, h, 0, 0.18, 0.18, 0.18, '#d8b24a', { kind: 8 });
        W.geo(T.cyl8, 0, 0, 0, 0.5, 0.35, 0.5, '#cfcac0', { kind: 1 });
        ctx.bou(new V3(x + 0.07, y + 1.2, z), new V3(x + 0.07, y + h - 0.1, z), 0.012, '#d9d6cc', { kind: 8 });
      });
    },
    atari: function (row, AT) { AT.hashira(row.x, row.z, 0.25, row['地面'], row['地面'] + 1); AT.hashira(row.x, row.z + 1.4, 0.25, row['地面'], row['地面'] + 1); }
  });
  BU.touroku('学校の50m走のコース', {
    B: function (ctx, row) {
      var R = BU.rnd(row), y = row['地面'] + 0.05, X = row.x, Z = row.z, n = row['組'] || 4, w = (X[1] - X[0]) / n, z0 = Math.min(Z[0], Z[1]), z1 = Math.max(Z[0], Z[1]);
      var W = ctx.waku(0, y, 0, 0), C = '#f1ece0';
      for (var i = 0; i <= n; i++) {
        var x = X[0] + w * i;
        for (var zz = z0; zz < z1; zz += 2.5) if (R() > 0.1) W.box(x, 0, zz + 1.25, 0.06, 0.012, 2.5, R() < 0.2 ? '#e2dccd' : C, { kind: 2 });
      }
      W.box((X[0] + X[1]) / 2, 0, Z[0], X[1] - X[0] + 0.06, 0.012, 0.08, C, { kind: 2 });
      W.box((X[0] + X[1]) / 2, 0, Z[1], X[1] - X[0] + 0.06, 0.012, 0.1, C, { kind: 2 });
      W.box((X[0] + X[1]) / 2, 0, Z[1] + (Z[1] > Z[0] ? 0.25 : -0.25), X[1] - X[0] + 0.06, 0.012, 0.06, C, { kind: 2 });
      for (var k = 1; k < 5; k++) { var zk = Z[0] + (Z[1] - Z[0]) * k / 5; W.box(X[0] - 0.35, 0, zk, 0.5, 0.012, 0.06, C, { kind: 2 }); W.box(X[1] + 0.35, 0, zk, 0.5, 0.012, 0.06, C, { kind: 2 }); }
      for (var j = 0; j < n; j++) for (var m = 0; m <= j; m++) W.box(X[0] + w * (j + 0.5) + (m - j / 2) * 0.16, 0, Z[0] + (Z[1] > Z[0] ? -0.6 : 0.6), 0.09, 0.012, 0.09, C, { kind: 2 });
    }
  });
  BU.touroku('校庭の線', {
    B: function (ctx, row) {
      var P = row['線'], y = row['地面'] + 0.05, W = ctx.waku(0, y, 0, 0), a = P[0], b = P[1];
      ctx.bou(new THREE.Vector3(a[0], y + 0.01, a[1]), new THREE.Vector3(b[0], y + 0.01, b[1]), 0.1, '#f3efe4', { kind: 2 });
      [a, b].forEach(function (p, i) {
        var dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ox = (i ? 1 : -1) * dx / L * 0.5, oz = (i ? 1 : -1) * dz / L * 0.5, px = p[0] + ox, pz = p[1] + oz;
        W.box(px, -0.05, pz, 0.36, 0.08, 0.36, '#8a8f92', { kind: 8 });
        W.box(px, 0, pz, 0.05, 1.6, 0.05, '#e9e6de', { kind: 8 });
        W.box(px + 0.22, 1.25, pz, 0.4, 0.3, 0.01, i ? '#d4544a' : '#f4f2ea', { kind: 8 });
      });
    },
    atari: function (row, AT) { var P = row['線'], a = P[0], b = P[1], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); [[a, -1], [b, 1]].forEach(function (q) { AT.hashira(q[0][0] + q[1] * dx / L * 0.5, q[0][1] + q[1] * dz / L * 0.5, 0.18, row['地面'], row['地面'] + 1.6); }); }
  });
  BU.touroku('学校の体育倉庫', {
    B: function (ctx, row) {
      var L = row['長さ'] || 5, D = row['奥行き'] || 3.5, H = 2.6, W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き']));
      W.box(0, 0, 0, L + 0.3, 0.12, D + 0.3, '#c3bdb0', { kind: 1 });
      W.box(0, 0.12, 0, L, H, D, '#d7d9d2', { kind: 4, moyou: '波板' });
      W.box(0, H + 0.12, -0.15, L + 0.5, 0.18, D + 0.6, '#8b9a8e', { kind: 5, rot: 0 });
      W.men('f', D / 2 + 0.01, 0, 0.12, L * 0.62, 2.1, '#aeb6b0', { kind: 4 });
      for (var i = 1; i < 14; i++) W.men('f', D / 2 + 0.015, 0, 0.12 + i * 0.15, L * 0.62, 0.012, '#8f9892', { kind: 8 });
      W.men('f', D / 2 + 0.02, 0, 2.3, 1.0, 0.22, '#f0ede4', { kind: 8 });
      var lx = L / 2 - 0.5, lz = D / 2 + 0.55;
      W.box(lx, 0.16, lz, 0.32, 0.3, 0.52, '#3f7fbf', { kind: 8 });
      W.box(lx, 0.46, lz, 0.34, 0.03, 0.54, '#2f5f8f', { kind: 8 });
      [[-0.17, -0.2], [0.17, -0.2], [0, 0.24]].forEach(function (q) { W.geo(T.cyl16, lx + q[0], 0.0, lz + q[1], 0.18, 0.18, 0.04, '#33383b', { kind: 8, rz: PI / 2 }); });
      ctx.bou(W.pt(lx, 0.46, lz - 0.25), W.pt(lx, 0.95, lz - 0.7), 0.025, '#c7ccce', { kind: 8 });
      W.box(lx, 0.93, lz - 0.7, 0.34, 0.03, 0.03, '#33383b', { kind: 8 });
      W.box(lx, 0.002, lz + 0.35, 0.06, 0.008, 0.5, '#f3efe4', { kind: 2 });
    },
    atari: function (row, AT) { var L = row['長さ'] || 5, D = row['奥行き'] || 3.5; AT.hakoAtari({ x: row.x, z: row.z, '向き': row['向き'], '長さ': L + 0.3, '奥行き': D + 0.3, '高さ': 2.9, '地面': row['地面'] }); }
  });
  BU.touroku('学校のうんてい', {
    B: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), L = 4.2, H = 2.0, Wd = 0.6;
      [-L / 2, L / 2].forEach(function (x) { [-Wd / 2, Wd / 2].forEach(function (z) { W.box(x, 0, z, 0.08, H, 0.08, '#3f9a6a', { kind: 8 }); }); W.box(x, H - 0.25, 0, 0.06, 0.06, Wd, '#3f9a6a', { kind: 8 }); });
      [-Wd / 2, Wd / 2].forEach(function (z) { ctx.bou(W.pt(-L / 2, H, z), W.pt(L / 2, H, z), 0.05, '#3f9a6a', { kind: 8 }); });
      for (var i = 0; i <= 12; i++) { var x = -L / 2 + 0.15 + (L - 0.3) * i / 12; ctx.bou(W.pt(x, H, -Wd / 2), W.pt(x, H, Wd / 2), 0.03, '#e0b73c', { kind: 8 }); }
      [-L / 2, L / 2].forEach(function (x) { for (var s = 0; s < 4; s++) W.box(x + (x < 0 ? -0.18 : 0.18), 0.3 + s * 0.4, 0, 0.04, 0.04, Wd, '#3f9a6a', { kind: 8 }); });
    },
    atari: function (row, AT) { var rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot); [-2.1, 2.1].forEach(function (lx) { [-0.3, 0.3].forEach(function (lz) { AT.hashira(row.x + lx * c + lz * s, row.z - lx * s + lz * c, 0.06, row['地面'], row['地面'] + 2.0); }); }); }
  });
  BU.touroku('学校の鉄棒', {
    B: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), hs = row['段'] || [1.0, 1.2, 1.4], bw = row['はば'] || 1.6, cols = ['#d4544a', '#3f7fbf', '#e0b73c'];
      var x = -hs.length * bw / 2, hcol = function (h) { return cols[Math.max(0, Math.min(2, Math.round((h - 1.0) / 0.2)))]; };
      if (row['砂']) W.box(0, 0.005, 0, hs.length * bw + 1.0, 0.015, 2.6, '#dccca4', { kind: 0 });
      hs.forEach(function (h, i) {
        var pt = bw > 1.6 ? 0.1 : 0.09;
        W.box(x, 0, 0, pt, h, pt, hcol(h), { kind: 8 });
        ctx.bou(W.pt(x, h - 0.03, 0), W.pt(x + bw, h - 0.03, 0), bw > 1.6 ? 0.04 : 0.035, '#c7ccce', { kind: 8 });
        x += bw;
        W.box(x, 0, 0, pt, Math.max(h, hs[i + 1] || 0), pt, hcol(Math.max(h, hs[i + 1] || 0)), { kind: 8 });
      });
    },
    atari: function (row, AT) { var rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), hs = row['段'] || [1.0, 1.2, 1.4], bw = row['はば'] || 1.6; for (var q = 0; q <= hs.length; q++) { var lx = -hs.length * bw / 2 + q * bw; AT.hashira(row.x + lx * c, row.z - lx * s, 0.06, row['地面'], row['地面'] + 1.5); } }
  });
  BU.touroku('学校ののぼり棒', {
    B: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), H = 4.5;
      [-2.2, 2.2].forEach(function (x) { W.box(x, 0, 0, 0.12, H, 0.12, '#d4544a', { kind: 8 }); });
      W.box(0, H - 0.1, 0, 4.5, 0.12, 0.12, '#d4544a', { kind: 8 });
      for (var i = 0; i < 6; i++) ctx.bou(W.pt(-1.75 + i * 0.7, 0, 0), W.pt(-1.75 + i * 0.7, H - 0.1, 0), 0.04, '#d8dcdc', { kind: 8 });
    },
    atari: function (row, AT) { hako(row, AT, 4.5, 0.3, 4.5); }
  });
  BU.touroku('学校のジャングルジム', {
    B: function (ctx, row) {
      var y = row['地面'], n = row['数'] || 4, s = row['間'] || 0.75, o = -(n - 1) * s / 2, cols = ['#d4544a', '#e0b73c', '#3f7fbf', '#4f9a62'];
      for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) for (var k = 0; k < n; k++) {
        var p = new V3(row.x + o + i * s, y + k * s, row.z + o + j * s), c = cols[(i + j + k) % 4];
        if (i < n - 1) ctx.bou(p, new V3(p.x + s, p.y, p.z), 0.035, c, { kind: 8 });
        if (j < n - 1) ctx.bou(p, new V3(p.x, p.y, p.z + s), 0.035, c, { kind: 8 });
        if (k < n - 1) ctx.bou(p, new V3(p.x, p.y + s, p.z), 0.035, c, { kind: 8 });
      }
    },
    atari: function (row, AT) { var L = ((row['数'] || 4) - 1) * (row['間'] || 0.75); AT.kabe(row.x, row.z, 0, L + 0.05, L + 0.05, row['地面'] - 0.3, row['地面'] + L + 0.05); }
  });
  BU.touroku('学校の砂場', {
    B: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, 0), L = row['長さ'] || 4.0, D = row['奥行き'] || 3.0;
      W.box(0, 0, 0, L, 0.06, D, '#ddcfa8', { kind: 0 });
      [[0, D / 2, L + 0.2, 0.18], [0, -D / 2, L + 0.2, 0.18], [L / 2, 0, 0.18, D + 0.2], [-L / 2, 0, 0.18, D + 0.2]].forEach(function (q) { W.box(q[0], 0, q[1], q[2], 0.25, q[3], '#a98a64', { kind: 8, moyou: '板張り' }); });
      W.geo(T.ball0, 0.6, 0.02, 0.3, 1.1, 0.25, 0.9, '#d3c49c', { kind: 0 });
      if (L > 4.5) {
        W.geo(T.ball0, -L * 0.25, 0.02, -D * 0.15, 1.6, 0.45, 1.3, '#d6c79f', { kind: 0 });
        W.geo(T.cyl8, L * 0.3, 0.05, D * 0.25, 0.22, 0.2, 0.22, '#3f7fbf', { kind: 8 });
        W.box(L * 0.3 + 0.35, 0.06, D * 0.25 - 0.1, 0.1, 0.02, 0.32, '#e0b73c', { kind: 8 });
      }
    }
  });
  BU.touroku('学校のボールかご', {
    B: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), w = 0.9, d = 0.6, h = 0.95, G2 = '#9aa3a6';
      [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]].forEach(function (q) { W.box(q[0], 0.1, q[1], 0.035, h - 0.1, 0.035, G2, { kind: 8 }); W.geo(T.cyl8, q[0], 0, q[1], 0.09, 0.1, 0.09, '#3a3e42', { kind: 8 }); });
      [0.12, h].forEach(function (yy) { W.box(0, yy, -d / 2, w, 0.03, 0.03, G2, { kind: 8 }); W.box(0, yy, d / 2, w, 0.03, 0.03, G2, { kind: 8 }); W.box(-w / 2, yy, 0, 0.03, 0.03, d, G2, { kind: 8 }); W.box(w / 2, yy, 0, 0.03, 0.03, d, G2, { kind: 8 }); });
      ctx.K.add(T.plane, W.mat(0, 0.55, d / 2, w, 0.85, 1, 0), HZ.col('#c8ccce'), { mat: 'ami', kind: 8, uvRect: [0, 0, 3, 3] });
      ctx.K.add(T.plane, W.mat(0, 0.55, -d / 2, w, 0.85, 1, 0), HZ.col('#c8ccce'), { mat: 'ami', kind: 8, uvRect: [0, 0, 3, 3] });
      ctx.K.add(T.plane, W.mat(w / 2, 0.55, 0, d, 0.85, 1, PI / 2), HZ.col('#c8ccce'), { mat: 'ami', kind: 8, uvRect: [0, 0, 2, 3] });
      ctx.K.add(T.plane, W.mat(-w / 2, 0.55, 0, d, 0.85, 1, PI / 2), HZ.col('#c8ccce'), { mat: 'ami', kind: 8, uvRect: [0, 0, 2, 3] });
      var B = row['ボール'] || 'サッカー', R = BU.rnd(row), cs = B === 'ドッジ' ? ['#e8603a', '#3f7fbf', '#f0c23a'] : ['#f6f5f0', '#f6f5f0', '#e8e4d8'];
      for (var i = 0; i < 9; i++) { var bx = (i % 3 - 1) * 0.26, bz = (((i / 3) | 0) % 2 ? 0.12 : -0.12), by = 0.25 + ((i / 6) | 0) * 0.22 + R() * 0.05; W.geo(T.ball, bx + (R() - 0.5) * 0.05, by + 0.11, bz, 0.22, 0.22, 0.22, cs[i % cs.length], { kind: 8 }); }
    },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), 0.95, 0.65, row['地面'] - 0.2, row['地面'] + 1.0); }
  });
  BU.touroku('学校のタイヤ', {
    B: function (ctx, row) {
      var y = row['地面'], cols = ['#d4544a', '#e0b73c', '#3f7fbf', '#f1efe8', '#4f9a62', '#d4544a'];
      for (var i = 0; i < 6; i++) {
        var W = ctx.waku(row.x + (i - 2.5) * 0.85, y, row.z, 0);
        W.geo(T.cyl16, 0, 0.27, 0, 0.62, 0.62, 0.22, cols[i], { kind: 8, rx: PI / 2 });
        W.geo(T.cyl16, 0, 0.27, -0.005, 0.36, 0.36, 0.23, '#6b5e4e', { kind: 8, rx: PI / 2 });
      }
    }
  });
  BU.touroku('学校の通路と点字ブロック', {
    B: function (ctx, row) {
      var P = row['線'] || [], y = row['地面'] + 0.03, hw = (row['通路のはば'] || 1.5) / 2, KI = '#e8c32a', KI2 = '#d9b21f';
      function seg(a, b, w, y0, y1, c, kind) {
        var x0 = Math.min(a[0], b[0]) - w, x1 = Math.max(a[0], b[0]) + w, z0 = Math.min(a[1], b[1]) - w, z1 = Math.max(a[1], b[1]) + w;
        box(ctx, x0, x1, y0, y1, z0, z1, c, { kind: kind });
      }
      var pathFrom = row['通路のはじめ'] || 1;
      for (var i = 0; i + 1 < P.length; i++) {
        if (i >= pathFrom - 1) seg(P[i], P[i + 1], hw, y, y + 0.045, '#cfcac0', 2);
        seg(P[i], P[i + 1], 0.15, y + 0.045, y + 0.058, KI, 2);
        var dx = P[i + 1][0] - P[i][0], along = Math.abs(dx) > 0.01;
        seg(P[i], P[i + 1], 0.02, y + 0.058, y + 0.062, KI2, 2);
      }
      P.forEach(function (p) { box(ctx, p[0] - 0.3, p[0] + 0.3, y + 0.045, y + 0.06, p[1] - 0.3, p[1] + 0.3, KI, { kind: 2 }); });
      P.forEach(function (p) { box(ctx, p[0] - 0.3, p[0] + 0.3, y + 0.06, y + 0.064, p[1] - 0.01, p[1] + 0.01, KI2, { kind: 2 }); box(ctx, p[0] - 0.01, p[0] + 0.01, y + 0.06, y + 0.064, p[1] - 0.3, p[1] + 0.3, KI2, { kind: 2 }); });
      if (row['インターホン']) { var q = row['インターホン']; box(ctx, q[0] - 0.08, q[0] + 0.08, q[1], q[1] + 0.24, q[2] - 0.05, q[2], '#e4e6e3', { kind: 8 }); box(ctx, q[0] - 0.04, q[0] + 0.04, q[1] + 0.15, q[1] + 0.21, q[2] - 0.01, q[2] + 0.005, '#334048', { kind: 9 }); }
    }
  });
  BU.touroku('学校の百葉箱', {
    B: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, PI);
      [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].forEach(function (q) { W.box(q[0], 0, q[1], 0.06, 1.15, 0.06, '#f4f3ee', { kind: 8 }); });
      W.box(0, 1.1, 0, 0.72, 0.72, 0.72, '#f6f5ef', { kind: 8 });
      for (var k = 0; k < 6; k++) W.box(0, 1.16 + k * 0.1, 0.37, 0.66, 0.02, 0.02, '#dcdbd4', { kind: 8 });
      W.geo(T.gable, 0, 1.82, 0, 0.9, 0.18, 0.9, '#f1f0ea', { kind: 5 });
      for (var s = 0; s < 3; s++) W.box(0, 0.25 * s, 0.55 + 0.18 * (2 - s), 0.4, 0.04, 0.18, '#e9e8e2', { kind: 8 });
    },
    atari: function (row, AT) { AT.kabe(row.x, row.z, 0, 0.8, 0.8, row['地面'] - 0.3, row['地面'] + 1.9); }
  });
  BU.touroku('学校のサッカーゴール', {
    B: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), w = 5, h = 2.15, d = 1.5;
      [-w / 2, w / 2].forEach(function (x) { W.box(x, 0, 0, 0.09, h, 0.09, '#f4f3ee', { kind: 8 }); ctx.bou(W.pt(x, h, 0), W.pt(x, 0.05, -d), 0.04, '#e9e8e2', { kind: 8 }); });
      W.box(0, h, 0, w + 0.09, 0.09, 0.09, '#f4f3ee', { kind: 8 });
      W.box(0, 0, -d, w, 0.05, 0.05, '#d8d8d2', { kind: 8 });
      var net = { mat: 'ami', kind: 8 };
      ctx.K.add(T.plane, W.mat(0, h / 2, -d * 0.55, w, h * 1.1, 1, 0).multiply(new THREE.Matrix4().makeRotationX(-0.6)), HZ.col('#f2f2ee'), { mat: 'ami', kind: 8, uvRect: [0, 0, w * 1.4, h * 1.4] });
      [-w / 2, w / 2].forEach(function (x) { ctx.K.add(T.plane, W.mat(x, h * 0.42, -d * 0.45, 1, h * 0.84, d * 0.9, PI / 2), HZ.col('#f2f2ee'), { mat: 'ami', kind: 8, uvRect: [0, 0, 2, 2] }); });
    },
    atari: function (row, AT) { var rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot); [-2.5, 2.5].forEach(function (lx) { AT.hashira(row.x + lx * c, row.z - lx * s, 0.08, row['地面'], row['地面'] + 2.2); }); }
  });
  BU.touroku('学校の防球ネット', {
    B: function (ctx, row) {
      var P = row['線'], y = row['地面'], H = row['高さ'] || 8;
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz), W = ctx.waku((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, Math.atan2(-dz, dx));
        ctx.K.add(T.plane, W.mat(0, H / 2 + 0.3, 0, len, H - 0.6, 1), HZ.col('#4f7e66'), { mat: 'ami', kind: 8, uvRect: [0, 0, len * 0.9, H * 0.9] });
        var n = Math.max(1, Math.round(len / 6));
        for (var k = 0; k <= n; k++) W.box(-len / 2 + len * k / n, 0, 0, 0.16, H, 0.16, '#8f9a9c', { kind: 8 });
        W.box(0, H - 0.1, 0, len, 0.08, 0.08, '#8f9a9c', { kind: 8 });
      }
    },
    atari: function (row, AT) { var y = row['地面']; AT.sen(row['線'], 0.2, function () { return y - 0.3; }, function () { return y + 2; }); }
  });
  BU.touroku('学校の花壇', {
    B: function (ctx, row) {
      var R = BU.rnd(row), L = row['長さ'], D = row['奥行き'], W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き']));
      [[0, D / 2, L + 0.2, 0.12], [0, -D / 2, L + 0.2, 0.12], [L / 2, 0, 0.12, D], [-L / 2, 0, 0.12, D]].forEach(function (q) { W.box(q[0], 0, q[1], q[2], 0.28, q[3], '#b4664a', { kind: 8, moyou: 'ブロック塀' }); });
      W.box(0, 0, 0, L, 0.22, D, '#7a5a42', { kind: 0 });
      var FL = ['#f0b532', '#e8743a', '#d9453f', '#f4efe2', '#9b6fc2', '#f39ab0'];
      for (var x = -L / 2 + 0.3; x < L / 2 - 0.2; x += 0.42 + R() * 0.15) {
        var z = (R() - 0.5) * (D - 0.5), c = FL[(R() * FL.length) | 0];
        W.geo(T.ball0, x, 0.2, z, 0.32, 0.3, 0.32, '#5f8f47', { kind: 7 });
        W.geo(T.ball0, x, 0.38, z, 0.24, 0.16, 0.24, c, { kind: 7 });
      }
      if (row['札']) { W.box(-L / 2 + 0.9, 0, D / 2 + 0.08, 0.04, 0.55, 0.04, '#c9a77c', { kind: 8 }); ctx.moji(row['札'], 0.62, W.mat(-L / 2 + 0.9, 0.62, D / 2 + 0.11, 1, 1, 1), { kumi: 0 }); }
    }
  });
  BU.touroku('学校の飼育小屋', {
    B: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き']));
      W.box(0, 0, 0, 3.4, 0.2, 2.2, '#c9c3b6', { kind: 1 });
      W.box(0, 0.2, -0.55, 3.4, 2.1, 1.1, '#c9a77c', { kind: 4, moyou: '板張り' });
      [-1.68, 1.68].forEach(function (x) { W.box(x, 0.2, 0.55, 0.06, 2.0, 1.1, '#b48e62', { kind: 8 }); });
      ctx.K.add(T.plane, W.mat(0, 1.2, 1.1, 3.3, 1.9, 1), HZ.col('#6e7a74'), { mat: 'ami', kind: 8, uvRect: [0, 0, 4, 2.4] });
      W.box(0, 0.2, 1.08, 3.4, 0.25, 0.06, '#b48e62', { kind: 8 });
      W.box(0.9, 0.2, 1.1, 0.9, 1.9, 0.04, '#b9946a', { kind: 8 });
      W.yane('片流れ', 0, 2.25, 0, 3.4, 2.2, 0.45, '#7b8590', { noki: 0.25 });
      W.box(-0.9, 0.2, 0.3, 0.8, 0.5, 0.5, '#9db0bc', { kind: 8 }); W.box(-0.2, 0.2, 0.4, 0.5, 0.35, 0.4, '#d9c79a', { kind: 8 });
    },
    atari: function (row, AT) { hako(row, AT, 3.5, 2.3, 2.4); }
  });
  BU.touroku('学校の木', {
    B: function (ctx, row) {
      var K = BU.kimari(row, '学校の木', { '葉の色': ['#9cc764', '#8dbb58', '#a9d070'], '幹の色': '#7b5d45' }), R = BU.rnd(row), s = row['大きさ'] || 1, y = row['地面'];
      var W = ctx.waku(row.x, y, row.z, R() * PI * 2), leaf = K['葉の色'], kz = row['種類'] === 'けやき';
      var H = (kz ? 8.0 : 4.6) * s * (0.92 + R() * 0.16), cr = (kz ? 3.6 : 3.2) * s * (0.9 + R() * 0.2), cy = H * (kz ? 0.78 : 0.74), ry = cr * (kz ? 0.85 : 0.6) * (0.9 + R() * 0.2);
      var lean = (R() - 0.5) * cr * 0.5, lz = (R() - 0.5) * cr * 0.4;
      if (BU.fuyu()) { BU.kareki(ctx, W, R, { x: lean * 0.3, z: lz * 0.3, H: H * 1.02, cr: cr * 1.05, d: 0.36 * s, bark: K['幹の色'], eda: kz ? 6 : 5, houki: kz, full: true }); return; }
      W.geo(T.cyl8, 0, 0, 0, 0.36 * s, H * 0.55, 0.36 * s, K['幹の色'], { kind: 7 });
      for (var b = 0; b < 4; b++) { var a = b / 4 * PI * 2 + R(); ctx.bou(W.pt(0, H * 0.4, 0), W.pt(Math.cos(a) * cr * 0.55 + lean, cy - ry * 0.2, Math.sin(a) * cr * 0.55 + lz), 0.13 * s, K['幹の色'], { kind: 7 }); }
      W.geo(T.ball, lean * 0.5, cy - ry * 0.75, lz * 0.5, cr * 1.5, ry * 1.4, cr * 1.4, leaf[1], { kind: 7 });
      var n = kz ? 22 : 18;
      for (var i = 0; i < n; i++) {
        var th = i * 2.399 + R() * 0.5, ph = Math.acos(1 - 1.7 * (i + 0.5) / n), sx = Math.sin(ph), cyy = Math.cos(ph);
        var rr = cr * (0.62 + R() * 0.3);
        var px = Math.cos(th) * sx * rr + lean, pz = Math.sin(th) * sx * rr + lz, py = cy + cyy * ry * 0.8 - ry * 0.2;
        var big = R() < 0.3, sz = cr * (big ? 0.62 + R() * 0.2 : 0.3 + R() * 0.26);
        W.geo(T.ball, px, py - sz * 0.3, pz, sz * (0.9 + R() * 0.25), sz * (0.65 + R() * 0.25), sz * (0.9 + R() * 0.25), leaf[cyy > 0.5 ? 2 : (cyy < -0.1 ? 0 : (R() < 0.5 ? 0 : 1))], { kind: 7 });
      }
      var R2 = BU.rnd({ id: (row.id || 'ki') + '_shita' });
      for (var d = 0; d < 5; d++) { var da = R2() * PI * 2, dr = cr * (0.15 + R2() * 0.8), dw = 0.45 + R2() * 0.55; W.geo(T.cyl16, Math.cos(da) * dr, 0.1, Math.sin(da) * dr, dw, 0.006, dw * (0.7 + R2() * 0.3), HZ.yuragi('#d9e08c', d * 0.4, 0.03), { kind: 2, mat: 'usui', tane: 0 }); }
      if (!kz) for (var h = 0; h < 24; h++) { var ha = R2() * PI * 2, hr = cr * (0.2 + R2() * 1.05); W.box(Math.cos(ha) * hr, 0.11, Math.sin(ha) * hr, 0.17 + R2() * 0.08, 0.004, 0.1 + R2() * 0.05, HZ.yuragi(h % 3 ? '#f1ccd6' : '#f7dfe4', h * 0.3, 0.02), { kind: 2, tane: 0, rot: R2() * PI }); }
    },
    C: function (ctx, row) {
      var K = BU.kimari(row, '学校の木', { '葉の色': ['#9cc764', '#8dbb58', '#a9d070'], '幹の色': '#7b5d45' }), R = BU.rnd(row), s = row['大きさ'] || 1, y = row['地面'];
      var W = ctx.waku(row.x, y, row.z, 0), leaf = K['葉の色'], kz = row['種類'] === 'けやき';
      var H = (kz ? 8.0 : 4.6) * s, cr = (kz ? 3.6 : 3.2) * s, cy = H * (kz ? 0.78 : 0.74), ry = cr * (kz ? 0.85 : 0.6);
      if (BU.fuyu()) { BU.kareki(ctx, W, R, { H: H, cr: cr, d: 0.36 * s, bark: K['幹の色'], eda: 4, houki: kz, full: false }); return; }
      W.geo(T.cyl8, 0, 0, 0, 0.36 * s, H * 0.55, 0.36 * s, K['幹の色'], { kind: 7 });
      W.geo(T.ball, 0, cy - ry * 0.75, 0, cr * 1.7, ry * 1.5, cr * 1.6, leaf[1], { kind: 7 });
      W.geo(T.ball, cr * 0.2, cy - ry * 0.1, -cr * 0.1, cr * 1.0, ry * 0.9, cr * 1.0, leaf[2], { kind: 7 });
    },
    atari: function (row, AT) { AT.hashira(row.x, row.z, 0.25 * (row['大きさ'] || 1), row['地面'], row['地面'] + 3); }
  });
})();
