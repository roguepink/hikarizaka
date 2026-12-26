(function () {
  'use strict';
  var HZ = window.HZ = window.HZ || {};
  HZ.ss = function (a, b, x) { var t = (x - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
  HZ.mix = function (a, b, t) { return a + (b - a) * t; };
  HZ.clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  HZ.rand = function (seed) {
    var a = seed | 0;
    return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  };
  function hash2(ix, iz) {
    var h = Math.imul(ix | 0, 374761393) + Math.imul(iz | 0, 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h = h ^ (h >>> 16);
    return (h >>> 0) / 4294967296;
  }
  HZ.hash2 = hash2;
  HZ.noise = function (x, z) {
    var ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz;
    var ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
    var a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
    return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
  };
  HZ.fbm = function (x, z, o) {
    var s = 0, a = 0.5, f = 1, n = o || 4;
    for (var i = 0; i < n; i++) { s += a * HZ.noise(x * f + i * 17.3, z * f - i * 9.1); f *= 2.03; a *= 0.5; }
    return s;
  };
  var colCache = {};
  HZ.col = function (hex) { return colCache[hex] || (colCache[hex] = new THREE.Color(hex)); };
  HZ.yuragi = function (hex, r, amt) {
    var c = HZ.col(hex).clone(), k = 1 + (r - 0.5) * 2 * (amt || 0.06);
    c.r = Math.min(1, c.r * k); c.g = Math.min(1, c.g * k); c.b = Math.min(1, c.b * k);
    return c;
  };
  var T = HZ.hina = {};
  T.box = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();
  T.box.translate(0, 0.5, 0);
  T.plane = new THREE.PlaneGeometry(1, 1).toNonIndexed();
  T.cyl8 = new THREE.CylinderGeometry(0.5, 0.5, 1, 8).toNonIndexed(); T.cyl8.translate(0, 0.5, 0);
  T.cyl16 = new THREE.CylinderGeometry(0.5, 0.5, 1, 16).toNonIndexed(); T.cyl16.translate(0, 0.5, 0);
  T.cyl24 = new THREE.CylinderGeometry(0.5, 0.5, 1, 24).toNonIndexed(); T.cyl24.translate(0, 0.5, 0);
  T.cone8 = new THREE.CylinderGeometry(0, 0.5, 1, 8).toNonIndexed(); T.cone8.translate(0, 0.5, 0);
  T.taper = new THREE.CylinderGeometry(0.36, 0.5, 1, 20).toNonIndexed(); T.taper.translate(0, 0.5, 0);
  T.ball = new THREE.IcosahedronGeometry(0.5, 1).toNonIndexed();
  T.ball0 = new THREE.IcosahedronGeometry(0.5, 0).toNonIndexed();
  [T.ball, T.ball0].forEach(function (g) {
    var p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3();
    for (var i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
  });
  T.half = new THREE.CylinderGeometry(0.5, 0.5, 1, 14, 1, true, 0, Math.PI).toNonIndexed();
  T.half.rotateZ(Math.PI / 2);
  T.gable = (function () {
    var p = [
      -0.5, 0, 0.5, 0.5, 0, 0.5, 0.5, 1, 0, -0.5, 0, 0.5, 0.5, 1, 0, -0.5, 1, 0,
      0.5, 0, -0.5, -0.5, 0, -0.5, -0.5, 1, 0, 0.5, 0, -0.5, -0.5, 1, 0, 0.5, 1, 0,
      -0.5, 0, -0.5, -0.5, 0, 0.5, -0.5, 1, 0,
      0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 1, 0,
      -0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5
    ];
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g;
  })();
  var hipCache = {};
  T.hip = function (k) {
    k = Math.round(k * 20) / 20;
    if (hipCache[k]) return hipCache[k];
    var a = -0.5 + k, b = 0.5 - k;
    var p = [
      -0.5, 0, 0.5, 0.5, 0, 0.5, b, 1, 0, -0.5, 0, 0.5, b, 1, 0, a, 1, 0,
      0.5, 0, -0.5, -0.5, 0, -0.5, a, 1, 0, 0.5, 0, -0.5, a, 1, 0, b, 1, 0,
      -0.5, 0, -0.5, -0.5, 0, 0.5, a, 1, 0,
      0.5, 0, 0.5, 0.5, 0, -0.5, b, 1, 0,
      -0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5
    ];
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals();
    return (hipCache[k] = g);
  };
  var _m = new THREE.Matrix4(), _n3 = new THREE.Matrix3(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _ax = new THREE.Vector3(0, 1, 0);
  function Kumi() { this.c = {}; this.sen = []; }
  HZ.Kumi = Kumi;
  Kumi.prototype.cat = function (name) { return this.c[name] || (this.c[name] = { p: [], n: [], c: [], c2: [], c3: [] }); };
  var KURAI = new THREE.Color('#1d273d');
  Kumi.prototype.add = function (cat, geom, m, col, col2, col3) {
    var C = this.cat(cat), P = geom.attributes.position.array, N = geom.attributes.normal.array;
    _n3.getNormalMatrix(m);
    var e = m.elements, ne = _n3.elements;
    var r = col.r, g = col.g, b = col.b, c2 = col2 || col, r2 = c2.r, g2 = c2.g, b2 = c2.b;
    var c3 = col3;
    if (!c3) {
      if (cat === 'mado') {
        var lit = (c2.r + c2.g) > 1.0, hh = HZ.hash2(Math.round(e[12] * 3) + Math.round(e[13] * 7), Math.round(e[14] * 3));
        c3 = lit && hh < 0.03 && !this.kurai ? c2 : KURAI;
      } else c3 = c2;
    }
    var r3 = c3.r, g3 = c3.g, b3 = c3.b;
    for (var i = 0; i < P.length; i += 3) {
      var x = P[i], y = P[i + 1], z = P[i + 2];
      C.p.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]);
      var nx = N[i], ny = N[i + 1], nz = N[i + 2];
      var ax = ne[0] * nx + ne[3] * ny + ne[6] * nz, ay = ne[1] * nx + ne[4] * ny + ne[7] * nz, az = ne[2] * nx + ne[5] * ny + ne[8] * nz;
      var l = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
      C.n.push(ax / l, ay / l, az / l);
      C.c.push(r, g, b); C.c2.push(r2, g2, b2); C.c3.push(r3, g3, b3);
    }
  };
  var CORN = [[-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], [-0.5, 1, -0.5], [0.5, 1, -0.5], [0.5, 1, 0.5], [-0.5, 1, 0.5]];
  var EDG = [0, 1, 1, 2, 2, 3, 3, 0, 4, 5, 5, 6, 6, 7, 7, 4, 0, 4, 1, 5, 2, 6, 3, 7];
  Kumi.prototype.fuchi = function (m) {
    var e = m.elements, w = [];
    for (var i = 0; i < 8; i++) { var x = CORN[i][0], y = CORN[i][1], z = CORN[i][2]; w.push([e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]); }
    for (var k = 0; k < EDG.length; k++) { var q = w[EDG[k]]; this.sen.push(q[0], q[1], q[2]); }
  };
  Kumi.prototype.mesh = function (cat, mat) {
    var C = this.c[cat]; if (!C || !C.p.length) return null;
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(C.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(C.n, 3));
    var a1 = new THREE.Float32BufferAttribute(C.c, 3), a2 = new THREE.Float32BufferAttribute(C.c2, 3);
    g.setAttribute('color', a1);
    g.userData.iro = { hiru: a1, yoru: a2, yoru2: new THREE.Float32BufferAttribute(C.c3, 3) };
    g.computeBoundingSphere();
    var me = new THREE.Mesh(g, mat);
    return me;
  };
  function Waku(kumi, x, y, z, rot) {
    this.k = kumi; this.F = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(_ax, rot || 0), new THREE.Vector3(1, 1, 1));
  }
  HZ.Waku = Waku;
  Waku.prototype.mat = function (lx, ly, lz, sx, sy, sz, rot) {
    _q.setFromAxisAngle(_ax, rot || 0); _p.set(lx, ly, lz); _s.set(sx, sy, sz);
    _m.compose(_p, _q, _s);
    return new THREE.Matrix4().multiplyMatrices(this.F, _m);
  };
  Waku.prototype.pt = function (lx, ly, lz) { return new THREE.Vector3(lx, ly, lz).applyMatrix4(this.F); };
  Waku.prototype.box = function (cat, lx, ly, lz, sx, sy, sz, col, opt) {
    var m = this.mat(lx, ly, lz, sx, sy, sz, opt && opt.rot);
    this.k.add(cat, HZ.hina.box, m, typeof col === 'string' ? HZ.col(col) : col, opt && opt.yoru ? (typeof opt.yoru === 'string' ? HZ.col(opt.yoru) : opt.yoru) : null);
    if (opt && opt.sen) this.k.fuchi(m);
    return m;
  };
  Waku.prototype.geo = function (cat, geom, lx, ly, lz, sx, sy, sz, col, opt) {
    var m = this.mat(lx, ly, lz, sx, sy, sz, opt && opt.rot);
    if (opt && opt.rx) { m.multiply(new THREE.Matrix4().makeRotationX(opt.rx)); }
    if (opt && opt.rz) { m.multiply(new THREE.Matrix4().makeRotationZ(opt.rz)); }
    this.k.add(cat, geom, m, typeof col === 'string' ? HZ.col(col) : col, opt && opt.yoru ? (typeof opt.yoru === 'string' ? HZ.col(opt.yoru) : opt.yoru) : null);
    return m;
  };
  Waku.prototype.men = function (cat, face, d, u, v, w, h, col, col2, col3) {
    var lx, lz, rot;
    if (face === 'f') { lx = u; lz = d; rot = 0; }
    else if (face === 'b') { lx = -u; lz = -d; rot = Math.PI; }
    else if (face === 'r') { lx = d; lz = -u; rot = Math.PI / 2; }
    else { lx = -d; lz = u; rot = -Math.PI / 2; }
    _q.setFromAxisAngle(_ax, rot); _p.set(lx, v + h / 2, lz); _s.set(w, h, 1);
    _m.compose(_p, _q, _s);
    var m = new THREE.Matrix4().multiplyMatrices(this.F, _m);
    this.k.add(cat, HZ.hina.plane, m, typeof col === 'string' ? HZ.col(col) : col, col2 ? (typeof col2 === 'string' ? HZ.col(col2) : col2) : null, col3 ? (typeof col3 === 'string' ? HZ.col(col3) : col3) : null);
  };
  HZ.FONT_G = '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif';
  HZ.FONT_M = '"Hiragino Mincho ProN", "Yu Mincho", serif';
  HZ.kanbanTex = function (text, o) {
    o = o || {};
    var W = o.w || 512, H = o.h || 128, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    if (o.bg !== 'none') { g.fillStyle = o.bg || '#ffffff'; g.fillRect(0, 0, W, H); }
    if (o.fuchi) { g.strokeStyle = o.fuchi; g.lineWidth = Math.max(4, H * 0.06); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, W - g.lineWidth, H - g.lineWidth); }
    g.fillStyle = o.fg || '#222';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    var font = o.font || HZ.FONT_G, wt = o.weight || '700';
    if (o.tate) {
      var n = text.length, fs = Math.min(W * 0.72, (H * 0.9) / n) * (o.size || 1);
      g.font = wt + ' ' + fs + 'px ' + font;
      for (var i = 0; i < n; i++) g.fillText(text[i], W / 2, H * 0.05 + fs * (i + 0.5) + (H * 0.9 - fs * n) / 2);
    } else {
      var fs2 = H * (o.sub ? 0.5 : 0.66) * (o.size || 1);
      g.font = wt + ' ' + fs2 + 'px ' + font;
      var tw = g.measureText(text).width, maxw = W * 0.9;
      if (tw > maxw) { fs2 *= maxw / tw; g.font = wt + ' ' + fs2 + 'px ' + font; }
      g.fillText(text, W / 2, o.sub ? H * 0.4 : H / 2 + fs2 * 0.04);
      if (o.sub) {
        var fs3 = H * 0.2; g.font = '500 ' + fs3 + 'px ' + font; g.fillStyle = o.subfg || o.fg || '#222';
        g.fillText(o.sub, W / 2, H * 0.8);
      }
    }
    var t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  };
  HZ.kanban = function (text, w, h, o) {
    var tex = HZ.kanbanTex(text, o);
    var mat = new THREE.MeshLambertMaterial({ map: tex, transparent: !!(o && o.bg === 'none'), alphaTest: o && o.bg === 'none' ? 0.3 : 0 });
    if (o && o.hikaru) { mat.emissive = new THREE.Color('#ffffff'); mat.emissiveMap = tex; mat.emissiveIntensity = 0; mat.userData.hikaru = o.hikaru; }
    var me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    me.userData.kanban = text;
    return me;
  };
})();
