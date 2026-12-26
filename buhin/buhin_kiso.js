(function () {
  'use strict';
  var HZ = window.HZ;
  var BU = HZ.buhin = { defs: {}, mats: null };
  var T = HZ.hina;
  var MOYOU = BU.MOYOU = {
    'なし': { i: 0, m: [1, 1] }, '間知ブロック': { i: 1, m: [0.5, 0.5] }, 'ブロック塀': { i: 2, m: [0.8, 0.4] }, '透かしブロック': { i: 3, m: [0.4, 0.4] },
    'シャッター': { i: 4, m: [1.0, 1.0] }, 'サイディング': { i: 5, m: [0.91, 0.91] }, 'タイル': { i: 6, m: [0.6, 0.6] }, '石垣': { i: 7, m: [1.6, 1.6] },
    'L型コンクリート': { i: 8, m: [1.8, 1.8] }, '板張り': { i: 9, m: [1.2, 1.2] }, '石畳': { i: 10, m: [1.2, 1.2] }, '瓦': { i: 11, m: [0.94, 0.94] },
    'スレート': { i: 12, m: [0.9, 0.9] }, '波板': { i: 13, m: [0.76, 0.76] }, 'コンクリート': { i: 14, m: [3, 3] }, 'モルタル': { i: 15, m: [2.5, 2.5] }
  };
  var MOYOU_HEIKIN = BU.MOYOU_HEIKIN = [];
  function drawMoyou() {
    var S = (HZ.hinshitsu && HZ.hinshitsu.namae === 'sp') ? 256 : 512, cv = document.createElement('canvas'); cv.width = cv.height = S * 4;
    var g = cv.getContext('2d'), R = HZ.rand(55), NU = window.HZ_NURI;
    function tile(i, f) { g.save(); g.translate((i % 4) * S, Math.floor(i / 4) * S); g.beginPath(); g.rect(0, 0, S, S); g.clip(); f(g); g.restore(); }
    function base(c) { g.fillStyle = c; g.fillRect(0, 0, S, S); }
    function speck(n, a) { }
    function nuri(name, o) { return NU && NU[name] ? function () { base('#f2f0ea'); NU[name](g, S, R, o); return true; } : null; }
    var NUR = { 2: nuri('block'), 3: nuri('block', { sukashi: true }), 11: nuri('kawara'), 14: nuri('concrete'), 15: nuri('morutaru') };
    var tile0 = tile;
    tile = function (i, f) { if (NUR[i]) { try { tile0(i, NUR[i]); return; } catch (e) { console.warn('手で塗った模様', i, e); } } tile0(i, f); };
    tile(0, function () { base('#ffffff'); });
    tile(1, function () {
      base('#f2efe8'); g.strokeStyle = 'rgba(70,64,56,0.30)'; g.lineWidth = S / 80;
      for (var k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * S / 2, 0); g.lineTo(k * S / 2 + S, S); g.moveTo(k * S / 2 + S, 0); g.lineTo(k * S / 2, S); g.stroke(); }
      speck(500, 0.08); g.fillStyle = 'rgba(70,90,60,0.12)'; g.fillRect(0, S * 0.85, S, S * 0.15);
    });
    tile(2, function () {
      base('#f0eee8'); g.fillStyle = 'rgba(90,86,80,0.5)';
      for (var r = 0; r < 2; r++) { g.fillRect(0, r * S / 2 - 3, S, 6); for (var c = 0; c < 2; c++) g.fillRect(c * S / 2 + (r % 2) * S / 4 - 3, r * S / 2, 6, S / 2); }
      speck(400, 0.07);
    });
    tile(3, function () {
      base('#efece6'); g.fillStyle = 'rgba(60,60,60,0.75)';
      for (var k = 0; k < 4; k++) { g.beginPath(); g.arc(S / 2 + Math.cos(k * Math.PI / 2) * S * 0.16, S / 2 + Math.sin(k * Math.PI / 2) * S * 0.16, S * 0.13, 0, Math.PI * 2); g.fill(); }
      g.strokeStyle = 'rgba(90,86,80,0.5)'; g.lineWidth = 6; g.strokeRect(0, 0, S, S);
    });
    tile(4, function () { base('#e4e6e7'); for (var y = 0; y < S; y += 14) { g.fillStyle = 'rgba(80,86,90,0.45)'; g.fillRect(0, y, S, 3); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(0, y + 3, S, 2); } speck(300, 0.06); });
    tile(5, function () { base('#f2f0ea'); for (var y = 0; y < S; y += S / 2) { g.fillStyle = 'rgba(80,80,80,0.28)'; g.fillRect(0, y, S, 3); } g.fillStyle = 'rgba(80,80,80,0.18)'; g.fillRect(S * 0.5, 0, 2, S); });
    tile(6, function () { base('#f1ece4'); g.fillStyle = 'rgba(90,80,70,0.35)'; for (var k = 0; k < 4; k++) { g.fillRect(0, k * S / 4, S, 3); g.fillRect(k * S / 4, 0, 3, S); } speck(300, 0.06); });
    tile(7, function () {
      base('#e9e5dc');
      for (var k = 0; k < 18; k++) { g.fillStyle = 'rgba(' + (200 + R() * 40 | 0) + ',' + (195 + R() * 40 | 0) + ',' + (185 + R() * 40 | 0) + ',1)'; var x = R() * S, y = R() * S, w = 40 + R() * 60, h = 30 + R() * 40; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(60,56,50,0.5)'; g.lineWidth = 4; g.strokeRect(x, y, w, h); }
    });
    tile(8, function () { base('#eeece6'); g.fillStyle = 'rgba(90,90,90,0.25)'; g.fillRect(0, S / 3, S, 3); g.fillRect(0, 2 * S / 3, S, 3); g.fillStyle = 'rgba(70,70,70,0.4)'; [[0.25, 0.17], [0.75, 0.17], [0.25, 0.5], [0.75, 0.5], [0.25, 0.83], [0.75, 0.83]].forEach(function (p) { g.beginPath(); g.arc(p[0] * S, p[1] * S, 5, 0, 7); g.fill(); }); speck(300, 0.05); });
    tile(9, function () { base('#efe9df'); for (var x = 0; x < S; x += S / 6) { g.fillStyle = 'rgba(60,50,40,0.35)'; g.fillRect(x, 0, 3, S); } speck(400, 0.08); });
    tile(10, function () { base('#ece8e0'); g.strokeStyle = 'rgba(80,76,70,0.45)'; g.lineWidth = 5; for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) g.strokeRect(c * S / 3 + (r % 2) * 20, r * S / 3, S / 3, S / 3); });
    tile(11, function () { base('#f0f0f0'); for (var y = 0; y < S; y += S / 4) { var gr = g.createLinearGradient(0, y, 0, y + S / 4); gr.addColorStop(0, 'rgba(255,255,255,0.5)'); gr.addColorStop(0.8, 'rgba(0,0,0,0.1)'); gr.addColorStop(1, 'rgba(0,0,0,0.45)'); g.fillStyle = gr; g.fillRect(0, y, S, S / 4); } for (var x = 0; x < S; x += S / 4) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x, 0, 3, S); } });
    tile(12, function () { base('#f2f2f2'); for (var y = 0; y < S; y += S / 6) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, y, S, 3); for (var x = (y / (S / 6)) % 2 ? S / 8 : 0; x < S; x += S / 4) g.fillRect(x, y, 2, S / 6); } });
    tile(13, function () { for (var x = 0; x < S; x++) { var v = 225 + 25 * Math.sin(x / S * Math.PI * 8); g.fillStyle = 'rgb(' + (v | 0) + ',' + (v | 0) + ',' + (v | 0) + ')'; g.fillRect(x, 0, 1, S); } });
    tile(14, function () { base('#f0eeea'); speck(800, 0.06); g.fillStyle = 'rgba(80,80,80,0.12)'; g.fillRect(0, S * 0.9, S, S * 0.1); });
    tile(15, function () { base('#f2efe9'); speck(1200, 0.07); g.strokeStyle = 'rgba(90,85,80,0.18)'; g.lineWidth = 2; g.beginPath(); g.moveTo(S * 0.2, S * 0.1); g.lineTo(S * 0.35, S * 0.4); g.lineTo(S * 0.3, S * 0.7); g.stroke(); });
    try {
      var sm = document.createElement('canvas'); sm.width = sm.height = 4; var g2 = sm.getContext('2d');
      g2.imageSmoothingQuality = 'high'; g2.drawImage(cv, 0, 0, 4, 4);
      var px = g2.getImageData(0, 0, 4, 4).data;
      for (var q = 0; q < 16; q++) { var cc = new THREE.Color(); cc.setRGB(px[q * 4] / 255, px[q * 4 + 1] / 255, px[q * 4 + 2] / 255, THREE.SRGBColorSpace); MOYOU_HEIKIN[q] = new THREE.Vector3(cc.r, cc.g, cc.b); }
    } catch (e) { for (var q2 = 0; q2 < 16; q2++) MOYOU_HEIKIN[q2] = new THREE.Vector3(0.85, 0.85, 0.85); }
    var t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    return t;
  }
  function moyouMat(base) {
    var m = base;
    var prev = m.onBeforeCompile;
    var tiles = [], sizes = [];
    Object.keys(MOYOU).forEach(function (k) { var d = MOYOU[k]; tiles[d.i] = new THREE.Vector4((d.i % 4) / 4, 1 - (Math.floor(d.i / 4) + 1) / 4, 0.25, 0.25); sizes[d.i] = new THREE.Vector2(d.m[0], d.m[1]); });
    m.onBeforeCompile = function (sh) {
      prev(sh);
      sh.uniforms.uTiles = { value: tiles }; sh.uniforms.uTileM = { value: sizes }; sh.uniforms.uTileAvg = { value: MOYOU_HEIKIN };
      sh.fragmentShader = 'uniform vec4 uTiles[16]; uniform vec2 uTileM[16]; uniform vec3 uTileAvg[16];\n' + sh.fragmentShader.replace('#include <map_fragment>', [
        '#ifdef USE_MAP',
        '{ int ti = int(vHik.x > 0.5 ? 0.0 : floor(vHik.y * 16.0 + 0.5)); ti = clamp(ti, 0, 15);',
        '  vec4 rc = uTiles[ti]; vec2 tm = uTileM[ti]; vec3 av = uTileAvg[ti];',
        '  vec2 tu = vMapUv / tm; vec2 f = fract(tu); vec2 auv = rc.xy + (0.004 + f * 0.992) * rc.zw;',
        '  vec4 tx = textureGrad(map, auv, dFdx(tu) * rc.zw, dFdy(tu) * rc.zw);',
        '  tx.rgb = mix(tx.rgb, av, smoothstep(12.0, 45.0, length(vWp - cameraPosition)));',
        '  diffuseColor *= tx; }',
        '#endif'].join('\n'));
    };
    m.customProgramCacheKey = function () { return 'hz1moyou'; };
    return m;
  }
  BU.makeMats = function () {
    var P = HZ.hikari.patch;
    var atlas = drawMoyou();
    var mats = {
      kabe: moyouMat(P(new THREE.MeshLambertMaterial({ vertexColors: true, map: atlas }))),
      kabe2: moyouMat(P(new THREE.MeshLambertMaterial({ vertexColors: true, map: atlas, side: THREE.DoubleSide }))),
      usui: P(new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide })),
      ami: P(new THREE.MeshLambertMaterial({ vertexColors: true, map: amiTex(), alphaTest: 0.35, side: THREE.DoubleSide })),
      moji: P(new THREE.MeshLambertMaterial({ vertexColors: true, map: null, transparent: false, alphaTest: 0.3 }))
    };
    mats.ami.userData.amiTex = true;
    mats.ami.alphaToCoverage = true;
    mats.kabe2.customProgramCacheKey = function () { return 'hz1moyou2'; };
    BU.mats = mats;
    return mats;
  };
  function amiTex() {
    function draw(sz, lw, solid) {
      var cv = document.createElement('canvas'); cv.width = cv.height = sz; var g = cv.getContext('2d');
      if (solid) { g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(0, 0, sz, sz); return cv; }
      var k = sz / 64;
      g.strokeStyle = '#ffffff'; g.lineWidth = lw; g.beginPath();
      g.moveTo(0, 0); g.lineTo(sz, sz); g.moveTo(sz, 0); g.lineTo(0, sz); g.stroke();
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, sz, Math.max(1.2, 2 * k)); g.fillRect(0, 0, Math.max(1.2, 2 * k), sz);
      return cv;
    }
    var cv0 = draw(64, 1.7, false), mips = [cv0, draw(32, 1.25, false), draw(16, 1.1, false), draw(8, 0, true), draw(4, 0, true), draw(2, 0, true), draw(1, 0, true)];
    var t = new THREE.CanvasTexture(cv0); t.mipmaps = mips; t.generateMipmaps = false; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(7, 7); return t;
  }
  function Katachi() { this.c = {}; this.n = 0; }
  BU.Katachi = Katachi;
  function cat(K, name) { return K.c[name] || (K.c[name] = { p: [], n: [], c: [], h: [], uv: [] }); }
  var _n3 = new THREE.Matrix3();
  Katachi.prototype.add = function (geom, m, cl, o) {
    o = o || {};
    var kind0 = o.kind != null ? o.kind : 4;
    if (this.dan === 'C' && (kind0 === 8 || (kind0 === 9 && HZ.hinshitsu && HZ.hinshitsu.namae === 'sp'))) return;
    var mname = o.mat || 'kabe';
    if (mname === 'kabe' && (kind0 === 8 || kind0 === 9) && !o.kage && this.betsu !== false) mname = 'kabe3';
    var C = cat(this, mname), P = geom.attributes.position.array, N = geom.attributes.normal.array, UV = geom.attributes.uv ? geom.attributes.uv.array : null;
    _n3.getNormalMatrix(m);
    var e = m.elements, ne = _n3.elements;
    var kumi = o.kumi || 0, tane = o.tane != null ? o.tane : 0, kind = kind0;
    if (!kumi && o.moyou) tane = (MOYOU[o.moyou] ? MOYOU[o.moyou].i : 0) / 16;
    var sx = Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]), sy = Math.sqrt(e[4] * e[4] + e[5] * e[5] + e[6] * e[6]), sz = Math.sqrt(e[8] * e[8] + e[9] * e[9] + e[10] * e[10]);
    var madoUv = kind === 9 && geom === T.plane && !o.moyou && o.mat !== 'ami' && o.heya !== false && Math.abs(e[5]) > 0.9 * sy;
    var madoW = Math.round(sx * 10), madoH = Math.round(sy * 10);
    if (madoW < 1 || madoH < 1) madoUv = false;
    var dropT = null;
    if (BU.SOKO_NASHI !== false && !o.soko && HZ.chikei && HZ.chikei.H && P.length >= 9) {
      for (var t = 0; t < P.length / 9; t++) {
        var q = t * 9, nx0 = N[q], ny0 = N[q + 1], nz0 = N[q + 2];
        var ay0 = ne[1] * nx0 + ne[4] * ny0 + ne[7] * nz0;
        if (ay0 > -0.5) continue;
        var l0 = Math.sqrt((ne[0] * nx0 + ne[3] * ny0 + ne[6] * nz0) * (ne[0] * nx0 + ne[3] * ny0 + ne[6] * nz0) + ay0 * ay0 + (ne[2] * nx0 + ne[5] * ny0 + ne[8] * nz0) * (ne[2] * nx0 + ne[5] * ny0 + ne[8] * nz0)) || 1;
        if (ay0 / l0 > -0.95) continue;
        var wy0 = 0, wx0 = 0, wz0 = 0, hi = -1e9;
        for (var u = 0; u < 3; u++) {
          var xx = P[q + u * 3], yy = P[q + u * 3 + 1], zz = P[q + u * 3 + 2];
          var wyy = e[1] * xx + e[5] * yy + e[9] * zz + e[13]; wx0 += e[0] * xx + e[4] * yy + e[8] * zz + e[12]; wz0 += e[2] * xx + e[6] * yy + e[10] * zz + e[14];
          if (wyy > hi) hi = wyy;
        }
        if (hi <= HZ.chikei.H(wx0 / 3, wz0 / 3) + 0.12) { if (!dropT) dropT = {}; dropT[t] = 1; }
      }
    }
    var nDrop = 0;
    for (var i = 0, vi = 0; i < P.length; i += 3, vi++) {
      if (dropT && dropT[(i / 9) | 0]) { if (i % 9 === 0) nDrop++; continue; }
      var x = P[i], y = P[i + 1], z = P[i + 2];
      var wx = e[0] * x + e[4] * y + e[8] * z + e[12], wy = e[1] * x + e[5] * y + e[9] * z + e[13], wz = e[2] * x + e[6] * y + e[10] * z + e[14];
      C.p.push(wx, wy, wz);
      var nx = N[i], ny = N[i + 1], nz = N[i + 2];
      var ax = ne[0] * nx + ne[3] * ny + ne[6] * nz, ay = ne[1] * nx + ne[4] * ny + ne[7] * nz, az = ne[2] * nx + ne[5] * ny + ne[8] * nz, l = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
      ax /= l; ay /= l; az /= l;
      C.n.push(ax, ay, az); C.c.push(cl.r, cl.g, cl.b); C.h.push(kumi, tane, kind);
      if (o.uvRect && UV) { C.uv.push(o.uvRect[0] + UV[vi * 2] * o.uvRect[2], o.uvRect[1] + UV[vi * 2 + 1] * o.uvRect[3]); }
      else if (madoUv && UV) {
        C.uv.push(madoW + Math.min(0.999, Math.max(0.001, UV[vi * 2])), madoH + Math.min(0.999, Math.max(0.001, UV[vi * 2 + 1])));
      }
      else if (o.uvLocal && UV) {
        C.uv.push(UV[vi * 2] * o.uvLocal[0], UV[vi * 2 + 1] * o.uvLocal[1]);
      }
      else if (o.moyou || o.mat === 'ami') {
        var ux, vy;
        if (Math.abs(ay) > 0.7) { ux = wx; vy = wz; } else if (Math.abs(ax) > Math.abs(az)) { ux = wz; vy = wy; } else { ux = wx; vy = wy; }
        C.uv.push(ux, vy);
      } else C.uv.push(0, 0);
    }
    this.n += P.length / 3 - nDrop * 3; BU.sokoKazu = (BU.sokoKazu || 0) + nDrop;
  };
  Katachi.prototype.ireru = function (name, d) {
    if (name === 'kabe3' && this.betsu === false) name = 'kabe';
    var C = cat(this, name);
    function push(dst, src) { for (var i = 0; i < src.length; i++) dst.push(src[i]); }
    push(C.p, d.p); push(C.n, d.n); push(C.c, d.c); push(C.h, d.h); push(C.uv, d.uv);
    this.n += d.p.length / 3;
  };
  BU.CHIISAKU = true;
  function packGeom(C) {
    var g = new THREE.BufferGeometry(), n = C.p.length / 3, i;
    g.setAttribute('position', new THREE.Float32BufferAttribute(C.p, 3));
    if (!BU.CHIISAKU) {
      g.setAttribute('normal', new THREE.Float32BufferAttribute(C.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C.c, 3));
      g.setAttribute('hikari', new THREE.Float32BufferAttribute(C.h, 3));
    } else {
      var N8 = new Int8Array(n * 3), C8 = new Uint8Array(n * 3), H8 = new Uint8Array(n * 3);
      for (i = 0; i < n * 3; i++) { N8[i] = Math.max(-127, Math.min(127, Math.round(C.n[i] * 127))); C8[i] = Math.max(0, Math.min(255, Math.round(C.c[i] * 255))); }
      for (i = 0; i < n; i++) {
        H8[i * 3] = Math.round(C.h[i * 3]); var t = C.h[i * 3 + 1];
        H8[i * 3 + 1] = Math.max(2, Math.min(255, Math.round(t * 255))) * (t > 0.0001 ? 1 : 0);
        H8[i * 3 + 2] = Math.round(C.h[i * 3 + 2]);
      }
      g.setAttribute('normal', new THREE.BufferAttribute(N8, 3, true)); g.setAttribute('color', new THREE.BufferAttribute(C8, 3, true));
      g.setAttribute('hikari', new THREE.BufferAttribute(H8, 3, false));
    }
    g.setAttribute('uv', new THREE.Float32BufferAttribute(C.uv, 2));
    g.computeBoundingSphere(); g.computeBoundingBox();
    if (BU.CHIISAKU && BU.SOREKA !== false && HZ.hinshitsu && HZ.hinshitsu.namae === 'sp') indexGeom(g);
    return g;
  }
  BU.packGeom = packGeom;
  function indexGeom(g) {
    var A = g.attributes, n = A.position.count; if (n < 12) return;
    var pu = new Uint32Array(A.position.array.buffer), uu = new Uint32Array(A.uv.array.buffer), nb = A.normal.array, cb = A.color.array, hb = A.hikari.array;
    var size = 1; while (size < n * 2) size <<= 1;
    var tab = new Int32Array(size).fill(-1), map = new Uint32Array(n), keep = [], i, u = 0, mask = size - 1;
    for (i = 0; i < n; i++) {
      var i3 = i * 3, i2 = i * 2;
      var h = Math.imul(pu[i3], 0x9E3779B1) ^ Math.imul(pu[i3 + 1] + 0x7F4A7C15 | 0, 0x85EBCA6B) ^ Math.imul(pu[i3 + 2] + 0x165667B1 | 0, 0xC2B2AE35);
      h = Math.imul(h ^ uu[i2], 0x27D4EB2F) ^ Math.imul(h >>> 15 ^ uu[i2 + 1], 0x165667B1);
      h ^= (nb[i3] & 255) | (nb[i3 + 1] & 255) << 8 | (nb[i3 + 2] & 255) << 16 | (cb[i3] & 255) << 24; h = Math.imul(h ^ h >>> 13, 0x85EBCA6B);
      h ^= (cb[i3 + 1]) | cb[i3 + 2] << 8 | hb[i3] << 16 | hb[i3 + 1] << 24; h = Math.imul(h ^ h >>> 16, 0xC2B2AE35); h ^= hb[i3 + 2] * 0x9E3779B1; h = (h ^ h >>> 15) & mask;
      var s;
      for (;;) {
        s = tab[h];
        if (s < 0) { tab[h] = i; map[i] = u++; keep.push(i); break; }
        var s3 = s * 3, s2 = s * 2;
        if (pu[s3] === pu[i3] && pu[s3 + 1] === pu[i3 + 1] && pu[s3 + 2] === pu[i3 + 2] && uu[s2] === uu[i2] && uu[s2 + 1] === uu[i2 + 1] &&
          nb[s3] === nb[i3] && nb[s3 + 1] === nb[i3 + 1] && nb[s3 + 2] === nb[i3 + 2] && cb[s3] === cb[i3] && cb[s3 + 1] === cb[i3 + 1] && cb[s3 + 2] === cb[i3 + 2] &&
          hb[s3] === hb[i3] && hb[s3 + 1] === hb[i3 + 1] && hb[s3 + 2] === hb[i3 + 2]) { map[i] = map[s]; break; }
        h = (h + 1) & mask;
      }
    }
    if (u > n * 0.9) return;
    var P2 = new Float32Array(u * 3), U2 = new Float32Array(u * 2), N2 = new Int8Array(u * 3), C2 = new Uint8Array(u * 3), H2 = new Uint8Array(u * 3), P0 = A.position.array, U0 = A.uv.array, j, k;
    for (j = 0; j < u; j++) {
      k = keep[j]; P2[j * 3] = P0[k * 3]; P2[j * 3 + 1] = P0[k * 3 + 1]; P2[j * 3 + 2] = P0[k * 3 + 2]; U2[j * 2] = U0[k * 2]; U2[j * 2 + 1] = U0[k * 2 + 1];
      N2[j * 3] = nb[k * 3]; N2[j * 3 + 1] = nb[k * 3 + 1]; N2[j * 3 + 2] = nb[k * 3 + 2]; C2[j * 3] = cb[k * 3]; C2[j * 3 + 1] = cb[k * 3 + 1]; C2[j * 3 + 2] = cb[k * 3 + 2];
      H2[j * 3] = hb[k * 3]; H2[j * 3 + 1] = hb[k * 3 + 1]; H2[j * 3 + 2] = hb[k * 3 + 2];
    }
    var idx = u < 65535 ? new Uint16Array(n) : new Uint32Array(n);
    for (i = 0; i < n; i++) idx[i] = map[i];
    g.setAttribute('position', new THREE.BufferAttribute(P2, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U2, 2));
    g.setAttribute('normal', new THREE.BufferAttribute(N2, 3, true)); g.setAttribute('color', new THREE.BufferAttribute(C2, 3, true)); g.setAttribute('hikari', new THREE.BufferAttribute(H2, 3, false));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  BU.sutesasu = function (g) {
    Object.keys(g.attributes).forEach(function (k) {
      var a = g.attributes[k]; a.hzBytes = a.array.byteLength;
      a.onUpload(function () { this.array = null; });
    });
    if (g.index && g.index.array) { var ix = g.index; ix.hzBytes = ix.array.byteLength; ix.onUpload(function () { this.array = null; }); }
  };
  BU.BUNKATSU_MIN = 30000; BU.BUNKATSU_MIN_KAGE = 20000; BU.BUNKATSU_CHIISAI = 1000;
  function bunkatsu(C, T, kage) {
    var P = C.p, nT = Math.floor(P.length / 9), i, t, v; if (BU.BUNKATSU_T) T = BU.BUNKATSU_T;
    if (BU.BUNKATSU === false || !T || nT < (kage ? BU.BUNKATSU_MIN_KAGE : BU.BUNKATSU_MIN) || C.uv.length !== P.length / 3 * 2 || C.n.length !== P.length || C.c.length !== P.length || C.h.length !== P.length) return [C];
    var x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (i = 0; i < P.length; i += 3) { var x = P[i], z = P[i + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; }
    if (Math.max(x1 - x0, z1 - z0) <= T * 1.1) return [C];
    var ids = {}, cnt = [], gid = new Int32Array(nT);
    for (t = 0; t < nT; t++) {
      var q = t * 9, key = Math.floor((P[q] + P[q + 3] + P[q + 6]) / 3 / T) + ',' + Math.floor((P[q + 2] + P[q + 5] + P[q + 8]) / 3 / T);
      var id = ids[key]; if (id === undefined) { id = ids[key] = cnt.length; cnt.push(0); }
      gid[t] = id; cnt[id]++;
    }
    if (cnt.length < 2) return [C];
    var slot = [], nSlot = 0, restN = 0, restSlot = -1;
    for (i = 0; i < cnt.length; i++) { if (cnt[i] >= BU.BUNKATSU_CHIISAI) slot.push(nSlot++); else { restN += cnt[i]; slot.push(-1); } }
    if (restN) restSlot = nSlot++;
    if (nSlot < 2) return [C];
    var out = [], fill = [], sz = [];
    for (i = 0; i < nSlot; i++) { var nn = i === restSlot ? restN : cnt[slot.indexOf(i)]; sz.push(nn); fill.push(0); out.push({ p: new Float32Array(nn * 9), n: new Float32Array(nn * 9), c: new Float32Array(nn * 9), h: new Float32Array(nn * 9), uv: new Float32Array(nn * 6) }); }
    for (t = 0; t < nT; t++) {
      var sl = slot[gid[t]]; if (sl < 0) sl = restSlot;
      var D = out[sl], o = fill[sl]++, q9 = t * 9, o9 = o * 9;
      for (v = 0; v < 9; v++) { D.p[o9 + v] = P[q9 + v]; D.n[o9 + v] = C.n[q9 + v]; D.c[o9 + v] = C.c[q9 + v]; D.h[o9 + v] = C.h[q9 + v]; }
      for (v = 0; v < 6; v++) D.uv[o * 6 + v] = C.uv[t * 6 + v];
    }
    C.p = C.n = C.c = C.h = C.uv = [];
    return out;
  }
  Katachi.prototype.meshes = function (mats, cast) {
    var out = [];
    for (var k in this.c) {
      var C = this.c[k]; if (!C.p.length) continue;
      var pieces = bunkatsu(C, this.bunkatsu, cast !== false && (k === 'kabe' || k === 'kabe2'));
      for (var pi = 0; pi < pieces.length; pi++) {
        var g = packGeom(pieces[pi]);
        var me = new THREE.Mesh(g, mats[k] || mats.kabe);
        me.castShadow = cast !== false && (k === 'kabe' || k === 'kabe2'); me.receiveShadow = !(HZ.VSM && (k === 'ami' || k === 'usui')); me.userData.cat = k;
        out.push(me);
      }
    }
    this.c = {};
    return out;
  };
  var MJ = BU.moji = { rect: {}, tex: null };
  BU.makeMoji = function (S) {
    var M = S.moji['字'], F = S.moji['書体'] || {};
    var items = [];
    Object.keys(M).forEach(function (id) {
      var d = M[id], txt = HZ.sekkei.moji(S, 'moji:' + id); if (!txt) return;
      var tate = !!d['縦'], w = tate ? 128 : Math.min(1024, 96 + txt.length * 96), h = tate ? Math.min(900, 120 + txt.length * 110) : (d['下'] ? 200 : 128);
      if (tate && txt.length >= 8) { w = Math.round(w * 1.5); h = Math.round(h * 1.5); }
      items.push({ id: id, d: d, txt: txt, tate: tate, w: w, h: h });
    });
    items.sort(function (a, b) { return b.h - a.h || b.w - a.w; });
    function pack(W) {
      var sk = [{ x: 0, y: 8, w: 16 }, { x: 16, y: 0, w: W - 16 }], out = {}, afure = [], used = 0;
      items.forEach(function (it) {
        var iw = it.w + 8, ih = it.h + 8, best = -1, by = 1e9, bx = 0;
        for (var i = 0; i < sk.length; i++) {
          var x = sk[i].x; if (x + iw > W) continue;
          var y = 0, wl = iw, j = i;
          while (wl > 0 && j < sk.length) { if (sk[j].y > y) y = sk[j].y; wl -= sk[j].w; j++; }
          if (wl > 0 || y + ih > W) continue;
          if (y < by) { by = y; best = i; bx = x; }
        }
        if (best < 0) { afure.push(it.id); return; }
        out[it.id] = [bx, by]; if (by + it.h > used) used = by + it.h;
        var ns = [], x0 = bx, x1 = bx + iw;
        sk.forEach(function (sg) {
          var e = sg.x + sg.w;
          if (e <= x0 || sg.x >= x1) { ns.push(sg); return; }
          if (sg.x < x0) ns.push({ x: sg.x, y: sg.y, w: x0 - sg.x });
          if (e > x1) ns.push({ x: x1, y: sg.y, w: e - x1 });
        });
        ns.push({ x: x0, y: by + ih, w: iw }); ns.sort(function (a, b) { return a.x - b.x; }); sk = ns;
      });
      return { pos: out, afure: afure, used: used };
    }
    var W = 2048, P = pack(W);
    if (P.afure.length) { W = 4096; P = pack(W); }
    if (P.afure.length && window.HZ_MOJI_ZENBU) { var moto = items.map(function (it) { return [it.w, it.h]; }); for (var k = 0.96; k > 0.6 && P.afure.length; k -= 0.04) { items.forEach(function (it, i) { it.w = Math.round(moto[i][0] * k); it.h = Math.round(moto[i][1] * k); }); P = pack(W); } MJ.chiisaku = k + 0.04; }
    var H = 256; while (H < P.used) H *= 2; H = Math.min(H, W);
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, 8, 8);
    items.forEach(function (it) {
      var p = P.pos[it.id]; if (!p) return;
      var d = it.d, c = d['色'] || ['#ffffff', '#222222'];
      HZ.kanbanDraw(g, p[0], p[1], it.w, it.h, it.txt, { bg: c[0], fg: c[1], sen: !!d['線'], tate: it.tate, font: F[d['書体']] || F['ゴシック'], sub: d['下'] ? HZ.sekkei.moji(S, d['下']) : null });
      MJ.rect[it.id] = [p[0] / W, 1 - (p[1] + it.h) / H, it.w / W, it.h / H, it.w / it.h];
    });
    MJ.ookisa = W; MJ.takasa = H; MJ.afure = P.afure;
    if (P.afure.length) console.warn('字の束に入らない字', P.afure.length, P.afure.join(','));
    if (W > 2048 && HZ.hinshitsu && HZ.hinshitsu.namae === 'sp') { var cv2 = document.createElement('canvas'); cv2.width = W / 2; cv2.height = Math.max(128, H / 2); cv2.getContext('2d').drawImage(cv, 0, 0, cv2.width, cv2.height); cv = cv2; }
    var t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    MJ.tex = t;
    if (BU.mats) { BU.mats.moji.map = t; BU.mats.moji.needsUpdate = true; }
    return t;
  };
  HZ.kanbanDraw = function (g, x, y, W, H, text, o) {
    g.save(); g.translate(x, y);
    g.fillStyle = o.bg || '#ffffff'; g.fillRect(0, 0, W, H);
    g.fillStyle = o.fg || '#222'; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (o.sen) {
      var tt = String(text), nn = tt.length, cs = o.tate ? Math.min(W * 0.72, (H * 0.9) / nn) : Math.min(H * 0.62, (W * 0.9) / nn), cxx, cyy;
      g.fillStyle = o.fg || '#222'; g.lineCap = 'round'; g.lineJoin = 'round';
      var bez = function (p0, c1, c2, p3, w0, w1) {
        var N = 12, px = p0[0], py = p0[1], i, t, u, x, y;
        for (i = 1; i <= N; i++) {
          t = i / N; u = 1 - t; x = u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p3[0]; y = u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p3[1];
          g.strokeStyle = o.fg || '#222'; g.lineWidth = Math.max(1.2, w0 + (w1 - w0) * (i - 0.5) / N); g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke(); px = x; py = y;
        }
      };
      for (var ci = 0; ci < nn; ci++) {
        var code = tt.charCodeAt(ci); if (tt[ci] === ' ' || tt[ci] === '\u3000') continue;
        cxx = o.tate ? W / 2 : W / 2 + (ci - (nn - 1) / 2) * cs; cyy = o.tate ? H * 0.05 + cs * (ci + 0.5) + (H * 0.9 - cs * nn) / 2 : H / 2;
        var r1 = ((code * 7919) % 97) / 97, r2 = ((code * 104729) % 89) / 89, r3 = ((code * 1299709) % 83) / 83, r4 = ((code * 15485863 + ci * 31) % 79) / 79, r5 = ((code * 32452843 + ci * 17) % 73) / 73;
        var k = cs * 0.36, w = Math.max(2, cs * (0.075 + r4 * 0.06)), sg = r1 > 0.5 ? 1 : -1, fl = r5 > 0.62 ? -1 : 1;
        var wl = 0.45 + r2 * 0.4, tilt = (r3 - 0.5) * 0.5, ph = 0.8 + r4 * 0.35;
        bez([cxx - k * wl, cyy - k * (0.4 + tilt)], [cxx - k * wl * 0.4, cyy - k * ph], [cxx + k * 0.1, cyy - k * (0.05 + r1 * 0.2)], [cxx + k * (wl + 0.1), cyy - k * (0.5 - tilt * 0.6 + r2 * 0.15)], w * 0.55, w);
        bez([cxx + fl * k * (0.45 + r2 * 0.25), cyy + k * 0.2], [cxx + fl * k * 0.5 * sg, cyy + k * 0.75], [cxx - fl * k * (0.1 + r1 * 0.3), cyy + k * 0.45], [cxx - fl * k * (0.55 + r3 * 0.3), cyy + k * (0.8 + r4 * 0.15)], w, w * 0.25);
        var dp = r3 * 3 + r5 * 0.9;
        if (r4 > 0.2) {
          var dx, dy;
          if (dp < 1) { dx = -k * (0.85 + r2 * 0.1); dy = k * (r1 > 0.5 ? 0.35 : -0.05); }
          else if (dp < 2) { dx = k * (0.85 + r2 * 0.1); dy = k * (r1 > 0.5 ? 0.0 : -0.95); }
          else { dx = k * (r1 - 0.5) * 0.9; dy = -k * 1.12; }
          g.beginPath(); g.arc(cxx + dx, cyy + dy, w * (0.6 + r5 * 0.35), 0, 6.2832); g.fill();
        }
      }
      g.restore(); return;
    }
    var font = o.font || HZ.FONT_G, wt = '700';
    if (o.tate) {
      var n = text.length, fs = Math.min(W * 0.72, (H * 0.9) / n);
      g.font = wt + ' ' + fs + 'px ' + font;
      for (var i = 0; i < n; i++) g.fillText(text[i], W / 2, H * 0.05 + fs * (i + 0.5) + (H * 0.9 - fs * n) / 2);
    } else {
      var fs2 = H * (o.sub ? 0.46 : 0.62);
      g.font = wt + ' ' + fs2 + 'px ' + font;
      var tw = g.measureText(text).width, maxw = W * 0.9; if (tw > maxw) { fs2 *= maxw / tw; g.font = wt + ' ' + fs2 + 'px ' + font; }
      g.fillText(text, W / 2, o.sub ? H * 0.38 : H / 2 + fs2 * 0.04);
      if (o.sub) { g.font = '500 ' + (H * 0.18) + 'px ' + font; g.fillText(o.sub, W / 2, H * 0.8); }
    }
    g.restore();
  };
  BU.touroku = function (name, def) { def.name = name; BU.defs[name] = def; return def; };
  BU.def = function (name) { return BU.defs[name] || BU.defs['箱']; };
  BU.kimari = function (row, name, dflt) {
    var out = {}, k;
    for (k in (dflt || {})) out[k] = dflt[k];
    var b = row._basho && HZ.S.basho[row._basho], K = b && b['部品の決まり'] && b['部品の決まり'][name];
    if (K) for (k in K) out[k] = K[k];
    for (k in row) out[k] = row[k];
    return out;
  };
  BU.muki = function (deg) { return (deg || 0) * Math.PI / 180; };
  BU.ichi = function (row) {
    function mid(v) { return Array.isArray(v) ? (v[0] + v[1]) / 2 : v; }
    if (row.x != null && row.z != null) return [mid(row.x), mid(row.z)];
    if (row['線']) { var L = row['線'], a = L[0], b = L[L.length - 1]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
    if (row['敷地'] && row.x != null) return [row.x, row.z];
    return [0, 0];
  };
  BU.jimen = function (row, x, z) { return row['地面'] != null ? row['地面'] : HZ.chikei.H(x, z); };
  var _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _ax = new THREE.Vector3(0, 1, 0), _m = new THREE.Matrix4();
  function col(c) { return typeof c === 'string' ? HZ.col(c) : c; }
  function Ctx(K, row) { this.K = K; this.row = row; this.glows = BU._glows; }
  BU.Ctx = Ctx;
  Ctx.prototype.col = col;
  Ctx.prototype.waku = function (x, y, z, rot) { return new Waku(this, x, y, z, rot); };
  Ctx.prototype.mati = function (m, geom, cl, o) { this.K.add(geom, m, col(cl), o); };
  var _d = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
  Ctx.prototype.bou = function (a, b, t, cl, o) {
    _d.subVectors(b, a); var L = _d.length(); if (L < 1e-4) return;
    _q.setFromUnitVectors(_up, _d.multiplyScalar(1 / L)); _m.compose(a, _q, _s.set(t, L, t));
    this.K.add(T.box, _m, col(cl), o || { kind: 8 });
  };
  BU.fuyu = function () { return !!(HZ.S && HZ.S.fuyu); };
  BU.kareki = function (ctx, W, R, o) {
    var x = o.x || 0, z = o.z || 0, y = o.y || 0, H = o.H, cr = o.cr, d = o.d || 0.36, bark = o.bark || '#6e5644', n = o.eda || 5, hk = o.houki ? 1 : 0;
    var bark2 = HZ.yuragi ? HZ.yuragi(bark, 0.7, 0.05) : bark, kind = { kind: 7 };
    W.geo(T.cyl8, x, y, z, d, H * (hk ? 0.42 : 0.38), d, bark, kind);
    var p0y = y + H * (hk ? 0.38 : 0.34);
    for (var b = 0; b < n; b++) {
      var a = b / n * Math.PI * 2 + R() * 0.8, rr = cr * (hk ? 0.42 : 0.62) * (0.8 + R() * 0.35), ey = y + H * (hk ? 0.72 : 0.6) * (0.9 + R() * 0.18);
      var c = Math.cos(a), sn = Math.sin(a), ex = x + c * rr, ez = z + sn * rr;
      var p0 = W.pt(x, p0y + R() * H * 0.06, z), p1 = W.pt(ex, ey, ez);
      ctx.bou(p0, p1, d * 0.42, bark, kind);
      for (var m = 0; m < 3; m++) {
        var a2 = a + (m - 1) * (0.55 + R() * 0.3), l2 = cr * (hk ? 0.42 : 0.4) * (0.75 + R() * 0.4), up = H * (hk ? 0.2 : 0.12) * (0.7 + R() * 0.6);
        var mx = ex + Math.cos(a2) * l2, mz = ez + Math.sin(a2) * l2, my = ey + up;
        var q1 = W.pt(mx, my, mz);
        ctx.bou(p1, q1, d * 0.2, bark2, kind);
        if (!o.full) continue;
        for (var t = 0; t < 2; t++) {
          var a3 = a2 + (t ? 0.5 : -0.5) + (R() - 0.5) * 0.4, l3 = cr * 0.22 * (0.7 + R() * 0.6);
          ctx.bou(q1, W.pt(mx + Math.cos(a3) * l3, my + H * 0.07 * (0.5 + R()), mz + Math.sin(a3) * l3), d * 0.09, bark2, kind);
        }
      }
    }
  };
  Ctx.prototype.glow = function (p, size, cl, kumi) { var c = col(cl || '#ffe9b0'); BU._glows.push(p.x, p.y, p.z, c.r, c.g, c.b, size || 1, kumi || 3); };
  BU._tamari = {};
  Ctx.prototype.tamari = function (p, r, cl, kumi) {
    var k = Math.round(p.x * 4) + ',' + Math.round(p.z * 4);
    if (!BU._tamari[k]) BU._tamariN = (BU._tamariN || 0) + 1;
    var c = col(cl || '#ffe2b0'); BU._tamari[k] = [p.x, p.y, p.z, r || 3, c.r, c.g, c.b, kumi || 3];
  };
  BU._tokei = {};
  Ctx.prototype.tokei = function (c, yaw, hourLen, minLen, cl, w) {
    var k = Math.round(c.x * 4) + ',' + Math.round(c.y * 4) + ',' + Math.round(c.z * 4);
    BU._tokei[k] = { x: c.x, y: c.y, z: c.z, yaw: yaw || 0, h: hourLen || 0.27, m: minLen || 0.42, c: cl || '#222a30', w: w || 0.04 };
  };
  Ctx.prototype.moji = function (id, w, m, o) {
    if (typeof id === 'string' && id.indexOf('moji:') === 0) id = id.slice(5);
    var r = MJ.rect[id]; if (!r) return;
    var h = w / r[4], mm = m.clone().multiply(new THREE.Matrix4().makeScale(w, h, 1));
    this.K.add(T.plane, mm, HZ.col('#ffffff'), { mat: 'moji', kind: 10, uvRect: r, kumi: (o && o.kumi != null) ? o.kumi : 5 });
  };
  Ctx.prototype.mojiTate = function (id) { if (id && id.indexOf('moji:') === 0) id = id.slice(5); var r = MJ.rect[id]; return r ? r[4] : 1; };
  function Waku(ctx, x, y, z, rot) {
    this.ctx = ctx; this.K = ctx.K;
    this.F = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(_ax, rot || 0), new THREE.Vector3(1, 1, 1));
  }
  BU.Waku = Waku;
  Waku.prototype.mat = function (lx, ly, lz, sx, sy, sz, rot) {
    _q.setFromAxisAngle(_ax, rot || 0); _p.set(lx, ly, lz); _s.set(sx, sy, sz); _m.compose(_p, _q, _s);
    return new THREE.Matrix4().multiplyMatrices(this.F, _m);
  };
  Waku.prototype.pt = function (lx, ly, lz) { return new THREE.Vector3(lx, ly, lz).applyMatrix4(this.F); };
  Waku.prototype.box = function (lx, ly, lz, sx, sy, sz, cl, o) {
    var m = this.mat(lx, ly, lz, sx, sy, sz, o && o.rot);
    this.K.add(T.box, m, col(cl), o); return m;
  };
  Waku.prototype.geo = function (geom, lx, ly, lz, sx, sy, sz, cl, o) {
    var m = this.mat(lx, ly, lz, sx, sy, sz, o && o.rot);
    if (o && o.rx) m.multiply(new THREE.Matrix4().makeRotationX(o.rx));
    if (o && o.rz) m.multiply(new THREE.Matrix4().makeRotationZ(o.rz));
    this.K.add(geom, m, col(cl), o); return m;
  };
  Waku.prototype.men = function (face, d, u, v, w, h, cl, o) {
    var lx, lz, rot;
    if (face === 'f') { lx = u; lz = d; rot = 0; } else if (face === 'b') { lx = -u; lz = -d; rot = Math.PI; }
    else if (face === 'r') { lx = d; lz = -u; rot = Math.PI / 2; } else { lx = -d; lz = u; rot = -Math.PI / 2; }
    var m = this.mat(lx, v + h / 2, lz, w, h, 1, rot);
    this.K.add(T.plane, m, col(cl), o); return m;
  };
  Waku.prototype.yane = function (kind, lx, ly, lz, L, D, h, cl, o) {
    o = o || {}; var nk = o.noki != null ? o.noki : 0.6, oo = { kind: 5, moyou: o.moyou };
    if (kind === '陸') { this.box(lx, ly, lz, L + 0.1, 0.5, D + 0.1, cl, { kind: 5 }); return; }
    if (kind === '片流れ') {
      var m = this.mat(lx, ly, lz, L + nk * 2, 1, D + nk * 2);
      this.K.add(HZ.hina.katanagare, m.multiply(new THREE.Matrix4().makeScale(1, h, 1)), col(cl), oo); return;
    }
    var g = kind === '寄棟' ? T.hip(Math.min(0.45, D / L * 0.5)) : kind === '入母屋' ? T.hip(Math.min(0.3, D / L * 0.3)) : T.gable;
    this.geo(g, lx, ly, lz, L + nk * 2, h, D + nk * 2, cl, oo);
  };
  BU.Ctx.Waku = Waku;
  HZ.hina.katanagare = (function () {
    var p = [-0.5, 0, 0.5, 0.5, 0, 0.5, 0.5, 1, -0.5, -0.5, 0, 0.5, 0.5, 1, -0.5, -0.5, 1, -0.5,
      -0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5,
      -0.5, 0, -0.5, -0.5, 0, 0.5, -0.5, 1, -0.5, 0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 1, -0.5,
      0.5, 0, -0.5, -0.5, 0, -0.5, -0.5, 1, -0.5, 0.5, 0, -0.5, -0.5, 1, -0.5, 0.5, 1, -0.5];
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals();
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2));
    return g;
  })();
  [T.gable].forEach(function (g) { if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); });
  var hip0 = T.hip;
  T.hip = function (k) { var g = hip0(k); if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; };
  [T.ball, T.ball0].forEach(function (g) { if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); });
  BU.oku = function (K, row, level) {
    var def = BU.def(row['部品']), fn = def[level] || (level === 'A' ? def.B : level === 'C' ? (def.C || def.B) : def.B);
    if (!fn) return;
    try { fn(new Ctx(K, row), row); } catch (e) { console.error('部品', row['部品'], row.id, e); }
  };
  BU._glows = [];
})();
