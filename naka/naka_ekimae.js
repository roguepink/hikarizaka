(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka, SN = N.shoutengai, E = N.e;
  if (!N || !SN) return;
  function ji(id, dflt) {
    var M = HZ.S && HZ.S.moji && HZ.S.moji['字'], d = M && M[id];
    if (!d || d['字'] == null) return dflt;
    return String(d['字']).replace(/\{町の名前\}/g, 'ひかり坂');
  }
  function jikan(M, swOn, SW, o) {
    o = o || {};
    return M.spec(function (t) {
      var K = SN.kuuki(t, { kurasa: o.kurasa || 0 });
      K.sw = {}; for (var k in swOn) K.sw[k] = typeof swOn[k] === 'function' ? swOn[k](t) : swOn[k];
      K.mado = { shoumen: SN.toori(t), sora: SN.sora(t) };
      return K;
    }, SW);
  }
  var IRO = ['#e8503a', '#f2c230', '#3a8ad8', '#5ab05a', '#f08ab0', '#f29a2a', '#ffffff', '#8a6ad0', '#2a4a7a', '#c8d8e0'];
  N.heya.ekimae_conbini = SN.nido(function (S) {
    SN.atlas(S);
    var A = S.A;
    A.add('cv_yuka', 128, 128, function (g, w, h) { E.tile(g, w, h, 4, 4, '#e6e4de', '#c9c6be', 0.05, 61); }, 1.2);
    A.add('cv_shouhin', 256, 64, function (g, w, h) {
      var R = N.rand(83), x = 2;
      E.fill(g, '#f6f4ee', 0, 0, w, h);
      while (x < w - 4) { var bw = 8 + R() * 14, bh = h * (0.55 + R() * 0.4), c = IRO[(R() * IRO.length) | 0]; g.fillStyle = c; g.fillRect(x, h - bh, bw - 2, bh); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(x + 2, h - bh + 4, bw - 6, 3); x += bw; }
    }, [1.0, 0.25]);
    A.add('cv_nomimono', 256, 128, function (g, w, h) {
      var R = N.rand(19);
      E.fill(g, '#cfdde4', 0, 0, w, h);
      for (var d = 0; d < 2; d++) {
        var y1 = (d + 1) * h / 2 - 3, x = 3, can = R() < 0.35;
        g.fillStyle = '#9aaab2'; g.fillRect(0, y1, w, 3);
        g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(0, y1 - 8, w, 2);
        while (x < w - 8) {
          var liq = ['#e8f4f8', '#c8301e', '#f0c030', '#7a4a2a', '#4aa04a', '#f4f0e0', '#e88a2a', '#3a2a22'][(R() * 8) | 0], lab = ['#2a7ac0', '#e8503a', '#ffffff', '#4aa04a', '#f2c230'][(R() * 5) | 0];
          if (can) {
            var cw = 13, ch = h / 2 * 0.5, cy = y1 - 8 - ch;
            g.fillStyle = lab; g.fillRect(x, cy, cw - 1, ch); g.fillStyle = '#c8ccd0'; g.fillRect(x, cy, cw - 1, 3); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(x + 1, cy + 4, 2, ch - 6);
            x += cw + 1;
          } else {
            var bw = 16, bh = h / 2 * (0.74 + R() * 0.1), by = y1 - 8 - bh;
            g.fillStyle = liq; g.fillRect(x + 1, by + 9, bw - 3, bh - 9);
            g.beginPath(); g.moveTo(x + 1, by + 10); g.lineTo(x + 3, by + 4); g.lineTo(x + bw - 4, by + 4); g.lineTo(x + bw - 2, by + 10); g.closePath(); g.fill();
            g.fillStyle = ['#ffffff', '#e8503a', '#2a7ac0', '#f2c230'][(R() * 4) | 0]; g.fillRect(x + 4, by - 1, bw - 9, 5);
            g.fillStyle = lab; g.fillRect(x + 1, by + bh * 0.42, bw - 3, bh * 0.26);
            g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(x + 2, by + 10, 1.5, bh - 14);
            x += bw + 1;
          }
        }
      }
    }, [1.0, 0.5]);
    A.add('cv_onigiri', 256, 64, function (g, w, h) {
      var R = N.rand(27); E.fill(g, '#eef2f2', 0, 0, w, h);
      for (var i = 0; i < 12; i++) {
        var x = 6 + i * 20.6, k = i % 4;
        if (k < 2) { g.fillStyle = '#fbfaf4'; g.beginPath(); g.moveTo(x, h - 6); g.lineTo(x + 16, h - 6); g.lineTo(x + 8, h - 26); g.closePath(); g.fill(); g.fillStyle = '#26302a'; g.fillRect(x + 4, h - 14, 8, 8); g.fillStyle = ['#e85a4a', '#5ab05a'][k]; g.fillRect(x + 6, h - 22, 4, 3); }
        else if (k === 2) { g.fillStyle = '#f4e6c0'; g.beginPath(); g.moveTo(x, h - 6); g.lineTo(x + 16, h - 6); g.lineTo(x, h - 24); g.closePath(); g.fill(); g.fillStyle = '#8ac060'; g.fillRect(x + 1, h - 10, 10, 2); }
        else { g.fillStyle = '#2a2a2a'; g.fillRect(x - 2, h - 16, 18, 10); g.fillStyle = '#f4f0e6'; g.fillRect(x, h - 15, 7, 7); g.fillStyle = '#d0703a'; g.fillRect(x + 8, h - 15, 6, 7); }
      }
    }, [1.0, 0.25]);
    A.add('cv_zasshi', 128, 64, function (g, w, h) { var R = N.rand(5); E.fill(g, '#e6e2d8', 0, 0, w, h); for (var i = 0; i < 6; i++) { var c = IRO[(R() * IRO.length) | 0]; g.fillStyle = c; g.fillRect(i * 21 + 2, 4, 18, h - 8); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(i * 21 + 4, 8, 14, 4); g.fillStyle = IRO[(R() * IRO.length) | 0]; g.fillRect(i * 21 + 5, 22, 12, 18); } }, [0.8, 0.4]);
    A.add('cv_koppu', 64, 64, function (g, w, h) { E.fill(g, '#f8f6ee', 0, 0, w, h); E.fill(g, '#9a6a3a', 0, h - 18, w, 18); }, 1, true);
    function kasure(g, x, y, w, c) { g.fillStyle = c; for (var q = 0; q < w - 2; q += 3) g.fillRect(x + q, y + ((q / 3) % 2), 2, 1); }
    A.add('cv_okashi', 256, 64, function (g, w, h) {
      var R = N.rand(311), x = 2, C = ['#e8503a', '#f2c230', '#3a8ad8', '#5ab05a', '#f08ab0', '#f29a2a', '#8a6ad0', '#2a4a7a'];
      E.fill(g, '#ece8de', 0, 0, w, h);
      while (x < w - 12) {
        var bag = R() < 0.65, bw = bag ? 24 + R() * 8 : 28 + R() * 6, bh = h * (bag ? 0.62 + R() * 0.25 : 0.45 + R() * 0.15), y0 = h - bh, c = C[(R() * C.length) | 0], c2 = C[(R() * C.length) | 0], cw = bw - 3;
        g.fillStyle = c;
        if (bag) {
          g.beginPath(); g.moveTo(x + 1, h); g.lineTo(x, y0 + 5); g.quadraticCurveTo(x + cw / 2, y0 + 1, x + cw, y0 + 5); g.lineTo(x + cw - 1, h); g.closePath(); g.fill();
          g.fillStyle = 'rgba(0,0,0,0.18)'; for (var zz = 0; zz < cw; zz += 3) g.fillRect(x + zz, y0 + 2 + (zz % 2), 2, 3);
        } else { g.fillRect(x, y0, cw, bh); g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x, y0, cw, 2); }
        if (c2 === c) c2 = '#ffffff';
        g.fillStyle = c2; g.beginPath(); g.ellipse(x + cw / 2, h - bh * 0.42, cw * 0.3, bh * 0.22, 0, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x + 2, y0 + 8, 2, bh - 12);
        kasure(g, x + 4, y0 + 9, cw - 8, '#ffffff');
        x += bw;
      }
    }, [1.0, 0.25]);
    A.add('cv_pan', 256, 64, function (g, w, h) {
      var R = N.rand(523), x = 2; E.fill(g, '#e9e3d6', 0, 0, w, h);
      while (x < w - 10) {
        var bw = 20 + R() * 10, bh = h * (0.7 + R() * 0.25), y0 = h - bh, kind = (R() * 3) | 0, cw = bw - 3;
        g.fillStyle = '#f7f4ec'; g.fillRect(x, y0, cw, bh);
        g.fillStyle = ['#c0702a', '#d89a50', '#9a5a22'][kind];
        if (kind === 1) { g.fillRect(x + 2, y0 + 8, cw - 4, bh - 10); g.fillStyle = '#f2e2c0'; g.fillRect(x + 4, y0 + 11, cw - 8, bh - 16); }
        else { g.beginPath(); g.ellipse(x + cw / 2, h - bh * 0.42, cw * 0.42, bh * 0.32, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,240,210,0.6)'; g.beginPath(); g.ellipse(x + cw / 2 - 2, h - bh * 0.5, cw * 0.18, bh * 0.1, 0, 0, 7); g.fill(); }
        g.fillStyle = ['#e8503a', '#3a8ad8', '#5ab05a', '#f2c230'][(R() * 4) | 0]; g.fillRect(x, y0, cw, 6);
        g.fillStyle = '#ffffff'; g.fillRect(x + 3, y0 + 1, cw * 0.5, 3); kasure(g, x + 3, y0 + 2, cw * 0.5, '#888888');
        x += bw;
      }
    }, [1.0, 0.25]);
    A.add('cv_men', 256, 64, function (g, w, h) {
      var R = N.rand(717), x = 2; E.fill(g, '#f6f4ee', 0, 0, w, h);
      while (x < w - 6) {
        var cup = R() < 0.65, bw = cup ? 14 : 20, bh = cup ? h * 0.62 : h * 0.4, y0 = h - bh, c = IRO[(R() * 6) | 0];
        g.fillStyle = cup ? '#fbfaf4' : c; g.fillRect(x, y0, bw - 2, bh);
        g.fillStyle = c; g.fillRect(x, y0 + (cup ? bh * 0.3 : 2), bw - 2, cup ? bh * 0.35 : 5);
        if (cup) { g.fillStyle = '#d8d4c8'; g.fillRect(x - 1, y0 - 2, bw, 3); }
        kasure(g, x + 2, y0 + (cup ? bh * 0.42 : 4), bw - 5, '#ffffff');
        x += bw;
      }
    }, [1.0, 0.25]);
    A.add('cv_kanban_reji', 128, 32, function (g, w, h) { E.fill(g, '#6b4a2f', 0, 0, w, h); E.ji(g, ji('cv_reji', 'お会計'), w / 2, h / 2 + 1, 18, '#fff6dc', { align: 'center', base: 'middle', w: 700, max: w - 8 }); }, 1, true);
    A.add('cv_kanban_copy', 128, 32, function (g, w, h) { E.fill(g, '#d9a521', 0, 0, w, h); E.ji(g, ji('cv_copy', 'コピー・プリント'), w / 2, h / 2 + 1, 15, '#4a3420', { align: 'center', base: 'middle', w: 700, max: w - 8 }); }, 1, true);
    A.add('cv_receipt_box', 96, 48, function (g, w, h) { E.fill(g, '#fffdf4', 0, 0, w, h); E.ji(g, ji('cv_receipt', 'レシート入れ'), w / 2, h / 2 + 1, 13, '#6b4a2f', { align: 'center', base: 'middle', w: 700, max: w - 6 }); }, 1, true);
    A.add('cv_kao', 64, 32, function (g, w, h) { E.fill(g, '#1e2428', 0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(4, 3, 10, h - 6); }, 1, true);
    var SAI_LV = N.saibu(S.o);
    if (SAI_LV >= 1 && N.conbiniSaibuMoyou) N.conbiniSaibuMoyou(A, SAI_LV);
    var SAI = (SAI_LV >= 1 && N.conbiniSaibu) ? N.conbiniSaibu(SAI_LV, { SW: { mise: 0, reizou: 1, hot: 2 }, IRO: IRO }) : null;
    var M = SN.mise(S, 'ekimae_conbini'), R = N.rand(4401), SW = { mise: 0, reizou: 1, hot: 2 };
    var k = S.heya(1, 'uriba');
    M.heya(k, 'uriba', { yuka: 'cv_yuka', kabe: 'kabegami', habaki: '#8a8a86', ch: 2.8 });
    M.box(k, 0.3, 5.0, 0, 1.0, 0.06, 0.1, { t: 'tile_shiro', c: '#ffffff', sita: 0.05 });
    for (var li = 0; li < 6; li++) { SN.keikou(M, k, 0.9, 4.6, 1.4 + li * 2.6, 2.8, SW.mise, { c: '#fbfdff' }); }
    M.lamp(2.4, 2.5, 2.4, '#ffffff', 5, 0.9, 'mise', 1); M.lamp(2.4, 2.5, 7.5, '#ffffff', 5, 0.9, 'mise', 1); M.lamp(2.4, 2.5, 12.6, '#ffffff', 5, 0.9, 'mise', 1);
    M.mado(-0.8, 1.4, 4.0, 'shoumen', 6, 1.0, 1); M.mado(-0.8, 1.4, 11.0, 'shoumen', 6, 1.0, 1);
    M.box(k, 3.4, 4.0, 0, 0.95, 0.15, 3.1, { c: '#f2ede2', sita: 0.25 });
    M.box(k, 3.36, 4.04, 0.95, 1.0, 0.12, 3.13, { t: 'ki_akarui', c: '#ffffff', sita: 0.05 });
    M.box(k, 3.39, 3.41, 0.1, 0.85, 0.2, 3.05, { c: '#6b4a2f' });
    M.box(k, 3.385, 3.395, 0.55, 0.62, 0.2, 3.05, { c: '#d9a521' });
    [0.95, 2.3].forEach(function (rv, ri) {
      M.box(k, 3.72, 3.98, 1.0, 1.1, rv - 0.22, rv + 0.22, { c: '#5a5e62', sita: 0.1 });
      M.box(k, 3.8, 3.86, 1.1, 1.42, rv - 0.17, rv + 0.17, { c: '#c4c8cc', sita: 0.05, rz: 0.18 });
      M.box(k, 3.86, 3.866, 1.12, 1.4, rv - 0.155, rv + 0.155, { c: '#22262a', rz: 0.18 });
      M.box(k, 3.5, 3.56, 1.0, 1.08, rv + 0.1, rv + 0.2, { c: '#c8c4ba' });
      M.box(k, 3.5, 3.68, 1.0, 1.12, rv - 0.3, rv - 0.14, { c: '#e8e6e0', sita: 0.1 });
      M.box(k, 3.495, 3.505, 1.095, 1.105, rv - 0.27, rv - 0.17, { c: '#2a2a2a' });
      M.box(k, 3.43, 3.5, 1.1, 1.104, rv - 0.265, rv - 0.175, { c: '#fbfbf6' });
      M.tsutsu(k, 3.415, 1.09, rv - 0.22, 0.016, 0.09, { c: '#fbfbf6', n: 6, rx: Math.PI / 2 });
      M.box(k, 3.44, 3.62, 1.0, 1.012, rv - 0.04, rv + 0.06, { c: '#7a8a96', kado: 0 });
      M.box(k, 3.46, 3.6, 1.0, 1.045, rv + 0.25, rv + 0.34, { c: '#2e3236' }); M.box(k, 3.48, 3.58, 1.045, 1.05, rv + 0.27, rv + 0.32, { c: '#8a9094' });
      M.box(k, 3.5, 3.506, 2.25, 2.8, rv - 0.004, rv + 0.004, { c: '#7a7a7a' });
      M.men(k, 3.5, 2.12, rv, 0.5, 0.13, 'mae', { t: 'cv_kanban_reji' });
    });
    M.box(k, 3.42, 3.62, 1.0, 1.16, 2.78, 3.02, { c: '#f4efe0', sita: 0.1 }); M.men(k, 3.415, 1.09, 2.9, 0.2, 0.1, 'mae', { t: 'cv_receipt_box' });
    M.box(k, 3.43, 3.61, 1.16, 1.17, 2.8, 3.0, { c: '#4a3a2a' });
    M.box(k, 3.55, 3.95, 1.0, 1.08, 1.4, 1.95, { c: '#8a8e92' });
    M.box(k, 3.56, 3.94, 1.08, 1.42, 1.41, 1.94, { c: '#fff4dc', mat: 'tr', a: 0.25 });
    for (var hs = 0; hs < 6; hs++) M.tama(k, 3.66 + (hs % 2) * 0.16, 1.13 + ((hs / 2) | 0) * 0.0, 1.5 + ((hs / 2) | 0) * 0.15, 0.05, 0.035, 0.04, { c: hs % 3 ? '#c8863a' : '#f4ead8', n: 7 });
    M.box(k, 3.56, 3.94, 1.4, 1.42, 1.41, 1.94, { c: '#fff2c8', e: 2 + SW.hot });
    M.box(k, 3.45, 3.95, 1.0, 1.62, 3.15, 3.7, { c: '#f2efe8', sita: 0.15 });
    M.box(k, 3.44, 3.46, 1.32, 1.6, 3.17, 3.68, { c: '#7a4a2a' });
    M.box(k, 3.44, 3.47, 1.0, 1.3, 3.3, 3.55, { c: '#5a5654' });
    M.box(k, 3.43, 3.45, 1.0, 1.02, 3.3, 3.55, { c: '#8a8e92' });
    M.tsutsu(k, 3.52, 1.02, 3.425, 0.04, 0.1, { c: '#f8f6ee', n: 8 });
    M.men(k, 3.435, 1.46, 3.42, 0.28, 0.12, 'mae', { t: 'cv_koppu' });
    SN.tana(M, k, 5.15, 5.55, 0.2, 3.8, 1.9, 4, { c: '#e8e4dc', t: 'shiro', ura: 'oku' });
    for (var bd = 1; bd < 4; bd++) M.men(k, 5.16, 0.12 + bd * 0.46, 2.0, 3.5, 0.24, 'mae', { t: 'cv_shouhin', ts: [1.0, 0.25], u0: bd * 0.3 });
    M.kage(k, 3.3, 4.1, 0.1, 3.2, 0.25);
    M.box(k, 5.52, 5.58, 0, 2.0, 3.95, 4.75, { c: '#c8c4ba', sita: 0.1 }); M.box(k, 5.5, 5.52, 1.0, 1.06, 4.0, 4.1, { c: '#7a7a7a' });
    var GOND = [
      { v: 5.6, s: 'cv_pan', n: 'cv_okashi', end: 'cv_pan', col: '#c8863a' },
      { v: 7.85, s: 'cv_okashi', n: 'cv_okashi', end: 'cv_okashi', col: '#e8503a' },
      { v: 10.1, s: 'cv_men', n: 'cv_shouhin', end: 'cv_men', col: '#f2c230' },
      { v: 12.35, s: 'cv_shouhin', n: 'cv_okashi', end: null, col: '#3a8ad8' }
    ];
    GOND.forEach(function (G, gi) {
      var gv = G.v, ua = 1.9, ub = 3.9, um = (ua + ub) / 2;
      M.box(k, ua, ub, 0, 0.12, gv - 0.45, gv + 0.45, { c: '#8a8a86', sita: 0.3 });
      M.box(k, ua, ub, 0.12, 1.4, gv - 0.03, gv + 0.03, { c: '#ece9e2' });
      M.box(k, ua, ub, 1.4, 1.46, gv - 0.06, gv + 0.06, { c: G.col });
      [-1, 1].forEach(function (sd) {
        for (var d = 0; d < 4; d++) {
          var y = 0.14 + d * 0.32, dp = 0.42 - d * 0.04;
          var va = sd > 0 ? gv + 0.03 : gv - 0.03 - dp, vb = sd > 0 ? gv + 0.03 + dp : gv - 0.03;
          M.box(k, ua + 0.02, ub - 0.02, y, y + 0.02, va, vb, { c: '#f4f2ec', kado: 0 });
          M.men(k, um, y + 0.14, sd > 0 ? gv + 0.03 + dp * 0.55 : gv - 0.03 - dp * 0.55, ub - ua - 0.06, 0.24, sd > 0 ? 'minami' : 'kita', { t: sd > 0 ? G.n : G.s, ts: [1.0, 0.25], u0: gi * 0.2 + d * 0.15 });
          M.box(k, ua + 0.02, ub - 0.02, y + 0.02, y + 0.05, sd > 0 ? vb - 0.01 : va, sd > 0 ? vb : va + 0.01, { c: d % 2 ? '#d9a521' : '#ffffff', kado: 0 });
        }
      });
      if (G.end) {
        M.box(k, 1.6, 1.9, 0, 0.12, gv - 0.45, gv + 0.45, { c: '#8a8a86', sita: 0.3 });
        M.box(k, 1.86, 1.9, 0.12, 1.4, gv - 0.45, gv + 0.45, { c: '#ece9e2' });
        for (var e = 0; e < 4; e++) {
          var ey = 0.14 + e * 0.32;
          M.box(k, 1.62, 1.88, ey, ey + 0.02, gv - 0.43, gv + 0.43, { c: '#f4f2ec', kado: 0 });
          M.men(k, 1.7, ey + 0.14, gv, 0.84, 0.24, 'mae', { t: G.end, ts: [1.0, 0.25], u0: 0.5 + gi * 0.27 + e * 0.13 });
          M.box(k, 1.6, 1.63, ey + 0.02, ey + 0.05, gv - 0.43, gv + 0.43, { c: e % 2 ? '#d9a521' : '#ffffff', kado: 0 });
        }
        M.box(k, 1.6, 1.9, 1.4, 1.46, gv - 0.45, gv + 0.45, { c: G.col });
      }
      M.kage(k, G.end ? 1.5 : 1.8, 4.0, gv - 0.55, gv + 0.55, 0.22);
    });
    for (var kg = 0; kg < 4; kg++) SN.kago(M, k, 0.55, 0.02 + kg * 0.09, 3.55, 0.45, 0.32, '#9a4a2a');
    M.box(k, 5.0, 5.6, 0, 2.1, 4.6, 15.2, { c: '#d8dadc', sita: 0.2 });
    for (var dv = 4.65; dv < 15.15; dv += 0.75) {
      M.men(k, 4.995, 1.05, dv + 0.36, 0.68, 1.75, 'mae', { t: 'cv_nomimono', ts: [1.0, 0.875], u0: dv * 0.37 });
      M.box(k, 4.97, 5.0, 0.15, 1.95, dv + 0.71, dv + 0.75, { c: '#9aa0a4', kado: 0 });
      M.box(k, 4.96, 4.98, 0.8, 1.3, dv + 0.66, dv + 0.69, { c: '#c8ccd0' });
    }
    M.box(k, 4.98, 5.0, 1.93, 2.0, 4.6, 15.2, { c: '#ffffff', e: 2 + SW.reizou });
    [0.6, 1.04, 1.48].forEach(function (yy) { M.box(k, 5.0, 5.08, yy, yy + 0.025, 4.62, 15.18, { c: '#b8c4ca', kado: 0 }); });
    M.box(k, 4.96, 5.0, 2.0, 2.1, 4.6, 15.2, { c: '#6b4a2f' });
    M.box(k, 1.4, 4.9, 0, 0.6, 15.2, 15.92, { c: '#d8dadc', sita: 0.25 });
    M.box(k, 1.4, 4.9, 0.6, 1.95, 15.75, 15.92, { c: '#e8eaec' });
    for (var od = 0; od < 4; od++) {
      var oy = 0.62 + od * 0.33, odp = 0.55 - od * 0.08;
      M.box(k, 1.42, 4.88, oy, oy + 0.02, 15.75 - odp, 15.75, { c: '#f2f4f4', kado: 0 });
      M.men(k, 3.15, oy + 0.13, 15.75 - odp * 0.5, 3.4, 0.24, 'minami', { t: 'cv_onigiri', ts: [1.0, 0.25], u0: od * 0.33 });
    }
    M.box(k, 1.4, 4.9, 1.95, 2.0, 15.4, 15.92, { c: '#ffffff', e: 2 + SW.reizou });
    M.box(k, 1.4, 4.9, 2.0, 2.15, 15.4, 15.92, { c: '#6b4a2f' });
    M.box(k, 0.2, 0.62, 0, 0.75, 4.2, 12.2, { c: '#e6e2da', sita: 0.25 });
    M.men(k, 0.625, 0.42, 8.2, 7.9, 0.24, 'oku', { t: 'cv_shouhin', ts: [1.0, 0.25], u0: 0.7 });
    M.box(k, 0.6, 0.64, 0.28, 0.3, 4.22, 12.18, { c: '#d9a521', kado: 0 });
    for (var zd = 0; zd < 3; zd++) {
      M.box(k, 0.22 + zd * 0.12, 0.4 + zd * 0.12, 0.75 + zd * 0.16, 0.77 + zd * 0.16, 4.22, 12.18, { c: '#d8d4ca', kado: 0 });
      M.men(k, 0.41 + zd * 0.12, 0.85 + zd * 0.16, 8.2, 7.9, 0.2, 'oku', { t: 'cv_zasshi', ts: [0.8, 0.2], rx: -0.25, u0: zd * 0.31 });
    }
    M.box(k, 0.2, 0.9, 0, 0.95, 12.6, 13.6, { c: '#eef0f0', sita: 0.2 });
    M.box(k, 0.25, 0.85, 0.95, 1.1, 12.65, 13.55, { c: '#d8dcdc' });
    M.box(k, 0.6, 0.86, 1.1, 1.14, 12.75, 13.15, { c: '#3a3e42', rz: 0.3 });
    M.men(k, 0.72, 1.135, 12.95, 0.22, 0.3, 'ue', { t: 'cv_kao', rz: 0.3 });
    M.box(k, 0.88, 0.92, 0.3, 0.32, 12.8, 13.4, { c: '#9aa0a4' });
    M.box(k, 0.2, 0.9, 1.1, 1.2, 13.2, 13.55, { c: '#f4f4f0' });
    M.box(k, 0.2, 0.206, 1.7, 1.86, 12.65, 13.55, { c: '#d9a521' }); M.men(k, 0.21, 1.78, 13.1, 0.8, 0.16, 'oku', { t: 'cv_kanban_copy' });
    M.kage(k, 0.1, 1.0, 12.5, 13.7, 0.25);
    M.box(k, 0.25, 1.05, 0, 0.82, 14.1, 15.15, { c: '#f4f6f8', sita: 0.2 });
    for (var ic = 0; ic < 10; ic++) M.box(k, 0.32 + (ic % 5) * 0.14, 0.44 + (ic % 5) * 0.14, 0.62, 0.72 + R() * 0.04, 14.2 + ((ic / 5) | 0) * 0.48, 14.62 + ((ic / 5) | 0) * 0.48, { c: IRO[(ic * 3) % IRO.length], sita: 0.1 });
    M.box(k, 0.26, 1.04, 0.82, 0.86, 14.11, 15.14, { c: '#e8f4fa', mat: 'tr', a: 0.3 });
    M.men(k, 1.6, 0.004, 2.0, 2.6, 1.6, 'ue', { t: 'hikari', c: '#b8b2a4', mat: 'tr', a: 0.12 });
    M.box(k, 0.22, 1.2, 0, 0.012, 1.15, 2.85, { c: '#5a5450', kado: 0 });
    if (SAI) SAI.uriba(k, M, GOND);
    return jikan(M, { mise: 1, reizou: 1, hot: 1 }, SW);
  });
  N.heya.ekimae_juku = SN.nido(function (S) {
    SN.atlas(S);
    var A = S.A;
    A.add('jk_yuka', 128, 128, function (g, w, h) { E.tile(g, w, h, 2, 2, '#b9b4aa', '#a8a398', 0.05, 9); E.tsubu(g, w, h, 600, '#8a867e', 0.2, 1, 11); }, 1.0);
    A.add('jk_wb', 256, 128, function (g, w, h) {
      E.fill(g, '#fbfcfc', 0, 0, w, h); g.strokeStyle = 'rgba(160,170,180,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(20, 30); g.bezierCurveTo(80, 10, 140, 50, 220, 26); g.stroke();
      E.ji(g, ji('jk_wb', '小数のかけ算'), 18, 34, 18, '#2a4a8a', { w: 700 });
      E.ji(g, '2.4 × 3 =', 24, 72, 20, '#2a2a2a', { w: 500 }); E.ji(g, '2.4 × 3 = 7.2', 40, 102, 20, '#c0302a', { w: 500 });
    }, 1, true);
    A.add('jk_keiji', 128, 96, function (g, w, h) {
      E.fill(g, '#b88a5a', 0, 0, w, h); E.tsubu(g, w, h, 500, '#8a5a3a', 0.3, 1, 3);
      [[8, 8, 50, 36, '#fffaf0'], [66, 6, 54, 30, '#e8f4ff'], [10, 50, 36, 38, '#fff0c8'], [52, 42, 66, 46, '#ffe0e8']].forEach(function (p) { E.fill(g, p[4], p[0], p[1], p[2], p[3]); E.fill(g, 'rgba(60,60,60,0.35)', p[0] + 4, p[1] + 6, p[2] - 8, 2); E.fill(g, 'rgba(60,60,60,0.25)', p[0] + 4, p[1] + 12, p[2] - 14, 2); g.fillStyle = '#d03a2a'; g.beginPath(); g.arc(p[0] + p[2] / 2, p[1] + 2, 2, 0, 7); g.fill(); });
      E.ji(g, ji('jk_keiji', '夏期講習'), 35, 26, 10, '#c0302a', { align: 'center', w: 800 });
    }, 1, true);
    A.add('jk_fuda_shizuka', 128, 48, function (g, w, h) { E.fill(g, '#f4f8fb', 0, 0, w, h); E.fill(g, '#3a6aa8', 0, 0, 8, h); E.ji(g, ji('jk_shizuka', 'しずかに 自習'), w / 2 + 4, h / 2 + 1, 15, '#2a4a7a', { align: 'center', base: 'middle', w: 700, max: w - 14 }); }, 1, true);
    A.add('jk_fuda_uketsuke', 128, 40, function (g, w, h) { E.fill(g, '#3a6aa8', 0, 0, w, h); E.ji(g, ji('jk_uketsuke', '受付'), w / 2, h / 2 + 1, 20, '#ffffff', { align: 'center', base: 'middle', w: 800 }); }, 1, true);
    A.add('jk_kyoukasho', 256, 64, function (g, w, h) { var R = N.rand(71), x = 0; E.fill(g, '#efe9dc', 0, 0, w, h); while (x < w) { var bw = 6 + R() * 8, bh = h * (0.7 + R() * 0.25); g.fillStyle = ['#3a6aa8', '#e8e4d8', '#c0473b', '#4f8f5a', '#e0b040', '#ffffff', '#7a5a9a'][(R() * 7) | 0]; g.fillRect(x, h - bh, bw - 1, bh); x += bw; } }, [1.0, 0.25]);
    A.add('jk_kami', 64, 48, function (g, w, h) { E.fill(g, '#fdfdf8', 0, 0, w, h); for (var i = 0; i < 6; i++) E.fill(g, 'rgba(80,80,90,0.35)', 6, 8 + i * 6, w - 12 - (i % 3) * 8, 1.5); }, 1, true);
    var M = SN.mise(S, 'ekimae_juku'), R = N.rand(5521), SW = { juku: 0 };
    var kU = S.heya(1, 'uketsuke'), kR = S.heya(2, 'rouka'), kK = S.heya(4, 'kyoushitsu'), kJ = S.heya(8, 'jishuu');
    var opt = { yuka: 'jk_yuka', kabe: 'kabegami', habaki: '#7a8a9a', ch: 2.6 };
    M.heya(kU, 'uketsuke', opt); M.heya(kR, 'rouka', opt); M.heya(kK, 'kyoushitsu', opt); M.heya(kJ, 'jishuu', opt);
    [[kU, 0.8, 2.0, 1.8, 1], [kK, 0.6, 3.6, 6.2, 4], [kK, 0.6, 3.6, 9.2, 4], [kJ, 0.6, 3.6, 13.5, 8], [kR, 5.9, 6.7, 9.0, 2]].forEach(function (L) { SN.keikou(M, L[0], L[1], L[2], L[3], 2.6, SW.juku, { c: '#fbfdff' }); M.lamp((L[1] + L[2]) / 2, 2.3, L[3], '#ffffff', 4.5, 0.85, 'juku', L[4]); });
    M.mado(-0.8, 1.6, 2.0, 'shoumen', 5, 0.9, 1); M.mado(-0.8, 1.6, 7.5, 'shoumen', 6, 1.0, 4); M.mado(-0.8, 1.6, 13.5, 'shoumen', 5, 0.9, 8);
    M.box(kU, 1.4, 2.0, 0, 1.0, 0.5, 2.9, { c: '#f4f2ec', sita: 0.25 });
    M.box(kU, 1.36, 2.06, 1.0, 1.04, 0.46, 2.94, { t: 'ki_akarui', c: '#ffffff' });
    M.box(kU, 1.995, 2.005, 0.3, 0.6, 0.6, 2.8, { c: '#3a6aa8' });
    M.men(kU, 2.01, 1.3, 1.7, 0.5, 0.16, 'oku', { t: 'jk_fuda_uketsuke' }); M.box(kU, 1.98, 2.0, 1.04, 1.22, 1.68, 1.72, { c: '#7a7a7a' });
    M.box(kU, 0.4, 1.1, 0, 0.72, 0.8, 2.2, { c: '#e8e4da', sita: 0.2 });
    M.box(kU, 0.55, 0.6, 0.72, 1.05, 1.3, 1.75, { c: '#3a3e42', rz: -0.08 }); M.box(kU, 0.6, 0.7, 0.72, 0.76, 1.42, 1.62, { c: '#5a5e62' });
    SN.isu(M, kU, 1.0, 1.5, { c: '#3a6aa8', h: 0.45 });
    for (var bx = 0; bx < 3; bx++) M.box(kU, 0.8, 1.05, 0.72 + bx * 0.08, 0.79 + bx * 0.08, 0.85, 1.15, { c: ['#f4f0e0', '#e8f0ff', '#fff4d0'][bx], kado: 0 });
    M.box(kU, 1.6, 1.9, 1.04, 1.05, 2.2, 2.6, { c: '#3a3a3a' }); M.men(kU, 1.75, 1.052, 2.4, 0.26, 0.36, 'ue', { t: 'jk_kami' });
    M.tsutsu(kU, 1.55, 1.04, 0.75, 0.04, 0.12, { c: '#e8f0f4', n: 8, mat: 'tr', a: 0.6 }); M.tama(kU, 1.55, 1.2, 0.75, 0.06, 0.05, 0.06, { c: '#f2a0b8', n: 7 });
    M.men(kU, 6.9, 1.5, 2.0, 1.4, 1.0, 'mae', { t: 'jk_keiji' });
    M.box(kU, 2.6, 4.6, 0, 0.42, 3.45, 3.88, { c: '#5a7aa0', sita: 0.2 }); M.box(kU, 2.6, 4.6, 0.42, 0.85, 3.8, 3.9, { c: '#5a7aa0' });
    [2.75, 4.45].forEach(function (u) { M.box(kU, u - 0.03, u + 0.03, 0, 0.42, 3.5, 3.85, { c: '#8a8e92' }); });
    M.tsutsu(kU, 6.65, 0, 0.45, 0.14, 0.5, { c: '#7a8a96', n: 10 }); M.tsutsu(kU, 6.6, 0.5, 0.42, 0.012, 0.35, { c: '#3a6aa8', n: 5 }); M.tsutsu(kU, 6.7, 0.5, 0.5, 0.012, 0.32, { c: '#e85a8a', n: 5 });
    M.box(kU, 5.3, 6.6, 0, 0.012, 0.15, 1.2, { c: '#6a6a72', kado: 0 });
    M.box(kU, 2.5, 3.7, 0, 0.95, 0.08, 0.4, { c: '#e8e4da', sita: 0.2 });
    for (var pf = 0; pf < 6; pf++) M.box(kU, 2.58 + pf * 0.19, 2.74 + pf * 0.19, 0.95, 1.18, 0.12, 0.17 + (pf % 2) * 0.03, { c: ['#3a6aa8', '#f2c230', '#e85a4a', '#5ab05a', '#ffffff', '#f08ab0'][pf], rz: 0.05 });
    M.men(kU, 3.1, 1.75, 0.08, 1.0, 0.7, 'kita', { t: 'jk_keiji' });
    M.tsutsu(kU, 4.4, 0, 0.45, 0.2, 0.42, { c: '#e8e4da', r2: 0.24, n: 12 });
    for (var lf = 0; lf < 5; lf++) M.tama(kU, 4.4 + Math.cos(lf * 1.3) * 0.15, 0.75 + lf * 0.14, 0.45 + Math.sin(lf * 1.3) * 0.15, 0.22 - lf * 0.02, 0.18, 0.22 - lf * 0.02, { c: lf % 2 ? '#4a8a4a' : '#3a7a3a', n: 8 });
    M.tsutsu(kU, 4.4, 0.4, 0.45, 0.025, 0.7, { c: '#6a4a30', n: 6 });
    M.box(kK, 0.8, 4.4, 0.85, 2.15, 10.86, 10.9, { c: '#aab2b8' });
    M.men(kK, 2.6, 1.5, 10.855, 3.5, 1.22, 'minami', { t: 'jk_wb' });
    M.box(kK, 0.8, 4.4, 0.82, 0.86, 10.78, 10.9, { c: '#aab2b8' });
    for (var mk = 0; mk < 3; mk++) M.box(kK, 1.0 + mk * 0.1, 1.08 + mk * 0.1, 0.86, 0.885, 10.8, 10.83, { c: ['#2a2a2a', '#c0302a', '#2a4a8a'][mk], kado: 0 });
    M.box(kK, 1.9, 3.3, 0, 0.72, 9.6, 10.2, { c: '#e8e4da', sita: 0.2 }); M.box(kK, 1.86, 3.34, 0.72, 0.75, 9.56, 10.24, { t: 'ki_akarui', c: '#ffffff' });
    M.box(kK, 2.1, 2.5, 0.75, 0.8, 9.7, 10.0, { c: '#4a6a3a' }); M.box(kK, 2.7, 3.0, 0.75, 0.82, 9.75, 10.05, { c: '#f4f0e6' });
    [1.3, 3.9].forEach(function (cu) {
      [5.9, 7.1, 8.3].forEach(function (cv, ri) {
        M.box(kK, cu - 0.6, cu + 0.6, 0, 0.7, cv - 0.225, cv + 0.225, { c: '#d8d4ca', sita: 0.25, nashi: 'b' });
        M.box(kK, cu - 0.62, cu + 0.62, 0.7, 0.73, cv - 0.24, cv + 0.24, { t: 'ki_akarui', c: '#ffffff' });
        M.box(kK, cu - 0.58, cu + 0.58, 0.05, 0.68, cv - 0.2, cv + 0.18, { c: '#cfcac0' });
        [-0.3, 0.3].forEach(function (s) {
          var iu = cu + s, iv = cv - 0.5;
          M.box(kK, iu - 0.2, iu + 0.2, 0.42, 0.46, iv - 0.2, iv + 0.2, { c: '#3a6aa8' });
          M.box(kK, iu - 0.2, iu + 0.2, 0.46, 0.82, iv - 0.22, iv - 0.18, { c: '#3a6aa8' });
          [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]].forEach(function (q) { M.box(kK, iu + q[0] - 0.012, iu + q[0] + 0.012, 0, 0.42, iv + q[1] - 0.012, iv + q[1] + 0.012, { c: '#8a8e92', kado: 0 }); });
          if (R() < 0.5) M.men(kK, iu, 0.735, cv, 0.26, 0.2, 'ue', { t: 'jk_kami', rz: (R() - 0.5) * 0.3 });
        });
        M.kage(kK, cu - 0.7, cu + 0.7, cv - 0.8, cv + 0.3, 0.2);
      });
    });
    M.box(kK, 0.2, 2.4, 0, 0.9, 4.12, 4.45, { c: '#e8e4da', sita: 0.2 }); M.men(kK, 1.3, 0.55, 4.455, 2.1, 0.3, 'kita', { t: 'jk_kyoukasho', ts: [1.0, 0.25] });
    [4.5, 10.5].forEach(function (cv) { M.box(kK, 0.22, 0.32, 0.8, 2.3, cv - 0.15, cv + 0.15, { c: '#d6dee6' }); });
    [[15.4, 16.0, 'minami'], [11.0, 11.6, 'kita']].forEach(function (ro, si) {
      for (var s = 0; s < 4; s++) {
        var u0 = 0.4 + s * 1.15, u1 = u0 + 1.05, va = ro[0] + (si ? 0.15 : 0), vb = ro[1] - (si ? 0 : 0.15);
        M.box(kJ, u0, u1, 0.7, 0.73, va, vb, { t: 'ki_akarui', c: '#ffffff' });
        M.box(kJ, u0 + 0.05, u1 - 0.05, 0, 0.7, si ? va : vb - 0.04, si ? va + 0.04 : vb, { c: '#cfcac0' });
        M.box(kJ, u0 - 0.015, u0 + 0.015, 0, 1.25, va, vb, { c: '#e2ded4' }); M.box(kJ, u1 - 0.015, u1 + 0.015, 0, 1.25, va, vb, { c: '#e2ded4' });
        M.box(kJ, u0, u1, 0.73, 1.25, si ? va : vb - 0.03, si ? va + 0.03 : vb, { c: '#e2ded4' });
        M.box(kJ, u0 + 0.1, u1 - 0.1, 1.14, 1.16, si ? va + 0.03 : vb - 0.13, si ? va + 0.13 : vb - 0.03, { c: '#fffbe8', e: 2 + SW.juku });
        var iv = si ? vb + 0.35 : va - 0.35, iu = (u0 + u1) / 2;
        M.box(kJ, iu - 0.2, iu + 0.2, 0.42, 0.46, iv - 0.2, iv + 0.2, { c: '#3a6aa8' });
        M.box(kJ, iu - 0.2, iu + 0.2, 0.46, 0.82, si ? iv + 0.18 : iv - 0.22, si ? iv + 0.22 : iv - 0.18, { c: '#3a6aa8' });
        M.tsutsu(kJ, iu, 0, iv, 0.025, 0.42, { c: '#8a8e92', n: 6 });
        if (s % 2 === si) { M.men(kJ, iu - 0.1, 0.735, (va + vb) / 2, 0.3, 0.22, 'ue', { t: 'jk_kami', rz: 0.1 }); M.box(kJ, iu + 0.15, iu + 0.3, 0.73, 0.77, (va + vb) / 2 - 0.1, (va + vb) / 2 + 0.1, { c: '#3a8ad8' }); }
      }
    });
    M.men(kJ, 5.55, 1.75, 13.5, 0.5, 0.19, 'mae', { t: 'jk_fuda_shizuka' });
    SN.tana(M, kR, 6.6, 6.95, 6.0, 9.6, 1.8, 5, { c: '#e8e4da', t: 'shiro', ura: 'oku' });
    for (var hb = 0; hb < 5; hb++) M.men(kR, 6.61, 0.2 + hb * 0.35, 7.8, 3.5, 0.25, 'mae', { t: 'jk_kyoukasho', ts: [1.0, 0.25], u0: hb * 0.2 });
    M.box(kR, 6.55, 6.95, 0, 0.8, 12.6, 13.2, { c: '#e8e4da' }); M.tsutsu(kR, 6.75, 0.8, 12.9, 0.07, 0.24, { c: '#e8f4fa', n: 10, mat: 'tr', a: 0.7 });
    if (N.saibu(S.o) >= 1) {
      var Q = N.rand(9137), pick = function (a) { return a[(Q() * a.length) | 0]; };
      M.tsutsu(kU, 1.88, 1.04, 1.4, 0.032, 0.17, { c: '#e8f4fa', n: 8 }); M.tsutsu(kU, 1.88, 1.21, 1.4, 0.018, 0.03, { c: '#8a8e92', n: 6 });
      M.box(kU, 1.5, 1.74, 1.04, 1.1, 1.62, 1.9, { c: '#f2eee2' }); M.tama(kU, 1.62, 1.11, 1.76, 0.07, 0.04, 0.05, { c: '#ffffff', n: 6 });
      M.tsutsu(kU, 1.7, 1.04, 2.0, 0.04, 0.025, { c: '#c8ccd0', n: 8 });
      M.box(kU, 1.9, 1.98, 1.04, 1.05, 0.7, 0.98, { c: '#e8503a', ryd: 8 });
      M.tsutsu(kU, 0.85, 0.72, 1.95, 0.04, 0.09, { c: '#f2f0e6', n: 8 }); M.tsutsu(kU, 1.0, 0.72, 1.15, 0.04, 0.12, { c: '#3a6aa8', n: 8 });
      M.box(kU, 0.55, 0.88, 0.72, 0.8, 1.05, 1.4, { c: '#f4f0e0', ryd: 6 }); M.box(kU, 0.58, 0.86, 0.8, 0.82, 1.08, 1.36, { c: '#e8f0ff', ryd: -4 });
      M.tsutsu(kU, 0.55, 0, 2.6, 0.13, 0.3, { c: '#6a6e72', n: 10 });
      M.tsutsu(kU, 5.0, 0, 0.12, 0.07, 0.4, { c: '#c0302a', n: 10 }); M.tsutsu(kU, 5.0, 0.4, 0.12, 0.025, 0.07, { c: '#2a2a2a', n: 6 }); M.box(kU, 4.93, 5.07, 0.14, 0.2, 0.02, 0.06, { c: '#f4f0e0' });
      M.box(kU, 4.3, 5.2, 0, 0.004, 0.3, 1.4, { c: '#8a867e', mat: 'tr', a: 0.3 }); M.box(kU, 3.2, 3.7, 0, 0.004, 1.9, 2.5, { c: '#7a766e', mat: 'tr', a: 0.16, ryd: 20 });
      M.box(kU, 6.0, 6.5, 0, 0.004, 1.3, 2.9, { c: '#8a867e', mat: 'tr', a: 0.22, ryd: -10 });
      M.box(kU, 3.4, 3.75, 0.42, 0.435, 3.48, 3.72, { c: '#e8f0ff', ryd: 12 }); M.box(kU, 3.8, 4.1, 0.42, 0.435, 3.55, 3.8, { c: '#fff0c8', ryd: -8 });
      M.box(kU, 4.2, 4.5, 0.42, 0.6, 3.52, 3.8, { c: '#4a5a7a', kado: 0.03 }); M.box(kU, 4.25, 4.45, 0.5, 0.54, 3.48, 3.52, { c: '#b8a050' });
      M.men(kU, 6.9, 1.15, 3.35, 0.3, 0.4, 'mae', { t: 'jk_kami', rz: 0.03 }); M.men(kU, 6.9, 1.7, 3.3, 0.34, 0.46, 'mae', { t: 'jk_kami', rz: -0.04 });
      M.men(kU, 3.8, 1.55, 0.08, 0.42, 0.3, 'kita', { t: 'jk_kami' });
      M.box(kK, 3.4, 3.7, 0.86, 0.9, 10.8, 10.88, { c: '#2a2a2a' });
      [1.3, 3.9].forEach(function (cu) {
        [5.9, 7.1, 8.3].forEach(function (cv) {
          [-0.3, 0.3].forEach(function (sd) {
            var iu = cu + sd, iv = cv - 0.5, r = Q();
            if (r < 0.65) { M.box(kK, iu - 0.08, iu + 0.08, 0.73, 0.76, cv - 0.03, cv + 0.04, { c: pick(['#6a8aa8', '#b8665a', '#6a9a6a', '#c8a85a', '#8a7aa8']), kado: 0.008, ryd: (Q() - 0.5) * 20 }); }
            if (r > 0.3 && r < 0.8) { M.box(kK, iu - 0.14, iu + 0.14, 0.73, 0.745, cv - 0.18, cv + 0.12, { c: pick(['#f4f0e0', '#e8f0ff', '#fffbd8']), ryd: (Q() - 0.5) * 30 }); M.box(kK, iu - 0.12, iu + 0.12, 0.745, 0.75, cv - 0.16, cv + 0.1, { c: '#b8c4d8' }); }
            if (Q() < 0.3) M.box(kK, iu - 0.16, iu + 0.16, 0, 0.36, iv - 0.62, iv - 0.36, { c: pick(['#3a4a7a', '#7a3a3a', '#3a6a5a']), kado: 0.03 });
          });
        });
      });
      M.tsutsu(kK, 3.1, 0.75, 9.95, 0.038, 0.09, { c: '#f2f0e6', n: 8 }); M.box(kK, 2.2, 2.36, 0.8, 0.83, 9.76, 9.88, { c: '#d8906a', ryd: 10 });
      M.tsutsu(kK, 0.3, 0.85, 6.0, 0.075, 0.1, { c: '#b5603a', n: 8 }); M.tama(kK, 0.3, 1.0, 6.0, 0.1, 0.09, 0.1, { c: '#3f8a4a', n: 7 });
      M.tsutsu(kK, 5.2, 0, 4.45, 0.13, 0.3, { c: '#6a6e72', n: 10 });
      M.box(kK, 0.5, 0.95, 0.9, 1.0, 4.15, 4.42, { c: '#efe9dc', ryd: 4 });
      M.box(kK, 3.0, 4.2, 0, 0.004, 5.2, 6.6, { c: '#7a766e', mat: 'tr', a: 0.2, ryd: 12 }); M.box(kK, 0.8, 1.9, 0, 0.004, 8.6, 9.5, { c: '#7a766e', mat: 'tr', a: 0.18, ryd: -18 });
      [[15.4, 16.0, 0], [11.0, 11.6, 1]].forEach(function (ro, si) {
        for (var q = 0; q < 4; q++) {
          var u0 = 0.4 + q * 1.15, mu = u0 + 0.52, mv = si ? ro[0] + 0.2 : ro[1] - 0.2, bc = pick(['#3a8ad8', '#58a85a', '#e8606a', '#c8ccd0', '#f2b838']);
          if (Q() < 0.7) M.tsutsu(kJ, mu + 0.32, 0.73, mv, 0.034, 0.2, { c: bc, n: 8 });
          if (Q() < 0.8) { M.box(kJ, mu - 0.34, mu - 0.1, 0.73, 0.73 + 0.03 + Q() * 0.07, mv - 0.12, mv + 0.1, { c: pick(['#f4f0e0', '#e8f0ff', '#d8e8d0']), ryd: (Q() - 0.5) * 16 }); }
          M.box(kJ, mu - 0.03, mu + 0.03, 1.0, 1.04, si ? mv - 0.18 : mv + 0.15, si ? mv - 0.15 : mv + 0.18, { c: pick(['#f2c230', '#f08ab0', '#7ac8f0']) });
        }
      });
      M.tsutsu(kJ, 5.2, 0, 15.3, 0.13, 0.3, { c: '#6a6e72', n: 10 });
      M.men(kJ, 5.55, 1.55, 12.45, 0.28, 0.4, 'mae', { t: 'jk_kami' }); M.men(kJ, 5.55, 1.45, 14.7, 0.3, 0.42, 'mae', { t: 'jk_kami', rz: 0.03 });
      M.box(kJ, 4.6, 5.3, 0, 0.004, 12.2, 13.0, { c: '#7a766e', mat: 'tr', a: 0.2, ryd: 15 });
      M.tsutsu(kR, 6.68, 0.8, 12.7, 0.03, 0.1, { c: '#f4f4f0', n: 8 }); M.tsutsu(kR, 6.75, 0, 13.75, 0.12, 0.28, { c: '#6a6e72', n: 10 });
      M.men(kR, 5.62, 1.5, 7.3, 0.4, 0.55, 'oku', { t: 'jk_kami', rz: 0.02 }); M.men(kR, 5.62, 1.45, 8.1, 0.34, 0.46, 'oku', { t: 'jk_kami', rz: -0.03 });
      M.box(kR, 5.9, 6.4, 0, 0.004, 6.0, 9.5, { c: '#7a766e', mat: 'tr', a: 0.18 });
    }
    return jikan(M, { juku: function (t) { return t === 'hiru' || t === 'asa' ? 0.7 : 1; } }, SW, { kurasa: 0.1 });
  });
})();
