(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina;
  var EN = '#9a4436';
  var ST = { ok: false, rect: {}, W: 2048, x: 0, y: 0, rowH: 0 };
  function S0() { return HZ.S && HZ.S.basho && HZ.S.basho.shoutengai || {}; }
  function moji(v) { return HZ.sekkei && HZ.sekkei.moji ? HZ.sekkei.moji(HZ.S, v) : (v || ''); }
  function machi(s) { var M = HZ.S && HZ.S.moji && HZ.S.moji['字'], n = (M && M.machi_mei && M.machi_mei['字']) || ''; return String(s || '').replace(/\{町の名前\}/g, n); }
  var KAOC = {};
  function KAO(row) {
    var K = S0()['看板'] || {}, nm = row && row['名前'], k = nm && K[nm]; if (!k) return null;
    if (KAOC[nm]) return KAOC[nm];
    var id = nm.replace('moji:', ''), c = {}; for (var q in k) c[q] = k[q];
    c['下'] = MJ('kao_' + id + '_shita', k['下']); c['袖'] = MJ('kao_' + id + '_sode', k['袖']);
    c['のぼり'] = (k['のぼり'] || []).map(function (t, i) { return MJ('kao_' + id + '_nobori_' + i, t); });
    return (KAOC[nm] = c);
  }
  function JI(k) { var J = S0()['字'] || {}, v = J[k]; if (Array.isArray(v)) return v.map(function (t, i) { return MJ(k + '_' + i, t); }); return v == null ? v : MJ(k, v); }
  var FONT_G = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif';
  var FONT_M = '"Hiragino Mincho ProN","Yu Mincho",serif';
  var FONT_R = '"Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif';
  var Q = [];
  function saiO() { var h = window.HZ && window.HZ.hinshitsu; return (h && h.dan && h.dan['細部']) | 0; }
  function add(name, w, h, draw) { if (ST.rect[name] || Q.some(function (q) { return q.n === name; })) return; Q.push({ n: name, w: w, h: h, d: draw }); ST.rect[name] = null; }
  function pack() {
    var W = ST.W, P = 4, x = 0, y = 0, rowH = 0;
    Q.sort(function (a, b) { return b.h - a.h || b.w - a.w; });
    Q.forEach(function (q) { if (x + q.w + P * 2 > W) { x = 0; y += rowH; rowH = 0; } q.x = x + P; q.y = y + P; x += q.w + P * 2; rowH = Math.max(rowH, q.h + P * 2); });
    var H = Math.ceil((y + rowH) / 64) * 64;
    if (H > W * 2) console.warn('商店街の絵がいっぱい(' + H + ' > ' + W * 2 + ')');
    H = Math.min(H, W * 2);
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var g = cv.getContext('2d'); g.clearRect(0, 0, W, H);
    Q.forEach(function (q) {
      if (q.y + q.h > H) { delete ST.rect[q.n]; return; }
      g.save(); g.translate(q.x, q.y); g.beginPath(); g.rect(0, 0, q.w, q.h); g.clip(); q.d(g, q.w, q.h); g.restore();
      ST.rect[q.n] = [(q.x + 0.5) / W, 1 - (q.y + q.h - 0.5) / H, (q.w - 1) / W, (q.h - 1) / H];
    });
    Q = [];
    if (HZ.hinshitsu && HZ.hinshitsu.namae === 'sp') { var c2 = document.createElement('canvas'); c2.width = W / 2; c2.height = H / 2; c2.getContext('2d').drawImage(cv, 0, 0, W / 2, H / 2); cv = c2; }
    ST.H = H;
    return cv;
  }
  function MJ(key, dflt) { var M = HZ.S && HZ.S.moji && HZ.S.moji['字']; var d = M && M['shoutengai_' + key]; return d && d['字'] != null ? machi(d['字']) : dflt; }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
  function fitText(g, s, max, px, wt, font) { g.font = wt + ' ' + px + 'px ' + font; var w = g.measureText(s).width; if (w > max) { px = px * max / w; g.font = wt + ' ' + px + 'px ' + font; } return px; }
  function tate(g, s, cx, y0, y1, px, font, wt) {
    var n = s.length, fs = Math.min(px, (y1 - y0) / Math.max(1, n));
    g.font = (wt || 700) + ' ' + fs + 'px ' + font; g.textAlign = 'center'; g.textBaseline = 'middle';
    var st = y0 + ((y1 - y0) - fs * n) / 2;
    for (var i = 0; i < n; i++) { var c = s[i]; if (c === 'ー') { g.save(); g.translate(cx, st + fs * (i + 0.5)); g.rotate(Math.PI / 2); g.fillText(c, 0, 0); g.restore(); } else if (c !== ' ') g.fillText(c, cx, st + fs * (i + 0.5)); }
  }
  function speck(g, w, h, n, a, seed) { var R = HZ.rand(seed || 3); for (var i = 0; i < n; i++) { g.fillStyle = 'rgba(' + (R() < 0.5 ? '60,50,40' : '255,255,255') + ',' + (a * R()) + ')'; g.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2); } }
  var OKU = {
    pan: function (g, w, h) { kabeIro(g, w, h, '#f4e6cc'); tana(g, w, h, 3, '#b07a48', ['#d9a05b', '#c98a46', '#e8c27a', '#b9773c', '#f0d39a']); },
    kusuri: function (g, w, h) { kabeIro(g, w, h, '#f2f6f2'); tana(g, w, h, 5, '#d8dcd8', ['#ffffff', '#5aa06a', '#3f7fc0', '#f0c040', '#e86a5a', '#a0c8e8']); },
    hon: function (g, w, h) { kabeIro(g, w, h, '#efe9dc'); tana(g, w, h, 6, '#a07a52', ['#c0473b', '#3f6f9f', '#e0b040', '#4f8f5a', '#7a5a9a', '#f0ece0', '#d07a3a']); },
    dagashi: function (g, w, h) { kabeIro(g, w, h, '#f3e3c0'); tana(g, w, h, 4, '#b08850', ['#ff5a5a', '#ffd23a', '#3ab0ff', '#7ad04a', '#ff8ad0', '#ff9a2a']); },
    kuriiningu: function (g, w, h) { kabeIro(g, w, h, '#eef3f6'); for (var i = 0; i < 9; i++) { var x = 14 + i * (w - 28) / 9; g.fillStyle = ['#ffffff', '#cfdce8', '#f0f0f0', '#e8e0d0'][i % 4]; g.fillRect(x, 30, (w - 28) / 9 - 4, 92); g.fillStyle = 'rgba(80,90,100,0.4)'; g.fillRect(x, 28, (w - 28) / 9 - 4, 3); } g.fillStyle = '#9aa4ac'; g.fillRect(8, 24, w - 16, 4); },
    cha: function (g, w, h) { kabeIro(g, w, h, '#e9e2cf'); tana(g, w, h, 3, '#7a5a3a', ['#4f7a45', '#2f5a3a', '#c0a060', '#8aa05a', '#d8c8a0']); },
    hakimono: function (g, w, h) { kabeIro(g, w, h, '#efe7da'); tana(g, w, h, 5, '#a07a52', ['#3a2a22', '#8a3a2a', '#e8d8c0', '#2a3a5a', '#c08050', '#f0f0f0']); },
    hana: function (g, w, h) { kabeIro(g, w, h, '#f5efe8'); var R = HZ.rand(9); for (var i = 0; i < 70; i++) { g.fillStyle = ['#e86a8a', '#ffd040', '#ffffff', '#c03a4a', '#f0a0c0', '#ff8a3a'][(R() * 6) | 0]; g.beginPath(); g.arc(R() * w, 40 + R() * (h - 60), 4 + R() * 6, 0, 7); g.fill(); } g.fillStyle = 'rgba(70,120,60,0.6)'; for (var j = 0; j < 40; j++) g.fillRect(R() * w, 60 + R() * (h - 60), 3, 18); },
    tokei: function (g, w, h) { kabeIro(g, w, h, '#7a6550'); for (var i = 0; i < 6; i++) for (var j = 0; j < 2; j++) { var cx = 24 + i * (w - 48) / 5, cy = 40 + j * 54; g.fillStyle = '#c9bea2'; g.beginPath(); g.arc(cx, cy, 15, 0, 7); g.fill(); var aM = ((i * 7 + j * 5 + 3) % 12) / 12 * 6.283, aH = ((i * 5 + j * 11 + 8) % 12) / 12 * 6.283; g.strokeStyle = '#7a7266'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(aM) * 10, cy - Math.cos(aM) * 10); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(aH) * 6, cy - Math.cos(aH) * 6); g.stroke(); }     g.fillStyle = '#c8d4dc'; g.fillRect(10, 120, w - 20, 24); },
    toufu: function (g, w, h) { kabeIro(g, w, h, '#f4f4f0'); g.fillStyle = '#9ab0c0'; g.fillRect(10, 70, w - 20, 70); for (var i = 0; i < 8; i++) { g.fillStyle = '#fbfbf6'; g.fillRect(18 + i * 29, 80, 24, 16); } g.fillStyle = '#d8d0b8'; g.fillRect(10, 30, w - 20, 26); },
    kissa: function (g, w, h) { kabeIro(g, w, h, '#6a4a34'); g.fillStyle = '#e8c890'; for (var i = 0; i < 3; i++) { g.beginPath(); g.arc(50 + i * 78, 26, 9, 0, 7); g.fill(); } g.fillStyle = '#3a2a20'; g.fillRect(10, 96, w - 20, 54); g.fillStyle = '#c89a6a'; g.fillRect(10, 92, w - 20, 6); tanaRow(g, 14, 52, w - 28, 26, ['#f0e8d8', '#c08a5a', '#8a5a3a', '#ffffff']); },
    sakana: function (g, w, h) { kabeIro(g, w, h, '#eef4f6'); g.fillStyle = '#ffffff'; g.fillRect(10, 20, w - 20, 40); g.fillStyle = '#c03a3a'; g.font = '700 22px ' + FONT_G; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('本日の おすすめ', w / 2, 40); },
    yasai: function (g, w, h) { kabeIro(g, w, h, '#f3ead6'); tana(g, w, h, 3, '#9a7a4a', ['#4f9a3a', '#e85a3a', '#f0c030', '#f08a2a', '#8ac04a', '#c03a5a']); },
    niku: function (g, w, h) { kabeIro(g, w, h, '#f6f0ea'); g.fillStyle = '#d8e4ea'; g.fillRect(10, 80, w - 20, 64); for (var i = 0; i < 10; i++) { g.fillStyle = ['#d86a6a', '#e89a8a', '#c85a5a', '#e8c080'][i % 4]; g.fillRect(16 + i * 23, 96, 18, 14); } g.fillStyle = '#ffffff'; g.fillRect(14, 22, w - 28, 34); g.fillStyle = '#b8322a'; g.font = '700 20px ' + FONT_G; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('コロッケ  メンチ', w / 2, 40); },
    bunbougu: function (g, w, h) { kabeIro(g, w, h, '#f2f4ee'); tana(g, w, h, 5, '#c8b898', ['#e84a4a', '#3a8ae8', '#f0d040', '#5ac05a', '#ffffff', '#ff9ad0', '#8a5ad0']); },
    wagashi: function (g, w, h) { kabeIro(g, w, h, '#eadfca'); g.fillStyle = '#5a2f2a'; g.fillRect(10, 86, w - 20, 60); for (var i = 0; i < 8; i++) { g.fillStyle = ['#f6eee0', '#e8a0b0', '#8ab06a', '#6a3a2a'][i % 4]; g.beginPath(); g.arc(26 + i * 29, 104, 9, 0, 7); g.fill(); } g.fillStyle = '#c8b090'; g.fillRect(14, 20, w - 28, 40); },
    denki: function (g, w, h) { kabeIro(g, w, h, '#f0f2f4'); for (var i = 0; i < 4; i++) { g.fillStyle = '#2a2e34'; g.fillRect(14 + i * 60, 24, 52, 36); g.fillStyle = '#5a7aa0'; g.fillRect(18 + i * 60, 28, 44, 28); } for (var j = 0; j < 5; j++) { g.fillStyle = ['#ffffff', '#e8e8e8', '#d8dce0'][j % 3]; g.fillRect(14 + j * 48, 80, 40, 64); } },
    kome: function (g, w, h) { kabeIro(g, w, h, '#efe6d0'); for (var i = 0; i < 7; i++) { g.fillStyle = ['#e8dcc0', '#d8c8a0', '#f4ead0'][i % 3]; g.fillRect(14 + i * 33, 70, 28, 74); g.fillStyle = '#3a6a3a'; g.fillRect(18 + i * 33, 92, 20, 10); } },
    soba: function (g, w, h) { kabeIro(g, w, h, '#c8a878'); g.fillStyle = '#3a2a22'; g.fillRect(0, 0, w, 40); for (var i = 0; i < 4; i++) { g.fillStyle = '#f3eee0'; g.fillRect(20 + i * 58, 52, 44, 30); } g.fillStyle = '#6a4a30'; g.fillRect(10, 110, w - 20, 40); },
    zakka: function (g, w, h) { kabeIro(g, w, h, '#fbf2e4'); tana(g, w, h, 4, '#c8a07a', ['#e8a070', '#7ab0c8', '#f0d080', '#c87aa0', '#ffffff', '#8ac08a']); },
    tokoya: function (g, w, h) { kabeIro(g, w, h, '#eef2f4'); for (var i = 0; i < 3; i++) { g.fillStyle = '#c8d8e4'; rr(g, 20 + i * 80, 20, 60, 70, 6); g.fill(); g.fillStyle = '#a0b8c8'; g.fillRect(28 + i * 80, 28, 44, 54); g.fillStyle = '#8a2a2a'; g.fillRect(26 + i * 80, 100, 48, 40); } },
    _: function (g, w, h) { kabeIro(g, w, h, '#efe8dc'); tana(g, w, h, 4, '#b8a080', ['#d0c0a0', '#a0b0c0', '#e0d0b0']); }
  };
  function kabeIro(g, w, h, c) { g.fillStyle = c; g.fillRect(0, 0, w, h); var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0.18)'); gr.addColorStop(1, 'rgba(60,40,30,0.12)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  function tanaRow(g, x, y, w, hh, cols) { var R = HZ.rand(x * 7 + y), cx = x; while (cx < x + w - 4) { var bw = 4 + R() * 10; g.fillStyle = cols[(R() * cols.length) | 0]; g.fillRect(cx, y + hh * (0.15 + R() * 0.35), bw - 1.5, hh * (0.85 - R() * 0.2) - hh * 0.15); cx += bw; } }
  function tana(g, w, h, n, wood, cols) {
    var top = 12, sh = (h - top - 6) / n;
    for (var i = 0; i < n; i++) { var y = top + i * sh; tanaRow(g, 8, y, w - 16, sh - 5, cols); g.fillStyle = wood; g.fillRect(4, y + sh - 6, w - 8, 5); }
    g.fillStyle = wood; g.fillRect(2, top - 4, 5, h - top); g.fillRect(w - 7, top - 4, 5, h - top);
  }
  var GR = [183, 187, 166];
  function gk(k) { return 'rgb(' + Math.min(255, GR[0] * k | 0) + ',' + Math.min(255, GR[1] * k | 0) + ',' + Math.min(255, GR[2] * k | 0) + ')'; }
  function blob(g, cx, cy, rx, ry, R, n) {
    g.beginPath(); for (var i = 0; i <= n; i++) { var a = i / n * 6.2832, k = 0.78 + R() * 0.42, x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k; if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); g.fill();
  }
  function jrect(g, x0, y0, x1, y1, R, j) {
    var pts = [], i, n;
    n = Math.max(2, Math.round((x1 - x0) / 9)); for (i = 0; i <= n; i++) pts.push([x0 + (x1 - x0) * i / n, y0 + (R() - 0.5) * j]);
    n = Math.max(2, Math.round((y1 - y0) / 9)); for (i = 1; i <= n; i++) pts.push([x1 + (R() - 0.5) * j, y0 + (y1 - y0) * i / n]);
    n = Math.max(2, Math.round((x1 - x0) / 9)); for (i = 1; i <= n; i++) pts.push([x1 - (x1 - x0) * i / n, y1 + (R() - 0.5) * j]);
    n = Math.max(2, Math.round((y1 - y0) / 9)); for (i = 1; i < n; i++) pts.push([x0 + (R() - 0.5) * j, y1 - (y1 - y0) * i / n]);
    g.beginPath(); pts.forEach(function (q, k) { if (k) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fill();
  }
  function hibi(g, x, y, ang, len, R, col, lw) {
    g.strokeStyle = col; g.lineWidth = lw || 1.4; g.beginPath(); g.moveTo(x, y);
    for (var d = 0; d < len; d += 5) { ang += (R() - 0.5) * 1.0; x += Math.cos(ang) * 5; y += Math.sin(ang) * 5; g.lineTo(x, y); if (R() < 0.12) { g.stroke(); hibi(g, x, y, ang + (R() < 0.5 ? 0.9 : -0.9), len * 0.3, R, col, (lw || 1.4) * 0.8); g.beginPath(); g.moveTo(x, y); } }
    g.stroke();
  }
  function kusa(g, x, y, R) { g.fillStyle = ['#5f8f4a', '#76a455', '#4d7d3f'][(R() * 3) | 0]; for (var i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x - 1.5 + i * 1.1, y); g.lineTo(x - 2.5 + i * 2.2 + R() * 2, y - 4 - R() * 3); g.lineTo(x - 0.6 + i * 1.1, y); g.fill(); } }
  function sprHirobaYuka(g, w, h) {
    var R = HZ.rand(81), Px = function (x) { return (x - 24) * 25; }, Pz = function (z) { return (z + 40) * 25; }, i, k;
    g.clearRect(0, 0, w, h);
    for (i = 0; i < 30; i++) { g.fillStyle = gk(0.95 + R() * 0.1); blob(g, R() * w, R() * h, 30 + R() * 80, 18 + R() * 40, R, 14); }
    g.strokeStyle = gk(0.83); g.lineWidth = 1.7;
    for (k = 0; k <= 8; k++) { var xx = Px(24.5 + k * 3.1); g.beginPath(); g.moveTo(xx, 0); g.lineTo(xx + (R() - 0.5) * 4, h); g.stroke(); }
    for (k = 0; k <= 4; k++) { var zz = Pz(-39.6 + k * 3.2); g.beginPath(); g.moveTo(0, zz); g.lineTo(w, zz + (R() - 0.5) * 4); g.stroke(); }
    g.fillStyle = 'rgb(122,124,120)'; jrect(g, Px(26.2), Pz(-30.6), Px(29.7), Pz(-28.4), R, 5);
    g.fillStyle = 'rgb(112,114,112)'; jrect(g, Px(36.4), Pz(-28.6), Px(44.2), Pz(-28.1), R, 4);
    g.fillStyle = gk(1.07); jrect(g, Px(43.0), Pz(-31.8), Px(46.5), Pz(-29.5), R, 5);
    g.strokeStyle = 'rgba(70,72,70,1)'; g.lineWidth = 1.6; g.strokeRect(Px(26.2) + 4, Pz(-30.6) + 4, Px(29.7) - Px(26.2) - 8, Pz(-28.4) - Pz(-30.6) - 8);
    for (i = 0; i < 60; i++) { g.fillStyle = 'rgb(' + (96 + R() * 24 | 0) + ',' + (98 + R() * 24 | 0) + ',' + (96 + R() * 22 | 0) + ')'; g.fillRect(Px(26.3) + R() * (Px(29.6) - Px(26.3)), Pz(-30.5) + R() * (Pz(-28.5) - Pz(-30.5)), 2, 1.5); }
    g.fillStyle = gk(0.95); jrect(g, Px(31.3), Pz(-27.9), Px(33.6), Pz(-27.2), R, 3);
    [[25.6, -34.4], [44.4, -34.4]].forEach(function (t) {
      for (var j = 0; j < 46; j++) { var a = R() * 6.28, r = 0.5 + Math.pow(R(), 1.6) * 2.4; g.fillStyle = ['#c98a3a', '#d9a84a', '#b85f2a', '#e0b860', '#a8742e'][(R() * 5) | 0]; blob(g, Px(t[0] + Math.cos(a) * r), Pz(t[1] + Math.sin(a) * r * 0.8), 3 + R() * 2.6, 2 + R() * 1.6, R, 7); }
    });
    for (i = 0; i < 5; i++) { g.fillStyle = gk(0.86 + R() * 0.05); blob(g, R() * w, R() * h, 18 + R() * 26, 8 + R() * 14, R, 12); }
    g.fillStyle = 'rgb(122,118,108)'; blob(g, Px(47.4), Pz(-37.4), 17, 8, R, 12); g.fillStyle = 'rgb(104,100,92)'; blob(g, Px(47.7), Pz(-37.3), 8, 4, R, 9);
    for (i = 0; i < 56; i++) { g.fillStyle = 'rgb(' + (120 + R() * 40 | 0) + ',' + (116 + R() * 36 | 0) + ',' + (104 + R() * 30 | 0) + ')'; g.beginPath(); g.arc(R() * w, R() * h, 0.9 + R() * 0.9, 0, 7); g.fill(); }
    for (i = 0; i < 9; i++) { var hx = R() * w, hy = R() * h; hibi(g, hx, hy, R() * 6.28, 26 + R() * 50, R, gk(0.58)); if (R() < 0.6) kusa(g, hx, hy, R); }
    for (i = 0; i < 16; i++) kusa(g, Px(24.3) + R() * 40, Pz(-35.6 + R() * 6), R);
    g.strokeStyle = 'rgb(238,235,222)'; g.lineWidth = 2.2; g.setLineDash([9, 3, 14, 4]); g.strokeRect(Px(45.7), Pz(-39.8), Px(48.4) - Px(45.7) + 24, Pz(-37.9) - Pz(-39.8)); g.setLineDash([]);
  }
  function sprTooriYuka(g, w, h, v) {
    var R = HZ.rand(120 + v * 17), i, M = 24;
    g.clearRect(0, 0, w, h);
    if (window.HZ_YUKA_SUKKIRI) return;
    for (i = 0; i < 70; i++) { var c = R() < 0.5 ? [226, 200, 172] : (R() < 0.5 ? [168, 112, 86] : [204, 150, 112]); g.fillStyle = 'rgb(' + c.join(',') + ')'; g.fillRect((R() * (w - 6)) | 0, (R() * (h - 3)) | 0, 5 + ((R() * 3) | 0), 2.4 + ((R() * 2) | 0)); }
    var P1 = v === 1 ? [0.9, 2.4, 1.9, 1.3] : [3.0, 7.6, 1.6, 1.5], P2 = v === 1 ? [3.6, 8.9, 1.3, 1.0] : [0.8, 10.2, 1.2, 0.9];
    [P1, P2].forEach(function (q, j) {
      g.fillStyle = j ? 'rgb(168,160,150)' : 'rgb(156,154,148)'; jrect(g, q[0] * M, q[1] * M, (q[0] + q[2]) * M, (q[1] + q[3]) * M, R, 3);
      g.strokeStyle = 'rgb(104,96,88)'; g.lineWidth = 1.3; g.strokeRect(q[0] * M + 3, q[1] * M + 3, q[2] * M - 6, q[3] * M - 6);
      for (var t = 0; t < 22; t++) { g.fillStyle = 'rgb(' + (126 + R() * 40 | 0) + ',' + (122 + R() * 38 | 0) + ',' + (114 + R() * 34 | 0) + ')'; g.fillRect(q[0] * M + 4 + R() * (q[2] * M - 8), q[1] * M + 4 + R() * (q[3] * M - 8), 1.6, 1.4); }
    });
    var zb = (v === 1 ? 5.4 : 4.4) * M; g.fillStyle = 'rgb(182,128,100)'; g.fillRect(0, zb, w, 0.3 * M); g.fillStyle = 'rgb(120,92,76)'; g.fillRect(0, zb, w, 1.4); g.fillRect(0, zb + 0.3 * M - 1.4, w, 1.4);
    for (i = 0; i < 38; i++) { var gm = R() < 0.5; g.fillStyle = gm ? 'rgb(110,98,92)' : 'rgb(150,100,76)'; g.beginPath(); g.arc(R() * w, R() * h, 0.9 + R() * 1.1, 0, 7); g.fill(); }
    for (i = 0; i < 3; i++) { g.fillStyle = 'rgb(150,100,76)'; blob(g, R() * w, R() * h, 10 + R() * 10, 5 + R() * 6, R, 10); }
    for (i = 0; i < 3; i++) hibi(g, R() * w, R() * h, R() * 6.28, 18 + R() * 30, R, 'rgb(128,88,70)', 0.8);
  }
  function sprManhole(g, w, h, v) {
    g.clearRect(0, 0, w, h); var c = w / 2, i;
    if (v === 0) {
      g.fillStyle = 'rgb(130,126,116)'; g.beginPath(); g.arc(c, c, 30, 0, 7); g.fill();
      g.fillStyle = 'rgb(66,64,62)'; g.beginPath(); g.arc(c, c, 26.5, 0, 7); g.fill();
      g.strokeStyle = 'rgb(122,118,110)'; g.lineWidth = 2; g.beginPath(); g.arc(c, c, 21, 0, 7); g.stroke();
      g.strokeStyle = 'rgb(92,90,86)'; g.lineWidth = 2.4; for (i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(c + i * 6, c - 17); g.lineTo(c + i * 6, c + 17); g.stroke(); }
      g.fillStyle = 'rgb(118,114,106)'; g.fillRect(c - 12, c - 4, 24, 8); g.fillStyle = 'rgb(58,56,54)'; g.fillRect(c - 9, c - 1.5, 18, 3);
    } else {
      g.fillStyle = 'rgb(126,122,114)'; g.fillRect(6, 10, w - 12, h - 20); g.fillStyle = 'rgb(70,68,66)'; g.fillRect(10, 14, w - 20, h - 28);
      g.strokeStyle = 'rgb(112,108,100)'; g.lineWidth = 2; for (i = 0; i < 5; i++) { g.beginPath(); g.moveTo(14, 20 + i * 6.5); g.lineTo(w - 14, 20 + i * 6.5); g.stroke(); }
      g.fillStyle = 'rgb(134,130,120)'; g.fillRect(c - 7, c - 2, 14, 4);
    }
  }
  function sprTenji(g, w, h, v) {
    var i, j; g.clearRect(0, 0, w, h);
    if (v === 0) {
      for (i = 0; i < 10; i++) {
        var y0 = i * 32; g.fillStyle = 'rgb(232,194,54)'; g.fillRect(0, y0, w, 32); g.fillStyle = 'rgb(196,158,34)'; g.fillRect(0, y0, w, 1.6); g.fillRect(0, y0, 1.4, 32);
        for (j = 0; j < 4; j++) { g.fillStyle = 'rgb(246,214,92)'; g.fillRect(3.5 + j * 7, y0 + 3, 4.4, 26); g.fillStyle = 'rgb(190,150,30)'; g.fillRect(7.9 + j * 7, y0 + 3, 1.3, 26); }
      }
    } else {
      for (i = 0; i < 3; i++) for (var k = 0; k < 3; k++) {
        var x0 = i * 32, y1 = k * 32; g.fillStyle = 'rgb(232,194,54)'; g.fillRect(x0, y1, 32, 32); g.fillStyle = 'rgb(196,158,34)'; g.fillRect(x0, y1, 32, 1.6); g.fillRect(x0, y1, 1.4, 32);
        for (j = 0; j < 25; j++) { var dx = x0 + 4 + (j % 5) * 6, dy = y1 + 4 + ((j / 5) | 0) * 6; g.fillStyle = 'rgb(190,150,30)'; g.beginPath(); g.arc(dx + 0.8, dy + 0.8, 2.3, 0, 7); g.fill(); g.fillStyle = 'rgb(248,220,104)'; g.beginPath(); g.arc(dx, dy, 2.0, 0, 7); g.fill(); }
      }
    }
  }
  function sprGureeting(g, w, h) {
    g.fillStyle = 'rgb(88,88,90)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(34,34,38)'; g.fillRect(3, 3, w - 6, h - 6);
    for (var x = 8; x < w - 4; x += 8) { g.fillStyle = 'rgb(122,122,124)'; g.fillRect(x, 3, 3.4, h - 6); }
    g.fillStyle = 'rgb(108,108,110)'; g.fillRect(0, 0, w, 1.5); g.fillRect(0, h - 1.5, w, 1.5);
  }
  function sprYogore(g, w, h, v) {
    var R = HZ.rand(300 + v * 23), i, gr;
    g.clearRect(0, 0, w, h);
    gr = g.createLinearGradient(0, 0, 0, 14); gr.addColorStop(0, '#d8d8d8'); gr.addColorStop(1, '#ffffff'); g.fillStyle = gr; g.fillRect(0, 0, w, 14);
    for (i = 0; i < 24; i++) {
      var x = R() * w, len = 18 + R() * 50, sw = 2 + R() * 6, y0 = R() < 0.6 ? 0 : 10 + R() * 20;
      gr = g.createLinearGradient(0, y0, 0, y0 + len); gr.addColorStop(0, 'rgb(' + (206 + R() * 18 | 0) + ',' + (204 + R() * 18 | 0) + ',' + (198 + R() * 18 | 0) + ')'); gr.addColorStop(1, '#ffffff');
      g.fillStyle = gr; g.fillRect(x, y0, sw, len);
    }
    for (i = 0; i < 6; i++) { gr = g.createRadialGradient(0, 0, 1, 0, 0, 1); g.save(); g.translate(R() * w, R() * h); g.scale(8 + R() * 22, 5 + R() * 8); gr.addColorStop(0, '#dcdcd8'); gr.addColorStop(1, '#f6f6f6'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); }
    g.fillStyle = '#e9e9e9'; for (i = 0; i < 40; i++) g.fillRect(R() * w, R() * h, 1.6, 1.3);
    g.fillStyle = '#d2d2cc'; g.fillRect(0, h - 4, w, 4);
  }
  function sprYokoKanban(g, w, h, v) {
    var R = HZ.rand(500 + v * 9), i;
    g.fillStyle = v === 2 ? '#6a625a' : '#b8b8b0'; g.fillRect(0, 0, w, h);
    if (v === 0) {
      g.fillStyle = '#e9e2d0'; g.fillRect(4, 4, w - 8, h - 8); g.fillStyle = '#c9867a'; g.fillRect(4, 4, w - 8, 22); g.fillRect(4, h - 26, w - 8, 22);
      g.fillStyle = '#d9a89a'; g.beginPath(); g.arc(w / 2, h / 2, 17, 0, 7); g.fill(); g.fillStyle = '#e9e2d0'; g.beginPath(); g.arc(w / 2, h / 2, 9, 0, 7); g.fill();
    } else if (v === 1) {
      g.fillStyle = '#4f78a8'; g.fillRect(4, 4, w - 8, h - 8); g.fillStyle = '#e8eef2'; g.fillRect(w / 2 - 13, h / 2 - 10, 24, 20); g.beginPath(); g.arc(w / 2 + 14, h / 2, 7, -1.57, 1.57); g.lineWidth = 4; g.strokeStyle = '#e8eef2'; g.stroke();
      g.fillRect(w / 2 - 17, h / 2 + 12, 32, 4); g.strokeStyle = '#e8eef2'; g.lineWidth = 2.4; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(w / 2 - 8 + i * 8, h / 2 - 16); g.quadraticCurveTo(w / 2 - 12 + i * 8, h / 2 - 22, w / 2 - 8 + i * 8, h / 2 - 28); g.stroke(); }
    } else {
      g.fillStyle = '#8a8076'; g.fillRect(5, 5, w - 10, h - 10);
      for (i = 0; i < 5; i++) { g.fillStyle = 'rgba(150,84,48,' + (0.5 + R() * 0.4) + ')'; g.beginPath(); g.arc(R() * w, R() * h, 6 + R() * 14, 0, 7); g.fill(); }
      g.fillStyle = '#4a443e'; [[9, 9], [w - 9, 9], [9, h - 9], [w - 9, h - 9]].forEach(function (p) { g.beginPath(); g.arc(p[0], p[1], 2.4, 0, 7); g.fill(); });
    }
    for (i = 0; i < 6; i++) { var gx = 6 + R() * (w - 12); var gr = g.createLinearGradient(0, 0, 0, h * (0.4 + R() * 0.4)); gr.addColorStop(0, 'rgba(70,60,50,0.34)'); gr.addColorStop(1, 'rgba(70,60,50,0)'); g.fillStyle = gr; g.fillRect(gx, 0, 3 + R() * 4, h * 0.8); }
    g.strokeStyle = '#6e6e68'; g.lineWidth = 2.4; g.strokeRect(1.2, 1.2, w - 2.4, h - 2.4);
  }
  function draw() {
    add('shiro', 16, 16, function (g, w, h) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); });
    var rows = (S0()['建物'] || []), K = S0()['看板'] || {};
    rows.forEach(function (r) {
      if (r['部品'] !== '店') return;
      var k = KAO(r), name = moji(r['名前']), Wd = r.z[1] - r.z[0];
      if (!r['開'] || !name) {
        add('kanban:' + r.id, Math.min(800, Math.round(Wd / 0.62 * 56)), 56, function (g, w, h) {
          var c = ['#d8d2c4', '#cfd2cf', '#d9cdbd', '#c9cbc4'][(r['段階'] || 2) % 4]; g.fillStyle = c; g.fillRect(0, 0, w, h);
          if (r['元の店'] && (r['段階'] || 0) >= 2) { g.fillStyle = 'rgba(120,100,80,0.16)'; fitText(g, r['元の店'].replace(/\(.*\)/, ''), w * 0.7, h * 0.56, 700, FONT_G); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(r['元の店'].replace(/\(.*\)/, ''), w / 2, h / 2 + 2); }
          speck(g, w, h, 160, 0.12, r.z[0] * 10 | 0); g.fillStyle = 'rgba(90,70,50,0.16)'; g.fillRect(0, h - 6, w, 6);
        });
        return;
      }
      var bg = (k && k['色'] && k['色'][0]) || '#ffffff', fg = (k && k['色'] && k['色'][1]) || '#333333', sub = k && k['下'];
      add('kanban:' + r.id, Math.min(800, Math.round(Wd / 0.62 * 56)), 56, function (g, w, h) {
        g.fillStyle = bg; g.fillRect(0, 0, w, h);
        g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(0, 0, w, 6); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, h - 5, w, 5);
        g.fillStyle = fg; g.textBaseline = 'middle';
        if (sub && w > 180) {
          var px = fitText(g, name, w * 0.6, h * 0.66, 800, FONT_G); g.textAlign = 'center'; g.fillText(name, w * 0.42, h / 2 + 2);
          fitText(g, sub, w * 0.26, h * 0.3, 600, FONT_G); g.textAlign = 'left'; g.globalAlpha = 0.85; g.fillText(sub, w * 0.74, h / 2 + 2); g.globalAlpha = 1;
        } else { fitText(g, name, w * 0.86, h * 0.66, 800, FONT_G); g.textAlign = 'center'; g.fillText(name, w / 2, h / 2 + 2); }
      });
      if (sub) add('madosign:' + r.id, 192, 32, function (g, w, h) {
        g.clearRect(0, 0, w, h);
        fitText(g, sub, w - 12, h * 0.72, 800, FONT_G); g.textAlign = 'center'; g.textBaseline = 'middle';
        g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,0.92)'; g.strokeText(sub, w / 2, h / 2 + 1); g.fillStyle = fg; g.fillText(sub, w / 2, h / 2 + 1);
      });
      if (k && AWN2[k['種類']]) add('hiyoke:' + r.id, 256, 28, function (g, w, h) {
        g.fillStyle = (k['テント'] || fg); g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(0, 0, w, 4); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(0, h - 4, w, 4);
        g.fillStyle = '#ffffff'; g.textBaseline = 'middle'; fitText(g, name, w * 0.7, h * 0.66, 800, FONT_G); g.textAlign = 'center'; g.fillText(name, w / 2, h / 2 + 1);
      });
      if (k && k['袖']) add('sode:' + r.id, 40, 160, function (g, w, h) {
        g.fillStyle = fg; g.fillRect(0, 0, w, h); g.fillStyle = bg; g.fillRect(4, 4, w - 8, h - 8);
        g.fillStyle = fg; tate(g, k['袖'], w / 2, 10, h - 10, 28, FONT_G, 800);
      });
      (k && k['のぼり'] || []).forEach(function (t) {
        add('nobori:' + t, 64, 240, function (g, w, h) {
          var c = (k['テント'] || fg); g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 18); g.fillRect(w - 10, 0, 10, h);
          g.fillStyle = '#ffffff'; tate(g, t.replace(/ /g, ''), w / 2 - 4, 24, h - 12, 42, FONT_G, 800);
        });
      });
    });
    add('tento', 128, 128, function (g, w, h) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); for (var i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,1)' : 'rgba(225,225,225,1)'; g.fillRect(i * w / 8, 0, w / 8, h); } g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(0, 0, w, 6); });
    add('tento_fuchi', 256, 48, function (g, w, h) {
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, 26); for (var i = 0; i < 8; i++) { g.beginPath(); g.arc(i * w / 8 + w / 16, 26, w / 16, 0, Math.PI); g.fill(); }
      g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(0, 22, w, 4);
    });
    for (var dn = 0; dn <= 4; dn++) (function (dn) {
      add('shutter:' + dn, 128, 160, function (g, w, h) {
        var b = 222 - dn * 9; g.fillStyle = 'rgb(' + b + ',' + (b + 2) + ',' + (b + 4) + ')'; g.fillRect(0, 0, w, h);
        for (var y = 0; y < h; y += 6) { g.fillStyle = 'rgba(80,90,100,0.32)'; g.fillRect(0, y, w, 1.5); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0, y + 1.5, w, 1.2); }
        var R = HZ.rand(31 + dn);
        if (dn >= 2) for (var i = 0; i < dn * 3; i++) { var x = R() * w, l = 20 + R() * 60; var gr = g.createLinearGradient(0, h - l, 0, h); gr.addColorStop(0, 'rgba(150,90,50,0)'); gr.addColorStop(1, 'rgba(150,90,50,' + (0.06 * dn) + ')'); g.fillStyle = gr; g.fillRect(x, h - l, 2 + R() * 3, l); }
        g.fillStyle = 'rgba(90,96,100,0.5)'; g.fillRect(0, h - 8, w, 8); g.fillStyle = 'rgba(120,128,132,0.8)'; g.fillRect(w / 2 - 10, h - 20, 20, 5);
        speck(g, w, h, 80 + dn * 40, 0.08 + dn * 0.02, dn + 5);
      });
    })(dn);
    (JI('貼り紙') || []).forEach(function (t, i) {
      add('harigami:' + i, 64, 88, function (g, w, h) {
        g.fillStyle = '#f7f3e6'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(200,190,160,0.5)'; g.fillRect(0, 0, w, 3);
        g.fillStyle = '#3a3a3a'; var lines = t.split(/\s+/); tate(g, lines[0] || '', w * 0.62, 8, h - 8, 13, FONT_M, 600); if (lines[1]) tate(g, lines.slice(1).join(''), w * 0.3, 8, h - 8, 11, FONT_M, 500);
        g.fillStyle = 'rgba(210,200,160,0.85)'; g.fillRect(4, 2, 12, 5); g.fillRect(w - 16, 2, 12, 5);
      });
    });
    add('hata', 64, 176, function (g, w, h) {
      var arc = (S0()['建物'] || []).filter(function (r) { return r['部品'] === 'アーケード'; })[0] || {}, haru = (arc['旗の柄'] || JI('旗の柄') || '春') === '春';
      g.fillStyle = haru ? '#f6d2dc' : '#2f6fb0'; g.fillRect(0, 0, w, h); g.fillStyle = haru ? '#e88aa6' : '#f4c040'; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10);
      var R = HZ.rand(5); for (var i = 0; i < 12; i++) { var x = R() * w, y = 14 + R() * (h - 28); g.fillStyle = haru ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.5)'; for (var p = 0; p < 5; p++) { g.beginPath(); g.arc(x + Math.cos(p * 1.256) * 4, y + Math.sin(p * 1.256) * 4, 3.2, 0, 7); g.fill(); } }
      g.fillStyle = haru ? '#b83a5a' : '#ffffff'; tate(g, machi(JI('旗') || '{町の名前}'), w / 2, 18, h * 0.72, 34, FONT_M, 800);
      g.font = '600 12px ' + FONT_G; g.textAlign = 'center'; g.fillText((JI('旗の下') || '').slice(0, 7), w / 2, h - 22);
    });
    add('jihanki', 64, 128, function (g, w, h) {
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#dfe8ee'; g.fillRect(5, 8, w - 10, 64);
      var C = ['#e84a3a', '#3a8ae8', '#f0c030', '#5ab05a', '#ffffff', '#8a5a3a', '#e88aa0'], R = HZ.rand(17);
      for (var j = 0; j < 4; j++) for (var i = 0; i < 6; i++) { g.fillStyle = C[(R() * C.length) | 0]; g.fillRect(8 + i * 8.2, 12 + j * 15, 5.5, 10); g.fillStyle = '#3a8ae8'; g.fillRect(8 + i * 8.2, 23 + j * 15, 5.5, 1.5); }
      g.fillStyle = '#2a2e34'; g.fillRect(8, 80, w - 16, 10); g.fillStyle = '#4a4e54'; g.fillRect(10, 104, w - 20, 14);
    });
    add('annai', 192, 120, function (g, w, h) {
      g.fillStyle = '#f3efe2'; g.fillRect(0, 0, w, h); g.fillStyle = EN; g.fillRect(0, 0, w, 24); g.fillStyle = '#ffffff'; fitText(g, machi(JI('案内板') || ''), w - 16, 15, 700, FONT_G); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(machi(JI('案内板') || ''), w / 2, 13);
      g.fillStyle = '#c9b48a'; g.fillRect(w / 2 - 6, 30, 12, h - 38);
      var C = ['#e8a070', '#7ab0c8', '#f0d080', '#8ac08a', '#d0d0d0'];
      for (var i = 0; i < 9; i++) { g.fillStyle = C[i % 5]; g.fillRect(w / 2 - 50, 32 + i * 9.5, 40, 8); g.fillStyle = C[(i + 2) % 5]; g.fillRect(w / 2 + 10, 32 + i * 9.5, 40, 8); }
      g.fillStyle = '#c0473b'; g.beginPath(); g.arc(w / 2, h - 12, 4, 0, 7); g.fill();
    });
    add('tokei', 64, 64, function (g, w, h) { g.fillStyle = EN; g.beginPath(); g.arc(32, 32, 31, 0, 7); g.fill(); g.fillStyle = '#fbf8ef'; g.beginPath(); g.arc(32, 32, 26, 0, 7); g.fill(); g.fillStyle = '#3a3a3a'; for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; g.fillRect(32 + Math.sin(a) * 21 - 1, 32 - Math.cos(a) * 21 - 1, 2.5, 2.5); } g.strokeStyle = '#2a2a2a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(32, 32); g.lineTo(32 + 9, 32 - 9); g.moveTo(32, 32); g.lineTo(32 - 3, 32 - 17); g.stroke(); });
    add('garasu', 128, 128, function (g, w, h) { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.95)'; g.save(); g.translate(w * 0.18, h * 0.06); g.rotate(0.5); g.fillRect(0, 0, 1.6, h * 0.32); g.restore(); });
    var pan = rows.filter(function (r) { return r['名前'] === 'moji:mise_pan'; })[0];
    add('garasu_pan', 128, 64, function (g, w, h) { g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff'; fitText(g, pan ? moji(pan['名前']) : 'ベーカリー', w - 8, 20, 700, FONT_R); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(pan ? moji(pan['名前']) : '', w / 2, 22); g.font = '600 11px ' + FONT_R; g.fillText('BAKERY', w / 2, 44); g.fillRect(w * 0.3, 54, w * 0.4, 1.5); });
    if (saiO() >= 1) add('koshi_pan', 256, 96, function (g, w, h) {
      var R = HZ.rand(931), nx = 14, ny = 5, tw = w / nx, th = h / ny;
      g.fillStyle = '#cdbd9f'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < nx; i++) for (var j = 0; j < ny; j++) { var k0 = 0.94 + R() * 0.1; g.fillStyle = 'rgb(' + (250 * k0 | 0) + ',' + (240 * k0 | 0) + ',' + (214 * k0 | 0) + ')';   g.fillRect(i * tw + 1, j * th + 1, tw - 2, th - 2); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(i * tw + 1, j * th + 1, tw - 2, 2);
        if (R() < 0.05) { g.fillStyle = '#cdbd9f'; g.beginPath(); g.moveTo(i * tw + tw - 1, j * th + 1); g.lineTo(i * tw + tw - 1 - 4 - R() * 3, j * th + 1); g.lineTo(i * tw + tw - 1, j * th + 5 + R() * 3); g.fill(); } }
      var gd = g.createLinearGradient(0, h * 0.55, 0, h); gd.addColorStop(0, 'rgba(90,60,40,0)'); gd.addColorStop(1, 'rgba(90,60,40,0.3)'); g.fillStyle = gd; g.fillRect(0, h * 0.55, w, h * 0.45);
      for (var q = 0; q < 24; q++) { g.fillStyle = 'rgba(70,56,44,' + (0.1 + R() * 0.12) + ')'; g.beginPath(); g.arc(R() * w, h * (0.7 + R() * 0.3), 1 + R() * 3, 0, 7); g.fill(); }
    });
    if (saiO() >= 1) add('sabi_sai', 16, 64, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      var gd = g.createLinearGradient(0, 0, 0, h); gd.addColorStop(0, 'rgba(150,82,44,0.85)'); gd.addColorStop(0.55, 'rgba(150,82,44,0.35)'); gd.addColorStop(1, 'rgba(150,82,44,0)');
      g.fillStyle = gd; g.fillRect(6, 0, 4, h); g.fillStyle = 'rgba(150,82,44,0.18)'; g.fillRect(4, 0, 8, h * 0.45);
    });
    add('mekakushi', 64, 96, function (g, w, h) { g.fillStyle = '#ece4cf'; g.fillRect(0, 0, w, h); speck(g, w, h, 120, 0.1, 77); g.fillStyle = 'rgba(200,180,120,0.8)'; g.fillRect(0, 4, 14, 5); g.fillRect(w - 14, h - 9, 14, 5); g.fillStyle = 'rgba(90,80,70,0.55)'; tate(g, (JI('空き店舗の紙') || '').replace(/ /g, ''), w / 2, 16, h - 12, 12, FONT_G, 600); });
    ['kokuban_kissa', 'kokuban_soba', 'kokuban_pan'].forEach(function (id) {
      var L = JI(id) || []; add('kokuban:' + id, 64, 96, function (g, w, h) {
        g.fillStyle = '#8a6a48'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f4a3a'; g.fillRect(4, 4, w - 8, h - 8);
        g.fillStyle = '#f4f0e0'; g.textAlign = 'center'; g.textBaseline = 'middle'; L.forEach(function (s, i) { fitText(g, s, w - 14, i ? 9 : 10, i ? 500 : 700, FONT_R); g.fillText(s, w / 2, 18 + i * 18); });
        g.fillStyle = '#f0a0a0'; g.beginPath(); g.arc(w * 0.7, h - 18, 5, 0, 7); g.fill(); g.fillStyle = '#f0e080'; g.beginPath(); g.arc(w * 0.35, h - 16, 4, 0, 7); g.fill();
      });
    });
    Object.keys(OKU).forEach(function (k) { add('oku:' + k, 256, 160, OKU[k]); });
    add('shitsugaiki', 64, 48, function (g, w, h) { g.fillStyle = '#efeee8'; g.fillRect(0, 0, w, h); g.fillStyle = '#9aa0a4'; g.beginPath(); g.arc(w * 0.38, h / 2, 17, 0, 7); g.fill(); g.strokeStyle = '#e8e8e4'; g.lineWidth = 2; for (var i = 0; i < 5; i++) { g.beginPath(); g.arc(w * 0.38, h / 2, 4 + i * 3, 0, 7); g.stroke(); } g.fillStyle = '#c8c8c0'; g.fillRect(w * 0.76, 6, 10, h - 12); });
    add('sudare', 64, 96, function (g, w, h) { g.fillStyle = '#c8a86a'; g.fillRect(0, 0, w, h); for (var y = 0; y < h; y += 3) { g.fillStyle = 'rgba(120,90,40,0.35)'; g.fillRect(0, y, w, 1); } g.fillStyle = 'rgba(90,60,30,0.6)'; g.fillRect(w * 0.25, 0, 2, h); g.fillRect(w * 0.75, 0, 2, h); });
    add('sainpole', 32, 128, function (g, w, h) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); for (var i = -4; i < 12; i++) { g.fillStyle = i % 2 ? '#d83a3a' : '#2a5ab0'; g.save(); g.translate(0, i * 16); g.transform(1, 0.6, 0, 1, 0, 0); g.fillRect(0, 0, w, 7); g.restore(); } });
    add('noren', 128, 96, function (g, w, h) { g.fillStyle = '#2f3a5a'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,0)'; for (var i = 1; i < 4; i++) { g.clearRect(i * w / 4 - 1.5, 18, 3, h); } g.fillStyle = '#f3eee0'; g.beginPath(); g.arc(w / 2, h * 0.55, 15, 0, 7); g.fill(); g.fillStyle = '#2f3a5a'; g.font = '800 18px ' + FONT_M; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('そ', w / 2, h * 0.56); });
    add('noren_kashi', 128, 96, function (g, w, h) { g.fillStyle = '#7a4a6a'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,0)'; for (var i = 1; i < 4; i++) { g.clearRect(i * w / 4 - 1.5, 18, 3, h); } g.fillStyle = '#f3eee0'; g.beginPath(); g.arc(w / 2, h * 0.55, 16, 0, 7); g.fill(); g.fillStyle = '#7a4a6a'; g.font = '800 18px ' + FONT_M; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('菓', w / 2, h * 0.56); });
    add('hiroba_yuka', 512, 448, function (g, w, h) {
      g.clearRect(0, 0, w, h); rr(g, 6, 6, w - 12, h - 12, 46); g.fillStyle = '#e6d8bc'; g.fill();
      rr(g, 26, 26, w - 52, h - 52, 34); g.fillStyle = '#b97a5e'; g.fill();
      var R = HZ.rand(8); for (var y = 30; y < h - 30; y += 12) for (var x = 30 + ((y / 12) % 2) * 12; x < w - 30; x += 24) { g.fillStyle = 'rgba(' + (R() < 0.5 ? '120,70,50' : '230,200,170') + ',' + (0.12 + R() * 0.12) + ')'; g.fillRect(x, y, 22, 10); }
      var cx = w / 2, cy = h / 2; g.fillStyle = '#ecdcbc'; g.beginPath(); g.arc(cx, cy, 92, 0, 7); g.fill(); g.fillStyle = '#c98e64'; g.beginPath(); g.arc(cx, cy, 70, 0, 7); g.fill();
      g.fillStyle = '#f2e4c4'; for (var i = 0; i < 12; i++) { g.save(); g.translate(cx, cy); g.rotate(i * Math.PI / 6); g.beginPath(); g.moveTo(-9, -24); g.lineTo(9, -24); g.lineTo(0, -66); g.closePath(); g.fill(); g.restore(); }
      g.fillStyle = '#efc87a'; g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fill();
      g.fillStyle = '#e6d8bc'; g.fillRect(cx - 40, 26, 80, cy - 92 - 26);
    });
    add('hiroba_yuka2', 625, 330, function (g, w, h) { sprHirobaYuka(g, w, h); });
    add('toori_yuka_a', 144, 288, function (g, w, h) { sprTooriYuka(g, w, h, 1); });
    add('toori_yuka_b', 144, 288, function (g, w, h) { sprTooriYuka(g, w, h, 2); });
    add('manhole', 64, 64, function (g, w, h) { sprManhole(g, w, h, 0); });
    add('manhole2', 64, 64, function (g, w, h) { sprManhole(g, w, h, 1); });
    add('tenji_sen', 32, 320, function (g, w, h) { sprTenji(g, w, h, 0); });
    add('tenji_ten', 96, 96, function (g, w, h) { sprTenji(g, w, h, 1); });
    add('gureeting', 192, 40, function (g, w, h) { sprGureeting(g, w, h); });
    for (var yv = 0; yv < 3; yv++) (function (v) { add('yogore_' + v, 288, 72, function (g, w, h) { sprYogore(g, w, h, v); }); })(yv);
    for (var kv = 0; kv < 3; kv++) (function (v) { add('yoko_kanban_' + v, 64, 128, function (g, w, h) { sprYokoKanban(g, w, h, v); }); })(kv);
    if (saiO() >= 1) add('sharin', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h); var c = 64;
      g.strokeStyle = '#2a2a2c'; g.lineWidth = 9; g.beginPath(); g.arc(c, c, 56, 0, 7); g.stroke();
      g.strokeStyle = '#b8bcc0'; g.lineWidth = 2.6; g.beginPath(); g.arc(c, c, 50, 0, 7); g.stroke();
      g.strokeStyle = 'rgba(150,155,160,0.85)'; g.lineWidth = 1;
      for (var i = 0; i < 16; i++) { var a = i / 16 * 6.2832; [0.16, -0.16].forEach(function (d) { g.beginPath(); g.moveTo(c + Math.cos(a + d) * 9, c + Math.sin(a + d) * 9); g.lineTo(c + Math.cos(a) * 49, c + Math.sin(a) * 49); g.stroke(); }); }
      g.fillStyle = '#8a8e92'; g.beginPath(); g.arc(c, c, 8, 0, 7); g.fill(); g.fillStyle = '#d4d6d8'; g.beginPath(); g.arc(c, c, 4, 0, 7); g.fill();
      g.fillStyle = '#5a5a5c'; g.fillRect(c - 1.5, c - 56, 3, 7);
    });
    else add('sharin', 64, 64, function (g, w, h) { g.clearRect(0, 0, w, h); g.strokeStyle = '#2f2f30'; g.lineWidth = 5; g.beginPath(); g.arc(32, 32, 28, 0, 7); g.stroke(); g.strokeStyle = '#9a9ea2'; g.lineWidth = 1.6; for (var i = 0; i < 8; i++) { var a = i / 8 * 3.1416; g.beginPath(); g.moveTo(32 + Math.cos(a) * 26, 32 + Math.sin(a) * 26); g.lineTo(32 - Math.cos(a) * 26, 32 - Math.sin(a) * 26); g.stroke(); } g.fillStyle = '#8a8e92'; g.beginPath(); g.arc(32, 32, 4, 0, 7); g.fill(); });
    add('kanban_club', 128, 40, function (g, w, h) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a6aa8'; fitText(g, machi(JI('クラブ') || ''), w - 10, 18, 700, FONT_R); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(machi(JI('クラブ') || ''), w / 2, h / 2); });
    var cv = pack();
    var tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
    ST.tex = tex;
  }
  function yukaTex() {
    var S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S; var g = cv.getContext('2d'), R = HZ.rand(41);
    var bw = S / 12, bh = S / 24;
    g.fillStyle = 'rgb(148,102,80)'; g.fillRect(0, 0, S, S);
    for (var j = 0; j < 24; j++) for (var i = -1; i < 13; i++) {
      var x = i * bw + (j % 2) * bw / 2, y = j * bh, cream = R() < 0.035;
      var k = 0.93 + R() * 0.1, c = cream ? [222, 196, 170] : (R() < 0.18 ? [176, 118, 92] : [190, 128, 98]);
      g.fillStyle = 'rgb(' + (c[0] * k | 0) + ',' + (c[1] * k | 0) + ',' + (c[2] * k | 0) + ')'; g.fillRect(x + 1, y + 1, bw - 2, bh - 2);
    }
    g.fillStyle = 'rgba(120,84,66,0.22)'; for (var jj = 0; jj <= 24; jj++) g.fillRect(0, jj * bh - 0.5, S, 1);
    var t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 2.4, 1 / 2.4); t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    return t;
  }
  function init() {
    if (ST.ok && BU.mats && BU.mats.st) return;
    if (!ST.ok) { draw(); ST.yuka = yukaTex(); ST.ok = true; }
    if (BU.mats && !BU.mats.st) {
      var P = HZ.hikari.patch;
      BU.mats.st = P(new THREE.MeshLambertMaterial({ vertexColors: true, map: ST.tex, alphaTest: 0.35, side: THREE.DoubleSide }));
      BU.mats.st_yuka = P(new THREE.MeshLambertMaterial({ vertexColors: true, map: ST.yuka }));
    }
  }
  var _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
  function mtx(W, lx, ly, lz, sx, sy, sz, ry, rx) {
    _e.set(rx || 0, ry || 0, 0, 'YXZ'); _q.setFromEuler(_e); _p.set(lx, ly, lz); _s.set(sx, sy, sz);
    return new THREE.Matrix4().multiplyMatrices(W.F, new THREE.Matrix4().compose(_p, _q, _s));
  }
  function ita(ctx, W, name, lx, ly, lz, w, h, ry, o) {
    o = o || {}; var r = ST.rect[name]; if (!r) return;
    var rx = o.rx || 0, m = mtx(W, lx, ly, lz, w, h, 1, ry || 0, rx);
    m.multiply(new THREE.Matrix4().makeTranslation(0, 0.5, 0));
    ctx.K.add(T.plane, m, HZ.col(o.c || '#ffffff'), { mat: 'st', uvRect: r, kind: o.kind == null ? 10 : o.kind, kumi: o.kumi || 0, tane: o.tane == null ? 0 : o.tane });
  }
  function ita2(ctx, W, name, lx, ly, lz, w, h, ry, o) {
    var r = ry || 0, dx = Math.sin(r) * 0.006, dz = Math.cos(r) * 0.006;
    ita(ctx, W, name, lx + dx, ly, lz + dz, w, h, r, o); ita(ctx, W, name, lx - dx, ly, lz - dz, w, h, r + Math.PI, o);
  }
  function box(W, lx, ly, lz, sx, sy, sz, c, o) { return W.box(lx, ly, lz, sx, sy, sz, c, o || { kind: 8 }); }
  function pick(R, a) { return a[(R() * a.length) | 0]; }
  function potSai(W, px, y0, z, w, h, d, c) {
    box(W, px, y0 + h - 0.03, z, w + 0.04, 0.03, d + 0.04, dim(c, 0.88), { kind: 8 }); box(W, px, y0 - 0.0, z, w + 0.06, 0.022, d + 0.06, dim(c, 0.75), { kind: 8 });
    box(W, px, y0 + h - 0.005, z, w - 0.05, 0.012, d - 0.05, '#4a3a2c', { kind: 8 });
  }
  function dim(hex, k) { var n = parseInt(hex.slice(1), 16), r = Math.round((n >> 16) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k); return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }
  function yuka(ctx, W, name, cx, ly, cz, sx, sz, ry, kind) {
    var r = ST.rect[name]; if (!r) return;
    ctx.K.add(T.plane, mtx(W, cx, ly, cz, sx, sz, 1, ry || 0, -Math.PI / 2), HZ.col('#ffffff'), { mat: 'st', uvRect: r, kind: kind == null ? 2 : kind });
  }
  var HA = ['#3a7042', '#4f8f48', '#72b350', '#9acf66'];
  function ki(ctx, W, R, tx, tz, s, y0) {
    var bark = '#6b4a34', bark2 = '#523826', i;
    W.geo(T.cyl8, tx, y0, tz, 0.62 * s, 0.4 * s, 0.62 * s, bark2, { kind: 7 });
    if (BU.fuyu && BU.fuyu()) { BU.kareki(ctx, W, HZ.rand(((tx * 7.3 + tz * 3.1) * 100) | 0), { x: tx, z: tz, y: y0 + 0.3 * s, H: 4.6 * s, cr: 2.0 * s, d: 0.36 * s, bark: bark, eda: 5, full: true }); for (i = 0; i < 48; i++) R(); return; }
    W.geo(T.cyl8, tx, y0 + 0.3 * s, tz, 0.36 * s, 1.5 * s, 0.36 * s, bark, { kind: 7 });
    W.geo(T.cyl8, tx + 0.05 * s, y0 + 1.7 * s, tz - 0.02 * s, 0.24 * s, 1.4 * s, 0.24 * s, bark, { kind: 7 });
    var top = W.pt(tx + 0.05 * s, y0 + 3.0 * s, tz - 0.02 * s);
    [[-1.0, 3.1, 0.3], [1.1, 3.3, -0.2], [0.1, 3.6, 0.7], [-0.3, 3.9, -0.6]].forEach(function (b, bi) {
      ctx.bou(top, W.pt(tx + b[0] * s, y0 + (b[1] + 0.5) * s - 0.2 * s, tz + b[2] * s), (0.09 - bi * 0.008) * s, bark, { kind: 7 });
    });
    var L = [
      [-1.0, 2.7, 0.3, 1.9, 0], [1.1, 2.8, -0.1, 1.8, 0], [0.1, 2.6, 0.9, 1.7, 0], [0.0, 3.0, -0.8, 1.8, 0], [-0.1, 2.8, 0.1, 1.9, 0],
      [-0.7, 3.5, 0.2, 1.9, 1], [0.8, 3.6, 0.1, 1.9, 1], [0.0, 3.4, 0.8, 1.6, 1], [-0.1, 3.8, -0.6, 1.8, 1], [0.0, 4.2, 0.0, 1.8, 1],
      [-0.5, 4.0, 0.5, 1.2, 2], [0.5, 4.3, 0.2, 1.2, 2], [-0.2, 4.6, -0.2, 1.3, 2], [0.9, 3.7, 0.6, 1.0, 2],
      [-0.4, 4.6, 0.35, 0.8, 3], [0.35, 4.8, 0.1, 0.7, 3], [-0.95, 3.9, 0.65, 0.7, 3]];
    L.forEach(function (c) { W.geo(T.ball, tx + c[0] * s, y0 + (c[1] + 0.5 - c[3] * 0.4) * s, tz + c[2] * s, c[3] * s, c[3] * 0.84 * s, c[3] * s, HA[c[4]], { kind: 7 }); });
    for (i = 0; i < 12; i++) {
      var a = R() * 6.283, rr = 0.95 + R() * 0.45, hy = 3.3 + R() * 1.9, tone = hy > 4.0 ? 2 : (hy > 3.3 ? 1 : 0), sz = (0.4 + R() * 0.25) * s;
      W.geo(T.ball0, tx + Math.cos(a) * rr * s, y0 + hy * s - 0.3 * s, tz + Math.sin(a) * rr * 0.9 * s, sz, sz * 0.85, sz, HA[tone], { kind: 7 });
    }
  }
  BU.touroku('アーケード', {
    B: function (ctx, row) { init(); arcade(ctx, row, true); },
    C: function (ctx, row) { init(); arcade(ctx, row, false); },
    atari: function (row, AT) {
      var x = row.x, y = row['地面'], sw = row['通りのはば'];
      (row['屋根'] || []).forEach(function (seg) { var za = Math.min(seg[0], seg[1]), len = Math.abs(seg[0] - seg[1]); for (var pz = 0; pz <= len + 0.01; pz += row['柱の間'] || 9) [-1, 1].forEach(function (s) { AT.hashira(x + s * (sw / 2 - 0.25), za + pz, 0.14, y, y + row['屋根の下']); }); });
      [row.z[1] + 0.4, row.z[0] - 0.4].forEach(function (gz) { [-1, 1].forEach(function (s) { AT.hashira(x + s * (sw / 2 + 0.3), gz, 0.3, y, y + 9); }); });
    }
  });
  function arcade(ctx, row, full) {
    var x = row.x, y = row['地面'], sw = row['通りのはば'], lo = row['屋根の下'], hi = row['屋根の上'], cols = row['屋根の色'] || ['#d8d4c6'], R = BU.rnd(row);
    var W = ctx.waku(x, y, 0, 0), za0 = row.z[0], za1 = row.z[1], hw = sw / 2;
    W.box(0, 0.0, (za0 + za1) / 2, sw, 0.05, za1 - za0, '#ffffff', { kind: 2, mat: 'st_yuka', moyou: 'なし' });
    if (full) [-1, 1].forEach(function (s) {
      W.box(s * (hw - 0.3), 0.05, (za0 + za1) / 2, 0.6, 0.012, za1 - za0, '#e9e1cf', { kind: 2 });
      W.box(s * (hw - 0.66), 0.05, (za0 + za1) / 2, 0.12, 0.008, za1 - za0, '#8f8a82', { kind: 2 });
    });
    if (full) {
      for (var zt = za1 - 6, ti = 0; zt > za0 + 5; zt -= 12, ti++) yuka(ctx, W, ti % 2 ? 'toori_yuka_b' : 'toori_yuka_a', 0, 0.062, zt, 6, 12, (ti % 3 === 2) ? Math.PI : 0);
      for (var zs = za1 - 1.5; zs > za0 + 1; zs -= 3) yuka(ctx, W, 'tenji_sen', -(hw - 2.3), 0.066, zs, 0.3, 3.0, 0);
      [[-77, 2.4, 'manhole'], [-96, -2.2, 'manhole2'], [-124, 2.3, 'manhole'], [-62, -2.5, 'manhole2'], [-140, -2.0, 'manhole']].forEach(function (m) { yuka(ctx, W, m[2], m[1], 0.068, m[0], 0.7, 0.7, m[0] * 0.3); });
      [-1, 1].forEach(function (sg) { for (var zg = za1 - 4; zg > za0 + 3; zg -= 10) yuka(ctx, W, 'gureeting', sg * (hw - 0.66), 0.062, zg, 1.2, 0.12, Math.PI / 2); });
    }
    (row['屋根'] || []).forEach(function (seg, si) {
      var zA = Math.min(seg[0], seg[1]), zB = Math.max(seg[0], seg[1]), len = zB - zA, step = row['アーチの間'] || 4.5;
      var nb = Math.max(1, Math.round(len / step)), bl = len / nb;
      for (var b = 0; b < nb; b++) {
        var c = cols[R() < 0.62 ? 0 : (R() < 0.6 ? 1 : 2) % cols.length];
        var m = mtx(W, 0, lo, zA + (b + 0.5) * bl, bl - 0.02, (hi - lo) * 2, sw + 0.02, Math.PI / 2, 0);
        ctx.K.add(T.half, m, HZ.col(c), { mat: 'usui', kind: 9, kumi: 3, tane: 0.5 });
      }
      if (!full) return;
      W.box(0, hi + 0.005, (zA + zB) / 2, 1.5, 0.02, len - 0.1, '#f4f0e2', { mat: 'usui', kind: 9, kumi: 3, tane: 0.5 });
      [-1, 1].forEach(function (sg) { var ang = Math.PI / 2 + sg * 0.62, px = Math.cos(ang) * hw, py = lo + Math.sin(ang) * (hi - lo);
        var mB = mtx(W, px, py + 0.01, (zA + zB) / 2, 1.1, 0.02, len - 0.1, 0, 0); mB.multiply(new THREE.Matrix4().makeRotationZ(-sg * 0.55));
        ctx.K.add(T.box, mB, HZ.col('#b9b6ac'), { mat: 'usui', kind: 9, kumi: 3, tane: 0.5 }); });
      for (var a = 0; a <= nb; a++) {
        var zz = zA + a * bl, n = 9;
        for (var k = 0; k < n; k++) {
          var b0 = Math.PI * k / n, b1 = Math.PI * (k + 1) / n;
          ctx.bou(W.pt(Math.cos(b0) * hw, lo + Math.sin(b0) * (hi - lo) - 0.04, zz), W.pt(Math.cos(b1) * hw, lo + Math.sin(b1) * (hi - lo) - 0.04, zz), 0.09, '#7b7672', { kind: 8 });
        }
      }
      [0.0, 0.33, -0.33, 0.66, -0.66].forEach(function (f) { var ang = Math.PI / 2 + f * 0.9; ctx.bou(W.pt(Math.cos(ang) * hw * 0.99, lo + Math.sin(ang) * (hi - lo) - 0.06, zA), W.pt(Math.cos(ang) * hw * 0.99, lo + Math.sin(ang) * (hi - lo) - 0.06, zB), 0.07, '#86817c', { kind: 8 }); });
      [-1, 1].forEach(function (s) { box(W, s * (hw - 0.05), lo - 0.32, (zA + zB) / 2, 0.22, 0.32, len, EN, { kind: 4 }); });
      var pstep = row['柱の間'] || 9;
      for (var pz = 0; pz <= len + 0.01; pz += pstep) {
        [-1, 1].forEach(function (s) {
          var px = s * (hw - 0.25), pzz = zA + pz;
          W.box(px, 0, pzz, 0.24, lo, 0.24, EN, { kind: 4 });
          W.box(px, 0, pzz, 0.34, 0.35, 0.34, '#7d3529', { kind: 4 });
          if (row['街灯']) {
            var ly = 3.6;
            ctx.bou(W.pt(px, ly + 0.25, pzz), W.pt(px - s * 0.55, ly + 0.25, pzz), 0.05, '#6a5a52', { kind: 8 });
            [0.32, 0.58].forEach(function (d, di) {
              var gx = px - s * d, gy = ly - 0.05 - di * 0.02;
              W.geo(T.ball, gx, gy - 0.16, pzz, 0.26, 0.3, 0.26, '#fff3d6', { kind: 9, kumi: 3, tane: 0.5, mat: 'st', uvRect: ST.rect.shiro });
              if (di === 0) ctx.glow(W.pt(gx, gy, pzz), 0.55, '#ffd28a', 3);
            });
          }
          if (row['旗'] && Math.round(pz / pstep) % 2 === (s > 0 ? 0 : 1)) {
            ctx.bou(W.pt(px, 5.35, pzz), W.pt(px - s * 0.75, 5.35, pzz), 0.03, '#6a5a52', { kind: 8 });
            ita2(ctx, W, 'hata', px - s * 0.43, 4.05, pzz, 0.5, 1.3, 0, { kind: 8 });
          }
          if (row['スピーカー'] && Math.round(pz / pstep) % 2 === 0) {
            box(W, px - s * 0.16, 5.75, pzz, 0.2, 0.26, 0.3, '#e9e6de');
          }
        });
      }
      for (var lz = bl / 2; lz < len; lz += bl) {
        var tn = R();
        ctx.bou(W.pt(0, hi - 0.1, zA + lz), W.pt(0, lo + 0.25, zA + lz), 0.02, '#5a5552', { kind: 8 });
        W.geo(T.cyl8, 0, lo + 0.05, zA + lz, 0.62, 0.2, 0.62, '#f6efe0', { kind: 9, kumi: tn < 0.5 ? 5 : 3, tane: tn, mat: 'st', uvRect: ST.rect.shiro });
        if (tn < 0.5) ctx.glow(W.pt(0, lo, zA + lz), 0.8, '#ffe0b0', 5);
      }
    });
    [za1 + 0.4, za0 - 0.4].forEach(function (gz, gi) {
      var Wg = ctx.waku(x, y, gz, gi === 0 ? 0 : Math.PI);
      [-1, 1].forEach(function (s) {
        Wg.box(s * (hw + 0.3), 0, 0, 0.5, hi + 1.1, 0.5, EN, { kind: 4 });
        Wg.box(s * (hw + 0.3), 0, 0, 0.66, 0.5, 0.66, '#7d3529', { kind: 4 });
        Wg.box(s * (hw + 0.3), hi + 1.1, 0, 0.62, 0.12, 0.62, '#7d3529', { kind: 4 });
      });
      Wg.box(0, lo + 0.1, 0, sw + 1.2, 0.36, 0.4, EN, { kind: 4 });
      Wg.box(0, hi - 0.55, 0, sw + 1.1, 1.55, 0.3, '#f6efdc', { kind: 4 });
      Wg.box(0, hi - 0.62, 0, sw + 1.3, 0.1, 0.38, EN, { kind: 4 }); Wg.box(0, hi + 1.0, 0, sw + 1.3, 0.1, 0.38, EN, { kind: 4 });
      if (row['名前']) ctx.moji(row['名前'], sw - 0.4, Wg.mat(0, hi + 0.22, 0.16, 1, 1, 1), { kumi: 5 });
    });
  }
  var KABE = ['#ece4d4', '#e4ddcc', '#dcdad2', '#efe6d2', '#e2d6c2', '#e8e0cc', '#dfe3de', '#e9dccb'];
  var YANE = ['#5b5e62', '#4e4038', '#7a3b2e', '#3d4145', '#5a5048'];
  var SENTAKU = ['#ffffff', '#f2c6d0', '#a8c8e8', '#f6e08a', '#c8e0b0', '#ffffff', '#e8a07a', '#9ab0d8'];
  BU.touroku('店', {
    B: function (ctx, row) { init(); mise(ctx, row, true); },
    C: function (ctx, row) { init(); mise(ctx, row, false); },
    atari: function (row, AT) {
      var nishi = row['並び'] === '西', x0 = row.x[0], x1 = row.x[1], za = row.z[0], zb = row.z[1], y = row['地面'], kai = row['階'] || 2, top = y + 3.4 + 2.9 * kai;
      if (row['中']) {
        var N = nakaOf(row), umax = 0;
        if (N) (N['部屋'] || []).forEach(function (r) { r['多角形'].forEach(function (p) { umax = Math.max(umax, p[0]); }); });
        var D = x1 - x0;
        if (umax < D - 0.05) { var ua = umax, ub = D; var xa = nishi ? x1 - ub : x0 + ua, xb = nishi ? x1 - ua : x0 + ub; AT.kabe((xa + xb) / 2, (za + zb) / 2, 0, xb - xa, zb - za - 0.04, y - 0.5, top); }
        if (N) (N['あたりの箱' + (row['クラブ'] && row['クラブ'] !== 'ep01' ? '_ep08' : '')] || N['あたりの箱'] || []).concat(row['クラブ'] && row['クラブ'] !== 'ep01' ? (N['あたりの箱'] || []) : []).forEach(function (b) {
          var G = N['原点'], su = G['u の向き'] === '西' ? -1 : 1;
          var xA = G.x + su * b.u[0], xB = G.x + su * b.u[1], zA = G.z - b.v[0], zB = G.z - b.v[1];
          AT.kabe((xA + xB) / 2, (zA + zB) / 2, 0, Math.abs(xB - xA), Math.abs(zB - zA), y - 0.2, y + 0.05 + (b['高さ'] || 1));
        });
        var K2 = N && N['2階のあたり'];
        if (K2) {
          var G2 = N['原点'], su2 = G2['u の向き'] === '西' ? -1 : 1, FL2 = y + K2['床'];
          var wx = function (u) { return G2.x + su2 * u; }, wz = function (v) { return G2.z - v; };
          (K2['床の箱'] || []).forEach(function (q) { AT.yuka((wx(q[0]) + wx(q[1])) / 2, (wz(q[2]) + wz(q[3])) / 2, 0, Math.abs(wx(q[1]) - wx(q[0])), Math.abs(wz(q[3]) - wz(q[2])), FL2, 0.3); });
          (K2['壁'] || []).forEach(function (q) { AT.sen([[wx(q[0]), wz(q[1])], [wx(q[2]), wz(q[3])]], 0.15, function () { return FL2 - 0.25; }, function () { return FL2 + K2['高さ']; }); });
          var ks = K2['階段'];
          if (ks) AT.kaidan([wx(ks.u), wz(ks.v[0]), y], [wx(ks.u), wz(ks.v[1]), FL2], ks['はば'], ks['段'], y - 0.2);
        }
      } else {
        var front = row['開'] ? 0.9 : 0.25;
        var xa2 = nishi ? x0 : x0 + front, xb2 = nishi ? x1 - front : x1;
        AT.kabe((xa2 + xb2) / 2, (za + zb) / 2, 0, xb2 - xa2, zb - za - 0.04, y - 0.5, top);
      }
      if (!nishi) {
        var hu = uraHut(row, zb - za);
        AT.kabe(x1 + (row['裏'] - 0.2) / 2, za + 0.075, 0, row['裏'] - 0.2, 0.15, y - 0.5, y + 1.3);
        if (hu) AT.kabe(x1 + hu.z0 + hu.d / 2, zb - 0.3 - hu.s0 - hu.w / 2, 0, hu.d, hu.w, y - 0.5, y + 3);
      }
    }
  });
  function nakaOf(row) {
    var S = HZ.S; if (!S || !S.naka) return null;
    for (var k in S.naka) if (S.naka[k]._tatemono === row || (S.naka[k]['建物'] === row.id)) return S.naka[k];
    return null;
  }
  function uraDoor(N, Wd, nishi) {
    var d = null; if (N) (N['戸'] || []).forEach(function (t) { if (t.id === 'uraguchi') d = t; });
    if (!d) return null;
    var v = (d['壁'][0][1] + d['壁'][1][1]) / 2, w = Math.abs(d['壁'][1][1] - d['壁'][0][1]);
    return { dx: nishi ? -Wd / 2 + v : Wd / 2 - v, w: w, open: !d['閉'], h: d['高さ'] || 2.0 };
  }
  function uraHut(row, Wd) {
    if (row['並び'] === '西') return null;
    if (row.id === 'mise_e01') return { z0: 3.2, d: 3.4, w: 4.4, s0: 0.4 };
    return Wd < 4.6 ? null : { z0: 6.6, d: 1.9, w: 2.2, s0: 0.5 };
  }
  var URA_TO = ['#4a5a52', '#5a4a3e', '#6a6e72', '#3e5a7a', '#7a4a3a', '#58645e'];
  function uraDeko(ctx, W, row, k, D, Wd, nishi, N) {
    var box = function (W_, a, b, c, d, e, f, col, o) { return W_.box(a, b, c, d, e, f, col, o || { kind: 8, kage: true }); };
    var kg = function (W_, g, a, b, c, d, e, f, col, o) { return W_.geo(g, a, b, c, d, e, f, col, o || { kind: 8, kage: true }); };
    var R2 = BU.rnd({ id: row.id + '_ura' }), hw = Wd / 2, z0 = -D, sh = (k && k['種類']) || '_', ura = row['裏'] || 11, aite = !!row['開'] || !!row['中'];
    var UD = uraDoor(N, Wd, nishi), dw = 0.92, dh = 2.05, dx, isOpen = false;
    if (UD) { dx = UD.dx; dw = UD.w + 0.04; dh = UD.h; isOpen = UD.open; }
    else dx = Wd < 4.2 ? 0 : (nishi ? (R2() < 0.5 ? 1 : -1) : -1) * (hw - 1.0);
    var tc = aite ? pick(R2, URA_TO) : '#7a5a48';
    box(W, dx, 0, z0 - 0.32, dw + 0.5, 0.1, 0.64, '#b9b6ae');
    [-1, 1].forEach(function (s) { box(W, dx + s * (dw / 2 + 0.04), 0.1, z0 - 0.05, 0.08, dh - 0.04, 0.1, '#c9c6bc'); });
    box(W, dx, dh + 0.06, z0 - 0.05, dw + 0.16, 0.08, 0.1, '#c9c6bc');
    if (isOpen) {
      box(W, dx + dw + 0.08, 0.12, z0 - 0.14, dw - 0.06, dh - 0.08, 0.05, tc);
      box(W, dx + dw * 1.5 - 0.1, 1.0, z0 - 0.17, 0.05, 0.16, 0.04, '#c8c8c8');
      box(W, dx + dw / 2 + 0.02, 0.1, z0 - 0.22, 0.04, 0.5, 0.04, '#8a8a86');
    } else {
      box(W, dx, 0.1, z0 - 0.04, dw, dh - 0.06, 0.05, tc);
      box(W, dx, 0.1, z0 - 0.07, dw - 0.14, 0.26, 0.012, '#2a2e30');
      for (var lv = 0; lv < 3; lv++) box(W, dx, 1.62 + lv * 0.07, z0 - 0.07, dw - 0.36, 0.022, 0.012, '#2a2e30');
      box(W, dx + dw / 2 - 0.14, 1.0, z0 - 0.09, 0.05, 0.16, 0.04, '#c8c8c8');
    }
    box(W, dx, dh + 0.18, z0 - 0.3, dw + 0.7, 0.05, 0.6, '#6a6e72');
    [-1, 1].forEach(function (s) { box(W, dx + s * (dw / 2 + 0.28), dh + 0.1, z0 - 0.1, 0.03, 0.1, 0.18, '#5a5e62'); });
    var lx = dx - (dx > 0 ? 1 : -1) * 0, lamp = dx + (dx > 0 ? -1 : 1) * (dw / 2 + 0.5);
    box(W, lamp, dh + 0.12, z0 - 0.07, 0.2, 0.15, 0.1, '#d6d6d0'); box(W, lamp, dh + 0.14, z0 - 0.16, 0.14, 0.1, 0.1, '#fff6dc');
    ctx.glow(W.pt(lamp, dh + 0.2, z0 - 0.3), 0.9, '#ffe2b0', 3);
    box(W, dx + (dx > 0 ? -1 : 1) * (dw / 2 + 0.5), 1.55, z0 - 0.04, 0.18, 0.1, 0.02, '#f4f2ea');
    var pxp = (dx > 0 ? -1 : 1) * (hw - 0.3);
    ctx.bou(W.pt(pxp, 3.2, z0 - 0.07), W.pt(pxp, 0, z0 - 0.07), 0.04, '#9a9a96', { kind: 8, kage: true });
    box(W, pxp, 1.6, z0 - 0.07, 0.09, 0.05, 0.09, '#7a7a76');
    var mx = dx + (dx > 0 ? -1 : 1) * (dw / 2 + 0.95);
    if (Math.abs(mx) < hw - 0.4) { box(W, mx, 1.15, z0 - 0.08, 0.34, 0.44, 0.14, '#d2d2cc'); box(W, mx, 1.4, z0 - 0.16, 0.2, 0.12, 0.02, '#9ab0b8'); }
    var free = [];
    for (var fx = -hw + 0.5; fx <= hw - 0.5; fx += 0.7) if (Math.abs(fx - dx) > dw / 2 + 0.6 && Math.abs(fx - pxp) > 0.3) free.push(fx);
    function take() { return free.length ? free.splice((R2() * free.length) | 0, 1)[0] : null; }
    var np = 0, items = [], big = Math.min(free.length, aite ? 3 : 1);
    if (sh === 'sakana' || row.id === 'mise_e01') items = ['hassuu', 'crate', 'hassuu', 'ice'];
    else if (sh === 'yasai') items = ['danb', 'crate', 'danb', 'danb'];
    else if (sh === 'hana') items = ['bucket', 'bucket', 'bucket', 'crate'];
    else if (sh === 'pan') items = ['fukuro', 'fukuro', 'crate', 'danb'];
    else if (sh === 'soba' || sh === 'kome') items = ['fukuro', 'danb', 'bucket'];
    items = items.concat(['outdoor', 'gas', 'bucket', 'danb']);
    for (var qi = 0; qi < items.length && np < big; qi++) {
      var ix = take(); if (ix == null) break; np++;
      var it = items[qi], zz = z0 - 0.3;
      if (it === 'hassuu') { box(W, ix, 0, zz, 0.62, 0.6, 0.42, '#f6f8f8', { kind: 8, kage: true }); box(W, ix, 0.2, zz - 0.211, 0.62, 0.012, 0.01, '#cfd6d8'); box(W, ix, 0.4, zz - 0.211, 0.62, 0.012, 0.01, '#cfd6d8'); }
      else if (it === 'crate') { box(W, ix, 0, zz, 0.56, 0.78, 0.4, '#2f6ab0', { kind: 8, kage: true }); box(W, ix, 0.25, zz - 0.205, 0.56, 0.012, 0.01, '#245490'); box(W, ix, 0.5, zz - 0.205, 0.56, 0.012, 0.01, '#245490'); }
      else if (it === 'ice') { box(W, ix, 0, zz, 0.5, 0.7, 0.28, '#e8f2f6', { kind: 8, kage: true }); box(W, ix, 0.34, zz - 0.15, 0.36, 0.08, 0.01, '#3a7ac0'); }
      else if (it === 'danb') { box(W, ix, 0, zz, 0.6, 0.74, 0.45, '#c8a070', { kind: 8, kage: true }); box(W, ix, 0.4, zz - 0.226, 0.6, 0.012, 0.01, '#a88050'); box(W, ix, 0.2, zz - 0.226, 0.58, 0.02, 0.01, '#e8dcc0'); }
      else if (it === 'bucket') { kg(W, T.cyl8, ix, 0, zz, 0.36, 0.44, 0.36, pick(R2, ['#3a6ab0', '#8a8e92', '#d8d2c4'])); }
      else if (it === 'fukuro') { box(W, ix, 0, zz, 0.58, 0.5, 0.36, '#e8dcc2', { kind: 8, kage: true }); box(W, ix, 0.17, zz - 0.181, 0.58, 0.012, 0.01, '#cfc2a6'); box(W, ix, 0.34, zz - 0.181, 0.58, 0.012, 0.01, '#cfc2a6'); }
      else if (it === 'outdoor') { box(W, ix, 0.3, z0 - 0.2, 0.8, 0.66, 0.34, '#efeee8', { kind: 8, kage: true }); kg(W, T.cyl16, ix, 0.68, z0 - 0.37, 0.4, 0.4, 0.03, '#4a4e52', { kind: 8, kage: true, rx: Math.PI / 2 }); }
      else if (it === 'gas') { [-0.14, 0.14].forEach(function (g) { kg(W, T.cyl8, ix + g, 0, z0 - 0.22, 0.26, 0.9, 0.26, '#d8d8d4'); }); }
      else if (it === 'bike') { box(W, ix, 0.0, zz, 0.06, 0.7, 0.62, '#3a3e42'); box(W, ix, 0.62, zz - 0.2, 0.08, 0.05, 0.5, '#2a2e32'); }
    }
    if (!aite) box(W, dx, 0.9, z0 - 0.1, 0.4, 0.28, 0.01, '#e9e4d2');
    if (nishi) return;
    var hu = uraHut(row, Wd), zc = z0 - ura / 2;
    box(W, 0, 0, zc, Wd - 0.3, 0.04, ura - 0.3, '#9c9a94', { kind: 8, kage: true });
    box(W, -hw + 0.075, 0, zc, 0.15, 1.3, ura - 0.2, '#bdb8ae', { kind: 8, kage: true }); box(W, -hw + 0.075, 1.3, zc, 0.22, 0.06, ura - 0.2, '#d2cec4', { kind: 8, kage: true });
    for (var pi = 1; pi < 6; pi++) box(W, -hw + 0.075, 0, z0 - pi * (ura / 6), 0.2, 1.3, 0.1, '#aaa59b', { kind: 8, kage: true });
    if (hu) {
      var hx = hw - 0.3 - hu.s0 - hu.w / 2, hz = z0 - hu.z0 - hu.d / 2, big = row.id === 'mise_e01';
      W.box(hx, 0, hz, hu.w, big ? 2.5 : 2.2, hu.d, big ? '#d6d0bc' : '#c9c3b2', { moyou: 'モルタル' });
      W.yane('切妻', hx, big ? 2.5 : 2.2, hz, hu.w + 0.3, hu.d + 0.3, big ? 0.9 : 0.6, '#5a5e62');
      var fz = hz + hu.d / 2 + 0.02;
      box(W, hx - hu.w / 4, 0.05, z0 - hu.z0 + 0.02, big ? 1.5 : 0.9, big ? 2.1 : 1.9, 0.06, big ? '#3e5a7a' : '#6a6e72');
      if (big) {
        box(W, hx + hu.w / 4, 0.0, z0 - hu.z0 + 0.1, 1.2, 0.85, 0.55, '#c8ccd0'); box(W, hx + hu.w / 4, 0.86, z0 - hu.z0 + 0.1, 1.24, 0.05, 0.6, '#b0b6bc');
        ctx.bou(W.pt(hx + hu.w / 4, 1.2, z0 - hu.z0 + 0.1), W.pt(hx + hu.w / 4, 1.0, z0 - hu.z0 + 0.3), 0.02, '#a0a6ac', { kind: 8, kage: true });
        for (var hb = 0; hb < 4; hb++) box(W, hx - hu.w / 2 - 0.45, hb * 0.2, z0 - hu.z0 - 0.5, 0.62, 0.19, 0.42, '#f6f8f8', { kind: 8, kage: true });
        for (var ib = 0; ib < 3; ib++) box(W, hx - hu.w / 2 - 0.45, ib * 0.18, z0 - hu.z0 - 1.15, 0.5, 0.17, 0.34, '#dfeef4', { kind: 8, kage: true });
        var tz = z0 - 8.6, tx = hx - 0.6;
        box(W, tx, 0.35, tz + 0.5, 1.4, 0.12, 2.3, '#e8eaec', { kind: 8, kage: true }); box(W, tx, 0.47, tz + 0.5, 1.4, 0.3, 0.06, '#d4d6d8'); box(W, tx, 0.47, tz + 1.6, 1.4, 0.3, 0.06, '#d4d6d8');
        box(W, tx - 0.67, 0.47, tz + 0.5, 0.06, 0.3, 2.3, '#d4d6d8'); box(W, tx + 0.67, 0.47, tz + 0.5, 0.06, 0.3, 2.3, '#d4d6d8');
        box(W, tx, 0.35, tz - 1.15, 1.4, 1.2, 1.0, '#e8eaec', { kind: 8, kage: true }); box(W, tx, 0.95, tz - 1.1, 1.3, 0.5, 0.7, '#2a3a4a', { kind: 8, kage: true });
        for (var wi = 0; wi < 4; wi++) box(W, tx + (wi % 2 ? 0.66 : -0.66), 0.0, tz - (wi < 2 ? 0.8 : -1.2) + 0.0, 0.14, 0.46, 0.5, '#2a2e32', { kind: 8, kage: true });
        for (var ci = 0; ci < 3; ci++) box(W, tx - 0.3 + (ci % 2) * 0.5, 0.47, tz + 0.7 + ci * 0.5, 0.5, 0.3, 0.4, ci === 1 ? '#2f6ab0' : '#f6f8f8', { kind: 8, kage: true });
      }
    }
  }
  function wakuBou(W, cx, y0, z, w, h, c) {
    var t = 0.07;
    box(W, cx, y0, z, w, t, 0.06, c, { kind: 4 }); box(W, cx, y0 + h - t, z, w, t, 0.06, c, { kind: 4 });
    box(W, cx - w / 2 + t / 2, y0, z, t, h, 0.06, c, { kind: 4 }); box(W, cx + w / 2 - t / 2, y0, z, t, h, 0.06, c, { kind: 4 });
  }
  function mise(ctx, row, full) {
    var R = BU.rnd(row), nishi = row['並び'] === '西', x0 = row.x[0], x1 = row.x[1], za = row.z[0], zb = row.z[1], y = row['地面'];
    var D = x1 - x0, Wd = zb - za, kai = row['階'] || 2, H1 = 3.4, H = H1 + 2.9 * (kai - 1), hw = Wd / 2;
    var W = ctx.waku(nishi ? x1 : x0, y, (za + zb) / 2, nishi ? Math.PI / 2 : -Math.PI / 2);
    var kabe = KABE[(R() * KABE.length) | 0], yane = YANE[(R() * YANE.length) | 0], k = KAO(row);
    var naka = !!row['中'], aki = !!row['空き店舗'], open = !!row['開'];
    var rk = R(), kata = row['形'] || (rk < 0.22 ? 'mokuzou' : rk < 0.4 ? 'tile' : rk < 0.62 ? 'kanban' : rk < 0.78 ? 'beranda' : 'futsuu');
    if (H > 7 && kata === 'mokuzou') kata = 'tile';
    if (row['2階'] === '店のもの' && kata === 'beranda') kata = 'futsuu';
    var kabe2 = kabe, moy2 = 'モルタル', wakuC = '#c9ccc8';
    if (kata === 'mokuzou') { kabe2 = pick(R, ['#b48a5e', '#a07650', '#c29a6c']); moy2 = '板張り'; wakuC = '#7a5a3a'; }
    else if (kata === 'tile') { kabe2 = pick(R, ['#c49478', '#b8a48a', '#d2c2a4', '#a88a74']); moy2 = 'タイル'; }
    else if (kata === 'kanban') { kabe2 = pick(R, ['#8fae9f', '#c8d4d8', '#e8d2a8', '#d9c4c0', '#a9c0b4']); }
    var mise2 = row['2階の窓'] === '中から';
    if (mise2) { W.box(0, H1, -(D + 0.2) / 2, Wd - 0.04, H - H1, D - 0.2, kabe, { moyou: 'モルタル' }); }
    else W.box(0, H1, -D / 2, Wd - 0.04, H - H1, D, kabe, { moyou: 'モルタル' });
    if (full && mise2 && Wd > 5.2) {
      var sw2 = Math.min(1.7, Wd * 0.3) / 2 + 0.07, sx2 = Wd * 0.24, sT = (Wd - 0.02) / 2, yb2 = H1 + 0.72, yt2 = H1 + 2.06;
      W.box(0, H1, -0.06, Wd - 0.02, 0.72, 0.14, kabe2, { moyou: moy2 }); W.box(0, yt2, -0.06, Wd - 0.02, H - yt2, 0.14, kabe2, { moyou: moy2 });
      [[-sT, -sx2 - sw2], [-sx2 + sw2, sx2 - sw2], [sx2 + sw2, sT]].forEach(function (r) { W.box((r[0] + r[1]) / 2, yb2, -0.06, r[1] - r[0], yt2 - yb2, 0.14, kabe2, { moyou: moy2 }); });
    } else if (full && kata !== 'futsuu') W.box(0, H1, -0.06, Wd - 0.02, H - H1, 0.14, kabe2, { moyou: moy2 });
    if (full && kata === 'kanban' && H < 7) {
      W.box(0, H, -0.06, Wd - 0.02, 1.2, 0.14, kabe2, { moyou: 'モルタル' });
      W.box(0, H + 1.2, -0.04, Wd + 0.06, 0.12, 0.3, '#e9e4d8', { kind: 4 });
      W.box(0, H + 0.55, 0.0, Wd - 0.5, 0.06, 0.1, '#e9e4d8', { kind: 4 }); W.box(0, H1 + 0.25, 0.0, Wd - 0.3, 0.06, 0.1, '#e9e4d8', { kind: 4 });
    }
    if (full && kata === 'tile') W.box(0, H, -0.05, Wd + 0.02, 0.35, 0.22, '#d8d0c0', { kind: 4 });
    if (full && kata === 'mokuzou') {
      var mY = mtx(W, 0, H1 + 0.32, 0.0, Wd + 0.06, 0.08, 1.0, 0, 0.38); mY.multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.5));
      ctx.K.add(T.box, mY, HZ.col(pick(R, ['#8c5f4f', '#6e8078', '#8a7660'])), { kind: 5, moyou: '瓦' });
    }
    if (full && kata === 'beranda') {
      W.box(0, H1 + 0.02, 0.38, Wd - 0.1, 0.12, 0.76, '#d4cfc4', { kind: 4 });
      W.box(0, H1 + 1.02, 0.74, Wd - 0.1, 0.05, 0.06, '#8f9498', { kind: 8 });
      for (var bb = 0; bb <= Math.round(Wd / 0.5); bb++) W.box(-Wd / 2 + 0.06 + bb * (Wd - 0.12) / Math.round(Wd / 0.5), H1 + 0.14, 0.74, 0.025, 0.88, 0.025, '#8f9498', { kind: 8 });
      [-1, 1].forEach(function (sg) { W.box(sg * (Wd / 2 - 0.06), H1 + 0.14, 0.38, 0.04, 0.9, 0.72, '#8f9498', { kind: 8 }); });
    }
    W.yane(R() < 0.6 ? '切妻' : '片流れ', 0, H, -D / 2 - 0.2, Wd, D - 0.4, 1.3, yane, { noki: 0.25, moyou: '瓦' });
    if (!full) { W.box(0, 0, -D / 2, Wd - 0.04, H1, D, kabe, { moyou: 'モルタル' }); return; }
    (row['横の窓'] || []).forEach(function (side) {
      var minami = side === '南';
      var Ws = ctx.waku(nishi ? x1 : x0, y, (za + zb) / 2, minami ? 0 : Math.PI);
      var oku = (minami ? 1 : -1) * (nishi ? -1 : 1);
      for (var f2 = 1; f2 < kai; f2++) {
        var fy2 = H1 + (f2 - 1) * 2.9;
        for (var j = 0; j < 3; j++) { var px2 = oku * (1.6 + j * 3.4); if (mise2) wakuBou(Ws, px2, fy2 + 0.72, hw + 0.03, 1.34, 1.3, '#c9ccc8'); else box(Ws, px2, fy2 + 0.72, hw + 0.03, 1.34, 1.3, 0.06, '#c9ccc8', { kind: 4 }); BU.mado(Ws, 'f', hw + 0.065, px2, fy2 + 0.78, 1.2, 1.18, R); }
        if (R() < 0.6) { var px3 = oku * 9.4; box(Ws, px3, fy2 + 0.2, hw + 0.25, 0.78, 0.56, 0.3, '#efeee8', { kind: 8 }); ita(ctx, Ws, 'shitsugaiki', px3, fy2 + 0.2, hw + 0.41, 0.78, 0.56, 0, { kind: 8 }); }
      }
      if (!row['角の窓']) { var px4 = oku * 8.0; box(Ws, px4, 0, hw + 0.03, 0.9, 2.0, 0.06, '#8a8e92', { kind: 4 }); }
      yokoDeko(ctx, Ws, row, kai, H1, H, hw, D, oku, kabe, !!row['角の窓']);
    });
    W.box(0, H1 - 0.02, 0.0, Wd, 0.14, 0.12, '#d4cbbb', { kind: 4 });
    maeDeko(ctx, W, row, kai, H1, H, Wd, hw, kabe, kata);
    var wins2 = [];
    for (var f = 1; f < kai; f++) {
      var fy = H1 + (f - 1) * 2.9, nw = Wd > 5.2 ? 2 : 1, ww = nw === 2 ? Math.min(1.7, Wd * 0.3) : Math.min(1.8, Wd * 0.5);
      for (var i = 0; i < nw; i++) {
        var ux = nw === 2 ? (i ? 1 : -1) * Wd * 0.24 : (R() - 0.5) * Wd * 0.2;
        var tall = kata === 'beranda' && f === 1;
        if (mise2) wakuBou(W, ux, fy + 0.72, 0.03 + (kata !== 'futsuu' ? 0.06 : 0), ww + 0.14, 1.34, wakuC);
        else box(W, ux, fy + (tall ? 0.12 : 0.72), 0.03 + (kata !== 'futsuu' ? 0.06 : 0), ww + 0.14, tall ? 2.0 : 1.34, 0.06, wakuC, { kind: 4 });
        BU.mado(W, 'f', 0.065 + (kata !== 'futsuu' ? 0.06 : 0), ux, fy + (tall ? 0.18 : 0.78), ww, tall ? 1.86 : 1.22, R);
        wins2.push({ ux: ux, ww: ww, fy: fy, gz: 0.065 + (kata !== 'futsuu' ? 0.06 : 0) });
        if (kata === 'mokuzou') for (var kk = 0; kk < 7; kk++) box(W, ux - ww / 2 + (kk + 0.5) * ww / 7, fy + 0.74, 0.16, 0.035, 1.28, 0.035, '#6a4a30');
        box(W, ux, fy + 0.66, 0.06, ww + 0.24, 0.06, 0.16, '#d8d2c4', { kind: 4 });
        var kurashi = R();
        if (row['2階'] === '店のもの' && (kurashi < 0.28 || (kurashi >= 0.5 && kurashi < 0.66) || (kurashi < 0.5 && k && PLANT[k['種類']]))) {   }
        else if (kurashi < 0.28) {
          ctx.bou(W.pt(ux - ww / 2 - 0.15, fy + 2.0, 0.42), W.pt(ux + ww / 2 + 0.15, fy + 2.0, 0.42), 0.035, '#b8bcc0', { kind: 8 });
          box(W, ux - ww / 2 - 0.15, fy + 0.7, 0.2, 0.04, 1.32, 0.42, '#9aa0a4'); box(W, ux + ww / 2 + 0.15, fy + 0.7, 0.2, 0.04, 1.32, 0.42, '#9aa0a4');
          var nn = 2 + ((R() * 4) | 0);
          for (var s = 0; s < nn; s++) { var cw = 0.28 + R() * 0.3, chh = 0.4 + R() * 0.35; box(W, ux - ww / 2 + (s + 0.5) * (ww + 0.2) / nn, fy + 2.0 - chh, 0.42, cw, chh, 0.02, pick(R, SENTAKU), { kind: 8 }); }
        } else if (kurashi < 0.5) {
          for (var p = 0; p < 3; p++) { var px = ux - ww / 2 + 0.25 + p * (ww - 0.5) / 2; box(W, px, fy + 0.72, 0.12, 0.2, 0.18, 0.18, '#b8704a'); if (saiO() >= 1) potSai(W, px, fy + 0.72, 0.12, 0.2, 0.18, 0.18, '#b8704a'); W.geo(T.ball0, px, fy + 0.95, 0.12, 0.3, 0.26, 0.28, pick(R, ['#5f8f4f', '#6fa05a', '#4f7f45']), { kind: 7 }); }
        } else if (kurashi < 0.66) {
          ita(ctx, W, 'sudare', ux, fy + 1.1, 0.09, ww * 0.9, 0.9, 0, { kind: 8 });
        }
      }
      if (R() < 0.55) {
        var ax = (R() < 0.5 ? -1 : 1) * (hw - 0.55);
        box(W, ax, fy + 0.25, 0.25, 0.78, 0.56, 0.3, '#efeee8', { kind: 8 });
        ita(ctx, W, 'shitsugaiki', ax, fy + 0.25, 0.41, 0.78, 0.56, 0, { kind: 8 });
        box(W, ax, fy + 0.18, 0.25, 0.84, 0.07, 0.36, '#9a9890');
      }
    }
    if (!mise2) soto2(ctx, W, row, k, kata, Wd, hw, kai, H1, H, kabe, kata === 'futsuu' ? kabe : kabe2, wins2);
    [-1, 1].forEach(function (s) { box(W, s * (hw - 0.09), 0, 0.02, 0.18, H1, 0.12, kabe, { kind: 4, moyou: 'モルタル' }); });
    box(W, 0, 2.62, -0.05, Wd - 0.2, 0.32, 0.26, '#a9adb0', { kind: 4 });
    box(W, 0, 2.94, 0.0, Wd - 0.02, 0.62, 0.16, '#d8d2c4', { kind: 4 });
    ita(ctx, W, 'kanban:' + row.id, 0, 2.97, 0.165, Wd - 0.12, 0.56, 0, { kind: 10, kumi: open ? 5 : 0 });
    var PANSAI = saiO() >= 1 && k && k['種類'] === 'pan';
    if (saiO() >= 1) {
      var RK = BU.rnd({ id: row.id + '_sai' });
      box(W, 0, 3.555, 0.0, Wd - 0.0, 0.03, 0.2, '#b4aea0', { kind: 4 }); box(W, 0, 2.935, 0.0, Wd - 0.0, 0.03, 0.2, '#b4aea0', { kind: 4 });
      [-1, 1].forEach(function (sx2) {
        [3.02, 3.48].forEach(function (yy2) { box(W, sx2 * (Wd / 2 - 0.1), yy2, 0.167, 0.028, 0.028, 0.012, '#8a8c8c', { kind: 8 }); });
        var rl = RK(); if (rl < 0.7) ita(ctx, W, 'sabi_sai', sx2 * (Wd / 2 - 0.1), 3.48 - (0.1 + RK() * 0.16), 0.169, 0.03, 0.1 + RK() * 0.16, 0, { kind: 8 });
      });
    }
    if (open || naka) {
      var tc = k ? k['テント'] : null;
      if (tc) {
        var tw = Wd - 0.3, td = 1.0, ang = 0.42, tx = 2.86;
        var mT = mtx(W, 0, tx, 0.18, tw, td, 1, 0, Math.PI / 2 + ang); mT.multiply(new THREE.Matrix4().makeTranslation(0, 0.5, 0));
        ctx.K.add(T.plane, mT, HZ.col(tc), { mat: 'st', uvRect: ST.rect.tento, kind: 5 });
        var ey = tx - Math.sin(ang) * td, ez = 0.18 + Math.cos(ang) * td;
        ita(ctx, W, 'tento_fuchi', 0, ey - 0.26, ez, tw, 0.27, 0, { c: tc, kind: 5 });
        [-1, 1].forEach(function (s) { ctx.bou(W.pt(s * tw / 2, tx, 0.18), W.pt(s * tw / 2, ey, ez), 0.025, '#8a8a88', { kind: 8 }); });
        if (PANSAI) for (var rb = 1; rb < 6; rb++) { var rx2 = -tw / 2 + tw * rb / 6; ctx.bou(W.pt(rx2, tx - 0.012, 0.18), W.pt(rx2, ey - 0.012, ez), 0.012, '#7a2a24', { kind: 8 }); }
      } else if (k && (k['種類'] === 'soba' || k['種類'] === 'wagashi')) {
        ita2(ctx, W, k['種類'] === 'wagashi' ? 'noren_kashi' : 'noren', 0, 1.65, 0.2, Math.min(1.8, Wd * 0.5), 0.92, 0, { kind: 8 });
        box(W, 0, 2.58, 0.2, Math.min(1.9, Wd * 0.52), 0.03, 0.03, '#6a5040');
      }
      if (k && k['袖'] && R() < 0.75) {
        var sx = (R() < 0.5 ? -1 : 1) * (hw - 0.22), sy = H1 + 0.45;
        box(W, sx, sy, 0.5, 0.1, 1.72, 0.66, (k['色'] && k['色'][1]) || '#333', { kind: 8 });
        ita(ctx, W, 'sode:' + row.id, sx + 0.052, sy + 0.02, 0.5, 0.62, 1.68, Math.PI / 2, { kind: 10, kumi: 5 });
        ita(ctx, W, 'sode:' + row.id, sx - 0.052, sy + 0.02, 0.5, 0.62, 1.68, -Math.PI / 2, { kind: 10, kumi: 5 });
        ctx.bou(W.pt(sx, sy + 1.72, 0.0), W.pt(sx, sy + 1.72, 0.82), 0.03, '#6a6a68', { kind: 8 });
        if (saiO() >= 1) {
          box(W, sx, sy + 1.72, 0.5 - 0.02, 0.13, 0.03, 0.72, '#8a8e92', { kind: 8 }); box(W, sx, sy - 0.03, 0.5 - 0.02, 0.13, 0.03, 0.72, '#8a8e92', { kind: 8 });
          [1, -1].forEach(function (sg) { ita(ctx, W, 'sabi_sai', sx + sg * 0.056, sy + 1.72 - 0.3, 0.5 + 0.28, 0.05, 0.3, sg * Math.PI / 2, { kind: 8 }); });
        }
      }
      (k && k['のぼり'] || []).forEach(function (t, i) {
        var nx = (i % 2 ? 1 : -1) * (hw - 0.45), nz = 0.75;
        ctx.bou(W.pt(nx, 0, nz), W.pt(nx, 2.45, nz), 0.035, '#d8d8d4', { kind: 8 });
        ctx.bou(W.pt(nx, 2.38, nz), W.pt(nx, 2.38, nz + 0.48), 0.025, '#d8d8d4', { kind: 8 });
        ita2(ctx, W, 'nobori:' + t, nx, 0.62, nz + 0.25, 0.46, 1.72, Math.PI / 2, { kind: 8 });
        box(W, nx, 0, nz, 0.26, 0.12, 0.26, '#5a5e62');
      });
    }
    if (full) uraDeko(ctx, W, row, k, D, Wd, nishi, naka ? nakaOf(row) : null);
    if (naka) { mise_naka(ctx, W, row, k, R, kabe, D, Wd, aki); return; }
    if (open) mise_hiraki(ctx, W, row, k, R, kabe, D, Wd);
    else mise_shime(ctx, W, row, R, kabe, D, Wd);
  }
  function yokoDeko(ctx, Ws, row, kai, H1, H, hw, D, oku, kabe, kado) {
    var R2 = BU.rnd({ id: row.id + '_yoko' }), zz = hw, ox = function (d) { return oku * d; }, f2, j, i;
    var CREAM = '#d4cbbb', PIPE = '#8c9094', PIPE2 = '#6e7276';
    box(Ws, ox(D / 2), 0, zz + 0.045, D - 0.1, 0.36, 0.09, '#8e8c84', { kind: 4 });
    box(Ws, ox(D / 2), 0.36, zz + 0.05, D - 0.1, 0.04, 0.11, '#b9b5aa', { kind: 4 });
    ita(ctx, Ws, 'yogore_' + ((R2() * 3) | 0), ox(D / 2), 0.4, zz + 0.006, D - 0.1, 3.0, 0, { c: dim(kabe, 0.94), kind: 8 });
    [6.3, 9.6].forEach(function (d) {
      var wx = ox(d); box(Ws, wx, 1.45, zz + 0.04, 0.96, 0.82, 0.07, '#c9ccc8', { kind: 4 }); box(Ws, wx, 1.5, zz + 0.075, 0.82, 0.7, 0.03, '#b8cfd6', { kind: 9 });
      for (var q = 0; q < 5; q++) box(Ws, wx - 0.36 + q * 0.18, 1.5, zz + 0.11, 0.02, 0.7, 0.02, '#6c7074');
      box(Ws, wx, 1.4, zz + 0.1, 1.04, 0.05, 0.18, '#d8d2c4', { kind: 4 });
    });
    box(Ws, ox(8.0), 2.3, zz + 0.05, 0.3, 0.3, 0.1, '#a9aeaa', { kind: 8 }); box(Ws, ox(8.0), 2.36, zz + 0.1, 0.22, 0.18, 0.03, '#5a5e62', { kind: 8 });
    for (f2 = 1; f2 < kai; f2++) {
      var fy = H1 + (f2 - 1) * 2.9;
      if (f2 >= 2) box(Ws, ox(D / 2), fy - 0.05, zz + 0.05, D - 0.1, 0.14, 0.1, CREAM, { kind: 4 });
      ita(ctx, Ws, 'yogore_' + ((R2() * 3) | 0), ox(D / 2), fy - 0.02, zz + 0.006, D - 0.1, 2.9, R2() < 0.5 ? 0 : 0, { c: dim(kabe, 0.94), kind: 8 });
      for (j = 0; j < 3; j++) {
        var px = ox(1.6 + j * 3.4), v = R2();
        box(Ws, px, fy + 0.64, zz + 0.09, 1.56, 0.06, 0.2, '#d8d2c4', { kind: 4 });
        if (v < 0.2) {
          for (i = 0; i < 8; i++) box(Ws, px - 0.6 + i * 0.171, fy + 0.74, zz + 0.12, 0.022, 1.28, 0.022, '#6c7074');
          box(Ws, px, fy + 0.74, zz + 0.12, 1.3, 0.03, 0.03, '#6c7074'); box(Ws, px, fy + 1.98, zz + 0.12, 1.3, 0.03, 0.03, '#6c7074');
        } else if (v < 0.38) {
          var hc = pick(R2, ['#4f6f5a', '#8f4a3a', '#3f5f8f', '#c9b98a']);
          box(Ws, px, fy + 2.06, zz + 0.04, 1.6, 0.05, 0.46, hc, { kind: 5 }); box(Ws, px, fy + 1.98, zz + 0.04, 1.6, 0.08, 0.04, hc, { kind: 5 });
          [-0.74, 0.74].forEach(function (sx) { ctx.bou(Ws.pt(px + sx, fy + 2.05, zz + 0.06), Ws.pt(px + sx, fy + 1.78, zz + 0.07), 0.025, '#8a8e92', { kind: 8 }); });
        } else if (v < 0.56) {
          box(Ws, px, fy + 0.7, zz + 0.2, 1.26, 0.2, 0.26, pick(R2, ['#b8704a', '#8a8e92', '#c8a070']), { kind: 8 });
          for (i = 0; i < 6; i++) Ws.geo(T.ball0, px - 0.5 + i * 0.2 + R2() * 0.06, fy + 0.98, zz + 0.2, 0.26, 0.22, 0.24, pick(R2, ['#5f8f4f', '#6fa05a', '#e8607a', '#f2a0b8', '#ffd040']), { kind: 7 });
        } else if (row['2階'] === '店のもの' && v >= 0.56) {
        } else if (v < 0.74) {
          ctx.bou(Ws.pt(px - 0.7, fy + 1.0, zz + 0.3), Ws.pt(px + 0.7, fy + 1.0, zz + 0.3), 0.03, '#a8acb0', { kind: 8 });
          [-0.7, 0.7].forEach(function (sx) { ctx.bou(Ws.pt(px + sx, fy + 0.66, zz + 0.3), Ws.pt(px + sx, fy + 1.0, zz + 0.3), 0.03, '#a8acb0', { kind: 8 }); });
          box(Ws, px - 0.1, fy + 0.55, zz + 0.31, 1.1, 0.5, 0.1, pick(R2, ['#f2c6d0', '#a8c8e8', '#f6e08a', '#e8e4d8']), { kind: 8 }); box(Ws, px - 0.1, fy + 1.0, zz + 0.31, 1.1, 0.04, 0.1, '#ffffff', { kind: 8 });
        } else if (v < 0.86) {
          ctx.bou(Ws.pt(px - 0.85, fy + 1.9, zz + 0.4), Ws.pt(px + 0.85, fy + 1.9, zz + 0.4), 0.03, '#b8bcc0', { kind: 8 });
          for (i = 0; i < 4; i++) { var cw = 0.26 + R2() * 0.24, chh = 0.4 + R2() * 0.4; box(Ws, px - 0.7 + i * 0.4, fy + 1.9 - chh, zz + 0.4, cw, chh, 0.02, pick(R2, SENTAKU), { kind: 8 }); }
        }
      }
      if (R2() < 0.6) {
        var ad = 6.7 + R2() * 0.6, ax = ox(ad);
        box(Ws, ax, fy + 0.22, zz + 0.25, 0.78, 0.56, 0.3, '#efeee8', { kind: 8 }); ita(ctx, Ws, 'shitsugaiki', ax, fy + 0.22, zz + 0.41, 0.78, 0.56, 0, { kind: 8 }); box(Ws, ax, fy + 0.15, zz + 0.25, 0.84, 0.07, 0.36, '#9a9890');
        ctx.bou(Ws.pt(ax - 0.3, fy + 0.78, zz + 0.12), Ws.pt(ox(5.8), fy + 2.3, zz + 0.1), 0.05, '#e6e4dc', { kind: 8 });
      }
    }
    box(Ws, ox(D / 2), H - 0.24, zz + 0.07, D - 0.05, 0.24, 0.14, CREAM, { kind: 4 }); box(Ws, ox(D / 2), H - 0.28, zz + 0.05, D - 0.05, 0.04, 0.1, '#a89f90', { kind: 4 });
    [D - 0.38, 0.32].forEach(function (dp, k) {
      if (k && R2() < 0.4) return;
      var x = ox(dp);
      ctx.bou(Ws.pt(x, 0.1, zz + 0.1), Ws.pt(x, H - 0.3, zz + 0.1), 0.055, PIPE, { kind: 8 });
      for (var yy = 0.8; yy < H - 0.5; yy += 1.4) box(Ws, x, yy, zz + 0.05, 0.13, 0.06, 0.1, PIPE2, { kind: 8 });
      box(Ws, x, H - 0.62, zz + 0.07, 0.26, 0.4, 0.2, '#7e8286', { kind: 8 });
      ctx.bou(Ws.pt(ox(dp - (k ? -1 : 1) * 1.2), H - 0.2, zz + 0.12), Ws.pt(x, H - 0.34, zz + 0.12), 0.07, PIPE, { kind: 8 });
      box(Ws, x, 0.0, zz + 0.2, 0.12, 0.1, 0.22, PIPE2, { kind: 8 });
    });
    if (!kado) {
      var mx = ox(0.75);
      box(Ws, mx, 1.35, zz + 0.1, 0.3, 0.42, 0.14, '#cfd3d4', { kind: 8 }); box(Ws, mx, 1.52, zz + 0.18, 0.16, 0.14, 0.03, '#2a2e32', { kind: 8 });
      box(Ws, ox(1.2), 0.5, zz + 0.1, 0.42, 0.5, 0.16, '#a9aeaa', { kind: 8 }); box(Ws, ox(1.2), 0.9, zz + 0.1, 0.38, 0.04, 0.2, '#8a8e8a', { kind: 8 });
      ctx.bou(Ws.pt(mx, 1.76, zz + 0.08), Ws.pt(mx, H1 + 0.3, zz + 0.08), 0.03, '#6b6f73', { kind: 8 });
    }
    if (R2() < 0.7 && kai >= 2) {
      var kv = (R2() * 3) | 0, ky = H1 + 0.6, kx = ox(3.3);
      box(Ws, kx, ky, zz + 0.17, 0.12, 1.6, 0.42, '#8a8e92', { kind: 8 });
      ita(ctx, Ws, 'yoko_kanban_' + kv, kx + 0.062, ky + 0.02, zz + 0.17, 0.4, 1.56, Math.PI / 2, { kind: 8 });
      ita(ctx, Ws, 'yoko_kanban_' + kv, kx - 0.062, ky + 0.02, zz + 0.17, 0.4, 1.56, -Math.PI / 2, { kind: 8 });
      ctx.bou(Ws.pt(kx, ky + 1.6, zz + 0.04), Ws.pt(kx, ky + 1.6, zz + 0.4), 0.025, '#6a6a68', { kind: 8 });
    }
  }
  function maeDeko(ctx, W, row, kai, H1, H, Wd, hw, kabe, kata) {
    var R2 = BU.rnd({ id: row.id + '_mae' }), zf = kata === 'futsuu' ? 0 : 0.01, f;
    if (kata !== 'tile') { W.box(0, H - 0.2, zf + 0.05, Wd + 0.02, 0.2, 0.14, '#d4cbbb', { kind: 4 }); W.box(0, H - 0.24, zf + 0.04, Wd + 0.02, 0.04, 0.1, '#a89f90', { kind: 4 }); }
    var px = (R2() < 0.5 ? -1 : 1) * (hw - 0.12);
    ctx.bou(W.pt(px, H1 + 0.12, zf + 0.1), W.pt(px, H - 0.3, zf + 0.1), 0.05, '#8c9094', { kind: 8 });
    for (var yy = H1 + 0.5; yy < H - 0.4; yy += 1.3) box(W, px, yy, zf + 0.05, 0.12, 0.06, 0.1, '#6e7276', { kind: 8 });
    for (f = 1; f < kai; f++) ita(ctx, W, 'yogore_' + ((R2() * 3) | 0), 0, H1 + (f - 1) * 2.9 - 0.02, zf + 0.004, Wd - 0.06, 2.9, 0, { c: dim(kabe, 0.94), kind: 8 });
  }
  var AWN2 = { hana: 1, kissa: 1, cha: 1, wagashi: 1, soba: 1, yasai: 1, kome: 1 };
  var MENGOUSHI = { sakana: 1, niku: 1, kome: 1, dagashi: 1, zakka: 1, yasai: 1, toufu: 1 };
  var HISASHI = { hon: 1, kusuri: 1, denki: 1, bunbougu: 1, hakimono: 1, tokei: 1, kuriiningu: 1, tokoya: 1 };
  var BLIND = { hon: 1, kusuri: 1, denki: 1, bunbougu: 1, tokei: 1, hakimono: 1, tokoya: 1, kuriiningu: 1 };
  var PLANT = { hana: 1, kissa: 1, cha: 1, wagashi: 1, zakka: 1, yasai: 1 };
  var KANKI = { niku: 1, soba: 1, kissa: 1, toufu: 1, wagashi: 1, sakana: 1 };
  var AC2 = { denki: 1, kuriiningu: 1, niku: 1, kissa: 1, hon: 1, kusuri: 1 };
  function pn(W, x, y, z, sx, sy, c) { return W.men('f', z, x, y, sx, sy, c, { kind: 8 }); }
  var CURTAIN = { sakana: ['#dfe9ee', '#cfdde6'], yasai: ['#e6ecd2', '#d8e4c0'], niku: ['#f0dcd6', '#e8d0c8'], kome: ['#ece0c4', '#e0d2b0'], hana: ['#f6dde4', '#f0cfda'], kissa: ['#efe2cc', '#e2d0b4'], cha: ['#dfe6d0', '#cfdcc0'], wagashi: ['#f0e4ea', '#e8d4de'], soba: ['#dde0e8', '#cfd4de'], dagashi: ['#f6e6c0', '#f0d8a8'], zakka: ['#e8e0f0', '#dcd0ea'], toufu: ['#ece8dc', '#e0dccc'] };
  function tone(hex, k) { var n = parseInt(hex.slice(1), 16), r = Math.min(255, Math.round((n >> 16) * k)), g = Math.min(255, Math.round(((n >> 8) & 255) * k)), b = Math.min(255, Math.round((n & 255) * k)); return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }
  function madoNaka(W, sh, R, ux, fy, ww, gz, wi) {
    var y0 = fy + 0.8, iw = ww - 0.12, xL = ux - iw / 2, z0 = gz + 0.012, i, j, c, n, x, y;
    function B(bx, by, sx, sy, sz, cc, dz) { if (sz <= 0.035) return pn(W, bx, by, z0 + (dz || 0) + sz, sx, sy, cc); return box(W, bx, by, z0 + (dz || 0) + sz / 2, sx, sy, sz, cc); }
    function stack(sx, w, layers, hh, cols, d, lid) {
      for (var q = 0; q < layers; q++) { var cc = pick(R, cols); B(sx + (R() - 0.5) * 0.03, y0 + q * hh, w, hh - 0.005, d, cc); if (lid) B(sx, y0 + q * hh + hh - 0.03, w + 0.004, 0.022, 0.02, lid, d); }
    }
    if (BLIND[sh] && (wi % 2 === 1 || R() < 0.4)) {
      var hh = 0.5 + R() * 0.45; n = Math.round(hh / 0.075);
      for (i = 0; i < n; i++) B(ux, y0 + 1.12 - i * 0.075, iw, 0.045, 0.03, '#e9e5d8');
      B(ux, y0 + 1.1, iw + 0.02, 0.07, 0.05, '#cfc9b8');
      B(ux + iw * 0.3, y0 + 1.12 - n * 0.075, 0.008, n * 0.075, 0.012, '#bdb6a2', 0.03);
      B(ux + iw * 0.3, y0 + 1.12 - n * 0.075 - 0.06, 0.03, 0.06, 0.03, '#a8a290', 0.02);
      return;
    }
    if (wi % 2 === 1 && !BLIND[sh]) {
      c = pick(R, CURTAIN[sh] || ['#e8e0cc', '#d8d0c0']); var cw = iw * (0.28 + R() * 0.12);
      B(xL + cw / 2, y0 + 0.05, cw, 1.1, 0.03, c); B(xL + iw - cw / 2, y0 + 0.05, cw, 1.1, 0.03, c);
      for (i = 1; i < 4; i++) { B(xL + i * cw / 4, y0 + 0.05, 0.012, 1.1, 0.034, tone(c, 0.9)); B(xL + iw - i * cw / 4, y0 + 0.05, 0.012, 1.1, 0.034, tone(c, 0.9)); }
      B(ux, y0 + 1.13, iw + 0.04, 0.025, 0.04, '#6a5a48');
      return;
    }
    switch (sh) {
      case 'sakana':
        n = Math.max(2, Math.floor(iw / 0.56));
        for (i = 0; i < n; i++) stack(xL + 0.3 + i * (iw - 0.6) / Math.max(1, n - 1), 0.5, 2 + ((R() * 2) | 0), 0.3, R() < 0.2 ? ['#3f7fc0'] : ['#f6f6f2', '#eceff0'], 0.1, '#c9d3da');
        break;
      case 'yasai':
        n = Math.max(2, Math.floor(iw / 0.5));
        for (i = 0; i < n; i++) stack(xL + 0.26 + i * (iw - 0.52) / Math.max(1, n - 1), 0.44, 2 + ((R() * 2) | 0), 0.28, R() < 0.25 ? ['#4f9a3a'] : ['#b98f5f', '#c9a06a', '#a87f50'], 0.1, '#d8b684');
        break;
      case 'kome':
        n = Math.max(2, Math.floor(iw / 0.42));
        for (i = 0; i < n; i++) { x = xL + 0.22 + i * (iw - 0.44) / Math.max(1, n - 1); for (j = 0; j < 1 + ((R() * 2) | 0); j++) { B(x, y0 + j * 0.5, 0.36, 0.48, 0.1, pick(R, ['#e8dcc0', '#ddd0aa', '#f1ead4'])); B(x, y0 + j * 0.5 + 0.2, 0.24, 0.12, 0.012, '#b03a2a', 0.1); } }
        break;
      case 'niku':
        B(xL + 0.5, y0, 0.9, 0.85, 0.12, '#eef0f2'); B(xL + 0.5, y0 + 0.8, 0.92, 0.05, 0.13, '#cfd4d8'); B(xL + 0.5, y0 + 0.55, 0.3, 0.03, 0.04, '#7a8084', 0.12);
        stack(xL + 1.2, 0.4, 2, 0.28, ['#b98f5f', '#c9a06a'], 0.1, '#d8b684');
        break;
      case 'hon':
        for (i = 0; i < 3; i++) { x = xL + 0.28 + i * 0.52; if (x > xL + iw - 0.2) break; for (j = 0; j < 6 + ((R() * 3) | 0); j++) B(x + (R() - 0.5) * 0.04, y0 + j * 0.055, 0.28 + R() * 0.1, 0.05, 0.1, pick(R, ['#c0473b', '#3f6f9f', '#e0b040', '#4f8f5a', '#6a4a8a', '#d8d0c0'])); }
        B(ux, y0 + 0.74, iw, 0.03, 0.1, '#8a6a48');
        for (i = 0; i < Math.floor(iw / 0.075); i++) B(xL + 0.04 + i * 0.075, y0 + 0.77, 0.055, 0.2 + R() * 0.07, 0.08, pick(R, ['#c0473b', '#3f6f9f', '#e0b040', '#4f8f5a', '#6a4a8a', '#d8d0c0', '#2a3a5a']));
        break;
      case 'bunbougu':
        stack(xL + 0.3, 0.5, 2, 0.3, ['#b98f5f', '#c9a06a'], 0.1, '#d8b684');
        for (i = 0; i < 6; i++) kg(W, T.cyl8, xL + 0.75 + i * 0.1, y0, z0 + 0.06, 0.08, 0.6, 0.08, pick(R, ['#e84a4a', '#3a8ae8', '#f0d040', '#5ac05a', '#f0f0e8']));
        break;
      case 'kusuri':
        for (j = 0; j < 2; j++) {
          B(ux, y0 + 0.36 + j * 0.45, iw, 0.03, 0.1, '#e8ecee');
          for (i = 0; i < Math.floor(iw / 0.18); i++) B(xL + 0.1 + i * 0.18, y0 + 0.39 + j * 0.45, 0.12, 0.16 + R() * 0.07, 0.07, pick(R, ['#ffffff', '#5aa06a', '#3f7fc0', '#f0f0ec']));
        }
        break;
      case 'denki':
        n = Math.max(1, Math.floor(iw / 0.85));
        for (i = 0; i < n; i++) { x = xL + 0.45 + i * 0.85; if (x > xL + iw - 0.4) break; var bh = 0.6 + R() * 0.25; B(x, y0, 0.7, bh, 0.12, pick(R, ['#f0f0ec', '#e0e4e8'])); B(x, y0 + bh * 0.4, 0.7, 0.1, 0.014, R() < 0.5 ? '#2a6ab0' : '#e87a2a', 0.12); B(x, y0 + bh, 0.5, 0.25, 0.1, '#e0e4e8'); }
        break;
      case 'dagashi':
        n = Math.max(3, Math.floor(iw / 0.3));
        for (i = 0; i < n; i++) stack(xL + 0.17 + i * (iw - 0.34) / (n - 1), 0.26, 2 + ((R() * 2) | 0), 0.2, ['#e85a6a', '#f0c040', '#4aa0e0', '#6ac05a', '#f08a3a'], 0.1);
        for (i = 0; i < 2; i++) { x = xL + 0.4 + R() * (iw - 0.8); B(x, y0 + 0.68, 0.008, 0.3, 0.008, '#dddddd', 0.04); kg(W, T.ball, x, y0 + 0.95, z0 + 0.05, 0.22, 0.26, 0.22, pick(R, ['#e85a6a', '#f0c040', '#4aa0e0']), { kind: 8 }); }
        break;
      case 'kuriiningu':
        B(ux, y0 + 1.0, iw, 0.025, 0.03, '#9aa0a4');
        for (i = 0; i < Math.floor(iw / 0.27); i++) { x = xL + 0.16 + i * 0.27; B(x, y0 + 0.34, 0.2, 0.62, 0.03, pick(R, ['#3a4a6a', '#8a3a3a', '#cfc8b8', '#4a6a5a', '#2a2a2e'])); B(x, y0 + 0.3, 0.25, 0.7, 0.025, '#eaf1f4', 0.045); }
        break;
      case 'cha':
        for (i = 0; i < 2; i++) { x = xL + 0.3 + i * 0.5; for (j = 0; j < 2; j++) { B(x, y0 + j * 0.42, 0.42, 0.42, 0.1, '#b8905a'); B(x, y0 + j * 0.42 + 0.17, 0.43, 0.06, 0.104, '#6a4a30'); } }
        for (i = 0; i < 3; i++) kg(W, T.cyl8, xL + 1.4 + i * 0.16, y0, z0 + 0.06, 0.13, 0.24, 0.13, pick(R, ['#2f5a3a', '#c0a060', '#8a3a2a']));
        break;
      case 'hakimono':
        n = Math.max(2, Math.floor(iw / 0.4));
        for (i = 0; i < n; i++) stack(xL + 0.22 + i * (iw - 0.44) / Math.max(1, n - 1), 0.34, 4 + ((R() * 3) | 0), 0.14, ['#e8d8c0', '#8a3a2a', '#3a2a22', '#d8c8a8', '#f0eee8'], 0.1);
        break;
      case 'hana':
        for (i = 0; i < 4; i++) { x = xL + 0.35 + i * (iw - 0.7) / 3; var sl = 0.28 + R() * 0.22; B(x, y0 + 1.04 - sl, 0.008, sl, 0.008, '#6a5a40', 0.04); kg(W, T.ball0, x, y0 + 1.04 - sl - 0.2, z0 + 0.05, 0.17, 0.22, 0.14, pick(R, ['#e86a8a', '#f0a0c0', '#d8a070', '#b08ae0', '#fff3b0']), { kind: 7 }); }
        for (i = 0; i < 2; i++) kg(W, T.cyl8, xL + 0.16 + i * 0.14, y0, z0 + 0.05, 0.12, 0.78, 0.12, i ? '#f0b8c8' : '#f6e8d8');
        kg(W, T.cyl8, xL + iw - 0.2, y0, z0 + 0.06, 0.24, 0.26, 0.24, '#9aa6ae'); for (j = 0; j < 4; j++) kg(W, T.ball0, xL + iw - 0.2 + (R() - 0.5) * 0.14, y0 + 0.3 + R() * 0.1, z0 + 0.06, 0.1, 0.1, 0.1, pick(R, ['#e86a8a', '#ffd040', '#ffffff']), { kind: 7 });
        break;
      case 'tokei':
        disc(W, ux, y0 + 0.6, z0, 0.56, 0.03, '#6a4a30'); disc(W, ux, y0 + 0.6, z0 + 0.03, 0.48, 0.03, '#e8e0cc');
        (function () {
          var sd = hariTane(ux, y0), m = sd % 4, h = (m + 1 + ((sd >> 2) % 3)) % 4;
          [[m, 0.17, 0.016], [h, 0.11, 0.02]].forEach(function (q, i) {
            var L = q[1], t = q[2], dz = 0.07 + i * 0.005;
            if (q[0] === 0) B(ux, y0 + 0.6, t, L, 0.01, '#6b6258', dz); else if (q[0] === 2) B(ux, y0 + 0.6 - L, t, L, 0.01, '#6b6258', dz);
            else B(ux + (q[0] === 1 ? 1 : -1) * L / 2, y0 + 0.6 - t / 2, L, t, 0.01, '#6b6258', dz);
          });
        })();
        break;
      case 'toufu':
        stack(xL + 0.3, 0.46, 3, 0.3, ['#c8b48a', '#d6c498'], 0.1);
        B(xL + 1.0, y0, 0.8, 0.36, 0.1, '#4a7ab0'); B(xL + 1.0, y0 + 0.3, 0.74, 0.04, 0.09, '#a8c8e0');
        break;
      case 'kissa':
        B(ux, y0, iw, 0.55, 0.03, '#f4ecd8'); for (i = 0; i < Math.floor(iw / 0.13); i++) B(xL + 0.06 + i * 0.13, y0, 0.012, 0.55, 0.036, '#e4d8bc');
        B(ux, y0 + 0.55, iw + 0.04, 0.025, 0.04, '#6a4a30');
        kg(W, T.cyl8, xL + 0.2, y0, z0 + 0.07, 0.16, 0.18, 0.16, '#a9654a'); kg(W, T.ball0, xL + 0.2, y0 + 0.2, z0 + 0.07, 0.34, 0.42, 0.26, '#5f8f4f', { kind: 7 });
        B(ux + 0.15, y0 + 0.9, 0.008, 0.25, 0.008, '#333', 0.05); kg(W, T.cone8, ux + 0.15, y0 + 0.74, z0 + 0.06, 0.24, 0.17, 0.24, '#e8c890', { kind: 8 });
        break;
      case 'wagashi':
        B(ux, y0, iw, 1.0, 0.02, '#f4efe2');
        for (i = 0; i <= 4; i++) B(xL + i * iw / 4, y0, 0.02, 1.0, 0.03, '#7a5a3a');
        for (j = 0; j <= 3; j++) B(ux, y0 + j * 0.33, iw, 0.02, 0.03, '#7a5a3a');
        kg(W, T.ball, xL + iw * 0.8, y0 + 0.5, z0 + 0.06, 0.2, 0.26, 0.2, '#d8483a', { kind: 8 });
        break;
      case 'soba':
        for (i = 0; i <= Math.floor(iw / 0.1); i++) B(xL + i * 0.1, y0 + 0.04, 0.035, 1.08, 0.05, '#6a4a30');
        for (i = 0; i < 4; i++) B(xL + (i + 0.5) * iw / 4, y0 + 0.05, iw / 4 - 0.035, 0.4, 0.02, '#2f3a5a', 0.06);
        B(ux, y0 + 0.45, iw + 0.02, 0.03, 0.03, '#6a4a30', 0.06);
        break;
      case 'zakka':
        stack(xL + 0.3, 0.5, 2, 0.3, ['#b98f5f', '#c9a06a'], 0.1, '#d8b684');
        for (i = 0; i < 2; i++) B(xL + 0.95 + i * 0.26, y0, 0.22, 0.3, 0.08, pick(R, ['#e8a070', '#7ab0c8', '#f0d080', '#c87aa0']));
        for (i = 0; i <= 8; i++) B(xL + i * iw / 8, y0 + 0.98 - 0.1 * Math.sin(Math.PI * i / 8), 0.07, 0.1, 0.012, pick(R, ['#e8a070', '#7ab0c8', '#f0d080', '#c87aa0']), 0.04);
        break;
      case 'tokoya':
        for (j = 0; j < 6; j++) B(xL + 0.3, y0 + j * 0.06, 0.42, 0.055, 0.1, j % 2 ? '#ffffff' : '#bcd4ec');
        B(xL + 1.0, y0 + 0.3, 0.42, 0.58, 0.012, '#e8c8b0', 0.02); kg(W, T.ball0, xL + 1.0, y0 + 0.58, z0 + 0.04, 0.22, 0.24, 0.1, '#3a2a22', { kind: 8 });
        break;
      default:
        stack(xL + 0.3, 0.5, 2, 0.3, ['#b98f5f', '#c9a06a'], 0.1, '#d8b684'); stack(xL + 0.95, 0.4, 3, 0.26, ['#b98f5f', '#a87f50'], 0.1, '#d8b684');
    }
  }
  function soto2(ctx, W, row, k, kata, Wd, hw, kai, H1, H, kabe, wallC, wins) {
    var sh = (k && k['種類']) || '_', R3 = BU.rnd({ id: row.id + '_2f' }), zf = kata === 'futsuu' ? 0 : 0.01, i, n, c, tc = (k && k['テント']) || (k && k['色'] && k['色'][1]) || '#4a6a8a';
    var mk = kata === 'futsuu' || kata === 'kanban', GR = '#8c9094', GR2 = '#6e7276';
    if (mk) {
      n = Math.max(3, Math.round(Wd / 1.15));
      for (i = 1; i < n; i++) for (var f1 = 1; f1 < kai; f1++) pn(W, -Wd / 2 + i * Wd / n, H1 + (f1 - 1) * 2.9 + 0.15, zf + 0.021, 0.014, 2.5, tone(wallC, 0.84));
    }
    wins.forEach(function (q, wi) {
      var ux = q.ux, ww = q.ww, fy = q.fy, gz = q.gz;
      if (mk) pn(W, ux, fy + 0.02, zf + 0.014, ww + 0.56, 0.62, tone(wallC, 0.9));
      if (mk) pn(W, ux, fy + 2.1, zf + 0.014, ww + 0.56, 0.11, tone(wallC, 1.06)); else box(W, ux, fy + 2.1, zf + 0.022, ww + 0.56, 0.11, 0.044, kata === 'tile' ? '#e8e0d0' : tone(wallC, 0.93), { kind: 8 });
      if (HISASHI[sh]) {
        box(W, ux, fy + 2.06, zf + 0.17, ww + 0.4, 0.05, 0.32, '#9ea4a8', { kind: 4 }); box(W, ux, fy + 2.04, zf + 0.33, ww + 0.4, 0.03, 0.02, GR2, { kind: 8 });
      } else if (AWN2[sh] && (wi % 2 === 0 || R3() < 0.5)) {
        var aw = ww + 0.36, ay = fy + 2.22, ad = 0.55, ang = 0.34, az = zf + 0.05;
        var mT = mtx(W, ux, ay, az, aw, ad, 1, 0, Math.PI / 2 + ang); mT.multiply(new THREE.Matrix4().makeTranslation(0, 0.5, 0));
        ctx.K.add(T.plane, mT, HZ.col(tc), { mat: 'st', uvRect: ST.rect.tento, kind: 5 });
        var ey = ay - Math.sin(ang) * ad, ez = az + Math.cos(ang) * ad;
        ita(ctx, W, 'hiyoke:' + row.id, ux, ey - 0.2, ez, aw, 0.2, 0, { kind: 10 });
        [-1, 1].forEach(function (s) { ctx.bou(W.pt(ux + s * aw / 2, ay - 0.02, az), W.pt(ux + s * aw / 2, ey - 0.02, ez), 0.018, GR, { kind: 8 }); });
      }
      if (MENGOUSHI[sh]) {
        var nb = Math.max(5, Math.round(ww / 0.13));
        for (i = 0; i <= nb; i++) pn(W, ux - ww / 2 + i * ww / nb, fy + 0.78, gz + 0.12, 0.02, 1.22, '#4a4e52');
        pn(W, ux, fy + 1.15, gz + 0.125, ww + 0.04, 0.025, '#4a4e52'); pn(W, ux, fy + 1.65, gz + 0.125, ww + 0.04, 0.025, '#4a4e52');
      }
      if (PLANT[sh]) {
        box(W, ux, fy + 0.72, zf + 0.16, ww * 0.82, 0.15, 0.17, '#a9654a', { kind: 8 }); box(W, ux, fy + 0.84, zf + 0.16, ww * 0.82, 0.03, 0.18, '#8a4e38', { kind: 8 });
        n = Math.max(4, Math.round(ww * 0.82 / 0.3));
        for (i = 0; i < n; i++) { var gx = ux - ww * 0.41 + (i + 0.5) * ww * 0.82 / n; W.geo(T.ball0, gx, fy + 0.86, zf + 0.16, 0.3, 0.26, 0.24, pick(R3, ['#5f8f4f', '#6fa05a', '#4f7f45']), { kind: 7 }); if (R3() < 0.8) W.geo(T.ball0, gx + (R3() - 0.5) * 0.1, fy + 1.0 + R3() * 0.06, zf + 0.2, 0.11, 0.11, 0.11, pick(R3, ['#e86a8a', '#ffd040', '#ffffff', '#f08a3a', '#b08ae0']), { kind: 7 }); }
      }
      if (wi % 2 === 0) ita(ctx, W, 'madosign:' + row.id, ux, fy + 1.66, gz + 0.02, Math.min(ww * 0.88, 1.5), Math.min(ww * 0.88, 1.5) / 6, 0, { kind: 10 });
      madoNaka(W, sh, R3, ux, fy, ww, gz, wi);
    });
    if (kata === 'mokuzou') for (var f2 = 1; f2 < kai; f2++) box(W, 0, H1 + (f2 - 1) * 2.9 + 0.42, zf + 0.015, Wd - 0.2, 0.05, 0.03, '#6a4a30', { kind: 8 });
    var fy1 = H1, sgn = R3() < 0.5 ? -1 : 1, ucx = sgn * (hw - 0.55);
    if (Wd > 4.2) {
      box(W, ucx, fy1 + 1.0, zf + 0.07, 0.34, 0.46, 0.14, '#c9ccc8', { kind: 8 }); box(W, ucx, fy1 + 1.3, zf + 0.145, 0.3, 0.1, 0.012, '#aeb4b8', { kind: 8 });
      box(W, ucx, fy1 + 1.14, zf + 0.146, 0.2, 0.12, 0.012, '#2a3238', { kind: 8 }); box(W, ucx, fy1 + 1.03, zf + 0.146, 0.2, 0.05, 0.012, '#e8e4d8', { kind: 8 });
      ctx.bou(W.pt(ucx, fy1 + 1.46, zf + 0.07), W.pt(ucx, H - 0.36, zf + 0.07), 0.02, GR, { kind: 8 }); box(W, ucx, H - 0.4, zf + 0.08, 0.1, 0.1, 0.1, GR2, { kind: 8 });
    }
    if (Wd > 5.5) {
      var pxs = BU.rnd({ id: row.id + '_mae' })() < 0.5 ? -1 : 1, px2 = -pxs * (hw - 0.12);
      ctx.bou(W.pt(px2, H1 + 0.12, zf + 0.1), W.pt(px2, H - 0.3, zf + 0.1), 0.05, GR, { kind: 8 });
      for (var yy = H1 + 0.5; yy < H - 0.4; yy += 1.3) box(W, px2, yy, zf + 0.05, 0.12, 0.06, 0.1, GR2, { kind: 8 });
      box(W, px2, H - 0.5, zf + 0.1, 0.16, 0.2, 0.16, GR2, { kind: 8 });
    }
    var ctr = wins.length >= 2;
    if (ctr && AC2[sh]) {
      box(W, 0, fy1 + 0.3, zf + 0.2, 0.78, 0.56, 0.3, '#efeee8', { kind: 8 }); ita(ctx, W, 'shitsugaiki', 0, fy1 + 0.3, zf + 0.36, 0.78, 0.56, 0, { kind: 8 }); box(W, 0, fy1 + 0.22, zf + 0.2, 0.84, 0.07, 0.36, '#9a9890', { kind: 8 });
      ctx.bou(W.pt(0.2, fy1 + 0.62, zf + 0.1), W.pt(0.2, fy1 + 1.4, zf + 0.03), 0.018, '#d8d4c8', { kind: 8 }); ctx.bou(W.pt(0.26, fy1 + 0.62, zf + 0.1), W.pt(0.26, fy1 + 1.4, zf + 0.03), 0.018, '#2a2e32', { kind: 8 });
    } else if (ctr && KANKI[sh]) {
      kanki(W, 0, fy1 + 1.45, zf);
    } else if (!ctr && KANKI[sh] && Wd > 4.5) {
      kanki(W, -sgn * (hw - 0.55), fy1 + 1.5, zf);
    }
  }
  function kanki(W, x, y, zf) {
    disc(W, x, y, zf + 0.02, 0.44, 0.05, '#b9bdc0'); disc(W, x, y, zf + 0.07, 0.36, 0.02, '#4a4e52');
    pn(W, x, y - 0.015, zf + 0.096, 0.34, 0.03, '#8a8e92'); pn(W, x - 0.015, y - 0.17, zf + 0.096, 0.03, 0.34, '#8a8e92'); box(W, x, y - 0.04, zf + 0.1, 0.08, 0.08, 0.02, '#6a6e72', { kind: 8 });
    box(W, x, y + 0.24, zf + 0.12, 0.56, 0.05, 0.24, '#9ea4a8', { kind: 8 });
  }
  var GOODS = {
    pan: ['#d9a05b', '#c98a46', '#e8c27a'], kusuri: ['#ffffff', '#5aa06a', '#3f7fc0', '#f0c040'], hon: ['#c0473b', '#3f6f9f', '#e0b040', '#4f8f5a'],
    kuriiningu: ['#ffffff', '#cfdce8'], cha: ['#4f7a45', '#c0a060', '#2f5a3a'], hakimono: ['#3a2a22', '#8a3a2a', '#e8d8c0'],
    hana: ['#e86a8a', '#ffd040', '#ffffff', '#c03a4a', '#f0a0c0'], tokei: ['#c8d4dc', '#e8dcb8'], toufu: ['#fbfbf6', '#9ab0c0'],
    kissa: ['#6a4a34', '#e8c890'], niku: ['#d86a6a', '#e8c080'], bunbougu: ['#e84a4a', '#3a8ae8', '#f0d040', '#5ac05a'],
    wagashi: ['#f6eee0', '#e8a0b0', '#8ab06a'], denki: ['#ffffff', '#d8dce0', '#2a2e34'], kome: ['#e8dcc0', '#d8c8a0'],
    soba: ['#6a4a30'], zakka: ['#e8a070', '#7ab0c8', '#f0d080', '#c87aa0'], tokoya: ['#8a2a2a'], yasai: ['#4f9a3a', '#e85a3a', '#f0c030', '#f08a2a'], sakana: ['#ffffff', '#cfe4ee']
  };
  function kg(W, g, x, y, z, sx, sy, sz, c, o) { return W.geo(g, x, y, z, sx, sy, sz, c, o || { kind: 8 }); }
  function hariTane(x, y) { return Math.floor(Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453)) % 4096; }
  function disc(W, x, y, z, d, t, c) { return W.geo(T.cyl16, x, y, z, d, d, t, c, { kind: 8, rx: Math.PI / 2 }); }
  function tana3(W, R, cx, w, z, ys, dp, wood, cols, form) {
    var top = ys[ys.length - 1] + 0.14;
    box(W, cx - w / 2 + 0.02, 0, z, 0.04, top, dp, wood); box(W, cx + w / 2 - 0.02, 0, z, 0.04, top, dp, wood);
    ys.forEach(function (y) {
      box(W, cx, y, z, w - 0.04, 0.03, dp, wood);
      var n = Math.max(2, Math.floor((w - 0.1) / 0.22));
      for (var i = 0; i < n; i++) {
        var gx = cx - w / 2 + 0.1 + (i + 0.5) * (w - 0.2) / n, c = pick(R, cols), h = 0.12 + R() * 0.12;
        if (form === 'cyl') kg(W, T.cyl8, gx, y + 0.03, z, 0.13, h, 0.13, c); else box(W, gx, y + 0.03, z, (w - 0.2) / n - 0.03, h, dp * 0.7, c);
      }
    });
  }
  function noren3(W, x, y, w, h, c, n, c2) {
    for (var i = 0; i < n; i++) box(W, x - w / 2 + (i + 0.5) * w / n, y, 0.04, w / n - 0.03, h, 0.025, i % 2 && c2 ? c2 : c, { kind: 8 });
    box(W, x, y + h, 0.03, w + 0.06, 0.04, 0.05, '#6a4a30');
  }
  function kazari(ctx, W, row, sh, R, Wd, hw, dep) {
    var th = sh === 'yasai' ? 0.7 : 0.78, zb = -dep + 0.02, zt = zb + 0.22, i, j, gx, c;
    var fl = {
      hana: function () {
        var cols = GOODS.hana.concat(['#ff8a3a', '#b08ae0', '#fff3b0', '#8ad0e8']), nb = Math.max(5, Math.round((Wd - 1.2) / 0.42));
        box(W, 0, th, -0.04, Wd - 1.2, 0.16, 0.4, '#a08a68', { kind: 8 });
        for (var r = 0; r < 2; r++) for (i = 0; i < nb; i++) {
          var bx = -hw + 0.7 + (i + 0.5) * (Wd - 1.4) / nb + (r ? 0.12 : 0) + (R() - 0.5) * 0.04, by = th + (r ? 0.16 : 0), bz = r ? -0.04 : 0.5;
          kg(W, T.cyl8, bx, by, bz, 0.27, 0.3, 0.27, r ? '#9aa6ae' : '#8d99a3');
          kg(W, T.ball, bx, by + 0.34, bz, 0.36, 0.2, 0.3, ['#4f8a45', '#5f9a50', '#427a3c'][(R() * 3) | 0], { kind: 7 });
          for (j = 0; j < 5; j++) kg(W, T.ball, bx + (R() - 0.5) * 0.26, by + 0.38 + R() * 0.2, bz + (R() - 0.5) * 0.18, 0.16, 0.15, 0.16, pick(R, cols), { kind: 7 });
        }
        for (i = 0; i < 6; i++) {
          var tx = -hw + 0.9 + (i + 0.5) * (Wd - 1.8) / 6, th2 = 0.9 + R() * 0.35;
          kg(W, T.cyl8, tx, th + 0.16, -0.3, 0.03, th2, 0.03, '#4f8a45', { kind: 7 }); kg(W, T.ball, tx, th + 0.16 + th2, -0.3, 0.26, 0.22, 0.26, pick(R, ['#ffd040', '#ffffff', '#f08a3a', '#e86a8a']), { kind: 7 });
        }
        [-1, 1].forEach(function (sd) {
          var hx = sd * (hw - 0.55); kg(W, T.cyl8, hx, 2.0, 0.4, 0.34, 0.2, 0.34, '#8a6a48'); kg(W, T.ball, hx, 2.1, 0.4, 0.46, 0.36, 0.46, '#5f9a50', { kind: 7 });
          for (j = 0; j < 5; j++) kg(W, T.ball0, hx + (R() - 0.5) * 0.36, 2.2 + R() * 0.12, 0.4 + (R() - 0.5) * 0.3, 0.1, 0.1, 0.1, pick(R, cols), { kind: 7 });
          W.box(hx, 2.28, 0.4, 0.015, 0.34, 0.015, '#555', { kind: 8 });
        });
        for (i = 0; i < 3; i++) { var px = -hw + 0.4 + i * 0.55; kg(W, T.cyl8, px, 0, 0.95, 0.34, 0.38, 0.34, '#b8704a'); kg(W, T.ball, px, 0.42, 0.95, 0.5, 0.5, 0.5, pick(R, ['#5f9a50', '#4f8a45']), { kind: 7 }); kg(W, T.ball0, px + 0.04, 0.72, 0.95, 0.16, 0.16, 0.16, pick(R, cols), { kind: 7 }); }
        tana3(W, R, 0, Wd - 1.6, zt + 0.12, [0.95, 1.6], 0.34, '#c8b898', cols, 'cyl');
        box(W, hw - 0.7, 0.4, -1.4, 0.5, 0.5, 0.5, '#e8e0d0', { kind: 8 });
      },
      kusuri: function () {
        box(W, 0, 2.05, zb + 0.02, 0.62, 0.16, 0.04, '#2f9a58', { kind: 9, kumi: 5, tane: 0.3 }); box(W, 0, 1.82, zb + 0.02, 0.16, 0.62, 0.04, '#2f9a58', { kind: 9, kumi: 5, tane: 0.3 });
        tana3(W, R, -hw * 0.5, hw - 0.5, zt, [0.35, 0.8, 1.25, 1.7], 0.36, '#d8dcd8', GOODS.kusuri);
        tana3(W, R, hw * 0.5, hw - 0.5, zt, [0.35, 0.8, 1.25, 1.7], 0.36, '#d8dcd8', GOODS.kusuri);
        for (i = 0; i < 4; i++) for (j = 0; j <= 3 - i; j++) box(W, -hw + 0.95 + (j + i * 0.5) * 0.4, th + i * 0.16, 0.28, 0.38, 0.15, 0.3, '#ffffff', { kind: 8 });
        for (i = 0; i < 10; i++) kg(W, T.cyl8, hw - 1.6 + (i % 5) * 0.12, th + (i > 4 ? 0.14 : 0), 0.3 - (i > 4 ? 0 : 0.0), 0.08, 0.13, 0.08, i % 2 ? '#7a4a2a' : '#c8782a');
        box(W, 0.4, 0, -2.3, 1.4, 0.95, 0.9, '#e8eceb', { kind: 8 }); box(W, 0.4, 0.95, -2.3, 0.4, 0.22, 0.3, '#2a3034', { kind: 8 });
      },
      cha: function () {
        tana3(W, R, 0, Wd - 0.9, zt, [0.45, 0.95, 1.45, 1.95], 0.34, '#7a5a3a', ['#2f5a3a', '#c8a050', '#2a2a2a', '#d8c8a0', '#8a3a2a'], 'cyl');
        for (i = 0; i < 4; i++) { var cx = -hw + 0.9 + i * 0.52; kg(W, T.cyl16, cx, th, 0.2, 0.34, 0.42, 0.34, ['#2a4a35', '#8a6a30', '#2a2a2a', '#4a6a4a'][i]); kg(W, T.cyl16, cx, th + 0.42, 0.2, 0.36, 0.06, 0.36, '#c8a860'); }
        box(W, hw - 1.1, th, 0.25, 0.5, 0.1, 0.36, '#8a6a48', { kind: 8 }); kg(W, T.ball0, hw - 1.1, th + 0.14, 0.25, 0.16, 0.16, 0.16, '#d8d0b8'); box(W, hw - 1.1, th + 0.1, 0.25, 0.06, 0.28, 0.06, '#555', { kind: 8 });
        for (i = 0; i < 3; i++) box(W, hw - 0.5 + 0, th + i * 0.14, 0.3, 0.22, 0.12, 0.3, ['#c8d8b8', '#e0d8b0', '#8fa878'][i], { kind: 8 });
        noren3(W, 0, 2.05, Wd - 1.2, 0.5, '#1f4a30', 5, '#2a5a3a');
      },
      hakimono: function () {
        for (j = 0; j < 4; j++) {
          var yy = 0.4 + j * 0.45; box(W, 0, yy, zt, Wd - 0.8, 0.03, 0.36, '#a07a52', { kind: 8 });
          for (i = 0; i < 7; i++) { gx = -hw + 0.7 + (i + 0.5) * (Wd - 1.4) / 7; c = pick(R, GOODS.hakimono.concat(['#2a3a5a', '#c08050'])); box(W, gx - 0.07, yy + 0.03, zt, 0.1, 0.1, 0.26, c, { kind: 8 }); box(W, gx + 0.07, yy + 0.03, zt, 0.1, 0.1, 0.26, c, { kind: 8 }); box(W, gx, yy + 0.03, zt + 0.11, 0.26, 0.05, 0.06, dim(c, 0.8), { kind: 8 }); }
        }
        for (i = 0; i < 3; i++) { gx = -hw + 0.7 + i * 0.35; kg(W, T.cyl8, gx, th, 0.35, 0.2, 0.42, 0.2, '#1f4a30'); kg(W, T.cyl8, gx, th, 0.6, 0.2, 0.42, 0.2, '#1f4a30'); }
        kg(W, T.cyl16, hw - 0.4, 0, 0.85, 0.3, 0.3, 0.3, '#6a6e72');
        for (i = 0; i < 5; i++) { var ux = hw - 0.4 + (i - 2) * 0.05; kg(W, T.cyl8, ux, 0.3, 0.85 + (i - 2) * 0.03, 0.025, 0.95, 0.025, '#555'); kg(W, T.cone8, ux, 0.9, 0.85 + (i - 2) * 0.03, 0.13, 0.42, 0.13, pick(R, ['#2a3a6a', '#8a2a3a', '#3a6a4a', '#c8a030', '#2a2a2a']), { kind: 8 }); }
      },
      tokei: function () {
        for (i = 0; i < 9; i++) { var d = 0.28 + (i % 3) * 0.1, cx2 = -hw + 0.9 + (i % 5) * (Wd - 1.8) / 4, cy = 1.45 + (i < 5 ? 0.5 : -0.1); disc(W, cx2, cy, zb + 0.02, d + 0.05, 0.03, '#4a3a30'); disc(W, cx2, cy, zb + 0.05, d, 0.02, '#bdb39c');
          var sd = hariTane(cx2 + i * 0.37, cy), m = sd % 4, hh2 = (m + 1 + ((sd >> 2) % 3)) % 4;
          [[m, d * 0.36, 0.012], [hh2, d * 0.24, 0.016]].forEach(function (q) {
            var L = q[1], t = q[2];
            if (q[0] === 0) box(W, cx2, cy, zb + 0.07, t, L, 0.01, '#6b6258', { kind: 8 }); else if (q[0] === 2) box(W, cx2, cy - L, zb + 0.07, t, L, 0.01, '#6b6258', { kind: 8 });
            else box(W, cx2 + (q[0] === 1 ? 1 : -1) * L / 2, cy - t / 2, zb + 0.07, L, t, 0.01, '#6b6258', { kind: 8 });
          });
        }
        box(W, hw - 0.55, 0, -1.2, 0.5, 2.0, 0.32, '#6a3a22', { kind: 8 }); disc(W, hw - 0.55, 1.65, -1.04, 0.34, 0.03, '#c9bea4'); box(W, hw - 0.55, 0.3, -1.03, 0.34, 0.8, 0.02, '#4a2a18', { kind: 8 }); kg(W, T.cyl16, hw - 0.55, 0.55, -1.02, 0.14, 0.14, 0.03, '#c8a860');
        box(W, 0, th, 0.0, Wd - 1.2, 0.14, 0.7, '#2a3442', { kind: 8 }); box(W, 0, th + 0.14, 0.0, Wd - 1.2, 0.02, 0.7, '#d8e4ea', { kind: 8 });
        for (i = 0; i < 9; i++) { gx = -hw + 0.8 + i * (Wd - 1.6) / 8; kg(W, T.cyl16, gx, th + 0.16, 0.12, 0.12, 0.04, 0.12, pick(R, ['#c8d4dc', '#e8dcb8', '#2a2a2a'])); box(W, gx, th + 0.16, 0.28, 0.1, 0.03, 0.1, '#e8e0d0', { kind: 8 }); }
        for (i = 0; i < 4; i++) { gx = -hw + 1.2 + i * 0.7; box(W, gx, th + 0.16, -0.2, 0.05, 0.26, 0.05, '#555', { kind: 8 }); box(W, gx - 0.07, th + 0.3, -0.2, 0.07, 0.07, 0.02, '#2a2a2a', { kind: 8 }); box(W, gx + 0.07, th + 0.3, -0.2, 0.07, 0.07, 0.02, '#2a2a2a', { kind: 8 }); }
      },
      toufu: function () {
        box(W, 0, 0, 0.1, Wd - 1.2, 0.8, 0.9, '#dfe6e8', { kind: 8 }); box(W, 0, 0.8, 0.1, Wd - 1.0, 0.04, 1.0, '#9aa8b0', { kind: 8 });
        box(W, 0, 0.84, 0.1, Wd - 1.4, 0.02, 0.8, '#a8d0e0', { kind: 8 });
        for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) box(W, -hw + 1.0 + i * 0.5 + j * 0.05, 0.84, -0.12 + j * 0.42, 0.34, 0.07, 0.26, '#fbfbf4', { kind: 8 });
        for (i = 0; i < 3; i++) box(W, hw - 1.2 + (i % 3) * 0.28, 0.86 + (i > 1 ? 0.08 : 0), 0.35, 0.26, 0.05, 0.26, '#d8a040', { kind: 8 });
        kg(W, T.cyl16, hw - 0.5, 0, 0.9, 0.34, 0.34, 0.34, '#b8c4cc'); kg(W, T.cyl16, hw - 0.5, 0.34, 0.9, 0.36, 0.04, 0.36, '#dfe6e8');
        noren3(W, 0, 2.0, Wd - 1.3, 0.55, '#f4f0e4', 4, '#e8e2d0');
        tana3(W, R, 0, Wd - 1.2, zt, [0.9, 1.5], 0.34, '#c8b898', ['#fbfbf6', '#9ab0c0', '#d8a040']);
      },
      kissa: function () {
        for (i = 0; i < 4; i++) { var sx = -hw + 1.4 + i * 0.75; kg(W, T.cyl8, sx, 0, -0.75, 0.05, 0.55, 0.05, '#777'); kg(W, T.cyl16, sx, 0.55, -0.75, 0.38, 0.08, 0.38, '#b8402a'); }
        [-0.4, 0.4].forEach(function (dx) { [0.1, 0.5].forEach(function (dz) { box(W, -hw + 0.7 + dx, 0, dz, 0.04, 1.5, 0.04, '#5a4a40', { kind: 8 }); }); });
        [0.04, 0.5, 0.95, 1.4].forEach(function (yy, q) { box(W, -hw + 0.7, yy, 0.3, 0.86, 0.03, 0.46, '#f4efe4', { kind: 8 }); if (q < 3) for (i = 0; i < 3; i++) { gx = -hw + 0.7 + (i - 1) * 0.26; if (q === 0) { kg(W, T.cyl16, gx, yy + 0.03, 0.3, 0.22, 0.1, 0.22, '#f4efe4'); kg(W, T.ball, gx, yy + 0.12, 0.3, 0.17, 0.1, 0.17, '#c85a3a', { kind: 8 }); } else if (q === 1) { kg(W, T.cyl16, gx, yy + 0.03, 0.3, 0.16, 0.2, 0.16, '#e8e0f0'); kg(W, T.ball, gx, yy + 0.22, 0.3, 0.2, 0.14, 0.2, pick(R, ['#f4f0e0', '#e8a0b0', '#c03a3a']), { kind: 8 }); } else { kg(W, T.cyl16, gx, yy + 0.03, 0.3, 0.2, 0.12, 0.2, pick(R, ['#e8c040', '#f0e0a0', '#8a5a3a'])); kg(W, T.ball0, gx, yy + 0.1, 0.3, 0.12, 0.1, 0.12, '#c03a3a', { kind: 8 }); } } });
        for (i = 0; i < 3; i++) { var lx = -hw + 1.5 + i * (Wd - 3) / 2; box(W, lx, 2.0, -0.5, 0.012, 0.6, 0.012, '#333', { kind: 8 }); kg(W, T.ball0, lx, 1.78, -0.5, 0.3, 0.26, 0.3, '#fff0c8', { kind: 9, kumi: 3, tane: 0.5, mat: 'st', uvRect: ST.rect.shiro }); }
        kg(W, T.cyl8, hw - 0.5, 0, 0.9, 0.3, 0.36, 0.3, '#8a8a86'); kg(W, T.ball, hw - 0.5, 0.4, 0.9, 0.6, 0.7, 0.6, '#4f8a45', { kind: 7 });
      },
      niku: function () {
        box(W, 0, 0, 0.1, Wd - 1.4, 0.95, 0.8, '#e8eef0', { kind: 8 }); box(W, 0, 0.95, 0.1, Wd - 1.4, 0.02, 0.8, '#cfdce4', { kind: 8 });
        for (i = 0; i < 6; i++) for (j = 0; j < 2; j++) { gx = -hw + 1.0 + i * (Wd - 2.2) / 5; box(W, gx, 0.97, -0.1 + j * 0.4, 0.32, 0.06, 0.28, '#f4f0ea', { kind: 8 }); box(W, gx, 1.03, -0.1 + j * 0.4, 0.27, 0.04, 0.22, pick(R, ['#c85a5a', '#d87a7a', '#e8a090', '#e8c080']), { kind: 8 }); box(W, gx, 0.97, 0.18 + j * 0.0, 0.04, 0.12, 0.02, '#fff', { kind: 8 }); }
        for (i = 0; i < 4; i++) { gx = hw - 0.8 + (i % 2) * 0.3; kg(W, T.ball0, gx, th + 0.2 + (i > 1 ? 0.14 : 0), 0.75 - (i > 1 ? 0.0 : 0.0), 0.18, 0.1, 0.12, '#d8a040'); }
        box(W, hw - 0.7, 0, -1.5, 0.8, 1.1, 0.6, '#c8ccd0', { kind: 8 }); box(W, hw - 0.7, 1.1, -1.5, 0.84, 0.06, 0.64, '#8a8e92', { kind: 8 });
        box(W, -hw + 0.7, 1.9, -0.6, 1.2, 0.03, 0.03, '#9a9ea2', { kind: 8 }); for (i = 0; i < 4; i++) kg(W, T.cyl8, -hw + 0.3 + i * 0.28, 1.4, -0.6, 0.09, 0.5, 0.09, '#d88a8a');
        box(W, 0, 0, -2.3, Wd - 2.6, 0.9, 0.9, '#9a7a4a', { kind: 8 });
      },
      bunbougu: function () {
        tana3(W, R, -hw * 0.45, hw - 0.5, zt, [0.4, 0.85, 1.3, 1.75], 0.34, '#c8b898', GOODS.bunbougu.concat(['#ffffff', '#ff9ad0']));
        tana3(W, R, hw * 0.45, hw - 0.5, zt, [0.4, 0.85, 1.3, 1.75], 0.34, '#c8b898', GOODS.bunbougu.concat(['#8a5ad0']));
        kg(W, T.cyl16, -hw + 0.7, th, 0.25, 0.32, 0.3, 0.32, '#e8e0d0'); for (i = 0; i < 12; i++) kg(W, T.cyl8, -hw + 0.7 + Math.cos(i) * 0.1, th + 0.28, 0.25 + Math.sin(i) * 0.1, 0.03, 0.28, 0.03, pick(R, ['#e84a4a', '#3a8ae8', '#f0d040', '#5ac05a', '#ff9ad0']), { kind: 8 });
        kg(W, T.cyl8, hw - 0.9, th, 0.25, 0.04, 0.3, 0.04, '#666'); kg(W, T.ball, hw - 0.9, th + 0.3, 0.25, 0.3, 0.3, 0.3, '#4a8ac8', { kind: 8 });
        for (i = 0; i < 2; i++) { gx = hw - 1.5 - i * 0.4; box(W, gx, th, 0.25, 0.32, 0.34, 0.22, i ? '#1a1a22' : '#c8382a', { kind: 8 }); box(W, gx, th + 0.12, 0.37, 0.26, 0.2, 0.02, i ? '#2a2a34' : '#a8281a', { kind: 8 }); }
      },
      wagashi: function () {
        box(W, 0, 0, 0.1, Wd - 1.2, 0.9, 0.8, '#7a4a30', { kind: 8 }); box(W, 0, 0.9, 0.1, Wd - 1.2, 0.03, 0.8, '#d8cdb8', { kind: 8 });
        for (i = 0; i < 6; i++) { gx = -hw + 0.8 + i * (Wd - 1.8) / 5; box(W, gx, 0.93, 0.0, 0.3, 0.03, 0.3, '#2a1a14', { kind: 8 }); kg(W, T.ball0, gx, 0.96, 0.0, 0.2, 0.12, 0.2, pick(R, ['#f6eee0', '#e8a0b0', '#8ab06a', '#c89a6a']), { kind: 8 }); }
        for (i = 0; i < 3; i++) { gx = -hw + 1.1 + i * 0.14; box(W, gx, th + 0.14, 0.45, 0.015, 0.22, 0.015, '#c8b080', { kind: 8 }); for (j = 0; j < 3; j++) kg(W, T.ball0, gx, th + 0.2 + j * 0.06 + 0.12, 0.45, 0.07, 0.06, 0.07, ['#e8a0b0', '#f6eee0', '#8ab06a'][j], { kind: 8 }); }
        tana3(W, R, 0, Wd - 1.0, zt, [0.9, 1.5], 0.34, '#8a5a3a', ['#f6eee0', '#e8a0b0', '#8ab06a', '#6a3a2a']);
        [-1, 1].forEach(function (sd) { var lx = sd * (hw - 0.45); kg(W, T.cyl16, lx, 1.65, 0.35, 0.3, 0.4, 0.3, '#f6e2c0', { kind: 9, kumi: 3, tane: 0.5, mat: 'st', uvRect: ST.rect.shiro }); box(W, lx, 2.05, 0.35, 0.32, 0.03, 0.32, '#2a1a14', { kind: 8 }); box(W, lx, 1.62, 0.35, 0.32, 0.03, 0.32, '#2a1a14', { kind: 8 }); });
        noren3(W, 0, 2.1, Wd - 1.2, 0.45, '#4a2a3a', 5, '#5a3a4a');
      },
      denki: function () {
        for (i = 0; i < 4; i++) { gx = -hw + 0.8 + i * 0.62; var tt = 0.34 + (i % 2) * 0.1; box(W, gx, 1.3 + (i % 2) * 0.35, zb + 0.02, 0.56, 0.36 + tt * 0.2, 0.06, '#1a1e24', { kind: 8 }); box(W, gx, 1.33 + (i % 2) * 0.35, zb + 0.06, 0.5, 0.28 + tt * 0.2, 0.01, i % 2 ? '#5a8ac0' : '#7aa0b8', { kind: 9, kumi: 3, tane: 0.3, mat: 'st', uvRect: ST.rect.shiro }); }
        box(W, hw - 0.55, 0, -1.4, 0.7, 1.7, 0.65, '#b8c8d8', { kind: 8 }); box(W, hw - 0.55, 1.0, -1.07, 0.66, 0.02, 0.02, '#b8bcc0', { kind: 8 }); box(W, hw - 0.9, 0.3, -1.07, 0.02, 0.4, 0.04, '#9a9ea2', { kind: 8 });
        box(W, hw - 1.5, 0, -1.3, 0.6, 0.85, 0.6, '#d8dce2', { kind: 8 }); disc(W, hw - 1.5, 0.45, -0.99, 0.38, 0.03, '#6a7a8a'); disc(W, hw - 1.5, 0.45, -0.97, 0.3, 0.02, '#3a4a5a');
        kg(W, T.cyl16, -hw + 1.2, 0, -0.9, 0.3, 0.06, 0.3, '#888'); kg(W, T.cyl8, -hw + 1.2, 0.05, -0.9, 0.04, 0.9, 0.04, '#aaa'); disc(W, -hw + 1.2, 1.1, -0.9, 0.5, 0.03, '#dfe4e8'); disc(W, -hw + 1.2, 1.1, -0.86, 0.1, 0.04, '#9a9ea2');
        for (i = 0; i < 6; i++) { gx = -hw + 0.9 + i * (Wd - 3) / 5 + 0.3; box(W, gx, 2.15, 0.3, 0.008, 0.3, 0.008, '#333', { kind: 8 }); kg(W, T.ball0, gx, 1.85, 0.3, 0.15, 0.22, 0.15, '#fff6d8', { kind: 9, kumi: 3, tane: 0.4, mat: 'st', uvRect: ST.rect.shiro }); }
        for (i = 0; i < 5; i++) { box(W, -hw + 0.7 + i * (Wd - 1.6) / 4, th, 0.55, 0.3, 0.2, 0.03, i % 2 ? '#ffe030' : '#e83a2a', { kind: 8 }); box(W, -hw + 0.7 + i * (Wd - 1.6) / 4, th + 0.04, 0.54, 0.22, 0.11, 0.02, '#ffffff', { kind: 8 }); }
        box(W, -hw + 1.2, th, 0.25, 0.4, 0.34, 0.3, '#d8dce0', { kind: 8 }); kg(W, T.cyl16, -hw + 1.9, th, 0.25, 0.28, 0.26, 0.28, '#eef0f0'); kg(W, T.cyl16, -hw + 2.4, th, 0.25, 0.28, 0.26, 0.28, '#d8d0c0');
      },
      kome: function () {
        for (i = 0; i < 6; i++) { gx = -hw + 0.8 + (i % 3) * 0.48; var lev = i < 3 ? 0 : 1; box(W, gx, th + lev * 0.2, 0.25, 0.44, 0.2, 0.62, ['#c8a870', '#b8985e', '#d2b47e'][i % 3], { kind: 8 }); box(W, gx, th + lev * 0.2 + 0.2, 0.25, 0.4, 0.02, 0.1, '#3a6a3a', { kind: 8 }); }
        for (i = 0; i < 4; i++) { gx = hw - 1.9 + i * 0.5; box(W, gx, th, 0.25, 0.44, 0.24, 0.5, '#9a6a3a', { kind: 8 }); box(W, gx, th + 0.2, 0.25, 0.38, 0.05, 0.44, '#f8f4e8', { kind: 8 }); }
        for (i = 0; i < 5; i++) { var sh2 = i % 2; box(W, -hw + 0.7 + i * 0.5, 0, -1.6 - sh2 * 0.5, 0.46, 0.2 + (i % 3) * 0.15, 0.6, '#c8a870', { kind: 8 }); box(W, -hw + 0.7 + i * 0.5, 0.2 + (i % 3) * 0.15, -1.6 - sh2 * 0.5, 0.4, 0.02, 0.1, '#3a6a3a', { kind: 8 }); }
        kg(W, T.cyl16, hw - 0.7, 0, -1.6, 0.5, 1.2, 0.5, '#9aa4a8'); kg(W, T.cone8, hw - 0.7, 1.2, -1.6, 0.5, 0.3, 0.5, '#8a949a'); box(W, hw - 0.7, 0.3, -1.33, 0.2, 0.12, 0.04, '#c8382a', { kind: 8 });
        tana3(W, R, 0, Wd - 1.2, zt, [0.5, 1.0, 1.5], 0.34, '#7a5232', ['#c8a870', '#3a6a3a', '#b8402a', '#d8c8a0']);
        for (i = 0; i < 4; i++) box(W, -hw + 1.0 + i * 0.22, th + 0.42, 0.25, 0.14, 0.14, 0.14, '#c8a05a', { kind: 8 });
      },
      soba: function () {
        box(W, 0, 0, 0.1, Wd - 1.4, 0.85, 0.8, '#6a4a30', { kind: 8 }); box(W, 0, 0.85, 0.1, Wd - 1.2, 0.04, 0.9, '#b8946a', { kind: 8 });
        for (i = 0; i < 6; i++) { gx = -hw + 0.8 + i * 0.5; box(W, gx, 0.89, 0.05, 0.36, 0.04, 0.3, '#3a2a22', { kind: 8 }); box(W, gx, 0.93, 0.05, 0.3, 0.05, 0.24, '#f0e6cc', { kind: 8 }); }
        kg(W, T.cyl8, hw - 0.9, 0.89, 0.3, 0.04, 0.6, 0.04, '#d8c8a0', { kind: 8, rz: 1.5708 });
        box(W, hw - 1.3, 0.89, -0.05, 0.8, 0.03, 0.5, '#d8c8a0', { kind: 8 });
        [-1, 1].forEach(function (sd) { var lx = sd * (hw - 0.4); kg(W, T.cyl16, lx, 1.6, 0.4, 0.32, 0.44, 0.32, '#f6ecd4', { kind: 9, kumi: 3, tane: 0.5, mat: 'st', uvRect: ST.rect.shiro }); box(W, lx, 2.04, 0.4, 0.34, 0.03, 0.34, '#2a1a14', { kind: 8 }); box(W, lx, 1.57, 0.4, 0.34, 0.03, 0.34, '#2a1a14', { kind: 8 }); });
        noren3(W, 0, 1.95, Wd - 1.3, 0.62, '#1f2f5a', 4, '#26396a');
        for (i = 0; i < 3; i++) { gx = -hw + 0.9 + i * 0.6; kg(W, T.cyl16, gx, 1.25, -1.6, 0.3, 0.14, 0.3, '#1a1a1a'); kg(W, T.cyl16, gx, 1.37, -1.6, 0.26, 0.02, 0.26, '#8a5a30'); }
        tana3(W, R, 0, Wd - 1.2, zt, [0.9, 1.4], 0.34, '#8a6a42', ['#6a4a30', '#c8a878', '#f3eee0']);
      },
      zakka: function () {
        tana3(W, R, -hw * 0.45, hw - 0.5, zt, [0.45, 0.9, 1.35, 1.8], 0.34, '#c8a07a', GOODS.zakka, 'cyl');
        tana3(W, R, hw * 0.45, hw - 0.5, zt, [0.45, 0.9, 1.35, 1.8], 0.34, '#c8a07a', GOODS.zakka);
        for (i = 0; i < 4; i++) { gx = -hw + 0.9 + i * 0.6; box(W, gx, 1.2 + (i % 2) * 0.2, 0.22, 0.34, 0.4, 0.06, pick(R, ['#e8a070', '#7ab0c8', '#f0d080', '#c87aa0']), { kind: 8 }); box(W, gx, 1.6 + (i % 2) * 0.2, 0.2, 0.2, 0.02, 0.02, '#8a6a48', { kind: 8 }); }
        kg(W, T.cyl16, hw - 1.2, th, 0.35, 0.55, 0.3, 0.55, '#c8984a'); for (i = 0; i < 4; i++) kg(W, T.ball0, hw - 1.35 + (i % 2) * 0.28, th + 0.28, 0.25 + (i > 1 ? 0.2 : 0), 0.22, 0.22, 0.2, pick(R, ['#e8a0b0', '#f4f0e0', '#a0c8e8', '#f0d080']), { kind: 8 });
        for (i = 0; i < 6; i++) kg(W, T.cyl8, -hw + 0.8 + i * 0.12, th, 0.3, 0.09, 0.1, 0.09, pick(R, ['#e8a070', '#7ab0c8', '#f0d080', '#ffffff']));
      },
      kuriiningu: function () {
        box(W, 0, 2.05, -1.9, Wd - 1.0, 0.03, 0.03, '#9a9ea2', { kind: 8 }); box(W, -hw + 0.55, 0, -1.9, 0.04, 2.05, 0.04, '#9a9ea2', { kind: 8 }); box(W, hw - 0.55, 0, -1.9, 0.04, 2.05, 0.04, '#9a9ea2', { kind: 8 });
        for (i = 0; i < 9; i++) { gx = -hw + 0.8 + i * (Wd - 1.6) / 8; c = pick(R, ['#f4f4f4', '#8aa8d0', '#d8b070', '#2a3a5a', '#7a8a6a', '#a05a5a', '#3a3a3a']); box(W, gx, 1.25, -1.9, 0.4, 0.78, 0.06, c, { kind: 8 }); box(W, gx, 2.0, -1.9, 0.02, 0.06, 0.02, '#555', { kind: 8 }); if (i % 3 == 0) box(W, gx, 0.35, -1.9, 0.42, 0.9, 0.06, dim(c, 0.9), { kind: 8 }); }
        for (i = 0; i < 4; i++) box(W, -hw + 0.8 + i * 0.5, th, 0.25, 0.44, 0.12 + (i % 2) * 0.1, 0.4, pick(R, ['#ffffff', '#cfdce8', '#f0e8d8']), { kind: 8 });
        box(W, hw - 0.7, 0, 0.1, 0.8, 0.9, 0.7, '#eef0f2', { kind: 8 }); disc(W, hw - 0.7, 0.5, 0.45, 0.44, 0.03, '#8a9aa8'); disc(W, hw - 0.7, 0.5, 0.47, 0.34, 0.02, '#4a5a6a');
        kg(W, T.cyl8, hw - 1.5, 0, 0.2, 0.2, 0.7, 0.2, '#3a7ab8'); box(W, hw - 1.5, 0.72, 0.2, 0.26, 0.04, 0.26, '#fff', { kind: 8 });
      }
    };
    (fl[sh] || function () {})();
  }
  function tokoyaKazari(W, R, Wd, hw, dep) {
    [-1, 1].forEach(function (sd) {
      var cx = sd * Math.min(1.1, hw * 0.4), cz = -1.5;
      kg(W, T.cyl16, cx, 0, cz, 0.5, 0.06, 0.5, '#6a6e72'); kg(W, T.cyl8, cx, 0.06, cz, 0.14, 0.34, 0.14, '#c8ccd0');
      box(W, cx, 0.4, cz, 0.62, 0.14, 0.58, '#8a2a2a', { kind: 8 }); box(W, cx, 0.54, cz + 0.28, 0.58, 0.82, 0.12, '#8a2a2a', { kind: 8 }); box(W, cx, 1.2, cz + 0.28, 0.34, 0.2, 0.1, '#6a1a1a', { kind: 8 });
      box(W, cx - 0.34, 0.62, cz, 0.06, 0.06, 0.44, '#c8ccd0', { kind: 8 }); box(W, cx + 0.34, 0.62, cz, 0.06, 0.06, 0.44, '#c8ccd0', { kind: 8 }); box(W, cx, 0.12, cz - 0.4, 0.4, 0.06, 0.2, '#c8ccd0', { kind: 8 });
    });
    for (var i = 0; i < 6; i++) kg(W, T.cyl8, -hw + 0.4 + i * 0.16, 1.0, -dep + 0.2, 0.08, 0.2, 0.08, pick(R, ['#3a8a6a', '#c88a3a', '#3a5a8a', '#f0f0f0']));
    box(W, 0, 0.95, -dep + 0.2, Wd - 0.8, 0.03, 0.3, '#c8ccd0', { kind: 8 }); box(W, 0, 0.0, -dep + 0.3, Wd - 0.8, 0.95, 0.5, '#d8dcdf', { kind: 8 });
    for (i = 0; i < 3; i++) box(W, hw - 0.5, 1.0 + i * 0.07, -dep + 0.2, 0.3, 0.06, 0.26, i % 2 ? '#f4f4f4' : '#cfdce8', { kind: 8 });
  }
  function mise_hiraki(ctx, W, row, k, R, kabe, D, Wd) {
    var hw = Wd / 2, dep = 4.2, sh = (k && k['種類']) || '_', inner = '#f1ebdf';
    W.box(0, 0, -(D + dep) / 2, Wd - 0.04, 3.4, D - dep, kabe, { moyou: 'モルタル' });
    [-1, 1].forEach(function (s) { W.box(s * (hw - 0.1), 0, -dep / 2, 0.16, 2.62, dep, inner, { kind: 4 }); });
    W.box(0, 2.62, -dep / 2, Wd - 0.04, 0.4, dep, inner, { kind: 4 });
    W.box(0, 0.0, -dep / 2, Wd - 0.2, 0.06, dep, sh === 'sakana' || sh === 'yasai' ? '#8f9396' : '#c9bca6', { kind: 2 });
    ita(ctx, W, 'oku:' + (OKU[sh] ? sh : '_'), 0, 0.02, -dep + 0.02, Wd - 0.22, 2.6, 0, { kind: 9, kumi: 5, tane: R() });
    W.box(0, 2.58, -dep * 0.5, Math.min(2.4, Wd * 0.5), 0.04, 0.3, '#fffaf0', { kind: 9, kumi: 5, tane: 0.2 });
    ctx.glow(W.pt(0, 2.3, -dep * 0.5), 1.0, '#ffe8c8', 5);
    var gc = GOODS[sh] || ['#d0c0a0', '#a0b0c0'];
    if (sh === 'tokoya') {
      W.geo(T.cyl16, hw - 0.45, 0.9, 0.35, 0.22, 1.3, 0.22, '#ffffff', { kind: 8 });
      var mp = mtx(W, hw - 0.45, 1.55, 0.35 + 0.112, 0.2, 1.24, 1, 0, 0); ctx.K.add(T.plane, mp, HZ.col('#ffffff'), { mat: 'st', uvRect: ST.rect.sainpole, kind: 10, kumi: 5 });
      W.geo(T.ball0, hw - 0.45, 2.2, 0.35, 0.24, 0.2, 0.24, '#f2f2f2', { kind: 9, kumi: 5 });
      box(W, -hw + 0.8, 0, -1.2, 1.1, 0.45, 0.45, '#5a4a40');
      tokoyaKazari(W, R, Wd, hw, dep);
      return;
    }
    if (sh === 'kissa') {
      box(W, 0, 0, -0.06, Wd - 0.3, 0.55, 0.1, '#6a4a34');
      ita(ctx, W, 'garasu', 0, 0.55, -0.05, Wd - 0.3, 2.0, 0, { kind: 9 });
      box(W, -hw + 1.2, 0, -1.6, 0.7, 0.72, 0.7, '#8a6a4c'); box(W, hw - 1.2, 0, -2.6, 0.7, 0.72, 0.7, '#8a6a4c');
      kazari(ctx, W, row, sh, R, Wd, hw, dep);
      return;
    }
    var th = sh === 'yasai' ? 0.7 : 0.78;
    box(W, 0, 0, 0.25, Wd - 1.0, th, 0.9, '#b59a76', { kind: 8 });
    var nbt = Math.max(5, Math.round((Wd - 1.0) / 0.5));
    for (var bi = 0; bi <= nbt; bi++) box(W, -(Wd - 1.0) / 2 + bi * (Wd - 1.0) / nbt, 0.06, 0.71, 0.035, th - 0.14, 0.02, '#8f7550', { kind: 8 });
    box(W, 0, th - 0.04, 0.71, Wd - 0.96, 0.05, 0.03, '#d2b98e', { kind: 8 }); box(W, 0, 0, 0.71, Wd - 0.96, 0.07, 0.03, '#6a5538', { kind: 8 });
    var JIBUN = { hana: 1, kusuri: 1, cha: 1, tokei: 1, toufu: 1, niku: 1, wagashi: 1, denki: 1, kome: 1, soba: 1, kuriiningu: 1, bunbougu: 1, zakka: 1, hakimono: 1 };
    var n = JIBUN[sh] ? 0 : Math.max(3, Math.round((Wd - 1.2) / 0.42));
    for (var i = 0; i < n; i++) {
      var gx = -hw + 0.7 + (i + 0.5) * (Wd - 1.4) / n, c = pick(R, gc);
      if (sh === 'hana') { W.box(gx, th, 0.25 + (R() - 0.5) * 0.3, 0.24, 0.3, 0.24, '#7a8a9a', { kind: 8 }); W.geo(T.ball0, gx, th + 0.3, 0.25, 0.42, 0.42, 0.42, c, { kind: 7 }); }
      else W.box(gx, th, 0.05 + R() * 0.3, 0.3 + R() * 0.1, 0.06 + R() * 0.14, 0.3 + R() * 0.15, c, { kind: 8 });
    }
    if (!JIBUN[sh]) { box(W, 0, 0, -2.2, Math.max(0.8, Wd - 2.6), 0.9, 1.0, '#a89070', { kind: 8 }); for (var j = 0; j < 4; j++) box(W, -0.6 + j * 0.4, 0.9, -2.2 + (R() - 0.5) * 0.4, 0.3, 0.12, 0.3, pick(R, gc)); }
    kazari(ctx, W, row, sh, R, Wd, hw, dep);
  }
  function mise_shime(ctx, W, row, R, kabe, D, Wd) {
    var hw = Wd / 2, dan = Math.min(4, row['段階'] || 2);
    W.box(0, 0, -D / 2 - 0.15, Wd - 0.04, 3.4, D - 0.3, kabe, { moyou: 'モルタル' });
    ita(ctx, W, 'shutter:' + dan, 0, 0, -0.13, Wd - 0.36, 2.64, 0, { kind: 4 });
    box(W, 0, 0, -0.12, Wd - 0.3, 0.04, 0.12, '#7d8184', { kind: 4 });
    if (row['貼り紙'] != null) ita(ctx, W, 'harigami:' + row['貼り紙'], (R() - 0.5) * (Wd - 1.6), 1.1, -0.11, 0.42, 0.58, 0, { kind: 8 });
    if (row['植木鉢']) for (var p = 0; p < 2; p++) { var px = -hw + 0.55 + p * 0.5 + R() * 0.2; var pc2 = pick(R, ['#b8704a', '#8a8a86', '#c8a070']); box(W, px, 0, 0.18, 0.32, 0.3, 0.32, pc2); if (saiO() >= 1) potSai(W, px, 0, 0.18, 0.32, 0.3, 0.32, pc2); W.geo(T.ball0, px, 0.3, 0.18, 0.46, 0.5, 0.42, pick(R, ['#5f8f4f', '#6fa05a', '#7a9a50']), { kind: 7 }); }
  }
  function mise_naka(ctx, W, row, k, R, kabe, D, Wd, aki) {
    var hw = Wd / 2, N = nakaOf(row), sh = (k && k['種類']) || '_', inner = '#efe8dc', ch = (N && N['天井']) || 2.7, SAIO = saiO();
    var kadoS = row['角の窓'] ? (row['並び'] === '西' ? -1 : 1) : 0;
    [-1, 1].forEach(function (s) { if (s !== kadoS) W.box(s * (hw - 0.02), 0, -D / 2, 0.04, 3.4, D, kabe, { mat: 'kabe2', kind: 4 }); });
    var UD0 = uraDoor(N, Wd, row['並び'] === '西');
    if (UD0 && UD0.open) {
      var ua0 = UD0.dx - UD0.w / 2, ub0 = UD0.dx + UD0.w / 2;
      W.box((-hw + ua0) / 2, 0, -D + 0.02, ua0 + hw, 3.4, 0.04, kabe, { mat: 'kabe2', kind: 4 });
      W.box((ub0 + hw) / 2, 0, -D + 0.02, hw - ub0, 3.4, 0.04, kabe, { mat: 'kabe2', kind: 4 });
      W.box(UD0.dx, UD0.h, -D + 0.02, UD0.w, 3.4 - UD0.h, 0.04, kabe, { mat: 'kabe2', kind: 4 });
    } else {
      W.box(0, 0, -D + 0.02, Wd, 3.4, 0.04, kabe, { mat: 'kabe2', kind: 4 });
    }
    W.box(0, ch + 0.06, -D / 2, Wd, 3.4 - ch - 0.06, D, inner, { mat: 'kabe2', kind: 4 });
    if (!(UD0 && UD0.open)) ita(ctx, W, 'oku:' + (OKU[sh] ? sh : '_'), 0, 0.02, -D + 0.08, Wd - 0.3, 2.4, 0, { kind: 9, kumi: 5, tane: R() });
    if (!N) return;
    var nishi = row['並び'] === '西', toX = function (v) { return nishi ? -hw + v : hw - v; };
    var parts = [];
    (N['戸'] || []).forEach(function (d) { if (Math.abs(d['壁'][0][0]) < 0.01 && Math.abs(d['壁'][1][0]) < 0.01) parts.push({ v0: Math.min(d['壁'][0][1], d['壁'][1][1]), v1: Math.max(d['壁'][0][1], d['壁'][1][1]), lo: 0, hi: d['高さ'] || 2.2, to: true, d: d }); });
    (N['窓'] || []).forEach(function (d) { if (Math.abs(d['壁'][0][0]) < 0.01 && Math.abs(d['壁'][1][0]) < 0.01) parts.push({ v0: Math.min(d['壁'][0][1], d['壁'][1][1]), v1: Math.max(d['壁'][0][1], d['壁'][1][1]), lo: d['下'] || 0.9, hi: d['上'] || 2.2, to: false, d: d }); });
    parts.sort(function (a, b) { return a.v0 - b.v0; });
    var hiru = (k && k['種類']) === 'sakana' || (k && k['種類']) === 'yasai' || (N.id === 'shoutengai_dagashi');
    var cur = 0, top = 2.62, wc = aki ? '#d9d4c8' : kabe;
    function kabeV(v0, v1, y0, y1, c) { if (v1 - v0 < 0.01 || y1 - y0 < 0.01) return; var xa = toX(v0), xb = toX(v1); box(W, (xa + xb) / 2, y0, -0.08, Math.abs(xb - xa), y1 - y0, 0.16, c || wc, { kind: 4, moyou: 'モルタル' }); }
    parts.forEach(function (p) {
      kabeV(cur, p.v0, 0, top);
      kabeV(p.v0, p.v1, 0, p.lo, p.to ? null : (aki ? '#cfcac0' : '#b8a68c'));
      kabeV(p.v0, p.v1, p.hi, top);
      var xa = toX(p.v0), xb = toX(p.v1), cx = (xa + xb) / 2, w = Math.abs(xb - xa);
      if (!hiru) {
        box(W, cx, p.lo, -0.09, w, 0.05, 0.26, '#a7abac'); box(W, cx, p.hi - 0.05, -0.09, w, 0.05, 0.26, '#a7abac');
        box(W, xa + (xb > xa ? 0.025 : -0.025), p.lo, -0.09, 0.05, p.hi - p.lo, 0.26, '#a7abac'); box(W, xb - (xb > xa ? 0.025 : -0.025), p.lo, -0.09, 0.05, p.hi - p.lo, 0.26, '#a7abac');
        if (p.to) {
        } else {
          box(W, cx, (p.lo + p.hi) / 2, 0.0, 0.03, 0.03, 0.06, '#b9bcbd');
          if (sh !== 'pan') ita(ctx, W, 'garasu', cx, p.lo + 0.05, 0.01, w - 0.1, p.hi - p.lo - 0.1, 0, { kind: 9 });
          if (aki) ita(ctx, W, 'mekakushi', cx + (R() - 0.5) * 0.3, p.lo + 0.25, -0.02, Math.min(0.9, w * 0.55), 1.3, 0, { kind: 8 });
          if (sh === 'pan' && p.v0 > 3) ita(ctx, W, 'garasu_pan', cx, p.lo + 0.9, 0.0101, Math.min(1.5, w * 0.8), 0.75, 0, { kind: 10 });
        }
      }
      if (sh === 'pan' && SAIO >= 1) {
        if (!p.to) {
          ita(ctx, W, 'koshi_pan', cx, 0.1, 0.004, w - 0.04, p.lo - 0.1, 0, { kind: 10 });
          box(W, cx, p.lo - 0.035, 0.06, w + 0.08, 0.035, 0.12, '#c5c8c8', { kind: 4 });
          box(W, cx, 0, 0.0, w, 0.1, 0.03, '#6a6e72', { kind: 4 });
        } else box(W, cx, 0, 0.0, w - 0.1, 0.012, 0.09, '#9a9ea0', { kind: 4 });
      }
      cur = p.v1;
    });
    kabeV(cur, Wd, 0, top);
    var KW = row['角の窓'];
    if (KW) {
      var Wk = ctx.waku(nishi ? row.x[1] - (KW.u[0] + KW.u[1]) / 2 : row.x[0] + (KW.u[0] + KW.u[1]) / 2, row['地面'], row.z[1], 0);
      var kw = KW.u[1] - KW.u[0];
      Wk.box(0, KW['下'] - 0.06, 0.06, kw + 0.2, 0.06, 0.14, '#d8d2c4', { kind: 4 });
      box(Wk, 0, KW['下'], 0.02, kw, 0.05, 0.06, '#b9bcbd'); box(Wk, 0, KW['上'] - 0.05, 0.02, kw, 0.05, 0.06, '#b9bcbd');
      [-0.5, 0.5].forEach(function (f) { box(Wk, f * (kw - 0.05), KW['下'], 0.02, 0.05, KW['上'] - KW['下'], 0.06, '#b9bcbd'); });
      ita(ctx, Wk, 'garasu', 0, KW['下'] + 0.05, 0.03, kw - 0.1, KW['上'] - KW['下'] - 0.1, 0, { kind: 9 });
      var u0 = 0.05, u1 = row.x[1] - row.x[0] - 0.05, Wk2 = ctx.waku(nishi ? row.x[1] : row.x[0], row['地面'], row.z[1] - 0.02, 0);
      var sx = nishi ? -1 : 1;
      function kb(ua, ub, ya, yb) { if (ub - ua < 0.01 || yb - ya < 0.01) return; Wk2.box(sx * (ua + ub) / 2, ya, 0, ub - ua, yb - ya, 0.06, kabe, { mat: 'kabe2', kind: 4, moyou: 'モルタル' }); }
      kb(u0, KW.u[0], 0, 3.4); kb(KW.u[1], u1, 0, 3.4); kb(KW.u[0], KW.u[1], 0, KW['下']); kb(KW.u[0], KW.u[1], KW['上'], 3.4);
      if (sh === 'pan') { ita(ctx, Wk, 'kokuban:kokuban_pan', nishi ? -2.7 : 2.7, 0, 0.42, 0.5, 0.78, 0.1, { kind: 8, rx: -0.12 }); }
    }
    if (hiru) {
      W.box(0, 2.5, -0.1, Wd - 0.3, 0.12, 0.12, '#8f9396', { kind: 4 });
      if (N.id !== 'shoutengai_dagashi') for (var b = 0; b < 3; b++) { var bx = -hw + (b + 0.5) * Wd / 3; ctx.bou(W.pt(bx, 2.6, 0.55), W.pt(bx, 2.25, 0.55), 0.015, '#3a3a3a', { kind: 8 }); W.geo(T.ball0, bx, 2.12, 0.55, 0.14, 0.16, 0.14, '#fff2c8', { kind: 9, kumi: 5 }); ctx.glow(W.pt(bx, 2.2, 0.55), 0.6, '#ffd8a0', 5); }
    }
    if (N.id === 'shoutengai_dagashi') {
      [[-hw + 0.45, '#e84a4a'], [-hw + 0.95, '#3a8ae8']].forEach(function (g) {
        box(W, g[0], 0, 0.35, 0.44, 0.55, 0.4, g[1]); W.geo(T.ball, g[0], 0.55, 0.35, 0.4, 0.45, 0.38, '#e8f4f8', { kind: 8 }); box(W, g[0], 0.98, 0.35, 0.46, 0.08, 0.42, g[1]);
      });
      box(W, hw - 0.75, 0.38, 0.35, 1.0, 0.06, 0.34, '#a8865c'); [-0.42, 0.42].forEach(function (f) { box(W, hw - 0.75 + f, 0, 0.35, 0.06, 0.38, 0.3, '#8a6a48'); });
      ita(ctx, W, 'sudare', 0, 1.6, 0.25, Wd - 0.5, 0.9, 0, { kind: 8 });
    }
    if (aki) W.box(0, 2.5, -0.1, Wd - 0.3, 0.12, 0.12, '#8f9396', { kind: 4 });
  }
  BU.touroku('商店街の入口の広場', {
    B: function (ctx, row) {
      init();
      var y = row['地面'], R = BU.rnd(row), W = ctx.waku(0, y, 0, 0), F = row['床の模様'];
      if (F) { var mF = mtx(W, (F.x[0] + F.x[1]) / 2, 0.025, (F.z[0] + F.z[1]) / 2, F.x[1] - F.x[0], F.z[1] - F.z[0], 1, 0, -Math.PI / 2); ctx.K.add(T.plane, mF, HZ.col('#ffffff'), { mat: 'st', uvRect: ST.rect.hiroba_yuka, kind: 2 }); }
      yuka(ctx, W, 'hiroba_yuka2', 36.5, 0.012, -33.4, 25, 13.2, 0);
      for (var tj = 0; tj < 4; tj++) yuka(ctx, W, 'tenji_sen', 33.3, 0.033, -28.3 - tj * 3.0, 0.3, 3.0, 0);
      yuka(ctx, W, 'tenji_ten', 33.3, 0.033, -39.35, 0.9, 0.9, 0); yuka(ctx, W, 'tenji_ten', 33.3, 0.033, -26.35, 0.9, 0.9, 0);
      yuka(ctx, W, 'manhole', 31.4, 0.034, -28.9, 0.7, 0.7, 0); yuka(ctx, W, 'manhole2', 44.9, 0.034, -28.6, 0.62, 0.62, 0); yuka(ctx, W, 'manhole', 27.9, 0.034, -36.8, 0.7, 0.7, 1);
      for (var gj = 0; gj < 5; gj++) yuka(ctx, W, 'gureeting', 37.2 + gj * 1.2, 0.03, -27.5, 1.2, 0.25, 0);
      (row['植えこみ'] || []).forEach(function (b) {
        var cx = (b.x[0] + b.x[1]) / 2, cz = (b.z[0] + b.z[1]) / 2, lx = b.x[1] - b.x[0], lz = b.z[1] - b.z[0];
        W.box(cx, 0, cz, lx, 0.45, lz, '#c9a88a', { kind: 1, moyou: 'タイル' }); W.box(cx, 0.45, cz, lx + 0.08, 0.06, lz + 0.08, '#e2d6c2', { kind: 1 });
        W.box(cx, 0.45, cz, lx - 0.2, 0.06, lz - 0.2, '#6a5a44', { kind: 0 });
        var n = Math.round(lx * lz * 1.5);
        for (var i = 0; i < n; i++) {
          var px = b.x[0] + 0.3 + R() * (lx - 0.6), pz = b.z[0] + 0.28 + R() * (lz - 0.56), sz = 0.42 + R() * 0.3, tn = pick(R, [0, 1, 1, 2]);
          W.geo(T.ball, px, 0.48 + sz * 0.3, pz, sz * 1.12, sz * 0.8, sz * 1.12, HA[0], { kind: 7 });
          W.geo(T.ball, px - 0.03, 0.48 + sz * 0.52, pz, sz * 0.9, sz * 0.72, sz * 0.9, HA[Math.min(2, tn + 1)], { kind: 7 });
          W.geo(T.ball0, px - 0.08, 0.48 + sz * 0.78, pz - 0.02, sz * 0.5, sz * 0.38, sz * 0.5, HA[3], { kind: 7 });
        }
        for (var j = 0; j < Math.round(lx * 3); j++) { var fx = b.x[0] + 0.2 + R() * (lx - 0.4), fz = (R() < 0.5 ? b.z[0] + 0.18 : b.z[1] - 0.18); W.geo(T.ball0, fx, 0.55, fz, 0.16, 0.14, 0.16, pick(R, ['#f2a0b8', '#ffd040', '#ffffff', '#e8607a', '#c8a0e8']), { kind: 7 }); }
        if (b['木']) ki(ctx, W, R, b['木'][0], b['木'][1], 0.74, 0.45);
      });
      (row['街灯'] || []).forEach(function (p) {
        W.geo(T.cyl8, p[0], 0, p[1], 0.16, 4.0, 0.16, EN, { kind: 4 }); W.geo(T.cyl8, p[0], 0, p[1], 0.32, 0.5, 0.32, '#7d3529', { kind: 4 });
        ctx.bou(W.pt(p[0] - 0.5, 3.9, p[1]), W.pt(p[0] + 0.5, 3.9, p[1]), 0.05, '#6a5a52', { kind: 8 });
        [-0.48, 0.48].forEach(function (d) { W.geo(T.ball, p[0] + d, 3.62, p[1], 0.32, 0.36, 0.32, '#fff3d6', { kind: 9, kumi: 3, tane: 0.5, mat: 'st', uvRect: ST.rect.shiro }); });
        ctx.glow(W.pt(p[0], 3.8, p[1]), 0.6, '#ffd28a', 3);
        ita2(ctx, W, 'hata', p[0] + 0.3, 2.0, p[1], 0.5, 1.3, 0, { kind: 8 }); ctx.bou(W.pt(p[0], 3.32, p[1]), W.pt(p[0] + 0.6, 3.32, p[1]), 0.03, '#6a5a52', { kind: 8 });
      });
      (row['ベンチ'] || []).forEach(function (b) {
        var Wb = ctx.waku(b.x, y, b.z, BU.muki(b['向き']));
        [-0.7, 0.7].forEach(function (f) { box(Wb, f, 0, 0, 0.08, 0.42, 0.42, '#5a5e62'); });
        for (var s2 = 0; s2 < 3; s2++) box(Wb, 0, 0.42, -0.14 + s2 * 0.14, 1.7, 0.04, 0.11, '#b08458');
        for (var s3 = 0; s3 < 2; s3++) box(Wb, 0, 0.62 + s3 * 0.16, -0.24, 1.7, 0.1, 0.03, '#b08458');
      });
      if (row['案内板']) { var A = row['案内板'], Wa = ctx.waku(A.x, y, A.z, BU.muki(A['向き']));
        [-0.55, 0.55].forEach(function (f) { box(Wa, f, 0, 0, 0.09, 2.1, 0.09, EN, { kind: 4 }); });
        box(Wa, 0, 0.9, -0.03, 1.3, 0.9, 0.06, '#7d3529'); ita(ctx, Wa, 'annai', 0, 0.94, 0.005, 1.22, 0.82, 0, { kind: 10, kumi: 3 });
        box(Wa, 0, 1.95, -0.03, 1.45, 0.1, 0.3, EN, { kind: 4 }); }
      if (row['駐輪ラック']) { var Q2 = row['駐輪ラック'], Wq = ctx.waku(Q2.x, y, Q2.z, BU.muki(Q2['向き']));
        for (var q = 0; q < (Q2['数'] || 6); q++) { var qx = (q - ((Q2['数'] || 6) - 1) / 2) * 0.7; ctx.bou(Wq.pt(qx, 0, 0.3), Wq.pt(qx, 0.75, 0.3), 0.04, '#9aa0a4'); ctx.bou(Wq.pt(qx, 0.75, 0.3), Wq.pt(qx, 0.75, -0.3), 0.04, '#9aa0a4'); ctx.bou(Wq.pt(qx, 0.75, -0.3), Wq.pt(qx, 0, -0.3), 0.04, '#9aa0a4'); }
        box(Wq, 0, 0, 0, (Q2['数'] || 6) * 0.7, 0.012, 1.6, '#b8b4aa', { kind: 2 }); }
      (row['横の顔'] || []).forEach(function (f) {
        var Wf = ctx.waku(f.x, y, f.z, 0), w = f['はば'];
        var tc = f['テント'] || '#c8553d';
        var mT = mtx(Wf, 0, 2.55, 0.02, w + 0.3, 0.8, 1, 0, Math.PI / 2 + 0.45); mT.multiply(new THREE.Matrix4().makeTranslation(0, 0.5, 0));
        ctx.K.add(T.plane, mT, HZ.col(tc), { mat: 'st', uvRect: ST.rect.tento, kind: 5 });
        ita(ctx, Wf, 'tento_fuchi', 0, 2.55 - Math.sin(0.45) * 0.8 - 0.22, 0.02 + Math.cos(0.45) * 0.8, w + 0.3, 0.23, 0, { c: tc, kind: 5 });
        if (f['看板']) ita(ctx, Wf, f['看板'], 0, 2.72, 0.04, Math.min(w + 0.2, 3.2), 0.42, 0, { kind: 10, kumi: 5 });
        if (f['窓']) {
          box(Wf, 0, 0.9, 0.02, w, 1.3, 0.06, '#9aa0a2'); ita(ctx, Wf, f['奥の絵'] || 'oku:_', 0, 0.96, 0.06, w - 0.12, 1.18, 0, { kind: 9, kumi: 5, tane: 0.3 });
          ita(ctx, Wf, 'garasu', 0, 0.96, 0.07, w - 0.12, 1.18, 0, { kind: 9 });
          box(Wf, 0, 0.84, 0.08, w + 0.1, 0.06, 0.18, '#d8d2c4', { kind: 4 });
        }
        (f['鉢'] || []).forEach(function (px) { box(Wf, px, 0, 0.3, 0.34, 0.32, 0.34, pick(R, ['#b8704a', '#c8a070'])); W.geo(T.ball0, f.x + px, 0.32 + 0.22, f.z + 0.3, 0.5, 0.48, 0.46, pick(R, ['#5f8f4f', '#6fa05a', '#e8607a']), { kind: 7 }); });
      });
    },
    atari: function (row, AT) {
      var y = row['地面'];
      (row['植えこみ'] || []).forEach(function (b) { AT.kabe((b.x[0] + b.x[1]) / 2, (b.z[0] + b.z[1]) / 2, 0, b.x[1] - b.x[0], b.z[1] - b.z[0], y - 0.2, y + 0.55); });
      (row['街灯'] || []).forEach(function (p) { AT.hashira(p[0], p[1], 0.18, y, y + 4); });
      (row['ベンチ'] || []).forEach(function (b) { AT.kabe(b.x, b.z, BU.muki(b['向き']), 1.7, 0.5, y, y + 0.5); });
      if (row['案内板']) { var A = row['案内板'], r = BU.muki(A['向き']); AT.kabe(A.x, A.z, r, 1.3, 0.12, y, y + 2.1); }
    }
  });
  BU.touroku('商店街の通りの物', {
    B: function (ctx, row) {
      init();
      var y = row['地面'];
      (row['物'] || []).forEach(function (o, i) {
        var W = ctx.waku(o.x, y + 0.05, o.z, BU.muki(o['向き'])), R = BU.rnd({ id: row.id + i });
        switch (o['種類']) {
          case 'ベンチ':
            [-0.7, 0.7].forEach(function (f) { box(W, f, 0, 0, 0.08, 0.42, 0.42, '#5a5e62'); });
            for (var s = 0; s < 3; s++) box(W, 0, 0.42, -0.14 + s * 0.14, 1.7, 0.04, 0.11, '#b08458');
            for (var s2 = 0; s2 < 2; s2++) box(W, 0, 0.62 + s2 * 0.16, -0.24, 1.7, 0.1, 0.03, '#b08458');
            break;
          case '自販機':
            box(W, 0, 0, 0, 0.98, 1.83, 0.72, o['色'] || '#c8353a', { kind: 8 });
            ita(ctx, W, 'jihanki', 0, 0.08, 0.362, 0.84, 1.66, 0, { kind: 9, kumi: 4, tane: 0.5 });
            box(W, 0, 1.83, 0, 1.0, 0.06, 0.74, '#e8e6e0');
            ctx.glow(W.pt(0, 1.1, 0.45), 1.4, '#e8f4ff', 4);
            break;
          case 'ごみ箱':
            ['#3a7ac0', '#e8b030'].forEach(function (c, j) { box(W, -0.22 + j * 0.44, 0, 0, 0.4, 0.9, 0.4, c); box(W, -0.22 + j * 0.44, 0.9, 0, 0.42, 0.06, 0.42, '#e8e6e0'); });
            break;
          case '案内板':
            [-0.5, 0.5].forEach(function (f) { box(W, f, 0, 0, 0.08, 1.9, 0.08, EN, { kind: 4 }); });
            box(W, 0, 0.95, -0.02, 1.2, 0.8, 0.06, '#7d3529');
            ita(ctx, W, 'annai', 0, 0.98, 0.012, 1.12, 0.72, 0, { kind: 10, kumi: 3 });
            box(W, 0, 1.8, -0.02, 1.3, 0.08, 0.22, EN, { kind: 4 });
            break;
          case '消火器':
            box(W, 0, 0.75, 0, 0.36, 0.56, 0.2, '#d8342a', { kind: 8 }); box(W, 0, 1.31, 0, 0.38, 0.05, 0.22, '#b82a22');
            break;
          case '自転車':
            var c = o['色'] || pick(R, ['#3a6aa0', '#c8c8c4', '#2f5a3a', '#8a2a2a']);
            [-0.52, 0.52].forEach(function (f) { ita(ctx, W, 'sharin', f, 0, 0, 0.68, 0.68, 0, { kind: 8, c: '#ffffff' }); });
            ctx.bou(W.pt(-0.52, 0.33, 0), W.pt(0.05, 0.75, 0), 0.04, c); ctx.bou(W.pt(0.52, 0.33, 0), W.pt(0.05, 0.75, 0), 0.04, c); ctx.bou(W.pt(-0.1, 0.33, 0), W.pt(0.4, 0.95, 0), 0.04, c);
            box(W, -0.12, 0.84, 0, 0.24, 0.05, 0.12, '#2a2a2a'); ctx.bou(W.pt(0.4, 0.95, -0.25), W.pt(0.4, 0.95, 0.25), 0.03, '#8a8a8a');
            box(W, 0.6, 0.72, 0, 0.32, 0.22, 0.34, '#a0a4a8');
            if (saiO() >= 1) {
              box(W, -0.55, 0.69, -0.04, 0.46, 0.014, 0.1, '#2a2a2c', { kind: 8, rz: 0.1 }); box(W, 0.5, 0.69, -0.04, 0.4, 0.014, 0.1, '#2a2a2c', { kind: 8, rz: -0.1 });
              box(W, -0.62, 0.76, -0.07, 0.3, 0.016, 0.14, '#8a8e92', { kind: 8 }); ctx.bou(W.pt(-0.52, 0.34, 0.0), W.pt(-0.7, 0.76, -0.04), 0.014, '#8a8e92'); ctx.bou(W.pt(-0.52, 0.34, 0.0), W.pt(-0.7, 0.76, 0.0), 0.014, '#8a8e92');
              box(W, -0.26, 0.24, 0.04, 0.34, 0.1, 0.02, '#2c2c30', { kind: 8 });
              ctx.bou(W.pt(-0.1, 0.33, 0.0), W.pt(-0.1, 0.17, 0.1), 0.018, '#6a6a6c'); box(W, -0.1, 0.15, 0.1, 0.1, 0.02, 0.07, '#2a2a2a', { kind: 8 });
              ctx.bou(W.pt(-0.1, 0.6, 0.0), W.pt(-0.12, 0.84, 0.0), 0.022, '#9a9ea2');
              [-1, 1].forEach(function (sg) { box(W, 0.4, 0.93, sg * 0.25, 0.04, 0.04, 0.09, '#222', { kind: 8 }); });
              ctx.bou(W.pt(-0.3, 0.3, 0.04), W.pt(-0.2, 0.0, 0.2), 0.02, '#2a2a2a');
            }
            break;
          case 'プランター':
            box(W, 0, 0, 0, 1.4, 0.5, 0.5, '#c9bba2', { kind: 8 });
            for (var p = 0; p < 4; p++) W.geo(T.ball0, -0.5 + p * 0.33, 0.45, (R() - 0.5) * 0.15, 0.42, 0.42, 0.4, pick(R, ['#5f8f4f', '#e86a8a', '#ffd040', '#6fa05a']), { kind: 7 });
            if (saiO() >= 1) {
              box(W, 0, 0.47, 0, 1.46, 0.04, 0.56, '#b3a68e', { kind: 8 }); box(W, 0, 0.5, 0, 1.3, 0.012, 0.4, '#4a3a2c', { kind: 8 });
              [-0.6, 0.6].forEach(function (fx) { box(W, fx, 0, 0, 0.14, 0.035, 0.44, '#8d8473', { kind: 8 }); });
            }
            break;
          case '黒板':
            var mA = mtx(W, 0, 0, 0.12, 0.5, 0.82, 1, 0, -0.14); mA.multiply(new THREE.Matrix4().makeTranslation(0, 0.5, 0));
            ctx.K.add(T.plane, mA, HZ.col('#ffffff'), { mat: 'st', uvRect: ST.rect['kokuban:' + o['字']] || ST.rect.shiro, kind: 8 });
            var mB = mtx(W, 0, 0, -0.12, 0.5, 0.82, 1, Math.PI, -0.14); mB.multiply(new THREE.Matrix4().makeTranslation(0, 0.5, 0));
            ctx.K.add(T.plane, mB, HZ.col('#8a6a48'), { mat: 'st', uvRect: ST.rect.shiro, kind: 8 });
            break;
        }
      });
    },
    atari: function (row, AT) {
      var y = row['地面'];
      (row['物'] || []).forEach(function (o) {
        var r = BU.muki(o['向き']), t = o['種類'];
        if (t === '自販機') AT.kabe(o.x, o.z, r, 0.98, 0.72, y, y + 1.9);
        else if (t === 'ベンチ') AT.kabe(o.x, o.z, r, 1.7, 0.5, y, y + 0.5);
        else if (t === 'ごみ箱') AT.kabe(o.x, o.z, r, 0.9, 0.4, y, y + 0.95);
        else if (t === 'プランター') AT.kabe(o.x, o.z, r, 1.4, 0.5, y, y + 0.55);
        else if (t === '案内板') { AT.hashira(o.x, o.z - 0.5, 0.06, y, y + 1.9); AT.hashira(o.x, o.z + 0.5, 0.06, y, y + 1.9); }
      });
    }
  });
})();
