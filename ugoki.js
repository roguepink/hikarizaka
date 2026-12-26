/* オープンセットだけの 動くもの: カモメ・屋台の湯気・雪(メニューで ふらせる)。近くにあるときだけ 1秒に20回 描きなおす。ES5 */
(function () {
  'use strict';
  var HZ = window.HZ; if (!HZ || !window.THREE) return;
  var T = THREE, B = null, t = 0, acc = 0, yuki = false, KAMOME, YUGE, YUKI, N = 9;
  var YORU = { yoru: 1, tasogare: 1, oomisoka: 1, yoake: 1 }, NABE = [[-15.75, 5.48, 144.68], [-15.24, 5.42, 144.75]], ARC = [30.6, 39.4, -134, -38];

  function kamome() {   // 1羽 = 左右の羽 2枚ずつ + 体。頂点を毎回うごかす(9羽で 三角 90)
    var g = new T.BufferGeometry(), n = N * 30, c = new Float32Array(n * 3), i, k, W = [0.97, 0.98, 1], H = [0.62, 0.68, 0.76], K = [0.2, 0.22, 0.26], iro;
    for (i = 0; i < N; i++) for (k = 0; k < 30; k++) { iro = k < 12 ? H : (k < 18 ? K : W); c.set(iro, (i * 30 + k) * 3); }
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new T.BufferAttribute(c, 3));
    var m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, fog: false })); m.frustumCulled = false; return m;
  }
  function tobu(cam) {
    var p = KAMOME.geometry.attributes.position.array, o = 0, cz = Math.max(-190, Math.min(120, cam.z)), i;
    for (i = 0; i < N; i++) {
      var r = 9 + (i % 4) * 5, w = (i % 2 ? 1 : -1) * (0.26 + (i % 3) * 0.05), a = t * w + i * 2.1, x = 241 + (i % 3) * 7 + Math.cos(a) * r, z = cz + (i - 4) * 9 + Math.sin(a) * r * 1.3, y = 10 + (i % 5) * 2.2 + Math.sin(t * 0.5 + i) * 1.2;
      var h = Math.atan2(-Math.sin(a) * w, Math.cos(a) * w * 1.3), dx = Math.cos(h), dz = Math.sin(h), suberu = Math.max(0, Math.sin(t * 0.35 + i * 1.7)), f = Math.sin(t * 7 + i) * 0.42 * suberu + 0.12, kata = w > 0 ? 0.25 : -0.25;
      var V = function (mae, yoko, ue) { p[o++] = x + dx * mae - dz * yoko; p[o++] = y + ue + yoko * kata * 0.6; p[o++] = z + dz * mae + dx * yoko; };
      var S = function (s) { V(0.16, s * 0.07, 0.03); V(-0.14, s * 0.07, 0.03); V(0.2, s * 0.62, f * 0.5 + 0.06); V(-0.14, s * 0.07, 0.03); V(-0.06, s * 0.62, f * 0.5 + 0.04); V(0.2, s * 0.62, f * 0.5 + 0.06); };
      S(1); S(-1);
      [1, -1].forEach(function (s) { V(0.2, s * 0.62, f * 0.5 + 0.06); V(-0.06, s * 0.62, f * 0.5 + 0.04); V(-0.14, s * 1.18, f * 0.62); });
      V(0.44, 0, 0); V(0, 0.09, 0); V(0, -0.09, 0); V(-0.46, 0.1, 0.01); V(0, 0.09, 0); V(-0.46, -0.1, 0.01); V(0, -0.09, 0); V(0, 0.09, 0); V(-0.46, -0.1, 0.01); V(0.4, 0, 0); V(0, 0, 0.09); V(-0.4, 0, 0);
    }
    KAMOME.geometry.attributes.position.needsUpdate = true;
  }
  function maru() { var c = document.createElement('canvas'), g; c.width = c.height = 64; g = c.getContext('2d'); var r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.5, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }
  function tsubu(n, vert, frag, uni) {
    var g = new T.BufferGeometry(), a = new Float32Array(n * 3), i, s = 7; for (i = 0; i < n * 3; i++) { s = (s * 16807) % 2147483647; a[i] = s / 2147483647; }
    g.setAttribute('position', new T.BufferAttribute(a, 3)); uni.uT = { value: 0 }; uni.uH = { value: 800 }; uni.uM = { value: maru() };
    var m = new T.Points(g, new T.ShaderMaterial({ uniforms: uni, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false })); m.frustumCulled = false; m.renderOrder = 20; return m;
  }
  function yuge() {
    return tsubu(28, 'uniform float uT,uH;uniform vec3 uA,uB;varying float vA;void main(){float k=fract(position.x+uT*(.2+position.y*.12));vec3 p=position.z<.55?uA:uB;p+=vec3(sin(uT*.9+position.y*40.)*.1*k+(position.y-.5)*.16+k*k*.18,k*.95,(fract(position.z*7.)-.5)*.16);vA=sin(k*3.14)*(1.-k*.4)*.7;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=uH*projectionMatrix[1][1]*.5*(.2+k*.42)/max(.3,-q.z);}',
      'uniform sampler2D uM;varying float vA;void main(){gl_FragColor=vec4(1.,.985,.96,texture2D(uM,gl_PointCoord).a*vA);}', { uA: { value: new T.Vector3().fromArray(NABE[0]) }, uB: { value: new T.Vector3().fromArray(NABE[1]) } });
  }
  function yukiTsukuru() {   // カメラのまわり 26m の箱を くり返す。アーケードの屋根の下には ふらせない
    return tsubu(1500, 'uniform float uT,uH;uniform vec3 uC;uniform vec4 uR;varying float vA;void main(){vec3 L=vec3(26.,15.,26.),v=vec3(sin(uT*.4+position.y*30.)*.7+uT*.35,-uT*(1.+position.x*.7),cos(uT*.33+position.x*30.)*.7);vec3 p=mod(position*L*vec3(7.,5.,9.)+v-uC,L)-L*.5+uC;vec4 q=viewMatrix*vec4(p,1.);float d=-q.z;vA=smoothstep(.5,1.6,d)*(1.-smoothstep(9.,13.,d))*.95;if(p.x>uR.x&&p.x<uR.y&&p.z>uR.z&&p.z<uR.w)vA=0.;gl_Position=projectionMatrix*q;gl_PointSize=vA>0.?uH*projectionMatrix[1][1]*.5*(.05+position.z*.04)/max(.5,d):0.;}',
      'uniform sampler2D uM;varying float vA;void main(){float a=texture2D(uM,gl_PointCoord).a*vA;if(a<.02)discard;gl_FragColor=vec4(1.,1.,1.,min(1.,a*1.5));}', { uC: { value: new T.Vector3() }, uR: { value: new T.Vector4(ARC[0], ARC[1], ARC[2], ARC[3]) } });
  }
  function kotei(m) { m.material.uniforms.uT.value = t; m.material.uniforms.uH.value = B.hosokasa(); }
  function mai(dt, view) {
    t = (t + dt) % 3600; acc += dt; if (acc < 0.05) return false; acc = 0;
    var c = B.camera.position, naka = view === 'walk' && B.naka(), yoru = !!YORU[B.jikan()];
    KAMOME.visible = !naka && !yoru && c.x > 120 && view === 'walk'; YUGE.visible = !window.HZ_OWARI && !naka && Math.abs(c.x + 15) < 22 && Math.abs(c.z - 145) < 22; YUKI.visible = yuki && !naka && view === 'walk';
    if (KAMOME.visible) tobu(c); if (YUGE.visible) kotei(YUGE); if (YUKI.visible) { YUKI.material.uniforms.uC.value.copy(c); kotei(YUKI); }
    return KAMOME.visible || YUGE.visible || YUKI.visible;
  }
  var matsu = setInterval(function () {
    if (!window.HZ_READY || !window.HZ_API || !window.HZ_API.butai) return; clearInterval(matsu);
    B = window.HZ_API.butai(); KAMOME = kamome(); YUGE = yuge(); YUKI = yukiTsukuru(); [KAMOME, YUGE, YUKI].forEach(function (m) { m.visible = false; B.scene.add(m); });
    HZ.ugoku = HZ.ugoku || []; HZ.ugoku.push(mai);
    var b = document.getElementById('yukiBtn'); if (b) b.onclick = function () { yuki = !yuki; b.className = yuki ? 'on' : ''; b.setAttribute('aria-pressed', yuki); b.textContent = yuki ? '❄ 雪をやめる' : '❄ 雪をふらせる'; B.kaku(); };
    window.HZ_UGOKI = { ima: function () { return { kamome: KAMOME.visible, yuge: YUGE.visible, yuki: YUKI.visible }; } };
  }, 200);
})();
