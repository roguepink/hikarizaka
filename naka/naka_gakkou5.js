(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka;
  var PREV_G3 = N.gakkou3, PREV_ATARI = N.gakkouAtari, PREV_MOYOU = N.gakkouMoyouExtra;
  var MOJI = N.GAKKOU_MOJI;
  MOJI.tosho = {
    ndc: ['0 しらべる本', '1 考える', '2 れきし・ちり', '3 社会', '4 自然・科学', '5 ぎじゅつ・工作', '6 しごと・産業', '7 げいじゅつ・スポーツ', '8 ことば', '9 物語・文学', 'えほん', 'しんぶん'],
    shinchaku: 'あたらしく 入った 本',
    kisetsu: 'はるの おすすめ本',
    kisetsu_xmas: 'ふゆの おはなし',
    shiraberu: 'しらべる コーナー',
    shirabekata: ['しらべかた', '① ぎもんを もつ', '② 本や タブレットで しらべる', '③ まとめる', '④ つたえる'],
    yakusoku: ['図書室の やくそく', '・しずかに 読もう', '・本は たいせつに', '・もとの 場所に もどそう', '・かりたら 2週間で かえそう'],
    kashidashi: 'かしだし・へんきゃく',
    henkyaku: 'かえす本'
  };
  var ATARI = [];
  function at(u0, u1, v0, v1, h, f) { ATARI.push([Math.min(u0, u1), Math.max(u0, u1), Math.min(v0, v1), Math.max(v0, v1), h, f]); }
  at(7.4, 8.9, 41.08, 41.45, 2.3, 3);
  at(8.72, 9.125, 47.2, 49.3, 1.3, 3);
  at(8.75, 9.125, 49.5, 50.4, 1.3, 3);
  at(8.68, 9.125, 45.5, 46.6, 0.95, 3);
  at(7.55, 8.15, 44.3, 44.85, 0.9, 3);
  at(7.25, 8.9, 56.55, 56.925, 1.2, 3);
  N.gakkouAtari = function (L, AT) {
    if (PREV_ATARI) PREV_ATARI(L, AT);
    ATARI.forEach(function (q) {
      var y = L.F(q[5]);
      AT.kabe(L.X((q[0] + q[1]) / 2), L.Z((q[2] + q[3]) / 2), 0, q[1] - q[0], q[3] - q[2], y - 0.1, y + q[4]);
    });
  };
  var HYOUSHI = [
    ['#f6d36a', '#e36a5c', 'hoshi'], ['#a9d1ee', '#3f6f9e', 'sakana'], ['#bfe0a2', '#4f8f5a', 'ki'], ['#f6b0a8', '#c0506a', 'hana'],
    ['#d9c2ee', '#6a4a9a', 'tsuki'], ['#fbe6c4', '#d97a3a', 'neko'], ['#cfe8e4', '#2f7a6a', 'yama'], ['#f3d2e6', '#a04a80', 'hana'],
    ['#e2ecd6', '#5a8a3a', 'roketto'], ['#fff1b8', '#c9902a', 'hoshi'], ['#d6e4f6', '#2f4a6a', 'fune'], ['#f6c9b0', '#b05a3a', 'ki']
  ];
  function hyoushi(g, x, y, w, h, q, E) {
    E.fill(g, q[0], x, y, w, h);
    g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x, y, Math.max(2, w * 0.06), h);
    g.fillStyle = q[1]; var cx = x + w / 2, cy = y + h * 0.58, r = Math.min(w, h) * 0.22;
    g.beginPath();
    if (q[2] === 'hoshi') { for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } }
    else if (q[2] === 'sakana') { g.ellipse(cx, cy, r * 1.2, r * 0.6, 0, 0, 7); g.moveTo(cx + r, cy); g.lineTo(cx + r * 1.7, cy - r * 0.5); g.lineTo(cx + r * 1.7, cy + r * 0.5); }
    else if (q[2] === 'ki') { g.moveTo(cx, cy - r * 1.3); g.lineTo(cx + r, cy + r * 0.5); g.lineTo(cx - r, cy + r * 0.5); }
    else if (q[2] === 'hana') { for (var j = 0; j < 5; j++) { var b = j * Math.PI * 2 / 5; g.moveTo(cx, cy); g.arc(cx + Math.cos(b) * r * 0.6, cy + Math.sin(b) * r * 0.6, r * 0.45, 0, 7); } }
    else if (q[2] === 'tsuki') { g.arc(cx, cy, r, 0.6, 5.7); g.arc(cx + r * 0.5, cy, r * 0.8, 5.2, 1.1, true); }
    else if (q[2] === 'neko') { g.arc(cx, cy, r * 0.8, 0, 7); g.moveTo(cx - r * 0.75, cy - r * 0.3); g.lineTo(cx - r * 0.5, cy - r * 1.2); g.lineTo(cx - r * 0.1, cy - r * 0.7); g.moveTo(cx + r * 0.75, cy - r * 0.3); g.lineTo(cx + r * 0.5, cy - r * 1.2); g.lineTo(cx + r * 0.1, cy - r * 0.7); }
    else if (q[2] === 'yama') { g.moveTo(cx - r * 1.5, cy + r * 0.7); g.lineTo(cx - r * 0.3, cy - r); g.lineTo(cx + r * 0.4, cy); g.lineTo(cx + r * 0.9, cy - r * 0.5); g.lineTo(cx + r * 1.5, cy + r * 0.7); }
    else if (q[2] === 'roketto') { g.ellipse(cx, cy, r * 0.4, r * 1.1, 0, 0, 7); g.moveTo(cx - r * 0.4, cy + r * 0.5); g.lineTo(cx - r * 0.8, cy + r); g.lineTo(cx - r * 0.3, cy + r * 0.9); }
    else if (q[2] === 'fune') { g.moveTo(cx - r * 1.2, cy); g.lineTo(cx + r * 1.2, cy); g.lineTo(cx + r * 0.8, cy + r * 0.6); g.lineTo(cx - r * 0.8, cy + r * 0.6); g.moveTo(cx, cy); g.lineTo(cx, cy - r * 1.3); g.lineTo(cx + r * 0.8, cy - r * 0.2); }
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(x + w * 0.16, y + h * 0.1, w * 0.68, h * 0.08);
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x + w * 0.3, y + h * 0.22, w * 0.4, h * 0.035);
  }
  N.gakkouMoyouExtra = function (add, fnt, E) {
    if (PREV_MOYOU) PREV_MOYOU(add, fnt, E);
    var T = MOJI.tosho, R = N.rand(1214);
    add('g_ndc', 512, 144, function (g, w, h) {
      T.ndc.forEach(function (s, i) {
        var x = (i % 4) * 128, y = ((i / 4) | 0) * 48, c = ['#e36a5c', '#f0b532', '#6aa860', '#4f8fc6', '#8a5aa0', '#d97a3a', '#3f9e9a', '#c0506a', '#5f7fb8', '#b07a3a', '#e98fb0', '#7d868b'][i];
        E.fill(g, '#fbfaf4', x, y, 128, 48); E.fill(g, c, x, y, 128, 7); E.fill(g, c, x, y + 41, 128, 7);
        g.font = fnt(s.length > 7 ? 15 : 19, 800); g.fillStyle = '#3a3a3a'; g.textAlign = 'center'; g.fillText(s, x + 64, y + 31, 120);
      });
    }, 1, true);
    add('g_jiten', 128, 256, function (g, w, h) {
      E.fill(g, '#8a6a4a', 0, 0, w, h);
      for (var r = 0; r < 2; r++) {
        var y0 = r * h / 2, base = y0 + h / 2 - 8, x = 3;
        g.fillStyle = '#6a4e36'; g.fillRect(0, base, w, 8);
        if (r === 0) {
          for (var i = 0; i < 14; i++) {
            var bw = 9, bh = 96; g.fillStyle = i < 12 ? '#2f3f6a' : '#7a2f3a'; g.fillRect(x, base - bh, bw - 1.5, bh);
            g.fillStyle = '#d9b54a'; g.fillRect(x + 2, base - bh + 10, bw - 5, 3); g.fillRect(x + 2, base - 18, bw - 5, 3);
            g.font = fnt(7, 800); g.textAlign = 'center'; g.fillText(String((i % 12) + 1), x + bw / 2 - 1, base - bh + 28); x += bw;
          }
        } else {
          var C = ['#3f9e9a', '#e0b23c', '#c94f45', '#4f8f5a', '#3f6f9e', '#d97a3a', '#8a5aa0', '#e98fb0'];
          while (x < w - 10) { var bw2 = 9 + R() * 3, bh2 = 104 - R() * 10; g.fillStyle = C[(R() * C.length) | 0]; g.fillRect(x, base - bh2, bw2 - 1.5, bh2); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(x + 1.5, base - bh2 + 12, bw2 - 4, 9); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 1.5, base - 22, bw2 - 4, 4); x += bw2; }
        }
      }
    }, [0.45, 0.7]);
    add('g_hyoushi', 256, 240, function (g, w, h) {
      for (var i = 0; i < 8; i++) hyoushi(g, (i % 4) * 64 + 2, ((i / 4) | 0) * 80 + 2, 60, 76, HYOUSHI[[3, 7, 2, 9, 0, 1, 4, 8][i]], E);
      [['#2f6a4a', '#f6f2e6', 'ki'], ['#c0453c', '#fbe6a0', 'hoshi'], ['#2f4a6a', '#f6f2e6', 'tsuki'], ['#f6f2e6', '#2f7a4a', 'ki']].forEach(function (q, i) { hyoushi(g, i * 64 + 2, 162, 60, 76, q, E); });
    }, 1, true);
    function fuda(name, text, bg, fg, deco) {
      add(name, 192, 48, function (g, w, h) {
        E.fill(g, bg, 0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 3; g.strokeRect(2, 2, w - 4, h - 4);
        if (deco) deco(g, w, h);
        g.font = fnt(21, 800); g.fillStyle = fg; g.textAlign = 'center'; g.fillText(text, deco ? w / 2 + 8 : w / 2, 32, deco ? w - 50 : w - 24);
      }, 1, true);
    }
    fuda('g_shinchaku_fuda', T.shinchaku, '#fff4d6', '#b0602a', function (g, w, h) { E.maru(g, 12, 24, 5, '#f0b532'); E.maru(g, w - 12, 24, 5, '#f0b532'); });
    fuda('g_shiraberu_fuda', T.shiraberu, '#e6f0fa', '#2f5f8f', function (g, w, h) { g.strokeStyle = '#2f5f8f'; g.lineWidth = 3; g.beginPath(); g.arc(14, 21, 7, 0, 7); g.moveTo(19, 26); g.lineTo(25, 33); g.stroke(); });
    fuda('g_kashidashi', T.kashidashi, '#fbfaf4', '#5a6a3a');
    fuda('g_henkyaku', T.henkyaku, '#ffffff', '#2f5f8f');
    add('g_kisetsu', 256, 128, function (g, w, h) {
      var hh = 64;
      E.fill(g, '#fbf3e6', 0, 0, w, hh);
      for (var i = 0; i < 9; i++) { var x = 14 + i * 29, y = i % 2 ? 9 : hh - 9; for (var j = 0; j < 5; j++) { var a = j * Math.PI * 2 / 5; E.maru(g, x + Math.cos(a) * 4, y + Math.sin(a) * 4, 4, ['#f6b0c4', '#f8d36a', '#c6e2a8'][i % 3]); } E.maru(g, x, y, 2.5, '#fff8e0'); }
      g.font = fnt(25, 800); g.fillStyle = '#4f7a3a'; g.textAlign = 'center'; g.fillText(T.kisetsu, w / 2, hh / 2 + 9, w - 20);
      E.fill(g, '#2f5a48', 0, hh, w, hh);
      for (var k2 = 0; k2 < 18; k2++) E.maru(g, R() * w, hh + 7 + R() * (hh - 14), 1.2 + R() * 2, 'rgba(255,255,255,0.8)');
      g.fillStyle = '#c0453c'; g.fillRect(0, hh, w, 6); g.fillRect(0, h - 6, w, 6);
      g.font = fnt(25, 800); g.fillStyle = '#fbf3d6'; g.fillText(T.kisetsu_xmas, w / 2, hh + hh / 2 + 9, w - 20);
    }, 1, true);
    function poster(name, lines, bg, head, c) {
      add(name, 160, 200, function (g, w, h) {
        E.fill(g, bg, 0, 0, w, h); E.fill(g, head, 0, 0, w, 36);
        g.font = fnt(17, 800); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.fillText(lines[0], w / 2, 25, w - 10);
        g.textAlign = 'left'; g.font = fnt(12, 700); g.fillStyle = c;
        lines.slice(1).forEach(function (s, i) { g.fillText(s, 8, 64 + i * 33, w - 12); });
        E.maru(g, w - 24, h - 24, 12, 'rgba(240,180,50,0.5)');
      }, 1, true);
    }
    poster('g_shirabekata', T.shirabekata, '#f4f8fb', '#4f8fc6', '#2f3f5a');
    poster('g_yakusoku', T.yakusoku, '#fbf6ec', '#6aa860', '#3a4a2a');
    add('g_shinbun', 64, 96, function (g, w, h) {
      E.fill(g, '#efece2', 0, 0, w, h);
      g.fillStyle = 'rgba(40,40,40,0.75)'; g.fillRect(4, 4, 35, 9); g.fillStyle = 'rgba(180,60,50,0.7)'; g.fillRect(42, 4, 17, 9);
      g.fillStyle = 'rgba(120,140,160,0.55)'; g.fillRect(4, 17, 28, 22);
      g.fillStyle = 'rgba(60,60,60,0.35)';
      for (var y = 17; y < h - 4; y += 4) { if (y < 40) g.fillRect(35, y, 25, 1.5); else for (var c = 0; c < 4; c++) g.fillRect(4 + c * 14.5, y, 12, 1.5); }
      g.fillStyle = 'rgba(40,40,40,0.6)'; g.fillRect(4, 43, 55, 3);
    }, 1, true);
  };
  N.gakkou3 = function (H) {
    if (PREV_G3) PREV_G3(H);
    try { toshoshitsu(H); } catch (e) { console.warn('学校の第3段(図書室)', e); }
  };
  function toshoshitsu(H) {
    var px = H.px, pz = H.pz, bx = H.bx, ita = H.ita, k = H.kK, y = H.F3, R = N.rand(1214);
    var SP = HZ.hinshitsu && HZ.hinshitsu.namae === 'sp';
    function uvCell(i, nx, ny) { var c = i % nx, r = (i / nx) | 0, u0 = c / nx, u1 = (c + 1) / nx, v1 = 1 - r / ny, v0 = 1 - (r + 1) / ny; return [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; }
    function ndc(i, u, v, yy, dir, w) {
      w = w || 0.62; var hh = w * 48 / 128 * 1.0;
      if (dir === 'n') { bx(k, u - w / 2 - 0.01, u + w / 2 + 0.01, v - 0.012, v, yy, yy + hh + 0.02, { c: '#d8cdb8', sita: 0.05 }); ita(k, u, v + 0.002, yy + 0.01, w, hh, 'n', { t: 'g_ndc', uv: uvCell(i, 4, 3) }); }
      else if (dir === 's') { bx(k, u - w / 2 - 0.01, u + w / 2 + 0.01, v, v + 0.012, yy, yy + hh + 0.02, { c: '#d8cdb8', sita: 0.05 }); ita(k, u, v - 0.002, yy + 0.01, w, hh, 's', { t: 'g_ndc', uv: uvCell(i, 4, 3) }); }
      else if (dir === 'e') { bx(k, u - 0.012, u, v - w / 2 - 0.01, v + w / 2 + 0.01, yy, yy + hh + 0.02, { c: '#d8cdb8', sita: 0.05 }); ita(k, u - 0.014, v, yy + 0.01, w, hh, 'e', { t: 'g_ndc', uv: uvCell(i, 4, 3) }); }
      else if (dir === 'w') { bx(k, u, u + 0.012, v - w / 2 - 0.01, v + w / 2 + 0.01, yy, yy + hh + 0.02, { c: '#d8cdb8', sita: 0.05 }); ita(k, u + 0.014, v, yy + 0.01, w, hh, 'w', { t: 'g_ndc', uv: uvCell(i, 4, 3) }); }
    }
    function pot(u, v) {
      k.tsutsu(px(u), y + 0.74, pz(v), 0.09, 0.13, { c: '#c97a4a', r2: 0.11, n: 10 });
      k.tama(px(u), y + 0.97, pz(v), 0.15, 0.13, 0.15, { c: '#6aa860', n: 8 });
    }
    var SEKI = []; for (var sv = 47.8; sv < 56; sv += 1.35) SEKI.push(Math.round(sv * 100) / 100);
    SEKI.forEach(function (v, i) {
      if (i > 0) { var pv = v - 0.675; bx(k, 1.47, 1.9, pv - 0.012, pv + 0.012, y + 0.74, y + 1.0, { t: 'g_yuka_ki', ts: 0.6, c: '#c9a072', sita: 0.12 }); bx(k, 1.47, 1.9, pv - 0.016, pv + 0.016, y + 1.0, y + 1.018, { c: '#9a7650', sita: 0.05 }); }
      if (Math.abs(v - 54.55) < 0.05) { pot(1.72, v); return; }
      var suzu = Math.abs(v - 55.9) < 0.05, cu = suzu ? 2.37 : 2.33 + (R() - 0.5) * 0.06, cv = v + (R() - 0.5) * 0.08;
      isu(cu, cv, '#d6b98a');
    });
    bx(k, 1.62, 1.86, 55.78, 56.1, y + 0.74, y + 0.765, { c: '#e36a5c', sita: 0.1 });
    bx(k, 1.63, 1.85, 55.785, 56.09, y + 0.742, y + 0.762, { c: '#fbf6ea', sita: 0 });
    bx(k, 1.86, 1.87, 55.96, 55.98, y + 0.62, y + 0.765, { c: '#f0b532', sita: 0 });
    k.tsutsu(px(1.72), y + 0.74, pz(41.78), 0.11, 0.15, { c: '#c97a4a', r2: 0.13, n: 10 });
    k.tama(px(1.72), y + 1.0, pz(41.78), 0.17, 0.14, 0.17, { c: '#6aa860', n: 8 });
    k.tama(px(1.68), y + 1.12, pz(41.72), 0.1, 0.09, 0.1, { c: '#7fb86a', n: 6 });
    function isu(u, v, c) {
      bx(k, u - 0.18, u + 0.18, v - 0.18, v + 0.18, y + 0.42, y + 0.45, { c: c, sita: 0.1 });
      bx(k, u + 0.15, u + 0.18, v - 0.17, v + 0.17, y + 0.47, y + 0.78, { c: c, sita: 0.1 });
      bx(k, u + 0.155, u + 0.175, v - 0.15, v - 0.13, y + 0.45, y + 0.5, { c: '#8d969a' }); bx(k, u + 0.155, u + 0.175, v + 0.13, v + 0.15, y + 0.45, y + 0.5, { c: '#8d969a' });
      [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]].forEach(function (q) { bx(k, u + q[0] - 0.012, u + q[0] + 0.012, v + q[1] - 0.012, v + q[1] + 0.012, y, y + 0.42, { c: '#8d969a' }); });
      if (!SP) bx(k, u - 0.15, u + 0.15, v - 0.155, v - 0.145, y + 0.12, y + 0.14, { c: '#8d969a' });
    }
    bx(k, 7.4, 8.9, 41.08, 41.45, y, y + 2.3, { t: { k: 'g_jiten', s: 'g_koshi', t: 'g_koshi', f: 'g_koshi' }, ts: [0.45, 0.767], c: '#ffffff', sita: 0.1, kage: 0.2 });
    [[1, 2.7], [2, 4.0], [3, 5.3], [4, 6.6], [0, 8.15]].forEach(function (q) { ndc(q[0], q[1], 41.47, y + 2.31, 'n'); });
    [[9, 2.7], [9, 4.0], [8, 5.3], [7, 6.55]].forEach(function (q) { ndc(q[0], q[1], 56.53, y + 2.31, 's'); });
    bx(k, 8.7, 9.12, 50.55, 55.3, y, y + 2.3, { t: { r: 'g_hondana', s: 'g_koshi', t: 'g_koshi', f: 'g_koshi', k: 'g_koshi' }, ts: [0.9, 0.767], c: '#ffffff', sita: 0.1, kage: 0.2 });
    ndc(9, 8.68, 51.8, y + 2.31, 'e'); ndc(9, 8.68, 54.0, y + 2.31, 'e');
    function hikui(v0b, v1b, h, tx, ts) {
      bx(k, 3.6, 7.4, v0b, v1b, y, y + h, { t: { f: tx, k: tx, s: 'g_koshi', t: 'g_koshi' }, ts: ts, c: '#ffffff', sita: 0.1, kage: 0.2 });
      bx(k, 3.58, 7.42, v0b - 0.02, v1b + 0.02, y + h, y + h + 0.025, { c: '#c9a77c', sita: 0.08 });
    }
    hikui(48.6, 49.05, 1.2, 'g_hondana', [0.9, 0.6]);
    hikui(50.9, 51.35, 1.2, 'g_hondana', [0.9, 0.6]);
    hikui(53.2, 53.65, 0.9, 'g_ehon', [0.9, 0.45]);
    ndc(5, 7.42, 48.825, y + 0.95, 'w', 0.42); ndc(6, 7.42, 48.825, y + 0.75, 'w', 0.42);
    ndc(7, 7.42, 51.125, y + 0.95, 'w', 0.42); ndc(8, 7.42, 51.125, y + 0.75, 'w', 0.42);
    ndc(10, 7.42, 53.425, y + 0.65, 'w', 0.42);
    k.tsutsu(px(4.0), y + 1.225, pz(51.125), 0.05, 0.12, { c: '#8a6a4a', n: 8 });
    k.tama(px(4.0), y + 1.525, pz(51.125), 0.18, 0.18, 0.18, { t: 'g_chikyuugi', n: 12 });
    bx(k, 6.24, 6.96, 51.115, 51.135, y + 1.225, y + 1.625, { c: '#e9dcc0', sita: 0.08 });
    ita(k, 6.6, 51.11, y + 1.245, 0.7, 0.36, 's', { t: 'g_toshokan' }); ita(k, 6.6, 51.14, y + 1.245, 0.7, 0.36, 'n', { t: 'g_toshokan' });
    bx(k, 3.0, 6.4, 42.9, 43.35, y, y + 1.0, { t: { k: 'g_hondana', s: 'g_koshi', t: 'g_yuka_ki' }, ts: [0.9, 0.5], c: '#e8d6b4', sita: 0.1, kage: 0.2 });
    [0.08, 0.53].forEach(function (h, r) {
      bx(k, 3.02, 6.38, 42.84, 42.9, y + h, y + h + 0.04, { c: '#c9a77c', sita: 0.1 });
      for (var i = 0; i < 8; i++) ita(k, 3.22 + i * 0.42, 42.885, y + h + 0.04, 0.3, 0.37, 's', { t: 'g_hyoushi', uv: uvCell((r * 3 + i) % 8, 4, 3) });
    });
    bx(k, 8.17, 8.23, 43.86, 43.94, y + 1.0, y + 1.1, { c: '#c4c8ca' });
    bx(k, 7.95, 8.45, 43.86, 43.9, y + 1.08, y + 1.4, { c: '#d4d7d9', sita: 0.08 });
    ita(k, 8.2, 43.905, y + 1.1, 0.46, 0.28, 'n', { c: '#26313c' });
    bx(k, 7.98, 8.42, 43.96, 44.07, y + 1.0, y + 1.015, { c: '#e6e8e8', sita: 0.05 });
    bx(k, 7.62, 7.7, 43.95, 44.03, y + 1.0, y + 1.14, { c: '#3a3f45', sita: 0.05 });
    bx(k, 8.55, 8.9, 43.45, 43.75, y + 1.0, y + 1.22, { c: '#5f8fc0', sita: 0.12 });
    bx(k, 8.6, 8.85, 43.445, 43.455, y + 1.16, y + 1.19, { c: '#2a3440' });
    ita(k, 8.725, 43.44, y + 1.03, 0.3, 0.075, 's', { t: 'g_henkyaku' });
    ita(k, 8.22, 43.39, y + 0.62, 0.9, 0.225, 's', { t: 'g_kashidashi' });
    bx(k, 7.55, 7.75, 43.5, 43.7, y + 1.0, y + 1.02, { c: '#f0b532', sita: 0.05 });
    (function () {
      var u0 = 7.55, u1 = 8.15, v0 = 44.3, v1 = 44.85;
      [u0, u1 - 0.03].forEach(function (u) { bx(k, u, u + 0.03, v0, v1, y + 0.08, y + 0.9, { c: '#a68a62', sita: 0.1 }); });
      [0.1, 0.48].forEach(function (h) {
        bx(k, u0 + 0.03, u1 - 0.03, v0, v1, y + h, y + h + 0.025, { c: '#b89a70', sita: 0.1 });
        bx(k, u0 + 0.05, u1 - 0.05, v0 + 0.08, v1 - 0.08, y + h + 0.025, y + h + 0.3, { t: { l: 'g_hondana', r: 'g_hondana', s: 'g_koshi' }, ts: [0.9, 0.7], c: '#ffffff', sita: 0.1 });
      });
      if (!SP) [[u0 + 0.05, v0 + 0.05], [u1 - 0.05, v0 + 0.05], [u0 + 0.05, v1 - 0.05], [u1 - 0.05, v1 - 0.05]].forEach(function (q) { k.tsutsu(px(q[0]), y, pz(q[1]), 0.035, 0.08, { c: '#3a3f45', n: 6 }); });
    })();
    (function () {
      var u = 8.62, v = 44.62;
      k.tsutsu(px(u), y + 0.06, pz(v), 0.025, 0.36, { c: '#5a6066', n: 6 });
      [[0.22, 0], [-0.22, 0], [0, 0.22], [0, -0.22]].forEach(function (q) { bx(k, u + Math.min(0, q[0]), u + Math.max(0, q[0]) + 0.03, v + Math.min(0, q[1]), v + Math.max(0, q[1]) + 0.03, y + 0.03, y + 0.06, { c: '#4a5056' }); });
      bx(k, u - 0.21, u + 0.21, v - 0.2, v + 0.2, y + 0.42, y + 0.48, { c: '#4f6f8f', sita: 0.12 });
      bx(k, u - 0.2, u + 0.2, v + 0.19, v + 0.24, y + 0.52, y + 0.95, { c: '#4f6f8f', sita: 0.12 });
    })();
    [-0.6, 0, 0.6].forEach(function (du, i) { [-0.25, 0.25].forEach(function (dv, j) {
      var cu = 6.4 + du + (R() - 0.5) * 0.05, cv = 46.6 + dv + (R() - 0.5) * 0.03, cc = ['#c9d6e2', '#e3d3c0', '#c9e0cf'][i];
      bx(k, cu - 0.125, cu + 0.125, cv - 0.09, cv + 0.09, y + 0.7, y + 0.714, { c: cc, sita: 0.1 });
      bx(k, cu + 0.07, cu + 0.1, cv + 0.045, cv + 0.075, y + 0.714, y + 0.716, { c: '#9aa2a8', sita: 0 });
      if ((i + j) % 2 === 0) bx(k, cu - 0.1, cu + 0.1, cv + (dv > 0 ? 0.12 : -0.27), cv + (dv > 0 ? 0.27 : -0.12), y + 0.7, y + 0.703, { c: '#fbfaf4', sita: 0 });
    }); });
    bx(k, 6.25, 6.55, 46.5, 46.7, y + 0.7, y + 0.79, { c: '#f0b532', sita: 0.1 });
    [6.0, 6.8].forEach(function (u) { bx(k, u - 0.005, u + 0.005, 46.595, 46.605, y + 2.6, y + 3.0, { c: '#b9c0c3', sita: 0 }); });
    bx(k, 5.88, 6.92, 46.59, 46.61, y + 2.34, y + 2.6, { c: '#e6f0fa', sita: 0 });
    ita(k, 6.4, 46.588, y + 2.34, 1.04, 0.26, 's', { t: 'g_shiraberu_fuda' });
    ita(k, 6.4, 46.612, y + 2.34, 1.04, 0.26, 'n', { t: 'g_shiraberu_fuda' });
    bx(k, 8.68, 9.12, 45.5, 46.6, y, y + 0.95, { t: { r: 'g_juuden', s: 'shiro' }, fit: 'r', c: '#ffffff', sita: 0.1, kage: 0.2 });
    ita(k, 9.105, 45.0, y + 2.2, 0.56, 0.7, 'e', { t: 'g_shirabekata' });
    bx(k, 8.72, 9.12, 47.2, 49.3, y, y + 1.25, { t: { s: 'g_koshi', t: 'g_yuka_ki' }, c: '#e8d6b4', sita: 0.1, kage: 0.2 });
    [0.05, 0.45, 0.85].forEach(function (h, r) {
      for (var i = 0; i < 5; i++) {
        var v = 47.45 + i * 0.4 + (R() - 0.5) * 0.04;
        ita(k, 8.69, v, y + h + 0.05, 0.27, 0.33, 'e', { t: 'g_hyoushi', uv: uvCell((r * 5 + i) % 8, 4, 3) });
      }
    });
    [0.05, 0.45, 0.85].forEach(function (h) { bx(k, 8.62, 8.72, 47.22, 49.28, y + h, y + h + 0.05, { c: '#c9a77c', sita: 0.1 }); });
    if (!SP) [0.45, 0.85].forEach(function (h) { [47.75, 48.25, 48.75].forEach(function (v) { bx(k, 8.7, 8.72, v - 0.005, v + 0.005, y + h - 0.35, y + h, { c: '#c9a77c' }); }); });
    ita(k, 9.105, 48.25, y + 1.42, 1.5, 0.375, 'e', { t: 'g_shinchaku_fuda' });
    (function () {
      var v0 = 49.5, v1 = 50.4;
      [v0, v1 - 0.03].forEach(function (v) { bx(k, 8.75, 9.1, v, v + 0.03, y, y + 1.3, { c: '#a68a62', sita: 0.1 }); });
      [0.15, 1.22].forEach(function (h) { bx(k, 8.85, 8.89, v0 + 0.03, v1 - 0.03, y + h, y + h + 0.04, { c: '#a68a62', sita: 0.1 }); });
      [49.68, 49.95, 50.22].forEach(function (v, i) { ita(k, 8.84, v, y + 0.62 + i * 0.02, 0.27, 0.6, 'e', { t: 'g_shinbun', c: ['#ffffff', '#f6f3ea', '#fbfaf2'][i] }); });
      ndc(11, 8.92, 49.95, y + 1.31, 'w', 0.36);
    })();
    (function () {
      var u0 = 4, u1 = 5.4, v0 = 42.8, v1 = 43.4, yt = y + 1.025;
      bx(k, u0 + 0.05, u1 - 0.05, 42.92, 43.33, yt, yt + 0.005, { c: '#e9f1dc', sita: 0 });
      bx(k, 4.2, 5.2, v1 - 0.06, v1 - 0.04, yt, yt + 0.46, { c: '#c9a77c', sita: 0.1 });
      k.kawari('!xmas'); ita(k, 4.7, v1 - 0.065, yt + 0.06, 0.98, 0.245, 's', { t: 'g_kisetsu', uv: [[0, 0.5], [1, 0.5], [1, 1], [0, 1]] });
      k.kawari('xmas'); ita(k, 4.7, v1 - 0.065, yt + 0.06, 0.98, 0.245, 's', { t: 'g_kisetsu', uv: [[0, 0], [1, 0], [1, 0.5], [0, 0.5]] }); k.kawari();
      [4.22, 4.54, 4.86, 5.18].forEach(function (u, i) {
        var vv = 43.02 + (i % 2) * 0.06;
        bx(k, u - 0.1, u + 0.1, vv, vv + 0.06, yt, yt + 0.02, { c: '#c9a77c' });
        bx(k, u - 0.095, u + 0.095, vv + 0.04, vv + 0.06, yt + 0.02, yt + 0.25, { c: '#f6f2e6', sita: 0.1 });
        k.kawari('!xmas'); ita(k, u, vv + 0.038, yt + 0.02, 0.18, 0.23, 's', { t: 'g_hyoushi', uv: uvCell(i, 4, 3) });
        k.kawari('xmas'); ita(k, u, vv + 0.038, yt + 0.02, 0.18, 0.23, 's', { t: 'g_hyoushi', uv: uvCell(8 + i, 4, 3) }); k.kawari();
      });
      k.kawari('!xmas');
      [[4.1, 42.9], [5.3, 42.92], [4.12, 43.3], [5.3, 43.28]].forEach(function (q, i) {
        k.tama(px(q[0]), yt + 0.04, pz(q[1]), 0.05, 0.03, 0.05, { c: ['#f6b0c4', '#f8d36a', '#f6b0c4', '#c6e2a8'][i], n: 6 });
        k.tama(px(q[0]), yt + 0.06, pz(q[1]), 0.018, 0.015, 0.018, { c: '#fff8e0', n: 5 });
      });
      k.kawari('xmas');
      k.tsutsu(px(4.15), yt, pz(43.25), 0.12, 0.38, { c: '#2f6a4a', r2: 0, n: 8 });
      k.tama(px(4.15), yt + 0.4, pz(43.25), 0.03, 0.03, 0.03, { c: '#f0c040', n: 5, e: 0.4 });
      [[5.3, 42.95], [5.25, 43.25]].forEach(function (q) { bx(k, q[0] - 0.05, q[0] + 0.05, q[1] - 0.05, q[1] + 0.05, yt, yt + 0.004, { c: '#ffffff', sita: 0 }); });
      k.kawari();
    })();
    bx(k, 1.6, 1.93, 41.55, 47.35, y, y + 0.68, { t: { l: 'g_hondana', s: 'g_koshi', t: 'g_koshi' }, ts: [0.9, 0.7], c: '#ffffff', sita: 0.1 });
    [44.45].forEach(function (v) { bx(k, 1.6, 1.94, v - 0.015, v + 0.015, y, y + 0.68, { c: '#a68a62', sita: 0.1 }); });
    [[42.1, 43.3], [45.2, 46.6]].forEach(function (q) {
      bx(k, 1.55, 1.8, q[0], q[1], y + 0.74, y + 0.96, { t: { l: 'g_hondana', s: 'g_koshi', t: 'g_koshi' }, ts: [0.9, 0.44], c: '#ffffff', sita: 0.1 });
      [q[0] - 0.02, q[1] + 0.02].forEach(function (v) { bx(k, 1.55, 1.8, v - 0.01, v + 0.01, y + 0.74, y + 0.92, { c: '#7d868b', sita: 0.05 }); });
    });
    bx(k, 7.25, 8.9, 56.55, 56.925, y, y + 1.2, { t: { f: 'g_ehon', s: 'g_koshi', t: 'g_yuka_ki' }, ts: [0.9, 0.45], c: '#ffffff', sita: 0.1, kage: 0.2 });
    ndc(10, 8.07, 56.53, y + 1.21, 's', 0.5);
    ita(k, 3.35, 56.9, y + 2.36, 0.44, 0.55, 's', { t: 'g_yakusoku' });
    H.camList.push(
      ['tosho_iriguchi', '図書室: 南の戸から カウンターと 閲覧の机', 3, [8.6, 41.9, 1.45], [3.0, 52.0, 0.9], { tate: 62, yoko: 54 }, 'ryou'],
      ['tosho_suzu_yoko', '図書室: 鈴の1人席(窓ぎわの いちばん北の端)を 部屋から横に', 3, [4.9, 55.7, 1.2], [1.7, 55.85, 0.95], { tate: 56, yoko: 50 }, 'ryou']
    );
  }
})();
