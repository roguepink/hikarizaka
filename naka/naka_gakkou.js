(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka;
  var J = N.JBIT, ZEN = N.ZEN;
  var HIRU = J.asa | J.hiru | J.yuugata, YORU = J.tasogare | J.yoru;
  var B = { f1: 1, kai: 2, r2: 4, r3: 8, kyou: 16, kyou2: 32, f1room: 64 };
  var SW = { kyou: 0, tosho: 1, rouka3: 2, rouka1: 3, shou: 4, kai: 5, kokuban: 6, hijou: 7, denshi: 8,
             kyou2: 9, rouka2: 10, kaiB: 11, f1room: 12, shokuin: 13 };
  function sw(n) { return 2 + SW[n]; }
  var DOOR = 2.1;
  function genten() {
    var Nn = HZ.S && HZ.S.naka && HZ.S.naka.gakkou_naka, O = (Nn && Nn['原点']) || { x: -115.6, z: -39, y: 36.3 };
    return { x: O.x, y: typeof O.y === 'number' ? O.y : 36.3, z: O.z };
  }
  function layout() {
    if (HZ.gakkouLay) return HZ.gakkouLay();
    var L = { x0: -108, z0: -27, F1: 36.3, FH: 3.8, CH: 3.0, RF: 48.1, uE: 1.2, uR0: 9.2, uW: 14, V: 66, kaidan: {}, heya: [] };
    L.X = function (u) { return L.x0 - u; }; L.Z = function (v) { return L.z0 - v; }; L.F = function (f) { return L.F1 + (f - 1) * L.FH; };
    L.doors = function (r) { var a = r.v[0], b = r.v[1]; return r['戸'] || [[a + 0.5, a + 1.6], [b - 1.6, b - 0.5]]; };
    return L;
  }
  var SEKI_KO = { 19: '嵐', 20: '颯太', 12: '陽菜', 3: '鈴', 22: '剛士' };
  function tsukueList() {
    var out = [], R = N.rand(404), cols = [2.27, 2.93, 4.62, 5.28, 6.97, 7.63], rows = [10.7, 11.65, 12.6, 13.55], shima = [10.95, 11.4, 12.95, 13.4], muki = ['n', 's', 'n', 's'];
    var no = 0;
    rows.forEach(function (v, j) { cols.forEach(function (u, i) {
      no++;
      var han = (j < 2 ? 1 : 4) + (i >> 1);
      out.push({ no: no, han: han, ko: SEKI_KO[no] || '',
        mae: { u: u + (R() - 0.5) * 0.05, v: v + (R() - 0.5) * 0.06, muki: 's' },
        shima: { u: cols[i], v: shima[j], muki: muki[j] },
        ry: (R() - 0.5) * 0.06, isu: 0.34 + R() * 0.12, isuRy: (R() - 0.5) * 0.3, mono: R(), kaban: R() < 0.3, iro: (R() * 6) | 0 });
    }); });
    return out;
  }
  N.gakkouSeki = function () { return tsukueList().map(function (t) { return { no: t.no, han: t.han, ko: t.ko, retsu: ((t.no - 1) % 6) + 1, gyou: Math.ceil(t.no / 6) }; }); };
  N.gakkouAtari = function (L, AT) {
    var F1 = L.F(1), F3 = L.F(3);
    function kb(u0, u1, v0, v1, f, h) { var y = L.F(f); AT.kabe(L.X((u0 + u1) / 2), L.Z((v0 + v1) / 2), 0, Math.abs(u1 - u0), Math.abs(v1 - v0), y - 0.1, y + h); }
    [2.6, 4.95, 7.3].forEach(function (pu) { kb(pu - 0.66, pu + 0.66, 10.4, 15.0, 3, 0.8); });
    kb(4.8, 5.8, 8.85, 9.4, 3, 1.0); kb(1.95, 2.6, 9.0, 10.25, 3, 0.8); kb(2.0, 3.35, 8.12, 8.65, 3, 1.9);
    kb(1.95, 8.45, 15.48, 15.93, 3, 1.0); kb(8.45, 9.1, 15.4, 15.93, 3, 1.0); kb(1.45, 1.9, 8.6, 15.3, 3, 0.8); kb(1.45, 2.0, 15.35, 15.93, 3, 1.8);
    kb(1.95, 8.9, 41.08, 41.45, 3, 2.3); kb(1.95, 7.2, 56.55, 56.93, 3, 2.3); kb(8.7, 9.125, 50.55, 55.3, 3, 2.3);
    kb(3.0, 6.4, 42.9, 43.35, 3, 1.0);
    kb(3.6, 7.4, 48.6, 49.05, 3, 1.2); kb(3.6, 7.4, 50.9, 51.35, 3, 1.2); kb(3.6, 7.4, 53.2, 53.65, 3, 0.9);
    [[3.4, 46.6], [6.4, 46.6]].forEach(function (t) { kb(t[0] - 0.95, t[0] + 0.95, t[1] - 0.75, t[1] + 0.75, 3, 0.8); });
    kb(7.5, 8.95, 43.4, 44.1, 3, 1.0); kb(1.45, 1.95, 41.5, 56.5, 3, 0.75);
    [3.2, 5.4, 7.6].forEach(function (u) { kb(u - 0.36, u + 0.36, 2.4, 6.0, 1, 1.5); });
    kb(1.45, 1.85, 7.25, 7.92, 1, 1.0);
    kb(13.15, 13.75, 25.6, 31.4, 3, 0.85); kb(13.15, 13.75, 25.6, 31.4, 1, 0.85);
    kb(9.28, 9.75, 17.9, 20.3, 1, 1.8);
  };
  N.heya.gakkou = function (S) {
    var A = S.A, L = layout(), G = genten(), R = N.rand(2026);
    N.gakkouMoyou(A);
    var SAI_LV = N.saibu(S.o);
    if (SAI_LV >= 1 && N.gakkouSaibuMoyou) N.gakkouSaibuMoyou(A, SAI_LV);
    var CH = L.CH || 3.0, FH = L.FH, RF = L.RF;
    function px(u) { return (L.x0 - u) - G.x; }
    function pz(v) { return (L.z0 - v) - G.z; }
    function yf(f) { return L.F(f) - G.y; }
    var yRF = RF - G.y;
    var kF1 = S.heya(B.f1, 'gakkou_1kai'), kKai = S.heya(B.kai, 'gakkou_kaidan'), kR3 = S.heya(B.r3, 'gakkou_rouka3'), kK = S.heya(B.kyou, 'gakkou_kyoushitsu');
    function bx(k, u0, u1, v0, v1, y0, y1, o) {
      if (u1 < u0) { var t = u0; u0 = u1; u1 = t; } if (v1 < v0) { var t2 = v0; v0 = v1; v1 = t2; }
      if (u1 - u0 < 1e-3 || v1 - v0 < 1e-3 || y1 - y0 < 1e-3) return;
      k.box(px((u0 + u1) / 2), y0, pz((v0 + v1) / 2), u1 - u0, y1 - y0, v1 - v0, o || {});
    }
    var MK = { e: 'r', w: 'l', s: 'f', n: 'k' };
    function ita(k, u, v, y, w, h, dir, o) { o = o || {}; o.muki = MK[dir]; k.men(px(u), y + h / 2, pz(v), w, h, o); return k; }
    function tokei(k, u, v, y, sz, dir) { ['asa', 'hiru', 'yuugata', 'tasogare', 'yoru'].forEach(function (t) { ita(k, u, v, y, sz, sz, dir, { t: 'g_tokei_' + t, jm: J[t] }); }); }
    function yuka(k, u0, u1, v0, v1, y, t, ts) { bx(k, u0, u1, v0, v1, y - 0.06, y, { t: { t: t, s: 'shiro' }, ts: ts, c: '#ffffff', sita: 0, nashi: 'b' }); }
    var CEILS = [];
    function tenjou(k, u0, u1, v0, v1, y) { CEILS.push([Math.min(u0, u1), Math.max(u0, u1), Math.min(v0, v1), Math.max(v0, v1), y]); k.men(px((u0 + u1) / 2), y, pz((v0 + v1) / 2), Math.abs(u1 - u0), Math.abs(v1 - v0), { muki: 'd', t: 'g_tenjou', ts: 0.6, c: '#ffffff' }); }
    function kabe(k, jiku, fix, a0, a1, y0, y1, holes, o) {
      o = o || {}; var th = o.th || 0.03, tt = o.t || 'g_kabe', c = o.c || '#ffffff';
      holes = (holes || []).slice().sort(function (p, q) { return p[0] - q[0]; });
      function seg(s0, s1, h0, h1) {
        if (s1 - s0 < 0.002 || h1 - h0 < 0.002) return;
        if (jiku === 'u') bx(k, s0, s1, fix - th / 2, fix + th / 2, h0, h1, { t: tt, c: c, sita: 0, u0: s0 / 1.5 });
        else bx(k, fix - th / 2, fix + th / 2, s0, s1, h0, h1, { t: tt, c: c, sita: 0, u0: s0 / 1.5 });
      }
      var cur = a0;
      holes.forEach(function (H) { seg(cur, H[0], y0, y1); seg(H[0], H[1], y0, H[2]); seg(H[0], H[1], H[3], y1); cur = H[1]; });
      seg(cur, a1, y0, y1);
      if (o.koshi) {
        var off = o.koshiMuki || 0.02, kc = 0;
        var cur2 = a0; holes.concat([[a1, a1, 0, 0]]).forEach(function (H) {
          if (H[2] > y0 + 0.05 && H[0] < a1) { cur2 = cur2; }
          var s1 = H[2] <= y0 + 0.05 ? H[0] : (H[0] < a1 ? H[0] : a1);
          if (H[2] <= y0 + 0.05) { if (s1 - cur2 > 0.01) { if (jiku === 'u') bx(k, cur2, s1, fix - th / 2 - off, fix + th / 2 + off, y0, y0 + o.koshi, { t: 'g_koshi', c: '#ffffff', sita: 0.05 }); else bx(k, fix - th / 2 - off, fix + th / 2 + off, cur2, s1, y0, y0 + o.koshi, { t: 'g_koshi', c: '#ffffff', sita: 0.05 }); } cur2 = H[1]; }
          kc++;
        });
        if (a1 - cur2 > 0.01) { if (jiku === 'u') bx(k, cur2, a1, fix - th / 2 - off, fix + th / 2 + off, y0, y0 + o.koshi, { t: 'g_koshi', c: '#ffffff', sita: 0.05 }); else bx(k, fix - th / 2 - off, fix + th / 2 + off, cur2, a1, y0, y0 + o.koshi, { t: 'g_koshi', c: '#ffffff', sita: 0.05 }); }
      }
      if (o.habaki !== false) {
        var cur3 = a0, hc = o.habaki || '#d9cdb6';
        holes.concat([[a1, a1, 0, 0]]).forEach(function (H) {
          var s1 = Math.min(H[0], a1); if (H[2] <= y0 + 0.05 || H[0] >= a1) { if (s1 - cur3 > 0.01) { if (jiku === 'u') bx(k, cur3, s1, fix - th / 2 - 0.012, fix + th / 2 + 0.012, y0, y0 + 0.08, { c: hc, sita: 0 }); else bx(k, fix - th / 2 - 0.012, fix + th / 2 + 0.012, cur3, s1, y0, y0 + 0.08, { c: hc, sita: 0 }); } cur3 = Math.max(cur3, H[1]); }
        });
      }
    }
    function waku(k, jiku, fix, a0, a1, y0, y1, atsu, o) {
      o = o || {}; var c = o.c || '#cfd4d6', w = o.w || 0.05;
      function b(a, y, la, h) { if (jiku === 'u') bx(k, a - la / 2, a + la / 2, fix - atsu / 2, fix + atsu / 2, y, y + h, { c: c, sita: 0.05 }); else bx(k, fix - atsu / 2, fix + atsu / 2, a - la / 2, a + la / 2, y, y + h, { c: c, sita: 0.05 }); }
      b(a0 - w / 2, y0, w, y1 - y0 + w); b(a1 + w / 2, y0, w, y1 - y0 + w); b((a0 + a1) / 2, y1, a1 - a0 + w * 2, w);
      if (o.shita) b((a0 + a1) / 2, y0 - w, a1 - a0 + w * 2, w);
      if (o.ranma) b((a0 + a1) / 2, o.ranma - w / 2, a1 - a0, w);
      (o.sen || []).forEach(function (a) { b(a, y0, 0.04, y1 - y0); });
    }
    function garasu(k, jiku, fix, a0, a1, y0, y1) {
      var w = a1 - a0, m = (a0 + a1) / 2, h = y1 - y0;
      if (jiku === 'v') { ita(k, fix, m, y0, w, h, 'w', { c: '#d9ecf3', mat: 'tr', a: 0.08, jm: HIRU }); ita(k, fix, m, y0, w, h, 'w', { c: '#2c3658', mat: 'tr', a: 0.3, jm: YORU }); }
      else { ita(k, m, fix, y0, w, h, 'n', { c: '#d9ecf3', mat: 'tr', a: 0.08, jm: HIRU }); ita(k, m, fix, y0, w, h, 'n', { c: '#2c3658', mat: 'tr', a: 0.3, jm: YORU }); }
    }
    function naname(k, u0, u1, vs, ys, ve, ye, th, o) {
      var zs = pz(vs), ze = pz(ve), dz = ze - zs, dy = ye - ys, len = Math.sqrt(dz * dz + dy * dy);
      var o2 = {}; for (var p in (o || {})) o2[p] = o[p]; o2.rx = -Math.atan(dy / dz);
      k.box(px((u0 + u1) / 2), (ys + ye) / 2 - th / 2, (zs + ze) / 2, Math.abs(u1 - u0), th, len, o2);
    }
    function keiPos(u, v, y, nagasa, jiku) {
      if (jiku !== 'v' || Math.abs(nagasa - 1.2) > 0.01) return [u, v];
      for (var i = 0; i < CEILS.length; i++) { var c = CEILS[i]; if (Math.abs(c[4] - y) < 1e-6 && u > c[0] && u < c[1] && v > c[2] && v < c[3]) {
        var uu = c[0] + 0.6 * (Math.floor((u - c[0]) / 0.6 + 1e-9) + 0.5), vv = c[2] + 0.6 * Math.round((v - c[2]) / 0.6);
        if (vv - 0.6 < c[2] + 0.05) vv += 0.6; if (vv + 0.6 > c[3] - 0.05) vv -= 0.6;
        return [uu, vv]; } }
      return [u, v];
    }
    function keikou(k, u, v, y, nagasa, swn, jiku) {
      var pp = keiPos(u, v, y, nagasa, jiku); u = pp[0]; v = pp[1];
      if (jiku === 'u') { bx(k, u - nagasa / 2, u + nagasa / 2, v - 0.08, v + 0.08, y - 0.06, y, { c: '#eceeee', sita: 0 }); bx(k, u - nagasa / 2 + 0.05, u + nagasa / 2 - 0.05, v - 0.045, v + 0.045, y - 0.075, y - 0.06, { c: '#fffdf4', e: sw(swn), sita: 0 }); }
      else { bx(k, u - 0.08, u + 0.08, v - nagasa / 2, v + nagasa / 2, y - 0.06, y, { c: '#eceeee', sita: 0 }); bx(k, u - 0.045, u + 0.045, v - nagasa / 2 + 0.05, v + nagasa / 2 - 0.05, y - 0.075, y - 0.06, { c: '#fffdf4', e: sw(swn), sita: 0 }); }
      return [u, v];
    }
    function akariKaku(k, e) {
      var P = N.Kumi.prototype;
      function wr(f, oi) { return function () { var a = Array.prototype.slice.call(arguments), o = a[oi] || {}; if (o.e == null) { var o2 = {}; for (var q in o) o2[q] = o[q]; o2.e = e; a[oi] = o2; } return f.apply(k, a); }; }
      k.box = wr(P.box, 6); k.men = wr(P.men, 5); k.tsutsu = wr(P.tsutsu, 5); k.tama = wr(P.tama, 6);
      return function () { delete k.box; delete k.men; delete k.tsutsu; delete k.tama; };
    }
    function boukaAke(k, v, y, dir) {
      var vEnd = v + dir * 1.6, vm = v + dir * 0.8;
      [[10.0, 'l'], [13.2, 'r']].forEach(function (q) {
        var uu = q[0];
        bx(k, uu - 0.02, uu + 0.02, Math.min(v, vEnd), Math.max(v, vEnd), y + 0.02, y + 2.3, { c: '#b2bcc0', sita: 0.1 });
        var left = (q[1] === 'l') === (dir > 0);
        var uv = left ? [[0.5, 0], [0, 0], [0, 1], [0.5, 1]] : [[1, 0], [0.5, 0], [0.5, 1], [1, 1]];
        ita(k, uu + 0.021, vm, y + 0.02, 1.6, 2.28, 'e', { t: 'g_tetsu_to', uv: uv });
        ita(k, uu - 0.021, vm, y + 0.02, 1.6, 2.28, 'w', { t: 'g_tetsu_to', uv: uv });
        bx(k, uu - 0.03, uu + 0.03, v - dir * 0.0 - 0.03, v + 0.03, y + 0.7, y + 0.78, { c: '#7d868b' });
        bx(k, uu - 0.03, uu + 0.03, v - 0.03, v + 0.03, y + 1.5, y + 1.58, { c: '#7d868b' });
        bx(k, uu - 0.03, uu + 0.03, vEnd - dir * 0.04, vEnd, y + 0.0, y + 0.1, { c: '#6f7a80' });
      });
    }
    var uE = 1.45, uWin = 13.75, uRc = 9.125, uRr = 9.275;
    var F1 = yf(1), F2 = yf(2), F3 = yf(3);
    var SAI = (SAI_LV >= 1 && N.gakkouSaibu) ? N.gakkouSaibu(SAI_LV, { px: px, pz: pz, bx: bx, CH: CH, uE: uE, uRc: uRc }) : null;
    if (SAI) [kF1, kKai, kR3, kK].forEach(function (kk) { kk.kageY = function (yy) { return yy >= F3 - 0.05 ? F3 : (yy >= F2 - 0.05 ? F2 : 0); }; });
    var BU = N.gakkouBuhin({ px: px, pz: pz });
    (function () {
      var k = kK, y = F3, v0 = 8.075, v1 = 15.925, r = L.room ? L.room(3, 10) : null;
      yuka(k, uE, uRc, v0, v1, y, 'g_yuka_ki');
      tenjou(k, uE, uRc, v0, v1, y + CH);
      if (SAI) SAI.yuka(k, uE, uRc, v0, v1, y, [[8.6, 9.05, 1.3, 1.1, 0.09], [8.6, 15.0, 1.3, 1.1, 0.09], [5.4, 8.7, 3.6, 0.8, 0.08]]);
      var w0 = 8.3, w1 = 15.7, wy0 = y + 0.85, wy1 = y + 2.7;
      kabe(k, 'v', uE, v0, v1, y, y + CH, [[w0, w1, wy0, wy1]]);
      bx(k, 1.2, uE + 0.04, w0, w1, wy0 - 0.04, wy0, { c: '#e8e4da', sita: 0 });
      bx(k, 1.2, uE, w0 - 0.02, w0, wy0, wy1, { c: '#f0ece2', sita: 0 }); bx(k, 1.2, uE, w1, w1 + 0.02, wy0, wy1, { c: '#f0ece2', sita: 0 });
      bx(k, 1.2, uE, w0, w1, wy1, wy1 + 0.02, { c: '#f0ece2', sita: 0 });
      var n = Math.round((w1 - w0) / 1.85), sen = []; for (var i = 1; i < n; i++) sen.push(w0 + (w1 - w0) * i / n);
      waku(k, 'v', 1.33, w0, w1, wy0, wy1, 0.06, { ranma: y + DOOR + 0.02, sen: sen });
      garasu(k, 'v', 1.31, w0, w1, wy0, wy1);
      if (SAI) SAI.mado(k, sen, y);
      bx(k, 1.52, 1.56, w0 - 0.1, w1 + 0.1, wy1 + 0.04, wy1 + 0.08, { c: '#d9dcdc', sita: 0 });
      [[w0 - 0.05, w0 + 0.55], [10.3, 10.75], [12.2, 12.85], [14.6, 15.05], [w1 - 0.5, w1 + 0.05]].forEach(function (q, ii) {
        bx(k, 1.5, (SAI ? 1.55 : 1.58) + (ii % 2) * 0.03, q[0], q[1], wy0 - 0.08, wy1 + 0.04, { t: 'g_curtain', ts: [0.5, 1.0], c: '#ffffff', sita: 0.12 });
      });
      bx(k, uE, 1.9, 8.6, 15.3, y, y + 0.8, { c: '#e9dfca', t: { t: 'shiro', r: 'g_hondana', s: 'shiro' }, sita: 0.1 });
      bx(k, uE - 0.02, 1.95, 8.55, 15.35, y + 0.8, y + 0.83, { c: '#dcc094', sita: 0 });
      [9.0, 10.5, 12.0, 15.0].forEach(function (v, ii) {
        k.tsutsu(px(1.68), y + 0.83, pz(v), 0.09, 0.14, { r2: 0.11, c: '#c8714a', n: 10 });
        k.tama(px(1.68), y + 1.02 + (ii % 2) * 0.04, pz(v), 0.12, 0.09, 0.12, { c: '#7fae4e', n: 7 });
        if (ii % 2 === 0) bx(k, 1.66, 1.70, v - 0.01, v + 0.01, y + 0.97, y + 1.42, { c: '#c9b28a' });
      });
      kabe(k, 'u', v0, uE, uRc, y, y + CH, null);
      var ku0 = 3.6, ku1 = 7.2, ky0 = y + 0.85, ky1 = y + 2.05;
      ita(k, (ku0 + ku1) / 2, v0 + 0.03, ky0, ku1 - ku0, ky1 - ky0, 'n', { t: SAI ? 'gs_kokuban_hi' : 'g_kokuban', c: '#ffffff' });
      waku(k, 'u', v0 + 0.035, ku0, ku1, ky0, ky1, 0.05, { c: '#b9c0c3', w: 0.04, shita: true });
      bx(k, ku0, ku1, v0, v0 + 0.13, ky0 - 0.06, ky0 - 0.03, { c: '#b9c0c3', sita: 0.1 });
      [4.1, 4.3, 6.6].forEach(function (u, ii) { bx(k, u, u + 0.07, v0 + 0.05, v0 + 0.065, ky0 - 0.03, ky0 - 0.015, { c: ['#fbfaf4', '#f6c94a', '#e8796e'][ii] }); });
      if (SAI) SAI.kokubanMawari(k, ku0, ku1, v0, ky0, ky1, y);
      bx(k, ku0 + 0.2, ku1 - 0.2, v0, v0 + 0.22, ky1 + 0.22, ky1 + 0.3, { c: '#e6e8e8', sita: 0 });
      bx(k, ku0 + 0.25, ku1 - 0.25, v0 + 0.15, v0 + 0.21, ky1 + 0.205, ky1 + 0.22, { c: '#fffbea', e: sw('kokuban'), sita: 0 });
      k.kawari('kyoushitsu_tokei'); tokei(k, 5.4, v0 + 0.03, y + 2.42, 0.34, 'n'); k.kawari();
      bx(k, 8.2, 8.55, v0, v0 + 0.14, y + 2.45, y + 2.75, { c: '#e9e7e0', sita: 0.05 });
      ita(k, 7.95, v0 + 0.03, y + 1.28, 0.6, 0.6, 'n', { t: 'g_jikanwari' });
      ita(k, 8.55, v0 + 0.03, y + 1.05, 0.6, 1.0, 'n', { t: 'g_keiji2', c: '#ffffff', fit: true, uv: [[0.0, 0], [0.3, 0], [0.3, 1], [0, 1]] });
      ita(k, 2.75, v0 + 0.03, y + 1.95, 1.3, 0.5, 'n', { t: 'g_keiji1', uv: [[0, 0], [0.6, 0], [0.6, 1], [0, 1]] });
      if (SAI) { SAI.pinBun(k, 7.65, 8.25, v0 + 0.03, y + 1.28, y + 1.88, 'n'); SAI.pinBun(k, 8.25, 8.85, v0 + 0.03, y + 1.05, y + 2.05, 'n'); SAI.pinBun(k, 2.1, 3.4, v0 + 0.03, y + 1.95, y + 2.45, 'n'); }
      var du = 2.68, dv = 8.42;
      bx(k, du - 0.75, du + 0.75, dv - 0.06, dv + 0.06, y + 0.95, y + 1.85, { c: '#a9b88c', sita: 0.05 });
      ita(k, du, dv + 0.062, y + 0.99, 1.42, 0.82, 'n', { c: '#a9b88c', sita: 0 });
      if (SAI) {
        SAI.nunoKaba(k, { jiku: 'v', f: dv + 0.062, sg: 1, s0: du - 0.75, s1: du + 0.75, yb: y + 0.95, yt: y + 1.85, c: '#a9b88c', seed: 41 });
      }
      bx(k, du - 0.06, du + 0.06, dv - 0.1, dv + 0.0, y + 0.1, y + 0.95, { c: '#7f878c' });
      bx(k, du - 0.5, du + 0.5, dv - 0.25, dv + 0.25, y + 0.06, y + 0.1, { c: '#7f878c' });
      [[-0.45, -0.2], [0.45, -0.2], [-0.45, 0.2], [0.45, 0.2]].forEach(function (q) { bx(k, du + q[0] - 0.03, du + q[0] + 0.03, dv + q[1] - 0.03, dv + q[1] + 0.03, y, y + 0.06, { c: '#333' }); });
      bx(k, 4.8, 5.8, 8.85, 9.4, y, y + 0.95, { t: { t: 'g_yuka_ki', s: 'g_koshi' }, c: '#ffffff', sita: 0.12, kage: 0.25 });
      if (SAI) SAI.kyoutaku(k, 4.8, 5.8, 9.4, y, 0.95);
      bx(k, 5.0, 5.35, 9.0, 9.25, y + 0.95, y + 0.99, { c: '#4f8fc6' }); bx(k, 5.45, 5.65, 8.95, 9.2, y + 0.95, y + 1.0, { c: '#f4efe2' });
      bx(k, 1.95, 2.6, 9.0, 10.25, y + 0.68, y + 0.72, { c: '#cfd3d3', sita: 0 });
      bx(k, 1.97, 2.25, 9.05, 10.2, y, y + 0.68, { c: '#c4c9ca', sita: 0.12, kage: 0.22 });
      bx(k, 2.05, 2.45, 9.2, 9.5, y + 0.72, y + 0.75, { c: '#3b4a5a' }); bx(k, 2.1, 2.5, 9.7, 10.0, y + 0.72, y + 0.8, { c: '#f2ead6' });
      var doors = [[8.5, 9.6], [14.4, 15.5]];
      kabe(k, 'v', uRc, v0, v1, y, y + CH, [[8.5, 9.6, y, y + DOOR], [9.85, 14.15, y + 1.0, y + DOOR], [14.4, 15.5, y, y + DOOR], [8.4, 15.6, y + 2.2, y + 2.75]], { koshi: 0.0 });
      doors.forEach(function (d) { waku(k, 'v', 9.2, d[0], d[1], y, y + DOOR, 0.2, { c: '#c9a77c' }); });
      waku(k, 'v', 9.2, 9.85, 14.15, y + 1.0, y + DOOR, 0.2, { c: '#c9a77c', shita: true, sen: [11.28, 12.71] });
      waku(k, 'v', 9.2, 8.4, 15.6, y + 2.2, y + 2.75, 0.2, { c: '#c9a77c', shita: true, sen: [10.2, 12.0, 13.8] });
      garasu(k, 'v', 9.2, 9.85, 14.15, y + 1.0, y + DOOR); garasu(k, 'v', 9.2, 8.4, 15.6, y + 2.2, y + 2.75);
      if (SAI) SAI.sukiGarasu(k, 9.195, 8.4, 15.6, y + 2.2, y + 2.75);
      [[9.62, 10.7], [13.3, 14.38]].forEach(function (q) { bx(k, 9.07, 9.11, q[0], q[1], y + 0.01, y + DOOR - 0.02, { t: { s: 'g_to', e: 'g_to', w: 'g_to' }, fit: true, c: '#ffffff', sita: 0.05 }); });
      if (SAI) SAI.to(k, y, [9.72, 14.28]);
      kabe(k, 'u', v1, uE, uRc, y, y + CH, null);
      if (SAI) SAI.randoseruTana(k, 1.95, 8.45, 15.48, v1, y);
      else bx(k, 1.95, 8.45, 15.48, v1, y, y + 1.0, { t: { f: 'g_locker24', s: 'g_koshi', t: 'g_koshi' }, fit: 'f', c: '#ffffff', sita: 0.08 });
      bx(k, 1.93, 8.47, 15.45, v1, y + 1.0, y + 1.03, { c: '#d6bf96', sita: 0 });
      ita(k, 3.1, v1 - 0.03, y + 1.3, 2.2, 1.0, 's', { t: 'g_kokuban_ushiro' });
      waku(k, 'u', v1 - 0.035, 2.0, 4.2, y + 1.3, y + 2.3, 0.04, { c: '#b9c0c3', w: 0.035 });
      ita(k, 6.4, v1 - 0.03, y + 1.32, 4.0, 1.0, 's', { t: 'g_shuji' });
      ita(k, 6.3, v1 - 0.03, y + 2.38, 4.8, 0.6, 's', { t: 'g_mokuhyou' });
      if (SAI) { SAI.pinBun(k, 4.4, 8.4, v1 - 0.03, y + 1.32, y + 2.32, 's'); SAI.pinBun(k, 3.9, 8.7, v1 - 0.03, y + 2.38, y + 2.98, 's'); SAI.pinBun(k, 1.65, 2.55, v1 - 0.03, y + 2.4, y + 2.9, 's'); }
      ita(k, 2.1, v1 - 0.03, y + 2.4, 0.9, 0.5, 's', { t: 'g_kakari' });
      bx(k, 8.5, 9.1, 15.42, v1, y, y + 1.0, { t: { f: 'g_juuden', s: 'shiro' }, fit: 'f', c: '#ffffff', sita: 0.1 });
      bx(k, 1.47, 1.98, 15.38, v1, y, y + 1.8, { c: '#b9c4c9', sita: 0.12 });
      bx(k, 2.7, 3.6, 15.75, v1, y + 2.35, y + 2.65, { c: '#f2f2ee', sita: 0.05 });
      if (SAI) SAI.aircon(k, 2.7, 3.6, 15.75, y + 2.35, y + 2.65);
      [3.0, 5.3, 7.6].forEach(function (u) { [9.7, 12.0, 14.3].forEach(function (v) { var kp = keikou(k, u, v, y + CH, 1.2, 'kyou', 'v'); if (SAI) SAI.keikou(k, kp[0], kp[1], y + CH, 1.2); }); });
      var BK = { s: [0, 1], n: [0, -1], e: [1, 0], w: [-1, 0] };
      var GYM = ['#a9bdd6', '#b7cdbd', '#d6bcb8', '#cdc7d9', '#d9d0b0', '#a8b8c0'], LUNCH = ['#f4efe4', '#efe6d0', '#f6f1e8', '#e8efe4', '#f1e8d8', '#dce8f2'];
      var BENTO = ['#e36a5c', '#4f8fc6', '#f0b532', '#6aa860', '#9a6fc0', '#e88aa0'], NAP = ['#f6d6d0', '#d6e6f4', '#fbefc4', '#dcefd2', '#e8dcf2', '#fbe2ea'];
      var TOP = y + 0.645;
      function tsukueOku(t, P, shima) {
        var b = BK[P.muki], side = [b[1], -b[0]], yoko = P.muki === 'e' || P.muki === 'w', u = P.u, v = P.v, ry = shima ? 0 : t.ry;
        var x = px(u), z = pz(v);
        k.box(x, y + 0.62, z, yoko ? 0.45 : 0.65, 0.025, yoko ? 0.65 : 0.45, { ry: ry, c: '#e8d3a8', t: 'g_tsukue', ts: 0.6, sita: 0.1, kage: 0.22 });
        if (SAI) SAI.tsukue(k, P, t, y, ry);
        bx(k, u + b[0] * 0.02 - (yoko ? 0.18 : 0.3), u + b[0] * 0.02 + (yoko ? 0.18 : 0.3), v + b[1] * 0.02 - (yoko ? 0.3 : 0.18), v + b[1] * 0.02 + (yoko ? 0.3 : 0.18), y + 0.455, y + 0.545, { c: '#a9b0b3', sita: 0.1 });
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { var du = q[0] * (yoko ? 0.19 : 0.29), dv = q[1] * (yoko ? 0.29 : 0.19); bx(k, u + du - 0.0125, u + du + 0.0125, v + dv - 0.0125, v + dv + 0.0125, y, y + 0.62, { c: '#8d969a', sita: 0 }); });
        var cu = u + b[0] * t.isu + side[0] * t.isuRy * 0.2, cv = v + b[1] * t.isu + side[1] * t.isuRy * 0.2, ix = px(cu), iz = pz(cv), iry = t.isuRy + (yoko ? Math.PI / 2 : 0);
        k.box(ix, y + 0.36, iz, 0.38, 0.025, 0.35, { ry: iry, c: '#d6b98a', sita: 0.1, kage: 0.18 });
        bx(k, cu + b[0] * 0.17 - (yoko ? 0.01 : 0.18), cu + b[0] * 0.17 + (yoko ? 0.01 : 0.18), cv + b[1] * 0.17 - (yoko ? 0.18 : 0.01), cv + b[1] * 0.17 + (yoko ? 0.18 : 0.01), y + 0.4, y + 0.6, { c: '#d6b98a', sita: 0.1 });
        [[-0.17, -0.15], [0.17, -0.15], [-0.17, 0.15], [0.17, 0.15]].forEach(function (q) { bx(k, cu + q[0] - 0.011, cu + q[0] + 0.011, cv + q[1] - 0.011, cv + q[1] + 0.011, y, y + 0.36, { c: '#8d969a', sita: 0 }); });
        if (SAI) SAI.isu(k, cu, cv, y);
        var hu = u + side[0] * (yoko ? 0.25 : 0.345), hv = v + side[1] * (yoko ? 0.345 : 0.25), lu = u - side[0] * (yoko ? 0.25 : 0.345), lv = v - side[1] * (yoko ? 0.345 : 0.25);
        if (t.kaban) BU.kinchaku(k, hu, hv, y + 0.54, { w: 0.27, h: 0.36, t: 0.03, c: GYM[t.iro % 6], cord: 0.07, yoko: yoko, saibu: !!SAI });
        if (!shima) {
          BU.kinchaku(k, lu - b[0] * 0.08, lv - b[1] * 0.08, y + 0.46, { w: 0.2, h: 0.25, t: 0.025, c: LUNCH[(t.iro + 2) % 6], cord: 0.07, yoko: yoko, saibu: !!SAI });
          if (t.mono < 0.25) k.box(x + 0.1, TOP, z, 0.21, 0.02, 0.28, { ry: t.ry + 0.2, c: ['#4f8fc6', '#e36a5c', '#6aa860'][(t.mono * 12 | 0) % 3] });
          else if (t.mono < 0.4) k.box(x - 0.12, TOP, z + 0.08, 0.18, 0.035, 0.06, { ry: t.ry - 0.3, c: '#f0b532' });
        }
      }
      function ue(t, P, s, f, hs, hf, y0, y1, o) {
        var b = BK[P.muki], side = [b[1], -b[0]], cu = P.u - b[0] * 0.04 + side[0] * s + b[0] * f, cv = P.v - b[1] * 0.04 + side[1] * s + b[1] * f;
        var hu = Math.abs(side[0]) * hs + Math.abs(b[0]) * hf, hv = Math.abs(side[1]) * hs + Math.abs(b[1]) * hf;
        bx(k, cu - hu, cu + hu, cv - hv, cv + hv, y0, y1, o);
      }
      function ueMaru(t, P, s, f, r, h, o) {
        var b = BK[P.muki], side = [b[1], -b[0]], cu = P.u - b[0] * 0.04 + side[0] * s + b[0] * f, cv = P.v - b[1] * 0.04 + side[1] * s + b[1] * f;
        k.tsutsu(px(cu), TOP + 0.012, pz(cv), r, h, o);
      }
      function kyuushokuOku(t, P) {
        ue(t, P, 0, 0, 0.21, 0.16, TOP, TOP + 0.003, { c: NAP[t.iro], sita: 0 });
        ue(t, P, 0, 0, 0.19, 0.14, TOP + 0.003, TOP + 0.012, { c: '#a9d3b0', sita: 0.06 });
        ueMaru(t, P, -0.085, 0.06, 0.048, 0.045, { c: '#f6f2e6', ct: '#fbfaf6', n: 6, sita: 0.1 });
        ueMaru(t, P, 0.085, 0.06, 0.046, 0.04, { c: '#e9a85a', ct: '#c98a52', n: 6, sita: 0.1 });
        ue(t, P, -0.035, -0.07, 0.075, 0.045, TOP + 0.012, TOP + 0.024, { c: '#fbfaf4', sita: 0.08 });
        ue(t, P, -0.035, -0.07, 0.045, 0.028, TOP + 0.024, TOP + 0.04, { c: '#c47a3c', sita: 0.12 });
        ue(t, P, 0.12, -0.075, 0.027, 0.027, TOP + 0.012, TOP + 0.102, { c: '#fbfbf8', sita: 0.12 });
        ue(t, P, 0.12, -0.075, 0.028, 0.028, TOP + 0.102, TOP + 0.118, { c: '#3f78b8', sita: 0.05 });
        ue(t, P, 0, 0.122, 0.1, 0.007, TOP + 0.012, TOP + 0.02, { c: ['#5a7aa8', '#c0506a', '#6a8f4a'][t.iro % 3], sita: 0 });
      }
      function bentouOku(t, P) {
        ue(t, P, 0, 0, 0.16, 0.15, TOP, TOP + 0.003, { c: NAP[t.iro], sita: 0 });
        ue(t, P, 0, 0, 0.09, 0.06, TOP + 0.003, TOP + 0.053, { c: BENTO[t.iro], sita: 0.08 });
        ue(t, P, 0, 0, 0.085, 0.055, TOP + 0.053, TOP + 0.056, { c: '#fbfaf4' });
        ue(t, P, 0.13, 0, 0.012, 0.09, TOP + 0.003, TOP + 0.021, { c: ['#5a7aa8', '#c0506a', '#6a8f4a'][t.iro % 3] });
      }
      var SEKI = tsukueList();
      k.kawari('!kyuushoku&!obentou'); SEKI.forEach(function (t) { tsukueOku(t, t.mae, false); });
      k.kawari('kyuushoku|obentou'); SEKI.forEach(function (t) { tsukueOku(t, t.shima, true); });
      k.kawari('kyuushoku&!obentou'); SEKI.forEach(function (t) { kyuushokuOku(t, t.shima); });
      (function () {
        var u0 = 6.35, u1 = 8.15, v0d = 9.05, v1d = 9.5, H = y + 0.8;
        bx(k, u0, u1, v0d, v1d, H - 0.03, H, { c: '#f4f4f0', sita: 0.08, kage: 0.22 });
        bx(k, u0 + 0.05, u1 - 0.05, v0d + 0.03, v1d - 0.03, y + 0.2, y + 0.22, { c: '#c9ced0', sita: 0.1 });
        [[u0 + 0.04, v0d + 0.03], [u1 - 0.04, v0d + 0.03], [u0 + 0.04, v1d - 0.03], [u1 - 0.04, v1d - 0.03]].forEach(function (q) { bx(k, q[0] - 0.015, q[0] + 0.015, q[1] - 0.015, q[1] + 0.015, y, H - 0.03, { c: '#9aa3a6', sita: 0 }); });
        [6.6, 6.95, 7.3].forEach(function (cu, i) {
          k.tsutsu(px(cu), H, pz(9.27), 0.15, 0.24, { c: '#c7ccd0', n: 10, sita: 0.18 });
          k.tsutsu(px(cu), H + 0.24, pz(9.27), 0.155, 0.025, { c: '#b3b9bd', n: 10, sita: 0.1 });
          bx(k, cu - 0.03, cu + 0.03, 9.26, 9.28, H + 0.265, H + 0.29, { c: '#8f979b', sita: 0 });
        });
        bx(k, 7.55, 7.95, 9.1, 9.42, H, H + 0.17, { c: '#e6eef2', sita: 0.12 });
        bx(k, 7.58, 7.92, 9.13, 9.39, H + 0.17, H + 0.19, { c: '#fbfaf6', sita: 0 });
        bx(k, 8.0, 8.12, 9.1, 9.42, H, H + 0.14, { c: '#a9d3b0', sita: 0.1 });
        bx(k, 6.45, 6.85, 9.1, 9.42, y + 0.22, y + 0.42, { c: '#2f6fb0', sita: 0.15 });
        bx(k, 6.48, 6.82, 9.13, 9.39, y + 0.42, y + 0.44, { c: '#fbfbf8', sita: 0 });
        bx(k, 7.2, 7.75, 9.1, 9.42, y + 0.22, y + 0.34, { c: '#fbfbf8', sita: 0.06 });
        bx(k, 7.25, 7.7, 9.14, 9.38, y + 0.34, y + 0.37, { c: '#f2f2ee', sita: 0 });
      })();
      k.kawari('obentou'); SEKI.forEach(function (t) { bentouOku(t, t.shima); });
      k.kawari();
    })();
    (function () {
      var k = kK, y = F3, v0 = 41.075, v1 = 56.925;
      yuka(k, uE, uRc, v0, v1, y, 'g_yuka_ki');
      bx(k, 5.25, 8.6, 54.0, 56.45, y, y + 0.012, { t: 'g_carpet', c: '#ffffff', sita: 0 });
      tenjou(k, uE, uRc, v0, v1, y + CH);
      var W = [[41.3, 48.75], [49.25, 56.7]], wy0 = y + 0.85, wy1 = y + 2.7;
      kabe(k, 'v', uE, v0, v1, y, y + CH, W.map(function (q) { return [q[0], q[1], wy0, wy1]; }));
      W.forEach(function (q) {
        bx(k, 1.2, uE + 0.04, q[0], q[1], wy0 - 0.04, wy0, { c: '#e8e4da', sita: 0 });
        bx(k, 1.2, uE, q[0], q[1], wy1, wy1 + 0.02, { c: '#f0ece2', sita: 0 });
        var n = 4, sen = []; for (var i = 1; i < n; i++) sen.push(q[0] + (q[1] - q[0]) * i / n);
        waku(k, 'v', 1.33, q[0], q[1], wy0, wy1, 0.06, { ranma: y + DOOR + 0.02, sen: sen });
        garasu(k, 'v', 1.31, q[0], q[1], wy0, wy1);
        [[q[0] - 0.05, q[0] + 0.45], [q[1] - 0.45, q[1] + 0.05]].forEach(function (c) { bx(k, 1.5, 1.58, c[0], c[1], wy0 - 0.08, wy1 + 0.04, { t: 'g_curtain', ts: [0.5, 1.0], c: '#e4eed4', sita: 0.12 }); });
      });
      bx(k, 1.52, 1.56, 41.2, 56.8, wy1 + 0.04, wy1 + 0.08, { c: '#d9dcdc', sita: 0 });
      bx(k, uE, 1.95, 41.5, 56.5, y + 0.7, y + 0.74, { c: '#dcc094', sita: 0.1 });
      bx(k, uE, 1.6, 41.5, 56.5, y, y + 0.7, { c: '#e9dfca', sita: 0.1 });
      function tana(u0, u1, v0b, v1b, h, men) {
        bx(k, u0, u1, v0b, v1b, y, y + h, { t: { f: men === 'f' ? 'g_hondana' : 'g_koshi', k: men === 'k' ? 'g_hondana' : 'g_koshi', s: 'g_koshi', t: 'g_koshi' }, ts: [0.9, 0.7], c: '#ffffff', sita: 0.1, kage: 0.2 });
      }
      function tanaT(u0, u1, v0b, v1b, men) {
        bx(k, u0, u1, v0b, v1b, y, y + 2.3, { t: { f: men === 'f' ? 'g_hondana' : 'g_koshi', k: men === 'k' ? 'g_hondana' : 'g_koshi', s: 'g_koshi', t: 'g_koshi' }, ts: [0.9, 0.767], c: '#ffffff', sita: 0.1, kage: 0.2 });
      }
      tanaT(1.95, 7.4, 41.08, 41.45, 'k');
      tanaT(1.95, 7.2, 56.55, v1, 'f');
      [[3.4, 46.6], [6.4, 46.6]].forEach(function (t) {
        bx(k, t[0] - 0.9, t[0] + 0.9, t[1] - 0.45, t[1] + 0.45, y + 0.66, y + 0.7, { c: '#dcc094', sita: 0.1, kage: 0.25 });
        [[-0.8, -0.38], [0.8, -0.38], [-0.8, 0.38], [0.8, 0.38]].forEach(function (q) { bx(k, t[0] + q[0] - 0.03, t[0] + q[0] + 0.03, t[1] + q[1] - 0.03, t[1] + q[1] + 0.03, y, y + 0.66, { c: '#a68a62' }); });
        [-0.6, 0, 0.6].forEach(function (du) { [-0.7, 0.7].forEach(function (dv) {
          var cu = t[0] + du + (R() - 0.5) * 0.06, cv = t[1] + dv + (R() - 0.5) * 0.1;
          bx(k, cu - 0.18, cu + 0.18, cv - 0.17, cv + 0.17, y + 0.38, y + 0.41, { c: '#d6b98a', sita: 0.1 });
          bx(k, cu - 0.17, cu + 0.17, cv + (dv > 0 ? 0.15 : -0.17), cv + (dv > 0 ? 0.17 : -0.15), y + 0.41, y + 0.72, { c: '#d6b98a', sita: 0.1 });
          [[-0.15, -0.14], [0.15, -0.14], [-0.15, 0.14], [0.15, 0.14]].forEach(function (q) { bx(k, cu + q[0] - 0.012, cu + q[0] + 0.012, cv + q[1] - 0.012, cv + q[1] + 0.012, y, y + 0.38, { c: '#8d969a' }); });
        }); });
      });
      bx(k, 3.0, 3.25, 46.4, 46.75, y + 0.7, y + 0.76, { c: '#e07a4a', sita: 0.1 }); bx(k, 3.01, 3.24, 46.405, 46.745, y + 0.703, y + 0.757, { c: '#fbf6ea', sita: 0 });
      bx(k, 7.5, 8.95, 43.4, 44.1, y, y + 1.0, { t: { s: 'g_koshi', t: 'g_yuka_ki' }, c: '#ffffff', sita: 0.1, kage: 0.25 });
      kabe(k, 'u', v0, uE, uRc, y, y + CH, null);
      kabe(k, 'u', v1, uE, uRc, y, y + CH, null);
      ita(k, 8.2, v1 - 0.03, y + 1.35, 0.9, 1.2, 's', { t: 'g_keiji1', uv: [[0.4, 0], [0.75, 0], [0.75, 1], [0.4, 1]] });
      var dd = [[41.5, 42.6], [55.4, 56.5]];
      kabe(k, 'v', uRc, v0, v1, y, y + CH, [[41.5, 42.6, y, y + DOOR], [43.0, 47.0, y + 1.0, y + DOOR], [55.4, 56.5, y, y + DOOR]]);
      dd.forEach(function (d) { waku(k, 'v', 9.2, d[0], d[1], y, y + DOOR, 0.2, { c: '#c9a77c' }); });
      [[43.0, 47.0]].forEach(function (q) { waku(k, 'v', 9.2, q[0], q[1], y + 1.0, y + DOOR, 0.2, { c: '#c9a77c', shita: true, sen: [(q[0] + q[1]) / 2] }); garasu(k, 'v', 9.2, q[0], q[1], y + 1.0, y + DOOR); });
      [[42.62, 43.7], [54.3, 55.38]].forEach(function (q) { bx(k, 9.07, 9.11, q[0], q[1], y + 0.01, y + DOOR - 0.02, { t: { s: 'g_to', e: 'g_to', w: 'g_to' }, fit: true, c: '#ffffff', sita: 0.05 }); });
      [6.0, 3.6].forEach(function (u) { [43.5, 46.8, 50.1, 53.4].forEach(function (v) { var kp = keikou(k, u, v, y + CH, 1.2, 'tosho', 'v'); if (SAI) SAI.keikou(k, kp[0], kp[1], y + CH, 1.2); }); });
      if (SAI) SAI.toshoshitsu(k, y);
    })();
    function rouka(f, k, swn) {
      var y = yf(f), v0 = 8.0, v1 = 56.925, SR = (SAI && (f === 3 || f === 2)) ? SAI : null, toMae = [];
      yuka(k, uRr, uWin, v0, v1, y, 'g_yuka_rouka');
      tenjou(k, uRr, uWin, v0, v1, y + CH);
      for (var lv = 10; lv < 56; lv += 4) keikou(k, 11.5, lv, y + CH, 1.2, swn, 'u');
      var holes = [], parts = [];
      L.heya.forEach(function (r) {
        if (r['階'] !== f || r.v[1] <= 8 || r.v[0] >= 57) return;
        var a = Math.max(r.v[0], 8), b = Math.min(r.v[1], 57), hairu = !!r['入る'];
        if (r['種類'] === 'トイレ') {
          [[a + 0.8, a + 1.8], [b - 1.8, b - 0.8]].forEach(function (d, ii) {
            if (hairu) holes.push([d[0], d[1], y, y + DOOR]);
            else ita(k, uRr + 0.01, (d[0] + d[1]) / 2, y, 1.0, DOOR, 'w', { t: 'g_to_kumori' });
            waku(k, 'v', uRr + 0.02, d[0], d[1], y, y + DOOR, 0.05, { c: '#c9a77c' });
            ita(k, uRr + 0.02, (d[0] + d[1]) / 2, y + DOOR + 0.12, 0.34, 0.24, 'w', { c: ii ? '#e36a5c' : '#3f78b8' });
          });
          ita(k, uRr + 0.02, (a + b) / 2, y + 1.15, 1.9, 0.72, 'w', { t: 'g_dayori', uv: [[0, 0.3], [1, 0.3], [1, 0.75], [0, 0.75]] });
          ita(k, uRr + 0.02, (a + b) / 2, y + 2.0, 2.6, 0.48, 'w', { t: 'g_getsu' });
          return;
        }
        var D = L.doors(r), m = (a + b) / 2;
        if (hairu) {
          D.forEach(function (d) { holes.push([d[0], d[1], y, y + DOOR]); });
          if (SR && r['種類'] !== '図書室') {
            D.forEach(function (d) { toMae.push(d); });
            SR.roukaTo(k, y, D);
            if (D.length > 1) { SR.roukaSuri(k, D[0][1] + 0.25, D[1][0] - 0.25, y + 1.0, y + DOOR, true); SR.keijiban(k, m - 1.3, m + 1.3, y + 0.22, y + 0.92, (m | 0) % 7); }
            SR.roukaSuri(k, a + 0.4, b - 0.4, y + 2.2, y + 2.75, false);
          }
          if (r['種類'] === '図書室') {
            holes.push([43.0, 47.0, y + 1.0, y + DOOR]);
            bx(k, uRr, uRr + 0.025, 51.05, 54.45, y + 0.98, y + 1.97, { c: '#b89466', sita: 0.08 });
            ita(k, uRr + 0.027, 52.75, y + 1.02, 3.3, 0.91, 'w', { t: 'g_keiji2', uv: [[0, 0], [0.75, 0], [0.75, 1], [0, 1]] });
          }
          else { if (D.length > 1) holes.push([D[0][1] + 0.25, D[1][0] - 0.25, y + 1.0, y + DOOR]); holes.push([a + 0.4, b - 0.4, y + 2.2, y + 2.75]); }
          parts.push(r);
        } else {
          D.forEach(function (d) {
            ita(k, uRr + 0.01, (d[0] + d[1]) / 2, y, d[1] - d[0], DOOR, 'w', { t: 'g_to_kumori' });
            waku(k, 'v', uRr + 0.02, d[0], d[1], y, y + DOOR, 0.05, { c: '#c9a77c' });
          });
          var wa = D[0][1] + 0.25, wb = D.length > 1 ? D[1][0] - 0.25 : wa;
          if (wb - wa > 1) {
            ita(k, uRr + 0.01, (wa + wb) / 2, y + 1.0, wb - wa, DOOR - 1.0, 'w', { t: 'g_kumori', ts: 0.5 });
            waku(k, 'v', uRr + 0.02, wa, wb, y + 1.0, y + DOOR, 0.05, { c: '#c9a77c', shita: true, sen: [(wa + wb) / 2] });
            ita(k, uRr + 0.012, (wa + wb) / 2, y + 0.3, Math.min(2.6, wb - wa), 0.62, 'w', { t: ['g_keiji1', 'g_keiji2', 'g_keiji3'][(m | 0) % 3], uv: [[0, 0], [0.7, 0], [0.7, 1], [0, 1]] });
          }
          ita(k, uRr + 0.01, m, y + 2.2, b - a - 0.8, 0.55, 'w', { t: 'g_kumori', ts: 0.5 });
        }
        var fn = 'g_fuda_' + (r['札'] || r['名前']);
        if (A.r[fn]) {
          bx(k, uRr, uRr + 0.62, D[0][0] - 0.02, D[0][0] + 0.02, y + 2.3, y + 2.32, { c: '#cfd4d6' });
          ita(k, uRr + 0.32, D[0][0] + 0.022, y + 2.33, 0.6, 0.17, 'n', { t: fn });
          ita(k, uRr + 0.32, D[0][0] - 0.022, y + 2.33, 0.6, 0.17, 's', { t: fn });
          if (SR) SR.fudaBou(k, D[0][0], y);
        }
      });
      kabe(k, 'v', uRr, v0, v1, y, y + CH, holes, { koshi: 0 });
      if (SR) SR.roukaYuka(k, uRr, uWin, v0, v1, y, toMae);
      parts.forEach(function (r) {
      });
      var wh = [];
      for (var v5 = 8.3; v5 < 57 - 0.5; v5 += 3.25) {
        var v6 = Math.min(v5 + 2.9, 56.7), toire = (v5 < L.tou[1] && v6 > L.tou[0]);
        if (toire) wh.push([v5 + 0.4, v6 - 0.4, y + 1.6, y + 2.4, 1]); else wh.push([v5, v6, y + 0.9, y + 2.7, 0]);
      }
      kabe(k, 'v', uWin, v0, v1, y, y + CH, wh.map(function (q) { return [q[0], q[1], q[2], q[3]]; }));
      wh.forEach(function (q) {
        bx(k, uWin - 0.04, 14.0, q[0], q[1], q[2] - 0.04, q[2], { c: '#e8e4da', sita: 0 });
        bx(k, uWin, 14.0, q[0], q[1], q[3], q[3] + 0.02, { c: '#f0ece2', sita: 0 });
        waku(k, 'v', 13.87, q[0], q[1], q[2], q[3], 0.06, { ranma: q[4] ? null : y + DOOR + 0.02, sen: [(q[0] + q[1]) / 2] });
        garasu(k, 'v', 13.89, q[0], q[1], q[2], q[3]);
        if (SR && !q[4]) SR.roukaMadoKagi(k, y, q[0], q[1]);
        if (q[4]) ita(k, 13.9, (q[0] + q[1]) / 2, q[2], q[1] - q[0], q[3] - q[2], 'w', { t: 'g_kumori', ts: 0.5 });
      });
      var s0 = 25.6, s1 = 31.4;
      bx(k, 13.15, uWin, s0, s1, y, y + 0.72, { c: '#e9e7e0', sita: 0.12, kage: 0.2 });
      bx(k, 13.12, uWin, s0, s1, y + 0.72, y + 0.82, { c: '#cdd3d5', sita: 0 });
      if (SR) SR.tearai(k, y, s0, s1);
      for (var j = 0; j < (SR ? 0 : 6); j++) {
        var sv = s0 + 0.5 + j * (s1 - s0 - 1) / 5;
        bx(k, 13.3, 13.65, sv - 0.2, sv + 0.2, y + 0.79, y + 0.81, { c: '#9aa3a6', sita: 0 });
        bx(k, 13.62, 13.68, sv - 0.02, sv + 0.02, y + 0.82, y + 1.0, { c: '#c7ccce' }); bx(k, 13.5, 13.68, sv - 0.02, sv + 0.02, y + 0.98, y + 1.01, { c: '#c7ccce' });
        if (j % 2 === 0) bx(k, 13.66, 13.72, sv + 0.12, sv + 0.22, y + 0.9, y + 1.05, { c: '#f2d24a' });
      }
      ita(k, uWin - 0.02, 28.5, y + 1.2, 1.8, 0.35, 'e', { c: '#d4ecf5' });
      ita(k, uRr + 0.02, 33.6, y + 0.85, 0.5, 0.65, 'w', { t: 'g_shoukasen' });
      k.tsutsu(px(9.5), y, pz(34.3), 0.08, 0.5, { c: '#d2453c', n: 10 });
      bx(k, 9.42, 9.58, 34.22, 34.38, y + 0.5, y + 0.58, { c: '#3a3f44' });
      if (SR) { SR.shoukaki(k, y, 9.5, 34.3); SR.zoukin(k, y, 22.7); }
      kabe(k, 'u', v1, uRr, uWin, y, y + CH, [[10.0, 13.2, y, y + 2.3]]);
      if (SR) SR.boukaKiiro(k, y, v1);
      boukaAke(k, v1, y, -1);
      ita(k, 11.6, v1 - 0.02, y + 2.42, 0.6, 0.3, 's', { t: 'g_hijou', e: sw('hijou') });
      ita(k, 11.6, v1 + 0.02, y + 2.42, 0.6, 0.3, 'n', { t: 'g_hijou', e: sw('hijou') });
      if (!SAI) [9.6, 11.0, 12.4].forEach(function (v) { k.men(px(12.8), y + 0.004, pz(v), 0.32, 0.32, { muki: 'u', t: 'g_ashiato', mat: 'tr', a: 0.9 }); });
    }
    rouka(3, kR3, 'rouka3');
    rouka(1, kF1, 'rouka1');
    kR3.bit = B.r2; (function () { var ek = akariKaku(kR3, sw('rouka2')); rouka(2, kR3, 'rouka3'); ek(); })(); kR3.bit = B.r3;
    (function () {
      var k = kF1, y = F1;
      bx(k, 9.28, 9.75, 17.9, 20.3, y, y + 0.9, { c: '#c9a77c', sita: 0.1 });
      bx(k, 9.3, 9.73, 17.92, 20.28, y + 0.9, y + 1.8, { c: '#e4f1f6', mat: 'tr', a: 0.25 });
      bx(k, 9.28, 9.75, 17.9, 20.3, y + 1.8, y + 1.86, { c: '#c9a77c' });
      [18.3, 18.8, 19.4, 19.9].forEach(function (v, i) { k.tsutsu(px(9.5), y + 0.9 + (i % 2) * 0.45, pz(v), 0.06, 0.24, { r2: 0.1, c: '#d9b24c', n: 10 }); });
    })();
    (function () {
      var k = kF1, y = F1, v0 = 0.25, v1 = 7.925;
      yuka(k, uE, 9.3, v0, v1, y, 'g_yuka_tile');
      tenjou(k, uE, 9.3, v0, v1, y + CH);
      [2.5, 5.3, 8.1].forEach(function (u) { [2.0, 5.6].forEach(function (v) { keikou(k, u, v, y + CH, 1.2, 'shou', 'u'); }); });
      kabe(k, 'u', v0, uE, 9.3, y, y + CH, [[2.0, 8.6, y, y + 2.85]]);
      bx(k, 2.0, 8.6, 0, v0, y + 2.85, y + 2.87, { c: '#f0ece2', sita: 0 });
      var sen = []; for (var i = 1; i < 6; i++) sen.push(2.0 + 6.6 * i / 6);
      waku(k, 'u', 0.12, 2.0, 8.6, y, y + 2.85, 0.1, { c: '#b9c0c4', ranma: y + 2.24, sen: sen });
      garasu(k, 'u', 0.16, 2.0, 8.6, y, y + 2.85);
      kabe(k, 'v', uE, v0, v1, y, y + CH, [[4.4, 7.2, y, y + 2.3]]);
      waku(k, 'v', 1.3, 4.4, 7.2, y, y + 2.3, 0.1, { c: '#b9c0c4', ranma: y + 1.99, sen: [5.8] });
      garasu(k, 'v', 1.33, 4.4, 7.2, y, y + 2.3);
      bx(k, 1.2, uE, 4.4, 7.2, y + 2.3, y + 2.32, { c: '#f0ece2', sita: 0 });
      kabe(k, 'u', v1, uE, 9.2, y, y + CH, null);
      ita(k, 4.2, v1 - 0.02, y + 1.75, 2.6, 0.48, 's', { t: 'g_getsu' });
      ita(k, 6.6, v1 - 0.02, y + 1.0, 0.8, 1.0, 's', { t: 'g_dayori' });
      ita(k, 2.4, v1 - 0.02, y + 1.0, 1.2, 0.5, 's', { t: 'g_keiji3', uv: [[0.2, 0], [0.6, 0], [0.6, 1], [0.2, 1]] });
      var GETA = [['g_getabako_ao', 'g_getabako_aka'], ['g_getabako_midori', 'g_getabako_ao'], ['g_getabako_aka', 'g_getabako_midori']];
      if (SAI) GETA = GETA.map(function (q) { return q.map(function (n) { return n.replace('g_getabako', 'gs_getabako'); }); });
      [3.2, 5.4, 7.6].forEach(function (u, ui) {
        bx(k, u - 0.35, u + 0.35, 2.4, 6.0, y, y + 1.5, { t: { r: GETA[ui][0], l: GETA[ui][1], s: 'g_koshi', t: 'shiro' }, fit: 'rl', c: '#ffffff', sita: 0.1, kage: 0.22 });
        bx(k, u - 0.37, u + 0.37, 2.38, 6.02, y + 1.5, y + 1.53, { c: '#bfc6c7', sita: 0 });
      });
      for (var s = 0; s < 4; s++) bx(k, 2.0 + s * 1.75, 3.65 + s * 1.75, 6.2, 6.95, y, y + 0.06, { t: 'g_sunoko', ts: 0.5, c: '#ffffff', sita: 0.2 });
      [[1.75, 0.8], [8.85, 0.8]].forEach(function (q) {
        if (SAI) { SAI.kasaTate(k, y, q[0], q[1]); return; }
        bx(k, q[0] - 0.22, q[0] + 0.22, q[1] - 0.35, q[1] + 0.35, y, y + 0.55, { c: '#aeb6b9', sita: 0.1 });
        for (var u2 = 0; u2 < 4; u2++) bx(k, q[0] - 0.12 + (u2 % 2) * 0.2, q[0] - 0.09 + (u2 % 2) * 0.2, q[1] - 0.25 + u2 * 0.15, q[1] - 0.22 + u2 * 0.15, y + 0.1, y + 0.85, { c: ['#e36a5c', '#3f78b8', '#f0b532', '#6aa860'][u2] });
      });
      if (SAI) { SAI.shoukouguchiSa(k, y); SAI.surippa(k, y); SAI.sotoGutsu(k, y); }
      else {
        bx(k, 1.47, 1.85, 7.25, 7.9, y, y + 1.0, { c: '#c9a77c', sita: 0.1 });
        [0.25, 0.5, 0.75].forEach(function (h, i) { bx(k, 1.5, 1.8, 7.3, 7.85, y + h, y + h + 0.05, { c: ['#4f8fc6', '#6aa860', '#c0506a'][i] }); });
      }
    })();
    (function () {
      var k = kKai, KA = L.kaidan.A || {}, n1 = KA['段'] || 12, vb = KA['段の下の v'] || 5.4, tr = KA['踏面'] || 0.27;
      var l1 = KA['のぼり1の u'] || [12.3, 13.85], l2 = KA['のぼり2の u'] || [10.6, 12.15];
      var top = yRF + 2.8, uEk = 9.275;
      function kaidan(yb, rise, n, tread) {
        var vt = vb - n * tread, h = rise / 2, r1 = h / n;
        for (var s = 0; s < n; s++) {
          var a = vb - s * tread, b = vb - (s + 1) * tread;
          bx(k, l1[0], l1[1] - 0.1, b, a, yb + s * r1 - 0.2, yb + (s + 1) * r1, { t: { t: 'g_kaidan', s: 'g_kabe' }, c: '#ffffff', fc: { f: '#e4e2da', k: '#e4e2da' }, sita: 0.15 });
          bx(k, l1[0], l1[1] - 0.1, b, b + 0.04, yb + (s + 1) * r1, yb + (s + 1) * r1 + 0.006, { c: '#5f8a6a', sita: 0 });
          if (SAI) bx(k, l1[0], l1[1] - 0.1, a, a + 0.008, yb + (s + 1) * r1 - 0.03, yb + (s + 1) * r1, { c: '#5f8a6a', sita: 0 });
          var c2 = vt + s * tread, d2 = vt + (s + 1) * tread;
          bx(k, l2[0], l2[1], c2, d2, yb + h + s * r1 - 0.2, yb + h + (s + 1) * r1, { t: { t: 'g_kaidan', s: 'g_kabe' }, c: '#ffffff', fc: { f: '#e4e2da', k: '#e4e2da' }, sita: 0.15 });
          bx(k, l2[0], l2[1], d2 - 0.04, d2, yb + h + (s + 1) * r1, yb + h + (s + 1) * r1 + 0.006, { c: '#5f8a6a', sita: 0 });
          if (SAI) bx(k, l2[0], l2[1], c2 - 0.008, c2, yb + h + (s + 1) * r1 - 0.03, yb + h + (s + 1) * r1, { c: '#5f8a6a', sita: 0 });
        }
        naname(k, l1[0], l1[1] - 0.1, vb, yb - 0.25, vt, yb + h - 0.25, 0.12, { c: '#f2eee4', sita: 0 });
        naname(k, l2[0], l2[1], vt, yb + h - 0.25, vb, yb + rise - 0.25, 0.12, { c: '#f2eee4', sita: 0 });
        bx(k, l2[0] - 0.1, uWin, 0.25, vt, yb + h - 0.22, yb + h, { t: { t: 'g_kaidan', s: 'g_kabe' }, c: '#ffffff', sita: 0.1 });
        if (SAI) bx(k, uEk, l2[0] - 0.1, 0.25, vt, yb + h - 0.22, yb + h, { t: { t: 'g_kaidan', s: 'g_kabe' }, c: '#ffffff', sita: 0.1 });
        [0.62, 0.82].forEach(function (hh) {
          naname(k, uWin - 0.07, uWin - 0.03, vb, yb + hh, vt, yb + h + hh, 0.04, { c: '#c9a77c' });
          naname(k, l2[1] - 0.07, l2[1] - 0.03, vt, yb + h + hh, vb, yb + rise + hh, 0.04, { c: '#c9a77c' });
          naname(k, l1[0] + 0.03, l1[0] + 0.07, vb, yb + hh, vt, yb + h + hh, 0.04, { c: '#c9a77c' });
        });
        if (SAI) SAI.kaidanA(k, { yb: yb, h: h, vb: vb, vt: vt, uWin: uWin, l1: l1, l2: l2 });
      }
      kaidan(F1, FH, n1, tr); kaidan(F2, FH, n1, tr);
      var nR = KA['屋上への段'] || 14; kaidan(F3, yRF - F3, nR, (vb - 0.15 - 2.0) / nR);
      [[F1, FH], [F2, FH]].forEach(function (q) {
        var yb = q[0], rise = q[1], vt2 = vb - n1 * tr, hh = rise / 2, sl = hh / (vb - vt2);
        function y2(v) { return yb + hh + (v - vt2) * sl; }
        function y1(v) { return yb + (vb - v) * sl; }
        naname(k, l2[1] - 0.03, l2[1] + 0.002, vt2, yb + hh + 0.95, vb, yb + rise + 0.95, 0.14, { c: '#a9c8b8', sita: 0 });
        naname(k, l1[0] - 0.002, l1[0] + 0.03, vb, yb + 0.95, vt2, yb + hh + 0.95, 0.14, { c: '#a9c8b8', sita: 0 });
        ita(k, l2[1] - 0.014, 3.3, y2(3.3) + 1.2, 0.62, 0.78, 'e', { t: 'g_dayori' });
        ita(k, l2[1] - 0.014, 4.6, y2(4.6) + 1.25, 0.9, 0.67, 'e', { t: 'g_kakari' });
        ita(k, l1[0] + 0.014, 3.5, y1(3.5) + 1.25, 1.1, 0.21, 'w', { t: 'g_getsu' });
        ita(k, l1[0] + 0.014, 4.6, y1(4.6) + 1.1, 0.55, 0.69, 'w', { t: 'g_keiji2', c: '#ffffff', fit: true, uv: [[0.0, 0], [0.3, 0], [0.3, 1], [0, 1]] });
      });
      (function () {
        var y2f = yf(2);
        bx(k, uWin - 0.045, uWin - 0.005, 5.5, 6.5, y2f + 0.95, y2f + 1.95, { c: '#c9a06a', sita: 0 });
        ita(k, uWin - 0.05, 5.78, y2f + 1.15, 0.5, 0.7, 'e', { t: 'g_dayori' });
        ita(k, uWin - 0.05, 6.25, y2f + 1.2, 0.35, 0.55, 'e', { t: 'g_keiji1', uv: [[0.4, 0], [0.75, 0], [0.75, 1], [0, 1]] });
        bx(k, uWin - 0.16, uWin - 0.02, 7.45, 7.6, y2f + 0.3, y2f + 0.78, { c: '#d94a3a', sita: 0 });
        bx(k, uWin - 0.14, uWin - 0.04, 7.47, 7.58, y2f + 0.78, y2f + 0.88, { c: '#2f3338', sita: 0 });
        bx(k, uWin - 0.03, uWin - 0.005, 7.3, 7.75, y2f + 1.2, y2f + 1.6, { c: '#f1ece0', sita: 0 });
      })();
      function saku(y, u0, u1, v) {
        var rr = '#c9a77c';
        bx(k, u0, u1, v - 0.025, v + 0.025, y + 0.93, y + 0.98, { c: rr, sita: 0.05 });
        bx(k, u0, u1, v - 0.02, v + 0.02, y + 0.5, y + 0.54, { c: rr, sita: 0.05 });
        var n = Math.max(1, Math.round((u1 - u0) / 0.7));
        for (var i = 0; i <= n; i++) { var u = u0 + (u1 - u0) * i / n; bx(k, u - 0.025, u + 0.025, v - 0.025, v + 0.025, y, y + 0.98, { c: rr, sita: 0.05 }); }
      }
      saku(F2, uEk + 0.05, l2[0] - 0.02, vb + 0.05);
      saku(F3, uEk + 0.05, l2[0] - 0.02, vb + 0.05);
      bx(k, l2[1] + 0.0, l1[0], 2.0, vb, F1, top,{ t: 'g_kabe', c: '#f3ecdf', sita: 0 });
      [1, 2, 3].forEach(function (f) {
        var y = yf(f), yn = f < 3 ? yf(f + 1) : yRF;
        yuka(k, uEk, uWin, vb, 8.0, y, 'g_yuka_rouka');
        tenjou(k, uEk, uWin, vb, 8.0, y + CH);
        bx(k, uEk, uWin, vb - 0.02, vb, y + CH, yn, { c: '#f2eee4', sita: 0 });
        if (SAI) SAI.kaidanAsuraBu(k, uEk, uWin, vb, y + CH, yn);
        ita(k, uWin - 0.02, 6.9, y + 1.55, 0.36, 0.36, 'e', { t: 'g_kai_' + ['1F', '2F', '3F'][f - 1] });
        keikou(k, 11.4, 6.7, y + CH, 1.2, 'kai', 'u');
      });
      yuka(k, uEk, uWin, 0.25, vb, F1, 'g_yuka_rouka');
      if (SAI) bx(k, uEk, uEk + 0.2, vb - 0.28, vb - 0.02, F1, yRF, { t: 'g_kabe', c: '#ece4d4', sita: 0.05 });
      var wW = [], wS = [];
      [1, 2, 3].forEach(function (f) { var y = yf(f), lh = y + (f === 3 ? 2.1 : 1.9); wW.push([2.4, 4.9, y + 1.3, y + 2.6]); wS.push([10.8, 13.6, lh + 0.85, lh + 2.25]); });
      if (SAI) [1, 2].forEach(function (f) { var q = wS[f - 1]; q[2] = yf(f) + CH + 0.3; q[3] = q[2] + 1.1; });
      if (!SAI) {
        kabe(k, 'v', uWin, 0.25, 8.0, F1, top, wW, { habaki: false, c: '#f3ecdf' });
        kabe(k, 'u', 0.25, uEk, uWin, F1, top, wS, { habaki: false, c: '#f3ecdf' });
      } else {
        var oW = { habaki: false, c: '#f3ecdf' }, yl = F1, ys = F1;
        wW.forEach(function (q) { kabe(k, 'v', uWin, 0.25, 8.0, yl, q[2], null, oW); kabe(k, 'v', uWin, 0.25, 8.0, q[2], q[3], [[q[0], q[1], q[2], q[3]]], oW); yl = q[3]; });
        kabe(k, 'v', uWin, 0.25, 8.0, yl, top, null, oW);
        wS.forEach(function (q) { kabe(k, 'u', 0.25, uEk, uWin, ys, q[2], null, oW); kabe(k, 'u', 0.25, uEk, uWin, q[2], q[3], [[q[0], q[1], q[2], q[3]]], oW); ys = q[3]; });
        kabe(k, 'u', 0.25, uEk, uWin, ys, top, null, oW);
      }
      wW.forEach(function (q) {
        if (SAI) {
          waku(k, 'v', uWin - 0.025, q[0], q[1], q[2], q[3], 0.05, { sen: [(q[0] + q[1]) / 2], shita: true, c: '#e6e9ea' }); garasu(k, 'v', uWin, q[0], q[1], q[2], q[3]);
          bx(k, uWin - 0.07, uWin + 0.02, q[0] - 0.05, q[1] + 0.05, q[2] - 0.09, q[2] - 0.05, { c: '#e8e4da' });
          return;
        }
        waku(k, 'v', 13.87, q[0], q[1], q[2], q[3], 0.06, { sen: [(q[0] + q[1]) / 2] }); garasu(k, 'v', 13.89, q[0], q[1], q[2], q[3]); bx(k, uWin - 0.04, 14.0, q[0], q[1], q[2] - 0.04, q[2], { c: '#e8e4da' });
      });
      if (SAI) wW.forEach(function (q) { SAI.madoKagi(k, (q[0] + q[1]) / 2, (q[2] + q[3]) / 2 - 0.05); });
      wS.forEach(function (q) {
        if (SAI) {
          waku(k, 'u', 0.275, q[0], q[1], q[2], q[3], 0.05, { sen: [11.7, 12.7], shita: true, c: '#e6e9ea' }); garasu(k, 'u', 0.25, q[0], q[1], q[2], q[3]);
          bx(k, q[0] - 0.05, q[1] + 0.05, 0.22, 0.34, q[2] - 0.09, q[2] - 0.05, { c: '#e8e4da' });
          return;
        }
        waku(k, 'u', 0.12, q[0], q[1], q[2], q[3], 0.06, { sen: [11.7, 12.7] }); garasu(k, 'u', 0.14, q[0], q[1], q[2], q[3]); bx(k, q[0], q[1], 0.0, 0.29, q[2] - 0.04, q[2], { c: '#e8e4da' });
      });
      if (!SAI) kabe(k, 'v', uEk, 0.25, 8.0, F1 + CH, yRF, [[6.0, 7.1, F2, F2 + DOOR], [6.0, 7.1, F3, F3 + DOOR]], { habaki: false });
      else {
        kabe(k, 'v', uEk, 0.25, 8.0, F1 + CH, F3 + 2.2, null, { habaki: false });
        kabe(k, 'v', uEk, 0.25, 8.0, F3 + 2.2, F3 + 2.75, [[0.4, 7.6, F3 + 2.2, F3 + 2.75]], { habaki: false });
        kabe(k, 'v', uEk, 0.25, 8.0, F3 + 2.75, yRF, null, { habaki: false });
        SAI.sukiGarasu(k, 9.195, 0.4, 7.6, F3 + 2.2, F3 + 2.75);
      }
      if (SAI) [F2, F3].forEach(function (y) { bx(k, uEk + 0.011, uEk + 0.05, 6.98, 7.02, y + 0.95, y + 1.05, { c: '#9aa3a8', sita: 0.05 }); bx(k, uEk + 0.011, uEk + 0.03, 6.98, 7.04, y + 0.9, y + 1.1, { c: '#7f898e', sita: 0.05 }); });
      [F2, F3].forEach(function (y) { if (y !== F3 || !N.gakkou6Pasokon || SAI) ita(k, uEk + 0.01, 6.55, y, 1.1, DOOR, 'w', { t: 'g_to_kumori' }); waku(k, 'v', uEk + 0.02, 6.0, 7.1, y, y + DOOR, 0.05, { c: '#c9a77c' }); });
      kabe(k, 'u', 7.925, uEk, uWin, F2, F2 + CH, [[10.0, 13.2, F2, F2 + 2.3]]);
      boukaAke(k, 7.925, F2, 1);
      ita(k, 11.6, 7.905, F2 + 2.42, 0.6, 0.3, 's', { t: 'g_hijou', e: sw('hijou') });
      ita(k, 11.6, 7.945, F2 + 2.42, 0.6, 0.3, 'n', { t: 'g_hijou', e: sw('hijou') });
      [F1, F3].forEach(function (y) { ita(k, 11.6, 8.0, y + 2.55, 0.6, 0.3, 's', { t: 'g_hijou', e: sw('hijou') }); bx(k, 11.3, 11.9, 8.0, 8.05, y + 2.85, y + 3.0, { c: '#e6e8e8' }); });
      var y = yRF;
      yuka(k, 9.7, uWin, vb, 7.5, y, 'g_kaidan');
      tenjou(k, uEk, uWin, 0.25, 7.5, y + 2.8);
      k.men(px((uEk + 9.7) / 2), y, pz(3.85), 9.7 - uEk, 7.25, { muki: 'd', c: '#f2eee4' });
      kabe(k, 'v', 9.7, 0.25, 7.5, y, y + 2.8, null, { habaki: false });
      var akeru = !(HZ.S && HZ.S.byId && HZ.S.byId.kousha && HZ.S.byId.kousha['屋上の戸'] === '閉');
      kabe(k, 'u', 7.5, 9.7, uWin, y, y + 2.8, [[10.6, 12.0, y, y + 2.1]]);
      waku(k, 'u', 7.55, 10.6, 12.0, y, y + 2.1, 0.12, { c: '#9aa6ac' });
      if (!akeru) ita(k, 11.3, 7.48, y, 1.36, 2.08, 'n', { c: '#8fa0a8' });
      ita(k, 12.9, 7.48, y + 1.35, 0.8, 0.3, 's', { t: 'g_okujou' });
      keikou(k, 11.8, 4.0, y + 2.8, 1.0, 'kai', 'u');
    })();
    function hiF(k, u0, u1, v0, v1, y, col, jm, t) { kK.hizashi([[px(u0), y, pz(v0)], [px(u0), y, pz(v1)], [px(u1), y, pz(v1)], [px(u1), y, pz(v0)]], col, jm, t); }
    (function () {
      var y = F3 + 0.005, n = 4, w0 = 8.3, w1 = 15.7, sash = (w1 - w0) / n;
      for (var i = 0; i < n; i++) {
        var a = w0 + i * sash + 0.06, b = a + sash - 0.12;
        hiF(kK, 2.9, 5.4, a + 0.5, b + 0.9, y, '#c48c52', J.asa);
        hiF(kK, 1.5, 2.3, a + 0.15, b + 0.25, y, '#8a7a60', J.hiru);
      }
      [[41.3, 48.75], [49.25, 56.7]].forEach(function (q) { for (var j = 0; j < 4; j++) { var s = (q[1] - q[0]) / 4, a2 = q[0] + j * s + 0.06; hiF(kK, 2.9, 5.0, a2 + 0.5, a2 + s + 0.7, y, '#c48c52', J.asa); hiF(kK, 1.5, 2.2, a2 + 0.15, a2 + s, y, '#8a7a60', J.hiru); } });
      [[3, kR3], [1, kF1]].forEach(function (p) {
        var yy = yf(p[0]) + 0.005;
        for (var v5 = 8.3; v5 < 56.5; v5 += 3.25) {
          if (v5 < L.tou[1] && v5 + 2.9 > L.tou[0]) continue;
          [[v5 + 0.06, v5 + 1.39], [v5 + 1.51, v5 + 2.84]].forEach(function (q) {
            hiF(p[1], 9.3, 12.8, q[0] - 0.9, q[1] - 0.9, yy, '#d47a3c', J.yuugata);
            kK.hizashi([[px(9.29), yy + 0.0, pz(q[0] - 1.2)], [px(9.29), yy + 0.0, pz(q[1] - 1.2)], [px(9.29), yy + 0.9, pz(q[1] - 1.3)], [px(9.29), yy + 0.9, pz(q[0] - 1.3)]], '#b8642e', J.yuugata);
          });
        }
      });
      hiF(kK, 8.0, 9.1, 14.3, 15.4, y, '#9a5a30', J.yuugata);
      hiF(kK, 7.6, 9.1, 8.4, 9.5, y, '#9a5a30', J.yuugata);
      var y1 = F1 + 0.005;
      hiF(kF1, 2.1, 8.5, 0.3, 2.3, y1, '#b89060', J.asa | J.hiru);
      hiF(kF1, 1.5, 3.4, 4.5, 7.1, y1, '#c48c52', J.asa);
      [1, 2, 3].forEach(function (f) { var lh = yf(f) + (f === 3 ? 2.1 : 1.9) + 0.005; hiF(kKai, 10.8, 13.6, 0.3, 1.6, lh, '#8a7a60', J.hiru | J.asa); });
    })();
    function P(u, y, v) { return [px(u), y, pz(v)]; }
    var lamps = [
      { p: P(5.3, F3 + 2.8, 12.0), c: '#fff6e8', i: 1.1, r: 9.0, heya: B.kyou, sw: 'kyou' },
      { p: P(1.8, F3 + 1.6, 12.0), mado: 'e', r: 8.5, heya: B.kyou },
      { p: P(5.0, F3 + 2.8, 49.0), c: '#fff6e8', i: 1.1, r: 11.0, heya: B.kyou, sw: 'tosho' },
      { p: P(2.6, F3 + 1.5, 49.0), mado: 'e', r: 10.0, i: 0.5, heya: B.kyou },
      { p: P(11.5, F3 + 2.8, 18.0), c: '#fff4e2', i: 0.9, r: 15, heya: B.r3, sw: 'rouka3' },
      { p: P(11.5, F3 + 2.8, 42.0), c: '#fff4e2', i: 0.9, r: 15, heya: B.r3, sw: 'rouka3' },
      { p: P(12.4, F3 + 1.6, 18.0), mado: 'w', r: 16, i: 0.45, heya: B.r3 },
      { p: P(12.4, F3 + 1.6, 44.0), mado: 'w', r: 16, i: 0.45, heya: B.r3 },
      { p: P(11.5, F1 + 2.8, 30.0), c: '#fff4e2', i: 0.9, r: 30, heya: B.f1, sw: 'rouka1' },
      { p: P(12.4, F1 + 1.6, 18.0), mado: 'w', r: 18, i: 0.6, heya: B.f1 },
      { p: P(12.4, F1 + 1.6, 46.0), mado: 'w', r: 18, i: 0.6, heya: B.f1 },
      { p: P(5.2, F1 + 2.8, 4.0), c: '#fff6e8', i: 1.0, r: 8.5, heya: B.f1, sw: 'shou' },
      { p: P(5.2, F1 + 1.4, 0.8), mado: 's', r: 8.5, heya: B.f1 },
      { p: P(11.6, F2 + 1.2, 3.5), c: '#fff4e2', i: 0.7, r: 9.0, heya: B.kai, sw: 'kai' },
      { p: P(13.4, F2 + 2.5, 3.0), mado: 'w', r: 9, i: 0.7, heya: B.kai },
      { p: P(11.6, F3 + 2.6, 4.0), c: '#fff4e2', i: 0.9, r: 7.5, heya: B.kai, sw: 'kai' },
    ];
    function jikan(t) {
      var fk = H2.lampsOK ? 0.25 : 1;
      var P2 = {
        asa: { bg: '#c9dcee', sora: '#c8cadb', yuka: '#958ca0', k: 0.95, iro: '#fffaf3', sai: 1.1, addK: 1.2,
          mado: { e: [1.0, 0.93, 0.8, 1.1], w: [0.74, 0.8, 0.96, 0.75], s: [0.98, 0.94, 0.86, 0.95] },
          sw: { kyou: 0.45, tosho: 0.45, rouka3: 0.35, rouka1: 0.45, shou: 0.35, kai: 0.35, kokuban: 0.6, hijou: 1, denshi: 1, kyou2: 0.5 * fk, rouka2: 0.4 * fk, kaiB: 0.4 * fk, f1room: 0.45 * fk, shokuin: 0.8 * fk } },
        hiru: { bg: '#a9cdee', sora: '#ced0df', yuka: '#9c94a6', k: 1.0, iro: '#ffffff', sai: 1.08, addK: 0.7,
          mado: { e: [0.95, 0.97, 1.0, 1.0], w: [0.9, 0.92, 1.0, 0.9], s: [1.0, 1.0, 0.96, 1.0] },
          sw: { kyou: 0.5, tosho: 0.5, rouka3: 0.35, rouka1: 0.45, shou: 0.35, kai: 0.35, kokuban: 0.6, hijou: 1, denshi: 1, kyou2: 0.55 * fk, rouka2: 0.45 * fk, kaiB: 0.4 * fk, f1room: 0.5 * fk, shokuin: 0.8 * fk } },
        yuugata: { bg: '#b6a2c4', sora: '#a69dc0', yuka: '#7f6c8a', k: 0.9, iro: '#fff2e4', sai: 1.12, addK: 1.05,
          mado: { e: [0.64, 0.66, 0.92, 0.6], w: [1.0, 0.66, 0.42, 1.15], s: [0.9, 0.72, 0.62, 0.8] },
          sw: { kyou: 0.85, tosho: 0.8, rouka3: 0.7, rouka1: 0.8, shou: 0.7, kai: 0.7, kokuban: 0.8, hijou: 1, denshi: 1, kyou2: 0.55 * fk, rouka2: 0.5 * fk, kaiB: 0.5 * fk, f1room: 0.55 * fk, shokuin: 0.85 * fk } },
        tasogare: { bg: '#4a4880', sora: '#68688f', yuka: '#4b4363', k: 0.8, iro: '#f2eef8', sai: 1.1, addK: 1.0,
          mado: { e: [0.42, 0.45, 0.86, 0.5], w: [0.74, 0.5, 0.64, 0.6], s: [0.5, 0.46, 0.72, 0.5] },
          sw: { kyou: 1.0, tosho: 0.9, rouka3: 1.0, rouka1: 1.0, shou: 0.9, kai: 0.9, kokuban: 1.0, hijou: 1, denshi: 0, kyou2: 0.55 * fk, rouka2: 0.6 * fk, kaiB: 0.6 * fk, f1room: 0.6 * fk, shokuin: 0.9 * fk } },
        yoru: { bg: '#141c40', sora: '#555a86', yuka: '#34345a', k: 0.7, iro: '#f2f0ff', sai: 1.0, addK: 1.0,
          mado: { e: [0.2, 0.25, 0.5, 0.5], w: [0.2, 0.22, 0.45, 0.4], s: [0.16, 0.2, 0.4, 0.35] },
          sw: { kyou: 0, tosho: 0, rouka3: 0.25, rouka1: 0.9, shou: 0.35, kai: 0.5, kokuban: 0, hijou: 1, denshi: 0, kyou2: 0.1 * fk, rouka2: 0.45 * fk, kaiB: 0.5 * fk, f1room: 0.1 * fk, shokuin: 0.85 * fk } }
      };
      return P2[t] || P2.hiru;
    }
    var H2 = { SAI: SAI, S: S, A: A, L: L, G: G, R: R, J: J, B: B, SW: SW, sw: sw, DOOR: DOOR, CH: CH, FH: FH, RF: RF, yRF: yRF, uE: uE, uWin: uWin, uRc: uRc, uRr: uRr, F1: F1, F2: F2, F3: F3,
      px: px, pz: pz, yf: yf, bx: bx, ita: ita, yuka: yuka, tenjou: tenjou, kabe: kabe, waku: waku, garasu: garasu, naname: naname, keikou: keikou, hiF: hiF, P: P, boukaAke: boukaAke, akariKaku: akariKaku,
      kF1: kF1, kKai: kKai, kR3: kR3, kK: kK, lamps: lamps, tsukueList: tsukueList, tokei: tokei, camList: [] };
    if (N.gakkou2) N.gakkou2(H2);
    if (N.gakkou3) N.gakkou3(H2);
    function cam(id, namae, f, pos, mi, fov, kata) {
      var yb = f === '屋上' ? RF : L.F(f);
      return { id: id, namae: namae, kata: kata, fov: fov,
        machi: { pos: [L.x0 - pos[0], yb + pos[2], L.z0 - pos[1]], mi: [L.x0 - mi[0], yb + mi[2], L.z0 - mi[1]] } };
    }
    var kamera = [
      cam('shoukouguchi', '昇降口(下駄箱のあいだから明るい外)', 1, [6.5, 7.6, 1.25], [6.3, -3.0, 1.05], { tate: 64, yoko: 54 }, 'yoko'),
      cam('rouka_3kai', '3階の廊下(窓の光)', 3, [10.1, 9.0, 1.3], [10.6, 40, 1.15], { tate: 60, yoko: 46 }, 'tate'),
      cam('kaidan_A', '階段の踊り場(見上げる)', 2, [11.4, 0.9, 1.9 + 1.35], [11.4, 5.6, 4.3], { tate: 66, yoko: 54 }, 'tate'),
      cam('kyoushitsu_ushiro', '教室のうしろから黒板', 3, [6.9, 15.2, 1.3], [4.9, 8.0, 1.3], { tate: 62, yoko: 54 }, 'ryou'),
      cam('kyoushitsu_mado', '窓ぎわから海(嵐の席)', 3, [3.5, 13.4, 1.15], [-60, 9, -10], { tate: 58, yoko: 46 }, 'tate'),
      cam('kyoushitsu_mae', '教卓のよこから子どもの机', 3, [4.3, 8.7, 1.45], [5.6, 16, 0.8], { tate: 64, yoko: 56 }, 'yoko'),
      cam('toshoshitsu', '図書室の窓ぎわの席(鈴の席 = いちばん北の端)', 3, [2.95, 52.4, 1.3], [1.75, 55.9, 0.9], { tate: 60, yoko: 50 }, 'tate'),
      cam('okujou_tobira', '屋上の戸から海', '屋上', [11.4, 7.0, 1.45], [-14, 34, -3], { tate: 62, yoko: 50 }, 'tate')
    ];
    H2.camList.forEach(function (c) { kamera.push(cam(c[0], c[1], c[2], c[3], c[4], c[5], c[6])); });
    N.GAKKOU_KAMERA = kamera;
    (function () {
      var dst = kK;
      [kF1, kKai, kR3].forEach(function (src) {
        ['op', 'tr', 'add'].forEach(function (m) {
          var D = dst.b[m], Bf = src.b[m]; if (!Bf.v) return;
          var off = D.v, i;
          D.p = D.p.concat(Bf.p); D.n = D.n.concat(Bf.n); D.c = D.c.concat(Bf.c); D.u = D.u.concat(Bf.u); D.r = D.r.concat(Bf.r); D.x = D.x.concat(Bf.x);
          for (i = 0; i < Bf.i.length; i++) D.i.push(Bf.i[i] + off);
          D.v += Bf.v;
          Bf.p = []; Bf.n = []; Bf.c = []; Bf.u = []; Bf.r = []; Bf.x = []; Bf.i = []; Bf.v = 0;
        });
        if (src.sen && src.sen.length) { dst.sen = dst.sen.concat(src.sen); src.sen = []; }
      });
    })();
    (function () {
      var gk = [], g;
      for (g = 0; g < 4; g++) gk.push(S.heya(B.kyou, 'gakkou_blk' + g));
      var src = kK.b.op;
      if (!src.v) return;
      var maps = [{}, {}, {}, {}], a, t;
      for (t = 0; t < src.i.length; t += 3) {
        var i0 = src.i[t], i1 = src.i[t + 1], i2 = src.i[t + 2];
        var ya = src.p[i0 * 3 + 1], yb = src.p[i1 * 3 + 1], yc = src.p[i2 * 3 + 1];
        var lo = Math.min(ya, yb, yc), hi = Math.max(ya, yb, yc), gs0, gs1;
        if (hi - lo > FH + 0.3) { gs0 = 0; gs1 = 3; } else { gs0 = gs1 = Math.max(0, Math.min(3, Math.floor(((ya + yb + yc) / 3 + 0.12) / FH))); }
        for (var gi = gs0; gi <= gs1; gi++) {
          var D = gk[gi].b.op, mp = maps[gi], tri = [i0, i1, i2];
          for (a = 0; a < 3; a++) {
            var o = tri[a], nv = mp[o];
            if (nv === undefined) {
              nv = D.v++; mp[o] = nv;
              D.p.push(src.p[o * 3], src.p[o * 3 + 1], src.p[o * 3 + 2]); D.n.push(src.n[o * 3], src.n[o * 3 + 1], src.n[o * 3 + 2]);
              D.c.push(src.c[o * 4], src.c[o * 4 + 1], src.c[o * 4 + 2], src.c[o * 4 + 3]); D.u.push(src.u[o * 2], src.u[o * 2 + 1]);
              D.r.push(src.r[o * 4], src.r[o * 4 + 1], src.r[o * 4 + 2], src.r[o * 4 + 3]); D.x.push(src.x[o * 3], src.x[o * 3 + 1], src.x[o * 3 + 2]);
            }
            D.i.push(nv);
          }
        }
      }
      src.p = []; src.n = []; src.c = []; src.u = []; src.r = []; src.x = []; src.i = []; src.v = 0;
    })();
    function mieru(root, p, zenbu) {
      var gs = root.userData.gakkouBlk;
      if (!gs) { gs = []; root.children.forEach(function (c) { var m = /^gakkou_blk(\d)$/.exec(c.name); if (m) gs[+m[1]] = c; }); root.userData.gakkouBlk = gs; }
      var u = L.x0 - p.x, v = L.z0 - p.z, ry = p.y - G.y, vis = [true, true, true, true], fc = 0, i;
      var uI = L.uE != null ? L.uE : 1.2, uO = L.uW || 14, VV = L.V || 66;
      var inside = !zenbu && u > uI + 0.05 && u < uO - 0.05 && v > -0.6 && v < VV + 0.6 && ry > -0.6 && ry < (RF - G.y) - 0.3;
      if (inside) {
        fc = Math.max(0, Math.min(2, Math.floor(ry / FH)));
        var zone = v < 9.5 || v > VV - 9.5;
        for (i = 0; i < 4; i++) vis[i] = (i === fc) || (zone && Math.abs(i - fc) <= 1);
      }
      for (i = 0; i < 4; i++) if (gs[i] && gs[i].visible !== vis[i]) gs[i].visible = vis[i];
      return inside;
    }
    return { lamps: lamps, sw: SW, jikan: jikan, kamera: kamera, haikei: [], machi: { x: G.x, z: G.z, y: G.y }, mieru: mieru };
  };
})();
