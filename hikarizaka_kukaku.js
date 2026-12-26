(function () {
  'use strict';
  var HZ = window.HZ;
  var KK = HZ.kukaku = {};
  var SIZE = 64, Q = null, HQ = null, cells = {}, list = [], group = null, mats = null, eiga = false, gyou = 0;
  var kpWas = false, queue = [], lastPos = new THREE.Vector3(1e9, 0, 1e9), lastVel = new THREE.Vector3();
  KK.stats = { A: 0, B: 0, C: 0, S: 0, tsukutta: 0 };
  var SUPER = 4, supers = {}, superList = [];
  KK.init = function (hq, root, M, isEiga) {
    HQ = hq; Q = hq['区画'] || { '大きさ': 64, 'A の広さ': 60, 'B の広さ': 250, 'C の広さ': 900 };
    SIZE = Q['大きさ'] || 64; group = root; mats = M; eiga = !!isEiga; cells = {}; list = []; queue = []; supers = {}; superList = [];
    SUPER = Q['まとめる区画'] || 4;
  };
  function cellAt(x, z) {
    var i = Math.floor(x / SIZE), j = Math.floor(z / SIZE), k = i + ',' + j;
    var c = cells[k];
    if (!c) { c = cells[k] = { sk: Math.floor(i / SUPER) + ',' + Math.floor(j / SUPER), k: k, i: i, j: j, cx: (i + 0.5) * SIZE, cz: (j + 0.5) * SIZE, rows: [], lv: {}, cur: null, want: 'B', hasA: false, hasC: false, chikei: null }; list.push(c); }
    return c;
  }
  KK.add = function (row) {
    var p = HZ.buhin.ichi(row), c = cellAt(p[0], p[1]);
    c.rows.push(row); gyou++;
    var def = HZ.buhin.def(row['部品']);
    if (def.A) c.hasA = true;
    if (def.C) c.hasC = true;
    if (def.komono) komonoAdd(row, def);
  };
  function build(c, lv) {
    if (c.lv[lv]) return c.lv[lv];
    if (lv === 'A' && !c.hasA && c.lv.B) return (c.lv.A = c.lv.B);
    var K = new HZ.buhin.Katachi(); K.dan = lv; K.bunkatsu = Q['分ける大きさ'] || 64;
    var kl0 = Q['影を落とす距離'] || 1e9;
    K.betsu = lv === 'A' || (lv === 'B' && (eiga || lastPos.x > 1e8 || Math.hypot(c.cx - lastPos.x, c.cz - lastPos.z) - SIZE * 0.7 < kl0 + SIZE));
    for (var r = 0; r < c.rows.length; r++) { var row = c.rows[r], def = HZ.buhin.def(row['部品']); if (def.komono) continue; HZ.buhin.oku(K, row, lv); }
    if (c.chikei) Object.keys(c.chikei).forEach(function (nm) { K.ireru(nm, c.chikei[nm]); });
    var ms = K.meshes(mats, true), g = new THREE.Group(); g.name = '区画 ' + c.k + ' ' + lv;
    if (lv === 'C') ms = ms.filter(function (m) { m.castShadow = false; return m.userData.cat === 'kabe' || m.userData.cat === 'kabe2' || m.userData.cat === 'kabe3'; });
    ms.forEach(function (m) {
      if (m.userData.cat === 'chikeiKage') { m.castShadow = true; }
      m.userData.box = m.geometry.boundingBox.clone(); m.frustumCulled = true;
      if (!KK.JS_NOKOSU) HZ.buhin.sutesasu(m.geometry);
      g.add(m);
    });
    g.visible = false; group.add(g);
    KK.stats.tsukutta++;
    return (c.lv[lv] = g);
  }
  function superOf(c) {
    var s = supers[c.sk];
    if (!s) { s = supers[c.sk] = { k: c.sk, cells: [], g: null }; superList.push(s); }
    return s;
  }
  function superBuild(s) {
    if (s.g) return s.g;
    var K = new HZ.buhin.Katachi(); K.dan = 'C'; K.betsu = false;
    s.cells.forEach(function (c) {
      for (var r = 0; r < c.rows.length; r++) { var row = c.rows[r], def = HZ.buhin.def(row['部品']); if (def.komono) continue; HZ.buhin.oku(K, row, 'C'); }
      if (c.chikei) Object.keys(c.chikei).forEach(function (nm) { K.ireru(nm, c.chikei[nm]); });
    });
    var g = new THREE.Group(); g.name = '区画 まとめ ' + s.k + ' C';
    K.meshes(mats, true).filter(function (m) { return m.userData.cat === 'kabe' || m.userData.cat === 'kabe2' || m.userData.cat === 'kabe3'; }).forEach(function (m) {
      m.castShadow = false; m.userData.box = m.geometry.boundingBox.clone(); m.frustumCulled = true;
      if (!KK.JS_NOKOSU) HZ.buhin.sutesasu(m.geometry);
      g.add(m);
    });
    g.visible = false; group.add(g); KK.stats.tsukutta++;
    return (s.g = g);
  }
  function show(c, lv) {
    if (lv === 'S') {
      if (c.cur === 'S') return;
      for (var k in c.lv) if (c.lv[k]) c.lv[k].visible = false;
      c.cur = 'S'; return;
    }
    var g = build(c, lv);
    if (c.cur === lv) return;
    for (var k in c.lv) if (c.lv[k]) c.lv[k].visible = false;
    g.visible = true; c.cur = lv;
  }
  function drop(c, lv) {
    var g = c.lv[lv]; if (!g || c.cur === lv || g === c.lv[c.cur]) return;
    var shared = false; for (var k in c.lv) if (k !== lv && c.lv[k] === g) shared = true;
    if (!shared) { g.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); group.remove(g); }
    c.lv[lv] = null;
  }
  KK.CHIKEI_NAMAE = ['擁壁と段差', '道', '町の地面', '階段', '擁壁の上のフェンス'];
  KK.chikeiIre = function (root) {
    var n = 0, out = [];
    (root.children || []).slice().forEach(function (me) {
      if (!me.isMesh || KK.CHIKEI_NAMAE.indexOf(me.name) < 0 || me.geometry.index) return;
      var A = me.geometry.attributes, P = A.position.array, N = A.normal.array, Cc = A.color ? A.color.array : null, H = A.hikari ? A.hikari.array : null, UV = A.uv ? A.uv.array : null;
      var nm = me.userData.ami || me.material === mats.ami ? 'ami' : (me.castShadow ? 'kabe' : 'kabe3');
      for (var t = 0; t < P.length / 9; t++) {
        var cx = (P[t * 9] + P[t * 9 + 3] + P[t * 9 + 6]) / 3, cz = (P[t * 9 + 2] + P[t * 9 + 5] + P[t * 9 + 8]) / 3;
        var c = cellAt(cx, cz); c.chikei = c.chikei || {};
        var d = c.chikei[nm] || (c.chikei[nm] = { p: [], n: [], c: [], h: [], uv: [] });
        for (var v = t * 3; v < t * 3 + 3; v++) {
          d.p.push(P[v * 3], P[v * 3 + 1], P[v * 3 + 2]); d.n.push(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]);
          if (Cc) d.c.push(Cc[v * 3], Cc[v * 3 + 1], Cc[v * 3 + 2]); else d.c.push(1, 1, 1);
          if (H) d.h.push(H[v * 3], H[v * 3 + 1], H[v * 3 + 2]); else d.h.push(0, 0, 0);
          if (UV) d.uv.push(UV[v * 2], UV[v * 2 + 1]); else d.uv.push(0, 0);
        }
        n++;
      }
      me.parent.remove(me); me.geometry.dispose(); out.push(me.name);
    });
    KK.chikeiKazu = n; KK.chikeiNamae = out;
    return n;
  };
  KK.buildAll = function () { HZ.sekkei.susumu(KK.buildAllDan()); };
  KK.buildAllDan = function () {
    if (KK.CHIKEI_IRERU !== false && group) KK.chikeiIre(group);
    list.forEach(function (c) { superOf(c).cells.push(c); });
    return list.map(function (c) { return [1, '家とお店を建てています', function () { show(c, eiga ? 'A' : (Q['はじめの段'] || 'B')); }]; }).concat([[1, '', komonoBuild]]);
  };
  var _fr = new THREE.Frustum(), _fs = null, _pm = new THREE.Matrix4();
  KK.kiru = function (camera, sun) {
    camera.updateMatrixWorld(); _pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); _fr.setFromProjectionMatrix(_pm);
    _fs = null;
    if (sun && sun.castShadow) { sun.updateMatrixWorld(); sun.target.updateMatrixWorld(); sun.shadow.updateMatrices(sun); _fs = sun.shadow.getFrustum(); }
    var mie = 0, kakushi = 0;
    list.forEach(function (c) {
      var g = c.cur && c.lv[c.cur]; if (!g || !g.visible) return;
      g.children.forEach(function (m) {
        var b = m.userData.box; if (!b) return;
        var v = _fr.intersectsBox(b) || (!!_fs && m.castShadow && _fs.intersectsBox(b));
        m.visible = v; if (v) mie++; else kakushi++;
      });
    });
    superList.forEach(function (s) {
      if (!s.g || !s.g.visible) return;
      s.g.children.forEach(function (m) { var b = m.userData.box; m.visible = _fr.intersectsBox(b); if (m.visible) mie++; else kakushi++; });
    });
    KK.kiruKazu = { mie: mie, kakushi: kakushi };
  };
  function farSuper(s, p, kp) {
    if (!kp || !kp['C まで']) return false;
    var dm = 1e9; s.cells.forEach(function (c) { dm = Math.min(dm, Math.hypot(c.cx - p.x, c.cz - p.z) - SIZE * 0.5); });
    return dm > kp['C まで'];
  }
  function kuuFar(p, kp) {
    if (kp || kpWas) list.forEach(function (c) {
      if (c.cur !== 'C' || !c.lv.C) return;
      c.lv.C.visible = !okunaiOn && !(kp && kp['C まで'] && Math.hypot(c.cx - p.x, c.cz - p.z) - SIZE * 0.5 > kp['C まで']);
    });
    kpWas = !!kp;
  }
  KK.keepFar = function (p) {
    var kp = (HZ.naka && HZ.naka.keep && Q['省かない中']) || null; KK.kp = kp;
    superList.forEach(function (s) { if (!s.g) return; var all = true; for (var q = 0; q < s.cells.length; q++) if (s.cells[q].cur !== 'S') { all = false; break; } s.g.visible = all && !okunaiOn && !farSuper(s, p, kp); });
    kuuFar(p, kp);
  };
  KK.yarinaosu = function () { lastPos.set(1e9, 0, 1e9); };
  KK.cellCount = function () { return list.length; };
  KK.rowCount = function () { return gyou; };
  KK.kousin = function (camera, speed, sync) {
    var p = camera.position;
    var moved = p.distanceTo(lastPos);
    if (!sync && moved < 3 && !queue.length) return false;
    if (moved > 0.01) lastVel.subVectors(p, lastPos);
    var kp = (HZ.naka && HZ.naka.keep && Q['省かない中']) || null; KK.kp = kp;
    var A = kp ? kp['A の広さ'] : Q['A の広さ'], B = kp ? kp['B の広さ'] : Q['B の広さ'], fast = speed > ((HQ['速く歩くとき'] && HQ['速く歩くとき']['A にしない速さ']) || 8);
    if (eiga) { A = 1e9; fast = false; }
    var ahead = new THREE.Vector3().copy(p);
    if (moved > 0.01 && moved < 40 && speed > 0) ahead.addScaledVector(lastVel.clone().setY(0).normalize(), Math.min(speed * 2, 60));
    var changed = false;
    list.forEach(function (c) {
      var d = Math.hypot(c.cx - p.x, c.cz - p.z) - SIZE * 0.5, da = Math.hypot(c.cx - ahead.x, c.cz - ahead.z) - SIZE * 0.5;
      var hy = (c.cur === 'A' ? 12 : 0), hyB = (c.cur === 'C' ? -12 : 12);
      var want = (!fast && d < A + hy) ? 'A' : (Math.min(d, da) < B + hyB ? 'B' : 'C');
      if (want !== c.want) { c.want = want; changed = true; }
    });
    if (!eiga && SUPER > 1) superList.forEach(function (s) {
      var all = true; for (var q = 0; q < s.cells.length; q++) if (s.cells[q].want !== 'C') { all = false; break; }
      if (!all || s.cells.length < 2) return;
      s.cells.forEach(function (c) { c.want = 'S'; });
      changed = true;
    });
    var lim = sync ? 1e9 : ((HQ['速く歩くとき'] && HQ['速く歩くとき']['1コマに作る時間ms']) || 4), t0 = performance.now();
    list.forEach(function (c) {
      if (c.cur === c.want) return;
      if (c.want === 'S') {
        var sp = supers[c.sk];
        if (sp.g || sync || performance.now() - t0 < lim) { superBuild(sp); show(c, 'S'); changed = true; }
        return;
      }
      if (c.lv[c.want] || performance.now() - t0 < lim) { show(c, c.want); changed = true; }
    });
    superList.forEach(function (s) {
      if (!s.g) return;
      var all = true; for (var q = 0; q < s.cells.length; q++) if (s.cells[q].cur !== 'S') { all = false; break; }
      s.g.visible = all && !okunaiOn && !farSuper(s, p, kp);
    });
    kuuFar(p, kp);
    queue = list.filter(function (c) { return c.cur !== c.want; });
    list.forEach(function (c) {
      if (c.cur !== 'A' && c.lv.A && c.lv.A !== c.lv.B) drop(c, 'A');
      if (eiga) return;
      var d = Math.hypot(c.cx - p.x, c.cz - p.z) - SIZE * 0.5;
      if (d > (Q['捨てる距離'] || 200)) { if (c.cur !== 'B') drop(c, 'B'); if (c.cur !== 'C') drop(c, 'C'); }
    });
    var kl = (kp && kp['影を落とす距離']) || Q['影を落とす距離'] || 1e9;
    list.forEach(function (c) {
      var g = c.cur && c.lv[c.cur]; if (!g || c.cur === 'C') return;
      var on = Math.hypot(c.cx - p.x, c.cz - p.z) - SIZE * 0.7 < kl;
      if (g.userData.kage === on) return;
      g.userData.kage = on;
      g.children.forEach(function (m) { m.castShadow = on && (m.userData.cat === 'kabe' || m.userData.cat === 'kabe2'); });
    });
    if (moved >= 3 || sync) lastPos.copy(p);
    if (komonoMoved(p, sync)) changed = true;
    var s = { A: 0, B: 0, C: 0, S: 0 }; list.forEach(function (c) { if (c.cur) s[c.cur]++; }); s.tsukutta = KK.stats.tsukutta; KK.stats = s;
    return changed;
  };
  var okunaiOn = false;
  KK.okunai = function (on, p) {
    okunaiOn = !!on;
    var lim = (Q && Q['中から見る外']) || 150;
    list.forEach(function (c) {
      if (c.cur === 'C' && c.lv.C) c.lv.C.visible = !on;
      if ((c.cur === 'B' || c.cur === 'A') && c.lv[c.cur]) c.lv[c.cur].visible = !(on && p && Math.hypot(c.cx - p.x, c.cz - p.z) - SIZE * 0.5 > lim);
    });
    superList.forEach(function (s) {
      if (!s.g) return;
      var all = true; for (var q = 0; q < s.cells.length; q++) if (s.cells[q].cur !== 'S') { all = false; break; }
      s.g.visible = all && !on;
    });
  };
  var KOMO = {}, komoLast = new THREE.Vector3(1e9, 0, 1e9);
  function komonoAdd(row, def) {
    var name = row['部品'], K = KOMO[name];
    if (!K) K = KOMO[name] = { def: def, rows: [], mesh: null };
    K.rows.push(row);
  }
  function komonoBuild() {
    var cap = (HQ['小物'] && HQ['小物']['1カメラの上限']) || 6000, shadow = !HQ['小物'] || HQ['小物']['影'] !== false;
    var names = Object.keys(KOMO), per = names.length ? Math.max(16, Math.floor(cap / names.length * 1.6)) : 0;
    names.forEach(function (n) {
      var K = KOMO[n], g = K.def.komono.katachi();
      var me = new THREE.InstancedMesh(g, mats.kabe, Math.min(K.rows.length, per));
      me.count = 0; me.castShadow = shadow; me.receiveShadow = true; me.name = '小物 ' + n; me.frustumCulled = false;
      me.setColorAt(0, new THREE.Color('#ffffff'));
      group.add(me); K.mesh = me; K.cap = Math.min(K.rows.length, per);
    });
    KK.komonoCap = cap;
  }
  var _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _y = new THREE.Vector3(0, 1, 0), _v = new THREE.Vector3(), _s = new THREE.Vector3();
  function komonoMoved(p, force) {
    if (!force && p.distanceTo(komoLast) < 20) return false;
    komoLast.copy(p);
    var A = eiga ? 1e9 : Q['A の広さ'] + 20, cap = KK.komonoCap || 6000, total = 0;
    Object.keys(KOMO).forEach(function (n) {
      var K = KOMO[n], me = K.mesh, c = 0; if (!me) return;
      for (var i = 0; i < K.rows.length && c < K.cap && total < cap; i++) {
        var r = K.rows[i], x = r.x, z = r.z;
        if (Math.abs(x - p.x) > A || Math.abs(z - p.z) > A) continue;
        var y = r['地面'] != null ? r['地面'] : HZ.chikei.H(x, z), sc = r['大きさ'] || [1, 1, 1];
        _q.setFromAxisAngle(_y, HZ.buhin.muki(r['向き']));
        _m4.compose(_v.set(x, y, z), _q, _s.set(sc[0], sc[1], sc[2]));
        me.setMatrixAt(c, _m4); me.setColorAt(c, HZ.col(r['色'] || K.def.komono.iro || '#d8d4ca'));
        c++; total++;
      }
      me.count = c; me.instanceMatrix.needsUpdate = true; if (me.instanceColor) me.instanceColor.needsUpdate = true;
    });
    KK.komonoNow = total;
    return true;
  }
})();
