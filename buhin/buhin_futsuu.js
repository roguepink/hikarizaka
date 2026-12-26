(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  function rnd(row) { var s = 7, id = String(row.id || ''); for (var i = 0; i < id.length; i++) s = (s * 31 + id.charCodeAt(i)) | 0; return HZ.rand(s); }
  BU.rnd = rnd;
  var MADO_HIRU = ['#7d9bb7', '#8aa6bf', '#9ab2c6', '#7590ad', '#a9bccb'];
  BU.mado = function (W, face, d, u, v, w, h, R, kumi) {
    W.men(face, d, u, v, w, h, MADO_HIRU[(R() * MADO_HIRU.length) | 0], { kind: 9, kumi: kumi || 1, tane: R() });
  };
  BU.touroku('箱', {
    setsumei: '箱の建物・物置。"屋根": 切妻・寄棟・片流れ・陸。"のきした": {面, 出}。"あたり": "kabe" でぶつかる',
    B: function (ctx, row) {
      var p = BU.ichi(row), y = BU.jimen(row, p[0], p[1]), L = row['長さ'] || 2, D = row['奥行き'] || 2, H = row['高さ'] || 3, R = rnd(row);
      var W = ctx.waku(p[0], y, p[1], BU.muki(row['向き'])), kabe = row['壁'] || '#e6e1d4';
      W.box(0, -0.4, 0, L + 0.2, 0.4, D + 0.2, '#bdb7aa', { kind: 1 });
      W.box(0, 0, 0, L, H, D, kabe, { moyou: row['模様'] || (H > 4 ? 'モルタル' : null) });
      if (row['屋根'] && row['屋根'] !== '陸') W.yane(row['屋根'], 0, H, 0, L, D, Math.min(D, L) * 0.3, row['屋根の色'] || '#5b5e62', { noki: 0.4 });
      else W.box(0, H, 0, L + 0.1, 0.3, D + 0.1, '#c9c6bd', { kind: 5 });
      if (H > 2.4) { var n = Math.max(1, Math.floor(L / 3.5)); for (var i = 0; i < n; i++) BU.mado(W, 'f', D / 2 + 0.02, -L / 2 + (i + 0.5) * L / n, 1.0, 1.2, 1.0, R, 5); }
      var N = row['のきした'];
      if (N) { var f = N['面'] === '北' ? Math.PI : N['面'] === '東' ? -Math.PI / 2 : N['面'] === '西' ? Math.PI / 2 : 0; var W2 = ctx.waku(p[0], y, p[1], BU.muki(row['向き']) + f); W2.box(0, 2.7, D / 2 + N['出'] / 2, L, 0.15, N['出'], '#d9d4c9', { kind: 5 }); }
    },
    atari: function (row, AT) { if (row['あたり'] === 'kabe' || row['あたり'] == null && (row['高さ'] || 0) > 1.2) AT.hakoAtari(row); }
  });
  var SPQ = function () { return HZ.hinshitsu && HZ.hinshitsu.namae === 'sp'; };
  var EIGA = function () { return !HZ.hinshitsu || HZ.hinshitsu.namae === 'eiga'; };
  var SAIF = function () { var h = window.HZ && window.HZ.hinshitsu; return (h && h.dan && h.dan['細部']) | 0; };
  function seedR(s) { var h = 7; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return HZ.rand(h); }
  BU.seedR = seedR;
  function col(c) { return typeof c === 'string' ? HZ.col(c) : c; }
  function kurai(hex, k) { var c = (typeof hex === 'string' ? HZ.col(hex) : hex).clone(); c.multiplyScalar(k); return c; }
  var BOX5 = (function () {
    var g = T.box, out = new THREE.BufferGeometry(), keep = [];
    for (var f = 0; f < 6; f++) if (f !== 3) keep.push(f);
    ['position', 'normal', 'uv'].forEach(function (k) {
      var a = g.attributes[k], n = a.itemSize, src = a.array, dst = new Float32Array(keep.length * 6 * n), q = 0;
      keep.forEach(function (f) { for (var i = f * 6 * n; i < (f + 1) * 6 * n; i++) dst[q++] = src[i]; });
      out.setAttribute(k, new THREE.BufferAttribute(dst, n));
    });
    return out;
  })();
  BU.BOX5 = BOX5;
  var BOX4 = (function () {
    var g = T.box, out = new THREE.BufferGeometry(), keep = [0, 1, 4, 5];
    ['position', 'normal', 'uv'].forEach(function (k) {
      var a = g.attributes[k], n = a.itemSize, src = a.array, dst = new Float32Array(keep.length * 6 * n), q = 0;
      keep.forEach(function (f) { for (var i = f * 6 * n; i < (f + 1) * 6 * n; i++) dst[q++] = src[i]; });
      out.setAttribute(k, new THREE.BufferAttribute(dst, n));
    });
    return out;
  })();
  function triGeo(pts) {
    var g = new THREE.BufferGeometry(), p = [];
    pts.forEach(function (q) { p.push(q[0], q[1], 0); });
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals();
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2));
    return g;
  }
  var TRI = triGeo([[-0.5, 0], [0.5, 0], [0, 1]]);
  var TRI_D = triGeo([[-0.5, 1], [0, 0], [0.5, 1]]);
  BU.TRI = TRI; BU.TRI_D = TRI_D;
  var TAPER8 = new THREE.CylinderGeometry(0.31, 0.5, 1, 8).toNonIndexed(); TAPER8.translate(0, 0.5, 0);
  var _E = new THREE.Euler(), _Qa = new THREE.Quaternion(), _Pa = new V3(), _Sa = new V3(), _Ma = new THREE.Matrix4(), _Y = new V3(0, 1, 0);
  function wm(W, lx, ly, lz, sx, sy, sz, ry, rx, rz) {
    _E.set(rx || 0, ry || 0, rz || 0, 'YXZ'); _Qa.setFromEuler(_E);
    _Ma.compose(_Pa.set(lx, ly, lz), _Qa, _Sa.set(sx, sy, sz));
    return new THREE.Matrix4().multiplyMatrices(W.F, _Ma);
  }
  BU.wm = wm;
  function put(W, geom, m, cl, o) { W.K.add(geom, m, col(cl), o || { kind: 8 }); }
  function sub(W, lx, ly, lz, r) {
    var w = Object.create(BU.Waku.prototype); w.ctx = W.ctx; w.K = W.K;
    w.F = new THREE.Matrix4().multiplyMatrices(W.F, new THREE.Matrix4().compose(new V3(lx, ly, lz), new THREE.Quaternion().setFromAxisAngle(_Y, r || 0), new V3(1, 1, 1)));
    return w;
  }
  BU.sub = sub;
  var FACE_R = { f: 0, b: Math.PI, r: Math.PI / 2, l: -Math.PI / 2 };
  function faceBox(W, face, d, u, v, w, h, dep, cl, o) {
    var lx, lz, rot = FACE_R[face];
    if (face === 'f') { lx = u; lz = d + dep / 2; } else if (face === 'b') { lx = -u; lz = -d - dep / 2; }
    else if (face === 'r') { lx = d + dep / 2; lz = -u; } else { lx = -d - dep / 2; lz = u; }
    put(W, BOX5, wm(W, lx, v, lz, w, h, dep, rot), cl, o || { kind: 4 });
  }
  BU.faceBox = faceBox;
  var _mb = new THREE.Matrix4(), _X = new V3(), _Yv = new V3(), _Zv = new V3();
  function nekase(K, a, b, w, cl, o, lift) {
    var dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.sqrt(dx * dx + dy * dy + dz * dz); if (L < 1e-3) return;
    var h = Math.hypot(dx, dz) || 1;
    _X.set(dx / L, dy / L, dz / L); _Yv.set(dz / h, 0, -dx / h); _Zv.crossVectors(_X, _Yv).normalize();
    _mb.makeBasis(_X.multiplyScalar(L), _Yv.multiplyScalar(w), _Zv);
    _mb.setPosition((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (lift || 0), (a[2] + b[2]) / 2);
    K.add(T.plane, _mb, col(cl), o || { kind: 2 });
  }
  BU.nekase = nekase;
  var ROADS = null;
  function roadL(id) {
    if (!ROADS) { ROADS = {}; (HZ.chikei.roads || []).forEach(function (L) { ROADS[L.row.id] = L; }); }
    return ROADS[id];
  }
  function roadY(id, x, z) { var L = id && roadL(id); return L ? HZ.chikei.layerH(L, x, z) : HZ.chikei.H(x, z); }
  BU.roadY = roadY;
  function onRoad(id, x, z) { var L = HZ.chikei.layerAt(x, z); return !!(L && L.row && L.row.id === id); }
  var BASHO_A = null;
  function bashoAt(x, z) {
    if (!BASHO_A) { BASHO_A = ((HZ.S.basho_hyou || {})['場所'] || []).map(function (b) { return { id: b.id, A: b['A の範囲'] }; }).filter(function (b) { return b.A; }); }
    for (var i = 0; i < BASHO_A.length; i++) { var A = BASHO_A[i].A; if (x >= A.x[0] && x <= A.x[1] && z >= A.z[0] && z <= A.z[1]) return BASHO_A[i].id; }
    return null;
  }
  function machiKimari(row, name, dflt) {
    if (row._basho) return BU.kimari(row, name, dflt);
    var out = {}, k;
    for (k in (dflt || {})) out[k] = dflt[k];
    for (k in row) out[k] = row[k];
    var p = BU.ichi(row), b = bashoAt(p[0], p[1]), B = b && HZ.S.basho[b], K = B && B['部品の決まり'] && B['部品の決まり'][name];
    if (K) for (k in K) out[k] = K[k];
    return out;
  }
  BU.machiKimari = machiKimari;
  var KESU = null;
  function kesu(row) {
    if (!KESU) { KESU = []; var B = HZ.S.basho || {}; Object.keys(B).forEach(function (k) { (B[k]['町じゅうの置き物を消す'] || []).forEach(function (s) { KESU.push(String(s)); }); }); }
    if (!KESU.length || !row.id || row._basho) return false;
    for (var i = 0; i < KESU.length; i++) if (row.id === KESU[i] || row.id.indexOf(KESU[i]) === 0) return true;
    return false;
  }
  BU.kesu = kesu;
  function nothing() {}
  var FH = 2.8;
  var SASH = { '昭和': '#7a6a57', '平成': '#c4c7c9', '新しい': '#34363a' };
  var TOI = { '昭和': '#8c8174', '平成': '#d6d2c9', '新しい': '#3a3b3e' };
  var LACE = ['#d9dbd5', '#e0dccf', '#d3d8d6', '#cfd2d0'];
  var DOOR = ['#5b4636', '#6e5440', '#3e3f42', '#7a6248', '#4a4f55', '#8b7a66', '#3b4a52'];
  var GREEN = ['#4f7f45', '#5c8c4b', '#47753f', '#68934f', '#3f6a3e'];
  var SENTAKU = ['#f0eee6', '#e8c9c4', '#c6d6e6', '#efe0b2', '#a9c6a1', '#cfc2df', '#e6e2d6', '#9fb6cf', '#e8b48f'];
  function ieJoho(row) {
    if (row._ie) return row._ie;
    var r = machiKimari(row, '家', {}), t = r['つくり'] || {}, ka = r['型'] || '平成', R = seedR(row.id + '/ie');
    var J = { r: r, t: t, ka: ka, L: r['間口'], D: r['奥行'], kai: r['階'] || 2 };
    J.H = J.kai === 1 ? 3.0 : J.kai * FH;
    J.kata = r['形'] || '切妻';
    J.sash = SASH[ka] || SASH['平成']; J.toi = TOI[ka] || TOI['平成'];
    J.noki = ka === '昭和' ? 0.7 : ka === '平成' ? 0.45 : 0.15;
    J.pitch = ka === '昭和' ? 0.5 : ka === '平成' ? 0.4 : 0.22;
    J.kabe = r['壁'] || '#efece4'; J.yane = r['屋根'] || '#5b5e62';
    var yn = r['屋根の名前'] || '';
    J.yaneMoyou = /瓦/.test(yn) ? '瓦' : /ガルバ/.test(yn) ? '波板' : /防水/.test(yn) ? 'コンクリート' : 'スレート';
    J.kabeMoyou = J.kabe === '#2a2622' ? '板張り' : J.kabe === '#9ea2a5' ? '波板' : ka === '昭和' ? 'モルタル' : 'サイディング';
    if (t['壁の模様']) J.kabeMoyou = t['壁の模様'];
    if (t['サッシ']) J.sash = t['サッシ'];
    J.door = DOOR[(R() * DOOR.length) | 0];
    J.g = t['玄関'] || 1;
    J.aki = t['あき'] || [1, 1, 1.5, 1];
    J.akari = t['明かり'] != null ? t['明かり'] : 0;
    var bal = t['ベランダ'];
    J.bal = bal && J.kai >= 2 ? { men: bal['面'] === '前' ? 'f' : 'b', kata: bal['形'] || '格子', w: Math.max(2.4, Math.min(J.L - 0.6, J.L * (bal['はば'] || 0.6))) } : null;
    if (J.bal) J.bal.u = (R() - 0.5) * (J.L - J.bal.w) * 0.8;
    J.mado = madoList(J, seedR(row.id + '/' + (t['窓の種'] || 0)));
    row._ie = J;
    return J;
  }
  function madoList(J, R) {
    var L = J.L, D = J.D, ka = J.ka, out = [], g = J.g;
    function tane(fl) { if (J.akari >= 5) return 0.999; return HZ.clamp(0.12 + R() * 0.72 + J.akari + (fl > 0 ? 0.06 : 0), 0.001, 0.999); }
    function add(face, u, v, w, h, typ, fl) { out.push({ f: face, u: u, v: v, w: w, h: h, typ: typ, tane: tane(fl), fl: fl, iro: R() }); }
    function lay(face, a, b, list, fl) {
      var n = list.length; if (!n || b - a < 0.8) return;
      for (var i = 0; i < n; i++) {
        var c = a + (i + 0.5) * (b - a) / n, s = list[i], room = (b - a) / n - 0.3;
        var w = Math.min(s[0], room); if (w < 0.35) continue;
        add(face, c, s[2], w, s[1], s[3], fl);
      }
    }
    var KOSHI = [1.69, 1.17, 0.9, 'koshi'], KOSHI_S = [1.2, 1.1, 0.95, 'koshi'], KO = [0.6, 0.9, 1.2, 'ko'], HAKI = [1.69, 2.0, 0.0, 'haki'],
      SLIT = [0.4, 1.8, 0.3, 'slit'], SQ = [0.8, 0.8, 1.4, 'sq'], YOKO = [1.6, 0.5, 1.75, 'slit'];
    var fl, F = J.kai;
    for (fl = 0; fl < F; fl++) {
      var v0 = fl * FH;
      function vv(s) { return [s[0], s[1], s[2] + v0, s[3]]; }
      if (fl === 0) {
        var a = g > 0 ? -L / 2 + 0.5 : -L / 2 + 2.3, b = g > 0 ? L / 2 - 2.3 : L / 2 - 0.5;
        if (ka === '新しい') lay('f', a, b, L > 8 ? [vv(SQ), vv(SLIT)] : [vv(SLIT)], fl);
        else lay('f', a, b, L > 7.5 ? [vv(R() < 0.5 && J.t['出窓'] ? [1.69, 1.17, 0.9, 'demado'] : KOSHI), vv(KO)] : [vv(KO), vv(KOSHI_S)], fl);
        if (ka === '新しい' && R() < 0.6) add('f', g * (L / 2 - 1.75), v0 + 0.3, 0.3, 1.8, 'slit', fl);
      } else {
        var balF = J.bal && J.bal.men === 'f' && fl === 1;
        if (balF) {
          add('f', J.bal.u, v0, Math.min(1.69, J.bal.w - 0.6), 2.0, 'haki', fl);
          var rest = [J.bal.u + J.bal.w / 2 + 0.3, L / 2 - 0.4], rest2 = [-L / 2 + 0.4, J.bal.u - J.bal.w / 2 - 0.3];
          if (rest[1] - rest[0] > 1.2) lay('f', rest[0], rest[1], [vv(ka === '新しい' ? SQ : KO)], fl);
          if (rest2[1] - rest2[0] > 1.2) lay('f', rest2[0], rest2[1], [vv(ka === '新しい' ? SQ : KO)], fl);
        } else if (ka === '新しい') lay('f', -L / 2 + 0.6, L / 2 - 0.6, L > 8 ? [vv(YOKO), vv(SQ)] : [vv(YOKO)], fl);
        else lay('f', -L / 2 + 0.5, L / 2 - 0.5, L > 8.5 ? [vv(KOSHI), vv(KO), vv(KOSHI_S)] : [vv(KOSHI), vv(KOSHI_S)], fl);
      }
      if (fl === 0) lay('b', -L / 2 + 0.5, L / 2 - 0.5, L > 7.5 ? [vv(HAKI), vv(HAKI), vv(KO)] : [vv(HAKI), vv(KO)], fl);
      else {
        var balB = J.bal && J.bal.men === 'b' && fl === 1;
        if (balB) {
          add('b', -J.bal.u, v0, Math.min(1.69, J.bal.w - 0.6), 2.0, 'haki', fl);
          if (J.bal.w > 4.2) add('b', -J.bal.u + (J.bal.w / 2 - 0.9) * (R() < 0.5 ? 1 : -1), v0, 1.2, 2.0, 'haki', fl);
          var rb = [-J.bal.u + J.bal.w / 2 + 0.3, L / 2 - 0.4], rb2 = [-L / 2 + 0.4, -J.bal.u - J.bal.w / 2 - 0.3];
          if (rb[1] - rb[0] > 1.2) lay('b', rb[0], rb[1], [vv(KO)], fl);
          if (rb2[1] - rb2[0] > 1.2) lay('b', rb2[0], rb2[1], [vv(KO)], fl);
        } else lay('b', -L / 2 + 0.5, L / 2 - 0.5, ka === '新しい' ? [vv(YOKO), vv(SQ)] : [vv(KOSHI), vv(KOSHI_S)], fl);
      }
      ['r', 'l'].forEach(function (fc) {
        if (R() < 0.2) return;
        var s = ka === '新しい' ? SLIT : R() < 0.5 ? KO : KOSHI_S;
        add(fc, (R() - 0.5) * (D - 2.2), s[2] + v0, s[0], s[1], s[3], fl);
      });
    }
    return out;
  }
  function madoKaku(W, J, m, lv) {
    var d = ((m.f === 'f' || m.f === 'b') ? J.D / 2 : J.L / 2) + (m.fl === 0 ? (J.o1 || 0) : 0), A = lv === 'A';
    var glass = m.iro < 0.55 ? MADO_HIRU[(m.iro * 9) | 0 % 5] : m.iro < 0.9 ? LACE[((m.iro - 0.55) * 11) | 0 % 4] : '#5f7389';
    if (m.typ === 'demado') {
      faceBox(W, m.f, d, m.u, m.v - 0.1, m.w + 0.2, m.h + 0.2, 0.42, J.kabe, { kind: 4 });
      faceBox(W, m.f, d, m.u, m.v + m.h + 0.1, m.w + 0.3, 0.06, 0.5, J.sash, { kind: 4 });
      d += 0.42;
    }
    if (lv !== 'S') W.men(m.f, d + 0.02, m.u, m.v - 0.04, m.w + 0.08, m.h + 0.08, J.sash, { kind: 4 });
    W.men(m.f, d + 0.035, m.u, m.v, m.w, m.h, glass, { kind: 9, kumi: 1, tane: m.tane });
    if (!A) return;
    if (m.w > 1.0 && m.typ !== 'sq') W.men(m.f, d + 0.045, m.u + (m.typ === 'haki' ? 0 : m.w * 0.02), m.v, 0.045, m.h, J.sash, { kind: 4 });
    if (m.typ !== 'haki' && m.typ !== 'demado') faceBox(W, m.f, d, m.u, m.v - 0.07, m.w + 0.14, 0.035, 0.06, J.sash, { kind: 4 });
    if (m.typ === 'ko' && m.fl === 0 && m.f === 'f') {
      for (var k = 0; k < 5; k++) faceBox(W, m.f, d + 0.04, m.u - m.w / 2 + 0.06 + k * (m.w - 0.12) / 4, m.v - 0.02, 0.025, m.h + 0.04, 0.025, '#b9bcbd', { kind: 4 });
      faceBox(W, m.f, d + 0.04, m.u, m.v + m.h * 0.5, m.w + 0.04, 0.025, 0.025, '#b9bcbd', { kind: 4 });
    }
    var am = J.t['雨戸'];
    if (am === '戸袋' && (m.typ === 'haki' || m.typ === 'koshi')) {
      var sgn = m.iro < 0.5 ? 1 : -1, tw = Math.min(0.9, m.w * 0.52);
      faceBox(W, m.f, d, m.u + sgn * (m.w / 2 + tw / 2 + 0.04), m.v - 0.04, tw, m.h + 0.1, 0.13, kurai(J.kabe === '#2a2622' ? '#5a4a3c' : (m.fl === 0 && J.t['1階の色']) ? J.t['1階の色'] : J.kabe, 0.88), { kind: 4 });
    } else if (am === 'シャッター' && (m.typ === 'haki' || m.typ === 'koshi')) {
      faceBox(W, m.f, d, m.u, m.v + m.h + 0.04, m.w + 0.14, 0.24, 0.2, '#d3d4d1', { kind: 4 });
    }
  }
  function rp(ry, fx, fz) { var c = Math.cos(ry), s = Math.sin(ry); return [fx * c + fz * s, -fx * s + fz * c]; }
  function yaneKiriduma(ctx, W, J, lv, ry, A, B, H) {
    var p = J.pitch, nk = J.noki, ge = Math.max(0.18, nk * 0.6), h = B / 2 * p, bw = B / 2 + nk, a = Math.atan(p), S = bw * Math.sqrt(1 + p * p), th = 0.13;
    var yE = H - nk * p, yR = H + h, mo = { kind: 5, moyou: J.yaneMoyou, uvLocal: [A + 2 * ge, S] };
    [1, -1].forEach(function (sg) {
      var Mz = sg * bw / 2, My = (yR + yE) / 2, oy = My - th * Math.cos(a), oz = Mz - sg * th * Math.sin(a), q = rp(ry, 0, oz);
      put(W, T.box, wm(W, q[0], oy, q[1], A + 2 * ge, th, S, ry, sg * a), J.yane, mo);
      var g2 = rp(ry, 0, sg * (bw - 0.04));
      if (lv !== 'S') put(W, BOX5, wm(W, g2[0], yE - 0.17, g2[1], A + 2 * ge, 0.1, 0.11, ry), J.toi, { kind: 8 });
    });
    put(W, T.box, wm(W, 0, yR - 0.04, 0, A + 2 * ge + 0.04, 0.12, 0.34, ry), kurai(J.yane, 0.85), { kind: 5 });
    [1, -1].forEach(function (sg) {
      var q = rp(ry, sg * A / 2, 0);
      put(W, TRI, wm(W, q[0], H, q[1], B, h, 1, ry + sg * Math.PI / 2), J.kabe, { kind: 4, moyou: J.kabeMoyou });
      if (lv === 'A') { var q2 = rp(ry, sg * (A / 2 + 0.02), 0); put(W, T.plane, wm(W, q2[0], H + h * 0.42, q2[1], 0.36, 0.3, 1, ry + sg * Math.PI / 2), '#cfccc4', { kind: 4 }); }
    });
    if (lv === 'A') yaneDan(W, J, ry, A + 2 * ge, S, a, yR, [1, -1]);
    return { yR: yR, yE: yE, slope: a, S: S, bw: bw };
  }
  function yaneDan(W, J, ry, len, S, a, yR, sides, z0) {
    var dk = kurai(J.yane, 0.72);
    sides.forEach(function (sg) {
      if (J.yaneMoyou === '波板') {
        for (var x = -len / 2 + 0.3; x < len / 2 - 0.1; x += 0.455) {
          var mz = (z0 || 0) + sg * S / 2 * Math.cos(a), my = yR - S / 2 * Math.sin(a), q = rp(ry, x, mz);
          put(W, T.box, wm(W, q[0], my, q[1], 0.035, 0.03, S, ry, sg * a), dk, { kind: 5 });
        }
        return;
      }
      var step = (J.yaneMoyou === '瓦' ? 0.26 : 0.43) * (EIGA() ? 1 : 2), hh = J.yaneMoyou === '瓦' ? 0.04 : 0.018;
      for (var s = step; s < S - 0.06; s += step) {
        var zr = (z0 || 0) + sg * s * Math.cos(a), yr = yR - s * Math.sin(a), q2 = rp(ry, 0, zr);
        put(W, BOX5, wm(W, q2[0], yr, q2[1], len, hh, 0.07, ry, sg * a), dk, { kind: 5 });
      }
    });
  }
  function yaneYosemune(ctx, W, J, lv, ry, A, B, H, irimoya) {
    var p = J.pitch, nk = J.noki, Ap = A + 2 * nk, Bp = B + 2 * nk, h = Bp / 2 * p, k = Math.min(0.5, (Bp / 2) / Ap), yE = H - nk * p, th = 0.1;
    var kk = irimoya ? k * 0.55 : k;
    put(W, T.box, wm(W, 0, yE - th, 0, Ap, th, Bp, ry), J.yane, { kind: 5 });
    put(W, T.hip(kk), wm(W, 0, yE, 0, Ap, h, Bp, ry), J.yane, { kind: 5, moyou: J.yaneMoyou });
    var rl = Ap * (1 - 2 * kk), cap = kurai(J.yane, 0.85);
    if (rl > 0.25) put(W, T.box, wm(W, 0, yE + h - 0.05, 0, rl + 0.1, 0.12, 0.3, ry), cap, { kind: 5 });
    if (lv !== 'S') [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (c) {
      var p0 = rp(ry, c[0] * Ap / 2, c[1] * Bp / 2), p1 = rp(ry, c[0] * rl / 2, 0);
      ctx.bou(W.pt(p0[0], yE + 0.02, p0[1]), W.pt(p1[0], yE + h + 0.02, p1[1]), 0.13, cap, { kind: 5 });
    });
    if (lv !== 'S') [[0, 1, Ap, 0.11], [0, -1, Ap, 0.11], [1, 0, 0.11, Bp], [-1, 0, 0.11, Bp]].forEach(function (g) {
      var q = rp(ry, g[0] * (Ap / 2 - 0.04), g[1] * (Bp / 2 - 0.04));
      put(W, BOX5, wm(W, q[0], yE - th - 0.12, q[1], g[2], 0.1, g[3], ry), J.toi, { kind: 8 });
    });
    if (irimoya) {
      [1, -1].forEach(function (sg) {
        var xt = sg * (Ap / 2 - kk * Ap * 0.5), q = rp(ry, xt, 0);
        put(W, TRI, wm(W, q[0], yE + h * 0.5 - 0.02, q[1], Bp / 2 + 0.12, h * 0.5 + 0.1, 1, ry + sg * Math.PI / 2), '#4b3f35', { kind: 4 });
        var q2 = rp(ry, xt + sg * 0.03, 0);
        put(W, TRI, wm(W, q2[0], yE + h * 0.5 + 0.06, q2[1], Bp / 2 - 0.3, h * 0.5 - 0.22, 1, ry + sg * Math.PI / 2), J.kabe === '#2a2622' ? '#efe9dc' : J.kabe, { kind: 4 });
      });
    }
    if (lv === 'A' && J.yaneMoyou !== '波板') {
      var a = Math.atan(h / (Bp / 2)), a2 = Math.atan(h / Math.max(0.3, kk * Ap)), dk = kurai(J.yane, 0.72), step = (J.yaneMoyou === '瓦' ? 0.26 : 0.43) * (EIGA() ? 1 : 2), hh = J.yaneMoyou === '瓦' ? 0.04 : 0.018;
      var Sf = Math.sqrt(h * h + Bp * Bp / 4), Se = Math.sqrt(h * h + kk * kk * Ap * Ap);
      for (var s = step; s < Sf - 0.08; s += step) {
        var f = s / Sf, wdt = Ap - (Ap - rl) * f;
        [1, -1].forEach(function (sg) { var q = rp(ry, 0, sg * (Bp / 2) * (1 - f)); put(W, BOX5, wm(W, q[0], yE + h * f, q[1], wdt, hh, 0.07, ry, sg * a), dk, { kind: 5 }); });
      }
      for (var s2 = step; s2 < Se - 0.08 && !irimoya; s2 += step) {
        var f2 = s2 / Se, wd2 = Bp * (1 - f2);
        [1, -1].forEach(function (sg) { var q = rp(ry, sg * (Ap / 2 - kk * Ap * f2), 0); put(W, BOX5, wm(W, q[0], yE + h * f2, q[1], 0.07, hh, wd2, ry, 0, -sg * a2), dk, { kind: 5 }); });
      }
    }
    return { yR: yE + h, yE: yE, slope: Math.atan(p), S: Math.sqrt(h * h + Bp * Bp / 4), bw: Bp / 2 };
  }
  function yaneKatanagare(ctx, W, J, lv, ry, A, B, H, p, nf, nb, ge, yaneCol, kabeCol, cx, cz) {
    cx = cx || 0; cz = cz || 0;
    var th = 0.12, a = Math.atan(p), yLow = H - nf * p, yHigh = H + B * p + nb * p, S = (B + nf + nb) * Math.sqrt(1 + p * p);
    var Mz = (B / 2 + nf - B / 2 - nb) / 2, My = (yLow + yHigh) / 2;
    function at(fx, fz) { var q = rp(ry, fx, fz); return [cx + q[0], cz + q[1]]; }
    var w0 = at(0, 0);
    put(W, HZ.hina.katanagare, wm(W, w0[0], H, w0[1], A, B * p, B, ry), kabeCol, { kind: 4, moyou: J.kabeMoyou });
    var o = at(0, Mz - th * Math.sin(a));
    put(W, T.box, wm(W, o[0], My - th * Math.cos(a), o[1], A + 2 * ge, th, S, ry, a), yaneCol, { kind: 5, moyou: J.yaneMoyou, uvLocal: [A + 2 * ge, S] });
    var gq = at(0, B / 2 + nf - 0.04);
    put(W, BOX5, wm(W, gq[0], yLow - 0.16, gq[1], A + 2 * ge, 0.1, 0.11, ry), J.toi, { kind: 8 });
    return { yR: yHigh, yE: yLow, slope: a, S: S, Mz: Mz, My: My, th: th };
  }
  function yaneRiku(W, J, lv, L, D, H) {
    var pc = kurai(J.kabe, 0.94);
    put(W, BOX5, wm(W, 0, H, D / 2 - 0.08, L, 0.65, 0.16), pc, { kind: 4, moyou: J.kabeMoyou });
    put(W, BOX5, wm(W, 0, H, -D / 2 + 0.08, L, 0.65, 0.16), pc, { kind: 4, moyou: J.kabeMoyou });
    put(W, BOX5, wm(W, L / 2 - 0.08, H, 0, 0.16, 0.65, D - 0.32), pc, { kind: 4, moyou: J.kabeMoyou });
    put(W, BOX5, wm(W, -L / 2 + 0.08, H, 0, 0.16, 0.65, D - 0.32), pc, { kind: 4, moyou: J.kabeMoyou });
    put(W, BOX5, wm(W, 0, H, 0, L - 0.3, 0.1, D - 0.3), J.yane, { kind: 5, moyou: 'コンクリート' });
    put(W, BOX5, wm(W, 0, H + 0.65, D / 2 - 0.08, L + 0.02, 0.05, 0.2), '#bfbcb5', { kind: 4 });
    put(W, BOX5, wm(W, 0, H + 0.65, -D / 2 + 0.08, L + 0.02, 0.05, 0.2), '#bfbcb5', { kind: 4 });
    if (lv === 'A') put(W, BOX5, wm(W, -L / 2 - 0.06, -0.45, D / 2 - 0.4, 0.08, H + 0.95, 0.08), J.toi, { kind: 8 });
    return { yR: H + 0.65, yE: H + 0.65, slope: 0, S: 0, bw: D / 2 };
  }
  function shitsugaiki(W, lv) {
    put(W, BOX5, wm(W, 0, 0, 0, 0.8, 0.55, 0.285), '#e1e1db', { kind: 8, kage: true });
    if (lv === 'A') { put(W, T.cyl16, wm(W, -0.1, 0.275, 0.143, 0.42, 0.012, 0.42, 0, Math.PI / 2), '#6f7174', { kind: 8 }); put(W, BOX5, wm(W, 0.33, 0.1, 0.143, 0.1, 0.32, 0.01), '#c9c9c3', { kind: 8 }); }
  }
  function kyuutouki(W) { put(W, BOX5, wm(W, 0, 0, 0, 0.48, 0.62, 0.24), '#ebeae4', { kind: 8 }); }
  function niwaki(ctx, W, x, z, R, ka, lv) {
    var h = 1.4 + R() * 1.6, c = GREEN[(R() * GREEN.length) | 0];
    ctx.bou(W.pt(x, -0.45, z), W.pt(x, -0.45 + h * 0.6, z), 0.12, '#6e5644', { kind: 7 });
    if (ka === '昭和' && R() < 0.6) {
      put(W, lv === 'A' ? T.ball : T.ball0, wm(W, x, -0.45 + h * 0.55, z, 2.0, 0.8, 1.7), '#3f663b', { kind: 7 });
      put(W, lv === 'A' ? T.ball : T.ball0, wm(W, x + 0.3, -0.45 + h * 0.85, z - 0.2, 1.3, 0.6, 1.2), '#4a7342', { kind: 7 });
    } else {
      put(W, lv === 'A' ? T.ball : T.ball0, wm(W, x, -0.45 + h * 0.45, z, 1.4 + R() * 0.6, h * 0.75, 1.4 + R() * 0.6), c, { kind: 7 });
      if (lv === 'A') put(W, T.ball, wm(W, x + 0.35, -0.45 + h * 0.8, z + 0.2, 0.9, 0.7, 0.9), kurai(c, 1.08), { kind: 7 });
    }
  }
  function hachi(W, x, z, R, y) {
    var pc = ['#b5653d', '#8a8f8a', '#c27a4a', '#6a7a8a', '#a65a3a', '#d8d3c6'][(R() * 6) | 0], s = 0.75 + R() * 0.6;
    put(W, T.cyl8, wm(W, x, y, z, 0.28 * s, 0.24 * s, 0.28 * s), pc, { kind: 8 });
    put(W, T.ball0, wm(W, x, y + 0.2 * s, z, 0.38 * s, (0.32 + R() * 0.3) * s, 0.38 * s), GREEN[(R() * 5) | 0], { kind: 7 });
    if (R() < 0.35) put(W, T.ball0, wm(W, x + 0.06, y + 0.38 * s, z, 0.14, 0.12, 0.14), ['#e06a8e', '#f2d24a', '#e8e4f0', '#d84a5a'][(R() * 4) | 0], { kind: 8 });
    if (SAIF() >= 1) {
      put(W, T.cyl8, wm(W, x, y + 0.2 * s, z, 0.31 * s, 0.045 * s, 0.31 * s), kurai(pc, 0.9), { kind: 8 });
      put(W, T.cyl8, wm(W, x, y - 0.012, z, 0.3 * s, 0.026, 0.3 * s), kurai(pc, 0.78), { kind: 8 });
      put(W, T.cyl8, wm(W, x, y + 0.235 * s, z, 0.25 * s, 0.012, 0.25 * s), '#4a3a2c', { kind: 8 });
    }
  }
  function sentakumono(W, x0, x1, y, z, n, R, ry) {
    if (n <= 0) return;
    var step = (x1 - x0) / (n + 0.5);
    for (var i = 0; i < n; i++) {
      var k = R(), w, h;
      if (k < 0.35) { w = 0.5; h = 0.62; } else if (k < 0.6) { w = 0.36; h = 0.72; } else if (k < 0.85) { w = 0.3; h = 0.36; } else { w = 0.42; h = 0.82; }
      put(W, T.plane, wm(W, x0 + step * (i + 0.75), y - h / 2, z, w, h, 1, ry || 0), SENTAKU[(R() * SENTAKU.length) | 0], { kind: 8, mat: 'kabe2' });
    }
  }
  BU.sentakumono = sentakumono;
  function jihanki(ctx, W, n, R, lv) {
    var BODY = ['#ecebe5', '#c8352a', '#2f5fae', '#ecebe5', '#3f7d5a', '#e9e2d0'];
    for (var i = 0; i < n; i++) {
      var x = (i - (n - 1) / 2) * 1.03, bc = BODY[(R() * BODY.length) | 0];
      put(W, BOX5, wm(W, x, 0, 0, 1.0, 1.83, 0.7), bc, { kind: 8, kage: true });
      W.men('f', 0.352, x, 0.82, 0.84, 0.9, '#f3f1e8', { kind: 9, kumi: 4, tane: 0 });
      W.men('f', 0.352, x, 0.18, 0.84, 0.5, kurai(bc, 0.7), { kind: 8 });
      W.men('f', 0.353, x, 1.75, 0.9, 0.06, '#f6f4ee', { kind: 9, kumi: 4, tane: 0 });
      if (lv === 'A') for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++) W.men('f', 0.356, x - 0.33 + c * 0.132, 0.9 + r * 0.29, 0.08, 0.13, ['#c8352a', '#e8b42a', '#2f6fae', '#5a9a4a', '#efeee8', '#8a4a2a'][((R() * 6) | 0)], { kind: 8 });
    }
    var bx = (n / 2) * 1.03 + 0.25;
    put(W, BOX5, wm(W, bx, 0, 0.1, 0.42, 0.85, 0.36), '#3d6f99', { kind: 8 });
    if (lv === 'A') W.men('f', 0.282, bx, 0.6, 0.18, 0.1, '#1e2a33', { kind: 8 });
    ctx.glow(W.pt(0, 1.2, 0.9), 2.2, '#f4f6ff', 4);
    if (ctx.tamari) ctx.tamari(W.pt(0, 0.02, 1.4), 2.0 + n * 0.5, '#f1f4ff', 4);
  }
  BU.jihankiKatachi = jihanki;
  function sanrinsha(W, x, z) {
    put(W, BOX5, wm(W, x, 0.12, z, 0.16, 0.12, 0.42), '#d8463a', { kind: 8 });
    [[0, -0.18, 0.13], [0.15, 0.17, 0.09], [-0.15, 0.17, 0.09]].forEach(function (w) { put(W, T.cyl8, wm(W, x + w[0], w[2], z + w[1], w[2] * 2, 0.04, w[2] * 2, 0, 0, Math.PI / 2), '#2e2e30', { kind: 8 }); });
    put(W, BOX5, wm(W, x, 0.24, z - 0.16, 0.34, 0.03, 0.03), '#d9d9d6', { kind: 8 });
  }
  BU.touroku('家', {
    setsumei: '一戸建て(ie.json)。"つくり" で細かい所(あき・玄関・棟・ベランダ・雨戸・アンテナ・太陽光・車庫・下屋・物置・庭木・植木鉢・洗濯物・明かり・表札…)。A = 主役の細かさ・B = ふつう・C = 箱と屋根',
    B: function (ctx, row) { ieTsukuru(ctx, row, 'B'); },
    A: function (ctx, row) { ieTsukuru(ctx, row, 'A'); },
    C: function (ctx, row) {
      var J = ieJoho(row), y = row['地面'] != null ? row['地面'] : HZ.chikei.H(row.x, row.z);
      var W = ctx.waku(row.x, y + 0.45, row.z, BU.muki(row['向き'])), H = J.H;
      put(W, BOX5, wm(W, 0, -0.45, 0, J.L, H + 0.45, J.D), J.kabe, { kind: 4 });
      if (J.kata === '陸屋根') put(W, BOX5, wm(W, 0, H, 0, J.L, 0.6, J.D), kurai(J.kabe, 0.95), { kind: 4 });
      else W.yane(J.kata === '片流れ' ? '片流れ' : J.kata === '切妻' ? '切妻' : '寄棟', 0, H, 0, J.L, J.D, J.kata === '片流れ' ? J.D * J.pitch : J.D * J.pitch * 0.5, J.yane, { noki: J.noki * 0.6 });
    },
    atari: function (row, AT) {
      var J = ieJoho(row), t = J.t, y = row['地面'] != null ? row['地面'] : HZ.chikei.H(row.x, row.z), rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot);
      function w(lx, lz) { return [row.x + lx * c + lz * s, row.z - lx * s + lz * c]; }
      if (!row['中の家']) AT.kabe(row.x, row.z, rot, J.L + 0.3, J.D + 0.3, y - 0.5, y + 0.45 + J.H + 1);
      var G = t['下屋'];
      if (G) { var p = w(G['横'] * (J.L / 2 + G['はば'] / 2), J.D / 2 - G['前から'] - G['奥行'] / 2); AT.kabe(p[0], p[1], rot, G['はば'] + 0.2, G['奥行'] + 0.2, y - 0.5, y + 3.2); }
      if (t['物置']) { var q = monookiPos(J); var pq = w(q[0], q[1]); AT.kabe(pq[0], pq[1], rot, 1.9, 1.0, y - 0.5, y + 1.6); }
      if (t['自販機']) { var j = jihankiPos(J); var pj = w(j[0], j[1]); AT.kabe(pj[0], pj[1], rot, t['自販機'] * 1.03 + 0.6, 0.75, y - 0.5, y + 1.6); }
    }
  });
  function monookiPos(J) {
    var a = J.aki;
    if (a[3] >= 1.2) return [(J.g > 0 ? -1 : 1) * (J.L / 2 - 1.2), -J.D / 2 - Math.min(a[3], 1.6) / 2 - 0.05];
    var s = a[0] > a[1] ? -1 : 1, gap = Math.max(a[0], a[1]);
    return [s * (J.L / 2 + gap / 2), -J.D / 2 + 1.1];
  }
  function jihankiPos(J) { var n = J.t['自販機'] || 2; return [-J.g * (J.L / 2 - n * 0.52 - 0.2), J.D / 2 + J.aki[2] - 0.42]; }
  function ieTsukuru(ctx, row, lv) {
    var J = ieJoho(row), t = J.t, A = lv === 'A', R = seedR(row.id + '/k'), L = J.L, D = J.D, H = J.H, ka = J.ka;
    var y = row['地面'] != null ? row['地面'] : HZ.chikei.H(row.x, row.z);
    var W = ctx.waku(row.x, y + 0.45, row.z, BU.muki(row['向き']));
    var sp = !A, spMado = SPQ() && !A;
    var NAKA = row['中の家'];
    if (sp && !NAKA) put(W, BOX5, wm(W, 0, -0.45, 0, L, H + 0.45, D), J.kabe, { kind: 4, moyou: J.kabeMoyou });
    else if (sp) put(W, BOX4, wm(W, 0, -0.45, 0, L, H + 0.45, D), J.kabe, { kind: 4, moyou: J.kabeMoyou });
    else {
      put(W, NAKA ? BOX4 : BOX5, wm(W, 0, -0.45, 0, L + 0.04, 0.45, D + 0.04), '#b8b4aa', { kind: 1, moyou: 'コンクリート' });
      put(W, T.box, wm(W, 0, 0, 0, L, H, D), J.kabe, { kind: 4, moyou: J.kabeMoyou });
    }
    if (spMado) {   } else if (t['腰板'] && J.kabe !== '#2a2622') put(W, BOX5, wm(W, 0, 0, 0, L + 0.03, 0.95, D + 0.03), '#4c3e33', { kind: 4, moyou: '板張り' });
    J.o1 = (NAKA && t['1階の色']) ? 0.09 : 0;
    if (t['1階の色'] && J.kai >= 2) put(W, BOX5, wm(W, 0, 0, 0, L + 0.02 + J.o1 * 2, FH, D + 0.02 + J.o1 * 2), t['1階の色'], { kind: 4, moyou: t['1階の模様'] || 'サイディング' });
    if (!sp && J.kai >= 2 && ka !== '新しい') put(W, BOX5, wm(W, 0, FH - 0.05, 0, L + 0.06, 0.08, D + 0.06), kurai(J.kabe, 0.9), { kind: 4 });
    var info, ridgeZ = t['棟'] === '縦';
    var ylv = sp ? 'S' : lv;
    if (J.kata === '切妻') info = ridgeZ ? yaneKiriduma(ctx, W, J, ylv, Math.PI / 2, D, L, H) : yaneKiriduma(ctx, W, J, ylv, 0, L, D, H);
    else if (J.kata === '寄棟' || J.kata === '入母屋') info = L >= D ? yaneYosemune(ctx, W, J, ylv, 0, L, D, H, J.kata === '入母屋') : yaneYosemune(ctx, W, J, ylv, Math.PI / 2, D, L, H, J.kata === '入母屋');
    else if (J.kata === '片流れ') {
      var ryk = t['高い面'] === '前' ? Math.PI : 0;
      info = yaneKatanagare(ctx, W, J, lv, ryk, L, D, H, Math.min(J.pitch, ka === '新しい' ? 0.2 : 0.17), 0.35, 0.2, 0.18, J.yane, J.kabe);
      if (A) yaneDanKata(W, J, ryk, L + 0.36, info);
    } else info = yaneRiku(W, J, lv, L, D, H);
    if (!sp) put(W, BOX5, wm(W, -L / 2 - 0.05, -0.45, D / 2 + 0.05, 0.07, H + 0.3, 0.07), J.toi, { kind: 8 });
    if (!sp) put(W, BOX5, wm(W, L / 2 + 0.05, -0.45, -D / 2 - 0.05, 0.07, H + 0.3, 0.07), J.toi, { kind: 8 });
    J.mado.forEach(function (m) { if (sp && (m.f === 'r' || m.f === 'l')) return; madoKaku(W, J, m, spMado ? 'S' : lv); });
    if (A && t['雨じみ']) {
      var Rj = seedR(row.id + '/ame'), sc = HZ.col(t['雨じみの色'] || '#8e887b'), sc2 = HZ.col('#a29c8f');
      J.mado.forEach(function (m) {
        if (m.fl < 1) return;
        var dd = ((m.f === 'f' || m.f === 'b') ? D : L) / 2 + 0.006;
        for (var k = 0, n = 1 + ((Rj() * 2) | 0); k < n; k++) { var len = 0.35 + Rj() * 0.6; W.men(m.f, dd, m.u + (Rj() - 0.5) * m.w * 0.8, m.v - 0.08 - len, 0.03 + Rj() * 0.05, len, k ? sc2 : sc, { kind: 4 }); }
      });
      ['f', 'b', 'r', 'l'].forEach(function (fc) {
        var span = (fc === 'f' || fc === 'b') ? L : D, dd = ((fc === 'f' || fc === 'b') ? D : L) / 2 + 0.006;
        for (var k = 0; k < t['雨じみ']; k++) { var len = 0.4 + Rj() * 1.1; W.men(fc, dd, (Rj() - 0.5) * (span - 0.6), H - len, 0.04 + Rj() * 0.09, len, Rj() < 0.5 ? sc : sc2, { kind: 4 }); }
      });
    }
    var ug = J.g * (L / 2 - 1.0), dw = ka === '昭和' ? 1.65 : 0.9, D0 = D;
    D = D0 + 2 * (J.o1 || 0);
    W.men('f', D / 2 + 0.02, ug, 0, dw + 0.1, 2.12, J.sash, { kind: 4 });
    if (ka === '昭和') {
      W.men('f', D / 2 + 0.03, ug - dw / 4, 0.02, dw / 2 - 0.04, 2.0, '#8fa3ae', { kind: 9, kumi: 1, tane: HZ.clamp(0.3 + J.akari, 0.001, 0.999) });
      W.men('f', D / 2 + 0.03, ug + dw / 4, 0.02, dw / 2 - 0.04, 2.0, '#8fa3ae', { kind: 9, kumi: 1, tane: HZ.clamp(0.3 + J.akari, 0.001, 0.999) });
      if (A) for (var kk = 1; kk < 6; kk++) W.men('f', D / 2 + 0.04, ug, 0.02 + kk * 0.34, dw, 0.03, J.sash, { kind: 4 });
      if (A && t['玄関の格子']) for (var kq = 1; kq < 8; kq++) { if (kq === 4) continue; W.men('f', D / 2 + 0.042, ug - dw / 2 + kq * dw / 8, 1.02, 0.025, 1.0, J.sash, { kind: 4 }); }
    } else {
      W.men('f', D / 2 + 0.03, ug, 0.0, dw - 0.06, 2.06, J.door, { kind: 4 });
      if (A) { faceBox(W, 'f', D / 2 + 0.03, ug + J.g * 0.3, 0.95, 0.03, 0.3, 0.05, '#c9c6bd', { kind: 8 }); W.men('f', D / 2 + 0.04, ug - J.g * 0.15, 1.3, 0.12, 0.55, '#a9bcc8', { kind: 9 }); }
    }
    D = D0;
    put(W, BOX5, wm(W, ug, -0.45, D / 2 + 0.45, 1.9, 0.43, 0.9), '#c8c1b4', { kind: 4, moyou: 'タイル' });
    if (!sp) put(W, BOX5, wm(W, ug, -0.45, D / 2 + 1.08, 1.5, 0.21, 0.36), '#bcb5a8', { kind: 4 });
    if (ka === '昭和') put(W, BOX5, wm(W, ug, 2.35, D / 2 + 0.45, 2.0, 0.12, 0.95), J.yane, { kind: 5 });
    else if (ka === '平成') put(W, BOX5, wm(W, ug, 2.3, D / 2 + 0.4, 1.4, 0.08, 0.8), '#d2cec6', { kind: 5 });
    else put(W, BOX5, wm(W, ug, 2.3, D / 2 + 0.5, 1.9, 0.06, 1.0), '#3a3b3e', { kind: 5 });
    W.men('f', D / 2 + 0.05, ug + J.g * (dw / 2 + 0.25), 1.85, 0.13, 0.2, '#f5e8c8', { kind: 9, kumi: 3, tane: 0 });
    var G = t['下屋'];
    if (G) {
      var gx = G['横'] * (L / 2 + G['はば'] / 2), gz = D / 2 - G['前から'] - G['奥行'] / 2;
      put(W, BOX5, wm(W, gx, -0.45, gz, G['はば'], 2.85, G['奥行']), kurai(J.kabe, 0.97), { kind: 4, moyou: J.kabeMoyou });
      yaneKatanagare(ctx, W, J, lv, G['横'] * Math.PI / 2, G['奥行'], G['はば'], 2.4, 0.3, 0.3, 0.05, 0.15, J.yane, J.kabe, gx, gz);
      var gw = sub(W, gx, 0, gz + G['奥行'] / 2, 0);
      gw.men('f', 0.02, 0, 0.9, Math.min(1.2, G['はば'] - 0.5), 1.0, J.sash, { kind: 4 });
      gw.men('f', 0.035, 0, 0.94, Math.min(1.1, G['はば'] - 0.6), 0.92, LACE[(R() * 4) | 0], { kind: 9, kumi: 1, tane: HZ.clamp(0.4 + J.akari + R() * 0.4, 0.001, 0.999) });
    }
    if (J.bal) beranda(ctx, W, J, sp ? 'S' : lv, R);
    var ant = t['アンテナ'];
    if (ant === '八木' && info) {
      var ax = (R() - 0.5) * L * 0.4, top = info.yR + 2.2, az = J.kata === '片流れ' ? (t['高い面'] === '前' ? D / 2 - 0.6 : -D / 2 + 0.6) : 0;
      ctx.bou(W.pt(ax, info.yR - 0.3, az), W.pt(ax, top, az), 0.05, '#9a9ea2', { kind: 8 });
      var br = R() * Math.PI * 2, bx = Math.cos(br) * 0.8, bz = Math.sin(br) * 0.8;
      if (!sp) ctx.bou(W.pt(ax - bx, top - 0.15, az - bz), W.pt(ax + bx, top - 0.15, az + bz), 0.035, '#9a9ea2', { kind: 8 });
      if (A) for (var e = 0; e < 6; e++) { var f = -1 + e * 0.4, ex = ax + bx * f, ez = az + bz * f, el = 0.38 - e * 0.03; ctx.bou(W.pt(ex - bz / 0.8 * el, top - 0.15, ez + bx / 0.8 * el), W.pt(ex + bz / 0.8 * el, top - 0.15, ez - bx / 0.8 * el), 0.018, '#a8acb0', { kind: 8 }); }
    }
    if (ant === 'BS' || ant === '八木とBS') {
      var bf = J.bal ? J.bal.men : 'b', bsx = J.bal ? (bf === 'f' ? J.bal.u + J.bal.w / 2 - 0.3 : -(-J.bal.u + J.bal.w / 2 - 0.3)) : L / 2 - 0.5;
      var bzz = (bf === 'f' ? 1 : -1) * (D / 2 + (J.bal ? 0.95 : 0.25)), byy = J.bal ? FH + 1.15 : Math.min(H - 0.6, 3.6);
      put(W, T.cyl16, wm(W, bsx, byy, bzz, 0.46, 0.05, 0.46, (bf === 'f' ? 0 : Math.PI) + 0.6, 1.1), '#e6e6e2', { kind: 8 });
      if (A) ctx.bou(W.pt(bsx, byy - 0.2, bzz), W.pt(bsx, byy + 0.1, bzz), 0.03, '#b9bcbf', { kind: 8 });
    }
    if (t['太陽光'] && info) taiyoukou(W, J, info, t);
    var sA = J.aki[0] >= J.aki[1] ? -1 : 1;
    var nS = t['室外機'] || 1;
    if (!sp) shitsugaiki(sub(W, sA * (L / 2 + 0.18), -0.45, -D / 2 + 1.2 + R() * (D - 2.6) * 0.6, sA * Math.PI / 2), lv);
    if (nS >= 2 && !sp) shitsugaiki(sub(W, (R() - 0.5) * (L - 2), -0.45, -D / 2 - 0.18, Math.PI), lv);
    if (nS >= 3 && J.bal && !sp) { var bfs = J.bal.men === 'f' ? 1 : -1; shitsugaiki(sub(W, bfs * (J.bal.u - J.bal.w / 2 + 0.55) , FH, bfs * (D / 2 + 0.45), bfs > 0 ? 0 : Math.PI), lv); }
    if (t['エコキュート']) {
      var ew = sub(W, -sA * (L / 2 + 0.42), -0.45, -D / 2 + 1.0, -sA * Math.PI / 2);
      put(ew, BOX5, wm(ew, 0, 0, 0, 0.63, 1.8, 0.75), '#e9e9e4', { kind: 8, kage: true });
      if (A) put(ew, BOX5, wm(ew, 0.9, 0, 0.1, 0.8, 0.65, 0.3), '#e1e1db', { kind: 8 });
    } else if (!sp) kyuutouki(sub(W, -sA * (L / 2 + 0.12), 0.5, -D / 2 + 1.4, -sA * Math.PI / 2));
    if (A) {
      if (t['灯油タンク']) { var tw = sub(W, sA * (L / 2 + 0.35), -0.45, -D / 2 + 0.6, sA * Math.PI / 2); put(tw, BOX5, wm(tw, 0, 0.35, 0, 0.62, 0.62, 0.42), '#d7ceb6', { kind: 8 }); [[-0.25, -0.15], [0.25, -0.15], [-0.25, 0.15], [0.25, 0.15]].forEach(function (p) { put(tw, BOX5, wm(tw, p[0], 0, p[1], 0.04, 0.36, 0.04), '#8a8a86', { kind: 8 }); }); }
      ['r', 'l'].forEach(function (fc) { for (var fl = 0; fl < J.kai; fl++) W.men(fc, L / 2 + 0.02, (R() - 0.5) * (D - 1.5), fl * FH + 2.2, 0.16, 0.16, '#dddcd5', { kind: 4 }); });
      faceBox(W, sA > 0 ? 'r' : 'l', L / 2, (sA > 0 ? -1 : 1) * (D / 2 - 0.6), 1.3, 0.22, 0.32, 0.12, '#d8d8d2', { kind: 8 });
      if (ka === '昭和') for (var vx = -L / 2 + 1.2; vx < L / 2 - 0.6; vx += 2.6) W.men('f', D / 2 + 0.03, vx, -0.32, 0.32, 0.13, '#5d5c58', { kind: 4 });
      if (!t['門']) {
        var px = ug - J.g * (dw / 2 + 0.35);
        ctx.moji(t['表札'] || 'moji:hyousatsu_1', 0.26, W.mat(px, 1.55, D / 2 + 0.03, 1, 1, 1), { kumi: 0.001 });
        faceBox(W, 'f', D / 2, px, 0.95, 0.34, 0.4, 0.1, ka === '新しい' ? '#3a3c3f' : '#b8b2a4', { kind: 8 });
        faceBox(W, 'f', D / 2, px, 1.32, 0.09, 0.14, 0.03, '#e6e4de', { kind: 8 });
      }
      var sb = J.aki[2];
      if (sb > 0.9) put(W, T.plane, wm(W, ug, -0.43, D / 2 + 0.9 + (sb - 0.9) / 2, 1.0, sb - 0.9, 1, 0, -Math.PI / 2), ka === '昭和' ? '#bdb7ab' : '#d3ccbf', { kind: 2, moyou: ka === '昭和' ? '石畳' : 'タイル' });
      var nh = t['植木鉢'] || 0;
      for (var i = 0; i < nh; i++) {
        var side = i % 2 ? 1 : -1, k = Math.floor(i / 2), hx = ug + side * (1.15 + k * 0.42) * (i < 6 ? 1 : 0.0) + (i >= 6 ? -J.g * (1.6 + (i - 6) * 0.42) : 0);
        if (Math.abs(hx) > L / 2 + 0.3) hx = ug - J.g * (1.6 + k * 0.4);
        hachi(W, hx, D / 2 + 0.28 + (i >= 10 ? 0.4 : 0), R, -0.45);
      }
      if (t['プランター畑']) { var pz = D / 2 + Math.min(J.aki[2] - 0.4, 1.0); put(W, BOX5, wm(W, -J.g * (L / 2 - 1.2), -0.45, pz, 0.62, 0.28, 0.4), '#efeee9', { kind: 8 }); put(W, T.ball0, wm(W, -J.g * (L / 2 - 1.2), -0.2, pz, 0.6, 0.3, 0.38), '#6a9a48', { kind: 7 }); }
      if (t['三輪車']) sanrinsha(W, ug + J.g * 0.2, D / 2 + Math.min(1.2, J.aki[2] - 0.3));
      if (t['猫よけ']) for (var nn = 0; nn < 4; nn++) put(W, T.cyl8, wm(W, -J.g * (L / 2 - 0.6 - nn * 0.25), -0.45, D / 2 + 0.12, 0.08, 0.3, 0.08), '#cfe4ea', { kind: 8 });
      if (t['干した網']) { W.men(sA > 0 ? 'r' : 'l', L / 2 + 0.06, 0, 0.2, 1.6, 1.4, '#3f6e5c', { kind: 8, mat: 'ami' }); }
    }
    var car = t['車庫'];
    if (car) {
      var cw = 2.7, cz0, cz1, cx;
      if (car.indexOf('前') === 0) { cx = -J.g * (L / 2 - 1.5); cz0 = D / 2 + 0.25; cz1 = D / 2 + J.aki[2] - 0.15; }
      else { var cs = t['車庫の横'] || 1, gap = cs < 0 ? J.aki[0] : J.aki[1]; cw = Math.min(2.8, gap - 0.25); cx = cs * (L / 2 + 0.12 + cw / 2); cz1 = D / 2 + J.aki[2] - 0.15; cz0 = Math.max(cz1 - 5.2, -D / 2 - J.aki[3] + 0.2); }
      var cd = cz1 - cz0;
      if (cw > 1.8 && cd > 2.5) {
        put(W, BOX5, wm(W, cx, -0.45, (cz0 + cz1) / 2, cw, 0.04, cd), '#b9b6ae', { kind: 2, moyou: 'コンクリート' });
        if (A) [-0.55, 0.55].forEach(function (o) { put(W, T.plane, wm(W, cx + o, -0.405, (cz0 + cz1) / 2, 0.22, cd * 0.9, 1, 0, -Math.PI / 2), '#a29f98', { kind: 2 }); });
        if (/カーポート/.test(car)) {
          var side2 = car.indexOf('前') === 0 ? -J.g : (t['車庫の横'] || 1), px2 = cx + side2 * (cw / 2 - 0.1);
          if (!sp) [cz0 + 0.4, cz1 - 0.4].forEach(function (pz2) { put(W, BOX5, wm(W, px2, -0.45, pz2, 0.08, 2.75, 0.08), '#8a8580', { kind: 8 }); });
          put(W, BOX5, wm(W, px2, 2.28, (cz0 + cz1) / 2, 0.1, 0.12, cd), '#8a8580', { kind: 8 });
          put(W, BOX5, wm(W, cx, 2.38, (cz0 + cz1) / 2, cw + 0.3, 0.04, cd + 0.2), A ? '#b7aa8e' : '#a99d84', A ? { kind: 5, mat: 'usui' } : { kind: 5 });
        }
      }
    }
    if (t['物置']) {
      var mp = monookiPos(J), mw = sub(W, mp[0], -0.45, mp[1], mp[1] < -D / 2 ? 0 : (mp[0] > 0 ? Math.PI / 2 : -Math.PI / 2));
      put(mw, BOX5, wm(mw, 0, 0, 0, 1.8, 1.85, 0.9), '#cfd3cf', { kind: 4 });
      put(mw, BOX5, wm(mw, 0, 1.85, 0, 1.9, 0.06, 1.0), '#9fa6a3', { kind: 5 });
      if (A) { mw.men('f', 0.452, -0.45, 0.05, 0.86, 1.7, '#c3c8c4', { kind: 4 }); mw.men('f', 0.452, 0.45, 0.05, 0.86, 1.7, '#bcc2be', { kind: 4 }); }
    }
    var nt = t['庭木'] || 0, spots = [[-J.g * (L / 2 - 0.4), D / 2 + Math.min(J.aki[2] * 0.6, 1.4)], [sA * (L / 2 + Math.min(Math.max(J.aki[0], J.aki[1]) * 0.5, 1.4)), -D / 2 + 0.8], [(R() - 0.5) * L * 0.6, -D / 2 - Math.min(J.aki[3] * 0.55, 1.3)]];
    for (var ti = 0; ti < Math.min(nt, sp ? 1 : 3); ti++) {
      var sp2 = spots[ti]; if (ti === 0 && J.aki[2] < 1.2) continue; if (ti === 2 && J.aki[3] < 1.0) continue; if (ti === 1 && car && car.indexOf('前') !== 0) continue;
      niwaki(ctx, W, sp2[0], sp2[1], R, ka, lv);
    }
    if (t['自販機']) { var jp = jihankiPos(J); jihanki(ctx, sub(W, jp[0], -0.45, jp[1], 0), t['自販機'], R, lv); }
    if (A && t['洗濯物'] && !J.bal && J.aki[3] >= 1.1) {
      var zz = -D / 2 - Math.min(J.aki[3], 2) / 2, x0 = -Math.min(L / 2 - 0.4, 1.6), x1 = -x0;
      [x0, x1].forEach(function (xx) { put(W, BOX5, wm(W, xx, -0.45, zz, 0.05, 2.1, 0.05), '#a9adb0', { kind: 8 }); });
      ctx.bou(W.pt(x0, 1.55, zz), W.pt(x1, 1.55, zz), 0.035, '#b8bcbf', { kind: 8 });
      sentakumono(W, x0, x1, 1.5, zz, Math.min(t['洗濯物'], 6), R, 0);
    }
  }
  function yaneDanKata(W, J, ry, len, info) {
    var dk = kurai(J.yane, 0.72), a = info.slope, S = info.S;
    function at(fx, fz) { return rp(ry, fx, fz); }
    if (J.yaneMoyou === '波板' || J.yaneMoyou === 'コンクリート') {
      for (var x = -len / 2 + 0.3; x < len / 2 - 0.1; x += 0.455) { var q = at(x, info.Mz); put(W, T.box, wm(W, q[0], info.My, q[1], 0.035, 0.03, S, ry, a), dk, { kind: 5 }); }
      return;
    }
    var step = (J.yaneMoyou === '瓦' ? 0.26 : 0.43) * (EIGA() ? 1 : 2), hh = J.yaneMoyou === '瓦' ? 0.04 : 0.018;
    for (var s = step - S / 2; s < S / 2 - 0.06; s += step) { var q2 = at(0, info.Mz + s * Math.cos(a)); put(W, BOX5, wm(W, q2[0], info.My - s * Math.sin(a), q2[1], len, hh, 0.07, ry, a), dk, { kind: 5 }); }
  }
  function taiyoukou(W, J, info, t) {
    var L = J.L, D = J.D;
    if (J.kata === '片流れ') {
      var ry = t['高い面'] === '前' ? Math.PI : 0, q = rp(ry, 0, info.Mz);
      put(W, BOX5, wm(W, q[0], info.My, q[1], L * 0.78, 0.05, info.S * 0.62, ry, info.slope), '#2d3b55', { kind: 5, moyou: 'タイル' });
      return;
    }
    if (J.kata === '陸屋根') { put(W, BOX5, wm(W, 0, J.H + 0.25, 0, L * 0.6, 0.05, D * 0.5, 0, 0.3), '#2d3b55', { kind: 5, moyou: 'タイル' }); return; }
    var ryz = (J.kata === '切妻' && t['棟'] === '縦') || ((J.kata === '寄棟' || J.kata === '入母屋') && D > L) ? Math.PI / 2 : 0;
    var A = ryz ? D : L, a = info.slope, sg = -1, d = info.S * 0.5;
    var zz = sg * d * Math.cos(a), yy = info.yR - d * Math.sin(a) + 0.04, q2 = rp(ryz, 0, zz);
    put(W, BOX5, wm(W, q2[0], yy, q2[1], A * 0.6, 0.05, info.S * 0.5, ryz, sg * a), '#2d3b55', { kind: 5, moyou: 'タイル' });
  }
  function beranda(ctx, W, J, lv, R) {
    var B = J.bal, A = lv === 'A', sg = B.men === 'f' ? 1 : -1, u = sg > 0 ? B.u : -B.u, w = B.w, dep = 0.95, z0 = sg * J.D / 2, zf = sg * (J.D / 2 + dep), zc = (z0 + zf) / 2, y0 = FH;
    put(W, T.box, wm(W, u, y0 - 0.15, zc, w, 0.15, dep), '#d6d3cb', { kind: 4 });
    var rail = B.kata === '腰壁' ? J.kabe : J.sash, ryF = sg > 0 ? 0 : Math.PI;
    if (lv === 'S') {
      if (B.kata === '腰壁') put(W, BOX5, wm(W, u, y0, zf - sg * 0.06, w, 1.05, 0.12), kurai(J.kabe, 0.97), { kind: 4, moyou: J.kabeMoyou });
      else put(W, T.plane, wm(W, u, y0 + 0.55, zf - sg * 0.03, w - 0.06, 1.05, 1, ryF), B.kata === 'すりガラス' ? '#d3dadd' : kurai(J.sash, 0.9), { kind: 4 });
      return;
    }
    if (B.kata === '腰壁') {
      put(W, BOX5, wm(W, u, y0, zf - sg * 0.06, w, 1.05, 0.12), kurai(J.kabe, 0.97), { kind: 4, moyou: J.kabeMoyou });
      [-1, 1].forEach(function (s) { put(W, BOX5, wm(W, u + s * (w / 2 - 0.06), y0, zc, 0.12, 1.05, dep), kurai(J.kabe, 0.97), { kind: 4, moyou: J.kabeMoyou }); });
      put(W, BOX5, wm(W, u, y0 + 1.05, zf - sg * 0.06, w + 0.04, 0.05, 0.17), '#d4d1c9', { kind: 4 });
    } else {
      put(W, BOX5, wm(W, u, y0 + 1.02, zf - sg * 0.03, w, 0.06, 0.07), rail, { kind: 4 });
      put(W, BOX5, wm(W, u, y0 + 0.02, zf - sg * 0.03, w, 0.06, 0.05), rail, { kind: 4 });
      [-1, 1].forEach(function (s) { put(W, BOX5, wm(W, u + s * (w / 2 - 0.03), y0, zc, 0.05, 1.08, dep), rail, { kind: 4 }); });
      if (!A) {
        put(W, T.plane, wm(W, u, y0 + 0.55, zf - sg * 0.03, w - 0.06, 0.95, 1, ryF), B.kata === 'すりガラス' ? '#d3dadd' : kurai(J.sash, 0.9), { kind: 4 });
      } else if (B.kata === 'すりガラス') {
        put(W, T.plane, wm(W, u, y0 + 0.55, zf - sg * 0.03, w - 0.06, 0.95, 1, ryF), '#dfe6ea', { kind: 4, mat: 'usui' });
      } else {
        var bs = EIGA() ? 0.11 : 0.33;
        if (!EIGA()) put(W, T.plane, wm(W, u, y0 + 0.55, zf - sg * 0.03, w - 0.06, 0.95, 1, ryF), J.sash, { kind: 4, mat: 'usui' });
        for (var x = -w / 2 + bs; x < w / 2 - 0.05; x += bs) put(W, BOX5, wm(W, u + x, y0 + 0.08, zf - sg * 0.03, 0.022, 0.94, 0.022), rail, { kind: 4 });
        [-1, 1].forEach(function (s) { for (var zz = 0.12; zz < dep - 0.05; zz += bs) put(W, BOX5, wm(W, u + s * (w / 2 - 0.03), y0 + 0.08, z0 + sg * zz, 0.022, 0.94, 0.022), rail, { kind: 4 }); });
      }
    }
    if (!A) return;
    var n = J.t['洗濯物'] || 0, zs = z0 + sg * 0.55;
    [-1, 1].forEach(function (s) { put(W, BOX5, wm(W, u + s * (w / 2 - 0.35), y0 + 1.95, (z0 + zs) / 2, 0.03, 0.03, 0.55), '#a7abae', { kind: 8 }); });
    ctx.bou(W.pt(u - w / 2 + 0.2, y0 + 1.94, zs), W.pt(u + w / 2 - 0.2, y0 + 1.94, zs), 0.035, '#b9bdc0', { kind: 8 });
    if (n) {
      sentakumono(W, u - w / 2 + 0.25, u + w / 2 - 0.25, y0 + 1.9, zs, n, R, ryF);
      if (n >= 6 && R() < 0.5) put(W, BOX5, wm(W, u + (R() - 0.5) * (w - 1.4), y0 + 0.75, zf - sg * 0.03, 1.1, 0.38, 0.12), SENTAKU[(R() * SENTAKU.length) | 0], { kind: 8 });
    }
    if (R() < 0.5) hachi(W, u + w / 2 - 0.35, zf - sg * 0.25, R, y0);
  }
  function floorY(row, k) { var h = row['階の高さ'] || [3.0, 2.9]; return k <= 0 ? 0 : h[0] + h[1] * (k - 1); }
  BU.floorY = floorY;
  function mansionIriguchi(ctx, W, row, EN, e0, e1, D, acc) {
    var zo = -D / 2, ew = e1 - e0, cx = (e0 + e1) / 2;
    W.box(cx, -0.02, zo - 0.8, ew + 0.8, 0.05, 1.7, '#b9b0a2', { kind: 2, moyou: 'タイル' });
    W.box(cx, 2.55, zo - 0.75, ew + 0.7, 0.16, 1.75, '#e9e5dc', { kind: 5 });
    W.box(cx, 2.55, zo - 1.62, ew + 0.72, 0.17, 0.04, acc, { kind: 4 });
    [e0 - 0.15, e1 + 0.15].forEach(function (x) { W.box(x, 0, zo - 1.55, 0.14, 2.55, 0.14, '#cfc9bd', { kind: 8 }); });
    W.box(cx, 2.5, zo - 0.75, 0.6, 0.05, 0.36, '#fff1d0', { kind: 9, kumi: 6, tane: 0 });
    var gp = W.pt(cx, 2.4, zo - 0.75); ctx.glow(gp, 1.6, '#fff0c8', 6);
    var tp = W.pt(cx, 0.03, zo - 0.85); if (HZ.uza && HZ.uza.tamari) HZ.uza.tamari(ctx, tp.x, tp.y, tp.z, 2.2, '#ffe2a8');
    if (row['名前']) ctx.moji(row['名前'], Math.min(ew + 0.5, 2.8), W.mat(cx, 2.64, zo - 1.65, 1, 1, 1, Math.PI), { kumi: 5 });
    var px = e0 - 0.95;
    W.box(px, 0, zo + 0.33, 1.5, 0.45, 0.36, '#8f8a80', { kind: 8 });
    for (var r = 0; r < 2; r++) for (var c = 0; c < 5; c++) {
      W.box(px - 0.6 + c * 0.3, 0.47 + r * 0.5, zo + 0.33, 0.28, 0.46, 0.36, '#c9ccce', { kind: 8 });
      W.box(px - 0.6 + c * 0.3, 0.8 + r * 0.5, zo + 0.52, 0.18, 0.025, 0.01, '#55595d', { kind: 8 });
    }
    W.box(px, 1.47, zo + 0.33, 1.54, 0.03, 0.4, '#8f8a80', { kind: 8 });
  }
  BU.touroku('マンション', {
    setsumei: 'マンション。"階の高さ": [1階, 2階から上]・"外廊下"・"ベランダ"(奥行き m)・"戸の数"・"嵐の家": {階, 部屋}(南から数える = わくの -x から)',
    B: function (ctx, row) {
      var R = rnd(row), L = row['長さ'], D = row['奥行き'], F = row['階'], cw = row['外廊下'] || 1.2, bw = row['ベランダ'] || 1.4, y = BU.jimen(row, row.x, row.z);
      var W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), kabe = row['壁'] || '#efece4', acc = row['線の色'] || '#7a9ab0';
      var zb = -D / 2 + cw, zf = D / 2 - bw, bd = zf - zb, Htop = floorY(row, F);
      var n = row['戸の数'] || Math.max(2, Math.round(L / 6.3)), uw = L / n, A = row['嵐の家'];
      W.box(0, -0.5, 0, L + 0.6, 0.5, D + 0.6, '#c4beb2', { kind: 1, moyou: 'コンクリート' });
      var ANA = [], rc = Math.cos(BU.muki(row['向き'])), rs = Math.sin(BU.muki(row['向き']));
      var NS = (HZ.S && HZ.S.naka) || {};
      Object.keys(NS).forEach(function (id) { var Nn = NS[id]; if (!Nn._tatemono || Nn._tatemono.id !== row.id) return; var O = Nn['原点'], mn = 1e9, mx = -1e9;
        (Nn['部屋'] || []).forEach(function (r) { r['多角形'].forEach(function (pp) { var dx = O.x + pp[0] - row.x, dz = O.z + pp[1] - row.z, lx = dx * rc - dz * rs; mn = Math.min(mn, lx); mx = Math.max(mx, lx); }); });
        var m = /地面\s*\+\s*([\d.]+)/.exec(String(O.y)), yy = m ? +m[1] : 0, kk = 0; for (var q = 0; q <= F; q++) if (Math.abs(floorY(row, q) - yy) < 0.3) kk = q; ANA.push({ a: mn, b: mx, k: kk }); });
      if (!ANA.length) W.box(0, 0, (zb + zf) / 2, L, Htop + 1.1, bd, kabe, { moyou: 'モルタル' });
      ANA.forEach(function (hh) { var y0 = floorY(row, hh.k), y1 = floorY(row, hh.k + 1);
        W.box(0, 0, (zb + zf) / 2, L, y0 - 0.2, bd, kabe, { moyou: 'モルタル' }); W.box(0, y1, (zb + zf) / 2, L, Htop + 1.1 - y1, bd, kabe, { moyou: 'モルタル' });
        if (hh.a > -L / 2) W.box((-L / 2 + hh.a) / 2, y0 - 0.2, (zb + zf) / 2, hh.a + L / 2, y1 - y0 + 0.2, bd, kabe, { moyou: 'モルタル' });
        if (hh.b < L / 2) W.box((hh.b + L / 2) / 2, y0 - 0.2, (zb + zf) / 2, L / 2 - hh.b, y1 - y0 + 0.2, bd, kabe, { moyou: 'モルタル' }); });
      W.box(0, 0, (zb + zf) / 2, L + 0.02, Math.min(Htop, floorY(row, 2)), bd + 0.02, '#c9b8a0', { moyou: 'タイル' });
      for (var fl = 0; fl < F; fl++) {
        var y0 = floorY(row, fl), y1 = floorY(row, fl + 1);
        W.box(0, y0 - 0.15, zf + bw / 2, L + 0.2, 0.18, bw, '#dedbd3', { kind: 4 });
        if (row['手すり'] === '格子') {
          W.box(0, y0, D / 2 - 0.05, L + 0.2, 0.25, 0.1, '#f2f0ea', { kind: 4 });
          W.box(0, y0 + 1.0, D / 2 - 0.05, L + 0.2, 0.08, 0.13, acc, { kind: 4 });
          for (var bx = -L / 2 + 0.1; bx <= L / 2; bx += 0.12) W.box(bx, y0 + 0.25, D / 2 - 0.05, 0.03, 0.75, 0.03, '#e9e8e2', { kind: 4 });
        } else {
          W.box(0, y0, D / 2 - 0.05, L + 0.2, 1.1, 0.1, '#f2f0ea', { kind: 4 });
          W.box(0, y0 + 1.02, D / 2 - 0.02, L + 0.2, 0.1, 0.05, acc, { kind: 4 });
        }
        for (var i = 0; i < n; i++) {
          var u = -L / 2 + (i + 0.5) * uw, isA = A && fl === A['階'] - 1 && i === A['部屋'] - 1;
          var k = isA ? 2 : 1;
          if (!isA) W.men('f', zf + 0.02, u - uw * 0.12, y0 + 0.1, uw * 0.55, 2.0, MADO_HIRU[(R() * 5) | 0], { kind: 9, kumi: k, tane: R() });
          if (!isA) W.men('f', zf + 0.02, u + uw * 0.32, y0 + 0.9, uw * 0.22, 1.1, MADO_HIRU[(R() * 5) | 0], { kind: 9, kumi: k, tane: R() });
          if (i > 0) W.box(-L / 2 + i * uw, y0, zf + bw / 2, 0.06, Math.min(2.2, y1 - y0 - 0.1), bw - 0.1, '#e9e6de', { kind: 4 });
          if (!isA) W.men('b', -zb + 0.02, -(u - uw * 0.3), y0, 0.85, 2.0, '#6f5d4f', { kind: 4 });
          if (!isA) BU.mado(W, 'b', -zb + 0.02, -(u + uw * 0.15), y0 + 1.1, 0.9, 0.8, R);
          W.men('b', -zb + 0.02, -(u - uw * 0.05), y0 + 2.3, 0.3, 0.12, '#e8e6dc', { kind: 9, kumi: 6, tane: 0 });
        }
        W.box(0, y0 - 0.15, -D / 2 + cw / 2, L, 0.18, cw, '#dedbd3', { kind: 4 });
        var EN = row['入口'];
        if (EN && fl === 0) {
          var e0 = EN.x - (EN['はば'] || 2.4) / 2, e1 = EN.x + (EN['はば'] || 2.4) / 2;
          W.box((-L / 2 + e0) / 2, y0, -D / 2 + 0.06, e0 + L / 2, 1.1, 0.12, kabe, { moyou: 'モルタル' });
          W.box((e1 + L / 2) / 2, y0, -D / 2 + 0.06, L / 2 - e1, 1.1, 0.12, kabe, { moyou: 'モルタル' });
          mansionIriguchi(ctx, W, row, EN, e0, e1, D, acc);
        } else W.box(0, y0, -D / 2 + 0.06, L, 1.1, 0.12, kabe, { moyou: 'モルタル' });
      }
      W.men('r', L / 2 + 0.02, -(zb + zf) / 2 + bd / 2 - 0.8, 0, 0.8, Htop + 1.1, acc, { kind: 4 });
      W.men('l', L / 2 + 0.02, (zb + zf) / 2 + bd / 2 - 0.8, 0, 0.8, Htop + 1.1, acc, { kind: 4 });
      W.box(0, Htop + 1.1, (zb + zf) / 2, L, 0.15, bd, '#d6d3cb', { kind: 5 });
      W.geo(T.cyl16, -L / 2 + 3, Htop + 1.1, (zb + zf) / 2, 2.2, 1.8, 2.2, '#d9dcdc', { kind: 8 });
      if (row['名前']) {
        var m = W.mat(-L / 2 - 0.06, Htop - 1.2, (zb + zf) / 2, 1, 1, 1, -Math.PI / 2);
        ctx.moji(row['名前'], Math.min(bd * 0.75, 8), m, { kumi: 5 });
      }
    },
    atari: function (row, AT) {
      var L = row['長さ'], D = row['奥行き'], F = row['階'], cw = row['外廊下'] || 1.2, bw = row['ベランダ'] || 1.4, y = BU.jimen(row, row.x, row.z), rot = BU.muki(row['向き']);
      var c = Math.cos(rot), s = Math.sin(rot);
      function w(lx, lz) { return [row.x + lx * c + lz * s, row.z - lx * s + lz * c]; }
      var zb = -D / 2 + cw, zf = D / 2 - bw, Htop = floorY(row, F) + 1.1;
      var holes = [];
      (HZ.naka ? HZ.naka.list : []).forEach(function (it) {
        if (!it.row || it.row.id !== row.id) return;
        var mn = 1e9, mx = -1e9;
        it.rooms.forEach(function (r) { r.wpoly.forEach(function (p) { var dx = p[0] - row.x, dz = p[1] - row.z, lx = dx * c - dz * s; mn = Math.min(mn, lx); mx = Math.max(mx, lx); }); });
        var yy = it.G.y - y, k = 0; for (var q = 0; q <= F; q++) if (Math.abs(floorY(row, q) - yy) < 0.3) k = q;
        holes.push({ a: mn, b: mx, k: k });
      });
      function body(y0, y1, a, b) { if (b - a < 0.05) return; var p = w((a + b) / 2, (zb + zf) / 2); AT.kabe(p[0], p[1], rot, b - a, zf - zb, y + y0, y + y1); }
      var ks = holes.map(function (h) { return h.k; });
      var yPrev = -0.5;
      for (var k = 0; k <= F; k++) {
        if (ks.indexOf(k) < 0) continue;
        body(yPrev, floorY(row, k), -L / 2, L / 2);
        var segs = [[-L / 2, L / 2]];
        holes.filter(function (h) { return h.k === k; }).forEach(function (h) { var nx = []; segs.forEach(function (sg) { if (h.b <= sg[0] || h.a >= sg[1]) nx.push(sg); else { nx.push([sg[0], h.a]); nx.push([h.b, sg[1]]); } }); segs = nx; });
        segs.forEach(function (sg) { body(floorY(row, k), floorY(row, k + 1), sg[0], sg[1]); });
        yPrev = floorY(row, k + 1);
      }
      body(yPrev, Htop, -L / 2, L / 2);
      var n = row['戸の数'] || Math.max(2, Math.round(L / 6.3)), uw = L / n;
      for (var fl = 0; fl < F; fl++) {
        var y0 = y + floorY(row, fl), pc = w(0, -D / 2 + cw / 2), pb = w(0, zf + bw / 2), pk = w(0, -D / 2 + 0.06), pt = w(0, D / 2 - 0.05);
        AT.yuka(pc[0], pc[1], rot, L, cw, y0, 0.3); AT.yuka(pb[0], pb[1], rot, L, bw, y0, 0.3);
        var EA = row['入口'];
        if (EA && fl === 0) {
          var a0 = EA.x - (EA['はば'] || 2.4) / 2, a1 = EA.x + (EA['はば'] || 2.4) / 2, q0 = w((-L / 2 + a0) / 2, -D / 2 + 0.06), q1 = w((a1 + L / 2) / 2, -D / 2 + 0.06);
          AT.kabe(q0[0], q0[1], rot, a0 + L / 2, 0.14, y0, y0 + 1.1); AT.kabe(q1[0], q1[1], rot, L / 2 - a1, 0.14, y0, y0 + 1.1);
          [[a0 - 0.15, -D / 2 - 1.55], [a1 + 0.15, -D / 2 - 1.55]].forEach(function (h) { var ph = w(h[0], h[1]); AT.hashira(ph[0], ph[1], 0.1, y0, y0 + 2.6); });
          var pm = w(a0 - 0.95, -D / 2 + 0.33); AT.kabe(pm[0], pm[1], rot, 1.5, 0.38, y0, y0 + 1.5);
        } else AT.kabe(pk[0], pk[1], rot, L, 0.14, y0, y0 + 1.1);
        AT.kabe(pt[0], pt[1], rot, L + 0.2, 0.12, y0, y0 + 1.1);
        for (var i = 1; i < n; i++) { var pp = w(-L / 2 + i * uw, zf + bw / 2); AT.kabe(pp[0], pp[1], rot, 0.08, bw, y0, y0 + 2.2); }
      }
    }
  });
  BU.touroku('階段とエレベーターの塔', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'], D = row['奥行き'], H = row['高さ'], R = rnd(row);
      W.box(0, -0.4, 0, L + 0.2, 0.4, D + 0.2, '#c4beb2', { kind: 1 });
      W.box(0, 0, 0, L, H, D, '#ebe8e0', { moyou: 'モルタル' });
      for (var k = 0; k < 6; k++) BU.mado(W, 'l', L / 2 + 0.02, 0, 1.2 + k * 2.9, 1.2, 1.0, R, 6);
      W.men('b', D / 2 + 0.02, 0, 0, 2.2, 2.3, '#8aa0b0', { kind: 9, kumi: 6, tane: 0 });
    },
    atari: function (row, AT) { var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), row['長さ'], row['奥行き'], y - 0.5, y + row['高さ']); }
  });
  var TOWER_L = [[0, 6, 0, 24], [18, 24, 0, 24], [6, 18, 0, 6], [6, 8, 6, 11], [16, 18, 6, 11], [8, 9, 6, 8], [11, 13, 6, 8], [15, 16, 6, 8]];
  var TOWER_FL = 7, TOWER_R = [[8, 14, 5, 7], [4, 20, 7, 9.5], [15.6, 17.2, 9.5, 16.4], [17.2, 22, 9.5, 12.5], [13.4, 22, 16.4, 22]];
  var TOWER_U = [[0, 22, 0, 5], [0, 8, 5, 7], [10, 12, 5, 7], [14, 22, 5, 7], [0, 4, 7, 9.5], [20, 22, 7, 9.5], [0, 15.6, 9.5, 16.4], [17.2, 22, 12.5, 16.4], [0, 13.4, 16.4, 22]];
  BU.touroku('タワー', {
    B: function (ctx, row) {
      var R = rnd(row), Wd = row['はば'], F = row['階'], h = row['階の高さ'] || [4.5, 3.1], y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, 0);
      var Ht = h[0] + h[1] * (F - 1), NAKA = !!(row['中'] && row['中'].length);
      var CK = '#b8ae9d', CT = '#d4cdc0';
      var yU = h[0] + h[1] * (TOWER_FL - 1) + 0.15, yU0 = yU - 0.2, yU1 = yU + 2.65;
      W.box(0, -0.5, 0, Wd + 8, NAKA ? 0.53 : 0.5, Wd + 8, NAKA ? '#8f897e' : '#c9c4b8', NAKA ? { kind: 1, moyou: 'タイル' } : { kind: 1 });
      if (!NAKA) W.box(0, 0, 0, Wd + 2, h[0], Wd + 2, '#d8d2c6', { moyou: 'タイル' });
      else {
        var G0 = (Wd + 2) / 2;
        TOWER_L.forEach(function (q) { W.box((q[0] + q[1]) / 2 - G0, 0, (q[2] + q[3]) / 2 - G0, q[1] - q[0], h[0], q[3] - q[2], CK, { moyou: 'タイル' }); });
        W.box(0, 3.72, 6 + 9 - G0, 12, h[0] - 3.72, 18, CK, { moyou: 'タイル' });
      }
      if (!NAKA) W.box(0, h[0], 0, Wd, Ht - h[0] + 0.6, Wd, '#ece9e2', { moyou: 'タイル' });
      else {
        var G1 = Wd / 2;
        W.box(0, h[0], 0, Wd, yU0 - h[0], Wd, CT, { moyou: 'タイル' });
        W.box(0, yU1, 0, Wd, Ht + 0.6 - yU1, Wd, CT, { moyou: 'タイル' });
        TOWER_U.forEach(function (q) {
          var a0 = q[0] > 0 ? q[0] + 0.07 : 0, a1 = q[1] < Wd ? q[1] - 0.07 : Wd, b0 = q[2] > 0 ? q[2] + 0.07 : 0, b1 = q[3] < Wd ? q[3] - 0.07 : Wd;
          W.box((a0 + a1) / 2 - G1, yU0, (b0 + b1) / 2 - G1, a1 - a0, yU1 - yU0, b1 - b0, CT, { moyou: 'タイル' });
        });
      }
      function heyaKasanaru(fc, uu) {
        var lo = uu - Wd / 5 * 0.35 - 0.05, hi = uu + Wd / 5 * 0.35 + 0.05, P = fc === 'r' ? Wd / 2 - uu : fc === 'f' ? uu + Wd / 2 : null;
        if (P == null) return false; lo = P - Wd / 5 * 0.35 - 0.05; hi = P + Wd / 5 * 0.35 + 0.05;
        return TOWER_R.some(function (q) { var e0 = fc === 'r' ? q[2] : q[0], e1 = fc === 'r' ? q[3] : q[1], out = fc === 'r' ? q[1] >= Wd - 0.01 : q[3] >= Wd - 0.01; return out && hi > e0 && lo < e1; });
      }
      ['f', 'b', 'r', 'l'].forEach(function (fc) {
        for (var fl = 1; fl < F; fl++) {
          var vb = h[0] + h[1] * (fl - 1);
          for (var i = 0; i < 5; i++) {
            var uu = -Wd / 2 + (i + 0.5) * Wd / 5;
            if (NAKA && fl === TOWER_FL && heyaKasanaru(fc, uu)) continue;
            BU.mado(W, fc, Wd / 2 + 0.02, uu, vb + 0.2, Wd / 5 * 0.7, 2.2, R);
          }
        }
        for (var i2 = 0; i2 < 4; i2++) {
          if (NAKA && fc === 'f' && (i2 === 1 || i2 === 2)) continue;
          BU.mado(W, fc, Wd / 2 + 1.02, -Wd / 2 + 2 + i2 * (Wd - 4) / 3, 0.3, 2.6, 2.6, R, 5);
        }
      });
      for (var fl2 = 1; fl2 < F; fl2++) {
        var v2 = h[0] + h[1] * (fl2 - 1);
        W.box(0, v2 - 0.05, 0, Wd + 2.4, 0.2, Wd + 2.4, NAKA ? '#c6c1b6' : '#e2e0da', { kind: 4 });
        [[0, Wd / 2 + 1.15, Wd + 2.4, 0.08], [0, -Wd / 2 - 1.15, Wd + 2.4, 0.08], [Wd / 2 + 1.15, 0, 0.08, Wd + 2.4], [-Wd / 2 - 1.15, 0, 0.08, Wd + 2.4]].forEach(function (q) {
          W.box(q[0], v2 + 0.15, q[1], q[2], 1.0, q[3], NAKA ? '#8a9eab' : '#b9cad4', { mat: 'usui', kind: 4 });
        });
      }
      W.box(0, 3.2, Wd / 2 + 2.5, 8, 0.3, 3.5, NAKA ? '#868d91' : '#bfc5c8', { kind: 5 });
      if (NAKA) W.box(0, 3.17, Wd / 2 + 2.5, 7.96, 0.03, 3.46, '#767d82', { kind: 5 });
      if (NAKA) {
        [-3.75, 3.75].forEach(function (lx) { W.box(lx, 0, Wd / 2 + 3.95, 0.16, 3.2, 0.16, '#8e959a', { kind: 8, kage: true }); });
        W.box(0, 0.03, Wd / 2 + 1 + 4.5, 4.2, 0.02, 9, '#988e7e', { moyou: 'タイル', kind: 2 });
        [-5.4, 5.4].forEach(function (lx) {
          W.box(lx, 0, Wd / 2 + 2.2, 2.6, 0.45, 1.0, '#cfc8ba', { kind: 4 });
          W.box(lx, 0.45, Wd / 2 + 2.2, 2.4, 0.4, 0.85, '#6f9462', { kind: 4 });
          W.box(lx, 0.85, Wd / 2 + 2.2, 2.2, 0.18, 0.7, '#5d8452', { kind: 4 });
        });
      }
      if (row['名前']) ctx.moji(row['名前'], NAKA ? 4.4 : 4.6, NAKA ? W.mat(-Wd / 2 + 2, 3.5, Wd / 2 + 1.04, 1, 1, 1) : W.mat(0, 1.6, Wd / 2 + 1.06, 1, 1, 1), { kumi: 5 });
    },
    atari: function (row, AT) {
      var y = BU.jimen(row, row.x, row.z), Wd0 = row['はば'], Wd = Wd0 + 2.4, h = row['階の高さ'] || [4.5, 3.1];
      if (!(row['中'] && row['中'].length)) { AT.kabe(row.x, row.z, 0, Wd, Wd, y - 0.5, y + 60); return; }
      var G0 = (Wd0 + 2) / 2, yU = h[0] + h[1] * (TOWER_FL - 1) + 0.15;
      TOWER_L.forEach(function (q) { AT.kabe(row.x + (q[0] + q[1]) / 2 - G0, row.z + (q[2] + q[3]) / 2 - G0, 0, q[1] - q[0], q[3] - q[2], y - 0.5, y + h[0]); });
      AT.kabe(row.x, row.z, 0, Wd, Wd, y + 3.95, y + yU - 0.25);
      AT.kabe(row.x, row.z, 0, Wd, Wd, y + yU + 2.7, y + 60);
      [-3.75, 3.75].forEach(function (lx) { AT.hashira(row.x + lx, row.z + Wd0 / 2 + 3.95, 0.1, y, y + 3.2); });
      [-5.4, 5.4].forEach(function (lx) { AT.kabe(row.x + lx, row.z + Wd0 / 2 + 2.2, 0, 2.6, 1.0, y, y + 0.85); });
    }
  });
  var MAE = { '北': [Math.PI / 2, 180], '南': [-Math.PI / 2, 0], '東': [0, 90], '西': [Math.PI, -90] };
  function ieSai(ctx, row, m, idx) {
    var y = (m['道'] ? HZ.chikei.H(m.x, m.z) + 0.044 : BU.jimen(row, m.x, m.z) + (row['上'] || 0)) + (m['上'] || 0), mae = MAE[m['前'] || '南'] || MAE['南'], R = seedR(row.id + '/sai/' + idx), K = m['種類'], h = m['高さ'] || 0, i, j;
    var W = ctx.waku(m.x, y, m.z, m['向き'] != null ? BU.muki(m['向き']) : BU.muki(mae[1]));
    var rf = { kind: 8 }, us = { kind: 8, mat: 'usui' };
    if (K === 'インターホン') {
      W.box(0, h - 0.085, 0.015, 0.11, 0.17, 0.03, '#d6d6d0', rf); W.box(0, h + 0.03, 0.032, 0.07, 0.05, 0.012, '#34383c', rf);
      W.geo(T.cyl8, 0, h + 0.05, 0.04, 0.025, 0.012, 0.025, '#1c1e20', { kind: 8, rx: Math.PI / 2 }); W.box(0, h - 0.07, 0.032, 0.035, 0.035, 0.012, '#c9c4b8', rf);
    } else if (K === 'ガスメーター') {
      W.box(0, h - 0.2, 0.08, 0.3, 0.4, 0.16, '#a4a8a8', rf); W.box(0, h - 0.07, 0.165, 0.2, 0.09, 0.01, '#d8dcd6', rf);
      ctx.bou(W.pt(-0.09, h - 0.2, 0.06), W.pt(-0.09, 0, 0.06), 0.022, '#c9b44a', { kind: 8 }); ctx.bou(W.pt(0.09, h, 0.06), W.pt(0.09, h + 0.35, 0.06), 0.022, '#c9b44a', { kind: 8 });
    } else if (K === '電気メーター') {
      W.geo(T.cyl8, 0, h, 0.07, 0.23, 0.12, 0.23, '#e8e8e2', { kind: 8, rx: Math.PI / 2 }); W.geo(T.cyl8, 0, h, 0.125, 0.15, 0.02, 0.15, '#8ea7b8', { kind: 8, rx: Math.PI / 2, mat: 'usui' });
      W.box(0, h - 0.18, 0.05, 0.12, 0.05, 0.08, '#b9bbb8', rf);
    } else if (K === 'ポスト') {
      W.box(0, h - 0.19, 0.06, 0.3, 0.38, 0.12, m.iro || '#6b7078', rf); W.box(0, h - 0.04, 0.125, 0.2, 0.025, 0.012, '#1c1e20', rf);
    } else if (K === '雨どい') {
      ctx.bou(W.pt(0, h, 0.05), W.pt(0, 0.02, 0.05), 0.04, '#8c9194', { kind: 8 });
      for (i = 1; i <= 3; i++) W.box(0, h * i / 4, 0.045, 0.05, 0.04, 0.08, '#6f7478', rf);
    } else if (K === '雨だれ') {
      var nd = m['本'] || 3, len = m['長さ'] || 0.9;
      for (i = 0; i < nd; i++) {
        var sx = (i - (nd - 1) / 2) * (m['間'] || 0.16) + (R() - 0.5) * 0.05, sw = 0.016 + R() * 0.014, sl = len * (0.7 + R() * 0.5), sc = m.iro ? [m.iro, m.iro, m.iro] : ['#b5a479', '#c4b48a', '#d3c59d'];
        W.box(sx, h - sl * 0.4, 0.003, sw, sl * 0.4, 0.004, sc[0], us); W.box(sx, h - sl * 0.75, 0.003, sw * 0.75, sl * 0.35, 0.004, sc[1], us); W.box(sx, h - sl, 0.003, sw * 0.5, sl * 0.25, 0.004, sc[2], us);
      }
    } else if (K === 'ほうき') {
      ctx.bou(W.pt(0, 0.02, 0.3), W.pt(0, 1.15, 0.05), 0.013, '#b89860', { kind: 8 }); W.box(0, 0, 0.3, 0.26, 0.13, 0.04, '#c9a85a', { kind: 8, rx: -0.2 });
      W.box(0.24, 0, 0.2, 0.24, 0.025, 0.22, '#3d7fc0', rf); ctx.bou(W.pt(0.24, 0.03, 0.2), W.pt(0.24, 0.8, 0.04), 0.011, '#3d7fc0', { kind: 8 });
    } else if (K === 'ホースリール') {
      W.geo(T.cyl8, 0, h, 0.12, 0.46, 0.2, 0.46, '#3f8a5a', { kind: 8, rx: Math.PI / 2 }); W.geo(T.cyl8, 0, h, 0.22, 0.3, 0.06, 0.3, '#2e6a44', { kind: 8, rx: Math.PI / 2 });
      W.box(0, h - 0.3, 0.1, 0.06, 0.3, 0.06, '#7f8588', rf);
    } else if (K === '蛇口') {
      ctx.bou(W.pt(0, h, 0.0), W.pt(0, h, 0.16), 0.02, '#a8adaf', { kind: 8 }); ctx.bou(W.pt(0, h, 0.16), W.pt(0, h - 0.08, 0.16), 0.02, '#a8adaf', { kind: 8 }); W.box(0, h + 0.03, 0.06, 0.07, 0.025, 0.025, '#c0392b', rf);
      W.geo(T.cyl8, 0, 0, 0.3, 0.3, 0.3, 0.3, m.iro || '#d9852a', { kind: 8 });
    } else if (K === 'プロパン') {
      for (i = 0; i < (m['本'] || 2); i++) {
        W.geo(T.cyl8, (i - 0.5) * 0.36, 0, 0.2, 0.32, 1.15, 0.32, '#9ea79c', { kind: 8 }); W.geo(T.cyl8, (i - 0.5) * 0.36, 1.15, 0.2, 0.2, 0.07, 0.2, '#6f7a70', { kind: 8 });
      }
      ctx.bou(W.pt(-0.35, 0.8, 0.02), W.pt(0.35, 0.8, 0.02), 0.01, '#4a4e50', { kind: 8 });
    } else if (K === '点字ブロック') {
      var tl = m['長さ'] || 3, tw = 0.3;
      W.box(0, 0.003, 0, tw, 0.012, tl, '#e3c23a', rf);
      for (i = 0; i < Math.floor(tl / 0.08); i++) W.box(0, 0.014, -tl / 2 + 0.05 + i * 0.08, tw - 0.06, 0.004, 0.014, '#caa72c', rf);
    } else if (K === '傘立て') {
      W.geo(T.cyl8, 0, 0, 0.15, 0.3, 0.45, 0.3, '#7b8288', { kind: 8 });
      ['#2f4f8a', '#c0392b', '#e8e2d0'].forEach(function (c, q) { ctx.bou(W.pt((q - 1) * 0.06, 0.4, 0.15 + (q - 1) * 0.04), W.pt((q - 1) * 0.1, 0.95 + q * 0.06, 0.15 + (q - 1) * 0.07), 0.022, c, { kind: 8 }); });
    } else if (K === '掲示板') {
      var bw = m['はば'] || 0.9, bh = m['高さの板'] || 0.6;
      W.box(0, h, 0.02, bw + 0.06, bh + 0.06, 0.04, '#8a6a44', rf); W.box(0, h + 0.03, 0.045, bw, bh, 0.01, '#c9a46a', rf);
      for (i = 0; i < 4; i++) {
        var px = (i - 1.5) * (bw / 4) + (R() - 0.5) * 0.03, pyy = h + 0.03 + (i % 2 ? -0.05 : 0.07), pw2 = 0.17, ph2 = 0.23 + R() * 0.05;
        W.box(px, pyy + 0.0, 0.056, pw2, ph2, 0.004, i === 2 ? '#f2e4a8' : '#f6f5ef', rf);
        for (j = 0; j < 4; j++) W.box(px, pyy - ph2 / 2 + 0.04 + j * 0.045, 0.06, pw2 * (j === 0 ? 0.6 : 0.8), 0.008, 0.002, '#7e7a70', rf);
      }
    } else if (K === '消火器') {
      W.box(0, h - 0.3, 0.05, 0.28, 0.6, 0.1, '#b9bdbf', rf); W.geo(T.cyl8, 0, h - 0.27, 0.14, 0.14, 0.4, 0.14, '#c0392b', { kind: 8 }); W.box(0, h + 0.13, 0.14, 0.07, 0.04, 0.05, '#2a2c2e', rf);
    } else if (K === '段ボール束') {
      for (i = 0; i < (m['枚'] || 6); i++) W.box((R() - 0.5) * 0.03, i * 0.045, 0.3 + (R() - 0.5) * 0.03, 0.55, 0.043, 0.42, HZ.yuragi('#c4a066', R(), 0.1), rf);
      var bt = (m['枚'] || 6) * 0.045; [-0.12, 0.12].forEach(function (u) { W.box(u, 0, 0.3, 0.012, bt + 0.004, 0.43, '#d8d4c4', rf); });
    } else if (K === 'ごみ集積') {
      var gw = m['はば'] || 1.8, gd = 0.9;
      [[-gw / 2, 0], [gw / 2, 0], [-gw / 2, gd], [gw / 2, gd]].forEach(function (q) { W.box(q[0], 0, q[1] + 0.2, 0.04, 1.0, 0.04, '#7c8a92', rf); });
      W.box(0, 0.98, 0.2 + gd / 2, gw + 0.06, 0.03, gd + 0.06, '#7c8a92', rf); W.box(0, 0.05, 0.2 + gd / 2, gw, 0.9, gd, '#5f8f6a', us);
      [[-0.5, 0.35, '#2d3036'], [0.1, 0.55, '#3a3f46'], [0.55, 0.3, '#d8d4c4']].forEach(function (q) { W.geo(T.ball, q[0] * gw / 1.5, 0.22, 0.2 + q[1], 0.5, 0.45, 0.45, q[2], { kind: 8 }); });
    } else if (K === '防犯カメラ') {
      W.box(0, h, 0.08, 0.04, 0.04, 0.16, '#9a9ea2', rf); W.geo(T.ball, 0, h - 0.06, 0.2, 0.14, 0.11, 0.14, '#d0d3d4', { kind: 8 }); W.geo(T.ball, 0, h - 0.07, 0.26, 0.07, 0.06, 0.05, '#1c1e20', { kind: 8 });
    } else if (K === '宅配ボックス') {
      var cw = 0.42, ch = 0.36;
      W.box(0, 0, 0.3, cw * 3 + 0.04, ch * 4 + 0.04, 0.5, '#b8bdc0', rf);
      for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) { W.box((i - 1) * cw, 0.02 + j * ch + 0.015, 0.56, cw - 0.03, ch - 0.03, 0.01, '#d4d8da', rf); W.box((i - 1) * cw + 0.12, 0.02 + j * ch + ch * 0.45, 0.575, 0.04, 0.05, 0.012, '#6f7478', rf); }
    } else if (K === 'グレーチング') {
      var gl = m['長さ'] || 2.0, gtop = 0.014;
      W.box(0, 0.0, 0, gl, gtop, 0.28, m.iro || '#82807a', rf);
      [-0.125, 0.125].forEach(function (u) { W.box(0, gtop, u, gl, 0.003, 0.03, '#7d6f62', rf); });
      for (i = 0; i < Math.floor(gl / 0.06); i++) W.box(-gl / 2 + 0.04 + i * 0.06, gtop, 0, 0.012, 0.003, 0.2, '#58544e', rf);
    } else if (K === 'ひび') {
      var cl = m['長さ'] || 1.6, cxx = m.x, czz = m.z, ang = (m['向き'] || 0) * Math.PI / 180 + (R() - 0.5) * 0.4;
      for (i = 0; i < 4; i++) {
        var sl = cl / 4 * (0.8 + R() * 0.5); ang += (R() - 0.5) * 0.9;
        var ux = Math.cos(ang), uz = -Math.sin(ang), Wc = ctx.waku(cxx + ux * sl / 2, y + 0.012, czz + uz * sl / 2, ang);
        Wc.box(0, 0, 0, sl, 0.004, 0.007 + R() * 0.004, '#74706a', rf);
        cxx += ux * sl; czz += uz * sl;
      }
    } else if (K === '苔') {
      for (i = 0; i < (m['数'] || 5); i++) W.box((R() - 0.5) * (m['はば'] || 1.2), 0.004, (R() - 0.5) * (m['奥'] || 0.2), 0.1 + R() * 0.2, 0.006, 0.05 + R() * 0.1, HZ.yuragi('#6f8f4a', R(), 0.12), rf);
    } else if (K === '落ち葉') {
      for (i = 0; i < (m['数'] || 5); i++) { var Wl = ctx.waku(m.x + (R() - 0.5) * (m['はば'] || 1.4), y + 0.008, m.z + (R() - 0.5) * (m['奥'] || 1.0), R() * 6); Wl.box(0, 0, 0, 0.1 + R() * 0.05, 0.005, 0.05 + R() * 0.03, ['#9a6a3a', '#b8843a', '#7c8a42', '#a86a34'][(R() * 4) | 0], rf); }
    } else if (K === '水たまり') {
      var pw = (m['はば'] || 0.9) * 0.72, pd = (m['奥'] || 0.6) * 0.72, pr = R() * 3.1;
      W.geo(T.cyl8, 0, 0.003, 0, pw * 1.34, 0.003, pd * 1.38, '#3d454c', { kind: 8, mat: 'usui', rot: pr });
      W.geo(T.cyl8, 0, 0.005, 0, pw, 0.003, pd, '#56697a', { kind: 8, mat: 'usui', rot: pr });
      W.geo(T.cyl8, (R() - 0.5) * pw * 0.45, 0.0055, (R() - 0.5) * pd * 0.45, pw * 0.62, 0.003, pd * 0.78, '#5a6e7e', { kind: 8, mat: 'usui', rot: pr + 0.9 + R() });
      W.geo(T.cyl8, (R() - 0.5) * pw * 0.7, 0.006, (R() - 0.5) * pd * 0.7, pw * 0.4, 0.003, pd * 0.5, '#5e7282', { kind: 8, mat: 'usui', rot: pr - 0.7 });
    } else if (K === 'チョークの絵') {
      var cc = m.iro || '#f2a7c3';
      [[0, 0], [0, 0.42], [-0.21, 0.84], [0.21, 0.84], [0, 1.26], [0, 1.68]].forEach(function (q) {
        var qw = 0.4, qd = 0.4, u = q[0], v = q[1];
        W.box(u, 0, v - qd / 2, qw, 0.004, 0.012, cc, rf); W.box(u, 0, v + qd / 2, qw, 0.004, 0.012, cc, rf); W.box(u - qw / 2, 0, v, 0.012, 0.004, qd, cc, rf); W.box(u + qw / 2, 0, v, 0.012, 0.004, qd, cc, rf);
      });
      for (i = 0; i < 8; i++) { var aa = i / 8 * Math.PI * 2, Ws = ctx.waku(m.x + Math.cos(aa) * 0.2 + 0.9, y + 0.006, m.z + Math.sin(aa) * 0.2 - 0.4, -aa); Ws.box(0, 0, 0, 0.17, 0.004, 0.012, '#f2d24a', rf); }
    } else if (K === 'バケツ') {
      W.geo(T.cyl8, 0, 0, 0, 0.2, 0.17, 0.2, m.iro || '#e0503c', { kind: 8 }); W.geo(T.cyl8, 0, 0.17, 0, 0.22, 0.015, 0.22, '#c0402e', { kind: 8 });
      ctx.bou(W.pt(0.32, 0.01, 0.1), W.pt(0.62, 0.03, -0.12), 0.018, '#e8c040', { kind: 8 }); W.box(0.64, 0.015, -0.14, 0.1, 0.02, 0.1, '#e8c040', { kind: 8, ry: -0.5 });
    } else if (K === 'ボール') {
      var br = m['はば'] || 0.11; W.geo(T.ball0, 0, br, 0, br * 2, br * 2, br * 2, m.iro || '#e8d44a', { kind: 8 }); W.geo(T.cyl8, 0, br * 1.0, 0, br * 2.02, 0.012, br * 2.02, '#c0402e', { kind: 8 });
    } else if (K === '長靴') {
      [-0.08, 0.1].forEach(function (u, q) {
        W.geo(T.cyl8, u, 0.0, 0.1, 0.13, 0.34, 0.13, '#2a2d30', { kind: 8 }); W.box(u, 0, 0.17, 0.12, 0.09, 0.2, '#2a2d30', rf);
      });
    } else if (K === 'しみ') {
      W.box(0, h, 0.003, m['はば'] || 0.8, m['高'] || 0.02, m['奥'] || 0.5, '#8c877b', us);
    } else if (K === '室外機の水あと') {
      W.box(0, 0, 0.1, 0.3, 0.006, 0.7, '#6a6a68', us);
    }
  }
  BU.touroku('家の外の小物', {
    setsumei: '家のまわりの小物(自転車・ボール・ゴール・トロ箱の鉢・ベビーカー・植木鉢)。"物": [{種類, x, z, 前, …}]',
    B: function (ctx, row) {
      var J = HZ.uza && HZ.uza.jitensha;
      (row['物'] || []).forEach(function (m) {
        var y = BU.jimen(row, m.x, m.z), mae = MAE[m['前'] || '南'] || MAE['南'], R = seedR(row.id + '/' + m.x + '/' + m.z);
        if (m['種類'] === '自転車') {
          if (!J) return;
          var W0 = ctx.waku(m.x, y, m.z, 0), o = { iro: m.iro, size: m.size || 0.9, kago: m.kago, kagoIro: m.kagoIro, kodomo: m.kodomo, kodomoIro: m.kodomoIro };
          J(ctx, W0, 0, 0, mae[0], o);
          if (m.doroyoke && HZ.uza.doroyoke) { o.doroyoke = m.doroyoke; HZ.uza.doroyoke(ctx, W0, 0, 0, mae[0], o); }
        } else if (m['種類'] === 'ボール') {
          var rb = m.r || 0.11, Wb = ctx.waku(m.x, y + rb, m.z, R() * 6);
          Wb.geo(T.ball, 0, 0, 0, rb * 2, rb * 2, rb * 2, m.iro || '#f6f6f2', { kind: 8 });
          [[0.6, 0.5], [-0.5, 0.6], [0.1, -0.7], [-0.6, -0.3], [0.7, -0.2]].forEach(function (q) { Wb.geo(T.ball0, q[0] * rb * 0.72, q[1] * rb * 0.72, Math.sqrt(Math.max(0, 1 - (q[0] * q[0] + q[1] * q[1]) * 0.52)) * rb * 0.72, rb * 0.5, rb * 0.5, rb * 0.5, '#26262a', { kind: 8 }); });
        } else if (m['種類'] === 'ゴール') {
          var hw = (m['はば'] || 1.2) / 2, gh = m['高さ'] || 0.8, gd = m['奥行き'] || 0.6, Wg = ctx.waku(m.x, y, m.z, BU.muki(mae[1]));
          function P(a, h, b) { return Wg.pt(a, h, b); }
          [[-hw, 0, 0, -hw, gh, 0], [hw, 0, 0, hw, gh, 0], [-hw, gh, 0, hw, gh, 0], [-hw, gh, 0, -hw, 0.1, -gd], [hw, gh, 0, hw, 0.1, -gd], [-hw, 0.05, -gd, hw, 0.05, -gd], [-hw, 0.05, 0, -hw, 0.05, -gd], [hw, 0.05, 0, hw, 0.05, -gd]].forEach(function (q) { ctx.bou(P(q[0], q[1], q[2]), P(q[3], q[4], q[5]), 0.035, '#f4f4f0', { kind: 8 }); });
          var net = '#e8ecee';
          Wg.box(0, 0.05, -gd / 2, hw * 2, 0.01, gd, net, { mat: 'usui', kind: 8 });
          Wg.geo(T.box || T.kaku, 0, 0.08, -gd / 2 - 0.01, hw * 2 - 0.04, gh - 0.1, 0.01, net, { mat: 'usui', kind: 8, rx: 0.65 });
          [-hw, hw].forEach(function (a) { Wg.box(a, 0.05, -gd / 2, 0.01, gh * 0.55, gd - 0.05, net, { mat: 'usui', kind: 8 }); });
        } else if (m['種類'] === 'トロ箱') {
          var Wt = ctx.waku(m.x, y, m.z, BU.muki(mae[1]));
          Wt.box(0, 0, 0, 0.62, 0.24, 0.4, '#f2f2ee', { kind: 8 }); Wt.box(0, 0.2, 0, 0.56, 0.03, 0.34, '#5a4632', { kind: 8 });
          if (m['草'] !== false) for (var i = 0; i < 4; i++) Wt.geo(T.ball0, -0.21 + i * 0.14, 0.27 + R() * 0.04, (R() - 0.5) * 0.12, 0.17, 0.12 + R() * 0.06, 0.17, HZ.yuragi(m.kusa || '#5e8f4a', R(), 0.08), { kind: 8 });
        } else if (m['種類'] === 'ベビーカー') {
          var Wv = ctx.waku(m.x, y, m.z, BU.muki(mae[1])), cv = m.iro || '#8fa6b8';
          [[-0.22, 0.3], [0.22, 0.3], [-0.22, -0.3], [0.22, -0.3]].forEach(function (q) { Wv.geo(T.cyl8, q[0], 0.08, q[1], 0.16, 0.04, 0.16, '#2e3236', { kind: 8, rz: Math.PI / 2 }); });
          ctx.bou(Wv.pt(-0.22, 0.12, 0.3), Wv.pt(-0.22, 0.95, -0.38), 0.025, '#9aa0a4', { kind: 8 }); ctx.bou(Wv.pt(0.22, 0.12, 0.3), Wv.pt(0.22, 0.95, -0.38), 0.025, '#9aa0a4', { kind: 8 });
          ctx.bou(Wv.pt(-0.24, 0.95, -0.38), Wv.pt(0.24, 0.95, -0.38), 0.03, '#3a3e42', { kind: 8 });
          Wv.box(0, 0.35, 0.02, 0.44, 0.3, 0.5, cv, { kind: 8 }); Wv.box(0, 0.62, 0.2, 0.44, 0.06, 0.32, cv, { kind: 8, rx: -0.5 });
        } else if (m['種類'] === '絵') {
          var Wf = ctx.waku(m.x, y + (m['高さ'] || 1.6), m.z, BU.muki(mae[1])), pw = m.w || 0.42, ph = m.h || 0.3, z0 = 0.004;
          Wf.box(0, -ph / 2, 0, pw, ph, 0.004, '#fbfaf4', { kind: 8 });
          Wf.box(0, ph * 0.12, z0, pw - 0.03, ph * 0.34, 0.002, '#9fd0ee', { kind: 8 });
          Wf.box(0, -ph / 2 + 0.015, z0, pw - 0.03, ph * 0.22, 0.002, '#8fd06a', { kind: 8 });
          Wf.geo(T.cyl8, pw * 0.32, ph * 0.3, z0 + 0.002, ph * 0.22, 0.003, ph * 0.22, '#f8c83a', { kind: 8, rx: Math.PI / 2 });
          Wf.box(-pw * 0.25, -ph * 0.2, z0 + 0.002, pw * 0.2, ph * 0.28, 0.002, '#f2a0a0', { kind: 8 });
          Wf.box(-pw * 0.25, ph * 0.08, z0 + 0.003, pw * 0.17, pw * 0.17, 0.002, '#d8503a', { kind: 8, rz: Math.PI / 4 });
          [[0.02, '#e8c23a', 0.13], [0.08, '#3a6ab0', 0.17], [0.14, '#e07aa0', 0.15], [0.19, '#f2a7c3', 0.08]].forEach(function (q) {
            Wf.box(q[0] * pw / 0.42, -ph * 0.28, z0 + 0.003, 0.012, ph * q[2] * 2.1, 0.002, q[1], { kind: 8 });
            Wf.geo(T.cyl8, q[0] * pw / 0.42, -ph * 0.28 + ph * q[2] * 2.1, z0 + 0.003, 0.03, 0.002, 0.03, '#f6d6b0', { kind: 8, rx: Math.PI / 2 });
          });
          [-0.17, -0.06, 0.05, 0.16].forEach(function (a, i) { Wf.geo(T.cyl8, a * pw / 0.42, -ph * 0.43, z0 + 0.004, 0.025, 0.002, 0.025, ['#f28ab0', '#f2d24a', '#e85a5a', '#b48ae0'][i], { kind: 8, rx: Math.PI / 2 }); });
          [[-1, 1], [1, 1]].forEach(function (q) { Wf.box(q[0] * (pw / 2 - 0.02), ph / 2 - 0.035, z0 + 0.004, 0.05, 0.02, 0.002, '#e8e2c8', { kind: 8, rz: q[0] * 0.5 }); });
        } else if (m['種類'] === '棚') {
          var Ws = ctx.waku(m.x, y, m.z, BU.muki(mae[1])), sw = m['はば'] || 0.9, sd = 0.32, wood = m.iro || '#7a5a3a';
          [-sw / 2 + 0.03, sw / 2 - 0.03].forEach(function (a) { Ws.box(a, 0, 0, 0.05, 0.95, sd, wood, { kind: 8 }); });
          [0.06, 0.48, 0.92].forEach(function (h) { Ws.box(0, h, 0, sw, 0.03, sd, kurai(wood, 1.06), { kind: 8 }); });
          for (var q = 0; q < 3; q++) { var px = -sw / 2 + 0.17 + q * (sw - 0.34) / 2; Ws.geo(T.cyl8, px, 0.95, 0, 0.17, 0.14, 0.17, ['#b8643a', '#a85a34', '#c27248'][q], { kind: 8 }); Ws.geo(T.ball0, px, 1.13, 0, 0.16, 0.13, 0.16, HZ.yuragi('#5e8f4a', R(), 0.1), { kind: 8 }); }
          Ws.geo(T.cyl8, -sw / 2 + 0.2, 0.51, 0.0, 0.22, 0.2, 0.22, '#3d7fc0', { kind: 8 });
          Ws.box(0.02, 0.51, 0.0, 0.2, 0.16, 0.12, '#e8c23a', { kind: 8 }); Ws.box(0.15, 0.6, 0.0, 0.12, 0.02, 0.02, '#e8c23a', { kind: 8, rz: 0.5 });
          Ws.box(sw / 2 - 0.18, 0.51, 0.0, 0.2, 0.15, 0.14, '#cfe6d8', { mat: 'usui', kind: 8 }); Ws.box(sw / 2 - 0.18, 0.66, 0.0, 0.21, 0.025, 0.15, '#4caa5a', { kind: 8 });
          Ws.box(-0.1, 0.09, 0.0, 0.5, 0.12, 0.24, '#f2f2ee', { kind: 8 });
        } else if (m['種類'] === '物干しざお') {
          var Wm = ctx.waku(m.x, y, m.z, BU.muki(mae[1])), mh = m['高さ'] || 2.15, ml = m['長さ'] || 2.6, mo = 0.45;
          [-ml / 2 + 0.2, ml / 2 - 0.2].forEach(function (a) { Wm.box(a, mh - 0.02, mo / 2, 0.035, 0.035, mo, '#9a9ea2', { kind: 8 }); Wm.box(a, mh - 0.25, 0.04, 0.035, 0.26, 0.035, '#9a9ea2', { kind: 8 }); });
          ctx.bou(Wm.pt(-ml / 2, mh + 0.03, mo - 0.04), Wm.pt(ml / 2, mh + 0.03, mo - 0.04), 0.035, '#5f8fb0', { kind: 8 });
          (m['服'] || ['#f0eee6', '#e85a4a', '#9fb6cf', '#efe0b2']).forEach(function (c, i, arr) {
            var fx = -ml / 2 + 0.45 + i * (ml - 0.9) / Math.max(1, arr.length - 1), small = i % 2 === 1;
            var fw = small ? 0.36 : 0.5, fh = small ? 0.38 : 0.55;
            Wm.box(fx, mh + 0.02 - fh, mo - 0.04, fw, fh, 0.015, c, { kind: 8 });
            if (!small) Wm.box(fx, mh + 0.02 - 0.16, mo - 0.04, fw + 0.22, 0.14, 0.014, c, { kind: 8 });
          });
        } else if (m['種類'] === '立てかけ') {
          var Wa = ctx.waku(m.x, y, m.z, BU.muki(mae[1]));
          ctx.bou(Wa.pt(0, 0, 0.32), Wa.pt(0, 1.55, 0.04), 0.025, '#c8b078', { kind: 8 });
          Wa.geo(T.ball0, 0, 1.72, 0.03, 0.32, 0.3, 0.12, '#eef0ea', { mat: 'usui', kind: 8 });
        } else if (m['種類'] === '植木鉢') {
          var Wp = ctx.waku(m.x, y, m.z, 0);
          Wp.geo(T.cyl8, 0, 0, 0, 0.32, 0.28, 0.32, m.iro || '#b8643a', { kind: 8 });
          for (var j = 0; j < 3; j++) Wp.geo(T.ball0, (R() - 0.5) * 0.14, 0.36 + R() * 0.08, (R() - 0.5) * 0.14, 0.18, 0.16, 0.18, (m.hana && j === 1) ? m.hana : HZ.yuragi('#5e8f4a', R(), 0.1), { kind: 8 });
        }
      });
      if (SAIF() >= 1) (row['細部'] || []).forEach(function (m, i) { ieSai(ctx, row, m, i); });
    },
    atari: function (row, AT) {
      (row['物'] || []).forEach(function (m) {
        var y = BU.jimen(row, m.x, m.z), mae = MAE[m['前'] || '南'] || MAE['南'], ns = m['前'] === '北' || m['前'] === '南';
        if (m['種類'] === '自転車') AT.kabe(m.x, m.z, 0, ns ? 0.45 : 1.6 * (m.size || 0.9), ns ? 1.6 * (m.size || 0.9) : 0.45, y, y + 1.0);
        else if (m['種類'] === 'ゴール') { var w = m['はば'] || 1.2, d = m['奥行き'] || 0.6, c = (m['前'] === '北' ? 1 : m['前'] === '南' ? -1 : 0), e = (m['前'] === '西' ? 1 : m['前'] === '東' ? -1 : 0); AT.kabe(m.x + e * d / 2, m.z + c * d / 2, 0, ns ? w : d, ns ? d : w, y, y + 0.8); }
        else if (m['種類'] === 'トロ箱') AT.kabe(m.x, m.z, BU.muki(mae[1]), 0.62, 0.4, y, y + 0.3);
        else if (m['種類'] === 'ベビーカー') AT.kabe(m.x, m.z, BU.muki(mae[1]), 0.55, 0.8, y, y + 1.0);
        else if (m['種類'] === '植木鉢') AT.hashira(m.x, m.z, 0.17, y, y + 0.4);
        else if (m['種類'] === '棚') AT.kabe(m.x + (m['前'] === '西' ? 0 : 0), m.z, BU.muki(mae[1]), m['はば'] || 0.9, 0.34, y, y + 1.0);
      });
    }
  });
  BU.touroku('屋根つき駐輪場', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'], D = row['奥行き'];
      W.box(0, row['高さ'] || 2.4, 0, L + 0.4, 0.12, D, '#9aa7ad', { kind: 5, moyou: '波板' });
      for (var x = -L / 2; x <= L / 2 + 0.01; x += L / 2) W.box(x, 0, -D / 2 + 0.2, 0.1, row['高さ'] || 2.4, 0.1, '#7d8a93', { kind: 8 });
    },
    atari: function (row, AT) {
      var y = BU.jimen(row, row.x, row.z), rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), L = row['長さ'], D = row['奥行き'];
      [-L / 2, 0, L / 2].forEach(function (lx) { var lz = -D / 2 + 0.2; AT.hashira(row.x + lx * c + lz * s, row.z - lx * s + lz * c, 0.08, y, y + 2.4); });
    }
  });
  BU.touroku('ひさし', {
    B: function (ctx, row) {
      var y = BU.jimen(row, row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'], D = row['奥行き'], H = row['高さ'] || 2.8;
      W.box(0, H, 0, L, 0.2, D, '#d0ccc2', { kind: 5 });
      [-L / 2 + 0.3, L / 2 - 0.3].forEach(function (x) { W.box(x, 0, D / 2 - 0.3, 0.2, H, 0.2, '#9aa3a8', { kind: 8 }); });
    },
    atari: function (row, AT) {
      var y = BU.jimen(row, row.x, row.z), rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), L = row['長さ'], D = row['奥行き'];
      [-L / 2 + 0.3, L / 2 - 0.3].forEach(function (lx) { var lz = D / 2 - 0.3; AT.hashira(row.x + lx * c + lz * s, row.z - lx * s + lz * c, 0.12, y, y + 3); });
    }
  });
  BU.touroku('駐車場', {
    B: function (ctx, row) {
      var x0 = row.x[0], x1 = row.x[1], z0 = row.z[0], z1 = row.z[1], y = HZ.chikei.H((x0 + x1) / 2, (z0 + z1) / 2) + 0.03;
      var W = ctx.waku((x0 + x1) / 2, y, (z0 + z1) / 2, 0);
      W.box(0, 0, 0, x1 - x0, 0.03, z1 - z0, '#8f9196', { kind: 2 });
      for (var z = z0 + 2.5; z < z1; z += 2.5) W.box(0, 0.03, z - (z0 + z1) / 2, (x1 - x0) * 0.9, 0.01, 0.12, '#f2f2ee', { kind: 2 });
    }
  });
  function senY(row, x, z) {
    if (row['道'] && HZ.chikei.byId) { var L = null; HZ.chikei.roads.forEach(function (r) { if (r.row.id === row['道']) L = r; }); if (L) return HZ.chikei.layerH(L, x, z); }
    return row['地面'] != null ? row['地面'] : HZ.chikei.H(x, z);
  }
  function eachSen(row, step, f) {
    var P = row['線'];
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.01) continue;
      var n = Math.max(1, Math.ceil(L / step)), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
      for (var k = 0; k < n; k++) f(a[0] + dx * L * k / n, a[1] + dz * L * k / n, a[0] + dx * L * (k + 1) / n, a[1] + dz * L * (k + 1) / n, dx, dz);
    }
  }
  BU.touroku('柵', {
    setsumei: '線にそった柵。"種類": 金網(既定)・格子。"高さ"',
    B: function (ctx, row) {
      var h = row['高さ'] || 1.2, kan = row['種類'] !== '格子';
      eachSen(row, 2.5, function (x0, z0, x1, z1) {
        var y0 = senY(row, x0, z0), y1 = senY(row, x1, z1), a = new V3(x0, y0, z0), b = new V3(x1, y1, z1);
        ctx.bou(a, new V3(x0, y0 + h, z0), 0.06, '#5f7e6c', { kind: 8 });
        ctx.bou(new V3(x0, y0 + h, z0), new V3(x1, y1 + h, z1), 0.05, '#5f7e6c', { kind: 8 });
        if (kan) {
          var L = Math.hypot(x1 - x0, z1 - z0), m = new THREE.Matrix4().compose(new V3((x0 + x1) / 2, (y0 + y1) / 2 + h / 2, (z0 + z1) / 2), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), Math.atan2(-(z1 - z0), x1 - x0)), new V3(L, h, 1));
          ctx.K.add(T.plane, m, HZ.col('#6f8e7c'), { mat: 'ami', kind: 8 });
        } else for (var t = 0.12; t < 1; t += 0.12) { var px = x0 + (x1 - x0) * t, pz = z0 + (z1 - z0) * t, py = y0 + (y1 - y0) * t; ctx.bou(new V3(px, py, pz), new V3(px, py + h, pz), 0.025, '#d9dcdc', { kind: 8 }); }
      });
    },
    atari: function (row, AT) { var h = row['高さ'] || 1.2; AT.sen(row['線'], 0.1, function (x, z) { return senY(row, x, z) - 0.2; }, function (x, z) { return senY(row, x, z) + h; }); }
  });
  BU.touroku('胸壁', {
    setsumei: '海沿いの道の海がわの胸壁(道から 1.0)+柵',
    B: function (ctx, row) {
      eachSen(row, 4, function (x0, z0, x1, z1, dx, dz) {
        var y0 = HZ.chikei.H(x0 - 1, z0), L = Math.hypot(x1 - x0, z1 - z0), W = ctx.waku((x0 + x1) / 2, y0, (z0 + z1) / 2, Math.atan2(-dz, dx));
        W.box(0, -0.2, 0, L, 1.2, 0.3, '#c9c5bc', { kind: 1, moyou: 'コンクリート' });
        W.box(0, 1.0, 0, L, 0.06, 0.06, '#9fc7cf', { kind: 8 });
        W.box(-L / 2 + 0.1, 1.0, 0, 0.05, 0.12, 0.05, '#9fc7cf', { kind: 8 });
      });
    },
    atari: function (row, AT) { AT.sen(row['線'], 0.32, function (x, z) { return HZ.chikei.H(x - 1, z) - 0.2; }, function (x, z) { return HZ.chikei.H(x - 1, z) + 1.1; }); }
  });
  BU.touroku('手すり', {
    B: function (ctx, row) {
      var h = row['高さ'] || 0.85;
      eachSen(row, 3, function (x0, z0, x1, z1) {
        var y0 = senY(row, x0, z0), y1 = senY(row, x1, z1);
        ctx.bou(new V3(x0, y0, z0), new V3(x0, y0 + h, z0), 0.05, '#7d8a93', { kind: 8 });
        ctx.bou(new V3(x0, y0 + h, z0), new V3(x1, y1 + h, z1), 0.045, '#8a9aa2', { kind: 8 });
      });
    },
    atari: function (row, AT) { var h = row['高さ'] || 0.85; AT.sen(row['線'], 0.08, function (x, z) { return senY(row, x, z) - 0.2; }, function (x, z) { return senY(row, x, z) + h; }); }
  });
  BU.touroku('波返し', {
    B: function (ctx, row) {
      var h = row['高さ'] || 1.2, y = row['地面'];
      eachSen(row, 6, function (x0, z0, x1, z1, dx, dz) { var L = Math.hypot(x1 - x0, z1 - z0), W = ctx.waku((x0 + x1) / 2, y, (z0 + z1) / 2, Math.atan2(-dz, dx)); W.box(0, 0, 0, L + 0.02, h, 0.8, '#c9c4b9', { kind: 1, moyou: 'コンクリート' }); });
    },
    atari: function (row, AT) { var h = row['高さ'] || 1.2; AT.sen(row['線'], 0.8, function () { return row['地面'] - 0.2; }, function () { return row['地面'] + h; }); }
  });
  BU.touroku('消波ブロック', {
    B: function (ctx, row) {
      var R = rnd(row);
      eachSen(row, 3.0, function (x0, z0, x1, z1, dx, dz) {
        for (var r = 0; r < 2; r++) {
          var ox = -dz * (r * 2.4), oz = dx * (r * 2.4), W = ctx.waku(x0 + ox + R() * 0.6, -0.8 + R() * 0.6 + r * 0.3, z0 + oz + R(), R() * 6);
          W.geo(T.ball0, 0, 0, 0, 2.4, 2.0, 2.4, HZ.yuragi('#c9c5bb', R(), 0.06), { kind: 1 });
        }
      });
    }
  });
  var ORANGE = '#e8742a';
  BU.touroku('カーブミラー', {
    setsumei: 'カーブミラー。"向き" = 鏡が向く方(見通しの悪い道の方)。"鏡の数": 1|2',
    B: function (ctx, row) { mirror(ctx, row, 'B'); }, A: function (ctx, row) { mirror(ctx, row, 'A'); }, C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; var y = HZ.chikei.H(row.x, row.z); AT.hashira(row.x, row.z, 0.06, y, y + 3); }
  });
  function mirror(ctx, row, lv) {
    if (kesu(row)) return;
    var y = HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), n = row['鏡の数'] || 1;
    put(W, T.cyl8, wm(W, 0, 0, 0, 0.08, 2.75, 0.08), ORANGE, { kind: 8 });
    for (var i = 0; i < n; i++) {
      var ry = n === 2 ? (i ? 0.42 : -0.42) : 0, ox = n === 2 ? (i ? 0.42 : -0.42) : 0;
      put(W, BOX5, wm(W, ox / 2, 2.82, 0.02, Math.abs(ox) + 0.06, 0.05, 0.05), ORANGE, { kind: 8 });
      put(W, T.cyl16, wm(W, ox, 2.9, 0.08, 0.82, 0.07, 0.82, ry, Math.PI / 2 - 0.12), ORANGE, { kind: 8 });
      put(W, T.cyl16, wm(W, ox + Math.sin(ry) * 0.085, 2.9 + 0.01, 0.08 + Math.cos(ry) * 0.085, 0.7, 0.03, 0.7, ry, Math.PI / 2 - 0.12), '#cfdde6', { kind: 9 });
    }
    if (lv === 'A') { put(W, BOX5, wm(W, 0, 2.1, 0.05, 0.5, 0.16, 0.02), '#f2f0ea', { kind: 8 }); put(W, BOX5, wm(W, 0, 2.08, 0.04, 0.54, 0.2, 0.01), ORANGE, { kind: 8 }); }
  }
  BU.touroku('電柱', {
    setsumei: '電柱(電力)。地上 10m・腕金2本・がいし・トランス・防犯灯・支線と黄色いガード・番号札・足場ボルト・海抜の札',
    B: function (ctx, row) { denchu(ctx, row, 'B'); }, A: function (ctx, row) { denchu(ctx, row, 'A'); },
    C: function (ctx, row) { var y = HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, 0); put(W, T.cyl8, wm(W, 0, -0.3, 0, 0.3, 10.3, 0.3), '#b7b4ad', { kind: 8 }); },
    atari: function (row, AT) { var y = HZ.chikei.H(row.x, row.z); AT.hashira(row.x, row.z, 0.17, y - 0.3, y + 10); }
  });
  function denchu(ctx, row, lv) {
    var y = HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), A = lv === 'A', R = rnd(row);
    put(W, TAPER8, wm(W, 0, -0.3, 0, 0.36, 10.4, 0.36), '#b9b6af', { kind: 8, kage: true });
    put(W, BOX5, wm(W, 0, 9.25, 0, 1.8, 0.09, 0.09), '#7f7b74', { kind: 8 });
    put(W, BOX5, wm(W, 0.1, 8.55, 0, 1.4, 0.09, 0.09), '#7f7b74', { kind: 8 });
    if (row['トランス']) { put(W, T.cyl8, wm(W, 0, 7.0, 0.42, 0.52, 0.85, 0.52), '#9b9e9c', { kind: 8 }); put(W, BOX5, wm(W, 0, 7.6, 0.22, 0.16, 0.08, 0.3), '#7f7b74', { kind: 8 }); }
    if (row['灯り']) {
      put(W, BOX5, wm(W, 0, 5.6, 0.62, 0.05, 0.05, 1.2), '#8f8b84', { kind: 8 });
      put(W, BOX5, wm(W, 0, 5.47, 1.2, 0.26, 0.1, 0.5), '#e2e6e8', { kind: 8 });
      put(W, T.plane, wm(W, 0, 5.465, 1.2, 0.22, 0.44, 1, 0, Math.PI / 2), '#f3f5ff', { kind: 9, kumi: 3, tane: 0 });
      ctx.glow(W.pt(0, 5.3, 1.2), 1.1, '#f4f6ff', 3);
      if (ctx.tamari) ctx.tamari(W.pt(0, 0, 1.2), 3.2, '#ffe2b0', 3);
    }
    var S = row['支線'];
    if (S) {
      var rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), lx = S[0] * c - S[1] * s, lz = S[0] * s + S[1] * c;
      var gx = lx * 3.2, gz = lz * 3.2;
      ctx.bou(W.pt(0, 8.4, 0), W.pt(gx, 0, gz), 0.025, '#4a4d50', { kind: 8 });
      var t0 = 1 - 2.0 / 8.4;
      ctx.bou(W.pt(gx * t0, 2.0, gz * t0), W.pt(gx, 0.02, gz), 0.12, '#f0c43a', { kind: 8 });
    }
    if (!A) return;
    [[-0.85, 9.34], [0, 9.34], [0.85, 9.34], [0.7, 8.64], [-0.45, 8.64]].forEach(function (g) { put(W, T.cyl8, wm(W, g[0], g[1], 0, 0.09, 0.14, 0.09), '#eef0ee', { kind: 8 }); });
    put(W, BOX5, wm(W, 0, 2.3, 0.17, 0.2, 0.32, 0.01), '#f3f2ec', { kind: 8 });
    put(W, BOX5, wm(W, 0, 1.85, 0.17, 0.2, 0.32, 0.01), '#d9e6ef', { kind: 8 });
    for (var k = 0; k < 9; k++) { var hy = 2.6 + k * 0.6, sd = k % 2 ? 1 : -1; put(W, BOX5, wm(W, sd * 0.24, hy, 0, 0.18, 0.025, 0.025), '#6e6a64', { kind: 8 }); }
    if (R() < 0.3) { put(W, T.cyl8, wm(W, 0, 0, 0, 0.375, 0.9, 0.375), '#f0c43a', { kind: 8 }); put(W, T.cyl8, wm(W, 0, 0.9, 0, 0.372, 0.9, 0.372), '#2b2b2b', { kind: 8 }); }
    if (row['海抜']) ctx.moji(row['海抜'], 0.42, W.mat(0, 1.4, 0.19, 1, 1, 1), { kumi: 0.001 });
    if (SAIF() >= 1) denchuSai(W);
  }
  function denchuSai(W) {
    var dia = function (y) { return 0.36 * (1 - 0.38 * (y + 0.3) / 10.4); }, ST = '#6e6a64', ST2 = '#5a5650', yy;
    put(W, T.cyl8, wm(W, 0, 0, 0, dia(0.3) + 0.014, 0.62, dia(0.3) + 0.014), '#8d8a82', { kind: 8 });
    [4.2, 6.35, 8.05].forEach(function (y) {
      put(W, T.cyl8, wm(W, 0, y, 0, dia(y) + 0.026, 0.05, dia(y) + 0.026), ST, { kind: 8 });
      put(W, BOX5, wm(W, 0, y + 0.01, dia(y) / 2 + 0.014, 0.07, 0.035, 0.03), ST2, { kind: 8 });
    });
    [[0, 0.62], [0.1, 0.5]].forEach(function (q, i) {
      var ay = i ? 8.55 : 9.25, hy = ay - 0.32;
      [-1, 1].forEach(function (sg) { ctx_bou(W, W.pt(q[0], hy, 0), W.pt(q[0] + sg * q[1], ay, 0), 0.022, ST); });
    });
    [[0, 9.25, 0.74], [0.1, 8.55, 0.56]].forEach(function (a) {
      [-1, 1].forEach(function (sg) { [0.32, a[2]].forEach(function (dx) { put(W, BOX5, wm(W, a[0] + sg * dx, a[1] + 0.03, 0.05, 0.03, 0.03, 0.014), ST2, { kind: 8 }); }); });
    });
    [[-0.85, 9.34], [0, 9.34], [0.85, 9.34], [0.7, 8.64], [-0.45, 8.64]].forEach(function (g) {
      put(W, BOX5, wm(W, g[0], g[1] - 0.012, 0, 0.13, 0.016, 0.13), ST2, { kind: 8 });
    });
    var r0 = dia(0.5) / 2 + 0.012, r1 = dia(8.3) / 2 + 0.012, k45 = 0.7071;
    ctx_bou(W, W.pt(r0 * k45, 0.5, r0 * k45), W.pt(r1 * k45, 8.3, r1 * k45), 0.014, '#2e3236');
    put(W, T.cyl8, wm(W, 0, 10.1, 0, dia(9.8) * 0.92, 0.035, dia(9.8) * 0.92), '#8a867e', { kind: 8 });
  }
  function ctx_bou(W, a, b, t, cl) { W.ctx.bou(a, b, t, cl, { kind: 8 }); }
  BU.touroku('電線', {
    setsumei: '電柱と電柱の間の電線(4〜6本)と家への引きこみ線',
    B: function (ctx, row) { densen(ctx, row, 'B'); }, A: function (ctx, row) { densen(ctx, row, 'A'); }, C: nothing
  });
  function densen(ctx, row, lv) {
    if (kesu(row)) return;
    var a = row['線'][0], b = row['線'][1], ya = HZ.chikei.H(a[0], a[1]), yb = HZ.chikei.H(b[0], b[1]);
    var d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d < 1) return;
    var ux = (b[0] - a[0]) / d, uz = (b[1] - a[1]) / d, nx = -uz, nz = ux;
    var C = (HZ.S.michi && HZ.S.michi['電線']) || {}, n = row['本数'] || C['1つの間'] || 5, seg = lv === 'A' ? 12 : SPQ() ? 5 : 7, R = rnd(row);
    var SAI = SAIF() >= 1 && lv === 'A', RS = SAI ? seedR(row.id + '/densen_sai') : null;
    if (SAI) seg = 16;
    var list = [[-0.82, 9.38, 0.025, 0.25], [0.82, 9.38, 0.025, 0.25], [0, 9.42, 0.025, 0.28], [0.7, 8.66, 0.04, 0.42], [-0.3, 6.6, 0.055, 0.55], [0.3, 6.25, 0.05, 0.6]];
    var use = n <= 4 ? [0, 1, 3, 4] : n === 5 ? [0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 5];
    if (row['高い線だけ']) use = [0, 1, 2, 3];
    var cl = '#363b41';
    use.forEach(function (i) {
      var w = list[i], sag = w[3] + d * (0.006 + w[2] * 0.15), prev = null, sw = 0;
      if (SAI) { sag *= 0.88 + RS() * 0.24; sw = (RS() - 0.5) * 0.16; }
      for (var s = 0; s <= seg; s++) {
        var t = s / seg, sy = Math.sin(Math.PI * t) * sw, p = new V3(a[0] + (b[0] - a[0]) * t + nx * (w[0] + sy), ya + w[1] + (yb - ya) * t - sag * 4 * t * (1 - t), a[1] + (b[1] - a[1]) * t + nz * (w[0] + sy));
        if (prev) ctx.bou(prev, p, w[2], cl, { kind: 8 });
        prev = p;
      }
      if (SAI && w[2] < 0.045) [0, 1].forEach(function (e) {
        var q = new V3(a[0] + (b[0] - a[0]) * e + nx * w[0], ya + w[1] + (yb - ya) * e, a[1] + (b[1] - a[1]) * e + nz * w[0]);
        ctx.bou(new V3(q.x, q.y - 0.012, q.z), new V3(q.x - ux * (e ? 0.22 : -0.22), q.y - 0.012 - 0.012 * 0, q.z - uz * (e ? 0.22 : -0.22)), w[2] * 1.9, '#2a2e33', { kind: 8 });
      });
    });
    (row['引きこみ'] || []).forEach(function (h, j) {
      [[0.7, 8.6, 0.022], [-0.3, 6.55, 0.026]].forEach(function (w, k) {
        if (k === 1 && R() < 0.4) return;
        var s0 = new V3(a[0] + nx * w[0], ya + w[1], a[1] + nz * w[0]), s1 = new V3(h[0], h[2] - k * 0.35, h[1]), L = s0.distanceTo(s1), sag = 0.2 + L * 0.012, prev = null;
        for (var s = 0; s <= 6; s++) { var t = s / 6, p = new V3().lerpVectors(s0, s1, t); p.y -= sag * 4 * t * (1 - t); if (prev) ctx.bou(prev, p, w[2], cl, { kind: 8 }); prev = p; }
        if (SAI) ctx.bou(s1, new V3(s1.x, s1.y - 0.2, s1.z), w[2] * 1.4, cl, { kind: 8 });
      });
    });
  }
  var HEI_KI = { '段数': 6, '透かし': [], '笠木': true, '植えこみ': false, '古び': 1, '色': '#d9d6ce', '上': null };
  BU.touroku('ブロック塀', {
    setsumei: 'ブロック塀。場所の設計図の "部品の決まり" → "ブロック塀" で その場所の決まりにできる(町じゅうの塀にも効く)',
    B: function (ctx, row) { hei(ctx, row, 'B'); }, A: function (ctx, row) { hei(ctx, row, 'A'); }, C: nothing,
    atari: function (row, AT) {
      if (kesu(row)) return;
      var K = machiKimari(row, 'ブロック塀', HEI_KI), top = K['段数'] * 0.2 + (K['上'] === 'フェンス' ? 0.8 : 0.06);
      AT.sen(row['線'], 0.16, function (x, z) { return senY(row, x, z) - 0.2; }, function (x, z) { return senY(row, x, z) + top; });
    }
  });
  function hei(ctx, row, lv) {
    if (kesu(row)) return;
    var K = machiKimari(row, 'ブロック塀', HEI_KI), A = lv === 'A', R = rnd(row);
    var dan = K['段数'], h = dan * 0.2, furu = K['古び'] || 0, P = row['線'], tk = K['透かし'] || [];
    var cl = HZ.yuragi(K['色'] || '#d9d6ce', R(), 0.05).multiplyScalar(1 - furu * 0.045);
    var IN = row['内がわ'];
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.05) continue;
      var dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, y0 = Math.min(senY(row, a[0], a[1]), senY(row, b[0], b[1]));
      var W = ctx.waku((a[0] + b[0]) / 2, y0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx)), Le = L + 0.15;
      var zin = IN ? ((IN[0] * -dz + IN[1] * dx) >= 0 ? 1 : -1) : 1;
      var d0 = 0;
      for (var d = 0; d <= dan; d++) {
        if (d === dan || tk.indexOf(d) >= 0) {
          if (d > d0) put(W, d0 === 0 ? BOX5 : T.box, wm(W, 0, d0 * 0.2, 0, Le, (d - d0) * 0.2, 0.15), cl, { kind: 4, moyou: 'ブロック塀' });
          if (d < dan) {
            put(W, T.box, wm(W, 0, d * 0.2, 0, Le, 0.2, 0.15), cl, { kind: 4, moyou: 'ブロック塀' });
            if (A) for (var x = -L / 2 + 0.4; x < L / 2 - 0.3; x += 0.8) [1, -1].forEach(function (s) {
              put(W, T.plane, wm(W, x, d * 0.2 + 0.1 - 0.04, s * 0.077, 0.24, 0.08, 1, s > 0 ? 0 : Math.PI), '#4a4a47', { kind: 4 });
              put(W, T.plane, wm(W, x, d * 0.2 + 0.1 - 0.07, s * 0.078, 0.08, 0.14, 1, s > 0 ? 0 : Math.PI), '#4a4a47', { kind: 4 });
            });
          }
          d0 = d + 1;
        }
      }
      if (A && K['笠木'] !== false) put(W, BOX5, wm(W, 0, h, 0, Le + 0.02, 0.06, 0.2), kurai('#cbc8c0', 1 - furu * 0.04), { kind: 4 });
      if (A && furu >= 2) put(W, BOX5, wm(W, 0, 0, 0, Le + 0.004, 0.22 + furu * 0.05, 0.17), '#7f8668', { kind: 4 });
      if (K['植えこみ']) put(W, A ? T.ball : T.ball0, wm(W, 0, h - 0.35, zin * 0.55, L * 0.95, 1.05, 0.85), GREEN[(R() * GREEN.length) | 0], { kind: 7 });
      if (K['上'] === 'フェンス') {
        for (var fx = -L / 2 + 0.05; fx <= L / 2; fx += Math.max(1.0, L / Math.ceil(L / 2))) put(W, BOX5, wm(W, fx, h + 0.06, 0, 0.05, 0.78, 0.05), '#4c4239', { kind: 8 });
        put(W, BOX5, wm(W, 0, h + 0.8, 0, Le, 0.05, 0.06), '#4c4239', { kind: 8 });
        if (A) W.K.add(T.plane, wm(W, 0, h + 0.45, 0, Le, 0.7, 1), col('#5a4d42'), { mat: 'ami', kind: 8 });
        else put(W, BOX5, wm(W, 0, h + 0.4, 0, Le, 0.04, 0.04), '#4c4239', { kind: 8 });
      }
      if (!A) continue;
      if (h >= 1.2) for (var bx = -L / 2 + 1.7; bx < L / 2 - 0.4; bx += 3.4) put(W, BOX5, wm(W, bx, 0, zin * 0.27, 0.15, h - 0.2, 0.4), cl, { kind: 4, moyou: 'ブロック塀' });
      if (furu >= 2 && R() < 0.55) {
        var cx = (R() - 0.5) * (L - 0.6), cy = 0.25 + R() * (h - 0.5), ang = (R() - 0.5) * 1.2;
        for (var k = 0; k < 3; k++) { put(W, T.plane, wm(W, cx, cy, -zin * 0.077, 0.012, 0.22, 1, zin > 0 ? Math.PI : 0, 0, ang), '#5b5853', { kind: 4 }); cx += Math.sin(ang) * -0.2; cy += 0.2; ang = -ang * 0.8; }
      }
      if (K['上'] === '植木鉢') for (var px = -L / 2 + 0.4; px < L / 2 - 0.2; px += 0.75 + R() * 0.4) hachi(W, px, 0, R, h + 0.06);
      if (furu >= 1) for (var g = 0; g < 1 + furu; g++) put(W, T.ball0, wm(W, (R() - 0.5) * (L - 0.3), -0.05, -zin * 0.15, 0.32, 0.22, 0.2), '#6f8f4a', { kind: 7 });
    }
    (K['門柱'] || []).forEach(function (p) { var y = senY(row, p[0], p[1]), W2 = ctx.waku(p[0], y, p[1], 0); put(W2, BOX5, wm(W2, 0, 0, 0, 0.4, 1.4, 0.4), '#bfb8aa', { kind: 4, moyou: 'タイル' }); put(W2, BOX5, wm(W2, 0, 1.4, 0, 0.5, 0.08, 0.5), '#a9a397', { kind: 4 }); });
  }
  var IKEGAKI = { 'かなめ': '#73a050', 'つげ': '#64934a', 'まき': '#557f45' };
  BU.touroku('生け垣', {
    setsumei: '生け垣。"線"・"高さ"・"木": かなめ|つげ|まき',
    B: function (ctx, row) { ikegaki(ctx, row, 'B'); }, A: function (ctx, row) { ikegaki(ctx, row, 'A'); }, C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; var K = machiKimari(row, '生け垣', { '高さ': 1.3 }); AT.sen(row['線'], 0.6, function (x, z) { return senY(row, x, z) - 0.2; }, function (x, z) { return senY(row, x, z) + K['高さ']; }); }
  });
  function ikegaki(ctx, row, lv) {
    if (kesu(row)) return;
    var K = machiKimari(row, '生け垣', { '高さ': 1.3, '木': 'つげ' }), h = K['高さ'], c = IKEGAKI[K['木']] || IKEGAKI['つげ'], R = rnd(row), P = row['線'];
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.1) continue;
      var dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, y0 = Math.min(senY(row, a[0], a[1]), senY(row, b[0], b[1]));
      var W = ctx.waku((a[0] + b[0]) / 2, y0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx));
      put(W, BOX5, wm(W, 0, 0, 0, L, h - 0.45, 0.58), kurai(c, 0.88), { kind: 7 });
      put(W, T.half, wm(W, 0, h - 0.47, 0, L, 1.6, 0.66), c, { kind: 7 });
      [-1, 1].forEach(function (s) { put(W, T.ball0, wm(W, s * L / 2, h - 0.55, 0, 0.6, 0.6, 0.6), c, { kind: 7 }); });
      if (lv !== 'A') continue;
      for (var k = 0; k < Math.max(3, L / 0.7); k++) { var sz = 0.55 + R() * 0.45; put(W, T.ball, wm(W, (R() - 0.5) * (L - 0.4), h - 0.42 + R() * 0.15, (R() - 0.5) * 0.25, sz, sz * 0.75, 0.62), kurai(c, 0.92 + R() * 0.2), { kind: 7 }); }
      for (var k3 = 0; k3 < L / 1.1; k3++) [1, -1].forEach(function (sd) { put(W, T.ball0, wm(W, (R() - 0.5) * (L - 0.3), 0.25 + R() * (h - 0.9), sd * 0.27, 0.45, 0.4, 0.14), kurai(c, 0.82 + R() * 0.12), { kind: 7 }); });
      if (K['木'] === 'かなめ') for (var k2 = 0; k2 < L / 0.9; k2++) put(W, T.ball0, wm(W, (R() - 0.5) * (L - 0.4), h - 0.12, (R() - 0.5) * 0.4, 0.28, 0.16, 0.28), '#a8553e', { kind: 7 });
    }
  }
  BU.touroku('門柱', {
    setsumei: '門柱(表札・ポスト・インターホン・門灯)。"点" で2本+門扉、"種類": "機能" で1本',
    B: function (ctx, row) { monchu(ctx, row, 'B'); }, A: function (ctx, row) { monchu(ctx, row, 'A'); }, C: nothing,
    atari: function (row, AT) {
      if (kesu(row)) return;
      (row['点'] || [[row.x, row.z]]).forEach(function (p) { var y = row['地面'] != null ? row['地面'] : HZ.chikei.H(p[0], p[1]); AT.hashira(p[0], p[1], row['種類'] === '機能' ? 0.12 : 0.22, y, y + 1.4); });
    }
  });
  function monchu(ctx, row, lv) {
    if (kesu(row)) return;
    var A = lv === 'A', rot = BU.muki(row['向き']), R = rnd(row);
    if (row['種類'] === '機能') {
      var y = row['地面'] != null ? row['地面'] : HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, rot), c = R() < 0.6 ? '#3c3e41' : '#7a5e44';
      put(W, BOX5, wm(W, 0, 0, 0, 0.24, 1.3, 0.14), c, { kind: 4 });
      if (A) {
        ctx.moji(row['表札'] || 'moji:hyousatsu_1', 0.2, W.mat(0, 1.1, 0.075, 1, 1, 1), { kumi: 0.001 });
        put(W, BOX5, wm(W, 0, 0.55, 0.07, 0.22, 0.3, 0.06), kurai(c, 1.25), { kind: 8 });
        put(W, BOX5, wm(W, 0, 0.92, 0.07, 0.08, 0.12, 0.02), '#e6e4de', { kind: 8 });
      }
      W.men('f', 0.072, 0, 1.24, 0.16, 0.04, '#f5e8c8', { kind: 9, kumi: 3, tane: 0 });
      return;
    }
    var P = row['点'], furu = row['古び'] || 1, pc = kurai(row['色'] || (R() < 0.5 ? '#c4bcad' : '#b9b2a6'), 1 - furu * 0.03);
    P.forEach(function (p, i) {
      var y = row['地面'] != null ? row['地面'] : HZ.chikei.H(p[0], p[1]), W = ctx.waku(p[0], y, p[1], rot);
      put(W, BOX5, wm(W, 0, 0, 0, 0.4, 1.3, 0.4), pc, { kind: 4, moyou: row['模様'] || 'タイル' });
      if (A) put(W, BOX5, wm(W, 0, 1.3, 0, 0.48, 0.08, 0.48), kurai(pc, 0.85), { kind: 4 });
      if (i === 0) {
        if (A) ctx.moji(row['表札'] || 'moji:hyousatsu_1', 0.24, W.mat(0, 1.0, 0.205, 1, 1, 1), { kumi: 0.001 });
        if (A) { put(W, BOX5, wm(W, 0, 0.45, 0.2, 0.3, 0.3, 0.05), '#3e4447', { kind: 8 }); put(W, BOX5, wm(W, 0, 0.82, 0.2, 0.09, 0.13, 0.03), '#e6e4de', { kind: 8 }); }
        put(W, BOX5, wm(W, 0, 1.38, 0, 0.18, 0.2, 0.18), '#efe9d8', { kind: 9, kumi: 3, tane: 0 });
      }
    });
    if (row['門扉'] && P.length === 2 && A) {
      var a = P[0], b = P[1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), y2 = row['地面'] != null ? row['地面'] : HZ.chikei.H(a[0], a[1]);
      var W2 = ctx.waku((a[0] + b[0]) / 2, y2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0])), gw = (L - 0.42) / 2;
      [-1, 1].forEach(function (s) {
        var cx = s * (gw / 2 + 0.005);
        put(W2, BOX5, wm(W2, cx, 0.95, 0, gw - 0.02, 0.05, 0.04), '#4a4038', { kind: 8 });
        put(W2, BOX5, wm(W2, cx, 0.08, 0, gw - 0.02, 0.05, 0.04), '#4a4038', { kind: 8 });
        if (A) for (var x = -gw / 2 + 0.08; x < gw / 2 - 0.04; x += 0.12) put(W2, BOX5, wm(W2, cx + x, 0.12, 0, 0.02, 0.83, 0.02), '#4a4038', { kind: 8 });
        else put(W2, BOX5, wm(W2, cx, 0.5, 0, gw - 0.02, 0.04, 0.03), '#4a4038', { kind: 8 });
      });
    }
  }
  BU.touroku('止まれ', {
    setsumei: '止まれの3点(停止線・路面の字・標識)',
    B: function (ctx, row) { tomare(ctx, row, 'B'); }, A: function (ctx, row) { tomare(ctx, row, 'A'); }, C: nothing,
    atari: function (row, AT) { if (kesu(row) || !row['標識']) return; var s = row['標識'], y = HZ.chikei.H(s[0], s[1]); AT.hashira(s[0], s[1], 0.05, y, y + 2.4); }
  });
  function tomare(ctx, row, lv) {
    if (kesu(row)) return;
    var rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), w = row['はば'] || 4, fx = Math.sin(rot), fz = Math.cos(rot);
    var y = roadY(row['道'], row.x, row.z), W = ctx.waku(row.x, y, row.z, rot), white = '#ecebe4';
    put(W, T.plane, wm(W, 0, 0.055, 0, Math.max(1.5, w - 0.9), 0.45, 1, 0, -Math.PI / 2), white, { kind: 2 });
    for (var k = 1; k <= 3; k++) {
      var dd = 1.4 + k * 1.6, tx = row.x - fx * dd, tz = row.z - fz * dd, W2 = ctx.waku(tx, roadY(row['道'], tx, tz), tz, rot);
      ctx.moji('moji:michi_tomare_' + k, 0.95, wm(W2, 0, 0.056, 0, 1, 2.2, 1, Math.PI, -Math.PI / 2), { kumi: 0.001 });
    }
    var S = row['標識'];
    if (S) {
      var ys = HZ.chikei.H(S[0], S[1]), W3 = ctx.waku(S[0], ys, S[1], rot + Math.PI);
      put(W3, T.cyl8, wm(W3, 0, 0, 0, 0.076, 2.55, 0.076), '#a9adb0', { kind: 8 });
      put(W3, TRI_D, wm(W3, 0, 1.82, 0.05, 0.9, 0.78, 1), '#f2f0ea', { kind: 8 });
      put(W3, TRI_D, wm(W3, 0, 1.86, 0.055, 0.8, 0.69, 1), '#c8352a', { kind: 8 });
      put(W3, TRI_D, wm(W3, 0, 1.82, 0.045, 0.9, 0.78, 1, Math.PI), '#9a9ea2', { kind: 8 });
      ctx.moji('moji:hyoushiki_tomare', 0.46, W3.mat(0, 2.3, 0.06, 1, 1, 1), { kumi: 0.001 });
    }
  }
  BU.touroku('側溝', {
    setsumei: '側溝。"線"(道のふちにそった線)・"道"・"はば"',
    B: function (ctx, row) { sokko(ctx, row, 'B'); }, A: function (ctx, row) { sokko(ctx, row, 'A'); }, C: nothing
  });
  function sokko(ctx, row, lv) {
    if (kesu(row)) return;
    var P = row['線'], id = row['道'], w = row['はば'] || 0.35, A = lv === 'A', step = A ? 2 : 6, R = rnd(row), K = ctx.K;
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.2) continue;
      var dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, nx = -dz, nz = dx, n = Math.max(1, Math.ceil(L / step));
      var mx0 = (a[0] + b[0]) / 2, mz0 = (a[1] + b[1]) / 2, inner = onRoad(id, mx0 + nx * (w / 2 + 0.4), mz0 + nz * (w / 2 + 0.4)) ? 1 : -1;
      for (var k = 0; k < n; k++) {
        var t0 = L * k / n, t1 = L * (k + 1) / n, x0 = a[0] + dx * t0, z0 = a[1] + dz * t0, x1 = a[0] + dx * t1, z1 = a[1] + dz * t1;
        if (!onRoad(id, (x0 + x1) / 2, (z0 + z1) / 2)) continue;
        var y0 = roadY(id, x0, z0), y1 = roadY(id, x1, z1);
        if (Math.abs(y1 - y0) > 1.0) continue;
        nekase(K, [x0, y0 + 0.05, z0], [x1, y1 + 0.05, z1], w, '#aeaba3', { kind: 2 });
        var ox = nx * inner * (w / 2 + 0.02), oz = nz * inner * (w / 2 + 0.02);
        nekase(K, [x0 + ox, y0 + 0.052, z0 + oz], [x1 + ox, y1 + 0.052, z1 + oz], 0.05, '#6c6a65', { kind: 2 });
        if (!A) continue;
        var gr = R() < 0.07;
        if (gr) nekase(K, [x0, y0 + 0.053, z0], [x0 + dx * 0.9, y0 + 0.053, z0 + dz * 0.9], w * 0.92, '#55575a', { kind: 2 });
        for (var q = 0.5; q < t1 - t0 - 0.01; q += 0.5) { var gx = x0 + dx * q, gz = z0 + dz * q, gy = y0 + (y1 - y0) * q / (t1 - t0); nekase(K, [gx - nx * w / 2, gy + 0.054, gz - nz * w / 2], [gx + nx * w / 2, gy + 0.054, gz + nz * w / 2], 0.022, '#86837c', { kind: 2 }); }
      }
    }
  }
  BU.touroku('マンホール', {
    setsumei: 'マンホール',
    B: function (ctx, row) { manhole(ctx, row, 'B'); }, A: function (ctx, row) { manhole(ctx, row, 'A'); }, C: nothing
  });
  function manhole(ctx, row, lv) {
    if (kesu(row) || !onRoad(row['道'], row.x, row.z)) return;
    var y = roadY(row['道'], row.x, row.z) + 0.045, W = ctx.waku(row.x, y, row.z, 0), A = lv === 'A';
    if (!A && SPQ()) { put(W, T.plane, wm(W, 0, 0.012, 0, 0.6, 0.6, 1, Math.PI / 8, -Math.PI / 2), '#5e5c58', { kind: 2 }); return; }
    if (row['種類'] === '消火栓') put(W, A ? T.cyl16 : T.cyl8, wm(W, 0, -0.005, 0, 0.95, 0.012, 0.95), '#dcb53a', { kind: 2 });
    put(W, A ? T.cyl16 : T.cyl8, wm(W, 0, 0, 0, 0.64, 0.016, 0.64), '#5e5c58', { kind: 2 });
    if (A) { put(W, T.cyl16, wm(W, 0, 0.004, 0, 0.5, 0.016, 0.5), '#6b6964', { kind: 2 }); put(W, T.cyl8, wm(W, 0, 0.008, 0, 0.16, 0.014, 0.16), '#585652', { kind: 2 }); }
  }
  BU.touroku('道の帯', {
    setsumei: '道のふちの色の帯(通学路の緑)。"線"・"道"・"はば"・"色"・"白線"(内がわに白線)',
    B: function (ctx, row) { obi(ctx, row); }, C: nothing
  });
  function obi(ctx, row) {
    if (kesu(row)) return;
    var P = row['線'], id = row['道'], w = row['はば'] || 0.75, c = row['色'] || '#4f9a64', K = ctx.K;
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.2) continue;
      var dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, nx = -dz, nz = dx, n = Math.max(1, Math.ceil(L / 4));
      var inner = onRoad(id, (a[0] + b[0]) / 2 + nx * (w / 2 + 0.6), (a[1] + b[1]) / 2 + nz * (w / 2 + 0.6)) ? 1 : -1;
      for (var k = 0; k < n; k++) {
        var x0 = a[0] + dx * L * k / n, z0 = a[1] + dz * L * k / n, x1 = a[0] + dx * L * (k + 1) / n, z1 = a[1] + dz * L * (k + 1) / n;
        if (!onRoad(id, (x0 + x1) / 2, (z0 + z1) / 2)) continue;
        var y0 = roadY(id, x0, z0), y1 = roadY(id, x1, z1);
        nekase(K, [x0, y0 + 0.05, z0], [x1, y1 + 0.05, z1], w, c, { kind: 2 });
        if (row['白線']) { var ox = nx * inner * (w / 2 + 0.08), oz = nz * inner * (w / 2 + 0.08); nekase(K, [x0 + ox, y0 + 0.05, z0 + oz], [x1 + ox, y1 + 0.05, z1 + oz], 0.15, '#ecebe4', { kind: 2 }); }
      }
    }
  }
  BU.touroku('ガードレール', {
    setsumei: 'ガードレール。"線"・"道"',
    B: function (ctx, row) { guard(ctx, row, 'B'); }, A: function (ctx, row) { guard(ctx, row, 'A'); }, C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; AT.sen(row['線'], 0.15, function (x, z) { return senY(row, x, z) - 0.2; }, function (x, z) { return senY(row, x, z) + 0.95; }); }
  });
  function guard(ctx, row, lv) {
    if (kesu(row)) return;
    var A = lv === 'A', P = row['線'], wh = '#ebeae4', np = 0, first = true, last = null;
    eachSen(row, 4, function (x0, z0, x1, z1, dx, dz) {
      var y0 = senY(row, x0, z0), y1 = senY(row, x1, z1), L = Math.hypot(x1 - x0, z1 - z0), W = ctx.waku((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.atan2(-dz, dx));
      var Wp = ctx.waku(x0, y0, z0, Math.atan2(-dz, dx));
      put(Wp, A ? T.cyl8 : BOX5, wm(Wp, 0, 0, 0, 0.11, 0.85, 0.11), '#dcdbd5', { kind: 8 });
      if (A && np % 2 === 0) put(Wp, BOX5, wm(Wp, 0, 0.82, 0.07, 0.08, 0.06, 0.02), '#e8742a', { kind: 8 });
      np++;
      var tilt = Math.atan2(y1 - y0, L);
      put(W, T.box, wm(W, 0, 0.55, 0.08, L + 0.05, 0.34, 0.05, 0, 0, tilt), wh, { kind: 8 });
      if (A) { put(W, T.plane, wm(W, 0, 0.66, 0.106, L + 0.05, 0.03, 1, 0, 0, tilt), '#b9b8b2', { kind: 8 }); put(W, T.plane, wm(W, 0, 0.78, 0.106, L + 0.05, 0.03, 1, 0, 0, tilt), '#b9b8b2', { kind: 8 }); }
      if (first) { put(Wp, T.ball0, wm(Wp, -0.08, 0.55, 0.0, 0.2, 0.34, 0.3), wh, { kind: 8 }); first = false; }
      last = [x1, y1, z1, dx, dz];
    });
    if (last) { var We = ctx.waku(last[0], last[1], last[2], Math.atan2(-last[4], last[3])); put(We, T.cyl8, wm(We, 0, 0, 0, 0.11, 0.85, 0.11), '#dcdbd5', { kind: 8 }); put(We, T.ball0, wm(We, 0.08, 0.55, 0, 0.2, 0.34, 0.3), wh, { kind: 8 }); }
  }
  BU.touroku('ガードパイプ', {
    setsumei: '歩道の車道がわの柵(ガードパイプ・横断防止柵)。"線"・"道"・"足し"・"車道の点"・"種類"・"古び"',
    B: function (ctx, row) { gpipe(ctx, row, 'B'); }, A: function (ctx, row) { gpipe(ctx, row, 'A'); }, C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; AT.sen(row['線'], 0.08, function (x, z) { return gpY(row, x, z) - 0.1; }, function (x, z) { return gpY(row, x, z) + (row['高さ'] || 0.85); }); }
  });
  function gpY(row, x, z) { return senY(row, x, z) + (row['足し'] || 0); }
  function gpipe(ctx, row, lv) {
    if (kesu(row)) return;
    var A = lv === 'A', R = rnd(row), P = row['線'], yoko = row['種類'] === '横断防止柵', h = row['高さ'] || (yoko ? 0.8 : 0.85), fu = row['古び'] != null ? row['古び'] : 0.4;
    var cl = row['色'] || (yoko ? '#dfe0da' : '#dedcd5'), cp = '#cfcdc6', cj = '#bdbab2', k = 0, side = 1;
    if (row['車道の点'] && P.length > 1) { var q = row['車道の点'], dx0 = P[1][0] - P[0][0], dz0 = P[1][1] - P[0][1]; side = ((q[0] - P[0][0]) * (-dz0) + (q[1] - P[0][1]) * dx0) >= 0 ? 1 : -1; }
    var rail = function (Wp, d, L, tilt, hh, c) { put(Wp, T.cyl8, wm(Wp, 0, hh, 0, d, L, d, 0, 0, tilt - Math.PI / 2), c, { kind: 8 }); };
    var hm = h * 0.76, hl = h * 0.42, ro = side * 0.045;
    var post = function (Wp, nk) {
      put(Wp, T.cyl8, wm(Wp, 0, 0, 0, yoko ? 0.05 : 0.0605, h + 0.03, yoko ? 0.05 : 0.0605), cp, { kind: 8 });
      put(Wp, T.cyl8, wm(Wp, 0, h + 0.03, 0, yoko ? 0.058 : 0.07, 0.03, yoko ? 0.058 : 0.07), '#bfbdb5', { kind: 8 });
      put(Wp, T.ball0, wm(Wp, 0, h + 0.05, 0, yoko ? 0.058 : 0.07, 0.04, yoko ? 0.058 : 0.07), '#c8c6be', { kind: 8 });
      if (!yoko) {
        [h - 0.03, hm, hl].forEach(function (hh, i) { put(Wp, BOX5, wm(Wp, 0, hh - 0.03, ro * 0.45, 0.034, 0.06, 0.05), cj, { kind: 8 }); });
        if (nk % 2 === 0) { put(Wp, BOX5, wm(Wp, 0, hm - 0.07, side * 0.046, 0.15, 0.075, 0.012), nk % 4 === 0 ? '#e9e7dd' : '#e8962f', { kind: 8 }); put(Wp, BOX5, wm(Wp, 0, hm - 0.07, side * 0.039, 0.17, 0.09, 0.008), '#7a776f', { kind: 8 }); }
      }
      if (A) {
        if (fu > 0.15) put(Wp, T.cyl8, wm(Wp, 0, 0, 0, yoko ? 0.065 : 0.078, 0.09 + R() * 0.07 * fu, yoko ? 0.065 : 0.078), '#8d8679', { kind: 8 });
        put(Wp, T.cyl8, wm(Wp, 0, 0, 0, 0.13, 0.014, 0.13), '#a9a8a2', { kind: 8 });
        if (R() < fu * 0.45) put(Wp, BOX5, wm(Wp, 0, 0.12 + R() * 0.25, side * 0.03, 0.05 + R() * 0.03, 0.09 + R() * 0.1, 0.012), '#a8714a', { kind: 8 });
      }
    };
    eachSen(row, 2, function (x0, z0, x1, z1, dx, dz) {
      var y0 = gpY(row, x0, z0), y1 = gpY(row, x1, z1), L = Math.hypot(x1 - x0, z1 - z0), Lr = Math.hypot(L, y1 - y0), tilt = Math.atan2(y1 - y0, L), tn = Math.tan(tilt);
      var Wp = ctx.waku(x0, y0, z0, Math.atan2(-dz, dx));
      post(Wp, k);
      if (yoko) {
        rail(Wp, 0.042, Lr, tilt, h, cl);
        rail(Wp, 0.03, Lr, tilt, 0.13, cl);
        if (A) { var nb = Math.max(2, Math.round(L / 0.14)), hb = h - 0.15; for (var b = 1; b < nb; b++) { var u = L * b / nb; put(Wp, BOX5, wm(Wp, u, 0.13 + u * tn + hb / 2, 0, 0.016, hb, 0.016), cl, { kind: 8 }); } }
        else { [0.36, 0.58].forEach(function (hh) { put(Wp, BOX5, wm(Wp, L / 2, hh + L / 2 * tn, 0, Lr, 0.02, 0.02, 0, 0, tilt), cl, { kind: 8 }); }); }
      } else {
        put(Wp, T.cyl8, wm(Wp, 0, h - 0.03, ro, 0.0605, Lr, 0.0605, 0, 0, tilt - Math.PI / 2), cl, { kind: 8 });
        put(Wp, T.cyl8, wm(Wp, 0, hm, ro, 0.0427, Lr, 0.0427, 0, 0, tilt - Math.PI / 2), cl, { kind: 8 });
        put(Wp, T.cyl8, wm(Wp, 0, hl, ro, 0.0427, Lr, 0.0427, 0, 0, tilt - Math.PI / 2), cl, { kind: 8 });
        if (k % 2 === 0) [[h - 0.03, 0.0605], [hm, 0.0427], [hl, 0.0427]].forEach(function (e) { put(Wp, T.cyl8, wm(Wp, 0.92, e[0] + 0.92 * tn, ro, e[1] + 0.008, 0.12, e[1] + 0.008, 0, 0, tilt - Math.PI / 2), '#c2c0b8', { kind: 8 }); });
      }
      k++;
      if (Math.hypot(x1 - P[P.length - 1][0], z1 - P[P.length - 1][1]) < 0.05) post(ctx.waku(x1, y1, z1, Math.atan2(-dz, dx)), k);
    });
  }
  BU.touroku('発泡の箱', {
    setsumei: '発泡スチロールの魚箱の積み重ね。"段"・"ブイ"・"向き"',
    B: function (ctx, row) { hakobako(ctx, row, 'B'); }, A: function (ctx, row) { hakobako(ctx, row, 'A'); }, C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; var y = row['地面'] != null ? row['地面'] : HZ.chikei.H(row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), 0.7, 0.5, y, y + 0.32 * (row['段'] || 2)); }
  });
  function hakobako(ctx, row, lv) {
    if (kesu(row)) return;
    var A = lv === 'A', R = rnd(row), n = row['段'] || 2, y = row['地面'] != null ? row['地面'] : HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
    var cols = ['#eeeadb', '#e6e1cf', '#f1eee2', '#dfd9c4'];
    for (var i = 0; i < n; i++) {
      var dx = (R() - 0.5) * 0.08, dz = (R() - 0.5) * 0.06, rr = (R() - 0.5) * 0.08, c = cols[Math.floor(R() * cols.length)];
      put(W, BOX5, wm(W, dx, i * 0.3, dz, 0.6, 0.27, 0.4, rr), c, { kind: 8 });
      put(W, BOX5, wm(W, dx, i * 0.3 + 0.27, dz, 0.62, 0.035, 0.42, rr), '#f3f0e6', { kind: 8 });
      if (A) {
        put(W, BOX5, wm(W, dx + 0.18, i * 0.3 + 0.12, dz + 0.205, 0.14, 0.09, 0.006, rr), R() < 0.5 ? '#2f6b9a' : '#c8352a', { kind: 8 });
        put(W, BOX5, wm(W, dx - 0.12, i * 0.3 + 0.0, dz + 0.205, 0.05, 0.27, 0.007, rr), '#3c6fa0', { kind: 8 });
        if (R() < 0.5) put(W, BOX5, wm(W, dx + (R() - 0.5) * 0.4, i * 0.3 + 0.255, dz + 0.2, 0.1, 0.05, 0.008, rr), '#bdb59a', { kind: 8 });
      }
    }
    if (row['ブイ']) {
      [[0.55, 0.12, 0.35, '#e8742a'], [0.75, 0.1, 0.1, '#f2f0e8'], [0.62, 0.11, -0.2, '#e8742a']].forEach(function (b) { put(W, A ? T.ball : T.ball0, wm(W, b[0], b[1], b[2], 0.26, 0.26, 0.26), b[3], { kind: 8 }); });
    }
  }
  var HYOUSHIKI = { '通学路': { ji: 'moji:hyoushiki_tsuugakuro', kata: '四角', w: 0.6, h: 0.6 }, '行き止まり': { ji: 'moji:hyoushiki_ikidomari', kata: '長四角', w: 0.9, h: 0.3 } };
  BU.touroku('標識', {
    setsumei: '道路標識(柱と板)。"種類": 通学路|行き止まり、または "字" と "形"(四角・丸・長四角)。"向き" = 板の前',
    B: function (ctx, row) { hyoushiki(ctx, row, 'B'); }, C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; var y = HZ.chikei.H(row.x, row.z); AT.hashira(row.x, row.z, 0.05, y, y + 2.6); }
  });
  function hyoushiki(ctx, row, lv) {
    if (kesu(row)) return;
    var D = HYOUSHIKI[row['種類']] || { ji: row['字'], kata: row['形'] || '四角', w: row['はば'] || 0.6, h: row['高さ'] || 0.6 };
    var y = HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
    put(W, T.cyl8, wm(W, 0, 0, 0, 0.076, 2.7, 0.076), '#a9adb0', { kind: 8 });
    if (D.kata === '丸') put(W, T.cyl16, wm(W, 0, 2.2, 0.05, D.w, 0.03, D.w, 0, Math.PI / 2), row['色'] || '#c8352a', { kind: 8 });
    else put(W, BOX5, wm(W, 0, 2.6 - D.h, 0.05, D.w + 0.04, D.h + 0.04, 0.02), '#9a9ea2', { kind: 8 });
    if (D.ji) ctx.moji(D.ji, D.w, W.mat(0, 2.62 - D.h / 2 - 0.02, 0.065, 1, 1, 1), { kumi: 0.001 });
  }
  BU.touroku('防犯灯', {
    setsumei: '防犯灯(柱つき)。"向き" = 腕が出る方(道のまん中)',
    B: function (ctx, row) {
      if (kesu(row)) return;
      var y = HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      put(W, T.cyl8, wm(W, 0, 0, 0, 0.1, 4.6, 0.1), '#9aa0a3', { kind: 8 });
      put(W, BOX5, wm(W, 0, 4.45, 0.35, 0.05, 0.05, 0.7), '#9aa0a3', { kind: 8 });
      put(W, BOX5, wm(W, 0, 4.32, 0.72, 0.22, 0.09, 0.42), '#e2e6e8', { kind: 8 });
      put(W, T.plane, wm(W, 0, 4.315, 0.72, 0.18, 0.36, 1, 0, Math.PI / 2), '#f3f5ff', { kind: 9, kumi: 3, tane: 0 });
      ctx.glow(W.pt(0, 4.2, 0.72), 1.0, '#f4f6ff', 3);
      if (ctx.tamari) ctx.tamari(W.pt(0, 0.02, 0.72), 2.8, '#ffe2b0', 3);
    },
    C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; var y = HZ.chikei.H(row.x, row.z); AT.hashira(row.x, row.z, 0.06, y, y + 4.6); }
  });
  BU.touroku('自販機', {
    setsumei: '自販機の並び。"台数"(2〜3)・"向き" = 前',
    B: function (ctx, row) { if (kesu(row)) return; var y = BU.jimen(row, row.x, row.z); jihanki(ctx, ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), row['台数'] || 2, rnd(row), 'B'); },
    A: function (ctx, row) { if (kesu(row)) return; var y = BU.jimen(row, row.x, row.z); jihanki(ctx, ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), row['台数'] || 2, rnd(row), 'A'); },
    atari: function (row, AT) { if (kesu(row)) return; var y = BU.jimen(row, row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), (row['台数'] || 2) * 1.03 + 0.6, 0.75, y, y + 1.8); }
  });
  BU.touroku('ゴミ置き場', {
    setsumei: 'ゴミ置き場。"種類": ネット|かご。"向き" = 札の方(道のふち)',
    B: function (ctx, row) { gomi(ctx, row, 'B'); }, A: function (ctx, row) { gomi(ctx, row, 'A'); }, C: nothing
  });
  function gomi(ctx, row, lv) {
    if (kesu(row)) return;
    var y = row['道'] ? roadY(row['道'], row.x, row.z) : HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
    put(W, BOX5, wm(W, 0, 0, 0, 1.8, 0.07, 0.95), '#bdb8ae', { kind: 2 });
    if (row['種類'] === 'かご') {
      [[0, 0.5, 0.4, 1.6, 0.9, 1], [0, 0.5, -0.4, 1.6, 0.9, 1]].forEach(function (q) { W.K.add(T.plane, wm(W, q[0], q[1] + 0.07, q[2], q[3], q[4], 1), col('#4f7a5a'), { mat: 'ami', kind: 8 }); });
      [-0.8, 0.8].forEach(function (x) { W.K.add(T.plane, wm(W, x, 0.57, 0, 0.8, 0.9, 1, Math.PI / 2), col('#4f7a5a'), { mat: 'ami', kind: 8 }); });
      put(W, BOX5, wm(W, 0, 1.02, 0, 1.64, 0.04, 0.84), '#4f7a5a', { kind: 8 });
      W.K.add(T.plane, wm(W, 0, 1.065, 0, 1.6, 0.8, 1, 0, -Math.PI / 2), col('#4f7a5a'), { mat: 'ami', kind: 8 });
    } else {
      put(W, BOX5, wm(W, -0.1, 0.07, -0.05, 1.2, 0.12, 0.55), '#3f8a5c', { kind: 8 });
      if (lv === 'A') { put(W, BOX5, wm(W, -0.1, 0.19, -0.05, 1.0, 0.06, 0.4), '#367a50', { kind: 8 }); put(W, T.cyl8, wm(W, 0.62, 0.07, 0.1, 0.18, 0.1, 0.18), '#8a8a86', { kind: 8 }); }
    }
    put(W, BOX5, wm(W, 0.7, 0, 0.42, 0.05, 0.95, 0.05), '#8f9396', { kind: 8 });
    put(W, BOX5, wm(W, 0.7, 0.95, 0.42, 0.62, 0.42, 0.02), '#2f6b46', { kind: 8 });
    ctx.moji('moji:gomi_fuda', 0.58, W.mat(0.7, 0.97, 0.405, 1, 1, 1, Math.PI), { kumi: 0.001 });
  }
  BU.touroku('消火栓', {
    setsumei: '消火栓の標識',
    B: function (ctx, row) {
      if (kesu(row)) return;
      var y = HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      put(W, T.cyl8, wm(W, 0, 0, 0, 0.076, 2.75, 0.076), '#a9adb0', { kind: 8 });
      put(W, T.cyl16, wm(W, 0, 2.38, 0.06, 0.6, 0.03, 0.6, 0, Math.PI / 2), '#c8352a', { kind: 8 });
      put(W, T.cyl16, wm(W, 0, 2.38, 0.075, 0.42, 0.01, 0.42, 0, Math.PI / 2), '#f2f0ea', { kind: 8 });
      put(W, T.cyl16, wm(W, 0, 2.38, 0.085, 0.3, 0.01, 0.3, 0, Math.PI / 2), '#c8352a', { kind: 8 });
      ctx.moji('moji:shoukasen', 0.42, W.mat(0, 1.9, 0.06, 1, 1, 1), { kumi: 0.001 });
    },
    C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; var y = HZ.chikei.H(row.x, row.z); AT.hashira(row.x, row.z, 0.05, y, y + 2.7); }
  });
  BU.touroku('町内会の掲示板', {
    setsumei: '町内会の掲示板(2026-12-07 段階3: 神社の係の「掲示板」と重ならないよう名前を変えた)',
    B: function (ctx, row) { keijiban(ctx, row, 'B'); }, A: function (ctx, row) { keijiban(ctx, row, 'A'); }, C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; var y = HZ.chikei.H(row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.3, 0.2, y, y + 2.0); }
  });
  function keijiban(ctx, row, lv) {
    if (kesu(row)) return;
    var y = HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), R = rnd(row);
    [-0.55, 0.55].forEach(function (x) { put(W, BOX5, wm(W, x, 0, 0, 0.08, 1.75, 0.08), '#6a5038', { kind: 8 }); });
    put(W, BOX5, wm(W, 0, 0.85, 0, 1.24, 0.82, 0.06), '#6a5038', { kind: 8 });
    W.men('f', 0.031, 0, 0.89, 1.12, 0.66, '#cba97a', { kind: 8 });
    put(W, BOX5, wm(W, 0, 1.75, -0.04, 1.4, 0.05, 0.3), '#5a5f62', { kind: 5 });
    ctx.moji('moji:keijiban', 1.0, W.mat(0, 1.62, 0.035, 1, 1, 1), { kumi: 0.001 });
    if (lv === 'A') for (var i = 0; i < 4; i++) W.men('f', 0.036, -0.4 + i * 0.27 + (R() - 0.5) * 0.05, 0.95 + R() * 0.15, 0.2, 0.28, ['#f4f2ea', '#f1e7c8', '#e9eef2', '#f2dede'][i], { kind: 8 });
  }
  BU.touroku('ポスト', {
    setsumei: '赤い郵便ポスト',
    B: function (ctx, row) {
      if (kesu(row)) return;
      var y = HZ.chikei.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      put(W, BOX5, wm(W, 0, 0, 0, 0.22, 0.55, 0.22), '#3d3d3f', { kind: 8 });
      put(W, BOX5, wm(W, 0, 0.55, 0, 0.44, 0.72, 0.4), '#c8352a', { kind: 8, kage: true });
      put(W, BOX5, wm(W, 0, 1.27, 0, 0.5, 0.06, 0.46), '#b02e25', { kind: 8 });
      W.men('f', 0.202, -0.1, 1.08, 0.15, 0.03, '#2a1c1a', { kind: 8 }); W.men('f', 0.202, 0.1, 1.08, 0.15, 0.03, '#2a1c1a', { kind: 8 });
      W.men('f', 0.202, 0, 0.75, 0.24, 0.16, '#f2f0ea', { kind: 8 });
    },
    C: nothing,
    atari: function (row, AT) { if (kesu(row)) return; var y = HZ.chikei.H(row.x, row.z); AT.hashira(row.x, row.z, 0.25, y, y + 1.3); }
  });
  BU.touroku('通路', {
    setsumei: '敷地の通路(旗竿地)。"線"・"地面"・"はば"',
    B: function (ctx, row) {
      if (kesu(row)) return;
      var P = row['線'], y = BU.jimen(row, P[0][0], P[0][1]) + 0.03, w = row['はば'] || 1.4;
      nekase(ctx.K, [P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], w, '#bdb9b0', { kind: 2, moyou: 'コンクリート' });
    },
    A: function (ctx, row) {
      if (kesu(row)) return;
      var P = row['線'], y = BU.jimen(row, P[0][0], P[0][1]) + 0.03, w = row['はば'] || 1.4, R = rnd(row);
      nekase(ctx.K, [P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], w, '#bdb9b0', { kind: 2, moyou: 'コンクリート' });
      var L = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), dx = (P[1][0] - P[0][0]) / (L || 1), dz = (P[1][1] - P[0][1]) / (L || 1);
      var W = ctx.waku(P[0][0], y - 0.03, P[0][1], Math.atan2(-dz, dx));
      for (var s = 1.0; s < L - 0.8; s += 1.6 + R() * 2) hachi(W, s, (R() < 0.5 ? 1 : -1) * (w / 2 + 0.15), R, 0);
    },
    C: nothing
  });
  BU.touroku('車止め', {
    setsumei: '車止めのポール(道のはばに3本)。"向き" = 道の進む向き',
    B: function (ctx, row) {
      if (kesu(row)) return;
      var rot = BU.muki(row['向き']), w = row['はば'] || 4, y = roadY(row['道'], row.x, row.z), W = ctx.waku(row.x, y, row.z, rot);
      [-(w / 2 - 0.7), w / 2 - 0.7].forEach(function (x) {
        put(W, T.cyl8, wm(W, x, 0, 0, 0.11, 0.82, 0.11), '#efede6', { kind: 8 });
        put(W, T.cyl8, wm(W, x, 0.58, 0, 0.115, 0.08, 0.115), '#c8352a', { kind: 8 });
      });
    },
    C: nothing,
    atari: function (row, AT) {
      if (kesu(row)) return;
      var rot = BU.muki(row['向き']), c = Math.cos(rot), s = Math.sin(rot), w = row['はば'] || 4, y = roadY(row['道'], row.x, row.z);
      [-(w / 2 - 0.7), w / 2 - 0.7].forEach(function (lx) { AT.hashira(row.x + lx * c, row.z - lx * s, 0.06, y, y + 0.8); });
    }
  });
  var SENRO_KUKAN = null;
  function senroKukanAru() { if (SENRO_KUKAN == null) SENRO_KUKAN = ((HZ.S.okimono && HZ.S.okimono['置き物']) || []).some(function (r) { return r['部品'] === '線路の区間'; }); return SENRO_KUKAN; }
  function senroKukan(ctx, row, lv) {
    var rail = row['レール'] || 3.5, z0 = row.z[0], z1 = row.z[1], seg = 16;
    row.x.forEach(function (rx) {
      var Wb = ctx.waku(rx, 0, 0, 0);
      for (var z = z0; z < z1 - 0.01; z += seg) {
        var zc = z + seg / 2, g = HZ.chikei.H(rx, zc);
        if (g > rail + 6) continue;
        var top = rail - 0.2, bot = Math.max(Math.min(g, rail - 0.5) - 0.05, rail - 1.4);
        put(Wb, BOX5, wm(Wb, 0, bot, zc, 3.2, top - bot, seg + 0.02), '#a39a8c', { kind: 2 });
        if (lv === 'C') continue;
        put(Wb, BOX5, wm(Wb, 0, top, zc, seg + 0.02, 0.05, 2.1, Math.PI / 2), '#9a9288', { kind: 2, moyou: '板張り', uvLocal: [seg / 3, 2.1] });
        [-0.534, 0.534].forEach(function (o) { put(Wb, BOX5, wm(Wb, o, rail - 0.15, zc, 0.07, 0.15, seg + 0.02), '#6e6258', { kind: 8 }); });
      }
    });
  }
  BU.touroku('線路の区間', {
    setsumei: '線路の 64m の区間(okimono.json)。"x": [レールの x]・"z": [はじめ, おわり]・"レール": 上面の高さ',
    B: function (ctx, row) { senroKukan(ctx, row, 'B'); }, C: function (ctx, row) { senroKukan(ctx, row, 'C'); }
  });
  BU.touroku('線路', {
    B: function (ctx, row) {
      if (senroKukanAru()) return;
      var rail = row['レール'] || 3.5;
      row.x.forEach(function (rx) {
        var Wb = ctx.waku(rx, 0, 0, 0);
        for (var z = -700; z < 640; z += 20) {
          var g = HZ.chikei.H(rx, z + 10), y = Math.max(rail - 0.5, g + 0.1);
          if (g > rail + 6) continue;
          Wb.box(0, y - 0.2, z + 10, 3.2, 0.3, 20.02, '#a39a8c', { kind: 2 });
          [-0.72, 0.72].forEach(function (o) { Wb.box(o, y + 0.1, z + 10, 0.08, 0.15, 20.02, '#6e5a48', { kind: 8 }); });
          if (z > -360 && z < 300) for (var t = 0; t < 20; t += 0.6) Wb.box(0, y + 0.08, z + t, 2.0, 0.06, 0.22, '#9a968e', { kind: 8 });
        }
      });
    }
  });
  function komonoKind(name, sx, sy, sz, iro) {
    BU.touroku(name, {
      komono: { katachi: function () { var g = T.box.clone(); g.scale(sx, sy, sz); HZ.hikari.attr(g, 8); var n = g.attributes.position.count, c = new Float32Array(n * 3); for (var q = 0; q < c.length; q++) c[q] = 1; g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }, iro: iro || '#e6e3dc' },
      setsumei: '小物(まとめ描き)。あたりは nashi'
    });
  }
  ['植木鉢', 'プランター', '室外機', '自転車', 'ビールケース', 'ボンベ', '看板', '段ボール', 'バケツ', 'のぼり', 'ごみ箱', 'ベンチ', '自販機', '傘立て', '台車',
    '鉢植え', '箱の山', '商品の台', 'ざる', 'ポスト', '消火器', '標識', '黒板', 'いす', '手押し車'].forEach(function (n, i) {
    var s = [0.3 + (i % 5) * 0.15, 0.4 + (i % 4) * 0.3, 0.3 + (i % 3) * 0.2];
    if (BU.defs[n] && !BU.defs[n].komono) n = '小物の' + n;
    komonoKind(n, s[0], s[1], s[2]);
  });
})();
