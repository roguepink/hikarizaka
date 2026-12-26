(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka;
  var PREV_G3 = N.gakkou3, PREV_ATARI = N.gakkouAtari, PREV_MOYOU = N.gakkouMoyouExtra;
  N.gakkou6Pasokon = true;
  if (N.GAKKOU_MOJI && N.GAKKOU_MOJI.fuda) N.GAKKOU_MOJI.fuda['パソコン室'] = 'パソコン室';
  N.gakkou6Nakayoshi = true;
  var ATARI = [];
  function at(u0, u1, v0, v1, h, f) { ATARI.push([Math.min(u0, u1), Math.max(u0, u1), Math.min(v0, v1), Math.max(v0, v1), h, f]); }
  var US = [2.6, 3.85, 5.1, 6.35, 7.6];
  [41, 49].forEach(function (a) {
    US.forEach(function (u) { at(u - 0.36, u + 0.36, a + 2.1, a + 7.25, 0.8, 1); });
    at(1.45, 1.9, a + 0.6, a + 7.3, 0.8, 1); at(1.95, 9.1, a + 7.48, a + 7.925, 1.0, 1); at(1.47, 1.98, a + 7.37, a + 7.925, 1.8, 1);
    at(4.0, 5.3, a + 0.85, a + 1.45, 0.95, 1);
  });
  at(3.6, 6.4, 59.3, 60.9, 0.75, 1);
  at(1.9, 4.3, 61.95, 62.05, 1.2, 1);
  at(1.95, 4.8, 65.3, 65.925, 0.45, 1);
  at(4.9, 8.5, 65.48, 65.925, 1.0, 1);
  at(7.7, 9.1, 62.6, 63.7, 1.3, 1);
  at(1.45, 1.9, 57.6, 61.2, 0.8, 1);
  at(1.85, 4.25, 1.55, 5.25, 0.8, 3);
  at(5.25, 7.65, 1.55, 5.25, 0.8, 3);
  at(1.9, 7.3, 6.7, 7.925, 0.8, 3);
  at(7.7, 8.9, 0.6, 1.5, 0.8, 3);
  at(2.9, 5.3, 0.075, 0.6, 2.3, 3);
  at(1.5, 2.7, 0.075, 0.6, 1.05, 3);
  at(5.6, 6.7, 0.075, 0.5, 0.75, 3);
  at(1.45, 9.125, 28.44, 28.56, 3.0, 1);
  at(1.45, 2.8, 24.1, 25.9, 2.0, 1);
  at(3.15, 5.25, 28.1, 28.44, 1.1, 1);
  at(5.4, 8.4, 24.075, 24.6, 0.8, 1);
  at(1.45, 2.8, 28.6, 32.4, 2.0, 1);
  at(5.4, 8.4, 32.4, 32.925, 0.8, 1);
  N.gakkouAtari = function (L, AT) {
    if (PREV_ATARI) PREV_ATARI(L, AT);
    ATARI.forEach(function (q) {
      var y = L.F(q[5]);
      AT.kabe(L.X((q[0] + q[1]) / 2), L.Z((q[2] + q[3]) / 2), 0, q[1] - q[0], q[3] - q[2], y - 0.1, y + q[4]);
    });
  };
  N.gakkouMoyouExtra = function (add, fnt, E) {
    if (PREV_MOYOU) PREV_MOYOU(add, fnt, E);
    add('g_tenji', 32, 32, function (g, w, h) {
      g.fillStyle = '#e8c32a'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) {
        var x = 3.5 + i * 6.25, yy = 3.5 + j * 6.25;
        g.fillStyle = '#c9a41c'; g.beginPath(); g.arc(x + 0.5, yy + 0.6, 2.1, 0, 7); g.fill();
        g.fillStyle = '#f4d75a'; g.beginPath(); g.arc(x - 0.3, yy - 0.3, 1.7, 0, 7); g.fill();
      }
      g.fillStyle = 'rgba(150,110,20,0.5)'; g.fillRect(0, 0, w, 1); g.fillRect(0, 0, 1, h);
    });
    add('g_ekado', 128, 32, function (g, w, h) {
      g.fillStyle = '#f6f2e6'; g.fillRect(0, 0, w, h);
      var C = ['#f6b0a8', '#a9d1ee', '#bfe0a2', '#f6d36a', '#d9c2ee', '#fbe6c4'];
      for (var i = 0; i < 6; i++) {
        var x = 3 + i * 20.8; g.fillStyle = C[i]; g.fillRect(x, 4, 18, 24);
        g.fillStyle = 'rgba(60,60,60,0.55)';
        if (i % 3 === 0) { g.beginPath(); g.arc(x + 9, 14, 5, 0, 7); g.fill(); }
        else if (i % 3 === 1) g.fillRect(x + 4, 10, 10, 8);
        else { g.beginPath(); g.moveTo(x + 9, 8); g.lineTo(x + 15, 20); g.lineTo(x + 3, 20); g.fill(); }
      }
    });
  };
  N.gakkou3 = function (H) {
    if (PREV_G3) PREV_G3(H);
    try { tenji(H); } catch (e) { console.warn('学校の第3段(点字ブロック)', e); }
    try { heya1(H); } catch (e) { console.warn('学校の第3段(1階の東の部屋)', e); }
    try { toire1(H); } catch (e) { console.warn('学校の第3段(1階のトイレ)', e); }
    try { pasokon(H); } catch (e) { console.warn('学校の第3段(パソコン室)', e); }
  };
  function tenji(H) {
    var L = H.L, bx = H.bx, k = H.kKai, KA = (L.kaidan && L.kaidan.A) || {}, KB = (L.kaidan && L.kaidan.B) || {};
    var Vn = L.V || 66, F = [H.F1, H.F2, H.F3], FH = H.FH;
    var n1 = KA['段'] || 12, vb = KA['段の下の v'] || 5.4, tr = KA['踏面'] || 0.27, vt = vb - n1 * tr;
    var l1 = KA['のぼり1の u'] || [12.3, 13.85], l2 = KA['のぼり2の u'] || [10.6, 12.15];
    var o = { t: { t: 'g_tenji', s: 'g_tenji' }, ts: 0.3, c: '#ffffff', sita: 0 };
    function ban(mir, u0, u1, v0, v1, y) {
      if (mir) { var t = Vn - v1; v1 = Vn - v0; v0 = t; }
      bx(k, u0, u1, v0, v1, y + 0.002, y + 0.009, o);
    }
    [false, true].forEach(function (mir) {
      var K = mir ? KB : KA, nR = KA['屋上への段'] || 14;
      for (var f = 1; f <= 3; f++) {
        var y = F[f - 1], up = (f < 3) || (!mir && K['屋上へ'] !== false), dn = f > 1;
        if (up && dn) ban(mir, l2[0], l1[1] - 0.1, vb + 0.3, vb + 0.6, y);
        else if (up) ban(mir, l1[0], l1[1] - 0.1, vb + 0.3, vb + 0.6, y);
        else if (dn) ban(mir, l2[0], l2[1], vb + 0.3, vb + 0.6, y);
        if (f < 3) ban(mir, l2[0], l1[1] - 0.1, vt - 0.6, vt - 0.3, y + FH / 2);
        else if (!mir && up) { var h3 = (H.yRF - y) / 2, vt3 = vb - nR * ((vb - 0.15 - 2.0) / nR); ban(mir, l2[0], l1[1] - 0.1, vt3 - 0.6, vt3 - 0.3, y + h3); }
      }
    });
  }
  function heya1(H) {
    var L = H.L, B = H.B, F1 = H.F1, CH = H.CH, DOOR = H.DOOR;
    var px = H.px, pz = H.pz, bx = H.bx, ita = H.ita, sw = H.sw, k = H.kK;
    var SP = HZ.hinshitsu && HZ.hinshitsu.namae === 'sp';
    var prevBit = k.bit, BIT = H.BIT1 || 64;
    function tsukueRetsu(Ry, a, us, vs) {
      return function (k2, y) {
        vs.forEach(function (vv) { us.forEach(function (uu) {
          var ry = (Ry() - 0.5) * 0.08, v = a + vv + (Ry() - 0.5) * 0.07, u = uu + (Ry() - 0.5) * 0.05, m = Ry(), cu = u + (Ry() - 0.5) * 0.08, cv = v + 0.34 + Ry() * 0.17, cr = (Ry() - 0.5) * 0.4, kb = Ry() < 0.3;
          if (!SP && H.tsukue) { H.tsukue(k2, y, u, v, ry, { mono: m, kaban: kb }); H.isu(k2, y, px(cu), pz(cv), -1, cr, '#d6b98a'); }
          else {
            bx(k2, u - 0.32, u + 0.32, v - 0.22, v + 0.22, y + 0.6, y + 0.64, { c: '#dcc094', sita: 0.1, kage: 0.2 });
            bx(k2, u - 0.3, u + 0.3, v - 0.2, v - 0.18, y, y + 0.6, { c: '#8d969a' }); bx(k2, u - 0.3, u - 0.28, v - 0.2, v + 0.2, y, y + 0.6, { c: '#8d969a' }); bx(k2, u + 0.28, u + 0.3, v - 0.2, v + 0.2, y, y + 0.6, { c: '#8d969a' });
            bx(k2, cu - 0.18, cu + 0.18, cv - 0.17, cv + 0.17, y + 0.36, y + 0.39, { c: '#d6b98a', sita: 0.1 });
            bx(k2, cu - 0.17, cu + 0.17, cv + 0.15, cv + 0.17, y + 0.39, y + 0.7, { c: '#d6b98a', sita: 0.1 });
            bx(k2, cu - 0.16, cu + 0.16, cv - 0.15, cv + 0.15, y, y + 0.36, { c: '#8d969a', nashi: 'tb' });
          }
        }); });
      };
    }
    function kyoutaku(k2, y, v0, cl) {
      bx(k2, 4.2, 5.3, v0 + 0.8, v0 + 1.4, y, y + 0.95, { t: { t: 'g_yuka_ki', s: 'g_koshi' }, c: '#ffffff', sita: 0.12, kage: 0.25 });
      k2.tsutsu(px(4.5), y + 0.95, pz(v0 + 1.1), 0.05, 0.18, { c: '#cfe4ee', n: 8 });
      [[-0.03, 0], [0.04, 0.03], [0.01, -0.04]].forEach(function (q, i) { k2.tama(px(4.5 + q[0]), y + 1.2 + i * 0.03, pz(v0 + 1.1 + q[1]), 0.05, 0.04, 0.05, { c: cl[i % cl.length], n: 6 }); });
      bx(k2, 7.6, 8.5, v0 + 0.1, v0 + 0.85, y + 0.68, y + 0.72, { c: '#cfd3d3', sita: 0 }); bx(k2, 7.65, 7.95, v0 + 0.15, v0 + 0.8, y, y + 0.68, { c: '#c4c9ca', sita: 0.12, kage: 0.22 });
    }
    function ushiroKabe(k2, y, v1, curC, kaz) {
      if (H.SAI) H.SAI.randoseruTana(k2, 1.95, 8.45, v1 - 0.445, v1, y);
      else {
        bx(k2, 1.95, 8.45, v1 - 0.445, v1, y, y + 1.0, { t: { f: 'g_locker', s: 'g_koshi', t: 'g_koshi' }, fit: 'f', c: curC, sita: 0.08 });
        bx(k2, 1.93, 8.47, v1 - 0.475, v1, y + 1.0, y + 1.03, { c: '#d6bf96', sita: 0 });
      }
      kaz(k2, y, v1);
      bx(k2, 8.5, 9.1, v1 - 0.45, v1, y, y + 1.0, { t: { f: 'g_juuden', s: 'shiro' }, fit: 'f', c: '#ffffff', sita: 0.1 });
    }
    var tk = H.tokei; H.tokei = function () {};
    try {
      if (H.kyoushitsu) {
        H.kyoushitsu({
          a: 41, b: 49, y: F1, bit: BIT, sw: 'f1room', curC: '#d6e8bf', ku0: 3.7, board: 'g_kokuban_3b', clockU: 5.5, spU: 8.2, jikanU: 7.75, jikanC: '#fff6e0',
          cur: [[-0.05, 0.6], [3.2, 0.5], [6.55, 0.6]],
          shelf: function (k2, y, a, b) {
            [a + 1.0, a + 2.0, a + 3.0, a + 4.0, a + 5.0, a + 6.0].forEach(function (v, i) { H.hana(k2, y + 0.83, 1.68, v, 0.22 + (i % 3) * 0.05, ['#6a7fe0', '#c86ad0', '#e8709a'][i % 3]); });
          },
          maeKazari: function (k2, y, v0) { kyoutaku(k2, y, v0, ['#f6d36a', '#e8709a', '#ffffff']); },
          ushiro: function (k2, y, v1) {
            ushiroKabe(k2, y, v1, '#f4fbe8', function (k3, y3, v3) {
              ita(k3, 5.0, v3 - 0.03, y3 + 1.25, 4.7, 0.5, 's', { t: 'g_zukou' });
              ita(k3, 3.0, v3 - 0.03, y3 + 1.9, 1.6, 0.4, 's', { t: 'g_dayori', uv: [[0, 0.3], [1, 0.3], [1, 0.75], [0, 0.75]] });
              ita(k3, 6.6, v3 - 0.03, y3 + 1.95, 1.4, 0.5, 's', { t: 'g_keiji3', uv: [[0, 0], [0.55, 0], [0.55, 1], [0, 1]] });
            });
          },
          tsukue: function (k2, y, a, b) { tsukueRetsu(N.rand(1401), a, US, [2.5, 3.55, 4.6, 5.65, 6.7])(k2, y); }
        });
        H.kyoushitsu({
          a: 49, b: 57, y: F1, bit: BIT, sw: 'f1room', curC: '#d2e2ee', ku0: 3.4, board: 'g_kokuban_3a', clockU: 8.4, spU: 2.6, jikanU: 2.6, jikanC: '#eaf3ff',
          cur: [[-0.05, 0.95], [6.4, 0.95]],
          shelf: function (k2, y, a, b) {
            [a + 1.1, a + 2.3, a + 3.5, a + 4.7, a + 5.9].forEach(function (v, i) {
              H.hana(k2, y + 0.83, 1.68, v, 0.3 + (i % 2) * 0.06, null);
              k2.tama(px(1.66), y + 1.05 + (i % 2) * 0.05, pz(v + 0.03), 0.025, 0.025, 0.025, { c: '#d9442e', n: 5 });
              k2.tama(px(1.71), y + 0.98, pz(v - 0.03), 0.022, 0.022, 0.022, { c: i % 2 ? '#7fae4e' : '#e0603a', n: 5 });
            });
          },
          maeKazari: function (k2, y, v0) { kyoutaku(k2, y, v0, ['#e8709a', '#f6d36a', '#a9d1ee']); },
          ushiro: function (k2, y, v1) {
            ushiroKabe(k2, y, v1, '#eef4ff', function (k3, y3, v3) {
              ita(k3, 3.2, v3 - 0.03, y3 + 1.3, 1.9, 0.95, 's', { t: 'g_kokuban_ushiro' });
              ita(k3, 6.3, v3 - 0.03, y3 + 1.35, 2.6, 0.62, 's', { t: 'g_keiji2', uv: [[0, 0], [0.7, 0], [0.7, 1], [0, 1]] });
            });
          },
          tsukue: function (k2, y, a, b) { tsukueRetsu(N.rand(1402), a, US, [2.5, 3.55, 4.6, 5.65, 6.7])(k2, y); }
        });
      }
    } finally { H.tokei = tk; }
    if (H.heyaKihon1) {
      k.bit = BIT;
      var y = F1, a = 57, b = 66, v0 = a + 0.075, v1 = b - 0.075, ek = H.akariKaku(k, sw('f1room'));
      H.heyaKihon1({ a: a, b: b, doors: [[58.9, 60.0]], win: [[57.5, 61.3], [61.7, 65.5]], cur: '#f2e6c8', light: 'f1room', floor: 'g_yuka_ki', noRanma: true, us: [3.2, 6.6] });
      bx(k, 1.45, 1.9, 57.6, 61.2, y, y + 0.8, { c: '#e9dfca', t: { t: 'shiro', r: 'g_hondana', s: 'shiro' }, sita: 0.1 });
      bx(k, 1.43, 1.95, 57.55, 61.25, y + 0.8, y + 0.83, { c: '#dcc094', sita: 0 });
      if (H.hana) [58.2, 59.4, 60.6].forEach(function (v, i) { H.hana(k, y + 0.83, 1.68, v, 0.2 + i * 0.04, ['#f6d36a', '#e8709a', null][i]); });
      bx(k, 3.0, 6.0, v0, v0 + 0.03, y + 0.9, y + 2.0, { c: '#f7f8f6', sita: 0.05 });
      bx(k, 2.97, 6.03, v0, v0 + 0.035, y + 0.86, y + 0.9, { c: '#b9c0c3', sita: 0.05 });
      ita(k, 7.3, v0 + 0.03, y + 1.3, 1.6, 0.4, 'n', { t: 'g_ekado' });
      bx(k, 6.45, 8.15, v0, v0 + 0.02, y + 1.26, y + 1.74, { c: '#c9a77c', sita: 0.05 });
      var Rn = N.rand(1403);
      [[4.35, 59.75], [5.65, 59.75], [4.35, 60.45], [5.65, 60.45]].forEach(function (q, i) {
        var fwd = i < 2 ? -1 : 1;
        bx(k, q[0] - 0.32, q[0] + 0.32, q[1] - 0.22, q[1] + 0.22, y + 0.6, y + 0.64, { c: '#dcc094', sita: 0.1, kage: 0.2 });
        [[-0.28, -0.18], [0.28, -0.18], [-0.28, 0.18], [0.28, 0.18]].forEach(function (l) { bx(k, q[0] + l[0] - 0.015, q[0] + l[0] + 0.015, q[1] + l[1] - 0.015, q[1] + l[1] + 0.015, y, y + 0.6, { c: '#8d969a' }); });
        var cv = q[1] + fwd * 0.5 + (Rn() - 0.5) * 0.05;
        bx(k, q[0] - 0.18, q[0] + 0.18, cv - 0.17, cv + 0.17, y + 0.36, y + 0.39, { c: '#d6b98a', sita: 0.1 });
        bx(k, q[0] - 0.17, q[0] + 0.17, cv + fwd * 0.15 - 0.01, cv + fwd * 0.15 + 0.01, y + 0.39, y + 0.7, { c: '#d6b98a', sita: 0.1 });
      });
      bx(k, 4.1, 4.4, 59.7, 59.92, y + 0.64, y + 0.66, { c: '#4f8fc6' }); bx(k, 5.55, 5.85, 60.4, 60.6, y + 0.64, y + 0.65, { c: '#f6f2e6' });
      bx(k, 1.9, 4.3, 61.97, 62.03, y + 0.05, y + 1.2, { c: '#c9d9c4', sita: 0.12 }); [1.95, 4.25].forEach(function (u) { bx(k, u - 0.04, u + 0.04, 61.85, 62.15, y, y + 0.06, { c: '#a68a62' }); });
      bx(k, 1.95, 4.8, 62.3, 65.4, y, y + 0.012, { t: 'g_carpet', c: '#ffffff', sita: 0 });
      bx(k, 1.95, 4.8, 65.3, 65.925, y, y + 0.4, { c: '#9fbfd6', sita: 0.12, kage: 0.2 }); bx(k, 1.95, 4.8, 65.75, 65.925, y + 0.4, y + 0.75, { c: '#8fb0c8', sita: 0.12 });
      [[2.6, 65.0, '#f6b0a8'], [3.4, 64.9, '#f6d36a'], [4.2, 65.05, '#bfe0a2']].forEach(function (q) { k.tama(px(q[0]), y + 0.1, pz(q[1]), 0.22, 0.09, 0.2, { c: q[2], n: 8 }); });
      bx(k, 1.95, 2.35, 62.4, 63.8, y, y + 0.7, { t: { r: 'g_ehon', s: 'g_koshi', t: 'g_yuka_ki' }, ts: [0.9, 0.45], c: '#ffffff', sita: 0.1 });
      bx(k, 7.9, 8.9, 62.75, 63.55, y + 0.66, y + 0.7, { c: '#dcc094', sita: 0.1, kage: 0.2 });
      [[7.95, 62.8], [8.82, 62.8], [7.95, 63.47], [8.82, 63.47]].forEach(function (l) { bx(k, l[0], l[0] + 0.03, l[1], l[1] + 0.03, y, y + 0.66, { c: '#8d969a' }); });
      [[7.88, 8.92, 62.7, 62.75], [7.88, 8.92, 63.55, 63.6], [8.88, 8.95, 62.7, 63.6]].forEach(function (q) { bx(k, q[0], q[1], q[2], q[3], y + 0.7, y + 1.25, { c: '#c9d9c4', sita: 0.1 }); });
      bx(k, 7.55, 7.85, 63.0, 63.3, y + 0.36, y + 0.39, { c: '#d6b98a' }); bx(k, 7.53, 7.56, 63.0, 63.3, y + 0.39, y + 0.7, { c: '#d6b98a' });
      bx(k, 4.9, 8.5, v1 - 0.445, v1, y, y + 1.0, { t: { f: 'g_locker', s: 'g_koshi', t: 'g_koshi' }, fit: 'f', c: '#fff6e6', sita: 0.08 });
      bx(k, 4.88, 8.52, v1 - 0.475, v1, y + 1.0, y + 1.03, { c: '#d6bf96', sita: 0 });
      ita(k, 6.7, v1 - 0.03, y + 1.35, 2.8, 0.6, 's', { t: 'g_zukou' });
      ek();
      H.spot1 && H.spot1(a, b);
    }
    k.bit = prevBit;
    H.camList.push(
      ['ichinen_ushiro', '1年1組: うしろから 黒板(あさがおの鉢)', 1, [7.0, 48.2, 1.25], [4.6, 41.0, 1.2], { tate: 62, yoko: 54 }, 'ryou'],
      ['nakayoshi', 'なかよし学級: 戸から 机のかたまりと じゅうたんの すみ', 1, [8.6, 59.5, 1.4], [2.8, 63.6, 0.6], { tate: 62, yoko: 54 }, 'ryou']
    );
  }
  function toire1(H) {
    var L = H.L, F1 = H.F1, CH = H.CH, DOOR = H.DOOR, uE = H.uE, uRc = H.uRc;
    var px = H.px, pz = H.pz, bx = H.bx, ita = H.ita, yuka = H.yuka, tenjou = H.tenjou, kabe = H.kabe, waku = H.waku, garasu = H.garasu, keikou = H.keikou, sw = H.sw, k = H.kK;
    var r = (L.heya || []).filter(function (q) { return q['階'] === 1 && q['種類'] === 'トイレ'; })[0];
    if (!r || !r['入る']) return;
    var SP = HZ.hinshitsu && HZ.hinshitsu.namae === 'sp';
    var prevBit = k.bit; k.bit = H.BIT1 || 64;
    var y = F1, a = 24, b = 33, v0 = a + 0.075, v1 = b - 0.075, vm = 28.5, ek = H.akariKaku(k, sw('f1room'));
    var D = [[24.8, 25.8], [31.2, 32.2]];
    yuka(k, uE, uRc, v0, v1, y, 'g_yuka_rouka'); tenjou(k, uE, uRc, v0, v1, y + CH);
    var W = [[25.0, 26.2], [26.8, 28.0], [29.0, 30.2], [30.8, 32.0]];
    kabe(k, 'v', uE, v0, v1, y, y + CH, W.map(function (q) { return [q[0], q[1], y + 1.95, y + 2.55]; }), { c: '#f1f3f0' });
    W.forEach(function (q) { waku(k, 'v', 1.33, q[0], q[1], y + 1.95, y + 2.55, 0.05, {}); bx(k, 1.31, 1.35, q[0], q[1], y + 1.95, y + 2.55, { c: '#dfe8ea', sita: 0 }); });
    kabe(k, 'u', v0, uE, uRc, y, y + CH, null, { c: '#f1f3f0' });
    kabe(k, 'u', v1, uE, uRc, y, y + CH, null, { c: '#f1f3f0' });
    bx(k, uE, uRc, vm - 0.06, vm + 0.06, y, y + CH, { c: '#eef1ee', sita: 0.05 });
    kabe(k, 'v', uRc, v0, v1, y, y + CH, D.map(function (d) { return [d[0], d[1], y, y + DOOR]; }), { koshi: 0.0, c: '#f1f3f0' });
    D.forEach(function (d) { waku(k, 'v', 9.2, d[0], d[1], y, y + DOOR, 0.2, { c: '#c9a77c' }); });
    [[v0 + 0.01, 'n'], [v1 - 0.01, 's']].forEach(function (q) { bx(k, uE, uRc, q[0] - (q[1] === 's' ? 0.01 : 0), q[0] + (q[1] === 'n' ? 0.01 : 0), y, y + 1.2, { c: '#dfe9ec', sita: 0 }); });
    function koshitsu(vs, side) {
      var u0 = uE, u1 = 2.8, top = y + 2.0;
      for (var i = 0; i < vs.length - 1; i++) {
        var p = vs[i], q = vs[i + 1], m = (p + q) / 2;
        bx(k, u1 - 0.03, u1, p + 0.03, q - 0.03, y + 0.12, top, { c: side ? '#f2d9de' : '#d6e4ef', sita: 0.08 });
        bx(k, u1 - 0.035, u1 - 0.03, m + (q - p) * 0.3, m + (q - p) * 0.36, y + 0.95, y + 1.05, { c: '#9aa3a8' });
        bx(k, u1 - 0.04, u1 + 0.005, m - 0.07, m - 0.01, y + 1.55, y + 1.6, { c: '#7fb07a' });
        k.tsutsu(px(1.75), y, pz(m), 0.19, 0.4, { c: '#f7f7f4', r2: 0.17, n: 10 });
        if (!SP) bx(k, uE, 1.6, m - 0.2, m + 0.2, y + 0.4, y + 0.75, { c: '#f7f7f4', sita: 0.1 });
      }
      vs.forEach(function (v) { bx(k, uE, u1, v - 0.015, v + 0.015, y + 0.12, top, { c: '#e3e7ea', sita: 0.1 }); });
      bx(k, u1 - 0.04, u1 + 0.01, vs[0], vs[vs.length - 1], top, top + 0.04, { c: '#c4c9cc', sita: 0.05 });
    }
    koshitsu([24.1, 25.0, 25.9], false);
    koshitsu([28.6, 29.55, 30.5, 31.45, 32.4], true);
    [3.4, 4.2, 5.0].forEach(function (u, i) {
      if (H.SAI) {
        bx(k, u - 0.18, u + 0.18, vm - 0.2, vm - 0.06, y + 0.45, y + 1.05, { c: '#eceeed', sita: 0.12, kado: 0.05, kage: 0.2 });
        bx(k, u - 0.18, u - 0.12, vm - 0.36, vm - 0.2, y + 0.45, y + 1.05, { c: '#f7f7f4', sita: 0.1, kado: 0.04 }); bx(k, u + 0.12, u + 0.18, vm - 0.36, vm - 0.2, y + 0.45, y + 1.05, { c: '#f7f7f4', sita: 0.1, kado: 0.04 });
        bx(k, u - 0.18, u + 0.18, vm - 0.36, vm - 0.2, y + 0.45, y + 0.56, { c: '#f7f7f4', sita: 0.1, kado: 0.05 }); bx(k, u - 0.18, u + 0.18, vm - 0.36, vm - 0.2, y + 0.95, y + 1.05, { c: '#f7f7f4', sita: 0.1, kado: 0.04 });
        bx(k, u - 0.05, u + 0.05, vm - 0.2, vm - 0.185, y + 0.56, y + 0.6, { c: '#8e9a9d', sita: 0 });
      } else {
      bx(k, u - 0.18, u + 0.18, vm - 0.36, vm - 0.06, y + 0.45, y + 1.05, { c: '#f7f7f4', sita: 0.12, kage: 0.2 });
      bx(k, u - 0.13, u + 0.13, vm - 0.37, vm - 0.3, y + 0.55, y + 0.95, { c: '#e9ecec', sita: 0 });
      }
      if (i < 2) bx(k, u + 0.38, u + 0.41, vm - 0.45, vm - 0.06, y + 0.5, y + 1.25, { c: '#e3e7ea', sita: 0.1 });
    });
    function tearai(vw, dir) {
      var vA = dir > 0 ? vw : vw - 0.5, vB = dir > 0 ? vw + 0.5 : vw;
      bx(k, 5.4, 8.4, vA, vB, y, y + 0.74, { c: '#e9ecec', sita: 0.1, kage: 0.2 });
      bx(k, 5.38, 8.42, vA - 0.01, vB + 0.01, y + 0.74, y + 0.78, { c: '#f4f5f3', sita: 0.05 });
      [6.0, 6.9, 7.8].forEach(function (u) {
        bx(k, u - 0.2, u + 0.2, (vA + vB) / 2 - 0.13, (vA + vB) / 2 + 0.13, y + 0.775, y + 0.785, { c: '#dfe5e7', sita: 0 });
        k.tsutsu(px(u), y + 0.78, pz(dir > 0 ? vA + 0.07 : vB - 0.07), 0.015, 0.18, { c: '#b9c0c3', n: 6 });
      });
      bx(k, 5.5, 8.3, dir > 0 ? vw : vw - 0.02, dir > 0 ? vw + 0.02 : vw, y + 1.2, y + 1.75, { c: '#c9d6dc', sita: 0 });
    }
    tearai(v0, 1); tearai(v1, -1);
    if (H.SAI) H.SAI.toire(k, y, v0, v1, vm);
    [[4.6, 26.2], [6.8, 26.2], [4.6, 30.7], [6.8, 30.7]].forEach(function (q) { keikou(k, q[0], q[1], y + CH, 1.2, 'f1room', 'v'); });
    ek();
    k.bit = prevBit;
  }
  function pasokon(H) {
    if (!H.heya2) return;
    var B = H.B, F3 = H.F3, px = H.px, pz = H.pz, bx = H.bx, ita = H.ita, sw = H.sw, k = H.kK;
    var prevBit = k.bit; k.bit = B.kyou;
    var y = F3, a = 0, b = 8, v0 = a + 0.075, v1 = b - 0.075, ek = H.akariKaku(k, sw('kyou')), Rp = N.rand(1408), SAI = H.SAI || null;
    var DESKC = ['#e6dcc6', '#e2d8c0', '#e9dfca', '#ddd2b8'], CHAIRC = ['#8fa6b8', '#8ba2b4', '#93a9bb', '#8da4b6'];
    H.heya2({ y: y, a: a, b: b, doors: [[6.0, 7.1]], win: [[0.6, 3.8], [4.2, 7.4]], cur: '#d8dfe8', light: 'kyou', floor: 'g_yuka_tile', hida: true, spU: 6.9 });
    var cols = [2.25, 3.05, 3.85, 5.65, 6.45, 7.25], rows = [1.6, 2.9, 4.2];
    rows.forEach(function (v) { cols.forEach(function (u, i) {
      var dv = (Rp() - 0.5) * 0.04;
      bx(k, u - 0.39, u + 0.39, v + dv, v + dv + 0.55, y + 0.7, y + 0.73, { c: SAI ? DESKC[(i + Math.round(v * 3)) % 4] : '#e6dcc6', sita: 0.1, kage: 0.2 });
      [[-0.36, 0.03], [0.33, 0.03], [-0.36, 0.49], [0.33, 0.49]].forEach(function (l) { bx(k, u + l[0], u + l[0] + 0.03, v + dv + l[1], v + dv + l[1] + 0.03, y, y + 0.7, { c: '#8d969a', sita: 0, nashi: 'tb' }); });
      if (Rp() < 0.85) {
        var tu = u + (Rp() - 0.5) * 0.12, tv = v + dv + 0.27 + (Rp() - 0.5) * 0.06;
        bx(k, tu - 0.13, tu + 0.13, tv - 0.09, tv + 0.09, y + 0.73, y + 0.75, { c: ['#3f6f9f', '#4a7fb0', '#35628e'][i % 3], sita: 0 });
        if (SAI) {
          bx(k, tu - 0.112, tu + 0.112, tv - 0.072, tv + 0.072, y + 0.75, y + 0.7535, { c: ['#4a7fb0', '#558ec0', '#3f72a0'][i % 3], sita: 0, kado: 0.004 });
          bx(k, tu + 0.07, tu + 0.095, tv + 0.04, tv + 0.065, y + 0.7535, y + 0.7565, { c: '#2c3a48', sita: 0 });
        }
      }
      H.isu(k, y, px(u + (Rp() - 0.5) * 0.06), pz(v + dv + 0.85 + Rp() * 0.12), -1, (Rp() - 0.5) * 0.3, SAI ? CHAIRC[(i + Math.round(v * 2)) % 4] : '#8fa6b8');
    }); });
    bx(k, 1.9, 7.3, v1 - 0.58, v1, y + 0.7, y + 0.74, { c: '#e6dcc6', sita: 0.1, kage: 0.2 });
    [1.95, 7.22].forEach(function (u) { bx(k, u, u + 0.03, v1 - 0.55, v1 - 0.05, y, y + 0.7, { c: '#8d969a', sita: 0 }); });
    [2.35, 3.25, 4.15, 5.05, 5.95, 6.85].forEach(function (u, i) {
      if (SAI) {
        bx(k, u - 0.29, u + 0.29, v1 - 0.25, v1 - 0.1, y + 0.9, y + 1.2, { c: '#d3cbbb', sita: 0.06, kado: 0.06 });
        bx(k, u - 0.25, u + 0.25, v1 - 0.245, v1 - 0.12, y + 1.19, y + 1.255, { c: '#d3cbbb', sita: 0.06, kado: 0.05 });
        bx(k, u - 0.325, u + 0.325, v1 - 0.275, v1 - 0.085, y + 0.78, y + 0.93, { c: '#d3cbbb', sita: 0.08, kado: 0.06 });
      } else {
      bx(k, u - 0.27, u + 0.27, v1 - 0.21, v1 - 0.16, y + 0.86, y + 1.2, { c: '#c3c7c9', sita: 0.05 });
      bx(k, u - 0.25, u + 0.25, v1 - 0.16, v1 - 0.155, y + 0.88, y + 1.18, { c: '#22272b', sita: 0 });
      }
      bx(k, u - 0.04, u + 0.04, v1 - 0.18, v1 - 0.12, y + 0.74, y + 0.88, { c: '#3a4045', sita: 0 });
      bx(k, u - 0.12, u + 0.12, v1 - 0.24, v1 - 0.08, y + 0.74, y + 0.75, { c: '#3a4045', sita: 0 });
      bx(k, u - 0.22, u + 0.22, v1 - 0.46, v1 - 0.32, y + 0.74, y + 0.755, { c: '#e9eaea', sita: 0 });
      bx(k, u + 0.28, u + 0.34, v1 - 0.42, v1 - 0.34, y + 0.74, y + 0.76, { c: '#e9eaea', sita: 0 });
      H.isu(k, y, px(u + (Rp() - 0.5) * 0.06), pz(v1 - 1.0 - Rp() * 0.1), 1, (Rp() - 0.5) * 0.3, SAI ? CHAIRC[i % 4] : '#8fa6b8');
    });
    bx(k, 1.92, 7.28, v1 - 0.04, v1, y + 0.74, y + 0.8, { c: '#c9ced0', sita: 0 });
    bx(k, 3.3, 4.9, v0 + 0.22, v0 + 0.3, y + 1.15, y + 2.1, { c: '#1e2226', sita: 0.05 });
    bx(k, 3.28, 4.92, v0 + 0.21, v0 + 0.22, y + 1.13, y + 2.12, { c: '#2c3135', sita: 0 });
    bx(k, 3.26, 4.94, v0 + 0.31, v0 + 0.33, y + 1.1, y + 2.15, { t: 'g_curtain', ts: [0.6, 0.5], c: '#c4d8e6', sita: 0.1 });
    bx(k, 3.26, 4.94, v0 + 0.2, v0 + 0.33, y + 2.13, y + 2.17, { c: '#b4c8d6', sita: 0 });
    bx(k, 4.05, 4.15, v0 + 0.25, v0 + 0.33, y + 0.1, y + 1.15, { c: '#5a6268', sita: 0 });
    bx(k, 3.6, 4.6, v0 + 0.05, v0 + 0.5, y, y + 0.1, { c: '#5a6268', sita: 0.1 });
    bx(k, 7.75, 8.85, 0.95, 1.5, y + 0.7, y + 0.73, { c: '#e0cfa8', sita: 0.1, kage: 0.2 });
    bx(k, 7.78, 8.82, 1.45, 1.48, y + 0.1, y + 0.7, { c: '#cbb88e', sita: 0 });
    [7.78, 8.79].forEach(function (u) { bx(k, u, u + 0.03, 0.98, 1.45, y, y + 0.7, { c: '#cbb88e', sita: 0 }); });
    bx(k, 8.1, 8.45, 1.05, 1.3, y + 0.73, y + 0.745, { c: '#c7ccce', sita: 0 });
    bx(k, 8.1, 8.45, 1.29, 1.31, y + 0.745, y + 0.98, { c: '#b9bec2', sita: 0 });
    bx(k, 7.85, 8.0, 1.1, 1.4, y + 0.73, y + 0.76, { c: '#f4f2ea', sita: 0 });
    H.isu(k, y, px(8.3), pz(0.65), 1, 0.1, '#6a8a8a');
    bx(k, 1.5, 2.7, v0, v0 + 0.5, y, y + 1.0, { c: '#e4e6e2', sita: 0.1, kage: 0.2 });
    [0.25, 0.5, 0.75].forEach(function (h) { bx(k, 1.52, 2.68, v0 + 0.5, v0 + 0.505, y + h, y + h + 0.01, { c: '#b8bec2', sita: 0 }); });
    bx(k, 2.5, 2.6, v0 + 0.5, v0 + 0.52, y + 0.45, y + 0.55, { c: '#8d969a', sita: 0 });
    bx(k, 1.58, 1.72, v0 + 0.5, v0 + 0.505, y + 0.9, y + 0.94, { c: '#6aa860', sita: 0 });
    H.tana2(y, 5.6, 6.7, v0, v0 + 0.42, 0.7, { mae: 's', c: '#e9dfca' });
    bx(k, 5.75, 6.55, v0 + 0.03, v0 + 0.4, y + 0.73, y + 0.98, { c: '#eceeec', sita: 0.08 });
    bx(k, 5.85, 6.45, v0 + 0.4, v0 + 0.5, y + 0.86, y + 0.87, { c: '#f8f8f4', sita: 0 });
    bx(k, 1.45, 1.8, 0.8, 7.2, y, y + 0.7, { c: '#e9dfca', sita: 0.1 });
    bx(k, 1.43, 1.85, 0.75, 7.25, y + 0.7, y + 0.73, { c: '#d6bf96', sita: 0 });
    [1.6, 2.6, 5.2, 6.3].forEach(function (v, i) { bx(k, 1.5, 1.78, v, v + 0.5, y + 0.73, y + 0.9, { c: ['#f0c35a', '#9fc6e6', '#f0c35a', '#c9e0a8'][i], sita: 0 }); });
    ita(k, 6.9, v0 + 0.03, y + 1.3, 1.0, 0.7, 'n', { t: 'g_hoken' });
    ita(k, 2.4, v0 + 0.03, y + 1.4, 1.1, 0.75, 'n', { t: 'g_dayori', uv: [[0, 0.1], [1, 0.1], [1, 0.9], [0, 0.9]] });
    if (SAI) { ita(k, 3.3, v1 - 0.03, y + 1.55, 1.0, 0.7, 's', { t: 'g_hoken' }); ita(k, 5.6, v1 - 0.03, y + 1.5, 1.1, 0.75, 's', { t: 'g_dayori', uv: [[0, 0.1], [1, 0.1], [1, 0.9], [0, 0.9]] }); }
    if (SAI) SAI.pasokonShitsu(k, y, b);
    ek();
    k.bit = prevBit;
    H.camList.push(
      ['pasokon_ushiro', 'パソコン室: うしろ(戸の そば)から 机の列と 窓', 3, [8.5, 6.3, 1.45], [2.4, 2.6, 0.9], { tate: 62, yoko: 56 }, 'ryou'],
      ['pasokon_mae', 'パソコン室: 先生の机の そばから うしろの パソコンの列', 3, [7.4, 0.8, 1.4], [3.0, 7.6, 0.95], { tate: 62, yoko: 56 }, 'ryou']
    );
  }
})();
