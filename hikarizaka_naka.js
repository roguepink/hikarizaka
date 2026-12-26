(function () {
  'use strict';
  var HZ = window.HZ;
  var NK = HZ.naka = HZ.naka || {}; NK.list = []; NK.ima = null;
  var MUKI = { '東': [1, 0], '西': [-1, 0], '南': [0, 1], '北': [0, -1] };
  function genten(N) {
    var O = N['原点'], row = N._tatemono, y = O.y;
    if (typeof y === 'string') { var m = /地面\s*\+\s*([\d.]+)/.exec(y); y = (row && row['地面'] != null ? row['地面'] : HZ.chikei.H(O.x, O.z)) + (m ? +m[1] : 0); }
    var U = MUKI[O['u の向き']] || [1, 0], V = MUKI[O['v の向き']] || [0, 1];
    return { x: O.x, z: O.z, y: y, U: U, V: V };
  }
  function toW(G, u, v) { return [G.x + G.U[0] * u + G.V[0] * v, G.z + G.U[1] * u + G.V[1] * v]; }
  NK.init = function (S, hq) {
    NK.list = []; NK.Q = (hq && hq['中']) || { '作る': 40, '捨てる': 60 };
    Object.keys(S.naka || {}).forEach(function (id) {
      var N = S.naka[id];
      if (N['作り'] === 'oheya3d') { console.warn('中: おへや3D 版はまだ読めない(口だけ)', id); }
      var G = genten(N), ceil = N['天井'] || 2.4;
      var rooms = (N['部屋'] || []).map(function (r) {
        return { id: r.id, name: r['名前'], poly: r['多角形'], wpoly: r['多角形'].map(function (p) { return toW(G, p[0], p[1]); }), y: G.y + (r['床'] || 0), ceil: r['天井'] || ceil, kind: r['速さ'] || '部屋', no: !!r['入れない'], nashi: !!r['あたりなし'], sotoKeep: !!r['外を省かない'] };
      });
      var item = { id: id, N: N, G: G, rooms: rooms, row: N._tatemono, segs: kabeSegs(N), group: null, cx: 0, cz: 0, mieru: true };
      item.ana = iriguchi(item);
      var cx = 0, cz = 0, n = 0; rooms.forEach(function (r) { r.wpoly.forEach(function (p) { cx += p[0]; cz += p[1]; n++; }); });
      item.cx = n ? cx / n : G.x; item.cz = n ? cz / n : G.z;
      if (N['距離の中心'] === '原点') { item.cx = G.x; item.cz = G.z; }
      NK.list.push(item);
    });
  };
  function kabeSegs(N) {
    var lines = {}, out = [];
    function key(a, b) { return a[0] === b[0] ? 'u' + a[0].toFixed(3) : a[1] === b[1] ? 'v' + a[1].toFixed(3) : null; }
    (N['部屋'] || []).forEach(function (r) {
      if (r['あたりなし']) return;
      var P = r['多角形'];
      for (var i = 0; i < P.length; i++) {
        var a = P[i], b = P[(i + 1) % P.length], k = key(a, b);
        if (!k) { out.push({ a: a, b: b, gaps: [] }); continue; }
        var L = lines[k] || (lines[k] = { axis: k[0], c: +k.slice(1), iv: [] });
        var s0 = k[0] === 'u' ? a[1] : a[0], s1 = k[0] === 'u' ? b[1] : b[0];
        L.iv.push([Math.min(s0, s1), Math.max(s0, s1)]);
      }
    });
    Object.keys(lines).forEach(function (k) {
      var L = lines[k]; L.iv.sort(function (p, q) { return p[0] - q[0]; });
      var m = [];
      L.iv.forEach(function (iv) { if (m.length && iv[0] <= m[m.length - 1][1] + 1e-6) m[m.length - 1][1] = Math.max(m[m.length - 1][1], iv[1]); else m.push(iv.slice()); });
      m.forEach(function (iv) {
        var a = L.axis === 'u' ? [L.c, iv[0]] : [iv[0], L.c], b = L.axis === 'u' ? [L.c, iv[1]] : [iv[1], L.c];
        out.push({ a: a, b: b, gaps: [] });
      });
    });
    function onSeg(S, p, q) {
      var dx = S.b[0] - S.a[0], dz = S.b[1] - S.a[1], L2 = dx * dx + dz * dz; if (L2 < 1e-9) return null;
      function t(pt) { return ((pt[0] - S.a[0]) * dx + (pt[1] - S.a[1]) * dz) / L2; }
      function d(pt) { var tt = t(pt); return Math.hypot(S.a[0] + dx * tt - pt[0], S.a[1] + dz * tt - pt[1]); }
      if (d(p) > 0.05 || d(q) > 0.05) return null;
      var t0 = Math.min(t(p), t(q)), t1 = Math.max(t(p), t(q));
      if (t1 < -1e-3 || t0 > 1 + 1e-3) return null;
      return [Math.max(0, t0), Math.min(1, t1)];
    }
    out.forEach(function (S) {
      (N['戸'] || []).forEach(function (D) { var g = onSeg(S, D['壁'][0], D['壁'][1]); if (g) S.gaps.push({ t: g, to: !D['閉'], shita: D['下'] || 0, ue: D['高さ'] || 2.0, d: D }); });
      (N['窓'] || []).forEach(function (W) { var g = onSeg(S, W['壁'][0], W['壁'][1]); if (g) S.gaps.push({ t: g, to: false, mado: true, shita: W['下'] || 0.9, ue: W['上'] || 2.0, d: W }); });
      S.gaps.sort(function (p, q) { return p.t[0] - q.t[0]; });
    });
    return out;
  }
  function iriguchi(it) {
    var N = it.N, G = it.G, P = [];
    (N['部屋'] || []).forEach(function (r) { (r['多角形'] || []).forEach(function (p) { P.push(p); }); });
    if (!P.length) return [];
    var b = bbox(P), out = [], ceil = N['天井'] || 2.4;
    it.segs.forEach(function (S) {
      var soto = (Math.abs(S.a[0] - S.b[0]) < 1e-3 && (Math.abs(S.a[0] - b[0]) < 0.06 || Math.abs(S.a[0] - b[1]) < 0.06)) ||
                 (Math.abs(S.a[1] - S.b[1]) < 1e-3 && (Math.abs(S.a[1] - b[2]) < 0.06 || Math.abs(S.a[1] - b[3]) < 0.06));
      if (!soto) return;
      S.gaps.forEach(function (g) {
        if (!g.to && !g.mado) return;
        var u0 = S.a[0] + (S.b[0] - S.a[0]) * g.t[0], v0 = S.a[1] + (S.b[1] - S.a[1]) * g.t[0];
        var u1 = S.a[0] + (S.b[0] - S.a[0]) * g.t[1], v1 = S.a[1] + (S.b[1] - S.a[1]) * g.t[1];
        var A = toW(G, u0, v0), B = toW(G, u1, v1), y0 = G.y + (g.shita || 0), y1 = G.y + Math.min(ceil, g.ue || 2.0);
        var box = new THREE.Box3(new THREE.Vector3(Math.min(A[0], B[0]) - 0.15, y0, Math.min(A[1], B[1]) - 0.15), new THREE.Vector3(Math.max(A[0], B[0]) + 0.15, y1, Math.max(A[1], B[1]) + 0.15));
        out.push({ box: box, c: box.getCenter(new THREE.Vector3()), to: !!g.to });
      });
    });
    return out;
  }
  var _fr = new THREE.Frustum(), _pm = new THREE.Matrix4();
  function anaMieru(it, cam, maxD) {
    for (var i = 0; i < it.ana.length; i++) {
      var A = it.ana[i];
      if (A.c.distanceTo(cam.position) > maxD) continue;
      if (A.box.containsPoint(cam.position) || _fr.intersectsBox(A.box)) return true;
    }
    return false;
  }
  NK.atari = function (AT) {
    NK.list.forEach(function (it) {
      var G = it.G, th = it.N['壁の厚さ'] || 0.15, y = G.y, top = y + (it.N['天井'] || 2.4) + 0.3;
      it.segs.forEach(function (S) {
        var A = toW(G, S.a[0], S.a[1]), B = toW(G, S.b[0], S.b[1]), cuts = [0];
        S.gaps.forEach(function (g) { if (g.to) { cuts.push(g.t[0]); cuts.push(g.t[1]); } });
        cuts.push(1);
        for (var i = 0; i + 1 < cuts.length; i += 2) {
          var t0 = cuts[i], t1 = cuts[i + 1]; if (t1 - t0 < 1e-3) continue;
          var x0 = A[0] + (B[0] - A[0]) * t0, z0 = A[1] + (B[1] - A[1]) * t0, x1 = A[0] + (B[0] - A[0]) * t1, z1 = A[1] + (B[1] - A[1]) * t1;
          var L = Math.hypot(x1 - x0, z1 - z0); if (L < 0.02) continue;
          AT.kabe((x0 + x1) / 2, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), L, th, y - 0.2, top);
        }
      });
      (it.N['家具'] || []).forEach(function (F) {
        if (F.u == null || F.v == null) return;
        var P = toW(G, F.u, F.v), a = (F['向き'] || 0) * Math.PI / 180, U = G.U, ang = Math.atan2(-U[1], U[0]) + a;
        var fy = y + (F['床'] || 0);
        AT.kabe(P[0], P[1], ang, F['幅'] || 0.8, F['奥行き'] || 0.6, fy - 0.05, fy + (F['高さ'] || 0.8));
      });
      it.rooms.forEach(function (r) {
        if (r.nashi) return;
        if (r.no) {
          var bb = bbox(r.wpoly); AT.kabe((bb[0] + bb[1]) / 2, (bb[2] + bb[3]) / 2, 0, bb[1] - bb[0], bb[3] - bb[2], y - 0.2, top); return;
        }
        var b2 = bbox(r.wpoly); AT.yuka((b2[0] + b2[1]) / 2, (b2[2] + b2[3]) / 2, 0, b2[1] - b2[0], b2[3] - b2[2], r.y, 0.3);
      });
    });
  };
  function bbox(P) { var b = [1e9, -1e9, 1e9, -1e9]; P.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); }); return b; }
  NK.kuiki = function () {
    var out = [];
    NK.list.forEach(function (it) {
      it.rooms.forEach(function (r) { if (!r.no) out.push({ '名前': r.name, '種類': r.kind, '多角形': r.wpoly, '高さ': [r.y - 0.4, r.y + r.ceil] }); });
    });
    return out;
  };
  NK.byTatemono = function (id) { for (var i = 0; i < NK.list.length; i++) if (NK.list[i].row && NK.list[i].row.id === id) return NK.list[i]; return null; };
  NK.toW = toW;
  function tsukuru(it, root, mats) {
    var hn = it.N['作り方の名前'];
    if (hn && NK.heya && NK.heya[hn] && typeof NK.tsukuru === 'function') {
      try { var g0 = NK.tsukuru(hn, root, NK.jikanNow || 'hiru', { machi: true, haikei: false, kawari: it.N['差しかえ'], item: it }); g0.position.set(it.G.x, it.G.y, it.G.z); it.group = g0; it.soto = true; return; }
      catch (e) { console.warn('中: 作り方', hn, e); }
    }
    var G = it.G, K = new HZ.buhin.Katachi(), ctx = new HZ.buhin.Ctx(K, it.row), th = it.N['壁の厚さ'] || 0.15, ch = it.N['天井'] || 2.4;
    var T = HZ.hina;
    it.rooms.forEach(function (r) {
      if (r.no) return;
      var b = bbox(r.wpoly), W = ctx.waku((b[0] + b[1]) / 2, r.y, (b[2] + b[3]) / 2, 0);
      W.box(0, -0.06, 0, b[1] - b[0], 0.06, b[3] - b[2], '#cbb89a', { kind: 0, moyou: '板張り' });
      W.box(0, ch, 0, b[1] - b[0], 0.05, b[3] - b[2], '#f4f2ec', { kind: 4, mat: 'kabe2' });
    });
    it.segs.forEach(function (S) {
      var A = toW(G, S.a[0], S.a[1]), B = toW(G, S.b[0], S.b[1]), L = Math.hypot(B[0] - A[0], B[1] - A[1]); if (L < 0.02) return;
      var rot = Math.atan2(-(B[1] - A[1]), B[0] - A[0]), W = ctx.waku(A[0], G.y, A[1], rot);
      var cuts = [];
      S.gaps.forEach(function (g) { cuts.push(g); });
      var t = 0;
      function wall(t0, t1, y0, y1) { if (t1 - t0 < 1e-3 || y1 - y0 < 0.01) return; W.box((t0 + t1) / 2 * L, y0, 0, (t1 - t0) * L, y1 - y0, th, '#efe9de', { kind: 4, mat: 'kabe2' }); }
      cuts.forEach(function (g) {
        wall(t, g.t[0], 0, ch);
        wall(g.t[0], g.t[1], 0, g.shita);
        wall(g.t[0], g.t[1], g.mado ? g.ue : g.ue, ch);
        if (!g.to && !g.mado) wall(g.t[0], g.t[1], g.shita, g.ue);
        t = g.t[1];
      });
      wall(t, 1, 0, ch);
    });
    var ms = K.meshes(mats, false), g = new THREE.Group(); g.name = '中 ' + it.id;
    ms.forEach(function (m) { g.add(m); });
    root.add(g); it.group = g;
  }
  function suteru(it, root) { if (!it.group) return; it.group.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); root.remove(it.group); it.group = null; }
  NK.setJikan = function (t) { NK.jikanNow = t; NK.list.forEach(function (it) { if (it.group && it.soto && typeof NK.jikan === 'function') { try { NK.jikan(it.group, t); } catch (e) { } } }); };
  NK.keep = false;
  NK.soto = true;
  NK.kousin = function (p, root, mats, eiga, cam) {
    var make = eiga ? 1e9 : NK.Q['作る'], drop = eiga ? 1e9 : NK.Q['捨てる'], changed = false, ima = null;
    var nokori = (eiga || NK.sync) ? 1e9 : 1;
    NK.list.forEach(function (it) {
      var d = Math.hypot(it.cx - p.x, it.cz - p.z);
      var mk = eiga ? make : (it.N && it.N['作る距離'] != null ? it.N['作る距離'] : make), dp = eiga ? drop : (it.N && it.N['捨てる距離'] != null ? it.N['捨てる距離'] : drop);
      if (!eiga && NK.Q['建物の距離より広く']) { mk = Math.max(mk, make); dp = Math.max(dp, drop); }
      if (!it.group && d < mk) { if (nokori > 0) { nokori--; tsukuru(it, root, mats); changed = true; } else NK.machi = true; }
      else if (it.group && d > dp) { suteru(it, root); changed = true; }
      it.rooms.forEach(function (r) { if (!r.no && p.y > r.y && p.y < r.y + r.ceil + 0.2 && inPoly(r.wpoly, p.x, p.z)) ima = { naka: it, heya: r }; });
    });
    NK.ima = ima;
    if (cam) {
      cam.updateMatrixWorld(); _pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); _fr.setFromProjectionMatrix(_pm);
      var near = eiga ? 1e9 : NK.Q['作る'];
      NK.list.forEach(function (it) {
        if (!it.group) return;
        var nd = (!eiga && it.N && it.N['作る距離'] != null) ? it.N['作る距離'] : near; if (!eiga && NK.Q['建物の距離より広く']) nd = Math.max(nd, near);
        var v = (ima && ima.naka === it) || !it.ana.length || anaMieru(it, cam, nd);
        if (v !== it.mieru || it.group.visible !== v) { it.mieru = v; it.group.visible = v; changed = true; }
      });
      NK.list.forEach(function (it) {
        var sp = it.group && it.soto && it.group.userData.naka && it.group.userData.naka.spec;
        if (sp && typeof sp.mieru === 'function') { try { sp.mieru(it.group, cam.position, eiga && !NK.forceCull); } catch (e) { } }
      });
      var keep = ima && (ima.heya.sotoKeep || (ima.naka.N && ima.naka.N['外を省かない']));
      NK.keep = !!keep;
      var soto = ima ? (keep || !ima.naka.ana.length || anaMieru(ima.naka, cam, 1e9)) : true;
      if (soto !== NK.soto) { NK.soto = soto; changed = true; }
    } else NK.soto = true;
    return changed;
  };
  NK.sotoMieru = function () { return NK.soto; };
  function inPoly(P, x, z) { var c = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
})();
