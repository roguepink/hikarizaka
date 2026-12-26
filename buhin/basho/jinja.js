(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  var AKA = '#d04a2e';
  var SAIF = function () { var h = HZ.hinshitsu; return (h && h.dan && h.dan['細部']) | 0; };
  function saiOK(lv) { return lv === 'A' && SAIF() >= 1; }
  (function () {
    var S = HZ.S, B = S && S.basho && S.basho.jinja, M = S && S.moji && S.moji['字'];
    if (!B || !M || !B['字']) return;
    Object.keys(B['字']).forEach(function (k) { var d = B['字'][k]; if (k.charAt(0) !== '_' && !d['板'] && !M[k] && !(d['細部'] && SAIF() < d['細部'])) M[k] = d; });
  })();
  var JM = HZ.jinjaIta = { pages: [], rect: {}, E: {} }, JM_W0 = 2048, JM_HMAX0 = 2048;
  JM.E.suzuo = { w: 64, h: 512, kaku: function (g, w, h, ox, oy) {
    var per = 64, img = g.createImageData(w, h), D = img.data;
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var ph = ((x / w) + (y / per)) % 1, r = ph < 0.5, i = (y * w + x) * 4, edge = Math.min(Math.abs(ph - 0.5), ph, 1 - ph) < 0.04 ? 0.82 : 1;
      var c = r ? [200, 60, 50] : [244, 238, 226], sh = 0.86 + 0.14 * Math.sin(((y / per) % 1) * Math.PI * 2 + x / w * 6.283);
      D[i] = c[0] * edge * sh; D[i + 1] = c[1] * edge * sh; D[i + 2] = c[2] * edge * sh; D[i + 3] = 255;
    }
    g.putImageData(img, ox, oy);
  } };
  function jmItems(S, sp) {
    var B = (S.basho && S.basho.jinja && S.basho.jinja['字']) || {}, k = S.kisetsu, out = [], z = sp ? 0.36 : 1;
    Object.keys(B).forEach(function (id) {
      var d = B[id]; if (id.charAt(0) === '_' || d['板'] !== '神社') return;
      if (d['季節'] && d['季節'] !== k) return;
      if (sp && !d['スマホ']) return;
      var txt = String(d['字'] || ''); if (!txt) return;
      var tate = !!d['縦'], w = tate ? 128 : Math.min(1024, 96 + txt.length * 96), h = tate ? Math.min(900, 120 + txt.length * 110) : 128;
      out.push({ id: id, d: d, txt: txt, tate: tate, w: Math.round(w * z), h: Math.round(h * z) });
    });
    if (sp) return out;
    Object.keys(JM.E).forEach(function (id) { var e = JM.E[id]; if (e.kisetsu && e.kisetsu !== k) return; out.push({ id: '_e_' + id, e: e, w: e.w, h: e.h }); });
    return out;
  }
  function jmMake() {
    if (JM.pages.length || !HZ.S) return;
    var SP = SAIF() < 1; if (SP && HZ.S.kisetsu !== '正月') return;
    var JM_W = SP ? 1024 : JM_W0, JM_HMAX = SP ? 256 : JM_HMAX0;
    var S = HZ.S, F = (S.moji && S.moji['書体']) || {}, items = jmItems(S, SP), PAD = SP ? 2 : 4;
    if (!items.length) return;
    items.sort(function (a, b) { return b.h - a.h || b.w - a.w; });
    var pages = [];
    function newPage() { var P = { hm: new Int32Array(JM_W / 16), its: [], used: 0 }; pages.push(P); return P; }
    function place(P, it) {
      var cw = Math.ceil((it.w + PAD) / 16), best = -1, by = 1e9;
      for (var x = 0; x + cw <= P.hm.length; x++) { var m = 0; for (var j = x; j < x + cw; j++) if (P.hm[j] > m) m = P.hm[j]; if (m < by) { by = m; best = x; } }
      if (best < 0 || by + it.h + PAD > JM_HMAX) return false;
      for (j = best; j < best + cw; j++) P.hm[j] = by + it.h + PAD;
      it.x = best * 16; it.y = by; P.its.push(it); P.used = Math.max(P.used, by + it.h + PAD); return true;
    }
    items.forEach(function (it) { for (var i = 0; i < pages.length; i++) if (place(pages[i], it)) return; place(newPage(), it); });
    pages.forEach(function (P, pi) {
      var H = SP ? Math.max(64, Math.ceil(P.used / 64) * 64) : Math.max(256, Math.ceil(P.used / 128) * 128);
      var cv = document.createElement('canvas'); cv.width = JM_W; cv.height = H; var g = cv.getContext('2d');
      P.its.forEach(function (it) {
        if (it.e) { g.save(); g.translate(it.x, it.y); it.e.kaku(g, it.w, it.h, it.x, it.y); g.restore(); }
        else {
          var c = it.d['色'] || ['#ffffff', '#222222'], fo = F[it.d['書体']] || F['ゴシック'], nashi = it.d['地'] === 'なし' || !!it.d['彫り'];
          if (it.d['彫り']) HZ.kanbanDraw(g, it.x, it.y + 3, it.w, it.h, it.txt, { bg: 'rgba(0,0,0,0)', fg: it.d['彫りのふち'] || '#d9d3c6', sen: false, tate: it.tate, font: fo });
          HZ.kanbanDraw(g, it.x, it.y, it.w, it.h, it.txt, { bg: nashi ? 'rgba(0,0,0,0)' : c[0], fg: c[1], sen: false, tate: it.tate, font: fo });
        }
        JM.rect[it.id] = { p: pi, r: [it.x / JM_W, 1 - (it.y + it.h) / H, it.w / JM_W, it.h / H, it.w / it.h] };
      });
      var t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      if (SP) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.anisotropy = 1; }
      JM.pages.push({ tex: t, W: JM_W, H: H });
    });
  }
  function jmMats() {
    var M = BU.mats; if (!M || !JM.pages.length) return;
    JM.pages.forEach(function (pg, i) {
      var k = 'jmoji' + i; if (M[k]) return;
      M[k] = HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true, map: pg.tex, alphaTest: 0.3 }));
    });
  }
  (function () {
    var orig = BU.makeMoji; if (!orig || orig._jinjaIta) return;
    var f = function (S) { var t = orig.apply(this, arguments); jmMake(); jmMats(); return t; };
    f._jinjaIta = true; BU.makeMoji = f;
  })();
  function jmAru(id) { return !!JM.rect[id.replace('moji:', '')]; }
  function jmGeo(ctx, name, geom, m, o) {
    var R = JM.rect['_e_' + name]; if (!R) return false;
    jmMats();
    ctx.K.add(geom, m, HZ.col('#ffffff'), Object.assign({ mat: 'jmoji' + R.p, kind: 8, uvRect: R.r, kumi: 0 }, o || {}));
    return true;
  }
  function mojiAru(id) { var MJ = BU.moji; return !!(MJ && MJ.rect && MJ.rect[id.replace('moji:', '')]); }
  function mojiDef(id) { var B = HZ.S && HZ.S.basho && HZ.S.basho.jinja && HZ.S.basho.jinja['字']; return (B && B[id.replace('moji:', '')]) || null; }
  var IRO = {
    hashira: '#8f7458', ki: '#b09676', ki2: '#9c8264', kiKurai: '#5e4c3e', nokiUra: '#6f5c4c', yuka: '#a48a6c',
    ishi: '#b9b3a6', ishi2: '#c6c0b2', ishiKurai: '#9d978a', dou: '#5b9583', dou2: '#4b7f70', mune: '#3f5f56',
    shikkui: '#eee8db', nawa: '#e6cd80', shide: '#fbf7ec', kin: '#c9a54e', kawara: '#5b5e62'
  };
  function deru(row) {
    var k = HZ.S && HZ.S.kisetsu;
    if (row['細部'] && SAIF() < row['細部']) return false;
    if (row['細部まで'] != null && SAIF() > row['細部まで']) return false;
    if (row['かくす季節'] && k && row['かくす季節'].indexOf(k) >= 0) return false;
    return !row['季節'] || k === row['季節'];
  }
  function natsu() { return !!(HZ.S && HZ.S.kisetsu === '夏'); }
  function sho() { return !!(HZ.S && HZ.S.kisetsu === '正月'); }
  function touroku(name, def) {
    ['A', 'B', 'C'].forEach(function (lv) { var f = def[lv]; if (f) def[lv] = function (ctx, row) { if (deru(row)) f(ctx, row); }; });
    if (def.atari) { var a = def.atari; def.atari = function (row, AT) { if (deru(row)) a(row, AT); }; }
    return BU.touroku(name, def);
  }
  function rnd(row) { return BU.rnd ? BU.rnd(row) : HZ.rand(7); }
  function col(c) { return typeof c === 'string' ? HZ.col(c) : c; }
  var _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _up = new V3(0, 1, 0);
  function obox(ctx, W, cx, cy, cz, sx, sy, sz, rx, ry, rz, cl, o) {
    _q.setFromEuler(_e.set(rx || 0, ry || 0, rz || 0, 'YXZ'));
    var m = new THREE.Matrix4().compose(new V3(cx, cy, cz), _q, new V3(sx, sy, sz)).multiply(_m.makeTranslation(0, -0.5, 0));
    ctx.K.add(T.box, new THREE.Matrix4().multiplyMatrices(W.F, m), col(cl), o || { kind: 8 });
  }
  function tsutsu(ctx, a, b, r, cl, o, g) {
    var d = new V3().subVectors(b, a), L = d.length(); if (L < 1e-4) return;
    _q.setFromUnitVectors(_up, d.multiplyScalar(1 / L));
    ctx.K.add(g || T.cyl8, new THREE.Matrix4().compose(a, _q, new V3(r * 2, L, r * 2)), col(cl), o || { kind: 8 });
  }
  function Geo() { this.p = []; }
  Geo.prototype.tri = function (a, b, c) { this.p.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); };
  Geo.prototype.quad = function (a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); };
  Geo.prototype.grid = function (f, nu, nv) {
    for (var i = 0; i < nu; i++) for (var j = 0; j < nv; j++) {
      var u0 = i / nu, u1 = (i + 1) / nu, v0 = j / nv, v1 = (j + 1) / nv;
      this.quad(f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1));
    }
  };
  Geo.prototype.done = function (smooth) {
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.computeVertexNormals();
    if (smooth) {
      var P = this.p, N = g.attributes.normal.array, n = P.length / 3, map = {}, out = new Float32Array(N.length), i, j, k;
      for (i = 0; i < n; i++) { k = Math.round(P[i * 3] * 200) + ',' + Math.round(P[i * 3 + 1] * 200) + ',' + Math.round(P[i * 3 + 2] * 200); (map[k] || (map[k] = [])).push(i); }
      for (k in map) {
        var L = map[k];
        for (i = 0; i < L.length; i++) {
          var a = L[i], sx = 0, sy = 0, sz = 0;
          for (j = 0; j < L.length; j++) { var b = L[j], d = N[a * 3] * N[b * 3] + N[a * 3 + 1] * N[b * 3 + 1] + N[a * 3 + 2] * N[b * 3 + 2]; if (d > 0.75) { sx += N[b * 3]; sy += N[b * 3 + 1]; sz += N[b * 3 + 2]; } }
          var l = Math.sqrt(sx * sx + sy * sy + sz * sz) || 1; out[a * 3] = sx / l; out[a * 3 + 1] = sy / l; out[a * 3 + 2] = sz / l;
        }
      }
      g.setAttribute('normal', new THREE.BufferAttribute(out, 3));
    }
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(this.p.length / 3 * 2), 2)); return g;
  };
  var CACHE = {};
  function kashi(key, f) { return CACHE[key] || (CACHE[key] = f()); }
  function soriBari(U, h, d, s, kuri) {
    return kashi(['sb', U, h, d, s, kuri].join(','), function () {
      var G = new Geo(), N = 16;
      function y0(u) { return s * Math.pow(Math.abs(u), 2.2); }
      function P(u, top, front) {
        var x = u * U, yb = y0(u), yt = yb + h * (1 + 0.25 * Math.pow(Math.abs(u), 3));
        if (kuri && Math.abs(u) > 0.94) yb += (Math.abs(u) - 0.94) / 0.06 * h * 0.45;
        return [x, top ? yt : yb, front ? d / 2 : -d / 2];
      }
      for (var i = 0; i < N; i++) {
        var a = -1 + 2 * i / N, b = -1 + 2 * (i + 1) / N;
        G.quad(P(a, 0, 1), P(b, 0, 1), P(b, 1, 1), P(a, 1, 1));
        G.quad(P(b, 0, 0), P(a, 0, 0), P(a, 1, 0), P(b, 1, 0));
        G.quad(P(a, 1, 1), P(b, 1, 1), P(b, 1, 0), P(a, 1, 0));
        G.quad(P(a, 0, 0), P(b, 0, 0), P(b, 0, 1), P(a, 0, 1));
      }
      G.quad(P(-1, 0, 0), P(-1, 0, 1), P(-1, 1, 1), P(-1, 1, 0));
      G.quad(P(1, 0, 1), P(1, 0, 0), P(1, 1, 0), P(1, 1, 1));
      return G.done();
    });
  }
  function soriYane(kind, L, D, h, o) {
    o = o || {};
    var key = ['sy', kind, L, D, h, o.Df, o.Db, o.sori, o.atsu, o.yb].join(',');
    return kashi(key, function () {
      var Y = new Geo(), U = new Geo(), M = new Geo(), H = new Geo();
      var th = o.atsu || 0.22, sori = o.sori != null ? o.sori : 0.25, NU = 10, NT = 5;
      function prof(t) { return 0.55 * t + 0.45 * t * t; }
      if (kind === 'irimoya') {
        var Di = D * 0.42, Li = L - (D - Di), h1 = h * 0.5;
        var lift = function (u) { return sori * Math.pow(Math.abs(u), 3); };
        var low = function (side, u, t, dn) {
          var ly = h1 * prof(t) + lift(u) * (1 - t) * (1 - t) - (dn ? th : 0), x, z;
          var ox = L / 2, oz = D / 2, ix = Li / 2, iz = Di / 2;
          if (side < 2) { x = u * (ox + (ix - ox) * t); z = (oz + (iz - oz) * t) * (side === 0 ? 1 : -1); if (side === 1) x = -x; }
          else { z = u * (oz + (iz - oz) * t); x = (ox + (ix - ox) * t) * (side === 2 ? 1 : -1); if (side === 2) z = -z; }
          return [x, ly, z];
        };
        [0, 1, 2, 3].forEach(function (s) {
          Y.grid(function (a, b) { return low(s, -1 + 2 * a, b, false); }, NU, NT);
          U.grid(function (a, b) { return low(s, 1 - 2 * a, b, true); }, NU, NT);
          for (var i = 0; i < NU; i++) {
            var a0 = -1 + 2 * i / NU, a1 = -1 + 2 * (i + 1) / NU;
            U.quad(low(s, a0, 0, true), low(s, a1, 0, true), low(s, a1, 0, false), low(s, a0, 0, false));
          }
        });
        var Lg = Li + 0.3, ri = function (side, x, t) { var z = (Di / 2) * (1 - t) * side; return [x, h1 + (h - h1) * prof(t), z]; };
        [1, -1].forEach(function (sd) {
          Y.grid(function (a, b) { var x = (-Lg / 2 + Lg * a) * sd; return ri(sd, x, b); }, 6, NT);
        });
        [1, -1].forEach(function (sx) {
          var X = sx * (Li / 2 - 0.05), X2 = sx * (Lg / 2 + 0.02);
          for (var k = 0; k < NT; k++) {
            var t0 = k / NT, t1 = (k + 1) / NT;
            [1, -1].forEach(function (sd) {
              var p0 = ri(sd, X, t0), p1 = ri(sd, X, t1), c = [X, h1 - 0.05, 0];
              Y.tri(c, p0, p1);
              var q0 = ri(sd, X2, t0), q1 = ri(sd, X2, t1);
              H.quad([q0[0], q0[1] - 0.32, q0[2]], [q1[0], q1[1] - 0.32, q1[2]], [q1[0], q1[1] + 0.06, q1[2]], [q0[0], q0[1] + 0.06, q0[2]]);
            });
          }
        });
        var mh = 0.34, mw = 0.36, mx = Lg / 2 + 0.25;
        boxTo(M, -mx, h - 0.06, -mw / 2, mx, h + mh, mw / 2);
        boxTo(M, -mx - 0.12, h - 0.06, -0.3, -mx + 0.18, h + mh + 0.28, 0.3);
        boxTo(M, mx - 0.18, h - 0.06, -0.3, mx + 0.12, h + mh + 0.28, 0.3);
      } else {
        var Df = o.Df || D / 2, Db = o.Db || D / 2, yb = o.yb != null ? o.yb : (kind === 'nagare' ? h * (1 - Db / Df * 0.95) : 0);
        var sl = function (front, u, t, dn) {
          var z0 = front ? Df : -Db, y0 = front ? 0 : yb;
          var y = y0 + (h - y0) * prof(t) + sori * Math.pow(Math.abs(u), 4) * (1 - t) * (1 - t) - (dn ? th : 0);
          return [u * L / 2, y, z0 * (1 - t)];
        };
        [true, false].forEach(function (f) {
          var s = f ? 1 : -1;
          Y.grid(function (a, b) { return sl(f, s * (-1 + 2 * a), b, false); }, NU, NT);
          U.grid(function (a, b) { return sl(f, -s * (-1 + 2 * a), b, true); }, NU, NT);
          for (var i = 0; i < NU; i++) {
            var a0 = s * (-1 + 2 * i / NU), a1 = s * (-1 + 2 * (i + 1) / NU);
            U.quad(sl(f, a0, 0, true), sl(f, a1, 0, true), sl(f, a1, 0, false), sl(f, a0, 0, false));
          }
          [1, -1].forEach(function (sx) {
            for (var k = 0; k < NT; k++) {
              var t0 = k / NT, t1 = (k + 1) / NT, p0 = sl(f, sx, t0, false), p1 = sl(f, sx, t1, false);
              H.quad([p0[0], p0[1] - 0.3, p0[2]], [p1[0], p1[1] - 0.3, p1[2]], [p1[0], p1[1] + 0.05, p1[2]], [p0[0], p0[1] + 0.05, p0[2]]);
            }
          });
        });
        boxTo(M, -L / 2 - 0.15, h - 0.05, -0.17, L / 2 + 0.15, h + 0.26, 0.17);
        if (o.chigi) {
          [-1, 1].forEach(function (sx) { boxTo(M, sx * L / 2 - 0.04, h, -0.03, sx * L / 2 + 0.04, h + 0.45, 0.03); });
        }
      }
      return { yane: Y.done(true), ura: U.done(true), mune: M.done(), hafu: H.done() };
    });
  }
  function boxTo(G, x0, y0, z0, x1, y1, z1) {
    var a = [x0, y0, z1], b = [x1, y0, z1], c = [x1, y1, z1], d = [x0, y1, z1], e = [x0, y0, z0], f = [x1, y0, z0], g = [x1, y1, z0], h = [x0, y1, z0];
    G.quad(a, b, c, d); G.quad(f, e, h, g); G.quad(d, c, g, h); G.quad(e, f, b, a); G.quad(b, f, g, c); G.quad(e, a, d, h);
  }
  function okuYane(W, R, lx, ly, lz, cl, o) {
    o = o || {};
    var m = W.mat(lx, ly, lz, 1, 1, 1, o.rot);
    W.K.add(R.yane, m, col(cl), { kind: 5, mat: 'kabe2', moyou: o.moyou || '板張り' });
    W.K.add(R.ura, m, col(o.ura || IRO.nokiUra), { kind: 5, mat: 'kabe2' });
    W.K.add(R.mune, m, col(o.mune || IRO.mune), { kind: 5 });
    W.K.add(R.hafu, m, col(o.hafu || IRO.ki2), { kind: 5, mat: 'kabe2' });
  }
  function shimenawa(ctx, a, b, sag, r0, r1, nShide, cl, sai) {
    var n = 10, prev = null;
    if (sho()) { cl = '#d4c77e'; nShide += 2; }
    function at(t) { var p = new V3().lerpVectors(a, b, t); p.y -= sag * 4 * t * (1 - t); return p; }
    function rr(t) { return r0 + (r1 - r0) * Math.sin(Math.PI * Math.min(1, Math.max(0, t))); }
    for (var k = 0; k <= n; k++) {
      var t = k / n, p = at(t);
      if (prev) { var r = r0 + (r1 - r0) * Math.sin(Math.PI * (t - 0.5 / n)); tsutsu(ctx, prev, p, r, cl || IRO.nawa, { kind: 8 }); }
      prev = p;
    }
    if (sai) {
      var dir = new V3().subVectors(b, a).normalize(), side = new V3().crossVectors(dir, _up).normalize(), NS = 36, TW = 7, pv = null;
      for (var q = 0; q <= NS; q++) {
        var tq = q / NS, c0 = at(tq), ang = tq * TW * Math.PI * 2, o = rr(tq) * 0.72;
        var pq = c0.clone().addScaledVector(_up, Math.cos(ang) * o).addScaledVector(side, Math.sin(ang) * o);
        if (pv) tsutsu(ctx, pv, pq, rr(tq) * 0.42, sho() ? '#bdb36a' : '#c7a95c', { kind: 8 });
        pv = pq;
      }
      [0.3, 0.5, 0.7].forEach(function (tt) {
        var c1 = at(tt), top = c1.clone().addScaledVector(_up, -rr(tt) * 0.6);
        tsutsu(ctx, top, top.clone().addScaledVector(_up, -rr(tt) * 3.2), rr(tt) * 1.1, '#dcc27a', { kind: 8 }, T.cone8);
        tsutsu(ctx, top, top.clone().addScaledVector(_up, -rr(tt) * 1.2), rr(tt) * 0.7, '#cfb469', { kind: 8 });
      });
      nShide += 2;
    }
    for (var j = 1; j <= nShide; j++) {
      var tt = j / (nShide + 1), q = new V3().lerpVectors(a, b, tt); q.y -= sag * 4 * tt * (1 - tt) + r1 * 0.6;
      shide(ctx, q, Math.atan2(-(b.z - a.z), b.x - a.x), r1 * 2.6);
    }
  }
  var SHIDE = (function () {
    var G = new Geo(), wd = 0.2, pts = [[0, 0], [0.22, -0.22], [-0.05, -0.47], [0.2, -0.72], [-0.03, -1.0]];
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], za = (i % 2) * 0.03, zb = ((i + 1) % 2) * 0.03;
      G.quad([a[0] - wd / 2, a[1], za], [a[0] + wd / 2, a[1], za], [b[0] + wd / 2, b[1], zb], [b[0] - wd / 2, b[1], zb]);
    }
    return G.done();
  })();
  function shide(ctx, p, rot, s) {
    var m = new THREE.Matrix4().compose(new V3(p.x, p.y, p.z), new THREE.Quaternion().setFromAxisAngle(_up, rot), new V3(s * 0.7, s * 0.95, s * 0.7));
    ctx.K.add(SHIDE, m, col(IRO.shide), { kind: 8, mat: 'kabe2' });
  }
  var _rxU = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
  function hira(W, lx, ly, lz, w, d, r, cl, o) {
    var m = W.mat(lx, ly, lz, 1, 1, 1, r).multiply(_rxU).multiply(new THREE.Matrix4().makeScale(w, d, 1));
    W.K.add(T.plane, m, col(cl), o || { kind: 8 });
  }
  var BLOB = [0, 1, 2, 3].map(function (i) {
    var R = HZ.rand(91 + i * 17), G = new Geo(), n = 9, pts = [], k;
    for (k = 0; k < n; k++) { var a = k / n * Math.PI * 2, r = 0.6 + R() * 0.4; pts.push([Math.cos(a) * r, 0, Math.sin(a) * r]); }
    for (k = 0; k < n; k++) G.tri([0, 0, 0], pts[(k + 1) % n], pts[k]);
    return G.done();
  });
  function maru(W, lx, ly, lz, sx, sz, r, cl, i, o) { W.K.add(BLOB[(i | 0) & 3], W.mat(lx, ly, lz, sx, 1, sz, r), col(cl), o || { kind: 8 }); }
  var KOKE = ['#6a7f48', '#74874f', '#5f7440', '#7c8a58'];
  function koke(W, lx, ly, lz, hw, hd, n, R) {
    for (var i = 0; i < n; i++) {
      var s = 0.025 + R() * 0.045, cx = R() < 0.5 ? -1 : 1, cz = R() < 0.5 ? -1 : 1, ax, az;
      if (R() < 0.5) { ax = hw * (1 - R() * 0.45); az = hd * (0.9 + R() * 0.1); } else { ax = hw * (0.9 + R() * 0.1); az = hd * (1 - R() * 0.45); }
      ax = Math.max(0, ax - s * 0.6); az = Math.max(0, az - s * 0.6);
      maru(W, lx + cx * ax, ly + 0.002 * (i % 3), lz + cz * az, s * (1 + R() * 0.6), s, R() * 6, KOKE[(R() * 4) | 0], i);
    }
  }
  var OCHIBA = ['#9a6a3a', '#b8843a', '#a86a34', '#c79a4a', '#8a5a30', '#d0a848', '#b07a3a', '#7c8a42'];
  function ochiba(W, lx, ly, lz, R) { hira(W, lx, ly, lz, 0.035 + R() * 0.03, 0.022 + R() * 0.016, R() * 6.28, OCHIBA[(R() * OCHIBA.length) | 0]); }
  var EMA = (function () {
    var G = new Geo(), P = [[-0.5, 0], [0.5, 0], [0.5, 0.5], [0, 0.72], [-0.5, 0.5]], k;
    var f = function (p, z) { return [p[0], p[1], z]; };
    G.tri(f(P[0], 0.5), f(P[1], 0.5), f(P[2], 0.5)); G.tri(f(P[0], 0.5), f(P[2], 0.5), f(P[3], 0.5)); G.tri(f(P[0], 0.5), f(P[3], 0.5), f(P[4], 0.5));
    G.tri(f(P[0], -0.5), f(P[2], -0.5), f(P[1], -0.5)); G.tri(f(P[0], -0.5), f(P[3], -0.5), f(P[2], -0.5)); G.tri(f(P[0], -0.5), f(P[4], -0.5), f(P[3], -0.5));
    for (k = 0; k < 5; k++) { var a = P[k], b = P[(k + 1) % 5]; G.quad(f(a, 0.5), f(a, -0.5), f(b, -0.5), f(b, 0.5)); }
    return G.done();
  })();
  function hori(ctx, id, w, m, ko) {
    var key = id.replace('moji:', ''), J = JM.rect[key], kumi = (ko && ko.kumi) || 0;
    if (J) {
      jmMats();
      ctx.K.add(T.plane, m.clone().multiply(new THREE.Matrix4().makeScale(w, w / J.r[4], 1)), HZ.col('#ffffff'), { mat: 'jmoji' + J.p, kind: 10, uvRect: J.r, kumi: kumi });
      return;
    }
    if (mojiAru(id)) { ctx.moji(id, w, m, { kumi: kumi }); return; }
    var d = mojiDef(id); if (!d) return;
    var n = String(d['字']).replace(/\s/g, '').length, tt = !!d['縦'], h = w / horiTate(id), fg = (d['色'] && d['色'][1]) || '#333';
    for (var i = 0; i < n; i++) {
      var cx = tt ? 0 : -w * 0.42 + w * 0.84 * (i + 0.5) / n, cy = tt ? h * 0.42 - h * 0.84 * (i + 0.5) / n : 0;
      var sx = tt ? w * 0.4 : w * 0.84 / n * 0.7, sy = tt ? h * 0.84 / n * 0.18 : h * 0.12;
      ctx.K.add(T.box, m.clone().multiply(new THREE.Matrix4().compose(new V3(cx, cy, 0.0005), new THREE.Quaternion(), new V3(sx, sy, 0.001))), col(fg), { kind: 8 });
    }
  }
  function horiTate(id) {
    var key = id.replace('moji:', '');
    if (JM.rect[key]) return JM.rect[key].r[4];
    if (mojiAru(id)) return BU.moji.rect[key][4];
    var d = mojiDef(id); if (!d) return 1;
    var n = String(d['字']).length;
    return d['縦'] ? 128 / Math.min(900, 120 + n * 110) : Math.min(1024, 96 + n * 96) / 128;
  }
  function horiH(ctx, id, h, W, lx, ly, lz, rot) { var w = h * horiTate(id); hori(ctx, id, w, W.mat(lx, ly, lz, 1, 1, 1, rot)); return w; }
  function toriiForm(ctx, row, full, lv) {
    var S = full && saiOK(lv), y = row['地面'], h = row['高さ'] || 4.2, w = row['柱の間'] || 3.0, c = row['色'] || AKA, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), d = h * 0.105;
    var korobi = 0.02;
    [-1, 1].forEach(function (s) {
      if (full) W.box(s * w / 2, -0.25, 0, d * 2.0, 0.3, d * 2.0, IRO.ishi, { kind: 4 });
      W.geo(T.cyl16, s * w / 2, -0.05, 0, d * 1.45, 0.42, d * 1.45, '#3b3533', { kind: 4 });
      W.geo(T.cyl16, s * w / 2, 0, 0, d, h, d, c, { kind: 4, rz: -s * korobi });
    });
    var top = h - d * 0.1;
    W.box(0, h * 0.7, 0, w + d * 2.7, d * 0.62, d * 0.55, c, { kind: 4 });
    if (full) [-1, 1].forEach(function (s) { W.box(s * (w / 2 + d * 0.62), h * 0.7 + d * 0.1, 0, d * 0.14, d * 0.42, d * 0.66, '#3b3533', { kind: 4 }); });
    var gb = h * 0.7 + d * 0.62;
    W.box(0, gb, 0, d * 0.62, top - gb, d * 0.5, c, { kind: 4 });
    var U = (w + d * 4.6) / 2, s0 = d * 0.55;
    W.K.add(soriBari(U * 0.93, d * 0.62, d * 0.95, s0 * 0.8, false), W.mat(0, top, 0, 1, 1, 1), col(c), { kind: 4, mat: 'kabe2' });
    W.K.add(soriBari(U, d * 0.78, d * 1.12, s0, true), W.mat(0, top + d * 0.6, 0, 1, 1, 1), col('#33302f'), { kind: 4, mat: 'kabe2' });
    var gaku = row['額'] || (S && row['額_細部']);
    if (gaku) {
      var gh = (top - gb) * 0.86, gw = gh * ctx.mojiTate(gaku);
      W.box(0, gb + (top - gb) * 0.07, d * 0.27, gw + 0.12, gh + 0.12, 0.06, '#2f2b2a', { kind: 4 });
      ctx.moji(gaku, gw, W.mat(0, gb + (top - gb) * 0.5, d * 0.27 + 0.035, 1, 1, 1));
      if (S) {
        var gy0 = gb + (top - gb) * 0.07, gz = d * 0.27 + 0.032, fw = gw + 0.12, fh = gh + 0.12;
        W.box(0, gy0, gz, fw, 0.025, 0.006, IRO.kin, { kind: 8 }); W.box(0, gy0 + fh - 0.025, gz, fw, 0.025, 0.006, IRO.kin, { kind: 8 });
        [-1, 1].forEach(function (s2) { W.box(s2 * (fw / 2 - 0.0125), gy0, gz, 0.025, fh, 0.006, IRO.kin, { kind: 8 }); });
      }
    }
    if (row['しめ縄'] && full) {
      var y1 = h * 0.7 - 0.05;
      shimenawa(ctx, W.pt(-w / 2 + d * 0.5, y1, d * 0.4), W.pt(w / 2 - d * 0.5, y1, d * 0.4), 0.28, 0.035, 0.07, 4, null, S);
    }
    if (S) {
      var R = rnd(row);
      [-1, 1].forEach(function (s2) {
        W.geo(T.cyl16, s2 * (w / 2 + 0.37 * korobi), 0.37, 0, d * 1.02, 0.55, d * 1.02, kurai(c, 0.8), { kind: 8, rz: -s2 * korobi });
        W.geo(T.cyl16, s2 * (w / 2 + 0.92 * korobi), 0.92, 0, d * 1.02, 0.25, d * 1.02, kurai(c, 0.9), { kind: 8, rz: -s2 * korobi });
        koke(W, s2 * w / 2, 0.056, 0, d * 0.95, d * 0.95, 7, R);
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (q) { koke(W, s2 * w / 2 + q[0] * d * 1.25, 0.006, q[1] * d * 1.25, d * 0.45, d * 0.45, 4, R); });
      });
    }
  }
  function kurai(c, k) { return col(c).clone().multiplyScalar(k); }
  touroku('神社の鳥居', {
    setsumei: '明神鳥居。"高さ"・"柱の間"・"色"(朱 1色)・"額"(moji)・"しめ縄": true',
    A: function (ctx, row) { toriiForm(ctx, row, true, 'A'); },
    B: function (ctx, row) { toriiForm(ctx, row, true, 'B'); },
    C: function (ctx, row) { toriiForm(ctx, row, false, 'C'); },
    atari: function (row, AT) {
      var y = row['地面'], w = row['柱の間'] || 3.0, rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), h = row['高さ'] || 4.2, d = h * 0.105;
      [-1, 1].forEach(function (k) { AT.hashira(row.x + k * w / 2 * c, row.z - k * w / 2 * s, d * 0.75, y, y + h); });
    }
  });
  touroku('神社の社号標', {
    B: function (ctx, row) {
      var y = row['地面'], W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      W.box(0, -0.2, 0, 0.9, 0.35, 0.9, IRO.ishiKurai, { kind: 4 });
      W.box(0, 0.15, 0, 0.62, 0.22, 0.62, IRO.ishi, { kind: 4 });
      W.box(0, 0.37, 0, 0.42, 2.3, 0.42, IRO.ishi2, { kind: 4 });
      W.geo(T.cone8, 0, 2.67, 0, 0.6, 0.12, 0.6, IRO.ishi2, { kind: 4, rot: Math.PI / 8 });
      if (row['名前']) ctx.moji(row['名前'], 0.26, W.mat(0, 1.55, 0.215, 1, 1, 1));
    },
    atari: function (row, AT) { AT.hashira(row.x, row.z, 0.45, row['地面'], row['地面'] + 2.6); }
  });
  function haidenForm(ctx, row, lv) {
    var y = row['地面'], L = row['長さ'], D = row['奥行き'], W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), S = saiOK(lv);
    var mae = row['前の基壇'] || 2.4, yk = 0.45, yf = 1.25, kh = 2.75, en = 0.7;
    W.box(0, 0, (mae - 0.9) / 2, L + 1.8, yk, D + 0.9 + mae, IRO.ishi, { kind: 1 });
    W.box(0, yk, (mae - 0.9) / 2, L + 1.75, 0.012, D + 0.85 + mae, '#c4beb0', { kind: 2, moyou: '石畳' });
    W.box(0, 0, D / 2 + mae + 0.15, 2.2, 0.22, 0.3, IRO.ishi2, { kind: 3 });
    W.box(0, yk, 0, L - 0.2, yf - yk - 0.12, D - 0.2, '#57493e', { kind: 4 });
    W.box(0, yf - 0.12, 0, L + en * 2, 0.12, D + en * 2, IRO.yuka, { kind: 4, moyou: '板張り' });
    var xs = [-L / 2, -L / 6, L / 6, L / 2], zs = [-D / 2, 0, D / 2];
    xs.forEach(function (u) { [-D / 2, D / 2].forEach(function (v) { W.geo(T.cyl8, u, yk, v, 0.26, yf - yk + kh, 0.26, IRO.hashira, { kind: 4 }); }); });
    [-L / 2, L / 2].forEach(function (u) { W.geo(T.cyl8, u, yk, 0, 0.26, yf - yk + kh, 0.26, IRO.hashira, { kind: 4 }); });
    W.box(0, yf, -D / 2 + 0.05, L - 0.1, kh - 0.3, 0.1, IRO.ki, { kind: 4, moyou: '板張り' });
    [-1, 1].forEach(function (s) { W.box(s * (L / 2 - 0.05), yf, 0, 0.1, kh - 0.3, D - 0.1, IRO.ki, { kind: 4, moyou: '板張り' }); });
    var bay = L / 3, nb = lv === 'A' ? 9 : 6;
    for (var b = 0; b < 3; b++) {
      var cx = -L / 2 + bay * (b + 0.5), z = D / 2 - 0.08;
      W.box(cx, yf, z - 0.05, bay - 0.26, kh - 0.75, 0.06, '#3c3430', { kind: 4 });
      for (var k = 1; k < nb; k++) W.box(cx - (bay - 0.26) / 2 + (bay - 0.26) * k / nb, yf, z, 0.045, kh - 0.75, 0.05, IRO.ki, { kind: 4 });
      for (var j = 0; j < (lv === 'A' ? 6 : 4); j++) W.box(cx, yf + 0.05 + j * (kh - 0.85) / (lv === 'A' ? 5 : 3), z + 0.01, bay - 0.26, 0.045, 0.05, IRO.ki, { kind: 4 });
      W.box(cx, yf + kh - 0.75, z, bay - 0.26, 0.45, 0.06, IRO.ki2, { kind: 4, moyou: '板張り' });
    }
    W.box(0, yf + kh - 0.78, D / 2 + 0.02, L + 0.3, 0.14, 0.12, IRO.ki2, { kind: 4 });
    W.box(0, yf + kh - 0.3, 0, L + 0.36, 0.3, D + 0.36, IRO.ki2, { kind: 4 });
    W.box(0, yf + kh, 0, L + 0.9, 0.28, D + 0.9, IRO.kiKurai, { kind: 4 });
    if (lv === 'A') {
      for (var r = -L / 2 - 0.6; r <= L / 2 + 0.6; r += 0.3) W.box(r, yf + kh - 0.04, D / 2 + 0.62, 0.07, 0.07, 0.8, IRO.ki2, { kind: 5 });
    }
    var R = soriYane('irimoya', L + 2.3, D + 2.3, 2.9, { sori: 0.32, atsu: 0.24 });
    okuYane(W, R, 0, yf + kh + 0.28, 0, IRO.dou, {});
    var nst = 4, run = 0.22;
    for (var st = 0; st < nst; st++) W.box(0, yk, D / 2 + en + run * (st + 0.5), 1.9, (yf - yk) * (nst - st) / (nst + 1), run, IRO.yuka, { kind: 3 });
    [-1, 1].forEach(function (s) { W.box(s * 1.0, yk, D / 2 + en + run * nst / 2, 0.08, yf - yk + 0.7, run * nst, IRO.ki2, { kind: 4 }); });
    var sz = D / 2 + en + run * nst + 0.5;
    if (!S) {
      W.box(0, yk, sz, 1.15, 0.5, 0.55, '#6b5440', { kind: 8 });
      W.box(0, yk + 0.5, sz, 1.25, 0.06, 0.62, '#5a4636', { kind: 8 });
      if (lv === 'A') for (var q = 0; q < 6; q++) obox(ctx, W, -0.5 + q * 0.2, yk + 0.6, sz, 0.12, 0.05, 0.6, 0, 0, 0.5, '#7a6048', { kind: 8 });
    } else saisenSaibu(ctx, W, yk, sz);
    var bz = D / 2 + 0.45, by = yf + kh - 0.25;
    W.geo(T.ball, 0, by - 0.32, bz, 0.34, 0.34, 0.34, IRO.kin, { kind: 8 });
    W.box(0, by - 0.1, bz, 0.04, 0.12, 0.04, IRO.kiKurai, { kind: 8 });
    W.geo(T.cyl8, -0.03, yf + 0.25, bz, 0.06, by - 0.45 - yf - 0.25, 0.06, '#c8453a', { kind: 8 });
    W.geo(T.cyl8, 0.03, yf + 0.25, bz, 0.06, by - 0.45 - yf - 0.25, 0.06, '#f1ece2', { kind: 8 });
    if (S) suzuSaibu(ctx, W, by, bz, yf);
    shimenawa(ctx, W.pt(-L / 2, yf + kh - 0.55, D / 2 + 0.2), W.pt(L / 2, yf + kh - 0.55, D / 2 + 0.2), 0.32, 0.06, 0.13, lv === 'A' ? 5 : 3, null, S);
    if (row['額']) {
      var gk = 0.78, gw2 = gk * ctx.mojiTate(row['額']); W.box(0, yf + kh - 0.02, D / 2 + 0.28, gw2 + 0.1, gk + 0.1, 0.05, '#2f2b2a', { kind: 4 }); ctx.moji(row['額'], gw2, W.mat(0, yf + kh + 0.03 + gk / 2, D / 2 + 0.31, 1, 1, 1));
      if (S) { var fz = D / 2 + 0.307, fy = yf + kh - 0.02, fw = gw2 + 0.1, fh = gk + 0.1;
        W.box(0, fy, fz, fw, 0.022, 0.005, IRO.kin, { kind: 8 }); W.box(0, fy + fh - 0.022, fz, fw, 0.022, 0.005, IRO.kin, { kind: 8 });
        [-1, 1].forEach(function (s2) { W.box(s2 * (fw / 2 - 0.011), fy, fz, 0.022, fh, 0.005, IRO.kin, { kind: 8 }); }); }
    }
    if (S) haidenSaibu(ctx, W, row, L, D, yk, yf, kh, en, run, nst, bay);
    if (lv === 'A') {
      [-1, 1].forEach(function (s) { W.box(s * (L / 2 + en - 0.05), yf, 0, 0.06, 0.6, D + en * 2, IRO.ki2, { kind: 4 }); });
      W.box(0, yf, -D / 2 - en + 0.05, L + en * 2, 0.6, 0.06, IRO.ki2, { kind: 4 });
    }
  }
  function saisenSaibu(ctx, W, yk, sz) {
    var kw = '#6b5440', kk = '#4f3c2c', fu = '#5a4636', kin = '#3b342d';
    W.box(0, yk, sz, 1.3, 0.08, 0.68, '#4a3a2c', { kind: 8 });
    W.box(0, yk + 0.08, sz, 1.2, 0.5, 0.58, kw, { kind: 8, moyou: '板張り' });
    [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { W.box(a * 0.585, yk + 0.08, sz + b * 0.275, 0.07, 0.5, 0.07, kk, { kind: 8 }); }); });
    [-1, 1].forEach(function (b) { W.box(0, yk + 0.58, sz + b * 0.3, 1.32, 0.07, 0.08, fu, { kind: 8 }); W.box(b * 0.62, yk + 0.58, sz, 0.08, 0.07, 0.68, fu, { kind: 8 }); });
    W.box(0, yk + 0.46, sz, 1.14, 0.02, 0.52, '#1e1814', { kind: 8 });
    for (var j = 0; j < 8; j++) { var zz = -0.215 + j * 0.0615; obox(ctx, W, 0, yk + 0.652, sz + zz, 1.15, 0.012, 0.052, 0.62, 0, 0, j % 2 ? '#8c6c4c' : '#94744f', { kind: 8 }); }
    W.box(0, yk + 0.6, sz, 0.035, 0.05, 0.54, fu, { kind: 8 });
    [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) {
      W.box(a * 0.628, yk + 0.595, sz + b * 0.343, 0.064, 0.04, 0.004, kin, { kind: 8 });
      W.box(a * 0.662, yk + 0.595, sz + b * 0.308, 0.004, 0.04, 0.064, kin, { kind: 8 });
      W.box(a * 0.635, yk + 0.65, sz + b * 0.315, 0.05, 0.003, 0.05, kin, { kind: 8 });
      W.box(a * 0.598, yk + 0.09, sz + b * 0.311, 0.045, 0.03, 0.004, kin, { kind: 8 });
      W.box(a * 0.621, yk + 0.09, sz + b * 0.288, 0.004, 0.03, 0.045, kin, { kind: 8 });
      W.geo(T.ball0, a * 0.628, yk + 0.615, sz + b * 0.346, 0.012, 0.012, 0.006, IRO.kin, { kind: 8 });
    }); });
    W.box(0, yk + 0.06, sz + 0.292, 0.3, 0.035, 0.008, IRO.kin, { kind: 8 });
    if (jmAru('jinja_saisen')) horiH(ctx, 'moji:jinja_saisen', 0.17, W, 0, yk + 0.34, sz + 0.292, 0);
    else { W.geo(T.cyl16, 0, yk + 0.33, sz + 0.29, 0.13, 0.13, 0.008, IRO.kin, { kind: 8, rx: Math.PI / 2 }); W.geo(T.cyl16, 0, yk + 0.33, sz + 0.296, 0.07, 0.07, 0.006, kw, { kind: 8, rx: Math.PI / 2 }); }
  }
  function suzuSaibu(ctx, W, by, bz, yf) {
    var cy = by - 0.32;
    W.geo(T.cyl16, 0, cy - 0.018, bz, 0.356, 0.036, 0.356, '#a8873c', { kind: 8 });
    W.box(0, cy - 0.115, bz + 0.118, 0.19, 0.022, 0.03, '#2a2420', { kind: 8 });
    W.geo(T.ball0, -0.1, cy - 0.11, bz + 0.105, 0.05, 0.05, 0.03, '#2a2420', { kind: 8 }); W.geo(T.ball0, 0.1, cy - 0.11, bz + 0.105, 0.05, 0.05, 0.03, '#2a2420', { kind: 8 });
    W.geo(T.cyl8, 0, cy + 0.15, bz, 0.08, 0.06, 0.08, '#7a6430', { kind: 8 });
    W.geo(T.cyl16, 0, by - 0.13, bz, 0.12, 0.025, 0.12, '#7a6430', { kind: 8 });
    var y0 = yf + 0.25, y1 = by - 0.45, n = 16, cs = ['#c8453a', '#f1ece2', '#c8453a', '#f1ece2'];
    if (jmGeo(ctx, 'suzuo', T.cyl16, W.mat(0, y0, bz, 0.1, y1 - y0, 0.1))) n = 0;
    for (var k = 0; k < n; k++) {
      var a = W.pt(Math.sin(k * 1.1) * 0.012, y0 + (y1 - y0) * k / n, bz), b = W.pt(Math.sin((k + 1) * 1.1) * 0.012, y0 + (y1 - y0) * (k + 1) / n, bz);
      tsutsu(ctx, a, b, 0.05, cs[k % 4], { kind: 8 });
    }
    W.geo(T.ball, 0, y0 - 0.02, bz, 0.13, 0.1, 0.13, '#f1ece2', { kind: 8 });
    W.geo(T.cyl8, 0, y0 - 0.3, bz, 0.12, 0.26, 0.12, '#c8453a', { kind: 8 });
    W.geo(T.cyl8, 0, y0 - 0.32, bz, 0.135, 0.03, 0.135, '#a8873c', { kind: 8 });
  }
  function haidenSaibu(ctx, W, row, L, D, yk, yf, kh, en, run, nst, bay) {
    var R = rnd(row);
    [-1, 1].forEach(function (s2) { [-1, 1].forEach(function (t) {
      W.box(s2 * (L / 2 + 0.22), yf + kh - 0.29, t * D / 2, 0.44, 0.24, 0.2, IRO.ki2, { kind: 8 });
      W.box(s2 * (L / 2 + 0.42), yf + kh - 0.33, t * D / 2, 0.08, 0.22, 0.18, IRO.kiKurai, { kind: 8 });
    }); });
    for (var b = 0; b < 3; b++) {
      var cx = -L / 2 + bay * (b + 0.5), z = D / 2 - 0.02, hw = (bay - 0.26) / 2;
      [yf + 0.22, yf + kh - 1.02].forEach(function (yy) { [-1, 1].forEach(function (s2) { W.box(cx + s2 * (hw - 0.13), yy, z, 0.24, 0.05, 0.012, '#2f2a26', { kind: 8 }); }); });
    }
    var mw = bay - 0.32, mt = yf + kh - 0.78, mz = D / 2 - 0.099;
    W.men('f', mz, 0, mt - 1.05, mw, 1.05, '#b7a173', { kind: 8 });
    for (var k = 1; k < 9; k++) W.men('f', mz + 0.001, 0, mt - 1.05 + k * 0.115, mw, 0.012, '#8a7450', { kind: 8 });
    W.men('f', mz + 0.002, 0, mt - 0.16, mw, 0.14, '#5a3f6e', { kind: 8 });
    var zf = D / 2 + en + run * nst;
    [-1, 1].forEach(function (s2) {
      W.geo(T.cyl8, s2 * 1.0, yk, zf, 0.11, yf - yk + 0.72, 0.11, IRO.ki2, { kind: 8 });
      W.geo(T.cyl8, s2 * 1.0, yf + 0.72, zf, 0.13, 0.05, 0.13, '#8f7a3e', { kind: 8 });
      W.geo(T.ball, s2 * 1.0, yf + 0.84, zf, 0.13, 0.16, 0.13, '#9a8445', { kind: 8 });
      W.geo(T.cone8, s2 * 1.0, yf + 0.9, zf, 0.06, 0.09, 0.06, '#9a8445', { kind: 8 });
    });
    var mae = row['前の基壇'] || 2.4, oz = (mae - 0.9) / 2, bw = (L + 1.8) / 2, bd = (D + 0.9 + mae) / 2;
    for (var i = 0; i < 14; i++) { var sgn = R() < 0.5 ? -1 : 1; koke(W, sgn * (bw - 0.06), 0.465, oz + (R() - 0.5) * bd * 1.8, 0.05, 0.25, 2, R); }
  }
  touroku('神社の拝殿', {
    setsumei: '拝殿(3間 × 2間・入母屋・銅板の緑青)。"前の基壇": 前の石の広さ・"額": moji',
    A: function (ctx, row) { haidenForm(ctx, row, 'A'); },
    B: function (ctx, row) { haidenForm(ctx, row, 'B'); },
    atari: function (row, AT) {
      var y = row['地面'], L = row['長さ'], D = row['奥行き'], rot = BU.muki(row['向き']), mae = row['前の基壇'] || 2.4, c = Math.cos(rot), s = Math.sin(rot);
      AT.kabe(row.x, row.z, rot, L + 1.6, D + 1.6, y - 0.3, y + 7);
      var oz = (mae - 0.9) / 2; AT.kabe(row.x + s * oz, row.z + c * oz, rot, L + 1.8, D + 0.9 + mae, y - 0.3, y + 0.45);
      var sz = D / 2 + 0.7 + 0.88 + 0.5; AT.kabe(row.x + s * sz, row.z + c * sz, rot, 1.25, 0.62, y, y + 1.0);
    }
  });
  function hondenForm(ctx, row, R0, kosha) {
    var y = row['地面'], L = row['長さ'], D = row['奥行き'], W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
    var k = kosha ? 0.45 : 1, yk = 0.6 * k, yf = (kosha ? 0.55 : 1.3), kh = (kosha ? 0.75 : 1.9), kou = kosha ? 0.5 : 1.3;
    W.box(0, 0, kou / 2, L + 1.2 * k, yk, D + 1.0 * k + kou, IRO.ishi, { kind: 1 });
    W.box(0, yk, 0, L - 0.1, yf - yk, D - 0.1, '#55483d', { kind: 4 });
    W.box(0, yf - 0.1, 0, L + 0.5 * k, 0.1, D + 0.5 * k, IRO.yuka, { kind: 4 });
    W.box(0, yf, 0, L, kh, D, IRO.ki, { kind: 4, moyou: '板張り' });
    W.box(0, yf + 0.1, D / 2 + 0.01, L * 0.6, kh * 0.75, 0.04, '#7c5a3c', { kind: 4 });
    if (!kosha) W.box(0, yf + kh * 0.47, D / 2 + 0.035, 0.05, 0.12, 0.02, IRO.kin, { kind: 8 });
    [-1, 1].forEach(function (s) { W.geo(T.cyl8, s * L / 2, yk, D / 2, 0.2 * k + 0.04, yf - yk + kh, 0.2 * k + 0.04, IRO.hashira, { kind: 4 }); W.geo(T.cyl8, s * L / 2, yk, -D / 2, 0.2 * k + 0.04, yf - yk + kh, 0.2 * k + 0.04, IRO.hashira, { kind: 4 }); });
    [-1, 1].forEach(function (s) { W.geo(T.cyl8, s * (L / 2 - 0.05), yk, D / 2 + kou, 0.16 * k + 0.03, kh + (yf - yk) + 0.08, 0.16 * k + 0.03, IRO.hashira, { kind: 4 }); });
    var nst = kosha ? 2 : 5;
    for (var st = 0; st < nst; st++) W.box(0, yk, D / 2 + 0.25 * k + (kou - 0.3 * k) * (st + 0.5) / nst, L * 0.55, (yf - yk) * (nst - st) / (nst + 1), (kou - 0.3 * k) / nst, IRO.yuka, { kind: 3 });
    W.box(0, yf + kh, 0, L + 0.3 * k, 0.18 * k + 0.04, D + 0.3 * k, IRO.kiKurai, { kind: 4 });
    okuYane(W, R0, 0, yf + kh + 0.1, 0, IRO.dou, { moyou: kosha ? null : '板張り' });
  }
  function hondenSaibu(ctx, row, kosha) {
    var L = row['長さ'] || 1.0, D = row['奥行き'] || 0.9, W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), R = rnd(row);
    var k = kosha ? 0.45 : 1, yk = 0.6 * k, yf = kosha ? 0.55 : 1.3, kh = kosha ? 0.75 : 1.9, kou = kosha ? 0.5 : 1.3;
    [-1, 1].forEach(function (s2) {
      [0.18, 0.62].forEach(function (f) { W.box(s2 * L * 0.15, yf + 0.1 + kh * 0.75 * f, D / 2 + 0.032, L * 0.26, kh * 0.035, 0.01, kosha ? '#7a6430' : IRO.kin, { kind: 8 }); });
    });
    koke(W, 0, yk + 0.004, D / 2 + kou * 0.6, (L + 1.2 * k) / 2, 0.15, kosha ? 5 : 10, R);
    koke(W, 0, yk + 0.004, -D / 2 - 0.3 * k, (L + 1.2 * k) / 2, 0.12, kosha ? 4 : 8, R);
    if (!kosha) {
      [-1, 1].forEach(function (s2) { W.geo(T.ball, s2 * L * 0.3, yf + 0.18, D / 2 + kou - 0.05, 0.09, 0.11, 0.09, '#9a8445', { kind: 8 }); });
      return;
    }
    var sz = D / 2 + kou + 0.35;
    W.box(0, 0, sz, 0.5, 0.32, 0.3, '#6b5440', { kind: 8 }); W.box(0, 0.32, sz, 0.56, 0.04, 0.34, '#4f3c2c', { kind: 8 });
    for (var j = 0; j < 4; j++) obox(ctx, W, 0, 0.36, sz - 0.1 + j * 0.067, 0.48, 0.02, 0.045, j < 2 ? -0.5 : 0.5, 0, 0, '#7a6048', { kind: 8 });
    shimenawa(ctx, W.pt(-L / 2 + 0.02, yf + kh - 0.05, D / 2 + kou + 0.02), W.pt(L / 2 - 0.02, yf + kh - 0.05, D / 2 + kou + 0.02), 0.08, 0.02, 0.035, 3);
  }
  touroku('神社の本殿', {
    setsumei: '本殿(一間社流造)。"長さ"(間口)・"奥行き"',
    B: function (ctx, row) {
      var L = row['長さ'], D = row['奥行き'];
      var R = soriYane('nagare', L + 1.2, 0, 1.55, { Df: D / 2 + 1.3 + 0.55, Db: D / 2 + 0.55, sori: 0.12, atsu: 0.16, yb: 0.55 });
      hondenForm(ctx, row, R, false);
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), mx = L / 2 + 1.4, mz0 = -D / 2 - 1.0, mz1 = D / 2 + 1.6;
      function kaki(x0, z0, x1, z1) {
        var len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / 0.9));
        for (var i = 0; i <= n; i++) W.box(x0 + (x1 - x0) * i / n, 0, z0 + (z1 - z0) * i / n, 0.12, 1.1, 0.12, IRO.ki2, { kind: 4 });
        var cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, ang = Math.atan2(-(z1 - z0), x1 - x0);
        [0.35, 0.95].forEach(function (yy) { W.box(cx, yy, cz, len, 0.07, 0.06, IRO.ki2, { kind: 4, rot: ang }); });
      }
      kaki(-mx, mz0, mx, mz0); kaki(-mx, mz0, -mx, mz1); kaki(mx, mz0, mx, mz1); kaki(-mx, mz1, -0.9, mz1); kaki(0.9, mz1, mx, mz1);
    },
    A: function (ctx, row) { BU.defs['神社の本殿'].B(ctx, row); if (SAIF() >= 1) hondenSaibu(ctx, row, false); },
    atari: function (row, AT) {
      var y = row['地面'], L = row['長さ'], D = row['奥行き'], rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), oz = 0.3;
      AT.kabe(row.x + s * oz, row.z + c * oz, rot, L + 2.8, D + 2.6 + 0.6, y - 0.3, y + 5.5);
    }
  });
  touroku('神社の小さな社', {
    B: function (ctx, row) {
      var L = row['長さ'] || 1.0, D = row['奥行き'] || 0.9;
      var R = soriYane('nagare', L + 0.5, 0, 0.62, { Df: D / 2 + 0.5 + 0.2, Db: D / 2 + 0.2, sori: 0.05, atsu: 0.08, yb: 0.25, chigi: true });
      hondenForm(ctx, row, R, true);
    },
    A: function (ctx, row) { BU.defs['神社の小さな社'].B(ctx, row); if (SAIF() >= 1) hondenSaibu(ctx, row, true); },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), (row['長さ'] || 1) + 0.8, (row['奥行き'] || 0.9) + 1.0, row['地面'] - 0.3, row['地面'] + 2.2); }
  });
  touroku('神社の手水舎', {
    A: function (ctx, row) { temizuForm(ctx, row, 'A'); },
    B: function (ctx, row) { temizuForm(ctx, row, 'B'); },
    atari: function (row, AT) { var y = row['地面']; AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.4, 0.8, y - 0.3, y + 0.8); var L = row['長さ'] || 2.4, D = row['奥行き'] || 1.6, rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot);
      [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { var lx = a * L / 2, lz = b * D / 2; AT.hashira(row.x + lx * c + lz * s, row.z - lx * s + lz * c, 0.15, y, y + 2.4); }); }); }
  });
  function temizuForm(ctx, row, lv) {
      var y = row['地面'], L = row['長さ'] || 2.4, D = row['奥行き'] || 1.6, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), H = 2.35, S = saiOK(lv);
      W.box(0, 0, 0, L + 0.5, 0.12, D + 0.5, IRO.ishi, { kind: 1, moyou: '石畳' });
      [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) {
        W.box(a * L / 2, 0.12, b * D / 2, 0.3, 0.25, 0.3, IRO.ishi2, { kind: 4 });
        W.geo(T.cyl8, a * L / 2, 0.37, b * D / 2, 0.17, H - 0.37, 0.17, IRO.hashira, { kind: 4, rz: -a * 0.03 });
      }); });
      W.box(0, H - 0.18, 0, L + 0.3, 0.18, D + 0.3, IRO.ki2, { kind: 4 });
      var R = soriYane('kirizuma', L + 1.3, D + 1.4, 0.95, { sori: 0.12, atsu: 0.13 });
      okuYane(W, R, 0, H, 0, IRO.dou, {});
      if (S) { temizuSaibu(ctx, W, row, L, D, H); return; }
      W.box(0, 0.12, 0, 1.15, 0.62, 0.62, IRO.ishi2, { kind: 4 });
      W.box(0, 0.62, 0, 0.95, 0.1, 0.42, '#55605f', { kind: 6 });
      W.box(0, 0.12, 0, 1.35, 0.18, 0.8, IRO.ishiKurai, { kind: 4 });
      W.geo(T.cyl8, -0.48, 0.74, -0.1, 0.06, 0.36, 0.06, '#7f9a52', { kind: 8 });
      for (var k = 0; k < 4; k++) { var u = -0.3 + k * 0.2; W.box(u, 0.76, 0.27, 0.025, 0.02, 0.3, '#c8ac7c', { kind: 8 }); W.geo(T.cyl8, u, 0.74, 0.43, 0.08, 0.06, 0.08, '#c8ac7c', { kind: 8 }); }
  }
  function temizuSaibu(ctx, W, row, L, D, H) {
    var R = rnd(row), ry = '#4f7466', ry2 = '#3b5a50', kin = '#c9a54e';
    W.box(0, 0.12, 0, 1.35, 0.18, 0.8, IRO.ishiKurai, { kind: 4 });
    [-1, 1].forEach(function (b) { W.box(0, 0.3, b * 0.27, 1.15, 0.44, 0.08, IRO.ishi2, { kind: 4 }); W.box(b * 0.535, 0.3, 0, 0.08, 0.44, 0.62, IRO.ishi2, { kind: 4 }); });
    W.box(0, 0.3, 0, 1.0, 0.3, 0.46, '#8f8a80', { kind: 4 });
    W.box(0, 0.6, 0, 0.99, 0.1, 0.46, '#4f7f8c', { kind: 6 });
    hira(W, 0.12, 0.702, -0.08, 0.5, 0.18, 0.2, '#8fb8c2', { kind: 8, mat: 'usui' });
    [-1, 1].forEach(function (b) { W.box(0, 0.74, b * 0.28, 1.2, 0.045, 0.11, IRO.ishi, { kind: 4 }); W.box(b * 0.555, 0.74, 0, 0.11, 0.045, 0.67, IRO.ishi, { kind: 4 }); });
    horiH(ctx, 'moji:jinja_hounou', 0.15, W, 0, 0.44, 0.311, 0);
    W.box(-0.8, 0.12, 0, 0.24, 0.72, 0.28, IRO.ishi2, { kind: 4 });
    W.geo(T.ball, -0.8, 0.95, 0, 0.3, 0.2, 0.28, ry, { kind: 8 });
    W.geo(T.ball, -0.83, 1.04, -0.03, 0.2, 0.14, 0.2, ry2, { kind: 8 });
    tsutsu(ctx, W.pt(-0.8, 0.98, 0), W.pt(-0.64, 1.08, 0), 0.055, ry, { kind: 8 });
    W.geo(T.ball, -0.6, 1.07, 0, 0.17, 0.12, 0.13, ry, { kind: 8 });
    W.box(-0.5, 1.055, 0, 0.13, 0.04, 0.075, ry, { kind: 8 });
    W.box(-0.51, 1.01, 0, 0.11, 0.025, 0.065, ry2, { kind: 8 });
    [-1, 1].forEach(function (s2) {
      tsutsu(ctx, W.pt(-0.63, 1.11, s2 * 0.03), W.pt(-0.72, 1.2, s2 * 0.06), 0.011, kin, { kind: 8 });
      W.geo(T.ball0, -0.56, 1.095, s2 * 0.048, 0.028, 0.028, 0.02, kin, { kind: 8 });
      tsutsu(ctx, W.pt(-0.45, 1.06, s2 * 0.03), W.pt(-0.39, 1.03, s2 * 0.09), 0.004, kin, { kind: 8 });
    });
    for (var m = 0; m < 3; m++) W.geo(T.cone8, -0.66 - m * 0.05, 1.07 + m * 0.01, 0, 0.05, 0.1, 0.04, ry2, { kind: 8, rz: 0.5 });
    var wp = [[-0.44, 1.03], [-0.4, 0.96], [-0.37, 0.86], [-0.355, 0.7]];
    for (var q = 0; q < wp.length - 1; q++) tsutsu(ctx, W.pt(wp[q][0], wp[q][1], 0), W.pt(wp[q + 1][0], wp[q + 1][1], 0), 0.012, '#d6ecf2', { kind: 8, mat: 'usui' });
    [0.09, 0.16, 0.24].forEach(function (r, i) { maru(W, -0.355, 0.703 + i * 0.001, 0, r, r * 0.8, i, i % 2 ? '#a9ccd4' : '#e4f2f4', i, { kind: 8, mat: 'usui' }); });
    tsutsu(ctx, W.pt(-0.3, 0.78, -0.13), W.pt(0.5, 0.78, -0.13), 0.016, '#8fa45a', { kind: 8 });
    tsutsu(ctx, W.pt(-0.3, 0.78, 0.2), W.pt(0.5, 0.78, 0.2), 0.016, '#8fa45a', { kind: 8 });
    for (var k = 0; k < 5; k++) {
      var u = -0.18 + k * 0.155 + (R() - 0.5) * 0.02;
      W.geo(T.cyl8, u, 0.79, -0.15, 0.1, 0.065, 0.1, '#d8bf8c', { kind: 8 });
      W.geo(T.cyl8, u, 0.852, -0.15, 0.104, 0.008, 0.104, '#b89c6a', { kind: 8 });
      tsutsu(ctx, W.pt(u, 0.82, -0.1), W.pt(u + (R() - 0.5) * 0.03, 0.795, 0.36), 0.009, '#d6bb86', { kind: 8 });
    }
    var fz = -D / 2 + 0.02;
    W.box(0, 2.02, fz, L, 0.08, 0.08, IRO.ki2, { kind: 4 });
    W.box(0, 1.4, fz, 1.04, 0.62, 0.03, '#6b5440', { kind: 4 });
    W.box(0, 1.43, fz + 0.02, 0.98, 0.56, 0.012, '#efe6cc', { kind: 8 });
    horiH(ctx, 'moji:jinja_temizu_saho', 0.085, W, 0, 1.9, fz + 0.027, 0);
    W.box(0, 1.845, fz + 0.027, 0.62, 0.006, 0.003, '#8a7a5a', { kind: 8 });
    ['moji:jinja_temizu_1', 'moji:jinja_temizu_2', 'moji:jinja_temizu_3', 'moji:jinja_temizu_4'].forEach(function (id, i) {
      var w2 = 0.062 * horiTate(id); hori(ctx, id, w2, W.mat(-0.43 + w2 / 2, 1.765 - i * 0.088, fz + 0.027, 1, 1, 1));
    });
    [-1, 1].forEach(function (b) { hira(W, 0, 0.123, b * 0.45, 1.5, 0.09, 0, '#6c675f'); hira(W, b * 0.725, 0.123, 0, 0.09, 0.99, 0, '#6c675f'); });
    maru(W, 0.05, 0.124, 0.62, 0.55, 0.22, 0.1, '#9d978b', 1);
    [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { koke(W, a * L / 2, 0.372, b * D / 2, 0.14, 0.14, 3, R); koke(W, a * L / 2, 0.124, b * D / 2, 0.3, 0.3, 4, R); }); });
  }
  touroku('神社の社務所', {
    A: function (ctx, row) { shamushoForm(ctx, row, 'A'); },
    B: function (ctx, row) { shamushoForm(ctx, row, 'B'); },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), row['長さ'] + 0.3, row['奥行き'] + 0.3, row['地面'] - 0.5, row['地面'] + (row['高さ'] || 3) + 1.5); }
  });
  function shamushoForm(ctx, row, lv) {
      var y = row['地面'], L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 3.0, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), N = natsu() || sho(), S = saiOK(lv);
      W.box(0, -0.3, 0, L + 0.3, 0.55, D + 0.3, '#b9b4a9', { kind: 1, moyou: 'コンクリート' });
      W.box(0, 0.25, 0, L, H - 0.25, D, IRO.shikkui, { kind: 4, moyou: 'モルタル' });
      W.box(0, 0.25, 0, L + 0.04, 0.9, D + 0.04, IRO.ki2, { kind: 4, moyou: '板張り' });
      var f = D / 2 + 0.03;
      if (!S) W.men('f', f, -L * 0.18, 1.0, 2.6, 1.2, N ? '#f5dfae' : '#a99a86', N ? { kind: 8, kumi: 5 } : { kind: 4 });
      W.box(-L * 0.18, 1.0, f + 0.15, 2.8, 0.06, 0.32, IRO.ki2, { kind: 4 });
      if (!N && !S) for (var k = 0; k < 8; k++) W.box(-L * 0.18 - 1.3 + k * 0.371 + 0.18, 1.0, f + 0.01, 0.02, 1.2, 0.02, IRO.kiKurai, { kind: 4 });
      if (S) juyoSaibu(ctx, W, row, -L * 0.18, f, N);
      else if (sho() && jmAru('moji:jinja_juyosho')) { W.box(-L * 0.18, 2.6, f + 0.01, 0.98, 0.32, 0.04, '#5a4636', { kind: 8 }); horiH(ctx, 'moji:jinja_juyosho', 0.23, W, -L * 0.18, 2.76, f + 0.032, 0); }
      if (sho() && ctx.tamari) ctx.tamari(W.pt(-L * 0.18, tamariY(row), f + 1.4), 2.8, '#d8bc88', 5);
      W.box(-L * 0.18, 2.3, f + 0.3, 3.0, 0.08, 0.6, '#d8d2c6', { kind: 5 });
      W.men('f', f, L * 0.28, 0.25, 1.7, 1.95, '#8fa3ad', { kind: 9, kumi: 0, heya: false });
      W.box(L * 0.28, 0.25, f + 0.01, 0.05, 1.95, 0.03, '#7b736a', { kind: 4 });
      if (row['札']) ctx.moji(row['札'], 0.28, W.mat(L * 0.28 + 1.1, 1.3, f + 0.02, 1, 1, 1));
      [['r', D], ['l', D], ['b', L]].forEach(function (q) { W.men(q[0], (q[0] === 'b' ? D : L) / 2 + 0.02, 0, 1.2, 1.4, 1.0, '#90a4ae', { kind: 9, kumi: 0, heya: false }); });
      var R = soriYane('kirizuma', L + 1.2, D + 1.3, 1.5, { sori: 0.08, atsu: 0.16 });
      okuYane(W, R, 0, H, 0, IRO.kawara, { moyou: '瓦', mune: '#4a4d51', hafu: IRO.ki2, ura: '#7d6e60' });
      [-1, 1].forEach(function (s) {
        var m = W.mat(s * (L / 2), H, 0, 1, 1, 1);
        var g = kashi('tsuma' + D + ',' + 1.5, function () { var G = new Geo(); G.tri([0, 0, D / 2], [0, 0, -D / 2], [0, 1.25, 0]); G.tri([0, 0, -D / 2], [0, 0, D / 2], [0, 1.25, 0]); return G.done(); });
        W.K.add(g, m, col(IRO.shikkui), { kind: 4 });
      });
      W.box(L * 0.28 + 1.0, 2.3, f + 0.12, 0.25, 0.14, 0.2, '#e8e6df', { kind: 8, kumi: 3 });
      ctx.glow(W.pt(L * 0.28 + 1.0, 2.25, f + 0.25), 1.2, '#fff1c8', 3);
      W.box(L * 0.25, 0.25, -D / 2 - 0.35, 0.8, 0.6, 0.3, '#e2e1db', { kind: 8 });
      W.geo(T.cyl8, -L / 2 + 0.5, 0.25, -D / 2 - 0.4, 0.5, 0.8, 0.5, '#5e7468', { kind: 8 });
      if (N) ctx.glow(W.pt(-L * 0.18, 1.6, f + 0.5), 2.2, '#ffe2a8', 5);
  }
  function juyoSaibu(ctx, W, row, u, f, N) {
    var R = rnd(row), wz = f + 0.004;
    W.men('f', wz, u, 1.0, 2.6, 1.2, N ? '#f5dfae' : '#e6dac0', N ? { kind: 8, kumi: 5 } : { kind: 8 });
    W.men('f', wz + 0.001, u, 1.95, 2.6, 0.25, N ? '#e9cf98' : '#cdbf9f', N ? { kind: 8, kumi: 5 } : { kind: 8 });
    W.men('f', wz + 0.001, u - 0.65, 1.3, 0.9, 0.55, '#d8c9a8', { kind: 8 });
    for (var r2 = 0; r2 < 2; r2++) for (var c2 = 0; c2 < 7; c2++) {
      var sx2 = u - 1.02 + c2 * 0.12, sy2 = 1.36 + r2 * 0.24, sc = ['#c8352e', '#2f5fa8', '#e8b83a', '#3f8a5a', '#d86a9a', '#f0ece0', '#7a4aa0'][(c2 + r2 * 3) % 7];
      W.men('f', wz + 0.002, sx2, sy2, 0.07, 0.16, sc, { kind: 8 });
      W.men('f', wz + 0.0028, sx2, sy2 + 0.088, 0.07, 0.012, '#d4b24c', { kind: 8 });
      W.men('f', wz + 0.0028, sx2, sy2 + 0.025, 0.036, 0.05, sc === '#f0ece0' ? '#c8352e' : '#f3eee2', { kind: 8 });
      W.geo(T.ball0, sx2, sy2 + 0.172, wz + 0.01, 0.03, 0.024, 0.016, '#e9dcb0', { kind: 8 });
      W.men('f', wz + 0.0028, sx2, sy2 + 0.18, 0.022, 0.03, '#e9dcb0', { kind: 8 });
    }
    [-1.3, -0.65, 0, 0.65, 1.3].forEach(function (d) { W.box(u + d, 1.06, f + 0.05, 0.045, 1.14, 0.05, '#8a7864', { kind: 8 }); });
    W.box(u, 2.15, f + 0.05, 2.65, 0.06, 0.06, '#8a7864', { kind: 8 }); W.box(u, 1.06, f + 0.05, 2.65, 0.04, 0.06, '#8a7864', { kind: 8 });
    [-0.975, 0.975].forEach(function (d) { W.men('f', f + 0.06, u + d, 1.08, 0.6, 1.07, '#cfe0e6', { kind: 8, mat: 'usui' }); });
    W.box(u, 1.06, f + 0.16, 2.74, 0.012, 0.3, '#b8322a', { kind: 8 });
    W.men('f', f + 0.311, u, 0.86, 2.74, 0.21, '#a92c25', { kind: 8 });
    W.box(u - 0.92, 1.072, f + 0.17, 0.62, 0.03, 0.22, '#efe9dc', { kind: 8 });
    var OM = ['#c8352e', '#2f5fa8', '#e8b83a', '#3f8a5a', '#d86a9a', '#f0ece0', '#7a4aa0', '#e07a2e'];
    var OMH = 0.095, OMR = -0.25, ocy = Math.cos(OMR) * OMH / 2, osz = Math.sin(OMR) * OMH / 2;
    for (var j = 0; j < 2; j++) for (var i = 0; i < 6; i++) {
      var ox = u - 1.16 + i * 0.09, oy = 1.102 + 0.05, oz = f + 0.11 + j * 0.085, oc = OM[(i + j * 3) % 8];
      obox(ctx, W, ox, oy, oz, 0.06, OMH, 0.012, OMR, 0, 0, oc, { kind: 8 });
      obox(ctx, W, ox, oy + 0.004, oz, 0.062, 0.011, 0.015, OMR, 0, 0, '#d4b24c', { kind: 8 });
      obox(ctx, W, ox, oy - 0.026, oz, 0.03, 0.026, 0.016, OMR, 0, 0, oc === '#f0ece0' ? '#c8352e' : '#f3eee2', { kind: 8 });
      W.geo(T.ball0, ox, oy + ocy + 0.008, oz + osz, 0.022, 0.018, 0.016, '#e9dcb0', { kind: 8 });
      obox(ctx, W, ox, oy + ocy + 0.026, oz + osz, 0.016, 0.022, 0.004, OMR, 0, 0, '#e9dcb0', { kind: 8 });
    }
    W.box(u - 0.2, 1.072, f + 0.16, 0.24, 0.22, 0.2, '#c8352e', { kind: 8 });
    W.geo(T.cyl8, u - 0.2, 1.292, f + 0.16, 0.08, 0.004, 0.08, '#2a1a16', { kind: 8 });
    W.box(u - 0.2, 1.112, f + 0.262, 0.225, 0.058, 0.004, '#f6f2e8', { kind: 8 });
    hori(ctx, 'moji:jinja_ryou_omikuji', 0.026 * horiTate('moji:jinja_ryou_omikuji'), W.mat(u - 0.2, 1.141, f + 0.2645, 1, 1, 1));
    var px = u + 0.4, pz = wz + 0.003;
    W.box(px, 1.28, pz + 0.006, 0.5, 0.54, 0.012, '#6b5440', { kind: 8 });
    W.box(px, 1.3, pz + 0.013, 0.46, 0.5, 0.006, '#f6f2e8', { kind: 8 });
    horiH(ctx, 'moji:jinja_hatsuho', 0.075, W, px, 1.715, pz + 0.0168, 0);
    W.box(px, 1.668, pz + 0.0168, 0.3, 0.004, 0.001, '#8a7a5a', { kind: 8 });
    var SH = sho(), RY = SH ? ['moji:jinja_ryou_omamori', 'moji:sho_ryou_hamaya', 'moji:sho_ryou_eto', 'moji:jinja_ryou_omikuji'] : ['moji:jinja_ryou_omamori', 'moji:jinja_ryou_omikuji', 'moji:jinja_ryou_ema'];
    RY.forEach(function (id, i) {
      var w3 = Math.min(0.42, 0.05 * horiTate(id)); hori(ctx, id, w3, W.mat(px - 0.205 + w3 / 2, 1.6 - i * (SH ? 0.085 : 0.1), pz + 0.0168, 1, 1, 1));
    });
    if (SH) {
      W.box(u - 0.5, 1.072, f + 0.17, 0.26, 0.1, 0.12, '#8a6a4a', { kind: 8 });
      for (var ha = 0; ha < 7; ha++) {
        var hx = u - 0.6 + ha * 0.034, hz = f + 0.15 + (ha % 2) * 0.04, hl = 0.78;
        W.geo(T.cyl8, hx, 1.1, hz, 0.012, hl, 0.012, '#f4f0e4', { kind: 8 });
        obox(ctx, W, hx, 1.1 + hl - 0.06, hz, 0.004, 0.11, 0.035, 0, 0, 0, '#ffffff', { kind: 8 }); obox(ctx, W, hx, 1.1 + hl - 0.06, hz, 0.035, 0.11, 0.004, 0, 0, 0, '#f2efe6', { kind: 8 });
        obox(ctx, W, hx + 0.02, 1.1 + hl - 0.25, hz + 0.008, 0.035, 0.026, 0.003, 0, 0.3, 0, ha % 2 ? '#c8352e' : '#d4b24c', { kind: 8 });
        W.geo(T.ball0, hx + 0.01, 1.1 + hl - 0.3, hz + 0.01, 0.018, 0.018, 0.018, '#d4b24c', { kind: 8 });
      }
      for (var e2 = 0; e2 < 3; e2++) { var em = W.mat(u + 0.18 + e2 * 0.13, 1.08, f + 0.14 + e2 * 0.02, 1, 1, 1, -0.15 + e2 * 0.15); W.K.add(EMA, em.clone().multiply(new THREE.Matrix4().makeScale(0.12, 0.12, 0.01)), col('#dcc196'), { kind: 8 }); jmGeo(ctx, 'ema_hitsuji', T.plane, em.clone().multiply(new THREE.Matrix4().compose(new V3(0, 0.044, 0.0052), new THREE.Quaternion(), new V3(0.105, 0.075, 1))), { kind: 8 }); }
      [[0.95, 1.5], [1.18, 1.62]].forEach(function (q, qi) {
        var kx = u + q[0], ky = q[1], kz = wz + 0.01;
        for (var t6 = 0; t6 < 9; t6++) { var a7 = -0.9 + t6 * 0.225; tsutsu(ctx, W.pt(kx, ky - 0.06, kz), W.pt(kx + Math.sin(a7) * 0.2, ky + Math.cos(a7) * 0.2, kz), 0.006, '#c8a868', { kind: 8 }); }
        W.geo(T.cyl8, kx, ky - 0.42, kz, 0.018, 0.38, 0.018, '#b89a5a', { kind: 8 });
        [['#c8352e', -0.07, 0.02], ['#d4b24c', 0.06, 0.04], ['#2f5fa8', 0, 0.1], ['#d4b24c', -0.03, -0.04], ['#f0ece0', 0.08, -0.03]].forEach(function (d) { W.box(kx + d[1], ky + d[2] - 0.03, kz + 0.01, 0.05, 0.05, 0.02, d[0], { kind: 8 }); });
        W.box(kx, ky - 0.15, kz + 0.008, 0.16, 0.03, 0.01, '#c8352e', { kind: 8 });
      });
    } else for (var e = 0; e < 4; e++) W.K.add(EMA, W.mat(u + 0.22 + e * 0.035, 1.075, f + 0.12 + e * 0.035, 0.15, 0.15, 0.012, -0.2), col('#dcc196'), { kind: 8 });
    W.box(u + 0.68, 1.072, f + 0.17, 0.26, 0.02, 0.18, '#f3eee2', { kind: 8 }); W.box(u + 0.68, 1.092, f + 0.17, 0.12, 0.004, 0.12, '#c23a2e', { kind: 8 });
    W.box(u + 0.96, 1.072, f + 0.17, 0.08, 0.15, 0.08, '#3a2f28', { kind: 8 });
    W.box(u, 2.6, f + 0.01, 0.98, 0.32, 0.04, '#5a4636', { kind: 8 });
    horiH(ctx, 'moji:jinja_juyosho', 0.23, W, u, 2.76, f + 0.032, 0);
    [['moji:jinja_omamori', -0.85], ['moji:jinja_omikuji', 0], ['moji:jinja_goshuin', 0.85]].forEach(function (q) {
      var w2 = 0.12 * horiTate(q[0]);
      W.box(u + q[1], 2.0, f + 0.3, w2 + 0.06, 0.18, 0.02, '#6b5440', { kind: 8 });
      hori(ctx, q[0], w2, W.mat(u + q[1], 2.09, f + 0.311, 1, 1, 1));
      [-1, 1].forEach(function (s2) { W.box(u + q[1] + s2 * w2 * 0.35, 2.18, f + 0.3, 0.008, 0.12, 0.008, '#3a3a3a', { kind: 8 }); });
    });
  }
  touroku('神社の灯籠', {
    B: function (ctx, row) {
      var y = row['地面'], W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), s = row['大きさ'] || 1, R8 = Math.PI / 8;
      W.box(0, 0, 0, 0.95 * s, 0.14 * s, 0.95 * s, IRO.ishiKurai, { kind: 4 });
      W.geo(T.cyl8, 0, 0.14 * s, 0, 0.72 * s, 0.18 * s, 0.72 * s, IRO.ishi, { kind: 4, rot: R8 });
      W.geo(T.cyl8, 0, 0.32 * s, 0, 0.3 * s, 0.8 * s, 0.3 * s, IRO.ishi2, { kind: 4, rot: R8 });
      W.geo(T.cyl8, 0, 1.12 * s, 0, 0.66 * s, 0.17 * s, 0.66 * s, IRO.ishi, { kind: 4, rot: R8 });
      W.box(0, 1.29 * s, 0, 0.44 * s, 0.4 * s, 0.44 * s, IRO.ishi2, { kind: 4 });
      [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach(function (a, i) {
        var m = W.mat(Math.sin(a) * 0.225 * s, 1.49 * s, Math.cos(a) * 0.225 * s, 0.2 * s, 0.22 * s, 1, a);
        ctx.K.add(T.plane, m, col(i % 2 ? '#3e3a36' : '#f2d79a'), i % 2 ? { kind: 4 } : { kind: 8, kumi: 3, tane: 0.1 });
      });
      W.geo(T.cyl8, 0, 1.69 * s, 0, 0.95 * s, 0.06 * s, 0.95 * s, IRO.ishi, { kind: 5, rot: R8 });
      W.geo(T.cone8, 0, 1.75 * s, 0, 0.92 * s, 0.3 * s, 0.92 * s, IRO.ishi2, { kind: 5, rot: R8 });
      W.geo(T.ball, 0, 2.02 * s, 0, 0.18 * s, 0.2 * s, 0.18 * s, IRO.ishi2, { kind: 5 });
      ctx.glow(W.pt(0, 1.49 * s, 0), 0.7, '#ffd98a', 3);
    },
    C: function (ctx, row) { var y = row['地面'], W = ctx.waku(row.x, y, row.z, 0); W.box(0, 0, 0, 0.5, 1.7, 0.5, IRO.ishi, { kind: 4 }); W.geo(T.cone8, 0, 1.7, 0, 0.9, 0.35, 0.9, IRO.ishi2, { kind: 5 }); },
    atari: function (row, AT) { AT.hashira(row.x, row.z, 0.45, row['地面'], row['地面'] + 2.2); }
  });
  touroku('神社の狛犬', {
    B: function (ctx, row) {
      var y = row['地面'], W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), c = '#c3bcae', c2 = '#cfc9bc', kk = '#77716a';
      W.box(0, 0, 0, 1.1, 0.28, 1.3, IRO.ishiKurai, { kind: 4 });
      W.box(0, 0.28, 0, 0.84, 0.72, 1.02, IRO.ishi, { kind: 4 });
      W.box(0, 1.0, 0, 0.96, 0.08, 1.14, IRO.ishi2, { kind: 4 });
      W.box(0, 1.08, 0, 0.8, 0.1, 0.98, c, { kind: 4 });
      var b = 1.18;
      W.geo(T.ball, 0, b + 0.2, -0.22, 0.6, 0.44, 0.62, c, { kind: 8 });
      [-1, 1].forEach(function (s2) {
        W.geo(T.ball, s2 * 0.24, b + 0.14, -0.12, 0.2, 0.28, 0.42, c2, { kind: 8 });
        W.geo(T.cyl8, s2 * 0.15, b, 0.26, 0.13, 0.58, 0.13, c, { kind: 8 });
        W.box(s2 * 0.15, b, 0.32, 0.16, 0.07, 0.2, c2, { kind: 8 });
      });
      W.geo(T.ball, 0, b + 0.5, 0.1, 0.44, 0.68, 0.42, c, { kind: 8 });
      W.geo(T.ball, 0, b + 0.84, -0.06, 0.74, 0.68, 0.46, c2, { kind: 8 });
      W.geo(T.ball, 0, b + 0.5, -0.3, 0.5, 0.5, 0.36, c2, { kind: 8 });
      [-1, 1].forEach(function (s2) { W.geo(T.ball, s2 * 0.27, b + 0.6, 0.0, 0.18, 0.3, 0.2, c2, { kind: 8 }); });
      W.geo(T.ball, 0, b + 0.9, 0.14, 0.52, 0.46, 0.46, c, { kind: 8 });
      W.geo(T.ball, 0, b + 0.82, 0.35, 0.3, 0.2, 0.22, c2, { kind: 8 });
      [-1, 1].forEach(function (s2) { W.geo(T.ball, s2 * 0.12, b + 1.0, 0.27, 0.16, 0.08, 0.12, c2, { kind: 8 }); });
      if (row['口'] === 'あ') W.box(0, b + 0.72, 0.38, 0.18, 0.045, 0.05, kk, { kind: 8 });
      [-1, 1].forEach(function (s2) { W.geo(T.ball, s2 * 0.11, b + 0.94, 0.34, 0.06, 0.06, 0.04, kk, { kind: 8 }); });
      [[0, 0.42, -0.52, 0.3, 0.42], [0.06, 0.66, -0.58, 0.22, 0.36], [-0.04, 0.86, -0.56, 0.15, 0.3]].forEach(function (q) { W.geo(T.cone8, q[0], b + q[1], q[2], q[3], q[4], q[3] * 0.8, c2, { kind: 8, rx: -0.25 }); });
    },
    C: function (ctx, row) { var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])); W.box(0, 0, 0, 0.84, 1.08, 1.02, IRO.ishi, { kind: 4 }); W.box(0, 1.08, -0.05, 0.5, 0.95, 0.6, '#c3bcae', { kind: 4 }); },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.1, 1.3, row['地面'], row['地面'] + 2.2); }
  });
  touroku('神社のご神木', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), s = row['大きさ'] || 1, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row);
      W.geo(T.cyl16, 0, -0.2, 0, 1.9 * s, 0.6, 1.9 * s, '#5d4c40', { kind: 7 });
      W.geo(T.taper, 0, 0, 0, 1.45 * s, 8.5 * s, 1.45 * s, '#6a5848', { kind: 7 });
      [[0.9, 6.0, 0.4, 1.0], [-1.0, 6.6, -0.2, -0.9], [0.1, 7.0, -1.0, 0.2]].forEach(function (q) {
        tsutsu(ctx, W.pt(0, q[1] * s - 1.2, 0), W.pt(q[0] * 4 * s, q[1] * s + 2.6 * s, q[2] * 4 * s), 0.32 * s, '#6a5848', { kind: 7 });
      });
      var leaves = [[0, 15.2, 0, 4.6, '#6f9c4e'], [-3.4, 12.6, 1.2, 4.4, '#4f7d40'], [3.3, 12.2, -0.8, 4.6, '#4f7d40'], [0.8, 11.0, 3.0, 3.9, '#3d6637'], [-1.2, 10.6, -2.9, 4.0, '#355c33']];
      leaves.forEach(function (q) { var r = q[3] * s * (0.92 + R() * 0.16); W.geo(T.ball, q[0] * s, q[1] * s - r / 2, q[2] * s, r * 2, r * 1.55, r * 2, q[4], { kind: 7 }); });
      var ry = 2.2 * s, rr = 0.72 * 1.45 * s * 0.5 + 0.08, n = 14, prev = null;
      for (var k = 0; k <= n; k++) { var a = k / n * Math.PI * 2, p = W.pt(Math.cos(a) * rr, ry + 0.05 * Math.sin(a * 2), Math.sin(a) * rr); if (prev) tsutsu(ctx, prev, p, 0.075, IRO.nawa, { kind: 8 }); prev = p; }
      [0.3, 1.9, 3.5, 5.1].forEach(function (a) { shide(ctx, W.pt(Math.cos(a) * (rr + 0.06), ry - 0.05, Math.sin(a) * (rr + 0.06)), -a + Math.PI / 2, 0.28); });
      var g = (row['垣'] || 3.4) / 2;
      [[-g, -g, g, -g], [g, -g, g, g], [g, g, -g, g], [-g, g, -g, -g]].forEach(function (e) {
        var len = Math.hypot(e[2] - e[0], e[3] - e[1]), cx = (e[0] + e[2]) / 2, cz = (e[1] + e[3]) / 2, ang = Math.atan2(-(e[3] - e[1]), e[2] - e[0]);
        W.box(cx, 0.55, cz, len, 0.07, 0.07, IRO.ki2, { kind: 8, rot: ang });
        for (var i = 0; i < 4; i++) W.box(e[0] + (e[2] - e[0]) * i / 4, 0, e[1] + (e[3] - e[1]) * i / 4, 0.1, 0.65, 0.1, IRO.ki2, { kind: 8 });
      });
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), g = (row['垣'] || 3.4); AT.kabe(row.x, row.z, BU.muki(row['向き']), g, g, y - 0.3, y + 9); }
  });
  touroku('神社の絵馬掛け', {
    A: function (ctx, row) { emaForm(ctx, row, 'A'); },
    B: function (ctx, row) { emaForm(ctx, row, 'B'); },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), (row['長さ'] || 2.4) + 0.2, 0.5, row['地面'], row['地面'] + 2.3); }
  });
  function emaForm(ctx, row, lv) {
      var y = row['地面'], L = row['長さ'] || 2.4, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row), S = saiOK(lv);
      [-1, 1].forEach(function (s) { W.box(s * L / 2, 0, 0, 0.12, 2.0, 0.12, IRO.ki2, { kind: 4 }); });
      W.box(0, 2.0, 0, L + 0.5, 0.08, 0.7, IRO.ki2, { kind: 5 });
      W.yane('切妻', 0, 2.08, 0, L + 0.3, 0.6, 0.25, IRO.dou2, { noki: 0.1 });
      var rows = [1.75, 1.4, 1.05], n = Math.round(L / 0.17);
      rows.forEach(function (ry) {
        W.box(0, ry + 0.02, 0, L, 0.03, 0.03, IRO.kiKurai, { kind: 8 });
        if (S) { emaSaibu(ctx, W, L, ry, R); return; }
        for (var i = 0; i < n; i++) {
          if (R() < 0.12) continue;
          var u = -L / 2 + 0.1 + (L - 0.2) * (i + 0.5) / n, side = R() < 0.5 ? 1 : -1;
          obox(ctx, W, u, ry - 0.08, side * 0.03, 0.15, 0.11, 0.012, (R() - 0.5) * 0.25, 0, (R() - 0.5) * 0.3, R() < 0.85 ? '#dcc196' : '#e8d6b0', { kind: 8 });
        }
      });
  }
  var EMA_E = ['#c8352e', '#3a2a22', '#2f5fa8', '#e8b83a', '#3f8a5a', '#d86a9a'];
  function emaSaibu(ctx, W, L, ry, R) {
    var n = Math.round(L / 0.11);
    for (var lay = 0; lay < 2; lay++) for (var i = 0; i < n; i++) {
      if (R() < 0.15) continue;
      var u = -L / 2 + 0.08 + (L - 0.16) * (i + 0.5 + lay * 0.5) / n, side = R() < 0.5 ? 1 : -1, z = side * (0.026 + lay * 0.014);
      var q = new THREE.Quaternion().setFromEuler(_e.set((R() - 0.5) * 0.2 - side * 0.12, side < 0 ? Math.PI : 0, (R() - 0.5) * 0.35, 'YXZ'));
      var mE = new THREE.Matrix4().multiplyMatrices(W.F, new THREE.Matrix4().compose(new V3(u, ry - 0.15, z), q, new V3(0.15, 0.15, 0.012)));
      W.K.add(EMA, mE, col(R() < 0.8 ? '#dcc196' : '#e8d6b0'), { kind: 8 });
      var tp = new V3(0, 0.72, 0.5).applyMatrix4(mE);
      ctx.bou(tp, W.pt(u, ry + 0.02, z * 0.5), 0.006, '#c23a2e', { kind: 8 });
      var face = function (x, y2, w, h, c) { W.K.add(T.plane, mE.clone().multiply(new THREE.Matrix4().compose(new V3(x, y2, 0.56), new THREE.Quaternion(), new V3(w, h, 1))), col(c), { kind: 8 }); };
      if (R() < 0.55) { face(0, 0.3, 0.62, 0.36, EMA_E[(R() * 6) | 0]); if (R() < 0.5) face(0.12, 0.38, 0.22, 0.14, '#f3eee2'); }
      else for (var k = 0; k < 3; k++) face(-0.08 + (R() - 0.5) * 0.06, 0.12 + k * 0.12, 0.5 + R() * 0.25, 0.035, '#3a3430');
    }
  }
  touroku('神社のおみくじ結び', {
    B: function (ctx, row) {
      var y = row['地面'], L = row['長さ'] || 1.8, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row);
      [-1, 1].forEach(function (s) { W.box(s * L / 2, 0, 0, 0.1, 1.7, 0.1, IRO.ki2, { kind: 4 }); });
      [1.55, 1.25, 0.95].forEach(function (ry) {
        W.box(0, ry, 0, L, 0.02, 0.02, '#8c8a86', { kind: 8 });
        for (var i = 0; i < 16; i++) { if (R() < 0.3) continue; var u = -L / 2 + 0.1 + (L - 0.2) * R(); W.box(u, ry - 0.04, 0, 0.05, 0.09, 0.05, IRO.shide, { kind: 8 }); }
      });
    },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), (row['長さ'] || 1.8) + 0.1, 0.2, row['地面'], row['地面'] + 1.7); }
  });
  function eachSeg(P, f) { for (var i = 0; i < P.length - 1; i++) { var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > 0.01) f(a, b, L, Math.atan2(-(b[1] - a[1]), b[0] - a[0])); } }
  function senY(row, x, z) { return row['地面'] != null ? row['地面'] : HZ.chikei.H(x, z); }
  touroku('神社の玉垣', {
    setsumei: '石の低い垣。"線"・"高さ"(0.8)・"地面"',
    B: function (ctx, row) {
      var h = row['高さ'] || 0.8;
      eachSeg(row['線'], function (a, b, L, ang) {
        var n = Math.max(1, Math.round(L / 0.9)), y = senY(row, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
        var W = ctx.waku((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, ang);
        for (var i = 0; i <= n; i++) { var u = -L / 2 + L * i / n; W.box(u, 0, 0, 0.16, h, 0.16, IRO.ishi2, { kind: 4 }); W.geo(T.cone8, u, h, 0, 0.2, 0.08, 0.2, IRO.ishi2, { kind: 4, rot: Math.PI / 4 }); }
        W.box(0, h - 0.2, 0, L, 0.1, 0.1, IRO.ishi, { kind: 4 });
        W.box(0, 0.12, 0, L, 0.1, 0.1, IRO.ishi, { kind: 4 });
        W.box(0, -0.15, 0, L + 0.2, 0.18, 0.3, IRO.ishiKurai, { kind: 1 });
      });
    },
    atari: function (row, AT) { var h = row['高さ'] || 0.8; AT.sen(row['線'], 0.2, function (x, z) { return senY(row, x, z) - 0.2; }, function (x, z) { return senY(row, x, z) + h; }); }
  });
  touroku('神社の参道', {
    setsumei: '参道の石畳(まん中)と玉砂利(両わき)。"線"・"はば"(石畳)・"砂利"(片がわのはば)',
    B: function (ctx, row) {
      var w = row['はば'] || 2.4, j = row['砂利'] || 0.9;
      eachSeg(row['線'], function (a, b, L, ang) {
        var y = senY(row, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), W = ctx.waku((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, ang);
        W.box(0, 0, 0, L, 0.05, w + j * 2, '#cfc8b6', { kind: 2, moyou: 'コンクリート' });
        W.box(0, 0.05, 0, L, 0.03, w, '#b9b2a2', { kind: 2, moyou: '石畳' });
        [-1, 1].forEach(function (s) { W.box(0, 0.05, s * (w / 2 + 0.05), L, 0.05, 0.1, '#a9a294', { kind: 2 }); });
      });
    }
  });
  touroku('神社の森のふちの石垣', {
    setsumei: '鎮守の森の斜面の下のはしの低い石垣(道ぞい)。"線"(道がわのきわ)・"高さ"・"道"(足もとの高さを道から)',
    B: function (ctx, row) {
      var h = row['高さ'] || 0.8, t = row['厚み'] || 0.6;
      eachSeg(row['線'], function (a, b, L, ang) {
        var mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, y = row['地面'] != null ? row['地面'] : HZ.chikei.H(mx, mz);
        var W = ctx.waku(mx, y, mz, ang);
        W.box(0, -0.4, -t / 2, L + 0.05, h + 0.4, t, '#aaa497', { kind: 1, moyou: 'モルタル' });
        W.box(0, h, -t / 2, L + 0.05, 0.1, t + 0.04, '#9a9486', { kind: 1 });
      });
    },
    atari: function (row, AT) {
      var h = row['高さ'] || 0.8, t = row['厚み'] || 0.6;
      eachSeg(row['線'], function (a, b, L, ang) {
        var mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, y = row['地面'] != null ? row['地面'] : HZ.chikei.H(mx, mz), c = Math.cos(ang), s = Math.sin(ang);
        AT.kabe(mx - s * t / 2, mz - c * t / 2, ang, L, t, y - 0.4, y + h + 0.6);
      });
    }
  });
  touroku('神社ののぼり台', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      W.box(0, 0, 0, 0.5, 0.45, 0.5, IRO.ishi, { kind: 4 });
      W.geo(T.cyl8, 0, 0.45, 0, 0.14, 0.02, 0.14, '#4c4844', { kind: 4 });
      var SH = sho(); if (!natsu() && !SH) return;
      W.geo(T.cyl8, 0, 0.45, 0, 0.07, 6.2, 0.07, '#d9d3c6', { kind: 8 });
      W.box(0.33, 6.3, 0, 0.7, 0.03, 0.03, '#d9d3c6', { kind: 8 });
      ctx.K.add(T.plane, W.mat(0.36, 3.75, 0.02, 0.62, 4.9, 1), col(SH ? (row['布_正月'] || '#f6f2e8') : (row['布'] || '#f4f0e6')), { kind: 8, mat: 'kabe2' });
      if (SH) { if (row['字_正月']) hori(ctx, row['字_正月'], 0.42, W.mat(0.36, 3.75, 0.03, 1, 1, 1)); }
      else if (row['字']) ctx.moji(row['字'], 0.42, W.mat(0.36, 3.7, 0.03, 1, 1, 1));
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.hashira(row.x, row.z, 0.28, y, y + 0.45); }
  });
  touroku('神社の掲示板', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row);
      [-1, 1].forEach(function (s) { W.box(s * 0.55, 0, 0, 0.09, 1.9, 0.09, IRO.ki2, { kind: 4 }); });
      W.box(0, 0.95, 0, 1.2, 0.8, 0.06, IRO.ki, { kind: 4 });
      W.yane('切妻', 0, 1.9, 0, 1.3, 0.35, 0.18, IRO.ki2, { noki: 0.06 });
      [[-0.32, 1.42, 0.34, 0.42], [0.1, 1.48, 0.3, 0.3], [0.35, 1.12, 0.3, 0.4], [-0.15, 1.05, 0.36, 0.26]].forEach(function (q) { W.men('f', 0.035, q[0], q[1] - q[3] / 2, q[2], q[3], R() < 0.5 ? '#f3f0e8' : '#efe6c8', { kind: 8 }); });
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.2, 0.2, y, y + 1.9); }
  });
  var SHIMA = { '赤': ['#cf4a3c', '#f4efe6'], '青': ['#3f78b8', '#f4efe6'], '黄': ['#e8b83a', '#f4efe6'], '緑': ['#4f9a6a', '#f4efe6'] };
  var URIMONO = { 'やきそば': ['#c9893f', '#7a5a3a'], 'たこやき': ['#b6763f', '#6a4a30'], 'とうもろこし': ['#e8c24a', '#7a9a40'], 'かきごおり': ['#f0f0f4', '#7ab8e8'],
    'わたあめ': ['#f6d8e6', '#f8f4f6'], 'きんぎょ': ['#5aa0d8', '#e8662a'], 'ヨーヨー': ['#e86a8a', '#5ac0e8'], 'しゃてき': ['#a8885a', '#d84a4a'], 'りんごあめ': ['#c8352a', '#e8d8b0'], 'くじ': ['#e8c87a', '#a86a8a'],
    'ベビーカステラ': ['#c8843a', '#f4efe2'], 'チョコバナナ': ['#5a3a26', '#f0d860'], 'やきとり': ['#8a5232', '#c98a4a'], 'じゃがバター': ['#d8b46a', '#f2d65a'],
    'いかやき': ['#c86a3a', '#e8a868'], 'あまざけ': ['#f2efe6', '#c8c4bc'], 'くじびき': ['#e85a5a', '#5aa0e0'] };
  function yataiFuka(row) { return row['奥行き'] || (row['火'] ? 2.4 : 2.1); }
  touroku('神社の屋台', {
    setsumei: '夏祭りの屋台(夏の差しかえ)。"長さ"(間口 1.8〜3.6)・"奥行き"・"しま"(赤・青・黄・緑)・"売り物"・"のれん"(moji)・"火": true',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), L = row['長さ'] || 2.7, D = yataiFuka(row), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row);
      var sh = SHIMA[row['しま']] || SHIMA['赤'], um = URIMONO[row['売り物']] || ['#c8b08a', '#8a6a4a'], H = 2.3, Hb = 2.05, NAKA = '#f3cf98';
      [-1, 1].forEach(function (s) { [D / 2, -D / 2].forEach(function (z, i) { W.box(s * L / 2, 0, z, 0.05, i ? Hb : H, 0.05, '#a9adb0', { kind: 8 }); }); });
      var n = 6;
      for (var k = 0; k < n; k++) {
        var u = -L / 2 + L * (k + 0.5) / n, c = sh[k % 2];
        obox(ctx, W, u, (H + Hb) / 2 + 0.04, 0, L / n + 0.01, 0.04, D + 0.3, -Math.atan2(H - Hb, D), 0, 0, c, { kind: 5 });
        W.box(u, H - 0.32, D / 2 + 0.15, L / n + 0.01, 0.34, 0.02, c, { kind: 8 });
      }
      if (sho()) {
        var nsb = Math.max(4, Math.round(L / 0.3)), dl = D - 0.4, nss = Math.max(3, Math.round(dl / 0.3));
        for (var sb = 0; sb < nsb; sb++) W.box(-L / 2 + L * (sb + 0.5) / nsb, 0.05, -D / 2, L / nsb + 0.002, Hb - 0.1, 0.02, sh[sb % 2], { kind: 8 });
        [-1, 1].forEach(function (s) { for (var ss = 0; ss < nss; ss++) W.box(s * L / 2, 0.9, -0.1 - dl / 2 + dl * (ss + 0.5) / nss, 0.02, Hb - 1.0, dl / nss + 0.002, sh[ss % 2], { kind: 8 }); });
        [-1, 1].forEach(function (s) { W.box(s * L / 2, 0.86, -0.1, 0.03, 0.05, dl, '#9a9ea2', { kind: 8 }); });
      } else {
        W.box(0, 0.05, -D / 2, L, Hb - 0.1, 0.02, '#e8e3d8', { kind: 8 });
        [-1, 1].forEach(function (s) { W.box(s * L / 2, 0.9, -0.1, 0.02, Hb - 1.0, D - 0.4, '#e8e3d8', { kind: 8 }); });
      }
      ctx.K.add(T.plane, new THREE.Matrix4().multiplyMatrices(W.mat(0, Hb - 0.02, 0, 1, 1, 1), new THREE.Matrix4().makeRotationX(Math.PI / 2).multiply(new THREE.Matrix4().makeScale(L - 0.08, D + 0.1, 1))), col('#ecc188'), { kind: 8, kumi: 5, tane: 0.3 });
      W.men('f', -D / 2 + 0.03, 0, 0.05, L - 0.08, Hb - 0.12, NAKA, { kind: 8, kumi: 5, tane: 0.3 });
      W.men('l', -(L / 2 - 0.03), 0.1, 0.9, D - 0.4, Hb - 1.0, '#efd2a4', { kind: 8, kumi: 5, tane: 0.3 });
      W.men('r', -(L / 2 - 0.03), -0.1, 0.9, D - 0.4, Hb - 1.0, '#efd2a4', { kind: 8, kumi: 5, tane: 0.3 });
      var tz = row['火'] ? D / 2 - 0.35 : D / 2 - 0.3;
      W.box(0, 0, tz, L - 0.1, 0.85, 0.6, '#e6e1d6', { kind: 8 });
      W.box(0, 0.05, tz + 0.31, L - 0.12, 0.72, 0.01, sh[0], { kind: 8 });
      for (var q2 = 1; q2 < 6; q2 += 2) W.box(-L / 2 + 0.06 + (L - 0.12) * (q2 + 0.5) / 6, 0.05, tz + 0.315, (L - 0.12) / 6, 0.72, 0.01, sh[1], { kind: 8 });
      W.box(0, 0.85, tz, L - 0.05, 0.04, 0.66, '#d9c7a4', { kind: 8, kumi: 5, tane: 0.3 });
      var ur = row['売り物'];
      if (ur === 'ベビーカステラ') {
        for (var bc = 0; bc < 14; bc++) W.geo(T.ball0, -L * 0.3 + (bc % 7) * 0.09 + (R() - 0.5) * 0.02, 0.93 + (bc > 6 ? 0.05 : 0), tz - 0.08 + (bc > 6 ? 0.04 : 0), 0.08, 0.06, 0.08, '#c8843a', { kind: 8, kumi: 5, tane: 0.3 });
        for (var bf = 0; bf < 4; bf++) W.box(L * 0.12 + bf * 0.16, 0.89, tz + 0.05, 0.12, 0.22, 0.07, '#f4efe2', { kind: 8 });
        W.box(L * 0.12 + 0.24, 0.89, tz - 0.18, 0.5, 0.05, 0.22, '#3f4143', { kind: 8 });
      } else if (ur === 'チョコバナナ') {
        W.box(0, 0.89, tz - 0.05, L * 0.6, 0.12, 0.3, '#f2f0ea', { kind: 8 });
        for (var cb = 0; cb < 12; cb++) { var cx2 = -L * 0.27 + (cb % 6) * L * 0.108, cz2 = tz - 0.12 + Math.floor(cb / 6) * 0.14; W.geo(T.cyl8, cx2, 1.01, cz2, 0.012, 0.08, 0.012, '#e8e0cc', { kind: 8 }); W.geo(T.cyl8, cx2, 1.08, cz2, 0.05, 0.2, 0.05, '#5a3a26', { kind: 8, kumi: 5, tane: 0.3 }); W.geo(T.ball0, cx2, 1.28, cz2, 0.05, 0.04, 0.05, ['#f0d860', '#e86a8a', '#7ac0e8'][cb % 3], { kind: 8 }); }
      } else if (ur === 'じゃがバター') {
        W.geo(T.cyl8, -L * 0.22, 0.89, tz - 0.05, 0.42, 0.22, 0.42, '#b89a6a', { kind: 8 });
        for (var jg = 0; jg < 8; jg++) W.geo(T.ball0, L * 0.05 + (jg % 4) * 0.14, 0.95, tz - 0.12 + Math.floor(jg / 4) * 0.16, 0.12, 0.1, 0.11, '#d8b46a', { kind: 8, kumi: 5, tane: 0.3 });
        for (var jb = 0; jb < 4; jb++) W.box(L * 0.05 + jb * 0.14, 1.0, tz + 0.04, 0.05, 0.03, 0.05, '#f2d65a', { kind: 8 });
      } else if (ur === 'あまざけ') {
        W.geo(T.cyl16, -L * 0.15, 0.89, tz - 0.08, 0.46, 0.34, 0.46, '#b8bcc0', { kind: 8 });
        W.geo(T.cyl16, -L * 0.15, 1.225, tz - 0.08, 0.42, 0.006, 0.42, '#f6f2e6', { kind: 8, kumi: 5, tane: 0.3 });
        for (var ac = 0; ac < 4; ac++) W.geo(T.cyl8, L * 0.15 + ac * 0.11, 0.89, tz + 0.02, 0.075, 0.24, 0.075, '#f6f4ee', { kind: 8 });
        for (var ac2 = 0; ac2 < 5; ac2++) W.geo(T.cyl8, L * 0.12 + ac2 * 0.1, 0.89, tz - 0.16, 0.07, 0.08, 0.07, '#f6f4ee', { kind: 8 });
      } else if (ur === 'くじびき') {
        for (var t5 = 0; t5 < 3; t5++) for (var q5 = 0; q5 < 5; q5++) W.box(-L / 2 + 0.35 + (L - 0.7) * q5 / 4, 0.95 + t5 * 0.36, -D / 2 + 0.3, 0.3, 0.26, 0.18, ['#e85a5a', '#f2c84a', '#5aa0e0', '#7ac06a', '#c87ae0'][(q5 + t5 * 2) % 5], { kind: 8, kumi: 5, tane: 0.3 });
        [0.95, 1.31, 1.67].forEach(function (yy) { W.box(0, yy - 0.04, -D / 2 + 0.3, L - 0.3, 0.04, 0.32, '#b58a5a', { kind: 8 }); });
        W.box(0, 0.89, tz - 0.05, 0.4, 0.3, 0.3, '#d8322a', { kind: 8 }); W.box(0, 1.19, tz - 0.05, 0.16, 0.005, 0.03, '#2a1a16', { kind: 8 });
      } else if (sho() && ur === 'たこやき') {
        for (var tb = 0; tb < 4; tb++) { var tbx = -L * 0.3 + tb * L * 0.15; W.box(tbx, 0.89, tz - 0.02, 0.26, 0.03, 0.13, '#e0c89a', { kind: 8 }); for (var tq = 0; tq < 6; tq++) W.geo(T.ball0, tbx - 0.075 + (tq % 3) * 0.075, 0.945, tz - 0.05 + Math.floor(tq / 3) * 0.06, 0.065, 0.055, 0.065, '#a8682f', { kind: 8, kumi: 5, tane: 0.3 }); }
        for (var tp = 0; tp < 3; tp++) W.box(L * 0.32, 0.89 + tp * 0.04, tz, 0.26, 0.035, 0.14, '#f2efe6', { kind: 8 });
      } else if (sho() && ur === 'やきそば') {
        for (var yp = 0; yp < 8; yp++) { var ypx = -L * 0.32 + (yp % 4) * L * 0.13, ypz = tz - 0.1 + Math.floor(yp / 4) * 0.17, yy2 = 0.89 + (yp > 3 ? 0 : 0); W.box(ypx, yy2, ypz, 0.22, 0.06, 0.15, '#eef0ee', { kind: 8 }); W.box(ypx, yy2 + 0.06, ypz, 0.205, 0.006, 0.135, '#a8703a', { kind: 8, kumi: 5, tane: 0.3 }); W.box(ypx, yy2, ypz, 0.012, 0.068, 0.155, '#d84a4a', { kind: 8 }); }
      } else if (ur === 'きんぎょ') {
        W.box(0, 0.89, tz, L * 0.8, 0.22, 0.56, '#7fc0e6', { kind: 8 });
        W.box(0, 1.1, tz, L * 0.78, 0.01, 0.52, '#8fd0f0', { kind: 6 });
        for (var f = 0; f < 9; f++) W.box(-L * 0.35 + R() * L * 0.7, 1.08, tz + (R() - 0.5) * 0.4, 0.08, 0.02, 0.04, '#ef6a30', { kind: 8, kumi: 5, tane: 0.3 });
      } else if (ur === 'わたあめ' || ur === 'ヨーヨー') {
        for (var p = 0; p < 9; p++) { var px = -L / 2 + 0.25 + (L - 0.5) * p / 8; W.geo(T.ball, px, 1.3 + (p % 3) * 0.16, D / 2 - 0.12, 0.22, 0.28, 0.14, p % 2 ? um[0] : um[1], { kind: 8, kumi: 5, tane: 0.3 }); }
        if (ur === 'ヨーヨー') W.box(0, 0.89, tz, L * 0.8, 0.18, 0.5, '#7fc0e6', { kind: 6 });
      } else if (ur === 'しゃてき') {
        for (var t2 = 0; t2 < 3; t2++) for (var q3 = 0; q3 < 7; q3++) W.box(-L / 2 + 0.3 + (L - 0.6) * q3 / 6, 0.95 + t2 * 0.32, -D / 2 + 0.3, 0.16, 0.2, 0.12, ['#e85a5a', '#f2c84a', '#5aa0e0', '#7ac06a'][(q3 + t2) % 4], { kind: 8, kumi: 5, tane: 0.3 });
        [0.95, 1.27, 1.59].forEach(function (yy) { W.box(0, yy - 0.04, -D / 2 + 0.3, L - 0.3, 0.04, 0.3, '#b58a5a', { kind: 8 }); });
      } else {
        for (var q = 0; q < 7; q++) W.box(-L / 2 + 0.3 + (L - 0.6) * q / 6, 0.89, tz + (R() - 0.5) * 0.25, 0.24, 0.1 + R() * 0.12, 0.2, q % 2 ? um[0] : um[1], { kind: 8, kumi: 5, tane: 0.3 });
        if (ur === 'りんごあめ') for (var a2 = 0; a2 < 10; a2++) W.geo(T.ball, -L / 2 + 0.35 + (L - 0.7) * a2 / 9, 1.08, tz - 0.12, 0.1, 0.1, 0.1, '#d8322a', { kind: 8, kumi: 5, tane: 0.3 });
        if (ur === 'かきごおり') { W.box(L * 0.25, 0.89, tz - 0.1, 0.34, 0.5, 0.3, '#5f8fc8', { kind: 8 }); [['#e84a5a'], ['#5ab8e8'], ['#7ad06a']].forEach(function (cc, ci) { W.box(-L * 0.3 + ci * 0.18, 0.89, tz - 0.12, 0.1, 0.3, 0.1, cc[0], { kind: 8, kumi: 5, tane: 0.3 }); }); }
      }
      if (row['火']) {
        W.box(0, 0, -D / 2 + 0.45, L * 0.7, 0.85, 0.6, '#6a6c6e', { kind: 8 });
        W.box(0, 0.85, -D / 2 + 0.45, L * 0.65, 0.04, 0.55, '#3f4143', { kind: 8 });
        if (sho() && ur === 'たこやき') { W.box(0, 0.89, -D / 2 + 0.45, L * 0.62, 0.02, 0.45, '#2a2a2a', { kind: 8 }); for (var tr = 0; tr < 3; tr++) for (var tc = 0; tc < 8; tc++) W.geo(T.ball0, -L * 0.27 + tc * L * 0.077, 0.92, -D / 2 + 0.32 + tr * 0.13, 0.08, 0.06, 0.08, '#b6763f', { kind: 8, kumi: 5, tane: 0.3 }); }
        else if (ur === 'やきとり') for (var yt = 0; yt < 10; yt++) { W.box(-L * 0.28 + yt * L * 0.062, 0.895, -D / 2 + 0.45, 0.006, 0.006, 0.42, '#e8e0cc', { kind: 8 }); for (var yt2 = 0; yt2 < 4; yt2++) W.box(-L * 0.28 + yt * L * 0.062, 0.89, -D / 2 + 0.3 + yt2 * 0.07, 0.04, 0.035, 0.045, um[yt2 % 2], { kind: 8, kumi: 5, tane: 0.3 }); }
        else if (ur === 'いかやき') for (var ik = 0; ik < 5; ik++) { W.geo(T.cone8, -L * 0.24 + ik * L * 0.12, 0.89, -D / 2 + 0.5, 0.14, 0.04, 0.3, um[0], { kind: 8, kumi: 5, tane: 0.3, rx: Math.PI / 2 }); W.box(-L * 0.24 + ik * L * 0.12, 0.89, -D / 2 + 0.3, 0.1, 0.02, 0.14, um[1], { kind: 8 }); }
        else for (var yk = 0; yk < 5; yk++) W.box(-L * 0.25 + yk * L * 0.12, 0.89, -D / 2 + 0.45 + (R() - 0.5) * 0.3, 0.2, 0.05, 0.14, um[0], { kind: 8, kumi: 5, tane: 0.3 });
        W.geo(T.cyl8, L / 2 - 0.25, 0, -D / 2 + 0.2, 0.32, 0.6, 0.32, '#c8c4bc', { kind: 8 });
        W.box(-L / 2 + 0.2, 0, -D / 2 + 0.15, 0.25, 0.45, 0.2, '#d64a3a', { kind: 8 });
        var nz = D / 2 + (row['縄'] || 1.1);
        [-1, 1].forEach(function (s) { W.box(s * (L / 2 + 0.1), 0, nz, 0.05, 0.9, 0.05, '#b8b2a5', { kind: 8 }); });
        W.box(0, 0.85, nz, L + 0.2, 0.02, 0.02, '#e8e0cc', { kind: 8 });
      }
      if (row['のれん']) {
        if (sho()) { W.box(0, H - 0.79, D / 2 + 0.16, L * 0.84, 0.5, 0.02, sh[0], { kind: 8 }); W.box(0, H - 0.75, D / 2 + 0.172, L * 0.8, 0.42, 0.006, '#fbf6ea', { kind: 8 }); }
        else W.box(0, H - 0.75, D / 2 + 0.17, L * 0.8, 0.42, 0.015, '#f8f4ea', { kind: 8 });
        var nk = row['のれん'].replace('moji:', '');
        if (JM.rect[nk]) { var nw = Math.min(L * 0.72, 0.34 * horiTate(row['のれん'])); hori(ctx, row['のれん'], nw, W.mat(0, H - 0.54, D / 2 + 0.185, 1, 1, 1), { kumi: 5 }); }
        else ctx.moji(row['のれん'], Math.min(L * 0.72, 1.9), W.mat(0, H - 0.54, D / 2 + 0.185, 1, 1, 1));
      }
      if (row['値段']) {
        var pw = Math.min(L * 0.4, 0.13 * horiTate(row['値段'])), ppx = L / 2 - pw / 2 - 0.12;
        W.box(ppx, 1.2, D / 2 + 0.03, pw + 0.08, 0.2, 0.012, '#f8f4ea', { kind: 8 }); hori(ctx, row['値段'], pw, W.mat(ppx, 1.3, D / 2 + 0.0375, 1, 1, 1), { kumi: 5 });
        [-1, 1].forEach(function (sd) { W.box(ppx + sd * pw * 0.4, 1.4, D / 2 + 0.03, 0.006, Hb - 0.25 - 1.4, 0.006, '#3a3a3a', { kind: 8 }); });
      }
      if (row['のぼり']) {
        var nbx = L / 2 + 0.3, nbz = D / 2 + 0.25, nbc = row['のぼりの色'] || '#c23a2e';
        W.geo(T.cyl8, nbx, 0, nbz, 0.04, 3.1, 0.04, '#d9d3c6', { kind: 8 }); W.box(nbx - 0.2, 3.0, nbz, 0.42, 0.02, 0.02, '#d9d3c6', { kind: 8 });
        W.geo(T.cyl8, nbx, 0, nbz, 0.22, 0.12, 0.22, '#3a3a3a', { kind: 8 });
        ctx.K.add(T.plane, W.mat(nbx - 0.2, 2.05, nbz + 0.012, 0.38, 1.9, 1), col(nbc), { kind: 8, mat: 'kabe2' });
        ctx.K.add(T.plane, W.mat(nbx - 0.2, 2.05, nbz - 0.002, 0.38, 1.9, 1, Math.PI), col(nbc), { kind: 8, mat: 'kabe2' });
        hori(ctx, row['のぼり'], 0.28, W.mat(nbx - 0.2, 2.1, nbz + 0.016, 1, 1, 1), { kumi: 5 });
      }
      if (row['発電機']) { W.box(L * 0.25, 0, -D / 2 - 0.55, 0.6, 0.45, 0.4, '#e8b83a', { kind: 8 }); W.box(L * 0.25, 0.45, -D / 2 - 0.55, 0.62, 0.05, 0.42, '#3a3a3a', { kind: 8 }); W.box(L * 0.25 + 0.31, 0.15, -D / 2 - 0.55, 0.01, 0.12, 0.2, '#2a2a2a', { kind: 8 }); tsutsu(ctx, W.pt(L * 0.25, 0.3, -D / 2 - 0.35), W.pt(L * 0.25, Hb - 0.1, -D / 2 + 0.02), 0.01, '#2a2a2a', { kind: 8 }); }
      for (var e = 0; e < 3; e++) { var ex = -L / 2 + L * (e + 0.5) / 3; W.box(ex, Hb - 0.18, D / 2 - 0.2, 0.01, 0.16, 0.01, '#3a3a3a', { kind: 8 }); W.geo(T.ball, ex, Hb - 0.3, D / 2 - 0.2, 0.09, 0.12, 0.09, '#fff2c8', { kind: 8, kumi: 5 }); }
      ctx.glow(W.pt(0, Hb - 0.5, 0), 1, '#ffcf88', 5);
      if (sho() && ctx.tamari) ctx.tamari(W.pt(0, tamariY(row), D / 2 + 0.9), 2.8, '#e0a464', 5);
    },
    C: function (ctx, row) { var y = BU.jimen(row, row.x, row.z), L = row['長さ'] || 2.7, D = yataiFuka(row), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), sh = SHIMA[row['しま']] || SHIMA['赤']; W.box(0, 0, 0, L, 0.85, D, '#e6e1d6', { kind: 8 }); W.box(0, 2.05, 0, L + 0.1, 0.2, D + 0.3, sh[0], { kind: 5 }); },
    atari: function (row, AT) {
      var y = BU.jimen(row, row.x, row.z), L = row['長さ'] || 2.7, D = yataiFuka(row), rot = BU.muki(row['向き']);
      AT.kabe(row.x, row.z, rot, L + 0.1, D, y - 0.2, y + 2.4);
      if (row['火']) { var c = Math.cos(rot), s = Math.sin(rot), nz = D / 2 + (row['縄'] || 1.1); AT.kabe(row.x + s * nz, row.z + c * nz, rot, L + 0.2, 0.1, y - 0.2, y + 0.9); }
    }
  });
  BU.yataiTeppanKyori = function (row) { return yataiFuka(row) / 2 + (row['縄'] || 1.1) - (-yataiFuka(row) / 2 + 0.45); };
  function chouchin(ctx, p, rot, aka, ids) {
    var W = ctx.waku(p.x, p.y - 0.62, p.z, rot), paper = aka ? '#d4503c' : '#f6e4bc';
    W.box(0, 0.6, 0, 0.012, 0.1, 0.012, '#3a3a3a', { kind: 8 });
    W.geo(T.cyl16, 0, 0.5, 0, 0.17, 0.08, 0.17, '#2f2b2a', { kind: 8 });
    W.geo(T.ball, 0, 0.27, 0, 0.3, 0.46, 0.3, paper, { kind: 8, kumi: 5, tane: 0.2 });
    W.geo(T.cyl16, 0, 0.0, 0, 0.17, 0.08, 0.17, '#2f2b2a', { kind: 8 });
    if (!aka) W.geo(T.cyl16, 0, 0.09, 0, 0.27, 0.06, 0.27, '#c8402e', { kind: 8, kumi: 5, tane: 0.2 });
    ctx.glow(new V3(p.x, p.y - 0.35, p.z), 0.75, aka ? '#ffa488' : '#ffe6b4', 5);
    if (ids) {
      var jid = aka ? ids[1] : ids[0];
      [0, Math.PI].forEach(function (a) { hori(ctx, jid, 0.11, W.mat(Math.sin(a) * 0.152, 0.3, Math.cos(a) * 0.152, 1, 1, 1, a), { kumi: 5 }); });
      return;
    }
    var id = aka ? 'moji:chouchin_matsuri_aka' : 'moji:chouchin_matsuri';
    [0, Math.PI].forEach(function (a) { var w = 0.11; ctx.moji(id, w, W.mat(Math.sin(a) * 0.152, 0.3, Math.cos(a) * 0.152, 1, 1, 1, a)); });
  }
  touroku('神社の提灯の列', {
    setsumei: '夏祭りの提灯の列。"線"・"高さ"・"両がわ"(柱の線からのはなれ)・"間"(柱の間 m)',
    B: function (ctx, row) {
      var P = row['線'], h = row['高さ'] || 3.2, off = row['両がわ'] != null ? row['両がわ'] : 2.3, kan = row['間'] || 6;
      var sides = off > 0 ? [-off, off] : [0], PREV = [], CNT = 0, IDS = row['字'] ? [row['字'], row['字_赤'] || row['字']] : null;
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.1) continue;
        var dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, n = Math.max(1, Math.ceil(L / kan));
        sides.forEach(function (o, si) {
          var prev = i > 0 ? PREV[si] : null;
          for (var k = i > 0 ? 1 : 0; k <= n; k++) {
            var cx = a[0] + dx * L * k / n, cz = a[1] + dz * L * k / n, yc = HZ.chikei.H(cx, cz), x = cx - dz * o, z = cz + dx * o;
            var top = new V3(x, yc + h, z);
            tsutsu(ctx, new V3(x, Math.min(yc, HZ.chikei.H(x, z)) - 0.3, z), new V3(x, yc + h + 0.15, z), 0.05, '#c8c2b4', { kind: 8 });
            if (IDS && ctx.tamari && row['光のたまり'] !== false) ctx.tamari(new V3(cx - dz * o * 0.6, yc + tamariY(row), cz + dx * o * 0.6), row['たまり'] || 3.0, '#b88a56', 5);
            if (prev) {
              var seg = prev.distanceTo(top), m = Math.max(2, Math.round(seg / 1.0)), last = prev;
              for (var j = 1; j <= m; j++) {
                var t = j / m, p = new V3().lerpVectors(prev, top, t); p.y -= 0.35 * 4 * t * (1 - t);
                ctx.bou(last, p, 0.015, '#3a3a3a', { kind: 8 }); last = p;
                if (j < m) chouchin(ctx, p, Math.atan2(-(top.z - prev.z), top.x - prev.x), (CNT++ % 3) === 2, IDS);
              }
            }
            prev = top;
          }
          PREV[si] = prev;
        });
      }
    },
    C: function () { },
    atari: function (row, AT) {
      var P = row['線'], off = row['両がわ'] != null ? row['両がわ'] : 2.3, kan = row['間'] || 6, sides = off > 0 ? [-off, off] : [0];
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.1) continue;
        var dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, n = Math.max(1, Math.ceil(L / kan));
        sides.forEach(function (o) { for (var k = 0; k <= n; k++) { var cx = a[0] + dx * L * k / n, cz = a[1] + dz * L * k / n, yc = HZ.chikei.H(cx, cz); AT.hashira(cx - dz * o, cz + dx * o, 0.08, yc, yc + 3); } });
      }
    }
  });
  function tamariY(row) { return (row['たまり上'] != null ? row['たまり上'] : 0.03) - 0.3; }
  function kouhakuSen(W, x0, z0, x1, z1, top, h) {
    var L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 0.45)), ang = Math.atan2(-(z1 - z0), x1 - x0);
    for (var k = 0; k < n; k++) { var t = (k + 0.5) / n; W.box(x0 + (x1 - x0) * t, top - h, z0 + (z1 - z0) * t, L / n + 0.004, h, 0.012, k % 2 ? '#f4efe6' : '#cf4a3c', { kind: 8, rot: ang }); }
    W.box((x0 + x1) / 2, top - 0.03, (z0 + z1) / 2, L + 0.02, 0.04, 0.03, '#2f2b2a', { kind: 8, rot: ang });
  }
  JM.E.mizuhiki = { kisetsu: '正月', w: 1024, h: 96, kaku: function (g, w, h) {
    g.fillStyle = '#6a2c72'; g.fillRect(0, 0, w, h);
    for (var k = 0; k < 20; k++) { var gx = k * w / 20; var gr = g.createLinearGradient(gx, 0, gx + w / 20, 0); gr.addColorStop(0, 'rgba(255,255,255,0.0)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.07)'); gr.addColorStop(1, 'rgba(0,0,0,0.12)'); g.fillStyle = gr; g.fillRect(gx, 0, w / 20, h); }
    g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, h - 8, w, 8); g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(0, 0, w, 4);
    for (var m = 0; m < 5; m++) {
      var cx = w * (m + 0.5) / 5, cy = h * 0.5, r = h * 0.36;
      g.strokeStyle = '#f6f2ea'; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, r, 0, 6.2832); g.stroke();
      g.fillStyle = '#f6f2ea';
      for (var q = 0; q < 8; q++) { g.save(); g.translate(cx, cy); g.rotate(q * Math.PI / 4); g.beginPath(); g.ellipse(0, -r * 0.48, r * 0.13, r * 0.3, 0, 0, 6.2832); g.fill(); g.restore(); }
      g.beginPath(); g.arc(cx, cy, r * 0.15, 0, 6.2832); g.fill();
    }
  } };
  touroku('神社の水引幕', {
    setsumei: '拝殿の上の 紫の水引幕(初詣)。"長さ"・"高さ"(上のはし)・"たけ"',
    B: function (ctx, row) {
      var y = row['地面'], L = row['長さ'] || 5.4, H = row['たけ'] || 0.36, top = row['高さ'] || 3.98, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      W.box(0, top - H, -0.012, L, H, 0.012, '#6a2c72', { kind: 8 });
      if (!jmGeo(ctx, 'mizuhiki', T.plane, W.mat(0, top - H / 2, 0.002, L, H, 1), { kind: 8 })) W.box(0, top - H, 0, L, H, 0.004, '#6a2c72', { kind: 8 });
      W.box(0, top - 0.03, 0.01, L + 0.06, 0.04, 0.03, '#2f2b2a', { kind: 8 });
      [-1, 1].forEach(function (sd) {
        W.geo(T.ball0, sd * (L / 2 - 0.06), top - H - 0.02, 0.03, 0.05, 0.05, 0.05, '#6a4a8a', { kind: 8 });
        W.geo(T.cone8, sd * (L / 2 - 0.06), top - H - 0.3, 0.03, 0.05, 0.27, 0.05, '#5a3a7a', { kind: 8 });
      });
    },
    C: function () { }
  });
  function jaMats() {
    var M = BU.mats; if (!M || M.jinja_akari || !HZ.hikari || !HZ.hikari.U) return;
    var HU = HZ.hikari.U;
    M.jinja_akari = new THREE.ShaderMaterial({
      uniforms: { uKumi: HU.uKumi, uYoru: HU.uYoru, uNuri: HU.uNuri },
      vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      vertexShader: ['#include <common>', '#include <logdepthbuf_pars_vertex>', 'attribute vec3 hikari; varying vec3 vC; varying vec3 vH; varying vec2 vUv; varying vec3 vN; varying vec3 vP;',
        'void main(){ vC = color; vH = hikari; vUv = uv; vN = normalMatrix * normal; vP = (modelViewMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);', '#include <logdepthbuf_vertex>', '}'].join('\n'),
      fragmentShader: ['#include <common>', '#include <logdepthbuf_pars_fragment>', 'uniform float uKumi[12]; uniform float uYoru; uniform float uNuri; varying vec3 vC; varying vec3 vH; varying vec2 vUv; varying vec3 vN; varying vec3 vP;',
        'void main(){', '#include <logdepthbuf_fragment>',
        '  if (uNuri > 0.5) discard;',
        '  int k = int(vH.x + 0.5); float on = (k > 0 && k < 12) ? uKumi[k] : 0.0; on *= clamp((uYoru - 0.15) / 0.7, 0.0, 1.0); if (on < 0.01) discard;',
        '  float a; if (vH.z > 24.5) a = (0.7 + 0.3 * vUv.y) * (1.0 - smoothstep(0.8, 1.0, vUv.y)) * smoothstep(0.35, 0.9, abs(dot(normalize(vN), normalize(vP)))); else if (vH.z > 23.5) { float d = length(vUv - vec2(0.5, 0.35)) * 2.0; a = 1.0 - smoothstep(0.1, 1.0, d); } else if (vH.z > 22.5) { vec2 q = abs(vUv - 0.5) * 2.0; a = 1.0 - 0.45 * smoothstep(0.2, 1.2, length(q)); } else if (vH.z > 21.5) { vec2 q = abs(vUv - 0.5) * 2.0; a = (1.0 - smoothstep(0.5, 1.0, q.x)) * (1.0 - smoothstep(0.4, 1.0, q.y)); }',
        '  else { a = 0.3 + 0.7 * pow(clamp(vUv.y, 0.0, 1.0), 1.6); a *= 0.72 + 0.28 * abs(vUv.x * 2.0 - 1.0); }',
        '  gl_FragColor = vec4(vC * a * on, 1.0); }'].join('\n')
    });
  }
  function akari(ctx, m, cl, kind) { jaMats(); if (!BU.mats || !BU.mats.jinja_akari) return; ctx.K.add(T.plane, m, col(cl), { mat: 'jinja_akari', kind: kind || 21, kumi: 5, uvLocal: [1, 1] }); }
  function teriAkari(ctx, m, cl, kind, geo) {
    jaMats(); var M = BU.mats; if (!M || !M.jinja_akari) return;
    if (!M.jinja_teri) { var t = M.jinja_akari.clone(); t.uniforms = M.jinja_akari.uniforms; t.blending = THREE.CustomBlending; t.blendEquation = THREE.AddEquation; t.blendSrc = THREE.DstColorFactor; t.blendDst = THREE.OneFactor; M.jinja_teri = t; }
    ctx.K.add(geo || T.plane, m, col(cl || '#ffc070'), { mat: 'jinja_teri', kind: kind || 23, kumi: 5, uvLocal: [1, 1] });
  }
  function mtx(x, y, z, sx, sy, rx) { return new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new V3(1, 0, 0), rx || 0), new V3(sx, sy, 1)); }
  touroku('神社の石段の灯り', {
    B: function (ctx, row) {
      var wd = row['はば'] || 3.3, x = row.x != null ? row.x : 4;
      (row['段'] || []).forEach(function (f) {
        var z0 = f[0], y0 = f[1], z1 = f[2], y1 = f[3], n = f[4], run = (z0 - z1) / n, rise = (y1 - y0) / n;
        for (var k = 0; k < n; k++) {
          var zr = z0 - k * run, yb = y0 + k * rise;
          akari(ctx, mtx(x, yb + rise / 2, zr + 0.006, wd, rise), row['色'] || '#5c4026', 21);
          if (k < n - 1) akari(ctx, mtx(x, yb + rise + 0.006, zr - 0.08, wd, 0.16, Math.PI / 2), row['ふちの色'] || '#4a3420', 21);
        }
      });
    },
    C: function () { }
  });
  touroku('神社の拝殿の灯り', {
    B: function (ctx, row) {
      var y = row['地面'], x = row.x, z = row.z, IDS = row['字'] ? [row['字'], row['字']] : null, hz = row['提灯の前'] || 2.5, hy = row['提灯の高さ'] || 3.97;
      (row['提灯'] || []).forEach(function (u) {
        var p = new V3(x + u, y + hy, z + hz); chouchin(ctx, p, 0, false, IDS);
        tsutsu(ctx, new V3(x + u, y + hy + 0.08, z + hz), new V3(x + u, y + (row['軒の高さ'] || 4.3), z + hz), 0.008, '#3a3a3a', { kind: 8 });
      });
      var L = row['長さ'] || 5.45, D = row['奥行き'] || 3.64;
      akari(ctx, mtx(x, y + 2.47, z + D / 2 + 0.04, L - 0.2, 2.5), '#8a6438', 22);
      akari(ctx, mtx(x, y + 3.8, z + D / 2 + 0.25, L - 0.2, 0.5), '#5a3a3a', 22);
      akari(ctx, mtx(x, y + 1.27, z + D / 2 + 0.4, L + 1.0, 0.9, -Math.PI / 2), '#6a4c2c', 22);
      ctx.glow(new V3(x, y + 3.43, z + D / 2 + 0.45), 0.9, '#ffe0a0', 5);
      var sz = row['賽銭箱の前'] || 4.17;
      akari(ctx, mtx(x, y + 0.72, z + sz + 0.02, 1.4, 0.7), '#a07a48', 22);
      akari(ctx, mtx(x, y + 1.03, z + sz - 0.27, 1.4, 0.7, -Math.PI / 2), '#7a5a36', 22);
      if (row['白い布']) { var hf = row['白い布']; akari(ctx, mtx(hf[0], y + 0.14, hf[1], hf[2], hf[3], -Math.PI / 2), '#8a7050', 22); }
      if (ctx.tamari) ctx.tamari(new V3(x, y - 0.27, z + D / 2 + 2.2), 3.2, '#c89a64', 5);
    },
    C: function () { }
  });
  touroku('神社の光のたまり', {
    B: function (ctx, row) {
      if (!ctx.tamari) return;
      (row['点'] || []).forEach(function (q) { var yy = (q[3] != null ? q[3] : HZ.chikei.H(q[0], q[1])) + (q[4] != null ? q[4] - 0.3 : tamariY(row)); ctx.tamari(new V3(q[0], yy, q[1]), q[2] || 3, row['色'] || '#c8a070', 5); });
    },
    C: function () { }
  });
  touroku('神社の紅白の幕', {
    B: function (ctx, row) {
      var y = row['地面'], L = row['長さ'] || 6, H = row['たけ'] || 0.7, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), n = Math.round(L / 0.45);
      for (var k = 0; k < n; k++) {
        var u = -L / 2 + L * (k + 0.5) / n, sag = 0.06 * Math.sin(k / n * Math.PI * 6);
        ctx.K.add(T.plane, W.mat(u, row['高さ'] - H / 2 - sag, 0, L / n + 0.005, H, 1), col(k % 2 ? '#f4efe6' : '#cf4a3c'), { kind: 8, mat: 'kabe2' });
      }
      W.box(0, row['高さ'] - 0.04, 0, L + 0.1, 0.06, 0.06, '#2f2b2a', { kind: 8 });
    }
  });
  touroku('神社のテント', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), L = row['長さ'] || 3.6, D = row['奥行き'] || 2.7, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      [-1, 1].forEach(function (s) { [-1, 1].forEach(function (t) { W.box(s * L / 2, 0, t * D / 2, 0.05, 2.2, 0.05, '#a9adb0', { kind: 8 }); }); });
      W.yane('切妻', 0, 2.2, 0, L, D, 0.5, row['色'] || '#f2f0ea', { noki: 0.05 });
      W.box(0, 2.0, D / 2, L, 0.22, 0.02, row['色'] || '#f2f0ea', { kind: 8 });
      if (row['字']) { if (JM.rect[row['字'].replace('moji:', '')]) hori(ctx, row['字'], Math.min(L * 0.6, 0.17 * horiTate(row['字'])), W.mat(0, 2.11, D / 2 + 0.015, 1, 1, 1), { kumi: 5 }); else ctx.moji(row['字'], Math.min(L * 0.5, 1.4), W.mat(0, 2.11, D / 2 + 0.015, 1, 1, 1)); }
      W.box(0, 0, 0.2, L * 0.7, 0.72, 0.6, '#e6e1d6', { kind: 8 });
      [-0.6, 0.6].forEach(function (u) { W.box(u, 0, -0.35, 0.4, 0.45, 0.4, '#6f8796', { kind: 8 }); });
      if (row['台の上'] === '甘酒') {
        W.box(0, 0.72, 0.2, L * 0.7 + 0.04, 0.01, 0.64, '#f6f4ee', { kind: 8 });
        W.box(0, 0.06, 0.505, L * 0.7 + 0.04, 0.66, 0.01, '#f6f4ee', { kind: 8 });
        W.box(-L * 0.22, 0.73, 0.15, 0.36, 0.08, 0.36, '#3f4143', { kind: 8 });
        W.geo(T.cyl16, -L * 0.22, 0.81, 0.15, 0.4, 0.3, 0.4, '#b8bcc0', { kind: 8 });
        W.geo(T.cyl16, -L * 0.22, 1.105, 0.15, 0.36, 0.006, 0.36, '#f4f0e4', { kind: 8, kumi: 5, tane: 0.3 });
        W.box(-L * 0.22 + 0.24, 1.1, 0.15, 0.02, 0.012, 0.3, '#8a7a5a', { kind: 8 });
        for (var c3 = 0; c3 < 3; c3++) for (var c4 = 0; c4 < 4; c4++) W.geo(T.cyl8, -0.12 + c4 * 0.09, 0.73, 0.14 + c3 * 0.08, 0.07, 0.08, 0.07, '#f6f4ee', { kind: 8 });
        for (var c5 = 0; c5 < 3; c5++) W.geo(T.cyl8, 0.3 + c5 * 0.09, 0.73, 0.04, 0.075, 0.22, 0.075, '#f6f4ee', { kind: 8 });
        for (var b5 = 0; b5 < 2; b5++) { var bx5 = L * 0.24 + b5 * 0.14; W.geo(T.cyl8, bx5, 0.73, 0.12, 0.1, 0.28, 0.1, '#2f5a3a', { kind: 8 }); W.geo(T.cone8, bx5, 1.01, 0.12, 0.1, 0.06, 0.1, '#2f5a3a', { kind: 8 }); W.geo(T.cyl8, bx5, 1.07, 0.12, 0.04, 0.08, 0.04, '#2f5a3a', { kind: 8 }); W.box(bx5, 0.83, 0.17, 0.07, 0.1, 0.005, '#f2efe6', { kind: 8 }); }
        W.geo(T.cyl16, L * 0.24 + 0.07, 0.73, 0.33, 0.1, 0.035, 0.1, '#c8352e', { kind: 8 }); W.geo(T.cyl16, L * 0.24 + 0.2, 0.73, 0.33, 0.1, 0.035, 0.1, '#c8352e', { kind: 8 });
        if (row['札']) { var fw = 0.11 * horiTate(row['札']); W.box(0, 0.36, 0.512, fw + 0.1, 0.2, 0.008, '#f8f4ea', { kind: 8 }); hori(ctx, row['札'], fw, W.mat(0, 0.46, 0.5165, 1, 1, 1), { kumi: 5 }); }
        ctx.glow(W.pt(0, 1.9, 0), 1.2, '#fff0d0', 5);
        if (ctx.tamari) ctx.tamari(W.pt(0, tamariY(row), 0.9), 3.0, '#d8b080', 5);
        if (row['紅白']) { kouhakuSen(W, -L / 2, -D / 2 + 0.03, L / 2, -D / 2 + 0.03, 1.95, 1.85); [-1, 1].forEach(function (sd) { kouhakuSen(W, sd * L / 2, -D / 2 + 0.03, sd * L / 2, D / 2 - 0.05, 1.95, 1.85); }); }
      }
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), L = row['長さ'] || 3.6, D = row['奥行き'] || 2.7, rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot);
      [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { var lx = a * L / 2, lz = b * D / 2; AT.hashira(row.x + lx * c + lz * s, row.z - lx * s + lz * c, 0.06, y, y + 2.2); }); });
      AT.kabe(row.x + s * 0.2, row.z + c * 0.2, rot, L * 0.7, 0.6, y, y + 0.72); }
  });
  var T6 = new THREE.CylinderGeometry(0.5, 0.5, 1, 6).toNonIndexed(); T6.translate(0, 0.5, 0);
  JM.E.ema_hitsuji = { kisetsu: '正月', w: 512, h: 368, kaku: function (g, w, h) {
    var F = (HZ.S && HZ.S.moji && HZ.S.moji['書体']) || {}, fm = F['明朝'] || 'serif';
    g.fillStyle = '#e4c99a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(150,110,60,0.25)'; g.lineWidth = 2; for (var k = 0; k < 9; k++) { g.beginPath(); g.moveTo(0, 20 + k * 40); g.bezierCurveTo(w * 0.3, 10 + k * 40, w * 0.6, 34 + k * 40, w, 18 + k * 40); g.stroke(); }
    g.fillStyle = '#d4402e'; g.beginPath(); g.arc(w * 0.73, h * 0.3, 52, 0, 6.2832); g.fill();
    var cx = w * 0.36, cy = h * 0.56;
    g.fillStyle = '#4a3a30'; [[-62, 70], [-26, 76], [26, 76], [60, 70]].forEach(function (q) { g.fillRect(cx + q[0] - 7, cy + 30, 14, q[1] - 22); });
    g.fillStyle = '#fbf8f0'; g.strokeStyle = '#b8a890'; g.lineWidth = 3;
    [[-70, 0, 38], [-35, -26, 40], [5, -30, 42], [45, -22, 40], [75, 4, 36], [50, 32, 38], [10, 38, 40], [-30, 36, 40], [-60, 26, 36], [0, 4, 52]].forEach(function (q) { g.beginPath(); g.arc(cx + q[0], cy + q[1], q[2], 0, 6.2832); g.fill(); g.stroke(); });
    g.fillStyle = '#fbf8f0'; [[0, 4, 50], [-30, 0, 36], [30, 0, 36]].forEach(function (q) { g.beginPath(); g.arc(cx + q[0], cy + q[1], q[2], 0, 6.2832); g.fill(); });
    var fx = cx - 96, fy = cy - 12;
    g.fillStyle = '#5a4638'; g.beginPath(); g.ellipse(fx, fy, 30, 38, -0.2, 0, 6.2832); g.fill();
    g.beginPath(); g.ellipse(fx + 24, fy - 30, 22, 10, -0.5, 0, 6.2832); g.fill(); g.beginPath(); g.ellipse(fx - 26, fy - 26, 20, 9, 0.6, 0, 6.2832); g.fill();
    g.fillStyle = '#fbf8f0'; [[-6, -46, 20], [12, -48, 18], [-20, -40, 16]].forEach(function (q) { g.beginPath(); g.arc(fx + q[0], fy + q[1], q[2], 0, 6.2832); g.fill(); });
    g.fillStyle = '#fbf8f0'; [[-11, -6], [11, -6]].forEach(function (q) { g.beginPath(); g.arc(fx + q[0], fy + q[1], 6, 0, 6.2832); g.fill(); });
    g.fillStyle = '#1e1a18'; [[-11, -5], [11, -5]].forEach(function (q) { g.beginPath(); g.arc(fx + q[0], fy + q[1], 3.2, 0, 6.2832); g.fill(); });
    g.fillStyle = '#e8a0a0'; g.beginPath(); g.ellipse(fx, fy + 18, 9, 5, 0, 0, 6.2832); g.fill();
    g.fillStyle = '#1e1a18'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 150px ' + fm; g.fillText('未', w * 0.78, h * 0.66);
    g.strokeStyle = '#8a6a40'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  } };
  touroku('神社の門松', {
    setsumei: '門松(初詣)。"大きさ"・"向き"(竹の切り口が向く方)',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), s = row['大きさ'] || 1, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row);
      W.geo(T.cyl16, 0, 0, 0, 0.74 * s, 0.6 * s, 0.74 * s, '#c9b27a', { kind: 8 });
      for (var k = 0; k < 12; k++) { var a = k / 12 * Math.PI * 2; W.box(Math.sin(a) * 0.368 * s, 0, Math.cos(a) * 0.368 * s, 0.012, 0.6 * s, 0.012, '#a89058', { kind: 8, rot: a }); }
      [0.08, 0.3, 0.5].forEach(function (h) { W.geo(T.cyl16, 0, h * s, 0, 0.755 * s, 0.035 * s, 0.755 * s, '#4f4028', { kind: 8 }); });
      W.geo(T.cyl16, 0, 0.6 * s, 0, 0.7 * s, 0.02 * s, 0.7 * s, '#6a5a3e', { kind: 8 });
      [[0, -0.07, 1.8], [-0.13, 0.08, 1.5], [0.13, 0.08, 1.3]].forEach(function (t) {
        var bx = t[0] * s, bz = t[1] * s, top = t[2] * s, r = 0.075 * s;
        W.geo(T.cyl16, bx, 0.6 * s, bz, r * 2, top - 0.6 * s - 0.06 * s, r * 2, '#5f8f4a', { kind: 8 });
        [0.95, 1.3].forEach(function (nh) { if (nh * s < top - 0.15 * s) W.geo(T.cyl16, bx, nh * s, bz, r * 2.12, 0.02 * s, r * 2.12, '#4f7a3e', { kind: 8 }); });
        obox(ctx, W, bx, top - 0.06 * s, bz + 0.012 * s, r * 2, 0.012, r * 2.9, 0.82, 0, 0, '#e2dcb0', { kind: 8 });
        W.geo(T.cone8, bx, top - 0.2 * s, bz - 0.01, r * 2, 0.16 * s, r * 2, '#5f8f4a', { kind: 8 });
      });
      for (var m = 0; m < 9; m++) { var a2 = m / 9 * Math.PI * 2 + R() * 0.3, d = (0.22 + R() * 0.12) * s; W.geo(T.ball0, Math.sin(a2) * d, (0.72 + R() * 0.2) * s, Math.cos(a2) * d, (0.34 + R() * 0.1) * s, (0.2 + R() * 0.08) * s, (0.3 + R() * 0.1) * s, m % 2 ? '#2f5a32' : '#3a6a3a', { kind: 8, rot: R() * 3 }); }
      tsutsu(ctx, W.pt(-0.2 * s, 0.75 * s, 0.1 * s), W.pt(-0.42 * s, 1.35 * s, 0.18 * s), 0.008 * s, '#4a3a2c', { kind: 8 });
      for (var u = 0; u < 6; u++) { var tt = 0.3 + u * 0.13; W.geo(T.ball0, (-0.2 - 0.22 * tt) * s, (0.75 + 0.6 * tt) * s, (0.1 + 0.08 * tt + 0.025) * s, 0.045 * s, 0.045 * s, 0.045 * s, u % 2 ? '#e86a8a' : '#f4f0f0', { kind: 8 }); }
      for (var n = 0; n < 10; n++) W.geo(T.ball0, (0.22 + (R() - 0.5) * 0.12) * s, (0.9 + R() * 0.12) * s, (0.2 + (R() - 0.5) * 0.08) * s, 0.035 * s, 0.035 * s, 0.035 * s, '#d4282a', { kind: 8 });
      [[-0.18, '#f2eee4'], [0.06, '#b26aa0']].forEach(function (q) { W.geo(T.ball, q[0] * s, 0.68 * s, 0.26 * s, 0.2 * s, 0.13 * s, 0.2 * s, q[1], { kind: 8 }); W.geo(T.ball0, q[0] * s, 0.66 * s, 0.26 * s, 0.26 * s, 0.08 * s, 0.26 * s, '#4f7a4a', { kind: 8 }); });
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), s = row['大きさ'] || 1; AT.hashira(row.x, row.z, 0.4 * s, y, y + 1.8 * s); }
  });
  touroku('神社のかがり火', {
    setsumei: 'かがり火(初詣)。夜は灯る',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row), hk = 1.05;
      for (var k = 0; k < 3; k++) { var a = k / 3 * Math.PI * 2; tsutsu(ctx, W.pt(Math.sin(a) * 0.42, 0, Math.cos(a) * 0.42), W.pt(-Math.sin(a) * 0.1, hk + 0.05, -Math.cos(a) * 0.1), 0.022, '#2a2826', { kind: 8 }); }
      W.geo(T.cyl8, 0, hk * 0.45, 0, 0.5, 0.03, 0.5, '#2a2826', { kind: 8 });
      for (var b = 0; b < 10; b++) { var a2 = b / 10 * Math.PI * 2; tsutsu(ctx, W.pt(Math.sin(a2) * 0.2, hk, Math.cos(a2) * 0.2), W.pt(Math.sin(a2) * 0.3, hk + 0.32, Math.cos(a2) * 0.3), 0.012, '#24211f', { kind: 8 }); }
      W.geo(T.cyl16, 0, hk + 0.3, 0, 0.62, 0.03, 0.62, '#24211f', { kind: 8 }); W.geo(T.cyl16, 0, hk - 0.02, 0, 0.42, 0.04, 0.42, '#24211f', { kind: 8 });
      for (var m = 0; m < 7; m++) { var a3 = m / 7 * Math.PI * 2 + R() * 0.3; tsutsu(ctx, W.pt(Math.sin(a3) * 0.2, hk + 0.05, Math.cos(a3) * 0.2), W.pt(-Math.sin(a3) * 0.04, hk + 0.45, -Math.cos(a3) * 0.04), 0.035, m % 2 ? '#3a2a20' : '#6a4a30', { kind: 8 }); }
      W.geo(T.cone8, 0, hk + 0.24, 0, 0.5, 0.32, 0.5, '#e8662a', { kind: 8, kumi: 5, tane: 0.4 });
      for (var f = 0; f < 9; f++) {
        var a4 = f / 9 * Math.PI * 2 + R() * 0.4, rr = 0.08 + R() * 0.1, fh = 0.28 + R() * 0.42, fr = 0.09 + R() * 0.07;
        W.geo(T.cone8, Math.sin(a4) * rr, hk + 0.28, Math.cos(a4) * rr, fr, fh, fr, f % 3 ? '#f58a2c' : '#ffb03a', { kind: 8, kumi: 5, tane: 0.4, rx: Math.cos(a4) * (0.15 + R() * 0.25), rz: -Math.sin(a4) * (0.15 + R() * 0.25) });
      }
      W.geo(T.cone8, 0.02, hk + 0.3, 0, 0.2, 0.72, 0.2, '#ffc84a', { kind: 8, kumi: 5, tane: 0.4, rz: 0.08 });
      W.geo(T.cone8, -0.02, hk + 0.32, 0.01, 0.12, 0.45, 0.12, '#fff0a8', { kind: 8, kumi: 5, tane: 0.4 });
      for (var sp = 0; sp < 6; sp++) W.geo(T.ball0, (R() - 0.5) * 0.5, hk + 0.9 + R() * 0.6, (R() - 0.5) * 0.5, 0.025, 0.025, 0.025, '#ffd070', { kind: 8, kumi: 5 });
      ctx.glow(W.pt(0, hk + 0.55, 0), 2.6, '#ffaa55', 5);
      if (ctx.tamari) ctx.tamari(W.pt(0, tamariY(row), 0), 4.4, '#e88a3e', 5);
      ctx.glow(W.pt(0, hk + 0.4, 0), 1.2, '#ffe0a0', 5);
      var bk = (row['バケツ'] || 1) * 0.62;
      W.geo(T.cyl8, bk, 0, 0.3, 0.26, 0.28, 0.26, '#c8352e', { kind: 8 }); W.geo(T.cyl8, bk, 0.27, 0.3, 0.22, 0.006, 0.22, '#5a8aa0', { kind: 8 });
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.hashira(row.x, row.z, 0.48, y, y + 1.9); }
  });
  touroku('神社の立て札', {
    setsumei: '初詣の立て札(謹賀新年・列の案内・最後尾など)',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), P = row['板'] || [1.2, 0.5], lo = row['下'] != null ? row['下'] : 0.8, ashi = row['あし'] || 2;
      var cy = lo + P[1] / 2, wk = row['わく'] || '#6b5440';
      if (ashi === 1) { W.geo(T.cyl8, 0, 0, -0.03, 0.05, lo + P[1] * 0.6, 0.05, '#b8bcc0', { kind: 8 }); W.geo(T.cyl16, 0, 0, -0.03, 0.36, 0.05, 0.36, '#3a3a3a', { kind: 8 }); }
      else [-1, 1].forEach(function (sd) { W.box(sd * (P[0] / 2 - 0.06), 0, -0.04, 0.07, lo + P[1] + 0.05, 0.07, IRO.ki2, { kind: 8 }); });
      W.box(0, lo - 0.03, 0, P[0] + 0.06, P[1] + 0.06, 0.04, wk, { kind: 8 });
      W.box(0, lo, 0.02, P[0], P[1], 0.008, row['色'] || '#f8f4ea', { kind: 8 });
      if (row['屋根']) W.yane('切妻', 0, lo + P[1] + 0.03, 0, P[0] + 0.1, 0.22, 0.12, IRO.ki2, { noki: 0.05 });
      var teri = !!row['夜は照り返し'];
      (row['字'] || []).forEach(function (q) { var w = Math.min(P[0] * 0.94, q[1] * horiTate(q[0])); hori(ctx, q[0], w, W.mat(0, cy + (q[2] || 0), 0.0245, 1, 1, 1), { kumi: teri ? 0 : 5 }); });
      if (teri) {
        teriAkari(ctx, W.mat(0, cy, 0.03, P[0], P[1], 1), row['照り返しの色']);
        if (row['提灯']) { var sd2 = row['提灯'] > 0 ? 1 : -1, px = sd2 * (P[0] / 2 + 0.05); W.box(px + sd2 * 0.12, lo + P[1] + 0.02, 0.0, 0.3, 0.03, 0.03, '#3a3026', { kind: 8 }); chouchin(ctx, W.pt(px + sd2 * 0.24, lo + P[1] + 0.02, 0.0), BU.muki(row['向き']), false, null); }
      }
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), P = row['板'] || [1.2, 0.5]; if ((row['あし'] || 2) === 1) AT.hashira(row.x, row.z, 0.2, y, y + 1.5); else AT.kabe(row.x, row.z, BU.muki(row['向き']), P[0] + 0.1, 0.15, y, y + (row['下'] || 0.8) + P[1]); }
  });
  touroku('神社の列のロープ', {
    setsumei: '初詣の列のロープ(人の代わりに 列があることを見せる)',
    B: function (ctx, row) {
      var hh = row['高さ'] || 0.85, kan = row['間'] || 1.6, prev = null;
      eachSeg(row['線'], function (a, b, L) {
        var n = Math.max(1, Math.round(L / kan));
        for (var k = prev ? 1 : 0; k <= n; k++) {
          var x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n, yg = senY(row, x, z), top = new V3(x, yg + hh, z);
          tsutsu(ctx, new V3(x, yg, z), top, 0.022, '#c8ccd0', { kind: 8 });
          ctx.K.add(T.cyl16, new THREE.Matrix4().compose(new V3(x, yg, z), new THREE.Quaternion(), new V3(0.3, 0.04, 0.3)), col('#3a3a3a'), { kind: 8 });
          ctx.K.add(T.ball0, new THREE.Matrix4().compose(top, new THREE.Quaternion(), new V3(0.06, 0.06, 0.06)), col('#c8ccd0'), { kind: 8 });
          if (prev) {
            var NS = 8, last = prev;
            for (var j = 1; j <= NS; j++) { var t = j / NS, p = new V3().lerpVectors(prev, top, t); p.y -= 0.12 * 4 * t * (1 - t) + 0.03; if (j === 1) last = prev.clone().setY(prev.y - 0.03); tsutsu(ctx, last, p, 0.014, j % 2 ? '#c8352e' : '#f4f0e8', { kind: 8 }); last = p; }
          }
          prev = top;
        }
      });
    },
    C: function () { },
    atari: function (row, AT) { var kan = row['間'] || 1.6; eachSeg(row['線'], function (a, b, L) { var n = Math.max(1, Math.round(L / kan)); for (var k = 0; k <= n; k++) { var x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n, yg = senY(row, x, z); AT.hashira(x, z, 0.15, yg, yg + 0.9); } }); }
  });
  touroku('神社の賽銭の白布', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), L = row['長さ'] || 3, D = row['奥行き'] || 1.3, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row);
      [-1, 1].forEach(function (sd) { W.box(0, 0, sd * D / 2, L + 0.1, 0.16, 0.08, IRO.ki2, { kind: 8 }); W.box(sd * L / 2, 0, 0, 0.08, 0.16, D, IRO.ki2, { kind: 8 }); });
      W.box(0, 0.1, 0, L - 0.02, 0.012, D - 0.04, '#f6f4ee', { kind: 8 });
      for (var k = 0; k < 7; k++) W.box((R() - 0.5) * (L - 0.3), 0.112, (R() - 0.5) * 0.06, 0.05, 0.004, D - 0.1, '#e6e2d8', { kind: 8 });
      for (var c = 0; c < 22; c++) W.geo(T.cyl8, (R() - 0.5) * (L - 0.4), 0.113, (R() - 0.5) * (D - 0.3), 0.024, 0.003, 0.024, R() < 0.6 ? '#b8b4a8' : '#c9a54e', { kind: 8 });
    },
    C: function () { }
  });
  touroku('神社の古札納所', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'] || 1.3, D = 0.8;
      [-1, 1].forEach(function (sd) { [-1, 1].forEach(function (t) { W.box(sd * (L / 2 - 0.05), 0, t * (D / 2 - 0.05), 0.08, 1.75, 0.08, IRO.ki2, { kind: 8 }); }); });
      W.box(0, 0.3, 0, L, 0.62, D, IRO.ki, { kind: 8, moyou: '板張り' });
      W.box(0, 0.92, -0.05, L, 0.05, D - 0.1, IRO.ki2, { kind: 8 });
      W.men('f', D / 2 + 0.002, 0, 0.62, L - 0.2, 0.26, '#2a2420', { kind: 8 });
      [[-0.3, '#f4f0e4'], [-0.1, '#f0e8d4'], [0.12, '#c8352e'], [0.3, '#f4f0e4']].forEach(function (q, i) { obox(ctx, W, q[0], 0.86, D / 2 - 0.12, 0.12, 0.2, 0.02, -0.3, 0.2 * (i - 1.5), 0, q[1], { kind: 8 }); });
      W.yane('切妻', 0, 1.75, 0, L + 0.1, D + 0.1, 0.32, IRO.dou2, { noki: 0.12 });
      shimenawa(ctx, W.pt(-L / 2 + 0.05, 1.62, D / 2 + 0.03), W.pt(L / 2 - 0.05, 1.62, D / 2 + 0.03), 0.1, 0.02, 0.035, 3, null, false);
      if (row['字']) { var tw = 0.13; W.box(L / 2 - 0.12, 1.0, D / 2 + 0.04, tw + 0.04, 0.6, 0.02, '#f8f4ea', { kind: 8 }); hori(ctx, row['字'], tw, W.mat(L / 2 - 0.12, 1.3, D / 2 + 0.052, 1, 1, 1)); }
      if (row['説明']) { var sw = Math.min(0.75, 0.05 * horiTate(row['説明'])); W.box(-0.12, 1.12, D / 2 + 0.04, sw + 0.06, 0.1, 0.012, '#f8f4ea', { kind: 8 }); hori(ctx, row['説明'], sw, W.mat(-0.12, 1.17, D / 2 + 0.047, 1, 1, 1)); }
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), (row['長さ'] || 1.3) + 0.1, 0.9, y, y + 1.9); }
  });
  touroku('神社の鏡餅の台', {
    B: function (ctx, row) {
      var y = row['地面'] != null ? row['地面'] : BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), th = 0.75;
      [-1, 1].forEach(function (sd) { [-1, 1].forEach(function (t) { W.box(sd * 0.42, 0, t * 0.2, 0.05, th, 0.05, IRO.ki, { kind: 8 }); }); });
      W.box(0, th, 0, 0.96, 0.03, 0.5, IRO.ki, { kind: 8 });
      W.box(0, th + 0.03, 0, 1.0, 0.006, 0.54, '#f8f6f0', { kind: 8 }); W.box(0, th - 0.22, 0.27, 1.0, 0.25, 0.006, '#f8f6f0', { kind: 8 });
      var b = th + 0.036;
      W.box(0, b, 0, 0.2, 0.12, 0.2, '#e3cd9e', { kind: 8 }); W.men('f', 0.101, 0, b + 0.03, 0.08, 0.05, '#b89a6a', { kind: 8 });
      W.box(0, b + 0.12, 0, 0.32, 0.02, 0.32, '#e8d4a8', { kind: 8 }); W.box(0, b + 0.14, 0, 0.32, 0.03, 0.01, '#e3cd9e', { kind: 8 });
      W.box(0, b + 0.142, 0.01, 0.3, 0.003, 0.3, '#fbfaf6', { kind: 8, rot: 0.785 });
      [-1, 1].forEach(function (sd) { obox(ctx, W, sd * 0.1, b + 0.15, 0.06, 0.16, 0.004, 0.06, 0, sd * 0.5, sd * 0.25, '#3f6a3a', { kind: 8 }); });
      W.geo(T.ball, 0, b + 0.18, 0, 0.27, 0.1, 0.27, '#fbf8f0', { kind: 8 }); W.geo(T.ball, 0, b + 0.255, 0, 0.21, 0.085, 0.21, '#fbf8f0', { kind: 8 });
      W.geo(T.ball, 0, b + 0.33, 0, 0.085, 0.08, 0.085, '#f08a24', { kind: 8 }); W.geo(T.ball0, 0.02, b + 0.37, 0.01, 0.05, 0.015, 0.03, '#3f6a3a', { kind: 8 });
      [-1, 1].forEach(function (sd) {
        W.geo(T.cyl8, sd * 0.38, b, -0.08, 0.08, 0.16, 0.08, '#f4f2ec', { kind: 8 }); for (var k = 0; k < 4; k++) W.geo(T.ball0, sd * 0.38 + (k - 1.5) * 0.03, b + 0.22 + (k % 2) * 0.05, -0.08, 0.09, 0.12, 0.05, '#2f5a32', { kind: 8 });
        W.geo(T.cyl8, sd * 0.24, b, 0.12, 0.07, 0.14, 0.07, '#f4f2ec', { kind: 8 }); W.geo(T.cyl8, sd * 0.24, b + 0.14, 0.12, 0.03, 0.05, 0.03, '#f4f2ec', { kind: 8 });
      });
    },
    C: function () { },
    atari: function (row, AT) { var y = row['地面'] != null ? row['地面'] : BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.0, 0.5, y, y + 0.8); }
  });
  touroku('神社の大絵馬', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), bw = row['はば'] || 1.8, bh = bw * 0.72, lo = 0.75;
      [-1, 1].forEach(function (sd) { W.box(sd * (bw / 2 + 0.06), 0, -0.04, 0.1, lo + bh + 0.35, 0.1, IRO.ki2, { kind: 8 }); });
      W.K.add(EMA, W.mat(0, lo, -0.02, bw, bw, 0.05), col('#c9a874'), { kind: 8 });
      if (!jmGeo(ctx, 'ema_hitsuji', T.plane, W.mat(0, lo + bw * 0.25, 0.006, bw * 0.92, bw * 0.46, 1), { kind: 8 })) W.box(0, lo + 0.05, 0.005, bw * 0.9, bw * 0.4, 0.005, '#e4c99a', { kind: 8 });
      W.box(0, lo + bw * 0.6, 0.01, 0.05, 0.12, 0.01, '#c8352e', { kind: 8 });
      W.yane('切妻', 0, lo + bh + 0.35, -0.04, bw + 0.3, 0.4, 0.22, IRO.dou2, { noki: 0.08 });
      W.box(0, lo + bh + 0.3, -0.04, bw + 0.24, 0.06, 0.12, IRO.ki2, { kind: 8 });
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), bw = row['はば'] || 1.8; AT.kabe(row.x, row.z, BU.muki(row['向き']), bw + 0.3, 0.2, y, y + 2.4); }
  });
  touroku('神社のおみくじ台', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), th = 0.78;
      [-1, 1].forEach(function (sd) { [-1, 1].forEach(function (t) { W.box(sd * 0.55, 0, t * 0.22, 0.05, th, 0.05, '#8a8e92', { kind: 8 }); }); });
      W.box(0, th, 0, 1.24, 0.03, 0.56, '#e6e1d6', { kind: 8 });
      W.box(0, th + 0.03, 0, 1.28, 0.006, 0.6, '#f8f6f0', { kind: 8 });
      kouhakuSen(W, -0.645, 0.305, 0.645, 0.305, th + 0.03, th - 0.02); [-1, 1].forEach(function (sd) { kouhakuSen(W, sd * 0.645, 0.305, sd * 0.645, -0.305, th + 0.03, th - 0.02); });
      var b = th + 0.036;
      [[-0.42, 0.06, 0.3], [-0.22, 0.1, -0.2]].forEach(function (q) {
        W.geo(T6, q[0], b, q[1], 0.13, 0.34, 0.13, '#b8865a', { kind: 8, rot: q[2] });
        W.geo(T6, q[0], b + 0.34, q[1], 0.135, 0.02, 0.135, '#2a2420', { kind: 8, rot: q[2] });
        W.geo(T6, q[0], b + 0.1, q[1], 0.136, 0.03, 0.136, '#c8352e', { kind: 8, rot: q[2] });
      });
      W.box(0.18, b, -0.12, 0.6, 0.42, 0.22, '#9c7a54', { kind: 8 });
      for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++) { W.box(-0.075 + c * 0.1 + 0.03, b + 0.03 + r * 0.1, -0.008, 0.088, 0.085, 0.004, '#b08c62', { kind: 8 }); W.box(-0.075 + c * 0.1 + 0.03, b + 0.065 + r * 0.1, -0.005, 0.02, 0.012, 0.006, '#e8e0c8', { kind: 8 }); }
      W.box(0.42, b, 0.14, 0.22, 0.16, 0.18, '#8a6a4a', { kind: 8 }); W.box(0.42, b + 0.16, 0.14, 0.14, 0.004, 0.02, '#1e1a18', { kind: 8 });
      if (row['値段']) { var pw = 0.2; W.box(0.42, b + 0.04, 0.232, pw + 0.02, 0.06, 0.004, '#f8f4ea', { kind: 8 }); hori(ctx, row['値段'], pw, W.mat(0.42, b + 0.07, 0.2345, 1, 1, 1)); }
      if (row['字']) { var fw = 0.09 * horiTate(row['字']); W.box(-0.3, b + 0.38, 0.0, 0.03, 0.42, 0.03, IRO.ki2, { kind: 8 }); W.box(-0.3, b + 0.78, 0.0, fw + 0.06, 0.14, 0.02, '#6b5440', { kind: 8 }); hori(ctx, row['字'], fw, W.mat(-0.3, b + 0.85, 0.0115, 1, 1, 1)); }
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.3, 0.6, y, y + 0.9); }
  });
  var TASU = {
    '神社の灯籠': function (ctx, row) {
      var s = row['大きさ'] || 1, W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), R = rnd(row), R8 = Math.PI / 8;
      [1, -1].forEach(function (f) {
        [-0.05, 0.05].forEach(function (dx) { W.box(dx * s, 1.38 * s, f * 0.229 * s, 0.012, 0.22 * s, 0.006, '#3e3a36', { kind: 8 }); });
        W.box(0, 1.485 * s, f * 0.229 * s, 0.2 * s, 0.012, 0.006, '#3e3a36', { kind: 8 });
      });
      for (var k = 0; k < 8; k++) { var th = k * Math.PI / 4 + R8; W.geo(T.ball0, 0.47 * s * Math.sin(th), 1.775 * s, 0.47 * s * Math.cos(th), 0.075 * s, 0.085 * s, 0.075 * s, IRO.ishi2, { kind: 8 }); }
      W.geo(T.cyl8, 0, 0.86 * s, 0, 0.33 * s, 0.05 * s, 0.33 * s, IRO.ishi, { kind: 8, rot: R8 });
      W.geo(T.cyl8, 0, 1.97 * s, 0, 0.17 * s, 0.04 * s, 0.17 * s, IRO.ishi, { kind: 8, rot: R8 });
      horiH(ctx, 'moji:jinja_kentou', 0.23 * s, W, 0, 0.55 * s, 0.142 * s, 0);
      koke(W, 0, 0.142 * s, 0, 0.42 * s, 0.42 * s, 5, R); koke(W, 0, 0.322 * s, 0, 0.24 * s, 0.24 * s, 3, R); koke(W, 0, 0.006, 0, 0.5 * s, 0.5 * s, 5, R);
      W.men('f', 0.475 * s + 0.002, 0.25 * s, 0.0, 0.18 * s, 0.13 * s, '#8a8579', { kind: 8 });
    },
    '神社の狛犬': function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), R = rnd(row), b = 1.18, c2 = '#cfc9bc';
      horiH(ctx, 'moji:jinja_hounou', 0.15, W, 0, 0.7, 0.513, 0);
      horiH(ctx, 'moji:jinja_ujiko', 0.06, W, 0, 0.47, 0.513, 0);
      [[0.25, 0.98, -0.12], [-0.25, 0.98, -0.12], [0.3, 0.78, -0.2], [-0.3, 0.78, -0.2], [0.16, 1.12, -0.16], [-0.16, 1.12, -0.16], [0, 0.7, -0.42], [0.2, 0.55, -0.4], [-0.2, 0.55, -0.4]].forEach(function (q) {
        W.geo(T.ball0, q[0], b + q[1], q[2], 0.11, 0.1, 0.09, c2, { kind: 8 });
      });
      [-1, 1].forEach(function (s2) { W.geo(T.cone8, s2 * 0.22, b + 0.98, 0.06, 0.08, 0.12, 0.06, '#c3bcae', { kind: 8, rz: -s2 * 0.9 }); });
      if (row['口'] === 'あ') { W.box(0, b + 0.755, 0.385, 0.15, 0.022, 0.03, '#e2ddd2', { kind: 8 }); W.geo(T.ball, 0.17, b + 0.07, 0.36, 0.15, 0.15, 0.15, c2, { kind: 8 }); }
      koke(W, 0, 0.283, 0, 0.5, 0.6, 6, R); koke(W, 0, 1.081, 0, 0.44, 0.53, 3, R); koke(W, 0, 0.006, 0, 0.56, 0.66, 5, R);
      W.men('f', 0.512, -0.3, 0.3, 0.12, 0.6, '#a9a395', { kind: 8 });
    },
    '神社のご神木': function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), s = row['大きさ'] || 1, W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row);
      var rAt = function (h) { return (0.725 - 0.203 * h / 8.5) * s; };
      for (var k = 0; k < 10; k++) {
        var a = k / 10 * Math.PI * 2 + R() * 0.3, h0 = 0.4 + R() * 0.6, h1 = 4.5 + R() * 2.5;
        tsutsu(ctx, W.pt(Math.cos(a) * rAt(h0), h0, Math.sin(a) * rAt(h0)), W.pt(Math.cos(a) * rAt(h1), h1, Math.sin(a) * rAt(h1)), 0.055 * s, k % 2 ? '#55443a' : '#77634f', { kind: 8 });
      }
      for (var j = 0; j < 7; j++) {
        var b = j / 7 * Math.PI * 2 + R() * 0.4, L2 = (1.4 + R() * 0.6) * s;
        tsutsu(ctx, W.pt(Math.cos(b) * 0.6 * s, 0.6, Math.sin(b) * 0.6 * s), W.pt(Math.cos(b) * L2, -0.06, Math.sin(b) * L2), 0.19 * s, '#5d4c40', { kind: 8 }, T.cone8);
      }
      var DO = ['#c9bda2', '#b5a585', '#a08f70', '#8a7a5e'];
      for (var L3 = 0; L3 < 4; L3++) { var rad = (1.85 - L3 * 0.38) * s; for (var b3 = 0; b3 < 11; b3++) { var a4 = b3 / 11 * Math.PI * 2 + R() * 0.5, d4 = rad * (0.45 + R() * 0.2); maru(W, Math.cos(a4) * d4, 0.006 + L3 * 0.0002, Math.sin(a4) * d4, rad * (0.5 + R() * 0.2), rad * (0.45 + R() * 0.2), R() * 6, DO[L3], b3); } }
      for (var m4 = 0; m4 < 22; m4++) { var a5 = R() * 6.28, d5 = (0.72 + R() * 0.45) * s, s5 = 0.04 + R() * 0.07; maru(W, Math.cos(a5) * d5, 0.0069, Math.sin(a5) * d5, s5 * (1 + R() * 0.8), s5, R() * 6, KOKE[(R() * 4) | 0], m4); }
      for (var m5 = 0; m5 < 30; m5++) { var a6 = R() * 6.28, d6 = (0.7 + R() * 1.1) * s; ochiba(W, Math.cos(a6) * d6, 0.0072, Math.sin(a6) * d6, R); }
      var ry = 2.2 * s, rr = rAt(ry) + 0.05, n = 28, prev = null;
      for (var q = 0; q <= n; q++) { var t = q / n * Math.PI * 2, p = W.pt(Math.cos(t) * rr, ry + 0.04 * Math.sin(t * 2), Math.sin(t) * rr); if (prev) tsutsu(ctx, prev, p, 0.1, IRO.nawa, { kind: 8 }); prev = p; }
      prev = null;
      for (q = 0; q <= n * 2; q++) { var t2 = q / (n * 2) * Math.PI * 2, o = Math.sin(t2 * 22) * 0.07, p2 = W.pt(Math.cos(t2) * (rr + 0.04), ry + 0.04 * Math.sin(t2 * 2) + Math.cos(t2 * 22) * 0.07, Math.sin(t2) * (rr + 0.04)); if (prev) tsutsu(ctx, prev, p2, 0.04, '#c7a95c', { kind: 8 }); prev = p2; }
      for (q = 0; q < 8; q++) { var a3 = q / 8 * Math.PI * 2 + 0.2; shide(ctx, W.pt(Math.cos(a3) * (rr + 0.12), ry - 0.08, Math.sin(a3) * (rr + 0.12)), -a3 + Math.PI / 2, 0.3); }
      var W2 = ctx.waku(row.x + 2.1, y, row.z + 0.9, Math.PI / 2);
      W2.box(0, 0, 0, 0.07, 1.05, 0.07, IRO.ki2, { kind: 8 });
      W2.box(0, 0.56, 0.045, 0.2, 0.5, 0.025, '#efe6cc', { kind: 8 });
      W2.box(0, 1.05, 0.04, 0.28, 0.03, 0.12, IRO.ki2, { kind: 8 });
      hori(ctx, 'moji:jinja_shinboku', 0.12, W2.mat(0, 0.81, 0.0585, 1, 1, 1));
    },
    '神社のおみくじ結び': function (ctx, row) {
      var L = row['長さ'] || 1.8, W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), R = rnd(row);
      W.box(0, 1.7, 0, L + 0.3, 0.07, 0.12, IRO.ki2, { kind: 8 });
      W.yane('切妻', 0, 1.77, 0, L + 0.2, 0.42, 0.16, IRO.dou2, { noki: 0.08 });
      [1.4, 1.1, 0.8].forEach(function (ry) { W.box(0, ry, 0, L, 0.02, 0.02, '#8c8a86', { kind: 8 }); });
      var NM = sho() ? 40 : 26, SK = sho() ? 0.04 : 0.2;
      [1.55, 1.4, 1.25, 1.1, 0.95, 0.8].forEach(function (ry) {
        for (var i = 0; i < NM; i++) {
          if (R() < SK) continue;
          var u = -L / 2 + 0.07 + (L - 0.14) * (i + R() * 0.6) / NM, zz = (R() - 0.5) * 0.03;
          W.box(u, ry - 0.025, zz, 0.03, 0.055, 0.028, R() < 0.9 ? '#f7f3ea' : '#efe3c4', { kind: 8 });
          obox(ctx, W, u + 0.012, ry - 0.02, zz, 0.022, 0.06 + R() * 0.03, 0.004, (R() - 0.5) * 0.4, R() * 3, (R() - 0.5) * 0.5, '#f4efe2', { kind: 8 });
        }
      });
      var sx = L / 2 + 0.38;
      W.box(sx, 0, 0, 0.06, 1.3, 0.06, IRO.ki2, { kind: 8 });
      var w2 = 0.08 * horiTate('moji:jinja_musubi');
      W.box(sx, 1.12, 0.04, w2 + 0.06, 0.14, 0.025, '#6b5440', { kind: 8 });
      hori(ctx, 'moji:jinja_musubi', w2, W.mat(sx, 1.19, 0.0535, 1, 1, 1));
    },
    '神社の掲示板': function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      W.men('f', 0.034, 0, 1.635, 1.1, 0.1, '#2f4f3a', { kind: 8 });
      horiH(ctx, 'moji:jinja_oshirase', 0.08, W, 0, 1.685, 0.036, 0);
      [[-0.32, 1.6], [0.1, 1.61], [0.35, 1.3], [-0.15, 1.16]].forEach(function (q) { W.box(q[0], q[1], 0.04, 0.02, 0.02, 0.01, '#c23a2e', { kind: 8 }); });
    },
    '神社の社号標': function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), R = rnd(row);
      koke(W, 0, 0.152, 0, 0.42, 0.42, 7, R); koke(W, 0, 0.372, 0, 0.3, 0.3, 4, R);
      W.men('f', 0.212, 0.12, 0.4, 0.08, 0.7, '#a8a294', { kind: 8 });
    },
    '神社の玉垣': function (ctx, row) {
      var R = rnd(row);
      eachSeg(row['線'], function (a, b, L, ang) {
        var y = senY(row, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), W = ctx.waku((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, ang);
        for (var i = 0; i < L / 1.2; i++) if (R() < 0.6) koke(W, -L / 2 + R() * L, 0.034, (R() < 0.5 ? -1 : 1) * 0.11, 0.25, 0.04, 3, R);
      });
    },
    '神社の参道': function (ctx, row) {
      var w = row['はば'] || 2.4, j = row['砂利'] || 0.9, R = rnd(row);
      var ISHI = ['#bdb6a6', '#c4bdad', '#b3ac9c', '#c9c2b2', '#aea798', '#b8b2a3'], JA = ['#e4dfd2', '#c9c2b2', '#d8d2c2', '#aaa497', '#efebe0'];
      eachSeg(row['線'], function (a, b, L, ang) {
        var y = senY(row, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), W = ctx.waku((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, ang), x = -L / 2;
        while (x < L / 2 - 0.05) {
          var len = Math.min(L / 2 - x, 0.42 + R() * 0.3), nn = R() < 0.55 ? 3 : 2, cuts = [0], z0 = -w / 2 + 0.02;
          for (var c = 1; c < nn; c++) cuts.push(c / nn + (R() - 0.5) * 0.18);
          cuts.push(1);
          for (c = 0; c < nn; c++) {
            var za = z0 + (w - 0.04) * cuts[c], zb = z0 + (w - 0.04) * cuts[c + 1];
            hira(W, x + len / 2, 0.081, (za + zb) / 2, len - 0.035, zb - za - 0.035, 0, ISHI[(R() * ISHI.length) | 0]);
            if (R() < 0.12) maru(W, x + len * R(), 0.0815, za + (zb - za) * R(), 0.06, 0.04, R() * 3, '#9c9586', c);
            if (R() < 0.14) hira(W, x, 0.0812, za + (zb - za) * (0.2 + R() * 0.6), 0.016, (zb - za) * (0.2 + R() * 0.25), 0, KOKE[(R() * 4) | 0]);
            if (R() < 0.1) ochiba(W, x + (R() - 0.5) * 0.04, 0.0815, za + (zb - za) * R(), R);
          }
          x += len;
        }
        [-1, 1].forEach(function (sd) {
          var za = sd * (w / 2 + 0.12), zb = sd * (w / 2 + j - 0.03);
          for (var k = 0; k < L * 75; k++) hira(W, -L / 2 + R() * L, 0.0505 + R() * 0.001, za + (zb - za) * R(), 0.03 + R() * 0.03, 0.025 + R() * 0.02, R() * 3, JA[(R() * JA.length) | 0]);
          for (var t = 1; t <= 4; t++) hira(W, 0, 0.0503, za + (zb - za) * t / 5, L - 0.1, 0.02, 0, t % 2 ? '#bcb4a1' : '#ddd7c8');
          for (var o2 = 0; o2 < L * 1.2; o2++) ochiba(W, -L / 2 + R() * L, 0.0812, sd * (w / 2 - 0.03 - R() * 0.1), R);
        });
      });
    }
  };
  Object.keys(TASU).forEach(function (n) {
    var d = BU.defs[n]; if (!d) return;
    var base = d.A || d.B, f = TASU[n];
    d.A = function (ctx, row) { base(ctx, row); if (SAIF() >= 1 && deru(row)) f(ctx, row); };
  });
  function saibuDake(name, def) { def.B = function () { }; def.C = function () { }; return touroku(name, def); }
  saibuDake('神社の境内の地面', {
    setsumei: '境内の土の地面の細部(細部 1 以上)。"範囲"・"よける"(建物の下など)・"掃き目": [[x, z, 向き(度), ひらき(度), 半径0, 半径1], …]・"踏み跡": [[[x, z], …], …]・"雨落ち": [x0, z0, x1, z1](拝殿の基壇)',
    A: function (ctx, row) {
      var y = row['地面'], W = ctx.waku(0, y, 0, 0), R = rnd(row), H = row['範囲'], YK = row['よける'] || [];
      function ok(x, z) { if (x < H[0] || x > H[2] || z < H[1] || z > H[3]) return false; for (var i = 0; i < YK.length; i++) { var r = YK[i]; if (x > r[0] && x < r[2] && z > r[1] && z < r[3]) return false; } return true; }
      function rx() { return H[0] + R() * (H[2] - H[0]); } function rz() { return H[1] + R() * (H[3] - H[1]); }
      var MURA = ['#d2cab6', '#ddd6c4', '#cfc6b0', '#e0d9c8', '#d6cdb6'], i, x, z;
      for (i = 0; i < 40; i++) { x = rx(); z = rz(); if (!ok(x, z)) continue; var sz = 0.8 + R() * 1.8; maru(W, x, 0.004 + (i % 3) * 0.0005, z, sz * (1 + R() * 0.6), sz, R() * 6, MURA[(R() * 5) | 0], i); }
      (row['踏み跡'] || []).forEach(function (P) {
        eachSeg(P, function (a, b, L) {
          for (var t = 0; t < L; t += 0.35) { var u = t / L, px = a[0] + (b[0] - a[0]) * u + (R() - 0.5) * 0.2, pz = a[1] + (b[1] - a[1]) * u + (R() - 0.5) * 0.2; if (ok(px, pz)) maru(W, px, 0.0058, pz, 0.45 + R() * 0.2, 0.35 + R() * 0.15, R() * 6, R() < 0.5 ? '#c7bea8' : '#cbc2ac', (t * 3) | 0); }
        });
      });
      (row['掃き目'] || []).forEach(function (P, pi) {
        var cx = P[0], cz = P[1], a0 = P[2] * Math.PI / 180, sp = P[3] * Math.PI / 180, ring = 0;
        for (var r = P[4]; r <= P[5]; r += 0.13, ring++) {
          var ns = Math.max(2, Math.ceil(r * sp / 0.3)), fade = Math.min(1, (P[5] - r) / 0.8);
          for (var sg = 0; sg < ns; sg++) {
            if (R() < 0.06 + (1 - fade) * 0.5) continue;
            var a = a0 - sp / 2 + sp * (sg + 0.5) / ns, px = cx + Math.cos(a) * r, pz = cz + Math.sin(a) * r;
            if (!ok(px, pz)) continue;
            hira(W, px, 0.0068 + (ring % 2) * 0.0003, pz, r * sp / ns + 0.03, 0.026, -a - Math.PI / 2, ring % 2 ? '#c6bda6' : '#e3ddcc');
          }
        }
      });
      for (i = 0; i < 260; i++) {
        var m = R();
        if (m < 0.45) { x = H[0] + R() * 3.2; z = rz(); } else if (m < 0.7) { var gs = row['木のまわり'] || [-6.8, 108.6], ga = R() * 6.28, gr = 1.8 + R() * 2.2; x = gs[0] + Math.cos(ga) * gr; z = gs[1] + Math.sin(ga) * gr; } else if (m < 0.85) { x = rx(); z = H[1] + R() * 1.6; } else { x = rx(); z = rz(); }
        if (!ok(x, z)) continue;
        ochiba(W, x, 0.009 + R() * 0.002, z, R);
      }
      for (x = H[0] + 0.3; x < H[2]; x += 0.7) { if (R() < 0.55) koke(W, x, 0.0072, H[3] - 0.08, 0.3, 0.07, 3, R); if (R() < 0.7) koke(W, x, 0.0072, H[1] + 0.12, 0.3, 0.12, 3, R); }
      for (z = H[1] + 0.3; z < H[3]; z += 0.7) { if (R() < 0.6) koke(W, H[0] + 0.08, 0.0072, z, 0.08, 0.3, 3, R); if (z > 114 && R() < 0.5) koke(W, H[2] - 0.08, 0.0072, z, 0.08, 0.3, 3, R); }
      var A = row['雨落ち'];
      if (A) {
        var ISHI = ['#8f897c', '#a19b8e', '#7f7a6f', '#b3ad9f', '#96907f'];
        var amaochi = function (xa, za, xb, zb, wd) {
          var L = Math.hypot(xb - xa, zb - za), ang = Math.atan2(-(zb - za), xb - xa), Wa = ctx.waku((xa + xb) / 2, y, (za + zb) / 2, ang);
          hira(Wa, 0, 0.006, 0, L, wd, 0, '#8d877b');
          [-1, 1].forEach(function (s2) { Wa.box(0, 0, s2 * (wd / 2 + 0.03), L + 0.06, 0.035, 0.06, '#a39d90', { kind: 8 }); });
          for (var q = 0; q < L / 0.1; q++) for (var r2 = 0; r2 < 2; r2++) { var sz = 0.08 + R() * 0.05; Wa.geo(T.ball0, -L / 2 + (q + R() * 0.6) * 0.1, 0.004, (r2 - 0.5) * wd * 0.5 + (R() - 0.5) * 0.04, sz, 0.05, sz * 0.9, ISHI[(R() * 5) | 0], { kind: 8 }); }
        };
        amaochi(A[0] - 0.17, A[3] - 0.25, A[0] - 0.17, A[1] - 0.1, 0.24);
        amaochi(A[2] + 0.17, A[1] - 0.1, A[2] + 0.17, A[3] - 0.25, 0.24);
        amaochi(A[0] - 0.05, A[1] - 0.11, A[2] + 0.05, A[1] - 0.11, 0.16);
      }
    }
  });
  saibuDake('神社の石段の耳石', {
    A: function (ctx, row) {
      var P = row['線'], hw = (row['はば'] || 3.6) / 2 + 0.11, W = ctx.waku(0, 0, 0, 0), R = rnd(row), skip = row['とばす段'] || 0, cnt = 0;
      for (var i = 0; i < P.length - 1; i++) {
        var a = P[i], b = P[i + 1], n = b[3] || 0, steps = n > 0 ? n : 1;
        for (var k = 0; k < steps; k++) {
          var z0 = a[1] + (b[1] - a[1]) * k / steps, z1 = a[1] + (b[1] - a[1]) * (k + 1) / steps, top = n > 0 ? a[2] + (b[2] - a[2]) * (k + 1) / n : b[2], len = Math.abs(z1 - z0);
          if (cnt++ < skip) continue;
          [-1, 1].forEach(function (s2) {
            var xx = a[0] + s2 * hw, c = HZ.col('#a39d8f').clone().multiplyScalar(0.88 + R() * 0.2);
            W.box(xx, top - 0.7, (z0 + z1) / 2, 0.22, 0.775, len + 0.004, c, { kind: 4 });
            if (R() < 0.45) koke(W, xx, top + 0.0755, (z0 + z1) / 2, 0.08, len / 2, 2, R);
          });
        }
      }
    }
  });
  saibuDake('神社のほこら', {
    A: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), R = rnd(row);
      W.box(0, 0, 0, 0.9, 0.18, 0.8, IRO.ishiKurai, { kind: 4 }); W.box(0, 0.18, 0, 0.72, 0.14, 0.64, IRO.ishi, { kind: 4 });
      W.box(0, 0.32, 0, 0.5, 0.55, 0.45, IRO.ishi2, { kind: 4 });
      W.men('f', 0.227, 0, 0.42, 0.24, 0.32, '#3a3530', { kind: 8 });
      W.yane('切妻', 0, 0.87, 0, 0.62, 0.6, 0.22, IRO.ishi, { noki: 0.06 });
      W.geo(T.ball, 0, 1.14, 0, 0.1, 0.12, 0.1, IRO.ishi2, { kind: 8 });
      shimenawa(ctx, W.pt(-0.24, 0.84, 0.25), W.pt(0.24, 0.84, 0.25), 0.05, 0.012, 0.022, 2);
      [-1, 1].forEach(function (s2) { W.geo(T.cyl8, s2 * 0.26, 0.32, 0.27, 0.07, 0.13, 0.07, '#7a7468', { kind: 8 }); W.geo(T.ball0, s2 * 0.26, 0.5, 0.27, 0.14, 0.16, 0.12, '#3f6a3a', { kind: 8 }); });
      koke(W, 0, 0.322, 0, 0.34, 0.3, 6, R); koke(W, 0, 0.182, 0, 0.42, 0.36, 6, R); koke(W, 0, 0.006, 0, 0.6, 0.55, 6, R);
      [-1, 1].forEach(function (s2) { for (var q = 0; q < 3; q++) maru(W, s2 * (0.1 + R() * 0.15), 0.98 - q * 0.02, (R() - 0.3) * 0.25, 0.05 + R() * 0.04, 0.04, R() * 6, KOKE[q], q); });
    },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), 0.9, 0.8, row['地面'], row['地面'] + 1.1); }
  });
  saibuDake('神社の由緒書き', {
    A: function (ctx, row) {
      var W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), R = rnd(row);
      [-1, 1].forEach(function (s2) { W.box(s2 * 0.62, 0, 0, 0.09, 1.95, 0.09, IRO.ki2, { kind: 4 }); });
      W.box(0, 0.72, 0, 1.26, 1.0, 0.05, '#5a4636', { kind: 4 });
      W.box(0, 0.77, 0.026, 1.16, 0.9, 0.01, '#f2ecdc', { kind: 8 });
      W.yane('切妻', 0, 1.95, 0, 1.45, 0.38, 0.16, IRO.dou2, { noki: 0.06 });
      horiH(ctx, 'moji:jinja_yuisho', 0.085, W, 0, 1.55, 0.0365, 0);
      W.box(0, 1.49, 0.0365, 0.9, 0.006, 0.002, '#8a7a5a', { kind: 8 });
      ['moji:jinja_yuisho_1', 'moji:jinja_yuisho_2', 'moji:jinja_yuisho_3', 'moji:jinja_yuisho_4', 'moji:jinja_yuisho_5'].forEach(function (id, c) {
        var w3 = 0.08, h3 = w3 / horiTate(id); hori(ctx, id, w3, W.mat(0.4 - c * 0.2, 1.43 - h3 / 2, 0.0365, 1, 1, 1));
      });
    },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.35, 0.2, row['地面'], row['地面'] + 2.0); }
  });
  saibuDake('神社のベンチ', {
    A: function (ctx, row) {
      var L = row['長さ'] || 1.8, W = ctx.waku(row.x, row['地面'], row.z, BU.muki(row['向き'])), ki = '#8a6a48', ki2 = '#6f5238', R = rnd(row);
      [-1, 1].forEach(function (s2) {
        W.box(s2 * (L / 2 - 0.12), 0, 0.12, 0.08, 0.42, 0.08, ki2, { kind: 8 }); W.box(s2 * (L / 2 - 0.12), 0, -0.14, 0.08, 0.85, 0.08, ki2, { kind: 8 });
        W.box(s2 * (L / 2 - 0.12), 0.3, -0.01, 0.06, 0.05, 0.36, ki2, { kind: 8 });
      });
      for (var k = 0; k < 3; k++) W.box(0, 0.42, 0.13 - k * 0.12, L, 0.035, 0.1, HZ.col(ki).clone().multiplyScalar(0.92 + R() * 0.16), { kind: 8 });
      [0.6, 0.74].forEach(function (yy) { obox(ctx, W, 0, yy + 0.09, -0.16, L, 0.09, 0.03, -0.12, 0, 0, ki, { kind: 8 }); });
      koke(W, 0, 0.006, 0, L / 2 + 0.2, 0.4, 3, R);
    },
    atari: function (row, AT) { AT.kabe(row.x, row.z, BU.muki(row['向き']), row['長さ'] || 1.8, 0.5, row['地面'], row['地面'] + 0.45); }
  });
  saibuDake('神社の植えこみ', {
    A: function (ctx, row) {
      var s = row['大きさ'] || 1, W = ctx.waku(row.x, row['地面'], row.z, 0), R = rnd(row), G = row['濃い'] ? ['#203d26', '#26452a', '#2b4c2e', '#305332'] : ['#3f6a3a', '#4f7d40', '#5d8c46', '#6f9c4e'];
      W.geo(T.cyl8, 0, 0, 0, 0.12 * s, 0.5 * s, 0.12 * s, '#5d4c40', { kind: 8 });
      for (var k = 0; k < 6; k++) { var a = k / 6 * 6.28 + R(), r = (k ? 0.38 : 0) * s, h = (0.55 + (k ? 0 : 0.35) + R() * 0.2) * s, d = (0.55 + R() * 0.25) * s; W.geo(T.ball, Math.cos(a) * r, h, Math.sin(a) * r, d * 1.3, d, d * 1.3, G[Math.min(3, (h / s * 2.2) | 0)], { kind: 7 }); }
      for (k = 0; k < 18; k++) { var a2 = R() * 6.28, r2 = (0.6 + R() * 0.7) * s; ochiba(W, Math.cos(a2) * r2, 0.01, Math.sin(a2) * r2, R); }
    },
    atari: function (row, AT) { AT.hashira(row.x, row.z, 0.6 * (row['大きさ'] || 1), row['地面'], row['地面'] + 1.2); }
  });
  function ikegaki(ctx, row) {
    var P = row['線'], h = row['高さ'] || 2.4, w = row['はば'] || 1.3, R = rnd(row), G = ['#26452a', '#2b4c2e', '#223f27'];
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), y = Math.min(a[2], b[2]) - 0.4, th = Math.atan2(-dz, dx);
      var W = ctx.waku((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, th), hh = h + Math.abs(a[2] - b[2]) * 0.5;
      W.box(0, 0, 0, L + 0.5, hh * (0.78 + R() * 0.1) + 0.4, w, G[i % 3]);
      W.box((R() - 0.5) * 0.4, 0, 0, L * 0.7, hh + 0.4 - R() * 0.25, w * 0.72, G[(i + 1) % 3]);
    }
  }
  touroku('神社の生け垣', {
    setsumei: 'スマホの段だけの 低い生け垣(行に "細部まで": 0)。"線": [[x, z, 地面], …]・"高さ"・"はば"',
    A: ikegaki, B: ikegaki, C: ikegaki,
    atari: function (row, AT) { row['線'].forEach(function (p) { AT.hashira(p[0], p[1], 0.6, p[2], p[2] + 1.6); }); }
  });
  var ISHI = ['#8d877a', '#9a9284', '#7e796e', '#a39b8b', '#857f70', '#938a78', '#6f6a5e', '#857a66'], KOKE2 = ['#4f6a38', '#5a7440', '#475f33'], HA = ['#203d26', '#26452a', '#2b4c2e', '#305332'];
  function senAt(P) {
    var S = [0]; for (var i = 0; i < P.length - 1; i++) S.push(S[i] + Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]));
    return { L: S[S.length - 1], at: function (s) {
      var i = 0; while (i < P.length - 2 && S[i + 1] < s) i++;
      var a = P[i], b = P[i + 1], L = (S[i + 1] - S[i]) || 1e-6, t = Math.max(0, Math.min(1, (s - S[i]) / L));
      return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, ang: Math.atan2(-(b[1] - a[1]), b[0] - a[0]) };
    } };
  }
  function hiSoto(row, x, z, r) { var F = row['火']; return !F || Math.hypot(x - F[0], z - F[1]) - (r || 0) > F[2]; }
  function shida(ctx, x, y, z, s, R) {
    var W = ctx.waku(x, y, z, R() * 6.28);
    for (var k = 0; k < 6; k++) { var a = k / 6 * 6.28 + R() * 0.4; W.geo(T.ball0, Math.cos(a) * 0.2 * s, 0.1 * s, Math.sin(a) * 0.2 * s, 0.13 * s, 0.035 * s, 0.55 * s, k % 2 ? '#3f6a34' : '#4a7a3c', { kind: 7, rot: Math.PI / 2 - a, rx: -0.35 }); }
  }
  function kusamura(ctx, x, y, z, s, R) {
    var W = ctx.waku(x, y, z, R() * 6.28), n = 2 + ((R() * 2) | 0);
    for (var k = 0; k < n; k++) { var a = k / n * 6.28 + R(), r = (k ? 0.32 : 0) * s, d = (0.6 + R() * 0.3) * s; W.geo(T.ball0, Math.cos(a) * r, (0.38 + R() * 0.2) * s, Math.sin(a) * r, d * 1.25, d * 0.95, d * 1.25, HA[(R() * 4) | 0], { kind: 7, rot: R() * 3 }); }
  }
  function nozura(ctx, row) {
    var P = row['線'], y0 = row['下'], H = row['上'] - y0, R = rnd(row), SA = senAt(P), cs = [], y = -0.1;
    while (y < H - 0.1) { var h = cs.length === 0 ? 0.62 + R() * 0.08 : 0.44 + R() * 0.08; if (y + h > H - 0.15) h = H + 0.05 - y; cs.push([y, h]); y += h * 0.9; }
    cs.forEach(function (c, ci) {
      var s = -R() * 0.4, top = ci === cs.length - 1;
      while (s < SA.L + 0.2) {
        var big = R() < (ci === 0 ? 0.6 : top ? 0.45 : 0.35), w = big ? 0.75 + R() * 0.45 : 0.4 + R() * 0.3, p = SA.at(Math.max(0, Math.min(SA.L, s + w / 2)));
        var W = ctx.waku(p.x, y0, p.z, p.ang + (R() - 0.5) * 0.2), hh = c[1] * (big ? 1.06 : 0.94) * (top ? 0.82 : 1), out = 0.04 + R() * 0.09;
        var cy = top ? c[0] + c[1] - hh * 0.45 : c[0] + hh * 0.5 + (R() - 0.5) * 0.04, cl = ISHI[(R() * 8) | 0];
        if (!big && !top && R() < 0.4) {
          var h2 = c[1] * 0.56;
          W.geo(T.ball0, 0, c[0] + h2 * 0.5, out - 0.2, w * 1.15, h2 * 1.2, 0.5, cl, { kind: 4, rx: (R() - 0.5) * 0.2, rz: (R() - 0.5) * 0.3 });
          W.geo(T.ball0, (R() - 0.5) * 0.12, c[0] + h2 * 1.45, out - 0.22, w * 1.0, h2 * 1.1, 0.5, ISHI[(R() * 8) | 0], { kind: 4, rx: (R() - 0.5) * 0.2, rz: (R() - 0.5) * 0.3 });
        } else W.geo(T.ball0, 0, cy, out - 0.2, w * 1.18, hh * 1.22, 0.5, cl, { kind: 4, rx: (R() - 0.5) * 0.16, rz: (R() - 0.5) * 0.25 });
        var ok = hiSoto(row, p.x, p.z, 0.7);
        if (ok && top && R() < 0.35) W.geo(T.ball0, (R() - 0.5) * w * 0.3, cy + hh * 0.42, out - 0.3, w * 0.7, 0.07, 0.42, KOKE2[(R() * 3) | 0], { kind: 7, rot: R() * 0.5 });
        else if (ok && !top && R() < 0.14) W.geo(T.ball0, w * 0.5, c[0] + 0.03, out - 0.05, 0.22, 0.08, 0.14, KOKE2[(R() * 3) | 0], { kind: 7 });
        if (ok && ci > 0 && R() < 0.07) { var q = W.pt(w * 0.5, c[0] + 0.02, out + 0.02); shida(ctx, q.x, q.y, q.z, 0.55 + R() * 0.25, R); }
        s += w * 0.88;
      }
    });
    var ib = row['犬走り'];
    for (var t = R() * 1.2; t < SA.L; t += 0.9 + R() * 1.1) {
      var p2 = SA.at(t), nx = Math.sin(p2.ang), nz = Math.cos(p2.ang);
      var fx = p2.x + nx * 0.25, fz = p2.z + nz * 0.25;
      if (hiSoto(row, fx, fz, 0.6) && R() < 0.6) shida(ctx, fx, y0 - 0.02, fz, 0.7 + R() * 0.4, R);
      if (ib) { var bx = p2.x + nx * ib, bz = p2.z + nz * ib, bs = 0.75 + R() * 0.35; if (hiSoto(row, bx, bz, bs * 0.95) && R() < 0.75) kusamura(ctx, bx, y0 - 0.05, bz, bs, R); }
    }
  }
  touroku('神社の野づら積み', {
    setsumei: '自然の石を積んだ低い石垣(段の壁の前)。"線"(進む向きの左が高い)・"下"・"上"・"火"・"犬走り"',
    A: nozura, B: nozura, C: function () { }
  });
  function noise8(x, z) {
    var gx = x / 8, gz = z / 8, ix = Math.floor(gx), iz = Math.floor(gz), fx = gx - ix, fz = gz - iz; fx = fx * fx * (3 - 2 * fx); fz = fz * fz * (3 - 2 * fz);
    var a = HZ.hash2(ix, iz), b = HZ.hash2(ix + 1, iz), c = HZ.hash2(ix, iz + 1), d = HZ.hash2(ix + 1, iz + 1);
    return (a * (1 - fx) + b * fx) * (1 - fz) + (c * (1 - fx) + d * fx) * fz;
  }
  function moriYuka(ctx, row) {
    var CH = HZ.chikei, B = row['範囲'], st = row['ます'] || 2, nj = row['なじむ'] || 4, R = rnd(row), OK = row['のる'] || ['chinju_mori'];
    var gc = HZ.col(((HZ.S.iro || {})['地面'] || {})['鎮守の森'] || '#3f5e3a'), c0 = new THREE.Color(), c1 = new THREE.Color();
    function lay(x, z) { var L = CH.layerAt(x, z); return L && L.row ? L.row.id : ''; }
    var x0 = Math.floor(B[0] / st) * st, z0 = Math.floor(B[1] / st) * st;
    for (var x = x0; x < B[2]; x += st) for (var z = z0; z < B[3]; z += st) {
      var C4 = [[x, z], [x + st, z], [x + st, z + st], [x, z + st]], mori = 0, bad = false, ys = [];
      C4.forEach(function (q) { var id = lay(q[0], q[1]); if (id === 'chinju_mori') mori++; else if (OK.indexOf(id) < 0) bad = true; ys.push(CH.H(q[0], q[1]) + 0.1); });
      if (bad || !mori || Math.max.apply(null, ys) - Math.min.apply(null, ys) > st * 3.5) continue;
      var NE = row['なじむ辺'] || [1, 1, 1, 1], e = Math.min(NE[0] ? x - B[0] : 1e9, NE[1] ? z - B[1] : 1e9, NE[2] ? B[2] - x - st : 1e9, NE[3] ? B[3] - z - st : 1e9), f = Math.max(0, Math.min(1, e / nj));
      var nz = noise8(x + st / 2, z + st / 2); c0.set('#3a5733').lerp(c1.set('#4f5f3b'), nz).multiplyScalar(0.97 + 0.06 * HZ.hash2(x * 0.37, z * 0.53));
      c1.copy(gc).lerp(c0, f * f * (3 - 2 * f));
      var g = new Geo(), P = C4.map(function (q, i) { return [q[0], ys[i], q[1]]; });
      g.tri(P[0], P[2], P[1]); g.tri(P[0], P[3], P[2]);
      var gg = g.done(), NA = gg.attributes.normal, PA = gg.attributes.position;
      for (var v = 0; v < PA.count; v++) { var vx = PA.getX(v), vz = PA.getZ(v), gx = CH.H(vx + 0.7, vz) - CH.H(vx - 0.7, vz), gz = CH.H(vx, vz + 0.7) - CH.H(vx, vz - 0.7), nl = Math.sqrt(gx * gx + 1.96 + gz * gz); NA.setXYZ(v, -gx / nl, 1.4 / nl, -gz / nl); }
      ctx.K.add(gg, new THREE.Matrix4(), c1.clone(), { kind: 2 });
    }
    var D = row['段'] || [];
    (HZ.S.chikei['平ら'] || []).forEach(function (r) {
      if (D.indexOf(r.id) < 0) return;
      var Q = r['多角形'], yy = r['高さ'] + 0.02, v2 = Q.map(function (p) { return new THREE.Vector2(p[0], p[1]); }), tr = THREE.ShapeUtils.triangulateShape(v2, []);
      var g2 = new Geo(); tr.forEach(function (t) { var a = Q[t[0]], b = Q[t[1]], c = Q[t[2]]; g2.tri([a[0], yy, a[1]], [c[0], yy, c[1]], [b[0], yy, b[1]]); });
      ctx.K.add(g2.done(), new THREE.Matrix4(), col((row['段の色'] || {})[r.id] || '#4e6240'), { kind: 2 });
    });
  }
  function moriShitakusa(ctx, row) {
    var CH = HZ.chikei, B = row['範囲'], R = rnd(row), n = SAIF() >= 1 ? row['下草'] || 0 : 0, i;
    for (i = 0; i < n; i++) {
      var x = B[0] + R() * (B[2] - B[0]), z = B[1] + R() * (B[3] - B[1]), L = CH.layerAt(x, z), k = R();
      if (!L || !L.row || L.row.id !== 'chinju_mori') continue;
      var s = k < 0.45 ? 0.8 + R() * 0.5 : 0.6 + R() * 0.5; if (!hiSoto(row, x, z, s)) continue;
      var y = CH.H(x, z);
      if (k < 0.45) {
        var W = ctx.waku(x, y, z, R() * 6.28);
        for (var j = 0; j < 5; j++) { var a = j / 5 * 6.28 + R() * 0.5, r = 0.12 * s; W.geo(T.cone8, Math.cos(a) * r, 0, Math.sin(a) * r, 0.16 * s, (0.7 + R() * 0.4) * s, 0.06 * s, ['#3d5f34', '#476b3a', '#35552f'][j % 3], { kind: 7, rot: -a, rz: Math.cos(a) * 0.35, rx: -Math.sin(a) * 0.35 }); }
      } else if (k < 0.8) kusamura(ctx, x, y - 0.1, z, s * 1.3, R);
      else shida(ctx, x, y, z, s, R);
    }
  }
  touroku('神社の森の床', {
    setsumei: '斜面の上の森の床(落ち葉まじりの暗い緑の板)と 段の上の土・細部の下草。"範囲": [x0, z0, x1, z1]・"ます"・"なじむ"・"段"・"下草"・"火"',
    A: function (ctx, row) { moriYuka(ctx, row); moriShitakusa(ctx, row); },
    B: moriYuka, C: moriYuka
  });
  function nuriPoly(ctx, P, y, cl, o) {
    var cx = 0, cz = 0; P.forEach(function (p) { cx += p[0]; cz += p[1]; }); cx /= P.length; cz /= P.length;
    var g = new Geo(); for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; g.tri([cx, y, cz], [b[0], y, b[1]], [a[0], y, a[1]]); }
    ctx.K.add(g.done(), new THREE.Matrix4(), col(cl), o || { kind: 8 });
  }
  function okuJari(ctx, row) {
    var y = (row['地面'] || 13.5) + 0.012, cl = row['色'] || '#cbc3ad';
    nuriPoly(ctx, row['多角形'], y, cl);
    (row['みち'] || []).forEach(function (P) { nuriPoly(ctx, P, y, cl); });
  }
  touroku('神社の奥の広場の地面', {
    setsumei: '奥の広場の砂利の地面(ふだんも出る)。"多角形"・"みち"・"色"',
    B: okuJari, C: okuJari,
    A: function (ctx, row) {
      var y = row['地面'] || 13.5, W = ctx.waku(0, y, 0, 0), R = rnd(row), P = row['多角形'], MURA = ['#c4bca6', '#d3ccb8', '#bfb7a0', '#d8d1be', '#c9c1aa'];
      var x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; P.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); });
      function naka(x, z) { var c = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[i], b = P[j]; if ((a[1] > z) !== (b[1] > z) && x < a[0] + (z - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) c = !c; } return c; }
      for (var i = 0; i < 70; i++) { var x = x0 + R() * (x1 - x0), z = z0 + R() * (z1 - z0); if (!naka(x, z)) continue; var sz = 1.0 + R() * 2.2; maru(W, x, 0.016 + (i % 3) * 0.0005, z, sz * (1 + R() * 0.5), sz, R() * 6, MURA[(R() * 5) | 0], i); }
      for (var k = 0; k < P.length; k++) { var p = P[k]; if (R() < 0.5) koke(W, p[0] + (R() - 0.5) * 0.3, 0.02, p[1] + (R() - 0.5) * 0.3, 0.3, 0.3, 3, R); }
      for (i = 0; i < 120; i++) { x = x0 + R() * (x1 - x0); z = z0 + R() * (z1 - z0); if (naka(x, z)) ochiba(W, x, 0.022, z, R); }
    }
  });
  var HONOO = null;
  function BufferGeometryUtilsMerge(g) {
    var P = g.attributes.position, map = {}, idx = [], pos = [], src = g.index ? g.index.array : null, n = 0;
    var remap = new Array(P.count);
    for (var i = 0; i < P.count; i++) { var key = Math.round(P.getX(i) * 1e4) + ',' + Math.round(P.getY(i) * 1e4) + ',' + Math.round(P.getZ(i) * 1e4); if (map[key] == null) { map[key] = n++; pos.push(P.getX(i), P.getY(i), P.getZ(i)); } remap[i] = map[key]; }
    var cnt = src ? src.length : P.count;
    for (i = 0; i < cnt; i++) idx.push(remap[src ? src[i] : i]);
    var o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setIndex(idx); return o;
  }
  function honooHina() {
    if (HONOO) return HONOO;
    HONOO = [[0.28, 0.0], [0.16, 1.7], [0.4, 3.1]].map(function (v) {
      var prof = [[0, 0], [0.3, 0.03], [0.46, 0.11], [0.5, 0.22], [0.47, 0.34], [0.39, 0.48], [0.28, 0.63], [0.17, 0.77], [0.08, 0.9], [0, 1]];
      var g = new THREE.LatheGeometry(prof.map(function (q) { return new THREE.Vector2(q[0], q[1]); }), 10), P = g.attributes.position;
      for (var i = 0; i < P.count; i++) { var yy = P.getY(i); P.setX(i, P.getX(i) + v[0] * yy * yy * yy * 1.6); P.setZ(i, P.getZ(i) + 0.07 * Math.sin(yy * 6.5 + v[1]) * yy); }
      g.deleteAttribute('uv'); g = BufferGeometryUtilsMerge(g); g.computeVertexNormals(); return g.toNonIndexed();
    });
    return HONOO;
  }
  function dondoYagura(ctx, W, R) {
    var i, a, N = 10, TOP = 3.35, R0 = 1.4, O0 = W.pt(0, 0, 0);
    for (i = 0; i < N; i++) {
      a = i / N * Math.PI * 2 + (R() - 0.5) * 0.12; var r0 = R0 + (R() - 0.5) * 0.12, cx = Math.cos(a), cz = Math.sin(a);
      var b0 = W.pt(cx * r0, 0, cz * r0), tx = -cx * 0.1, tz = -cz * 0.1, kousa = W.pt(tx, TOP, tz);
      var dv = kousa.clone().sub(b0), saki = kousa.clone().add(dv.clone().multiplyScalar((0.85 + R() * 0.3) / dv.length()));
      var koge = b0.clone().add(dv.clone().multiplyScalar(0.12));
      tsutsu(ctx, b0, koge, 0.072, '#2b2520', { kind: 8 });
      tsutsu(ctx, koge, saki, 0.085, i % 3 === 0 ? '#86a84a' : i % 3 === 1 ? '#6f9a3c' : '#7da343', { kind: 8 });
      for (var f = 0.42; f < 0.98; f += 0.17) { var fp = b0.clone().add(dv.clone().multiplyScalar(f)); W.geo(T.cyl8, fp.x - O0.x, fp.y - O0.y, fp.z - O0.z, 0.125, 0.03, 0.125, '#5f7f34', { kind: 8 }); }
      var ha = saki.clone(); for (var k = 0; k < 2; k++) tsutsu(ctx, ha, ha.clone().add(new V3(cx * 0.25 + (R() - 0.5) * 0.3, 0.12 + R() * 0.1, cz * 0.25 + (R() - 0.5) * 0.3)), 0.03, '#5e8a3a', { kind: 8 });
    }
    function rAt(y) { return R0 * (1 - y / TOP) + 0.08; }
    function sumi(y0, y1, cl, k) { var g = new THREE.CylinderGeometry(rAt(y1) + k, rAt(y0) + k, 1, 12, 1, true).toNonIndexed(); g.translate(0, 0.5, 0); ctx.K.add(g, W.mat(0, y0, 0, 1, y1 - y0, 1), col(cl), { kind: 8 }); }
    ctx.K.add((function () { var g = new THREE.CylinderGeometry(rAt(0.75) - 0.42, rAt(0) - 0.42, 1, 10, 1, true).toNonIndexed(); g.translate(0, 0.5, 0); return g; })(), W.mat(0, 0, 0, 1, 0.75, 1), col('#a8381a'), { kind: 8, kumi: 4, tane: 0.25 });
    for (i = 0; i < 16; i++) { a = (i + 0.5) / 16 * Math.PI * 2 + (R() - 0.5) * 0.15; if (i % 4 === 3) continue; var rb = rAt(0) - 0.02, rt = rAt(0.78) - 0.02, cl0 = R() < 0.5 ? '#8a7448' : '#6e5a3a';
      tsutsu(ctx, W.pt(Math.cos(a) * rb, -0.02, Math.sin(a) * rb), W.pt(Math.cos(a) * rt, 0.78, Math.sin(a) * rt), 0.11, cl0, { kind: 8 }); }
    [1.1, 3.2, 5.3].forEach(function (aa) {
      var cx = Math.cos(aa), cz = Math.sin(aa), r = rAt(0) + 0.28, b = W.pt(cx * r, 0, cz * r);
      [[0, 0, 1.05], [0.12, 0.08, 0.85], [-0.12, 0.08, 0.7]].forEach(function (v) { var sx = -cz, sz = cx, p0 = b.clone().add(new V3(sx * v[0] + cx * v[1], 0, sz * v[0] + cz * v[1])), p1 = p0.clone().add(new V3(-cx * 0.22, v[2], -cz * 0.22)); tsutsu(ctx, p0, p1, 0.05, '#7da343', { kind: 8 }); W.geo(T.cyl8, p1.x - O0.x, p1.y - O0.y - 0.01, p1.z - O0.z, 0.08, 0.02, 0.08, '#d8d0a0', { kind: 8 }); });
      W.geo(T.cyl8, b.x - O0.x - cx * 0.05, 0.12, b.z - O0.z - cz * 0.05, 0.42, 0.3, 0.42, '#c9ad68', { kind: 8 });
      for (var k = 0; k < 4; k++) { var ka = aa + (k - 1.5) * 0.35; W.geo(T.cone8, b.x - O0.x + Math.cos(ka) * 0.22, 0.25, b.z - O0.z + Math.sin(ka) * 0.22, 0.28, 0.42, 0.28, k % 2 ? '#2f5a34' : '#3c6b3b', { kind: 8, rx: Math.sin(ka) * 0.9, rz: -Math.cos(ka) * 0.9 }); }
    });
    sumi(0.7, 1.45, '#a8894f', -0.06); sumi(1.4, 2.25, '#c9ad68', -0.05); sumi(2.2, 2.6, '#bfa25e', -0.06);
    for (i = 0; i < 22; i++) { a = i / 22 * Math.PI * 2 + R() * 0.2; var yy = 2.2 + R() * 0.15, rr = rAt(yy) - 0.02; tsutsu(ctx, W.pt(Math.cos(a) * rr, yy, Math.sin(a) * rr), W.pt(Math.cos(a) * (rr + 0.25), yy - 0.45 - R() * 0.2, Math.sin(a) * (rr + 0.25)), 0.035, R() < 0.5 ? '#d8bf7a' : '#c4a660', { kind: 8 }); }
    for (i = 0; i < 8; i++) { a = i / 8 * Math.PI * 2 + R() * 0.4; var hy = 1.3 + R() * 1.0, pr = rAt(hy) + 0.15; W.geo(T.cone8, Math.cos(a) * pr, hy, Math.sin(a) * pr, 0.34, 0.5, 0.34, i % 2 ? '#2f5a34' : '#3c6b3b', { kind: 8, rx: Math.sin(a) * 1.3, rz: -Math.cos(a) * 1.3 }); }
    [0.95, 1.75, 2.55].forEach(function (yy) { var rr = rAt(yy) + 0.07, n = 14, pts = []; for (var q = 0; q <= n; q++) { var aa = q / n * Math.PI * 2; pts.push(W.pt(Math.cos(aa) * rr, yy + Math.sin(aa * 3) * 0.02, Math.sin(aa) * rr)); } for (q = 0; q < n; q++) tsutsu(ctx, pts[q], pts[q + 1], 0.035, '#8a7448', { kind: 8 }); });
    [0.5, 2.6, 4.6].forEach(function (aa) {
      var hy = 1.5, rr = rAt(hy) + 0.07, cx = Math.cos(aa), cz = Math.sin(aa), sx = -cz, sz = cx;
      function P(u, v, o) { var q = rr + (o || 0) - v * R0 / TOP; return W.pt(cx * q + sx * u, hy + v, cz * q + sz * u); }
      var NW = 10; for (var k = 0; k < NW; k++) { var w0 = k / NW * Math.PI * 2, w1 = (k + 1) / NW * Math.PI * 2; tsutsu(ctx, P(Math.cos(w0) * 0.19, Math.sin(w0) * 0.19, 0.04), P(Math.cos(w1) * 0.19, Math.sin(w1) * 0.19, 0.04), 0.045, k % 2 ? '#d9be72' : '#cdb06a', { kind: 8 }); }
      for (k = -2; k <= 2; k++) tsutsu(ctx, P(k * 0.04, -0.19, 0.05), P(k * 0.075, -0.58 + Math.abs(k) * 0.04, 0.07), 0.016, '#cdb06a', { kind: 8 });
      var Q = P(0, -0.36, 0.11); W.box(Q.x - O0.x, Q.y - O0.y - 0.15, Q.z - O0.z, 0.1, 0.3, 0.012, '#f4f1e8', { kind: 8, rot: Math.atan2(cx, cz) });
      var D = P(0, 0.17, 0.12); W.geo(T.ball, D.x - O0.x, D.y - O0.y - 0.07, D.z - O0.z, 0.15, 0.14, 0.15, '#f08a1c', { kind: 8 });
    });
    function hara(k) { var g = new THREE.CylinderGeometry(rAt(2.4) + k, rAt(0) + k, 1, 18, 1, true).toNonIndexed(); g.translate(0, 0.5, 0); return g; }
    for (i = 0; i < 2; i++) teriAkari(ctx, W.mat(0, 0, 0, 1, 2.4, 1), '#ffa24a', 25, hara(0.25));
    jaMats(); if (BU.mats && BU.mats.jinja_akari) ctx.K.add(hara(0.25), W.mat(0, 0, 0, 1, 2.4, 1), col('#3a1c0a'), { mat: 'jinja_akari', kind: 25, kumi: 5, uvLocal: [1, 1] });
  }
  function dondoHonoo(ctx, W, R, tooku) {
    var H = honooHina(), i, a, O = { kind: 8, kumi: 4, tane: 0.4 }, TOP = 3.35, R0 = 1.4, LX = 0.5, LZ = -0.15;
    function rAt(y) { return R0 * (1 - y / TOP) + 0.08; }
    function shita(an, y0, hh, w, out, cl, lean) { var cx = Math.cos(an), cz = Math.sin(an), r0 = Math.max(0, rAt(y0) + out), r1 = Math.max(0.05, rAt(Math.min(y0 + hh, TOP)) + out * 0.6) * (lean != null ? lean : 1), b0 = W.pt(cx * r0, y0, cz * r0), tip = W.pt(cx * r1 + LX * hh / 3, y0 + hh, cz * r1 + LZ * hh / 3); tsutsu(ctx, b0, tip, w / 2, cl, O, H[(R() * 3) | 0]); }
    if (!tooku) {
      W.geo(T.cyl16, 0, 0.01, 0, 1.9, 0.05, 1.9, '#7a2412', O);
      for (i = 0; i < 7; i++) { a = (i + 0.3) / 7 * Math.PI * 2 + (R() - 0.5) * 0.3; var hb = 0.22 + R() * 0.25; shita(a, -0.02, hb, 0.14 + R() * 0.09, -0.36, R() < 0.5 ? '#c8381c' : '#dc4a22', 1); if (R() < 0.6) shita(a + 0.05, 0.0, hb * 0.6, 0.08, -0.32, '#f07a2a', 1); }
      for (i = 0; i < 4; i++) { a = (i + 0.6) / 4 * Math.PI * 2 + R() * 0.4; var ym = 1.05 + R() * 0.55, hm = 0.45 + R() * 0.35; shita(a, ym, hm, 0.22 + R() * 0.08, -0.12, R() < 0.5 ? '#e65a28' : '#ef6c2a', 0.8); shita(a + 0.03, ym + 0.05, hm * 0.6, 0.11, -0.08, '#ffac38', 0.8); }
    }
    var nu = tooku ? 5 : 9;
    for (i = 0; i < nu; i++) {
      a = (i + 0.5) / nu * Math.PI * 2 + (R() - 0.5) * 0.3; var y0 = 1.95 + R() * 0.45, hh = 0.75 + R() * 1.0, w = 0.3 + R() * 0.22, r0 = rAt(y0) + 0.03, r1 = r0 * 0.85 + 0.22 + R() * 0.15;
      var cx = Math.cos(a), cz = Math.sin(a), b0 = W.pt(cx * r0, y0, cz * r0);
      tsutsu(ctx, b0, W.pt(cx * r1 + LX * hh / 3, y0 + hh, cz * r1 + LZ * hh / 3), w / 2, R() < 0.5 ? '#e5502a' : '#f0642c', O, H[(R() * 3) | 0]);
      tsutsu(ctx, W.pt(cx * (r0 + 0.04), y0 + 0.06, cz * (r0 + 0.04)), W.pt(cx * r1 * 0.95 + LX * hh / 4, y0 + hh * 0.68, cz * r1 * 0.95 + LZ * hh / 4), w * 0.3, R() < 0.5 ? '#ffa230' : '#ffb63e', O, H[(R() * 3) | 0]);
    }
    [[0, 0, 0.15, 0, 5.75, 0.9], [-0.22, 0.18, -0.5, 0.42, 5.0, 0.72], [0.26, -0.2, 0.62, -0.45, 4.6, 0.68]].forEach(function (v, j) {
      var y0 = 1.95 + j * 0.1, t0 = W.pt(v[0], y0, v[1]), ht = v[4] + R() * 0.2 - y0;
      tsutsu(ctx, t0, W.pt(v[2] + LX * ht / 3, y0 + ht, v[3] + LZ * ht / 3), v[5] / 2, j === 1 ? '#f06a2c' : '#ec5626', O, H[j]);
      tsutsu(ctx, W.pt(v[0] * 0.9, y0 + 0.1, v[1] * 0.9), W.pt(v[2] * 0.7 + LX * ht / 4, y0 + ht * 0.72, v[3] * 0.7 + LZ * ht / 4), v[5] * 0.3, '#ffa034', O, H[(j + 1) % 3]);
      if (j === 0 || !tooku) tsutsu(ctx, W.pt(v[0] * 0.8, y0 + 0.15, v[1] * 0.8), W.pt(v[2] * 0.5 + LX * ht / 5, y0 + ht * 0.45, v[3] * 0.5 + LZ * ht / 5), v[5] * 0.16, '#ffe48a', O, H[(j + 2) % 3]);
    });
    if (!tooku) [[1.0, 4.1, 0.4], [2.6, 3.8, 0.36], [3.9, 4.4, 0.44], [5.2, 3.9, 0.34]].forEach(function (v, j) { var cx = Math.cos(v[0]), cz = Math.sin(v[0]), y0 = 2.3; tsutsu(ctx, W.pt(cx * 0.25, y0, cz * 0.25), W.pt(cx * 0.75 + LX * 0.5, v[1] + R() * 0.2, cz * 0.75 + LZ * 0.5), v[2] / 2, j % 2 ? '#f47e2e' : '#ee6228', O, H[j % 3]); });
    if (!tooku) for (i = 0; i < 4; i++) { a = R() * 6.28; var r = 0.2 + R() * 0.45, yy = 5.0 + R() * 0.9, hh2 = 0.16 + R() * 0.12, bp = W.pt(Math.cos(a) * r + 0.6, yy, Math.sin(a) * r - 0.15), tp = W.pt(Math.cos(a) * r * 0.9 + 0.66, yy + hh2, Math.sin(a) * r * 0.9 - 0.15); tsutsu(ctx, bp, tp, 0.045 + R() * 0.03, R() < 0.5 ? '#ffb43c' : '#ff9030', O, H[(R() * 3) | 0]); }
    if (!tooku) for (i = 0; i < 26; i++) { var sh = 4.0 + R() * 4.0, sr = R() * 1.3 * (sh / 5); a = R() * 6.28; var ss = 0.035 + R() * 0.03; W.geo(T.ball0, Math.cos(a) * sr + (sh - 3) * 0.12, sh, Math.sin(a) * sr, ss, ss, ss, R() < 0.5 ? '#ffd070' : '#ff9a40', { kind: 8, kumi: 4 }); }
  }
  var KEMURI_OP = 0.16;
  function kemuriMat() { var M = BU.mats; if (M && !M.kemuri) M.kemuri = HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: KEMURI_OP, depthWrite: false })); }
  if (!HZ._kemuriHook) { HZ._kemuriHook = true; (HZ.jikanHooks = HZ.jikanHooks || []).push(function (t) { KEMURI_OP = t === 'yoru' ? 0.08 : 0.16; if (BU.mats && BU.mats.kemuri) BU.mats.kemuri.opacity = KEMURI_OP; }); }
  function dondoKemuri(ctx, W, R) {
    kemuriMat();
    var NS = 10, NR = 22;
    [[1.0, 1.0, '#e6e4e0', 0.0], [0.66, 0.72, '#dcd9d4', 1.9], [0.38, 0.45, '#d2cfc9', 3.7]].forEach(function (L) {
      var p = [], kEnd = Math.round(NR * L[1]), ring = [];
      for (var k = 0; k <= kEnd; k++) {
        var t = k / NR, cx = 0.15 + 8.5 * t * t + 0.25 * Math.sin(t * 7 + L[3]), cy = 4.2 + 10 * t, cz = -0.2 - 2.4 * t * t + 0.2 * Math.cos(t * 6 + L[3]);
        var r = (0.2 + 1.8 * Math.pow(t, 0.85)) * L[0] * Math.min(1, (L[1] - t) / 0.16 + 0.05) * (1 + 0.12 * Math.sin(t * 11 + L[3]));
        var rr = []; for (var j = 0; j <= NS; j++) { var an = j / NS * Math.PI * 2; rr.push([cx + Math.cos(an) * r, cy + Math.sin(an * 2 + t * 5) * r * 0.08, cz + Math.sin(an) * r]); } ring.push(rr);
      }
      for (k = 0; k < ring.length - 1; k++) for (var j2 = 0; j2 < NS; j2++) { var A = ring[k][j2], B = ring[k + 1][j2], C = ring[k + 1][j2 + 1], D = ring[k][j2 + 1]; p.push.apply(p, A.concat(C, B, A, D, C)); }
      var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals();
      ctx.K.add(g, W.mat(0, 0, 0, 1, 1, 1), col(L[2]), { kind: 8, mat: 'kemuri' });
    });
  }
  touroku('神社のどんど焼き', {
    setsumei: 'どんど焼き(正月)。"x" "z" "地面"・"おき火"',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, 0), R = rnd(row), i, a;
      W.geo(T.cyl24, 0, 0.004, 0, 7.0, 0.03, 7.0, '#d9cba4', { kind: 8 });
      W.geo(T.cyl16, 0, 0.02, 0, 3.4, 0.02, 3.4, '#5a4a3e', { kind: 8 });
      for (i = 0; i < 28; i++) { a = i / 28 * Math.PI * 2 + R() * 0.08; var s = 0.24 + R() * 0.12; W.geo(T.ball0, Math.cos(a) * 3.5, 0.0, Math.sin(a) * 3.5, s * 1.4, s * 0.7, s, ['#8f897c', '#a19b8e', '#7f7a6f', '#96907f'][i % 4], { kind: 4, rot: R() * 3 }); }
      var KUI = 10, kp = [];
      for (i = 0; i < KUI; i++) { a = (i + 0.5) / KUI * Math.PI * 2; var kx = Math.cos(a) * 3.75, kz = Math.sin(a) * 3.75; kp.push(W.pt(kx, 0.5, kz)); W.box(kx, 0, kz, 0.06, 0.55, 0.06, '#7a6a52', { kind: 8 }); }
      for (i = 0; i < KUI; i++) { var p0 = kp[i], p1 = kp[(i + 1) % KUI], pm = p0.clone().add(p1).multiplyScalar(0.5); pm.y -= 0.07; tsutsu(ctx, p0, pm, 0.012, '#d8cba0'); tsutsu(ctx, pm, p1, 0.012, '#d8cba0'); }
      dondoYagura(ctx, W, R);
      dondoHonoo(ctx, W, R, false);
      dondoKemuri(ctx, W, R);
      ctx.glow(W.pt(0, 1.6, 0), 7.5, '#ffa04a', 5); ctx.glow(W.pt(0, 1.2, 0), 3.4, '#ffe0a0', 5); ctx.glow(W.pt(0, 3.4, 0), 4.0, '#ff8a3a', 5);
      if (ctx.tamari) { ctx.tamari(W.pt(0, tamariY(row), 0), row['照らす'] || 8, '#b8640e', 5); ctx.tamari(W.pt(0.3, tamariY(row), 0.3), (row['照らす'] || 8) * 0.55, '#e0962c', 5); }
      (row['照り返し'] || []).forEach(function (q) { for (var k = 0; k < 2; k++) teriAkari(ctx, W.mat(q[0], q[3] / 2, q[1], q[2], q[3], 1), k ? '#c86a2a' : '#ffa04a', 24); });
      okibiKaku(ctx, row, R);
    },
    C: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, 0), R = rnd(row);
      W.geo(T.cone8, 0, 0, 0, 2.5, 3.6, 2.5, '#6f8a3e', { kind: 8 });
      dondoHonoo(ctx, W, R, true);
      ctx.glow(W.pt(0, 1.6, 0), 7.5, '#ffa04a', 5);
      if (ctx.tamari) { ctx.tamari(W.pt(0, tamariY(row), 0), row['照らす'] || 8, '#b8640e', 5); ctx.tamari(W.pt(0.3, tamariY(row), 0.3), (row['照らす'] || 8) * 0.55, '#e0962c', 5); }
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.hashira(row.x, row.z, 3.75, y - 0.2, y + 1.0); }
  });
  function okibiKaku(ctx, row, R) {
    (row['おき火'] || []).forEach(function (q) {
      var y = BU.jimen(row, q[0], q[1]), W = ctx.waku(q[0], y, q[1], R() * 6), i, a;
      W.geo(T.cyl16, 0, 0.006, 0, 1.5, 0.02, 1.5, '#3a322c', { kind: 8 });
      for (i = 0; i < 12; i++) { a = i / 12 * Math.PI * 2; var s = 0.16 + R() * 0.08; W.geo(T.ball0, Math.cos(a) * 0.78, 0, Math.sin(a) * 0.78, s * 1.3, s * 0.8, s, ['#7f7a6f', '#8f897c', '#6f6a60'][i % 3], { kind: 4 }); }
      for (i = 0; i < 16; i++) { a = R() * 6.28; var rr = R() * 0.55, bs = 0.08 + R() * 0.08; W.box(Math.cos(a) * rr, 0.02, Math.sin(a) * rr, bs, 0.05, bs * 0.7, i % 3 ? '#2a2420' : '#ff6a2a', i % 3 ? { kind: 8, rot: R() * 3 } : { kind: 8, kumi: 5, rot: R() * 3 }); }
      for (i = 0; i < 6; i++) { a = R() * 6.28; rr = R() * 0.4; W.box(Math.cos(a) * rr, 0.03, Math.sin(a) * rr, 0.1, 0.04, 0.08, '#ffb050', { kind: 8, kumi: 5, rot: R() * 3 }); }
      var HH = honooHina(); for (i = 0; i < 5; i++) { a = i / 5 * Math.PI * 2 + R(); var rr2 = 0.15 + R() * 0.25, b0 = W.pt(Math.cos(a) * rr2, 0.02, Math.sin(a) * rr2); tsutsu(ctx, b0, b0.clone().add(new V3(0, 0.16 + R() * 0.16, 0)), 0.06 + R() * 0.03, i % 3 ? '#f06a2a' : '#ffb03a', { kind: 8, kumi: 4, tane: 0.4 }, HH[i % 3]); }
      for (i = 0; i < 6; i++) { a = i / 6 * Math.PI * 2 + 0.3; W.geo(T.ball0, Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8, 0.3, 0.26, 0.24, '#8a857a', { kind: 4, rot: R() * 3 }); }
      ctx.glow(W.pt(0, 0.25, 0), 1.6, '#ff8a3a', 5);
      if (ctx.tamari) ctx.tamari(W.pt(0, tamariY(row), 0), 2.0, '#ff7a30', 5);
    });
  }
  touroku('神社の火の番の道具', {
    setsumei: 'どんど焼きの そなえ(正月)。"種類": 水おけ・バケツ・消火器',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), k = row['種類'];
      if (k === '水おけ') {
        W.geo(T.cyl16, 0, 0, 0, 0.9, 0.55, 0.9, '#8a6a48', { kind: 8 });
        [0.08, 0.42].forEach(function (h) { W.geo(T.cyl16, 0, h, 0, 0.92, 0.04, 0.92, '#3a3a3a', { kind: 8 }); });
        W.geo(T.cyl16, 0, 0.5, 0, 0.8, 0.02, 0.8, '#5a8aa0', { kind: 8 });
        if (row['字']) { W.box(0, 0.16, 0.455, 0.42, 0.24, 0.01, '#c8352e', { kind: 8 }); hori(ctx, row['字'], 0.36, W.mat(0, 0.28, 0.462, 1, 1, 1)); }
        W.geo(T.cyl8, 0.12, 0.52, 0.05, 0.16, 0.02, 0.16, '#c8a060', { kind: 8 });
        tsutsu(ctx, W.pt(0.12, 0.54, 0.05), W.pt(0.55, 0.62, 0.32), 0.012, '#c8a060');
      } else if (k === 'バケツ') {
        for (var i = 0; i < 3; i++) { var bx = (i - 1) * 0.34; W.geo(T.cyl16, bx, 0, 0, 0.3, 0.3, 0.3, '#c8352e', { kind: 8 }); W.geo(T.cyl16, bx, 0.28, 0, 0.26, 0.01, 0.26, '#5a8aa0', { kind: 8 }); }
        W.geo(T.cyl16, 0, 0.3, -0.55, 0.3, 0.3, 0.3, '#c8352e', { kind: 8, rx: 0.2 });
      } else {
        W.box(0, 0, 0, 0.36, 0.05, 0.3, '#5a5a5a', { kind: 8 });
        W.geo(T.cyl16, 0, 0.05, 0, 0.18, 0.48, 0.18, '#d12f28', { kind: 8 });
        W.geo(T.cone8, 0, 0.53, 0, 0.18, 0.06, 0.18, '#d12f28', { kind: 8 });
        W.box(0, 0.57, 0, 0.05, 0.06, 0.05, '#2a2a2a', { kind: 8 }); W.box(0.04, 0.62, 0, 0.12, 0.02, 0.03, '#2a2a2a', { kind: 8 });
        tsutsu(ctx, W.pt(0.03, 0.58, 0.03), W.pt(0.1, 0.2, 0.1), 0.012, '#1f1f1f');
        if (row['字']) { W.box(0, 0.75, -0.1, 0.05, 0.5, 0.05, '#8a8a8a', { kind: 8 }); W.box(0, 1.1, -0.07, 0.34, 0.16, 0.01, '#d12f28', { kind: 8 }); hori(ctx, row['字'], 0.28, W.mat(0, 1.18, -0.062, 1, 1, 1)); }
      }
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z), k = row['種類']; AT.hashira(row.x, row.z, k === '水おけ' ? 0.5 : k === 'バケツ' ? 0.6 : 0.25, y, y + 0.7); }
  });
  touroku('神社の丸太の腰かけ', {
    setsumei: '丸太の腰かけ(正月・どんど焼きのまわり)。"長さ"・"向き"',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'] || 1.8;
      [-1, 1].forEach(function (s) { W.geo(T.cyl8, s * (L / 2 - 0.3), 0, 0, 0.3, 0.22, 0.3, '#7a5c40', { kind: 8 }); });
      W.geo(T.cyl8, -L / 2, 0.42, 0, L, 0.42, 0.42, '#8a6a48', { kind: 8, rz: -Math.PI / 2 });
      [-1, 1].forEach(function (s) { W.geo(T.cyl8, s * (L / 2 + 0.005), 0.42, 0, 0.01, 0.36, 0.36, '#c8a878', { kind: 8, rz: Math.PI / 2 }); });
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), (row['長さ'] || 1.8) + 0.1, 0.5, y, y + 0.45); }
  });
  touroku('神社の縁台', {
    setsumei: '遊び場の縁台(正月)。"長さ"・"のせる"',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'] || 1.8, D = 0.6, R = rnd(row);
      [-1, 1].forEach(function (s) { [-1, 1].forEach(function (t) { W.box(s * (L / 2 - 0.08), 0, t * (D / 2 - 0.07), 0.07, 0.4, 0.07, '#6f5238', { kind: 8 }); }); });
      W.box(0, 0.4, 0, L, 0.05, D, '#9c7c58', { kind: 8 });
      W.box(0, 0.45, 0, L - 0.1, 0.012, D + 0.04, '#b8322a', { kind: 8 });
      W.box(0, 0.33, D / 2 - 0.02, L - 0.1, 0.13, 0.012, '#b8322a', { kind: 8 });
      var n = row['のせる'];
      if (n === '羽子板') {
        [[-0.35, 0.3, '#f2e6c8'], [0.15, -0.25, '#e9d6b0']].forEach(function (q) {
          W.box(q[0], 0.465, 0, 0.18, 0.012, 0.36, q[2], { kind: 8, rot: q[1] }); W.box(q[0], 0.475, 0, 0.12, 0.004, 0.2, '#d2574a', { kind: 8, rot: q[1] });
          var hx = Math.sin(q[1]) * 0.26, hz = Math.cos(q[1]) * 0.26; W.box(q[0] + hx, 0.465, hz, 0.05, 0.016, 0.16, '#a07a50', { kind: 8, rot: q[1] });
        });
        W.geo(T.ball0, 0.55, 0.47, 0.05, 0.05, 0.05, 0.05, '#1a1a1a', { kind: 8 });
        ['#d8433a', '#f2c84a', '#3a8a5a'].forEach(function (c, i) { W.geo(T.cone8, 0.55 + (i - 1) * 0.02, 0.48, 0.05, 0.04, 0.12, 0.012, c, { kind: 8, rz: (i - 1) * 0.4 }); });
      } else if (n === 'こま') {
        for (var k = 0; k < 2; k++) koma(W, -0.5 + k * 0.35, 0.465, 0.05, k);
        tsutsu(ctx, W.pt(0.3, 0.47, 0.0), W.pt(0.75, 0.47, 0.15), 0.006, '#e8e0c8');
      }
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), (row['長さ'] || 1.8) + 0.05, 0.65, y, y + 0.48); }
  });
  function koma(W, x, y, z, k) {
    var C = [['#c8352e', '#f2c84a'], ['#2f6a9a', '#f4efe6'], ['#3a8a5a', '#f2c84a']][k % 3];
    W.geo(T.cone8, x, y + 0.075, z, 0.12, 0.07, 0.12, C[0], { kind: 8, rx: Math.PI });
    W.geo(T.cyl16, x, y + 0.075, z, 0.12, 0.018, 0.12, C[1], { kind: 8 });
    W.geo(T.cone8, x, y + 0.093, z, 0.1, 0.03, 0.1, C[0], { kind: 8 });
    W.geo(T.cyl8, x, y + 0.0, z, 0.012, 0.16, 0.012, '#6a4a30', { kind: 8 });
  }
  touroku('神社の遊びの台', {
    setsumei: '遊び場の台(正月)。"種類": 福笑い・こま',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row);
      if (row['種類'] === '福笑い') {
        var f = row['大きさ'] || 1;
        [-1, 1].forEach(function (s) { [-1, 1].forEach(function (t) { W.box(s * 0.4 * f, 0, t * 0.24 * f, 0.06, 0.33, 0.06, '#5a3e2a', { kind: 8 }); }); });
        W.box(0, 0.33, 0, 0.95 * f, 0.04, 0.62 * f, '#6f4a30', { kind: 8 });
        var t = 0.372;
        W.box(0, t, 0, 0.5 * f, 0.004, 0.42 * f * 1.12, '#f6f0e2', { kind: 8 });
        W.geo(T.cyl24, 0, t + 0.003, 0.0, 0.36 * f * 1.2, 0.002, 0.42 * f * 1.12, '#f2cfa6', { kind: 8 });
        W.geo(T.cyl16, 0.0, t + 0.004, -0.2 * f, 0.36 * f * 1.2, 0.002, 0.12 * f, '#2a2422', { kind: 8 });
        W.box(-0.09 * f, t + 0.006, -0.06 * f, 0.08 * f, 0.002, 0.016 * f * 1.5, '#2a2422', { kind: 8, rot: 0.5 }); W.box(0.1 * f, t + 0.006, -0.02 * f, 0.08 * f, 0.002, 0.016 * f * 1.5, '#2a2422', { kind: 8, rot: -0.2 });
        W.geo(T.cyl8, -0.07 * f, t + 0.006, 0.0, 0.05 * f, 0.002, 0.035 * f, '#2a2422', { kind: 8 }); W.geo(T.cyl8, 0.12 * f, t + 0.006, 0.06 * f, 0.05 * f, 0.002, 0.035 * f, '#2a2422', { kind: 8 });
        W.geo(T.cyl8, 0.03 * f, t + 0.006, 0.05 * f, 0.04 * f, 0.002, 0.07 * f, '#d9a07a', { kind: 8 });
        W.box(-0.04 * f, t + 0.006, 0.15 * f, 0.12 * f, 0.002, 0.03 * f, '#c8463a', { kind: 8, rot: 0.35 });
        W.geo(T.cyl8, 0.34 * f, t + 0.004, 0.18 * f, 0.05 * f, 0.002, 0.035 * f, '#2a2422', { kind: 8 });
        W.box(-0.32 * f, t, 0.1 * f, 0.24, 0.025, 0.08, '#f4efe6', { kind: 8, rot: 0.3 }); W.box(-0.32 * f, t + 0.026, 0.1 * f, 0.2, 0.004, 0.02, '#3a5a9a', { kind: 8, rot: 0.3 });
      } else {
        var g = row['大きさ'] || 1, D = 1.3 * g;
        W.geo(T.cyl24, 0, 0, 0, D, 0.32, D, '#b89a6a', { kind: 8 });
        W.geo(T.cyl24, 0, 0.32, 0, D * 0.96, 0.012, D * 0.96, '#d4bf86', { kind: 8 });
        for (var q = 0; q < 20; q++) { var aa = q / 20 * Math.PI * 2, rr = D * 0.45; W.geo(T.cyl8, Math.cos(aa) * rr, 0.33, Math.sin(aa) * rr, 0.08, 0.08, 0.2 * g, '#c4a464', { kind: 8, rx: Math.PI / 2, rot: -aa }); }
        W.geo(T.cyl16, 0, 0.334, 0, 0.9 * g, 0.004, 0.9 * g, '#b89e62', { kind: 8 });
        koma(W, -0.18 * g, 0.334, 0.1 * g, 0); koma(W, 0.22 * g, 0.334, -0.12 * g, 1); koma(W, 0.05 * g, 0.334, 0.3 * g, 0);
        W.geo(T.cone8, 0.05, 0.39, 0.32, 0.07, 0.12, 0.12, '#3a8a5a', { kind: 8, rz: 1.45 });
      }
    },
    C: function () { },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); if (row['種類'] === '福笑い') AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.0, 0.7, y, y + 0.4); else AT.hashira(row.x, row.z, 0.68 * (row['大きさ'] || 1), y, y + 0.35); }
  });
  touroku('神社の遊びの店', {
    setsumei: '正月の遊び場の小さな店(紅白幕・看板・竹垣)。"はば"・"字"・"種類"',
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), w = row['はば'] || 2.6, H = 2.25, i;
      var tk = function (a, b, r) { tsutsu(ctx, W.pt(a[0], a[1], a[2]), W.pt(b[0], b[1], b[2]), r || 0.04, '#7da343', { kind: 8 }); };
      tk([-w / 2, 0, 0], [-w / 2, H + 0.65, 0], 0.045); tk([w / 2, 0, 0], [w / 2, H + 0.65, 0], 0.045); tk([-w / 2 - 0.1, H, 0.02], [w / 2 + 0.1, H, 0.02], 0.035);
      var n = Math.max(6, Math.round(w / 0.3)), sw = (w - 0.06) / n;
      for (i = 0; i < n; i++) W.box(-w / 2 + 0.03 + sw * (i + 0.5), 0.3, (i % 2 ? 0.025 : -0.005), sw + 0.004, H - 0.32, 0.02, i % 2 ? '#f5f1e8' : '#c8302a', { kind: 8 });
      W.box(0, H - 0.14, 0.04, w - 0.04, 0.12, 0.022, '#2f3a5a', { kind: 8 });
      [-1, 1].forEach(function (sd) {
        for (var k = 0; k < 6; k++) tk([sd * w / 2, 0, 0.22 * k + 0.15], [sd * w / 2, 0.85, 0.22 * k + 0.15], 0.022);
        tk([sd * w / 2, 0.7, 0.1], [sd * w / 2, 0.7, 1.35], 0.02); tk([sd * w / 2, 0.35, 0.1], [sd * w / 2, 0.35, 1.35], 0.02);
      });
      var bw = Math.min(w * 0.82, 2.0), bh = 0.58, by = H + 0.04;
      W.box(0, by - 0.03, 0.06, bw + 0.08, bh + 0.06, 0.05, '#4a3626', { kind: 8 });
      W.box(0, by, 0.09, bw, bh, 0.01, '#f8f4ea', { kind: 8 });
      if (row['字']) { var ww = Math.min(bw * 0.9, 0.36 * horiTate(row['字'])); hori(ctx, row['字'], ww, W.mat(0, by + bh / 2, 0.0965, 1, 1, 1), { kumi: 0 }); }
      teriAkari(ctx, W.mat(0, by + bh / 2, 0.1, bw, bh, 1), row['照り返しの色']);
      if (row['種類'] === '羽根つき' && !(HZ.hinshitsu && HZ.hinshitsu.ban === 'satsuei')) {
        var L = row['線'] || [1.3, 5.1];
        L.forEach(function (zz) { W.box(0, 0.006, zz, 0.7, 0.004, 0.06, '#f2efe6', { kind: 8 }); W.box(0, 0.006, zz, 0.06, 0.004, 0.5, '#f2efe6', { kind: 8 }); });
        W.box(0, 0.006, (L[0] + L[1]) / 2, 2.2, 0.004, 0.06, '#f2efe6', { kind: 8 });
      }
    },
    C: function (ctx, row) { var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), w = row['はば'] || 2.6; W.box(0, 0.3, 0, w, 1.95, 0.03, '#d98a80', { kind: 8 }); },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), (row['はば'] || 2.6) + 0.1, 0.12, y, y + 2.3); }
  });
  if (!BU.defs['提灯の列']) BU.defs['提灯の列'] = BU.defs['神社の提灯の列'];
  ['神社の絵馬掛け', '神社のおみくじ結び', '神社の掲示板', '神社の紅白の幕', '神社の参道', '神社ののぼり台'].forEach(function (n) { if (BU.defs[n]) BU.defs[n].C = function () { }; });
})();
