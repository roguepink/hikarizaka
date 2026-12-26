(function () {
  'use strict';
  var N = window.HZ.naka, E = N.e;
  var MOJI = N.ARASHI_MOJI = {
    chokin_dai: '夏の旅行 ちょきん',
    chokin_mokuhyou: '',
    chokin_tsuki: ['1月', '2月', '3月', '4月', '5月', '6月', '7月'],
    chokin_nuri: 0.5,
    chokin_masu: '',
    chokin_ima: '',
    chokin_ganbaro: 'あと半分!',
    karenda_tsuki: '',
    karenda_dai: 'がつ',
    karenda_memo: { 3: 'スイミング', 10: 'スイミング', 14: 'パパ', 17: 'スイミング', 21: 'パパ', 24: 'スイミング', 28: 'パパ', 31: 'スイミング' },
    nande_1: 'なんで?ノート',
    nande_2: 'なんで お母さんの計算は',
    nande_3: '毎月あわないの?',
    kakeibo_dai: 'かけいぼ',
    kakeibo_gyou: ['5/1  スーパー     2,380', '5/2  コンビニ       420', '5/3  ドラッグ   1,260', '5/4  コンビニ       298', '5/6  スーパー     3,105', '5/7  ???'],
    jikanwari_dai: 'じかんわり  4年2組',
    jikanwari_you: ['月', '火', '水', '木', '金'],
    jikanwari_ka: [['国', '算', '理', '社', '体', '音'], ['算', '国', '図', '図', '理', ''], ['国', '算', '社', '英', '道', '学'], ['理', '国', '算', '体', '総', '総'], ['算', '国', '音', '社', '学', '']],
    koharu_e: 'みんな だいすき  こはる',
    papa_kami: 'パパが かえる日',
    papa_maru: [3, 4, 9, 14, 15, 21, 22, 28],
    hako: ['たべもの', 'くらし', 'そのほか'],
    gomi: ['もえる', 'プラ', 'かん・びん'],
    hedate_1: '非常の際は、ここを破って',
    hedate_2: '隣戸へ避難できます。',
    hedate_3: 'この付近に物を置かないでください',
    hatch: '避難はしご',
    fukuro: 'スーパーひかり',
    shoujou_dai: 'しんきゅう証',
    shoujou_hon: 'いちのせ こはる  10級 合格',
    reizouko_memo: ['牛にゅう', 'たまご', 'パン'],
    reizouko_hi: ['4じ', 'はいしゃ'],
    tablet: ['はじめまして!', 'ぼくはコロン', 'いっしょに 考えよう'],
    sumaho: '通話中  00:12',
    sekaichizu: 'せかいちず',
    tokei: true
  };
  N.ARASHI_IRO = {
    arashi_navy: '#2f4a7a', arashi_shiro: '#f7f6f2', arashi_mizu: '#8fd0ec',
    koharu_pink: '#f6a3b8', koharu_kiiro: '#f8d55a',
    haha_pink: '#d9a3a6', haha_beige: '#dccbb0', haha_cream: '#f6e7b6', chichi: '#7b8794'
  };
  function hand(px, w) { return (w || 600) + ' ' + px + 'px ' + N.FONT_TE; }
  N.arashiMoyou = function (A) {
    var R = N.rand(42);
    A.add('yuka', 256, 256, function (g, w, h) { E.mokume(g, w, h, { iro: '#c99a6a', ita: 4, yoko: true, seed: 21, tsugime: true }); }, 1.2);
    A.add('yuka2', 256, 256, function (g, w, h) { E.mokume(g, w, h, { iro: '#d6ad7e', ita: 4, yoko: true, seed: 23, tsugime: true }); }, 1.2);
    A.add('tatami', 256, 256, function (g, w, h) {
      E.fill(g, '#c9c48a', 0, 0, w, h);
      g.strokeStyle = 'rgba(120,120,60,0.25)'; for (var i = 0; i < h; i += 3) { g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
      E.fill(g, '#5a5f3e', 0, 0, w, 10); E.fill(g, '#5a5f3e', 0, h / 2 - 5, w, 10);
      E.fill(g, 'rgba(255,255,255,0.08)', 0, 12, w, 40);
    }, [1.8, 1.8]);
    A.add('tile_genkan', 128, 128, function (g, w, h) { E.tile(g, w, h, 2, 2, '#a7a39c', '#7d7973', 0.12, 31); E.tsubu(g, w, h, 600, '#5e5a55', 0.3, 1, 3); }, 0.6);
    A.add('cf', 128, 128, function (g, w, h) {
      E.fill(g, '#e8dcc6', 0, 0, w, h);
      for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { E.maru(g, i * 32 + 16, j * 32 + 16, 6, (i + j) % 2 ? '#d8c6a8' : '#cfe0e4'); }
    }, 0.6);
    A.add('tile_veranda', 128, 128, function (g, w, h) { E.tile(g, w, h, 4, 4, '#cdbfa6', '#a99a80', 0.1, 33); }, 1.2);
    A.add('konkuri', 128, 128, function (g, w, h) { E.fill(g, '#b3b0aa', 0, 0, w, h); E.tsubu(g, w, h, 1500, '#8d8a85', 0.35, 1, 5); E.fill(g, 'rgba(90,90,90,0.25)', 0, 0, w, 2); }, 1.0);
    A.add('kitchen_tile', 128, 128, function (g, w, h) { E.tile(g, w, h, 4, 4, '#f4f1ea', '#cfc8bc', 0.04, 35); }, 0.4);
    A.add('ki_akarui', 256, 256, function (g, w, h) { E.mokume(g, w, h, { iro: '#dcb98c', ita: 1, seed: 41 }); }, 0.8);
    A.add('ki_naka', 256, 256, function (g, w, h) { E.mokume(g, w, h, { iro: '#b88456', ita: 2, yoko: true, seed: 43 }); }, 0.9);
    A.add('ki_koi', 128, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#8a5e3e', ita: 1, seed: 45 }); }, 0.6);
    A.add('kabinet', 256, 256, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#e6d3b4', ita: 1, seed: 47 });
      g.strokeStyle = 'rgba(110,80,50,0.45)'; g.lineWidth = 3; g.strokeRect(3, 3, w - 6, h - 6);
      E.fill(g, '#8c6a48', w / 2 - 34, 18, 68, 9); E.fill(g, 'rgba(255,255,255,0.3)', w / 2 - 34, 18, 68, 3);
    }, [0.6, 0.6]);
    A.add('ashi_kabinet', 64, 64, function (g, w, h) { E.fill(g, '#5b4a3c', 0, 0, w, h); }, 1);
    function doorBase(g, w, h, iro) {
      E.mokume(g, w, h, { iro: iro || '#dcc19a', ita: 1, seed: 51 });
      g.strokeStyle = 'rgba(100,70,40,0.35)'; g.lineWidth = 2;
      g.strokeRect(18, 18, w - 36, h * 0.44); g.strokeRect(18, h * 0.5, w - 36, h * 0.46);
    }
    A.add('door', 192, 384, function (g, w, h) { doorBase(g, w, h); }, 1, true);
    A.add('door_glass', 192, 384, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#dcc19a', ita: 1, seed: 53 });
      for (var i = 0; i < 2; i++) {
        var x = 30 + i * 72, gr = g.createLinearGradient(x, 0, x + 60, 0);
        gr.addColorStop(0, '#e9eef0'); gr.addColorStop(0.5, '#fbfdfd'); gr.addColorStop(1, '#dfe6ea');
        g.fillStyle = gr; g.fillRect(x, 26, 60, h * 0.8);
        g.strokeStyle = 'rgba(90,70,50,0.5)'; g.strokeRect(x, 26, 60, h * 0.8);
        g.strokeStyle = 'rgba(160,175,185,0.35)'; for (var k = 0; k < h * 0.8; k += 6) { g.beginPath(); g.moveTo(x, 26 + k); g.lineTo(x + 60, 26 + k + 4); g.stroke(); }
      }
    }, 1, true);
    A.add('door_genkan', 192, 384, function (g, w, h) {
      E.fill(g, '#9aa3ad', 0, 0, w, h); E.fill(g, 'rgba(255,255,255,0.12)', 0, 0, w, h * 0.5);
      g.strokeStyle = 'rgba(60,70,80,0.35)'; g.lineWidth = 2; g.strokeRect(16, 16, w - 32, h - 32);
      E.maru(g, w / 2, h * 0.38, 5, '#3b4148');
      E.fill(g, '#6c737b', w / 2 - 30, h * 0.6, 60, 12);
    }, 1, true);
    A.add('fusuma', 192, 384, function (g, w, h) {
      E.fill(g, '#efe9d8', 0, 0, w, h);
      g.globalAlpha = 0.35; for (var i = 0; i < 18; i++) { var x = R() * w, y = R() * h; g.strokeStyle = '#a8b6a0'; g.beginPath(); g.arc(x, y, 6 + R() * 10, 0, Math.PI); g.stroke(); } g.globalAlpha = 1;
      E.fill(g, '#6f5a44', 0, 0, 6, h); E.fill(g, '#6f5a44', w - 6, 0, 6, h); E.fill(g, '#6f5a44', 0, 0, w, 6); E.fill(g, '#6f5a44', 0, h - 6, w, 6);
      E.maru(g, w - 26, h * 0.52, 9, '#5d4a36'); E.maru(g, w - 26, h * 0.52, 6, '#c9b48a');
    }, 1, true);
    A.add('shouji', 128, 256, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(250,247,238,0.82)'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#c8a27a'; for (var i = 0; i <= 3; i++) g.fillRect(i * (w - 4) / 3, 0, 4, h); for (var j = 0; j <= 6; j++) g.fillRect(0, j * (h - 4) / 6, w, 4);
    }, 1, true);
    A.add('heya_door', 192, 384, function (g, w, h) { doorBase(g, w, h, '#d8bb92'); }, 1, true);
    A.add('futon_koharu', 256, 256, function (g, w, h) {
      E.fill(g, '#f7b9c8', 0, 0, w, h);
      for (var i = 0; i < 6; i++) for (var j = 0; j < 6; j++) E.maru(g, i * 43 + (j % 2) * 21 + 10, j * 43 + 12, 7, '#fbe27a');
      for (var k = 0; k < 4; k++) { g.fillStyle = '#ffffff'; g.font = '700 26px ' + N.FONT; g.fillText('★', 20 + k * 64, 40 + k * 60); }
    }, 0.6);
    A.add('futon_arashi', 256, 256, function (g, w, h) {
      E.fill(g, '#2f4a7a', 0, 0, w, h);
      for (var i = 0; i < 8; i++) E.fill(g, i % 2 ? '#f2f2ee' : '#8fd0ec', 0, i * 32 + 12, w, 6);
    }, 0.6);
    A.add('makura', 64, 64, function (g, w, h) { E.fill(g, '#fbf8f2', 0, 0, w, h); E.fill(g, 'rgba(0,0,0,0.05)', 0, h * 0.7, w, h); }, 1);
    A.add('curtain_mizu', 128, 128, function (g, w, h) {
      E.fill(g, '#9fc9d9', 0, 0, w, h);
      for (var i = 0; i < w; i += 16) { var gr = g.createLinearGradient(i, 0, i + 16, 0); gr.addColorStop(0, 'rgba(255,255,255,0.18)'); gr.addColorStop(0.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(30,60,80,0.15)'); g.fillStyle = gr; g.fillRect(i, 0, 16, h); }
    }, [0.5, 1.0]);
    A.add('curtain_hoshi', 128, 128, function (g, w, h) {
      E.fill(g, '#a9dcec', 0, 0, w, h);
      g.fillStyle = '#ffe680'; g.font = '700 18px ' + N.FONT;
      for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) g.fillText('★', i * 32 + (j % 2) * 16 + 4, j * 32 + 22);
    }, 0.35);
    A.add('lace', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,0.35)';
      for (var i = 0; i < 8; i++) for (var j = 0; j < 8; j++) { g.beginPath(); g.arc(i * 16 + 8 + (j % 2) * 8, j * 16 + 8, 3, 0, Math.PI * 2); g.fill(); }
    }, 0.4);
    A.add('rug_ima', 256, 256, function (g, w, h) {
      E.fill(g, '#efe3cc', 0, 0, w, h);
      g.strokeStyle = '#c99b7a'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
      g.strokeStyle = '#8fb3b5'; g.lineWidth = 3; g.strokeRect(28, 28, w - 56, h - 56);
      g.fillStyle = 'rgba(201,155,122,0.25)'; for (var i = 0; i < 6; i++) for (var j = 0; j < 6; j++) if ((i + j) % 2) g.fillRect(40 + i * 30, 40 + j * 30, 30, 30);
      E.tsubu(g, w, h, 1200, '#b49a80', 0.25, 1, 9);
    }, 1, true);
    A.add('rug_maru', 256, 256, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      var cs = ['#bfe3ef', '#ffffff', '#8fd0ec', '#ffffff', '#f8d55a'];
      for (var i = 0; i < 5; i++) E.maru(g, w / 2, h / 2, w / 2 - 2 - i * 24, cs[i]);
    }, 1, true);
    A.add('nuno', 128, 128, function (g, w, h) { E.fill(g, '#ffffff', 0, 0, w, h); E.tsubu(g, w, h, 1400, '#c8c0b4', 0.35, 1, 19); }, 0.3);
    function hon(g, w, h, seed) {
      var r = N.rand(seed), x = 0, cs = ['#2f4a7a', '#c0453e', '#e8b84a', '#4b8a6a', '#8fd0ec', '#f2f2ee', '#7d5ba6', '#e07f3c', '#3d6fae', '#d9a3a6'];
      E.fill(g, '#5d4a3a', 0, 0, w, h);
      while (x < w) {
        var bw = 10 + r() * 16, bh = h * (0.7 + r() * 0.28), c = cs[(r() * cs.length) | 0];
        E.fill(g, c, x, h - bh, bw - 1, bh); E.fill(g, 'rgba(255,255,255,0.5)', x + 2, h - bh + 8, bw - 5, 3); E.fill(g, 'rgba(0,0,0,0.15)', x + bw - 3, h - bh, 2, bh);
        x += bw;
      }
    }
    A.add('hon', 256, 96, function (g, w, h) { hon(g, w, h, 61); }, 1, true);
    A.add('hon2', 256, 96, function (g, w, h) { hon(g, w, h, 67); }, 1, true);
    A.add('shokki', 192, 192, function (g, w, h) {
      E.fill(g, '#efe6d6', 0, 0, w, h);
      for (var s = 0; s < 3; s++) {
        var y = s * 64; E.fill(g, '#c8b08c', 0, y + 58, w, 6);
        for (var i = 0; i < 6; i++) { var c = ['#ffffff', '#cfe3ea', '#f3d9b8', '#ffffff', '#e8c7c7', '#d8e6cf'][(i + s) % 6]; E.maru(g, 18 + i * 31, y + 34, 13, c); g.strokeStyle = 'rgba(0,0,0,0.15)'; g.beginPath(); g.arc(18 + i * 31, y + 34, 13, 0, Math.PI * 2); g.stroke(); }
      }
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(20, 0); g.lineTo(60, 0); g.lineTo(10, h); g.lineTo(-30, h); g.fill();
    }, 1, true);
    A.add('reizouko', 192, 384, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#e4e6e3'); gr.addColorStop(0.6, '#f4f5f2'); gr.addColorStop(1, '#d8dbd8');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      E.fill(g, '#b9bdbb', 0, h * 0.36, w, 3); E.fill(g, '#b9bdbb', 0, h * 0.7, w, 3);
      E.fill(g, '#c9cccb', w - 18, 30, 8, h * 0.3); E.fill(g, '#c9cccb', w - 18, h * 0.4, 8, h * 0.25);
      E.fill(g, '#fffdf4', 22, 40, 70, 92); E.fill(g, '#f4b47c', 30, 50, 54, 12); E.fill(g, '#e07f3c', 30, 50, 54, 3); E.maru(g, 74, 56, 3.5, '#fffdf4');
      for (var i = 0; i < 5; i++) E.fill(g, '#c8c2b8', 30, 70 + i * 9, i === 3 ? 38 : 54, 2);
      E.maru(g, 70, 118, 6, '#f8d55a'); E.fill(g, '#9fd38a', 34, 122, 20, 6); E.maru(g, 44, 116, 4, '#f6a3b8'); E.maru(g, 57, 40, 5, '#e05050');
      E.fill(g, '#ffffff', 100, 70, 72, 56); E.maru(g, 120, 96, 10, '#f6a3b8'); E.maru(g, 150, 98, 9, '#8fd0ec'); E.fill(g, '#7fc06a', 102, 116, 68, 8); E.maru(g, 160, 80, 6, '#f8d55a'); E.maru(g, 136, 70, 5, '#5aa0e0');
      E.maru(g, 40, 170, 7, '#f8d55a'); E.maru(g, 140, 180, 7, '#8fd0ec'); E.fill(g, '#ffe98a', 120, 190, 48, 40); MOJI.reizouko_memo.forEach(function (s, i) { E.teji(g, s, 125, 202 + i * 12, 10, '#555', { max: 40, seed: 11 + i }); });
      E.fill(g, '#ffffff', 26, 290, 60, 44); E.teji(g, MOJI.reizouko_hi[0], 56, 305, 15, '#c0453e', { align: 'center', max: 52, seed: 21 }); E.teji(g, MOJI.reizouko_hi[1], 56, 322, 11, '#c0453e', { align: 'center', max: 52, seed: 22 });
    }, 1, true);
    A.add('reizouko_yoko', 128, 256, function (g, w, h) { var gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#dfe1de'); gr.addColorStop(1, '#eceeeb'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, 1, true);
    A.add('chokin', 512, 704, function (g, w, h) {
      E.fill(g, '#fffdf3', 0, 0, w, h); E.tsubu(g, w, h, 900, '#d9d0bd', 0.35, 1, 71);
      E.fill(g, '#f3a85b', 0, 0, w, 10);
      E.teji(g, MOJI.chokin_dai, w / 2, 84, 52, '#e0613a', { align: 'center', max: w - 50, seed: 31, kata: 0.13, yure: 0.22, futo: 3 });
      E.maru(g, w - 62, 128, 22, '#f8d55a');
      g.fillStyle = '#8fd0ec'; g.beginPath(); g.moveTo(w - 130, 150); g.quadraticCurveTo(w - 100, 136, w - 70, 150); g.quadraticCurveTo(w - 45, 162, w - 22, 150); g.lineTo(w - 22, 170); g.lineTo(w - 130, 170); g.fill();
      var cols = 8, rows = 5, gx = 30, gy = 200, cw = (w - 60) / cols, ch = 76, n = cols * rows, nuri = Math.round(n * MOJI.chokin_nuri);
      var SC = ['#8fd0ec', '#f8d55a', '#f6a3b8', '#9fd38a'];
      for (var i = 0; i < n; i++) {
        var cx = gx + (i % cols) * cw, cy = gy + ((i / cols) | 0) * ch;
        g.strokeStyle = '#8a7a6a'; g.lineWidth = 2.5; g.strokeRect(cx + 3, cy + 3, cw - 6, ch - 6);
        if (i < nuri) {
          var rr = Math.min(cw, ch) * 0.36, ox = ((i * 37) % 7 - 3) * 0.8, oy = ((i * 53) % 5 - 2) * 0.8;
          E.maru(g, cx + cw / 2 + ox, cy + ch / 2 + oy, rr, SC[i % 4]);
          E.maru(g, cx + cw / 2 + ox - rr * 0.3, cy + ch / 2 + oy - rr * 0.3, rr * 0.25, 'rgba(255,255,255,0.55)');
        } else {
        }
      }
      E.teji(g, MOJI.chokin_ganbaro, w - 40, h - 60, 36, '#e0613a', { align: 'right', max: 200, seed: 35, kata: 0.14, yure: 0.24, futo: 2.5 });
      g.font = '700 40px ' + N.FONT; g.fillStyle = '#f2c84b'; g.fillText('★', w - 30, h - 96);
      E.fill(g, 'rgba(240,200,120,0.55)', w / 2 - 48, -6, 96, 26);
      E.fill(g, 'rgba(240,200,120,0.45)', 8, h - 30, 70, 22);
    }, 1, true);
    A.add('karenda', 224, 288, function (g, w, h) {
      E.fill(g, '#ffffff', 0, 0, w, h);
      E.fill(g, '#9fd38a', 0, 0, w, 86); E.maru(g, 40, 44, 18, '#ffd24a'); E.fill(g, '#ffffff', 90, 30, 60, 22); E.fill(g, '#ffffff', 110, 22, 50, 18);
      if (MOJI.karenda_tsuki) { E.ji(g, MOJI.karenda_tsuki, 14, 128, 30, '#3d4a5a', { font: N.FONT, w: 800 }); E.ji(g, MOJI.karenda_dai, 36, 128, 15, '#3d4a5a', { font: N.FONT, w: 700 }); }
      else {
        E.fill(g, '#e9f1e2', 0, 108, w, 30);
        ['日', '月', '火', '水', '木', '金', '土'].forEach(function (yb, i) { E.ji(g, yb, (i + 0.5) * w / 7, 129, 13, i === 0 ? '#d24a4a' : i === 6 ? '#3d6fae' : '#4a5560', { font: N.FONT, w: 700, align: 'center' }); });
      }
      var d0 = 4, cw = w / 7, ch = 24;
      for (var dd = 1; dd <= 31; dd++) {
        var k = dd - 1 + d0, cx = (k % 7) * cw, cy = 142 + ((k / 7) | 0) * ch;
        g.fillStyle = k % 7 === 0 ? '#d24a4a' : k % 7 === 6 ? '#3d6fae' : '#444'; E.ji(g, String(dd), cx + 3, cy + 12, 10, g.fillStyle, { font: N.FONT, w: 700 });
        g.fillStyle = '#e6e3dc'; g.fillRect(cx, cy, cw, 1); g.fillRect(cx, cy, 1, ch);
        var m = MOJI.karenda_memo[dd]; if (m) { g.fillStyle = m === 'パパ' ? '#e0613a' : '#3d9ad0'; g.fillRect(cx + 2, cy + 14, cw - 4, 6); }
      }
    }, 1, true);
    A.add('jikanwari', 256, 224, function (g, w, h) {
      E.fill(g, '#fffef6', 0, 0, w, h); E.fill(g, '#8fd0ec', 0, 0, w, 30);
      E.ji(g, MOJI.jikanwari_dai, w / 2, 21, 15, '#24406a', { align: 'center' });
      var cw = (w - 30) / 5, ch = (h - 64) / 6;
      for (var i = 0; i < 5; i++) {
        E.ji(g, MOJI.jikanwari_you[i], 30 + i * cw + cw / 2, 50, 13, '#24406a', { align: 'center' });
        for (var j = 0; j < 6; j++) {
          var s = MOJI.jikanwari_ka[i][j]; if (!s) continue;
          var c = { '国': '#f6c0c0', '算': '#bfe0f4', '理': '#cfe8b8', '社': '#f6dfa8', '体': '#ffd0a0', '音': '#e3cff0', '図': '#f0d8c0', '英': '#c8ece4', '道': '#eee', '学': '#ddd', '総': '#e8e8c8' }[s] || '#eee';
          E.fill(g, c, 32 + i * cw, 58 + j * ch, cw - 4, ch - 3); E.ji(g, s, 30 + i * cw + cw / 2, 58 + j * ch + ch * 0.72, 13, '#333', { align: 'center' });
        }
      }
      for (var k = 0; k < 6; k++) E.ji(g, String(k + 1), 14, 58 + k * ch + ch * 0.72, 12, '#666', { align: 'center' });
    }, 1, true);
    A.add('koharu_e', 256, 192, function (g, w, h) {
      E.fill(g, '#ffffff', 0, 0, w, h);
      g.lineWidth = 5; g.lineCap = 'round';
      E.maru(g, 220, 34, 20, '#ffd24a');
      [[60, '#2f4a7a'], [110, '#d9a3a6'], [160, '#8fd0ec'], [200, '#f6a3b8']].forEach(function (p, i) {
        var s = i > 1 ? 0.75 : 1; g.strokeStyle = p[1];
        g.beginPath(); g.arc(p[0], 92 - (1 - s) * 30, 16 * s, 0, Math.PI * 2); g.stroke();
        g.beginPath(); g.moveTo(p[0], 108 - (1 - s) * 30); g.lineTo(p[0], 150); g.moveTo(p[0] - 18 * s, 125); g.lineTo(p[0] + 18 * s, 125); g.moveTo(p[0], 150); g.lineTo(p[0] - 12, 172); g.moveTo(p[0], 150); g.lineTo(p[0] + 12, 172); g.stroke();
      });
      g.strokeStyle = '#7fc06a'; g.beginPath(); g.moveTo(0, 180); g.lineTo(w, 178); g.stroke();
      g.font = hand(16, 700); g.fillStyle = '#e0613a'; g.textAlign = 'left'; g.fillText(MOJI.koharu_e, 12, 26);
    }, 1, true);
    A.add('papa_kami', 192, 256, function (g, w, h) {
      E.fill(g, '#fffbe6', 0, 0, w, h); E.ji(g, MOJI.papa_kami, w / 2, 30, 18, '#3d6fae', { align: 'center', font: N.FONT_TE });
      for (var dd = 1; dd <= 31; dd++) {
        var k = dd + 3, cx = (k % 7) * 26 + 6, cy = 50 + ((k / 7) | 0) * 36;
        E.ji(g, String(dd), cx + 10, cy + 20, 12, '#555', { align: 'center' });
        if (MOJI.papa_maru.indexOf(dd) >= 0) { g.strokeStyle = '#e0613a'; g.lineWidth = 2.5; g.beginPath(); g.arc(cx + 10, cy + 15, 11, 0, Math.PI * 2); g.stroke(); }
      }
    }, 1, true);
    A.add('sekaichizu', 256, 160, function (g, w, h) {
      E.fill(g, '#bfe4f2', 0, 0, w, h);
      g.fillStyle = '#9bd08a'; [[40, 50, 34, 26], [70, 100, 16, 30], [128, 46, 22, 18], [138, 90, 18, 30], [188, 52, 44, 26], [214, 116, 20, 12], [60, 30, 18, 10]].forEach(function (c) { g.beginPath(); g.ellipse(c[0], c[1], c[2], c[3], 0.3, 0, Math.PI * 2); g.fill(); });
      E.maru(g, 222, 62, 4, '#e05050');
      E.fill(g, '#ffffff', 0, 0, w, 20); E.ji(g, MOJI.sekaichizu, w / 2, 15, 13, '#24406a', { align: 'center' });
      g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.strokeRect(0, 0, w, h);
    }, 1, true);
    A.add('shoujou', 192, 144, function (g, w, h) {
      E.fill(g, '#fdf8e8', 0, 0, w, h); g.strokeStyle = '#d4a63a'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
      var sj = MOJI.shoujou_hon.split(/\s{2,}/);
      E.teji(g, MOJI.shoujou_dai, w / 2, 54, 24, '#7a4a20', { font: 'min', align: 'center', max: w - 40, kata: 0, yure: 0 });
      E.teji(g, sj[0], w / 2, 84, 14, '#5a4a3a', { font: 'min', align: 'center', max: w - 44, kata: 0, yure: 0 });
      E.teji(g, sj[1] || '', w / 2, 104, 14, '#5a4a3a', { font: 'min', align: 'center', max: w - 44, kata: 0, yure: 0 });
      E.maru(g, w - 40, h - 36, 12, '#e05050');
    }, 1, true);
    A.add('shashin', 256, 128, function (g, w, h) {
      var ps = [['#9fd3ef', '#3d8ac0', '#f2e2b8'], ['#cfe8f6', '#7fc06a', '#e0613a'], ['#ffd9a8', '#5aa0e0', '#ffffff']];
      for (var i = 0; i < 3; i++) {
        var x = i * 86 + 4; E.fill(g, '#ffffff', x, 8, 78, 112); E.fill(g, ps[i][0], x + 6, 14, 66, 70); E.fill(g, ps[i][1], x + 6, 64, 66, 20); E.fill(g, ps[i][2], x + 20 + i * 6, 46, 26, 18);
        g.strokeStyle = '#a07a50'; g.lineWidth = 5; g.strokeRect(x, 8, 78, 112);
      }
    }, 1, true);
    A.add('reshiito', 64, 128, function (g, w, h) {
      E.fill(g, '#fbfaf6', 0, 0, w, h); E.ji(g, 'レシート', w / 2, 16, 9, '#555', { align: 'center' });
      for (var i = 0; i < 9; i++) E.fill(g, '#9a968e', 8, 26 + i * 9, 20 + R() * 28, 2);
      E.fill(g, '#666', 8, 112, 48, 3);
      g.strokeStyle = 'rgba(0,0,0,0.12)'; g.strokeRect(0.5, 0.5, w - 1, h - 1);
    }, 1, true);
    A.add('kakeibo', 256, 176, function (g, w, h) {
      E.fill(g, '#fffef8', 0, 0, w, h); E.fill(g, '#d8d0c0', w / 2 - 2, 0, 4, h);
      E.fill(g, '#f6a3b8', 0, 0, w / 2 - 2, 22); E.ji(g, MOJI.kakeibo_dai, 64, 16, 13, '#ffffff', { align: 'center' });
      for (var i = 0; i < 12; i++) { E.fill(g, '#cfe0ea', 6, 30 + i * 12, w / 2 - 14, 1); E.fill(g, '#cfe0ea', w / 2 + 8, 30 + i * 12, w / 2 - 14, 1); }
      g.font = hand(9); g.fillStyle = '#3a4a6a'; g.textAlign = 'left';
      MOJI.kakeibo_gyou.forEach(function (s, i) { g.fillText(s, 8, 40 + i * 12); });
      g.strokeStyle = '#d04040'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(w / 2 + 14, 52); g.lineTo(w - 20, 70); g.stroke();
      g.fillStyle = '#3a4a6a'; g.fillText('ごうけい  ?', w / 2 + 14, 100);
    }, 1, true);
    A.add('dentaku', 96, 128, function (g, w, h) {
      E.fill(g, '#4a5560', 0, 0, w, h); E.fill(g, '#c8d4b8', 8, 8, w - 16, 26); E.ji(g, '3,874', w - 14, 28, 16, '#2a3a2a', { align: 'right' });
      for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { E.fill(g, j === 3 ? '#f3a85b' : '#e8ece8', 8 + i * 21, 44 + j * 20, 17, 15); }
    }, 1, true);
    A.add('nande', 256, 176, function (g, w, h) {
      E.fill(g, '#fffef8', 0, 0, w, h); E.fill(g, '#d8d0c0', w / 2 - 2, 0, 4, h);
      for (var i = 0; i < 13; i++) { E.fill(g, '#cfe0ea', 6, 22 + i * 12, w - 12, 1); }
      g.font = hand(12, 800); g.fillStyle = '#2f4a7a'; g.textAlign = 'left'; g.fillText(MOJI.nande_1, 8, 16);
      g.font = hand(10); g.fillStyle = '#333'; g.fillText(MOJI.nande_2, w / 2 + 8, 32); g.fillText(MOJI.nande_3, w / 2 + 8, 44);
      g.fillText('30 × 24 = 720', 10, 44); g.fillText('720 × 30 = 21,600', 10, 56);
      g.strokeStyle = '#e05050'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(48, 52, 46, 9, 0, 0, Math.PI * 2); g.stroke();
      g.fillText('?', w - 20, 80); g.fillText('コンビニ ...', w / 2 + 8, 70);
    }, 1, true);
    A.add('tablet', 192, 144, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#e9f6fb'); gr.addColorStop(1, '#cbe9f4'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      E.maru(g, 28, 34, 14, '#8fd0ec'); E.ji(g, '★', 28, 22, 12, '#f8d55a', { align: 'center' });
      MOJI.tablet.forEach(function (s, i) { E.kadomaru(g, 50, 16 + i * 30, 120, 24, 10); g.fillStyle = i === 2 ? '#ffffff' : '#ffffff'; g.fill(); E.ji(g, s, 58, 33 + i * 30, 12, '#2f4a7a'); });
    }, 1, true);
    A.add('kuro_gamen', 64, 64, function (g, w, h) { E.fill(g, '#1d2229', 0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.08)'; g.beginPath(); g.moveTo(10, 0); g.lineTo(30, 0); g.lineTo(0, 40); g.lineTo(0, 14); g.fill(); }, 1, true);
    A.add('sumaho', 96, 192, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1d2a44'); gr.addColorStop(1, '#3a3040'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 9; i++) E.maru(g, 8 + i * 10, 120 + Math.sin(i) * 6, 3, '#ffcf70');
      E.fill(g, '#2a2a30', 0, 140, w, 52); E.fill(g, '#6c7a8a', 10, 128, 60, 16);
      E.ji(g, MOJI.sumaho, w / 2, 22, 10, '#ffffff', { align: 'center' });
      E.maru(g, w / 2, h - 18, 9, '#e04848');
    }, 1, true);
    A.add('tv', 256, 160, function (g, w, h) { E.fill(g, '#1b1f25', 0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.07)'; g.beginPath(); g.moveTo(40, 0); g.lineTo(110, 0); g.lineTo(40, h); g.lineTo(-30, h); g.fill(); }, 1, true);
    A.add('sentakuki', 192, 192, function (g, w, h) {
      E.fill(g, '#f3f4f2', 0, 0, w, h); E.fill(g, '#dfe2e0', 0, 0, w, 34);
      E.maru(g, 30, 18, 6, '#8fd0ec'); E.fill(g, '#9aa3a8', 60, 12, 90, 10);
      E.maru(g, w / 2, 112, 66, '#c9ced0'); E.maru(g, w / 2, 112, 56, '#5a7f9a');
      g.save(); g.beginPath(); g.arc(w / 2, 112, 54, 0, Math.PI * 2); g.clip();
      [['#ffffff', 0.2], ['#2f4a7a', 1.6], ['#f6a3b8', 2.9], ['#8fd0ec', 4.2], ['#f8d55a', 5.3]].forEach(function (c) { g.fillStyle = c[0]; g.beginPath(); g.ellipse(w / 2 + Math.cos(c[1]) * 24, 112 + Math.sin(c[1]) * 24 + 10, 26, 14, c[1], 0, Math.PI * 2); g.fill(); });
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(w / 2 - 20, 90, 26, 12, -0.6, 0, Math.PI * 2); g.fill(); g.restore();
    }, 1, true);
    A.add('konro', 256, 128, function (g, w, h) {
      E.fill(g, '#2e3236', 0, 0, w, h);
      [[64, 54], [192, 54]].forEach(function (p) { E.maru(g, p[0], p[1], 40, '#45494e'); E.maru(g, p[0], p[1], 18, '#1e2124'); g.strokeStyle = '#6a6e72'; g.lineWidth = 4; for (var a = 0; a < 4; a++) { g.beginPath(); g.moveTo(p[0] + Math.cos(a * Math.PI / 2) * 14, p[1] + Math.sin(a * Math.PI / 2) * 14); g.lineTo(p[0] + Math.cos(a * Math.PI / 2) * 40, p[1] + Math.sin(a * Math.PI / 2) * 40); g.stroke(); } });
      E.fill(g, '#55595e', 0, h - 22, w, 22); E.maru(g, 40, h - 11, 7, '#c8ccd0'); E.maru(g, w - 40, h - 11, 7, '#c8ccd0');
    }, 1, true);
    A.add('shinku', 256, 128, function (g, w, h) {
      E.fill(g, '#cfd4d6', 0, 0, w, h); E.kadomaru(g, 18, 14, w - 36, h - 28, 16); g.fillStyle = '#a9b0b4'; g.fill();
      E.kadomaru(g, 26, 22, w - 52, h - 44, 12); g.fillStyle = '#bcc3c6'; g.fill(); E.maru(g, w / 2, h / 2 + 4, 8, '#7d868b');
    }, 1, true);
    A.add('tokei', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h); E.maru(g, 64, 64, 62, '#d8b07a'); E.maru(g, 64, 64, 54, '#fffdf6');
      g.fillStyle = '#444'; for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; g.fillRect(64 + Math.sin(a) * 46 - 2, 64 - Math.cos(a) * 46 - 2, 4, 4); }
      g.strokeStyle = '#333'; g.lineCap = 'round'; g.lineWidth = 5; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + 22, 64 - 14); g.stroke();
      g.lineWidth = 3; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 - 8, 64 - 38); g.stroke(); E.maru(g, 64, 64, 5, '#e05050');
    }, 1, true);
    A.add('eakon', 256, 96, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fbfbf8'); gr.addColorStop(1, '#e3e4e0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      E.fill(g, '#cfd1cc', 10, h - 26, w - 20, 16); E.fill(g, '#b8bbb6', 10, h - 20, w - 20, 2); E.maru(g, w - 30, 22, 3, '#7fd06a');
    }, 1, true);
    A.add('hako_tabemono', 128, 64, function (g, w, h) { E.fill(g, '#e8c89a', 0, 0, w, h); E.fill(g, '#ffffff', 10, 14, w - 20, 36); E.ji(g, MOJI.hako[0], w / 2, 40, 18, '#e0613a', { align: 'center', font: N.FONT_TE }); }, 1, true);
    A.add('hako_kurashi', 128, 64, function (g, w, h) { E.fill(g, '#e8c89a', 0, 0, w, h); E.fill(g, '#ffffff', 10, 14, w - 20, 36); E.ji(g, MOJI.hako[1], w / 2, 40, 18, '#3d8ac0', { align: 'center', font: N.FONT_TE }); }, 1, true);
    A.add('hako_sonota', 128, 64, function (g, w, h) { E.fill(g, '#e8c89a', 0, 0, w, h); E.fill(g, '#ffffff', 10, 14, w - 20, 36); E.ji(g, MOJI.hako[2], w / 2, 40, 18, '#4b8a6a', { align: 'center', font: N.FONT_TE }); }, 1, true);
    A.add('dan', 64, 64, function (g, w, h) { E.fill(g, '#d9b98c', 0, 0, w, h); E.fill(g, 'rgba(120,80,40,0.2)', 0, h / 2 - 2, w, 4); }, 0.4);
    A.add('gomi', 192, 64, function (g, w, h) {
      ['#5aa0d8', '#f0c040', '#7fb86a'].forEach(function (c, i) { E.fill(g, c, i * 64 + 2, 0, 60, h); E.fill(g, '#ffffff', i * 64 + 8, 22, 48, 20); E.ji(g, MOJI.gomi[i], i * 64 + 32, 37, 11, '#333', { align: 'center' }); });
    }, 1, true);
    A.add('fukuro', 128, 160, function (g, w, h) { E.fill(g, '#e9dcc0', 0, 0, w, h); E.fill(g, '#c9524a', 0, 50, w, 30); E.ji(g, MOJI.fukuro, w / 2, 72, 14, '#ffffff', { align: 'center' }); }, 1, true);
    A.add('hedate', 192, 384, function (g, w, h) {
      E.fill(g, '#e8e6df', 0, 0, w, h); g.strokeStyle = '#b8b4aa'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
      E.fill(g, '#ffffff', 26, 120, w - 52, 90); g.strokeStyle = '#d04040'; g.lineWidth = 2; g.strokeRect(26, 120, w - 52, 90);
      E.ji(g, MOJI.hedate_1, w / 2, 148, 11, '#c03030', { align: 'center', max: w - 60 }); E.ji(g, MOJI.hedate_2, w / 2, 168, 11, '#c03030', { align: 'center', max: w - 60 });
      E.ji(g, MOJI.hedate_3, w / 2, 194, 8, '#444', { align: 'center' });
    }, 1, true);
    A.add('hatch', 128, 128, function (g, w, h) {
      for (var i = -8; i < 16; i++) { g.fillStyle = i % 2 ? '#f0c030' : '#2a2a2a'; g.beginPath(); g.moveTo(i * 12, 0); g.lineTo(i * 12 + 12, 0); g.lineTo(i * 12 + 12 + h, h); g.lineTo(i * 12 + h, h); g.fill(); }
      E.fill(g, '#9aa0a4', 12, 12, w - 24, h - 24); E.ji(g, MOJI.hatch, w / 2, h / 2 + 6, 15, '#c03030', { align: 'center' });
    }, 1, true);
    A.add('omocha', 256, 96, function (g, w, h) {
      E.fill(g, '#7a5a3e', 0, 0, w, h);
      E.maru(g, 40, 70, 30, '#e05050'); E.fill(g, '#5aa0e0', 80, 40, 40, 50); E.fill(g, '#f8d55a', 126, 52, 34, 40); E.maru(g, 186, 64, 28, '#f6a3b8'); E.maru(g, 178, 50, 9, '#f6a3b8'); E.maru(g, 196, 50, 9, '#f6a3b8'); E.fill(g, '#7fc06a', 216, 30, 30, 60);
    }, 1, true);
    A.add('ehon', 256, 96, function (g, w, h) { hon(g, w, h, 83); }, 1, true);
    A.add('randoseru', 128, 128, function (g, w, h) { E.fill(g, '#2f4a7a', 0, 0, w, h); E.kadomaru(g, 6, 6, w - 12, h * 0.7, 22); g.fillStyle = '#3a5a90'; g.fill(); E.fill(g, '#c8a040', w / 2 - 8, h * 0.62, 16, 14); E.fill(g, '#8fd0ec', 10, h * 0.85, w - 20, 5); }, 1, true);
    A.add('hoshi', 64, 64, function (g, w, h) { g.clearRect(0, 0, w, h); g.font = '700 54px ' + N.FONT; g.fillStyle = '#fffbe0'; g.textAlign = 'center'; g.fillText('★', w / 2, 52); }, 1, true);
    A.add('koushi_kage', 128, 128, function (g, w, h) {
      for (var i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,0.075)'; E.kadomaru(g, i * 1.6, i * 1.6, w - i * 3.2, h - i * 3.2, 6); g.fill(); }
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,0.85)';
      for (var x = 12; x < w; x += 26) g.fillRect(x, 0, 3, h);
      g.globalCompositeOperation = 'source-over';
    }, 1, true);
    A.add('kaigan_mado', 128, 128, function (g, w, h) { E.fill(g, '#ffffff', 0, 0, w, h); }, 1, true);
    function fukuKage(g, w, h) { g.globalCompositeOperation = 'source-atop'; var gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(0,0,0,0.05)'); gr.addColorStop(0.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.07)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(0,0,0,0.06)'; g.lineWidth = 1.5; for (var i = 0; i < 3; i++) { g.beginPath(); g.moveTo(w * (0.35 + i * 0.12), h * 0.3); g.lineTo(w * (0.32 + i * 0.13), h * 0.95); g.stroke(); } g.globalCompositeOperation = 'source-over'; }
    A.add('f_tshirt', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.beginPath();
      g.moveTo(40, 6); g.quadraticCurveTo(64, 20, 88, 6); g.lineTo(124, 26); g.lineTo(110, 52); g.lineTo(96, 44); g.lineTo(96, 124); g.lineTo(32, 124); g.lineTo(32, 44); g.lineTo(18, 52); g.lineTo(4, 26); g.closePath(); g.fill();
      fukuKage(g, w, h);
    }, 1, true);
    A.add('f_towel', 64, 128, function (g, w, h) { g.clearRect(0, 0, w, h); E.fill(g, '#ffffff', 2, 2, w - 4, h - 4); E.fill(g, 'rgba(0,0,0,0.08)', 2, h - 22, w - 4, 6); E.fill(g, 'rgba(0,0,0,0.08)', 2, 16, w - 4, 6); fukuKage(g, w, h); }, 1, true);
    A.add('f_wanpi', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.beginPath();
      g.moveTo(44, 4); g.quadraticCurveTo(64, 16, 84, 4); g.lineTo(104, 18); g.lineTo(96, 40); g.lineTo(90, 36); g.lineTo(116, 124); g.lineTo(12, 124); g.lineTo(38, 36); g.lineTo(32, 40); g.lineTo(24, 18); g.closePath(); g.fill();
      fukuKage(g, w, h); E.fill(g, 'rgba(255,255,255,0.0)', 0, 0, 1, 1);
    }, 1, true);
    A.add('f_pants', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.beginPath();
      g.moveTo(24, 6); g.lineTo(104, 6); g.lineTo(112, 122); g.lineTo(72, 122); g.lineTo(64, 50); g.lineTo(56, 122); g.lineTo(16, 122); g.closePath(); g.fill(); fukuKage(g, w, h);
    }, 1, true);
    A.add('f_apron', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.beginPath();
      g.moveTo(44, 4); g.lineTo(84, 4); g.lineTo(88, 40); g.lineTo(110, 46); g.lineTo(104, 124); g.lineTo(24, 124); g.lineTo(18, 46); g.lineTo(40, 40); g.closePath(); g.fill();
      g.globalCompositeOperation = 'source-atop'; E.fill(g, 'rgba(0,0,0,0.08)', 30, 76, 68, 26); g.globalCompositeOperation = 'source-over'; fukuKage(g, w, h);
    }, 1, true);
    A.add('f_kutsushita', 32, 64, function (g, w, h) { g.clearRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(6, 2); g.lineTo(22, 2); g.lineTo(22, 44); g.lineTo(30, 56); g.lineTo(14, 62); g.lineTo(6, 48); g.closePath(); g.fill(); }, 1, true);
    A.add('f_boushi', 64, 64, function (g, w, h) { g.clearRect(0, 0, w, h); E.maru(g, 32, 34, 22, '#ffffff'); E.fill(g, '#ffffff', 2, 40, 60, 10); }, 1, true);
    A.add('happa', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h); var r = N.rand(91);
      for (var i = 0; i < 26; i++) {
        var x = 20 + r() * 88, y = 16 + r() * 96, a = r() * Math.PI * 2, s = 10 + r() * 10;
        g.fillStyle = r() < 0.5 ? '#5f9e4c' : '#7cb861'; g.beginPath(); g.ellipse(x, y, s, s * 0.45, a, 0, Math.PI * 2); g.fill();
        g.strokeStyle = 'rgba(40,80,30,0.4)'; g.beginPath(); g.moveTo(x - Math.cos(a) * s, y - Math.sin(a) * s); g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); g.stroke();
      }
    }, 1, true);
    A.add('koinobori', 128, 48, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.fillStyle = '#e05050'; g.beginPath(); g.moveTo(0, 8); g.lineTo(w - 20, 6); g.lineTo(w, h / 2 - 8); g.lineTo(w - 20, h - 6); g.lineTo(0, h - 8); g.lineTo(14, h / 2); g.closePath(); g.fill();
      E.maru(g, 18, h / 2, 7, '#ffffff'); E.maru(g, 18, h / 2, 3, '#222'); g.strokeStyle = 'rgba(255,255,255,0.6)'; for (var i = 0; i < 4; i++) { g.beginPath(); g.arc(40 + i * 16, h / 2, 9, -1, 1); g.stroke(); }
    }, 1, true);
  };
})();
