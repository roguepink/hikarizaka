(function () {
  'use strict';
  var N = window.HZ.naka, E = N.e;
  N.arashiSaibuMoyou = function (A, lv) {
    var Z = lv >= 2 ? 1.5 : 1;
    function px(n) { return Math.round(n * Z); }
    function suji(g, w, x0, y, len, amp, ph, col, lw) {
      g.strokeStyle = col; g.lineWidth = lw || 1;
      [0, -w].forEach(function (dx) {
        g.beginPath();
        for (var t = 0; t <= len; t += 8) { var yy = y + Math.sin(t / 70 + ph) * amp; if (t === 0) g.moveTo(x0 + dx + t, yy); else g.lineTo(x0 + dx + t, yy); }
        g.stroke();
      });
    }
    A.add('yuka_me', px(512), px(512), function (g, w, h) {
      var R = N.rand(801); g.clearRect(0, 0, w, h);
      var bh = h / 4;
      for (var b = 0; b < 4; b++) for (var s = 0; s < 30; s++) {
        var yy = b * bh + 5 + R() * (bh - 10), len = 70 + R() * 360, dark = R() < 0.62;
        suji(g, w, R() * w, yy, len, 0.5 + R() * 1.7, R() * 6.28,
          dark ? 'rgba(92,52,24,' + ((0.05 + R() * 0.08) * 1.5).toFixed(3) + ')' : 'rgba(255,238,205,' + ((0.05 + R() * 0.07) * 1.5).toFixed(3) + ')', dark ? 1 : 1.2);
      }
      for (var k = 0; k < 4; k++) {
        g.fillStyle = 'rgba(58,34,15,0.45)'; g.fillRect(0, k * bh, w, Math.max(2, h / 256));
        g.fillStyle = 'rgba(255,240,214,0.30)'; g.fillRect(0, k * bh + Math.max(2, h / 256), w, Math.max(1, h / 512));
      }
    }, 1.2);
    A.add('kabe_ao', 256, 256, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      for (var x = 0; x < w; x += 3) { g.fillStyle = ((x / 3) & 1) ? 'rgba(255,255,255,0.055)' : 'rgba(118,104,84,0.04)'; g.fillRect(x, 0, 1.5, h); }
      E.tsubu(g, w, h, 520, '#7a6a58', 0.05, 1, 5);
      g.fillStyle = 'rgba(108,94,74,0.12)'; g.fillRect(0, 0, 1.6, h);
      g.fillStyle = 'rgba(255,255,255,0.14)'; g.fillRect(1.6, 0, 1.2, h);
    }, 0.92);
    A.add('tenjou_me', 512, 512, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      function line(x0, y0, x1, y1) {
        g.strokeStyle = 'rgba(96,88,74,0.16)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,0.20)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 1.5, y0 + 1.5); g.lineTo(x1 + 1.5, y1 + 1.5); g.stroke();
      }
      line(0.5, 0, 0.5, h); line(w / 2, 0, w / 2, h); line(0, 0.5, w / 2, 0.5); line(w / 2, h / 2, w, h / 2);
      E.tsubu(g, w, h, 700, '#8a8070', 0.04, 1, 17);
    }, 1.82);
    A.add('ki_ue', px(256), px(256), function (g, w, h) {
      var R = N.rand(803); g.clearRect(0, 0, w, h);
      for (var s = 0; s < 46; s++) {
        var yy = R() * h, ph = R() * 6.28, amp = 0.8 + R() * 2.6, k = 1 + ((R() * 3) | 0), dark = R() < 0.7;
        g.strokeStyle = dark ? 'rgba(112,62,26,' + (0.06 + R() * 0.10).toFixed(3) + ')' : 'rgba(255,232,196,' + (0.06 + R() * 0.08).toFixed(3) + ')';
        g.lineWidth = 1; g.beginPath();
        for (var t = 0; t <= w; t += 6) { var y2 = yy + Math.sin(t / w * Math.PI * 2 * k + ph) * amp; if (t === 0) g.moveTo(t, y2); else g.lineTo(t, y2); }
        g.stroke();
      }
    }, 0.6);
    A.add('ware_hi', 128, 128, function (g, w, h) { E.boketa(g, w, h, 'rgba(255,244,222,1)'); }, 1, true);
    A.add('ware_dk', 128, 128, function (g, w, h) { E.boketa(g, w, h, 'rgba(84,56,34,1)'); }, 1, true);
    A.add('kizu', px(256), px(256), function (g, w, h) {
      var R = N.rand(805); g.clearRect(0, 0, w, h);
      for (var i = 0; i < 12; i++) {
        var x = 20 + R() * (w - 40), y = 20 + R() * (h - 40), a = R() * Math.PI, L = (14 + R() * 56) * Z, dx = Math.cos(a) * L, dy = Math.sin(a) * L;
        g.strokeStyle = 'rgba(255,240,214,' + (0.34 + R() * 0.3).toFixed(2) + ')'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + dy); g.stroke();
        g.strokeStyle = 'rgba(66,38,18,' + (0.22 + R() * 0.2).toFixed(2) + ')'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 1.4, y + 1.2); g.lineTo(x + dx + 1.4, y + dy + 1.2); g.stroke();
      }
    }, 0.6, true);
    A.add('kage_mur', 64, 64, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      for (var i = 0; i < 16; i++) { g.fillStyle = 'rgba(59,52,102,0.075)'; E.kadomaru(g, i * 1.4, i * 1.4, w - i * 2.8, h - i * 2.8, 10); g.fill(); }
    }, 1, true);
    A.add('nui', 128, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = 'rgba(46,34,36,0.38)'; g.lineWidth = 1.6; g.setLineDash([5, 4]);
      var m = 11; g.strokeRect(m, m, w - m * 2, h - m * 2);
      g.beginPath(); g.moveTo(m, m); g.lineTo(w - m, h - m); g.moveTo(w - m, m); g.lineTo(m, h - m); g.stroke(); g.setLineDash([]);
      E.maru(g, w / 2, h / 2, 7, 'rgba(36,28,30,0.55)'); E.maru(g, w / 2 - 1.5, h / 2 - 1.5, 2.6, 'rgba(255,255,255,0.45)');
    }, 1, true);
    A.add('hon_se', 64, 128, function (g, w, h) {
      E.fill(g, '#ffffff', 0, 0, w, h);
      g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(0, 10, w, 7); g.fillRect(0, h - 20, w, 7);
      E.teji(g, 'くらしの百科', w / 2, 22, 13, 'rgba(0,0,0,0.62)', { font: 'maru', tate: true, sx: 3.4, kata: 0, yure: 0 });
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(2, 0, 3, h);
    }, 1, true);
    A.add('rimo', 32, 128, function (g, w, h) {
      E.fill(g, '#ffffff', 0, 0, w, h);
      for (var i = 0; i < 6; i++) E.maru(g, w * (i % 2 ? 0.68 : 0.32), 14 + i * 17, 4.2, 'rgba(120,128,138,0.9)');
      E.maru(g, w / 2, h - 12, 5, 'rgba(190,70,60,0.85)');
    }, 1, true);
    A.add('fusa', 32, 64, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = 2.2;
      var R = N.rand(807);
      for (var i = 0; i < 8; i++) { var y = 4 + i * 8, e = 2 + R() * 4; g.beginPath(); g.moveTo(w, y); g.quadraticCurveTo(w * 0.5, y + (R() - 0.5) * 3, e, y + (R() - 0.5) * 4); g.stroke(); }
    }, [0.07, 0.16]);
    A.add('hida_kage', 64, 8, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.18)'); gr.addColorStop(0.8, 'rgba(255,255,255,0.7)'); gr.addColorStop(1, 'rgba(255,255,255,1)');
      g.clearRect(0, 0, w, h); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }, 1, true);
    A.add('zabu_ue', 192, 192, function (g, w, h) {
      E.fill(g, '#ffffff', 0, 0, w, h); E.tsubu(g, w, h, 1400, '#c8c0b4', 0.35, 1, 19);
      function squ(rr) { g.beginPath(); for (var t = 0; t <= 64; t++) { var a = t / 64 * Math.PI * 2, cx = Math.cos(a), sx = Math.sin(a); var x = w / 2 + Math.sign(cx) * Math.pow(Math.abs(cx), 0.4) * rr * w, y = h / 2 + Math.sign(sx) * Math.pow(Math.abs(sx), 0.4) * rr * h; if (t === 0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke(); }
      g.strokeStyle = 'rgba(46,34,36,0.30)'; g.lineWidth = 1.5; g.setLineDash([5, 4]); squ(0.40); g.setLineDash([]);
      g.strokeStyle = 'rgba(46,34,36,0.22)'; g.lineWidth = 1.2;
      [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(function (q) { g.beginPath(); g.moveTo(w / 2 + q[0] * 9, h / 2 + q[1] * 9); g.lineTo(w / 2 + q[0] * 44, h / 2 + q[1] * 44); g.stroke(); });
    }, 1, true);
    A.add('hikari_suji', 32, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      var gv = g.createLinearGradient(0, 0, 0, h); gv.addColorStop(0, 'rgba(255,255,255,0.9)'); gv.addColorStop(0.55, 'rgba(255,255,255,0.4)'); gv.addColorStop(1, 'rgba(255,255,255,0.12)');
      g.fillStyle = gv; g.fillRect(0, 0, w, h);
      var gh = g.createLinearGradient(0, 0, w, 0); gh.addColorStop(0, 'rgba(255,255,255,0)'); gh.addColorStop(0.3, 'rgba(255,255,255,1)'); gh.addColorStop(0.7, 'rgba(255,255,255,1)'); gh.addColorStop(1, 'rgba(255,255,255,0)');
      g.globalCompositeOperation = 'destination-in'; g.fillStyle = gh; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
    }, 1, true);
    A.add('fade_ue', 16, 128, function (g, w, h) {
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0.95)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.clearRect(0, 0, w, h); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }, 1, true);
  };
  N.atlasHsaibu = N.atlasHsaibu || {}; N.atlasHsaibu.arashi = 4096;
  N.arashiSaibu = function (lv, C) {
    var B = C.B, IRO = C.IRO, CH = C.CH, ZEN = N.ZEN, JB = N.JBIT;
    var R = N.rand(4242);
    var S = {};
    function mul(c, k) { var r = N.rgb(c); return [Math.min(1, r[0] * k), Math.min(1, r[1] * k), Math.min(1, r[2] * k)]; }
    S.kage = function (k, u, v, w, d, ry, a) {
      k.men(u, 0.0063, v, w, d, { muki: 'u', rz: -(ry || 0), t: 'kage_mur', c: '#ffffff', a: Math.min(0.5, (a == null ? 0.28 : a) * 0.9), mat: 'tr' });
    };
    S.zabuton = function (k, u, v, c, ry) {
      var reg = k.A.get('zabu_ue'), rect = reg.rect, c0 = N.rgb(c), cs = Math.cos(ry), sn = Math.sin(ry), jm = k.J(), buf = k.b.op, bit = k.bit;
      var NT = lv >= 2 ? 40 : 28, AA = 0.23 / 1.018, BASE = 0.006, HP = 0.078;
      var sTop = lv >= 2 ? [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.69, 0.77, 0.84, 0.9, 0.95, 0.985, 1.0] : [0, 0.17, 0.33, 0.48, 0.62, 0.74, 0.84, 0.92, 0.975, 1.0];
      var prof = sTop.map(function (s) { var y = 0.022 + 0.056 * Math.pow(1 - Math.pow(s, 2.4), 0.85) - 0.007 * Math.exp(-Math.pow(s / 0.16, 2)); return [s, y]; });
      prof.push([1.012, 0.0205], [1.018, 0.0135], [1.014, 0.0075], [1.0, 0.0022]);
      var J = prof.length, KT = sTop.length;
      function sq(a) { var c1 = Math.cos(a), s1 = Math.sin(a); return [(c1 < 0 ? -1 : 1) * Math.pow(Math.abs(c1), 0.4), (s1 < 0 ? -1 : 1) * Math.pow(Math.abs(s1), 0.4)]; }
      var G = [];
      for (var i = 0; i < NT; i++) {
        var q = sq(i / NT * Math.PI * 2), row = [];
        for (var j = 0; j < J; j++) { var s2 = prof[j][0]; row.push([AA * s2 * q[0], BASE + prof[j][1], AA * s2 * q[1]]); }
        G.push(row);
      }
      function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
      function cr(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
      function nz(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
      var Nn = [];
      for (var i2 = 0; i2 < NT; i2++) {
        var nr = [];
        for (var j2 = 0; j2 < J; j2++) {
          if (j2 === 0) { nr.push([0, 1, 0]); continue; }
          var dth = sub(G[(i2 + 1) % NT][j2], G[(i2 + NT - 1) % NT][j2]), dj = sub(G[i2][Math.min(J - 1, j2 + 1)], G[i2][j2 - 1]), n2 = nz(cr(dj, dth));
          if (j2 < KT) { if (n2[1] < 0) n2 = [-n2[0], -n2[1], -n2[2]]; }
          else { var px = G[i2][j2][0], pz = G[i2][j2][2], rr = Math.sqrt(px * px + pz * pz) || 1; if (n2[0] * px / rr + n2[2] * pz / rr < 0) n2 = [-n2[0], -n2[1], -n2[2]]; }
          nr.push(n2);
        }
        Nn.push(nr);
      }
      function vtx(i3, j3) {
        var g = G[i3 % NT][j3], n3 = Nn[i3 % NT][j3], rel = (g[1] - BASE) / HP, sh = 0.78 + 0.22 * Math.max(0, Math.min(1, rel)) + (j3 === 0 ? 0.03 : 0);
        return {
          p: [u + g[0] * cs + g[2] * sn, g[1], v - g[0] * sn + g[2] * cs], n: [n3[0] * cs + n3[2] * sn, n3[1], -n3[0] * sn + n3[2] * cs],
          uv: [Math.max(0.002, Math.min(0.998, g[0] / 0.46 + 0.5)), Math.max(0.002, Math.min(0.998, g[2] / 0.46 + 0.5))],
          c: [Math.min(1.1, c0[0] * sh), Math.min(1.1, c0[1] * sh), Math.min(1.1, c0[2] * sh)]
        };
      }
      function tri(a, b, d) {
        var gn = cr(sub(b.p, a.p), sub(d.p, a.p)), sn3 = [a.n[0] + b.n[0] + d.n[0], a.n[1] + b.n[1] + d.n[1], a.n[2] + b.n[2] + d.n[2]];
        if (gn[0] * sn3[0] + gn[1] * sn3[1] + gn[2] * sn3[2] < 0) { var t = b; b = d; d = t; }
        buf.tri([a.p, b.p, d.p], [a.n, b.n, d.n], [a.uv, b.uv, d.uv], rect, [a.c, b.c, d.c], 1, 0, bit, jm);
      }
      for (var i4 = 0; i4 < NT; i4++) for (var j4 = 0; j4 < J - 1; j4++) {
        var a = vtx(i4, j4), b = vtx(i4 + 1, j4), c2 = vtx(i4 + 1, j4 + 1), d = vtx(i4, j4 + 1);
        if (j4 === 0) tri(a, c2, d); else { tri(a, b, c2); tri(a, c2, d); }
      }
      k.tama(u, BASE + prof[0][1] + 0.004, v, 0.012, 0.0085, 0.012, { c: mul(c, 0.7), n: 8 });
    };
    S.isu = function (k, u, v, kaku, takai) {
      var du = Math.cos(kaku), dv = Math.sin(kaku), sh = takai ? 0.6 : 0.43, ry = -kaku;
      function p(a, b) { return [u + du * a - dv * b, v + dv * a + du * b]; }
      [[0.17, 0.17], [0.17, -0.17], [-0.17, 0.17], [-0.17, -0.17]].forEach(function (q) { var pp = p(q[0], q[1]); k.box(pp[0], 0, pp[1], 0.043, 0.007, 0.043, { c: '#4e3d30', ry: ry, kado: 0, sita: 0 }); });
      [-0.085, 0, 0.085].forEach(function (b) { var pp = p(-0.185, b); k.box(pp[0], sh + 0.115, pp[1], 0.02, 0.13, 0.02, { t: 'ki_naka', ry: ry, kado: 0.003, sita: 0.1 }); });
      var se = p(0, 0);
      k.men(se[0], sh + 0.0665, se[1], 0.3, 0.28, { muki: 'u', rz: kaku, t: 'nui', c: '#ffffff', mat: 'tr' });
    };
    S.curtain = function (k, jiku, fix, a0, a1, yt, h, n, o) {
      o = o || {};
      if (jiku !== 'v' || (o.mat && o.mat !== 'op')) return;
      var step = (a1 - a0) / n, dep = o.dep || 0.05, muki = o.muki || -1, reg = k.A.get(o.t || 'curtain_mizu'), ts = reg.m, jm = o.jm == null ? ZEN : o.jm;
      var c0 = N.rgb(o.c || '#ffffff'), rS = k.A.get('shiro').rect, rF = k.A.get('fade_ue').rect, rH = k.A.get('hida_kage').rect, off = muki * 0.003, nrm = muki;
      var hem = 0.09, hd = 0.07, fa = Math.min(0.55, h * 0.3), KC = N.rgb(N.KAGE_IRO);
      for (var i = 0; i < n; i++) {
        var aa = a0 + i * step, ab = aa + step, f0 = (i % 2) ? dep : 0, f1 = (i % 2) ? 0 : dep, dk = (i % 2) ? 0.86 : 1.0;
        var uA = (aa - a0) / ts[0], uB = (ab - a0) / ts[0];
        var PP = function (y0, y1, of) { return [[fix + f0 + of, y0, aa], [fix + f1 + of, y0, ab], [fix + f1 + of, y1, ab], [fix + f0 + of, y1, aa]]; };
        var cH = [c0[0] * dk, c0[1] * dk, c0[2] * dk], cT = cH;
        k.b.op.quad(PP(yt - h, yt - h + hem, off), nrm, 0, 0, [[uA, 0], [uB, 0], [uB, hem / ts[1]], [uA, hem / ts[1]]], reg.rect, cH, 1, 0, k.bit, jm);
        k.b.op.quad(PP(yt - hd, yt, off), nrm, 0, 0, [[uA, (h - hd) / ts[1]], [uB, (h - hd) / ts[1]], [uB, h / ts[1]], [uA, h / ts[1]]], reg.rect, cT, 1, 0, k.bit, jm);
        k.b.tr.quad(PP(yt - h + hem - 0.0025, yt - h + hem + 0.0025, off * 1.4), nrm, 0, 0, [[0.4, 0.4], [0.6, 0.4], [0.6, 0.6], [0.4, 0.6]], rS, [KC[0] * 0.7, KC[1] * 0.7, KC[2] * 0.7], 0.10, 0, k.bit, jm);
        k.b.tr.quad(PP(yt - fa, yt, off * 1.8), nrm, 0, 0, [[0.002, 0.002], [0.998, 0.002], [0.998, 0.998], [0.002, 0.998]], rF, [KC[0] * 0.8, KC[1] * 0.8, KC[2] * 0.9], 0.07, 0, k.bit, jm);
        var valleyAtB = (f1 !== 0), Uv = valleyAtB ? [[0.002, 0.5], [0.998, 0.5], [0.998, 0.5], [0.002, 0.5]] : [[0.998, 0.5], [0.002, 0.5], [0.002, 0.5], [0.998, 0.5]];
        var Uh = valleyAtB ? [[0.998, 0.5], [0.002, 0.5], [0.002, 0.5], [0.998, 0.5]] : [[0.002, 0.5], [0.998, 0.5], [0.998, 0.5], [0.002, 0.5]];
        k.b.tr.quad(PP(yt - h, yt, off * 2.2), nrm, 0, 0, Uv, rH, [KC[0] * 0.8, KC[1] * 0.8, KC[2] * 0.9], 0.78, 0, k.bit, jm);
        if (lv >= 2) k.b.tr.quad(PP(yt - h, yt, off * 2.6), nrm, 0, 0, Uh, rH, [1, 0.98, 0.94], 0.2, 0, k.bit, jm);
      }
    };
    S.mado = function (k, fix, a0, a1, y0, y1, o) {
      o = o || {}; var o1 = o.oku || 1, mid = (a0 + a1) / 2;
      var wc = '#e2cfae', xr = fix - 0.064;
      k.box(xr, y0, a0 + 0.015, 0.062, y1 - y0, 0.03, { c: wc, t: 'ki_akarui', kado: 0.003, sita: 0.1 });
      k.box(xr, y0, a1 - 0.015, 0.062, y1 - y0, 0.03, { c: wc, t: 'ki_akarui', kado: 0.003, sita: 0.1 });
      k.box(xr, y1 - 0.03, mid, 0.062, 0.03, a1 - a0, { c: wc, t: 'ki_akarui', kado: 0.003, sita: 0.1 });
      var xl = fix - 0.018 * o1 - 0.015 - 0.006;
      k.box(xl, 0.97, mid, 0.012, 0.075, 0.034, { c: '#c9ccc9', kado: 0.003, sita: 0.1 });
      k.box(xl - 0.009, 0.99, mid, 0.008, 0.05, 0.012, { c: '#b8bcb8', kado: 0.002, sita: 0.1 });
      k.tsutsu(xl - 0.006, 0.965, mid + 0.003, 0.0085, 0.012, { c: '#b8bcb8', n: 8, rx: Math.PI / 2, sita: 0.1 });
    };
    S.ldk = function (k, zt) {
      k.toki();
      var U0 = 3.75, U1 = 10.61, V0 = 2.75, V1 = 6.21, cx = (U0 + U1) / 2, cz = (V0 + V1) / 2;
      (function () {
        var jmA = JB.asa | JB.hiru, WX = 10.56, FX = 9.5;
        [[3.9, 0.34, '#8a7648'], [4.62, 0.3, '#b09a68'], [5.12, 0.24, '#b09a68'], [5.46, 0.16, '#8a7648']].forEach(function (q) {
          var z = q[0], hw = q[1] / 2;
          k.hizashi([[WX, 1.98, z - hw], [WX, 1.98, z + hw], [FX, 0.02, z + hw + 0.14], [FX, 0.02, z - hw + 0.14]], q[2], jmA, 'hikari_suji');
        });
        [[3.08, 4.56], [4.44, 5.92]].forEach(function (q) {
          k.hizashi([[10.6, 0.0072, q[0]], [10.6, 0.0072, q[1]], [9.55, 0.0072, q[1] + 0.2], [9.55, 0.0072, q[0] + 0.2]], '#a08a5c', J_HIRU(), 'hikari');
        });
        [[4.5, 4.64], [4.9, 5.0], [5.3, 5.46], [3.8, 3.92]].forEach(function (q, i) {
          k.hizashi([[10.45, 0.0078, q[0]], [10.45, 0.0078, q[1]], [8.75 - i * 0.12, 0.0078, q[1] + 0.1], [8.75 - i * 0.12, 0.0078, q[0] + 0.1]], '#8a7448', jmA, 'hikari');
        });
        function J_HIRU() { return JB.asa | JB.hiru; }
      })();
      k.men(cx, 0.0058, cz, U1 - U0 + 0.12, V1 - V0 + 0.12, { muki: 'u', t: 'yuka_me', ts: 1.2, mat: 'tr' });
      function ware(t, u, v, w, d, a, c, rz) { k.men(u, 0.0059, v, w, d, { muki: 'u', t: t, c: c || '#ffffff', a: a, rz: rz || 0, mat: 'tr' }); }
      ware('ware_hi', 6.5, 3.5, 2.7, 0.85, 0.13, '#fff3dc');
      ware('ware_hi', 4.85, 3.05, 1.1, 0.7, 0.11, '#fff3dc');
      ware('ware_hi', 10.05, 4.5, 1.3, 3.1, 0.08, '#ffe9b8');
      [[5.35, 4.0], [5.3, 5.36], [5.92, 5.38], [6.45, 4.7]].forEach(function (q) { ware('ware_dk', q[0], q[1], 0.6, 0.6, 0.08, '#6a4a30'); });
      ware('ware_dk', 5.6, 4.7, 1.9, 1.5, 0.045, '#6a4a30');
      var nSc = lv >= 2 ? 44 : 26, zones = [[5.0, 7.9, 3.3, 3.95, 0.3], [4.7, 6.7, 3.8, 5.7, 0.35], [4.2, 5.4, 2.85, 3.5, 0.15], [7.15, 7.75, 3.4, 6.0, 0.1], [8.3, 10.2, 5.95, 6.1, 0.1]];
      for (var si = 0; si < nSc; si++) {
        var z = zones[si % zones.length], su = z[0] + R() * (z[1] - z[0]), sv = z[2] + R() * (z[3] - z[2]);
        if (su > 7.75 && su < 10.25 && sv > 3.35 && sv < 5.95) continue;
        var ss = 0.34 + R() * 0.3;
        k.men(su, 0.0059, sv, ss, ss, { muki: 'u', t: 'kizu', rz: R() * 6.28, a: 0.55 + R() * 0.3, mat: 'tr' });
      }
      k.men(7.765, 0.0062, 4.65, 0.07, 2.5, { muki: 'u', t: 'fusa', c: '#efe6d0', ts: [0.07, 0.16], mat: 'tr' });
      k.men(10.235, 0.0062, 4.65, 0.07, 2.5, { muki: 'u', t: 'fusa', c: '#efe6d0', ts: [0.07, 0.16], mat: 'tr', flipU: true });
      var Y0 = 0.07, Y1 = CH - 0.045, TW = 0.92;
      function pieces(L0, L1, holes) {
        var out = [], cur = L0;
        holes.sort(function (p, q) { return p[0] - q[0]; });
        holes.forEach(function (hh) {
          if (hh[0] > cur + 0.01) out.push([cur, hh[0], Y0, Y1]);
          if (Y1 - hh[3] > 0.01) out.push([hh[0], hh[1], hh[3], Y1]);
          cur = hh[1];
        });
        if (L1 > cur + 0.01) out.push([cur, L1, Y0, Y1]);
        return out;
      }
      function kabe(muki, fix, L0, L1, holes, sgn) {
        pieces(L0, L1, holes).forEach(function (P) {
          var a = sgn > 0 ? (P[0] - L0) : (L1 - P[1]), b = a + (P[1] - P[0]);
          var o = { muki: muki, t: 'kabe_ao', mat: 'tr', uv: [[a / TW, P[2] / TW], [b / TW, P[2] / TW], [b / TW, P[3] / TW], [a / TW, P[3] / TW]] };
          var m = (P[0] + P[1]) / 2, ym = (P[2] + P[3]) / 2, w = P[1] - P[0], hh = P[3] - P[2];
          if (muki === 'f') k.men(m, ym, fix, w, hh, o); else if (muki === 'k') k.men(m, ym, fix, w, hh, o);
          else k.men(fix, ym, m, w, hh, o);
        });
      }
      kabe('f', V0 + 0.0025, U0, U1, [[4.45, 5.15, 0, 2.0], [8.6, 10.4, 0, 1.8]], 1);
      kabe('k', V1 - 0.0025, U0, U1, [], -1);
      kabe('l', U1 - 0.0025, V0, V1, [[3.0, 6.0, 0, 2.0]], 1);
      kabe('r', U0 + 0.0025, V0, V1, [[2.85, 3.65, 0, 2.0], [3.95, 4.7, 0, 2.0]], -1);
      var cy = CH - 0.045, cc = { c: '#f1ece1', kado: 0.004, sita: 0.08 };
      k.box(cx, cy, V0 + 0.012, U1 - U0, 0.045, 0.024, cc); k.box(cx, cy, V1 - 0.012, U1 - U0, 0.045, 0.024, cc);
      k.box(U0 + 0.012, cy, cz, 0.024, 0.045, V1 - V0 - 0.048, cc); k.box(U1 - 0.012, cy, cz, 0.024, 0.045, V1 - V0 - 0.048, cc);
      k.box(4.28, 1.15, V0 + 0.006, 0.118, 0.12, 0.012, { c: '#f3f1ea', kado: 0.004, sita: 0.06 });
      [-1, 1].forEach(function (sg) { k.box(4.28 + sg * 0.026, 1.17, V0 + 0.0135, 0.03, 0.06, 0.004, { c: '#e3dfd4', kado: 0.002, sita: 0.08 }); });
      k.men(4.28, 1.15, V0 + 0.0031, 0.17, 0.3, { muki: 'f', t: 'ware_dk', c: '#8a7660', a: 0.10, mat: 'tr' });
      k.men(U0 + 0.0031, 1.02, 4.9, 0.22, 0.42, { muki: 'r', t: 'ware_dk', c: '#8a7660', a: 0.075, mat: 'tr' });
      k.men(U0 + 0.0031, 1.02, 3.8, 0.19, 0.42, { muki: 'r', t: 'ware_dk', c: '#8a7660', a: 0.07, mat: 'tr' });
      function konsento(muki, wu, wv, y) {
        var south = muki === 's', X = south ? wu : wu + 0.005, Z = south ? wv - 0.005 : wv;
        k.box(X, y, Z, south ? 0.07 : 0.01, 0.115, south ? 0.01 : 0.07, { c: '#f3f1ea', kado: 0.003, sita: 0.05 });
        [-1, 1].forEach(function (sg) {
          [-1, 1].forEach(function (sh) {
            var sy = y + 0.0575 + sg * 0.027;
            k.box(south ? wu + sh * 0.011 : wu + 0.0105, sy - 0.011, south ? wv - 0.0105 : wv + sh * 0.011, south ? 0.004 : 0.002, 0.022, south ? 0.002 : 0.004, { c: '#6f6c66', kado: 0, sita: 0 });
          });
        });
      }
      konsento('s', 7.7, 6.21, 0.26); konsento('s', 4.4, 6.21, 0.26); konsento('w', 3.75, 5.6, 0.26);
      k.men(cx, CH - 0.0025, cz, U1 - U0, V1 - V0, { muki: 'd', t: 'tenjou_me', ts: 1.82, mat: 'tr' });
      var lu = zt ? zt[0] : 8.9, lv = zt ? zt[1] : 4.5, ty = 0.357;
      k.men(lu, ty, lv, zt ? 0.576 : 0.976, zt ? 0.976 : 0.576, { muki: 'u', t: 'ki_ue', ts: 0.6, mat: 'tr' });
      if (!zt) k.men(lu - 0.05, ty + 0.0004, lv + 0.17, 0.8, 0.2, { muki: 'u', t: 'ware_dk', c: '#7a5233', a: 0.07, mat: 'tr' });
      var ac = { t: 'ki_naka', kado: 0.003, sita: 0.2 };
      [-1, 1].forEach(function (sg) {
        if (zt) { k.box(lu + sg * 0.256, 0.268, lv, 0.018, 0.052, 0.83, ac); k.box(lu, 0.268, lv + sg * 0.456, 0.43, 0.052, 0.018, ac); return; }
        k.box(lu, 0.268, lv + sg * 0.256, 0.83, 0.052, 0.018, ac);
        k.box(lu + sg * 0.456, 0.268, lv, 0.018, 0.052, 0.43, ac);
      });
      [[-0.44, -0.24], [0.44, -0.24], [-0.44, 0.24], [0.44, 0.24]].forEach(function (q) { k.box(lu + q[zt ? 1 : 0], 0.0, lv + q[zt ? 0 : 1], 0.056, 0.008, 0.056, { c: '#4e3d30', kado: 0, sita: 0 }); });
      var tu = 5.6, tv = 4.675, dy = 0.7072;
      k.men(tu, dy, tv, 1.176, 0.726, { muki: 'u', t: 'ki_ue', ts: 0.6, mat: 'tr' });
      [[-0.1, -0.24], [-0.1, 0.24], [0.5, 0.0], [-0.55, 0.0]].forEach(function (q) { k.men(tu + q[0], dy + 0.0004, tv + q[1], 0.5, 0.26, { muki: 'u', t: 'ware_dk', c: '#7a5233', a: 0.07, mat: 'tr' }); });
      [[-0.54, -0.3], [0.54, -0.3], [-0.54, 0.3], [0.54, 0.3]].forEach(function (q) { k.box(tu + q[0], 0.0, tv + q[1], 0.058, 0.008, 0.058, { c: '#4e3d30', kado: 0, sita: 0 }); });
      [[10.55, 2.08, 2.79], [10.55, 2.08, 6.19]].forEach(function (q) { k.tama(q[0], q[1], q[2], 0.026, 0.026, 0.026, { c: '#d6d0c2', n: 8 }); });
      k.box(8.35, 0.425, 5.96, 0.045, 0.012, 0.17, { c: '#e6e8ea', ry: 0.25, kado: 0.004, sita: 0.1 });
      k.men(8.35, 0.4375, 5.96, 0.04, 0.15, { muki: 'u', t: 'rimo', c: '#ffffff', rz: -0.25, mat: 'op' });
      k.tama(9.84, 1.157, 5.99, 0.05, 0.056, 0.04, { c: '#efe6d6', n: 10 });
      k.tama(9.84, 1.225, 5.975, 0.034, 0.034, 0.031, { c: '#f2eadb', n: 10 });
      [-1, 1].forEach(function (sg) { k.tsutsu(9.84 + sg * 0.02, 1.25, 5.972, 0.012, 0.026, { c: '#e6dcca', n: 6, r2: 0.001, sita: 0.05 }); });
      var tops = 1.1, bk = [['#6d8fb3', 0.032, 0.22], ['#c7776a', 0.024, 0.25], ['#d9b66c', 0.036, 0.20], ['#7da58a', 0.027, 0.24], ['#e4dfd2', 0.03, 0.19], ['#8a78a8', 0.022, 0.23]];
      if (lv >= 2) bk.push(['#b9906a', 0.03, 0.21], ['#5f7f9a', 0.026, 0.245], ['#d6a3a0', 0.02, 0.18]);
      var bu = 10.0;
      bk.forEach(function (b, i) {
        k.box(bu + b[1] / 2, tops, 6.06, b[1], b[2], 0.15, { c: b[0], t: { k: 'hon_se', s: 'shiro', tb: 'shiro' }, fit: 'k', fc: { t: '#efe6d2', f: '#efe6d2' }, kado: 0.003, sita: 0.12 });
        bu += b[1] + 0.001;
      });
      k.tsutsu(9.68, tops, 6.09, 0.034, 0.11, { c: '#cfd9d6', r2: 0.02, n: 10, sita: 0.1, ct: '#9fb2ac' });
      for (var li = 0; li < 3; li++) k.men(9.68 + (li - 1) * 0.022, tops + 0.15, 6.09, 0.05, 0.085, { muki: 'f', ry: (li - 1) * 0.5, t: 'happa' });
      [[-0.62, -0.14], [0.62, -0.14], [-0.62, 0.14], [0.62, 0.14]].forEach(function (q) { k.tsutsu(8.8 + q[0], 0.0, 6.0 + q[1], 0.026, 0.008, { c: '#4e3d30', n: 8, sita: 0 }); });
      S.daidokoro(k);
    };
    S.daidokoro = function (k) {
      var kh = 0.855, kv0 = 2.76, ST = '#b9bec0', ST2 = '#9aa0a4';
      [[6.15, 2.848, 0.66, 0.024], [6.15, 3.292, 0.66, 0.024]].forEach(function (q) { k.box(q[0], kh, q[1], q[2], 0.012, q[3], { c: ST, kado: 0.003, sita: 0.05 }); });
      [5.82, 6.48].forEach(function (u) { k.box(u, kh, 3.07, 0.024, 0.012, 0.47, { c: ST, kado: 0.003, sita: 0.05 }); });
      k.tsutsu(6.03, kh + 0.007, 3.1, 0.042, 0.007, { c: ST2, n: 14, sita: 0 });
      k.box(6.19, kh + 0.255, kv0 + 0.06, 0.06, 0.016, 0.016, { c: '#c4c9cb', kado: 0.003, sita: 0.05 });
      k.tsutsu(6.36, kh, 2.83, 0.027, 0.15, { c: '#9fc7a8', n: 10, r2: 0.024, sita: 0.1 });
      k.tsutsu(6.36, kh + 0.15, 2.83, 0.012, 0.03, { c: '#f2f0ea', n: 8, sita: 0 });
      k.box(6.36 + 0.016, kh + 0.172, 2.83, 0.04, 0.012, 0.012, { c: '#f2f0ea', kado: 0.002, sita: 0.05 });
      k.box(6.28, kh, 2.82, 0.07, 0.025, 0.045, { c: '#e7d36a', kado: 0.008, sita: 0.1 });
      k.box(6.28, kh + 0.025, 2.82, 0.07, 0.008, 0.045, { c: '#6f9a6a', kado: 0.003, sita: 0.1 });
      k.tsutsu(5.8, kh + 0.12, 2.98, 0.03, 0.062, { c: '#f4f1ea', n: 10, r2: 0.027, sita: 0.1 });
      k.tsutsu(5.9, kh + 0.12, 3.07, 0.034, 0.05, { c: '#9fb8c8', n: 10, r2: 0.03, sita: 0.1 });
      k.tsutsu(5.8, kh + 0.12, 3.14, 0.027, 0.058, { c: '#e9c9c2', n: 10, r2: 0.024, sita: 0.1 });
      k.box(5.86, kh - 0.005, kv0 + 0.28, 0.27, 0.01, 0.37, { c: '#bfc4c6', kado: 0.003, sita: 0.05 });
      k.box(6.548, kh, 3.0, 0.1, 0.012, 0.3, { c: '#d9d3c4', kado: 0.004, sita: 0.05 });
      [[2.89, '#5a3a2a', 0.15, '#b8322a'], [2.96, '#d8a640', 0.18, '#e9e5d8'], [3.03, '#f2f0ea', 0.1, '#6a7f9a'], [3.1, '#efe6d4', 0.1, '#c9b27a']].forEach(function (b) {
        k.tsutsu(6.548, kh + 0.012, b[0], 0.022, b[2], { c: b[1], n: 10, r2: 0.019, sita: 0.1 });
        k.tsutsu(6.548, kh + 0.012 + b[2], b[0], 0.011, 0.022, { c: b[3], n: 8, sita: 0 });
      });
      [7.18, 7.42].forEach(function (u) { k.box(u, kh + 0.025, kv0 + 0.57, 0.03, 0.03, 0.014, { c: '#cfd2d4', kado: 0.004, sita: 0.1 }); });
      [[7.12, 2.97], [7.5, 2.97], [7.12, 3.18], [7.5, 3.18]].forEach(function (q) { k.box(q[0], kh + 0.065, q[1], 0.02, 0.012, 0.02, { c: '#2c2f31', kado: 0.002, sita: 0 }); });
      k.box(6.1, 1.452, kv0 + 0.3 - 0.005, 1.46, 0.02, 0.1, { c: '#dedad0', kado: 0.004, sita: 0.05 });
      [5.39, 6.81].forEach(function (u) { k.box(u, 1.452, kv0 + 0.3 - 0.005, 0.022, 0.058, 0.1, { c: '#cfcbc0', kado: 0.004, sita: 0.05 }); });
      k.box(6.52, 0.0, 3.98, 2.7, 0.005, 0.03, { c: '#b9a77a', kado: 0.002, sita: 0 });
      k.box(6.15, 0.0, 3.55, 0.95, 0.009, 0.46, { c: '#cfc8b4', kado: 0.004, sita: 0.1 });
      k.box(6.15, 0.009, 3.55, 0.9, 0.002, 0.42, { c: '#b8ae96', kado: 0, sita: 0 });
    };
    return S;
  };
})();
