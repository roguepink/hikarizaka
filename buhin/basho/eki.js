(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3, M4 = THREE.Matrix4;
  (function () {
    try {
      var S = HZ.S, E = S && S.basho && S.basho.eki, M = S && S.moji && S.moji['字'];
      if (E && E['字'] && M) Object.keys(E['字']).forEach(function (k) { if (!M[k]) M[k] = E['字'][k]; });
    } catch (e) { console.warn('駅の字を足せない', e); }
  })();
  var C = {
    kabe: '#ece3cf', koshi: '#b9b2a2', habaki: '#8f8a80', waku: '#b7bec2', garasu: '#c2d5df', kumori: '#dfe6e3',
    yane: '#4a5a4c', kasagi: '#d6d0c2', tetsu: '#7f8f88', tetsuK: '#5f6d68', hari: '#8d969a', konk: '#cfcac0', konkK: '#a9a397',
    home: '#cfcac0', fuchi: '#ece9e1', tenji: '#e8c32a', tenjiK: '#d9b21f', saku: '#7d8a93', ami: '#6f8e7c',
    asufa: '#6a6a68', hakusen: '#e9e8e2', tairu: '#cfc2a4', enseki: '#c9c5bb', tsuchi: '#6b5a45', midori: '#4f7a45', midori2: '#5f8a4a',
    tsutsuji: '#e06a8e', tsutsuji2: '#d84a5a', akari: '#f4f6ff', denkyuu: '#ffe9b0', post: '#c8352a', fumiY: '#f0c43a', fumiK: '#2a2a2a'
  };
  var GARASU = { mat: 'usui', kind: 9 };
  var AKARI7 = { kind: 9, kumi: 7, tane: 0 };
  function o8(x) { var o = { kind: 8 }; for (var k in x) o[k] = x[k]; return o; }
  function rndOf(row, n) { var R = BU.rnd(row); for (var i = 0; i < (n || 0); i++) R(); return R; }
  var _xa = new V3(), _ya = new V3(), _za = new V3(), _up = new V3(0, 1, 0);
  function ita(ctx, a, b, w, t, cl, o) {
    _za.subVectors(b, a); var L = _za.length(); if (L < 1e-4) return; _za.multiplyScalar(1 / L);
    _xa.crossVectors(_up, _za); if (_xa.lengthSq() < 1e-6) _xa.set(1, 0, 0); _xa.normalize(); _ya.crossVectors(_za, _xa).normalize();
    var m = new M4().makeBasis(_xa, _ya, _za); m.setPosition((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    m.multiply(new M4().makeScale(w, t, L)); m.multiply(new M4().makeTranslation(0, -0.5, 0));
    ctx.K.add(T.box, m, ctx.col(cl), o || { kind: 8 });
  }
  function men4(ctx, p0, p1, p2, p3, cl, o) {
    var P = [p0, p1, p2, p0, p2, p3], pos = [], nrm = [], uv = [];
    var e1 = new V3().subVectors(p1, p0), e2 = new V3().subVectors(p3, p0), n = new V3().crossVectors(e1, e2).normalize();
    P.forEach(function (p) { pos.push(p.x, p.y, p.z); nrm.push(n.x, n.y, n.z); uv.push(0, 0); });
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    var oo = {}; for (var k in (o || {})) oo[k] = o[k]; if (!oo.mat) oo.mat = 'kabe2';
    ctx.K.add(g, new M4(), ctx.col(cl), oo);
  }
  function fuda(ctx, W, id, w, lx, ly, lz, rot, ryou, kumi) {
    if (!id) return;
    ctx.moji(id, w, W.mat(lx, ly, lz, 1, 1, 1, rot || 0), { kumi: kumi || 5 });
    if (ryou) {
      var r = rot || 0, dx = Math.sin(r) * 0.012, dz = Math.cos(r) * 0.012;
      ctx.moji(id, w, W.mat(lx - dx * 2, ly, lz - dz * 2, 1, 1, 1, r + Math.PI), { kumi: kumi || 5 });
    }
  }
  function mojiH(id, w) { return w / ctx0Tate(id); }
  function ctx0Tate(id) { if (id && id.indexOf('moji:') === 0) id = id.slice(5); var r = BU.moji.rect[id]; return r ? r[4] : 4; }
  function tokei(W, lx, ly, lz, d, rot) {
    var c = Math.cos(rot || 0), s = Math.sin(rot || 0);
    function at(u, v, w) { return [lx + u * c + w * s, ly + v, lz - u * s + w * c]; }
    var p = at(0, 0, 0); W.geo(T.cyl24, p[0], p[1], p[2], d + 0.08, d + 0.08, 0.06, '#3e4a52', o8({ rx: Math.PI / 2, rot: rot }));
    p = at(0, 0, 0.03); W.geo(T.cyl24, p[0], p[1], p[2], d, d, 0.04, '#f6f3ea', { kind: 9, kumi: 7, tane: 0, rx: Math.PI / 2, rot: rot });
    var hm = [[-0.21, 0.19, 0.26, 0.035], [1.0, 0.36, 0.42, 0.025]];
    hm.forEach(function (h, i) {
      var a = i === 0 ? (10 + 8 / 60) / 12 * Math.PI * 2 : 8 / 60 * Math.PI * 2, L = d * (i === 0 ? 0.27 : 0.4);
      var q = at(Math.sin(a) * L / 2, Math.cos(a) * L / 2, 0.075);
      var m = W.mat(q[0], q[1], q[2], 1, 1, 1, rot); m.multiply(new M4().makeRotationZ(-a)); m.multiply(new M4().makeScale(h[3], L, 0.01)); m.multiply(new M4().makeTranslation(0, -0.5, 0));
      W.K.add(T.box, m, HZ.col('#2a2f36'), { kind: 8 });
    });
  }
  function ekisha(ctx, row, A) {
    var y = BU.jimen(row, row.x, row.z), rot = BU.muki(row['向き']), it = HZ.naka && HZ.naka.byTatemono(row.id);
    var W = ctx.waku(row.x, y, row.z, rot), L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 3.6, P = row['パラペット'] || 0.9;
    W.box(0, -0.45, 0, L + 0.3, 0.42, D + 0.3, '#a9a397', { kind: 1 });
    W.yane('片流れ', 0, H, -0.05, L, D - 0.1, 0.75, C.yane, { noki: 0.4, moyou: '波板' });
    W.box(0, H - 0.02, D / 2 - 0.11, L + 0.04, P + 0.02, 0.24, C.kabe, { kind: 4, moyou: 'モルタル' });
    W.box(0, H + P, D / 2 - 0.11, L + 0.14, 0.07, 0.34, C.kasagi, { kind: 4 });
    [-1, 1].forEach(function (sg) { W.box(sg * (L / 2 - 0.1), H - 0.02, D / 2 - 0.9, 0.22, P + 0.02, 1.4, C.kabe, { kind: 4, moyou: 'モルタル' }); W.box(sg * (L / 2 - 0.1), H + P, D / 2 - 0.9, 0.3, 0.07, 1.5, C.kasagi, { kind: 4 }); });
    W.box(0, H + 0.08, D / 2 + 0.012, L + 0.04, 0.05, 0.02, '#2f8a8c', { kind: 4 });
    if (row['名前']) {
      var nw = 3.3, nh = nw / ctx0Tate(row['名前']);
      W.box(0.5, H + P / 2 - nh / 2 - 0.07, D / 2 + 0.005, nw + 0.24, nh + 0.14, 0.04, '#fbf8ef', { kind: 4 });
      fuda(ctx, W, row['名前'], nw, 0.5, H + P / 2, D / 2 + 0.03, 0, false, 7);
    }
    if (it) {
      var th = 0.22, cx = row.x, cz = row.z;
      it.segs.forEach(function (S) {
        var onEdge = (S.a[0] === S.b[0] && (S.a[0] <= 0.01 || S.a[0] >= D - 0.01)) || (S.a[1] === S.b[1] && (S.a[1] <= 0.01 || S.a[1] >= L - 0.01));
        if (!onEdge) return;
        var Aw = HZ.naka.toW(it.G, S.a[0], S.a[1]), Bw = HZ.naka.toW(it.G, S.b[0], S.b[1]), len = Math.hypot(Bw[0] - Aw[0], Bw[1] - Aw[1]);
        var ang = Math.atan2(-(Bw[1] - Aw[1]), Bw[0] - Aw[0]), Wk = ctx.waku(Aw[0], y, Aw[1], ang);
        var nx = Math.sin(ang), nz = Math.cos(ang), sg = ((Aw[0] + Bw[0]) / 2 - cx) * nx + ((Aw[1] + Bw[1]) / 2 - cz) * nz > 0 ? 1 : -1;
        var front = (S.a[0] <= 0.01 && S.b[0] <= 0.01);
        var t = 0;
        function wall(t0, t1, y0, y1) {
          if (t1 - t0 < 1e-3 || y1 - y0 < 0.01) return;
          var u0 = t0 * len, u1 = t1 * len, um = (u0 + u1) / 2, uw = u1 - u0;
          var k0 = Math.min(y1, 1.0);
          if (y0 < k0) Wk.box(um, y0, 0, uw, k0 - y0, th, C.koshi, { kind: 4, moyou: 'モルタル' });
          if (y1 > 1.0) Wk.box(um, Math.max(y0, 1.0), 0, uw, y1 - Math.max(y0, 1.0), th, C.kabe, { kind: 4, moyou: 'モルタル' });
          if (y0 < 0.01) Wk.box(um, 0, sg * 0.005, uw, 0.14, th + 0.04, C.habaki, { kind: 4 });
          if (y0 < 1.0 && y1 > 1.0) Wk.box(um, 0.98, sg * (th / 2 + 0.008), uw, 0.04, 0.02, '#a8a091', { kind: 4 });
        }
        S.gaps.forEach(function (g) {
          wall(t, g.t[0], 0, H); wall(g.t[0], g.t[1], 0, g.shita); wall(g.t[0], g.t[1], g.ue, H);
          if (!g.to && !g.mado) wall(g.t[0], g.t[1], g.shita, g.ue);
          var u0 = g.t[0] * len, u1 = g.t[1] * len, um = (u0 + u1) / 2, uw = u1 - u0, d = g.d || {}, zo = sg * (th / 2);
          if (g.mado) {
            var kum = /toire/.test(d.id || '');
            Wk.box(um, g.shita, 0, uw, g.ue - g.shita, 0.03, kum ? C.kumori : C.garasu, kum ? { kind: 9, kumi: 7, tane: 0 } : GARASU);
            if (!kum) Wk.men(sg > 0 ? 'f' : 'b', sg > 0 ? 0.03 : -0.03, sg > 0 ? um : -um, g.shita, uw, g.ue - g.shita, '#f2e6c8', { kind: 9, kumi: 2, tane: ((Math.abs(Aw[0] * 7.13 + Aw[1] * 3.71 + um)) % 1) });
            if (!kum && uw > 1.0) ctx.glow(Wk.pt(um, (g.shita + g.ue) / 2, sg * 0.5), Math.min(uw * 0.8, 2.4), '#ffd99a', 7);
            Wk.box(um, g.shita - 0.05, zo + sg * 0.04, uw + 0.12, 0.05, 0.12, '#c9c5bb', { kind: 4 });
            [[u0 - 0.025, 0.05], [u1 + 0.025, 0.05]].forEach(function (q) { Wk.box(q[0], g.shita, zo * 0.6, q[1], g.ue - g.shita, th * 0.7, C.waku, { kind: 8 }); });
            Wk.box(um, g.ue, zo * 0.6, uw + 0.1, 0.05, th * 0.7, C.waku, { kind: 8 });
            if (uw > 1.4) Wk.box(um, g.shita, zo * 0.3, 0.04, g.ue - g.shita, 0.06, C.waku, { kind: 8 });
            if (A && !front && !kum) Wk.box(um, g.ue + 0.12, zo + sg * 0.22, uw + 0.3, 0.05, 0.45, '#c2bdb1', { kind: 5 });
            if (d['カーテン']) Wk.box(um, g.shita + 0.05, -sg * (th / 2 + 0.06), uw - 0.06, g.ue - g.shita - 0.1, 0.02, '#d9dccf', { kind: 9, kumi: 7, tane: 0 });
          } else {
            [[u0 - 0.04, 0.08], [u1 + 0.04, 0.08]].forEach(function (q) { Wk.box(q[0], 0, zo * 0.5, q[1], g.ue + 0.06, th * 0.8, C.waku, { kind: 8 }); });
            Wk.box(um, g.ue, zo * 0.5, uw + 0.16, 0.08, th * 0.8, C.waku, { kind: 8 });
            if (d['種類'] === 'ガラスの引き戸') {
              var sw = uw / 4;
              [[0, 0], [3, 0], [0.18, 1], [2.82, 1]].forEach(function (q) {
                var su = u0 + sw * (q[0] + 0.5), sz = zo * 0.2 + sg * (q[1] ? 0.05 : -0.01);
                Wk.box(su, 0.04, sz, sw - 0.02, g.ue - 0.06, 0.02, C.garasu, GARASU);
                [[su - sw / 2 + 0.03, 0.05, g.ue - 0.04, 0.02], [su + sw / 2 - 0.03, 0.05, g.ue - 0.04, 0.02]].forEach(function (b) { Wk.box(b[0], 0.02, sz, b[1], b[2], 0.045, '#aab2b6', { kind: 8 }); });
                Wk.box(su, 0.0, sz, sw, 0.1, 0.045, '#aab2b6', { kind: 8 }); Wk.box(su, g.ue - 0.08, sz, sw, 0.07, 0.045, '#aab2b6', { kind: 8 });
                Wk.box(su, 0.95, sz, sw, 0.05, 0.04, '#aab2b6', { kind: 8 });
              });
              Wk.box(um, 0, sg * 0.3, uw + 0.4, 0.015, 0.6, '#5c5f63', { kind: 2 });
            }
          }
          t = g.t[1];
        });
        wall(t, 1, 0, H);
        if (front) [0.15, len - 0.15].forEach(function (u) { Wk.geo(T.cyl8, u, 0, sg * (th / 2 + 0.08), 0.09, H + 0.1, 0.09, '#9aa0a2', { kind: 8 }); });
      });
    } else W.box(0, 0, 0, L, H, D, C.kabe, { moyou: 'モルタル' });
    var pw = 0.62, ph = 0.86, bu = 2.18;
    W.box(bu, 1.05, D / 2 + 0.02, 1.5, 1.1, 0.05, '#6f6a60', { kind: 4 });
    [[bu - 0.36, '#2b4c7e', 'moji:eki_poster1'], [bu + 0.36, '#e9f2f0', 'moji:eki_poster2']].forEach(function (q, i) {
      W.box(q[0], 1.15, D / 2 + 0.05, pw, ph, 0.012, q[1], { kind: 4 });
      fuda(ctx, W, q[2], pw - 0.06, q[0], 1.15 + ph - 0.12, D / 2 + 0.06, 0, false, 5);
      if (A) {
        if (i === 0) [[-0.12, 0.42, '#f0c43a'], [0.1, 0.5, '#e06a8e'], [0.0, 0.32, '#9fd0e0']].forEach(function (f) { W.geo(T.cyl16, q[0] + f[0], 1.15 + f[1], D / 2 + 0.058, 0.2, 0.2, 0.004, f[2], { kind: 4, rx: Math.PI / 2 }); });
        else { W.box(q[0], 1.2, D / 2 + 0.058, pw - 0.1, 0.28, 0.004, '#2f8a8c', { kind: 4 }); W.box(q[0], 1.45, D / 2 + 0.058, pw - 0.1, 0.18, 0.004, '#bfe0dc', { kind: 4 }); }
      }
    });
    ctx.glow(W.pt(0.5, 2.3, D / 2 + 1.0), 2.6, C.akari, 7);
  }
  BU.touroku('駅舎', {
    B: function (ctx, row) { ekisha(ctx, row, false); },
    A: function (ctx, row) { ekisha(ctx, row, true); },
    atari: function (row, AT) {
      var it = HZ.naka && HZ.naka.byTatemono(row.id);
      if (!it) { AT.hakoAtari(row); return; }
      (it.N['戸'] || []).forEach(function (D) {
        if (D['種類'] !== 'ガラスの引き戸') return;
        var a = HZ.naka.toW(it.G, D['壁'][0][0], D['壁'][0][1]), b = HZ.naka.toW(it.G, D['壁'][1][0], D['壁'][1][1]), y = it.G.y;
        var dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), r = Math.atan2(-dz, dx);
        [0.125, 0.875].forEach(function (t) { AT.kabe(a[0] + dx * t, a[1] + dz * t, r, L / 4, 0.12, y - 0.1, y + 2.2); });
      });
    }
  });
  function hisashi(ctx, row, A) {
    var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 2.65;
    W.box(0, H, 0, L, 0.1, D, '#d9d5cb', { kind: 5, kumi: 7, tane: 0 });
    W.box(0, H + 0.1, -0.05, L + 0.1, 0.08, D + 0.05, '#7d878b', { kind: 5 });
    W.box(0, H - 0.08, D / 2 - 0.05, L + 0.1, 0.34, 0.1, '#f2efe6', { kind: 4 });
    W.box(0, H + 0.03, D / 2 + 0.002, L + 0.1, 0.035, 0.01, '#2f8a8c', { kind: 4 });
    [-1, 1].forEach(function (s) { W.box(s * (L / 2 + 0.0), H - 0.08, 0, 0.1, 0.34, D, '#f2efe6', { kind: 4 }); });
    (row['柱'] || [-L / 2 + 0.4, L / 2 - 0.4]).forEach(function (x) {
      W.box(x, 0, D / 2 - 0.35, 0.16, H, 0.16, C.hari, { kind: 8 });
      W.box(x, 0, D / 2 - 0.35, 0.3, 0.08, 0.3, '#9a9a94', { kind: 8 });
      W.box(x, H - 0.25, 0, 0.12, 0.25, D - 0.2, C.hari, { kind: 8 });
    });
    [-4.5, -1.6, 2.6, 5.0].forEach(function (x) { W.box(x, H - 0.03, 0.2, 0.32, 0.03, 0.32, C.akari, AKARI7); ctx.glow(W.pt(x, H - 0.25, 0.2), 1.1, C.akari, 7); });
    if (A) W.geo(T.cyl8, -L / 2 + 0.55, 0, D / 2 - 0.2, 0.08, H, 0.08, '#9aa0a2', { kind: 8 });
  }
  BU.touroku('駅舎のひさし', {
    B: function (ctx, row) { hisashi(ctx, row, false); },
    A: function (ctx, row) { hisashi(ctx, row, true); },
    atari: function (row, AT) {
      var y = BU.jimen(row, row.x, row.z), r = BU.muki(row['向き']), c = Math.cos(r), s = Math.sin(r), D = row['奥行き'];
      (row['柱'] || []).forEach(function (lx) { var lz = D / 2 - 0.35; AT.hashira(row.x + lx * c + lz * s, row.z - lx * s + lz * c, 0.1, y, y + 2.7); });
    }
  });
  function kurumayose(ctx, row, A) {
    var Sd = row['車道'], Hd = row['歩道'], R = rndOf(row);
    var y = 3.0, Wc = ctx.waku(0, y, 0, 0);
    function rect(x0, x1, z0, z1, h, dy, cl, o) { Wc.box((x0 + x1) / 2, dy, (z0 + z1) / 2, x1 - x0, h, z1 - z0, cl, o); }
    rect(Sd.x[0], Sd.x[1], Sd.z[0], Sd.z[1], 0.025, 0, C.asufa, { kind: 2 });
    rect(Hd.x[0], Hd.x[1], Hd.z[0], Hd.z[1], 0.03, 0, C.tairu, { kind: 2, moyou: 'タイル' });
    var Z = row['横断歩道'], ex = Sd.x[1];
    [[Sd.z[0], Z.z[0]], [Z.z[1], Sd.z[1]]].forEach(function (q) { rect(ex - 0.08, ex + 0.08, q[0], q[1], 0.15, 0, C.enseki, { kind: 2 }); });
    rect(Sd.x[0], Sd.x[1], Sd.z[0] - 0.08, Sd.z[0] + 0.08, 0.12, 0, C.enseki, { kind: 2 });
    rect(ex - 0.32, ex - 0.2, Sd.z[0] + 1, Sd.z[1] - 1, 0.008, 0.025, C.hakusen, { kind: 2 });
    [Sd.z[0] + 4.0, Sd.z[1] - 3.0].forEach(function (z) {
      var xm = (Sd.x[1] + 151.0) / 2 + 0.6;
      rect(xm - 0.08, xm + 0.08, z - 1.0, z + 0.6, 0.008, 0.025, C.hakusen, { kind: 2 });
      ita(ctx, new V3(xm - 0.55, y + 0.03, z + 0.15), new V3(xm, y + 0.03, z + 0.75), 0.14, 0.008, C.hakusen, { kind: 2 });
      ita(ctx, new V3(xm + 0.55, y + 0.03, z + 0.15), new V3(xm, y + 0.03, z + 0.75), 0.14, 0.008, C.hakusen, { kind: 2 });
    });
    for (var x = Sd.x[0] + 0.3; x < Sd.x[1] - 0.3; x += 0.9) rect(x, x + 0.45, Z.z[0] + 0.1, Z.z[1] - 0.1, 0.008, 0.026, C.hakusen, { kind: 2 });
    (row['植えこみ'] || []).forEach(function (P, pi) {
      var x0 = P.x[0], x1 = P.x[1], z0 = P.z[0], z1 = P.z[1];
      rect(x0, x1, z0, z0 + 0.15, 0.25, 0, C.enseki, { kind: 1 }); rect(x0, x1, z1 - 0.15, z1, 0.25, 0, C.enseki, { kind: 1 });
      rect(x0, x0 + 0.15, z0, z1, 0.25, 0, C.enseki, { kind: 1 }); rect(x1 - 0.15, x1, z0, z1, 0.25, 0, C.enseki, { kind: 1 });
      rect(x0 + 0.15, x1 - 0.15, z0 + 0.15, z1 - 0.15, 0.2, 0, C.tsuchi, { kind: 0 });
      var step = A ? 0.75 : 1.3;
      for (var zz = z0 + 0.6; zz < z1 - 0.4; zz += step) for (var xx = x0 + 0.6; xx < x1 - 0.4; xx += step) {
        if (Math.hypot(xx - 149.4, zz - (pi === 0 ? -51.5 : -43.6)) < 0.7) continue;
        var s = step * (1.05 + R() * 0.35), h = 0.55 + R() * 0.25;
        Wc.geo(T.ball, xx + (R() - 0.5) * 0.2, 0.2 + h * 0.35, zz + (R() - 0.5) * 0.2, s, h, s, HZ.yuragi(C.midori, R(), 0.08), { kind: 7 });
        if (R() < 0.75) Wc.geo(T.ball, xx + (R() - 0.5) * 0.3, 0.2 + h * 0.7, zz + (R() - 0.5) * 0.3, s * 0.6, h * 0.35, s * 0.6, R() < 0.6 ? C.tsutsuji : C.tsutsuji2, { kind: 7 });
      }
    });
    var gx = 157.4, gz = (Z.z[0] + Z.z[1]) / 2, zs = -32.0, SG = { z: [-33.5, -29.5] };
    function ten(x0, x1, z0, z1, dy) { var cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; ctx.waku(cx, HZ.chikei.H(cx, cz), cz, 0).box(0, dy, 0, x1 - x0, 0.012, z1 - z0, C.tenji, { kind: 2 }); }
    rect(ex + 0.3, ex + 0.9, Z.z[0], Z.z[1], 0.012, 0.03, C.tenji, { kind: 2 });
    ten(Sd.x[0] - 0.9, Sd.x[0] - 0.3, Z.z[0], Z.z[1], 0.005);
    rect(ex + 0.9, gx + 0.15, gz - 0.15, gz + 0.15, 0.012, 0.03, C.tenji, { kind: 2 });
    rect(gx - 0.15, gx + 0.15, gz - 0.15, -39.35, 0.012, 0.03, C.tenji, { kind: 2 });
    rect(gx - 0.15, 159.0, -39.65, -39.35, 0.012, 0.03, C.tenji, { kind: 2 });
    rect(gx - 0.15, gx + 0.15, -39.65, zs + 0.15, 0.012, 0.03, C.tenji, { kind: 2 });
    rect(Hd.x[0], gx + 0.15, zs - 0.15, zs + 0.15, 0.012, 0.03, C.tenji, { kind: 2 });
    ten(146.7, Hd.x[0], zs - 0.15, zs + 0.15, 0.005);
    ten(146.1, 146.7, SG.z[0], SG.z[1], 0.005); ten(137.3, 137.9, SG.z[0], SG.z[1], 0.005);
    if (A) [-58.8, -57.6].forEach(function (z) { Wc.geo(T.cyl8, ex + 0.35, 0.03, z, 0.12, 0.8, 0.12, '#b9bcbd', { kind: 8 }); });
  }
  BU.touroku('駅前の車寄せ', {
    B: function (ctx, row) { kurumayose(ctx, row, false); },
    A: function (ctx, row) { kurumayose(ctx, row, true); }
  });
  BU.touroku('駅前の地面', {
    B: function (ctx, row) {
      var R = rndOf(row), Wc = ctx.waku(0, 3.0, 0, 0);
      function rect(x0, x1, z0, z1, h, dy, cl, o) { Wc.box((x0 + x1) / 2, dy, (z0 + z1) / 2, x1 - x0, h, z1 - z0, cl, o); }
      (row['つぎはぎ'] || []).forEach(function (q, i) { rect(q.x[0], q.x[1], q.z[0], q.z[1], 0.005, 0.028 + (i % 2) * 0.002, q['色'] || '#565b61', { kind: 2 }); });
      (row['ひび'] || []).forEach(function (q) { ita(ctx, new V3(q.a[0], 3.034, q.a[1]), new V3(q.b[0], 3.034, q.b[1]), 0.035, 0.004, '#33373c', { kind: 2 }); });
      (row['色むら'] || []).forEach(function (q) { rect(q.x[0], q.x[1], q.z[0], q.z[1], 0.005, 0.033, q['色'], { kind: 2 }); });
      (row['ふた'] || []).forEach(function (q) {
        Wc.geo(T.cyl16, q.x, 0.03, q.z, 0.62, 0.012, 0.62, '#6c7076', { kind: 2 });
        for (var i = -2; i <= 2; i++) rect(q.x - 0.2, q.x + 0.2, q.z + i * 0.1 - 0.015, q.z + i * 0.1 + 0.015, 0.006, 0.044, '#45494e', { kind: 2 });
      });
      (row['植木鉢'] || []).forEach(function (q) {
        var h = q.h || 0.55;
        Wc.geo(T.cyl16, q.x, 0.03, q.z, 0.5, h, 0.5, q['色'] || '#b86b4a', { kind: 8 });
        Wc.geo(T.cyl16, q.x, 0.03 + h, q.z, 0.56, 0.05, 0.56, '#a85a3c', { kind: 8 });
        Wc.geo(T.ball, q.x, 0.03 + h + 0.12, q.z, 0.5, 0.36, 0.5, HZ.yuragi(C.midori, R(), 0.08), { kind: 7 });
        Wc.geo(T.ball, q.x + 0.1, 0.03 + h + 0.28, q.z - 0.05, 0.26, 0.2, 0.26, R() < 0.5 ? C.tsutsuji : '#f2c14a', { kind: 7 });
      });
      var W0 = ctx.waku(0, 0, 0, 0);
      (row['広場の色むら'] || []).forEach(function (q) {
        var cx = (q.x[0] + q.x[1]) / 2, cz = (q.z[0] + q.z[1]) / 2, g = HZ.chikei.H(cx, cz);
        W0.box(cx, g + 0.02, cz, q.x[1] - q.x[0], 0.01, q.z[1] - q.z[0], q['色'], { kind: 2 });
      });
      (row['広場のひび'] || []).forEach(function (q) {
        var g = HZ.chikei.H((q.a[0] + q.b[0]) / 2, (q.a[1] + q.b[1]) / 2) + 0.03;
        ita(ctx, new V3(q.a[0], g, q.a[1]), new V3(q.b[0], g, q.b[1]), 0.04, 0.006, '#7a776a', { kind: 2 });
      });
      (row['広場のベンチ'] || []).forEach(function (q) {
        var g = HZ.chikei.H(q.x, q.z), Wb = ctx.waku(q.x, g, q.z, BU.muki(q['向き'] || 0));
        Wb.box(0, 0.42, 0, 1.6, 0.05, 0.42, '#8b6a4c', { kind: 8 }); Wb.box(0, 0.7, -0.2, 1.6, 0.35, 0.04, '#8b6a4c', { kind: 8 });
        [-0.7, 0.7].forEach(function (x) { Wb.box(x, 0, 0, 0.06, 0.42, 0.4, '#7d8a93', { kind: 8 }); });
      });
      (row['車止め'] || []).forEach(function (q) {
        Wc.geo(T.cyl8, q.x, 0.03, q.z, 0.11, 0.78, 0.11, '#cfd2d2', { kind: 8 });
        Wc.geo(T.cyl8, q.x, 0.03 + 0.62, q.z, 0.115, 0.1, 0.115, '#c0392b', { kind: 8 });
      });
      (row['標識'] || []).forEach(function (q) {
        Wc.geo(T.cyl8, q.x, 0.03, q.z, 0.06, 2.1, 0.06, '#9aa3a8', { kind: 8 });
        Wc.geo(T.cyl24, q.x + 0.05, 2.05, q.z, 0.48, 0.48, 0.03, '#1f4f8f', { kind: 8, rz: Math.PI / 2 });
        Wc.geo(T.cyl24, q.x + 0.075, 2.05, q.z, 0.38, 0.38, 0.01, '#fbf8ef', { kind: 4, rz: Math.PI / 2 });
        Wc.box(q.x + 0.085, 2.05, q.z, 0.004, 0.06, 0.26, '#1f4f8f', { kind: 4 });
      });
    }
  });
  BU.touroku('駅前の木', {
    B: function (ctx, row) {
      var y = 3.2, W = ctx.waku(row.x, y, row.z, 0), H = row['高さ'] || 5, R = rndOf(row);
      if (row['種類'] !== 'まつ' && BU.fuyu && BU.fuyu()) { BU.kareki(ctx, W, R, { H: H * 1.05, cr: 2.6, d: 0.28, bark: '#7a6a58', eda: 6, houki: true, full: true }); return; }
      W.geo(T.cyl8, 0, 0, 0, 0.26, H * 0.45, 0.26, '#7a6a58', { kind: 7 });
      if (row['種類'] === 'まつ') {
        ita(ctx, W.pt(0, H * 0.4, 0), W.pt(0.7, H * 0.7, 0.3), 0.2, 0.2, '#7a6a58', { kind: 7 });
        [[0.2, 0.62, 0.1, 2.2], [0.9, 0.8, 0.4, 1.8], [-0.3, 0.95, -0.2, 1.5]].forEach(function (q) { W.geo(T.ball, q[0], H * q[1], q[2], q[3], q[3] * 0.38, q[3] * 0.9, HZ.yuragi('#3f5e3a', R(), 0.08), { kind: 7 }); });
      } else {
        for (var i = 0; i < 6; i++) { var a = i * 1.05 + R(), r = 0.9 + R() * 0.5; W.geo(T.ball, Math.cos(a) * r, H * (0.62 + R() * 0.18), Math.sin(a) * r, 2.0 + R() * 0.6, 1.6 + R() * 0.5, 2.0 + R() * 0.6, HZ.yuragi(C.midori2, R(), 0.1), { kind: 7 }); }
        W.geo(T.ball, 0, H * 0.82, 0, 2.6, 1.8, 2.6, HZ.yuragi('#6f9a4c', R(), 0.08), { kind: 7 });
      }
    },
    atari: function (row, AT) { AT.hashira(row.x, row.z, 0.15, 3.0, 3.0 + (row['高さ'] || 5) * 0.45); }
  });
  BU.touroku('駅前の看板', {
    B: function (ctx, row) {
      var y = 3.2, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), nw = 2.5, nh = nw / ctx0Tate(row['名前']);
      [-1.3, 1.3].forEach(function (x) { W.geo(T.cyl8, x, -0.2, 0, 0.1, 2.2 + nh, 0.1, '#8a8f8c', { kind: 8 }); });
      W.box(0, 1.85, 0, nw + 0.3, nh + 0.22, 0.06, '#f2ede0', { kind: 4 });
      W.box(0, 1.85 + nh + 0.22, 0, nw + 0.36, 0.06, 0.1, '#b9a98e', { kind: 4 });
      fuda(ctx, W, row['名前'], nw, 0, 1.85 + 0.11 + nh / 2, 0.035, 0, false, 5);
      W.box(-0.6, 1.86, 0.034, 0.5, 0.05, 0.004, '#a07a5a', { kind: 4 }); W.box(0.9, 1.86, 0.034, 0.3, 0.035, 0.004, '#a07a5a', { kind: 4 });
      W.box(0, 1.85, -0.034, nw + 0.3, nh + 0.22, 0.004, '#c9c3b4', { kind: 4 });
    }
  });
  BU.touroku('駅前のバス停', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z) + 0.15, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      W.geo(T.cyl16, 0.0, 0, 0.55, 0.42, 0.12, 0.42, '#a7a49c', { kind: 8 });
      W.geo(T.cyl8, 0.0, 0, 0.55, 0.07, 2.3, 0.07, '#d9dcdc', { kind: 8 });
      W.geo(T.cyl24, 0.0, 2.3, 0.55, 0.64, 0.64, 0.03, '#1f4f8f', { kind: 8, rx: Math.PI / 2 });
      W.geo(T.cyl24, 0.0, 2.3, 0.57, 0.5, 0.5, 0.01, '#fbf8ef', { kind: 9, kumi: 5, tane: 0, rx: Math.PI / 2 });
      W.geo(T.cyl24, 0.0, 2.3, 0.52, 0.5, 0.5, 0.01, '#fbf8ef', { kind: 9, kumi: 5, tane: 0, rx: Math.PI / 2 });
      var bw = 1.0, bh = bw / ctx0Tate(row['名前']);
      W.box(0.0, 1.72 - bh / 2 - 0.04, 0.57, bw + 0.08, bh + 0.08, 0.025, '#1f4f8f', { kind: 4 });
      W.box(0.0, 1.72 - bh / 2 - 0.04, 0.5, bw + 0.08, bh + 0.08, 0.025, '#1f4f8f', { kind: 4 });
      fuda(ctx, W, row['名前'], bw, 0.0, 1.72 - bh / 2 - 0.04, 0.59, 0, true, 5);
      W.box(0.0, 0.95, 0.59, 0.32, 0.5, 0.02, '#f4f2ec', { kind: 4 });
      for (var i = 0; i < 6; i++) W.box(0.0, 1.02 + i * 0.065, 0.601, 0.24, 0.012, 0.003, '#7d8a93', { kind: 4 });
      W.box(-1.6, 2.3, -0.2, 2.8, 0.06, 1.2, '#c9cfd2', { kind: 5 });
      [-2.9, -0.3].forEach(function (x) { W.box(x, 0, -0.72, 0.08, 2.3, 0.08, '#9aa3a8', { kind: 8 }); });
      W.box(-1.6, 0.25, -0.76, 2.6, 2.0, 0.02, '#b8cad3', { mat: 'usui', kind: 9 });
      W.box(-1.6, 0.42, -0.45, 1.8, 0.05, 0.38, '#8b6a4c', { kind: 8 }); W.box(-1.6, 0.0, -0.45, 1.7, 0.42, 0.06, '#7d8a93', { kind: 8 });
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), r = BU.muki(row['向き']), c = Math.cos(r), s = Math.sin(r); AT.hashira(row.x + 0.55 * s, row.z + 0.55 * c, 0.2, y, y + 2.4); }
  });
  BU.touroku('タクシーのりば', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z) + 0.03, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), nw = 1.1, nh = nw / ctx0Tate(row['名前']);
      W.geo(T.cyl8, 0, 0, 0.9, 0.08, 2.5, 0.08, '#c9ccce', { kind: 8 });
      W.box(0, 2.15, 0.9, nw + 0.1, nh + 0.08, 0.04, '#2f6f86', { kind: 4 });
      fuda(ctx, W, row['名前'], nw, 0, 2.19 + nh / 2, 0.925, Math.PI / 2 * 0, true, 5);
      for (var x = -1.2; x <= 1.21; x += 1.2) W.geo(T.cyl8, x, 0, 1.0, 0.06, 0.8, 0.06, '#e9e8e2', { kind: 8 });
      W.box(0, 0.75, 1.0, 2.5, 0.05, 0.05, '#e9e8e2', { kind: 8 });
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), r = BU.muki(row['向き']), c = Math.cos(r), s = Math.sin(r); AT.hashira(row.x + 0.9 * s, row.z + 0.9 * c, 0.08, y, y + 2.5); }
  });
  var JITEN_IRO = ['#c9ccd0', '#2f3236', '#8fb3c9', '#d9d2c3', '#9a3b35', '#5b6f5a', '#c9ccd0', '#2f3236', '#e6e3dc'];
  function jitensha(ctx, x, y, z, rot, cl, A) {
    var W = ctx.waku(x, y, z, rot);
    if (!A) { W.box(0, 0.05, 0, 0.12, 0.9, 1.7, cl, { kind: 8 }); return; }
    [-0.56, 0.56].forEach(function (zz) {
      W.geo(T.cyl16, 0.02, 0.33, zz, 0.035, 0.66, 0.66, '#3a3d40', { kind: 8, rz: Math.PI / 2 });
      W.geo(T.cyl8, 0.015, 0.33, zz, 0.04, 0.1, 0.1, '#b9bcbd', { kind: 8, rz: Math.PI / 2 });
    });
    ctx.bou(W.pt(0, 0.33, -0.56), W.pt(0, 0.33, 0.0), 0.03, cl);
    ctx.bou(W.pt(0, 0.33, 0.0), W.pt(0, 0.86, 0.42), 0.04, cl);
    ctx.bou(W.pt(0, 0.33, 0.0), W.pt(0, 0.8, -0.28), 0.04, cl);
    ctx.bou(W.pt(0, 0.8, -0.28), W.pt(0, 0.33, -0.56), 0.025, cl);
    ctx.bou(W.pt(0, 0.86, 0.42), W.pt(0, 0.33, 0.56), 0.03, '#b9bcbd');
    W.box(0, 0.83, -0.3, 0.12, 0.06, 0.26, '#2a2c30', { kind: 8 });
    W.box(0, 0.95, 0.4, 0.56, 0.03, 0.03, '#b9bcbd', { kind: 8 });
    W.box(0, 0.66, 0.66, 0.34, 0.24, 0.3, '#b7bcbf', { mat: 'ami', kind: 8 });
    W.box(0, 0.6, -0.62, 0.3, 0.025, 0.36, '#9aa0a2', { kind: 8 });
  }
  BU.touroku('駅の駐輪場', {
    B: function (ctx, row) { churin(ctx, row, false); },
    A: function (ctx, row) { churin(ctx, row, true); },
    atari: function (row, AT) {
      var y = BU.jimen(row, row.x, row.z), r = BU.muki(row['向き']), c = Math.cos(r), s = Math.sin(r), L = row['長さ'], D = row['奥行き'];
      if (row['屋根']) [-L / 2 + 0.2, L / 2 - 0.2].forEach(function (lx) { AT.hashira(row.x + lx * c, row.z - lx * s, 0.08, y, y + 2.4); });
      AT.kabe(row.x, row.z, r, L - 0.4, D * 0.7, y, y + 0.9);
    }
  });
  function churin(ctx, row, A) {
    var y = BU.jimen(row, row.x, row.z), rot = BU.muki(row['向き']), W = ctx.waku(row.x, y, row.z, rot), L = row['長さ'], D = row['奥行き'], R = rndOf(row);
    W.box(0, 0, 0, L, 0.03, D, '#b8b4aa', { kind: 2 });
    if (row['屋根']) {
      var h0 = 2.3, h1 = 2.55;
      men4(ctx, W.pt(-L / 2 - 0.2, h1, -D / 2 - 0.25), W.pt(L / 2 + 0.2, h1, -D / 2 - 0.25), W.pt(L / 2 + 0.2, h0, D / 2 + 0.3), W.pt(-L / 2 - 0.2, h0, D / 2 + 0.3), '#9aa7ad', { kind: 5, moyou: '波板' });
      [-L / 2 + 0.2, L / 2 - 0.2].forEach(function (x) { W.box(x, 0, 0, 0.1, (h0 + h1) / 2, 0.1, C.saku, { kind: 8 }); W.box(x, (h0 + h1) / 2 - 0.1, 0, 0.08, 0.1, D + 0.4, C.saku, { kind: 8 }); });
      W.box(0, (h0 + h1) / 2 - 0.05, 0, L + 0.2, 0.08, 0.08, C.saku, { kind: 8 });
      if (row['名前']) { var nw = 0.9, nh = nw / ctx0Tate(row['名前']); W.box(-L / 2 + 0.9, h0 - 0.05 - nh, D / 2 + 0.25, nw + 0.08, nh + 0.06, 0.03, '#fbf8ef', { kind: 4 }); fuda(ctx, W, row['名前'], nw, -L / 2 + 0.9, h0 - 0.02 - nh / 2, D / 2 + 0.27, 0, false, 5); }
      ctx.glow(W.pt(0, h0 - 0.2, 0), 1.6, C.akari, 3);
      W.box(0, h0 - 0.06, 0, 0.9, 0.05, 0.15, C.akari, { kind: 9, kumi: 3, tane: 0 });
    }
    var rows = D >= 3 ? [-D / 4, D / 4] : [0], n = row['台数'] || 10, per = Math.ceil(n / rows.length), sp = (L - 0.6) / per, k = 0;
    rows.forEach(function (rz, ri) {
      W.box(0, 0.25, rz, L - 0.4, 0.04, 0.04, '#9aa0a2', { kind: 8 });
      for (var i = 0; i < per && k < n; i++, k++) {
        if (R() < 0.12) continue;
        var lx = -L / 2 + 0.3 + (i + 0.5) * sp + (R() - 0.5) * 0.08, lz = rz + (ri === 0 && rows.length > 1 ? -0.15 : 0.15) * 0 + (R() - 0.5) * 0.12;
        var p = W.pt(lx, 0.03, lz), dir = rows.length > 1 ? (ri === 0 ? Math.PI : 0) : 0;
        jitensha(ctx, p.x, p.y, p.z, rot + dir + (R() - 0.5) * 0.12, JITEN_IRO[(R() * JITEN_IRO.length) | 0], A);
      }
    });
  }
  BU.touroku('駅の自販機', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z) + 0.03, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), cl = row['色'] || '#e9edf0', R = rndOf(row);
      W.box(0, 0, 0, 0.96, 1.83, 0.72, cl, { kind: 8 });
      W.box(0, 1.83, 0.02, 1.0, 0.06, 0.78, '#d9dcdc', { kind: 8 });
      W.box(0, 0.98, 0.362, 0.86, 0.78, 0.01, '#f4f6ff', { kind: 9, kumi: 4, tane: 0 });
      var IRO = ['#e06a4a', '#3f7fbf', '#f0c43a', '#5fa05a', '#d9d2c3', '#9a3b35', '#2f8a8c', '#e6e3dc'];
      for (var r = 0; r < 3; r++) for (var i = 0; i < 6; i++) W.box(-0.35 + i * 0.14, 1.04 + r * 0.25, 0.364, 0.08, 0.15, 0.008, IRO[(R() * IRO.length) | 0], { kind: 9, kumi: 4, tane: 0 });
      W.box(0.3, 0.55, 0.362, 0.22, 0.35, 0.012, '#c9ccce', { kind: 8 });
      W.box(-0.1, 0.12, 0.362, 0.6, 0.22, 0.02, '#2f3236', { kind: 8 });
      ctx.glow(W.pt(0, 1.2, 0.7), 1.5, '#f4f6ff', 4);
      ctx.glow(W.pt(0, 0.2, 1.0), 1.9, '#f4f6ff', 4);
      W.box(0, -0.02, 1.15, 1.9, 0.006, 1.5, '#e9ecdf', { kind: 9, kumi: 4, tane: 0 });
      W.box(0, -0.015, 1.1, 1.1, 0.006, 0.9, '#fff7dc', { kind: 9, kumi: 4, tane: 0 });
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), 0.96, 0.72, y, y + 1.85); }
  });
  BU.touroku('公衆電話', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z) + 0.03, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), s = 0.9, H = 2.2;
      W.box(0, 0, 0, s + 0.04, 0.08, s + 0.04, '#9fa4a6', { kind: 8 });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { W.box(q[0] * s / 2, 0.08, q[1] * s / 2, 0.06, H - 0.08, 0.06, '#d9ddd8', { kind: 8 }); });
      [['f', 0], ['b', 0], ['r', 0], ['l', 0]].forEach(function (q) { W.men(q[0], s / 2, 0, 0.15, s - 0.06, H - 0.45, '#b9cdd4', GARASU); });
      W.box(0, H - 0.3, 0, s + 0.08, 0.3, s + 0.08, '#e9ece8', { kind: 4 });
      W.box(0, H, 0, s + 0.16, 0.06, s + 0.16, '#cfd4d0', { kind: 5 });
      var nw = 0.6; fuda(ctx, W, row['名前'], nw, 0, H - 0.15, s / 2 + 0.045, 0, true, 5);
      W.box(0, 0.95, -s / 2 + 0.15, 0.6, 0.04, 0.3, '#c9c5bb', { kind: 8 });
      W.box(0, 1.0, -s / 2 + 0.12, 0.26, 0.42, 0.18, '#5f9a6a', { kind: 8 });
      W.box(0, H - 0.34, 0, 0.3, 0.03, 0.3, '#f4f6ff', { kind: 9, kumi: 5, tane: 0 });
      ctx.glow(W.pt(0, 1.6, 0), 1.2, '#f4f6ff', 5);
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), 0.96, 0.96, y, y + 2.3); }
  });
  BU.touroku('駅前のポスト', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z) + 0.03, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      W.geo(T.cyl16, 0, 0, 0, 0.5, 0.12, 0.5, '#3a3b3d', { kind: 8 });
      W.geo(T.cyl16, 0, 0.12, 0, 0.42, 1.0, 0.42, C.post, { kind: 8 });
      W.geo(T.ball, 0, 1.12, 0, 0.44, 0.3, 0.44, C.post, { kind: 8 });
      W.box(0, 0.92, 0.2, 0.22, 0.04, 0.03, '#2a2a2a', { kind: 8 });
      W.box(0, 0.62, 0.205, 0.18, 0.12, 0.01, '#f2ede0', { kind: 8 });
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.hashira(row.x, row.z, 0.22, y, y + 1.3); }
  });
  BU.touroku('観光案内図', {
    B: function (ctx, row) { annaizu(ctx, row, false); },
    A: function (ctx, row) { annaizu(ctx, row, true); },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), 2.1, 0.2, y, y + 2.3); }
  });
  function annaizu(ctx, row, A) {
    var y = BU.jimen(row, row.x, row.z) + 0.03, rot = BU.muki(row['向き']), W = ctx.waku(row.x, y, row.z, rot);
    var bw = 1.9, bh = 1.3, by = 0.85, z0 = 0.045;
    [-1, 1].forEach(function (s) { W.box(s * (bw / 2 + 0.04), 0, 0, 0.08, by + bh + 0.1, 0.08, '#6f7f86', { kind: 8 }); });
    W.box(0, by - 0.04, 0, bw + 0.1, bh + 0.1, 0.06, '#6f7f86', { kind: 4 });
    W.box(0, by + 0.03, 0.031, bw - 0.04, bh - 0.06, 0.01, '#efe9d8', { kind: 4 });
    W.box(0, by + bh + 0.06, 0.02, bw + 0.2, 0.06, 0.14, '#5f6e75', { kind: 5 });
    var tw = 1.5, th = tw / ctx0Tate(row['名前']); fuda(ctx, W, row['名前'], tw, 0, by + bh - 0.04 - th / 2, z0, 0, false, 5);
    var S = HZ.S, mx0 = -170, mx1 = 340, mz0 = -380, mz1 = 300, mapH = bh - th - 0.18, sc = mapH / (mx1 - mx0), mapW = (mz1 - mz0) * sc;
    if (mapW > bw - 0.1) { sc = (bw - 0.1) / (mz1 - mz0); mapW = bw - 0.1; mapH = (mx1 - mx0) * sc; }
    var u0 = -mapW / 2, v0 = by + 0.08;
    function P(x, z, dz) { return W.pt(u0 + (z - mz0) * sc, v0 + (x - mx0) * sc, z0 + (dz || 0)); }
    W.box(0, v0, 0.037, mapW, mapH, 0.004, '#e6dfc8', { kind: 4 });
    ((S && S.chikei && S.chikei['水']) || []).forEach(function (Wt) {
      var poly = Wt['多角形']; if (!poly || poly.length < 3) return;
      var pts = poly.map(function (p) { return new THREE.Vector2(Math.max(mz0, Math.min(mz1, p[1])), Math.max(mx0, Math.min(mx1, p[0]))); });
      var tris = THREE.ShapeUtils.triangulateShape(pts, []);
      tris.forEach(function (t) { var a = pts[t[0]], b = pts[t[1]], c = pts[t[2]]; men4(ctx, P(a.y, a.x, -0.003), P(b.y, b.x, -0.003), P(c.y, c.x, -0.003), P(c.y, c.x, -0.003), Wt['種類'] === '海' ? '#8fbfd2' : '#9cc9d6', { kind: 4, mat: 'kabe2' }); });
    });
    var lw = A ? 0.012 : 0.016;
    ((S && S.michi && S.michi['道']) || []).forEach(function (r) {
      var L = r['中心線']; if (!L || (!A && (r['はば'] || 6) < 7)) return;
      var cl = r['階段'] ? '#b9a98e' : (r['はば'] || 6) > 7 ? '#ffffff' : '#fbf7ec';
      for (var i = 0; i + 1 < L.length; i++) {
        var a = L[i], b = L[i + 1]; if (a[0] < mx0 || a[0] > mx1 || b[0] < mx0 || b[0] > mx1) continue;
        ita(ctx, P(a[0], a[1], 0.0), P(b[0], b[1], 0.0), lw * ((r['はば'] || 6) > 7 ? 1.5 : 1), 0.004, cl, { kind: 4 });
      }
    });
    ita(ctx, P(174, mz0 + 20, 0.002), P(174, mz1 - 20, 0.002), 0.012, 0.004, '#5a5f66', { kind: 4 });
    W.box(u0 + (-40 - mz0) * sc, v0 + (166 - mx0) * sc, z0 + 0.003, 0.05, 0.03, 0.004, '#2c3e6b', { kind: 4 });
    W.geo(T.cyl16, u0 + (row.z - mz0) * sc, v0 + (row.x - mx0) * sc, z0 + 0.004, 0.04, 0.04, 0.004, '#c8352a', { kind: 4, rx: Math.PI / 2 });
    if (A) {
      [[-110, -60, '#c98b5a'], [4, 112, '#d04a2e'], [306, 92, '#f2f1ec'], [262, 70, '#c8372d']].forEach(function (q) { W.geo(T.cyl16, u0 + (q[1] - mz0) * sc, v0 + (q[0] - mx0) * sc, z0 + 0.004, 0.03, 0.03, 0.004, q[2], { kind: 4, rx: Math.PI / 2 }); });
    }
    W.box(0, by - 0.04, -0.031, bw + 0.1, bh + 0.1, 0.004, '#8a9499', { kind: 4 });
  }
  BU.touroku('駅前の花壇', {
    B: function (ctx, row) {
      var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], y = BU.jimen(row, (x0 + x1) / 2, (z0 + z1) / 2), R = rndOf(row);
      var W = ctx.waku((x0 + x1) / 2, y, (z0 + z1) / 2, 0), w = x1 - x0, l = z1 - z0;
      W.box(0, 0, 0, w, 0.4, l, '#a86a4f', { kind: 1, moyou: 'タイル' });
      W.box(0, 0.4, 0, w - 0.16, 0.02, l - 0.16, C.tsuchi, { kind: 0 });
      var F = ['#f0b43a', '#e8742a', '#d84a5a', '#f2ede0', '#9a7ac9'];
      var n = Math.max(3, Math.round(Math.max(w, l) / 0.45));
      for (var i = 0; i < n; i++) {
        var t = (i + 0.5) / n, lx = w > l ? -w / 2 + t * w : (R() - 0.5) * (w - 0.4), lz = w > l ? (R() - 0.5) * (l - 0.4) : -l / 2 + t * l;
        W.geo(T.ball0, lx, 0.48, lz, 0.42, 0.28, 0.42, HZ.yuragi(C.midori2, R(), 0.08), { kind: 7 });
        if (R() < 0.8) W.geo(T.ball0, lx + (R() - 0.5) * 0.15, 0.6, lz + (R() - 0.5) * 0.15, 0.2, 0.12, 0.2, F[(R() * F.length) | 0], { kind: 7 });
      }
    },
    atari: function (row, AT) { var y = BU.jimen(row, (row.x[0] + row.x[1]) / 2, (row.z[0] + row.z[1]) / 2); AT.kabe((row.x[0] + row.x[1]) / 2, (row.z[0] + row.z[1]) / 2, 0, row.x[1] - row.x[0], row.z[1] - row.z[0], y, y + 0.4); }
  });
  BU.touroku('駅前の信号', {
    B: function (ctx, row) {
      var Z = row['横断歩道'], R = rndOf(row);
      function roadY(x, z) { return HZ.chikei.H(x, z) + 0.012; }
      for (var x = Z.x[0] + 0.25; x < Z.x[1] - 0.3; x += 0.9) { var yy = roadY(x + 0.22, (Z.z[0] + Z.z[1]) / 2); ctx.waku(x + 0.225, yy, (Z.z[0] + Z.z[1]) / 2, 0).box(0, 0, 0, 0.45, 0.01, Z.z[1] - Z.z[0], HZ.yuragi(C.hakusen, R(), 0.02), { kind: 2 }); }
      (row['停止線'] || []).forEach(function (s) { var yy = roadY((s.x[0] + s.x[1]) / 2, s.z); ctx.waku((s.x[0] + s.x[1]) / 2, yy, s.z, 0).box(0, 0, 0, s.x[1] - s.x[0], 0.01, 0.45, C.hakusen, { kind: 2 }); });
      (row['柱'] || []).forEach(function (p) {
        var g = HZ.chikei.H(p.x, p.z), rot = BU.muki(p['向き']), W = ctx.waku(p.x, g, p.z, rot);
        W.geo(T.cyl8, 0, 0, 0, 0.2, 6.2, 0.2, '#b9bcbd', { kind: 8 });
        var side = (p.x > row.x) ? -1 : 1, ax = side * 3.1;
        var a0 = new V3(p.x, g + 5.9, p.z), a1 = new V3(p.x + ax, g + 5.75, p.z);
        ctx.bou(a0, a1, 0.12, '#b9bcbd');
        var Wh = ctx.waku(p.x + ax, g + 5.2, p.z, rot);
        Wh.box(0, 0, 0, 1.25, 0.42, 0.22, '#7d8488', { kind: 8 });
        [['#3fd08a', 1], ['#5a5640', 0], ['#5a3a36', 0]].forEach(function (q, i) {
          var u = (i - 1) * 0.4;
          Wh.geo(T.cyl16, u, 0.21, 0.11, 0.3, 0.3, 0.02, q[0], q[1] ? { kind: 9, kumi: 5, tane: 0, rx: Math.PI / 2 } : { kind: 8, rx: Math.PI / 2 });
          Wh.box(u, 0.37, 0.18, 0.32, 0.03, 0.16, '#5f6669', { kind: 8 });
          if (q[1]) ctx.glow(Wh.pt(u, 0.21, 0.3), 0.8, '#7ff0b0', 5);
        });
        var pr = BU.muki(p['歩く人の向き']), Wp = ctx.waku(p.x, g + 2.3, p.z, pr);
        Wp.box(0, 0, 0.18, 0.34, 0.72, 0.18, '#7d8488', { kind: 8 });
        Wp.box(0, 0.4, 0.275, 0.26, 0.26, 0.01, '#e05a48', { kind: 9, kumi: 5, tane: 0 });
        Wp.box(0, 0.07, 0.275, 0.26, 0.26, 0.01, '#3f5a4a', { kind: 8 });
        ctx.glow(Wp.pt(0, 0.53, 0.35), 0.5, '#ff8a70', 5);
        Wp.box(0, -1.1, 0.12, 0.16, 0.26, 0.12, '#e8d24a', { kind: 8 });
      });
    },
    atari: function (row, AT) { (row['柱'] || []).forEach(function (p) { var g = HZ.chikei.H(p.x, p.z); AT.hashira(p.x, p.z, 0.12, g, g + 6); }); }
  });
  function homeW(row) {
    var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], east = row['線路がわ'] === '東';
    return { x0: x0, x1: x1, z0: z0, z1: z1, top: row['上面'], east: east, s: east ? 1 : -1, w: x1 - x0, l: z1 - z0, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2 };
  }
  function home(ctx, row, A, far) {
    var H = homeW(row), g = 3.0, W = ctx.waku(H.cx, g, H.cz, 0), w = H.w, l = H.l, s = H.s, eg = s * w / 2, bk = -eg, tp = H.top - g, R = rndOf(row);
    function zl(z) { return z - H.cz; }
    W.box(0, 0, 0, w, tp, l, C.home, { kind: 4, moyou: 'モルタル' });
    W.box(eg + s * 0.004, 0.1, 0, 0.01, tp - 0.32, l, '#aaa59a', { kind: 4 });
    W.box(eg + s * 0.006, tp - 0.3, 0, 0.01, 0.12, l, '#6d6a66', { kind: 4 });
    W.box(eg - s * 0.2, tp, 0, 0.4, 0.02, l, C.fuchi, { kind: 2 });
    W.box(eg - s * 0.95, tp, 0, 0.3, 0.024, l, C.tenji, { kind: 8 });
    W.box(eg - s * 1.12, tp, 0, 0.04, 0.026, l, C.tenjiK, { kind: 8 });
    if (A) for (var bz = -l / 2 + 0.15; bz < l / 2; bz += 0.3) W.box(eg - s * 0.95, tp + 0.024, bz, 0.29, 0.004, 0.012, C.tenjiK, { kind: 8 });
    var gaps = row['柵のすき間'] || [], zs = [H.z0]; gaps.forEach(function (q) { zs.push(q[0]); zs.push(q[1]); }); zs.push(H.z1);
    for (var gi = 0; gi + 1 < zs.length; gi += 2) {
      var za = zs[gi], zb = zs[gi + 1]; if (zb - za < 0.1) continue;
      var fm = W.mat(bk + s * 0.05, tp + 0.6, zl((za + zb) / 2), 1, 1.2, zb - za, Math.PI / 2); ctx.K.add(T.plane, fm, HZ.col(C.ami), { mat: 'ami', kind: 8 });
      W.box(bk + s * 0.05, tp + 1.2, zl((za + zb) / 2), 0.05, 0.05, zb - za, C.saku, { kind: 8 });
      W.box(bk + s * 0.05, tp + 0.02, zl((za + zb) / 2), 0.04, 0.04, zb - za, C.saku, { kind: 8 });
      for (var fz = za; fz <= zb + 0.01; fz += far ? 5 : 2.5) W.box(bk + s * 0.05, tp, zl(Math.min(fz, zb)), 0.05, 1.22, 0.05, C.saku, { kind: 8 });
    }
    [[H.z0 + 0.05, 1], [H.z1 - 0.05, -1]].forEach(function (q) {
      var fm2 = W.mat(0, tp + 0.6, zl(q[0]), w - 0.1, 1.2, 1); ctx.K.add(T.plane, fm2, HZ.col(C.ami), { mat: 'ami', kind: 8 });
      W.box(0, tp + 1.2, zl(q[0]), w, 0.05, 0.05, C.saku, { kind: 8 });
      fuda(ctx, W, 'moji:eki_tachiiri', 1.1, eg - s * 1.6, tp + 0.95, zl(q[0]) + q[1] * 0.04, q[1] > 0 ? 0 : Math.PI, false, 5);
    });
    var Rf = row['屋根'], kz = [];
    if (Rf) {
      var ra = Rf.z[0], rb = Rf.z[1], rl = rb - ra, rz = zl((ra + rb) / 2), cxl = bk + s * 0.85, rh = tp + 3.0, sp = Rf['柱の間'] || 5;
      var xf = eg - s * 0.3, xb = bk + s * 0.05, rw = Math.abs(xf - xb), rcx = (xf + xb) / 2;
      W.box(rcx, rh, rz, rw, 0.09, rl, '#d6d2c8', { kind: 5, kumi: 7, tane: 0 });
      W.box(rcx - s * 0.1, rh + 0.09, rz, rw + 0.3, 0.06, rl + 0.2, '#5f7c80', { kind: 5, moyou: '波板' });
      W.box(xf + s * 0.03, rh - 0.18, rz, 0.06, 0.34, rl + 0.2, '#f0ede4', { kind: 4 });
      W.box(xf + s * 0.062, rh - 0.05, rz, 0.004, 0.04, rl + 0.2, '#2f8a8c', { kind: 4 });
      W.box(xb, rh - 0.12, rz, 0.12, 0.2, rl + 0.2, '#9aa0a2', { kind: 8 });
      for (var cz2 = ra + sp / 2; cz2 < rb; cz2 += sp) {
        var lz = zl(cz2); kz.push(cz2);
        W.box(cxl, 0 + tp, lz, 0.2, 3.0, 0.2, C.tetsu, { kind: 8 });
        W.box(cxl, tp, lz, 0.34, 0.06, 0.34, '#9a9a94', { kind: 8 });
        W.box(rcx, rh - 0.22, lz, rw, 0.22, 0.14, C.tetsu, { kind: 8 });
        ita(ctx, W.pt(cxl, rh - 0.9, lz), W.pt(cxl + s * 0.9, rh - 0.22, lz), 0.1, 0.1, C.tetsu, { kind: 8 });
        ita(ctx, W.pt(cxl, rh - 0.6, lz), W.pt(cxl - s * 0.7, rh - 0.22, lz), 0.1, 0.1, C.tetsu, { kind: 8 });
        if (A) { W.box(cxl + s * 0.12, tp + 2.55, lz, 0.1, 0.16, 0.22, '#d9dcdc', { kind: 8 }); W.box(cxl + s * 0.14, tp + 2.3, lz + 0.14, 0.12, 0.1, 0.12, '#4a4f55', { kind: 8 }); }
        if (A) W.box(cxl + s * 0.11, tp + 1.2, lz, 0.02, 0.22, 0.14, '#c8352a', { kind: 8 });
      }
      if (A) for (var pz = ra + 0.45; pz < rb; pz += 0.9) W.box(rcx, rh - 0.06, zl(pz), rw - 0.1, 0.06, 0.05, '#c9c5bb', { kind: 5 });
      for (var lz2 = ra + sp; lz2 < rb - 0.1; lz2 += sp) {
        W.box(eg - s * 1.6, rh - 0.1, zl(lz2), 0.14, 0.07, 1.25, C.akari, AKARI7);
        ctx.glow(W.pt(eg - s * 1.6, rh - 0.3, zl(lz2)), 1.3, C.akari, 7);
      }
      if (row['のりば']) {
        var nw = 1.05, nh = nw / ctx0Tate(row['のりば']), hz = zl(rb - 1.2);
        W.box(rcx, rh - 0.32 - nh, hz, nw + 0.08, nh + 0.06, 0.04, '#24405a', { kind: 4 });
        ctx.bou(W.pt(rcx - 0.4, rh - 0.3, hz), W.pt(rcx - 0.4, rh - 0.05, hz), 0.02, '#7d8a93'); ctx.bou(W.pt(rcx + 0.4, rh - 0.3, hz), W.pt(rcx + 0.4, rh - 0.05, hz), 0.02, '#7d8a93');
        fuda(ctx, W, row['のりば'], nw, rcx, rh - 0.29 - nh / 2, hz + 0.024, 0, true, 7);
      }
    }
    var bx = bk + s * 0.4;
    (row['ベンチ'] || []).forEach(function (z) {
      var Wb = ctx.waku(H.cx + bx, H.top, z, s > 0 ? Math.PI / 2 : -Math.PI / 2);
      Wb.box(0, 0, 0, 1.9, 0.08, 0.06, C.saku, { kind: 8 });
      [-0.8, 0.8].forEach(function (x) { Wb.box(x, 0, 0, 0.06, 0.4, 0.4, C.saku, { kind: 8 }); });
      for (var i = 0; i < 4; i++) {
        var x = -0.69 + i * 0.46;
        Wb.box(x, 0.4, 0.02, 0.42, 0.05, 0.4, '#7fa3b5', { kind: 8 });
        if (A) Wb.box(x, 0.44, -0.2, 0.42, 0.38, 0.04, '#7fa3b5', { kind: 8 }); else if (i === 0) Wb.box(0, 0.44, -0.2, 1.84, 0.38, 0.04, '#7fa3b5', { kind: 8 });
      }
    });
    (row['駅名標'] || []).forEach(function (z) {
      var Wn = ctx.waku(H.cx + eg - s * 1.9, H.top, z, s > 0 ? Math.PI / 2 : -Math.PI / 2), nw = 1.75, nh = nw / ctx0Tate('moji:ekimeihyou');
      [-0.95, 0.95].forEach(function (x) { Wn.box(x, 0, 0, 0.07, 1.25 + nh + 0.12, 0.07, '#9aa3a8', { kind: 8 }); });
      Wn.box(0, 1.25, 0, nw + 0.16, nh + 0.12, 0.05, '#ffffff', { kind: 4 });
      Wn.box(0, 1.25, 0.027, nw + 0.16, 0.07, 0.006, '#2f8a8c', { kind: 4 }); Wn.box(0, 1.25, -0.027, nw + 0.16, 0.07, 0.006, '#2f8a8c', { kind: 4 });
      fuda(ctx, Wn, 'moji:ekimeihyou', nw, 0, 1.25 + 0.08 + nh / 2, 0.028, 0, true, 7);
      Wn.box(0, 1.25 + nh + 0.12, 0, nw + 0.2, 0.05, 0.12, '#7d8a93', { kind: 8 });
      ctx.glow(Wn.pt(0, 1.3 + nh, 0.3), 1.0, C.akari, 7);
    });
    if (row['時刻表'] != null) {
      var Wj = ctx.waku(H.cx + bk + s * 0.55, H.top, row['時刻表'], s > 0 ? Math.PI / 2 : -Math.PI / 2), jw = 0.62, jh = jw / ctx0Tate('moji:eki_jikoku');
      Wj.box(0, 0, -0.05, 0.08, 2.0, 0.08, '#9aa3a8', { kind: 8 });
      Wj.box(0, 0.95, 0, 0.72, 1.0, 0.04, '#f4f2ec', { kind: 4 });
      fuda(ctx, Wj, 'moji:eki_jikoku', jw, 0, 1.95 - jh / 2 - 0.03, 0.024, 0, false, 5);
      for (var jl = 0; jl < 11; jl++) Wj.box(-0.04 + (jl % 2) * 0.02, 1.0 + jl * 0.07, 0.022, 0.54 - (R() * 0.18), 0.018, 0.004, '#5a6a78', { kind: 4 });
      Wj.box(-0.25, 1.0, 0.022, 0.06, 0.76, 0.004, '#24405a', { kind: 4 });
    }
    if (row['ごみ箱'] != null) {
      var Wg = ctx.waku(H.cx + bk + s * 0.45, H.top, row['ごみ箱'], s > 0 ? Math.PI / 2 : -Math.PI / 2);
      [['#3f7fbf', -0.42], ['#5fa05a', 0], ['#8a8f94', 0.42]].forEach(function (q) { Wg.box(q[1], 0, 0, 0.38, 0.85, 0.34, '#c9ccce', { kind: 8 }); Wg.box(q[1], 0.85, 0, 0.38, 0.06, 0.34, q[0], { kind: 8 }); Wg.box(q[1], 0.62, 0.172, 0.18, 0.08, 0.005, '#2f3236', { kind: 8 }); });
    }
    if (row['停止位置']) {
      var sz = row['停止位置'][0], Ws = ctx.waku(H.cx + eg - s * 1.5, H.top, sz, 0), sw2 = 0.62, sh = sw2 / ctx0Tate('moji:eki_teishi');
      Ws.geo(T.cyl8, 0, 0, 0, 0.06, 2.1, 0.06, '#9aa3a8', { kind: 8 });
      Ws.box(0, 1.8, 0, sw2 + 0.06, sh + 0.06, 0.03, '#2c3e6b', { kind: 4 });
      fuda(ctx, Ws, 'moji:eki_teishi', sw2, 0, 1.83 + sh / 2, 0.018, 0, true, 5);
      if (A) {
        var z0s = row['停止位置'][0], z1s = row['停止位置'][1], cl2 = (z1s - z0s) / 2;
        for (var car = 0; car < 2; car++) [1 / 6, 1 / 2, 5 / 6].forEach(function (f) { var dz = z0s + car * cl2 + f * cl2; W.box(eg - s * 1.35, tp + 0.02, zl(dz), 0.32, 0.006, 1.1, '#5f86a8', { kind: 8 }); });
      }
    }
    (row['灯り'] || []).forEach(function (z) {
      var lx = bk + s * 0.35;
      W.box(lx, tp, zl(z), 0.12, 3.5, 0.12, '#9aa3a8', { kind: 8 });
      W.box(lx + s * 0.55, tp + 3.42, zl(z), 1.2, 0.08, 0.1, '#9aa3a8', { kind: 8 });
      W.box(lx + s * 1.05, tp + 3.32, zl(z), 0.5, 0.1, 0.24, C.akari, AKARI7);
      ctx.glow(W.pt(lx + s * 1.05, tp + 3.1, zl(z)), 1.2, C.akari, 7);
    });
    var Mr = row['待合室'];
    if (Mr) {
      var mx0 = Mr.x[0], mx1 = Mr.x[1], mz0 = Mr.z[0], mz1 = Mr.z[1], mw = mx1 - mx0, ml = mz1 - mz0, Wm = ctx.waku((mx0 + mx1) / 2, H.top, (mz0 + mz1) / 2, 0), mh = 2.35;
      var fx = s > 0 ? mx1 - (mx0 + mx1) / 2 : mx0 - (mx0 + mx1) / 2;
      [[-1, -1], [1, -1], [-1, 1], [1, 1], [-1, 0], [1, 0]].forEach(function (q) { Wm.box(q[0] * (mw / 2 - 0.04), 0, q[1] * (ml / 2 - 0.04), 0.08, mh, 0.08, '#a9b3b8', { kind: 8 }); });
      Wm.box(0, mh, 0, mw + 0.2, 0.12, ml + 0.2, '#c9cfd2', { kind: 5 });
      Wm.box(0, mh - 0.08, 0, mw, 0.08, ml, '#e4e2dc', { kind: 5, kumi: 7, tane: 0 });
      W2men(Wm, 'b', mw, ml, mh); W2men(Wm, 'f', mw, ml, mh);
      Wm.box(-fx, 0.15, 0, 0.02, mh - 0.3, ml - 0.1, '#b9cdd4', GARASU);
      [[-ml / 2 + 0.05, -0.85 - 0.0], [0.85, ml / 2 - 0.05]].forEach(function (q) { Wm.box(fx, 0.15, (q[0] + q[1]) / 2, 0.02, mh - 0.3, q[1] - q[0], '#b9cdd4', GARASU); });
      if (!Mr['木のベンチなし']) Wm.box(-fx + (s > 0 ? 0.25 : -0.25) * -1, 0.42, 0, 0.4, 0.05, ml - 0.4, '#8b6a4c', { kind: 8 });
      if (!Mr['木のベンチなし']) Wm.box(-fx + (s > 0 ? 0.25 : -0.25) * -1, 0, 0, 0.3, 0.42, ml - 0.6, '#7d8a93', { kind: 8 });
      Wm.box(0, mh - 0.12, 0, 0.12, 0.04, 1.0, C.akari, AKARI7);
      ctx.glow(Wm.pt(0, mh - 0.4, 0), 1.4, C.akari, 7);
    }
    function W2men(Wm, face, mw, ml, mh) { Wm.box(0, 0.15, (face === 'f' ? 1 : -1) * (ml / 2 - 0.02), mw - 0.1, mh - 0.3, 0.02, '#b9cdd4', GARASU); }
  }
  BU.touroku('ホーム', {
    B: function (ctx, row) { home(ctx, row, false); },
    A: function (ctx, row) { home(ctx, row, true); },
    C: function (ctx, row) { home(ctx, row, false, true); },
    atari: function (row, AT) {
      var H = homeW(row), top = H.top, bx = H.east ? H.x0 + 0.05 : H.x1 - 0.05, s = H.s, eg = H.cx + s * H.w / 2, bk = H.cx - s * H.w / 2;
      AT.kabe(H.cx, H.cz, 0, H.w, H.l, 2.5, top);
      var gaps = row['柵のすき間'] || [], zs = [H.z0]; gaps.forEach(function (q) { zs.push(q[0]); zs.push(q[1]); }); zs.push(H.z1);
      for (var i = 0; i + 1 < zs.length; i += 2) if (zs[i + 1] - zs[i] > 0.1) AT.kabe(bx, (zs[i] + zs[i + 1]) / 2, 0, 0.1, zs[i + 1] - zs[i], top, top + 1.3);
      AT.kabe(H.cx, H.z0 + 0.05, 0, H.w, 0.1, top, top + 1.3);
      AT.kabe(H.cx, H.z1 - 0.05, 0, H.w, 0.1, top, top + 1.3);
      var Rf = row['屋根'];
      if (Rf) for (var cz = Rf.z[0] + (Rf['柱の間'] || 5) / 2; cz < Rf.z[1]; cz += (Rf['柱の間'] || 5)) AT.hashira(bk + s * 0.85, cz, 0.12, top, top + 3);
      (row['灯り'] || []).forEach(function (z) { AT.hashira(bk + s * 0.35, z, 0.08, top, top + 3.5); });
      (row['ベンチ'] || []).forEach(function (z) { AT.kabe(bk + s * 0.4, z, 0, 0.45, 1.9, top, top + 0.45); });
      (row['駅名標'] || []).forEach(function (z) { [-0.95, 0.95].forEach(function (dz) { AT.hashira(eg - s * 1.9, z + dz, 0.05, top, top + 2.2); }); });
      var Mr = row['待合室'];
      if (Mr) {
        var mz0 = Mr.z[0], mz1 = Mr.z[1], fx = H.east ? Mr.x[1] : Mr.x[0], kx = H.east ? Mr.x[0] : Mr.x[1], mcx = (Mr.x[0] + Mr.x[1]) / 2, mcz = (mz0 + mz1) / 2;
        AT.kabe(kx, mcz, 0, 0.1, mz1 - mz0, top, top + 2.4);
        AT.kabe(mcx, mz0 + 0.03, 0, Mr.x[1] - Mr.x[0], 0.1, top, top + 2.4); AT.kabe(mcx, mz1 - 0.03, 0, Mr.x[1] - Mr.x[0], 0.1, top, top + 2.4);
        AT.kabe(fx, (mz0 + mcz - 0.85) / 2, 0, 0.1, mcz - 0.85 - mz0, top, top + 2.4); AT.kabe(fx, (mcz + 0.85 + mz1) / 2, 0, 0.1, mz1 - mcz - 0.85, top, top + 2.4);
      }
    }
  });
  function koseki(row) {
    var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], y = row['床'], H = row['天井'] || 2.4;
    return { x0: x0, x1: x1, z0: z0, z1: z1, y: y, H: H };
  }
  function kosenkyou(ctx, row, A) {
    var K = koseki(row), cx = (K.x0 + K.x1) / 2, cz = (K.z0 + K.z1) / 2, W = ctx.waku(cx, K.y, cz, 0), w = K.x1 - K.x0, d = K.z1 - K.z0, Hh = K.H, R = rndOf(row);
    var mw = row['窓の間'] || 1.22, top = 4.6, ST = row['階段'] || [];
    W.box(0, -0.45, 0, w, 0.45, d, '#c9c6be', { kind: 4, moyou: 'コンクリート' });
    W.box(0, 0, 0, w - 0.1, 0.012, d - 0.16, '#8a9a90', { kind: 2, kumi: 7, tane: 0 });
    [-1, 1].forEach(function (s) { W.box(0, -0.65, s * (d / 2 + 0.02), w + 0.1, 0.62, 0.14, C.tetsu, { kind: 8 }); });
    [-1, 1].forEach(function (s) {
      var cuts = [K.x0];
      if (s > 0) ST.forEach(function (S) { cuts.push(S.x[0]); cuts.push(S.x[1]); });
      cuts.push(K.x1); cuts.sort(function (a, b) { return a - b; });
      for (var i = 0; i + 1 < cuts.length; i += 2) {
        var xa = cuts[i] - cx, xb = cuts[i + 1] - cx, sl = xb - xa, sm = (xa + xb) / 2; if (sl < 0.05) continue;
        var zo = s * (d / 2 - 0.02), zi = s * (d / 2 - 0.09);
        W.box(sm, 0, zo, sl, 1.0, 0.04, '#e6e2d8', { kind: 4, moyou: 'サイディング' });
        W.box(sm, 0, zi, sl, 1.0, 0.05, '#ddd8c8', { kind: 4 });
        W.box(sm, 0.98, s * (d / 2 - 0.05), sl, 0.05, 0.16, '#c9c5bb', { kind: 4 });
        W.box(sm, 1.0, s * (d / 2 - 0.05), sl, 1.0, 0.02, C.garasu, GARASU);
        W.box(sm, 2.0, s * (d / 2 - 0.05), sl, Hh - 2.0, 0.1, '#e6e2d8', { kind: 4 });
        var nb = Math.max(1, Math.round(sl / mw));
        for (var k = 0; k <= nb; k++) W.box(xa + k * sl / nb, 1.0, s * (d / 2 - 0.05), 0.05, 1.0, 0.08, C.waku, { kind: 8 });
        W.box(sm, 1.48, s * (d / 2 - 0.05), sl, 0.03, 0.06, C.waku, { kind: 8 });
        [0.85, 0.65].forEach(function (hy) { W.box(sm, hy, s * (d / 2 - 0.18), sl, 0.04, 0.04, '#b0a48e', { kind: 8 }); });
        if (A) for (var bx = xa + 0.6; bx < xb; bx += 1.8) W.box(bx, 0.6, s * (d / 2 - 0.15), 0.03, 0.27, 0.06, '#9aa0a2', { kind: 8 });
        for (var px = xa; px <= xb + 0.01; px += mw * 3) W.box(Math.min(px, xb), -0.45, s * (d / 2 + 0.05), 0.14, Hh + 0.45, 0.08, C.tetsu, { kind: 8 });
      }
    });
    W.box(-(w / 2 - 0.05), 0, 0, 0.1, Hh, d, '#e6e2d8', { kind: 4, moyou: 'サイディング' });
    var ex = w / 2 - 0.05;
    W.box(ex, 0, 0, 0.1, 1.0, d, '#e6e2d8', { kind: 4, moyou: 'サイディング' }); W.box(ex, 2.0, 0, 0.1, Hh - 2.0, d, '#e6e2d8', { kind: 4 });
    [-1, 1].forEach(function (s) { W.box(ex, 1.0, s * (d / 2 - 0.2), 0.1, 1.0, 0.4, '#e6e2d8', { kind: 4 }); });
    W.box(ex, 1.0, 0, 0.02, 1.0, d - 0.8, C.garasu, GARASU);
    W.box(ex - 0.06, 0.98, 0, 0.16, 0.05, d - 0.7, '#c9c5bb', { kind: 4 });
    W.box(ex, 1.0, 0, 0.08, 1.0, 0.05, C.waku, { kind: 8 }); W.box(ex, 1.48, 0, 0.08, 0.03, d - 0.8, C.waku, { kind: 8 });
    W.box(-w / 2 + 0.105, 1.0, 0, 0.02, 0.9, 0.66, '#9aa3a8', { kind: 4 });
    W.box(-w / 2 + 0.118, 1.04, 0, 0.01, 0.82, 0.58, '#e9f2f0', { kind: 4 });
    fuda(ctx, W, 'moji:eki_poster2', 0.52, -w / 2 + 0.125, 1.75, 0, Math.PI / 2, false, 5);
    if (A) { W.box(-w / 2 + 0.125, 1.1, 0, 0.004, 0.25, 0.48, '#2f8a8c', { kind: 4 }); W.box(-w / 2 + 0.125, 1.38, 0, 0.004, 0.16, 0.48, '#bfe0dc', { kind: 4 }); }
    W.box(0, Hh, 0, w, 0.05, d, '#cfd1cc', { kind: 5 });
    for (var lx = -w / 2 + 1.5; lx < w / 2 - 0.5; lx += 2.6) { [-0.36, 0.36].forEach(function (dl) { W.box(lx + dl, Hh - 0.05, 0, 0.5, 0.05, 0.09, '#f0e2bc', AKARI7); }); ctx.glow(W.pt(lx, Hh - 0.15, 0), 0.32, C.akari, 7);
       W.box(lx, 0.02, 0, 1.8, 0.006, d - 0.5, '#fff0c4', { kind: 9, kumi: 7, tane: 0 }); W.box(lx, 0.025, 0, 0.9, 0.006, d - 0.9, '#ffe4a0', { kind: 9, kumi: 7, tane: 0 }); }
    W.yane('切妻', 0, Hh + 0.05, 0, w, d, 0.35, '#6b7a7d', { noki: 0.25 });
    var yw = 1.5, yh = yw / ctx0Tate('moji:eki_noriba_yaji');
    W.box(0, Hh - 0.32 - yh, 0, 0.04, yh + 0.06, yw + 0.08, '#24405a', { kind: 4 });
    fuda(ctx, W, 'moji:eki_noriba_yaji', yw, -0.025, Hh - 0.29 - yh / 2, 0, -Math.PI / 2, false, 7);
    fuda(ctx, W, 'moji:eki_noriba_yaji', yw, 0.025, Hh - 0.29 - yh / 2, 0, Math.PI / 2, false, 7);
    ctx.bou(W.pt(0, Hh - 0.29, -0.5), W.pt(0, Hh, -0.5), 0.02, '#7d8a93'); ctx.bou(W.pt(0, Hh - 0.29, 0.5), W.pt(0, Hh, 0.5), 0.02, '#7d8a93');
    [-w / 2 + 0.3, 0, w / 2 - 0.3].forEach(function (x) { [-1, 1].forEach(function (s) { W.box(x, 3.0 - K.y, s * (d / 2 - 0.25), 0.32, K.y - 3.0 - 0.45, 0.32, C.tetsu, { kind: 8 }); }); W.box(x, -1.2, 0, 0.24, 0.6, d - 0.4, C.tetsu, { kind: 8 }); });
    ST.forEach(function (S) {
      var sx = (S.x[0] + S.x[1]) / 2, sw = S.x[1] - S.x[0], za = S.z[0], zb = S.z[1], n = (row['段'] || 34) / 2, rise = (K.y - top) / (n * 2);
      var Wd = ctx.waku(sx, top, 0, 0), run = (Math.abs(zb - za) - 1.2) / 2, dir = zb < za ? -1 : 1, mid = top + (K.y - top) / 2;
      for (var k = 0; k < n * 2; k++) {
        var seg = k < n ? 0 : 1, kk = k % n, z = za + dir * (seg * (run + 1.2) + (kk + 0.5) * run / n), yy = (k + 1) * rise;
        Wd.box(0, 0, z, sw, yy, run / n + 0.01, '#d0ccc4', { kind: 3 });
        if (A) Wd.box(0, yy, z - dir * (run / n / 2 - 0.03), sw, 0.006, 0.05, '#e8c32a', { kind: 3 });
      }
      Wd.box(0, 0, za + dir * (run + 0.6), sw, n * rise, 1.2, '#d0ccc4', { kind: 3 });
      Wd.box(0, 0.002, za + dir * -0.45, sw, 0.02, 0.3, C.tenji, { kind: 8 });
      W.box(sx - cx, 0.013, d / 2 - 0.45, sw, 0.012, 0.3, C.tenji, { kind: 8 });
      var pts = [[za, top], [za + dir * run, mid], [za + dir * (run + 1.2), mid], [zb, K.y]];
      [S.x[0] - 0.06, S.x[1] + 0.06].forEach(function (wx) {
        for (var i = 0; i < 3; i++) {
          var a = pts[i], b = pts[i + 1];
          men4(ctx, new V3(wx, a[1], a[0]), new V3(wx, b[1], b[0]), new V3(wx, b[1] + 1.0, b[0]), new V3(wx, a[1] + 1.0, a[0]), '#e6e2d8', { kind: 4, moyou: 'サイディング' });
          men4(ctx, new V3(wx, a[1] + 1.0, a[0]), new V3(wx, b[1] + 1.0, b[0]), new V3(wx, b[1] + Hh - 0.15, b[0]), new V3(wx, a[1] + Hh - 0.15, a[0]), C.garasu, GARASU);
          ita(ctx, new V3(wx, a[1] + 1.0, a[0]), new V3(wx, b[1] + 1.0, b[0]), 0.06, 0.06, C.waku, { kind: 8 });
          ita(ctx, new V3(wx, a[1] + Hh - 0.15, a[0]), new V3(wx, b[1] + Hh - 0.15, b[0]), 0.1, 0.1, C.tetsu, { kind: 8 });
        }
        for (var t = 0; t <= 1.001; t += 0.25) {
          var zz = za + (zb - za) * t, yb = t < 0.45 ? top + (mid - top) * (t / 0.45) : t < 0.55 ? mid : mid + (K.y - mid) * ((t - 0.55) / 0.45);
          ita(ctx, new V3(wx, yb - 0.05, zz), new V3(wx, yb + Hh - 0.1, zz), 0.1, 0.08, C.tetsu, { kind: 8 });
        }
      });
      for (var i2 = 0; i2 < 3; i2++) {
        var a2 = pts[i2], b2 = pts[i2 + 1];
        men4(ctx, new V3(S.x[0] - 0.3, a2[1] + Hh, a2[0]), new V3(S.x[1] + 0.3, a2[1] + Hh, a2[0]), new V3(S.x[1] + 0.3, b2[1] + Hh, b2[0]), new V3(S.x[0] - 0.3, b2[1] + Hh, b2[0]), '#6b7a7d', { kind: 5 });
        men4(ctx, new V3(S.x[0] - 0.06, a2[1] + Hh - 0.05, a2[0]), new V3(S.x[1] + 0.06, a2[1] + Hh - 0.05, a2[0]), new V3(S.x[1] + 0.06, b2[1] + Hh - 0.05, b2[0]), new V3(S.x[0] - 0.06, b2[1] + Hh - 0.05, b2[0]), '#f4f2ec', { kind: 5 });
      }
      men4(ctx, new V3(S.x[0] - 0.3, top + Hh, za), new V3(S.x[1] + 0.3, top + Hh, za), new V3(S.x[1] + 0.3, top + Hh - 0.3, za), new V3(S.x[0] - 0.3, top + Hh - 0.3, za), '#f0ede4', { kind: 4 });
      [-1, 1].forEach(function (s) {
        [0.85, 0.65].forEach(function (hy) {
          for (var i3 = 0; i3 < 3; i3++) { var a3 = pts[i3], b3 = pts[i3 + 1]; ctx.bou(new V3(sx + s * (sw / 2 - 0.04), a3[1] + hy, a3[0]), new V3(sx + s * (sw / 2 - 0.04), b3[1] + hy, b3[0]), 0.045, '#b0a48e', { kind: 8 }); }
        });
      });
      W.box(sx - cx, mid - K.y + Hh - 0.08, za + dir * (run + 0.6) - cz, 0.12, 0.05, 1.0, C.akari, AKARI7);
      ctx.glow(new V3(sx, mid + Hh - 0.3, za + dir * (run + 0.6)), 1.0, C.akari, 7);
    });
  }
  BU.touroku('跨線橋', {
    B: function (ctx, row) { kosenkyou(ctx, row, false); },
    A: function (ctx, row) { kosenkyou(ctx, row, true); },
    atari: function (row, AT) {
      var K = koseki(row), w = K.x1 - K.x0, d = K.z1 - K.z0, cx = (K.x0 + K.x1) / 2, cz = (K.z0 + K.z1) / 2;
      AT.yuka(cx, cz, 0, w, d, K.y, 0.4);
      AT.kabe(cx, K.z0 + 0.05, 0, w, 0.1, K.y, K.y + K.H);
      AT.kabe(K.x0 + 0.05, cz, 0, 0.1, d, K.y, K.y + K.H); AT.kabe(K.x1 - 0.05, cz, 0, 0.1, d, K.y, K.y + K.H);
      var xs = [K.x0]; (row['階段'] || []).forEach(function (S) { xs.push(S.x[0]); xs.push(S.x[1]); }); xs.push(K.x1); xs.sort(function (a, b) { return a - b; });
      for (var i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > 0.05) AT.kabe((xs[i] + xs[i + 1]) / 2, K.z1 - 0.05, 0, xs[i + 1] - xs[i], 0.1, K.y, K.y + K.H);
      (row['階段'] || []).forEach(function (S) {
        var sx = (S.x[0] + S.x[1]) / 2, sw = S.x[1] - S.x[0], za = S.z[0], zb = S.z[1], n = (row['段'] || 34) / 2, top = 4.6, run = (Math.abs(zb - za) - 1.2) / 2, dir = zb < za ? -1 : 1, mid = top + (K.y - top) / 2;
        AT.kaidan([sx, za, top], [sx, za + dir * run, mid], sw, n, top);
        AT.yuka(sx, za + dir * (run + 0.6), 0, sw, 1.2, mid, mid - top);
        AT.kaidan([sx, za + dir * (run + 1.2), mid], [sx, zb, K.y], sw, n, top);
        [S.x[0] - 0.06, S.x[1] + 0.06].forEach(function (wx) { AT.kabe(wx, (za + zb) / 2, 0, 0.08, Math.abs(zb - za) - 0.4, top, top + 2.4); });
      });
    }
  });
  function densha(ctx, row, A) {
    if (row['出す'] === false) return;
    var n = row['両'] || 2, CL = row['1両'] || 20, wd = row['はば'] || 2.95, rail = row['レール'] || 3.5, roof = row['屋根'] || 3.65, Cc = row['色'] || {};
    var z0 = row.z[0], z1 = row.z[1], body = Cc['車体'] || '#e8ebe9', obi = Cc['帯'] || '#2f8a8c', sen = Cc['線'] || '#2c3e6b', yane = Cc['屋根'] || '#8a8d90';
    for (var i = 0; i < n; i++) {
      var zc = z0 + (i + 0.5) * (z1 - z0) / n, W = ctx.waku(row.x, rail, zc, Math.PI / 2), L = CL - 0.5;
      var front = (i === 0) ? 1 : (i === n - 1 ? -1 : 0);
      W.box(0, 0.15, 0, L - 3.0, 0.75, wd - 0.5, '#3b3f44', { kind: 8 });
      [-1, 1].forEach(function (b) { W.box(b * (L / 2 - 2.6), 0.05, 0, 2.6, 0.75, wd - 0.3, '#2f3236', { kind: 8 }); });
      if (front) {
        W.box(0, 0.95, 0, L, 1.0, wd, body, { kind: 4 });
        W.box(-front * 0.4, 1.95, 0, L - 0.8, roof - 0.2 - 1.95, wd, body, { kind: 4 });
        ita(ctx, W.pt(front * (L / 2), 1.95, 0), W.pt(front * (L / 2 - 0.8), roof - 0.22, 0), wd - 0.05, 0.1, body, { kind: 4 });
        ita(ctx, W.pt(front * (L / 2 + 0.03), 2.02, 0), W.pt(front * (L / 2 - 0.62), roof - 0.62, 0), wd - 0.5, 0.05, '#2a2d31', { kind: 8 });
      } else W.box(0, 0.95, 0, L, roof - 1.15, wd, body, { kind: 4 });
      W.box(0, roof - 0.2, 0, L - 0.1, 0.1, wd - 0.2, body, { kind: 4 });
      W.box(0, roof - 0.12, 0, L - 0.4, 0.1, wd - 0.7, body, { kind: 4 });
      W.box(0, roof - 0.05, 0, L - 0.9, 0.1, wd - 1.5, yane, { kind: 5 });
      if (A) { W.box(-L / 4, roof, 0, 2.2, 0.38, 1.9, '#b9bcbd', { kind: 5 }); W.box(L / 4, roof, 0, 2.2, 0.38, 1.9, '#b9bcbd', { kind: 5 }); }
      [-1, 1].forEach(function (s) {
        var fz = s * (wd / 2 + 0.004), fc = s > 0 ? 'f' : 'b';
        W.box(0, 1.5, fz, L, 0.3, 0.008, obi, { kind: 4 }); W.box(0, 1.42, fz, L, 0.06, 0.009, sen, { kind: 4 });
        var doors = [-L / 3, 0, L / 3];
        doors.forEach(function (u) {
          W.men(fc, wd / 2 + 0.008, s * u, 1.0, 1.32, 1.86, '#d5d9d6', { kind: 4 });
          W.men(fc, wd / 2 + 0.012, s * (u - 0.33), 1.95, 0.42, 0.72, '#5f7a92', { kind: 9, kumi: 7, tane: 0 });
          W.men(fc, wd / 2 + 0.012, s * (u + 0.33), 1.95, 0.42, 0.72, '#5f7a92', { kind: 9, kumi: 7, tane: 0 });
          W.men(fc, wd / 2 + 0.013, s * u, 1.0, 0.02, 1.86, '#8f9496', { kind: 8 });
        });
        var wins = [[-L / 2 + 1.55, 1.0], [-L / 3 + 1.7, 1.7], [-L / 6 + 0.0, 1.7], [-1.7, 1.7], [1.7, 1.7], [L / 6, 1.7], [L / 3 - 1.7, 1.7], [L / 2 - 1.55, 1.0]];
        wins.forEach(function (q) { if (Math.abs(q[0]) < 0.9 || Math.abs(Math.abs(q[0]) - L / 3) < 0.9) return; W.men(fc, wd / 2 + 0.01, s * q[0], 1.85, q[1], 0.98, '#5f7a92', { kind: 9, kumi: 7, tane: 0 }); });
      });
      if (front) {
        var fx = front * (L / 2 + 0.004), Wf = ctx.waku(row.x, rail, zc - front * (L / 2 + 0.004) * 1, front > 0 ? Math.PI : 0);
        W.box(fx, 1.2, 0, 0.012, 0.75, wd - 0.2, '#2a2d31', { kind: 8 });
                W.box(fx + front * 0.006, 1.42, 0, 0.01, 0.12, wd, obi, { kind: 4 });
        [-1, 1].forEach(function (s) { W.box(fx + front * 0.01, 1.12, s * 1.05, 0.02, 0.14, 0.3, '#f4f6ff', { kind: 9, kumi: 7, tane: 0 }); });
        W.box(fx + front * 0.15, 0.55, 0, 0.3, 0.2, 0.3, '#3b3f44', { kind: 8 });
        var iw = 0.9; if (row['行き先']) fuda(ctx, Wf, row['行き先'], iw, 0, 3.0, -0.5, 0, false, 7);
        if (i === 0) {
          var py = roof + 0.1;
          W.box(front * (L / 2 - 4.0), roof, 0, 1.4, 0.12, 1.4, '#555b61', { kind: 8 });
          ctx.bou(W.pt(front * (L / 2 - 4.6), py, 0), W.pt(front * (L / 2 - 3.6), py + 0.35, 0), 0.05, '#555b61');
          ctx.bou(W.pt(front * (L / 2 - 3.6), py + 0.35, 0), W.pt(front * (L / 2 - 4.6), py + 0.5, 0), 0.04, '#555b61');
          W.box(front * (L / 2 - 4.6), py + 0.48, 0, 0.08, 0.05, 1.7, '#555b61', { kind: 8 });
        }
      }
    }
  }
  BU.touroku('電車', {
    B: function (ctx, row) { densha(ctx, row, false); },
    A: function (ctx, row) { densha(ctx, row, true); },
    atari: function (row, AT) { if (row['出す'] === false) return; AT.kabe(row.x, (row.z[0] + row.z[1]) / 2, 0, (row['はば'] || 2.95), row.z[1] - row.z[0], 3.0, (row['レール'] || 3.5) + (row['屋根'] || 3.65)); }
  });
  function fumikiri(ctx, row, A, far) {
    var L = null; HZ.chikei.roads.forEach(function (r) { if (r.row.id === row['道']) L = r; });
    var F = L && L.row['踏切'], x0 = F ? F.x[0] : row.x - 9, x1 = F ? F.x[1] : row.x + 9, hw = L ? L.w / 2 : 3;
    var ry = HZ.chikei.H(row.x, row.z);
    [172.05, 176.05].forEach(function (rx) { var Wb = ctx.waku(rx, ry, row.z, 0); Wb.box(0, 0.0, 0, 2.6, 0.06, hw * 2 - 0.2, '#8f8d88', { kind: 2 }); [-0.72, 0.72].forEach(function (o) { Wb.box(o, 0.06, 0, 0.1, 0.008, hw * 2 - 0.2, '#5a5550', { kind: 2 }); }); });
    [[x0 - 3.0, row.z - hw / 2, hw], [x1 + 3.0, row.z + hw / 2, hw]].forEach(function (q) { var y = HZ.chikei.H(q[0], q[1]) + 0.012; ctx.waku(q[0], y, q[1], 0).box(0, 0, 0, 0.45, 0.01, q[2] - 0.3, C.hakusen, { kind: 2 }); });
    [[x0 - 0.6, row.z - hw - 0.5, 0], [x1 + 0.6, row.z + hw + 0.5, Math.PI]].forEach(function (q) {
      var y = HZ.chikei.H(q[0], q[1]), W = ctx.waku(q[0], y, q[1], q[2] - Math.PI / 2);
      W.geo(T.cyl8, 0, 0, 0, 0.17, 3.55, 0.17, '#f2f2ee', { kind: 8 });
      for (var i = 0; i < (far ? 2 : 6); i++) W.geo(T.cyl8, 0, far ? 0.5 + i * 0.9 : 0.12 + i * 0.3, 0, 0.18, far ? 0.5 : 0.15, 0.18, C.fumiK, { kind: 8 });
      [0.75, -0.75].forEach(function (a) { var m = W.mat(0, 3.15, 0.14, 1, 1, 1); m.multiply(new M4().makeRotationZ(a)); m.multiply(new M4().makeScale(1.35, 0.2, 0.04)); m.multiply(new M4().makeTranslation(0, -0.5, 0)); ctx.K.add(T.box, m, HZ.col(C.fumiY), { kind: 8 });
        if (A) for (var k = -2; k <= 2; k++) { var m2 = W.mat(0, 3.15, 0.162, 1, 1, 1); m2.multiply(new M4().makeRotationZ(a)); m2.multiply(new M4().makeTranslation(k * 0.27, 0, 0)); m2.multiply(new M4().makeScale(0.11, 0.2, 0.01)); m2.multiply(new M4().makeTranslation(0, -0.5, 0)); ctx.K.add(T.box, m2, HZ.col(C.fumiK), { kind: 8 }); } });
      (far ? [1] : [1, -1]).forEach(function (f) {
        if (far) { [-0.36, 0.36].forEach(function (u) { W.geo(T.cyl16, u, 2.39, f * 0.15, 0.42, 0.42, 0.03, '#2a2a2a', { kind: 8, rx: Math.PI / 2 }); W.geo(T.cyl16, u, 2.39, f * 0.17, 0.24, 0.24, 0.02, '#7a2a24', { kind: 9, kumi: 9, tane: 0, rx: Math.PI / 2 }); }); return; }
        W.box(0, 2.36, f * 0.13, 1.05, 0.06, 0.04, '#2a2a2a', { kind: 8 });
        [-0.36, 0.36].forEach(function (u) {
          W.geo(T.cyl24, u, 2.39, f * 0.15, 0.42, 0.42, 0.03, '#2a2a2a', { kind: 8, rx: Math.PI / 2 });
          W.geo(T.cyl16, u, 2.39, f * 0.17, 0.24, 0.24, 0.02, '#7a2a24', { kind: 9, kumi: 9, tane: 0, rx: Math.PI / 2 });
          W.box(u, 2.53, f * 0.25, 0.28, 0.03, 0.2, '#2a2a2a', { kind: 8 });
        });
        W.box(0, 1.95, f * 0.14, 0.62, 0.22, 0.06, '#2a2a2a', { kind: 8 });
        [-0.15, 0.15].forEach(function (u, j) { var m3 = W.mat(u, 2.06, f * 0.175, 1, 1, 1); m3.multiply(new M4().makeRotationZ(j ? -Math.PI / 2 : Math.PI / 2)); m3.multiply(new M4().makeScale(0.14, 0.16, 0.01)); m3.multiply(new M4().makeTranslation(0, -0.5, 0)); ctx.K.add(T.cone8, m3, HZ.col('#f0a640'), { kind: 9, kumi: 9, tane: 0 }); });
      });
      if (!far) W.geo(T.ball, 0, 3.0, 0, 0.22, 0.18, 0.22, C.fumiK, { kind: 8 });
      if (row['名前'] && !far) { var nw = 0.95, nh = nw / ctx0Tate(row['名前']); W.box(0, 1.3, 0.1, nw + 0.06, nh + 0.06, 0.02, '#ffffff', { kind: 4 }); fuda(ctx, W, row['名前'], nw, 0, 1.33 + nh / 2, 0.112, 0, false, 5); }
      W.box(0.55, 0, 0, 0.36, 1.1, 0.36, '#e9e6dc', { kind: 8 }); W.box(0.55, 0.75, 0.182, 0.36, 0.2, 0.004, C.fumiK, { kind: 8 });
      var nseg = far ? 4 : 10, segL = (hw * 2 + 0.4) / nseg;
      if (row['遮断'] === '下りる') {
        var p0 = W.pt(0.55, 1.05, 0.25), dzs = q[2] === 0 ? 1 : -1, nb = far ? 4 : 10, bl = (hw - 0.2) / nb;
        for (var k3 = 0; k3 < nb; k3++) ctx.bou(new V3(p0.x, p0.y, p0.z + dzs * bl * k3), new V3(p0.x, p0.y, p0.z + dzs * bl * (k3 + 1)), 0.045, k3 % 2 ? C.fumiK : C.fumiY, { kind: 8 });
      } else {
      for (var k2 = 0; k2 < nseg; k2++) W.geo(T.cyl8, 0.55, 1.1 + k2 * segL, 0.25, 0.09, segL, 0.09, k2 % 2 ? C.fumiK : C.fumiY, { kind: 8 });
      W.geo(T.cyl8, 0.55, 1.1 + nseg * segL, 0.25, 0.04, 0.6, 0.04, '#e9e8e2', { kind: 8 });
      }
      ctx.glow(W.pt(0, 2.4, 0.4), row['遮断'] === '下りる' ? 1.1 : 0.7, '#ff5a40', 9);
    });
  }
  BU.touroku('踏切', {
    B: function (ctx, row) { fumikiri(ctx, row, false, false); },
    A: function (ctx, row) { fumikiri(ctx, row, true, false); },
    C: function (ctx, row) { fumikiri(ctx, row, false, true); },
    atari: function (row, AT) {
      var L = null; HZ.chikei.roads.forEach(function (r) { if (r.row.id === row['道']) L = r; });
      var F = L && L.row['踏切'], x0 = F ? F.x[0] : row.x - 9, x1 = F ? F.x[1] : row.x + 9, hw = L ? L.w / 2 : 3;
      [[x0 - 0.6, row.z - hw - 0.5], [x1 + 0.6, row.z + hw + 0.5]].forEach(function (q) { var y = HZ.chikei.H(q[0], q[1]); AT.hashira(q[0], q[1], 0.1, y, y + 3.4); });
    }
  });
  function kasen(ctx, row, A, far) {
    var rail = row['レール'] || 3.5, X = row.x, z0 = row.z[0], z1 = row.z[1], st = row['柱の間'] || 45, z00 = row['柱の z'] || 0;
    var hz = row['ホーム'] ? row['ホーム'].z : [0, 0], bz = row['跨線橋'] ? row['跨線橋'].z : null, PX = row['柱の x'] || {};
    var yT = rail + (row['トロリ線'] || 5.2), yC = rail + (row['ちょう架線'] || 5.9);
    function tunnel(z) { return HZ.chikei.H((X[0] + X[1]) / 2, z) > rail + 6; }
    function water(z) { return HZ.chikei.isWater && HZ.chikei.isWater((X[0] + X[1]) / 2, z); }
    var sup = [];
    for (var z = z00 - Math.ceil((z00 - z0) / st) * st; z <= z1; z += st) {
      if (z < z0) continue;
      if (bz != null && Math.abs(z - bz) < st / 2 && Math.abs(z - bz) < 12) continue;
      if (tunnel(z) || water(z)) { sup.push({ z: z, nashi: true }); continue; }
      sup.push({ z: z, hashira: true });
    }
    if (bz != null) sup.push({ z: bz, hashi: true });
    sup.sort(function (a, b) { return a.z - b.z; });
    sup.forEach(function (S) {
      if (!S.hashira) return;
      var onHome = S.z > hz[0] && S.z < hz[1], xs = onHome ? (PX['ホーム'] || [167.0, 180.6]) : (PX['外'] || [169.35, 178.75]);
      xs.forEach(function (x) { var g = onHome ? 4.6 : HZ.chikei.H(x, S.z); var W = ctx.waku(x, g, S.z, 0); W.box(0, 0, 0, 0.3, yC + 1.9 - g, 0.3, '#8d9497', { kind: 8 }); W.box(0, 0, 0, 0.45, 0.12, 0.45, '#a7a49c', { kind: 8 }); });
      var Wb = ctx.waku((xs[0] + xs[1]) / 2, yC + 1.35, S.z, 0), bw = Math.abs(xs[1] - xs[0]) + 0.3;
      Wb.box(0, 0, 0, bw, 0.45, 0.22, '#8d9497', { kind: 8 });
      if (A && Math.abs(S.z + 30) < 80) for (var tx = -bw / 2 + 0.4; tx < bw / 2 - 0.3; tx += 0.6) ita(ctx, Wb.pt(tx, 0.05, 0), Wb.pt(tx + 0.3, 0.4, 0), 0.04, 0.04, '#7d8488', { kind: 8 });
      X.forEach(function (x) {
        ctx.bou(new V3(x - 0.25, yC + 1.35, S.z), new V3(x - 0.25, yT + 0.1, S.z), 0.06, '#8d9497');
        if (!far) ctx.bou(new V3(x - 0.25, yT + 0.25, S.z), new V3(x + 0.05, yT, S.z), 0.04, '#8d9497');
        if (!far) ctx.bou(new V3(x - 0.25, yC, S.z), new V3(x, yC, S.z), 0.04, '#8d9497');
      });
    });
    if (bz != null) X.forEach(function (x) { ctx.bou(new V3(x, 9.55, bz), new V3(x, yT + 0.05, bz), 0.05, '#8d9497'); });
    var dark = '#3a3f44';
    for (var i = 0; i + 1 < sup.length; i++) {
      var a = sup[i], b = sup[i + 1]; if (b.z - a.z > st * 2.2) continue;
      if (a.nashi && b.nashi) continue;
      var za = a.z, zb = b.z;
      if (a.nashi) za = b.z - st * 0.6; if (b.nashi) zb = a.z + st * 0.6;
      X.forEach(function (x) {
        var yCa = a.hashi ? 9.5 : yC, yCb = b.hashi ? 9.5 : yC;
        ctx.bou(new V3(x, yT, za), new V3(x, yT, zb), 0.022, dark);
        var m = (za + zb) / 2, sag = 0.18;
        if (far) { ctx.bou(new V3(x, yCa, za), new V3(x, (yCa + yCb) / 2 - sag, m), 0.03, dark); ctx.bou(new V3(x, (yCa + yCb) / 2 - sag, m), new V3(x, yCb, zb), 0.03, dark); return; }
        ctx.bou(new V3(x, yCa, za), new V3(x, (yCa + yCb) / 2 - sag * 0.6, za + (zb - za) * 0.25), 0.026, dark);
        ctx.bou(new V3(x, (yCa + yCb) / 2 - sag * 0.6, za + (zb - za) * 0.25), new V3(x, (yCa + yCb) / 2 - sag, m), 0.026, dark);
        ctx.bou(new V3(x, (yCa + yCb) / 2 - sag, m), new V3(x, (yCa + yCb) / 2 - sag * 0.6, za + (zb - za) * 0.75), 0.026, dark);
        ctx.bou(new V3(x, (yCa + yCb) / 2 - sag * 0.6, za + (zb - za) * 0.75), new V3(x, yCb, zb), 0.026, dark);
        if (A && za > -115 && zb < 60) for (var hz2 = za + 5; hz2 < zb - 2; hz2 += 5) {
          var tt = (hz2 - za) / (zb - za), yy = (yCa + yCb) / 2 - sag * (1 - Math.pow(2 * tt - 1, 2));
          ctx.bou(new V3(x, yT, hz2), new V3(x, yy, hz2), 0.01, dark);
        }
      });
    }
  }
  BU.touroku('架線', {
    B: function (ctx, row) { kasen(ctx, row, false, false); },
    A: function (ctx, row) { kasen(ctx, row, true, false); },
    C: function (ctx, row) { kasen(ctx, row, false, true); },
    atari: function (row, AT) {
      var X = row.x, st = row['柱の間'] || 45, z00 = row['柱の z'] || 0, hz = row['ホーム'] ? row['ホーム'].z : [0, 0], bz = row['跨線橋'] ? row['跨線橋'].z : null, PX = row['柱の x'] || {}, rail = row['レール'] || 3.5;
      for (var z = z00 - Math.ceil((z00 - row.z[0]) / st) * st; z <= row.z[1]; z += st) {
        if (z < row.z[0] || (bz != null && Math.abs(z - bz) < 12)) continue;
        if (HZ.chikei.H((X[0] + X[1]) / 2, z) > rail + 6) continue;
        var onHome = z > hz[0] && z < hz[1], xs = onHome ? (PX['ホーム'] || [167.0, 180.6]) : (PX['外'] || [169.35, 178.75]);
        xs.forEach(function (x) { var g = onHome ? 4.6 : HZ.chikei.H(x, z); AT.hashira(x, z, 0.16, g, g + 6); });
      }
    }
  });
  BU.touroku('出発信号機', {
    B: function (ctx, row) {
      var g = HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, g, row.z, BU.muki(row['向き']));
      W.box(0, 0, 0, 0.6, 0.3, 0.6, '#a7a49c', { kind: 8 });
      W.geo(T.cyl8, 0, 0.3, 0, 0.2, 5.0, 0.2, '#8d9497', { kind: 8 });
      W.box(0, 4.1, 0.12, 0.62, 1.55, 0.08, '#2a2a2a', { kind: 8 });
      [['#3a5a4a', 0], ['#5a5640', 0], ['#e0503c', 1]].forEach(function (q, i) {
        var yy = 5.38 - i * 0.48;
        W.geo(T.cyl16, 0, yy, 0.16, 0.3, 0.3, 0.02, q[0], q[1] ? { kind: 9, kumi: 5, tane: 0, rx: Math.PI / 2 } : { kind: 8, rx: Math.PI / 2 });
        W.box(0, yy + 0.14, 0.24, 0.34, 0.03, 0.18, '#2a2a2a', { kind: 8 });
        if (q[1]) ctx.glow(W.pt(0, yy, 0.4), 0.6, '#ff6a50', 5);
      });
    },
    atari: function (row, AT) { var g = HZ.chikei.H(row.x, row.z); AT.hashira(row.x, row.z, 0.15, g, g + 5); }
  });
})();
