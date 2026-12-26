(function () {
  'use strict';
  var N = window.HZ.naka, E = N.e;
  N.panYukaKabe = function (A, lv) {
    var Z = lv >= 2 ? 1.5 : 1;
    function px(n) { return Math.round(n * Z); }
    A.add('yuka_terra', px(512), px(512), function (g, w, h) {
      var R = N.rand(821), nx = 4, tw = w / nx, th = h / nx, gr = Math.max(3, w / 100), b = N.rgb('#c98f6a');
      g.fillStyle = '#8c5d46'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < nx; i++) for (var j = 0; j < nx; j++) {
        var k = 1 + (R() - 0.5) * 0.16, x0 = i * tw + gr / 2, y0 = j * th + gr / 2, ww = tw - gr, hh = th - gr;
        g.fillStyle = 'rgb(' + Math.min(255, b[0] * 255 * k | 0) + ',' + Math.min(255, b[1] * 255 * k | 0) + ',' + Math.min(255, b[2] * 255 * k | 0) + ')';
        g.fillRect(x0, y0, ww, hh);
        var gd = g.createLinearGradient(x0, y0, x0 + ww, y0 + hh); gd.addColorStop(0, 'rgba(255,236,208,0.16)'); gd.addColorStop(0.5, 'rgba(255,236,208,0)'); gd.addColorStop(1, 'rgba(90,50,34,0.14)');
        g.fillStyle = gd; g.fillRect(x0, y0, ww, hh);
        for (var m = 0; m < 14; m++) { g.fillStyle = R() < 0.5 ? 'rgba(112,64,44,' + (0.05 + R() * 0.07).toFixed(3) + ')' : 'rgba(255,226,190,' + (0.05 + R() * 0.07).toFixed(3) + ')'; g.beginPath(); g.arc(x0 + R() * ww, y0 + R() * hh, (3 + R() * 9) * Z, 0, 7); g.fill(); }
        g.fillStyle = 'rgba(255,240,214,0.30)'; g.fillRect(x0, y0, ww, Math.max(1.5, w / 256));
        g.fillStyle = 'rgba(70,38,26,0.26)'; g.fillRect(x0, y0 + hh - Math.max(1.5, w / 256), ww, Math.max(1.5, w / 256));
        if (R() < 0.3) {
          var cx = R() < 0.5 ? x0 : x0 + ww, cy = R() < 0.5 ? y0 : y0 + hh, sg = cx === x0 ? 1 : -1, sh = cy === y0 ? 1 : -1, cs = (4 + R() * 7) * Z;
          g.fillStyle = '#8c5d46'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sg * cs, cy); g.lineTo(cx, cy + sh * cs); g.closePath(); g.fill();
        }
        if (R() < 0.12) {
          g.strokeStyle = 'rgba(70,40,28,0.32)'; g.lineWidth = 1; g.beginPath(); var sx = x0 + R() * ww, sy = y0 + R() * hh; g.moveTo(sx, sy);
          for (var q = 0; q < 4; q++) { sx += (R() - 0.5) * 18 * Z; sy += (R() - 0.2) * 14 * Z; g.lineTo(sx, sy); } g.stroke();
        }
      }
      E.tsubu(g, w, h, px(900), '#6a4030', 0.12, 1, 23);
    }, 1.2);
    A.add('kabe_pan', px(256), px(256), function (g, w, h) {
      var R = N.rand(823);
      E.fill(g, '#f6ead2', 0, 0, w, h);
      for (var x = 0; x < w; x += 3) { g.fillStyle = ((x / 3) & 1) ? 'rgba(255,255,255,0.06)' : 'rgba(150,120,80,0.05)'; g.fillRect(x, 0, 1.5, h); }
      E.tsubu(g, w, h, px(900), '#d8c4a0', 0.3, 1, 5);
      for (var i = 0; i < 20; i++) { g.fillStyle = 'rgba(160,130,86,' + (0.03 + R() * 0.04).toFixed(3) + ')'; g.fillRect(R() * w, R() * h, 1, 6 + R() * 18); }
      g.fillStyle = 'rgba(150,124,86,0.20)'; g.fillRect(0, 0, 1.8 * Z, h);
      g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(1.8 * Z, 0, 1.2 * Z, h);
    }, 0.92);
  };
  N.panSaibuMoyou = function (A, lv) {
    if (N.panYukaKabe2) N.panYukaKabe2(A, lv);
    var Z = lv >= 2 ? 1.5 : 1;
    function px(n) { return Math.round(n * Z); }
    A.add('pan_tenjou_me', px(512), px(512), function (g, w, h) {
      g.clearRect(0, 0, w, h);
      function line(x0, y0, x1, y1) {
        g.strokeStyle = 'rgba(120,96,64,0.20)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + 1.5, y0 + 1.5); g.lineTo(x1 + 1.5, y1 + 1.5); g.stroke();
      }
      line(0.5, 0, 0.5, h); line(w / 2, 0, w / 2, h); line(0, 0.5, w / 2, 0.5); line(w / 2, h / 2, w, h / 2);
      E.tsubu(g, w, h, 700, '#9a8460', 0.05, 1, 17);
    }, 1.82);
    A.add('pan_ware_hi', 128, 128, function (g, w, h) { E.boketa(g, w, h, 'rgba(255,238,208,1)'); }, 1, true);
    A.add('pan_ware_dk', 128, 128, function (g, w, h) { E.boketa(g, w, h, 'rgba(92,58,34,1)'); }, 1, true);
    A.add('pan_hikari_suji', 32, 128, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      var gv = g.createLinearGradient(0, 0, 0, h); gv.addColorStop(0, 'rgba(255,255,255,0.9)'); gv.addColorStop(0.55, 'rgba(255,255,255,0.4)'); gv.addColorStop(1, 'rgba(255,255,255,0.12)');
      g.fillStyle = gv; g.fillRect(0, 0, w, h);
      var gh = g.createLinearGradient(0, 0, w, 0); gh.addColorStop(0, 'rgba(255,255,255,0)'); gh.addColorStop(0.3, 'rgba(255,255,255,1)'); gh.addColorStop(0.7, 'rgba(255,255,255,1)'); gh.addColorStop(1, 'rgba(255,255,255,0)');
      g.globalCompositeOperation = 'destination-in'; g.fillStyle = gh; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
    }, 1, true);
    A.add('pan_kizu', px(256), px(256), function (g, w, h) {
      var R = N.rand(825); g.clearRect(0, 0, w, h);
      for (var i = 0; i < 12; i++) {
        var x = 20 + R() * (w - 40), y = 20 + R() * (h - 40), a = R() * Math.PI, L = (12 + R() * 48) * Z, dx = Math.cos(a) * L, dy = Math.sin(a) * L;
        g.strokeStyle = 'rgba(255,228,196,' + (0.28 + R() * 0.26).toFixed(2) + ')'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + dy); g.stroke();
        g.strokeStyle = 'rgba(70,40,26,' + (0.20 + R() * 0.18).toFixed(2) + ')'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 1.3, y + 1.1); g.lineTo(x + dx + 1.3, y + dy + 1.1); g.stroke();
      }
    }, 0.6, true);
    A.add('pan_sure', 128, 32, function (g, w, h) {
      g.clearRect(0, 0, w, h); var R = N.rand(827);
      for (var i = 0; i < 9; i++) { g.strokeStyle = 'rgba(96,66,44,' + (0.10 + R() * 0.12).toFixed(2) + ')'; g.lineWidth = 1 + R() * 1.4; g.beginPath(); var x = R() * w, y = R() * h; g.moveTo(x, y); g.lineTo(x + 6 + R() * 26, y + (R() - 0.5) * 6); g.stroke(); }
    }, 1, true);
  };
  N.panYukaKabe2 = function (A, lv) {
    var Z = lv >= 2 ? 1.5 : 1;
    function px(n) { return Math.round(n * Z); }
    A.add('tile_pan', px(512), px(512), function (g, w, h) {
      var R = N.rand(851), nx = 8, tw = w / nx, th = h / nx, gr = Math.max(3, w / 160);
      g.fillStyle = '#b9b5a8'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < nx; i++) for (var j = 0; j < nx; j++) {
        var k = 0.965 + R() * 0.05; g.fillStyle = 'rgb(' + (244 * k | 0) + ',' + (244 * k | 0) + ',' + (238 * k | 0) + ')'; g.fillRect(i * tw + gr / 2, j * th + gr / 2, tw - gr, th - gr);
        g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(i * tw + gr / 2, j * th + gr / 2, tw - gr, gr * 0.8);
        g.fillStyle = 'rgba(120,112,96,0.14)'; g.fillRect(i * tw + gr / 2, j * th + th - gr * 1.4, tw - gr, gr * 0.9);
        if (R() < 0.06) { g.fillStyle = '#b9b5a8'; g.beginPath(); g.moveTo(i * tw + tw - gr / 2, j * th + gr / 2); g.lineTo(i * tw + tw - gr / 2 - (5 + R() * 6) * Z, j * th + gr / 2); g.lineTo(i * tw + tw - gr / 2, j * th + gr / 2 + (5 + R() * 6) * Z); g.fill(); }
        if (R() < 0.05) { g.strokeStyle = 'rgba(110,100,84,0.3)'; g.lineWidth = 1; g.beginPath(); var sx = i * tw + R() * tw, sy = j * th + R() * th; g.moveTo(sx, sy); g.lineTo(sx + (R() - 0.5) * 24 * Z, sy + R() * 22 * Z); g.stroke(); }
      }
      for (var m = 0; m < 10; m++) { g.fillStyle = 'rgba(150,134,100,' + (0.04 + R() * 0.05).toFixed(3) + ')'; g.beginPath(); g.ellipse(R() * w, R() * h, (12 + R() * 30) * Z, (6 + R() * 16) * Z, R() * 3, 0, 7); g.fill(); }
      E.tsubu(g, w, h, px(500), '#9a9180', 0.1, 1, 29);
    }, 1.2);
    A.add('yuka_hai_pan', px(512), px(512), function (g, w, h) {
      var R = N.rand(853), nx = 4, tw = w / nx, th = h / nx, gr = Math.max(3, w / 110), b = [189, 186, 178];
      g.fillStyle = '#7e7b72'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < nx; i++) for (var j = 0; j < nx; j++) {
        var k = 0.93 + R() * 0.12, x0 = i * tw + gr / 2, y0 = j * th + gr / 2; g.fillStyle = 'rgb(' + (b[0] * k | 0) + ',' + (b[1] * k | 0) + ',' + (b[2] * k | 0) + ')'; g.fillRect(x0, y0, tw - gr, th - gr);
        for (var m = 0; m < 5; m++) { g.fillStyle = R() < 0.4 ? 'rgba(80,76,66,' + (0.02 + R() * 0.025).toFixed(3) + ')' : 'rgba(255,255,255,' + (0.04 + R() * 0.05).toFixed(3) + ')'; g.beginPath(); g.arc(x0 + R() * (tw - gr), y0 + R() * (th - gr), (4 + R() * 12) * Z, 0, 7); g.fill(); }
        g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(x0, y0, tw - gr, Math.max(1.5, w / 256));
        if (R() < 0.25) { var cx = R() < 0.5 ? x0 : x0 + tw - gr, cy = R() < 0.5 ? y0 : y0 + th - gr, sg = cx === x0 ? 1 : -1, sh = cy === y0 ? 1 : -1, cs = (4 + R() * 6) * Z; g.fillStyle = '#7e7b72'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sg * cs, cy); g.lineTo(cx, cy + sh * cs); g.fill(); }
      }
      E.tsubu(g, w, h, px(500), '#6e6a60', 0.07, 1, 31);
    }, 1.2);
    A.add('stain_pan', px(128), px(128), function (g, w, h) {
      var R = N.rand(855), gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e6e8ea'); gr.addColorStop(0.5, '#c8ccd0'); gr.addColorStop(1, '#dfe2e4'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 50; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.07)' : 'rgba(90,100,110,0.045)'; g.fillRect(0, R() * h, w, 1); }
      g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(0, h * 0.2, w, 3 * Z);
      for (var j = 0; j < 5; j++) { var x = R() * w, y = R() * h, a = (R() - 0.5) * 0.6, L = (6 + R() * 16) * Z; g.strokeStyle = 'rgba(255,255,255,0.32)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); g.strokeStyle = 'rgba(70,78,86,0.12)'; g.beginPath(); g.moveTo(x + 1, y + 1); g.lineTo(x + Math.cos(a) * L + 1, y + Math.sin(a) * L + 1); g.stroke(); }
    }, 0.8);
  };
  N.atlasHsaibu = N.atlasHsaibu || {}; N.atlasHsaibu.shoutengai_bakery = 4096;
  N.panSaibu = function (lv, o0) {
    var S = {}, rs = N.rand(8123);
    S.pan_n = lv >= 2 ? 22 : 16;
    S.uriba = function (k, M, ru, o) {
      var CH = 2.7, U0 = ru.u0, U1 = ru.u1, V0 = ru.v0, V1 = ru.v1;
      function ware(t, u, v, w, d, c, a, rz) { M.men(k, u, 0.0064 + (rs() * 0.0006), v, w, d, 'ue', { t: t, c: c, a: a, rz: rz || 0, mat: 'tr' }); }
      (function () {
        var jmA = N.JBIT.asa | N.JBIT.hiru;
        [[1.15, 0.34], [1.95, 0.34], [2.75, 0.34], [3.3, 0.2]].forEach(function (q, i) {
          M.hizashi(k, [[q[0] - q[1] / 2, 2.0, 0.06], [q[0] + q[1] / 2, 2.0, 0.06], [q[0] + q[1] / 2 + 0.28, 0.02, 1.95], [q[0] - q[1] / 2 + 0.28, 0.02, 1.95]], i % 2 ? '#a08a5c' : '#b09a68', jmA, 'pan_hikari_suji');
        });
        M.hizashi(k, [[0.7, 0.0085, 0.5], [3.5, 0.0085, 0.5], [3.9, 0.0085, 2.1], [1.1, 0.0085, 2.1]], '#8a7650', jmA, 'hikari');
        [[1.1, 0.1], [1.95, 0.1], [2.8, 0.1], [3.35, 0.07]].forEach(function (q) {
          M.hizashi(k, [[q[0] - q[1] / 2, 0.0092, 1.5], [q[0] + q[1] / 2, 0.0092, 1.5], [q[0] + q[1] / 2 + 0.5, 0.0092, 3.3], [q[0] - q[1] / 2 + 0.5, 0.0092, 3.3]], '#7a6644', jmA, 'hikari');
        });
      })();
      M.men(k, (U0 + U1) / 2, CH - 0.0025, (V0 + V1) / 2, U1 - U0, V1 - V0, 'shita', { t: 'pan_tenjou_me', ts: 1.82, mat: 'tr' });
      ware('pan_ware_hi', 0.95, 3.6, 1.1, 1.6, '#fff0d8', 0.22, 0.2);
      ware('pan_ware_hi', 2.4, 3.4, 1.3, 1.8, '#fff0d8', 0.16, -0.3);
      ware('pan_ware_hi', 2.2, 6.3, 0.9, 0.7, '#fff0d8', 0.18, 0.1);
      ware('pan_ware_dk', 2.6, 0.4, 3.4, 0.5, '#6a4030', 0.2, 0);
      ware('pan_ware_dk', 4.7, 3.6, 0.7, 6.2, '#6a4030', 0.16, 0);
      ware('pan_ware_dk', 0.3, 5.9, 0.5, 2.7, '#6a4030', 0.14, 0);
      [[1.5, 1.2], [3.4, 2.9], [1.0, 5.5], [3.9, 6.5], [2.2, 4.4], [0.8, 3.6], [4.3, 1.6]].forEach(function (p) {
        M.men(k, p[0], 0.0068, p[1], 0.7, 0.7, 'ue', { t: 'pan_kizu', rz: rs() * 6.28, a: 0.5 + rs() * 0.3, mat: 'tr' });
      });
      M.box(k, 0.2, 0.46, 0.0, 0.014, 2.72, 4.48, { c: '#b4b8b9', sita: 0.1, kado: 0.004 });
      M.box(k, 0.30, 0.31, 0.014, 0.019, 2.74, 4.46, { c: '#8c9092', sita: 0.1, kado: 0 });
      M.men(k, 2.7, 0.07, 0.092, 4.2, 0.12, 'kita', { t: 'pan_sure', c: '#ffffff', a: 0.9, mat: 'tr' });
      M.men(k, 2.5, 0.07, 7.158, 4.0, 0.12, 'minami', { t: 'pan_sure', c: '#ffffff', a: 0.9, mat: 'tr' });
      M.men(k, 0.2112, 0.07, 3.6, 4.4, 0.12, 'oku', { t: 'pan_sure', c: '#ffffff', a: 0.9, mat: 'tr' });
      M.men(k, 4.9438, 0.07, 3.0, 5.6, 0.12, 'mae', { t: 'pan_sure', c: '#ffffff', a: 0.9, mat: 'tr' });
      [[0.2112, 1.05, 2.58, 0.22, 0.5, 'oku'], [0.2112, 1.05, 4.62, 0.22, 0.5, 'oku']].forEach(function (q) {
        M.men(k, q[0], q[1], q[2], q[3], q[4], q[5], { t: 'pan_ware_dk', c: '#7a5a3a', a: 0.30, mat: 'tr' });
      });
      M.men(k, 4.9442, 1.1, 6.1, 0.3, 0.6, 'mae', { t: 'pan_ware_dk', c: '#7a5a3a', a: 0.24, mat: 'tr' });
      M.men(k, 3.4, 2.2, 7.1585, 3.4, 0.5, 'minami', { t: 'pan_ware_hi', c: '#fff4d0', a: 0.22, mat: 'tr' });
      M.box(k, 0.21, 0.228, 1.18, 1.32, 4.74, 4.83, { c: '#efe9dc', sita: 0.12, kado: 0.006 });
      M.box(k, 0.228, 0.236, 1.22, 1.28, 4.766, 4.784, { c: '#d9d3c4', sita: 0.1, kado: 0.002 });
      M.box(k, 0.228, 0.236, 1.22, 1.28, 4.796, 4.814, { c: '#d9d3c4', sita: 0.1, kado: 0.002 });
      M.box(k, 0.21, 0.226, 0.28, 0.38, 3.2, 3.29, { c: '#efe9dc', sita: 0.12, kado: 0.005 });
      M.box(k, 0.226, 0.231, 0.30, 0.31, 3.222, 3.228, { c: '#3a342c', sita: 0, kado: 0 }); M.box(k, 0.226, 0.231, 0.30, 0.31, 3.252, 3.258, { c: '#3a342c', sita: 0, kado: 0 });
      for (var s = 0; s < 7; s++) {
        var su = 3.1 + (s % 2) * 0.22, sv = 4.45 + s * 0.2;
        if (s % 3 === 0) {
          M.tama(k, su, 0.736, sv, 0.04, 0.016, 0.044, { c: '#fff6e6', n: 12, jm: o && o.jm });
          M.tama(k, su, 0.76, sv, 0.016, 0.014, 0.016, { c: '#d23a3a', n: 10 });
        } else {
          M.tama(k, su, 0.712, sv, 0.058, 0.01, 0.036, { c: '#f1d98e', n: 12 });
        }
      }
      for (var bi = 0; bi < 6; bi++) M.box(k, 3.4 + (bi % 3) * 0.075, 3.4 + (bi % 3) * 0.075 + 0.05, 1.15, 1.162, 6.66 + ((bi / 3) | 0) * 0.07, 6.66 + ((bi / 3) | 0) * 0.07 + 0.05, { c: '#c8ccd0', sita: 0.1, kado: 0.004 });
      M.box(k, 3.56, 3.7, 0.99, 1.06, 6.7, 6.88, { c: '#4a4e52', sita: 0.1, kado: 0.006 });
    };
    S.chuubou = function (k, M, o) {
      var MET = '#8a8e92', MET2 = '#c8ccd0';
      for (var od = 0; od < 3; od++) {
        var oy = 0.35 + od * 0.5;
        M.box(k, 6.14, 6.26, oy + 0.15, oy + 0.27, 6.385, 6.42, { c: '#2a2e30', sita: 0.1, kado: 0.004 });
        M.box(k, 6.19, 6.21, oy + 0.17, oy + 0.25, 6.372, 6.385, { c: '#e8eaec', kado: 0 });
        M.box(k, 7.36, 7.44, oy + 0.3, oy + 0.34, 6.395, 6.42, { c: '#d8dadc', sita: 0.1, kado: 0.003 });
        M.box(k, 6.12, 6.2, oy + 0.02, oy + 0.06, 6.405, 6.42, { c: MET, kado: 0.003 }); M.box(k, 7.4, 7.48, oy + 0.02, oy + 0.06, 6.405, 6.42, { c: MET, kado: 0.003 });
        M.box(k, 6.1, 7.5, oy - 0.01, oy + 0.0, 6.4, 6.425, { c: '#6a6e72', kado: 0 });
      }
      M.box(k, 6.0, 7.6, 0.0, 0.1, 6.38, 6.45, { c: '#6a6e72', sita: 0.1, kado: 0.004 });
      M.box(k, 5.95, 7.65, 2.38, 2.45, 6.06, 6.1, { c: '#b0b4b8', sita: 0.1, kado: 0.004 });
      for (var f = 0; f < 5; f++) M.box(k, 6.05 + f * 0.3, 6.33 + f * 0.3, 1.992, 2.0, 6.2, 7.1, { c: '#7a7e82', kado: 0 });
      var HY0 = 0.28, HY1 = 1.78;
      M.box(k, 7.82, 7.85, HY0, HY1, 6.455, 6.475, { c: MET2, kado: 0.003 }); M.box(k, 8.55, 8.58, HY0, HY1, 6.455, 6.475, { c: MET2, kado: 0.003 });
      M.box(k, 7.82, 8.58, HY0, HY0 + 0.03, 6.455, 6.475, { c: MET2, kado: 0.003 }); M.box(k, 7.82, 8.58, HY1 - 0.03, HY1, 6.455, 6.475, { c: MET2, kado: 0.003 });
      M.box(k, 8.46, 8.49, 0.75, 1.3, 6.425, 6.455, { c: '#b8bcc0', sita: 0.1, kado: 0.006 });
      M.box(k, 8.0, 8.38, 1.8, 1.88, 6.46, 6.5, { c: '#2a3a2a', sita: 0.1, kado: 0.004 });
      M.box(k, 6.8, 7.75, 0.86, 0.875, 0.75, 0.758, { c: '#7a7e82', kado: 0 });
      M.box(k, 7.62, 7.66, 0.15, 0.7, 0.758, 0.79, { c: '#b8bcc0', sita: 0.1, kado: 0.005 }); M.box(k, 7.62, 7.66, 0.95, 1.5, 0.758, 0.79, { c: '#b8bcc0', sita: 0.1, kado: 0.005 });
      M.box(k, 6.8, 7.75, 0.0, 0.08, 0.1, 0.77, { c: '#6a6e72', kado: 0.004 });
      function ware(t, u, v, w, d, c, a, rz) { M.men(k, u, 0.0066 + rs() * 0.0006, v, w, d, 'ue', { t: t, c: c, a: a, rz: rz || 0, mat: 'tr' }); }
      ware('pan_ware_hi', 6.3, 3.2, 1.0, 3.0, '#ffffff', 0.14, 0);
      ware('pan_ware_hi', 8.0, 1.7, 1.4, 1.2, '#ffffff', 0.14, 0.4);
      ware('pan_ware_dk', 5.5, 0.55, 1.1, 0.8, '#3a3a3a', 0.09, 0);
      ware('pan_ware_dk', 7.0, 6.1, 1.6, 0.8, '#3a3a3a', 0.08, 0);
      [[6.1, 1.4], [8.5, 4.6], [7.2, 4.9], [9.1, 3.6], [5.8, 2.8]].forEach(function (p) { M.men(k, p[0], 0.007, p[1], 0.8, 0.8, 'ue', { t: 'pan_kizu', rz: rs() * 6.28, a: 0.22, mat: 'tr' }); });
      M.men(k, 5.42, 0.0075, 4.3, 0.8, 1.06, 'ue', { c: '#43474b', a: 0.96, mat: 'tr' });
      M.men(k, 5.42, 0.0079, 4.3, 0.7, 0.96, 'ue', { t: 'pan_kizu', rz: 0.4, a: 0.3, mat: 'tr' });
      [[5.02, 5.05, 3.82, 3.85], [5.27, 5.3, 3.82, 3.85], [5.02, 5.05, 4.75, 4.78], [5.27, 5.3, 4.75, 4.78]].forEach(function (q) { M.box(k, q[0], q[1], 0.0, 0.84, q[2], q[3], { c: '#9a9ea2', kado: 0.003 }); });
      [0.1, 0.42, 0.74].forEach(function (y) { M.box(k, 5.02, 5.31, y, y + 0.025, 3.82, 4.78, { c: '#b4b8bc', sita: 0.1, kado: 0.004 }); });
      function kutsu(u, y, v) {
        [0, 1].forEach(function (s) {
          var vv = v + (s ? 0.07 : -0.07);
          M.box(k, u - 0.13, u + 0.12, y, y + 0.022, vv - 0.04, vv + 0.04, { c: '#d6d8d6', sita: 0.1, kado: 0.006 });
          M.tama(k, u + 0.0, y + 0.055, vv, 0.12, 0.042, 0.042, { c: '#f4f4f0', n: 12 });
          M.tama(k, u + 0.1, y + 0.04, vv, 0.04, 0.03, 0.04, { c: '#ffffff', n: 10 });
          M.box(k, u - 0.125, u - 0.06, y + 0.022, y + 0.095, vv - 0.035, vv + 0.035, { c: '#e8e8e4', kado: 0.01 });
        });
      }
      kutsu(5.17, 0.125, 3.98); kutsu(5.17, 0.125, 4.4); kutsu(5.17, 0.445, 4.2); kutsu(5.17, 0.765, 3.98); kutsu(5.17, 0.765, 4.5);
      kutsu(5.62, 0.0, 4.25);
      M.box(k, 5.62, 5.96, 0.36, 0.395, 4.5, 4.78, { c: '#c9a274', sita: 0.1, kado: 0.006 });
      [[5.64, 5.67, 4.52, 4.55], [5.91, 5.94, 4.52, 4.55], [5.64, 5.67, 4.73, 4.76], [5.91, 5.94, 4.73, 4.76]].forEach(function (q) { M.box(k, q[0], q[1], 0.0, 0.36, q[2], q[3], { c: '#a88660', kado: 0.003 }); });
      M.men(k, 5.012, 1.1, 4.3, 0.34, 0.14, 'oku', { t: o.fuda });
    };
    return S;
  };
})();
