(function () {
  'use strict';
  var N = window.HZ_NURI = {};
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function hexc(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function tint(c, k) { return [Math.round(c[0] * k), Math.round(c[1] * k), Math.round(c[2] * k)]; }
  function shift(c, dr, dg, db) { return [Math.max(0, Math.min(255, c[0] + dr)), Math.max(0, Math.min(255, c[1] + dg)), Math.max(0, Math.min(255, c[2] + db))]; }
  function wrap(S, x, y, r, f) { for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) { var X = x + i * S, Y = y + j * S; if (X + r > 0 && X - r < S && Y + r > 0 && Y - r < S) f(X, Y); } }
  N.wrap = wrap;
  N.mura = function (g, S, R, n, rMin, rMax, cols, aMax) {
    for (var k = 0; k < n; k++) {
      var r = S * (rMin + R() * (rMax - rMin)), c = cols[Math.floor(R() * cols.length)], a = aMax * (0.4 + R() * 0.6);
      wrap(S, R() * S, R() * S, r, function (X, Y) {
        var gr = g.createRadialGradient(X, Y, 0, X, Y, r); gr.addColorStop(0, rgba(c, a)); gr.addColorStop(1, rgba(c, 0));
        g.fillStyle = gr; g.fillRect(X - r, Y - r, r * 2, r * 2);
      });
    }
  };
  N.hake = function (g, S, R, n, len, wid, ang, cols, aMax, angJ) {
    g.lineCap = 'round';
    for (var k = 0; k < n; k++) {
      var L = S * len * (0.6 + R() * 0.8), w = S * wid * (0.6 + R() * 0.8), a = ang + (R() - 0.5) * (angJ || 0.25), c = cols[Math.floor(R() * cols.length)], al = aMax * (0.4 + R() * 0.6);
      var dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx, x0 = R() * S, y0 = R() * S, bend = (R() - 0.5) * L * 0.12;
      wrap(S, x0, y0, L, function (X, Y) {
        for (var b = 0; b < 4; b++) {
          var o = (b / 3 - 0.5) * w;
          g.strokeStyle = rgba(c, al * (0.5 + R() * 0.5)); g.lineWidth = Math.max(1, w * (0.25 + R() * 0.3));
          g.beginPath(); g.moveTo(X + nx * o, Y + ny * o);
          g.quadraticCurveTo(X + dx * L * 0.5 + nx * (o + bend), Y + dy * L * 0.5 + ny * (o + bend), X + dx * L + nx * o, Y + dy * L + ny * o); g.stroke();
        }
      });
    }
  };
  N.meji = function (g, R, x0, y0, len, dir, w, dark, light, kyou) {
    var steps = Math.max(4, Math.round(len / 6)), i;
    var pts = [];
    for (i = 0; i <= steps; i++) { var t = i / steps; pts.push([t, (R() - 0.5) * w * 0.35]); }
    var amp = function (t) { return 0.55 + 0.45 * Math.sin(t * 6.283 * (0.5 + kyou) + kyou * 10); };
    for (var pass = 0; pass < 2; pass++) {
      for (i = 0; i < steps; i++) {
        var a = pts[i], b = pts[i + 1], al = (pass ? 0.55 : 0.75) * amp(a[0]);
        g.strokeStyle = rgba(pass ? light : dark, al); g.lineWidth = pass ? Math.max(1, w * 0.45) : w * (0.8 + R() * 0.4);
        g.beginPath();
        if (dir === 'h') { var oy = pass ? w * 0.9 : 0; g.moveTo(x0 + a[0] * len, y0 + a[1] + oy); g.lineTo(x0 + b[0] * len, y0 + b[1] + oy); }
        else { var ox = pass ? w * 0.9 : 0; g.moveTo(x0 + a[1] + ox, y0 + a[0] * len); g.lineTo(x0 + b[1] + ox, y0 + b[0] * len); }
        g.stroke();
      }
    }
  };
  N.amadare = function (g, S, R, x, y, len, w, c, a) {
    wrap(S, x, y + len / 2, len, function (X, Y) {
      var top = Y - len / 2, gr = g.createLinearGradient(0, top, 0, top + len);
      gr.addColorStop(0, rgba(c, a)); gr.addColorStop(1, rgba(c, 0));
      g.strokeStyle = gr; g.lineWidth = w; g.lineCap = 'round';
      g.beginPath(); g.moveTo(X, top); g.bezierCurveTo(X + (R() - 0.5) * w * 2, top + len * 0.33, X + (R() - 0.5) * w * 2, top + len * 0.66, X + (R() - 0.5) * w, top + len); g.stroke();
    });
  };
  var WARM = [240, 230, 214], COOL = [214, 222, 236], DARK = [120, 112, 104], LIGHT = [255, 252, 244];
  function base(g, S, o, def) {
    var c = o && o.iro ? hexc(o.iro) : def; g.fillStyle = rgba(c, 1); g.fillRect(0, 0, S, S);
    return { c: c, warm: shift(c, 8, 3, -8), cool: shift(c, -8, -2, 10), dark: tint(c, 0.5), light: [Math.round(c[0] + (255 - c[0]) * 0.6), Math.round(c[1] + (255 - c[1]) * 0.6), Math.round(c[2] + (255 - c[2]) * 0.6)] };
  }
  N.morutaru = function (g, S, R, o) {
    var p = base(g, S, o, [242, 238, 230]), c = p.c, WARM = p.warm, COOL = p.cool, DARK = p.dark, LIGHT = p.light;
    N.mura(g, S, R, 10, 0.25, 0.55, [WARM, COOL, tint(c, 0.9)], 0.10);
    g.lineCap = 'round';
    for (var k = 0; k < 70; k++) {
      var r = S * (0.08 + R() * 0.10), a0 = -0.4 + R() * 0.3, cc = R() < 0.5 ? LIGHT : tint(c, 0.86);
      wrap(S, R() * S, R() * S, r, function (X, Y) { g.strokeStyle = rgba(cc, 0.05 + R() * 0.05); g.lineWidth = S * (0.01 + R() * 0.02); g.beginPath(); g.arc(X, Y, r, a0, a0 + 1.0 + R() * 0.6); g.stroke(); });
    }
    if (o && o.hibi) { g.strokeStyle = rgba(DARK, 0.10); g.lineWidth = Math.max(1, S * 0.004); g.beginPath(); var x = S * (0.2 + R() * 0.5), y = S * 0.05; g.moveTo(x, y); for (var i = 0; i < 5; i++) { x += (R() - 0.4) * S * 0.08; y += S * 0.06; g.lineTo(x, y); } g.stroke(); }
  };
  N.concrete = function (g, S, R, o) {
    var p = base(g, S, o, [232, 232, 228]), c = p.c, WARM = p.warm, COOL = p.cool, DARK = p.dark, LIGHT = p.light;
    N.mura(g, S, R, 12, 0.2, 0.5, [COOL, WARM, tint(c, 0.9)], 0.10);
    for (var p = 0; p < 2; p++) { g.fillStyle = rgba(R() < 0.5 ? COOL : WARM, 0.08 + R() * 0.06); g.fillRect(p * S / 2, 0, S / 2, S); }
    N.hake(g, S, R, 40, 0.30, 0.03, Math.PI / 2, [tint(c, 0.9), LIGHT], 0.05, 0.08);
    var w = Math.max(1.5, S * 0.006);
    N.meji(g, R, 0, 0, S, 'h', w, DARK, LIGHT, R()); N.meji(g, R, 0, 0, S, 'v', w, DARK, LIGHT, R()); N.meji(g, R, S / 2, 0, S, 'v', w, DARK, LIGHT, R());
    for (p = 0; p < 2; p++) for (var i = 0; i < 2; i++) for (var j = 0; j < 3; j++) {
      var x = p * S / 2 + S / 2 * (0.25 + 0.5 * i), y = S * (1 / 6 + j / 3), r = S * 0.012;
      g.fillStyle = rgba(DARK, 0.45); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = rgba(LIGHT, 0.5); g.beginPath(); g.arc(x + r * 0.35, y + r * 0.45, r * 0.55, 0, 7); g.fill();
      N.amadare(g, S, R, x, y + r, S * (0.04 + R() * 0.08), r * 0.9, [150, 150, 150], 0.10);
    }
    for (var k = 0; k < 6; k++) N.amadare(g, S, R, R() * S, S * 0.01, S * (0.15 + R() * 0.35), S * (0.006 + R() * 0.01), [140, 145, 150], 0.10 + R() * 0.06);
  };
  N.block = function (g, S, R, o) {
    var p = base(g, S, o, [236, 234, 228]), c = p.c, WARM = p.warm, COOL = p.cool, DARK = p.dark, LIGHT = p.light, bw = S / 2, bh = S / 4, w = Math.max(2, S * 0.012);
    for (var r = 0; r < 4; r++) {
      var off = (r % 2) * bw / 2;
      var rowC = [0, 1].map(function () { return shift(tint(c, 0.94 + R() * 0.08), (R() - 0.5) * 8, 0, (R() - 0.5) * 10); });
      for (var k = -1; k < 2; k++) {
        var x = k * bw + off, y = r * bh, cc = rowC[(k + 2) % 2];
        g.fillStyle = rgba(cc, 1); g.fillRect(x, y, bw, bh);
        var gr = g.createLinearGradient(0, y, 0, y + bh); gr.addColorStop(0, rgba(LIGHT, 0.20)); gr.addColorStop(0.5, rgba(LIGHT, 0)); gr.addColorStop(1, rgba(DARK, 0.10));
        g.fillStyle = gr; g.fillRect(x, y, bw, bh);
        for (var q = 0; q < 3; q++) { g.fillStyle = rgba(DARK, 0.10 + R() * 0.08); g.beginPath(); g.arc(x + bw * (0.1 + R() * 0.8), y + bh * (0.2 + R() * 0.6), S * (0.004 + R() * 0.005), 0, 7); g.fill(); }
        if (o && o.sukashi && r === 1) {
          var cx = x + bw / 2, cy = y + bh / 2, rr = bh * 0.26;
          g.fillStyle = rgba([112, 116, 128], 0.6);
          for (var p = 0; p < 4; p++) { g.beginPath(); g.arc(cx + Math.cos(p * Math.PI / 2 + 0.785) * rr * 0.9, cy + Math.sin(p * Math.PI / 2 + 0.785) * rr * 0.9, rr * 0.75, 0, 7); g.fill(); }
          g.fillStyle = rgba(LIGHT, 0.35); g.fillRect(cx - rr * 1.9, cy - rr * 1.9, rr * 3.8, w);
        }
      }
    }
    N.mura(g, S, R, 8, 0.25, 0.5, [WARM, COOL], 0.08);
    for (r = 0; r <= 4; r++) N.meji(g, R, 0, r * bh, S, 'h', w, DARK, LIGHT, R());
    for (r = 0; r < 4; r++) { var of2 = (r % 2) * bw / 2; for (k = 0; k <= 2; k++) N.meji(g, R, k * bw + of2, r * bh, bh, 'v', w, DARK, LIGHT, R()); }
    for (k = 0; k < 4; k++) N.amadare(g, S, R, R() * S, Math.floor(R() * 4) * bh + w, bh * (0.3 + R() * 0.5), S * 0.008, [130, 126, 118], 0.08);
  };
  N.kawara = function (g, S, R, o) {
    var p = base(g, S, o, [228, 230, 236]), c = p.c, WARM = p.warm, COOL = p.cool, DARK = p.dark, LIGHT = p.light, cols = 3, rows = 4, tw = S / cols, th = S / rows;
    for (var r = 0; r < rows; r++) {
      var off = (r % 2) * tw * 0.0;
      for (var k = 0; k < cols; k++) {
        var x = k * tw + off, y = r * th, v = 0.90 + R() * 0.12, cc = shift(tint(c, v), 0, 0, (R() - 0.5) * 12);
        var gr = g.createLinearGradient(x, 0, x + tw, 0);
        gr.addColorStop(0, rgba(tint(cc, 0.80), 1)); gr.addColorStop(0.30, rgba(tint(cc, 1.04), 1)); gr.addColorStop(0.45, rgba(tint(cc, 1.08), 1));
        gr.addColorStop(0.70, rgba(tint(cc, 0.86), 1)); gr.addColorStop(1, rgba(tint(cc, 0.78), 1));
        g.fillStyle = gr; g.fillRect(x, y, tw, th);
        var gv = g.createLinearGradient(0, y, 0, y + th); gv.addColorStop(0, rgba([60, 64, 80], 0.20)); gv.addColorStop(0.35, rgba([60, 64, 80], 0)); gv.addColorStop(1, rgba([255, 255, 255], 0.0));
        g.fillStyle = gv; g.fillRect(x, y, tw, th);
        g.fillStyle = rgba(LIGHT, 0.16 + R() * 0.12); g.fillRect(x + tw * 0.34, y + th * 0.15, tw * 0.06, th * 0.7);
      }
      var yb = (r + 1) * th;
      g.fillStyle = rgba([50, 54, 70], 0.38); g.fillRect(0, yb - th * 0.12, S, th * 0.12);
      g.fillStyle = rgba(LIGHT, 0.45); g.fillRect(0, yb - th * 0.14, S, Math.max(1, th * 0.03));
    }
    N.mura(g, S, R, 10, 0.2, 0.45, [COOL, WARM, tint(c, 0.88)], 0.10);
  };
  N.asphalt = function (g, S, R, o) {
    var p = base(g, S, o, [226, 226, 230]), c = p.c, WARM = p.warm, COOL = p.cool, DARK = p.dark, LIGHT = p.light;
    N.mura(g, S, R, 14, 0.25, 0.6, [tint(c, 0.90), LIGHT, COOL, tint(c, 0.94)], 0.20);
    N.hake(g, S, R, 30, 0.6, 0.05, 0, [tint(c, 0.92), LIGHT], 0.05, 0.05);
    for (var k = 0; k < 40; k++) { var cc = R() < 0.5 ? tint(c, 0.86) : LIGHT; g.fillStyle = rgba(cc, 0.25); var x = R() * S, y = R() * S, r = S * (0.004 + R() * 0.006); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  };
  N.asphaltTsugi = function (g, S, R, o) {
    g.clearRect(0, 0, S, S);
    var x = S * 0.08, y = S * 0.12, w = S * 0.84, h = S * 0.76;
    g.fillStyle = 'rgba(70,72,82,0.28)'; g.fillRect(x, y, w, h);
    N.mura(g, S, R, 6, 0.2, 0.4, [[60, 62, 72]], 0.10);
    g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000'; g.fillRect(x, y, w, h); g.globalCompositeOperation = 'source-over';
    g.strokeStyle = 'rgba(40,42,52,0.35)'; g.lineWidth = S * 0.01; g.strokeRect(x, y, w, h);
  };
  N.NARABI = ['morutaru', 'concrete', 'block', 'sukashi', 'kawara', 'asphalt'];
  N.tsukuruTaba = function (S, seed) {
    var cv = document.createElement('canvas'); cv.width = S * 4; cv.height = S * 2;
    var g = cv.getContext('2d'), R = (window.HZ_SORA ? HZ_SORA.rand : function (s) { return Math.random; })(seed || 55);
    N.NARABI.forEach(function (name, i) {
      g.save(); g.translate((i % 4) * S, Math.floor(i / 4) * S); g.beginPath(); g.rect(0, 0, S, S); g.clip();
      if (name === 'sukashi') N.block(g, S, R, { sukashi: true }); else N[name](g, S, R);
      g.restore();
    });
    return cv;
  };
})();
