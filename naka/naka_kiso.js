(function () {
  'use strict';
  var HZ = window.HZ = window.HZ || {};
  var N = HZ.naka = HZ.naka || {};
  N.heya = N.heya || {};
  N.JIKAN = ['asa', 'hiru', 'yuugata', 'tasogare', 'yoru'];
  N.JIKAN_JA = { asa: '朝', hiru: '昼', yuugata: '夕方', tasogare: 'たそがれ', yoru: '夜' };
  N.JBIT = { asa: 1, hiru: 2, yuugata: 4, tasogare: 8, yoru: 16 };
  N.ZEN = 31;
  N.j = function () {
    var m = 0; for (var i = 0; i < arguments.length; i++) m += N.JBIT[arguments[i]] || 0; return m;
  };
  N.FONT = '"Hiragino Maru Gothic ProN","Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif';
  N.KAGE_IRO = '#3b3466';
  N.FONT_TE = '"Hiragino Maru Gothic ProN","Klee","Hiragino Sans",sans-serif';
  N.rgb = function (c) {
    if (typeof c !== 'string') return c;
    if (c.charAt(0) === 'r') { var m = c.match(/[\d.]+/g); return [m[0] / 255, m[1] / 255, m[2] / 255]; }
    var n = parseInt(c.slice(1), 16);
    return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  };
  N.rand = function (seed) {
    var a = seed | 0;
    return function () { a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  };
  N.saibu = function (o) {
    if (o && o.saibu != null) return o.saibu | 0;
    var h = window.HZ && window.HZ.hinshitsu;
    return (h && h.dan && h.dan['細部']) | 0;
  };
  function Atlas(w, h) {
    this.S = w || 2048; this.SH = h || this.S;
    this.cv = document.createElement('canvas');
    this.cv.width = this.S; this.cv.height = this.SH;
    this.g = this.cv.getContext('2d');
    this.g.fillStyle = '#ffffff'; this.g.fillRect(0, 0, this.S, this.SH);
    this.r = {};
    this.x = 0; this.y = 0; this.rowH = 0; this.P = 8;
    this.tmp = document.createElement('canvas');
  }
  Atlas.prototype.add = function (name, w, h, draw, m, nowrap) {
    var P = this.P, S = this.S, SH = this.SH;
    if (this.x + w + P * 2 > S) { this.x = 0; this.y += this.rowH; this.rowH = 0; }
    if (this.kimatta) console.warn('模様は形を作る前に描く:', name);
    if (this.y + h + P * 2 > SH) { console.warn('模様の板がいっぱい:', name); return; }
    var x0 = this.x + P, y0 = this.y + P;
    var t = this.tmp; t.width = w; t.height = h;
    var tg = t.getContext('2d'); tg.clearRect(0, 0, w, h); tg.save(); draw(tg, w, h); tg.restore();
    var g = this.g;
    g.save(); g.beginPath(); g.rect(x0 - P, y0 - P, w + P * 2, h + P * 2); g.clip();
    g.clearRect(x0 - P, y0 - P, w + P * 2, h + P * 2);
    if (nowrap) {
      g.drawImage(t, 0, 0, w, 1, x0, y0 - P, w, P); g.drawImage(t, 0, h - 1, w, 1, x0, y0 + h, w, P);
      g.drawImage(t, 0, 0, 1, h, x0 - P, y0, P, h); g.drawImage(t, w - 1, 0, 1, h, x0 + w, y0, P, h);
      g.drawImage(t, x0 - x0, 0, 1, 1, x0 - P, y0 - P, P, P);
      g.drawImage(t, x0, y0);
    } else {
      for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) g.drawImage(t, x0 + i * w, y0 + j * h);
    }
    g.restore();
    this.x += w + P * 2; this.rowH = Math.max(this.rowH, h + P * 2);
    var mm = m == null ? 1 : m;
    this.r[name] = { rect: [x0 / S, 1 - (y0 + h) / SH, w / S, h / SH], m: typeof mm === 'number' ? [mm, mm] : mm };
  };
  Atlas.prototype.get = function (name) { if (!this.kimatta) this.kakutei(); return this.r[name] || this.r.shiro; };
  Atlas.prototype.kakutei = function () {
    this.kimatta = true;
    var used = Math.ceil((this.y + this.rowH) / 64) * 64, SH = this.SH;
    if (used >= SH || used < 64) return;
    var cv = document.createElement('canvas'); cv.width = this.S; cv.height = used;
    cv.getContext('2d').drawImage(this.cv, 0, 0);
    for (var k in this.r) { var R = this.r[k].rect; R[1] = (R[1] * SH - SH + used) / used; R[3] = R[3] * SH / used; }
    this.cv.width = 1; this.cv.height = 1;
    this.cv = cv; this.g = cv.getContext('2d'); this.SH = used;
    this.tmp.width = 1; this.tmp.height = 1;
  };
  N.Atlas = Atlas;
  var E = N.e = {};
  E.fill = function (g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); };
  E.tsubu = function (g, w, h, n, c, a, s, seed) {
    var R = N.rand(seed || 7); g.fillStyle = c; g.globalAlpha = a;
    for (var i = 0; i < n; i++) g.fillRect(R() * w, R() * h, s || 1, s || 1);
    g.globalAlpha = 1;
  };
  E.mokume = function (g, w, h, o) {
    var R = N.rand(o.seed || 3), n = o.ita || 1, base = N.rgb(o.iro), dk = o.koi || 'rgba(90,55,30,0.18)';
    var len = o.yoko ? w : h, wid = (o.yoko ? h : w) / n;
    for (var i = 0; i < n; i++) {
      var k = 0.92 + R() * 0.14;
      g.fillStyle = 'rgb(' + Math.min(255, base[0] * 255 * k | 0) + ',' + Math.min(255, base[1] * 255 * k | 0) + ',' + Math.min(255, base[2] * 255 * k | 0) + ')';
      if (o.yoko) g.fillRect(0, i * wid, w, wid); else g.fillRect(i * wid, 0, wid, h);
      g.strokeStyle = dk; g.lineWidth = 1;
      for (var s = 0; s < 7; s++) {
        var off = R() * wid, amp = 1 + R() * 3, ph = R() * 6;
        g.globalAlpha = 0.25 + R() * 0.45; g.beginPath();
        for (var t = 0; t <= len; t += 6) {
          var q = off + Math.sin(t / len * Math.PI * 2 * (1 + (s % 3)) + ph) * amp;
          if (o.yoko) { if (t === 0) g.moveTo(t, i * wid + q); else g.lineTo(t, i * wid + q); }
          else { if (t === 0) g.moveTo(i * wid + q, t); else g.lineTo(i * wid + q, t); }
        }
        g.stroke();
      }
      g.globalAlpha = 1;
      if (n > 1) { g.fillStyle = 'rgba(70,45,25,0.35)'; if (o.yoko) g.fillRect(0, i * wid, w, 1.5); else g.fillRect(i * wid, 0, 1.5, h); }
      if (o.tsugime) { var jt = R() * len; g.fillStyle = 'rgba(70,45,25,0.3)'; if (o.yoko) g.fillRect(jt, i * wid, 1.5, wid); else g.fillRect(i * wid, jt, wid, 1.5); }
    }
  };
  E.tile = function (g, w, h, nx, ny, iro, me, yuragi, seed) {
    var R = N.rand(seed || 5), b = N.rgb(iro), tw = w / nx, th = h / ny;
    g.fillStyle = me; g.fillRect(0, 0, w, h);
    for (var i = 0; i < nx; i++) for (var j = 0; j < ny; j++) {
      var k = 1 + (R() - 0.5) * (yuragi || 0.06);
      g.fillStyle = 'rgb(' + Math.min(255, b[0] * 255 * k | 0) + ',' + Math.min(255, b[1] * 255 * k | 0) + ',' + Math.min(255, b[2] * 255 * k | 0) + ')';
      g.fillRect(i * tw + 1.5, j * th + 1.5, tw - 3, th - 3);
      g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(i * tw + 2, j * th + 2, tw - 4, 2);
    }
  };
  E.ji = function (g, s, x, y, px, c, o) {
    o = o || {};
    g.font = (o.w || 700) + ' ' + px + 'px ' + (o.font || N.FONT);
    g.fillStyle = c; g.textAlign = o.align || 'left'; g.textBaseline = o.base || 'alphabetic';
    if (o.max) g.fillText(s, x, y, o.max); else g.fillText(s, x, y);
  };
  E.TEJI_FONT = { te: '"Klee","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif', maru: N.FONT, min: '"Hiragino Mincho ProN","YuMincho","Hiragino Sans",serif' };
  E.teji = function (g, s, x, y, px, c, o) {
    o = o || {}; s = String(s);
    var fam = E.TEJI_FONT[o.font || 'te'] || o.font, wt = o.w || (o.font === 'min' ? 600 : o.font === 'maru' ? 700 : 600);
    var sd = o.seed || 1; for (var q = 0; q < s.length; q++) sd = (sd * 31 + s.charCodeAt(q)) % 233280;
    var rn = function () { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; };
    var kata = o.kata == null ? 0.05 : o.kata, yure = o.yure == null ? 0.06 : o.yure, sx = o.sx || 1;
    var ch = Array.from ? Array.from(s) : s.split(''), i;
    g.save(); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (o.futo) { g.strokeStyle = c; g.lineWidth = o.futo; g.lineJoin = 'round'; }
    var put = function (t) { if (o.futo) g.strokeText(t, 0, 0); g.fillText(t, 0, 0); };
    if (o.tate) {
      var step = px * 1.04, yy = y + px / 2;
      for (i = 0; i < ch.length; i++) {
        if (ch[i] === ' ' || ch[i] === '　') { yy += step * 0.5; continue; }
        var f2 = px * (1 + (rn() - 0.5) * yure);
        var ko = 'ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ'.indexOf(ch[i]) >= 0;
        g.save(); g.translate(x + (ko ? px * 0.17 * sx : 0), yy - (ko ? px * 0.17 : 0)); g.scale(sx, 1); g.rotate((rn() - 0.5) * kata * 2 + (ch[i] === 'ー' || ch[i] === '〜' ? Math.PI / 2 : 0));
        g.font = wt + ' ' + f2.toFixed(1) + 'px ' + fam; put(ch[i]); g.restore();
        yy += step;
      }
      g.restore(); return;
    }
    g.font = wt + ' ' + px + 'px ' + fam;
    var ws = [], tot = 0; for (i = 0; i < ch.length; i++) { ws.push(g.measureText(ch[i]).width * sx); tot += ws[i]; }
    var k = o.max && tot > o.max ? o.max / tot : 1, x0 = (o.align === 'center' ? x - tot * k / 2 : o.align === 'right' ? x - tot * k : x);
    for (i = 0; i < ch.length; i++) {
      var cx = x0 + ws[i] * k / 2;
      if (ch[i] !== ' ' && ch[i] !== '　') {
        var f3 = px * k * (1 + (rn() - 0.5) * yure);
        g.save(); g.translate(cx, y + (rn() - 0.5) * px * 0.06); g.scale(sx, 1); g.rotate((rn() - 0.5) * kata * 2);
        g.font = wt + ' ' + f3.toFixed(1) + 'px ' + fam; put(ch[i]); g.restore();
      }
      x0 += ws[i] * k;
    }
    g.restore();
  };
  E.kadomaru = function (g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
  };
  E.maru = function (g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
  E.boketa = function (g, w, h, c0) {
    var gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, c0); gr.addColorStop(0.55, c0.replace(/[\d.]+\)$/, '0.55)')); gr.addColorStop(1, c0.replace(/[\d.]+\)$/, '0)'));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  };
  N.kihonMoyou = function (A) {
    A.add('shiro', 32, 32, function (g, w, h) { E.fill(g, '#ffffff', 0, 0, w, h); }, 1);
    A.add('kage', 64, 64, function (g, w, h) {
      var gr = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
      gr.addColorStop(0, 'rgba(0,0,0,0.85)'); gr.addColorStop(0.45, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }, 1, true);
    A.add('kage_kaku', 64, 64, function (g, w, h) {
      for (var i = 0; i < 16; i++) { g.fillStyle = 'rgba(0,0,0,' + (0.07) + ')'; E.kadomaru(g, i * 1.4, i * 1.4, w - i * 2.8, h - i * 2.8, 10); g.fill(); }
    }, 1, true);
    A.add('hikari', 64, 64, function (g, w, h) {
      for (var i = 0; i < 14; i++) { g.fillStyle = 'rgba(255,255,255,0.075)'; E.kadomaru(g, i * 1.6, i * 1.6, w - i * 3.2, h - i * 3.2, 6); g.fill(); }
    }, 1, true);
    A.add('wa', 64, 64, function (g, w, h) { E.boketa(g, w, h, 'rgba(255,255,255,1)'); }, 1, true);
    A.add('kabegami', 128, 128, function (g, w, h) {
      E.fill(g, '#f6f2ea', 0, 0, w, h);
      E.tsubu(g, w, h, 900, '#d9d0c0', 0.35, 1, 11);
      g.strokeStyle = 'rgba(200,190,170,0.12)';
      for (var i = 0; i < w; i += 4) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); }
    }, 0.6);
    A.add('tenjou', 128, 128, function (g, w, h) { E.fill(g, '#fbf9f4', 0, 0, w, h); E.tsubu(g, w, h, 500, '#d8d2c6', 0.3, 1, 13); }, 0.8);
    A.add('ami', 64, 64, function (g, w, h) {
      g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(60,66,72,0.22)'; g.lineWidth = 1;
      for (var i = 0; i < w; i += 4) { g.beginPath(); g.moveTo(i + 0.5, 0); g.lineTo(i + 0.5, h); g.stroke(); g.beginPath(); g.moveTo(0, i + 0.5); g.lineTo(w, i + 0.5); g.stroke(); }
    }, 0.12);
  };
  function Buf() { this.p = []; this.n = []; this.c = []; this.u = []; this.r = []; this.x = []; this.i = []; this.v = 0; }
  Buf.prototype.quad = function (P, nx, ny, nz, U, rect, col, a, e, bit, jm) {
    var b = this.v;
    for (var k = 0; k < 4; k++) {
      this.p.push(P[k][0], P[k][1], P[k][2]); this.n.push(nx, ny, nz);
      var cc = (col[0] && col[0].length) ? col[k] : col;
      this.c.push(cc[0], cc[1], cc[2], a); this.u.push(U[k][0], U[k][1]);
      this.r.push(rect[0], rect[1], rect[2], rect[3]); this.x.push(e, bit, jm);
    }
    this.i.push(b, b + 1, b + 2, b, b + 2, b + 3); this.v += 4;
  };
  Buf.prototype.tri = function (P, Nn, U, rect, col, a, e, bit, jm) {
    var b = this.v;
    for (var k = 0; k < P.length; k++) {
      this.p.push(P[k][0], P[k][1], P[k][2]); this.n.push(Nn[k][0], Nn[k][1], Nn[k][2]);
      var cc = col[k] && col[k].length ? col[k] : col;
      this.c.push(cc[0], cc[1], cc[2], a); this.u.push(U[k][0], U[k][1]);
      this.r.push(rect[0], rect[1], rect[2], rect[3]); this.x.push(e, bit, jm);
      this.i.push(b + k);
    }
    this.v += P.length;
  };
  Buf.prototype.geo = function () {
    if (!this.v) return null;
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('aC', new THREE.Float32BufferAttribute(this.c, 4));
    g.setAttribute('aUV', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('aR', new THREE.Float32BufferAttribute(this.r, 4));
    g.setAttribute('aX', new THREE.Float32BufferAttribute(this.x, 3));
    g.setIndex(this.v > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1));
    g.computeBoundingSphere();
    return g;
  };
  var _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _eu = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _nm = new THREE.Matrix3();
  function KawariHyou() { this.names = []; }
  KawariHyou.prototype.bit = function (name) {
    if (!name) return 0;
    var i = this.names.indexOf(name); if (i < 0) { i = this.names.length; this.names.push(name); }
    if (i > 17) { console.warn('差しかえが多すぎる:', name); return 0; }
    return Math.pow(2, i);
  };
  N.KawariHyou = KawariHyou;
  function Kumi(A, bit, name, kw) {
    this.A = A; this.bit = bit || 1; this.name = name || '';
    this.b = { op: new Buf(), tr: new Buf(), add: new Buf() };
    this.sen = [];
    this.jm = N.ZEN;
    this.kw = kw || new KawariHyou(); this.kb = 0;
    this.kado = 0;
  }
  Kumi.prototype.toki = function (jm) { this.jm = jm == null ? N.ZEN : jm; return this; };
  Kumi.prototype.kawari = function (name) { this.kb = this.kw.bit(name); return this; };
  Kumi.prototype.J = function (jm, kw) { var j = jm == null ? this.jm : jm, kb = kw != null ? this.kw.bit(kw) : this.kb; return j + 32 * kb; };
  function mat(x, y, z, o) {
    _eu.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); _q.setFromEuler(_eu); _v.set(x, y, z);
    _m.compose(_v, _q, _s); return _m;
  }
  function tp(M, x, y, z) { var e = M.elements; return [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; }
  function tn(M, x, y, z) { var e = M.elements; var a = e[0] * x + e[4] * y + e[8] * z, b = e[1] * x + e[5] * y + e[9] * z, c = e[2] * x + e[6] * y + e[10] * z; var l = Math.sqrt(a * a + b * b + c * c) || 1; return [a / l, b / l, c / l]; }
  function faceTile(o, f) {
    var t = o.t; if (!t) return 'shiro';
    if (typeof t === 'string') return t;
    return t[f] || (f === 't' || f === 'b' ? t.tb : null) || t.s || 'shiro';
  }
  function faceFit(o, f) { var ft = o.fit; if (!ft) return false; if (ft === true) return true; return ft.indexOf(f) >= 0; }
  function faceCol(o, f) { if (o.fc && o.fc[f]) return N.rgb(o.fc[f]); return null; }
  Kumi.prototype.box = function (x, y, z, w, h, d, o) {
    o = o || {};
    var M = mat(x, y, z, o), hw = w / 2, hd = d / 2;
    var c0 = N.rgb(o.c || '#ffffff'), buf = this.b[o.mat || 'op'], a = o.a == null ? 1 : o.a, e = o.e || 0, jm = this.J(o.jm, o.kawari);
    var sita = o.sita == null ? 0.18 : o.sita;
    var cb = [c0[0] * (1 - sita), c0[1] * (1 - sita), c0[2] * (1 - sita)];
    var kr = o.kado != null ? o.kado : this.kado, mn = Math.min(w, h, d);
    if (kr > 0 && !o.nashi && mn >= 0.02) {
      kr = Math.min(kr, mn * 0.3);
      this._boxKado(M, w, h, d, kr, o, c0, sita, buf, a, e, jm);
      if (o.sen) this.senBox(M, hw, h, hd, o.sen);
      if (o.kage) this.kage(x, z, w * 1.15, d * 1.15, o.ry || 0, o.kage === true ? 0.32 : o.kage, (o.yuka || (this.kageY ? this.kageY(y) : 0)));
      return this;
    }
    var F = {
      f: [[-hw, 0, hd], [hw, 0, hd], [hw, h, hd], [-hw, h, hd], [0, 0, 1], w, h],
      k: [[hw, 0, -hd], [-hw, 0, -hd], [-hw, h, -hd], [hw, h, -hd], [0, 0, -1], w, h],
      r: [[hw, 0, hd], [hw, 0, -hd], [hw, h, -hd], [hw, h, hd], [1, 0, 0], d, h],
      l: [[-hw, 0, -hd], [-hw, 0, hd], [-hw, h, hd], [-hw, h, -hd], [-1, 0, 0], d, h],
      t: [[-hw, h, hd], [hw, h, hd], [hw, h, -hd], [-hw, h, -hd], [0, 1, 0], w, d],
      b: [[-hw, 0, -hd], [hw, 0, -hd], [hw, 0, hd], [-hw, 0, hd], [0, -1, 0], w, d]
    };
    var nashi = o.nashi || '';
    for (var f in F) {
      if (nashi.indexOf(f) >= 0) continue;
      var q = F[f], tn0 = faceTile(o, f), reg = this.A.get(tn0), fit = faceFit(o, f);
      var ts = o.ts ? (typeof o.ts === 'number' ? [o.ts, o.ts] : o.ts) : reg.m;
      var uw = fit ? 1 : q[5] / ts[0], vh = fit ? 1 : q[6] / ts[1];
      var u0 = fit ? 0.002 : (o.u0 || 0), v0 = fit ? 0.002 : (o.v0 || 0);
      if (fit) { uw = 0.996; vh = 0.996; }
      var U = [[u0, v0], [u0 + uw, v0], [u0 + uw, v0 + vh], [u0, v0 + vh]];
      var P = [tp(M, q[0][0], q[0][1], q[0][2]), tp(M, q[1][0], q[1][1], q[1][2]), tp(M, q[2][0], q[2][1], q[2][2]), tp(M, q[3][0], q[3][1], q[3][2])];
      var nn = tn(M, q[4][0], q[4][1], q[4][2]);
      var fc = faceCol(o, f), cf = fc || c0, cbf = fc ? [fc[0] * (1 - sita), fc[1] * (1 - sita), fc[2] * (1 - sita)] : cb;
      var col = (f === 't') ? cf : (f === 'b') ? cbf : [cbf, cbf, cf, cf];
      buf.quad(P, nn[0], nn[1], nn[2], U, reg.rect, col, a, e, this.bit, jm);
    }
    if (o.sen) this.senBox(M, hw, h, hd, o.sen);
    if (o.kage) this.kage(x, z, w * 1.15, d * 1.15, o.ry || 0, o.kage === true ? 0.32 : o.kage, (o.yuka || (this.kageY ? this.kageY(y) : 0)));
    return this;
  };
  Kumi.prototype.senBox = function (M, hw, h, hd, which) {
    var C = [[-hw, 0, -hd], [hw, 0, -hd], [hw, 0, hd], [-hw, 0, hd], [-hw, h, -hd], [hw, h, -hd], [hw, h, hd], [-hw, h, hd]];
    var Ed = which === 'ue' ? [[4, 5], [5, 6], [6, 7], [7, 4], [4, 0], [5, 1], [6, 2], [7, 3]] : [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (var i = 0; i < Ed.length; i++) {
      var a = tp(M, C[Ed[i][0]][0], C[Ed[i][0]][1], C[Ed[i][0]][2]), b = tp(M, C[Ed[i][1]][0], C[Ed[i][1]][1], C[Ed[i][1]][2]);
      this.sen.push(a[0], a[1], a[2], b[0], b[1], b[2]);
    }
  };
  Kumi.prototype._boxKado = function (M, w, h, d, r, o, c0, sita, buf, a, e, jm) {
    var self = this, E3 = [w / 2, h / 2, d / 2], cy = h / 2;
    var NAME = { 'x1': 'r', 'x-1': 'l', 'y1': 't', 'y-1': 'b', 'z1': 'f', 'z-1': 'k' };
    function fcol(f) { return faceCol(o, f) || c0; }
    function shade(c, yl, k) {
      var t = Math.max(0, Math.min(1, yl / h)), s = 1 - sita * (1 - t);
      return [Math.min(1.2, c[0] * s * k), Math.min(1.2, c[1] * s * k), Math.min(1.2, c[2] * s * k)];
    }
    function W(p) { return tp(M, p[0], p[1] + cy, p[2]); }
    function tsuika(P, nl, U, reg, cols, tri) {
      var Pw = P.map(W), nn = tn(M, nl[0], nl[1], nl[2]);
      var e1 = [Pw[1][0] - Pw[0][0], Pw[1][1] - Pw[0][1], Pw[1][2] - Pw[0][2]], e2 = [Pw[2][0] - Pw[0][0], Pw[2][1] - Pw[0][1], Pw[2][2] - Pw[0][2]];
      var cx = e1[1] * e2[2] - e1[2] * e2[1], cyy = e1[2] * e2[0] - e1[0] * e2[2], cz = e1[0] * e2[1] - e1[1] * e2[0];
      if (cx * nn[0] + cyy * nn[1] + cz * nn[2] < 0) { Pw.reverse(); U = U.slice().reverse(); cols = cols.slice().reverse(); }
      if (tri) buf.tri(Pw, [nn, nn, nn], U, reg.rect, cols, a, e, self.bit, jm);
      else buf.quad(Pw, nn[0], nn[1], nn[2], U, reg.rect, cols, a, e, self.bit, jm);
    }
    var F = { f: [2, 1, 0, 1], k: [2, -1, 0, -1], r: [0, 1, 2, -1], l: [0, -1, 2, 1], t: [1, 1, 0, 1], b: [1, -1, 0, 1] };
    var nashi = '';
    for (var f in F) {
      if (nashi.indexOf(f) >= 0) continue;
      var q = F[f], ax = q[0], sg = q[1], hx = q[2], hs = q[3], vx = 3 - ax - hx;
      var vs = (f === 't') ? -1 : 1;
      if (f === 'b') vs = 1;
      var reg = this.A.get(faceTile(o, f)), fit = faceFit(o, f);
      var ts = o.ts ? (typeof o.ts === 'number' ? [o.ts, o.ts] : o.ts) : reg.m;
      var Lh = E3[hx] * 2, Lv = E3[vx] * 2;
      var P = [], U = [], C = [];
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s2) {
        var p = [0, 0, 0];
        p[ax] = sg * E3[ax]; p[hx] = hs * s2[0] * (E3[hx] - r); p[vx] = vs * s2[1] * (E3[vx] - r);
        P.push(p);
        var uu = (s2[0] + 1) / 2, vv = (s2[1] + 1) / 2;
        if (fit) U.push([0.002 + uu * 0.996, 0.002 + vv * 0.996]);
        else U.push([(o.u0 || 0) + (r + uu * (Lh - 2 * r)) / ts[0], (o.v0 || 0) + (r + vv * (Lv - 2 * r)) / ts[1]]);
        C.push(shade(fcol(f), p[1] + cy, 1));
      });
      var nl = [0, 0, 0]; nl[ax] = sg;
      tsuika(P, nl, U, reg, C, false);
    }
    function sideOf(axA, sA, axB, sB) { var c = axA !== 1 ? NAME[(axA === 0 ? 'x' : 'z') + sA] : NAME[(axB === 0 ? 'x' : 'z') + sB]; return c; }
    for (var A = 0; A < 3; A++) for (var B = A + 1; B < 3; B++) {
      var Cx = 3 - A - B;
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) {
        var sA = s[0], sB = s[1];
        var fA = NAME[['x', 'y', 'z'][A] + sA], fB = NAME[['x', 'y', 'z'][B] + sB];
        var side = (A === 1) ? fB : (B === 1) ? fA : fA;
        if (side === 't' || side === 'b') side = fA;
        var reg = self.A.get(faceTile(o, side)), fit = faceFit(o, side);
        var ts = o.ts ? (typeof o.ts === 'number' ? [o.ts, o.ts] : o.ts) : reg.m;
        var L = E3[Cx] * 2 - 2 * r;
        var up = (A === 1 ? sA : B === 1 ? sB : 0);
        var k = up > 0 ? 1.13 : up < 0 ? 0.92 : 1.05;
        var cA = fcol(fA), cB = fcol(fB), cm = [(cA[0] + cB[0]) / 2, (cA[1] + cB[1]) / 2, (cA[2] + cB[2]) / 2];
        var P = [], U, C = [];
        [-1, 1].forEach(function (t) {
          var p1 = [0, 0, 0]; p1[A] = sA * E3[A]; p1[B] = sB * (E3[B] - r); p1[Cx] = t * (E3[Cx] - r); P.push(p1);
        });
        [1, -1].forEach(function (t) {
          var p2 = [0, 0, 0]; p2[A] = sA * (E3[A] - r); p2[B] = sB * E3[B]; p2[Cx] = t * (E3[Cx] - r); P.push(p2);
        });
        if (fit) U = [[0.004, 0.004], [0.004, 0.996], [0.012, 0.996], [0.012, 0.004]];
        else { var lu = L / ts[0], lw = Math.max(r / ts[1], 0.004); U = [[0, 0], [lu, 0], [lu, lw], [0, lw]]; }
        P.forEach(function (p) { C.push(shade(cm, p[1] + cy, k)); });
        var nl = [0, 0, 0]; nl[A] = sA; nl[B] = sB;
        tsuika(P, nl, U, reg, C, false);
      });
    }
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sy) {
        [-1, 1].forEach(function (sz) {
          var s = [sx, sy, sz], P = [], C = [];
          for (var i = 0; i < 3; i++) { var p = [0, 0, 0]; for (var j = 0; j < 3; j++) p[j] = s[j] * (i === j ? E3[j] : E3[j] - r); P.push(p); }
          var side = NAME['x' + sx], reg = self.A.get(faceTile(o, side));
          var k = sy > 0 ? 1.13 : 0.92;
          P.forEach(function (p) { C.push(shade(fcol(side), p[1] + cy, k)); });
          tsuika(P, [sx, sy, sz], [[0.004, 0.004], [0.008, 0.004], [0.008, 0.008]], reg, C, true);
        });
      });
    });
  };
  Kumi.prototype.senLine = function (a, b) { this.sen.push(a[0], a[1], a[2], b[0], b[1], b[2]); return this; };
  Kumi.prototype.men = function (x, y, z, w, h, o) {
    o = o || {};
    var mk = o.muki || 'f', rx = 0, ry = 0;
    if (mk === 'k') ry = Math.PI; else if (mk === 'r') ry = Math.PI / 2; else if (mk === 'l') ry = -Math.PI / 2;
    else if (mk === 'u') rx = -Math.PI / 2; else if (mk === 'd') rx = Math.PI / 2;
    var M = mat(x, y, z, { rx: rx + (o.rx || 0), ry: ry + (o.ry || 0), rz: o.rz || 0 });
    var reg = this.A.get(o.t || 'shiro'), fit = o.fit !== false && (o.fit || !o.ts);
    var ts = o.ts ? (typeof o.ts === 'number' ? [o.ts, o.ts] : o.ts) : reg.m;
    var hw = w / 2, hh = h / 2;
    var U;
    if (o.uv) U = o.uv;
    else if (fit && !o.ts) U = [[0.002, 0.002], [0.998, 0.002], [0.998, 0.998], [0.002, 0.998]];
    else { var uw = w / ts[0], vh = h / ts[1]; U = [[0, 0], [uw, 0], [uw, vh], [0, vh]]; }
    if (o.flipU) U = [U[1], U[0], U[3], U[2]];
    var P = [tp(M, -hw, -hh, 0), tp(M, hw, -hh, 0), tp(M, hw, hh, 0), tp(M, -hw, hh, 0)];
    var nn = tn(M, 0, 0, 1), c0 = N.rgb(o.c || '#ffffff');
    var col = o.cs ? [N.rgb(o.cs[0]), N.rgb(o.cs[1]), N.rgb(o.cs[2]), N.rgb(o.cs[3])] : c0;
    this.b[o.mat || 'op'].quad(P, nn[0], nn[1], nn[2], U, reg.rect, col, o.a == null ? 1 : o.a, o.e || 0, this.bit, this.J(o.jm, o.kawari));
    if (o.sen) { for (var i = 0; i < 4; i++) this.senLine(P[i], P[(i + 1) % 4]); }
    return this;
  };
  Kumi.prototype.tsutsu = function (x, y, z, r, h, o) {
    o = o || {};
    var n = o.n || 12, r2 = o.r2 == null ? r : o.r2, M = mat(x, y, z, o);
    var buf = this.b[o.mat || 'op'], c0 = N.rgb(o.c || '#ffffff'), reg = this.A.get(o.t || 'shiro'), regT = this.A.get(o.tt || o.t || 'shiro');
    var a = o.a == null ? 1 : o.a, e = o.e || 0, jm = this.J(o.jm, o.kawari), sita = o.sita == null ? 0.15 : o.sita;
    var cb = [c0[0] * (1 - sita), c0[1] * (1 - sita), c0[2] * (1 - sita)];
    var slope = (r - r2) / h;
    for (var i = 0; i < n; i++) {
      var a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
      var s0 = Math.sin(a0), c0s = Math.cos(a0), s1 = Math.sin(a1), c1 = Math.cos(a1);
      var P = [tp(M, s0 * r, 0, c0s * r), tp(M, s1 * r, 0, c1 * r), tp(M, s1 * r2, h, c1 * r2), tp(M, s0 * r2, h, c0s * r2)];
      var n0 = tn(M, s0, slope, c0s), n1 = tn(M, s1, slope, c1);
      var U = o.fit ? [[i / n, 0.002], [(i + 1) / n, 0.002], [(i + 1) / n, 0.998], [i / n, 0.998]] : [[i / n * 2, 0], [(i + 1) / n * 2, 0], [(i + 1) / n * 2, 1], [i / n * 2, 1]];
      if (!o.nashiYoko) buf.tri([P[0], P[1], P[2], P[0], P[2], P[3]], [n0, n1, n1, n0, n1, n0], [U[0], U[1], U[2], U[0], U[2], U[3]], reg.rect, [cb, cb, c0, cb, c0, c0], a, e, this.bit, jm);
      if (!o.nashiUe && r2 > 0) {
        var ct = tp(M, 0, h, 0), nu = tn(M, 0, 1, 0);
        buf.tri([ct, P[3], P[2]], [nu, nu, nu], [[0.5, 0.5], [0.5 + s0 * 0.49, 0.5 + c0s * 0.49], [0.5 + s1 * 0.49, 0.5 + c1 * 0.49]], regT.rect, o.ct ? N.rgb(o.ct) : c0, a, o.et == null ? e : o.et, this.bit, jm);
      }
      if (o.sita0) {
        var cb0 = tp(M, 0, 0, 0), nd = tn(M, 0, -1, 0);
        buf.tri([cb0, P[1], P[0]], [nd, nd, nd], [[0.5, 0.5], [0.5, 0.5], [0.5, 0.5]], reg.rect, cb, a, e, this.bit, jm);
      }
    }
    if (o.kage) this.kage(x, z, r * 2.6, r * 2.6, 0, o.kage === true ? 0.3 : o.kage, o.yuka || (this.kageY ? this.kageY(y) : 0), 'kage');
    return this;
  };
  Kumi.prototype.tama = function (x, y, z, rx, ry, rz, o) {
    o = o || {};
    var nu = o.n || 8, nv = Math.max(4, (nu * 0.6) | 0), M = mat(x, y, z, o);
    var buf = this.b[o.mat || 'op'], c0 = N.rgb(o.c || '#ffffff'), reg = this.A.get(o.t || 'shiro'), jm = this.J(o.jm, o.kawari);
    function pt(i, j) { var th = i / nu * Math.PI * 2, ph = j / nv * Math.PI; return [Math.sin(ph) * Math.sin(th), Math.cos(ph), Math.sin(ph) * Math.cos(th)]; }
    for (var i = 0; i < nu; i++) for (var j = 0; j < nv; j++) {
      var q = [pt(i, j + 1), pt(i + 1, j + 1), pt(i + 1, j), pt(i, j)];
      var P = [], Nn = [], C = [];
      for (var k = 0; k < 4; k++) {
        P.push(tp(M, q[k][0] * rx, q[k][1] * ry, q[k][2] * rz)); Nn.push(tn(M, q[k][0] / rx, q[k][1] / ry, q[k][2] / rz));
        var dk = 0.8 + 0.2 * (q[k][1] * 0.5 + 0.5); C.push([c0[0] * dk, c0[1] * dk, c0[2] * dk]);
      }
      var U = [[i / nu, (j + 1) / nv], [(i + 1) / nu, (j + 1) / nv], [(i + 1) / nu, j / nv], [i / nu, j / nv]];
      buf.tri([P[0], P[1], P[2], P[0], P[2], P[3]], [Nn[0], Nn[1], Nn[2], Nn[0], Nn[2], Nn[3]], [U[0], U[1], U[2], U[0], U[2], U[3]], reg.rect, [C[0], C[1], C[2], C[0], C[2], C[3]], o.a == null ? 1 : o.a, o.e || 0, this.bit, jm);
    }
    return this;
  };
  Kumi.prototype.kage = function (x, z, w, d, ry, a, y, t) {
    return this.men(x, (y || 0) + 0.004, z, w, d, { muki: 'u', rz: -(ry || 0), t: t || 'kage_kaku', c: N.KAGE_IRO, a: a == null ? 0.3 : a, mat: 'tr' });
  };
  Kumi.prototype.hizashi = function (P4, col, jm, t) {
    var reg = this.A.get(t || 'hikari'), c = N.rgb(col);
    var e1 = [P4[1][0] - P4[0][0], P4[1][1] - P4[0][1], P4[1][2] - P4[0][2]], e2 = [P4[3][0] - P4[0][0], P4[3][1] - P4[0][1], P4[3][2] - P4[0][2]];
    var nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nz = e1[0] * e2[1] - e1[1] * e2[0], l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    this.b.add.quad(P4, nx / l, ny / l, nz / l, [[0.002, 0.002], [0.998, 0.002], [0.998, 0.998], [0.002, 0.998]], reg.rect, c, 1, 0, this.bit, this.J(jm));
    return this;
  };
  Kumi.prototype.kabe = function (x1, z1, x2, z2, t, h, ana, o) {
    o = o || {};
    var dx = x2 - x1, dz = z2 - z1, L = Math.sqrt(dx * dx + dz * dz), ry = Math.atan2(-dz, dx);
    ana = (ana || []).slice().sort(function (a, b) { return a.s - b.s; });
    var self = this, ux = dx / L, uz = dz / L, by = o.y || 0;
    function seg(s0, s1, y0, y1) {
      if (s1 - s0 < 0.001 || y1 - y0 < 0.001) return;
      var m = (s0 + s1) / 2;
      self.box(x1 + ux * m, y0 + by, z1 + uz * m, s1 - s0, y1 - y0, t, { ry: ry, t: { f: o.t2 || o.t || 'kabegami', k: o.t || 'kabegami', s: o.t || 'kabegami', tb: 'shiro' }, c: o.c || '#ffffff', fc: o.fc, sita: 0, u0: s0 / 0.6, nashi: o.nashi || 'b', jm: o.jm, e: o.e });
    }
    var cur = 0;
    for (var i = 0; i < ana.length; i++) {
      var A = ana[i];
      seg(cur, A.s, 0, h);
      seg(A.s, A.s + A.w, 0, A.y0 || 0);
      seg(A.s, A.s + A.w, A.y1 == null ? h : A.y1, h);
      cur = A.s + A.w;
    }
    seg(cur, L, 0, h);
    if (o.habaki !== false) {
      var hc = o.habaki || '#efe8dc', hb = 0.07;
      var segs = [], c2 = 0;
      for (var j = 0; j < ana.length; j++) { if ((ana[j].y0 || 0) < 0.05) { segs.push([c2, ana[j].s]); c2 = ana[j].s + ana[j].w; } }
      segs.push([c2, L]);
      var nx = -uz, nz = ux;
      for (var k = 0; k < segs.length; k++) {
        var s0 = segs[k][0], s1 = segs[k][1]; if (s1 - s0 < 0.01) continue;
        var mm = (s0 + s1) / 2;
        [1, -1].forEach(function (sg) {
          if (o.habakiKata && o.habakiKata !== sg) return;
          self.box(x1 + ux * mm + nx * sg * (t / 2 + 0.006), by, z1 + uz * mm + nz * sg * (t / 2 + 0.006), s1 - s0, hb, 0.012, { ry: ry, c: hc, sita: 0.1, jm: o.jm });
        });
      }
    }
    return this;
  };
  Kumi.prototype.tsukuru = function (mats) {
    var g = new THREE.Group(); g.name = this.name;
    var self = this;
    ['op', 'tr', 'add'].forEach(function (k) {
      var geo = self.b[k].geo(); if (!geo) return;
      var me = new THREE.Mesh(geo, mats[k]); me.name = self.name + '_' + k; me.matrixAutoUpdate = false;
      if (k !== 'op') me.renderOrder = k === 'tr' ? 2 : 3;
      g.add(me);
      if (k === 'op' && mats.pre) {
        var pm = new THREE.Mesh(geo, mats.pre); pm.name = self.name + '_pre'; pm.matrixAutoUpdate = false; pm.renderOrder = -5;
        g.add(pm);
      }
    });
    if (this.sen.length) {
      var lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(this.sen, 3));
      var ls = new THREE.LineSegments(lg, mats.sen); ls.name = this.name + '_sen'; ls.matrixAutoUpdate = false; ls.renderOrder = 1;
      g.add(ls);
    }
    return g;
  };
  N.Kumi = Kumi;
  var LMAX = 28;
  var VS = [
    '#include <common>', '#include <logdepthbuf_pars_vertex>',
    'attribute vec4 aC; attribute vec2 aUV; attribute vec4 aR; attribute vec3 aX;',
    'varying vec4 vC; varying vec2 vUV; varying vec4 vR; varying vec3 vX; varying vec3 vW; varying vec3 vN;',
    'void main(){ vC=aC; vUV=aUV; vR=aR; vX=aX; vW=position; vN=normal;',
    '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);',
    '  #include <logdepthbuf_vertex>',
    '}'
  ].join('\n');
  var FS = [
    '#include <logdepthbuf_pars_fragment>',
    'uniform sampler2D uMap; uniform vec3 uSky; uniform vec3 uGnd;',
    'uniform vec3 lP[' + LMAX + ']; uniform vec3 lC[' + LMAX + ']; uniform float lR[' + LMAX + ']; uniform float lM[' + LMAX + ']; uniform int lN;',
    'uniform float uSw[16]; uniform float uJ; uniform float uK; uniform vec3 uGrade; uniform float uSat; uniform int uMode; uniform float uAddK;',
    'varying vec4 vC; varying vec2 vUV; varying vec4 vR; varying vec3 vX; varying vec3 vW; varying vec3 vN;',
    'float hasBit(float m, float b){ return mod(floor(m/b + 0.001), 2.0); }',
    'vec3 toLin(vec3 c){ return pow(max(c,vec3(0.0)), vec3(2.2)); }',
    'void main(){',
    '  #include <logdepthbuf_fragment>',
    '  if (hasBit(vX.z, uJ) < 0.5) discard;',
    '  float kb = floor(vX.z / 32.0 + 0.001); if (kb > 0.5 && hasBit(uK, kb) < 0.5) discard;',
    '  vec2 sc = vUV * vR.zw;',
    '  vec4 tx = textureGrad(uMap, vR.xy + fract(vUV) * vR.zw, dFdx(sc), dFdy(sc));',
    '  vec4 base = tx * vC;',
    '  float e = vX.x; if (e >= 1.5) { int k = int(e - 2.0 + 0.5); e = uSw[k]; }',
    '  if (uMode == 0 && base.a < 0.5) discard;',
    '  if (uMode == 2) { gl_FragColor = vec4(toLin(base.rgb * base.a * uAddK * (vX.x >= 1.5 ? e : 1.0)), 1.0);',
    '    #include <colorspace_fragment>',
    '    return; }',
    '  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;',
    '  vec3 L = mix(uGnd, uSky, n.y * 0.5 + 0.5);',
    '  for (int i = 0; i < ' + LMAX + '; i++) { if (i >= lN) break;',
    '    if (hasBit(lM[i], vX.y) < 0.5) continue;',
    '    vec3 d = lP[i] - vW; float dist = length(d); float at = clamp(1.0 - dist / lR[i], 0.0, 1.0); at = at * at;',
    '    float nd = dot(n, d / max(dist, 0.001)) * 0.5 + 0.5;',
    '    L += lC[i] * at * (nd * nd * 0.85 + 0.15); }',
    '  float ao = mix(0.8, 1.0, smoothstep(0.0, 0.55, vW.y + 0.15)) * mix(1.0, 0.93, smoothstep(1.9, 2.45, vW.y));',
    '  vec3 col = base.rgb * L * ao;',
    '  col = mix(col, base.rgb, clamp(e, 0.0, 1.0));',
    '  col *= uGrade; float gy = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(gy), col, uSat);',
    '  gl_FragColor = vec4(toLin(col), base.a);',
    '  #include <colorspace_fragment>',
    '}'
  ].join('\n');
  var FS_PRE = [
    '#include <logdepthbuf_pars_fragment>',
    'uniform sampler2D uMap; uniform float uJ; uniform float uK;',
    'varying vec4 vC; varying vec2 vUV; varying vec4 vR; varying vec3 vX; varying vec3 vW; varying vec3 vN;',
    'float hasBit(float m, float b){ return mod(floor(m/b + 0.001), 2.0); }',
    'void main(){',
    '  #include <logdepthbuf_fragment>',
    '  if (hasBit(vX.z, uJ) < 0.5) discard;',
    '  float kb = floor(vX.z / 32.0 + 0.001); if (kb > 0.5 && hasBit(uK, kb) < 0.5) discard;',
    '  vec2 sc = vUV * vR.zw;',
    '  vec4 tx = textureGrad(uMap, vR.xy + fract(vUV) * vR.zw, dFdx(sc), dFdy(sc));',
    '  if (tx.a * vC.a < 0.5) discard;',
    '  gl_FragColor = vec4(0.0);',
    '}'
  ].join('\n');
  N.sakiOku = function () {
    var h = window.HZ && window.HZ.hinshitsu;
    return !!(h && h.dan && h.dan['中の奥行き先描き']);
  };
  function makeUniforms(tex) {
    var lP = [], lC = [], lR = [], lM = [];
    for (var i = 0; i < LMAX; i++) { lP.push(new THREE.Vector3()); lC.push(new THREE.Vector3()); lR.push(1); lM.push(0); }
    var sw = []; for (var j = 0; j < 16; j++) sw.push(0);
    return {
      uMap: { value: tex }, uSky: { value: new THREE.Vector3(0.6, 0.6, 0.6) }, uGnd: { value: new THREE.Vector3(0.4, 0.4, 0.4) },
      lP: { value: lP }, lC: { value: lC }, lR: { value: lR }, lM: { value: lM }, lN: { value: 0 },
      uSw: { value: sw }, uJ: { value: 1 }, uK: { value: 0 }, uGrade: { value: new THREE.Vector3(1, 1, 1) }, uSat: { value: 1.06 }, uMode: { value: 0 }, uAddK: { value: 1 }
    };
  }
  N.zairyou = function (tex) {
    var U = makeUniforms(tex);
    function mk(mode, o) {
      var u = {}; for (var k in U) u[k] = U[k];
      u.uMode = { value: mode };
      var m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide });
      for (var p in o) m[p] = o[p];
      return m;
    }
    var out = {
      U: U,
      op: mk(0, {}),
      tr: mk(1, { transparent: true, depthWrite: false }),
      add: mk(2, { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
      sen: new THREE.LineBasicMaterial({ color: 0x4a3a30, transparent: true, opacity: 0.32, depthWrite: false })
    };
    if (N.sakiOku()) out.pre = new THREE.ShaderMaterial({ uniforms: out.op.uniforms, vertexShader: VS, fragmentShader: FS_PRE, side: THREE.DoubleSide, colorWrite: false });
    return out;
  };
  N.tsukuru = function (name, parent, time, o) {
    var def = N.heya[name];
    if (!def) throw new Error('中の部屋が登録されていません: ' + name);
    if (!o) o = N.machiNoOmake(name);
    o = o || {};
    var A = new Atlas(2048, o.atlasH || ((N.atlasHsaibu && N.atlasHsaibu[name] && N.saibu(o) >= 1) ? N.atlasHsaibu[name] : 3072));
    N.kihonMoyou(A);
    var S = { A: A, N: N, kumi: [], lamps: [], haikei: [], o: o, kw: new KawariHyou() };
    S.heya = function (bit, nm) { var k = new Kumi(A, bit, nm, S.kw); S.kumi.push(k); return k; };
    var spec = def(S) || {};
    A.get('shiro');
    var tex = new THREE.CanvasTexture(A.cv);
    tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 4; tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
    var moyouMB = A.S * A.SH * 4 * 1.34 / 1048576;
    if (!o.moyouNokosu) tex.onUpdate = function () { A.cv.width = 1; A.cv.height = 1; tex.onUpdate = null; };
    var M = N.zairyou(tex);
    var root = new THREE.Group(); root.name = 'naka_' + name;
    S.kumi.forEach(function (k) { root.add(k.tsukuru(M)); });
    if (spec.wa && spec.wa.length) root.add(N.hikariNoWa(spec.wa, M, spec.sw || {}, S.kw));
    (spec.haikei || []).forEach(function (h) { root.add(h.mesh); });
    var haikeiMB = 0; (spec.haikei || []).forEach(function (h) { haikeiMB += (h.px || 0) * 4 / 1048576; });
    root.userData.naka = { name: name, spec: spec, M: M, atlas: A, tex: tex, S: S, kawari: {}, kioku: { moyou: Math.round(moyouMB), haikei: Math.round(haikeiMB) } };
    var ko = o.kawari || {}; for (var kn in ko) if (ko[kn] != null) root.userData.naka.kawari[kn] = !!ko[kn];
    if (parent) parent.add(root);
    N.jikan(root, time || 'hiru');
    return root;
  };
  N.machiNoOmake = function (name) {
    var L = N.list; if (!L || !L.length) return null;
    for (var i = 0; i < L.length; i++) {
      var it = L[i]; if (!it || !it.N || it.N['作り方の名前'] !== name) continue;
      return { machi: true, haikei: false, kawari: it.N['差しかえ'] || {}, item: it };
    }
    return null;
  };
  N.kawari = function (root, name, on) {
    var d = root && root.userData.naka; if (!d) return null;
    if (name == null) return N.kawariIma(root);
    if (on == null) delete d.kawari[name]; else d.kawari[name] = !!on;
    N.kawariSet(root);
    return N.kawariIma(root);
  };
  N.kawariIma = function (root) {
    var d = root.userData.naka, sp = d.spec, base = sp.kawari ? sp.kawari(d.toki || 'hiru', d.S.o) : {}, out = {};
    for (var k in base) out[k] = !!base[k];
    for (var k2 in d.kawari) out[k2] = d.kawari[k2];
    return out;
  };
  N.kawariSet = function (root) {
    var d = root.userData.naka, now = N.kawariIma(root), kb = 0, names = d.S.kw.names;
    function hyouka(nm) {
      return nm.split('|').some(function (or) {
        return or.split('&').every(function (at) { var neg = at.charAt(0) === '!', on = !!now[neg ? at.slice(1) : at]; return neg ? !on : on; });
      });
    }
    for (var i = 0; i < names.length; i++) if (hyouka(names[i])) kb += Math.pow(2, i);
    d.M.U.uK.value = kb;
  };
  N.hikariNoWa = function (list, M, swn, kw) {
    var P = [], Cn = [], Co = [], X = [], I = [];
    list.forEach(function (w, i) {
      var c = N.rgb(w.c || '#ffd9a0'), s = w.s || 0.5, sw = w.sw != null && swn[w.sw] != null ? swn[w.sw] : -1;
      var jm = (w.jm == null ? N.ZEN : w.jm) + 32 * (kw && w.kawari ? kw.bit(w.kawari) : 0);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) {
        P.push(w.p[0], w.p[1], w.p[2]); Cn.push(q[0], q[1], s); Co.push(c[0], c[1], c[2], w.a == null ? 0.5 : w.a); X.push(sw, jm);
      });
      var b = i * 4; I.push(b, b + 1, b + 2, b, b + 2, b + 3);
    });
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('aCn', new THREE.Float32BufferAttribute(Cn, 3));
    g.setAttribute('aCo', new THREE.Float32BufferAttribute(Co, 4));
    g.setAttribute('aWx', new THREE.Float32BufferAttribute(X, 2));
    g.setIndex(I); g.computeBoundingSphere(); g.boundingSphere.radius += 2;
    var U = M.U;
    var mat = new THREE.ShaderMaterial({
      uniforms: { uSw: U.uSw, uJ: U.uJ, uK: U.uK, uAddK: U.uAddK },
      vertexShader: [
        '#include <common>', '#include <logdepthbuf_pars_vertex>',
        'attribute vec3 aCn; attribute vec4 aCo; attribute vec2 aWx; uniform float uSw[16]; uniform float uJ; uniform float uK;',
        'varying vec2 vQ; varying vec4 vC;',
        'float hasBit(float m, float b){ return mod(floor(m/b + 0.001), 2.0); }',
        'void main(){',
        '  float on = aWx.x < -0.5 ? 1.0 : uSw[int(aWx.x + 0.5)];',
        '  if (hasBit(aWx.y, uJ) < 0.5) on = 0.0;',
        '  float kb = floor(aWx.y / 32.0 + 0.001); if (kb > 0.5 && hasBit(uK, kb) < 0.5) on = 0.0;',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  float dd = length(mv.xyz); mv.xyz += normalize(-mv.xyz) * min(0.35, dd * 0.4);',
        '  mv.xy += aCn.xy * aCn.z * (on > 0.0 ? 1.0 : 0.0);',
        '  vQ = aCn.xy; vC = vec4(aCo.rgb, aCo.a * on);',
        '  gl_Position = projectionMatrix * mv;',
        '  #include <logdepthbuf_vertex>',
        '}'
      ].join('\n'),
      fragmentShader: [
        '#include <logdepthbuf_pars_fragment>',
        'uniform float uAddK; varying vec2 vQ; varying vec4 vC;',
        'void main(){',
        '  #include <logdepthbuf_fragment>',
        '  float d = length(vQ); if (d > 1.0 || vC.a <= 0.0) discard;',
        '  float g = exp(-d * d * 4.0) * (1.0 - d * d);',
        '  gl_FragColor = vec4(pow(vC.rgb * vC.a * g, vec3(2.2)), 1.0);',
        '  #include <colorspace_fragment>',
        '}'
      ].join('\n'),
      transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending
    });
    var me = new THREE.Mesh(g, mat); me.name = 'hikari_no_wa'; me.renderOrder = 4; me.frustumCulled = false; me.matrixAutoUpdate = false;
    return me;
  };
  N.jikan = function (root, t) {
    var d = root.userData.naka; if (!d) return;
    if (!N.JBIT[t]) t = 'hiru';
    var sp = d.spec, U = d.M.U, P = sp.jikan ? sp.jikan(t) : {};
    d.toki = t;
    U.uJ.value = N.JBIT[t];
    N.kawariSet(root);
    var s = N.rgb(P.sora || '#a0a0a0'), gd = N.rgb(P.yuka || '#707070');
    var ks = P.k == null ? 1 : P.k;
    U.uSky.value.set(s[0] * ks, s[1] * ks, s[2] * ks); U.uGnd.value.set(gd[0] * ks, gd[1] * ks, gd[2] * ks);
    var gr = N.rgb(P.iro || '#ffffff'); U.uGrade.value.set(gr[0], gr[1], gr[2]);
    U.uSat.value = P.sai == null ? 1.06 : P.sai;
    var sw = P.sw || {}, swn = sp.sw || {};
    for (var key in swn) U.uSw.value[swn[key]] = sw[key] || 0;
    var n = 0;
    (sp.lamps || []).forEach(function (L) {
      if (n >= LMAX) return;
      var cc, it;
      if (L.mado) {
        var m = P.mado && P.mado[L.mado]; if (!m) return;
        cc = [m[0], m[1], m[2]]; it = (m[3] == null ? 1 : m[3]) * (L.i || 1);
      } else {
        var on = L.sw ? (sw[L.sw] || 0) : 1; if (on <= 0) return;
        cc = N.rgb(L.c); it = on * (L.i || 1);
      }
      if (it <= 0) return;
      U.lP.value[n].set(L.p[0], L.p[1], L.p[2]); U.lC.value[n].set(cc[0] * it, cc[1] * it, cc[2] * it); U.lR.value[n] = L.r || 5; U.lM.value[n] = L.heya || 0xffff;
      n++;
    });
    U.lN.value = n;
    U.uAddK.value = P.addK == null ? 1 : P.addK;
    d.M.sen.opacity = P.sen == null ? 0.3 : P.sen;
    (sp.haikei || []).forEach(function (h) { if (h.jikan) h.jikan(t); });
    if (sp.onJikan) sp.onJikan(t);
  };
  N.info = function (root) {
    var tri = 0, calls = 0, lines = 0;
    root.traverse(function (o) {
      if (o.isMesh) { calls++; var g = o.geometry; tri += (g.index ? g.index.count : g.attributes.position.count) / 3; }
      if (o.isLineSegments) { calls++; lines += o.geometry.attributes.position.count / 2; }
    });
    var d = root.userData && root.userData.naka;
    return { sankaku: Math.round(tri), katachi: calls, sen: lines, kioku: d ? d.kioku : null };
  };
  N.haikeiTsutsu = function (cx, cz, r, a0, a1, y0, y1, pw, ph, draw) {
    var cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
    var tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
    var mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false, side: THREE.DoubleSide, depthWrite: false });
    var n = 64, P = [], U = [], I = [];
    for (var i = 0; i <= n; i++) {
      var a = (a0 + (a1 - a0) * i / n) * Math.PI / 180, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      P.push(x, y0, z, x, y1, z); U.push(i / n, 0, i / n, 1);
      if (i < n) { var b = i * 2; I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); geo.setIndex(I);
    var mesh = new THREE.Mesh(geo, mat); mesh.name = 'haikei'; mesh.renderOrder = -1;
    var last = null;
    return {
      mesh: mesh, px: pw * ph,
      jikan: function (t) {
        if (t === last) return; last = t;
        cv.width = pw; cv.height = ph; var g = cv.getContext('2d'); g.clearRect(0, 0, pw, ph); draw(g, pw, ph, t);
        tex.onUpdate = function () { cv.width = 1; cv.height = 1; tex.onUpdate = null; };
        tex.needsUpdate = true;
      }
    };
  };
  N.haikei = function (x, y, z, w, h, muki, pw, ph, draw) {
    var cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
    var tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    var mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false });
    var mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = muki === 'k' ? Math.PI : muki === 'r' ? Math.PI / 2 : muki === 'l' ? -Math.PI / 2 : 0;
    mesh.name = 'haikei';
    var cache = {};
    return {
      mesh: mesh,
      jikan: function (t) {
        if (!cache[t]) { var c = document.createElement('canvas'); c.width = pw; c.height = ph; draw(c.getContext('2d'), pw, ph, t); cache[t] = c; }
        var g = cv.getContext('2d'); g.drawImage(cache[t], 0, 0); tex.needsUpdate = true;
      }
    };
  };
})();
