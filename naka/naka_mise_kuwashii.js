(function () {
  'use strict';
  var HZ = window.HZ, N = HZ && HZ.naka, SN = N && N.shoutengai, E = N && N.e, PI = Math.PI;
  if (!N || !SN) return;
  function hata(id) { var J = HZ.S && HZ.S.naka && HZ.S.naka[id]; return !!(J && J['差しかえ'] && J['差しかえ'].kuwashii); }
  var KAGU = { shoutengai_uoasa: [[7.12, 1.6, 0.58, 1.76, 1.25], [7.17, 4.88, 0.52, 0.7, 0.85], [6.45, 0.25, 0.6, 0.3, 0.4]] };
  Object.keys(KAGU).forEach(function (id) {
    if (!hata(id)) return; var J = HZ.S.naka[id];
    J['家具'] = (J['家具'] || []).concat(KAGU[id].map(function (f) { return { u: f[0], v: f[1], '幅': f[2], '奥行き': f[3], '高さ': f[4] }; }));
  });
  var KARA = { bit: 1 }; ['box', 'men', 'tsutsu', 'tama', 'kage'].forEach(function (f) { KARA[f] = function () { return KARA; }; });
  function tsutsumu(id, saki, nuku, tasu) {
    if (!hata(id)) return;
    function kaburu(moto) {
      return function (S) {
        var A = S.A, add0 = A.add; A.add = function (name) { if (!this.r[name]) add0.apply(this, arguments); };
        saki(A); SN.atlas(S);
        var heya0 = S.heya, su = SN.mise(S, id).su;
        S.heya = function () { return KARA; }; tasu(dou(S, id));
        S.heya = function (b, n) {
          var k = heya0(b, n); if (!k.A) return k;
          ['box', 'men', 'tsutsu', 'tama'].forEach(function (f) {
            var f0 = k[f]; k[f] = function (x, y, z, p, q, r, o) { return nuku(f, n, su * x, y, -z, p, q, (f === 'men' || f === 'tsutsu' ? (f === 'men' ? q && r : r) : o) || {}) ? k : f0.apply(k, arguments); };
          });
          k._modosu = function () { ['box', 'men', 'tsutsu', 'tama', '_modosu'].forEach(function (f) { delete k[f]; }); }; return k;
        };
        var spec = moto(S); S.heya = heya0; S.kumi.forEach(function (k) { if (k._modosu) k._modosu(); });
        var q = dou(S, id); tasu(q); q.M.lamps.forEach(function (l) { spec.lamps.push(l); });
        var j0 = spec.jikan;
        spec.jikan = function (t) {
          var K = j0(t); if (t !== 'yoru' && t !== 'tasogare') return K;
          var ya = t === 'yoru'; if (ya) { K.sora = '#9a938e'; K.yuka = '#75685c'; } K.k = ya ? 0.66 : Math.max(K.k, 0.72);
          for (var m in K.sw) K.sw[m] *= ya ? 1.35 : 1.15; return K;
        };
        return spec;
      };
    }
    if (N.heya[id]) { N.heya[id] = kaburu(N.heya[id]); return; }
    Object.defineProperty(N.heya, id, { configurable: true, enumerable: true, get: function () { }, set: function (moto) { Object.defineProperty(N.heya, id, { configurable: true, enumerable: true, writable: true, value: kaburu(moto) }); } });
  }
  function T(g, s, x, y, px, c, max, o) { o = o || {}; E.ji(g, s, x, y, px, c, { align: o.al || 'center', base: 'middle', font: o.te ? N.FONT_TE : N.FONT, w: o.w || 800, max: max }); }
  function kaku(g, c, x, y, w, h, r) { g.fillStyle = c; E.kadomaru(g, x, y, w, h, r == null ? 3 : r); g.fill(); }
  function maru(g, c, x, y, rx, ry, k) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry == null ? rx : ry, k || 0, 0, 7); g.fill(); }
  function sen(g, c, w, P) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); P.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke(); }
  var MASU = {};
  function masu(A, name, nx, ny, w, h, f) { MASU[name] = [nx, ny]; A.add(name, nx * w, ny * h, function (g) { g.clearRect(0, 0, nx * w, ny * h); for (var i = 0; i < nx * ny; i++) { g.save(); g.translate((i % nx) * w, ((i / nx) | 0) * h); g.beginPath(); g.rect(0, 0, w, h); g.clip(); f(g, w, h, i); g.restore(); } }, 1, true); }
  function uv(name, i) { var m = MASU[name], c = i % m[0], r = ((i / m[0]) | 0) % m[1], e = 0.014, a = (c + e) / m[0], b = (c + 1 - e) / m[0], lo = 1 - (r + 1 - e) / m[1], hi = 1 - (r + e) / m[1]; return [[a, lo], [b, lo], [b, hi], [a, hi]]; }
  function dou(S, id) {
    var M = SN.mise(S, id), q = { M: M, A: S.A, R: N.rand(id.length * 733 + 17), k: null }, R = q.R;
    q.heya = function (bit, nm) { q.k = S.kumi.filter(function (k) { return k.name === nm; })[0] || S.heya(bit, nm); };
    q.yr = function (a) { return (R() - 0.5) * 2 * a; }; q.pick = function (L) { return L[(R() * L.length) | 0]; };
    q.b = function (u0, u1, y0, y1, v0, v1, c, o) { o = o || {}; o.c = c; if (o.sita == null) o.sita = 0.12; if (o.kado == null) o.kado = 0; M.box(q.k, u0, u1, y0, y1, v0, v1, o); };
    q.t = function (u, y, v, r, h, c, o) { o = o || {}; o.c = c; if (!o.n) o.n = 8; M.tsutsu(q.k, u, y, v, r, h, o); };
    q.m = function (u, y, v, ru, ry, rv, c, o) { o = o || {}; o.c = c; if (!o.n) o.n = 6; M.tama(q.k, u, y, v, ru, ry, rv, o); };
    q.men = function (u, y, v, w, h, mk, t, i, o) { o = o || {}; if (t) { o.t = t; if (i != null && MASU[t]) o.uv = uv(t, i); } M.men(q.k, u, y, v, w, h, mk, o); };
    q.kage = function (u0, u1, v0, v1, a, y) { M.kage(q.k, u0, u1, v0, v1, a, y); };
    q.bou = function (a, b, r, c, n) {
      var x0 = M.X(a[0]), z0 = M.Z(a[2]), dx = M.X(b[0]) - x0, dy = b[1] - a[1], dz = M.Z(b[2]) - z0, L = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.001;
      q.k.tsutsu(x0, a[1], z0, r, L, { c: c, n: n || 4, nashiUe: true, rx: Math.acos(Math.max(-1, Math.min(1, dy / L))), ry: Math.atan2(dx, dz) });
    };
    q.tsuri = function (u, y, v, w, h, jiku, t, i, ch, c) {
      var g = 0.007, F = jiku === 'u' ? ['mae', 'oku'] : ['minami', 'kita'];
      if (jiku === 'u') q.b(u - g, u + g, y - h / 2 - 0.012, y + h / 2 + 0.012, v - w / 2 - 0.012, v + w / 2 + 0.012, c || '#c9a274'); else q.b(u - w / 2 - 0.012, u + w / 2 + 0.012, y - h / 2 - 0.012, y + h / 2 + 0.012, v - g, v + g, c || '#c9a274');
      F.forEach(function (f, n) { var s = n ? 1 : -1; q.men(u + (jiku === 'u' ? s * (g + 0.002) : 0), y, v + (jiku === 'u' ? 0 : s * (g + 0.002)), w, h, f, t, i); });
      [-1, 1].forEach(function (s) { var du = jiku === 'u' ? 0 : s * w * 0.4, dv = jiku === 'u' ? s * w * 0.4 : 0; q.b(u + du - 0.003, u + du + 0.003, y + h / 2, ch, v + dv - 0.003, v + dv + 0.003, '#8a8478', { nashi: 'tb' }); });
    };
    return q;
  }
  var KASHI = [
    ['きなこ棒', 'kushi', '#d9b063', '#b98a3c', '#7a4a2a', 1], ['ふがし', 'naga', '#6e3d24', '#4a2716', '#d8452f', 2], ['ラムネ', 'maru', '#f7b8cf', '#bfe3f2', '#3f8fd0', 1], ['ガム', 'shikaku', '#f0657a', '#f6c23a', '#e8508a', 0],
    ['べっこうあめ', 'kushimaru', '#e8a02a', '#f6cf62', '#c0452a', 3], ['すこんぶ', 'shikaku', '#4a3a34', '#6a5148', '#b52f33', 4], ['するめ', 'ika', '#e2b98a', '#c08f5a', '#3a5a86', 5], ['えびせん', 'maru', '#f0a070', '#e07a52', '#e8603a', 2],
    ['こんぺいとう', 'hoshi', '#ffffff', '#f49ab8', '#7a5fb8', 5], ['水あめ', 'cup', '#f4ead2', '#e0a23a', '#4a9a5a', 3], ['あんず', 'maru', '#f08a2c', '#d8661c', '#e2892a', 3], ['豆がし', 'tsubu', '#c89a5c', '#e8d0a0', '#4f8a4a', 4],
    ['チョコ玉', 'tsubu', '#d8a92f', '#c0392f', '#5a3422', 0], ['ドーナツ', 'wa', '#d99b52', '#fbf4e4', '#e8a8b8', 5], ['いもけんぴ', 'naga', '#e8b84a', '#c8922a', '#8a4a80', 5], ['せんべい', 'maru', '#dba864', '#b87c3a', '#2f5f86', 1],
    ['糸ひきあめ', 'sankaku', '#e8456a', '#3a9ad8', '#f0b52c', 2], ['ボーロ', 'tsubu', '#f0d28a', '#e0b65e', '#f0855a', 4], ['さくら大根', 'shikaku', '#f0608a', '#f8a0bc', '#3f9a72', 3], ['くだものもち', 'tsubu', '#f58ab0', '#86cc7a', '#e85a84', 2],
    ['コーンがし', 'naga', '#f0c040', '#e87a2a', '#3a9ac0', 0], ['わたがし', 'kumo', '#fbd3e2', '#d4ebf6', '#8ac0e8', 6], ['カルメ焼き', 'maru', '#b8804a', '#8a5a2e', '#a8552f', 6], ['かりんとう', 'naga', '#5a3420', '#8a5a34', '#6a7a34', 5]
  ];
  var NE = ['10円', '20円', '30円', '40円', '50円', '60円', '100円', '150円'];
  function kashi(g, d, x, y, s, i) {
    var c = i % 2 && d[1] !== 'kushi' && d[1] !== 'ika' && d[1] !== 'cup' ? d[3] : d[2], c2 = d[3], k = d[1];
    if (k === 'kushi') { E.fill(g, '#ead9b0', x - s, y - 1, s * 2, 2.4); kaku(g, c2, x - s * 0.45, y - s * 0.36 + 1, s * 1.4, s * 0.76, 2); kaku(g, c, x - s * 0.45, y - s * 0.4, s * 1.4, s * 0.68, 2); }
    else if (k === 'naga') { kaku(g, 'rgba(50,30,20,0.35)', x - s, y - s * 0.26, s * 2, s * 0.66, s * 0.3); kaku(g, c, x - s, y - s * 0.34, s * 2, s * 0.64, s * 0.3); E.fill(g, 'rgba(255,255,255,0.28)', x - s * 0.8, y - s * 0.22, s * 1.5, s * 0.12); }
    else if (k === 'maru') { maru(g, 'rgba(60,30,20,0.3)', x + 1, y + 2, s * 0.86); maru(g, c, x, y, s * 0.86); maru(g, 'rgba(255,255,255,0.3)', x - s * 0.25, y - s * 0.28, s * 0.4, s * 0.22, -0.5); maru(g, c2, x + s * 0.3, y + s * 0.25, s * 0.13); maru(g, c2, x - s * 0.3, y + s * 0.3, s * 0.1); }
    else if (k === 'shikaku') { kaku(g, 'rgba(40,30,40,0.3)', x - s * 0.8 + 1, y - s * 0.6 + 2, s * 1.6, s * 1.2, 2); kaku(g, c, x - s * 0.8, y - s * 0.6, s * 1.6, s * 1.2, 2); E.fill(g, 'rgba(255,255,255,0.85)', x - s * 0.6, y - s * 0.18, s * 1.2, s * 0.36); }
    else if (k === 'kushimaru') { E.fill(g, '#efe3c4', x - 1.4, y, 2.8, s * 1.1); maru(g, c2, x, y - s * 0.2, s * 0.7); maru(g, c, x, y - s * 0.24, s * 0.6); maru(g, 'rgba(255,255,255,0.6)', x - s * 0.2, y - s * 0.45, s * 0.22, s * 0.12, -0.5); }
    else if (k === 'ika') { g.fillStyle = c; g.beginPath(); g.moveTo(x - s, y); g.lineTo(x - s * 0.4, y - s * 0.6); g.lineTo(x + s * 0.4, y - s * 0.3); g.lineTo(x + s * 0.4, y + s * 0.3); g.lineTo(x - s * 0.4, y + s * 0.6); g.fill(); for (var j = -2; j < 3; j++) sen(g, c2, 1.6, [[x + s * 0.4, y + j * s * 0.13], [x + s, y + j * s * 0.24]]); }
    else if (k === 'hoshi') { var q = [d[2], d[3], '#a8dcf0', '#f8dc7a'][i % 4]; for (var a = 0; a < 6; a++) maru(g, q, x + Math.cos(a * 1.05) * s * 0.4, y + Math.sin(a * 1.05) * s * 0.4, s * 0.24); maru(g, q, x, y, s * 0.46); maru(g, 'rgba(120,70,120,0.25)', x + s * 0.2, y + s * 0.2, s * 0.2); }
    else if (k === 'cup') { g.fillStyle = c; g.beginPath(); g.moveTo(x - s * 0.7, y - s * 0.6); g.lineTo(x + s * 0.7, y - s * 0.6); g.lineTo(x + s * 0.5, y + s * 0.8); g.lineTo(x - s * 0.5, y + s * 0.8); g.fill(); maru(g, c2, x, y - s * 0.6, s * 0.7, s * 0.25); E.fill(g, '#c05a4a', x - s * 0.56, y, s * 1.12, s * 0.28); }
    else if (k === 'tsubu') { var L = [d[2], d[3], '#e8c33a', '#4a9ac8']; if (d[0] !== 'チョコ玉' && d[0] !== 'くだものもち') L = [d[2], d[3], d[2], d[3]]; for (j = 0; j < 4; j++) { maru(g, 'rgba(50,30,30,0.28)', x + (j % 2 - 0.5) * s + 1, y + ((j >> 1) - 0.5) * s + 1.5, s * 0.46); maru(g, L[(i + j) % 4], x + (j % 2 - 0.5) * s, y + ((j >> 1) - 0.5) * s, s * 0.46); maru(g, 'rgba(255,255,255,0.5)', x + (j % 2 - 0.5) * s - s * 0.14, y + ((j >> 1) - 0.5) * s - s * 0.16, s * 0.13); } }
    else if (k === 'wa') { g.strokeStyle = 'rgba(80,40,20,0.3)'; g.lineWidth = s * 0.5; g.beginPath(); g.arc(x + 1, y + 2, s * 0.56, 0, 7); g.stroke(); g.strokeStyle = d[2]; g.beginPath(); g.arc(x, y, s * 0.56, 0, 7); g.stroke(); g.strokeStyle = d[3]; g.lineWidth = s * 0.16; g.beginPath(); g.arc(x, y, s * 0.6, 3.4, 5.6); g.stroke(); }
    else if (k === 'sankaku') { var p = ['#e8456a', '#3a9ad8', '#58b05a', '#f0b52c'][i % 4]; sen(g, '#efe6d6', 1.8, [[x, y - s * 0.5], [x + s * 0.5, y - s * 1.1]]); g.fillStyle = p; g.beginPath(); g.moveTo(x, y - s * 0.7); g.lineTo(x + s * 0.7, y + s * 0.7); g.lineTo(x - s * 0.7, y + s * 0.7); g.fill(); E.fill(g, 'rgba(255,255,255,0.5)', x - s * 0.3, y + s * 0.2, s * 0.6, s * 0.16); }
    else { for (j = 0; j < 5; j++) maru(g, i % 2 ? d[3] : d[2], x + Math.cos(j * 1.26) * s * 0.42, y + Math.sin(j * 1.26) * s * 0.32, s * 0.5); maru(g, 'rgba(255,255,255,0.5)', x - s * 0.2, y - s * 0.3, s * 0.3, s * 0.2); }
  }
  var OMO = ['こま', 'めんこ', 'ヨーヨー', '紙ふうせん', 'ビー玉', 'おはじき', 'けん玉', '竹とんぼ', '紙ひこうき', 'お手玉', 'ふきもどし', 'シャボン玉'], OMOC = ['#e8503a', '#3a7ac0', '#e8a02a', '#d8508a', '#3a9a8a', '#7a5fb8'];
  function omocha(g, w, h, i) {
    var c = OMOC[i % 6], x = w / 2, y = h * 0.62, j; E.fill(g, '#fffaf0', 0, 0, w, h); E.fill(g, c, 0, 0, w, h * 0.28); g.strokeStyle = c; g.lineWidth = 5; g.strokeRect(2, 2, w - 4, h - 4); maru(g, '#fffaf0', x, 9, 4); T(g, OMO[i], x, h * 0.175, 19, '#ffffff', w - 10); kaku(g, '#e9f1f2', 10, h * 0.33, w - 20, h * 0.6, 8);
    if (i === 0) [[-22, -12, '#d8452f'], [20, -8, '#3a7ac0'], [0, 24, '#58a04a']].forEach(function (p) { maru(g, '#f0d9a8', x + p[0], y + p[1], 17, 12); g.strokeStyle = p[2]; g.lineWidth = 5; g.beginPath(); g.ellipse(x + p[0], y + p[1], 12, 8, 0, 0, 7); g.stroke(); E.fill(g, '#5a4030', x + p[0] - 1.5, y + p[1] - 20, 3, 20); });
    else if (i === 1) [[-20, -14], [20, -10], [0, 22]].forEach(function (p, n) { maru(g, '#8a5a34', x + p[0] + 1, y + p[1] + 2, 19); maru(g, ['#f6c23a', '#e8563a', '#4aa0d0'][n], x + p[0], y + p[1], 18); maru(g, '#fbf4e4', x + p[0], y + p[1], 12); T(g, ['龍', '虎', '鳥'][n], x + p[0], y + p[1] + 1, 16, '#2a2a3a'); });
    else if (i === 2) [['#e8456a', -18], ['#3a8ad8', 18]].forEach(function (p) { maru(g, p[0], x + p[1], y + 4, 19, 23); sen(g, '#ffffff', 3, [[x + p[1] - 15, y - 4], [x + p[1] + 15, y - 8]]); sen(g, '#f8d84a', 3, [[x + p[1] - 16, y + 10], [x + p[1] + 16, y + 6]]); sen(g, '#c8a878', 2, [[x + p[1], y - 18], [x + p[1] + 5, y - 34]]); });
    else if (i === 3) { ['#e8506a', '#fbf6ea', '#4aa0d8', '#f8d24a', '#58b068', '#fbf6ea'].forEach(function (q, n) { g.fillStyle = q; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 33, n * PI / 3, (n + 1) * PI / 3 + 0.02); g.fill(); }); maru(g, '#e6ecec', x, y, 6); }
    else if (i === 4 || i === 5) { for (j = 0; j < 13; j++) { var q = ['#4aa0d8', '#58b068', '#e8a02a', '#e8609a', '#8a6ac8'][j % 5], a = j * 2.4, r = 6 + j * 2.1; maru(g, q, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.95, i === 4 ? 7 : 8, i === 4 ? 7 : 6); maru(g, 'rgba(255,255,255,0.75)', x + Math.cos(a) * r - 2, y + Math.sin(a) * r - 2, 2.4); } }
    else if (i === 6) { E.fill(g, '#c08a4a', x - 4, y - 24, 8, 60); g.fillStyle = '#d8a45e'; g.beginPath(); g.moveTo(x - 24, y - 12); g.lineTo(x + 24, y - 12); g.lineTo(x + 18, y); g.lineTo(x - 18, y); g.fill(); maru(g, '#d8382f', x + 2, y - 30, 13); sen(g, '#fbf6ea', 2, [[x, y], [x + 18, y + 22], [x + 6, y - 20]]); }
    else if (i === 7) { sen(g, '#a8803a', 4, [[x, y - 18], [x, y + 36]]); g.save(); g.translate(x, y - 18); g.rotate(-0.16); kaku(g, '#58a04a', -38, -6, 76, 11, 5); g.restore(); }
    else if (i === 8) [['#4aa0d8', -10, -12], ['#e8604a', 10, 20]].forEach(function (p) { g.fillStyle = p[0]; g.beginPath(); g.moveTo(x + p[1] - 32, y + p[2] + 12); g.lineTo(x + p[1] + 28, y + p[2] - 14); g.lineTo(x + p[1] - 6, y + p[2] + 14); g.fill(); g.fillStyle = 'rgba(40,40,70,0.3)'; g.beginPath(); g.moveTo(x + p[1] - 14, y + p[2] + 12); g.lineTo(x + p[1] + 28, y + p[2] - 14); g.lineTo(x + p[1] - 6, y + p[2] + 14); g.fill(); });
    else if (i === 9) [['#d8503a', -18, -10], ['#3a6aa8', 18, -8], ['#d8a02a', 0, 20]].forEach(function (p) { kaku(g, p[0], x + p[1] - 17, y + p[2] - 13, 34, 26, 11); for (var n = 0; n < 5; n++) maru(g, '#fbf4e4', x + p[1] - 10 + n * 5, y + p[2] + (n % 2 ? 5 : -5), 2.4); });
    else if (i === 10) [['#e8508a', -12], ['#4aa0d8', 16]].forEach(function (p) { for (var n = 0; n < 5; n++) E.fill(g, n % 2 ? '#fbf6ea' : p[0], x - 34 + n * 12, y + p[1] - 7, 12, 14); g.strokeStyle = p[0]; g.lineWidth = 6; g.beginPath(); g.arc(x + 30, y + p[1] - 5, 8, 0, 5); g.stroke(); });
    else { kaku(g, '#f08ab0', x - 34, y - 8, 26, 44, 5); E.fill(g, '#ffffff', x - 30, y + 6, 18, 14); sen(g, '#4aa05a', 4, [[x - 6, y + 34], [x + 12, y + 6]]); [[14, -12, 14], [32, 12, 8], [-4, -28, 7]].forEach(function (p) { maru(g, 'rgba(120,190,230,0.55)', x + p[0], y + p[1], p[2]); maru(g, '#ffffff', x + p[0] - p[2] * 0.3, y + p[1] - p[2] * 0.3, p[2] * 0.22); }); }
  }
  function dagashiE(A) {
    A.add('dagashi', 8, 8, function (g, w, h) { E.fill(g, '#f4e8c8', 0, 0, w, h); }, 0.5);
    masu(A, 'dk_mae', 6, 4, 160, 50, function (g, w, h, i) {
      var d = KASHI[i]; E.fill(g, d[4], 0, 0, w, h); E.fill(g, 'rgba(255,255,255,0.18)', 0, 0, w, 6); kaku(g, '#fff8e6', 7, 7, w - 50, h - 14, 6); T(g, d[0], 7 + (w - 50) / 2, h / 2 + 1, 25, d[4], w - 60, { te: i % 3 === 1 }); maru(g, '#fff4c8', w - 22, h / 2, 18); kashi(g, d, w - 22, h / 2, 13, 0);
    });
    masu(A, 'dk_naka', 6, 4, 160, 100, function (g, w, h, i) {
      var d = KASHI[i], big = d[1] === 'kushi' || d[1] === 'naga' || d[1] === 'ika', nx = big ? 4 : d[1] === 'kumo' ? 4 : 6, ny = big ? 5 : d[1] === 'kumo' ? 3 : 4, n = 0; E.fill(g, i % 2 ? '#e9dcc0' : '#dcc59c', 0, 0, w, h);
      for (var y = 0; y < ny; y++) for (var x = 0; x < nx; x++) { n++; kashi(g, d, (x + 0.5) * w / nx + ((n * 7) % 5 - 2) * 0.8, (y + 0.5) * h / ny, big ? w / nx * 0.46 : Math.min(w / nx, h / ny) * (d[1] === 'kumo' ? 0.52 : 0.46), n + (y & 1)); }
    });
    masu(A, 'dk_ne', 4, 2, 64, 32, function (g, w, h, i) { E.fill(g, i % 3 === 1 ? '#ffe98a' : '#fffdf2', 0, 0, w, h); E.fill(g, '#d8433a', 0, 0, w, 4); T(g, NE[i], w / 2, 19, 21, '#b82a26', 58, { te: true }); });
    masu(A, 'dk_omo', 6, 2, 104, 128, omocha);
    ['#e8604a,#f6c23a,#58b068,#f08ab0', '#f4a8c4,#fbf4e4,#a8dcf0,#c8b0e8', '#d88a2a,#f0b84a,#c8661c,#f6d27a', '#58b068,#a8d86a,#f0e27a,#fbf6e4'].forEach(function (s, n) {
      A.add('dk_ame' + n, 64, 64, function (g, w, h) { var C = s.split(','), R = N.rand(51 + n); E.fill(g, C[0], 0, 0, w, h); for (var j = 0; j < 7; j++) for (var i = 0; i < 6; i++) { var x = (i + (j % 2) * 0.5) * 11, y = j * 10 + 3; maru(g, 'rgba(70,30,40,0.3)', x + 1, y + 1.5, 6); maru(g, C[(R() * 4) | 0], x, y, 5.6); maru(g, 'rgba(255,255,255,0.7)', x - 1.8, y - 2, 1.6); } }, 1, true);
    });
    A.add('kuji', 128, 192, function (g, w, h) {
      E.fill(g, '#ffe066', 0, 0, w, h); E.fill(g, '#d8382f', 0, 0, w, 38); T(g, 'あてくじ', w / 2, 20, 25, '#ffffff', 118); T(g, '1かい 20円', w / 2, 51, 15, '#8a2a1a', 118);
      for (var j = 0; j < 5; j++) for (var i = 0; i < 4; i++) { var n = j * 4 + i + 1, x = 7 + i * 29, y = 62 + j * 26, hg = n === 3 || n === 10 || n === 17; kaku(g, hg ? '#b8843a' : ['#3f9ad8', '#f08ab0', '#6ab85a', '#fffdf2'][(i + j) % 4], x, y, 26, 22, 3); T(g, hg ? '○' : String(n), x + 13, y + 12, 14, hg ? '#ffe9b0' : (i + j) % 4 === 3 ? '#5a4a3a' : '#ffffff'); }
    }, 1, true);
    A.add('dk_kuji2', 128, 192, function (g, w, h) {
      E.fill(g, '#fdf6e4', 0, 0, w, h); E.fill(g, '#2f7ac0', 0, 0, w, 38); T(g, 'めんこ くじ', w / 2, 20, 21, '#ffffff', 118); T(g, '大あたり', w / 2, 53, 16, '#d0302a'); maru(g, '#e8a02a', w / 2, 88, 25); maru(g, '#fff6dc', w / 2, 88, 19); T(g, '龍', w / 2, 89, 26, '#c0302a');
      for (var i = 0; i < 8; i++) { var x = 19 + (i % 4) * 30, y = 136 + ((i / 4) | 0) * 32; maru(g, ['#e8604a', '#4a9ad0', '#6ab85a', '#8a6ac0'][i % 4], x, y, 13.5); maru(g, '#fff6dc', x, y, 9.5); T(g, '虎鳥馬犬亀魚牛鹿'.charAt(i), x, y + 1, 13, '#3a3240'); }
    }, 1, true);
    masu(A, 'dk_men', 4, 1, 64, 64, function (g, w, h, i) { maru(g, ['#d8452f', '#3a7ac0', '#58a04a', '#e8a02a'][i], 32, 32, 31); maru(g, '#fff6dc', 32, 32, 23); T(g, '龍虎鳥馬'.charAt(i), 32, 34, 30, '#2f2a3a'); });
    A.add('dk_shima', 96, 32, function (g, w, h) { ['#e8506a', '#fbf6ea', '#4aa0d8', '#f8d24a', '#58b068', '#fbf6ea'].forEach(function (c, i) { E.fill(g, c, i * 16, 0, 16, h); }); }, 1, true);
    A.add('dk_noren', 512, 64, function (g, w, h) { g.clearRect(0, 0, w, h); E.fill(g, '#b8392f', 0, 0, w, h); for (var i = 1; i < 5; i++) g.clearRect(i * w / 5 - 2, 14, 4, h); ['だ', 'が', 'し', 'や', '●'].forEach(function (s, n) { if (n < 4) T(g, s, (n + 0.5) * w / 5, 37, 44, '#fdf4e0'); else { maru(g, '#f8d24a', (n + 0.5) * w / 5, 36, 15); maru(g, '#b8392f', (n + 0.5) * w / 5, 36, 6); } }); }, 1, true);
    A.add('dk_atari', 448, 72, function (g, w, h) { E.fill(g, '#fff3c0', 0, 0, w, h); g.strokeStyle = '#d8382f'; g.lineWidth = 7; g.strokeRect(5, 5, w - 10, h - 10); T(g, '「あたり」が 出たら もう1こ!', w / 2, h / 2 + 1, 28, '#c02f28', w - 30, { te: true }); }, 1, true);
    A.add('dk_ito', 128, 96, function (g, w, h) { E.fill(g, '#e8a02a', 0, 0, w, h); kaku(g, '#fff8e6', 6, 6, w - 12, 46, 6); T(g, '糸ひきくじ', w / 2, 24, 22, '#c02f28', w - 20); T(g, '1かい 30円', w / 2, 43, 13, '#5a3a2a'); E.fill(g, '#5a3422', 8, 60, w - 16, 30); }, 1, true);
    A.add('dk_rei', 192, 128, function (g, w, h) { E.fill(g, '#dff1f8', 0, 0, w, h); E.fill(g, '#2f8ac8', 0, 0, w, 44); T(g, 'つめたい ラムネ', w / 2, 23, 22, '#ffffff', w - 14); for (var i = 0; i < 4; i++) { var x = 28 + i * 26; kaku(g, '#8fd0e0', x - 8, 72, 16, 46, 4); kaku(g, '#8fd0e0', x - 5, 56, 10, 20, 3); maru(g, '#4aa0c0', x, 72, 4); E.fill(g, '#ffffff', x - 8, 90, 16, 13); } T(g, '1本', 156, 76, 20, '#2f5f86'); T(g, '100円', 156, 102, 24, '#d0302a'); }, 1, true);
    A.add('dk_kaikei', 256, 72, function (g, w, h) { E.mokume(g, w, h, { iro: '#d8b480', ita: 1, yoko: true, seed: 5 }); E.teji(g, 'おかいけい', w / 2, h / 2, 42, '#4a2e1e', { align: 'center', kata: 0.02 }); }, 1, true);
    A.add('dk_reji', 128, 96, function (g, w, h) { E.fill(g, '#6a7f86', 0, 0, w, h); kaku(g, '#2a3438', 10, 8, w - 20, 24, 4); T(g, '0', w - 24, 21, 20, '#e8d8a0'); for (var j = 0; j < 3; j++) for (var i = 0; i < 5; i++) { maru(g, '#3a474c', 20 + i * 22, 47 + j * 18, 8); maru(g, i === 4 ? '#d8503a' : '#f4ecd8', 20 + i * 22, 46 + j * 18, 6.6); } }, 1, true);
    A.add('dk_fusuma', 128, 256, function (g, w, h) {
      E.fill(g, '#efe6d0', 0, 0, w, h); E.tsubu(g, w, h, 500, '#cbb98f', 0.3, 1, 61); [['#cfd8c4', 178], ['#b9c9b8', 206]].forEach(function (q) { g.fillStyle = q[0]; g.beginPath(); g.moveTo(0, h); for (var x = 0; x <= w; x += 8) g.lineTo(x, q[1] - Math.sin(x / w * PI * 1.0) * 22); g.lineTo(w, h); g.fill(); });
      [[36, 84], [66, 66], [92, 92]].forEach(function (p) { sen(g, '#6a7a8a', 2.6, [[p[0] - 9, p[1] - 4], [p[0], p[1] + 2], [p[0] + 10, p[1] - 5]]); }); g.strokeStyle = '#3a2a22'; g.lineWidth = 9; g.strokeRect(0, 0, w, h); maru(g, '#3a2a22', 18, 140, 8); maru(g, '#8a7a5a', 18, 140, 5);
    }, 1, true);
    A.add('dk_tansu', 192, 160, function (g, w, h) { E.mokume(g, w, h, { iro: '#8a5a38', ita: 4, yoko: true, seed: 63 }); g.strokeStyle = '#4a2c1c'; g.lineWidth = 3; [[4, 4, 90, 44], [98, 4, 90, 44], [4, 52, 184, 48], [4, 104, 184, 52]].forEach(function (r) { g.strokeRect(r[0], r[1], r[2], r[3]); [0.25, 0.75].forEach(function (f) { var x = r[0] + r[2] * f, y = r[1] + r[3] / 2; if (r[2] < 100 && f > 0.5) return; if (r[2] < 100) x = r[0] + r[2] / 2; maru(g, '#2f2a28', x, y - 3, 11, 5); g.strokeStyle = '#2f2a28'; g.lineWidth = 3; g.beginPath(); g.arc(x, y - 2, 8, 0.2, PI - 0.2); g.stroke(); g.strokeStyle = '#4a2c1c'; }); }); }, 1, true);
    A.add('dk_jiku', 96, 256, function (g, w, h) { E.fill(g, '#7a8a72', 0, 0, w, h); E.fill(g, '#c8b478', 10, 34, w - 20, h - 74); E.fill(g, '#f8f1de', 14, 40, w - 28, h - 86); E.teji(g, '笑門来福', w / 2, 54, 32, '#22202a', { font: 'min', tate: true, kata: 0.02 }); E.fill(g, '#b8302a', 60, 190, 12, 12); }, 1, true);
    masu(A, 'dk_gaku', 3, 1, 128, 96, function (g, w, h, i) {
      if (i === 0) { E.fill(g, '#fbf3d8', 0, 0, w, h); g.strokeStyle = '#c8a24a'; g.lineWidth = 5; g.strokeRect(6, 6, w - 12, h - 12); T(g, '感謝状', w / 2, 28, 21, '#3a2a22'); ['いつも 町の子どもを', '見守ってくれて', 'ありがとう ございます'].forEach(function (s, n) { T(g, s, w / 2, 47 + n * 13, 10.5, '#4a3a32', w - 24, { w: 600 }); }); }
      else if (i === 1) { E.fill(g, '#d8c9a8', 0, 0, w, h); E.fill(g, '#b8a47e', 0, 62, w, 34); E.fill(g, '#8a7452', 28, 26, 72, 44); E.fill(g, '#6a5438', 22, 20, 84, 10); E.fill(g, '#f0e4c8', 38, 38, 52, 32); for (var n = 0; n < 5; n++) { maru(g, '#5a4632', 34 + n * 15, 58, 5); E.fill(g, '#7a6448', 30 + n * 15, 62, 9, 16); } }
      else { E.fill(g, '#fffdf4', 0, 0, w, h); T(g, 'おばあちゃん ありがとう', w / 2, 16, 11.5, '#d0506a', w - 8, { te: true }); maru(g, '#f8d8b8', 46, 52, 17); maru(g, '#c8c4c0', 46, 40, 18, 9); maru(g, '#3a3030', 40, 52, 2); maru(g, '#3a3030', 52, 52, 2); g.strokeStyle = '#d0506a'; g.lineWidth = 2; g.beginPath(); g.arc(46, 56, 6, 0.3, 2.8); g.stroke(); maru(g, '#f8d8b8', 86, 60, 12); maru(g, '#4a3428', 86, 51, 13, 7); E.fill(g, '#4aa0d8', 77, 72, 18, 16); E.fill(g, '#8a6aa8', 32, 69, 28, 20); }
    });
    A.add('dk_shouji', 192, 128, function (g, w, h) { E.fill(g, '#f7f1e2', 0, 0, w, h); g.strokeStyle = '#7a5236'; g.lineWidth = 7; g.strokeRect(2, 2, w - 4, h - 4); g.lineWidth = 3; for (var i = 1; i < 8; i++) sen(g, '#7a5236', i === 4 ? 8 : 2.6, [[i * w / 8, 0], [i * w / 8, h]]); for (i = 1; i < 4; i++) sen(g, '#7a5236', 2.6, [[0, i * h / 4], [w, i * h / 4]]); }, 1, true);
  }
  function dagashiNuku(f, nm, u, y, v, p, h, o) {
    if (nm !== 'mise') return false; var t = o.t;
    if (t && t.s === 'dagashi') return true;
    if (f === 'men') return t === 'kuji';
    if (t === 'ki_akarui' || t === 'ki_koi') return false;
    if (y > 0.34 && y < 1.9 && u < 4.85 && ((v < 0.52 && u > 0.45) || (v > 3.16 && u > 0.9) || (v > 3.3 && u > 0.62 && (y < 0.55 || y > 0.7)))) return true;
    if (y < 0.2 && u > 2.3 && u < 2.9 && v > 2.7 && v < 3.1) return true;
    return (f === 'tama' && y > 1.5) || (f !== 'box' && Math.abs(u - 4.4) < 0.05 && Math.abs(v - 1.3) < 0.05);
  }
  function dagashiTasu(q) {
    var M = q.M, R = q.R; q.heya(1, 'mise');
    var ND = 24, no = 0;
    [0, 1].forEach(function (si) {
      var mk = si ? 'minami' : 'kita', s = si ? -1 : 1, bk = si ? 3.58 : 0.06, ua = si ? 0.92 : 0.52;
      function V(x) { return bk + s * x; }
      function hv(a, b) { return si ? [V(b), V(a)] : [V(a), V(b)]; }
      function hako(u0, w, d, i) {
        var h = 0.35 + d * 0.38, D = 0.4 - d * 0.08, m = u0 + w / 2, z = hv(0.02, D - 0.02), L = D - 0.05, up = Math.min(0.13, L * 0.75), col = KASHI[i][4], hyp = Math.sqrt(L * L + up * up);
        q.b(u0 + 0.006, u0 + w - 0.006, h, h + 0.068, z[0], z[1], col, { nashi: 'b', sita: 0.2 });
        q.men(m, h + 0.036, V(D - 0.018), w - 0.014, 0.066, mk, 'dk_mae', i);
        q.men(m, h + 0.07 + up / 2, V(0.025 + L / 2), w - 0.02, hyp, mk, 'dk_naka', i, { rx: -Math.atan2(L, up) });
        [-1, 1].forEach(function (e) { q.b(m + e * (w / 2 - 0.008) - 0.003, m + e * (w / 2 - 0.008) + 0.003, h + 0.068, h + 0.068 + up * 0.6, hv(0.02, D * 0.55)[0], hv(0.02, D * 0.55)[1], col, { nashi: 'b' }); });
        if (d < 3 && no % 2) { q.b(m - w * 0.36, m + w * 0.36, h + 0.165, h + 0.24, hv(0.045, 0.052)[0], hv(0.045, 0.052)[1], '#fff8e6', { nashi: 'b' }); q.men(m, h + 0.2025, V(0.054), w * 0.7, 0.07, mk, 'dk_mae', i); }
        neda(m, d, KASHI[i][5]); no++;
      }
      function neda(u, d, i) { q.men(u + q.yr(0.02), 0.35 + d * 0.38 - 0.018, V(0.4 - d * 0.08 + 0.004), 0.078, 0.039, mk, 'dk_ne', i, { rz: q.yr(0.05) }); }
      function bin(u, d, i, r) {
        var h = 0.35 + d * 0.38, v = V((0.4 - d * 0.08) / 2), H = r * 2.3;
        q.t(u, h + 0.004, v, r * 0.88, H * 0.8, '#ffffff', { t: 'dk_ame' + (i % 4), n: 9, sita: 0.1 }); q.t(u, h, v, r, H, '#dcf0f4', { n: 9, mat: 'tr', a: 0.3 });
        q.t(u, h + H, v, r * 0.82, 0.026, ['#d8382f', '#e8a02a', '#3a7ac0'][i % 3], { n: 9 }); q.men(u, h + H * 0.42, v + s * (r + 0.004), r * 1.1, r * 0.6, mk, 'dk_ne', [0, 1, 2, 1][i % 4]);
      }
      function omobako(u0, w, d, i) {
        var h = 0.35 + d * 0.38, D = 0.4 - d * 0.08, z = hv(0.02, D - 0.03); q.b(u0 + 0.008, u0 + w - 0.008, h, h + 0.07, z[0], z[1], OMOC[i % 6], { nashi: 'b' });
        for (var n = 0; n < 3; n++) q.men(u0 + w / 2 + q.yr(0.008), h + 0.14 + n * 0.012, V(D - 0.05 - n * Math.min(0.06, D * 0.2)), w * 0.82, w * 1.0, mk, 'dk_omo', i, { rx: -0.16 }); neda(u0 + w / 2, d, 4 + i % 3);
      }
      for (var d = 0; d < 4; d++) {
        var u = ua, n = 0; no = si + d;
        while (u < 4.6) {
          var w = d === 0 ? 0.31 : 0.25 + (n % 3) * 0.02, rest = 4.78 - u; if (rest < 0.16) break; if (w > rest || rest - w < 0.16) w = Math.min(rest, 0.36);
          if ((d === 3 && n % 3 !== 1) || (d === 1 && n % 6 === 3)) { var r0 = d === 3 ? 0.058 : 0.068; bin(u + w * 0.27, d, n + d + si, r0); bin(u + w * 0.76, d, n + d + si + 1, r0); }
          else if ((d === 2 && n % 5 === 2 + si) || (d === 0 && n % 6 === 4)) omobako(u, Math.min(w, 0.25), d, (n * 5 + d + si * 4) % 12);
          else hako(u, w, d, (n * 7 + d * 5 + si * 11) % ND);
          u += w; n++;
        }
      }
      var vs = si ? 3.52 : 0.12; q.b(ua + 0.1, 4.72, 2.52, 2.535, vs - 0.008, vs + 0.008, '#8a6440');
      for (n = 0; n < 11; n++) { u = ua + 0.28 + n * 0.355; if (u > 4.65) break; q.b(u - 0.002, u + 0.002, 2.48, 2.52, vs - 0.002, vs + 0.002, '#8a8478', { nashi: 'tb' }); q.men(u, 2.335, vs + s * 0.006, 0.25, 0.305, mk, 'dk_omo', (n * 5 + si * 3) % 12, { rz: q.yr(0.03) }); }
    });
    var NM = [0, 1, 2, 4, 'omo0', 'omo1', 3, 'omo2'];
    q.b(1.57, 3.63, 0.6, 0.622, 1.49, 2.15, '#ffffff', { t: 'ki_akarui', kado: 0.006 });
    NM.forEach(function (c, n) {
      var kita = n > 3, u = 1.8 + (n % 4) * 0.375, v = kita ? 1.985 : 1.655, y = 0.622, j, x, z; SN.kago(M, q.k, u, y, v, 0.345, 0.27, n % 2 ? '#b98a52' : '#c8a066'); y += 0.014;
      if (c === 0) for (j = 0; j < 10; j++) { x = u - 0.12 + (j % 5) * 0.06; z = v - 0.055 + ((j / 5) | 0) * 0.115; q.b(x - 0.015, x + 0.015, y + 0.004, y + 0.03, z - 0.045, z + 0.03, '#d2a552', { ryd: q.yr(6) }); q.b(x - 0.003, x + 0.003, y + 0.015, y + 0.02, z + 0.03, z + 0.06, '#efe0b8', { nashi: 'tb' }); }
      else if (c === 1) for (j = 0; j < 8; j++) q.k.tsutsu(M.X(u - 0.125 + (j % 6) * 0.05 + (j > 5 ? 0.08 : 0)), y + 0.02 + (j > 5 ? 0.03 : 0), M.Z(v - 0.1), 0.021, 0.2, { c: j % 3 ? '#5c3320' : '#6e3f28', n: 6, rx: -PI / 2 });
      else if (c === 2) for (j = 0; j < 12; j++) q.t(u - 0.125 + (j % 6) * 0.05, y, v - 0.055 + ((j / 6) | 0) * 0.11, 0.018, 0.06, ['#f7b8cf', '#bfe3f2', '#f8e6a0', '#c8e8b8'][j % 4], { n: 6, ct: '#ffffff' });
      else if (c === 4) for (j = 0; j < 8; j++) { x = u - 0.115 + (j % 4) * 0.077; z = v - 0.06 + ((j / 4) | 0) * 0.12; q.t(x, y + 0.006, z, 0.03, 0.009, '#e8a02a', { n: 7, ct: '#f6c456' }); q.b(x - 0.003, x + 0.003, y + 0.008, y + 0.013, z + 0.028, z + 0.065, '#efe0b8', { nashi: 'tb' }); }
      else if (c === 3) for (j = 0; j < 15; j++) { x = u - 0.128 + (j % 5) * 0.064; z = v - 0.08 + ((j / 5) | 0) * 0.08; q.b(x - 0.026, x + 0.026, y, y + 0.02 + (j % 4 === 1 ? 0.02 : 0), z - 0.033, z + 0.033, ['#f0657a', '#f6c23a', '#58b068', '#4a9ad8', '#a070d0'][(j * 2) % 5], { nashi: 'b' }); q.men(x, y + 0.0215 + (j % 4 === 1 ? 0.02 : 0), z, 0.034, 0.02, 'ue', null, null, { c: '#fffaf0' }); }
      else if (c === 'omo0') for (j = 0; j < 6; j++) { x = u - 0.1 + (j % 3) * 0.1; z = v - 0.06 + ((j / 3) | 0) * 0.12; var cc = ['#d8452f', '#3a7ac0', '#58a04a', '#e8a02a', '#8a6ac0', '#d8452f'][j]; q.t(x, y, z, 0.006, 0.035, '#8a5a34', { r2: 0.042, n: 9, ct: cc }); q.t(x, y + 0.0355, z, 0.024, 0.002, '#f0d9a8', { n: 8 }); q.t(x, y + 0.035, z, 0.005, 0.035, '#5a4030', { n: 5 }); }
      else if (c === 'omo1') for (j = 0; j < 6; j++) { x = u - 0.1 + (j % 3) * 0.1; z = v - 0.06 + ((j / 3) | 0) * 0.12; var hh = 0.02 + (j * 5 % 4) * 0.012; q.t(x, y, z, 0.043, hh, '#b8926a', { n: 9, nashiUe: true }); q.men(x, y + hh + 0.001, z, 0.092, 0.092, 'ue', 'dk_men', j % 4, { rz: (kita ? PI : 0) + q.yr(0.4) }); }
      else for (j = 0; j < 6; j++) { x = u - 0.1 + (j % 3) * 0.1; z = v - 0.06 + ((j / 3) | 0) * 0.12; q.m(x, y + 0.044, z, 0.042, 0.046, 0.042, '#ffffff', { t: 'dk_shima', n: 8, ry: j, rz: 0.4 }); }
      var fk = kita ? 'kita' : 'minami', fv = kita ? 2.131 : 1.509, om = typeof c === 'string', KM = kita;
      if (om) { SNfuda(u, fk, fv, OMO[+c.charAt(3)]); } else q.men(u + (KM ? 0.045 : -0.045) * -M.su, 0.665, fv, 0.2, 0.0625, fk, 'dk_mae', c);
      q.men(u + (kita ? -0.115 : 0.115) * -M.su, 0.665, fv, 0.095, 0.0475, fk, 'dk_ne', om ? 5 : KASHI[c][5]);
    });
    function SNfuda(u, fk, fv, s) { var KM = fk === 'kita'; q.men(u + (KM ? 0.045 : -0.045) * -M.su, 0.665, fv, 0.2, 0.0625, fk, SN.fuda(q.A, s, { w: 160, h: 50, iro: '#2a5a9a', ji: '#fff6c8' })); }
    q.b(3.32, 3.58, 0.622, 0.86, 1.63, 2.01, '#c98a3a', { sita: 0.15 });
    [['minami', 1.627], ['kita', 2.013]].forEach(function (e) { q.men(3.45, 0.765, e[1], 0.255, 0.19, e[0], 'dk_ito'); }); q.men(3.317, 0.765, 1.82, 0.3, 0.19, 'mae', 'dk_ito'); q.men(3.583, 0.765, 1.82, 0.3, 0.19, 'oku', 'dk_ito');
    [['minami', -1], ['kita', 1]].forEach(function (e) { for (var n = 0; n < 7; n++) { var x = 3.35 + n * 0.033, z0 = 1.82 + e[1] * 0.195; q.bou([x, 0.72, z0], [x + q.yr(0.01), 0.64, z0 + e[1] * 0.035], 0.0022, ['#f4efe0', '#e8604a', '#4a9ad8'][n % 3], 3); } });
    for (var n = 0; n < 5; n++) q.m(3.37 + (n % 3) * 0.075, 0.885, 1.74 + ((n / 3) | 0) * 0.15, 0.033, 0.033, 0.033, ['#e8604a', '#4a9ad8', '#f6c23a', '#58b068', '#f08ab0'][n], { n: 6 });
    [[1.2, 1.0, 'v', 'kuji'], [2.0, 2.6, 'u', 'dk_kuji2'], [2.8, 1.2, 'v', 'dk_kuji2'], [3.6, 2.4, 'u', 'kuji'], [2.75, 2.82, 'v', 'kuji']].forEach(function (p) { q.tsuri(p[0], 2.08, p[1], 0.3, 0.45, p[2], p[3], null, 2.6); });
    [[3.3, 0.86, 2.12, 0.1], [3.62, 0.98, 2.24, 0.085], [1.55, 2.72, 2.16, 0.1]].forEach(function (p, i) { q.m(p[0], p[2], p[1], p[3], p[3] * 0.92, p[3], '#ffffff', { t: 'dk_shima', n: 12, ry: i }); q.b(p[0] - 0.002, p[0] + 0.002, p[2] + p[3] * 0.9, 2.6, p[1] - 0.002, p[1] + 0.002, '#c8bca0', { nashi: 'tb' }); });
    q.t(4.4, 0, 1.3, 0.13, 0.05, '#b02f2a', { n: 12 }); q.t(4.4, 0.05, 1.3, 0.05, 0.42, '#c8352c', { n: 9 }); q.b(4.3, 4.5, 0.45, 0.62, 1.2, 1.4, '#d8382f', { kado: 0.012 }); q.b(4.285, 4.3, 0.48, 0.53, 1.27, 1.33, '#d8dde0'); q.t(4.29, 0.575, 1.3, 0.018, 0.02, '#d8dde0', { n: 8, rz: PI / 2 }); q.m(4.4, 0.755, 1.3, 0.125, 0.135, 0.125, '#ffffff', { t: 'dk_ame0', n: 12 }); q.m(4.4, 0.755, 1.3, 0.14, 0.15, 0.14, '#e4f2f6', { n: 12, mat: 'tr', a: 0.25 }); q.t(4.4, 0.875, 1.3, 0.09, 0.035, '#d8382f', { r2: 0.05, n: 12 }); q.men(4.297, 0.575, 1.37, 0.05, 0.025, 'mae', 'dk_ne', 0); q.kage(4.22, 4.58, 1.12, 1.48, 0.3);
    q.men(0.5, 0.42, 2.995, 0.62, 0.41, 'minami', 'dk_rei'); q.men(0.145, 0.42, 3.3, 0.52, 0.35, 'mae', 'dk_rei');
    q.b(4.9, 4.93, 2.09, 2.115, 0.2, 3.44, '#7a5236'); q.men(4.905, 1.965, 1.82, 3.1, 0.27, 'mae', 'dk_noren'); q.men(4.94, 2.36, 1.82, 2.2, 0.34, 'mae', 'dk_atari');
    q.heya(2, 'koagari');
    q.b(5.3, 5.78, 0.35, 0.7, 2.42, 3.38, '#ffffff', { t: 'ki_koi', sita: 0.2 }); q.b(5.27, 5.81, 0.7, 0.728, 2.39, 3.41, '#ffffff', { t: 'ki_akarui', kado: 0.006 }); q.kage(5.2, 5.9, 2.35, 3.45, 0.28, 0.35);
    q.men(5.295, 0.53, 2.9, 0.66, 0.185, 'mae', 'dk_kaikei');
    q.b(5.42, 5.68, 0.728, 0.83, 3.05, 3.33, '#56696f'); q.b(5.52, 5.68, 0.83, 0.98, 3.05, 3.33, '#56696f'); q.men(5.61, 0.905, 3.19, 0.25, 0.19, 'oku', 'dk_reji', null, { rx: -0.35 }); q.men(5.515, 0.915, 3.19, 0.2, 0.1, 'mae', 'dk_ne', 1); q.b(5.4, 5.7, 0.728, 0.742, 3.03, 3.35, '#3a474c');
    q.b(5.4, 5.62, 0.728, 0.748, 2.66, 2.96, '#6a4a30'); for (n = 0; n < 9; n++) q.b(5.42, 5.6, 0.748, 0.758, 2.68 + n * 0.031, 2.692 + n * 0.031, n % 2 ? '#c8904a' : '#a8703a', { nashi: 'b' }); q.b(5.48, 5.485, 0.748, 0.762, 2.66, 2.96, '#4a3020');
    q.t(5.42, 0.728, 2.52, 0.062, 0.13, '#ffffff', { t: 'dk_ame0', n: 10 }); q.t(5.42, 0.728, 2.52, 0.07, 0.16, '#dcf0f4', { n: 10, mat: 'tr', a: 0.3 }); q.t(5.42, 0.888, 2.52, 0.058, 0.025, '#d8382f', { n: 10 });
    q.b(5.58, 5.74, 0.728, 0.77, 2.44, 2.58, '#e8dcc0', { ryd: 5 }); q.t(5.7, 0.728, 2.8, 0.05, 0.09, '#b8a060', { n: 10, ct: '#8a7440' });
    var KI = '#7a5236', w = 7.93;
    [[0.08, 0.17], [1.86, 1.94], [3.47, 3.56]].forEach(function (p) { q.b(7.85, 7.94, 0.35, 2.6, p[0], p[1], KI); });
    q.b(7.87, 7.94, 1.92, 2.0, 0.17, 3.47, KI); q.b(5.06, 7.85, 1.92, 1.99, 0.082, 0.12, KI); q.b(5.06, 7.85, 1.92, 1.99, 3.52, 3.558, KI); q.b(5.06, 7.9, 2.56, 2.6, 0.082, 0.12, KI); q.b(5.06, 7.9, 2.56, 2.6, 3.52, 3.558, KI);
    [2.33, 3.09].forEach(function (v, i) { q.b(7.88 + i * 0.02, 7.91 + i * 0.02, 0.36, 1.92, v - 0.39, v + 0.39, '#3a2a22', { nashi: 'b' }); q.men(7.876 + i * 0.02, 1.14, v, 0.77, 1.55, 'mae', 'dk_fusuma', null, i ? { flipU: true } : null); });
    q.b(7.48, 7.88, 0.36, 1.16, 0.78, 1.78, '#ffffff', { t: 'ki_koi' }); q.b(7.45, 7.9, 1.16, 1.19, 0.75, 1.81, '#ffffff', { t: 'ki_koi', kado: 0.005 }); q.men(7.476, 0.76, 1.28, 0.99, 0.78, 'mae', 'dk_tansu'); q.kage(7.36, 7.9, 0.7, 1.86, 0.28, 0.35);
    [[0.95, '#c0392f'], [1.09, '#3a6a9a']].forEach(function (p) { q.t(7.62, 1.19, p[0], 0.035, 0.13, '#e8c898', { r2: 0.028, n: 8 }); q.t(7.62, 1.22, p[0], 0.0365, 0.05, p[1], { r2: 0.0335, n: 8, nashiUe: true }); q.m(7.62, 1.355, p[0], 0.042, 0.042, 0.042, '#f0d6a8', { n: 8 }); q.m(7.625, 1.375, p[0], 0.044, 0.028, 0.044, '#2a2226', { n: 8 }); });
    q.m(7.65, 1.26, 1.32, 0.075, 0.08, 0.08, '#c8352c', { n: 9 }); q.m(7.6, 1.275, 1.32, 0.04, 0.045, 0.05, '#fbf0dc', { n: 7 }); [-1, 1].forEach(function (e) { q.m(7.565, 1.285, 1.32 + e * 0.02, 0.008, 0.01, 0.009, '#22202a', { n: 5 }); });
    q.b(7.7, 7.72, 1.19, 1.36, 1.47, 1.7, KI, { rz: 0 }); q.men(7.697, 1.275, 1.585, 0.2, 0.15, 'mae', 'dk_gaku', 1);
    q.men(w, 1.36, 0.47, 0.36, 0.96, 'mae', 'dk_jiku'); [0.87, 1.845].forEach(function (y) { q.b(w - 0.02, w, y, y + 0.02, 0.27, 0.67, '#4a2e1e'); });
    q.t(7.72, 0.6, 0.45, 0.04, 0.14, '#4a7a8a', { r2: 0.028, n: 8 }); for (n = 0; n < 5; n++) { q.bou([7.72, 0.73, 0.45], [7.7 - n * 0.012, 0.9 + (n % 3) * 0.03, 0.36 + n * 0.045], 0.003, '#5a7a4a', 3); q.m(7.7 - n * 0.012, 0.91 + (n % 3) * 0.03, 0.36 + n * 0.045, 0.02, 0.018, 0.02, n % 2 ? '#e8606a' : '#f6c23a', { n: 5 }); }
    [[5.55, 0], [6.15, 2]].forEach(function (p) { q.b(p[0] - 0.25, p[0] + 0.25, 1.36, 1.76, 0.085, 0.1, KI); q.men(p[0], 1.56, 0.103, 0.45, 0.34, 'kita', 'dk_gaku', p[1]); });
    q.b(6.55, 7.35, 1.28, 1.3, 0.085, 0.27, '#ffffff', { t: 'ki_koi' }); [6.65, 7.25].forEach(function (u) { q.b(u - 0.012, u + 0.012, 1.18, 1.28, 0.085, 0.2, KI); });
    [[6.66, '#d8503a'], [6.83, '#e8a02a'], [7.0, '#3a7ac0']].forEach(function (p, i) { q.t(p[0], 1.3, 0.18, 0.05, 0.13, '#ffffff', { t: 'dk_ame' + i, n: 8 }); q.t(p[0], 1.43, 0.18, 0.045, 0.02, p[1], { n: 8 }); }); q.b(7.12, 7.3, 1.3, 1.44, 0.12, 0.24, '#c89a5a'); q.men(7.21, 1.37, 0.243, 0.17, 0.12, 'kita', 'dk_omo', 0);
    q.b(5.75, 7.05, 0.93, 1.87, 3.525, 3.558, KI); q.men(6.4, 1.4, 3.52, 1.22, 0.86, 'minami', 'dk_shouji');
    [[6.12, 6.88, 1.42, 1.44], [6.12, 6.88, 2.16, 2.18], [6.12, 6.14, 1.44, 2.16], [6.86, 6.88, 1.44, 2.16]].forEach(function (e) { q.b(e[0], e[1], 2.38, 2.54, e[2], e[3], '#e8d8b8', { sita: 0 }); q.b(e[0] - 0.004, e[1] + 0.004, 2.36, 2.385, e[2] - 0.004, e[3] + 0.004, KI); });
  }
  var NEF = [['あじ', '1尾 120円'], ['いわし', '1皿 200円'], ['さば', '1尾 300円'], ['たい', '1尾 780円'], ['かつお', '半身 680円'], ['いか', '1ぱい 250円'], ['えび', '1皿 450円'], ['あさり', '1山 380円'], ['はまぐり', '1山 580円'], ['さざえ', '1こ 180円'], ['ほたて', '1まい 220円'], ['たこ', '1皿 400円']];
  var NEI = { aji: 0, iwashi: 1, saba: 2, tai: 3, katsuo: 4, ika: 5, ebi: 6 };
  var PACK = ['さしみ盛り', 'まぐろ', 'かつお', 'さけ', 'ぶり', 'いか刺し', 'たこ', 'しらす', 'さばみそ', 'たらこ'];
  function sakanaE(g, x, y, L, c1, c2) {
    g.fillStyle = c2; g.beginPath(); g.moveTo(x + L * 0.8, y); g.lineTo(x + L * 1.15, y - L * 0.26); g.lineTo(x + L * 1.06, y); g.lineTo(x + L * 1.15, y + L * 0.26); g.fill(); maru(g, c1, x, y, L, L * 0.33);
    g.save(); g.beginPath(); g.ellipse(x, y, L, L * 0.33, 0, 0, 7); g.clip(); g.fillStyle = c2; g.fillRect(x - L, y - L * 0.4, L * 2, L * 0.36); g.restore(); g.fillStyle = c2; g.beginPath(); g.moveTo(x - L * 0.3, y - L * 0.28); g.lineTo(x + L * 0.1, y - L * 0.52); g.lineTo(x + L * 0.4, y - L * 0.24); g.fill();
    maru(g, '#ffffff', x - L * 0.68, y - L * 0.03, L * 0.09); maru(g, '#1a1a22', x - L * 0.69, y - L * 0.03, L * 0.05); g.strokeStyle = 'rgba(40,40,60,0.45)'; g.lineWidth = Math.max(1, L * 0.035); g.beginPath(); g.arc(x - L * 0.62, y, L * 0.28, -0.8, 0.8); g.stroke();
  }
  function uoasaE(A) {
    A.add('yuka_nure', 256, 256, function (g, w, h) {
      E.fill(g, '#868d90', 0, 0, w, h); E.tsubu(g, w, h, 1600, '#697175', 0.35, 2, 33); E.tsubu(g, w, h, 900, '#a3aaac', 0.35, 2, 34); var R = N.rand(4);
      for (var i = 0; i < 9; i++) { var x = 30 + R() * 196, y = 24 + R() * 208, r = 16 + R() * 26, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, i % 3 ? 'rgba(226,238,244,0.3)' : 'rgba(74,86,96,0.3)'); q.addColorStop(1, 'rgba(200,215,225,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); }
      E.fill(g, '#666d72', 0, 0, w, 2); E.fill(g, '#666d72', 0, 0, 2, h); E.fill(g, 'rgba(230,238,242,0.35)', 0, 2, w, 1.5); E.fill(g, 'rgba(230,238,242,0.35)', 2, 0, 1.5, h);
    }, 1.8);
    A.add('koori', 128, 128, function (g, w, h) { E.fill(g, '#a9cbd8', 0, 0, w, h); var R = N.rand(7); for (var i = 0; i < 170; i++) { var x = R() * w, y = R() * h, s = 4 + R() * 6, a = R() * 3; g.save(); g.translate(x, y); g.rotate(a); E.fill(g, 'rgba(120,165,185,0.55)', -s * 0.6 + 1, -s * 0.5 + 1.5, s * 1.2, s); E.fill(g, i % 3 ? '#dcecf1' : '#c2dde6', -s * 0.6, -s * 0.5, s * 1.2, s); E.fill(g, '#ffffff', -s * 0.5, -s * 0.4, s * 0.5, s * 0.25); g.restore(); } }, 0.5);
    masu(A, 'uo_ne', 4, 3, 112, 56, function (g, w, h, i) { E.fill(g, '#fffdf4', 0, 0, w, h); g.strokeStyle = '#2f5f9a'; g.lineWidth = 5; g.strokeRect(1, 1, w - 2, h - 2); T(g, NEF[i][0], w / 2, 18, 21, '#22304a', w - 14, { te: true }); T(g, NEF[i][1], w / 2, 40, 19, '#c8302a', w - 14); });
    A.add('uo_baran', 128, 32, function (g, w, h) { g.clearRect(0, 0, w, h); g.fillStyle = '#3f9a48'; g.beginPath(); g.moveTo(0, h); for (var i = 0; i <= 16; i++) g.lineTo(i * 8, i % 2 ? 2 : 14 + (i % 3) * 2); g.lineTo(w, h); g.fill(); for (i = 0; i < 16; i += 2) E.fill(g, '#74c478', i * 8 + 7, 10, 2, h); }, 1, true);
    masu(A, 'uo_kai', 3, 2, 96, 96, function (g, w, h, i) {
      var R = N.rand(70 + i), C = [['#8a7a66', '#c0ac90', '#5f5548'], ['#d8c8a8', '#b89a70', '#eadfc8'], ['#5a5a48', '#7a7458', '#8f8a6a'], ['#e8d8c8', '#d8a890', '#f4ece0'], ['#f08a4a', '#e0683a', '#f6ae7a'], ['#b8504a', '#d87a6a', '#9a3a3a']][i]; g.beginPath(); g.arc(48, 48, 46, 0, 7); g.clip(); E.fill(g, C[2], 0, 0, w, h);
      for (var n = 0; n < 34; n++) { var x = R() * w, y = R() * h, a = R() * 6, s = i === 0 ? 8 : i > 3 ? 10 : 12; g.save(); g.translate(x, y); g.rotate(a); maru(g, 'rgba(40,40,60,0.35)', 1, 2, s, s * 0.76); if (i === 4) { g.strokeStyle = C[n % 2]; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 9, 0.2, 4); g.stroke(); sen(g, '#fbd0b0', 1.4, [[8, 3], [16, -8]]); } else if (i === 5) { g.strokeStyle = C[n % 2]; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 11, 0, 3); g.stroke(); for (var j = 0; j < 4; j++) maru(g, '#f4d8cc', Math.cos(j * 0.8 + 0.3) * 11, Math.sin(j * 0.8 + 0.3) * 11, 1.8); } else { maru(g, C[n % 2], 0, 0, s, s * 0.76); g.strokeStyle = 'rgba(70,50,40,0.45)'; g.lineWidth = 1.2; for (j = 1; j < 4; j++) { g.beginPath(); g.ellipse(0, s * 0.4, s * j * 0.26, s * j * 0.24, 0, PI, 7); g.stroke(); } if (i === 3) for (j = -2; j < 3; j++) sen(g, '#c08a78', 1.2, [[0, s * 0.6], [j * 5, -s * 0.6]]); } g.restore(); }
    });
    A.add('uo_tairyo', 512, 288, function (g, w, h) {
      E.fill(g, '#1f5a9a', 0, 0, w, h); var i, x; for (i = 0; i < 24; i++) { g.fillStyle = i % 2 ? '#f6c63a' : '#e8482f'; g.beginPath(); g.moveTo(380, 92); g.arc(380, 92, 520, i * PI / 12, (i + 1) * PI / 12); g.fill(); } maru(g, '#fff3d8', 380, 92, 62); maru(g, '#d8302a', 380, 92, 54);
      [['#1f5a9a', 196, 0], ['#3f8fc8', 218, 1.4], ['#17457a', 244, 2.6]].forEach(function (q) { g.fillStyle = q[0]; g.beginPath(); g.moveTo(0, h); for (x = 0; x <= w; x += 8) g.lineTo(x, q[1] + Math.sin(x / 26 + q[2]) * 9); g.lineTo(w, h); g.fill(); sen(g, '#ffffff', 4, (function () { var P = []; for (var x2 = 0; x2 <= w; x2 += 8) P.push([x2, q[1] + Math.sin(x2 / 26 + q[2]) * 9]); return P; })()); });
      sakanaE(g, 330, 196, 78, '#f4a49a', '#d8362f'); ['大', '漁'].forEach(function (s, n) { g.lineJoin = 'round'; g.strokeStyle = '#ffffff'; g.lineWidth = 16; g.font = '800 118px ' + SN.FONT_M; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeText(s, 72 + n * 122, 100); g.fillStyle = '#17213f'; g.fillText(s, 72 + n * 122, 100); });
      E.fill(g, '#fbf4e0', 0, 0, w, 7); E.fill(g, '#fbf4e0', 0, h - 7, w, 7);
    }, 1, true);
    masu(A, 'uo_tan', 11, 1, 48, 184, function (g, w, h, i) {
      var L = ['本日の おすすめ', 'かつお たたき', 'たい さしみ', 'ぶり 照り焼き用', 'さば みそ煮用', 'いわし 三枚おろし', 'あじ ひらき', 'するめいか', 'あさり 砂ぬき', '焼き魚 できます', '今朝の 水あげ']; var aka = i === 0 || i === 10;
      E.fill(g, aka ? '#c8302a' : '#fdf6e2', 0, 0, w, h); if (!aka) { E.fill(g, '#2f5f9a', 0, 0, w, 5); E.fill(g, '#2f5f9a', 0, h - 5, w, 5); } var s = L[i], n = s.replace(/ /g, '').length + (s.indexOf(' ') >= 0 ? 0.5 : 0); E.teji(g, s, w / 2, 12, Math.min(29, (h - 24) / (n * 1.05)), aka ? '#ffffff' : '#22283a', { tate: true, w: 700, kata: 0.02 });
    });
    masu(A, 'uo_pack', 5, 2, 128, 96, function (g, w, h, i) {
      E.fill(g, '#eef2f2', 0, 0, w, h); kaku(g, '#ffffff', 4, 4, w - 8, h - 8, 8); kaku(g, '#e4eaea', 9, 9, w - 18, h - 30, 6); var n, C = { 1: ['#c8323a', '#e06a68'], 2: ['#a8323a', '#d88a80'], 3: ['#f08a5a', '#f8c0a0'], 4: ['#e8b0a0', '#c86a60'], 5: ['#f8f0ec', '#e4d4d0'], 6: ['#f4e4e0', '#c0504a'], 8: ['#b88a5a', '#7a5238'], 9: ['#e86a4a', '#f09a78'] };
      for (n = 0; n < 6; n++) maru(g, '#4f9a48', 18 + n * 18, 16, 9, 6); if (i === 0) { [['#c8323a', 26], ['#f08a5a', 54], ['#f8f0ec', 82]].forEach(function (q) { for (n = 0; n < 4; n++) { kaku(g, 'rgba(60,40,50,0.25)', q[1] + n * 5 + 1, 24, 13, 32, 3); kaku(g, q[0], q[1] + n * 5, 22, 13, 32, 3); } }); maru(g, '#8ab85a', 108, 52, 8); } else if (i === 7) { for (n = 0; n < 130; n++) sen(g, n % 2 ? '#fbf8f0' : '#e2dccc', 2, [[20 + (n * 37) % 86, 22 + (n * 23) % 34], [27 + (n * 37) % 86, 25 + (n * 29) % 34]]); } else for (n = 0; n < (i === 3 || i === 4 || i === 8 ? 3 : 7); n++) { var bw = i === 3 || i === 4 || i === 8 ? 30 : 15, x = 16 + n * (bw === 30 ? 33 : 13); kaku(g, 'rgba(60,40,50,0.28)', x + 1.5, 23, bw, 36, 5); kaku(g, C[i][0], x, 21, bw, 36, 5); sen(g, C[i][1], 2.4, [[x + 4, 28], [x + bw - 4, 33]]); sen(g, C[i][1], 2.4, [[x + 4, 40], [x + bw - 4, 45]]); }
      E.fill(g, '#ffffff', 14, h - 24, w - 28, 18); T(g, PACK[i], w * 0.36, h - 14, 13, '#22304a', 58); T(g, [980, 680, 580, 360, 480, 350, 400, 250, 300, 420][i] + '円', w * 0.74, h - 14, 14, '#c8302a', 40);
    });
    masu(A, 'uo_hako', 2, 2, 144, 56, function (g, w, h, i) { E.fill(g, '#f7f9f9', 0, 0, w, h); E.tsubu(g, w, h, 160, '#d8dee0', 0.5, 2, 80 + i); E.fill(g, '#dfe5e6', 0, 10, w, 2); var c = ['#2f5f9a', '#c8302a', '#2f7a5a', '#2f5f9a'][i]; g.strokeStyle = c; g.lineWidth = 3; g.strokeRect(12, 17, w - 24, h - 25); T(g, ['鮮  魚', '活 〆', '港 直送', '氷 づ め'][i], w / 2, 33, 21, c, w - 34); });
    A.add('uo_maku', 512, 64, function (g, w, h) { E.fill(g, '#fbf8ee', 0, 0, w, h); g.fillStyle = '#2f6fa8'; g.beginPath(); g.moveTo(0, h); for (var x = 0; x <= w; x += 4) g.lineTo(x, 50 - Math.abs(Math.sin(x / 512 * PI * 8)) * 11); g.lineTo(w, h); g.fill(); E.fill(g, '#2f6fa8', 0, 0, w, 6); E.teji(g, '港から けさの魚', 128, 26, 25, '#1f3f6a', { align: 'center', w: 700, kata: 0.02 }); sakanaE(g, 300, 26, 26, '#c8d4d8', '#2f5a6a'); E.teji(g, '鮮魚', 384, 26, 28, '#c8302a', { align: 'center', w: 700, kata: 0.02 }); sakanaE(g, 460, 26, 24, '#f4a49a', '#d8362f'); }, [2.4, 0.3]);
    A.add('uo_mizo', 64, 64, function (g, w, h) { E.fill(g, '#aeb5b9', 0, 0, w, h); for (var i = 0; i < 4; i++) { E.fill(g, '#2c3338', i * 16 + 4, 8, 9, 48); E.fill(g, '#d8dee0', i * 16 + 2, 6, 2, 52); } }, 0.2);
    A.add('uo_gyotaku', 256, 152, function (g, w, h) { E.fill(g, '#f8f3e4', 0, 0, w, h); E.tsubu(g, w, h, 300, '#cdbf9c', 0.3, 1, 8); sakanaE(g, 122, 78, 80, '#5a5c66', '#25262e'); for (var i = 0; i < 90; i++) maru(g, 'rgba(248,243,228,0.4)', 64 + (i * 31) % 120, 58 + (i * 17) % 42, 2.6, 1.6); E.teji(g, '大鯛', 234, 14, 24, '#1f1f28', { font: 'min', tate: true, kata: 0 }); E.teji(g, '六十二センチ', 214, 72, 11.5, '#1f1f28', { font: 'min', tate: true, kata: 0 }); E.fill(g, '#c0302a', 226, 124, 15, 15); }, 1, true);
    A.add('uo_chuumon', 256, 176, function (g, w, h) { E.fill(g, '#fafcfb', 0, 0, w, h); g.strokeStyle = '#a8b0b4'; g.lineWidth = 8; g.strokeRect(2, 2, w - 4, h - 4); E.teji(g, 'きょうの 注文', w / 2, 28, 23, '#1f4f9a', { align: 'center' }); E.fill(g, '#c0302a', 30, 45, w - 60, 2.5); ['そば屋さん   かつお 2', '小学校   さば 60切れ', '食堂   あじ 20尾', 'お祝い   たい 1尾', 'あすの朝 市場 5時'].forEach(function (s, i) { E.teji(g, s, 24, 64 + i * 22, 17, i === 4 ? '#c0302a' : '#22304a', { max: w - 44 }); }); }, 1, true);
    A.add('uo_shio', 128, 176, function (g, w, h) { E.fill(g, '#fffdf4', 0, 0, w, h); E.fill(g, '#2f6f9a', 0, 0, w, 58); sakanaE(g, 60, 34, 32, '#e8f0f2', '#8ac0d8'); T(g, '潮の こよみ', w / 2, 74, 17, '#22304a', w - 12); for (var i = 0; i < 28; i++) { var x = 13 + (i % 7) * 17, y = 96 + ((i / 7) | 0) * 20; maru(g, '#e8d070', x, y, 6); maru(g, '#fffdf4', x + (i - 14) * 0.9, y, 5.6); } }, 1, true);
    A.add('uo_maekake', 112, 208, function (g, w, h) { g.clearRect(0, 0, w, h); g.fillStyle = '#1f3f6a'; g.beginPath(); g.moveTo(34, 34); g.lineTo(78, 34); g.lineTo(82, 78); g.lineTo(108, 88); g.lineTo(104, h - 4); g.lineTo(8, h - 4); g.lineTo(4, 88); g.lineTo(30, 78); g.fill(); sen(g, '#d8d2c0', 5, [[38, 36], [56, 4], [74, 36]]); E.fill(g, 'rgba(255,255,255,0.1)', 40, 90, 6, 110); E.fill(g, 'rgba(0,0,20,0.15)', 74, 90, 6, 110); T(g, '魚朝', w / 2, 128, 34, '#f4f0e6', 80, { w: 800 }); }, 1, true);
    A.add('uo_hakari', 144, 112, function (g, w, h) { E.fill(g, '#4a8a78', 0, 0, w, h); g.fillStyle = '#fdfcf4'; g.beginPath(); g.moveTo(72, 98); g.arc(72, 98, 78, PI * 1.2, PI * 1.8); g.fill(); for (var i = 0; i <= 8; i++) { var a = PI * (1.23 + i * 0.0675); sen(g, '#2a2f3a', i % 2 ? 1.6 : 3, [[72 + Math.cos(a) * 74, 98 + Math.sin(a) * 74], [72 + Math.cos(a) * (i % 2 ? 67 : 62), 98 + Math.sin(a) * (i % 2 ? 67 : 62)]]); if (!(i % 2)) T(g, String(i / 2), 72 + Math.cos(a) * 52, 98 + Math.sin(a) * 52, 13, '#2a2f3a'); } sen(g, '#d0302a', 3, [[72, 94], [28, 42]]); maru(g, '#8a8e92', 72, 94, 6); T(g, 'kg', 72, 70, 14, '#2a2f3a'); }, 1, true);
    A.add('uo_reel', 128, 128, function (g, w, h) { g.clearRect(0, 0, w, h); maru(g, '#2a7a40', 64, 64, 62); for (var i = 0; i < 6; i++) { g.strokeStyle = i % 2 ? '#2f8a4a' : '#5ac078'; g.lineWidth = 5; g.beginPath(); g.arc(64, 64, 58 - i * 6, 0, 7); g.stroke(); } maru(g, '#d8dcde', 64, 64, 22); maru(g, '#8a9094', 64, 64, 8); }, 1, true);
    A.add('uo_himono', 96, 128, function (g, w, h) { g.clearRect(0, 0, w, h); [-1, 1].forEach(function (s) { g.fillStyle = '#c08a4e'; g.beginPath(); g.moveTo(48, 6); g.quadraticCurveTo(48 + s * 52, 34, 48 + s * 16, 104); g.lineTo(48 + s * 20, 124); g.lineTo(48, 112); g.fill(); g.fillStyle = '#e8c08a'; g.beginPath(); g.moveTo(48, 20); g.quadraticCurveTo(48 + s * 38, 42, 48 + s * 10, 98); g.lineTo(48, 100); g.fill(); maru(g, '#2a2020', 48 + s * 11, 20, 3); }); sen(g, '#a86a3a', 3, [[48, 22], [48, 100]]); for (var i = 0; i < 5; i++) [-1, 1].forEach(function (s) { sen(g, 'rgba(168,106,58,0.6)', 1.6, [[48, 36 + i * 11], [48 + s * 18, 30 + i * 11]]); }); }, 1, true);
    masu(A, 'uo_fuda', 2, 2, 224, 88, function (g, w, h, i) { var c = ['#c8302a', '#1f4f8a', '#1f4f8a', '#2f7a6a'][i]; E.fill(g, c, 0, 0, w, h); kaku(g, '#fffdf4', 6, 6, w - 12, h - 12, 6); if (i < 2) { T(g, ['本日の おすすめ', 'さしみ 盛り合わせ'][i], w / 2, 28, 22, c, w - 24); T(g, ['ぶり 切りみ 2きれ 480円', '1皿 980円'][i], w / 2, 58, i ? 27 : 19, '#22283a', w - 24, { te: true }); } else { T(g, ['冷 蔵', '冷 凍'][i - 2], w / 2, 32, 30, c, w - 24); T(g, ['切り身・貝', 'ほたて・えび・いか'][i - 2], w / 2, 64, 19, '#22283a', w - 24); } });
  }
  function uoasaNuku(f, nm, u, y, v, p, h, o) {
    if (nm !== 'mise') return false;
    if (f === 'men') return y < 1 && u < 1.5 && typeof o.t === 'string' && o.t.indexOf('fuda:') === 0;
    if (y > 0.65 && y < 1.2 && u > 0.3 && u < 1.5 && v > 4.36 && v < 5.4) return true;
    if (Math.abs(u - 4.71) < 0.02 && Math.abs(v - 3.01) < 0.02) return true;
    if (u > 6.25 && u < 6.8 && v < 0.35 && f === 'box' && y < 1.5) return true;
    return u > 6.9 && v > 7.1 && y > 1.1;
  }
  function uoasaTasu(q) {
    var M = q.M, R = q.R, n, i; q.heya(1, 'mise'); var SW = 2 + 0;
    var KS = ['aji', 'iwashi', 'saba', 'tai', 'katsuo', 'ika', 'ebi', 'aji', 'iwashi', 'tai', 'saba', 'katsuo', 'ika', 'aji'];
    [[0.3, 0.9, 0.62], [0.9, 1.5, 0.82]].forEach(function (d, di) {
      var y = d[2] + 0.07;
      for (n = 0; n < 11; n++) {
        q.men(d[0] - 0.016, d[2] + 0.045, 0.72 + n * 0.355, 0.2, 0.1, 'mae', 'uo_ne', NEI[KS[(n + di * 4) % 14]], { rz: q.yr(0.03) });
        if (n % 2) ['minami', 'kita'].forEach(function (mk, s) { q.men((d[0] + d[1]) / 2, y + 0.03, 0.72 + n * 0.355 + 0.178 + (s ? 0.003 : -0.003), 0.52, 0.075, mk, 'uo_baran'); });
      }
      for (n = 0; n < 34; n++) { var s = 0.022 + R() * 0.026, u = d[0] + 0.05 + R() * 0.48, v = 0.6 + R() * 4.8; q.b(u, u + s, y - 0.008, y + s * 0.7, v, v + s * 1.1, n % 3 ? '#f8fdfe' : '#d6ebf2', { nashi: 'b', ryd: R() * 90, sita: 0.2 }); }
      [di ? [3, 10] : [0, 7], di ? [4, 6] : [1, 8], di ? [5, 11] : [2, 9]].forEach(function (z, j) {
        var v = 4.6 + j * 0.325, u = (d[0] + d[1]) / 2; q.t(u, y - 0.01, v, 0.12, 0.05, '#c49a5a', { r2: 0.152, n: 12, nashiUe: true }); q.t(u, y + 0.036, v, 0.158, 0.012, '#a87c42', { n: 12 });
        q.m(u, y + 0.03, v, 0.14, 0.06, 0.14, '#ffffff', { t: 'shiro', n: 9 }); q.men(u, y + 0.0935, v, 0.2, 0.2, 'ue', 'uo_kai', z[0], { rz: PI / 2 });
        for (n = 0; n < 8; n++) { var a = n * 0.785, r = 0.105, cc = [['#8a7a66', '#b8a488'], ['#d8c8a8', '#b89a70'], ['#5a5a48', '#7a7458'], ['#e8d8c8', '#d8a890'], ['#f08a4a', '#e0683a'], ['#b8504a', '#d87a6a']][z[0]][n % 2]; q.m(u + Math.cos(a) * r, y + 0.07, v + Math.sin(a) * r, 0.034, 0.02, 0.042, cc, { n: 5, ry: a, rz: 0.3 }); }
        q.men(d[0] - 0.016, d[2] + 0.045, v, 0.2, 0.1, 'mae', 'uo_ne', z[1], { rz: q.yr(0.03) });
      });
    });
    q.men(0.292, 0.33, 3.0, 4.8, 0.3, 'mae', 'uo_maku', null, { ts: [2.4, 0.3] });
    q.b(1.53, 1.545, 0.7, 0.715, 0.8, 5.2, '#9aa2a6'); [0.8, 2.25, 3.75, 5.2].forEach(function (v) { q.b(1.5, 1.545, 0.7, 0.715, v - 0.008, v + 0.008, '#9aa2a6'); });
    [[1.1, '#f4f6f4', '#3f7fae'], [1.42, '#f4f6f4', '#c8504a'], [4.2, '#cfe4ea', '#ffffff']].forEach(function (p) { q.b(1.546, 1.556, 0.42, 0.72, p[0] - 0.13, p[0] + 0.13, p[1]); q.b(1.5565, 1.558, 0.47, 0.5, p[0] - 0.13, p[0] + 0.13, p[2]); });
    q.b(1.5, 1.66, 0.4, 0.62, 2.65, 3.15, '#c9b08a'); [2.72, 2.84, 2.96, 3.08].forEach(function (v, j) { q.b(1.52, 1.645, 0.6, 0.7 + (j % 2) * 0.03, v - 0.045, v + 0.045, ['#f7f4ea', '#e8dcc0', '#dfe8ec', '#f7f4ea'][j]); }); q.men(1.663, 0.51, 2.9, 0.34, 0.13, 'oku', SN.fuda(q.A, 'ふくろ', { w: 112, h: 44, iro: '#1f4f8a' }));
    [1.3, 3.0, 4.7].forEach(function (v) { SN.denkyu(M, q.k, 0.9, v, 2.7, 1.92, 0, { kasa: '#2f5f7a' }); }); M.lamp(0.9, 1.75, 3.0, '#ffe6b8', 3.0, 0.5, 'mise', 1);
    var w = 7.436; [[0.09, 2.56], [4.44, 7.19]].forEach(function (p) { q.men(w, 0.68, (p[0] + p[1]) / 2, p[1] - p[0], 1.2, 'mae', 'tile_shiro', null, { ts: 0.6 }); q.b(w - 0.012, w, 1.28, 1.32, p[0], p[1], '#3f7fae', { sita: 0 }); });
    q.men(w - 0.012, 1.94, 1.32, 2.2, 1.18, 'mae', 'uo_tairyo'); q.b(w - 0.03, w - 0.008, 2.52, 2.545, 0.14, 2.5, '#8a6440'); [0.3, 1.32, 2.34].forEach(function (v) { q.b(w - 0.032, w - 0.006, 2.5, 2.6, v - 0.008, v + 0.008, '#c8a060'); });
    for (i = 0; i < 11; i++) { var tv = 2.72 + i * 0.205; q.men(w - 0.003 - (i % 2) * 0.002, 2.28, tv, 0.145, 0.556, 'mae', 'uo_tan', i, { rz: q.yr(0.02) }); q.t(w - 0.008, 2.53, tv, 0.008, 0.006, '#c8302a', { n: 5 }); }
    q.b(w - 0.028, w, 1.42, 1.9, 4.52, 5.24, '#5a3a28'); q.men(w - 0.031, 1.66, 4.88, 0.66, 0.4, 'mae', 'uo_gyotaku');
    q.men(w - 0.004, 1.72, 5.95, 0.92, 0.633, 'mae', 'uo_chuumon'); q.b(w - 0.05, w, 1.385, 1.4, 5.55, 6.35, '#b8c0c4'); ['#c0302a', '#1f4f9a', '#2a2a30'].forEach(function (c, j) { q.b(w - 0.04, w - 0.022, 1.4, 1.415, 5.62 + j * 0.13, 5.72 + j * 0.13, c); });
    q.men(7.05, 1.62, 7.193, 0.36, 0.5, 'minami', 'uo_shio');
    var c0 = 0.74, c1 = 2.46, u0 = 6.84, u1 = 7.4;
    q.b(u0, u1, 0.06, 0.52, c0, c1, '#f0f3f3', { sita: 0.2, kado: 0.008 }); q.b(u0 + 0.05, u1, 0, 0.06, c0 + 0.03, c1 - 0.03, '#5a6066', { sita: 0 }); q.b(u0 - 0.006, u0, 0.42, 0.5, c0 + 0.01, c1 - 0.01, '#3f7fae', { sita: 0 }); q.men(u0 - 0.008, 0.25, 1.6, 0.62, 0.244, 'mae', 'uo_fuda', 1); q.kage(u0 - 0.12, u1, c0 - 0.1, c1 + 0.1, 0.3);
    q.b(u1 - 0.02, u1, 0.52, 1.24, c0, c1, '#e9f1f4', { sita: 0.05 }); [[c0, c0 + 0.02], [c1 - 0.02, c1]].forEach(function (p) { q.b(u0 + 0.01, u1, 0.52, 1.24, p[0], p[1], '#dfe6e8', { sita: 0.05 }); }); q.b(u0 + 0.1, u1, 1.22, 1.27, c0, c1, '#c8ced2', { kado: 0.006 }); q.b(u0 + 0.13, u0 + 0.17, 1.195, 1.22, c0 + 0.05, c1 - 0.05, '#f6fbff', { e: SW, sita: 0 });
    [[0.56, 6.9, 0.27, 0], [0.86, 7.12, 0.25, 5]].forEach(function (p) {
      q.b(p[1] - 0.02, p[1] + p[2] + 0.02, p[0] - 0.02, p[0], c0 + 0.02, c1 - 0.02, '#cfd8dc', { sita: 0.05 }); for (i = 0; i < 5; i++) { var v = c0 + 0.19 + i * 0.335; q.b(p[1], p[1] + p[2], p[0], p[0] + 0.03, v - 0.15, v + 0.15, '#ffffff', { nashi: 'b' }); q.men(p[1] + p[2] / 2, p[0] + 0.07, v, 0.3, p[2] * 1.03, 'mae', 'uo_pack', p[3] + i, { rx: -1.28 }); }
      for (i = 0; i < 26; i++) { var z = c0 + 0.05 + R() * 1.6, s = 0.018 + R() * 0.014; q.b(p[1] - 0.012, p[1] - 0.012 + s, p[0], p[0] + s * 0.8, z, z + s, i % 2 ? '#f8fdfe' : '#d6ebf2', { nashi: 'b' }); }
    });
    q.men(u0 + 0.05, 0.875, 1.6, c1 - c0 - 0.03, 0.72, 'mae', 'garasu', null, { rx: -0.13, mat: 'tr', a: 0.16 });
    q.b(6.92, 7.42, 0, 0.05, 4.54, 5.22, '#b98d5f'); q.kage(6.86, 7.42, 4.5, 5.28, 0.3);
    for (i = 0; i < 4; i++) { var o0 = q.yr(0.02); q.b(6.95 + o0, 7.4, 0.05 + i * 0.19, 0.225 + i * 0.19, 4.57 + o0, 5.19 + o0, '#f7f9f9', { kado: 0.012 }); q.b(6.94 + o0, 7.41, 0.2 + i * 0.19, 0.237 + i * 0.19, 4.56 + o0, 5.2 + o0, '#ffffff', { kado: 0.008 }); q.men(6.9475 + o0, 0.125 + i * 0.19, 4.88 + o0, 0.4, 0.145, 'mae', 'uo_hako', i); }
    [[0.348, 0.12, 'mae', 0], [2.263, 5.75, 'oku', 2], [1.617, 5.75, 'mae', 1]].forEach(function (p) { for (i = 0; i < 3; i++) if (p[1] > 1) q.men(p[0], i * 0.17 + 0.08, p[1], 0.3, 0.12, p[2], 'uo_hako', (p[3] + i) % 4); });
    [[4.875, 0], [5.625, 2]].forEach(function (p) { q.men(4.303, 0.31, p[0], 0.46, 0.15, 'oku', 'uo_hako', p[1]); q.men(3.697, 0.31, p[0], 0.46, 0.15, 'mae', 'uo_hako', p[1]); });
    [1.82, 2.6].forEach(function (u) { q.b(u + 0.02, u + 0.74, 0.932, 0.95, 0.14, 0.7, '#dfe8ec', { kado: 0.005 }); q.b(u + 0.32, u + 0.44, 0.95, 0.968, 0.62, 0.66, '#8a9298'); }); q.men(2.2, 0.55, 0.753, 0.56, 0.22, 'kita', 'uo_fuda', 3); q.b(1.82, 3.38, 0.1, 0.13, 0.75, 0.756, '#c0c8cc');
    q.b(3.62, 4.38, 0.94, 0.955, 0.75, 0.756, '#7a8288'); [1.0, 0.56].forEach(function (y) { q.b(3.68, 3.71, y, y + 0.3, 0.76, 0.79, '#eef1f2', { kado: 0.006 }); }); q.men(4.06, 1.52, 0.754, 0.44, 0.173, 'kita', 'uo_fuda', 2); q.b(3.62, 4.38, 0.02, 0.1, 0.75, 0.755, '#5a6066');
    q.b(5.192, 5.2, 0.1, 1.73, 0.72, 0.726, '#a8adb0'); q.b(4.62, 5.78, 0.52, 0.53, 0.72, 0.726, '#a8adb0'); q.b(5.24, 5.28, 0.8, 1.5, 0.72, 0.76, '#8a8e92'); q.men(4.88, 1.42, 0.725, 0.44, 0.173, 'kita', 'uo_fuda', 2); q.men(5.52, 1.3, 0.725, 0.22, 0.3, 'kita', 'uo_shio'); q.b(5.49, 5.55, 1.44, 1.465, 0.725, 0.735, '#c8302a');
    q.b(2.02, 2.36, 0.968, 1.02, 0.28, 0.58, '#3f7a6a', { kado: 0.008 }); q.b(2.05, 2.33, 1.02, 1.24, 0.3, 0.5, '#4a8a78', { kado: 0.01 }); q.men(2.19, 1.13, 0.503, 0.25, 0.19, 'kita', 'uo_hakari'); q.t(2.19, 1.24, 0.4, 0.02, 0.04, '#b8bec4', { n: 6 }); q.t(2.19, 1.28, 0.4, 0.1, 0.03, '#d8dde0', { r2: 0.17, n: 14, ct: '#c0c8cc' });
    for (i = 0; i < 3; i++) q.t(3.0, 0.968 + i * 0.03, 0.42, 0.14, 0.05, i % 2 ? '#c49a5a' : '#b98a4a', { r2: 0.185, n: 12, ct: '#8f6a38' });
    q.b(6.16, 6.74, 0.0, 0.04, 0.1, 0.4, '#b98d5f'); [[6.24, '#f2c230'], [6.36, '#f2c230'], [6.54, '#f4f6f6'], [6.66, '#f4f6f6']].forEach(function (p) { q.t(p[0], 0.06, 0.2, 0.046, 0.3, p[1], { r2: 0.056, n: 9, ct: '#4a4a44' }); q.m(p[0], 0.085, 0.27, 0.047, 0.048, 0.095, p[1], { n: 8 }); q.b(p[0] - 0.044, p[0] + 0.044, 0.04, 0.062, 0.16, 0.355, '#5a5040'); });
    q.b(6.06, 6.82, 1.56, 1.585, 0.09, 0.12, '#8a8e92'); q.men(6.26, 1.18, 0.127, 0.42, 0.78, 'kita', 'uo_maekake'); q.men(6.62, 1.18, 0.133, 0.42, 0.78, 'kita', 'uo_maekake', null, { rz: 0.03 });
    q.men(1.3, 0.6, 0.215, 0.36, 0.36, 'kita', 'uo_reel'); var H = [[1.45, 0.5, 0.2], [1.52, 0.2, 0.24], [1.62, 0.02, 0.5], [1.72, 0.02, 0.95], [1.98, 0.02, 1.35], [2.42, 0.02, 1.5], [2.86, 0.02, 1.38], [3.12, 0.02, 1.52]]; for (i = 0; i + 1 < H.length; i++) q.bou(H[i], H[i + 1], 0.013, '#3f9a55', 6); q.bou(H[7], [3.24, 0.02, 1.6], 0.018, '#c8a24a', 6);
    q.men(4.45, 0.0075, 2.06, 4.7, 0.2, 'ue', 'uo_mizo', null, { ts: 0.2 }); q.men(1.68, 0.0072, 3.0, 0.2, 5.0, 'ue', 'uo_mizo', null, { ts: 0.2 });
    q.b(3.72, 4.0, 0.88, 0.9, 4.5, 4.86, '#dfe5e8', { kado: 0.004 }); for (i = 0; i < 6; i++) q.b(3.75 + (i % 2) * 0.12, 3.85 + (i % 2) * 0.12, 0.9, 0.922, 4.53 + ((i / 2) | 0) * 0.105, 4.61 + ((i / 2) | 0) * 0.105, i % 3 ? '#e89a88' : '#d87a6c', { ryd: q.yr(8) });
    q.b(4.12, 4.3, 0.88, 0.905, 4.52, 4.78, '#f4f6f4', { ryd: 6 }); q.b(4.12, 4.3, 0.892, 0.907, 4.6, 4.63, '#3f7fae', { ryd: 6 });
    q.t(3.95, 0.98, 6.57, 0.13, 0.015, '#d8dde0', { r2: 0.15, n: 12 }); [5.12, 5.24].forEach(function (v, j) { q.b(4.12, 4.128, 0.921, 0.926, v, v + 0.05, '#dfe5e8'); q.b(4.08 + j * 0.05, 4.11 + j * 0.05, 0.921, 0.925, v + 0.3, v + 0.5, '#e2e7ea'); });
    q.b(3.99, 4.01, 2.28, 2.3, 4.5, 6.6, '#c8a878'); [4.55, 6.55].forEach(function (v) { q.b(3.996, 4.004, 2.3, 2.7, v - 0.004, v + 0.004, '#9a968c', { nashi: 'tb' }); });
    for (i = 0; i < 6; i++) ['mae', 'oku'].forEach(function (mk, s) { q.men(4.0 + (s ? 0.012 : -0.012), 2.12, 4.8 + i * 0.3, 0.23, 0.31, mk, 'uo_himono', null, { rz: (s ? -1 : 1) * (i % 3 - 1) * 0.04 }); });
    for (i = 0; i < 6; i++) q.b(4.5 + i * 0.09, 4.565 + i * 0.09, 0.012, 0.032, 4.55, 5.95, '#5a9aa8'); [4.7, 5.25, 5.8].forEach(function (v) { q.b(4.5, 5.015, 0, 0.012, v - 0.03, v + 0.03, '#4a8290'); });
    q.tsuri(2.6, 2.22, 1.75, 0.86, 0.338, 'u', 'uo_fuda', 0, 2.7, '#8a6440'); q.tsuri(2.6, 2.22, 5.35, 0.86, 0.338, 'u', 'uo_fuda', 1, 2.7, '#8a6440');
    [[5.42, 0.98, 6.74, 0.075, '#9fb4c0', '#5f7f94'], [5.68, 0.92, 6.62, 0.08, '#e89a94', '#d0403a'], [5.6, 1.05, 6.95, 0.07, '#9fb4c0', '#5f7f94'], [5.38, 0.86, 6.98, 0.065, '#c8d4d8', '#2f5a6a']].forEach(function (p, j) { var s = j % 2 ? -1 : 1; q.m(p[0], p[1], p[2], p[3], p[3] * 0.42, p[3] * 0.24, p[4], { n: 8 }); q.m(p[0], p[1] + p[3] * 0.16, p[2], p[3] * 0.9, p[3] * 0.3, p[3] * 0.18, p[5], { n: 7 }); q.m(p[0] + s * p[3] * 1.12, p[1], p[2], p[3] * 0.22, p[3] * 0.42, 0.006, p[5], { n: 5 }); q.m(p[0] - s * p[3] * 0.66, p[1] + 0.006, p[2] - p[3] * 0.2, 0.007, 0.007, 0.005, '#16161c', { n: 4 }); });
    for (i = 0; i < 5; i++) q.bou([5.32 + i * 0.13, 0.72, 7.05], [5.35 + i * 0.12, 0.9 + (i % 3) * 0.05, 7.02], 0.012, i % 2 ? '#3f8a5a' : '#5aa06a', 4);
    q.men(5.6, 0.42, 6.493, 0.5, 0.2, 'minami', SN.fuda(q.A, 'いけす', { w: 128, h: 52, iro: '#1f4f8a' })); [[5.21, 6.51], [5.99, 6.51]].forEach(function (p) { q.b(p[0] - 0.012, p[0] + 0.012, 0.7, 1.21, p[1] - 0.012, p[1] + 0.012, '#8a9298'); }); q.b(5.19, 6.01, 1.2, 1.225, 6.49, 6.53, '#8a9298');
  }
  tsutsumu('shoutengai_dagashi', dagashiE, dagashiNuku, dagashiTasu);
  tsutsumu('shoutengai_uoasa', uoasaE, uoasaNuku, uoasaTasu);
})();
