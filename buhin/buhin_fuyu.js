(function () {
  'use strict';
  var HZ = window.HZ;
  if (!HZ || !window.THREE) return;
  var SHIRO = new THREE.Color('#f4f7fa'), _hsl = {};
  function fuyuIro(c, k) { c.getHSL(_hsl); c.setHSL(_hsl.h, _hsl.s * 0.6, _hsl.l); c.lerp(SHIRO, k); }
  function kumoNobasu(g, w, h) {
    var id = g.getImageData(0, 0, w, h), d = id.data, st = Math.max(1, (w / 256) | 0), ns = Math.ceil(w / st);
    var REF = new Float32Array(h), SR = new Float32Array(h), SG = new Float32Array(h), SB = new Float32Array(h), tmp = new Float32Array(ns), x, y, i;
    for (y = 0; y < h; y++) {
      var o = y * w * 4, n = 0;
      for (x = 0; x < w; x += st) { i = o + x * 4; tmp[n++] = d[i + 2] - d[i]; }
      var srt = Array.prototype.slice.call(tmp, 0, n).sort(function (a, b) { return a - b; }), ref = srt[(n * 0.85) | 0], th = srt[(n * 0.7) | 0];
      var r = 0, gg = 0, b = 0, c = 0;
      for (x = 0; x < w; x += st) { i = o + x * 4; if (d[i + 2] - d[i] >= th) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; c++; } }
      REF[y] = ref; SR[y] = r / c; SG[y] = gg / c; SB[y] = b / c;
    }
    function narasu(A) { var B = new Float32Array(h); for (var yy = 0; yy < h; yy++) { var s0 = 0, c0 = 0; for (var k = -6; k <= 6; k++) { var q = yy + k; if (q >= 0 && q < h) { s0 += A[q]; c0++; } } B[yy] = s0 / c0; } return B; }
    REF = narasu(REF); SR = narasu(SR); SG = narasu(SG); SB = narasu(SB);
    var mc = document.createElement('canvas'); mc.width = w; mc.height = h;
    var mg = mc.getContext('2d'), md = mg.createImageData(w, h), mdd = md.data, kesu = 0;
    for (y = 0; y < h; y++) {
      var rf = REF[y]; if (rf < 22) continue;
      var sr = SR[y], sg = SG[y], sb = SB[y], o2 = y * w * 4, sl = sr * 0.3 + sg * 0.59 + sb * 0.11;
      for (x = 0; x < w; x++) {
        i = o2 + x * 4;
        var kk = (1 - (d[i + 2] - d[i]) / rf - 0.06) * 2.2, k2 = (Math.abs(d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11 - sl) - 7) / 30; if (k2 > kk) kk = k2;
        if (kk <= 0) continue; if (kk > 1) kk = 1;
        var m = kk * 0.94;
        d[i] += (sr - d[i]) * m; d[i + 1] += (sg - d[i + 1]) * m; d[i + 2] += (sb - d[i + 2]) * m;
        mdd[i] = 255; mdd[i + 1] = 255; mdd[i + 2] = 255; mdd[i + 3] = kk * 255; kesu++;
      }
    }
    g.putImageData(id, 0, 0);
    if (!kesu) return true;
    mg.putImageData(md, 0, 0);
    var sw = Math.max(16, w >> 3), sh = Math.max(8, h >> 3), sc = document.createElement('canvas'); sc.width = sw; sc.height = sh;
    var sg2 = sc.getContext('2d'), y0 = h * 0.7;
    sg2.setTransform(2.4 * sw / w, 0, 0, 0.3 * sh / h, -0.7 * sw, 0.7 * y0 * sh / h); sg2.drawImage(mc, 0, 0);
    g.imageSmoothingEnabled = true; g.globalAlpha = 0.4; g.drawImage(sc, 0, 0, w, h); g.globalAlpha = 1;
    mc.width = 1; mc.height = 1;
    return true;
  }
  function fuyuE(tx) {
    var img = tx.image; if (!img || !img.width) return false;
    var w = img.width, h = img.height, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    var g = cv.getContext('2d'); g.drawImage(img, 0, 0);
    var ok = false; try { ok = kumoNobasu(g, w, h); } catch (e) { ok = false; }
    if (!ok) {
      var sm = document.createElement('canvas'); sm.width = Math.max(8, w >> 4); sm.height = Math.max(4, h >> 4);
      sm.getContext('2d').drawImage(img, 0, 0, sm.width, sm.height);
      g.imageSmoothingEnabled = true; g.globalAlpha = 0.4; g.drawImage(sm, 0, 0, w, h); g.globalAlpha = 1;
    }
    g.globalCompositeOperation = 'saturation'; g.globalAlpha = 0.45; g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'screen'; g.globalAlpha = 1;
    var gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, 'rgba(225,232,240,0.22)'); gr.addColorStop(0.55, 'rgba(232,238,244,0.28)'); gr.addColorStop(0.85, 'rgba(240,244,248,0.38)'); gr.addColorStop(1, 'rgba(244,247,250,0.45)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'source-over';
    tx.image = cv; tx.needsUpdate = true; tx.userData.fuyu = true;
    return true;
  }
  function shirushi(m) {
    if (!m || m.userData.fuyu) return;
    m.userData.fuyu = true;
    var top = new THREE.Color(), hor = new THREE.Color(), seen = { t: -1, h: -1 };
    m.onBeforeRender = function () {
      var U = m.material && m.material.uniforms; if (!U) return;
      var tx = U.map && U.map.value;
      if (tx && tx.userData.fuyuNashi) return;
      if (tx && !tx.userData.fuyu) fuyuE(tx);
      if (U.topCol && U.topCol.value.getHex() !== seen.t) { top.copy(U.topCol.value); fuyuIro(top, 0.2); U.topCol.value.copy(top); seen.t = top.getHex(); }
      if (U.horCol && U.horCol.value.getHex() !== seen.h) { hor.copy(U.horCol.value); fuyuIro(hor, 0.35); U.horCol.value.copy(hor); seen.h = hor.getHex(); }
    };
  }
  var add0 = THREE.Object3D.prototype.add;
  THREE.Object3D.prototype.add = function (o) {
    var r = add0.apply(this, arguments);
    for (var i = 0; i < arguments.length; i++) if (arguments[i] && arguments[i].name === '空の絵') { shirushi(arguments[i]); THREE.Object3D.prototype.add = add0; }
    return r;
  };
  HZ.fuyu = { sora: fuyuE, iro: fuyuIro };
})();
