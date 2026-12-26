(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka, MOTO = N.heya.eki;
  if (!MOTO || MOTO.kuwashii) return;
  var CH = 3.0, OF = 0.12, SV = 1.2, MU = 1.7, WU = 4.3;
  var BIT = { machiai: 1, kaisatsu: 2, toire: 4, ekiin: 16 };
  var SW = { ekiin: 3, toire: 4, hi: 5, gamen: 6 };
  function sw(n) { return 2 + SW[n]; }
  var KAGU = [
    [0.3, 3.75, 0.36, 0.9, 1.25], [0.36, 4.78, 0.46, 0.72, 0.85], [0.31, 8.25, 0.34, 0.62, 0.7], [0.36, 9.95, 0.42, 2.6, 0.45], [2.5, 11.62, 3.3, 0.42, 0.45], [4.29, 11.66, 0.26, 0.26, 0.7],
    [2.2, 9.6, 0.94, 0.94, 0.7], [3.5, 3.22, 1.02, 0.32, 1.0], [4.24, 3.6, 0.38, 1.06, 0.85], [4.28, 4.8, 0.34, 1.3, 0.95], [4.14, 6.1, 0.6, 0.75, 1.8],
    [4.9, 8.95, 0.26, 0.32, 1.1], [4.9, 10.4, 0.26, 0.32, 1.1], [4.95, 11.35, 0.34, 0.34, 1.0], [6.65, 7.5, 0.46, 0.56, 1.5], [6.68, 11.45, 0.28, 0.28, 0.8],
    [4.78, 4.8, 0.44, 1.6, 0.8], [6.6, 4.7, 0.56, 1.6, 0.8], [6.2, 4.7, 0.36, 0.36, 0.8], [5.05, 3.29, 0.96, 0.46, 1.8], [6.2, 3.25, 1.34, 0.36, 1.85], [4.66, 6.3, 0.22, 1.2, 1.8],
    [0.32, 2.5, 0.42, 0.72, 0.85], [1.5, 1.85, 0.3, 0.5, 1.0], [3.55, 2.7, 1.24, 0.46, 0.85]
  ];
  function sekkei(M) {
    if (!M || !M['差しかえ'] || !M['差しかえ'].kuwashii || M.kuwashiiZumi) return;
    M.kuwashiiZumi = true;
    var L = [];
    (M['部屋'] || []).forEach(function (r) {
      if (r.id === 'toire') {
        L.push({ id: 'toire_o', '名前': 'お手洗い(男)', '多角形': [[0, SV], [MU, SV], [MU, 3], [0, 3]], '床': 0, '速さ': '部屋' });
        L.push({ id: 'toire_a', '名前': 'お手洗い(女)', '多角形': [[MU, SV], [WU, SV], [WU, 3], [MU, 3]], '床': 0, '速さ': '部屋' });
        L.push({ id: 'toire_oku', '名前': '個室', '多角形': [[0, 0], [WU, 0], [WU, SV], [0, SV]], '床': 0, '入れない': true });
        L.push({ id: 'souko', '名前': '物置', '多角形': [[WU, 0], [7, 0], [7, 3], [WU, 3]], '床': 0, '入れない': true });
        return;
      }
      var q = {}; Object.keys(r).forEach(function (k) { q[k] = r[k]; });
      if (r.id === 'ekiinshitsu') q['入れない'] = false;
      L.push(q);
    });
    M['部屋'] = L;
    M['戸'] = (M['戸'] || []).map(function (d) {
      if (d.id !== 'toire_otoko' && d.id !== 'toire_onna' && d.id !== 'ekiin_to') return d;
      var q = {}; Object.keys(d).forEach(function (k) { q[k] = d[k]; }); q['閉'] = false; return q;
    });
    M['家具'] = (M['家具'] || []).concat(KAGU.map(function (q) { return { u: q[0], v: q[1], '幅': q[2], '奥行き': q[3], '高さ': q[4] }; }));
  }
  if (HZ.S && HZ.S.naka) sekkei(HZ.S.naka.eki_ekisha);
  var KON = '#24405a', KAMI = '#fbf8ef', SUMI = '#1d2a36', AKA = '#c0392b', AOM = '#2f8a8c';
  function moyou(A) {
    var E = N.e;
    function mi(name, w, h, f) { A.add(name, w, h, f, 1, true); }
    function fuda(name, w, h, bg, fg, t, px, t2, px2) { mi(name, w, h, function (g) { E.fill(g, bg, 0, 0, w, h); E.ji(g, t, w / 2, t2 ? h * 0.46 : h / 2 + px * 0.36, px, fg, { align: 'center', max: w - 12 }); if (t2) E.ji(g, t2, w / 2, h * 0.82, px2, fg, { align: 'center', w: 500, max: w - 12 }); }); }
    A.add('ek_ki', 256, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#b98d5f', koi: '#8a6440', ita: 3, yoko: true, seed: 71 }); }, [1.2, 0.5]);
    A.add('ek_rino', 128, 128, function (g, w, h) { E.fill(g, '#a9b3a6', 0, 0, w, h); E.fill(g, '#a0ab9f', 0, 0, w / 2, h / 2); E.fill(g, '#a0ab9f', w / 2, h / 2, w / 2, h / 2); E.tsubu(g, w, h, 500, '#7f8a80', 0.35, 2, 72); E.tsubu(g, w, h, 200, '#dfe6da', 0.4, 2, 73); }, 0.9);
    A.add('ek_tile', 128, 128, function (g, w, h) { E.tile(g, w, h, 4, 4, '#eef0ea', '#c4cbc8', 0.03, 74); }, 0.6);
    A.add('ek_ytile', 128, 128, function (g, w, h) { E.tile(g, w, h, 8, 8, '#9db0b6', '#d3d8d6', 0.1, 75); }, 0.48);
    A.add('ek_ten', 64, 64, function (g, w, h) { E.fill(g, '#e3b83a', 0, 0, w, h); for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) { E.maru(g, 6.4 + i * 12.8 + 1, 6.4 + j * 12.8 + 1.5, 4, '#b08a22'); E.maru(g, 6.4 + i * 12.8, 6.4 + j * 12.8, 3.6, '#f2cf5c'); } }, 0.3);
    A.add('ek_sen', 64, 64, function (g, w, h) { E.fill(g, '#e3b83a', 0, 0, w, h); for (var i = 0; i < 4; i++) { E.fill(g, '#b08a22', 5 + i * 16, 3, 9, 59); E.fill(g, '#f2cf5c', 4 + i * 16, 2, 8, 58); } }, 0.3);
    A.add('ek_zabu', 64, 64, function (g, w, h) { E.fill(g, '#f4f0ea', 0, 0, w, h); for (var i = 0; i < 8; i++) for (var j = 0; j < 8; j++) E.fill(g, (i + j) % 2 ? 'rgba(90,80,100,0.16)' : 'rgba(90,80,100,0.05)', i * 8, j * 8, 7, 7); E.fill(g, 'rgba(255,255,255,0.5)', 0, 14, w, 4); E.fill(g, 'rgba(255,255,255,0.5)', 0, 46, w, 4); }, 0.4);
    mi('ek_gamen', 320, 224, function (g, w, h) {
      E.fill(g, '#e9f4f6', 0, 0, w, h); E.fill(g, KON, 0, 0, w, 40); E.ji(g, 'きっぷを お選びください', w / 2, 27, 19, '#ffffff', { align: 'center' });
      [['190円', 'みなと町・うみの台'], ['230円', 'しおかぜ'], ['260円', 'みさき'], ['300円', 'あおば']].forEach(function (q, i) {
        var x = 12 + (i % 2) * 150, y = 52 + ((i / 2) | 0) * 62; g.fillStyle = '#ffffff'; E.kadomaru(g, x, y, 144, 54, 6); g.fill(); g.strokeStyle = AOM; g.lineWidth = 3; g.stroke();
        E.ji(g, q[0], x + 72, y + 27, 22, SUMI, { align: 'center' }); E.ji(g, q[1], x + 72, y + 45, 12, '#5a6a78', { align: 'center', w: 500 });
      });
      [['おとな', AOM], ['こども', '#e08a3a'], ['とりけし', AKA]].forEach(function (q, i) { g.fillStyle = q[1]; E.kadomaru(g, 12 + i * 100, 184, 92, 32, 6); g.fill(); E.ji(g, q[0], 58 + i * 100, 206, 16, '#ffffff', { align: 'center' }); });
    });
    mi('ek_ken_ji', 192, 40, function (g, w, h) { E.fill(g, '#e9ecec', 0, 0, w, h); E.ji(g, 'お札', 40, 27, 18, SUMI, { align: 'center' }); E.ji(g, '小銭', 104, 27, 18, SUMI, { align: 'center' }); E.ji(g, 'とりけし', 160, 26, 13, AKA, { align: 'center' }); });
    fuda('ek_ken_shita', 192, 32, '#e9ecec', SUMI, 'きっぷ・おつり', 18);
    mi('ek_rosen', 1024, 200, function (g, w, h) {
      E.fill(g, KAMI, 0, 0, w, h); E.fill(g, KON, 0, 0, w, 34); E.ji(g, '路 線 図   海ぞいを 走る 電車です', w / 2, 24, 20, '#ffffff', { align: 'center' });
      g.fillStyle = '#cfe6ee'; g.beginPath(); g.moveTo(0, h); for (var x = 0; x <= w; x += 16) g.lineTo(x, 164 + Math.sin(x / 34) * 5); g.lineTo(w, h); g.closePath(); g.fill();
      g.strokeStyle = AOM; g.lineWidth = 12; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
      var P = [[80, 118], [250, 100], [420, 112], [600, 96], [775, 110], [945, 100]]; P.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke();
      var st = ['みさき', 'みなと町', 'ひかり坂', 'うみの台', 'しおかぜ', 'あおば'], me = ['灯台と 岬の道', '港の朝市', 'いまいる駅', '海の見える丘', '砂浜と 風車', '山の入口'];
      P.forEach(function (p, i) { var k = i === 2; E.maru(g, p[0], p[1], k ? 20 : 14, AOM); E.maru(g, p[0], p[1], k ? 14 : 9, k ? AKA : '#ffffff'); E.ji(g, st[i], p[0], p[1] - 28, k ? 27 : 23, k ? AKA : SUMI, { align: 'center' }); E.ji(g, me[i], p[0], p[1] + 42, 16, '#4a5a68', { align: 'center', w: 500 }); });
      E.ji(g, '← 1番のりば', 14, 188, 16, KON, {}); E.ji(g, '2番のりば →', w - 14, 188, 16, KON, { align: 'right' });
    });
    mi('ek_hassha', 640, 104, function (g, w, h) { E.fill(g, '#2c3036', 0, 0, w, h); E.ji(g, '1番のりば', 18, 41, 26, '#8fd6a0', {}); E.ji(g, 'みなと町 ・ みさき 方面', 200, 41, 27, '#ffc46a', {}); E.ji(g, '2番のりば', 18, 86, 26, '#8fd6a0', {}); E.ji(g, 'うみの台 ・ あおば 方面', 200, 86, 27, '#ffc46a', {}); });
    fuda('ek_stamp_f', 256, 112, KAMI, KON, '記念スタンプ', 32, 'ひかり坂駅  ご自由に どうぞ', 16);
    mi('ek_stamp', 192, 128, function (g, w, h) {
      E.fill(g, '#fffdf6', 0, 0, w, h);
      [[52, 62, '#c0453a'], [144, 72, '#c98a84']].forEach(function (q, i) {
        g.strokeStyle = q[2]; g.lineWidth = 3; g.beginPath(); g.arc(q[0], q[1], 40, 0, 7); g.stroke(); g.lineWidth = 1.2; g.beginPath(); g.arc(q[0], q[1], 35, 0, 7); g.stroke();
        E.ji(g, 'ひかり坂駅', q[0], q[1] - 13, 12, q[2], { align: 'center' }); g.fillStyle = q[2]; g.fillRect(q[0] - 4, q[1] - 6, 8, 24); g.fillRect(q[0] - 6, q[1] - 10, 12, 5); g.fillRect(q[0] - 24, q[1] + 20, 48, 2.5); g.fillRect(q[0] - 16, q[1] + 25, 32, 2);
      });
    });
    fuda('ek_wasure', 256, 96, '#fff6dc', '#8a4a2a', 'お忘れもの', 34, 'お心あたりの方は 駅員室まで', 15);
    fuda('ek_bunko', 320, 56, '#8a6440', '#fff6e2', 'ひかり坂文庫   ご自由に お読みください', 17);
    fuda('ek_ekiin', 192, 64, KON, '#ffffff', '駅員室', 34);
    fuda('ek_poke', 160, 64, AOM, '#ffffff', 'ポケット時刻表', 19, 'お持ちください', 14);
    mi('ek_shouka2', 48, 144, function (g, w, h) { E.fill(g, AKA, 0, 0, w, h); ['消', '火', '器'].forEach(function (s, i) { E.ji(g, s, w / 2, 42 + i * 42, 34, '#ffffff', { align: 'center' }); }); });
    fuda('ek_tearai', 224, 72, '#eaf4f6', '#2f6f86', '手を あらいましょう', 22);
    mi('ek_gomi', 384, 128, function (g, w, h) { [['あきかん', '#3f7fbf'], ['紙くず', '#5fa05a'], ['ペットボトル', '#d08a3a']].forEach(function (q, i) { var x = i * 128; E.fill(g, '#dfe3e3', x, 0, 128, h); E.fill(g, q[1], x + 8, 74, 112, 42); E.ji(g, q[0], x + 64, 103, 22, '#ffffff', { align: 'center', max: 104 }); g.fillStyle = '#3a4048'; if (i === 1) { E.kadomaru(g, x + 20, 26, 88, 20, 6); g.fill(); } else { g.beginPath(); g.arc(x + 64, 38, 21, 0, 7); g.fill(); } }); });
    mi('ek_hon', 512, 256, function (g, w, h) {
      var R = N.rand(81), C = ['#b5584a', '#3f6f9f', '#d8ad4a', '#4f8f6a', '#7f6a9a', '#eee6d4', '#c8804a', '#3a566f', '#8aa8b8'], T = ['海のずかん', 'むかし話', '星と月', '港の歴史', '山の花', 'りょうり', 'えほん', '鳥のずかん', '旅の本', '詩集', '貝のずかん', '編みもの'], n = 0;
      for (var d = 0; d < 2; d++) { E.fill(g, '#6b4d33', 0, d * 128, w, 128); var x = 4; while (x < w - 24) { var bw = 15 + R() * 17, bh = 92 + R() * 28, c = C[(R() * C.length) | 0]; E.fill(g, c, x, d * 128 + 128 - bh, bw - 1.5, bh); E.fill(g, 'rgba(255,255,255,0.3)', x + 1, d * 128 + 128 - bh + 5, bw - 4, 2.5); if (bw > 21) E.teji(g, T[n++ % T.length], x + bw / 2 - 1, d * 128 + 128 - bh + 13, 14, c === '#eee6d4' || c === '#d8ad4a' ? '#4a3a2a' : '#ffffff', { font: 'maru', tate: true, kata: 0, yure: 0 }); x += bw; } }
    });
    mi('ek_keiji', 512, 344, function (g, w, h) {
      E.fill(g, '#b9905e', 0, 0, w, h); E.tsubu(g, w, h, 1500, '#8a6a40', 0.4, 2, 82);
      function kami(x, y, pw, ph, bg, ttl, L, fg, bar) {
        g.save(); g.translate(x + pw / 2, y + ph / 2); g.rotate(((x * 7 + y * 3) % 5 - 2) * 0.006); g.translate(-pw / 2, -ph / 2);
        E.fill(g, 'rgba(70,50,60,0.28)', 3, 4, pw, ph); E.fill(g, bg, 0, 0, pw, ph); if (bar) E.fill(g, bar, 0, 0, pw, 30);
        E.ji(g, ttl, pw / 2, 23, 17, bar ? '#ffffff' : fg, { align: 'center', max: pw - 10 }); L.forEach(function (s, i) { E.ji(g, s, pw / 2, 52 + i * 21, 14, '#3a4650', { align: 'center', w: 500, max: pw - 10 }); });
        E.maru(g, pw / 2, 4, 4.5, '#c0392b'); g.restore();
      }
      kami(14, 14, 156, 142, '#fffdf4', '浜辺の おそうじ', ['毎月 第2日曜の朝', '砂浜の入口に 集合', '軍手を お持ちください', '雨の日は お休み'], SUMI, '#3f7fbf');
      kami(184, 10, 150, 150, '#f6f0c8', '港の 朝市', ['とれたての魚と野菜', 'みなと町駅から', '歩いて すぐ', '売り切れ ごめん'], '#8a4a1a');
      kami(350, 16, 148, 138, '#fbe6de', '作品展', ['小学校の 図工室', '町の絵と', 'ねんどの どうぶつ', 'どなたでも どうぞ'], AKA);
      kami(14, 174, 146, 152, '#ffffff', '駅からの お願い', ['ホームでは', '黄色い線の 内がわで', 'お待ちください', '走ると あぶないです'], SUMI, AOM);
      kami(352, 172, 146, 156, '#e8f2ea', '自転車は 駐輪場へ', ['駅の前の道は', '点字ブロックが', 'あります', '物を 置かないでね'], '#2f6f4a');
      g.save(); g.translate(176, 176); E.fill(g, 'rgba(70,50,60,0.28)', 3, 4, 160, 150); E.fill(g, '#fffdf4', 0, 0, 160, 150); E.ji(g, 'ねこを さがしています', 80, 24, 15, AKA, { align: 'center' });
      E.fill(g, '#cfe0e6', 40, 34, 80, 66); g.fillStyle = '#d9a05a'; g.beginPath(); g.ellipse(80, 80, 25, 19, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(58, 70); g.lineTo(60, 48); g.lineTo(74, 62); g.moveTo(102, 70); g.lineTo(100, 48); g.lineTo(86, 62); g.fill(); E.maru(g, 71, 78, 2.6, '#3a3040'); E.maru(g, 89, 78, 2.6, '#3a3040'); E.fill(g, '#7a4a2a', 78, 85, 4, 3);
      E.ji(g, '茶トラ・名前は きなこ', 80, 119, 13, '#3a4650', { align: 'center', w: 500 }); E.ji(g, '見かけたら 駅員室へ', 80, 139, 13, '#3a4650', { align: 'center', w: 500 }); E.maru(g, 80, 4, 4.5, '#c0392b'); g.restore();
    });
    [['ek_noren_o', '#3a5f92', '男'], ['ek_noren_a', '#b5524e', '女']].forEach(function (q) { mi(q[0], 192, 96, function (g, w, h) { E.fill(g, q[1], 0, 0, w, h); for (var x = 0; x < w; x += 16) E.fill(g, 'rgba(255,255,255,0.06)', x, 0, 8, h); E.maru(g, w / 2, h / 2 + 2, 36, '#fbf4e6'); E.ji(g, q[2], w / 2, h / 2 + 21, 52, q[1], { align: 'center' }); }); });
    mi('ek_locker', 96, 256, function (g, w, h) { E.fill(g, '#a9b8b6', 0, 0, w, h); g.strokeStyle = '#8496a0'; g.lineWidth = 3; g.strokeRect(3, 3, w - 6, h - 6); for (var i = 0; i < 5; i++) E.fill(g, '#80918f', 26, 26 + i * 8, 44, 3); E.fill(g, '#80918f', 26, 226, 44, 3); E.fill(g, '#80918f', 26, 234, 44, 3); E.fill(g, KAMI, 30, 74, 36, 15); E.fill(g, '#5f6f74', 76, 118, 7, 26); });
    mi('ek_kippu_tana', 256, 192, function (g, w, h) {
      E.fill(g, '#6f4c30', 0, 0, w, h); var st = ['みさき', 'みなと町', 'うみの台', 'しおかぜ', 'あおば', '入場券'];
      for (var i = 0; i < 6; i++) for (var j = 0; j < 4; j++) { var x = 8 + i * 41, y = 8 + j * 46; E.fill(g, '#3f2c22', x, y, 35, 40); if (j === 0) { E.fill(g, KAMI, x + 1, y + 1, 33, 13); E.ji(g, st[i], x + 17.5, y + 11, 9, SUMI, { align: 'center', max: 31 }); } var n = 4 + ((i * 3 + j * 5) % 5); for (var k = 0; k < n; k++) E.fill(g, ['#e8d3b0', '#d8b9a6', '#c9d6c0'][(i + j) % 3], x + 4, y + 36 - k * 3.6 - (j ? 0 : -1), 27, 2.6); }
    });
    mi('ek_musen', 160, 96, function (g, w, h) { E.fill(g, '#3d4650', 0, 0, w, h); E.fill(g, '#8fd6a0', 12, 12, 78, 30); E.ji(g, '駅 1', 51, 34, 20, '#2a4a36', { align: 'center' }); for (var i = 0; i < 6; i++) E.fill(g, '#5a6670', 14 + i * 13, 56, 9, 26); E.maru(g, 124, 30, 16, '#6a7680'); E.maru(g, 124, 30, 11, '#525e68'); E.fill(g, '#e9ecec', 122, 18, 4, 10); E.maru(g, 112, 70, 7, '#c0453a'); E.maru(g, 136, 70, 7, '#d8ad4a'); });
    mi('ek_housou', 256, 160, function (g, w, h) { E.fill(g, '#d3d8d4', 0, 0, w, h); E.fill(g, KON, 0, 0, w, 28); E.ji(g, '構内放送', w / 2, 21, 18, '#ffffff', { align: 'center' }); ['1番', '2番', '待合', '全部'].forEach(function (s, i) { var x = 34 + i * 62; g.fillStyle = i === 3 ? AKA : '#fbf8ef'; E.kadomaru(g, x - 21, 44, 42, 30, 5); g.fill(); g.strokeStyle = '#7a868c'; g.lineWidth = 2; g.stroke(); E.ji(g, s, x, 65, 15, i === 3 ? '#ffffff' : SUMI, { align: 'center' }); E.fill(g, '#5a6670', x - 3, 86, 6, 58); g.fillStyle = '#3d4650'; g.fillRect(x - 11, 98 + (i * 13) % 28, 22, 11); }); });
    mi('ek_file', 512, 128, function (g, w, h) { var T = ['駅の日誌', '運行の記録', '忘れもの', '点検', '放送の文', 'そうじ当番', '切符', '電気', 'お客さまの声', '花だん'], C = ['#4a78a0', '#7a9a6a', '#c89a4a', '#b5645a', '#8a7aa0', '#5a9a9a']; E.fill(g, '#7a868a', 0, 0, w, h); for (var i = 0; i < 12; i++) { var x = 5 + i * 42; E.fill(g, C[i % 6], x, 12 + (i % 4 === 3 ? 6 : 0), 39, 116); E.fill(g, KAMI, x + 8, 26, 23, 76); E.teji(g, T[i % 10], x + 19.5, 29, 11.5, SUMI, { font: 'maru', tate: true, kata: 0, yure: 0 }); E.maru(g, x + 19.5, 114, 4.5, 'rgba(40,40,60,0.35)'); } });
    mi('ek_yotei', 256, 288, function (g, w, h) { E.fill(g, '#f8faf8', 0, 0, w, h); E.teji(g, 'きょうの しごと', w / 2, 30, 25, '#2f4f8a', { align: 'center' }); E.fill(g, '#9fb4c8', 18, 52, w - 36, 2); ['入口の 戸を あける', '券売機の 紙を たす', 'ホームの そうじ', '花の 水やり', '放送の 点検', '忘れものの 記録'].forEach(function (s, i) { g.strokeStyle = '#4a5a68'; g.lineWidth = 2; g.strokeRect(22, 68 + i * 35, 17, 17); if (i < 3) { g.strokeStyle = AKA; g.lineWidth = 3.5; g.beginPath(); g.moveTo(24, 76 + i * 35); g.lineTo(30, 83 + i * 35); g.lineTo(42, 66 + i * 35); g.stroke(); } E.teji(g, s, 52, 77 + i * 35, 19, '#3a4650', {}); }); });
    mi('ek_kagi', 160, 192, function (g, w, h) { E.fill(g, '#8a9a98', 0, 0, w, h); E.fill(g, '#dfe6e2', 10, 30, w - 20, h - 40); E.ji(g, 'か ぎ', w / 2, 22, 17, '#ffffff', { align: 'center' }); var C = ['#c0453a', '#3f7fbf', '#5fa05a', '#d8ad4a']; for (var i = 0; i < 12; i++) { var x = 32 + (i % 4) * 32, y = 48 + ((i / 4) | 0) * 46; E.maru(g, x, y, 3, '#5a6670'); if (i === 6 || i === 9) continue; g.strokeStyle = '#b08a3a'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y + 9, 5, 0, 7); g.moveTo(x, y + 14); g.lineTo(x, y + 28); g.lineTo(x + 5, y + 28); g.stroke(); E.fill(g, C[i % 4], x - 10, y + 10, 7, 13); } });
    mi('ek_seisan', 160, 480, function (g, w, h) { E.fill(g, '#dfe3e0', 0, 0, w, h); E.fill(g, '#d08a3a', 0, 0, w, 52); E.ji(g, 'のりこし', w / 2, 24, 20, '#ffffff', { align: 'center' }); E.ji(g, '精算機', w / 2, 46, 20, '#ffffff', { align: 'center' }); E.fill(g, '#3a4650', 18, 70, w - 36, 98); E.fill(g, '#bfe0e6', 24, 76, w - 48, 86); E.ji(g, 'きっぷを', w / 2, 114, 20, KON, { align: 'center' }); E.ji(g, '入れてください', w / 2, 140, 16, KON, { align: 'center' }); E.fill(g, '#c3caca', 18, 186, 58, 56); E.fill(g, '#3a4048', 28, 210, 38, 6); E.fill(g, '#c3caca', 86, 186, 56, 56); E.fill(g, '#3a4048', 110, 200, 6, 26); E.fill(g, '#3a4048', 36, 282, w - 72, 26); E.fill(g, '#cfd5d2', 10, 330, w - 20, 138); });
    mi('ek_kounai', 384, 256, function (g, w, h) {
      E.fill(g, KAMI, 0, 0, w, h); E.fill(g, KON, 0, 0, w, 32); E.ji(g, '駅の ごあんない', w / 2, 24, 20, '#ffffff', { align: 'center' });
      E.fill(g, '#cfd8dc', 20, 48, w - 40, 34); E.ji(g, '2番のりば  うみの台 方面', w / 2, 71, 16, SUMI, { align: 'center' }); E.fill(g, '#cfd8dc', 20, 116, w - 40, 34); E.ji(g, '1番のりば  みなと町 方面', w / 2, 139, 16, SUMI, { align: 'center' });
      g.strokeStyle = '#7a868c'; g.lineWidth = 2.5; [92, 104].forEach(function (y) { g.beginPath(); g.moveTo(12, y); g.lineTo(w - 12, y); g.stroke(); }); E.fill(g, '#e0a84a', 34, 44, 20, 110); E.ji(g, '橋', 44, 104, 15, SUMI, { align: 'center' });
      E.fill(g, '#f2e2c0', 120, 172, 170, 58); g.strokeStyle = '#9a8a6a'; g.strokeRect(120, 172, 170, 58); E.ji(g, 'お手洗い', 150, 206, 13, SUMI, { align: 'center' }); E.ji(g, '待合室', 212, 206, 15, SUMI, { align: 'center' }); E.ji(g, '改札', 268, 206, 15, SUMI, { align: 'center' }); E.maru(g, 268, 184, 6, AKA); E.ji(g, '現在地', 300, 189, 13, AKA, {}); E.ji(g, '駅前の広場', 206, 248, 14, '#5a6a78', { align: 'center' });
    });
    mi('ek_kagami', 128, 128, function (g, w, h) { var q = g.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#dcebf0'); q.addColorStop(0.45, '#b9cfd8'); q.addColorStop(0.55, '#c9dde4'); q.addColorStop(1, '#a9c0cc'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(20, h); g.lineTo(78, 0); g.lineTo(100, 0); g.lineTo(42, h); g.fill(); });
  }
  function kabe(k, x1, z1, x2, z2, t, holes, o) {
    var dx = x2 - x1, dz = z2 - z1, L = Math.sqrt(dx * dx + dz * dz), ry = Math.atan2(-dz, dx), ux = dx / L, uz = dz / L, cuts = [0, L], KY = o.ky || 1.0;
    holes.forEach(function (q) { cuts.push(q[0]); cuts.push(q[0] + q[1]); });
    cuts = cuts.filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
    for (var i = 0; i + 1 < cuts.length; i++) {
      var s0 = cuts[i], s1 = cuts[i + 1], m = (s0 + s1) / 2, ivs = [[o.y0 || 0, CH]], sita = true; if (s1 - s0 < 0.002) continue;
      holes.forEach(function (q) { if (m > q[0] && m < q[0] + q[1]) { ivs = [[o.y0 || 0, q[2]], [q[3], CH]]; if (q[2] < 0.1) sita = false; } });
      ivs.forEach(function (iv) {
        [[iv[0], Math.min(iv[1], KY), o.koshi], [Math.max(iv[0], KY), iv[1], o.ue]].forEach(function (p) {
          if (p[1] - p[0] < 0.002) return;
          k.box(x1 + ux * m, p[0], z1 + uz * m, s1 - s0, p[1] - p[0], t, { ry: ry, t: { f: p[2], k: p[2], s: 'shiro', tb: 'shiro' }, c: '#ffffff', sita: 0, u0: s0 / k.A.get(p[2]).m[0], v0: p[0] / k.A.get(p[2]).m[1] });
        });
      });
      if (sita && !o.y0 && o.mikiri) (o.men || [1, -1]).forEach(function (sd) { var nx = -uz * sd * (t / 2 + 0.008), nz = ux * sd * (t / 2 + 0.008); if (!o.nashiMi) k.box(x1 + ux * m + nx, KY - 0.02, z1 + uz * m + nz, s1 - s0, 0.04, 0.02, { ry: ry, c: o.mikiri, sita: 0 }); k.box(x1 + ux * m + nx, 0, z1 + uz * m + nz, s1 - s0, 0.08, 0.014, { ry: ry, c: '#6f7a72', sita: 0 }); });
    }
  }
  function uekibachi(k, x, z, r, h, c, R) {
    k.tsutsu(x, 0, z, r * 0.75, h, { r2: r, c: c, ct: '#6b5240', n: 10, kage: 0.25 });
    k.tsutsu(x, h - 0.03, z, r * 1.06, 0.04, { c: c, n: 10, nashiUe: true });
    for (var i = 0; i < 9; i++) { var a = i / 9 * 6.28 + R(), q = r * (0.3 + R() * 0.7), hh = h + 0.1 + R() * 0.3; k.tama(x + Math.cos(a) * q, hh, z + Math.sin(a) * q, r * 0.32, 0.12, r * 0.2, { n: 5, ry: a, rz: 0.5, c: ['#4f8f5a', '#5fa066', '#3f7f52'][i % 3] }); }
  }
  function kasa(k, x, z, c, ry, h) { k.tsutsu(x, 0.06, z, 0.008, h, { r2: 0.028, c: c, n: 6, rx: 0.1, ry: ry }); k.tsutsu(x + Math.sin(ry) * 0.1 * h, 0.05 + h, z + Math.cos(ry) * 0.1 * h, 0.011, 0.1, { c: '#8a6440', n: 5 }); }
  function hand(k, x, y, z, w, h, d, c) { k.box(x, y, z, w, h, d, { c: c || '#8f9a9e', sita: 0.05 }); }
  function machiai(k, R) {
    kabe(k, OF, 3.03, 4.44, 3.03, 0.06, [[0.6 - OF, 0.8, 0, 2.0], [2.0 - OF, 0.8, 0, 2.0]], { koshi: 'e_koshi', ue: 'e_kabe', mikiri: '#8f9a92', men: [1] });
    [['ek_noren_o', 1.0], ['ek_noren_a', 2.4]].forEach(function (q) { hand(k, q[1], 1.95, 3.1, 0.8, 0.025, 0.025, '#8a6440'); [-0.195, 0.195].forEach(function (d, i) { var uv = i ? [[0.5, 0], [1, 0], [1, 1], [0.5, 1]] : [[0, 0], [0.5, 0], [0.5, 1], [0, 1]]; k.men(q[1] + d, 1.77, 3.1 + d * 0.06, 0.37, 0.36, { muki: 'f', t: q[0], uv: uv, ry: d * 0.25 }); k.men(q[1] - d, 1.77, 3.09, 0.37, 0.36, { muki: 'k', t: q[0], uv: uv, ry: -d * 0.25 }); }); });
    [['e_otoko', 1.55], ['e_onna', 1.85]].forEach(function (q) { k.box(q[1], 1.3, 3.075, 0.22, 0.32, 0.02, { c: '#dfe3e0' }); k.men(q[1], 1.46, 3.087, 0.19, 0.285, { muki: 'f', t: q[0] }); });
    [[0.13, 3.2, 6.5, 'x'], [6.65, 9.55, 3.35, 'z'], [3.5, 5.45, 9.7, 'x']].forEach(function (q) { if (q[3] === 'x') k.men((q[0] + q[1]) / 2, 0.008, q[2], 0.3, q[1] - q[0], { muki: 'u', rz: Math.PI / 2, t: 'ek_sen', ts: 0.3, c: '#f2efe8' }); else k.men(q[2], 0.008, (q[0] + q[1]) / 2, 0.3, q[1] - q[0], { muki: 'u', t: 'ek_sen', ts: 0.3, c: '#f2efe8' }); });
    [[3.35, 6.5], [3.35, 9.7], [3.65, 6.2], [3.35, 6.2], [0.28, 6.5]].forEach(function (q) { k.men(q[0], 0.01, q[1], 0.3, 0.3, { muki: 'u', t: 'ek_ten', ts: 0.3, c: '#f2efe8' }); });
    var fx = 3.84, kz = 6.1;
    k.box(fx - 0.005, 0.06, kz, 0.012, 1.68, 0.72, { c: '#e4e8e8', sita: 0.1 });
    k.box(fx - 0.03, 1.0, kz, 0.05, 0.5, 0.64, { c: '#4a5661', kado: 0.012 });
    k.men(fx - 0.058, 1.25, kz, 0.59, 0.44, { muki: 'l', t: 'ek_gamen', e: sw('gamen') });
    k.men(fx - 0.013, 1.59, kz, 0.56, 0.12, { muki: 'l', t: 'e_kippu' });
    k.men(fx - 0.014, 0.945, kz, 0.6, 0.09, { muki: 'l', t: 'ek_ken_ji' });
    k.box(fx - 0.02, 0.74, kz - 0.2, 0.03, 0.16, 0.17, { c: '#b9c2c4', kado: 0.008 }); hand(k, fx - 0.036, 0.8, kz - 0.2, 0.006, 0.022, 0.12, '#3a4048'); hand(k, fx - 0.037, 0.84, kz - 0.2, 0.004, 0.02, 0.12, '#8fd6a0');
    k.box(fx - 0.02, 0.74, kz, 0.03, 0.16, 0.15, { c: '#b9c2c4', kado: 0.008 }); hand(k, fx - 0.037, 0.79, kz, 0.006, 0.07, 0.018, '#3a4048');
    k.tsutsu(fx - 0.01, 0.82, kz + 0.22, 0.032, 0.03, { rz: Math.PI / 2, c: '#c0453a', n: 10 });
    k.men(fx - 0.014, 0.66, kz, 0.5, 0.08, { muki: 'l', t: 'ek_ken_shita' });
    k.box(fx - 0.012, 0.4, kz, 0.02, 0.2, 0.46, { c: '#4a5661' }); k.box(fx - 0.06, 0.38, kz, 0.09, 0.03, 0.5, { c: '#b9c2c4' }); [-0.245, 0.245].forEach(function (d) { k.box(fx - 0.05, 0.38, kz + d, 0.07, 0.24, 0.02, { c: '#b9c2c4' }); });
    k.box(4.24, 0.95, 4.72, 0.18, 0.015, 0.24, { c: '#3f6f7f' }); k.tsutsu(4.2, 0.95, 5.05, 0.045, 0.012, { c: '#8a6440', n: 10 }); k.tama(4.2, 0.965, 5.05, 0.036, 0.032, 0.036, { c: '#d8b45a', n: 8 });
    k.tsutsu(4.3, 0.95, 4.28, 0.03, 0.13, { r2: 0.022, c: '#7fa3b5', n: 8 }); [['#f2f0ea', 0, 0.2], ['#e6b9c0', 0.05, 0.17], ['#f0d27a', -0.045, 0.18]].forEach(function (q) { k.tsutsu(4.3 + q[1] * 0.5, 1.07, 4.28, 0.004, q[2] - 0.1, { c: '#4f8f5a', n: 4, rz: -q[1] * 6 }); k.tama(4.3 + q[1], 0.95 + q[2] + 0.02, 4.28 + q[1] * 0.4, 0.03, 0.024, 0.03, { c: q[0], n: 6 }); });
    [3.27, 3.6, 3.93].forEach(function (z, i) { k.box(4.25, 0, z, 0.36, 0.76, 0.31, { c: '#c9d0d0', kage: 0.2, kado: 0.012 }); k.box(4.25, 0.76, z, 0.37, 0.05, 0.32, { c: ['#3f7fbf', '#5fa05a', '#d08a3a'][i] }); k.men(4.066, 0.56, z, 0.29, 0.29, { muki: 'l', t: 'ek_gomi', uv: [[i / 3 + 0.003, 0.01], [(i + 1) / 3 - 0.003, 0.01], [(i + 1) / 3 - 0.003, 0.99], [i / 3 + 0.003, 0.99]] }); });
    var bx = 3.5, bz = 3.21;
    k.box(bx, 0, bz - 0.13, 1.0, 0.92, 0.02, { t: 'ek_ki' }); [-0.49, 0.49].forEach(function (d) { k.box(bx + d, 0, bz, 0.03, 0.92, 0.28, { t: 'ek_ki' }); }); [0.05, 0.36, 0.67].forEach(function (y) { k.box(bx, y, bz, 0.95, 0.025, 0.26, { t: 'ek_ki' }); }); k.box(bx, 0.92, bz, 1.04, 0.03, 0.31, { t: 'ek_ki', kage: 0.25, yuka: 0.004 });
    [[0.075, 0], [0.385, 0.5]].forEach(function (q) { k.box(bx, q[0], bz - 0.01, 0.94, 0.25, 0.2, { t: { f: 'ek_hon', s: 'shiro', tb: 'shiro' }, c: '#e9e2d2', nashi: 'fkrlb' }); k.men(bx, q[0] + 0.125, bz + 0.09, 0.94, 0.25, { muki: 'f', t: 'ek_hon', uv: [[0.004, q[1] + 0.004], [0.996, q[1] + 0.004], [0.996, q[1] + 0.496], [0.004, q[1] + 0.496]] }); });
    [[-0.36, '#8aa8b8', 0.17], [-0.17, '#d8ad4a', 0.19], [0.02, '#b5584a', 0.16], [0.2, '#5f8f7a', 0.18]].forEach(function (q) { k.box(bx + q[0], 0.695, bz + 0.02, 0.14, q[2], 0.02, { c: q[1], rx: -0.12 }); k.men(bx + q[0], 0.695 + q[2] * 0.7, bz + 0.024, 0.09, 0.035, { muki: 'f', c: '#fbf4e0', rx: -0.12 }); });
    k.men(bx, 0.895, bz + 0.158, 0.62, 0.075, { muki: 'f', t: 'ek_bunko' });
    k.box(bx - 0.2, 0.95, bz, 0.36, 0.015, 0.22, { c: '#c9a56e' }); [[0, 0.11, 0.36, 0.012], [0, -0.11, 0.36, 0.012], [0.18, 0, 0.012, 0.22], [-0.18, 0, 0.012, 0.22]].forEach(function (q) { k.box(bx - 0.2 + q[0], 0.95, bz + q[1], q[2], 0.1, q[3], { c: '#b98d5f' }); });
    k.tama(bx - 0.28, 1.04, bz, 0.07, 0.05, 0.06, { c: '#c0635a', n: 7 }); k.tama(bx - 0.28, 1.09, bz, 0.02, 0.018, 0.02, { c: '#f4f0ea', n: 5 }); k.box(bx - 0.14, 1.0, bz + 0.02, 0.09, 0.06, 0.12, { c: '#5f86a8', kado: 0.015, ry: 0.4 }); k.box(bx - 0.08, 0.99, bz - 0.04, 0.03, 0.09, 0.09, { c: '#8aa06a', kado: 0.01, ry: -0.3 });
    k.box(bx + 0.24, 0.95, bz + 0.03, 0.34, 0.135, 0.012, { c: '#8a6440', rx: -0.16 }); k.men(bx + 0.24, 1.02, bz + 0.03, 0.33, 0.125, { muki: 'f', t: 'ek_wasure', rx: -0.16 });
    k.men(3.65, 1.7, 3.094, 1.2, 0.806, { muki: 'f', t: 'ek_keiji' });
    var sx = 0.36, sz = 4.78;
    k.box(sx, 0.8, sz, 0.46, 0.035, 0.72, { t: 'ek_ki', kage: 0.25, yuka: 0.004 }); [[-0.18, -0.31], [0.18, -0.31], [-0.18, 0.31], [0.18, 0.31]].forEach(function (q) { k.box(sx + q[0], 0, sz + q[1], 0.045, 0.8, 0.045, { c: '#8a6440' }); }); k.box(sx, 0.3, sz, 0.38, 0.025, 0.62, { t: 'ek_ki' }); k.box(sx, 0.325, sz - 0.12, 0.26, 0.09, 0.3, { c: '#f4efe2', kado: 0.006 });
    k.box(sx + 0.05, 0.835, sz + 0.2, 0.17, 0.025, 0.14, { c: '#4a5661', kado: 0.006 }); k.men(sx + 0.05, 0.861, sz + 0.2, 0.13, 0.1, { muki: 'u', c: '#b5423a' });
    k.tsutsu(sx - 0.1, 0.835, sz + 0.2, 0.04, 0.05, { c: '#b98d5f', n: 12 }); k.tsutsu(sx - 0.1, 0.885, sz + 0.2, 0.017, 0.05, { c: '#a07a52', n: 8 }); k.tama(sx - 0.1, 0.95, sz + 0.2, 0.032, 0.028, 0.032, { c: '#b98d5f', n: 8 });
    k.box(sx + 0.03, 0.835, sz - 0.13, 0.28, 0.008, 0.36, { c: '#fffdf6' }); k.men(sx + 0.03, 0.845, sz - 0.13, 0.34, 0.24, { muki: 'u', rz: Math.PI / 2, t: 'ek_stamp' });
    k.box(0.14, 1.08, 4.93, 0.02, 0.25, 0.54, { c: '#8a6440' }); k.men(0.152, 1.205, 4.93, 0.5, 0.215, { muki: 'r', t: 'ek_stamp_f' });
    [0.12, 0.5].forEach(function (y) { [[0.31, 8.235, 0.32, 0.016], [0.31, 8.52, 0.32, 0.016]].forEach(function (q) { hand(k, q[0], y, q[1], q[2], 0.016, q[3]); }); [[0.158, 8.377], [0.462, 8.377], [0.31, 8.377]].forEach(function (q) { hand(k, q[0], y, q[1], 0.016, 0.016, 0.29); }); }); [[0.158, 8.235], [0.462, 8.235], [0.158, 8.52], [0.462, 8.52]].forEach(function (q) { hand(k, q[0], 0, q[1], 0.02, 0.516, 0.02); }); k.box(0.31, 0.01, 8.377, 0.32, 0.03, 0.29, { c: '#7d8a90' });
    kasa(k, 0.39, 8.31, '#b5524e', 0.4, 0.62); kasa(k, 0.38, 8.42, '#dfe8ea', 0.9, 0.66); kasa(k, 0.23, 8.45, '#d8ad4a', 0.1, 0.55);
    k.tsutsu(0.3, 0.5, 8.05, 0.04, 0.05, { c: '#3a4650', n: 8 }); k.box(0.34, 0.54, 8.05, 0.12, 0.02, 0.025, { c: '#3a4650', rz: 0.25 }); k.tsutsu(0.38, 0.2, 8.05, 0.012, 0.32, { c: '#3a4650', n: 5 }); k.men(0.381, 0.28, 8.05, 0.09, 0.12, { muki: 'r', c: '#f4efe2' }); k.men(0.135, 1.45, 8.05, 0.13, 0.39, { muki: 'r', t: 'ek_shouka2' });
    [[1.25, 11.62, 0.04, '#b5524e'], [1.78, 11.61, -0.05, '#4f7fa8'], [2.62, 11.63, 0.03, '#d8ad4a'], [0.36, 9.05, 1.54, '#6a9a72'], [0.37, 9.72, 1.62, '#c88a9a'], [0.36, 10.55, 1.57, '#4f7fa8']].forEach(function (q) { k.box(q[0], 0.452, q[1], 0.4, 0.05, 0.38, { ry: q[2], c: q[3], t: 'ek_zabu', kado: 0.015 }); });
    var tx = 2.2, tz = 9.6, G = 0.46;
    k.box(tx, 0, tz, 0.78, 0.012, 0.78, { c: '#8f979a', kage: 0.3 }); k.tsutsu(tx, 0.012, tz, 0.23, 0.05, { c: '#4a5661', n: 16 }); k.tsutsu(tx, 0.06, tz, 0.2, 0.14, { c: '#5f7a72', n: 16, nashiUe: true });
    k.tsutsu(tx, 0.2, tz, 0.15, 0.24, { c: '#ff9a4a', n: 14, e: sw('hi'), sita: 0.3, nashiUe: true }); k.tsutsu(tx, 0.2, tz, 0.1, 0.24, { c: '#ffd08a', n: 10, e: sw('hi'), nashiUe: true });
    for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; k.box(tx + Math.sin(a) * 0.19, 0.2, tz + Math.cos(a) * 0.19, 0.012, 0.24, 0.012, { c: '#59666c', ry: a, sita: 0 }); } k.tsutsu(tx, 0.31, tz, 0.196, 0.012, { c: '#59666c', n: 14, nashiUe: true });
    k.tsutsu(tx, 0.44, tz, 0.2, 0.07, { c: '#5f7a72', n: 16 }); k.tsutsu(tx, 0.51, tz, 0.215, 0.018, { c: '#4a5661', ct: '#59666c', n: 16 }); k.tsutsu(tx + 0.0, 0.1, tz + 0.2, 0.03, 0.02, { rx: Math.PI / 2, c: '#d3d8d4', n: 8 });
    k.tsutsu(tx, 0.53, tz, 0.105, 0.1, { r2: 0.12, c: '#cba24a', n: 14 }); k.tsutsu(tx, 0.63, tz, 0.12, 0.045, { r2: 0.07, c: '#d8b45a', n: 14 }); k.tama(tx, 0.69, tz, 0.02, 0.018, 0.02, { c: '#4a4a50', n: 6 }); k.tsutsu(tx + 0.1, 0.57, tz, 0.022, 0.13, { r2: 0.013, c: '#cba24a', n: 7, rz: -0.85 });
    [-0.1, 0.1].forEach(function (d) { k.box(tx + d, 0.64, tz, 0.012, 0.13, 0.012, { c: '#8a6440', rz: d * 1.5 }); }); k.box(tx, 0.76, tz, 0.17, 0.016, 0.02, { c: '#8a6440' });
    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (s) { [0.1, 0.38, 0.66].forEach(function (y) { hand(k, tx + s[0] * G, y, tz + s[1] * G, s[0] ? 0.014 : G * 2, 0.014, s[0] ? G * 2 : 0.014, '#b9c2c4'); }); for (var j = -2; j <= 2; j++) hand(k, tx + (s[0] ? s[0] * G : j * 0.155), 0.1, tz + (s[1] ? s[1] * G : j * 0.155), 0.01, 0.56, 0.01, '#b9c2c4'); });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) { k.tsutsu(tx + s[0] * G, 0, tz + s[1] * G, 0.013, 0.7, { c: '#9aa6aa', n: 6 }); });
    k.box(OF + 0.015, 2.23, 10.1, 0.03, 0.56, 2.76, { c: '#8a949a' }); k.men(OF + 0.034, 2.51, 10.1, 2.68, 0.52, { muki: 'r', t: 'ek_rosen' });
    k.box(4.34, 2.63, 9.7, 0.16, 0.31, 1.76, { c: '#59636c', kado: 0.012 }); k.men(4.257, 2.785, 9.7, 1.64, 0.265, { muki: 'l', t: 'ek_hassha', e: 0.85 });
    k.box(4.4, 0.98, 7.48, 0.07, 0.14, 0.42, { c: '#dfe3e0' }); k.box(4.4, 1.0, 7.48, 0.05, 0.2, 0.36, { c: '#f4ecc8' }); k.men(4.363, 1.05, 7.48, 0.35, 0.13, { muki: 'l', t: 'ek_poke' });
    k.box(0.2, 2.55, 7.95, 0.14, 0.26, 0.2, { c: '#e2e0d6', kado: 0.015 }); k.men(0.272, 2.68, 7.95, 0.14, 0.19, { muki: 'r', c: '#8f9694' });
    [[2.9, 5.4], [1.4, 10.6]].forEach(function (q) { k.tsutsu(q[0], CH - 0.04, q[1], 0.06, 0.04, { c: '#f0eee6', n: 10, sita0: true }); });
    k.box(4.41, 1.18, 11.45, 0.03, 0.12, 0.08, { c: '#f0eee6' });
    uekibachi(k, 4.29, 11.66, 0.12, 0.2, '#a9664a', R);
  }
  function kaisatsu(k, R) {
    kabe(k, 4.56, 7.03, 6.88, 7.03, 0.06, [[5.3 - 4.56, 0.8, 0, 2.0]], { koshi: 'e_koshi', ue: 'e_kabe', mikiri: '#8f9a92', men: [1] });
    k.box(5.7, 2.12, 7.09, 0.5, 0.18, 0.02, { c: '#dfe3e0' }); k.men(5.7, 2.21, 7.102, 0.47, 0.157, { muki: 'f', t: 'ek_ekiin' });
    k.men(5.6, 0.008, 10.8, 0.3, 1.9, { muki: 'u', t: 'ek_sen', ts: 0.3, c: '#f2efe8' }); k.men(5.6, 0.01, 9.7, 0.3, 0.3, { muki: 'u', t: 'ek_ten', ts: 0.3, c: '#f2efe8' }); k.men(5.6, 0.01, 11.72, 1.2, 0.3, { muki: 'u', t: 'ek_ten', ts: 0.3, c: '#f2efe8' });
    k.box(6.66, 0, 7.5, 0.42, 1.44, 0.52, { c: '#c9d0cc', kage: 0.25, kado: 0.012 }); k.men(6.446, 0.73, 7.5, 0.47, 1.41, { muki: 'l', t: 'ek_seisan' }); k.box(6.42, 0.52, 7.5, 0.05, 0.02, 0.34, { c: '#9aa6a8' }); k.box(6.425, 0.86, 7.42, 0.03, 0.025, 0.14, { c: '#8f9a9e' });
    k.box(6.8, 0.8, 9.5, 0.04, 0.045, 3.1, { c: '#a07a52', kado: 0.01 }); [8.1, 9.5, 10.9].forEach(function (z) { k.box(6.84, 0.78, z, 0.09, 0.02, 0.03, { c: '#8f9a9e' }); });
    k.box(6.865, 1.3, 11.42, 0.02, 0.54, 0.79, { c: '#8a949a' }); k.men(6.853, 1.57, 11.42, 0.75, 0.5, { muki: 'l', t: 'ek_kounai' });
    uekibachi(k, 6.68, 11.45, 0.13, 0.24, '#7f8fa0', R);
    [8.95, 10.4].forEach(function (z, i) { k.box(4.9, 0, z, 0.3, 0.04, 0.36, { c: '#7d8a90' }); k.box(4.9, 0.3, z + (i ? -0.152 : 0.152), 0.18, 0.4, 0.006, { c: '#c3cacb' }); });
    k.box(4.95, 1.0, 11.35, 0.2, 0.004, 0.05, { c: '#3a4048' });
    k.tsutsu(5.75, CH - 0.04, 8.3, 0.06, 0.04, { c: '#f0eee6', n: 10, sita0: true });
  }
  function ekiinshitsu(k, R) {
    var O = { koshi: 'e_kabe', ue: 'e_kabe', mikiri: '#9a8a6a', nashiMi: true };
    function o(men) { var q = {}; for (var n in O) q[n] = O[n]; q.men = men; return q; }
    k.box(5.72, -0.05, 5.0, 2.32, 0.05, 3.88, { t: { t: 'ek_rino', s: 'shiro' }, sita: 0, nashi: 'b' }); k.men(5.72, CH, 5.0, 2.32, 3.88, { muki: 'd', t: 'e_tenjou', ts: 0.91 });
    kabe(k, 4.57, 3.06, 4.57, 6.94, 0.02, [[4.2 - 3.06, 1.2, 0.95, 1.95]], o([-1])); kabe(k, 6.87, 3.06, 6.87, 6.94, 0.02, [[3.8 - 3.06, 2.4, 1.0, 2.0]], o([1]));
    kabe(k, 4.56, 3.07, 6.88, 3.07, 0.02, [], o([1])); kabe(k, 4.56, 6.97, 6.88, 6.97, 0.06, [[5.3 - 4.56, 0.8, 0, 2.0]], o([-1]));
    [5.275, 6.125].forEach(function (x) { k.box(x, 0, 6.95, 0.05, 2.0, 0.16, { c: '#c9ccc7', sita: 0.05 }); }); k.box(5.7, 2.0, 6.95, 0.9, 0.05, 0.16, { c: '#c9ccc7' });
    k.box(6.49, 0.01, 6.9, 0.76, 1.98, 0.035, { c: '#b98d5f', t: 'ek_ki', sita: 0.08 }); k.box(6.49, 1.2, 6.878, 0.44, 0.55, 0.01, { c: '#cfe0e2' }); k.box(6.18, 0.95, 6.878, 0.035, 0.16, 0.01, { c: '#8f9a9e' }); k.box(6.1, 2.0, 6.9, 1.56, 0.05, 0.05, { c: '#8a949a' });
    [[6.83, 3.8, 6.2, 1.0, 2.0], [4.61, 4.2, 5.4, 0.95, 1.95]].forEach(function (q) { var m = (q[1] + q[2]) / 2, L = q[2] - q[1]; [q[1] - 0.025, q[2] + 0.025].forEach(function (z) { k.box(q[0], q[3], z, 0.06, q[4] - q[3], 0.05, { c: '#c9ccc7' }); }); k.box(q[0], q[4], m, 0.06, 0.05, L + 0.1, { c: '#c9ccc7' }); k.box(q[0], q[3] - 0.04, m, 0.1, 0.04, L + 0.14, { c: '#c9ccc7' }); });
    k.box(4.79, 0.7, 4.8, 0.42, 0.04, 1.6, { t: 'ek_ki', kage: 0.3, yuka: 0.004 }); [4.02, 5.58].forEach(function (z) { k.box(4.79, 0, z, 0.38, 0.7, 0.04, { t: 'ek_ki' }); }); k.box(4.79, 0.52, 5.25, 0.38, 0.17, 0.5, { t: 'ek_ki' }); k.box(4.985, 0.59, 5.25, 0.02, 0.025, 0.12, { c: '#8a8f94' });
    k.box(4.73, 0.74, 4.33, 0.2, 0.42, 0.52, { c: '#7a5638', kage: 0.2, yuka: 0.744, kado: 0.01 }); k.men(4.832, 0.95, 4.33, 0.5, 0.39, { muki: 'r', t: 'ek_kippu_tana' });
    k.box(4.8, 0.74, 4.78, 0.16, 0.05, 0.1, { c: '#4a5661', kado: 0.01 }); k.box(4.8, 0.79, 4.78, 0.09, 0.1, 0.06, { c: '#5f7a72', kado: 0.012 }); k.tama(4.8, 0.91, 4.78, 0.03, 0.026, 0.03, { c: '#8a6440', n: 7 });
    k.box(4.82, 0.74, 5.05, 0.2, 0.014, 0.26, { c: '#3f6f7f' }); [[4.79, 5.0], [4.85, 5.08], [4.8, 5.12]].forEach(function (q, i) { k.tsutsu(q[0], 0.754, q[1], 0.013, 0.004, { c: ['#d8b45a', '#c9ccce', '#c08a5a'][i], n: 8 }); });
    k.tsutsu(4.72, 0.74, 5.42, 0.035, 0.09, { c: '#7fa3b5', n: 9 }); [['#c0453a', 0.12], ['#3f7fbf', -0.1], ['#4a4a50', 0.02]].forEach(function (q) { k.tsutsu(4.72 + q[1] * 0.1, 0.78, 5.42, 0.005, 0.14, { c: q[0], n: 4, rz: -q[1], rx: q[1] }); });
    k.box(4.84, 0.74, 5.42, 0.15, 0.02, 0.2, { c: '#f4efe2', ry: 0.1 });
    k.box(6.6, 0.7, 4.7, 0.54, 0.04, 1.6, { t: 'ek_ki', kage: 0.3, yuka: 0.004 }); k.box(6.6, 0, 5.28, 0.5, 0.7, 0.42, { c: '#9aa8a8', kado: 0.01 }); [0.08, 0.29, 0.5].forEach(function (y) { k.box(6.343, y, 5.28, 0.012, 0.17, 0.38, { c: '#aab7b6' }); k.box(6.332, y + 0.08, 5.28, 0.014, 0.018, 0.12, { c: '#6f7d80' }); }); k.box(6.6, 0, 3.93, 0.5, 0.7, 0.04, { c: '#9aa8a8' });
    k.box(6.62, 0.74, 4.12, 0.2, 0.06, 0.22, { c: '#e6dfcc', kado: 0.015 }); k.box(6.66, 0.79, 4.12, 0.1, 0.05, 0.2, { c: '#e6dfcc', kado: 0.012 }); k.box(6.68, 0.845, 4.12, 0.045, 0.035, 0.24, { c: '#efe9da', kado: 0.012 }); k.tsutsu(6.565, 0.8, 4.12, 0.05, 0.012, { c: '#cfc6b0', n: 12, rz: 0.12 }); k.tsutsu(6.563, 0.81, 4.12, 0.02, 0.008, { c: '#fbf8ef', n: 8, rz: 0.12 });
    k.box(6.68, 0.74, 4.52, 0.2, 0.17, 0.28, { c: '#4d5862', kado: 0.01 }); k.men(6.577, 0.825, 4.52, 0.25, 0.15, { muki: 'l', t: 'ek_musen', e: 0.25 }); k.tsutsu(6.74, 0.91, 4.42, 0.006, 0.34, { c: '#59636c', n: 5, r2: 0.003 }); k.box(6.52, 0.74, 4.42, 0.05, 0.035, 0.09, { c: '#59636c', kado: 0.01, ry: 0.4 });
    k.box(6.66, 0.74, 5.05, 0.3, 0.07, 0.46, { c: '#b9c2bf', kado: 0.012 }); k.men(6.64, 0.815, 5.05, 0.44, 0.26, { muki: 'u', rz: -Math.PI / 2, t: 'ek_housou' });
    k.tsutsu(6.52, 0.74, 5.38, 0.055, 0.02, { c: '#4a5661', n: 12 }); k.tsutsu(6.52, 0.76, 5.38, 0.008, 0.2, { c: '#8f9a9e', n: 6, rz: 0.2 }); k.tama(6.475, 0.99, 5.38, 0.028, 0.042, 0.028, { c: '#4a5661', n: 8, rz: 0.5 });
    k.box(6.46, 0.74, 4.78, 0.15, 0.012, 0.2, { c: '#fbf8ef', ry: -0.15 }); k.box(6.46, 0.752, 4.78, 0.13, 0.002, 0.012, { c: '#8aa0b8' }); k.tsutsu(6.44, 0.74, 4.28, 0.032, 0.075, { c: '#d9e4e0', ct: '#8a9a5a', n: 10 });
    k.tsutsu(6.2, 0.42, 4.7, 0.2, 0.06, { c: '#4f7f78', n: 14 }); k.tsutsu(6.2, 0.08, 4.7, 0.025, 0.34, { c: '#8f9a9e', n: 7 }); [0, 1.05, 2.1].forEach(function (a) { k.box(6.2, 0.04, 4.7, 0.42, 0.035, 0.04, { c: '#6f7d80', ry: a }); }); k.box(6.02, 0.45, 4.7, 0.025, 0.2, 0.05, { c: '#8f9a9e' }); k.box(6.02, 0.62, 4.7, 0.045, 0.24, 0.34, { c: '#4f7f78', kado: 0.015 }); k.kage(6.2, 4.7, 0.5, 0.5, 0, 0.25);
    for (var i = 0; i < 3; i++) { k.box(4.74 + i * 0.31, 0, 3.3, 0.305, 1.76, 0.42, { c: '#a9b8b6', kage: i === 1 ? 0.3 : 0 }); k.men(4.74 + i * 0.31, 0.89, 3.512, 0.295, 1.68, { muki: 'f', t: 'ek_locker' }); }
    k.box(4.85, 1.76, 3.3, 0.3, 0.2, 0.3, { c: '#c9a56e', kado: 0.008 }); k.box(5.2, 1.76, 3.3, 0.24, 0.14, 0.26, { c: '#8aa0a8', kado: 0.01, ry: 0.1 });
    var tu = 6.2, tw = 1.3; k.box(tu, 0, 3.09, tw, 1.85, 0.02, { c: '#8a9694' }); [-tw / 2, 0, tw / 2].forEach(function (d) { k.box(tu + d, 0, 3.24, 0.03, 1.85, 0.32, { c: '#9aa8a6' }); }); [0.06, 0.48, 0.9, 1.32, 1.82].forEach(function (y) { k.box(tu, y, 3.24, tw, 0.03, 0.32, { c: '#9aa8a6' }); });
    [[0.51, -1, 0], [0.51, 1, 0.5], [0.93, -1, 0.35], [1.35, 1, 0.1]].forEach(function (q) { var cx = tu + q[1] * 0.325, u0 = q[2]; k.box(cx, q[0], 3.22, 0.58, 0.3, 0.22, { c: '#e2ddd0', nashi: 'fkb' }); k.men(cx, q[0] + 0.15, 3.332, 0.58, 0.3, { muki: 'f', t: 'ek_file', uv: [[u0 + 0.004, 0], [u0 + 0.496, 0], [u0 + 0.496, 1], [u0 + 0.004, 1]] }); });
    k.box(tu + 0.2, 0.93, 3.24, 0.22, 0.2, 0.2, { c: '#c0635a', kado: 0.012 }); k.men(tu + 0.2, 1.03, 3.343, 0.09, 0.09, { muki: 'f', c: '#fbf8ef' }); k.tsutsu(tu + 0.47, 0.93, 3.24, 0.055, 0.2, { c: '#7fa3b5', n: 10 });
    k.tsutsu(tu - 0.45, 1.35, 3.24, 0.06, 0.15, { c: '#e6dfcc', n: 12 }); k.tsutsu(tu - 0.45, 1.5, 3.24, 0.05, 0.03, { r2: 0.02, c: '#cfc6b0', n: 10 }); [-0.28, -0.18].forEach(function (d, i2) { k.tsutsu(tu + d, 1.35, 3.27, 0.033, 0.07, { c: i2 ? '#c88a9a' : '#8fb0c0', n: 9 }); });
    [-0.35, 0.02, 0.36].forEach(function (d, i3) { k.box(tu + d, 0.09, 3.24, 0.32, 0.26, 0.24, { c: ['#c9a56e', '#b9905e', '#c9a56e'][i3], kado: 0.008 }); k.men(tu + d, 0.24, 3.363, 0.14, 0.06, { muki: 'f', c: '#fbf4e0' }); });
    k.box(4.62, 1.2, 3.8, 0.08, 0.5, 0.4, { c: '#8a9a98' }); k.men(4.662, 1.45, 3.8, 0.38, 0.47, { muki: 'r', t: 'ek_kagi' });
    k.box(4.6, 1.62, 6.18, 0.03, 0.08, 1.1, { t: 'ek_ki' }); [5.75, 6.05, 6.35, 6.65].forEach(function (z) { k.box(4.64, 1.63, z, 0.07, 0.02, 0.02, { c: '#8f9a9e' }); k.box(4.67, 1.63, z, 0.015, 0.05, 0.02, { c: '#8f9a9e' }); });
    k.box(4.67, 0.98, 6.05, 0.11, 0.6, 0.38, { c: '#34486a', kado: 0.03 }); k.box(4.68, 1.5, 6.05, 0.1, 0.09, 0.42, { c: '#34486a', kado: 0.03 }); [-1, 1].forEach(function (s) { k.box(4.68, 0.98, 6.05 + s * 0.235, 0.09, 0.56, 0.1, { c: '#2f4160', kado: 0.025, rx: s * 0.05 }); k.box(4.728, 1.4, 6.05 + s * 0.045, 0.012, 0.17, 0.05, { c: '#40567c', rx: s * 0.28 }); k.box(4.728, 1.0, 6.05 + s * 0.237, 0.01, 0.025, 0.1, { c: '#d8b45a' }); });
    k.box(4.728, 1.4, 6.05, 0.008, 0.16, 0.05, { c: '#f4f2ec' }); k.box(4.732, 1.36, 6.05, 0.008, 0.18, 0.022, { c: '#8a3f4a' }); [1.08, 1.18, 1.28].forEach(function (y) { k.tama(4.728, y, 6.05, 0.01, 0.012, 0.012, { c: '#d8b45a', n: 6 }); });
    k.tsutsu(4.72, 1.7, 6.38, 0.115, 0.05, { r2: 0.13, c: '#34486a', n: 14, rz: -0.25 }); k.tsutsu(4.72, 1.66, 6.38, 0.105, 0.045, { c: '#b5524e', n: 14, rz: -0.25, nashiUe: true }); k.box(4.82, 1.635, 6.38, 0.09, 0.012, 0.17, { c: '#3a4048', rz: -0.35 }); k.tama(4.82, 1.7, 6.38, 0.014, 0.018, 0.018, { c: '#d8b45a', n: 6 });
    k.box(4.68, 1.12, 6.66, 0.09, 0.26, 0.24, { c: '#a07a52', kado: 0.02 }); [-0.08, 0.08].forEach(function (d) { k.box(4.68, 1.37, 6.66 + d * 0.5, 0.015, 0.28, 0.02, { c: '#8a6440', rx: d * 1.4 }); });
    k.tsutsu(4.72, 0, 6.62, 0.075, 0.32, { c: '#8f9a9e', n: 10, kage: 0.25 }); [['#c0453a', 0.14], ['#4f9a62', -0.12]].forEach(function (q) { k.tsutsu(4.72, 0.05, 6.62, 0.008, 0.62, { c: '#d9c9a4', n: 5, rx: q[1] }); k.tsutsu(4.72, 0.33, 6.62 + q[1] * 0.33, 0.035, 0.3, { r2: 0.014, c: q[0], n: 7, rx: q[1] }); });
    k.box(6.85, 1.12, 6.55, 0.02, 0.62, 0.52, { c: '#9aa6aa' }); k.men(6.838, 1.43, 6.55, 0.49, 0.58, { muki: 'l', t: 'ek_yotei' }); k.box(6.82, 1.1, 6.55, 0.05, 0.015, 0.4, { c: '#9aa6aa' }); [['#c0453a', 6.45], ['#3f7fbf', 6.6]].forEach(function (q) { k.box(6.815, 1.115, q[1], 0.014, 0.014, 0.1, { c: q[0] }); });
    k.tsutsu(6.68, 0, 6.32, 0.1, 0.26, { r2: 0.12, c: '#7fa3b5', ct: '#59636c', n: 12, kage: 0.2 });
    k.box(5.7, CH - 0.07, 5.0, 0.22, 0.07, 1.3, { c: '#e9ecec' }); k.box(5.7, CH - 0.09, 5.0, 0.12, 0.02, 1.22, { c: '#ffffff', e: sw('ekiin') });
    k.tsutsu(5.1, CH - 0.04, 6.2, 0.06, 0.04, { c: '#f0eee6', n: 10, sita0: true });
  }
  function toire(k) {
    var T = { koshi: 'ek_tile', ue: 'ek_tile', mikiri: '#8fb0b8', ky: 1.2 }; function o(men, y0) { return { koshi: T.koshi, ue: T.ue, mikiri: T.mikiri, ky: T.ky, men: men, y0: y0 }; }
    k.box((OF + WU) / 2, -0.05, 1.53, WU - OF, 0.05, 2.94, { t: { t: 'ek_ytile', s: 'shiro' }, sita: 0, nashi: 'b' }); k.men((OF + WU) / 2, CH, 1.53, WU - OF, 2.94, { muki: 'd', t: 'e_tenjou', ts: 0.91 });
    kabe(k, OF, 2.97, WU, 2.97, 0.06, [[0.6 - OF, 0.8, 0, 2.0], [2.0 - OF, 0.8, 0, 2.0]], o([-1])); kabe(k, OF + 0.01, OF, OF + 0.01, 2.94, 0.02, [[0.8 - OF, 1.4, 1.6, 2.1]], o([-1]));
    kabe(k, OF, OF + 0.01, WU, OF + 0.01, 0.02, [], o([1], 1.4)); kabe(k, MU, OF, MU, 2.94, 0.1, [], o([1, -1])); kabe(k, WU - 0.01, OF, WU - 0.01, 2.94, 0.02, [], o([1]));
    [0.575, 1.425, 1.975, 2.825].forEach(function (x) { k.box(x, 0, 2.95, 0.05, 2.0, 0.14, { c: '#c9ccc7', sita: 0.05 }); }); [1.0, 2.4].forEach(function (x) { k.box(x, 2.0, 2.95, 0.9, 0.05, 0.14, { c: '#c9ccc7' }); });
    k.box(0.17, 1.57, 1.5, 0.08, 0.03, 1.44, { c: '#c9ccc7' }); k.box(0.17, 2.1, 1.5, 0.06, 0.03, 1.44, { c: '#c9ccc7' });
    function koshitsu(x0, x1, tobira, c, cd) {
      k.box((x0 + x1) / 2, 1.96, SV, x1 - x0, 0.06, 0.05, { c: '#b9c2c2' });
      var s = x0; tobira.concat([[x1, 0]]).forEach(function (q) { if (q[0] - s > 0.01) k.box((s + q[0]) / 2, 0.06, SV, q[0] - s, 1.9, 0.04, { c: c, sita: 0.06 }); s = q[0] + q[1]; k.box(s < x1 ? q[0] : x1 - 0.03, 0, SV, 0.03, 0.07, 0.03, { c: '#8f9a9e' }); });
      tobira.forEach(function (q) { var m = q[0] + q[1] / 2; k.box(m, 0.09, SV - 0.005, q[1] - 0.016, 1.83, 0.035, { c: cd, sita: 0.06 }); k.box(q[0] + 0.07, 0.98, SV + 0.022, 0.04, 0.1, 0.02, { c: '#9aa6aa' }); k.box(q[0] + 0.07, 1.12, SV + 0.018, 0.05, 0.028, 0.008, { c: '#5fa87a' }); [0.35, 1.6].forEach(function (y) { k.box(q[0] + q[1] - 0.012, y, SV + 0.02, 0.03, 0.09, 0.02, { c: '#9aa6aa' }); }); });
      [0.12].forEach(function () { for (var i = 0; i < tobira.length - 1; i++) { var xm = (tobira[i][0] + tobira[i][1] + tobira[i + 1][0]) / 2; k.box(xm, 0.06, (OF + SV) / 2, 0.03, 1.9, SV - OF, { c: c }); } });
    }
    koshitsu(OF + 0.02, MU - 0.05, [[0.62, 0.66]], '#c9d8dc', '#a9c0cc'); koshitsu(MU + 0.05, WU - 0.02, [[1.86, 0.62], [2.7, 0.62], [3.54, 0.62]], '#ecdcd6', '#dfb9b0');
    function bachi(x, z, mx, mz) {
      k.tsutsu(x, 0.8, z, 0.135, 0.02, { c: '#fbfbf7', ct: '#c3d3d8', n: 16 }); k.tsutsu(x, 0.818, z, 0.15, 0.012, { c: '#ffffff', n: 16, nashiUe: true }); k.tsutsu(x, 0.8205, z, 0.018, 0.003, { c: '#8f9a9e', n: 8 });
      k.tsutsu(x - mx * 0.16, 0.8, z - mz * 0.16, 0.014, 0.15, { c: '#aab6ba', n: 8 }); k.box(x - mx * 0.1, 0.94, z - mz * 0.1, mx ? 0.13 : 0.022, 0.022, mz ? 0.13 : 0.022, { c: '#aab6ba' }); k.box(x - mx * 0.16, 0.965, z - mz * 0.16, 0.03, 0.02, 0.03, { c: '#aab6ba' });
    }
    k.box(0.33, 0.74, 2.5, 0.4, 0.06, 0.7, { c: '#e6e2d8', kage: 0.25, yuka: 0.004, kado: 0.01 }); k.box(0.3, 0.3, 2.5, 0.3, 0.44, 0.6, { c: '#c9d8dc' }); bachi(0.35, 2.5, 1, 0);
    k.box(0.152, 1.08, 2.52, 0.034, 0.76, 0.56, { c: '#c3cacb' }); k.men(0.1705, 1.46, 2.52, 0.53, 0.73, { muki: 'r', t: 'ek_kagami' }); k.tsutsu(0.22, 0.8, 2.78, 0.028, 0.12, { c: '#8fc0b0', n: 9 }); k.tsutsu(0.22, 0.92, 2.78, 0.01, 0.035, { c: '#f4f2ec', n: 6 });
    k.box(3.55, 0.74, 2.71, 1.2, 0.06, 0.44, { c: '#e6e2d8', kage: 0.25, yuka: 0.004, kado: 0.01 }); k.box(3.55, 0.3, 2.76, 1.1, 0.44, 0.3, { c: '#ecdcd6' }); [3.25, 3.85].forEach(function (x) { bachi(x, 2.69, 0, -1); k.tsutsu(x + 0.2, 0.8, 2.84, 0.028, 0.12, { c: '#e0a8b0', n: 9 }); k.tsutsu(x + 0.2, 0.92, 2.84, 0.01, 0.035, { c: '#f4f2ec', n: 6 }); });
    k.box(3.55, 1.06, 2.923, 1.18, 0.78, 0.034, { c: '#c3cacb' }); k.men(3.55, 1.45, 2.904, 1.14, 0.74, { muki: 'k', t: 'ek_kagami' });
    k.tsutsu(3.55, 0.8, 2.84, 0.03, 0.1, { r2: 0.024, c: '#8fb0c0', n: 9 }); [[-0.03, '#f0d27a'], [0.03, '#f2f0ea'], [0, '#e6a9b4']].forEach(function (q, i) { k.tama(3.55 + q[0], 0.95 + i * 0.02, 2.84 + (i - 1) * 0.02, 0.03, 0.025, 0.03, { c: q[1], n: 6 }); k.tsutsu(3.55 + q[0] * 0.5, 0.88, 2.84, 0.004, 0.07, { c: '#5f9a66', n: 4 }); });
    k.box(0.18, 1.12, 2.08, 0.1, 0.24, 0.26, { c: '#f0f0ea', kado: 0.012 }); k.box(0.21, 1.06, 2.08, 0.05, 0.07, 0.16, { c: '#ffffff' }); k.box(4.23, 1.12, 2.2, 0.1, 0.24, 0.26, { c: '#f0f0ea', kado: 0.012 }); k.box(4.2, 1.06, 2.2, 0.05, 0.07, 0.16, { c: '#ffffff' });
    k.men(4.276, 1.62, 2.2, 0.46, 0.148, { muki: 'l', t: 'ek_tearai' }); k.men(1.645, 1.62, 2.5, 0.46, 0.148, { muki: 'l', t: 'ek_tearai' });
    k.tsutsu(4.14, 0, 2.2, 0.1, 0.32, { r2: 0.12, c: '#c9b0a8', ct: '#8a8088', n: 12, kage: 0.2 }); k.tsutsu(1.55, 0, 2.78, 0.08, 0.3, { r2: 0.095, c: '#a9b8c0', ct: '#7a8690', n: 12, kage: 0.2 });
    k.box(1.6, 0.45, 1.85, 0.08, 0.62, 0.34, { c: '#f8f8f4', kado: 0.02 }); k.tsutsu(1.54, 0.42, 1.85, 0.12, 0.2, { r2: 0.15, c: '#f8f8f4', ct: '#cfdadd', n: 14 }); k.box(1.63, 1.15, 1.85, 0.03, 0.08, 0.1, { c: '#8f9a9e' }); k.box(1.5, 0.5, 2.13, 0.3, 0.8, 0.03, { c: '#a9c0cc', kado: 0.008 });
    [[0.95, 1.7], [2.9, 1.8]].forEach(function (q) { k.tsutsu(q[0], 0, q[1], 0.06, 0.006, { c: '#8f9a9e', ct: '#a9b4b8', n: 12 }); });
    [[0.95, 0.7], [3.0, 1.3]].forEach(function (q) { k.box(q[0], CH - 0.06, 2.0, q[1], 0.06, 0.2, { c: '#e9ecec' }); k.box(q[0], CH - 0.08, 2.0, q[1] - 0.06, 0.02, 0.12, { c: '#ffffff', e: sw('toire') }); });
  }
  function suteru(k, i, x, y, z, w) {
    if (i === 0) return (Math.abs(z - 3.0) < 0.08 && x < 3.6) || (Math.abs(z - 3.095) < 0.008 && x < 3) || (Math.abs(z - 3.3) < 1e-6 && w === 0.4);
    if (i === 1) return Math.abs(z - 7.0) < 0.08 || (Math.abs(z - 7.1) < 1e-6 && w === 0.03) || Math.abs(z - 7.085) < 1e-6;
    return false;
  }
  N.heya.eki = function (S) {
    var d = S.o && (S.o.kawari || (S.o.item && S.o.item.N && S.o.item.N['差しかえ']));
    if (!d || !d.kuwashii) return MOTO(S);
    moyou(S.A);
    var moto = S.heya, P = null;
    S.heya = function (bit, nm) {
      var k = moto.call(S, bit, nm), i = S.kumi.length - 1; P = Object.getPrototypeOf(k);
      if (i < 2) { ['box', 'men'].forEach(function (f) { k[f] = function (x, y, z, w) { if (suteru(k, i, x, y, z, w)) return k; return P[f].apply(k, arguments); }; }); }
      return k;
    };
    var sp = MOTO(S); S.heya = moto;
    S.kumi.forEach(function (k) { delete k.box; delete k.men; });
    var R = N.rand(777); machiai(S.kumi[0], R); kaisatsu(S.kumi[1], R); toire(S.kumi[2]); ekiinshitsu(S.heya(BIT.ekiin, 'eki_ekiinshitsu'), R);
    sp.lamps = sp.lamps.concat([
      { p: [5.7, 2.7, 5.0], c: '#f4f4ee', i: 0.95, r: 4.6, heya: BIT.ekiin, sw: 'ekiin' }, { p: [6.4, 1.6, 5.0], mado: 'e', i: 0.45, r: 3.0, heya: BIT.ekiin },
      { p: [0.95, 2.6, 2.0], c: '#f2f6fa', i: 1.05, r: 3.6, heya: BIT.toire, sw: 'toire' }, { p: [3.0, 2.6, 2.0], c: '#fbf4f0', i: 1.15, r: 4.2, heya: BIT.toire, sw: 'toire' },
      { p: [2.2, 0.5, 9.6], c: '#ff9a52', i: 0.4, r: 2.4, heya: BIT.machiai, sw: 'hi' }
    ]);
    var s2 = {}; [sp.sw, SW].forEach(function (q) { for (var n in q) s2[n] = q[n]; }); sp.sw = s2;
    var j0 = sp.jikan, TS = { asa: [0.75, 0.75, 0.95, 0.85], hiru: [0.7, 0.75, 0.95, 0.85], yuugata: [0.9, 0.9, 1.05, 0.95], tasogare: [1.0, 1.0, 1.1, 1.0], yoru: [1.05, 1.05, 1.1, 1.0] };
    sp.jikan = function (t) { var p = j0(t), q = TS[t] || TS.hiru; p.sw.ekiin = q[0]; p.sw.toire = q[1]; p.sw.hi = q[2]; p.sw.gamen = q[3];
      if (t === 'yoru' || t === 'tasogare') { p.k = t === 'yoru' ? 1.15 : 1.0; p.iro = '#fffaf2'; p.sw.keikou *= 1.3; p.sw.keikou2 *= 1.3; p.sw.ekiin *= 1.25; p.sw.toire *= 1.2; }
      return p;
    };
    return sp;
  };
  N.heya.eki.kuwashii = true;
})();
