(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  var UZ = HZ.uza = HZ.uza || {};
  UZ.rand = function (s) { return HZ.rand(s); };
  UZ.seed = function (str) { var s = 7; str = String(str); for (var i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) | 0; return s; };
  UZ.mojiTasu = function (basho) {
    var S = HZ.S, B = S && S.basho && S.basho[basho], M = B && B['字'];
    if (!M || !S.moji || !S.moji['字']) return;
    Object.keys(M).forEach(function (k) { if (!S.moji['字'][k]) S.moji['字'][k] = M[k]; });
  };
  UZ.mats = function () {
    var M = BU.mats; if (!M) return null;
    if (!M.hiru_dake) {
      M.hiru_dake = HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
      M.hiru_dake.visible = UZ._hiru !== false;
    }
    if (!M.tamari) {
      var cv = document.createElement('canvas'); cv.width = cv.height = 128; var g = cv.getContext('2d');
      var gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(255,255,255,0.85)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.45)'); gr.addColorStop(0.7, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      var tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
      M.tamari = new THREE.MeshBasicMaterial({ map: tx, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true, opacity: 0 });
      M.tamari.visible = !!UZ._yoru;
      M.tamari.opacity = UZ._yoruK || 0;
    }
    if (!M.akari) {
      var c2 = document.createElement('canvas'); c2.width = 256; c2.height = 128; var g2 = c2.getContext('2d');
      var gv = g2.createLinearGradient(0, 0, 0, 128); gv.addColorStop(0, '#fff6dc'); gv.addColorStop(0.5, '#ffebbd'); gv.addColorStop(1, '#ffd391');
      g2.fillStyle = gv; g2.fillRect(0, 0, 256, 128);
      for (var x = 0; x < 128; x++) { var f = 0.5 + 0.5 * Math.sin(x / 128 * Math.PI * 9); g2.fillStyle = 'rgba(190,110,40,' + (0.12 * f) + ')'; g2.fillRect(x, 0, 1, 128); }
      var gc = g2.createRadialGradient(64, 50, 4, 64, 50, 80); gc.addColorStop(0, 'rgba(255,248,220,0.55)'); gc.addColorStop(1, 'rgba(255,248,220,0)'); g2.fillStyle = gc; g2.fillRect(0, 0, 128, 128);
      g2.fillStyle = 'rgba(140,80,40,0.35)'; g2.fillRect(0, 120, 128, 8);
      var gs = g2.createLinearGradient(0, 0, 0, 128); gs.addColorStop(0, '#fff1cf'); gs.addColorStop(1, '#ffdca0'); g2.fillStyle = gs; g2.fillRect(128, 0, 128, 128);
      g2.fillStyle = 'rgba(150,100,60,0.45)'; for (var gx = 0; gx <= 4; gx++) g2.fillRect(128 + gx * 31, 0, 3, 128); for (var gy = 0; gy <= 6; gy++) g2.fillRect(128, gy * 21, 128, 2);
      var t2 = new THREE.CanvasTexture(c2); t2.colorSpace = THREE.SRGBColorSpace;
      M.akari = new THREE.MeshBasicMaterial({ map: t2, vertexColors: true, fog: true, side: THREE.FrontSide });
      M.akari.visible = !!UZ._akari;
    }
    return M;
  };
  UZ._hiru = true; UZ._yoru = false; UZ._yoruK = 0;
  UZ.jikan = function (Tj) {
    var id = Tj && (Tj['中の時間'] || Tj.id), K = (Tj && Tj['明かり'] && Tj['明かり']['組']) || {};
    var U = HZ.hikari.U, oku = U && (U.uMokei.value > 0.5 || U.uNuri.value > 0.5);
    UZ._hiru = (id === 'asa' || id === 'hiru' || !id);
    UZ._yoruK = oku ? 0 : Math.max(0, Math.min(1, (+K['3'] || 0)));
    UZ._yoru = UZ._yoruK > 0.3;
    var M = BU.mats;
    if (M && M.hiru_dake) M.hiru_dake.visible = UZ._hiru || (U && U.uMokei.value > 0.5);
    if (M && M.tamari) { M.tamari.visible = UZ._yoru; M.tamari.opacity = UZ._yoruK * 0.6; }
    UZ._akari = !oku && (+K['2'] || 0) > 0.5;
    if (M && M.akari) M.akari.visible = UZ._akari;
  };
  if (HZ.jikanHooks && HZ.jikanHooks.push) HZ.jikanHooks.push(function (name, Tj) { UZ.jikan(Tj); });
  else if (HZ.hikari && HZ.hikari.jikan && !HZ.hikari.jikan._uza) {
    var _jk = HZ.hikari.jikan;
    HZ.hikari.jikan = function (Tj, kurai) { var r = _jk.apply(this, arguments); UZ.jikan(Tj); return r; };
    HZ.hikari.jikan._uza = true;
  }
  UZ.tamari = function (ctx, x, y, z, r, cl, shita, rz) {
    if (!shita && !rz && ctx.tamari) { ctx.tamari(new V3(x, y, z), r, cl, 3); return; }
    UZ.mats();
    var m = new THREE.Matrix4().compose(new V3(x, y + (shita ? -0.01 : 0.04), z), new THREE.Quaternion().setFromAxisAngle(new V3(1, 0, 0), shita ? Math.PI / 2 : -Math.PI / 2), new V3(r * 2 * (rz || 1), r * 2, 1));
    ctx.K.add(T.plane, m, HZ.col(cl || '#ffe2a8'), { mat: 'tamari', kind: 8, uvRect: [0, 0, 1, 1] });
  };
  UZ.bou = function (ctx, a, b, t, cl, o) { ctx.bou(a, b, t, cl, o || { kind: 8 }); };
  UZ.wa = function (ctx, c, r, fw, t, cl, n) {
    n = n || 10; var up = new V3(0, 1, 0), prev = null;
    for (var k = 0; k <= n; k++) {
      var a = k / n * Math.PI * 2, p = new V3(c.x + fw.x * Math.cos(a) * r, c.y + Math.sin(a) * r, c.z + fw.z * Math.cos(a) * r);
      if (prev) ctx.bou(prev, p, t, cl, { kind: 8 });
      prev = p;
    }
  };
  UZ.doroyoke = function (ctx, W, lx, lz, rot, o) {
    if (!o || !o.doroyoke) return;
    var s = o.size || 1, r = 0.33 * s, half = 0.55 * s, c = Math.cos(rot), sn = Math.sin(rot);
    function P(a, h, b) { return W.pt(lx + a * c + b * sn, h, lz - a * sn + b * c); }
    var f = P(1, 0, 0).sub(P(0, 0, 0)); f.y = 0; f.normalize();
    [-half, half].forEach(function (a) {
      var c0 = P(a, r, 0), R = r + 0.045, prev = null;
      for (var k = 0; k <= 6; k++) {
        var t = (0.12 + 0.76 * k / 6) * Math.PI, p = new V3(c0.x + f.x * Math.cos(t) * R, c0.y + Math.sin(t) * R, c0.z + f.z * Math.cos(t) * R);
        if (prev) ctx.bou(prev, p, 0.05, o.doroyoke, { kind: 8 });
        prev = p;
      }
    });
  };
  UZ.jitensha = function (ctx, W, lx, lz, rot, o) {
    o = o || {};
    var s = o.size || 1, r = 0.33 * s, half = 0.55 * s, cl = o.iro || '#9aa3ab';
    var c = Math.cos(rot), sn = Math.sin(rot);
    function P(a, h, b) { return W.pt(lx + a * c + b * sn, h, lz - a * sn + b * c); }
    var fw0 = P(1, 0, 0).sub(P(0, 0, 0)); fw0.y = 0; fw0.normalize();
    var fr = P(half, r, 0), rr = P(-half, r, 0);
    UZ.wa(ctx, fr, r, fw0, 0.035, '#3c4046', 10); UZ.wa(ctx, rr, r, fw0, 0.035, '#3c4046', 10);
    var bb = P(-0.05 * s, r * 0.95, 0), st = P(-0.2 * s, r + 0.42 * s, 0), hd = P(half - 0.12 * s, r + 0.55 * s, 0);
    ctx.bou(rr, bb, 0.035, cl); ctx.bou(bb, fr, 0.035, cl); ctx.bou(bb, st, 0.035, cl); ctx.bou(rr, st, 0.03, cl);
    ctx.bou(fr, hd, 0.035, cl); ctx.bou(bb, P(half - 0.15 * s, r + 0.45 * s, 0), 0.035, cl);
    ctx.bou(P(half - 0.12 * s, r + 0.55 * s, -0.28 * s), P(half - 0.12 * s, r + 0.55 * s, 0.28 * s), 0.03, '#5a5f66');
    var Ws = ctx.waku(st.x, st.y, st.z, rot); Ws.box(0, 0, 0, 0.26 * s, 0.07, 0.15 * s, '#2f3236', { kind: 8 });
    if (o.kago) { var Wk = ctx.waku(fr.x, fr.y + r + 0.12, fr.z, rot); Wk.box(0.1 * s, 0, 0, 0.36 * s, 0.26, 0.32 * s, o.kagoIro || '#c9ccce', { kind: 8 }); }
    if (o.kodomo) { var Wc = ctx.waku(rr.x, rr.y + r + 0.12, rr.z, rot); Wc.box(-0.05, 0, 0, 0.42, 0.18, 0.36, '#4a4f56', { kind: 8 }); Wc.box(-0.22, 0.18, 0, 0.08, 0.42, 0.36, o.kodomoIro || '#e6a8b8', { kind: 8 }); Wc.box(-0.05, 0.18, 0.17, 0.4, 0.22, 0.03, o.kodomoIro || '#e6a8b8', { kind: 8 }); Wc.box(-0.05, 0.18, -0.17, 0.4, 0.22, 0.03, o.kodomoIro || '#e6a8b8', { kind: 8 }); }
    if (o.hojo) { [-1, 1].forEach(function (sd) { var hc = P(-half - 0.02, 0.12, sd * 0.22 * s); UZ.wa(ctx, hc, 0.11, fw0, 0.025, '#e8e6e0', 8); ctx.bou(hc, P(-half, r, 0), 0.02, '#c9ccce'); }); }
  };
  UZ.sentaku = function (W, k, lx, y, lz, cl, rot) {
    var r0 = rot || 0, c = Math.cos(r0), sn = Math.sin(r0), col0 = HZ.col(cl);
    var dark = col0.clone().multiplyScalar(0.84), light = col0.clone().lerp(new THREE.Color('#ffffff'), 0.18);
    function P(dx, yb, w, h, cc, rr, dz, th) { W.box(lx + dx * c, yb, lz - dx * sn + (dz || 0), w, h, th || 0.02, cc || cl, { mat: 'hiru_dake', kind: 8, rot: r0 + (rr || 0) }); }
    function nuno(dx, yb, w, h, n, cc) {
      var cw = w / n;
      for (var i = 0; i < n; i++) {
        var u = (i - (n - 1) / 2), cz = (i % 2 ? 0.045 : -0.02) - Math.abs(u) * 0.012;
        P(dx + u * cw, yb + 0.03 * Math.abs(u) / n, cw + 0.02, h - 0.03 * Math.abs(u) / n, i % 2 ? dark : (cc || cl), (i % 2 ? 0.45 : -0.4) + u * 0.08, cz, 0.016);
      }
      P(dx, yb - 0.01, w * 1.06, 0.06, light, 0.22, 0.035, 0.022);
      P(dx, yb + h - 0.03, w, 0.04, cc || cl, 0, 0, 0.03);
    }
    function pins(dx1, dx2, yt) { P(dx1 * 0.8, yt - 0.06, 0.022, 0.055, '#e8c34a', 0, 0.02, 0.025); P(dx2 * 0.8, yt - 0.06, 0.022, 0.055, '#d9577a', 0, 0.02, 0.025); }
    function hanger(w) { P(0, y - 0.045, w, 0.014, '#aeb2b5', 0, 0, 0.014); P(0, y - 0.02, 0.024, 0.07, '#aeb2b5', 0, 0, 0.014); P(-w / 2 + 0.03, y - 0.07, 0.03, 0.04, '#aeb2b5', 0.5, 0, 0.012); P(w / 2 - 0.03, y - 0.07, 0.03, 0.04, '#aeb2b5', -0.5, 0, 0.012); }
    if (k === 'T' || k === 'shirt') {
      var sl = k === 'T' ? 0.22 : 0.4;
      hanger(0.42);
      nuno(0, y - 0.74, 0.5, 0.68, 4);
      P(-0.19, y - 0.14, 0.14, 0.05, cl, 0.35, 0.01, 0.02); P(0.19, y - 0.14, 0.14, 0.05, cl, -0.35, 0.01, 0.02);
      [-1, 1].forEach(function (sd) {
        P(sd * 0.3, y - 0.14 - sl * 0.55, 0.16, sl * 0.55, cl, sd * 0.5, 0.02, 0.022);
        P(sd * 0.34, y - 0.14 - sl, 0.15, sl * 0.5, dark, sd * 0.8, 0.045, 0.022);
      });
      P(0, y - 0.15, 0.12, 0.035, dark, 0, 0.05, 0.026);
      pins(-0.2, 0.2, y - 0.04);
    }
    else if (k === 'towel') { nuno(0, y - 0.82, 0.34, 0.8, 2); P(0, y - 0.8, 0.34, 0.07, '#f6f3ea', 0.1, 0.05, 0.02); P(0, y - 0.7, 0.34, 0.02, '#c24f5a', 0.1, 0.055, 0.02); pins(-0.12, 0.12, y); }
    else if (k === 'bath') { nuno(0, y - 0.9, 0.62, 0.9, 5); P(0, y - 0.88, 0.62, 0.08, '#f6f3ea', 0.12, 0.06, 0.02); pins(-0.22, 0.22, y); }
    else if (k === 'pants') {
      P(0, y - 0.24, 0.42, 0.06, dark, 0.3, 0.015, 0.03);
      P(0, y - 0.3, 0.4, 0.07, cl, 0, 0, 0.02);
      [-1, 1].forEach(function (sd) {
        P(sd * 0.1, y - 0.55, 0.18, 0.25, cl, sd * 0.35, 0.01 + (sd > 0 ? 0.03 : 0), 0.02);
        P(sd * 0.115, y - 0.85, 0.17, 0.3, dark, sd * 0.7, 0.04 - (sd > 0 ? 0.02 : 0), 0.02);
        P(sd * 0.125, y - 0.87, 0.19, 0.05, light, sd * 0.9, 0.06, 0.022);
      });
      pins(-0.17, 0.17, y - 0.24);
    }
    else if (k === 'shorts') {
      P(0, y - 0.2, 0.36, 0.2, cl, 0.2, 0, 0.02); P(0, y - 0.04, 0.38, 0.04, dark, 0, 0.02, 0.03);
      [-1, 1].forEach(function (sd) { P(sd * 0.095, y - 0.44, 0.16, 0.26, sd > 0 ? dark : cl, sd * 0.6, 0.035, 0.02); });
      pins(-0.15, 0.15, y - 0.04);
    }
    else if (k === 'dress') {
      hanger(0.32);
      P(-0.07, y - 0.14, 0.04, 0.12, cl, 0, 0.01, 0.02); P(0.07, y - 0.14, 0.04, 0.12, cl, 0, 0.01, 0.02);
      P(0, y - 0.38, 0.26, 0.26, cl, 0.2, 0, 0.02);
      P(0, y - 0.52, 0.34, 0.16, dark, -0.4, 0.04, 0.018); P(0, y - 0.66, 0.42, 0.16, cl, 0.5, 0.02, 0.018); P(0.03, y - 0.74, 0.5, 0.1, light, -0.3, 0.06, 0.02);
      P(0, y - 0.38, 0.27, 0.025, '#fff5d6', 0.2, 0.02, 0.022);
      pins(-0.1, 0.1, y - 0.04);
    }
    else if (k === 'apron') { hanger(0.34); nuno(0, y - 0.7, 0.46, 0.52, 3); P(0, y - 0.2, 0.26, 0.2, cl, 0.15, 0.02, 0.02); P(0, y - 0.1, 0.36, 0.035, dark, 0, 0.02, 0.02); pins(-0.15, 0.15, y); }
    else if (k === 'pinch') {
      P(0, y - 0.34, 0.44, 0.02, '#c9ccce', 0, 0, 0.3); P(0, y - 0.34, 0.3, 0.02, '#c9ccce', 1.57, 0, 0.3);
      for (var q = 0; q < 6; q++) {
        var cq = ['#f2f0ea', '#9fb7d0', cl, '#f2f0ea', '#e7c0c8', '#cfe3c0'][q], dxq = -0.19 + q * 0.076, dzq = (q % 2 ? 0.1 : -0.1);
        if (q % 3 === 1) { P(dxq, y - 0.58, 0.08, 0.2, cq, 0.4 * (q % 2 ? 1 : -1), dzq, 0.016); P(dxq + 0.02, y - 0.66, 0.1, 0.07, dark, 0.4, dzq + 0.02, 0.018); }
        else P(dxq, y - 0.5, 0.08, 0.16, cq, 0.3 * (q % 2 ? 1 : -1), dzq, 0.016);
        P(dxq, y - 0.37, 0.025, 0.05, q % 2 ? '#e8c34a' : '#d9577a', 0, dzq, 0.03);
      }
    }
    else { nuno(0, y - 0.55, 0.4, 0.5, 3); pins(-0.14, 0.14, y - 0.05); }
  };
  UZ.disc = function (W, lx, ly, lz, r, t, rx, ry, cl, o) {
    var m = W.mat(lx, ly, lz, 1, 1, 1, ry || 0).multiply(new THREE.Matrix4().makeRotationX(rx || 0)).multiply(new THREE.Matrix4().makeScale(r * 2, t, r * 2));
    W.K.add(T.cyl16, m, HZ.col(cl), o || { kind: 8 });
  };
  UZ.shitsugaiki = function (W, lx, y, lz, rot) {
    var o = { kind: 8, rot: rot || 0 };
    W.box(lx, y, lz, 0.8, 0.56, 0.28, '#e6e6e0', o);
    UZ.disc(W, lx - 0.12, y + 0.28, lz + 0.14, 0.2, 0.012, Math.PI / 2, 0, '#a3a8aa');
    W.box(lx, y - 0.08, lz, 0.6, 0.08, 0.22, '#9a9d9c', o);
  };
  UZ.hachi = function (W, lx, y, lz, R, big) {
    var pc = ['#b8775a', '#e9e5dc', '#8a6a52', '#6f8a8a'][(R() * 4) | 0];
    if (big) { W.box(lx, y, lz, 0.62, 0.22, 0.22, pc, { kind: 8 }); W.geo(T.ball, lx, y + 0.3, lz, 0.66, 0.36, 0.3, HZ.yuragi('#5f8f4c', R(), 0.08), { kind: 7 }); }
    else { W.geo(T.cyl8, lx, y, lz, 0.26, 0.24, 0.26, pc, { kind: 8 }); W.geo(T.ball, lx, y + 0.34, lz, 0.34, 0.32, 0.34, HZ.yuragi('#5a8a48', R(), 0.1), { kind: 7 }); }
    if (R() < 0.45) W.geo(T.ball, lx + 0.08, y + (big ? 0.42 : 0.46), lz + 0.08, 0.12, 0.1, 0.12, ['#f0b8c8', '#f4e08a', '#ffffff', '#e8a0a0'][(R() * 4) | 0], { kind: 8 });
  };
  UZ.mojiTasu('arashi');
  function fy(row, k) { return BU.floorY ? BU.floorY(row, k) : (k <= 0 ? 0 : row['階の高さ'][0] + row['階の高さ'][1] * (k - 1)); }
  function anaList(row, F) {
    var out = [], NS = (HZ.S && HZ.S.naka) || {}, rot = BU.muki(row['向き']), rc = Math.cos(rot), rs = Math.sin(rot);
    Object.keys(NS).forEach(function (id) {
      var N = NS[id]; if (!N._tatemono || N._tatemono.id !== row.id || N['作り'] === 'oheya3d') return;
      var O = N['原点'], uv = { '東': [1, 0], '西': [-1, 0], '南': [0, 1], '北': [0, -1] }, U = uv[O['u の向き']] || [1, 0], V = uv[O['v の向き']] || [0, 1];
      function lxz(u, v) { var dx = O.x + U[0] * u + V[0] * v - row.x, dz = O.z + U[1] * u + V[1] * v - row.z; return [dx * rc - dz * rs, dx * rs + dz * rc]; }
      var mn = 1e9, mx = -1e9, umn = 1e9, umx = -1e9;
      (N['部屋'] || []).forEach(function (r) { r['多角形'].forEach(function (p) { var l = lxz(p[0], p[1]); mn = Math.min(mn, l[0]); mx = Math.max(mx, l[0]); umn = Math.min(umn, p[0]); umx = Math.max(umx, p[0]); }); });
      if (mn > mx) return;
      var m = /地面\s*\+\s*([\d.]+)/.exec(String(O.y)), yy = m ? +m[1] : (+O.y - BU.jimen(row, row.x, row.z)), k = 0;
      for (var q = 0; q < F; q++) if (Math.abs(fy(row, q) - yy) < 0.3) k = q;
      var h = { k: k, a: mn, b: mx, y0: fy(row, k), mB: [], mF: [] };
      (N['戸'] || []).concat(N['窓'] || []).forEach(function (d) {
        var P = d['壁']; if (!P || P[0][0] !== P[1][0]) return;
        var side = Math.abs(P[0][0] - umn) < 0.01 ? 'mB' : Math.abs(P[0][0] - umx) < 0.01 ? 'mF' : null; if (!side) return;
        var la = lxz(P[0][0], P[0][1])[0], lb = lxz(P[1][0], P[1][1])[0];
        h[side].push({ a: Math.min(la, lb), b: Math.max(la, lb), y0: d['下'] != null ? d['下'] : 0, y1: d['上'] != null ? d['上'] : (d['高さ'] || 2.0), koushi: !!d['面格子'] });
      });
      out.push(h);
    });
    return out;
  }
  function anaAt(ANA, fl, lx) { for (var i = 0; i < ANA.length; i++) if (ANA[i].k === fl && lx > ANA[i].a && lx < ANA[i].b) return ANA[i]; return null; }
  var CURTAIN = ['#e8dcc4', '#f1ede4', '#c9d8cf', '#dcc6bb', '#bfcadb', '#e8d6a8', '#d8d0e0', '#e6e0d2'];
  var GLASS = ['#7d9bb7', '#8aa6bf', '#93acc2', '#7590ad', '#a2b6c8'];
  var SENTAKU = ['#f4f2ec', '#eceef0', '#2c3e6b', '#7a8fa8', '#d9c7a8', '#c9d9e3', '#efe0a4', '#e3bcbc', '#a7bba2', '#59606b', '#f2f0ea'];
  function kurashi(row, fl, i, isA) {
    var R = UZ.rand(UZ.seed(row.id + ':' + fl + ':' + i));
    var K = BU.kimari(row, 'シーサイドひかり坂', { '洗濯物の割合': 0.36, '空き部屋の割合': 0.05, '明かりの割合': 0.36 });
    function tameru() { for (var q = 0; q < 12; q++) { var t = 0.02 + R() * 0.25, f = t * 13.7 - Math.floor(t * 13.7); if (f < 0.55) return t; } return 0.1; }
    var aki = !isA && R() < K['空き部屋の割合'];
    var lit = isA || (!aki && R() < K['明かりの割合']);
    var u = {
      R: R, aki: aki, isA: isA,
      tane: lit ? tameru() : 0.4 + R() * 0.6,
      tane2: (lit && R() < 0.55) ? tameru() : 0.4 + R() * 0.6,
      taneW: (R() < 0.35) ? 0.02 + R() * 0.25 : 0.4 + R() * 0.6,
      curtain: CURTAIN[(R() * CURTAIN.length) | 0], curtain2: CURTAIN[(R() * CURTAIN.length) | 0],
      akeru: 0.12 + R() * 0.3, glass: GLASS[(R() * GLASS.length) | 0],
      sentaku: !aki && (isA || R() < K['洗濯物の割合']),
      futon: !aki && !isA && R() < 0.07,
      shitsugai: aki ? 0 : (R() < 0.35 ? 2 : 1),
      hachi: aki ? 0 : (R() < 0.45 ? 1 + ((R() * 3) | 0) : 0),
      bs: !aki && R() < 0.3, sudare: !aki && !isA && R() < 0.12, monooki: !aki && R() < 0.22,
      kasa: R() < 0.3
    };
    if (isA) { u.curtain = '#a9cfe0'; u.curtain2 = '#efe6d2'; u.akeru = 0.22; u.hachi = 0; u.bs = false; u.monooki = false; u.shitsugai = 1; }
    return u;
  }
  function mansion(ctx, row, lv) {
    var L = row['長さ'], D = row['奥行き'], F = row['階'], cw = row['外廊下'] || 1.3, bw = row['ベランダ'] || 1.5, y = BU.jimen(row, row.x, row.z);
    var W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), kabe = row['壁'] || '#f2efe6', acc = row['線の色'] || '#3fa7a3', tile = row['タイル'] || '#c8b39a';
    var zb = -D / 2 + cw, zf = D / 2 - bw, bd = zf - zb, Htop = fy(row, F), tileTop = fy(row, Math.min(2, F)), A = row['嵐の家'];
    var n = row['戸の数'] || 6, uw = L / n, sc = uw / 6.3, detail = lv === 'A';
    var nakaArashi = HZ.S && HZ.S.naka && HZ.S.naka.arashi_ie && (HZ.S.naka.arashi_ie['部品ファイル'] || []).length > 0;
    function menF(lx, z, yb, w, h, cl, o) { W.men('f', z, lx, yb, w, h, cl, o); }
    function menB(lx, z, yb, w, h, cl, o) { W.men('b', -z, -lx, yb, w, h, cl, o); }
    UZ.mats();
    W.box(0, -0.5, 0, L + 0.8, 0.5, D + 0.8, '#c4beb2', { kind: 1, moyou: 'コンクリート' });
    var ANA = anaList(row, F);
    function honbai(ya, yb, xa, xb) {
      if (yb - ya < 0.01 || xb - xa < 0.01) return;
      var xm = (xa + xb) / 2, w = xb - xa;
      if (ya < tileTop) W.box(xm, ya, (zb + zf) / 2, w, Math.min(yb, tileTop) - ya, bd, tile, { moyou: 'タイル' });
      if (yb > tileTop) W.box(xm, Math.max(ya, tileTop), (zb + zf) / 2, w, yb - Math.max(ya, tileTop), bd, kabe, { moyou: 'モルタル' });
    }
    if (!ANA.length) honbai(0, Htop, -L / 2, L / 2);
    else {
      var yPrev = 0;
      ANA.sort(function (p, q) { return p.k - q.k; }).forEach(function (h) {
        var hy0 = fy(row, h.k) - 0.2, hy1 = fy(row, h.k + 1);
        honbai(yPrev, hy0, -L / 2, L / 2);
        honbai(hy0, hy1, -L / 2, h.a); honbai(hy0, hy1, h.b, L / 2);
        sotoKabe(h, hy0, hy1);
        yPrev = hy1;
      });
      honbai(yPrev, Htop, -L / 2, L / 2);
    }
    [[-1, -D / 2, D / 2], [1, zb, D / 2]].forEach(function (g) {
      var gx = g[0] * (L / 2 + 0.1), z0 = g[1], z1 = g[2];
      W.box(gx, 0, (z0 + z1) / 2, 0.2, tileTop, z1 - z0, tile, { moyou: 'タイル' });
      W.box(gx, tileTop, (z0 + z1) / 2, 0.2, Htop + 1.1 - tileTop, z1 - z0, kabe, { moyou: 'モルタル' });
      W.box(gx, Htop + 1.1, (z0 + z1) / 2, 0.28, 0.08, z1 - z0 + 0.04, '#cfccc4', { kind: 4 });
    });
    [[-1, 'l'], [1, 'r']].forEach(function (g) {
      var face = g[1], d = L / 2 + 0.21;
      W.men(face, d, g[0] < 0 ? D / 2 - 1.2 : -(D / 2 - 1.2), 0, 0.7, Htop + 1.1, acc, { kind: 4 });
      if (g[0] < 0) {
        for (var f2 = 1; f2 < F; f2++) {
          var u0 = kurashi(row, f2, 0, false), yb = fy(row, f2) + 0.85;
          [[-2.6, u0.taneW], [1.6, u0.tane2]].forEach(function (p) {
            W.men('l', d + 0.005, p[0], yb, 0.9, 1.1, u0.glass, { kind: 9, kumi: 1, tane: p[1] });
            if (detail) { W.men('l', d + 0.012, p[0] - 0.3, yb, 0.3, 1.08, u0.curtain2, { kind: 9, kumi: 1, tane: p[1] }); W.box(-L / 2 - 0.26, yb - 0.06, p[0], 0.12, 0.06, 1.0, '#c9cdd0', { kind: 4 }); }
          });
        }
      }
    });
    if (row['名前']) ctx.moji(row['名前'], Math.min(bd * 0.72, 7.6), W.mat(-L / 2 - 0.22, Htop + 0.55, 0.6, 1, 1, 1, -Math.PI / 2), { kumi: 5 });
    W.box(0, Htop, 0, L + 0.2, 0.25, D, '#d8d5cd', { kind: 5 });
    W.box(0, Htop, D / 2 - 0.08, L + 0.2, 1.1, 0.16, kabe, { kind: 4, moyou: 'モルタル' });
    W.box(0, Htop, -D / 2 + 0.08, L + 0.2, 1.1, 0.16, kabe, { kind: 4, moyou: 'モルタル' });
    W.box(0, Htop + 1.1, D / 2 - 0.08, L + 0.28, 0.07, 0.24, '#cfccc4', { kind: 4 });
    W.box(0, Htop + 1.1, -D / 2 + 0.08, L + 0.28, 0.07, 0.24, '#cfccc4', { kind: 4 });
    var tx = L / 2 - 5.5, tz = -0.5;
    W.box(tx, Htop + 0.25, tz, 3.0, 0.9, 2.4, '#9ea3a6', { kind: 8 });
    W.box(tx, Htop + 1.15, tz, 2.8, 1.9, 2.2, '#dfe3e2', { kind: 8 });
    if (detail) { for (var q = -1; q <= 1; q++) W.box(tx + q * 0.93, Htop + 1.15, tz + 1.11, 0.04, 1.9, 0.02, '#b9bec0', { kind: 8 }); W.box(tx, Htop + 1.15 + 0.95, tz + 1.11, 2.8, 0.04, 0.02, '#b9bec0', { kind: 8 }); }
    [[-L / 2 + 6, -2.5], [-2, -3.2]].forEach(function (p, k) {
      var b = W.pt(p[0], Htop + 0.25, p[1]), t = W.pt(p[0], Htop + 4.2 + k * 0.6, p[1]);
      ctx.bou(b, t, 0.05, '#8d9295');
      for (var e = 0; e < 3; e++) { var hy = Htop + 2.8 + k * 0.6 + e * 0.45, a = W.pt(p[0] - 0.6, hy, p[1]), c = W.pt(p[0] + 0.6, hy, p[1]); ctx.bou(a, c, 0.025, '#8d9295'); }
    });
    ctx.bou(W.pt(-L / 2 + 0.6, Htop + 1.1, D / 2 - 0.3), W.pt(-L / 2 + 0.6, Htop + 3.2, D / 2 - 0.3), 0.03, '#8d9295');
    if (detail) {
      var R0 = UZ.rand(UZ.seed(row.id + 'ue'));
      for (var hx = -L / 2 + 0.6; hx < L / 2 - 0.4; hx += 1.15) W.geo(T.ball, hx + R0() * 0.2, 0.05, D / 2 + 0.45, 1.3, 0.75 + R0() * 0.15, 0.62, HZ.yuragi('#4f7f45', R0(), 0.06), { kind: 7 });
      W.box(0, 0, -D / 2 - 0.85, L, 0.18, 1.5, '#b9b3a6', { kind: 1 });
      for (var ax = -L / 2 + 0.5; ax < L / 2 - 0.3; ax += 0.95) {
        var big = 0.8 + R0() * 0.25;
        W.geo(T.ball, ax, 0.12, -D / 2 - 0.85, big * 1.15, 0.7 + R0() * 0.2, 1.1, HZ.yuragi('#4c7a43', R0(), 0.07), { kind: 7 });
        if (R0() < 0.7) for (var fl0 = 0; fl0 < 3; fl0++) W.geo(T.ball, ax + (R0() - 0.5) * 0.7, 0.55 + R0() * 0.2, -D / 2 - 0.85 - 0.35 - R0() * 0.2, 0.22, 0.14, 0.18, ['#ef9fbd', '#f3b6cc', '#e98aab'][fl0], { kind: 8 });
      }
    }
    for (var fl = 0; fl < F; fl++) {
      var y0 = fy(row, fl), y1 = fl + 1 < F ? fy(row, fl + 1) : Htop, low = fl < 2;
      if (fl > 0) W.box(0, y0 - 0.17, zf + bw / 2, L, 0.2, bw, '#e7e4dc', { kind: 4, moyou: 'コンクリート' });
      else W.box(0, -0.02, zf + bw / 2, L, 0.12, bw, '#d7d3ca', { kind: 4 });
      W.box(0, y1 - 0.21, zf + bw / 2, L, 0.04, bw, '#ece9e2', { kind: 4 });
      if (fl > 0) {
        W.box(0, y0 + 0.03, D / 2 - 0.08, L, 0.25, 0.16, low ? tile : kabe, { kind: 4, moyou: low ? 'タイル' : null });
        W.box(0, y0 + 1.03, D / 2 - 0.08, L, 0.06, 0.07, acc, { kind: 4 });
        W.box(0, y0 + 0.28, D / 2 - 0.08, L, 0.04, 0.05, '#cdd3d3', { kind: 4 });
        var stp = detail ? 0.11 : 0.22;
        for (var bx = -L / 2 + 0.06; bx <= L / 2; bx += stp) W.men('f', D / 2 - 0.08, bx, y0 + 0.28, 0.03, 0.72, '#dde2e1', { kind: 4, mat: 'kabe2' });
      }
      if (fl > 0) W.box(0, y0 - 0.17, -D / 2 + cw / 2, L, 0.2, cw, '#e2dfd7', { kind: 4 });
      else W.box(0, -0.02, -D / 2 + cw / 2, L, 0.12, cw, '#cfcbc2', { kind: 4 });
      W.box(0, y1 - 0.21, -D / 2 + cw / 2, L, 0.04, cw, '#ece9e2', { kind: 4 });
      W.box(0, y0 + 0.03, -D / 2 + 0.08, L, 1.07, 0.16, low ? tile : kabe, { kind: 4, moyou: low ? 'タイル' : 'モルタル' });
      W.box(0, y0 + 1.1, -D / 2 + 0.08, L, 0.06, 0.12, '#c6cbce', { kind: 4 });
      if (detail) W.box(0, y0 + 0.03, -D / 2 + 0.17, L, 0.04, 0.02, '#a9a59c', { kind: 4 });
      for (var i = 0; i < n; i++) {
        var isA = !!(A && fl === A['階'] - 1 && i === A['部屋'] - 1), U = kurashi(row, fl, i, isA), R = U.R;
        heya1F = (fl === 0);
        var ana = anaAt(ANA, fl, -L / 2 + (i + 0.5) * uw);
        var xN = -L / 2 + (i + 1) * uw;
        var vx = function (v) { return xN - v * sc; };
        var k1 = isA ? 2 : 1;
        if (isA) {
          ctx.glow(W.pt(vx(4.5), y0 + 1.1, zf + 0.35), 2.6, '#ffc878', 2); ctx.glow(W.pt(vx(4.0), y0 + 0.7, zf + 0.6), 1.8, '#ffc070', 2); ctx.glow(W.pt(vx(1.35), y0 + 1.0, zf + 0.35), 1.5, '#ffcf88', 2);
          var spA = W.pt(vx(4.0), y0 + 1.2, zf + 0.9); UZ.tamari(ctx, spA.x, spA.y, spA.z, 3.2, '#ffc27a', true, 1.4);
          var sp = W.pt(vx(4.2), y1 - 0.22, zf + 0.35); UZ.tamari(ctx, sp.x, sp.y, sp.z, 1.6, '#ffc27a', true);
          var sp2 = W.pt(vx(4.2), y0 + 0.02, zf + 0.6); UZ.tamari(ctx, sp2.x, sp2.y, sp2.z, 1.4, '#ffbe70');
        }
        if (!ana) {
          madoF(vx(1.35), y0 + 0.05, 1.9 * sc, 1.92, U, k1, isA ? 0.05 : U.tane2, U.curtain2);
          madoF(vx(4.5), y0 + 0.02, 3.0 * sc, 2.0, U, k1, isA ? 0.05 : U.tane, U.curtain);
        }
        if (i > 0) {
          W.box(-L / 2 + i * uw, y0 + 0.08, zf + bw / 2 - 0.02, 0.05, 1.78, bw - 0.14, '#ebe8e0', { kind: 4 });
          if (detail) W.box(-L / 2 + i * uw + 0.03, y0 + 1.0, zf + bw / 2 - 0.05, 0.005, 0.12, 0.3, '#d9a54a', { kind: 8 });
        }
        if (fl > 0 && (i + fl) % 2 === 0) W.box(vx(0.9), y0 - 0.19, zf + bw / 2, 0.62, 0.02, 0.62, '#b4b9ba', { kind: 4 });
        if (fl === 0 && i % 2 === 1) W.geo(T.cyl8, xN - 0.12, 0, D / 2 + 0.06, 0.1, Htop + 1.0, 0.1, '#d9d9d2', { kind: 8 });
        if (U.shitsugai) UZ.shitsugaiki(W, vx(U.isA ? 5.7 : 2.6), y0 + 0.1, zf + 0.45, 0);
        if (detail) beranda(U, fl, i, xN, y0, y1);
        var zw = zb - 0.02;
        if (!ana) menB(vx(3.275), zw, y0, 0.85, 2.0, '#5d4a3c', { kind: 4 });
        menB(vx(2.3), zw - (ana ? 0.06 : 0), y0 + 0.1, 0.6, 1.85, '#c9cbc7', { kind: 4 });
        if (!ana) {
          madoB(vx(5.05), y0 + 0.85, 1.7 * sc, 1.1, U.taneW, isA ? '#a9cfe0' : U.curtain);
          madoB(vx(1.25), y0 + 0.85, 1.4 * sc, 1.1, (U.taneW + 0.37) % 1, U.curtain2);
        }
        var lxL = vx(3.95), ly = y1 - 0.22, lzL = -D / 2 + cw * 0.55;
        W.box(lxL, ly - 0.07, lzL, 0.32, 0.08, 0.16, '#fff3d6', { kind: 9, kumi: 6, tane: 0 });
        W.geo(T.plane, lxL, y1 - 0.215, lzL, 1.5, 1, cw - 0.3, '#d8c8a2', { kind: 9, kumi: 6, tane: 0, rx: Math.PI / 2 });
        ctx.glow(W.pt(lxL, ly - 0.15, lzL), 0.7, '#ffe8b8', 6);
        if (detail) {
          if (ana) zw -= 0.06;
          W.box(vx(2.3), y0 + 1.05, zw - 0.12, 0.42, 0.55, 0.2, '#efefea', { kind: 8 });
          W.box(vx(2.75), y0 + 1.25, zw - 0.02, 0.18, 0.08, 0.03, '#e8e2d2', { kind: 8 });
          if (!ana) W.box(vx(3.275), y0 + 2.0, zw - 0.03, 1.0, 0.06, 0.06, '#8f8a82', { kind: 4 });
          if (isA) {
            ctx.moji('moji:arashi_hyousatsu', 0.22, W.mat(vx(2.75), y0 + 1.29, zw - 0.04, 1, 1, 1, Math.PI), { kumi: 0 });
            UZ.hachi(W, vx(3.9), y0 + 0.03, zw - 0.25, R, false);
            ctx.bou(W.pt(vx(2.75) + 0.1, y0 + 0.05, zw - 0.15), W.pt(vx(2.75) + 0.16, y0 + 0.8, zw - 0.14), 0.05, '#f2c84b');
          } else if (U.kasa) ctx.bou(W.pt(vx(2.8), y0 + 0.05, zw - 0.14), W.pt(vx(2.85), y0 + 0.8, zw - 0.13), 0.045, ['#3c4a6a', '#7a8a96', '#b9524a', '#f1efe8'][(R() * 4) | 0]);
        }
      }
    }
    [-L / 2 + 0.4, 0, L / 2 - 0.4].forEach(function (gx) { W.geo(T.cyl8, gx, 0, -D / 2 - 0.05, 0.1, Htop + 1.0, 0.1, '#d6d5ce', { kind: 8 }); });
    function sotoKabe(h, hy0, hy1) {
      var t = 0.05;
      [['b', zb + t / 2, h.mB], ['f', zf - t / 2, h.mF]].forEach(function (sd) {
        var face = sd[0], zc = sd[1], ops = sd[2].slice().sort(function (p, q) { return p.a - q.a; }), x = h.a, cl = kabe;
        function hako(xa, xb, ya, yb) { if (xb - xa > 0.005 && yb - ya > 0.005) W.box((xa + xb) / 2, ya, zc, xb - xa, yb - ya, t, cl, { moyou: 'モルタル' }); }
        ops.forEach(function (o) {
          hako(x, o.a, hy0, hy1);
          hako(o.a, o.b, hy0, h.y0 + o.y0); hako(o.a, o.b, h.y0 + o.y1, hy1);
          x = o.b;
          var zz = face === 'f' ? zf + 0.02 : zb - 0.02, ym = h.y0 + o.y0, yt = h.y0 + o.y1, w = o.b - o.a, xm = (o.a + o.b) / 2;
          W.box(xm, yt, zz, w + 0.08, 0.06, 0.06, '#c4c9cb', { kind: 4 });
          if (o.y0 > 0.05) W.box(xm, ym - 0.05, zz + (face === 'f' ? 0.02 : -0.02), w + 0.12, 0.05, 0.1, '#bfc3c4', { kind: 4 });
          W.box(o.a - 0.025, ym, zz, 0.05, o.y1 - o.y0, 0.06, '#c4c9cb', { kind: 4 }); W.box(o.b + 0.025, ym, zz, 0.05, o.y1 - o.y0, 0.06, '#c4c9cb', { kind: 4 });
          var syo = face === 'f' && o.b - o.a < 2.2, mm = new THREE.Matrix4().multiplyMatrices(W.F, new THREE.Matrix4().compose(new V3(xm, ym + (o.y1 - o.y0) / 2, face === 'f' ? zf + 0.015 : zb - 0.015), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), face === 'f' ? 0 : Math.PI), new V3(w, o.y1 - o.y0, 1)));
          UZ.mats(); ctx.K.add(T.plane, mm, HZ.col(face === 'f' ? '#ffffff' : '#fff4e6'), { mat: 'akari', kind: 9, uvRect: syo ? [0.5, 0, 0.5, 1] : [0, 0, 0.5, 1] });
          var mh = new THREE.Matrix4().multiplyMatrices(W.F, new THREE.Matrix4().compose(new V3(xm, ym + (o.y1 - o.y0) * 0.55, face === 'f' ? zf + 0.3 : zb - 0.3), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), face === 'f' ? 0 : Math.PI), new V3(w * 1.9 + 0.8, (o.y1 - o.y0) * 1.7, 1)));
          ctx.K.add(T.plane, mh, HZ.col('#ffcf8a'), { mat: 'tamari', kind: 8, uvRect: [0, 0, 1, 1] });
          if (o.koushi && detail) {
            for (var b = 0; b < 6; b++) menB(o.a + 0.08 + b * (w - 0.16) / 5, zb - 0.09, ym - 0.05, 0.03, o.y1 - o.y0 + 0.1, '#b9bec0', { kind: 4 });
            menB(xm, zb - 0.09, ym + (o.y1 - o.y0) * 0.5, w, 0.03, '#b9bec0', { kind: 4 });
          }
        });
        hako(x, h.b, hy0, hy1);
      });
    }
    var heya1F = false;
    function madoF(lx, yb, w, h, U, kumi, tane, curtain) {
      var z = zf + 0.02, o = { kind: 9, kumi: kumi, tane: tane }; if (heya1F) o.heya = false;
      menF(lx, z, yb, w, h, U.aki ? '#6f8aa3' : U.glass, o);
      if (detail && !U.aki) {
        var cwid = w * (0.5 - U.akeru);
        menF(lx - w / 2 + cwid / 2, z + 0.01, yb + 0.02, cwid, h - 0.06, curtain, o);
        menF(lx + w / 2 - cwid * 0.4, z + 0.01, yb + 0.02, cwid * 0.8, h - 0.06, curtain, o);
        menF(lx + w * 0.08, z + 0.012, yb + h * 0.35, w * 0.07, h * 0.6, '#c8d9e6', o);
      }
      W.box(lx, yb + h, z + 0.02, w + 0.1, 0.07, 0.06, '#c4c9cb', { kind: 4 });
      W.box(lx, yb - 0.04, z + 0.02, w + 0.1, 0.05, 0.06, '#c4c9cb', { kind: 4 });
      W.box(lx, yb, z + 0.025, 0.05, h, 0.05, '#c4c9cb', { kind: 4 });
      if (detail) { W.box(lx - w / 2 - 0.02, yb, z + 0.02, 0.05, h, 0.06, '#c4c9cb', { kind: 4 }); W.box(lx + w / 2 + 0.02, yb, z + 0.02, 0.05, h, 0.06, '#c4c9cb', { kind: 4 }); }
    }
    function madoB(lx, yb, w, h, tane, curtain) {
      var z = zb - 0.02, o = { kind: 9, kumi: 1, tane: tane }; if (heya1F) o.heya = false;
      menB(lx, z, yb, w, h, '#8ea3b4', o);
      if (detail) {
        menB(lx + w * 0.28, z - 0.005, yb + 0.02, w * 0.36, h - 0.04, curtain, o);
        for (var b = 0; b < 6; b++) menB(lx - w / 2 + 0.08 + b * (w - 0.16) / 5, z - 0.07, yb - 0.05, 0.03, h + 0.1, '#b9bec0', { kind: 4 });
        menB(lx, z - 0.07, yb + h * 0.5, w, 0.03, '#b9bec0', { kind: 4 });
      }
      W.box(lx, yb - 0.06, z - 0.03, w + 0.1, 0.05, 0.08, '#bfc3c4', { kind: 4 });
    }
    function futon(Wf, fx, y0, cl) {
      var o = { kind: 8, mat: 'hiru_dake' }, c2 = HZ.col(cl).clone().multiplyScalar(0.92);
      Wf.box(fx, y0 + 0.42, D / 2 + 0.03, 1.0, 0.72, 0.08, cl, o);
      Wf.box(fx, y0 + 1.08, D / 2 - 0.08, 1.02, 0.12, 0.3, cl, o);
      Wf.box(fx, y0 + 0.75, D / 2 - 0.2, 0.98, 0.38, 0.07, c2, o);
      Wf.box(fx, y0 + 0.4, D / 2 + 0.075, 0.9, 0.04, 0.01, c2, o);
    }
    function beranda(U, fl, i, xN, y0, y1) {
      var R = U.R, zm = zf + bw * 0.5, zr = D / 2 - 0.3;
      var nakaSkip = U.isA && nakaArashi;
      if (U.aki) return;
      if (U.isA) {
        var yc = y1 - 0.18;
        W.box(xN - uw / 2, yc - 0.004, zm, uw, 0.006, bw, '#f3e7cf', { kind: 4, moyou: 'モルタル' });
        for (var sj = 1; sj < 4; sj++) W.box(xN - uw * sj / 4, yc, zm, 0.035, 0.012, bw - 0.1, '#a7a398', { kind: 4 });
        W.box(xN - 0.2, yc, zf + 0.12, uw - 0.2, 0.05, 0.06, '#b8b4a8', { kind: 4 });
        UZ.disc(W, xN - uw * 0.62, yc - 0.02, zm, 0.2, 0.04, 0, 0, '#f1ede0');
        UZ.disc(W, xN - uw * 0.62, yc - 0.045, zm, 0.14, 0.02, 0, 0, '#fff7dc');
        ctx.bou(W.pt(xN - 0.35, yc - 0.03, D / 2 - 0.2), W.pt(xN - uw + 0.4, yc - 0.03, D / 2 - 0.2), 0.03, '#d0cdc4');
        W.box(xN - 0.3 - (uw - 0.6), yc - 0.03, zf + 0.32, uw - 0.6, 0.03, 0.05, '#ede9dc', { kind: 4 });
        UZ.disc(W, xN - uw * 0.3, yc - 0.035, zm + 0.25, 0.065, 0.03, 0, 0, '#f4f4ee');
        UZ.disc(W, xN - uw * 0.3, yc - 0.055, zm + 0.25, 0.012, 0.01, 0, 0, '#d9453d');
        W.box(xN - uw * 0.85, yc - 0.03, zm + 0.35, 0.34, 0.025, 0.22, '#dcd8cc', { kind: 4 });
        for (var gl = 0; gl < 4; gl++) W.box(xN - uw * 0.85 + 0.03, yc - 0.045, zm + 0.27 + gl * 0.045, 0.28, 0.012, 0.012, '#a8a499', { kind: 4 });
        [xN - 0.3, xN - 3.6].forEach(function (hx) { W.box(hx - 0.04, yc - 0.03, zm - 0.04, 0.08, 0.02, 0.08, '#9aa0a3', { kind: 4 }); });
        W.box(xN - uw / 2, yc - 0.01, zf + 0.06, uw, 0.008, 0.012, '#8c887c', { kind: 4 });
        for (var fx2 = 0.3; fx2 < uw; fx2 += 0.6) W.box(xN - fx2, y0 + 0.032, zf + 0.04, 0.008, 0.005, bw - 0.1, '#9a9ea4', { kind: 4 });
        for (var fz2 = 0.35; fz2 < bw - 0.1; fz2 += 0.5) W.box(xN - uw + 0.05, y0 + 0.032, zf + fz2, uw - 0.1, 0.005, 0.008, '#9a9ea4', { kind: 4 });
        UZ.disc(W, xN - uw * 0.55, y0 + 0.034, zf + 0.22, 0.09, 0.008, 0, 0, '#4e5258');
        for (var dr = 0; dr < 4; dr++) W.box(xN - uw * 0.55 - 0.06 + dr * 0.04, y0 + 0.04, zf + 0.15, 0.012, 0.006, 0.14, '#9aa0a5', { kind: 4 });
        W.box(xN - uw / 2, y0 + 0.032, D / 2 - 0.2, uw - 0.1, 0.007, 0.06, '#757980', { kind: 4 });
      }
      if (U.sentaku || U.isA) {
        var ys = y0 + 1.9, x0 = xN - 0.5, x1 = U.isA ? xN - 3.8 : xN - uw + 0.5;
        ctx.bou(W.pt(x0, ys, zm), W.pt(x1, ys, zm), 0.035, '#c9ccce');
        [x0 - 0.2, x1 + 0.2].forEach(function (hx) { ctx.bou(W.pt(hx, ys - 0.02, zm), W.pt(hx, y1 - 0.17, zm), 0.02, '#b8bcbe'); });
        if (U.sentaku) {
          var list;
          if (U.isA) {
            list = [['towel', '#5fb0d8'], ['T', '#f4f3ee'], ['dress', '#f2a9c4']];
          } else {
            list = []; var nn = 3 + ((R() * 5) | 0);
            for (var q = 0; q < nn; q++) list.push([['T', 'towel', 'shirt', 'pants', 'bath', 'pinch', 'towel'][(R() * 7) | 0], SENTAKU[(R() * SENTAKU.length) | 0]]);
          }
          var span = Math.abs(x1 - x0) - 0.3, step = span / list.length;
          list.forEach(function (it, q) { UZ.sentaku(W, it[0], x0 - 0.3 - step * (q + 0.5) + (U.isA ? [0, -0.6, 0][q] : 0), ys, zm + (U.isA ? [0.5, 0.42, -0.1][q] : 0) + (R() - 0.5) * 0.06, it[1], U.isA ? (q % 2 ? -1 : 1) * (0.4 + R() * 0.3) : (R() - 0.5) * 0.25); });
          if (U.isA) {
            var hx2 = x0 - 0.3 - step * 4.5; if (false) W.geo(T.ball, hx2, ys - 0.62, zm + 0.12, 0.26, 0.16, 0.26, '#f6d04d', { kind: 8, mat: 'hiru_dake' });
          }
        }
      }
      if (nakaSkip) return;
      if (U.futon) futon(W, xN - uw * 0.45, y0, ['#f2efe8', '#e8d6e0', '#d8e6f0', '#f0e2c8'][(R() * 4) | 0]);
      if (U.shitsugai > 1) UZ.shitsugaiki(W, xN - 1.0, y0 + 0.1, zf + 0.45, 0);
      for (var h = 0; h < U.hachi; h++) UZ.hachi(W, xN - 0.6 - h * 0.7 - R() * 0.3, y0 + 0.02, zr - 0.1, R, h === 0 && R() < 0.5);
      if (U.monooki) W.box(xN - uw + 0.55, y0 + 0.02, zf + 0.42, 0.8, 0.95, 0.55, ['#e2ddd0', '#cfd5d2', '#d9cdb8'][(R() * 3) | 0], { kind: 8 });
      if (U.bs) {
        var bp = W.pt(xN - uw + 0.45, y0 + 1.12, D / 2 - 0.02);
        var Wb = ctx.waku(bp.x, bp.y, bp.z, BU.muki(row['向き']) + 0.9);
        Wb.box(0, -0.05, 0, 0.04, 0.3, 0.04, '#9a9fa2', { kind: 8 });
        UZ.disc(Wb, 0, 0.3, 0.06, 0.23, 0.03, 0.9, 0, '#e9ebea');
      }
      if (U.sudare) {
        var sx = xN - 1.35 * sc; W.box(sx, y1 - 1.45, zf + 0.25, 1.7, 1.2, 0.02, '#c2a679', { kind: 8 }); W.box(sx, y1 - 0.3, zf + 0.25, 1.75, 0.08, 0.06, '#a08660', { kind: 8 });
        for (var sl = 0; sl < 7; sl++) W.box(sx, y1 - 1.4 + sl * 0.16, zf + 0.262, 1.7, 0.012, 0.004, '#9c8259', { kind: 8 });
        [-0.55, 0.55].forEach(function (tx) { W.box(sx + tx, y1 - 1.45, zf + 0.265, 0.015, 1.2, 0.004, '#8a7150', { kind: 8 }); });
      }
      if (U.isA) {
        UZ.hachi(W, xN - 0.7, y0 + 0.02, zr - 0.08, R, true);
        UZ.hachi(W, xN - 1.5, y0 + 0.02, zr - 0.08, R, true);
        W.box(xN - uw + 0.6, y0 + 0.02, zf + 0.4, 0.75, 0.9, 0.5, '#d6d8d2', { kind: 8 });
        W.box(xN - uw + 1.5, y0 + 0.02, zf + 0.6, 0.4, 0.25, 0.3, '#f0b8c6', { kind: 8 });
        var kx = xN - uw + 0.3, kp = W.pt(kx, y0 + 1.1, D / 2 + 0.02), kt = W.pt(kx, y0 + 1.85, D / 2 + 0.02);
        ctx.bou(kp, kt, 0.02, '#d9d3c6');
        var Wk = ctx.waku(kt.x, kt.y, kt.z, BU.muki(row['向き']));
        Wk.box(0.16, -0.14, 0.03, 0.24, 0.08, 0.02, '#4a73b8', { kind: 8, mat: 'hiru_dake' });
        Wk.box(0.15, -0.26, 0.03, 0.22, 0.075, 0.02, '#d9534f', { kind: 8, mat: 'hiru_dake' });
      }
    }
  }
  BU.touroku('シーサイドひかり坂', {
    setsumei: '嵐のマンション(6階・東ベランダ・西外廊下)。部屋ごとの暮らし・夜の窓・外廊下の灯り。"部品の決まり"→"シーサイドひかり坂": 洗濯物の割合・空き部屋の割合・明かりの割合',
    A: function (ctx, row) { mansion(ctx, row, 'A'); },
    B: function (ctx, row) { mansion(ctx, row, 'B'); },
    C: function (ctx, row) {
      var L = row['長さ'], D = row['奥行き'], F = row['階'], y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), H = fy(row, F);
      W.box(0, 0, 0, L, H + 1.1, D, row['壁'] || '#f2efe6');
      for (var fl = 0; fl < F; fl++) W.men('f', D / 2 + 0.02, 0, fy(row, fl) + 0.3, L * 0.9, 1.6, '#8ea6bc', { kind: 9, kumi: 1, tane: 0.3 + fl * 0.11 });
    },
    atari: function (row, AT) { BU.defs['マンション'].atari(row, AT); }
  });
  function touSun(row) {
    var G = BU.jimen(row, row.x, row.z), D = row['奥行き'], L = row['長さ'], x0 = row.x - D / 2, z0 = row.z - L / 2;
    var fh = row['階の高さ'] || [3.2, 2.9], nf = row['階'] || 6;
    var Y = []; for (var k = 0; k < nf; k++) Y.push(k === 0 ? 0.3 : fh[0] + fh[1] * (k - 1));
    return { G: G, x0: x0, x1: x0 + D, z0: z0, z1: z0 + L, Y: Y, nf: nf, H: row['高さ'],
      ev: [x0 + 5.2, x0 + 7.2, z0 + 1, z0 + 3], st: x0 + 8.5, se: x0 + 10.6, ld: x0 + 10.6,
      fa: [z0 + 0.2, z0 + 1.5], fb: [z0 + 1.6, z0 + 2.9], door: [z0 + 1.1, z0 + 3.4], rouka: x0 + 1.3 };
  }
  function tou(ctx, row, lv) {
    var Z = touSun(row), G = Z.G, W = ctx.waku(0, G, 0, 0), H = Z.H, detail = lv === 'A';
    var kabe = row['壁'] || '#efece4', tile = row['タイル'] || '#c8b39a', acc = row['線の色'] || '#3fa7a3', x0 = Z.x0, x1 = Z.x1, z0 = Z.z0, z1 = Z.z1;
    function bx(xa, xb, ya, yb, za, zb, cl, o) { if (xb - xa > 0.004 && yb - ya > 0.004 && zb - za > 0.004) W.box((xa + xb) / 2, ya, (za + zb) / 2, xb - xa, yb - ya, zb - za, cl, o || { kind: 4 }); }
    function kb(xa, xb, ya, yb, za, zb) {
      if (ya < 3.2) bx(xa, xb, ya, Math.min(yb, 3.2), za, zb, tile, { moyou: 'タイル' });
      if (yb > 3.2) bx(xa, xb, Math.max(ya, 3.2), yb, za, zb, kabe, { moyou: 'モルタル' });
    }
    W.box((x0 + x1) / 2, -0.5, (z0 + z1) / 2, x1 - x0 + 0.4, 0.5, z1 - z0 + 0.4, '#c4beb2', { kind: 1 });
    kb(x0, x1, 0, H, z0, z0 + 0.2); kb(x1 - 0.2, x1, 0, H, z0, z1); kb(Z.rouka, x1, 0, H, z1 - 0.2, z1);
    kb(x0, x0 + 0.2, 0, H, z0, Z.door[0]); kb(x0, x0 + 0.2, 0, H, Z.door[1], z1); kb(x0, x0 + 0.2, 2.9, H, Z.door[0], Z.door[1]);
    bx(x0, x1, H - 0.25, H, z0, z1, '#d8d5cd', { kind: 5 });
    W.box((x0 + x1) / 2, H, (z0 + z1) / 2, x1 - x0 + 0.25, 0.1, z1 - z0 + 0.25, '#cfccc4', { kind: 4 });
    bx(Z.ev[0] - 0.3, Z.ev[1] + 0.3, H, H + 2.4, Z.ev[2] - 0.3, Z.ev[3] + 0.3, kabe, { moyou: 'モルタル' });
    bx(Z.ev[0] - 0.4, Z.ev[1] + 0.4, H + 2.4, H + 2.5, Z.ev[2] - 0.4, Z.ev[3] + 0.4, '#cfccc4');
    if (detail) ctx.bou(new V3((Z.ev[0] + Z.ev[1]) / 2, G + H + 2.5, (Z.ev[2] + Z.ev[3]) / 2), new V3((Z.ev[0] + Z.ev[1]) / 2, G + H + 4.6, (Z.ev[2] + Z.ev[3]) / 2), 0.04, '#8d9295');
    W.men('l', -(x0 - 0.01), z1 - 0.35, 3.2, 0.5, H - 3.2, acc, { kind: 4 });
    bx(Z.ev[0], Z.ev[1], 0, H - 0.25, Z.ev[2], Z.ev[3], '#e2dfd7', { moyou: 'モルタル' });
    for (var k = 0; k < Z.nf; k++) {
      var y = Z.Y[k];
      bx(x0 + 0.2, Z.st, y - 0.22, y, z0 + 0.2, k === 0 ? z1 - 0.2 : z1, k === 0 ? '#d9cbb4' : '#cfcac0', { kind: 2, moyou: k === 0 ? 'タイル' : null });
      bx(Z.ev[0] - 0.03, Z.ev[0], y, y + 2.1, (Z.ev[2] + Z.ev[3]) / 2 - 0.5, (Z.ev[2] + Z.ev[3]) / 2 + 0.5, '#bfc6ca', { kind: 4 });
      bx(Z.ev[0] - 0.035, Z.ev[0], y + 2.2, y + 2.35, (Z.ev[2] + Z.ev[3]) / 2 - 0.25, (Z.ev[2] + Z.ev[3]) / 2 + 0.25, '#ffd28a', { kind: 9, kumi: 6, tane: 0 });
      var yc = (k + 1 < Z.nf ? Z.Y[k + 1] : H) - 0.24;
      W.box(x0 + 3.5, yc - 0.06, (z0 + z1) / 2, 0.5, 0.06, 0.5, '#fff2d0', { kind: 9, kumi: 6, tane: 0 });
      ctx.glow(new V3(x0 + 3.5, G + yc - 0.2, (z0 + z1) / 2), 0.9, '#fff0c8', 6);
      W.geo(T.plane, x0 + 3.5, yc - 0.003, (z0 + z1) / 2, 2.4, 1, 2.4, '#e4d4ae', { kind: 9, kumi: 6, tane: 0, rx: Math.PI / 2 });
      if (k + 1 >= Z.nf) continue;
      var yn = Z.Y[k + 1], ym = (y + yn) / 2, n = Math.max(2, Math.round((ym - y) / 0.18));
      bx(Z.ld, x1 - 0.2, ym - 0.22, ym, z0 + 0.2, Z.fb[1], '#cfcac0', { kind: 3 });
      for (var q = 0; q < n; q++) {
        var t0 = q / n, t1 = (q + 1) / n;
        bx(Z.st + (Z.se - Z.st) * t0, Z.st + (Z.se - Z.st) * t1, y - 0.2, y + (ym - y) * t1, Z.fa[0], Z.fa[1], q % 2 ? '#d3cec4' : '#cdc8be', { kind: 3 });
        bx(Z.se - (Z.se - Z.st) * t1, Z.se - (Z.se - Z.st) * t0, y - 0.2, ym + (yn - ym) * t1, Z.fb[0], Z.fb[1], q % 2 ? '#d3cec4' : '#cdc8be', { kind: 3 });
      }
      if (detail) {
        var zm = (Z.fa[1] + Z.fb[0]) / 2;
        ctx.bou(new V3(Z.st, G + y + 0.9, zm), new V3(Z.se, G + ym + 0.9, zm), 0.04, '#9aa3a8');
        ctx.bou(new V3(Z.se, G + ym + 0.9, zm), new V3(Z.st, G + yn + 0.9, zm), 0.04, '#9aa3a8');
        bx(Z.st, Z.se, y + 0.3, ym + 0.2, zm - 0.04, zm + 0.04, '#e8e5de', { kind: 4 });
        W.box(Z.ld + 0.4, ym + 2.0, z0 + 1.5, 0.4, 0.06, 0.4, '#fff2d0', { kind: 9, kumi: 6, tane: 0 });
        ctx.glow(new V3(Z.ld + 0.4, G + ym + 1.85, z0 + 1.5), 0.8, '#fff0c8', 6);
      }
    }
    if (detail && Z.nf >= 4) ctx.moji('moji:arashi_kai4', 0.5, new THREE.Matrix4().compose(new V3(Z.ev[0] - 0.04, G + Z.Y[3] + 1.6, Z.ev[2] - 0.4), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), -Math.PI / 2), new V3(1, 1, 1)), { kumi: 6 });
    var dz0 = Z.door[0], dz1 = Z.door[1], dm = (dz0 + dz1) / 2;
    [x0 + 0.1, x0 + 2.0].forEach(function (gx, kk) {
      var za = kk ? z0 + 0.2 : dz0, zb = kk ? z1 - 0.2 : dz1;
      bx(gx - 0.015, gx + 0.015, 0.3, 2.9, za, dm - 0.7, '#d6e4ea', { kind: 9, mat: 'usui', kumi: 6, tane: 0 });
      bx(gx - 0.015, gx + 0.015, 0.3, 2.9, dm + 0.7, zb, '#d6e4ea', { kind: 9, mat: 'usui', kumi: 6, tane: 0 });
      bx(gx - 0.05, gx + 0.05, 2.9, 3.0, za, zb, '#b9bfc2');
      [za, dm - 0.7, dm + 0.7, zb].forEach(function (mz) { bx(gx - 0.04, gx + 0.04, 0.3, 2.9, mz - 0.03, mz + 0.03, '#b9bfc2'); });
      if (kk) bx(x0 + 0.2, gx, 0, 3.0, z0 + 0.2, z0 + 0.5, tile, { moyou: 'タイル' });
    });
    W.geo(T.plane, x0 + 1.0, 2.95, dm, 1.6, 1, 1.6, '#fff1d0', { kind: 9, kumi: 6, tane: 0, rx: Math.PI / 2 });
    W.geo(T.plane, x0 + 4.0, 2.95, (z0 + z1) / 2, 2.2, 1, 2.6, '#fff1d0', { kind: 9, kumi: 6, tane: 0, rx: Math.PI / 2 });
    ctx.glow(new V3(x0 + 1, G + 2.6, dm), 1, '#fff0c8', 6); ctx.glow(new V3(x0 + 4, G + 2.6, (z0 + z1) / 2), 1, '#fff0c8', 6);
    if (detail) {
      for (var r = 0; r < 6; r++) for (var c = 0; c < 6; c++) bx(x0 + 2.25 + c * 0.33 - 0.15, x0 + 2.25 + c * 0.33 + 0.15, 0.3 + 0.75 + r * 0.2, 0.3 + 0.92 + r * 0.2, z0 + 0.2, z0 + 0.28, '#c7ccce', { kind: 8 });
      for (var r2 = 0; r2 < 4; r2++) bx(x0 + 4.75, x0 + 5.5, 0.3 + 0.3 + r2 * 0.45, 0.3 + 0.72 + r2 * 0.45, z0 + 0.2, z0 + 0.3, '#a8b0b4', { kind: 8 });
      bx(x0 + 3.0, x0 + 4.2, 0.3 + 1.1, 0.3 + 2.0, z1 - 0.24, z1 - 0.2, '#8a6a4c', { kind: 8 });
      ctx.moji('moji:arashi_keiji1', 0.42, new THREE.Matrix4().compose(new V3(x0 + 3.35, G + 0.3 + 1.62, z1 - 0.25), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), Math.PI), new V3(1, 1, 1)), { kumi: 6 });
      ctx.moji('moji:arashi_keiji2', 0.42, new THREE.Matrix4().compose(new V3(x0 + 3.85, G + 0.3 + 1.3, z1 - 0.25), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), Math.PI), new V3(1, 1, 1)), { kumi: 6 });
      bx(x0 + 1.75, x0 + 1.95, 0.3, 1.55, dm + 0.85, dm + 1.2, '#b7bcbf', { kind: 8 });
      bx(x0 + 1.73, x0 + 1.75, 1.3, 1.58, dm + 0.92, dm + 1.13, '#3d4a55', { kind: 9, kumi: 6, tane: 0 });
      bx(x0 + 0.5, x0 + 1.4, 0.3, 0.32, dm - 0.7, dm + 0.7, '#6a6560', { kind: 8 });
      W.geo(T.cyl8, x0 + 5.4, 0.3, z1 - 0.6, 0.4, 0.4, 0.4, '#e8e4dc', { kind: 8 }); W.geo(T.ball, x0 + 5.4, 0.85, z1 - 0.6, 0.7, 1.0, 0.7, '#4f8a4a', { kind: 7 });
    }
    bx(x0 - 1.5, x0, 2.85, 3.07, dm - 2.1, dm + 2.1, '#e4e1da', { kind: 5 });
    bx(x0 - 1.56, x0 - 1.5, 2.82, 3.1, dm - 2.12, dm + 2.12, acc);
    [-1.2, 1.2].forEach(function (dd) { bx(x0 - 0.88, x0 - 0.62, 2.81, 2.85, dm + dd - 0.13, dm + dd + 0.13, '#fff2d0', { kind: 9, kumi: 6, tane: 0 }); ctx.glow(new V3(x0 - 0.75, G + 2.6, dm + dd), 0.9, '#fff0c8', 6); });
    UZ.tamari(ctx, x0 - 1.2, G + 0.02, dm, 2.6, '#ffe6b4');
    bx(x0 - 1.5, x0, 0, 0.15, dm - 1.8, dm + 1.8, '#cfc8bb', { kind: 3 });
    bx(x0 - 0.8, x0, 0.15, 0.3, dm - 1.8, dm + 1.8, '#d6cfc2', { kind: 3 });
    bx(x0 - 1.55, x0 - 1.05, 0, 1.2, z0 - 0.85, z0 + 0.35, '#9c948a', { kind: 4, moyou: '石垣' });
    ctx.moji('moji:mansion_arashi', 1.05, new THREE.Matrix4().compose(new V3(x0 - 1.57, G + 0.82, z0 - 0.25), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), -Math.PI / 2), new V3(1, 1, 1)), { kumi: 5 });
    if (detail) {
      var R = UZ.rand(77);
      for (var kk2 = 0; kk2 < 3; kk2++) W.geo(T.ball, x0 - 1.3, 1.1, z0 - 0.75 + kk2 * 0.5, 0.45, 0.5, 0.6, HZ.yuragi('#4f7f45', R(), 0.06), { kind: 7 });
      [-2.3, 2.3].forEach(function (dd) { W.geo(T.cyl8, x0 - 1.65, 0, dm + dd, 0.14, 0.75, 0.14, '#5d6266', { kind: 8 }); bx(x0 - 1.73, x0 - 1.57, 0.62, 0.74, dm + dd - 0.08, dm + dd + 0.08, '#fff0c8', { kind: 9, kumi: 3, tane: 0 }); });
    }
    for (var f = 1; f < Z.nf; f++) {
      var y0 = Z.Y[f];
      W.men('l', -(x0 - 0.02), dm, y0 + 0.9, 2.2, 1.3, '#93aabb', { kind: 9, kumi: 6, tane: 0 });
      bx(x0 - 0.08, x0, y0 + 0.84, y0 + 0.9, dm - 1.2, dm + 1.2, '#c4c9cb');
    }
    for (var s2 = 0; s2 < 11; s2++) {
      var ys = 1.6 + s2 * 1.45; if (ys > H - 1.5) break;
      W.box(s2 % 2 ? x0 + 9.4 : x0 + 11.2, ys, z0 - 0.015, 0.9, 0.8, 0.01, '#90a7b8', { kind: 9, kumi: 6, tane: 0 });
    }
    ctx.moji('moji:mansion_arashi', 7.2, new THREE.Matrix4().compose(new V3(x0 + 4.2, G + H - 2.0, z0 - 0.06), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), Math.PI), new V3(1, 1, 1)), { kumi: 5 });
  }
  function touAtari(row, AT) {
    var Z = touSun(row), G = Z.G, H = Z.H, x0 = Z.x0, x1 = Z.x1, z0 = Z.z0, z1 = Z.z1;
    function kabe(xa, xb, za, zb, ya, yb) { AT.kabe((xa + xb) / 2, (za + zb) / 2, 0, xb - xa, zb - za, G + ya, G + yb); }
    kabe(x0, x1, z0, z0 + 0.2, -0.5, H); kabe(x1 - 0.2, x1, z0, z1, -0.5, H); kabe(Z.rouka, x1, z1 - 0.2, z1, -0.5, H);
    kabe(x0, x0 + 0.2, z0, Z.door[0], -0.5, H); kabe(x0, x0 + 0.2, Z.door[1], z1, -0.5, H); kabe(x0, x0 + 0.2, Z.door[0], Z.door[1], 2.9, H);
    var dm = (Z.door[0] + Z.door[1]) / 2;
    kabe(x0 + 1.98, x0 + 2.02, z0, dm - 0.7, 0, 3.0); kabe(x0 + 1.98, x0 + 2.02, dm + 0.7, z1, 0, 3.0);
    kabe(Z.ev[0], Z.ev[1], Z.ev[2], Z.ev[3], -0.5, H);
    for (var k = 0; k < Z.nf; k++) {
      var y = Z.Y[k];
      AT.yuka((x0 + Z.st) / 2, (z0 + 0.2 + z1 + 0.15) / 2, 0, Z.st - x0, z1 + 0.15 - z0 - 0.2, G + y, 0.25);
      if (k + 1 >= Z.nf) continue;
      var yn = Z.Y[k + 1], ym = (y + yn) / 2, n = Math.max(2, Math.round((ym - y) / 0.18)), zc;
      AT.yuka((Z.ld + x1 - 0.2) / 2, (z0 + 0.2 + Z.fb[1]) / 2, 0, x1 - 0.2 - Z.ld, Z.fb[1] - z0 - 0.2, G + ym, 0.25);
      zc = (Z.fa[0] + Z.fa[1]) / 2; AT.kaidan([Z.st, zc, G + y], [Z.se, zc, G + ym], Z.fa[1] - Z.fa[0], n);
      zc = (Z.fb[0] + Z.fb[1]) / 2; AT.kaidan([Z.se, zc, G + ym], [Z.st, zc, G + yn], Z.fb[1] - Z.fb[0], n);
      kabe(Z.st, Z.se, Z.fa[1] + 0.02, Z.fb[0] - 0.02, y, ym + 1.0);
    }
    AT.yuka(x0 - 0.4, dm, 0, 0.8, 3.6, G + 0.15, 0.3);
  }
  BU.touroku('シーサイドひかり坂の塔', {
    setsumei: '北の階段とエレベーターの塔。1階 = 風除室(ガラス・中が見える)・エントランスホール(集合ポスト・宅配ボックス・掲示板)・ひさし・銘板',
    A: function (ctx, row) { tou(ctx, row, 'A'); },
    B: function (ctx, row) { tou(ctx, row, 'B'); },
    C: function (ctx, row) { var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])); W.box(0, 0, 0, row['長さ'], row['高さ'], row['奥行き'], '#efece4'); },
    atari: touAtari
  });
  BU.touroku('シーサイドひかり坂の駐輪場', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 2.4;
      W.box(0, 0, 0, L + 0.4, 0.04, D, '#c9c5bc', { kind: 2, moyou: 'コンクリート' });
      for (var k = 0; k <= 10; k++) W.box(-L / 2 + 0.6 + k * (L - 1.2) / 10, 0.04, -D / 2 + 1.4, 0.05, 0.005, 1.9, '#f3f1ea', { kind: 2 });
      [-D / 2 + 0.3, 0, D / 2 - 0.3].forEach(function (pz) { W.box(-L / 2 + 0.2, 0, pz, 0.1, H, 0.1, '#8b979e', { kind: 8 }); });
      W.box(-L / 2 + 0.2, H, 0, 0.12, 0.12, D, '#8b979e', { kind: 8 });
      W.box(L / 2 - 0.2, H - 0.1, 0, 0.12, 0.12, D, '#8b979e', { kind: 8 });
      W.box(0, H + 0.02, 0, L + 0.5, 0.05, D + 0.2, '#b9d3cb', { kind: 5, mat: 'usui' });
      W.box(0, H + 0.08, 0, L + 0.5, 0.02, 0.06, '#8b979e', { kind: 8 });
      if (ctx.row && row['札']) ctx.moji(row['札'], 0.9, W.mat(-L / 2 + 0.16, 1.5, -D / 2 + 0.8, 1, 1, 1, -Math.PI / 2), { kumi: 0 });
    },
    A: function (ctx, row) {
      BU.defs['シーサイドひかり坂の駐輪場'].B(ctx, row);
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'], D = row['奥行き'];
      for (var k = 0; k < 10; k++) { var lx = -L / 2 + 0.6 + (k + 0.5) * (L - 1.2) / 10; W.box(lx, 0.04, -D / 2 + 0.55, 0.06, 0.3, 0.06, '#b5bcc0', { kind: 8 }); W.box(lx, 0.3, -D / 2 + 0.55, 0.06, 0.04, 0.5, '#b5bcc0', { kind: 8 }); }
      var BK = row['自転車'] || [];
      BK.forEach(function (b) {
        var lx = -L / 2 + 0.6 + (b[0] + 0.5) * (L - 1.2) / 10;
        UZ.jitensha(ctx, W, lx, -D / 2 + 1.25, -Math.PI / 2, b[1]);
        UZ.doroyoke(ctx, W, lx, -D / 2 + 1.25, -Math.PI / 2, b[1]);
      });
    },
    atari: function (row, AT) {
      var y = BU.jimen(row, row.x, row.z), rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), L = row['長さ'], D = row['奥行き'];
      [-D / 2 + 0.3, 0, D / 2 - 0.3].forEach(function (lz) { var lx = -L / 2 + 0.2; AT.hashira(row.x + lx * c + lz * s, row.z - lx * s + lz * c, 0.08, y, y + 2.4); });
    }
  });
  BU.touroku('シーサイドひかり坂のゴミ置き場', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 1.8;
      W.box(0, -0.05, 0, L + 0.3, 0.12, D + 0.3, '#c9c5bc', { kind: 2, moyou: 'コンクリート' });
      [[-L / 2, -D / 2], [L / 2, -D / 2], [-L / 2, D / 2], [L / 2, D / 2]].forEach(function (p) { W.box(p[0], 0, p[1], 0.06, H, 0.06, '#7f8d86', { kind: 8 }); });
      var am = { kind: 8, mat: 'ami' };
      W.box(0, 0.05, -D / 2, L, H - 0.1, 0.01, '#6f8a7c', am); W.box(-L / 2, 0.05, 0, 0.01, H - 0.1, D, '#6f8a7c', am); W.box(L / 2, 0.05, 0, 0.01, H - 0.1, D, '#6f8a7c', am);
      W.box(0, 0.05, D / 2, L, H - 0.1, 0.01, '#6f8a7c', am);
      W.box(0, H, 0, L + 0.3, 0.06, D + 0.3, '#8a9a92', { kind: 5, moyou: '波板' });
      if (row['札']) ctx.moji(row['札'], 1.1, W.mat(0, 1.25, D / 2 + 0.03, 1, 1, 1, 0), { kumi: 0 });
      W.box(-0.3, 0.06, -D / 2 + 0.5, 1.2, 0.18, 0.6, '#3f8a5a', { kind: 8 });
      W.box(0.4, 0.06, -D / 2 + 1.2, 0.8, 0.12, 0.5, '#e8c64a', { kind: 8 });
    },
    atari: function (row, AT) { AT.hakoAtari(row); }
  });
  BU.touroku('シーサイドひかり坂の駐車場', {
    B: function (ctx, row) {
      var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], y = (row['地面'] != null ? row['地面'] : HZ.chikei.H((x0 + x1) / 2, (z0 + z1) / 2)) + 0.02;
      var W = ctx.waku((x0 + x1) / 2, y, (z0 + z1) / 2, 0), w = x1 - x0, d = z1 - z0;
      W.box(0, 0, 0, w, 0.03, d, '#8e8f93', { kind: 2 });
      for (var z = z0 + 1; z <= z1 - 5.5; z += 6) { W.box(-w / 2 + 0.2, 0.03, z - (z0 + z1) / 2 + 3, 0.12, 0.005, 6, '#f2f1ec', { kind: 2 }); W.box(0, 0.03, z - (z0 + z1) / 2, w * 0.6, 0.005, 0.12, '#f2f1ec', { kind: 2 }); }
      var R = UZ.rand(UZ.seed(row.id));
      for (var hz = z0 + 0.8; hz < z1; hz += 1.3) W.geo(T.ball, w / 2 - 0.3, 0, hz - (z0 + z1) / 2, 0.9, 1.1 + R() * 0.25, 1.4, HZ.yuragi('#4a7a44', R(), 0.06), { kind: 7 });
      (row['木'] || []).forEach(function (tz, k) {
        var lz = tz - (z0 + z1) / 2, hh = 5.5 + R() * 2;
        W.geo(T.cyl8, w / 2 - 0.35, 0, lz, 0.28, hh * 0.55, 0.28, '#7a5e48', { kind: 7 });
        W.geo(T.ball, w / 2 - 0.35, hh * 0.45, lz, 3.0, hh * 0.55, 3.0, HZ.yuragi(k % 2 ? '#5a8f4c' : '#4f8746', R(), 0.06), { kind: 7 });
        W.geo(T.ball, w / 2 - 0.1, hh * 0.65, lz + 0.6, 2.0, hh * 0.35, 2.0, HZ.yuragi('#62994f', R(), 0.06), { kind: 7 });
      });
    }
  });
  BU.touroku('シーサイドひかり坂の庭', {
    B: function (ctx, row) {
      var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], y = (row['地面'] != null ? row['地面'] : HZ.chikei.H((x0 + x1) / 2, (z0 + z1) / 2)) + 0.03;
      var W = ctx.waku((x0 + x1) / 2, y, (z0 + z1) / 2, 0), w = x1 - x0, d = z1 - z0, R = UZ.rand(UZ.seed(row.id));
      W.box(0, 0, 0, w, 0.03, d, '#9cb684', { kind: 0 });
      W.box(0, 0, d / 2 + 0.1, w + 0.2, 0.15, 0.2, '#bdb7aa', { kind: 1 });
      for (var hx = -w / 2 + 0.5; hx < w / 2; hx += 1.1) W.geo(T.ball, hx, 0.1, d / 2 - 0.35, 1.25, 0.65 + R() * 0.1, 0.65, HZ.yuragi('#4f7f45', R(), 0.06), { kind: 7 });
      (row['木'] || []).forEach(function (p) {
        var Wt = ctx.waku(p[0], y, p[1], 0), hh = p[2] || 6;
        Wt.geo(T.cyl8, 0, 0, 0, 0.3, hh * 0.5, 0.3, '#7a5e48', { kind: 7 });
        Wt.geo(T.ball, 0, hh * 0.42, 0, hh * 0.6, hh * 0.5, hh * 0.6, HZ.yuragi('#5a8f4c', R(), 0.05), { kind: 7 });
        Wt.geo(T.ball, 0.5, hh * 0.65, 0.3, hh * 0.38, hh * 0.32, hh * 0.38, HZ.yuragi('#6aa055', R(), 0.05), { kind: 7 });
      });
    }
  });
  BU.touroku('となりのマンションの暮らし', {
    A: function (ctx, me) {
      var row = HZ.S && HZ.S.byId && HZ.S.byId[me['相手']]; if (!row) return;
      UZ.mats();
      var L = row['長さ'], D = row['奥行き'], F = row['階'], cw = row['外廊下'] || 1.2, bw = row['ベランダ'] || 1.4, y = BU.jimen(row, row.x, row.z);
      var W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), zb = -D / 2 + cw, zf = D / 2 - bw;
      var n = row['戸の数'] || Math.max(2, Math.round(L / 6.3)), uw = L / n, Rm = BU.rnd ? BU.rnd(row) : UZ.rand(1);
      for (var fl = 0; fl < F; fl++) {
        var y0 = fy(row, fl), y1 = fl + 1 < F ? fy(row, fl + 1) : fy(row, F);
        for (var i = 0; i < n; i++) {
          Rm(); var t1 = Rm(); Rm(); var t2 = Rm(); Rm(); Rm();
          var u = -L / 2 + (i + 0.5) * uw, R = UZ.rand(UZ.seed(me.id + ':' + fl + ':' + i)), ww = uw * 0.55, cu = CURTAIN[(R() * CURTAIN.length) | 0];
          var aki = R() < 0.06;
          if (!aki) {
            var op = 0.15 + R() * 0.25, cwid = ww * (0.5 - op), o = { kind: 9, kumi: 1, tane: t1 };
            W.men('f', zf + 0.03, u - uw * 0.12 - ww / 2 + cwid / 2, y0 + 0.12, cwid, 1.96, cu, o);
            W.men('f', zf + 0.03, u - uw * 0.12 + ww / 2 - cwid * 0.4, y0 + 0.12, cwid * 0.8, 1.96, cu, o);
            W.men('f', zf + 0.03, u + uw * 0.32 + uw * 0.05, y0 + 0.92, uw * 0.1, 1.06, CURTAIN[(R() * CURTAIN.length) | 0], { kind: 9, kumi: 1, tane: t2 });
          }
          if (aki) continue;
          var zm = zf + bw * 0.5, ys = y0 + 1.9;
          if (R() < 0.38) {
            var x0 = u + uw / 2 - 0.5, x1 = u - uw / 2 + 0.5, nn = 3 + ((R() * 5) | 0), st = (x0 - x1 - 0.3) / nn;
            ctx.bou(W.pt(x0, ys, zm), W.pt(x1, ys, zm), 0.035, '#c9ccce');
            for (var q = 0; q < nn; q++) UZ.sentaku(W, ['T', 'towel', 'shirt', 'pants', 'bath', 'pinch'][(R() * 6) | 0], x0 - 0.15 - st * (q + 0.5), ys, zm, SENTAKU[(R() * SENTAKU.length) | 0], (R() - 0.5) * 0.25);
          }
          if (R() < 0.08) { var fx2 = u + (R() - 0.5) * 2, fc = ['#f2efe8', '#e8d6e0', '#d8e6f0'][(R() * 3) | 0]; W.box(fx2, y0 + 0.4, D / 2 + 0.03, 1.0, 0.75, 0.08, fc, { kind: 8, mat: 'hiru_dake' }); W.box(fx2, y0 + 1.1, D / 2 - 0.08, 1.02, 0.12, 0.3, fc, { kind: 8, mat: 'hiru_dake' }); }
          if (R() < 0.3) { var bp = W.pt(u - uw / 2 + 0.5, y0 + 1.12, D / 2 - 0.02), Wb = ctx.waku(bp.x, bp.y, bp.z, BU.muki(row['向き']) + 0.6); UZ.disc(Wb, 0, 0.1, 0.06, 0.22, 0.03, 0.9, 0, '#e9ebea'); }
          if (R() < 0.5) UZ.hachi(W, u + (R() - 0.3) * 1.5, y0 + 1.1, D / 2 - 0.15, R, false);
          if (R() < 0.15) W.box(u, y1 - 1.7, D / 2 - 0.12, uw * 0.5, 1.5, 0.02, '#c8b18a', { kind: 8 });
          if (R() < 0.5) UZ.shitsugaiki(W, u + uw * 0.3, y0 + 1.15, D / 2 - 0.12, 0);
        }
      }
      if (me['妻壁の小窓'] !== false) for (var s = 0; s < F * 2 - 1; s++) {
        var ys2 = 1.5 + s * (row['階の高さ'] ? row['階の高さ'][1] / 2 : 1.45);
        W.men('r', L / 2 + 0.03, -(-D / 2 + cw + 0.9), ys2, 0.6, 0.6, '#90a7b8', { kind: 9, kumi: 6, tane: 0 });
      }
      W.geo(T.cyl8, L / 2 - 0.1, 0, D / 2 + 0.06, 0.1, fy(row, F) + 1.0, 0.1, '#d6d5ce', { kind: 8 });
    },
    B: function () { }
  });
})();
