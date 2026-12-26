(function () {
  'use strict';
  var N = window.HZ.naka, SN = N.shoutengai, E = N.e;
  var B = { uriba: 1, chuubou: 2, ura: 4, kyuukei: 8, souko1: 16, souko2: 32, souko_e: 64, souko_n: 128 };
  var SW = { uriba: 0, chuubou: 1, ura: 2, case_: 3, kyuukei: 4, souko: 5 };
  var HINA_E = ['kazoku', 'papa_asa', 'melon_dekirumade', 'quiz', 'egao', 'osusume', 'arigatou', 'sora',
    'gentei_ojiichan', 'gentei_uoasa', 'gentei_shougakusei', 'gentei_gakusei', 'gentei_kiiro', 'gentei_akachan', 'gentei_ame'];
  var HINA_IMG = N.hinaImg = N.hinaImg || {};
  (window.HZ.junbi = window.HZ.junbi || []).push(Promise.all(HINA_E.map(function (n) {
    return new Promise(function (res) { var im = new Image(); im.onload = function () { HINA_IMG[n] = im; res(); }; im.onerror = function () { console.warn('陽菜の絵が読めない', n); res(); }; im.src = 'naka/hina_e/' + n + '.jpg'; });
  })));
  var SEN_PAL = ['#e8602a', '#2f8fd0', '#e0a020', '#4aa04a', '#d84a8c'];
  function senHash(str) { var h = 7; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 100003; return h + 1; }
  function nagisaJi(g, s, x, y, fs, o) { o = o || {}; E.teji(g, s, x, y, fs, o.iro || '#2a2420', { font: 'te', w: 600, futo: Math.max(0.6, fs * 0.06), align: o.align || 'center', max: o.max, kata: 0.035, yure: 0.05, seed: o.seed }); }
  function FD(A_, s, o) {
    o = o || {}; var str = String(s), key = 'fs:' + str + (o.iro || '') + (o.w || '') + (o.h || '') + (o.sty || '');
    if (A_.r[key]) return key;
    var w = o.w || 128, h = o.h || 64, print = !!o.ji || /消火|手洗い|階段|5月/.test(str);
    A_.add(key, w, h, function (g) {
      E.fill(g, o.ji ? o.ji : '#fbf8ee', 0, 0, w, h); E.tsubu(g, w, h, 80, '#c8bfa8', 0.25, 1, 3);
      var L = str.split('\n'), fs = o.fs || Math.min(h * 0.58 / L.length, w * 0.86 / Math.max(1, L[0].length)), sd = senHash(str);
      L.forEach(function (li, i) {
        var yy = h / 2 + (i - (L.length - 1) / 2) * fs * 1.12;
        if (o.sty === 'hina') E.teji(g, li, w / 2, yy, fs, SEN_PAL[(sd + i) % 5], { font: 'maru', w: 800, align: 'center', max: w * 0.9, kata: 0.07, yure: 0.08, seed: sd + i });
        else if (print) E.teji(g, li, w / 2, yy, fs, o.iro || '#c0302a', { font: 'maru', w: 800, align: 'center', max: w * 0.9, kata: 0, yure: 0 });
        else nagisaJi(g, li, w / 2, yy, fs, { max: w * 0.9, seed: sd + i });
      });
    }, 1, true);
    return key;
  }
  function osusumeBoard(A_) {
    var key = 'hina_osusume_board'; if (A_.r[key]) return key;
    A_.add(key, 192, 82, function (g, w, h) {
      E.fill(g, '#fffdf4', 0, 0, w, h); E.tsubu(g, w, h, 70, '#d8cdb0', 0.22, 1, 3); E.fill(g, '#f3d0dc', 0, 0, w, 5);
      var C = ['#e8602a', '#2f8fd0', '#d84a8c'];
      function hj(t, y, fs, c, sd) { E.teji(g, t, 16, y, fs, c, { font: 'maru', w: 800, max: 112, kata: 0.08, yure: 0.09, seed: sd }); }
      hj('きょうの おすすめ', 19, 14, C[0], 811);
      hj('メロンパン', 39, 14, C[1], 812);
      hj('サクサク だよ!', 54, 12, C[2], 813);
      hj('200円', 68, 12, C[1], 814);
      g.fillStyle = '#e8b868'; g.beginPath(); g.ellipse(152, 46, 24, 18, 0, 0, 7); g.fill();
      g.lineCap = 'round'; g.lineWidth = 3; g.strokeStyle = C[0]; g.beginPath(); g.ellipse(152, 46, 24, 18, 0, 0, 7); g.stroke();
      g.strokeStyle = '#b8803a'; g.lineWidth = 2; g.beginPath(); g.moveTo(140, 38); g.quadraticCurveTo(146, 44, 142, 52); g.moveTo(152, 34); g.quadraticCurveTo(158, 46, 152, 58); g.moveTo(164, 38); g.quadraticCurveTo(170, 44, 164, 52); g.stroke();
      E.maru(g, 128, 20, 3.5, C[2]); E.maru(g, 176, 18, 3, C[1]);
    }, 1, true);
    return key;
  }
  function moyou(A, SAI_LV) {
    if (SAI_LV >= 1 && N.panYukaKabe) N.panYukaKabe(A, SAI_LV);
    else A.add('yuka_terra', 128, 128, function (g, w, h) { E.tile(g, w, h, 4, 4, '#c98f6a', '#a8785c', 0.1, 21); E.tsubu(g, w, h, 300, '#7a5040', 0.15, 1, 2); }, 1.2);
    A.add('yuka_kyuu', 128, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#d9bf94', koi: 'rgba(120,80,40,0.16)', ita: 6, yoko: true, seed: 5, tsugime: true }); E.tsubu(g, w, h, 160, '#8a6a44', 0.1, 1, 6); }, 1.2);
    A.add('yuka_souko', 128, 128, function (g, w, h) { E.tile(g, w, h, 8, 8, '#c4bfb0', '#aaa598', 0.06, 11); E.tsubu(g, w, h, 360, '#7a766a', 0.1, 1, 12); }, 1.2);
    if (!(SAI_LV >= 1 && N.panYukaKabe)) A.add('kabe_pan', 128, 128, function (g, w, h) { E.fill(g, '#f6ead2', 0, 0, w, h); E.tsubu(g, w, h, 800, '#d8c4a0', 0.3, 1, 5); }, 1.0);
    A.add('kokuban_pan', 512, 320, function (g, w, h) {
      E.fill(g, '#8a6a48', 0, 0, w, h); E.fill(g, '#2f4a3a', 14, 14, w - 28, h - 28);
      E.fill(g, 'rgba(255,255,255,0.05)', 14, 14, w - 28, 40);
      E.teji(g, '本日のパン', w / 2, 56, 46, 'rgba(248,244,230,0.93)', { font: 'te', w: 600, align: 'center', kata: 0.03, yure: 0.04, seed: 701 });
      E.fill(g, 'rgba(248,244,230,0.5)', 60, 84, w - 120, 3);
      var L = [['メロンパン', '200'], ['あんパン', '160'], ['カレーパン', '220'], ['クロワッサン', '180'], ['しょくパン 1きん', '380']];
      L.forEach(function (it, i) {
        var yy = 112 + i * 34;
        E.teji(g, it[0], 44, yy, 29, i === 4 ? '#f8c8d4' : '#f2ecd8', { font: 'te', w: 600, max: w - 230, kata: 0.03, yure: 0.04, seed: 710 + i });
        E.teji(g, it[1] + '円', w - 150, yy, 29, '#f6e6a0', { font: 'te', w: 600, kata: 0.03, yure: 0.04, seed: 730 + i });
      });
      E.maru(g, w - 62, h - 40, 12, '#e8b8a0'); E.maru(g, w - 62, h - 43, 7, '#f6e6c0'); E.maru(g, w - 96, h - 36, 7, '#f0c060'); E.fill(g, '#f6e6c0', w - 34, h - 56, 3, 12); E.fill(g, '#f6e6c0', w - 39, h - 51, 13, 3);
    }, 1, true);
    A.add('yotei', 128, 160, function (g, w, h) { E.fill(g, '#fbfaf4', 0, 0, w, h); nagisaJi(g, '焼きの予定', w / 2, 19, 14, { seed: 741 }); for (var i = 0; i < 7; i++) { E.fill(g, 'rgba(60,60,60,0.25)', 10, 32 + i * 17, w - 20, 1); nagisaJi(g, (6 + i) + ':00', 13, 41 + i * 17, 10, { align: 'left', seed: 742 + i }); E.fill(g, ['#f0c060', '#e8a080', '#a0c8e0'][i % 3], 50, 37 + i * 17, 20 + (i * 13) % 50, 8); } }, 1, true);
    A.add('pop_arigatou', 128, 64, function (g, w, h) { E.fill(g, '#fff4d0', 0, 0, w, h); nagisaJi(g, 'ありがとう', w / 2, h * 0.34, 22, { iro: '#8a5a2a', seed: 751 }); nagisaJi(g, 'ございます', w / 2, h * 0.72, 22, { iro: '#8a5a2a', seed: 752 }); }, 1, true);
    A.add('waribiki_20', 96, 48, function (g, w, h) { E.fill(g, '#d8302a', 0, 0, w, h); E.fill(g, '#fff4d0', 3, 3, w - 6, 2); E.fill(g, '#fff4d0', 3, h - 5, w - 6, 2); nagisaJi(g, '20円引', w / 2, h / 2 + 1, 26, { iro: '#fffaf0', max: w * 0.88, seed: 762 }); }, 1, true);
    A.add('waribiki_50', 96, 48, function (g, w, h) { E.fill(g, '#d8302a', 0, 0, w, h); E.fill(g, '#fff4d0', 3, 3, w - 6, 2); E.fill(g, '#fff4d0', 3, h - 5, w - 6, 2); nagisaJi(g, '50円引', w / 2, h / 2 + 1, 26, { iro: '#fffaf0', max: w * 0.88, seed: 765 }); }, 1, true);
    A.add('nefuda', 64, 32, function (g, w, h) { E.fill(g, '#fffdf6', 0, 0, w, h); E.fill(g, '#e8c27a', 0, 0, w, 5); nagisaJi(g, '120円', w / 2, h / 2 + 3, 14, { max: w * 0.86, seed: 771 }); }, 1, true);
    A.add('note', 64, 64, function (g, w, h) { E.fill(g, '#fbf8ee', 0, 0, w, h); for (var i = 0; i < 9; i++) E.fill(g, 'rgba(90,120,170,0.35)', 0, 8 + i * 6.5, w, 1); E.fill(g, 'rgba(220,80,80,0.5)', 10, 0, 1, h); for (var j = 0; j < 6; j++) E.fill(g, 'rgba(50,50,60,0.55)', 14, 12 + j * 6.5, 14 + (j * 17) % 36, 2); }, 1, true);
    A.add('pc_gamen', 64, 48, function (g, w, h) { E.fill(g, '#2a3a4a', 0, 0, w, h); E.fill(g, '#cfe0ea', 4, 4, w - 8, h - 8); for (var i = 0; i < 5; i++) E.fill(g, 'rgba(40,80,120,0.5)', 8, 10 + i * 6, 20 + (i * 11) % 30, 2.5); }, 1, true);
    A.add('apron', 64, 96, function (g, w, h) { E.fill(g, '#8a5a3a', 0, 0, w, h); E.fill(g, '#7a4a2e', 0, h * 0.55, w, 3); E.fill(g, '#9a6a48', w * 0.25, h * 0.6, w * 0.5, h * 0.22); E.teji(g, 'はる', w / 2, h * 0.32, 14, '#f2e2c4', { font: 'maru', w: 800, align: 'center', kata: 0, yure: 0 }); }, 1, true);
    HINA_E.forEach(function (n) {
      A.add('hina_' + n, 240, 320, function (g, w, h) {
        E.fill(g, '#fbf9f2', 0, 0, w, h);
        if (HINA_IMG[n]) g.drawImage(HINA_IMG[n], 0, 0, w, h);
        else { g.fillStyle = 'rgba(120,110,90,0.25)'; for (var l = 0; l < 6; l++) g.fillRect(24, 40 + l * 40, w - 48 - (l % 2) * 40, 8); }
      }, 1, true);
    });
    A.add('hina_e', 96, 72, function (g, w, h) { E.fill(g, '#fffef8', 0, 0, w, h); E.fill(g, '#a8d8f0', 0, 0, w, h * 0.45); E.fill(g, '#3a8ac0', 0, h * 0.45, w, h * 0.2); E.maru(g, w * 0.78, h * 0.22, 8, '#f8c030'); E.fill(g, '#e8e0d0', w * 0.15, h * 0.4, 10, 26); E.fill(g, '#d83a3a', w * 0.15, h * 0.32, 10, 8); E.fill(g, '#c08a5a', w * 0.45, h * 0.62, 30, 14); E.ji(g, 'ひな', w - 14, h - 8, 9, '#c0466a', { align: 'center', font: N.FONT_TE }); }, 1, true);
    A.add('oven_mado', 64, 32, function (g, w, h) { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a2a22'); gr.addColorStop(1, '#a8582a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); E.fill(g, 'rgba(255,190,110,0.6)', 6, h * 0.55, w - 12, 5); }, 1, true);
    A.add('garasu_kirei', 32, 32, function (g, w, h) { E.fill(g, '#dfe8ec', 0, 0, w, h); E.fill(g, 'rgba(255,255,255,0.35)', 0, 0, w, 3); }, 1, true);
    A.add('kona', 64, 64, function (g, w, h) { E.fill(g, '#efe6d2', 0, 0, w, h); E.fill(g, '#c8b8a0', 0, h * 0.62, w, 3); E.teji(g, '小麦粉', w / 2, h * 0.38, 13, '#5a6a8a', { font: 'maru', w: 800, align: 'center', kata: 0, yure: 0 }); E.teji(g, '25kg', w / 2, h * 0.8, 9, '#8a7a6a', { font: 'maru', w: 700, align: 'center', kata: 0, yure: 0 }); }, 1, true);
  }
  N.heya.shoutengai_bakery = SN.nido(function (S) {
    var SAI_LV = N.saibu(S.o);
    SN.atlas(S); moyou(S.A, SAI_LV);
    if (SAI_LV >= 1 && N.panSaibuMoyou) N.panSaibuMoyou(S.A, SAI_LV);
    var M = SN.mise(S, 'shoutengai_bakery'), R = N.rand(3307), A = S.A;
    var MENU = [
      { id: 'an', n: 'あんパン', p: 160, kind: 0 }, { id: 'melon', n: 'メロンパン', p: 200, kind: 1 }, { id: 'bag', n: 'バゲット', p: 280, kind: 2 },
      { id: 'den', n: 'デニッシュ', p: 220, kind: 3 }, { id: 'roll', n: 'ロールパン', p: 130, kind: 4 }, { id: 'don', n: 'ドーナツ', p: 150, kind: 5 },
      { id: 'curry', n: 'カレーパン', p: 220, kind: 6 }, { id: 'croi', n: 'クロワッサン', p: 180, kind: 7 }, { id: 'shoku', n: 'しょくパン', p: 380, kind: 8 },
      { id: 'rusk', n: 'ラスク', p: 250, kind: -1 }, { id: 'yaki', n: '焼きがし', p: 300, kind: -1 }, { id: 'cake', n: 'ショートケーキ', p: 380, kind: -1 }, { id: 'sand', n: 'サンドイッチ', p: 320, kind: -1 }
    ];
    var MENUBY = {}; MENU.forEach(function (m) { MENUBY[m.id] = m; });
    function nefudaKey(id) {
      var m = MENUBY[id], key = 'nf_' + id;
      if (!A.r[key]) A.add(key, 160, 80, function (g, w, h) {
        E.fill(g, '#fffdf6', 0, 0, w, h); E.fill(g, '#e8c27a', 0, 0, w, 7); E.tsubu(g, w, h, 60, '#d8cdb0', 0.25, 1, 3);
        nagisaJi(g, m.n, w / 2 + 10, 29, m.n.length > 6 ? 18 : 22, { max: w - 50, seed: senHash(m.n) });
        nagisaJi(g, m.p + '円', w / 2 + 10, 58, 28, { seed: senHash(m.n) + 1 });
        E.maru(g, 17, 56, 10, '#e0a860'); E.maru(g, 17, 53, 4, '#f6e6c0'); E.fill(g, '#8a5a2a', 6, 69, 22, 2);
      }, 1, true);
      return key;
    }
    var kU = S.heya(B.uriba, 'uriba'), kC = S.heya(B.chuubou, 'chuubou'), kR = S.heya(B.ura, 'ura');
    var SAI = (SAI_LV >= 1 && N.panSaibu) ? N.panSaibu(SAI_LV, { B: B, SW: SW }) : null;
    if (SAI) { var tama0 = M.tama; M.tama = function (k, u, yy, v, a, b, c, o) { if (o && o.n >= 6 && o.n <= 10 && a < 0.1 && c < 0.2) { var q = {}; for (var z in o) q[z] = o[z]; q.n = SAI.pan_n; o = q; } return tama0(k, u, yy, v, a, b, c, o); }; }
    var J = SN, ASAHIRU = J.AKARUI, YUU = J.YUU | J.TASO, YORU = J.YORU, NOTYORU = J.AKARUI | J.YUU | J.TASO;
    function y(a) { return (R() - 0.5) * 2 * (a || 0.02); }
    var pn_ = 0;
    function patch(k, u, v, w, d, c, a, rz) { M.men(k, u, 0.0033 + (pn_++ % 6) * 0.0004, v, w, d, 'ue', { c: c, a: Math.min(0.55, a * 1.9), mat: 'tr', t: 'wa', rz: rz || 0 }); }
    function kabeSimi(k, u, yy, v, w, h, muki, c, a) { M.men(k, u, yy, v, w, h, muki, { c: c, a: a, mat: 'tr', t: 'wa' }); }
    function PN(Mx, k, u, yb, v, Rx, o) {
      o = o || {}; var s = o.s || 1, jm = o.jm, r = Rx();
      if (o.kind === 7) { SN.pan(Mx, k, u, yb, v, function () { return 0.93; }, o); return; }
      if (o.kind === 8) { SN.pan(Mx, k, u, yb, v, function () { return 0.78; }, o); return; }
      if (o.kind == null && r < 0.4) { SN.pan(Mx, k, u, yb, v, Rx, o); return; }
      var ry = o.ry != null ? o.ry : Rx() * 3, k2 = o.kind != null ? o.kind : (Rx() * 7) | 0;
      if (k2 === 0) {
        M.tama(k, u, yb + 0.034 * s, v, 0.056 * s, 0.04 * s, 0.056 * s, { c: '#c8863e', n: 9, jm: jm });
        M.tama(k, u, yb + 0.07 * s, v, 0.014 * s, 0.006 * s, 0.014 * s, { c: '#f4ead2', n: 5, jm: jm });
      } else if (k2 === 1) {
        M.tama(k, u, yb + 0.034 * s, v, 0.06 * s, 0.042 * s, 0.06 * s, { c: '#e6c860', n: 9, jm: jm });
        for (var g3 = -1; g3 <= 1; g3++) {
          var go = g3 * 0.026 * s, f = Math.sqrt(1 - Math.pow(g3 * 0.026 / 0.06, 2));
          M.tama(k, u, yb + 0.034 * s, v + go, 0.061 * s * f, 0.0435 * s * f, 0.0035 * s, { c: '#c49a38', n: 10, jm: jm });
          M.tama(k, u + go, yb + 0.034 * s, v, 0.0035 * s, 0.0435 * s * f, 0.061 * s * f, { c: '#c49a38', n: 10, jm: jm });
        }
      } else if (k2 === 2) {
        M.tama(k, u, yb + 0.03 * s, v, 0.032 * s, 0.03 * s, 0.17 * s, { c: '#c58a46', n: 8, jm: jm, ry: ry });
        for (var q = -1; q <= 1; q++) M.tama(k, u + Math.sin(ry) * q * 0.07 * s, yb + 0.056 * s, v + Math.cos(ry) * q * 0.07 * s, 0.016 * s, 0.006 * s, 0.03 * s, { c: '#ecd08e', n: 5, jm: jm, ry: ry + 0.9 });
      } else if (k2 === 3) {
        M.box(k, u - 0.05 * s, u + 0.05 * s, yb, yb + 0.03 * s, v - 0.05 * s, v + 0.05 * s, { c: '#e6bd72', jm: jm, sita: 0.15 });
        M.tama(k, u, yb + 0.03 * s, v, 0.026 * s, 0.014 * s, 0.026 * s, { c: Rx() < 0.5 ? '#cc3a3a' : '#e0a030', n: 6, jm: jm });
      } else if (k2 === 4) {
        M.tama(k, u - 0.03 * s, yb + 0.028 * s, v, 0.03 * s, 0.026 * s, 0.062 * s, { c: '#d4924a', n: 8, jm: jm, ry: ry });
        M.tama(k, u + 0.03 * s, yb + 0.028 * s, v + 0.012 * s, 0.03 * s, 0.026 * s, 0.062 * s, { c: '#c8843e', n: 8, jm: jm, ry: ry });
      } else if (k2 === 5) {
        M.tsutsu(k, u, yb, v, 0.052 * s, 0.032 * s, { c: '#c58a46', n: 10, jm: jm });
        M.tsutsu(k, u, yb + 0.032 * s, v, 0.05 * s, 0.006 * s, { c: Rx() < 0.5 ? '#f0a8bc' : '#6a4030', n: 10, jm: jm });
        M.tsutsu(k, u, yb + 0.034 * s, v, 0.016 * s, 0.006 * s, { c: '#46342a', n: 6, jm: jm });
      } else {
        M.tama(k, u, yb + 0.034 * s, v, 0.04 * s, 0.034 * s, 0.075 * s, { c: '#b27636', n: 9, jm: jm, ry: ry });
        M.tama(k, u + 0.012 * s, yb + 0.062 * s, v, 0.012 * s, 0.006 * s, 0.018 * s, { c: '#e0b66a', n: 5, jm: jm, ry: ry });
      }
    }
    var PAPER = ['#f6efe0', '#f4d8d8', '#d8e6f0', '#f2e6b8'], kg_ = 0;
    function KG(Mx, k, u, yb, v, w, d, c) {
      SN.kago(Mx, k, u, yb, v, w, d, c);
      var cc = c || '#b98a52', h = 0.062;
      M.men(k, u, yb + 0.0135, v, w - 0.04, d - 0.04, 'ue', { c: PAPER[kg_++ % 4] });
      M.box(k, u - w / 2 - 0.006, u + w / 2 + 0.006, yb + h - 0.008, yb + h + 0.006, v - d / 2 - 0.006, v - d / 2 + 0.02, { c: '#d6aa6c', sita: 0.1 });
      M.box(k, u - w / 2 - 0.006, u + w / 2 + 0.006, yb + h - 0.008, yb + h + 0.006, v + d / 2 - 0.02, v + d / 2 + 0.006, { c: '#d6aa6c', sita: 0.1 });
      M.box(k, u - w / 2 - 0.006, u - w / 2 + 0.02, yb + h - 0.008, yb + h + 0.006, v - d / 2, v + d / 2, { c: '#d6aa6c', sita: 0.1 });
      M.box(k, u + w / 2 - 0.02, u + w / 2 + 0.006, yb + h - 0.008, yb + h + 0.006, v - d / 2, v + d / 2, { c: '#d6aa6c', sita: 0.1 });
    }
    function nedate(k, u, yb, v, muki, jm) {
      M.box(k, u - 0.004, u + 0.004, yb, yb + 0.03, v - 0.004, v + 0.004, { c: '#6a5a4a', kado: 0 });
      M.men(k, u, yb + 0.045, v, 0.09, 0.05, muki, { t: 'nefuda', jm: jm });
    }
    var ru = M.heya(kU, 'uriba', { yuka: 'yuka_terra', kabe: 'kabe_pan', habaki: '#9a6a44' });
    if (SAI) kU.kado = 0.01;
    M.box(kU, 0.3, 4.9, 0, 0.92, 0.09, 0.115, { t: 'ki_yoko', c: '#ffffff', sita: 0.08 });
    M.box(kU, 0.3, 4.85, 0, 0.92, 7.165, 7.19, { t: 'ki_yoko', c: '#ffffff', sita: 0.08 });
    M.box(kU, 0.3, 4.9, 0.92, 0.96, 0.08, 0.13, { c: '#8a5a3a' }); M.box(kU, 0.3, 4.85, 0.92, 0.96, 7.15, 7.2, { c: '#8a5a3a' });
    [1.3, 3.0, 4.6].forEach(function (u) { M.box(kU, u - 0.07, u + 0.07, 2.52, 2.7, 0.06, 7.22, { t: 'ki_koi', c: '#ffffff', sita: 0.1 }); });
    [[1.9, 2.8], [1.9, 4.6], [3.9, 6.0]].forEach(function (p) {
      M.box(kU, p[0] - 0.005, p[0] + 0.005, 2.05, 2.52, p[1] - 0.005, p[1] + 0.005, { c: '#3a3a3a' });
      M.tsutsu(kU, p[0], 2.02, p[1], 0.06, 0.1, { c: '#3a3a3a', r2: 0.035, n: 10 });
      M.tama(kU, p[0], 1.86, p[1], 0.13, 0.13, 0.13, { c: '#f6ead2', n: SAI ? 24 : 10 });
      M.tama(kU, p[0], 1.86, p[1], 0.07, 0.07, 0.07, { c: '#fff2d0', e: 2 + SW.uriba, n: 6 });
      M.lamp(p[0], 1.8, p[1], '#ffd9a8', 4.2, 0.95, 'uriba', B.uriba);
    });
    M.mado(-0.6, 1.8, 3.6, 'shoumen', 7.5, 1.0, B.uriba);
    M.mado(2.1, 1.7, -0.9, 'kado', 6.0, 1.0, B.uriba);
    var KAGO_MENU = [['an', 'melon', 'curry'], ['croi', 'bag', 'den'], ['roll', 'shoku', 'don'], ['melon', 'an', 'croi']];
    [[1.85, 2.95], [4.45, 5.55]].forEach(function (vv, ti) {
      var u0 = 1.2, u1 = 1.95, v0 = vv[0], v1 = vv[1], hh = 0.82;
      M.box(kU, u0, u1, hh - 0.05, hh, v0, v1, { t: 'ki_akarui', c: '#ffffff', sita: 0.1 });
      M.box(kU, u0 + 0.06, u1 - 0.06, 0.12, hh - 0.05, v0 + 0.06, v1 - 0.06, { t: 'ki_koi', c: '#ffffff', sita: 0.2 });
      M.box(kU, u0 + 0.04, u1 - 0.04, 0, 0.12, v0 + 0.04, v1 - 0.04, { c: '#6a4a30' });
      M.kage(kU, u0 - 0.08, u1 + 0.08, v0 - 0.08, v1 + 0.08, 0.3);
      for (var c = 0; c < 2; c++) for (var r = 0; r < 3; r++) {
        var ku = u0 + 0.19 + c * 0.37, kv = v0 + 0.19 + r * 0.36;
        KG(M, kU, ku, hh, kv, 0.34, 0.32);
        var mid = KAGO_MENU[ti * 2 + c][r];
        var kk7 = MENUBY[mid].kind, nag = (kk7 === 2 || kk7 === 7 || kk7 === 8);
        var SP = nag ? [[-0.075, 0], [0.075, 0]] : [[-0.075, -0.075], [0.075, -0.075], [-0.075, 0.075], [0.075, 0.075]];
        SP.forEach(function (sp) {
          PN(M, kU, ku + sp[0], hh + 0.012, kv + sp[1], R, { jm: ASAHIRU | YUU, kind: kk7, ry: 0, s: kk7 === 2 ? 0.82 : (kk7 === 6 || kk7 === 4 ? 0.9 : 1) });
        });
        M.men(kU, ku - 0.19, hh + 0.085, kv - 0.02, 0.15, 0.075, 'mae', { t: nefudaKey(mid), jm: NOTYORU });
        M.box(kU, ku - 0.19 + 0.0008, ku - 0.19 + 0.006, hh + 0.0475, hh + 0.1225, kv - 0.02 - 0.075, kv - 0.02 + 0.075, { c: '#f1e8d0', kado: 0 });
      }
      M.men(kU, u0 - 0.003, hh - 0.25, (v0 + v1) / 2, 0.42, 0.18, 'mae', { t: ti ? FD(A, 'やきたて', { iro: '#c0502a' }) : osusumeBoard(A), jm: NOTYORU });
    });
    M.box(kU, 2.85, 3.85, 0, 0.88, 5.95, 7.2, { t: { mae: 'ki_yoko', s: 'ki_koi', ue: 'ki_akarui' }, c: '#ffffff', sita: 0.15 });
    M.box(kU, 2.8, 3.9, 0.88, 0.93, 5.9, 7.24, { t: 'ki_akarui', c: '#ffffff', sita: 0.05 });
    M.box(kU, 3.3, 3.7, 0.93, 1.15, 6.6, 6.95, { c: '#5a5e62', sita: 0.1 });
    M.box(kU, 3.25, 3.55, 1.15, 1.32, 6.62, 6.92, { c: '#3a3e42', ryd: 0 }); M.men(kU, 3.55 + 0.003, 1.24, 6.77, 0.22, 0.12, 'oku', { c: '#8ac8a0', e: 2 + SW.case_ });
    M.box(kU, 2.95, 3.2, 0.93, 1.03, 6.2, 6.55, { c: '#e8dcc0' });
    M.box(kU, 2.97, 3.21, 0.93, 1.1, 7.0, 7.15, { c: '#f2ece0' });
    M.box(kU, 2.85, 3.65, 0, 0.62, 4.25, 5.88, { t: { mae: 'ki_yoko', s: 'ki_koi' }, c: '#ffffff', sita: 0.15 });
    M.box(kU, 2.87, 3.63, 0.62, 0.64, 4.27, 5.86, { c: '#f4f2ec', e: 0.25 });
    M.box(kU, 2.85, 2.89, 0.64, 1.12, 4.25, 5.88, { t: 'garasu', fit: true, c: '#ffffff', mat: 'tr', a: 0.12 });
    M.box(kU, 2.89, 3.65, 1.1, 1.13, 4.25, 5.88, { t: 'garasu', c: '#ffffff', mat: 'tr', a: 0.1 });
    M.box(kU, 3.61, 3.65, 0.64, 1.12, 4.25, 5.88, { c: '#c9ccc9' });
    M.box(kU, 2.85, 3.65, 1.12, 1.15, 4.25, 4.29, { c: '#b9bcbd' }); M.box(kU, 2.85, 3.65, 1.12, 1.15, 5.84, 5.88, { c: '#b9bcbd' });
    for (var s = 0; s < 7; s++) {
      var su = 3.1 + (s % 2) * 0.22, sv = 4.45 + s * 0.2;
      if (s % 3 === 0) { M.box(kU, su - 0.05, su + 0.05, 0.645, 0.72, sv - 0.06, sv + 0.06, { c: '#fbf3e0', jm: NOTYORU }); M.box(kU, su - 0.05, su + 0.05, 0.72, 0.735, sv - 0.06, sv + 0.06, { c: '#e8607a', jm: NOTYORU }); }
      else { M.box(kU, su - 0.06, su + 0.06, 0.645, 0.69, sv - 0.04, sv + 0.04, { c: '#f4e8c0', jm: NOTYORU }); M.box(kU, su - 0.06, su + 0.06, 0.69, 0.71, sv - 0.04, sv + 0.04, { c: '#7ab05a', jm: NOTYORU }); }
    }
    M.lamp(3.25, 0.9, 5.0, '#fff4e0', 1.4, 0.6, 'case_', B.uriba);
    M.kage(kU, 2.75, 3.95, 4.2, 7.28, 0.3);
    M.men(kU, 3.6, 1.85, 7.16, 1.15, 0.72, 'minami', { t: 'kokuban_pan' });
    SN.tana(M, kU, 0.5, 3.4, 6.85, 7.2, 1.55, 3, { c: '#ffffff', t: 'ki_akarui' });
    var TANA_MENU = [['shoku', 'roll', 'rusk', 'yaki'], ['croi', 'don', 'den', 'bag'], ['an', 'melon', 'curry', 'croi']];
    for (var d = 1; d <= 3; d++) {
      var yy = d === 1 ? 0.08 : (d - 1) * 1.5 / 3 + 0.0;
      yy = [0.42, 0.92, 1.42][d - 1];
      for (var tt = 0; tt < 4; tt++) {
        var tu = 0.75 + tt * 0.68;
        M.box(kU, tu - 0.3, tu + 0.3, yy, yy + 0.015, 6.92, 7.16, { c: '#c9ccc9', sita: 0.1 });
        var tmid = TANA_MENU[d - 1][tt], tk = MENUBY[tmid].kind;
        for (var b = 0; b < 4; b++) PN(M, kU, tu - 0.21 + b * 0.14 + y(0.02), yy + 0.015, 7.04 + y(0.03), R, { jm: b < 1 ? (ASAHIRU | YUU) : ASAHIRU, s: 0.95, kind: tk >= 0 ? tk : null });
      }
    }
    SN.tana(M, kU, 4.05, 4.6, 0.9, 2.5, 1.25, 3, { c: '#ffffff', t: 'ki_koi', ura: 'oku' });
    var SHELF_MENU = [['an', 'melon', 'curry'], ['croi', 'roll', 'don'], ['shoku', 'den', 'bag']];
    var WARI = { '0,1': 'waribiki_50', '0,2': 'waribiki_20' };
    [0.38, 0.78, 1.18].forEach(function (yy2, di) {
      for (var kk = 0; kk < 3; kk++) {
        var kv = 1.15 + kk * 0.5, smid = SHELF_MENU[di][kk];
        KG(M, kU, 4.33, yy2, kv, 0.4, 0.38, '#a87a48');
        var m = di === 2 ? 1 : 2 + (kk % 2);
        for (var q = 0; q < m + 1; q++) PN(M, kU, 4.33 + y(0.09), yy2 + 0.012, kv + y(0.09), R, { jm: q < m ? NOTYORU : ASAHIRU, kind: MENUBY[smid].kind });
        M.men(kU, 4.11, yy2 + 0.085, kv - 0.02, 0.15, 0.075, 'mae', { t: nefudaKey(smid), jm: NOTYORU });
        M.box(kU, 4.1108, 4.116, yy2 + 0.0475, yy2 + 0.1225, kv - 0.095, kv + 0.055, { c: '#f1e8d0', kado: 0 });
        var wt = WARI[di + ',' + kk];
        if (wt) {
          M.men(kU, 4.11, yy2 + 0.1625, kv - 0.02, 0.14, 0.07, 'mae', { t: wt, jm: YUU });
          M.box(kU, 4.1108, 4.116, yy2 + 0.1275, yy2 + 0.1975, kv - 0.09, kv + 0.05, { c: '#f1d8d0', kado: 0, jm: YUU });
        }
      }
    });
    M.men(kU, 4.04, 1.42, 1.7, 0.5, 0.16, 'mae', { t: FD(A, 'パン いろいろ', { w: 160, h: 40, iro: '#8a5a2a' }) });
    M.men(kU, 4.043, 1.42, 1.7, 0.5, 0.16, 'mae', { c: '#efe8d8' });
    M.box(kU, 0.62, 3.58, 0.98, 1.02, 0.07, 0.48, { t: 'ki_akarui', c: '#ffffff', sita: 0.1 });
    M.box(kU, 0.62, 3.58, 0.85, 0.98, 0.07, 0.1, { c: '#8a5a3a' });
    [0.7, 3.5].forEach(function (u) { M.box(kU, u - 0.03, u + 0.03, 0, 0.98, 0.4, 0.46, { c: '#6a4a30' }); });
    SN.isu(M, kU, 1.4, 0.75, { h: 0.68, c: '#b85a3a' }); SN.isu(M, kU, 2.7, 0.75, { h: 0.68, c: '#b85a3a' });
    M.men(kU, 2.0, 1.025, 0.28, 0.3, 0.22, 'ue', { t: 'hina_e', ry: 0.2 });
    M.box(kU, 2.4, 2.48, 1.02, 1.12, 0.22, 0.3, { c: '#e8e0d0' }); M.tsutsu(kU, 2.75, 1.02, 0.3, 0.035, 0.09, { c: '#f4f0e6', n: 8 });
    M.hizashi(kU, [[0.7, 0.002, 0.5], [3.5, 0.002, 0.5], [3.9, 0.002, 2.1], [1.1, 0.002, 2.1]], '#fff0c8', J.ASA | J.HIRU);
    M.hizashi(kU, [[0.7, 0.002, 0.5], [3.5, 0.002, 0.5], [4.4, 0.002, 2.6], [1.6, 0.002, 2.6]], '#ffb070', J.YUU);
    M.box(kU, 0.45, 0.95, 0, 0.82, 4.7, 5.2, { t: 'ki_koi', c: '#ffffff', sita: 0.15 });
    for (var tr = 0; tr < 6; tr++) M.box(kU, 0.5, 0.9, 0.82 + tr * 0.012, 0.832 + tr * 0.012, 4.75, 5.15, { c: tr % 2 ? '#e8e0cc' : '#d8ccb0' });
    M.tsutsu(kU, 0.7, 0.9, 5.1, 0.04, 0.14, { c: '#c8ccd0', n: 8 });
    M.box(kU, 0.22, 1.2, 0, 0.01, 2.8, 4.4, { c: '#5a4a3e', sita: 0 });
    M.men(kU, 0.2, 1.45, 4.3, 0.18, 0.24, 'oku', { t: FD(A, '焼きたて\n11:00\n15:00', { w: 64, h: 88, iro: '#7a4a2a' }) });
    M.men(kU, 0.197, 1.45, 4.3, 0.18, 0.24, 'oku', { c: '#efe8d8' });
    M.box(kU, 0.5, 1.0, 1.4, 1.75, 7.18, 7.2, { c: '#8a5a3a' });
    M.tsutsu(kU, 0.45, 0, 0.45, 0.14, 0.32, { c: '#c8a070', n: 10 }); M.tama(kU, 0.45, 0.62, 0.45, 0.24, 0.32, 0.24, { c: '#5f8f4f', n: 8 });
    M.box(kU, 4.99, 5.01, 0.95, 2.1, 1.0, 3.6, { t: 'garasu', c: '#ffffff', mat: 'tr', a: 0.18 });
    M.box(kU, 4.975, 5.025, 0.95, 2.1, 2.28, 2.32, { c: '#c9ccc9' });
    [[5.47, 6.02], [6.04, 6.58]].forEach(function (p) { M.box(kU, 4.99, 5.02, 0.35, 1.45, p[0], p[1], { t: 'ki_koi', c: '#ffffff', sita: 0.1 }); M.box(kU, 4.985, 5.025, 1.05, 1.3, p[0] + 0.06, p[1] - 0.06, { t: 'garasu', c: '#ffffff', mat: 'tr', a: 0.25 }); });
    patch(kU, 1.0, 3.6, 1.5, 1.3, '#f2cfa8', 0.2); patch(kU, 2.0, 4.2, 1.6, 1.0, '#f2cfa8', 0.18); patch(kU, 1.4, 2.2, 1.0, 1.4, '#f2cfa8', 0.14, 0.3);
    patch(kU, 0.7, 1.2, 1.4, 1.6, '#5a3020', 0.14); patch(kU, 3.3, 2.0, 1.2, 1.6, '#5a3020', 0.12, 0.4); patch(kU, 4.6, 4.2, 0.8, 1.6, '#5a3020', 0.16);
    patch(kU, 0.5, 6.6, 1.0, 1.4, '#5a3020', 0.2); patch(kU, 2.2, 6.7, 1.6, 0.9, '#5a3020', 0.14); patch(kU, 4.3, 6.2, 1.4, 1.4, '#5a3020', 0.16);
    patch(kU, 2.6, 1.0, 1.2, 0.6, '#c27a52', 0.12, 0.2);
    [[0.55, 3.3], [0.78, 3.62], [1.0, 3.28], [1.25, 3.7]].forEach(function (p, i) { patch(kU, p[0], p[1], 0.14, 0.09, '#fffaf0', 0.36, i ? 0.3 : -0.2); });
    M.men(kU, 1.7, 0.0041, 1.2, 0.3, 0.006, 'ue', { c: '#6a4030', a: 0.55, mat: 'tr', rz: 0.4 });
    M.men(kU, 3.2, 0.0041, 3.1, 0.22, 0.006, 'ue', { c: '#6a4030', a: 0.5, mat: 'tr', rz: -0.9 });
    kabeSimi(kU, 0.2, 1.1, 2.62, 0.3, 0.7, 'oku', '#b49872', 0.28); kabeSimi(kU, 0.2, 1.1, 4.58, 0.3, 0.7, 'oku', '#b49872', 0.28);
    kabeSimi(kU, 1.4, 1.12, 0.14, 1.4, 0.9, 'kita', '#c8b48a', 0.18); kabeSimi(kU, 4.4, 1.5, 7.17, 1.2, 1.1, 'minami', '#d8c498', 0.22);
    [[1.9, 2.8], [1.9, 4.6], [3.9, 6.0]].forEach(function (p) { M.tsutsu(kU, p[0], 2.5, p[1], 0.07, 0.03, { c: '#efe6d0', n: 10 }); });
    [[1.85, 2.95], [4.45, 5.55]].forEach(function (vv, ti) {
      var u0 = 1.2, u1 = 1.95;
      M.box(kU, u0 - 0.012, u1 + 0.012, 0.8, 0.84, vv[0] - 0.012, vv[1] + 0.012, { t: 'ki_akarui', c: '#f4e2c0', sita: 0.12 });
      M.box(kU, u0 + 0.05, u1 - 0.05, 0.4, 0.425, vv[0] + 0.05, vv[1] - 0.05, { t: 'ki_koi', c: '#ffffff', sita: 0.15 });
      for (var z = 0; z < 4; z++) M.box(kU, u0 + 0.12 + z * 0.19, u0 + 0.14 + z * 0.19, 0.12, 0.4, vv[0] + 0.05, vv[0] + 0.07, { c: '#8a5a3a', kado: 0.004 });
    });
    M.box(kU, 3.28, 3.52, 0.93, 0.945, 5.96, 6.34, { c: '#2f6aa8', sita: 0.1 });
    M.tsutsu(kU, 3.4, 0.945, 6.12, 0.05, 0.012, { c: '#d8d4cc', n: 8 }); M.tsutsu(kU, 3.4, 0.957, 6.12, 0.04, 0.004, { c: '#b8b4aa', n: 8 });
    M.tsutsu(kU, 3.22, 0.93, 6.5, 0.028, 0.08, { c: '#c0342a', n: 8 }); M.tsutsu(kU, 3.22, 1.01, 6.5, 0.02, 0.012, { c: '#e8d8a0', n: 6 });
    M.box(kU, 3.4, 3.52, 0.93, 1.0, 6.98, 7.18, { c: '#efe3c8', sita: 0.12 });
    for (var pb = 0; pb < 3; pb++) M.box(kU, 3.58 + pb * 0.02, 3.72 + pb * 0.02, 0.93 + pb * 0.07, 1.0 + pb * 0.07, 6.98, 7.18, { c: ['#f2e8d0', '#e8d6b4', '#f4efe4'][pb], sita: 0.12 });
    M.tsutsu(kU, 3.6, 0.93, 6.3, 0.03, 0.035, { c: '#e8e0d0', n: 8 });
    M.tsutsu(kU, 3.6, 0.965, 6.3, 0.012, 0.012, { c: '#c8a040', n: 6 });
    M.box(kU, 3.0, 3.1, 0.93, 1.03, 5.95, 5.99, { c: '#f4dcb0', sita: 0.05 }); M.men(kU, 2.995, 0.99, 5.97, 0.1, 0.07, 'mae', { t: 'pop_arigatou', jm: YUU });
    [4.25, 4.8, 5.35, 5.86].forEach(function (v) { M.box(kU, 2.84, 2.88, 0.64, 1.14, v - 0.014, v + 0.014, { c: '#b9bcbd', kado: 0.004 }); });
    M.box(kU, 2.82, 2.86, 0, 0.06, 4.25, 5.88, { c: '#4a3a30', sita: 0.1 });
    for (var dr = 0; dr < 3; dr++) { M.box(kU, 2.825, 2.85, 0.28, 0.32, 4.45 + dr * 0.5, 4.75 + dr * 0.5, { c: '#c8ccd0', kado: 0.003 }); M.box(kU, 2.85, 2.853, 0.1, 0.55, 4.28 + dr * 0.5, 4.28 + dr * 0.5 + 0.004, { c: '#5a3a28', kado: 0 }); }
    M.box(kU, 2.89, 3.61, 0.9, 0.915, 4.27, 5.86, { t: 'garasu', c: '#ffffff', mat: 'tr', a: 0.16, kado: 0 });
    kU.kawari('!xmas');
    for (var s2 = 0; s2 < 6; s2++) {
      var cu = 3.12 + (s2 % 2) * 0.25, cv = 4.5 + s2 * 0.2;
      M.tsutsu(kU, cu, 0.915, cv, 0.075, 0.003, { c: '#fbf8f0', n: 12, jm: NOTYORU });
      PN(M, kU, cu, 0.918, cv, R, { jm: NOTYORU, kind: [1, 3, 0][(s2 / 2 | 0) % 3], ry: 0, s: 1.05 });
    }
    kU.kawari();
    [[4.45, 'melon'], [4.95, 'sand'], [5.45, 'den']].forEach(function (q) { M.men(kU, 2.9, 0.7, q[0], 0.15, 0.075, 'mae', { t: nefudaKey(q[1]), jm: NOTYORU }); M.men(kU, 2.9034, 0.7375, q[0], 0.15, 0.075, 'mae', { c: '#f1e8d0' }); });
    for (var bd = 0; bd < 3; bd++) {
      var by = [0.42, 0.92, 1.42][bd];
      for (var bk = 0; bk < 5; bk++) M.box(kU, 0.52 + bk * 0.7, 0.55 + bk * 0.7, by - 0.1, by, 6.9, 7.18, { c: '#6a4a30', kado: 0.004 });
      M.box(kU, 0.5, 3.4, by - 0.012, by + 0.008, 6.86, 6.9, { c: '#e0b878', kado: 0.003 });
      for (var nf = 0; nf < 4; nf++) M.men(kU, 0.75 + nf * 0.68, by + 0.06, 6.892, 0.14, 0.07, 'minami', { t: nefudaKey(TANA_MENU[bd][nf]), jm: NOTYORU });
    }
    [0.38, 0.78, 1.18].forEach(function (yy3) { M.box(kU, 4.0, 4.06, yy3 - 0.02, yy3 + 0.01, 0.9, 2.5, { c: '#d6aa6c', kado: 0.003 }); });
    M.box(kU, 4.15, 4.9, 1.55, 2.05, 0.075, 0.1, { c: '#8a5a3a', kado: 0.01 }); M.men(kU, 4.525, 1.8, 0.103, 0.67, 0.42, 'kita', { c: '#c89a68' });
    [['#f4ecd0', 4.3, 1.9, 0.16, 0.2], ['#f2b8c8', 4.5, 1.7, 0.14, 0.12], ['#cfe6f0', 4.62, 1.86, 0.12, 0.17], ['#f6e08a', 4.74, 1.68, 0.1, 0.12], ['#e8f0d0', 4.4, 1.64, 0.12, 0.1]].forEach(function (n, i) { M.men(kU, n[1], n[2], 0.1035 + i * 0.0004, n[3], n[4], 'kita', { c: n[0], rz: (i - 2) * 0.05 }); M.men(kU, n[1], n[2] + n[4] / 2 - 0.01, 0.105 + i * 0.0004, 0.016, 0.016, 'kita', { c: '#d03a3a' }); });
    M.men(kU, 2.8, 1.62, 7.16, 0.18, 0.1, 'minami', { t: FD(A, 'ご自由に どうぞ', { w: 128, h: 48, iro: '#7a4a2a' }) });
    var GABYOU = ['#c8564e', '#5279b0', '#d4b048', '#5e9a6e', '#cf7f9c'], hinaNo = 0;
    var GSG = { mae: 1, oku: -1, minami: -1 };
    function hinaHaru(k, n, u, y, v, w, muki, rz, o) {
      var h = w * 4 / 3, r = rz || 0, oo = { t: 'hina_' + n, rz: r, sita: 0 };
      if (o) for (var q in o) if (q !== 'ins') oo[q] = o[q];
      M.men(k, u, y, v, w, h, muki, oo);
      var dn = muki === 'oku' ? 1 : -1, sg = GSG[muki] || 1, col = GABYOU[hinaNo++ % GABYOU.length];
      var cs = Math.cos(r), sn = Math.sin(r * sg), ins = (o && o.ins) || 0.009, pr = 0.0065;
      [[-1, 1], [1, 1]].forEach(function (p) {
        var a = p[0] * (w / 2 - ins), b = p[1] * (h / 2 - ins), dx = a * cs - b * sn, dy = a * sn + b * cs;
        var po = { c: col, n: 6 };
        if (o && o.jm != null) po.jm = o.jm;
        if (muki === 'minami') M.tama(k, u + dx, y + dy, v + dn * 0.003, pr, pr, 0.0032, po);
        else M.tama(k, u + dn * 0.003, y + dy, v + dx, 0.0032, pr, pr, po);
      });
    }
    [['kazoku', 3.86, 1.37, -0.04], ['papa_asa', 4.17, 1.41, 0.03], ['melon_dekirumade', 4.48, 1.36, -0.02], ['quiz', 4.79, 1.4, 0.05], ['egao', 5.1, 1.37, -0.03]].forEach(function (q) {
      hinaHaru(kU, q[0], 4.935, q[2], q[1], 0.24, 'mae', q[3]);
    });
    (function () {
      var eu = 1.22, ev = 4.95;
      [[-0.21], [0.21]].forEach(function (q) { M.box(kU, eu + 0.01, eu + 0.04, 0, 1.5, ev + q[0] - 0.015, ev + q[0] + 0.015, { c: '#8a5a3a' }); });
      M.box(kU, eu + 0.18, eu + 0.21, 0, 1.4, ev - 0.015, ev + 0.015, { c: '#7a4a30' });
      M.box(kU, eu - 0.04, eu + 0.04, 0.9, 0.93, ev - 0.23, ev + 0.23, { c: '#8a5a3a' });
      M.box(kU, eu + 0.005, eu + 0.02, 0.93, 1.42, ev - 0.19, ev + 0.19, { c: '#c9a070' });
      hinaHaru(kU, 'osusume', eu - 0.002, 1.16, ev, 0.3, 'mae', 0.0);
    })();
    hinaHaru(kU, 'arigatou', 0.218, 2.42, 3.6, 0.27, 'oku', 0.03, { ins: 0.006 });
    var GENTEI = { ojiichan: 6.68, shougakusei: 6.68, kiiro: 6.68, ame: 6.68, uoasa: 6.36, gakusei: 6.36, akachan: 6.36 };
    Object.keys(GENTEI).forEach(function (g2, i) {
      kU.kawari('gentei_' + g2);
      hinaHaru(kU, 'gentei_' + g2, 2.843, 0.55, GENTEI[g2], 0.24, 'mae', [0.03, -0.03][i % 2]);
    });
    kU.kawari(Object.keys(GENTEI).map(function (g2) { return 'gentei_' + g2; }).join('|'));
    M.box(kU, 2.92, 3.22, 0.93, 1.0, 6.6, 6.95, { c: '#c9a274', sita: 0.15, kado: 0.01 });
    for (var rb = 0; rb < 5; rb++) M.box(kU, 2.96 + (rb % 2) * 0.12, 3.06 + (rb % 2) * 0.12, 0.97 + (rb >> 1) * 0.015, 1.05 + (rb >> 1) * 0.015, 6.64 + (rb % 3) * 0.1, 6.73 + (rb % 3) * 0.1, { c: ['#f4e6c8', '#efe0c0', '#f6ead6'][rb % 3], sita: 0.12, kado: 0.01 });
    kU.kawari();
    kU.kawari('xmas');
    (function () {
      var XR = N.rand(1225), tu = 0.56, tv = 2.18, BC = ['#fff1c8', '#fff1c8', '#ff5a4a', '#ffd25a', '#fff1c8', '#7ac8ff'];
      M.tsutsu(kU, tu, 0, tv, 0.14, 0.2, { c: '#b8323a', n: 10, r2: 0.16 });
      M.tsutsu(kU, tu, 0.2, tv, 0.162, 0.03, { c: '#e8c060', n: 10 });
      M.tsutsu(kU, tu, 0.2, tv, 0.03, 0.14, { c: '#6a4a30', n: 6 });
      var dan = [[0.3, 0.34, 0.42], [0.55, 0.27, 0.38], [0.78, 0.19, 0.34], [0.99, 0.11, 0.27]];
      dan.forEach(function (d, i) { M.tsutsu(kU, tu, d[0], tv, d[1], d[2], { c: ['#2c6a40', '#30704a', '#2c6a40', '#357a4c'][i], r2: 0, n: 12, sita: 0.35 }); });
      M.tama(kU, tu, 1.29, tv, 0.06, 0.06, 0.02, { c: '#ffd25a', e: 2 + SW.uriba, n: 6 });
      for (var i = 0; i < 46; i++) {
        var t = i / 46, h = 0.34 + t * 0.9, r = 0.33 * (1 - t) + 0.04, a = t * 5.5 * Math.PI * 2;
        M.tama(kU, tu + Math.cos(a) * r, h, tv + Math.sin(a) * r, 0.02, 0.02, 0.02, { c: BC[i % BC.length], e: 2 + SW.uriba, n: 4 });
      }
      for (var j = 0; j < 12; j++) {
        var tj = (j + 0.5) / 12, hj = 0.36 + tj * 0.8, rj = 0.3 * (1 - tj) + 0.04, aj = j * 2.4 + XR();
        M.tama(kU, tu + Math.cos(aj) * rj, hj, tv + Math.sin(aj) * rj, 0.032, 0.032, 0.032, { c: ['#c8303a', '#e8b84a', '#c8303a', '#f4f0e8'][j % 4], n: 6 });
      }
      M.kage(kU, tu - 0.3, tu + 0.3, tv - 0.3, tv + 0.3, 0.3);
      var Y2 = 0.918;
      [[4.48, 0.15], [4.84, 0.11]].forEach(function (s, si) {
        var sv = s[0], L = s[1];
        M.tama(kU, 3.22, Y2 + 0.012, sv, 0.058, 0.02, L, { c: '#b8834e', n: 14, jm: NOTYORU });
        M.tama(kU, 3.22, Y2 + 0.03, sv, 0.056, 0.05, L * 0.97, { c: '#fbf7ee', n: 14, jm: NOTYORU });
        M.tama(kU, 3.245, Y2 + 0.068, sv, 0.03, 0.03, L * 0.82, { c: '#fffdf6', n: 12, jm: NOTYORU });
        if (si === 1) {
          var cx = 3.07, cv = sv + 0.1;
          M.tsutsu(kU, cx, Y2, cv, 0.062, 0.016, { c: '#fbf7ee', n: 12, jm: NOTYORU });
          M.tsutsu(kU, cx, Y2 + 0.002, cv, 0.052, 0.0155, { c: '#e9c98a', n: 12, jm: NOTYORU });
          var FR = ['#e8b030', '#c8343a', '#4a8a3a', '#e8b030', '#c8343a', '#4a8a3a', '#8a4a2a'];
          for (var f = 0; f < 9; f++) { var af = f * 2.4, rf = 0.012 + (f % 3) * 0.013; M.tama(kU, cx + Math.cos(af) * rf, Y2 + 0.018, cv + Math.sin(af) * rf, 0.007, 0.003, 0.007, { c: FR[f % FR.length], n: 4, jm: NOTYORU }); }
        }
      });
      var rv = 5.24;
      M.tsutsu(kU, 3.25, 0.915, rv, 0.15, 0.003, { c: '#fbf8f0', n: 12, jm: NOTYORU });
      for (var k = 0; k < 9; k++) { var ak = k / 9 * Math.PI * 2; M.tama(kU, 3.25 + Math.cos(ak) * 0.085, Y2 + 0.022, rv + Math.sin(ak) * 0.085, 0.036, 0.026, 0.036, { c: k % 2 ? '#c8864a' : '#d89a58', n: 6, jm: NOTYORU }); }
      [0, 2.1, 4.2].forEach(function (q) { M.tama(kU, 3.25 + Math.cos(q) * 0.085, Y2 + 0.05, rv + Math.sin(q) * 0.085, 0.012, 0.012, 0.012, { c: '#c0303a', n: 4, jm: NOTYORU }); M.tama(kU, 3.25 + Math.cos(q + 0.3) * 0.085, Y2 + 0.047, rv + Math.sin(q + 0.3) * 0.085, 0.022, 0.007, 0.012, { c: '#3a7a3a', n: 4, jm: NOTYORU, ry: q }); });
      var sv2 = 5.6;
      M.tsutsu(kU, 3.25, 0.915, sv2, 0.11, 0.003, { c: '#fbf8f0', n: 12, jm: NOTYORU });
      for (var p = 0; p < 5; p++) { var ap = p / 5 * Math.PI * 2; M.tama(kU, 3.25 + Math.sin(ap) * 0.045, Y2 + 0.02, sv2 + Math.cos(ap) * 0.045, 0.026, 0.022, 0.06, { c: '#e0a860', n: 6, jm: NOTYORU, ry: ap }); }
      M.tama(kU, 3.25, Y2 + 0.035, sv2, 0.04, 0.02, 0.04, { c: '#fbf3dc', n: 6, jm: NOTYORU });
      M.men(kU, 2.93, 0.955, 4.67, 0.17, 0.065, 'mae', { t: FD(A, 'シュトーレン', { w: 128, h: 48, iro: '#2f6a3e' }), jm: NOTYORU });
      M.men(kU, 2.93, 0.955, 5.42, 0.17, 0.065, 'mae', { t: FD(A, 'クリスマスのパン', { w: 128, h: 48, iro: '#b8323a' }), jm: NOTYORU });
      for (var g = 0; g < 20; g++) { var gv = 4.3 + g * 0.08; M.tama(kU, 2.875, 1.135 - Math.sin(g / 19 * Math.PI) * 0.02, gv, 0.016, 0.014, 0.034, { c: g % 2 ? '#24583a' : '#2f6a40', n: 5, ry: (g % 3 - 1) * 0.5 }); if (g % 4 === 1) M.tama(kU, 2.865, 1.13, gv, 0.011, 0.011, 0.011, { c: '#d0303a', n: 4 }); }
    })();
    kU.kawari();
    if (SAI) { SAI.uriba(kU, M, ru, { B: B, SW: SW }); kU.kado = 0; }
    var STN = SAI ? 'stain_pan' : 'stain';
    if (SAI) kC.kado = 0.008;
    M.heya(kC, 'chuubou', { yuka: SAI ? 'yuka_hai_pan' : 'yuka_hai', kabe: SAI ? 'tile_pan' : 'tile_shiro', habaki: '#c8c8c0' });
    SN.keikou(M, kC, 6.2, 7.6, 3.6, 2.7, SW.chuubou); SN.keikou(M, kC, 7.9, 9.3, 3.6, 2.7, SW.chuubou);
    M.lamp(7.0, 2.3, 3.6, '#f4f8ff', 5.5, 1.0, 'chuubou', B.chuubou); M.lamp(9.0, 2.3, 3.6, '#f4f8ff', 4.5, 0.8, 'chuubou', B.chuubou);
    M.mado(4.6, 1.5, 2.3, 'uriba_kara', 3.5, 0.5, B.chuubou);
    M.box(kC, 6.0, 7.6, 0, 1.86, 6.45, 7.2, { t: STN, c: '#ffffff', sita: 0.2 });
    for (var od = 0; od < 3; od++) {
      var oy = 0.35 + od * 0.5;
      M.box(kC, 6.1, 7.5, oy, oy + 0.4, 6.42, 6.45, { c: '#7a7e82', sita: 0.1 });
      M.men(kC, 6.8, oy + 0.22, 6.415, 1.0, 0.2, 'minami', { t: 'oven_mado', e: od === 1 ? 0.6 : 0.3 });
      M.box(kC, 6.25, 7.35, oy + 0.06, oy + 0.09, 6.36, 6.4, { c: '#d8dadc' });
    }
    M.box(kC, 6.0, 7.6, 1.86, 1.95, 6.42, 7.22, { c: '#9a9ea2' }); M.box(kC, 7.35, 7.55, 1.5, 1.8, 6.4, 6.43, { c: '#3a4a3a' });
    M.lamp(6.8, 0.9, 6.0, '#ffb070', 1.8, 0.5, null, B.chuubou);
    M.box(kC, 7.8, 8.6, 0, 1.9, 6.5, 7.2, { t: STN, c: '#ffffff', sita: 0.2 }); M.box(kC, 7.85, 8.55, 0.3, 1.75, 6.47, 6.5, { t: 'garasu_kirei', c: '#f0e8d8', mat: 'tr', a: 0.4 });
    M.box(kC, 8.8, 9.5, 0, 0.75, 6.4, 7.1, { c: '#e8e4dc', sita: 0.2 }); M.box(kC, 9.05, 9.45, 0.75, 1.5, 6.75, 7.05, { c: '#e8e4dc' });
    M.tsutsu(kC, 9.15, 0.75, 6.75, 0.24, 0.32, { c: '#c8ccd0', r2: 0.2, n: 14 });
    M.box(kC, 6.6, 8.4, 0.84, 0.9, 2.4, 4.0, { t: 'ki_akarui', c: '#ffffff', sita: 0.08 });
    M.box(kC, 6.68, 8.32, 0.15, 0.84, 2.48, 3.92, { c: '#9a7a5a', sita: 0.2 });
    M.box(kC, 6.68, 8.32, 0.15, 0.18, 2.48, 3.92, { c: '#c9a274' });
    M.kage(kC, 6.5, 8.5, 2.3, 4.1, 0.3);
    M.men(kC, 7.4, 0.902, 3.0, 0.9, 0.6, 'ue', { c: '#f6f2e8', a: 0.75, mat: 'tr', t: 'wa' });
    for (var dd = 0; dd < 9; dd++) M.tama(kC, 7.0 + (dd % 3) * 0.22, 0.93, 3.2 + ((dd / 3) | 0) * 0.2, 0.07, 0.035, 0.07, { c: '#f2e6cc', n: 7 });
    M.tsutsu(kC, 7.9, 0.94, 2.7, 0.03, 0.42, { c: '#c9a274', n: 8, rx: Math.PI / 2, rz: 0 });
    M.box(kC, 8.0, 8.25, 0.9, 0.98, 3.5, 3.75, { c: '#e8e8e4' });
    M.box(kC, 8.9, 9.6, 0, 0.06, 0.9, 2.4, { c: '#9a9ea2' });
    [8.92, 9.58].forEach(function (u) { [0.92, 2.38].forEach(function (v) { M.box(kC, u - 0.02, u + 0.02, 0.06, 1.7, v - 0.02, v + 0.02, { c: '#b8bcc0' }); }); });
    for (var tn = 0; tn < 10; tn++) {
      var ty = 0.25 + tn * 0.145; M.box(kC, 8.95, 9.55, ty, ty + 0.012, 0.95, 2.35, { c: '#8a8e92', sita: 0.1 });
      if (tn % 2 === 0 && tn < 8) for (var pp = 0; pp < 6; pp++) PN(M, kC, 9.1 + (pp % 2) * 0.3, ty + 0.012, 1.15 + ((pp / 2) | 0) * 0.5, R, { jm: tn < 4 ? N.ZEN : NOTYORU });
    }
    M.box(kC, 5.2, 6.6, 0, 0.85, 0.08, 0.72, { t: STN, c: '#ffffff', sita: 0.2 });
    M.box(kC, 5.4, 6.4, 0.7, 0.86, 0.18, 0.6, { c: '#8a9096' });
    M.box(kC, 5.85, 5.92, 0.86, 1.15, 0.1, 0.16, { c: '#c8ccd0' }); M.box(kC, 5.85, 5.92, 1.1, 1.14, 0.1, 0.36, { c: '#c8ccd0' });
    M.box(kC, 6.8, 7.75, 0, 1.88, 0.08, 0.75, { t: STN, c: '#ffffff', sita: 0.2 }); M.box(kC, 7.25, 7.3, 0.9, 1.5, 0.75, 0.79, { c: '#8a8e92' });
    M.box(kC, 7.9, 8.9, 0, 0.88, 0.08, 0.75, { t: STN, c: '#ffffff', sita: 0.2 });
    M.box(kC, 9.0, 9.75, 0, 0.62, 5.3, 5.95, { c: '#f0ece2' }); M.box(kC, 9.0, 9.75, 0.62, 0.66, 5.3, 5.95, { c: '#c8c0b0' });
    M.box(kC, 9.2, 9.55, 0.66, 0.74, 5.45, 5.8, { c: '#e8e8e4' });
    M.men(kC, 8.3, 1.6, 7.16, 0.42, 0.52, 'minami', { t: 'yotei' });
    M.box(kC, 7.75, 7.95, 1.95, 2.1, 7.17, 7.2, { c: '#f4f4f0' }); M.men(kC, 7.85, 2.03, 7.165, 0.14, 0.08, 'minami', { c: '#2a3a2a', e: 0.5 });
    patch(kC, 7.5, 3.2, 2.6, 2.0, '#fffaf0', 0.2); patch(kC, 7.4, 3.9, 1.2, 0.6, '#fffaf0', 0.22, 0.2); patch(kC, 6.8, 5.4, 1.6, 1.6, '#403a30', 0.14); patch(kC, 6.0, 0.6, 1.8, 0.9, '#6a7480', 0.22); patch(kC, 8.4, 1.6, 1.8, 1.2, '#403a30', 0.12);
    patch(kC, 9.4, 3.0, 1.0, 2.2, '#403a30', 0.1); patch(kC, 6.0, 4.6, 0.9, 1.5, '#fffaf0', 0.14, 0.5);
    M.men(kC, 9.25, 0.0042, 1.65, 0.05, 1.5, 'ue', { c: '#2a2a2a', a: 0.28, mat: 'tr' }); M.men(kC, 9.5, 0.0042, 1.65, 0.05, 1.5, 'ue', { c: '#2a2a2a', a: 0.28, mat: 'tr' });
    M.tsutsu(kC, 7.0, 0.0, 5.0, 0.1, 0.006, { c: '#6a6e72', n: 10, sita0: false }); for (var gr = 0; gr < 4; gr++) M.box(kC, 6.92 + gr * 0.04, 6.94 + gr * 0.04, 0.006, 0.01, 4.92, 5.08, { c: '#3a3e42', kado: 0 });
    kabeSimi(kC, 6.8, 2.25, 7.17, 1.4, 0.55, 'minami', '#4a3a2e', 0.28); kabeSimi(kC, 5.6, 1.0, 7.17, 1.2, 1.3, 'minami', '#b8b0a0', 0.16); kabeSimi(kC, 7.3, 0.7, 0.11, 1.2, 0.8, 'kita', '#a8b0b8', 0.22);
    M.box(kC, 5.95, 7.65, 2.0, 2.45, 6.1, 7.2, { t: STN, c: '#ffffff', sita: 0.2, kado: 0.02 }); M.box(kC, 6.5, 7.1, 2.45, 2.7, 6.8, 7.2, { t: STN, c: '#e8eaec', sita: 0.2 });
    M.box(kC, 6.05, 7.55, 1.97, 2.0, 6.15, 7.15, { c: '#8a8e92', kado: 0.004 });
    M.tsutsu(kC, 7.72, 0, 6.85, 0.013, 1.55, { c: '#d2ac78', n: 6, rz: 0.06 }); M.box(kC, 7.66, 7.78, 1.5, 1.52, 6.8, 7.1, { c: '#d2ac78', kado: 0.004 });
    for (var tt2 = 0; tt2 < 4; tt2++) M.box(kC, 5.2, 5.75, 0.0 + tt2 * 0.03, 0.025 + tt2 * 0.03, 6.5, 7.1, { c: '#8a8e92', kado: 0.004 });
    M.box(kC, 5.15, 5.8, 0, 0.65, 6.45, 7.15, { c: '#8a8e92', kado: 0.01 }); for (var bs = 0; bs < 3; bs++) M.box(kC, 5.2, 5.75, 0.2 + bs * 0.22, 0.22 + bs * 0.22, 6.43, 6.46, { c: '#6a6e72', kado: 0 });
    M.tsutsu(kC, 6.95, 0.9, 2.85, 0.13, 0.09, { c: '#c8ccd0', r2: 0.1, n: 12 }); M.tsutsu(kC, 6.95, 0.98, 2.85, 0.1, 0.004, { c: '#f2e6cc', n: 12 });
    M.tsutsu(kC, 8.15, 0.9, 2.65, 0.1, 0.12, { c: '#c8ccd0', r2: 0.08, n: 10 }); M.tama(kC, 8.15, 1.0, 2.65, 0.075, 0.03, 0.075, { c: '#f2e6cc', n: 8 });
    M.tsutsu(kC, 6.85, 0.9, 3.7, 0.04, 0.085, { c: '#e8f0f0', n: 8, a: 0.9 }); M.tsutsu(kC, 6.85, 0.9, 3.7, 0.032, 0.04, { c: '#f2e6cc', n: 8 });
    M.box(kC, 7.45, 7.62, 0.9, 0.915, 3.55, 3.72, { c: '#c8ccd0', kado: 0.004 }); M.box(kC, 7.5, 7.58, 0.915, 0.95, 3.6, 3.68, { c: '#8a5a3a', kado: 0.004 });
    M.box(kC, 7.2, 7.26, 0.9, 0.912, 3.4, 3.8, { c: '#d6aa6c', kado: 0.003 }); M.tama(kC, 7.23, 0.912, 3.84, 0.03, 0.012, 0.03, { c: '#c0302a', n: 6 });
    for (var dd2 = 0; dd2 < 6; dd2++) M.tama(kC, 7.9 + (dd2 % 3) * 0.16, 0.93, 3.55 + ((dd2 / 3) | 0) * 0.15, 0.055, 0.03, 0.055, { c: '#f0dfc0', n: 7 });
    M.box(kC, 6.7, 7.0, 0.9, 0.93, 2.5, 2.75, { c: '#d8d4cc', kado: 0.004 }); M.box(kC, 6.72, 6.98, 0.93, 0.95, 2.52, 2.73, { c: '#f4f0e6', kado: 0.004 });
    M.box(kC, 6.66, 8.34, 0.3, 0.33, 2.52, 3.88, { c: '#a88660', kado: 0.004 }); for (var bn = 0; bn < 5; bn++) M.box(kC, 6.8 + bn * 0.3, 7.02 + bn * 0.3, 0.33, 0.5, 2.7, 2.95, { c: bn % 2 ? '#eee6d6' : '#e2d8c4', kado: 0.01 });
    M.tsutsu(kC, 5.55, 0.86, 0.22, 0.03, 0.12, { c: '#e8f0f4', n: 8 }); M.tsutsu(kC, 5.55, 0.98, 0.22, 0.012, 0.03, { c: '#c8ccd0', n: 6 }); M.box(kC, 5.52, 5.62, 0.98, 0.99, 0.2, 0.3, { c: '#c8ccd0', kado: 0 });
    M.box(kC, 6.2, 6.3, 0.86, 0.9, 0.5, 0.58, { c: '#e8d048', kado: 0.01 }); M.box(kC, 6.0, 6.5, 1.12, 1.14, 0.1, 0.13, { c: '#c8ccd0', kado: 0.003 });
    M.men(kC, 6.2, 0.95, 0.115, 0.3, 0.3, 'kita', { c: '#f4f0e8' }); M.men(kC, 5.9, 0.98, 0.115, 0.2, 0.24, 'kita', { c: '#bcd4e4' });
    M.box(kC, 5.3, 6.5, 1.55, 1.565, 0.08, 0.1, { c: '#a8acb0', kado: 0.003 });
    [5.45, 5.7, 5.95, 6.3].forEach(function (u, i) {
      if (i === 0) { M.tsutsu(kC, u, 1.3, 0.12, 0.008, 0.25, { c: '#b8bcc0', n: 6 }); M.tsutsu(kC, u, 1.2, 0.12, 0.04, 0.05, { c: '#b8bcc0', r2: 0.06, n: 8 }); }
      if (i === 1) { M.tsutsu(kC, u, 1.35, 0.12, 0.008, 0.2, { c: '#b8bcc0', n: 6 }); M.tama(kC, u, 1.24, 0.12, 0.03, 0.07, 0.03, { c: '#c8ccd0', n: 8 }); }
      if (i === 2) { M.tsutsu(kC, u, 1.2, 0.13, 0.07, 0.02, { c: '#a8acb0', n: 12, rx: 1.5708 }); }
      if (i === 3) { M.box(kC, u - 0.03, u + 0.03, 1.15, 1.54, 0.1, 0.12, { c: '#d8dadc', kado: 0.01 }); }
    });
    for (var fs = 0; fs < 3; fs++) M.box(kC, 9.3, 9.95, fs * 0.17, fs * 0.17 + 0.16, 4.15 + (fs % 2) * 0.04, 4.85, { t: { mae: 'kona', s: 'shiro' }, fit: 'mae', c: '#efe6d2', sita: 0.1, kado: 0.03 });
    M.tsutsu(kC, 5.55, 0, 5.9, 0.2, 0.62, { c: '#7a8288', r2: 0.22, n: 12 }); M.tsutsu(kC, 5.55, 0.62, 5.9, 0.23, 0.04, { c: '#9aa2a8', n: 12 });
    M.tsutsu(kC, 5.45, 0, 5.2, 0.14, 0.26, { c: '#3a6aa8', r2: 0.17, n: 10 }); M.tsutsu(kC, 5.38, 0.2, 5.2, 0.01, 1.1, { c: '#b89a6a', n: 6, rz: -0.12 }); M.tama(kC, 5.4, 1.2, 5.2, 0.08, 0.1, 0.08, { c: '#e8e4d8', n: 7 });
    M.men(kC, 8.3, 1.32, 0.108, 0.2, 0.26, 'kita', { t: 'note' }); M.men(kC, 8.65, 1.28, 0.108, 0.14, 0.2, 'kita', { c: '#e8f0d0' });
    M.box(kC, 9.2, 9.52, 1.15, 1.4, 0.08, 0.14, { c: '#f4f4f0', kado: 0.01 }); M.men(kC, 9.36, 1.275, 0.143, 0.16, 0.04, 'kita', { c: '#d03a3a' }); M.men(kC, 9.36, 1.275, 0.1435, 0.04, 0.16, 'kita', { c: '#d03a3a' });
    if (SAI) { SAI.chuubou(kC, M, { fuda: FD(A, 'はきかえ', { w: 96, h: 40, iro: '#2a7ab0' }) }); kC.kado = 0; }
    var FL = 3.35, CH2 = FL + 2.55;
    var kSe = S.heya(B.souko_e, 'souko_e');
    function F(h) { return FL + h; }
    M.heya(kR, 'ura', { yuka: 'yuka_hai', kabe: 'kabegami_kiiro', habaki: '#c8b89a', tenjouNashi: true });
    [[10.0, 12.0, 0, 4.0], [10.0, 11.1, 4.0, 7.28], [11.1, 12.0, 6.7, 7.28]].forEach(function (c) { M.men(kR, (c[0] + c[1]) / 2, 2.7, (c[2] + c[3]) / 2, c[1] - c[0], c[3] - c[2], 'shita', { t: 'tenjou', ts: 0.9, c: '#ffffff' }); });
    M.box(kR, 11.0, 11.1, 2.7, 3.29, 4.0, 6.7, { c: '#f1e8d6', sita: 0.05 }); M.box(kR, 11.1, 11.93, 2.7, 3.29, 3.94, 4.0, { c: '#f1e8d6', sita: 0.05 }); M.box(kR, 11.1, 11.93, 2.7, 3.29, 6.7, 6.76, { c: '#f1e8d6', sita: 0.05 });
    SN.keikou(M, kR, 10.5, 11.5, 3.2, 2.7, SW.ura, { c: '#fff4e0' });
    M.lamp(11.0, 2.2, 2.6, '#fff0d8', 3.4, 0.8, 'ura', B.ura);
    M.box(kR, 10.2, 11.9, 0.7, 0.74, 0.1, 0.75, { t: 'ki_akarui', c: '#ffffff', sita: 0.1 });
    M.box(kR, 11.4, 11.88, 0, 0.7, 0.12, 0.72, { c: '#a8a49a' }); M.box(kR, 10.22, 10.28, 0, 0.7, 0.12, 0.72, { c: '#a8a49a' });
    M.box(kR, 10.75, 11.25, 0.74, 0.76, 0.18, 0.5, { c: '#e8e2d2' });
    M.box(kR, 11.05, 11.5, 0.74, 1.12, 0.14, 0.5, { c: '#d8d4c8', sita: 0.15 }); M.men(kR, 11.05 - 0.003, 0.95, 0.32, 0.34, 0.26, 'mae', { t: 'pc_gamen', e: 0.6, jm: N.ZEN });
    M.men(kR, 10.6, 0.765, 0.45, 0.3, 0.22, 'ue', { t: 'note', ry: 0.15 });
    M.box(kR, 10.95, 11.07, 0.76, 0.78, 0.5, 0.65, { c: '#3a3e42' });
    M.tsutsu(kR, 10.95, 0, 1.05, 0.22, 0.45, { c: '#5a6a7a', n: 10 }); M.box(kR, 10.75, 11.15, 0.45, 0.9, 1.22, 1.27, { c: '#5a6a7a' });
    M.box(kR, 11.4, 11.92, 0, 1.8, 1.0, 2.6, { c: '#c8ccd0', sita: 0.2 }); M.box(kR, 11.39, 11.4, 0.2, 1.7, 1.79, 1.81, { c: '#9a9ea2' });
    M.box(kR, 11.38, 11.4, 1.0, 1.08, 1.6, 1.66, { c: '#8a8e92' }); M.box(kR, 11.38, 11.4, 1.0, 1.08, 1.92, 1.98, { c: '#8a8e92' });
    M.men(kR, 11.9, 1.25, 2.8, 0.36, 0.6, 'mae', { t: 'apron' });
    M.box(kR, 11.9, 11.93, 1.52, 1.56, 2.7, 2.9, { c: '#c8b090' });
    for (var kb = 0; kb < 4; kb++) M.box(kR, 10.25, 10.95, kb * 0.17, kb * 0.17 + 0.16, 4.3 + (kb % 2) * 0.05, 5.2, { t: { mae: 'kona', s: 'shiro' }, fit: 'mae', c: '#efe6d2', sita: 0.1 });
    for (var st = 0; st < 15; st++) {
      var sy = (st + 1) * 0.2233, sv0 = 4.0 + st * 0.18;
      M.box(kR, 11.1, 11.93, 0, sy, sv0, sv0 + 0.18, { t: { ue: 'ki_akarui', mae: 'ki_koi', s: 'ki_koi' }, c: '#ffffff', sita: 0.1 });
      if (st % 3 === 0) { M.box(kR, 11.84, 11.9, sy, sy + 0.84, sv0 + 0.06, sv0 + 0.1, { c: '#a87a52' }); M.box(kR, 11.1, 11.16, sy, sy + 0.84, sv0 + 0.06, sv0 + 0.1, { c: '#a87a52' }); }
    }
    (function () {
      var rv0 = 4.0, rv1 = 6.7, ry0 = 0.97, ry1 = ry0 + (rv1 - rv0) * (0.2233 / 0.18);
      var dv = rv1 - rv0, dy = ry1 - ry0, L = Math.sqrt(dv * dv + dy * dy), ph = Math.atan2(dv, dy);
      [11.87, 11.13].forEach(function (uu) { M.tsutsu(kR, uu, ry0, rv0, 0.027, L, { c: '#8a5a3a', n: 8, sita: 0.1, rx: -ph }); });
    })();
    M.men(kSe, 11.55, CH2, 5.35, 0.9, 2.7, 'shita', { t: 'tenjou', ts: 0.9, c: '#ffffff' });
    M.box(kSe, 11.93, 12.0, 2.7, CH2, 4.0, 6.7, { c: '#efe8dc', sita: 0 });
    M.kage(kR, 11.0, 11.95, 3.4, 4.0, 0.3);
    patch(kR, 11.0, 3.2, 1.6, 2.0, '#fffaf0', 0.12); patch(kR, 10.5, 3.7, 0.9, 0.9, '#403a30', 0.18); patch(kR, 10.6, 6.7, 1.2, 1.0, '#403a30', 0.16); patch(kR, 10.6, 1.2, 0.8, 0.8, '#6a5a48', 0.14);
    kabeSimi(kR, 10.2, 1.3, 0.11, 0.5, 0.7, 'kita', '#b49872', 0.2); kabeSimi(kR, 11.0, 2.3, 0.11, 1.4, 0.5, 'kita', '#c8b48a', 0.18);
    M.tsutsu(kR, 10.45, 0, 4.0, 0.1, 0.4, { c: '#7a7e82', n: 10 }); M.tsutsu(kR, 10.42, 0.4, 4.0, 0.012, 0.55, { c: '#2a3a6a', n: 6, rz: 0.12 }); M.tsutsu(kR, 10.5, 0.4, 3.97, 0.012, 0.5, { c: '#c0342a', n: 6, rz: -0.15 });
    M.box(kR, 11.86, 11.92, 1.6, 1.64, 3.1, 3.7, { c: '#8a6a48', kado: 0.004 });
    [3.2, 3.4, 3.6].forEach(function (v, i) { M.tsutsu(kR, 11.84, 1.58, v, 0.01, 0.04, { c: '#8a8e92', n: 5, rz: 1.5708 }); });
    M.box(kR, 11.7, 11.84, 0.95, 1.58, 3.2, 3.43, { c: '#4a5a7a', sita: 0.15, kado: 0.03 });
    M.tsutsu(kR, 10.4, 0.74, 0.55, 0.03, 0.06, { c: '#f4f0e6', r2: 0.026, n: 8 }); M.tsutsu(kR, 10.55, 0.74, 0.28, 0.05, 0.07, { c: '#5a7a5a', n: 8 }); M.box(kR, 10.5, 10.6, 0.8, 0.82, 0.26, 0.3, { c: '#5a7a5a', kado: 0.003 });
    M.box(kR, 11.55, 11.78, 0.74, 0.78, 0.15, 0.5, { c: '#d8c8a8', kado: 0.01 });
    M.men(kR, 10.7, 1.55, 0.108, 0.3, 0.38, 'kita', { t: FD(A, '5月', { w: 64, h: 64, iro: '#c0302a' }) });
    var o2 = { ch: CH2, kabe: 'kabe_pan', habaki: '#9a6a44' };
    function o2x(x, ex) { var r = {}, k; for (k in o2) r[k] = o2[k]; for (k in ex) r[k] = ex[k]; return r; }
    var kK = S.heya(B.kyuukei, 'kyuukei'), kS1 = S.heya(B.souko1, 'souko1'), kS2 = S.heya(B.souko2, 'souko2'), kSn = S.heya(B.souko_n, 'souko_n');
    M.heya(kK, 'kyuukei', o2x(0, { yuka: 'yuka_kyuu', nashi: 'oku' }));
    M.heya(kS1, 'souko1', o2x(0, { yuka: 'yuka_souko', nashi: 'oku,minami', kabe: 'kabe_pan' }));
    M.heya(kS2, 'souko2', o2x(0, { yuka: 'yuka_souko', nashi: 'oku' }));
    M.heya(kSe, 'souko_e', o2x(0, { yuka: 'yuka_souko', nashi: 'mae,kita' }));
    M.heya(kSn, 'souko_n', o2x(0, { yuka: 'yuka_souko', nashi: 'mae,minami' }));
    var MA2 = B.kyuukei | B.souko1 | B.souko2 | B.souko_e | B.souko_n;
    function tana2(k, u0, u1, v0, v1, h, dan, c) {
      c = c || '#c9a274'; var alongV = Math.abs(v1 - v0) >= Math.abs(u1 - u0);
      for (var i = 0; i <= dan; i++) { var y = i === 0 ? 0.08 : i * (h - 0.05) / dan; M.box(k, u0, u1, F(y - 0.03), F(y), v0, v1, { c: c, t: 'ki_akarui', sita: 0.1 }); }
      if (alongV) { M.box(k, u0, u1, FL, F(h), v0, v0 + 0.03, { c: c, t: 'ki_akarui', sita: 0.1 }); M.box(k, u0, u1, FL, F(h), v1 - 0.03, v1, { c: c, t: 'ki_akarui', sita: 0.1 }); }
      else { M.box(k, u0, u0 + 0.03, FL, F(h), v0, v1, { c: c, t: 'ki_akarui', sita: 0.1 }); M.box(k, u1 - 0.03, u1, FL, F(h), v0, v1, { c: c, t: 'ki_akarui', sita: 0.1 }); }
    }
    function dan_(k, u, y, v, w, h, d, c, lab) {
      M.box(k, u - w / 2, u + w / 2, F(y), F(y + h), v - d / 2, v + d / 2, { c: c || '#c9a06a', sita: 0.12, kado: 0.008 });
      M.box(k, u - w / 2 - 0.004, u + w / 2 + 0.004, F(y + h) - 0.012, F(y + h), v - 0.03, v + 0.03, { c: '#a8804e' });
      if (lab) M.men(k, u, F(y + h * 0.55), v - d / 2 - 0.004, w * 0.62, h * 0.5, 'minami', { t: lab });
    }
    var WD = '#c9a274', WD2 = '#a8804e', WH = '#f4f0e6', GR = '#9aa2aa', ST = '#7e8fa0';
    function fuda2(s, o) { return FD(A, s, o || { w: 96, h: 40, iro: '#5a4a3a' }); }
    SN.keikou(M, kK, 1.5, 2.7, 1.3, CH2, SW.kyuukei, { c: '#fff4e0' }); SN.keikou(M, kK, 3.6, 4.8, 2.6, CH2, SW.kyuukei, { c: '#fff4e0' });
    M.lamp(2.2, CH2 - 0.35, 1.8, '#fff0d8', 5.0, 0.45, 'kyuukei', B.kyuukei); M.lamp(4.2, CH2 - 0.35, 2.6, '#fff0d8', 4.0, 0.35, 'kyuukei', B.kyuukei);
    M.mado(-0.5, F(1.4), 1.9, 'shoumen', 6.5, 0.55, B.kyuukei); M.mado(1.6, F(1.4), -0.5, 'kado', 4.5, 0.4, B.kyuukei);
    M.kage(kK, 2.2, 3.6, 1.0, 2.8, 0.26, FL);
    M.box(kK, 1.45, 4.35, F(0.002), F(0.012), 0.85, 3.2, { c: '#a9c0b8', sita: 0.1 }); M.box(kK, 1.6, 4.2, F(0.012), F(0.016), 1.0, 3.05, { c: '#d9e6dc', sita: 0.05 });
    M.box(kK, 0.19, 0.3, FL, F(0.1), 0.0, 4.0, { c: '#7a5636', sita: 0.1 });
    M.box(kK, 2.3, 3.3, F(0.7), F(0.74), 1.1, 2.7, { t: 'ki_akarui', c: '#ffffff', sita: 0.1, kado: 0.012 });
    M.box(kK, 2.34, 3.26, F(0.66), F(0.7), 1.14, 2.66, { c: '#8a5a3a', sita: 0.1 });
    [[2.38, 1.18], [3.22, 1.18], [2.38, 2.62], [3.22, 2.62]].forEach(function (p) { M.box(kK, p[0] - 0.03, p[0] + 0.03, FL, F(0.7), p[1] - 0.03, p[1] + 0.03, { c: '#8a5a3a' }); });
    function isu2(u, v, sg, c) {
      M.box(kK, u - 0.2, u + 0.2, F(0.43), F(0.47), v - 0.2, v + 0.2, { c: c, sita: 0.12, kado: 0.008 });
      M.box(kK, u - 0.17, u + 0.17, F(0.47), F(0.5), v - 0.17, v + 0.17, { c: '#f4ecd8', sita: 0.12 });
      [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].forEach(function (p) { M.box(kK, u + p[0] - 0.014, u + p[0] + 0.014, FL, F(0.43), v + p[1] - 0.014, v + p[1] + 0.014, { c: '#8a8e92' }); });
      M.box(kK, u + sg * 0.19 - 0.015, u + sg * 0.19 + 0.015, F(0.5), F(0.88), v - 0.19, v + 0.19, { c: c, sita: 0.12, kado: 0.008 });
      M.kage(kK, u - 0.26, u + 0.26, v - 0.26, v + 0.26, 0.2, FL);
    }
    isu2(1.85, 1.55, -1, '#d8a070'); isu2(1.85, 2.25, -1, '#7ab0a0'); isu2(3.45, 1.55, 1, '#e0c070'); isu2(3.45, 2.25, 1, '#d8a070');
    [[2.6, 1.5], [3.0, 1.8], [2.6, 2.3], [3.0, 2.5]].forEach(function (p, i) { M.tsutsu(kK, p[0], F(0.74), p[1], 0.032, 0.07, { c: ['#f4f0e6', '#cfe0ee', '#f2d0d6', '#f4f0e6'][i], r2: 0.028, n: 8 }); });
    M.tsutsu(kK, 2.85, F(0.74), 2.0, 0.05, 0.08, { c: '#5a7a5a', n: 8 }); M.box(kK, 2.8, 3.0, F(0.74), F(0.9), 2.28, 2.5, { c: '#e8dcc0', sita: 0.12 });
    M.men(kK, 3.1, F(0.745), 1.35, 0.3, 0.22, 'ue', { t: 'note', ry: 0.3 });
    M.tsutsu(kK, 2.55, F(0.74), 2.02, 0.11, 0.05, { c: '#b88a5a', r2: 0.1, n: 10 }); [[2.5, 1.99], [2.6, 2.04], [2.55, 2.08]].forEach(function (p, i) { M.tama(kK, p[0], F(0.8), p[1], 0.04, 0.03, 0.04, { c: ['#d8a050', '#c8883a', '#e0b060'][i], n: 6 }); });
    M.box(kK, 3.05, 3.2, F(0.74), F(0.78), 2.1, 2.22, { c: '#f2c8c8', sita: 0.1 });
    M.box(kK, 0.19, 0.25, F(2.28), F(2.32), 0.82, 2.96, { c: '#6a4a30' });
    M.box(kK, 0.2, 0.27, F(0.25), F(2.28), 0.88, 1.12, { c: '#f4e2a0', sita: 0.2 }); M.box(kK, 0.2, 0.27, F(0.25), F(2.28), 2.66, 2.9, { c: '#f4e2a0', sita: 0.2 });
    M.box(kK, 0.2, 0.5, F(0.74), F(0.78), 1.05, 2.75, { t: 'ki_akarui', c: '#ffffff', sita: 0.1 });
    M.tsutsu(kK, 0.35, F(0.78), 2.5, 0.06, 0.1, { c: '#b8704a', r2: 0.05, n: 8 }); M.tama(kK, 0.35, F(0.95), 2.5, 0.09, 0.08, 0.09, { c: '#5f8f4f', n: 8 });
    M.tsutsu(kK, 0.35, F(0.78), 1.4, 0.05, 0.08, { c: '#e8e0d0', r2: 0.045, n: 8 }); M.tama(kK, 0.35, F(0.89), 1.4, 0.06, 0.05, 0.06, { c: '#e0708a', n: 6 });
    M.box(kK, 0.95, 2.25, F(0.74), F(0.78), 0.0, 0.2, { t: 'ki_akarui', c: '#ffffff', sita: 0.1 });
    M.box(kK, 0.5, 2.1, FL, F(0.85), 3.45, 3.95, { c: '#e8e2d2', sita: 0.15, kado: 0.01 }); M.box(kK, 0.48, 2.12, F(0.85), F(0.88), 3.43, 3.96, { t: 'stain', c: '#ffffff', sita: 0.1 });
    [0.5, 1.3, 2.1].forEach(function (u) { M.box(kK, u - 0.008, u + 0.008, F(0.05), F(0.82), 3.44, 3.455, { c: '#b8ae98' }); });
    [0.9, 1.7].forEach(function (u) { M.box(kK, u - 0.02, u + 0.02, F(0.62), F(0.7), 3.43, 3.455, { c: '#c8ccd0', kado: 0.004 }); });
    M.box(kK, 0.5, 2.1, FL, F(0.05), 3.43, 3.95, { c: '#5a4a3a' });
    M.box(kK, 0.75, 1.3, F(0.87), F(0.89), 3.55, 3.85, { c: '#8a9096' }); M.tsutsu(kK, 1.0, F(0.88), 3.9, 0.012, 0.18, { c: '#c8ccd0', n: 6 }); M.box(kK, 0.98, 1.02, F(1.05), F(1.07), 3.78, 3.92, { c: '#c8ccd0' });
    M.box(kK, 1.4, 1.62, F(0.89), F(0.93), 3.62, 3.9, { c: '#cfd4d8' }); [0, 1, 2, 3].forEach(function (i) { M.tsutsu(kK, 1.45 + i * 0.05, F(0.93), 3.76, 0.012, 0.12, { c: '#e8ecee', n: 5 }); });
    M.tsutsu(kK, 1.75, F(0.88), 3.7, 0.09, 0.26, { c: '#f4f0e6', n: 10 }); M.tsutsu(kK, 1.75, F(1.14), 3.7, 0.075, 0.03, { c: '#c8ccd0', n: 10 }); M.box(kK, 1.84, 1.86, F(0.95), F(1.0), 3.62, 3.66, { c: '#e04a3a', e: 0.5 });
    M.box(kK, 1.95, 2.05, F(0.89), F(1.0), 3.82, 3.92, { c: '#f2e08a', sita: 0.1 });
    M.tsutsu(kK, 1.9, F(0.89), 3.88, 0.03, 0.2, { c: '#7ac0a0', n: 8 });
    [1.5, 1.57].forEach(function (u) {
      M.tsutsu(kK, u, F(0.93), 3.7, 0.026, 0.13, { c: '#f2f5f7', r2: 0.024, n: 8 }); M.tsutsu(kK, u, F(0.93) + 0.13, 3.7, 0.02, 0.02, { c: '#f0d8a0', n: 6 });
      M.tama(kK, u, F(0.93) - 0.015, 3.7, 0.012, 0.018, 0.012, { c: '#f4e4b0', n: 5 });
    });
    M.tsutsu(kK, 0.62, F(0.89), 3.7, 0.055, 0.17, { c: '#e8d8a0', n: 10 }); M.tsutsu(kK, 0.62, F(1.06), 3.7, 0.058, 0.012, { c: '#4a8ac0', n: 10 }); M.box(kK, 0.6, 0.67, F(0.93), F(1.0), 3.64, 3.76, { c: '#d8302a', sita: 0.1 });
    M.box(kK, 0.45, 1.3, F(1.6), F(2.3), 3.68, 3.97, { c: '#efe6d2', sita: 0.12, kado: 0.01 });
    [0.45, 0.875, 1.3].forEach(function (u) { M.box(kK, u - 0.007, u + 0.007, F(1.62), F(2.28), 3.675, 3.69, { c: '#b8ae98' }); });
    [0.84, 0.91].forEach(function (u) { M.box(kK, u - 0.012, u + 0.012, F(1.9), F(2.0), 3.665, 3.69, { c: '#c8ccd0', kado: 0.003 }); });
    M.box(kK, 0.45, 1.3, F(1.45), F(1.48), 3.72, 3.95, { t: 'ki_akarui', c: '#ffffff', sita: 0.1 });
    [0.65, 0.88, 1.1].forEach(function (u, i) { M.tsutsu(kK, u, F(1.48), 3.84, 0.032, 0.07, { c: ['#f4f0e6', '#cfe0ee', '#f2d0d6'][i], r2: 0.028, n: 8 }); });
    M.box(kK, 2.22, 2.85, FL, F(0.98), 3.3, 3.95, { c: '#f2f4f4', sita: 0.12, kado: 0.012 }); M.box(kK, 2.22, 2.85, F(0.3), F(0.315), 3.285, 3.3, { c: '#b8bec2' });
    M.box(kK, 2.28, 2.3, F(0.5), F(0.85), 3.27, 3.3, { c: '#8a9096', kado: 0.004 }); M.box(kK, 2.28, 2.3, F(0.08), F(0.25), 3.27, 3.3, { c: '#8a9096', kado: 0.004 });
    M.box(kK, 2.3, 2.8, F(0.98), F(1.25), 3.5, 3.88, { c: '#e4e6e8', sita: 0.12, kado: 0.008 }); M.men(kK, 2.46, F(1.115), 3.497, 0.28, 0.2, 'minami', { c: '#2a3238' }); M.box(kK, 2.64, 2.78, F(1.06), F(1.2), 3.492, 3.5, { c: '#c0c6ca' });
    M.tsutsu(kK, 3.1, FL, 3.72, 0.13, 0.4, { c: '#8aa0b8', r2: 0.12, n: 10 }); M.tsutsu(kK, 3.4, FL, 3.75, 0.11, 0.34, { c: '#c8d0a8', r2: 0.1, n: 10 });
    (function () {
      var lu0 = 3.45, lw = 0.45, lv0 = 0.05, lv1 = 0.55, lh = 1.82;
      M.box(kK, lu0 - 0.01, lu0 + lw * 4 + 0.01, F(lh), F(lh + 0.04), lv0, lv1 + 0.01, { c: '#5f7488', sita: 0.1 });
      M.box(kK, lu0, lu0 + lw * 4, FL, F(0.06), lv0, lv1, { c: '#56697c' });
      var nm = ['はる', 'なか', 'さとう', 'こばやし'];
      for (var li = 0; li < 4; li++) {
        var a = lu0 + li * lw, b = a + lw;
        if (li === 2) {
          M.box(kK, a, a + 0.02, F(0.06), F(lh), lv0, lv1, { c: ST }); M.box(kK, b - 0.02, b, F(0.06), F(lh), lv0, lv1, { c: ST });
          M.box(kK, a, b, F(0.06), F(lh), lv0, lv0 + 0.02, { c: '#46566a' }); M.box(kK, a, b, F(1.62), F(1.64), lv0, lv1, { c: ST });
          M.box(kK, a + 0.07, b - 0.07, F(0.78), F(1.3), lv0 + 0.09, lv0 + 0.13, { c: '#8a5a3a', sita: 0.2 }); M.box(kK, a + 0.12, b - 0.12, F(0.9), F(1.0), lv0 + 0.12, lv0 + 0.135, { c: '#9a6a48' }); M.box(kK, a + 0.14, b - 0.14, F(1.3), F(1.5), lv0 + 0.095, lv0 + 0.115, { c: '#8a5a3a' }); M.box(kK, (a + b) / 2 - 0.11, (a + b) / 2 + 0.11, F(1.5), F(1.54), lv0 + 0.07, lv0 + 0.13, { c: '#c8ccd0' });
          M.box(kK, a + 0.06, b - 0.06, F(1.64), F(1.78), lv0 + 0.06, lv1 - 0.1, { c: '#d86a5a', sita: 0.15, kado: 0.01 });
          M.box(kK, b - 0.04, b - 0.01, F(0.07), F(lh - 0.02), lv1, lv1 + 0.42, { c: '#86a0bb', kado: 0.005 });
          M.box(kK, b - 0.04, b - 0.01, F(1.0), F(1.12), lv1 + 0.3, lv1 + 0.4, { c: '#d8dce0' });
          M.box(kK, a + 0.1, b - 0.1, FL, F(0.3), lv0 + 0.05, lv1 - 0.1, { c: '#f0f0ec', sita: 0.15 });
        } else {
          M.box(kK, a, b, F(0.06), F(lh), lv0, lv1 - 0.02, { c: ST, sita: 0.18 });
          M.box(kK, a + 0.012, b - 0.012, F(0.07), F(lh - 0.02), lv1 - 0.02, lv1 + 0.008, { c: '#86a0bb', kado: 0.006 });
          for (var vi = 0; vi < 3; vi++) M.box(kK, a + 0.07, b - 0.07, F(1.52 + vi * 0.05), F(1.54 + vi * 0.05), lv1 + 0.006, lv1 + 0.012, { c: '#4e6278' });
          for (var vj = 0; vj < 2; vj++) M.box(kK, a + 0.07, b - 0.07, F(0.14 + vj * 0.05), F(0.16 + vj * 0.05), lv1 + 0.006, lv1 + 0.012, { c: '#4e6278' });
          M.box(kK, b - 0.075, b - 0.055, F(0.95), F(1.1), lv1 + 0.006, lv1 + 0.03, { c: '#d8dce0', kado: 0.004 });
          M.men(kK, (a + b) / 2, F(1.32), lv1 + 0.0125, 0.2, 0.08, 'kita', { t: fuda2(nm[li], { w: 96, h: 40, iro: '#3a4a5a' }) });
        }
      }
      M.box(kK, 3.4, 5.3, F(0.42), F(0.46), 0.75, 1.1, { t: 'ki_akarui', c: '#ffffff', sita: 0.1, kado: 0.01 });
      [3.5, 5.2].forEach(function (u) { M.box(kK, u - 0.025, u + 0.025, FL, F(0.42), 0.78, 1.07, { c: '#6a4a30' }); });
      M.box(kK, 3.5, 3.52, F(0.1), F(0.42), 0.78, 1.07, { c: '#6a4a30' });
      M.box(kK, 4.0, 4.3, F(0.46), F(0.64), 0.82, 1.02, { c: '#4a6a8a', sita: 0.15, kado: 0.02 }); M.box(kK, 4.1, 4.2, F(0.64), F(0.7), 0.88, 0.96, { c: '#3a5a78', sita: 0.1 });
      M.box(kK, 4.55, 4.85, F(0.46), F(0.58), 0.82, 1.0, { c: '#f2e6c8', sita: 0.15, kado: 0.015 });
      [4.3, 4.45].forEach(function (u) { M.box(kK, u - 0.05, u + 0.05, FL, F(0.1), 1.1, 1.34, { c: '#e8e4dc', sita: 0.15, kado: 0.01 }); });
      M.kage(kK, 3.4, 5.4, 0.55, 1.2, 0.18, FL);
    })();
    M.box(kK, 3.4, 4.7, F(2.05), F(2.4), 0.05, 0.3, { c: '#f4f6f6', sita: 0.12, kado: 0.02 }); M.box(kK, 3.45, 4.65, F(2.07), F(2.09), 0.3, 0.31, { c: '#c8ccd0' }); M.box(kK, 3.5, 4.0, F(2.3), F(2.33), 0.3, 0.305, { c: '#dde0e2' });
    M.box(kK, 5.93, 6.0, FL, F(2.12), 1.63, 2.57, { c: '#c9b08a', t: 'ki_akarui', sita: 0.1, kado: 0.006 });
    M.box(kK, 5.9, 5.93, FL, F(2.16), 1.58, 1.63, { c: '#8a6a48' }); M.box(kK, 5.9, 5.93, FL, F(2.16), 2.57, 2.62, { c: '#8a6a48' }); M.box(kK, 5.9, 5.93, F(2.12), F(2.16), 1.58, 2.62, { c: '#8a6a48' });
    M.box(kK, 5.88, 5.93, F(1.0), F(1.04), 1.7, 1.78, { c: '#d8dce0', kado: 0.004 }); M.tama(kK, 5.88, F(1.02), 1.74, 0.025, 0.025, 0.025, { c: '#d8dce0', n: 6 });
    M.tsutsu(kK, 5.78, FL, 0.3, 0.07, 0.48, { c: '#c8302a', r2: 0.065, n: 10 }); M.box(kK, 5.74, 5.82, F(0.48), F(0.56), 0.26, 0.34, { c: '#222a30' }); M.tsutsu(kK, 5.78, F(0.5), 0.3, 0.012, 0.08, { c: '#222a30', n: 5 });
    M.men(kK, 5.93, F(1.2), 0.3, 0.22, 0.22, 'mae', { t: FD(A, '消火器', { w: 64, h: 64, iro: '#c8302a' }) });
    M.box(kK, 5.9, 5.98, F(1.35), F(1.6), 0.5, 0.82, { c: '#f4f6f4', sita: 0.1, kado: 0.006 }); M.box(kK, 5.89, 5.9, F(1.43), F(1.52), 0.62, 0.7, { c: '#d8302a' }); M.box(kK, 5.89, 5.9, F(1.4), F(1.55), 0.655, 0.665, { c: '#d8302a' });
    M.box(kK, 5.9, 5.98, F(1.72), F(1.76), 2.75, 3.85, { c: '#8a5a3a', kado: 0.004 });
    [2.85, 3.05, 3.25, 3.45, 3.65, 3.78].forEach(function (v) { M.tsutsu(kK, 5.9, F(1.74), v, 0.012, 0.06, { c: '#c8ccd0', n: 5, rz: -1.5708 }); });
    [[3.28, '#6a8ab0', '#46648a'], [3.64, '#8a6aa8', '#6a4a88']].forEach(function (j) {
      M.box(kK, 5.78, 5.88, F(1.1), F(1.62), j[0] - 0.14, j[0] + 0.14, { c: j[1], sita: 0.2, kado: 0.025 }); M.box(kK, 5.8, 5.9, F(1.58), F(1.66), j[0] - 0.09, j[0] + 0.09, { c: j[2], kado: 0.01 });
      M.box(kK, 5.78, 5.86, F(0.95), F(1.45), j[0] - 0.19, j[0] - 0.14, { c: j[2], sita: 0.2, kado: 0.015 }); M.box(kK, 5.78, 5.86, F(0.95), F(1.45), j[0] + 0.14, j[0] + 0.19, { c: j[2], sita: 0.2, kado: 0.015 });
    });
    (function () {
      var cv = 2.88, cc = '#4a5e78', cd = '#34465c';
      M.box(kK, 5.8, 5.88, F(1.0), F(1.46), cv - 0.13, cv + 0.13, { c: cc, sita: 0.2, kado: 0.03 });
      M.box(kK, 5.8, 5.88, F(0.78), F(1.02), cv - 0.2, cv + 0.2, { c: cd, sita: 0.2, kado: 0.02 });
      M.box(kK, 5.84, 5.9, F(1.46), F(1.74), cv - 0.11, cv - 0.07, { c: cd, kado: 0.01 }); M.box(kK, 5.84, 5.9, F(1.46), F(1.74), cv + 0.07, cv + 0.11, { c: cd, kado: 0.01 });
      M.box(kK, 5.78, 5.8, F(0.86), F(0.94), cv - 0.03, cv + 0.03, { c: '#d8dce0', kado: 0.004 });
      M.box(kK, 5.8, 5.88, F(0.55), F(0.8), cv + 0.14, cv + 0.18, { c: cd, sita: 0.2 });
    })();
    M.box(kK, 1.45, 2.85, F(1.35), F(1.95), 3.93, 3.97, { c: '#8a5a3a', kado: 0.01 }); M.men(kK, 2.15, F(1.65), 3.93, 1.28, 0.52, 'minami', { c: '#c89a68' });
    [['#f4ecd0', 1.7, 1.8, 0.16, 0.22], ['#f2b8c8', 1.95, 1.62, 0.14, 0.14], ['#cfe6f0', 2.2, 1.78, 0.2, 0.28], ['#f6e08a', 2.5, 1.66, 0.12, 0.16], ['#e8f0d0', 2.65, 1.84, 0.1, 0.14]].forEach(function (n, i) { M.men(kK, n[1], F(n[2]), 3.925, n[3], n[4], 'minami', { c: n[0] }); });
    M.men(kK, 1.85, F(2.15), 3.925, 0.4, 0.14, 'minami', { t: FD(A, '今月のシフト', { w: 128, h: 40, iro: '#3a4a5a' }) });
    M.men(kK, 0.9, F(1.2), 3.97 - 0.01, 0.34, 0.22, 'minami', { t: FD(A, '手洗い 30びょう', { w: 128, h: 80, iro: '#2a7ab0' }) });
    var MT = ['#f4d8dc', '#d8e6f0', '#f8eeb8', '#d8ead0'], MU0 = 3.75, MV0 = 2.4;
    for (var mi = 0; mi < 5; mi++) for (var mj = 0; mj < 5; mj++) {
      M.box(kK, MU0 + mi * 0.3 + 0.004, MU0 + mi * 0.3 + 0.296, F(0.0), F(0.014), MV0 + mj * 0.3 + 0.004, MV0 + mj * 0.3 + 0.296, { c: MT[(mi + mj) % 4], sita: 0.05 });
    }
    M.box(kK, MU0 - 0.008, MU0 + 1.508, F(0.0), F(0.008), MV0 - 0.008, MV0 + 1.508, { c: '#cfc8b8' });
    M.kage(kK, MU0, MU0 + 1.5, MV0, MV0 + 1.5, 0.1, FL);
    M.box(kK, 3.95, 4.65, F(0.014), F(0.09), 2.55, 3.75, { c: '#d6e6f2', sita: 0.2, kado: 0.03 }); M.box(kK, 3.965, 4.635, F(0.09), F(0.096), 2.565, 3.735, { c: '#e6f0f8', sita: 0.1, kado: 0.02 });
    M.box(kK, 4.05, 4.55, F(0.096), F(0.15), 3.52, 3.7, { c: '#f8f0c8', sita: 0.25, kado: 0.03 });
    M.box(kK, 3.97, 4.63, F(0.096), F(0.13), 2.62, 3.4, { c: '#f6e08a', sita: 0.2, kado: 0.025 }); M.box(kK, 3.97, 4.63, F(0.128), F(0.132), 2.62, 2.7, { c: '#fff4c0' });
    M.tsutsu(kK, 4.95, F(0.014), 3.55, 0.17, 0.2, { c: '#c9a274', r2: 0.15, n: 12 }); M.tsutsu(kK, 4.95, F(0.2), 3.55, 0.17, 0.014, { c: '#b88e5c', n: 12 });
    M.tama(kK, 4.88, F(0.27), 3.52, 0.07, 0.07, 0.07, { c: '#f2a0b0', n: 8 }); M.tama(kK, 5.03, F(0.26), 3.6, 0.06, 0.06, 0.06, { c: '#a8c8e8', n: 8 });
    M.box(kK, 4.91, 4.99, F(0.21), F(0.29), 3.62, 3.7, { c: '#f0c840', sita: 0.2, kado: 0.012 }); M.box(kK, 4.97, 5.05, F(0.21), F(0.28), 3.46, 3.53, { c: '#8ac88a', sita: 0.2, kado: 0.012 });
    M.tsutsu(kK, 4.95, F(0.3), 3.45, 0.012, 0.1, { c: '#f4f0e6', n: 6, rx: 0.9 }); M.tama(kK, 4.95, F(0.37), 3.38, 0.03, 0.03, 0.03, { c: '#e84a4a', n: 6 });
    M.tama(kK, 4.95, F(0.1), 2.75, 0.1, 0.1, 0.08, { c: '#c8a070', n: 8 }); M.tama(kK, 4.95, F(0.21), 2.75, 0.06, 0.06, 0.06, { c: '#c8a070', n: 8 }); M.tama(kK, 4.95, F(0.23), 2.71, 0.015, 0.015, 0.015, { c: '#222', n: 4 });
    function circleU(u0, u1, v) {
      M.box(kK, u0, u1, F(0.56), F(0.6), v - 0.02, v + 0.02, { c: '#e8d0a0', kado: 0.006 }); M.box(kK, u0, u1, F(0.08), F(0.12), v - 0.02, v + 0.02, { c: '#e8d0a0', kado: 0.006 });
      var n = Math.round((u1 - u0) / 0.075); for (var q = 0; q <= n; q++) { var uu = u0 + (u1 - u0) * q / n; M.box(kK, uu - 0.007, uu + 0.007, F(0.12), F(0.56), v - 0.008, v + 0.008, { c: '#f2e4c0' }); }
    }
    function circleV(v0, v1, u) {
      M.box(kK, u - 0.02, u + 0.02, F(0.56), F(0.6), v0, v1, { c: '#e8d0a0', kado: 0.006 }); M.box(kK, u - 0.02, u + 0.02, F(0.08), F(0.12), v0, v1, { c: '#e8d0a0', kado: 0.006 });
      var n = Math.round((v1 - v0) / 0.075); for (var q = 0; q <= n; q++) { var vv = v0 + (v1 - v0) * q / n; M.box(kK, u - 0.008, u + 0.008, F(0.12), F(0.56), vv - 0.007, vv + 0.007, { c: '#f2e4c0' }); }
    }
    circleU(MU0, MU0 + 1.5, MV0);
    circleV(MV0, MV0 + 1.5, MU0 + 1.5);
    circleV(MV0, 2.6, MU0); circleV(3.2, MV0 + 1.5, MU0);
    [[MU0, 2.6], [MU0, 3.2]].forEach(function (p) { M.box(kK, p[0] - 0.025, p[0] + 0.025, FL, F(0.63), p[1] - 0.025, p[1] + 0.025, { c: '#d8bc88', kado: 0.006 }); });
    M.box(kK, MU0 - 0.012, MU0 + 0.012, F(0.34), F(0.4), 2.64, 2.68, { c: '#8aa0c8', kado: 0.004 });
    [[3.5, 3.45, '#3a3430', 0.0], [3.42, 3.6, '#46566e', 0.12], [3.55, 3.75, '#f0ece4', -0.1]].forEach(function (a2) {
      M.box(kK, a2[0] - 0.05, a2[0] + 0.05, FL, F(0.07), a2[1] - 0.13, a2[1] + 0.13, { c: a2[2], sita: 0.2, kado: 0.02, ry: a2[3] }); M.box(kK, a2[0] - 0.05, a2[0] + 0.05, FL, F(0.015), a2[1] - 0.135, a2[1] + 0.135, { c: '#e8e4dc', kado: 0.004, ry: a2[3] });
    });
    M.box(kK, 3.62, 3.68, FL, F(0.04), 3.3, 3.4, { c: '#f2b8c8', sita: 0.2, kado: 0.01 });
    M.box(kK, 4.0, 5.6, F(1.2), F(1.24), 3.78, 3.97, { c: '#c9a274', t: 'ki_akarui', sita: 0.1 });
    ['#e84a4a', '#4a8ae8', '#f0d040', '#5ac05a', '#e08a4a'].forEach(function (c, i) { M.box(kK, 4.1 + i * 0.07, 4.16 + i * 0.07, F(1.24), F(1.24 + 0.18 + (i % 2) * 0.03), 3.82, 3.94, { c: c, sita: 0.1 }); });
    M.tama(kK, 5.0, F(1.32), 3.88, 0.08, 0.08, 0.07, { c: '#a8c8e8', n: 8 }); M.tama(kK, 5.3, F(1.31), 3.88, 0.07, 0.07, 0.06, { c: '#f0c0d0', n: 8 });
    hinaHaru(kK, 'sora', 4.65, F(1.8), 3.935, 0.27, 'minami', 0.03);
    M.tsutsu(kK, 4.72, F(1.24), 3.88, 0.15, 0.17, { c: '#c9a274', r2: 0.13, n: 12 });
    M.box(kK, 4.6, 4.82, F(1.3), F(1.46), 3.8, 3.96, { c: '#f6f0f8', sita: 0.15, kado: 0.015 }); M.box(kK, 4.64, 4.78, F(1.34), F(1.4), 3.795, 3.8, { c: '#f2a0b8' });
    M.box(kK, 5.42, 5.56, F(1.24), F(1.31), 3.82, 3.94, { c: '#8ac8e0', sita: 0.1, kado: 0.01 });
    M.box(kK, 4.0, 4.5, F(1.24), F(1.27), 3.8, 3.95, { c: '#f4ecc0', sita: 0.1, kado: 0.01 });
    M.tsutsu(kK, 3.62, FL, 3.82, 0.11, 0.46, { c: '#f4f6f6', r2: 0.1, n: 12 }); M.tsutsu(kK, 3.62, F(0.46), 3.82, 0.115, 0.04, { c: '#d8dce0', n: 12 }); M.box(kK, 3.6, 3.64, F(0.5), F(0.52), 3.7, 3.74, { c: '#8a9096' });
    SN.keikou(M, kS1, 2.2, 3.4, 5.6, CH2, SW.souko, { c: '#f4f8ff' });
    M.lamp(2.8, CH2 - 0.35, 5.6, '#f4f8ff', 5.0, 0.8, 'souko', MA2);
    M.mado(-0.5, F(1.4), 5.4, 'shoumen', 6.0, 0.9, B.souko1);
    tana2(kS1, 0.6, 4.6, 6.88, 7.22, 1.95, 4, '#a88660');
    [['クリスマス', '#e8f0e8'], ['ハロウィン', '#f6e6c8'], ['ひなまつり', '#f6e0e8'], ['つつむ紙', '#f4f0e0']].forEach(function (d, i) {
      var lab = FD(A, d[0], { w: 128, h: 40, iro: '#7a4a2a' });
      dan_(kS1, 0.95 + i * 0.95, 0.08, 7.05, 0.7, 0.33, 0.3, '#c9a06a', lab); dan_(kS1, 0.95 + i * 0.95, 0.6, 7.05, 0.7, 0.33, 0.3, '#d2ad78', lab);
      dan_(kS1, 0.95 + i * 0.95, 1.1, 7.05, 0.6, 0.3, 0.3, '#b8905c', lab);
    });
    for (var rr = 0; rr < 5; rr++) M.tsutsu(kS1, 0.8 + rr * 0.2, F(1.1 + 0.02), 7.05, 0.07, 0.56, { c: ['#f6efe0', '#f4d8d8', '#d8e6f0', '#f2e6b8', '#f6efe0'][rr], n: 10, rx: 1.5708 });
    dan_(kS1, 0.6, 0, 4.9, 0.5, 0.4, 0.45, '#c9a06a'); dan_(kS1, 1.2, 0, 4.7, 0.5, 0.3, 0.4, '#d2ad78'); dan_(kS1, 0.6, 0.4, 4.9, 0.4, 0.3, 0.4, '#b8905c');
    dan_(kS1, 4.9, 0, 5.2, 0.7, 0.5, 0.5, '#c9a06a'); dan_(kS1, 5.0, 0.5, 5.2, 0.6, 0.4, 0.45, '#d2ad78');
    (function () {
      var ru0 = 2.6, ru1 = 3.9, rv = 4.45;
      [ru0, ru1].forEach(function (u) { M.box(kS1, u - 0.015, u + 0.015, FL, F(1.55), rv - 0.2, rv - 0.17, { c: GR }); M.box(kS1, u - 0.015, u + 0.015, FL, F(1.55), rv + 0.17, rv + 0.2, { c: GR }); M.box(kS1, u - 0.015, u + 0.015, FL, F(0.04), rv - 0.2, rv + 0.2, { c: GR }); });
      M.tsutsu(kS1, ru0, F(1.5), rv, 0.012, ru1 - ru0, { c: '#c8ccd0', n: 6, rz: 1.5708 });
      [[2.8, '#8a5a3a'], [3.2, '#e8e0d0'], [3.6, '#6a8ab0']].forEach(function (a) { M.box(kS1, a[0] - 0.12, a[0] + 0.12, F(0.82), F(1.5), rv - 0.02, rv + 0.02, { c: a[1], sita: 0.15, kado: 0.01 }); M.box(kS1, a[0] - 0.015, a[0] + 0.015, F(1.5), F(1.55), rv - 0.02, rv + 0.02, { c: GR }); });
      M.men(kS1, 3.2, F(1.15), rv - 0.025, 0.14, 0.12, 'minami', { t: 'apron' });
      dan_(kS1, 3.25, 0, rv, 0.5, 0.28, 0.35, '#f4f0e6');
    })();
    (function () {
      var u0 = 5.5, u1 = 5.9, v0 = 4.1, v1 = 4.65;
      [[u0, v0], [u1, v0], [u0, v1], [u1, v1]].forEach(function (p) { M.box(kS1, p[0] - 0.012, p[0] + 0.012, FL, F(1.4), p[1] - 0.012, p[1] + 0.012, { c: ST }); });
      [0.02, 0.5, 0.95, 1.4].forEach(function (y) { M.box(kS1, u0, u1, F(y), F(y + 0.025), v0, v1, { c: ST }); });
      [0.03, 0.52, 0.97].forEach(function (y, i) { M.box(kS1, u0 + 0.03, u1 - 0.03, F(y + 0.025), F(y + 0.025 + [0.36, 0.38, 0.34][i]), v0 + 0.03, v1 - 0.03, { c: ['#f6efe0', '#e8dcc0', '#d8e6f0'][i], sita: 0.12, kado: 0.01 }); });
    })();
    M.men(kS1, 3.0, F(0.005), 4.03, 5.8, 0.05, 'ue', { c: '#e8c030' });
    SN.keikou(M, kS2, 7.0, 8.4, 2.6, CH2, SW.souko, { c: '#f4f8ff' }); SN.keikou(M, kS2, 7.0, 8.4, 5.4, CH2, SW.souko, { c: '#f4f8ff' });
    M.lamp(7.7, CH2 - 0.35, 2.6, '#f4f8ff', 5.0, 0.8, 'souko', MA2); M.lamp(8.6, CH2 - 0.35, 5.4, '#f4f8ff', 5.0, 0.8, 'souko', MA2);
    M.kage(kS2, 6.2, 8.0, 0.1, 1.5, 0.3, FL);
    for (var sk = 0; sk < 2; sk++) for (var sj = 0; sj < 4; sj++)
      M.box(kS2, 6.25 + (sj % 2) * 0.02, 6.95 + (sj % 2) * 0.02, F(sj * 0.17), F(sj * 0.17 + 0.16), 0.2 + sk * 0.62, 0.78 + sk * 0.62, { t: { mae: 'kona', s: 'shiro' }, fit: 'mae', c: '#efe6d2', sita: 0.1, kado: 0.03 });
    for (var sm = 0; sm < 3; sm++) M.box(kS2, 8.1, 8.8, F(sm * 0.17), F(sm * 0.17 + 0.16), 0.3 + (sm % 2) * 0.03, 0.95, { t: { mae: 'kona', s: 'shiro' }, fit: 'mae', c: '#efe6d2', sita: 0.1, kado: 0.03 });
    M.box(kS2, 6.2, 7.0, FL, F(0.1), 0.1, 1.5, { c: '#b8905c', sita: 0.1, kado: 0.01 });
    tana2(kS2, 8.0, 10.8, 6.88, 7.22, 1.9, 4, '#a88660');
    for (var td = 0; td < 4; td++) { var tl = ['#f4f0e0', '#f4f0e0', '#d8e6f0', '#f4d8d8'][td]; dan_(kS2, 8.4 + td * 0.65, 0.08, 7.05, 0.5, 0.3, 0.3, '#c9a06a'); for (var tc = 0; tc < 3; tc++) M.tsutsu(kS2, 8.3 + td * 0.65 + tc * 0.12, F(0.58), 7.05, 0.05, 0.4, { c: tl, n: 8, rx: 1.5708 }); }
    (function () {
      var u0 = 8.9, u1 = 10.9, v0 = 0.06, v1 = 0.52, h = 1.9;
      [u0, (u0 + u1) / 2, u1].forEach(function (u) { [v0 + 0.012, v1 - 0.012].forEach(function (v) { M.box(kS2, u - 0.015, u + 0.015, FL, F(h), v - 0.012, v + 0.012, { c: ST }); }); });
      for (var y = 0; y < 4; y++) M.box(kS2, u0, u1, F(0.06 + y * 0.58), F(0.085 + y * 0.58), v0, v1, { c: '#8a9cae' });
      var lb = [FD(A, 'ふくろ', { w: 96, h: 40, iro: '#7a4a2a' }), FD(A, 'たまご', { w: 96, h: 40, iro: '#7a4a2a' }), FD(A, 'バター', { w: 96, h: 40, iro: '#7a4a2a' }), FD(A, 'ジャム', { w: 96, h: 40, iro: '#7a4a2a' })];
      for (var s = 0; s < 4; s++) for (var c = 0; c < 4; c++) { var ux = u0 + 0.28 + c * 0.45; dan_(kS2, ux, 0.085 + s * 0.58, (v0 + v1) / 2 + 0.01, 0.34, 0.26 + ((c + s) % 3) * 0.04, 0.3, ['#c9a06a', '#d2ad78', '#b8905c'][(c + s) % 3], (c + s) % 2 ? lb[(c + s) % 4] : null); }
    })();
    (function () {
      var lu = 7.55, vt = 0.42, vf = 0.78, vr = 0.08, H = 1.2;
      var af = Math.atan2(vf - vt, H), ar = Math.atan2(vt - vr, H);
      var lf = Math.sqrt((vf - vt) * (vf - vt) + H * H), lr = Math.sqrt((vt - vr) * (vt - vr) + H * H);
      [-0.21, 0.21].forEach(function (d) {
        M.tsutsu(kS2, lu + d, FL, vf, 0.017, lf, { c: '#c8ccd0', n: 6, rx: af });
        M.tsutsu(kS2, lu + d, FL, vr, 0.014, lr, { c: '#aab0b6', n: 6, rx: -ar });
        M.box(kS2, lu + d - 0.006, lu + d + 0.006, F(0.5), F(0.53), 0.24, 0.62, { c: '#b8bcc0' });
        M.box(kS2, lu + d - 0.02, lu + d + 0.02, FL, F(0.02), vf - 0.03, vf + 0.05, { c: '#2a2e32' });
        M.box(kS2, lu + d - 0.02, lu + d + 0.02, FL, F(0.02), vr - 0.05, vr + 0.03, { c: '#2a2e32' });
      });
      [0.3, 0.6, 0.9].forEach(function (yy) {
        var sv = vf - (vf - vt) * yy / H;
        M.box(kS2, lu - 0.21, lu + 0.21, F(yy), F(yy + 0.03), sv - 0.06, sv + 0.06, { c: '#d6dade', kado: 0.004 });
      });
      M.box(kS2, lu - 0.24, lu + 0.24, F(H), F(H + 0.035), vt - 0.14, vt + 0.16, { c: '#d84a3a', kado: 0.01 });
      M.box(kS2, lu - 0.2, lu + 0.2, F(H - 0.04), F(H), vt - 0.12, vt + 0.14, { c: '#b8bcc0' });
      M.kage(kS2, lu - 0.3, lu + 0.3, 0.0, 0.9, 0.2, FL);
    })();
    (function () {
      var tu = 9.4, tv = 1.1;
      var hl = 0.4, hw = 0.25, dh = 0.17;
      M.box(kS2, tu - hl, tu + hl, F(dh - 0.03), F(dh), tv - hw, tv + hw, { c: '#3f6a8f', sita: 0.12, kado: 0.01 });
      M.box(kS2, tu - hl, tu + hl, F(dh - 0.06), F(dh - 0.03), tv - hw + 0.03, tv + hw - 0.03, { c: '#2c4a66' });
      [[-0.32, -0.2], [0.32, -0.2], [-0.32, 0.2], [0.32, 0.2]].forEach(function (pp) {
        var wu = tu + pp[0], wv = tv + pp[1];
        M.box(kS2, wu - 0.035, wu + 0.035, F(0.11), F(dh - 0.06), wv - 0.03, wv + 0.03, { c: '#8a9096', kado: 0.004 });
        M.tsutsu(kS2, wu, F(0.055), wv + 0.02, 0.055, 0.04, { c: '#26292c', n: 14, rx: 1.5708 });
      });
      [-0.22, 0.22].forEach(function (d) { M.tsutsu(kS2, tu - hl + 0.03, F(dh), tv + d, 0.014, 0.78, { c: '#222a30', n: 6 }); });
      M.box(kS2, tu - hl + 0.015, tu - hl + 0.045, F(0.93), F(0.96), tv - 0.24, tv + 0.24, { c: '#222a30', kado: 0.005 });
      dan_(kS2, tu + 0.12, dh, tv, 0.36, 0.28, 0.34, '#c9a06a', FD(A, 'ふくろ', { w: 96, h: 40, iro: '#7a4a2a' }));
      M.box(kS2, tu - 0.33, tu - 0.05, F(dh), F(dh + 0.12), tv - 0.17, tv + 0.17, { t: { mae: 'kona', s: 'shiro' }, fit: 'mae', c: '#efe6d2', sita: 0.1, kado: 0.03 });
      M.kage(kS2, tu - hl - 0.05, tu + hl + 0.05, tv - hw - 0.05, tv + hw + 0.05, 0.2, FL);
      M.tsutsu(kS2, 10.62, FL, 5.1, 0.12, 0.3, { c: '#4a8ac0', r2: 0.1, n: 10 }); M.tsutsu(kS2, 10.62, F(0.3), 5.1, 0.015, 1.1, { c: '#a8804e', n: 5 });
      M.box(kS2, 10.56, 10.68, F(0.04), F(0.08), 5.1 - 0.06, 5.1 + 0.06, { c: '#c8d0d8' });
      M.tsutsu(kS2, 10.9, FL, 5.5, 0.015, 1.3, { c: '#a8804e', n: 5 }); M.box(kS2, 10.82, 10.98, FL, F(0.14), 5.46, 5.54, { c: '#d8c080', sita: 0.15 });
    })();
    M.box(kS2, 6.5, 6.9, F(1.3), F(1.85), 0.05, 0.12, { c: '#aab2b8', sita: 0.12, kado: 0.006 }); M.box(kS2, 6.55, 6.85, F(1.35), F(1.78), 0.12, 0.125, { c: '#8a9298' });
    for (var bk = 0; bk < 6; bk++) M.box(kS2, 6.58 + bk * 0.045, 6.6 + bk * 0.045, F(1.55), F(1.62), 0.125, 0.135, { c: bk % 3 ? '#2a3238' : '#e0e4e6' });
    M.men(kS2, 7.7, F(1.5), 0.06, 0.28, 0.4, 'kita', { t: FD(A, '手洗い\nマスク', { w: 96, h: 128, iro: '#2a7ab0' }) });
    M.men(kS2, 8.3, F(1.55), 0.06, 0.26, 0.34, 'kita', { t: FD(A, '5月', { w: 64, h: 64, iro: '#c0302a' }) });
    M.men(kS2, 10.95, F(1.5), 6.62, 0.3, 0.2, 'mae', { c: '#f2d030', t: FD(A, '階段 ちゅうい', { w: 128, h: 64, iro: '#2a2a2a', ji: '#f2d030' }) });
    M.men(kS2, 10.78, F(0.005), 5.05, 0.05, 2.1, 'ue', { c: '#e8c030' }); M.men(kS2, 11.0, F(0.005), 3.9, 0.7, 0.05, 'ue', { c: '#e8c030' });
    function bars(u0, u1, v0, v1, h, n, along) {
      M.box(kS2, u0, u1, F(h - 0.05), F(h), v0, v1, { c: '#d8c8a8', sita: 0.1 }); M.box(kS2, u0, u1, F(h * 0.5), F(h * 0.5 + 0.03), v0, v1, { c: '#d8c8a8', sita: 0.1 });
      for (var q = 0; q <= n; q++) { var tt = q / n, uu = u0 + (u1 - u0) * tt, vv = v0 + (v1 - v0) * tt; M.box(kS2, uu - 0.012, uu + 0.012, FL, F(h), vv - 0.012, vv + 0.012, { c: '#d8c8a8' }); }
    }
    bars(11.06, 11.1, 4.0, 6.1, 0.95, 9);
    bars(11.1, 11.93, 3.96, 4.0, 0.95, 6);
    (function () {
      var hv = 6.12, gu0 = 10.05, gu1 = 11.08, WH2 = '#f4f0e6';
      M.box(kS2, 11.06, 11.1, FL, F(0.95), hv - 0.04, hv + 0.04, { c: WH2 });
      M.box(kS2, 11.06, 11.1, F(0.12), F(0.18), hv - 0.05, hv + 0.05, { c: '#8a9096', kado: 0.004 }); M.box(kS2, 11.06, 11.1, F(0.7), F(0.76), hv - 0.05, hv + 0.05, { c: '#8a9096', kado: 0.004 });
      M.box(kS2, gu0, gu1, F(0.06), F(0.1), hv - 0.02, hv + 0.02, { c: WH2 }); M.box(kS2, gu0, gu1, F(0.78), F(0.82), hv - 0.02, hv + 0.02, { c: WH2 });
      M.box(kS2, gu0 - 0.02, gu0 + 0.02, F(0.04), F(0.86), hv - 0.025, hv + 0.025, { c: WH2 }); M.box(kS2, gu1 - 0.02, gu1 + 0.02, F(0.04), F(0.86), hv - 0.025, hv + 0.025, { c: WH2 });
      var gn = Math.round((gu1 - gu0) / 0.075);
      for (var g = 1; g < gn; g++) M.box(kS2, gu0 + g * (gu1 - gu0) / gn - 0.008, gu0 + g * (gu1 - gu0) / gn + 0.008, F(0.1), F(0.78), hv - 0.012, hv + 0.012, { c: WH2 });
      M.box(kS2, gu0 - 0.035, gu0 + 0.035, F(0.5), F(0.58), hv - 0.035, hv + 0.035, { c: '#8aa0c8', kado: 0.004 });
      M.box(kSn, 11.06, 11.1, FL, F(0.95), 7.18, 7.28, { c: WH2 });
      M.box(kSn, 11.045, 11.06, F(0.5), F(0.58), 7.19, 7.25, { c: '#8aa0c8', kado: 0.004 });
    })();
    M.kage(kSn, 11.1, 11.95, 6.7, 7.28, 0.22, FL);
    return M.spec(function (t) {
      var K = SN.kuuki(t), A2 = SN.toori(t), S2 = SN.sora(t);
      K.sw = {
        uriba: { asa: 0.7, hiru: 0.65, yuugata: 0.7, tasogare: 0.9, yoru: 0.18 }[t],
        chuubou: 1, ura: { asa: 0.4, hiru: 0.3, yuugata: 0.8, tasogare: 0.9, yoru: 1 }[t],
        case_: t === 'yoru' ? 0 : 1,
        kyuukei: { asa: 0.3, hiru: 0.1, yuugata: 0.5, tasogare: 0.8, yoru: 0.2 }[t],
        souko: { asa: 0.2, hiru: 0.05, yuugata: 0.35, tasogare: 0.6, yoru: 0.1 }[t]
      };
      K.mado = { shoumen: A2, kado: S2, uriba_kara: t === 'yoru' ? [0.3, 0.3, 0.4, 0.3] : [1, 0.95, 0.85, 0.8] };
      if (t === 'yoru') { K.k = 0.32; K.sora = '#3a3f5e'; }
      return K;
    }, SW);
  });
})();
