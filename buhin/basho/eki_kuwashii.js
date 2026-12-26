(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ && HZ.buhin, T = HZ && HZ.hina; if (!BU || !T) return;
  var PI = Math.PI, EK = HZ.ekiKuwashii = { rect: {}, tex: null, E: {} };
  var FG = '"Hiragino Sans","Hiragino Kaku Gothic ProN",sans-serif', FR = '"Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif';
  var KON = '#24405a', KAMI = '#fbf8ef', SUMI = '#1d2a36', AKA = '#c0392b', AOM = '#2f8a8c', KI = '#e3b83a';
  var K8 = { kind: 8 };
  function SP() { return !!(HZ.hinshitsu && HZ.hinshitsu.namae === 'sp'); }
  function ita(n, w, h, d) { EK.E[n] = { w: w, h: h, d: d }; }
  function nuri(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
  function ji(g, s, x, y, px, c, max, al, wt, f) { g.font = (wt || 700) + ' ' + px + 'px ' + (f || FG); var w = g.measureText(s).width; if (max && w > max) { px *= max / w; g.font = (wt || 700) + ' ' + px + 'px ' + (f || FG); } g.fillStyle = c; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function maru(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill(); }
  function kado(g, x, y, w, h, r, c) { g.fillStyle = c; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); }
  function mei() { return HZ.sekkei.moji(HZ.S, 'moji:machi_mei') || ''; }
  ita('ten', 1920, 240, function (g, w, h) { nuri(g, KI, 0, 0, w, h); for (var i = 0; i < 40; i++) for (var j = 0; j < 5; j++) { maru(g, 24 + i * 48 + 3, 24 + j * 48 + 4, 16, '#b8901f'); maru(g, 24 + i * 48, 24 + j * 48, 14.5, '#f6d668'); } for (var k = 0; k <= 8; k++) nuri(g, '#b8901f', k * 240 - 2, 0, 4, h); });
  function jikoku(n, ttl, sub, seed) {
    ita(n, 420, 600, function (g, w, h) {
      var R = HZ.naka && HZ.naka.rand ? HZ.naka.rand(seed) : function () { return 0.5; }; nuri(g, KAMI, 0, 0, w, h); nuri(g, KON, 0, 0, w, 74); ji(g, '時刻表  ' + ttl, w / 2, 39, 36, '#ffffff', w - 20); ji(g, sub, w / 2, 98, 26, KON);
      for (var hr = 6; hr <= 22; hr++) { var y = 132 + (hr - 6) * 27; if (hr % 2) nuri(g, '#e9eef0', 8, y - 13, w - 16, 27); ji(g, String(hr), 48, y, 23, KON); var c = (hr >= 7 && hr <= 8) || (hr >= 17 && hr <= 18) ? 3 : 2; for (var k = 0; k < c; k++) ji(g, ('0' + Math.floor((k + R() * 0.8) * 60 / c)).slice(-2), 130 + k * 84, y, 23, SUMI, 0, 'center', 600); }
      nuri(g, KON, 84, 116, 2.5, h - 128);
    });
  }
  jikoku('jikoku1', '1番のりば', 'みなと町 方面', 51); jikoku('jikoku2', '2番のりば', 'うみの台 方面', 52);
  ita('uchigawa', 900, 170, function (g, w, h) { g.clearRect(0, 0, w, h); kado(g, 4, 4, w - 8, h - 8, 26, '#f6f3e6'); kado(g, 14, 14, w - 28, h - 28, 20, '#4a5a66'); ji(g, '黄色い線の 内がわで お待ちください', w / 2, h / 2 + 3, 50, '#ffffff', w - 70); });
  ita('narabi', 480, 300, function (g, w, h) { g.clearRect(0, 0, w, h); [[20, '#4f7f9c'], [260, '#4f7f9c']].forEach(function (q) { kado(g, q[0], 70, 200, 224, 14, q[1]); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(q[0] + 100, 84); g.lineTo(q[0] + 150, 142); g.lineTo(q[0] + 118, 142); g.lineTo(q[0] + 118, 184); g.lineTo(q[0] + 82, 184); g.lineTo(q[0] + 82, 142); g.lineTo(q[0] + 50, 142); g.closePath(); g.fill(); [70, 130].forEach(function (x) { g.beginPath(); g.ellipse(q[0] + x, 236, 17, 36, 0, 0, PI * 2); g.fill(); }); }); kado(g, 90, 4, 300, 56, 14, KI); ji(g, 'ドアの ところ', w / 2, 33, 36, SUMI, 270); });
  function tsuri(n, s, t, bg) { ita(n, 720, 150, function (g, w, h) { nuri(g, bg || KON, 0, 0, w, h); nuri(g, bg ? KON : KI, 0, h - 12, w, 12); ji(g, s, w / 2, t ? 56 : 70, 62, bg ? SUMI : '#ffffff', w - 50); if (t) ji(g, t, w / 2, 112, 28, bg ? SUMI : '#dfe8ee', w - 50, 'center', 500); }); }
  tsuri('tsuri_deguchi', '↑ 出口 ・ 改札口', '', KI); tsuri('tsuri_hashi', '↑ 橋を わたって 2番のりばへ', 'うみの台 方面'); tsuri('tsuri_higashi', '← 出口 ・ 改札口', '橋を わたって 1番のりばの ほうへ', KI);
  ita('hashira', 120, 560, function (g, w, h) { nuri(g, KON, 0, 0, w, h); nuri(g, AOM, 0, h - 40, w, 40); var s = mei(), fs = Math.min(84, (h - 90) / s.length); for (var i = 0; i < s.length; i++) ji(g, s[i], w / 2, 30 + fs * (i + 0.6), fs * 0.9, '#ffffff'); });
  function poster(n, bg, d, a, b, fc) { ita(n, 300, 420, function (g, w, h) { nuri(g, bg, 0, 0, w, h); d(g, w, h); ji(g, a, w / 2, 44, 34, fc, w - 24, 'center', 800); ji(g, b, w / 2, h - 28, 21, fc, w - 24, 'center', 600); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12); }); }
  function nami(g, y, w, c) { g.fillStyle = c; g.beginPath(); g.moveTo(0, 420); for (var x = 0; x <= w; x += 10) g.lineTo(x, y + Math.sin(x / 22) * 5); g.lineTo(w, 420); g.closePath(); g.fill(); }
  poster('pos1', '#bfe3ea', function (g, w) { maru(g, 220, 120, 26, '#fff4c0'); nami(g, 210, w, '#5fb0c0'); nami(g, 270, w, '#3f94aa'); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(80, 232); g.lineTo(130, 150); g.lineTo(130, 232); g.fill(); g.fillStyle = '#c0453a'; g.beginPath(); g.moveTo(70, 238); g.lineTo(190, 238); g.lineTo(172, 262); g.lineTo(88, 262); g.fill(); nami(g, 330, w, '#eadcb4'); }, 'きれいな 海を', 'ごみは 持ち帰りましょう', '#1f4f5f');
  poster('pos2', '#f4b98a', function (g, w) { nuri(g, '#f7cf9a', 0, 150, w, 60); maru(g, 150, 208, 48, '#fff0c0'); nami(g, 214, w, '#a06a80'); nami(g, 268, w, '#7a5676'); nuri(g, '#4a3f5c', 0, 318, w, 52); for (var i = 0; i < 9; i++) nuri(g, '#4a3f5c', 14 + i * 34, 292, 5, 30); nuri(g, '#4a3f5c', 0, 292, w, 5); }, '夕日の 見える駅', '夕方の 電車が おすすめです', '#5a2f3a');
  poster('pos3', '#f6efd6', function (g, w) { nuri(g, '#a9cfe0', 0, 80, w, 90); [[30, 130, '#d98a6a'], [96, 110, '#8fb08a'], [160, 140, '#d8b46a'], [226, 118, '#8a9fc0']].forEach(function (q) { nuri(g, '#fbf6ea', q[0], q[1] + 28, 52, 120); g.fillStyle = q[2]; g.beginPath(); g.moveTo(q[0] - 8, q[1] + 30); g.lineTo(q[0] + 26, q[1]); g.lineTo(q[0] + 60, q[1] + 30); g.fill(); nuri(g, '#7a93a8', q[0] + 12, q[1] + 52, 12, 16); nuri(g, '#7a93a8', q[0] + 30, q[1] + 52, 12, 16); }); nuri(g, '#cdb98a', 0, 268, w, 90); for (var i = 0; i < 6; i++) nuri(g, '#b29c6c', 40 + i * 14, 348 - i * 14, 150 - i * 10, 5); }, '坂の町を 歩こう', '駅から 石段まで のんびり 十分', '#5a4326');
  poster('pos4', '#fff6dc', function (g, w) { kado(g, 80, 130, 90, 84, 12, '#5f86a8'); g.strokeStyle = '#5f86a8'; g.lineWidth = 9; g.beginPath(); g.arc(125, 130, 24, PI, 0); g.stroke(); g.strokeStyle = '#c0635a'; g.lineWidth = 12; g.beginPath(); g.moveTo(206, 120); g.lineTo(206, 220); g.arc(196, 220, 10, 0, PI); g.stroke(); g.fillStyle = '#c0635a'; g.beginPath(); g.moveTo(206, 106); g.lineTo(224, 196); g.lineTo(188, 196); g.fill(); maru(g, 120, 280, 26, '#d8ad4a'); nuri(g, '#d8ad4a', 78, 280, 84, 12); }, 'お忘れもの', 'ありませんか  もういちど 見てね', '#8a4a2a');
  ita('hijou', 240, 330, function (g, w, h) { nuri(g, KI, 0, 0, w, h); nuri(g, AKA, 0, 0, w, 78); ji(g, '非常ボタン', w / 2, 41, 42, '#ffffff', w - 20); maru(g, w / 2, 168, 62, '#f8f4ea'); maru(g, w / 2, 168, 48, '#d23a2c'); maru(g, w / 2 - 12, 152, 12, '#ef8a7c'); ji(g, 'あぶない ときに', w / 2, 266, 27, SUMI, w - 20); ji(g, '押してください', w / 2, 300, 27, SUMI, w - 20); });
  ita('shouka', 150, 330, function (g, w, h) { nuri(g, '#c8352a', 0, 0, w, h); ['消', '火', '器'].forEach(function (s, i) { ji(g, s, w / 2, 62 + i * 100, 86, '#ffffff'); }); });
  ita('souji', 260, 90, function (g, w, h) { nuri(g, KAMI, 0, 0, w, h); ji(g, 'そうじ道具', w / 2, h / 2 + 2, 42, SUMI, w - 20); });
  ita('hanadan', 360, 100, function (g, w, h) { nuri(g, '#c9a56e', 0, 0, w, h); ji(g, '駅の 花だん', w / 2, h / 2 + 2, 46, '#4a3220', w - 24, 'center', 700, FR); });
  ita('rosen', 1100, 230, function (g, w, h) {
    nuri(g, KAMI, 0, 0, w, h); nuri(g, KON, 0, 0, w, 44); ji(g, '路 線 図', w / 2, 24, 28, '#ffffff'); g.strokeStyle = AOM; g.lineWidth = 14; g.beginPath(); g.moveTo(80, 134); g.lineTo(w - 80, 134); g.stroke();
    ['みさき', 'みなと町', 'ひかり坂', 'うみの台', 'しおかぜ', 'あおば'].forEach(function (s, i) { var x = 80 + i * (w - 160) / 5, k = i === 2; maru(g, x, 134, k ? 22 : 16, AOM); maru(g, x, 134, k ? 15 : 10, k ? AKA : '#ffffff'); ji(g, s, x, 88, k ? 34 : 30, k ? AKA : SUMI); if (k) ji(g, 'いまいる駅', x, 184, 24, AKA); });
  });
  ita('jihan', 640, 560, function (g, w, h) {
    nuri(g, '#f2f6f8', 0, 0, w, h); var C = ['#4f9ac0', '#d8674a', '#5fa56a', '#e0b84a', '#8a6f9f', '#e8e2d2', '#7a5a42', '#3f7f8a', '#e0929a'];
    for (var r = 0; r < 3; r++) for (var i = 0; i < 8; i++) {
      var x = 14 + i * 77, y = 14 + r * 182, c = C[(i * 2 + r * 5) % 9], bin = (r < 2 && (i + r) % 3 !== 1), hot = r === 2 && i > 3;
      if (bin) { kado(g, x + 17, y + 34, 34, 88, 9, c); nuri(g, c, x + 25, y + 16, 18, 24); nuri(g, '#ffffff', x + 24, y + 8, 20, 11); nuri(g, '#ffffff', x + 17, y + 62, 34, 30); maru(g, x + 34, y + 77, 8, c); } else { kado(g, x + 13, y + 44, 42, 78, 8, c); nuri(g, '#d5dadc', x + 16, y + 40, 36, 7); nuri(g, '#ffffff', x + 13, y + 72, 42, 24); g.fillStyle = c; g.fillRect(x + 20, y + 79, 28, 9); }
      nuri(g, '#c5ccd0', x, y + 124, 70, 5); nuri(g, hot ? '#d2452f' : '#2f78b8', x + 2, y + 130, 66, 20); ji(g, hot ? 'あたたかい' : 'つめたい', x + 35, y + 141, 13, '#ffffff', 60); nuri(g, '#ffffff', x + 2, y + 151, 66, 21); ji(g, ['130円', '120円', '150円'][(i + r) % 3], x + 26, y + 162, 14, SUMI); maru(g, x + 57, y + 162, 7, '#5fbf7f');
    }
  });
  ita('jihan_p', 180, 300, function (g, w, h) { nuri(g, '#d3d9dc', 0, 0, w, h); nuri(g, '#2f3a44', 22, 18, w - 44, 40); ji(g, 'いらっしゃいませ', w / 2, 39, 18, '#8fe0a8', w - 56); ji(g, 'お札', 50, 84, 20, SUMI); nuri(g, '#8a969c', 22, 98, 62, 46); nuri(g, '#2f3a44', 30, 118, 46, 7); ji(g, '小銭', 132, 84, 20, SUMI); nuri(g, '#8a969c', 104, 98, 56, 46); nuri(g, '#2f3a44', 128, 106, 7, 28); kado(g, 104, 160, 56, 26, 8, AKA); ji(g, '返却', 132, 174, 18, '#ffffff'); nuri(g, '#8a969c', 40, 214, 100, 66); nuri(g, '#2f3a44', 48, 224, 84, 46); });
  function make() {
    if (EK.tex) return;
    var z = SP() ? 0.5 : 1, W = 2048 * z, P = 4, x = 0, y = 0, rh = 0, L = Object.keys(EK.E).map(function (k) { var e = EK.E[k]; return { k: k, e: e, w: Math.round(e.w * z), h: Math.round(e.h * z) }; });
    L.sort(function (a, b) { return b.h - a.h || b.w - a.w; });
    L.forEach(function (q) { if (x + q.w + P * 2 > W) { x = 0; y += rh; rh = 0; } q.x = x + P; q.y = y + P; x += q.w + P * 2; rh = Math.max(rh, q.h + P * 2); });
    var H = Math.ceil((y + rh) / 64) * 64, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var g = cv.getContext('2d');
    L.forEach(function (q) { g.save(); g.translate(q.x, q.y); g.beginPath(); g.rect(0, 0, q.w, q.h); g.clip(); g.scale(z, z); q.e.d(g, q.e.w, q.e.h); g.restore(); EK.rect[q.k] = { r: [q.x / W, 1 - (q.y + q.h) / H, q.w / W, q.h / H], t: q.e.w / q.e.h }; });
    var t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = SP() ? 4 : 8; EK.tex = t; EK.ookisa = [W, H];
  }
  function mats() { var M = BU.mats; if (!M || M.ekiji || !EK.tex) return; M.ekiji = HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true, map: EK.tex, alphaTest: 0.35 })); }
  var mm0 = BU.makeMoji; BU.makeMoji = function () { var r = mm0.apply(this, arguments); make(); mats(); return r; };
  function hari(ctx, W, id, x, y, z, w, rot, o) {
    var q = EK.rect[id]; if (!q) return; mats(); o = o || {};
    var h = w / q.t, m = W.mat(x, y, z, 1, 1, 1, o.yuka ? (rot || 0) + PI : rot || 0), n = o.nagasa || 1, r = q.r; if (n < 1) r = [r[0], r[1], r[2] * n, r[3]];
    if (o.yuka) m.multiply(new THREE.Matrix4().makeRotationX(-PI / 2)); m.multiply(new THREE.Matrix4().makeScale(w * n, h, 1));
    ctx.K.add(T.plane, m, HZ.col('#ffffff'), { mat: 'ekiji', kind: 8, uvRect: r, kumi: o.kumi == null ? 7 : o.kumi, tane: 0 });
    if (o.ura) hari(ctx, W, o.ura, x, y, z - 0.05, w, PI, { kumi: o.kumi });
  }
  function hana(W, x, y, z, L, R, iro) {
    W.box(x, y, z, L, 0.26, 0.28, '#b98a62', K8); W.box(x, y + 0.2, z, L + 0.04, 0.06, 0.32, '#a87850', K8); W.box(x, y + 0.255, z, L - 0.06, 0.02, 0.22, '#6b5240', K8);
    var n = Math.round(L / 0.17); for (var i = 0; i < n; i++) { var px = x - L / 2 + (i + 0.5) * L / n + (R() - 0.5) * 0.04, h = 0.1 + R() * 0.08, pz = z + (R() - 0.5) * 0.1; W.geo(T.ball0, px, y + 0.27, pz, 0.17, 0.16, 0.19, ['#5a9a5f', '#4b8a55', '#6aa868'][i % 3], K8); W.geo(T.ball0, px + (R() - 0.5) * 0.05, y + 0.34 + h * 0.5, pz + 0.03, 0.09, 0.07, 0.09, iro[i % iro.length], K8); }
  }
  var HANA = [['#f0c84a', '#f4f0e6', '#e08aa0'], ['#8f7ab8', '#f4f0e6', '#c8b4e0'], ['#e0705a', '#f4d27a', '#f4f0e6']];
  function narabe(row) {
    var out = [], L = (HZ.S.basho.eki || {})['建物'] || [];
    L.forEach(function (H) { if (H['部品'] !== 'ホーム') return; var e = H['線路がわ'] === '東', s = e ? 1 : -1; out.push({ H: H, s: s, rot: e ? PI / 2 : -PI / 2, eg: e ? H.x[1] : H.x[0], bk: e ? H.x[0] : H.x[1], top: H['上面'], o: (row['ホーム'] || {})[H.id] || {} }); });
    return out;
  }
  BU.touroku('ホームの細かい物', {
    C: function () { },
    B: function (ctx, row) {
      narabe(row).forEach(function (Q) {
        var H = Q.H, s = Q.s, o = Q.o, R = BU.rnd({ id: 'kuwashii_' + H.id }), top = Q.top, no = H['番線'];
        function W(d, z) { return ctx.waku(Q.bk + s * d, top, z, Q.rot); }
        function E(d, z) { return ctx.waku(Q.eg - s * d, top, z, Q.rot); }
        var z0 = H.z[0] + 0.1, z1 = H.z[1] - 0.1, i;
        for (var z = z0; z < z1 - 0.05; z += 2.4) { var n = Math.min(1, (z1 - z) / 2.4); hari(ctx, E(0.95, z + 1.2 * n), 'ten', 0, 0.031, 0, 2.4, 0, { yuka: true, nagasa: n, kumi: 0 }); }
        var Ts = H['停止位置'];
        if (Ts) { var cl = (Ts[1] - Ts[0]) / 2; for (var c = 0; c < 2; c++) [1 / 6, 1 / 2, 5 / 6].forEach(function (f) { var dz = Ts[0] + c * cl + f * cl; hari(ctx, E(1.5, dz), 'narabi', 0, 0.012, 0, 0.94, 0, { yuka: true, kumi: 0 }); hari(ctx, E(1.4, dz + 3.1), 'uchigawa', 0, 0.012, 0, 1.75, 0, { yuka: true, kumi: 0 }); }); }
        if (H['時刻表'] != null) { var Wj = W(0.55, H['時刻表']); hari(ctx, Wj, 'jikoku' + no, 0, 1.45, 0.031, 0.69, 0); Wj.box(0, 1.95, 0.02, 0.8, 0.04, 0.14, '#7d8a93', K8); Wj.box(0, 0, -0.05, 0.26, 0.03, 0.26, '#7d8a93', K8); }
        (H['ベンチ'] || []).forEach(function (bz) { var Wb = W(0.4, bz); [-0.92, -0.46, 0, 0.46, 0.92].forEach(function (x, k) { if (k % 2) return; Wb.box(x, 0.45, 0.02, 0.035, 0.2, 0.035, '#5a666e', K8); Wb.box(x, 0.45, 0.18, 0.035, 0.2, 0.035, '#5a666e', K8); Wb.box(x, 0.64, 0.06, 0.05, 0.03, 0.34, '#a07a52', K8); }); });
        (H['駅名標'] || []).forEach(function (bz, k) { hana(E(1.9, bz), 0, 0, 0, 1.4, R, HANA[k % 3]); });
        (o['花'] || []).forEach(function (bz, k) { var Wh = W(0.36, bz); hana(Wh, 0, 0, 0, 1.1, R, HANA[(k + no) % 3]); Wh.box(0.42, 0.2, 0.16, 0.03, 0.3, 0.02, '#8a6440', K8); if (k % 2 === 0) hari(ctx, Wh, 'hanadan', 0.3, 0.46, 0.178, 0.34, 0, { kumi: 0 }); });
        (o['ポスター'] || []).forEach(function (q) { var Wp = W(0.16, q[0]); [-0.78, 0.78].forEach(function (x) { Wp.box(x, 0, 0, 0.06, 2.02, 0.06, '#7d8a93', K8); }); Wp.box(0, 0.92, 0, 1.6, 1.06, 0.04, '#5f6e76', K8); Wp.box(0, 1.98, 0.03, 1.7, 0.05, 0.16, '#7d8a93', K8); hari(ctx, Wp, q[1], -0.37, 1.45, 0.025, 0.68, 0); hari(ctx, Wp, q[2], 0.37, 1.45, 0.025, 0.68, 0); });
        var Rf = H['屋根'];
        if (Rf) {
          var sp = Rf['柱の間'] || 5, rh = 3.0, k2 = 0;
          for (var cz = Rf.z[0] + sp / 2; cz < Rf.z[1]; cz += sp, k2++) {
            var Wc = W(0.85, cz); hari(ctx, Wc, 'hashira', 0, 1.78, 0.104, 0.15, 0); [PI / 2, -PI / 2].forEach(function (r) { hari(ctx, Wc, 'hashira', Math.sin(r) * 0.104, 1.78, 0, 0.15, r); });
            Wc.box(0, 0.06, 0, 0.215, 0.5, 0.215, '#d8b03a', K8); Wc.box(0, 0.2, 0, 0.22, 0.09, 0.22, '#4a5661', K8); Wc.box(0, 0.4, 0, 0.22, 0.09, 0.22, '#4a5661', K8);
            if (k2 % 2) { Wc.box(0, 0.98, 0.13, 0.24, 0.34, 0.08, '#d8b03a', K8); hari(ctx, Wc, 'hijou', 0, 1.15, 0.173, 0.23, 0); } else { Wc.box(0, 2.42, 0.17, 0.24, 0.16, 0.16, '#d5dad8', K8); Wc.box(0, 2.44, 0.252, 0.18, 0.12, 0.004, '#8a969a', K8); }
          }
          var zm = (Rf.z[0] + Rf.z[1]) / 2, zl = Rf.z[1] - Rf.z[0], Wr = W(0, zm); [Rf.z[0] + 0.15, Rf.z[1] - 0.15].forEach(function (q) { var Wd = W(0.14, q); Wd.geo(T.cyl8, 0, 0, 0, 0.08, 2.92, 0.08, '#9aa0a2', K8); [0.6, 1.8].forEach(function (y) { Wd.box(0, y, 0, 0.12, 0.03, 0.12, '#7d8a93', K8); }); });
          Wr.box(0, rh - 0.27, 1.9, zl, 0.035, 0.035, '#8a969a', K8); Wr.box(0, rh - 0.27, 2.0, zl, 0.02, 0.02, '#6f7d80', K8);
        }
        (o['つり札'] || []).forEach(function (q) { var Wt = ctx.waku((H.x[0] + H.x[1]) / 2 + 0.25, top, q[0], 0), y = 2.36; Wt.box(0, y - 0.18, 0, 1.68, 0.38, 0.05, '#7d8a93', K8); hari(ctx, Wt, q[1], 0, y + 0.01, 0.027, 1.62, 0); hari(ctx, Wt, q[2], 0, y + 0.01, -0.027, 1.62, PI); [-0.6, 0.6].forEach(function (x) { Wt.box(x, y + 0.2, 0, 0.025, 0.42, 0.025, '#7d8a93', K8); }); });
        (o['立て札'] || []).forEach(function (q) { var Wt = W(0.3, q[0]); [-0.7, 0.7].forEach(function (x) { Wt.box(x, 0, 0, 0.06, 2.0, 0.06, '#7d8a93', K8); }); Wt.box(0, 1.6, 0, 1.5, 0.36, 0.05, '#7d8a93', K8); hari(ctx, Wt, q[1], 0, 1.78, 0.028, 1.44, 0); });
        if (o['そうじ'] != null) {
          var Wl = W(0.36, o['そうじ']); Wl.box(0, 0.05, 0, 0.6, 1.7, 0.42, '#9fb0ae', K8); Wl.box(0, 0, 0, 0.56, 0.05, 0.38, '#6f7d80', K8); Wl.box(0, 0.1, 0.212, 0.012, 1.6, 0.006, '#7d8e8c', K8); [-0.05, 0.05].forEach(function (x) { Wl.box(x, 0.85, 0.222, 0.025, 0.14, 0.02, '#6f7d80', K8); }); for (i = 0; i < 3; i++) [-0.15, 0.15].forEach(function (x) { Wl.box(x, 1.5 + i * 0.05, 0.213, 0.18, 0.015, 0.006, '#7d8e8c', K8); }); hari(ctx, Wl, 'souji', 0, 1.3, 0.216, 0.3, 0);
          Wl.box(0.4, 0.16, 0.02, 0.028, 1.15, 0.028, '#b98d5f', K8); Wl.box(0.4, 0, 0.02, 0.07, 0.2, 0.26, '#c9a56e', K8); Wl.geo(T.cyl8, 0.62, 0, 0.0, 0.26, 0.24, 0.26, '#5f9ac0', K8); Wl.geo(T.cyl8, 0.62, 0.2, 0.0, 0.225, 0.045, 0.225, '#3f6f8a', K8);
        }
        if (o['消火器'] != null) { var We = W(0.26, o['消火器']); We.box(0, 0.12, 0, 0.32, 0.66, 0.24, '#c8352a', K8); We.box(0, 0, 0, 0.26, 0.12, 0.2, '#7d8a93', K8); We.box(0, 0.78, 0, 0.36, 0.04, 0.28, '#a82c22', K8); hari(ctx, We, 'shouka', 0, 0.46, 0.122, 0.2, 0); }
        var M = H['待合室'];
        if (M) {
          var mx = (M.x[0] + M.x[1]) / 2, Wn = ctx.waku(mx, top, M.z[0] + 0.09, 0), Ws = ctx.waku(mx, top, M.z[1] - 0.09, PI); Wn.box(0, 1.3, -0.012, 1.5, 0.36, 0.02, '#7d8a93', K8); hari(ctx, Wn, 'rosen', 0, 1.48, 0.002, 1.46, 0); hari(ctx, Wn, 'rosen', 0, 1.48, -0.026, 1.46, PI); [-0.42, 0.42].forEach(function (x, j) { Ws.box(x, 0.98, -0.012, 0.7, 0.96, 0.02, '#7d8a93', K8); hari(ctx, Ws, j ? 'pos1' : 'pos4', x, 1.46, 0.002, 0.64, 0); });
          var Wz = W(H['線路がわ'] === '東' ? M.x[0] - Q.bk + 0.28 : Q.bk - M.x[1] + 0.28, (M.z[0] + M.z[1]) / 2); var ml = M.z[1] - M.z[0] - 0.4; Wz.box(0, 0.42, 0, ml, 0.05, 0.42, '#a07a52', K8); Wz.box(0, 0.1, 0.02, ml - 0.2, 0.04, 0.05, '#7d8a93', K8); [-0.45, 0, 0.45].forEach(function (f) { Wz.box(f * ml, 0, 0, 0.06, 0.42, 0.36, '#7d8a93', K8); }); [[-1.45, '#b5524e'], [-0.8, '#4f7fa8'], [0.5, '#d8ad4a'], [1.3, '#6a9a72']].forEach(function (q) { Wz.box(q[0], 0.47, 0, 0.38, 0.05, 0.36, q[1], K8); }); Wz.box(-0.1, 0.47, 0.02, 0.2, 0.03, 0.15, '#8aa8b8', K8); Wz.box(-0.09, 0.5, 0.02, 0.19, 0.025, 0.14, '#e0c890', K8);
        }
      });
    },
    atari: function (row, AT) {
      narabe(row).forEach(function (Q) {
        var o = Q.o, t = Q.top, s = Q.s; function K(d, z, n, dd, h) { AT.kabe(Q.bk + s * d, z, 0, dd, n, t, t + h); }
        (Q.H['駅名標'] || []).forEach(function (z) { AT.kabe(Q.eg - s * 1.9, z, 0, 0.34, 1.7, t, t + 2.2); });
        (o['花'] || []).forEach(function (z) { K(0.36, z, 1.14, 0.34, 0.7); }); (o['ポスター'] || []).forEach(function (q) { K(0.16, q[0], 1.7, 0.16, 2.0); }); (o['立て札'] || []).forEach(function (q) { K(0.3, q[0], 1.5, 0.1, 2.0); });
        if (o['そうじ'] != null) AT.kabe(Q.bk + s * 0.36, o['そうじ'] - s * 0.2, 0, 0.42, 1.1, t, t + 1.75); if (o['消火器'] != null) K(0.26, o['消火器'], 0.36, 0.28, 0.85);
        var M = Q.H['待合室']; if (M) AT.kabe((s < 0 ? M.x[1] : M.x[0]) + s * 0.2, (M.z[0] + M.z[1]) / 2, 0, 0.44, M.z[1] - M.z[0], t, t + 0.47);
      });
    }
  });
  BU.touroku('駅の自販機くわしい', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z) + 0.03, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), cl = row['色'] || '#e9edf0', D = 0.36;
      W.box(0, 0.05, 0, 0.96, 1.78, 0.68, cl, K8); [-0.4, 0.4].forEach(function (x) { W.box(x, 0, 0, 0.1, 0.05, 0.6, '#59636c', K8); }); W.box(0, 1.83, 0.02, 1.0, 0.05, 0.74, '#d9dcdc', K8);
      W.box(0, 1.72, D - 0.01, 0.92, 0.09, 0.04, '#f4f6ff', { kind: 9, kumi: 4, tane: 0 });
      hari(ctx, W, 'jihan', 0, 1.32, D + 0.002, 0.86, 0, { kumi: 4 });
      [[-0.45, 0.93, 0.04, 0.79], [0.45, 0.93, 0.04, 0.79]].forEach(function (q) { W.box(q[0], q[1], D, q[2], q[3], 0.06, '#c3cacd', K8); }); W.box(0, 0.9, D, 0.94, 0.035, 0.07, '#c3cacd', K8);
      W.box(0.28, 0.44, D - 0.01, 0.3, 0.44, 0.04, '#b9c2c6', K8); hari(ctx, W, 'jihan_p', 0.28, 0.66, D + 0.012, 0.25, 0, { kumi: 4 }); W.box(-0.16, 0.62, D - 0.01, 0.5, 0.22, 0.03, '#f2f4f2', K8); W.box(-0.16, 0.71, D + 0.006, 0.42, 0.05, 0.004, '#5fa5c0', K8);
      W.box(-0.12, 0.13, D - 0.01, 0.62, 0.27, 0.05, '#b9c2c6', K8); W.box(-0.12, 0.16, D + 0.012, 0.54, 0.2, 0.01, '#59636c', K8); W.box(-0.12, 0.33, D + 0.02, 0.5, 0.025, 0.02, '#8a969c', K8);
      if (row['缶入れ']) { var x = row['缶入れ'] * 0.72; W.box(x, 0, 0.02, 0.4, 0.86, 0.4, '#d3d9d8', K8); W.box(x, 0.86, 0.02, 0.42, 0.05, 0.42, '#3f7fbf', K8); W.box(x, 0.3, 0.222, 0.3, 0.12, 0.004, '#3f7fbf', K8); [-0.09, 0.09].forEach(function (d) { W.box(x + d, 0.62, 0.222, 0.12, 0.12, 0.004, '#3a4650', K8); }); }
      ctx.glow(W.pt(0, 1.2, 0.7), 1.5, '#f4f6ff', 4); ctx.glow(W.pt(0, 0.2, 1.0), 1.9, '#f4f6ff', 4);
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), r = BU.muki(row['向き']); AT.kabe(row.x, row.z, r, 0.96, 0.72, y, y + 1.85); if (row['缶入れ']) { var d = row['缶入れ'] * 0.72; AT.kabe(row.x + Math.cos(r) * d, row.z - Math.sin(r) * d, r, 0.42, 0.42, y, y + 0.9); } }
  });
})();
