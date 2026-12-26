(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka, E = N.e;
  var SN = N.shoutengai = N.shoutengai || {};
  var J = N.JBIT;
  SN.ASA = J.asa; SN.HIRU = J.hiru; SN.YUU = J.yuugata; SN.TASO = J.tasogare; SN.YORU = J.yoru;
  SN.AKARUI = J.asa | J.hiru; SN.KURAI = J.tasogare | J.yoru; SN.ZEN = N.ZEN;
  SN.FONT = N.FONT; SN.FONT_TE = N.FONT_TE;
  SN.FONT_M = '"Hiragino Mincho ProN","Yu Mincho",serif';
  function logDepth(M) {
    ['op', 'tr', 'add'].forEach(function (k) {
      var m = M[k]; if (!m || m.userData.hzLog || m.vertexShader.indexOf('logdepthbuf') >= 0) return; m.userData.hzLog = true;
      m.vertexShader = '#include <common>\n#include <logdepthbuf_pars_vertex>\n' + m.vertexShader.replace(/\}\s*$/, '\n#include <logdepthbuf_vertex>\n}');
      m.fragmentShader = '#include <logdepthbuf_pars_fragment>\n' + m.fragmentShader.replace('void main(){', 'void main(){\n#include <logdepthbuf_fragment>\n');
      m.needsUpdate = true;
    });
  }
  SN.logDepthItem = function () {
    var g = new THREE.Group(); g.name = 'logdepth';
    return { mesh: g, jikan: function () { var r = g.parent; if (r && r.userData.naka && !r.userData.naka.ld) { r.userData.naka.ld = true; logDepth(r.userData.naka.M); } } };
  };
  SN.atlas = function (S) { SN.kihon(S.A); return S.A; };
  var KARA = {}; ['box', 'men', 'tsutsu', 'tama', 'kage', 'hizashi', 'kabe', 'toki', 'kawari', 'senLine', 'senBox'].forEach(function (f) { KARA[f] = function () { return KARA; }; });
  KARA.bit = 1; KARA.b = { op: { quad: function () { } }, tr: { quad: function () { } }, add: { quad: function () { } } };
  SN.nido = function (def) {
    return function (S) {
      var A = S.A, add0 = A.add, heya0 = S.heya;
      A.add = function (name) { if (this.r[name]) return; return add0.apply(this, arguments); };
      S.heya = function () { return KARA; };
      try { def(S); } catch (e) { console.warn('商店街の中(1回目)', e); }
      S.heya = heya0; S.kumi.length = 0; S.lamps.length = 0;
      return def(S);
    };
  };
  function tsubu(g, w, h, n, c, a, s, seed) { E.tsubu(g, w, h, n, c, a, s, seed); }
  var HON_DAI_S = ['りょうり', 'ずかん', 'えほん', 'れきし', 'しぜん', 'うちゅう', 'どうぶつ', 'おはなし', 'ことば', '園芸', '手芸', '写真', '詩集', '地図', '旅', '星', '海',
    'うみ', 'ほし', 'のりもの', 'おかし', 'さかな', 'むし', 'はな', 'やま', 'まんが', 'てつどう', 'きょうりゅう', 'おばけ'];
  var HON_C = ['#c0473b', '#3f6f9f', '#e0b040', '#4f8f5a', '#7a5a9a', '#f0ece0', '#d07a3a', '#2f4f6f', '#a83a5a', '#f2d8a0'];
  SN.honSe = function (A, name, seed) {
    A.add(name, 512, 128, function (g, w, h) {
      E.fill(g, '#efe7d6', 0, 0, w, h); var R = N.rand(seed), R2 = N.rand(seed + 600), R3 = N.rand(seed + 1200), x = 0, mae = '', mae2 = '';
      while (x < w) {
        var bw = 5 + R() * 9, bh = h * (0.62 + R() * 0.3), cc = HON_C[(R() * HON_C.length) | 0]; g.fillStyle = cc; g.fillRect(x, h - bh, bw - 1, bh); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 1, h - bh + 6, bw - 3, 2);
        var dai = '';
        if (bw >= 11 && x + bw < w - 1 && cc !== '#f0ece0' && R3() > 0.3) {
          var fs = Math.min((bw - 3) / 0.6, 15), nMax = Math.floor((bh - 16) / (fs * 1.04)), ok = HON_DAI_S.filter(function (t) { return t.length <= nMax && t !== mae && t !== mae2; });
          var light = cc === '#e0b040' || cc === '#f2d8a0';
          if (ok.length) { dai = ok[(R2() * ok.length) | 0]; E.teji(g, dai, x + (bw - 1) / 2, h - bh + 11, fs, light ? 'rgba(58,48,38,0.85)' : 'rgba(255,255,255,0.92)', { font: 'maru', w: 600, tate: true, sx: 0.6, kata: 0, yure: 0 }); }
        }
        if (dai) { mae2 = mae; mae = dai; }
        x += bw;
      }
    }, [2.0, 0.35]);
    return name;
  };
  SN.kihon = function (A) {
    A.add('ki_akarui', 128, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#c9a274', ita: 2, seed: 4 }); }, 0.9);
    A.add('ki_koi', 128, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#8a6040', ita: 2, seed: 8 }); }, 0.9);
    A.add('ki_yoko', 128, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#b98c5e', ita: 4, yoko: true, seed: 6, tsugime: true }); }, 1.2);
    A.add('shikkui', 128, 128, function (g, w, h) { E.fill(g, '#f3eee3', 0, 0, w, h); tsubu(g, w, h, 900, '#cfc4b0', 0.3, 1, 21); }, 1.0);
    A.add('tile_shiro', 128, 128, function (g, w, h) { E.tile(g, w, h, 4, 4, '#f4f4f0', '#c8c8c0', 0.05, 3); }, 0.6);
    A.add('stain', 64, 64, function (g, w, h) { var gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e6e8ea'); gr.addColorStop(0.5, '#c8ccd0'); gr.addColorStop(1, '#dfe2e4'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0, h * 0.2, w, 3); }, 0.8);
    A.add('garasu', 64, 64, function (g, w, h) { E.fill(g, '#ffffff', 0, 0, w, h); g.fillStyle = 'rgba(200,220,235,1)'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.save(); g.translate(w * 0.3, 0); g.rotate(0.5); g.fillRect(0, -10, 6, h * 1.6); g.fillRect(10, -10, 3, h * 1.6); g.restore(); }, 1.0, true);
    A.add('yuka_hai', 128, 128, function (g, w, h) { E.tile(g, w, h, 4, 4, '#bdbab2', '#a8a59c', 0.06, 9); tsubu(g, w, h, 500, '#8a877e', 0.2, 1, 9); }, 1.2);
    A.add('yuka_nure', 128, 128, function (g, w, h) { E.fill(g, '#8d9294', 0, 0, w, h); tsubu(g, w, h, 900, '#5a6064', 0.3, 2, 33); var R = N.rand(4); for (var i = 0; i < 9; i++) { g.fillStyle = 'rgba(230,240,248,' + (0.15 + R() * 0.2) + ')'; g.beginPath(); g.ellipse(R() * w, R() * h, 6 + R() * 16, 2 + R() * 5, 0, 0, 7); g.fill(); } }, 1.4);
    A.add('tatami', 128, 128, function (g, w, h) { E.fill(g, '#cdbf86', 0, 0, w, h); g.strokeStyle = 'rgba(120,110,60,0.25)'; for (var i = 0; i < h; i += 3) { g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } g.fillStyle = '#4a5a3a'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6); }, [0.9, 1.8]);
    A.add('kabegami_kiiro', 128, 128, function (g, w, h) { E.fill(g, '#f1e9d6', 0, 0, w, h); tsubu(g, w, h, 900, '#cbbd9e', 0.3, 1, 15); }, 0.6);
    A.add('hyoushi', 256, 64, function (g, w, h) {
      var R = N.rand(19), C = ['#e85a4a', '#3a8ae8', '#f0c040', '#5ab06a', '#ffffff', '#e88ab0', '#7a5ad0', '#2a3a5a'];
      for (var i = 0; i < 8; i++) { var x = i * w / 8; g.fillStyle = C[(R() * C.length) | 0]; g.fillRect(x + 1, 1, w / 8 - 2, h - 2); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(x + 5, 8, w / 8 - 10, 6); g.fillStyle = C[(R() * C.length) | 0]; g.beginPath(); g.arc(x + w / 16, h * 0.62, 9, 0, 7); g.fill(); }
    }, 1.0, true);
    A.add('kage_tate', 64, 64, function (g, w, h) { var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.9)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, 1, true);
  };
  var FUDA_ID = { 'いちご 1パック 380': 'fuda_01', '新刊 入荷': 'fuda_02', 'えほん・じどうしょ': 'fuda_03', 'ひとり 3回まで': 'fuda_04', 'なつまつり\nポスター\nしたがき': 'fuda_05',
    'やきたて': 'fuda_06', 'おすすめ': 'fuda_07', '焼きがし・ラスク': 'fuda_08', '本日の おねだん': 'fuda_09', '焼きたて\n11:00\n15:00': 'fuda_10' };
  function fudaJi(s) {
    var id = FUDA_ID[s], M = HZ.S && HZ.S.moji && HZ.S.moji['字'], d = id && M && M['shoutengai_' + id];
    if (!d || d['字'] == null) return s;
    var t = String(d['字']); if (t === s.replace(/\n/g, ' ')) return s;
    return s.indexOf('\n') >= 0 ? t.split(/\s+/).join('\n') : t;
  }
  SN.fuda = function (A, s, o) {
    s = fudaJi(s);
    o = o || {}; var key = 'fuda:' + s + (o.iro || '');
    if (A.r[key]) return key;
    var w = o.w || 128, h = o.h || 64;
    A.add(key, w, h, function (g) {
      E.fill(g, o.ji ? o.ji : '#fbf8ee', 0, 0, w, h); E.tsubu(g, w, h, 80, '#c8bfa8', 0.25, 1, 3);
      var L = String(s).split('\n'), fs = o.fs || Math.min(h * 0.58 / L.length, w * 0.9 / Math.max(1, L[0].length));
      L.forEach(function (li, i) { E.ji(g, li, w / 2, h / 2 + (i - (L.length - 1) / 2) * fs * 1.1, fs, o.iro || '#c0302a', { align: 'center', base: 'middle', font: N.FONT_TE, w: 700, max: w * 0.92 }); });
    }, 1, true);
    return key;
  };
  SN.mise = function (S, id) {
    var J0 = (HZ.S && HZ.S.naka && HZ.S.naka[id]) || {};
    var G = J0['原点'] || {}, su = G['u の向き'] === '西' ? -1 : 1;
    var M = { S: S, A: S.A, J: J0, su: su, Wd: J0['間口'] || 5, D: J0['奥行き'] || 12, ch: J0['天井'] || 2.7, row: J0._tatemono || {}, lamps: [], haikei: [SN.logDepthItem()] };
    var FM = { mae: su < 0 ? 'r' : 'l', oku: su < 0 ? 'l' : 'r', kita: 'k', minami: 'f', ue: 't', shita: 'b', s: 's', tb: 'tb' };
    function conv(o) {
      if (!o) return {};
      var c = {}; for (var k in o) c[k] = o[k];
      if (o.t && typeof o.t === 'object') { c.t = {}; for (var a in o.t) c.t[FM[a] || a] = o.t[a]; }
      if (o.fc) { c.fc = {}; for (var b in o.fc) c.fc[FM[b] || b] = o.fc[b]; }
      if (typeof o.nashi === 'string' && o.nashi.length > 1 && /[a-z]{2,}/.test(o.nashi) && o.nashi.indexOf(',') >= 0) { c.nashi = o.nashi.split(',').map(function (q) { return FM[q] || q; }).join(''); }
      if (typeof o.fit === 'string' && o.fit.indexOf(',') >= 0) c.fit = o.fit.split(',').map(function (q) { return FM[q] || q; }).join('');
      return c;
    }
    M.conv = conv;
    M.X = function (u) { return su * u; };
    M.Z = function (v) { return -v; };
    M.p = function (u, y, v) { return [su * u, y, -v]; };
    M.box = function (k, u0, u1, y0, y1, v0, v1, o) {
      o = conv(o);
      if (o.ryd) { o.ry = (o.ry || 0) + su * o.ryd * Math.PI / 180; }
      return k.box(su * (u0 + u1) / 2, y0, -(v0 + v1) / 2, Math.abs(u1 - u0), y1 - y0, Math.abs(v1 - v0), o);
    };
    var MK = { mae: su < 0 ? 'r' : 'l', oku: su < 0 ? 'l' : 'r', kita: 'k', minami: 'f', ue: 'u', shita: 'd' };
    M.men = function (k, u, y, v, w, h, muki, o) { o = conv(o); o.muki = MK[muki] || muki; return k.men(su * u, y, -v, w, h, o); };
    M.tsutsu = function (k, u, y, v, r, h, o) { return k.tsutsu(su * u, y, -v, r, h, conv(o)); };
    M.tama = function (k, u, y, v, ru, ry, rv, o) { return k.tama(su * u, y, -v, ru, ry, rv, conv(o)); };
    M.kage = function (k, u0, u1, v0, v1, a, y) { return k.kage(su * (u0 + u1) / 2, -(v0 + v1) / 2, Math.abs(u1 - u0), Math.abs(v1 - v0), 0, a == null ? 0.26 : a, y || 0); };
    M.hizashi = function (k, P4, col, jm) { return k.hizashi(P4.map(function (q) { return [su * q[0], q[1], -q[2]]; }), col, jm); };
    M.lamp = function (u, y, v, c, r, i, sw, bit) { M.lamps.push({ p: M.p(u, y, v), c: c, r: r, i: i, sw: sw, heya: bit || 0xffff }); };
    M.mado = function (u, y, v, name, r, i, bit) { M.lamps.push({ mado: name, p: M.p(u, y, v), r: r, i: i || 1, heya: bit || 0xffff }); };
    M.heya = function (k, rid, o) {
      o = o || {};
      var R = null; (J0['部屋'] || []).forEach(function (r) { if (r.id === rid) R = r; });
      if (!R) return;
      var P = R['多角形'], u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
      P.forEach(function (q) { u0 = Math.min(u0, q[0]); u1 = Math.max(u1, q[0]); v0 = Math.min(v0, q[1]); v1 = Math.max(v1, q[1]); });
      var fl = R['床'] || 0, ch = o.ch || M.ch, t = 0.02;
      var D = M.D, Wd = M.Wd;
      function ins(isFront, isOuter) { return isFront ? 0.19 : isOuter ? 0.06 : 0.035; }
      M.box(k, u0, u1, fl - 0.06, fl, v0, v1, { t: { ue: o.yuka || 'yuka_hai', s: 'shiro' }, ts: o.yukaTs, c: o.yukaIro || '#ffffff', sita: 0, nashi: 'b' });
      if (!o.tenjouNashi) M.men(k, (u0 + u1) / 2, ch, (v0 + v1) / 2, u1 - u0, v1 - v0, 'shita', { t: o.tenjou || 'tenjou', ts: 0.9, c: o.tenjouIro || '#ffffff' });
      function holes(axis, c, a0, a1) {
        var out = [];
        function chk(d, mado) {
          var p = d['壁'][0], q = d['壁'][1];
          if (axis === 'u' && Math.abs(p[0] - c) < 0.01 && Math.abs(q[0] - c) < 0.01) { var lo = Math.min(p[1], q[1]), hi = Math.max(p[1], q[1]); if (hi > a0 + 0.01 && lo < a1 - 0.01) out.push({ a: Math.max(lo, a0), b: Math.min(hi, a1), y0: mado ? (d['下'] == null ? 0.9 : d['下']) - fl : 0, y1: (mado ? (d['上'] || 2.0) : (d['高さ'] || 2.0)) - fl, d: d, mado: mado }); }
          if (axis === 'v' && Math.abs(p[1] - c) < 0.01 && Math.abs(q[1] - c) < 0.01) { var lo2 = Math.min(p[0], q[0]), hi2 = Math.max(p[0], q[0]); if (hi2 > a0 + 0.01 && lo2 < a1 - 0.01) out.push({ a: Math.max(lo2, a0), b: Math.min(hi2, a1), y0: mado ? (d['下'] == null ? 0.9 : d['下']) - fl : 0, y1: (mado ? (d['上'] || 2.0) : (d['高さ'] || 2.0)) - fl, d: d, mado: mado }); }
        }
        (J0['戸'] || []).forEach(function (d) { chk(d, false); });
        (J0['窓'] || []).concat(J0['窓2'] || []).forEach(function (d) { chk(d, true); });
        out = out.filter(function (h) { return h.y1 > h.y0 + 0.02 && h.y1 > 0.02 && h.y0 < ch - fl - 0.02; });
        return out;
      }
      var wo = { t: o.kabe || 'shikkui', c: o.kabeIro || '#ffffff', habaki: o.habaki == null ? '#d9cdb8' : o.habaki, nashi: 'b' };
      var hc = ch - fl;
      function wall(side) {
        if (o.nashi && o.nashi.indexOf(side) >= 0) return;
        var x1, z1, x2, z2, H, a0, a1, ax, cc, base;
        if (side === 'mae' || side === 'oku') {
          var uu = side === 'mae' ? u0 + ins(u0 < 0.01, false) + t / 2 : u1 - ins(false, u1 > D - 0.01) - t / 2;
          ax = 'u'; cc = side === 'mae' ? u0 : u1; a0 = v0; a1 = v1;
          x1 = su * uu; z1 = -v0; x2 = su * uu; z2 = -v1; base = v0;
        } else {
          var vv = side === 'minami' ? v0 + ins(false, v0 < 0.01) + t / 2 : v1 - ins(false, v1 > Wd - 0.01) - t / 2;
          ax = 'v'; cc = side === 'minami' ? v0 : v1; a0 = u0; a1 = u1;
          x1 = su * u0; z1 = -vv; x2 = su * u1; z2 = -vv; base = u0;
        }
        var hs = holes(ax, cc, a0, a1); var ana = hs.map(function (hh) { return { s: hh.a - base, w: hh.b - hh.a, y0: Math.max(0, hh.y0), y1: Math.min(hc, hh.y1) }; });
        var wl = {}; for (var kk in wo) wl[kk] = wo[kk];
        if (o.kabeSide && o.kabeSide[side]) for (var k2 in o.kabeSide[side]) wl[k2] = o.kabeSide[side][k2];
        wl.y = fl;
        k.kabe(x1, z1 + 0, x2, z2, t, hc, ana, wl);
        hs.forEach(function (hh) {
          if (side === 'mae' && u0 < 0.01) return;
          var dep = (side === 'oku' && u1 > D - 0.01) || (side === 'minami' && v0 < 0.01) || (side === 'kita' && v1 > Wd - 0.01) ? 0.09 : 0.06;
          var wc = o.wakuIro || '#d6cbb7', tw = 0.03, y0 = Math.max(0, hh.y0), y1 = Math.min(hc, hh.y1);
          if (ax === 'u') {
            var ua = side === 'mae' ? cc : cc - dep, ub = side === 'mae' ? cc + dep : cc;
            M.box(k, ua, ub, fl + y1, fl + y1 + tw, hh.a, hh.b, { c: wc, sita: 0.05 });
            if (y0 > 0.01) M.box(k, ua, ub, fl + y0 - tw, fl + y0, hh.a, hh.b, { c: wc, sita: 0.05 });
            M.box(k, ua, ub, fl + y0, fl + y1, hh.a - tw, hh.a, { c: wc, sita: 0.05 }); M.box(k, ua, ub, fl + y0, fl + y1, hh.b, hh.b + tw, { c: wc, sita: 0.05 });
          } else {
            var va = side === 'minami' ? cc - 0.0 : cc - dep, vb = side === 'minami' ? cc + dep : cc;
            M.box(k, hh.a, hh.b, fl + y1, fl + y1 + tw, va, vb, { c: wc, sita: 0.05 });
            if (y0 > 0.01) M.box(k, hh.a, hh.b, fl + y0 - tw, fl + y0, va, vb, { c: wc, sita: 0.05 });
            M.box(k, hh.a - tw, hh.a, fl + y0, fl + y1, va, vb, { c: wc, sita: 0.05 }); M.box(k, hh.b, hh.b + tw, fl + y0, fl + y1, va, vb, { c: wc, sita: 0.05 });
          }
        });
      }
      ['mae', 'oku', 'minami', 'kita'].forEach(wall);
      return { u0: u0, u1: u1, v0: v0, v1: v1, fl: fl };
    };
    M.koshiita = function (k, side, a0, a1, h, c, rm) {
      var t = 0.025, inn = rm || {};
      if (side === 'minami') M.box(k, a0, a1, 0, h, inn.v0 + 0.08, inn.v0 + 0.08 + t, { t: 'ki_yoko', c: c || '#ffffff', sita: 0.08 });
      if (side === 'kita') M.box(k, a0, a1, 0, h, inn.v1 - 0.08 - t, inn.v1 - 0.08, { t: 'ki_yoko', c: c || '#ffffff', sita: 0.08 });
      if (side === 'oku') M.box(k, inn.u1 - 0.08 - t, inn.u1 - 0.08, 0, h, a0, a1, { t: 'ki_yoko', c: c || '#ffffff', sita: 0.08 });
    };
    M.spec = function (jikanFn, sw) { return { lamps: M.lamps, haikei: M.haikei, jikan: jikanFn, sw: sw || {} }; };
    return M;
  };
  SN.kuuki = function (t, o) {
    o = o || {};
    var T = {
      asa: { sora: '#eef0ee', yuka: '#b8ad9c', k: 0.92, iro: '#fffaf0', sai: 1.04 },
      hiru: { sora: '#f2f1ec', yuka: '#bdb2a0', k: 0.98, iro: '#ffffff', sai: 1.05 },
      yuugata: { sora: '#f0dcc4', yuka: '#a8907a', k: 0.82, iro: '#fff0dc', sai: 1.08 },
      tasogare: { sora: '#9c8fb8', yuka: '#6f6684', k: 0.62, iro: '#f4ecf6', sai: 1.06 },
      yoru: { sora: '#4a4f6e', yuka: '#3a3a52', k: 0.42, iro: '#f2eef8', sai: 1.04 }
    }[t] || {};
    var c = {}; for (var k in T) c[k] = T[k];
    if (o.kurasa) c.k *= (1 - o.kurasa * 0.35);
    return c;
  };
  SN.toori = function (t) {
    return { asa: [0.95, 0.95, 0.92, 1.1], hiru: [1.0, 0.99, 0.95, 1.2], yuugata: [1.0, 0.86, 0.68, 0.95], tasogare: [0.78, 0.7, 0.92, 0.7], yoru: [1.0, 0.86, 0.66, 0.45] }[t];
  };
  SN.sora = function (t) {
    return { asa: [1.0, 0.97, 0.9, 1.3], hiru: [1.0, 1.0, 0.98, 1.4], yuugata: [1.0, 0.72, 0.45, 1.3], tasogare: [0.62, 0.52, 0.9, 0.8], yoru: [0.4, 0.45, 0.75, 0.25] }[t];
  };
  SN.tana = function (M, k, u0, u1, v0, v1, h, dan, o) {
    o = o || {}; var c = o.c || '#c9a274', t = o.t || 'ki_akarui', it = o.ita || 0.03;
    var du = Math.abs(u1 - u0), dv = Math.abs(v1 - v0), alongV = dv >= du;
    for (var i = 0; i <= dan; i++) { var y = i === 0 ? 0.08 : i * (h - 0.05) / dan; M.box(k, u0, u1, y - it, y, v0, v1, { c: c, t: t, sita: 0.1 }); }
    if (alongV) { M.box(k, u0, u1, 0, h, v0, v0 + 0.03, { c: c, t: t, sita: 0.1 }); M.box(k, u0, u1, 0, h, v1 - 0.03, v1, { c: c, t: t, sita: 0.1 }); }
    else { M.box(k, u0, u0 + 0.03, 0, h, v0, v1, { c: c, t: t, sita: 0.1 }); M.box(k, u1 - 0.03, u1, 0, h, v0, v1, { c: c, t: t, sita: 0.1 }); }
    if (o.ura) M.box(k, o.ura === 'oku' ? Math.max(u0, u1) - 0.015 : Math.min(u0, u1), o.ura === 'oku' ? Math.max(u0, u1) : Math.min(u0, u1) + 0.015, 0, h, v0, v1, { c: c, t: t });
  };
  SN.pan = function (M, k, u, y, v, R, o) {
    o = o || {}; var C = o.iro || ['#d9a05b', '#c98a46', '#e8c27a', '#b9773c', '#f0d39a', '#a8642e'], c = C[(R() * C.length) | 0], s = o.s || 1, jm = o.jm;
    var kind = R(), ry = R() * 3;
    if (kind < 0.45) {
      M.tama(k, u, y + 0.03 * s, v, 0.058 * s, 0.042 * s, 0.058 * s, { c: c, n: 9, jm: jm });
      if (R() < 0.4) M.tama(k, u, y + 0.07 * s, v, 0.02 * s, 0.01 * s, 0.02 * s, { c: '#f4ead2', n: 6, jm: jm });
    } else if (kind < 0.7) {
      M.tama(k, u, y + 0.032 * s, v, 0.045 * s, 0.034 * s, 0.12 * s, { c: c, n: 9, jm: jm, ry: ry });
    } else if (kind < 0.85) {
      M.box(k, u - 0.05 * s, u + 0.05 * s, y, y + 0.06 * s, v - 0.06 * s, v + 0.06 * s, { c: '#f2dcae', jm: jm, sita: 0.15 });
      M.tama(k, u, y + 0.06 * s, v, 0.052 * s, 0.03 * s, 0.062 * s, { c: '#b8773e', n: 8, jm: jm });
    } else {
      for (var i = -1; i <= 1; i++) M.tama(k, u + i * 0.04 * s, y + 0.026 * s - Math.abs(i) * 0.004, v + Math.abs(i) * 0.025 * s, (0.032 - Math.abs(i) * 0.008) * s, 0.026 * s, 0.032 * s, { c: i ? '#c07a38' : '#d4924a', n: 7, jm: jm });
    }
  };
  SN.kago = function (M, k, u, y, v, w, d, c) {
    var cc = c || '#b98a52', h = 0.06;
    M.box(k, u - w / 2, u + w / 2, y, y + 0.012, v - d / 2, v + d / 2, { c: cc, sita: 0.1 });
    M.box(k, u - w / 2, u + w / 2, y, y + h, v - d / 2, v - d / 2 + 0.015, { c: cc }); M.box(k, u - w / 2, u + w / 2, y, y + h, v + d / 2 - 0.015, v + d / 2, { c: cc });
    M.box(k, u - w / 2, u - w / 2 + 0.015, y, y + h, v - d / 2, v + d / 2, { c: cc }); M.box(k, u + w / 2 - 0.015, u + w / 2, y, y + h, v - d / 2, v + d / 2, { c: cc });
  };
  SN.isu = function (M, k, u, v, o) {
    o = o || {};
    M.tsutsu(k, u, 0, v, 0.025, o.h || 0.62, { c: '#8a8e92', n: 6 });
    M.tsutsu(k, u, (o.h || 0.62), v, 0.17, 0.05, { c: o.c || '#b8553a', n: 12 });
    M.tsutsu(k, u, 0, v, 0.2, 0.02, { c: '#7a7e82', n: 10 });
    M.kage(k, u - 0.2, u + 0.2, v - 0.2, v + 0.2, 0.22);
  };
  SN.keikou = function (M, k, u0, u1, v, ch, sw, o) {
    o = o || {}; var e = sw != null ? 2 + sw : 0.9;
    M.box(k, u0, u1, ch - 0.06, ch, v - 0.09, v + 0.09, { c: '#e8e8e4', sita: 0 });
    M.box(k, u0 + 0.05, u1 - 0.05, ch - 0.085, ch - 0.06, v - 0.05, v + 0.05, { c: o.c || '#fbfdff', e: e, sita: 0, jm: o.jm });
  };
  SN.denkyu = function (M, k, u, v, ch, y, sw, o) {
    o = o || {};
    M.box(k, u - 0.006, u + 0.006, y + 0.15, ch, v - 0.006, v + 0.006, { c: '#3a3a3a' });
    M.tsutsu(k, u, y + 0.08, v, 0.16, 0.1, { c: o.kasa || '#3f5a4a', r2: 0.04, n: 12 });
    M.tama(k, u, y + 0.05, v, 0.05, 0.06, 0.05, { c: '#fff1c8', e: sw != null ? 2 + sw : 1, n: 6 });
  };
})();
