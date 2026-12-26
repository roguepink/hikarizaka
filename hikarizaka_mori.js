(function () {
  'use strict';
  var HZ = window.HZ;
  var MO = HZ.mori = {};
  var V3 = THREE.Vector3;
  var CEN_Y = 4.2;
  var ITA_W = 7, ITA_H = 9.6;
  var NA = 8, NE = 3, PX = 128;
  var ELS = [8, 28, 55];
  var GRID = 32;
  var ITA_KUKAKU = 512;
  var HON_KUKAKU = 128;
  var Q, N = 0, MAT, COLS, BASE, BASES, eiga = false;
  var mats16, colIdx, pos3, kindIdx;
  var grid = {};
  function gk(i, j) { return (i + 2048) * 4096 + (j + 2048); }
  var near = null, near2 = null, near3 = null, nearCap = 0, R2 = 0, curR = -1, lastK = new V3(1e9, 1e9, 1e9);
  var itaU = null, itaMeshes = [], itaBox = [];
  var renderer = null, rt = null, aScene = null, aSun = null, aHemi = null, aCam = null, aTrees = null;
  MO.meshes = [];
  var IRO = ['#6a9a4e', '#88b158', '#527c44', '#77a350', '#4a7242', '#97bc5f', '#365a3c', '#30503a', '#3e6240', '#a3b85a', '#3d663d', '#a3b85a'];
  var IRO_FUYU = ['#4c6442', '#8f7a5e', '#4b6a42', '#506644', '#4a7242', '#9a8466', '#365a3c', '#30503a', '#3e6240', '#5f6c44', '#3d663d', '#a2b064'];
  function takeNe(x, z, s) {
    var CH = HZ.chikei, rr = 0.8 * s, rk = rr + 1.0, lo = CH.H(x, z);
    if (CH.isCore(x, z) || CH.isWater(x, z) || CH.layerAt(x, z) || (CH.inHaus && CH.inHaus(x, z, rk + 2)) || (CH.nearMichi && CH.nearMichi(x, z) < rk)) return null;
    if (CH.tochi(x, z, lo, CH.kousa(x, z)) !== CH.TOCHI.TAKE) return null;
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a), kx = x + ca * rk, kz = z + sa * rk;
      if (CH.layerAt(kx, kz) || CH.isWater(kx, kz) || CH.isCore(kx, kz)) return null;
      lo = Math.min(lo, CH.H(x + ca * rr, z + sa * rr));
    }
    return lo - 0.3;
  }
  function narabi(Qm) {
    var CH = HZ.chikei, TO = CH.TOCHI, R = HZ.rand(91), list = [], step = Qm['木の間かく'] || 6.5;
    var YOKE_EN = [], AKERU = [], TASU = [];
    if (CH.LAYERS) CH.LAYERS.forEach(function (L) {
      var r = L && L.row; if (!r) return;
      if (r['木をよける円']) YOKE_EN.push(r['木をよける円']);
      (r['木を空ける所'] || []).forEach(function (q) { AKERU.push(q); });
      (r['足す木'] || []).forEach(function (q) { TASU.push(q); });
    });
    function yokeru(px, pz, s, yk) {
      for (var e = 0; e < YOKE_EN.length; e++) { var E = YOKE_EN[e]; if (Math.hypot(px - E[0], pz - E[1]) - 3.2 * s < E[2]) return true; }
      if (yk) for (var a = 0; a < AKERU.length; a++) { var A = AKERU[a]; if (px > A[0] && px < A[2] && pz > A[1] && pz < A[3]) return true; }
      return false;
    }
    for (var z = -1300; z < 1300; z += step) for (var x = -1500; x < 262; x += step) {
      var px = x + (R() - 0.5) * step, pz = z + (R() - 0.5) * step, r1 = R(), r2 = R(), r3 = R(), r4 = R();
      var d = Math.hypot(px - 60, pz); if (d > 800 && r1 < (d - 800) / 650) continue;
      var L = CH.layerAt(px, pz), yk = !!(L && L.row && L.row['森をよける']), inMori = L && L.row && (L.row.id === 'chinju_mori' || yk);
      if (L && !inMori) continue;
      if (CH.isWater(px, pz)) continue;
      if (CH.inHaus && CH.inHaus(px, pz, 14)) continue;
      var y = CH.H(px, pz); if (y < 1.5) continue;
      var kind = 0, ci;
      if (inMori) {
        if (r2 < 0.25) continue;
        if (px > -8 && px < 16 && pz > 122 && pz < 158) continue;
        ci = r3 < 0.5 ? 10 : (r3 < 0.8 ? 4 : 2); kind = r4 < 0.3 ? 1 : 0;
        if (CH.Hmae) y = CH.Hmae(px, pz);
        if (px > -20 && px < 28 && pz > 112 && pz < 160) { if (yokeru(px, pz, 0.5 + r4 * 0.2, yk)) { R(); list.push(null); continue; } list.push([px, y - 0.4, pz, 0.5 + r4 * 0.2, R() * 6.28, ci, 0]); continue; }
        if (yokeru(px, pz, (kind ? 0.7 : 0.75) + r4 * (kind ? 0.8 : 0.7), yk)) { R(); list.push(null); continue; }
      }
      else {
        if (CH.isCore(px, pz)) continue;
        var T = CH.tochi(px, pz, y, CH.kousa(px, pz));
        if (T === TO.SUGI) { kind = 1; ci = 6 + ((r3 * 3) | 0); }
        else if (T === TO.ZOUKI) {
          var m2 = HZ.fbm(px * 0.018 + 5, pz * 0.018 - 2, 2) / 0.75;
          ci = m2 > 0.6 ? (r3 < 0.6 ? 1 : 5) : m2 > 0.45 ? (r3 < 0.5 ? 0 : 3) : (r3 < 0.6 ? 2 : 4);
        }
        else if (T === TO.TAKE) {
          if (r2 < 0.2 && !TAKE_KATACHI) continue; ci = 9;
          if (TAKE_KATACHI) {
            for (var tb = (r2 < 0.2 ? -1 : 0); tb < 2; tb++) {
              var qa = HZ.hash2(px * 1.3 + tb, pz * 0.7) * 6.283, qr = tb < 0 ? 0 : 2.2 + HZ.hash2(pz + tb * 3, px) * 1.4, qx = px + Math.cos(qa) * qr, qz = pz + Math.sin(qa) * qr;
              var qs = 0.85 + HZ.hash2(qx, qz) * 0.45, qy = takeNe(qx, qz, qs);
              if (qy !== null) list.push([qx, qy, qz, qs, HZ.hash2(qz, qx) * 6.28, 11, 2]);
            }
            if (r2 < 0.2) continue;
            var ts = 0.85 + r4 * 0.45, ty = takeNe(px, pz, ts);
            if (ty === null) { R(); continue; }
            list.push([px, ty, pz, ts, R() * 6.28, 11, 2]); continue;
          }
        }
        else if ((T === TO.HATA || T === TO.KUSA) && r2 < 0.035) ci = 2;
        else continue;
      }
      list.push([px, y - 0.4, pz, kind === 2 ? 0.85 + r4 * 0.45 : (kind ? 0.7 : 0.75) + r4 * (kind ? 0.8 : 0.7), R() * 6.28, ci, kind]);
    }
    (CH.mawariKi || []).forEach(function (k) {
      var kd = k[4] === 1 ? 1 : 0, ci = k[4] === 2 ? 10 : (k[4] === 1 ? 7 : 3);
      list.push([k[0], k[1], k[2], k[3], R() * 6.28, ci, kd]);
    });
    var out = [];
    for (var n = 0; n < list.length; n++) if (list[n]) { list[n][7] = n; out.push(list[n]); }
    TASU.forEach(function (k, i) { out.push([k[0], (k[4] && CH.Hmae ? CH.Hmae(k[0], k[1]) : CH.H(k[0], k[1])) - 0.4, k[1], k[2], HZ.hash2(k[0] * 1.7, k[1] * 0.9) * 6.28, k[5] != null ? k[5] : (k[3] ? 6 : (i % 3 ? 10 : 4)), k[3] ? 1 : 0, 900000 + i]); });
    return out;
  }
  function maruBase() {
    var T = HZ.hina; if (!T || !T.ball) return null;
    var parts = [];
    function put(g, x, y, z, sx, sy, sz) {
      var q = g.clone(); q.scale(sx, sy, sz); q.translate(x, y, z);
      var P = q.attributes.position, n = P.count, cc = new Float32Array(n * 3);
      for (var i = 0; i < n; i++) { var t = Math.max(0, Math.min(1, (P.getY(i) - 2.4) / 6.0)), k = 0.72 + 0.28 * t; cc[i * 3] = k; cc[i * 3 + 1] = k; cc[i * 3 + 2] = k * 0.98; }
      q.setAttribute('color', new THREE.BufferAttribute(cc, 3)); parts.push(q);
    }
    var trunk = T.cyl8.clone(); trunk.scale(0.5, 3.6, 0.5); var tc = new Float32Array(trunk.attributes.position.count * 3); for (var j = 0; j < tc.length; j += 3) { tc[j] = 0.48; tc[j + 1] = 0.37; tc[j + 2] = 0.27; } trunk.setAttribute('color', new THREE.BufferAttribute(tc, 3)); parts.push(trunk);
    put(T.ball, 0, 4.9, 0, 5.0, 4.2, 5.0);
    put(T.ball, 1.5, 6.6, 0.6, 3.2, 2.8, 3.2);
    put(T.ball, -1.3, 6.2, -0.9, 3.0, 2.7, 3.0);
    put(T.ball0, 0.2, 7.6, -0.2, 2.3, 1.9, 2.3);
    var P = [], Nn = [], Cc = [];
    parts.forEach(function (g) { P.push.apply(P, g.attributes.position.array); Nn.push.apply(Nn, g.attributes.normal.array); Cc.push.apply(Cc, g.attributes.color.array); });
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Cc, 3));
    if (HZ.hikari && HZ.hikari.attr) HZ.hikari.attr(g, 7);
    g.computeBoundingSphere();
    return g;
  }
  function sugiBase() {
    var parts = [], T = HZ.hina;
    function put(g, x, y, z, sx, sy, sz, c) { var q = g.clone(); q.scale(sx, sy, sz); q.translate(x, y, z); var n = q.attributes.position.count, cc = new Float32Array(n * 3), col = new THREE.Color(c); for (var i = 0; i < n; i++) { cc[i * 3] = col.r; cc[i * 3 + 1] = col.g; cc[i * 3 + 2] = col.b; } q.setAttribute('color', new THREE.BufferAttribute(cc, 3)); parts.push(q); }
    put(T.cyl8, 0, 0, 0, 0.45, 3.2, 0.45, '#7b5d45');
    put(T.cone8, 0, 1.6, 0, 4.6, 7.6, 4.6, '#f2f6ee');
    put(T.cone8, 0, 5.4, 0, 3.4, 6.4, 3.4, '#ffffff');
    var P = [], Nn = [], Cc = [];
    parts.forEach(function (g) { P.push.apply(P, g.attributes.position.array); Nn.push.apply(Nn, g.attributes.normal.array); Cc.push.apply(Cc, g.attributes.color.array); });
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Cc, 3));
    if (HZ.hikari && HZ.hikari.attr) HZ.hikari.attr(g, 7);
    g.computeBoundingSphere();
    return g;
  }
  var TAKE_KATACHI = false, TAKE_TEX = null, TAKE_MAT = null;
  function takeMoyou() {
    var S = 512, cv = document.createElement('canvas'); cv.width = S; cv.height = S;
    var g = cv.getContext('2d'), R = HZ.rand(5511);
    var gr = g.createLinearGradient(448, 0, 512, 0);
    gr.addColorStop(0, 'rgb(196,200,186)'); gr.addColorStop(0.45, 'rgb(246,248,236)'); gr.addColorStop(1, 'rgb(186,190,176)');
    g.fillStyle = gr; g.fillRect(440, 0, 72, S);
    for (var k = 0; k < 4; k++) {
      var y = k * 128 + 64;
      g.fillStyle = 'rgba(70,78,52,0.55)'; g.fillRect(440, y, 72, 3);
      g.fillStyle = 'rgba(255,255,244,0.75)'; g.fillRect(440, y + 3, 72, 3);
      g.fillStyle = 'rgba(120,128,100,0.18)'; g.fillRect(440, y - 10, 72, 10);
    }
    function ha(x, y, a, L, W, c) {
      var ca = Math.cos(a), sa = Math.sin(a), px = -sa, py = ca;
      g.fillStyle = c; g.beginPath(); g.moveTo(x, y);
      g.quadraticCurveTo(x + ca * L * 0.35 + px * W, y + sa * L * 0.35 + py * W, x + ca * L, y + sa * L);
      g.quadraticCurveTo(x + ca * L * 0.35 - px * W, y + sa * L * 0.35 - py * W, x, y); g.fill();
    }
    for (var v = 0; v < 4; v++) {
      var ox = (v % 2) * 220, oy = (v >> 1) * 256, cw = 220, ch = 256;
      g.save(); g.beginPath(); g.rect(ox + 2, oy + 2, cw - 4, ch - 4); g.clip();
      for (var e = 0; e < 4; e++) {
        var bx = ox + cw / 2 + (R() - 0.5) * 20, by = oy + 12, ex = ox + cw / 2 + (e - 1.5) * 52 + (R() - 0.5) * 20, ey = oy + 150 + R() * 70;
        g.strokeStyle = 'rgb(170,176,150)'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo((bx + ex) / 2 + (e - 1.5) * 22, by + 20, ex, ey); g.stroke();
        for (var i = 0; i < 16; i++) {
          var t = 0.1 + i / 16 * 0.9, qx = (1 - t) * (1 - t) * bx + 2 * (1 - t) * t * ((bx + ex) / 2 + (e - 1.5) * 22) + t * t * ex, qy = (1 - t) * (1 - t) * by + 2 * (1 - t) * t * (by + 20) + t * t * ey;
          var sd = i % 2 ? 1 : -1, a = Math.PI / 2 + sd * (0.35 + R() * 0.8) + (e - 1.5) * 0.2, L = 36 + R() * 28, W = 5 + R() * 3, gv = 205 + (R() * 50 | 0);
          ha(qx, qy, a, L, W, 'rgb(' + (gv - 6) + ',' + gv + ',' + (gv - 14) + ')');
        }
      }
      g.restore();
    }
    var L0 = [cv], c = cv;
    while (c.width > 1) {
      var w = c.width >> 1, n = document.createElement('canvas'); n.width = w; n.height = w;
      var gg = n.getContext('2d'); gg.drawImage(c, 0, 0, w, w);
      var id = gg.getImageData(0, 0, w, w), d = id.data; for (var q = 3; q < d.length; q += 4) d[q] = Math.min(255, d[q] * 1.45);
      gg.putImageData(id, 0, 0); L0.push(n); c = n;
    }
    var tx = new THREE.CanvasTexture(cv);
    tx.mipmaps = L0; tx.generateMipmaps = false; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.magFilter = THREE.LinearFilter;
    tx.wrapS = THREE.ClampToEdgeWrapping; tx.wrapT = THREE.RepeatWrapping; tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; tx.needsUpdate = true;
    return tx;
  }
  var TAKE_KAGE = null, TAKE_KAGE_ANA = { value: 0.65 };
  function takeKage() {
    if (TAKE_KAGE) return TAKE_KAGE;
    var m = new THREE.MeshDepthMaterial();
    m.onBeforeCompile = function (sh) {
      sh.uniforms.uHzKgAna = TAKE_KAGE_ANA;
      sh.vertexShader = 'varying vec2 vHzKg;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  { vec4 hw = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n  hw = instanceMatrix * hw;\n#endif\n  hw = modelMatrix * hw; vec3 hf = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);\n  vHzKg = hw.xz - hw.y * hf.xz / (abs(hf.y) > 0.05 ? hf.y : 0.05); }');
      sh.fragmentShader = 'varying vec2 vHzKg;\nuniform float uHzKgAna;\nfloat hzKh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat hzKn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hzKh(i), hzKh(i + vec2(1.0, 0.0)), f.x), mix(hzKh(i + vec2(0.0, 1.0)), hzKh(i + vec2(1.0, 1.0)), f.x), f.y); }\n' +
        sh.fragmentShader.replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\n  if (hzKn(vHzKg * 5.0) * 0.55 + hzKn(vHzKg * 11.0 + 3.3) * 0.45 > uHzKgAna) discard;');
    };
    m.customProgramCacheKey = function () { return 'hzTakeKage2'; };
    m.userData.ana = TAKE_KAGE_ANA;
    return (TAKE_KAGE = m);
  }
  function takeZai(patch) {
    if (!TAKE_TEX) TAKE_TEX = takeMoyou();
    return new THREE.MeshLambertMaterial({ vertexColors: true, map: TAKE_TEX, alphaTest: 0.5, side: THREE.DoubleSide });
  }
  function takeBase() {
    var P = [], Nn = [], Cc = [], UV = [], R = HZ.rand(4417), up = new V3(0, 1, 0);
    function tri(a, b, c, n, ua, ub, uc, col) {
      [a, b, c].forEach(function (p) { P.push(p.x, p.y, p.z); Nn.push(n.x, n.y, n.z); Cc.push(col[0], col[1], col[2]); });
      UV.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]);
    }
    var MU0 = 446 / 512, MU1 = 510 / 512;
    function miki(a, b, r0, r1) {
      var d = new V3().subVectors(b, a).normalize(), s1 = new V3(1, 0, 0).cross(d).normalize(), s2 = new V3().crossVectors(d, s1), va = a.y / 2.0, vb = b.y / 2.0;
      for (var k = 0; k < 4; k++) {
        var a0 = k * Math.PI / 2, a1 = (k + 1) * Math.PI / 2;
        var o0 = s1.clone().multiplyScalar(Math.cos(a0)).add(s2.clone().multiplyScalar(Math.sin(a0))), o1 = s1.clone().multiplyScalar(Math.cos(a1)).add(s2.clone().multiplyScalar(Math.sin(a1)));
        var A0 = a.clone().addScaledVector(o0, r0), A1 = a.clone().addScaledVector(o1, r0), B0 = b.clone().addScaledVector(o0, r1), B1 = b.clone().addScaledVector(o1, r1);
        var nn = o0.clone().add(o1).normalize(), col = [1.32, 1.42, 1.12];
        tri(A0, A1, B1, nn, [MU0, va], [MU1, va], [MU1, vb], col); tri(A0, B1, B0, nn, [MU0, va], [MU1, vb], [MU0, vb], col);
      }
    }
    function ita(A, D, w, h, sv, k) {
      var S = new V3().crossVectors(D, up); if (S.lengthSq() < 1e-4) S.set(1, 0, 0); S.normalize();
      S.applyAxisAngle(D, (R() - 0.5) * 0.9);
      var nn = new V3().crossVectors(S, D).normalize(), B = A.clone().addScaledVector(D, h);
      var u0 = (sv % 2) * 220 / 512 + 0.004, u1 = u0 + 220 / 512 - 0.008, v1 = 1 - (sv >> 1) * 0.5 - 0.004, v0 = v1 - 0.492;
      var a0 = A.clone().addScaledVector(S, -w / 2), a1 = A.clone().addScaledVector(S, w / 2), b0 = B.clone().addScaledVector(S, -w / 2), b1 = B.clone().addScaledVector(S, w / 2);
      var t0 = Math.max(0, Math.min(1, (A.y - 4.5) / 5.5)), t1 = Math.max(0, Math.min(1, (B.y - 4.5) / 5.5)), c0 = [0.74 + 0.26 * t0, 0.74 + 0.26 * t0, 0.72 + 0.25 * t0], c1 = [0.74 + 0.26 * t1, 0.74 + 0.26 * t1, 0.72 + 0.25 * t1];
      c0 = c0.map(function (x) { return x * k * 1.3; }); c1 = c1.map(function (x) { return x * k * 1.3; });
      P.push(a0.x, a0.y, a0.z, a1.x, a1.y, a1.z, b1.x, b1.y, b1.z, a0.x, a0.y, a0.z, b1.x, b1.y, b1.z, b0.x, b0.y, b0.z);
      for (var q = 0; q < 6; q++) Nn.push(nn.x, nn.y, nn.z);
      Cc.push(c0[0], c0[1], c0[2], c0[0], c0[1], c0[2], c1[0], c1[1], c1[2], c0[0], c0[1], c0[2], c1[0], c1[1], c1[2], c1[0], c1[1], c1[2]);
      UV.push(u0, v1, u1, v1, u1, v0, u0, v1, u1, v0, u0, v0);
    }
    var n = 10, kaze = new V3(0.55, 0, 0.2);
    for (var i = 0; i < n; i++) {
      var an = (i + R() * 0.7) / n * Math.PI * 2, cx = Math.cos(an), cz = Math.sin(an), out = new V3(cx, 0, cz);
      var rb = 0.1 + R() * 0.6, rt = 0.4 + R() * 0.8, h = 8.2 + R() * 2.8;
      var p0 = new V3(cx * rb, -1.0, cz * rb), p1 = new V3(cx * (rb + rt * 0.35), h * 0.55, cz * (rb + rt * 0.35)), p2 = new V3(cx * (rb + rt), h, cz * (rb + rt)).addScaledVector(kaze, 1);
      miki(p0, p1, 0.07, 0.06); miki(p1, p2, 0.06, 0.03);
      for (var f = 0; f < 6; f++) {
        var tf = 0.02 + f * 0.18 + R() * 0.07, A = new V3().lerpVectors(p1, p2, tf), ya = an + (R() - 0.5) * 2.6, tl = 0.35 + R() * 0.9;
        var D = new V3(Math.cos(ya) * Math.sin(tl), -Math.cos(tl), Math.sin(ya) * Math.sin(tl)), sz = 1.8 + R() * 0.8;
        ita(A.add(new V3(0, 0.25, 0)), D, sz * 0.86, sz, (R() * 4) | 0, 0.9 + R() * 0.1);
      }
      for (var tq = 0; tq < 3; tq++) {
        var Dt = out.clone().multiplyScalar(0.5).add(kaze).normalize().multiplyScalar(Math.sin(0.8 + tq * 0.3)).add(new V3(0, -Math.cos(0.8 + tq * 0.3), 0)).normalize();
        ita(p2.clone().add(new V3(0, 0.35 - tq * 0.5, 0)), Dt, 1.9 + R() * 0.5, 2.1 + R() * 0.5, (R() * 4) | 0, 1.0);
      }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Cc, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
    if (HZ.hikari && HZ.hikari.attr) HZ.hikari.attr(g, 7);
    g.computeBoundingSphere();
    return g;
  }
  function tanboMizu(sun, hemi) {
    var sc = HZ._dbg && HZ._dbg.scene, km = HZ.machi && HZ.machi.kawa && HZ.machi.kawa.material;
    if (!sc) return;
    var g = sc.getObjectByName('地面'); if (!g) return;
    g.children.forEach(function (c) {
      if (km && c.userData.tanboMizu && c.material !== km) c.material = km;
      if (c.isLineSegments && sun && hemi) {
        if (!c.userData.moto) c.userData.moto = c.material.color.clone();
        var k = Math.max(0.22, Math.min(1, hemi.intensity * 0.55 + sun.intensity * 0.3));
        c.material.color.copy(c.userData.moto).multiplyScalar(k);
      }
    });
  }
  MO.tsukuru = function (scene, list, base, cols, q) {
    Q = q || {}; BASE = base; COLS = cols;
    TAKE_KATACHI = ((HZ.hinshitsu && HZ.hinshitsu.dan && HZ.hinshitsu.dan['細部']) | 0) >= 1;
    if (HZ.chikei && HZ.chikei.tochi) { list = narabi(Q); COLS = (HZ.S && HZ.S.fuyu ? IRO_FUYU : IRO).map(function (c) { return HZ.col(c); }); }
    BASES = [maruBase() || BASE, sugiBase()];
    if (TAKE_KATACHI) { BASES.push(takeBase()); TAKE_MAT = takeZai(); }
    N = list.length;
    eiga = !(Q['本物の木の距離'] > 0);
    MAT = new THREE.MeshLambertMaterial({ vertexColors: true });
    mats16 = new Float32Array(N * 16); colIdx = new Uint8Array(N); pos3 = new Float32Array(N * 3); kindIdx = new Uint8Array(N);
    var m = new THREE.Matrix4(), qt = new THREE.Quaternion(), sc = new V3(), up = new V3(0, 1, 0), p = new V3();
    for (var i = 0; i < N; i++) {
      var t = list[i];
      qt.setFromAxisAngle(up, t[4]); sc.set(t[3], t[3] * (0.9 + 0.3 * HZ.hash2(t[7] != null ? t[7] : i, 3)), t[3]);
      m.compose(p.set(t[0], t[1], t[2]), qt, sc); m.toArray(mats16, i * 16);
      colIdx[i] = t[5]; kindIdx[i] = t[6] || 0; pos3[i * 3] = t[0]; pos3[i * 3 + 1] = t[1]; pos3[i * 3 + 2] = t[2];
    }
    if (eiga) honmonoKukaku(scene);
    else { kinjoJunbi(scene); itaJunbi(scene); jimenKage(scene); }
    return MO.meshes;
  };
  var KAGE_KOSA = 0.32;
  function jimenKage(scene) {
    var g0 = scene.getObjectByName('地面'); if (!g0) return;
    var geo = g0.userData.jimenGeo || g0.geometry; if (!geo.attributes.color) return;
    var P = geo.attributes.position, C = geo.attributes.color, n = P.count, pa = P.array, ca = C.array;
    for (var v = 0; v < n; v++) {
      var x = pa[v * 3], z = pa[v * 3 + 2], ci = Math.floor(x / GRID), cj = Math.floor(z / GRID), cov = 0;
      for (var di = -1; di <= 1 && cov < 1; di++) for (var dj = -1; dj <= 1 && cov < 1; dj++) {
        var L = grid[gk(ci + di, cj + dj)]; if (!L) continue;
        for (var q = 0; q < L.length; q++) {
          var t = L[q], dx = pos3[t * 3] - x, dz = pos3[t * 3 + 2] - z, r = 3.4 * mats16[t * 16];
          var d2 = dx * dx + dz * dz; if (d2 >= r * r) continue;
          cov += 1 - Math.sqrt(d2) / r; if (cov >= 1) break;
        }
      }
      if (cov > 0) { var k = 1 - KAGE_KOSA * Math.min(1, cov); ca[v * 3] *= k; ca[v * 3 + 1] *= k; ca[v * 3 + 2] *= k; }
    }
    C.needsUpdate = true;
  }
  function honmonoKukaku(scene) {
    var groups = {};
    for (var i = 0; i < N; i++) {
      var k = Math.floor(pos3[i * 3] / HON_KUKAKU) + ',' + Math.floor(pos3[i * 3 + 2] / HON_KUKAKU) + ',' + kindIdx[i];
      (groups[k] || (groups[k] = [])).push(i);
    }
    var m = new THREE.Matrix4();
    Object.keys(groups).forEach(function (k) {
      var kd = +k.split(',')[2], L = groups[k], im = new THREE.InstancedMesh(BASES[kd], kd === 2 ? TAKE_MAT : MAT, L.length);
      for (var j = 0; j < L.length; j++) { m.fromArray(mats16, L[j] * 16); im.setMatrixAt(j, m); im.setColorAt(j, COLS[colIdx[L[j]]]); }
      im.castShadow = true; im.receiveShadow = true; im.name = '森'; if (kd === 2) im.customDepthMaterial = takeKage();
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere();
      scene.add(im); MO.meshes.push(im);
    });
  }
  function kinjoJunbi(scene) {
    for (var i = 0; i < N; i++) {
      var k = gk(Math.floor(pos3[i * 3] / GRID), Math.floor(pos3[i * 3 + 2] / GRID));
      (grid[k] || (grid[k] = [])).push(i);
    }
    var R = Q['本物の木の距離'];
    R2 = R * R;
    var best = 0, rc = Math.ceil(R / GRID) + 1;
    Object.keys(grid).forEach(function (k) {
      var ci = Math.floor(k / 4096) - 2048, cj = (k % 4096) - 2048, n = 0;
      for (var di = -rc; di <= rc; di++) for (var dj = -rc; dj <= rc; dj++) { var L = grid[gk(ci + di, cj + dj)]; if (L) n += L.length; }
      if (n > best) best = n;
    });
    nearCap = Math.max(16, Math.min(N, best));
    near = new THREE.InstancedMesh(BASES[0], MAT, nearCap);
    near.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    near.setColorAt(0, COLS[0]);
    near.count = 0; near.castShadow = true; near.receiveShadow = true; near.frustumCulled = false; near.name = '森(近くの本物の木)';
    scene.add(near); MO.meshes.push(near);
    near2 = new THREE.InstancedMesh(BASES[1], MAT, nearCap);
    near2.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    near2.setColorAt(0, COLS[0]);
    near2.count = 0; near2.castShadow = true; near2.receiveShadow = true; near2.frustumCulled = false; near2.name = '森(近くの本物の木・植林)';
    scene.add(near2); MO.meshes.push(near2);
    if (BASES[2]) {
      near3 = new THREE.InstancedMesh(BASES[2], TAKE_MAT, nearCap);
      near3.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      near3.setColorAt(0, COLS[0]);
      near3.customDepthMaterial = takeKage(); near3.count = 0; near3.castShadow = true; near3.receiveShadow = true; near3.frustumCulled = false; near3.name = '森(近くの本物の木・竹)';
      scene.add(near3); MO.meshes.push(near3);
    }
  }
  MO.kousin = function (camera) {
    if (!near) return;
    var c = camera.position;
    var kpR = (HZ.naka && HZ.naka.keep && Q['省かない中'] && Q['省かない中']['本物の木の距離']) || 0;
    var R = kpR > 0 ? Math.min(kpR, Q['本物の木の距離']) : Q['本物の木の距離'];
    if (R !== curR) { curR = R; R2 = R * R; lastK.set(1e9, 1e9, 1e9); if (itaU) itaU.uKin.value = R; }
    if (c.distanceToSquared(lastK) < 1) return;
    lastK.copy(c);
    var i0 = Math.floor((c.x - R) / GRID), i1 = Math.floor((c.x + R) / GRID), j0 = Math.floor((c.z - R) / GRID), j1 = Math.floor((c.z + R) / GRID);
    var NM = near3 ? [near, near2, near3] : [near, near2], cnt = [0, 0, 0];
    for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) {
      var L = grid[gk(i, j)]; if (!L) continue;
      for (var q = 0; q < L.length; q++) {
        var t = L[q], dx = pos3[t * 3] - c.x, dy = pos3[t * 3 + 1] - c.y, dz = pos3[t * 3 + 2] - c.z, kd = kindIdx[t], n = cnt[kd];
        if (dx * dx + dy * dy + dz * dz >= R2 || n >= nearCap) continue;
        NM[kd].instanceMatrix.array.set(mats16.subarray(t * 16, t * 16 + 16), n * 16);
        var cc = COLS[colIdx[t]], carr = NM[kd].instanceColor.array; carr[n * 3] = cc.r; carr[n * 3 + 1] = cc.g; carr[n * 3 + 2] = cc.b;
        cnt[kd] = n + 1;
      }
    }
    for (var b2 = 0; b2 < NM.length; b2++) { NM[b2].count = cnt[b2]; NM[b2].instanceMatrix.needsUpdate = true; NM[b2].instanceColor.needsUpdate = true; }
    if (itaU) {
      itaU.uK.value.copy(c);
      var tooi = Q['板の木の距離'] || 0;
      for (var b = 0; b < itaMeshes.length; b++) {
        var bx = itaBox[b];
        var ex = Math.max(bx[0] - c.x, 0, c.x - bx[1]), ez = Math.max(bx[2] - c.z, 0, c.z - bx[3]);
        itaMeshes[b].visible = !tooi || Math.sqrt(ex * ex + ez * ez) < tooi;
      }
    }
  };
  function itaJunbi(scene) {
    if (Q['板の木の区画']) ITA_KUKAKU = Q['板の木の区画'];
    var NK = BASES.length;
    rt = new THREE.WebGLRenderTarget(NA * PX, NE * NK * PX, {
      minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true
    });
    rt.scissorTest = true;
    itaU = { uK: { value: new V3(1e9, 1e9, 1e9) }, uKin: { value: Q['本物の木の距離'] }, uTooi: { value: Q['板の木の距離'] || 0 } };
    var mat = new THREE.MeshBasicMaterial({ map: rt.texture, alphaTest: 0.5, fog: true });
    mat.onBeforeCompile = function (sh) {
      sh.uniforms.uK = itaU.uK; sh.uniforms.uKin = itaU.uKin; sh.uniforms.uTooi = itaU.uTooi;
      sh.vertexShader = 'uniform vec3 uK; uniform float uKin; uniform float uTooi;\nattribute float kiT;\n' + sh.vertexShader.replace('#include <project_vertex>', [
        'vec3 kiP = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;',
        'float kiS = length(instanceMatrix[0].xyz), kiSy = length(instanceMatrix[1].xyz);',
        'vec3 kiC = kiP + vec3(0.0, ' + CEN_Y.toFixed(2) + ' * kiSy, 0.0);',
        'vec3 kiD = cameraPosition - kiC; float kiL = max(length(kiD), 0.001); kiD /= kiL;',
        'float kiI = mod(floor(atan(kiD.x, kiD.z) / 0.7853982 + 0.5) + 8.0, 8.0);',
        'float kiE = kiD.y > 0.6347 ? 2.0 : (kiD.y > 0.2924 ? 1.0 : 0.0);',
        'vMapUv = (uv + vec2(kiI, kiE + kiT * ' + NE.toFixed(1) + ')) / vec2(' + NA.toFixed(1) + ', ' + (NE * NK).toFixed(1) + ');',
        'vec4 mvPosition = viewMatrix * vec4(kiC, 1.0);',
        'mvPosition.xy += position.xy * vec2(' + ITA_W.toFixed(2) + ' * kiS, ' + ITA_H.toFixed(2) + ' * kiSy);',
        'float kiM = length(mvPosition.xyz);',
        'mvPosition.xyz *= max(0.05, (kiM - kiS * (1.0 + 3.0 * (position.y + 0.5))) / kiM);',
        'if (distance(uK, kiP) < uKin || (uTooi > 0.0 && kiL > uTooi)) mvPosition = vec4(0.0, 0.0, 10.0, 1.0);',
        'gl_Position = projectionMatrix * mvPosition;'
      ].join('\n'));
    };
    var plane = new THREE.PlaneGeometry(1, 1);
    plane.boundingSphere = new THREE.Sphere(new V3(0, CEN_Y, 0), ITA_H * 0.6);
    var groups = {};
    for (var i = 0; i < N; i++) {
      var k = Math.floor(pos3[i * 3] / ITA_KUKAKU) + ',' + Math.floor(pos3[i * 3 + 2] / ITA_KUKAKU);
      (groups[k] || (groups[k] = [])).push(i);
    }
    var m = new THREE.Matrix4();
    Object.keys(groups).forEach(function (k) {
      var L = groups[k], pg = plane.clone(), kt = new Float32Array(L.length), a = k.split(',');
      for (var j0 = 0; j0 < L.length; j0++) kt[j0] = kindIdx[L[j0]];
      pg.setAttribute('kiT', new THREE.InstancedBufferAttribute(kt, 1)); pg.boundingSphere = plane.boundingSphere;
      var im = new THREE.InstancedMesh(pg, mat, L.length);
      for (var j = 0; j < L.length; j++) { m.fromArray(mats16, L[j] * 16); im.setMatrixAt(j, m); im.setColorAt(j, COLS[colIdx[L[j]]]); }
      im.castShadow = false; im.receiveShadow = false; im.name = '森(板の木)';
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere();
      scene.add(im); MO.meshes.push(im); itaMeshes.push(im);
      itaBox.push([+a[0] * ITA_KUKAKU, (+a[0] + 1) * ITA_KUKAKU, +a[1] * ITA_KUKAKU, (+a[1] + 1) * ITA_KUKAKU]);
    });
    aScene = new THREE.Scene();
    var aMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    aTrees = BASES.map(function (b, i) { var t = new THREE.Mesh(b, i === 2 ? takeZai() : aMat); aScene.add(t); return t; });
    aSun = new THREE.DirectionalLight(0xffffff, 1); aScene.add(aSun);
    aHemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1); aScene.add(aHemi);
    aCam = new THREE.OrthographicCamera(-ITA_W / 2, ITA_W / 2, ITA_H / 2, -ITA_H / 2, 1, 200);
  }
  MO.setRenderer = function (r) { renderer = r; };
  MO.jikan = function (sunDir, sun, hemi) {
    tanboMizu(sun, hemi);
    if (!rt || !renderer) return;
    aSun.color.copy(sun.color); aSun.intensity = sun.intensity; aSun.position.copy(sunDir).multiplyScalar(100);
    aHemi.color.copy(hemi.color); aHemi.groundColor.copy(hemi.groundColor); aHemi.intensity = hemi.intensity;
    var prevT = renderer.getRenderTarget(), cc = new THREE.Color(), ca = renderer.getClearAlpha();
    renderer.getClearColor(cc);
    var sAuto = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
    renderer.setClearColor(0x8a9a80, 0);
    var C = new V3(0, CEN_Y, 0);
    for (var kt = 0; kt < aTrees.length; kt++) for (var e = 0; e < NE; e++) for (var a = 0; a < NA; a++) {
      for (var t9 = 0; t9 < aTrees.length; t9++) aTrees[t9].visible = kt === t9;
      var az = a * Math.PI * 2 / NA, el = ELS[e] * Math.PI / 180;
      aCam.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(80).add(C);
      aCam.up.set(0, 1, 0); aCam.lookAt(C); aCam.updateMatrixWorld();
      var ey = (e + kt * NE) * PX;
      rt.viewport.set(a * PX, ey, PX, PX); rt.scissor.set(a * PX, ey, PX, PX);
      renderer.setRenderTarget(rt);
      renderer.clear(true, true, false);
      renderer.render(aScene, aCam);
    }
    renderer.setRenderTarget(prevT);
    renderer.setClearColor(cc, ca);
    renderer.shadowMap.autoUpdate = sAuto;
  };
})();
