(function () {
  'use strict';
  var HZ = window.HZ, N = HZ && HZ.naka, SN = N && N.shoutengai, E = N && N.e;
  if (!N || !SN) return;
  function hata(id) { var J = HZ.S && HZ.S.naka && HZ.S.naka[id]; return !!(J && J['差しかえ'] && J['差しかえ'].kuwashii); }
  function ji(id, d) { var M = HZ.S && HZ.S.moji && HZ.S.moji['字'], m = M && M[id]; return m && m['字'] != null ? String(m['字']) : d; }
  var KAGU = {
    ekimae_conbini: [[2.52, 0.34, 0.66, 0.54, 1.5], [0.4, 3.99, 0.34, 0.34, 0.9], [0.5, 0.36, 0.26, 0.26, 0.5]],
    ekimae_juku: [[6.78, 2.0, 0.34, 1.5, 0.95], [5.2, 3.68, 0.36, 0.36, 1.0], [0.32, 3.45, 0.5, 0.9, 1.25], [5.37, 13.9, 0.34, 1.5, 1.2], [6.3, 15.75, 0.9, 0.34, 0.8]],
    shoutengai_yaoya: [], shoutengai_shoten: []
  };
  Object.keys(KAGU).forEach(function (id) {
    if (!hata(id)) return; var J = HZ.S.naka[id]; J['家具'] = (J['家具'] || []).slice();
    KAGU[id].forEach(function (f) { J['家具'].push({ u: f[0], v: f[1], '幅': f[2], '奥行き': f[3], '高さ': f[4] }); });
  });
  function tsutsumu(id, saki, nuku, tasu, yo) {
    if (!hata(id)) return;
    if (N.heya[id]) { N.heya[id] = kaburu(N.heya[id], id, saki, nuku, tasu, yo); return; }
    Object.defineProperty(N.heya, id, { configurable: true, enumerable: true, get: function () { }, set: function (moto) {
      Object.defineProperty(N.heya, id, { configurable: true, enumerable: true, writable: true, value: kaburu(moto, id, saki, nuku, tasu, yo) });
    } });
  }
  function kaburu(moto, id, saki, nuku, tasu, yo) {
    return SN.nido(function (S) {
      if (S.o) S.o.saibu = 0;
      SN.atlas(S); saki(S.A);
      var heya0 = S.heya;
      if (nuku) S.heya = function (b, n) {
        var k = heya0(b, n), men0 = k.men, box0 = k.box; if (!k.A) return k;
        k.men = function (x, y, z, w, h, o) { return nuku.men && nuku.men(o || {}, w, h) ? k : men0.apply(k, arguments); };
        k.box = function (x, y, z, w, h, d, o) { return nuku.box && nuku.box(w, h, d, y) ? k : box0.apply(k, arguments); };
        k._modosu = function () { delete k.men; delete k.box; delete k._modosu; }; return k;
      };
      var spec = moto(S); S.heya = heya0; S.kumi.forEach(function (k) { if (k._modosu) k._modosu(); });
      var q = dou(S, id); tasu(q, S); q.M.lamps.forEach(function (l) { spec.lamps.push(l); });
      var j0 = spec.jikan;
      spec.jikan = function (t) {
        var K = j0(t), y = yo || {}; if (t !== 'yoru' && t !== 'tasogare') return K;
        if (t === 'yoru') { K.sora = '#a39cab'; K.yuka = '#75685f'; K.k = y.k || 0.66; } else K.k = Math.max(K.k, 0.7);
        for (var i in K.sw) K.sw[i] *= t === 'yoru' ? (y.sw || 1.35) : 1.15; return K;
      };
      return spec;
    });
  }
  function koi(c, f) { var r = N.rgb(c); return '#' + [0, 1, 2].map(function (i) { var h = Math.max(0, Math.min(255, Math.round(r[i] * 255 * f))).toString(16); return h.length < 2 ? '0' + h : h; }).join(''); }
  function T(g, s, x, y, px, c, max, o) { o = o || {}; E.ji(g, s, x, y, px, c, { align: o.al || 'center', base: 'middle', font: o.te ? N.FONT_TE : N.FONT, w: o.w || 800, max: max }); }
  function tate(g, s, x, y, px, c, dy) { for (var i = 0; i < s.length; i++) { var ch = s.charAt(i); if (ch === 'ー') { g.fillStyle = c; g.fillRect(x - px * 0.06, y + i * dy - px * 0.36, px * 0.12, px * 0.72); } else T(g, ch, x, y + i * dy, px, c, px * 1.1); } }
  function kaku(g, c, x, y, w, h, r) { g.fillStyle = c; E.kadomaru(g, x, y, w, h, r); g.fill(); }
  function maru(g, c, x, y, rx, ry, k) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, k || 0, 0, 7); g.fill(); }
  var MASU = {};
  function masu(A, name, nx, ny, w, h, f) { MASU[name] = [nx, ny]; A.add(name, nx * w, ny * h, function (g) { for (var i = 0; i < nx * ny; i++) { g.save(); g.translate((i % nx) * w, ((i / nx) | 0) * h); g.beginPath(); g.rect(0, 0, w, h); g.clip(); f(g, w, h, i); g.restore(); } }, 1, true); }
  function uv(name, i, x0, x1, y0, y1) {
    var m = MASU[name], c = i % m[0], r = ((i / m[0]) | 0) % m[1], e = 0.012; x0 = x0 == null ? e : x0; x1 = x1 == null ? 1 - e : x1; y0 = y0 == null ? e : y0; y1 = y1 == null ? 1 - e : y1;
    var a = (c + x0) / m[0], b = (c + x1) / m[0], lo = 1 - (r + 1 - y0) / m[1], hi = 1 - (r + 1 - y1) / m[1]; return [[a, lo], [b, lo], [b, hi], [a, hi]];
  }
  function dou(S, id) {
    var M = SN.mise(S, id), A = S.A, R = N.rand(id.length * 977 + 31), q = { M: M, A: A, R: R, su: M.su, k: null }, pn = 0;
    q.heya = function (bit, nm) { q.k = S.kumi.filter(function (k) { return k.name === nm; })[0] || S.heya(bit, nm); };
    q.yr = function (a) { return (R() - 0.5) * 2 * a; }; q.pick = function (L) { return L[(R() * L.length) | 0]; };
    q.b = function (u0, u1, y0, y1, v0, v1, c, o) { o = o || {}; o.c = c; if (o.sita == null) o.sita = 0.12; if (o.kado == null) o.kado = 0; M.box(q.k, Math.min(u0, u1), Math.max(u0, u1), y0, y1, Math.min(v0, v1), Math.max(v0, v1), o); };
    q.t = function (u, y, v, r, h, c, o) { o = o || {}; o.c = c; if (!o.n) o.n = 8; M.tsutsu(q.k, u, y, v, r, h, o); };
    q.m = function (u, y, v, ru, ry, rv, c, o) { o = o || {}; o.c = c; if (!o.n) o.n = 6; M.tama(q.k, u, y, v, ru, ry, rv, o); };
    q.men = function (u, y, v, w, h, mk, o) { M.men(q.k, u, y, v, w, h, mk, o || {}); };
    q.kage = function (u0, u1, v0, v1, a, y) { M.kage(q.k, u0, u1, v0, v1, a == null ? 0.3 : a, y); };
    q.patch = function (u, v, w, d, c, a, rz) { q.men(u, 0.0033 + (pn++ % 6) * 0.0004, v, w, d, 'ue', { c: c, a: a, mat: 'tr', t: 'wa', rz: rz || 0 }); };
    q.simi = function (u, y, v, w, h, mk, c, a) { q.men(u, y, v, w, h, mk, { c: c, a: a, mat: 'tr', t: 'wa' }); };
    q.bou = function (a, b, r, c, o) {
      var x0 = M.X(a[0]), z0 = M.Z(a[2]), dx = M.X(b[0]) - x0, dy = b[1] - a[1], dz = M.Z(b[2]) - z0, L = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.001;
      o = o || {}; o.c = c; o.n = o.n || 5; o.rx = Math.acos(Math.max(-1, Math.min(1, dy / L))); o.ry = Math.atan2(dx, dz); q.k.tsutsu(x0, a[1], z0, r, L, o);
    };
    q.f = function (mk, c) {
      var su = M.su, f = { mk: mk, s: { kita: -su, minami: su, mae: -su, oku: su }[mk] };
      f.p = function (a, d) { return mk === 'kita' ? [a, c + d] : mk === 'minami' ? [a, c - d] : mk === 'mae' ? [c - d, a] : [c + d, a]; };
      f.w = function (a, y, d) { var p = f.p(a, d); return [M.X(p[0]), y, M.Z(p[1])]; };
      f.q = function (P, nh, col, o) {
        if (!q.k.A) return; o = o || {};
        var W = P.map(function (p) { return f.w(p[0], p[1], p[2]); }), U = o.uv || [[0.02, 0.02], [0.98, 0.02], [0.98, 0.98], [0.02, 0.98]], a = W[0], b = W[1], d = W[3];
        if (Math.abs(a[0] - d[0]) + Math.abs(a[1] - d[1]) + Math.abs(a[2] - d[2]) < 1e-6) d = W[2];
        var e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], x = e1[1] * e2[2] - e1[2] * e2[1], y = e1[2] * e2[0] - e1[0] * e2[2], z = e1[0] * e2[1] - e1[1] * e2[0], l = Math.sqrt(x * x + y * y + z * z) || 1;
        var h0 = f.w(0, 0, 0), h1 = f.w(nh[0], nh[1], nh[2]);
        if (x * (h1[0] - h0[0]) + y * (h1[1] - h0[1]) + z * (h1[2] - h0[2]) < 0) { W = [W[1], W[0], W[3], W[2]]; U = [U[1], U[0], U[3], U[2]]; x = -x; y = -y; z = -z; }
        var cc = typeof col === 'string' ? N.rgb(col) : col.map(function (c1) { return N.rgb(c1); });
        q.k.b[o.mat || 'op'].quad(W, x / l, y / l, z / l, U, A.get(o.t || 'shiro').rect, cc, o.a == null ? 1 : o.a, o.e || 0, q.k.bit, q.k.J());
      };
      f.hako = function (a, w, y, h, d0, d1, t, i, c, o) {
        o = o || {}; var l = a - f.s * w / 2, r = a + f.s * w / 2, k2 = koi(c, 0.86), kt = koi(c, 1.03), e = o.e || 0, dt = d1 - (o.ne || 0);
        f.q([[l, y, d1], [r, y, d1], [r, y + h, dt], [l, y + h, dt]], [0, 0, 1], t ? ['#e2e0dc', '#e2e0dc', '#ffffff', '#ffffff'] : c, { t: t, uv: t ? uv(t, i) : null, e: e });
        f.q([[l, y + h, dt], [r, y + h, dt], [r, y + h, d0], [l, y + h, d0]], [0, 1, 0], o.ct || kt, { t: o.tt, uv: o.tt ? uv(o.tt, o.ti) : null, e: e });
        if (!o.yokoNashi) { f.q([[l, y, d0], [l, y, d1], [l, y + h, dt], [l, y + h, d0]], [-f.s, 0, 0], k2, { e: e }); f.q([[r, y, d1], [r, y, d0], [r, y + h, d0], [r, y + h, dt]], [f.s, 0, 0], k2, { e: e }); }
      };
      f.fukuro = function (a, w, y, h, d0, d1, t, i, c) {
        var l = a - f.s * w / 2, r = a + f.s * w / 2, dm = d1, db = d1 - 0.02, dt = d0 + (d1 - d0) * 0.35, ym = y + h * 0.42, k2 = koi(c, 0.82), n = f.s * w * 0.04;
        f.q([[l + n, y, db], [r - n, y, db], [r, ym, dm], [l, ym, dm]], [0, 0, 1], ['#cfccc8', '#cfccc8', '#ffffff', '#ffffff'], { t: t, uv: uv(t, i, null, null, null, 0.42) });
        f.q([[l, ym, dm], [r, ym, dm], [r - n, y + h, dt], [l + n, y + h, dt]], [0, 0.4, 1], '#ffffff', { t: t, uv: uv(t, i, null, null, 0.42, null) });
        f.q([[l, y, d0], [l + n, y, db], [l, ym, dm], [l + n, y + h, dt]], [-f.s, 0, 0], k2); f.q([[r - n, y, db], [r, y, d0], [r - n, y + h, dt], [r, ym, dm]], [f.s, 0, 0], k2);
      };
      f.maru = function (a, y, d, r0, r1, h, t, i, c, o) {
        o = o || {}; var n = o.n || 4, e = o.e || 0, P = []; for (var j = 0; j <= n; j++) { var an = Math.PI * (j / n); P.push([-Math.cos(an) * f.s, Math.sin(an)]); }
        for (j = 0; j < n; j++) { var A1 = P[j], B1 = P[j + 1], s1 = j === 0 || j === n - 1 ? 0.88 : 1, cw = koi(t ? '#ffffff' : c, s1); f.q([[a + A1[0] * r0, y, d + A1[1] * r0], [a + B1[0] * r0, y, d + B1[1] * r0], [a + B1[0] * r1, y + h, d + B1[1] * r1], [a + A1[0] * r1, y + h, d + A1[1] * r1]], [(A1[0] + B1[0]), 0, A1[1] + B1[1]], cw, { t: t, uv: t ? uv(t, i, j / n * 0.98 + 0.01, (j + 1) / n * 0.98 + 0.01) : null, e: e }); }
        if (o.ct !== false) { f.q([[a + P[0][0] * r1, y + h, d], [a + P[1][0] * r1, y + h, d + P[1][1] * r1], [a + P[n - 1][0] * r1, y + h, d + P[n - 1][1] * r1], [a + P[n][0] * r1, y + h, d]], [0, 1, 0], o.ct || c, { e: e }); f.q([[a + P[0][0] * r1, y + h, d], [a + P[n][0] * r1, y + h, d], [a + r1 * 0.6 * f.s, y + h, d - r1 * 0.8], [a - r1 * 0.6 * f.s, y + h, d - r1 * 0.8]], [0, 1, 0], o.ct || c, { e: e }); }
      };
      f.nuki = function (a, w, y, h, d, t, i, o) {
        o = o || {}; var l = a - f.s * w / 2, r = a + f.s * w / 2, b = w * 0.3, c = o.c || '#ffffff';
        f.q([[l, y, d], [a, y, d + b], [a, y + h, d + b], [l, y + h, d]], [-f.s, 0, 1], c, { t: t, uv: uv(t, i, 0.02, 0.5), e: o.e }); f.q([[a, y, d + b], [r, y, d], [r, y + h, d], [a, y + h, d + b]], [f.s, 0, 1], c, { t: t, uv: uv(t, i, 0.5, 0.98), e: o.e });
      };
      f.e = function (a, y, d, w, h, t, i, o) {
        o = o || {}; var l = -f.s * w / 2, r = f.s * w / 2, s = Math.sin(o.rz || 0), c = Math.cos(o.rz || 0), z = o.ne || 0;
        function P(x, yy) { return [a + x * c - yy * s * f.s, y + yy * c + x * f.s * s, d - (yy > 0 ? z : 0)]; }
        f.q([P(l, -h / 2), P(r, -h / 2), P(r, h / 2), P(l, h / 2)], [0, 0, 1], o.c || '#ffffff', { t: t, uv: MASU[t] ? uv(t, i || 0) : null, a: o.a, mat: o.mat, e: o.e });
      };
      f.gaku = function (a, y, w, h, t, i, c, o) { o = o || {}; var z = 0.018, b = o.b || 0.025; f.hako(a, w + b * 2, y - h / 2 - b, h + b * 2, 0.001, z, null, 0, c || '#c9a274'); f.e(a, y, z + 0.002, w, h, t, i); };
      f.kami = function (a, y, w, h, t, i, o) { o = o || {}; f.e(a, y, 0.004 + R() * 0.003, w, h, t, i, { rz: o.rz == null ? q.yr(0.02) : o.rz }); (o.pin ? [0] : [-1, 1]).forEach(function (s) { f.e(a + s * w * 0.42, y + h / 2 - 0.012, 0.009, o.pin ? 0.02 : 0.05, 0.02, null, 0, { c: o.pin || '#efe6b8' }); }); };
      f.fuda = function (a, y, d, w, h, s, o) { o = o || {}; var pw = Math.max(64, Math.min(384, Math.round(w * (o.px || 300) / 8) * 8)); f.e(a, y, d, w, h, SN.fuda(A, s, { w: pw, h: Math.max(24, Math.round(pw * h / w / 8) * 8), iro: o.iro || '#5a4232', ji: o.ji, fs: o.fs }), 0, o); };
      f.nef = function (a, y, d, i, w) { f.e(a, y, d, w || 0.085, (w || 0.085) * 0.5, 'k_ne', i == null ? (R() * 16) | 0 : i); };
      return f;
    };
    q.tsuri = function (u, y, v, w, h, s, ax, ch, o) {
      var F1 = ax === 'u' ? ['minami', 'kita'] : ['mae', 'oku'], g = 0.012, c = o.waku || '#5a4232';
      if (ax === 'u') q.b(u - w / 2 - 0.02, u + w / 2 + 0.02, y - h / 2 - 0.02, y + h / 2 + 0.02, v - g, v + g, c); else q.b(u - g, u + g, y - h / 2 - 0.02, y + h / 2 + 0.02, v - w / 2 - 0.02, v + w / 2 + 0.02, c);
      F1.forEach(function (m) { q.f(m, ax === 'u' ? v : u).fuda(ax === 'u' ? u : v, y, g + 0.002, w, h, s, o); });
      [-1, 1].forEach(function (z) { var du = ax === 'u' ? z * w * 0.4 : 0, dv = ax === 'u' ? 0 : z * w * 0.4; q.b(u + du - 0.004, u + du + 0.004, y + h / 2, ch, v + dv - 0.004, v + dv + 0.004, '#9a968c'); });
    };
    q.kusa = function (u, y, v, w, h, c) { for (var i = 0; i < 3; i++) q.men(u, y + h / 2, v, w, h, 'mae', { t: 'k_ha', ry: i * Math.PI / 3 + 0.3, c: c || '#ffffff' }); };
    q.hachi = function (u, y, v, s, c, w, h) { q.t(u, y, v, 0.09 * s, 0.17 * s, c, { r2: 0.12 * s, n: 9, ct: '#5a4634' }); q.t(u, y + 0.15 * s, v, 0.13 * s, 0.03 * s, c, { n: 9, nashiUe: true }); q.kusa(u, y + 0.14 * s, v, w * s, h * s); if (y < 0.01) q.kage(u - 0.22 * s, u + 0.22 * s, v - 0.22 * s, v + 0.22 * s, 0.28); };
    q.ire = function (u0, u1, v0, v1, y0, y1, w, c, o) { q.b(u0, u1, y0, y0 + w, v0, v1, (o && o.soko) || c, { sita: 0 }); [[u0, u1, v0, v0 + w], [u0, u1, v1 - w, v1], [u0, u0 + w, v0 + w, v1 - w], [u1 - w, u1, v0 + w, v1 - w]].forEach(function (e) { q.b(e[0], e[1], y0, y1, e[2], e[3], c, { t: o && o.t }); }); };
    q.danbooru = function (u0, u1, y, h, v0, v1, c) { q.b(u0, u1, y, y + h, v0, v1, c || '#c8a070', { sita: 0.15 }); var m = (v0 + v1) / 2; q.b(u0 - 0.001, u1 + 0.001, y + h * 0.55, y + h + 0.002, m - 0.022, m + 0.022, '#dcc090', { sita: 0 }); };
    q.okudo = function (D, v0, v1, h, o) {
      o = o || {}; var c = o.c || '#ffffff', t = o.t || 'ki_koi', m = (v0 + v1) / 2, F = q.f('mae', D);
      q.b(D + 0.005, D + 0.03, 0, h, v0, v1, c, { t: t });
      [[v0, v0 + 0.07, 0, h], [v1 - 0.07, v1, 0, h], [v0 + 0.07, v1 - 0.07, h - 0.08, h], [v0 + 0.07, v1 - 0.07, 0, 0.12], [v0 + 0.07, v1 - 0.07, h * 0.42, h * 0.42 + 0.07]].forEach(function (s) { q.b(D - 0.02, D + 0.005, s[2], s[3], s[0], s[1], c, { t: t }); });
      if (o.garasu) { F.e(m, h * 0.72, -0.003, v1 - v0 - 0.14, h * 0.42, null, 0, { c: '#d5dcda' }); q.b(D - 0.012, D + 0.004, h * 0.49, h - 0.08, m - 0.01, m + 0.01, c, { t: t }); }
      q.b(D - 0.03, D - 0.02, h * 0.46, h * 0.56, v0 + 0.02, v0 + 0.05, '#4a4038');
      [[v0 - 0.07, v0], [v1, v1 + 0.07]].forEach(function (s) { q.b(D - 0.035, D + 0.02, 0, h + 0.07, s[0], s[1], c, { t: t }); }); q.b(D - 0.035, D + 0.02, h, h + 0.07, v0, v1, c, { t: t });
    };
    q.kihon = function () {
      A.add('k_ha', 128, 128, function (g, w, h) {
        var Q = N.rand(21), C = ['#3f7a3a', '#5a9a48', '#7ab860', '#4a8a40']; g.clearRect(0, 0, w, h);
        for (var i = 0; i < 44; i++) { var an = (Q() - 0.5) * 3.2, r = h * (0.92 - i / 44 * 0.55) * (0.65 + Q() * 0.35), x = w / 2 + Math.sin(an) * r * 0.55, y = h - Math.cos(an) * r * 0.86 - 6; g.strokeStyle = C[0]; g.lineWidth = 2; g.beginPath(); g.moveTo(w / 2, h); g.quadraticCurveTo(w / 2 + (x - w / 2) * 0.3, y + (h - y) * 0.4, x, y); g.stroke(); maru(g, C[(Q() * 4) | 0], x, y, 7 * (0.75 + Q() * 0.5), 7 * (1.6 + Q()), an * 0.9 + (Q() - 0.5) * 0.7); }
      }, 1, true);
    };
    q.kihon(); return q;
  }
  function nedan(A) { var L = [98, 108, 118, 128, 138, 148, 150, 168, 180, 198, 220, 248, 298, 350, 398, 498]; masu(A, 'k_ne', 4, 4, 64, 32, function (g, w, h, i) { E.fill(g, i % 5 === 2 ? '#ffe98a' : '#fdfcf6', 0, 0, w, h); E.fill(g, i % 5 === 2 ? '#e8503a' : '#d9a521', 0, 0, w, 5); T(g, L[i] + '円', w / 2, 19, 20, '#c0302a', 56); }); }
  function conbiniMoyou(A) {
    nedan(A);
    var PAN = [['あんぱん', '#c8803a', 0], ['メロンパン', '#e6c878', 1], ['しょくパン', '#d89a50', 2], ['クリームパン', '#d0903e', 0], ['カレーパン', '#b06a28', 3], ['ロールパン', '#c88848', 4], ['チョコパン', '#7a4a2c', 0], ['むしパン', '#f0dca0', 5]];
    masu(A, 'k_pan', 4, 2, 96, 96, function (g, w, h, i) {
      var p = PAN[i], c = ['#e8503a', '#5ab05a', '#3a8ad8', '#f29a2a'][i % 4]; E.fill(g, '#f6f1e6', 0, 0, w, h); g.fillStyle = 'rgba(190,180,160,0.35)'; g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h);
      if (p[2] === 2) { kaku(g, p[1], 14, 40, 68, 48, 8); kaku(g, '#fbf0d8', 19, 45, 58, 40, 5); } else if (p[2] === 4) { [-20, 0, 20].forEach(function (x) { maru(g, p[1], 48 + x, 66, 14, 20); maru(g, 'rgba(255,235,190,0.55)', 45 + x, 58, 5, 8); }); }
      else { maru(g, p[1], 48, 65, 33, 23); maru(g, 'rgba(255,240,210,0.55)', 40, 56, 13, 6); if (p[2] === 1) { g.strokeStyle = 'rgba(180,140,60,0.7)'; g.lineWidth = 2; for (var x = -2; x < 3; x++) { g.beginPath(); g.moveTo(48 + x * 12 - 8, 46); g.lineTo(48 + x * 12 + 8, 84); g.moveTo(48 + x * 12 + 8, 46); g.lineTo(48 + x * 12 - 8, 84); g.stroke(); } } if (p[2] === 3) for (var z = 0; z < 26; z++) E.maru(g, 22 + (z * 29) % 54, 50 + (z * 17) % 32, 1.6, '#e0a860'); }
      E.fill(g, c, 0, 8, w, 24); T(g, p[0], w / 2, 21, 17, '#ffffff', w - 10); g.fillStyle = 'rgba(120,110,90,0.35)'; for (var s = 0; s < w; s += 5) g.fillRect(s, 1, 2, 5); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(12, 34, 4, 52);
    });
    var KA = [['ポテト', 'うすしお', '#f2c230', '#e8503a'], ['せんべい', 'しょうゆ', '#7a4a2a', '#f2e2c0'], ['チョコ', 'ミルク', '#5a2f22', '#f2c8a0'], ['グミ', 'ぶどう', '#8a5ac0', '#e6d2fa'], ['クッキー', 'バター', '#f0b84a', '#8a5a2a'], ['あめ', 'いちご', '#f08ab0', '#ffffff'], ['ポップコーン', 'しお', '#e8503a', '#fff6d8'], ['ラムネ', 'ソーダ', '#3a9ad8', '#ffffff'], ['ビスケット', 'むぎ', '#d89a50', '#6a3a1a'], ['おつまみ', 'まめ', '#4f9a5a', '#fff0c0'], ['ガム', 'ミント', '#4ab8a8', '#ffffff'], ['えびせん', 'えび', '#f27a4a', '#fff0e0']];
        masu(A, 'k_kashi', 6, 2, 80, 104, function (g, w, h, i) {
      var p = KA[i]; E.fill(g, p[2], 0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.moveTo(0, h * 0.55); g.quadraticCurveTo(w / 2, h * 0.35, w, h * 0.6); g.lineTo(w, h); g.lineTo(0, h); g.fill();
      T(g, p[0], w / 2, 26, 21, i === 0 || i === 4 ? '#7a2a1a' : '#ffffff', w - 8); T(g, p[1], w / 2, 45, 12, i === 0 || i === 4 ? '#8a3a1a' : '#fff6dc', w - 14);
      for (var n = 0; n < 5; n++) { var x = 18 + (n * 23) % 46, y = 66 + (n * 13) % 26; if (i % 4 === 0 || i === 9) maru(g, p[3] === '#e8503a' ? '#ffe9a0' : p[3], x, y, 11, 7, n); else if (i % 4 === 1) E.maru(g, x, y, 9, p[3]); else kaku(g, p[3], x - 9, y - 6, 18, 13, 3); }
      g.fillStyle = 'rgba(0,0,0,0.14)'; for (var s = 0; s < w; s += 4) g.fillRect(s, 0, 2, 5); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(6, 10, 3, h - 22);
    });
    var ME = [['しょうゆ', '#e8503a'], ['みそ', '#c8803a'], ['しお', '#4a9ac8'], ['カレー', '#f0a820'], ['きつね', '#e08a2a'], ['そば', '#4f8f5a']];
    masu(A, 'k_men', 6, 1, 96, 72, function (g, w, h, i) { E.fill(g, '#fbf8ee', 0, 0, w, h); E.fill(g, ME[i][1], 0, 12, w, 40); T(g, ME[i][0], w / 2, 27, 18, '#ffffff', w * 0.46); T(g, i > 3 ? 'めん' : 'ラーメン', w / 2, 43, 11, '#fff6dc', w * 0.42); E.fill(g, '#d9a521', 0, 54, w, 3); });
    var NI = [['ティッシュ', '#8ac0e0'], ['でんち', '#2a4a7a'], ['せっけん', '#f0a8c0'], ['シャンプー', '#7a6ac8'], ['はみがき', '#3aa0b8'], ['わりばし', '#c8863a'], ['ラップ', '#4a9ac8'], ['ばんそうこう', '#e8a070'], ['くつした', '#4a5a7a'], ['マスク', '#a8c8d8'], ['タオル', '#f2c890'], ['せんざい', '#5ab05a']];
    masu(A, 'k_nichi', 6, 2, 80, 88, function (g, w, h, i) { var p = NI[i]; E.fill(g, '#fbfaf5', 0, 0, w, h); E.fill(g, p[1], 0, 0, w, 34); T(g, p[0], w / 2, 18, 18, '#ffffff', w - 8); g.globalAlpha = 0.35; if (i % 3 === 0) { kaku(g, p[1], 18, 46, 44, 30, 8); } else if (i % 3 === 1) { kaku(g, p[1], 16, 44, 14, 36, 4); kaku(g, p[1], 34, 44, 14, 36, 4); kaku(g, p[1], 52, 44, 14, 36, 4); } else { E.maru(g, 40, 62, 18, p[1]); } g.globalAlpha = 1; g.fillStyle = 'rgba(90,100,110,0.4)'; g.fillRect(8, h - 8, 34, 2); });
    var BU = [['ノート', '#3a8ad8'], ['えんぴつ', '#4f9a5a'], ['ふうとう', '#c8a05a'], ['けしゴム', '#2a6ab8'], ['スティックのり', '#e8b820'], ['ボールペン', '#3a3e6a'], ['はさみ', '#e8503a'], ['テープ', '#f29a2a'], ['メモ帳', '#f08ab0'], ['ファイル', '#5ab0a8']];
    masu(A, 'k_bun', 5, 2, 80, 88, function (g, w, h, i) {
      var p = BU[i]; if (i === 0 || i === 8 || i === 9) { E.fill(g, p[1], 0, 0, w, h); kaku(g, '#ffffff', 10, 16, w - 20, 26, 3); T(g, p[0], w / 2, 30, 18, p[1], w - 26); g.fillStyle = 'rgba(255,255,255,0.4)'; for (var y = 52; y < 80; y += 8) g.fillRect(12, y, w - 24, 2); E.fill(g, 'rgba(0,0,0,0.18)', 0, 0, 6, h); return; }
      E.fill(g, '#eef2f4', 0, 0, w, h); E.fill(g, p[1], 0, 0, w, 26); T(g, p[0], w / 2, 14, 15, '#ffffff', w - 8); E.maru(g, w / 2, 32, 3, '#a8b0b4');
      if (i === 6) { g.strokeStyle = p[1]; g.lineWidth = 5; g.beginPath(); g.arc(30, 72, 8, 0, 7); g.arc(52, 72, 8, 0, 7); g.stroke(); g.strokeStyle = '#8a9298'; g.beginPath(); g.moveTo(34, 64); g.lineTo(50, 38); g.moveTo(48, 64); g.lineTo(32, 38); g.stroke(); } else if (i === 7) { g.strokeStyle = p[1]; g.lineWidth = 9; g.beginPath(); g.arc(40, 60, 15, 0, 7); g.stroke(); } else if (i === 2) { kaku(g, '#dcb878', 14, 42, 52, 36, 2); g.strokeStyle = '#a88448'; g.lineWidth = 2; g.beginPath(); g.moveTo(14, 42); g.lineTo(40, 60); g.lineTo(66, 42); g.stroke(); } else if (i === 3) { kaku(g, '#ffffff', 22, 44, 36, 32, 3); E.fill(g, p[1], 22, 52, 36, 16); } else for (var n = 0; n < 4; n++) { kaku(g, n % 2 ? p[1] : koi(p[1], 1.25), 18 + n * 12, 40, 7, 40, 2); E.fill(g, '#f0d8b0', 18 + n * 12, 76, 7, 4); }
    });
    var NO = [['お茶', '#5a9a3a', '#3f7a2f', 0], ['みず', '#e2f2f8', '#3a8ad8', 0], ['むぎ茶', '#a86a2a', '#7a4a1c', 0], ['オレンジ', '#f29a2a', '#e8602a', 0], ['りんご', '#e8c860', '#c8302a', 0], ['サイダー', '#e8f6fa', '#4ab8a8', 0], ['コーヒー', '#4a3020', '#c8963a', 1], ['ココア', '#6a3a2a', '#f0d8b0', 1], ['ぎゅうにゅう', '#ffffff', '#3a6ad0', 2], ['やさい', '#e8502a', '#5ab05a', 2], ['レモン', '#f6e27a', '#f2c230', 0], ['こうちゃ', '#b8602a', '#f2e2c0', 0]];
    masu(A, 'k_nomi', 6, 2, 56, 160, function (g, w, h, i) {
      var p = NO[i], c = p[2]; g.clearRect(0, 0, w, h);
      if (p[3] === 1) { kaku(g, p[1], 6, 56, 44, 104, 6); E.fill(g, '#c8ccd0', 8, 52, 40, 7); E.fill(g, c, 6, 74, 44, 58); tate(g, p[0], 28, 84, 15, i === 6 ? '#ffffff' : '#5a2f22', 13); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(11, 62, 4, 92); return; }
      if (p[3] === 2) { E.fill(g, p[1], 6, 48, 44, 112); g.fillStyle = koi(p[1], 0.88); g.beginPath(); g.moveTo(6, 48); g.lineTo(14, 24); g.lineTo(42, 24); g.lineTo(50, 48); g.fill(); E.fill(g, koi(p[1], 0.94), 14, 14, 28, 11); E.fill(g, c, 6, 60, 44, 74); tate(g, p[0], 28, 71, 14, '#ffffff', i === 8 ? 11.5 : 18); return; }
      kaku(g, p[1], 6, 44, 44, 116, 8); g.fillStyle = p[1]; g.beginPath(); g.moveTo(6, 54); g.quadraticCurveTo(8, 32, 20, 26); g.lineTo(36, 26); g.quadraticCurveTo(48, 32, 50, 54); g.fill(); kaku(g, i % 3 === 1 ? '#ffffff' : c, 18, 10, 20, 17, 3); E.fill(g, c, 6, 66, 44, 62); kaku(g, 'rgba(255,255,255,0.9)', 16, 70, 24, 54, 4); tate(g, p[0], 28, p[0].length < 3 ? 86 : 79, p[0].length < 4 ? 16 : 13, koi(c, 0.62), p[0].length < 3 ? 22 : p[0].length < 4 ? 17 : 12.5); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(10, 48, 3, 106);
    });
    var ZA = [['りょうり', '#f2e2c0', '#c8502a'], ['つり', '#4a9ac8', '#ffffff'], ['りょこう', '#8ac8a0', '#2a5a4a'], ['てつどう', '#2a4a7a', '#f2c230'], ['あみもの', '#f6c8d4', '#a83a5a'], ['パズル', '#f2c230', '#2a4a7a'], ['いぬ と ねこ', '#f6ecd8', '#7a4a2a'], ['やきゅう', '#3f8f5a', '#ffffff'], ['くるま', '#c8302a', '#ffffff'], ['えいが', '#3a2f4a', '#f2d890'], ['にわの花', '#e2efd6', '#3f7a3a'], ['しょうせつ', '#efe6d2', '#3a3a4a']];
    masu(A, 'k_zasshi', 6, 2, 96, 128, function (g, w, h, i) {
      var p = ZA[i]; E.fill(g, p[1], 0, 0, w, h); T(g, p[0], w / 2, 19, 25, p[2], w - 8); E.fill(g, p[2], 6, 35, w - 12, 2); T(g, ['週刊', '月刊', '特集'][i % 3], 20, 45, 11, p[2], 30);
      var c = p[2]; g.save(); g.translate(w / 2, 86);
      if (i === 0) { E.maru(g, 0, 0, 28, '#ffffff'); E.maru(g, 0, 0, 20, '#e8a050'); maru(g, '#5a9a48', -8, -5, 7, 4); E.maru(g, 8, 5, 6, '#d8402a'); } else if (i === 1) { maru(g, '#e8eef2', -4, 0, 26, 12); g.fillStyle = '#e8eef2'; g.beginPath(); g.moveTo(18, 0); g.lineTo(34, -12); g.lineTo(34, 12); g.fill(); E.maru(g, -18, -3, 2.5, '#2a3a4a'); }
      else if (i === 2) { g.fillStyle = '#6a9ac8'; g.beginPath(); g.moveTo(-40, 28); g.lineTo(-4, -26); g.lineTo(34, 28); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-13, -12); g.lineTo(-4, -26); g.lineTo(6, -12); g.fill(); } else if (i === 3) { kaku(g, '#f2c230', -30, -18, 60, 36, 7); kaku(g, '#cfe6f2', -24, -12, 20, 14, 2); kaku(g, '#cfe6f2', 4, -12, 20, 14, 2); E.fill(g, '#e8503a', -30, 6, 60, 5); }
      else if (i === 4) { [[-16, 0, '#f08ab0'], [14, -6, '#8a6ad0'], [6, 16, '#f2c890']].forEach(function (b) { E.maru(g, b[0], b[1], 15, b[2]); g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 1.5; for (var z = 0; z < 3; z++) { g.beginPath(); g.arc(b[0], b[1], 4 + z * 4, z, z + 3); g.stroke(); } }); } else if (i === 5) { for (var a = 0; a < 16; a++) E.fill(g, (a * 7) % 5 < 2 ? '#2a4a7a' : '#ffffff', -26 + (a % 4) * 13, -26 + ((a / 4) | 0) * 13, 12, 12); }
      else if (i === 6) { E.maru(g, -14, 2, 15, '#c8904a'); maru(g, '#8a5a2a', -28, 0, 5, 11); maru(g, '#8a5a2a', 0, 0, 5, 11); E.maru(g, 20, 8, 12, '#e8e2d8'); g.fillStyle = '#e8e2d8'; g.beginPath(); g.moveTo(10, 2); g.lineTo(12, -10); g.lineTo(20, -3); g.lineTo(28, -10); g.lineTo(30, 2); g.fill(); [[-19, 0], [-9, 0], [16, 6], [24, 6]].forEach(function (e) { E.maru(g, e[0], e[1], 1.8, '#3a2a20'); }); }
      else if (i === 7) { E.maru(g, 0, 0, 22, '#ffffff'); g.strokeStyle = '#d8402a'; g.lineWidth = 2; g.beginPath(); g.arc(-24, 0, 18, -0.9, 0.9); g.stroke(); g.beginPath(); g.arc(24, 0, 18, 2.2, 4.1); g.stroke(); } else if (i === 8) { kaku(g, '#f4f4f0', -34, -4, 68, 16, 7); kaku(g, '#cfe0ea', -20, -16, 38, 15, 7); E.maru(g, -19, 13, 7, '#3a3a40'); E.maru(g, 19, 13, 7, '#3a3a40'); } else if (i === 9) { kaku(g, '#f2d890', -30, -20, 60, 40, 3); E.fill(g, '#3a2f4a', -24, -14, 48, 28); E.maru(g, 0, 0, 9, '#f2d890'); }
      else if (i === 10) { for (var f = 0; f < 5; f++) { var an = f * 1.256; maru(g, '#f08ab0', Math.cos(an) * 13, Math.sin(an) * 13, 10, 10); } E.maru(g, 0, 0, 8, '#f2c230'); } else { E.fill(g, '#8a9ab8', -26, -24, 52, 50); E.maru(g, 10, -8, 9, '#f6eed0'); E.fill(g, '#5a6a88', -26, 8, 52, 18); }
      g.restore();
    });
    masu(A, 'k_bento', 4, 2, 112, 80, function (g, w, h, i) {
      E.fill(g, '#2f2a28', 0, 0, w, h); var RI = '#fbf9f0';
      if (i === 3) { E.fill(g, '#c8803a', 8, 8, w - 16, h - 16); g.strokeStyle = '#e6b068'; g.lineWidth = 3; for (var s = 0; s < 14; s++) { g.beginPath(); g.arc(20 + (s * 31) % 74, 18 + (s * 17) % 46, 12, s, s + 2.4); g.stroke(); } E.fill(g, '#d8402a', 48, 34, 16, 9); }
      else if (i === 5) { E.fill(g, '#f0dcae', 8, 8, w - 16, h - 16); E.maru(g, w / 2, h / 2, 21, '#d8502a'); E.maru(g, w / 2 - 6, h / 2 - 4, 5, '#7a3a20'); E.maru(g, w / 2 + 7, h / 2 + 5, 4, '#5a9a48'); } else if (i === 6) { E.fill(g, '#8ac06a', 8, 8, w - 16, h - 16); for (var t = 0; t < 16; t++) maru(g, t % 3 ? '#5a9a3a' : '#b8dc88', 16 + (t * 29) % 80, 16 + (t * 19) % 48, 9, 5, t); E.maru(g, 32, 30, 8, '#e8402a'); E.maru(g, 78, 48, 8, '#e8402a'); maru(g, '#fbf6e0', 58, 34, 10, 7); E.maru(g, 58, 34, 4, '#f2b830'); }
      else if (i === 4) { E.fill(g, '#f4ecd8', 8, 8, w - 16, h - 16); maru(g, '#f6cc4a', w / 2, h / 2, 40, 23); g.strokeStyle = '#d8301e'; g.lineWidth = 5; g.beginPath(); g.moveTo(32, 40); g.bezierCurveTo(46, 24, 60, 56, 80, 38); g.stroke(); }
      else {
        E.fill(g, RI, 8, 8, 52, h - 16); for (var r = 0; r < 26; r++) E.fill(g, '#e6e2d4', 11 + (r * 13) % 46, 11 + (r * 23) % 56, 3, 1.5); if (i === 0) E.fill(g, '#2f3a30', 12, 14, 44, h - 28); else E.maru(g, 34, h / 2, 5, '#d8304a'); E.fill(g, '#4a7a3a', 62, 6, 2, h - 12);
        if (i === 1 || i === 7) [[74, 22], [92, 26], [78, 42], [96, 46]].forEach(function (p) { E.maru(g, p[0], p[1], 9, '#a8602a'); E.maru(g, p[0] - 2, p[1] - 3, 3, '#d8934a'); }); else if (i === 2) { kaku(g, '#f08a5a', 68, 14, 36, 24, 6); g.fillStyle = 'rgba(255,230,210,0.7)'; g.fillRect(72, 20, 28, 2); g.fillRect(72, 28, 28, 2); } else { kaku(g, '#c8863a', 68, 12, 36, 22, 9); maru(g, '#f2c84a', 86, 50, 14, 8); }
        E.maru(g, 74, 62, 6, '#f2c84a'); maru(g, '#5a9a3a', 92, 63, 10, 5);
      }
      g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(20, h - 6); g.lineTo(48, 6); g.stroke();
    });
    var BE = ['のり弁当', 'からあげ', 'さけ弁当', 'やきそば', 'オムライス', 'パスタ', 'サラダ', 'まくのうち'];
    masu(A, 'k_bef', 4, 2, 112, 24, function (g, w, h, i) { E.fill(g, '#fdf8ea', 0, 0, w, h); E.fill(g, ['#e8503a', '#f29a2a', '#4f9a5a'][i % 3], 0, 0, 7, h); T(g, BE[i], 44, 12, 15, '#5a3a2a', 68); T(g, [398, 480, 498, 350, 450, 420, 280, 520][i] + '円', 94, 13, 12, '#c0302a', 34); });
    var ON = [['さけ', '#f0805a'], ['うめ', '#e84a6a'], ['こんぶ', '#5a8a4a'], ['ツナ', '#3a8ad8'], ['おかか', '#b8783a'], ['たらこ', '#f08a9a']];
    masu(A, 'k_oni', 6, 1, 80, 72, function (g, w, h, i) {
      g.clearRect(0, 0, w, h); g.fillStyle = '#fbfaf4'; g.beginPath(); g.moveTo(40, 0); g.lineTo(80, 72); g.lineTo(0, 72); g.fill(); g.save(); g.beginPath(); g.moveTo(40, 8); g.lineTo(74, 68); g.lineTo(6, 68); g.clip(); E.fill(g, '#28342c', 0, 22, w, 50); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(14, 26, 5, 40); g.restore(); kaku(g, ON[i][1], 20, 34, 40, 23, 3); T(g, ON[i][0], 40, 46, 16, '#ffffff', 38); E.fill(g, '#e8c24a', 38, 3, 4, 30);
    });
    var SA = [['たまご', '#f6d860'], ['ハム', '#f0a0a0'], ['やさい', '#8ac85a'], ['カツ', '#b8742e']];
    masu(A, 'k_sand', 4, 1, 80, 72, function (g, w, h, i) { E.fill(g, '#f8eed6', 0, 0, w, h); [20, 46].forEach(function (y) { E.fill(g, SA[i][1], 0, y, w, 11); E.fill(g, i === 2 ? '#d8402a' : '#7ab84a', 0, y + 8, w, 4); }); kaku(g, '#ffffff', 22, 26, 36, 19, 3); T(g, SA[i][0], 40, 36, 14, '#5a7a3a', 34); });
    masu(A, 'k_menu', 3, 1, 256, 128, function (g, w, h, i) {
      E.fill(g, ['#5a4232', '#f3ead2', '#fdfbf2'][i], 0, 0, w, h); var c = ['#f3ead2', '#7a3a1a', '#3a5a7a'][i]; T(g, ['ひきたて コーヒー', 'あつあつ メニュー', 'お店で できること'][i], w / 2, 20, 23, c, w - 20); E.fill(g, '#d9a521', 16, 37, w - 32, 3);
      var L = [[['ホット S', '120円'], ['ホット L', '180円'], ['アイス', '150円'], ['カフェラテ', '200円']], [['からあげ', '220円'], ['コロッケ', '100円'], ['にくまん', '150円'], ['フランク', '160円']], [['コピー・プリント', ''], ['荷物の 受けつけ', ''], ['切手・はがき', ''], ['公共料金', '']]][i];
      L.forEach(function (r, n) { var y = 54 + n * 19; if (i === 2) { E.maru(g, 40, y, 5, '#d9a521'); T(g, r[0], 56, y, 16, c, 170, { al: 'left' }); } else { T(g, r[0], 22, y, 17, c, 110, { al: 'left' }); T(g, r[1], 176, y, 17, i ? '#c0302a' : '#f2c878', 60, { al: 'right' }); if (i === 0) { kaku(g, '#fbf6e8', 200, 56 + 0, 34, 48, 5); E.fill(g, '#a8703a', 200, 70, 34, 18); } else if (n % 2 === 0) { E.maru(g, 214, 64 + n * 18, 15, n ? '#f6eee0' : '#b8702e'); E.maru(g, 209, 59 + n * 18, 4, n ? '#ffffff' : '#e0a050'); } } });
    });
    masu(A, 'k_posuta', 4, 2, 128, 176, function (g, w, h, i) {
      var P = [['#f6c84a', '#7a3a1a', 'ほかほか', 'にくまん'], ['#4aa8d8', '#ffffff', 'つめたい', 'むぎ茶'], ['#f3ead2', '#5a4232', 'いっしょに', 'はたらきませんか'], ['#e86a4a', '#fff6dc', 'スタンプ', '2ばいの日'], ['#8ac86a', '#2f5a2a', 'もう1品', 'サラダ'], ['#f2a8bc', '#8a2a4a', 'いちごの', 'デザート'], ['#e8eef4', '#2a4a7a', 'かさ', 'あります'], ['#5a4232', '#f3ead2', 'ひきたて', 'コーヒー']][i];
      E.fill(g, P[0], 0, 0, w, h); T(g, P[2], w / 2, 24, 22, P[1], w - 16); T(g, P[3], w / 2, 52, 27, P[1], w - 12); g.save(); g.translate(w / 2, 114);
      if (i === 0) { maru(g, '#fffaf0', 0, 4, 40, 28); g.strokeStyle = '#d8c8a8'; g.lineWidth = 2; for (var a = -2; a < 3; a++) { g.beginPath(); g.moveTo(a * 5, -22); g.quadraticCurveTo(a * 14, -14, a * 13, -4); g.stroke(); } } else if (i === 1) { kaku(g, '#a86a2a', -18, -28, 36, 72, 8); kaku(g, '#ffffff', -9, -42, 18, 15, 3); kaku(g, '#f2e2c0', -18, -8, 36, 28, 0); kaku(g, '#e6f6fc', -46, 10, 20, 20, 4); kaku(g, '#e6f6fc', 28, 18, 20, 20, 4); }
      else if (i === 2) { kaku(g, '#d9a521', -26, -20, 52, 48, 8); E.fill(g, '#5a4232', -20, -2, 40, 6); T(g, 'くわしくは お店の人へ', 0, 46, 12, '#5a4232', 116); } else if (i === 3) { for (var s = 0; s < 10; s++) { kaku(g, '#fff6dc', -52 + (s % 5) * 21, -24 + ((s / 5) | 0) * 24, 18, 20, 3); if (s < 7) E.maru(g, -43 + (s % 5) * 21, -14 + ((s / 5) | 0) * 24, 6, '#c0302a'); } } else if (i === 4) { E.maru(g, 0, 4, 38, '#ffffff'); for (var v = 0; v < 12; v++) maru(g, v % 3 ? '#5a9a3a' : '#c8e08a', Math.cos(v * 2.4) * (8 + v * 1.6), 4 + Math.sin(v * 2.4) * (8 + v * 1.6), 10, 6, v); E.maru(g, -12, 8, 8, '#e8402a'); E.maru(g, 14, -4, 8, '#e8402a'); }
      else if (i === 5) { kaku(g, '#ffffff', -28, -6, 56, 42, 8); E.fill(g, '#f6d890', -28, 10, 56, 10); [[-14, -14], [12, -14], [0, -24]].forEach(function (b) { E.maru(g, b[0], b[1], 11, '#e8303a'); maru(g, '#5a9a3a', b[0], b[1] - 10, 7, 3); }); } else if (i === 6) { g.fillStyle = '#3a6ad0'; g.beginPath(); g.arc(0, 4, 36, Math.PI, 0); g.fill(); g.strokeStyle = '#7a8a96'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 4); g.lineTo(0, 38); g.arc(-7, 38, 7, 0, 3.14); g.stroke(); } else { kaku(g, '#fbf6e8', -24, -24, 48, 62, 8); E.fill(g, '#a8703a', -24, 0, 48, 24); E.fill(g, '#3a2a20', -27, -30, 54, 8); }
      g.restore();
    });
    masu(A, 'k_pop', 4, 2, 112, 64, function (g, w, h, i) { var P = [['新発売', '#e8503a', '#ffffff'], ['おすすめ', '#f2c230', '#8a2a1a'], ['お買いどく', '#fff6c0', '#c0302a'], ['2こで 200円', '#f29a2a', '#ffffff'], ['あったか', '#d8502a', '#fff0c8'], ['ひんやり', '#4aa8d8', '#ffffff'], ['人気です', '#5ab05a', '#ffffff'], ['できたて', '#c8863a', '#ffffff']][i]; E.fill(g, P[1], 0, 0, w, h); g.strokeStyle = P[2]; g.lineWidth = 2; g.strokeRect(5, 5, w - 10, h - 10); T(g, P[0], w / 2, h / 2 + 1, 25, P[2], w - 18); });
    masu(A, 'k_yuka', 2, 1, 96, 96, function (g, w, h, i) { g.clearRect(0, 0, w, h); if (i) { E.maru(g, 48, 48, 46, '#d9a521'); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(48, 14); g.lineTo(78, 48); g.lineTo(60, 48); g.lineTo(60, 80); g.lineTo(36, 80); g.lineTo(36, 48); g.lineTo(18, 48); g.fill(); } else { E.maru(g, 48, 48, 46, '#5a8ab0'); [30, 66].forEach(function (x) { maru(g, '#ffffff', x, 38, 11, 19); maru(g, '#ffffff', x, 70, 8, 9); }); } });
    masu(A, 'k_kiji', 3, 1, 96, 64, function (g, w, h, i) { if (i === 0) { E.fill(g, '#dfe4e6', 0, 0, w, h); T(g, 'ATM', w / 2, 24, 27, '#2a5a8a', 80); T(g, 'お引き出し', w / 2, 49, 14, '#2a5a8a', 80); } else if (i === 1) { E.fill(g, '#c8ced2', 0, 0, w, h); for (var a = 0; a < 12; a++) kaku(g, a > 9 ? '#e8a040' : '#f6f8f8', 22 + (a % 3) * 18, 5 + ((a / 3) | 0) * 14, 15, 11, 2); } else { E.fill(g, '#5a656c', 0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.16)'; g.beginPath(); g.moveTo(10, h); g.lineTo(40, 0); g.lineTo(58, 0); g.lineTo(28, h); g.fill(); } });
    SN.honSe(A, 'k_manga', 611);
    A.add('k_kuukou', 64, 64, function (g, w, h) { E.fill(g, '#f2f3f0', 0, 0, w, h); for (var i = 0; i < 4; i++) { E.fill(g, '#c2c8ca', 6 + i * 3, 4 + i * 4, w - 12 - i * 6, 2); E.fill(g, '#c2c8ca', 6 + i * 3, h - 6 - i * 4, w - 12 - i * 6, 2); } E.fill(g, '#d5dadb', 18, 22, 28, 20); }, 1, true);
  }
  function narabe(q, f, a0, a1, y, hh, d1, dep, sh) {
    var R = q.R, a = a0, up = f.s > 0;
    while (a < a1 - 0.08) {
      var i, w, h, n = 2 + ((R() * 2.6) | 0), t, kind = q.pick(sh), c = '#ffffff', r, x;
      if (kind === 'pan') { i = (R() * 8) | 0; w = 0.15 + R() * 0.02; h = Math.min(hh, 0.15 + R() * 0.02); t = 'k_pan'; c = '#e6dcc8'; }
      else if (kind === 'fukuro') { i = q.pick([0, 1, 3, 5, 6, 9, 11]); w = 0.15 + R() * 0.025; h = Math.min(hh, 0.2 + R() * 0.03); t = 'k_kashi'; c = ['#f2c230', '#7a4a2a', 0, '#8a5ac0', 0, '#f08ab0', '#e8503a', 0, 0, '#4f9a5a', 0, '#f27a4a'][i]; }
      else if (kind === 'hako') { i = q.pick([2, 4, 7, 8, 10]); w = 0.095 + R() * 0.03; h = 0.13 + R() * 0.03; t = 'k_kashi'; c = ['', '', '#5a2f22', '', '#f0b84a', '', '', '#3a9ad8', '#d89a50', '', '#4ab8a8'][i]; }
      else if (kind === 'men') { i = (R() * 6) | 0; w = 0.118; h = 0.1 + (i > 3 ? 0 : 0.02); t = 'k_men'; }
      else if (kind === 'nichi') { i = (R() * 12) | 0; w = 0.11 + R() * 0.05; h = Math.min(hh, 0.13 + R() * 0.07); t = 'k_nichi'; c = '#f0eee8'; n = 2; }
      else { i = (R() * 10) | 0; w = 0.09 + R() * 0.03; h = Math.min(hh, 0.14 + R() * 0.05); t = 'k_bun'; c = i === 0 ? '#3a8ad8' : i === 8 ? '#f08ab0' : i === 9 ? '#5ab0a8' : '#dfe4e6'; n = 2; }
      f.nef(a + 0.05, y - 0.008, d1 + 0.034, null, 0.08);
      for (var s = 0; s < n && a + w < a1; s++) {
        x = a + w / 2; r = q.yr(0.006);
        if (kind === 'pan' || kind === 'fukuro') { if (R() > 0.06) f.fukuro(x, w * 0.96, y, h, d1 - 0.1 + r, d1 - 0.012 + r, t, i, c); f.e(x, y + h * 0.5, d1 - 0.13, w * 0.94, h, t, i, { c: '#c4c0ba', ne: 0.03 }); }
        else if (kind === 'men') { f.maru(x, y, d1 - 0.075 + r, 0.044, 0.055, h, t, i, '#f4f0e4', { ct: ['#e8503a', '#c8803a', '#4a9ac8', '#f0a820', '#e08a2a', '#4f8f5a'][i] }); if (R() < 0.6 && hh > h * 2) f.maru(x, y + h, d1 - 0.078 + r, 0.044, 0.055, h, t, i, '#f4f0e4', { ct: '#f4f0e4' }); }
        else { f.hako(x, w * 0.95, y, h, d1 - Math.min(dep - 0.03, 0.2), d1 - 0.015 + r, t, i, c); }
        a += w;
      }
      a += 0.012 + R() * 0.03;
    }
  }
  function conbini(q) {
    q.heya(1, 'uriba'); var R = q.R, A = q.A, i, j, f, s, a, CH = 2.8, CHA = '#6b4a2f', KI = '#d9a521', CR = '#f3ead2';
    f = q.f('mae', 5.545); f.e(10, 2.37, 0.004, 11.6, 0.2, null, 0, { c: CR }); f.e(10, 2.255, 0.005, 11.6, 0.03, null, 0, { c: KI }); f.e(10, 2.485, 0.005, 11.6, 0.03, null, 0, { c: CHA });
    [6.3, 9.9, 13.5].forEach(function (v, n) { f.fuda(v, 2.37, 0.007, 1.1, 0.16, ['つめたい 飲みもの', 'お茶・お水', 'ぎゅうにゅう・ジュース'][n], { iro: '#5a4232', ji: CR }); });
    f = q.f('minami', 15.92); f.e(2.8, 2.42, 0.004, 5.1, 0.2, null, 0, { c: CR }); f.e(2.8, 2.305, 0.005, 5.1, 0.03, null, 0, { c: KI }); f.e(2.8, 2.535, 0.005, 5.1, 0.03, null, 0, { c: CHA }); f.fuda(3.15, 2.42, 0.007, 1.5, 0.17, 'おにぎり・お弁当・サンド', { iro: '#5a4232', ji: CR });
    f = q.f('kita', 0.081); f.e(1.95, 2.42, 0.004, 3.4, 0.2, null, 0, { c: CR }); f.e(1.95, 2.305, 0.005, 3.4, 0.03, null, 0, { c: KI }); f.e(1.95, 2.535, 0.005, 3.4, 0.03, null, 0, { c: CHA }); f.fuda(1.4, 2.42, 0.007, 1.0, 0.17, 'いらっしゃいませ', { iro: '#5a4232', ji: CR });
    var G = [[5.6, ['pan'], ['fukuro', 'hako'], ['pan']], [7.85, ['fukuro', 'fukuro', 'hako'], ['hako', 'fukuro'], ['fukuro']], [10.1, ['men'], ['nichi'], ['men']], [12.35, ['bun'], ['fukuro', 'hako', 'nichi'], null]];
    G.forEach(function (g, gi) {
      for (var d = 0; d < 4; d++) {
        var y = 0.16 + d * 0.32, dp = 0.42 - d * 0.04;
        narabe(q, q.f('minami', g[0] - 0.03), 1.94, 3.86, y, 0.28, dp - 0.03, dp, g[1]); narabe(q, q.f('kita', g[0] + 0.03), 1.94, 3.86, y, 0.28, dp - 0.03, dp, g[2]);
        if (g[3]) narabe(q, q.f('mae', 1.86), g[0] - 0.42, g[0] + 0.42, y, 0.28, 0.22, 0.24, g[3]);
      }
      var F1 = q.f('minami', g[0]), F2 = q.f('kita', g[0]); [2.35, 3.4].forEach(function (u, n) { var pi = [7, 1, 3, 0, 4, 2, 6, 1][gi * 2 + n]; q.b(u - 0.1, u + 0.1, 1.46, 1.47, g[0] - 0.03, g[0] + 0.03, '#e8e6e0'); q.b(u - 0.13, u + 0.13, 1.47, 1.62, g[0] - 0.004, g[0] + 0.004, '#fbfaf4'); F1.e(u, 1.545, 0.006, 0.25, 0.14, 'k_pop', pi); F2.e(u, 1.545, 0.006, 0.25, 0.14, 'k_pop', pi); });
      f = q.f('oku', 3.9); f.e(g[0], 0.95, 0.004, 0.4, 0.55, 'k_posuta', [5, 3, 0, 6][gi]); q.b(3.86, 3.9, 0.12, 1.4, g[0] - 0.42, g[0] + 0.42, '#efece4');
      q.tsuri(2.9, 2.18, g[0], 1.0, 0.19, ['パン・おやつ', 'おかし', 'カップめん・日用品', '文ぼうぐ・おかし'][gi], 'u', CH, { iro: '#f3ead2', ji: '#6b4a2f', waku: KI });
    });
    q.b(5.0, 5.6, 0, 0.15, 4.6, 15.2, '#b8bcbe'); q.b(5.0, 5.6, 1.95, 2.1, 4.6, 15.2, '#d8dadc'); q.b(5.52, 5.6, 0.15, 1.95, 4.6, 15.2, '#dfeaee', { e: 0.35, sita: 0.2 }); q.b(5.0, 5.52, 0.15, 1.95, 4.6, 4.65, '#c8d0d4'); q.b(5.0, 5.52, 0.15, 1.95, 15.15, 15.2, '#c8d0d4');
    f = q.f('mae', 5.0);
    for (j = 0; j < 6; j++) {
      var sy = 0.17 + j * 0.295; f.q([[4.65, sy, -0.02], [15.15, sy, -0.02], [15.15, sy, -0.5], [4.65, sy, -0.5]], [0, 1, 0], '#d2dde2', { e: 0.2 }); f.e(9.9, sy - 0.008, -0.018, 10.5, 0.03, null, 0, { c: '#f4f6f4', e: 0.3 });
      for (i = 0; i < 14; i++) {
        var v0 = 4.7 + i * 0.75, k0 = (i * 5 + j * 7) % 12, k1 = (k0 + 1 + ((i + j) % 3)) % 12, small = j === 1 || j === 4;
        if (small) { k0 = 6 + (i + j) % 2; k1 = (i + j) % 2 ? 8 : 9; }
        for (s = 0; s < 8; s++) { if (R() < 0.05) continue; var ki = s < 4 ? k0 : k1, can = ki === 6 || ki === 7, bh = can ? 0.2 : 0.235 + (ki % 3) * 0.008; f.nuki(v0 + 0.04 + s * 0.083 + q.yr(0.004), 0.072, sy, bh, -0.09 + q.yr(0.008), 'k_nomi', ki, { e: 0.28 }); }
        for (s = 0; s < 8; s++) f.e(v0 + 0.06 + s * 0.083, sy + 0.118, -0.18, 0.07, 0.235, 'k_nomi', s < 4 ? k0 : k1, { c: '#9fb2ba', e: 0.12 });
        f.nef(v0 + 0.17, sy - 0.008, -0.014, (i * 3 + j * 5) % 16, 0.066); f.nef(v0 + 0.5, sy - 0.008, -0.014, (i * 7 + j * 3) % 16, 0.066);
      }
    }
    for (i = 0; i < 14; i++) { var vc = 4.65 + i * 0.75 + 0.36; f.e(vc, 1.05, 0.006, 0.68, 1.8, 'garasu', 0, { c: '#e6f4f8', mat: 'tr', a: 0.12 }); if (i % 4 === 1) f.e(vc - 0.12, 1.5, 0.009, 0.3, 0.17, 'k_pop', [5, 0, 2, 6][(i / 4) | 0]); }
    f = q.f('minami', 15.75);
    function onigiri(a, y, d, n) { var w = 0.118, h = 0.105, t = 0.04, l = a - f.s * w / 2, r = a + f.s * w / 2, z = -0.02; f.q([[l, y, d], [r, y, d], [a, y + h, d + z], [a, y + h, d + z]], [0, 0, 1], '#ffffff', { t: 'k_oni', uv: (function () { var U = uv('k_oni', n); return [U[0], U[1], [(U[2][0] + U[3][0]) / 2, U[2][1]], [(U[2][0] + U[3][0]) / 2, U[2][1]]]; })(), e: 0.12 }); f.q([[l, y, d - t], [l, y, d], [a, y + h, d + z], [a, y + h, d + z - t]], [-f.s, 0.4, 0], '#e8e6dc'); f.q([[r, y, d], [r, y, d - t], [a, y + h, d + z - t], [a, y + h, d + z]], [f.s, 0.4, 0], '#dcdad0'); }
    function sando(a, y, d, n) { var w = 0.13, h = 0.12, t = 0.08; f.hako(a, w, y, h, d - 0.03, d, 'k_sand', n, '#f6ecd4', { ne: 0.008 }); f.q([[a - w / 2, y + h, d - 0.03], [a + w / 2, y + h, d - 0.03], [a + w / 2, y, d - 0.03 - t], [a - w / 2, y, d - 0.03 - t]], [0, 0.6, -1], '#e6c48a'); }
    for (j = 0; j < 4; j++) {
      var oy = 0.64 + j * 0.33, od = 0.55 - j * 0.08, u;
      f.e(3.15, oy - 0.008, od + 0.003, 3.44, 0.034, null, 0, { c: j % 2 ? KI : '#ffffff' }); f.q([[1.44, oy + 0.3, 0.02], [4.86, oy + 0.3, 0.02], [4.86, oy, 0.02], [1.44, oy, 0.02]], [0, 0, 1], '#dfe8ea', { e: 0.15 });
      for (u = 1.55; u < 4.8; u += 0.42 + R() * 0.1) f.nef(u, oy - 0.008, od + 0.006, null, 0.08);
      if (j < 2) { for (i = 0; i < (j ? 2 : 2); i++) for (u = 1.58; u < 4.75; u += 0.255) { if (R() < 0.08) continue; var bi = ((u * 1.7 | 0) + j * 3) % 8, st = 1 + i + (R() < 0.6 ? 1 : 0); for (s = 0; s < st; s++) f.hako(u + q.yr(0.008), 0.22, oy + s * 0.052, 0.05, od - 0.02 - i * 0.2 - 0.17, od - 0.02 - i * 0.2, 'k_bef', bi, '#3a3432', { tt: 'k_bento', ti: bi, ct: '#ffffff', e: 0.1 }); } }
      else if (j === 2) { q.b(1.45, 4.85, oy, oy + 0.06, 15.77 - od + 0.15, 15.74, '#e6ecec'); for (i = 0; i < 2; i++) for (u = 1.56; u < 4.76; u += 0.15) if (R() > 0.06) sando(u + q.yr(0.004), oy + i * 0.06, od - 0.02 - i * 0.16, ((u * 1.3) | 0) % 4); }
      else { [1, 2].forEach(function (z) { q.b(1.45, 4.85, oy, oy + z * 0.055, 15.77 - od + z * 0.085, 15.74, '#e6ecec'); }); for (i = 0; i < 3; i++) for (u = 1.54; u < 4.8; u += 0.13) if (R() > 0.06) onigiri(u + q.yr(0.003), oy + i * 0.055, od - 0.02 - i * 0.085, ((u * 1.9) | 0) % 6); }
    }
    [1.41, 4.89].forEach(function (u2) { q.b(u2 - 0.012, u2 + 0.012, 0.6, 1.95, 15.2, 15.75, '#eef2f2'); }); f.e(2.2, 0.33, 0.553, 0.9, 0.2, 'k_pop', 7); for (u = 1.8; u < 4.7; u += 0.9) { f.e(u, 1.86, 0.33, 0.3, 0.1, 'k_pop', [1, 6, 3, 0][(u * 1.1 | 0) % 4]); }
    f.fuda(3.6, 0.33, 0.553, 1.0, 0.2, 'まいにち とどきます', { iro: '#5a4232', ji: CR });
    f = q.f('oku', 0.2);
    for (j = 0; j < 3; j++) for (a = 4.34, i = 0; a < 12.1; a += 0.232, i++) { if (R() < 0.05) continue; var n0 = (i + j * 4 + (i / 12 | 0)) % 12, z = 0.2 + j * 0.12, y0 = 0.77 + j * 0.16, w0 = 0.19 + (n0 % 3) * 0.012, h0 = 0.25 + (n0 % 2) * 0.02; y0 = j === 0 ? y0 : 0.77 + j * 0.16; f.hako(a + q.yr(0.006), w0, [1.07, 0.91, 0.77][j] - (j === 0 ? 0 : 0) + 0.004, h0 * (j === 0 ? 1 : 0.86), 0.03 + j * 0.12, 0.075 + j * 0.13 + q.yr(0.006), 'k_zasshi', n0, '#f0ece0', { ne: 0.03, yokoNashi: j < 2 }); }
    q.b(0.2, 0.3, 0.75, 1.07, 4.2, 12.2, '#dedad0'); q.b(0.3, 0.42, 0.75, 0.91, 4.2, 12.2, '#dedad0');
    [4.2, 6.87, 9.53, 12.2].forEach(function (v) { q.b(0.2, 0.62, 0.02, 0.98, v - 0.012, v + 0.012, '#cfcac0'); });
    for (i = 0; i < 6; i++) { f.e(4.87 + i * 1.333, 0.42, 0.428, 1.28, 0.25, 'k_manga', 0); }
    for (i = 0; i < 26; i++) { a = 4.3 + i * 0.3 + R() * 0.12; f.hako(a, 0.05 + R() * 0.05, 0.3, 0.19 + R() * 0.03, 0.34, 0.45, null, 0, q.pick(['#e8503a', '#3a8ad8', '#f2c230', '#5ab05a', '#8a6ad0', '#f0ece0'])); }
    f.fuda(5.6, 0.68, 0.426, 0.6, 0.1, 'ざっし', { iro: CR, ji: CHA }); f.fuda(9.6, 0.68, 0.426, 0.6, 0.1, 'まんが', { iro: CR, ji: CHA });
    q.b(0.24, 0.56, 0, 0.05, 3.83, 4.15, '#5a5650'); q.kage(0.15, 0.7, 3.75, 4.2, 0.25); [[0.25, 0.27], [0.53, 0.55]].forEach(function (p) { q.b(p[0], p[1], 0.05, 0.9, 3.84, 3.86, '#9aa0a4'); q.b(p[0], p[1], 0.05, 0.9, 4.12, 4.14, '#9aa0a4'); });
    for (j = 0; j < 3; j++) { q.b(0.26, 0.54, 0.24 + j * 0.24, 0.255 + j * 0.24, 3.85, 4.13, '#8a9094'); q.b(0.27, 0.53, 0.255 + j * 0.24, 0.3 + j * 0.24 + R() * 0.03, 3.88, 4.1, '#eeeae0'); q.men(0.533, 0.275 + j * 0.24, 3.99, 0.2, 0.012, 'oku', { c: '#8a8680' }); } q.b(0.25, 0.55, 0.9, 1.04, 3.98, 4.0, CHA); q.f('oku', 0.55); q.f('kita', 4.0).fuda(0.4, 0.97, 0.003, 0.26, 0.1, 'しんぶん', { iro: CR, ji: CHA }); q.f('minami', 3.98).fuda(0.4, 0.97, 0.003, 0.26, 0.1, 'しんぶん', { iro: CR, ji: CHA });
    f = q.f('oku', 0.9); [0.12, 0.36, 0.6].forEach(function (y2, n) { f.hako(13.1, 0.9, y2, 0.2, 0, 0.012, null, 0, '#e2e6e6'); f.hako(13.1, 0.22, y2 + 0.13, 0.03, 0.012, 0.022, null, 0, '#8a9296'); f.e(12.75, y2 + 0.05, 0.014, 0.08, 0.05, null, 0, { c: ['#f2c230', '#3a8ad8', '#5ab05a'][n] }); });
    f.fuda(12.95, 0.9, 0.002, 0.42, 0.09, 'コピー 1まい 10円', { iro: '#2a5a8a', px: 360 }); q.b(0.3, 0.72, 1.2, 1.215, 13.24, 13.5, '#fdfdf8'); q.b(0.32, 0.7, 1.215, 1.225, 13.26, 13.48, '#f4f4ee', { ryd: 6 }); q.b(0.24, 0.5, 1.1, 1.13, 12.72, 13.1, '#c8ced0');
    q.t(0.34, 1.13, 12.78, 0.035, 0.09, '#5a7a9a'); [[0, 0], [0.012, 0.01], [-0.01, 0.012]].forEach(function (p, n) { q.bou([0.34 + p[0], 1.15, 12.78 + p[1]], [0.34 + p[0] * 3, 1.29, 12.78 + p[1] * 3], 0.004, ['#c0302a', '#2a2a3a', '#2a5a8a'][n]); });
    f = q.f('oku', 1.05); f.e(14.625, 0.5, 0.003, 0.95, 0.34, null, 0, { c: '#4aa8d8' }); f.fuda(14.625, 0.52, 0.006, 0.6, 0.2, 'アイス', { iro: '#ffffff', ji: '#4aa8d8' }); f.e(14.625, 0.2, 0.004, 0.95, 0.03, null, 0, { c: KI });
    [[0.25, 1.05, 14.1, 14.13], [0.25, 1.05, 15.12, 15.15], [0.25, 0.28, 14.13, 15.12], [1.02, 1.05, 14.13, 15.12], [0.25, 1.05, 14.605, 14.645]].forEach(function (p) { q.b(p[0], p[1], 0.82, 0.88, p[2], p[3], '#c8ced2'); });
    q.b(0.24, 0.27, 0.86, 1.5, 14.2, 15.05, '#f4f6f8'); q.f('oku', 0.27).e(14.42, 1.2, 0.003, 0.34, 0.46, 'k_posuta', 5); q.f('oku', 0.27).e(14.84, 1.25, 0.003, 0.34, 0.2, 'k_pop', 5);
    f = q.f('mae', 3.385); [0.5, 1.62].forEach(function (v2, n) { f.e(v2, 0.33, 0.004, 0.3, 0.4, 'k_posuta', n ? 0 : 7); }); f.fuda(2.62, 0.4, 0.004, 0.56, 0.16, '荷物 受けつけ', { iro: CR, ji: '#8a5a2a' });
    q.b(3.27, 3.385, 0.64, 0.655, 2.1, 2.98, '#c8ccd0'); q.b(3.27, 3.28, 0.655, 0.7, 2.1, 2.98, '#c8ccd0'); for (i = 0; i < 9; i++) f.hako(2.15 + i * 0.095, 0.085, 0.655, 0.12 + (i % 3) * 0.012, 0.02, 0.09, 'k_kashi', [10, 5, 7][(i / 3) | 0], ['#4ab8a8', '#f08ab0', '#3a9ad8'][(i / 3) | 0]);
    f = q.f('mae', 3.56); q.b(3.58, 3.92, 1.245, 1.252, 1.43, 1.92, '#c8ccd0'); q.b(3.58, 3.92, 1.082, 1.095, 1.43, 1.92, '#c8ccd0');
    for (i = 0; i < 8; i++) { q.m(3.66 + (i % 2) * 0.13, 1.275, 1.49 + ((i / 2) | 0) * 0.12, 0.045, 0.025, 0.036, i < 4 ? '#b8702e' : '#d89a48'); }
    [['からあげ', 1.52], ['コロッケ', 1.8]].forEach(function (p) { f.fuda(p[1], 1.215, 0.004, 0.2, 0.05, p[0], { iro: '#c0302a', px: 420 }); }); f.e(1.675, 1.49, 0.0, 0.3, 0.13, 'k_pop', 4); q.b(3.562, 3.58, 1.42, 1.56, 1.52, 1.83, '#d8502a');
    q.b(3.56, 3.94, 1.0, 1.06, 0.2, 0.56, '#c8302a'); q.b(3.57, 3.93, 1.06, 1.46, 0.21, 0.55, '#fff6e4', { mat: 'tr', a: 0.24 }); q.b(3.56, 3.94, 1.46, 1.54, 0.2, 0.56, '#c8302a'); [[3.56, 0.2], [3.56, 0.54], [3.92, 0.2], [3.92, 0.54]].forEach(function (p) { q.b(p[0], p[0] + 0.02, 1.06, 1.46, p[1], p[1] + 0.02, '#c8ccd0'); });
    [1.08, 1.27].forEach(function (y3) { q.b(3.58, 3.92, y3 - 0.012, y3, 0.23, 0.53, '#d8dcdc'); for (i = 0; i < 4; i++) { q.m(3.66 + (i % 2) * 0.17, y3 + 0.035, 0.3 + ((i / 2) | 0) * 0.15, 0.062, 0.045, 0.06, y3 > 1.2 && i > 1 ? '#f0d8b0' : '#fbf6ea', { n: 7 }); } }); f.fuda(0.38, 1.5, 0.005, 0.3, 0.06, 'にくまん', { iro: '#fff6dc', ji: '#c8302a', px: 420 });
    q.t(3.5, 1.0, 2.62, 0.04, 0.1, '#7a5a3a'); for (i = 0; i < 5; i++) q.bou([3.5 + q.yr(0.02), 1.02, 2.62 + q.yr(0.02)], [3.5 + q.yr(0.05), 1.2, 2.62 + q.yr(0.05)], 0.004, '#e8d0a0', { n: 4 });
    q.b(3.44, 3.6, 1.0, 1.05, 1.26, 1.36, '#f6f2e6'); q.t(3.5, 1.0, 0.63, 0.032, 0.15, '#e8f4fa'); q.t(3.5, 1.15, 0.63, 0.012, 0.04, '#8a9298'); [0.95, 2.3].forEach(function (v3) { q.f('mae', 3.785).fuda(v3, 1.2, 0.03, 0.2, 0.07, 'まいにちや', { iro: '#f3ead2', ji: '#6b4a2f', px: 420, usui: 1 }); q.f('mae', 3.5).e(v3 + 0.15, 1.05, 0.004, 0.09, 0.06, 'k_pop', 1); });
    f = q.f('mae', 5.15); for (j = 0; j < 4; j++) { var by = j * 0.475 + 0.03; if (j === 0) { for (a = 0.3; a < 3.4; a += 0.5) { q.danbooru(5.2, 5.5, 0.03, 0.26 + R() * 0.1, a, a + 0.4); } continue; } for (a = 0.26; a < 3.7;) { var kd = (R() * 4) | 0, ww; if (kd === 0) { ww = 0.24 + R() * 0.1; f.hako(a + ww / 2, ww, by, 0.16 + R() * 0.1, -0.33, -0.04, null, 0, q.pick(['#c8a070', '#e8dcc0', '#d8b888'])); f.e(a + ww / 2, by + 0.08, -0.037, 0.1, 0.06, null, 0, { c: '#fdfbf2' }); } else if (kd === 1) { ww = 0.3; for (s = 0; s < 4; s++) f.hako(a + 0.14, 0.26, by + s * 0.03, 0.028, -0.32 + q.yr(0.01), -0.05 + q.yr(0.012), null, 0, ['#f6f2e6', '#e6d2a8'][s % 2]); } else if (kd === 2) { ww = 0.36; for (s = 0; s < 3; s++) f.hako(a + 0.06 + s * 0.115, 0.105, by, 0.17, -0.22, -0.05, 'k_nichi', (s + (a * 7 | 0)) % 12, '#f0eee8'); } else { ww = 0.3; for (s = 0; s < 3; s++) f.maru(a + 0.05 + s * 0.1, by, -0.1, 0.035, 0.044, 0.22, null, 0, '#f8f4ea', { ct: '#e6e0d2' }); } a += ww + 0.05; } }
    f = q.f('mae', 5.545); [0.75, 2.0, 3.25].forEach(function (v4, n) { f.hako(v4, 1.16, 1.98, 0.6, 0, 0.03, 'k_menu', n, '#8a6a48'); });
    q.b(3.42, 3.98, 0, 0.96, 3.14, 3.74, '#f2ede2', { sita: 0.25 }); q.b(3.4, 4.0, 0.96, 1.0, 3.13, 3.76, '#ffffff', { t: 'ki_akarui' }); f = q.f('mae', 3.42); f.hako(3.44, 0.5, 0.12, 0.72, 0, 0.012, null, 0, CHA); f.e(3.44, 0.52, 0.015, 0.3, 0.42, 'k_posuta', 7); f.hako(3.44, 0.2, 0.84, 0.06, 0.0, 0.02, null, 0, '#3f3630');
    q.b(3.6, 3.95, 1.62, 1.66, 3.2, 3.66, '#d8d4ca'); [[3.68, 3.28, 0.034, 0.12], [3.68, 3.38, 0.038, 0.15], [3.82, 3.3, 0.034, 0.09]].forEach(function (c) { q.t(c[0], 1.66, c[1], c[2], c[3], '#f8f4ea', { r2: c[2] * 1.15 }); }); q.t(3.8, 1.66, 3.5, 0.045, 0.06, '#5a4a40'); q.t(3.67, 1.66, 3.52, 0.03, 0.12, '#e8dcc0'); q.f('mae', 3.44).fuda(3.425, 1.565, 0.003, 0.34, 0.07, 'ひきたて コーヒー', { iro: '#f3ead2', ji: '#5a3420', px: 420 }); [3.34, 3.425, 3.51].forEach(function (v, n) { q.b(3.425, 3.44, 1.33, 1.365, v - 0.025, v + 0.025, ['#c8302a', '#d9a521', '#3a7ac0'][n], { kado: 0.005 }); }); q.b(3.4, 3.44, 1.25, 1.3, 3.39, 3.46, '#8a9298'); q.f('mae', 3.435).fuda(3.42, 1.46, 0.003, 0.3, 0.13, 'カップを おいて\nボタンを おす', { iro: '#5a4232', px: 480 }); q.f('mae', 3.44).fuda(3.225, 1.37, 0.003, 0.09, 0.05, 'S 120円', { iro: '#c0302a', px: 800 }); q.f('mae', 3.44).fuda(3.625, 1.37, 0.003, 0.09, 0.05, 'L 180円', { iro: '#c0302a', px: 800 });
    f = q.f('kita', 0.101); f.hako(1.35, 1.24, 1.08, 1.0, -0.018, 0.012, null, 0, '#a8804e'); f.e(1.35, 1.58, 0.014, 1.16, 0.92, null, 0, { c: '#d2ae78' });
    f = q.f('kita', 0.113); [[0.98, 1.66, 0.34, 0.48, 2], [1.36, 1.72, 0.32, 0.44, 3], [1.72, 1.64, 0.34, 0.48, 6]].forEach(function (p) { f.kami(p[0], p[1], p[2], p[3], 'k_posuta', p[4], { pin: q.pick(['#e8503a', '#3a8ad8', '#5ab05a']) }); }); [[1.35, 1.32, 'おとしもの\nあります'], [0.98, 1.28, '町の そうじ\n日よう 朝8時'], [1.72, 1.28, 'ピアノ\nおしえます']].forEach(function (p) { f.fuda(p[0], p[1], 0.006, 0.32, 0.2, p[2], { iro: '#3a4a6a', px: 480, rz: q.yr(0.03) }); });
    q.kage(2.1, 2.95, 0.05, 0.75, 0.3); q.b(2.22, 2.82, 0, 0.82, 0.1, 0.58, '#e6eaea'); q.b(2.22, 2.82, 0.82, 1.5, 0.1, 0.38, '#dde3e4'); q.b(2.2, 2.84, 1.5, 1.6, 0.09, 0.42, '#2a5a8a');
    f = q.f('kita', 0.38); f.e(2.52, 1.24, 0.004, 0.4, 0.27, 'k_kiji', 2); f.e(2.52, 1.43, 0.004, 0.36, 0.08, null, 0, { c: '#f4f6f4' }); f.fuda(2.52, 1.43, 0.006, 0.34, 0.07, 'お金の お引き出し', { iro: '#2a5a8a', px: 420 }); q.men(2.42, 0.825, 0.48, 0.2, 0.13, 'ue', { t: 'k_kiji', uv: uv('k_kiji', 1) }); q.b(2.6, 2.76, 0.82, 0.835, 0.43, 0.54, '#9aa4a8'); q.b(2.62, 2.74, 0.835, 0.837, 0.47, 0.49, '#4a5258'); f = q.f('kita', 0.42); f.fuda(2.52, 1.55, 0.004, 0.3, 0.085, 'ATM', { iro: '#ffffff', ji: '#2a5a8a', px: 420 }); q.f('kita', 0.58).e(2.52, 0.42, 0.003, 0.46, 0.3, 'k_kiji', 0);
    q.ire(0.38, 0.62, 0.25, 0.47, 0.02, 0.42, 0.015, '#8a9298'); [['#3a6ad0', 0.45, 0.32], ['#e8e6e0', 0.55, 0.4], ['#c8485a', 0.46, 0.41]].forEach(function (c, n) { q.bou([c[1], 0.05, c[2]], [c[1] + q.yr(0.03), 0.62, c[2] + q.yr(0.02)], 0.022, c[0], { n: 6, r2: 0.03 }); q.bou([c[1] + 0.01, 0.62, c[2]], [c[1] + 0.02, 0.78, c[2]], 0.007, '#7a5a40'); }); f = q.f('kita', 0.101); f.fuda(0.5, 1.0, 0.003, 0.34, 0.14, 'かさ立て', { iro: '#2a4a7a' });
    f.fuda(2.52, 1.98, 0.003, 0.62, 0.14, 'まわりに 気をつけて', { iro: '#c0302a', px: 360 }); q.t(3.12, 0, 0.2, 0.07, 0.42, '#c8302a', { n: 9 }); q.t(3.12, 0.42, 0.2, 0.03, 0.08, '#3a3e42', { n: 6 }); f.fuda(3.12, 0.8, 0.003, 0.24, 0.12, '消火器', { iro: '#ffffff', ji: '#c8302a' });
    for (i = 4; i < 9; i++) SN.kago(q.M, q.k, 0.55 + q.yr(0.008), 0.02 + i * 0.045 + 0.18, 3.55 + q.yr(0.008), 0.45, 0.32, i % 2 ? '#a85430' : '#9a4a2a'); [0.44, 0.66].forEach(function (u3) { q.bou([u3, 0.6, 3.42], [u3, 0.6, 3.68], 0.008, '#e8e4da'); });
    q.men(0.71, 0.0132, 2.0, 0.8, 1.55, 'ue', { c: '#6b645e' }); q.patch(1.9, 3.7, 2.2, 0.8, '#9a968c', 0.2); q.patch(4.45, 9.8, 0.9, 7, '#9a968c', 0.18); q.patch(1.25, 8.2, 0.7, 6, '#ffffff', 0.22); q.patch(2.9, 6.7, 2.2, 0.8, '#9a968c', 0.16); q.patch(3.0, 14.3, 3.2, 1.0, '#9a968c', 0.18);
    [[2.75, 0.95, 0], [2.1, 0.95, 0], [2.75, 2.3, 0], [2.1, 2.3, 0]].forEach(function (p) { q.men(p[0], 0.0065, p[1], 0.26, 0.26, 'ue', { t: 'k_yuka', uv: uv('k_yuka', 0), rz: q.su < 0 ? Math.PI / 2 : -Math.PI / 2 }); }); q.men(1.75, 0.0065, 3.95, 0.34, 0.34, 'ue', { t: 'k_yuka', uv: uv('k_yuka', 1) }); q.men(4.45, 0.0065, 4.4, 0.34, 0.34, 'ue', { t: 'k_yuka', uv: uv('k_yuka', 1) });
    [[2.9, 6.7], [2.9, 11.2]].forEach(function (p) { q.b(p[0] - 0.42, p[0] + 0.42, 2.755, 2.8, p[1] - 0.42, p[1] + 0.42, '#e8eae6'); q.men(p[0], 2.753, p[1], 0.8, 0.8, 'shita', { t: 'k_kuukou' }); }); [[1.1, 4.6], [1.1, 9.4], [4.4, 14.0]].forEach(function (p) { q.t(p[0], 2.78, p[1], 0.09, 0.02, '#dcdcd4', { n: 10 }); }); [[4.4, 6.0], [1.4, 12.0]].forEach(function (p) { q.t(p[0], 2.765, p[1], 0.05, 0.035, '#f4f4ee'); });
    f = q.f('oku', 0.21); f.hako(2.0, 0.56, 2.56, 0.18, 0, 0.03, null, 0, '#e8f2ea'); f.fuda(2.0, 2.65, 0.034, 0.5, 0.15, '出口', { iro: '#ffffff', ji: '#2f9a5a' });
    f = q.f('mae', 5.52); f.fuda(4.35, 1.55, 0.004, 0.42, 0.12, 'お店の人だけ', { iro: '#5a5e62' }); f.hako(4.35, 0.62, 0.06, 0.22, 0, 0.004, null, 0, '#a8a8a2');
  }
  function jukuMoyou(A) {
    A.add('jk_wb', 640, 240, function (g, w, h) {
      E.fill(g, '#fbfcfc', 0, 0, w, h); g.strokeStyle = 'rgba(150,165,180,0.22)'; g.lineWidth = 9; for (var i = 0; i < 5; i++) { g.beginPath(); g.moveTo(40 + i * 110, 60 + i * 20); g.bezierCurveTo(120 + i * 90, 20, 160 + i * 80, 160, 260 + i * 80, 120); g.stroke(); }
      T(g, ji('jk_wb', '小数のかけ算'), 28, 32, 33, '#2a4a8a', 300, { al: 'left' }); E.fill(g, '#2a4a8a', 28, 52, 206, 3);
      T(g, '2.4 × 3 = ?', 40, 84, 30, '#2a2a2a', 260, { al: 'left', te: 1, w: 600 }); T(g, '24 × 3 = 72', 40, 124, 26, '#2a2a2a', 240, { al: 'left', te: 1, w: 600 }); T(g, '2.4 × 3 = 7.2', 40, 166, 30, '#c0302a', 260, { al: 'left', te: 1, w: 700 }); T(g, '小数点の 場所に 注意!', 40, 210, 22, '#2a7a4a', 260, { al: 'left', te: 1, w: 700 });
      g.strokeStyle = '#8a9aaa'; g.lineWidth = 2; g.beginPath(); g.moveTo(320, 26); g.lineTo(320, 214); g.stroke();
      T(g, 'ひっ算', 372, 40, 24, '#2a4a8a', 90); T(g, '2.4', 390, 82, 32, '#2a2a2a', 80, { te: 1, w: 600 }); T(g, '×  3', 380, 118, 32, '#2a2a2a', 100, { te: 1, w: 600 }); E.fill(g, '#2a2a2a', 344, 138, 84, 3); T(g, '7.2', 390, 164, 34, '#c0302a', 80, { te: 1, w: 700 });
      kaku(g, '#fff3b8', 460, 26, 156, 92, 4); T(g, '今日の めあて', 538, 44, 19, '#c0302a', 140); T(g, '位を そろえて', 538, 72, 20, '#3a3a3a', 140, { te: 1 }); T(g, '計算しよう', 538, 98, 20, '#3a3a3a', 140, { te: 1 });
      T(g, 'しゅくだい', 462, 144, 21, '#2a4a8a', 130, { al: 'left' }); T(g, 'ドリル 24ページ', 462, 174, 21, '#2a2a2a', 160, { al: 'left', te: 1, w: 600 }); T(g, '1ばん〜6ばん', 462, 202, 21, '#2a2a2a', 160, { al: 'left', te: 1, w: 600 });
    }, 1, true);
    A.add('jk_keiji', 384, 272, function (g, w, h) {
      E.fill(g, '#c0935e', 0, 0, w, h); E.tsubu(g, w, h, 1400, '#8a5a3a', 0.3, 1, 3);
      function K(x, y, ww, hh, c, rz) { g.save(); g.translate(x + ww / 2, y + hh / 2); g.rotate(rz || 0); E.fill(g, 'rgba(70,40,20,0.25)', -ww / 2 + 3, -hh / 2 + 4, ww, hh); E.fill(g, c, -ww / 2, -hh / 2, ww, hh); }
      function P(c, y) { E.maru(g, 0, y, 5, c); g.restore(); }
      K(14, 14, 156, 112, '#fffaf0', -0.02); T(g, ji('jk_keiji', '講習会 受付中'), 0, -30, 23, '#c0302a', 140); T(g, '国語・算数・英語', 0, -2, 17, '#3a4a6a', 140); T(g, 'くわしくは 受付へ', 0, 24, 15, '#3a4a6a', 140); P('#d03a2a', -48);
      K(190, 10, 178, 82, '#e8f4ff', 0.015); T(g, '自習室は 夜8時まで', 0, -12, 18, '#2a4a7a', 164); T(g, 'しずかに 使いましょう', 0, 14, 15, '#2a4a7a', 164); P('#3a8ad8', -34);
      K(18, 142, 112, 116, '#fff0c8', 0.02); T(g, '今月の漢字', 0, -40, 17, '#7a4a1a', 100); T(g, '努力', 0, 6, 46, '#3a2a20', 100); P('#5ab05a', -52);
      K(146, 110, 104, 144, '#ffe4ea', -0.015); T(g, 'わすれ物', 0, -50, 18, '#a83a5a', 90); T(g, 'あずかって', 0, -20, 16, '#5a3a40', 90); T(g, 'います', 0, 4, 16, '#5a3a40', 90); kaku(g, '#6a8aa8', -26, 24, 52, 22, 6); P('#d03a2a', -64);
      K(266, 108, 104, 148, '#eaf6e2', 0.02); T(g, '読書カード', 0, -54, 17, '#3f7a3a', 92); for (var s = 0; s < 12; s++) { E.fill(g, '#ffffff', -42 + (s % 4) * 22, -34 + ((s / 4) | 0) * 26, 18, 20); if (s < 9) T(g, '★', -33 + (s % 4) * 22, -23 + ((s / 4) | 0) * 26, 14, '#f0a820', 16); } T(g, 'あと3さつ!', 0, 58, 14, '#3f7a3a', 92); P('#f2c230', -66);
    }, 1, true);
    A.add('jk_kami', 96, 72, function (g, w, h) { E.fill(g, '#fdfdf8', 0, 0, w, h); T(g, 'れんしゅう', 26, 10, 9, '#5a6a8a', 46); for (var i = 0; i < 4; i++) { T(g, ['3.2 × 4 =', '1.5 × 6 =', '0.8 × 7 =', '2.6 × 5 ='][i], 10, 24 + i * 12, 9, '#4a4a55', 60, { al: 'left', w: 600 }); if (i < 3) T(g, ['12.8', '9', '5.6'][i], 66, 24 + i * 12, 9, '#6a7ab0', 24, { te: 1, w: 600 }); } }, 1, true);
    var PO = [
      function (g, w, h) { E.fill(g, '#fdfdf8', 0, 0, w, h); E.fill(g, '#2a4a7a', 0, 0, w, 34); T(g, 'じゅぎょうの 時間わり', w / 2, 18, 21, '#ffffff', w - 16); var D = ['月', '火', '水', '木', '金', '土'], H = ['4時半', '5時半', '6時半', '7時半'], K = ['算数', '国語', '英語', '理科', '社会', '作文'], C = ['#dcebfa', '#fde6e2', '#fdf3cc', '#e2f3dc', '#efe4f8', '#f8ead8']; for (var x = 0; x < 6; x++) { E.fill(g, '#e6ecf4', 50 + x * 33, 40, 31, 22); T(g, D[x], 65 + x * 33, 52, 15, '#2a4a7a', 28); } for (var y = 0; y < 4; y++) { T(g, H[y], 26, 78 + y * 28, 13, '#2a4a7a', 44); for (x = 0; x < 6; x++) { var n = (x * 5 + y * 3 + (x > 2 ? 1 : 0)) % 7; if (n > 5) continue; E.fill(g, C[n], 50 + x * 33, 65 + y * 28, 31, 26); T(g, K[n], 65 + x * 33, 79 + y * 28, 12, '#3a3a4a', 30); } } },
      function (g, w, h) { E.fill(g, '#fffdf4', 0, 0, w, h); T(g, 'かけ算 九九', w / 2, 18, 22, '#c0302a', w - 20); for (var i = 0; i < 81; i++) { var x = i % 9, y = (i / 9) | 0; E.fill(g, (x + y) % 2 ? '#f4f0dc' : '#fbe6d8', 14 + x * 25.4, 36 + y * 15.4, 24, 14.4); T(g, String((x + 1) * (y + 1)), 26 + x * 25.4, 44 + y * 15.4, 11.5, '#3a3a4a', 22); } },
      function (g, w, h) { E.fill(g, '#eef6fb', 0, 0, w, h); T(g, '図形の 面積', w / 2, 20, 23, '#2a4a8a', w - 20); g.fillStyle = '#8ac0e8'; g.fillRect(24, 48, 60, 44); g.fillStyle = '#f2b04a'; g.beginPath(); g.moveTo(108, 92); g.lineTo(168, 92); g.lineTo(140, 46); g.fill(); E.maru(g, 212, 70, 24, '#8ac86a'); T(g, 'たて×よこ', 54, 108, 14, '#3a3a4a', 76); T(g, '底辺×高さ÷2', 138, 108, 13, '#3a3a4a', 84); T(g, '半径×半径×3.14', 212, 124, 12, '#3a3a4a', 84); g.fillStyle = '#c89ad8'; g.beginPath(); g.moveTo(44, 158); g.lineTo(104, 158); g.lineTo(86, 128); g.lineTo(26, 128); g.fill(); T(g, '底辺×高さ', 150, 146, 14, '#3a3a4a', 80); },
      function (g, w, h) { E.fill(g, '#fff8e6', 0, 0, w, h); T(g, 'ことわざ', w / 2, 20, 23, '#7a4a1a', w - 20); ['七転び 八起き', '石の上にも 三年', '急がば まわれ', 'ちりも つもれば 山となる'].forEach(function (s, i) { E.maru(g, 22, 52 + i * 31, 9, ['#e8503a', '#3a8ad8', '#5ab05a', '#f2a030'][i]); T(g, s, 40, 53 + i * 31, 18, '#3a2f28', w - 52, { al: 'left', te: 1 }); }); },
      function (g, w, h) { E.fill(g, '#f4faf0', 0, 0, w, h); T(g, 'アルファベット', w / 2, 18, 20, '#2f7a4a', w - 20); for (var i = 0; i < 26; i++) { var x = 14 + (i % 7) * 33, y = 36 + ((i / 7) | 0) * 35; kaku(g, ['#e8503a', '#f29a2a', '#3a8ad8', '#5ab05a', '#8a6ad0'][i % 5], x, y, 29, 30, 5); T(g, String.fromCharCode(65 + i) + String.fromCharCode(97 + i), x + 14.5, y + 16, 17, '#ffffff', 26); } },
      function (g, w, h) { E.fill(g, '#e2f0f8', 0, 0, w, h); T(g, '水の めぐり', w / 2, 20, 22, '#2a5a8a', w - 20); E.fill(g, '#4a9ad0', 0, 140, w, 36); g.fillStyle = '#7ab060'; g.beginPath(); g.moveTo(130, 142); g.lineTo(200, 66); g.lineTo(256, 142); g.fill(); [[70, 60], [92, 54], [112, 62]].forEach(function (p) { E.maru(g, p[0], p[1], 17, '#ffffff'); }); E.maru(g, 30, 52, 15, '#f6c84a'); g.strokeStyle = '#4a9ad0'; g.lineWidth = 3; [150, 164, 178].forEach(function (x) { g.beginPath(); g.moveTo(x, 70); g.lineTo(x - 5, 88); g.stroke(); }); T(g, 'くも', 92, 60, 14, '#4a6a8a', 40); T(g, 'あめ', 142, 100, 14, '#2a5a8a', 40); T(g, 'うみ', 50, 158, 15, '#ffffff', 40); T(g, 'かわ', 178, 130, 14, '#ffffff', 40); }
    ]; masu(A, 'j_po', 3, 2, 256, 176, function (g, w, h, i) { PO[i](g, w, h); });
    masu(A, 'j_tate', 5, 2, 96, 160, function (g, w, h, i) {
      if (i < 4) { E.fill(g, '#fffaf0', 0, 0, w, h); E.fill(g, '#d8302a', 0, 0, w, 34); T(g, '合格', w / 2, 18, 27, '#ffffff', w - 10); tate(g, ['県立高校', '私立中学', '県立高校', '中高一貫'][i], w / 2, 54, 24, '#2a2a3a', 25); T(g, 'おめでとう!', w / 2, 146, 13, '#c0302a', w - 10); }
      else if (i < 8) { E.fill(g, '#fbf8ee', 0, 0, w, h); E.fill(g, ['#5a7a9a', '#8a5a4a', '#5a8a5a', '#8a7a4a'][i - 4], 0, 0, w, 7); E.fill(g, ['#5a7a9a', '#8a5a4a', '#5a8a5a', '#8a7a4a'][i - 4], 0, h - 7, w, 7); var s = ['前進', '努力', 'きぼう', '継続'][i - 4]; s.split('').forEach(function (c, n) { T(g, c, w / 2, s.length > 2 ? 38 + n * 42 : 48 + n * 62, s.length > 2 ? 40 : 56, '#2a2624', 70, { te: 1 }); }); }
      else if (i === 8) { E.fill(g, '#f4f8fb', 0, 0, w, h); T(g, '自習室の', w / 2, 18, 17, '#2a4a7a', 84); T(g, 'きまり', w / 2, 37, 19, '#2a4a7a', 84); ['しずかに', 'ゆずりあう', '机を ふく', '本は もどす'].forEach(function (t, n) { T(g, (n + 1) + '. ' + t, 6, 64 + n * 24, 14, '#3a3a4a', 86, { al: 'left' }); }); }
      else { E.fill(g, '#fdf6e0', 0, 0, w, h); T(g, 'ごあんない', w / 2, 18, 16, '#7a4a1a', 86); [['受付', '#3a6aa8'], ['教室', '#5ab05a'], ['自習室', '#f29a2a']].forEach(function (r, n) { kaku(g, r[1], 10, 36 + n * 40, 76, 32, 5); T(g, r[0], 48, 53 + n * 40, 20, '#ffffff', 70); }); }
    });
    var KU = ['さんすう', 'こくご', 'りか', 'しゃかい', 'えいご', 'かんじ', 'ドリル', 'じてん', 'ずかん', 'もんだい', 'ことば', 'れきし', '計算', '作文', '地図', '文法'];
    masu(A, 'j_hon', 16, 1, 28, 160, function (g, w, h, i) { var c = ['#3a6aa8', '#c0473b', '#4f8f5a', '#c8963a', '#7a5a9a', '#f0ece0', '#2f8a9a', '#7a4a2a'][i % 8], j = i % 8 === 5 ? '#2a4a7a' : '#ffffff'; E.fill(g, c, 0, 0, w, h); E.fill(g, 'rgba(255,255,255,0.3)', 0, 8, w, 3); E.fill(g, 'rgba(255,255,255,0.3)', 0, h - 26, w, 2); tate(g, KU[i], w / 2, 30, 20, j, KU[i].length > 3 ? 23 : 30); E.maru(g, w / 2, h - 13, 6, 'rgba(255,255,255,0.75)'); });
    A.add('j_genkou', 96, 72, function (g, w, h) { E.fill(g, '#fdfcf4', 0, 0, w, h); g.strokeStyle = 'rgba(200,110,80,0.55)'; g.lineWidth = 1; for (var x = 6; x < w - 4; x += 10) for (var y = 6; y < h - 6; y += 10) g.strokeRect(x, y, 8, 9); g.fillStyle = 'rgba(50,50,60,0.75)'; for (var i = 0; i < 38; i++) { var a = 8 - ((i / 6) | 0); T(g, 'わたしは本がすきです。まいにちすこしずつ読みます。あたらしいことばを見つけると'.charAt(i), 10 + a * 10, 11 + (i % 6) * 10, 7, '#3a3a44', 8, { te: 1 }); } }, 1, true);
    A.add('j_chizu', 192, 128, function (g, w, h) { E.fill(g, '#cfe6f2', 0, 0, w, h); T(g, '町の ちず', 40, 14, 15, '#2a5a8a', 70); E.fill(g, '#e8efd8', 8, 26, w - 16, h - 34); E.fill(g, '#8ac0e0', 8, 96, w - 16, 24); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.moveTo(8, 60); g.lineTo(w - 8, 66); g.moveTo(60, 26); g.lineTo(66, 96); g.moveTo(130, 26); g.lineTo(126, 96); g.stroke(); [[30, 42, '学校', '#e8803a'], [96, 44, '駅', '#3a6aa8'], [156, 44, '公園', '#5a9a48'], [96, 82, '商店街', '#c0473b'], [96, 109, '海', '#2a5a8a']].forEach(function (p) { T(g, p[2], p[0], p[1], 14, p[3], 60); }); }, 1, true);
  }
  function honretsu(q, f, a0, a1, y, hh, d1, dep) {
    var R = q.R, a = a0; while (a < a1 - 0.04) {
      var i = (R() * 16) | 0, n = 3 + ((R() * 5) | 0), h = Math.min(hh - 0.02, 0.2 + R() * 0.075), w = 0.03 + R() * 0.016, c = ['#3a6aa8', '#c0473b', '#4f8f5a', '#c8963a', '#7a5a9a', '#f0ece0', '#2f8a9a', '#7a4a2a'][i % 8];
      for (var s = 0; s < n && a + w < a1; s++) { var z = q.yr(0.008); f.hako(a + w / 2, w - 0.002, y, h, d1 - dep, d1 + z, 'j_hon', i, c, { ct: '#f4efe0', yokoNashi: s > 0 && s < n - 1 }); a += w; }
      a += R() < 0.3 ? 0.05 + R() * 0.06 : 0.004;
    }
  }
  function juku(q) {
    var R = q.R, f, i, j, s, KIW = '#8a6a48';
    q.heya(1, 'uketsuke'); SN.keikou(q.M, q.k, 4.2, 5.4, 1.8, 2.6, 0, { c: '#fbfdff' }); q.M.lamp(4.8, 2.3, 1.8, '#ffffff', 3.6, 0.45, 'juku', 1);
    f = q.f('minami', 3.945);
    f.gaku(3.55, 1.62, 1.0, 0.7, 'j_po', 0, '#3a5a8a'); [0, 1, 2, 3].forEach(function (n) { f.kami(1.95 + n * 0.29, 1.66 + (n % 2) * 0.03, 0.25, 0.42, 'j_tate', n); }); f.fuda(2.38, 2.08, 0.006, 1.1, 0.2, '合格 おめでとう!', { iro: '#ffffff', ji: '#d8302a' }); f.gaku(4.75, 1.62, 0.36, 0.6, 'j_tate', 9, '#c9a274'); f.e(2.95, 2.33, 0.004, 5.0, 0.03, null, 0, { c: '#3a6aa8' }); f.e(2.95, 2.29, 0.004, 5.0, 0.012, null, 0, { c: '#f2c230' });
    q.kage(0.05, 0.7, 2.95, 3.95, 0.3); q.b(0.24, 0.57, 0, 0.06, 3.02, 3.9, '#5a5e62'); q.b(0.22, 0.56, 0.06, 1.24, 3.0, 3.03, '#dcd8cc'); q.b(0.22, 0.56, 0.06, 1.24, 3.87, 3.9, '#dcd8cc'); q.b(0.22, 0.24, 0.06, 1.24, 3.0, 3.9, '#d2cec2'); [0.06, 0.44, 0.82, 1.22].forEach(function (y) { q.b(0.22, 0.57, y, y + 0.025, 3.0, 3.9, '#e8e4da'); });
    f = q.f('oku', 0.57); for (j = 0; j < 3; j++) for (var a = 3.06; a < 3.82; a += 0.075) if (R() > 0.12) { var bc = ['#3a6aa8', '#e8e4da', '#4f8f5a', '#c8963a'][((a * 5) | 0) % 4]; f.hako(a, 0.068, 0.085 + j * 0.38, 0.29, -0.28, -0.03 + q.yr(0.01), null, 0, bc); f.e(a, 0.085 + j * 0.38 + 0.19, -0.018, 0.04, 0.12, null, 0, { c: '#fdfbf2' }); } q.b(0.28, 0.5, 1.245, 1.33, 3.1, 3.4, '#e6dcc0'); q.hachi(0.4, 1.245, 3.68, 0.7, '#e8e4da', 0.42, 0.4);
    f = q.f('oku', 2.0); f.kami(0.85, 0.8, 0.22, 0.3, 'j_tate', 9, { rz: 0 }); f.fuda(1.7, 0.45, 0.008, 1.5, 0.2, '見学・ご相談 いつでも どうぞ', { iro: '#ffffff', ji: '#3a6aa8', px: 200 }); f.e(2.52, 0.8, 0.004, 0.42, 0.28, 'j_po', 0);
    q.b(1.42, 1.62, 1.04, 1.09, 1.95, 2.13, '#4a5058'); q.b(1.43, 1.49, 1.09, 1.13, 1.94, 2.14, '#3a4048', { kado: 0.012 }); q.t(1.88, 1.04, 1.34, 0.032, 0.16, '#e8f4fa'); q.t(1.88, 1.2, 1.34, 0.012, 0.04, '#8a9298'); q.t(1.84, 1.04, 2.02, 0.04, 0.022, '#c8b060', { r2: 0.02 }); q.t(1.5, 1.04, 1.4, 0.038, 0.1, '#5a7aa0'); for (i = 0; i < 4; i++) q.bou([1.5, 1.06, 1.4], [1.5 + q.yr(0.04), 1.22, 1.4 + q.yr(0.04)], 0.0045, q.pick(['#c0302a', '#2a4a8a', '#f2c230', '#3a3a3a']), { n: 4 });
    q.b(1.86, 1.98, 1.04, 1.055, 0.56, 1.06, '#c8c4b8'); f = q.f('oku', 1.9); [0.66, 0.81, 0.96].forEach(function (v, n) { f.hako(v, 0.12, 1.055, 0.17, 0, 0.03, 'j_po', [0, 2, 4][n], '#f4f0e4', { ne: 0.02 }); });
    q.b(0.62, 0.9, 0.72, 0.735, 1.38, 1.68, '#dcd8cc'); q.t(0.8, 0.72, 1.95, 0.04, 0.09, '#f2f0e6'); q.b(0.75, 1.02, 0.72, 0.74, 1.72, 1.92, '#fdfbf2', { ryd: 8 }); q.t(0.55, 0, 2.55, 0.13, 0.3, '#7a8084', { n: 10, r2: 0.15 });
    f = q.f('kita', 0.081); q.b(2.46, 3.74, 0.93, 0.96, 0.08, 0.42, '#ffffff', { t: 'ki_akarui' }); f = q.f('kita', 0.4); [2.72, 3.1, 3.48].forEach(function (u, n) { f.hako(u, 0.34, 0.1, 0.78, 0, 0.012, null, 0, '#d8d4c8'); q.b(u - 0.02, u + 0.02, 0.6, 0.63, 0.41, 0.43, '#8a8e92'); });
    f = q.f('kita', 0.081); f.gaku(3.1, 1.75, 1.0, 0.7, 'jk_keiji', 0, KIW); f.gaku(2.0, 1.7, 0.62, 0.42, 'j_chizu', 0, '#c9a274'); f.kami(1.2, 1.62, 0.3, 0.5, 'j_tate', 5); f.kami(0.8, 1.6, 0.3, 0.5, 'j_tate', 6); f.kami(4.0, 1.86, 0.3, 0.5, 'j_tate', 7);
    f = q.f('mae', 6.9); f.hako(2.0, 1.48, 0.96, 0.04, 0, 0.03, null, 0, KIW); f.hako(2.0, 1.48, 2.0, 0.04, 0, 0.03, null, 0, KIW); f.hako(1.28, 0.04, 0.96, 1.08, 0, 0.03, null, 0, KIW); f.hako(2.72, 0.04, 0.96, 1.08, 0, 0.03, null, 0, KIW);
    q.kage(6.5, 7.0, 1.2, 2.8, 0.3); [1.25, 1.62, 2.0, 2.38, 2.73].forEach(function (v) { q.b(6.62, 6.93, 0, 0.9, v - 0.012, v + 0.012, '#ffffff', { t: 'ki_akarui' }); }); [0.04, 0.32, 0.6, 0.88].forEach(function (y, n) { q.b(n > 2 ? 6.6 : 6.62, 6.93, y, y + 0.025, 1.24, 2.74, '#ffffff', { t: 'ki_akarui' }); }); q.b(6.91, 6.93, 0, 0.9, 1.25, 2.73, '#d8b888', { sita: 0.3 });
    f = q.f('mae', 6.62); for (j = 0; j < 3; j++) for (i = 0; i < 4; i++) { var vc = 1.43 + i * 0.375, col = j === 2 ? '#8a5a4a' : j === 1 ? '#4a7a6a' : '#3a5a8a'; if ((i * 3 + j) % 7 === 5) continue; [-0.055, 0.055].forEach(function (z) { var y = 0.065 + j * 0.28, x = vc + z; q.b(6.66, 6.88, y, y + 0.015, x - 0.042, x + 0.042, koi(col, 1.35), { kado: 0.005 }); f.q([[x - 0.045, y, -0.02], [x + 0.045, y, -0.02], [x + 0.038, y + 0.055, -0.1], [x - 0.038, y + 0.055, -0.1]], [0, 1, 1], col); f.q([[x - 0.038, y + 0.055, -0.1], [x + 0.038, y + 0.055, -0.1], [x + 0.04, y + 0.04, -0.15], [x - 0.04, y + 0.04, -0.15]], [0, 1, 0], koi(col, 1.08)); }); }
    f.fuda(2.0, 0.84, 0.004, 0.8, 0.075, 'スリッパ(先生・お客さま)', { iro: '#5a4232', px: 420 }); q.hachi(6.76, 0.905, 2.6, 0.5, '#c8a080', 0.42, 0.4); q.b(6.68, 6.86, 0.905, 1.0, 1.36, 1.6, '#e8e0cc');
    f = q.f('mae', 6.919); f.kami(3.35, 1.6, 0.34, 0.56, 'j_tate', 4); f.kami(0.75, 1.62, 0.5, 0.35, 'j_po', 3);
    q.b(3.5, 3.78, 0.42, 0.435, 3.5, 3.7, '#dcebfa', { ryd: 12 }); q.b(2.75, 3.0, 0.42, 0.44, 3.52, 3.72, '#fdeec0', { ryd: -8 }); q.b(2.62, 4.58, 0.4, 0.425, 3.44, 3.89, '#6a8ab0', { kado: 0.01 }); [3.27, 3.93].forEach(function (u) { q.b(u - 0.004, u + 0.004, 0.425, 0.427, 3.46, 3.86, '#46648a'); });
    q.hachi(5.2, 0, 3.66, 1.5, '#e2ddd0', 0.5, 0.7); q.kusa(4.4, 0.55, 0.47, 0.75, 0.85); q.t(6.65, 0, 0.45, 0.155, 0.02, '#5a656c', { n: 10 });
    q.patch(5.6, 2.0, 1.4, 2.2, '#86827a', 0.22); q.patch(3.4, 2.6, 2.2, 1.2, '#ffffff', 0.12); q.patch(6.2, 3.4, 1.0, 1.0, '#7a766e', 0.2); q.men(5.95, 0.0132, 0.68, 1.15, 0.9, 'ue', { c: '#77777f' });
    f = q.f('kita', 0.081); q.t(5.02, 0, 0.18, 0.07, 0.4, '#c8302a', { n: 9 }); q.t(5.02, 0.4, 0.18, 0.026, 0.07, '#3a3e42', { n: 6 }); f.fuda(5.02, 0.72, 0.003, 0.22, 0.1, '消火器', { iro: '#ffffff', ji: '#c8302a' });
    f = q.f('minami', 3.945); f.fuda(6.3, 2.22, 0.006, 0.9, 0.18, '教室・自習室', { iro: '#ffffff', ji: '#3a6aa8' });
    q.heya(2, 'rouka');
    f = q.f('mae', 6.6); for (j = 0; j < 5; j++) honretsu(q, f, 6.06, 9.54, j * 0.36 + 0.03, 0.33, -0.05, 0.2);
    [6.0, 7.2, 8.4, 9.6].forEach(function (v) { q.b(6.58, 6.93, 0, 1.82, v - 0.015, v + 0.015, '#e8e4da'); }); q.b(6.6, 6.94, 1.8, 1.83, 6.0, 9.6, '#efebe0'); ['国語・作文', '算数・数学', '理科・社会・英語'].forEach(function (t, n) { f.fuda(6.6 + n * 1.2, 1.82, 0.022, 0.62, 0.09, t, { iro: '#ffffff', ji: '#3a6aa8', px: 360 }); });
    [[6.3, 0.3, 0.24], [6.9, 0.22, 0.28], [9.1, 0.32, 0.2]].forEach(function (p, n) { q.danbooru(6.66, 6.92, 1.83, p[2] * 0.8, p[0] - p[1] / 2, p[0] + p[1] / 2, ['#c8a070', '#e6dcc0', '#d0ac7c'][n]); });
    f = q.f('oku', 5.656);
    [[6.35, 1], [7.3, 2], [8.25, 3], [9.2, 5]].forEach(function (p) { f.gaku(p[0], 1.55, 0.62, 0.43, 'j_po', p[1], '#c9a274'); }); [4, 5, 6, 7].forEach(function (n, k2) { f.kami(10.0 + k2 * 0.36, 1.55, 0.28, 0.47, 'j_tate', n); }); f.fuda(10.55, 1.95, 0.005, 0.9, 0.14, 'みんなの 書', { iro: '#7a4a1a' });
    [0, 1, 2, 3, 4].forEach(function (n) { f.kami(13.0 + n * 0.46, 1.5 + (n % 2) * 0.03, 0.4, 0.3, 'j_genkou', 0); }); f.fuda(13.9, 1.86, 0.005, 1.0, 0.14, '作文の ひろば', { iro: '#2f7a4a' });
    f.e(8.65, 1.02, 0.005, 5.76, 0.05, 'ki_akarui', 0, {}); f.e(14.2, 1.02, 0.005, 3.3, 0.05, 'ki_akarui', 0, {});
    [[4.72, '教室'], [11.52, '自習室']].forEach(function (p) { q.b(5.64, 5.9, 2.08, 2.26, p[1] === '教室' ? 5.24 : 12.04, p[1] === '教室' ? 5.26 : 12.06, '#3a6aa8'); var vv = p[1] === '教室' ? 5.25 : 12.05; q.f('minami', vv - 0.01).fuda(5.77, 2.17, 0.002, 0.24, 0.14, p[1], { iro: '#ffffff', ji: '#3a6aa8', px: 420 }); q.f('kita', vv + 0.01).fuda(5.77, 2.17, 0.002, 0.24, 0.14, p[1], { iro: '#ffffff', ji: '#3a6aa8', px: 420 }); });
    f = q.f('mae', 6.919); f.hako(5.0, 1.3, 1.62, 0.07, 0, 0.02, null, 0, '#ffffff', {}); for (i = 0; i < 6; i++) { var hv = 4.5 + i * 0.2; q.bou([6.92, 1.65, hv], [6.86, 1.62, hv], 0.007, '#8a9094'); } [[4.7, '#3a5a8a'], [5.3, '#c8605a']].forEach(function (p) { q.b(6.8, 6.9, 1.2, 1.5, p[0] - 0.14, p[0] + 0.14, p[1], { kado: 0.02 }); q.bou([6.86, 1.48, p[0] - 0.07], [6.87, 1.63, p[0]], 0.008, koi(p[1], 0.8)); q.bou([6.86, 1.48, p[0] + 0.07], [6.87, 1.63, p[0]], 0.008, koi(p[1], 0.8)); q.b(6.79, 6.8, 1.24, 1.36, p[0] - 0.1, p[0] + 0.1, koi(p[1], 1.2)); });
    f.gaku(10.75, 1.5, 1.5, 0.98, 'jk_keiji', 0, KIW); f.gaku(14.4, 1.55, 0.92, 0.62, 'j_chizu', 0, '#c9a274'); f.kami(12.2, 1.6, 0.3, 0.5, 'j_tate', 9); f.fuda(12.9, 1.45, 0.005, 0.5, 0.14, 'お水 どうぞ', { iro: '#2a7ac0' });
    q.b(6.53, 6.95, 0.8, 0.82, 12.56, 13.24, '#ffffff', { t: 'ki_akarui' }); [12.68, 12.72].forEach(function (v, n) { q.t(6.7 + n * 0.1, 0.82, v, 0.032, 0.15 + n * 0.05, '#f6f4ec', { r2: 0.037 }); }); q.f('mae', 6.55).hako(12.9, 0.56, 0.08, 0.64, 0, 0.012, null, 0, '#d6d2c6'); q.t(6.75, 0, 13.6, 0.12, 0.3, '#7a8084', { n: 10, r2: 0.14 });
    q.b(5.85, 6.75, 0.0, 0.76, 15.6, 15.9, '#ffffff', { t: 'ki_akarui' }); q.f('minami', 15.6).hako(6.3, 0.84, 0.05, 0.64, 0, 0.01, null, 0, '#e2ddd0'); q.hachi(6.05, 0.76, 15.75, 1.0, '#b8704a', 0.5, 0.5); q.t(6.5, 0.76, 15.75, 0.03, 0.06, '#7a5a3a'); q.m(6.5, 0.93, 15.75, 0.12, 0.12, 0.12, '#5aa0d0', { n: 12 }); q.m(6.48, 0.95, 15.7, 0.075, 0.07, 0.09, '#8ac06a', { n: 7 }); q.f('minami', 15.92).gaku(6.3, 1.75, 0.7, 0.48, 'j_po', 4, '#c9a274');
    q.patch(6.1, 8.0, 0.8, 6, '#7a766e', 0.2); q.patch(6.1, 13.5, 0.8, 3, '#ffffff', 0.12); f = q.f('minami', 15.92);
    q.heya(4, 'kyoushitsu');
    f = q.f('mae', 5.545); [[6.35, 1], [7.4, 2], [8.45, 4], [9.5, 5]].forEach(function (p) { f.kami(p[0], 1.62, 0.86, 0.59, 'j_po', p[1]); }); [4, 5, 6, 7].forEach(function (n, k3) { f.kami(6.1 + k3 * 0.34, 1.08, 0.24, 0.4, 'j_tate', n); }); [0, 1, 2, 3].forEach(function (n) { f.kami(7.7 + n * 0.44, 1.08, 0.38, 0.285, 'j_genkou', 0); }); f.e(10.4, 1.55, 0.005, 0.5, 0.36, 'j_po', 0);
    f = q.f('kita', 4.055); f.gaku(1.3, 1.62, 1.3, 0.9, 'j_chizu', 0, KIW); f.kami(2.75, 1.66, 0.86, 0.59, 'j_po', 3); f.fuda(4.1, 1.75, 0.005, 0.9, 0.26, 'あいさつは 元気よく', { iro: '#2a4a8a' }); f.fuda(4.1, 1.4, 0.005, 0.9, 0.2, 'わからない ときは 手をあげよう', { iro: '#c0302a', px: 380 });
    q.b(0.2, 2.4, 0.44, 0.465, 4.13, 4.47, '#f2eee4'); f = q.f('kita', 4.45); q.b(0.2, 2.4, 0.06, 0.88, 4.44, 4.452, '#c8c2b4'); q.b(0.18, 2.42, 0.88, 0.91, 4.1, 4.62, '#ffffff', { t: 'ki_akarui' }); [0.2, 0.93, 1.66, 2.38].forEach(function (u) { q.b(u - 0.012, u + 0.012, 0, 0.88, 4.45, 4.6, '#e2ddd0'); }); q.b(0.2, 2.4, 0.05, 0.075, 4.45, 4.6, '#e2ddd0'); q.b(0.2, 2.4, 0.455, 0.48, 4.45, 4.6, '#e2ddd0'); honretsu(q, f, 0.23, 2.36, 0.075, 0.36, 0.12, 0.11); honretsu(q, f, 0.23, 2.36, 0.48, 0.38, 0.12, 0.11);
    q.t(0.55, 0.91, 4.35, 0.07, 0.02, '#7a5a3a', { n: 10 }); q.bou([0.55, 0.93, 4.35], [0.55, 1.0, 4.35], 0.01, '#7a5a3a'); q.m(0.55, 1.13, 4.35, 0.13, 0.13, 0.13, '#5aa0d0', { n: 12 }); q.m(0.52, 1.16, 4.4, 0.085, 0.07, 0.09, '#8ac06a', { n: 7 }); q.m(0.62, 1.08, 4.42, 0.05, 0.05, 0.05, '#c8c06a'); q.b(1.0, 1.3, 0.91, 1.0, 4.18, 4.42, '#e8dcc0', { ryd: 5 }); q.b(1.03, 1.27, 1.0, 1.04, 4.2, 4.4, '#b8c8dc', { ryd: -6 }); q.hachi(2.05, 0.91, 4.35, 0.8, '#b8704a', 0.45, 0.42);
    [[0.76, 0.82], [4.38, 4.44]].forEach(function (p) { q.b(p[0], p[1], 0.83, 2.17, 10.82, 10.9, '#c2c8cc'); }); q.b(0.76, 4.44, 2.12, 2.17, 10.82, 10.9, '#c2c8cc'); q.b(3.6, 3.82, 0.86, 0.91, 10.79, 10.86, '#3a5a8a'); q.b(3.6, 3.82, 0.86, 0.872, 10.785, 10.862, '#e6e2d8'); f = q.f('minami', 10.852); [[0.92, 0.95, '#e8503a'], [1.0, 0.95, '#3a8ad8'], [1.08, 0.95, '#f2c230'], [1.16, 0.95, '#5ab05a']].forEach(function (p) { f.hako(p[0], 0.04, p[1], 0.04, 0, 0.014, null, 0, p[2]); }); f = q.f('minami', 10.945); f.kami(4.95, 1.65, 0.36, 0.6, 'j_tate', 5); f.fuda(2.6, 2.33, 0.006, 1.6, 0.18, '一歩ずつ、たしかに。', { iro: '#2a4a8a' });
    q.bou([0.4, 1.35, 10.9], [0.62, 1.35, 10.9], 0.012, '#d8a850'); q.bou([0.4, 1.35, 10.9], [0.4, 1.85, 10.9], 0.012, '#d8a850'); q.bou([0.62, 1.35, 10.9], [0.4, 1.85, 10.9], 0.012, '#d8a850');
    q.b(1.95, 2.4, 0.75, 0.775, 9.66, 9.98, '#3f6a4a', { ryd: 0 }); q.b(2.05, 2.35, 0.8, 0.83, 9.72, 9.94, '#c0574a', { ryd: 5 }); q.t(3.15, 0.75, 9.9, 0.04, 0.095, '#f2f0e6'); q.t(2.6, 0.75, 10.05, 0.036, 0.1, '#5a7aa0'); for (i = 0; i < 4; i++) q.bou([2.6, 0.77, 10.05], [2.6 + q.yr(0.04), 0.93, 10.05 + q.yr(0.03)], 0.005, q.pick(['#c0302a', '#2a4a8a', '#3a3a3a']), { n: 4 }); q.men(2.75, 0.822, 9.9, 0.28, 0.21, 'ue', { t: 'jk_kami', rz: 0.1 }); f = q.f('minami', 9.6); f.hako(2.6, 1.3, 0.08, 0.6, 0, 0.012, null, 0, '#d8d2c4'); f.e(2.6, 0.45, 0.015, 0.34, 0.24, 'j_po', 0);
    [1.3, 3.9].forEach(function (cu, ci) {
      [5.9, 7.1, 8.3].forEach(function (cv, ri) {
        [-0.596, 0.596].forEach(function (z) { q.b(cu + z - 0.01, cu + z + 0.01, 0, 0.695, cv - 0.235, cv + 0.235, '#b4b8ba'); }); q.b(cu - 0.56, cu + 0.56, 0.5, 0.52, cv - 0.2, cv + 0.18, '#dcd8cc'); q.f('minami', cv - 0.226).e(cu, 0.6, 0.002, 1.1, 0.14, null, 0, { c: '#6f6a62' });
        [-0.3, 0.3].forEach(function (z, si) {
          var u = cu + z, r = R(), n = ci * 6 + ri * 2 + si;
          if (n % 5 !== 3) { q.b(u - 0.15, u - 0.005, 0.732, 0.742, cv - 0.18, cv + 0.02, '#fdfcf4', { ryd: 4 }); q.b(u + 0.002, u + 0.145, 0.732, 0.741, cv - 0.19, cv + 0.01, '#f8f6ec', { ryd: 4 }); q.b(u - 0.155, u + 0.15, 0.7305, 0.734, cv - 0.195, cv + 0.02, ['#3a8ad8', '#e8708a', '#5ab05a', '#f2b030'][n % 4], { ryd: 4 }); }
          q.b(u - 0.11, u + 0.1, 0.73, 0.768, cv + 0.08, cv + 0.15, ['#6a8aa8', '#c86a5a', '#6a9a6a', '#d8b050', '#8a7ab0'][n % 5], { kado: 0.012, ryd: (r - 0.5) * 18 }); q.bou([u + 0.04, 0.748, cv - 0.02], [u + 0.13, 0.748, cv + 0.05], 0.004, '#4f8a4a', { n: 4 }); if (n % 3 === 0) q.b(u + 0.16, u + 0.2, 0.73, 0.75, cv - 0.02, cv + 0.01, '#fbfbf8');
          if (n % 4 === 1) { q.b(u + 0.13, u + 0.27, 0.73, 0.755, cv - 0.18, cv + 0.02, ['#c0473b', '#3a6aa8', '#4f8f5a'][n % 3], { ryd: -6 }); }
          q.b(u - 0.19, u + 0.19, 0.46, 0.475, cv - 0.69, cv - 0.32, '#4a7ab8', { kado: 0.006 });
        });
      });
    });
    [[0.62, 6.6, '#3a4a7a'], [4.7, 7.8, '#8a3a3a']].forEach(function (p) { q.b(p[0] - 0.08, p[0] + 0.08, 0.0, 0.32, p[1] - 0.15, p[1] + 0.15, p[2], { kado: 0.03 }); q.bou([p[0], 0.31, p[1] - 0.05], [p[0], 0.38, p[1]], 0.008, koi(p[2], 0.8)); q.bou([p[0], 0.38, p[1]], [p[0], 0.31, p[1] + 0.05], 0.008, koi(p[2], 0.8)); });
    function katen(v0, v1) { q.bou([0.27, 2.36, v0 - 0.1], [0.27, 2.36, v1 + 0.1], 0.011, '#c8ccd0', { n: 6 }); var F = q.f('oku', 0.24); [[v0 - 0.02, 1], [v1 + 0.02, -1]].forEach(function (e) { for (var z = 0; z < 6; z++) { var a0 = e[0] + e[1] * z * 0.05, a1 = e[0] + e[1] * (z + 1) * 0.05, d0 = z % 2 ? 0.07 : 0.015, d1 = z % 2 ? 0.015 : 0.07; F.q([[a0, 0.72, d0], [a1, 0.72, d1], [a1, 2.34, d1], [a0, 2.34, d0]], [0, 0, 1], z % 2 ? '#c6d6de' : '#e2ecf0'); } q.b(0.24, 0.33, 1.15, 1.19, Math.min(e[0], e[0] + e[1] * 0.31), Math.max(e[0], e[0] + e[1] * 0.31), '#8aa8b8'); }); q.b(0.2, 0.34, 0.82, 0.85, v0, v1, '#e8e4da'); }
    katen(4.6, 10.4); q.hachi(0.28, 0.85, 6.4, 0.55, '#b8704a', 0.4, 0.4); q.hachi(0.28, 0.85, 8.0, 0.5, '#e2ddd0', 0.42, 0.36); q.t(5.2, 0, 4.4, 0.13, 0.3, '#7a8084', { n: 10, r2: 0.15 });
    q.patch(2.6, 7.6, 0.8, 5, '#7a766e', 0.2); q.patch(5.0, 7.5, 0.8, 5, '#7a766e', 0.18); q.patch(2.6, 9.1, 3, 0.7, '#ffffff', 0.14);  q.b(1.6, 2.4, 2.55, 2.6, 7.3, 8.1, '#e8eae6'); q.men(2.0, 2.548, 7.7, 0.76, 0.76, 'shita', { t: 'jk_kuukou' });
    q.heya(8, 'jishuu');
    f = q.f('mae', 5.545); f.gaku(14.95, 1.6, 0.42, 0.7, 'j_tate', 8, '#c9a274'); f.kami(12.75, 1.62, 0.24, 0.4, 'j_tate', 7);
    q.kage(5.1, 5.6, 13.1, 14.7, 0.3); [13.16, 13.9, 14.64].forEach(function (v) { q.b(5.22, 5.54, 0, 1.2, v - 0.012, v + 0.012, '#ffffff', { t: 'ki_akarui' }); }); q.b(5.52, 5.54, 0, 1.2, 13.16, 14.64, '#d8b888'); [0.05, 0.43, 0.81, 1.18].forEach(function (y) { q.b(5.21, 5.54, y, y + 0.025, 13.15, 14.65, '#ffffff', { t: 'ki_akarui' }); }); f = q.f('mae', 5.22); [0, 1, 2].forEach(function (n) { honretsu(q, f, 13.18, 13.88, 0.075 + n * 0.38, 0.34, -0.04, 0.2); honretsu(q, f, 13.92, 14.62, 0.075 + n * 0.38, 0.34, -0.04, 0.2); }); f.fuda(13.9, 1.195, 0.012, 0.5, 0.06, 'じしょ・参考書', { iro: '#5a4232', px: 420 }); q.hachi(5.37, 1.205, 14.4, 0.8, '#e2ddd0', 0.42, 0.42);
    f = q.f('minami', 15.919); f.kami(1.1, 1.75, 0.86, 0.59, 'j_po', 5); f.kami(2.45, 1.75, 0.3, 0.5, 'j_tate', 5); f.kami(3.6, 1.75, 0.86, 0.59, 'j_po', 2); f.fuda(4.8, 1.75, 0.005, 0.6, 0.3, 'あと すこし!\nがんばろう', { iro: '#c0302a', px: 380 }); f = q.f('kita', 11.055); f.kami(1.5, 1.72, 0.86, 0.59, 'j_po', 3); f.kami(2.75, 1.72, 0.86, 0.59, 'j_po', 1); f.fuda(4.1, 1.75, 0.005, 0.9, 0.2, 'つかった 本は もとの 棚へ', { iro: '#2a4a7a', px: 380 });
    [[15.4, 16.0], [11.0, 11.6]].forEach(function (ro, si) {
      for (var s2 = 0; s2 < 4; s2++) {
        var u0 = 0.4 + s2 * 1.15, m = u0 + 0.525, n = si * 4 + s2, F = si ? q.f('kita', ro[0] + 0.18) : q.f('minami', ro[1] - 0.18), P = function (a, d) { return F.p(a, d); }, p;
        F.hako(m, 0.98, 1.0, 0.018, 0, 0.16, null, 0, '#ece8dc'); if (n % 3 !== 1) honretsu(q, F, m - 0.46, m - 0.06, 1.018, 0.22, 0.12, 0.11); else F.hako(m - 0.25, 0.24, 1.018, 0.09, 0.01, 0.13, null, 0, '#c8b088');
        F.fuda(m + 0.3, 0.92, 0.006, 0.16, 0.08, String(n + 1) + 'ばん', { iro: '#2a4a7a', px: 420 }); F.e(m - 0.3, 0.88, 0.004, 0.075, 0.075, null, 0, { c: '#ffe98a', rz: 0.08 }); F.e(m - 0.2, 0.9, 0.004, 0.075, 0.075, null, 0, { c: '#f8c0cc', rz: -0.06 });
        if (n % 4 !== 2) { p = P(m + 0.02, 0.25); q.b(p[0] - 0.16, p[0] - 0.003, 0.732, 0.744, p[1] - 0.1, p[1] + 0.1, '#fdfcf4', { ryd: 3 }); q.b(p[0] + 0.003, p[0] + 0.155, 0.732, 0.743, p[1] - 0.1, p[1] + 0.1, '#f6f4ea', { ryd: 3 }); q.bou([p[0] + 0.05, 0.75, p[1] - 0.05], [p[0] + 0.16, 0.75, p[1] + 0.02], 0.004, '#4f8a4a', { n: 4 }); }
        p = P(m - 0.36, 0.2); if (n % 2) { q.b(p[0] - 0.09, p[0] + 0.09, 0.73, 0.77, p[1] - 0.035, p[1] + 0.035, ['#c86a5a', '#6a8aa8'][(n >> 1) % 2], { kado: 0.012 }); } else { q.t(p[0], 0.73, p[1], 0.034, 0.17, ['#3a8ad8', '#58a85a', '#e8606a', '#d8b050'][n >> 1], { n: 8 }); q.t(p[0], 0.9, p[1], 0.026, 0.035, '#f4f4f0'); }
        p = P(m, 0.72); q.b(p[0] - 0.19, p[0] + 0.19, 0.46, 0.475, p[1] - 0.19 + (si ? 0.05 : -0.05), p[1] + 0.19 + (si ? 0.05 : -0.05), '#4a7ab8', { kado: 0.006 }); var sv = si ? 11.95 : 15.05; for (i = 0; i < 4; i++) q.bou([m, 0.05, sv], [m + Math.cos(i * 1.571 + 0.78) * 0.2, 0.02, sv + Math.sin(i * 1.571 + 0.78) * 0.2], 0.012, '#8a9094', { n: 4 });
      }
    });
    katen(11.6, 15.4); q.hachi(0.28, 0.85, 13.3, 0.6, '#b8704a', 0.42, 0.42); q.t(5.3, 0, 15.3, 0.12, 0.3, '#7a8084', { n: 10, r2: 0.14 }); q.patch(2.6, 13.5, 4.2, 1.6, '#7a766e', 0.16); q.patch(5.0, 12.6, 0.9, 1.6, '#7a766e', 0.2);
  }
  function yaoyaMoyou(A) {
    masu(A, 'y_ita', 2, 1, 224, 160, function (g, w, h, i) {
      E.fill(g, i ? '#f8f2de' : '#2f4a3a', 0, 0, w, h); var c = i ? '#5a3a22' : '#f4f0e0'; T(g, i ? 'おいしい 食べごろ' : 'きょうの おすすめ', w / 2, 20, 23, i ? '#c0302a' : '#f6d860', w - 16, { te: 1 });
      [[['トマト', '3こ 200円'], ['きゅうり', '3本 120円'], ['新玉ねぎ', '1ふくろ 200円'], ['キャベツ', '1玉 180円']], [['いちご', '今が あまい'], ['たけのこ', 'あくぬきの ぬか つき'], ['新じゃが', '皮ごと どうぞ'], ['春キャベツ', 'ふんわり やわらか']]][i].forEach(function (r, n) { var y = 52 + n * 28; T(g, r[0], 12, y, 19, c, 84, { al: 'left', te: 1 }); T(g, r[1], w - 12, y, i ? 15 : 18, i ? '#3f7a3a' : '#f8b8a0', 118, { al: 'right', te: 1 }); });
    });
    A.add('y_tenugui', 96, 160, function (g, w, h) { E.fill(g, '#f8f5ea', 0, 0, w, h); E.fill(g, '#2a5a8a', 0, 0, w, 20); E.fill(g, '#2a5a8a', 0, h - 20, w, 20); for (var i = 0; i < 6; i++) { var x = 26 + (i % 2) * 44, y = 42 + ((i / 2) | 0) * 38; maru(g, '#2a5a8a', x, y, 12, 13); g.strokeStyle = '#2a5a8a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 12); g.lineTo(x - 7, y - 20); g.moveTo(x, y - 12); g.lineTo(x + 7, y - 20); g.stroke(); } }, 1, true);
    masu(A, 'y_hako', 3, 1, 96, 56, function (g, w, h, i) { E.fill(g, '#c89a62', 0, 0, w, h); E.fill(g, '#a87c48', 0, 26, w, 3); g.fillStyle = 'rgba(110,70,30,0.25)'; for (var y = 4; y < h; y += 9) g.fillRect(0, y, w, 1); T(g, ['みかん', 'りんご', 'だいこん'][i], w / 2, 28, 22, ['#c8501e', '#b8202a', '#2f6a3a'][i], w - 16); });
  }
  function yaoya(q) {
    q.heya(1, 'mise'); var R = q.R, W = q.M.Wd, i, j, f, D = 5.945, S0 = 0.081, N0 = W - 0.081;
    function kago(u, y, v, c, n, r) { q.t(u, y, v, 0.13, 0.1, '#c8a46a', { r2: 0.17, n: 7, ct: '#a88450' }); for (var z = 0; z < n; z++) q.m(u + Math.cos(z * 2.4) * 0.085, y + 0.1 + (z > 4 ? 0.05 : 0), v + Math.sin(z * 2.4) * 0.07, r, r * 0.9, r, c[z % c.length], { n: 4 }); }
    function taba(u, y, v, c) { q.bou([u, y, v], [u, y - 0.12, v], 0.006, '#c8b080', { n: 4 }); for (var z = 0; z < 4; z++) q.m(u + (z % 2 ? 0.035 : -0.035), y - 0.14 - z * 0.06, v + q.yr(0.015), 0.038, 0.035, 0.034, c[z % c.length], { n: 4 }); }
    SN.denkyu(q.M, q.k, 4.6, 2.3, 2.7, 2.0, 0, { kasa: '#3a5a3a' }); q.M.lamp(4.6, 1.9, 2.6, '#ffd9a0', 3.0, 0.55, 'denkyu', 1);
    [[S0, 1, 0.3, 3.4], [N0, -1, 0.3, 4.0]].forEach(function (w, si) {
      var F = q.f(si ? 'minami' : 'kita', w[0]), v = function (d) { return w[0] + w[1] * d; };
      q.b(w[2], w[3], 1.62, 1.645, v(0), v(0.27), '#ffffff', { t: 'ki_koi' }); q.b(w[2], w[3], 1.0, 1.02, v(0.0), v(0.02), '#ffffff', { t: 'ki_koi' }); for (var u = w[2] + 0.2; u < w[3]; u += 0.95) { q.b(u - 0.015, u + 0.015, 1.4, 1.62, v(0), v(0.025), '#ffffff', { t: 'ki_koi' }); q.bou([u, 1.43, v(0.03)], [u, 1.61, v(0.22)], 0.011, '#7a5236', { n: 4 }); }
      for (u = w[2] + 0.12, i = 0; u < w[3] - 0.25; i++) {
        var kd = (i + si) % 4;
        if (kd === 0) { F.hako(u + 0.17, 0.34, 1.645, 0.2, 0.02, 0.24, 'y_hako', (i + si) % 3, '#c0925a'); for (j = 0; j < 3; j++) q.m(u + 0.07 + j * 0.1, 1.855, v(0.14), 0.055, 0.04, 0.06, ['#f6a020', '#d83a2a', '#f4f0e0'][(i + si) % 3], { n: 4 }); u += 0.42; }
        else if (kd === 1) { for (j = 0; j < 4; j++) { var c = ['#c8305a', '#e8b040', '#7a9a3a', '#8a4a2a'][j]; F.maru(u + 0.055 + j * 0.115, 1.645, 0.12, 0.045, 0.045, 0.13, null, 0, c, { ct: false }); F.maru(u + 0.055 + j * 0.115, 1.775, 0.12, 0.047, 0.047, 0.02, null, 0, '#f0e6cc'); } F.fuda(u + 0.23, 1.6, 0.275, 0.3, 0.07, si ? 'つけもの' : 'うめぼし', { iro: '#c0302a', px: 360 }); u += 0.54; }
        else if (kd === 2) { kago(u + 0.18, 1.645, v(0.14), si ? ['#e8c88a', '#d8b070'] : ['#b8402a', '#d8683a'], 3, 0.06); u += 0.42; }
        else { q.b(u, u + 0.26, 1.645, 1.72, v(0.03), v(0.23), '#d8c8a0'); q.b(u + 0.02, u + 0.24, 1.72, 1.78, v(0.04), v(0.22), '#c8b488', { ryd: 4 }); u += 0.34; }
      }
    });
    f = q.f('kita', S0); q.bou([0.35, 1.36, S0 + 0.07], [1.45, 1.36, S0 + 0.07], 0.012, '#8a6a48', { n: 4 }); [0.55, 0.9, 1.25].forEach(function (u, n) { taba(u, 1.35, S0 + 0.07, n % 2 ? ['#f4efe0', '#e6dcc8'] : ['#d89a50', '#c88440', '#e0ac60']); }); f.gaku(1.94, 1.3, 0.72, 0.51, 'y_ita', 0, '#6a4a30'); f.gaku(4.85, 1.98, 0.9, 0.64, 'y_ita', 1, '#8a6a48'); f.fuda(3.95, 2.0, 0.004, 0.5, 0.16, 'ひえてます', { iro: '#2a6aa8' }); f.fuda(5.62, 1.95, 0.004, 0.3, 0.44, '葉もの\n新せん', { iro: '#2f7a3a' });
    f = q.f('minami', N0); [['新玉ねぎ\nあります', 0.97, '#c0302a'], ['かごは おかえし\nください', 2.85, '#2a5a8a']].forEach(function (p) { f.fuda(p[1], 1.28, 0.004, 0.62, 0.32, p[0], { iro: p[2], px: 380 }); }); f.e(1.93, 1.28, 0.006, 0.36, 0.56, 'y_tenugui', 0); q.bou([1.72, 1.57, N0 - 0.012], [2.14, 1.57, N0 - 0.012], 0.01, '#8a6a48', { n: 4 }); [3.6, 3.96].forEach(function (u) { for (var z = 0; z < 5; z++) { var a = z * Math.PI / 5, P = function (x, rr) { return [u + Math.cos(x) * rr, 1.3 + Math.sin(x) * rr, 0.012]; }; [[0.155, '#b88e54', 0], [0.13, '#dcbc84', 0.004]].forEach(function (c) { [0, Math.PI].forEach(function (h) { var A1 = P(a + h, c[0]), B1 = P(a + h + Math.PI / 10, c[0]), C1 = P(a + h + Math.PI / 5, c[0]), O1 = [u, 1.3, 0.012]; [A1, B1, C1, O1].forEach(function (e) { e[2] += c[2]; }); f.q([A1, B1, C1, O1], [0, 0, 1], c[1]); }); }); } }); f.gaku(4.95, 1.62, 0.9, 0.64, 'y_ita', 0, '#6a4a30'); f.fuda(4.95, 1.1, 0.004, 0.44, 0.26, 'おつりは\nざるから', { iro: '#7a4a2a', px: 360 });
    q.okudo(6.0 - 0.04, 4.6, 5.4, 1.9, { garasu: true }); f = q.f('mae', D); q.b(D - 0.02, D, 1.62, 1.68, 1.1, 2.3, '#ffffff', { t: 'ki_koi' }); [1.25, 1.6, 1.95].forEach(function (v) { q.bou([D - 0.02, 1.64, v], [D - 0.07, 1.66, v], 0.008, '#4a4038', { n: 4 }); }); [[1.3, '#2f5a3a'], [1.92, '#2a4a7a']].forEach(function (p) { f.q([[p[0] - 0.17, 0.95, 0.05], [p[0] + 0.17, 0.95, 0.05], [p[0] + 0.13, 1.42, 0.045], [p[0] - 0.13, 1.42, 0.045]], [0, 0, 1], p[1]); f.q([[p[0] - 0.13, 1.42, 0.045], [p[0] + 0.13, 1.42, 0.045], [p[0] + 0.03, 1.64, 0.05], [p[0] - 0.03, 1.64, 0.05]], [0, 0, 1], koi(p[1], 0.92)); f.e(p[0], 1.14, 0.054, 0.2, 0.12, null, 0, { c: koi(p[1], 1.2) }); });
    f.fuda(3.75, 2.0, 0.004, 0.72, 0.32, 'まいど ありがとう\nございます', { iro: '#2f6a3a', px: 380 }); f.gaku(3.0, 1.25, 0.62, 0.44, 'y_ita', 1, '#8a6a48'); [[3.75, 1.4], [4.12, 1.35]].forEach(function (p, n) { taba(5.86, p[1], p[0], n ? ['#c8302a', '#a82420'] : ['#f4efe0', '#e6dcc8']); q.bou([D, p[1], p[0]], [5.86, p[1], p[0]], 0.008, '#8a6a48', { n: 4 }); });
    [[2.55, 0, 0], [2.55, 0.23, 1], [2.55, 0.46, 2]].forEach(function (p, n) { var y = p[1] + 0.12; q.b(5.55, 5.9, y, y + 0.21, 2.36 + n * 0.01, 2.8 + n * 0.01, '#c0925a'); q.f('mae', 5.55).e(2.58 + n * 0.01, y + 0.105, 0.003, 0.42, 0.2, 'y_hako', p[2]); }); for (i = 0; i < 3; i++) q.m(5.72, 0.81, 2.47 + i * 0.11, 0.11, 0.045, 0.045, '#f0ead8', { n: 4 }); [2.4, 2.72].forEach(function (v) { q.b(5.56, 5.9, 0, 0.12, v, v + 0.05, '#ffffff', { t: 'ki_koi' }); }); q.kage(5.4, 5.95, 2.25, 2.95, 0.3);
    q.bou([5.86, 0.02, 3.35], [5.9, 1.35, 3.4], 0.012, '#c8a870', { n: 4 }); q.bou([5.84, 0.02, 3.33], [5.86, 0.34, 3.35], 0.03, '#b8905a', { n: 6, r2: 0.02 });
    q.simi(D - 0.002, 2.3, 3.2, 3.0, 0.5, 'mae', '#b8a890', 0.18);
  }
  function shoten(q) {
    q.heya(1, 'mise'); q.okudo(10.96, 0.5, 1.3, 1.9, { garasu: false, t: 'ki_akarui' }); var f = q.f('mae', 10.945); f.fuda(0.9, 1.42, 0.022, 0.4, 0.13, 'お店の人だけ', { iro: '#5a5e62' }); f.fuda(2.95, 1.62, 0.004, 0.56, 0.28, '本の ご注文\nうけたまわります', { iro: '#7a4a2a', px: 360 });
  }
  function T_men(L) { return function (o) { return typeof o.t === 'string' && L.indexOf(o.t) >= 0; }; }
  function chikai(a, b) { return Math.abs(a - b) < 0.004; }
  tsutsumu('ekimae_conbini', conbiniMoyou, { men: T_men(['cv_pan', 'cv_okashi', 'cv_men', 'cv_shouhin', 'cv_onigiri', 'cv_zasshi', 'cv_nomimono']), box: function (w, h, d, y) { return (chikai(h, 2.1) && chikai(d, 10.6)) || (chikai(h, 0.025) && chikai(d, 10.56)); } }, conbini, { sw: 1.3 });
  tsutsumu('ekimae_juku', function (A) { jukuMoyou(A); A.add('jk_kuukou', 64, 64, function (g, w, h) { E.fill(g, '#f2f3f0', 0, 0, w, h); for (var i = 0; i < 4; i++) { E.fill(g, '#c2c8ca', 6 + i * 3, 4 + i * 4, w - 12 - i * 6, 2); E.fill(g, '#c2c8ca', 6 + i * 3, h - 6 - i * 4, w - 12 - i * 6, 2); } E.fill(g, '#d5dadb', 18, 22, 28, 20); }, 1, true); }, { men: T_men(['jk_kyoukasho']) }, juku, { sw: 1.5 });
  tsutsumu('shoutengai_yaoya', yaoyaMoyou, null, yaoya, { sw: 1.8 });
  tsutsumu('shoutengai_shoten', function () { }, null, shoten, { sw: 1.35 });
})();
