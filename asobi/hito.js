(function () {
  'use strict';
  var HZ = window.HZ, HT = HZ.asobiHito = {};
  var NMAX = 26;
  function teSagasu(T, B, sd, P) {
    var J = B.joints, D = B.D, s = D.s, S = new T.Vector3(sd * J.S[0], J.S[1], 0), e0 = new T.Vector3(sd * 0.02, -J.E, -0.012);
    var w0 = new T.Vector3(sd * (D.SH + 0.01 * s) - sd * 0.004, S.y - D.ARM * 0.92 - 0.04 * s, 0.04 * s + 0.004).sub(S);
    var qU = new T.Quaternion(), qL = new T.Quaternion(), eu = new T.Euler(), E = new T.Vector3(), h = new T.Vector3(), ax = new T.Vector3();
    function te(a, b, c) { eu.set(-a, 0, sd * b, 'YXZ'); qU.setFromEuler(eu); E.copy(e0).applyQuaternion(qU).add(S); ax.set(1, 0, 0).applyQuaternion(qU); qL.setFromAxisAngle(ax, -c); return h.copy(w0).applyQuaternion(qU).add(S).sub(E).applyQuaternion(qL).add(E); }
    var best = null, bd = 1e9, a, b, c, st = [0.22, 0.17, 0.24], ce = null, k;
    for (a = -0.8; a <= 1.9; a += st[0]) for (b = -0.75; b <= 0.75; b += st[1]) for (c = 0.05; c <= 2.35; c += st[2]) { var d = te(a, b, c).distanceToSquared(P) + b * b * 0.0008; if (d < bd) { bd = d; best = [a, b, c]; } }
    for (k = 0; k < 5; k++) { st = [st[0] / 2, st[1] / 2, st[2] / 2]; ce = best.slice(); for (a = -1; a <= 1; a++) for (b = -1; b <= 1; b++) for (c = -1; c <= 1; c++) { var q = [ce[0] + a * st[0], ce[1] + b * st[1], Math.max(0.03, Math.min(2.45, ce[2] + c * st[2]))], d2 = te(q[0], q[1], q[2]).distanceToSquared(P) + q[1] * q[1] * 0.0008; if (d2 < bd) { bd = d2; best = q; } } }
    return { arm: best, te: te(best[0], best[1], best[2]).clone(), zure: Math.sqrt(te(best[0], best[1], best[2]).distanceToSquared(P)) };
  }
  var VERT = [
    'attribute vec4 aN; attribute vec4 aC;',
    'uniform vec4 uP[' + NMAX + ']; uniform vec4 uM[' + NMAX + ']; uniform vec4 uTip[' + NMAX + ']; uniform vec4 uAx[' + NMAX + ']; uniform float uT;',
    'varying vec3 vC; varying vec3 vN; varying vec3 vW; varying float vH;',
    '#include <common>', '#include <logdepthbuf_pars_vertex>',
    'vec3 rot(vec3 v, vec3 k, float a){ float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }',
    'void main(){',
    '  int id = int(aN.w * 127.0 + 0.5); float part = floor(aC.w * 255.0 + 0.5); vec4 P = uP[id], M = uM[id];',
    '  vec3 p = position, n = normalize(aN.xyz);',
    '  if (part > 7.5 && part < 8.5) { float a = uT * uTip[id].w; p = rot(p - uTip[id].xyz, uAx[id].xyz, a) + uTip[id].xyz; n = rot(n, uAx[id].xyz, a); }',
    '  if (part > 6.5 && part < 7.5) { float a = sin(uT * 0.55 + M.x * 1.7) * 0.10 * M.z + sin(uT * 0.21 + M.x) * 0.16 * M.z; float c = cos(a), s = sin(a); p.xz = vec2(c * p.x + s * p.z, -s * p.x + c * p.z); n.xz = vec2(c * n.x + s * n.z, -s * n.x + c * n.z); float b = sin(uT * 0.8 + M.x * 2.3) * 0.03 * M.z; p.z += (p.y - M.w) * b; }',
    '  float hh = p.y * p.y * 0.35 + p.y * 0.2;',
    '  p.x += sin(uT * 0.62 + M.x) * 0.022 * M.y * hh; p.z += sin(uT * 0.47 + M.x * 1.3) * 0.026 * M.y * hh; p.y += sin(uT * 1.5 + M.x) * 0.0025 * clamp(p.y, 0.0, 1.0);',
    '  float cy = cos(P.w), sy = sin(P.w); vec3 w = vec3(cy * p.x + sy * p.z + P.x, p.y + P.y, -sy * p.x + cy * p.z + P.z);',
    '  vN = vec3(cy * n.x + sy * n.z, n.y, -sy * n.x + cy * n.z); vC = aC.rgb * aC.rgb; vW = w; vH = p.y;',
    '  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);', '  #include <logdepthbuf_vertex>', '}'].join('\n');
  var FRAG = [
    'uniform vec3 uSun; uniform vec3 uKageIro; uniform vec3 uHikariIro; uniform float uTaiyou; uniform float uYoru; uniform vec3 uHi; uniform float uHiK; uniform float uT;',
    'varying vec3 vC; varying vec3 vN; varying vec3 vW; varying float vH;', '#include <common>', '#include <logdepthbuf_pars_fragment>',
    'void main(){', '  #include <logdepthbuf_fragment>',
    '  vec3 N = normalize(vN); float d = dot(N, uSun) * 0.5 + 0.5; float lit = smoothstep(0.44, 0.52, d) * (uTaiyou > 0.0001 ? 1.0 : 0.0);',
    '  vec3 col = mix(vC * uKageIro * mix(0.9, 1.08, N.y * 0.5 + 0.5) * 1.05, vC * uHikariIro, lit);',
    '  vec3 L = uHi - vW; float dd = length(L); float f = clamp(dot(N, L / dd) * 0.62 + 0.38, 0.0, 1.0) * uHiK / (1.0 + dd * dd * 0.022) * (1.0 - smoothstep(4.5, 9.0, dd)) * (0.94 + 0.06 * sin(uT * 9.0) * sin(uT * 5.3));',
    '  col += vC * vec3(1.0, 0.5, 0.18) * f;',
    '  gl_FragColor = vec4(col, 1.0);', '  #include <colorspace_fragment>', '}'].join('\n');
  HT.tsukuru = function (T, ROOT, DH, O) {
    var A2 = window.OBRA_avatar2, L = DH['並び'], HK = HZ.hikari.U, list = [], tris = 0;
    var pos = [], nor = [], colr = [], fp = [], fn = [], fc = [], fu = [], sp = [], su = [], sk = [], hy = O.y(O.hi.x, O.hi.z);
    var uP = [], uM = [], uTip = [], uAx = [], i; for (i = 0; i < NMAX; i++) { uP.push(new T.Vector4()); uM.push(new T.Vector4()); uTip.push(new T.Vector4()); uAx.push(new T.Vector4(0, 0, 1, 0)); }
    var CELL = O.sp ? 128 : 256, CO = 4, faces = [], atl = document.createElement('canvas');
    var cW = new T.Color();
    function put(geo, id, part, hex) {
      var g = geo.index ? geo.toNonIndexed() : geo, P = g.attributes.position.array, N = g.attributes.normal.array, c = new T.Color(hex), n = P.length / 3;
      for (var k = 0; k < n; k++) { pos.push(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]); nor.push(N[k * 3], N[k * 3 + 1], N[k * 3 + 2], id); colr.push(c.r, c.g, c.b, part); }
      tris += n / 3; if (g !== geo) g.dispose(); geo.dispose();
    }
    function bou(a, b, r1, r2, id, part, hex, seg) { var d = new T.Vector3().subVectors(b, a), len = d.length(), g = new T.CylinderGeometry(r2, r1, len, seg || 5, 1); g.applyMatrix4(new T.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()), new T.Vector3(1, 1, 1))); put(g, id, part, hex); }
    function toku(g, m) { g.applyMatrix4(m); return g; }
    L.slice(0, NMAX).forEach(function (h, id) {
      var LK = A2.copy(A2.LOOKS[0]), base = null; A2.LOOKS.forEach(function (q) { if (q.name === h['見本']) base = q; }); if (base) LK = A2.copy(base);
      var F = h['服'] || {}; Object.keys(F).forEach(function (k) { LK[k] = F[k]; });
      var B = A2.build(T, LK, { lod: true }), D = B.D, s = D.s, J = B.joints, V = function (x, y, z) { return new T.Vector3(x, y, z); };
      var y = O.y(h.x, h.z, h['地面'] == null ? null : h['地面'] + 0.3), yaw = Math.atan2(h['見る'][0] - h.x, h['見る'][1] - h.z), sh = h['ようす'], Lp, Rp, tip = null, dir = null;
      var ch = D.NECK - 0.2 * s;
      if (sh === '餅を焼く') {
        var far = Math.hypot(h['見る'][0] - h.x, h['見る'][1] - h.z); tip = V(h['先のずれ'] || 0, (h['先の高さ'] || 0.62), far - 0.24);
        Rp = V(-0.085 * s, D.HIP + 0.13 * s, 0.17 * s); dir = tip.clone().sub(Rp).normalize(); Lp = Rp.clone().addScaledVector(dir, 0.27 * s);
      } else if (sh === '手をかざす') { Lp = V(0.12 * s, ch - 0.06 * s, 0.34 * s); Rp = V(-0.12 * s, ch - 0.06 * s, 0.34 * s); }
      else if (sh === '手を合わせる') { Lp = V(0.02 * s, ch + 0.02 * s, 0.2 * s); Rp = V(-0.02 * s, ch + 0.02 * s, 0.2 * s); }
      else if (sh === '話す') { Lp = V((D.SH + 0.02) * 1.0, D.HIP + 0.02 * s, 0.07 * s); Rp = V(-0.13 * s, ch, 0.27 * s); }
      else if (sh === '指さす') { Lp = V((D.SH + 0.02) * 1.0, D.HIP + 0.02 * s, 0.07 * s); Rp = V(-0.2 * s, ch + 0.12 * s, 0.36 * s); }
      else if (sh === '甘酒') { Lp = V(0.055 * s, ch - 0.02 * s, 0.2 * s); Rp = V(-0.055 * s, ch - 0.02 * s, 0.2 * s); }
      else if (sh === '見張り') { Rp = V(-0.24 * s, D.HIP + 0.14 * s, 0.2 * s); Lp = V((D.SH + 0.02) * 1.0, D.HIP + 0.0 * s, 0.06 * s); }
      else if (sh === '羽子板') { Rp = V(-0.21 * s, ch - 0.02 * s, 0.26 * s); Lp = V(0.17 * s, ch - 0.1 * s, 0.22 * s); }
      else if (sh === 'しゃがむ') { Lp = V(0.1 * s, D.HIP - 0.02, 0.22 * s); Rp = V(-0.1 * s, D.HIP - 0.02, 0.22 * s); }
      else { Lp = V(D.SH + 0.03, D.HIP + 0.02 * s, 0.05); Rp = V(-D.SH - 0.03, D.HIP + 0.02 * s, 0.05); }
      var l = null, r = null, best = 9;
      if (tip) {
        [[-0.085, 0.13, 0.17], [-0.12, 0.10, 0.2], [-0.14, 0.05, 0.17], [-0.16, 0.12, 0.12], [-0.12, 0.2, 0.22], [-0.05, 0.16, 0.24], [-0.02, 0.1, 0.2], [-0.04, 0.04, 0.24], [-0.18, 0.18, 0.05], [-0.2, 0.08, 0.02], [0.02, 0.2, 0.26], [-0.06, 0.26, 0.28], [-0.16, 0.0, 0.05]].forEach(function (c) { if (best < 0.022) return; var r1 = teSagasu(T, B, -1, V(c[0] * s, D.HIP + c[1] * s, c[2] * s)), d1 = tip.clone().sub(r1.te).normalize(); [0.16, 0.2, 0.25, 0.3, 0.13, 0.36].forEach(function (q) { if (best < 0.022) return; var l1 = teSagasu(T, B, 1, r1.te.clone().addScaledVector(d1, q * s)), e = l1.zure + (q < 0.2 ? 0.006 : 0); if (e < best) { best = e; l = l1; r = r1; } }); });
        r.zure = 0;
      } else { [0, 0.04, 0.08, -0.05, 0.12].forEach(function (o) { var kz = sh === '手をかざす'; if (l && (!kz || Math.max(l.zure, r.zure) < 0.025)) return; var up = V(0, o * s, -Math.abs(o) * 0.6 * s), l2 = teSagasu(T, B, 1, Lp.clone().add(up)), r2 = teSagasu(T, B, -1, Rp.clone().add(up)); if (!l || Math.max(l2.zure, r2.zure) < Math.max(l.zure, r.zure)) { l = l2; r = r2; } }); }
      A2.POSES.__hz = { lean: 0, tilt: h['首'] || 0, arm: [l.arm, r.arm] }; var g; try { g = A2.pose(T, B, '__hz'); } finally { delete A2.POSES.__hz; }
      var P = g.attributes.position.array, N = g.attributes.normal.array, C = g.attributes.color.array, K = g.attributes.aP.array, n = K.length, k;
      for (k = 0; k < n; k++) { pos.push(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]); nor.push(N[k * 3], N[k * 3 + 1], N[k * 3 + 2], id); colr.push(C[k * 3], C[k * 3 + 1], C[k * 3 + 2], K[k] === 7 ? 7 : 0); }
      tris += n / 3; g.dispose(); B.geo.dispose();
      if (tip) {
        dir = tip.clone().sub(r.te).normalize(); var T2 = tip.clone(), bk = r.te.clone().addScaledVector(dir, -0.26 * s);
        bou(bk, T2.clone().addScaledVector(dir, 0.07), 0.0165, 0.010, id, 0, '#8fa557', 6);
        for (k = 1; k < 5; k++) { var f = bk.clone().lerp(T2, k / 5); bou(f.clone().addScaledVector(dir, -0.008), f.clone().addScaledVector(dir, 0.008), 0.0185, 0.0185, id, 0, '#6f8440', 6); }
        var qm = new T.Quaternion().setFromUnitVectors(V(0, 0, 1), dir), mo = new T.SphereGeometry(0.062, 8, 6);
        put(toku(mo, new T.Matrix4().compose(T2, qm, V(1.12, 0.66, 1.0))), id, 8, h['餅'] || '#fbf3e2');
        var yk = new T.SphereGeometry(0.04, 6, 4); put(toku(yk, new T.Matrix4().compose(T2.clone().add(V(0, 0.018, 0).applyQuaternion(qm)), qm, V(1.1, 0.66, 1.0))), id, 8, '#d9a35a');
        uTip[id].set(T2.x, T2.y, T2.z, 0.35 + (id % 4) * 0.12); uAx[id].set(dir.x, dir.y, dir.z, 0);
        h._saki = T2;
      }
      if (sh === '甘酒') { var c0 = l.te.clone().add(r.te).multiplyScalar(0.5); bou(c0.clone().add(V(0, -0.02, 0.01)), c0.clone().add(V(0, 0.07, 0.01)), 0.03, 0.04, id, 0, '#c8352e', 8); bou(c0.clone().add(V(0, 0.066, 0.01)), c0.clone().add(V(0, 0.072, 0.01)), 0.035, 0.036, id, 0, '#fffaf0', 8); }
      if (sh === '見張り') { var pb = V(r.te.x, 0.0, r.te.z + 0.01), pt = V(r.te.x, 1.75 * s, r.te.z + 0.01); bou(pb, pt, 0.017, 0.015, id, 0, '#a98a58', 6); bou(pt.clone().add(V(0, -0.02, 0)), pt.clone().add(V(0, 0.16, 0)), 0.03, 0.022, id, 0, '#c8352e', 6); var hk = new T.TorusGeometry(0.05, 0.012, 4, 8, 4.2); put(toku(hk, new T.Matrix4().makeTranslation(pt.x + 0.05, pt.y + 0.17, pt.z)), id, 0, '#4a4a50'); }
      if (sh === '羽子板') { var hb = new T.BoxGeometry(0.17, 0.3, 0.016), up = r.te.clone().add(V(-0.02, 0.24, 0.03)); put(toku(hb, new T.Matrix4().makeTranslation(up.x, up.y, up.z)), id, 0, '#d8b57c'); put(toku(new T.BoxGeometry(0.12, 0.2, 0.004), new T.Matrix4().makeTranslation(up.x, up.y, up.z + 0.011)), id, 0, '#c8352e'); put(toku(new T.CylinderGeometry(0.035, 0.035, 0.006, 8), new T.Matrix4().makeRotationX(Math.PI / 2).setPosition(up.x, up.y + 0.02, up.z + 0.015)), id, 0, '#f2d58a'); bou(r.te.clone().add(V(-0.02, -0.05, 0.02)), up.clone().add(V(0, -0.14, 0)), 0.014, 0.014, id, 0, '#d8b57c', 5); }
      if (h['はんてん']) {
        if (faces.indexOf('消') < 0) faces.push('消'); var ki = faces.indexOf('消'), by = (D.NECK + D.HIP) / 2 + 0.03 * s, bw = 0.1 * s, bz = -0.152 * s;
        [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(function (q) { fp.push(-q[0] * bw, by + q[1] * bw, bz); fn.push(0, 0, -1, id); fc.push(1, 1, 1, 0); fu.push(ki, q[0] * 0.5 + 0.5, q[1] * 0.5 + 0.5); });
        put(toku(new T.CylinderGeometry(0.142 * s, 0.146 * s, 0.04 * s, 14, 1, true), new T.Matrix4().makeTranslation(0, D.HIP + 0.12 * s, 0)), id, 0, '#c8352e');
      }
      var fk = [LK.skin, LK.eye, LK.face, LK.kao, LK.item === 'メガネ' ? LK.itemC : ''].join('/'), fi = faces.indexOf(fk); if (fi < 0) { fi = faces.length; faces.push(fk); faces['L' + fi] = LK; }
      var GI = A2.islandGeo(T, LK), fa = GI.face, tl = h['首'] || 0, ny = J.NECK;
      for (k = 0; k < fa.p.length / 3; k++) { var fx = fa.p[k * 3], fy = fa.p[k * 3 + 1] - ny; fp.push(fx * Math.cos(tl) - fy * Math.sin(tl), fx * Math.sin(tl) + fy * Math.cos(tl) + ny, fa.p[k * 3 + 2]); fn.push(0, 0, 1, id); fc.push(1, 1, 1, 7); fu.push(fi, fa.uv[k * 2], fa.uv[k * 2 + 1]); }
      tris += fa.p.length / 9;
      var rr = 0.3 * s; [0, 1].forEach(function (naga) { [[-1, -1], [1, 1], [1, -1], [-1, -1], [-1, 1], [1, 1]].forEach(function (q) { sp.push(h.x, y + 0.03, h.z); su.push(q[0], q[1]); sk.push(naga ? B.top : 0, naga ? 0.24 * s : rr); }); });
      uP[id].set(h.x, y, h.z, yaw); uM[id].set(id * 2.399, tip ? 0.75 : 1, 1, J.NECK);
      list.push({ id: h.id, x: h.x, z: h.z, y: y, yaw: yaw, top: B.top, koto: h['ひとこと'], sugata: sh, zure: Math.max(l.zure, r.zure), te: [l.te, r.te], saki: h._saki || null });
    });
    function buf(p2, n2, c2) {
      var geo = new T.BufferGeometry(), nn = p2.length / 3, nb = new Int8Array(nn * 4), cb = new Uint8Array(nn * 4), k;
      for (k = 0; k < nn; k++) { for (var q = 0; q < 3; q++) { nb[k * 4 + q] = Math.round(Math.max(-1, Math.min(1, n2[k * 4 + q])) * 127); cb[k * 4 + q] = Math.round(Math.sqrt(Math.max(0, Math.min(1, c2[k * 4 + q]))) * 255); } nb[k * 4 + 3] = n2[k * 4 + 3]; cb[k * 4 + 3] = c2[k * 4 + 3]; }
      geo.setAttribute('position', new T.BufferAttribute(new Float32Array(p2), 3)); geo.setAttribute('aN', new T.BufferAttribute(nb, 4, true)); geo.setAttribute('aC', new T.BufferAttribute(cb, 4, true));
      geo.boundingSphere = new T.Sphere(new T.Vector3(O.hi.x, hy, O.hi.z), 200); return geo;
    }
    var sun = { value: new T.Vector3(0.4, 0.8, 0.4) }, uT = { value: 0 }, uHi = { value: new T.Vector3(O.hi.x, hy + 1.1, O.hi.z) }, uHiK = { value: 0.2 };
    var U = { uP: { value: uP }, uM: { value: uM }, uTip: { value: uTip }, uAx: { value: uAx }, uT: uT, uSun: sun, uKageIro: HK.uKageIro, uHikariIro: HK.uHikariIro, uTaiyou: HK.uTaiyou, uYoru: HK.uYoru, uHi: uHi, uHiK: uHiK };
    var mat = new T.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG }), body = new T.Mesh(buf(pos, nor, colr), mat); body.name = '初詣の人'; body.frustumCulled = false;
    var RO = Math.max(1, Math.ceil(faces.length / CO)); atl.width = CO * CELL; atl.height = RO * CELL; var ac = atl.getContext('2d'); for (i = 0; i < faces.length; i++) { var fx0 = (i % CO) * CELL, fy0 = Math.floor(i / CO) * CELL; if (faces['L' + i]) ac.drawImage(A2.face(faces['L' + i]), fx0, fy0, CELL, CELL); else { ac.fillStyle = '#fffaf0'; ac.beginPath(); ac.arc(fx0 + CELL / 2, fy0 + CELL / 2, CELL * 0.47, 0, 7); ac.fill(); ac.fillStyle = '#c8352e'; ac.font = '700 ' + CELL * 0.66 + 'px "Hiragino Mincho ProN","Yu Mincho",serif'; ac.textAlign = 'center'; ac.textBaseline = 'middle'; ac.fillText('消', fx0 + CELL / 2, fy0 + CELL * 0.53); } }
    var uv = new Float32Array(fu.length / 3 * 2); for (i = 0; i < fu.length / 3; i++) { var q2 = fu[i * 3]; uv[i * 2] = ((q2 % CO) + 0.01 + fu[i * 3 + 1] * 0.98) / CO; uv[i * 2 + 1] = 1 - (Math.floor(q2 / CO) + 1 - (0.01 + fu[i * 3 + 2] * 0.98)) / RO; }
    var fg = buf(fp, fn, fc); fg.setAttribute('uv', new T.BufferAttribute(uv, 2)); var tx = new T.CanvasTexture(atl); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = O.sp ? 1 : 4;
    var fm = new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { map: { value: tx }, uP: U.uP, uM: U.uM, uTip: U.uTip, uAx: U.uAx, uT: uT, uKageIro: HK.uKageIro, uHikariIro: HK.uHikariIro, uTaiyou: HK.uTaiyou, uHi: uHi, uHiK: uHiK },
      vertexShader: 'varying vec2 vUv;\n' + VERT.replace('void main(){', 'void main(){ vUv = uv;'),
      fragmentShader: 'uniform sampler2D map; uniform vec3 uKageIro; uniform vec3 uHikariIro; uniform float uTaiyou; uniform vec3 uHi; uniform float uHiK; varying vec2 vUv; varying vec3 vW; varying vec3 vN;\n#include <common>\n#include <logdepthbuf_pars_fragment>\nvoid main(){\n#include <logdepthbuf_fragment>\n vec4 t = texture2D(map, vUv); if (t.a < 0.02) discard; vec3 L = uHi - vW; float dd = length(L); vec3 li = mix(uKageIro * 1.05, uHikariIro, uTaiyou > 0.0001 ? 0.75 : 0.0) + vec3(1.0, 0.5, 0.18) * (clamp(dot(normalize(vN), L / dd) * 0.62 + 0.38, 0.0, 1.0) * uHiK / (1.0 + dd * dd * 0.022) * (1.0 - smoothstep(4.5, 9.0, dd))); gl_FragColor = vec4(t.rgb * li, t.a);\n#include <colorspace_fragment>\n }' });
    var face = new T.Mesh(fg, fm); face.name = '初詣の人の顔'; face.frustumCulled = false; face.renderOrder = 3;
    var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); sg.setAttribute('uv', new T.Float32BufferAttribute(su, 2));
    sg.setAttribute('aK', new T.Float32BufferAttribute(sk, 2)); sg.boundingSphere = new T.Sphere(new T.Vector3(O.hi.x, hy, O.hi.z), 200);
    var kage = new T.Mesh(sg, new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { uSun: sun, uTaiyou: HK.uTaiyou },
      vertexShader: 'attribute vec2 aK; uniform vec3 uSun; varying vec2 vUv; varying float vNaga;\n#include <common>\n#include <logdepthbuf_pars_vertex>\nvoid main(){ vUv = uv; vNaga = aK.x; vec3 p = position; if (aK.x > 0.01) { float yo = max(length(uSun.xz), 0.001); vec2 d = -uSun.xz / yo, e = vec2(d.y, -d.x); float L = min(aK.x * yo / max(uSun.y, 0.2), 3.2); p.xz += d * (uv.y * 0.5 + 0.5) * L + e * uv.x * aK.y; } else p.xz += uv * aK.y; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);\n#include <logdepthbuf_vertex>\n }',
      fragmentShader: 'uniform float uTaiyou; varying vec2 vUv; varying float vNaga;\n#include <common>\n#include <logdepthbuf_pars_fragment>\nvoid main(){\n#include <logdepthbuf_fragment>\n float a; if (vNaga > 0.01) { float t = vUv.y * 0.5 + 0.5, w = t < 0.72 ? mix(0.42, 0.66, smoothstep(0.0, 0.5, t)) : 0.72 * sqrt(max(0.0, 1.0 - pow((t - 0.84) / 0.16, 2.0))); a = uTaiyou > 0.0001 ? 0.34 * (1.0 - smoothstep(w - 0.12, w + 0.02, abs(vUv.x))) * (1.0 - t * 0.35) : 0.0; } else a = 0.40 * (1.0 - smoothstep(0.35, 1.0, length(vUv))); gl_FragColor = vec4(0.035, 0.03, 0.07, a * 0.86); }' })); kage.name = '初詣の人の足もとの影'; kage.frustumCulled = false; kage.renderOrder = 2;
    var G = new T.Group(); G.name = '初詣の人たち'; G.add(kage); G.add(body); G.add(face); ROOT.add(G);
    pos = nor = colr = fp = fn = fc = fu = sp = su = sk = uv = null; faces = [];
    var HIK = { asa: 0.12, hiru: 0.08, yuugata: 0.35, tasogare: 1.7, yoru: 2.8 };
    return {
      list: list, tris: Math.round(tris), group: G,
      atari: list.map(function (h) { return { x: h.x, z: h.z, ux: 1, uz: 0, vx: 0, vz: 1, hx: 0.17, hz: 0.17, y0: h.y - 0.1, y1: h.y + 1.6 }; }),
      jikan: function (t) { uHiK.value = HIK[t] == null ? 0.2 : HIK[t]; if (HZ.sunDir) sun.value.copy(HZ.sunDir); },
      ugoku: function (t) { uT.value = t; },
      miseru: function (on) { G.visible = on; },
      hi: function (x, y, z) { uHi.value.set(x, y, z); }
    };
  };
})();
