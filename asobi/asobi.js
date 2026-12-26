(function () {
  'use strict';
  var HZ = window.HZ, T = window.THREE;
  var A = HZ.asobi = { ready: false }, H = null, D = null, ROOT = null, BTN = null, FUKI = null, near = null, akeru = false, yonda = {}, acc = 0, TT = 0, HITO = null, HI = null, emaM = null, musubiM = null;
  var FONT = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif';
  function css() {
    var s = document.createElement('style'); s.textContent = [
      '#hzBtn{position:absolute;left:50%;transform:translateX(-50%);bottom:max(206px,calc(env(safe-area-inset-bottom) + 206px));border:2px solid #f7e2ae;border-radius:999px;background:var(--gold);color:#1a1408;font:700 19px ' + FONT + ';padding:15px 26px;min-height:58px;max-width:calc(100vw - 28px);white-space:nowrap;box-shadow:0 4px 18px rgba(0,0,0,.45);z-index:5}',
      '#hzBtn[hidden]{display:none!important}',
      'body.photo #hzBtn,body.photo #hzFuki{display:none!important}',
      '#hzFuki{position:absolute;left:0;top:0;max-width:250px;background:#fffaf0;color:#2b2320;border:2px solid #d8a740;border-radius:14px;padding:9px 13px;font:600 15px/1.55 ' + FONT + ';pointer-events:none;box-shadow:0 3px 12px rgba(0,0,0,.3);transition:opacity .25s;z-index:4}',
      '#hzFuki i{position:absolute;left:50%;bottom:-9px;width:14px;height:14px;margin-left:-7px;background:#fffaf0;border-right:2px solid #d8a740;border-bottom:2px solid #d8a740;transform:rotate(45deg)}'
    ].join('\n'); document.head.appendChild(s);
  }
  function g(x, z) { return HZ.chikei.H(x, z); }
  function mukiYaw(x, z, tx, tz) { return Math.atan2(-(tx - x), -(tz - z)); }
  A.hajime = function (host) {
    H = host;
    HZ.sekkei.getJSON('asobi/shougatsu.json').then(function (j) {
      D = A.D = j; css();
      ROOT = new T.Group(); ROOT.name = '初詣の遊び'; H.scene.add(ROOT);
      BTN = document.createElement('button'); BTN.id = 'hzBtn'; BTN.type = 'button'; BTN.hidden = true; document.body.appendChild(BTN);
      BTN.addEventListener('click', function () { if (near) A.hiraku(near.id); });
      FUKI = document.createElement('div'); FUKI.id = 'hzFuki'; FUKI.style.opacity = 0; FUKI.appendChild(document.createElement('span')); FUKI.appendChild(document.createElement('i')); document.body.appendChild(FUKI);
      ikisaki(); emaKakeru(); musubu();
      HZ.ugoku = HZ.ugoku || []; HZ.ugoku.push(tick);
      if (H.iku === 'jinja') tobu(D['行き先'][0]);
      return HZ.sekkei.scripts(['asobi/avatar2.js', 'asobi/hito.js', 'asobi/hi.js']);
    }).then(function () {
      if (HZ.asobiHito && window.OBRA_avatar2) { try { HITO = HZ.asobiHito.tsukuru(T, ROOT, D['人'], { sp: H.hinshitsu === 'sp', hi: D['火'], y: function (x, z, y) { return HZ.aruku.floorAt(x, z, y == null ? g(x, z) + 0.3 : y); } }); HZ.aruku.tasu(HITO.atari); } catch (e) { console.error('初詣の人', e); } }
      if (HZ.asobiHi) { try { HI = HZ.asobiHi.tsukuru(T, ROOT, { sp: H.hinshitsu === 'sp', x: D['火'].x, y: g(D['火'].x, D['火'].z), z: D['火'].z }); } catch (e) { console.error('動く炎', e); } }
      jikan(); (HZ.jikanHooks = HZ.jikanHooks || []).push(jikan);
      H.dirty(); A.ready = true;
    }).catch(function (e) { console.error('asobi', e); });
  };
  function jikan(t) { if (HITO) HITO.jikan(typeof t === 'string' ? t : H.time()); if (H) H.dirty(); }
  function tobu(S) { var tx = S['見る'][0], tz = S['見る'][1]; H.tobu(S.x, S.z, mukiYaw(S.x, S.z, tx, tz), HZ.aruku.floorAt(S.x, S.z, g(S.x, S.z) + 0.6), S['上下'] == null ? 0.02 : S['上下'], S['名前']); }
  A.tobu = function (id) { var ok = false; D['行き先'].forEach(function (S) { if (S.id === id) { tobu(S); ok = true; } }); return ok; };
  function ikisaki() {
    var box = document.getElementById('spots'), menu = document.getElementById('menu'); if (!box) return;
    var first = box.firstChild;
    D['行き先'].forEach(function (S) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = '🎍 ' + S['名前']; b.setAttribute('data-shougatsu', S.id);
      b.addEventListener('click', function () { tobu(S); menu.hidden = true; document.getElementById('menuBtn').setAttribute('aria-expanded', 'false'); });
      box.insertBefore(b, first);
    });
  }
  function P(id) { for (var i = 0; i < D['場所'].length; i++) if (D['場所'][i].id === id) return D['場所'][i]; return null; }
  A.hiraku = function (id) {
    var m = P(id); if (!m || akeru) return Promise.resolve(false);
    akeru = true; BTN.hidden = true; FUKI.style.opacity = 0; document.getElementById('menu').hidden = true;
    var fs = ['asobi/kit.js'].concat(m['読む'] || []).filter(function (f) { return !yonda[f]; });
    return HZ.sekkei.scripts(fs).then(function () {
      fs.forEach(function (f) { yonda[f] = 1; });
      var f = HZ.asobiMono && HZ.asobiMono[m['中身'] || m.id]; if (!f) throw new Error('遊びが読めない: ' + id);
      H.tomeru(true);
      f({ m: m, D: D, host: A, tojita: function (tsugi) { akeru = false; H.tomeru(false); near = null; if (typeof tsugi === 'string') A.tobu(tsugi) || A.hiraku(tsugi); } });
      return true;
    }).catch(function (e) { console.error(e); akeru = false; H.tomeru(false); H.hint('読みこめませんでした。もう一度どうぞ'); return false; });
  };
  A.akeru = function () { return akeru; };
  var EMA_W = 256, EMA_H = 192, EMA_MAX = 12;
  A.emaE = function (gc, e, x, y, w, h) { emaE(gc, e, x, y, w, h); };
  function moji1(s) { var o = [], i = 0; while (i < s.length) { var c = s.charCodeAt(i), n = (c >= 0xd800 && c < 0xdc00) ? 2 : 1; o.push(s.substr(i, n)); i += n; } return o; }
  A.tategaki = function (gc, s, x, y, w, h, max, col, font) {
    var L = (HZ.asobiKit ? HZ.asobiKit.moji(s) : moji1(s)).filter(function (c) { return c !== '\n' && c !== '\r'; }), n = L.length; if (!n) return 0;
    var px = max; while (px > 8) { var pr = Math.floor(h / (px * 1.08)); if (pr > 0 && Math.ceil(n / pr) * px * 1.3 <= w) break; px -= 1; }
    var per = Math.max(1, Math.floor(h / (px * 1.08))), cols = Math.ceil(n / per), x0 = x + w / 2 + (cols - 1) * px * 0.65;
    gc.font = '700 ' + px + 'px ' + (font || '"Hiragino Mincho ProN","Yu Mincho",serif'); gc.textAlign = 'center'; gc.textBaseline = 'middle'; gc.fillStyle = col;
    for (var i = 0, col = 0, row = 0; i < n; i++) {
      var c = L[i]; if (!row && /[ \u3000]/.test(c)) continue;
      var cx = x0 - col * px * 1.3, cy = y + (row + 0.5) * px * 1.08; if (++row >= per) { row = 0; col++; }
      if (/[ー〜～…‥\-―—=＝:：;；()（）「」『』\[\]［］【】<>＜＞{}|~]/.test(c)) { gc.save(); gc.translate(cx, cy); gc.rotate(Math.PI / 2); gc.fillText(c, 0, 0); gc.restore(); }
      else if (/[、。，．]/.test(c)) gc.fillText(c, cx + px * 0.55, cy - px * 0.5);
      else if (/[ぁぃぅぇぉっゃゅょァィゥェォッャュョ]/.test(c)) gc.fillText(c, cx + px * 0.1, cy - px * 0.1);
      else gc.fillText(c, cx, cy, px * 1.2);
    }
    return px;
  };
  function emaE(gc, e, x, y, w, h) {
    gc.save(); gc.translate(x, y); gc.beginPath(); gc.moveTo(0, h * 0.24); gc.lineTo(w / 2, 0); gc.lineTo(w, h * 0.24); gc.lineTo(w, h); gc.lineTo(0, h); gc.closePath(); gc.clip();
    var gr = gc.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#e6cd9e'); gr.addColorStop(0.5, '#efdbb0'); gr.addColorStop(1, '#dfc290'); gc.fillStyle = gr; gc.fillRect(0, 0, w, h);
    gc.strokeStyle = 'rgba(150,105,50,.28)'; gc.lineWidth = Math.max(1, w / 200); for (var i = 0; i < 9; i++) { var yy = h * (0.08 + i * 0.11); gc.beginPath(); gc.moveTo(0, yy); gc.bezierCurveTo(w * 0.3, yy - h * 0.03, w * 0.6, yy + h * 0.04, w, yy - h * 0.01); gc.stroke(); }
    gc.strokeStyle = '#8a5f30'; gc.lineWidth = w * 0.035; gc.beginPath(); gc.moveTo(0, h * 0.24); gc.lineTo(w / 2, 0); gc.lineTo(w, h * 0.24); gc.lineTo(w, h); gc.lineTo(0, h); gc.closePath(); gc.stroke();
    E_E[(e.e | 0) % E_E.length](gc, w * 0.215, h * 0.6, w * 0.13);
    A.tategaki(gc, e.t || '', w * 0.38, h * 0.26, w * 0.56, h * 0.66, h * 0.135, '#2a1f1a');
    gc.fillStyle = '#5a3a1c'; gc.beginPath(); gc.arc(w / 2, h * 0.11, w * 0.014, 0, 7); gc.fill();
    gc.restore();
  }
  function maru(gc, x, y, a, b, c) { gc.fillStyle = c; gc.beginPath(); gc.ellipse(x, y, a, b == null ? a : b, 0, 0, 7); gc.fill(); }
  var E_E = [
    function (gc, x, y, r) {
      var i; gc.fillStyle = '#5a4638'; gc.fillRect(x - r * 0.5, y + r * 0.5, r * 0.2, r * 0.6); gc.fillRect(x + r * 0.35, y + r * 0.5, r * 0.2, r * 0.6);
      for (i = 0; i < 9; i++) { var a = i / 9 * 6.283; maru(gc, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.42, r * 0.34, r * 0.34, '#fffaf0'); } maru(gc, x, y, r * 0.75, r * 0.55, '#fffaf0');
      maru(gc, x - r * 0.72, y - r * 0.35, r * 0.33, r * 0.42, '#6a5242'); maru(gc, x - r * 1.05, y - r * 0.6, r * 0.22, r * 0.11, '#6a5242'); maru(gc, x - r * 0.42, y - r * 0.62, r * 0.22, r * 0.11, '#6a5242'); maru(gc, x - r * 0.72, y - r * 0.75, r * 0.26, r * 0.18, '#fffaf0');
      maru(gc, x - r * 0.84, y - r * 0.36, r * 0.06, r * 0.08, '#fff'); maru(gc, x - r * 0.6, y - r * 0.36, r * 0.06, r * 0.08, '#fff');
    },
    function (gc, x, y, r) {
      maru(gc, x, y, r * 0.95, r * 1.02, '#c8352e'); maru(gc, x, y - r * 0.18, r * 0.62, r * 0.5, '#f9ead2'); maru(gc, x - r * 0.25, y - r * 0.2, r * 0.17, r * 0.17, '#fff'); maru(gc, x + r * 0.25, y - r * 0.2, r * 0.17, r * 0.17, '#fff'); maru(gc, x - r * 0.25, y - r * 0.2, r * 0.09, r * 0.09, '#221a18'); maru(gc, x + r * 0.25, y - r * 0.2, r * 0.09, r * 0.09, '#221a18');
      gc.strokeStyle = '#221a18'; gc.lineWidth = r * 0.12; gc.lineCap = 'round'; gc.beginPath(); gc.moveTo(x - r * 0.45, y - r * 0.42); gc.quadraticCurveTo(x - r * 0.25, y - r * 0.6, x - r * 0.08, y - r * 0.42); gc.moveTo(x + r * 0.45, y - r * 0.42); gc.quadraticCurveTo(x + r * 0.25, y - r * 0.6, x + r * 0.08, y - r * 0.42); gc.stroke();
      gc.strokeStyle = '#e8b83a'; gc.lineWidth = r * 0.09; gc.beginPath(); gc.arc(x, y + r * 0.45, r * 0.32, 0.3, 2.84); gc.stroke();
    },
    function (gc, x, y, r) {
      maru(gc, x + r * 0.35, y - r * 0.55, r * 0.42, r * 0.42, '#d4402e'); gc.fillStyle = '#3f6fa8'; gc.beginPath(); gc.moveTo(x - r * 1.05, y + r * 0.7); gc.quadraticCurveTo(x - r * 0.35, y + r * 0.1, x - r * 0.2, y - r * 0.5); gc.lineTo(x + r * 0.2, y - r * 0.5); gc.quadraticCurveTo(x + r * 0.35, y + r * 0.1, x + r * 1.05, y + r * 0.7); gc.fill();
      gc.fillStyle = '#fffaf0'; gc.beginPath(); gc.moveTo(x - r * 0.2, y - r * 0.5); gc.lineTo(x + r * 0.2, y - r * 0.5); gc.lineTo(x + r * 0.34, y - r * 0.08); gc.lineTo(x + r * 0.16, y - r * 0.2); gc.lineTo(x, y + r * 0.02); gc.lineTo(x - r * 0.15, y - r * 0.2); gc.lineTo(x - r * 0.34, y - r * 0.08); gc.fill();
    },
    function (gc, x, y, r) {
      [[-0.35, -0.3, 0.62], [0.45, 0.3, 0.5]].forEach(function (q) { var cx = x + q[0] * r, cy = y + q[1] * r, R = r * q[2]; for (var i = 0; i < 5; i++) { var a = i / 5 * 6.283; maru(gc, cx + Math.sin(a) * R * 0.55, cy - Math.cos(a) * R * 0.55, R * 0.45, R * 0.45, '#d8455a'); } maru(gc, cx, cy, R * 0.2, R * 0.2, '#f7d774'); });
    }
  ];
  A.emaEn = E_E.length;
  function emaKakeru() {
    if (emaM) { ROOT.remove(emaM); emaM.geometry.dispose(); emaM.material.map.dispose(); emaM.material.dispose(); emaM = null; }
    var L = emaYomu().slice(-EMA_MAX), K = D['絵馬掛け'], n = L.length; if (!n) { if (H) H.dirty(); return; }
    var CO = Math.min(4, n), RO = Math.ceil(n / CO), cv = document.createElement('canvas'); cv.width = CO * EMA_W; cv.height = RO * EMA_H; var gc = cv.getContext('2d'); gc.fillStyle = '#e6cd9e'; gc.fillRect(0, 0, cv.width, cv.height);
    var p = [], u = [], nn = [], idx = [], a = (K['向き'] || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), w = 0.26, h = w * EMA_H / EMA_W;
    function wp(lx, ly, lz) { return [K.x + lx * ca + lz * sa, K['地面'] + ly, K.z - lx * sa + lz * ca]; }
    L.forEach(function (e, i) {
      var cx = (i % CO) * EMA_W, cy = Math.floor(i / CO) * EMA_H; emaE(gc, e, cx, cy, EMA_W, EMA_H);
      var row = i % 3, col = Math.floor(i / 3), lx = -K['長さ'] / 2 + 0.42 + col * 0.5 + (row === 1 ? 0.12 : 0), ty = [1.7, 1.37, 1.04][row], dz = 0.1 + (i % 2) * 0.012, kt = ((i * 37) % 7 - 3) * 0.018;
      var pts = [[0, 0], [w / 2, -h * 0.24], [w / 2, -h], [-w / 2, -h], [-w / 2, -h * 0.24]], b = p.length / 3;
      pts.forEach(function (q) { var X = q[0] * Math.cos(kt) - q[1] * Math.sin(kt), Y = q[0] * Math.sin(kt) + q[1] * Math.cos(kt), W = wp(lx + X, ty + Y, dz - q[1] * 0.12); p.push(W[0], W[1], W[2]); nn.push(sa, 0.1, ca); u.push((cx + 1 + (q[0] / w + 0.5) * (EMA_W - 2)) / cv.width, 1 - (cy + 1 + (-q[1] / h) * (EMA_H - 2)) / cv.height); });
      idx.push(b, b + 4, b + 1, b + 1, b + 4, b + 3, b + 1, b + 3, b + 2);
    });
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); geo.setIndex(idx);
    var tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4;
    HZ.hikari.attr(geo, 8);
    var mt = HZ.hikari.patch(new T.MeshLambertMaterial({ map: tx, side: T.DoubleSide })); mt.emissive = new T.Color('#ffffff'); mt.emissiveMap = tx; mt.emissiveIntensity = 0.16;
    emaM = new T.Mesh(geo, mt); emaM.name = '自分の絵馬'; emaM.frustumCulled = true; ROOT.add(emaM); if (H) H.dirty();
  }
  function emaYomu() { try { var a = JSON.parse(localStorage.getItem('hz_shougatsu_ema') || '[]'); return Array.isArray(a) ? a.filter(function (e) { return e && typeof e.t === 'string'; }) : []; } catch (e) { return []; } }
  A.ema = { yomu: emaYomu, kaku: function (L) { try { localStorage.setItem('hz_shougatsu_ema', JSON.stringify(L.slice(-40))); } catch (e) { } emaKakeru(); } };
  function musubiYomu() { try { var a = JSON.parse(localStorage.getItem('hz_shougatsu_musubi') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function musubu() {
    if (musubiM) { ROOT.remove(musubiM); musubiM.geometry.dispose(); musubiM.material.dispose(); musubiM = null; }
    var n = Math.min(60, musubiYomu().length), K = D['結び所']; if (!n) return;
    var p = [], c = [], nn = [], a = K['向き'] * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), C1 = new T.Color('#fffdf6'), C2 = new T.Color('#d8483a');
    function box(lx, ly, lz, sx, sy, sz, rz, cl) {
      var F = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]];
      F.forEach(function (f) { var ux = f[2] ? [1, 0, 0] : f[0] ? [0, 0, 1] : [1, 0, 0], v = f[1] ? [0, 0, 1] : [0, 1, 0]; [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(function (q) {
        var X = (f[0] + ux[0] * q[0] + v[0] * q[1]) * sx / 2, Y = (f[1] + ux[1] * q[0] + v[1] * q[1]) * sy / 2, Z = (f[2] + ux[2] * q[0] + v[2] * q[1]) * sz / 2, x2 = X * Math.cos(rz) - Y * Math.sin(rz) + lx, y2 = X * Math.sin(rz) + Y * Math.cos(rz) + ly, z2 = Z + lz;
        p.push(K.x + x2 * ca + z2 * sa, K['地面'] + y2, K.z - x2 * sa + z2 * ca); nn.push(f[0] * ca + f[2] * sa, f[1], -f[0] * sa + f[2] * ca); c.push(cl.r, cl.g, cl.b); }); });
    }
    for (var i = 0; i < n; i++) { var ry = [1.4, 1.1, 1.25, 0.95, 1.55, 0.8][i % 6], lx = -K['長さ'] / 2 + 0.2 + ((i * 0.618) % 1) * (K['長さ'] - 0.4); box(lx, ry, 0.045, 0.05, 0.06, 0.04, 0, C1); box(lx + 0.03, ry - 0.075, 0.05, 0.03, 0.13, 0.008, 0.35, C1); box(lx - 0.03, ry - 0.07, 0.05, 0.03, 0.12, 0.008, -0.35, C1); box(lx, ry, 0.047, 0.018, 0.064, 0.042, 0, C2); }
    var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(c, 3)); HZ.hikari.attr(geo, 8); geo.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2));
    musubiM = new T.Mesh(geo, HZ.hikari.patch(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }))); musubiM.name = '結んだおみくじ'; ROOT.add(musubiM); if (H) H.dirty();
  }
  A.musubi = { yomu: musubiYomu, fueru: function (no) { var L = musubiYomu(); L.push(no); try { localStorage.setItem('hz_shougatsu_musubi', JSON.stringify(L.slice(-200))); } catch (e) { } musubu(); } };
  var _v = null, fukiH = null, fukiT = 0;
  function tick(dt, view) {
    TT += dt; var p = HZ.aruku.pos(), redraw = false, walk = view === 'walk';
    var best = null, bd = 1e9;
    if (walk && !akeru) D['場所'].forEach(function (m) { var d = Math.hypot(p.x - m.x, p.z - m.z); if (d < (m['近さ'] || 2) && Math.abs(p.foot - (m['地面'] == null ? p.foot : m['地面'])) < 2.5 && d / (m['近さ'] || 2) < bd) { bd = d / (m['近さ'] || 2); best = m; } });
    if (best !== near) { near = best; if (near) BTN.textContent = near['ボタン']; }
    var hide = !near || akeru || !document.getElementById('menu').hidden || !document.getElementById('intro').hidden; if (BTN.hidden !== hide) BTN.hidden = hide;
    if (HITO) {
      var c = H.camera.position, d = Math.hypot(c.x - D['火'].x, c.z - D['火'].z), vis = d < 95; HITO.miseru(vis); if (HI) HI.miseru(vis);
      if (vis) { acc += dt; var it = H.hinshitsu === 'sp' ? 0.066 : 0.033; if (d > 45) it *= 2.5; if (acc >= it) { HITO.ugoku(TT); if (HI) HI.ugoku(TT); acc = 0; redraw = true; } }
      var hb = null, hd = 2.6; if (walk && !akeru) HITO.list.forEach(function (h) { if (!h.koto || !h.koto.length) return; var q = Math.hypot(p.x - h.x, p.z - h.z); if (q < hd) { hd = q; hb = h; } });
      if (hb !== fukiH) { fukiH = hb; fukiT = 0; if (hb) { FUKI.firstChild.textContent = hb.koto[hb.kn = ((hb.kn == null ? -1 : hb.kn) + 1) % hb.koto.length]; } }
      if (fukiH) {
        fukiT += dt; if (!_v) _v = new T.Vector3(); _v.set(fukiH.x, fukiH.y + fukiH.top + 0.12, fukiH.z).project(H.camera);
        var ok = fukiT < 6 && _v.z > -1 && _v.z < 1 && Math.abs(_v.x) < 1.1 && !(camUshiro(fukiH));
        if (ok) { var W = window.innerWidth, Hh = window.innerHeight, fw = FUKI.offsetWidth, fh = FUKI.offsetHeight, x = (_v.x + 1) / 2 * W, y = (1 - _v.y) / 2 * Hh, L = Math.max(8, Math.min(W - fw - 8, x - fw / 2)), Y = Math.max(70, Math.min(Hh - 330, y - fh - 14)); FUKI.style.transform = 'translate(' + Math.round(L) + 'px,' + Math.round(Y) + 'px)'; FUKI.lastChild.style.left = Math.max(16, Math.min(fw - 16, x - L)) + 'px'; }
        FUKI.style.opacity = ok ? 1 : 0;
      } else FUKI.style.opacity = 0;
    }
    return redraw;
  }
  function camUshiro(h) { var f = new T.Vector3(); H.camera.getWorldDirection(f); return (h.x - H.camera.position.x) * f.x + (h.z - H.camera.position.z) * f.z < 0; }
  A.info = function () { return { ready: A.ready, near: near ? near.id : null, btn: BTN && !BTN.hidden ? BTN.textContent : null, akeru: akeru, ema3D: emaM ? emaM.geometry.attributes.position.count / 5 : 0, musubi3D: musubiM ? Math.min(60, musubiYomu().length) : 0, hito: HITO ? HITO.list.length : 0, hitoTris: HITO ? HITO.tris : 0, fuki: FUKI && FUKI.style.opacity > 0 ? FUKI.firstChild.textContent : null }; };
  A.hi = function () { return HI; };
  A.hito = function () { return HITO; };
})();
