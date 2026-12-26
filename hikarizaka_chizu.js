(function () {
  'use strict';
  var HZ = window.HZ;
  var C = HZ.chizu = {};
  C.B = [-250, 470, -290, 241];
  function lerpCol(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  C.make = function (S, w, h) {
    var B = C.B, CH = HZ.chikei, sx = w / (B[1] - B[0]), sz = h / (B[3] - B[2]);
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    var g = cv.getContext('2d');
    function U(x) { return (x - B[0]) * sx; }
    function V(z) { return (z - B[2]) * sz; }
    var lw = w, lh = h, img = g.createImageData(lw, lh), d = img.data, mx = (B[1] - B[0]) / lw, mz = (B[3] - B[2]) / lh;
    var LOW = [222, 215, 196], MID = [196, 206, 160], HIGH = [116, 150, 100], SEA0 = [120, 178, 200], SEA1 = [70, 128, 178], KAWA = [104, 160, 184], ROAD = [246, 243, 236], KABE = [150, 140, 128];
    for (var j = 0; j < lh; j++) for (var i = 0; i < lw; i++) {
      var x = B[0] + (i + 0.5) * mx, z = B[2] + (j + 0.5) * mz, L = CH.layerAt(x, z), c;
      if (CH.isWater(x, z)) c = (L && L.row && L.row['種類'] === '川') ? KAWA : lerpCol(SEA0, SEA1, Math.min(1, Math.max(0, (x - 200) / 220)));
      else if (L && L.type === 'michi') c = ROAD;
      else if (L && L.type === 'kabe') c = KABE;
      else {
        var y = CH.H(x, z);
        c = y < 18 ? lerpCol(LOW, MID, Math.max(0, (y - 6) / 12)) : lerpCol(MID, HIGH, Math.min(1, (y - 18) / 60));
        if (!L) { var gx = CH.H(x + 3, z) - CH.H(x - 3, z), gz = CH.H(x, z + 3) - CH.H(x, z - 3), sh = HZ.clamp(1 - (gx * 0.6 + gz * 0.35) * 0.05, 0.75, 1.12); c = [c[0] * sh, c[1] * sh, c[2] * sh]; }
      }
      var k = (j * lw + i) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    function rect(x, z, L, D, rot, fill) { g.save(); g.translate(U(x), V(z)); g.rotate(-rot); g.fillStyle = fill; g.fillRect(-L * sx / 2, -D * sz / 2, Math.max(1, L * sx), Math.max(1, D * sz)); g.restore(); }
    (S.machi['建物'] || []).forEach(function (r) { if (r['部品'] === '線路') r.x.forEach(function (x) { g.strokeStyle = '#5b5f66'; g.lineWidth = 1.2; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(U(x), 0); g.lineTo(U(x), h); g.stroke(); g.setLineDash([]); }); });
    (S.ie && S.ie['家'] || []).forEach(function (e) { rect(e.x, e.z, e['間口'], e['奥行'], HZ.buhin.muki(e['向き']), e['屋根'] || '#9a6a52'); });
    (HZ.machi.rows || []).forEach(function (r) {
      var p = HZ.buhin.ichi(r);
      if (r['長さ'] && r['奥行き'] && r['部品'] !== '家') rect(p[0], p[1], r['長さ'], r['奥行き'], HZ.buhin.muki(r['向き']), '#ece9e0');
      else if (r['はば'] && r['部品'] === 'タワー') rect(p[0], p[1], r['はば'], r['はば'], 0, '#cfd3d8');
      else if (Array.isArray(r.x) && Array.isArray(r.z) && /ホーム|店|港の広場|校庭/.test(r['部品'])) rect(p[0], p[1], r.x[1] - r.x[0], r.z[1] - r.z[0], 0, r['部品'] === '校庭' ? '#d8c39a' : r['部品'] === '店' ? '#c9a48a' : '#d9d4c8');
      if (r['部品'] === '灯台') { g.beginPath(); g.arc(U(p[0]), V(p[1]), 3, 0, Math.PI * 2); g.fillStyle = r['光'] === '赤' ? '#d8463a' : '#ffffff'; g.fill(); g.strokeStyle = '#555'; g.lineWidth = 1; g.stroke(); }
    });
    C.tags = [];
    var homeX = -1e9, homeZ = 0, homeN = 0;
    function waku(r, p) {
      g.strokeStyle = '#e07a2a'; g.lineWidth = 1.6;
      if (r['長さ'] && r['奥行き']) { g.save(); g.translate(U(p[0]), V(p[1])); g.rotate(-HZ.buhin.muki(r['向き'])); g.strokeRect(-r['長さ'] * sx / 2, -r['奥行き'] * sz / 2, Math.max(2, r['長さ'] * sx), Math.max(2, r['奥行き'] * sz)); g.restore(); }
      else if (Array.isArray(r.x) && Array.isArray(r.z)) g.strokeRect(U(r.x[0]), V(r.z[0]), Math.max(2, (r.x[1] - r.x[0]) * sx), Math.max(2, (r.z[1] - r.z[0]) * sz));
    }
    (HZ.machi.rows || []).forEach(function (r) {
      var p = HZ.buhin.ichi(r);
      if (r['部品'] === 'ホーム' || r['部品'] === '跨線橋') {
        waku(r, p); homeN++; homeZ += p[1]; homeX = Math.max(homeX, Array.isArray(r.x) ? r.x[1] : p[0]);
      } else if (r['部品'] === '校舎') C.tags.push({ x: p[0], z: p[1], t: '3階・屋上' });
      else if (r['id'] === 'arashi') { waku(r, p); C.tags.push({ x: p[0], z: p[1], t: '6階' }); }
    });
    if (homeN) C.tags.push({ x: homeX + 2, z: homeZ / homeN, t: 'ホーム・橋', l: true });
    g.font = 'bold 12px "Hiragino Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    C.tags.forEach(function (k) {
      var tw = g.measureText(k.t).width + 8, u = U(k.x) + (k.l ? tw / 2 : 0), v = V(k.z);
      g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect(u - tw / 2, v - 8, tw, 16); g.strokeStyle = '#e07a2a'; g.lineWidth = 1.2; g.strokeRect(u - tw / 2, v - 8, tw, 16);
      g.fillStyle = '#b4501a'; g.fillText(k.t, u, v + 0.5);
    });
    g.font = 'bold 15px "Hiragino Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    (S.basho_hyou['地図の名前'] || []).forEach(function (t) {
      g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.85)'; g.strokeText(t['名前'], U(t.x), V(t.z)); g.fillStyle = '#26323e'; g.fillText(t['名前'], U(t.x), V(t.z));
    });
    return cv;
  };
  C.takasaFuda = function (foot, ground) {
    var h = foot - ground;
    if (h < 2.2) return '';
    var n = Math.floor(h / 3.3 + 0.15) + 1;
    return (n <= 6 ? n + '階' : '高い所') + ' (+' + Math.round(h) + 'm)';
  };
  C.toPx = function (x, z, w, h) { var B = C.B; return [(x - B[0]) / (B[1] - B[0]) * w, (z - B[2]) / (B[3] - B[2]) * h]; };
  C.fromPx = function (u, v, w, h) { var B = C.B; return [B[0] + u / w * (B[1] - B[0]), B[2] + v / h * (B[3] - B[2])]; };
})();
