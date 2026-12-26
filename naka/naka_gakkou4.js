(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka;
  var PREV_G3 = N.gakkou3, PREV_ATARI = N.gakkouAtari, PREV_MOYOU = N.gakkouMoyouExtra;
  var MOJI = N.GAKKOU_MOJI;
  N.gakkou4Rika = true;
  if (MOJI && MOJI.fuda) { MOJI.fuda['理科室'] = '理科室'; MOJI.fuda['多目的室'] = '多目的室'; MOJI.fuda['なかよし学級'] = 'なかよし学級'; MOJI.fuda['放送室'] = '放送室'; }
  var ATARI = [];
  function at(u0, u1, v0, v1, h, f) { ATARI.push([Math.min(u0, u1), Math.max(u0, u1), Math.min(v0, v1), Math.max(v0, v1), h, f]); }
  var ZK = { a: 33, b: 41, cu: [3.35, 6.75], cv: [35.0, 37.0, 39.0] };
  ZK.cu.forEach(function (u) { ZK.cv.forEach(function (v) { at(u - 0.9, u + 0.9, v - 0.45, v + 0.45, 0.75, 2); }); });
  at(2.0, 6.6, 40.35, 40.93, 0.9, 2); at(6.8, 8.2, 40.4, 40.93, 1.6, 2); at(1.5, 1.95, 33.5, 37.6, 0.8, 2); at(1.5, 2.2, 38.1, 40.5, 1.5, 2); at(6.5, 7.9, 33.55, 34.2, 0.9, 2);
  var OG = { a: 41, b: 49 };
  at(1.9, 3.4, 41.5, 43.4, 1.0, 2); at(1.5, 7.4, 47.3, 48.93, 0.45, 2); at(1.5, 1.95, 43.8, 47.2, 0.8, 2); at(8.5, 9.05, 43.6, 46.6, 0.9, 2);
  var KT = { a: 49, b: 57, cu: [3.4, 6.8], cv: [51.7, 53.6, 55.5] };
  KT.cu.forEach(function (u) { KT.cv.forEach(function (v) { at(u - 0.85, u + 0.85, v - 0.55, v + 0.55, 0.85, 2); }); });
  at(3.2, 6.8, 49.6, 50.3, 0.9, 2); at(1.5, 8.9, 56.4, 56.93, 1.85, 2);
  var RK = { a: 57, b: 66, cu: [3.3, 6.7], cv: [59.9, 61.9, 63.9] };
  RK.cu.forEach(function (u) { RK.cv.forEach(function (v) { at(u - 0.85, u + 0.85, v - 0.6, v + 0.6, 0.8, 2); }); });
  at(3.0, 7.0, 57.6, 58.3, 0.9, 2); at(1.6, 8.9, 65.4, 65.93, 1.85, 2); at(1.5, 1.95, 58.6, 65.2, 0.8, 2);
  [[2.6, 3.85, 5.1, 6.35, 7.6], [2.6, 3.85, 5.1, 6.35, 7.6]].forEach(function (us, i) {
    var a = i ? 33 : 16;
    us.forEach(function (u) { at(u - 0.36, u + 0.36, a + 2.2, a + 6.95, 0.8, 3); });
    at(4.2, 5.3, a + 0.85, a + 1.4, 1.0, 3); at(1.45, 1.9, a + 0.6, a + 7.3, 0.8, 3); at(1.95, 9.1, a + 7.48, a + 7.93, 1.0, 3);
  });
  N.gakkouAtari = function (L, AT) {
    if (PREV_ATARI) PREV_ATARI(L, AT);
    ATARI.forEach(function (q) {
      var y = L.F(q[5]);
      AT.kabe(L.X((q[0] + q[1]) / 2), L.Z((q[2] + q[3]) / 2), 0, q[1] - q[0], q[3] - q[2], y - 0.1, y + q[4]);
    });
  };
  N.gakkouMoyouExtra = function (add, fnt, E) {
    if (PREV_MOYOU) PREV_MOYOU(add, fnt, E);
    function ban(name, w, h, seed, draw) {
      add(name, w, h, function (g) {
        E.fill(g, '#2f5a48', 0, 0, w, h);
        var r3 = N.rand(seed); for (var i = 0; i < 16; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.03 + r3() * 0.04) + ')'; g.fillRect(r3() * w, r3() * h, 30 + r3() * 100, 6 + r3() * 18); }
        g.fillStyle = 'rgba(248,246,236,0.92)'; g.strokeStyle = 'rgba(248,246,236,0.75)';
        draw(g, w, h);
      }, 1, true);
    }
    ban('g_kokuban_gosen', 576, 192, 31, function (g, w, h) {
      g.lineWidth = 1.4;
      [40, 120].forEach(function (y0) { for (var i = 0; i < 5; i++) { g.beginPath(); g.moveTo(16, y0 + i * 9); g.lineTo(w - 16, y0 + i * 9); g.stroke(); } });
      g.font = fnt(16, 600, true); g.textAlign = 'left'; g.fillText('ふるさとの 歌', 20, 26);
      [[90, 58], [130, 49], [170, 54], [210, 63], [250, 58], [300, 45], [340, 54]].forEach(function (q) { E.maru(g, q[0], q[1], 4.2, 'rgba(248,246,236,0.95)'); g.fillRect(q[0] + 3, q[1] - 24, 1.6, 24); });
      g.font = fnt(14, 600, true); g.fillText('ド  レ  ミ  ファ  ソ', 80, 104);
    });
    ban('g_kokuban_rika', 576, 192, 32, function (g, w, h) {
      g.font = fnt(17, 600, true); g.textAlign = 'left'; g.fillText('きょうの めあて', 20, 32);
      g.strokeStyle = 'rgba(250,215,90,0.85)'; g.lineWidth = 2; g.strokeRect(15, 14, 132, 26);
      g.font = fnt(20, 600, true); g.fillStyle = 'rgba(248,246,236,0.92)'; g.fillText('ふりこが 1往復する 時間は', 20, 74); g.fillText('何で きまるか 調べよう', 40, 104);
      g.strokeStyle = 'rgba(248,246,236,0.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(w - 200, 40); g.lineTo(w - 60, 40); g.moveTo(w - 130, 40); g.lineTo(w - 170, 140); g.stroke();
      E.maru(g, w - 170, 146, 9, 'rgba(250,215,90,0.9)'); g.setLineDash([5, 5]); g.beginPath(); g.moveTo(w - 130, 40); g.lineTo(w - 90, 140); g.stroke(); g.setLineDash([]);
      g.textAlign = 'right'; g.font = fnt(16, 600, true); g.fillStyle = 'rgba(248,246,236,0.92)'; g.fillText(MOJI.kokuban_hi || '', w - 20, h - 18);
    });
    ban('g_kokuban_zukou', 576, 192, 35, function (g, w, h) {
      g.textAlign = 'left'; g.font = fnt(17, 600, true); g.fillText('きょうの めあて', 20, 32);
      g.strokeStyle = 'rgba(250,215,90,0.85)'; g.lineWidth = 2; g.strokeRect(15, 14, 132, 26);
      g.fillStyle = 'rgba(248,246,236,0.92)'; g.font = fnt(20, 600, true); g.fillText('糸のこで 形を 切りだそう', 20, 74);
      g.font = fnt(16, 500, true); ['① 線を ゆっくり なぞる', '② 板を まわして 切る', '③ 手は 刃の 横に おかない'].forEach(function (t, j) { g.fillText(t, 36, 106 + j * 26); });
      g.strokeStyle = 'rgba(248,246,236,0.8)'; g.lineWidth = 2; g.beginPath(); g.moveTo(w - 210, 150); g.bezierCurveTo(w - 230, 60, w - 120, 40, w - 100, 100); g.bezierCurveTo(w - 80, 150, w - 160, 170, w - 210, 150); g.stroke();
      g.setLineDash([6, 5]); g.strokeStyle = 'rgba(250,215,90,0.8)'; g.strokeRect(w - 240, 40, 170, 140); g.setLineDash([]);
      g.textAlign = 'right'; g.font = fnt(15, 600, true); g.fillStyle = 'rgba(248,246,236,0.92)'; g.fillText(MOJI.kokuban_hi || '', w - 20, 28);
    });
    ban('g_kokuban_katei', 576, 192, 36, function (g, w, h) {
      g.textAlign = 'left'; g.font = fnt(17, 600, true); g.fillText('きょうの めあて', 20, 32);
      g.strokeStyle = 'rgba(250,215,90,0.85)'; g.lineWidth = 2; g.strokeRect(15, 14, 132, 26);
      g.fillStyle = 'rgba(248,246,236,0.92)'; g.font = fnt(20, 600, true); g.fillText('青菜を ゆでて おひたしを 作ろう', 20, 74);
      g.font = fnt(16, 500, true); ['● 手を あらう・エプロン・三角きん', '● お湯が わいてから 入れる', '● 水に とって しぼる'].forEach(function (t, j) { g.fillText(t, 36, 106 + j * 26); });
      g.strokeStyle = 'rgba(160,220,150,0.85)'; g.lineWidth = 2.5; for (var i = 0; i < 5; i++) { g.beginPath(); g.moveTo(w - 200 + i * 22, 150); g.quadraticCurveTo(w - 210 + i * 22, 90, w - 190 + i * 24, 50); g.stroke(); }
      g.textAlign = 'right'; g.font = fnt(15, 600, true); g.fillStyle = 'rgba(248,246,236,0.92)'; g.fillText(MOJI.kokuban_hi || '', w - 20, 28);
    });
    function kokubanKyou(name, seed, meate, hon, gyou, pic) {
      ban(name, 576, 192, seed, function (g, w, h) {
        g.textAlign = 'left'; g.font = fnt(17, 600, true); g.fillText('きょうの めあて', 20, 34);
        g.strokeStyle = 'rgba(250,215,90,0.85)'; g.lineWidth = 2; g.strokeRect(15, 16, 132, 26);
        g.fillStyle = 'rgba(248,246,236,0.92)'; g.font = fnt(20, 600, true); g.fillText(hon, 20, 76);
        g.font = fnt(17, 500, true); gyou.forEach(function (t, j) { g.fillText(t, 40, 112 + j * 27); });
        g.textAlign = 'right'; g.font = fnt(17, 600, true); g.fillText(MOJI.kokuban_hi || '', w - 20, 32);
        g.font = fnt(14, 600, true); g.fillText('日直', w - 50, h - 40); g.strokeStyle = 'rgba(248,246,236,0.6)'; g.lineWidth = 1.5; g.strokeRect(w - 46, h - 58, 30, 40);
        if (pic) pic(g, w, h);
      });
    }
    kokubanKyou('g_kokuban_5', 33, 'きょうの めあて', '小数の かけ算を 考えよう', ['2.4 × 3 = ?', '24 × 3 = 72', '72 ÷ 10 = 7.2'], function (g, w) {
      g.fillStyle = 'rgba(160,210,240,0.75)'; for (var i = 0; i < 3; i++) g.fillRect(w - 190 + i * 44, 92, 34, 46);
    });
    kokubanKyou('g_kokuban_6', 34, 'きょうの めあて', '分数の わり算の しかたを 説明しよう', ['3/4 ÷ 2/5 = ?', 'わる数を ひっくり返して', 'かける'], function (g, w) {
      g.strokeStyle = 'rgba(245,180,200,0.8)'; g.lineWidth = 2; g.strokeRect(w - 200, 86, 140, 40); g.beginPath(); for (var i = 1; i < 4; i++) { g.moveTo(w - 200 + i * 35, 86); g.lineTo(w - 200 + i * 35, 126); } g.stroke();
    });
    function mokuhyou(name, text, iro, wk) {
      add(name, 512, 64, function (g, w, h) {
        E.fill(g, iro, 0, 0, w, h); g.strokeStyle = wk; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8);
        g.font = fnt(30, 800); g.fillStyle = '#3a4a6a'; g.textAlign = 'center'; g.fillText(text, w / 2, 43, w - 30);
      }, 1, true);
    }
    mokuhyou('g_mokuhyou_5', '一人ひとりが 主役の クラス', '#e6f0fa', '#4f8fc6');
    mokuhyou('g_mokuhyou_6', '最高学年として 笑顔と 思いやり', '#fbeef2', '#c0506a');
    add('g_yuukou', 128, 128, function (g, w, h) {
      E.fill(g, '#efe7d6', 0, 0, w, h); g.fillStyle = 'rgba(120,100,80,0.45)';
      for (var y = 4; y < h; y += 8) for (var x = 4 + ((y / 8) % 2) * 4; x < w; x += 8) g.fillRect(x - 1, y - 1, 2, 2);
    }, 1);
    add('g_onpu', 256, 96, function (g, w, h) {
      E.fill(g, '#fbfaf2', 0, 0, w, h); g.fillStyle = '#c0506a'; g.fillRect(0, 0, w, 18);
      g.font = fnt(13, 800); g.fillStyle = '#fbfaf2'; g.textAlign = 'center'; g.fillText('音ぷと 休ふ', w / 2, 14);
      g.strokeStyle = '#2b2f36'; g.fillStyle = '#2b2f36'; g.lineWidth = 2;
      for (var i = 0; i < 6; i++) { var x = 24 + i * 40; if (i < 4) { g.beginPath(); g.ellipse(x, 62, 7, 5, -0.4, 0, 7); i ? g.fill() : g.stroke(); g.fillRect(x + 5, 34, 2, 28); if (i > 1) g.fillRect(x + 5, 34, 10, 3); if (i > 2) g.fillRect(x + 5, 40, 10, 3); } else { g.fillRect(x - 6, 50 + (i - 4) * 6, 12, 5); } }
      g.font = fnt(10, 700); g.fillStyle = '#4a5a6a'; ['全', '2分', '4分', '8分', '休', '休'].forEach(function (t, i) { g.fillText(t, 24 + i * 40, 86); });
    }, 1, true);
    add('g_kougu', 256, 128, function (g, w, h) {
      E.fill(g, '#e4d2ae', 0, 0, w, h); g.fillStyle = 'rgba(110,80,50,0.35)';
      for (var y = 6; y < h; y += 10) for (var x = 6; x < w; x += 10) g.fillRect(x - 1, y - 1, 2, 2);
      function saw(x) { g.fillStyle = '#9aa3a8'; g.beginPath(); g.moveTo(x, 20); g.lineTo(x + 14, 20); g.lineTo(x + 10, 100); g.lineTo(x + 4, 100); g.fill(); g.fillStyle = '#b5743c'; g.fillRect(x - 1, 100, 16, 22); }
      function ham(x) { g.fillStyle = '#b5743c'; g.fillRect(x + 6, 40, 6, 72); g.fillStyle = '#5a6268'; g.fillRect(x - 4, 30, 26, 14); }
      saw(14); saw(44); ham(80); ham(112); g.fillStyle = '#d2453c'; g.fillRect(150, 30, 8, 50); g.fillStyle = '#5a6268'; g.fillRect(148, 80, 12, 30);
      g.fillStyle = '#e8b13a'; g.fillRect(180, 26, 10, 60); g.fillRect(200, 30, 10, 54); g.fillStyle = '#4f8fc6'; g.fillRect(222, 34, 10, 50);
      g.fillStyle = '#7a5a3a'; g.font = fnt(11, 800); g.textAlign = 'center'; g.fillText('つかったら もとに もどそう', w / 2, h - 6);
    }, 1, true);
    add('g_eiyou', 192, 128, function (g, w, h) {
      E.fill(g, '#fbfaf2', 0, 0, w, h); g.font = fnt(14, 800); g.fillStyle = '#3a4a3a'; g.textAlign = 'center'; g.fillText('食べ物の 3つの はたらき', w / 2, 18);
      [['#e36a5c', 'からだを\nつくる'], ['#f0b532', 'エネルギー\nになる'], ['#6aa860', 'ちょうしを\nととのえる']].forEach(function (q, i) {
        var x = 34 + i * 62; E.maru(g, x, 62, 26, q[0]); g.fillStyle = '#fbfaf2'; g.font = fnt(10, 800);
        q[1].split('\n').forEach(function (t, j) { g.fillText(t, x, 60 + j * 12); });
        g.fillStyle = 'rgba(70,80,70,0.55)'; g.fillRect(x - 22, 98, 44, 4); g.fillRect(x - 16, 108, 32, 4);
      });
    }, 1, true);
    add('g_seiza', 192, 128, function (g, w, h) {
      E.fill(g, '#1f2c4a', 0, 0, w, h); g.fillStyle = '#fbfaf2'; g.font = fnt(13, 800); g.textAlign = 'left'; g.fillText('夏の 夜空', 10, 18);
      var R = N.rand(41); for (var i = 0; i < 40; i++) g.fillRect(R() * w, 24 + R() * (h - 50), 1.5, 1.5);
      g.strokeStyle = 'rgba(250,215,90,0.85)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(40, 40); g.lineTo(70, 64); g.lineTo(52, 92); g.moveTo(70, 64); g.lineTo(110, 50); g.moveTo(130, 86); g.lineTo(160, 60); g.stroke();
      [[40, 40], [70, 64], [52, 92], [110, 50], [130, 86], [160, 60]].forEach(function (q) { E.maru(g, q[0], q[1], 2.6, '#fbe9a0'); });
      for (var m = 0; m < 5; m++) { var x = 26 + m * 34; E.maru(g, x, h - 14, 8, '#fbe9a0'); if (m !== 2) E.maru(g, x + (m < 2 ? 5 - m * 2 : -5 + (4 - m) * 2) * (m < 2 ? 1 : 1), h - 14, 8, '#1f2c4a'); }
    }, 1, true);
    add('g_hyouhon', 128, 128, function (g, w, h) {
      E.fill(g, '#dfe7e4', 0, 0, w, h);
      for (var r = 0; r < 3; r++) {
        g.fillStyle = '#b9a07a'; g.fillRect(0, 40 + r * 42, w, 3);
        for (var c = 0; c < 6; c++) { var x = 6 + c * 20; g.fillStyle = 'rgba(200,225,230,0.85)'; g.fillRect(x, 14 + r * 42, 14, 26); g.fillStyle = ['#c9a95a', '#7fae6a', '#b77a5a', '#e6d7a0', '#9ab7c9', '#c06a5a'][(r * 6 + c) % 6]; g.fillRect(x + 2, 24 + r * 42, 10, 14); g.fillStyle = '#5a6a72'; g.fillRect(x, 11 + r * 42, 14, 4); }
      }
    }, 1, true);
  };
  N.gakkou3 = function (H) {
    if (PREV_G3) PREV_G3(H);
    try { dai2(H); } catch (e) { console.warn('学校の第2段', e); }
  };
  function dai2(H) {
    var L = H.L, B = H.B, J = H.J, A = H.A;
    var CH = H.CH, DOOR = H.DOOR, F2 = H.F2, F3 = H.F3;
    var px = H.px, pz = H.pz, bx = H.bx, ita = H.ita, yuka = H.yuka, tenjou = H.tenjou, kabe = H.kabe, waku = H.waku, garasu = H.garasu, keikou = H.keikou, hiF = H.hiF, sw = H.sw;
    var uE = H.uE, uRc = H.uRc, k = H.kK;
    var R = N.rand(1213);
    function mado(y, w0, w1, curC, half) {
      var wy0 = y + 0.85, wy1 = y + 2.7;
      bx(k, 1.2, uE + 0.04, w0, w1, wy0 - 0.04, wy0, { c: '#e8e4da', sita: 0 });
      bx(k, 1.2, uE, w0 - 0.02, w0, wy0, wy1, { c: '#f0ece2', sita: 0 }); bx(k, 1.2, uE, w1, w1 + 0.02, wy0, wy1, { c: '#f0ece2', sita: 0 });
      bx(k, 1.2, uE, w0, w1, wy1, wy1 + 0.02, { c: '#f0ece2', sita: 0 });
      var n = Math.max(1, Math.round((w1 - w0) / 1.85)), sen = [], i; for (i = 1; i < n; i++) sen.push(w0 + (w1 - w0) * i / n);
      waku(k, 'v', 1.33, w0, w1, wy0, wy1, 0.06, { ranma: y + DOOR + 0.02, sen: sen });
      garasu(k, 'v', 1.31, w0, w1, wy0, wy1);
      bx(k, 1.52, 1.56, w0 - 0.1, w1 + 0.1, wy1 + 0.04, wy1 + 0.08, { c: '#d9dcdc', sita: 0 });
      var cw = half ? 0.95 : 0.55;
      bx(k, 1.5, 1.58, w0 - 0.05, w0 + cw, wy0 - 0.08, wy1 + 0.04, { t: 'g_curtain', ts: [0.5, 1.0], c: curC, sita: 0.12 });
      bx(k, 1.5, 1.58, w1 - cw, w1 + 0.05, wy0 - 0.08, wy1 + 0.04, { t: 'g_curtain', ts: [0.5, 1.0], c: curC, sita: 0.12 });
    }
    function heya(c) {
      var y = c.y, a = c.a, b = c.b, v0 = a + 0.075, v1 = b - 0.075, midv = (a + b) / 2, D = c.doors, i;
      yuka(k, uE, uRc, v0, v1, y, c.floor || 'g_yuka_ki'); tenjou(k, uE, uRc, v0, v1, y + CH);
      kabe(k, 'v', uE, v0, v1, y, y + CH, c.win.map(function (q) { return [q[0], q[1], y + 0.85, y + 2.7]; }));
      c.win.forEach(function (q) {
        mado(y, q[0], q[1], c.cur, c.half);
        if (c.hida && H.SAI) { var cw2 = c.half ? 0.95 : 0.55; H.SAI.curtainHida(k, 'v', q[0] - 0.05, q[0] + cw2, 1.54, 0.08, y + 0.77, y + 2.74, c.cur); H.SAI.curtainHida(k, 'v', q[1] - cw2, q[1] + 0.05, 1.54, 0.08, y + 0.77, y + 2.74, c.cur); }
      });
      kabe(k, 'u', v0, uE, uRc, y, y + CH, null);
      kabe(k, 'u', v1, uE, uRc, y, y + CH, null);
      if (c.nishi !== false) {
        var holes = [], wa = 0, wb = 0, two = D.length > 1;
        D.forEach(function (d) { holes.push([d[0], d[1], y, y + DOOR]); });
        if (two && c.koshi !== false) { wa = D[0][1] + 0.25; wb = D[1][0] - 0.25; holes.push([wa, wb, y + 1.0, y + DOOR]); }
        holes.push([a + 0.4, b - 0.4, y + 2.2, y + 2.75]);
        kabe(k, 'v', uRc, v0, v1, y, y + CH, holes, { koshi: 0.0 });
        D.forEach(function (d) { waku(k, 'v', 9.2, d[0], d[1], y, y + DOOR, 0.2, { c: '#c9a77c' }); });
        if (two && c.koshi !== false) { waku(k, 'v', 9.2, wa, wb, y + 1.0, y + DOOR, 0.2, { c: '#c9a77c', shita: true, sen: [wa + (wb - wa) / 3, wa + (wb - wa) * 2 / 3] }); garasu(k, 'v', 9.2, wa, wb, y + 1.0, y + DOOR); }
        var n3 = Math.max(1, Math.round((b - a - 0.8) / 1.9)), sen2 = []; for (i = 1; i < n3; i++) sen2.push(a + 0.4 + (b - a - 0.8) * i / n3);
        waku(k, 'v', 9.2, a + 0.4, b - 0.4, y + 2.2, y + 2.75, 0.2, { c: '#c9a77c', shita: true, sen: sen2 });
        garasu(k, 'v', 9.2, a + 0.4, b - 0.4, y + 2.2, y + 2.75);
        D.forEach(function (d) {
          var toMid = (d[0] + d[1]) / 2 < midv, p0 = toMid ? d[1] + 0.02 : d[0] - 1.1, p1 = toMid ? d[1] + 1.1 : d[0] - 0.02;
          bx(k, 9.07, 9.11, p0, p1, y + 0.01, y + DOOR - 0.02, { t: { s: 'g_to', e: 'g_to', w: 'g_to' }, fit: true, c: '#ffffff', sita: 0.05 });
        });
      }
      var rows = Math.max(1, Math.round((b - a) / 2.6)), us = (c.us || [3.0, 5.4, 7.8]);
      for (i = 0; i < rows; i++) us.forEach(function (u) { keikou(k, u, a + (b - a) * (i + 0.5) / rows, y + CH, 1.2, c.light, 'v'); });
      c.win.forEach(function (q) {
        var w0 = q[0], w1 = q[1], s = (w1 - w0) / Math.max(1, Math.round((w1 - w0) / 1.9));
        for (var aa = w0 + 0.06; aa < w1 - 0.2; aa += s) { hiF(k, 2.9, 5.3, aa + 0.5, aa + s + 0.75, y + 0.005, '#c48c52', J.asa); hiF(k, 1.5, 2.3, aa + 0.15, aa + s + 0.12, y + 0.005, '#8a7a60', J.hiru); }
      });
      if (c.nishi !== false) hiF(k, 8.0, 9.1, b - 1.6, b - 0.5, y + 0.005, '#9a5a30', J.yuugata);
      if (c.board) {
        var ku0 = c.board.u0, ku1 = ku0 + (c.board.w || 3.6), ky0 = y + 0.85, ky1 = y + 2.05;
        ita(k, (ku0 + ku1) / 2, v0 + 0.03, ky0, ku1 - ku0, ky1 - ky0, 'n', { t: c.board.t, c: '#ffffff' });
        waku(k, 'u', v0 + 0.035, ku0, ku1, ky0, ky1, 0.05, { c: '#b9c0c3', w: 0.04, shita: true });
        bx(k, ku0, ku1, v0, v0 + 0.13, ky0 - 0.06, ky0 - 0.03, { c: '#b9c0c3', sita: 0.1 });
        [0.4, 0.6, 3.0].forEach(function (u, ii) { bx(k, ku0 + u, ku0 + u + 0.07, v0 + 0.05, v0 + 0.065, ky0 - 0.03, ky0 - 0.015, { c: ['#fbfaf4', '#f6c94a', '#e8796e'][ii] }); });
        bx(k, ku0 + 0.2, ku1 - 0.2, v0, v0 + 0.22, ky1 + 0.22, ky1 + 0.3, { c: '#e6e8e8', sita: 0 });
      }
      bx(k, c.spU || 8.2, (c.spU || 8.2) + 0.35, v0, v0 + 0.14, y + 2.45, y + 2.75, { c: '#e9e7e0', sita: 0.05 });
      bx(k, 2.7, 3.6, v1 - 0.18, v1, y + 2.35, y + 2.65, { c: '#f2f2ee', sita: 0.05 });
      return { y: y, v0: v0, v1: v1, midv: midv };
    }
    function maruisu(y, u, v, iro) {
      k.tsutsu(px(u), y + 0.42, pz(v), 0.16, 0.035, { c: iro || '#c99a62', n: 7, sita: 0.08 });
      [[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]].forEach(function (q) { bx(k, u + q[0] - 0.015, u + q[0] + 0.015, v + q[1] - 0.015, v + q[1] + 0.015, y, y + 0.42, { c: '#8a6a44', sita: 0, nashi: 'tb' }); });
      bx(k, u - 0.11, u + 0.11, v - 0.105, v - 0.095, y + 0.16, y + 0.18, { c: '#8a6a44', sita: 0 });
    }
    function kakuisu(y, u, v, iro) {
      bx(k, u - 0.15, u + 0.15, v - 0.15, v + 0.15, y + 0.42, y + 0.45, { c: iro || '#e6d2a6', sita: 0.08 });
      [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]].forEach(function (q) { bx(k, u + q[0] - 0.012, u + q[0] + 0.012, v + q[1] - 0.012, v + q[1] + 0.012, y, y + 0.42, { c: '#9aa2a6', sita: 0, nashi: 'tb' }); });
    }
    function tana(y, u0, u1, v0, v1, h, o) {
      o = o || {};
      var fr = { n: 'k', s: 'f', e: 'r', w: 'l' }[o.mae || 's'];
      var t = {}; t[fr] = o.t || 'g_koshi'; t.t = 'g_koshi'; t.s = 'g_koshi';
      bx(k, u0, u1, v0, v1, y, y + h, o.t ? { t: t, fit: fr, c: o.c || '#ffffff', sita: 0.08, kage: 0.2 } : { c: o.c || '#e9dfca', sita: 0.08, kage: 0.2 });
      bx(k, u0 - 0.02, u1 + 0.02, v0 - 0.02, v1 + 0.02, y + h, y + h + 0.03, { c: o.top || '#d6bf96', sita: 0 });
    }
    function fudaMado(u, v, y, iro) { bx(k, u - 0.04, u + 0.04, v - 0.04, v + 0.04, y, y + 0.08, { c: iro }); }
    H.heya2 = heya; H.tana2 = tana;
    var prev = k.bit;
    k.bit = B.kyou2;
    (function () {
      var ek = H.akariKaku(k, sw('kyou2')), a = ZK.a, b = ZK.b, D = L.doors({ v: [a, b] });
      var r = heya({ y: F2, a: a, b: b, doors: D, win: [[a + 0.3, b - 0.3]], cur: '#f2e6c2', light: 'kyou2', floor: 'g_yuka_ki', board: { u0: 3.2, t: 'g_kokuban_zukou', w: 3.6 }, spU: 8.3 });
      var y = r.y, v0 = r.v0, v1 = r.v1;
      ZK.cu.forEach(function (u, i) { ZK.cv.forEach(function (v, j) {
        bx(k, u - 0.9, u + 0.9, v - 0.45, v + 0.45, y + 0.7, y + 0.76, { c: '#d8b783', t: 'g_tsukue', ts: 0.8, sita: 0.1, kage: 0.25 });
        [[-0.84, -0.39], [0.84, -0.39], [-0.84, 0.39], [0.84, 0.39]].forEach(function (q) { bx(k, u + q[0] - 0.04, u + q[0] + 0.04, v + q[1] - 0.04, v + q[1] + 0.04, y, y + 0.7, { c: '#b08a5a', sita: 0, nashi: 'tb' }); });
        bx(k, u - 0.85, u + 0.85, v - 0.4, v + 0.4, y + 0.14, y + 0.17, { c: '#c9a674', sita: 0.05 });
        bx(k, u + 0.62, u + 0.82, v - 0.47, v - 0.33, y + 0.6, y + 0.82, { c: '#5f6a72', sita: 0.05 });
        [[-0.5, -0.72], [0.5, -0.72], [-0.5, 0.72], [0.5, 0.72]].forEach(function (q, ii) { maruisu(y, u + q[0] + (R() - 0.5) * 0.08, v + q[1] + (R() - 0.5) * 0.06); });
        var m = (i * 3 + j) % 4;
        if (m === 0) { bx(k, u - 0.5, u - 0.05, v - 0.2, v + 0.05, y + 0.76, y + 0.78, { c: '#e2c48e' }); bx(k, u - 0.42, u + 0.0, v + 0.1, v + 0.25, y + 0.76, y + 0.79, { c: '#d6b47c' }); }
        else if (m === 1) { bx(k, u + 0.1, u + 0.42, v - 0.12, v + 0.12, y + 0.76, y + 0.77, { c: '#fbfaf2' }); [['#e36a5c', 0.15], ['#f0b532', 0.24], ['#4f8fc6', 0.33]].forEach(function (q) { k.tsutsu(px(u + q[1]), y + 0.77, pz(v + 0.05), 0.025, 0.006, { c: q[0], n: 6, sita: 0 }); }); }
        else if (m === 2) { k.tama(px(u - 0.2), y + 0.8, pz(v), 0.09, 0.05, 0.08, { c: '#b7a58a', n: 7 }); }
      }); });
      bx(k, 2.0, 6.6, v1 - 0.58, v1, y, y + 0.78, { c: '#e9e7e0', sita: 0.12, kage: 0.2 });
      bx(k, 1.98, 6.62, v1 - 0.6, v1, y + 0.78, y + 0.86, { c: '#cdd3d5', sita: 0 });
      bx(k, 2.1, 6.5, v1 - 0.5, v1 - 0.08, y + 0.855, y + 0.87, { c: '#98a2a6', sita: 0 });
      [2.6, 3.5, 4.4, 5.3, 6.1].forEach(function (u) { bx(k, u - 0.02, u + 0.02, v1 - 0.12, v1 - 0.04, y + 0.86, y + 1.08, { c: '#c7ccce' }); bx(k, u - 0.02, u + 0.02, v1 - 0.24, v1 - 0.04, y + 1.06, y + 1.09, { c: '#c7ccce' }); });
      [2.3, 3.9, 5.7].forEach(function (u, i) { bx(k, u, u + 0.14, v1 - 0.16, v1 - 0.06, y + 0.87, y + 0.92, { c: ['#f2d24a', '#e36a5c', '#4f8fc6'][i] }); });
      ita(k, 4.3, v1 - 0.03, y + 1.25, 2.6, 1.3, 's', { t: 'g_kougu' });
      tana(y, 6.8, 8.2, v1 - 0.5, v1, 1.6, { c: '#d8c49c' });
      [0.35, 0.75, 1.15].forEach(function (h, i) { bx(k, 6.85, 8.15, v1 - 0.46, v1 - 0.04, y + h, y + h + 0.06, { c: ['#e2c48e', '#cfa86e', '#e8d0a0'][i], sita: 0.05 }); });
      var dU0 = uE + 0.05, dU1 = 2.15, dV0 = 38.15, dV1 = 40.45;
      bx(k, dU0, dU1, dV0, dV1, y, y + 0.04, { c: '#7f878c' });
      for (var dh = 0; dh < 10; dh++) { var yy = y + 0.15 + dh * 0.13; bx(k, dU0 + 0.02, dU1 - 0.02, dV0 + 0.05, dV1 - 0.05, yy, yy + 0.015, { c: '#8d969a', sita: 0 }); if (dh % 2 === 0 && dh < 8) bx(k, dU0 + 0.08, dU1 - 0.06, dV0 + 0.15 + (dh % 3) * 0.1, dV1 - 0.3, yy + 0.016, yy + 0.02, { c: ['#fbfaf2', '#f6e7c8', '#e9f2fb'][dh % 3], sita: 0 }); }
      [dU0, dU1 - 0.02].forEach(function (u) { [dV0 + 0.02, dV1 - 0.04].forEach(function (v) { bx(k, u, u + 0.02, v - 0.01, v + 0.01, y, y + 1.5, { c: '#7f878c' }); }); });
      bx(k, uE, 1.9, a + 0.6, a + 4.6, y, y + 0.8, { c: '#e9dfca', sita: 0.1 });
      bx(k, uE - 0.02, 1.95, a + 0.55, a + 4.65, y + 0.8, y + 0.83, { c: '#dcc094', sita: 0 });
      for (var p = 0; p < 6; p++) { var vv = a + 1.0 + p * 0.72; if (p % 3 === 2) bx(k, 1.55, 1.8, vv - 0.12, vv + 0.12, y + 0.83, y + 0.98 + (p % 2) * 0.06, { c: ['#c9945a', '#b8844c'][p % 2] }); else k.tama(px(1.68), y + 0.9, pz(vv), 0.09, 0.08 + (p % 2) * 0.03, 0.09, { c: ['#e36a5c', '#4f8fc6', '#f0b532', '#6aa860', '#9a6fc0', '#f08a5a'][p % 6], n: 7 }); }
      bx(k, 6.5, 7.9, v0 + 0.5, v0 + 1.1, y, y + 0.78, { c: '#c9a674', sita: 0.1, kage: 0.22 });
      bx(k, 6.9, 7.5, v0 + 0.6, v0 + 1.0, y + 0.78, y + 0.86, { c: '#4f7f9a', sita: 0.05 }); bx(k, 7.15, 7.22, v0 + 0.62, v0 + 0.72, y + 0.86, y + 1.18, { c: '#4f7f9a' }); bx(k, 7.05, 7.35, v0 + 0.62, v0 + 0.88, y + 1.18, y + 1.22, { c: '#4f7f9a' });
      ita(k, 2.2, v0 + 0.03, y + 1.1, 1.3, 0.5, 'n', { t: 'g_zukou', uv: [[0, 0], [0.5, 0], [0.5, 1], [0, 1]] });
      ita(k, 7.7, v0 + 0.03, y + 1.25, 1.2, 0.5, 'n', { t: 'g_zukou', uv: [[0.5, 0], [1, 0], [1, 1], [0.5, 1]] });
      if (H.SAI) H.SAI.zukou(k, y, ZK.cu, ZK.cv);
      ek();
    })();
    (function () {
      var ek = H.akariKaku(k, sw('kyou2')), a = OG.a, b = OG.b, D = L.doors({ v: [a, b] });
      var r = heya({ y: F2, a: a, b: b, doors: D, win: [[a + 0.3, b - 0.3]], cur: '#b4646a', half: true, light: 'kyou2', floor: 'g_yuka_ki', board: { u0: 4.4, t: 'g_kokuban_gosen', w: 3.6 }, spU: 8.4 });
      var y = r.y, v0 = r.v0, v1 = r.v1;
      ita(k, 5.3, v1 - 0.025, y + 2.15, 7.6, 0.8, 's', { t: 'g_yuukou', ts: 0.5 });
      ita(k, uRc - 0.02, (a + b) / 2, y + 2.78, b - a - 0.3, 0.2, 'e', { t: 'g_yuukou', ts: 0.5 });
      var pu = 2.65, pv = a + 2.2;
      bx(k, pu - 0.72, pu + 0.72, pv - 0.95, pv + 0.45, y + 0.62, y + 0.92, { c: '#1d2026', sita: 0.06, kage: 0.3 });
      k.tsutsu(px(pu), y + 0.62, pz(pv + 0.45), 0.72, 0.3, { c: '#1d2026', n: 12, sita: 0.06 });
      bx(k, pu - 0.72, pu + 0.72, pv - 1.12, pv - 0.95, y + 0.62, y + 0.84, { c: '#1d2026', sita: 0.06 });
      bx(k, pu - 0.66, pu + 0.66, pv - 1.1, pv - 0.96, y + 0.84, y + 0.86, { c: '#f4f1e8', sita: 0 });
      for (var kb = 0; kb < 22; kb++) if (kb % 7 !== 2 && kb % 7 !== 6) bx(k, pu - 0.62 + kb * 0.058, pu - 0.6 + kb * 0.058, pv - 1.02, pv - 0.96, y + 0.86, y + 0.875, { c: '#1d2026', sita: 0 });
      k.box(px(pu), y + 1.15, pz(pv + 0.1), 1.36, 0.02, 1.3, { c: '#23262c', sita: 0.05, rx: -0.5 });
      bx(k, pu - 0.01, pu + 0.01, pv + 0.25, pv + 0.27, y + 0.92, y + 1.42, { c: '#3a3d44' });
      [[-0.62, -1.0], [0.62, -1.0], [0, 0.8]].forEach(function (q) { bx(k, pu + q[0] - 0.05, pu + q[0] + 0.05, pv + q[1] - 0.05, pv + q[1] + 0.05, y, y + 0.62, { c: '#1d2026', sita: 0, nashi: 'tb' }); });
      bx(k, pu - 0.35, pu + 0.35, pv - 1.62, pv - 1.32, y + 0.44, y + 0.5, { c: '#1d2026', sita: 0.06 });
      [[-0.3, -1.6], [0.3, -1.6], [-0.3, -1.34], [0.3, -1.34]].forEach(function (q) { bx(k, pu + q[0] - 0.02, pu + q[0] + 0.02, pv + q[1] - 0.02, pv + q[1] + 0.02, y, y + 0.44, { c: '#1d2026', sita: 0 }); });
      bx(k, pu - 0.35, pu + 0.35, pv - 1.6, pv - 1.34, y + 0.5, y + 0.52, { c: '#7a2e36', sita: 0 });
      var cc = 5.8, rr0 = 2.4;
      for (var row = 0; row < 3; row++) for (var c2 = 0; c2 < 7; c2++) {
        var an = (c2 - 3) * 0.17, rad = rr0 + row * 0.95, u = cc + Math.sin(an) * rad * 0.62, v = v0 + 0.2 + Math.cos(an) * rad;
        if (u < 3.3 && row < 1) continue;
        if (v > v1 - 2.0) continue;
        H.isu(k, y, px(u), pz(v), -1, an, '#5a7aa8');
      }
      [[0, 0.15, 1.65], [1, 0.3, 1.1], [2, 0.45, 0.55]].forEach(function (q) { bx(k, uE + 0.05, 7.4, v1 - q[2], v1, y, y + q[1], { c: ['#c9a674', '#bf9a68', '#b48f5e'][q[0]], t: 'g_yuka_ki', ts: 0.8, sita: 0.1, kage: 0.25 }); });
      bx(k, uE, 1.95, a + 2.8, b - 1.8, y, y + 0.8, { c: '#e9dfca', sita: 0.1 });
      bx(k, uE - 0.02, 2.0, a + 2.75, b - 1.75, y + 0.8, y + 0.83, { c: '#dcc094', sita: 0 });
      for (var hb = 0; hb < 8; hb++) bx(k, 1.55, 1.9, a + 2.95 + hb * 0.42, a + 3.3 + hb * 0.42, y + 0.83, y + 0.93, { c: ['#4f8fc6', '#e36a5c', '#6aa860', '#f0b532'][hb % 4], sita: 0.05 });
      var xu = 8.75, xv = a + 3.2;
      bx(k, xu - 0.25, xu + 0.25, xv - 0.6, xv + 0.6, y + 0.62, y + 0.66, { c: '#6a4a32', sita: 0.05 });
      for (var kk = 0; kk < 12; kk++) bx(k, xu - 0.22 + (kk % 2) * 0.02, xu + 0.22 - (kk % 2) * 0.02, xv - 0.55 + kk * 0.095, xv - 0.48 + kk * 0.095, y + 0.66, y + 0.69, { c: kk % 2 ? '#c98f5a' : '#b97d4a', sita: 0 });
      [[-0.2, -0.55], [0.2, -0.55], [-0.2, 0.55], [0.2, 0.55]].forEach(function (q) { bx(k, xu + q[0] - 0.02, xu + q[0] + 0.02, xv + q[1] - 0.02, xv + q[1] + 0.02, y, y + 0.62, { c: '#5a3a26', sita: 0 }); });
      [a + 4.8, a + 5.35].forEach(function (v, i) {
        [[-0.12, -0.12], [0.12, -0.12], [0, 0.14]].forEach(function (q) { bx(k, 8.75 + q[0] - 0.012, 8.75 + q[0] + 0.012, v + q[1] - 0.012, v + q[1] + 0.012, y, y + 0.58, { c: '#7f878c', sita: 0 }); });
        k.tsutsu(px(8.75), y + 0.58, pz(v), 0.2, 0.14, { c: i ? '#c0504a' : '#e9e2d2', n: 14, sita: 0.08 });
        k.tsutsu(px(8.75), y + 0.72, pz(v), 0.195, 0.006, { c: '#f4f0e6', n: 14, sita: 0 });
      });
      ita(k, 2.4, v0 + 0.03, y + 1.15, 1.2, 0.45, 'n', { t: 'g_onpu' });
      ita(k, uRc - 0.02, a + 5.6, y + 1.2, 1.1, 0.42, 'e', { t: 'g_onpu' });
      if (H.SAI) H.SAI.ongaku(k, y, a);
      ek();
    })();
    (function () {
      var ek = H.akariKaku(k, sw('kyou2')), a = KT.a, b = KT.b, D = L.doors({ v: [a, b] });
      var r = heya({ y: F2, a: a, b: b, doors: D, win: [[a + 0.3, b - 0.3]], cur: '#f2ecd2', light: 'kyou2', floor: 'g_yuka_tile', board: { u0: 3.5, t: 'g_kokuban_katei', w: 3.0 }, spU: 7.6 });
      var y = r.y, v0 = r.v0, v1 = r.v1;
      function chouridai(u, v, i) {
        bx(k, u - 0.82, u + 0.82, v - 0.52, v + 0.52, y, y + 0.8, { c: '#efe9da', sita: 0.12, kage: 0.25 });
        bx(k, u - 0.85, u + 0.85, v - 0.55, v + 0.55, y + 0.8, y + 0.84, { c: '#cfd5d7', sita: 0 });
        bx(k, u - 0.75, u - 0.2, v - 0.35, v + 0.35, y + 0.835, y + 0.842, { c: '#8f999d', sita: 0 });
        bx(k, u - 0.8, u - 0.76, v - 0.03, v + 0.03, y + 0.84, y + 1.08, { c: '#c7ccce' }); bx(k, u - 0.8, u - 0.6, v - 0.03, v + 0.03, y + 1.06, y + 1.09, { c: '#c7ccce' });
        [[0.25, -0.22], [0.6, -0.22], [0.42, 0.24]].forEach(function (q, ii) { if (ii < 2) { k.tsutsu(px(u + q[0]), y + 0.84, pz(v + q[1]), 0.12, 0.01, { c: '#2f3338', n: 8, sita: 0 }); k.tsutsu(px(u + q[0]), y + 0.85, pz(v + q[1]), 0.07, 0.008, { c: '#5a5f64', n: 6, sita: 0 }); } });
        bx(k, u + 0.1, u + 0.8, v + 0.5, v + 0.53, y + 0.55, y + 0.7, { c: '#3a3f44', sita: 0 });
        [-0.6, -0.1, 0.4].forEach(function (d) { bx(k, u + d - 0.18, u + d + 0.18, v - 0.53, v - 0.51, y + 0.1, y + 0.7, { c: '#e2dccb', sita: 0 }); });
        [[-0.55, -0.85], [0.55, -0.85], [-0.55, 0.85], [0.55, 0.85]].forEach(function (q) { kakuisu(y, u + q[0] + (R() - 0.5) * 0.06, v + q[1] + (R() - 0.5) * 0.06); });
        if (i % 3 === 0) { k.tsutsu(px(u + 0.6), y + 0.86, pz(v - 0.22), 0.11, 0.12, { c: '#d9dcdc', n: 10 }); bx(k, u + 0.68, u + 0.86, v - 0.25, v - 0.19, y + 0.95, y + 0.97, { c: '#3a3f44' }); }
        if (i % 3 === 1) bx(k, u + 0.05, u + 0.4, v + 0.05, v + 0.3, y + 0.84, y + 0.86, { c: '#e8c88e' });
      }
      var ii = 0; KT.cu.forEach(function (u) { KT.cv.forEach(function (v) { chouridai(u, v, ii++); }); });
      bx(k, 3.2, 6.8, v0 + 0.55, v0 + 1.2, y, y + 0.85, { c: '#efe9da', sita: 0.12, kage: 0.25 });
      bx(k, 3.18, 6.82, v0 + 0.53, v0 + 1.22, y + 0.85, y + 0.89, { c: '#cfd5d7', sita: 0 });
      k.box(px(5.0), y + 2.2, pz(v0 + 0.5), 2.2, 0.6, 0.03, { c: '#cfe3ea', mat: 'tr', a: 0.6, rx: 0.6 });
      bx(k, 1.5, 4.6, v1 - 0.5, v1, y, y + 0.85, { c: '#e2dccb', sita: 0.1, kage: 0.22 });
      bx(k, 1.5, 4.6, v1 - 0.4, v1, y + 0.85, y + 1.85, { c: '#e4f1f6', mat: 'tr', a: 0.3 });
      bx(k, 1.48, 4.62, v1 - 0.42, v1, y + 1.85, y + 1.9, { c: '#d6bf96' });
      for (var sh = 0; sh < 2; sh++) { bx(k, 1.55, 4.55, v1 - 0.36, v1 - 0.04, y + 1.2 + sh * 0.33, y + 1.22 + sh * 0.33, { c: '#d9c08e', sita: 0 }); for (var d = 0; d < 8; d++) k.tsutsu(px(1.75 + d * 0.36), y + 1.22 + sh * 0.33, pz(v1 - 0.2), 0.1, 0.04 + sh * 0.06, { c: ['#fbfaf4', '#f2e6c2', '#d6e8f0'][d % 3], n: 10, sita: 0 }); }
      bx(k, 4.8, 5.55, v1 - 0.65, v1, y, y + 1.8, { c: '#f2f2ee', sita: 0.1, kage: 0.25 }); bx(k, 4.82, 5.53, v1 - 0.66, v1 - 0.64, y + 1.15, y + 1.17, { c: '#c9cccc' });
      bx(k, 5.75, 8.9, v1 - 0.5, v1, y, y + 0.85, { c: '#e2dccb', sita: 0.1, kage: 0.22 }); bx(k, 5.73, 8.92, v1 - 0.52, v1, y + 0.85, y + 0.88, { c: '#cfd5d7', sita: 0 });
      bx(k, 5.9, 6.5, v1 - 0.42, v1 - 0.05, y + 0.88, y + 1.2, { c: '#f2f2ee', sita: 0.05 }); bx(k, 5.95, 6.3, v1 - 0.43, v1 - 0.42, y + 0.95, y + 1.15, { c: '#2b2f36' });
      [6.8, 7.45, 8.1].forEach(function (u, i) { bx(k, u, u + 0.5, v1 - 0.4, v1 - 0.08, y + 0.88, y + 1.18, { c: ['#e6f0f4', '#f4e6ec', '#eef2e2'][i], sita: 0.05 }); });
      ita(k, 7.6, v0 + 0.03, y + 1.15, 1.2, 0.8, 'n', { t: 'g_eiyou' });
      ita(k, H.SAI ? 4.7 : 2.4, v1 - 0.03, y + 1.95, 1.2, 0.8, 's', { t: 'g_eiyou' });
      if (H.SAI) H.SAI.kateika(k, y, KT.cu, KT.cv);
      ek();
    })();
    (function () {
      var ek = H.akariKaku(k, sw('kyou2')), a = RK.a, b = RK.b;
      var r = heya({ y: F2, a: a, b: b, doors: [], nishi: false, win: [[a + 0.3, b - 0.3]], cur: '#9aa6b8', half: true, light: 'kyou2', floor: 'g_yuka_tile', board: { u0: 3.4, t: 'g_kokuban_rika', w: 3.6 }, spU: 8.0 });
      var y = r.y, v0 = r.v0, v1 = r.v1;
      kabe(k, 'v', 9.2, v0, v1, y, y + CH, [[58.9, 60.0, y, y + DOOR]], { koshi: 0.0 });
      waku(k, 'v', 9.2, 58.9, 60.0, y, y + DOOR, 0.12, { c: '#c9a77c' });
      bx(k, 9.07, 9.11, 60.02, 61.1, y + 0.01, y + DOOR - 0.02, { t: { s: 'g_to', e: 'g_to', w: 'g_to' }, fit: true, c: '#ffffff', sita: 0.05 });
      RK.cu.forEach(function (u, i) { RK.cv.forEach(function (v, j) {
        bx(k, u - 0.82, u + 0.82, v - 0.58, v + 0.58, y, y + 0.76, { c: '#d9d2c2', sita: 0.12, kage: 0.25 });
        bx(k, u - 0.85, u + 0.85, v - 0.6, v + 0.6, y + 0.76, y + 0.8, { c: '#2b2f33', sita: 0 });
        bx(k, u - 0.25, u + 0.25, v - 0.52, v - 0.2, y + 0.795, y + 0.802, { c: '#5f676c', sita: 0 });
        bx(k, u - 0.02, u + 0.02, v - 0.15, v - 0.1, y + 0.8, y + 1.05, { c: '#c7ccce' }); bx(k, u - 0.02, u + 0.02, v - 0.3, v - 0.1, y + 1.03, y + 1.06, { c: '#c7ccce' });
        [-0.5, 0.5].forEach(function (d) { bx(k, u + d - 0.03, u + d + 0.03, v + 0.02, v + 0.08, y + 0.8, y + 0.88, { c: '#e0b23a' }); });
        [-0.6, -0.2, 0.2, 0.6].forEach(function (d) { bx(k, u + d - 0.17, u + d + 0.17, v + 0.57, v + 0.59, y + 0.1, y + 0.68, { c: '#cfc7b4', sita: 0 }); });
        [[-0.5, -0.9], [0.5, -0.9], [-0.5, 0.9], [0.5, 0.9]].forEach(function (q) { maruisu(y, u + q[0] + (R() - 0.5) * 0.08, v + q[1] + (R() - 0.5) * 0.06, '#7a8a96'); });
        if ((i + j) % 3 === 0) { k.tsutsu(px(u + 0.35), y + 0.8, pz(v + 0.25), 0.04, 0.12, { c: '#d8eef2', mat: 'tr', a: 0.5, n: 8 }); bx(k, u + 0.05, u + 0.6, v + 0.15, v + 0.4, y + 0.8, y + 0.82, { c: '#fbfaf2' }); }
        if ((i + j) % 3 === 1) { bx(k, u - 0.55, u - 0.15, v + 0.2, v + 0.24, y + 0.8, y + 1.25, { c: '#8d969a' }); bx(k, u - 0.55, u - 0.2, v + 0.18, v + 0.26, y + 1.22, y + 1.25, { c: '#8d969a' }); k.tama(px(u - 0.25), y + 0.98, pz(v + 0.22), 0.035, 0.035, 0.035, { c: '#e0b23a', n: 6 }); }
      }); });
      bx(k, 3.0, 7.0, v0 + 0.55, v0 + 1.25, y, y + 0.85, { c: '#d9d2c2', sita: 0.12, kage: 0.25 });
      bx(k, 2.98, 7.02, v0 + 0.53, v0 + 1.27, y + 0.85, y + 0.89, { c: '#2b2f33', sita: 0 });
      bx(k, 6.2, 6.7, v0 + 0.7, v0 + 1.1, y + 0.885, y + 0.892, { c: '#5f676c', sita: 0 });
      tana(y, 1.6, 5.2, v1 - 0.5, v1, 1.85, { t: 'g_hyouhon', mae: 's' });
      tana(y, 5.4, 8.9, v1 - 0.5, v1, 1.85, { t: 'g_hyouhon', mae: 's' });
      ita(k, 2.3, v0 + 0.03, y + 1.15, 1.2, 0.8, 'n', { t: 'g_seiza' });
      ita(k, uE + 0.02, b - 0.15, y + 2.0, 0.01, 0.01, 'w', { c: '#ffffff' });
      bx(k, uE, 1.95, a + 1.6, b - 1.0, y, y + 0.8, { c: '#e9dfca', sita: 0.1 });
      bx(k, uE - 0.02, 2.0, a + 1.55, b - 0.95, y + 0.8, y + 0.83, { c: '#dcc094', sita: 0 });
      [a + 2.0, a + 3.0, a + 6.6].forEach(function (v, i) { H.hana(k, y + 0.83, 1.7, v, 0.2 + i * 0.05, i === 1 ? '#f2b24a' : null); });
      for (var mk = 0; mk < 4; mk++) bx(k, 1.55, 1.85, a + 4.0 + mk * 0.5, a + 4.35 + mk * 0.5, y + 0.83, y + 1.1, { c: '#e6dcc4', sita: 0.05 });
      if (H.SAI) H.SAI.rika(k, y, RK.cu, RK.cv);
      ek();
    })();
    function tsukueRetsu(Ry, a, us, vs) {
      return function (k2, y) {
        vs.forEach(function (vv) { us.forEach(function (uu) {
          var ry = (Ry() - 0.5) * 0.08, v = a + vv + (Ry() - 0.5) * 0.07, u = uu + (Ry() - 0.5) * 0.05, m = Ry();
          H.tsukue(k2, y, u, v, ry, { mono: m, kaban: Ry() < 0.3 });
          H.isu(k2, y, px(u + (Ry() - 0.5) * 0.08), pz(v + 0.34 + Ry() * 0.17), -1, (Ry() - 0.5) * 0.4, '#d6b98a');
        }); });
      };
    }
    if (H.kyoushitsu) {
      H.kyoushitsu({
        a: 16, b: 24, y: F3, bit: B.kyou, sw: 'kyou', curC: '#dfe9f2', ku0: 3.7, board: 'g_kokuban_5', clockU: 5.5, tokei: false, spU: 8.2, jikanU: 7.75, jikanC: '#eaf3ff',
        cur: [[-0.05, 0.6], [3.2, 0.5], [6.55, 0.6]],
        shelf: function (k2, y, a, b) {
          [a + 1.2, a + 2.8, a + 4.4].forEach(function (v) {
            k2.tsutsu(px(1.7), y + 0.83, pz(v), 0.14, 0.24, { r2: 0.16, c: '#4f7fa8', n: 10 });
            for (var s = 0; s < 6; s++) k2.tsutsu(px(1.7 + (s % 3 - 1) * 0.05), y + 1.07, pz(v + (s < 3 ? -0.04 : 0.04)), 0.006, 0.3 + (s % 2) * 0.06, { c: '#6fae4e', n: 4, sita: 0 });
          });
          bx(k2, 1.6, 1.8, a + 5.6, a + 6.4, y + 0.83, y + 0.9, { c: '#f4efe2' });
        },
        maeKazari: function (k2, y, v0) {
          bx(k2, 2.0, 2.13, v0 + 0.5, v0 + 1.75, y + 0.55, y + 1.3, { c: '#a9b88c', sita: 0.05 }); bx(k2, 2.13, 2.145, v0 + 0.55, v0 + 1.7, y + 0.6, y + 1.25, { c: '#a9b88c', sita: 0 });
          if (H.SAI) {
            H.SAI.nunoKaba(k2, { jiku: 'u', f: 2.145, sg: 1, s0: v0 + 0.5, s1: v0 + 1.75, yb: y + 0.55, yt: y + 1.3, c: '#a9b88c', seed: 51 });
          }
          bx(k2, 2.04, 2.1, v0 + 1.09, v0 + 1.16, y + 0.08, y + 0.55, { c: '#7f878c' }); bx(k2, 1.95, 2.45, v0 + 0.8, v0 + 1.45, y, y + 0.08, { c: '#7f878c' });
          bx(k2, 4.2, 5.3, v0 + 0.8, v0 + 1.4, y, y + 0.95, { t: { t: 'g_yuka_ki', s: 'g_koshi' }, c: '#ffffff', sita: 0.12, kage: 0.25 });
          bx(k2, 4.4, 4.8, v0 + 0.95, v0 + 1.25, y + 0.95, y + 0.99, { c: '#4f8fc6' });
          ita(k2, 8.55, v0 + 0.03, y + 1.05, 0.6, 1.0, 'n', { t: 'g_keiji3', c: '#ffffff', fit: true, uv: [[0.3, 0], [0.6, 0], [0.6, 1], [0.3, 1]] });
        },
        ushiro: function (k2, y, v1) {
          if (H.SAI) H.SAI.randoseruTana(k2, 1.95, 8.45, v1 - 0.445, v1, y);
          else {
            bx(k2, 1.95, 8.45, v1 - 0.445, v1, y, y + 1.0, { t: { f: 'g_locker', s: 'g_koshi', t: 'g_koshi' }, fit: 'f', c: '#eef4ff', sita: 0.08 });
            bx(k2, 1.93, 8.47, v1 - 0.475, v1, y + 1.0, y + 1.03, { c: '#d6bf96', sita: 0 });
          }
          ita(k2, 3.0, v1 - 0.03, y + 1.3, 1.9, 0.95, 's', { t: 'g_kokuban_ushiro' });
          ita(k2, 5.6, v1 - 0.03, y + 1.32, 2.4, 0.45, 's', { t: 'g_shuji', uv: [[0.5, 0.1], [1.0, 0.1], [1.0, 0.9], [0.5, 0.9]], c: '#fff4e6' });
          ita(k2, 5.7, v1 - 0.03, y + 2.4, 3.4, 0.43, 's', { t: 'g_mokuhyou_5' });
          bx(k2, 8.5, 9.1, v1 - 0.45, v1, y, y + 1.0, { t: { f: 'g_juuden', s: 'shiro' }, fit: 'f', c: '#ffffff', sita: 0.1 });
          bx(k2, 1.47, 1.98, v1 - 0.55, v1, y, y + 1.8, { c: '#b9c4c9', sita: 0.12 });
        },
        tsukue: function (k2, y, a, b) { tsukueRetsu(N.rand(1305), a, [2.6, 3.85, 5.1, 6.35, 7.6], [2.5, 3.55, 4.6, 5.65, 6.7])(k2, y); }
      });
      H.kyoushitsu({
        a: 33, b: 41, y: F3, bit: B.kyou, sw: 'kyou', curC: '#f2e2e8', ku0: 3.4, board: 'g_kokuban_6', clockU: 8.4, tokei: false, spU: 2.6, jikanU: 2.6, jikanC: '#fff0f4',
        cur: [[-0.05, 0.95], [6.4, 0.95]],
        shelf: function (k2, y, a, b) {
          [a + 1.0, a + 2.1, a + 5.8].forEach(function (v, ii) { H.hana(k2, y + 0.83, 1.68, v, 0.2 + ii * 0.04, ii === 2 ? '#e6708a' : null); });
          for (var s = 0; s < 6; s++) bx(k2, 1.55, 1.85, a + 3.0 + s * 0.3, a + 3.24 + s * 0.3, y + 0.83, y + 1.08 + (s % 3) * 0.03, { c: ['#4f8fc6', '#c0506a', '#6aa860', '#f0b532', '#9a6fc0', '#e08a5a'][s], sita: 0.05 });
        },
        maeKazari: function (k2, y, v0) {
          bx(k2, 4.0, 5.1, v0 + 0.8, v0 + 1.4, y, y + 0.95, { t: { t: 'g_yuka_ki', s: 'g_koshi' }, c: '#ffffff', sita: 0.12, kage: 0.25 });
          bx(k2, 4.2, 4.6, v0 + 0.95, v0 + 1.25, y + 0.95, y + 0.99, { c: '#c0506a' });
          bx(k2, 7.6, 8.5, v0 + 0.1, v0 + 0.85, y + 0.68, y + 0.72, { c: '#cfd3d3', sita: 0 }); bx(k2, 7.65, 7.95, v0 + 0.15, v0 + 0.8, y, y + 0.68, { c: '#c4c9ca', sita: 0.12, kage: 0.22 });
          bx(k2, 7.65, 8.35, v0 + 1.0, v0 + 1.3, y + 0.55, y + 1.3, { c: '#3d4b73', sita: 0.05 });
          if (H.SAI) bx(k2, 7.62, 8.38, v0 + 0.97, v0 + 1.33, y + 0.5, y + 0.66, { c: '#3d4b73', sita: 0.05 });
        },
        ushiro: function (k2, y, v1) {
          if (H.SAI) H.SAI.randoseruTana(k2, 1.95, 8.45, v1 - 0.445, v1, y);
          else {
            bx(k2, 1.95, 8.45, v1 - 0.445, v1, y, y + 1.0, { t: { f: 'g_locker', s: 'g_koshi', t: 'g_koshi' }, fit: 'f', c: '#fff0f4', sita: 0.08 });
            bx(k2, 1.93, 8.47, v1 - 0.475, v1, y + 1.0, y + 1.03, { c: '#d6bf96', sita: 0 });
          }
          ita(k2, 5.0, v1 - 0.03, y + 1.25, 4.7, 0.5, 's', { t: 'g_zukou' });
          ita(k2, 3.0, v1 - 0.03, y + 1.9, 1.6, 0.4, 's', { t: 'g_dayori', uv: [[0, 0.3], [1, 0.3], [1, 0.75], [0, 0.75]] });
          ita(k2, 6.4, v1 - 0.03, y + 2.4, 3.6, 0.45, 's', { t: 'g_mokuhyou_6' });
          bx(k2, 8.5, 9.1, v1 - 0.45, v1, y, y + 1.0, { t: { f: 'g_juuden', s: 'shiro' }, fit: 'f', c: '#ffffff', sita: 0.1 });
          bx(k2, 1.47, 1.98, v1 - 0.55, v1, y, y + 1.8, { c: '#b9c4c9', sita: 0.12 });
        },
        tsukue: function (k2, y, a, b) { tsukueRetsu(N.rand(1306), a, [2.6, 3.85, 5.1, 6.35, 7.6], [2.5, 3.55, 4.6, 5.65, 6.7])(k2, y); }
      });
    }
    k.bit = prev;
    H.camList.push(
      ['zukou_mae', '図工室: 戸から 作業台と 流し', 2, [8.4, 33.9, 1.4], [3.0, 39.5, 0.9], { tate: 62, yoko: 54 }, 'ryou'],
      ['ongaku_ushiro', '音楽室: ひな壇から ピアノと 黒板', 2, [7.2, 48.2, 1.75], [3.5, 41.5, 1.1], { tate: 62, yoko: 54 }, 'ryou'],
      ['kateika_mae', '家庭科室: 先生の台から 調理台', 2, [5.0, 50.4, 1.5], [4.5, 56.5, 0.8], { tate: 62, yoko: 54 }, 'ryou'],
      ['rika_iriguchi', '理科室: 戸から 実験台', 2, [8.6, 59.5, 1.45], [2.5, 63.5, 0.85], { tate: 62, yoko: 54 }, 'ryou'],
      ['kyoushitsu_5nen', '5年1組: うしろから 黒板', 3, [6.9, 23.2, 1.3], [4.9, 16.0, 1.3], { tate: 62, yoko: 54 }, 'ryou'],
      ['kyoushitsu_6nen', '6年1組: 窓ぎわから 戸のほう', 3, [2.2, 39.8, 1.3], [8.0, 34.5, 1.1], { tate: 62, yoko: 54 }, 'ryou']
    );
  }
})();
