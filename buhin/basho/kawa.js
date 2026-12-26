(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  (function () {
    var S = HZ.S, B = S && S.basho && S.basho.kawa, M = S && S.moji && S.moji['字'];
    if (!B || !M || !B['字']) return;
    Object.keys(B['字']).forEach(function (k) { if (k.charAt(0) !== '_' && !M[k]) M[k] = B['字'][k]; });
  })();
  function deru(row) { return !row['季節'] || (HZ.S && HZ.S.kisetsu) === row['季節']; }
  function kisetsu() { return (HZ.S && HZ.S.kisetsu) || '5月'; }
  function fuyu() { return !!(HZ.S && HZ.S.fuyu); }
  function touroku(name, def) {
    ['A', 'B', 'C'].forEach(function (lv) { var f = def[lv]; if (f) def[lv] = function (ctx, row) { if (deru(row)) f(ctx, row); }; });
    if (def.atari) { var a = def.atari; def.atari = function (row, AT) { if (deru(row)) a(row, AT); }; }
    return BU.touroku(name, def);
  }
  function col(c) { return typeof c === 'string' ? HZ.col(c) : c; }
  function rnd(row) { return BU.rnd ? BU.rnd(row) : HZ.rand(11); }
  var _q = new THREE.Quaternion(), _up = new V3(0, 1, 0), I4 = new THREE.Matrix4();
  function tsutsu(ctx, a, b, r, cl, o, g) {
    var d = new V3().subVectors(b, a), L = d.length(); if (L < 1e-4) return;
    _q.setFromUnitVectors(_up, d.multiplyScalar(1 / L));
    ctx.K.add(g || T.cyl8, new THREE.Matrix4().compose(a, _q, new V3(r * 2, L, r * 2)), col(cl), o || { kind: 8 });
  }
  function Geo() { this.p = []; }
  Geo.prototype.tri = function (a, b, c) { this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); };
  Geo.prototype.quad = function (a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); };
  Geo.prototype.done = function () {
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.computeVertexNormals();
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(this.p.length / 3 * 2), 2)); return g;
  };
  var HA = (function () { var G = new Geo(); G.tri([-0.5, 0, 0], [0.5, 0, 0], [0, 1, 0]); G.tri([0.5, 0, 0], [-0.5, 0, 0], [0, 1, 0]); G.tri([0, 0, -0.5], [0, 0, 0.5], [0, 1, 0]); G.tri([0, 0, 0.5], [0, 0, -0.5], [0, 1, 0]); return G.done(); })();
  var TSUBU = new THREE.OctahedronGeometry(0.5, 0).toNonIndexed();
  function shamen(id) { var S = HZ.S && HZ.S.chikei; if (!S) return null; for (var i = 0; i < S['斜面'].length; i++) if (S['斜面'][i].id === id) return S['斜面'][i]; return null; }
  function senAt(P, x) {
    if (x <= P[0][0]) return [P[0][1], P[0][2]];
    for (var i = 0; i < P.length - 1; i++) { var a = P[i], b = P[i + 1]; if (x <= b[0]) { var t = (x - a[0]) / (b[0] - a[0]); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; } }
    var e = P[P.length - 1]; return [e[1], e[2]];
  }
  function shamenZ(S, x, y) { var u = senAt(S['上の線'], x), d = senAt(S['下の線'], x), t = (u[1] - y) / (u[1] - d[1]); return u[0] + (d[0] - u[0]) * t; }
  function yuragi(x, s) { return 0.5 + 0.25 * Math.sin(x * 0.11 + s) + 0.15 * Math.sin(x * 0.37 + s * 2.3) + 0.1 * Math.sin(x * 0.93 + s * 5.1); }
  touroku('川の橋', {
    setsumei: '道の橋。"x"・"z": [北, 南]・"はば"・"床"(道の高さ)・"名前"(moji)・"銘板": [北西, 北東, 南西, 南東](moji)・"橋脚の間"・"街灯": true',
    B: function (ctx, row) {
      var x = row.x, za = row.z[0], zb = row.z[1], w = row['はば'] || 10, y = row['床'], L = zb - za, W = ctx.waku(x, y, (za + zb) / 2, 0);
      var KAN = '#7f98a6', KON = '#c9c4b8', KON2 = '#b5b0a5';
      var dt = row['床版の厚さ'] || 0.37, db = -0.03 - dt, kh = row['桁の高さ'] != null ? row['桁の高さ'] : 1.05, kw = row['桁のはば'] || (w - 1.2), kb = db - kh;
      W.box(0, db, 0, w + 0.3, dt, L, KON, { kind: 4, moyou: 'コンクリート', soko: true });
      if (kh > 0) W.box(0, kb, 0, kw, kh, L, KON2, { kind: 4, soko: true });
      [-1, 1].forEach(function (s) {
        if (kh > 0) W.box(s * (w / 2 + 0.05), db - 0.35, 0, 0.3, 0.4, L, '#d8d4ca', { kind: 4, soko: true });
        else W.box(s * (w / 2 + 0.05), db, 0, 0.3, -db + 0.06, L, '#d8d4ca', { kind: 4, soko: true });
        W.box(s * (w / 2 - 0.25), -0.03, 0, 0.5, 0.28, L, '#d6d2c8', { kind: 4 });
        kuchiKukan(row, s, za, zb).forEach(function (q) {
          var a0 = q[0] - (za + zb) / 2, a1 = q[1] - (za + zb) / 2, len = a1 - a0, cz = (a0 + a1) / 2;
          if (len < 0.3) return;
          var n = Math.max(1, Math.round(len / 2.0));
          for (var i = 0; i <= n; i++) W.box(s * (w / 2 - 0.25), 0.25, a0 + len * i / n, 0.09, 0.85, 0.09, KAN, { kind: 8 });
          W.box(s * (w / 2 - 0.25), 1.05, cz, 0.13, 0.08, len + 0.06, KAN, { kind: 8 });
          [0.45, 0.75].forEach(function (yy) { W.box(s * (w / 2 - 0.25), yy, cz, 0.05, 0.04, len, KAN, { kind: 8 }); });
        });
      });
      var MEI = row['銘板'] || [row['名前']];
      [[-L / 2, -1, 0], [-L / 2, 1, 1], [L / 2, -1, 2], [L / 2, 1, 3]].forEach(function (q) {
        var px = q[1] * (w / 2 - 0.3), pz = q[0] + (q[0] < 0 ? 0.3 : -0.3), out = q[0] < 0 ? -1 : 1;
        W.box(px, -0.03, pz, 0.62, 1.35, 0.62, '#cfcac0', { kind: 4 });
        W.box(px, 1.32, pz, 0.74, 0.12, 0.74, '#bdb8ae', { kind: 4 });
        W.geo(T.cone8, px, 1.44, pz, 0.62, 0.16, 0.62, '#bdb8ae', { kind: 4, rot: Math.PI / 8 });
        var id = MEI[q[2]];
        if (id) {
          var rot = out < 0 ? Math.PI : 0, fz = pz + out * 0.315;
          W.box(px, 0.42, fz - out * 0.01, 0.5, 0.72, 0.03, '#6b5a44', { kind: 4 });
          var r = ctx.mojiTate(id), mw = Math.min(0.44, 0.66 * r);
          ctx.moji(id, mw, W.mat(px, 0.78, fz + out * 0.012, 1, 1, 1, rot));
        }
      });
      hashiKyakuList(row).forEach(function (q) {
        var z = q.z, hh = q.hh, bw = q.bw;
        W.box(0, kb - hh, z, bw, hh, 1.3, '#c2bdb2', { kind: 1, moyou: 'コンクリート' });
        [-1, 1].forEach(function (s) { W.geo(T.cyl16, s * bw / 2, kb - hh, z, 1.3, hh, 1.3, '#c2bdb2', { kind: 1 }); });
        W.box(0, kb - 0.3, z, kh > 0 ? kw + 0.2 : bw + 1.3, 0.32, 1.7, '#bcb7ac', { kind: 4, soko: true });
        W.box(0, kb - hh - 0.1, z, bw + 2.0, 0.5, 2.4, '#a9a59a', { kind: 1 });
        if (q.shita) W.box(0, kb - hh + 0.62, z, bw + 1.9, 0.02, 2.6, '#7f8270', { kind: 1 });
      });
      (row['橋の下の地面'] || []).forEach(function (q) {
        var z0 = q[0], z1 = q[1], gy = q[2] + 0.022, hw = w / 2 + 0.2, R = rnd(row), G = new Geo(), G2 = new Geo(), n = Math.max(4, Math.round((z1 - z0) / 4.5));
        var cx = x, ed = [];
        for (var i = 0; i <= n; i++) ed.push([cx - hw - R() * 0.25, z0 + (z1 - z0) * i / n]);
        for (var j = n; j >= 0; j--) ed.push([cx + hw + R() * 0.25, z0 + (z1 - z0) * j / n]);
        for (var k = 0; k < ed.length; k++) { var a = ed[k], b = ed[(k + 1) % ed.length]; G.tri([cx, gy, (z0 + z1) / 2], [a[0], gy, a[1]], [b[0], gy, b[1]]); }
        ctx.K.add(G.done(), I4, col('#a59f88'), { kind: 0, mat: 'kabe3' });
        for (var m = 0; m < (z1 - z0) / 3; m++) {
          var px = cx + (R() - 0.5) * (w - 2), pz = z0 + 1 + R() * (z1 - z0 - 2), r = 0.8 + R() * 1.4, nn = 9;
          for (var t = 0; t < nn; t++) { var a0 = t / nn * Math.PI * 2, a1 = (t + 1) / nn * Math.PI * 2, r0 = r * (0.7 + 0.3 * Math.sin(t * 2.1 + m)), r1 = r * (0.7 + 0.3 * Math.sin((t + 1) * 2.1 + m));
            G2.tri([px, gy + 0.004, pz], [px + Math.cos(a1) * r1, gy + 0.004, pz + Math.sin(a1) * r1 * 1.6], [px + Math.cos(a0) * r0, gy + 0.004, pz + Math.sin(a0) * r0 * 1.6]); }
        }
        ctx.K.add(G2.done(), I4, col('#958e78'), { kind: 0, mat: 'kabe3' });
        var GL = new Geo(), GD = new Geo(), GP = new Geo(), GP2 = new Geo();
        function mura(G, px, pz, r, ex, yy, sd) {
          var nn = 12;
          for (var t = 0; t < nn; t++) { var a0 = t / nn * Math.PI * 2, a1 = (t + 1) / nn * Math.PI * 2, r0 = r * (0.8 + 0.2 * Math.sin(3 * a0 + sd)), r1 = r * (0.8 + 0.2 * Math.sin(3 * a1 + sd));
            G.tri([px, yy, pz], [px + Math.cos(a1) * r1 * ex, yy, pz + Math.sin(a1) * r1], [px + Math.cos(a0) * r0 * ex, yy, pz + Math.sin(a0) * r0]); }
        }
        for (var m2 = 0; m2 < (z1 - z0) * 3; m2++) mura(GL, cx + (R() - 0.5) * (w - 1.0), z0 + 0.6 + R() * (z1 - z0 - 1.2), 0.18 + R() * 0.45, 0.7 + R() * 0.8, gy + 0.006, m2);
        for (var m3 = 0; m3 < (z1 - z0) * 1.5; m3++) mura(GD, cx + (R() - 0.5) * (w - 1.6), z0 + 1 + R() * (z1 - z0 - 2), 0.15 + R() * 0.35, 0.8 + R() * 0.8, gy + 0.008, m3 * 3);
        for (var m4 = 0; m4 < (z1 - z0) * 2.2; m4++) {
          var qx = cx + (R() - 0.5) * (w - 0.8), qz = z0 + 0.5 + R() * (z1 - z0 - 1), nk = 3 + Math.floor(R() * 5);
          for (var k4 = 0; k4 < nk; k4++) {
            var sx = qx + (R() - 0.5) * 0.9, sz = qz + (R() - 0.5) * 0.9, sr = 0.045 + R() * 0.08, an = R() * Math.PI, ca = Math.cos(an) * sr, sa = Math.sin(an) * sr, yy = gy + 0.012, G4 = R() < 0.6 ? GP : GP2;
            G4.tri([sx - ca, yy, sz - sa], [sx + sa * 0.6, yy, sz - ca * 0.6], [sx + ca, yy, sz + sa]); G4.tri([sx - ca, yy, sz - sa], [sx + ca, yy, sz + sa], [sx - sa * 0.6, yy, sz + ca * 0.6]);
          }
        }
        ctx.K.add(GL.done(), I4, col('#bdb398'), { kind: 0, mat: 'kabe3' });
        ctx.K.add(GD.done(), I4, col('#8f8977'), { kind: 0, mat: 'kabe3' });
        ctx.K.add(GP.done(), I4, col('#d2cab3'), { kind: 0, mat: 'kabe3' });
        ctx.K.add(GP2.done(), I4, col('#77715f'), { kind: 0, mat: 'kabe3' });
        var GK = new Geo(), GK2 = new Geo();
        hashiKyakuList(row).forEach(function (hq) {
          if (!hq.shita) return;
          var pz0 = (za + zb) / 2 + hq.z, hx = hq.bw / 2 + 0.65, hz = 0.65, per = 2 * (2 * hx + 2 * hz), nT = Math.round(per / 0.9);
          for (var t = 0; t < nT; t++) {
            var u = (t + R() * 0.6) / nT * per, bx, bz, off = 0.08 + R() * 0.3;
            if (u < 2 * hx) { bx = x - hx + u; bz = pz0 - hz - off; } else if (u < 2 * hx + 2 * hz) { bx = x + hx + off; bz = pz0 - hz + (u - 2 * hx); }
            else if (u < 4 * hx + 2 * hz) { bx = x + hx - (u - 2 * hx - 2 * hz); bz = pz0 + hz + off; } else { bx = x - hx - off; bz = pz0 + hz - (u - 4 * hx - 2 * hz); }
            if (R() < 0.25) continue;
            var nb = 3 + Math.floor(R() * 3), G5 = R() < 0.5 ? GK : GK2;
            for (var b5 = 0; b5 < nb; b5++) {
              var an5 = R() * Math.PI * 2, hb = 0.12 + R() * 0.3, lx = Math.cos(an5) * hb * 0.35, lz = Math.sin(an5) * hb * 0.35, ox = (R() - 0.5) * 0.14, oz = (R() - 0.5) * 0.14, wa = 0.025;
              var A5 = [bx + ox - wa * Math.sin(an5), gy, bz + oz + wa * Math.cos(an5)], B5 = [bx + ox + wa * Math.sin(an5), gy, bz + oz - wa * Math.cos(an5)], C5 = [bx + ox + lx, gy + hb, bz + oz + lz];
              G5.tri(A5, B5, C5); G5.tri(B5, A5, C5);
            }
          }
        });
        [-1, 1].forEach(function (sg) {
          for (var zz = z0 + 0.5; zz < z1 - 0.5; zz += 0.7 + R() * 1.1) {
            if (R() < 0.35) continue;
            var ex = x + sg * (w / 2 + 0.05 + R() * 0.25), nb = 3 + Math.floor(R() * 4), G6 = R() < 0.5 ? GK : GK2;
            for (var b6 = 0; b6 < nb; b6++) {
              var an6 = R() * Math.PI * 2, h6 = 0.15 + R() * 0.35, ox6 = (R() - 0.5) * 0.18, oz6 = (R() - 0.5) * 0.18, wa6 = 0.025;
              var A6 = [ex + ox6 - wa6 * Math.sin(an6), gy, zz + oz6 + wa6 * Math.cos(an6)], B6 = [ex + ox6 + wa6 * Math.sin(an6), gy, zz + oz6 - wa6 * Math.cos(an6)], C6 = [ex + ox6 + Math.cos(an6) * h6 * 0.35, gy + h6, zz + oz6 + Math.sin(an6) * h6 * 0.35];
              G6.tri(A6, B6, C6); G6.tri(B6, A6, C6);
            }
          }
        });
        ctx.K.add(GK.done(), I4, col(fuyu() ? '#9d9070' : '#6f8c4c'), { kind: 0, mat: 'kabe3' });
        ctx.K.add(GK2.done(), I4, col(fuyu() ? '#b3a787' : '#8aa75c'), { kind: 0, mat: 'kabe3' });
      });
      if (row['街灯'] !== false) {
        [[-1, -L / 6], [1, L / 6], [-1, L / 3 + 4], [1, -L / 3 - 4]].forEach(function (q) {
          if (Math.abs(q[1]) > L / 2 - 2) return;
          var px = q[0] * (w / 2 - 0.25);
          W.geo(T.cyl8, px, 0.25, q[1], 0.16, 6.6, 0.16, '#9aa3a8', { kind: 8 });
          W.box(px - q[0] * 0.65, 6.75, q[1], 1.4, 0.08, 0.08, '#9aa3a8', { kind: 8 });
          W.box(px - q[0] * 1.3, 6.6, q[1], 0.55, 0.16, 0.26, '#e8e6df', { kind: 8, kumi: 3 });
          ctx.glow(W.pt(px - q[0] * 1.3, 6.5, q[1]), 1.6, '#fff0c8', 3);
        });
      }
    },
    atari: function (row, AT) {
      var x = row.x, za = row.z[0], zb = row.z[1], w = row['はば'] || 10, y = row['床'];
      if (row['橋の下の地面']) AT.yuka(x, (za + zb) / 2, 0, w - 0.5, zb - za, y, 0.03 + (row['床版の厚さ'] || 0.37));
      [-1, 1].forEach(function (s) { kuchiKukan(row, s, za, zb).forEach(function (q) { if (q[1] - q[0] > 0.05) AT.kabe(x + s * (w / 2 - 0.25), (q[0] + q[1]) / 2, 0, 0.5, q[1] - q[0], y - 0.3, y + 1.1); }); });
      hashiKyakuList(row).forEach(function (q) { if (q.shita) AT.kabe(x, (za + zb) / 2 + q.z, 0, q.bw + 1.3, 1.3, q.g - 0.3, q.top); });
    }
  });
  function hashiKyakuList(row) {
    var x = row.x, za = row.z[0], zb = row.z[1], w = row['はば'] || 10, y = row['床'], L = zb - za, kan = row['橋脚の間'] || 18;
    var dt = row['床版の厚さ'] || 0.37, kh = row['桁の高さ'] != null ? row['桁の高さ'] : 1.05, kw = row['桁のはば'] || (w - 1.2), kb = -0.03 - dt - kh, bw = row['桁のはば'] ? kw - 1.3 : w - 3.2, out = [];
    for (var z = -L / 2 + 6; z < L / 2 - 2; z += kan) {
      var gz = (za + zb) / 2 + z, g = HZ.chikei.H(x, gz);
      if (row['桁のはば']) g = Math.min(g, HZ.chikei.H(x - w / 2 - 1.2, gz), HZ.chikei.H(x + w / 2 + 1.2, gz));
      var hh = y + kb - g + 0.6;
      if (hh < 0.5) continue;
      out.push({ z: z, hh: hh, bw: bw, g: g, top: y + kb, shita: !HZ.chikei.isWater(x - w / 2 - 1.2, gz) && g < y - 1.5 });
    }
    return out;
  }
  function kuchiKukan(row, s, za, zb) {
    var out = [[za + 0.7, zb - 0.7]];
    (row['口'] || []).forEach(function (k) {
      if ((k[0] === '西' ? -1 : 1) !== s) return;
      var nx = [];
      out.forEach(function (q) { if (k[2] <= q[0] || k[1] >= q[1]) nx.push(q); else { if (k[1] > q[0]) nx.push([q[0], k[1]]); if (k[2] < q[1]) nx.push([k[2], q[1]]); } });
      out = nx;
    });
    return out;
  }
  touroku('川の鉄橋', {
    B: function (ctx, row) {
      var za = row.z[0], zb = row.z[1], y = row['床'], W = ctx.waku(row.x, y, (za + zb) / 2, 0), L = zb - za, KE = '#5d6f80', KE2 = '#6b7d8d', REN = '#9a6a52';
      W.box(0, -1.5, 0, 6.6, 0.3, L, KE, { kind: 4 });
      [-3.6, 3.6].forEach(function (sx) {
        W.box(sx, -1.6, 0, 0.18, 1.7, L, KE, { kind: 4 });
        W.box(sx, 0.05, 0, 0.5, 0.08, L, KE2, { kind: 4 });
        W.box(sx, -1.65, 0, 0.5, 0.08, L, KE2, { kind: 4 });
        for (var z = -L / 2 + 1; z < L / 2; z += 2.0) W.box(sx + (sx < 0 ? -0.1 : 0.1), -1.55, z, 0.04, 1.55, 0.12, KE2, { kind: 4 });
        W.box(sx * 1.22, -0.3, 0, 0.08, 1.0, L, KE2, { kind: 8 });
      });
      for (var z2 = -L / 2 + 10; z2 < L / 2; z2 += 24) {
        var g = HZ.chikei.H(row.x, (za + zb) / 2 + z2), hh = y - 1.65 - g + 0.5;
        if (hh < 0.5) continue;
        W.box(0, -1.65 - hh, z2, 5.2, hh, 2.4, REN, { kind: 1, moyou: 'タイル' });
        W.box(0, -1.85, z2, 5.8, 0.25, 2.8, '#b3ab9e', { kind: 1 });
      }
      [-1, 1].forEach(function (s) { var gz = s * (L / 2 - 1.2); W.box(0, -1.65 - 3.4, gz, 8.4, 3.4, 2.6, REN, { kind: 1, moyou: 'タイル' }); W.box(0, -1.85, gz, 8.8, 0.22, 2.9, '#b3ab9e', { kind: 1 }); });
    },
    atari: function (row, AT) { AT.kabe(row.x, (row.z[0] + row.z[1]) / 2, 0, 7.6, row.z[1] - row.z[0], row['床'] - 1.7, row['床'] + 0.13); }
  });
  function goal(ctx, W, gx, s, G, D) {
    var gw = G[0], gh = G[1], WH = '#f4f4ee', NET = '#e6e6e0';
    [-1, 1].forEach(function (t) {
      W.geo(T.cyl8, gx, 0, t * gw / 2, 0.1, gh, 0.1, WH, { kind: 8 });
      tsutsu(ctx, W.pt(gx, gh, t * gw / 2), W.pt(gx + s * D, 0.9, t * gw / 2), 0.035, '#c9ccce');
      tsutsu(ctx, W.pt(gx + s * D, 0, t * gw / 2), W.pt(gx + s * D, 0.9, t * gw / 2), 0.035, '#c9ccce');
      tsutsu(ctx, W.pt(gx, 0.03, t * gw / 2), W.pt(gx + s * D, 0.03, t * gw / 2), 0.03, '#c9ccce');
    });
    tsutsu(ctx, W.pt(gx, gh, -gw / 2 - 0.05), W.pt(gx, gh, gw / 2 + 0.05), 0.05, WH);
    tsutsu(ctx, W.pt(gx + s * D, 0.9, -gw / 2), W.pt(gx + s * D, 0.9, gw / 2), 0.035, '#c9ccce');
    tsutsu(ctx, W.pt(gx + s * D, 0.03, -gw / 2), W.pt(gx + s * D, 0.03, gw / 2), 0.03, '#c9ccce');
    var N = new Geo(), bx = gx + s * D;
    N.quad([bx, 0, -gw / 2], [bx, 0, gw / 2], [bx, 0.9, gw / 2], [bx, 0.9, -gw / 2]);
    N.quad([gx, gh, -gw / 2], [gx, gh, gw / 2], [bx, 0.9, gw / 2], [bx, 0.9, -gw / 2]);
    [-1, 1].forEach(function (t) { var z = t * gw / 2; N.tri([gx, 0, z], [bx, 0, z], [bx, 0.9, z]); N.tri([gx, 0, z], [bx, 0.9, z], [gx, gh, z]); });
    ctx.K.add(N.done(), W.mat(0, 0, 0, 1, 1, 1), col(NET), { mat: 'ami', kind: 8 });
  }
  touroku('川のサッカー場', {
    setsumei: '河川敷のサッカー場。"x": [西, 東]・"z": [北, 南]・"地面"・"ゴール": [はば, 高さ]・"ペナルティ": [奥行き, はば]・"ゴールエリア"・"センターサークル"・"PK"・"ベンチ": [[x, z], …]',
    B: function (ctx, row) {
      var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], y = row['地面'] + 0.03, W = ctx.waku((x0 + x1) / 2, y, (z0 + z1) / 2, 0), L = x1 - x0, D = z1 - z0;
      var G = row['ゴール'] || [5, 2.15], PA = row['ペナルティ'] || [12, 28], GA = row['ゴールエリア'] || [4, 13], CC = row['センターサークル'] || 7, PK = row['PK'] || 8;
      var natsu = kisetsu() === '夏', S1 = natsu ? '#6fa548' : '#8fc062', S2 = natsu ? '#649a40' : '#84b558';
      if (fuyu()) { S1 = '#bfb38c'; S2 = '#b4a881'; }
      if (row['芝の色']) S1 = S2 = row['芝の色'];
      W.box(0, -0.03, 0, L + 6, 0.03, D + 6, S2, { kind: 0 });
      var ns = row['芝の色'] ? 0 : 12; for (var k = 0; k < ns; k += 2) W.box(-L / 2 + L * (k + 0.5) / ns, 0, 0, L / ns, 0.012, D, S1, { kind: 0 });
      function line(ax, az, bx, bz) {
        var dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz); if (len < 0.01) return;
        W.box((ax + bx) / 2, 0.012, (az + bz) / 2, len + 0.1, 0.012, 0.1, '#f2f2ea', { kind: 2, rot: Math.atan2(-dz, dx) });
      }
      function arc(cx, cz, r, a0, a1, n) { for (var i = 0; i < n; i++) { var a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n; line(cx + Math.cos(a) * r, cz + Math.sin(a) * r, cx + Math.cos(b) * r, cz + Math.sin(b) * r); } }
      line(-L / 2, -D / 2, L / 2, -D / 2); line(-L / 2, D / 2, L / 2, D / 2); line(-L / 2, -D / 2, -L / 2, D / 2); line(L / 2, -D / 2, L / 2, D / 2); line(0, -D / 2, 0, D / 2);
      arc(0, 0, CC, 0, Math.PI * 2, 28);
      W.box(0, 0.012, 0, 0.3, 0.012, 0.3, '#f2f2ea', { kind: 2 });
      [-1, 1].forEach(function (s) {
        var gx = s * L / 2;
        line(gx, -PA[1] / 2, gx - s * PA[0], -PA[1] / 2); line(gx, PA[1] / 2, gx - s * PA[0], PA[1] / 2); line(gx - s * PA[0], -PA[1] / 2, gx - s * PA[0], PA[1] / 2);
        line(gx, -GA[1] / 2, gx - s * GA[0], -GA[1] / 2); line(gx, GA[1] / 2, gx - s * GA[0], GA[1] / 2); line(gx - s * GA[0], -GA[1] / 2, gx - s * GA[0], GA[1] / 2);
        W.box(gx - s * PK, 0.012, 0, 0.25, 0.012, 0.25, '#f2f2ea', { kind: 2 });
        [-1, 1].forEach(function (t) {
          var a0 = Math.atan2(0, -s), a1 = Math.atan2(-t, 0); if (a1 - a0 > Math.PI) a1 -= Math.PI * 2; if (a0 - a1 > Math.PI) a1 += Math.PI * 2;
          arc(gx, t * D / 2, 1, a0, a1, 4);
        });
        goal(ctx, W, gx, s, G, 1.5);
      });
      if (row['すりへり'] !== false) {
        var Rs = rnd(row), GS = [new Geo(), new Geo(), new Geo()], SY = [0.0135, 0.0155, 0.0175];
        var blob = function (cx, cz, rx, rz, lv) {
          var ph = Rs() * 6, n = 12, rr = [];
          for (var i = 0; i < n; i++) rr.push(0.78 + 0.22 * Math.sin(i * 1.7 + ph) + (Rs() - 0.5) * 0.18);
          [1.0, 0.7, 0.42].forEach(function (k, j) {
            if (j < lv) return;
            var ox = (Rs() - 0.5) * rx * 0.12, oz = (Rs() - 0.5) * rz * 0.12, y0 = SY[j];
            for (var i = 0; i < n; i++) {
              var a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, r0 = rr[i] * k, r1 = rr[(i + 1) % n] * k;
              GS[j].tri([cx + ox, y0, cz + oz], [cx + ox + Math.cos(a1) * rx * r1, y0, cz + oz + Math.sin(a1) * rz * r1], [cx + ox + Math.cos(a0) * rx * r0, y0, cz + oz + Math.sin(a0) * rz * r0]);
            }
          });
        };
        [-1, 1].forEach(function (s) {
          var gx = s * L / 2;
          blob(gx - s * 3.6, 0, 4.2, 3.6, 0);
          blob(gx - s * 1.3, 0, 1.8, 2.9, 1);
          blob(gx - s * 0.6, (Rs() - 0.5) * 1.2, 0.9, 1.6, 2);
          blob(gx - s * PK, 0, 1.2, 1.0, 1);
          [-1, 1].forEach(function (t) { blob(gx - s * 0.9, t * (D / 2 - 0.9), 1.5, 1.2, 0); });
        });
        blob(0, 0, 3.4, 2.8, 0); blob(0, 0, 1.3, 1.1, 1);
        blob(Rs() * 6 - 3, (Rs() - 0.5) * 8, 2.6, 1.8, 0);
        (row['ベンチ'] || []).forEach(function (b) { blob(b[0] - (x0 + x1) / 2, D / 2 + 0.9, 2.6, 0.8, 0); });
        (row['踏みあと'] || []).forEach(function (f) {
          var dx = f[2] - f[0], dz = f[3] - f[1], len = Math.hypot(dx, dz), m = Math.max(2, Math.round(len / 0.8));
          for (var i = 0; i <= m; i++) blob(f[0] + dx * i / m - (x0 + x1) / 2, f[1] + dz * i / m - (z0 + z1) / 2, f[4] * 0.55, f[4] * 0.55, 0);
        });
        var natsuS = fuyu() ? ['#b09d7c', '#a5906f', '#998468'] : natsu ? ['#9fae5a', '#b8a271', '#a88f63'] : ['#a9b468', '#c4ae80', '#b29a6e'];
        if (fuyu()) {
          var GM = new Geo(), mblob = function (cx, cz, rx, rz) { var ph = Rs() * 6, n = 10; for (var i = 0; i < n; i++) { var a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, r0 = 0.75 + 0.25 * Math.sin(i * 1.9 + ph), r1 = 0.75 + 0.25 * Math.sin((i + 1) * 1.9 + ph); GM.tri([cx, 0.0128, cz], [cx + Math.cos(a1) * rx * r1, 0.0128, cz + Math.sin(a1) * rz * r1], [cx + Math.cos(a0) * rx * r0, 0.0128, cz + Math.sin(a0) * rz * r0]); } };
          [[-0.3, -0.28, 7, 4.5], [0.22, 0.3, 8, 5], [-0.12, 0.32, 5, 3.2], [0.32, -0.3, 6, 3.8], [-0.36, 0.05, 4.5, 6], [0.08, -0.1, 5, 2.6], [0.4, 0.1, 3.5, 5]].forEach(function (q) { mblob(q[0] * L, q[1] * D, q[2], q[3]); });
          ctx.K.add(GM.done(), W.mat(0, 0, 0, 1, 1, 1), col('#9d9f6e'), { kind: 0 });
        }
        GS.forEach(function (g, j) { if (g.p.length) ctx.K.add(g.done(), W.mat(0, 0, 0, 1, 1, 1), col(natsuS[j]), { kind: 0 }); });
      }
      (row['ベンチ'] || []).forEach(function (b) {
        var BW = ctx.waku(b[0], y, b[1], BU.muki(b[2] != null ? b[2] : 180)), bl = 4.5, bd = 1.3;
        [-1, 1].forEach(function (s) { BW.box(s * bl / 2, 0, -bd / 2, 0.08, 2.2, 0.08, '#8a9aa4', { kind: 8 }); BW.box(s * bl / 2, 0, bd / 2, 0.08, 1.9, 0.08, '#8a9aa4', { kind: 8 }); });
        var rm = new THREE.Matrix4().multiplyMatrices(BW.mat(0, 2.05, 0, 1, 1, 1), new THREE.Matrix4().makeRotationX(-Math.PI / 2 - 0.22).multiply(new THREE.Matrix4().makeScale(bl + 0.3, bd + 0.4, 1)));
        ctx.K.add(T.plane, rm, col('#9fc8de'), { mat: 'usui', kind: 5 });
        ctx.K.add(T.plane, BW.mat(0, 1.15, -bd / 2, bl, 1.9, 1), col('#a9cfe2'), { mat: 'usui', kind: 4 });
        [0.16, 2.06].forEach(function (yy) { BW.box(0, yy, -bd / 2, bl, 0.07, 0.07, '#8a9aa4', { kind: 8 }); });
        BW.box(0, 0.42, -0.1, bl - 0.2, 0.06, 0.4, '#6f8796', { kind: 8 });
        for (var p = 0; p < 3; p++) BW.box(-bl / 2 + 0.6 + p * (bl - 1.2) / 2, 0, -0.1, 0.06, 0.42, 0.3, '#6f8796', { kind: 8 });
        (row['水筒'] || []).forEach(function (q) {
          if (row['ベンチ'][q[0]] !== b) return;
          BW.geo(T.cyl8, q[1], 0.48, -0.05, 0.08, 0.2, 0.08, q[2] || '#3b78c2', { kind: 8 });
          BW.geo(T.cyl8, q[1], 0.68, -0.05, 0.07, 0.05, 0.07, '#e9e8e2', { kind: 8 });
          BW.box(q[1], 0.56, -0.05 + 0.041, 0.05, 0.05, 0.005, '#f4f2ea', { kind: 8 });
        });
      });
      var BK = row['ボールかご'];
      if (BK) {
        var KW = ctx.waku(BK[0], row['地面'], BK[1], BU.muki(BK[2] != null ? BK[2] : 180)), dh = 0.32, kc = '#4d5a63';
        KW.box(0, dh - 0.04, 0, 0.66, 0.04, 0.66, '#8a7a62', { kind: 8 });
        [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (q) { KW.box(q[0] * 0.28, 0, q[1] * 0.28, 0.05, dh - 0.04, 0.05, '#7a6b55', { kind: 8 }); });
        var bt = dh, bh = 0.52, bs = 0.56;
        [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (q) { KW.geo(T.cyl8, q[0] * bs / 2, bt, q[1] * bs / 2, 0.025, bh, 0.025, kc, { kind: 8 }); });
        [0, bh].forEach(function (yy) { [-1, 1].forEach(function (s) { KW.box(0, bt + yy, s * bs / 2, bs, 0.025, 0.025, kc, { kind: 8 }); KW.box(s * bs / 2, bt + yy, 0, 0.025, 0.025, bs, kc, { kind: 8 }); }); });
        [[0, bs / 2, 0], [0, -bs / 2, Math.PI], [bs / 2, 0, Math.PI / 2], [-bs / 2, 0, -Math.PI / 2]].forEach(function (q) { ctx.K.add(T.plane, KW.mat(q[0], bt + bh / 2, q[1], bs, bh, 1, q[2]), col('#3f4a52'), { mat: 'ami', kind: 8 }); });
        var Rb = rnd(row);
        [[-0.13, -0.13, 0], [0.13, -0.12, 0], [-0.12, 0.13, 0], [0.13, 0.13, 0], [0, 0, 1], [-0.12, 0.02, 2], [0.1, -0.06, 2], [-0.02, 0.12, 3]].forEach(function (q, i) {
          KW.geo(T.ball, q[0], bt + 0.11 + q[2] * 0.12, q[1], 0.22, 0.22, 0.22, i % 3 === 2 ? '#2f4f8a' : '#f2f1ea', { kind: 8 });
        });
      }
      (row['コーン'] || []).forEach(function (q) {
        var cy = row['地面'] + 0.03;
        ctx.K.add(T.cone8, new THREE.Matrix4().compose(new V3(q[0], cy, q[1]), new THREE.Quaternion(), new V3(0.2, 0.3, 0.2)), col('#f07a2a'), { kind: 8 });
        ctx.K.add(T.cyl8, new THREE.Matrix4().compose(new V3(q[0], cy, q[1]), new THREE.Quaternion(), new V3(0.26, 0.025, 0.26)), col('#e46f22'), { kind: 8 });
        ctx.K.add(T.cyl8, new THREE.Matrix4().compose(new V3(q[0], cy + 0.15, q[1]), new THREE.Quaternion(), new V3(0.112, 0.05, 0.112)), col('#f4f2ea'), { kind: 8 });
      });
    },
    atari: function (row, AT) {
      var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], y = row['地面'], G = row['ゴール'] || [5, 2.15];
      [x0, x1].forEach(function (gx) { [-G[0] / 2, G[0] / 2].forEach(function (o) { AT.hashira(gx, (z0 + z1) / 2 + o, 0.08, y, y + G[1]); }); });
      (row['ベンチ'] || []).forEach(function (b) { AT.kabe(b[0], b[1], BU.muki(b[2] != null ? b[2] : 180), 4.6, 1.4, y, y + 2.2); });
    }
  });
  touroku('川の腰かけ', {
    setsumei: '腰かけられるコンクリートの段。"x"・"z"・"向き"(座った人の顔の向き)・"長さ"・"地面"・"段": [[高さ, 奥行き], …]',
    B: function (ctx, row) {
      var y = row['地面'], L = row['長さ'] || 3.6, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), DAN = row['段'] || [[0.35, 0.45], [0.7, 0.45]], d0 = 0;
      DAN.forEach(function (q, i) {
        var zc = 0.0 - d0 - q[1] / 2;
        W.box(0, -0.15, zc + DAN.reduce(function (s, r) { return s + r[1]; }, 0) / 2, L, q[0] + 0.15, q[1], i ? '#bdb8ac' : '#c6c1b5', { kind: 3, moyou: 'コンクリート' });
        W.box(0, q[0] - 0.02, zc + DAN.reduce(function (s, r) { return s + r[1]; }, 0) / 2 + q[1] / 2 - 0.04, L, 0.02, 0.08, '#d4cfc4', { kind: 8 });
        d0 += q[1];
      });
      W.box(0, 0.01, DAN.reduce(function (s, r) { return s + r[1]; }, 0) / 2 + 0.35, L + 0.4, 0.012, 0.7, '#8c8672', { kind: 0 });
    },
    atari: function (row, AT) {
      var y = row['地面'], L = row['長さ'] || 3.6, rot = BU.muki(row['向き']), DAN = row['段'] || [[0.35, 0.45], [0.7, 0.45]], tot = DAN.reduce(function (s, r) { return s + r[1]; }, 0), d0 = 0, c = Math.cos(rot), s = Math.sin(rot);
      DAN.forEach(function (q) {
        var lz = tot / 2 - d0 - q[1] / 2;
        AT.kabe(row.x + lz * s, row.z + lz * c, rot, L, q[1], y - 0.3, y + q[0]);
        d0 += q[1];
      });
    }
  });
  touroku('川の防球ネット', {
    B: function (ctx, row) {
      var P = row['線'], h = row['高さ'] || 5, y = row['地面'];
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 4));
        for (var k = 0; k <= n; k++) { var px = a[0] + (b[0] - a[0]) * k / n, pz = a[1] + (b[1] - a[1]) * k / n; ctx.K.add(T.cyl8, new THREE.Matrix4().compose(new V3(px, y, pz), new THREE.Quaternion(), new V3(0.14, h, 0.14)), col('#6d8475'), { kind: 8 }); }
        var m = new THREE.Matrix4().compose(new V3((a[0] + b[0]) / 2, y + h / 2, (a[1] + b[1]) / 2), new THREE.Quaternion().setFromAxisAngle(_up, Math.atan2(-(b[1] - a[1]), b[0] - a[0])), new V3(L, h, 1));
        ctx.K.add(T.plane, m, col('#5f7a69'), { mat: 'ami', kind: 8 });
        ctx.bou(new V3(a[0], y + h, a[1]), new V3(b[0], y + h, b[1]), 0.06, '#6d8475');
      }
    },
    atari: function (row, AT) { var y = row['地面'], h = row['高さ'] || 5; AT.sen(row['線'], 0.1, function () { return y - 0.2; }, function () { return y + h; }); }
  });
  touroku('川のバックネット', {
    B: function (ctx, row) {
      var y = row['地面'], W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), h = row['高さ'] || 6, w = row['はば'] || 6;
      [[-w * 0.9, -w * 0.45, 0.6], [0, 0, 0], [w * 0.9, -w * 0.45, -0.6]].forEach(function (q) {
        ctx.K.add(T.plane, W.mat(q[0], h / 2, q[1], w, h, 1, q[2]), col('#5f7a69'), { mat: 'ami', kind: 8 });
        [-1, 1].forEach(function (s) { W.geo(T.cyl8, q[0] + s * w / 2 * Math.cos(q[2]), 0, q[1] - s * w / 2 * Math.sin(q[2]), 0.16, h, 0.16, '#6d8475', { kind: 8 }); });
        W.box(q[0], h - 0.05, q[1], w, 0.08, 0.08, '#6d8475', { kind: 8, rot: q[2] });
        W.box(q[0], 0, q[1], w, 0.6, 0.08, '#7d9384', { kind: 8, rot: q[2] });
      });
    },
    atari: function (row, AT) {
      var y = row['地面'], w = row['はば'] || 6, rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot);
      [[-w * 0.9, -w * 0.45, 0.6], [0, 0, 0], [w * 0.9, -w * 0.45, -0.6]].forEach(function (q) { AT.kabe(row.x + q[0] * c + q[1] * s, row.z - q[0] * s + q[1] * c, rot + q[2], w, 0.1, y, y + (row['高さ'] || 6)); });
    }
  });
  touroku('川の土のグラウンド', {
    B: function (ctx, row) {
      var y = row['地面'] + 0.025, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), a = row['大きさ'] || 24;
      W.box(0, 0, 0, a, 0.015, a, '#c9b38b', { kind: 0, rot: Math.PI / 4 });
      W.box(0, 0.015, 0, a * 0.5, 0.01, a * 0.5, fuyu() ? '#bcb18f' : '#9cbf68', { kind: 0, rot: Math.PI / 4 });
      W.geo(T.cyl16, 0, 0.015, 0, 3.2, 0.06, 3.2, '#c4ad84', { kind: 0 });
    }
  });
  touroku('川の小屋', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), L = row['長さ'] || 2.7, D = row['奥行き'] || 1.8, H = row['高さ'] || 2.2, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), c = row['壁'] || '#7f9a8a';
      W.box(0, 0, 0, L + 0.1, 0.12, D + 0.1, '#b5b0a5', { kind: 1 });
      W.box(0, 0.12, 0, L, H, D, c, { kind: 4, moyou: '波板' });
      W.box(0, 0.12 + H, 0, L + 0.25, 0.12, D + 0.3, '#8e9a92', { kind: 5 });
      W.men('f', D / 2 + 0.01, -L * 0.22, 0.15, L * 0.42, H - 0.3, '#a8b8ae', { kind: 4 });
      W.men('f', D / 2 + 0.012, L * 0.2, 0.15, L * 0.42, H - 0.3, '#a2b2a8', { kind: 4 });
      W.box(0, 0.12 + H * 0.5, D / 2 + 0.03, 0.08, 0.14, 0.03, '#d8d4c9', { kind: 8 });
    },
    atari: function (row, AT) { AT.hakoAtari({ x: row.x, z: row.z, '向き': row['向き'], '長さ': (row['長さ'] || 2.7) + 0.2, '奥行き': (row['奥行き'] || 1.8) + 0.2, '高さ': row['高さ'] || 2.2, '地面': row['地面'] }); }
  });
  touroku('川の仮設トイレ', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), c = row['色'] || '#6f9cc0';
      W.box(0, 0, 0, 0.95, 0.12, 1.15, '#d8d6cf', { kind: 4 });
      W.box(0, 0.12, 0, 0.9, 2.1, 1.1, c, { kind: 4 });
      W.box(0, 2.22, 0, 1.0, 0.14, 1.2, '#f0eee8', { kind: 5 });
      W.men('f', 0.56, 0, 0.15, 0.7, 1.85, '#5f8cb0', { kind: 4 });
      W.box(0.22, 1.1, 0.57, 0.12, 0.05, 0.02, '#e05a4a', { kind: 8 });
    },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.0, 1.2, row['地面'] - 0.2, row['地面'] + 2.4); }
  });
  touroku('川の看板', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), w = row['はば'] || 1.4, h = row['たけ'] || 0.9, b = row['下'] || 0.9;
      [-1, 1].forEach(function (s) { W.box(s * (w / 2 - 0.08), -0.3, -0.03, 0.07, b + h + 0.3, 0.07, '#9aa2a6', { kind: 8 }); });
      W.box(0, b, 0, w, h, 0.04, '#f2f0ea', { kind: 8 });
      if (row['字']) { var r = ctx.mojiTate(row['字']), mw = Math.min(w * 0.94, (h * 0.9) * r); ctx.moji(row['字'], mw, W.mat(0, b + h / 2, 0.025, 1, 1, 1)); }
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), row['はば'] || 1.4, 0.12, y, y + 2); }
  });
  touroku('川の樋門', {
    setsumei: '堤防の樋門。"x"・"斜面"(chikei の id)・"はば"・"上"(開閉機の高さ)',
    B: function (ctx, row) {
      var S = shamen(row['斜面']); if (!S) return;
      var x = row.x, top = senAt(S['上の線'], x), zt = top[0], yt = top[1], y0 = row['足もと'] || 0.2, zf = shamenZ(S, x, y0 + 0.6), w = row['はば'] || 3.2, hu = row['上'] || 6.2;
      var dir = senAt(S['下の線'], x)[0] > zt ? 1 : -1, W = ctx.waku(x, y0, zf, dir > 0 ? 0 : Math.PI), KON = '#c4bfb4';
      W.box(0, -0.6, 0, w + 3.2, 2.6, 0.6, KON, { kind: 1, moyou: 'コンクリート' });
      W.men('f', 0.31, 0, 0.1, w - 1.0, 1.5, '#3a4046', { kind: 4 });
      [-1, 1].forEach(function (s) {
        W.box(s * (w / 2 + 1.6), -0.6, -1.4, 0.5, 2.0, 2.6, KON, { kind: 1, rot: s * 0.35 });
        W.box(s * (w / 2 - 0.1), -0.6, 0.55, 0.55, hu + 0.6, 0.55, KON, { kind: 4, moyou: 'コンクリート' });
      });
      W.box(0, 0.05, 0.55, w - 0.7, 1.3, 0.12, '#6f8795', { kind: 4 });
      W.box(0, hu, 0.55, w + 0.6, 0.35, 1.1, KON, { kind: 4 });
      W.box(0, hu + 0.35, 0.5, 1.2, 0.8, 0.6, '#7d98a6', { kind: 8 });
      W.geo(T.cyl16, 0.75, hu + 0.55, 0.5, 0.5, 0.08, 0.5, '#c8573e', { kind: 8, rx: Math.PI / 2 });
      [-1, 1].forEach(function (s) { W.box(s * (w / 2 + 0.25), hu + 0.35, 0.55, 0.04, 1.0, 1.1, '#9aa7ae', { kind: 8 }); });
      var back = -(Math.abs(zf - zt) + 0.2), yb = yt - y0;
      [-0.5, 0.5].forEach(function (s) {
        tsutsu(ctx, W.pt(s, hu + 0.35, 0.05), W.pt(s, yb + 0.1, back), 0.04, '#9aa7ae');
        tsutsu(ctx, W.pt(s, hu + 1.3, 0.05), W.pt(s, yb + 1.05, back), 0.03, '#9aa7ae');
      });
      var L2 = Math.hypot(back - 0.05, yb - hu - 0.25), ang = Math.atan2(hu + 0.35 - yb, -back);
      var m = new THREE.Matrix4().multiplyMatrices(W.mat(0, (hu + 0.35 + yb) / 2, back / 2, 1, 1, 1), new THREE.Matrix4().makeRotationX(-ang).multiply(new THREE.Matrix4().makeScale(1.0, 0.1, L2)).multiply(new THREE.Matrix4().makeTranslation(0, -0.5, 0)));
      ctx.K.add(T.box, m, col('#a9b3b8'), { kind: 8 });
    },
    atari: function (row, AT) {
      var S = shamen(row['斜面']); if (!S) return;
      var x = row.x, y0 = row['足もと'] || 0.2, zf = shamenZ(S, x, y0 + 0.6), w = row['はば'] || 3.2;
      AT.kabe(x, zf, 0, w + 3.4, 1.2, y0 - 0.6, y0 + (row['上'] || 6.2) + 1.2);
    }
  });
  touroku('川の水位の目盛り', {
    B: function (ctx, row) {
      var y = row['地面'] != null ? row['地面'] : 0, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), h = row['たけ'] || 4;
      W.box(0, -0.5, -0.06, 0.12, h + 0.5, 0.12, '#9aa2a6', { kind: 8 });
      W.box(0, 0, 0.02, 0.26, h, 0.02, '#f2f1ec', { kind: 8 });
      for (var k = 0; k < h * 5; k++) { var big = k % 5 === 0; W.box(big ? 0 : -0.06, k * 0.2 + 0.02, 0.035, big ? 0.24 : 0.12, 0.04, 0.01, k >= 15 ? '#c8453a' : '#2f3236', { kind: 8 }); }
    }
  });
  touroku('川の護岸', {
    setsumei: '斜面の下の護岸ブロック。"斜面"(chikei の id)・"x": [西, 東]・"高さ": [下, 上]・"天端"(上に笠のコンクリート)',
    B: function (ctx, row) {
      var S = shamen(row['斜面']); if (!S) return;
      var x0 = row.x[0], x1 = row.x[1], ya = row['高さ'][0], yb = row['高さ'][1], st = 3, G1 = new Geo(), G2 = new Geo(), G3 = new Geo(), ym = Math.min(yb, ya + 0.55);
      function P(x, y, up) { return [x, y + 0.035 + (up || 0), shamenZ(S, x, y)]; }
      for (var x = x0; x < x1 - 0.01; x += st) {
        var xa = x, xb = Math.min(x1, x + st);
        G2.quad(P(xa, ya), P(xb, ya), P(xb, ym), P(xa, ym));
        G1.quad(P(xa, ym), P(xb, ym), P(xb, yb), P(xa, yb));
        if (row['天端']) { var za = shamenZ(S, xa, yb), zb = shamenZ(S, xb, yb), d = (za < shamenZ(S, xa, ya)) ? -0.4 : 0.4; G3.quad([xa, yb + 0.06, za], [xb, yb + 0.06, zb], [xb, yb + 0.06, zb + d], [xa, yb + 0.06, za + d]); }
      }
      function mu(G) { var g = G.done(), uv = g.attributes.uv.array, p = g.attributes.position.array; for (var i = 0; i < uv.length / 2; i++) { uv[i * 2] = p[i * 3]; uv[i * 2 + 1] = p[i * 3 + 2]; } return g; }
      ctx.K.add(mu(G1), I4, col(row['色'] || '#c2beb2'), { kind: 1, mat: 'kabe2', moyou: '間知ブロック' });
      ctx.K.add(mu(G2), I4, col('#8f9c84'), { kind: 1, mat: 'kabe2', moyou: '間知ブロック' });
      if (row['天端']) ctx.K.add(mu(G3), I4, col('#cfcac0'), { kind: 1, mat: 'kabe2' });
    }
  });
  touroku('川の葦', {
    setsumei: '水ぎわの葦のかたまり。"斜面"・"x": [西, 東]・"高さ": 生える高さ(水面の少し上)・"多さ"(0〜1)',
    B: function (ctx, row) {
      var S = shamen(row['斜面']); if (!S) return;
      var R = rnd(row), x0 = row.x[0], x1 = row.x[1], yh = row['高さ'] || 0.5, ooi = row['多さ'] || 0.5, nat = kisetsu() === '夏', seed = R() * 10;
      var C = nat ? ['#5f8a3c', '#4f7a34', '#6f9a44'] : ['#7fa04c', '#93b25a', '#6f9444'], HO = nat ? '#8a9a52' : '#b8b07a';
      if (fuyu()) C = ['#b8a57c', '#a99670', '#c6b68e'];
      for (var x = x0; x < x1; x += 0.7 + R() * 1.1) {
        if (yuragi(x, seed) < 1 - ooi) continue;
        var n = 14 + (R() * 10 | 0), cz = shamenZ(S, x, yh + (R() - 0.5) * 0.3), lean = (R() - 0.5) * 0.6;
        for (var k = 0; k < n; k++) {
          var bx = x + (R() - 0.5) * 1.1, bz = cz + (R() - 0.5) * 0.6, by = HZ.chikei.H(bx, bz), hh = ((nat ? 1.5 : 1.0) + R() * 0.7) * (1 - Math.abs(bx - x) * 0.4);
          var tip = new V3(bx + lean + (R() - 0.5) * 0.35, by + hh, bz + (R() - 0.5) * 0.35);
          var fu = 0.05 + R() * 0.03, ir = C[(R() * 3) | 0];
          if (by > yh + 1.2) continue;
          tsutsu(ctx, new V3(bx, by - 0.1, bz), tip, fu, ir, { kind: 7, mat: 'kabe2' }, HA);
          if (nat && R() < 0.35) ctx.K.add(TSUBU, new THREE.Matrix4().compose(tip, new THREE.Quaternion(), new V3(0.08, 0.28, 0.08)), col(HO), { kind: 7 });
        }
      }
    }
  });
  touroku('川の中の石', {
    B: function (ctx, row) {
      var R = rnd(row), y = row['水面'] != null ? row['水面'] : 0.35;
      (row['点'] || []).forEach(function (p) {
        var s = p[2] || 0.8, m = new THREE.Matrix4().compose(new V3(p[0], y + s * 0.02, p[1]), new THREE.Quaternion().setFromAxisAngle(_up, R() * 6), new V3(s * (1 + R() * 0.5), s * 0.45, s));
        ctx.K.add(T.ball0, m, col(R() < 0.5 ? '#9a978e' : '#8a877f'), { kind: 1 });
      });
    }
  });
  touroku('川の土手の花', {
    setsumei: '土手の斜面の草花。"斜面"・"x": [西, 東]・"高さ": [下, 上](斜面の中の高さ)・"多さ"',
    B: function (ctx, row) {
      var S = shamen(row['斜面']); if (!S) return;
      if (fuyu()) return;
      var R = rnd(row), x0 = row.x[0], x1 = row.x[1], ya = row['高さ'][0], yb = row['高さ'][1], ooi = row['多さ'] || 0.5, nat = kisetsu() === '夏', seed = R() * 20;
      for (var x = x0; x < x1; x += 1.2 + R() * 2.4) {
        if (yuragi(x, seed) < 1 - ooi) continue;
        var cy = ya + (yb - ya) * R(), cz = shamenZ(S, x, cy), kind = R();
        var nn = 8 + (R() * 14 | 0);
        for (var k = 0; k < nn; k++) {
          var fx = x + (R() + R() - 1) * 1.5, fz = cz + (R() + R() - 1) * 1.6, fy = HZ.chikei.H(fx, fz);
          if (fy > cy + 2.2) continue;
          if (!nat && kind < 0.14) {
            var hh = 0.45 + R() * 0.35;
            tsutsu(ctx, new V3(fx, fy - 0.05, fz), new V3(fx, fy + hh, fz), 0.06, '#6f9a44', { kind: 7, mat: 'kabe2' }, HA);
            for (var hn = 0; hn < 3; hn++) ctx.K.add(TSUBU, new THREE.Matrix4().compose(new V3(fx + (R() - 0.5) * 0.12, fy + hh + 0.02 + hn * 0.07, fz + (R() - 0.5) * 0.12), new THREE.Quaternion(), new V3(0.09, 0.08, 0.09)), col(R() < 0.5 ? '#f0d24a' : '#e8c83a'), { kind: 7 });
          } else if (nat && kind < 0.55) {
            ctx.K.add(TSUBU, new THREE.Matrix4().compose(new V3(fx, fy + 0.05, fz), new THREE.Quaternion().setFromAxisAngle(_up, R() * 6), new V3(0.55, 0.32 + R() * 0.2, 0.5)), col(R() < 0.5 ? '#5f9040' : '#548538'), { kind: 7 });
          } else {
            ctx.K.add(TSUBU, new THREE.Matrix4().compose(new V3(fx, fy + (nat ? 0.35 : 0.06), fz), new THREE.Quaternion(), new V3(0.12, 0.08, 0.12)), col(nat ? '#f4f1e4' : '#f2f0e6'), { kind: 7 });
            if (nat) tsutsu(ctx, new V3(fx, fy, fz), new V3(fx, fy + 0.33, fz), 0.04, '#5f8a3c', { kind: 7, mat: 'kabe2' }, HA);
          }
        }
      }
    }
  });
  ['川の葦', '川の土手の花', '川の中の石', '川の水位の目盛り', '川の看板'].forEach(function (n) { if (BU.defs[n]) BU.defs[n].C = function () { }; });
  touroku('川の土手の階段', {
    setsumei: '堤防の斜面の階段。"上": [x, z, 高さ]・"下": [x, z, 高さ]・"はば"・"段"',
    B: function (ctx, row) {
      var a = row['下'], b = row['上'], w = row['はば'] || 1.8, n = row['段'] || 15, dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), rot = Math.atan2(dx, dz);
      var W = ctx.waku(a[0], a[2], a[1], rot);
      for (var k = 0; k < n; k++) {
        var z0 = L * k / n, y1 = (b[2] - a[2]) * (k + 1) / n;
        W.box(0, y1 - 0.5 - (b[2] - a[2]) / n, z0 + L / n / 2, w, 0.5 + (b[2] - a[2]) / n, L / n + 0.01, '#c9c5bb', { kind: 3, moyou: 'コンクリート' });
      }
      [-1, 1].forEach(function (s) {
        W.box(s * (w / 2 + 0.12), -0.4, L / 2, 0.24, 0.4 + 0.15, L + 0.3, '#bdb8ae', { kind: 1 });
        var hb = (b[2] - a[2]);
        tsutsu(ctx, W.pt(s * (w / 2 + 0.12), 0.95, 0), W.pt(s * (w / 2 + 0.12), hb + 0.95, L), 0.03, '#9aa7ae');
        [0, 0.5, 1].forEach(function (t) { tsutsu(ctx, W.pt(s * (w / 2 + 0.12), hb * t, L * t), W.pt(s * (w / 2 + 0.12), hb * t + 0.95, L * t), 0.03, '#9aa7ae'); });
      });
    },
    atari: function (row, AT) {
      var a = row['下'], b = row['上'], w = row['はば'] || 1.8, n = row['段'] || 15;
      AT.kaidan([a[0], a[1], a[2]], [b[0], b[1], b[2]], w, n);
    }
  });
})();
