(function () {
  'use strict';
  var HZ = window.HZ;
  HZ.jikanHooks = HZ.jikanHooks || [];
  var statusEl = document.getElementById('status');
  function say(t) { if (statusEl) statusEl.textContent = t; }
  function fail(msg) {
    console.error(msg);
    window.HZ_ERROR = String(msg);
    var fb = document.getElementById('fallback'); if (fb) { fb.hidden = false; document.getElementById('fallbackMsg').textContent = 'この端末では 3D を表示できませんでした(' + msg + ')。'; }
  }
  if (!window.THREE) { fail('3D の部品が読めない'); return; }
  THREE.ColorManagement.enabled = true;
  function qp(name) { var re = new RegExp('[?&#]' + name + '=([^&#]*)'), m = re.exec(location.search) || re.exec(location.hash); return m ? decodeURIComponent(m[1]) : null; }
  var Q_CAM = qp('cam'), Q_TIME = qp('time') || 'hiru', Q_ASPECT = qp('aspect'), Q_SEN = qp('sen');
  var Q_MOKEI = qp('mokei') === '1', Q_NURI = qp('nuri') || 'anime', Q_SHIKEN = qp('shiken');
  var Q_KAWARI = (qp('kawari') || window.HZ_KAWARI || '').split(',').filter(Boolean), Q_TASHI = (qp('tashimono') || '').split(',').filter(Boolean);
  var SATSUEI = qp('ban') === 'satsuei' && qp('kakidashi') !== '1', Q_BASHO = qp('basho');
  var KAKIDASHI = !SATSUEI && (!!Q_CAM || qp('kakidashi') === '1');
  var Q_KUMO = qp('kumo') != null ? (+qp('kumo') || 1) : null;
  var KARUI = !KAKIDASHI && (('ontouchstart' in window) || navigator.maxTouchPoints > 1) && Math.min(screen.width, screen.height) < 900;
  var Q_HQ = qp('hinshitsu');
  var HQ_NAME = SATSUEI ? 'eiga' : (Q_HQ === 'sp' || Q_HQ === 'pc' || Q_HQ === 'eiga') ? Q_HQ : KAKIDASHI ? 'eiga' : KARUI ? 'sp' : 'pc';
  var HQ = null;
  if (KAKIDASHI) document.body.classList.add('kakidashi');
  if (SATSUEI) document.body.classList.add('satsuei');
  if (SATSUEI) {
    var _ih = document.querySelector('#intro h1'), _ip = document.querySelectorAll('#intro p'), _is = document.getElementById('start');
    if (_ih) _ih.textContent = 'ひかり坂 撮影版';
    if (_ip[0]) _ip[0].innerHTML = 'パソコン用のオープンセットです。<br>選んだ場所のまわりだけ、書き出しと同じ細かさで作ります。';
    if (_ip[1]) _ip[1].innerHTML = 'メニューの「決めのカメラ」で画角を選べます。<br>「歩いて見回す」で まわりを少し歩けます。';
    if (_is) _is.textContent = 'はじめる';
  }
  var SE_CONF = null, SE_LIST = null, SE_B = null;
  var nakaRoot = null, riverU, SET, CAMS, renderer, scene, camera, sun, hemi, sky, skyU, seaU, clouds = [], stars, kumiMeshes = [], hikariList = [];
  var nowTime = null, nowAspect = null, nowCam = null;
  var TIMES = {}, TIME_IDS = [], JIKAN = {}, KAGE_KATA = '';
  function yomiJikan(J) {
    KAGE_KATA = J['影の型'] || '';
    (J['時間'] || []).forEach(function (t) {
      JIKAN[t.id] = t; TIME_IDS.push(t.id);
      var su = t['太陽'], hm = t['空の光'], so = t['空'], fg = t['霧'], sea = t['海'], cl = t['雲'];
      TIMES[t.id] = { namae: t['名前'], az: su.az, el: su.el, sunCol: su['色'], sunI: su['強さ'], hemiSky: hm['上'], hemiGr: hm['下'], hemiI: hm['強さ'],
        top: so['天頂'], mid: so['中'], hor: so['地平'], glow: so['太陽のまわり'], glowI: so['まわりの強さ'], antiHor: so['反対の地平'], band: so['反対の帯'], bandI: so['帯の強さ'] || 0,
        fog: fg['色'], fogD: fg['濃さ'], seaN: sea['近く'], seaF: sea['遠く'], seaH: sea['地平'], glit: sea['きらめき'], kawa: t['川'],
        cloud: cl['色'], cloudO: cl['濃さ'], hoshi: !!t['星'], toi: t['遠い町'] || 0 };
    });
  }
  HZ.TIMES = TIMES;
  function dirFrom(az, el) {
    var a = az * Math.PI / 180, e = el * Math.PI / 180;
    return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
  }
  say('町の設計図を読んでいます…');
  HZ.sekkei.yomu({ kawari: Q_KAWARI, tashimono: Q_TASHI }).then(function (S) {
    HZ.S = S; SET = S; CAMS = S.cameras;
    if (S.soraTenki && !qp('tenki')) eTenki = S.soraTenki;
    if (S.keikoku.length) console.warn('設計図:', S.keikoku.join(' / '));
    yomiJikan(S.jikan);
    HQ = S.hinshitsu['段'][HQ_NAME]; HZ.hinshitsu = { namae: HQ_NAME, dan: HQ };
    if (SATSUEI) {
      return HZ.sekkei.getJSON('satsueiban.json', true).then(function (conf) {
        SE_CONF = conf || {};
        if (!window.HZ_SATSUEI) throw new Error('撮影版の部品(hikarizaka_satsuei.js)が読めない');
        SE_LIST = HZ_SATSUEI.basho(CAMS['カメラ'], S.basho_hyou, SE_CONF);
        SE_B = (Q_BASHO && HZ_SATSUEI.sagasu(SE_LIST, Q_BASHO)) || (Q_CAM && HZ_SATSUEI.camKara(SE_LIST, Q_CAM)) || null;
        if (!SE_B) { location.replace('satsuei.html'); throw new Error('場所が選ばれていない'); }
        HQ = HZ_SATSUEI.dan(HQ, SE_CONF, SE_B); HZ.hinshitsu = { namae: HQ_NAME, dan: HQ, ban: 'satsuei', basho: SE_B.id };
        return S;
      });
    }
    return S;
  }).then(function (S) {
    say('部品を読んでいます…');
    var js = ['hikarizaka_sora.js', 'hikarizaka_nuri.js'].concat((S.basho_hyou['場所'] || []).map(function (b) { return b['部品ファイル']; })).concat(S.tashiJS || []).concat(S.kawariJS || []);
    Object.keys(S.naka || {}).forEach(function (k) { (S.naka[k]['部品ファイル'] || []).forEach(function (f) { if (js.indexOf(f) < 0) js.push(f); }); });
    return HZ.sekkei.scripts(js);
  }).then(function () {
    say('町を建てています…');
    var fontReady = (document.fonts && document.fonts.load) ? Promise.all([
      document.fonts.load('700 40px "Hiragino Sans"'), document.fonts.load('700 40px "Hiragino Mincho ProN"')
    ]).catch(function () { }) : Promise.resolve();
    var junbi = Promise.all(HZ.junbi || []).catch(function () { });
    var maxWait = new Promise(function (res) { setTimeout(res, 8000); });
    return Promise.all([fontReady, Promise.race([junbi, maxWait])]);
  }).then(function () {
    setTimeout(function () {
      if (window.HZ_SUSUMI) {
        HZ.sekkei.susumuYukkuri([[92, '', function () { return buildDan(); }], [8, '門を開けています', start]], function (p, t) { window.HZ_SUSUMI('tateru', p, t); })
          .then(function () { say(''); }, function (e) { fail(e.message); console.error(e); });
        return;
      }
      try { HZ.sekkei.susumu(buildDan()); } catch (e) { fail(e.message); console.error(e); return; }
      say('');
      start();
    }, 20);
  }).catch(function (e) { fail('読み込み: ' + e.message); console.error(e); });
  function buildDan() {
    var out = {};
    return [[4, '空を塗っています', function () {
    HZ.REV = false;
    if (qp('fukasa') !== 'log') { try { var tc = document.createElement('canvas').getContext('webgl2'); HZ.REV = !!(tc && tc.getExtension('EXT_clip_control')); var lc = tc && tc.getExtension('WEBGL_lose_context'); if (lc) lc.loseContext(); } catch (e) { HZ.REV = false; } }
    try { renderer = new THREE.WebGLRenderer({ antialias: true, logarithmicDepthBuffer: !HZ.REV, reversedDepthBuffer: HZ.REV, preserveDrawingBuffer: KAKIDASHI || SATSUEI, alpha: KAKIDASHI }); }
    catch (e) { throw new Error('WebGL が使えない'); }
    renderer.setPixelRatio(KAKIDASHI ? 1 : Math.min(window.devicePixelRatio || 1, HQ['画面の細かさの上限'] || 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.shadowMap.enabled = true;
    HZ.VSM = HQ['影の方式'] === 'VSM' && qp('kage') !== 'pcf';
    renderer.shadowMap.type = HZ.VSM ? THREE.VSMShadowMap : THREE.PCFShadowMap;
    document.getElementById('app').appendChild(renderer.domElement);
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xd3e5f1, 0.00015);
    camera = new THREE.PerspectiveCamera(50, 1, 0.3, 40000);
    hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1); scene.add(hemi);
    sun = new THREE.DirectionalLight(0xffffff, 2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(HQ['影の絵'] || 4096, HQ['影の絵'] || 4096);
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06;
    sun.shadow.radius = HQ['影のぼかし'] || 1;
    sun.shadow.camera.layers.enable(1);
    sun.shadow.autoUpdate = false;
    scene.add(sun); scene.add(sun.target);
    makeSky();
    }], [5, '地面をならしています', function () {
    HZ.chikei.init(SET);
    seaU = {
      cNear: { value: new THREE.Color() }, cFar: { value: new THREE.Color() }, cHor: { value: new THREE.Color() },
      sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color() }, glit: { value: 1 },
      fogC: { value: new THREE.Color() }, fogD: { value: 0.00015 }, kawa: { value: 0 }, camFw: { value: new THREE.Vector2(1, 0) }, mokei: { value: Q_MOKEI ? 1 : 0 }
    };
    try { namiBake(); } catch (e) { console.warn('岸の白い波の絵が作れない', e); NAMI = null; }
    var sea = HZ.chikei.makeSea(seaU); sea.material = umiMat(seaU); scene.add(sea); HZ.umi = sea;
    }], [80, '', function () {
      var o = { hinshitsu: HQ, eiga: KAKIDASHI, shiken: Q_SHIKEN };
      if (window.HZ_SUSUMI) return HZ.machi.buildDan(scene, SET, o, out);
      out = HZ.machi.build(scene, SET, o);
    }], [3, '遠くの島を浮かべています', function () {
    HZ.mori.setRenderer(renderer);
    (HZ.mori.meshes || []).forEach(function (m) { if (m.material && m.material.isMeshLambertMaterial) HZ.hikari.patch(m.material); });
    riverU = { cNear: { value: new THREE.Color() }, cFar: { value: new THREE.Color() }, cHor: { value: new THREE.Color() }, sunDir: seaU.sunDir, sunCol: seaU.sunCol, glit: { value: 0.6 }, fogC: seaU.fogC, fogD: seaU.fogD, kawa: { value: 1 }, camFw: seaU.camFw, mokei: seaU.mokei };
    if (HZ.machi.kawa) { HZ.machi.kawa.material = umiMat(riverU); scene.add(HZ.machi.kawa); }
    HZ.machiOut = out;
    HZ.hikari.setMokei(Q_MOKEI, SET.iro['白い模型']);
    var tdl = []; (HZ.machi.rows || []).forEach(function (r) { if (r['部品'] === '港の灯台') tdl.push([r.x, r.z, (r['直径'] || 3) * 0.5 + 1.3]); }); HZ.hikari.setToudai(tdl);
    (HZ.machi.rows || []).forEach(function (r) {
      if (r['部品'] === 'タワー') { var tp = HZ.buhin.ichi(r), tg = HZ.chikei.H(tp[0], tp[1]), hs = r['階の高さ'] || [4.5, 3.1];
        HZ.hikari.setTower(tp[0], tp[1], (r['はば'] || 22) * 0.78, tg, hs[0] + (r['階'] - 1) * hs[1]); }
    });
    HZ.hikari.heya(HQ['窓の奥の部屋'] == null ? true : HQ['窓の奥の部屋']);
    if (Q_MOKEI) { (HZ.mori.meshes || []).forEach(function (m) { if (!(m.material && m.material.isMeshLambertMaterial)) m.visible = false; }); }
    makeFar();
    makeTamari(); makeUtsuri(); makeTokei();
    postInit();
    setNuri(Q_NURI);
    HZ._dbg = { scene: scene, camera: function () { return camera; }, renderer: renderer, sun: sun, hemi: hemi,
      frame: function () { renderFrame(); } };
    nakaRoot = new THREE.Group(); nakaRoot.name = '中'; scene.add(nakaRoot);
    window.addEventListener('resize', onResize);
    }], [8, '光と影を合わせています', onResize]];
  }
  var kumoG = null, kumoU = null, KUMO_SEED = 1, SORA = null, SORA_SEED = 1;
  function makeSky() {
    skyU = {
      top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, hor: { value: new THREE.Color() },
      glow: { value: new THREE.Color() }, glowI: { value: 0.5 }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, disc: { value: 1 },
      antiHor: { value: new THREE.Color() }, band: { value: new THREE.Color() }, bandI: { value: 0 },
      cLit: { value: new THREE.Color('#fffbe8') }, cKage: { value: new THREE.Color('#c8cfe6') }, cObi: { value: new THREE.Color('#dfe6f0') },
      uSuji: { value: 0.6 }, uObi: { value: 0.7 }, uSeed: { value: 1 }, uNuri: HZ.hikari.U.uNuri
    };
    var NOISE = [
      'float hs(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }',
      'float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hs(i), hs(i+vec2(1,0)), f.x), mix(hs(i+vec2(0,1)), hs(i+vec2(1,1)), f.x), f.y); }',
      'float fbm(vec2 p){ float s = 0.0, a = 0.55; for (int i = 0; i < 5; i++){ s += a * vn(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }'].join('\n');
    var mat = new THREE.ShaderMaterial({
      uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: ['#include <common>', '#include <logdepthbuf_pars_vertex>', 'varying vec3 vD;',
        'void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);', '#include <logdepthbuf_vertex>', '}'].join('\n'),
      fragmentShader: ['#include <common>', '#include <logdepthbuf_pars_fragment>',
        'uniform vec3 top; uniform vec3 mid; uniform vec3 hor; uniform vec3 glow; uniform float glowI; uniform vec3 sunDir; uniform float disc; uniform vec3 antiHor; uniform vec3 band; uniform float bandI;',
        'uniform vec3 cLit; uniform vec3 cKage; uniform vec3 cObi; uniform float uSuji; uniform float uObi; uniform float uSeed; uniform float uNuri; varying vec3 vD;',
        NOISE,
        'void main(){', '#include <logdepthbuf_fragment>',
        '  vec3 d = normalize(vD); float h = d.y;',
        '  vec3 c = mix(hor, mid, smoothstep(-0.02, 0.24, h));',
        '  c = mix(c, top, smoothstep(0.20, 0.90, h));',
        '  vec2 sh = normalize(vec2(sunDir.x, sunDir.z) + 1e-5); float anti = max(-dot(normalize(vec2(d.x, d.z) + 1e-5), sh), 0.0); anti = anti * anti;',
        '  c = mix(c, antiHor, anti * bandI * (1.0 - smoothstep(0.0, 0.07, h)));',
        '  c = mix(c, band, anti * bandI * exp(-pow((h - 0.11) / 0.06, 2.0)) * 0.85);',
        '  float s = max(dot(d, sunDir), 0.0);',
        '  float hz = 1.0 - smoothstep(0.0, 0.5, abs(h));',
        '  c += glow * glowI * (pow(s, 6.0) * 0.6 + pow(s, 40.0) * 0.6) * (0.5 + 0.5 * hz);',
        '  if (h > 0.0) {',
        '    vec2 p = d.xz / (h + 0.12); vec2 w = vec2(cos(uSeed * 2.3), sin(uSeed * 2.3));',
        '    vec2 q = vec2(dot(p, w), dot(p, vec2(-w.y, w.x)));',
        '    float pt = smoothstep(0.50, 0.78, fbm(q * 0.28 + uSeed * 3.7));',
        '    float st = fbm(vec2(q.x * 0.55, q.y * 6.5) + 3.0 + uSeed);',
        '    float sm = smoothstep(0.50, 0.80, st) * pt * smoothstep(0.10, 0.30, h) * uSuji;',
        '    c = mix(c, mix(cKage, cLit, 0.8), sm * 0.75);',
        '    float az = atan(d.z, d.x);',
        '    float eg = 0.012 + 0.028 * fbm(vec2(az * 4.0, uSeed * 1.7));',
        '    float aw = fwidth(h - eg) * 0.8 + 1e-5;',
        '    float ob = (1.0 - smoothstep(eg - aw, eg + aw, h)) * smoothstep(0.48, 0.56, fbm(vec2(az * 1.6, 7.0 + uSeed))) * uObi;',
        '    vec3 oc = mix(cObi, mix(cObi, cLit, 0.7), smoothstep(eg - 0.010, eg - 0.002, h));',
        '    c = mix(c, oc, ob);',
        '  }',
        '  c = mix(c, vec3(1.0, 0.98, 0.92), smoothstep(0.99935, 0.9997, s) * disc);',
        '  if (uNuri > 0.5 && uNuri < 1.5) c = vec3(1.0);',
        '  gl_FragColor = vec4(c, 1.0);', '  #include <colorspace_fragment>', '}'].join('\n')
    });
    sky = new THREE.Mesh(new THREE.SphereGeometry(30000, 48, 24), mat);
    sky.renderOrder = -10; sky.frustumCulled = false;
    scene.add(sky);
    kumoU = {
      map: { value: window.HZ_SORA ? null : kumoAtlas() }, sunDir: skyU.sunDir, hor: skyU.hor,
      cLit: { value: new THREE.Color('#fff8e0') }, cKage: { value: new THREE.Color('#b9c3dc') }, cHi: { value: new THREE.Color('#fffdf2') },
      cSoko: { value: new THREE.Color('#ffb070') }, uSoko: { value: 0 }, uOp: { value: 1 }, uKasumi: { value: 0.35 }
    };
    var km = new THREE.ShaderMaterial({
      uniforms: kumoU, transparent: true, depthWrite: false, fog: false,
      vertexShader: ['#include <common>', '#include <logdepthbuf_pars_vertex>',
        'attribute vec4 aRect; attribute vec2 aLocal; attribute vec3 aDir; attribute vec3 aRight; uniform vec3 sunDir;',
        'varying vec2 vUv; varying vec2 vLoc; varying float vEl;',
        'void main(){',
        '  vec3 sp = normalize(sunDir - aDir * dot(sunDir, aDir)); float fl = dot(sp, aRight) > 0.0 ? 1.0 : 0.0;',
        '  float lx = fl > 0.5 ? 1.0 - aLocal.x : aLocal.x;',
        '  vUv = aRect.xy + vec2(lx, aLocal.y) * aRect.zw; vLoc = aLocal; vEl = aDir.y;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);', '#include <logdepthbuf_vertex>', '}'].join('\n'),
      fragmentShader: ['#include <common>', '#include <logdepthbuf_pars_fragment>',
        'uniform sampler2D map; uniform vec3 cLit; uniform vec3 cKage; uniform vec3 cHi; uniform vec3 cSoko; uniform vec3 hor; uniform float uSoko; uniform float uOp; uniform float uKasumi;',
        'varying vec2 vUv; varying vec2 vLoc; varying float vEl;',
        'void main(){', '#include <logdepthbuf_fragment>',
        '  vec4 t = texture2D(map, vUv); float a = t.a * uOp; if (a < 0.02) discard;',
        '  vec3 c = mix(cKage, cLit, t.g); c = mix(c, cHi, t.b * t.g);',
        '  float under = (1.0 - t.g) * (1.0 - smoothstep(0.10, 0.42, vLoc.y));',
        '  c = mix(c, cSoko, under * uSoko);',
        '  c = mix(c, hor, uKasumi * (1.0 - smoothstep(0.0, 0.18, vEl)));',
        '  gl_FragColor = vec4(c, a);', '  #include <colorspace_fragment>', '}'].join('\n')
    });
    kumoG = new THREE.Group(); kumoG.name = '雲'; kumoG.renderOrder = -5;
    var kmesh = new THREE.Mesh(new THREE.BufferGeometry(), km); kmesh.frustumCulled = false; kmesh.renderOrder = -5; kmesh.name = '雲の板';
    kumoG.add(kmesh); scene.add(kumoG);
    kumoNarabe(KUMO_SEED);
    clouds = [kmesh];
    if (window.HZ_SORA) {
      try {
        SORA = HZ_SORA.tsukuru({ hankei: 10000, tane: 1, bairitsu: HQ_NAME === 'sp' ? 0.5 : HQ_NAME === 'pc' ? 0.7 : 1 });
        SORA.dome.visible = false; SORA.root.name = '雲(HZ_SORA)'; scene.add(SORA.root);
        kumoG.visible = false;
      } catch (e) { console.warn('HZ_SORA が使えない', e); SORA = null; }
    }
    var sp2 = [], R2 = HZ.rand(5);
    for (var i = 0; i < 1400; i++) {
      var th = R2() * Math.PI * 2, y = 0.05 + R2() * 0.95, r = Math.sqrt(1 - y * y);
      sp2.push(Math.cos(th) * r * 25000, y * 25000, Math.sin(th) * r * 25000);
    }
    var sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp2, 3));
    stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xdfe8ff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85, depthWrite: false }));
    stars.renderOrder = -8; stars.frustumCulled = false;
    scene.add(stars);
    eSkyTsukuru();
  }
  var E_VMAX = 72, E_FILE = { asa: 'asa', hiru: 'hiru_hare', yuugata: 'yuugata', tasogare: 'tasogare', yoru: 'yoru' };
  var E_HIKARI = { asa: [0.30, 0.5], hiru: [0.16, 0.9], yuugata: [0.35, 0.4], tasogare: [0.18, 0], yoru: [0, 0] };
  var E_TENKI_NAME = { hare: '晴れ', nyudo: '入道雲', kumori: 'くもり', ame: '雨', seiten: '快晴', usugumo: 'うす雲' };
  var eSky = null, eU = null, eTex = {}, eActive = false, ePromise = null, eTenki = qp('tenki') || 'hare', eOff = qp('sorae') === '0';
  function eSkyTsukuru() {
    if (eOff) return;
    eU = { map: { value: null }, off: { value: 0 }, vMax: { value: E_VMAX * Math.PI / 180 }, topCol: { value: new THREE.Color() }, horCol: { value: new THREE.Color() },
      glowCol: { value: new THREE.Color('#fff3d0') }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, glowK: { value: 0 }, discK: { value: 0 } };
    var m = new THREE.ShaderMaterial({
      uniforms: eU, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: ['#include <common>', '#include <logdepthbuf_pars_vertex>', 'varying vec3 vD;',
        'void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);', '#include <logdepthbuf_vertex>', '}'].join('\n'),
      fragmentShader: ['#include <common>', '#include <logdepthbuf_pars_fragment>',
        'uniform sampler2D map; uniform float off; uniform float vMax; uniform vec3 topCol; uniform vec3 horCol; uniform vec3 glowCol; uniform vec3 sunDir; uniform float glowK; uniform float discK;',
        'varying vec3 vD;',
        'void main(){', '#include <logdepthbuf_fragment>',
        '  vec3 d = normalize(vD);',
        '  float az = atan(d.x, -d.z);',
        '  float el = asin(clamp(d.y, -1.0, 1.0));',
        '  float v = el / vMax;',
        '  vec3 img = texture2D(map, vec2(fract(az / 6.2831853 - off), clamp(v, 0.002, 0.998))).rgb;',
        '  vec3 c = mix(img, topCol, smoothstep(0.78, 1.0, v));',
        '  c = mix(horCol, c, smoothstep(-0.004, 0.012, el));',
        '  float s = max(dot(d, sunDir), 0.0);',
        '  c += glowCol * (pow(s, 24.0) * glowK + pow(s, 900.0) * glowK * 1.2 + smoothstep(0.99935, 0.9997, s) * discK);',
        '  gl_FragColor = vec4(c, 1.0);', '  #include <colorspace_fragment>', '}'].join('\n')
    });
    eSky = new THREE.Mesh(new THREE.SphereGeometry(29000, 64, 32), m);
    eSky.name = '空の絵'; eSky.renderOrder = -9; eSky.frustumCulled = false; eSky.visible = false;
    scene.add(eSky);
  }
  function eName(t) {
    if (JIKAN[t] && JIKAN[t]['空の絵']) return JIKAN[t]['空の絵'];
    if (window.HZ_SORA_E && eTenki === 'seiten' && window.HZ_SORA_E[t]) return window.HZ_SORA_E[t];
    if (eTenki === 'seiten' || eTenki === 'usugumo') return eTenki + '_' + (E_FILE[t] ? t : 'hiru');
    if (eTenki === 'kumori' || eTenki === 'ame') return t === 'yoru' || t === 'tasogare' ? E_FILE[t] : eTenki;
    if (eTenki === 'nyudo' && t === 'hiru') return 'hiru_nyudo';
    return E_FILE[t] || 'hiru_hare';
  }
  function eHakaru(img) {
    var cv = document.createElement('canvas'); cv.width = 256; cv.height = 64;
    var g = cv.getContext('2d'); g.drawImage(img, 0, 0, 256, 64);
    var d = g.getImageData(0, 0, 256, 64).data;
    function avg(y0, y1) { var r = 0, gg = 0, b = 0, n = 0; for (var y = y0; y < y1; y++) for (var x = 0; x < 256; x++) { var o = (y * 256 + x) * 4; r += d[o]; gg += d[o + 1]; b += d[o + 2]; n++; } return [r / n / 255, gg / n / 255, b / n / 255]; }
    var best = 0, bx = 0;
    for (var x = 0; x < 256; x++) { var sm = 0; for (var y = 44; y < 64; y++) for (var k = -6; k <= 6; k++) { var o2 = (y * 256 + ((x + k + 256) % 256)) * 4; sm += d[o2] * 1.2 + d[o2 + 1] - d[o2 + 2] * 0.5; } if (sm > best) { best = sm; bx = x; } }
    return { top: avg(0, 3), hor: avg(61, 64), akarui: (bx + 0.5) / 256 };
  }
  function eYomu(name) {
    if (eTex[name]) return eTex[name].p;
    var E = eTex[name] = { ok: false };
    E.p = new Promise(function (res) {
      var img = new Image();
      img.onload = function () {
        try {
          var tx = new THREE.Texture(img); tx.colorSpace = THREE.SRGBColorSpace; tx.generateMipmaps = false; tx.minFilter = THREE.LinearFilter; tx.magFilter = THREE.LinearFilter;
          tx.wrapS = THREE.RepeatWrapping; tx.needsUpdate = true;
          E.tex = tx; E.m = eHakaru(img); E.ok = true;
        } catch (e) { console.warn('空の絵', name, e); }
        res(E);
      };
      img.onerror = function () { console.warn('空の絵が読めない', name); res(E); };
      img.src = 'sora_e/' + name + (HQ_NAME === 'sp' ? '_sp' : '') + '.jpg';
    });
    return E.p;
  }
  function eSet(t) {
    if (!eSky) return Promise.resolve();
    var name = eName(t);
    ePromise = eYomu(name).then(function (E) {
      if (eName(nowTime) !== name) return;
      if (!E.ok) { eActive = false; eVis(); return; }
      if ((JIKAN[t] && JIKAN[t]['冬の色をかけない']) || (window.HZ_SORA_E && window.HZ_SORA_E[t] === name)) E.tex.userData.fuyuNashi = true;
      eU.map.value = E.tex;
      eU.topCol.value.setRGB(E.m.top[0], E.m.top[1], E.m.top[2], THREE.SRGBColorSpace);
      eU.horCol.value.setRGB(E.m.hor[0], E.m.hor[1], E.m.hor[2], THREE.SRGBColorSpace);
      var d = HZ.sunDir || new THREE.Vector3(0, 1, 0), az = Math.atan2(d.x, -d.z) / (Math.PI * 2);
      var awase = (t === 'asa' || t === 'yuugata' || t === 'tasogare') && name === E_FILE[t];
      var kaku = name.indexOf('seiten_') === 0 || name.indexOf('usugumo_') === 0;
      eU.off.value = kaku ? az - 0.5 : awase ? az - E.m.akarui : 0.37;
      eU.sunDir.value.copy(d);
      var hk = (JIKAN[t] && JIKAN[t]['空の光り']) || E_HIKARI[t] || [0, 0], kumo = name === 'kumori' || name === 'ame';
      eU.glowK.value = kumo ? 0 : hk[0]; eU.discK.value = kumo ? 0 : hk[1];
      eU.glowCol.value.set((TIMES[t] && TIMES[t].glow) || '#fff3d0');
      eActive = true; eVis(); dirty = true; render();
    });
    return ePromise;
  }
  function eVis() {
    var an = NURI_NOW === 'anime', on = eActive && an;
    if (eSky) eSky.visible = on;
    if (sky) sky.visible = !on;
    if (on) { if (kumoG) kumoG.visible = false; if (SORA) SORA.kumo.visible = false; if (stars) stars.visible = false; }
    if (on && SORA && HQ_NAME !== 'eiga') SORA.kumo.traverse(function (o) { if (o.material && o.material.map) o.material.map.dispose(); });
  }
  var AME_HAI = new THREE.Color('#8e9ca0'), AME_KUUKI = new THREE.Color('#a3aeb2'), AME_NAMI = new THREE.Color('#d9dddc'), _hsl = {};
  function ameIro(c) { c.getHSL(_hsl); c.setHSL(_hsl.h, _hsl.s * 0.5, _hsl.l * 0.92 + 0.02); c.lerp(AME_HAI, 0.18); }
  function ameUmi() {
    ameIro(seaU.cNear.value); ameIro(seaU.cFar.value); ameIro(seaU.cHor.value);
    seaU.glit.value *= 0.15;
    if (seaU.cNami) seaU.cNami.value.lerp(AME_NAMI, 0.5);
    if (riverU) { ameIro(riverU.cNear.value); ameIro(riverU.cFar.value); ameIro(riverU.cHor.value); }
    var HU = HZ.hikari && HZ.hikari.U; if (HU && HU.uKuuki) HU.uKuuki.value.lerp(AME_KUUKI, 0.65);
  }
  function eTenkiSet(tk) {
    eTenki = E_TENKI_NAME[tk] ? tk : 'hare';
    setTime(nowTime);
    return eTenki;
  }
  var KUMO_RECT = [
    { k: 'nyuudou', r: [0, 0, 1024, 1024] }, { k: 'nyuudou', r: [1024, 0, 1024, 1024] },
    { k: 'sekiun', r: [0, 1024, 1024, 512] }, { k: 'sekiun', r: [1024, 1024, 1024, 512] }, { k: 'sekiun', r: [0, 1536, 1024, 512] },
    { k: 'chiisai', r: [1024, 1536, 512, 256] }, { k: 'chiisai', r: [1536, 1536, 512, 256] }, { k: 'chiisai', r: [1024, 1792, 512, 256] }, { k: 'chiisai', r: [1536, 1792, 512, 256] }
  ];
  function kumoAtlas() {
    var S = 2048, cv = document.createElement('canvas'); cv.width = cv.height = S;
    var g = cv.getContext('2d'), R = HZ.rand(77);
    KUMO_RECT.forEach(function (K, idx) {
      var x0 = K.r[0], y0 = K.r[1], W = K.r[2], H = K.r[3];
      g.save(); g.translate(x0, y0); g.beginPath(); g.rect(0, 0, W, H); g.clip();
      var puffs = [], yb, i, t, r;
      if (K.k === 'nyuudou') {
        yb = H * 0.93;
        var L = 7, cx = W * (0.46 + R() * 0.08);
        for (var lv = 0; lv < L; lv++) {
          var tt = lv / (L - 1), wd = W * (0.80 - 0.46 * tt) * (0.9 + R() * 0.2), n = (lv < 2 ? 5 : lv < 5 ? 4 : 3) + ((R() * 2) | 0);
          var rr = W * (0.11 - 0.025 * tt);
          for (i = 0; i < n; i++) {
            var px = cx + (i / (n - 1) - 0.5) * wd + (R() - 0.5) * rr * 0.6 + tt * W * 0.04;
            puffs.push([px, yb - rr * 0.7 - tt * H * 0.68 - R() * rr * 0.5, rr * (0.7 + R() * 0.6)]);
          }
        }
      } else if (K.k === 'sekiun') {
        yb = H * 0.86;
        var n1 = 8 + ((R() * 4) | 0);
        for (i = 0; i < n1; i++) { t = i / (n1 - 1); r = W * (0.075 + 0.07 * (1 - Math.abs(t - 0.5) * 1.6)) * (0.85 + R() * 0.3); puffs.push([W * (0.10 + t * 0.80) + (R() - 0.5) * 20, yb - r * 0.62, r]); }
        var n2 = 3 + ((R() * 3) | 0);
        for (i = 0; i < n2; i++) { t = i / Math.max(1, n2 - 1); r = W * (0.085 + R() * 0.05); puffs.push([W * (0.30 + t * 0.40) + (R() - 0.5) * 40, yb - W * 0.12 - r * 0.7 - R() * 20, r]); }
        if (R() < 0.8) { r = W * (0.07 + R() * 0.04); puffs.push([W * (0.42 + R() * 0.16), yb - W * 0.24 - r * 0.6, r]); }
      } else {
        yb = H * 0.84;
        var n3 = 4 + ((R() * 3) | 0);
        for (i = 0; i < n3; i++) { t = i / (n3 - 1); r = W * (0.09 + 0.07 * (1 - Math.abs(t - 0.5) * 1.8)) * (0.8 + R() * 0.4); puffs.push([W * (0.14 + t * 0.72), yb - r * 0.6 - R() * 10, r]); }
      }
      puffs.sort(function (a, b) { return b[1] - a[1]; });
      var ytop = 1e9; puffs.forEach(function (P) { ytop = Math.min(ytop, P[1] - P[2]); });
      puffs.forEach(function (P) {
        var x = P[0], y = P[1], rr2 = P[2];
        g.fillStyle = 'rgb(255,0,0)'; g.beginPath(); g.arc(x, y, rr2, 0, 7); g.fill();
        g.save(); g.beginPath(); g.arc(x, y, rr2, 0, 7); g.clip();
        g.fillStyle = 'rgb(255,255,0)'; g.beginPath(); g.arc(x - rr2 * 0.07, y - rr2 * 0.13, rr2 * 0.93, 0, 7); g.fill();
        g.restore();
      });
      puffs.slice(-3).forEach(function (P) {
        var x = P[0], y = P[1], rr2 = P[2];
        g.save(); g.beginPath(); g.arc(x - rr2 * 0.07, y - rr2 * 0.13, rr2 * 0.93, 0, 7); g.clip();
        g.fillStyle = 'rgb(255,255,255)'; g.beginPath(); g.arc(x - rr2 * 0.30, y - rr2 * 0.52, rr2 * 0.62, 0, 7); g.fill(); g.restore();
      });
      var hh = yb - ytop, yk = yb - hh * (K.k === 'nyuudou' ? 0.22 : 0.34);
      g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgb(255,0,0)'; g.beginPath(); g.moveTo(0, H);
      for (var xx = 0; xx <= W; xx += 8) g.lineTo(xx, yk + Math.sin(xx * 0.021 + idx) * hh * 0.035 + Math.sin(xx * 0.057 + idx * 2) * hh * 0.02);
      g.lineTo(W, H); g.closePath(); g.fill();
      g.globalCompositeOperation = 'destination-out'; g.fillRect(0, yb, W, H - yb);
      g.globalCompositeOperation = 'source-over';
      g.restore();
    });
    var t2 = new THREE.CanvasTexture(cv); t2.colorSpace = THREE.NoColorSpace; t2.anisotropy = 4; t2.premultiplyAlpha = false;
    return t2;
  }
  function kumoNarabe(seed) {
    KUMO_SEED = seed;
    var R = HZ.rand(1000 + seed * 17), P = [], UVR = [], LOC = [], DIR = [], RGT = [], idx = [], n = 0, Y = new THREE.Vector3(0, 1, 0);
    var used = [];
    function ok(az, el, w) { for (var i = 0; i < used.length; i++) { var u = used[i], da = Math.abs(((az - u[0] + 540) % 360) - 180); if (da < (w + u[2]) * 0.42 && Math.abs(el - u[1]) < (w + u[2]) * 0.3) return false; } return true; }
    function put(kind, az, el, wDeg, dist) {
      var cand = KUMO_RECT.map(function (K, i) { return i; }).filter(function (i) { return KUMO_RECT[i].k === kind; });
      var K = KUMO_RECT[cand[(R() * cand.length) | 0]], asp = K.r[3] / K.r[2];
      var dir = dirFrom(az, el + wDeg * asp * 0.5 * 0.9);
      var w = 2 * dist * Math.tan(wDeg * Math.PI / 360), h = w * asp;
      var up = Y.clone().addScaledVector(dir, -dir.y).normalize(), rt = new THREE.Vector3().crossVectors(dir, up).normalize();
      var c = dir.clone().multiplyScalar(dist);
      var rect = [K.r[0] / 2048, 1 - (K.r[1] + K.r[3]) / 2048, K.r[2] / 2048, K.r[3] / 2048];
      [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (L) {
        var p = c.clone().addScaledVector(rt, (L[0] - 0.5) * w).addScaledVector(up, (L[1] - 0.5) * h);
        P.push(p.x, p.y, p.z); UVR.push(rect[0], rect[1], rect[2], rect[3]); LOC.push(L[0], L[1]); DIR.push(dir.x, dir.y, dir.z); RGT.push(rt.x, rt.y, rt.z);
      });
      idx.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
      used.push([az, el, wDeg]);
    }
    function tries(kind, cnt, el0, el1, w0, w1, dist) {
      for (var i = 0, t = 0; i < cnt && t < 200; t++) { var az = R() * 360, el = el0 + R() * (el1 - el0), w = w0 + R() * (w1 - w0); if (ok(az, el, w)) { put(kind, az, el, w, dist); i++; } }
    }
    tries('nyuudou', 1, -0.8, 0.2, 15, 20, 16000);
    tries('sekiun', 6 + ((R() * 3) | 0), 1.5, 12, 11, 19, 12000);
    tries('chiisai', 9 + ((R() * 4) | 0), 10, 42, 4, 8, 9000);
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('aRect', new THREE.Float32BufferAttribute(UVR, 4));
    g.setAttribute('aLocal', new THREE.Float32BufferAttribute(LOC, 2));
    g.setAttribute('aDir', new THREE.Float32BufferAttribute(DIR, 3));
    g.setAttribute('aRight', new THREE.Float32BufferAttribute(RGT, 3));
    g.setIndex(idx);
    var me = kumoG.children[0]; if (me.geometry) me.geometry.dispose(); me.geometry = g;
    if (skyU) skyU.uSeed.value = 1 + (seed % 7) * 0.913;
  }
  var farLights, farMeshes = [];
  function makeFar() {
    var mat = HZ.hikari.patch(new THREE.MeshLambertMaterial({ color: 0x6f9a74 }));
    var isl =[[5200, -2600, 900, 160], [7800, 1400, 1700, 300], [4300, 3900, 1200, 120], [9500, -5200, 2200, 380]];
    isl.forEach(function (I) {
      var g = new THREE.SphereGeometry(1, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2);
      var p = g.attributes.position;
      for (var i = 0; i < p.count; i++) { var y = p.getY(i); p.setY(i, Math.pow(y, 1.6) * (0.8 + 0.4 * HZ.noise(p.getX(i) * 3 + I[0], p.getZ(i) * 3))); }
      g.computeVertexNormals();
      var me = new THREE.Mesh(g, mat); me.position.set(I[0], -4, I[1]); me.scale.set(I[2], I[3], I[2] * 0.55);
      scene.add(me); farMeshes.push(me);
    });
    var lp = [], R = HZ.rand(31), kumi = new HZ.Kumi();
    var towns = [[150, -2050, 260], [140, -3100, 220], [160, 2250, 280], [150, 3300, 240], [5200, -2600, 200], [7800, 1300, 260]];
    towns.forEach(function (T, ti) {
      for (var i = 0; i < (ti < 4 ? 160 : 60); i++) {
        var z = T[1] + (R() - 0.5) * T[2] * 2, x = ti < 4 ? HZ.chikei.coastX(z) - 15 - R() * 90 : T[0] + (R() - 0.5) * 500;
        var y = ti < 4 ? HZ.chikei.H(x, z) : 10 + R() * 30;
        if (ti < 4 && (y > 30 || y < 1)) continue;
        lp.push(x, y + 4, z);
        if (ti < 4 && HZ.FAR_IE) {
          var w = 8 + R() * 8, h = 5 + R() * 6;
          var m = new THREE.Matrix4().compose(new THREE.Vector3(x, y - 1, z), new THREE.Quaternion(), new THREE.Vector3(w, h, w * 0.8));
          kumi.add('kabe', HZ.hina.box, m, HZ.col(R() < 0.6 ? '#e8e4da' : '#9aa3b0'));
        }
      }
    });
    var me2 = kumi.mesh('kabe', HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true }))); if (me2) { scene.add(me2); farMeshes.push(me2); }
    var g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
    farLights = new THREE.Points(g2, new THREE.PointsMaterial({ color: 0xffd58a, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0.9, fog: false }));
    farLights.visible = false;
    scene.add(farLights);
  }
  var NAMI = null;
  function namiBake() {
    var t0 = performance.now(), CH = HZ.chikei, xmin = 1e9, xmax = -1e9, z0 = -1300, z1 = 1300, z;
    for (z = z0; z <= z1; z += 20) { var cx = CH.coastX(z); if (isFinite(cx)) { xmin = Math.min(xmin, cx); xmax = Math.max(xmax, cx); } }
    if (!(xmax > xmin - 1)) return null;
    var x0 = xmin - 40, x1 = xmax + 110, st = 2.5, nx = Math.ceil((x1 - x0) / st), nz = Math.ceil((z1 - z0) / st);
    var m = new Float32Array(nx * nz), i, j;
    for (j = 0; j < nz; j++) {
      var zz = z0 + (j + 0.5) * st, cxx = CH.coastX(zz);
      for (i = 0; i < nx; i++) {
        var xx = x0 + (i + 0.5) * st;
        if (xx < cxx - 30) { m[j * nx + i] = 1; continue; }
        if (xx > cxx + 100) { m[j * nx + i] = 0; continue; }
        m[j * nx + i] = CH.H(xx, zz) > 0.15 ? 1 : 0;
      }
    }
    function blur(a, r) {
      var b = new Float32Array(a.length), x, y, k, s;
      for (y = 0; y < nz; y++) { s = 0; for (k = -r; k <= r; k++) s += a[y * nx + Math.min(nx - 1, Math.max(0, k))];
        for (x = 0; x < nx; x++) { b[y * nx + x] = s / (2 * r + 1); s += a[y * nx + Math.min(nx - 1, x + r + 1)] - a[y * nx + Math.max(0, x - r)]; } }
      for (x = 0; x < nx; x++) { s = 0; for (k = -r; k <= r; k++) s += b[Math.min(nz - 1, Math.max(0, k)) * nx + x];
        for (y = 0; y < nz; y++) { a[y * nx + x] = s / (2 * r + 1); s += b[Math.min(nz - 1, y + r + 1) * nx + x] - b[Math.max(0, y - r) * nx + x]; } }
    }
    blur(m, 3); blur(m, 3);
    var px = new Uint8Array(nx * nz * 4);
    for (i = 0; i < nx * nz; i++) { var v = Math.round(Math.min(1, m[i]) * 255); px[i * 4] = v; px[i * 4 + 1] = v; px[i * 4 + 2] = v; px[i * 4 + 3] = 255; }
    var tex = new THREE.DataTexture(px, nx, nz, THREE.RGBAFormat); tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
    NAMI = { tex: tex, rect: new THREE.Vector4(x0, z0, x1 - x0, z1 - z0), ms: Math.round(performance.now() - t0) };
    return NAMI;
  }
  function umiMat(U) {
    var HU = HZ.hikari.U;
    U.uNami = U.uNami || { value: NAMI ? NAMI.tex : null }; U.uNamiR = U.uNamiR || { value: NAMI ? NAMI.rect : new THREE.Vector4(0, 0, 1, 1) };
    U.uNamiOn = U.uNamiOn || { value: NAMI ? 1 : 0 }; U.cNami = U.cNami || { value: new THREE.Color('#f4f6f2') };
    U.uSoraTop = skyU.top; U.uSoraMid = skyU.mid; U.uSoraHor = skyU.hor; U.uSoraKumo = skyU.cLit;
    U.uSoraOn = { value: (!U.kawa || !U.kawa.value) && ((HQ && HQ['細部']) | 0) >= 1 ? 1 : 0 };
    U.uKuuki = HU.uKuuki; U.uKuukiL = HU.uKuukiL; U.uKuukiMax = HU.uKuukiMax; U.uKuukiKara = HU.uKuukiKara; U.uNuri = HU.uNuri; U.uOkunai = HU.uOkunai;
    return new THREE.ShaderMaterial({
      uniforms: U,
      vertexShader: ['#include <common>', '#include <logdepthbuf_pars_vertex>', 'varying vec3 vW;',
        'void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;', '#include <logdepthbuf_vertex>', '}'].join('\n'),
      fragmentShader: ['#include <common>', '#include <logdepthbuf_pars_fragment>',
        'uniform vec3 cNear; uniform vec3 cFar; uniform vec3 cHor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float glit; uniform float kawa; uniform vec2 camFw; uniform float mokei;',
        'uniform vec3 uSoraTop; uniform vec3 uSoraMid; uniform vec3 uSoraHor; uniform vec3 uSoraKumo; uniform float uSoraOn;',
        'uniform sampler2D uNami; uniform vec4 uNamiR; uniform float uNamiOn; uniform vec3 cNami; uniform vec3 uKuuki; uniform float uKuukiL; uniform float uKuukiMax; uniform float uKuukiKara; uniform float uNuri; uniform float uOkunai;',
        'varying vec3 vW;',
        'float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }',
        'float vn(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f); return mix(mix(hs(i),hs(i+vec2(1,0)),u.x), mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),u.x), u.y); }',
        'void main(){', '  #include <logdepthbuf_fragment>',
        '  vec3 d = cameraPosition - vW; float dist = length(d); vec3 V = d / dist;',
        '  vec2 fw = camFw; vec2 rt = vec2(fw.y, -fw.x); float a = dot(vW.xz, rt), b = dot(vW.xz, fw);',
        '  vec3 col = mix(cNear, cFar, smoothstep(30.0, 2600.0, dist));',
        '  col *= 0.95 + 0.09 * vn(vec2(a * 0.004, b * 0.012));',
        '  float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0); col = mix(col, cHor, fres * 0.8 * (1.0 - 0.4 * uOkunai) * smoothstep(150.0, 2500.0, dist));',
        '  if (uSoraOn > 0.5) {',
        '    vec3 Rr = reflect(-V, vec3(0.0, 1.0, 0.0)); float el = clamp(Rr.y, 0.0, 1.0);',
        '    vec3 sc = mix(uSoraHor, uSoraMid, smoothstep(0.0, 0.35, el)); sc = mix(sc, uSoraTop, smoothstep(0.35, 1.0, el));',
        '    vec2 kq = Rr.xz / (el + 0.22); float kn = vn(kq * 1.7 + 7.3) * 0.6 + vn(kq * 4.1) * 0.4; sc = mix(sc, uSoraKumo, smoothstep(0.52, 0.8, kn) * 0.55);',
        '    float yo = 1.0 - clamp(V.y, 0.0, 1.0); float rw = (0.05 + 0.2 * pow(yo, 3.0)) * (1.0 - 0.7 * uOkunai);',
        '    rw *= 0.78 + 0.22 * vn(vec2(a / dist * 60.0, max(cameraPosition.y, 1.0) / dist * 700.0));',
        '    col = mix(col, sc, clamp(rw, 0.0, 0.26));',
        '  }',
        '  vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0)); float s = max(dot(R, sunDir), 0.0);',
        '  float ax = a / dist, sy = max(cameraPosition.y, 1.0) / dist;',
        '  float nn = vn(vec2(ax * 70.0, sy * 900.0) + 3.1) * 0.65 + vn(vec2(ax * 160.0, sy * 2100.0)) * 0.35;',
        '  float wide = pow(s, 3.0), lobe = pow(s, 18.0);',
        '  float th = 0.80 - 0.30 * lobe; float aw = fwidth(nn) * 0.7 + 1e-4;',
        '  float m = smoothstep(th - aw, th + aw, nn) * clamp(wide * 1.5, 0.0, 1.0);',
        '  vec3 kira = mix(sunCol * 1.25, vec3(1.0), 0.45);',
        '  col = mix(col, kira, m * clamp(glit, 0.0, 1.2) * (kawa > 0.5 ? 0.6 : 1.0));',
        '  col = mix(col, sunCol * 1.1, pow(s, 8.0) * 0.22 * glit);',
        '  col += sunCol * pow(s, 900.0) * 1.2 * glit;',
        '  float nk = vn(vec2(ax * 260.0, sy * 3000.0) + 9.7); float ak = fwidth(nk) * 0.7 + 1e-4;',
        '  col = mix(col, vec3(1.0), smoothstep(0.93 - ak, 0.93 + ak, nk) * 0.35 * (1.0 - smoothstep(30.0, 300.0, dist)) * clamp(glit, 0.0, 1.0));',
        '  if (kawa < 0.5 && uNamiOn > 0.5) {',
        '    vec2 uvn = (vW.xz - uNamiR.xy) / uNamiR.zw;',
        '    if (uvn.x > 0.0 && uvn.x < 1.0 && uvn.y > 0.0 && uvn.y < 1.0) {',
        '      float f = texture2D(uNami, uvn).r;',
        '      float wv = vn(vW.xz * 0.11) - 0.5, wv2 = vn(vW.xz * 0.035 + 4.0);',
        '      float v = f + wv * 0.10; float a2 = fwidth(v) * 0.8 + 1e-4;',
        '      float l1 = smoothstep(0.40 - a2, 0.40 + a2, v) * (1.0 - smoothstep(0.85 - a2, 0.85 + a2, v));',
        '      float l2 = smoothstep(0.22 - a2, 0.22 + a2, v) * (1.0 - smoothstep(0.27 - a2, 0.27 + a2, v)) * step(0.45, wv2);',
        '      float nami = max(l1, l2 * 0.85) * (1.0 - smoothstep(400.0, 1600.0, dist));',
        '      col = mix(col, cNami, nami);',
        '    }',
        '  }',
        '  if (mokei > 0.5) col = mix(vec3(0.66,0.76,0.80), col, 0.15);',
        '  col = mix(col, uKuuki, min(uKuukiMax, 1.0 - exp(-max(dist - uKuukiKara, 0.0) / uKuukiL)) * 0.55 * (1.0 - 0.55 * uOkunai));',
        '  if (uNuri > 0.5 && uNuri < 1.5) col = vec3(0.92);',
        '  if (uNuri > 1.5 && uNuri < 2.5) col = kawa > 0.5 ? vec3(0.19, 0.44, 0.75) : vec3(0.19, 0.44, 0.75);',
        '  gl_FragColor = vec4(col, 1.0);', '  #include <colorspace_fragment>', '}'].join('\n')
    });
  }
  var tamariMesh = null, tamariN = 0;
  var TAMARI_HOLE = [], TAMARI_HN = { value: 0 };
  for (var th = 0; th < 2; th++) TAMARI_HOLE.push(new THREE.Vector4(0, 0, 0, 0));
  function tamariHoleSet(ima) {
    var b = [1e9, -1e9, 1e9, -1e9], n = 0;
    if (ima && ima.naka && ima.naka.rooms) ima.naka.rooms.forEach(function (r) {
      if (!r.wpoly) return;
      r.wpoly.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.max(b[1], q[0]); b[2] = Math.min(b[2], q[1]); b[3] = Math.max(b[3], q[1]); }); n = 1;
    });
    if (n) TAMARI_HOLE[0].set(b[0], b[2], b[1], b[3]);
    TAMARI_HN.value = n;
  }
  var CLIP_PL = [new THREE.Plane(new THREE.Vector3(1, 0, 0), 0), new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
                 new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)], CLIP_ON = false;
  function machiClipSet(ima) {
    var mats = HZ.machi && HZ.machi.mats; if (!mats) return;
    var b = [1e9, -1e9, 1e9, -1e9, 1e9, -1e9], n = 0;
    if (ima && ima.naka && ima.naka.rooms) ima.naka.rooms.forEach(function (r) {
      if (!r.wpoly) return;
      r.wpoly.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.max(b[1], q[0]); b[2] = Math.min(b[2], q[1]); b[3] = Math.max(b[3], q[1]); });
      b[4] = Math.min(b[4], r.y - 0.1); b[5] = Math.max(b[5], r.y + (r.ceil || 2.4) + 0.05); n = 1;
    });
    if (n) {
      var e = 0.03;
      CLIP_PL[0].constant = -(b[1] - e); CLIP_PL[1].constant = b[0] + e; CLIP_PL[2].constant = -b[5]; CLIP_PL[3].constant = b[4]; CLIP_PL[4].constant = -(b[3] - e); CLIP_PL[5].constant = b[2] + e;
    }
    var on = !!n;
    if (on === CLIP_ON) return;
    CLIP_ON = on; renderer.localClippingEnabled = true;
    ['kabe', 'kabe2', 'usui', 'ami', 'moji'].forEach(function (k) {
      var m = mats[k]; if (!m) return;
      m.clippingPlanes = on ? CLIP_PL : null; m.clipIntersection = on; m.needsUpdate = true;
    });
  }
  function sakaSugi(x, z, h, r) {
    var H = HZ.chikei.H, mx = 0, d = r * 0.8;
    [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]].forEach(function (q) { mx = Math.max(mx, Math.abs(H(x + q[0] * d, z + q[1] * d) - h)); });
    return mx > 1.2;
  }
  function makeTamari() {
    var T = HZ.buhin._tamari || {}; tamariN = HZ.buhin._tamariN || 0;
    var G = HZ.buhin._glows || [], have = Object.keys(T).map(function (k) { return T[k]; });
    for (var i = 0; i < G.length; i += 8) {
      if (G[i + 7] !== 3 && G[i + 7] !== 7) continue;
      var gx = G[i], gy = G[i + 1], gz = G[i + 2], h0 = HZ.chikei.H(gx, gz), hh = gy - h0;
      if (hh < 2.2 || hh > 9) continue;
      var dup = false; for (var j = 0; j < have.length && !dup; j++) if (Math.abs(have[j][0] - gx) < 3 && Math.abs(have[j][2] - gz) < 3) dup = true;
      if (dup) continue;
      var e = [gx, h0, gz, 2.4 + hh * 0.12, 1.0, 0.86, 0.62, 3]; have.push(e); T['g' + i] = e;
    }
    var seenT = {};
    for (var i2 = 0; i2 < G.length; i2 += 8) {
      var k2 = G[i2 + 7], gx2 = G[i2], gy2 = G[i2 + 1], gz2 = G[i2 + 2], sz2 = G[i2 + 6], h2 = HZ.chikei.H(gx2, gz2), hh2 = gy2 - h2;
      if (k2 === 5 && sz2 <= 1.0 && hh2 > 2.0 && hh2 < 6.5) {
        var ck = Math.round(gx2 / 4) + ',' + Math.round(gz2 / 4); if (seenT[ck]) continue; seenT[ck] = 1;
        if (sakaSugi(gx2, gz2, h2, 2.4 + hh2 * 0.12)) continue;
        T['c' + i2] = [gx2, h2, gz2, 2.4 + hh2 * 0.12, G[i2 + 3] * 0.34, G[i2 + 4] * 0.26, G[i2 + 5] * 0.16, 5];
      } else if (k2 === 8 && hh2 > 8 && !seenT['to' + Math.round(gx2 / 10) + ',' + Math.round(gz2 / 10)]) {
        seenT['to' + Math.round(gx2 / 10) + ',' + Math.round(gz2 / 10)] = 1;
        T['t' + i2] = [gx2, h2, gz2, 5.5 + hh2 * 0.25, 0.55 + G[i2 + 3] * 0.3, 0.6 + G[i2 + 4] * 0.3, 0.55 + G[i2 + 5] * 0.3, 8];
      }
    }
    var keys = Object.keys(T); if (!keys.length) return;
    if (tamariMesh) { scene.remove(tamariMesh); tamariMesh.geometry.dispose(); tamariMesh = null; }
    var P = [], UV = [], C = [], K = [], idx = [], n = 0;
    keys.forEach(function (k) {
      var t = T[k], x = t[0], y = t[1] + 0.3, z = t[2], r = t[3];
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) { P.push(x + q[0] * r, y, z + q[1] * r); UV.push(q[0], q[1]); C.push(t[4], t[5], t[6]); K.push(t[7]); });
      idx.push(n, n + 2, n + 1, n, n + 3, n + 2); n += 4;
    });
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
    g.setAttribute('aCol', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('aKumi', new THREE.Float32BufferAttribute(K, 1)); g.setIndex(idx);
    var HU = HZ.hikari.U;
    var m = new THREE.ShaderMaterial({
      uniforms: { uKumi: HU.uKumi, uYoru: HU.uYoru, uNuri: HU.uNuri, uTsuyosa: { value: 0.75 }, uHole: { value: TAMARI_HOLE }, uHoleN: TAMARI_HN },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      vertexShader: ['#include <common>', '#include <logdepthbuf_pars_vertex>', 'attribute vec3 aCol; attribute float aKumi; varying vec2 vQ; varying vec3 vC; varying float vK; varying vec2 vP;',
        'void main(){ vQ = uv; vC = aCol; vK = aKumi; vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);', '#include <logdepthbuf_vertex>', '}'].join('\n'),
      fragmentShader: ['#include <common>', '#include <logdepthbuf_pars_fragment>', 'uniform float uKumi[12]; uniform float uYoru; uniform float uNuri; uniform float uTsuyosa; uniform vec4 uHole[2]; uniform int uHoleN; varying vec2 vQ; varying vec3 vC; varying float vK; varying vec2 vP;',
        'void main(){', '#include <logdepthbuf_fragment>',
        '  if (uNuri > 0.5) discard;',
        '  for (int h = 0; h < 2; h++) { if (h >= uHoleN) break; if (vP.x > uHole[h].x && vP.x < uHole[h].z && vP.y > uHole[h].y && vP.y < uHole[h].w) discard; }',
        '  int k = int(vK + 0.5); float on = (k > 0 && k < 12) ? uKumi[k] : 0.0; on *= clamp((uYoru - 0.15) / 0.7, 0.0, 1.0);',
        '  float d = length(vQ); if (d > 1.0 || on < 0.01) discard;',
        '  float a = (1.0 - smoothstep(0.35, 1.0, d)) * 0.75 + (1.0 - smoothstep(0.0, 0.45, d)) * 0.25;',
        '  gl_FragColor = vec4(vC * a * on * uTsuyosa, 1.0);', '}'].join('\n')
    });
    tamariMesh = new THREE.Mesh(g, m); tamariMesh.name = '地面の光のたまり'; tamariMesh.frustumCulled = false; tamariMesh.renderOrder = 2;
    scene.add(tamariMesh);
  }
  var utsuriMesh = null, utsuriN = -1;
  function makeUtsuri() {
    var G = HZ.buhin._glows || []; utsuriN = G.length;
    if (utsuriMesh) { scene.remove(utsuriMesh); utsuriMesh.geometry.dispose(); utsuriMesh = null; }
    var CH = HZ.chikei, seen = {}, P = [], Cn = [], Q = [], K = [], B = [], UV = [], idx = [], n = 0;
    for (var i = 0; i < G.length; i += 8) {
      var kk = G[i + 7]; if (kk !== 3 && kk !== 8) continue;
      var gx = G[i], gy = G[i + 1], gz = G[i + 2], key = Math.round(gx / 4) + ',' + Math.round(gz / 4) + ',' + kk; if (seen[key]) continue;
      var over = CH.isWater(gx, gz) || CH.isWater(gx + 4, gz) || CH.isWater(gx - 4, gz) || CH.isWater(gx, gz + 4) || CH.isWater(gx, gz - 4);
      var shore = !CH.isWater(gx - 8, gz) && CH.isWater(gx + 8, gz);
      if (!over && !shore) continue;
      if (gy < 4) continue;
      seen[key] = 1;
      var size = Math.min(4, G[i + 6] || 1), hw = 0.5 + size * 0.55, L = 10 + gy * 1.3;
      [[-1, 0], [1, 0], [1, 1], [-1, 1]].forEach(function (q) { P.push(gx, 0.12, gz); UV.push(q[0], q[1]); Cn.push(G[i + 3], G[i + 4], G[i + 5]); Q.push(hw, L); K.push(kk); B.push(shore ? 1 : 0); });
      idx.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
    }
    if (!n) return;
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
    g.setAttribute('aCol', new THREE.Float32BufferAttribute(Cn, 3)); g.setAttribute('aWL', new THREE.Float32BufferAttribute(Q, 2));
    g.setAttribute('aKumi', new THREE.Float32BufferAttribute(K, 1)); g.setAttribute('aShore', new THREE.Float32BufferAttribute(B, 1)); g.setIndex(idx);
    var HU = HZ.hikari.U;
    var m = new THREE.ShaderMaterial({
      uniforms: { uKumi: HU.uKumi, uYoru: HU.uYoru, uNuri: HU.uNuri, uTsuyosa: { value: 1.0 } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      vertexShader: ['#include <common>', '#include <logdepthbuf_pars_vertex>', 'attribute vec3 aCol; attribute vec2 aWL; attribute float aKumi; attribute float aShore; varying vec2 vQ; varying vec3 vC; varying float vK; varying float vS;',
        'void main(){ vQ = uv; vC = aCol; vK = aKumi;',
        '  vec2 d = cameraPosition.xz - position.xz; float dl = length(d); vec2 dir = dl > 0.01 ? d / dl : vec2(1.0, 0.0); vec2 sd = vec2(-dir.y, dir.x);',
        '  float v = uv.y; float w = aWL.x * (1.0 + v * 1.6) * uv.x; float len = min(aWL.y, dl * 0.8) * v;',
        '  vS = aShore > 0.5 ? smoothstep(-2.0, 14.0, cameraPosition.x - position.x) : 1.0;',
        '  vec3 wp = vec3(position.x + sd.x * w + dir.x * len, position.y, position.z + sd.y * w + dir.y * len);',
        '  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);', '#include <logdepthbuf_vertex>', '}'].join('\n'),
      fragmentShader: ['#include <common>', '#include <logdepthbuf_pars_fragment>', 'uniform float uKumi[12]; uniform float uYoru; uniform float uNuri; uniform float uTsuyosa; varying vec2 vQ; varying vec3 vC; varying float vK; varying float vS;',
        'void main(){', '#include <logdepthbuf_fragment>',
        '  if (uNuri > 0.5) discard;',
        '  int k = int(vK + 0.5); float on = (k > 0 && k < 12) ? uKumi[k] : 0.0; on *= clamp((uYoru - 0.15) / 0.7, 0.0, 1.0) * vS;',
        '  if (on < 0.01) discard;',
        '  float v = clamp(vQ.y, 0.0, 1.0), u = clamp(abs(vQ.x), 0.0, 1.0);',
        '  float yoko = 1.0 - smoothstep(0.25, 1.0, u);',
        '  float suji = smoothstep(-0.2, 0.55, sin(v * 70.0 + sin(vQ.x * 5.0 + v * 9.0) * 1.8));',
        '  float a = pow(max(1.0 - v, 0.0), 1.3) * yoko * (0.35 + 0.65 * suji);',
        '  gl_FragColor = vec4(vC * a * on * uTsuyosa, 1.0);', '}'].join('\n')
    });
    utsuriMesh = new THREE.Mesh(g, m); utsuriMesh.name = '水面に映る光'; utsuriMesh.frustumCulled = false; utsuriMesh.renderOrder = 2;
    scene.add(utsuriMesh);
  }
  var tokeiGrp = null, tokeiN = -1, tokeiList = [];
  function makeTokei() {
    var T = HZ.buhin._tokei || {}, keys = Object.keys(T); tokeiN = keys.length;
    if (tokeiGrp) { scene.remove(tokeiGrp); tokeiGrp.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); tokeiGrp = null; }
    tokeiList = []; if (!keys.length) return;
    tokeiGrp = new THREE.Group(); tokeiGrp.name = '時計の針';
    keys.forEach(function (k) {
      var t = T[k], mat = new THREE.MeshBasicMaterial({ color: t.c }), hands = [t.h, t.m].map(function (len, i) {
        var g = new THREE.BoxGeometry(i ? t.w * 0.75 : t.w, len, t.w * 0.5); g.translate(0, len / 2, 0);
        var m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.frustumCulled = true; m.name = i ? '長針' : '短針'; tokeiGrp.add(m); return m;
      });
      tokeiList.push({ t: t, hands: hands, mat: mat, c0: new THREE.Color(t.c) });
    });
    scene.add(tokeiGrp);
  }
  var _tb = new THREE.Matrix4(), _tr = new THREE.Matrix4(), _tx = new THREE.Vector3(), _ty = new THREE.Vector3(0, 1, 0), _tz = new THREE.Vector3();
  function tokeiAte(id, J) {
    if (!tokeiList.length) return;
    J = J || (JIKAN && JIKAN[id]) || {}; var s = (J['時計'] || '4:55').split(':'), hh = (+s[0] || 0) % 12, mm = +s[1] || 0;
    var aM = mm / 60 * 360, aH = (hh + mm / 60) / 12 * 360, hc = J['時計の針の色'];
    tokeiList.forEach(function (c) {
      var t = c.t; if (c.mat) { if (hc) c.mat.color.set(hc); else c.mat.color.copy(c.c0); } _tx.set(Math.cos(t.yaw), 0, -Math.sin(t.yaw)); _tz.crossVectors(_tx, _ty);
      _tb.makeBasis(_tx, _ty, _tz); _tb.setPosition(t.x, t.y, t.z);
      [aH, aM].forEach(function (a, i) {
        _tr.makeRotationZ(-a * Math.PI / 180); c.hands[i].matrix.multiplyMatrices(_tb, _tr); c.hands[i].matrixWorldNeedsUpdate = true;
      });
    });
    dirty = true;
  }
  var POST = null, NURI_NOW = 'anime';
  var POST_NURI = { anime: 0, sen: 1, kage: 2, okuyuki: 3, iro: 4 };
  function postInit() {
    if (!HQ['仕上げ']) return;
    var ss = HQ['2倍で描く'] ? 2 : 1;
    function rt(n) { var r = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: n || 0, depthBuffer: !!n }); return r; }
    POST = { ss: ss, rt: rt(4), b1: rt(0), b2: rt(0), cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene: new THREE.Scene(), bloomI: 0 };
    POST.rt.depthTexture = new THREE.DepthTexture(4, 4); POST.rt.depthTexture.type = THREE.FloatType;
    POST.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); POST.quad.frustumCulled = false; POST.scene.add(POST.quad);
    var VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
    POST.bright = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false,
      uniforms: { tCol: { value: null }, uPx: { value: new THREE.Vector2() }, uThr: { value: 0.9 } }, vertexShader: VS,
      fragmentShader: ['uniform sampler2D tCol; uniform vec2 uPx; uniform float uThr; varying vec2 vUv;',
        'void main(){ vec3 c = 0.25 * (texture2D(tCol, vUv + uPx * vec2(-1.0,-1.0)).rgb + texture2D(tCol, vUv + uPx * vec2(1.0,-1.0)).rgb + texture2D(tCol, vUv + uPx * vec2(-1.0,1.0)).rgb + texture2D(tCol, vUv + uPx * vec2(1.0,1.0)).rgb);',
        '  float l = dot(c, vec3(0.299, 0.587, 0.114)); gl_FragColor = vec4(c * max(l - uThr, 0.0) / max(l, 1e-4), 1.0); }'].join('\n') });
    POST.blur = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false,
      uniforms: { tCol: { value: null }, uDir: { value: new THREE.Vector2() } }, vertexShader: VS,
      fragmentShader: ['uniform sampler2D tCol; uniform vec2 uDir; varying vec2 vUv;',
        'void main(){ vec3 c = texture2D(tCol, vUv).rgb * 0.227;',
        '  c += (texture2D(tCol, vUv + uDir).rgb + texture2D(tCol, vUv - uDir).rgb) * 0.194;',
        '  c += (texture2D(tCol, vUv + uDir * 2.0).rgb + texture2D(tCol, vUv - uDir * 2.0).rgb) * 0.121;',
        '  c += (texture2D(tCol, vUv + uDir * 3.0).rgb + texture2D(tCol, vUv - uDir * 3.0).rgb) * 0.054;',
        '  c += (texture2D(tCol, vUv + uDir * 4.0).rgb + texture2D(tCol, vUv - uDir * 4.0).rgb) * 0.016;',
        '  gl_FragColor = vec4(c, 1.0); }'].join('\n') });
    POST.fin = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, defines: HZ.REV ? { HZ_REV: 1 } : {},
      uniforms: {
        tCol: { value: POST.rt.texture }, tDep: { value: POST.rt.depthTexture }, tBloom: { value: POST.b1.texture }, uPx: { value: new THREE.Vector2() },
        uFar: { value: 40000 }, uNear: { value: 0.3 }, uSS: { value: ss }, uMode: { value: 0 }, uRim: { value: 0.5 }, uBloomI: { value: 0 }, uOkuFar: { value: 1500 },
        uKageT: { value: new THREE.Vector3(-0.01, 0.0, 0.03) }, uHikariT: { value: new THREE.Vector3(0.02, 0.01, -0.01) }, uSai: { value: 1.06 },
        uSou: { value: 0 }, uRimCol: { value: new THREE.Color('#fff4dc') }, uBloomCol: { value: new THREE.Color('#ffffff') }, uIroSora: { value: new THREE.Color('#a8d8ff') },
        uShiro: { value: 0 }, uKon: { value: 1 }
      }, vertexShader: VS,
      fragmentShader: ['#include <common>',
        'uniform sampler2D tCol; uniform sampler2D tDep; uniform sampler2D tBloom; uniform vec2 uPx; uniform float uFar; uniform float uNear; uniform float uSS; uniform float uMode;',
        'uniform float uRim; uniform float uBloomI; uniform float uOkuFar; uniform vec3 uKageT; uniform vec3 uHikariT; uniform float uSai; uniform vec3 uRimCol; uniform vec3 uBloomCol; uniform vec3 uIroSora; uniform float uSou; uniform float uShiro; uniform float uKon;',
        'varying vec2 vUv;',
        '#ifdef HZ_REV',
        'float wOf(float d){ return (uNear * uFar) / max(d * (uFar - uNear) + uNear, 1e-6); }',
        '#else',
        'float wOf(float d){ return exp2(d * log2(uFar + 1.0)) - 1.0; }',
        '#endif',
        'float iw(vec2 uv){ return 1.0 / max(wOf(texture2D(tDep, uv).x), 1e-3); }',
        'float fuchi(vec2 uv, out float sil){',
        '  float iC = iw(uv), iL = iw(uv - vec2(uPx.x, 0.0)), iR = iw(uv + vec2(uPx.x, 0.0)), iU = iw(uv + vec2(0.0, uPx.y)), iB = iw(uv - vec2(0.0, uPx.y));',
        '  float sx = (2.0 * iC - iL - iR) / iC, sy = (2.0 * iC - iU - iB) / iC;',
        '  float s = max(sx, sy), mm = max(abs(sx), abs(sy));',
        '  sil = smoothstep(0.03, 0.08, s);',
        '  float kado = smoothstep(0.006, 0.016, mm) * step(-0.03, min(sx, sy));',
        '  float w = 1.0 / iC;',
        '  return max(sil, kado) * (1.0 - smoothstep(300.0, 1400.0, w));',
        '}',
        'void main(){',
        '  vec4 C4 = texture2D(tCol, vUv); vec3 col = C4.rgb;',
        '#ifdef HZ_REV',
        '  float raw = texture2D(tDep, vUv).x; bool isSky = raw < 1e-7;',
        '#else',
        '  float raw = texture2D(tDep, vUv).x; bool isSky = raw > 0.99999;',
        '#endif',
        '  float e = 0.0, sil = 0.0;',
        '  if (uMode < 1.5) {',
        '    if (uSS > 1.5) { float s1, s2, s3, s4; e = 0.25 * (fuchi(vUv + uPx * vec2(-0.5, -0.5), s1) + fuchi(vUv + uPx * vec2(0.5, -0.5), s2) + fuchi(vUv + uPx * vec2(-0.5, 0.5), s3) + fuchi(vUv + uPx * vec2(0.5, 0.5), s4)); sil = 0.25 * (s1 + s2 + s3 + s4); }',
        '    else { e = fuchi(vUv, sil); }',
        '  }',
        '  if (uMode > 0.5 && uMode < 1.5) { float g = 1.0 - e * 0.9; gl_FragColor = vec4(g, g, g, 1.0); return; }',
        '  if (uMode > 2.5 && uMode < 3.5) { float g = isSky ? 0.0 : 1.0 - clamp(log(max(wOf(raw), uNear) / uNear) / log(uOkuFar / uNear), 0.0, 1.0); gl_FragColor = vec4(g, g, g, 1.0); return; }',
        '  if (uMode > 3.5) { if (isSky) col = uIroSora; gl_FragColor = vec4(col, 1.0);', '  #include <colorspace_fragment>', '  return; }',
        '  if (uMode > 1.5) { if (isSky) col = vec3(1.0); gl_FragColor = vec4(col, 1.0);', '  #include <colorspace_fragment>', '  return; }',
        '  float lit = smoothstep(0.86, 0.98, C4.a);',
        '  col = mix(col, col * uRimCol * 1.16, e * lit * uRim);',
        '  col += texture2D(tBloom, vUv).rgb * uBloomI * uBloomCol;',
        '  float lum = dot(col, vec3(0.299, 0.587, 0.114));',
        '  col += uKageT * (1.0 - clamp(lum, 0.0, 1.0)) + uHikariT * clamp(lum, 0.0, 1.0);',
        '  col = mix(vec3(lum), col, uSai);',
        '  if (!isSky) { float l2 = dot(col, vec3(0.299, 0.587, 0.114)); col *= 1.0 - uShiro * smoothstep(0.22, 0.9, l2); col = max((col - vec3(0.16)) * uKon + vec3(0.16), 0.0); }',
        '  float sa = 1.0;',
        '  if (uSou > 0.5) { float Dl = wOf(raw); sa = uSou < 1.5 ? (isSky ? 1.0 : 0.0) : uSou < 2.5 ? ((!isSky && Dl >= 250.0) ? 1.0 : 0.0) : uSou < 3.5 ? ((!isSky && Dl >= 30.0 && Dl < 250.0) ? 1.0 : 0.0) : ((!isSky && Dl < 30.0) ? 1.0 : 0.0); }',
        '  gl_FragColor = vec4(max(col, 0.0) * sa, sa);', '  #include <colorspace_fragment>', '}'].join('\n') });
    HZ.post = POST;
  }
  var _bs = new THREE.Vector2();
  function postSize() {
    if (!POST) return;
    renderer.getDrawingBufferSize(_bs);
    var w = Math.max(4, Math.round(_bs.x * POST.ss)), h = Math.max(4, Math.round(_bs.y * POST.ss));
    POST.rt.setSize(w, h);
    var bw = Math.max(4, Math.ceil(_bs.x / 4)), bh = Math.max(4, Math.ceil(_bs.y / 4));
    POST.b1.setSize(bw, bh); POST.b2.setSize(bw, bh);
    POST.fin.uniforms.uPx.value.set(1 / w, 1 / h);
    POST.bright.uniforms.uPx.value.set(1 / w * POST.ss * 1.5, 1 / h * POST.ss * 1.5);
    POST.bw = bw; POST.bh = bh;
  }
  var Q_KAGE = qp('kage');
  function kageTameshi(J) {
    var key = Q_KAGE || KAGE_KATA, t = key && J['影の試し'] && J['影の試し'][key]; if (!t) return J;
    var o = {}, k; for (k in J) o[k] = J[k];
    o['影'] = {}; for (k in (J['影'] || {})) o['影'][k] = J['影'][k]; for (k in (t['影'] || {})) o['影'][k] = t['影'][k];
    o['色の調子'] = {}; for (k in (J['色の調子'] || {})) o['色の調子'][k] = J['色の調子'][k]; for (k in (t['色の調子'] || {})) o['色の調子'][k] = t['色の調子'][k];
    return o;
  }
  function postJikan(T) {
    if (!POST) return;
    var U = POST.fin.uniforms, CT = T['色の調子'] || {}, NJ = T['にじみ'] || {};
    var k = CT['影へ'] || [-0.01, 0.0, 0.03], h = CT['光へ'] || [0.02, 0.01, -0.01];
    U.uKageT.value.set(k[0], k[1], k[2]); U.uHikariT.value.set(h[0], h[1], h[2]); U.uSai.value = CT['あざやかさ'] != null ? CT['あざやかさ'] : 1.06;
    U.uRim.value = CT['光のふち'] != null ? CT['光のふち'] : 0.5;
    U.uShiro.value = CT['白のおさえ'] || 0; U.uKon.value = CT['コントラスト'] != null ? CT['コントラスト'] : 1;
    U.uRimCol.value.set(CT['光のふちの色'] || (T['影'] && T['影']['光の色']) || '#fff4dc');
    POST.bloomI = NJ['強さ'] != null ? NJ['強さ'] : 0; POST.bright.uniforms.uThr.value = NJ['しきい'] != null ? NJ['しきい'] : 0.9;
    U.uBloomCol.value.set(NJ['色'] || '#ffffff');
  }
  function postPass(mat, target) { POST.quad.material = mat; renderer.setRenderTarget(target); renderer.render(POST.scene, POST.cam); }
  function renderFrame() {
    HZ.kukaku.kiru(camera, sun);
    if (HZ.chikei.jimenKiru) HZ.chikei.jimenKiru(camera);
    if ((HZ.buhin._tamariN || 0) !== tamariN) makeTamari();
    if ((HZ.buhin._glows || []).length !== utsuriN) makeUtsuri();
    if (Object.keys(HZ.buhin._tokei || {}).length !== tokeiN) { makeTokei(); tokeiAte(nowTime); }
    if (!POST) { renderer.render(scene, camera); return; }
    var U = POST.fin.uniforms;
    U.uFar.value = camera.far; U.uNear.value = camera.near; U.uMode.value = POST_NURI[NURI_NOW] || 0;
    HZ.hikari.setAlphaHi(true);
    renderer.setRenderTarget(POST.rt); renderer.render(scene, camera);
    HZ.hikari.setAlphaHi(false);
    var bl = POST.bloomI > 0.01 && U.uMode.value === 0;
    U.uBloomI.value = bl ? POST.bloomI : 0;
    if (bl) {
      POST.bright.uniforms.tCol.value = POST.rt.texture; postPass(POST.bright, POST.b1);
      var d = [1.0, 2.2];
      for (var i = 0; i < d.length; i++) {
        POST.blur.uniforms.tCol.value = POST.b1.texture; POST.blur.uniforms.uDir.value.set(d[i] / POST.bw, 0); postPass(POST.blur, POST.b2);
        POST.blur.uniforms.tCol.value = POST.b2.texture; POST.blur.uniforms.uDir.value.set(0, d[i] / POST.bh); postPass(POST.blur, POST.b1);
      }
    }
    postPass(POST.fin, null);
  }
  function setTime(t, C) {
    var P = TIMES[t] || TIMES.hiru; nowTime = TIMES[t] ? t : 'hiru';
    var d = dirFrom(P.az, Math.max(P.el, -2));
    HZ.sunDir = d;
    sun.color.set(P.sunCol); sun.intensity = P.sunI;
    sun.castShadow = P.sunI > 0.05 && !(okunaiNow === 2) && !(okunaiNow && HQ['中の影'] === false);
    hemi.color.set(P.hemiSky); hemi.groundColor.set(P.hemiGr); hemi.intensity = P.hemiI;
    scene.fog.color.set(P.fog); scene.fog.density = P.fogD;
    skyU.top.value.set(P.top); skyU.mid.value.set(P.mid); skyU.hor.value.set(P.hor);
    skyU.glow.value.set(P.glow); skyU.glowI.value = P.glowI; skyU.sunDir.value.copy(d); skyU.disc.value = (t === 'yoru' || P.el < 0) ? (t === 'yoru' ? 0.85 : 0) : 1;
    skyU.antiHor.value.set(P.antiHor); skyU.band.value.set(P.band); skyU.bandI.value = P.bandI;
    seaU.cNear.value.set(P.seaN); seaU.cFar.value.set(P.seaF); seaU.cHor.value.set(P.seaH);
    seaU.sunDir.value.copy(d); seaU.sunCol.value.set(P.sunCol); seaU.glit.value = P.glit;
    seaU.fogC.value.set(P.fog); seaU.fogD.value = P.fogD;
    if (riverU) { riverU.cNear.value.set(P.kawa || P.seaN); riverU.cFar.value.copy(riverU.cNear.value); riverU.cHor.value.set(P.seaH).lerp(riverU.cNear.value, 0.4); }
    var J = JIKAN[nowTime], KM = J['雲'] || {};
    kumoU.cLit.value.set(KM['明るい所'] || P.cloud); kumoU.cKage.value.set(KM['影'] || '#b9c3dc'); kumoU.cHi.value.set(KM['いちばん明るい'] || KM['明るい所'] || P.cloud);
    kumoU.cSoko.value.set(KM['底の光'] || P.sunCol); kumoU.uSoko.value = KM['底の光の強さ'] || 0; kumoU.uOp.value = P.cloudO; kumoU.uKasumi.value = KM['かすみ'] != null ? KM['かすみ'] : 0.35;
    skyU.cLit.value.copy(kumoU.cLit.value); skyU.cKage.value.copy(kumoU.cKage.value); skyU.cObi.value.set(KM['地平の帯の色'] || KM['影'] || P.hor);
    skyU.uSuji.value = SORA ? 0 : (KM['空のすじ雲'] != null ? KM['空のすじ雲'] : 0.6); skyU.uObi.value = SORA ? 0 : (KM['空の地平の帯'] != null ? KM['空の地平の帯'] : 0.6);
    var kseed = (C && C['雲'] != null) ? C['雲'] : (Q_KUMO != null ? Q_KUMO : 1);
    if (SORA) {
      if (kseed !== SORA_SEED) { SORA_SEED = kseed; SORA.tane(kseed, true); }
      var kz = {};
      ['積雲', '入道雲', 'すじ雲の数', '帯'].forEach(function (k) { if (KM[k] != null) kz[k === 'すじ雲の数' ? 'すじ雲' : k] = KM[k]; });
      kz['光の色'] = KM['明るい所'] || P.cloud; kz['影の色'] = KM['影'] || '#b9c3dc'; if (KM['中の色']) kz['中の色'] = KM['中の色'];
      SORA.jikan({ id: nowTime, '空': J['空'], '星': J['星'], '雲': kz }, d);
    } else if (kseed !== KUMO_SEED) kumoNarabe(kseed);
    if (seaU.cNami) { seaU.cNami.value.set((J['海'] || {})['白い波'] || '#f2f4f0'); }
    scene.fog.color.set(((J['空気の遠近'] || {})['色']) || P.hor);
    stars.visible = P.hoshi;
    if (farLights) { farLights.visible = P.toi > 0.05; farLights.material.opacity = 0.95 * P.toi; }
    var JK = kageTameshi(J);
    HZ.hikari.jikan(JK, C && C['夜の窓'] === '嵐の家だけ', sun, hemi);
    postJikan(JK);
    HZ.machi.setGlow(JIKAN[nowTime]);
    var gpt = scene.getObjectByName('夜の光の点'); if (gpt && gpt.material) { gpt.material.size = 1.7; gpt.material.color.set('#ffe6c0'); gpt.material.opacity = Math.min(gpt.material.opacity, 0.7); }
    if (HZ.naka.setJikan) HZ.naka.setJikan(J['中の時間'] || nowTime);
    HZ.mori.jikan(d, sun, hemi);
    nuriVis();
    tokeiAte(nowTime, J);
    (HZ.jikanHooks || []).forEach(function (f) { try { f(nowTime, J, C); } catch (e) { console.warn('jikanHooks', e); } });
    if ((eTenki === 'kumori' || eTenki === 'ame') && nowTime !== 'yoru') { sun.intensity *= 0.45; hemi.intensity *= 1.15; }
    if (eTenki === 'ame' && nowTime !== 'yoru') ameUmi();
    eSet(nowTime);
  }
  function camById(id) { for (var i = 0; i < CAMS['カメラ'].length; i++) if (CAMS['カメラ'][i].id === id) return CAMS['カメラ'][i]; return null; }
  function resolveP(p, takasa) {
    if (p.length === 2) return new THREE.Vector3(p[0], HZ.chikei.H(p[0], p[1]) + (takasa || 0), p[1]);
    if (takasa != null) return new THREE.Vector3(p[0], HZ.chikei.H(p[0], p[2]) + takasa, p[2]);
    return new THREE.Vector3(p[0], p[1], p[2]);
  }
  function applyCam(C, aspect) {
    var pos = resolveP(C['位置'], C['目の高さ']), tgt = resolveP(C['見る点'], C['見る点の高さ']);
    camera.position.copy(pos); camera.up.set(0, 1, 0); camera.lookAt(tgt);
    if (C['かたむき']) camera.rotateZ(C['かたむき'] * Math.PI / 180);
    camera.fov = aspect === 'tate' ? (C['画角_縦'] || 60) : (C['画角_横'] || 45);
    camera.updateProjectionMatrix();
    fitShadow(pos, tgt, C['影の広さ']);
  }
  var _c = new THREE.Vector3();
  function fitShadow(pos, tgt, size) {
    var dist = pos.distanceTo(tgt);
    var S = Math.min(size || HZ.clamp(dist * 1.6, 45, 700), HQ['影の広さの上限'] || 1e9);
    _c.copy(tgt).sub(pos).normalize().multiplyScalar(Math.min(dist, S * 0.45)).add(pos);
    var d = HZ.sunDir || new THREE.Vector3(0, 1, 0);
    sun.target.position.copy(_c);
    sun.position.copy(_c).addScaledVector(d, 900);
    var sc = sun.shadow.camera;
    sc.left = -S; sc.right = S; sc.top = S; sc.bottom = -S; sc.near = 10; sc.far = 2400;
    sc.updateProjectionMatrix();
    sun.shadow.normalBias = HZ.VSM ? 0.02 : Math.max(0.06, 1.4 * 2 * S / sun.shadow.mapSize.x);
    if (HZ.VSM) { sun.shadow.bias = -0.0002; sun.shadow.radius = HQ['影のぼかし'] || 3; sun.shadow.blurSamples = 10; }
    sun.shadow.needsUpdate = true;
  }
  function setSize(aspect) {
    var w, h;
    if (aspect === 'tate') { w = 1080; h = 1920; }
    else if (aspect === 'yoko') { w = 1920; h = 1080; }
    if (w) {
      renderer.setPixelRatio(1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      var cv = renderer.domElement, W = window.innerWidth, H = window.innerHeight, k = Math.min(W / w, H / h);
      cv.style.width = Math.floor(w * k) + 'px'; cv.style.height = Math.floor(h * k) + 'px';
      cv.style.position = 'absolute'; cv.style.left = Math.floor((W - w * k) / 2) + 'px'; cv.style.top = Math.floor((H - h * k) / 2) + 'px';
    } else {
      renderer.setSize(window.innerWidth, window.innerHeight);
      var cv2 = renderer.domElement; cv2.style.position = ''; cv2.style.left = cv2.style.top = '';
      camera.aspect = window.innerWidth / window.innerHeight;
    }
    camera.updateProjectionMatrix();
    postSize();
  }
  function onResize() { setSize(nowAspect); render(); }
  function render() {
    if (!renderer) return;
    sky.position.copy(camera.position);
    var cf = new THREE.Vector3(); camera.getWorldDirection(cf); if (Math.abs(cf.x) + Math.abs(cf.z) > 1e-4) seaU.camFw.value.set(cf.x, cf.z).normalize();
    stars.position.copy(camera.position);
    if (eSky) eSky.position.copy(camera.position);
    if (kumoG) kumoG.position.copy(camera.position);
    if (SORA) SORA.kousin(camera);
    HZ.mori.kousin(camera);
    if (okunaiNow) (HZ.mori.meshes || []).forEach(function (m) { m.visible = false; });
    renderFrame();
  }
  function setNuri(n) {
    NURI_NOW = POST_NURI[n] != null ? n : 'anime';
    HZ.hikari.setNuri(NURI_NOW === 'sen' ? 'anime' : NURI_NOW);
    if (!POST && NURI_NOW === 'sen') HZ.hikari.setNuri('kage');
    nuriVis();
  }
  function nuriVis() {
    var an = NURI_NOW === 'anime';
    if (kumoG) kumoG.visible = an && !SORA;
    if (SORA) SORA.kumo.visible = an;
    if (stars) stars.visible = an && !!(TIMES[nowTime] && TIMES[nowTime].hoshi);
    if (farLights) farLights.visible = an && !!(TIMES[nowTime] && TIMES[nowTime].toi > 0.05);
    var gp = scene && scene.getObjectByName('夜の光の点'); if (gp && !an) gp.visible = false;
    eVis();
  }
  var okunaiNow = 0, keepPrev = false;
  function kousinMachi(sync, speed) {
    var ch = HZ.kukaku.kousin(camera, speed || 0, sync);
    HZ.naka.sync = !!sync; HZ.naka.machi = false;
    if (HZ.naka.kousin(camera.position, nakaRoot, HZ.machi.mats, KAKIDASHI, camera)) ch = true;
    if (HZ.naka.machi) ch = true;
    var keepNow = !!(HZ.naka.ima && HZ.naka.keep);
    if (keepNow !== keepPrev) {
      keepPrev = keepNow; HZ.kukaku.yarinaosu(); ch = HZ.kukaku.kousin(camera, 0, !!sync) || ch;
      if (HQ['中の影'] === false) { var kj = scene.getObjectByName('影だけの地面'); if (kj) kj.visible = !keepNow; }
    }
    var inside = !!HZ.naka.ima && !HZ.naka.keep, key = inside ? (HZ.naka.soto === false ? 2 : 1) : 0;
    machiClipSet(inside ? HZ.naka.ima : null);
    tamariHoleSet(inside ? HZ.naka.ima : null);
    if (inside) HZ.kukaku.okunai(true, camera.position);
    if (key !== okunaiNow) {
      okunaiNow = key; HZ.kukaku.okunai(inside, camera.position);
      if (HZ.hikari.okunai) HZ.hikari.okunai(inside);
      (HZ.mori.meshes || []).forEach(function (m) { m.visible = !inside; });
      if (HZ.machi.ground) HZ.machi.ground.visible = !inside;
      var hide = key === 2;
      if (HZ.machi.root) HZ.machi.root.visible = !hide;
      if (HZ.umi) HZ.umi.visible = !hide;
      if (HZ.machi.kawa) HZ.machi.kawa.visible = !hide;
      farMeshes.forEach(function (m) { m.visible = !hide; });
      var P = TIMES[nowTime]; sun.castShadow = !hide && !(inside && HQ['中の影'] === false) && !!P && P.sunI > 0.05;
      ch = true;
    }
    HZ.kukaku.keepFar(camera.position);
    return ch;
  }
  function show(camId, time, aspect) {
    var C = camById(camId); if (!C) return Promise.reject(new Error('カメラがない: ' + camId));
    nowAspect = aspect || 'yoko'; nowCam = camId;
    setSize(nowAspect);
    setTime(time, C);
    applyCam(C, nowAspect);
    kousinMachi(true);
    render();
    return (ePromise || Promise.resolve()).then(function () {
      render();
      return new Promise(function (res) { requestAnimationFrame(function () { render(); requestAnimationFrame(function () { res(true); }); }); });
    });
  }
  window.HZ_API = {
    butai: function () { return { scene: scene, camera: camera, jikan: function () { return nowTime; }, naka: function () { return !!okunaiNow; }, hosokasa: function () { return renderer.domElement.height; }, kaku: function () { dirty = true; }, hint: showHint,
      tomeru: function (on2) { TOMARU = !!on2; if (on2) HZ.aruku.stop(); else { lastT = 0; if (view === 'walk') HZ.aruku.start(); dirty = true; } } }; },
    karusa: function () { return { saikomaka: renderer.getPixelRatio(), dan: KM.dan }; },
    show: show,
    tenki: function (tk) { return tk ? eTenkiSet(tk) : eTenki; },
    cameras: function () { return CAMS['カメラ'].map(function (c) { return { id: c.id, namae: c['名前'] }; }); },
    times: function () { return TIME_IDS.slice(); },
    H: function (x, z) { return HZ.chikei.H(x, z); },
    ie: function () { return (SET.ie && SET.ie['家']) || []; },
    info: function () { var n = 0; scene.traverse(function (o) { if (o.isMesh && o.geometry.attributes.position) n += o.geometry.attributes.position.count; });
      return { verts: n, calls: renderer.info.render.calls, hinshitsu: HQ_NAME, kukaku: HZ.kukaku.stats, atari: HZ.atari.kazu, komono: HZ.kukaku.komonoNow || 0, ms: HZ.machi.ms, chikei: HZ.chikei.info, keikoku: SET.keikoku, ban: SET.machi['版'] }; },
    showAt: function (pos, tgt, fov, time, aspect) {
      nowAspect = aspect || 'yoko'; setSize(nowAspect); setTime(time || 'hiru');
      camera.position.set(pos[0], pos[1], pos[2]); camera.up.set(0, 1, 0); camera.lookAt(tgt[0], tgt[1], tgt[2]); camera.fov = fov || 50; camera.updateProjectionMatrix();
      fitShadow(camera.position, new THREE.Vector3(tgt[0], tgt[1], tgt[2]), Math.min(900, camera.position.distanceTo(new THREE.Vector3(tgt[0], tgt[1], tgt[2])) * 1.2));
      kousinMachi(true); render();
      return new Promise(function (res) { requestAnimationFrame(function () { render(); requestAnimationFrame(function () { res(true); }); }); });
    },
    nakaKawari: function (kw) { var n = 0; nakaRoot.traverse(function (o) { if (o.userData && o.userData.naka) { for (var k in kw) HZ.naka.kawari(o, k, kw[k]); n++; } }); return n; },
    nuri: function (n) { setNuri(n || 'anime'); render(); return NURI_NOW; },
    tile: function (fw, fh, x, y, w, h, m, owari) {
      if (owari) { camera.clearViewOffset(); setSize(nowAspect); render(); return true; }
      m = m || 0; var tw = w + 2 * m, th = h + 2 * m;
      renderer.setPixelRatio(1); renderer.setSize(tw, th, false);
      var cv = renderer.domElement; cv.style.width = tw + 'px'; cv.style.height = th + 'px'; cv.style.position = 'absolute'; cv.style.left = '0px'; cv.style.top = '0px';
      camera.aspect = fw / fh; camera.setViewOffset(fw, fh, x - m, y - m, tw, th); camera.updateProjectionMatrix();
      postSize(); render();
      return new Promise(function (res) { requestAnimationFrame(function () { render(); requestAnimationFrame(function () { res(true); }); }); });
    },
    sou: function (n) {
      if (!POST) return false;
      POST.fin.uniforms.uSou.value = n | 0;
      var bg = n ? 'transparent' : ''; document.documentElement.style.background = bg; document.body.style.background = bg;
      render(); return n | 0;
    },
    pers: function (mode) {
      var old = document.getElementById('persCv'); if (old) old.remove();
      renderer.domElement.style.visibility = ''; var bg0 = mode === 'dake' ? 'transparent' : (POST && POST.fin.uniforms.uSou.value ? 'transparent' : ''); document.documentElement.style.background = bg0; document.body.style.background = bg0;
      if (!mode) return null;
      camera.updateMatrixWorld(); camera.updateProjectionMatrix();
      var Wp = renderer.domElement.width, Hp = renderer.domElement.height, pc = document.createElement('canvas'); pc.id = 'persCv'; pc.width = Wp; pc.height = Hp;
      pc.style.cssText = 'position:absolute;left:0;top:0;width:' + Wp + 'px;height:' + Hp + 'px;pointer-events:none'; document.body.appendChild(pc);
      if (mode === 'dake') renderer.domElement.style.visibility = 'hidden';
      var pg = pc.getContext('2d'), mi = camera.matrixWorldInverse;
      function scr(dir) { var v = camera.position.clone().add(dir.clone().multiplyScalar(1e6)), c = v.clone().applyMatrix4(mi); if (c.z > 0) return null; v.project(camera); return [(v.x + 1) / 2 * Wp, (1 - v.y) / 2 * Hp]; }
      var h2 = scr(new THREE.Vector3(1, 0, 0.6)), h3 = scr(new THREE.Vector3(1, 0, -0.6)), h1 = scr(new THREE.Vector3(1, 0, 0.0001));
      pg.lineWidth = 2; pg.strokeStyle = 'rgba(230,60,90,0.9)';
      if (h2 && h3 && Math.abs(h2[0] - h3[0]) > 1e-3) { var k = (h2[1] - h3[1]) / (h2[0] - h3[0]); pg.beginPath(); pg.moveTo(0, h3[1] - k * h3[0]); pg.lineTo(Wp, h3[1] + k * (Wp - h3[0])); pg.stroke(); }
      var sl = (HZ.chikei.H(100, -30) - HZ.chikei.H(40, -30)) / 60;
      [[new THREE.Vector3(1, 0, 0), 'rgba(40,120,220,0.55)'], [new THREE.Vector3(-1, 0, 0), 'rgba(40,120,220,0.55)'], [new THREE.Vector3(0, 0, 1), 'rgba(40,170,90,0.55)'], [new THREE.Vector3(0, 0, -1), 'rgba(40,170,90,0.55)'], [new THREE.Vector3(1, sl, 0).normalize(), 'rgba(240,130,40,0.55)']].forEach(function (d) {
        var vp = scr(d[0]); if (!vp) return; pg.strokeStyle = d[1]; pg.lineWidth = 1.2;
        for (var i = 0; i < 36; i++) { var a = i / 36 * Math.PI * 2; pg.beginPath(); pg.moveTo(vp[0], vp[1]); pg.lineTo(vp[0] + Math.cos(a) * 6000, vp[1] + Math.sin(a) * 6000); pg.stroke(); }
        pg.fillStyle = d[1].replace('0.55', '1'); pg.beginPath(); pg.arc(vp[0], vp[1], 6, 0, 7); pg.fill();
      });
      return h1 ? Math.round(h1[1]) : null;
    },
    tomeru: function (on) { TOMARU = !!on; return TOMARU; },
    kumo: function (seed) { seed = +seed || 1; if (SORA) { SORA_SEED = seed; SORA.tane(seed); } else kumoNarabe(seed); render(); return seed; },
    mokei: function (on) { HZ.hikari.setMokei(!!on, SET.iro['白い模型']); seaU.mokei.value = on ? 1 : 0; render(); },
    camPos: function (camId, aspect) { var C = camById(camId); if (!C) return null; var p = resolveP(C['位置'], C['目の高さ']), t = resolveP(C['見る点'], C['見る点の高さ']);
      return { pos: [p.x, p.y, p.z], tgt: [t.x, t.y, t.z], fovTate: C['画角_縦'] || 60, fovYoko: C['画角_横'] || 45, shuyaku: C['主役'] || [] }; },
    layer: function (x, z) { var L = HZ.chikei.layerAt(x, z); return L ? { type: L.type, name: L.name, id: L.row && L.row.id } : null; },
    water: function (x, z) { return HZ.chikei.isWater(x, z); }
  };
  function start() {
    if (KAKIDASHI) {
      document.getElementById('intro').hidden = true;
      if (Q_CAM) show(Q_CAM, Q_TIME, Q_ASPECT || 'yoko').then(function () { window.HZ_READY = true; });
      else { window.HZ_READY = true; }
      return;
    }
    setTime(Q_TIME);
    setupSousa();
    var intro = document.getElementById('intro'), st = document.getElementById('start');
    st.disabled = false;
    st.onclick = function () { intro.hidden = true; showHint(SATSUEI ? (SE_B.namae + '(撮影版)') : (spotName(nowSpot) || 'ひかり坂の町')); };
    if (SATSUEI) seStart();
    else shougatsu();
    loop();
    window.HZ_READY = true;
  }
  function shougatsu() {
    var on = SET.kisetsu === '正月', row = document.getElementById('shougatsuRow');
    if (row) {
      row.innerHTML = '';
      var b = document.createElement('button'); b.type = 'button'; b.id = 'hatsumoudeBtn'; b.textContent = on ? 'ふだんの町へ' : '初詣へ行く';
      b.addEventListener('click', function () {
        var L = Q_KAWARI.filter(function (k) { return k !== 'kisetsu_shougatsu'; }); if (!on) L.push('kisetsu_shougatsu');
        var qs = (L.length ? 'kawari=' + encodeURIComponent(L.join(',')) + '&' : '') + (Q_HQ ? 'hinshitsu=' + Q_HQ + '&' : '') + 'time=' + nowTime + (on ? '' : '&iku=jinja');
        location.href = 'index.html?' + qs + '#' + qs;
      });
      row.appendChild(b);
      var ib = document.getElementById('introShougatsu'), bun = document.getElementById('introBun');
      if (ib && !on) { ib.hidden = false; ib.onclick = function () { b.click(); }; }
      if (bun && on) bun.innerHTML = 'ひかり神社の初詣です。<br>お参り・絵馬・おみくじ・どんど焼きの餅・正月の遊びができます。';
    }
    if (!on) return;
    HZ.sekkei.scripts(['asobi/asobi.js']).then(function () {
      if (!HZ.asobi) return;
      HZ.asobi.hajime({ scene: scene, camera: camera, hinshitsu: HQ_NAME, iku: qp('iku'), hint: showHint, dirty: function () { dirty = true; },
        view: function () { return view; }, time: function () { return nowTime; },
        tobu: function (x, z, yaw, foot, pitch, name) { if (view !== 'walk') setView('walk', true); HZ.aruku.place(x, z, yaw, foot, pitch); nowSpot = null; if (name) showHint(name); updatePlace(); dirty = true; },
        tomeru: function (on2) { TOMARU = !!on2; if (on2) HZ.aruku.stop(); else { lastT = 0; if (view === 'walk') HZ.aruku.start(); dirty = true; } } });
    });
  }
  var dirty = true, lastT = 0, view = 'walk', orbit = null, frame = 0, nowSpot = null, vel = 0, lastCamP = new THREE.Vector3();
  var SPOTS = {}, FIRST_WALK = ['shoutengai_iriguchi', 'saka_ue', 'ekimae', 'umizoi'];
  var TOMARU = false;
  function loop(t) {
    requestAnimationFrame(loop);
    if (TOMARU) return;
    var dt = lastT ? ((t || 0) - lastT) / 1000 : 0.016; lastT = t || 0;
    if (view === 'walk') { if (HZ.aruku.step(dt)) { dirty = true; if (SATSUEI) seKakoi(); } if ((frame & 7) === 0) updatePlace(); }
    else if (view === 'sky' && orbit.update()) dirty = true;
    if (HZ.ugoku) for (var ug = 0; ug < HZ.ugoku.length; ug++) { try { if (HZ.ugoku[ug](Math.min(dt, 0.1), view)) dirty = true; } catch (e) { console.warn('ugoku', e); HZ.ugoku.splice(ug--, 1); } }
    var mv = camera.position.distanceTo(lastCamP); lastCamP.copy(camera.position);
    if (HQ_NAME === 'sp' && !KAKIDASHI) karusaMihari(dt, dirty);
    vel = vel * 0.85 + 0.15 * (dt > 0 ? Math.min(200, mv / dt) : 0);
    if ((frame & 3) === 0 || dirty) { if (kousinMachi(false, view === 'walk' ? vel : 0)) dirty = true; }
    frame++;
    if (dirty) { fitShadowView(); render(); drawMini(); dirty = !!HZ.naka.machi; }
  }
  var KM = { n: 0, t: 0, dan: 0, mae: false }, KM_DAN = [1.2, 1.0, 0.8];
  function karusaMihari(dt, ugoita) {
    if (!ugoita || !KM.mae || dt <= 0 || dt > 0.25) { KM.mae = ugoita; return; }
    KM.n++; KM.t += dt;
    if (KM.n < 45) return;
    var hei = KM.t / KM.n; KM.n = 0; KM.t = 0;
    while (hei > 1 / 28 && KM.dan < KM_DAN.length) {
      var pr = KM_DAN[KM.dan++]; if (pr >= renderer.getPixelRatio()) continue;
      renderer.setPixelRatio(pr); setSize(nowAspect); dirty = true; break;
    }
  }
  var kageP = new THREE.Vector3(1e9, 0, 0), kageF = new THREE.Vector3(), kageT = null;
  function fitShadowView() {
    if (view === 'kime') return;
    var f0 = new THREE.Vector3(); camera.getWorldDirection(f0);
    if (camera.position.distanceTo(kageP) < 1.5 && f0.dot(kageF) > 0.9945 && kageT === nowTime) return;
    kageP.copy(camera.position); kageF.copy(f0); kageT = nowTime;
    if (view === 'sky') { fitShadow(camera.position, orbit.target); return; }
    var f = new THREE.Vector3(); camera.getWorldDirection(f);
    var tgt = camera.position.clone().addScaledVector(f, 120);
    fitShadow(camera.position, tgt, HQ['影の広さ_歩く'] || 160);
  }
  function spotName(id) { var C = id && camById(id); return C ? C['名前'] : ''; }
  function setupSousa() {
    HZ.aruku.setZones(SET.basho_hyou['歩く速さ'], HZ.naka.kuiki());
    camera.userData.domRect = function () { return renderer.domElement.getBoundingClientRect(); };
    HZ.aruku.setup({ camera: camera, canvas: renderer.domElement, scene: scene, dirty: function () { dirty = true; } });
    CAMS['カメラ'].forEach(function (C) {
      var pos = resolveP(C['位置'], C['目の高さ']), tgt = resolveP(C['見る点'], C['見る点の高さ']);
      var sp = HZ.aruku.spotFromCam([pos.x, pos.y, pos.z], [tgt.x, tgt.y, tgt.z]);
      if (sp) SPOTS[C.id] = sp;
    });
    orbit = new THREE.OrbitControls(camera, renderer.domElement);
    orbit.enabled = false; orbit.enableDamping = true; orbit.maxPolarAngle = Math.PI * 0.47; orbit.minDistance = 30; orbit.maxDistance = 3200;
    orbit.addEventListener('change', function () { dirty = true; });
    var menu = document.getElementById('menu'), menuBtn = document.getElementById('menuBtn');
    function closeMenu() { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
    menuBtn.addEventListener('click', function () { menu.hidden = !menu.hidden; menuBtn.setAttribute('aria-expanded', String(!menu.hidden)); });
    var tb = document.querySelector('[data-group="time"]');
    var tk = document.querySelector('[data-group="tenki"]');
    if (tk && eSky) { tk.innerHTML = ''; Object.keys(E_TENKI_NAME).forEach(function (id) { var b = document.createElement('button'); b.type = 'button'; b.dataset.tenki = id; b.textContent = E_TENKI_NAME[id]; tk.appendChild(b); }); mark('tenki', eTenki); }
    else if (tk) tk.parentNode.style.display = 'none';
    if (tb) { tb.innerHTML = ''; TIME_IDS.forEach(function (id) { var b = document.createElement('button'); b.type = 'button'; b.dataset.time = id; b.textContent = TIMES[id].namae; tb.appendChild(b); }); }
    var box = document.getElementById('spots');
    var nakaBtns = [], nakaHead = null;
    CAMS['カメラ'].forEach(function (C) {
      if (SATSUEI) { if (!seHas(C.id)) return; }
      else if (!SPOTS[C.id]) return;
      var b = document.createElement('button'); b.type = 'button'; b.dataset.spot = C.id; b.textContent = C['名前'];
      if (C['中'] && !SATSUEI) {
        if (!nakaHead) {
          nakaHead = document.createElement('button'); nakaHead.type = 'button'; nakaHead.dataset.nakaToggle = '1'; nakaHead.setAttribute('aria-expanded', 'false');
          box.appendChild(nakaHead);
        }
        b.style.display = 'none'; nakaBtns.push(b);
      }
      box.appendChild(b);
    });
    if (nakaHead) {
      var nakaOpen = false;
      var nakaDraw = function () { nakaHead.textContent = '建物の中 (' + nakaBtns.length + ') ' + (nakaOpen ? '▴' : '▾'); nakaHead.setAttribute('aria-expanded', String(nakaOpen)); nakaBtns.forEach(function (x) { x.style.display = nakaOpen ? '' : 'none'; }); };
      nakaDraw();
      nakaHead.addEventListener('click', function (e) { e.stopPropagation(); nakaOpen = !nakaOpen; nakaDraw(); });
    }
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.time) { setTime(b.dataset.time); mark('time', b.dataset.time); dirty = true; }
      if (b.dataset.tenki) { eTenkiSet(b.dataset.tenki); mark('tenki', b.dataset.tenki); dirty = true; }
      if (b.dataset.view) setView(b.dataset.view);
      if (b.dataset.nakaToggle) return;
      if (b.dataset.spot) { if (SATSUEI) kime(b.dataset.spot); else goSpot(b.dataset.spot); closeMenu(); }
      if (SATSUEI && seClick(b)) return;
      if (b.id === 'photoBtn') { closeMenu(); document.body.classList.add('photo'); showHint('画面写真をどうぞ。画面をさわると戻ります', true); }
      if (b.id === 'copyBtn') copyCam();
    });
    var downAt = null;
    window.addEventListener('pointerdown', function (e) { downAt = { x: e.clientX, y: e.clientY, t: Date.now() }; });
    window.addEventListener('pointerup', function (e) {
      if (document.body.classList.contains('photo') && downAt && Math.abs(e.clientX - downAt.x) < 8 && Math.abs(e.clientY - downAt.y) < 8 && Date.now() - downAt.t < 400) document.body.classList.remove('photo');
    });
    try { miniBase = HZ.chizu.make(SET, miniCv.width, miniCv.height); } catch (e) { console.error(e); }
    document.getElementById('mini').addEventListener('click', function (e) {
      var r = miniCv.getBoundingClientRect();
      var q = HZ.chizu.fromPx((e.clientX - r.left) / r.width * miniCv.width, (e.clientY - r.top) / r.height * miniCv.height, miniCv.width, miniCv.height);
      var sp = HZ.aruku.nearestStand(q[0], q[1]); if (!sp) return;
      if (SATSUEI && (!SE_B.aruku || Math.hypot(sp.x - SE_B.cx, sp.z - SE_B.cz) > SE_B.aruku)) { showHint('撮影版は この場所のまわりだけです(場所をかえるときは メニューから)'); return; }
      if (view !== 'walk') setView('walk', true);
      var p = HZ.aruku.pos();
      HZ.aruku.place(sp.x, sp.z, p.yaw, sp.foot, p.pitch);
      showHint('ここへ来ました'); updatePlace(); dirty = true;
    });
    var id = null;
    for (var i = 0; !id && i < FIRST_WALK.length; i++) if (SPOTS[FIRST_WALK[i]]) id = FIRST_WALK[i];
    if (!id) id = Object.keys(SPOTS)[0];
    mark('time', nowTime);
    if (SATSUEI) return;
    setView('walk', true);
    if (id) goSpot(id, true);
  }
  function mark(group, val) {
    var bs = document.querySelectorAll('[data-' + group + ']');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', String(bs[i].getAttribute('data-' + group) === val));
  }
  function setView(v, keep) {
    var from = view;
    if (v === 'kime') { kime(KIME || (SE_B && SE_B.cams[0].id)); return; }
    view = v; orbit.enabled = v === 'sky';
    document.getElementById('pad').hidden = v !== 'walk';
    if (from === 'kime') {
      nowAspect = null; setSize(null); setSS(1);
      var ks = KIME && SPOTS[KIME];
      if (ks) HZ.aruku.place(ks.x, ks.z, ks.yaw, ks.foot, ks.pitch);
      else if (SE_B) { var ns = HZ.aruku.nearestStand(SE_B.cx, SE_B.cz); if (ns) HZ.aruku.place(ns.x, ns.z, 0, ns.foot, 0.02); }
      seLast = HZ.aruku.pos();
    }
    var p = HZ.aruku.pos();
    if (v === 'sky') {
      HZ.aruku.stop();
      orbit.target.set(p.x, p.foot, p.z);
      camera.position.set(p.x + 420, p.foot + 520, p.z + 560);
      camera.fov = 45; camera.updateProjectionMatrix(); orbit.update();
    } else {
      if (from === 'sky' && !keep && Math.hypot(orbit.target.x - p.x, orbit.target.z - p.z) > 1) {
        var sp = HZ.aruku.nearestStand(orbit.target.x, orbit.target.z);
        if (sp) HZ.aruku.place(sp.x, sp.z, p.yaw, sp.foot, p.pitch);
      }
      camera.fov = 60; camera.updateProjectionMatrix();
      HZ.aruku.start();
    }
    mark('view', v);
    dirty = true;
  }
  function goSpot(id, quiet) {
    var sp = SPOTS[id]; if (!sp) return;
    if (view !== 'walk') setView('walk', true);
    HZ.aruku.place(sp.x, sp.z, sp.yaw, sp.foot, sp.pitch);
    nowSpot = id;
    if (!quiet) showHint(spotName(id));
    updatePlace(); dirty = true;
  }
  var hintEl = document.getElementById('hint'), hintT = null;
  function showHint(t, keepInPhoto) {
    hintEl.textContent = t; hintEl.hidden = false; hintEl.style.opacity = 1;
    clearTimeout(hintT); hintT = setTimeout(function () { hintEl.style.opacity = 0; setTimeout(function () { hintEl.hidden = true; }, 500); }, keepInPhoto ? 2200 : 2600);
  }
  var placeEl = document.getElementById('placeName'), placeNow = '';
  function updatePlace() {
    var n = HZ.aruku.placeName() || 'ひかり坂の町';
    if (n !== placeNow) { placeNow = n; placeEl.textContent = n; }
  }
  var miniCv = document.getElementById('miniCv'), mctx = miniCv.getContext('2d'), miniBase = null;
  function drawMini() {
    if (!miniBase) return;
    var w = miniCv.width, h = miniCv.height;
    mctx.drawImage(miniBase, 0, 0, w, h);
    var p = HZ.aruku.pos(), x = p.x, z = p.z;
    if (view === 'sky') { x = orbit.target.x; z = orbit.target.z; }
    if (view === 'kime') { x = camera.position.x; z = camera.position.z; p = { yaw: camera.rotation.y, foot: null }; }
    var uv = HZ.chizu.toPx(x, z, w, h);
    mctx.save(); mctx.translate(uv[0], uv[1]);
    if (view === 'walk' || view === 'kime') {
      mctx.rotate(-p.yaw);
      mctx.beginPath(); mctx.moveTo(0, -13); mctx.lineTo(8, 9); mctx.lineTo(0, 4); mctx.lineTo(-8, 9); mctx.closePath();
      mctx.fillStyle = '#ff5aa5'; mctx.strokeStyle = '#fff'; mctx.lineWidth = 2.5; mctx.fill(); mctx.stroke();
    } else { mctx.beginPath(); mctx.arc(0, 0, 7, 0, Math.PI * 2); mctx.fillStyle = '#ff5aa5'; mctx.fill(); mctx.strokeStyle = '#fff'; mctx.lineWidth = 2; mctx.stroke(); }
    mctx.restore();
    if (view === 'walk' && p.foot != null) {
      var fd = HZ.chizu.takasaFuda(p.foot, HZ.chikei.H(x, z));
      if (fd) { mctx.font = 'bold 15px "Hiragino Sans", sans-serif'; mctx.textAlign = 'left'; var tw2 = mctx.measureText(fd).width + 12; mctx.fillStyle = 'rgba(224,122,42,.95)'; mctx.fillRect(6, h - 28, tw2, 22); mctx.fillStyle = '#fff'; mctx.fillText(fd, 12, h - 12); }
    }
    mctx.fillStyle = 'rgba(11,16,36,.7)'; mctx.fillRect(w - 30, 6, 24, 26); mctx.fillStyle = '#e3c27a'; mctx.font = 'bold 18px sans-serif'; mctx.textAlign = 'center'; mctx.fillText('北', w - 18, 26);
  }
  function copyCam() {
    var p = camera.position, f = new THREE.Vector3(); camera.getWorldDirection(f); var t = p.clone().addScaledVector(f, 60);
    var r = function (v) { return Math.round(v * 10) / 10; };
    var s = JSON.stringify({ id: 'atarashii', '名前': '新しいカメラ', '位置': [r(p.x), r(p.y), r(p.z)], '見る点': [r(t.x), r(t.y), r(t.z)], '画角_縦': 62, '画角_横': 46 });
    try { navigator.clipboard.writeText(s); } catch (e) { }
    document.getElementById('camLine').textContent = s;
  }
  var KIME = null, KIME_ASP = Q_ASPECT === 'tate' ? 'tate' : 'yoko', seLast = null, seHintT = 0;
  function seHas(id) { if (!SE_B) return false; for (var i = 0; i < SE_B.cams.length; i++) if (SE_B.cams[i].id === id) return true; return false; }
  function setSS(n) { if (!POST || POST.ss === n) return; POST.ss = n; POST.fin.uniforms.uSS.value = n; postSize(); }
  function ssKime() { return HQ['2倍で描く'] ? 2 : 1; }
  function kime(id, quiet) {
    var C = camById(id); if (!C) return;
    KIME = id; nowCam = id; nowSpot = id;
    view = 'kime'; if (orbit) orbit.enabled = false; HZ.aruku.stop();
    document.getElementById('pad').hidden = true;
    nowAspect = KIME_ASP; setSize(nowAspect); setSS(ssKime());
    setTime(nowTime, C); applyCam(C, nowAspect); kousinMachi(true);
    mark('view', 'kime'); mark('spot', id); mark('kime-asp', KIME_ASP);
    placeEl.textContent = C['名前'];
    if (!quiet) showHint(C['名前']);
    dirty = true;
  }
  function seKakoi() {
    if (!SE_B) return;
    var p = HZ.aruku.pos();
    if (SE_B.aruku && Math.hypot(p.x - SE_B.cx, p.z - SE_B.cz) <= SE_B.aruku) { seLast = p; return; }
    if (seLast) HZ.aruku.place(seLast.x, seLast.z, p.yaw, seLast.foot, p.pitch);
    if (Date.now() - seHintT > 3000) { seHintT = Date.now(); showHint('撮影版は この場所のまわりだけ歩けます'); }
  }
  function seUrl(o) {
    var q = { ban: 'satsuei', basho: SE_B.id, cam: KIME || '', time: nowTime, tenki: eTenki, aspect: KIME_ASP, kawari: Q_KAWARI.join(',') };
    Object.keys(o || {}).forEach(function (k) { q[k] = o[k]; });
    var qs = Object.keys(q).filter(function (k) { return q[k]; }).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&');
    return 'index.html?' + qs + '#' + qs;
  }
  function seFileName(asp) {
    var t = (KIME && view === 'kime') ? KIME : SE_B.id + '_aruku';
    return 'hikarizaka_' + t + '_' + nowTime + '_' + (asp || 'gamen') + (eTenki !== 'hare' ? '_' + eTenki : '') + (Q_KAWARI.length ? '_' + Q_KAWARI.join('-') : '') + '.png';
  }
  function seEgaku(asp) {
    var a = asp === 'ima' ? null : asp;
    if (view === 'kime' && a) applyCam(camById(KIME), a);
    nowAspect = a; setSize(a); setSS(ssKime());
    kousinMachi(true); render();
    return (ePromise || Promise.resolve()).then(function () { render(); return renderer.domElement; });
  }
  function seModosu() {
    nowAspect = view === 'kime' ? KIME_ASP : null; setSize(nowAspect);
    if (view === 'kime') { applyCam(camById(KIME), nowAspect); setSS(ssKime()); } else { camera.fov = 60; camera.updateProjectionMatrix(); setSS(1); }
    dirty = true;
  }
  function seShashin(asp) {
    showHint('写真を描いています…');
    seEgaku(asp).then(function (cv) {
      cv.toBlob(function (b) {
        seModosu();
        if (!b) { showHint('写真を作れませんでした'); return; }
        var url = URL.createObjectURL(b), el = document.createElement('a');
        el.href = url; el.download = seFileName(asp); document.body.appendChild(el); el.click(); el.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
        showHint('写真を保存しました(' + el.download + ')');
      }, 'image/png');
    });
  }
  function seClick(b) {
    if (b.dataset.kimeAsp) { KIME_ASP = b.dataset.kimeAsp; mark('kime-asp', KIME_ASP); if (view === 'kime') kime(KIME, true); return true; }
    if (b.dataset.shashin) { document.getElementById('menu').hidden = true; seShashin(b.dataset.shashin); return true; }
    if (b.dataset.kawari) {
      var k = b.dataset.kawari, L = Q_KAWARI.slice(), i = L.indexOf(k);
      if (i >= 0) L.splice(i, 1); else L.push(k);
      location.href = seUrl({ kawari: L.join(',') }); return true;
    }
    return false;
  }
  function seStart() {
    document.getElementById('seBasho').textContent = SE_B.namae;
    document.getElementById('seKazu').textContent = 'カメラ ' + SE_B.cams.length + ' か所' + (SE_B.aruku ? '・まわり ' + Math.round(SE_B.aruku) + 'm を歩ける' : '・歩けない場所(空から)');
    var kb = document.getElementById('seKawari');
    if (kb) {
      kb.innerHTML = '';
      ((SE_CONF && SE_CONF['差しかえ']) || []).forEach(function (K) {
        var b = document.createElement('button'); b.type = 'button'; b.dataset.kawari = K.id; b.textContent = K['名前'] || K.id;
        b.setAttribute('aria-pressed', String(Q_KAWARI.indexOf(K.id) >= 0)); kb.appendChild(b);
      });
    }
    var wb = document.querySelector('[data-view="walk"]'); if (wb && !SE_B.aruku) wb.style.display = 'none';
    var sb = document.getElementById('spots'), se0 = document.querySelector('#menu .se-only');
    if (sb && sb.parentNode && se0 && se0.nextSibling) se0.parentNode.insertBefore(sb.parentNode, se0.nextSibling);
    var first = (Q_CAM && seHas(Q_CAM)) ? Q_CAM : SE_B.cams[0].id;
    kime(first, true);
  }
  window.HZ_SOUSA = {
    kime: function (id, asp) { if (asp) KIME_ASP = asp; kime(id, true); render(); return (ePromise || Promise.resolve()).then(function () { render(); return new Promise(function (res) { requestAnimationFrame(function () { render(); requestAnimationFrame(function () { res(true); }); }); }); }); },
    satsuei: function () { return SATSUEI ? { basho: SE_B, list: SE_LIST, kime: KIME, aspect: KIME_ASP, dan: HQ['区画'], naka: HQ['中'] } : null; },
    egaku: function (asp) { return seEgaku(asp).then(function (cv) { var u = cv.toDataURL('image/png'); seModosu(); return u; }); },
    view: function () { return view; }, setView: setView, goSpot: goSpot, spots: function () { return Object.keys(SPOTS); },
    orbit: function () { return orbit; }, place: function () { return placeNow; },
    cam: function () { var e = camera.rotation; return { x: camera.position.x, y: camera.position.y, z: camera.position.z, rx: e.x, ry: e.y, fov: camera.fov }; }
  };
})();
