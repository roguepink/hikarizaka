(function () {
  'use strict';
  var HZ = window.HZ;
  var ss = HZ.ss, mix = HZ.mix;
  var CH = HZ.chikei = {};
  var C, M, FAR;
  var LAYERS = [null];
  var R = null;
  CH.riverZ = function (x) { var K = FAR['川']; return K.z + K['うねりの大きさ'] * Math.sin(x / K['うねりの長さ']); };
  CH.coastX = function (z) {
    var cx = FAR['海岸の線'], MS = FAR['岬'];
    for (var i = 0; i < MS.length; i++) { var Mi = MS[i], d = (z - Mi.z) / Mi['はば']; cx += Mi['出っぱり'] * Math.exp(-d * d); }
    cx -= 14 * ss(185, 260, z) * (1 - ss(400, 560, z));
    var Q = FAR['港の岸壁']; if (z > Q.z[0] && z < Q.z[1]) cx = Math.max(cx, Q.x);
    return cx;
  };
  function mount(u, x, z) {
    var Y = FAR['山'];
    var n1 = HZ.fbm(x * 0.006, z * 0.006, 4), n2 = HZ.fbm(x * 0.0016 + 3, z * 0.0016, 3);
    var h = (Y['高さ'] * (0.75 + 0.6 * n1)) * ss(Y['はじめ'], Y['おわり'], u);
    h += (110 + 210 * n2) * ss(500, 2300, u);
    h += (160 + 380 * HZ.fbm(x * 0.0007, z * 0.0009 + 7, 3)) * ss(2200, 6000, u);
    var r = Math.abs(HZ.noise(x * 0.004 + 11, z * 0.0025) - 0.5) * 2;
    h += (1 - r) * 40 * ss(300, 900, u);
    return h;
  }
  var FV = null;
  function tabAt(T, k, col) {
    if (k <= T[0][0]) return T[0][col];
    var n = T.length - 1; if (k >= T[n][0]) return T[n][col];
    for (var i = 0; i < n; i++) if (k < T[i + 1][0]) { var t = (k - T[i][0]) / (T[i + 1][0] - T[i][0]); return T[i][col] + (T[i + 1][col] - T[i][col]) * t; }
    return T[n][col];
  }
  function polyIn(P, x, z) {
    var c = false;
    for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
    return c;
  }
  function polyDist(P, x, z) {
    if (polyIn(P, x, z)) return 0;
    var best = 1e9;
    for (var i = 0, j = P.length - 1; i < P.length; j = i++) best = Math.min(best, projSeg(P[j][0], P[j][1], P[i][0], P[i][1], x, z).d);
    return best;
  }
  CH.polyIn = polyIn; CH.polyDist = polyDist;
  function lineDist(P, x, z) { var b = 1e9; for (var i = 0; i < P.length - 1; i++) b = Math.min(b, projSeg(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], x, z).d); return b; }
  function prepFar() {
    var V = FAR['谷'] || null, sort = function (T) { return T.slice().sort(function (a, b) { return a[0] - b[0]; }); };
    FV = {
      u0: sort(FAR['山すその線'] || [[0, FAR['山']['はじめ']]]),
      vN: V ? sort(V['北のふち']) : null, vS: V ? sort(V['南のふち']) : null, V: V,
      dan: FAR['段の続き'] || { '北': [-620, -420], '南': [1e6, 1e6] },
      oka: FAR['南の丘'] || null, kiri: FAR['切り通し'] || null, tani: FAR['小さな谷'] || [], flats: [], kasen: FAR['河川敷'] || null,
      core: C['範囲']['芯']
    };
    FV.tani.forEach(function (T) { var b = [1e9, -1e9, 1e9, -1e9]; T['線'].forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); }); T._bb = b; });
    if (FV.oka) { var o = FV.oka, b = [1e9, -1e9, 1e9, -1e9]; o['多角形'].forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); }); o._bb = b; }
    (FAR['平らにする所'] || []).forEach(function (f) { FV.flats.push({ x: f.x, z: f.z, r: f['半径'] || 10, h: Hfar0(f.x, f.z) }); });
    if (FV.kasen && M) {
      var byId = {}; (M['道'] || []).forEach(function (r) { byId[r.id] = r; });
      var line = function (id) { var r = byId[id]; return r ? sort(r['中心線'].map(function (p) { return [p[0], p[1]]; })) : null; };
      FV.kasenN = line(FV.kasen['北の堤防の道']); FV.kasenS = line(FV.kasen['南の堤防の道']);
    }
  }
  function valleyV(x, z) {
    if (!FV.vN) return 1;
    var dz = z - CH.riverZ(x), oN = tabAt(FV.vN, x, 1), bN = tabAt(FV.vN, x, 2), oS = tabAt(FV.vS, x, 1), bS = tabAt(FV.vS, x, 2);
    var out = dz < -oN ? (-oN - dz) / bN : dz > oS ? (dz - oS) / bS : 0;
    return ss(0, 1, out);
  }
  function floorH(x) { var V = FV.V; return V ? V['谷底の高さ'] + V['上りの割合'] * Math.max(0, -150 - x) : 2; }
  CH.valleyV = function (x, z) { return valleyV(x, z); };
  CH.floorH = function (x) { return floorH(x); };
  function okaH(x, z) {
    var o = FV.oka; if (!o) return 0;
    var b = o._bb, f = o['ふち'] || 20;
    if (x < b[0] - f || x > b[1] + f || z < b[2] - f || z > b[3] + f) return 0;
    return o['高さ'] * (1 - ss(0, f, polyDist(o['多角形'], x, z)));
  }
  function Hfar0(x, z) {
    var cx = CH.coastX(z), u = cx - x, LOW = FAR['下の町の高さ'], D = FAR['段の形'], i;
    var wd = ss(FV.dan['北'][0], FV.dan['北'][1], z) * (1 - ss(FV.dan['南'][0], FV.dan['南'][1], z)), st = 0;
    if (wd > 0) for (i = 0; i < D.length; i++) st += D[i][1] * ss(D[i][0] - 2, D[i][0] + 2, u);
    var low = LOW + 0.8 * ss(10, 92, u) + st * wd;
    var Y = FAR['山'], mt = mount(u - tabAt(FV.u0, z, 1) + Y['はじめ'], x, z), cr = 0, MS = FAR['岬'];
    for (i = 0; i < MS.length; i++) {
      var R = MS[i]['尾根']; if (!R) continue;
      var d = (z - MS[i].z) / R['はば'], e = Math.exp(-d * d); if (e < 0.02 || u < -2) continue;
      cr = Math.max(cr, R['高さ'] * e * (0.5 + 0.5 * ss(0, 420, u)) * (0.86 + 0.28 * HZ.fbm(x * 0.012 + 4, z * 0.012, 2)));
    }
    var t = low + Math.max(mt, cr);
    var fl = floorH(x), v = valleyV(x, z);
    var h = t > fl ? mix(fl, t, v) : t;
    h += okaH(x, z);
    for (i = 0; i < FV.tani.length; i++) {
      var T = FV.tani[i], b = T._bb, w = T['はば'];
      if (x < b[0] - w || x > b[1] + w || z < b[2] - w || z > b[3] + w) continue;
      var dd = lineDist(T['線'], x, z); if (dd >= w) continue;
      var k = 1 - dd / w; h -= T['深さ'] * k * k * ss(0, 30, h - 36);
    }
    for (i = 0; i < FV.flats.length; i++) {
      var F = FV.flats[i], df = Math.hypot(x - F.x, z - F.z); if (df < F.r * 2.2) h = mix(F.h, h, ss(F.r, F.r * 2.2, df));
    }
    var K = FV.kiri;
    if (K && (z < FV.core.z[0] - 30 || z > FV.core.z[1] + 30)) {
      var dx = Math.abs(x - K.x), hw = K['はば'] / 2;
      if (dx < hw + K['かべ'] && h > K['高さ']) h = mix(K['高さ'], h, ss(hw, hw + K['かべ'], dx));
    }
    var rz = CH.riverZ(x), adz = Math.abs(z - rz);
    if (FV.kasenN && x < FV.kasen.x[1] + 1 && x > FV.kasen.x[0] - 60) {
      var zn = tabAt(FV.kasenN, x, 1) + 8, zs = tabAt(FV.kasenS, x, 1) - 7;
      if (z > zn && z < zs) h = mix(h, Math.min(h, FV.kasen['高さ']), ss(FV.kasen.x[0] - 60, FV.kasen.x[0], x) * ss(0, 6, Math.min(z - zn, zs - z)));
    }
    if (adz < 13 && u > -2) h = mix(-1.1, h, ss(9.5, 13, adz));
    if (x > cx) h = mix(h, -7, ss(0, 3.2, x - cx));
    return h;
  }
  CH.Hfar0 = function (x, z) { return Hfar0(x, z); };
  var SD = null;
  function prepSotoMichi() {
    var rows = [], MW = C['まわり'] || {};
    (M['道'] || []).forEach(function (r) { rows.push({ r: r, soto: false }); });
    (MW['道'] || []).forEach(function (r) { rows.push({ r: r, soto: true }); });
    var core = FV.core, list = [], g = 40, grid = {};
    rows.forEach(function (o) {
      var r = o.r, P = r['中心線'];
      var out = P.some(function (p) { return p[0] < core.x[0] || p[0] > core.x[1] || p[1] < core.z[0] || p[1] > core.z[1]; });
      if (!out) return;
      var all = P.every(function (p) { return typeof p[2] === 'number'; });
      var pts = [], s = 0;
      for (var i = 0; i < P.length; i++) { if (i) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); pts.push({ x: P[i][0], z: P[i][1], y: typeof P[i][2] === 'number' ? P[i][2] : null, s: s }); }
      var ds = 8, n = Math.max(2, Math.ceil(s / ds) + 1), prof = new Float32Array(n), fix = new Uint8Array(n);
      for (var k = 0; k < n; k++) {
        var sk = Math.min(s, k * ds), j = 0; while (j < pts.length - 2 && sk > pts[j + 1].s) j++;
        var a = pts[j], b = pts[j + 1], t = (sk - a.s) / ((b.s - a.s) || 1), x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t;
        if (R && inR(x, z) && idAt(R.base, x, z) > 0) { prof[k] = CH.H(x, z); fix[k] = 1; }
        else if (R && inR(x, z) && R.bl) { prof[k] = blendH(x, z); fix[k] = 0; }
        else if (a.y != null && b.y != null) { prof[k] = a.y + (b.y - a.y) * t; fix[k] = 1; }
        else prof[k] = Math.max(Hfar0(x, z), 0.8);
      }
      if (!all) {
        var sm = new Float32Array(n), W = 5;
        for (k = 0; k < n; k++) { if (fix[k]) { sm[k] = prof[k]; continue; } var su = 0, c = 0; for (var q = Math.max(0, k - W); q <= Math.min(n - 1, k + W); q++) { su += prof[q]; c++; } sm[k] = su / c; }
        var gmax = (r['坂の上限'] || 0.09) * ds;
        for (var pass = 0; pass < 3; pass++) {
          for (k = 1; k < n; k++) if (!fix[k]) sm[k] = Math.max(sm[k - 1] - gmax, Math.min(sm[k - 1] + gmax, sm[k]));
          for (k = n - 2; k >= 0; k--) if (!fix[k]) sm[k] = Math.max(sm[k + 1] - gmax, Math.min(sm[k + 1] + gmax, sm[k]));
        }
        prof = sm;
      }
      var L = { r: r, pts: pts, prof: prof, ds: ds, w: r['はば'] || 6, soto: o.soto, len: s, idx: list.length };
      list.push(L);
      for (var m = 0; m < pts.length - 1; m++) {
        var A = pts[m], B = pts[m + 1], pad = L.w / 2 + 24;
        var i0 = Math.floor((Math.min(A.x, B.x) - pad) / g), i1 = Math.floor((Math.max(A.x, B.x) + pad) / g), j0 = Math.floor((Math.min(A.z, B.z) - pad) / g), j1 = Math.floor((Math.max(A.z, B.z) + pad) / g);
        for (var ii = i0; ii <= i1; ii++) for (var jj = j0; jj <= j1; jj++) { var key = ii * 100003 + jj; (grid[key] || (grid[key] = [])).push(L.idx, m); }
      }
    });
    SD = { list: list, grid: grid, g: g };
  }
  function michiCarve(x, z, h) {
    var cell = SD.grid[Math.floor(x / SD.g) * 100003 + Math.floor(z / SD.g)]; if (!cell) return h;
    var best = 1e9, bL = null, bs = 0;
    for (var i = 0; i < cell.length; i += 2) {
      var L = SD.list[cell[i]], A = L.pts[cell[i + 1]], B = L.pts[cell[i + 1] + 1];
      var q = projSeg(A.x, A.z, B.x, B.z, x, z), e = q.d - L.w / 2;
      if (e < best) { best = e; bL = L; bs = A.s + (B.s - A.s) * q.t; }
    }
    if (!bL || best > 24) return h;
    var f = bs / bL.ds, k = Math.min(bL.prof.length - 2, Math.floor(f)), y = bL.prof[k] + (bL.prof[k + 1] - bL.prof[k]) * (f - k), e2 = best - 0.8;
    if (e2 <= 0) {
      if (Math.abs(z - CH.riverZ(x)) < 13 && y > h + 1.5) return h;
      return y - 0.12;
    }
    var fc = 1 - ss(14, 24, best);
    if (h > y) return h + (Math.min(h, y + e2 * 0.62) - h) * fc;
    if (Math.abs(z - CH.riverZ(x)) < 14) return h;
    if (x > CH.coastX(z) - 2) return h < y - 0.12 ? h + (y - 0.12 - h) * (1 - ss(0, 4, e2)) : h;
    return h + (Math.max(h, y - e2 * 0.55) - h) * fc;
  }
  function Hfar(x, z) {
    var h = Hfar0(x, z);
    return SD ? michiCarve(x, z, h) : h;
  }
  CH.Hfar = Hfar;
  CH.sotoMichi = function () { return SD ? SD.list : []; };
  function projSeg(ax, az, bx, bz, x, z) {
    var dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1e-9;
    var t = ((x - ax) * dx + (z - az) * dz) / L2; t = t < 0 ? 0 : t > 1 ? 1 : t;
    var px = ax + dx * t, pz = az + dz * t;
    return { t: t, d: Math.sqrt((x - px) * (x - px) + (z - pz) * (z - pz)) };
  }
  function nearLine(P, x, z) {
    var best = 1e9, h = 0;
    for (var i = 0; i < P.length - 1; i++) {
      var q = projSeg(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], x, z);
      if (q.d < best) { best = q.d; h = P[i][2] + (P[i + 1][2] - P[i][2]) * q.t; }
    }
    return { d: best, h: h };
  }
  function prepRoad(r, id) {
    var P = r['中心線'], pts = [], s = 0;
    for (var i = 0; i < P.length; i++) {
      var p = P[i];
      if (i > 0) s += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]);
      pts.push({ x: p[0], z: p[1], y: (typeof p[2] === 'number') ? p[2] : null, kind: p[3] || null, n: p[4] || 0, s: s });
    }
    var L = { id: id, type: 'michi', row: r, pts: pts, w: r['はば'], kaidan: !!r['階段'], len: s, name: r['名前'], cut: false };
    L.hasY = pts.some(function (q) { return q.y != null; });
    return L;
  }
  function roadY(L, s, x, z) {
    var P = L.pts;
    if (!L.hasY) return (SD && R && inR(x, z) && idAt(R.base, x, z) <= 0) ? Hfar(x, z) : CH.Hb(x, z);
    var i = 0; while (i < P.length - 2 && s > P[i + 1].s) i++;
    var a = P[i], b = P[i + 1];
    var ya = a.y != null ? a.y : CH.Hb(a.x, a.z), yb = b.y != null ? b.y : CH.Hb(b.x, b.z);
    if (a.y == null && b.y == null) return CH.Hb(x, z);
    var t = (s - a.s) / ((b.s - a.s) || 1e-9); t = t < 0 ? 0 : t > 1 ? 1 : t;
    if (b.kind === '段' && b.n > 0) {
      var k = Math.min(b.n, Math.floor(t * b.n + 1e-6) + (t > 1e-6 ? 1 : 0));
      return ya + (yb - ya) * k / b.n;
    }
    return ya + (yb - ya) * t;
  }
  function roadSAt(L, x, z) {
    var P = L.pts, best = 1e9, s = 0;
    for (var i = 0; i < P.length - 1; i++) {
      var q = projSeg(P[i].x, P[i].z, P[i + 1].x, P[i + 1].z, x, z);
      if (q.d < best) { best = q.d; s = P[i].s + (P[i + 1].s - P[i].s) * q.t; }
    }
    return { s: s, d: best };
  }
  CH.roadY = function (L, s, x, z) { return roadY(L, s, x, z); };
  function layerH(L, x, z) {
    switch (L.type) {
      case 'dan': case 'hira':
        var h = L.row['高さ'];
        if (typeof h === 'number') return h;
        var t = (x - h.x[0]) / (h.x[1] - h.x[0]); t = t < 0 ? 0 : t > 1 ? 1 : t;
        return h.y[0] + (h.y[1] - h.y[0]) * t;
      case 'kabe': return layerH(L.ue, x, z);
      case 'shamen':
        if (L.smooth) return smoothH(L, x, z);
        var a = nearLine(L.row['上の線'], x, z), b = nearLine(L.row['下の線'], x, z);
        return (a.h * b.d + b.h * a.d) / ((a.d + b.d) || 1e-9);
      case 'mizu': return L.row['底'] != null ? L.row['底'] : -2;
      case 'mizo': return CH.Hb(x, z) - (L.row['深さ'] || 1.5);
      case 'michi': var q = roadSAt(L, x, z); return roadY(L, q.s, x, z);
    }
    return 0;
  }
  CH.layerH = layerH;
  function fillPoly(arr, poly, id) {
    var cs = R.cs, x0 = R.x0, z0 = R.z0, nx = R.nx, nz = R.nz, n = poly.length;
    var zmin = 1e9, zmax = -1e9, i;
    for (i = 0; i < n; i++) { zmin = Math.min(zmin, poly[i][1]); zmax = Math.max(zmax, poly[i][1]); }
    var j0 = Math.max(0, Math.floor((zmin - z0) / cs)), j1 = Math.min(nz - 1, Math.ceil((zmax - z0) / cs)), xs = [];
    for (var j = j0; j <= j1; j++) {
      var z = z0 + (j + 0.5) * cs; xs.length = 0;
      for (i = 0; i < n; i++) {
        var a = poly[i], b = poly[(i + 1) % n];
        if ((a[1] > z) !== (b[1] > z)) xs.push(a[0] + (z - a[1]) / (b[1] - a[1]) * (b[0] - a[0]));
      }
      xs.sort(function (p, q) { return p - q; });
      for (var k = 0; k + 1 < xs.length; k += 2) {
        var ia = Math.max(0, Math.ceil((xs[k] - x0) / cs - 0.5)), ib = Math.min(nx - 1, Math.floor((xs[k + 1] - x0) / cs - 0.5));
        for (var ii = ia; ii <= ib; ii++) arr[j * nx + ii] = id;
      }
    }
  }
  function segQuad(a, b, w) {
    var dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l * w / 2, nz = dx / l * w / 2;
    return [[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz], [b[0] - nx, b[1] - nz], [a[0] - nx, a[1] - nz]];
  }
  function roadQuads(L) {
    var P = L.pts, out = [];
    for (var i = 0; i < P.length - 1; i++) out.push(segQuad([P[i].x, P[i].z], [P[i + 1].x, P[i + 1].z], L.w));
    for (var k = 1; k < P.length - 1; k++) { var h = L.w / 2; out.push([[P[k].x - h, P[k].z - h], [P[k].x + h, P[k].z - h], [P[k].x + h, P[k].z + h], [P[k].x - h, P[k].z + h]]); }
    return out;
  }
  function mizoLayer(row, id) {
    var P = row['中心線'];
    return { id: id, type: 'mizo', row: row, pts: P.map(function (p) { return { x: p[0], z: p[1] }; }), w: row['はば'] || 2, water: true, name: row['名前'] };
  }
  CH.init = function (S) {
    C = S.chikei; M = S.michi; FAR = C['遠く'];
    prepFar(); prepTochi();
    LAYERS = [null];
    var byId = {};
    function add(L) { L.id = LAYERS.length; LAYERS.push(L); if (L.row && L.row.id) byId[L.row.id] = L; return L; }
    var dans = (C['段'] || []).map(function (r) { return add({ type: 'dan', row: r, name: r['名前'] }); });
    var kabes = (C['擁壁'] || []).map(function (r) { return add({ type: 'kabe', row: r, name: r['名前'] }); });
    kabes.forEach(function (L) { L.ue = byId[L.row['上']]; L.shita = byId[L.row['下']]; L.band = L.row['足の線'].concat(L.row['上の線'].slice().reverse()); });
    var mizu = (C['水'] || []);
    var sea = mizu.filter(function (r) { return r['種類'] === '海'; }).map(function (r) { return add({ type: 'mizu', row: r, water: true, name: r['名前'] }); });
    var hira = (C['平ら'] || []).map(function (r) { return add({ type: 'hira', row: r, name: r['名前'] }); });
    var shamen = (C['斜面'] || []).map(function (r) { return add({ type: 'shamen', row: r, smooth: r['種類'] === 'なめらか', name: r['名前'] }); });
    var river = mizu.filter(function (r) { return r['種類'] === '川'; }).map(function (r) { return add({ type: 'mizu', row: r, water: true, name: r['名前'] }); });
    var mizo = mizu.filter(function (r) { return r['種類'] === 'みぞ'; }).map(function (r) { var L = mizoLayer(r); return add(L); });
    var roads = (M['道'] || []).map(function (r) { var L = prepRoad(r); return add(L); });
    CH.LAYERS = LAYERS; CH.byId = byId; CH.roads = roads;
    var H = C['範囲'], core = H['芯'], cs = H['ます目'] || 0.5, BL = H['なじませ'] || 48;
    var x0 = core.x[0] - BL - 2, x1 = Math.max(core.x[1], 312) + BL, z0 = core.z[0] - BL - 2, z1 = core.z[1] + BL;
    R = { cs: cs, x0: x0, z0: z0, nx: Math.ceil((x1 - x0) / cs), nz: Math.ceil((z1 - z0) / cs), BL: BL };
    R.base = new Uint16Array(R.nx * R.nz); R.top = null;
    var t0 = performance.now();
    dans.forEach(function (L) { fillPoly(R.base, L.row['多角形'], L.id); });
    kabes.forEach(function (L) { fillPoly(R.base, L.band, L.id); });
    sea.forEach(function (L) { fillPoly(R.base, L.row['多角形'], L.id); });
    shamen.forEach(function (L) { fillPoly(R.base, L.row['多角形'], L.id); });
    hira.forEach(function (L) { fillPoly(R.base, L.row['多角形'], L.id); });
    river.forEach(function (L) { fillPoly(R.base, L.row['多角形'], L.id); });
    R.top = new Uint16Array(R.base);
    mizo.forEach(function (L) { var P = L.row['中心線']; for (var i = 0; i < P.length - 1; i++) fillPoly(R.top, segQuad(P[i], P[i + 1], L.w + 0.6), L.id); });
    roads.forEach(function (L) { roadQuads(L).forEach(function (q) { fillPoly(R.top, q, L.id); }); });
    shamen.forEach(function (L) { if (L.smooth) makeSmooth(L); });
    roads.forEach(function (L) {
      if (!L.hasY) return;
      for (var i = 0; i < L.pts.length - 1 && !L.cut; i++) {
        var a = L.pts[i], b = L.pts[i + 1];
        for (var k = 0; k <= 6; k++) {
          var t = k / 6, x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t;
          if (!inR(x, z)) continue;
          if (Math.abs(roadY(L, a.s + (b.s - a.s) * t, x, z) - CH.Hb(x, z)) > 0.15) { L.cut = true; break; }
        }
      }
    });
    makeBlend();
    prepSotoMichi();
    CH.info = { masu: R.nx + '×' + R.nz, ms: Math.round(performance.now() - t0) };
  };
  function inR(x, z) { return x >= R.x0 && z >= R.z0 && x < R.x0 + R.nx * R.cs && z < R.z0 + R.nz * R.cs; }
  function idAt(arr, x, z) {
    var i = Math.floor((x - R.x0) / R.cs), j = Math.floor((z - R.z0) / R.cs);
    if (i < 0 || j < 0 || i >= R.nx || j >= R.nz) return -1;
    return arr[j * R.nx + i];
  }
  CH.layerAt = function (x, z) { var id = R ? idAt(R.top, x, z) : -1; return id > 0 ? LAYERS[id] : null; };
  CH.baseLayerAt = function (x, z) { var id = R ? idAt(R.base, x, z) : -1; return id > 0 ? LAYERS[id] : null; };
  function makeSmooth(L) {
    var P = L.row['多角形'], minx = 1e9, maxx = -1e9, minz = 1e9, maxz = -1e9, g = 2;
    P.forEach(function (p) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); minz = Math.min(minz, p[1]); maxz = Math.max(maxz, p[1]); });
    minx -= 2 * g; minz -= 2 * g; maxx += 2 * g; maxz += 2 * g;
    var nx = Math.ceil((maxx - minx) / g) + 1, nz = Math.ceil((maxz - minz) / g) + 1;
    var v = new Float32Array(nx * nz), fix = new Uint8Array(nx * nz), i, j, k;
    L.sm = { x0: minx, z0: minz, g: g, nx: nx, nz: nz, v: v, fix: fix };
    var sum = 0, cnt = 0, HIRAKU = new Uint8Array(nx * nz), nHiraku = 0;
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      k = j * nx + i; var x = minx + i * g, z = minz + j * g, id = idAt(R.base, x, z);
      if (id === L.id) { fix[k] = 0; continue; }
      fix[k] = 1;
      if (id > 0 && LAYERS[id].type === 'hira' && LAYERS[id].row && LAYERS[id].row['森をよける']) { HIRAKU[k] = 1; nHiraku++; }
      var h = (id > 0) ? (LAYERS[id].type === 'mizu' ? 0 : layerH(LAYERS[id], x, z)) : Hfar(x, z);
      v[k] = h; sum += h; cnt++;
    }
    var avg = cnt ? sum / cnt : 0;
    function solve(f) {
      for (var it = 0; it < 700; it++) {
        for (j = 1; j < nz - 1; j++) for (i = 1; i < nx - 1; i++) {
          k = j * nx + i; if (f[k]) continue;
          var nv = (v[k - 1] + v[k + 1] + v[k - nx] + v[k + nx]) * 0.25;
          v[k] += 1.85 * (nv - v[k]);
        }
      }
    }
    if (!nHiraku) { for (k = 0; k < v.length; k++) if (!fix[k]) v[k] = avg; solve(fix); return; }
    var keep = new Float32Array(v), f0 = new Uint8Array(fix);
    for (k = 0; k < v.length; k++) { if (HIRAKU[k]) f0[k] = 0; if (!f0[k]) v[k] = avg; }
    solve(f0);
    var v0 = new Float32Array(v), HABA = 3, dist = new Int16Array(nx * nz), q = [];
    for (k = 0; k < v.length; k++) { dist[k] = HIRAKU[k] ? 0 : 9999; if (HIRAKU[k]) q.push(k); }
    for (var h2 = 0; h2 < q.length; h2++) {
      k = q[h2]; var ci = k % nx, cj = (k / nx) | 0; if (dist[k] >= HABA) continue;
      [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (e) { var ni = ci + e[0], nj = cj + e[1]; if (ni < 0 || nj < 0 || ni >= nx || nj >= nz) return; var nk = nj * nx + ni; if (dist[nk] > dist[k] + 1) { dist[nk] = dist[k] + 1; q.push(nk); } });
    }
    var f1 = new Uint8Array(fix);
    for (k = 0; k < v.length; k++) {
      if (fix[k]) { v[k] = keep[k]; continue; }
      v[k] = v0[k]; if (dist[k] > HABA) f1[k] = 1;
    }
    solve(f1);
    L.sm.v0 = v0; L.sm.hiraku = HIRAKU;
  }
  function smoothH(L, x, z) {
    if (!L.sm) return Hfar(x, z);
    var S = L.sm, fx = (x - S.x0) / S.g, fz = (z - S.z0) / S.g, i = Math.floor(fx), j = Math.floor(fz);
    if (i < 0 || j < 0 || i >= S.nx - 1 || j >= S.nz - 1) return Hfar(x, z);
    var tx = fx - i, tz = fz - j, k = j * S.nx + i, v = S.v;
    return (v[k] * (1 - tx) + v[k + 1] * tx) * (1 - tz) + (v[k + S.nx] * (1 - tx) + v[k + S.nx + 1] * tx) * tz;
  }
  function makeBlend() {
    var g = 2, nx = Math.ceil(R.nx * R.cs / g), nz = Math.ceil(R.nz * R.cs / g), N = nx * nz;
    var d = new Float32Array(N), hn = new Float32Array(N), q = [], i, j, k;
    for (k = 0; k < N; k++) d[k] = 1e9;
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      var x = R.x0 + (i + 0.5) * g, z = R.z0 + (j + 0.5) * g, id = idAt(R.top, x, z);
      if (id > 0) { k = j * nx + i; d[k] = 0; hn[k] = LAYERS[id].water && LAYERS[id].type !== 'mizo' ? -2 : layerH(LAYERS[id], x, z); q.push(k); }
    }
    var lim = R.BL / g + 1;
    var D8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414]];
    for (var h = 0; h < q.length; h++) {
      k = q[h]; var ci = k % nx, cj = (k / nx) | 0;
      if (d[k] > lim) continue;
      for (var e = 0; e < 8; e++) {
        var ni = ci + D8[e][0], nj = cj + D8[e][1]; if (ni < 0 || nj < 0 || ni >= nx || nj >= nz) continue;
        var nk = nj * nx + ni, nd = d[k] + D8[e][2];
        if (nd < d[nk]) { d[nk] = nd; hn[nk] = hn[k]; q.push(nk); }
      }
    }
    R.bl = { g: g, nx: nx, nz: nz, d: d, hn: hn };
  }
  CH.Hmae = function (x, z) {
    var h = CH.H(x, z);
    for (var n = 0; n < LAYERS.length; n++) {
      var L = LAYERS[n]; if (!L || !L.sm || !L.sm.v0) continue;
      var S = L.sm, fx = (x - S.x0) / S.g, fz = (z - S.z0) / S.g, i = Math.floor(fx), j = Math.floor(fz);
      if (i < 0 || j < 0 || i >= S.nx - 1 || j >= S.nz - 1) continue;
      var k = j * S.nx + i, id = R ? idAt(R.base, x, z) : -1;
      if (id !== L.id && !S.hiraku[k] && !S.hiraku[k + 1] && !S.hiraku[k + S.nx] && !S.hiraku[k + S.nx + 1]) continue;
      var tx = fx - i, tz = fz - j, v = S.v0;
      var h0 = (v[k] * (1 - tx) + v[k + 1] * tx) * (1 - tz) + (v[k + S.nx] * (1 - tx) + v[k + S.nx + 1] * tx) * tz;
      return Math.min(h, h0);
    }
    return h;
  };
  CH.H = function (x, z) {
    if (!R || !inR(x, z)) return Hfar(x, z);
    var id = idAt(R.top, x, z);
    if (id > 0) { var hs = hashiShita(LAYERS[id], x, z); return hs != null ? hs : layerH(LAYERS[id], x, z); }
    return blendH(x, z);
  };
  function hashiShita(L, x, z, kabe) {
    if (L.type !== 'michi' || !L.row['橋']) return null;
    var hz = L.row['橋'].z; if (!hz || z < hz[0] || z > hz[1]) return null;
    var bid = idAt(R.base, x, z); if (bid <= 0) return null;
    var B = LAYERS[bid]; if (!kabe && (B.water || B.type !== 'hira')) return null;
    var hb = B.water ? -2 : layerH(B, x, z), q = roadSAt(L, x, z);
    return hb < roadY(L, q.s, x, z) - 2.6 ? hb : null;
  }
  CH.hashiShita = function (x, z) { var L = CH.layerAt(x, z); return L ? hashiShita(L, x, z) : null; };
  function blendH(x, z) {
    var B = R.bl, i = Math.floor((x - R.x0) / B.g), j = Math.floor((z - R.z0) / B.g), k = j * B.nx + i;
    var hf = Hfar(x, z);
    if (B.d[k] * B.g >= R.BL + 4 * B.g) {
      var far = true; for (var ei = -1; ei <= 1 && far; ei++) for (var ej = -1; ej <= 1; ej++) { var ii = i + ei, jj = j + ej; if (ii >= 0 && jj >= 0 && ii < B.nx && jj < B.nz && B.d[jj * B.nx + ii] * B.g < R.BL + 4 * B.g) { far = false; break; } }
      if (far) return hf;
    }
    var fx = (x - R.x0) / B.g - 0.5, fz = (z - R.z0) / B.g - 0.5, i0 = Math.floor(fx), j0 = Math.floor(fz), tx = fx - i0, tz = fz - j0;
    var capD = R.BL / B.g + 4, sw = 0, sd = 0, sh = 0, a, b2;
    for (b2 = 0; b2 < 2; b2++) for (a = 0; a < 2; a++) {
      var ci = Math.min(B.nx - 1, Math.max(0, i0 + a)), cj = Math.min(B.nz - 1, Math.max(0, j0 + b2)), kk = cj * B.nx + ci, w = (a ? tx : 1 - tx) * (b2 ? tz : 1 - tz);
      var dk = B.d[kk]; sd += w * Math.min(dk, capD);
      if (dk < 1e8) { sw += w; sh += w * B.hn[kk]; }
    }
    var dd = sd * B.g;
    if (dd >= R.BL || sw <= 0) return hf;
    var hn = sh / sw;
    var tb = ss(0, R.BL, dd); if (SD) { var em = nearMichi(x, z); if (em < 14) tb = Math.max(tb, 1 - ss(3, 14, em)); }
    var de = Math.min(x - R.x0, R.x0 + R.nx * R.cs - x, z - R.z0, R.z0 + R.nz * R.cs - z);
    if (de < 20) tb = Math.max(tb, 1 - ss(0, 20, de));
    if (hn < 0 && dd < 4 * B.g) tb = Math.min(tb, ss(0, 4, dd));
    return mix(hn, hf, tb);
  }
  CH.Hb = function (x, z) {
    if (!R || !inR(x, z)) return Hfar(x, z);
    var id = idAt(R.base, x, z);
    if (id > 0) return layerH(LAYERS[id], x, z);
    return R.bl ? blendH(x, z) : Hfar(x, z);
  };
  CH.isWater = function (x, z) {
    if (R && inR(x, z)) {
      var id = idAt(R.top, x, z);
      if (id > 0) return !!LAYERS[id].water;
    }
    var h = Hfar(x, z);
    if (h < 0.45) return true;
    var FK = FAR['川'];
    return x < FAR['海岸の線'] + 6 && Math.abs(z - CH.riverZ(x)) < FK['はば'] / 2 + 0.6;
  };
  CH.isCore = function (x, z) { return !!(R && inR(x, z) && idAt(R.top, x, z) > 0); };
  CH.R = function () { return R; };
  var COLS = null;
  function col(hex) { return HZ.col(hex); }
  function Bld() { this.p = []; this.n = []; this.c = []; this.k = []; this.uv = []; }
  Bld.prototype.tri = function (a, b, c, cl, kind, uv) {
    var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    nx /= l; ny /= l; nz /= l;
    var P = [a, b, c];
    for (var i = 0; i < 3; i++) {
      this.p.push(P[i][0], P[i][1], P[i][2]); this.n.push(nx, ny, nz); this.c.push(cl.r, cl.g, cl.b); this.k.push(0, 0, kind || 0);
      if (uv) this.uv.push(uv[i * 2], uv[i * 2 + 1]);
      else if (Math.abs(ny) > 0.7) this.uv.push(P[i][0], P[i][2]);
      else if (Math.abs(nx) > Math.abs(nz)) this.uv.push(P[i][2], P[i][1]);
      else this.uv.push(P[i][0], P[i][1]);
    }
  };
  Bld.prototype.quad = function (a, b, c, d, cl, kind, uv) {
    this.tri(a, b, c, cl, kind, uv ? [uv[0], uv[1], uv[2], uv[3], uv[4], uv[5]] : null);
    this.tri(a, c, d, cl, kind, uv ? [uv[0], uv[1], uv[4], uv[5], uv[6], uv[7]] : null);
  };
  Bld.prototype.face = function (a, b, c, d, cl, kind, nrm, uv) {
    var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (nx * nrm[0] + ny * nrm[1] + nz * nrm[2] >= 0) this.quad(a, b, c, d, cl, kind, uv);
    else this.quad(d, c, b, a, cl, kind, uv ? [uv[6], uv[7], uv[4], uv[5], uv[2], uv[3], uv[0], uv[1]] : null);
  };
  Bld.prototype.up = function (a, b, c, d, cl, kind) { this.face(a, b, c, d, cl, kind, [0, 1, 0]); };
  Bld.prototype.mesh = function (mat, name) {
    if (!this.p.length) return null;
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('hikari', new THREE.Float32BufferAttribute(this.k, 3));
    if (this.uv.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.computeBoundingSphere();
    var me = new THREE.Mesh(g, mat); me.name = name || '地形'; me.receiveShadow = true;
    return me;
  };
  CH.Bld = Bld;
  function splitBld(list, size, moy) {
    var T = {};
    list.forEach(function (B) {
      var n = B.p.length / 9, hasUv = B.uv.length > 0;
      for (var t = 0; t < n; t++) {
        var o = t * 9, cx = (B.p[o] + B.p[o + 3] + B.p[o + 6]) / 3, cz = (B.p[o + 2] + B.p[o + 5] + B.p[o + 8]) / 3;
        var cr = C['範囲']['芯'], inCore = cx > cr.x[0] - 40 && cx < cr.x[1] + 40 && cz > cr.z[0] - 40 && cz < cr.z[1] + 40, sz = inCore ? size : 2048;
        var key = sz + ':' + Math.floor(cx / sz) + ',' + Math.floor(cz / sz), D = T[key] || (T[key] = new Bld());
        for (var v = 0; v < 9; v++) { D.p.push(B.p[o + v]); D.n.push(B.n[o + v]); D.c.push(B.c[o + v]); }
        for (var w = 0; w < 3; w++) {
          var kx = B.k[o + w * 3], ky = B.k[o + w * 3 + 1], kz = B.k[o + w * 3 + 2], mm = moy ? moy(kz) : -1;
          D.k.push(kx, mm >= 0 ? mm : ky, kz);
          if (hasUv) D.uv.push(B.uv[t * 6 + w * 2], B.uv[t * 6 + w * 2 + 1]);
        }
      }
    });
    return T;
  }
  CH.splitBld = splitBld;
  function clipHalf(poly, ax, az, bx, bz, keepLeft) {
    var out = [], n = poly.length;
    function side(p) { var s = (bx - ax) * (p[1] - az) - (bz - az) * (p[0] - ax); return keepLeft ? s : -s; }
    for (var i = 0; i < n; i++) {
      var p = poly[i], q = poly[(i + 1) % n], sp = side(p), sq = side(q);
      if (sp >= 0) out.push(p);
      if ((sp >= 0) !== (sq >= 0)) { var t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
    }
    return out;
  }
  function area(poly) { var a = 0; for (var i = 0; i < poly.length; i++) { var p = poly[i], q = poly[(i + 1) % poly.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; }
  function minusConvex(poly, Q) {
    if (area(Q) < 0) Q = Q.slice().reverse();
    var out = [], cur = poly;
    for (var i = 0; i < Q.length && cur.length >= 3; i++) {
      var a = Q[i], b = Q[(i + 1) % Q.length];
      var outside = clipHalf(cur, a[0], a[1], b[0], b[1], false);
      if (outside.length >= 3 && Math.abs(area(outside)) > 0.05) out.push(outside);
      cur = clipHalf(cur, a[0], a[1], b[0], b[1], true);
    }
    return out;
  }
  function bboxHit(P, Q) {
    var a = [1e9, -1e9, 1e9, -1e9], b = [1e9, -1e9, 1e9, -1e9];
    P.forEach(function (p) { a[0] = Math.min(a[0], p[0]); a[1] = Math.max(a[1], p[0]); a[2] = Math.min(a[2], p[1]); a[3] = Math.max(a[3], p[1]); });
    Q.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); });
    return a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3];
  }
  function earcutPoly(B, poly, L, cl, kind, dy) {
    if (poly.length < 3) return;
    var v2 = poly.map(function (p) { return new THREE.Vector2(p[0], p[1]); });
    if (THREE.ShapeUtils.isClockWise(v2)) { v2.reverse(); poly = poly.slice().reverse(); }
    var tris = THREE.ShapeUtils.triangulateShape(v2, []);
    var hs = poly.map(function (p) { return layerH(L, p[0], p[1]) + (dy || 0); });
    tris.forEach(function (t) {
      var a = [poly[t[0]][0], hs[t[0]], poly[t[0]][1]], b = [poly[t[1]][0], hs[t[1]], poly[t[1]][1]], c = [poly[t[2]][0], hs[t[2]], poly[t[2]][1]];
      var ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
      if (ny < 0) B.tri(a, c, b, cl, kind); else B.tri(a, b, c, cl, kind);
    });
  }
  function cutQuads() {
    var out = [];
    CH.roads.forEach(function (L) { if (L.cut) roadQuads(L).slice(0, L.pts.length - 1).forEach(function (q) { out.push(q); }); });
    LAYERS.forEach(function (L) {
      if (L && L.type === 'mizo') { var P = L.row['中心線']; for (var i = 0; i < P.length - 1; i++) out.push(segQuad(P[i], P[i + 1], L.w + 0.6)); }
    });
    return out;
  }
  CH.makeCore = function (mats) {
    COLS = (HZ.S.iro && HZ.S.iro['地面']) || {};
    var IRO = HZ.S.iro, G = IRO['地面'], DOU = IRO['道'];
    var Bg = new Bld(), Bw = new Bld(), Br = new Bld(), Bs = new Bld();
    var cuts = cutQuads();
    LAYERS.forEach(function (L) {
      if (!L || (L.type !== 'dan' && L.type !== 'hira')) return;
      var pieces = [L.row['多角形']];
      cuts.forEach(function (Q) {
        var nxt = [];
        pieces.forEach(function (P) { if (bboxHit(P, Q)) minusConvex(P, Q).forEach(function (p) { nxt.push(p); }); else nxt.push(P); });
        pieces = nxt;
      });
      var cname = L.row.id === 'keidai' ? '#d9d2c0' : L.row.id === 'kasenjiki' ? G['草地_刈った'] : L.row.id && L.row.id.indexOf('bouhatei') === 0 ? DOU['コンクリート'] :
        L.row.id === 'minato_yochi' || L.row.id.indexOf('gogan') === 0 ? DOU['コンクリート'] : L.row.id === 'rosen' ? '#a39a8c' : L.row.id === 'ekimae_hiroba' ? DOU['歩道'] : G['町'];
      var cl = col(cname);
      pieces.forEach(function (P) { earcutPoly(Bg, P, L, cl, 0, 0); });
      if (L.row['側面'] === '下') {
        var k0 = Bw.k.length; sideFaces(Bw, L.row['多角形'], L, col(L.row['側面の色'] || DOU['コンクリート']), true, false);
        if (L.row['側面の模様'] === '石垣' && HZ.buhin && HZ.buhin.MOYOU && HZ.buhin.MOYOU['石垣']) for (var kq = k0; kq < Bw.k.length; kq += 3) { Bw.k[kq + 1] = HZ.buhin.MOYOU['石垣'].i / 16; Bw.k[kq + 2] = 4; }
      }
    });
    LAYERS.forEach(function (L) {
      if (!L || L.type !== 'shamen') return;
      var cl = col(L.row.id === 'chinju_mori' ? G['鎮守の森'] : G['草地']);
      if (!L.smooth) {
        var UL = L.row['上の線'], DL = L.row['下の線'];
        if (UL && DL && UL.length === DL.length && UL.length > 1) {
          for (var q = 0; q < UL.length - 1; q++) {
            var a0 = [UL[q][0], UL[q][2], UL[q][1]], a1 = [UL[q + 1][0], UL[q + 1][2], UL[q + 1][1]], b0 = [DL[q][0], DL[q][2], DL[q][1]], b1 = [DL[q + 1][0], DL[q + 1][2], DL[q + 1][1]];
            var c3 = cl.clone().multiplyScalar(0.95 + 0.08 * HZ.hash2(q, 31));
            Bg.up(a0, a1, b1, b0, c3, 0);
          }
          return;
        }
        earcutPoly(Bg, L.row['多角形'], L, cl, 0, 0); return;
      }
      var S = L.sm, k;
      for (var j = 0; j < S.nz - 1; j++) for (var i = 0; i < S.nx - 1; i++) {
        k = j * S.nx + i;
        if (S.fix[k] && S.fix[k + 1] && S.fix[k + S.nx] && S.fix[k + S.nx + 1]) continue;
        var pts = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(function (q) {
          var kk = q[1] * S.nx + q[0];
          return [S.x0 + q[0] * S.g, S.v[kk] - (S.fix[kk] ? 0.12 : 0), S.z0 + q[1] * S.g];
        });
        var c2 = cl.clone().multiplyScalar(0.94 + 0.12 * HZ.hash2(i, j));
        Bg.up(pts[0], pts[3], pts[2], pts[1], c2, 0);
      }
    });
    var fenceL = [], KUCHI = [], heiSeg = [], TP = C['天端の塀'] || null;
    CH.fenceKuchiKazu = 0;
    Object.keys(HZ.S.basho || {}).forEach(function (b) { ((HZ.S.basho[b] || {})['建物'] || []).forEach(function (r) { (r['フェンスの口'] || []).forEach(function (k) { KUCHI.push(k); }); }); });
    LAYERS.forEach(function (L) {
      if (!L || L.type !== 'kabe') return;
      var F = L.row['足の線'], T = L.row['上の線'], cl = col(G['間知ブロック']), cap = col(G['擁壁の天端']);
      for (var i = 0; i < F.length - 1; i++) {
        var a = F[i], b = F[i + 1], ta = T[i], tb = T[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (len < 0.01) continue;
        var ex = (b[0] - a[0]) / len, ez = (b[1] - a[1]) / len;
        var cx = ta[0] - a[0], cz = ta[1] - a[1], wdt = Math.abs(cx * -ez + cz * ex) || 1;
        var nx = -ez, nz = ex; if (nx * cx + nz * cz < 0) { nx = -nx; nz = -nz; }
        var lo0 = layerH(L.shita, a[0] - nx * 0.05, a[1] - nz * 0.05), lo1 = layerH(L.shita, b[0] - nx * 0.05, b[1] - nz * 0.05);
        var hi0 = layerH(L.ue, ta[0] + nx * 0.05, ta[1] + nz * 0.05), hi1 = layerH(L.ue, tb[0] + nx * 0.05, tb[1] + nz * 0.05);
        var pieces = [[a, b, tb, ta]];
        cuts.forEach(function (Q) { var nxt = []; pieces.forEach(function (P) { if (bboxHit(P, Q)) minusConvex(P, Q).forEach(function (p) { nxt.push(p); }); else nxt.push(P); }); pieces = nxt; });
        var hAt = function (p) {
          var along = (p[0] - a[0]) * ex + (p[1] - a[1]) * ez, cross = (p[0] - a[0]) * nx + (p[1] - a[1]) * nz, t = HZ.clamp(along / len, 0, 1), c = HZ.clamp(cross / wdt, 0, 1);
          return mix(lo0 + (lo1 - lo0) * t, hi0 + (hi1 - hi0) * t, c);
        };
        pieces.forEach(function (P) {
          if (P.length < 3) return;
          var v2 = P.map(function (p) { return new THREE.Vector2(p[0], p[1]); }), tris = THREE.ShapeUtils.triangulateShape(v2, []);
          tris.forEach(function (t) {
            var A = [P[t[0]][0], hAt(P[t[0]]), P[t[0]][1]], B = [P[t[1]][0], hAt(P[t[1]]), P[t[1]][1]], Cc = [P[t[2]][0], hAt(P[t[2]]), P[t[2]][1]];
            var ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = Cc[0] - A[0], vy = Cc[1] - A[1], vz = Cc[2] - A[2];
            var qx = uy * vz - uz * vy, qy = uz * vx - ux * vz, qz = ux * vy - uy * vx;
            var uvA = function (q) { return [(q[0] - a[0]) * ex + (q[2] - a[1]) * ez, q[1]]; };
            var ua = uvA(A), ub = uvA(B), uc = uvA(Cc);
            if (qx * -nx + qz * -nz >= 0) Bw.tri(A, B, Cc, cl, 1, [ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]]);
            else Bw.tri(A, Cc, B, cl, 1, [ua[0], ua[1], uc[0], uc[1], ub[0], ub[1]]);
          });
        });
        var n = Math.max(1, Math.ceil(len / 1.0));
        for (var s2 = 0; s2 < n; s2++) {
          var t0 = s2 / n, t1 = (s2 + 1) / n, mx0 = ta[0] + (tb[0] - ta[0]) * t0, mz0 = ta[1] + (tb[1] - ta[1]) * t0, mx1 = ta[0] + (tb[0] - ta[0]) * t1, mz1 = ta[1] + (tb[1] - ta[1]) * t1;
          var lay = CH.layerAt((mx0 + mx1) / 2 + nx * 0.6, (mz0 + mz1) / 2 + nz * 0.6), lay2 = CH.layerAt((mx0 + mx1) / 2 - nx * 0.4, (mz0 + mz1) / 2 - nz * 0.4);
          var fx0 = a[0] + (b[0] - a[0]) * (t0 + t1) / 2 - nx * 0.3, fz0 = a[1] + (b[1] - a[1]) * (t0 + t1) / 2 - nz * 0.3, lay3 = CH.layerAt(fx0, fz0);
          function michiCut(q) { return q && ((q.type === 'michi' && (q.cut || q.kaidan)) || q.type === 'mizo'); }
          if (michiCut(lay) || michiCut(lay2) || michiCut(lay3)) continue;
          if (lay && lay3 && lay.type === 'michi' && lay3.type === 'michi') continue;
          var fmx = (mx0 + mx1) / 2, fmz = (mz0 + mz1) / 2, kuchi = false;
          for (var kq = 0; kq < KUCHI.length; kq++) if (Math.hypot(fmx - KUCHI[kq][0], fmz - KUCHI[kq][1]) < (KUCHI[kq][2] || 1.0)) { kuchi = true; break; }
          if (kuchi) { CH.fenceKuchiKazu++; continue; }
          var h0 = hi0 + (hi1 - hi0) * t0, h1 = hi0 + (hi1 - hi0) * t1;
          Bw.up([mx0, h0 + 0.05, mz0], [mx1, h1 + 0.05, mz1], [mx1 + nx * 0.3, h1 + 0.05, mz1 + nz * 0.3], [mx0 + nx * 0.3, h0 + 0.05, mz0 + nz * 0.3], cap, 1);
          var tpHei = TP && TP['擁壁'].indexOf(L.row.id) >= 0 && TP['範囲z'].some(function (r) { return fmz >= r[0] && fmz <= r[1]; });
          if (tpHei) { heiSeg.push({ w: L.row.id, i: i, s: s2, p0: [mx0 + nx * (TP['さかいから'] || 0.45), mz0 + nz * (TP['さかいから'] || 0.45)], p1: [mx1 + nx * (TP['さかいから'] || 0.45), mz1 + nz * (TP['さかいから'] || 0.45)], h: (h0 + h1) / 2, n: [nx, nz] }); continue; }
          if (L.row['天端フェンス']) fenceL.push([mx0 + nx * 0.15, h0, mz0 + nz * 0.15, mx1 + nx * 0.15, h1, mz1 + nz * 0.15]);
        }
      }
      [0, F.length - 1].forEach(function (e) {
        var f = F[e], t = T[e], lo = layerH(L.shita, f[0], f[1]), hi = layerH(L.ue, t[0], t[1]);
        Bw.quad([f[0], lo, f[1]], [t[0], lo, t[1]], [t[0], hi, t[1]], [f[0], hi, f[1]], cl, 1);
        Bw.quad([f[0], hi, f[1]], [t[0], hi, t[1]], [t[0], lo, t[1]], [f[0], lo, f[1]], cl, 1);
      });
    });
    var stoneC = col(G['石段']);
    CH.roads.forEach(function (L) {
      if (L.kaidan) stairs(Bs, L, stoneC);
      else ribbon(Br, L);
      if (L.hasY || L.kaidan) sideFaces(Bw, null, L, col(DOU['コンクリート']), true, true);
    });
    var mizoC = col(DOU['コンクリート']), mizuC = col(HZ.S.iro['水']['川']);
    function men(x, z) {
      var T = CH.layerAt(x, z), B = CH.baseLayerAt(x, z);
      if (T && T.type === 'mizo') T = B;
      if (T && T.type === 'kabe') {
        var f = nearLine(T.row['足の線'], x, z).d, u = nearLine(T.row['上の線'], x, z).d, lo = layerH(T.shita, x, z), hi = layerH(T.ue, x, z);
        return lo + (hi - lo) * f / ((f + u) || 1e-9);
      }
      return T ? layerH(T, x, z) : CH.Hb(x, z);
    }
    LAYERS.forEach(function (L) {
      if (!L || L.type !== 'mizo') return;
      var P = L.row['中心線'], fuka = L.row['深さ'] || 1.5, hw = (L.w + 0.6) / 2, RE = 4, dw = hw * 2 / RE;
      function soko(x, z) {
        var B = CH.baseLayerAt(x, z), m = men(x, z);
        return B && B.type === 'kabe' ? Math.min(layerH(B.ue, x, z) - fuka, m - 0.3) : m - fuka;
      }
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / len, dz = (b[1] - a[1]) / len, n = Math.round(len / 0.5), ds = len / n;
        var at = function (s, w) { return [a[0] + dx * s - dz * w, a[1] + dz * s + dx * w]; };
        for (var r = 0; r < RE; r++) {
          var w0 = -hw + r * dw, w1 = w0 + dw, wm = (w0 + w1) / 2, mae = null, cur = null;
          var dasu = function () { if (!cur) return; var p0 = at(cur.s0, w0), p1 = at(cur.s1, w0), p2 = at(cur.s1, w1), p3 = at(cur.s0, w1); Bg.up([p0[0], cur.h0, p0[1]], [p1[0], cur.h1, p1[1]], [p2[0], cur.h1, p2[1]], [p3[0], cur.h0, p3[1]], mizuC, 6); cur = null; };
          for (var s = 0; s < n; s++) {
            var q0 = at(s * ds + 0.02, wm), q1 = at((s + 1) * ds - 0.02, wm), qm = at((s + 0.5) * ds, wm), T = CH.layerAt(qm[0], qm[1]), ake = !!(T && T.type === 'mizo');
            var h0 = ake ? soko(q0[0], q0[1]) + 0.25 : men(q0[0], q0[1]), h1 = ake ? soko(q1[0], q1[1]) + 0.25 : men(q1[0], q1[1]);
            if (ake && Math.abs(h1 - h0) > 0.6) { var hm = soko(qm[0], qm[1]) + 0.25; h0 = h1 = hm; }
            if (mae && (ake || mae.ake) && Math.abs(mae.h1 - h0) > 0.03) {
              var e0 = at(s * ds, w0), e1 = at(s * ds, w1), lo = Math.min(mae.h1, h0) - 0.05, hi = Math.max(mae.h1, h0), mk = mae.h1 > h0 ? 1 : -1;
              Bw.face([e0[0], lo, e0[1]], [e1[0], lo, e1[1]], [e1[0], hi, e1[1]], [e0[0], hi, e0[1]], mizoC, 1, [dx * mk, 0, dz * mk]);
            }
            if (!ake || (cur && (Math.abs(cur.h1 - h0) > 0.03 || Math.abs(h1 - h0) > 0.01 || Math.abs(cur.h1 - cur.h0) > 0.01))) dasu();
            if (ake) { if (cur) { cur.s1 = (s + 1) * ds; cur.h1 = h1; } else cur = { s0: s * ds, s1: (s + 1) * ds, h0: h0, h1: h1 }; }
            mae = { ake: ake, h1: h1 };
          }
          dasu();
        }
        [-1, 1].forEach(function (sg) {
          var cur = null;
          function dasu() {
            if (!cur) return; var p0 = at(cur.s0, sg * hw), p1 = at(cur.s1, sg * hw), mk = cur.t0 + cur.t1 >= cur.b0 + cur.b1 ? -sg : sg;
            Bw.face([p0[0], cur.b0, p0[1]], [p1[0], cur.b1, p1[1]], [p1[0], cur.t1, p1[1]], [p0[0], cur.t0, p0[1]], mizoC, 1, [-dz * mk, 0, dx * mk]); cur = null;
          }
          for (var s = 0; s < n; s++) {
            var im = at((s + 0.5) * ds, sg * (hw - 0.3)), T = CH.layerAt(im[0], im[1]);
            if (!T || T.type !== 'mizo') { dasu(); continue; }
            var i0 = at(s * ds + 0.02, sg * (hw - 0.3)), i1 = at((s + 1) * ds - 0.02, sg * (hw - 0.3)), o0 = at(s * ds + 0.02, sg * (hw + 0.1)), o1 = at((s + 1) * ds - 0.02, sg * (hw + 0.1));
            var b0 = soko(i0[0], i0[1]) - 0.1, b1 = soko(i1[0], i1[1]) - 0.1, t0 = men(o0[0], o0[1]), t1 = men(o1[0], o1[1]);
            var taira = Math.abs(b1 - b0) < 0.01 && Math.abs(t1 - t0) < 0.01;
            if (cur && cur.taira && taira && Math.abs(cur.b1 - b0) < 0.01 && Math.abs(cur.t1 - t0) < 0.01) { cur.s1 = (s + 1) * ds; continue; }
            dasu(); cur = { s0: s * ds, s1: (s + 1) * ds, b0: b0, b1: b1, t0: t0, t1: t1, taira: taira };
          }
          dasu();
        });
      }
    });
    CH.tenpaHei = [];
    if (TP && heiSeg.length) {
      var runs = [], cur = null, maxL = TP['ひとつの長さ'] || 9;
      heiSeg.forEach(function (g) {
        if (cur && cur.w === g.w && cur.i === g.i && g.s === cur.s + 1 && cur.len < maxL) { cur.pts.push(g.p1); cur.s = g.s; cur.len += 1; cur.hs.push(g.h); }
        else { cur = { w: g.w, i: g.i, s: g.s, len: 1, pts: [g.p0, g.p1], hs: [g.h], n: g.n }; runs.push(cur); }
      });
      var SK = HZ.S.basho && HZ.S.basho['saka'];
      runs.forEach(function (R2, k) {
        if (R2.len < 1.5) return;
        var V = TP['つぎつぎ'][(k * 7 + R2.i) % TP['つぎつぎ'].length], row = { '部品': 'ブロック塀', id: 'tenpa_hei_' + R2.w + '_' + R2.i + '_' + R2.s, '線': [R2.pts[0], R2.pts[R2.pts.length - 1]], '地面': R2.hs[0], '内がわ': R2.n, '笠木': true };
        for (var kk in V) row[kk] = V[kk];
        CH.tenpaHei.push(row);
        if (SK) { (SK['建物'] = SK['建物'] || []).push(row); row._basho = 'saka'; }
      });
    }
    var Bf = new Bld();
    fenceL.forEach(function (f) {
      Bf.face([f[0], f[1], f[2]], [f[3], f[4], f[5]], [f[3], f[4] + 1.0, f[5]], [f[0], f[1] + 1.0, f[2]], col('#5f7e6c'), 8, [0, 0, 1, 0], [0, 0, Math.hypot(f[3] - f[0], f[5] - f[2]), 0, Math.hypot(f[3] - f[0], f[5] - f[2]), 1, 0, 1]);
    });
    CH.fenceLines = fenceL;
    var out = [];
    CH._mats = mats;
    var mf = Bf.mesh(mats.ami, '擁壁の上のフェンス'); if (mf) { mf.userData.ami = true; out.push(mf); }
    var m1 = Bg.mesh(mats.kabe, '町の地面'), m2 = Bw.mesh(mats.kabe, '擁壁と段差'), m3 = Br.mesh(mats.kabe, '道'), m4 = Bs.mesh(mats.kabe, '階段');
    [m1, m2, m3, m4].forEach(function (m) { if (m) out.push(m); });
    CH._sakaKuchi = true;
    var kawa = null;
    LAYERS.forEach(function (L) {
      if (!L || L.type !== 'mizu' || L.row['種類'] !== '川') return;
      var pts = []; for (var x = -2600; x <= FAR['海岸の線'] + 40; x += 4) pts.push([x, CH.riverZ(x)]);
      kawa = new THREE.Mesh(CH.obi(pts, FAR['川']['はば'] + 1, 0, L.row['水面'], 4), null); kawa.name = '川';
    });
    return { meshes: out, kawa: kawa };
  };
  function ribbon(B, L) {
    var P = L.pts, w = L.w;
    var line = L.row['白線'] || '', center = /中央線/.test(line), side = /外側線/.test(line) || center;
    var gray = col(L.row['舗装'] && /コンクリート/.test(L.row['舗装']) ? HZ.S.iro['道']['コンクリート_輪っかの溝'] : (L.row['舗装の年数'] || 15) < 10 ? HZ.S.iro['道']['アスファルト_新しい'] : HZ.S.iro['道']['アスファルト']);
    var white = col(HZ.S.iro['道']['白線']);
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], len = b.s - a.s; if (len < 0.01) continue;
      var dx = (b.x - a.x) / len, dz = (b.z - a.z) / len, nx = -dz, nz = dx;
      var outA = !inR(a.x, a.z), outB = !inR(b.x, b.z), n = Math.max(1, Math.ceil(len / (outA && outB ? 12 : 2)));
      for (var k = 0; k < n; k++) {
        var s0 = a.s + len * k / n, s1 = a.s + len * (k + 1) / n;
        var x0 = a.x + dx * (s0 - a.s), z0 = a.z + dz * (s0 - a.s), x1 = a.x + dx * (s1 - a.s), z1 = a.z + dz * (s1 - a.s);
        var yo = 0.04;
        var y0 = roadHere(L, s0, x0, z0) + yo, y1 = roadHere(L, s1, x1, z1) + yo;
        if (y0 < -50 || y1 < -50) continue;
        var hw = w / 2;
        B.up([x0 - nx * hw, y0, z0 - nz * hw], [x1 - nx * hw, y1, z1 - nz * hw], [x1 + nx * hw, y1, z1 + nz * hw], [x0 + nx * hw, y0, z0 + nz * hw], gray, 2);
        if (side && w >= 6) [-1, 1].forEach(function (sg) {
          var o = hw - 0.6, t = 0.15;
          B.up([x0 + sg * nx * (o - t / 2), y0 + 0.01, z0 + sg * nz * (o - t / 2)], [x1 + sg * nx * (o - t / 2), y1 + 0.01, z1 + sg * nz * (o - t / 2)],
            [x1 + sg * nx * (o + t / 2), y1 + 0.01, z1 + sg * nz * (o + t / 2)], [x0 + sg * nx * (o + t / 2), y0 + 0.01, z0 + sg * nz * (o + t / 2)], white, 2);
        });
        if (center && Math.floor(s0 / 5) % 2 === 0) {
          var t2 = 0.075;
          B.up([x0 - nx * t2, y0 + 0.01, z0 - nz * t2], [x1 - nx * t2, y1 + 0.01, z1 - nz * t2], [x1 + nx * t2, y1 + 0.01, z1 + nz * t2], [x0 + nx * t2, y0 + 0.01, z0 + nz * t2], white, 2);
        }
      }
      var c = P[i + 2]; if (!c || outB) continue;
      var l2 = c.s - b.s; if (l2 < 0.01) continue;
      var ex = (c.x - b.x) / l2, ez = (c.z - b.z) / l2, tn = dx * ez - dz * ex; if (Math.abs(tn) < 0.002) continue;
      var r2 = w / 2 * (tn > 0 ? -1 : 1), yb = roadHere(L, b.s, b.x, b.z) + 0.04, kb = 0.08; if (yb < -40) continue;
      B.up([b.x, yb, b.z], [b.x + nx * r2 - dx * kb, yb, b.z + nz * r2 - dz * kb], [b.x + (nx - ez) * r2 / 2, yb, b.z + (nz + ex) * r2 / 2], [b.x - ez * r2 + ex * kb, yb, b.z + ex * r2 + ez * kb], gray, 2);
    }
  }
  function roadHere(L, s, x, z) {
    if (!inR(x, z)) return Hfar(x, z);
    var id = idAt(R.top, x, z);
    if (id > 0 && id !== L.id && LAYERS[id].type === 'michi') return layerH(LAYERS[id], x, z);
    return roadY(L, s, x, z);
  }
  function stairs(B, L, cl) {
    var P = L.pts, hw = L.w / 2;
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], len = b.s - a.s; if (len < 0.01) continue;
      var dx = (b.x - a.x) / len, dz = (b.z - a.z) / len, nx = -dz, nz = dx;
      var nstep = (b.kind === '段' && b.n > 0) ? b.n : Math.max(1, Math.ceil(len / 2));
      for (var k = 0; k < nstep; k++) {
        var s0 = a.s + len * k / nstep, s1 = a.s + len * (k + 1) / nstep, sm = (s0 + s1) / 2;
        var x0 = a.x + dx * (s0 - a.s), z0 = a.z + dz * (s0 - a.s), x1 = a.x + dx * (s1 - a.s), z1 = a.z + dz * (s1 - a.s);
        var y = roadY(L, sm, (x0 + x1) / 2, (z0 + z1) / 2), yb = roadY(L, Math.max(a.s, s0 - 0.01), x0, z0);
        if (b.kind !== '段') { var ya = roadY(L, s0, x0, z0), yc = roadY(L, s1, x1, z1);
          B.up([x0 - nx * hw, ya, z0 - nz * hw], [x1 - nx * hw, yc, z1 - nz * hw], [x1 + nx * hw, yc, z1 + nz * hw], [x0 + nx * hw, ya, z0 + nz * hw], cl, 3); continue; }
        var c2 = cl.clone().multiplyScalar(1.2 + 0.2 * HZ.hash2(i * 97 + k, 7));
        (function () {
          var hs = HZ.hash2(i * 131 + k, 17), hs2 = HZ.hash2(i * 71 + k, 29), hs3 = HZ.hash2(i * 43 + k, 5);
          var cuts = [0, 0.26 + hs * 0.2, 0.6 + hs2 * 0.2, 1];
          if (hs3 < 0.3) cuts = [0, 0.3 + hs * 0.4, 1];
          function tq(ta, tb, sa, sb, c, dy) {
            var ax = x0 + (x1 - x0) * sa, az = z0 + (z1 - z0) * sa, bx = x0 + (x1 - x0) * sb, bz = z0 + (z1 - z0) * sb, la = -hw + 2 * hw * ta, lb = -hw + 2 * hw * tb;
            B.up([ax + nx * la, y + dy, az + nz * la], [bx + nx * la, y + dy, bz + nz * la], [bx + nx * lb, y + dy, bz + nz * lb], [ax + nx * lb, y + dy, az + nz * lb], c, 3);
          }
          for (var q = 0; q < cuts.length - 1; q++) {
            var tint = 0.8 + 0.34 * HZ.hash2(i * 17 + k * 3 + q, 41);
            var warm = HZ.hash2(i * 29 + k * 5 + q, 53) - 0.5;
            var cq = c2.clone().multiplyScalar(tint); cq.r *= 1.07; cq.b *= 0.9;
            cq.r *= 1 + warm * 0.2; cq.b *= 1 - warm * 0.26; cq.g *= 1 + warm * 0.03;
            tq(cuts[q], cuts[q + 1], 0, 1, cq, 0);
            if (q > 0) tq(cuts[q] - 0.004, cuts[q] + 0.004, 0, 1, c2.clone().multiplyScalar(0.55), 0.004);
          }
          tq(0, 1, 0, 0.12, c2.clone().multiplyScalar(1.1), 0.003);
          tq(0, 1, 0.9, 0.93, c2.clone().multiplyScalar(0.62), 0.004);
          if (hs2 < 0.55) { var mc = new THREE.Color('#62794a').lerp(c2, 0.2); tq(0, 0.07 + hs * 0.1, 0.1 + hs3 * 0.3, 0.97, mc, 0.006); }
          if (hs3 < 0.5) { var mc2 = new THREE.Color('#5d7344').lerp(c2, 0.2); tq(0.9 - hs2 * 0.1, 1, 0.05 + hs * 0.4, 0.9, mc2, 0.006); }
          if (hs < 0.24) tq(0.2 + hs2 * 0.5, 0.3 + hs2 * 0.5, 0.2, 0.7, c2.clone().multiplyScalar(0.72), 0.006);
        })();
        var lo = Math.min(y, yb), hi = Math.max(y, yb);
        if (hi - lo > 0.01) {
          var c3 = c2.clone().multiplyScalar(0.72 + 0.16 * HZ.hash2(i * 53 + k, 11));
          B.face([x0 + nx * hw, lo, z0 + nz * hw], [x0 + nx * hw, hi, z0 + nz * hw], [x0 - nx * hw, hi, z0 - nz * hw], [x0 - nx * hw, lo, z0 - nz * hw], c3, 3, y > yb ? [-dx, 0, -dz] : [dx, 0, dz]);
        }
      }
    }
  }
  function sideFaces(B, poly, L, cl, down, up) {
    var edges = [];
    if (poly) { for (var i = 0; i < poly.length; i++) edges.push([poly[i], poly[(i + 1) % poly.length], 1]); }
    else if (L.type === 'michi') {
      roadQuads(L).slice(0, L.pts.length - 1).forEach(function (q) { edges.push([q[0], q[1], 1]); edges.push([q[2], q[3], 1]); });
    }
    var ccw = poly ? area(poly) > 0 : true;
    edges.forEach(function (E) {
      var a = E[0], b = E[1], len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < 0.05) return;
      var dx = (b[0] - a[0]) / len, dz = (b[1] - a[1]) / len;
      var n = Math.max(1, Math.ceil(len / 1.0));
      for (var s = 0; s < n; s++) {
        var t0 = s / n, t1 = (s + 1) / n, tm = (t0 + t1) / 2;
        var mx = a[0] + (b[0] - a[0]) * tm, mz = a[1] + (b[1] - a[1]) * tm;
        var ox = -dz, oz = dx;
        var lin = CH.layerAt(mx + ox * 0.3, mz + oz * 0.3);
        if (lin === L || (lin && lin.id === L.id)) { ox = -ox; oz = -oz; }
        var lout = CH.layerAt(mx + ox * 0.3, mz + oz * 0.3);
        if (lout === L) continue;
        if (lout && lout.type === 'michi' && L.type === 'michi' && !lout.cut && !L.cut) continue;
        if (lout && lout.type === 'kabe') continue;
        if (L.type === 'michi' && hashiShita(L, mx - ox * 0.3, mz - oz * 0.3, true) != null) continue;
        var x0 = a[0] + (b[0] - a[0]) * t0, z0 = a[1] + (b[1] - a[1]) * t0, x1 = a[0] + (b[0] - a[0]) * t1, z1 = a[1] + (b[1] - a[1]) * t1;
        var hin0 = layerH(L, x0 - ox * 0.05, z0 - oz * 0.05), hin1 = layerH(L, x1 - ox * 0.05, z1 - oz * 0.05);
        var hout0 = CH.H(x0 + ox * 0.35, z0 + oz * 0.35), hout1 = CH.H(x1 + ox * 0.35, z1 + oz * 0.35);
        if (lout && lout.water) { hout0 = Math.max(-2, Math.min(hout0, hin0 - 0.5)); hout1 = Math.max(-2, Math.min(hout1, hin1 - 0.5)); }
        var dmid = (hin0 + hin1) / 2 - (hout0 + hout1) / 2;
        if (Math.abs(dmid) < 0.12) continue;
        if (dmid > 0 && !down) continue;
        if (dmid < 0 && !up) continue;
        var lo0 = Math.min(hin0, hout0), hi0 = Math.max(hin0, hout0), lo1 = Math.min(hin1, hout1), hi1 = Math.max(hin1, hout1);
        var want = dmid > 0 ? [ox, 0, oz] : [-ox, 0, -oz];
        B.face([x0, lo0, z0], [x1, lo1, z1], [x1, hi1, z1], [x0, hi0, z0], cl, 1, want);
      }
    });
  }
  function axisList(lo, hi, f0, f1, step, grow, maxStep) {
    var a = [], v;
    for (v = f0; v <= f1 + 1e-6; v += step) a.push(v);
    var s = step; v = f1;
    while (v < hi) { s = Math.min(maxStep, s * grow); v += s; a.push(Math.min(v, hi)); }
    var b = []; s = step; v = f0;
    while (v > lo) { s = Math.min(maxStep, s * grow); v -= s; b.push(Math.max(v, lo)); }
    return b.reverse().concat(a);
  }
  var TO = CH.TOCHI = { UMI: 0, SUNA: 1, IWA: 2, TA: 3, HATA: 4, KUSA: 5, MACHI: 6, SUGI: 7, ZOUKI: 8, TAKE: 9, KAWA: 10, HAKA: 11, BASSAI: 12 };
  var TZ = null;
  function bbOf(P) { var b = [1e9, -1e9, 1e9, -1e9]; P.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); }); return b; }
  function prepTochi() {
    var MW = C['まわり'] || {};
    TZ = { ie: [], haka: [], mori: MW['森'] || {} };
    (MW['家並み'] || []).forEach(function (z) { TZ.ie.push({ P: z['多角形'], bb: bbOf(z['多角形']), row: z }); });
    (MW['集落'] || []).forEach(function (z) {
      if (z['多角形']) return;
      var r = z['半径'], P = []; for (var a = 0; a < 12; a++) P.push([z.x + Math.cos(a / 12 * 6.283) * r, z.z + Math.sin(a / 12 * 6.283) * r * 0.8]);
      TZ.ie.push({ P: P, bb: bbOf(P), row: z, shuraku: true });
    });
    (MW['墓地'] || []).forEach(function (z) { TZ.haka.push({ P: z['多角形'], bb: bbOf(z['多角形']) }); });
  }
  function inZones(L, x, z) {
    for (var i = 0; i < L.length; i++) { var b = L[i].bb; if (x >= b[0] && x <= b[1] && z >= b[2] && z <= b[3] && polyIn(L[i].P, x, z)) return L[i]; }
    return null;
  }
  CH.ieZone = function (x, z) { return TZ ? inZones(TZ.ie, x, z) : null; };
  CH.tochi = function (x, z, h, g) {
    if (h < 0.3) return TO.UMI;
    var cx = CH.coastX(z), u = cx - x;
    if (u < 5 && h < 3.8) return g > 0.5 ? TO.IWA : TO.SUNA;
    if (g > 1.0 && u < 80) return TO.IWA;
    if (inZones(TZ.haka, x, z)) return TO.HAKA;
    var adz = Math.abs(z - CH.riverZ(x));
    if (adz < 34 && h < 4.6 && x < cx - 8) return TO.KAWA;
    if (inZones(TZ.ie, x, z) && g < 0.45) return TO.MACHI;
    var fl = floorH(x), v = valleyV(x, z);
    if (v < 0.1 && h < fl + 1.2 && g < 0.08) return TO.TA;
    var n1 = HZ.noise(x * 0.011 + 3.1, z * 0.011 - 1.7), n3 = HZ.noise(x * 0.021 + 9.2, z * 0.021 + 4.4);
    var MS = FAR['岬'], misaki = 0;
    for (var i = 0; i < MS.length; i++) if (MS[i]['尾根']) { var dm = (z - MS[i].z) / MS[i]['尾根']['はば']; misaki = Math.max(misaki, Math.exp(-dm * dm)); }
    var noHata = misaki > 0.3 && h > 10;
    var cr = FV.core, dcx = Math.max(cr.x[0] - x, 0, x - cr.x[1]), dcz = Math.max(cr.z[0] - z, 0, z - cr.z[1]), dc = Math.hypot(dcx, dcz);
    if (!noHata && g < 0.5 && dc < 30 + 45 * HZ.noise(x * 0.02 + 1.7, z * 0.02 - 4.1)) return n1 > 0.7 ? TO.TAKE : n1 > 0.45 ? TO.HATA : TO.KUSA;
    if (!noHata && g < 0.1 && h < 22 && u < 460) return n1 > 0.62 ? TO.HATA : TO.KUSA;
    var foot = h - Math.max(fl, 3.3);
    if (!noHata && g < 0.36 && foot < 45 && n1 > 0.36) return n1 > 0.74 ? TO.TAKE : TO.HATA;
    if (foot < 30 && n1 > 0.8) return TO.TAKE;
    if (n3 > 1 - (TZ.mori['伐採のあと'] || 0.03) * 3) return TO.BASSAI;
    var n2 = HZ.fbm(x * 0.0032 + 1.3, z * 0.0032 - 2.1, 3) / 0.875;
    return n2 > 0.62 - (TZ.mori['植林の割合'] || 0.42) * 0.36 + 0.3 * (1 - ss(180, 600, dc)) ? TO.SUGI : TO.ZOUKI;
  };
  CH.kousa = function (x, z) { var e = 2.5; return Math.hypot(Hfar(x + e, z) - Hfar(x - e, z), Hfar(x, z + e) - Hfar(x, z - e)) / (2 * e); };
  CH._masu = [];
  var _fr = new THREE.Frustum(), _pm = new THREE.Matrix4();
  CH.jimenKiru = function (camera) {
    if (!CH._masu.length) return;
    camera.updateMatrixWorld(); _pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); _fr.setFromProjectionMatrix(_pm);
    for (var i = 0; i < CH._masu.length; i++) { var m = CH._masu[i]; m.visible = _fr.intersectsBox(m.userData.box); }
  };
  CH.makeGround = function (G) {
    G = G || {};
    var F = G['細かい所'] || { x: [-560, 440], z: [-560, 520] }, st = G['細かさ'] || 2, gr = G['外へのびる割合'] || 1.05, mx = G['いちばんあらい'] || 160;
    var HQn = HZ.hinshitsu && HZ.hinshitsu.namae, core0 = C['範囲']['芯'];
    if (HQn && HQn !== 'eiga') F = { x: [Math.max(F.x[0], core0.x[0] - 150), Math.min(F.x[1], core0.x[1] + 150)], z: [Math.max(F.z[0], core0.z[0] - 150), Math.min(F.z[1], core0.z[1] + 150)] };
    var xs = axisList(-7000, 480, F.x[0], F.x[1], st, gr, mx), zs = axisList(-7000, 7000, F.z[0], F.z[1], st, gr, mx);
    var nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), col3 = new Float32Array(nx * nz * 3), hs = new Float32Array(nx * nz), inC = new Uint8Array(nx * nz);
    var i, j, k = 0;
    function nearCut(x, z) {
      for (var a = -3; a <= 3; a += 3) for (var b = -3; b <= 3; b += 3) { var L = CH.layerAt(x + a, z + b); if (L && ((L.type === 'michi' && (L.cut || L.kaidan)) || L.type === 'mizo')) return true; }
      return false;
    }
    var nc = new Uint8Array(nx * nz);
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      var x = xs[i], z = zs[j], core = CH.isCore(x, z), h = CH.H(x, z), q = j * nx + i;
      inC[q] = core ? 1 : 0;
      if (core) { var bl0 = CH.baseLayerAt(x, z); if (bl0 && bl0.type === 'kabe' && bl0.shita) h = Math.min(h, layerH(bl0.shita, x, z)); }
      if (core && nearCut(x, z)) {
        nc[q] = 1;
        var bl = CH.baseLayerAt(x, z), lowB = bl && bl.type === 'kabe' ? layerH(bl.shita, x, z) : CH.Hb(x, z);
        h = Math.min(h, lowB) - 0.6;
      }
      hs[q] = h;
      pos[k++] = x; pos[k++] = core && !nc[q] ? h - 0.35 : h; pos[k++] = z;
    }
    var yLow = new Float32Array(nx * nz);
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      var q3 = j * nx + i; yLow[q3] = 1e9; if (!inC[q3]) continue;
      for (var dj = -1; dj <= 1; dj++) for (var di = -1; di <= 1; di++) {
        var ii2 = i + di, jj2 = j + dj; if (ii2 < 0 || jj2 < 0 || ii2 >= nx || jj2 >= nz) continue;
        var q4 = jj2 * nx + ii2; if (nc[q4]) yLow[q3] = Math.min(yLow[q3], hs[q4]);
      }
    }
    for (q3 = 0; q3 < nx * nz; q3++) if (yLow[q3] < 1e8) pos[q3 * 3 + 1] = Math.min(inC[q3] && !nc[q3] ? hs[q3] - 0.35 : hs[q3], yLow[q3]);
    var idx = [];
    for (j = 0; j < nz - 1; j++) for (i = 0; i < nx - 1; i++) {
      var a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
      if (hs[a] < -6 && hs[b] < -6 && hs[c] < -6 && hs[d] < -6) continue;
      if (inC[a] && inC[b] && inC[c] && inC[d] && !(nc[a] || nc[b] || nc[c] || nc[d])) continue;
      idx.push(a, c, b, b, c, d);
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    var Gc = HZ.S.iro['地面'], GR = HZ.S.iro['緑'] || {};
    var P = {
      deep: col('#6f8f86'), suna: col(Gc['砂']), iwa: col('#aaa18f'), iwa2: col('#8f8a80'),
      kusa: col(Gc['草地']), kusa2: col(Gc['草地_刈った']), aze: col('#8eae5a'), kawa: col('#93ad62'),
      hata: col('#a48c6c'), hata2: col('#7fa24c'), take: col(Gc['竹林']), bassai: col(Gc['枯れ草']),
      sugi: col(Gc['植林']), sugi2: col('#3e5c42'), zouki: col('#5d8a4a'), zouki2: col(GR['若葉'] || '#8fb35a'), zouki3: col('#4a7442'),
      machi: col('#b8b9a3'), haka: col('#b8b5aa'), core: col(Gc['町'])
    };
    if (HZ.S && HZ.S.fuyu) { P.aze = col('#b4a986'); P.kawa = col('#b3a884'); P.hata = col('#a08c70'); P.hata2 = col('#ada07c'); P.take = col('#66724a'); P.zouki = col('#4f6644'); P.zouki3 = col('#42603d'); }
    var tmp = new THREE.Color();
    var KUMO = FAR['雲の影'] || [];
    k = 0;
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      var q2 = j * nx + i, x2 = xs[i], z2 = zs[j], y = hs[q2];
      var il = Math.max(0, i - 1), ir = Math.min(nx - 1, i + 1), jl = Math.max(0, j - 1), jr = Math.min(nz - 1, j + 1);
      var gx = (hs[j * nx + ir] - hs[j * nx + il]) / ((xs[ir] - xs[il]) || 1), gz = (hs[jr * nx + i] - hs[jl * nx + i]) / ((zs[jr] - zs[jl]) || 1), gg = Math.hypot(gx, gz);
      if (inC[q2]) tmp.copy(P.core);
      else if (y < -0.3) tmp.copy(P.deep);
      else {
        var T = CH.tochi(x2, z2, y, gg), n = HZ.noise(x2 * 0.05, z2 * 0.05), nb = HZ.noise(x2 * 0.013 + 7, z2 * 0.013 - 3);
        switch (T) {
          case TO.SUNA: tmp.copy(P.suna); break;
          case TO.IWA: tmp.copy(P.iwa).lerp(P.iwa2, 0.5 * n + 0.3 * ss(0.8, 2.0, gg)); break;
          case TO.KAWA: tmp.copy(P.kawa).lerp(P.kusa2, n * 0.6); break;
          case TO.TA: tmp.copy(P.aze).lerp(P.kusa2, 0.3 * n); break;
          case TO.HATA: {
            var cl = gg > 0.02 ? (x2 * -gz + z2 * gx) / gg : x2, al = gg > 0.02 ? (x2 * gx + z2 * gz) / gg : z2;
            var cell = HZ.hash2(Math.floor(cl / 22), Math.floor(al / 16)), sh = Math.sin(al * 1.3) > 0.1;
            tmp.copy(cell < 0.45 ? P.hata : P.hata2);
            if (cell < 0.45) tmp.lerp(P.hata2, 0.5);
            if (cell > 0.85) tmp.copy(P.kusa2);
            break;
          }
          case TO.KUSA: tmp.copy(P.kusa).lerp(P.kusa2, n); break;
          case TO.MACHI: tmp.copy(P.machi).lerp(P.kusa, 0.25 * n); break;
          case TO.HAKA: tmp.copy(P.haka); break;
          case TO.TAKE: tmp.copy(P.take).lerp(P.zouki2, 0.3 * n); break;
          case TO.BASSAI: tmp.copy(P.bassai).lerp(P.kusa, 0.4 * n); break;
          case TO.SUGI: {
            var w = gg > 0.02 ? (x2 * -gz + z2 * gx) / gg : x2;
            var band = Math.sin(w * 0.55 + 2.5 * HZ.noise(w * 0.02, (x2 + z2) * 0.004)) > 0.35;
            tmp.copy(band ? P.sugi2 : P.sugi);
            break;
          }
          default: {
            var m2 = HZ.fbm(x2 * 0.018 + 5, z2 * 0.018 - 2, 2) / 0.75;
            tmp.copy(m2 > 0.6 ? P.zouki2 : m2 > 0.45 ? P.zouki : P.zouki3);
          }
        }
        var cr2 = C['範囲']['芯'], ex2 = Math.max(cr2.x[0] - x2, 0, x2 - cr2.x[1]), ez2 = Math.max(cr2.z[0] - z2, 0, z2 - cr2.z[1]), dce = Math.hypot(ex2, ez2);
        if (dce < 45 && (T === TO.KUSA || T === TO.HATA || T === TO.TAKE || T === TO.MACHI)) tmp.lerp(P.core, 0.75 * (1 - ss(0, 12 + 30 * HZ.noise(x2 * 0.05 + 3, z2 * 0.05), dce)));
        if (y > 20) for (var c2 = 0; c2 < KUMO.length; c2++) {
          var K = KUMO[c2], dk = Math.hypot(x2 - K.x, z2 - K.z) / K['半径'];
          if (dk < 1.25) tmp.multiplyScalar(mix(K['濃さ'], 1, ss(0.75, 1.25, dk + 0.15 * HZ.noise(x2 * 0.01, z2 * 0.01))));
        }
      }
      col3[k++] = tmp.r; col3[k++] = tmp.g; col3[k++] = tmp.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col3, 3));
    if (HZ.hikari && HZ.hikari.attr) HZ.hikari.attr(g, 0);
    var parent = new THREE.Mesh(new THREE.BufferGeometry(), null); parent.name = '地面';
    parent.geometry.setAttribute('position', new THREE.Float32BufferAttribute([], 3));
    parent.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -1e6, 0), 0.001);
    var cen = [(core0.x[0] + core0.x[1]) / 2, (core0.z[0] + core0.z[1]) / 2], groups = {};
    var MS = G['ますの大きさ'] || [1024, 4096, 16384];
    var steepV = [], idxKeep = [];
    for (var t0 = 0; t0 < idx.length; t0 += 3) {
      var i0 = idx[t0], i1 = idx[t0 + 1], i2 = idx[t0 + 2], isSteep = false;
      if (inC[i0] || inC[i1] || inC[i2]) {
        var e1x = pos[i1 * 3] - pos[i0 * 3], e1y = pos[i1 * 3 + 1] - pos[i0 * 3 + 1], e1z = pos[i1 * 3 + 2] - pos[i0 * 3 + 2];
        var e2x = pos[i2 * 3] - pos[i0 * 3], e2y = pos[i2 * 3 + 1] - pos[i0 * 3 + 1], e2z = pos[i2 * 3 + 2] - pos[i0 * 3 + 2];
        var fx = e1y * e2z - e1z * e2y, fy = e1z * e2x - e1x * e2z, fz = e1x * e2y - e1y * e2x, fl = Math.sqrt(fx * fx + fy * fy + fz * fz) || 1;
        var yMax = Math.max(pos[i0 * 3 + 1], pos[i1 * 3 + 1], pos[i2 * 3 + 1]), yMin = Math.min(pos[i0 * 3 + 1], pos[i1 * 3 + 1], pos[i2 * 3 + 1]);
        if (Math.abs(fy / fl) < 0.72 && yMax - yMin > 0.9) isSteep = true;
      }
      if (isSteep) steepV.push(i0, i1, i2); else idxKeep.push(i0, i1, i2);
    }
    idx = idxKeep;
    for (var t = 0; t < idx.length; t += 3) {
      var va = idx[t], px = pos[va * 3], pz = pos[va * 3 + 2], dd = Math.max(Math.abs(px - cen[0]), Math.abs(pz - cen[1]));
      var sz = dd < 700 ? MS[0] : dd < 2800 ? MS[1] : MS[2], key = sz + ':' + Math.floor(px / sz) + ',' + Math.floor(pz / sz);
      (groups[key] || (groups[key] = [])).push(idx[t], idx[t + 1], idx[t + 2]);
    }
    var kage = !!(HZ.hinshitsu && HZ.hinshitsu.dan && HZ.hinshitsu.dan['地面が影を落とす']), nMasu = 0;
    Object.keys(groups).forEach(function (key) {
      var L = groups[key], gg = new THREE.BufferGeometry();
      ['position', 'normal', 'color', 'hikari'].forEach(function (a) { if (g.attributes[a]) gg.setAttribute(a, g.attributes[a]); });
      gg.setIndex(L);
      var bx = new THREE.Box3(), v = new THREE.Vector3();
      for (var q2 = 0; q2 < L.length; q2++) { var vi = L[q2]; v.set(pos[vi * 3], pos[vi * 3 + 1], pos[vi * 3 + 2]); bx.expandByPoint(v); }
      gg.boundingBox = bx; gg.boundingSphere = bx.getBoundingSphere(new THREE.Sphere());
      var m = new THREE.Mesh(gg, CH._mats ? CH._mats.kabe : null); m.name = '地面 ます ' + key; m.userData.jimen = true;
      m.receiveShadow = true; m.castShadow = kage; parent.add(m); nMasu++;
      if (G['ますの大きさ'] && !kage) { m.frustumCulled = false; m.userData.box = bx; CH._masu.push(m); }
    });
    if (steepV.length) {
      var sp = [], sn = [], sc = [], sh = [], su = [], MY = HZ.buhin && HZ.buhin.MOYOU && HZ.buhin.MOYOU['間知ブロック'], myI = MY ? MY.i / 16 : 0, wc = col(Gc['間知ブロック'] || '#c9c3b6');
      for (var u = 0; u < steepV.length; u += 3) {
        var Va = steepV[u], Vb = steepV[u + 1], Vc = steepV[u + 2], T3 = [Va, Vb, Vc];
        var ax = pos[Vb * 3] - pos[Va * 3], ay = pos[Vb * 3 + 1] - pos[Va * 3 + 1], az = pos[Vb * 3 + 2] - pos[Va * 3 + 2];
        var bx2 = pos[Vc * 3] - pos[Va * 3], by2 = pos[Vc * 3 + 1] - pos[Va * 3 + 1], bz2 = pos[Vc * 3 + 2] - pos[Va * 3 + 2];
        var qx = ay * bz2 - az * by2, qy = az * bx2 - ax * bz2, qz = ax * by2 - ay * bx2, ql = Math.sqrt(qx * qx + qy * qy + qz * qz) || 1;
        for (var w = 0; w < 3; w++) {
          var vi = T3[w], X = pos[vi * 3], Y = pos[vi * 3 + 1], Z = pos[vi * 3 + 2];
          sp.push(X, Y, Z); sn.push(qx / ql, qy / ql, qz / ql); sc.push(wc.r, wc.g, wc.b); sh.push(0, myI, 1);
          if (Math.abs(qx) > Math.abs(qz)) su.push(Z, Y); else su.push(X, Y);
        }
      }
      var sg = new THREE.BufferGeometry();
      sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); sg.setAttribute('normal', new THREE.Float32BufferAttribute(sn, 3));
      sg.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3)); sg.setAttribute('hikari', new THREE.Float32BufferAttribute(sh, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(su, 2));
      sg.computeBoundingSphere(); sg.computeBoundingBox();
      var sm = new THREE.Mesh(sg, CH._mats ? CH._mats.kabe : null); sm.name = '地面の石積み'; sm.userData.jimen = true; sm.receiveShadow = true; sm.castShadow = kage; parent.add(sm);
    }
    parent.userData.jimenGeo = g; CH.jimenMasu = nMasu;
    if (CH.makeMawari) CH.makeMawari(parent);
    return parent;
  };
  CH.mawariKi = [];
  function MB() { this.p = []; this.n = []; this.c = []; this.h = []; }
  MB.prototype.tri = function (a, b, c, cl, kind, kumi, tane) {
    var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    var P = [a, b, c];
    for (var i = 0; i < 3; i++) { this.p.push(P[i][0], P[i][1], P[i][2]); this.n.push(nx / l, ny / l, nz / l); this.c.push(cl.r, cl.g, cl.b); this.h.push(kumi || 0, tane || 0, kind || 0); }
  };
  MB.prototype.quad = function (a, b, c, d, cl, kind, kumi, tane) { this.tri(a, b, c, cl, kind, kumi, tane); this.tri(a, c, d, cl, kind, kumi, tane); };
  MB.prototype.box = function (o, L, H, D, ang, cl, kind, top) {
    var ca = Math.cos(ang), sa = Math.sin(ang), hl = L / 2, hd = D / 2;
    function P(a, y, b) { return [o[0] + a * ca - b * sa, o[1] + y, o[2] + a * sa + b * ca]; }
    var c0 = P(-hl, 0, -hd), c1 = P(hl, 0, -hd), c2 = P(hl, 0, hd), c3 = P(-hl, 0, hd), t0 = P(-hl, H, -hd), t1 = P(hl, H, -hd), t2 = P(hl, H, hd), t3 = P(-hl, H, hd);
    this.quad(c3, c2, t2, t3, cl, kind); this.quad(c1, c0, t0, t1, cl, kind); this.quad(c2, c1, t1, t2, cl, kind); this.quad(c0, c3, t3, t0, cl, kind);
    if (top !== false) this.quad(t3, t2, t1, t0, top && top.r != null ? top : cl, kind);
  };
  MB.prototype.kirizuma = function (o, L, D, y0, rise, oh, ang, cl, kabeCl) {
    var ca = Math.cos(ang), sa = Math.sin(ang), hl = L / 2 + oh, hd = D / 2 + oh;
    function P(a, y, b) { return [o[0] + a * ca - b * sa, o[1] + y, o[2] + a * sa + b * ca]; }
    var e0 = P(-hl, y0 - 0.2, -hd), e1 = P(hl, y0 - 0.2, -hd), e2 = P(hl, y0 - 0.2, hd), e3 = P(-hl, y0 - 0.2, hd), r0 = P(-hl, y0 + rise, 0), r1 = P(hl, y0 + rise, 0);
    this.quad(e3, e2, r1, r0, cl, 5); this.quad(e1, e0, r0, r1, cl, 5);
    var g0 = P(-L / 2, y0, -D / 2), g1 = P(-L / 2, y0, D / 2), g2 = P(-L / 2, y0 + rise, 0), g3 = P(L / 2, y0, D / 2), g4 = P(L / 2, y0, -D / 2), g5 = P(L / 2, y0 + rise, 0);
    this.tri(g0, g1, g2, kabeCl, 4); this.tri(g3, g4, g5, kabeCl, 4);
  };
  MB.prototype.yosemune = function (o, L, D, y0, rise, oh, ang, cl) {
    var ca = Math.cos(ang), sa = Math.sin(ang), hl = L / 2 + oh, hd = D / 2 + oh, rl = Math.max(0.5, hl - hd);
    function P(a, y, b) { return [o[0] + a * ca - b * sa, o[1] + y, o[2] + a * sa + b * ca]; }
    var e0 = P(-hl, y0, -hd), e1 = P(hl, y0, -hd), e2 = P(hl, y0, hd), e3 = P(-hl, y0, hd), r0 = P(-rl, y0 + rise, 0), r1 = P(rl, y0 + rise, 0);
    this.quad(e3, e2, r1, r0, cl, 5); this.quad(e1, e0, r0, r1, cl, 5); this.tri(e2, e1, r1, cl, 5); this.tri(e0, e3, r0, cl, 5);
  };
  MB.prototype.cyl = function (o, r, H, seg, cl, kind) {
    for (var i = 0; i < seg; i++) {
      var a0 = i / seg * 6.2832, a1 = (i + 1) / seg * 6.2832;
      var p0 = [o[0] + Math.cos(a0) * r, o[1], o[2] + Math.sin(a0) * r], p1 = [o[0] + Math.cos(a1) * r, o[1], o[2] + Math.sin(a1) * r];
      var q0 = [p0[0], o[1] + H, p0[2]], q1 = [p1[0], o[1] + H, p1[2]];
      this.quad(p1, p0, q0, q1, cl, kind); this.tri([o[0], o[1] + H, o[2]], q1, q0, cl, kind);
    }
  };
  MB.prototype.mesh = function (mat, name) {
    if (!this.p.length) return null;
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('hikari', new THREE.Float32BufferAttribute(this.h, 3));
    g.computeBoundingSphere();
    var me = new THREE.Mesh(g, mat); me.name = name; me.castShadow = false; me.receiveShadow = true;
    return me;
  };
  CH.MB = MB;
  function nearMichi(x, z) {
    if (!SD) return 99;
    var cell = SD.grid[Math.floor(x / SD.g) * 100003 + Math.floor(z / SD.g)]; if (!cell) return 99;
    var best = 99;
    for (var i = 0; i < cell.length; i += 2) { var L = SD.list[cell[i]], A = L.pts[cell[i + 1]], B = L.pts[cell[i + 1] + 1]; best = Math.min(best, projSeg(A.x, A.z, B.x, B.z, x, z).d - L.w / 2); }
    return best;
  }
  CH.nearMichi = nearMichi;
  CH.makeMawari = function (ground) {
    var MW = C['まわり']; if (!MW) return;
    var t0 = performance.now(), R = HZ.rand(5150), B = new MB(), Bw = new MB(), lines = [], ki = CH.mawariKi = [];
    var lineCol = [];
    function cl(h) { return col(h); }
    function pick(a) { return a[(R() * a.length) | 0]; }
    var HAUS = (MW['ハウス'] || []).map(function (Z) {
      var an = (Z['向き'] || 0) * Math.PI / 180, hw = (Z['長さ'] || 40) / 2, hd = ((Z['棟'] || 5) * 7.6) / 2;
      return { x: Z.x, z: Z.z, ca: Math.cos(an), sa: Math.sin(an), hw: hw, hd: hd };
    });
    function inHaus(x, z, m) {
      for (var i = 0; i < HAUS.length; i++) {
        var H = HAUS[i], dx = x - H.x, dz = z - H.z, u = dx * H.ca + dz * H.sa, v = -dx * H.sa + dz * H.ca;
        if (Math.abs(u) < H.hw + m && Math.abs(v) < H.hd + m) return true;
      }
      return false;
    }
    CH.inHaus = inHaus;
    function okHere(x, z, gmax) {
      if (inHaus(x, z, 14)) return false;
      if (CH.isCore(x, z) || CH.isWater(x, z)) return false;
      var h = Hfar(x, z); if (h < 1.0) return false;
      return CH.kousa(x, z) < (gmax || 0.3);
    }
    var IRO = {
      '町': { kabe: ['#efece4', '#e6e1d6', '#d9d6ce', '#cfcac0', '#ece4d4', '#dcd8cc', '#c8c3b6'], yane: ['#4d535c', '#3f444b', '#5a4a40', '#666b70', '#4f6278', '#7a5248', '#575c62'] },
      '漁師町': { kabe: ['#d6cfbf', '#c9c0ad', '#bfb6a3', '#d9d3c6', '#b7b1a5'], yane: ['#5f6e7a', '#6d5d50', '#4c5258', '#7b8790', '#5a4a40'] },
      '新しい': { kabe: ['#f1efe8', '#e9e5dc', '#dfe2e2', '#ece6da', '#d8d2c4'], yane: ['#5c6670', '#3b3f45', '#8b6f5e', '#4a5560', '#6d7378'] }
    };
    var MADO = cl('#6f7c88');
    function ie(x, z, ang, kind, s) {
      s = s || 1;
      var y = Hfar(x, z), L = (7.4 + R() * 3.2) * s, D = (6.4 + R() * 2.4) * s, two = R() < 0.72, H = (two ? 5.7 : 3.1) * s, P = IRO[kind] || IRO['町'];
      var kb = cl(pick(P.kabe)), yn = cl(pick(P.yane)), ca = Math.cos(ang), sa = Math.sin(ang), yb = y;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { yb = Math.min(yb, Hfar(x + q[0] * L / 2 * ca - q[1] * D / 2 * sa, z + q[0] * L / 2 * sa + q[1] * D / 2 * ca)); });
      yb -= 0.3; var o = [x, yb, z], hh = y - yb + H;
      B.box(o, L, hh, D, ang, kb, 4, false);
      B.kirizuma(o, L, D, hh, D * 0.22, 0.45 * s, ang, yn, kb);
      var fz = D / 2 + 0.04, nf = two ? 2 : 1;
      for (var f = 0; f < nf; f++) {
        var y0 = 0.6 + 1.0 * s + f * 2.7 * s, ww = L * (0.32 + R() * 0.2), wx = (R() - 0.5) * (L - ww - 1) * 0.6, tn = R();
        var A = [x + (wx - ww / 2) * ca - fz * sa, y - 0.6 + y0, z + (wx - ww / 2) * sa + fz * ca], Bq = [x + (wx + ww / 2) * ca - fz * sa, A[1], z + (wx + ww / 2) * sa + fz * ca];
        B.quad(A, Bq, [Bq[0], A[1] + 1.15 * s, Bq[2]], [A[0], A[1] + 1.15 * s, A[2]], MADO, 9, 1, tn);
      }
      return y;
    }
    var nIe = 0;
    (MW['家並み'] || []).forEach(function (Z) {
      var P = Z['多角形'], bb = bbOf(P), small = !!Z['小さく'], step = small ? 15 : 14.5, dens = Z['密度'] || [0.8, 0.8], ax = Z['まばらの向き'];
      var ang0 = (Z['向き'] || 0) * Math.PI / 180, retsu = !!Z['列'];
      for (var zz = bb[2] + step / 2; zz < bb[3]; zz += step) for (var xx = bb[0] + step / 2; xx < bb[1]; xx += step) {
        var x = xx + (retsu ? 0 : (R() - 0.5) * step * 0.55), z = zz + (retsu ? 0 : (R() - 0.5) * step * 0.55);
        if (!polyIn(P, x, z)) continue;
        var t = 0; if (ax) { var vx = ax[1][0] - ax[0][0], vz = ax[1][1] - ax[0][1]; t = HZ.clamp(((x - ax[0][0]) * vx + (z - ax[0][1]) * vz) / (vx * vx + vz * vz), 0, 1); }
        var pr = mix(dens[0], dens[1], t); if (R() > pr) continue;
        if (nearMichi(x, z) < 3.5 || !okHere(x, z, 0.32)) continue;
        var ang = ang0 + (retsu ? 0 : (R() - 0.5) * 0.25) + (R() < 0.5 ? 0 : Math.PI);
        var y = ie(x, z, ang, Z['色'], small ? 0.85 : 1); nIe++;
        if (!small && R() < 0.18) ki.push([x + (R() - 0.5) * 12, y - 0.3, z + (R() < 0.5 ? -7 : 7), 0.5 + R() * 0.3, 0]);
      }
    });
    (MW['集落'] || []).forEach(function (Z) {
      var n = Z['軒数'] || 8, tries = 0, done = 0;
      while (done < n && tries++ < n * 40) {
        var x, z;
        if (Z['多角形']) { var bb = bbOf(Z['多角形']); x = bb[0] + R() * (bb[1] - bb[0]); z = bb[2] + R() * (bb[3] - bb[2]); if (!polyIn(Z['多角形'], x, z)) continue; }
        else { var a = R() * 6.283, rr = Math.sqrt(R()) * Z['半径']; x = Z.x + Math.cos(a) * rr; z = Z.z + Math.sin(a) * rr * 0.8; }
        if (nearMichi(x, z) < 4 || !okHere(x, z, 0.3) || Math.abs(z - CH.riverZ(x)) < 40) continue;
        var big = !!Z['多角形'], ang = (R() - 0.5) * 0.3 + (R() < 0.3 ? Math.PI / 2 : 0);
        var y = ie(x, z, ang, '町', big ? 1.25 : 1.05); done++; nIe++;
        if (Z['屋敷林']) for (var k = 0; k < (big ? 9 : 4); k++) { var aa = Math.PI * (0.9 + R() * 0.9), rd = 9 + R() * 6; ki.push([x + Math.cos(aa) * rd, y - 0.3, z + Math.sin(aa) * rd * 0.5 - 6, 0.7 + R() * 0.45, 2]); }
      }
      if (Z['寺']) {
        var tx = Z['寺'][0], tz = Z['寺'][1], ty = Hfar(tx, tz), o = [tx, ty - 0.5, tz];
        B.box(o, 17, 5.6, 13, 0.05, cl('#d9d2c2'), 4, false);
        B.yosemune(o, 17, 13, 6.1, 5.6, 1.6, 0.05, cl('#4a4f57'));
        B.box([tx + 1, ty - 0.5, tz + 15], 4.2, 3.2, 2.4, 0.05, cl('#cfc7b4'), 4, false); B.yosemune([tx + 1, ty - 0.5, tz + 15], 4.2, 2.4, 3.6, 1.5, 0.6, 0.05, cl('#4a4f57'));
        for (var k2 = 0; k2 < 10; k2++) { var a2 = R() * 6.283; ki.push([tx + Math.cos(a2) * (14 + R() * 8), ty - 0.3, tz + Math.sin(a2) * (12 + R() * 6) - 4, 0.9 + R() * 0.5, R() < 0.5 ? 1 : 2]); }
      }
    });
    (MW['ハウス'] || []).forEach(function (Z) {
      var ang = (Z['向き'] || 0) * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang), L = Z['長さ'] || 40, wb = 6, c1 = cl('#eef2f2'), c2 = cl('#dfe6e8');
      for (var b = 0; b < (Z['棟'] || 5); b++) {
        var off = (b - (Z['棟'] - 1) / 2) * (wb + 1.6), cx = Z.x - off * sa, cz = Z.z + off * ca, y = Hfar(cx, cz) - 0.1, seg = 6, prev = null;
        for (var s = 0; s <= seg; s++) {
          var th = Math.PI * s / seg, lx = Math.cos(th) * wb / 2, ly = Math.sin(th) * 2.9 + 0.3;
          var p0 = [cx - L / 2 * ca - lx * sa, y + ly, cz - L / 2 * sa + lx * ca], p1 = [cx + L / 2 * ca - lx * sa, y + ly, cz + L / 2 * sa + lx * ca];
          if (prev) { B.quad(prev[1], prev[0], p0, p1, s % 2 ? c1 : c2, 4); B.quad(prev[0], prev[1], p1, p0, s % 2 ? c1 : c2, 4); }
          prev = [p0, p1];
        }
      }
    });
    (MW['墓地'] || []).forEach(function (Z) {
      var bb = bbOf(Z['多角形']), cs = [cl('#a9a8a2'), cl('#8f908c'), cl('#c2c0b8'), cl('#9a9690')];
      for (var z = bb[2] + 2; z < bb[3] - 1; z += 2.6) for (var x = bb[0] + 2; x < bb[1] - 1; x += 1.9) {
        if (!polyIn(Z['多角形'], x, z) || R() < 0.12) continue;
        var y = Hfar(x, z); B.box([x, y - 0.1, z], 0.6, 0.35, 0.9, 0, cl('#b9b6ac'), 8); B.box([x, y + 0.25, z], 0.42, 0.8 + R() * 0.3, 0.32, 0, pick(cs), 8);
      }
    });
    (MW['工場'] || []).forEach(function (Z) {
      var y = Hfar(Z.x, Z.z), ang = (Z['向き'] || 0) * Math.PI / 180, o = [Z.x, y - 0.4, Z.z];
      if (Z['ひさし']) {
        B.box([Z.x, y + 4.4, Z.z], Z['はば'], 0.8, Z['奥行'], ang, cl(Z['屋根']), 4);
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { B.box([Z.x + q[0] * Z['はば'] * 0.35, y - 0.2, Z.z + q[1] * Z['奥行'] * 0.3], 0.5, 4.7, 0.5, ang, cl('#d8d8d4'), 8); });
        B.box([Z.x - Z['はば'] * 0.8, y - 0.4, Z.z], 9, 3.6, 7, ang, cl('#e8e6e0'), 4);
        return;
      }
      B.box(o, Z['はば'], Z['高さ'] + 0.4, Z['奥行'], ang, cl(Z['壁']), 4, false);
      B.kirizuma(o, Z['はば'], Z['奥行'], Z['高さ'] + 0.4, Z['奥行'] * 0.09, 0.4, ang, cl(Z['屋根']), cl(Z['壁']));
    });
    (MW['漁港'] || []).forEach(function (Z) {
      var P = Z['防波堤'], w = Z['はば'] || 5, h = Z['高さ'] || 3;
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        B.box([(a[0] + b[0]) / 2, -3, (a[1] + b[1]) / 2], L + w, h + 3, w, ang, cl('#c9c6bd'), 1);
      }
    });
    (MW['配水池'] || []).forEach(function (Z) { var y = Hfar(Z.x, Z.z); B.cyl([Z.x, y - 0.5, Z.z], Z['半径'], Z['高さ'] + 0.5, 18, cl('#d9dbd6'), 4); });
    (MW['反射板'] || []).forEach(function (Z) {
      var y = Hfar(Z.x, Z.z), ang = (Z['向き'] || 0) * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang), hw = Z['はば'] / 2, y0 = y + 3, y1 = y0 + Z['高さ'];
      var a = [Z.x - hw * ca, y0, Z.z - hw * sa], b = [Z.x + hw * ca, y0, Z.z + hw * sa];
      B.quad(a, b, [b[0], y1, b[2]], [a[0], y1, a[2]], cl('#f3f3ef'), 4); B.quad(b, a, [a[0], y1, a[2]], [b[0], y1, b[2]], cl('#cfd1cf'), 4);
      lines.push(a[0], y - 0.5, a[2], a[0], y0, a[2], b[0], y - 0.5, b[2], b[0], y0, b[2]);
    });
    for (var kk = ki.length - 1; kk >= 0; kk--) if (inHaus(ki[kk][0], ki[kk][2], 12)) ki.splice(kk, 1);
    var TT = MW['鉄塔'];
    if (TT) {
      var tops = [];
      TT['点'].forEach(function (p, i) {
        var x = p[0], z = p[1], y = Hfar(x, z), H = TT['高さ'] * (0.9 + 0.2 * R()), nxt = TT['点'][Math.min(i + 1, TT['点'].length - 1)], prv = TT['点'][Math.max(i - 1, 0)];
        var ang = Math.atan2(nxt[1] - prv[1], nxt[0] - prv[0]) + Math.PI / 2, ca = Math.cos(ang), sa = Math.sin(ang);
        function P(a, yy, b) { return [x + a * ca - b * sa, y + yy, z + a * sa + b * ca]; }
        var lv = [0, 0.3, 0.55, 0.75, 0.9, 1.0], wd = function (t) { return 4.6 * (1 - t) + 0.9 * t; };
        for (var k = 0; k < lv.length - 1; k++) {
          var ya = lv[k] * H, yb = lv[k + 1] * H, wa = wd(lv[k]), wb2 = wd(lv[k + 1]);
          var c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
          for (var e = 0; e < 4; e++) {
            var q = c[e], r = c[(e + 1) % 4];
            var A = P(q[0] * wa, ya, q[1] * wa), Bb = P(r[0] * wa, ya, r[1] * wa), A2 = P(q[0] * wb2, yb, q[1] * wb2), B2 = P(r[0] * wb2, yb, r[1] * wb2);
            lines.push(A[0], A[1], A[2], A2[0], A2[1], A2[2]);
            lines.push(A[0], A[1], A[2], B2[0], B2[1], B2[2], Bb[0], Bb[1], Bb[2], A2[0], A2[1], A2[2]);
          }
        }
        var arms = [[0.62, 7.5], [0.76, 8.5], [0.9, 7.0]], tp = { L: [], R: [] };
        arms.forEach(function (a) {
          var yy = a[0] * H, w0 = wd(a[0]);
          var l0 = P(-w0, yy, 0), l1 = P(-a[1], yy, 0), r0 = P(w0, yy, 0), r1 = P(a[1], yy, 0);
          lines.push(l0[0], l0[1], l0[2], l1[0], l1[1], l1[2], r0[0], r0[1], r0[2], r1[0], r1[1], r1[2]);
          var l2 = P(-a[1], yy + 1.6, 0), r2 = P(a[1], yy + 1.6, 0);
          lines.push(l1[0], l1[1], l1[2], P(-w0, yy + 2.4, 0)[0], yy + 2.4 + y, P(-w0, yy + 2.4, 0)[2]);
          lines.push(r1[0], r1[1], r1[2], P(w0, yy + 2.4, 0)[0], yy + 2.4 + y, P(w0, yy + 2.4, 0)[2]);
          tp.L.push(P(-a[1] + 0.3, yy - 2.2, 0)); tp.R.push(P(a[1] - 0.3, yy - 2.2, 0));
        });
        var top = P(0, H + 4, 0); lines.push(P(0, H, 0)[0], y + H, P(0, H, 0)[2], top[0], top[1], top[2]);
        tops.push({ L: tp.L, R: tp.R, T: top });
        B.box([top[0], top[1] - 0.2, top[2]], 0.7, 0.7, 0.7, 0, cl('#d23a2a'), 8);
        B.tri([top[0] - 0.6, top[1] + 0.6, top[2]], [top[0] + 0.6, top[1] + 0.6, top[2]], [top[0], top[1] + 1.4, top[2]], cl('#ff4a35'), 8, 11, 0.5);
        B.tri([top[0], top[1] + 0.6, top[2] - 0.6], [top[0], top[1] + 0.6, top[2] + 0.6], [top[0], top[1] + 1.4, top[2]], cl('#ff4a35'), 8, 11, 0.5);
      });
      function sen(a, b, sag) { var n = 14, pv = a; for (var s = 1; s <= n; s++) { var t = s / n, q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]; lines.push(pv[0], pv[1], pv[2], q[0], q[1], q[2]); pv = q; } }
      for (var i = 0; i + 1 < tops.length; i++) {
        var A = tops[i], Bt = tops[i + 1], span = Math.hypot(Bt.T[0] - A.T[0], Bt.T[2] - A.T[2]), sag = span * 0.035;
        for (var k = 0; k < 3; k++) { sen(A.L[k], Bt.L[k], sag); sen(A.R[k], Bt.R[k], sag); }
        sen(A.T, Bt.T, sag * 0.9);
      }
    }
    if (SD) SD.list.forEach(function (L) {
      if (!L.r['電柱']) return;
      var prev = null, off = L.w / 2 + 1.0;
      for (var s = 10; s < L.len; s += 40) {
        var j = 0; while (j < L.pts.length - 2 && s > L.pts[j + 1].s) j++;
        var a = L.pts[j], b = L.pts[j + 1], t = (s - a.s) / ((b.s - a.s) || 1), dx = (b.x - a.x) / ((b.s - a.s) || 1), dz = (b.z - a.z) / ((b.s - a.s) || 1);
        var x = a.x + (b.x - a.x) * t - dz * off, z = a.z + (b.z - a.z) * t + dx * off;
        if (CH.isCore(x, z)) { prev = null; continue; }
        var y = Hfar(x, z), top = [x, y + 8.5, z];
        lines.push(x, y, z, top[0], top[1], top[2], x - dx * 0.9, y + 8.0, z - dz * 0.9, x + dx * 0.9, y + 8.0, z + dz * 0.9);
        if (prev) { var n = 6, pv = prev; for (var q = 1; q <= n; q++) { var tt = q / n, P2 = [prev[0] + (top[0] - prev[0]) * tt, prev[1] + (top[1] - prev[1]) * tt - 0.9 * 4 * tt * (1 - tt), prev[2] + (top[2] - prev[2]) * tt]; lines.push(pv[0], pv[1] - 0.4, pv[2], P2[0], P2[1] - 0.4, P2[2]); pv = P2; } }
        prev = top;
      }
    });
    (MW['高架'] || []).forEach(function (Z) {
      var P = Z['線'], gray = cl('#bcbdb8'), gray2 = cl('#a7a9a5');
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        var n = Math.ceil(L / Z['柱の間']);
        for (var k = 0; k < n; k++) {
          var t0 = k / n, t1 = (k + 1) / n, xa = a[0] + (b[0] - a[0]) * t0, za = a[1] + (b[1] - a[1]) * t0, xb = a[0] + (b[0] - a[0]) * t1, zb = a[1] + (b[1] - a[1]) * t1;
          var ya = Math.max(floorH(xa), Hfar0(xa, za)) + Z['高さ'], yb = Math.max(floorH(xb), Hfar0(xb, zb)) + Z['高さ'], ym = Math.min(ya, yb);
          B.box([(xa + xb) / 2, ym - 1.8, (za + zb) / 2], L / n + 0.2, 2.2, Z['はば'], ang, gray, 2, cl('#8f918e'));
          var gy = Hfar0(xa, za); if (ym - gy > 3) B.box([xa, gy - 1, za], 2.4, ym - gy - 0.8, 4.5, ang, gray2, 1);
        }
      }
    });
    (MW['船'] || []).forEach(function (Z) {
      var L = Z['長さ'], ang = (Z['向き'] || 0) * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang), o = [Z.x, -0.6, Z.z];
      function at(a, b, y) { return [Z.x + a * ca - b * sa, y, Z.z + a * sa + b * ca]; }
      if (Z['種類'] === '貨物船') {
        B.box(o, L, 0.6 + L * 0.075, L * 0.16, ang, cl(Z['色']), 4, cl('#9a6b56'));
        B.box(at(-L * 0.38, 0, L * 0.075), L * 0.14, L * 0.11, L * 0.13, ang, cl('#f1f0ea'), 4);
        B.box(at(-L * 0.44, 0, L * 0.18), L * 0.04, L * 0.07, L * 0.05, ang, cl('#c44a3a'), 4);
        for (var k = 0; k < 4; k++) B.box(at(-L * 0.2 + k * L * 0.13, 0, L * 0.075), L * 0.1, L * 0.035, L * 0.13, ang, cl(['#c46a4a', '#4a7aa0', '#d0b04a', '#6a8a5a'][k]), 4);
      } else if (Z['種類'] === 'フェリー') {
        B.box(o, L, 0.6 + L * 0.06, L * 0.17, ang, cl('#f3f3ef'), 4, cl('#e4e6e4'));
        B.box(at(0, 0, L * 0.06), L * 0.72, L * 0.05, L * 0.15, ang, cl('#e9ebea'), 4);
        B.box(at(L * 0.12, 0, L * 0.11), L * 0.36, L * 0.035, L * 0.13, ang, cl('#f6f6f2'), 4);
        B.box(at(0, 0, L * 0.035), L * 0.98, L * 0.01, L * 0.172, ang, cl('#2f6fa6'), 4);
      } else {
        B.box(o, L, 1.4, L * 0.28, ang, cl(Z['色'] || '#f4f2ea'), 4, cl('#d7d4c8'));
        B.box(at(-L * 0.15, 0, 0.8), L * 0.28, 1.6, L * 0.2, ang, cl('#f8f8f4'), 4);
        var lp = at(-L * 0.15, 0, 2.6); B.quad([lp[0] - 0.5, lp[1], lp[2]], [lp[0] + 0.5, lp[1], lp[2]], [lp[0] + 0.5, lp[1] + 0.8, lp[2]], [lp[0] - 0.5, lp[1] + 0.8, lp[2]], cl('#fff2c8'), 8, 10, 0.5);
      }
    });
    (MW['いかだ'] || []).forEach(function (Z) {
      var s = Z['大きさ'], g2 = Z['間'], dk = cl('#5d625c'), bu = cl('#f08a3a');
      for (var a = 0; a < Z['列']; a++) for (var b = 0; b < Z['行']; b++) {
        var x = Z.x + a * (s + g2), z = Z.z + b * (s + g2);
        B.quad([x, 0.18, z + s], [x + s, 0.18, z + s], [x + s, 0.18, z], [x, 0.18, z], dk, 8);
        B.box([x, 0, z], 0.7, 0.45, 0.7, 0, bu, 8);
      }
    });
    (MW['島'] || []).forEach(function (Z, zi) {
      var A = 20, Rg = 6, W = Z['はば'] / 2, Dd = Z['奥行'] / 2, Hh = Z['高さ'], grn = cl(zi === 0 ? '#5f8a5a' : '#6d9468'), rk = cl('#9c9788');
      var ring = [];
      for (var r = 0; r <= Rg; r++) {
        var row = [];
        for (var a = 0; a < A; a++) {
          var th = a / A * 6.2832, f = r / Rg, wob = 0.82 + 0.36 * HZ.noise(Math.cos(th) * 2 + zi * 7, Math.sin(th) * 2);
          var rr = (1 - f * f * 0.98) * wob, y = r === 0 ? -3 : Hh * Math.pow(f, 0.8) * (0.75 + 0.5 * HZ.noise(th * 1.7 + zi, f * 3));
          row.push([Z.x + Math.cos(th) * W * rr, y, Z.z + Math.sin(th) * Dd * rr]);
        }
        ring.push(row);
      }
      for (r = 0; r < Rg; r++) for (var a2 = 0; a2 < A; a2++) {
        var p0 = ring[r][a2], p1 = ring[r][(a2 + 1) % A], q0 = ring[r + 1][a2], q1 = ring[r + 1][(a2 + 1) % A], c0 = r === 0 ? rk : grn;
        B.quad(p0, q0, q1, p1, c0, r === 0 ? 2 : 0);
      }
      if (Z['灯台']) {
        var lx = Z['灯台'][0], lz = Z['灯台'][1]; B.cyl([lx, 8, lz], 2.2, 13, 8, cl('#f4f4f0'), 4);
        B.quad([lx - 1.6, 21.5, lz], [lx + 1.6, 21.5, lz], [lx + 1.6, 24, lz], [lx - 1.6, 24, lz], cl('#fff4d0'), 8, 8, 0.5);
        B.quad([lx, 21.5, lz - 1.6], [lx, 21.5, lz + 1.6], [lx, 24, lz + 1.6], [lx, 24, lz - 1.6], cl('#fff4d0'), 8, 8, 0.5);
      }
    });
    var TB = MW['田んぼ'] || {}, Wd = TB['区画のはば'] || [26, 48], Dp = TB['区画の奥行'] || [16, 32], aze = TB['あぜ'] || 0.8, pMizu = TB['水を張った割合'] || 0.6, pNae = TB['苗の割合'] || 0.25;
    var nae = cl('#9cc062'), nae2 = cl('#86ad55'), tsuchi = cl('#a8916c'), nTa = 0, fuyuTa = !!(HZ.S && HZ.S.fuyu);
    if (fuyuTa) { nae = cl('#b3a37c'); nae2 = cl('#a6946f'); }
    if (FV.vN) for (var xx = 185; xx > -2380;) {
      var wv = Wd[0] + R() * (Wd[1] - Wd[0]), x0 = xx - wv, x1 = xx; xx = x0 - (R() < 0.25 ? 2 + R() * 3 : 0);
      var oN = tabAt(FV.vN, (x0 + x1) / 2, 1), oS = tabAt(FV.vS, (x0 + x1) / 2, 1), sk = (R() - 0.5) * wv * 0.5;
      for (var tt = -oN + R() * 10; tt < oS;) {
        var dp = Dp[0] + R() * (Dp[1] - Dp[0]); if (R() < 0.15) dp *= 1.8;
        var ta = tt, tb = tt + dp; tt = tb;
        if (R() < 0.07) continue;
        var cxm = (x0 + x1) / 2, czm = CH.riverZ(cxm) + (ta + tb) / 2;
        var cs = [[x0 + aze, ta + aze - sk / 2], [x1 - aze, ta + aze + sk / 2], [x1 - aze, tb - aze + sk / 2], [x0 + aze, tb - aze - sk / 2]].map(function (q) { return [q[0], CH.riverZ(q[0]) + q[1]]; });
        var ok = cs.every(function (q) { return !CH.isCore(q[0], q[1]) && valleyV(q[0], q[1]) < 0.02 && Math.abs(q[1] - CH.riverZ(q[0])) > 22 && nearMichi(q[0], q[1]) > 2.5 && !inZones(TZ.ie, q[0], q[1]); });
        if (FV.kasenN && cxm > FV.kasen.x[0] - 60 && cxm < FV.kasen.x[1] + 2) { var zn = tabAt(FV.kasenN, cxm, 1), zs = tabAt(FV.kasenS, cxm, 1); if (cs.some(function (q) { return q[1] > zn - 9 && q[1] < zs + 9; })) ok = false; }
        if (!ok) continue;
        var hy = Math.max.apply(null, cs.map(function (q) { return Hfar(q[0], q[1]); })) + 0.06, P4 = cs.map(function (q) { return [q[0], hy, q[1]]; }), rr = R();
        if (rr < pMizu) { if (fuyuTa) B.quad(P4[3], P4[2], P4[1], P4[0], tsuchi, 0); else Bw.quad(P4[3], P4[2], P4[1], P4[0], tsuchi, 6); }
        else if (rr < pMizu + pNae) {
          var ns = 6; for (var s = 0; s < ns; s++) { var u0 = s / ns, u1 = (s + 1) / ns; B.quad(lerp4(P4, u1, 3, 0), lerp4(P4, u1, 2, 1), lerp4(P4, u0, 2, 1), lerp4(P4, u0, 3, 0), s % 2 ? nae : nae2, 0); }
        } else B.quad(P4[3], P4[2], P4[1], P4[0], R() < 0.5 ? tsuchi : nae2, 0);
        nTa++;
      }
    }
    function lerp4(P, t, i, j) { return [P[j][0] + (P[i][0] - P[j][0]) * t, P[j][1], P[j][2] + (P[i][2] - P[j][2]) * t]; }
    var mat = HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true }));
    var MT = {}, nb = B.p.length / 9;
    for (var t3 = 0; t3 < nb; t3++) {
      var o3 = t3 * 9, kx = Math.floor((B.p[o3] + B.p[o3 + 3] + B.p[o3 + 6]) / 3 / 2048), kz = Math.floor((B.p[o3 + 2] + B.p[o3 + 5] + B.p[o3 + 8]) / 3 / 2048), D3 = MT[kx + ',' + kz] || (MT[kx + ',' + kz] = new MB());
      for (var v3 = 0; v3 < 9; v3++) { D3.p.push(B.p[o3 + v3]); D3.n.push(B.n[o3 + v3]); D3.c.push(B.c[o3 + v3]); D3.h.push(B.h[o3 + v3]); }
    }
    Object.keys(MT).forEach(function (k3) { var m1 = MT[k3].mesh(mat, 'まわりの土地(家・田んぼ・鉄塔・船・島) ' + k3); if (m1) ground.add(m1); });
    var m2 = Bw.mesh(HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true, color: 0xb6cbd0 })), 'まわりの土地(水を張った田んぼ)');
    if (m2) { m2.userData.tanboMizu = true; ground.add(m2); }
    if (lines.length) {
      var lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
      var ln = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x6f767c, fog: true })); ln.name = 'まわりの土地(鉄塔と電線)'; ground.add(ln);
    }
    CH.mawariInfo = { ie: nIe, tanbo: nTa, sankaku: (B.p.length + Bw.p.length) / 9, sen: lines.length / 6, ki: ki.length, ms: Math.round(performance.now() - t0) };
  };
  CH.makeKageJimen = function (K) {
    var F = K['細かい所'], st = K['細かさ'] || 4, gr = K['外へのびる割合'] || 1.08, mx = K['いちばんあらい'] || 40, sage = K['下げる'] || 0.5;
    var xs = axisList(-1400, 480, F.x[0], F.x[1], st, gr, mx), zs = axisList(-1400, 1400, F.z[0], F.z[1], st, gr, mx);
    var nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), hs = new Float32Array(nx * nz), i, j, k = 0;
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) { var h = CH.H(xs[i], zs[j]); hs[j * nx + i] = h; pos[k++] = xs[i]; pos[k++] = h - sage; pos[k++] = zs[j]; }
    var idx = [];
    for (j = 0; j < nz - 1; j++) for (i = 0; i < nx - 1; i++) { var a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; if (hs[a] < 1 && hs[b] < 1 && hs[c] < 1 && hs[d] < 1) continue; idx.push(a, c, b, b, c, d); }
    var pa = new THREE.BufferAttribute(pos, 3), grp = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), G2 = {};
    grp.name = '影だけの地面';
    for (var t = 0; t < idx.length; t += 3) { var v0 = idx[t], key = Math.floor(pos[v0 * 3] / 512) + ',' + Math.floor(pos[v0 * 3 + 2] / 512); (G2[key] || (G2[key] = [])).push(idx[t], idx[t + 1], idx[t + 2]); }
    Object.keys(G2).forEach(function (key) {
      var L = G2[key], g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setIndex(L);
      var bx = new THREE.Box3(), v = new THREE.Vector3(); for (var q = 0; q < L.length; q++) { v.fromBufferAttribute(pa, L[q]); bx.expandByPoint(v); }
      g.boundingBox = bx; g.boundingSphere = bx.getBoundingSphere(new THREE.Sphere());
      var me = new THREE.Mesh(g, mat); me.castShadow = true; me.receiveShadow = false; me.name = '影だけの地面 ' + key;
      me.layers.set(1);
      grp.add(me);
    });
    return grp;
  };
  CH.makeSea = function (U) {
    var mat = new THREE.ShaderMaterial({
      uniforms: U,
      vertexShader: ['#include <common>', '#include <logdepthbuf_pars_vertex>', 'varying vec3 vW;',
        'void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;', '#include <logdepthbuf_vertex>', '}'].join('\n'),
      fragmentShader: ['#include <common>', '#include <logdepthbuf_pars_fragment>',
        'uniform vec3 cNear; uniform vec3 cFar; uniform vec3 cHor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float glit; uniform vec3 fogC; uniform float fogD; uniform float kawa; uniform vec2 camFw; uniform float mokei;',
        'varying vec3 vW;',
        'float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }',
        'float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f); return mix(mix(hs(i),hs(i+vec2(1,0)),u.x), mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),u.x), u.y); }',
        'void main(){', '  #include <logdepthbuf_fragment>',
        '  vec3 d = cameraPosition - vW; float dist = length(d); vec3 V = d / dist;',
        '  vec2 fw = camFw; vec2 rt = vec2(fw.y, -fw.x); float a = dot(vW.xz, rt), b = dot(vW.xz, fw);',
        '  float n1 = vn(vec2(a * 0.06, b * 0.7) + 3.1); float n2 = vn(vec2(a * 0.012, b * 0.09));',
        '  vec3 col = mix(cNear, cFar, smoothstep(30.0, 2600.0, dist)); col *= 0.94 + 0.12 * n2;',
        '  float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0); col = mix(col, cHor, fres * 0.75);',
        '  vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0)); float s = max(dot(R, sunDir), 0.0);',
        '  float streak = smoothstep(0.62, 0.9, n1) * (1.0 - smoothstep(150.0, 1200.0, dist));',
        '  col += sunCol * (pow(s, 600.0) * 1.6 + pow(s, 40.0) * 0.45 * streak + pow(s, 6.0) * 0.10) * glit;',
        '  col += vec3(1.0) * streak * 0.06 * (1.0 - smoothstep(20.0, 400.0, dist)) * glit;',
        '  if (mokei > 0.5) col = mix(vec3(0.66,0.76,0.80), col, 0.15);',
        '  float f = 1.0 - exp(-fogD * fogD * dist * dist); gl_FragColor = vec4(mix(col, fogC, f), 1.0);', '  #include <colorspace_fragment>', '}'].join('\n')
    });
    var g = new THREE.PlaneGeometry(60000, 60000, 1, 1); g.rotateX(-Math.PI / 2);
    var me = new THREE.Mesh(g, mat); me.position.y = 0; me.name = '海';
    return me;
  };
  CH.obi = function (pts, w, dy, flatY, step) {
    step = step || 2;
    var P = [], i, j;
    for (i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / step));
      for (j = 0; j < n; j++) P.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]);
    }
    P.push(pts[pts.length - 1]);
    var pos = [], uv = [], idx = [], acc = 0;
    for (i = 0; i < P.length; i++) {
      var p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(P.length - 1, i + 1)], dx = p1[0] - p0[0], dz = p1[1] - p0[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l;
      if (i > 0) acc += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      for (var s = -1; s <= 1; s += 2) {
        var x = P[i][0] + nx * w / 2 * s, z = P[i][1] + nz * w / 2 * s;
        pos.push(x, flatY != null ? flatY : Math.max(CH.H(x, z), CH.H(P[i][0], P[i][1])) + dy, z); uv.push(s < 0 ? 0 : 1, acc);
      }
      if (i > 0) { var q = (i - 1) * 2; idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    var nr = g.attributes.normal; if (nr.getY(0) < 0) { g.setIndex(idx.map(function (v, k) { return k % 3 === 1 ? idx[k + 1] : k % 3 === 2 ? idx[k - 1] : v; })); g.computeVertexNormals(); }
    return g;
  };
})();
