(function () {
  'use strict';
  var N = window.HZ.naka, E = N.e;
  N.atlasHsaibu = N.atlasHsaibu || {}; N.atlasHsaibu.gakkou = 4992;
  N.gakkouBuhin = function (C) {
    var px = C.px, pz = C.pz, B = {};
    function shade(c, kk) { var r = N.rgb(c); return [Math.min(1, r[0] * kk), Math.min(1, r[1] * kk), Math.min(1, r[2] * kk)]; }
    var NAKA_E = function (k) {
      var buf = k.b.op, got = 0;
      k.b.op = { tri: function (P, Nn, U, rect, col, a, e) { got = e; } };
      try { k.tama(0, 0, 0, 1, 1, 1, { n: 3 }); } finally { k.b.op = buf; }
      return got;
    };
    B.kinchaku = function (k, u, v, yTop, o) {
      var W = o.w || 0.2, h = o.h || 0.25, T = o.t || 0.025, c = o.c || '#f2ecdc', x = px(u), z = pz(v), cord = o.cord || 0.08, yk = !!o.yoko, y0 = yTop - h, cc = shade(c, 0.76);
      var sai = !!o.saibu, nA = sai ? 12 : 4, pw = sai ? 2.6 : 2;
      var R = sai ? [
        [0.00, 0.44, 0.38, 0], [0.04, 0.78, 0.74, 0], [0.12, 0.95, 1.02, 0], [0.26, 1.00, 1.12, 0], [0.42, 0.99, 1.08, 0], [0.58, 0.92, 0.96, 0],
        [0.72, 0.78, 0.78, 0], [0.80, 0.58, 0.64, 0.5], [0.84, 0.50, 0.56, 1], [0.89, 0.60, 0.74, 1], [0.94, 0.52, 0.62, 1], [0.98, 0.60, 0.74, 1], [1.00, 0.50, 0.58, 1]
      ] : [[0.00, 0.6, 0.0, 0], [0.30, 1.0, 1.0, 0], [0.82, 0.5, 0.55, 1], [1.00, 0.58, 0.62, 1]];
      var rnd = N.rand(Math.abs((x * 1000 + z * 777) | 0) + 31), fuka = [], i, j;
      var pts = [];
      for (j = 0; j < R.length; j++) {
        var rg = R[j], mouth = rg[3] > 0.4 && sai, ring = [];
        var jw = mouth ? 1 + (rnd() - 0.5) * 0.22 : 1, jt = mouth ? 1 + (rnd() - 0.5) * 0.3 : 1, sh = mouth ? (rnd() - 0.5) * 0.012 : 0;
        for (i = 0; i < nA; i++) {
          var th = i / nA * Math.PI * 2, cs = Math.cos(th), sn = Math.sin(th);
          var ex = (cs < 0 ? -1 : 1) * Math.pow(Math.abs(cs), 2 / pw), ez = (sn < 0 ? -1 : 1) * Math.pow(Math.abs(sn), 2 / pw);
          if (Math.abs(cs) < 1e-6) ex = 0; if (Math.abs(sn) < 1e-6) ez = 0;
          var a = W / 2 * rg[1] * jw, t = T / 2 * rg[2] * jt, wn = 1, kc = 1;
          if (mouth) { var pr = 1 + (rnd() - 0.5) * 0.18; a *= pr; t *= 1 + (rnd() - 0.5) * 0.25; }
          if (sai && (i === 2 || i === 4 || i === 8 || i === 10) && rg[0] > 0.1 && rg[0] < 0.74) {
            var en = Math.sin((rg[0] - 0.1) / 0.64 * Math.PI); wn = 1 - 0.3 * en; kc = 1 - 0.11 * en;
          }
          var kb = 0.86 + 0.14 * rg[0], base = rg[3] >= 1 ? cc : (rg[3] <= 0 ? N.rgb(c) : [(N.rgb(c)[0] + cc[0]) / 2, (N.rgb(c)[1] + cc[1]) / 2, (N.rgb(c)[2] + cc[2]) / 2]);
          var uu = ex * a + sh, ww = ez * t * wn, yy = y0 + rg[0] * h;
          var pos = yk ? [x + uu, yy, z + ww] : [x + ww, yy, z + uu];
          var nu = cs / Math.max(a, 1e-3), nw = sn / Math.max(t, 1e-3), nl = Math.sqrt(nu * nu + nw * nw) || 1;
          ring.push({ p: pos, nu: nu / nl, nw: nw / nl, c: [base[0] * kb * kc, base[1] * kb * kc, base[2] * kb * kc], a: a });
        }
        pts.push(ring);
      }
      var buf = k.b.op, reg = k.A.get('shiro'), e = NAKA_E(k), jm = k.J(), bit = k.bit;
      var cx = x, cz = z;
      function put(A, B2, C2, jA, jB, jC) {
        var V = [A, B2, C2], ux = B2.p[0] - A.p[0], uy = B2.p[1] - A.p[1], uz = B2.p[2] - A.p[2], vx = C2.p[0] - A.p[0], vy = C2.p[1] - A.p[1], vz = C2.p[2] - A.p[2];
        var nx = uy * vz - uz * vy, nz = ux * vy - uy * vx, mx = (A.p[0] + B2.p[0] + C2.p[0]) / 3 - cx, mz = (A.p[2] + B2.p[2] + C2.p[2]) / 3 - cz;
        var ny = uz * vx - ux * vz, up = V[0].cap ? V[0].cap : 0;
        var okk = up ? (ny * up > 0) : (nx * mx + nz * mz > 0);
        if (!okk) V = [A, C2, B2];
        var P = [], Nn = [], Uv = [], Co = [];
        V.forEach(function (q, ii) {
          P.push(q.p); Uv.push([ii === 1 ? 1 : 0, ii === 2 ? 1 : 0]); Co.push(q.c);
          if (q.cap) Nn.push([0, q.cap, 0]);
          else { var nyy = q.ny || 0, nn = Math.sqrt(1 + nyy * nyy); Nn.push(yk ? [q.nu / nn, nyy / nn, q.nw / nn] : [q.nw / nn, nyy / nn, q.nu / nn]); }
        });
        buf.tri(P, Nn, Uv, reg.rect, Co, 1, e, bit, jm);
      }
      for (j = 0; j < pts.length; j++) {
        var dj = pts[Math.min(j + 1, pts.length - 1)], dk = pts[Math.max(j - 1, 0)], dyy = (R[Math.min(j + 1, R.length - 1)][0] - R[Math.max(j - 1, 0)][0]) * h || 1;
        for (i = 0; i < nA; i++) pts[j][i].ny = -(dj[i].a - dk[i].a) / dyy * 0.9;
      }
      for (j = 0; j < pts.length - 1; j++) for (i = 0; i < nA; i++) {
        var i2 = (i + 1) % nA, q0 = pts[j][i], q1 = pts[j][i2], q2 = pts[j + 1][i2], q3 = pts[j + 1][i];
        put(q0, q1, q2); put(q0, q2, q3);
      }
      function cp(q, dir) { return Object.assign({}, q, { cap: dir }); }
      function fta(ring, yy, dir) {
        if (sai) { var m = { p: [x, yy, z], c: ring[0].c }; for (var ii = 0; ii < nA; ii++) put(cp(m, dir), cp(ring[ii], dir), cp(ring[(ii + 1) % nA], dir)); }
        else { put(cp(ring[0], dir), cp(ring[1], dir), cp(ring[2], dir)); put(cp(ring[0], dir), cp(ring[2], dir), cp(ring[3], dir)); }
      }
      if (sai) fta(pts[0], y0, -1);
      if (sai) fta(pts[pts.length - 1], yTop, 1);
      var cw = sai ? 0.004 : 0.008, cc2 = shade(c, 0.6);
      function cstrip(du, yy, ww, hh) { var xx = yk ? x + du : x, zz = yk ? z : z + du; k.men(xx, yy, zz, ww, hh, { muki: 'f', c: cc2 }); k.men(xx, yy, zz, ww, hh, { muki: 'r', c: cc2 }); }
      if (sai) {
        cstrip(-0.007, yTop + cord * 0.5, cw, cord); cstrip(0.007, yTop + cord * 0.5, cw, cord);
        cstrip(0, yTop + cord - 0.001, 0.017, 0.004);
        if (yk) k.box(x, yTop + cord - 0.003, z, 0.006, 0.006, 0.018, { c: '#5a5f62', sita: 0.1, kado: 0 });
        else k.box(x, yTop + cord - 0.003, z, 0.018, 0.006, 0.006, { c: '#5a5f62', sita: 0.1, kado: 0 });
      } else {
        cstrip(0, yTop + cord / 2, cw, cord);
      }
    };
    return B;
  };
  N.gakkouSaibuMoyou = function (A, lv) {
    A.add('gs_getabako_ao', 960, 400, N.gakkouGetabakoDraw('#3f78b8', 4101, 2.5), 1, true);
    A.add('gs_getabako_aka', 960, 400, N.gakkouGetabakoDraw('#d0463c', 4102, 2.5), 1, true);
    A.add('gs_getabako_midori', 960, 400, N.gakkouGetabakoDraw('#4f9a5a', 4103, 2.5), 1, true);
    A.add('gs_kokuban_hi', 1280, 427, function (g, w, h) {
      var f0 = g.fillText; N.gakkouSenMoji(g, 'g_kokuban');
      try { N.gakkouKokubanDraw(g, w, h, w / 768); } finally { g.fillText = f0; }
    }, 1, true);
    A.add('gs_ki_ue', 256, 256, function (g, w, h) {
      var R = N.rand(9103); g.clearRect(0, 0, w, h);
      for (var s = 0; s < 40; s++) {
        var yy = R() * h, ph = R() * 6.28, amp = 0.6 + R() * 2.2, kk = 1 + ((R() * 3) | 0), dark = R() < 0.7;
        g.strokeStyle = dark ? 'rgba(122,72,30,' + (0.06 + R() * 0.1).toFixed(3) + ')' : 'rgba(255,236,200,' + (0.06 + R() * 0.08).toFixed(3) + ')'; g.lineWidth = 1; g.beginPath();
        for (var t = 0; t <= w; t += 6) { var y2 = yy + Math.sin(t / w * Math.PI * 2 * kk + ph) * amp; if (t === 0) g.moveTo(t, y2); else g.lineTo(t, y2); }
        g.stroke();
      }
      g.strokeStyle = 'rgba(70,52,38,0.22)'; g.lineWidth = 1;
      for (var q = 0; q < 6; q++) { var x2 = R() * w, y3 = R() * h, l2 = 6 + R() * 18; g.beginPath(); g.moveTo(x2, y3); g.lineTo(x2 + l2, y3 + (R() - 0.5) * 6); g.stroke(); }
      for (var m = 0; m < 3; m++) { var gx = R() * w, gy = R() * h, rr = 10 + R() * 14; var gr = g.createRadialGradient(gx, gy, 0, gx, gy, rr); gr.addColorStop(0, 'rgba(255,240,210,0.16)'); gr.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = gr; g.fillRect(gx - rr, gy - rr, rr * 2, rr * 2); }
    }, 0.6);
    A.add('gs_ware_hi', 128, 128, function (g, w, h) { E.boketa(g, w, h, 'rgba(255,244,222,1)'); }, 1, true);
    A.add('gs_ware_dk', 128, 128, function (g, w, h) { E.boketa(g, w, h, 'rgba(84,56,34,1)'); }, 1, true);
    A.add('gs_yuka_me', 384, 384, function (g, w, h) {
      var R = N.rand(9101); g.clearRect(0, 0, w, h);
      var bh = h / 4;
      for (var b = 0; b < 4; b++) for (var s = 0; s < 14; s++) {
        var yy = b * bh + 3 + R() * (bh - 6), x0 = R() * w, len = 60 + R() * 240, amp = 0.4 + R() * 1.3, ph = R() * 6.28, dark = R() < 0.6;
        g.strokeStyle = dark ? 'rgba(120,76,36,' + (0.05 + R() * 0.07).toFixed(3) + ')' : 'rgba(255,244,214,' + (0.05 + R() * 0.07).toFixed(3) + ')'; g.lineWidth = 1;
        [0, -w].forEach(function (dx) { g.beginPath(); for (var t = 0; t <= len; t += 8) { var y2 = yy + Math.sin(t / 60 + ph) * amp; if (t === 0) g.moveTo(x0 + dx + t, y2); else g.lineTo(x0 + dx + t, y2); } g.stroke(); });
      }
      for (var q = 0; q < 5; q++) {
        var wy = R() * h, wl = w * (0.5 + R() * 0.5), wx = R() * w, gr;
        [0, -w].forEach(function (dx) { gr = g.createLinearGradient(0, wy - 12, 0, wy + 12); gr.addColorStop(0, 'rgba(255,250,236,0)'); gr.addColorStop(0.5, 'rgba(255,250,236,0.05)'); gr.addColorStop(1, 'rgba(255,250,236,0)'); g.fillStyle = gr; g.fillRect(wx + dx, wy - 12, wl, 24); });
      }
    }, 1.2);
    A.add('gs_kizu', 256, 256, function (g, w, h) {
      var R = N.rand(9105); g.clearRect(0, 0, w, h);
      for (var i = 0; i < 12; i++) {
        var x = 20 + R() * (w - 40), y = 20 + R() * (h - 40), a = (R() - 0.5) * 0.5 + (R() < 0.3 ? 1.2 : 0), L = 14 + R() * 56, dx = Math.cos(a) * L, dy = Math.sin(a) * L;
        g.strokeStyle = 'rgba(255,244,222,' + (0.34 + R() * 0.3).toFixed(2) + ')'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx, y + dy); g.stroke();
        g.strokeStyle = 'rgba(90,58,30,' + (0.2 + R() * 0.2).toFixed(2) + ')'; g.lineWidth = 1; g.beginPath(); g.moveTo(x + 1.4, y + 1.2); g.lineTo(x + dx + 1.4, y + dy + 1.2); g.stroke();
      }
    }, 0.6, true);
    A.add('gs_chalk', 128, 16, function (g, w, h) {
      var R = N.rand(9110); g.clearRect(0, 0, w, h);
      for (var i = 0; i < 9; i++) { var cx = R() * w, cy = 5 + R() * 6, rr = 5 + R() * 14; var gr = g.createRadialGradient(cx, cy, 0, cx, cy, rr); gr.addColorStop(0, 'rgba(255,255,250,0.55)'); gr.addColorStop(1, 'rgba(255,255,250,0)'); g.fillStyle = gr; g.fillRect(cx - rr, 0, rr * 2, h); }
      g.fillStyle = 'rgba(255,255,250,0.5)'; for (var j = 0; j < 90; j++) g.fillRect(R() * w, R() * h, 1, 1);
    }, 0.4, true);
    var NAFUDA = ['いとう', 'たなか', 'やまもと', 'わたなべ', 'かとう', 'たかはし', 'よしだ', 'やまだ', 'ささき', 'まつもと', 'いのうえ', 'きむら', 'はやし', 'しみず', 'やまぐち', 'もり'];
    A.add('gs_nafuda', 96 * 4, 24 * 4, function (g, W, H) {
      g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, W, H);
      NAFUDA.forEach(function (nm, i) { E.teji(g, nm, (i % 4) * 96 + 48, ((i / 4) | 0) * 24 + 12.5, 15, '#3a4048', { font: 'maru', align: 'center', max: 84, kata: 0.02, yure: 0.03, seed: 31 + i }); });
    }, 1, true);
    A.add('gs_aircon', 192, 64, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(120,128,134,0.5)';
      for (var i = 0; i < 9; i++) g.fillRect(14, 12 + i * 4.6, w - 70, 1.8);
      g.fillStyle = 'rgba(70,78,84,0.55)'; g.fillRect(w - 44, 14, 30, 12); g.fillStyle = 'rgba(140,200,150,0.7)'; g.fillRect(w - 40, 18, 5, 4);
    }, 1, true);
    A.add('gs_sheen', 128, 64, function (g, w, h) {
      g.clearRect(0, 0, w, h);
      var gr = g.createLinearGradient(0, h, w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.42, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.5)'); gr.addColorStop(0.58, 'rgba(255,255,255,0)'); gr.addColorStop(0.7, 'rgba(255,255,255,0.22)'); gr.addColorStop(0.78, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }, 1, true);
    A.add('gs_nui', 64, 64, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 1.6; g.setLineDash([4, 3]); g.strokeRect(5, 5, w - 10, h - 10); g.setLineDash([]);
    }, 1, true);
  };
  N.gakkouSaibu = function (lv, C) {
    var px = C.px, pz = C.pz, bx = C.bx, CH = C.CH, uE = C.uE, uRc = C.uRc;
    var R = N.rand(7342);
    var S = {};
    function mul(c, kk) { var r = N.rgb(c); return [Math.min(1, r[0] * kk), Math.min(1, r[1] * kk), Math.min(1, r[2] * kk)]; }
    function flat(k, t, u, v, y, w, d, o) { o = o || {}; var q = { muki: 'u', t: t, mat: 'tr' }; for (var p in o) q[p] = o[p]; k.men(px(u), y, pz(v), w, d, q); }
    var MK = { e: 'r', w: 'l', s: 'f', n: 'k' };
    function wall(k, t, u, v, y, w, hgt, dir, o) { o = o || {}; var q = { muki: MK[dir], t: t, mat: 'tr' }; for (var p in o) q[p] = o[p]; k.men(px(u), y + hgt / 2, pz(v), w, hgt, q); }
    S.pin = function (k, u, v, y, dir, col) {
      var d = 0.007, pu = u, pv = v;
      if (dir === 'n') bx(k, pu - 0.008, pu + 0.008, pv, pv + d, y - 0.008, y + 0.008, { c: col || '#d9534a', sita: 0 });
      else if (dir === 's') bx(k, pu - 0.008, pu + 0.008, pv - d, pv, y - 0.008, y + 0.008, { c: col || '#d9534a', sita: 0 });
      else if (dir === 'w') bx(k, pu - d, pu, pv - 0.008, pv + 0.008, y - 0.008, y + 0.008, { c: col || '#d9534a', sita: 0 });
    };
    var PINC = ['#d9534a', '#3f78b8', '#e8b43a', '#4f9a5a'];
    S.pinBun = function (k, u0, u1, v, y0, y1, dir, off) {
      var i = 0;
      [[u0 + 0.02, y1 - 0.02], [u1 - 0.02, y1 - 0.02], [u0 + 0.02, y0 + 0.02], [u1 - 0.02, y0 + 0.02]].forEach(function (q) { S.pin(k, q[0], v + (off || 0), q[1], dir, PINC[(i++ + ((R() * 4) | 0)) % 4]); });
    };
    S.yuka = function (k, u0, u1, v0, v1, y, aruku, opt) {
      var cx = (u0 + u1) / 2, cz = (v0 + v1) / 2, yy = y + 0.0055;
      k.men(px(cx), yy, pz(cz), u1 - u0, v1 - v0, { muki: 'u', t: 'gs_yuka_me', ts: 1.2, mat: 'tr' });
      function ware(t, u, v, w, d, a, c, rz) { flat(k, t, u, v, y + 0.0062, w, d, { c: c || '#ffffff', a: a, rz: rz || 0 }); }
      (aruku || []).forEach(function (q) { ware('gs_ware_hi', q[0], q[1], q[2], q[3], q[4], '#fff3dc'); });
      ware('gs_ware_hi', 2.7, (v0 + v1) / 2, 2.2, v1 - v0 - 0.4, 0.07, '#ffe9b8');
      if (!(opt && opt.noDesk)) {
        ware('gs_ware_hi', 3.775, 12.2, 0.9, 6.4, 0.045, '#ffffff'); ware('gs_ware_hi', 5.955, 12.2, 0.9, 6.4, 0.045, '#ffffff'); ware('gs_ware_hi', 8.5, 12.0, 0.8, 6.0, 0.04, '#ffffff');
        [2.6, 4.95, 7.3].forEach(function (pu) { for (var j = 0; j < 4; j++) ware('gs_ware_dk', pu, 10.7 + j * 0.95, 1.5, 0.75, 0.05, '#6a4a30'); });
      } else ware('gs_ware_hi', 8.5, (v0 + v1) / 2, 0.8, v1 - v0 - 1.8, 0.04, '#ffffff');
      var n = lv >= 2 ? 24 : 14;
      for (var i = 0; i < n; i++) {
        var su = 2.0 + R() * 7.0, sv = v0 + 0.525 + R() * (v1 - v0 - 0.85), ss = 0.34 + R() * 0.3;
        flat(k, 'gs_kizu', su, sv, y + 0.0063, ss, ss, { rz: R() * 6.28, a: 0.5 + R() * 0.3 });
      }
    };
    S.tsukue = function (k, P, t, y, ry) {
      var yoko = P.muki === 'e' || P.muki === 'w', u = P.u, v = P.v;
      flat(k, 'gs_ki_ue', u, v, y + 0.6485, yoko ? 0.44 : 0.64, yoko ? 0.64 : 0.44, { ts: 0.6, rz: -(ry || 0) });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) {
        var du = q[0] * (yoko ? 0.19 : 0.29), dv = q[1] * (yoko ? 0.29 : 0.19);
        bx(k, u + du - 0.0165, u + du + 0.0165, v + dv - 0.0165, v + dv + 0.0165, y, y + 0.016, { c: '#33373c', sita: 0 });
      });
    };
    S.isu = function (k, cu, cv, y) {
      [[-0.17, -0.15], [0.17, -0.15], [-0.17, 0.15], [0.17, 0.15]].forEach(function (q) { bx(k, cu + q[0] - 0.0155, cu + q[0] + 0.0155, cv + q[1] - 0.0155, cv + q[1] + 0.0155, y, y + 0.014, { c: '#33373c', sita: 0 }); });
    };
    S.kokubanMawari = function (k, ku0, ku1, v0, ky0, ky1, y) {
      var trayTop = ky0 - 0.03, tv = v0 + 0.06, sh = ku0 - 3.6;
      flat(k, 'gs_chalk', (ku0 + ku1) / 2, v0 + 0.065, trayTop + 0.0015, ku1 - ku0 - 0.06, 0.1, { a: 0.7, ts: [1.0, 0.125] });
      [[5.0 + sh, 0.02], [5.32 + sh, -0.04]].forEach(function (q) {
        bx(k, q[0], q[0] + 0.15, tv - 0.03 + q[1], tv + 0.03 + q[1], trayTop, trayTop + 0.012, { c: '#caa97a', sita: 0 });
        bx(k, q[0] + 0.005, q[0] + 0.145, tv - 0.026 + q[1], tv + 0.026 + q[1], trayTop + 0.012, trayTop + 0.04, { c: '#5f666b', sita: 0.1 });
      });
      bx(k, 6.9 + sh, 7.12 + sh, tv - 0.025, tv + 0.025, trayTop, trayTop + 0.028, { c: '#f2f0e8', sita: 0.05 });
      bx(k, 6.9 + sh, 7.12 + sh, tv - 0.026, tv + 0.026, trayTop + 0.028, trayTop + 0.034, { c: '#4f8fc6', sita: 0 });
      [[6.3 + sh, '#fbfaf4'], [6.42 + sh, '#f6c94a'], [4.55 + sh, '#fbfaf4']].forEach(function (q, i) { bx(k, q[0], q[0] + 0.045, tv + (i % 2 ? 0.01 : -0.02) - 0.006, tv + (i % 2 ? 0.01 : -0.02) + 0.006, trayTop, trayTop + 0.012, { c: q[1], sita: 0 }); });
    };
    S.kyoutaku = function (k, u0, u1, vN, y, H) {
      var um = (u0 + u1) / 2;
      bx(k, um - 0.0025, um + 0.0025, vN, vN + 0.004, y + 0.06, y + H - 0.12, { c: '#6f5a44', sita: 0 });
      [-1, 1].forEach(function (sg) { bx(k, um + sg * 0.05 - 0.008, um + sg * 0.05 + 0.008, vN, vN + 0.016, y + 0.5, y + 0.64, { c: '#8f979b', sita: 0.1 }); });
      bx(k, u0 + 0.03, u1 - 0.03, vN, vN + 0.004, y + H - 0.12, y + H - 0.116, { c: '#6f5a44', sita: 0 });
      var vu = u1 - 0.08, vv = vN - 0.1;
      k.tsutsu(px(vu), y + H, pz(vv), 0.034, 0.12, { c: '#cfd9d6', r2: 0.022, n: 8, sita: 0.1, ct: '#9fb2ac' });
    };
    S.mado = function (k, sen, y, vm, len) {
      sen.forEach(function (s) {
        bx(k, 1.36, 1.382, s - 0.03, s + 0.03, y + 1.5, y + 1.6, { c: '#c9ccc9', sita: 0.1 });
        bx(k, 1.382, 1.402, s - 0.008, s + 0.008, y + 1.53, y + 1.575, { c: '#aeb3b1', sita: 0.1 });
      });
      flat(k, 'gs_ware_hi', 1.675, vm || 12.0, y + 0.8335, 0.4, len || 6.6, { c: '#fff1cf', a: 0.16 });
    };
    S.sukiGarasu = function (k, u, v0, v1, y0, y1) { wall(k, 'g_kumori', u, (v0 + v1) / 2, y0, v1 - v0, y1 - y0, 'w', { c: '#ffffff', a: 0.34, ts: 0.5 }); };
    S.keikou = function (k, u, v, y, nagasa) {
      [-1, 1].forEach(function (sg) { bx(k, u - 0.086, u + 0.086, v + sg * (nagasa / 2) - (sg > 0 ? 0 : 0.02), v + sg * (nagasa / 2) + (sg > 0 ? 0.02 : 0), y - 0.07, y, { c: '#d3d7d7', sita: 0.05 }); });
      [-0.33, 0.33].forEach(function (d) { bx(k, u - 0.035, u + 0.035, v + d - 0.04, v + d + 0.04, y - 0.01, y, { c: '#9aa1a5', sita: 0 }); });
    };
    S.aircon = function (k, u0, u1, vF, y0, y1) {
      k.men(px((u0 + u1) / 2), (y0 + y1) / 2 + 0.02, pz(vF) + 0.002, u1 - u0 - 0.04, y1 - y0 - 0.08, { muki: 'f', t: 'gs_aircon', mat: 'tr' });
      bx(k, u0 + 0.03, u1 - 0.03, vF - 0.012, vF, y0 + 0.005, y0 + 0.03, { c: '#e0e3e3', sita: 0.1 });
    };
    S.to = function (k, y, vs) {
      vs.forEach(function (v) {
        bx(k, 9.045, 9.07, v - 0.03, v + 0.03, y + 0.9, y + 1.1, { c: '#8a8f93', sita: 0.05 });
        bx(k, 9.062, 9.07, v - 0.018, v + 0.018, y + 0.94, y + 1.06, { c: '#3d4146', sita: 0 });
      });
      bx(k, 9.075, 9.115, 8.45, 15.6, y, y + 0.009, { c: '#aeb3b6', sita: 0 });
    };
    S.denshi = function (k, du, dv, y) { k.men(px(du), y + 0.99 + 0.41, pz(dv + 0.062 + 0.003), 1.42, 0.82, { muki: 'k', t: 'gs_sheen', c: '#ffffff', a: 0.16, mat: 'tr' }); };
    S.randoseruTana = function (k, u0, u1, vF, vB, y) {
      var wood = { c: '#d9bf98', t: 'g_koshi', sita: 0.08 }, W = 0.02, nc = 12, cwU = (u1 - u0) / nc;
      bx(k, u0, u1, vB - 0.012, vB, y, y + 1.0, { c: '#8d7456', t: 'g_koshi', sita: 0.1 });
      bx(k, u0, u1, vF, vB, y, y + 0.035, wood);
      bx(k, u0, u1, vF, vB, y + 0.5, y + 0.53, wood);
      bx(k, u0, u1, vF, vB, y + 0.97, y + 1.0, wood);
      for (var i = 0; i <= nc; i++) { var uu = u0 + i * cwU; bx(k, uu - W / 2 + (i === 0 ? W / 2 : 0) - (i === nc ? W / 2 : 0), uu + W / 2 + (i === 0 ? W / 2 : 0) - (i === nc ? W / 2 : 0), vF, vB, y, y + 1.0, wood); }
      var RAN = N.GAKKOU_RAN || [];
      for (var r = 0; r < 2; r++) for (var c = 0; c < nc; c++) {
        var no = r * nc + c, col = RAN[no] || '#b8333c', cm = N.rgb(col), uc = u1 - (c + 0.5) * cwU + (R() - 0.5) * 0.05, yy = r === 0 ? y + 0.53 : y + 0.035, fv = vF + 0.04 + R() * 0.05;
        var bw = 0.29, bh = r === 0 ? 0.33 : 0.355, bd = 0.2, b0 = [cm[0] * 0.86, cm[1] * 0.86, cm[2] * 0.86];
        k.box(px(uc), yy, pz(fv + bd / 2), bw, bh, bd, { c: b0, kado: 0.02, sita: 0.1 });
        k.box(px(uc), yy + bh - 0.245, pz(fv - 0.004), bw + 0.012, 0.255, 0.028, { c: col, kado: 0.009, sita: 0.06 });
        k.box(px(uc), yy + bh - 0.272, pz(fv - 0.02), 0.032, 0.05, 0.012, { c: (col === '#25262b' || col === '#2d3e6b') ? '#c9ced2' : '#d9b45a', sita: 0 });
        k.men(px(uc), yy + bh - 0.12, pz(fv) + 0.0 - 0.0, bw - 0.05, 0.19, { muki: 'f', t: 'gs_nui', mat: 'tr', a: 0.5 });
        k.box(px(uc), yy + bh, pz(fv + bd * 0.5), 0.09, 0.016, 0.03, { c: b0, kado: 0.005, sita: 0 });
        [-1, 1].forEach(function (sg) { k.box(px(uc) + sg * (bw / 2 + 0.004), yy + 0.06, pz(fv + 0.1), 0.012, bh * 0.62, 0.05, { c: [cm[0] * 0.55, cm[1] * 0.55, cm[2] * 0.55], sita: 0 }); });
        var ly = r === 0 ? y + 0.97 : y + 0.5;
        var nf = no % 16, nu0 = (nf % 4) / 4 + 0.005, nu1 = (nf % 4 + 1) / 4 - 0.005, nv0 = (3 - ((nf / 4) | 0)) / 4 + 0.012, nv1 = nv0 + 0.226;
        k.men(px(uc), ly + 0.0125, pz(vF) + 0.0025, 0.12, 0.026, { muki: 'f', t: 'gs_nafuda', uv: [[nu0, nv0], [nu1, nv0], [nu1, nv1], [nu0, nv1]] });
      }
    };
    var BOOKC = ['#c85a4a', '#e0a63e', '#4f8fc6', '#5f9a62', '#8a6fb0', '#d98aa0', '#4a6fa0', '#e4d6ac', '#6aa8a0', '#b0604a', '#7d8f5a', '#d9c07a'];
    S.honTate = function (k, u0, u1, v, y, seed, o) {
      o = o || {}; var r = N.rand(seed || 5), u = u0, dep = o.d || 0.17;
      while (u < u1 - 0.05) {
        var t = 0.024 + r() * 0.032, h = (o.h || 0.22) * (0.78 + r() * 0.4), lean = (r() < 0.14) ? (r() - 0.5) * 0.4 : 0, gap = (r() < 0.12) ? 0.04 + r() * 0.06 : 0.002;
        k.box(px(u + t / 2), y, pz(v), t, h, dep * (0.9 + r() * 0.1), { c: BOOKC[(r() * BOOKC.length) | 0], sita: 0.1, rz: lean });
        u += t + gap;
      }
    };
    S.honTsumi = function (k, u, v, y, n, seed) {
      var r = N.rand(seed || 6);
      for (var i = 0; i < n; i++) { var w = 0.2 - r() * 0.03, d = 0.14 + r() * 0.02; k.box(px(u + (r() - 0.5) * 0.02), y + i * 0.026, pz(v + (r() - 0.5) * 0.02), w, 0.024, d, { c: BOOKC[(r() * BOOKC.length) | 0], sita: 0.1, ry: (r() - 0.5) * 0.35 }); }
    };
    S.hiraku = function (k, u, v, y, ry) {
      k.box(px(u), y, pz(v), 0.36, 0.008, 0.23, { c: '#7d8f9a', sita: 0.1, ry: ry });
      [-1, 1].forEach(function (sg) { k.box(px(u + sg * 0.085), y + 0.008, pz(v), 0.165, 0.011, 0.215, { c: '#f6f1e2', sita: 0.05, ry: ry, rz: -sg * 0.05 }); });
    };
    S.yukaTile = function (k, u0, u1, v0, v1, y, aruku, seed) {
      var r = N.rand(seed || 8), n, i;
      (aruku || []).forEach(function (q) { flat(k, 'gs_ware_hi', q[0], q[1], y + 0.0062, q[2], q[3], { c: '#ffffff', a: q[4] }); });
      for (i = 0; i < 0; i++) { var side = r() < 0.5; flat(k, 'gs_ware_dk', side ? u0 + 0.5 + r() * 0.3 : u0 + r() * (u1 - u0), side ? v0 + r() * (v1 - v0) : (r() < 0.5 ? v0 + 0.4 : v1 - 0.4), y + 0.0058, 0.9 + r() * 0.7, 0.5 + r() * 0.4, { c: '#6e7377', a: 0.05 + r() * 0.04 }); }
      n = 10; for (i = 0; i < n; i++) flat(k, 'gs_kizu', u0 + 0.6 + r() * (u1 - u0 - 1.2), v0 + 0.5 + r() * (v1 - v0 - 1.0), y + 0.0063, 0.3 + r() * 0.25, 0.3 + r() * 0.25, { rz: r() * 6.28, a: 0.35 + r() * 0.25, c: '#7a7f84' });
    };
    S.curtainHida = function (k, jiku, a0, a1, fix, th, y0, y1, c) {
      var n = Math.max(2, Math.round((a1 - a0) / 0.11)), i, t;
      for (i = 0; i < n; i++) {
        var a = a0 + (i + 0.5) * (a1 - a0) / n, w = (a1 - a0) / n * 0.55, d = 0.014 + (i % 2) * 0.006;
        [-1, 1].forEach(function (sg) {
          var f0 = sg < 0 ? fix - th / 2 - d : fix + th / 2, f1 = sg < 0 ? fix - th / 2 : fix + th / 2 + d;
          if (jiku === 'u') bx(k, a - w / 2, a + w / 2, f0, f1, y0, y1, { t: 'g_curtain', ts: [0.5, 1.0], c: c, sita: 0.12 });
          else bx(k, f0, f1, a - w / 2, a + w / 2, y0, y1, { t: 'g_curtain', ts: [0.5, 1.0], c: c, sita: 0.12 });
        });
      }
    };
    S.kaguruma = function (k, u, v, y) {
      var r = N.rand(Math.round(u * 100 + v * 10)), i;
      for (i = 0; i < 5; i++) { var th = i / 5 * Math.PI * 2 + 0.3, du = Math.cos(th) * 0.2, dv = Math.sin(th) * 0.2;
        bx(k, u + Math.min(0, du) - 0.012, u + Math.max(0, du) + 0.012, v + Math.min(0, dv) - 0.012, v + Math.max(0, dv) + 0.012, y + 0.05, y + 0.07, { c: '#4a5056', sita: 0 });
        bx(k, u + du - 0.022, u + du + 0.022, v + dv - 0.022, v + dv + 0.022, y + 0.005, y + 0.05, { c: '#2f3338', sita: 0 }); }
    };
    S.toshoshitsu = function (k, y) {
      var r = N.rand(2201), i;
      S.yuka(k, uE, uRc, 41.075, 56.925, y, [[8.2, 42.1, 1.3, 1.3, 0.1], [8.2, 56.0, 1.3, 1.3, 0.1], [5.5, 50.0, 0.9, 6.0, 0.05], [8.0, 45.0, 1.0, 1.6, 0.06]], { noDesk: true });
      flat(k, 'gs_ki_ue', 1.62, 49.0, y + 0.7405, 0.66, 14.8, { ts: 0.6, rz: Math.PI / 2 });
      [47.8, 49.15, 50.5, 51.85, 53.2, 55.9].forEach(function (v) { flat(k, 'gs_ware_dk', 1.78, v + 0.06, y + 0.7412, 0.34, 0.5, { c: '#6a4a30', a: 0.07 }); });
      [[41.3, 48.75], [49.25, 56.7]].forEach(function (q) { var vm = (q[0] + q[1]) / 2; bx(k, 1.36, 1.4, vm - 0.04, vm + 0.04, y + 1.6, y + 1.66, { c: '#8d969a', sita: 0 }); bx(k, 1.36, 1.38, vm - 0.07, vm + 0.07, y + 1.625, y + 1.635, { c: '#c9ced0', sita: 0 }); });
      S.honTate(k, 3.75, 4.85, 48.825, y + 1.225, 31, { h: 0.24 }); S.honTate(k, 5.95, 7.3, 48.825, y + 1.225, 32, { h: 0.24 });
      S.honTate(k, 4.35, 6.1, 51.125, y + 1.25, 33, { h: 0.22 }); S.honTate(k, 6.99, 7.3, 51.125, y + 1.25, 34, { h: 0.22 });
      S.honTate(k, 3.75, 7.25, 53.425, y + 0.925, 35, { h: 0.2 });
      S.honTsumi(k, 1.72, 47.95, y + 0.74, 4, 36); S.honTsumi(k, 1.72, 51.9, y + 0.74, 3, 37); S.honTsumi(k, 1.72, 53.55, y + 0.74, 5, 38);
      S.honTate(k, 7.62, 8.05, 44.58, y + 0.805, 39, { h: 0.2, d: 0.15 });
      S.hiraku(k, 3.55, 46.55, y + 0.702, 0.2); S.honTsumi(k, 2.75, 46.7, y + 0.702, 3, 40);
      flat(k, 'gs_ki_ue', 3.4, 46.6, y + 0.7015, 1.8, 0.9, { ts: 0.6 }); flat(k, 'gs_ki_ue', 6.4, 46.6, y + 0.7015, 1.8, 0.9, { ts: 0.6, rz: 1.57 });
      flat(k, 'gs_ki_ue', 8.225, 43.75, y + 1.0015, 1.45, 0.7, { ts: 0.7 });
      flat(k, 'gs_ware_dk', 8.225, 43.47, y + 1.0022, 1.3, 0.12, { c: '#6a4a30', a: 0.09 });
      bx(k, 8.1, 8.2, 43.58, 43.68, y + 1.0, y + 1.012, { c: '#3a3f45', sita: 0 }); bx(k, 8.135, 8.165, 43.615, 43.645, y + 1.012, y + 1.07, { c: '#4a5056', sita: 0 });
      bx(k, 8.08, 8.22, 43.595, 43.665, y + 1.07, y + 1.11, { c: '#454b52', sita: 0.05, kado: 0.012 });
      [[7.6, 44.35], [8.1, 44.35], [7.6, 44.8], [8.1, 44.8]].forEach(function (q) { bx(k, q[0] - 0.018, q[0] + 0.018, q[1] - 0.018, q[1] + 0.018, y + 0.07, y + 0.095, { c: '#8d969a', sita: 0 }); });
    };
    S.hokenshitsu = function (k, y) {
      S.yukaTile(k, uE, uRc, 33.075, 40.925, y, [], 411);
      [[33.4, 35.6, '#9fd0c8'], [37.4, 39.6, '#b9d4e8']].forEach(function (q, i) {
        var r = N.rand(300 + i);
        bx(k, 1.57, 1.98, q[0] + 0.09, q[1] - 0.09, y + 0.54, y + 0.655, { c: '#fbfaf2', sita: 0.12, kado: 0.04 });
        bx(k, 2.2, 2.7, q[0] + 0.07, q[1] - 0.07, y + 0.54, y + 0.595, { c: q[2], sita: 0.1, kado: 0.02 });
        for (var j = 0; j < 5; j++) flat(k, 'gs_ware_dk', 2.0 + r() * 1.0, (q[0] + q[1]) / 2 + (r() - 0.5) * 1.5, y + 0.5405, 0.45, 0.09, { c: '#5f7f8a', a: 0.06, rz: (r() - 0.5) * 0.8 });
      });
      S.curtainHida(k, 'u', 1.5, 3.25, 35.67, 0.04, y + 0.25, y + 1.95, '#b9e0d4'); S.curtainHida(k, 'u', 1.5, 3.25, 37.34, 0.04, y + 0.25, y + 1.95, '#b9e0d4');
      S.curtainHida(k, 'v', 33.45, 34.15, 3.335, 0.05, y + 0.3, y + 1.95, '#b9e0d4'); S.curtainHida(k, 'v', 37.45, 38.75, 3.335, 0.05, y + 0.3, y + 1.95, '#b9e0d4');
      [[0.45, 4.4, '#e3a24a'], [0.45, 4.6, '#4f8fc6'], [0.45, 4.82, '#fbfaf4'], [0.45, 5.05, '#6aa860'], [0.95, 4.42, '#fbfaf4'], [0.95, 4.65, '#4f8fc6'], [0.95, 5.2, '#e3a24a'], [1.4, 4.65, '#6aa860'], [1.4, 5.05, '#e36a5c'], [1.4, 5.22, '#4f8fc6']].forEach(function (q, i) {
        k.tsutsu(px(q[1]), y + q[0] + 0.02, pz(40.55 + (i % 2) * 0.1), 0.028, 0.12 + (i % 3) * 0.02, { c: q[2], n: 6 });
        k.tsutsu(px(q[1]), y + q[0] + 0.02 + 0.12 + (i % 3) * 0.02, pz(40.55 + (i % 2) * 0.1), 0.014, 0.025, { c: '#d9dcdc', n: 5 });
      });
      bx(k, 4.15, 4.3, 36.3, 36.312, y + 0.735, y + 0.741, { c: '#f6f6f2', sita: 0 }); bx(k, 4.3, 4.34, 36.3, 36.312, y + 0.735, y + 0.741, { c: '#d9534a', sita: 0 });
      [[2.2, 36.5], [2.38, 36.5]].forEach(function (q) { bx(k, q[0], q[0] + 0.1, q[1], q[1] + 0.24, y + 0.0615, y + 0.0635, { c: '#c4c9cb', sita: 0 }); });
      [[33.45, 36.8], [37.2, 40.55]].forEach(function (q) { S.curtainHida(k, 'v', q[0] - 0.05, q[0] + 0.55, 1.54, 0.08, y + 0.77, y + 2.74, '#cfe9e0'); S.curtainHida(k, 'v', q[1] - 0.55, q[1] + 0.05, 1.54, 0.08, y + 0.77, y + 2.74, '#cfe9e0'); });
      S.kaguruma(k, 5.45, 36.55, y);
    };
    S.pasokonShitsu = function (k, y, b) {
      S.yukaTile(k, uE, uRc, 0.075, 7.925, y, [[6.55, 6.5, 1.3, 1.3, 0.1], [4.5, 4.2, 0.9, 5.0, 0.05], [2.4, 5.0, 1.1, 1.2, 0.05]], 421);
      var v1 = b - 0.075, cu = [3.0, 5.5, 6.6];
      bx(k, 2.2, 7.0, v1 - 0.12, v1, y + 0.09, y + 0.12, { c: '#e8e8e4', sita: 0.05 });
      [2.6, 4.2, 5.8].forEach(function (u) { bx(k, u - 0.03, u + 0.03, v1 - 0.125, v1 - 0.12, y + 0.095, y + 0.115, { c: '#2a2e32', sita: 0 }); });
      cu.forEach(function (u, i) { k.tsutsu(px(u), y + 0.12, pz(v1 - 0.06), 0.011, 0.62, { c: '#2a2e32', n: 5, sita: 0 }); });
      bx(k, 2.35, 6.9, v1 - 0.075, v1 - 0.06, y + 0.745, y + 0.752, { c: '#2a2e32', sita: 0 });
      [2.35, 3.25, 4.15, 5.05, 5.95, 6.85].forEach(function (u) {
        bx(k, u + 0.2, u + 0.42, v1 - 0.5, v1 - 0.26, y + 0.74, y + 0.744, { c: '#4a5a6a', sita: 0, kado: 0.004 });
        bx(k, u - 0.02, u + 0.02, v1 - 0.16, v1 - 0.06, y + 0.74, y + 0.752, { c: '#2a2e32', sita: 0 });
      });
      [1.78, 1.9, 2.02, 2.14, 2.26, 2.38].forEach(function (u, i) { bx(k, u, u + 0.045, 0.5775, 0.583, y + 0.9, y + 0.94, { c: i % 3 === 2 ? '#e0b45a' : '#6aa860', sita: 0 }); });
    };
    S.nunoKaba = function (k, o) {
      var r = N.rand(o.seed || 9), W = o.s1 - o.s0, c0 = N.rgb(o.c), cd = mul(o.c, 0.945), cl = mul(o.c, 1.045), ch = mul(o.c, 0.975);
      function hex(a) { function h(v) { var t = Math.round(Math.min(1, v) * 255).toString(16); return t.length < 2 ? '0' + t : t; } return '#' + h(a[0]) + h(a[1]) + h(a[2]); }
      function B(a0, a1, d0, d1, y0, y1, col, ex) {
        var p0 = o.f + o.sg * d0, p1 = o.f + o.sg * d1, q = { c: col, sita: 0.06 }; for (var z in ex) q[z] = ex[z];
        if (o.jiku === 'u') bx(k, p0, p1, a0, a1, y0, y1, q); else bx(k, a0, a1, p0, p1, y0, y1, q);
      }
      var s0 = o.s0, s1 = o.s1, yb = o.yb, yt = o.yt, H = yt - yb;
      B(s0 + 0.02, s1 - 0.02, 0, 0.03, yb + 0.02, yt - 0.1, hex(c0), { kado: 0.02 });
      B(s0 + 0.07, s1 - 0.07, 0, 0.036, yt - 0.1, yt - 0.04, hex(c0), { kado: 0.025 });
      B(s0 + 0.17, s1 - 0.17, 0, 0.03, yt - 0.04, yt, hex(ch), { kado: 0.015 });
      var wx = [0.16, 0.31, 0.47, 0.6, 0.78];
      wx.forEach(function (fx, i) { var a = s0 + W * fx + (r() - 0.5) * 0.03, w = 0.05 + r() * 0.07; B(a, a + w, 0.0, 0.04 + r() * 0.012, yt - 0.075 - (fx > 0.3 && fx < 0.7 ? 0.03 : 0) - r() * 0.02, yt - 0.01 - (fx > 0.3 && fx < 0.7 ? 0.035 : 0), hex(cl), { kado: 0.012 }); });
      var hb = [0.12, 0.07, 0.14], hx = [0, 0.31, 0.64], hw = [0.42, 0.4, 0.36];
      hx.forEach(function (fx, i) { var a = s0 - 0.04 + (W + 0.08) * fx, b = Math.min(s1 + 0.04, a + (W + 0.08) * hw[i] + 0.04); B(a, b, 0, 0.046 + i * 0.006, yb - hb[i], yb + 0.1, hex(i === 1 ? ch : c0), { kado: 0.035 }); });
      [[0.12, 0.035, 0], [0.37, 0.07, 1], [0.56, 0.03, 0], [0.82, 0.05, 1]].forEach(function (q, i) {
        var a = s0 + W * q[0] + (r() - 0.5) * 0.04, y0 = yb - 0.06 + r() * 0.08, y1 = yt - 0.13 - r() * 0.07;
        B(a, a + q[1], 0.03, 0.04 + (q[2] ? 0.004 : 0), y0, y1, hex(q[2] ? cl : cd), { kado: 0.015 });
      });
    };
    S.fileTana = function (k, u0, u1, vF, sg, y, h, seed) {
      var r = N.rand(seed || 4), rows = [0.06, 0.5, 0.94, 1.38], BC = ['#3f5578', '#59666e', '#8d938f', '#35465e', '#a79f86'], i, rr;
      function Bv(a0, a1, d0, d1, y0, y1, c, ex) { var q = { c: c, sita: 0.05 }; for (var z in ex) q[z] = ex[z]; bx(k, a0, a1, vF + sg * d0, vF + sg * d1, y0, y1, q); }
      Bv(u0, u1, 0.0, 0.01, y + 0.03, y + h - 0.05, '#6b7071', {});
      rows.forEach(function (yy, ri) {
        Bv(u0 + 0.01, u1 - 0.01, 0.0, 0.34, y + yy, y + yy + 0.03, '#9a9078', {});
        var u = u0 + 0.04;
        while (u < u1 - 0.1) {
          if (ri % 2 === 1 && r() < 0.8) {
            var bw = 0.28 + r() * 0.08, bh = 0.30 + r() * 0.04; if (u + bw > u1 - 0.03) break;
            Bv(u, u + bw, 0.02, 0.3, y + yy + 0.03, y + yy + 0.03 + bh, r() < 0.5 ? '#c9c0a4' : '#a9aeab', { kado: 0.01 });
            Bv(u + bw * 0.2, u + bw * 0.8, 0.3, 0.305, y + yy + 0.03 + bh * 0.55, y + yy + 0.03 + bh * 0.8, '#f2efe4', {});
            u += bw + 0.015;
          } else {
            var n = 3 + ((r() * 5) | 0), c0 = BC[(r() * BC.length) | 0], bh2 = 0.3 + r() * 0.06;
            for (i = 0; i < n && u < u1 - 0.1; i++) { var bw2 = 0.04 + r() * 0.035; Bv(u, u + bw2, 0.02, 0.28, y + yy + 0.03, y + yy + 0.03 + bh2 - (r() < 0.2 ? 0.04 : 0), r() < 0.8 ? c0 : BC[(r() * BC.length) | 0], {}); Bv(u + bw2 * 0.2, u + bw2 * 0.8, 0.28, 0.284, y + yy + 0.03 + bh2 * 0.6, y + yy + 0.03 + bh2 * 0.8, '#eceae0', {}); u += bw2 + 0.004; }
            u += 0.03 + r() * 0.05;
          }
        }
      });
    };
    S.kaguruma2 = function (k, u, v, y) { S.kaguruma(k, u, v, y); };
    S.deskDrawer = function (k, y, u, v, w, d, dc) {
      [[u - w / 2 + 0.03, u - w / 2 + 0.48], [u + w / 2 - 0.48, u + w / 2 - 0.03]].forEach(function (r) {
        var m = (r[0] + r[1]) / 2;
        [[v - d / 2 + 0.04, -1], [v + d / 2 - 0.04, 1]].forEach(function (f) {
          var v0 = f[1] < 0 ? f[0] - 0.005 : f[0], v1 = f[1] < 0 ? f[0] : f[0] + 0.005;
          [0.23, 0.46].forEach(function (h) { bx(k, r[0] + 0.02, r[1] - 0.02, v0, v1, y + h, y + h + 0.012, { c: '#5c6468', sita: 0 }); });
          [0.12, 0.345, 0.58].forEach(function (h) { bx(k, m - 0.07, m + 0.07, f[1] < 0 ? f[0] - 0.014 : f[0], f[1] < 0 ? f[0] : f[0] + 0.014, y + h, y + h + 0.018, { c: '#7d868a', sita: 0 }); });
        });
      });
    };
    var MUG = ['#e36a5c', '#fbfaf4', '#4f8fc6', '#6aa860', '#f0b532'];
    S.deskItems = function (k, y, u, v, w, seed) {
      var r = N.rand(seed || 3), sg = r() < 0.5 ? -1 : 1, ue = u + sg * (w / 2 - 0.1), yt = y + 0.73;
      k.tsutsu(px(ue), yt, pz(v - 0.14), 0.03, 0.09, { c: '#3a4045', n: 8 });
      [['#d9534a', -0.012], ['#3f78b8', 0.0], ['#222']].forEach(function (q, i) { if (q[1] != null) k.tsutsu(px(ue + q[1]), yt + 0.09, pz(v - 0.14 + 0.005 * i), 0.005, 0.06 + i * 0.01, { c: q[0], n: 4, sita: 0 }); });
      k.tsutsu(px(ue), yt, pz(v + 0.14), 0.04, 0.09, { c: MUG[(r() * 5) | 0], n: 8 });
      var n = 2 + ((r() * 3) | 0); for (var i = 0; i < n; i++) bx(k, u - sg * (w / 2 - 0.2) - 0.11 + (r() - 0.5) * 0.02, u - sg * (w / 2 - 0.2) + 0.11, v - 0.09 + (r() - 0.5) * 0.02, v + 0.09, yt + i * 0.014, yt + i * 0.014 + 0.012, { c: i % 3 === 1 ? '#f1e6c8' : '#fbfaf2', sita: 0 });
    };
    S.hondanaMae = function (k, t, u0, u1, v, y, h, dir) {
      var n = Math.max(1, Math.round((u1 - u0) / 0.8)), w = (u1 - u0) / n, i;
      for (i = 0; i < n; i++) wall(k, t, u0 + w * (i + 0.5), v, y + 0.02, w - 0.004, h - 0.04, dir, { c: '#ffffff' });
    };
    S.koucho = function (k, y) {
      [[4.62, 5.4, 4.62, 4.78, 'w'], [7.4, 8.18, 8.02, 8.18, 'e']].forEach(function (q) {
        bx(k, q[0], q[1], 18.02, 18.69, y + 0.42, y + 0.5, { c: '#6a8c9c', sita: 0.1, kado: 0.03 }); bx(k, q[0], q[1], 18.71, 19.38, y + 0.42, y + 0.5, { c: '#6a8c9c', sita: 0.1, kado: 0.03 });
        bx(k, q[2], q[3], 18.04, 18.68, y + 0.5, y + 0.84, { c: '#648696', sita: 0.1, kado: 0.03 }); bx(k, q[2], q[3], 18.72, 19.36, y + 0.5, y + 0.84, { c: '#648696', sita: 0.1, kado: 0.03 });
        bx(k, q[0], q[1], 17.9, 18.02, y + 0.62, y + 0.66, { c: '#4a6a7a', sita: 0 }); bx(k, q[0], q[1], 19.38, 19.5, y + 0.62, y + 0.66, { c: '#4a6a7a', sita: 0 });
        [[q[0] + 0.05, 17.95], [q[1] - 0.05, 17.95], [q[0] + 0.05, 19.45], [q[1] - 0.05, 19.45]].forEach(function (f) { bx(k, f[0] - 0.025, f[0] + 0.025, f[1] - 0.025, f[1] + 0.025, y, y + 0.02, { c: '#6a4a30', sita: 0 }); });
      });
      bx(k, 5.95, 6.85, 18.4, 19.0, y + 0.44, y + 0.446, { c: '#f4f0e6', sita: 0 });
      k.tsutsu(px(6.4), y + 0.51, pz(18.7), 0.006, 0.13, { c: '#5f9a5a', n: 4, sita: 0 }); k.tama(px(6.4), y + 0.66, pz(18.7), 0.05, 0.04, 0.05, { c: '#e58aa0', n: 8 });
      [3.9, 4.8, 5.8, 6.9, 7.9].forEach(function (u, i) { k.tama(px(u), y + 0.9 + (i % 2) * 0.43 + 0.27, pz(19.7), 0.03, 0.03, 0.03, { c: '#e8c04c', n: 6 }); });
      bx(k, 2.3, 2.55, 17.4, 17.7, y + 0.76, y + 0.78, { c: '#fbfaf2', sita: 0 }); bx(k, 2.6, 2.62, 17.85, 18.15, y + 0.76, y + 0.768 + 0.002, { c: '#1f2328', sita: 0 });
      [[8.2, 17.0, 1.0, 1.1, 0.07], [6.3, 17.9, 1.4, 0.8, 0.05], [3.8, 18.0, 1.2, 1.0, 0.05]].forEach(function (q) { flat(k, 'gs_ware_hi', q[0], q[1], y + 0.0062, q[2], q[3], { c: '#e8e4d0', a: q[4] }); });
    };
    S.jimu = function (k, y) {
      bx(k, 2.2, 2.215, 20.28, 20.92, y + 0.14, y + 1.26, { c: '#555c63', sita: 0, kado: 0.01 });
      bx(k, 2.215, 2.235, 20.42, 20.58, y + 0.76, y + 0.92, { c: '#b9c0c3', sita: 0, kado: 0.01 }); bx(k, 2.235, 2.245, 20.46, 20.54, y + 0.8, y + 0.88, { c: '#2a2e32', sita: 0 });
      bx(k, 2.215, 2.265, 20.74, 20.79, y + 0.66, y + 1.06, { c: '#c9a24a', sita: 0 }); bx(k, 2.215, 2.265, 20.74, 20.79, y + 0.98, y + 1.02, { c: '#c9a24a', sita: 0 });
      [0.34, 1.06].forEach(function (h) { bx(k, 2.2, 2.235, 20.22, 20.28, y + h, y + h + 0.1, { c: '#8d969a', sita: 0 }); });
      bx(k, 1.5, 2.2, 20.2, 21.0, y + 1.4, y + 1.43, { c: '#4a4f55', sita: 0 }); [[1.55, 20.25], [2.1, 20.25], [1.55, 20.9], [2.1, 20.9]].forEach(function (q) { bx(k, q[0], q[0] + 0.05, q[1], q[1] + 0.05, y, y + 0.04, { c: '#23272b', sita: 0 }); });
      bx(k, 7.2, 7.5, 23.5, 23.85, y + 1.04, y + 1.075, { c: '#3a4a5a', sita: 0 }); [0, 1, 2].forEach(function (i) { bx(k, 7.25 + i * 0.07, 7.3 + i * 0.07, 23.55, 23.6, y + 1.075, y + 1.085, { c: ['#6aa860', '#e0b45a', '#d9534a'][i], sita: 0 }); });
      bx(k, 7.45, 8.35, 23.1, 23.2, y + 0.5, y + 0.54, { c: '#f4f2ea', sita: 0 }); bx(k, 7.5, 8.3, 23.12, 23.22, y + 0.54, y + 0.56, { c: '#fbfaf2', sita: 0 });
      bx(k, 8.2, 8.4, 23.4, 23.7, y + 1.04, y + 1.06, { c: '#fbfaf2', sita: 0 });
      bx(k, 1.52, 2.18, 20.22, 20.98, y + 1.43, y + 1.46, { c: '#d9c08e', sita: 0 }); k.tsutsu(px(1.85), y + 1.46, pz(20.6), 0.05, 0.11, { c: '#6aa860', n: 7 });
    };
    S.zukou = function (k, y, cu, cv) {
      var r = N.rand(5101), PC = ['#e36a5c', '#f0b532', '#4f8fc6', '#6aa860', '#e58aa0'];
      cu.forEach(function (u, i) { cv.forEach(function (v, j) {
        var m = (i * 3 + j) % 4, n = 4, q;
        for (q = 0; q < n; q++) k.tsutsu(px(u - 0.7 + r() * 1.4), y + 0.76, pz(v - 0.35 + r() * 0.7), 0.012 + r() * 0.025, 0.003, { c: PC[(r() * 5) | 0], n: 7, sita: 0 });
        flat(k, 'gs_kizu', u + (r() - 0.5) * 0.6, v + (r() - 0.5) * 0.3, y + 0.7615, 0.4, 0.2, { c: '#6a5238', a: 0.45, rz: (r() - 0.5) * 0.6 });
        bx(k, u - 0.1, u + 0.12, v + 0.28, v + 0.36, y + 0.76, y + 0.762, { c: '#e8e2c8', sita: 0 });
        if (m === 3) { bx(k, u - 0.55, u - 0.1, v + 0.15, v + 0.3, y + 0.76, y + 0.77, { c: '#c0c6c9', sita: 0 }); for (q = 0; q < 8; q++) bx(k, u - 0.55 + q * 0.055, u - 0.52 + q * 0.055, v + 0.3, v + 0.31, y + 0.77, y + 0.78, { c: '#9aa2a6', sita: 0 }); }
      }); });
      for (var f = 0; f < 10; f++) k.tsutsu(px(2.2 + r() * 6), y + 0.0045, pz(33.6 + r() * 6.6), 0.02 + r() * 0.05, 0.002, { c: PC[(r() * 5) | 0], n: 8, sita: 0, a: 0.55, mat: 'tr' });
    };
    S.ongaku = function (k, y, a) {
      var pu = 2.65, pv = a + 2.2;
      bx(k, pu - 0.725, pu + 0.725, pv - 0.95, pv + 0.45, y + 0.92, y + 0.93, { c: '#3a4050', sita: 0 }); bx(k, pu - 0.72, pu - 0.7, pv - 0.95, pv + 0.45, y + 0.62, y + 0.92, { c: '#2c313b', sita: 0 });
      [-0.62, 0, 0.62].forEach(function (d) { bx(k, pu + d - 0.02, pu + d + 0.02, pv - 1.14, pv - 1.12, y + 0.4, y + 0.62, { c: '#262a31', sita: 0 }); });
      bx(k, pu - 0.32, pu + 0.32, pv - 0.9, pv - 0.86, y + 0.96, y + 1.22, { c: '#efeadb', sita: 0 }); bx(k, pu - 0.3, pu + 0.3, pv - 0.88, pv - 0.865, y + 1.1, y + 1.112, { c: '#8d969a', sita: 0 });
      [-0.14, 0, 0.14].forEach(function (d) { bx(k, pu + d - 0.04, pu + d + 0.04, pv - 0.99, pv - 0.93, y + 0.08, y + 0.1, { c: '#c9a24a', sita: 0 }); });
      bx(k, pu - 0.2, pu + 0.2, pv - 0.96, pv - 0.94, y + 0.1, y + 0.5, { c: '#c9a24a', sita: 0 });
      [[1.9, '#6a5440', '#2f2a26'], [2.45, '#5a6a7a', '#d9d4c8'], [3.0, '#7a5a5a', '#3a2c28'], [3.55, '#5a7a62', '#e0d6c4']].forEach(function (q) {
        var v0 = a + 0.075;
        bx(k, q[0] - 0.19, q[0] + 0.19, v0, v0 + 0.02, y + 1.78, y + 2.3, { c: q[1], sita: 0.05 }); bx(k, q[0] - 0.16, q[0] + 0.16, v0 + 0.02, v0 + 0.025, y + 1.81, y + 2.27, { c: '#d9cfb8', sita: 0 });
        k.tama(px(q[0]), y + 2.1, pz(v0 + 0.05), 0.075, 0.1, 0.03, { c: q[2], n: 8 }); k.tama(px(q[0]), y + 2.06, pz(v0 + 0.07), 0.05, 0.065, 0.02, { c: '#e8c9a6', n: 8 });
      });
      for (var hb = 0; hb < 8; hb += 2) bx(k, 1.6, 1.62, a + 3.05 + hb * 0.42, a + 3.5 + hb * 0.42, y + 0.935, y + 0.95, { c: '#f4f0e6', sita: 0 });
    };
    S.kateika = function (k, y, cu, cv) {
      var r = N.rand(5301);
      cu.forEach(function (u) { cv.forEach(function (v, i) {
        bx(k, u + 0.5, u + 0.7, v - 0.545, v - 0.52, y + 0.45, y + 0.78, { c: '#f0e2e6', sita: 0.05 }); bx(k, u + 0.5, u + 0.7, v - 0.546, v - 0.545, y + 0.46, y + 0.5, { c: '#d9a0b0', sita: 0 });
        flat(k, 'gs_kizu', u + 0.22, v + 0.25, y + 0.8425, 0.3, 0.15, { c: '#8a6a40', a: 0.35, rz: r() * 3 });
        k.tsutsu(px(u - 0.4), y + 0.8, pz(v + 0.4), 0.05, 0.008, { c: '#d9dcdc', n: 8, sita: 0 }); bx(k, u - 0.45, u - 0.35, v + 0.38, v + 0.42, y + 0.808, y + 0.82, { c: '#c0504a', sita: 0 });
        if (i % 3 === 0) k.tsutsu(px(u + 0.6), y + 0.98, pz(v - 0.22), 0.024, 0.02, { c: '#3a3f44', n: 6 });
      }); });
    };
    S.rika = function (k, y, cu, cv) {
      var r = N.rand(5401);
      cu.forEach(function (u, i) { cv.forEach(function (v, j) {
        for (var q = 0; q < 3; q++) flat(k, 'gs_ware_hi', u - 0.6 + r() * 1.2, v - 0.3 + r() * 0.8, y + 0.8062, 0.1 + r() * 0.08, 0.1 + r() * 0.08, { c: '#8f9ba0', a: 0.12 });
        flat(k, 'gs_kizu', u + (r() - 0.5) * 0.8, v + 0.1 + (r() - 0.5) * 0.3, y + 0.8063, 0.5, 0.25, { c: '#a9b2b6', a: 0.4, rz: (r() - 0.5) * 0.8 });
        k.tsutsu(px(u), y + 0.8, pz(v - 0.36), 0.035, 0.006, { c: '#2a2e32', n: 8, sita: 0 });
        if ((i + j) % 3 === 2) { var mu = u + 0.3, mv = v + 0.25;
          bx(k, mu - 0.07, mu + 0.07, mv - 0.1, mv + 0.1, y + 0.8, y + 0.82, { c: '#e8e4d8', sita: 0.05 }); bx(k, mu - 0.02, mu + 0.02, mv + 0.04, mv + 0.09, y + 0.82, y + 1.0, { c: '#e8e4d8', sita: 0.05 });
          bx(k, mu - 0.025, mu + 0.025, mv - 0.06, mv + 0.07, y + 0.96, y + 1.0, { c: '#d9d4c8', sita: 0.05 }); k.tsutsu(px(mu), y + 0.9, pz(mv - 0.05), 0.02, 0.1, { c: '#2a2e32', n: 6 }); bx(k, mu - 0.06, mu + 0.06, mv - 0.07, mv + 0.0, y + 0.87, y + 0.88, { c: '#9aa2a6', sita: 0 }); }
      }); });
    };
    S.toire = function (k, y, v0, v1, vm) {
      var r = N.rand(5501), i;
      wall(k, 'g_yuka_tile', uE + 0.02, (v0 + v1) / 2, y, v1 - v0, 1.2, 'w', { ts: 0.3, c: '#e4eef0' });
      wall(k, 'g_yuka_tile', 5.3, vm + 0.062, y, uRc - uE, 1.2, 'n', { ts: 0.3, c: '#e4eef0' }); wall(k, 'g_yuka_tile', 5.3, vm - 0.062, y, uRc - uE, 1.2, 's', { ts: 0.3, c: '#e4eef0' });
      wall(k, 'g_yuka_tile', 5.3, v0 + 0.025, y, uRc - uE, 1.2, 'n', { ts: 0.3, c: '#e4eef0' }); wall(k, 'g_yuka_tile', 5.3, v1 - 0.025, y, uRc - uE, 1.2, 's', { ts: 0.3, c: '#e4eef0' });
      [[4.2, vm - 0.7, 1.8, 1.0], [7.0, v0 + 0.7, 2.2, 0.9], [7.0, v1 - 0.7, 2.2, 0.9], [2.1, 26.0, 1.2, 1.4], [2.1, 30.4, 1.2, 1.6]].forEach(function (q) { flat(k, 'gs_ware_dk', q[0], q[1], y + 0.0062, q[2], q[3], { c: '#5a7a8a', a: 0.1 }); });
      for (i = 0; i < 14; i++) k.tsutsu(px(3.0 + r() * 6), y + 0.006, pz(v0 + 0.6 + r() * (v1 - v0 - 1.2)), 0.015 + r() * 0.02, 0.001, { c: '#7aa0b0', n: 6, sita: 0, a: 0.3, mat: 'tr' });
      bx(k, 8.55, 9.1, 26.3, 27.6, y + 0.25, y + 0.28, { c: '#c9a674', sita: 0.05 }); bx(k, 8.55, 9.1, 26.3, 27.6, y + 0.55, y + 0.58, { c: '#c9a674', sita: 0.05 }); [8.55, 9.07].forEach(function (u) { bx(k, u, u + 0.03, 26.3, 27.6, y, y + 0.6, { c: '#b08a5a', sita: 0 }); });
      for (i = 0; i < 4; i++) { bx(k, 8.65, 8.95, 26.42 + i * 0.3, 26.62 + i * 0.3, y + 0.28, y + 0.31, { c: '#4f9a7a', sita: 0.05, kado: 0.01 }); bx(k, 8.65, 8.95, 26.42 + i * 0.3, 26.62 + i * 0.3, y + 0.58, y + 0.61, { c: '#4f9a7a', sita: 0.05, kado: 0.01 }); }
      wall(k, 'g_hoken', uRc - 0.02, 29.2, y + 1.0, 0.55, 0.75, 'e', { c: '#ffffff' });
      [24.55, 25.45, 29.075, 30.025, 30.975, 31.925].forEach(function (v) { bx(k, 2.8, 2.845, v + 0.28, v + 0.34, y + 0.98, y + 1.04, { c: '#9aa3a8', sita: 0 }); bx(k, 2.8, 2.83, v + 0.29, v + 0.33, y + 1.5, y + 1.56, { c: '#d9534a', sita: 0 }); });
    };
    var UR = 9.275, UW = 13.75;
    S.roukaYuka = function (k, u0, u1, v0, v1, y, mae) {
      var vm = (v0 + v1) / 2, W = u1 - u0, i;
      [u0 + 1.5, u0 + 3.0].forEach(function (u) { flat(k, 'shiro', u, vm, y + 0.0054, 0.013, v1 - v0, { c: '#5b9680', a: 0.2 }); });
      for (var v = v0 + 2.5; v < v1 - 1; v += 3.64) flat(k, 'shiro', (u0 + u1) / 2, v, y + 0.0054, W, 0.011, { c: '#5b9680', a: 0.16 });
      flat(k, 'gs_ware_hi', u0 + 1.05, vm, y + 0.0058, 0.9, v1 - v0 - 1, { c: '#ffffff', a: 0.05 });
      flat(k, 'gs_ware_hi', u1 - 1.25, vm, y + 0.0058, 0.9, v1 - v0 - 1, { c: '#ffffff', a: 0.05 });
      flat(k, 'gs_ware_hi', 12.2, vm, y + 0.0059, 0.8, v1 - v0 - 2, { c: '#f4fff8', a: 0.07 });
      (mae || []).forEach(function (d) { flat(k, 'gs_ware_hi', u0 + 0.8, (d[0] + d[1]) / 2, y + 0.006, 1.4, d[1] - d[0] + 0.8, { c: '#f4fff8', a: 0.18 }); });
      flat(k, 'gs_ware_dk', u0 + 0.08, vm, y + 0.0057, 0.12, v1 - v0, { c: '#4a5a52', a: 0.07 });
      flat(k, 'gs_ware_dk', u1 - 0.08, vm, y + 0.0057, 0.12, v1 - v0, { c: '#4a5a52', a: 0.07 });
      flat(k, 'gs_ware_hi', 13.2, 28.5, y + 0.006, 1.2, 5.4, { c: '#9ccbe0', a: 0.16 });
      for (i = 0; i < 6; i++) flat(k, 'gs_ware_hi', 12.7 + R() * 0.5, 26.0 + i * 1.0 + R() * 0.4, y + 0.0062, 0.1 + R() * 0.12, 0.1 + R() * 0.12, { c: '#8fc0da', a: 0.3 });
      for (i = 0; i < 14; i++) flat(k, 'gs_kizu', u0 + 0.5 + R() * (W - 1), v0 + 1 + R() * (v1 - v0 - 2), y + 0.0063, 0.32 + R() * 0.3, 0.32 + R() * 0.3, { rz: R() * 6.28, a: 0.42 + R() * 0.25 });
    };
    S.roukaTo = function (k, y, D) {
      D.forEach(function (d) {
        bx(k, UR - 0.07, UR + 0.03, d[0], d[1], y, y + 0.008, { c: '#aeb3b6', sita: 0 });
        [d[0] - 0.14, d[1] + 0.14].forEach(function (v) { wall(k, 'gs_ware_dk', UR + 0.006, v, y + 0.8, 0.26, 0.5, 'w', { c: '#6b625a', a: 0.12 }); });
        wall(k, 'gs_ware_dk', UR + 0.006, (d[0] + d[1]) / 2, y, d[1] - d[0] + 0.5, 0.3, 'w', { c: '#6b625a', a: 0.08 });
      });
    };
    S.roukaSuri = function (k, v0, v1, y0, y1, ningen) {
      var vm = (v0 + v1) / 2, w = v1 - v0, h = y1 - y0, u = UR + 0.019;
      wall(k, 'g_kumori', u, vm, y0, w, h, 'w', { c: '#e6f0f3', a: 0.36, ts: 0.5 });
      wall(k, 'shiro', u - 0.0004, vm, y0, w, h, 'w', { c: '#a9bccb', a: 0.11 });
      wall(k, 'gs_sheen', u - 0.0008, vm, y0, w, h, 'w', { c: '#ffffff', a: 0.3 });
      if (ningen) {
        var nn = Math.max(1, Math.round(w / 1.1)), vi;
        for (vi = 1; vi < nn; vi++) bx(k, UR, UR + 0.024, v0 + w * vi / nn - 0.018, v0 + w * vi / nn + 0.018, y0, y1, { c: '#c9a77c', sita: 0.05 });
      }
      var gom = { c: '#3d4448', sita: 0 };
      bx(k, UR + 0.004, UR + 0.022, v0, v1, y1 - 0.022, y1, gom); bx(k, UR + 0.004, UR + 0.022, v0, v1, y0, y0 + 0.022, gom);
      bx(k, UR + 0.004, UR + 0.022, v0, v0 + 0.02, y0, y1, gom); bx(k, UR + 0.004, UR + 0.022, v1 - 0.02, v1, y0, y1, gom);
    };
    S.pinW = function (k, v, y, col) { bx(k, UR + 0.03, UR + 0.04, v - 0.008, v + 0.008, y - 0.008, y + 0.008, { c: col, sita: 0 }); };
    S.keijiban = function (k, v0, v1, y0, y1, seed) {
      var vm = (v0 + v1) / 2, T = ['g_keiji1', 'g_keiji2', 'g_keiji3'], hw = (v1 - v0) / 2;
      bx(k, UR, UR + 0.028, v0 - 0.03, v1 + 0.03, y0 - 0.03, y1 + 0.03, { c: '#b89466', sita: 0.08 });
      bx(k, UR + 0.028, UR + 0.034, vm - 0.01, vm + 0.01, y0, y1, { c: '#b89466', sita: 0 });
      [[v0, vm - 0.01, 0], [vm + 0.01, v1, 1]].forEach(function (q, i) {
        wall(k, T[(seed + i) % 3], UR + 0.0295, (q[0] + q[1]) / 2, y0, q[1] - q[0], y1 - y0, 'w', { c: '#ffffff', uv: [[0, 0], [0.7, 0], [0.7, 1], [0, 1]] });
        [[q[0] + 0.05, y1 - 0.04], [q[1] - 0.05, y1 - 0.04], [q[0] + 0.05, y0 + 0.04], [q[1] - 0.05, y0 + 0.04]].forEach(function (p, j) { S.pinW(k, p[0], p[1], PINC[(seed + i + j) % 4]); });
      });
    };
    S.fudaBou = function (k, v, y) {
      [UR + 0.05, UR + 0.57].forEach(function (u) { k.tsutsu(px(u), y + 2.5, pz(v), 0.004, CH - 2.5, { c: '#9aa1a5', n: 5, nashiUe: true, sita: 0.1 }); });
    };
    S.roukaMadoKagi = function (k, y, v0, v1) {
      var c = (v0 + v1) / 2;
      bx(k, 13.815, 13.842, c - 0.03, c + 0.03, y + 1.5, y + 1.6, { c: '#c9ccc9', sita: 0.1 });
      bx(k, 13.8, 13.82, c - 0.008, c + 0.008, y + 1.53, y + 1.575, { c: '#aeb3b1', sita: 0.1 });
    };
    S.tearai = function (k, y, s0, s1) {
      var j, top = y + 0.82;
      wall(k, 'g_yuka_tile', UW - 0.006, (s0 + s1) / 2, top, s1 - s0, 0.78, 'e', { c: '#e8f3f6' });
      for (j = 0; j < 6; j++) {
        var sv = s0 + 0.5 + j * (s1 - s0 - 1) / 5, ev = j % 2 === 0;
        k.tsutsu(px(13.4), top + 0.0005, pz(sv), 0.16, 0.004, { c: '#e2e6e7', n: 14, sita: 0.05 });
        k.tsutsu(px(13.4), top + 0.0035, pz(sv), 0.135, 0.002, { c: '#8f9a9e', n: 14, sita: 0.1 });
        k.tsutsu(px(13.4), top + 0.0062, pz(sv), 0.02, 0.002, { c: '#3d4448', n: 8, sita: 0 });
        k.tsutsu(px(13.64), top, pz(sv), 0.012, 0.17, { c: '#c7ccce', n: 8, nashiUe: true, sita: 0.1 });
        k.tsutsu(px(13.64), top + 0.17, pz(sv), 0.0105, 0.13, { c: '#c7ccce', n: 8, rz: -Math.PI / 2, sita: 0.1 });
        k.tsutsu(px(13.51), top + 0.105, pz(sv), 0.0105, 0.07, { c: '#c7ccce', n: 8, sita: 0.1 });
        bx(k, 13.625, 13.655, sv - 0.04, sv + 0.04, top + 0.15, top + 0.163, { c: '#e8ecee', sita: 0.05 });
        if (ev) {
          var vv = sv + 0.22;
          k.tsutsu(px(13.67), top, pz(vv), 0.03, 0.125, { c: '#f0ebd6', n: 10, sita: 0.1 });
          k.tsutsu(px(13.67), top + 0.125, pz(vv), 0.007, 0.045, { c: '#e4dfca', n: 6, sita: 0.1 });
          k.tsutsu(px(13.67), top + 0.165, pz(vv), 0.0055, 0.04, { c: '#e4dfca', n: 6, rz: -Math.PI / 2, sita: 0.1 });
          flat(k, 'gs_ware_hi', 13.66, vv + 0.07, top + 0.0068, 0.09, 0.06, { c: '#f2d24a', a: 0.4 });
        }
        flat(k, 'gs_ware_hi', 13.5 + R() * 0.15, sv + (R() - 0.5) * 0.4, top + 0.0065, 0.07 + R() * 0.05, 0.05, { c: '#bcd8e6', a: 0.4 });
      }
      var cm = { c: '#b9c0c4', sita: 0 }, f = 0.014;
      bx(k, UW - 0.034, UW - 0.014, 27.58, 29.42, y + 1.54, y + 1.2 + 0.35 + f, cm); bx(k, UW - 0.034, UW - 0.014, 27.58, 29.42, y + 1.2 - f, y + 1.2, cm);
      bx(k, UW - 0.034, UW - 0.014, 27.58, 27.6, y + 1.2, y + 1.55, cm); bx(k, UW - 0.034, UW - 0.014, 29.4, 29.42, y + 1.2, y + 1.55, cm);
      wall(k, 'gs_sheen', UW - 0.0225, 28.5, y + 1.2, 1.8, 0.35, 'e', { c: '#ffffff', a: 0.35 });
    };
    S.zoukin = function (k, y, v) {
      var CO = ['#d8d4c4', '#c9d3d6', '#e1d9b8', '#cfc7b8', '#b9c6c9'], i;
      bx(k, 13.69, 13.75, v - 0.82, v - 0.8, y + 0.54, y + 0.7, { c: '#9aa1a5', sita: 0 }); bx(k, 13.69, 13.75, v + 0.8, v + 0.82, y + 0.54, y + 0.7, { c: '#9aa1a5', sita: 0 });
      k.tsutsu(px(13.69), y + 0.62, pz(v + 0.82), 0.008, 1.64, { c: '#b7bec1', n: 6, rx: Math.PI / 2, sita: 0.1 });
      for (i = 0; i < 5; i++) {
        var vv = v - 0.64 + i * 0.32, hh = 0.3 + R() * 0.06, ww = 0.19 + R() * 0.04;
        bx(k, 13.672, 13.69, vv - ww / 2, vv + ww / 2, y + 0.62 - hh, y + 0.63, { c: CO[i], sita: 0.06, kado: 0.004 });
        flat(k, 'gs_ware_dk', 13.6, vv, y + 0.0064, 0.06, 0.05, { c: '#6f8fa3', a: 0.28 });
      }
    };
    S.shoukaki = function (k, y, u, v) {
      var red = { c: '#c4403a', sita: 0.08 }, ue = u + 0.14, hw = 0.25;
      bx(k, UR, ue, v - hw - 0.015, v - hw, y, y + 0.96, red); bx(k, UR, ue, v + hw, v + hw + 0.015, y, y + 0.96, red);
      bx(k, UR, ue + 0.015, v - hw - 0.015, v + hw + 0.015, y + 0.945, y + 0.97, red);
      bx(k, ue, ue + 0.015, v - hw, v + hw, y, y + 0.24, red);
      bx(k, ue, ue + 0.015, v - hw, v - hw + 0.03, y + 0.24, y + 0.945, red); bx(k, ue, ue + 0.015, v + hw - 0.03, v + hw, y + 0.24, y + 0.945, red); bx(k, ue, ue + 0.015, v - hw, v + hw, y + 0.915, y + 0.945, red);
      wall(k, 'shiro', ue + 0.0075, v, y + 0.24, 2 * hw - 0.06, 0.675, 'w', { c: '#dcebf2', a: 0.18 });
      wall(k, 'shiro', UR + 0.004, v, y, 2 * hw, 0.94, 'w', { c: '#e6e1d4' });
      bx(k, ue + 0.015, ue + 0.03, v + hw - 0.07, v + hw - 0.05, y + 0.1, y + 0.2, { c: '#c2c7ca', sita: 0.05 });
      k.tsutsu(px(u), y + 0.2, pz(v), 0.0815, 0.12, { c: '#f1ecdf', n: 10, nashiUe: true, sita: 0.1 });
      k.tsutsu(px(u), y + 0.17, pz(v + 0.093), 0.008, 0.4, { c: '#2d3236', n: 6, sita: 0.1 });
      k.tsutsu(px(u), y + 0.57, pz(v + 0.05), 0.008, 0.085, { c: '#2d3236', n: 6, rx: -Math.PI / 2, sita: 0.1 });
      k.tsutsu(px(u), y + 0.1, pz(v + 0.093), 0.014, 0.075, { c: '#3a3f44', r2: 0.007, n: 8, sita: 0.1 });
      bx(k, u - 0.07, u + 0.07, v - 0.012, v + 0.012, y + 0.585, y + 0.6, { c: '#c2c7ca', sita: 0.05 });
    };
    S.boukaKiiro = function (k, y, v1) {
      flat(k, 'shiro', 11.6, v1 - 0.9, y + 0.0066, 3.25, 0.07, { c: '#e6c23a', a: 0.85 });
    };
    S.shoukouguchiSa = function (k, y) {
      var NAME = [['1年1組', '2年1組'], ['4年1組', '3年1組'], ['5年1組', '6年1組']];
      [3.2, 5.4, 7.6].forEach(function (u, ui) {
        NAME[ui].forEach(function (nm, j) {
          wall(k, 'g_fuda_' + nm, u, 6.004, y + 1.3 - j * 0.14, 0.33, 0.094, 'n', { c: '#ffffff' });
          wall(k, 'g_fuda_' + nm, u, 2.396, y + 1.3 - j * 0.14, 0.33, 0.094, 's', { c: '#ffffff' });
        });
      });
      [5.3 - 0.14, 5.3 + 0.14].forEach(function (u) {
        k.tsutsu(px(u), y + 0.88, pz(0.215), 0.011, 0.55, { c: '#c4cacc', n: 8, nashiUe: false, sita: 0.1 });
        bx(k, u - 0.012, u + 0.012, 0.17, 0.215, y + 0.92, y + 0.95, { c: '#aeb4b6', sita: 0.05 }); bx(k, u - 0.012, u + 0.012, 0.17, 0.215, y + 1.4, y + 1.43, { c: '#aeb4b6', sita: 0.05 });
      });
      bx(k, 2.0, 8.6, 0.163, 0.18, y, y + 0.22, { c: '#9ea6a9', sita: 0.05 });
      bx(k, 2.0, 8.6, 0.163, 0.18, y + 2.17, y + 2.2, { c: '#cfd3d4', sita: 0.05 });
    };
    S.kasaTate = function (k, y, cu, cv) {
      var BU = '#aeb6b9', CO = ['#27384f', '#5a6b4a', '#7a2f33', '#d8dcd6', '#e0b93d', '#33405a'], i;
      bx(k, cu - 0.22, cu + 0.22, cv - 0.35, cv + 0.35, y, y + 0.05, { c: BU, sita: 0.05 });
      bx(k, cu - 0.22, cu - 0.2, cv - 0.35, cv + 0.35, y + 0.05, y + 0.5, { c: BU, sita: 0.05 }); bx(k, cu + 0.2, cu + 0.22, cv - 0.35, cv + 0.35, y + 0.05, y + 0.5, { c: BU, sita: 0.05 });
      bx(k, cu - 0.2, cu + 0.2, cv - 0.35, cv - 0.33, y + 0.05, y + 0.5, { c: BU, sita: 0.05 }); bx(k, cu - 0.2, cu + 0.2, cv + 0.33, cv + 0.35, y + 0.05, y + 0.5, { c: BU, sita: 0.05 });
      bx(k, cu - 0.22, cu + 0.22, cv - 0.35, cv - 0.33, y + 0.47, y + 0.5, { c: '#c8cfd1', sita: 0.05 });
      for (i = 0; i < 6; i++) {
        var uu = cu + (i % 2 ? 0.08 : -0.08), vv = cv - 0.265 + i * 0.106, col = CO[i], h0 = y + 0.06;
        k.tsutsu(px(uu), h0, pz(vv), 0.004, 0.06, { c: '#8f979a', r2: 0.012, n: 6, sita: 0.1 });
        k.tsutsu(px(uu), h0 + 0.06, pz(vv), 0.012, 0.3, { c: col, r2: 0.03, n: 8, sita: 0.12 });
        k.tsutsu(px(uu), h0 + 0.36, pz(vv), 0.03, 0.34, { c: col, r2: 0.012, n: 8, sita: 0.12 });
        k.tsutsu(px(uu), h0 + 0.7, pz(vv), 0.006, 0.14, { c: '#6c7377', n: 6, nashiUe: true, sita: 0.1 });
        bx(k, uu - 0.022, uu + 0.022, vv - 0.013, vv + 0.013, h0 + 0.84, h0 + 0.866, { c: '#2c3236', sita: 0.1 });
        bx(k, uu - 0.022, uu - 0.0, vv - 0.013, vv + 0.013, h0 + 0.8, h0 + 0.84, { c: '#2c3236', sita: 0.1 });
      }
    };
    S.surippa = function (k, y) {
      var CO = ['#4f8fc6', '#6aa860', '#c0506a'], WC = { c: '#c9a77c', sita: 0.08 }, h, i;
      bx(k, 1.47, 1.5, 7.25, 7.9, y, y + 1.0, WC);
      bx(k, 1.47, 1.83, 7.25, 7.28, y, y + 1.0, WC); bx(k, 1.47, 1.83, 7.87, 7.9, y, y + 1.0, WC);
      bx(k, 1.5, 1.8, 7.28, 7.87, y + 0.97, y + 1.0, WC);
      for (h = 0; h < 3; h++) {
        var yb = y + [0.25, 0.5, 0.75][h];
        for (i = 0; i < 4; i++) {
          var vv = 7.4 + i * 0.13, hh = yb + 0.05;
          bx(k, 1.54, 1.77, vv - 0.04, vv + 0.04, hh, hh + 0.025, { c: '#efe6d2', sita: 0.05, kado: 0.006 });
          bx(k, 1.63, 1.77, vv - 0.04, vv + 0.04, hh + 0.025, hh + 0.05, { c: CO[h], sita: 0.05, kado: 0.006 });
        }
      }
    };
    S.sotoGutsu = function (k, y) {
      var P = [[2.7, 6.55, '#2f3338', 0], [4.55, 6.5, '#7a5a3c', 0], [6.3, 6.6, '#b9bcc0', 0], [7.95, 6.45, '#33405a', 0]];
      P.forEach(function (q) {
        [-0.075, 0.075].forEach(function (d) {
          var X = q[0] + d, V = q[1], o = { c: q[2], sita: 0.05, kado: 0.012, ry: q[3] };
          bx(k, X - 0.045, X + 0.045, V - 0.14, V + 0.13, y + 0.06, y + 0.078, { c: '#efece4', sita: 0.05, kado: 0.01, ry: q[3] });
          bx(k, X - 0.042, X + 0.042, V - 0.13, V + 0.02, y + 0.078, y + 0.125, o);
          bx(k, X - 0.042, X + 0.042, V + 0.02, V + 0.12, y + 0.078, y + 0.165, o);
          bx(k, X - 0.02, X + 0.02, V - 0.03, V + 0.03, y + 0.126, y + 0.132, { c: '#e9e6de', sita: 0.05, ry: q[3] });
        });
      });
    };
    S.madoKagi = function (k, v, y) {
      bx(k, 13.672, 13.70, v - 0.03, v + 0.03, y, y + 0.1, { c: '#c9ccc9', sita: 0.1 });
      bx(k, 13.652, 13.672, v - 0.008, v + 0.008, y + 0.03, y + 0.075, { c: '#aeb3b1', sita: 0.1 });
    };
    S.kaidanAsuraBu = function (k, u0, u1, vb, y0, y1) {
      var v = vb - 0.02;
      bx(k, u0, u1, v - 0.014, v, y0, y1 - 0.06, { t: 'g_kabe', c: '#f1eceb', sita: 0.05 });
      bx(k, u0, u1, v - 0.02, v, y1 - 0.06, y1, { c: '#b4c8c0', sita: 0.05 });
    };
    S.kaidanA = function (k, P) {
      var yb = P.yb, h = P.h, vb = P.vb, vt = P.vt, hh, t, WC = '#b58f62', rails = [];
      [0.62, 0.82].forEach(function (hr) {
        rails.push({ wall: P.uWin, d: -1, v0: vb, y0: yb + hr, v1: vt, y1: yb + h + hr });
        rails.push({ wall: P.l1[0], d: +1, v0: vb, y0: yb + hr, v1: vt, y1: yb + h + hr });
        rails.push({ wall: P.l2[1], d: -1, v0: vt, y0: yb + h + hr, v1: vb, y1: yb + 2 * h + hr });
      });
      rails.forEach(function (r) {
        [0.03, 0.36, 0.68, 0.97].forEach(function (tt, ti) {
          var v = r.v0 + (r.v1 - r.v0) * tt, y = r.y0 + (r.y1 - r.y0) * tt, ua = r.wall, ub = r.wall + r.d * 0.045;
          if (ti === 0 || ti === 3) bx(k, Math.min(ua, ub), Math.max(ua, ub), v - 0.02, v + 0.02, y - 0.02, y + 0.02, { c: WC, sita: 0.1 });
          else bx(k, Math.min(ua, ub), Math.max(ua, ub), v - 0.012, v + 0.012, y - 0.075, y + 0.01, { c: WC, sita: 0.1 });
        });
      });
      var u0 = P.l2[0] - 0.1, u1 = P.uWin, yy = yb + h;
      bx(k, u0, u1, vt - 0.014, vt, yy - 0.22, yy - 0.05, { c: '#d9d4c6', sita: 0.05 });
      bx(k, u0, u1, vt - 0.016, vt, yy - 0.05, yy, { c: '#bfc6c0', sita: 0.05 });
      bx(k, u0, u1, vt - 0.016, vt, yy - 0.22, yy - 0.2, { c: '#8e9693', sita: 0.05 });
      bx(k, u0, u1, vt, vt + 0.05, yy + 0.001, yy + 0.006, { c: '#5f8a6a', sita: 0 });
    };
    return S;
  };
})();
