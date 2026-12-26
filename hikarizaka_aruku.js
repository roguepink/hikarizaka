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
  function moveBy(dx, dz) {
    var steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / SUB));
    for (var s = 0; s < steps; s++) {
      var nx = P.x + dx / steps, f = canStand(nx, P.z, P.foot); if (f != null) { P.x = nx; P.foot = f; }
      var nz = P.z + dz / steps; f = canStand(P.x, nz, P.foot); if (f != null) { P.z = nz; P.foot = f; }
    }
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
    tapT = { x: hit.x, z: hit.z, g: hit.g, t: 0, moved: 0 };
    if (!tapRing && scene) {
      tapRing = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.8, 32), new THREE.MeshBasicMaterial({ color: 0xe3c27a, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide }));
      tapRing.rotation.x = -Math.PI / 2; tapRing.renderOrder = 5; scene.add(tapRing);
    }
    if (onDirty) onDirty();
  }
  A.tapWalk = tapWalk;
  function findWay(tx, tz) {
    var S = 0.3, i0 = Math.round(P.x / S), j0 = Math.round(P.z / S), it = Math.round(tx / S), jt = Math.round(tz / S), key = function (i, j, f) { return i + ',' + j + ',' + Math.round(f * 4); };
    var seen = {}, par = [], q = [[i0, j0, P.foot, -1]], n = 0, goal = -1, D = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    seen[key(i0, j0, P.foot)] = 1;
    for (var h = 0; h < q.length && n < 9000; h++) {
      var c = q[h]; n++;
      if (Math.abs(c[0] - it) <= 2 && Math.abs(c[1] - jt) <= 2) { goal = h; break; }
      for (var d = 0; d < 8; d++) {
        var ni = c[0] + D[d][0], nj = c[1] + D[d][1];
        if (Math.abs(ni - i0) > 140 || Math.abs(nj - j0) > 140) continue;
        var g = canStand(ni * S, nj * S, c[2]); if (g == null) continue;
        if (D[d][0] && D[d][1] && (canStand(c[0] * S + D[d][0] * S, c[1] * S, c[2]) == null || canStand(c[0] * S, c[1] * S + D[d][1] * S, c[2]) == null)) continue;
        var k = key(ni, nj, g); if (seen[k]) continue; seen[k] = 1; q.push([ni, nj, g, h]);
      }
    }
    if (goal < 0) return null;
    var path = [], c2 = q[goal]; while (c2 && c2[3] >= 0) { path.push([c2[0] * S, c2[1] * S]); c2 = q[c2[3]]; }
    path.reverse();
    var out = []; for (var m = 1; m < path.length; m += 2) out.push(path[m]); if (path.length && out[out.length - 1] !== path[path.length - 1]) out.push(path[path.length - 1]);
    return out.length ? out : null;
  }
  A._tapTo = function (x, z) { tapT = { x: x, z: z, g: P.foot, t: 0, moved: 0 }; };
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
    if (tapT) {
      var wp = tapT.way ? tapT.way[tapT.wi] : null;
      var tdx = (wp ? wp[0] : tapT.x) - P.x, tdz = (wp ? wp[1] : tapT.z) - P.z, td = Math.hypot(tdx, tdz);
      if (td < (wp ? 0.4 : 0.9)) { if (wp && ++tapT.wi < tapT.way.length) {   } else tapT = null; }
      else {
        var want = Math.atan2(-tdx, -tdz), dyaw = want - P.yaw; dyaw -= Math.round(dyaw / (2 * Math.PI)) * 2 * Math.PI;
        P.yaw += dyaw * Math.min(1, dt * 5);
        var fast = run || (td > 30 && SPD.kind === '外');
        var sp = (fast ? SPD.cur[1] * 26 / 30 : SPD.cur[0] * 11 / 12) * dt * Math.max(0.25, Math.cos(Math.min(1.5, Math.abs(dyaw)))), k = Math.min(1, sp / td);
        var px = P.x, pz = P.z; moveBy(tdx * k, tdz * k); tapT.moved += Math.hypot(P.x - px, P.z - pz); tapT.t += dt;
        if (tapT.t > 0.7) {
          if (tapT.moved < 0.15) { var pw = tapT.way ? null : findWay(tapT.x, tapT.z); if (pw) { tapT.way = pw; tapT.wi = 0; tapT.t = 0; tapT.moved = 0; } else tapT = null; }
          else { tapT.t = 0; tapT.moved = 0; }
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
