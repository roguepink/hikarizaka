(function () {
  'use strict';
  var N = window.HZ.naka, E = N.e;
  var MOJI = N.GAKKOU_MOJI = {
    kokuban_hi: '',
    kokuban_nicchoku: '日直',
    kokuban_meate: 'きょうの めあて',
    kokuban_hon: 'わり算の ひっ算の しかたを 考えよう',
    kokuban_shiki: ['72 ÷ 3 = 24', '60 ÷ 3 = 20', '12 ÷ 3 =  4'],
    mokuhyou: 'えがお いっぱい 4年1組',
    jikanwari_dai: 'じかんわり',
    jikanwari_you: ['月', '火', '水', '木', '金'],
    jikanwari_ka: [['国', '算', '理', '社', '体', '音'], ['算', '国', '図', '図', '理', ''], ['国', '算', '社', '外', '道', '学'], ['理', '国', '算', '体', '総', '総'], ['算', '国', '音', '社', '学', '']],
    shuji: ['希望', '友情', '元気', '大空', '青空', '笑顔', '勇気', '未来', '花火', '自然'],
    renraku: 'れんらく',
    kakari: 'かかりの しごと',
    getsu_mokuhyou: '今月の めあて  ろうかは 右がわを 歩こう',
    dayori: 'ひかり坂小だより',
    toshokan: '今月の本',
    fuda: { '4年1組': '4年1組', '5年1組': '5年1組', '6年1組': '6年1組', '図書室': '図書室', 'トイレ': 'トイレ', '教材室': '教材室',
      '職員室': '職員室', '校長室': '校長室', '事務室': '事務室', '保健室': '保健室', '1年1組': '1年1組', '2年1組': '2年1組', '多目的室': '多目的室', '理科準備室': '理科準備室' },
    kai: ['1F', '2F', '3F'],
    kokuban_3a: { meate: 'きょうの めあて', hon: 'わり算の いみを 考えよう', shiki: ['12 ÷ 3 = 4', '12この りんごを 3人で', 'おなじ数ずつ わける'], hi: '' },
    kokuban_3b: { meate: 'きょうの めあて', hon: 'ことばの なかまを あつめよう', shiki: ['くだもの  りんご みかん もも', 'のりもの  バス でんしゃ ふね', 'どうぶつ  ねこ いぬ うさぎ'], hi: '' },
    mokuhyou_3a: 'にこにこ えがおで ありがとう',
    mokuhyou_3b: 'ともだち たいせつ 力を あわせよう',
    jikanwari_ka3: [['国', '算', '体', '理', '音', ''], ['算', '国', '社', '社', '学', ''], ['国', '算', '図', '図', '外', '道'], ['理', '国', '算', '体', '総', '総'], ['算', '国', '音', '書', '学', '']],
    fuda2: ['3年1組', '3年2組', '図工室', '音楽室', '家庭科室'],
    poster_hashiru: ['ろうかは', 'はしらない', 'ぶつかると', 'あぶないよ'],
    hinan: '避難経路図',
    genzaichi: '現在地',
    shoukasen: '消火栓',
    okujou: '屋上',
    tachiiri: 'かってに 出ないこと',
    denshi: ['3じかんめ  さんすう', 'わり算の ひっ算']
  };
  function fnt(px, w, te) { return (w || 700) + ' ' + px + 'px ' + (te ? N.FONT_TE : N.FONT); }
  var YOMERU = /^g_(fuda_|kai_)/;
  function senMode(name) { return /kokuban/.test(name || '') ? 'choke' : /mokuhyou|shuji/.test(name || '') ? 'maru' : 'yoko'; }
  function senCol(fs) {
    var m = /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?/.exec(String(fs)), r, gg, b, a = 1;
    if (m) { r = +m[1]; gg = +m[2]; b = +m[3]; if (m[4] != null) a = +m[4]; }
    else { var h = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(fs)); if (h) { var t = h[1]; if (t.length === 3) t = t[0] + t[0] + t[1] + t[1] + t[2] + t[2]; r = parseInt(t.substr(0, 2), 16); gg = parseInt(t.substr(2, 2), 16); b = parseInt(t.substr(4, 2), 16); } else { r = gg = b = 60; } }
    return [r, gg, b, a];
  }
  function maruGlyph(g, rr, gx, gy, gw, gh, ns) {
    var v = (rr() * 4) | 0;
    function arc(x1, y1, cx1, cy1, x2, y2) { g.beginPath(); g.moveTo(gx + gw * x1, gy + gh * y1); g.quadraticCurveTo(gx + gw * cx1, gy + gh * cy1, gx + gw * x2, gy + gh * y2); g.stroke(); }
    function wa(cx, cy, fx, fy) { var a0 = rr() * 6.28; g.beginPath(); g.ellipse(gx + gw * cx, gy + gh * cy, gw * fx, gh * fy, (rr() - 0.5) * 0.6, a0, a0 + 5.0 + rr() * 0.8); g.stroke(); }
    if (v === 0) { g.beginPath(); g.moveTo(gx + gw * (0.15 + 0.2 * rr()), gy + gh * 0.08); g.bezierCurveTo(gx + gw * (0.75 + 0.2 * rr()), gy + gh * 0.18, gx + gw * (0.05 + 0.2 * rr()), gy + gh * 0.55, gx + gw * (0.35 + 0.3 * rr()), gy + gh * 0.95); g.stroke(); wa(0.66 + 0.1 * rr(), 0.66, 0.18 + 0.06 * rr(), 0.15 + 0.05 * rr()); }
    else if (v === 1) { arc(0.1, 0.3 + 0.1 * rr(), 0.5, -0.1, 0.92, 0.32 + 0.1 * rr()); wa(0.34 + 0.1 * rr(), 0.7, 0.2 + 0.06 * rr(), 0.18 + 0.05 * rr()); }
    else if (v === 2) { arc(0.15, 0.2, 0.55 + 0.2 * rr(), 0.12, 0.85, 0.28 + 0.1 * rr()); arc(0.12, 0.7, 0.5, 0.52 + 0.1 * rr(), 0.9, 0.78 + 0.1 * rr()); }
    else { wa(0.38 + 0.08 * rr(), 0.3, 0.2 + 0.06 * rr(), 0.17 + 0.05 * rr()); g.beginPath(); g.moveTo(gx + gw * 0.2, gy + gh * 0.55); g.bezierCurveTo(gx + gw * (0.7 + 0.2 * rr()), gy + gh * 0.45, gx + gw * (0.9 + 0.1 * rr()), gy + gh * 0.8, gx + gw * (0.45 + 0.2 * rr()), gy + gh * 0.95); g.stroke(); }
    if (ns > 2) arc(0.55, 0.1, 0.8, 0.02, 0.92, 0.16);
  }
  function senFill(g, s, x, y, maxW) {
    s = String(s); var f = g.font || '', mpx = /(\d+(?:\.\d+)?)px/.exec(f), px = mpx ? +mpx[1] : 16, mw = /(\d{3})\s/.exec(f), wt = mw ? +mw[1] : 700;
    var n = s.length, ws = [], tot = 0, i, c;
    for (i = 0; i < n; i++) { c = s.charCodeAt(i); var cw = c === 32 || c === 0x3000 ? 0.4 * px : (c < 0x80 || (c >= 0xff61 && c <= 0xff9f)) ? 0.56 * px : px; ws.push(cw); tot += cw; }
    var sc = (maxW && tot > maxW) ? maxW / tot : 1, al = g.textAlign || 'left';
    var x0 = (al === 'center') ? x - tot * sc / 2 : (al === 'right' || al === 'end') ? x - tot * sc : x;
    var bl = g.textBaseline || 'alphabetic', top = bl === 'top' || bl === 'hanging' ? y : bl === 'middle' ? y - px * 0.45 : bl === 'bottom' || bl === 'ideographic' ? y - px * 0.98 : y - px * 0.84;
    var mode = senMode(g._senName), col = senCol(g.fillStyle), lum = (col[0] + col[1] + col[2]) / 3, rr0 = N.rand((n * 977 + (x0 | 0) * 13 + (top | 0) * 7 + (px | 0)) | 0), cx = x0, i2;
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    if (mode === 'maru') {
      g.strokeStyle = g.fillStyle; g.lineWidth = Math.max(1.2, px * (px > 40 ? 0.12 : wt >= 700 ? 0.085 : 0.07));
      for (i = 0; i < n; i++) {
        var w2 = ws[i] * sc; c = s.charCodeAt(i);
        if (c !== 32 && c !== 0x3000) {
          var rr = N.rand((c * 131 + i * 17 + n * 7) | 0), size = 0.72 + rr() * 0.32, kan = c >= 0x80 && !(c >= 0xff61 && c <= 0xff9f), small = c < 0x80;
          var gw = w2 * (small ? 0.62 : 0.74) * size, gh = px * (small ? 0.58 : 0.78) * size, gx = cx + (w2 - gw) / 2 + (rr() - 0.5) * w2 * 0.08, gy = top + (small ? px * 0.2 : 0) + (px * 0.82 - gh) * (0.4 + 0.6 * rr());
          maruGlyph(g, rr, gx, gy, gw, gh, kan ? 3 : 2);
        }
        cx += w2;
      }
    } else if (mode === 'choke') {
      var base = lum > 150 ? [246, 246, 238] : [236, 240, 232];
      g.lineWidth = Math.max(1, px * 0.05);
      var mid = top + px * 0.5;
      i = 0;
      while (i < n) {
        var len = 2 + ((rr0() * 3) | 0), j2 = Math.min(n, i + len), xs = x0, xe;
        for (i2 = 0; i2 < i; i2++) xs += ws[i2] * sc; xe = xs; for (i2 = i; i2 < j2; i2++) xe += ws[i2] * sc;
        var body = s.slice(i, j2).replace(/[\s　]/g, '');
        if (body.length) {
          xe -= rr0() * px * 0.18;
          g.strokeStyle = 'rgba(' + base.join(',') + ',' + (0.55 + rr0() * 0.2).toFixed(2) + ')';
          g.setLineDash([px * (0.45 + rr0() * 0.5), px * (0.1 + rr0() * 0.25)]);
          g.beginPath(); g.moveTo(xs, mid + (rr0() - 0.5) * px * 0.2);
          for (var xx = xs; xx < xe; xx += px * 0.4) g.quadraticCurveTo(xx + px * 0.2, mid + (rr0() - 0.5) * px * 0.5, Math.min(xe, xx + px * 0.4), mid + (rr0() - 0.5) * px * 0.3);
          g.stroke();
          g.setLineDash([]);
          if (rr0() < 0.55) {
            g.strokeStyle = 'rgba(' + base.join(',') + ',' + (0.34 + rr0() * 0.16).toFixed(2) + ')'; g.lineWidth = Math.max(1.2, px * 0.14);
            var bx2 = xs + (xe - xs) * rr0() * 0.7, by2 = mid + (rr0() - 0.2) * px * 0.35;
            g.beginPath(); g.moveTo(bx2, by2); g.quadraticCurveTo(bx2 + px * 0.2, by2 + (rr0() - 0.5) * px * 0.2, bx2 + px * (0.2 + rr0() * 0.25), by2 + (rr0() - 0.5) * px * 0.15); g.stroke();
            g.lineWidth = Math.max(1, px * 0.05);
          }
        }
        i = j2;
      }
    } else {
      var gr = lum > 190 ? 'rgba(244,244,238,0.62)' : lum > 120 ? 'rgba(118,126,134,0.5)' : 'rgba(96,104,112,0.5)';
      g.strokeStyle = gr; g.lineWidth = Math.max(1, px * 0.065);
      var ly = top + px * 0.52;
      if (n <= 2) { var ll = tot * sc * 0.62; g.beginPath(); g.moveTo(x0 + (tot * sc - ll) / 2, ly); g.lineTo(x0 + (tot * sc + ll) / 2, ly); g.stroke(); }
      else {
        i = 0;
        while (i < n) {
          var len2 = 3 + ((rr0() * 5) | 0), j3 = Math.min(n, i + len2), xs2 = x0, xe2;
          for (i2 = 0; i2 < i; i2++) xs2 += ws[i2] * sc; xe2 = xs2; for (i2 = i; i2 < j3; i2++) xe2 += ws[i2] * sc;
          if (s.slice(i, j3).replace(/[\s　]/g, '').length) { xe2 -= px * (0.15 + rr0() * 0.3); if (xe2 > xs2 + 1) { g.beginPath(); g.moveTo(xs2, ly); g.lineTo(xe2, ly); g.stroke(); } }
          i = j3;
        }
      }
    }
    g.restore();
  }
  N.gakkouSenMoji = function (g, name) {
    if (!g.fillTextReal) g.fillTextReal = g.fillText.bind(g);
    if (!N.GAKKOU_MOJI_SEN || YOMERU.test(name || '')) return g;
    g._senName = name || '';
    g.fillText = function (s, x, y, maxW) { senFill(g, s, x, y, maxW); };
    return g;
  };
  N.gakkouMoyou = function (A) {
    var R = N.rand(77);
    var Q = [];
    function add(name, w, h, draw, m, nowrap) {
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var cg = c.getContext('2d'); N.gakkouSenMoji(cg, name); cg.save(); draw(cg, w, h); cg.restore();
      Q.push({ name: name, w: w, h: h, c: c, m: m, nowrap: nowrap });
    }
    function pack() {
      var P = A.P, S = A.S, SH = A.SH, sky = new Int32Array(S), i, maxY = 0, g = A.g;
      var y0base = A.y + A.rowH;
      for (i = 0; i < S; i++) sky[i] = i < A.x ? y0base : A.y;
      Q.sort(function (p, q) { return (q.h - p.h) || (q.w - p.w); });
      Q.forEach(function (q) {
        var ww = q.w + P * 2, hh = q.h + P * 2, bx = -1, by = 1e9, x, k, y;
        for (x = 0; x + ww <= S; x += 4) {
          y = 0; for (k = x; k < x + ww; k++) if (sky[k] > y) y = sky[k];
          if (y < by) { by = y; bx = x; }
        }
        if (bx < 0 || by + hh > SH) { console.warn('模様の板がいっぱい:', q.name); return; }
        var x0 = bx + P, y0 = by + P, t = q.c, w = q.w, h = q.h;
        g.save(); g.beginPath(); g.rect(x0 - P, y0 - P, w + P * 2, h + P * 2); g.clip();
        g.clearRect(x0 - P, y0 - P, w + P * 2, h + P * 2);
        if (q.nowrap) {
          g.drawImage(t, 0, 0, w, 1, x0, y0 - P, w, P); g.drawImage(t, 0, h - 1, w, 1, x0, y0 + h, w, P);
          g.drawImage(t, 0, 0, 1, h, x0 - P, y0, P, h); g.drawImage(t, w - 1, 0, 1, h, x0 + w, y0, P, h);
          g.drawImage(t, 0, 0, 1, 1, x0 - P, y0 - P, P, P);
          g.drawImage(t, x0, y0);
        } else {
          for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) g.drawImage(t, x0 + a * w, y0 + b * h);
        }
        g.restore();
        for (k = bx; k < bx + ww; k++) sky[k] = by + hh;
        if (by + hh > maxY) maxY = by + hh;
        var mm = q.m == null ? 1 : q.m;
        A.r[q.name] = { rect: [x0 / S, 1 - (y0 + h) / SH, w / S, h / SH], m: typeof mm === 'number' ? [mm, mm] : mm };
        t.width = 1; t.height = 1;
      });
      A.x = 0; A.y = maxY; A.rowH = 0;
      Q = [];
    }
    add('g_yuka_ki', 256, 256, function (g, w, h) { E.mokume(g, w, h, { iro: '#d9b789', ita: 4, yoko: true, seed: 31, tsugime: true }); }, 1.2);
    add('g_yuka_rouka', 256, 256, function (g, w, h) {
      E.fill(g, '#c9dcc4', 0, 0, w, h); E.tsubu(g, w, h, 500, '#a9c2a3', 0.35, 2, 3);
      g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, 0, w, 3);
    }, 1.8);
    add('g_yuka_tile', 256, 256, function (g, w, h) { E.tile(g, w, h, 2, 2, '#c8c9c4', '#a9aba6', 0.06, 9); }, 0.6);
    add('g_kaidan', 128, 128, function (g, w, h) { E.fill(g, '#c3d0c4', 0, 0, w, h); E.tsubu(g, w, h, 200, '#9fb0a1', 0.3, 2, 5); }, 1.0);
    add('g_kabe', 128, 128, function (g, w, h) { E.fill(g, '#f5f1e6', 0, 0, w, h); E.tsubu(g, w, h, 400, '#ddd5c4', 0.25, 1, 17); }, 1.5);
    add('g_tsukue', 128, 128, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#dcc094', ita: 3, seed: 53 });
      g.strokeStyle = 'rgba(90,70,50,0.28)'; g.lineWidth = 1;
      for (var i = 0; i < 5; i++) { var x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8 + R() * 22, y + (R() - 0.5) * 10); g.stroke(); }
      g.fillStyle = 'rgba(70,60,50,0.18)'; for (var j = 0; j < 4; j++) g.fillRect(R() * w, R() * h, 2 + R() * 3, 2);
    }, 0.6);
    add('g_koshi', 128, 128, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#cfae84', ita: 3, seed: 41 });
    }, 0.9);
    add('g_tenjou', 128, 128, function (g, w, h) {
      E.fill(g, '#f7f6f1', 0, 0, w, h);
      var r2 = N.rand(5); g.fillStyle = 'rgba(150,145,135,0.35)';
      for (var i = 0; i < 160; i++) g.fillRect(r2() * w, r2() * h, 1.5, 1.5);
      g.fillStyle = 'rgba(160,155,145,0.45)'; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h);
    }, 0.6);
    add('g_carpet', 128, 128, function (g, w, h) { E.fill(g, '#c9dba8', 0, 0, w, h); E.tsubu(g, w, h, 900, '#a7bf84', 0.4, 1, 23); }, 1.0);
    add('g_sunoko', 128, 128, function (g, w, h) { E.fill(g, '#8a6a4a', 0, 0, w, h); for (var i = 0; i < 4; i++) { E.mokume(g, w, h / 4 - 4, { iro: '#d4b48a', ita: 1, yoko: true, seed: 50 + i }); g.translate(0, h / 4); } }, 0.5);
    add('g_curtain', 128, 128, function (g, w, h) {
      for (var x = 0; x < w; x++) { var k = 0.9 + 0.1 * Math.sin(x / w * Math.PI * 8); g.fillStyle = 'rgb(' + (246 * k | 0) + ',' + (232 * k | 0) + ',' + (190 * k | 0) + ')'; g.fillRect(x, 0, 1, h); }
    }, [0.5, 1.0]);
    add('g_kumori', 64, 64, function (g, w, h) { E.fill(g, '#d3dfe4', 0, 0, w, h); E.tsubu(g, w, h, 300, '#f4f8f8', 0.5, 1, 7); }, 0.5);
    function kokubanDraw(g, w, h, s) {
      g.save(); g.scale(s, s); var W = 768, H = 256;
      E.fill(g, '#2f5a48', 0, 0, W, H);
      var r3 = N.rand(9), i;
      for (i = 0; i < 7; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.018 + r3() * 0.02) + ')'; g.beginPath(); g.ellipse(r3() * W, r3() * H, 90 + r3() * 140, 26 + r3() * 30, (r3() - 0.5) * 0.3, 0, 7); g.fill(); }
      g.lineCap = 'round'; g.strokeStyle = 'rgba(236,240,232,0.07)';
      for (i = 0; i < 11; i++) { var ex = 30 + r3() * (W - 160), ey = 30 + r3() * (H - 80), ln = 70 + r3() * 170; g.lineWidth = 16 + r3() * 14; g.beginPath(); g.moveTo(ex, ey); g.quadraticCurveTo(ex + ln / 2, ey + (r3() - 0.5) * 26, ex + ln, ey + (r3() - 0.5) * 12); g.stroke(); }
      for (i = 0; i < 520; i++) { var dy = H * (0.35 + 0.65 * Math.sqrt(r3())); g.fillStyle = 'rgba(244,244,236,' + (0.10 + r3() * 0.2) + ')'; g.fillRect(r3() * W, dy, 1.2, 1.2); }
      var c = 'rgba(248,246,236,0.92)';
      g.font = fnt(20, 600, true); g.fillStyle = c; g.textAlign = 'left';
      g.fillText(MOJI.kokuban_meate, 26, 44);
      g.strokeStyle = 'rgba(250,215,90,0.85)'; g.lineWidth = 2; g.strokeRect(20, 22, 170, 30);
      g.font = fnt(24, 600, true); g.fillText(MOJI.kokuban_hon, 26, 88);
      g.font = fnt(22, 500, true); MOJI.kokuban_shiki.forEach(function (t, j) { g.fillText(t, 60, 132 + j * 34); });
      g.strokeStyle = 'rgba(240,150,140,0.8)'; g.beginPath(); g.moveTo(52, 140); g.lineTo(200, 140); g.stroke();
      g.textAlign = 'right'; g.font = fnt(20, 600, true); g.fillText(MOJI.kokuban_hi, W - 26, 40);
      g.font = fnt(18, 600, true); g.fillText(MOJI.kokuban_nicchoku, W - 70, H - 50);
      g.strokeStyle = 'rgba(248,246,236,0.6)'; g.strokeRect(W - 62, H - 72, 42, 52);
      g.fillStyle = 'rgba(245,180,200,0.7)'; for (var p = 0; p < 5; p++) { var a = p / 5 * Math.PI * 2; g.beginPath(); g.arc(W - 150 + Math.cos(a) * 9, 150 + Math.sin(a) * 9, 7, 0, 7); g.fill(); }
      g.fillStyle = 'rgba(250,215,90,0.85)'; g.beginPath(); g.arc(W - 150, 150, 5, 0, 7); g.fill();
      g.restore();
    }
    N.gakkouKokubanDraw = kokubanDraw;
    add('g_kokuban', 768, 256, function (g, w, h) { kokubanDraw(g, w, h, 1); }, 1, true);
    add('g_kokuban_ushiro', 384, 192, function (g, w, h) {
      E.fill(g, '#355e4c', 0, 0, w, h);
      g.font = fnt(18, 600, true); g.fillStyle = 'rgba(248,246,236,0.9)'; g.fillText(MOJI.renraku, 16, 30);
      ['・音楽の教科書', '・名ふだを つける', '・図書の本を返す'].forEach(function (s, i) { g.fillText(s, 20, 70 + i * 32); });
    }, 1, true);
    function keiji(name, seed, n) {
      add(name, 512, 192, function (g, w, h) {
        E.fill(g, '#c9a878', 0, 0, w, h); E.tsubu(g, w, h, 900, '#a88656', 0.4, 2, seed);
        var r4 = N.rand(seed), x = 10;
        var C = ['#fbfaf4', '#fff3c9', '#e4f1fb', '#fde6e6', '#e9f6df', '#fbfaf4'];
        while (x < w - 40) {
          var pw = 46 + r4() * 50, ph = 60 + r4() * 90, y = 12 + r4() * (h - ph - 24);
          g.fillStyle = 'rgba(80,60,40,0.18)'; g.fillRect(x + 3, y + 3, pw, ph);
          g.fillStyle = C[(r4() * C.length) | 0]; g.fillRect(x, y, pw, ph);
          g.fillStyle = ['#e36a5c', '#4f8fc6', '#f0b532', '#6aa860'][(r4() * 4) | 0]; g.fillRect(x + pw / 2 - 3, y - 2, 6, 6);
          g.fillStyle = 'rgba(70,80,90,0.35)'; for (var l = 0; l < 4; l++) g.fillRect(x + 6, y + 14 + l * 12, pw - 12 - r4() * 14, 3);
          if (r4() < 0.5) { g.fillStyle = ['#f6b0a8', '#a9d1ee', '#bfe0a2', '#f8d77a'][(r4() * 4) | 0]; g.fillRect(x + 6, y + ph - 34, pw - 12, 26); }
          x += pw + 8 + r4() * 14;
        }
      }, 1, true);
    }
    keiji('g_keiji1', 11, 8); keiji('g_keiji2', 12, 8); keiji('g_keiji3', 13, 8);
    add('g_shuji', 768, 192, function (g, w, h) {
      E.fill(g, '#c9a878', 0, 0, w, h);
      var n = MOJI.shuji.length, pw = (w - 20) / n, R2 = N.rand(2212), FUDE = '"YuKyokasho","游教科書体","Hiragino Mincho ProN",serif';
      var KUSE = [[0.92, 0.98, 0.00, 1.00, 1.00], [0.30, 0.78, 0.04, 1.08, 1.06], [0.45, 0.95, 0.00, 1.12, 1.10], [0.20, 0.88, 0.10, 1.02, 0.94],
                  [0.88, 1.00, 0.00, 0.98, 1.00], [0.38, 1.06, -0.05, 0.92, 1.12], [0.15, 0.72, 0.06, 1.18, 1.04], [0.55, 0.92, 0.07, 1.00, 0.96],
                  [0.90, 0.97, 0.00, 1.00, 1.02], [0.28, 0.85, -0.03, 1.10, 1.08]];
      var cv = document.createElement('canvas'), cg = cv.getContext('2d');
      MOJI.shuji.forEach(function (s, i) {
        var q = KUSE[i % KUSE.length], k = q[0], bure = 1 - k;
        var x = 10 + i * pw, y = 8 + (i % 2) * 4, PW = pw - 8, PH = h - 20, px = x + 4;
        g.fillStyle = '#fbfaf6'; g.fillRect(px, y, PW, PH);
        g.fillStyle = 'rgba(120,110,90,0.07)'; g.fillRect(px + PW / 2 - 0.5, y + 3, 1, PH - 6);
        cv.width = Math.ceil(PW); cv.height = Math.ceil(PH); cg.clearRect(0, 0, cv.width, cv.height);
        var nn = s.length, top = 6, bot = PH * 0.80, cell = (bot - top) / nn;
        var base = Math.min(PW * (0.80 + 0.16 * bure), cell * (0.90 + 0.12 * bure));
        for (var c = 0; c < nn; c++) {
          var sz = (c === 0 ? q[3] : q[1]) * (1 + (R2() - 0.5) * 0.10 * bure), fs = base * sz;
          var rot = (R2() - 0.5) * 0.20 * (0.25 + bure), dx = PW * q[2] * (c + 0.5) + (R2() - 0.5) * PW * 0.06 * bure, dy = (R2() - 0.5) * cell * 0.06 * bure;
          cg.save(); cg.translate(PW / 2 + dx, top + cell * (c + 0.5) + dy); cg.rotate(rot); cg.scale(q[4], 1 + (1 - q[4]) * 0.5);
          cg.textAlign = 'center'; cg.textBaseline = 'middle'; cg.font = '700 ' + fs.toFixed(1) + 'px ' + FUDE;
          cg.lineJoin = 'round'; cg.lineCap = 'round'; cg.strokeStyle = cg.fillStyle = '#121113';
          cg.shadowColor = 'rgba(18,17,19,0.55)'; cg.shadowBlur = 1.2 + 1.6 * bure;
          cg.lineWidth = fs * (0.012 + 0.075 * bure);
          cg.strokeText(s[c], 0, 0); cg.fillText(s[c], 0, 0);
          cg.restore();
        }
        cg.shadowBlur = 0; cg.globalCompositeOperation = 'destination-out';
        for (var t = 0; t < 4 + bure * 6; t++) {
          var ky = top + R2() * (bot - top), kx = R2() * PW * 0.6;
          cg.strokeStyle = 'rgba(0,0,0,' + (0.35 + R2() * 0.4).toFixed(2) + ')'; cg.lineWidth = 0.6 + R2() * 0.9;
          cg.beginPath(); cg.moveTo(kx, ky); cg.lineTo(kx + PW * (0.2 + R2() * 0.3), ky + (R2() - 0.5) * 3); cg.stroke();
        }
        cg.globalCompositeOperation = 'source-over';
        g.drawImage(cv, px, y);
        var nx = px + PW * 0.17, ny = y + PH * 0.80, nc = 3 + ((i * 7) % 2), cs = Math.min(9, (PH * 0.18) / nc);
        g.strokeStyle = 'rgba(25,24,26,0.85)'; g.lineWidth = 1.1; g.lineCap = 'round';
        for (var m = 0; m < nc; m++) {
          var cy = ny + m * cs * 1.05, kk = 2 + ((R2() * 3) | 0);
          g.beginPath();
          for (var e = 0; e < kk; e++) {
            var a = R2(), x0 = nx - cs * 0.4 + R2() * cs * 0.3, y0 = cy + R2() * cs * 0.7;
            if (a < 0.45) { g.moveTo(x0, y0); g.lineTo(x0 + cs * (0.4 + R2() * 0.4), y0 + (R2() - 0.5)); }
            else if (a < 0.8) { g.moveTo(x0 + cs * 0.3, y0 - cs * 0.15); g.lineTo(x0 + cs * 0.3 + (R2() - 0.5), y0 + cs * 0.5); }
            else { g.moveTo(x0 + cs * 0.5, y0); g.lineTo(x0 + cs * 0.1, y0 + cs * 0.45); }
          }
          g.stroke();
        }
        g.strokeStyle = 'rgba(205,60,50,0.9)'; g.lineWidth = 1.6;
        var rx = px + PW * 0.84, ry = y + 9;
        g.beginPath(); g.arc(rx, ry, 5.5, 0, 6.3); g.stroke();
        if (k > 0.8) { g.beginPath(); g.arc(rx, ry, 3, 0, 6.3); g.stroke(); }
      });
    }, 1, true);
    add('g_mokuhyou', 768, 96, function (g, w, h) {
      E.fill(g, '#fbf6e2', 0, 0, w, h); g.strokeStyle = '#e8a64a'; g.lineWidth = 6; g.strokeRect(5, 5, w - 10, h - 10);
      g.font = fnt(42, 800); g.fillStyle = '#3a5a8a'; g.textAlign = 'center'; g.fillText(MOJI.mokuhyou, w / 2, 64);
    }, 1, true);
    add('g_jikanwari', 256, 256, function (g, w, h) {
      E.fill(g, '#fbfaf4', 0, 0, w, h); g.fillStyle = '#e9f0d8'; g.fillRect(0, 0, w, 46);
      g.font = fnt(24, 800); g.fillStyle = '#2f4a6a'; g.textAlign = 'center'; g.fillText(MOJI.jikanwari_dai, w / 2, 33);
      var cw = (w - 30) / 5, ch = (h - 80) / 6;
      g.strokeStyle = 'rgba(80,90,100,0.4)'; g.lineWidth = 1.5;
      MOJI.jikanwari_you.forEach(function (d, i) { g.font = fnt(18, 800); g.fillStyle = '#4a5a6a'; g.fillText(d, 30 + cw * (i + 0.5), 68);
        MOJI.jikanwari_ka[i].forEach(function (k, j) { g.strokeRect(30 + cw * i, 78 + ch * j, cw, ch); g.fillStyle = ['#e36a5c', '#4f8fc6', '#6aa860', '#d39a2c', '#8a6fc0', '#3fa7a3'][j % 6]; g.font = fnt(20, 800); g.fillText(k, 30 + cw * (i + 0.5), 78 + ch * (j + 0.75)); }); });
      g.textAlign = 'left'; g.font = fnt(14, 700); g.fillStyle = '#4a5a6a'; for (var j = 0; j < 6; j++) g.fillText(String(j + 1), 10, 78 + ch * (j + 0.7));
    }, 1, true);
    add('g_kakari', 256, 192, function (g, w, h) {
      E.fill(g, '#fff4d6', 0, 0, w, h); g.font = fnt(20, 800); g.fillStyle = '#7a4a2a'; g.textAlign = 'center'; g.fillText(MOJI.kakari, w / 2, 28);
      var C = ['#f6b0a8', '#a9d1ee', '#bfe0a2', '#f8d77a', '#d9c2ee', '#fbd0a6'];
      for (var i = 0; i < 6; i++) { E.maru(g, 40 + (i % 3) * 88, 80 + Math.floor(i / 3) * 64, 24, C[i]); }
    }, 1, true);
    add('g_getsu', 512, 96, function (g, w, h) {
      E.fill(g, '#eaf4fb', 0, 0, w, h); g.strokeStyle = '#4f8fc6'; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8);
      g.font = fnt(30, 800); g.fillStyle = '#2f4a6a'; g.textAlign = 'center'; g.fillText(MOJI.getsu_mokuhyou, w / 2, 60, w - 30);
    }, 1, true);
    add('g_dayori', 256, 320, function (g, w, h) {
      E.fill(g, '#fbfaf4', 0, 0, w, h); g.fillStyle = '#f3d3cf'; g.fillRect(0, 0, w, 56);
      g.font = fnt(22, 800); g.fillStyle = '#8a3a34'; g.textAlign = 'center'; g.fillText(MOJI.dayori, w / 2, 36, w - 16);
      g.fillStyle = 'rgba(70,80,90,0.4)'; for (var l = 0; l < 14; l++) g.fillRect(16, 76 + l * 16, w - 32 - (l % 3) * 30, 4);
      g.fillStyle = '#bfe0a2'; g.fillRect(150, 150, 80, 60);
    }, 1, true);
    add('g_locker', 768, 192, function (g, w, h) {
      E.fill(g, '#d9bf98', 0, 0, w, h);
      var nc = 13, nr = 3, cw = w / nc, ch = h / nr, RC = ['#2f3a4a', '#9a3a3a', '#5a3a2a', '#c0506a', '#3a5a8a', '#7a5a9a', '#2f3a4a', '#a06a3a'];
      for (var r = 0; r < nr; r++) for (var c = 0; c < nc; c++) {
        var x = c * cw, y = r * ch;
        g.fillStyle = '#6f5a44'; g.fillRect(x + 4, y + 4, cw - 8, ch - 8);
        if (R() < 0.82) { g.fillStyle = RC[(R() * RC.length) | 0]; E.kadomaru(g, x + 9, y + 12, cw - 18, ch - 18, 8); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x + 12, y + 16, cw - 24, 5); }
        else if (R() < 0.5) { g.fillStyle = '#e9e2d0'; g.fillRect(x + 12, y + ch - 30, cw - 24, 20); }
        g.fillStyle = '#fbfaf4'; g.fillRect(x + cw / 2 - 12, y + 2, 24, 7);
      }
    }, 1, true);
    var RAN = N.GAKKOU_RAN = ['#b8333c', '#25262b', '#c2475a', '#2d3e6b', '#b8333c', '#7a3f2a', '#25262b', '#d3a04a', '#b8333c', '#5a3f7a', '#c2475a', '#9a2f3f',
      '#b8333c', '#3d6aa8', '#25262b', '#e07a96', '#9a2f3f', '#2d3e6b', '#25262b', '#2d3e6b', '#b8333c', '#25262b', '#5aa0c8', '#c2475a'];
    function shadeC(c, k) { var r = N.rgb(c); return 'rgb(' + Math.min(255, r[0] * 255 * k | 0) + ',' + Math.min(255, r[1] * 255 * k | 0) + ',' + Math.min(255, r[2] * 255 * k | 0) + ')'; }
    add('g_locker24', 768, 192, function (g, w, h) {
      E.fill(g, '#d9bf98', 0, 0, w, h);
      var nc = 12, nr = 2, cw = w / nc, ch = h / nr, rr = N.rand(2412);
      for (var r = 0; r < nr; r++) for (var c = 0; c < nc; c++) {
        var x = c * cw, y = r * ch, no = r * nc + c, col = RAN[no];
        g.fillStyle = '#6a5540'; g.fillRect(x + 4, y + 4, cw - 8, ch - 8);
        g.fillStyle = 'rgba(30,20,10,0.35)'; g.fillRect(x + 4, y + 4, cw - 8, 8); g.fillRect(x + 4, y + 4, 5, ch - 8);
        g.fillStyle = 'rgba(255,240,210,0.16)'; g.fillRect(x + 4, y + ch - 12, cw - 8, 8);
        var bx0 = x + 14, bw = cw - 28, bt = y + 20, bh = ch - 32;
        g.fillStyle = shadeC(col, 0.58); g.beginPath(); g.moveTo(bx0 - 6, bt + 5); g.lineTo(bx0, bt); g.lineTo(bx0, bt + bh); g.lineTo(bx0 - 6, bt + bh - 3); g.closePath(); g.fill();
        g.fillStyle = shadeC(col, 0.86); E.kadomaru(g, bx0, bt + 6, bw, bh - 6, 6); g.fill();
        g.fillStyle = shadeC(col, 1.1); E.kadomaru(g, bx0 - 1.5, bt - 1, bw + 3, bh * 0.7, 8); g.fill();
        g.strokeStyle = shadeC(col, 0.55); g.lineWidth = 1.6; E.kadomaru(g, bx0 - 1.5, bt - 1, bw + 3, bh * 0.7, 8); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,0.26)'; g.lineWidth = 1; g.setLineDash([3, 2.5]); E.kadomaru(g, bx0 + 2.5, bt + 3, bw - 5, bh * 0.7 - 7, 6); g.stroke(); g.setLineDash([]);
        g.fillStyle = 'rgba(255,255,255,0.2)'; g.fillRect(bx0 + 4, bt + 5, bw * 0.45, 3);
        var kx = bx0 + bw / 2 - 4.5, ky = bt + bh * 0.7 - 11;
        g.fillStyle = col === '#25262b' || col === '#2d3e6b' ? '#c9ced2' : '#d9b45a'; g.fillRect(kx, ky, 9, 12); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(kx + 1.5, ky + 1.5, 2.5, 8);
        g.strokeStyle = shadeC(col, 0.5); g.lineWidth = 3.5; g.beginPath(); g.moveTo(bx0 + bw - 3, bt + 14); g.quadraticCurveTo(bx0 + bw + 7, bt + 26, x + cw - 6, bt + bh * 0.62); g.stroke();
        g.fillStyle = '#fbfaf4'; g.fillRect(x + cw / 2 - 10, y + 6, 20, 7);
        g.strokeStyle = 'rgba(70,80,90,0.55)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + cw / 2 - 7, y + 8.2); g.lineTo(x + cw / 2 + 3 + rr() * 4, y + 8.2); g.moveTo(x + cw / 2 - 7, y + 11); g.lineTo(x + cw / 2 + rr() * 5, y + 11); g.stroke();
      }
    }, 1, true);
    function getabakoDraw(gomu, seed, sc) {
      return function (g, w, h) {
        E.fill(g, '#cfd4d3', 0, 0, w, h);
        var nc = 8, nr = 6, cw = w / nc, ch = h / nr, r5 = N.rand(seed), SOTO = ['#3a4a5a', '#c84a3c', '#4f8fc6', '#2f2f33', '#e88aa0', '#7a8a9a', '#8a6a4a', '#5a6a3a'];
        for (var r = 0; r < nr; r++) for (var c = 0; c < nc; c++) {
          var x = c * cw, y = r * ch, q = r5();
          g.fillStyle = '#7f8a8c'; g.fillRect(x + 2 * sc, y + 2 * sc, cw - 4 * sc, ch - 4 * sc);
          g.fillStyle = 'rgba(30,40,45,0.25)'; g.fillRect(x + 2 * sc, y + 2 * sc, cw - 4 * sc, 4 * sc);
          if (q < 0.78) {
            g.fillStyle = SOTO[(r5() * SOTO.length) | 0];
            E.kadomaru(g, x + 5 * sc, y + ch * 0.42, cw * 0.38, ch * 0.44, 4 * sc); g.fill(); E.kadomaru(g, x + cw * 0.52, y + ch * 0.42, cw * 0.38, ch * 0.44, 4 * sc); g.fill();
            g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(x + 5 * sc, y + ch * 0.78, cw * 0.38, 2 * sc); g.fillRect(x + cw * 0.52, y + ch * 0.78, cw * 0.38, 2 * sc);
          } else if (q < 0.95) {
            [x + 5 * sc, x + cw * 0.52].forEach(function (sx) { g.fillStyle = '#f7f6f1'; E.kadomaru(g, sx, y + ch * 0.42, cw * 0.38, ch * 0.44, 4 * sc); g.fill(); g.fillStyle = gomu; g.fillRect(sx + 1 * sc, y + ch * 0.72, cw * 0.38 - 2 * sc, ch * 0.14); });
          }
          g.fillStyle = '#fbfaf4'; g.fillRect(x + cw / 2 - 8 * sc, y + 3 * sc, 16 * sc, 5 * sc);
        }
      };
    }
    N.gakkouGetabakoDraw = getabakoDraw;
    function getabakoE(name, gomu, seed) { add(name, 384, 160, getabakoDraw(gomu, seed, 1), 1, true); }
    getabakoE('g_getabako_ao', '#3f78b8', 4101); getabakoE('g_getabako_aka', '#d0463c', 4102); getabakoE('g_getabako_midori', '#4f9a5a', 4103);
    (function () {
      var c0 = document.createElement('canvas'); c0.width = 512; c0.height = 256; var g0 = c0.getContext('2d'), nc0 = 8, nr0 = 6;
      for (var r0 = 0; r0 < nr0; r0++) for (var c1 = 0; c1 < nc0; c1++) { var q0 = R(); if (q0 < 0.78) R(); }
      c0.width = 1; c0.height = 1; g0 = null;
    })();
    add('g_hondana', 256, 256, function (g, w, h) {
      E.fill(g, '#8a6a4a', 0, 0, w, h);
      var C = ['#c94f45', '#3f6f9e', '#e0b23c', '#4f8f5a', '#f4efe2', '#8a5aa0', '#d97a3a', '#2f4a6a', '#9fc0d8', '#e6a0b0'];
      for (var r = 0; r < 2; r++) { var x = 2, y0 = r * h / 2;
        g.fillStyle = '#6a4e36'; g.fillRect(0, y0 + h / 2 - 8, w, 8);
        while (x < w - 4) { var bw = 8 + R() * 14, bh = h / 2 - 16 - R() * 26; g.fillStyle = C[(R() * C.length) | 0]; g.fillRect(x, y0 + h / 2 - 8 - bh, bw - 1.5, bh); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 2, y0 + h / 2 - 8 - bh + 8, bw - 5, 3); x += bw; if (R() < 0.05) x += 14; } }
    }, [0.9, 0.7]);
    add('g_ehon', 256, 128, function (g, w, h) {
      E.fill(g, '#8a6a4a', 0, 0, w, h);
      var C = ['#f6d36a', '#a9d1ee', '#f6b0a8', '#bfe0a2', '#d9c2ee'];
      for (var i = 0; i < 4; i++) { g.fillStyle = C[i % 5]; g.fillRect(8 + i * 62, 14, 54, 100); g.fillStyle = 'rgba(255,255,255,0.6)'; E.maru(g, 35 + i * 62, 60, 14, 'rgba(255,255,255,0.7)'); }
    }, [0.9, 0.45]);
    add('g_juuden', 256, 256, function (g, w, h) {
      E.fill(g, '#e8ebec', 0, 0, w, h); g.strokeStyle = 'rgba(80,90,95,0.5)'; g.lineWidth = 3;
      g.strokeRect(8, 8, w / 2 - 12, h - 16); g.strokeRect(w / 2 + 4, 8, w / 2 - 12, h - 16);
      g.fillStyle = 'rgba(80,90,95,0.35)'; for (var y = 30; y < h - 30; y += 12) { g.fillRect(24, y, w / 2 - 44, 4); g.fillRect(w / 2 + 20, y, w / 2 - 44, 4); }
      g.fillStyle = '#5fbf6a'; g.fillRect(w / 2 - 16, 18, 8, 8); g.fillStyle = '#7d868b'; g.fillRect(w / 2 - 22, h / 2, 6, 24); g.fillRect(w / 2 + 16, h / 2, 6, 24);
    }, 1, true);
    add('g_to', 128, 256, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#c9a77c', ita: 1, seed: 61 });
      g.fillStyle = 'rgba(90,60,30,0.35)'; g.fillRect(0, 0, 4, h); g.fillRect(w - 4, 0, 4, h); g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4);
      g.fillStyle = '#cfe0e6'; g.fillRect(16, 22, w - 32, h * 0.38); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(20, 26, 10, h * 0.34);
      g.fillStyle = '#6f5a44'; g.fillRect(w - 26, h * 0.52, 10, 26);
    }, 1, true);
    add('g_to_kumori', 128, 256, function (g, w, h) {
      E.mokume(g, w, h, { iro: '#c9a77c', ita: 1, seed: 63 });
      g.fillStyle = 'rgba(90,60,30,0.35)'; g.fillRect(0, 0, 4, h); g.fillRect(w - 4, 0, 4, h); g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4);
      g.fillStyle = '#dfe6e6'; g.fillRect(16, 22, w - 32, h * 0.38); E.tsubu(g, w, h * 0.45, 200, '#ffffff', 0.5, 1, 9);
      g.fillStyle = '#6f5a44'; g.fillRect(w - 26, h * 0.52, 10, 26);
    }, 1, true);
    add('g_tetsu_to', 128, 256, function (g, w, h) {
      E.fill(g, '#b8c2c6', 0, 0, w, h); g.fillStyle = 'rgba(60,70,75,0.45)'; g.fillRect(w / 2 - 1, 0, 2, h); g.fillRect(0, 0, w, 3);
      g.fillStyle = '#7d868b'; g.fillRect(w / 2 - 16, h * 0.5, 8, 22); g.fillRect(w / 2 + 8, h * 0.5, 8, 22);
    }, 1, true);
    Object.keys(MOJI.fuda).forEach(function (k) {
      add('g_fuda_' + k, 256, 72, function (g, w, h) {
        E.fill(g, '#fbfaf4', 0, 0, w, h); g.fillStyle = '#3f6f9e'; g.fillRect(0, 0, 14, h); g.fillRect(w - 14, 0, 14, h);
        g.font = fnt(38, 800); g.fillStyle = '#2b3a4a'; g.textAlign = 'center'; g.fillText(MOJI.fuda[k], w / 2, 50, w - 40);
      }, 1, true);
    });
    MOJI.kai.forEach(function (k) { add('g_kai_' + k, 96, 96, function (g, w, h) { E.fill(g, '#2f5a7a', 0, 0, w, h); g.font = fnt(52, 800); g.fillStyle = '#fbfaf4'; g.textAlign = 'center'; g.fillText(k, w / 2, 66); }, 1, true); });
    function tokeiE(name, hh, mm) {
      add(name, 128, 128, function (g, w, h) {
        E.fill(g, '#e8ebec', 0, 0, w, h); E.maru(g, 64, 64, 60, '#5a6a78'); E.maru(g, 64, 64, 54, '#fbfaf6');
        g.fillStyle = '#2f3a46'; for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; g.fillRect(64 + Math.sin(a) * 46 - 2, 64 - Math.cos(a) * 46 - 2, 4, 4); }
        var ah = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, am = mm / 60 * Math.PI * 2;
        g.strokeStyle = '#2f3a46'; g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(ah) * 28, 64 - Math.cos(ah) * 28); g.stroke();
        g.lineWidth = 4; g.beginPath(); g.moveTo(64, 64); g.lineTo(64 + Math.sin(am) * 42, 64 - Math.cos(am) * 42); g.stroke();
      }, 1, true);
    }
    tokeiE('g_tokei', 10, 32);
    [['asa', 8, 20], ['hiru', 12, 40], ['yuugata', 15, 30], ['tasogare', 17, 30], ['yoru', 19, 0]].forEach(function (q) { tokeiE('g_tokei_' + q[0], q[1], q[2]); });
    add('g_shoukasen', 128, 160, function (g, w, h) {
      E.fill(g, '#d2453c', 0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 3; g.strokeRect(6, 6, w - 12, h - 12);
      g.font = fnt(30, 800); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.fillText(MOJI.shoukasen, w / 2, 56); E.maru(g, w / 2, 110, 14, '#ffe08a');
    }, 1, true);
    add('g_hijou', 192, 96, function (g, w, h) {
      E.fill(g, '#3fae6a', 0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(w - 64, 12, 48, h - 24);
      g.fillStyle = '#3fae6a'; g.fillRect(w - 50, 24, 20, h - 36);
      E.maru(g, 54, 26, 10, '#ffffff'); g.strokeStyle = '#ffffff'; g.lineWidth = 9; g.lineCap = 'round';
      g.beginPath(); g.moveTo(52, 40); g.lineTo(46, 62); g.lineTo(30, 80); g.moveTo(46, 62); g.lineTo(66, 80); g.moveTo(50, 46); g.lineTo(72, 52); g.moveTo(50, 46); g.lineTo(30, 52); g.stroke();
    }, 1, true);
    add('g_ashiato', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      [[40, 90], [80, 40]].forEach(function (p) { g.fillStyle = 'rgba(240,160,60,0.9)'; g.beginPath(); g.ellipse(p[0], p[1], 14, 22, 0, 0, 7); g.fill(); [-10, -3, 4, 10].forEach(function (d, i) { E.maru(g, p[0] + d, p[1] - 28 - (i === 1 || i === 2 ? 3 : 0), 4, 'rgba(240,160,60,0.9)'); }); });
    }, 1, true);
    add('g_okujou', 256, 96, function (g, w, h) {
      E.fill(g, '#fbfaf4', 0, 0, w, h); g.font = fnt(34, 800); g.fillStyle = '#c0453c'; g.textAlign = 'left'; (g.fillTextReal || g.fillText)(MOJI.okujou, 14, 60); g.font = fnt(30, 800); g.fillText(MOJI.tachiiri, 92, 60, w - 106);
    }, 1, true);
    add('g_toshokan', 256, 128, function (g, w, h) {
      E.fill(g, '#fff4d6', 0, 0, w, h); g.font = fnt(30, 800); g.fillStyle = '#7a4a2a'; g.textAlign = 'center'; g.fillText(MOJI.toshokan, w / 2, 40);
      ['#f6b0a8', '#a9d1ee', '#bfe0a2'].forEach(function (c, i) { g.fillStyle = c; g.fillRect(28 + i * 72, 56, 56, 62); });
    }, 1, true);
    add('g_chikyuugi', 128, 128, function (g, w, h) {
      E.fill(g, '#5fa3d6', 0, 0, w, h); g.fillStyle = '#9ccb6a';
      [[30, 40, 26, 18], [80, 70, 20, 30], [60, 100, 30, 12], [100, 30, 16, 14]].forEach(function (q) { g.beginPath(); g.ellipse(q[0], q[1], q[2], q[3], 0.4, 0, 7); g.fill(); });
    }, 1);
    function kokuban3(name, o, seed, pic) {
      add(name, 576, 192, function (g, w, h) {
        E.fill(g, '#2f5a48', 0, 0, w, h);
        var r3 = N.rand(seed), k = w / 768; for (var i = 0; i < 20; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.03 + r3() * 0.04) + ')'; g.fillRect(r3() * w, r3() * h, (40 + r3() * 140) * k, (8 + r3() * 24) * k); }
        g.textAlign = 'left'; g.fillStyle = 'rgba(248,246,236,0.92)';
        g.font = fnt(17, 600, true); g.fillText(o.meate, 20, 34);
        g.strokeStyle = 'rgba(250,215,90,0.85)'; g.lineWidth = 2; g.strokeRect(15, 16, 132, 26);
        g.font = fnt(21, 600, true); g.fillText(o.hon, 20, 76);
        g.font = fnt(18, 500, true); o.shiki.forEach(function (t, j) { g.fillText(t, 40, 114 + j * 28); });
        g.textAlign = 'right'; g.font = fnt(17, 600, true); g.fillText(o.hi, w - 20, 32);
        g.font = fnt(14, 600, true); g.fillText('日直', w - 50, h - 40); g.strokeStyle = 'rgba(248,246,236,0.6)'; g.lineWidth = 1.5; g.strokeRect(w - 46, h - 58, 30, 40);
        pic(g, w, h);
      }, 1, true);
    }
    kokuban3('g_kokuban_3a', MOJI.kokuban_3a, 21, function (g, w, h) {
      for (var i = 0; i < 12; i++) { var gx = w - 150 + (i % 4) * 26, gy = 104 + Math.floor(i / 4) * 26; E.maru(g, gx, gy, 9, 'rgba(240,120,110,0.75)'); g.fillStyle = 'rgba(150,210,120,0.8)'; g.fillRect(gx - 1, gy - 14, 3, 6); }
      g.strokeStyle = 'rgba(250,215,90,0.8)'; g.lineWidth = 2; [0, 1, 2].forEach(function (q) { g.strokeRect(w - 164 + q * 0, 88 + q * 0, 0, 0); }); g.beginPath(); g.moveTo(w - 164, 156); g.lineTo(w - 50, 156); g.stroke();
    });
    kokuban3('g_kokuban_3b', MOJI.kokuban_3b, 22, function (g, w, h) {
      g.fillStyle = 'rgba(250,215,90,0.8)'; [[w - 120, 110, 10], [w - 80, 140, 7], [w - 150, 150, 6]].forEach(function (q) { g.beginPath(); for (var a = 0; a < 10; a++) { var rr = a % 2 ? q[2] * 0.45 : q[2]; g.lineTo(q[0] + Math.sin(a / 10 * 6.283) * rr, q[1] - Math.cos(a / 10 * 6.283) * rr); } g.closePath(); g.fill(); });
      g.fillStyle = 'rgba(245,180,200,0.7)'; for (var p = 0; p < 5; p++) { var an = p / 5 * 6.283; g.beginPath(); g.arc(w - 100 + Math.cos(an) * 8, 80 + Math.sin(an) * 8, 6, 0, 7); g.fill(); }
    });
    function mokuhyou3(name, text, iro, wk) {
      add(name, 512, 64, function (g, w, h) {
        E.fill(g, iro, 0, 0, w, h); g.strokeStyle = wk; g.lineWidth = 5; g.strokeRect(4, 4, w - 8, h - 8);
        g.font = fnt(30, 800); g.fillStyle = '#3a4a6a'; g.textAlign = 'center'; g.fillText(text, w / 2, 43, w - 30);
      }, 1, true);
    }
    mokuhyou3('g_mokuhyou_3a', MOJI.mokuhyou_3a, '#fdf1e0', '#e08a5a');
    mokuhyou3('g_mokuhyou_3b', MOJI.mokuhyou_3b, '#eaf3e4', '#6aa860');
    add('g_jikanwari3', 256, 256, function (g, w, h) {
      E.fill(g, '#fbfaf4', 0, 0, w, h); g.fillStyle = '#fbe3d3'; g.fillRect(0, 0, w, 46);
      g.font = fnt(24, 800); g.fillStyle = '#7a3a2a'; g.textAlign = 'center'; g.fillText(MOJI.jikanwari_dai, w / 2, 33);
      var cw = (w - 30) / 5, ch = (h - 80) / 6;
      g.strokeStyle = 'rgba(80,90,100,0.4)'; g.lineWidth = 1.5;
      MOJI.jikanwari_you.forEach(function (d, i) { g.font = fnt(18, 800); g.fillStyle = '#4a5a6a'; g.fillText(d, 30 + cw * (i + 0.5), 68);
        MOJI.jikanwari_ka3[i].forEach(function (k2, j) { g.strokeRect(30 + cw * i, 78 + ch * j, cw, ch); g.fillStyle = ['#c0506a', '#3a78b0', '#4f9a50', '#c9892c', '#7a5fb8', '#2f9a96'][(j + i) % 6]; g.font = fnt(20, 800); g.fillText(k2, 30 + cw * (i + 0.5), 78 + ch * (j + 0.75)); }); });
      g.textAlign = 'left'; g.font = fnt(14, 700); g.fillStyle = '#4a5a6a'; for (var j = 0; j < 6; j++) g.fillText(String(j + 1), 10, 78 + ch * (j + 0.7));
    }, 1, true);
    MOJI.fuda2.forEach(function (k2) {
      add('g_fuda_' + k2, 192, 56, function (g, w, h) {
        E.fill(g, '#fbfaf4', 0, 0, w, h); g.fillStyle = '#c0506a'; g.fillRect(0, 0, 11, h); g.fillRect(w - 11, 0, 11, h);
        g.font = fnt(29, 800); g.fillStyle = '#2b3a4a'; g.textAlign = 'center'; g.fillText(k2, w / 2, 39, w - 36);
      }, 1, true);
    });
    add('g_poster_hashiru', 192, 256, function (g, w, h) {
      E.fill(g, '#f7e27a', 0, 0, w, h); g.strokeStyle = '#d0453c'; g.lineWidth = 7; g.strokeRect(6, 6, w - 12, h - 12);
      g.textAlign = 'center'; g.fillStyle = '#7a2a22'; g.font = fnt(30, 800, true); g.fillText(MOJI.poster_hashiru[0], w / 2, 46); g.font = fnt(36, 800, true); g.fillText(MOJI.poster_hashiru[1], w / 2, 90, w - 20);
      g.strokeStyle = '#3a3a44'; g.lineWidth = 7; g.lineCap = 'round'; E.maru(g, 96, 128, 11, '#3a3a44');
      g.beginPath(); g.moveTo(94, 142); g.lineTo(88, 170); g.lineTo(70, 190); g.moveTo(88, 170); g.lineTo(104, 192); g.moveTo(94, 148); g.lineTo(120, 154); g.moveTo(94, 148); g.lineTo(72, 140); g.stroke();
      g.strokeStyle = 'rgba(208,69,60,0.95)'; g.lineWidth = 9; g.beginPath(); g.arc(94, 160, 54, 0, 7); g.moveTo(56, 122); g.lineTo(132, 198); g.stroke();
      g.fillStyle = '#7a2a22'; g.font = fnt(20, 800, true); g.fillText(MOJI.poster_hashiru[2], w / 2, 232);
    }, 1, true);
    add('g_hinan', 256, 192, function (g, w, h) {
      E.fill(g, '#fbfaf4', 0, 0, w, h); g.fillStyle = '#2f7a4a'; g.fillRect(0, 0, w, 30);
      g.font = fnt(20, 800); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.fillText(MOJI.hinan, w / 2, 22);
      g.fillStyle = '#e8e4d8'; g.fillRect(14, 44, w - 28, 110); g.fillStyle = '#fbfaf4'; g.fillRect(24, 90, w - 48, 20);
      g.strokeStyle = '#8a8a82'; g.lineWidth = 2; for (var i = 0; i < 6; i++) { g.strokeRect(24 + i * 36, 52, 32, 34); g.strokeRect(24 + i * 36, 114, 32, 34); }
      g.strokeStyle = '#2f9a5a'; g.lineWidth = 5; g.beginPath(); g.moveTo(46, 100); g.lineTo(w - 50, 100); g.stroke();
      g.fillStyle = '#2f9a5a'; g.beginPath(); g.moveTo(w - 36, 100); g.lineTo(w - 58, 88); g.lineTo(w - 58, 112); g.fill();
      E.maru(g, 70, 100, 8, '#d0453c'); g.font = fnt(14, 800); g.fillStyle = '#d0453c'; g.fillText(MOJI.genzaichi, 70, 78);
      g.fillStyle = '#2f9a5a'; g.fillRect(w - 62, 164, 44, 18); g.fillStyle = '#ffffff'; g.fillRect(w - 56, 168, 6, 10);
    }, 1, true);
    add('g_zukou', 512, 108, function (g, w, h) {
      E.fill(g, '#e9e2cf', 0, 0, w, h); g.save(); g.scale(1, 108 / 128);
      var P5 = ['#bfe3f5', '#fde9b8', '#d6ecc4', '#f7d2d6', '#d9d0f0'], r5 = N.rand(31);
      for (var i = 0; i < 5; i++) {
        var x = 10 + i * 100, y = 12;
        g.fillStyle = 'rgba(80,60,40,0.2)'; g.fillRect(x + 3, y + 3, 88, 104); g.fillStyle = '#fbfaf4'; g.fillRect(x, y, 88, 104); g.fillStyle = P5[i]; g.fillRect(x + 6, y + 6, 76, 92);
        g.fillStyle = ['#f6c34a', '#f08a5a', '#e36a5c', '#6aa860', '#4f8fc6'][(i + 2) % 5]; g.beginPath(); g.arc(x + 20 + r5() * 40, y + 26 + r5() * 10, 11 + r5() * 6, 0, 7); g.fill();
        g.fillStyle = '#7fb06a'; g.beginPath(); g.moveTo(x + 6, y + 98); g.quadraticCurveTo(x + 30 + r5() * 20, y + 52 + r5() * 12, x + 82, y + 98); g.fill();
        g.strokeStyle = '#e36a5c'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 18 + r5() * 30, y + 96); g.lineTo(x + 18 + r5() * 30, y + 66); g.stroke();
        g.fillStyle = ['#e36a5c', '#4f8fc6', '#f0b532', '#6aa860'][i % 4]; g.fillRect(x + 40, y - 2, 8, 6);
      }
      g.restore();
    }, 1, true);
    if (N.gakkouMoyouExtra) N.gakkouMoyouExtra(add, fnt, E);
    pack();
  };
})();
