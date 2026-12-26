(function () {
  'use strict';
  var HZ = window.HZ, CH = HZ.chikei, BU = HZ.buhin, V3 = THREE.Vector3;
  var MC = HZ.machi = {};
  MC.build = function (scene, S, opt) { var o = {}; HZ.sekkei.susumu(MC.buildDan(scene, S, opt, o)); return o; };
  MC.buildDan = function (scene, S, opt, out) {
    var HQ = opt.hinshitsu, t0 = performance.now(), mats, root, core, rows = [];
    return [[5, '看板の字を書いています', function () {
    mats = BU.makeMats(); BU.makeMoji(S);
    MC.mats = mats;
    root = new THREE.Group(); root.name = '町'; scene.add(root); MC.root = root;
    }], [8, '坂道と石段を作っています', function () {
    core = CH.makeCore(mats);
    core.meshes.forEach(function (m) {
      if (m.userData.ami) { m.material = mats.ami; m.castShadow = false; root.add(m); return; }
      m.material = mats.kabe;
      if (m.name === '擁壁と段差') { var h = m.geometry.attributes.hikari; for (var i = 0; i < h.count; i++) if (h.getZ(i) === 1) h.setY(i, BU.MOYOU['間知ブロック'].i / 16); m.castShadow = true; }
      if (m.name === '階段') { var h2 = m.geometry.attributes.hikari; for (var j = 0; j < h2.count; j++) h2.setY(j, BU.MOYOU['石畳'].i / 16); m.castShadow = true; }
      root.add(m);
    });
    }], [14, '海と山を広げています', function () {
    var ground = CH.makeGround(HQ['地面']); HZ.hikari.attr(ground.geometry, 0); ground.material = mats.kabe; scene.add(ground);
    ground.castShadow = !!HQ['地面が影を落とす'];
    if (!ground.castShadow && HQ['影だけの地面']) scene.add(CH.makeKageJimen(HQ['影だけの地面']));
    MC.ground = ground; MC.kawa = core.kawa;
    function add(r, basho) { if (basho) r._basho = basho; rows.push(r); }
    (S.machi['建物'] || []).forEach(function (r) { add(r); });
    Object.keys(S.basho).forEach(function (b) { (S.basho[b]['建物'] || []).forEach(function (r) { add(r, b); }); });
    (S.ie && S.ie['家'] || []).forEach(function (r) { r['部品'] = r['部品'] || '家'; add(r); });
    (S.okimono && S.okimono['置き物'] || []).forEach(function (r) { add(r); });
    (S.tashi || []).forEach(function (r) { add(r); });
    if (opt.shiken === 'komono') shikenKomono(S).forEach(function (r) { add(r); });
    MC.rows = rows;
    }], [2, '家とお店を建てています', function () {
    HZ.naka.init(S, HQ);
    HZ.kukaku.init(HQ, root, mats, opt.eiga);
    rows.forEach(function (r) { HZ.kukaku.add(r); });
    }], [56, '家とお店を建てています', function () { return HZ.kukaku.buildAllDan(); }], [4, '街灯をつけています', function () {
    MC.atariKazu = HZ.atari.tsukuru(rows);
    glowPoints(scene);
    }], [11, '木を植えています', function () {
    var forest = HZ.mori.tsukuru(scene, [], moriBase(), moriCols(), HQ['森'] || {});
    MC.forest = forest;
    MC.ms = Math.round(performance.now() - t0);
    out.forest = forest;
    }]];
  };
  var GLOW = null;
  function glowPoints(scene) {
    var G = BU._glows, pos = [], col = [], kumi = [], sz = [];
    for (var i = 0; i < G.length; i += 8) { pos.push(G[i], G[i + 1], G[i + 2]); col.push(G[i + 3], G[i + 4], G[i + 5]); kumi.push(G[i + 7]); sz.push(Math.max(0.35, Math.min(1.8, (G[i + 6] || 1) / 2.2))); }
    var g = new THREE.BufferGeometry();
    g.setAttribute('aSize', new THREE.Float32BufferAttribute(sz, 1));
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    var cv = document.createElement('canvas'); cv.width = cv.height = 64; var c2 = cv.getContext('2d'), gr = c2.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c2.fillStyle = gr; c2.fillRect(0, 0, 64, 64);
    var gm = new THREE.PointsMaterial({ size: 3.2, map: new THREE.CanvasTexture(cv), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, opacity: 0.9 });
    gm.onBeforeCompile = function (sh) {
      sh.vertexShader = 'attribute float aSize;\n' + sh.vertexShader.replace('gl_PointSize = size;', 'gl_PointSize = size * aSize;').replace('#include <fog_vertex>', 'gl_PointSize = min(gl_PointSize, scale * 0.14);\n#include <fog_vertex>');
    };
    GLOW = new THREE.Points(g, gm);
    GLOW.userData.kumi = kumi; GLOW.visible = false; GLOW.name = '夜の光の点'; scene.add(GLOW);
  }
  MC.setGlow = function (T) {
    if (!GLOW) return;
    var K = (T['明かり'] || {})['組'] || {}, on = false;
    Object.keys(K).forEach(function (k) { if (+K[k] > 0.3 && +k !== 1) on = true; });
    GLOW.visible = on; GLOW.material.opacity = on ? Math.min(0.9, (+K['3'] || 0) * 0.9 + 0.2) : 0;
  };
  function moriBase() {
    var K = new HZ.Kumi(), W = new HZ.Waku(K, 0, 0, 0, 0), T = HZ.hina;
    W.geo('kabe', T.cyl8, 0, 0, 0, 0.5, 4, 0.5, '#7b5d45');
    W.geo('kabe', T.ball, 0, 4.2, 0, 5.2, 5.0, 5.2, '#ffffff');
    W.geo('kabe', T.ball, 1.2, 6.2, 0.4, 3.6, 3.4, 3.6, '#f4f8f0');
    W.geo('kabe', T.ball, -1.0, 5.6, -0.8, 3.4, 3.2, 3.4, '#eef3ea');
    return K.mesh('kabe', null).geometry;
  }
  function moriCols() { return ['#4f8a45', '#457d40', '#5a9449', '#4a8443', '#3d723d', '#62994f'].map(function (c) { return HZ.col(c); }); }
  function shikenKomono(S) {
    var kinds = Object.keys(BU.defs).filter(function (k) { return BU.defs[k].komono; }), out = [], R = HZ.rand(321);
    var b = (S.basho_hyou['場所'] || []).filter(function (p) { return p.id === 'shoutengai'; })[0], A = b ? b['A の範囲'] : { x: [15, 66], z: [-160, -30] };
    var z0 = Math.max(A.z[0], A.z[1] - 70);
    for (var i = 0; i < 6000; i++) {
      var x = A.x[0] + R() * (A.x[1] - A.x[0]), z = z0 + R() * (A.z[1] - z0);
      out.push({ id: 'shiken_' + i, '部品': kinds[i % kinds.length], x: x, z: z, '向き': R() * 360, '色': '#f2f0ea' });
    }
    return out;
  }
})();
