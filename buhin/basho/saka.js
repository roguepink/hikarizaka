(function () {
  'use strict';
  var HZ = window.HZ, BU = HZ.buhin, T = HZ.hina, V3 = THREE.Vector3;
  var SK = HZ.sakaKakari = HZ.sakaKakari || {};
  function saiK() { var h = window.HZ && window.HZ.hinshitsu; return (h && h.dan && h.dan['細部']) | 0; }
  var CELL = SK.CELL = {
    wakka: 0, futa: 1, mikage: 2, ishizumi: 3, tomare: 4, kyuukoubai: 5, oogata: 6, romen_tomare: 7,
    tsuugakuro: 8, schoolzone: 9, keijiban: 10, jihanki: 11, kagami: 12, sakamei: 13, konkuri: 14, kekomi: 15
  };
  var FONT = '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif';
  var MIN = '"Hiragino Mincho ProN", "Yu Mincho", serif';
  function drawAtlas() {
    var S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S * 4;
    var g = cv.getContext('2d'), R = HZ.rand(321);
    function tile(i, f) { g.save(); g.translate((i % 4) * S, Math.floor(i / 4) * S); g.beginPath(); g.rect(0, 0, S, S); g.clip(); f(); g.restore(); }
    function base(c) { g.fillStyle = c; g.fillRect(0, 0, S, S); }
    function speck(n, a, sz) { for (var k = 0; k < n; k++) { g.fillStyle = 'rgba(' + (R() < 0.5 ? '40,38,36' : '255,255,250') + ',' + (a * R()) + ')'; var s = (sz || 2) * (0.5 + R()); g.fillRect(R() * S, R() * S, s, s); } }
    function txt(t, x, y, px, col, font, wt) { g.fillStyle = col; g.font = (wt || '800') + ' ' + px + 'px ' + (font || FONT); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); }
    tile(CELL.wakka, function () {
      base('#f6f5f2'); speck(900, 0.06, 2);
      for (var bl = 0; bl < 5; bl++) { g.fillStyle = 'rgba(' + (R() < 0.5 ? '70,68,64' : '255,255,255') + ',0.05)'; g.beginPath(); g.ellipse ? g.ellipse(R() * S, R() * S, S * (0.15 + R() * 0.2), S * (0.1 + R() * 0.15), R() * 3, 0, 6.3) : g.rect(R() * S, R() * S, S * 0.3, S * 0.2); g.fill(); }
      for (var r = 0; r < 5; r++) for (var c = 0; c < 6; c++) {
        if (R() < 0.18) continue;
        var cx = (c + (r % 2 ? 0.5 : 0) + (R() - 0.5) * 0.45) * S / 5, cy = (r + 0.5 + (R() - 0.5) * 0.45) * S / 5, rr = S * (0.032 + R() * 0.008);
        g.strokeStyle = 'rgba(80,78,74,' + (0.09 + 0.08 * R()) + ')'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2); g.stroke();
      }
      g.fillStyle = 'rgba(60,58,54,0.10)'; g.fillRect(0, 0, S, 3);
    });
    tile(CELL.futa, function () {
      base('#f1efea'); speck(500, 0.08, 2);
      g.fillStyle = 'rgba(40,38,36,0.75)'; g.fillRect(0, 0, 7, S); g.fillRect(S - 4, 0, 4, S);
      g.fillStyle = 'rgba(40,38,36,0.6)'; g.fillRect(S * 0.18, S * 0.42, S * 0.12, S * 0.16); g.fillRect(S * 0.7, S * 0.42, S * 0.12, S * 0.16);
      g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(8, 0, 4, S);
      g.fillStyle = 'rgba(90,96,70,0.18)'; g.fillRect(0, S * 0.85, S, S * 0.15);
    });
    tile(CELL.mikage, function () {
      base('#eceae6');
      for (var k = 0; k < 2600; k++) { var v = R(); g.fillStyle = v < 0.45 ? 'rgba(60,60,64,' + (0.35 * R()) + ')' : v < 0.8 ? 'rgba(255,255,255,' + (0.5 * R()) + ')' : 'rgba(150,140,135,' + (0.4 * R()) + ')'; var s = 1 + R() * 3; g.fillRect(R() * S, R() * S, s, s); }
      var gr = g.createRadialGradient(S / 2, S / 2, S * 0.1, S / 2, S / 2, S * 0.7); gr.addColorStop(0, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0.05)'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
      g.fillStyle = 'rgba(50,48,46,0.45)'; g.fillRect(0, 0, S, 3); g.fillRect(0, 0, 3, S);
    });
    tile(CELL.ishizumi, function () {
      base('#8f897e');
      var rows = 4, y = 0;
      for (var r = 0; r < rows; r++) {
        var h = S / rows, x = -R() * 30;
        while (x < S) {
          var w = 38 + R() * 46, v = 200 + R() * 40 | 0;
          g.fillStyle = 'rgb(' + v + ',' + (v - 4) + ',' + (v - 12) + ')';
          g.beginPath();
          if (g.ellipse) g.ellipse(x + w / 2, y + h / 2, w / 2 - 2.5, h / 2 - 2.5, (R() - 0.5) * 0.3, 0, Math.PI * 2); else g.rect(x + 2, y + 2, w - 4, h - 4);
          g.fill();
          g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(x + w * 0.25, y + h * 0.2, w * 0.4, 3);
          if (R() < 0.25) { g.fillStyle = 'rgba(80,110,60,0.35)'; g.fillRect(x + 3, y + h * 0.7, w * 0.6, h * 0.25); }
          x += w;
        }
        y += h;
      }
    });
    tile(CELL.tomare, function () {
      base('#f2f0ea');
      g.fillStyle = '#c8322a'; g.beginPath(); g.moveTo(10, 12); g.lineTo(S - 10, 12); g.lineTo(S / 2, S - 12); g.closePath(); g.fill();
      g.strokeStyle = '#f2f0ea'; g.lineWidth = 9; g.beginPath(); g.moveTo(26, 22); g.lineTo(S - 26, 22); g.lineTo(S / 2, S - 30); g.closePath(); g.stroke();
      txt('止まれ', S / 2, S * 0.33, 50, '#f4f2ec');
    });
    tile(CELL.kyuukoubai, function () {
      base('#f2f0ea');
      g.fillStyle = '#f2c230'; g.beginPath(); g.moveTo(S / 2, 4); g.lineTo(S - 4, S / 2); g.lineTo(S / 2, S - 4); g.lineTo(4, S / 2); g.closePath(); g.fill();
      g.strokeStyle = '#1e1e20'; g.lineWidth = 8; g.beginPath(); g.moveTo(S / 2, 18); g.lineTo(S - 18, S / 2); g.lineTo(S / 2, S - 18); g.lineTo(18, S / 2); g.closePath(); g.stroke();
      g.fillStyle = '#1e1e20'; g.beginPath(); g.moveTo(S * 0.3, S * 0.64); g.lineTo(S * 0.7, S * 0.64); g.lineTo(S * 0.7, S * 0.42); g.closePath(); g.fill();
      txt('18%', S * 0.47, S * 0.35, 40, '#1e1e20');
    });
    tile(CELL.oogata, function () {
      base('#f2f0ea');
      g.fillStyle = '#c8322a'; g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 4, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f4f2ec'; g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 30, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1e1e20'; g.fillRect(S * 0.24, S * 0.42, S * 0.36, S * 0.2); g.fillRect(S * 0.6, S * 0.48, S * 0.15, S * 0.14);
      g.beginPath(); g.arc(S * 0.33, S * 0.65, 11, 0, 7); g.arc(S * 0.66, S * 0.65, 11, 0, 7); g.fill();
      g.strokeStyle = '#c8322a'; g.lineWidth = 16; g.beginPath(); g.moveTo(S * 0.27, S * 0.27); g.lineTo(S * 0.73, S * 0.73); g.stroke();
    });
    tile(CELL.romen_tomare, function () {
      g.clearRect(0, 0, S, S);
      txt('止まれ', S / 2, S / 2, 86, '#ecebe6', FONT, '900');
    });
    tile(CELL.tsuugakuro, function () {
      base('#4f9a62'); speck(400, 0.08, 2);
      ['通', '学', '路'].forEach(function (c, i) { txt(c, S / 2, S * (0.18 + i * 0.32), 74, '#eef0ea', FONT, '900'); });
    });
    tile(CELL.schoolzone, function () {
      g.clearRect(0, 0, S, S);
      txt('スクール', S / 2, S * 0.3, 58, '#ecebe6', FONT, '900'); txt('ゾーン', S / 2, S * 0.72, 66, '#ecebe6', FONT, '900');
    });
    tile(CELL.keijiban, function () {
      base('#5b7a5e'); g.fillStyle = '#d9cfb4'; g.fillRect(14, 14, S - 28, S - 28);
      var papers = [[22, 22, 100, 120, '#fbf8ee', 'ごみの日'], [130, 24, 104, 80, '#fff2c8', '夏まつり'], [128, 112, 108, 70, '#e8f1f8', '防災訓練'], [24, 150, 96, 84, '#fbe9e4', 'お知らせ'], [130, 190, 100, 44, '#f6f3ea', '回覧']];
      papers.forEach(function (p) {
        g.fillStyle = p[4]; g.fillRect(p[0], p[1], p[2], p[3]);
        txt(p[5], p[0] + p[2] / 2, p[1] + 16, p[6] ? 14 : 17, '#3a3836', FONT, '700'); if (p[6]) txt(p[6], p[0] + p[2] / 2, p[1] + 33, 14, '#a8322a', FONT, '800');
        g.fillStyle = 'rgba(60,58,56,0.45)'; for (var l = p[6] ? 46 : 34; l < p[3] - 6; l += 10) g.fillRect(p[0] + 8, p[1] + l, p[2] - 16 - (l * 7 % 23), 3);
        g.fillStyle = '#c8322a'; g.beginPath(); g.arc(p[0] + p[2] / 2, p[1] + 4, 3, 0, 7); g.fill();
      });
    });
    tile(CELL.jihanki, function () {
      base('#eef0f2');
      g.fillStyle = '#dfe6ec'; g.fillRect(10, 10, S - 20, S * 0.52);
      var cols = ['#c8322a', '#2f6fa8', '#f2c230', '#3f8f5a', '#e8742a', '#8a5a9a', '#f4f2ec', '#5a3a2a'];
      for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++) {
        var x = 20 + c * 37, y = 18 + r * 44; g.fillStyle = cols[(r * 3 + c * 5) % cols.length]; g.fillRect(x, y, 22, 32);
        g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(x + 3, y + 3, 5, 26);
        g.fillStyle = '#2f3438'; g.fillRect(x, y + 35, 22, 4);
      }
      g.fillStyle = '#cfd5da'; g.fillRect(10, S * 0.58, S - 20, S * 0.2);
      g.fillStyle = '#2f3438'; g.fillRect(S * 0.7, S * 0.62, 30, 40); g.fillRect(30, S * 0.84, S - 60, 26);
    });
    tile(CELL.kagami, function () {
      var gr = g.createRadialGradient(S * 0.45, S * 0.4, 10, S / 2, S / 2, S * 0.7); gr.addColorStop(0, '#e9f1f6'); gr.addColorStop(0.55, '#a9c3d6'); gr.addColorStop(1, '#6f8798'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
      g.fillStyle = 'rgba(120,118,112,0.55)'; g.beginPath(); g.moveTo(S * 0.42, S * 0.5); g.lineTo(S * 0.58, S * 0.5); g.lineTo(S * 0.9, S); g.lineTo(S * 0.1, S); g.closePath(); g.fill();
      g.fillStyle = 'rgba(240,238,230,0.55)'; g.fillRect(S * 0.15, S * 0.62, S * 0.2, S * 0.2); g.fillRect(S * 0.66, S * 0.6, S * 0.22, S * 0.24);
    });
    tile(CELL.sakamei, function () {
      base('#d6d3cc'); for (var k = 0; k < 1400; k++) { g.fillStyle = 'rgba(60,60,64,' + (0.25 * R()) + ')'; g.fillRect(R() * S, R() * S, 2, 2); }
      var name = '';
      try { name = HZ.sekkei.moji(HZ.S, 'moji:machi_mei') || ''; } catch (e) { name = ''; }
      if (!name) name = 'ひかり坂';
      var n = name.length, fs = Math.min(S * 0.6, (S * 0.9) / n);
      for (var i = 0; i < n; i++) txt(name[i], S / 2, S * 0.05 + fs * (i + 0.5) + (S * 0.9 - fs * n) / 2, fs * 0.92, '#2c2a28', MIN, '700');
    });
    tile(CELL.konkuri, function () {
      base('#f3f1ec'); speck(700, 0.07, 2);
      g.fillStyle = 'rgba(60,58,54,0.4)'; for (var k = 0; k < 3; k++) g.fillRect(0, S * (0.08 + k * 0.08), S, 4);
      g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(0, 0, S, 6);
      g.fillStyle = 'rgba(60,58,54,0.25)'; g.fillRect(0, S - 4, S, 4);
    });
    tile(CELL.kekomi, function () {
      base('#e2dfd8'); for (var k = 0; k < 1500; k++) { g.fillStyle = 'rgba(60,60,64,' + (0.3 * R()) + ')'; g.fillRect(R() * S, R() * S, 2, 2); }
      g.fillStyle = 'rgba(80,110,60,0.25)'; g.fillRect(0, S * 0.8, S, S * 0.2);
      g.fillStyle = 'rgba(30,30,30,0.35)'; g.fillRect(0, 0, S, 5);
    });
    var t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
    return t;
  }
  var ATLAS = null;
  if (!SK._makeMatsWrapped) {
    var mk0 = BU.makeMats;
    BU.makeMats = function () {
      var m = mk0.apply(this, arguments);
      try {
        if (!ATLAS) ATLAS = drawAtlas();
        m.saka = HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true, map: ATLAS }));
        m.saka.userData.saka = true;
        m.saka2 = HZ.hikari.patch(new THREE.MeshLambertMaterial({ vertexColors: true, map: ATLAS, alphaTest: 0.5 }));
      } catch (e) { console.error('坂の係の模様', e); }
      return m;
    };
    SK._makeMatsWrapped = true;
  }
  SK.rect = function (i, u0, v0, u1, v1) {
    var e = 3 / 1024, c = i % 4, r = Math.floor(i / 4);
    var x0 = c / 4 + e, y0 = 1 - (r + 1) / 4 + e, w = 0.25 - 2 * e, h = 0.25 - 2 * e;
    if (u0 != null) return [x0 + w * u0, y0 + h * v0, w * (u1 - u0), h * (v1 - v0)];
    return [x0, y0, w, h];
  };
  var _m = new THREE.Matrix4(), _a = new V3(), _b = new V3(), _n = new V3(), _up = new V3(0, 1, 0);
  SK.para = function (K, c, ex, ey, cell, cl, o) {
    o = o || {};
    _n.crossVectors(ex, ey); var l = _n.length(); if (l < 1e-6) return; _n.multiplyScalar(1 / l);
    if (o.muki) { var mv = o.muki === 'up' ? _up : o.muki; if (_n.dot(mv) < 0) { ex = ex.clone().negate(); _n.negate(); } }
    var m = new THREE.Matrix4().makeBasis(ex, ey, _n).setPosition(c);
    var oo = { kind: o.kind != null ? o.kind : 8, kumi: o.kumi || 0, tane: o.tane || 0 };
    if (cell == null) { oo.mat = o.mat || 'kabe'; if (o.moyou) oo.moyou = o.moyou; }
    else { oo.mat = o.suke ? 'saka2' : 'saka'; oo.uvRect = typeof cell === 'number' ? SK.rect(cell) : cell; }
    K.add(T.plane, m, typeof cl === 'string' ? HZ.col(cl) : cl, oo);
  };
  SK.quad = function (K, p0, p1, p2, p3, cell, cl, o) {
    var c = new V3().add(p0).add(p1).add(p2).add(p3).multiplyScalar(0.25);
    var ex = new V3().subVectors(p1, p0).add(new V3().subVectors(p2, p3)).multiplyScalar(0.5);
    var ey = new V3().subVectors(p3, p0).add(new V3().subVectors(p2, p1)).multiplyScalar(0.5);
    SK.para(K, c, ex, ey, cell, cl, o);
  };
  SK.box = function (K, x, y, z, yaw, L, H, D, cl, o) {
    var m = new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), yaw || 0), new V3(L, H, D));
    K.add(T.box, m, typeof cl === 'string' ? HZ.col(cl) : cl, o || { kind: 8 });
  };
  var _q = new THREE.Quaternion();
  SK.bou = function (K, a, b, t, cl, o, geo) {
    var d = new V3().subVectors(b, a), L = d.length(); if (L < 1e-4) return;
    _q.setFromUnitVectors(_up, d.multiplyScalar(1 / L));
    K.add(geo || T.cyl8, new THREE.Matrix4().compose(a, _q, new V3(t, L, t)), typeof cl === 'string' ? HZ.col(cl) : cl, o || { kind: 8 });
  };
  function mkGeo(pts, uvs, tris) {
    var p = [], u = [], n = [];
    tris.forEach(function (t) { t.forEach(function (i) { p.push(pts[i][0], pts[i][1], 0); u.push(uvs[i][0], uvs[i][1]); n.push(0, 0, 1); }); });
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
    return g;
  }
  SK.G = {
    sankaku: mkGeo([[-0.5, 0.5], [0.5, 0.5], [0, -0.5]], [[0.04, 0.95], [0.96, 0.95], [0.5, 0.05]], [[0, 2, 1]]),
    hishi: mkGeo([[0, 0.5], [0.5, 0], [0, -0.5], [-0.5, 0]], [[0.5, 1], [1, 0.5], [0.5, 0], [0, 0.5]], [[0, 3, 2], [0, 2, 1]]),
    en: (function () { var P = [[0, 0]], U = [[0.5, 0.5]], Tr = [], N = 20; for (var i = 0; i <= N; i++) { var a = i / N * Math.PI * 2; P.push([Math.cos(a) * 0.5, Math.sin(a) * 0.5]); U.push([0.5 + Math.cos(a) * 0.49, 0.5 + Math.sin(a) * 0.49]); if (i) Tr.push([0, i, i + 1]); } return mkGeo(P, U, Tr); })()
  };
  SK.ita = function (K, W, geo, lx, ly, lz, w, h, rotY, cell, o) {
    var m = W.mat(lx, ly, lz, w, h, 1, rotY || 0);
    var oo = { mat: 'saka', kind: (o && o.kind) || 8, uvRect: SK.rect(cell), kumi: (o && o.kumi) || 0, tane: 0 };
    K.add(geo, m, HZ.col((o && o.iro) || '#ffffff'), oo);
  };
  SK.H = function (x, z) { return HZ.chikei.H(x, z); };
  SK.michi = function (id) { var L = null; (HZ.chikei.roads || []).forEach(function (r) { if (r.row && r.row.id === id) L = r; }); return L; };
  SK.michiH = function (id, x, z) { var L = SK.michi(id); return L ? HZ.chikei.layerH(L, x, z) : SK.H(x, z); };
  SK.layerId = function (x, z) { var L = HZ.chikei.layerAt(x, z); return L ? (L.row && L.row.id) || L.type : null; };
  function rnd(row) { return BU.rnd ? BU.rnd(row) : HZ.rand(7); }
  SK.rnd = rnd;
  BU.touroku('坂道の面', {
    setsumei: '坂道の面(輪っかの溝・側溝のふた・縁石と歩道・通学路の緑の帯と字)。高さは道の面から',
    B: function (ctx, row) {
      var K = ctx.K, id = row['道'], xa = row.x[0], xb = row.x[1], zc = row.z, D = row['断面'];
      var dz = 0, parts = [];
      var tot = 0; D.forEach(function (d) { tot += d[1]; });
      var z0 = zc - tot / 2;
      D.forEach(function (d) { parts.push({ n: d[0], a: z0 + dz, b: z0 + dz + d[1] }); dz += d[1]; });
      var sgn = xb < xa ? -1 : 1, len = Math.abs(xb - xa);
      function onSaka(x, z) { return SK.layerId(x, z) === id; }
      function y(x, z) { return SK.michiH(id, x, z); }
      parts.forEach(function (P) {
        var w = P.b - P.a, zm = (P.a + P.b) / 2;
        if (P.n === '車道') {
          var nz = Math.max(1, Math.round(w));
          for (var s = 0; s < len; s += 1) {
            var x0 = xa + sgn * s, x1 = xa + sgn * Math.min(len, s + 1);
            for (var j = 0; j < nz; j++) {
              var za = P.a + w * j / nz, zb = P.a + w * (j + 1) / nz, xm = (x0 + x1) / 2, zmm = (za + zb) / 2;
              if (!onSaka(xm, zmm)) continue;
              var p0 = new V3(x0, y(x0, za) + 0.05, za), p1 = new V3(x0, y(x0, zb) + 0.05, zb), p2 = new V3(x1, y(x1, zb) + 0.05, zb), p3 = new V3(x1, y(x1, za) + 0.05, za);
              var wr = SK.rect(CELL.wakka);
              if (HZ.hash2(Math.round(xm * 7), Math.round(zmm * 7)) < 0.5) { wr[0] += wr[2]; wr[2] = -wr[2]; }
              if (HZ.hash2(Math.round(zmm * 5), Math.round(xm * 5)) < 0.5) { wr[1] += wr[3]; wr[3] = -wr[3]; }
              SK.quad(K, p0, p1, p2, p3, wr, '#a8a6a0', { kind: 2, muki: 'up' });
            }
          }
        } else if (P.n === '側溝') {
          for (var s2 = 0; s2 < len - 0.01; s2 += 0.5) {
            var xx0 = xa + sgn * s2, xx1 = xa + sgn * Math.min(len, s2 + 0.5), xm2 = (xx0 + xx1) / 2;
            if (!onSaka(xm2, zm)) continue;
            var R = HZ.hash2(Math.round(xm2 * 10), Math.round(zm * 10));
            var c = R < 0.06 ? '#a9a8a2' : R > 0.95 ? '#77746e' : '#8f8c86';
            var q0 = new V3(xx0, y(xx0, P.a) + 0.055, P.a), q1 = new V3(xx0, y(xx0, P.b) + 0.055, P.b), q2 = new V3(xx1, y(xx1, P.b) + 0.055, P.b), q3 = new V3(xx1, y(xx1, P.a) + 0.055, P.a);
            SK.quad(K, q0, q3, q2, q1, CELL.futa, c, { kind: 2, muki: 'up' });
          }
        } else if (P.n === '縁石' || P.n === '歩道') {
          var hh = 0.15, step = 2;
          for (var s3 = 0; s3 < len - 0.01; s3 += step) {
            var a0 = xa + sgn * s3, a1 = xa + sgn * Math.min(len, s3 + step);
            if (!onSaka((a0 + a1) / 2, zm)) continue;
            var t0 = new V3(a0, y(a0, P.a) + hh + 0.05, P.a), t1 = new V3(a0, y(a0, P.b) + hh + 0.05, P.b), t2 = new V3(a1, y(a1, P.b) + hh + 0.05, P.b), t3 = new V3(a1, y(a1, P.a) + hh + 0.05, P.a);
            var cl = P.n === '縁石' ? '#cfccc4' : '#b9b6ae', cell = P.n === '縁石' ? null : CELL.konkuri;
            SK.quad(K, t0, t1, t2, t3, cell, cl, { kind: 2, muki: 'up' });
            if (P.n === '縁石') {
              var b0 = new V3(a0, y(a0, P.a) + 0.04, P.a), b1 = new V3(a1, y(a1, P.a) + 0.04, P.a);
              var tt0 = new V3(a0, t0.y, P.a), tt1 = new V3(a1, t3.y, P.a);
              SK.quad(K, b0, b1, tt1, tt0, null, '#c4c1b9', { kind: 2, muki: new V3(0, 0, -1) });
            }
          }
        }
      });
      var car = null; parts.forEach(function (P) { if (P.n === '車道') car = P; });
      if (car && row['通学路']) row['通学路'].forEach(function (rg) {
        var lo = Math.min(rg[0], rg[1]), hi = Math.max(rg[0], rg[1]), za = car.a, zb = car.a + 0.75;
        for (var x = hi; x > lo + 0.01; x -= 2) {
          var x1 = Math.max(lo, x - 2), xm = (x + x1) / 2; if (!onSaka(xm, za + 0.4)) continue;
          SK.quad(K, new V3(x, y(x, za) + 0.065, za), new V3(x, y(x, zb) + 0.065, zb), new V3(x1, y(x1, zb) + 0.065, zb), new V3(x1, y(x1, za) + 0.065, za), null, '#4f9a62', { kind: 2, muki: 'up' });
        }
      });
      if (car) (row['通学路の字'] || []).forEach(function (x) {
        var za = car.a + 0.375, L = 2.4, yy = y(x, za) + 0.072, y2 = y(x - L, za) + 0.072;
        var c = new V3(x - L / 2, (yy + y2) / 2, za), ey = new V3(-L, y2 - yy, 0), ex = new V3(0, 0, -0.7);
        SK.para(K, c, ex, ey, CELL.tsuugakuro, '#ffffff', { kind: 2 });
      });
      (row['スクールゾーン'] || []).forEach(function (x) {
        if (!car) return;
        var zm = (car.a + car.b) / 2, L = 4.2, yy = y(x, zm) + 0.07, y2 = y(x - L, zm) + 0.07;
        SK.para(K, new V3(x - L / 2, (yy + y2) / 2, zm), new V3(0, 0, -3.2), new V3(-L, y2 - yy, 0), CELL.schoolzone, '#ffffff', { kind: 2, suke: true });
      });
    }
  });
  function senY(row, x, z) { return (row['道'] ? SK.michiH(row['道'], x, z) : SK.H(x, z)) + (row['足し'] || 0); }
  SK.senY = senY;
  function eachStep(P, step, f) {
    for (var i = 0; i < P.length - 1; i++) {
      var a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.01) continue;
      var n = Math.max(1, Math.ceil(L / step));
      for (var k = 0; k < n; k++) f(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, a[0] + (b[0] - a[0]) * (k + 1) / n, a[1] + (b[1] - a[1]) * (k + 1) / n, k === n - 1 && i === P.length - 2);
    }
  }
  SK.eachStep = eachStep;
  BU.touroku('坂の手すり', {
    setsumei: '鉄パイプの手すり(支柱 1.5m ごと・上と中の2本・根元のさび)。"道" の高さにそう',
    B: function (ctx, row) {
      var K = ctx.K, h = row['高さ'] || 0.85, cl = row['色'] || '#8d9aa2', sabi = '#8a5a3c';
      eachStep(row['線'], row['間'] || 1.5, function (x0, z0, x1, z1, last) {
        var y0 = senY(row, x0, z0), y1 = senY(row, x1, z1);
        SK.bou(K, new V3(x0, y0 - 0.05, z0), new V3(x0, y0 + h, z0), 0.045, cl);
        SK.bou(K, new V3(x0, y0 - 0.02, z0), new V3(x0, y0 + 0.07, z0), 0.06, sabi);
        SK.bou(K, new V3(x0, y0 + h, z0), new V3(x1, y1 + h, z1), 0.042, cl);
        SK.bou(K, new V3(x0, y0 + h * 0.5, z0), new V3(x1, y1 + h * 0.5, z1), 0.032, cl);
        if (last) { SK.bou(K, new V3(x1, y1 - 0.05, z1), new V3(x1, y1 + h, z1), 0.045, cl); SK.bou(K, new V3(x1, y1 - 0.02, z1), new V3(x1, y1 + 0.07, z1), 0.06, sabi); }
      });
    },
    atari: function (row, AT) { var h = row['高さ'] || 0.85; AT.sen(row['線'], 0.08, function (x, z) { return senY(row, x, z) - 0.3; }, function (x, z) { return senY(row, x, z) + h + 0.1; }); }
  });
  BU.touroku('坂のガードパイプ', {
    B: function (ctx, row) {
      var K = ctx.K, h = row['高さ'] || 0.9;
      eachStep(row['線'], 2, function (x0, z0, x1, z1, last) {
        var y0 = senY(row, x0, z0), y1 = senY(row, x1, z1);
        SK.bou(K, new V3(x0, y0 - 0.05, z0), new V3(x0, y0 + h, z0), 0.07, '#e9e8e2');
        [0.35, 0.62, 0.88].forEach(function (t) { SK.bou(K, new V3(x0, y0 + h * t, z0), new V3(x1, y1 + h * t, z1), 0.05, '#ecebe5'); });
        if (last) SK.bou(K, new V3(x1, y1 - 0.05, z1), new V3(x1, y1 + h, z1), 0.07, '#e9e8e2');
      });
    },
    atari: function (row, AT) { var h = row['高さ'] || 0.9; AT.sen(row['線'], 0.1, function (x, z) { return senY(row, x, z) - 0.3; }, function (x, z) { return senY(row, x, z) + h; }); }
  });
  BU.touroku('坂の転落どめ', {
    B: function (ctx, row) {
      var K = ctx.K, h = row['高さ'] || 1.0;
      eachStep(row['線'], 2, function (x0, z0, x1, z1, last) {
        var y0 = senY(row, x0, z0), y1 = senY(row, x1, z1), L = Math.hypot(x1 - x0, z1 - z0);
        SK.bou(K, new V3(x0, y0 - 0.05, z0), new V3(x0, y0 + h, z0), 0.05, '#5f7e6c');
        SK.bou(K, new V3(x0, y0 + h, z0), new V3(x1, y1 + h, z1), 0.04, '#5f7e6c');
        var m = new THREE.Matrix4().makeBasis(new V3(x1 - x0, y1 - y0, z1 - z0), new V3(0, h, 0), new V3(-(z1 - z0), 0, x1 - x0).normalize()).setPosition(new V3((x0 + x1) / 2, (y0 + y1) / 2 + h / 2, (z0 + z1) / 2));
        K.add(T.plane, m, HZ.col('#6f8e7c'), { mat: 'ami', kind: 8 });
        if (last) SK.bou(K, new V3(x1, y1 - 0.05, z1), new V3(x1, y1 + h, z1), 0.05, '#5f7e6c');
      });
    },
    atari: function (row, AT) { var h = row['高さ'] || 1.0; AT.sen(row['線'], 0.1, function (x, z) { return senY(row, x, z) - 0.3; }, function (x, z) { return senY(row, x, z) + h; }); }
  });
  BU.touroku('坂の標識', {
    B: function (ctx, row) {
      var K = ctx.K, y = row['地面'] != null ? row['地面'] : SK.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      var top = row['柱の高さ'] || 2.6;
      W.geo(T.cyl8, 0, -0.1, 0, 0.076, top + 0.1, 0.076, '#d9dcdc', { kind: 8 });
      var yy = top;
      (row['板'] || []).forEach(function (b) {
        var s = b[1] || 0.6, geo = b[0] === '止まれ' ? SK.G.sankaku : b[0] === '急な坂' ? SK.G.hishi : SK.G.en, cell = b[0] === '止まれ' ? CELL.tomare : b[0] === '急な坂' ? CELL.kyuukoubai : CELL.oogata;
        var cy = yy - s / 2;
        SK.ita(K, W, geo, 0, cy, 0.06, s, s, 0, cell, { kind: 8 });
        if (geo === SK.G.en) W.geo(T.cyl16, 0, cy, 0.035, s, s, 0.02, '#9aa0a3', { kind: 8, rx: Math.PI / 2 });
        else W.geo(T.box, 0, cy - s * 0.35, 0.035, s * 0.7, s * 0.7, 0.02, '#9aa0a3', { kind: 8 });
        yy -= s + 0.08;
      });
    },
    atari: function (row, AT) { var y = SK.H(row.x, row.z); AT.hashira(row.x, row.z, 0.06, y, y + 2.6); }
  });
  BU.touroku('坂の名前の石柱', {
    B: function (ctx, row) {
      var K = ctx.K, y = row['地面'] != null ? row['地面'] : SK.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), h = row['高さ'] || 1.2;
      W.box(0, 0, 0, 0.5, 0.12, 0.5, '#b9b5ad', { kind: 8 });
      W.box(0, 0.12, 0, 0.28, h, 0.28, '#d0cdc6', { kind: 8 });
      SK.ita(K, W, T.plane, 0, 0.12 + h * 0.52, 0.142, 0.24, h * 0.86, 0, CELL.sakamei, { kind: 10 });
      W.box(0, 0.12 + h, 0, 0.3, 0.05, 0.3, '#bdb9b1', { kind: 8 });
    },
    atari: function (row, AT) { var y = SK.H(row.x, row.z); AT.hashira(row.x, row.z, 0.2, y, y + 1.3); }
  });
  BU.touroku('坂の路面の字', {
    B: function (ctx, row) {
      var K = ctx.K, a = BU.muki(row['向き']), dx = Math.sin(a), dz = Math.cos(a);
      var y = (row['道'] ? SK.michiH(row['道'], row.x, row.z) : SK.H(row.x, row.z)) + 0.07;
      if (row['種類'] === '停止線') {
        var w = row['はば'] || 3.4;
        SK.para(K, new V3(row.x, y, row.z), new V3(-dz * w, 0, dx * w).multiplyScalar(-1), new V3(dx * 0.45, 0, dz * 0.45).multiplyScalar(-1), null, '#e9e8e2', { kind: 2 });
        return;
      }
      var L = row['長さ'] || 3.0, W2 = row['はば'] || 1.4;
      var ey = new V3(dx * L, 0, dz * L), ex = new V3(-dz * W2, 0, dx * W2);
      SK.para(K, new V3(row.x, y, row.z), ex, ey, CELL.romen_tomare, '#ffffff', { kind: 2, suke: true });
    }
  });
  BU.touroku('坂のカーブミラー', {
    B: function (ctx, row) {
      var K = ctx.K, y = row['地面'] != null ? row['地面'] : SK.H(row.x, row.z);
      var W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), hh = 2.9;
      W.geo(T.cyl8, 0, -0.1, 0, 0.0763, hh + 0.4, 0.0763, '#e8742a', { kind: 8 });
      W.box(0, 0.6, 0.045, 0.14, 0.42, 0.012, '#f2f0ea', { kind: 8 });
      var ms = row['鏡'] || [0];
      ms.forEach(function (deg, i) {
        var off = ms.length > 1 ? (i ? 0.36 : -0.36) : 0, rot = BU.muki(deg * 0.7);
        W.box(off * 0.6, hh, 0, Math.abs(off) * 1.2 + 0.05, 0.05, 0.05, '#e8742a', { kind: 8 });
        W.geo(T.cyl16, off, hh, 0.04, 0.64, 0.64, 0.07, '#e8742a', { kind: 8, rx: Math.PI / 2, rot: rot });
        SK.ita(K, W, SK.G.en, off + Math.sin(rot) * 0.0, hh, 0.11, 0.53, 0.53, rot, CELL.kagami, { kind: 8, iro: '#f2f2f0' });
      });
    },
    atari: function (row, AT) { var y = SK.H(row.x, row.z); AT.hashira(row.x, row.z, 0.06, y, y + 3); }
  });
  function dandanList(row) {
    var out = [], kita = row['がわ'] === '北', ze = row['道のはし'], sg = kita ? -1 : 1, sage = row['下げ'] != null ? row['下げ'] : 0.35;
    row['区画'].forEach(function (k, i) {
      var x0 = Math.min(k[0], k[1]), x1 = Math.max(k[0], k[1]), D = k[2], xm = (x0 + x1) / 2;
      var top = SK.michiH(row['道'], xm, ze - sg * 1) - sage;
      var zA = ze, zB = ze + sg * D;
      var base = Math.min(SK.H(xm, zB + sg * 0.6), SK.H(x0 + 0.3, zB - sg * 0.3), SK.H(x1 - 0.3, zB - sg * 0.3));
      out.push({ i: i, x0: x0, x1: x1, zA: zA, zB: zB, z0: Math.min(zA, zB), z1: Math.max(zA, zB), top: top, base: base, sg: sg, ishi: (row['石垣'] === '石積み') !== (i % 2 === 1) });
    });
    return out;
  }
  SK.dandanList = dandanList;
  BU.touroku('段々の敷地', {
    setsumei: '坂ぞいの段々の敷地(小さな石垣・ブロック塀・植えこみ・転落どめ)。家は町じゅうの係(irai.md)',
    B: function (ctx, row) {
      var K = ctx.K, L = dandanList(row), R = rnd(row), kita = row['がわ'] === '北';
      L.forEach(function (p, idx) {
        var x0 = p.x0, x1 = p.x1, z0 = p.z0, z1 = p.z1, top = p.top, wd = x1 - x0, dd = z1 - z0;
        var hb = Math.max(0.2, top - p.base + 0.4);
        var wallC = p.ishi ? '#c7c1b4' : '#c9c3b6';
        SK.box(K, (x0 + x1) / 2, top - hb, (z0 + z1) / 2, 0, wd, hb, dd, wallC, { kind: 1, moyou: p.ishi ? '石垣' : '間知ブロック' });
        var zo = p.zB + p.sg * 0.012, yb = p.base;
        if (top - yb > 0.5 && p.ishi) {
          var hh = Math.min(1.2, top - yb);
          for (var tx0 = x0; tx0 < x1 - 0.05; tx0 += 1.6) {
            var tx1 = Math.min(x1, tx0 + 1.6), tw = tx1 - tx0;
            SK.para(K, new V3((tx0 + tx1) / 2, yb + hh / 2, zo), new V3(kita ? -tw : tw, 0, 0), new V3(0, hh, 0), SK.rect(CELL.ishizumi, 0, 0, tw / 1.6, hh / 1.6), '#ffffff', { kind: 1 });
          }
        }
        SK.box(K, (x0 + x1) / 2, top - 0.02, p.zB - p.sg * 0.12, 0, wd, 0.12, 0.3, '#d2cec5', { kind: 1 });
        SK.box(K, (x0 + x1) / 2, top - 0.02, (z0 + z1) / 2, 0, wd - 0.05, 0.03, dd - 0.05, R() < 0.5 ? '#a9ad8e' : '#b4b296', { kind: 0 });
        var zr = p.zA + p.sg * 0.12, gate = (x0 + x1) / 2 + (R() - 0.5) * wd * 0.3;
        [[x0, gate - 0.6], [gate + 0.6, x1]].forEach(function (s) {
          if (s[1] - s[0] < 0.2) return;
          for (var d = 0; d < 4; d++) SK.box(K, (s[0] + s[1]) / 2, top + d * 0.2, zr, 0, s[1] - s[0], 0.2, 0.15, '#d9d6ce', { kind: 4, moyou: d === 3 ? '透かしブロック' : 'ブロック塀' });
          SK.box(K, (s[0] + s[1]) / 2, top + 0.8, zr, 0, s[1] - s[0] + 0.01, 0.06, 0.2, '#c9c6be', { kind: 4 });
          var nb = Math.max(1, Math.round((s[1] - s[0]) / 1.1));
          for (var b = 0; b < nb; b++) { var bx = s[0] + (b + 0.5) * (s[1] - s[0]) / nb;
            var bz = zr + p.sg * 0.45, bh = 0.75 + R() * 0.35, qq = new THREE.Quaternion();
            K.add(T.ball, new THREE.Matrix4().compose(new V3(bx, top + 0.35 + bh * 0.5 + 0.1, bz), qq, new V3(Math.min(1.3, (s[1] - s[0]) / nb * 1.05), bh, 0.8)), HZ.yuragi('#639050', R(), 0.08), { kind: 7 });
            K.add(T.ball0, new THREE.Matrix4().compose(new V3(bx + 0.3, top + 0.3 + bh * 0.3, bz), qq, new V3(0.55, bh * 0.7, 0.62)), HZ.yuragi('#58824a', R(), 0.08), { kind: 7 }); }
        });
        [gate - 0.7, gate + 0.7].forEach(function (gx) { SK.box(K, gx, top, zr, 0, 0.3, 1.2, 0.3, '#bdb6a8', { kind: 4, moyou: 'タイル' }); });
        if (R() < 0.7) {
          var tx = x0 + 1 + R() * (wd - 2), tz = (z0 + z1) / 2 + p.sg * (R() - 0.5) * dd * 0.3;
          SK.bou(K, new V3(tx, top, tz), new V3(tx, top + 1.6, tz), 0.14, '#6b5446', { kind: 7 });
          K.add(T.ball, new THREE.Matrix4().compose(new V3(tx, top + 2.1, tz), new THREE.Quaternion(), new V3(1.8, 1.5, 1.8)), HZ.yuragi('#5a8a48', R(), 0.12), { kind: 7 });
        }
        for (var q = 0; q < 3; q++) { var px = x0 + 0.5 + R() * (wd - 1), pz = p.zA + p.sg * (0.7 + R() * 0.5); SK.box(K, px, top, pz, 0, 0.3, 0.28, 0.3, '#a86a4f', { kind: 8 }); if (saiK() >= 1) { SK.box(K, px, top + 0.25, pz, 0, 0.34, 0.035, 0.34, '#8f5a42', { kind: 8 }); SK.box(K, px, top - 0.0, pz, 0, 0.34, 0.02, 0.34, '#7d4e3a', { kind: 8 }); SK.box(K, px, top + 0.275, pz, 0, 0.25, 0.012, 0.25, '#4a3a2c', { kind: 8 }); } K.add(T.ball0, new THREE.Matrix4().compose(new V3(px, top + 0.4, pz), new THREE.Quaternion(), new V3(0.4, 0.35, 0.4)), HZ.col('#5f8f4a'), { kind: 7 }); }
        if (top - p.base > 1.0) {
          var fz = p.zB - p.sg * 0.1, h = 1.0;
          for (var fx = x0; fx < x1 - 0.01; fx += 2) {
            var fx1 = Math.min(x1, fx + 2);
            SK.bou(K, new V3(fx, top, fz), new V3(fx, top + h, fz), 0.05, '#5f7e6c');
            var m = new THREE.Matrix4().makeBasis(new V3(fx1 - fx, 0, 0), new V3(0, h, 0), new V3(0, 0, 1)).setPosition(new V3((fx + fx1) / 2, top + h / 2, fz));
            K.add(T.plane, m, HZ.col('#6f8e7c'), { mat: 'ami', kind: 8 });
          }
          SK.bou(K, new V3(x0, top + h, fz), new V3(x1, top + h, fz), 0.04, '#5f7e6c');
        }
      });
    },
    atari: function (row, AT) {
      dandanList(row).forEach(function (p) {
        AT.kabe((p.x0 + p.x1) / 2, (p.z0 + p.z1) / 2, 0, p.x1 - p.x0, p.z1 - p.z0, p.base - 1.0, p.top);
        AT.kabe((p.x0 + p.x1) / 2, p.zA + p.sg * 0.12, 0, p.x1 - p.x0, 0.2, p.top - 0.2, p.top + 1.0);
        if (p.top - p.base > 1.0) AT.kabe((p.x0 + p.x1) / 2, p.zB - p.sg * 0.1, 0, p.x1 - p.x0, 0.12, p.top - 0.2, p.top + 1.0);
      });
    }
  });
  function wallById(id) { var W = null; ((HZ.S.chikei && HZ.S.chikei['擁壁']) || []).forEach(function (w) { if (w.id === id) W = w; }); return W; }
  function holesOnWall(row, cb) {
    var Wl = wallById(row['擁壁']); if (!Wl) return;
    var F = Wl['足の線'], Tp = Wl['上の線'], zr = row.z || [-1e9, 1e9], xr = row.x || [-1e9, 1e9], sp = row['間'] || 1.8;
    var hHole = Wl['下の石積み'] ? [Wl['下の石積み'] + Wl['小段'] + 0.8, Wl['下の石積み'] + Wl['小段'] + 2.4] : [0.8, 2.3, 3.6];
    for (var i = 0; i < F.length - 1; i++) {
      var a = F[i], b = F[i + 1], ta = Tp[i], tb = Tp[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < 0.5) continue;
      var ex = (b[0] - a[0]) / len, ez = (b[1] - a[1]) / len;
      for (var s = sp / 2; s < len - 0.3; s += sp) {
        var fx = a[0] + ex * s, fz = a[1] + ez * s;
        if (fz < zr[0] || fz > zr[1] || fx < xr[0] || fx > xr[1]) continue;
        var tx = ta[0] + (tb[0] - ta[0]) * s / len, tz = ta[1] + (tb[1] - ta[1]) * s / len;
        var ox = fx - (tx - fx) * 0.3 / Math.max(0.3, Math.hypot(tx - fx, tz - fz)), oz = fz - (tz - fz) * 0.3 / Math.max(0.3, Math.hypot(tx - fx, tz - fz));
        var mid = HZ.chikei.layerAt((fx + tx) / 2, (fz + tz) / 2); if (!mid || mid.type !== 'kabe') continue;
        var lo = HZ.chikei.H(ox, oz), hi = HZ.chikei.H(tx + (tx - fx) * 0.1, tz + (tz - fz) * 0.1), Hh = hi - lo; if (Hh < 1.5) continue;
        var k = Math.round(s / sp);
        hHole.forEach(function (hh, j) {
          if (hh > Hh - 0.6) return;
          if ((k + j) % 2 === 1 && hHole.length > 2) return;
          var c = hh / Hh;
          cb(fx + (tx - fx) * c, lo + hh, fz + (tz - fz) * c, fx - tx, fz - tz, Hh, (tx - fx), (tz - fz));
        });
      }
    }
  }
  BU.touroku('坂の水抜き穴', {
    setsumei: '擁壁の水抜き穴(内径 0.075・3㎡ に1つ・千鳥)と、その下のしみの筋',
    B: function (ctx, row) {
      var K = ctx.K;
      holesOnWall(row, function (x, y, z, ox, oz, Hh, wx, wz) {
        var l = Math.hypot(ox, oz) || 1; ox /= l; oz /= l;
        var run = Math.hypot(wx, wz), slope = run / Hh;
        var flat = SK.rect(CELL.konkuri, 0.3, 0.45, 0.7, 0.6);
        SK.bou(K, new V3(x - ox * 0.05, y, z - oz * 0.05), new V3(x + ox * 0.12, y - 0.02, z + oz * 0.12), 0.1, '#86827b', { kind: 1, mat: 'saka', uvRect: flat }, T.box);
        SK.para(K, new V3(x + ox * 0.125, y - 0.02, z + oz * 0.125), new V3(-oz * 0.07, 0, ox * 0.07), new V3(0, 0.07, 0), flat, '#2e2d2c', { kind: 1, muki: new V3(ox, 0, oz) });
        var len = 0.8, top = new V3(x + ox * 0.02, y - 0.05, z + oz * 0.02), bot = new V3(x + ox * (0.02 + slope * len), y - len, z + oz * (0.02 + slope * len));
        var ex = new V3(-oz * 0.12, 0, ox * 0.12), ey = new V3().subVectors(top, bot);
        var c = new V3().addVectors(top, bot).multiplyScalar(0.5);
        _n.crossVectors(ex, ey); if (_n.x * ox + _n.z * oz < 0) ex.multiplyScalar(-1);
        var m = new THREE.Matrix4().makeBasis(ex, ey, new V3(ox, 0, oz)).setPosition(c);
        K.add(T.plane, m, HZ.col('#6e6a60'), { mat: 'usui', kind: 1 });
      });
    }
  });
  function flights(id) {
    var M = (HZ.S.michi && HZ.S.michi['道']) || [], r = null; M.forEach(function (q) { if (q.id === id) r = q; });
    if (!r) return null;
    var P = r['中心線'], out = { row: r, steps: [], plats: [], w: r['はば'] };
    for (var i = 1; i < P.length; i++) {
      var a = P[i - 1], b = P[i], ya = a[2], yb = b[2];
      var dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
      if (b[3] === '段' && b[4] > 0) {
        var n = b[4];
        for (var k = 0; k < n; k++) out.steps.push({ a: [a[0] + dx * k / n, a[1] + dz * k / n], b: [a[0] + dx * (k + 1) / n, a[1] + dz * (k + 1) / n], y: ya + (yb - ya) * (k + 1) / n, yPrev: ya + (yb - ya) * k / n, dir: [dx / L, dz / L], fl: i, k: k, n: n });
      } else out.plats.push({ a: [a[0], a[1]], b: [b[0], b[1]], y: yb, dir: [dx / (L || 1), dz / (L || 1)] });
    }
    return out;
  }
  SK.flights = flights;
  function inGaps(x, gaps) { for (var i = 0; i < (gaps || []).length; i++) if (x >= Math.min(gaps[i][0], gaps[i][1]) && x <= Math.max(gaps[i][0], gaps[i][1])) return true; return false; }
  BU.touroku('石段の飾り', {
    setsumei: '石段の御影石の踏み石・けこみ・両がわの植えこみ(段ごと)・防犯灯',
    B: function (ctx, row) {
      var K = ctx.K, F = flights(row['道']); if (!F) return;
      var hw = F.w / 2, pw = row['植えこみ'] != null ? row['植えこみ'] : 0.5, R = rnd(row), gaps = row['植えこみのあき'] || [];
      var konk = row['踏み石'] === 'コンクリート', fumiCell = konk ? CELL.konkuri : CELL.mikage, fumiC = konk ? '#d3c9b8' : '#c9c3b9', nb0 = konk ? 3 : 6;
      var zc = F.row['中心線'][0][1];
      var inner = hw - pw;
      F.steps.forEach(function (s, si) {
        var x0 = s.a[0], x1 = s.b[0], y = s.y;
        var nb = nb0;
        for (var j = 0; j < nb; j++) {
          var za = zc - inner + 2 * inner * j / nb, zb = zc - inner + 2 * inner * (j + 1) / nb, jit = 0.004 + HZ.hash2(si * 13 + j, 5) * 0.012;
          var c = HZ.yuragi(fumiC, HZ.hash2(si, j * 7), konk ? 0.085 : 0.07);
          var p0 = new V3(x0, y + jit, za), p1 = new V3(x0, y + jit, zb), p2 = new V3(x1, y + jit, zb), p3 = new V3(x1, y + jit, za);
          SK.quad(K, p0, p1, p2, p3, fumiCell, c, { kind: 3, muki: 'up' });
        }
        (function () {
          var h1 = HZ.hash2(si * 7 + 1, 61), h2 = HZ.hash2(si * 11 + 2, 67), h3 = HZ.hash2(si * 13 + 3, 71), yy = y + 0.019, dxs = x1 - x0;
          function sq(xa, xb, za, zb, cc) { SK.quad(K, new V3(x0 + dxs * xa, yy, za), new V3(x0 + dxs * xa, yy, zb), new V3(x0 + dxs * xb, yy, zb), new V3(x0 + dxs * xb, yy, za), CELL.konkuri, cc, { kind: 3, muki: 'up' }); }
          if (h1 < 0.3) { var zs = zc - inner + 2 * inner * h2 * 0.8; sq(0.1, 0.9, zs, zs + 0.2 + h3 * 0.4, HZ.yuragi(konk ? '#a89f90' : '#948d80', h3, 0.05)); }
          if (h2 < 0.35) sq(0.02, 0.95, zc - inner, zc - inner + 0.1 + h1 * 0.14, '#6d8450');
          if (h3 < 0.3) sq(0.02, 0.95, zc + inner - 0.1 - h2 * 0.14, zc + inner, '#6a8050');
          if (h1 > 0.82) { var zl = zc - inner * 0.8 + inner * 1.6 * h3; sq(0.3, 0.45, zl, zl + 0.1, h2 < 0.5 ? '#9a6a3a' : '#7c8a42'); }
          if (h2 > 0.9) { var zg = zc - inner * 0.8 + inner * 1.6 * h1; sq(0.5, 0.56, zg, zg + 0.05, '#c9a0a8'); }
        })();
        if (saiK() >= 1) (function () {
          var g1 = HZ.hash2(si * 5 + 7, 101), g2 = HZ.hash2(si * 3 + 2, 103), g3 = HZ.hash2(si * 9 + 4, 107), dxs = x1 - x0, yy = y + 0.022;
          function sq2(xa, xb, za, zb, cc) { SK.quad(K, new V3(x0 + dxs * xa, yy, za), new V3(x0 + dxs * xa, yy, zb), new V3(x0 + dxs * xb, yy, zb), new V3(x0 + dxs * xb, yy, za), CELL.konkuri, cc, { kind: 3, muki: 'up' }); }
          if (g1 < 0.22) {
            var zc0 = zc - inner * 0.6 + inner * 1.2 * g2;
            sq2(0.08, 0.5, zc0, zc0 + 0.014, '#6d675d'); sq2(0.5, 0.88, zc0 + 0.014 + (g3 - 0.5) * 0.1, zc0 + 0.03 + (g3 - 0.5) * 0.1, '#6d675d');
          }
          if (g2 < 0.14) K.add(T.ball0 || T.ball, new THREE.Matrix4().compose(new V3((x0 + x1) / 2, y + 0.03, zc + (g3 - 0.5) * 2 * inner * 0.9), new THREE.Quaternion(), new V3(0.11, 0.07, 0.11)), HZ.yuragi('#6f8f4a', g1, 0.08), { kind: 8 });
          if (g3 > 0.88) sq2(0.55, 0.62, zc - inner + 0.05, zc - inner + 0.5 + g1 * 0.3, '#c9bb98');
          if (g1 > 0.93) sq2(0.4, 0.45, zc + (g2 - 0.5) * inner, zc + (g2 - 0.5) * inner + 0.05, '#ebe7dc');
        })();
        var lo = s.yPrev, hi = s.y, fx = x0 + (x1 < x0 ? 0.008 : -0.008);
        var e0 = new V3(fx, lo, zc - inner), e1 = new V3(fx, lo, zc + inner), e2 = new V3(fx, hi + 0.004, zc + inner), e3 = new V3(fx, hi + 0.004, zc - inner);
        SK.quad(K, e0, e1, e2, e3, CELL.kekomi, row['けこみ色'] || '#847e75', { kind: 3, muki: new V3(x1 < x0 ? 1 : -1, 0, 0) });
        if (pw <= 0 || inGaps((x0 + x1) / 2, gaps)) return;
        [-1, 1].forEach(function (sg) {
          var zp = zc + sg * (hw - pw / 2);
          SK.box(K, (x0 + x1) / 2, y - 0.2, zp, 0, Math.abs(x1 - x0) + 0.01, 0.55, pw, '#bdb7ab', { kind: 3, moyou: '石垣' });
          SK.box(K, (x0 + x1) / 2, y + 0.34, zp, 0, Math.abs(x1 - x0) + 0.01, 0.03, pw - 0.1, '#7d6a52', { kind: 0 });
          if ((s.k + (sg > 0 ? 1 : 0)) % 3 === 0) K.add(T.ball, new THREE.Matrix4().compose(new V3((x0 + x1) / 2, y + 0.58, zp), new THREE.Quaternion(), new V3(0.95, 0.6 + R() * 0.15, pw + 0.05)), HZ.yuragi('#4f7d42', R(), 0.12), { kind: 7 });
        });
      });
      F.plats.forEach(function (p, pi) {
        var xa = Math.min(p.a[0], p.b[0]), xb = Math.max(p.a[0], p.b[0]), y = p.y, n = Math.max(1, Math.round((xb - xa) / 0.6));
        if (row['踊り場の石'] === false) n = 0;
        for (var i = 0; i < n; i++) for (var j = 0; j < 9; j++) {
          var q0 = xa + (xb - xa) * i / n, q1 = xa + (xb - xa) * (i + 1) / n, za = zc - inner + 2 * inner * j / 9, zb = zc - inner + 2 * inner * (j + 1) / 9;
          SK.quad(K, new V3(q1, y + 0.006, za), new V3(q1, y + 0.006, zb), new V3(q0, y + 0.006, zb), new V3(q0, y + 0.006, za), CELL.mikage, HZ.yuragi('#b7b1a7', HZ.hash2(pi * 31 + i, j), 0.06), { kind: 3, muki: 'up' });
        }
        if (saiK() >= 1) (function () {
          var nn = Math.max(3, Math.round((xb - xa) / 1.3)), yq = y + 0.013;
          function pq(xa2, xb2, za2, zb2, cc) { SK.quad(K, new V3(xa2, yq, za2), new V3(xa2, yq, zb2), new V3(xb2, yq, zb2), new V3(xb2, yq, za2), CELL.mikage, cc, { kind: 3, muki: 'up' }); }
          for (var n = 0; n < nn; n++) {
            var h1 = HZ.hash2(pi * 19 + n, 151), h2 = HZ.hash2(pi * 23 + n, 157), h3 = HZ.hash2(pi * 29 + n, 163), px = xa + 0.3 + (xb - xa - 0.6) * h1, pz = zc - inner * 0.85 + inner * 1.7 * h2;
            if (h3 < 0.3) pq(px, px + 0.16, pz, pz + 0.09, h1 < 0.5 ? '#9a6a3a' : '#7c8a42');
            else if (h3 < 0.55) pq(px, px + 0.9, pz, pz + 0.014, '#6d675d');
            else if (h3 < 0.8) pq(px, px + 0.7 + h1 * 0.4, pz, pz + 0.45, '#a39b8c');
            else K.add(T.ball0 || T.ball, new THREE.Matrix4().compose(new V3(px, y + 0.03, pz), new THREE.Quaternion(), new V3(0.12, 0.07, 0.12)), HZ.yuragi('#6f8f4a', h1, 0.08), { kind: 8 });
          }
        })();
        if (pw > 0) [-1, 1].forEach(function (sg) {
          var zp = zc + sg * (hw - pw / 2), segs = [[xa, xb]];
          gaps.forEach(function (g) { var g0 = Math.min(g[0], g[1]), g1 = Math.max(g[0], g[1]), nx = []; segs.forEach(function (s) { if (g1 <= s[0] || g0 >= s[1]) nx.push(s); else { if (g0 > s[0]) nx.push([s[0], g0]); if (g1 < s[1]) nx.push([g1, s[1]]); } }); segs = nx; });
          segs.forEach(function (s) {
            if (s[1] - s[0] < 0.1) return;
            SK.box(K, (s[0] + s[1]) / 2, y - 0.2, zp, 0, s[1] - s[0], 0.55, pw, '#bdb7ab', { kind: 3, moyou: '石垣' });
            SK.box(K, (s[0] + s[1]) / 2, y + 0.34, zp, 0, s[1] - s[0], 0.03, pw - 0.1, '#7d6a52', { kind: 0 });
            var nbush = Math.max(1, Math.round((s[1] - s[0]) / 1.1)), bl = (s[1] - s[0]) / nbush;
            for (var bi = 0; bi < nbush; bi++) K.add(T.ball, new THREE.Matrix4().compose(new V3(s[0] + bl * (bi + 0.5), y + 0.62 + R() * 0.12, zp + (R() - 0.5) * 0.06), new THREE.Quaternion(), new V3(Math.min(bl, 1.3) * (1.0 + R() * 0.12), 0.55 + R() * 0.3, pw + 0.05)), HZ.yuragi('#557f45', R(), 0.14), { kind: 7 });
          });
        });
      });
      (row['灯り'] || []).forEach(function (l) {
        var x = l[0], sg = l[1] === '北' ? -1 : 1, z = zc + sg * (pw > 0 ? hw - pw / 2 : hw - 0.2), y = HZ.chikei.H(x, zc);
        SK.bou(K, new V3(x, y + 0.3, z), new V3(x, y + 4.3, z), 0.12, '#9ea3a6');
        SK.bou(K, new V3(x, y + 4.2, z), new V3(x, y + 4.3, z - sg * 0.9), 0.06, '#9ea3a6');
        SK.box(K, x, y + 4.12, z - sg * 1.0, 0, 0.5, 0.12, 0.26, '#e6ebee', { kind: 9, kumi: 3, tane: 0 });
        ctx.glow(new V3(x, y + 4.0, z - sg * 1.0), 1.1, '#f4f6ff', 3);
      });
    },
    atari: function (row, AT) {
      var F = flights(row['道']); if (!F) return;
      var hw = F.w / 2, pw = row['植えこみ'] != null ? row['植えこみ'] : 0.5, gaps = row['植えこみのあき'] || [], zc = F.row['中心線'][0][1];
      if (pw <= 0) { (row['灯り'] || []).forEach(function (l) { var sg = l[1] === '北' ? -1 : 1, y = HZ.chikei.H(l[0], zc); AT.hashira(l[0], zc + sg * (hw - 0.2), 0.08, y, y + 4.3); }); return; }
      var byFl = {};
      F.steps.forEach(function (s) { if (inGaps((s.a[0] + s.b[0]) / 2, gaps)) return; var f = byFl[s.fl] || (byFl[s.fl] = { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 }); f.x0 = Math.min(f.x0, s.a[0], s.b[0]); f.x1 = Math.max(f.x1, s.a[0], s.b[0]); f.y0 = Math.min(f.y0, s.yPrev); f.y1 = Math.max(f.y1, s.y); });
      Object.keys(byFl).forEach(function (k) { var f = byFl[k]; [-1, 1].forEach(function (sg) { AT.kabe((f.x0 + f.x1) / 2, zc + sg * (hw - pw / 2), 0, f.x1 - f.x0, pw, f.y0 - 1, f.y1 + 0.9); }); });
      F.plats.forEach(function (p) {
        var xa = Math.min(p.a[0], p.b[0]), xb = Math.max(p.a[0], p.b[0]);
        [-1, 1].forEach(function (sg) {
          var segs = [[xa, xb]];
          gaps.forEach(function (g) { var g0 = Math.min(g[0], g[1]), g1 = Math.max(g[0], g[1]), nx = []; segs.forEach(function (s) { if (g1 <= s[0] || g0 >= s[1]) nx.push(s); else { if (g0 > s[0]) nx.push([s[0], g0]); if (g1 < s[1]) nx.push([g1, s[1]]); } }); segs = nx; });
          segs.forEach(function (s) { if (s[1] - s[0] > 0.1) AT.kabe((s[0] + s[1]) / 2, zc + sg * (hw - pw / 2), 0, s[1] - s[0], pw, p.y - 1, p.y + 0.9); });
        });
      });
      (row['灯り'] || []).forEach(function (l) { var sg = l[1] === '北' ? -1 : 1, y = HZ.chikei.H(l[0], zc); AT.hashira(l[0], zc + sg * (hw - pw / 2), 0.08, y, y + 4.3); });
    }
  });
  BU.touroku('石段の手すり', {
    B: function (ctx, row) {
      var K = ctx.K, F = flights(row['道']); if (!F) return;
      var zc = (row.z != null ? row.z : F.row['中心線'][0][1]), h = row['高さ'] || 0.85, cl = '#c3cbd0';
      var byFl = {};
      F.steps.forEach(function (s) { (byFl[s.fl] || (byFl[s.fl] = [])).push(s); });
      Object.keys(byFl).forEach(function (k) {
        var S = byFl[k], a = S[0], b = S[S.length - 1];
        var pa = new V3(a.a[0], a.y + h, zc), pb = new V3(b.a[0], b.y + h, zc);
        SK.bou(K, pa, pb, 0.045, cl);
        SK.bou(K, new V3(a.a[0], a.y + h * 0.5, zc), new V3(b.a[0], b.y + h * 0.5, zc), 0.035, cl);
        [a, S[Math.floor(S.length / 2)], b].forEach(function (s) { SK.bou(K, new V3(s.a[0], s.y - 0.02, zc), new V3(s.a[0], s.y + h, zc), 0.05, cl); });
        if (saiK() >= 1) [a, S[Math.floor(S.length / 2)], b].forEach(function (s) { SK.box(K, s.a[0], s.y - 0.02, zc, 0, 0.075, 0.05, 0.075, '#7a5238', { kind: 8 }); });
        SK.bou(K, new V3(a.a[0], a.y + h, zc), new V3(a.a[0] + (a.a[0] - a.b[0]) * 0.8, a.yPrev + h - 0.15, zc), 0.045, cl);
        SK.bou(K, new V3(a.a[0] + (a.a[0] - a.b[0]) * 0.8, a.yPrev + h - 0.15, zc), new V3(a.a[0] + (a.a[0] - a.b[0]) * 0.8, a.yPrev, zc), 0.045, cl);
      });
    },
    atari: function (row, AT) {
      var F = flights(row['道']); if (!F) return;
      var zc = (row.z != null ? row.z : F.row['中心線'][0][1]);
      F.steps.forEach(function (s) { AT.kabe((s.a[0] + s.b[0]) / 2, zc, 0, Math.abs(s.b[0] - s.a[0]) + 0.02, 0.08, s.y - 0.3, s.y + 0.9); });
    }
  });
  BU.touroku('石段の横の石積み', {
    B: function (ctx, row) {
      var K = ctx.K, F = flights(row['道']); if (!F) return;
      var zc = F.row['中心線'][0][1], hw = F.w / 2;
      [-1, 1].forEach(function (sg) {
        var ze = zc + sg * (hw + 0.012);
        F.steps.concat(F.plats.map(function (p) { return { a: p.a, b: p.b, y: p.y }; })).forEach(function (s) {
          var x0 = s.a[0], x1 = s.b[0], xm = (x0 + x1) / 2, g = HZ.chikei.H(xm, zc + sg * (hw + 0.4)), top = s.y;
          if (top - g < 0.25) return;
          var hh = Math.min(1.0, top - g), wd = Math.abs(x1 - x0);
          var c = new V3(xm, g + hh / 2, ze), ex = new V3(sg > 0 ? wd : -wd, 0, 0), ey = new V3(0, hh, 0);
          if (x1 < x0) ex.multiplyScalar(-1);
          ex.x = sg > 0 ? Math.abs(ex.x) : -Math.abs(ex.x);
          var du = Math.min(1, wd / 1.6), u0 = Math.min(((Math.min(x0, x1) % 1.6) + 1.6) % 1.6 / 1.6, 1 - du), u1 = u0 + du;
          SK.para(K, c, ex, ey, SK.rect(CELL.ishizumi, u0, 0, u1, hh / 1.6), '#ffffff', { kind: 1 });
        });
      });
    }
  });
  BU.touroku('坂の自販機の並び', {
    setsumei: '自販機 2〜3台(夜は光る = 組 4)・空き缶の回収箱',
    B: function (ctx, row) {
      var K = ctx.K, y = row['地面'] != null ? row['地面'] : SK.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), n = row['台数'] || 3;
      var cols = row['色'] || ['#e9ecef', '#c8322a', '#2f6fa8'];
      for (var i = 0; i < n; i++) {
        var lx = (i - (n - 1) / 2) * 1.05;
        W.box(lx, 0, 0, 1.0, 1.83, 0.7, cols[i % cols.length], { kind: 8 });
        W.box(lx, 1.83, 0.05, 1.04, 0.06, 0.8, '#d9dcdc', { kind: 8 });
        SK.ita(K, W, T.plane, lx, 0.25 + 0.75, 0.352, 0.86, 1.5, 0, CELL.jihanki, { kind: 8, kumi: 4 });
        ctx.glow(W.pt(lx, 1.1, 0.8), 1.3, '#f4f8ff', 4);
      }
      var bx = (n / 2) * 1.05 + 0.35;
      W.box(bx, 0, 0.1, 0.42, 0.9, 0.42, '#e8742a', { kind: 8 });
      W.box(bx, 0.9, 0.1, 0.44, 0.04, 0.44, '#c9cdd0', { kind: 8 });
    },
    atari: function (row, AT) { var y = SK.H(row.x, row.z), n = row['台数'] || 3; AT.kabe(row.x, row.z, BU.muki(row['向き']), n * 1.05 + 0.9, 0.8, y - 0.2, y + 1.9); }
  });
  BU.touroku('坂の広場のベンチ', {
    B: function (ctx, row) {
      var y = SK.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き'])), L = row['長さ'] || 1.8;
      [-L / 2 + 0.2, L / 2 - 0.2].forEach(function (lx) { W.box(lx, 0, 0, 0.08, 0.42, 0.42, '#5c5f62', { kind: 8 }); });
      for (var k = 0; k < 3; k++) W.box(0, 0.42, -0.14 + k * 0.14, L, 0.035, 0.12, '#9b7a58', { kind: 8 });
      for (var k2 = 0; k2 < 2; k2++) W.box(0, 0.6 + k2 * 0.16, -0.25, L, 0.12, 0.035, '#9b7a58', { kind: 8 });
    },
    atari: function (row, AT) { var y = SK.H(row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), row['長さ'] || 1.8, 0.55, y - 0.2, y + 0.5); }
  });
  BU.touroku('坂の掲示板', {
    B: function (ctx, row) {
      var K = ctx.K, y = SK.H(row.x, row.z), W = ctx.waku(row.x, y, row.z, BU.muki(row['向き']));
      [-0.75, 0.75].forEach(function (lx) { W.box(lx, 0, 0, 0.08, 1.9, 0.08, '#6b5446', { kind: 8 }); });
      W.box(0, 0.8, -0.02, 1.6, 1.0, 0.06, '#5b7a5e', { kind: 8 });
      SK.ita(K, W, T.plane, 0, 1.3, 0.015, 1.5, 0.92, 0, CELL.keijiban, { kind: 10 });
      W.yane('切妻', 0, 1.84, -0.02, 1.7, 0.3, 0.14, '#4e4038', { noki: 0.05 });
    },
    atari: function (row, AT) { var y = SK.H(row.x, row.z); AT.kabe(row.x, row.z, BU.muki(row['向き']), 1.7, 0.2, y - 0.2, y + 2); }
  });
})();
