(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  (function () {
    var S = HZ.S, B = S && S.basho && S.basho.minato, M = S && S.moji && S.moji['字'];
    if (!B || !M || !B['字']) return;
    Object.keys(B['字']).forEach(function (k) { if (k.charAt(0) !== '_' && !M[k]) M[k] = B['字'][k]; });
  })();
  function geoP(p) {
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals();
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); return g;
  }
  function mergeG(list) {
    var p = [], n = [];
    list.forEach(function (g) { var a = g.attributes.position.array, b = g.attributes.normal.array; for (var i = 0; i < a.length; i++) { p.push(a[i]); n.push(b[i]); } });
    var o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    o.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); return o;
  }
  var G = {};
  G.tetra = (function () {
    var dirs = [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]], parts = [];
    dirs.forEach(function (d) {
      var c = new THREE.CylinderGeometry(0.2, 0.37, 1.0, 6).toNonIndexed(); c.translate(0, 0.5, 0);
      c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), new V3(d[0], d[1], d[2])));
      parts.push(c);
    });
    return mergeG(parts);
  })();
  G.tetraC = (function () {
    var dirs = [[0, 1, 0], [0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816]], parts = [];
    dirs.forEach(function (d) {
      var c = new THREE.CylinderGeometry(0.2, 0.37, 1.0, 3).toNonIndexed(); c.translate(0, 0.5, 0);
      c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), new V3(d[0], d[1], d[2])));
      parts.push(c);
    });
    return mergeG(parts);
  })();
  G.fune = (function () {
    var N = 16, st = [], i;
    for (i = 0; i <= N; i++) {
      var t = -0.5 + i / N;
      var f = t <= 0.1 ? 1 : Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.1) / 0.4, 2)));
      var fs = t < -0.42 ? 0.93 + 0.07 * (t + 0.5) / 0.08 : 1;
      var yd = 1.0 + (t > 0.0 ? 0.2 * Math.pow(t / 0.5, 2) : 0);
      var yk = t > 0.2 ? 0.62 * Math.pow((t - 0.2) / 0.3, 2) : 0;
      var yc = Math.min(yd - 0.2, 0.42 + (t > 0.15 ? 0.3 * Math.pow((t - 0.15) / 0.35, 1.6) : 0));
      st.push({ x: t, bw: 0.5 * f * fs, bc: 0.33 * f * fs, yk: yk, yc: yc, ys: yd - 0.13, yd: yd, yk2: Math.max(yk, yd - 0.3) });
    }
    function band(lo, up, wl, wu) {
      var p = [];
      for (var i = 0; i < N; i++) {
        var a = st[i], b = st[i + 1];
        [1, -1].forEach(function (s) {
          var La = [a.x, a[lo], s * (wl ? a[wl] : 0)], Lb = [b.x, b[lo], s * (wl ? b[wl] : 0)], Ua = [a.x, a[up], s * a[wu]], Ub = [b.x, b[up], s * b[wu]];
          if (s > 0) p.push.apply(p, La.concat(Lb, Ub, La, Ub, Ua)); else p.push.apply(p, La.concat(Ub, Lb, La, Ua, Ub));
        });
      }
      return p;
    }
    var soko = band('yk', 'yc', null, 'bc');
    var gen = band('yc', 'ys', 'bc', 'bw');
    var obi = band('ys', 'yd', 'bw', 'bw');
    var s0 = st[0], x0 = s0.x;
    soko.push(x0, s0.yk, 0, x0, s0.yc, s0.bc, x0, s0.yc, -s0.bc);
    gen.push(x0, s0.yc, s0.bc, x0, s0.ys, s0.bw, x0, s0.ys, -s0.bw, x0, s0.yc, s0.bc, x0, s0.ys, -s0.bw, x0, s0.yc, -s0.bc);
    obi.push(x0, s0.ys, s0.bw, x0, s0.yd, s0.bw, x0, s0.yd, -s0.bw, x0, s0.ys, s0.bw, x0, s0.yd, -s0.bw, x0, s0.ys, -s0.bw);
    var kan = [], uchi = [];
    for (i = 0; i < N; i++) {
      var a = st[i], b = st[i + 1], ia = Math.max(0, a.bw - 0.06), ib = Math.max(0, b.bw - 0.06), ka = a.yd - 0.3, kb = b.yd - 0.3;
      kan.push(a.x, ka, -ia, a.x, ka, ia, b.x, kb, ib, a.x, ka, -ia, b.x, kb, ib, b.x, kb, -ib);
      [1, -1].forEach(function (s) {
        var Pa = [a.x, ka, s * ia], Pb = [b.x, kb, s * ib], Qa = [a.x, a.yd, s * ia], Qb = [b.x, b.yd, s * ib], Ra = [a.x, a.yd, s * a.bw], Rb = [b.x, b.yd, s * b.bw];
        if (s > 0) { uchi.push.apply(uchi, Pa.concat(Qb, Pb, Pa, Qa, Qb)); uchi.push.apply(uchi, Qa.concat(Rb, Qb, Qa, Ra, Rb)); }
        else { uchi.push.apply(uchi, Pa.concat(Pb, Qb, Pa, Qb, Qa)); uchi.push.apply(uchi, Qa.concat(Qb, Rb, Qa, Rb, Ra)); }
      });
    }
    return { soko: geoP(soko), gen: geoP(gen), obi: geoP(obi), kan: geoP(kan), uchi: geoP(uchi), st: st };
  })();
  function funeHaba(t) { return t <= 0.1 ? 0.5 : 0.5 * Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.1) / 0.4, 2))); }
  function sen(P, step, f) {
    var d0 = 0;
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.01) continue;
      var dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, n = Math.max(1, Math.round(L / step));
      for (var k = 0; k < n; k++) f(a[0] + dx * L * (k + 0.5) / n, a[1] + dz * L * (k + 0.5) / n, dx, dz, d0 + L * (k + 0.5) / n, L / n);
      d0 += L;
    }
  }
  function saiM() { var h = window.HZ && window.HZ.hinshitsu; return (h && h.dan && h.dan['細部']) | 0; }
  function aida(d, list) { if (!list) return false; for (var i = 0; i < list.length; i++) if (d >= list[i][0] && d <= list[i][1]) return true; return false; }
  function rotY(dx, dz) { return Math.atan2(-dz, dx); }
  var IRO = {
    shio: '#6f7768', shio2: '#9a9c8a', ishi: '#cfc8b8', fuchi: '#dad6cc', kuro: '#2c2f33', kiiro: '#e8c33a', sabi: '#8a4b2b', sabi2: '#b0602e',
    tetra: '#c6c1b4', tetraNure: '#8f9289', kabe: '#eeece4', konkuri: '#c9c5bb', aoBako: '#5f84a8', kiBako: '#d9bf6a', happou: '#f1f1ec',
    ami: '#3f7a5a', ami2: '#3a5f9a', bui: '#e8742a', buiShiro: '#f2f0ea', drum: '#55759c', fuku: '#cfd6da', mado: '#6f87a0', madoKurai: '#4d5c6c',
    sutenresu: '#c9d0d4', douban: '#7a5a34', taiyou: '#2a3d66'
  };
  function ganpeki(ctx, row, A) {
    var P = row['線'], O = row['外'], top = row['天端'] != null ? row['天端'] : 2.6, R = BU.rnd(row), RS = BU.rnd({ id: (row.id || 'g') + '_sai' });
    var ox = O[0], oz = O[1];
    sen(P, 6, function (x, z, dx, dz, d, L) {
      var W = ctx.waku(x + ox * 0.03, 0, z + oz * 0.03, rotY(dx, dz));
      if (aida(d, row['石積み'])) {
        W.box(0, -0.5, 0, L + 0.02, top + 0.45, 0.07, HZ.yuragi(IRO.ishi, R(), 0.05), { kind: 1, moyou: '石垣' });
        W.box(0, -0.5, 0.005, L + 0.03, 1.25, 0.07, HZ.yuragi('#6c7262', R(), 0.05), { kind: 1, moyou: '石垣' });
        return;
      }
      W.box(0, -0.5, 0, L + 0.02, 1.4, 0.06, HZ.yuragi(IRO.shio, R(), 0.04), { kind: 1 });
      W.box(0, 0.9, 0, L + 0.02, 0.32, 0.055, HZ.yuragi(IRO.shio2, R(), 0.04), { kind: 1 });
    });
    sen(P, 6, function (x, z, dx, dz, d, L) {
      if (aida(d, row['石積み'])) return;
      var W = ctx.waku(x + ox * 0.045, 0, z + oz * 0.045, rotY(dx, dz)), fy = 1.22;
      W.box(0, fy, 0, L + 0.02, top - fy + 0.02, 0.08, HZ.yuragi('#b9b6ac', R(), 0.04), { kind: 1, moyou: 'コンクリート' });
      W.box(-L / 2, fy, 0.005, 0.05, top - fy + 0.02, 0.09, '#9c998f', { kind: 1 });
    });
    if (row['ふち']) sen(P, 8, function (x, z, dx, dz, d, L) {
      if (aida(d, row['空ける'])) return;
      var W = ctx.waku(x - ox * 0.22, top, z - oz * 0.22, rotY(dx, dz)); W.box(0, 0, 0, L + 0.02, 0.1, 0.45, IRO.fuchi, { kind: 2, moyou: 'コンクリート' });
    });
    var kk = row['係船柱'];
    if (kk) sen(P, kk, function (x, z, dx, dz, d) {
      if (aida(d, row['空ける'])) return;
      var W = ctx.waku(x - ox * 0.45, top + (row['ふち'] ? 0.1 : 0), z - oz * 0.45, 0);
      W.geo(T.cyl8, 0, 0, 0, 0.28, 0.32, 0.28, '#34383c', { kind: 8 });
      W.geo(T.cyl8, 0.02, 0.3, 0, 0.4, 0.08, 0.4, '#3b4044', { kind: 8 });
      W.geo(T.cyl8, 0, 0, 0, 0.34, 0.05, 0.34, IRO.sabi, { kind: 8 });
      if (A && saiM() >= 1) {
        for (var bk = 0; bk < 4; bk++) { var ba = bk * Math.PI / 2 + 0.4; W.box(Math.cos(ba) * 0.155 - 0.015, 0.05, Math.sin(ba) * 0.155 - 0.015, 0.03, 0.025, 0.03, '#4a4f55', { kind: 8 }); }
        W.geo(T.cyl8, 0, 0.27, 0, 0.3, 0.03, 0.3, '#6f4a34', { kind: 8 });
        if (RS() < 0.4) { var pr = null; for (var rk = 0; rk <= 8; rk++) { var ra = rk / 8 * Math.PI * 2, rp = W.pt(Math.cos(ra) * 0.23, 0.2 + (rk % 2) * 0.02, Math.sin(ra) * 0.23); if (pr) ctx.bou(pr, rp, 0.03, '#b9a07a', { kind: 8 }); pr = rp; } }
      }
    });
    if (row['車止め']) sen(P, 6.4, function (x, z, dx, dz, d) {
      if (aida(d, row['空ける']) || aida(d, row['車止めなし'])) return;
      if (kk && Math.abs(((d + kk / 2) % kk) - kk / 2) < 1.4) return;
      var W = ctx.waku(x - ox * 0.35, top + 0.1, z - oz * 0.35, rotY(dx, dz));
      for (var s = 0; s < 4; s++) W.box(-0.6 + s * 0.4, 0, 0, 0.4, 0.22, 0.28, s % 2 ? IRO.kuro : IRO.kiiro, { kind: 8 });
    });
    if (row['はしご']) sen(P, row['はしご'], function (x, z, dx, dz, d) {
      if (aida(d, row['空ける'])) return;
      var px = x + ox * 0.12, pz = z + oz * 0.12;
      [-0.22, 0.22].forEach(function (s) { ctx.bou(new V3(px + dx * s, -0.8, pz + dz * s), new V3(px + dx * s, top + 0.5, pz + dz * s), 0.06, '#c9b23a', { kind: 8 }); });
      if (A) for (var h = -0.4; h < top; h += 0.3) ctx.bou(new V3(px - dx * 0.22, h, pz - dz * 0.22), new V3(px + dx * 0.22, h, pz + dz * 0.22), 0.04, '#b9a336', { kind: 8 });
    });
    var bg = row['防舷材'];
    if (bg) sen(P, bg, function (x, z, dx, dz, d) {
      if (aida(d, row['空ける'])) return;
      var hy = top - 0.75 - R() * 0.3, px = x + ox * 0.16, pz = z + oz * 0.16;
      var W = ctx.waku(px, hy, pz, rotY(ox, oz));
      W.geo(T.cyl16, 0.07, 0, 0, 0.26, 0.82, 0.82, '#26282b', { kind: 8, rz: Math.PI / 2 });
      if (A) { W.geo(T.cyl16, 0.1, 0, 0, 0.27, 0.38, 0.38, '#3a3c3f', { kind: 8, rz: Math.PI / 2 }); ctx.bou(new V3(px, hy + 0.4, pz), new V3(px - ox * 0.12, top, pz - oz * 0.12), 0.04, '#5a5048', { kind: 8 }); }
    });
  }
  BU.touroku('港の岸壁', {
    setsumei: '岸壁・防波堤のふち(線)。潮の帯・ふち石・係船柱・車止め・はしご・古タイヤ・古い石積み',
    B: function (ctx, row) { ganpeki(ctx, row, false); },
    A: function (ctx, row) { ganpeki(ctx, row, true); }
  });
  BU.touroku('港のテトラポッド', {
    setsumei: '防波堤の外のテトラポッド。"線"・"外"(海の方)・"列"(既定 3)・"大きさ"(脚の長さ 既定 1.5)',
    B: function (ctx, row) { tetra(ctx, row, G.tetra); },
    C: function (ctx, row) { tetra(ctx, row, G.tetraC); }
  });
  function tetra(ctx, row, geo) {
    {
      var R = BU.rnd(row), O = row['外'], n = row['列'] || 3, s = row['大きさ'] || 1.5, step = s * 1.45;
      sen(row['線'], step, function (x, z, dx, dz) {
        for (var r = 0; r < n; r++) {
          var off = (r + 0.6) * s * 1.25 + (R() - 0.5) * 0.5, sl = (R() - 0.5) * step * 0.6 + (r % 2 ? step * 0.5 : 0);
          var y = 1.3 - r * 0.85 + (R() - 0.5) * 0.45, px = x + O[0] * off + dx * sl, pz = z + O[1] * off + dz * sl;
          var m = new THREE.Matrix4().compose(new V3(px, y, pz), new THREE.Quaternion().setFromEuler(new THREE.Euler(R() * 6.28, R() * 6.28, R() * 6.28)), new V3(s, s, s));
          ctx.mati(m, geo, HZ.yuragi(y < 0.6 ? IRO.tetraNure : IRO.tetra, R(), 0.05), { kind: 1 });
        }
      });
    }
  }
  function kanban(ctx, x, y, z, rot, id, w, v, hashira) {
    var W = ctx.waku(x, y, z, rot), h = w / ctx.mojiTate(id);
    if (hashira === 2) [-w / 2 + 0.1, w / 2 - 0.1].forEach(function (u) { W.box(u, 0, -0.04, 0.06, v + h, 0.06, '#8d969c', { kind: 8 }); });
    else if (hashira) W.box(0, 0, -0.04, 0.07, v + h * 0.5, 0.07, '#8d969c', { kind: 8 });
    W.box(0, v - 0.03, -0.01, w + 0.06, h + 0.06, 0.03, '#e9e9e4', { kind: 8 });
    if (saiM() >= 1) {
      W.box(0, v - 0.035, -0.015, w + 0.08, 0.018, 0.034, '#9aa0a4', { kind: 8 }); W.box(0, v + h + 0.017, -0.015, w + 0.08, 0.018, 0.034, '#9aa0a4', { kind: 8 });
      [[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(function (q) { W.box(q[0] * (w / 2 + 0.015) - 0.01, v + 0.03 + q[1] * (h - 0.08), 0.015, 0.02, 0.02, 0.012, '#6a7176', { kind: 8 }); });
      W.box(-w / 2 + 0.1, v - 0.09, -0.012, 0.03, 0.07, 0.006, '#b57a52', { kind: 8 });
    }
    ctx.moji(id, w, W.mat(0, v + h / 2, 0.012, 1, 1, 1));
  }
  BU.touroku('港の看板', {
    setsumei: '港の決まりの看板。"字"・"はば"・"下"(板の下の高さ)・"柱"(0〜2)・"向き"(字の面の向き)',
    B: function (ctx, row) { kanban(ctx, row.x, BU.jimen(row, row.x, row.z), row.z, BU.muki(row['向き']), row['字'], row['はば'] || 1.2, row['下'] != null ? row['下'] : 1.0, row['柱'] != null ? row['柱'] : 2); },
    atari: function (row, AT) { if (row['柱']) { var y = BU.jimen(row, row.x, row.z); AT.hashira(row.x, row.z, 0.1, y, y + 2); } }
  });
  BU.touroku('港の街灯', {
    setsumei: '岸壁の古い街灯(高さ 7・オレンジの灯り)。"向き" = 灯りの出る方',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), H = row['高さ'] || 7;
      W.geo(T.cyl8, 0, 0, 0, 0.42, 0.5, 0.42, '#b9b4a8', { kind: 1 });
      W.geo(T.cyl8, 0, 0.5, 0, 0.17, H - 0.5, 0.17, '#7d8a8c', { kind: 8 });
      if (saiM() >= 1) {
        W.geo(T.cyl8, 0, 0.5, 0, 0.36, 0.04, 0.36, '#8a8f8e', { kind: 8 });
        for (var bk = 0; bk < 4; bk++) { var ba = bk * Math.PI / 2 + 0.4; W.box(Math.cos(ba) * 0.15 - 0.018, 0.54, Math.sin(ba) * 0.15 - 0.018, 0.036, 0.03, 0.036, '#4a4f55', { kind: 8 }); }
        W.box(-0.06, 1.0, 0.15, 0.12, 0.28, 0.025, '#6f7c7e', { kind: 8 });
        W.geo(T.cyl8, 0, 0.54, 0, 0.185, 0.22, 0.185, '#7a5a42', { kind: 8 });
      }
      W.box(0, H - 0.1, 0.5, 0.1, 0.1, 1.1, '#7d8a8c', { kind: 8 });
      W.box(0, H - 0.25, 1.05, 0.38, 0.22, 0.62, '#8c999b', { kind: 8 });
      W.box(0, H - 0.29, 1.05, 0.3, 0.05, 0.5, '#ffd9a0', { kind: 9, kumi: 3 });
      ctx.glow(W.pt(0, H - 0.4, 1.05), 2.2, '#ffb466', 3);
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.hashira(row.x, row.z, 0.18, y, y + (row['高さ'] || 7)); }
  });
  function bench(ctx, x, y, z, rot, o) {
    o = o || {};
    var W = ctx.waku(x, y, z, rot), L = o.naga || 1.8, sh = o.takasa != null ? o.takasa : 0.37, st = sh - 0.035, tetsu = '#3d454c';
    var furui = '#94704f', atarashii = '#d8ab70';
    var ashi = L > 2.0 ? [-L / 2 + 0.12, 0, L / 2 - 0.12] : [-L / 2 + 0.12, L / 2 - 0.12];
    ashi.forEach(function (u) {
      W.box(u, 0, 0.16, 0.05, st, 0.05, tetsu, { kind: 8 });
      W.box(u, 0, -0.2, 0.05, sh + 0.4, 0.05, tetsu, { kind: 8 });
      W.box(u, st - 0.04, -0.02, 0.05, 0.04, 0.42, tetsu, { kind: 8 });
      W.box(u, 0.06, -0.02, 0.05, 0.03, 0.4, tetsu, { kind: 8 });
    });
    function iro(k) { return k === o.atarashii ? atarashii : HZ.yuragi(furui, k * 0.3, 0.05); }
    for (var k = 0; k < 3; k++) W.box(0, st, 0.14 - k * 0.14, L, 0.035, 0.12, iro(k), { kind: 8 });
    for (var b = 0; b < 2; b++) W.box(0, sh + 0.1 + b * 0.16, -0.235, L, 0.11, 0.035, iro(3 + b), { kind: 8 });
    if (saiM() >= 1) {
      ashi.forEach(function (u) {
        [0.2, -0.06].forEach(function (zz) { W.box(u - 0.012, st + 0.035, zz - 0.012, 0.024, 0.008, 0.024, '#2f353a', { kind: 8 }); });
        W.box(u - 0.015, 0, 0.13, 0.08, 0.012, 0.07, '#2f353a', { kind: 8 }); W.box(u - 0.015, 0, -0.23, 0.08, 0.012, 0.07, '#2f353a', { kind: 8 });
      });
    }
  }
  BU.touroku('港の手すり', {
    setsumei: '岸壁の転落どめの手すり(高さ 1.1・柱 2m ごと・横の棒3本)。縦の格子より静か(芝居場)。"はげ": [[から, まで], …](線の始まりからの長さ)= ペンキのはげ(いつもの場所のしるし)',
    B: function (ctx, row) {
      var h = row['高さ'] || 1.1, y = row['地面'], col = row['色'] || '#6f8a80';
      var HAGE = [[0.12, 0.3, '#c9bca2'], [0.36, 0.42, '#9c5f3c'], [0.55, 0.74, '#cbbfa6'], [0.8, 0.86, '#a8694a']];
      sen(row['線'], 2.0, function (x, z, dx, dz, d, L) {
        var x0 = x - dx * L / 2, z0 = z - dz * L / 2, x1 = x + dx * L / 2, z1 = z + dz * L / 2;
        ctx.bou(new V3(x0, y, z0), new V3(x0, y + h, z0), 0.07, col, { kind: 8 });
        [h, h * 0.62, h * 0.24].forEach(function (hh, i) { ctx.bou(new V3(x0, y + hh, z0), new V3(x1, y + hh, z1), i ? 0.04 : 0.06, i ? '#7d968c' : col, { kind: 8 }); });
        if (saiM() >= 1) {
          ctx.bou(new V3(x0, y, z0), new V3(x0, y + 0.025, z0), 0.1, '#5f7a70', { kind: 8 });
          ctx.bou(new V3(x0, y + h, z0), new V3(x0, y + h + 0.03, z0), 0.082, '#5f7a70', { kind: 8 });
          ctx.bou(new V3(x0, y + 0.025, z0), new V3(x0, y + 0.12, z0), 0.074, '#8a6a58', { kind: 8 });
        }
        if (aida(d, row['はげ'])) {
          var j = Math.round(d) % 2;
          HAGE.forEach(function (q, i) {
            if ((i + j) % 3 === 2) return;
            var a0 = q[0], a1 = q[1];
            ctx.bou(new V3(x0 + (x1 - x0) * a0, y + h, z0 + (z1 - z0) * a0), new V3(x0 + (x1 - x0) * a1, y + h, z0 + (z1 - z0) * a1), 0.066, q[2], { kind: 8 });
          });
          ctx.bou(new V3(x0, y + h * (0.45 + 0.1 * j), z0), new V3(x0, y + h * (0.55 + 0.1 * j), z0), 0.076, j ? '#c9bca2' : '#9c5f3c', { kind: 8 });
        }
      });
      var P = row['線'], e = P[P.length - 1]; ctx.bou(new V3(e[0], y, e[1]), new V3(e[0], y + h, e[1]), 0.07, col, { kind: 8 });
    },
    atari: function (row, AT) { var h = row['高さ'] || 1.1, y = row['地面']; AT.sen(row['線'], 0.1, function () { return y - 0.2; }, function () { return y + h; }); }
  });
  BU.touroku('港の広場', {
    setsumei: '4人が集まる所(問2 A)。コの字のベンチ(長1+短2)・街灯1・水飲み場・看板。白い灯台を正面に見る',
    B: function (ctx, row) {
      var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], y = row['地面'], cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, W = ctx.waku(cx, y, cz, 0);
      var L = x1 - x0, D = z1 - z0;
      W.box(0, 0, 0, L, 0.05, D, '#d8d0bf', { kind: 2, moyou: 'モルタル' });
      W.box(0, 0, -D / 2 + 0.2, L, 0.08, 0.4, '#bdb4a2', { kind: 2 }); W.box(0, 0, D / 2 - 0.2, L, 0.08, 0.4, '#bdb4a2', { kind: 2 });
      W.box(-L / 2 + 0.2, 0, 0, 0.4, 0.08, D - 0.8, '#bdb4a2', { kind: 2 });
      W.box(2, 0, (row['帯'] || 0) - cz, L - 4, 0.055, 1.6, '#cdc4b2', { kind: 2, moyou: '石畳' });
      (row['光のたまり'] || []).forEach(function (q) {
        var Wl = ctx.waku(q[0], y + 0.05, q[1], 0);
        Wl.geo(T.cyl24, 0, 0.012, 0, q[2] * 2, 0.004, q[2] * 2, '#d8d0bf', { kind: 2, mat: 'usui', kumi: q[3] || 3, tane: 0 });
        Wl.geo(T.cyl24, 0, 0.02, 0, q[2] * 1.5, 0.004, q[2] * 1.5, '#d9d1c0', { kind: 2, mat: 'usui', kumi: q[3] || 3, tane: 0 });
        Wl.geo(T.cyl24, 0, 0.028, 0, q[2] * 1.05, 0.004, q[2] * 1.05, '#dbd3c2', { kind: 2, mat: 'usui', kumi: q[3] || 3, tane: 0 });
      });
      (row['ムラ'] || []).forEach(function (q, i) {
        var Wp = ctx.waku(q[0], y + 0.05, q[1], q[5] || 0);
        Wp.geo(T.cyl24, 0, 0.004, 0, q[2] * 2.5, 0.004, q[3] * 2.5, HZ.yuragi(q[4], i * 0.3, 0.02), { kind: 2, mat: 'usui', tane: 0 });
        if (saiM() < 1) Wp.geo(T.cyl24, 0, 0.008, 0, q[2] * 1.6, 0.004, q[3] * 1.6, HZ.yuragi(q[4], i * 0.3 + 0.1, 0.02), { kind: 2, mat: 'usui', tane: 0 });
      });
      (row['つぎはぎ'] || []).forEach(function (q, i) {
        var Wp = ctx.waku(q[0], y + 0.05, q[1], q[5] || 0);
        Wp.box(0, 0.006, 0, q[2], 0.004, q[3], HZ.yuragi(q[4], i * 0.5, 0.02), { kind: 2, moyou: 'モルタル' });
        Wp.box(0, 0.006, -q[3] / 2, q[2], 0.005, 0.04, '#b9b09b', { kind: 2 });
        Wp.box(0, 0.006, q[3] / 2, q[2], 0.005, 0.04, '#b9b09b', { kind: 2 });
      });
      (row['目地'] || []).forEach(function (xj) {
        W.box(xj - cx, 0.054, 0, 0.07, 0.004, D - 0.8, '#aea590', { kind: 2 });
      });
      (row['目地z'] || []).forEach(function (zj) {
        W.box(0, 0.054, zj - cz, L - 0.8, 0.004, 0.07, '#aea590', { kind: 2 });
      });
      (row['マンホール'] || []).forEach(function (q) {
        var Wm2 = ctx.waku(q[0], y + 0.05, q[1], 0);
        Wm2.geo(T.cyl16, 0, 0.006, 0, 0.78, 0.01, 0.78, '#8a8579', { kind: 2 });
        Wm2.geo(T.cyl16, 0, 0.012, 0, 0.62, 0.01, 0.62, '#6e6a62', { kind: 2 });
        Wm2.box(0, 0.018, 0, 0.5, 0.004, 0.05, '#8a8579', { kind: 2 });
      });
      (row['ごみ箱'] || []).forEach(function (q) {
        var Wg2 = ctx.waku(q[0], y + 0.05, q[1], 0);
        Wg2.geo(T.cyl8, 0, 0, 0, 0.5, 0.85, 0.5, '#58706a', { kind: 8 });
        Wg2.geo(T.cyl8, 0, 0.85, 0, 0.56, 0.07, 0.56, '#3f4f4a', { kind: 8 });
        if (saiM() >= 1) { Wg2.geo(T.cyl8, 0, 0.3, 0, 0.53, 0.04, 0.53, '#3f4f4a', { kind: 8 }); Wg2.geo(T.cyl8, 0, 0.6, 0, 0.53, 0.04, 0.53, '#3f4f4a', { kind: 8 }); Wg2.box(-0.09, 0.92, -0.04, 0.18, 0.025, 0.08, '#2f3a36', { kind: 8 }); }
      });
      (row['鉢'] || []).forEach(function (q, i) {
        var Wb = ctx.waku(q[0], y + 0.05, q[1], 0);
        Wb.geo(T.cyl8, 0, 0, 0, 0.55, 0.45, 0.55, '#a8643f', { kind: 8 });
        if (saiM() >= 1) { Wb.geo(T.cyl8, 0, 0.43, 0, 0.6, 0.05, 0.6, '#b5704a', { kind: 8 }); Wb.geo(T.cyl8, 0, -0.005, 0, 0.62, 0.025, 0.62, '#8a5236', { kind: 8 }); Wb.geo(T.cyl8, 0, 0.455, 0, 0.5, 0.012, 0.5, '#5a4630', { kind: 8 }); }
        Wb.geo(T.ball, 0, 0.4, 0, 0.7, 0.5, 0.7, HZ.yuragi('#6a9752', i * 0.3, 0.06), { kind: 7 });
        Wb.geo(T.ball, 0.12, 0.62, 0.05, 0.24, 0.2, 0.24, i % 2 ? '#e8c04a' : '#e07a8a', { kind: 7 });
      });
      if (saiM() >= 1) {
        var RP = BU.rnd({ id: (row.id || 'hiroba') + '_sai' }), Rr = function (a0, a1) { return a0 + (a1 - a0) * RP(); };
        W.box(0.2, 0.0495, 0, L - 0.4, 0.0025, D - 0.8, '#d6cdb9', { kind: 2, moyou: '石畳' });
        function dori(x, z, r, c, k) {
          var Ws = ctx.waku(x, y + 0.05, z, Rr(0, 3.14));
          Ws.geo(T.cyl24, 0, 0.0028, 0, r * 2.4, 0.002, r * 1.5, HZ.yuragi(c, k * 0.3, 0.02), { kind: 2, mat: 'usui', tane: 0 });
          Ws.geo(T.cyl24, 0, 0.0034, 0, r * 1.4, 0.002, r * 0.85, HZ.yuragi(c, k * 0.3 + 0.1, 0.02), { kind: 2, mat: 'usui', tane: 0 });
        }
        for (var si = 0; si < 14; si++) dori(Rr(x0 + 1.5, x1 - 1.0), Rr(z0 + 1.5, z1 - 1.5), Rr(0.5, 1.3), si % 3 ? '#cdbfa4' : '#c4b79f', si);
        (row['ベンチ'] || []).forEach(function (q, si) { dori(q[0] + 0.4 * Math.cos((q[2] != null ? q[2] : 90) * Math.PI / 180), q[1] - 0.4 * Math.sin((q[2] != null ? q[2] : 90) * Math.PI / 180), 0.6, '#c1b49a', si + 20); });
        (row['ごみ箱'] || []).forEach(function (q, si) { dori(q[0], q[1], 0.5, '#b3a690', si + 30); });
        (row['水飲み場'] ? [row['水飲み場']] : []).forEach(function (q, si) { dori(q[0] + 0.35, q[1], 0.45, '#bdb7a8', si + 40); });
        (row['つぎはぎ'] || []).forEach(function (q, i) {
          var Wp = ctx.waku(q[0], y + 0.05, q[1], q[5] || 0);
          Wp.box(0, 0.0102, 0, q[2] - 0.1, 0.0014, q[3] - 0.1, HZ.yuragi(q[4], i * 0.5 + 0.2, 0.02), { kind: 2, moyou: '石畳' });
        });
        [[-L / 2 + 1.5, -L / 6 - 1.0], [-L / 6 + 1.0, L / 6 - 1.0], [L / 6 + 1.0, L / 2 - 1.5]].forEach(function (xr) {
          W.box(Rr(xr[0], xr[1]), 0.0515, Rr(-D / 2 + 1.5, D / 2 - 1.5), Rr(0.4, 0.7), 0.0015, 0.008, '#8a8170', { kind: 2, rot: Rr(0, 3.14) });
        });
      }
      (row['ベンチ'] || []).forEach(function (q) { bench(ctx, q[0], y + 0.05, q[1], BU.muki(q[2] != null ? q[2] : 90), { naga: q[3], atarashii: q[4] }); });
      var ga = row['街灯'];
      if (ga) {
        var Wg = ctx.waku(ga[0], y + 0.05, ga[1], 0);
        Wg.geo(T.cyl8, 0, 0, 0, 0.3, 0.35, 0.3, '#46514f', { kind: 8 });
        Wg.geo(T.cyl8, 0, 0.35, 0, 0.13, 3.85, 0.13, '#4c5a58', { kind: 8 });
        if (saiM() >= 1) {
          Wg.geo(T.cyl8, 0, 0.35, 0, 0.24, 0.04, 0.24, '#5a6664', { kind: 8 });
          Wg.geo(T.cyl8, 0, 3.97, 0, 0.3, 0.05, 0.3, '#46514f', { kind: 8 });
          Wg.box(-0.05, 1.0, 0.1, 0.1, 0.24, 0.022, '#3f4a48', { kind: 8 });
        }
        Wg.geo(T.ball, 0, 4.1, 0, 0.56, 0.6, 0.56, '#ffe8bc', { kind: 9, kumi: 3 });
        Wg.geo(T.cone8, 0, 4.36, 0, 0.66, 0.26, 0.66, '#3f4b4a', { kind: 8 });
        ctx.glow(Wg.pt(0, 4.35, 0), 2.6, '#ffcf8a', 3);
        if (row['海抜']) ctx.moji(row['海抜'], 0.42, Wg.mat(0, 1.75, 0.075, 1, 1, 1, -Math.PI / 2));
      }
      var mz = row['水飲み場'];
      if (mz) {
        var Wm = ctx.waku(mz[0], y + 0.05, mz[1], BU.muki(mz[2] || 0));
        Wm.box(0, 0, 0, 0.36, 0.78, 0.36, '#b9b5ab', { kind: 8, moyou: 'コンクリート' });
        Wm.box(0, 0.78, 0.05, 0.5, 0.1, 0.5, '#c9c6be', { kind: 8 });
        Wm.box(0, 0.88, 0.05, 0.36, 0.02, 0.36, '#7f8f98', { kind: 8 });
        Wm.geo(T.cyl8, 0, 0.88, -0.1, 0.05, 0.12, 0.05, '#c9d0d4', { kind: 8 });
        if (saiM() >= 1) { Wm.geo(T.cyl8, 0, 0.88, 0.1, 0.07, 0.015, 0.07, '#4a5258', { kind: 8 }); Wm.box(-0.06, 0.97, -0.13, 0.12, 0.02, 0.025, '#c9d0d4', { kind: 8 }); Wm.box(-0.15, 0, 0.14, 0.3, 0.012, 0.06, '#9a9689', { kind: 8 }); }
      }
      (row['植えこみ'] || []).forEach(function (q, i) {
        var Wu = ctx.waku(q[0], y + 0.05, q[1], 0);
        Wu.box(0, 0, 0, 1.6, 0.45, 1.6, '#b4ad9e', { kind: 8, moyou: 'コンクリート' });
        if (saiM() >= 1) { Wu.box(-0.84, 0.44, -0.84, 1.68, 0.035, 0.1, '#c4bdae', { kind: 8 }); Wu.box(-0.84, 0.44, 0.74, 1.68, 0.035, 0.1, '#c4bdae', { kind: 8 }); Wu.box(-0.84, 0.44, -0.74, 0.1, 0.035, 1.48, '#c4bdae', { kind: 8 }); Wu.box(0.74, 0.44, -0.74, 0.1, 0.035, 1.48, '#c4bdae', { kind: 8 }); Wu.box(-0.2, 0.45, 0.7, 0.4, 0.008, 0.1, '#6a5a44', { kind: 8 }); }
        Wu.geo(T.ball, -0.25, 0.35, 0.1, 1.0, 0.75, 1.0, HZ.yuragi('#5d8a4c', i * 0.4, 0.06), { kind: 7 });
        Wu.geo(T.ball, 0.3, 0.35, -0.2, 0.85, 0.65, 0.85, HZ.yuragi('#6a9752', i * 0.4 + 0.2, 0.06), { kind: 7 });
      });
      var kb = row['救命うきわ'];
      if (kb) {
        var Wk = ctx.waku(kb[0], y + 0.05, kb[1], BU.muki(kb[2] || -90));
        Wk.box(0, 0, -0.05, 0.08, 1.3, 0.08, '#8d969c', { kind: 8 });
        Wk.box(0, 0.9, 0.04, 0.7, 0.8, 0.22, '#d9452b', { kind: 8 });
        Wk.geo(T.cyl16, 0, 1.3, 0.16, 0.56, 0.06, 0.56, '#f4f1e8', { kind: 8, rx: Math.PI / 2 });
        Wk.geo(T.cyl16, 0, 1.3, 0.165, 0.3, 0.07, 0.3, '#d9452b', { kind: 8, rx: Math.PI / 2 });
        if (row['救命うきわの字']) ctx.moji(row['救命うきわの字'], 0.6, Wk.mat(0, 1.01, 0.155, 1, 1, 1));
      }
    },
    atari: function (row, AT) {
      var y = row['地面'], ga = row['街灯'], mz = row['水飲み場'];
      if (ga) AT.hashira(ga[0], ga[1], 0.16, y, y + 4.5);
      if (mz) AT.hashira(mz[0], mz[1], 0.26, y, y + 0.9);
      (row['ベンチ'] || []).forEach(function (q) { AT.kabe(q[0], q[1], BU.muki(q[2] != null ? q[2] : 90), q[3] || 1.8, 0.5, y, y + 0.45); });
      (row['植えこみ'] || []).forEach(function (q) { AT.kabe(q[0], q[1], 0, 1.6, 1.6, y, y + 0.9); });
      (row['ごみ箱'] || []).forEach(function (q) { AT.hashira(q[0], q[1], 0.3, y, y + 0.95); });
    }
  });
  BU.touroku('港の駐輪ラック', {
    setsumei: '港の広場の自転車置き場(低いラック)。"枠"・"間"・"自転車": [[枠, {iro, kago, size}], …]',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z) + 0.05, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), n = row['枠'] || 4, g = row['間'] || 0.75, L = (n - 1) * g + 0.5, gin = '#aeb6ba';
      W.box(0, 0, 0, L, 0.04, 0.1, '#8f979b', { kind: 8 });
      if (saiM() >= 1) {
        for (var bk = 0; bk < n; bk++) W.box((bk - (n - 1) / 2) * g - 0.015, 0.04, 0.035, 0.03, 0.012, 0.03, '#3a4146', { kind: 8 });
        [-L / 2 + 0.03, L / 2 - 0.03].forEach(function (u) { W.box(u - 0.022, 0.04, 0.038, 0.044, 0.03, 0.044, '#7e6252', { kind: 8 }); });
      }
      W.box(0, 0.38, 0.04, L, 0.035, 0.035, gin, { kind: 8 });
      [-L / 2 + 0.03, L / 2 - 0.03].forEach(function (u) { W.box(u, 0, 0.04, 0.04, 0.4, 0.04, gin, { kind: 8 }); });
      for (var k = 0; k < n; k++) {
        var u = (k - (n - 1) / 2) * g;
        [-0.07, 0.07].forEach(function (s) { W.box(u + s, 0.02, 0.06, 0.025, 0.3, 0.025, gin, { kind: 8 }); });
        W.box(u, 0.31, 0.06, 0.16, 0.025, 0.025, gin, { kind: 8 });
      }
      [-L / 2 - 0.12, L / 2 + 0.12].forEach(function (u) { W.box(u, -0.045, 0.85, 0.06, 0.004, 1.7, '#ece7da', { kind: 2 }); });
      var J = HZ.uza && HZ.uza.jitensha;
      if (!J) return;
      (row['自転車'] || []).forEach(function (b) {
        var o = b[1] || {}, s = o.size || 0.88, u = (b[0] - (n - 1) / 2) * g, lz = 0.55 * s + 0.1;
        J(ctx, W, u, lz, Math.PI / 2, o);
        if (saiM() >= 1) {
          var rw = 0.33 * s, hf = 0.55 * s, sg = '#c9ccce';
          [lz - hf, lz + hf].forEach(function (cz) {
            var hub = W.pt(u, rw, cz);
            for (var sk = 0; sk < 3; sk++) { var tt = sk * Math.PI / 3 + 0.3; ctx.bou(W.pt(u, rw + Math.sin(tt) * rw * 0.93, cz + Math.cos(tt) * rw * 0.93), W.pt(u, rw - Math.sin(tt) * rw * 0.93, cz - Math.cos(tt) * rw * 0.93), 0.008, sg, { kind: 8 }); }
            ctx.bou(W.pt(u - 0.035, rw, cz), W.pt(u + 0.035, rw, cz), 0.022, '#9aa0a4', { kind: 8 });
          });
        }
        if (o.doroyoke) {
          var r = 0.33 * s, half = 0.55 * s, f = W.pt(u, 0, lz - 1).sub(W.pt(u, 0, lz)); f.y = 0; f.normalize();
          [-half, half].forEach(function (a) {
            var c0 = W.pt(u, r, lz - a), R = r + 0.045, prev = null;
            for (var k = 0; k <= 6; k++) {
              var t = (0.12 + 0.76 * k / 6) * Math.PI, p = new V3(c0.x + f.x * Math.cos(t) * R, c0.y + Math.sin(t) * R, c0.z + f.z * Math.cos(t) * R);
              if (prev) ctx.bou(prev, p, 0.05, o.doroyoke, { kind: 8 });
              prev = p;
            }
          });
        }
      });
    },
    atari: function (row, AT) {
      var y = BU.jimen(row, row.x, row.z), rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), n = row['枠'] || 4, g = row['間'] || 0.75, L = (n - 1) * g + 0.5;
      AT.kabe(row.x, row.z, rot, L, 0.2, y, y + 0.45);
      (row['自転車'] || []).forEach(function (b) {
        var u = (b[0] - (n - 1) / 2) * g, v = 0.55 * ((b[1] && b[1].size) || 0.88) + 0.1;
        AT.kabe(row.x + u * c + v * s, row.z - u * s + v * c, rot, 0.45, 1.5, y, y + 1.0);
      });
    }
  });
  function gyokyou(ctx, row, A) {
    var y = row['地面'], L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 7, R = BU.rnd(row), FL = H / 2;
    var W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), kabe = row['壁'] || IRO.kabe, ao = '#1f4f8f';
    W.box(0, -0.3, 0, L + 0.3, 0.3, D + 0.3, '#bdb7aa', { kind: 1 });
    W.box(0, 0, 0, L, H, D, kabe, { kind: 4, moyou: 'モルタル' });
    W.box(0, FL - 0.1, 0, L + 0.06, 0.16, D + 0.06, '#dcd9d0', { kind: 4 });
    W.box(0, H, 0, L + 0.12, 0.28, D + 0.12, '#d6d2c8', { kind: 5 });
    W.box(L * 0.28, H + 0.28, -D * 0.18, 1.8, 1.3, 1.8, '#dad7ce', { kind: 4 });
    W.geo(T.cyl8, -L * 0.3, H + 0.28, -D * 0.25, 0.06, 2.6, 0.06, '#8a9298', { kind: 8 });
    W.men('f', D / 2 + 0.02, 0, 0, 2.4, 2.2, '#56697c', { kind: 9 });
    W.box(0, 2.45, D / 2 + 0.6, 3.4, 0.12, 1.2, '#d9d4c9', { kind: 5 });
    [-7.5, -4.5, 4.5, 7.5].forEach(function (u) { W.men('f', D / 2 + 0.02, u, 1.0, 1.7, 1.15, IRO.mado, { kind: 9 }); });
    for (var i = 0; i < 6; i++) W.men('f', D / 2 + 0.02, -L / 2 + 1.7 + i * (L - 3.4) / 5, FL + 0.95, 1.7, 1.2, i === 2 ? '#e6eef0' : IRO.mado, { kind: 9, kumi: i === 2 ? 5 : 0 });
    ctx.moji('moji:gyokyou_mei', 6.4, W.mat(0, 2.95, D / 2 + 0.03, 1, 1, 1));
    if (row['海抜']) { W.box(-L / 2 + 1.2, 1.38, D / 2 + 0.01, 0.66, 0.66 / ctx.mojiTate(row['海抜']) + 0.06, 0.02, '#e9e9e4', { kind: 8 }); ctx.moji(row['海抜'], 0.6, W.mat(-L / 2 + 1.2, 1.41 + 0.3 / ctx.mojiTate(row['海抜']), D / 2 + 0.025, 1, 1, 1)); }
    W.men('b', D / 2 + 0.02, -4, 0, 1.0, 2.1, '#8f979c', { kind: 4 });
    [-7.5, 0, 3.5, 7.5].forEach(function (u) { W.men('b', D / 2 + 0.02, u, 1.1, 1.5, 1.05, IRO.madoKurai, { kind: 9 }); });
    for (var j = 0; j < 6; j++) W.men('b', D / 2 + 0.02, -L / 2 + 1.7 + j * (L - 3.4) / 5, FL + 0.95, 1.5, 1.1, IRO.madoKurai, { kind: 9 });
    [[-1.6], [1.4]].forEach(function (q) { W.box(q[0], 0, -D / 2 - 0.35, 0.8, 0.62, 0.32, '#e2e2dc', { kind: 8 }); });
    BU.mado(W, 'r', L / 2 + 0.02, 0, 1.1, 1.6, 1.1, R, 0); BU.mado(W, 'r', L / 2 + 0.02, 0, FL + 1.0, 1.6, 1.1, R, 0);
    var dN = L / 2 + 0.02;
    W.men('l', dN, 0.9, 0.9, 3.4, 1.3, '#6c7a84', { kind: 9 });
    [[-0.3, IRO.happou], [0.35, IRO.happou], [1.0, '#5f8fc0'], [1.65, IRO.happou], [2.2, IRO.happou]].forEach(function (q) { W.box(-L / 2 - 0.22, 0.9, q[0], 0.3, 0.16, 0.48, q[1], { kind: 8 }); });
    if (A) [-0.2, 0.5, 1.2, 1.9].forEach(function (u, i) { W.men('l', dN + 0.44, u, 1.14, 0.22, 0.14, i % 2 ? '#fff6c8' : '#ffd9d0', { kind: 8 }); });
    W.men('l', dN + 0.005, 0.9, 2.2, 3.4, 0.55, '#d4d8d9', { kind: 4, moyou: 'シャッター' });
    W.box(-L / 2 - 0.2, 0.82, 0.9, 0.42, 0.08, 3.6, '#c7c2b6', { kind: 8 });
    W.men('l', dN, -2.8, 0, 1.0, 2.1, '#5a6d80', { kind: 9 });
    W.men('l', dN, -1.55, 1.1, 0.85, 0.7, '#e9e6dc', { kind: 8 });
    if (A) [[-1.75, 1.5, '#f4f0e0'], [-1.4, 1.55, '#e8f0f4'], [-1.6, 1.25, '#f6e6d8']].forEach(function (q) { W.men('l', dN + 0.01, q[0], q[1] - 0.12, 0.24, 0.3, q[2], { kind: 8 }); });
    var N = row['のきした'] || {}, de = N['出'] || 2.0;
    W.box(-L / 2 - de / 2, 2.7, 0, de, 0.14, D + 0.2, '#dcd7cc', { kind: 5 });
    W.box(-L / 2 - de + 0.05, 2.62, 0, 0.1, 0.26, D + 0.2, '#e8e6df', { kind: 8 });
    W.box(-L / 2 - de + 0.02, 2.5, 0.9, 0.06, 0.42, 3.5, ao, { kind: 8 });
    if (row['直売所']) ctx.moji(row['直売所'], 3.4, W.mat(-L / 2 - de - 0.02, 2.71, 0.9, 1, 1, 1, -Math.PI / 2));
    W.box(-L / 2 - de * 0.5, 2.62, -1.5, 0.3, 0.08, 0.3, '#fff2d6', { kind: 9, kumi: 3 }); W.box(-L / 2 - de * 0.5, 2.62, 2.5, 0.3, 0.08, 0.3, '#fff2d6', { kind: 9, kumi: 3 });
    var Wv = ctx.waku(row.x, y, row.z, BU.muki(row['向き']) - Math.PI / 2);
    Wv.box(-4.1, 0, L / 2 + 0.4, 0.95, 1.83, 0.75, '#f2f4f4', { kind: 8 });
    Wv.men('f', L / 2 + 0.78, -4.1, 0.95, 0.8, 0.8, '#eaf4ff', { kind: 9, kumi: 4 });
    Wv.men('f', L / 2 + 0.78, -4.1, 0.25, 0.8, 0.6, '#3a6fb5', { kind: 8 });
    var Wb = ctx.waku(row.x, y, row.z, BU.muki(row['向き']) - Math.PI / 2);
    Wb.box(3.8, 0, L / 2 + 0.3, 0.06, 0.42, 0.36, '#3d454c', { kind: 8 }); Wb.box(3.0, 0, L / 2 + 0.3, 0.06, 0.42, 0.36, '#3d454c', { kind: 8 });
    Wb.box(3.4, 0.42, L / 2 + 0.3, 1.5, 0.05, 0.38, '#9a7350', { kind: 8 });
    if (row['時計'] !== false) {
      W.geo(T.cyl16, -L / 2, H - 1.05, 0, 0.06, 1.12, 1.12, '#2c3640', { kind: 8, rz: Math.PI / 2 });
      W.geo(T.cyl16, -L / 2 - 0.05, H - 1.05, 0, 0.04, 0.98, 0.98, '#f6f4ec', { kind: 8, rz: Math.PI / 2 });
      var c0 = W.pt(-L / 2 - 0.1, H - 1.05, 0), n0 = W.pt(-L / 2 - 1, H - 1.05, 0);
      ctx.tokei(c0, Math.atan2(n0.x - c0.x, n0.z - c0.z), 0.27, 0.42, '#222a30', 0.045);
    }
    ctx.moji('moji:gyokyou_mei', 7.2, W.mat(-L / 2 - 0.03, FL + 0.95, 0, 1, 1, 1, -Math.PI / 2));
    if (A) [[-L / 2 + 0.1, D / 2 + 0.08], [L / 2 - 0.1, D / 2 + 0.08], [-L / 2 + 0.1, -D / 2 - 0.08], [L / 2 - 0.1, -D / 2 - 0.08]].forEach(function (q) { W.box(q[0], 0, q[1], 0.1, H, 0.1, '#b9bcbc', { kind: 8 }); });
    if (A) [-7.5, 3.5].forEach(function (u) { W.men('b', D / 2 + 0.03, u + 0.3, 0.3, 0.1, 0.8, '#b79a82', { kind: 4 }); });
  }
  BU.touroku('港の漁協', {
    setsumei: '漁協の建物(2階)。北の面に軒下・直売所・自販機・時計・看板',
    B: function (ctx, row) { gyokyou(ctx, row, false); },
    A: function (ctx, row) { gyokyou(ctx, row, true); },
    atari: function (row, AT) {
      AT.hakoAtari(row);
      var rot = BU.muki(row['向き']) - Math.PI / 2, c = Math.cos(rot), s = Math.sin(rot), L = row['長さ'], y = row['地面'];
      [[-4.1, L / 2 + 0.4, 0.95, 0.75, 1.85], [3.4, L / 2 + 0.3, 1.6, 0.4, 0.45]].forEach(function (q) { AT.kabe(row.x + q[0] * c + q[1] * s, row.z - q[0] * s + q[1] * c, rot, q[2], q[3], y, y + q[4]); });
    }
  });
  BU.touroku('港の製氷', {
    setsumei: '製氷の建物。"筒": [x, z, 高さ](氷の筒の先)',
    B: function (ctx, row) {
      var y = row['地面'], L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 12, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = BU.rnd(row);
      W.box(0, -0.3, 0, L + 0.3, 0.3, D + 0.3, '#bdb7aa', { kind: 1 });
      W.box(0, 0, 0, L, H, D, '#e0e1dd', { kind: 4, moyou: 'サイディング' });
      W.box(0, H, 0, L + 0.1, 0.3, D + 0.1, '#cfd0cc', { kind: 5 });
      W.box(-1.2, H + 0.3, -0.8, 1.8, 1.1, 1.2, '#d8dbd8', { kind: 8 }); W.box(1.3, H + 0.3, 0.6, 1.5, 0.9, 1.1, '#d0d4d2', { kind: 8 });
      W.geo(T.cyl8, -1.2, H + 1.4, -0.8, 0.9, 0.12, 0.9, '#6f7a80', { kind: 8 });
      W.men('f', D / 2 + 0.02, -1.5, H - 2.2, 0.7, 0.7, IRO.madoKurai, { kind: 9 }); W.men('r', L / 2 + 0.02, 0, H - 2.2, 0.7, 0.7, IRO.madoKurai, { kind: 9 });
      W.men('f', D / 2 + 0.02, 1.4, 0, 0.9, 2.0, '#9aa2a7', { kind: 4 });
      if (row['字']) ctx.moji(row['字'], 1.3, W.mat(-1.2, H - 4.2, D / 2 + 0.03, 1, 1, 1));
      if (row['札']) ctx.moji(row['札'], 0.8, W.mat(1.4, 2.25, D / 2 + 0.03, 1, 1, 1));
      W.men('b', D / 2 + 0.02, 0, 0, 3.0, 3.4, '#d7dadb', { kind: 4, moyou: 'シャッター' });
      var t = row['筒'];
      if (t) {
        var a = W.pt(0.6, H - 2.4, D / 2), b = new V3(t[0], t[2], t[1]);
        ctx.bou(a, b, 0.7, '#c8cdd0', { kind: 8 }); ctx.bou(a.clone().setY(a.y + 0.38), b.clone().setY(b.y + 0.38), 0.12, '#9aa3a8', { kind: 8 });
        var mx = b.x + (a.x - b.x) * 0.1, mz = b.z + (a.z - b.z) * 0.1, my = b.y + (a.y - b.y) * 0.1;
        ctx.bou(new V3(mx, y, mz - 0.5), new V3(mx, my, mz), 0.16, '#8f9aa0', { kind: 8 }); ctx.bou(new V3(mx, y, mz + 0.5), new V3(mx, my, mz), 0.16, '#8f9aa0', { kind: 8 });
        var Wt = ctx.waku(b.x, b.y - 0.9, b.z, 0); Wt.box(0, 0, 0, 1.0, 1.0, 1.0, '#c0c6c9', { kind: 8 });
      }
    },
    atari: function (row, AT) {
      AT.hakoAtari(row);
      var t = row['筒']; if (t) AT.hashira(t[0] - 1.3, t[1], 0.6, row['地面'], t[2]);
    }
  });
  function nisabaki(ctx, row, A) {
    var y = row['地面'], L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 7, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = BU.rnd(row);
    var hashira = '#7e9a8e';
    W.box(0, 0, 0, L, 0.12, D, '#aab0ae', { kind: 2, moyou: 'コンクリート' });
    [-D / 2 + 1.0, D / 2 - 1.3].forEach(function (z) { W.box(0, 0.12, z, L - 1, 0.01, 0.3, '#6f7778', { kind: 2 }); });
    [[-12, -3, 3.5, 2.2], [5, 2.6, 2.5, 1.4], [14, -5, 3.0, 1.8], [-3, 6, 2.2, 1.2]].forEach(function (q) { W.box(q[0], 0.12, q[1], q[2], 0.006, q[3], '#8e989c', { kind: 2 }); });
    for (var x = -L / 2; x <= L / 2 + 0.01; x += L / 6) [-1, 1].forEach(function (s) {
      W.box(x, 0, s * (D / 2 - 0.3), 0.35, H, 0.35, hashira, { kind: 8 });
      W.box(x, 0, s * (D / 2 - 0.3), 0.5, 0.5, 0.5, '#b8b3a8', { kind: 1 });
    });
    W.box(0, H - 0.45, -(D / 2 - 0.3), L, 0.45, 0.25, hashira, { kind: 8 }); W.box(0, H - 0.45, D / 2 - 0.3, L, 0.45, 0.25, hashira, { kind: 8 });
    W.yane('切妻', 0, H, 0, L, D, 1.3, '#9aa3a6', { noki: 1.0, moyou: '波板' });
    W.box(0, H - 0.05, D / 2 + 1.0, L + 2, 0.18, 0.18, '#8c9497', { kind: 8 }); W.box(0, H - 0.05, -D / 2 - 1.0, L + 2, 0.18, 0.18, '#8c9497', { kind: 8 });
    W.box(0, 0, -D / 2 + 0.2, L, 2.2, 0.2, '#c9c5bb', { kind: 4, moyou: '波板' });
    [1, 4].forEach(function (k) { var u = -L / 2 + (k + 0.5) * L / 6; W.box(u, 2.2, -D / 2 + 0.2, L / 6 - 0.4, 3.0, 0.12, '#d7dadb', { kind: 4, moyou: 'シャッター' }); W.box(u, 5.2, -D / 2 + 0.2, L / 6 - 0.2, 0.5, 0.3, '#b9bdbe', { kind: 8 }); });
    W.box(L / 2 - 3.6, 0.12, -D / 2 + 2.4, 6.4, 3.0, 4.0, '#e8e9e5', { kind: 4, moyou: 'サイディング' });
    W.men('f', -D / 2 + 4.42, L / 2 - 2.2, 0.12, 0.9, 2.0, '#9aa2a7', { kind: 4 }); W.men('f', -D / 2 + 4.42, L / 2 - 4.6, 1.1, 1.4, 0.9, IRO.madoKurai, { kind: 9 });
    if (row['字']) { W.box(0, H - 1.55, D / 2 - 0.15, 7.4, 1.0, 0.08, '#f4f2ea', { kind: 8 }); ctx.moji(row['字'], 7.0, W.mat(0, H - 1.05, D / 2 - 0.1, 1, 1, 1)); }
    for (var k = 0; k < 5; k++) { var u = -L / 2 + (k + 0.5) * L / 5; W.geo(T.cone8, u, H - 1.3, 0, 0.7, 0.35, 0.7, '#5f6a6e', { kind: 8 }); W.box(u, H - 1.34, 0, 0.36, 0.04, 0.36, '#fff0d0', { kind: 9, kumi: 3 }); ctx.glow(W.pt(u, H - 1.5, 0), 2.0, '#ffe2b0', 3); }
    var spots = [[-15, -5.5], [-9, -5.8], [-2, -5.2], [6, -5.6], [-17, 5.8], [-6, 6.2], [11, 6.0]];
    spots.forEach(function (q, i) {
      var kind = i % 3, cols = 3 + (i % 2) * 2;
      for (var c = 0; c < cols; c++) {
        var hgt = 2 + ((R() * 4) | 0), px = q[0] + (c % 3) * 0.68 - 0.7, pz = q[1] + Math.floor(c / 3) * 0.48;
        for (var h = 0; h < hgt; h++) {
          var col = kind === 2 ? IRO.happou : (kind === 0 ? (R() < 0.8 ? IRO.aoBako : IRO.kiBako) : (R() < 0.75 ? IRO.kiBako : IRO.aoBako));
          W.box(px, 0.12 + h * 0.27, pz, 0.62, 0.26, 0.42, HZ.yuragi(col, R(), 0.05), { kind: 8 });
        }
      }
    });
    if (A) {
      W.box(-12, 0.12, 5.6, 1.0, 0.12, 1.0, '#9aa3a8', { kind: 8 }); W.box(-12, 0.12, 6.2, 0.1, 1.0, 0.1, '#9aa3a8', { kind: 8 }); W.box(-12, 1.1, 6.2, 0.45, 0.35, 0.12, '#e8e8e2', { kind: 8 });
      [[2, 5.8], [8, -4.5]].forEach(function (q) { W.box(q[0], 0.25, q[1], 1.2, 0.05, 0.75, '#3a6fb0', { kind: 8 }); W.box(q[0] - 0.62, 0.25, q[1], 0.05, 0.9, 0.7, '#8a9298', { kind: 8 }); });
      W.geo(T.cyl16, -L / 2 + 0.4, 1.2, -D / 2 + 0.6, 0.3, 0.8, 0.8, '#2f6f4f', { kind: 8, rz: Math.PI / 2 });
      W.men('f', D / 2 - 0.12, -L / 2 + L / 6 * 2, 1.4, 1.2, 0.9, '#f4f4f0', { kind: 8 });
    }
  }
  BU.touroku('港の荷さばき所', {
    setsumei: '荷さばき所(開放型+一部シャッター)。まん中の通路はあける',
    B: function (ctx, row) { nisabaki(ctx, row, false); },
    A: function (ctx, row) { nisabaki(ctx, row, true); },
    atari: function (row, AT) {
      var y = row['地面'], L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 7, rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot);
      function at(lx, lz) { return [row.x + lx * c + lz * s, row.z - lx * s + lz * c]; }
      for (var x = -L / 2; x <= L / 2 + 0.01; x += L / 6) [-1, 1].forEach(function (k) { var p = at(x, k * (D / 2 - 0.3)); AT.hashira(p[0], p[1], 0.25, y, y + H); });
      var w = at(0, -D / 2 + 0.2); AT.kabe(w[0], w[1], rot, L, 0.2, y, y + 2.2);
      var o = at(L / 2 - 3.6, -D / 2 + 2.4); AT.kabe(o[0], o[1], rot, 6.4, 4.0, y, y + 3.1);
    }
  });
  function souko(ctx, row, A) {
    var y = row['地面'], L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 5, R = BU.rnd(row), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
    var kabe = row['壁'] || '#a9aaa4', yane = row['屋根の色'] || '#8f5a40', ami = row['種類'] === '網小屋';
    W.box(0, -0.25, 0, L + 0.2, 0.25, D + 0.2, '#b5b0a5', { kind: 1 });
    if (ami) {
      W.box(0, 0, -D / 2 + 0.06, L, H, 0.12, kabe, { kind: 4, moyou: '波板' });
      [-1, 1].forEach(function (s) { W.box(s * (L / 2 - 0.06), 0, 0, 0.12, H, D, kabe, { kind: 4, moyou: '波板' }); });
      [-L / 2 + 0.15, 0, L / 2 - 0.15].forEach(function (u) { W.box(u, 0, D / 2 - 0.15, 0.2, H, 0.2, '#6a6058', { kind: 8 }); });
      W.box(0, 0, 0, L - 0.3, 0.05, D - 0.3, '#9f9b90', { kind: 2 });
      [[-L * 0.28, -0.6, IRO.ami], [L * 0.05, -1.0, IRO.ami2], [L * 0.3, -0.4, IRO.ami]].forEach(function (q, i) {
        W.geo(T.ball, q[0], -0.2, q[1], 2.6, 1.6, 2.4, HZ.yuragi(q[2], R(), 0.06), { kind: 8 });
        for (var b = 0; b < 5; b++) W.geo(T.ball, q[0] - 1 + b * 0.5, 0.5 + R() * 0.4, q[1] + 1.1, 0.24, 0.24, 0.24, IRO.bui, { kind: 8 });
      });
      W.box(L * 0.32, 0, D * 0.25, 2.2, 0.85, 0.8, '#7d6650', { kind: 8 });
    } else {
      W.box(0, 0, 0, L, H, D, kabe, { kind: 4, moyou: '波板' });
      W.men('f', D / 2 + 0.02, -L * 0.1, 0, Math.min(4.2, L * 0.42), Math.min(3.4, H - 0.8), row['戸の色'] || '#8c8f8a', { kind: 4, moyou: '波板' });
      [[0.32, 0.6, 1.8, 1.6, IRO.sabi], [-0.36, 1.4, 1.4, 2.0, '#7d93a3']].forEach(function (q) { W.men('f', D / 2 + 0.03, L * q[0], q[1], q[2], q[3], HZ.yuragi(q[4], R(), 0.05), { kind: 4, moyou: '波板' }); });
      W.men('r', L / 2 + 0.02, (R() - 0.5) * D * 0.4, 0.8, 1.6, 1.4, HZ.yuragi(IRO.sabi2, R(), 0.06), { kind: 4, moyou: '波板' });
      W.men('l', L / 2 + 0.02, 0, H - 1.6, 0.9, 0.6, IRO.madoKurai, { kind: 9 });
    }
    W.yane('切妻', 0, H, 0, L, D, Math.min(D, L) * 0.22, yane, { noki: 0.35, moyou: '波板' });
    if (A && !ami) for (var k = 0; k < 4; k++) W.men('f', D / 2 + 0.035, -L / 2 + 0.8 + k * (L - 1.6) / 3, H - 1.1, 0.12, 1.0, '#9a6a4c', { kind: 4 });
  }
  BU.touroku('港の倉庫', {
    setsumei: '倉庫・網小屋(トタンの波板・さび・つぎはぎ)。"種類": 倉庫 | 網小屋',
    B: function (ctx, row) { souko(ctx, row, false); },
    A: function (ctx, row) { souko(ctx, row, true); },
    atari: function (row, AT) { AT.hakoAtari(row); }
  });
  function ukiDai(row) {
    var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], zc = (z0 + z1) / 2, wl = row['渡り'] || 8, xa = x0 + wl;
    return { x0: x0, x1: x1, z0: z0, z1: z1, zc: zc, xa: xa, y: row['上面'] || 0.7, haba: row['はば'] || 3.0, saki: row['先のはば'] || 3.5 };
  }
  BU.touroku('港の浮き桟橋', {
    setsumei: '浮き桟橋。岸壁から渡り板 → 東西の浮き → 先の南北の浮き(T字)',
    B: function (ctx, row) {
      var u = ukiDai(row), y = u.y, top = row['岸壁'] || 2.6;
      function uki(cx, cz, L, D) {
        var W = ctx.waku(cx, y, cz, 0);
        W.box(0, -0.75, 0, L - 0.2, 0.6, D - 0.2, '#2f3336', { kind: 8 });
        W.box(0, -0.18, 0, L, 0.18, D, '#b9b3a6', { kind: 2, moyou: '板張り' });
        W.box(0, -0.25, D / 2, L, 0.12, 0.1, '#5a5048', { kind: 8 }); W.box(0, -0.25, -D / 2, L, 0.12, 0.1, '#5a5048', { kind: 8 });
        for (var x = -L / 2 + 1.5; x < L / 2; x += 3) [-D / 2 + 0.15, D / 2 - 0.15].forEach(function (z) { W.geo(T.cyl8, x, 0, z, 0.16, 0.25, 0.16, '#34383c', { kind: 8 }); });
      }
      uki((u.xa + u.x1) / 2, u.zc, u.x1 - u.xa, u.haba);
      uki(u.x1 - u.saki / 2, u.zc, u.saki, u.z1 - u.z0);
      var a = new V3(u.x0, top - 0.12, u.zc), b = new V3(u.xa, y - 0.05, u.zc);
      ctx.bou(a.clone().setY(a.y - 0.75), b.clone().setY(b.y - 0.75), 1.5, '#8f8a80', { kind: 3 });
      [-0.7, 0.7].forEach(function (s) {
        var a2 = new V3(u.x0, top + 0.85, u.zc + s), b2 = new V3(u.xa, y + 0.85, u.zc + s);
        ctx.bou(a2, b2, 0.05, '#aab4b8', { kind: 8 });
        for (var t = 0; t <= 1.001; t += 0.5) { var px = u.x0 + (u.xa - u.x0) * t, py = top - 0.1 + (y - top) * t; ctx.bou(new V3(px, py, u.zc + s), new V3(px, py + 0.95, u.zc + s), 0.045, '#aab4b8', { kind: 8 }); }
      });
      [[u.xa + 4, u.zc - u.haba / 2 - 0.35], [u.x1 + 0.35, u.z0 + 1.5], [u.x1 + 0.35, u.z1 - 1.5]].forEach(function (q) { ctx.bou(new V3(q[0], -1, q[1]), new V3(q[0], 4.2, q[1]), 0.5, '#5d666c', { kind: 8 }); ctx.bou(new V3(q[0], 4.2, q[1]), new V3(q[0], 4.32, q[1]), 0.56, IRO.kiiro, { kind: 8 }); });
    },
    atari: function (row, AT) {
      var u = ukiDai(row), top = row['岸壁'] || 2.6;
      AT.yuka((u.xa + u.x1) / 2, u.zc, 0, u.x1 - u.xa, u.haba, u.y, 0.5);
      AT.yuka(u.x1 - u.saki / 2, u.zc, 0, u.saki, u.z1 - u.z0, u.y, 0.5);
      AT.kaidan([u.x0, u.zc, top], [u.xa, u.zc, u.y], 1.5, 12, -1);
    }
  });
  BU.touroku('港の斜路', {
    setsumei: '斜路(岸壁にそって海へ下りるスロープ)',
    B: function (ctx, row) {
      var x0 = row.x[0], x1 = row.x[1], za = row.z[0], zb = row.z[1], ya = row['上'], yb = row['下'], w = x1 - x0, xc = (x0 + x1) / 2, R = BU.rnd(row);
      var dz = zb - za, dy = yb - ya, L = Math.hypot(dz, dy), al = Math.atan2(-dy, dz), th = 2.5;
      function ita(z0, y0, z1, y1, x, ww, t, col, o) {
        var Ls = Math.hypot(z1 - z0, y1 - y0), n = new V3(0, Math.cos(al), Math.sin(al)), c = new V3(x, (y0 + y1) / 2, (z0 + z1) / 2).addScaledVector(n, -t);
        ctx.mati(new THREE.Matrix4().compose(c, new THREE.Quaternion().setFromAxisAngle(new V3(1, 0, 0), al), new V3(ww, t, Ls)), T.box, col, o);
      }
      ita(za, ya, zb, yb, xc, w, th, '#bdb7a9', { kind: 3, moyou: 'コンクリート' });
      ita(za, ya + 0.15, zb, yb + 0.15, x1 - 0.15, 0.3, th, '#c9c3b6', { kind: 1 });
      var zw = za + dz * (ya - 0.45) / (ya - yb);
      ita(zw, 0.45 + 0.01, zb, yb + 0.01, xc, w - 0.02, 0.3, '#9a9f8c', { kind: 2 });
      for (var t = 0.06; t < 0.95; t += 0.05) { var z = za + dz * t, yy = ya + dy * t; if (yy < 0.5) break; var Wl = ctx.waku(xc, yy + 0.005, z, 0); Wl.box(0, 0, 0, w - 0.5, 0.01, 0.06, '#a29c8f', { kind: 2 }); }
    },
    atari: function (row, AT) { var xc = (row.x[0] + row.x[1]) / 2; AT.kaidan([xc, row.z[0], row['上']], [xc, row.z[1], row['下']], row.x[1] - row.x[0], 32, -2); }
  });
  function toudai(ctx, row, A) {
    var y = row['地面'], H = row['高さ'] || 15, c = row['色'] || '#f2f1ec', aka = row['光'] === '赤';
    var d = row['直径'] || (H > 10 ? 3.0 : 2.0), s = d / 2.0, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'] || 0));
    var hk = aka ? '#ff5a46' : '#5cff96', gl = aka ? '#ff4a3a' : '#6aff9a', fuchi = aka ? '#f2f1ec' : '#e9e8e2';
    W.geo(T.cyl24, 0, 0, 0, d + 2.2 * s, 0.35, d + 2.2 * s, '#cfcabe', { kind: 1, moyou: 'コンクリート' });
    W.geo(T.cyl24, 0, 0.35, 0, d + 0.05, 0.3, d + 0.05, '#bdb8ad', { kind: 4 });
    W.geo(T.cyl24, 0, 0.65, 0, d, H - 0.65, d, c, { kind: 4 });
    if (aka) [3.0, 6.0].forEach(function (h) { W.geo(T.cyl24, 0, h, 0, d + 0.02, 0.03, d + 0.02, '#b8322a', { kind: 4 }); });
    W.geo(T.cyl24, 0, H - 0.45, 0, d + 0.45 * s, 0.45, d + 0.45 * s, fuchi, { kind: 4 });
    W.geo(T.cyl24, 0, H, 0, d + 1.3 * s, 0.22, d + 1.3 * s, fuchi, { kind: 4 });
    var rr = (d + 1.1 * s) / 2, n = 16, yt = H + 0.22, p0 = null, p1 = null;
    for (var i = 0; i <= n; i++) {
      var a = i / n * Math.PI * 2, px = Math.cos(a) * rr, pz = Math.sin(a) * rr;
      var q0 = W.pt(px, yt + 1.0, pz), q1 = W.pt(px, yt + 0.5, pz);
      if (i < n) ctx.bou(W.pt(px, yt, pz), q0, 0.045, IRO.sutenresu, { kind: 8 });
      if (p0) { ctx.bou(p0, q0, 0.04, IRO.sutenresu, { kind: 8 }); if (A) ctx.bou(p1, q1, 0.03, IRO.sutenresu, { kind: 8 }); }
      p0 = q0; p1 = q1;
    }
    var r0 = yt;
    W.geo(T.cyl16, 0, r0, 0, 1.7 * s, 1.0 * s, 1.7 * s, fuchi, { kind: 4 });
    if (A) [0, 2.1, 4.2].forEach(function (a) { W.geo(T.box, Math.sin(a) * 0.84 * s, r0 + 0.1, Math.cos(a) * 0.84 * s, 0.4 * s, 0.7 * s, 0.03, '#b7bcbf', { kind: 4, rot: a }); });
    var g0 = r0 + 1.0 * s, gh = 1.4 * s;
    W.geo(T.cyl16, 0, g0, 0, 0.62 * s, gh * 0.85, 0.62 * s, hk, { kind: 9, kumi: 8 });
    W.geo(T.cyl16, 0, g0, 0, 1.1 * s, gh, 1.1 * s, '#dff0ee', { kind: 9, mat: 'usui' });
    for (var k = 0; k < 6; k++) { var ak = k / 6 * Math.PI * 2; ctx.bou(W.pt(Math.cos(ak) * 0.55 * s, g0, Math.sin(ak) * 0.55 * s), W.pt(Math.cos(ak) * 0.55 * s, g0 + gh, Math.sin(ak) * 0.55 * s), 0.035 * s, '#3f4f5c', { kind: 8 }); }
    W.geo(T.cyl16, 0, g0 + gh, 0, 1.25 * s, 0.1 * s, 1.25 * s, '#3f4f5c', { kind: 5 });
    W.geo(T.cone8, 0, g0 + gh + 0.1 * s, 0, 1.15 * s, 0.45 * s, 1.15 * s, '#3f4f5c', { kind: 5 });
    W.geo(T.cyl8, 0, g0 + gh + 0.5 * s, 0, 0.04, 0.9 * s, 0.04, '#6c7880', { kind: 8 });
    var Wp = ctx.waku(row.x + rr - 0.35, y, row.z, 0);
    ctx.bou(Wp.pt(0, yt, 0), Wp.pt(0, yt + 0.55, 0), 0.05, IRO.sutenresu, { kind: 8 });
    var mp = Wp.mat(0, yt + 0.55, 0, 0.42, 0.03, 0.34); mp.multiply(new THREE.Matrix4().makeRotationX(0.5));
    ctx.mati(mp, T.box, IRO.taiyou, { kind: 9 });
    W.box(0, 0.65, d / 2 - 0.04, 0.78 * Math.max(1, s * 0.9), 1.55, 0.1, '#aab3b8', { kind: 4 });
    W.box(0.27, 1.35, d / 2 + 0.03, 0.04, 0.12, 0.04, '#6f777c', { kind: 8 });
    W.box(-0.75, 1.5, d / 2 - 0.03, 0.3, 0.2, 0.06, IRO.douban, { kind: 8 });
    [[0.0, 2.6], [0.0, H - 1.2]].forEach(function (q) { W.box(q[0], q[1], d / 2 - 0.02, 0.15, 0.15, 0.04, '#6f777c', { kind: 8 }); });
    var lp = W.pt(0, g0 + gh * 0.45, 0);
    ctx.glow(lp, 4, gl, 8); ctx.glow(lp, 4, gl, 8); ctx.glow(lp, 4, gl, 8);
  }
  BU.touroku('港の灯台', {
    setsumei: '防波堤灯台(案C)。白 = 緑の光・赤 = 赤の光。中には入らない',
    B: function (ctx, row) { toudai(ctx, row, false); },
    A: function (ctx, row) { toudai(ctx, row, true); },
    atari: function (row, AT) { var d = row['直径'] || (row['高さ'] > 10 ? 3.0 : 2.0); AT.hashira(row.x, row.z, d / 2 + 0.15, row['地面'], row['地面'] + row['高さ']); }
  });
  function fune(ctx, row, A) {
    var R = BU.rnd(row), kind = row['種類'] || 'ふつう', kobune = kind === '小舟';
    var L = row['長さ'] || (kobune ? 5.5 : 11), B = row['幅'] || (kobune ? 1.8 : Math.max(2.5, Math.min(3.2, L * 0.24))), Dh = row['深さ'] || (kobune ? 0.8 : 1.6);
    var y0 = row['陸'] ? (row['地面'] || 2.6) + 0.45 : -0.34 * Dh, rot = BU.muki(row['向き'] == null ? 90 : row['向き']);
    var W = ctx.waku(row.x, y0, row.z, rot), hull = row['船体'] || '#f6f5f0';
    W.geo(G.fune.soko, 0, 0, 0, L, Dh, B, row['船底'] || '#9a2f25', { kind: 4 });
    W.geo(G.fune.gen, 0, 0, 0, L, Dh, B, hull, { kind: 4 });
    W.geo(G.fune.obi, 0, 0, 0, L, Dh, B, row['帯'] || '#2f6fa8', { kind: 4 });
    W.geo(G.fune.kan, 0, 0, 0, L, Dh, B, '#b8c2bd', { kind: 2 });
    W.geo(G.fune.uchi, 0, 0, 0, L, Dh, B, '#ecebe5', { kind: 4 });
    var dk = Dh * 0.7;
    if (row['陸']) {
      [-0.25, 0.1].forEach(function (t) { W.box(t * L, -0.45, 0, 0.4, 0.5, B * 0.7, '#7a6650', { kind: 8 }); });
    }
    if (kobune) {
      W.box(-L / 2 - 0.25, Dh * 0.55, 0, 0.42, 0.55, 0.36, '#4d5358', { kind: 8 });
      W.box(-L / 2 - 0.3, Dh * 0.05, 0, 0.12, 0.6, 0.12, '#4d5358', { kind: 8 });
      W.box(-L * 0.12, dk, 0, 0.5, 0.75, 0.6, '#e8e6de', { kind: 8 });
      W.box(L * 0.1, dk, 0, 0.3, 0.32, B * 0.86, '#9a7a58', { kind: 8 });
    } else {
      var wx = -L * 0.12, wl = L * 0.24, ww = B * 0.62, wh = 1.75;
      W.box(wx, dk, 0, wl, wh, ww, '#fbfbf7', { kind: 4 });
      W.box(wx + 0.05, dk + wh, 0, wl + 0.35, 0.12, ww + 0.25, '#f0efe8', { kind: 5 });
      W.men('r', wl / 2 + 0.01, 0, dk + 0.95, ww * 0.82, 0.62, '#3d5470', { kind: 9 });
      [1, -1].forEach(function (sd) { W.men(sd > 0 ? 'f' : 'b', ww / 2 + 0.01, wx * sd + (sd > 0 ? 0.15 : -0.15), dk + 0.95, wl * 0.6, 0.55, '#3d5470', { kind: 9 }); });
      var mx = wx - wl / 2 + 0.3;
      W.box(mx, dk + wh, 0, 0.1, 2.6, 0.1, '#e8e8e2', { kind: 8 });
      W.box(mx, dk + wh + 1.9, 0, 0.08, 0.08, 1.3, '#e8e8e2', { kind: 8 });
      W.geo(T.cyl8, wx + 0.2, dk + wh + 0.12, 0, 0.55, 0.28, 0.55, '#f2f2ee', { kind: 8 });
      W.box(-L / 2 + 0.4, dk, 0, 0.06, 2.4, 0.06, '#7a6a58', { kind: 8 });
      if (row['灯り']) { W.geo(T.ball, mx, dk + wh + 2.65, 0, 0.18, 0.18, 0.18, '#ffe9b8', { kind: 9, kumi: 10 }); ctx.glow(W.pt(mx, dk + wh + 2.7, 0), 1.2, '#ffe2a0', 10); }
      W.geo(T.cyl8, L * 0.22, dk + 0.2, -B * 0.32, 0.5, 0.5, 0.5, '#e0b830', { kind: 8, rx: Math.PI / 2 });
      W.box(L * 0.22, dk, -B * 0.32, 0.2, 0.4, 0.2, '#8a9096', { kind: 8 });
      W.box(-L * 0.36, dk, B * 0.18, 0.62, 0.27, 0.42, IRO.aoBako, { kind: 8 }); W.box(-L * 0.36, dk + 0.27, B * 0.18, 0.62, 0.27, 0.42, IRO.kiBako, { kind: 8 });
      W.geo(T.ball, -L * 0.33, dk + 0.2, -B * 0.22, 0.4, 0.4, 0.4, IRO.bui, { kind: 8 });
      if (kind === 'イカ釣り') {
        var ha = L * 0.38, hb = -L * 0.42, hy = dk + 2.7;
        W.box(ha, dk, 0, 0.1, 2.8, 0.1, '#d8d8d2', { kind: 8 }); W.box(hb, dk, 0, 0.1, 2.8, 0.1, '#d8d8d2', { kind: 8 });
        ctx.bou(W.pt(hb, hy, 0), W.pt(ha, hy, 0), 0.04, '#4a4f55', { kind: 8 });
        for (var t = hb + 0.4; t < ha - 0.2; t += 0.55) [-0.28, 0.28].forEach(function (sz, si) { var tt = t + si * 0.27; if (tt > wx - wl / 2 - 0.1 && tt < wx + wl / 2 + 0.1) return; W.geo(T.ball, tt, hy - 0.62, sz, 0.3, 0.38, 0.3, '#f4f1e2', { kind: 9 }); if (A) W.box(tt, hy - 0.45, sz * 0.5, 0.02, 0.45, 0.02, '#4a4f55', { kind: 8 }); });
      }
    }
    if (row['名前']) {
      var nx = L * (kobune ? 0.18 : 0.2), nw = kobune ? 1.1 : Math.min(2.4, L * 0.19), ny = Dh * 0.7, hb2 = B * funeHaba(nx / L) * 0.87 + 0.02;
      ctx.moji(row['名前'], nw, W.mat(nx, ny, hb2, 1, 1, 1));
      ctx.moji(row['名前'], nw, W.mat(nx, ny, -hb2, 1, 1, 1, Math.PI));
    }
    if (A) {
      if (!kobune && !row['陸']) [-0.3, -0.05, 0.2].forEach(function (t) { [1, -1].forEach(function (sd) { var p = W.pt(t * L, Dh * 0.62, sd * (B / 2 + 0.12)); var m = new THREE.Matrix4().compose(p, new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, rot, 0, 'YXZ')), new V3(0.62, 0.22, 0.62)); ctx.mati(m, T.cyl16, '#26282b', { kind: 8 }); }); });
      (row['もやい'] || []).forEach(function (q, i) {
        var from = W.pt(i % 2 ? -L * 0.42 : L * 0.36, Dh * 0.98, 0), to = new V3(q[0], (q[2] != null ? q[2] : 2.6) + 0.3, q[1]);
        var mid = from.clone().lerp(to, 0.5); mid.y -= 0.35;
        ctx.bou(from, mid, 0.035, i % 2 ? '#2f6fb0' : '#e8742a', { kind: 8 }); ctx.bou(mid, to, 0.035, i % 2 ? '#2f6fb0' : '#e8742a', { kind: 8 });
      });
    }
  }
  BU.touroku('港の漁船', {
    setsumei: '漁船(白い FRP・赤い船底・操舵室)。"種類": ふつう | イカ釣り | 小舟。"向き" = へさきの向き',
    B: function (ctx, row) { fune(ctx, row, false); },
    A: function (ctx, row) { fune(ctx, row, true); },
    atari: function (row, AT) { if (row['陸']) { var L = row['長さ'] || 5.5, y = row['地面'] || 2.6; AT.kabe(row.x, row.z, BU.muki(row['向き'] == null ? 90 : row['向き']), L, row['幅'] || 1.8, y, y + 1.3); } }
  });
  function gyogu(ctx, row) {
    var R = BU.rnd(row), y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), n = row['数'] || 3;
    (row['中身'] || ['トロ箱']).forEach(function (kind, ki) {
      var ox = ki * 1.6 - ((row['中身'] || [1]).length - 1) * 0.8;
      for (var i = 0; i < n; i++) {
        var px = ox + ((i % 3) - 1) * 0.66 + (R() - 0.5) * 0.1, pz = (Math.floor(i / 3) - 0.5) * 0.5 + (R() - 0.5) * 0.12, h, k;
        if (kind === 'トロ箱' || kind === '発泡箱') {
          h = 2 + ((R() * 4) | 0);
          for (k = 0; k < h; k++) W.box(px, k * 0.27, pz, 0.62, 0.26, 0.42, HZ.yuragi(kind === '発泡箱' ? IRO.happou : (R() < 0.5 ? IRO.aoBako : IRO.kiBako), R(), 0.05), { kind: 8, rot: (R() - 0.5) * 0.08 });
        } else if (kind === '網') {
          W.geo(T.ball, ox + (i - (n - 1) / 2) * 0.9, -0.15, (R() - 0.5) * 0.6, 1.9, 1.0 + R() * 0.3, 1.5, HZ.yuragi(R() < 0.6 ? IRO.ami : IRO.ami2, R(), 0.06), { kind: 8 });
          for (k = 0; k < 4; k++) W.geo(T.ball, ox + (i - (n - 1) / 2) * 0.9 + (R() - 0.5) * 1.4, 0.55 + R() * 0.2, (R() - 0.5) * 1.0, 0.18, 0.18, 0.18, IRO.bui, { kind: 8 });
        } else if (kind === 'ブイ') {
          var bs = 0.45 + R() * 0.3; W.geo(T.ball, px, 0, pz, bs, bs, bs, R() < 0.65 ? IRO.bui : IRO.buiShiro, { kind: 8 });
        } else if (kind === 'ドラム缶') {
          var col = R() < 0.6 ? IRO.drum : '#9a6f55';
          W.geo(T.cyl16, px * 0.95, 0, pz * 1.3, 0.58, 0.88, 0.58, HZ.yuragi(col, R(), 0.05), { kind: 8 });
          W.geo(T.cyl16, px * 0.95, 0.86, pz * 1.3, 0.6, 0.03, 0.6, HZ.yuragi(col, R(), 0.08), { kind: 8 });
        } else if (kind === 'ロープ') {
          for (k = 0; k < 2; k++) W.geo(T.cyl16, px, k * 0.2, pz, 0.85, 0.19, 0.85, R() < 0.5 ? '#2f6fb0' : '#e8742a', { kind: 8 });
        }
      }
    });
  }
  BU.touroku('港の漁具', {
    setsumei: '漁具のかたまり(奇数)。"中身": トロ箱・発泡箱・網・ブイ・ドラム缶・ロープ',
    B: gyogu,
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), m = (row['中身'] || [1]).length; AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.2 + m * 1.6, 1.6, y, y + 1.0); }
  });
})();
