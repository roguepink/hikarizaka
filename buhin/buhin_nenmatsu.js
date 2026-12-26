(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ && HZ.buhin, T = HZ && HZ.hina, V3 = THREE.Vector3;
  if (!BU || !T) return;
  var PI = Math.PI, KUMI = 10;
  var NM = HZ.nenmatsu = { rect: {}, tex: null, E: {}, sumi: {} };
  function SP() { return !!(HZ.hinshitsu && HZ.hinshitsu.namae === 'sp'); }
  var C = { aka: '#c8322c', shiro: '#f8f4ea', kin: '#d8ab3e', matsu: '#2f5c36', matsu2: '#3d7044', take: '#6a9850', wara: '#d9bd76', ki: '#b98f5e', ki2: '#8f6a43', kiK: '#5b4231', ai: '#26406e', daidai: '#ee8a28', sumi: '#2a2624' };
  var K8 = { kind: 8, kumi: 0, tane: 0.3 };
  function hikaru(n) { K8.kumi = n || 0; }
  var FM = '"Hiragino Mincho ProN","Yu Mincho",serif', FG = '"Hiragino Sans","Hiragino Kaku Gothic ProN",sans-serif', FR = '"Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif';
  function fit(g, s, max, px, wt, f) { g.font = wt + ' ' + px + 'px ' + f; var w = g.measureText(s).width; if (w > max) { px = px * max / w; g.font = wt + ' ' + px + 'px ' + f; } return px; }
  function yoko(g, s, x, y, max, px, col, f, wt, al) { fit(g, s, max, px, wt || 800, f || FG); g.fillStyle = col; g.textAlign = al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function tate(g, s, x, y0, y1, px, col, f, wt) {
    var n = s.length, fs = Math.min(px, (y1 - y0) / n), st = y0 + ((y1 - y0) - fs * n) / 2; g.font = (wt || 800) + ' ' + fs + 'px ' + (f || FM); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (var i = 0; i < n; i++) { if (s[i] === 'ー') { g.save(); g.translate(x, st + fs * (i + 0.5)); g.rotate(PI / 2); g.fillText('ー', 0, 0); g.restore(); } else g.fillText(s[i], x, st + fs * (i + 0.5)); }
  }
  function waku(g, w, h, col, t, m) { g.strokeStyle = col; g.lineWidth = t; g.strokeRect(m, m, w - m * 2, h - m * 2); }
  function ita(name, w, h, d) { NM.E[name] = { w: w, h: h, d: d }; }
  function mei() { return HZ.sekkei.moji(HZ.S, 'moji:shoutengai_mei') || ''; }
  function kumo(g, w, h) {
    g.fillStyle = 'rgba(232,190,80,0.9)'; [[0, h], [w, 0]].forEach(function (p, i) { for (var k = 0; k < 4; k++) { g.beginPath(); g.ellipse(p[0] + (i ? -1 : 1) * k * h * 0.42, p[1], h * 0.42, h * (0.36 - k * 0.07), 0, 0, PI * 2); g.fill(); } });
  }
  function ume(g, x, y, r, col) { g.fillStyle = col; for (var i = 0; i < 5; i++) { var a = -PI / 2 + i * PI * 0.4; g.beginPath(); g.arc(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.46, 0, PI * 2); g.fill(); } g.fillStyle = '#f3cf57'; g.beginPath(); g.arc(x, y, r * 0.26, 0, PI * 2); g.fill(); }
  ita('mk_saimatsu', 1400, 210, function (g, w, h) { g.fillStyle = '#c9281f'; g.fillRect(0, 0, w, h); kumo(g, w, h); waku(g, w, h, '#f6d877', 8, 10); yoko(g, '歳末大売り出し', w / 2, h * 0.43, w * 0.74, 118, '#fffdf4', FG, 900); yoko(g, mei() + '  今年も ありがとうございました', w / 2, h * 0.83, w * 0.62, 34, '#ffe9a8', FG, 700); ume(g, 120, 78, 36, '#fff'); ume(g, w - 120, 120, 36, '#fff'); });
  ita('mk_geishun', 1400, 210, function (g, w, h) { g.fillStyle = '#fbf6e9'; g.fillRect(0, 0, w, h); kumo(g, w, h); waku(g, w, h, '#c9281f', 8, 10); yoko(g, '迎 春', w / 2, h * 0.42, w * 0.5, 124, '#c9281f', FM, 900); yoko(g, '新しい年も ' + mei() + 'で お待ちしています', w / 2, h * 0.83, w * 0.6, 34, '#3a2c24', FM, 700); ume(g, 150, 80, 40, '#e0607a'); ume(g, 240, 136, 26, '#c9281f'); ume(g, w - 150, 118, 40, '#e0607a'); ume(g, w - 240, 70, 26, '#c9281f'); });
  ita('choujin', 128, 176, function (g, w, h) { g.clearRect(0, 0, w, h); tate(g, '迎春', w / 2, 8, h - 8, 80, '#b3201b', FM, 900); });
  ita('choujin_s', 128, 176, function (g, w, h) { g.clearRect(0, 0, w, h); tate(g, '歳末', w / 2, 8, h - 8, 80, '#fff8e6', FM, 900); });
  function harigami(name, dai, gyou, iro) {
    ita(name, 220, 300, function (g, w, h) { g.fillStyle = '#fffdf5'; g.fillRect(0, 0, w, h); g.fillStyle = iro; g.fillRect(0, 0, w, 62); yoko(g, dai, w / 2, 33, w * 0.9, 34, '#fff', FG, 800); gyou.forEach(function (s, i) { yoko(g, s, w / 2, 100 + i * 42, w * 0.88, 29, i === 1 || i === 3 ? '#c9281f' : '#2d2622', FG, 700); }); ume(g, w - 32, h - 28, 17, '#e0607a'); waku(g, w, h, iro, 4, 4); });
  }
  harigami('hari_a', '年末年始のお知らせ', ['年内は', '三十一日 夕方まで', '新年は', '四日から', 'よいお年を'], '#c9281f');
  harigami('hari_b', '年末年始のご案内', ['大みそかも', '開けています', '新年は', '五日から', 'またどうぞ'], '#2a6a48');
  harigami('hari_c', 'お休みのお知らせ', ['一日から', '三日まで お休み', '初売りは', '四日 朝九時', 'お待ちしています'], '#26406e');
  function hiraFuda(name, s, bg, fg, sub) { ita(name, 420, sub ? 150 : 110, function (g, w, h) { g.fillStyle = bg; g.fillRect(0, 0, w, h); waku(g, w, h, fg, 4, 7); yoko(g, s, w / 2, sub ? h * 0.38 : h / 2 + 2, w * 0.86, 60, fg, FG, 900); if (sub) yoko(g, sub, w / 2, h * 0.78, w * 0.84, 32, fg, FG, 700); }); }
  hiraFuda('f_osechi', 'おせちの魚', '#c9281f', '#fffbe8', 'ご予約のお渡しは こちら');
  hiraFuda('f_ebi', '海老・数の子', '#fff6d8', '#b3201b', 'お正月の ごちそうに');
  hiraFuda('f_mikan', 'みかん', '#fff3cf', '#c65a12', '箱でも 袋でも');
  hiraFuda('f_yasai', 'お煮しめの野菜', '#f4f8e6', '#2f6a32', 'れんこん・里いも・ごぼう');
  hiraFuda('f_mochi', '鏡もち・のしもち', '#fbf4e4', '#5a2f2a', 'つきたてです');
  hiraFuda('f_hana', 'お正月の花', '#fff2f2', '#b3304e', '松・千両・葉ぼたん');
  hiraFuda('f_omocha', 'たこ・こま・はねつき', '#ffe98a', '#b3201b', 'お年玉で どうぞ');
  hiraFuda('f_fuku', '福袋', '#c9281f', '#ffe9a8', '初売りの日から');
  hiraFuda('f_ocha', '大福茶', '#2f5a3a', '#f2ead2', '新しい年の 一ぱい');
  hiraFuda('f_pan', '年末の食パン', '#fbf3e2', '#7a4a2a', 'ご予約 うけたまわります');
  ita('noren_soba', 520, 130, function (g, w, h) { g.fillStyle = C.ai; g.fillRect(0, 0, w, h); ['居', '酒', '屋', 'ノ', 'ブ'].forEach(function (s, i) { yoko(g, s, w * (i + 0.5) / 5, h * 0.52, 100, 78, '#fbf6e6', FM, 900); }); });
  ita('chou_soba', 128, 300, function (g, w, h) { g.clearRect(0, 0, w, h); tate(g, '年越しそば', w / 2, 6, h - 6, 62, '#fff6e2', FM, 900); });
  ita('andon_soba', 150, 360, function (g, w, h) { g.fillStyle = '#fff1cf'; g.fillRect(0, 0, w, h); tate(g, '年越しそば', w / 2, 14, h - 74, 62, '#2a2624', FM, 900); yoko(g, 'あります', w / 2, h - 38, w * 0.8, 30, '#b3201b', FM, 800); });
  ita('oshina', 360, 150, function (g, w, h) { g.fillStyle = '#e6cfa0'; g.fillRect(0, 0, w, h); ['かけそば', 'ねぎそば', '天ぷらそば', 'あまざけ'].forEach(function (s, i) { var x = w * (i + 0.5) / 4; g.fillStyle = '#f7ecd2'; g.fillRect(x - 36, 8, 72, h - 16); tate(g, s, x, 14, h - 14, 32, '#2a2624', FM, 800); }); });
  ita('fukubiki', 900, 190, function (g, w, h) { g.fillStyle = '#c9281f'; g.fillRect(0, 0, w, h); waku(g, w, h, '#f6d877', 8, 9); yoko(g, '歳末 福引き所', w / 2, h * 0.5, w * 0.8, 116, '#fffdf4', FG, 900); });
  ita('fukubiki_hyou', 420, 520, function (g, w, h) {
    g.fillStyle = '#fffdf3'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9281f'; g.fillRect(0, 0, w, 84); yoko(g, '当たりの表', w / 2, 44, w * 0.8, 52, '#fff', FG, 900);
    [['#d8ab3e', '特賞', 'お米 十キロ'], ['#d8322a', '一等', '新巻き鮭'], ['#3b78c2', '二等', 'みかん 一箱'], ['#4a9a52', '三等', 'お茶の葉'], ['#f6f3ea', '四等', 'だがし 一つ']].forEach(function (q, i) { var y = 130 + i * 78; g.fillStyle = q[0]; g.beginPath(); g.arc(50, y, 24, 0, PI * 2); g.fill(); g.lineWidth = 3; g.strokeStyle = '#5a4a3a'; g.stroke(); yoko(g, q[1], 86, y + 2, 90, 42, '#2d2622', FG, 900, 'left'); yoko(g, q[2], 190, y + 2, 215, 40, '#2d2622', FG, 700, 'left'); });
    waku(g, w, h, '#c9281f', 6, 5); });
  ita('daruma_kanban', 1000, 200, function (g, w, h) { g.fillStyle = '#fff6da'; g.fillRect(0, 0, w, h); waku(g, w, h, '#c9281f', 10, 9); yoko(g, 'だるま落とし大会', w / 2, h * 0.5, w * 0.8, 112, '#c9281f', FG, 900); });
  ita('daruma_kimari', 340, 420, function (g, w, h) { g.fillStyle = '#fffdf3'; g.fillRect(0, 0, w, h); yoko(g, 'あそび方', w / 2, 48, w * 0.8, 52, '#c9281f', FG, 900); ['横から まっすぐ', 'こつんと たたく', 'だるまが さいごまで', '立っていたら 勝ち', 'だれでも どうぞ'].forEach(function (s, i) { yoko(g, s, w / 2, 122 + i * 58, w * 0.88, 36, '#2d2622', FG, 700); }); waku(g, w, h, '#c9281f', 6, 5); });
  ita('daruma_kao', 200, 200, function (g, w, h) {
    g.clearRect(0, 0, w, h); g.fillStyle = '#f7e6cc'; g.beginPath(); g.ellipse(100, 92, 82, 70, 0, 0, PI * 2); g.fill();
    g.strokeStyle = '#1f1a18'; g.lineCap = 'round'; g.lineWidth = 13; [[-1], [1]].forEach(function (s) { g.beginPath(); g.moveTo(100 + s[0] * 18, 58); g.quadraticCurveTo(100 + s[0] * 44, 34, 100 + s[0] * 66, 62); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(100 + s[0] * 20, 122); g.quadraticCurveTo(100 + s[0] * 50, 128, 100 + s[0] * 58, 100); g.stroke(); g.lineWidth = 13; });
    [-1, 1].forEach(function (s) { g.fillStyle = '#fff'; g.beginPath(); g.arc(100 + s * 34, 84, 18, 0, PI * 2); g.fill(); g.lineWidth = 3; g.stroke(); }); g.fillStyle = '#1f1a18'; g.beginPath(); g.arc(134, 84, 10, 0, PI * 2); g.fill();
    g.lineWidth = 6; g.strokeStyle = '#b3201b'; g.beginPath(); g.moveTo(86, 128); g.quadraticCurveTo(100, 120, 114, 128); g.stroke(); });
  ita('daruma_fuku', 120, 120, function (g, w, h) { g.clearRect(0, 0, w, h); yoko(g, '福', 60, 62, 110, 96, '#f0c850', FM, 900); });
  ita('hinode_fuda', 640, 260, function (g, w, h) { g.fillStyle = '#f4ead2'; g.fillRect(0, 0, w, h); g.fillStyle = '#e2603a'; g.beginPath(); g.arc(96, h * 0.42, 52, 0, PI * 2); g.fill(); yoko(g, '初日の出', w * 0.6, h * 0.34, w * 0.6, 104, '#2a2624', FM, 900); yoko(g, 'こちらから 見えます', w * 0.6, h * 0.68, w * 0.62, 44, '#2a2624', FM, 700); yoko(g, '海のふちに 近づかないでください', w / 2, h * 0.9, w * 0.86, 28, '#b3201b', FG, 700); waku(g, w, h, '#8f6a43', 8, 5); });
  ita('tairyou', 520, 340, function (g, w, h) {
    var i; g.fillStyle = '#2f6fb4'; g.fillRect(0, 0, w, h); for (i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#f6d24a' : '#e2412f'; g.beginPath(); g.moveTo(w / 2, h * 0.62); g.arc(w / 2, h * 0.62, 460, PI + i * PI / 12, PI + (i + 1) * PI / 12); g.closePath(); g.fill(); }
    g.fillStyle = '#fff6e0'; g.beginPath(); g.arc(w / 2, h * 0.62, 118, PI, 0); g.fill(); g.fillStyle = '#d8281f'; g.beginPath(); g.arc(w / 2, h * 0.62, 100, PI, 0); g.fill();
    for (var r = 0; r < 4; r++) for (i = -1; i < 9; i++) { var cx = i * 66 + (r % 2) * 33 + 20, cy = h * 0.74 + r * 32; [['#1c4f94', 38], ['#fff', 30], ['#2f6fb4', 23], ['#fff', 14]].forEach(function (q) { g.fillStyle = q[0]; g.beginPath(); g.arc(cx, cy, q[1], PI, 0); g.fill(); }); }
    yoko(g, '大 漁', w / 2, h * 0.36, w * 0.8, 128, '#fff', FM, 900); g.lineWidth = 4; g.strokeStyle = '#1f1a18'; fit(g, '大 漁', w * 0.8, 128, 900, FM); g.strokeText('大 漁', w / 2, h * 0.36); });
  ita('kikyou', 300, 200, function (g, w, h) { g.fillStyle = '#fbf6e9'; g.fillRect(0, 0, w, h); yoko(g, '賀正', w / 2, h / 2, w * 0.8, 120, '#c9281f', FM, 900); });
  function make() {
    if (NM.tex) return;
    var z = SP() ? 0.5 : 1, W = 2048 * z, P = 4, x = 0, y = 0, rh = 0, L = Object.keys(NM.E).map(function (k) { var e = NM.E[k]; return { k: k, e: e, w: Math.round(e.w * z), h: Math.round(e.h * z) }; });
    L.sort(function (a, b) { return b.h - a.h || b.w - a.w; }); L.forEach(function (q) { if (x + q.w + P * 2 > W) { x = 0; y += rh; rh = 0; } q.x = x + P; q.y = y + P; x += q.w + P * 2; rh = Math.max(rh, q.h + P * 2); });
    var H = Math.ceil((y + rh) / 64) * 64, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var g = cv.getContext('2d');
    L.forEach(function (q) { g.save(); g.translate(q.x, q.y); g.beginPath(); g.rect(0, 0, q.w, q.h); g.clip(); g.scale(z, z); q.e.d(g, q.e.w, q.e.h); g.restore(); NM.rect[q.k] = { r: [q.x / W, 1 - (q.y + q.h) / H, q.w / W, q.h / H], t: q.e.w / q.e.h }; });
    var t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = SP() ? 1 : 8; NM.tex = t; NM.takasa = H;
  }
  function mats() { var M = BU.mats; if (!M || M.nenji || !NM.tex) return; M.nenji = HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true, map: NM.tex, alphaTest: 0.35 })); }
  var mm0 = BU.makeMoji; BU.makeMoji = function () { var r = mm0.apply(this, arguments); make(); mats(); return r; };
  function geoM(g, x, y, z, sx, sy, sz, cl, o) {
    var m = this.mat(x, y, z, 1, 1, 1, o && o.rot); if (o && o.rx) m.multiply(new THREE.Matrix4().makeRotationX(o.rx)); if (o && o.rz) m.multiply(new THREE.Matrix4().makeRotationZ(o.rz));
    m.multiply(new THREE.Matrix4().makeScale(sx, sy, sz)); if (K8.kumi && o && !o.kumi) { var o2 = {}; for (var q in o) o2[q] = o[q]; o2.kumi = K8.kumi; o2.tane = 0.3; o = o2; } this.K.add(g, m, HZ.col(cl), o); return m;
  }
  function WK(ctx, x, y, z, r) { var W = ctx.waku(x, y, z, r); W.geo = geoM; return W; }
  function ji(ctx, W, id, x, y, z, w, rot, o) {
    var R = NM.rect[id]; if (!R) return 0; mats(); o = o || {}; var h = w / R.t, m = W.mat(x, y, z, 1, 1, 1, rot || 0);
    if (o.rx) m.multiply(new THREE.Matrix4().makeRotationX(o.rx)); m.multiply(new THREE.Matrix4().makeScale(w, h, 1));
    ctx.K.add(T.plane, m, HZ.col('#ffffff'), { mat: 'nenji', kind: 8, uvRect: R.r, kumi: o.kumi || K8.kumi, tane: 0.4 });
    if (o.ura) { var m2 = W.mat(x, y, z, 1, 1, 1, (rot || 0) + PI); m2.multiply(new THREE.Matrix4().makeScale(w, h, 1)); ctx.K.add(T.plane, m2, HZ.col('#ffffff'), { mat: 'nenji', kind: 8, uvRect: R.r, kumi: o.kumi || K8.kumi, tane: 0.4 }); }
    return h;
  }
  function itaJi(ctx, W, id, x, y, z, w, rot, o) {
    var R = NM.rect[id]; if (!R) return 0; var h = w / R.t, c = Math.cos(rot || 0), s = Math.sin(rot || 0);
    W.box(x - s * 0.018, y - h / 2 - 0.02, z - c * 0.018, w + 0.04, h + 0.04, 0.03, (o && o.iro) || C.ki2, { kind: 8, rot: rot || 0 }); ji(ctx, W, id, x, y, z, w, rot, o); return h;
  }
  function sen(ctx, W, a, b, t, cl) { ctx.bou(W.pt(a[0], a[1], a[2]), W.pt(b[0], b[1], b[2]), t, cl, K8); }
  function hako(W, x, y, z, w, h, d, cl, rot) { W.box(x, y, z, w, h, d, cl, { kind: 8, kumi: K8.kumi, tane: 0.3, rot: rot || 0 }); }
  function tama(W, x, y, z, r, cl, ky) { W.geo(T.ball0, x, y, z, r * 2, r * 2 * (ky || 1), r * 2, cl, K8); }
  function shime(ctx, W, x, y, z, r) {
    var n = SP() ? 8 : 16, i, p = null;
    for (i = 0; i <= n; i++) { var a = i / n * PI * 2, q = [x + Math.sin(a) * r, y + Math.cos(a) * r, z]; if (p) sen(ctx, W, p, q, r * (0.26 + 0.12 * (1 - Math.cos(a)) / 2), i % 2 ? C.wara : '#c9a960'); p = q; }
    [-1, 0, 1].forEach(function (s) { sen(ctx, W, [x + s * r * 0.25, y - r * 0.95, z], [x + s * r * 0.75, y - r * 2.1, z + 0.01], r * 0.13, s ? C.wara : '#c9a960'); });
    [-1, 1].forEach(function (s) { for (var k = 0; k < 3; k++) hako(W, x + s * r * (0.42 + (k % 2) * 0.16), y - r * (0.75 + k * 0.36), z + r * 0.2, r * 0.3, r * 0.4, 0.004, '#fffdf6'); W.geo(T.ball0, x + s * r * 0.42, y + r * 0.02, z + r * 0.14, r * 0.8, r * 0.3, r * 0.08, C.matsu2, { kind: 8, rz: s * -0.5 }); });
    tama(W, x, y + r * 0.02, z + r * 0.26, r * 0.33, C.daidai); tama(W, x + r * 0.1, y + r * 0.34, z + r * 0.28, r * 0.1, C.matsu);
    hako(W, x, y + r * 0.62, z + r * 0.18, r * 0.9, r * 0.16, 0.012, C.aka); hako(W, x, y + r * 0.72, z + r * 0.185, r * 0.9, r * 0.05, 0.012, C.kin);
  }
  function shimenawa(ctx, W, x, y, z, w) {
    var n = SP() ? 6 : 12, p = null, i; for (i = 0; i <= n; i++) { var u = i / n - 0.5, q = [x + u * w, y - 0.09 * (1 - 4 * u * u), z]; if (p) sen(ctx, W, p, q, 0.05 + 0.06 * (1 - 4 * u * u), i % 2 ? C.wara : '#c6a55c'); p = q; }
    for (i = 0; i < 4; i++) { var sx = x + (i - 1.5) / 4 * w, dy = y - 0.11; for (var k = 0; k < 4; k++) hako(W, sx + (k % 2 ? 0.035 : 0), dy - 0.08 - k * 0.075, z + 0.03, 0.075, 0.085, 0.004, '#fffdf6'); }
    for (i = 0; i < 3; i++) sen(ctx, W, [x + (i - 1) / 3 * w, y - 0.1, z], [x + (i - 1) / 3 * w + 0.02, y - 0.4, z + 0.01], 0.018, C.wara);
  }
  function mochibana(ctx, W, R, x, y, z, len, eda) {
    var IRO = ['#f7d3dc', '#fffaf0', '#f0a4b4', '#fffaf0', '#f8e2a0'], n = SP() ? Math.ceil(eda / 2) : eda;
    for (var b = 0; b < n; b++) {
      var a = (b / Math.max(1, n - 1) - 0.5) * 2.1 + (R() - 0.5) * 0.2, L = len * (0.75 + R() * 0.45), up = 0.5 + R() * 0.45, p = [x, y, z], m = SP() ? 4 : 8;
      for (var i = 1; i <= m; i++) {
        var t = i / m, d = L * (0.72 * Math.sin(t * PI / 2)), q = [x + Math.sin(a) * d, y + up * Math.sin(t * PI * 0.62) - L * 0.72 * t * t, z + Math.cos(a) * d];
        sen(ctx, W, p, q, 0.03 * (1 - t) + 0.012, '#6d5442'); if (i > 1) tama(W, q[0], q[1], q[2], 0.042 + R() * 0.02, IRO[(b + i) % 5]); if (i > 2 && !SP()) tama(W, (p[0] + q[0]) / 2 + 0.02, (p[1] + q[1]) / 2 - 0.02, (p[2] + q[2]) / 2, 0.034, IRO[(b + i + 2) % 5]);
        p = q;
      }
    }
  }
  function sensu(W, x, y, z, r, iro) { var n = SP() ? 7 : 13; for (var i = 0; i < n; i++) { var a = (i / (n - 1) - 0.5) * 2.3; W.geo(T.box, x + Math.sin(a) * r * 0.12, y + Math.cos(a) * r * 0.12, z + (i % 2) * 0.006, r * 0.24, r * 0.9, 0.008, i % 2 ? iro : C.kin, { kind: 8, rz: -a }); } }
  function matsu(W, R, x, y, z, s) { for (var i = 0; i < (SP() ? 4 : 9); i++) { var a = i * 2.4, d = 0.13 * s * Math.sqrt(i / 9); W.geo(T.ball0, x + Math.sin(a) * d, y + Math.cos(a) * d * 0.9, z + 0.03 * s, 0.17 * s, 0.1 * s, 0.12 * s, i % 2 ? C.matsu : C.matsu2, { kind: 8, rz: R() * 2 }); } }
  function chouchin(ctx, W, x, y, z, d, iro, id, rot) {
    W.geo(T.ball, x, y, z, d, d * 1.18, d, iro, { kind: 8, kumi: KUMI, tane: 0.4 }); [1, -1].forEach(function (s) { W.geo(T.cyl8, x, y + s * d * 0.56 - (s < 0 ? d * 0.06 : 0), z, d * 0.42, d * 0.08, d * 0.42, C.sumi, K8); });
    if (!SP()) [-0.28, -0.1, 0.1, 0.28].forEach(function (k) { var r = Math.sqrt(Math.max(0, 0.25 - k * k * 0.72)) * 2 * d; W.geo(T.cyl16, x, y + k * d * 1.05, z, r * 1.012, d * 0.012, r * 1.012, iro === C.aka ? '#a82620' : '#e2d6bc', K8); });
    var c = Math.cos(rot || 0), s2 = Math.sin(rot || 0); [0, PI].forEach(function (u) { var f = u ? -1 : 1; ji(ctx, W, id, x + s2 * f * d * 0.515, y, z + c * f * d * 0.515, d * 0.5, (rot || 0) + u, { kumi: KUMI }); });
  }
  function chouchinN(ctx, W, x, y, z, d, h) {
    W.geo(T.cyl16, x, y - h * 0.36, z, d, h * 0.72, d, C.aka, { kind: 8, kumi: KUMI, tane: 0.4 }); [1, -1].forEach(function (s) { W.geo(T.cyl16, x, y + (s > 0 ? h * 0.36 : -h * 0.44), z, d * 0.84, h * 0.08, d * 0.84, C.aka, { kind: 8, kumi: KUMI, tane: 0.4 }); W.geo(T.cyl8, x, y + (s > 0 ? h * 0.44 : -h * 0.5), z, d * 0.6, h * 0.06, d * 0.6, C.sumi, K8); });
    if (!SP()) for (var i = -3; i <= 3; i++) W.geo(T.cyl16, x, y + i * h * 0.1, z, d * 1.015, 0.006, d * 1.015, '#a82620', K8);
    ji(ctx, W, 'chou_soba', x, y, z + d * 0.52, h * 0.29, 0, { kumi: KUMI }); ji(ctx, W, 'chou_soba', x, y, z - d * 0.52, h * 0.29, PI, { kumi: KUMI });
  }
  function kouhaku(W, x, y, z, w, h, rot) { var n = Math.max(4, Math.round(w / 0.3)) | 1, c = Math.cos(rot || 0), s = Math.sin(rot || 0); for (var i = 0; i < n; i++) { var u = (i + 0.5) / n * w - w / 2; hako(W, x + u * c, y, z - u * s, w / n + 0.002, h, 0.014, i % 2 ? (K8.kumi ? '#dcc8a2' : '#fbf7ee') : (K8.kumi ? '#b52b26' : C.aka), rot); } hako(W, x, y + h - 0.01, z, w, 0.03, 0.03, C.ki2, rot); }
  function dai(W, w, d, h) { [-1, 1].forEach(function (s) { [-1, 1].forEach(function (t) { hako(W, s * (w / 2 - 0.06), 0, t * (d / 2 - 0.06), 0.05, h - 0.03, 0.05, C.ki2); }); }); hako(W, 0, h - 0.03, 0, w, 0.03, d, C.ki); hako(W, 0, h, 0, w + 0.03, 0.008, d + 0.03, '#fbf8f0'); kouhaku(W, 0, h - 0.42, d / 2 + 0.018, w + 0.02, 0.42, 0); }
  function hajime(row) { var r = !NM.sumi[row.id]; NM.sumi[row.id] = true; return r; }
  function wakuOf(ctx, row) { return WK(ctx, row.x, BU.jimen(row, row.x, row.z), row.z, BU.muki(row['向き'])); }
  function atariDai(w, d, h) { return function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), row['はば'] || w, d, y, y + h); }; }
  function reg(name, def) { if (!def.C) def.C = function () { }; BU.touroku(name, def); }
  reg('年末のアーケード', {
    setsumei: '区間(0・1・2)ごと。柱の もち花と扇・通りをわたす ちょうちん・横断幕("横断幕": [[z, 字の名前(南から見る面), (北から見る面)]])',
    B: function (ctx, row) {
      var A = HZ.S.byId && HZ.S.byId.shoutengai; if (!A) return; var seg = A['屋根'][row['区間']]; if (!seg) return;
      var z0 = Math.min(seg[0], seg[1]), z1 = Math.max(seg[0], seg[1]), len = z1 - z0, hw = A['通りのはば'] / 2, lo = A['屋根の下'], R = BU.rnd(row), W = WK(ctx, A.x, A['地面'], 0, 0), i, k, rec = hajime(row);
      for (var p = 0; p <= len + 0.01; p += A['柱の間']) [-1, 1].forEach(function (s) {
        var P = WK(ctx, A.x + s * (hw - 0.42), A['地面'], z0 + p, -s * PI / 2);
        mochibana(ctx, P, R, 0, 3.55, 0.04, 1.35, 9); matsu(P, R, 0, 3.42, 0.08, 1.5); sensu(P, 0, 3.1, 0.16, 0.42, C.aka);
        [-1, 1].forEach(function (q) { sen(ctx, P, [0, 3.12, 0.2], [q * 0.24, 2.72, 0.2], 0.022, q > 0 ? '#fffaf0' : C.aka); sen(ctx, P, [0, 3.12, 0.21], [q * 0.13, 2.66, 0.21], 0.018, C.kin); }); tama(P, 0, 3.12, 0.21, 0.05, C.kin);
      });
      var step = A['アーチの間'], nb = Math.max(1, Math.round(len / step)), bl = len / nb;
      for (i = 0; i < nb; i++) {
        var z = z0 + (i + 0.5) * bl, y0 = lo + 0.05, n = 7, prev = null; if ((row['横断幕'] || []).some(function (q) { return Math.abs(q[0] - z) < 1.6; })) continue;
        for (k = 0; k <= 12; k++) { var u = k / 12, q2 = [(u - 0.5) * (hw * 2 - 0.5), y0 - 0.7 * 4 * u * (1 - u), z]; if (prev) sen(ctx, W, prev, q2, 0.018, '#5a4a3a'); prev = q2; }
        for (k = 0; k < n; k++) { var v = (k + 0.5) / n, yy = y0 - 0.7 * 4 * v * (1 - v) - 0.34, aka = (k + i) % 2; chouchin(ctx, W, (v - 0.5) * (hw * 2 - 0.5), yy, z, 0.42, aka ? C.aka : '#fdf6e4', aka ? 'choujin_s' : 'choujin', 0); if (rec && !SP() && (k + i) % 2 === 0) ctx.glow(W.pt((v - 0.5) * (hw * 2 - 0.5), yy, z), 0.7, '#ffb878', KUMI); }
      }
      (row['横断幕'] || []).forEach(function (q) {
        var w = 5.6, h = w / NM.rect[q[1]].t, y = lo - 0.05; hako(W, 0, y + h / 2, q[0], w + 0.3, 0.06, 0.06, C.kin); hako(W, 0, y - h / 2 - 0.05, q[0], w + 0.1, 0.05, 0.05, C.kin);
        ji(ctx, W, q[1], 0, y, q[0] + 0.012, w, 0, { kumi: KUMI }); ji(ctx, W, q[2] || q[1], 0, y, q[0] - 0.012, w, PI, { kumi: KUMI });
        [-1, 1].forEach(function (s) { sen(ctx, W, [s * w * 0.46, y + h / 2, q[0]], [s * w * 0.4, lo + 1.7, q[0]], 0.014, '#d8d4c8'); W.geo(T.ball0, s * (w / 2 + 0.16), y + h / 2 + 0.02, q[0], 0.16, 0.16, 0.16, C.aka, K8); for (var j = 0; j < 5; j++) sen(ctx, W, [s * (w / 2 + 0.16), y + h / 2, q[0]], [s * (w / 2 + 0.16) + (j - 2) * 0.03, y - h / 2 - 0.12, q[0]], 0.022, j % 2 ? '#fffaf0' : C.aka); });
      });
    }
  });
  reg('年末の店先', {
    setsumei: '"店": 店の id。入口の上の しめ縄・柱の輪じめ・はり紙("はり紙": hari_a / hari_b / hari_c)・小さな門松("門松": true)',
    B: function (ctx, row) {
      var M = HZ.S.byId && HZ.S.byId[row['店']]; if (!M) return; var ni = M['並び'] === '西', w = M.z[1] - M.z[0], hw = w / 2, W = WK(ctx, ni ? M.x[1] : M.x[0], M['地面'], (M.z[0] + M.z[1]) / 2, ni ? PI / 2 : -PI / 2), zf = row['前'] != null ? row['前'] : 0.12, R = BU.rnd(row);
      shimenawa(ctx, W, row['ずらす'] || 0, row['高さ'] || 2.42, zf + 0.1, Math.min(1.7, w * 0.4)); shime(ctx, W, hw - 0.24, 1.95, zf, 0.13);
      if (row['はり紙']) { hako(W, -(hw - 0.3), 1.2, zf - 0.012, 0.44, 0.6, 0.012, '#efe8d6'); ji(ctx, W, row['はり紙'], -(hw - 0.3), 1.5, zf, 0.42, 0); }
      if (row['門松']) [-1, 1].forEach(function (s) { kadomatsu(ctx, W, R, s * (hw - 0.55), 0, 0.5, 0.62); });
    }
  });
  function kadomatsu(ctx, W, R, x, y, z, s) {
    W.geo(T.cyl16, x, y, z, 0.62 * s, 0.5 * s, 0.62 * s, '#cbb27a', K8); [0.06, 0.25, 0.43].forEach(function (h) { W.geo(T.cyl16, x, y + h * s, z, 0.64 * s, 0.035 * s, 0.64 * s, '#5a4630', K8); });
    [[0, -0.05, 1.75], [-0.12, 0.07, 1.45], [0.12, 0.07, 1.25]].forEach(function (t) { var r = 0.14 * s, top = t[2] * s; W.geo(T.cyl8, x + t[0] * s, y + 0.5 * s, z + t[1] * s, r, top - 0.5 * s, r, C.take, K8); W.geo(T.cyl8, x + t[0] * s, y + 0.95 * s, z + t[1] * s, r * 1.08, 0.025 * s, r * 1.08, '#4f7a3e', K8); W.geo(T.box, x + t[0] * s, y + top - 0.02 * s, z + t[1] * s + 0.02 * s, r * 1.02, 0.012, r * 1.5, '#ebe4b8', { kind: 8, rx: 0.8 }); });
    for (var i = 0; i < 8; i++) { var a = i / 8 * PI * 2; W.geo(T.ball0, x + Math.sin(a) * 0.24 * s, y + (0.62 + (i % 3) * 0.09) * s, z + Math.cos(a) * 0.24 * s, 0.26 * s, 0.24 * s, 0.24 * s, i % 2 ? C.matsu : C.matsu2, K8); }
    for (i = 0; i < 6; i++) tama(W, x + (0.16 + (R() - 0.5) * 0.12) * s, y + (0.84 + R() * 0.1) * s, z + (0.24 + R() * 0.05) * s, 0.022 * s, '#d4282a'); tama(W, x - 0.12 * s, y + 0.62 * s, z + 0.27 * s, 0.1 * s, '#f4eef0', 0.7); tama(W, x + 0.05 * s, y + 0.6 * s, z + 0.3 * s, 0.09 * s, '#b86aa6', 0.7);
  }
  function kagami(W, x, y, z, s) { hako(W, x, y, z, 0.2 * s, 0.1 * s, 0.2 * s, '#e6cf9e'); hako(W, x, y + 0.1 * s, z, 0.32 * s, 0.02 * s, 0.32 * s, '#ead7ac'); hako(W, x, y + 0.12 * s, z, 0.28 * s, 0.004, 0.28 * s, '#fffdf6', 0.78); W.geo(T.ball, x, y + 0.165 * s, z, 0.27 * s, 0.11 * s, 0.27 * s, '#fdfaf2', K8); W.geo(T.ball, x, y + 0.245 * s, z, 0.2 * s, 0.09 * s, 0.2 * s, '#fdfaf2', K8); tama(W, x, y + 0.32 * s, z, 0.043 * s, C.daidai); tama(W, x + 0.02 * s, y + 0.362 * s, z, 0.018 * s, C.matsu, 0.5); }
  function daruma(ctx, W, x, y, z, s, rot, iro) { W.geo(T.ball, x, y + 0.5 * s, z, 0.92 * s, 1.0 * s, 0.88 * s, iro || '#cf2c25', K8); W.geo(T.cyl16, x, y, z, 0.6 * s, 0.12 * s, 0.6 * s, '#a8221d', K8); var c = Math.cos(rot || 0), n = Math.sin(rot || 0); ji(ctx, W, 'daruma_kao', x + n * 0.452 * s, y + 0.6 * s, z + c * 0.452 * s, 0.66 * s, rot || 0, { rx: -0.1 }); if (s > 0.2) ji(ctx, W, 'daruma_fuku', x + n * 0.45 * s, y + 0.2 * s, z + c * 0.45 * s, 0.26 * s, rot || 0, { rx: 0.42 }); }
  function hakoOki(W, x, y, z, w, d, h, cl) { hako(W, x, y, z, w, 0.02, d, cl); [-1, 1].forEach(function (s) { hako(W, x + s * w / 2, y, z, 0.016, h, d, cl); hako(W, x, y, z + s * d / 2, w, h, 0.016, cl); }); }
  var URU = {
    'みかん': function (ctx, W, R, w, d, y) { var n = Math.floor(w / 0.5); for (var i = 0; i < n; i++) { var x = (i + 0.5) / n * w - w / 2; hakoOki(W, x, y, 0, 0.42, d * 0.8, 0.12, '#d9b477'); for (var k = 0; k < 20; k++) tama(W, x + ((k % 4) - 1.5) * 0.093, y + 0.1 + (k > 11 ? 0.05 : 0), (Math.floor(k / 4) - 2) * d * 0.15, 0.046, R() < 0.3 ? '#f7a030' : '#f08a1c', 0.82); hako(W, x, y + 0.02, d * 0.4 + 0.012, 0.24, 0.07, 0.004, '#c65a12'); } },
    '野菜': function (ctx, W, R, w, d, y) { var L = [['#e9dcc0', 'れ'], ['#8a6a4a', 'い'], ['#7a5c42', 'ご'], ['#e2662a', 'に'], ['#3d7a3a', 'ほ']], n = Math.min(5, Math.floor(w / 0.38)); for (var i = 0; i < n; i++) { var x = (i + 0.5) / n * w - w / 2, q = L[i]; hakoOki(W, x, y, 0, 0.34, d * 0.8, 0.1, '#c9a468'); for (var k = 0; k < 9; k++) { var kx = x + ((k % 3) - 1) * 0.095, kz = (Math.floor(k / 3) - 1) * d * 0.22; if (q[1] === 'ご' || q[1] === 'に') W.geo(T.cyl8, x + (k - 4) * 0.032, y + 0.07 + (k % 2) * 0.03, -d * 0.36, 0.034, d * 0.7, 0.034, q[0], { kind: 8, rx: PI / 2 }); else if (q[1] === 'れ') W.geo(T.cyl8, kx, y + 0.09, kz, 0.085, 0.1, 0.085, q[0], { kind: 8, rx: PI / 2 }); else tama(W, kx, y + 0.1, kz, 0.05, q[0], q[1] === 'ほ' ? 1.3 : 0.9); } } },
    '魚': function (ctx, W, R, w, d, y) {
      var n = Math.max(3, Math.floor(w / 0.5)); for (var i = 0; i < n; i++) {
        var x = (i + 0.5) / n * w - w / 2, k; hakoOki(W, x, y, 0, 0.44, d * 0.84, 0.13, '#f7f8f8'); hako(W, x, y + 0.02, 0, 0.42, 0.075, d * 0.8, '#dcebf2');
        if (i % 4 === 0) for (k = 0; k < 6; k++) { var ex = x + ((k % 3) - 1) * 0.125, ez = (k < 3 ? -1 : 1) * d * 0.18; W.geo(T.ball0, ex, y + 0.12, ez, 0.06, 0.055, 0.17, '#e2572f', K8); W.geo(T.ball0, ex, y + 0.115, ez - 0.1, 0.045, 0.035, 0.07, '#f08a5a', K8); if (!SP()) [-1, 1].forEach(function (s) { sen(ctx, W, [ex, y + 0.13, ez + 0.08], [ex + s * 0.05, y + 0.2, ez + 0.17], 0.006, '#d8482a'); }); }
        else if (i % 4 === 1) for (k = 0; k < 3; k++) { var tz = (k - 1) * d * 0.25; W.geo(T.ball0, x - 0.02, y + 0.125, tz, 0.3, 0.07, 0.13, '#e98a80', K8); W.geo(T.cone8, x + 0.19, y + 0.12, tz, 0.11, 0.09, 0.03, '#d86a62', { kind: 8, rz: PI / 2 }); tama(W, x - 0.12, y + 0.155, tz + 0.02, 0.011, '#1f1a18'); }
        else if (i % 4 === 2) for (k = 0; k < 8; k++) W.geo(T.ball0, x + ((k % 4) - 1.5) * 0.095, y + 0.12, (k < 4 ? -1 : 1) * d * 0.17, 0.075, 0.04, 0.19, '#f1c64a', K8);
        else for (k = 0; k < 4; k++) { hako(W, x + (k % 2 ? 0.1 : -0.1), y + 0.095, (k < 2 ? -1 : 1) * d * 0.17, 0.12, 0.015, 0.2, '#d8b478'); W.geo(T.cyl16, x + (k % 2 ? 0.1 : -0.1), y + 0.125, (k < 2 ? -1 : 1) * d * 0.17 - 0.09, 0.1, 0.18, 0.085, k % 2 ? '#fbf6ee' : '#ec8f9c', { kind: 8, rx: PI / 2 }); }
      } },
    'もち': function (ctx, W, R, w, d, y) { kagami(W, -w * 0.36, y, -d * 0.1, 1.25); kagami(W, -w * 0.13, y, -d * 0.05, 0.95); kagami(W, w * 0.05, y, d * 0.06, 0.75); for (var i = 0; i < 5; i++) hako(W, w * 0.3, y + i * 0.028, 0, w * 0.3, 0.024, d * 0.6, i % 2 ? '#fdfaf2' : '#f6f0e2'); for (i = 0; i < 3; i++) hako(W, w * 0.3, y + 0.141, (i - 1) * d * 0.16, w * 0.3, 0.003, 0.012, '#e2dac6'); },
    '花': function (ctx, W, R, w, d, y) { var n = Math.floor(w / 0.3); for (var i = 0; i < n; i++) { var x = (i + 0.5) / n * w - w / 2, z = (i % 2 ? 0.12 : -0.12), k; W.geo(T.cyl16, x, y, z, 0.2, 0.26, 0.2, ['#5b7f8e', '#e9e4d8', '#7a5a44'][i % 3], K8); for (k = 0; k < 9; k++) { var a = k * 2.4, r = 0.03 + 0.012 * k, tx = x + Math.sin(a) * r * 1.6, tz = z + Math.cos(a) * r * 1.6, h = 0.26 + 0.22 + R() * 0.2; sen(ctx, W, [x, y + 0.22, z], [tx, y + h, tz], 0.012, '#4a6a3a'); if (i % 4 === 0) { W.geo(T.cone8, tx, y + h - 0.06, tz, 0.11, 0.2, 0.11, k % 2 ? C.matsu : C.matsu2, K8); } else if (i % 4 === 1) { tama(W, tx, y + h, tz, 0.05, '#3f7a44', 0.5); for (var j = 0; j < 4; j++) tama(W, tx + (R() - 0.5) * 0.05, y + h + 0.03 + R() * 0.03, tz + (R() - 0.5) * 0.05, 0.014, '#d8282a'); } else if (i % 4 === 2) tama(W, tx, y + h, tz, 0.06, k % 3 ? '#fbf6ee' : '#f3c93c', 0.8); else { tama(W, tx, y + h - 0.05, tz, 0.075, k % 2 ? '#f3ecef' : '#b264a2', 0.6); tama(W, tx, y + h - 0.075, tz, 0.09, '#5d8a5a', 0.45); } } } },
    'おもちゃ': function (ctx, W, R, w, d, y) {
      var i; hako(W, 0, y, -d * 0.42, w * 0.96, 0.95, 0.03, '#c79f68'); [[-0.34, '#e2412f', '#fff8e6'], [0.0, '#2f6fb4', '#f6d24a'], [0.34, '#f6d24a', '#c9281f']].forEach(function (q) { W.geo(T.box, q[0] * w, y + 0.38, -d * 0.39, 0.34, 0.44, 0.008, q[1], K8); W.geo(T.cyl16, q[0] * w, y + 0.62, -d * 0.385, 0.2, 0.01, 0.2, q[2], { kind: 8, rx: PI / 2 }); [-1, 1].forEach(function (s) { sen(ctx, W, [q[0] * w + s * 0.12, y + 0.38, -d * 0.38], [q[0] * w + s * 0.14, y + 0.12, -d * 0.36], 0.018, '#fbf6ec'); }); });
      for (i = 0; i < 6; i++) { var x = -w * 0.4 + i * 0.13; W.geo(T.cone8, x, y + 0.075, 0.02, 0.1, 0.06, 0.1, ['#d8322a', '#3b78c2', '#4a9a52'][i % 3], { kind: 8, rx: PI }); W.geo(T.cyl8, x, y + 0.06, 0.02, 0.1, 0.02, 0.1, '#f3d25a', K8); sen(ctx, W, [x, y + 0.08, 0.02], [x, y + 0.13, 0.02], 0.012, C.ki2); }
      for (i = 0; i < 4; i++) { var hx = w * 0.12 + i * 0.13; hako(W, hx, y + 0.01, 0.0, 0.1, 0.016, 0.22, i % 2 ? '#e9c98e' : '#ef9aa8'); hako(W, hx, y + 0.01, 0.16, 0.035, 0.016, 0.12, '#e0bd80'); tama(W, hx, y + 0.03, -0.02, 0.028, '#c9281f', 0.4); }
      for (i = 0; i < 5; i++) { tama(W, w * 0.14 + i * 0.1, y + 0.02, d * 0.36, 0.014, C.sumi); W.geo(T.cone8, w * 0.14 + i * 0.1, y + 0.075, d * 0.36, 0.05, 0.05, 0.05, ['#f0709a', '#f6d24a', '#5ab0e0'][i % 3], { kind: 8, rx: PI }); } },
    '福袋': function (ctx, W, R, w, d, y) { var n = Math.floor(w / 0.27); for (var i = 0; i < n * 2; i++) { var b = i >= n, x = ((i % n) + 0.5) / n * w - w / 2, z = b ? -0.14 : 0.1, h = b ? 0.36 : 0.28; hako(W, x, y, z, 0.22, h, 0.12, i % 3 === 1 ? '#fbf4e2' : '#d0312a'); hako(W, x, y + h * 0.42, z + 0.062, 0.1, 0.1, 0.003, i % 3 === 1 ? C.aka : '#f3d25a', 0); [-1, 1].forEach(function (s) { sen(ctx, W, [x + s * 0.05, y + h, z], [x + s * 0.02, y + h + 0.08, z], 0.01, '#f3e6c6'); }); } },
    'お茶': function (ctx, W, R, w, d, y) { var n = Math.floor(w / 0.17); for (var i = 0; i < n; i++) { var x = (i + 0.5) / n * w - w / 2; W.geo(T.cyl16, x, y, -0.12, 0.11, 0.19, 0.11, ['#a8322c', '#2f5a3a', '#d8ab3e'][i % 3], K8); W.geo(T.cyl16, x, y + 0.13, -0.12, 0.114, 0.04, 0.114, '#f4ecd8', K8); hako(W, x, y, 0.1, 0.12, 0.17, 0.06, i % 2 ? '#e7dcc0' : '#4f7a45'); hako(W, x, y + 0.05, 0.132, 0.07, 0.08, 0.003, '#fffdf5'); } },
    'パン': function (ctx, W, R, w, d, y) { var n = Math.floor(w / 0.3); for (var i = 0; i < n; i++) { var x = (i + 0.5) / n * w - w / 2; hako(W, x, y, 0, 0.27, 0.03, d * 0.74, '#b98a56'); for (var k = 0; k < 2; k++) { hako(W, x, y + 0.03, (k - 0.5) * d * 0.36, 0.12, 0.13, 0.2, '#e8c48a'); W.geo(T.cyl16, x, y + 0.16, (k - 0.5) * d * 0.36 - 0.1, 0.13, 0.2, 0.08, '#b3702e', { kind: 8, rx: PI / 2 }); } hako(W, x, y + 0.09, d * 0.33, 0.14, 0.03, 0.01, C.aka); } }
  };
  reg('年末の売り台', {
    setsumei: '紅白の前かけの台。"売り物": みかん・野菜・魚・もち・花・おもちゃ・福袋・お茶・パン、"札": 上の札の字、"はば"・"奥行き"',
    B: function (ctx, row) {
      var W = wakuOf(ctx, row), w = row['はば'] || 1.8, d = row['奥行き'] || 0.7, h = 0.74, R = BU.rnd(row), f = URU[row['売り物']]; dai(W, w, d, h); if (f) f(ctx, W, R, w, d, h + 0.008);
      if (row['札']) { var fw = Math.min(0.95, w * 0.62), fy = row['札の高さ'] || 1.62; [-1, 1].forEach(function (s) { hako(W, s * fw * 0.44, h, -d * 0.44, 0.03, fy - h + 0.1, 0.03, C.ki2); }); itaJi(ctx, W, row['札'], 0, fy, -d * 0.44 + 0.035, fw, 0); }
    },
    atari: atariDai(1.8, 0.7, 1.0)
  });
  function kouhaku0(W, L, D, H) {
    hako(W, 0, 0.94, -D / 2 + 0.05, L - 0.16, H - 1.02, 0.02, '#c99a62'); for (var i = 0; i < 9; i++) hako(W, (i - 4) * 0.27, 0.94, -D / 2 + 0.063, 0.01, H - 1.02, 0.004, '#a87c4e');
    hako(W, 0.55, 1.42, -D / 2 + 0.17, 1.15, 0.025, 0.2, '#a87c4e'); for (i = 0; i < 5; i++) { W.geo(T.cyl16, 0.1 + i * 0.12, 1.445, -D / 2 + 0.17, 0.08, 0.15, 0.08, i % 2 ? '#f2efe6' : '#6b7f94', K8); W.geo(T.cyl16, 0.1 + i * 0.12, 1.59, -D / 2 + 0.17, 0.035, 0.05, 0.035, i % 2 ? '#f2efe6' : '#6b7f94', K8); } for (i = 0; i < 4; i++) W.geo(T.cyl16, 0.74 + (i % 2) * 0.1 + (i > 1 ? 0.2 : 0), 1.445, -D / 2 + 0.17, 0.075, 0.08, 0.075, '#5a7a66', K8);
  }
  reg('年越しそばの屋台', {
    setsumei: '木の引き屋台(はば 2.6・奥行き 1.5)。のれん・赤ちょうちん・湯気の立つ寸胴・どんぶり・いす4つ・行灯。前 +z が お客のがわ',
    B: function (ctx, row) {
      var W = wakuOf(ctx, row), L = 2.6, D = 1.35, i, k, H = 2.25, Y = { kind: 8, kumi: KUMI, tane: 0.35 };
      [-1, 1].forEach(function (s) { W.geo(T.cyl16, s * (L / 2 + 0.05) - 0.03, 0.36, -0.1, 0.72, 0.06, 0.72, C.kiK, { kind: 8, rz: -PI / 2 }); W.geo(T.cyl16, s * (L / 2 + 0.05) - 0.045, 0.36, -0.1, 0.16, 0.09, 0.16, '#9a7a50', { kind: 8, rz: -PI / 2 }); for (k = 0; k < 4; k++) W.geo(T.box, s * (L / 2 + 0.05), 0.36, -0.1, 0.075, 0.33, 0.035, '#9a7a50', { kind: 8, rx: k * PI / 2 + 0.4 }); hako(W, s * (L / 2 - 0.3), 0, D / 2 - 0.12, 0.07, 0.34, 0.07, C.kiK); });
      hako(W, 0, 0.32, 0, L, 0.08, D, C.ki2); hako(W, 0, 0.4, D / 2 - 0.05, L - 0.04, 0.5, 0.05, '#a87c4e'); for (i = 0; i < 9; i++) hako(W, (i - 4) * 0.285, 0.41, D / 2 - 0.022, 0.012, 0.48, 0.006, C.kiK); [-1, 1].forEach(function (s) { hako(W, s * (L / 2 - 0.03), 0.4, 0, 0.05, 0.5, D - 0.05, '#a07548'); }); hako(W, 0, 0.4, -D / 2 + 0.05, L - 0.04, 0.25, 0.04, '#a07548');
      [-1, 1].forEach(function (s) { [-1, 1].forEach(function (t) { hako(W, s * (L / 2 - 0.05), 0.4, t * (D / 2 - 0.06), 0.075, H - 0.4, 0.075, C.kiK); }); });
      hikaru(5); hako(W, 0, 0.9, 0.02, L, 0.045, D - 0.1, '#c79c66'); hako(W, 0, 0.94, D / 2 + 0.12, L + 0.1, 0.05, 0.4, '#d5ae78');
      [-1, 1].forEach(function (s) { sen(ctx, W, [s * 1.1, 0.62, D / 2 - 0.02], [s * 1.1, 0.94, D / 2 + 0.26], 0.05, C.kiK); });
      [-1, 1].forEach(function (t) { for (i = 0; i < 10; i++) W.geo(T.box, (i - 4.5) * 0.31, H + 0.24, t * 0.46, 0.3, 0.035, 1.04, i % 2 ? '#7a5a40' : '#6d4f38', { kind: 5, rx: t * 0.42 }); });
      hako(W, 0, H + 0.42, 0, L + 0.56, 0.08, 0.16, '#53392a'); [-1, 1].forEach(function (t) { hako(W, 0, H - 0.05, t * (D / 2 - 0.06), L + 0.3, 0.09, 0.07, C.kiK); }); [-1, 1].forEach(function (s) { hako(W, s * (L / 2 - 0.05), H - 0.05, 0, 0.07, 0.09, D, C.kiK); W.geo(T.box, s * (L / 2 + 0.02), H + 0.02, 0, 0.03, 0.34, 0.9, '#8a6546', K8); });
      hako(W, 0, H - 0.07, 0, L - 0.1, 0.012, D - 0.15, '#f0c98c'); ctx.K.add(T.plane, W.mat(0, H - 0.075, 0, 1, 1, 1).multiply(new THREE.Matrix4().makeRotationX(PI / 2)).multiply(new THREE.Matrix4().makeScale(L - 0.14, D - 0.2, 1)), HZ.col('#f3cb8e'), Y);
      for (i = 0; i < 5; i++) { var nx = (i - 2) * 0.47; W.geo(T.box, nx, H - 0.5, D / 2 + 0.03, 0.455, 0.44, 0.012, C.ai, { kind: 8, rx: (i % 2 ? 0.05 : -0.03) }); } sen(ctx, W, [-1.22, H - 0.05, D / 2 + 0.03], [1.22, H - 0.05, D / 2 + 0.03], 0.03, '#c79c66'); ji(ctx, W, 'noren_soba', 0, H - 0.27, D / 2 + 0.06, 2.3, 0, { kumi: KUMI });
      [-1, 1].forEach(function (s) { sen(ctx, W, [s * (L / 2 + 0.16), H - 0.02, D / 2 + 0.05], [s * (L / 2 + 0.16), H - 0.14, D / 2 + 0.05], 0.014, C.sumi); chouchinN(ctx, W, s * (L / 2 + 0.18), H - 0.5, D / 2 + 0.05, 0.36, 0.72); });
      var ax = L / 2 + 0.72, az = D / 2 + 0.1; hako(W, ax, 0, az, 0.44, 0.06, 0.44, C.kiK); hako(W, ax, 0.06, az, 0.36, 0.86, 0.36, '#ffedc6'); W.geo(T.box, ax, 0.06, az, 0.362, 0.86, 0.362, '#ffe6b4', Y); [-1, 1].forEach(function (s) { [-1, 1].forEach(function (t) { hako(W, ax + s * 0.185, 0.04, az + t * 0.185, 0.03, 0.92, 0.03, C.kiK); }); }); hako(W, ax, 0.94, az, 0.46, 0.05, 0.46, C.kiK); ji(ctx, W, 'andon_soba', ax, 0.5, az + 0.187, 0.33, 0, { kumi: KUMI }); ji(ctx, W, 'andon_soba', ax + 0.187, 0.5, az, 0.33, PI / 2, { kumi: KUMI });
      itaJi(ctx, W, 'oshina', -0.62, 1.62, -D / 2 + 0.12, 0.82, 0, { kumi: KUMI });
      var y = 0.945; [[-0.86, 0.46, 0.4], [-0.34, 0.38, 0.34]].forEach(function (q) { W.geo(T.cyl16, q[0], y, -0.2, q[1], q[2], q[1], '#9ba09d', K8); W.geo(T.cyl16, q[0], y + q[2], -0.2, q[1] + 0.02, 0.02, q[1] + 0.02, '#b4b5ac', K8); W.geo(T.cyl16, q[0], y + q[2] + 0.004, -0.2, q[1] - 0.05, 0.018, q[1] - 0.05, q[0] < -0.5 ? '#6b4326' : '#efe9da', K8); [-1, 1].forEach(function (s) { hako(W, q[0] + s * (q[1] / 2 + 0.025), y + q[2] * 0.7, -0.2, 0.05, 0.03, 0.1, '#8d9296'); }); });
      [0, 1].forEach(function (j) { var tx = -0.43 + j * 0.17; W.geo(T.cyl8, tx, y + 0.33, -0.2, 0.13, 0.1, 0.13, '#c9b27a', K8); sen(ctx, W, [tx, y + 0.42, -0.16], [tx + 0.05, y + 0.66, 0.06], 0.02, C.ki2); }); sen(ctx, W, [-0.86, y + 0.38, -0.2], [-0.7, y + 0.72, -0.08], 0.018, '#8d9296');
      for (i = 0; i < 3; i++) for (k = 0; k < 5; k++) { W.geo(T.cyl16, 0.08 + i * 0.2, y + k * 0.045, -0.36, 0.175, 0.06, 0.175, k % 2 ? '#2f4f86' : '#f2efe6', K8); } for (i = 0; i < 2; i++) W.geo(T.cyl16, 0.12 + i * 0.22, y, -0.06, 0.18, 0.075, 0.18, '#f2efe6', K8);
      hako(W, 0.84, y, -0.3, 0.62, 0.02, 0.36, '#e4d6b8'); for (i = 0; i < 8; i++) { var ex = 0.62 + (i % 4) * 0.145, ez = -0.38 + Math.floor(i / 4) * 0.17; W.geo(T.ball0, ex, y + 0.045, ez, 0.07, 0.055, 0.15, '#e2b05a', K8); W.geo(T.cone8, ex, y + 0.04, ez + 0.07, 0.04, 0.05, 0.02, '#e2572f', { kind: 8, rx: PI / 2 }); }
      hako(W, 0.86, y, 0.06, 0.34, 0.012, 0.22, '#d9b880'); for (i = 0; i < 12; i++) W.geo(T.cyl8, 0.74 + (i % 6) * 0.045, y + 0.012, 0.01 + Math.floor(i / 6) * 0.07, 0.03, 0.02, 0.03, i % 3 ? '#8fc06a' : '#eef3dc', K8);
      var cy = 0.992, cz = D / 2 + 0.14; [-0.85, 0.2].forEach(function (x) { W.geo(T.cyl8, x, cy, cz - 0.06, 0.075, 0.12, 0.075, '#6b4a30', K8); for (var j = 0; j < 7; j++) sen(ctx, W, [x + (j - 3) * 0.007, cy + 0.08, cz - 0.06], [x + (j - 3) * 0.013, cy + 0.23, cz - 0.05], 0.007, '#e6cfa2'); W.geo(T.cyl8, x + 0.12, cy, cz - 0.06, 0.045, 0.09, 0.045, '#c0322a', K8); });
      [-0.5, 0.62].forEach(function (x) { W.geo(T.cyl16, x, cy, cz + 0.02, 0.18, 0.08, 0.18, '#2f4f86', K8); W.geo(T.cyl16, x, cy + 0.075, cz + 0.02, 0.16, 0.012, 0.16, '#8a5a32', K8); for (var j = 0; j < 5; j++) W.geo(T.ball0, x + Math.sin(j * 1.3) * 0.045, cy + 0.088, cz + 0.02 + Math.cos(j * 1.3) * 0.045, 0.05, 0.014, 0.024, '#cbb38c', K8); W.geo(T.ball0, x + 0.02, cy + 0.1, cz + 0.02, 0.05, 0.035, 0.11, '#e2b05a', K8); [0, 1, 2].forEach(function (j) { tama(W, x - 0.05, cy + 0.096, cz + (j - 1) * 0.025, 0.012, '#7fb85a', 0.5); }); });
      kouhaku0(W, L, D, H); hikaru(0);
      [-1, 1].forEach(function (s) { var bx = s * 0.72, bz = D / 2 + 0.78; hako(W, bx, 0.38, bz, 1.32, 0.045, 0.34, '#c79c66'); hako(W, bx, 0.425, bz, 1.2, 0.012, 0.36, '#c02a28'); [-1, 1].forEach(function (t) { hako(W, bx + t * 0.6, 0.3, bz, 0.012, 0.125, 0.36, '#c02a28'); hako(W, bx + t * 0.52, 0, bz, 0.06, 0.38, 0.28, C.ki2); }); hako(W, bx, 0.14, bz, 1.0, 0.05, 0.05, C.ki2); });
      shime(ctx, W, 0, H + 0.12, D / 2 + 0.36, 0.14);
      if (hajime(row)) { ctx.glow(W.pt(-0.5, H - 0.25, 0), 1.1, '#ffc27a', KUMI); ctx.glow(W.pt(0.6, H - 0.25, 0), 1.1, '#ffc27a', KUMI); [-1, 1].forEach(function (s) { ctx.glow(W.pt(s * (L / 2 + 0.16), H - 0.4, D / 2 + 0.05), 0.9, '#ff8a5a', KUMI); }); if (!row['光のたまりなし']) ctx.tamari(W.pt(0, 0.01, D / 2 + 0.5), 2.6, '#8a6238', KUMI); }
    },
    atari: atariDai(2.9, 1.6, 2.2)
  });
  function tent(ctx, W, L, D, iro) {
    var H = 2.3, i; [-1, 1].forEach(function (s) { [-1, 1].forEach(function (t) { hako(W, s * L / 2, 0, t * D / 2, 0.05, H, 0.05, '#c3c8cb'); hako(W, s * L / 2, 0, t * D / 2, 0.24, 0.12, 0.24, '#8f9498'); }); });
    var n = 8, sl = Math.atan2(0.55, D / 2), hy = Math.hypot(0.55, D / 2) + 0.06; [-1, 1].forEach(function (t) { for (i = 0; i < n; i++) { W.geo(T.box, (i + 0.5) / n * L - L / 2, H + 0.26, t * D / 4, L / n + 0.004, 0.025, hy, i % 2 ? '#fbf7ee' : iro, { kind: 5, rx: t * sl }); hako(W, (i + 0.5) / n * L - L / 2, H - 0.24, t * (D / 2 + 0.03), L / n + 0.004, 0.27, 0.014, i % 2 ? '#fbf7ee' : iro); } });
    kouhaku(W, 0, 0.05, -D / 2 + 0.03, L - 0.06, H - 0.15, 0);
    return H;
  }
  reg('福引き所', {
    setsumei: '紅白のテント(3.4×2.4)・がらがら(八角の箱)・当たりの鐘・賞品の棚・当たりの表',
    B: function (ctx, row) {
      var W = wakuOf(ctx, row), L = 3.4, D = 2.4, i, k, H = tent(ctx, W, L, D, C.aka); itaJi(ctx, W, 'fukubiki', 0, H + 0.12, D / 2 + 0.16, 2.3, 0, { kumi: KUMI });
      var W2 = WK(ctx, W.pt(0, 0, 0.55).x, W.pt(0, 0, 0).y, W.pt(0, 0, 0.55).z, BU.muki(row['向き'])); hikaru(5); kouhaku(W, 0, 0.05, -D / 2 + 0.06, L - 0.1, H - 0.17, 0); dai(W2, 2.5, 0.7, 0.74); var y = 0.75;
      [-1, 1].forEach(function (s) { W2.geo(T.box, s * 0.27, y, 0, 0.04, 0.42, 0.22, '#a5763f', K8); hako(W2, s * 0.27, y, 0, 0.08, 0.04, 0.42, '#8b6032'); }); W2.geo(T.cyl8, -0.225, y + 0.4, 0, 0.37, 0.45, 0.37, '#c39350', { kind: 8, rz: -PI / 2 }); (function () { var c = y + 0.4; for (k = 0; k < 8; k++) { var a = k * PI / 4; W2.geo(T.box, 0, c + Math.cos(a) * 0.175, Math.sin(a) * 0.175, 0.46, 0.03, 0.155, k % 2 ? '#d0a05c' : '#c39350', { kind: 8, rx: a }); } [-1, 1].forEach(function (s) { W2.geo(T.cyl8, s * 0.235 - 0.01, c, 0, 0.4, 0.02, 0.4, '#dcb06c', { kind: 8, rz: -PI / 2 }); }); W2.geo(T.cyl8, 0.25, c, 0, 0.03, 0.14, 0.03, '#5b4231', { kind: 8, rz: -PI / 2 }); sen(ctx, W2, [0.38, c, 0], [0.38, c + 0.16, 0.06], 0.025, '#5b4231'); sen(ctx, W2, [0.38, c + 0.16, 0.06], [0.48, c + 0.16, 0.06], 0.035, C.aka); hako(W2, 0, c - 0.02, 0.215, 0.05, 0.05, 0.02, C.sumi); })();
      hako(W2, 0, y, 0.26, 0.34, 0.02, 0.16, '#c8322c'); [['#f6f3ea', -0.1], ['#4a9a52', -0.02], ['#f6f3ea', 0.07], ['#d8ab3e', 0.12]].forEach(function (q) { tama(W2, q[1], y + 0.035, 0.27, 0.016, q[0]); });
      W2.geo(T.cone8, -0.66, y + 0.02, 0, 0.17, 0.2, 0.17, '#d8ab3e', K8); W2.geo(T.cyl8, -0.66, y + 0.2, 0, 0.035, 0.13, 0.035, C.kiK, K8); hako(W2, 0.86, y, 0, 0.36, 0.16, 0.24, '#fffaf0'); hako(W2, 0.86, y + 0.16, 0, 0.14, 0.004, 0.03, C.sumi); for (i = 0; i < 4; i++) hako(W2, -1.0 + i * 0.012, y + i * 0.004, 0.1, 0.16, 0.004, 0.08, i % 2 ? '#f7d3dc' : '#fbf0c8', i * 0.1);
      [0.55, 1.05, 1.5].forEach(function (h) { hako(W, 0, h, -D / 2 + 0.36, 2.7, 0.03, 0.42, '#c79c66'); }); [-1, 0, 1].forEach(function (s) { hako(W, s * 1.33, 0, -D / 2 + 0.36, 0.04, 1.55, 0.4, '#a87c4e'); }); var sz = -D / 2 + 0.36;
      for (i = 0; i < 4; i++) { hako(W, -1.0 + i * 0.27, 0.58, sz, 0.23, 0.34, 0.16, '#f3ead2'); hako(W, -1.0 + i * 0.27, 0.68, sz + 0.082, 0.12, 0.13, 0.003, C.aka); hako(W, 0.36 + i * 0.25, 0.58, sz, 0.23, 0.22, 0.32, '#e0a050'); hako(W, 0.36 + i * 0.25, 0.64, sz + 0.162, 0.13, 0.09, 0.003, '#fff3cf'); }
      for (i = 0; i < 3; i++) { hako(W, -1.0 + i * 0.36, 1.08, sz, 0.32, 0.08, 0.3, '#f8f8f6'); W.geo(T.ball0, -1.0 + i * 0.36, 1.18, sz, 0.28, 0.06, 0.12, '#c98a76', K8); } for (i = 0; i < 7; i++) W.geo(T.cyl8, 0.2 + i * 0.16, 1.08, sz, 0.12, 0.2, 0.12, ['#2f5a3a', '#a8322c', '#d8ab3e'][i % 3], K8); for (i = 0; i < 14; i++) hako(W, -1.2 + i * 0.185, 1.53, sz + (i % 2) * 0.06, 0.14, 0.12 + (i % 3) * 0.03, 0.06, ['#f0709a', '#f6d24a', '#5ab0e0', '#7ac06a', '#e2572f'][i % 5]); for (i = 0; i < 3; i++) daruma(ctx, W, -0.5 + i * 0.5, 1.53, sz + 0.12, 0.2, 0);
      hikaru(0); hako(W, L / 2 + 0.42, 0, D / 2 - 0.1, 0.05, 1.7, 0.05, C.ki2); itaJi(ctx, W, 'fukubiki_hyou', L / 2 + 0.42, 1.28, D / 2 - 0.05, 0.72, 0); [-1, 1].forEach(function (s) { sen(ctx, W, [L / 2 + 0.42, 0.5, D / 2 - 0.12], [L / 2 + 0.42 + s * 0.25, 0, D / 2 - 0.35], 0.03, C.ki2); });
      if (hajime(row)) { ctx.glow(W.pt(0, H - 0.3, 0.3), 1.2, '#ffcf90', KUMI); ctx.tamari(W.pt(0, 0.01, D / 2 + 0.7), 3.0, '#8a6238', KUMI); }
    },
    atari: atariDai(3.4, 2.4, 2.3)
  });
  reg('だるま落とし大会', {
    setsumei: '赤い毛せんの舞台(3.6×2.6・高さ 0.2)・大きな だるま落とし(だるま+5段。"段": 残っている段の数、"ずれ": true で まん中の段が 半分とび出した形)・木づち・小さなだるまの賞品・あそび方の札・紅白幕',
    B: function (ctx, row) {
      var W = wakuOf(ctx, row), L = 3.6, D = 2.6, i, y = 0.2, IRO = ['#3b78c2', '#f2c638', '#4a9a52', '#ee7d2c', '#8a5ab0'], n = row['段'] != null ? row['段'] : 5, x0 = -0.35;
      hako(W, 0, 0, 0, L, 0.17, D, C.ki2); K8.kumi = 5; hako(W, 0, 0.17, 0, L + 0.02, 0.03, D + 0.02, '#9c2422'); K8.kumi = 0; [-1, 1].forEach(function (s) { hako(W, s * (L / 2 - 0.05), 0.201, 0, 0.05, 0.002, D - 0.05, '#f3e2b0'); }); hako(W, 0, 0, D / 2 + 0.16, 1.0, 0.1, 0.3, C.ki);
      hikaru(5);
      [-1, 1].forEach(function (s) { hako(W, s * (L / 2 + 0.06), 0, -D / 2 - 0.04, 0.07, 2.35, 0.07, C.kiK); }); hako(W, 0, 2.28, -D / 2 - 0.04, L + 0.3, 0.07, 0.07, C.kiK); kouhaku(W, 0, 0.3, -D / 2, L, 1.5, 0); itaJi(ctx, W, 'daruma_kanban', 0, 2.06, -D / 2 + 0.05, 2.7, 0, { kumi: KUMI }); [-1, 1].forEach(function (s) { chouchin(ctx, W, s * (L / 2 + 0.06), 1.95, -D / 2 + 0.2, 0.36, C.aka, 'choujin_s', 0); });
      W.geo(T.cyl16, x0, y, 0.1, 0.86, 0.06, 0.86, '#d9b478', K8); for (i = 0; i < n; i++) { var dx = row['ずれ'] && i === 1 ? 0.3 : (i % 2 ? 0.006 : -0.004), yy = y + 0.06 + i * 0.17; W.geo(T.cyl16, x0 + dx, yy + 0.012, 0.1, 0.56, 0.146, 0.56, IRO[i], K8); W.geo(T.cyl16, x0 + dx, yy, 0.1, 0.53, 0.17, 0.53, IRO[i], K8); W.geo(T.cyl16, x0 + dx, yy + 0.075, 0.1, 0.564, 0.018, 0.564, '#fff6e0', K8); } daruma(ctx, W, x0, y + 0.06 + n * 0.17, 0.1, 0.56, 0);
      W.geo(T.cyl16, 0.52, y + 0.11, 0.35, 0.21, 0.4, 0.21, '#d9b478', { kind: 8, rz: -PI / 2 }); [0.52, 0.89].forEach(function (x) { W.geo(T.cyl16, x, y + 0.11, 0.35, 0.22, 0.03, 0.22, C.aka, { kind: 8, rz: -PI / 2 }); }); sen(ctx, W, [0.72, y + 0.11, 0.4], [0.84, y + 0.04, 1.12], 0.05, '#b98f5e');
      var W2 = WK(ctx, W.pt(1.15, 0, -0.62).x, W.pt(0, 0, 0).y + 0.2, W.pt(1.15, 0, -0.62).z, BU.muki(row['向き'])); dai(W2, 1.15, 0.6, 0.5); [-0.32, 0.12].forEach(function (x) { for (i = 0; i < 5; i++) W2.geo(T.cyl16, x, 0.51 + i * 0.045, 0.08, 0.13, 0.042, 0.13, IRO[i], K8); daruma(ctx, W2, x, 0.735, 0.08, 0.14, 0); W2.geo(T.cyl8, x + 0.12, 0.54, 0.14, 0.05, 0.1, 0.05, '#d9b478', { kind: 8, rz: -PI / 2 }); }); [0.34, 0.46].forEach(function (x, j) { daruma(ctx, W2, x, 0.51, -0.1 + j * 0.16, 0.2, 0, j ? '#e8b83a' : null); });
      var W3 = WK(ctx, W.pt(-1.35, 0, -0.75).x, W.pt(0, 0, 0).y + 0.2, W.pt(-1.35, 0, -0.75).z, BU.muki(row['向き'])); [0, 1, 2].forEach(function (s) { hako(W3, 0, 0, -0.26 + s * 0.2, 0.8, 0.62 - s * 0.2, 0.2, '#c02a28'); for (i = 0; i < 4 - (s === 2 ? 1 : 0); i++) daruma(ctx, W3, (i - (s === 2 ? 1 : 1.5)) * 0.2, 0.62 - s * 0.2, -0.25 + s * 0.2, 0.17 - s * 0.015, 0, ['#cf2c25', '#e8b83a', '#f4efe4', '#cf2c25'][(i + s) % 4]); });
      hikaru(0); itaJi(ctx, W, 'daruma_kimari', L / 2 + 0.55, 1.22, 0.75, 0.62, -0.25); [-1, 1].forEach(function (s) { sen(ctx, W, [L / 2 + 0.55 + s * 0.22, 1.5, 0.71], [L / 2 + 0.55 + s * 0.27, 0, 0.62], 0.035, C.ki2); }); sen(ctx, W, [L / 2 + 0.55, 1.45, 0.69], [L / 2 + 0.6, 0, 0.18], 0.035, C.ki2);
      if (hajime(row)) { ctx.glow(W.pt(-1.86, 1.95, -1.1), 0.9, '#ff9a66', KUMI); ctx.glow(W.pt(1.86, 1.95, -1.1), 0.9, '#ff9a66', KUMI); ctx.tamari(W.pt(0, 0.01, D / 2 + 1.0), 3.0, '#8a6238', KUMI); }
    },
    atari: atariDai(3.6, 2.6, 0.2)
  });
  reg('漁船の大漁旗', {
    setsumei: '"船": minato.json の漁船の id。へさき → 船の上の さお → とも へ 綱をわたし、三角の小旗と 大漁旗。へさきに 松と しめ縄(お正月の船)',
    B: function (ctx, row) {
      var F = HZ.S.byId && HZ.S.byId[row['船']]; if (!F) return; var L = F['長さ'], w = F['幅'], y0 = row['水面'] != null ? row['水面'] : 0.35, W = WK(ctx, F.x, y0, F.z, BU.muki(F['向き'])), IRO = ['#d8322a', '#f6d24a', '#2f6fb4', '#fbf6ec', '#4a9a52', '#ee7d2c'], i;
      var top = row['さお'] || 5.6, mx = row['さおの場所'] != null ? row['さおの場所'] : -L * 0.1, bow = [L / 2 - 0.25, row['へさき'] || 1.75, 0], st = [-L / 2 + 0.3, row['とも'] || 1.5, 0]; sen(ctx, W, [mx, 1.1, 0], [mx, top, 0], 0.07, '#e9e4d6');
      [[bow, 1], [st, -1]].forEach(function (q) { var a = [mx, top, 0], b = q[0], n = Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]) / 0.42), p = null; for (i = 0; i <= n; i++) { var t = i / n, c = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 0.35 * 4 * t * (1 - t) * 0.5, 0]; if (p) sen(ctx, W, p, c, 0.016, '#e9e4d6'); if (i > 0 && i < n) W.geo(T.cone8, c[0], c[1], 0.02 * (i % 3 - 1), 0.3, 0.36, 0.02, IRO[i % 6], { kind: 8, rx: PI + (i % 3 - 1) * 0.12 }); p = c; } });
      var fw = 1.9; ji(ctx, W, 'tairyou', mx + (row['旗の向き'] === -1 ? -1 : 1) * (fw / 2 + 0.06), top - 0.72, 0.01, fw, 0, { ura: true }); sen(ctx, W, [-L / 2 + 0.5, 1.2, w * 0.3], [-L / 2 + 0.35, 3.3, w * 0.3], 0.04, '#c79c66'); ji(ctx, W, 'tairyou', -L / 2 + 0.36 - 0.6, 2.85, w * 0.3, 1.15, 0, { ura: true });
      var R = BU.rnd(row); matsu(W, R, L / 2 - 0.35, bow[1] + 0.15, 0.03, 1.4); matsu(W, R, L / 2 - 0.35, bow[1] + 0.15, -0.1, 1.4); shime(ctx, WK(ctx, W.pt(L / 2 - 0.55, 0, 0).x, y0, W.pt(L / 2 - 0.55, 0, 0).z, BU.muki(F['向き']) + PI / 2), 0, bow[1] - 0.12, 0.3, 0.16);
    }
  });
  reg('初日の出の席', {
    setsumei: '港の広場の 立て札(初日の出)・ふるまいの台(お茶の大やかん・紙コップ・みかん)・毛布のかごと 長いす。"物": ["札", "台", "毛布"]',
    B: function (ctx, row) {
      var W = wakuOf(ctx, row), M = row['物'] || ['札', '台', '毛布'], i;
      if (M.indexOf('札') >= 0) { [-1, 1].forEach(function (s) { hako(W, s * 0.5, 0, 0, 0.07, 1.62, 0.07, C.ki2); }); itaJi(ctx, W, 'hinode_fuda', 0, 1.22, 0.06, 1.2, 0); hako(W, 0, 1.62, 0.02, 1.42, 0.05, 0.22, C.kiK); shime(ctx, W, 0, 1.78, 0.1, 0.09); }
      if (M.indexOf('台') >= 0) { var D2 = WK(ctx, W.pt(2.0, 0, 0).x, W.pt(0, 0, 0).y, W.pt(2.0, 0, 0).z, BU.muki(row['向き'])); dai(D2, 1.6, 0.65, 0.72); [-0.5, -0.12].forEach(function (x, j) { D2.geo(T.cyl16, x, 0.73, -0.05, 0.28, 0.24, 0.28, j ? '#d8b04a' : '#c3a03e', K8); D2.geo(T.ball0, x, 0.97, -0.05, 0.27, 0.12, 0.27, '#cfa848', K8); tama(D2, x, 1.05, -0.05, 0.025, C.sumi); sen(ctx, D2, [x + 0.12, 0.82, -0.05], [x + 0.25, 0.98, -0.05], 0.035, '#c3a03e'); [-1, 1].forEach(function (s) { sen(ctx, D2, [x + s * 0.12, 0.97, -0.05], [x + s * 0.09, 1.14, -0.05], 0.014, C.sumi); }); sen(ctx, D2, [x - 0.09, 1.14, -0.05], [x + 0.09, 1.14, -0.05], 0.03, C.kiK); }); for (i = 0; i < 4; i++) D2.geo(T.cyl8, 0.2 + i * 0.1, 0.73, -0.14, 0.075, 0.2 + (i % 2) * 0.05, 0.075, '#fbf8f0', K8); for (i = 0; i < 5; i++) D2.geo(T.cyl8, 0.18 + i * 0.11, 0.73, 0.12, 0.07, 0.085, 0.07, '#fbf8f0', K8); hakoOki(D2, 0.66, 0.73, -0.02, 0.26, 0.4, 0.08, '#c79c66'); for (i = 0; i < 9; i++) tama(D2, 0.58 + (i % 3) * 0.08, 0.79, -0.14 + Math.floor(i / 3) * 0.11, 0.038, '#f08a1c', 0.85); }
      if (M.indexOf('毛布') >= 0) { var x0 = -1.7; hako(W, x0, 0.36, 0, 1.4, 0.045, 0.36, '#c79c66'); [-1, 1].forEach(function (s) { hako(W, x0 + s * 0.55, 0, 0, 0.06, 0.36, 0.32, C.ki2); }); [['#b8433a', 0], ['#e9dfc8', 1], ['#3f6a8c', 2]].forEach(function (q) { W.geo(T.box, x0 - 0.35, 0.405 + q[1] * 0.075, 0, 0.5, 0.07, 0.33, q[0], K8); hako(W, x0 - 0.35, 0.42 + q[1] * 0.075, 0.166, 0.5, 0.012, 0.006, '#fbf6ec'); }); W.geo(T.cyl16, x0 + 0.42, 0.405, 0, 0.1, 0.28, 0.1, '#8c2f2a', K8); W.geo(T.cyl16, x0 + 0.42, 0.685, 0, 0.085, 0.05, 0.085, '#d8dcdf', K8); }
    }
  });
  HZ.nakaTashi = HZ.nakaTashi || {};
  HZ.nakaTashi.arashi = function (o) {
    var L = o.kL, R0 = o.kR, S0 = o.kC, J = o.J, i, k;
    function P(c, x) { var r = { c: c, sita: 0.1, kado: 0.003 }; for (var q in x || {}) r[q] = x[q]; return r; }
    function mochi(B, u, y, v, s) {
      B.box(u, y, v, 0.17 * s, 0.1 * s, 0.17 * s, P('#e6cf9e')); B.tsutsu(u, y + 0.03 * s, v - 0.087 * s, 0.022 * s, 0.04 * s, P('#7a5a38', { n: 8 })); B.box(u, y + 0.1 * s, v, 0.29 * s, 0.018 * s, 0.29 * s, P('#ead7ac')); B.box(u, y + 0.118 * s, v, 0.25 * s, 0.003, 0.25 * s, P('#fffdf6', { ry: 0.785 }));
      [-1, 1].forEach(function (q) { B.box(u + q * 0.1 * s, y + 0.06 * s, v - 0.15 * s, 0.045 * s, 0.11 * s, 0.003, P('#fffdf6')); B.box(u + q * 0.1 * s, y + 0.1 * s, v - 0.152 * s, 0.045 * s, 0.02 * s, 0.003, P(C.aka)); });
      B.tama(u, y + 0.163 * s, v, 0.118 * s, 0.046 * s, 0.118 * s, P('#fdfaf2')); B.tama(u, y + 0.236 * s, v, 0.086 * s, 0.038 * s, 0.086 * s, P('#fdfaf2')); B.tama(u, y + 0.3 * s, v, 0.036 * s, 0.033 * s, 0.036 * s, P(C.daidai)); B.tsutsu(u, y + 0.33 * s, v, 0.004, 0.014 * s, P('#5a6a34', { n: 5 })); B.box(u + 0.022 * s, y + 0.338 * s, v, 0.045 * s, 0.003, 0.022 * s, P('#3f7a3c', { rz: 0.35 }));
    }
    L.kawari('shougatsu'); L.toki();
    mochi(L, 9.33, 0.425, 6.0, 1.15);
    (function () { var x = 9.95, yy = 0.98, z = 5.845, r = 0.075; for (var a = 0; a < 16; a++) L.tama(x + Math.sin(a / 8 * PI) * r, yy + Math.cos(a / 8 * PI) * r, z, 0.02, 0.02, 0.013, P(a % 2 ? C.wara : '#c6a55c', { n: 8 })); L.tama(x, yy, z - 0.014, 0.024, 0.024, 0.018, P(C.daidai, { n: 10 })); [-1, 1].forEach(function (q) { L.tama(x + q * 0.035, yy + 0.02, z - 0.008, 0.032, 0.011, 0.006, P(C.matsu2, { n: 8 })); for (var g = 0; g < 2; g++) L.box(x + q * (0.03 + g * 0.012), yy - 0.115 - g * 0.03, z - 0.013, 0.024, 0.034, 0.002, P('#fffdf6', { kado: 0 })); L.box(x + q * 0.008, yy - 0.2, z, 0.01, 0.13, 0.01, P(C.wara, { rz: q * 0.12 })); }); L.box(x, yy + 0.052, z - 0.012, 0.06, 0.013, 0.004, P(C.aka)); })();
    L.box(8.16, 0.425, 6.05, 0.2, 0.012, 0.18, P('#7a2a26')); L.tsutsu(8.16, 0.437, 6.05, 0.045, 0.15, P('#2f5f86', { r2: 0.052, n: 14 })); L.tsutsu(8.16, 0.587, 6.05, 0.036, 0.02, P('#e9e4d6', { r2: 0.04, n: 14 }));
    [[-0.1, 0.3, 0.02], [0.02, 0.36, 0.05], [0.12, 0.27, 0.0], [0.06, 0.2, -0.05], [-0.06, 0.2, -0.05]].forEach(function (q, n) {
      L.box(8.16 + q[0] * 0.5, 0.59, 6.05 + q[2] * 0.5, 0.008, q[1], 0.008, P('#6d5442', { rz: -q[0] * 2.2, rx: q[2] * 2 }));
      for (k = 0; k < 4; k++) L.tama(8.16 + q[0] * (0.7 + k * 0.17), 0.6 + q[1] * (0.62 + k * 0.13), 6.05 + q[2] * (0.7 + k * 0.15), 0.045 - k * 0.005, 0.03, 0.04, P(k % 2 ? C.matsu : C.matsu2, { n: 8 }));
      if (n > 1) for (k = 0; k < 5; k++) L.tama(8.16 + q[0] * 0.7 + (k - 2) * 0.017, 0.66 + (k % 3) * 0.022, 6.0 + q[2] * 0.3, 0.011, 0.011, 0.011, P('#d4282a', { n: 7 }));
    });
    [[-0.045, '#fbf6ee'], [0.045, '#f3c93c']].forEach(function (q) { L.tama(8.16 + q[0], 0.665, 5.995, 0.036, 0.034, 0.028, P(q[1], { n: 10 })); });
    [[0, 0.52], [0.16, 0.44], [-0.14, 0.4]].forEach(function (q, n) { var pu = 8.05, py = 2.1, pv = 6.17; for (i = 1; i <= 7; i++) { var t = i / 7, nu = 8.05 + q[0] * t * 1.6 + 0.24 * t, ny = 2.1 + 0.1 * Math.sin(t * 2.4) - q[1] * t * t, nv = 6.17 - 0.1 * Math.sin(t * 2.6) - n * 0.012; var dl = Math.hypot(nu - pu, ny - py); L.box((nu + pu) / 2, (ny + py) / 2 - dl / 2, (nv + pv) / 2, 0.006, dl, 0.006, P('#6d5442', { rz: Math.atan2(nu - pu, py - ny) })); L.tama(nu, ny, nv, 0.017, 0.017, 0.017, P(['#f0a4b4', '#fffaf0', '#f8e2a0'][(i + n) % 3], { n: 8 })); pu = nu; py = ny; pv = nv; } });
    L.box(10.28, 0.03, 3.3, 0.2, 0.4, 0.42, P('#f1efe9', { ry: 0.0 })); L.box(10.175, 0.09, 3.3, 0.012, 0.14, 0.34, P('#4a5056')); for (i = 0; i < 5; i++) L.box(10.168, 0.105 + i * 0.024, 3.3, 0.006, 0.006, 0.33, P('#c9cdd0', { sita: 0 })); L.box(10.28, 0.43, 3.24, 0.1, 0.006, 0.12, P('#dcd8cd')); L.kage(10.28, 3.3, 0.35, 0.55, 0, 0.22);
    var tu = 5.6, tv = 4.675, y = 0.705, NURI = '#7a1f22', KURO = '#2c2426';
    function juu(u, v, ry) { L.box(u, y, v, 0.25, 0.012, 0.25, P(NURI, { ry: ry })); [[0, 0.119, 0.25, 0.012], [0, -0.119, 0.25, 0.012], [0.119, 0, 0.012, 0.25], [-0.119, 0, 0.012, 0.25]].forEach(function (q) { var c = Math.cos(ry), s = Math.sin(ry); L.box(u + q[0] * c + q[1] * s, y, v - q[0] * s + q[1] * c, q[2], 0.065, q[3], P(KURO, { ry: ry })); }); }
    L.toki(J.asa);
    juu(tu - 0.36, tv + 0.02, 0.04); juu(tu - 0.07, tv - 0.02, -0.03); juu(tu + 0.22, tv + 0.03, 0.05);
    for (i = 0; i < 8; i++) L.tama(tu - 0.42 + (i % 4) * 0.028, y + 0.045, tv - 0.05 + Math.floor(i / 4) * 0.03, 0.014, 0.013, 0.014, P('#2b2324', { n: 8 }));
    for (i = 0; i < 5; i++) L.box(tu - 0.44 + i * 0.042, y + 0.02, tv + 0.075, 0.03, 0.036, 0.075, P(i % 2 ? '#fbf6ee' : '#ec8f9c', { kado: 0.012 }));
    for (i = 0; i < 3; i++) L.tsutsu(tu - 0.29, y + 0.02 + 0, tv - 0.05 + i * 0.05, 0.022, 0.045, P('#f0c850', { n: 12, ct: '#e0a838' }));
    for (i = 0; i < 4; i++) { L.tama(tu - 0.14 + i * 0.047, y + 0.05, tv - 0.05, 0.02, 0.018, 0.055, P('#e2572f', { n: 10 })); L.tama(tu - 0.14 + i * 0.047, y + 0.045, tv + 0.01, 0.014, 0.01, 0.024, P('#f08a5a', { n: 8 })); }
    for (i = 0; i < 6; i++) L.tama(tu - 0.145 + (i % 3) * 0.07, y + 0.045, tv + 0.05 + Math.floor(i / 3) * 0.035, 0.03, 0.014, 0.014, P('#f1c64a', { n: 8 }));
    for (i = 0; i < 4; i++) L.tsutsu(tu + 0.15 + (i % 2) * 0.06, y + 0.02, tv - 0.045 + Math.floor(i / 2) * 0.06, 0.026, 0.032, P('#e9dcc0', { n: 10, ct: '#f3ead6' }));
    L.tsutsu(tu + 0.47, y, tv - 0.14, 0.085, 0.045, P('#e9e4d6', { r2: 0.1, n: 14 })); for (i = 0; i < 6; i++) L.tama(tu + 0.44 + (i % 3) * 0.03, y + 0.05, tv - 0.16 + Math.floor(i / 3) * 0.035, 0.02, 0.018, 0.02, P(i % 2 ? '#e2662a' : '#8a6a4a', { n: 8 }));
    [0, 1].forEach(function (q) { L.box(tu + 0.43 + q * 0.014, y + 0.002, tv + 0.16, 0.006, 0.006, 0.24, P('#c9a468', { ry: 0.5 })); }); L.box(tu + 0.2, y + 0.004, tv + 0.27, 0.27, 0.012, 0.05, P(KURO, { ry: 0.02 }));
    L.toki(J.hiru | J.yuugata | o.YORU);
    for (i = 0; i < 3; i++) L.box(tu + 0.3, y + i * 0.068, tv - 0.12, 0.25, 0.063, 0.25, P(i % 2 ? '#341f22' : KURO)); L.box(tu + 0.3, y + 0.204, tv - 0.12, 0.262, 0.022, 0.262, P(NURI)); L.box(tu + 0.3, y + 0.2265, tv - 0.12, 0.264, 0.002, 0.018, P(C.kin)); L.box(tu + 0.3, y + 0.2265, tv - 0.12, 0.018, 0.002, 0.264, P(C.kin)); [-1, 1].forEach(function (q) { L.tama(tu + 0.3 + q * 0.03, y + 0.238, tv - 0.12, 0.026, 0.008, 0.014, P(q > 0 ? C.aka : '#fffaf0', { n: 8 })); });
    L.toki(J.hiru);
    [[-0.38, -0.2], [-0.05, -0.24], [-0.35, 0.22], [0.05, 0.24], [0.42, 0.18]].forEach(function (q) { L.tsutsu(tu + q[0], y, tv + q[1], 0.05, 0.008, P('#b98a56', { n: 14 })); L.tsutsu(tu + q[0], y + 0.008, tv + q[1], 0.026, 0.06, P('#dfe7e2', { r2: 0.036, n: 14, ct: '#a9b65a' })); }); L.tama(tu - 0.18, y + 0.065, tv, 0.07, 0.058, 0.07, P('#6b4a3a')); L.tsutsu(tu - 0.18, y + 0.115, tv, 0.03, 0.012, P('#5a3c2e', { n: 10 })); L.box(tu - 0.1, y + 0.07, tv, 0.07, 0.016, 0.016, P('#6b4a3a', { rz: 0.4 }));
    var ZT = o.sugoroku, lu = ZT ? ZT[0] - 0.31 : 8.9, lv = ZT ? ZT[1] + 0.5 : 4.5, ly = 0.3555; L.toki(); L.tsutsu(lu + 0.36, ly, lv - 0.17, 0.085, 0.045, P('#c79c66', { r2: 0.11, n: 14, ct: '#a87c4e' })); [[0, 0], [0.055, 0.02], [-0.05, 0.03], [0.01, -0.055], [0.02, 0.06]].forEach(function (q, n) { L.tama(lu + 0.36 + q[0], ly + (n ? 0.052 : 0.085), lv - 0.17 + q[1], 0.034, 0.028, 0.034, P(n % 2 ? '#f7a030' : '#f08a1c', { n: 10 })); });
    L.kawari('card'); L.toki();
    function card(u, v, ry, n) { var c = Math.cos(ry), s = Math.sin(ry); function at(a, b) { return [u + a * c + b * s, v - a * s + b * c]; } L.box(u, ly + n * 0.0012, v, 0.1, 0.0012, 0.148, P('#fffdf6', { ry: ry, sita: 0, kado: 0 })); if (n < 0) return; var h = ly + n * 0.0012 + 0.0014, q; for (var j = 0; j < 3; j++) { q = at(0, 0.03 - j * 0.028); L.box(q[0], h, q[1], 0.062 - j * 0.012, 0.0004, 0.004, P('#4a4650', { ry: ry, sita: 0, kado: 0 })); } for (j = 0; j < 5; j++) { q = at(0.028 + Math.sin(j * 1.257) * 0.009, -0.052 + Math.cos(j * 1.257) * 0.009); L.tama(q[0], h, q[1], 0.0065, 0.0008, 0.0065, P(['#e0607a', '#f0a030', '#5a8ac8'][Math.abs(Math.round(u * 40)) % 3], { n: 7 })); } q = at(0.028, -0.052); L.tama(q[0], h + 0.0004, q[1], 0.004, 0.0008, 0.004, P('#f3cf57', { n: 6 })); }
    card(lu - 0.1, lv - 0.215, -0.2, 2); card(lu - 0.2, lv + 0.2, -0.1, 1); card(lu + 0.02, lv + 0.2, 0.05, 2); card(lu + 0.13, lv - 0.2, 0.5, 0); card(lu + 0.02, lv - 0.21, 0.28, 1);
    for (i = 0; i < 7; i++) L.box(lu + 0.4, ly + i * 0.0014, lv + 0.17, 0.1, 0.0012, 0.148, P(i % 2 ? '#fffdf6' : '#f4efe2', { ry: 0.06 * (i % 3 - 1), sita: 0, kado: 0 }));
    ['#d8322a', '#f0a030', '#4a9a52', '#3b78c2', '#e0607a'].forEach(function (c, n) { L.box(lu + 0.2 + n * 0.02, ly + 0.0002, lv + 0.02 + n * 0.012, 0.007, 0.007, 0.13, P(c, { ry: 0.5 + n * 0.13, kado: 0 })); }); L.box(lu - 0.08, ly + 0.0002, lv + 0.12, 0.009, 0.009, 0.135, P('#26406e', { ry: -0.8 }));
    [-1, 1].forEach(function (q) { L.box(lu - 0.42, ly + 0.0002, lv - 0.18, 0.012, 0.004, 0.16, P('#c9ced2', { ry: q * 0.16, kado: 0 })); L.tsutsu(lu - 0.42 + q * 0.026, ly, lv - 0.09, 0.02, 0.007, P(C.aka, { n: 12 })); }); L.tsutsu(lu - 0.3, ly, lv - 0.22, 0.028, 0.02, P('#e0607a', { n: 14, ct: '#fbeef0' })); L.box(lu - 0.25, ly + 0.0002, lv - 0.24, 0.1, 0.002, 0.014, P('#e0607a', { ry: 0.3, kado: 0 }));
    R0.kawari('shougatsu'); R0.toki(); mochi(R0, 1.0, 0.93, 2.56, 0.62); R0.tsutsu(0.52, 0.93, 2.55, 0.032, 0.1, P('#f4efe2', { n: 12 })); for (i = 0; i < 6; i++) { R0.tama(0.52 + Math.sin(i * 2.4) * 0.045, 1.08 + (i % 3) * 0.035, 2.55 + Math.cos(i * 2.4) * 0.02, 0.04, 0.03, 0.03, P(i % 2 ? C.matsu : C.matsu2, { n: 8 })); R0.tama(0.5 + (i % 3) * 0.02, 1.06 + Math.floor(i / 3) * 0.02, 2.6, 0.01, 0.01, 0.01, P('#d4282a', { n: 6 })); }
    if (S0) { S0.kawari('shougatsu&!to_aku'); S0.toki(); var su = -0.185, sy = 1.55, sv = 3.27, r = 0.125; for (i = 0; i < 18; i++) { var a = i / 18 * PI * 2; S0.tama(su, sy + Math.cos(a) * r, sv + Math.sin(a) * r, 0.02, 0.034, 0.034, P(i % 2 ? C.wara : '#c6a55c', { n: 8 })); } S0.tama(su - 0.022, sy, sv, 0.03, 0.038, 0.038, P(C.daidai, { n: 10 })); [-1, 1].forEach(function (q) { S0.tama(su - 0.012, sy + 0.03, sv + q * 0.055, 0.008, 0.016, 0.05, P(C.matsu2, { n: 8 })); for (k = 0; k < 3; k++) S0.box(su - 0.022, sy - 0.17 - k * 0.045, sv + q * (0.05 + (k % 2) * 0.018), 0.003, 0.05, 0.036, P('#fffdf6', { kado: 0 })); S0.box(su, sy - 0.33, sv + q * 0.012, 0.014, 0.22, 0.014, P(C.wara, { rx: q * 0.12 })); }); S0.box(su - 0.02, sy + 0.085, sv, 0.006, 0.02, 0.1, P(C.aka)); S0.kawari(); }
    R0.kawari('kutsu5'); [['#26406e', 0], ['#e0722c', 0], ['#3a3d42', 0, 1.2], ['#c9304a', 1], ['#6a4a8a', 1]].forEach(function (q, n) { var v = 2.86 + n * 0.145, g = q[2] || 1; [-1, 1].forEach(function (s) { var vv = v + s * 0.033; if (q[1]) { R0.box(1.03, -0.15, vv, 0.2, 0.028, 0.058, P('#efe3c4', { kado: 0.006 })); R0.box(0.99, -0.122, vv, 0.05, 0.014, 0.05, P(q[0], { kado: 0.005 })); } else { R0.box(1.03, -0.15, vv, 0.2 * g, 0.022, 0.06, P('#f4f2ec', { kado: 0.006 })); R0.box(1.03, -0.13, vv, 0.19 * g, 0.045, 0.055, P(q[0], { kado: 0.014 })); R0.box(1.07, -0.09, vv, 0.09, 0.03, 0.052, P(q[0], { kado: 0.01 })); } }); }); R0.kawari();
    L.kawari('kutsu5'); if (!ZT) [[8.35, 3.72, '#e8b05a', 0.1], [9.15, 3.66, '#7a9a6a', -0.12]].forEach(function (q) { L.box(q[0], 0.006, q[1], 0.46, 0.05, 0.46, P(q[2], { t: 'nuno', ry: q[3], kado: 0.022, sita: 0.3 })); L.box(q[0], 0.05, q[1], 0.36, 0.024, 0.36, P(q[2], { t: 'nuno', ry: q[3], kado: 0.012, sita: 0 })); L.kage(q[0], q[1], 0.56, 0.56, q[3], 0.18); }); L.kawari(); L.toki();
    if (ZT) (function () {
      var bu = 8.78, bv = 4.58, y0 = 0.0075, IRO3 = ['#f3a6a2', '#a5d3ec', '#f8dc83'], FUCHI = '#6b6470';
      var KP = [[-0.45, 0.31], [-0.12, 0.29], [0.2, 0.22], [0.42, 0.29], [0.46, 0.08], [0.2, 0.01], [-0.1, 0.09], [-0.4, 0.09], [-0.46, -0.13], [-0.22, -0.15], [-0.02, -0.28], [0.2, -0.17], [0.42, -0.26]];
      function cr(a, b, c, d, t) { return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }
      var pts = [], i, k, n = KP.length; for (i = 0; i < n - 1; i++) for (k = 0; k < 20; k++) { var p0 = KP[Math.max(0, i - 1)], p1 = KP[i], p2 = KP[i + 1], p3 = KP[Math.min(n - 1, i + 2)]; pts.push([cr(p0[0], p1[0], p2[0], p3[0], k / 20), cr(p0[1], p1[1], p2[1], p3[1], k / 20)]); } pts.push(KP[n - 1]);
      var len = [0]; for (i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      var N = 30, masu = []; for (i = 0, k = 0; i < N; i++) { var want = len[len.length - 1] * i / (N - 1); while (k < len.length - 1 && len[k] < want) k++; masu.push(pts[k]); }
      function hira(a, b, w, d, dy, c, ry) { L.box(bu + a, y0 + dy, bv + b, w, 0.0005, d, P(c, { ry: ry || 0, sita: 0, kado: 0 })); }
      function sen(a, b, c, d, t, dy, col) { hira((a + c) / 2, (b + d) / 2, Math.hypot(c - a, d - b), t, dy, col, -Math.atan2(d - b, c - a)); }
      function maru(q, r, dy, c) { L.tsutsu(bu + q[0], y0 + dy, bv + q[1], r, 0.0005, P(c, { n: 22, sita: 0, kado: 0 })); }
      function ban(kazu) {
        L.kage(bu, bv, 1.2, 0.9, 0, 0.16); L.box(bu, y0, bv, 1.1, 0.0012, 0.8, P('#fdfcf8', { sita: 0, kado: 0 }));
        [-0.275, 0, 0.275].forEach(function (a) { hira(a, 0, 0.0025, 0.8, 0.0009, '#ebe7de'); }); hira(0, 0, 1.1, 0.0025, 0.0009, '#ebe7de');
        for (i = 1; i < kazu; i++) sen(masu[i - 1][0], masu[i - 1][1], masu[i][0], masu[i][1], 0.007, 0.0014, '#a39ca6');
        for (i = 0; i < kazu; i++) { var r = i === N - 1 ? 0.056 : i ? 0.036 : 0.046; maru(masu[i], r + 0.0035, 0.002, FUCHI); maru(masu[i], r, 0.0026, IRO3[i === N - 1 ? 0 : i % 3]); }
      }
      function koma(a, b, ry, c) {
        var cs = Math.cos(ry), sn = Math.sin(ry); [-1, 1].forEach(function (s) { L.box(bu + a + s * 0.0207 * cs, y0 + 0.0035, bv + b - s * 0.0207 * sn, 0.0016, 0.066, 0.044, P(c, { ry: ry, rz: s * 0.32, sita: 0.05, kado: 0 })); });
        L.kage(bu + a, bv + b, 0.08, 0.075, ry, 0.2);
      }
      L.kawari('sugoroku');
      L.toki(J.asa | J.hiru | J.yuugata); ban(N);
      hira(masu[N - 1][0] + 0.004, masu[N - 1][1] - 0.002, 0.075, 0.075, 0.0034, '#ffe23d', 0.12); L.box(bu + masu[N - 1][0] + 0.008, y0 + 0.0042, bv + masu[N - 1][1] + 0.03, 0.074, 0.0008, 0.016, P('#ffec74', { ry: 0.12, rx: -0.35, sita: 0, kado: 0 }));
      [[3, 0.2, '#2f5fa8'], [6, -0.5, '#e87aa0'], [9, 0.9, '#3f9a5a'], [12, 0.3, '#e8862c'], [15, -0.2, '#7a5ab0'], [18, 0.6, '#d23c34']].forEach(function (q) { koma(masu[q[0]][0], masu[q[0]][1], q[1], q[2]); });
      (function () { var a = 0.02, b = -0.085, s = 0.024, y = y0 + 0.0016, ry = 0.5, cs = Math.cos(ry), sn = Math.sin(ry); L.box(bu + a, y, bv + b, s, s, s, P('#fffefa', { ry: ry, kado: 0.003, sita: 0.05 })); L.kage(bu + a, bv + b, 0.045, 0.045, ry, 0.25);
        function ten(x, h, z, rx, ryy, rz, c) { L.tama(bu + a + x * cs + z * sn, y + h, bv + b - x * sn + z * cs, rx, ryy, rz, P(c, { n: 8, ry: ry, sita: 0 })); }
        ten(0, s, 0, 0.0042, 0.0006, 0.0042, '#d8322a'); [-1, 1].forEach(function (q) { ten(-s / 2, s / 2 + q * 0.0055, q * 0.0055, 0.0006, 0.0024, 0.0024, '#2c2a30'); ten(q * 0.0055, s / 2 + q * 0.0055, s / 2, 0.0024, 0.0024, 0.0006, '#2c2a30'); }); ten(0, s / 2, s / 2, 0.0024, 0.0024, 0.0006, '#2c2a30'); })();
      [[8.2, 3.93, '#26406e', 0.16], [8.76, 3.84, '#e8b05a', 0], [9.32, 3.92, '#7a9a6a', -0.18], [8.2, 5.23, '#e58aa8', -0.16], [8.76, 5.32, '#efe0b8', 0.03], [9.32, 5.24, '#8a78b8', 0.16]].forEach(function (q) { o.zabuton(q[0], q[1], q[2], q[3]); });
      var zu = ZT[0], zv = ZT[1]; L.tama(zu + 0.12, ly + 0.055, zv - 0.02, 0.07, 0.056, 0.07, P('#6b4a3a')); L.tsutsu(zu + 0.12, ly + 0.104, zv - 0.02, 0.03, 0.012, P('#5a3c2e', { n: 10 })); L.box(zu + 0.12, ly + 0.06, zv + 0.06, 0.016, 0.016, 0.07, P('#6b4a3a', { rx: -0.4 }));
      [[-0.2, -0.02], [-0.1, 0.06], [-0.21, 0.16], [-0.22, -0.38], [-0.08, -0.42], [0.2, -0.4]].forEach(function (q) { L.tsutsu(zu + q[0], ly, zv + q[1], 0.046, 0.007, P('#b98a56', { n: 14 })); L.tsutsu(zu + q[0], ly + 0.007, zv + q[1], 0.026, 0.06, P('#dfe7e2', { r2: 0.036, n: 14, ct: '#a9b65a' })); });
      L.toki(o.YORU); ban(17); o.zabuton(8.72, 5.28, '#26406e', 0.05);
      L.kawari(); L.toki();
    })();
  };
})();
