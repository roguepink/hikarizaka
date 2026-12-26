(function () {
  'use strict';
  var HZ = window.HZ;
  var VERT = [
    'attribute vec4 aA; attribute vec4 aB; attribute vec3 aC;',
    'uniform float uT; uniform vec3 uO; varying vec3 vC;', '#include <common>', '#include <logdepthbuf_pars_vertex>',
    'void main(){',
    '  float t = fract(uT * aB.y + aB.z), k = smoothstep(0.0, 0.22, t) * (1.0 - smoothstep(0.55, 1.0, t));',
    '  float nagai = mix(0.55, 1.25, t), y = aA.y + aB.x * t + position.y * aA.w * k * nagai;',
    '  float r = max(0.0, 1.4 * max(0.0, 1.0 - y / 3.35) + 0.08 + aB.w + max(0.0, y - 3.35) * max(aB.w, 0.0) * 0.35);',
    '  float s = position.y * position.y, yure = (sin(uT * 7.0 + aB.z * 40.0 - position.y * 3.0) * 0.55 + sin(uT * 4.1 + aB.z * 90.0) * 0.45) * s * 0.42 * aA.z;',
    '  float ca = cos(aA.x), sa = sin(aA.x), u = position.x * aA.z * k + yure, v = position.z * aA.z * k;',
    '  vec3 w = uO + vec3(ca * (r + v) - sa * u + max(0.0, y - 2.9) * 0.27, y, sa * (r + v) + ca * u - max(0.0, y - 2.9) * 0.08);',
    '  vC = aC; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);', '  #include <logdepthbuf_vertex>', '}'].join('\n');
  var FRAG = ['varying vec3 vC;', '#include <common>', '#include <logdepthbuf_pars_fragment>', 'void main(){', '  #include <logdepthbuf_fragment>', '  gl_FragColor = vec4(vC, 1.0);', '  #include <colorspace_fragment>', '}'].join('\n');
  HZ.asobiHi = {
    tsukuru: function (T, ROOT, O) {
      var seed = 7, p = [], A = [], B = [], C = [], NS = O.sp ? 5 : 7, c0 = new T.Color(), c1 = new T.Color(), c2 = new T.Color(), i;
      function R() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      var PROF = [[0, 0], [0.4, 0.08], [0.5, 0.24], [0.36, 0.5], [0.16, 0.78], [0, 1]];
      function shita(an, y0, w, h, rise, sp, out, ne, saki) {
        var f = R(); c0.set(ne); c1.set(saki);
        function V(j, q) { var a = q / NS * Math.PI * 2; p.push(PROF[j][0] * Math.cos(a), PROF[j][1], PROF[j][0] * Math.sin(a) * 0.7); A.push(an, y0, w, h); B.push(rise, sp, f, out); c2.copy(c0).lerp(c1, Math.min(1, PROF[j][1] * 1.25)); C.push(c2.r, c2.g, c2.b); }
        for (var j = 0; j < PROF.length - 1; j++) for (var q = 0; q < NS; q++) { if (j > 0) { V(j, q); V(j + 1, q); V(j, q + 1); } if (j < PROF.length - 2) { V(j, q + 1); V(j + 1, q); V(j + 1, q + 1); } }
      }
      var n = O.sp ? 16 : 26;
      for (i = 0; i < n; i++) shita(R() * 6.28, 1.9 + R() * 0.6, 0.24 + R() * 0.24, 0.7 + R() * 0.8, 0.5 + R() * 0.9, 0.55 + R() * 0.55, 0.04 + R() * 0.12, R() < 0.5 ? '#ffd25a' : '#ffb03a', R() < 0.5 ? '#ee5a26' : '#f77a2a');
      for (i = 0; i < (O.sp ? 6 : 9); i++) shita(R() * 6.28, 2.2 + R() * 0.6, 0.34 + R() * 0.3, 1.0 + R() * 0.9, 1.0 + R() * 1.2, 0.5 + R() * 0.45, -0.5, '#ffc64a', '#f0642a');
      for (i = 0; i < (O.sp ? 3 : 5); i++) shita(R() * 6.28, 1.0 + R() * 0.6, 0.16 + R() * 0.1, 0.4 + R() * 0.3, 0.2 + R() * 0.3, 0.8 + R() * 0.5, -0.12, '#ffb03a', '#e65a28');
      for (i = 0; i < (O.sp ? 4 : 6); i++) shita(R() * 6.28, 0.0, 0.1 + R() * 0.08, 0.22 + R() * 0.2, 0.1 + R() * 0.15, 0.9 + R() * 0.6, -0.36, '#f07a2a', '#c8381c');
      for (i = 0; i < (O.sp ? 14 : 26); i++) shita(R() * 6.28, 3.0 + R() * 1.2, 0.05, 0.07, 3.0 + R() * 3.0, 0.16 + R() * 0.16, 0.1 + R() * 0.7, '#ffe08a', '#ff9a3a');
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('aA', new T.Float32BufferAttribute(A, 4)); g.setAttribute('aB', new T.Float32BufferAttribute(B, 4)); g.setAttribute('aC', new T.Float32BufferAttribute(C, 3));
      var uT = { value: 0 }, m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { uT: uT, uO: { value: new T.Vector3(O.x, O.y, O.z) } }, vertexShader: VERT, fragmentShader: FRAG, side: T.DoubleSide }));
      m.frustumCulled = false; m.name = 'どんど焼きの動く炎'; ROOT.add(m);
      return { mesh: m, tris: p.length / 9, ugoku: function (t) { uT.value = t % 600; }, miseru: function (on) { m.visible = on; } };
    }
  };
})();
