(function () {
  'use strict';
  var HZ = window.HZ;
  var A = HZ.aruku = { boxes: 0 };
  var CELL = 8, RAD = 0.32, STEP = 0.55, EYE = 1.5, HEAD = 1.75;
  var grid = {};
  A.setBoxes = function (list) {
    grid = {}; A.boxes = 0;
    list.forEach(function (b) {
      var ex = Math.abs(b.ux) * b.hx + Math.abs(b.vx) * b.hz + RAD, ez = Math.abs(b.uz) * b.hx + Math.abs(b.vz) * b.hz + RAD;
      var i0 = Math.floor((b.x - ex) / CELL), i1 = Math.floor((b.x + ex) / CELL), j0 = Math.floor((b.z - ez) / CELL), j1 = Math.floor((b.z + ez) / CELL);
      if ((i1 - i0 + 1) * (j1 - j0 + 1) > 4000) return;
      for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) { var k = i + ',' + j; (grid[k] || (grid[k] = [])).push(b); }
      A.boxes++;
    });
  };
  A.tasu = function (list) {
    list.forEach(function (b) {
      var ex = Math.abs(b.ux) * b.hx + Math.abs(b.vx) * b.hz + RAD, ez = Math.abs(b.uz) * b.hx + Math.abs(b.vz) * b.hz + RAD;
      for (var i = Math.floor((b.x - ex) / CELL); i <= Math.floor((b.x + ex) / CELL); i++) for (var j = Math.floor((b.z - ez) / CELL); j <= Math.floor((b.z + ez) / CELL); j++) { var k = i + ',' + j; (grid[k] || (grid[k] = [])).push(b); }
      A.boxes++;
    });
  };
  function cellOf(x, z) { return grid[Math.floor(x / CELL) + ',' + Math.floor(z / CELL)]; }
  function inside(b, x, z, r) {
    var dx = x - b.x, dz = z - b.z;
    var lu = dx * b.ux + dz * b.uz, lv = dx * b.vx + dz * b.vz;
    return Math.abs(lu) <= b.hx + r && Math.abs(lv) <= b.hz + r;
  }
  function water(x, z) { return HZ.chikei.isWater(x, z); }
  function floorAt(x, z, cur) {
    var g = HZ.chikei.H(x, z), f = water(x, z) ? -99 : g;
    var L = cellOf(x, z);
    if (L) for (var i = 0; i < L.length; i++) {
      var b = L[i];
      if (b.y1 > f && b.y1 <= cur + STEP && inside(b, x, z, 0)) f = b.y1;
    }
    return f;
  }
  var RAD_NAKA = 0.12, nakaBox = null;
  function nakaRad(x, z, f) {
    if (!nakaBox) {
      nakaBox = [];
      ((HZ.naka && HZ.naka.list) || []).forEach(function (it) { it.rooms.forEach(function (r) {
        var b = [1e9, -1e9, 1e9, -1e9]; r.wpoly.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); });
        nakaBox.push([b[0] - 0.5, b[1] + 0.5, b[2] - 0.5, b[3] + 0.5, r.y, Math.max(1.2, (r.ceil || 2.4) - 0.2)]);
      }); });
    }
    for (var i = 0; i < nakaBox.length; i++) { var b = nakaBox[i]; if (x > b[0] && x < b[1] && z > b[2] && z < b[3] && f > b[4] - 1.2 && f < b[4] + b[5]) return RAD_NAKA; }
    return RAD;
  }
  A.nakaRad = nakaRad;
  function canStand(x, z, cur) {
    var f = floorAt(x, z, cur);
    if (f < -50 || f > cur + STEP || f < cur - 1.0) return null;
    var L = cellOf(x, z), rr = L ? nakaRad(x, z, f) : RAD;
    if (L) for (var i = 0; i < L.length; i++) {
      var b = L[i];
      if (b.y1 > f + STEP && b.y0 < f + HEAD && inside(b, x, z, rr)) return null;
    }
    return f;
  }
  A.canStand = canStand; A.floorAt = floorAt;
  A._why = function (x, z, cur) {
    var f = floorAt(x, z, cur), L = cellOf(x, z) || [], out = [];
    L.forEach(function (b) { if (inside(b, x, z, RAD)) out.push([+b.y0.toFixed(2), +b.y1.toFixed(2), +(b.hx * 2).toFixed(2), +(b.hz * 2).toFixed(2), inside(b, x, z, 0)]); });
    return { g: HZ.chikei.H(x, z), f: f, boxes: out };
  };
  var SPEED = { '外': [12, 30], '通路': [6, 14], '部屋': [3, 6] };
  var ZONES = [];
  A.setZones = function (cfg, extra) {
    if (!cfg) return;
    var sp = cfg['速さ'];
    if (sp) Object.keys(sp).forEach(function (k) { var v = sp[k]; if (v && v['歩く'] && v['はしる']) SPEED[k] = [v['歩く'], v['はしる']]; });
    ZONES = [];
    (extra || []).concat(cfg['区域'] || []).concat(cfg['区域_手'] || []).concat(cfg['区域_自動'] || []).forEach(function (q) {
      var z = { name: q['名前'] || '', kind: SPEED[q['種類']] ? q['種類'] : '外', y: q['高さ'] || null };
      if (q['多角形']) z.poly = q['多角形'];
      else if (q.x && q.z) { z.x = [Math.min(q.x[0], q.x[1]), Math.max(q.x[0], q.x[1])]; z.z = [Math.min(q.z[0], q.z[1]), Math.max(q.z[0], q.z[1])]; }
      else return;
      ZONES.push(z);
    });
  };
  function inPoly(p, x, z) {
    var c = false;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++) {
      if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
    }
    return c;
  }
  function zoneAt(x, z, foot) {
    for (var i = 0; i < ZONES.length; i++) {
      var q = ZONES[i];
      if (q.y && (foot < q.y[0] || foot > q.y[1])) continue;
      if (q.poly ? inPoly(q.poly, x, z) : (x >= q.x[0] && x <= q.x[1] && z >= q.z[0] && z <= q.z[1])) return q;
    }
    return null;
  }
  A.zoneAt = zoneAt;
  function freeLen(x0, z0, f0, a) {
    var cx = Math.sin(a), cz = Math.cos(a), f = f0, d;
    for (d = 0.5; d <= 10.01; d += 0.5) { var g = canStand(x0 + cx * d, z0 + cz * d, f); if (g == null) return d - 0.5; f = g; }
    return 10;
  }
  function wallKind(x, z, foot) {
    var d = [], blocked = 0, i;
    for (i = 0; i < 12; i++) { d[i] = freeLen(x, z, foot, i / 12 * Math.PI * 2); if (d[i] < 6) blocked++; }
    var best = 0;
    for (i = 1; i < 6; i++) if (d[i] + d[i + 6] > d[best] + d[best + 6]) best = i;
    var along = d[best] + d[best + 6], side = d[(best + 3) % 12] + d[(best + 9) % 12];
    if (along >= 8 && side < 4) return '通路';
    if (blocked >= 10) return '部屋';
    return '外';
  }
  A._wallKind = function () { return wallKind(P.x, P.z, P.foot); };
  var P = { x: 0, z: 0, foot: 0, yaw: 0, pitch: 0, eyeY: 0 };
  var cam = null, onDirty = null, scene = null, active = false, run = false, tt = 0;
  var move = { x: 0, y: 0 }, keys = {}, runBtn = null, knob = null;
  var SPD = { kind: '外', zone: null, want: SPEED['外'].slice(), cur: SPEED['外'].slice(), n: 0 };
  var SUB = 0.3;
  function checkSpeed(now) {
    var z = zoneAt(P.x, P.z, P.foot), kind = z ? z.kind : wallKind(P.x, P.z, P.foot);
    SPD.zone = z; SPD.kind = kind; SPD.want = (SPEED[kind] || SPEED['外']).slice();
    if (now) SPD.cur = SPD.want.slice();
  }
  A.place = function (x, z, yaw, foot, pitch) {
    P.x = x; P.z = z; P.yaw = yaw; P.pitch = pitch != null ? pitch : 0.02;
    P.foot = foot != null ? foot : floorAt(x, z, 999);
    P.eyeY = P.foot + EYE; tapT = null; checkSpeed(true); apply();
  };
  A.spotFromCam = function (pos, tgt) {
    var dx = tgt[0] - pos[0], dz = tgt[2] - pos[2], hl = Math.hypot(dx, dz) || 1;
    var yaw = Math.atan2(-dx, -dz), pitch = HZ.clamp(Math.atan2(tgt[1] - pos[1], hl), -0.3, 0.3);
    var fx = dx / hl, fz = dz / hl;
    var tries = [0, 0.5, 1, 1.5, 2, 2.5, 3, -1.5, -3, -4.5, -6, -8, -10];
    for (var t = 0; t < tries.length; t++) {
      var x = pos[0] + fx * tries[t], z = pos[2] + fz * tries[t];
      var cur = pos[1] - 1.0;
      var f = canStand(x, z, cur);
      if (f != null && pos[1] - f < 4.5 && pos[1] - f > 0.6) return { x: x, z: z, yaw: yaw, pitch: pitch, foot: f };
    }
    return null;
  };
  A.nearestStand = function (x, z) {
    for (var r = 0; r <= 40; r += 1) {
      var n = r === 0 ? 1 : Math.max(8, Math.round(r * 6));
      for (var i = 0; i < n; i++) {
        var a = i / n * Math.PI * 2, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
        var g = HZ.chikei.H(px, pz); if (water(px, pz)) continue;
        var f = canStand(px, pz, g + 0.3);
        if (f != null) return { x: px, z: pz, foot: f };
      }
    }
    return null;
  };
  function apply() {
    if (!cam) return;
    cam.position.set(P.x, P.eyeY, P.z);
    cam.rotation.set(P.pitch, P.yaw, 0);
    if (onDirty) onDirty();
  }
  function moveBy(dx, dz, yokenai) {
    var steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / SUB));
    for (var s = 0; s < steps; s++) {
      var bx = P.x, bz = P.z, nx = P.x + dx / steps, f = canStand(nx, P.z, P.foot); if (f != null) { P.x = nx; P.foot = f; }
      var nz = P.z + dz / steps; f = canStand(P.x, nz, P.foot); if (f != null) { P.z = nz; P.foot = f; }
      if (!yokenai) yokeru(bx, bz, dx / steps, dz / steps);
    }
  }
  var yokeS = 1, yokeN = 0;
  function yokeru(bx, bz, ex, ez) {
    var L = Math.hypot(ex, ez); if (L < 1e-4) return;
    if (((P.x - bx) * ex + (P.z - bz) * ez) / (L * L) > 0.45) { if (yokeN > 0) yokeN--; return; }
    var sx = P.x, sz = P.z, sf = P.foot;
    for (var k = 0; k < 6; k++) {
      var sg = (k % 2 ? -1 : 1) * yokeS, a = sg * [0.44, 0.44, 0.9, 0.9, 1.4, 1.4][k], c = Math.cos(a), n = Math.sin(a), qx = ex * c - ez * n, qz = ex * n + ez * c;
      if (yokeN > 0 && sg !== yokeS) continue;
      var f = canStand(bx + qx, bz + qz, sf); if (f == null) continue;
      var q = 0.35 / L, ok = false, g = f;
      for (var m = 1; m <= 5; m++) { var ux = bx + qx * q * m, uz = bz + qz * q * m; g = canStand(ux, uz, g); if (g == null) break; if (canStand(ux + ex * q * 1.4, uz + ez * q * 1.4, g) != null) { ok = true; break; } }
      if (!ok) continue;
      P.x = bx + qx; P.z = bz + qz; P.foot = f; yokeS = sg; yokeN = 14; return;
    }
    P.x = sx; P.z = sz; P.foot = sf; yokeN = 0;
  }
  var tapT = null, tapRing = null;
  function tapWalk(cx, cy) {
    var r = cam.userData.domRect ? cam.userData.domRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    var v = new THREE.Vector3((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1, 0.5).unproject(cam).sub(cam.position).normalize();
    var o = cam.position, hit = null;
    for (var t = 1; t < 160; t += (t < 30 ? 0.5 : 1.5)) {
      var x = o.x + v.x * t, h = o.y + v.y * t, z = o.z + v.z * t, g = floorAt(x, z, P.foot);
      if (h <= g + 0.05) { hit = { x: x, z: z, g: g }; break; }
    }
    if (!hit) { if (v.y > -0.02) { var fl = Math.hypot(v.x, v.z) || 1; hit = { x: P.x + v.x / fl * 40, z: P.z + v.z / fl * 40, g: P.foot }; } else return; }
    tapT = { x: hit.x, z: hit.z, g: hit.g, t: 0 };
    if (!tapRing && scene) {
      tapRing = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.8, 32), new THREE.MeshBasicMaterial({ color: 0xe3c27a, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
      tapRing.rotation.x = -Math.PI / 2; tapRing.renderOrder = 5; scene.add(tapRing);
    }
    if (onDirty) onDirty();
  }
  A.tapWalk = tapWalk;
  function sagasu(tx, tz) {
    var S = 0.3, i0 = Math.round(P.x / S), j0 = Math.round(P.z / S);
    var w = { S: S, i0: i0, j0: j0, it: Math.round(tx / S), jt: Math.round(tz / S), G: new Map(), HP: [], n: 0, goal: null, best: null, bh: 1e9, owari: false, out: null };
    for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) {
      var g = canStand((i0 + i) * S, (j0 + j) * S, P.foot); if (g == null || canStand(((i0 + i) * S + P.x) / 2, ((j0 + j) * S + P.z) / 2, P.foot) == null) continue;
      w.G.set(meKey(w, i0 + i, j0 + j, g), 0); heapUp(w.HP, [meH(w, i0 + i, j0 + j) * 1.3, i0 + i, j0 + j, g, null, 0]);
    }
    if (!w.HP.length) { w.G.set(meKey(w, i0, j0, P.foot), 0); w.HP.push([0, i0, j0, P.foot, null, 0]); }
    w.b0 = meH(w, i0, j0); return w;
  }
  function meKey(w, i, j, f) { return (((i - w.i0 + 600) * 1200 + (j - w.j0 + 600)) * 512) + (Math.round(f * 4) & 511); }
  function meH(w, i, j) { var a = Math.abs(i - w.it), b = Math.abs(j - w.jt); return Math.max(a, b) + 0.41 * Math.min(a, b); }
  function heapUp(HP, v) { var i = HP.length; HP.push(v); while (i) { var p = (i - 1) >> 1; if (HP[p][0] <= v[0]) break; HP[i] = HP[p]; i = p; } HP[i] = v; }
  function heapPop(HP) { var t = HP[0], v = HP.pop(), i = 0, l = HP.length; if (l) { for (;;) { var c = 2 * i + 1; if (c >= l) break; if (c + 1 < l && HP[c + 1][0] < HP[c][0]) c++; if (HP[c][0] >= v[0]) break; HP[i] = HP[c]; i = c; } HP[i] = v; } return t; }
  var DD = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  function mitsukeru(w, ms) {
    var S = w.S, T0 = performance.now();
    while (w.HP.length && w.n < 160000 && !w.goal) {
      if ((++w.n & 31) === 0 && performance.now() - T0 > ms) return w;
      var c = heapPop(w.HP), h0 = meH(w, c[1], c[2]);
      if (c[5] > w.G.get(meKey(w, c[1], c[2], c[3])) + 1e-6) continue;
      var sc = h0 + c[5] * 0.4; if (sc < w.bh - 0.01) { w.bh = sc; w.best = c; }
      if (h0 <= 2.5) { w.goal = c; break; }
      for (var d = 0; d < 8; d++) {
        var ni = c[1] + DD[d][0], nj = c[2] + DD[d][1];
        if (Math.abs(ni - w.i0) > 500 || Math.abs(nj - w.j0) > 500) continue;
        var g = canStand(ni * S, nj * S, c[3]); if (g == null) continue;
        if (d > 3 && (canStand(ni * S, c[2] * S, c[3]) == null || canStand(c[1] * S, nj * S, c[3]) == null)) continue;
        if (Math.abs(g - c[3]) > 0.12) {
          if (d > 3) continue;
          var mm = canStand((ni + c[1]) / 2 * S, (nj + c[2]) / 2 * S, c[3]), g2 = mm == null ? null : canStand(ni * S, nj * S, mm); if (g2 == null || Math.abs(g2 - g) > 0.05) continue;
        }
        var u = c[5] + (d > 3 ? 1.41 : 1), k = meKey(w, ni, nj, g), v0 = w.G.get(k); if (v0 != null && v0 <= u + 1e-6) continue; w.G.set(k, u);
        heapUp(w.HP, [u + meH(w, ni, nj) * 1.3, ni, nj, g, c, u]);
      }
    }
    w.owari = true;
    var gl = w.goal || (w.best && w.b0 - meH(w, w.best[1], w.best[2]) >= 4 ? w.best : null);
    if (gl) {
      var path = [], c2 = gl; while (c2 && c2[4]) { path.push([c2[1] * S, c2[2] * S]); c2 = c2[4]; }
      path.reverse();
      var out = []; out = path;
      w.out = out.length ? out : null;
    }
    w.G = null; w.HP = null; return w;
  }
  function findWay(tx, tz) { return mitsukeru(sagasu(tx, tz), 1e9).out; }
  function tadoru(nokori) {
    for (var c = 0; c < 12 && nokori > 1e-3; c++) {
      var wp = tapT.way[tapT.wi]; if (!wp) return;
      var dx = wp[0] - P.x, dz = wp[1] - P.z, d = Math.hypot(dx, dz), a = Math.min(d, nokori, 0.15);
      if (d < 0.05) { if (tapT.wi + 1 >= tapT.way.length) return; tapT.wi++; continue; }
      var f = canStand(P.x + dx / d * a, P.z + dz / d * a, P.foot);
      if (f != null) { P.x += dx / d * a; P.z += dz / d * a; P.foot = f; } else { var bx = P.x, bz = P.z; moveBy(dx / d * a, dz / d * a, true); if (Math.hypot(P.x - bx, P.z - bz) < 0.01) { if (d < 0.35 && tapT.wi + 1 < tapT.way.length) { tapT.wi++; continue; } return; } }
      nokori -= a;
    }
  }
  A._findWay = findWay;
  A._tapTo = function (x, z) { tapT = { x: x, z: z, g: P.foot, t: 0 }; };
  A.setup = function (o) {
    cam = o.camera; onDirty = o.dirty; scene = o.scene;
    cam.rotation.order = 'YXZ';
    var cv = o.canvas;
    var stick = document.getElementById('stick'), padId = null, padC = null;
    knob = document.getElementById('knob');
    function padMove(e) {
      var dx = e.clientX - padC.x, dy = e.clientY - padC.y, d = Math.sqrt(dx * dx + dy * dy), m = padC.r * 0.78;
      if (d > m) { dx *= m / d; dy *= m / d; }
      knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      move.x = dx / m; move.y = dy / m;
    }
    function padEnd(e) { if (e.pointerId === padId) { padId = null; move.x = move.y = 0; knob.style.transform = ''; } }
    stick.addEventListener('pointerdown', function (e) {
      padId = e.pointerId; var r = stick.getBoundingClientRect(); padC = { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 };
      try { stick.setPointerCapture(e.pointerId); } catch (er) { }
      padMove(e); e.preventDefault();
    });
    stick.addEventListener('pointermove', function (e) { if (e.pointerId === padId) padMove(e); });
    stick.addEventListener('pointerup', padEnd); stick.addEventListener('pointercancel', padEnd);
    var lookId = null, last = null, downAt = null;
    cv.addEventListener('pointerdown', function (e) {
      downAt = { x: e.clientX, y: e.clientY, t: Date.now() };
      if (!active) return; lookId = e.pointerId; last = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('pointermove', function (e) {
      if (!active || e.pointerId !== lookId) return;
      P.yaw -= (e.clientX - last.x) * 0.0052; P.pitch -= (e.clientY - last.y) * 0.0042;
      P.pitch = Math.max(-1.35, Math.min(1.35, P.pitch)); last = { x: e.clientX, y: e.clientY };
      apply();
    });
    window.addEventListener('pointerup', function (e) {
      if (e.pointerId === lookId) lookId = null;
      if (active && !document.body.classList.contains('photo') && e.target === cv && downAt && Math.abs(e.clientX - downAt.x) < 8 && Math.abs(e.clientY - downAt.y) < 8 && Date.now() - downAt.t < 350) { try { tapWalk(e.clientX, e.clientY); } catch (er) { console.error(er); } }
    });
    window.addEventListener('pointercancel', function (e) { if (e.pointerId === lookId) lookId = null; });
    runBtn = document.getElementById('runBtn');
    window.addEventListener('keydown', function (e) { keys[e.key.toLowerCase()] = true; if (e.key === 'Shift') run = true; });
    window.addEventListener('keyup', function (e) { keys[e.key.toLowerCase()] = false; if (e.key === 'Shift') run = runBtn.getAttribute('aria-pressed') === 'true'; });
    window.addEventListener('blur', function () { keys = {}; run = runBtn.getAttribute('aria-pressed') === 'true'; });
    runBtn.addEventListener('click', function () { run = !run; runBtn.setAttribute('aria-pressed', String(run)); });
  };
  A.start = function () { active = true; apply(); };
  A.stop = function () { active = false; move.x = move.y = 0; if (knob) knob.style.transform = ''; tapT = null; if (tapRing) tapRing.visible = false; };
  A.isOn = function () { return active; };
  A.step = function (dt) {
    if (!active) return false;
    dt = Math.min(dt, 0.05); tt += dt;
    var mx = move.x + ((keys.d || keys.arrowright) ? 1 : 0) - ((keys.a || keys.arrowleft) ? 1 : 0);
    var my = move.y + ((keys.s || keys.arrowdown) ? 1 : 0) - ((keys.w || keys.arrowup) ? 1 : 0);
    var len = Math.sqrt(mx * mx + my * my); if (len > 1) { mx /= len; my /= len; }
    if ((++SPD.n & 7) === 0) checkSpeed(false);
    SPD.cur[0] += (SPD.want[0] - SPD.cur[0]) * Math.min(1, dt * 4);
    SPD.cur[1] += (SPD.want[1] - SPD.cur[1]) * Math.min(1, dt * 4);
    var speed = (run ? SPD.cur[1] : SPD.cur[0]) * dt;
    var fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
    var dx = (fx * -my + rx * mx) * speed, dz = (fz * -my + rz * mx) * speed;
    var ox = P.x, oz = P.z, oyaw = P.yaw;
    if (dx || dz) moveBy(dx, dz);
    if (len > 0.05 && tapT) tapT = null;
    if (tapT && tapT.sagasu) {
      if (mitsukeru(tapT.sagasu, 7).owari) { var pw = tapT.sagasu.out; tapT.sagasu = null; if (pw) { tapT.way = pw; tapT.wi = 0; tapT.w0 = 0; tapT.d0 = null; tapT.t = 0; } else tapT = null; }
    } else if (tapT) {
      var wp = tapT.way ? tapT.way[tapT.wi] : null;
      var tdx = (wp ? wp[0] : tapT.x) - P.x, tdz = (wp ? wp[1] : tapT.z) - P.z, td = Math.hypot(tdx, tdz);
      if (td < (wp ? 0.2 : 0.9)) { if (wp && ++tapT.wi < tapT.way.length) {   } else tapT = null; }
      else {
        var want = Math.atan2(-tdx, -tdz), dyaw = want - P.yaw; dyaw -= Math.round(dyaw / (2 * Math.PI)) * 2 * Math.PI;
        P.yaw += dyaw * Math.min(1, dt * 5);
        var fast = run || (td > 30 && SPD.kind === '外');
        var sp = (fast ? SPD.cur[1] * 26 / 30 : SPD.cur[0] * 11 / 12) * dt * Math.max(0.25, Math.cos(Math.min(1.5, Math.abs(dyaw)))), k = Math.min(1, sp / td);
        if (tapT.d0 == null) { tapT.d0 = Math.hypot(tapT.x - P.x, tapT.z - P.z); tapT.w0 = tapT.wi || 0; }
        if (wp) tadoru(sp); else moveBy(tdx * k, tdz * k);
        tapT.t += dt;
        if (tapT.t > 0.45) {
          var nd = Math.hypot(tapT.x - P.x, tapT.z - P.z), susumi = wp ? tapT.wi > tapT.w0 : tapT.d0 - nd > 0.2;
          if (wp && tapT.wi > tapT.w0 + 6) tapT.kai = 0; tapT.d0 = nd; tapT.w0 = tapT.wi; tapT.t = 0;
          if (!susumi) {
            if ((tapT.kai = (tapT.kai || 0) + 1) > 4) tapT = null; else tapT.sagasu = sagasu(tapT.x, tapT.z);
          }
        }
        len = 1;
      }
    }
    if (tapRing) { tapRing.visible = !!tapT; if (tapT) { tapRing.position.set(tapT.x, tapT.g + 0.08, tapT.z); tapRing.scale.setScalar(1 + 0.15 * Math.sin(tt * 6)); } }
    if (P.x === ox && P.z === oz) {
      var f2 = floorAt(P.x, P.z, P.foot); if (f2 > -50 && f2 < P.foot - 0.01) P.foot = f2;
    }
    var target = P.foot + EYE + (len > 0.05 ? Math.sin(tt * (run ? 13 : 8.5)) * (run ? 0.06 : 0.035) : 0);
    var ny = P.eyeY + (target - P.eyeY) * Math.min(1, dt * 10);
    var changed = P.x !== ox || P.z !== oz || P.yaw !== oyaw || Math.abs(ny - P.eyeY) > 1e-4 || !!tapT;
    P.eyeY = ny;
    if (changed) apply();
    return changed;
  };
  A.pos = function () { return { x: P.x, z: P.z, foot: P.foot, yaw: P.yaw, pitch: P.pitch, eye: P.eyeY }; };
  A.look = function (yaw, pitch) { P.yaw = yaw; if (pitch != null) P.pitch = pitch; apply(); };
  A.speed = function () { return { kind: SPD.kind, zone: SPD.zone ? SPD.zone.name : null, walk: +SPD.cur[0].toFixed(2), run: +SPD.cur[1].toFixed(2), running: run }; };
  A.placeName = function () { return SPD.zone && SPD.zone.name ? SPD.zone.name : null; };
})();
