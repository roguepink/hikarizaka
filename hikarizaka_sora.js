(function () {
  'use strict';
  var S = window.HZ_SORA = {};
  S.JIKAN = {
    asa:      { ten: '#6a9fd8', naka: '#aacbe6', chi: '#f3e2cc', taiyouIro: '#ffd7a0', taiyouK: 0.55, hanChi: '#cfdbe6', hanObi: '#cfdbe6', obiK: 0.0,
                kumoHikari: '#fff4dc', kumoNaka: '#e8ecf4', kumoKage: '#b9c3da', hoshi: 0, kazu: { sekiun: 12, nyuudou: 0, suji: 7, obi: 7 } },
    hiru:     { ten: '#2f74cc', naka: '#6fb0e6', chi: '#d4eef2', taiyouIro: '#ffffff', taiyouK: 0.2, hanChi: '#d4eef2', hanObi: '#d4eef2', obiK: 0.0,
                kumoHikari: '#fffbe6', kumoNaka: '#eef1f8', kumoKage: '#bfc6de', hoshi: 0, kazu: { sekiun: 14, nyuudou: 1, suji: 7, obi: 7 } },
    yuugata:  { ten: '#4e62a8', naka: '#c98d98', chi: '#ffb46a', taiyouIro: '#ff9a50', taiyouK: 0.9, hanChi: '#8a8fb2', hanObi: '#e7a6ad', obiK: 0.8,
                kumoHikari: '#ffd0a0', kumoNaka: '#e9a8a8', kumoKage: '#8c84b0', hoshi: 0, kazu: { sekiun: 12, nyuudou: 0, suji: 8, obi: 7 } },
    tasogare: { ten: '#2c3c7e', naka: '#6b6fa8', chi: '#f0a070', taiyouIro: '#f08a60', taiyouK: 0.7, hanChi: '#6e6f9a', hanObi: '#b48fb2', obiK: 0.7,
                kumoHikari: '#f2a88e', kumoNaka: '#a487a8', kumoKage: '#5e5d8c', hoshi: 0.3, kazu: { sekiun: 10, nyuudou: 0, suji: 8, obi: 7 } },
    yoru:     { ten: '#08122c', naka: '#16285a', chi: '#34507f', taiyouIro: '#9fb4e8', taiyouK: 0.15, hanChi: '#34507f', hanObi: '#34507f', obiK: 0.0,
                kumoHikari: '#5a6c9a', kumoNaka: '#34446e', kumoKage: '#1e2a50', hoshi: 1, kazu: { sekiun: 8, nyuudou: 0, suji: 5, obi: 6 } }
  };
  function rand(seed) { var s = seed | 0; return function () { s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hex(c) { return '#' + c.getHexString(); }
  function mixc(a, b, t) { return new THREE.Color(a).lerp(new THREE.Color(b), t); }
  S.rand = rand;
  var E = S.egaku = {};
  function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, Math.max(r, 0.5), 0, Math.PI * 2); g.fill(); }
  function rgba(h, a) { var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function yawa(g, x, y, r, col, solid) {
    var gr = g.createRadialGradient(x, y, 0, x, y, Math.max(r, 0.5));
    gr.addColorStop(0, rgba(col, 1)); gr.addColorStop(solid, rgba(col, 1)); gr.addColorStop(0.88, rgba(col, 0.35)); gr.addColorStop(1, rgba(col, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, Math.max(r, 0.5), 0, Math.PI * 2); g.fill();
  }
  function moko(g, cs, col, dx, dy, k) { g.fillStyle = col; for (var i = 0; i < cs.length; i++) { var q = cs[i]; circ(g, q[0] + dx, q[1] + dy, q[2] * k); } }
  function osameru(W, H, cs, base) {
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, i, q;
    for (i = 0; i < cs.length; i++) { q = cs[i]; x0 = Math.min(x0, q[0] - q[2]); x1 = Math.max(x1, q[0] + q[2]); y0 = Math.min(y0, q[1] - q[2]); }
    var lo = W * 0.035, hi = W * 0.965, top = H * 0.03, s = 1;
    if (x1 - x0 > hi - lo) s = (hi - lo) / (x1 - x0);
    if (y0 < top) s = Math.min(s, (base - top) / Math.max(1, base - y0));
    if (s < 1) { var mx = (x0 + x1) / 2; for (i = 0; i < cs.length; i++) { q = cs[i]; q[0] = mx + (q[0] - mx) * s; q[1] = base - (base - q[1]) * s; q[2] *= s; } x0 = mx - (mx - x0) * s; x1 = mx + (x1 - mx) * s; }
    var sh = x1 > hi ? hi - x1 : (x0 < lo ? lo - x0 : 0);
    if (sh) for (i = 0; i < cs.length; i++) cs[i][0] += sh;
  }
  function nuruMoko(g, W, H, cs, base, c, L, R, ells) {
    osameru(W, H, cs, base);
    var dx = -L.x * 0.12 - 0.03, dy = L.shita > 0.5 ? 0.14 : -(0.17 + 0.05 * L.gyaku);
    var i, q, k = L.gyaku > 0.5 ? 0.94 : 0.88;
    function ell(e, col, ox, oy, kk2) { g.fillStyle = col; g.beginPath(); g.ellipse(e[0] + ox * e[2], e[1] + oy * e[3], e[2] * kk2, e[3] * kk2, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = c.kage; for (i = 0; i < cs.length; i++) { q = cs[i]; circ(g, q[0], q[1], q[2]); }
    g.globalCompositeOperation = 'source-atop';
    function union(ox, oy, kk2, col) {
      g.fillStyle = col; g.beginPath();
      for (var j = 0; j < cs.length; j++) { var p = cs[j], rr = Math.max(p[2] * kk2, 0.5), cx = p[0] + ox * p[2], cy = p[1] + oy * p[2]; g.moveTo(cx + rr, cy); g.arc(cx, cy, rr, 0, Math.PI * 2); }
      g.fill();
    }
    union(dx * 0.5, dy * 0.5, 0.94, c.naka);
    union(dx, dy, k, c.hikari);
    var gh = H * 0.34, gr = g.createLinearGradient(0, base - gh, 0, base);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.5, c.kage); gr.addColorStop(1, c.kage);
    g.globalAlpha = L.shita > 0.5 ? 0.10 : 0.30; g.fillStyle = gr;
    g.beginPath(); g.rect(0, base - gh, W, gh); g.fill();
    g.globalAlpha = 0.32 * (L.shita > 0.5 ? 0.3 : 1); var gr2 = g.createLinearGradient(0, base - gh * 0.45, 0, base);
    gr2.addColorStop(0, 'rgba(0,0,0,0)'); gr2.addColorStop(1, c.kage); g.fillStyle = gr2; g.fillRect(0, base - gh * 0.45, W, gh * 0.45);
    g.globalAlpha = 1;
    for (var kk = 0; kk < 10; kk++) {
      g.globalAlpha = 0.04 + R() * 0.04; g.fillStyle = R() < 0.5 ? c.hikari : c.naka;
      g.beginPath(); g.ellipse(W * (0.15 + R() * 0.7), base - H * (0.12 + R() * 0.45), W * (0.03 + R() * 0.05), H * (0.02 + R() * 0.04), (R() - 0.5) * 0.6, 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'destination-out';
    g.beginPath(); g.moveTo(0, H);
    var ph = R() * 6, amp = H * 0.026, tilt = (R() - 0.5) * H * 0.10, nb = 5 + Math.floor(R() * 5);
    for (var x = 0; x <= W; x += Math.max(2, W / 120)) { var u = x / W;
      g.lineTo(x, base + tilt * (u - 0.5) + amp * (Math.sin(u * 17 + ph) * 0.5 + Math.sin(u * 41 + ph * 2) * 0.3) + H * 0.016 * Math.abs(Math.sin(u * nb * Math.PI + ph)) - H * 0.008); }
    g.lineTo(W, H); g.closePath(); g.fill();
    g.globalCompositeOperation = 'source-over';
  }
  E.sekiun = function (g, W, H, R, c, L) {
    var base = H * 0.80, cs = [], i, k;
    var nl = 3 + Math.floor(R() * 3);
    var rs = [], xs = [], tot = 0;
    for (k = 0; k < nl; k++) { rs.push(H * (0.07 + 0.25 * Math.pow(R(), 1.3)) * (k === 0 ? 1.1 : 1)); }
    rs[Math.floor(R() * nl)] *= 1.35;
    for (k = 0; k < nl; k++) { xs.push(k ? xs[k - 1] + (rs[k - 1] + rs[k]) * (0.5 + 0.28 * R()) : 0); }
    var span = xs[nl - 1] + rs[0] + rs[nl - 1], x0 = W * 0.5 - span / 2 + rs[0] + (R() - 0.5) * W * 0.12;
    for (k = 0; k < nl; k++) {
      var r = rs[k], x = x0 + xs[k];
      var ly = base - r * (0.78 + 0.14 * R());
      cs.push([x, ly, r]);
      var ns = 5 + Math.floor(R() * 4);
      for (i = 0; i < ns; i++) {
        var a = Math.PI * (1.08 + 0.84 * (i + R() * 0.7) / ns), rr = r * (0.26 + 0.26 * R());
        cs.push([x + Math.cos(a) * r * 0.86, ly + Math.sin(a) * r * 0.80, rr]);
      }
    }
    nuruMoko(g, W, H, cs, base, c, L, R);
  };
  E.nyuudou = function (g, W, H, R, c, L) {
    var base = H * 0.93, topC = H * 0.30, cs = [], i, n = 8, lean = (R() - 0.5) * W * 0.14;
    for (i = 0; i < n; i++) {
      var t = i / (n - 1), y = base - t * (base - topC), hw = W * (0.125 + 0.06 * (1 - t)) * (0.9 + 0.25 * R()), xc = W * 0.5 + lean * Math.pow(t, 1.5);
      cs.push([xc, y, hw * 0.95]);
      for (var s2 = -1; s2 <= 1; s2 += 2) {
        var r = W * (0.065 + 0.055 * R()) * (1.05 - t * 0.2);
        cs.push([xc + s2 * (hw - r * 0.35 + (R() - 0.3) * W * 0.05), y + (R() - 0.5) * H * 0.03, r]);
      }
    }
    var xt = W * 0.5 + lean, Rd = W * 0.16;
    cs.push([xt, topC, Rd * 1.1]);
    for (i = 0; i < 10; i++) {
      var a = Math.PI * (1.0 + (i + R() * 0.5) / 10), rr = W * (0.05 + 0.05 * R());
      cs.push([xt + Math.cos(a) * Rd * (1.0 + 0.08 * R()) * 1.15, topC + Math.sin(a) * Rd * 1.0, rr]);
    }
    for (i = 0; i < 4; i++) { var sg = i % 2 ? 1 : -1; cs.push([xt + sg * Rd * (0.9 + 0.3 * R()), topC + H * (0.03 + 0.12 * R()), W * (0.07 + 0.04 * R())]); }
    nuruMoko(g, W, H, cs, base, c, L, R);
  };
  E.suji = function (g, W, H, R, c, L) {
    var n = 4 + Math.floor(R() * 3), i, k;
    g.lineCap = 'round';
    for (i = 0; i < n; i++) {
      var x0 = W * (0.04 + R() * 0.3), x1 = W * (0.55 + R() * 0.4), y0 = H * (0.25 + R() * 0.5), bend = (R() - 0.5) * H * 0.5, tilt = (R() - 0.5) * H * 0.3, spread = H * (0.03 + R() * 0.05);
      for (k = 0; k < 34; k++) {
        var o = (R() + R() + R() - 1.5) / 1.5 * spread, s0 = R() * 0.25, s1 = 0.75 + R() * 0.25;
        var ax = x0 + (x1 - x0) * s0, bx = x0 + (x1 - x0) * s1;
        g.strokeStyle = R() < 0.35 ? c.naka : c.hikari; g.globalAlpha = 0.05 + R() * 0.09 * (1 - Math.abs(o) / spread * 0.6); g.lineWidth = H * (0.004 + R() * 0.012);
        g.beginPath(); g.moveTo(ax, y0 + o + tilt * s0); g.bezierCurveTo(x0 + (x1 - x0) * 0.4, y0 + bend + o, x0 + (x1 - x0) * 0.7, y0 + bend * 0.4 + tilt * 0.7 + o * 0.7, bx, y0 + tilt * s1 + o * 0.5); g.stroke();
      }
      for (k = 0; k < 5; k++) { g.globalAlpha = 0.10; g.lineWidth = H * 0.006; g.strokeStyle = c.hikari; var hx = x1 + (R() - 0.5) * W * 0.02;
        g.beginPath(); g.moveTo(hx, y0 + tilt); g.quadraticCurveTo(hx + W * 0.025, y0 + tilt - H * 0.05, hx + W * (0.035 + R() * 0.02), y0 + tilt - H * (0.10 + R() * 0.08)); g.stroke(); }
    }
    g.globalAlpha = 1;
    fadeEnds(g, W, H);
  };
  E.obi = function (g, W, H, R, c, L) {
    var n = 16 + Math.floor(R() * 8), i, es = [], y0 = H * (0.52 + R() * 0.06);
    for (i = 0; i < n; i++) es.push([W * (0.04 + R() * 0.92), y0 + (R() - 0.5) * H * 0.10, W * (0.05 + R() * 0.09), H * (0.05 + R() * 0.07)]);
    g.fillStyle = c.kage; es.forEach(function (e) { g.beginPath(); g.ellipse(e[0], e[1], e[2], e[3], 0, 0, Math.PI * 2); g.fill(); });
    g.globalCompositeOperation = 'source-atop';
    var off = L.shita > 0.5 ? 0.35 : -0.45;
    g.fillStyle = c.naka; es.forEach(function (e) { g.beginPath(); g.ellipse(e[0] - L.x * e[2] * 0.06, e[1] + e[3] * off, e[2] * 0.96, e[3] * 0.8, 0, 0, Math.PI * 2); g.fill(); });
    g.globalCompositeOperation = 'destination-out'; g.fillRect(0, y0 + H * 0.05, W, H);
    g.globalCompositeOperation = 'source-over';
    fadeEnds(g, W, H);
    g.globalCompositeOperation = 'destination-in';
    var gv = g.createLinearGradient(0, 0, 0, H); gv.addColorStop(0, 'rgba(0,0,0,0.12)'); gv.addColorStop(0.32, 'rgba(0,0,0,0.42)'); gv.addColorStop(0.5, 'rgba(0,0,0,0.34)'); gv.addColorStop(0.68, 'rgba(0,0,0,0)'); gv.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gv; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  };
  function fadeEnds(g, W, H) {
    g.globalCompositeOperation = 'destination-in';
    var gr = g.createLinearGradient(0, 0, W, 0);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.12, 'rgba(0,0,0,1)'); gr.addColorStop(0.88, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'source-over';
  }
  var KATA = { sekiun: [512, 256, 'sekiun'], nyuudou: [384, 512, 'nyuudou'], suji: [1024, 256, 'suji'], obi: [1024, 128, 'obi'] };
  function skyMat() {
    var U = {
      uTen: { value: new THREE.Color() }, uNaka: { value: new THREE.Color() }, uChi: { value: new THREE.Color() },
      uTaiyouIro: { value: new THREE.Color() }, uTaiyouK: { value: 0.5 }, uSun: { value: new THREE.Vector3(0, 1, 0) },
      uHanChi: { value: new THREE.Color() }, uHanObi: { value: new THREE.Color() }, uObiK: { value: 0 }, uHoshi: { value: 0 }
    };
    var m = new THREE.ShaderMaterial({
      uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: ['#include <common>', '#include <logdepthbuf_pars_vertex>', 'varying vec3 vD;',
        'void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);', '#include <logdepthbuf_vertex>', '}'].join('\n'),
      fragmentShader: ['#include <common>', '#include <logdepthbuf_pars_fragment>',
        'uniform vec3 uTen, uNaka, uChi, uTaiyouIro, uSun, uHanChi, uHanObi; uniform float uTaiyouK, uObiK, uHoshi; varying vec3 vD;',
        'void main(){', '#include <logdepthbuf_fragment>',
        '  vec3 d = normalize(vD); float h = d.y;',
        '  vec3 c = mix(uChi, uNaka, smoothstep(-0.02, 0.24, h));',
        '  c = mix(c, uTen, smoothstep(0.20, 0.90, h));',
        '  c += (uChi - c) * 0.35 * (1.0 - smoothstep(0.0, 0.05, abs(h - 0.015)));',
        '  vec2 sh = normalize(uSun.xz + 1e-5); vec2 dh = normalize(d.xz + 1e-5); float side = dot(dh, sh);',
        '  float near = pow(max(side, 0.0), 3.0) * (1.0 - smoothstep(0.0, 0.45, h));',
        '  c = mix(c, uTaiyouIro, near * uTaiyouK * 0.85);',
        '  float anti = pow(max(-side, 0.0), 1.6);',
        '  c = mix(c, uHanChi, anti * uObiK * (1.0 - smoothstep(0.0, 0.07, h)));',
        '  c = mix(c, uHanObi, anti * uObiK * exp(-pow((h - 0.12) / 0.06, 2.0)) * 0.85);',
        '  if (uHoshi > 0.0 && h > 0.05) { vec3 q = floor(d * 420.0); float s = fract(sin(dot(q, vec3(12.99, 78.23, 37.71))) * 43758.55);',
        '    c += vec3(0.85, 0.9, 1.0) * step(0.9988, s) * uHoshi * smoothstep(0.05, 0.35, h) * (0.5 + 0.5 * fract(s * 91.7)); }',
        '  gl_FragColor = vec4(c, 1.0);', '  #include <colorspace_fragment>', '}'].join('\n')
    });
    return m;
  }
  S.tsukuru = function (o) {
    o = o || {};
    var hankei = o.hankei || 10000, seed = o.tane != null ? o.tane : 7;
    var root = new THREE.Group(); root.name = 'sora';
    var sm = skyMat();
    var dome = new THREE.Mesh(new THREE.SphereGeometry(hankei * 2.5, 48, 24), sm);
    dome.renderOrder = -10; dome.frustumCulled = false; root.add(dome);
    var kumoG = new THREE.Group(); root.add(kumoG);
    var cards = [], P = null, sunDir = new THREE.Vector3(0, 1, 0);
    var bai = o.bairitsu || 1, atlas = document.createElement('canvas'), atex = null, kumoMesh = null;
    function narabe() {
      if (kumoMesh) { kumoG.remove(kumoMesh); kumoMesh.geometry.dispose(); }
      cards = [];
      var R = rand(seed * 7919 + 13), kz = P.kazu || {};
      function put(kind, n, elMin, elMax, wMin, wMax, distK) {
        var K = KATA[kind], a0 = R() * 360;
        for (var i = 0; i < n; i++) {
          var az = a0 + (i + R() * 0.7) * 360 / n, w = wMin + R() * (wMax - wMin);
          var hDeg = w * K[1] / K[0];
          var el = Math.max(elMin + R() * (elMax - elMin), (kind === 'suji' ? 0 : hDeg * 0.32) + 1.2);
          var ar = az * Math.PI / 180, er = el * Math.PI / 180;
          var dir = new THREE.Vector3(Math.sin(ar) * Math.cos(er), Math.sin(er), -Math.cos(ar) * Math.cos(er));
          cards.push({ kind: kind, dir: dir, dist: hankei * distK, wDeg: w, cw: Math.round(K[0] * bai), ch: Math.round(K[1] * bai), tane: Math.floor(R() * 1e9) });
          var cdn = cards[cards.length - 1], r2 = rand(cdn.tane ^ 0x5bd1e995);
          cdn.sy = kind === 'sekiun' ? 0.6 + r2() * 0.5 : (kind === 'nyuudou' ? 0.85 + r2() * 0.3 : 1); cdn.flip = r2() < 0.5;
        }
      }
      put('suji', kz.suji || 0, 16, 48, 40, 75, 1.25);
      put('obi', kz.obi || 0, 0.4, 2.0, 35, 60, 1.15);
      put('sekiun', kz.sekiun || 0, 3, 16, 12, 26, 1.0);
      put('nyuudou', kz.nyuudou || 0, 4, 9, 9, 14, 1.05);
      put('sekiun', Math.round((kz.sekiun || 0) * 0.9), 5, 28, 5, 11, 1.0);
      var kobetsu = bai <= 0.55, AW = kobetsu ? 1024 : 2048, x = 0, y = 0, rowH = 0, PADP = 4;
      cards.forEach(function (cd) { if (x + cd.cw > AW) { x = 0; y += rowH + PADP; rowH = 0; } cd.ax = x; cd.ay = y; x += cd.cw + PADP; rowH = Math.max(rowH, cd.ch); });
      var AH = 1; if (kobetsu) AH = Math.max(128, Math.ceil((y + rowH) / 128) * 128); else while (AH < y + rowH) AH *= 2;
      atlas.width = AW; atlas.height = AH;
      if (atex) atex.dispose();
      atex = new THREE.CanvasTexture(atlas); atex.colorSpace = THREE.SRGBColorSpace; atex.anisotropy = 4;
      var pos = [], uv = [], idx = [], up = new THREE.Vector3(0, 1, 0);
      cards.forEach(function (cd, i) {
        var right = new THREE.Vector3().crossVectors(cd.dir, up).normalize(), uq = new THREE.Vector3().crossVectors(right, cd.dir).normalize();
        var w = 2 * cd.dist * Math.tan(cd.wDeg * Math.PI / 360), h = w * cd.ch / cd.cw * (cd.sy || 1), c = cd.dir.clone().multiplyScalar(cd.dist);
        [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(function (q) { var p2 = c.clone().addScaledVector(right, q[0] * w / 2).addScaledVector(uq, q[1] * h / 2); pos.push(p2.x, p2.y, p2.z); });
        var u0 = cd.ax / AW, u1 = (cd.ax + cd.cw) / AW; if (cd.flip) { var ut = u0; u0 = u1; u1 = ut; }
        var vT = 1 - cd.ay / AH, vB = 1 - (cd.ay + cd.ch) / AH;
        uv.push(u0, vT, u1, vT, u0, vB, u1, vB);
        var k = i * 4; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
      });
      var geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
      kumoMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: atex, transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide, forceSinglePass: true }));
      kumoMesh.renderOrder = -9; kumoMesh.frustumCulled = false; kumoG.add(kumoMesh);
      nuri();
    }
    function nuri() {
      var up = new THREE.Vector3(0, 1, 0), sh = new THREE.Vector3(sunDir.x, 0, sunDir.z).normalize(), g = atlas.getContext('2d');
      g.clearRect(0, 0, atlas.width, atlas.height);
      cards.forEach(function (cd) {
        var right = new THREE.Vector3().crossVectors(cd.dir, up).normalize();
        var dh = new THREE.Vector3(cd.dir.x, 0, cd.dir.z).normalize();
        var L = { x: (cd.flip ? -1 : 1) * Math.max(-1, Math.min(1, sunDir.dot(right) * 1.6)), gyaku: Math.max(0, dh.dot(sh)) * (1 - Math.min(1, Math.max(0, sunDir.y) * 2.2)), shita: sunDir.y < -0.01 ? 1 : 0 };
        var face = Math.max(0, dh.dot(sh));
        var c = { hikari: hex(mixc(P.kumoHikari, P.taiyouIro, face * P.taiyouK * 0.35)), naka: P.kumoNaka, kage: P.kumoKage };
        if (cd.kind === 'obi') { c.kage = hex(mixc(P.kumoKage, P.chi, 0.6)); c.naka = hex(mixc(P.kumoNaka, P.chi, 0.55)); }
        g.save(); g.translate(cd.ax, cd.ay); g.beginPath(); g.rect(0, 0, cd.cw, cd.ch); g.clip();
        E[KATA[cd.kind][2]](g, cd.cw, cd.ch, rand(cd.tane), c, L);
        g.restore();
      });
      atex.needsUpdate = true;
    }
    var api = {
      root: root, dome: dome, kumo: kumoG,
      jikan: function (t, dir) {
        if (typeof t === 'string') P = S.JIKAN[t];
        else {
          var b = S.JIKAN[t.id] || S.JIKAN.hiru, so = t['空'] || {}, kl = t['雲'] || {};
          P = {
            ten: so['天頂'] || b.ten, naka: so['中'] || b.naka, chi: so['地平'] || b.chi, taiyouIro: so['太陽のまわり'] || b.taiyouIro,
            taiyouK: so['まわりの強さ'] != null ? so['まわりの強さ'] : b.taiyouK, hanChi: so['反対の地平'] || b.hanChi, hanObi: so['反対の帯'] || b.hanObi,
            obiK: so['帯の強さ'] != null ? so['帯の強さ'] : b.obiK, hoshi: t['星'] ? 1 : b.hoshi,
            kumoHikari: kl['光の色'] || b.kumoHikari, kumoNaka: kl['中の色'] || b.kumoNaka, kumoKage: kl['影の色'] || b.kumoKage,
            kazu: { sekiun: kl['積雲'] != null ? kl['積雲'] : b.kazu.sekiun, nyuudou: kl['入道雲'] != null ? kl['入道雲'] : b.kazu.nyuudou, suji: kl['すじ雲'] != null ? kl['すじ雲'] : b.kazu.suji, obi: kl['帯'] != null ? kl['帯'] : b.kazu.obi }
          };
        }
        if (dir) sunDir.copy(dir).normalize();
        var U = sm.uniforms;
        U.uTen.value.set(P.ten); U.uNaka.value.set(P.naka); U.uChi.value.set(P.chi); U.uTaiyouIro.value.set(P.taiyouIro); U.uTaiyouK.value = P.taiyouK;
        U.uHanChi.value.set(P.hanChi); U.uHanObi.value.set(P.hanObi); U.uObiK.value = P.obiK; U.uHoshi.value = P.hoshi; U.uSun.value.copy(sunDir);
        narabe();
        return api;
      },
      tane: function (n, ato) { seed = n; if (P && !ato) narabe(); return api; },
      kousin: function (camera) { root.position.copy(camera.position); }
    };
    return api;
  };
  S.IRO = {
    asa:      { kage: '#8b97b8', hikari: '#fff3e6', kageSai: 1.22, kasumiKara: 140, kasumiNagasa: 1600, kasumiMax: 0.70 },
    hiru:     { kage: '#8a93ad', hikari: '#fffaf0', kageSai: 1.25, kasumiKara: 160, kasumiNagasa: 2000, kasumiMax: 0.65 },
    yuugata:  { kage: '#6a5a88', hikari: '#ffe2c4', kageSai: 1.20, kasumiKara: 140, kasumiNagasa: 1500, kasumiMax: 0.70 },
    tasogare: { kage: '#5a5a86', hikari: '#e8d8e8', kageSai: 1.15, kasumiKara: 120, kasumiNagasa: 1300, kasumiMax: 0.72 },
    yoru:     { kage: '#2c3456', hikari: '#b8c4e8', kageSai: 1.10, kasumiKara: 100, kasumiNagasa: 1200, kasumiMax: 0.75 }
  };
  S.KAGE_GLSL = 'vec3 hzSai(vec3 c, float s){ float l = dot(c, vec3(0.299, 0.587, 0.114)); return max(mix(vec3(l), c, s), 0.0); }';
  S.SHIAGE_GLSL = [
    'uniform vec3 uKasumi; uniform float uKasumiKara, uKasumiNagasa, uKasumiMax;',
    'vec3 hzShiage(vec3 col, float D, bool sky){',
    '  if (!sky) { float f = 1.0 - exp(-max(D - uKasumiKara, 0.0) / uKasumiNagasa); col = mix(col, uKasumi, f * uKasumiMax); }',
    '  vec3 e = sqrt(max(col, 0.0)); e = mix(e, e * e * (3.0 - 2.0 * e), 0.30); col = e * e;',
    '  float l = dot(col, vec3(0.299, 0.587, 0.114)); float mx = max(col.r, max(col.g, col.b)), mn = min(col.r, min(col.g, col.b));',
    '  float sat = (mx - mn) / (mx + 1e-4); col = mix(vec3(l), col, 1.0 + 0.28 * (1.0 - sat));',
    '  return max(col, 0.0); }'].join('\n');
})();
