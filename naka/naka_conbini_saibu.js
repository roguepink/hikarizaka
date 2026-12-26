(function () {
  'use strict';
  var N = window.HZ.naka, E = N.e;
  N.atlasHsaibu = N.atlasHsaibu || {}; N.atlasHsaibu.ekimae_conbini = 4096;
  N.conbiniSaibuMoyou = function (A, lv) {
    var Z = lv >= 2 ? 1.5 : 1;
    function px(n) { return Math.round(n * Z); }
    function poster(name, seed, c1, c2) {
      A.add(name, px(64), px(96), function (g, w, h) {
        var R = N.rand(seed), i;
        E.fill(g, '#fbfaf4', 0, 0, w, h); E.fill(g, c1, 0, 0, w, h * 0.22);
        g.fillStyle = '#ffffff'; g.fillRect(w * 0.1, h * 0.06, w * (0.5 + R() * 0.25), h * 0.05); g.fillRect(w * 0.1, h * 0.14, w * (0.25 + R() * 0.2), h * 0.035);
        g.fillStyle = c2; g.beginPath(); g.arc(w * 0.5, h * 0.5, w * 0.3, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.arc(w * 0.41, h * 0.41, w * 0.1, 0, 7); g.fill();
        g.fillStyle = '#5a5a5a';
        for (i = 0; i < 4; i++) g.fillRect(w * 0.1, h * (0.77 + i * 0.045), w * (0.8 - R() * 0.4 - (i === 3 ? 0.25 : 0)), h * 0.026);
        g.fillStyle = c1; g.beginPath(); g.arc(w * 0.84, h * 0.86, w * 0.1, 0, 7); g.fill();
        g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1; g.strokeRect(0.5, 0.5, w - 1, h - 1);
      }, 1, true);
    }
    poster('cvs_poster_a', 131, '#d8302a', '#f2c230');
    poster('cvs_poster_b', 137, '#2a7ac0', '#f08ab0');
    poster('cvs_poster_c', 149, '#4aa04a', '#f29a2a');
    A.add('cvs_pop', px(96), px(32), function (g, w, h) {
      E.fill(g, '#fffdf4', 0, 0, w, h); E.fill(g, '#d9a521', 0, 0, w, h * 0.16);
      g.fillStyle = '#e8503a'; g.beginPath(); g.arc(w * 0.18, h * 0.58, h * 0.28, 0, 7); g.fill();
      g.fillStyle = '#4a4a4a'; g.fillRect(w * 0.36, h * 0.38, w * 0.5, h * 0.12); g.fillRect(w * 0.36, h * 0.62, w * 0.32, h * 0.1);
      g.strokeStyle = 'rgba(0,0,0,0.22)'; g.strokeRect(0.5, 0.5, w - 1, h - 1);
    }, 1, true);
    A.add('cvs_keiji', px(128), px(80), function (g, w, h) {
      var R = N.rand(163);
      E.fill(g, '#b88a5a', 0, 0, w, h); E.tsubu(g, w, h, 500, '#8a5a3a', 0.3, 1, 5);
      [[8, 8, 40, 28, '#fffaf0'], [56, 6, 34, 40, '#e8f4ff'], [96, 10, 26, 30, '#fff0c8'], [10, 42, 34, 30, '#ffe0e8'], [52, 52, 44, 22, '#f4ffe8']].forEach(function (p) {
        E.fill(g, 'rgba(0,0,0,0.18)', p[0] + 1.5, p[1] + 1.5, p[2], p[3]); E.fill(g, p[4], p[0], p[1], p[2], p[3]);
        g.fillStyle = '#6a6a6a'; for (var i = 0; i < 3; i++) g.fillRect(p[0] + 4, p[1] + 6 + i * 6, (p[2] - 10) * (0.55 + R() * 0.4), 2.2);
        g.fillStyle = ['#e8503a', '#3a8ad8', '#f2c230'][(R() * 3) | 0]; g.beginPath(); g.arc(p[0] + p[2] / 2, p[1] + 2, 1.8, 0, 7); g.fill();
      });
    }, 1, true);
    A.add('cvs_kizu', px(256), px(192), function (g, w, h) {
      var R = N.rand(167), i; g.clearRect(0, 0, w, h);
      for (i = 0; i < 44; i++) {
        var x = 10 + R() * (w - 20), y = 10 + R() * (h - 20), a = R() * Math.PI, L = (6 + R() * 30) * Z, dx = Math.cos(a) * L, dy = Math.sin(a) * L;
        g.strokeStyle = 'rgba(90,86,78,' + (0.12 + R() * 0.16).toFixed(2) + ')'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + dy); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,' + (0.18 + R() * 0.2).toFixed(2) + ')'; g.beginPath(); g.moveTo(x + 1.2, y + 1); g.lineTo(x + dx + 1.2, y + dy + 1); g.stroke();
      }
    }, 1, true);
    A.add('cvs_ware', 128, 128, function (g, w, h) { E.boketa(g, w, h, 'rgba(96,88,76,1)'); }, 1, true);
    A.add('cvs_kasure', px(64), px(128), function (g, w, h) {
      g.clearRect(0, 0, w, h); g.save(); g.translate(w * 0.5, h * 0.5); g.rotate(0.45);
      var gr = g.createLinearGradient(-w * 0.35, 0, w * 0.35, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(-w * 0.35, -h, w * 0.7, h * 2);
      g.restore(); g.save(); g.translate(w * 0.82, h * 0.5); g.rotate(0.45); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-2, -h, 4, h * 2); g.restore();
    }, 1, true);
    A.add('cvs_tenjou_me', px(512), px(512), function (g, w, h) {
      g.clearRect(0, 0, w, h);
      function line(x0, y0, x1, y1) {
        g.strokeStyle = 'rgba(120,110,92,0.22)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 1.5, y0 + 1.5); g.lineTo(x1 + 1.5, y1 + 1.5); g.stroke();
      }
      line(0.5, 0, 0.5, h); line(w / 2, 0, w / 2, h); line(0, 0.5, w / 2, 0.5); line(w / 2, h / 2, w, h / 2);
      E.tsubu(g, w, h, 600, '#8a8270', 0.05, 1, 19);
    }, 1.82);
  };
  N.conbiniSaibu = function (lv, o0) {
    var S = {}, rs = N.rand(9127), SW = o0.SW, IRO = o0.IRO;
    var many = lv >= 2;
    S.uriba = function (k, M, GOND) {
      var CH = 2.8;
      function ware(t, u, v, w, d, c, a, rz, y) { M.men(k, u, y || 0.0066, v, w, d, 'ue', { t: t, c: c, a: a, rz: rz || 0, mat: 'tr' }); }
      ware('cvs_kizu', 1.6, 2.0, 2.9, 2.2, '#ffffff', 0.85, 0.15);
      ware('cvs_kizu', 2.7, 8.5, 3.0, 5.6, '#ffffff', 0.6, 0, 0.0069);
      ware('cvs_ware', 2.95, 1.7, 1.0, 2.9, '#ffffff', 0.32, 0, 0.0072);
      ware('cvs_ware', 1.1, 3.4, 1.0, 0.9, '#ffffff', 0.28, 0.4, 0.0074);
      [[4.45, 6.5], [4.5, 10.0], [4.4, 13.2]].forEach(function (q, i) { ware('cvs_ware', q[0], q[1], 0.9 + i * 0.1, 1.1, '#ffffff', 0.28, i, 0.0076 + i * 0.0001); });
      M.box(k, 0.0, 0.2, 0, 0.014, 1.1, 2.9, { c: '#a8aeb2', kado: 0 });
      M.box(k, 0.06, 0.075, 0.014, 0.02, 1.1, 2.9, { c: '#6a7076', kado: 0 }); M.box(k, 0.12, 0.135, 0.014, 0.02, 1.1, 2.9, { c: '#6a7076', kado: 0 });
      M.tsutsu(k, 0.5, 0.0, 0.38, 0.11, 0.5, { c: '#8a9096', n: 12 });
      M.tsutsu(k, 0.5, 0.5, 0.38, 0.1, 0.012, { c: '#5a6066', n: 12 });
      [[0.46, 0.34, '#2a4a7a', 0.3], [0.54, 0.4, '#c8281e', 0.25], [0.49, 0.43, '#f2c230', 0.22]].forEach(function (q) {
        M.tsutsu(k, q[0], 0.46, q[1], 0.011, q[3], { c: q[2], n: 6 }); M.box(k, q[0] - 0.02, q[0] + 0.02, 0.46 + q[3], 0.46 + q[3] + 0.035, q[1] - 0.012, q[1] + 0.012, { c: '#3a3a3a', kado: 0 });
      });
      var WV = 0.082;
      M.box(k, 0.55, 1.65, 1.17, 1.93, WV, WV + 0.014, { c: '#8a6a4a', sita: 0.1, kado: 0 });
      M.men(k, 1.1, 1.55, WV + 0.0145, 1.0, 0.7, 'kita', { t: 'cvs_keiji' });
      M.box(k, 1.9, 2.4, 1.42, 2.1, WV, WV + 0.004, { c: '#fbfaf4', kado: 0 }); M.men(k, 2.15, 1.76, WV + 0.0045, 0.5, 0.68, 'kita', { t: 'cvs_poster_a' });
      M.box(k, 2.95, 3.35, 1.55, 2.1, WV, WV + 0.004, { c: '#fbfaf4', kado: 0 }); M.men(k, 3.15, 1.825, WV + 0.0045, 0.4, 0.55, 'kita', { t: 'cvs_poster_b' });
      M.tsutsu(k, 2.6, 0.0, 0.2, 0.075, 0.42, { c: '#c8281e', n: 12 }); M.tsutsu(k, 2.6, 0.42, 0.2, 0.03, 0.06, { c: '#2a2a2a', n: 8 });
      M.box(k, 2.57, 2.63, 0.45, 0.52, 0.16, 0.2, { c: '#2a2a2a' }); M.tsutsu(k, 2.6, 0.18, 0.2, 0.077, 0.1, { c: '#f4f0e0', n: 12 });
      M.box(k, 2.52, 2.68, 1.5, 1.74, WV, WV + 0.006, { c: '#c8281e', kado: 0 }); M.box(k, 2.56, 2.64, 1.56, 1.68, WV + 0.006, WV + 0.0065, { c: '#fbfaf4', kado: 0 });
      M.box(k, 0.42, 0.5, 1.15, 1.31, WV, WV + 0.008, { c: '#f4f2ec', kado: 0 }); M.box(k, 0.44, 0.48, 1.18, 1.22, WV + 0.008, WV + 0.0105, { c: '#d8d4ca', kado: 0 }); M.box(k, 0.44, 0.48, 1.24, 1.28, WV + 0.008, WV + 0.0105, { c: '#d8d4ca', kado: 0 });
      M.box(k, 2.9, 2.98, 0.3, 0.42, 0.1, 0.11, { c: '#f4f2ec', kado: 0 }); M.box(k, 2.93, 2.95, 0.34, 0.38, 0.11, 0.112, { c: '#3a3a3a', kado: 0 });
      M.men(k, 2.8, CH - 0.004, 8.0, 5.4, 16.0, 'shita', { t: 'cvs_tenjou_me', ts: 1, c: '#ffffff', mat: 'tr', a: 1 });
      [2.7, 7.9, 13.1].forEach(function (av, ai) {
        M.box(k, 2.1, 2.94, CH - 0.14, CH - 0.004, av - 0.42, av + 0.42, { c: '#f2f0ea', sita: 0.12 });
        M.box(k, 2.2, 2.84, CH - 0.152, CH - 0.14, av - 0.32, av + 0.32, { c: '#e2dfd8', kado: 0 });
        [-0.2, 0, 0.2].forEach(function (dv) { M.box(k, 2.25, 2.79, CH - 0.158, CH - 0.152, av + dv - 0.025, av + dv + 0.025, { c: '#8a8e92', kado: 0 }); });
        if (ai === 0) M.box(k, 2.9, 2.94, CH - 0.08, CH - 0.02, av + 0.42, av + 0.46, { c: '#d8d4ca', kado: 0 });
      });
      M.tsutsu(k, 4.5, CH - 0.04, 6.5, 0.055, 0.04, { c: '#f4f2ec', n: 10 }); M.tsutsu(k, 4.5, CH - 0.046, 6.5, 0.018, 0.006, { c: '#c8281e', n: 6 });
      M.tsutsu(k, 1.4, CH - 0.05, 3.2, 0.09, 0.05, { c: '#e8e4dc', n: 10 }); M.tsutsu(k, 1.4, CH - 0.056, 3.2, 0.065, 0.006, { c: '#8a8e92', n: 10 });
      M.box(k, 4.6, 4.64, CH - 0.04, CH, 6.5, 8.0, { c: '#e8e4dc', kado: 0 });
      [[6.35, 0.5, 0.7, 'cvs_poster_c', 1.85], [9.2, 0.45, 0.62, 'cvs_poster_a', 1.9], [11.3, 0.5, 0.7, 'cvs_poster_b', 1.82]].forEach(function (q) {
        M.men(k, 0.196, q[4], q[0], q[1], q[2], 'oku', { t: q[3] });
      });
      GOND.forEach(function (G, gi) {
        var gv = G.v;
        [-0.34, 0.34].forEach(function (dv) { M.box(k, 2.9, 2.916, 2.28, 2.8, gv + dv - 0.006, gv + dv + 0.006, { c: '#8a8e92', kado: 0 }); });
        M.box(k, 2.885, 2.915, 2.0, 2.28, gv - 0.4, gv + 0.4, { c: G.col, sita: 0.1 });
        M.men(k, 2.883, 2.14, gv, 0.52, 0.2, 'mae', { t: 'cvs_pop' });
        M.men(k, 2.8, 1.56, gv + (gi % 2 ? 0.12 : -0.12), 0.34, 0.11, 'mae', { t: 'cvs_pop' });
        M.box(k, 2.8, 2.806, 1.46, 1.5, gv + (gi % 2 ? 0.12 : -0.12) - 0.17, gv + (gi % 2 ? 0.12 : -0.12) + 0.17, { c: '#e8e4dc', kado: 0 });
      });
      M.box(k, 3.55, 3.75, 1.0, 1.02, 0.22, 0.42, { c: '#c8c4ba', kado: 0 });
      [0, 1, 2].forEach(function (rw) {
        M.box(k, 3.57 + rw * 0.0, 3.73, 1.02 + rw * 0.07, 1.025 + rw * 0.07, 0.24, 0.4, { c: '#e8e4dc', kado: 0 });
        for (var ci = 0; ci < 4; ci++) M.box(k, 3.575 + rw * 0.018, 3.615 + rw * 0.018, 1.025 + rw * 0.07, 1.075 + rw * 0.07, 0.245 + ci * 0.04, 0.275 + ci * 0.04, { c: IRO[(rw * 4 + ci * 3 + 1) % IRO.length], kado: 0 });
      });
      M.box(k, 3.725, 3.735, 1.02, 1.27, 0.22, 0.42, { c: '#9aa0a4', kado: 0 });
      M.tsutsu(k, 3.47, 1.0, 1.7, 0.05, 0.13, { c: '#dfeaf0', n: 10, mat: 'tr', a: 0.4 }); M.tsutsu(k, 3.47, 1.13, 1.7, 0.052, 0.012, { c: '#d9a521', n: 10 });
      for (var cj = 0; cj < (many ? 7 : 4); cj++) M.tsutsu(k, 3.46 + (cj % 3) * 0.012, 1.002 + cj * 0.006, 1.69 + (cj % 2) * 0.014, 0.022, 0.006, { c: cj % 3 ? '#c8c8c0' : '#d89a3a', n: 8 });
      M.tsutsu(k, 3.46, 1.0, 0.55, 0.032, 0.08, { c: '#4a6a8a', n: 8 });
      [['#2a2a2a', -0.01], ['#c8281e', 0.0], ['#2a4a7a', 0.012]].forEach(function (q, i) { M.tsutsu(k, 3.46 + q[1], 1.06, 0.55 + (i - 1) * 0.008, 0.004, 0.07, { c: q[0], n: 5 }); });
      M.box(k, 3.76, 3.9, 1.0, 1.1, 2.62, 2.84, { c: '#e8e4dc', sita: 0.1 }); M.box(k, 3.77, 3.89, 1.1, 1.16, 2.65, 2.8, { c: '#fbfbf6', mat: 'tr', a: 0.7, kado: 0 });
      M.box(k, 5.18, 5.5, 1.9, 2.2, 0.5, 1.0, { c: '#b88a58', sita: 0.12 }); M.box(k, 5.18, 5.5, 1.9, 1.94, 0.5, 1.0, { c: '#9a7040', kado: 0 }); M.box(k, 5.18, 5.5, 2.08, 2.1, 0.7, 0.8, { c: '#e8e4dc', kado: 0 });
      M.box(k, 5.2, 5.52, 1.9, 2.12, 1.4, 1.9, { c: '#c4966a', sita: 0.12 });
      M.box(k, 5.18, 5.5, 1.9, 2.06, 2.7, 3.3, { c: '#f4efe0', sita: 0.1 });
      M.box(k, 5.18, 5.5, 2.06, 2.34, 2.9, 3.4, { c: '#b88a58', sita: 0.12 });
      M.box(k, 4.96, 5.0, 0.0, 0.14, 4.62, 15.18, { c: '#6a7074', kado: 0 });
      for (var gdv = 4.65; gdv < 15.0; gdv += 1.5) M.men(k, 4.955, 1.05, gdv + 0.4, 0.78, 1.75, 'mae', { t: 'cvs_kasure', mat: 'tr', a: 0.5 });
      M.box(k, 5.46, 5.52, 2.04, 2.3, 3.95, 4.75, { c: '#1e9a52', sita: 0.1, e: 0.9 });
      M.box(k, 5.455, 5.46, 2.12, 2.22, 4.2, 4.5, { c: '#f8fbf8', kado: 0 }); M.box(k, 5.452, 5.455, 2.15, 2.19, 4.05, 4.15, { c: '#f8fbf8', kado: 0 });
      M.box(k, 5.5, 5.52, 0.0, 0.05, 3.95, 4.75, { c: '#7a7a7a', kado: 0 });
      M.box(k, 5.5, 5.52, 0.5, 0.56, 3.97, 4.73, { c: '#e0dcd2', kado: 0 });
      M.box(k, 0.5, 0.56, 0.86, 0.9, 14.15, 15.1, { c: '#9aa0a4', kado: 0 });
    };
    return S;
  };
})();
