(function () {
  'use strict';
  var N = window.HZ.naka, MOJI = N.ARASHI_MOJI, IRO = N.ARASHI_IRO;
  var CH = 2.4;
  var DOOR_H = 2.0;
  var B = { rouka: 1, kodomo: 2, ldk: 4, washitsu: 8, senmen: 16, hoka: 32, veranda: 64, soto: 128 };
  N.ARASHI_BIT = B;
  var J = N.JBIT, ZEN = N.ZEN;
  var HIRU = J.asa | J.hiru, YORU = J.tasogare | J.yoru, AKARUI = J.asa | J.hiru | J.yuugata;
  var SW = { pendant: 0, ima: 1, daidokoro: 2, kodomo: 3, joyato: 4, desk: 5, rouka: 6, senmen: 7, washitsu: 8, soto: 9, tablet: 10, sumaho: 11, tv: 12, toudai: 13, sotokabe: 14 };
  function sw(name) { return 2 + SW[name]; }
  var KODOMO_DOOR_DO = 22;
  N.heya.arashi = function (S) {
    var A = S.A;
    N.arashiMoyou(A);
    var SAI_LV = N.saibu(S.o);
    if (SAI_LV >= 1 && N.arashiSaibuMoyou) N.arashiSaibuMoyou(A, SAI_LV);
    var SAI = (SAI_LV >= 1 && N.arashiSaibu) ? N.arashiSaibu(SAI_LV, { B: B, IRO: IRO, CH: CH }) : null;
    var R = N.rand(1234);
    function yure(a) { return (R() - 0.5) * 2 * (a || 0.15); }
    var kL = S.heya(B.ldk, 'ldk'), kR = S.heya(B.rouka, 'rouka'), kK = S.heya(B.kodomo, 'kodomo'),
      kS = S.heya(B.senmen, 'senmen'), kW = S.heya(B.washitsu, 'washitsu'), kV = S.heya(B.veranda, 'veranda'),
      kC = S.heya(B.soto, 'soto_rouka');
    var MACHI = !!S.o.machi;
    [kL, kR, kK, kS, kW, kV, kC].forEach(function (k) { k.kado = 0.012; });
    function heya(k, u0, v0, u1, v1, o) {
      o = o || {};
      var yt = o.yuka || 'yuka', yy = o.y || 0, ch = o.ch || CH;
      k.box((u0 + u1) / 2, yy - 0.055, (v0 + v1) / 2, u1 - u0 + 0.12, 0.06, v1 - v0 + 0.12, { t: { t: yt, s: 'shiro' }, c: o.yukaIro || '#ffffff', sita: 0, nashi: 'b' });
      if (!o.tenjouNashi) k.men((u0 + u1) / 2, ch, (v0 + v1) / 2, u1 - u0 + 0.1, v1 - v0 + 0.1, { muki: 'd', t: 'tenjou', ts: 0.8, c: '#ffffff' });
      var ana = o.ana || {}, t = 0.03, kt = o.kabe || 'kabegami', kc = o.kabeIro || '#ffffff', hb = o.habaki;
      function a2(list, start) { return (list || []).map(function (q) { return { s: q[0] - start, w: q[1] - q[0], y0: q[2] || 0, y1: q[3] == null ? DOOR_H : q[3] }; }); }
      var common = { t: kt, c: kc, habaki: hb, nashi: 'b' };
      if (!o.nashi || o.nashi.indexOf('n') < 0) k.kabe(u0, v0 - t / 2, u1, v0 - t / 2, t, ch, a2(ana.n, u0), common);
      if (!o.nashi || o.nashi.indexOf('s') < 0) k.kabe(u0, v1 + t / 2, u1, v1 + t / 2, t, ch, a2(ana.s, u0), common);
      if (!o.nashi || o.nashi.indexOf('w') < 0) k.kabe(u0 - t / 2, v0, u0 - t / 2, v1, t, ch, a2(ana.w, v0), common);
      if (!o.nashi || o.nashi.indexOf('e') < 0) k.kabe(u1 + t / 2, v0, u1 + t / 2, v1, t, ch, a2(ana.e, v0), common);
    }
    function waku(k, jiku, fix, a0, a1, y0, y1, atsu, o) {
      o = o || {}; var c = o.c || '#d9c3a0', w = o.w || 0.045, t = o.t || 'ki_akarui';
      function bx(a, y, la, h) {
        if (jiku === 'u') k.box(a, y, fix, la, h, atsu, { c: c, t: t, sita: 0.05 });
        else k.box(fix, y, a, atsu, h, la, { c: c, t: t, sita: 0.05 });
      }
      bx(a0 - w / 2, y0, w, y1 - y0 + w);
      bx(a1 + w / 2, y0, w, y1 - y0 + w);
      bx((a0 + a1) / 2, y1, a1 - a0 + w * 2, w);
      if (o.shita) bx((a0 + a1) / 2, y0 - w, a1 - a0 + w * 2, w);
    }
    function tobira(k, hu, hv, kaku, hb, h, tile, o) {
      o = o || {};
      var du = Math.cos(kaku), dv = Math.sin(kaku);
      var cu = hu + du * hb / 2, cv = hv + dv * hb / 2;
      k.box(cu, 0.005, cv, hb - 0.01, h - 0.01, 0.035, { ry: -kaku, t: { f: tile, k: tile, s: 'ki_akarui' }, fit: 'fk', c: o.c || '#ffffff', sita: 0.06 });
      var lu = hu + du * (hb - 0.07), lv = hv + dv * (hb - 0.07), nu = -dv, nv = du;
      [1, -1].forEach(function (s) {
        k.box(lu + nu * s * 0.04, 0.98, lv + nv * s * 0.04, 0.035, 0.035, 0.035, { ry: -kaku, c: '#b9b2a6', sita: 0 });
        k.box(lu + nu * s * 0.065 - du * 0.05, 0.985, lv + nv * s * 0.065 - dv * 0.05, 0.12, 0.022, 0.022, { ry: -kaku, c: '#c9c2b6', sita: 0 });
      });
    }
    function mado(k, jiku, fix, a0, a1, y0, y1, o) {
      o = o || {};
      var fc = o.wakuIro || '#c9ccc9', L = a1 - a0, mid = (a0 + a1) / 2, d = 0.07;
      function bx(a, y, la, h, dep, off, c, opt) {
        opt = opt || {}; var ccc = c || fc;
        if (jiku === 'v') k.box(fix + (off || 0), y, a, dep || d, h, la, { c: ccc, sita: 0.05, t: opt.t, mat: opt.mat, a: opt.a, jm: opt.jm });
        else k.box(a, y, fix + (off || 0), la, h, dep || d, { c: ccc, sita: 0.05, t: opt.t, mat: opt.mat, a: opt.a, jm: opt.jm });
      }
      bx(a0 + 0.025, y0, 0.05, y1 - y0); bx(a1 - 0.025, y0, 0.05, y1 - y0);
      bx(mid, y1 - 0.05, L, 0.05); bx(mid, y0, L, 0.04, 0.09);
      var o1 = o.oku || 1;
      [[a0 + 0.05, mid + 0.02, -0.018 * o1], [mid - 0.02, a1 - 0.05, 0.018 * o1]].forEach(function (p, i) {
        var m = (p[0] + p[1]) / 2, la = p[1] - p[0];
        bx(p[0] + 0.02, y0 + 0.04, 0.04, y1 - y0 - 0.09, 0.03, p[2]); bx(p[1] - 0.02, y0 + 0.04, 0.04, y1 - y0 - 0.09, 0.03, p[2]);
        bx(m, y0 + 0.04, la, 0.04, 0.03, p[2]); bx(m, y1 - 0.09, la, 0.04, 0.03, p[2]);
        bx(m, y0 + 0.08, la - 0.08, y1 - y0 - 0.17, 0.004, p[2], '#cfe4ee', { mat: 'tr', a: 0.1, jm: AKARUI });
        bx(m, y0 + 0.08, la - 0.08, y1 - y0 - 0.17, 0.004, p[2], '#33405e', { mat: 'tr', a: 0.28, jm: YORU });
        if (i === 1 && o.amido) bx(m, y0 + 0.06, la - 0.04, y1 - y0 - 0.13, 0.004, p[2] + 0.04 * o1, '#ffffff', { t: 'ami', mat: 'tr', a: 1 });
      });
      if (o.koushi) {
        var nk = Math.max(2, Math.round((L - 0.1) / 0.17)), stp = (L - 0.1) / nk;
        for (var ki = 1; ki < nk; ki++) bx(a0 + 0.05 + ki * stp, y0 - 0.04, 0.012, y1 - y0 + 0.08, 0.012, o1 * 0.16, '#d2d6d4');
        bx(mid, y0 - 0.05, L, 0.022, 0.02, o1 * 0.16, '#c8ccca'); bx(mid, y1 + 0.03, L, 0.022, 0.02, o1 * 0.16, '#c8ccca');
      }
      if (SAI && k === kL && jiku === 'v') SAI.mado(k, fix, a0, a1, y0, y1, o);
    }
    function curtain(k, jiku, fix, a0, a1, yt, h, n, o) {
      o = o || {};
      var L = a1 - a0, step = L / n, dep = o.dep || 0.05;
      for (var i = 0; i < n; i++) {
        var aa = a0 + i * step, ab = aa + step, f0 = (i % 2) ? dep : 0, f1 = (i % 2) ? 0 : dep;
        var P;
        if (jiku === 'v') P = [[fix + f0, yt - h, aa], [fix + f1, yt - h, ab], [fix + f1, yt, ab], [fix + f0, yt, aa]];
        else P = [[aa, yt - h, fix + f0], [ab, yt - h, fix + f1], [ab, yt, fix + f1], [aa, yt, fix + f0]];
        var reg = A.get(o.t || 'curtain_mizu'), ts = reg.m;
        var u0 = (aa - a0) / ts[0], u1 = (ab - a0) / ts[0], vh = h / ts[1];
        var nn = jiku === 'v' ? [o.muki || -1, 0, 0] : [0, 0, o.muki || -1];
        var c0 = N.rgb(o.c || '#ffffff'), dk = (i % 2) ? 0.86 : 1.0;
        var cc = [c0[0] * dk, c0[1] * dk, c0[2] * dk];
        k.b[o.mat || 'op'].quad(P, nn[0], nn[1], nn[2], [[u0, 0], [u1, 0], [u1, vh], [u0, vh]], reg.rect, cc, o.a == null ? 1 : o.a, 0, k.bit, o.jm == null ? ZEN : o.jm);
      }
      if (SAI && k === kL) SAI.curtain(k, jiku, fix, a0, a1, yt, h, n, o);
    }
    function kage(k, u, v, w, d, a) { k.kage(u, v, w, d, 0, a == null ? 0.28 : a); if (SAI && k === kL) SAI.kage(k, u, v, w, d, 0, a == null ? 0.28 : a); }
    heya(kL, 3.75, 2.75, 10.61, 6.21, {
      ana: {
        n: [[4.45, 5.15, 0, DOOR_H], [8.6, 10.4, 0, 1.8]],
        w: [[2.85, 3.65, 0, DOOR_H], [3.95, 4.70, 0, DOOR_H]],
        e: [[3.0, 6.0, 0, 2.0]]
      }
    });
    waku(kL, 'u', 2.7, 4.45, 5.15, 0, DOOR_H, 0.14);
    waku(kL, 'u', 2.7, 8.6, 10.4, 0, 1.8, 0.14, { c: '#c9a87c', t: 'ki_naka', w: 0.05 });
    waku(kL, 'v', 3.7, 2.85, 3.65, 0, DOOR_H, 0.14);
    waku(kL, 'v', 3.7, 3.95, 4.70, 0, DOOR_H, 0.14);
    kL.kawari('!to_aku');
    kL.box(3.7, 0.005, 3.25, 0.035, DOOR_H - 0.01, 0.79, { t: { r: 'door_glass', l: 'door_glass', s: 'ki_akarui' }, fit: 'rl', sita: 0.04 });
    kR.kawari('!to_aku');
    kR.men(3.645, 1.02, 3.25 + 0.04, 0.6, 1.55, { muki: 'l', t: 'kaigan_mado', c: '#ffd9a0', e: sw('pendant'), mat: 'tr', a: 0.55 });
    kR.kawari();
    kL.kawari('to_aku');
    tobira(kL, 3.72, 2.87, 12 * Math.PI / 180, 0.78, DOOR_H, 'door_glass');
    kL.kawari();
    kL.box(4.1, 0.005, 2.79, 0.72, DOOR_H - 0.01, 0.03, { t: { f: 'heya_door', k: 'heya_door', s: 'ki_akarui' }, fit: 'fk', sita: 0.04 });
    kL.box(4.8, DOOR_H + 0.01, 2.78, 1.6, 0.03, 0.03, { c: '#a9a59c', sita: 0 });
    mado(kL, 'v', 10.7, 3.0, 6.0, 0, 2.0, { amido: true, oku: 1 });
    var kv0 = 2.76, kd = 0.6, kh = 0.85;
    kL.box(6.525, 0, kv0 + kd / 2 + 0.01, 2.55, 0.1, kd - 0.06, { c: '#5b4a3c', sita: 0 });
    for (var i = 0; i < 5; i++) {
      var cu = 5.25 + 0.255 + i * 0.51;
      kL.box(cu, 0.1, kv0 + kd / 2, 0.5, kh - 0.13, kd, { t: { f: 'kabinet', s: 'ki_akarui', tb: 'ki_akarui' }, fit: 'f', c: '#ffffff', sita: 0.12 });
    }
    kL.box(6.525, kh - 0.03, kv0 + kd / 2 + 0.015, 2.57, 0.035, kd + 0.03, { c: '#c9cdcf', sita: 0 });
    kL.men(6.15, kh + 0.007, kv0 + 0.31, 0.62, 0.42, { muki: 'u', t: 'shinku' });
    kL.box(6.15, kh, kv0 + 0.06, 0.06, 0.05, 0.06, { c: '#c4c9cb' });
    kL.tsutsu(6.15, kh + 0.05, kv0 + 0.06, 0.018, 0.26, { c: '#c4c9cb', n: 8 });
    kL.box(6.15, kh + 0.29, kv0 + 0.12, 0.03, 0.025, 0.16, { c: '#c4c9cb', sita: 0 });
    kL.box(7.3, kh + 0.005, kv0 + 0.32, 0.6, 0.06, 0.5, { t: { t: 'konro', s: 'shiro' }, fit: 't', c: '#ffffff', fc: { f: '#3a3e42', k: '#3a3e42', r: '#3a3e42', l: '#3a3e42' }, sita: 0 });
    kL.tsutsu(7.15, kh + 0.065, kv0 + 0.3, 0.1, 0.16, { c: '#e8e2d6', r2: 0.085, n: 12 });
    kL.tsutsu(7.15, kh + 0.225, kv0 + 0.3, 0.02, 0.03, { c: '#2f4a7a', n: 6 });
    kL.box(7.25, kh + 0.15, kv0 + 0.3, 0.12, 0.025, 0.03, { c: '#2f4a7a', ry: 0.4 });
    kL.box(6.1, 1.5, kv0 + 0.18, 1.7, 0.9, 0.36, { t: { f: 'kabinet', s: 'ki_akarui', tb: 'ki_akarui' }, ts: [0.565, 0.9], c: '#ffffff', sita: -0.05 });
    kL.box(7.3, 1.62, kv0 + 0.25, 0.72, 0.78, 0.5, { c: '#e9e8e3', sita: 0.08 });
    kL.box(7.3, 1.58, kv0 + 0.3, 0.72, 0.06, 0.42, { c: '#d6d5cf', sita: 0 });
    kL.men(6.525, (kh + 1.5) / 2, kv0 + 0.012, 2.55, 1.5 - kh, { muki: 'f', t: 'kitchen_tile', ts: 0.4 });
    kL.box(6.1, 1.47, kv0 + 0.3, 1.4, 0.03, 0.06, { c: '#fff6e0', e: sw('daidokoro'), sita: 0 });
    kL.box(5.5, kh, kv0 + 0.3, 0.46, 0.27, 0.34, { c: '#f2f0ea', fc: { f: '#e6e4de' }, sita: 0.06 });
    kL.men(5.45, kh + 0.135, kv0 + 0.471, 0.3, 0.18, { muki: 'f', t: 'kuro_gamen' });
    kL.box(5.5, kh + 0.27, kv0 + 0.3, 0.32, 0.2, 0.24, { c: '#efe6d4', sita: 0.1 });
    kL.box(5.86, kh, kv0 + 0.28, 0.24, 0.12, 0.34, { c: '#d8dcdc', a: 1, sita: 0.05 });
    for (var p = 0; p < 4; p++) kL.box(5.8 + p * 0.04, kh + 0.08, kv0 + 0.28, 0.012, 0.16, 0.2, { c: ['#ffffff', '#cfe3ea', '#f3d9b8', '#ffffff'][p], ry: 0.1 + yure(0.05) });
    kL.tsutsu(6.75, kh, kv0 + 0.22, 0.13, 0.22, { c: '#f4f2ec', r2: 0.12, n: 14, ct: '#d9d7d0' });
    kL.box(6.75, kh + 0.18, kv0 + 0.13, 0.12, 0.03, 0.03, { c: '#5aa0d8', sita: 0 });
    kL.toki(J.asa);
    kL.box(6.72, kh + 0.005, kv0 + 0.46, 0.34, 0.015, 0.2, { c: '#f2e8d4', ry: yure(0.08) });
    kL.box(6.62, kh + 0.02, kv0 + 0.46, 0.13, 0.05, 0.09, { c: IRO.koharu_pink, ry: 0.1 });
    kL.box(6.82, kh + 0.02, kv0 + 0.45, 0.16, 0.06, 0.1, { c: IRO.arashi_navy, ry: -0.06 });
    kL.toki();
    kL.box(8.15, 0, 3.07, 0.66, 1.76, 0.64, { t: { f: 'reizouko', s: 'reizouko_yoko', tb: 'shiro' }, fit: 'f', c: '#ffffff', fc: { t: '#dfe1de' }, sita: 0.1 });
    kL.box(8.12, 1.76, 3.02, 0.42, 0.22, 0.34, { c: '#d8c2a0', t: 'dan', sita: 0.1, ry: 0.06 });
    kage(kL, 8.15, 3.1, 0.7, 0.68);
    kL.kawari('yuka_gomi');
    for (var gi = 0; gi < 3; gi++) {
      var gu = 3.98 + gi * 0.27;
      kL.box(gu, 0, 2.97 + yure(0.02), 0.22, 0.44, 0.28, { c: ['#9fb8cc', '#e8dcb8', '#b4c8a8'][gi], sita: 0.12, ry: yure(0.04) });
      kL.men(gu, 0.32, 3.115, 0.17, 0.065, { muki: 'f', t: 'gomi', uv: [[gi / 3 + 0.02, 0.25], [(gi + 1) / 3 - 0.02, 0.25], [(gi + 1) / 3 - 0.02, 0.7], [gi / 3 + 0.02, 0.7]] });
    }
    kL.kawari();
    kL.box(4.2, 0, 6.0, 0.9, 0.85, 0.42, { t: { k: 'kabinet', s: 'ki_akarui', tb: 'ki_akarui' }, fit: 'k', c: '#ffffff', sita: 0.12 });
    kL.box(4.2, 0.85, 6.0, 0.9, 0.03, 0.44, { t: 'ki_naka', c: '#ffffff', sita: 0 });
    kL.box(4.2, 1.15, 6.06, 0.9, 0.85, 0.32, { t: { k: 'shokki', s: 'ki_akarui', tb: 'ki_akarui' }, fit: 'k', c: '#ffffff', sita: 0 });
    kL.box(4.2, 0.88, 6.13, 0.86, 0.27, 0.16, { c: '#f2ede2', sita: 0.1 });
    kL.box(4.0, 0.88, 5.98, 0.2, 0.2, 0.18, { t: 'fukuro', fit: 'k', c: '#ffffff', ry: 0.08 });
    kL.box(4.4, 0.88, 6.0, 0.16, 0.08, 0.12, { c: '#d9b07a', ry: -0.2 });
    kL.tsutsu(4.55, 2.0, 6.05, 0.1, 0.14, { c: '#d8b88a', n: 10, ct: '#c9a878' });
    kage(kL, 4.2, 6.0, 0.95, 0.5);
    kL.men(3.757, 1.3, 5.26, 0.62, 0.86, { muki: 'r', t: 'chokin', rz: 0.012 });
    kL.box(3.757, 1.74, 5.26, 0.012, 0.012, 0.012, { c: '#e0613a', kado: 0 });
    kL.men(5.6, 1.42, 6.205, 0.44, 0.57, { muki: 'k', t: 'karenda' });
    kL.box(5.6, 1.72, 6.2, 0.012, 0.012, 0.012, { c: '#c9524a', kado: 0 });
    kL.box(7.4, 2.03, 6.1, 0.8, 0.29, 0.22, { t: { k: 'eakon', s: 'shiro' }, fit: 'k', c: '#ffffff', sita: -0.04 });
    var tu = 5.6, tv = 4.675;
    kL.box(tu, 0.67, tv, 1.2, 0.035, 0.75, { t: 'ki_naka', c: '#ffffff', sita: 0.25 });
    [[-0.54, -0.3], [0.54, -0.3], [-0.54, 0.3], [0.54, 0.3]].forEach(function (q) { kL.box(tu + q[0], 0, tv + q[1], 0.05, 0.67, 0.05, { t: 'ki_naka', sita: 0.2 }); });
    kL.box(tu, 0.6, tv, 1.08, 0.07, 0.63, { t: 'ki_naka', c: '#e8dccb', nashi: 't', sita: 0.1 });
    kage(kL, tu, tv, 1.35, 0.95, 0.24);
    function isu(k, u, v, kaku, c, takai) {
      var du = Math.cos(kaku), dv = Math.sin(kaku), sh = takai ? 0.6 : 0.43, ry = -kaku;
      function p(a, b) { return [u + du * a - dv * b, v + dv * a + du * b]; }
      [[0.17, 0.17], [0.17, -0.17], [-0.17, 0.17], [-0.17, -0.17]].forEach(function (q) { var pp = p(q[0], q[1]); k.box(pp[0], 0, pp[1], 0.035, sh, 0.035, { t: 'ki_naka', sita: 0.25 }); });
      if (takai) { var f0 = p(0.17, 0), f1 = p(-0.17, 0); k.box(f0[0], 0.25, f0[1], 0.03, 0.03, 0.36, { t: 'ki_naka', ry: ry }); k.box(f1[0], 0.25, f1[1], 0.03, 0.03, 0.36, { t: 'ki_naka', ry: ry }); }
      var se = p(0, 0); k.box(se[0], sh, se[1], 0.42, 0.04, 0.4, { t: 'ki_naka', ry: ry, sita: 0.3 });
      k.box(se[0], sh + 0.04, se[1], 0.36, 0.025, 0.34, { c: takai ? IRO.koharu_kiiro : '#e6d6bf', t: 'nuno', ry: ry, sita: 0.1 });
      var b0 = p(-0.185, 0.17), b1 = p(-0.185, -0.17); k.box(b0[0], sh, b0[1], 0.035, 0.42, 0.035, { t: 'ki_naka', sita: 0 }); k.box(b1[0], sh, b1[1], 0.035, 0.42, 0.035, { t: 'ki_naka', sita: 0 });
      var bb = p(-0.185, 0); k.box(bb[0], sh + 0.24, bb[1], 0.03, 0.16, 0.38, { t: 'ki_naka', ry: ry, sita: 0.05 }); k.box(bb[0], sh + 0.08, bb[1], 0.025, 0.04, 0.34, { t: 'ki_naka', ry: ry });
      k.kage(u, v, 0.55, 0.55, -kaku, 0.2);
      if (SAI) { SAI.isu(k, u, v, kaku, takai); SAI.kage(k, u, v, 0.55, 0.55, -kaku, 0.2); }
    }
    kL.toki(AKARUI);
    isu(kL, 6.45, tv + 0.02, Math.PI, null);
    kL.toki(YORU);
    isu(kL, 6.58, tv + 0.1, Math.PI - 0.22, null);
    var hc = Math.cos(Math.PI - 0.22), hs = Math.sin(Math.PI - 0.22), bu0 = 6.58 - hc * 0.185, bv0 = tv + 0.1 - hs * 0.185;
    kL.box(bu0, 0.8, bv0, 0.07, 0.045, 0.4, { c: IRO.haha_pink, t: 'nuno', ry: 0.22, kado: 0.02, sita: 0 });
    kL.box(bu0 - hc * 0.035, 0.6, bv0 - hs * 0.035, 0.016, 0.22, 0.24, { c: IRO.haha_pink, t: 'nuno', ry: 0.22, rz: -0.08, kado: 0.006, sita: 0.3 });
    kL.toki();
    isu(kL, 5.35 + yure(0.04), 4.0, Math.PI / 2 + 0.06, null);
    isu(kL, 5.3, 5.36, -Math.PI / 2 - 0.08, null);
    isu(kL, 5.92, 5.38, -Math.PI / 2 + 0.05, null, true);
    kL.tsutsu(tu, 1.62, tv, 0.2, 0.17, { r2: 0.07, c: '#f3e3c3', n: 16, e: sw('pendant'), nashiUe: false, sita: -0.1 });
    kL.tsutsu(tu, 1.79, tv, 0.008, CH - 1.79, { c: '#5b4a3c', n: 5 });
    kL.tsutsu(tu, 1.6, tv, 0.06, 0.04, { c: '#fff4d6', n: 10, e: sw('pendant') });
    kL.tsutsu(tu, CH - 0.03, tv, 0.06, 0.03, { c: '#e8e2d6', n: 10 });
    kL.kawari('!shougatsu');
    kL.toki(YORU);
    for (var ri = 0; ri < 46; ri++) {
      var ang = R() * Math.PI * 2, rr = Math.sqrt(R()) * 0.16;
      kL.men(tu - 0.08 + Math.cos(ang) * rr, 0.708 + ri * 0.0016, tv - 0.06 + Math.sin(ang) * rr * 0.8, 0.07, 0.14, { muki: 'u', rz: R() * Math.PI, t: 'reshiito' });
    }
    kL.box(tu + 0.36, 0.704, tv - 0.03, 0.31, 0.006, 0.43, { c: '#6fa86a', ry: 0.1, kado: 0 });
    kL.men(tu + 0.36, 0.712, tv - 0.03, 0.4, 0.28, { muki: 'u', rz: Math.PI / 2 + 0.1, t: 'kakeibo' });
    kL.box(tu + 0.2, 0.705, tv - 0.19, 0.1, 0.014, 0.15, { t: { t: 'dentaku', s: 'shiro' }, fit: 't', c: '#ffffff', fc: { f: '#4a5560', k: '#4a5560', r: '#4a5560', l: '#4a5560' }, ry: Math.PI / 2 - 0.35, kado: 0.004 });
    kL.tsutsu(tu + 0.32, 0.705, tv - 0.26, 0.045, 0.1, { c: IRO.haha_pink, n: 12, ct: '#6b4a32' });
    kL.box(tu + 0.4, 0.712, tv + 0.02, 0.14, 0.008, 0.008, { c: '#2f4a7a', ry: 0.7 });
    kL.box(tu + 0.47, 0.705, tv + 0.2, 0.2, 0.15, 0.1, { t: { f: 'fukuro', k: 'fukuro', s: 'shiro', tb: 'shiro' }, fit: 'fk', c: '#ffffff', fc: { r: '#e2d4b6', l: '#e2d4b6', t: '#7a6a50' }, ry: 0.4, kado: 0.006 });
    kL.toki();
    kL.toki(J.asa);
    [[-0.3, -0.18], [0.3, -0.16], [-0.28, 0.2], [0.32, 0.18]].forEach(function (q, i) {
      kL.tsutsu(tu + q[0] + yure(0.03), 0.705, tv + q[1] + yure(0.03), 0.11, 0.015, { c: '#ffffff', n: 14 });
      kL.tsutsu(tu + q[0] + 0.15, 0.705, tv + q[1] - 0.06, 0.035, 0.09, { c: ['#cfe3ea', '#f6c8d4', '#f8e8a8', '#e8e8e8'][i], n: 10 });
    });
    kL.tsutsu(tu, 0.705, tv, 0.04, 0.09, { c: '#d94a5a', n: 10, ct: '#f2f0ea' });
    kL.toki(J.hiru | J.yuugata);
    kL.tsutsu(tu + yure(0.05), 0.705, tv, 0.16, 0.07, { c: '#d8b88a', r2: 0.18, n: 14 });
    kL.tama(tu - 0.04, 0.78, tv + 0.02, 0.05, 0.05, 0.05, { c: '#e05050' }); kL.tama(tu + 0.06, 0.78, tv - 0.03, 0.05, 0.05, 0.05, { c: '#f2b84a' });
    kL.toki();
    kL.kawari();
    kL.box(tu - 0.45, 0.705, tv - 0.27, 0.2, 0.08, 0.11, { c: '#ffffff', fc: { t: '#e8f0f4' }, ry: 0.15, jm: AKARUI, kado: 0.006 });
    kL.men(9.0, 0.006, 4.65, 2.4, 2.5, { muki: 'u', t: 'rug_ima' });
    var SUGO = !!(S.o.kawari && S.o.kawari.sugoroku);
    var lu = SUGO ? 10.0 : 8.9, lvv = SUGO ? 4.62 : 4.5;
    kL.box(lu, 0.32, lvv, SUGO ? 0.6 : 1.0, 0.035, SUGO ? 1.0 : 0.6, { t: 'ki_naka', sita: 0.2 });
    [[-0.44, -0.24], [0.44, -0.24], [-0.44, 0.24], [0.44, 0.24]].forEach(function (q) { kL.box(lu + q[SUGO ? 1 : 0], 0.01, lvv + q[SUGO ? 0 : 1], 0.05, 0.31, 0.05, { t: 'ki_naka', sita: 0.2 }); });
    kage(kL, lu, lvv, SUGO ? 0.75 : 1.15, SUGO ? 1.15 : 0.75, 0.22);
    function zabuton(u, v, c, ry) {
      if (SAI) SAI.zabuton(kL, u, v, c, ry);
      else {
      kL.box(u, 0.006, v, 0.46, 0.045, 0.46, { c: c, t: 'nuno', ry: ry, kado: 0.022, sita: 0.3 });
      kL.box(u, 0.05, v, 0.38, 0.022, 0.38, { c: c, t: 'nuno', ry: ry, kado: 0.011, sita: 0 });
      kL.box(u, 0.07, v, 0.22, 0.016, 0.22, { c: c, t: 'nuno', ry: ry, kado: 0.008, sita: 0 });
      }
      kL.kage(u, v, 0.56, 0.56, ry, 0.18);
      if (SAI) SAI.kage(kL, u, v, 0.56, 0.56, ry, 0.18);
    }
    kL.toki(AKARUI);
    if (!SUGO) [[8.1, 4.45, IRO.arashi_navy, 0.3], [9.75, 4.95, IRO.koharu_pink, 0.5], [9.9, 3.8, IRO.haha_cream, -0.15]].forEach(function (q) { zabuton(q[0], q[1], q[2], q[3]); });
    kL.toki(YORU);
    if (!SUGO) [[8.42, 5.06, IRO.arashi_navy, 0.06], [8.92, 5.1, IRO.haha_cream, -0.03], [9.42, 5.04, IRO.koharu_pink, 0.08]].forEach(function (q) { zabuton(q[0], q[1], q[2], q[3]); });
    kL.toki();
    [[-0.62, -0.14], [0.62, -0.14], [-0.62, 0.14], [0.62, 0.14]].forEach(function (q) { kL.tsutsu(8.8 + q[0], 0, 6.0 + q[1], 0.022, 0.07, { c: '#8a6a4a', r2: 0.018, n: 8 }); });
    kL.box(8.8, 0.07, 6.01, 1.36, 0.32, 0.38, { t: 'ki_naka', c: '#eadccb', sita: 0.15 });
    kL.box(8.8, 0.39, 6.0, 1.44, 0.035, 0.42, { t: 'ki_naka', c: '#f2e6d6', sita: 0.05, kado: 0.015 });
    [-1, 1].forEach(function (sg) {
      kL.box(8.8 + sg * 0.46, 0.1, 5.815, 0.42, 0.26, 0.012, { t: 'ki_naka', c: '#f4e8d8', sita: 0.08, kado: 0.004 });
      kL.box(8.8 + sg * 0.46, 0.27, 5.806, 0.16, 0.018, 0.012, { c: '#b89a74', kado: 0.004 });
    });
    kL.box(8.8, 0.1, 5.83, 0.46, 0.26, 0.01, { c: '#6b5240', sita: 0, kado: 0 });
    kL.box(8.68, 0.1, 5.86, 0.2, 0.05, 0.16, { c: '#f2f2ee', sita: 0.1 });
    kL.box(8.96, 0.1, 5.88, 0.13, 0.14, 0.14, { c: '#5aa0d8', sita: 0.1, ry: 0.05 }); kL.box(8.96, 0.24, 5.88, 0.13, 0.03, 0.14, { c: '#f6a3b8', sita: 0.1, ry: -0.04 });
    function terebi(ph) {
      var c = Math.cos(ph), sn = Math.sin(ph), px = 8.7, pz = 5.82;
      function at(dz) { return [px + dz * sn, pz + dz * c]; }
      var q;
      q = at(0.09); kL.box(q[0], 0.425, q[1], 0.32, 0.015, 0.2, { c: '#33373c', kado: 0.006, ry: ph });
      q = at(0.11); kL.box(q[0], 0.44, q[1], 0.07, 0.1, 0.04, { c: '#33373c', ry: ph });
      q = at(0.125); kL.box(q[0], 0.52, q[1], 0.86, 0.5, 0.035, { c: '#6a7078', sita: 0, kado: 0.01, ry: ph });
      q = at(0.16); kL.box(q[0], 0.58, q[1], 0.6, 0.32, 0.04, { c: '#a8aeb4', sita: 0.1, ry: ph });
    }
    kL.kawari('!tv_naname'); terebi(-0.34);
    kL.kawari('tv_naname'); terebi(-0.75); kL.kawari();
    kage(kL, 8.8, 6.0, 1.55, 0.52);
    kL.box(9.95, 0, 6.03, 0.7, 1.1, 0.33, { t: 'ki_akarui', c: '#ffffff', sita: 0.2 });
    kL.box(9.95, 0.36, 5.86, 0.66, 0.02, 0.02, { c: '#c8a878' }); kL.box(9.95, 0.73, 5.86, 0.66, 0.02, 0.02, { c: '#c8a878' });
    kL.men(9.95, 0.2, 5.87, 0.62, 0.3, { muki: 'k', t: 'ehon' });
    kL.box(9.8, 0.38, 5.99, 0.26, 0.14, 0.02, { t: { k: 'shashin', s: 'ki_akarui' }, fit: 'k', ry: -0.1 });
    kL.box(10.1, 0.39, 5.95, 0.2, 0.08, 0.09, { c: '#e0613a', sita: 0.1 }); kL.box(10.02, 0.39, 5.95, 0.08, 0.1, 0.09, { c: '#f0f0ec', sita: 0.1 });
    kL.men(9.95, 1.4, 6.205, 0.4, 0.3, { muki: 'k', t: 'shoujou' });
    kL.box(9.85, 1.1, 6.0, 0.16, 0.12, 0.03, { t: { k: 'shashin', s: 'ki_akarui' }, fit: 'k', ry: 0.2 });
    kage(kL, 9.95, 6.03, 0.8, 0.45);
    kL.tsutsu(10.3, 0, 5.85, 0.16, 0.32, { c: '#c87a50', r2: 0.19, n: 12 });
    for (var pl = 0; pl < 5; pl++) kL.men(10.3 + yure(0.08), 0.62 + pl * 0.09, 5.85 + yure(0.08), 0.55, 0.55, { muki: 'f', ry: pl * 0.7, t: 'happa' });
    kL.kage(10.3, 5.85, 0.5, 0.5, 0, 0.25); if (SAI) SAI.kage(kL, 10.3, 5.85, 0.5, 0.5, 0, 0.25);
    kL.kawari('yuka_omocha');
    kL.tsutsu(7.95, 0, 5.75, 0.22, 0.25, { c: '#d8b88a', r2: 0.24, n: 12, tt: 'omocha', ct: '#ffffff' });
    kL.tama(7.9, 0.27, 5.72, 0.07, 0.07, 0.07, { c: '#e05050' });
    kL.kage(7.95, 5.75, 0.55, 0.55, 0, 0.22); if (SAI) SAI.kage(kL, 7.95, 5.75, 0.55, 0.55, 0, 0.22);
    kL.kawari();
    kL.tsutsu(9.0, CH - 0.035, 4.5, 0.1, 0.035, { c: '#e8e2d6', n: 12 });
    kL.tsutsu(9.0, CH - 0.115, 4.5, 0.34, 0.085, { c: '#ebe7de', r2: 0.32, n: 24, sita0: true, sita: 0.1 });
    kL.tsutsu(9.0, CH - 0.121, 4.5, 0.27, 0.012, { c: '#fff8ea', n: 24, e: sw('ima'), sita0: true, sita: 0 });
    kL.box(10.55, 2.06, 4.5, 0.05, 0.04, 3.4, { c: '#e9e4da', sita: 0 });
    curtain(kL, 'v', 10.48, 2.92, 3.5, 2.05, 2.0, 7, { t: 'curtain_mizu', jm: AKARUI });
    curtain(kL, 'v', 10.48, 5.6, 6.12, 2.05, 2.0, 7, { t: 'curtain_mizu', jm: AKARUI });
    curtain(kL, 'v', 10.54, 3.5, 4.3, 2.05, 1.98, 9, { t: 'lace', mat: 'tr', a: 1, jm: AKARUI });
    curtain(kL, 'v', 10.48, 2.92, 4.55, 2.05, 2.0, 16, { t: 'curtain_mizu', jm: YORU });
    curtain(kL, 'v', 10.46, 4.45, 6.12, 2.05, 2.0, 16, { t: 'curtain_mizu', jm: YORU });
    kL.men(10.6, 1.05, 4.52, 3.1, 1.95, { muki: 'r', t: 'hikari', c: '#d89858', mat: 'add', e: sw('pendant'), jm: YORU });
    kL.kawari('tablet_ima');
    var tbu = SUGO ? lu - 0.04 : lu - 0.2, tbv = SUGO ? lvv - 0.18 : lvv;
    kL.box(tbu, 0.355, tbv - 0.05, 0.24, 0.17, 0.012, { t: { f: 'tablet', s: 'kuro_gamen' }, fit: 'f', c: '#ffffff', rx: -0.35, ry: SUGO ? Math.PI - 0.52 : Math.PI, e: 0, kado: 0.004 });
    kL.men(SUGO ? tbu - 0.0075 : tbu, 0.435, SUGO ? tbv - 0.037 : tbv - 0.064 + 0.029, 0.2, 0.13, { muki: 'k', rx: -0.35, ry: SUGO ? -0.52 : 0, t: 'tablet', e: sw('tablet') });
    kL.box(SUGO ? tbu - 0.035 : tbu, 0.355, SUGO ? tbv + 0.011 : tbv + 0.02, 0.1, 0.04, 0.05, { c: '#9aa3a8', kado: 0.006, ry: SUGO ? -0.52 : 0 });
    kL.kawari();
    kL.toki(AKARUI);
    if (!SUGO) kL.men(lu + 0.2, 0.358, lvv + 0.05, 0.3, 0.2, { muki: 'u', rz: Math.PI - 0.1, t: 'nande' });
    kL.toki(YORU);
    if (!SUGO) kL.men(lu - 0.4, 0.358, lvv + 0.08, 0.3, 0.2, { muki: 'u', rz: Math.PI - 0.1, t: 'nande' });
    kL.toki();
    kL.kawari('hako');
    [['hako_tabemono', 8.2, 5.3, 0.1], ['hako_kurashi', 8.78, 5.42, -0.08], ['hako_sonota', 9.36, 5.32, 0.15]].forEach(function (q) {
      kL.box(q[1], 0.006, q[2], 0.4, 0.22, 0.3, { t: { s: q[0], tb: 'dan' }, fit: 'fkrl', ry: q[3], c: '#ffffff', sita: 0.15, nashi: 't' });
      kL.box(q[1], 0.03, q[2], 0.37, 0.012, 0.27, { c: '#b8946a', ry: q[3], sita: 0 });
      for (var r2 = 0; r2 < 6; r2++) kL.men(q[1] + yure(0.11), 0.05 + r2 * 0.012, q[2] + yure(0.07), 0.07, 0.13, { muki: 'u', rz: R() * 3, t: 'reshiito' });
      kL.kage(q[1], q[2], 0.52, 0.44, q[3], 0.22);
    });
    kL.kawari();
    kL.toki(YORU);
    kL.kawari('sumaho_ima');
    kL.box(lu + 0.02, 0.3556, lvv + 0.08, 0.081, 0.003, 0.156, { c: '#7fb4cc', e: sw('sumaho'), kado: 0.0012 });
    kL.box(lu + 0.02, 0.3584, lvv + 0.08, 0.075, 0.008, 0.15, { c: '#2c3037', kado: 0.003 });
    kL.kawari();
    kL.tsutsu(SUGO ? lu - 0.14 : lu - 0.3, 0.355, lvv + (SUGO ? -0.05 : 0.12), 0.04, 0.09, { c: '#f7f6f2', n: 10, ct: '#c9a070' });
    kL.toki();
    if (SAI) SAI.ldk(kL, SUGO ? [lu, lvv] : null);
    heya(kS, 3.65, 0.09, 5.15, 2.65, { yuka: 'cf', ana: { s: [[4.45, 5.15, 0, DOOR_H]], e: [[0.9, 1.6, 0, DOOR_H]] } });
    kS.box(4.8, 0, 0.45, 0.66, 0.05, 0.66, { c: '#f4f4f2', sita: 0 });
    kS.box(4.8, 0.06, 0.45, 0.6, 0.85, 0.6, { t: { f: 'sentakuki', s: 'shiro' }, fit: 'f', c: '#ffffff', fc: { t: '#ececea' }, sita: 0.08 });
    kS.box(4.8, 0.91, 0.42, 0.5, 0.22, 0.4, { c: '#f8f6f0', sita: 0.1, ry: 0.1 });
    kS.box(4.7, 1.13, 0.4, 0.1, 0.18, 0.08, { c: '#8fd0ec' }); kS.box(4.88, 1.13, 0.44, 0.08, 0.14, 0.06, { c: '#f6a3b8' });
    kS.box(4.8, 1.6, 0.25, 0.7, 0.03, 0.3, { c: '#ffffff', sita: 0 });
    kS.box(4.65, 1.63, 0.25, 0.22, 0.12, 0.25, { c: '#f2ede2' }); kS.box(4.95, 1.63, 0.27, 0.2, 0.16, 0.24, { c: '#cfe0e4' });
    kS.box(3.92, 0, 1.55, 0.5, 0.8, 0.72, { c: '#f6f4ef', sita: 0.1 });
    kS.box(3.69, 1.0, 1.55, 0.04, 0.7, 0.64, { c: '#e3eef2', sita: 0 });
    kS.box(4.35, 1.85, 1.6, 0.5, 0.06, 0.04, { c: '#e8e8e2' }); kS.box(4.35, 1.5, 1.6, 0.36, 0.34, 0.03, { t: 'f_towel', c: IRO.arashi_mizu, mat: 'op' });
    kS.box(5.15, 0.005, 1.25, 0.035, DOOR_H - 0.01, 0.69, { c: '#e7e4dc', sita: 0.04 });
    kS.tsutsu(4.4, CH - 0.04, 1.3, 0.1, 0.04, { c: '#fff8ea', e: sw('senmen'), n: 12 });
    heya(kW, 7.95, 0.09, 10.61, 2.65, { yuka: 'tatami', ana: { s: [[8.6, 10.4, 0, 1.8]], e: [[0.4, 2.3, 0, 2.0]] }, habaki: '#c9a87c' });
    kW.box(7.97, 0, 1.37, 0.03, 1.8, 2.5, { t: { r: 'fusuma', s: 'shiro' }, fit: 'r', c: '#ffffff', sita: 0 });
    kW.box(7.97, 1.8, 1.37, 0.06, 0.05, 2.56, { t: 'ki_naka', sita: 0 });
    [[0, '#e9e1d2'], [0.12, '#c9d6e4'], [0.24, '#e9e1d2'], [0.36, IRO.haha_pink]].forEach(function (q) { kW.box(8.55 + yure(0.02), q[0], 0.55, 1.0, 0.12, 0.7, { c: q[1], t: 'nuno', sita: 0.12, ry: yure(0.03) }); });
    kW.kage(8.55, 0.55, 1.2, 0.9, 0, 0.25);
    mado(kW, 'v', 10.7, 0.4, 2.3, 0, 2.0, { oku: 1 });
    kW.box(10.55, 0.02, 1.35, 0.03, 1.96, 0.96, { t: { l: 'shouji', r: 'shouji', s: 'ki_akarui' }, fit: 'lr', mat: 'tr', c: '#ffffff' });
    kW.box(10.51, 0.02, 0.88, 0.03, 1.96, 0.96, { t: { l: 'shouji', r: 'shouji', s: 'ki_akarui' }, fit: 'lr', mat: 'tr', c: '#ffffff', jm: YORU });
    kW.box(10.51, 0.02, 1.82, 0.03, 1.96, 0.96, { t: { l: 'shouji', r: 'shouji', s: 'ki_akarui' }, fit: 'lr', mat: 'tr', c: '#ffffff', jm: YORU });
    kW.tsutsu(9.3, CH - 0.08, 1.35, 0.25, 0.08, { c: '#f6eedc', n: 16, e: sw('washitsu') });
    kL.kawari('!to_aku');
    kL.box(9.05, 0.005, 2.68, 0.9, 1.79, 0.03, { t: { f: 'fusuma', k: 'fusuma', s: 'ki_naka' }, fit: 'fk', sita: 0.03 });
    kL.box(9.75, 0.005, 2.72, 0.9, 1.79, 0.03, { t: { f: 'fusuma', k: 'fusuma', s: 'ki_naka' }, fit: 'fk', sita: 0.03 });
    kL.kawari('to_aku');
    kL.box(9.9, 0.005, 2.68, 0.9, 1.79, 0.03, { t: { f: 'fusuma', k: 'fusuma', s: 'ki_naka' }, fit: 'fk', sita: 0.03 });
    kL.box(9.95, 0.005, 2.72, 0.9, 1.79, 0.03, { t: { f: 'fusuma', k: 'fusuma', s: 'ki_naka' }, fit: 'fk', sita: 0.03 });
    kL.kawari();
    heya(kK, 0.09, 3.85, 3.65, 6.21, { yuka: 'yuka2', ana: { w: [[4.2, 5.9, 0.85, 1.95]], e: [[3.95, 4.70, 0, DOOR_H]] } });
    var dk = (180 - KODOMO_DOOR_DO) * Math.PI / 180;
    kK.kawari('!to_aku');
    tobira(kK, 3.655, 3.96, Math.PI / 2 + KODOMO_DOOR_DO * Math.PI / 180, 0.74, DOOR_H, 'heya_door');
    kK.kawari('to_aku');
    tobira(kK, 3.655, 3.96, Math.PI / 2 + 88 * Math.PI / 180, 0.74, DOOR_H, 'heya_door');
    kK.kawari();
    waku(kK, 'v', 3.7, 3.95, 4.70, 0, DOOR_H, 0.14);
    mado(kK, 'v', 0.0, 4.2, 5.9, 0.85, 1.95, { oku: -1, koushi: true, amido: true });
    kK.box(0.17, 0.83, 5.05, 0.16, 0.025, 1.8, { c: '#f2ede2', sita: 0 });
    kK.box(0.16, 2.12, 5.05, 0.05, 0.04, 2.1, { c: '#e9e4da', sita: 0 });
    curtain(kK, 'v', 0.2, 3.98, 4.38, 2.1, 1.35, 5, { t: 'curtain_hoshi', muki: 1, jm: J.hiru | J.yuugata });
    curtain(kK, 'v', 0.2, 5.72, 6.12, 2.1, 1.35, 5, { t: 'curtain_hoshi', muki: 1, jm: J.hiru | J.yuugata });
    curtain(kK, 'v', 0.2, 3.98, 5.1, 2.1, 1.35, 12, { t: 'curtain_hoshi', muki: 1, jm: YORU });
    curtain(kK, 'v', 0.22, 5.0, 6.12, 2.1, 1.35, 12, { t: 'curtain_hoshi', muki: 1, jm: YORU });
    kK.men(0.1, 1.4, 5.05, 1.6, 1.05, { muki: 'l', t: 'hikari', c: '#d89850', mat: 'add', e: sw('desk'), jm: YORU });
    curtain(kK, 'v', 0.2, 3.98, 4.98, 2.1, 1.35, 10, { t: 'curtain_hoshi', muki: 1, jm: J.asa });
    curtain(kK, 'v', 0.2, 5.1, 6.12, 2.1, 1.35, 10, { t: 'curtain_hoshi', muki: 1, jm: J.asa });
    var du0 = 0.42, dv0 = 4.9;
    kK.box(du0, 0.69, dv0, 0.6, 0.03, 1.0, { t: 'ki_akarui', sita: 0.2 });
    kK.box(du0 - 0.27, 0, dv0 - 0.47, 0.04, 0.69, 0.04, { t: 'ki_akarui' }); kK.box(du0 + 0.27, 0, dv0 - 0.47, 0.04, 0.69, 0.04, { t: 'ki_akarui' });
    kK.box(du0 - 0.27, 0, dv0 + 0.47, 0.04, 0.69, 0.04, { t: 'ki_akarui' }); kK.box(du0 + 0.27, 0, dv0 + 0.47, 0.04, 0.69, 0.04, { t: 'ki_akarui' });
    kK.box(du0, 0.55, dv0 + 0.25, 0.56, 0.12, 0.42, { t: { r: 'kabinet', s: 'ki_akarui' }, ts: [0.42, 0.42], c: '#ffffff', sita: 0.05 });
    kage(kK, du0, dv0, 0.7, 1.1, 0.22);
    var iu = 1.05, iv = 4.55, ir = 0.5;
    kK.tsutsu(iu, 0.05, iv, 0.025, 0.36, { c: '#9aa3a8', n: 8 });
    for (var ca = 0; ca < 5; ca++) { var aa = ca / 5 * Math.PI * 2; kK.box(iu + Math.cos(aa) * 0.13, 0.03, iv + Math.sin(aa) * 0.13, 0.26, 0.03, 0.04, { c: '#5a6068', ry: -aa }); kK.tama(iu + Math.cos(aa) * 0.25, 0.025, iv + Math.sin(aa) * 0.25, 0.025, 0.025, 0.025, { c: '#2a2e33', n: 6 }); }
    kK.box(iu, 0.41, iv, 0.42, 0.06, 0.4, { c: IRO.arashi_navy, ry: ir, sita: 0.3 });
    kK.box(iu + Math.cos(ir) * 0.19, 0.47, iv - Math.sin(ir) * 0.19, 0.03, 0.22, 0.03, { c: '#9aa3a8', ry: ir });
    kK.box(iu + Math.cos(ir) * 0.2, 0.62, iv - Math.sin(ir) * 0.2, 0.05, 0.26, 0.38, { c: IRO.arashi_navy, ry: ir, sita: 0.15 });
    kK.kage(iu, iv, 0.6, 0.6, 0, 0.2);
    kK.kawari('tablet_tsukue');
    kK.box(du0 - 0.12, 0.72, dv0 - 0.2, 0.06, 0.02, 0.12, { c: '#9aa3a8' });
    kK.box(du0 - 0.1, 0.735, dv0 - 0.2, 0.24, 0.17, 0.012, { t: { k: 'tablet', s: 'kuro_gamen' }, fit: 'k', c: '#ffffff', rx: 0.25, e: sw('tablet'), kado: 0.003 });
    kK.kawari();
    kK.men(du0 + 0.08, 0.721, dv0 + 0.0, 0.3, 0.21, { muki: 'u', rz: -Math.PI / 2 - 0.08, t: 'nande' });
    kK.box(du0 + 0.16, 0.722, dv0 - 0.05, 0.13, 0.008, 0.008, { c: '#3a7a3a', ry: 0.7 });
    kK.tsutsu(du0 - 0.12, 0.72, dv0 + 0.25, 0.04, 0.1, { c: '#8fd0ec', n: 10 });
    for (var pe = 0; pe < 5; pe++) kK.box(du0 - 0.12 + yure(0.02), 0.78, dv0 + 0.25 + yure(0.02), 0.008, 0.12, 0.008, { c: ['#e05050', '#3a7a3a', '#2f4a7a', '#f2c84b', '#8a5e3e'][pe], rz: yure(0.2), rx: yure(0.2) });
    kK.box(du0 + 0.12, 0.72, dv0 + 0.3, 0.08, 0.012, 0.1, { t: { t: 'dentaku', s: 'shiro' }, fit: 't', c: '#ffffff', fc: { f: '#4a5560', k: '#4a5560', r: '#4a5560', l: '#4a5560' }, ry: 0.3 });
    kK.box(du0 + 0.2, 0.72, dv0 + 0.15, 0.04, 0.018, 0.02, { c: '#ffffff', ry: 0.5 });
    kK.box(du0 - 0.12, 0.72, dv0 + 0.43, 0.22, 0.2, 0.26, { t: { r: 'hon2', s: 'ki_akarui', tb: 'ki_akarui' }, fit: 'r', c: '#ffffff', sita: 0.1 });
    kK.box(du0 - 0.2, 0.72, dv0 - 0.4, 0.12, 0.02, 0.12, { c: '#f4f2ec' });
    kK.tsutsu(du0 - 0.2, 0.74, dv0 - 0.4, 0.012, 0.36, { c: '#f4f2ec', n: 6, rz: 0.15 });
    kK.box(du0 - 0.06, 1.08, dv0 - 0.4, 0.26, 0.03, 0.08, { c: '#f4f2ec', rz: -0.25 });
    kK.box(du0 - 0.03, 1.06, dv0 - 0.4, 0.2, 0.012, 0.05, { c: '#fff4dc', e: sw('desk'), rz: -0.25 });
    var bu = 2.3, bv = 5.78, bl = 2.02, bw = 0.98, KI = 'ki_akarui';
    var vf = bv - bw / 2 + 0.035, vb = bv + bw / 2 - 0.035;
    [[-1, vf], [1, vf], [-1, vb], [1, vb]].forEach(function (q) {
      var pu = bu + q[0] * (bl / 2 - 0.035);
      kK.box(pu, 0, q[1], 0.065, 1.6, 0.065, { t: KI, sita: 0.2, kado: 0.02 });
      kK.tama(pu, 1.62, q[1], 0.042, 0.03, 0.042, { c: '#e2c39a', n: 10 });
    });
    function dan(y0, futonT, futonKake, makuraC, migi) {
      kK.box(bu, y0, vf, bl - 0.07, 0.11, 0.03, { t: KI, sita: 0.15, kado: 0.012 });
      kK.box(bu, y0, vb, bl - 0.07, 0.11, 0.03, { t: KI, sita: 0.15, kado: 0.012 });
      kK.box(bu, y0 + 0.04, bv, bl - 0.12, 0.03, bw - 0.12, { c: '#d8bb92', t: KI, sita: 0.1, kado: 0 });
      kK.box(bu, y0 + 0.07, bv, bl - 0.12, 0.12, bw - 0.12, { c: '#fbfaf6', t: 'nuno', sita: 0.12, kado: 0.045 });
      kK.box(bu + 0.22, y0 + 0.16, bv + 0.03, bl - 0.6, 0.07, bw - 0.1, { t: futonT, c: '#ffffff', sita: 0.12, ry: migi * 0.02, kado: 0.03 });
      kK.box(bu - 0.42, y0 + 0.175, bv + 0.03, 0.2, 0.06, bw - 0.08, { c: futonKake, t: 'nuno', sita: 0.12, ry: migi * 0.02, kado: 0.028 });
      kK.tama(bu - 0.75, y0 + 0.25, bv + 0.05 + migi * 0.02, 0.19, 0.055, 0.24, { t: 'makura', c: makuraC, ry: migi * 0.08, n: 14 });
    }
    dan(0.2, 'futon_koharu', '#fbe3ea', '#ffffff', 1);
    dan(1.08, 'futon_arashi', '#dfe7f2', '#ffffff', -1);
    [-1, 1].forEach(function (sg) {
      var pu = bu + sg * (bl / 2 - 0.035);
      kK.box(pu, 0.36, bv, 0.03, 0.05, bw - 0.08, { t: KI, kado: 0.012 }); kK.box(pu, 0.62, bv, 0.03, 0.05, bw - 0.08, { t: KI, kado: 0.012 });
      for (var sl = -1; sl <= 1; sl++) kK.box(pu, 0.41, bv + sl * 0.24, 0.025, 0.21, 0.07, { t: KI, kado: 0.008 });
      kK.box(pu, 1.3, bv, 0.03, 0.05, bw - 0.08, { t: KI, kado: 0.012 }); kK.box(pu, 1.5, bv, 0.03, 0.05, bw - 0.08, { t: KI, kado: 0.012 });
      for (var sl2 = -1; sl2 <= 1; sl2++) kK.box(pu, 1.35, bv + sl2 * 0.24, 0.025, 0.15, 0.06, { t: KI, kado: 0.008 });
    });
    var hu0 = bu + bl / 2 - 0.3, sakuL = bu - bl / 2 + 0.035, sakuR = hu0 - 0.2;
    kK.box((sakuL + sakuR) / 2, 1.48, vf, sakuR - sakuL, 0.05, 0.035, { t: KI, kado: 0.014 });
    for (var ss = sakuL + 0.28; ss < sakuR - 0.05; ss += 0.28) kK.box(ss, 1.19, vf, 0.03, 0.29, 0.03, { t: KI, kado: 0.01 });
    kK.box(bu, 1.48, vb, bl - 0.07, 0.05, 0.035, { t: KI, kado: 0.014 });
    kK.box(sakuR, 1.19, vf, 0.04, 0.34, 0.035, { t: KI, kado: 0.012 });
    kK.box(hu0 - 0.17, 0, vf - 0.06, 0.04, 1.58, 0.045, { t: KI, rx: -0.035, kado: 0.012 }); kK.box(hu0 + 0.17, 0, vf - 0.06, 0.04, 1.58, 0.045, { t: KI, rx: -0.035, kado: 0.012 });
    for (var st = 1; st <= 4; st++) kK.tsutsu(hu0 + 0.17, st * 0.3, vf - 0.06 + st * 0.3 * 0.035, 0.017, 0.34, { t: KI, c: '#ffffff', rz: Math.PI / 2, n: 8 });
    [-0.45, 0.45].forEach(function (du) {
      kK.box(bu + du, 0.02, bv - 0.08, 0.86, 0.16, 0.7, { t: { f: KI, s: KI }, c: '#f2e2c6', sita: 0.2, kado: 0.01 });
      kK.box(bu + du, 0.08, bv - 0.43, 0.18, 0.03, 0.02, { c: '#c49a6a', kado: 0.006 });
    });
    kage(kK, bu, bv, bl + 0.15, bw + 0.15, 0.25);
    function kuma(u, y, v, c, cm, ry) {
      kK.tama(u, y + 0.08, v, 0.085, 0.09, 0.075, { c: c, n: 12, ry: ry });
      kK.tama(u, y + 0.21, v, 0.068, 0.062, 0.062, { c: c, n: 12, ry: ry });
      var dx = Math.cos(ry), dz = -Math.sin(ry);
      [-1, 1].forEach(function (sg) {
        kK.tama(u + dx * sg * 0.05, y + 0.265, v + dz * sg * 0.05, 0.026, 0.026, 0.016, { c: c, n: 8, ry: ry });
        kK.tama(u + dx * sg * 0.075, y + 0.1, v + dz * sg * 0.075 - 0.02, 0.028, 0.045, 0.028, { c: c, n: 8, ry: ry, rz: sg * 0.5 });
        kK.tama(u + dx * sg * 0.045, y + 0.025, v + dz * sg * 0.045 - 0.06, 0.03, 0.026, 0.045, { c: c, n: 8, ry: ry });
      });
      kK.tama(u - Math.sin(ry) * 0.0, y + 0.195, v - 0.055, 0.03, 0.022, 0.018, { c: cm, n: 8 });
      kK.tama(u, y + 0.205, v - 0.071, 0.009, 0.007, 0.005, { c: '#c97a7a', n: 6 });
    }
    kuma(bu - 0.52, 0.37, bv + 0.22, '#d9a77a', '#f2dcc0', 0.2);
    kK.tama(bu - 0.22, 0.45, bv + 0.28, 0.07, 0.075, 0.065, { c: '#fbfaf6', n: 12 });
    kK.tama(bu - 0.22, 0.56, bv + 0.28, 0.058, 0.054, 0.054, { c: '#fbfaf6', n: 12 });
    [-1, 1].forEach(function (sg) { kK.tama(bu - 0.22 + sg * 0.025, 0.65, bv + 0.29, 0.018, 0.06, 0.012, { c: '#fbfaf6', n: 8, rz: -sg * 0.18 }); kK.tama(bu - 0.22 + sg * 0.025, 0.65, bv + 0.279, 0.01, 0.045, 0.004, { c: '#f8c8d4', n: 6, rz: -sg * 0.18 }); });
    kK.tama(bu - 0.22, 0.545, bv + 0.23, 0.025, 0.018, 0.015, { c: '#f8e4ea', n: 8 });
    kK.tama(bu + 0.22, 0.45, bv + 0.3, 0.085, 0.07, 0.08, { c: IRO.arashi_mizu, n: 14 });
    kK.tama(bu + 0.22, 0.43, bv + 0.235, 0.05, 0.04, 0.02, { c: '#f4fbff', n: 10 });
    [-1, 1].forEach(function (sg) { kK.tama(bu + 0.22 + sg * 0.045, 0.52, bv + 0.3, 0.022, 0.03, 0.02, { c: IRO.arashi_mizu, n: 8, rz: -sg * 0.4 }); });
    kK.box(bu + 0.72, 1.33, bv + 0.25, 0.2, 0.035, 0.26, { c: '#3d8ac0', ry: 0.3, kado: 0.006 });
    kK.box(2.1, 0, 4.12, 1.6, CH, 0.55, { t: { f: 'heya_door', s: 'kabegami', tb: 'kabegami' }, ts: [0.8, CH], c: '#ffffff', nashi: 'k', sita: 0.05 });
    kK.box(2.1, 0, 4.4, 0.02, 2.0, 0.02, { c: '#c9b08c' });
    kK.box(0.75, 1.35, 3.88, 0.9, 0.05, 0.03, { t: 'ki_akarui' });
    kK.box(0.45, 0.95, 3.98, 0.32, 0.38, 0.2, { t: { f: 'randoseru', s: 'shiro' }, fit: 'f', c: '#ffffff', fc: { r: IRO.arashi_navy, l: IRO.arashi_navy, t: IRO.arashi_navy, b: IRO.arashi_navy }, sita: 0.1, ry: 0.05 });
    kK.men(0.86, 1.24, 3.9, 0.22, 0.22, { muki: 'f', t: 'f_boushi', c: IRO.koharu_kiiro, ry: 0.1 });
    kK.men(1.12, 1.05, 3.895, 0.24, 0.5, { muki: 'f', t: 'f_towel', c: IRO.koharu_pink });
    kK.men(0.6, 1.75, 3.858, 0.42, 0.37, { muki: 'f', t: 'jikanwari' });
    kK.men(3.645, 1.55, 5.45, 0.6, 0.38, { muki: 'l', t: 'sekaichizu' });
    kK.men(0.65, 1.15, 6.205, 0.4, 0.3, { muki: 'k', t: 'koharu_e', ry: yure(0.04) });
    kK.box(0.65, 0, 5.85, 1.0, 0.42, 0.6, { t: 'ki_akarui', c: '#f2e6d0', sita: 0.2, nashi: 't' });
    kK.men(0.65, 0.36, 5.85, 0.94, 0.54, { muki: 'u', t: 'omocha' });
    kK.tama(0.4, 0.45, 5.75, 0.1, 0.1, 0.1, { c: '#e05050' }); kK.box(0.85, 0.4, 5.9, 0.16, 0.16, 0.16, { c: '#5aa0e0', ry: 0.4 });
    kage(kK, 0.65, 5.85, 1.1, 0.7);
    kK.men(1.95, 0.006, 4.85, 1.3, 1.3, { muki: 'u', t: 'rug_maru' });
    kK.box(2.15, 2.03, 3.97, 0.78, 0.28, 0.22, { t: { f: 'eakon', s: 'shiro' }, fit: 'f', c: '#ffffff', sita: -0.04 });
    kK.tsutsu(1.85, CH - 0.08, 5.0, 0.28, 0.07, { c: '#fbf8f0', r2: 0.26, n: 18, e: sw('kodomo') });
    kK.tsutsu(1.85, CH - 0.095, 5.0, 0.05, 0.02, { c: '#ffb060', n: 8, e: sw('joyato') });
    for (var hs = 0; hs < 9; hs++) kK.men(0.7 + R() * 2.6, CH - 0.004, 4.1 + R() * 1.9, 0.09, 0.09, { muki: 'd', rz: R() * 3, t: 'hoshi', c: '#fff8d0', e: (hs % 3 === 0) ? sw('joyato') : 0 });
    heya(kR, 1.2, 2.75, 3.65, 3.75, { ana: { n: [[1.6, 2.35, 0, DOOR_H], [2.75, 3.45, 0, DOOR_H]], e: [[2.85, 3.65, 0, DOOR_H]] }, nashi: 'w' });
    heya(kR, 0.09, 2.4, 1.2, 3.75, { yuka: 'tile_genkan', y: -0.15, ana: { w: [[2.85, 3.7, -0.15, DOOR_H]] }, nashi: 'e', ch: CH });
    kR.box(1.2, -0.15, 3.25, 0.06, 0.15, 1.0, { c: '#c9a87c', t: 'ki_naka', sita: 0 });
    tobira(kR, 1.6, 2.72, 0, 0.74, DOOR_H, 'heya_door'); tobira(kR, 2.75, 2.72, 0, 0.7, DOOR_H, 'heya_door');
    waku(kR, 'u', 2.7, 1.6, 2.34, 0, DOOR_H, 0.14); waku(kR, 'u', 2.7, 2.75, 3.45, 0, DOOR_H, 0.14);
    kR.kawari('!to_aku');
    kR.box(0.1, -0.15, 3.27, 0.05, DOOR_H + 0.15, 0.85, { t: { r: 'door_genkan', s: 'shiro' }, fit: 'r', c: '#ffffff', sita: 0 });
    kR.box(0.14, 0.85, 3.6, 0.04, 0.06, 0.12, { c: '#7d858d' });
    kR.kawari();
    kR.box(0.64, -0.15, 2.57, 1.08, 1.05, 0.33, { t: { f: 'kabinet', s: 'ki_akarui', tb: 'ki_akarui' }, ts: [0.54, 1.05], c: '#ffffff', sita: 0.1 });
    kR.box(0.64, 0.9, 2.56, 1.1, 0.03, 0.35, { t: 'ki_naka' });
    kR.tsutsu(0.35, 0.93, 2.55, 0.05, 0.1, { c: '#f2f0ea', n: 10 }); kR.tama(0.35, 1.08, 2.55, 0.08, 0.06, 0.08, { c: '#f6a3b8', n: 8 });
    kR.box(0.8, 0.93, 2.6, 0.16, 0.02, 0.1, { c: '#d9b07a', ry: 0.2 });
    kR.box(0.64, 1.2, 2.41, 0.5, 0.7, 0.02, { c: '#dfe9ee', sita: 0 });
    kR.tsutsu(0.95, -0.15, 3.6, 0.1, 0.4, { c: '#9aa3a8', n: 10, nashiUe: true });
    kR.box(0.93, 0.1, 3.6, 0.02, 0.5, 0.02, { c: '#5aa0d8', rz: 0.1 }); kR.box(0.98, 0.1, 3.58, 0.02, 0.48, 0.02, { c: '#f6a3b8', rz: -0.12 });
    [[0.55, 3.05, '#f4f4f0', 0.2], [0.62, 3.16, '#f4f4f0', 0.25], [0.8, 3.3, '#f6a3b8', -0.3], [0.86, 3.38, '#f6a3b8', -0.2], [0.42, 3.42, '#c8a080', 0.1]].forEach(function (q) { kR.box(q[0], -0.15, q[1], 0.24, 0.07, 0.09, { c: q[2], ry: q[3] + Math.PI / 2, sita: 0.2 }); });
    kR.box(0.6, 1.3, 3.73, 0.06, 0.03, 0.04, { c: '#9aa3a8' });
    kR.men(0.6, 1.05, 3.72, 0.32, 0.45, { muki: 'k', t: 'f_towel', c: IRO.arashi_mizu });
    kR.box(0.6, 0.98, 3.7, 0.14, 0.05, 0.03, { c: '#2a2a30' });
    kR.men(2.0, 1.4, 3.74, 0.4, 0.3, { muki: 'k', t: 'koharu_e' });
    kR.men(2.9, 1.45, 3.74, 0.26, 0.35, { muki: 'k', t: 'papa_kami' });
    kR.tsutsu(2.4, CH - 0.03, 3.25, 0.07, 0.03, { c: '#fff8ea', e: sw('rouka'), n: 10 });
    kR.tsutsu(0.6, CH - 0.03, 3.1, 0.07, 0.03, { c: '#fff8ea', e: sw('rouka'), n: 10 });
    var vy = MACHI ? 0.03 : -0.18, vt = 2.62;
    if (!MACHI) {
      kV.box(11.45, vy - 0.05, 3.15, 1.6, 0.05, 6.4, { t: { t: 'tile_veranda', s: 'shiro' }, c: '#ffffff', sita: 0 });
      kV.men(11.45, vt, 3.15, 1.7, 6.4, { muki: 'd', t: 'konkuri', c: '#efece6' });
    }
    if (!MACHI) kV.kabe(10.8, 0, 10.8, 6.3, 0.02, vt, [{ s: 0.4, w: 1.9, y0: 0, y1: 2.0 }, { s: 3.0, w: 3.0, y0: 0, y1: 2.0 }], { t: 'shiro', c: '#f2efe6', habaki: false });
    if (!MACHI) kV.box(10.8, vy, 3.15, 0.06, -vy, 6.3, { c: '#d8d3c8' });
    var tu0 = 12.12;
    if (!MACHI) {
      kV.box(tu0, vy, 3.15, 0.1, 0.34, 6.3, { c: '#f4f2ec', sita: 0.1 });
      for (var bx = 0.08; bx < 6.25; bx += 0.12) kV.box(tu0, vy + 0.34, bx, 0.03, 0.7, 0.03, { c: '#ecebe5', sita: 0.05, kado: 0 });
      kV.box(tu0, vy + 1.04, 3.15, 0.14, 0.08, 6.3, { c: '#3fa7a3', sita: 0, kado: 0.02 });
      [0.04, 6.26].forEach(function (pv) { kV.box(11.45, vy, pv, 1.36, 2.0, 0.03, { t: { f: 'hedate', k: 'hedate', s: 'shiro' }, fit: 'fk', c: '#ffffff', sita: 0.05 }); kV.box(11.45, vy + 2.0, pv, 1.4, 0.04, 0.05, { c: '#c9c5bc' }); });
    }
    kV.box(11.0, vy, 1.0, 0.3, 0.55, 0.78, { c: '#e6e6e0', sita: 0.1, kado: 0.02 });
    kV.tsutsu(11.155, vy + 0.27, 0.95, 0.2, 0.01, { c: '#9aa3a8', rz: -Math.PI / 2, n: 14 });
    kV.kage(11.0, 1.0, 0.45, 0.9, 0, 0.25, vy);
    [[11.9, 4.4], [11.9, 5.3]].forEach(function (q, i) {
      kV.box(q[0], vy, q[1], 0.25, 0.22, 0.6, { c: '#b8794e', sita: 0.2, kado: 0.02 });
      kV.box(q[0], vy + 0.2, q[1], 0.21, 0.015, 0.56, { c: '#6a4a34', sita: 0, kado: 0 });
      for (var lf = 0; lf < 3; lf++) kV.men(q[0] + yure(0.04), vy + 0.42 + lf * 0.08, q[1] + (lf - 1) * 0.18, 0.32, 0.32, { muki: 'r', ry: lf, t: 'happa' });
      if (i === 0) { kV.box(q[0], vy + 0.2, q[1] - 0.15, 0.015, 0.7, 0.015, { c: '#7a9a5a' }); kV.tama(q[0] + 0.05, vy + 0.6, q[1] - 0.1, 0.03, 0.03, 0.03, { c: '#e04040' }); }
      kV.kage(q[0], q[1], 0.35, 0.7, 0, 0.22, vy);
    });
    kV.box(11.75, vy, 0.45, 0.6, 0.8, 0.45, { c: '#cfd6d2', sita: 0.15, kado: 0.02 });
    kV.box(11.3, vy, 2.4, 0.3, 0.2, 0.25, { c: IRO.koharu_kiiro, ry: 0.3, sita: 0.2, kado: 0.03 });
    kV.men(11.45, vy + 0.004, 1.95, 0.55, 0.55, { muki: 'u', t: 'hatch' });
    var sao = vy + 1.8;
    if (!MACHI) {
    [0.75, 5.6].forEach(function (pv) { kV.box(11.55, sao, pv, 0.022, vt - sao, 0.022, { c: '#c9ced2', kado: 0 }); kV.box(11.55, sao - 0.02, pv, 0.03, 0.035, 0.03, { c: '#b4bbc0', kado: 0.006 }); });
    kV.toki(HIRU);
    kV.tsutsu(11.55, sao, 0.4, 0.016, 5.5, { c: '#d6dcdf', rx: Math.PI / 2, n: 8 });
    var fuku = function (t, v, w, h, c, ry, dy) {
      var yt = sao - 0.06 + (dy || 0), cx = 11.55, n = 4;
      kV.box(cx, yt + 0.005, v, 0.008, 0.04, 0.008, { c: '#9aa3a8', kado: 0 });
      kV.box(cx, yt - 0.035, v - w * 0.2, 0.006, 0.006, w * 0.42, { c: '#c9ccd0', rx: -0.3, kado: 0 });
      kV.box(cx, yt - 0.035, v + w * 0.2, 0.006, 0.006, w * 0.42, { c: '#c9ccd0', rx: 0.3, kado: 0 });
      var reg = A.get(t), c0 = N.rgb(c), ca = Math.cos(ry || 0), sa = Math.sin(ry || 0);
      var pt = function (f, d, y, hiro) { var vv = (f - 0.5) * w * hiro; return [cx + d * ca - vv * sa * 0.3, yt - y, v + vv * ca + d * sa]; };
      for (var i = 0; i < n; i++) {
        var f0 = i / n, f1 = (i + 1) / n, d0 = (i % 2 ? 0.022 : -0.006), d1 = (i % 2 ? -0.006 : 0.022);
        var P = [pt(f0, d0, h, 1.06), pt(f1, d1, h, 1.06), pt(f1, d1, 0, 1), pt(f0, d0, 0, 1)];
        var dk = (i % 2) ? 0.95 : 1.0, cc = [c0[0] * dk, c0[1] * dk, c0[2] * dk];
        kV.b.op.quad(P, -1, 0, 0, [[f0 * 0.996 + 0.002, 0.002], [f1 * 0.996 + 0.002, 0.002], [f1 * 0.996 + 0.002, 0.998], [f0 * 0.996 + 0.002, 0.998]], reg.rect, [cc, cc, c0, c0], 1, 0, kV.bit, kV.J());
      }
    };
    fuku('f_tshirt', 0.95, 0.5, 0.5, '#ffffff', 0.12);
    fuku('f_pants', 1.45, 0.42, 0.48, IRO.arashi_navy, -0.1);
    fuku('f_tshirt', 1.95, 0.42, 0.42, IRO.koharu_kiiro, 0.2);
    fuku('f_wanpi', 2.45, 0.48, 0.55, IRO.koharu_pink, -0.06);
    fuku('f_apron', 3.05, 0.55, 0.6, IRO.haha_pink, 0.08);
    fuku('f_tshirt', 3.6, 0.5, 0.52, IRO.haha_beige, -0.15);
    fuku('f_towel', 4.15, 0.35, 0.62, IRO.arashi_mizu, 0.05);
    fuku('f_tshirt', 4.62, 0.48, 0.48, IRO.arashi_navy, -0.1);
    var kh0 = sao - 0.35;
    kV.box(11.55, kh0, 5.15, 0.36, 0.02, 0.5, { c: '#5fa8c8', kado: 0.006 });
    kV.box(11.55, kh0 + 0.02, 5.15, 0.008, 0.33, 0.008, { c: '#9aa3a8', kado: 0 });
    [['f_kutsushita', '#ffffff'], ['f_kutsushita', IRO.koharu_pink], ['f_boushi', IRO.koharu_kiiro], ['f_kutsushita', IRO.arashi_navy], ['f_kutsushita', '#ffffff']].forEach(function (q, i) {
      var bo = q[0] === 'f_boushi';
      kV.box(11.48 + (i % 2) * 0.14, kh0 - 0.02, 4.95 + i * 0.1, 0.012, 0.03, 0.02, { c: '#f2f2ee', kado: 0 });
      kV.men(11.48 + (i % 2) * 0.14, kh0 - 0.12, 4.95 + i * 0.1, bo ? 0.2 : 0.09, bo ? 0.2 : 0.18, { muki: 'r', t: q[0], c: q[1], ry: yure(0.3) });
    });
    kV.toki();
    }
    kV.box(tu0 + 0.04, vy + 1.1, 5.9, 0.015, 0.6, 0.015, { c: '#c9c5bc' });
    kV.men(tu0 + 0.05, vy + 1.6, 5.75, 0.3, 0.11, { muki: 'r', t: 'koinobori', ry: 0.15 });
    var cy = MACHI ? 0.03 : -0.15;
    if (!MACHI) {
      kC.box(-0.7, cy - 0.05, 3.4, 1.3, 0.05, 8.0, { t: { t: 'konkuri', s: 'shiro' }, c: '#ffffff', sita: 0 });
      kC.men(-0.7, 2.62, 3.4, 1.5, 8.0, { muki: 'd', t: 'konkuri', c: '#ecebe6' });
      kC.box(-1.36, cy, 3.4, 0.12, 1.1, 8.0, { c: '#f2efe6', sita: 0.1 });
      kC.box(-1.36, cy + 1.1, 3.4, 0.16, 0.05, 8.0, { c: '#3fa7a3', sita: 0 });
    }
    if (!MACHI) kC.kabe(-0.11, -0.6, -0.11, 7.4, 0.02, 2.62, [{ s: 1.1, w: 1.5, y0: 0.85, y1: 1.95 }, { s: 3.45, w: 0.85, y0: cy, y1: DOOR_H }, { s: 4.8, w: 1.7, y0: 0.85, y1: 1.95 }], { t: 'shiro', c: '#f2efe6', habaki: false });
    kC.kawari('!to_aku');
    kC.box(-0.13, cy, 3.27, 0.04, DOOR_H - cy, 0.85, { c: '#7d8a96', sita: 0.05 });
    kC.kawari('to_aku');
    kC.box(-0.13 - 0.42 * Math.sin(1.45), cy, 3.7 - 0.42 * Math.cos(1.45), 0.04, DOOR_H - cy, 0.85, { c: '#7d8a96', fc: { r: '#e9e4da' }, ry: 1.45, sita: 0.05 });
    kC.kawari();
    kC.box(-0.14, 1.65, 2.3, 0.03, 0.5, 0.5, { c: '#c9c5bc', sita: 0 });
    kC.box(-0.16, 1.45, 3.85, 0.04, 0.14, 0.09, { c: '#ece8de' });
    if (!MACHI) [-1.4, 2.3, 5.9].forEach(function (pv) { kC.box(-0.6, 2.55, pv, 0.25, 0.07, 0.12, { c: '#fffaf0', e: sw('soto'), sita: 0 }); });
    var haikei = [];
    if (S.o.haikei !== false) {
      haikei.push(N.haikeiTsutsu(11.0, 3.15, 46, -95, 95, -40, 25, 4800, 2048, N.arashiUmi));
      haikei.push(N.haikeiTsutsu(1.0, 4.6, 43, 110, 250, -16, 24, 4096, 1560, N.arashiMachi));
    }
    var lamps = [
      { p: [5.6, 1.5, 4.68], c: '#ffd59a', i: 1.3, r: 6.0, heya: B.ldk, sw: 'pendant' },
      { p: [9.0, 2.15, 4.5], c: '#fff0d8', i: 1.2, r: 6.5, heya: B.ldk, sw: 'ima' },
      { p: [6.3, 1.4, 3.3], c: '#fff1d8', i: 0.8, r: 2.8, heya: B.ldk, sw: 'daidokoro' },
      { p: [1.85, 2.15, 5.0], c: '#fff3e2', i: 1.25, r: 5.0, heya: B.kodomo, sw: 'kodomo' },
      { p: [1.85, 2.15, 5.0], c: '#ff9a48', i: 0.35, r: 3.6, heya: B.kodomo, sw: 'joyato' },
      { p: [0.5, 1.05, 4.6], c: '#fff0d0', i: 1.1, r: 2.4, heya: B.kodomo, sw: 'desk' },
      { p: [2.0, 2.15, 3.25], c: '#fff0d8', i: 0.9, r: 3.2, heya: B.rouka, sw: 'rouka' },
      { p: [4.4, 2.1, 1.3], c: '#fff4e4', i: 0.9, r: 3.0, heya: B.senmen, sw: 'senmen' },
      { p: [9.3, 2.1, 1.35], c: '#fff0d8', i: 0.8, r: 3.4, heya: B.washitsu, sw: 'washitsu' },
      { p: [-0.6, 2.3, 3.0], c: '#fff1d6', i: 0.9, r: 4.2, heya: B.soto, sw: 'soto' },
      { p: [10.1, 1.3, 4.5], mado: 'e', r: 7.5, heya: B.ldk },
      { p: [11.6, 1.6, 3.15], mado: 'ev', r: 6.5, heya: B.veranda },
      { p: [10.1, 1.3, 1.35], mado: 'e', r: 4.0, heya: B.washitsu },
      { p: [0.6, 1.5, 5.05], mado: 'w', r: 4.6, heya: B.kodomo },
      { p: [-0.9, 1.6, 4.6], mado: 'wc', r: 6.5, heya: B.soto },
      { p: [3.4, 1.2, 3.25], mado: 'r', r: 3.0, heya: B.rouka | B.senmen }
    ];
    var wa = [
      { p: [5.6, 1.6, 4.675], s: 0.62, c: '#ffcf8a', sw: 'pendant', a: 0.5 },
      { p: [6.1, 1.44, 3.06], s: 0.55, c: '#fff1d8', sw: 'daidokoro', a: 0.25 },
      { p: [1.85, 2.27, 5.0], s: 0.7, c: '#fff3e2', sw: 'kodomo', a: 0.3 },
      { p: [1.85, 2.28, 5.0], s: 0.3, c: '#ffa858', sw: 'joyato', a: 0.55 },
      { p: [0.4, 1.03, 4.5], s: 0.42, c: '#fff0d0', sw: 'desk', a: 0.45 },
      { p: [0.32, 0.84, 4.7], s: 0.28, c: '#a8e4ff', sw: 'tablet', a: 0.4, kawari: 'tablet_tsukue' },
      { p: SUGO ? [tbu, 0.45, tbv - 0.06] : [8.7, 0.45, 4.44], s: 0.28, c: '#a8e4ff', sw: 'tablet', a: 0.4, kawari: 'tablet_ima' },
      { p: [8.92, 0.40, 4.58], s: 0.24, c: '#c4ecff', sw: 'sumaho', a: 0.28, jm: YORU, kawari: 'sumaho_ima' },
      { p: [2.4, 2.35, 3.25], s: 0.4, c: '#fff0d8', sw: 'rouka', a: 0.3 },
      { p: [0.6, 2.35, 3.1], s: 0.4, c: '#fff0d8', sw: 'rouka', a: 0.3 },
      { p: [4.4, 2.34, 1.3], s: 0.4, c: '#fff4e4', sw: 'senmen', a: 0.3 },
      { p: [9.3, 2.3, 1.35], s: 0.55, c: '#fff0d8', sw: 'washitsu', a: 0.3 }
    ];
    if (!MACHI) [-1.4, 2.3, 5.9].forEach(function (pv) { wa.push({ p: [-0.6, 2.5, pv], s: 0.5, c: '#fff1d6', sw: 'soto', a: 0.4 }); });
    var pv0 = [3.08, 4.56], pv1 = [4.44, 5.92];
    [pv0, pv1].forEach(function (q) {
      kL.hizashi([[10.62, 0.004, q[0]], [10.62, 0.004, q[1]], [7.6, 0.004, q[1] + 0.5], [7.6, 0.004, q[0] + 0.5]], '#c08a50', J.asa);
      kL.hizashi([[10.62, 0.004, q[0]], [10.62, 0.004, q[1]], [9.7, 0.004, q[1] + 0.25], [9.7, 0.004, q[0] + 0.25]], '#8a7a60', J.hiru);
      kV.hizashi([[12.05, vy + 0.004, q[0] - 1.2], [12.05, vy + 0.004, q[1] - 1.2], [10.82, vy + 0.004, q[1] - 0.8], [10.82, vy + 0.004, q[0] - 0.8]], '#b08050', J.asa);
    });
    kK.hizashi([[3.64, 0.35, 4.74], [3.64, 0.35, 5.25], [3.64, 1.4, 5.25], [3.64, 1.4, 4.74]], '#d07038', J.yuugata, 'koushi_kage');
    kK.hizashi([[3.0, 0.004, 4.0], [3.0, 0.004, 5.25], [3.6, 0.004, 5.25], [3.6, 0.004, 4.0]], '#a05a30', J.yuugata, 'koushi_kage');
    kK.hizashi([[3.64, 0.005, 4.6], [3.64, 0.005, 4.7], [2.1, 0.005, 4.98], [2.1, 0.005, 4.66]], '#8a6230', YORU | J.yuugata);
    kK.hizashi([[0.22, 0.86, 4.98], [0.22, 0.86, 5.1], [1.6, 0.004, 5.05], [1.6, 0.004, 4.93]], '#c8b8a0', J.asa);
    function jikan(t) {
      var P = {
        asa: { bg: '#c9dcee', sora: '#c6c8d8', yuka: '#8e8698', k: 0.95, iro: '#fffaf3', sai: 1.1, addK: 1.25,
          mado: { e: [1.0, 0.92, 0.78, 1.05], ev: [1.0, 0.95, 0.85, 0.9], w: [0.72, 0.78, 0.95, 0.75], wc: [0.85, 0.88, 1.0, 0.9], r: [0.6, 0.6, 0.65, 0.5] },
          sw: { daidokoro: 0.6, senmen: 0.9 } },
        hiru: { bg: '#a9cdee', sora: '#cccede', yuka: '#968ea2', k: 1.0, iro: '#ffffff', sai: 1.08, addK: 0.7,
          mado: { e: [0.95, 0.96, 1.0, 0.95], ev: [1.0, 1.0, 1.0, 0.9], w: [0.85, 0.88, 0.98, 0.8], wc: [0.95, 0.95, 1.0, 1.0], r: [0.6, 0.6, 0.65, 0.5] },
          sw: {} },
        yuugata: { bg: '#b8a8c0', sora: '#b2a9b0', yuka: '#82766f', k: 0.9, iro: '#fff2e6', sai: 1.1, addK: 1.0,
          mado: { e: [0.66, 0.66, 0.9, 0.6], ev: [0.85, 0.8, 0.95, 0.75], w: [1.0, 0.64, 0.4, 1.05], wc: [1.0, 0.65, 0.42, 1.2], r: [0.4, 0.38, 0.45, 0.5] },
          sw: { daidokoro: 0.9, tablet: 1, sotokabe: 0.15 } },
        tasogare: { bg: '#454c7c', sora: '#686e8c', yuka: '#4a4c5e', k: 0.8, iro: '#f6f4f4', sai: 1.06, addK: 1.0,
          mado: { e: [0.42, 0.47, 0.82, 0.55], ev: [0.5, 0.52, 0.82, 0.7], w: [0.74, 0.54, 0.56, 0.55], wc: [0.6, 0.52, 0.64, 0.7], r: [0.25, 0.25, 0.32, 0.4] },
          sw: { pendant: 1, ima: 1.0, daidokoro: 1, kodomo: 1, soto: 1, washitsu: 0.6, tablet: 0.8, rouka: 0.8, sotokabe: 0.4 } },
        yoru: { bg: '#141c40', sora: '#58607e', yuka: '#383c52', k: 0.72, iro: '#f6f6fc', sai: 1.0, addK: 1.0,
          mado: { e: [0.2, 0.27, 0.48, 0.45], ev: [0.25, 0.31, 0.52, 0.6], w: [0.25, 0.29, 0.48, 0.4], wc: [0.25, 0.29, 0.48, 0.4], r: [0.1, 0.1, 0.18, 0.3] },
          sw: { pendant: 1.15, ima: 0.35, daidokoro: 0.35, joyato: 1, desk: 1, soto: 1, sumaho: 1, toudai: 1, tablet: 0.8, sotokabe: 0.55 } }
      };
      return P[t] || P.hiru;
    }
    if (typeof HZ !== 'undefined' && HZ.nakaTashi && HZ.nakaTashi.arashi) HZ.nakaTashi.arashi({ kL: kL, kR: kR, kC: kC, J: J, YORU: YORU, AKARUI: AKARUI, sugoroku: SUGO ? [lu, lvv] : null, zabuton: zabuton });
    var kamera = [
      { id: 'ie_shokutaku_yoru', namae: '食卓と台所(居間から)', pos: [9.9, 1.2, 4.35], mi: [5.4, 0.9, 4.0], fov: { tate: 66, yoko: 50 } },
      { id: 'ie_sukima_me', namae: '嵐の目(戸のすき間から食卓)', pos: [3.18, 1.2, 4.68], mi: [6.4, 1.0, 4.48], fov: { tate: 62, yoko: 44 }, yoko: { mi: [6.4, 1.0, 3.75] } },
      { id: 'ie_sukima', namae: '戸のすき間の嵐(食卓の上から)', pos: [5.3, 1.2, 4.72], mi: [3.7, 1.12, 4.42], fov: { tate: 56, yoko: 42 }, yoko: { mi: [3.7, 1.12, 4.72] } },
      { id: 'ie_kodomo_yoru', namae: '子ども部屋(机と窓・二段ベッド)', pos: [3.42, 1.25, 4.82], mi: [0.2, 0.95, 4.8], fov: { tate: 70, yoko: 54 } },
      { id: 'ie_nidan', namae: '二段ベッド(机のそばから)', pos: [0.62, 1.3, 4.78], mi: [2.7, 0.75, 5.9], fov: { tate: 72, yoko: 56 } },
      { id: 'ie_asa_daidokoro', namae: '朝の台所(洗濯機・食卓・台所)', pos: [5.45, 1.3, 5.95], mi: [4.75, 0.95, 1.0], fov: { tate: 68, yoko: 54 } },
      { id: 'ie_ima', namae: '居間(海の窓)', pos: [6.55, 1.35, 5.75], mi: [10.4, 0.62, 3.9], fov: { tate: 66, yoko: 52 } },
      { id: 'ie_genkan', namae: '玄関から廊下', pos: [0.5, 1.3, 3.25], mi: [6.0, 1.0, 3.25], fov: { tate: 66, yoko: 50 } },
      { id: 'arashi_veranda', namae: 'ベランダから海(洗濯物ごし)', pos: [10.95, 1.4, 0.35], mi: [16.7, 0.95, 8.54], fov: { tate: 66, yoko: 52 } }
    ];
    function kawari(t, o) {
      return { hako: false, yuka_omocha: false, yuka_gomi: false, sumaho_ima: true, tablet_ima: t === 'asa' || t === 'hiru' || t === 'yuugata', tablet_tsukue: true, shougatsu: false, tv_naname: false, sugoroku: false, to_aku: !!(o && o.machi) };
    }
    return {
      lamps: lamps, sw: SW, jikan: jikan, kamera: kamera, haikei: haikei, wa: wa, kawari: kawari,
      heya: [
        { namae: 'LDK', mi: [7.2, 1.1, 4.5], u: [3.75, 10.61], v: [2.75, 6.21] },
        { namae: '子ども部屋', mi: [1.9, 1.0, 5.0], u: [0.09, 3.65], v: [3.85, 6.21] },
        { namae: '玄関と廊下', mi: [2.0, 1.1, 3.25], u: [0.09, 3.65], v: [2.75, 3.75] },
        { namae: 'ベランダ', mi: [11.45, 1.0, 3.15], u: [10.8, 12.1], v: [0.1, 6.2] },
        { namae: '洗面所', mi: [4.4, 1.0, 1.4], u: [3.65, 5.15], v: [0.09, 2.65] },
        { namae: '和室', mi: [9.3, 1.0, 1.35], u: [7.95, 10.61], v: [0.09, 2.65] }
      ],
      machi: { x: 149.3, z: 78.8, memo: '4階の床の高さ(地面 + 9.0)に置く。回さない' }
    };
  };
})();
