(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var IRO = KIT.IRO, ji = KIT.ji, maru = KIT.maru, kaku = KIT.kaku, ease = KIT.ease, cl = KIT.cl, rnd = KIT.rnd;
  function lerp(a, b, t) { return a + (b - a) * t; }
  var TAMA = { '白': ['#fbfbf6', '#c9c9bf'], '赤': ['#ee5a48', '#a31f14'], '青': ['#5b9be8', '#1f4f9c'], '緑': ['#5fc77d', '#1f7a3b'], '金': ['#ffe27a', '#c78f12'], '茶': ['#c08a56', '#6e4220'], 'だいだい': ['#ffb45a', '#d8661c'] };
  function tama(g, x, y, r, iro, sh) {
    var c = TAMA[iro] || TAMA['白']; maru(g, x + r * 0.12, y + r * 0.9, r * 0.8, 'rgba(60,30,10,.22)', r * 0.22);
    var gr = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill();
    g.strokeStyle = 'rgba(40,20,10,.25)'; g.lineWidth = 1.4; g.stroke(); maru(g, x - r * 0.38, y - r * 0.42, r * 0.22, 'rgba(255,255,255,.75)', r * 0.13, -0.6);
    if (iro === '金' && sh) { g.fillStyle = 'rgba(255,255,255,.9)'; for (var i = 0; i < 4; i++) { var a = sh * 3 + i * 1.57, rr = r * (1.4 + 0.2 * Math.sin(sh * 6 + i)); g.beginPath(); g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr - 5); g.lineTo(x + Math.cos(a) * rr + 2, y + Math.sin(a) * rr); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr + 5); g.lineTo(x + Math.cos(a) * rr - 2, y + Math.sin(a) * rr); g.closePath(); g.fill(); } }
  }
  function shina(g, k, x, y, s, t) {
    g.save(); g.translate(x, y); g.scale(s, s); var i;
    if (k === 'tissue') {
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-16, -30); g.quadraticCurveTo(-8, -52, 0, -36); g.quadraticCurveTo(10, -56, 18, -30); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,120,140,.4)'; g.lineWidth = 1.5; g.stroke();
      var gr = g.createLinearGradient(-50, 0, 50, 0); gr.addColorStop(0, '#d6edf9'); gr.addColorStop(0.5, '#f1faff'); gr.addColorStop(1, '#c4e3f3'); g.fillStyle = gr; kaku(g, -50, -32, 100, 66, 10); g.fill(); g.strokeStyle = '#7fb4d1'; g.lineWidth = 2.5; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-42, -24); g.lineTo(42, -24); g.stroke();
      for (i = 0; i < 3; i++) KIT.ume(g, -26 + i * 26, 6 + (i % 2) * 10, 11, '#f08aa0');
      g.fillStyle = '#7fb4d1'; g.fillRect(-50, 22, 100, 4);
    } else if (k === 'mikan') {
      [[-26, 8, 30, 0.95], [18, 4, 36, 1]].forEach(function (q) { var gr2 = g.createRadialGradient(q[0] - q[2] * 0.3, q[1] - q[2] * 0.4, 3, q[0], q[1], q[2]); gr2.addColorStop(0, '#ffc15a'); gr2.addColorStop(1, '#ee8416'); g.fillStyle = gr2; g.beginPath(); g.ellipse(q[0], q[1], q[2], q[2] * 0.88, 0, 0, 6.2832); g.fill(); g.strokeStyle = 'rgba(150,70,10,.35)'; g.lineWidth = 1.5; g.stroke(); for (i = 0; i < 9; i++) maru(g, q[0] + Math.cos(i * 2.1) * q[2] * 0.6, q[1] + Math.sin(i * 2.1) * q[2] * 0.5, 1.3, 'rgba(160,80,10,.4)'); g.fillStyle = '#4f9a3c'; g.beginPath(); g.ellipse(q[0], q[1] - q[2] * 0.86, 7, 3.4, 0, 0, 6.2832); g.fill(); g.fillStyle = '#5eb04a'; g.beginPath(); g.ellipse(q[0] + 9, q[1] - q[2] * 0.95, 11, 5, -0.5, 0, 6.2832); g.fill(); maru(g, q[0] - q[2] * 0.35, q[1] - q[2] * 0.38, q[2] * 0.16, 'rgba(255,255,255,.55)', q[2] * 0.08, -0.7); });
    } else if (k === 'mochi') {
      g.fillStyle = 'rgba(80,50,20,.2)'; g.beginPath(); g.ellipse(0, 34, 56, 9, 0, 0, 6.2832); g.fill();
      var gm = g.createLinearGradient(0, -10, 0, 34); gm.addColorStop(0, '#ffffff'); gm.addColorStop(1, '#e9e2d2'); g.fillStyle = gm; g.beginPath(); g.ellipse(0, 18, 52, 22, 0, 0, 6.2832); g.fill(); g.strokeStyle = 'rgba(120,100,70,.3)'; g.lineWidth = 1.5; g.stroke();
      g.beginPath(); g.ellipse(0, -4, 36, 17, 0, 0, 6.2832); g.fillStyle = '#fffefa'; g.fill(); g.stroke();
      maru(g, 0, -26, 13, '#f08a1c'); maru(g, -4, -29, 4, 'rgba(255,255,255,.5)'); g.fillStyle = '#4f9a3c'; g.beginPath(); g.ellipse(7, -39, 9, 4, -0.4, 0, 6.2832); g.fill();
      maru(g, -22, 10, 8, 'rgba(255,255,255,.7)', 4, -0.5);
    } else if (k === 'tawashi') {
      g.lineCap = 'round'; for (i = 0; i < 60; i++) { var ta = i / 60 * 6.2832, tr = 1 + 0.12 * Math.sin(i * 7); g.strokeStyle = i % 2 ? '#8a5a30' : '#a8703c'; g.lineWidth = 3; g.beginPath(); g.moveTo(Math.cos(ta) * 40, Math.sin(ta) * 22); g.lineTo(Math.cos(ta) * 58 * tr, Math.sin(ta) * 35 * tr); g.stroke(); }
      maru(g, 0, 0, 48, '#9a6636', 28); g.strokeStyle = 'rgba(70,40,15,.45)'; g.lineWidth = 2; for (i = 0; i < 40; i++) { var tx = Math.cos(i * 2.4) * 42 * Math.sqrt(i / 40), ty = Math.sin(i * 2.4) * 23 * Math.sqrt(i / 40); g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + 5, ty - 4); g.stroke(); }
      maru(g, -14, -4, 4.5, '#2b1a10', 5.4); maru(g, 14, -4, 4.5, '#2b1a10', 5.4); maru(g, -12.6, -6, 1.6, '#fff'); maru(g, 15.4, -6, 1.6, '#fff'); maru(g, -25, 5, 6, 'rgba(240,140,110,.6)', 4); maru(g, 25, 5, 6, 'rgba(240,140,110,.6)', 4); g.strokeStyle = '#2b1a10'; g.lineWidth = 2.6; g.beginPath(); g.arc(0, 3, 6, 0.3, 2.84); g.stroke();
      g.strokeStyle = '#d9d0bc'; g.lineWidth = 4; g.beginPath(); g.arc(60, 0, 9, 0, 6.2832); g.stroke();
    } else if (k === 'daruma') {
      g.rotate(Math.sin(t * 2.6) * 0.16); maru(g, 0, 4, 46, '#c8321f', 44); maru(g, -16, -20, 14, 'rgba(255,255,255,.18)', 8, -0.5); maru(g, 0, -6, 32, '#fbe6cb', 26);
      var bk = (t % 2.4) < 0.5; g.strokeStyle = '#2b2320'; g.lineCap = 'round'; g.lineWidth = 6; g.beginPath(); g.moveTo(-24, -22); g.quadraticCurveTo(-14, -30, -4, -20); g.moveTo(24, -22); g.quadraticCurveTo(14, -30, 4, -20); g.stroke();
      maru(g, -12, -8, 8, '#fff'); maru(g, 12, -8, 8, '#fff'); maru(g, bk ? -8 : -12, -8, 3.6, '#2b2320'); maru(g, bk ? 8 : 12, -8, 3.6, '#2b2320'); maru(g, 0, 2, 4, '#e0a070', 3);
      if (bk) { maru(g, 0, 11, 6, '#8a2a1c', 6); maru(g, 0, 15, 4.4, '#f08a90', 5); } else { g.lineWidth = 3; g.beginPath(); g.moveTo(-9, 12); g.quadraticCurveTo(0, 6, 9, 12); g.stroke(); }
      ji(g, '福', 0, 34, 19, '#f2d58a', { f: KIT.MIN });
    } else if (k === 'ken') {
      g.fillStyle = '#2f8a4c'; g.beginPath(); var px = -64, py = -38, pw = 128, ph = 76; g.moveTo(px, py); for (i = 0; i < 9; i++) g.arc(px + (i + 0.5) * pw / 9, py, pw / 18, Math.PI, 0, false); g.lineTo(px + pw, py + ph); for (i = 8; i >= 0; i--) g.arc(px + (i + 0.5) * pw / 9, py + ph, pw / 18, 0, Math.PI, false); g.closePath(); g.fill();
      var gk = g.createLinearGradient(0, py, 0, py + ph); gk.addColorStop(0, '#5fc77d'); gk.addColorStop(1, '#2f8a4c'); g.fillStyle = gk; kaku(g, px + 6, py + 6, pw - 12, ph - 12, 6); g.fill(); g.strokeStyle = '#fffbe8'; g.lineWidth = 2.5; g.stroke();
      KIT.ume(g, -40, 0, 14, '#f7d774'); ji(g, 'お買いもの券', 12, -10, 17, '#fffbe8', { haba: 80 }); ji(g, '商店街', 12, 14, 17, '#fffbe8', { haba: 80 });
    } else if (k === 'onsen' || k === 'fukuro') {
      var go = g.createLinearGradient(-72, -42, 72, 42); go.addColorStop(0, '#ffe9a0'); go.addColorStop(0.5, '#e9b83c'); go.addColorStop(1, '#c78f12'); g.fillStyle = go; kaku(g, -72, -44, 144, 88, 10); g.fill(); g.strokeStyle = '#8a5a08'; g.lineWidth = 2.5; g.stroke();
      g.fillStyle = '#c23a2a'; g.beginPath(); g.moveTo(-54, -8); g.quadraticCurveTo(-62, 30, -50, 32); g.lineTo(-16, 32); g.quadraticCurveTo(-4, 30, -12, -8); g.closePath(); g.fill(); g.strokeStyle = '#7a1c12'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#c23a2a'; g.beginPath(); g.moveTo(-50, -10); g.lineTo(-56, -26); g.lineTo(-33, -18); g.lineTo(-10, -26); g.lineTo(-16, -10); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = '#f7d774'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-51, -9); g.lineTo(-15, -9); g.stroke();
      maru(g, -33, 13, 11, '#fff8ea'); ji(g, '福', -33, 14, 15, '#c23a2a', { f: KIT.MIN });
      ji(g, 'おたのしみ', 30, -12, 17, '#5a3408', { f: KIT.MIN, haba: 70 }); ji(g, '袋', 30, 16, 26, '#a3281c', { f: KIT.MIN });
    }
    g.restore();
  }
  function kane(g, x, y, s, ang) {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
    g.fillStyle = '#7a5534'; kaku(g, -5, -4, 10, 46, 5); g.fill();
    var gr = g.createLinearGradient(-26, 0, 26, 0); gr.addColorStop(0, '#c78f12'); gr.addColorStop(0.45, '#ffe9a0'); gr.addColorStop(1, '#b8800e'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(-8, -4); g.bezierCurveTo(-10, -26, -28, -30, -30, -50); g.lineTo(30, -50); g.bezierCurveTo(28, -30, 10, -26, 8, -4); g.closePath(); g.moveTo(-34, -50); g.fill();
    g.beginPath(); g.ellipse(0, -50, 32, 8, 0, 0, 6.2832); g.fill(); g.strokeStyle = '#8a5a08'; g.lineWidth = 2; g.stroke(); maru(g, 0, -52, 22, 'rgba(70,40,0,.35)', 4); maru(g, 0, -44, 6, '#7a5534');
    g.restore();
  }
  HZ.asobiMono.fukubiki = function (C) {
    var D = C.D['福引き'] || {}, TM = D['玉'] || [{ '色': '白', '重さ': 1, '品': 'ティッシュ', '絵': 'tissue', 'ひとこと': '' }], MAX = D['一日'] || 3;
    var S = KIT.hiraku({ dai: D['題'] || C.m['名'], tojita: C.tojita }), fb = KIT.fubuki();
    var dan = 'mawasu', st = 0, th = 0, vel = 0, spun = 0, auto = 0, oku = -1, ata = null, pops = [], kane_n = 0, koron = false, owari = false, i;
    var NEED = Math.PI * 3;
    function kyo() { var a = C.oboe('fukubiki'); return (a && a.d === KIT.kyou()) ? a : { d: KIT.kyou(), n: 0 }; }
    function nokori() { return Math.max(0, MAX - kyo().n); }
    function erabu() { var sum = 0, j; for (j = 0; j < TM.length; j++) sum += TM[j]['重さ'] || 1; var r = Math.random() * sum; for (j = 0; j < TM.length; j++) { r -= TM[j]['重さ'] || 1; if (r <= 0) return j; } return 0; }
    function toji() { return { t: 'とじる', f: function () { S.tojiru(); }, id: 'fukuToji' }; }
    function botan() {
      if (dan === 'mawasu') S.botan([{ t: 'まわす', f: mawasu, omo: true, id: 'fukuMawasu' }]);
      else if (dan === 'miseru') S.botan(nokori() > 0 ? [{ t: 'もう1回', f: mou, omo: true, id: 'fukuMou' }, toji()] : [toji()]);
      else if (dan === 'ashita') S.botan([toji()]);
      else S.botan([]);
    }
    function iu(t) {
      if (t) { S.iu(t); return; }
      if (dan === 'mawasu') S.iu(D['案内'] || 'まわして 玉を 出そう');
      else if (dan === 'ashita') S.iu(D['また明日'] || 'また あした!');
      else if (dan === 'deru') S.iu('なにが でるかな…');
    }
    function setDan(d) { dan = d; st = 0; botan(); iu(); }
    function mawasu() { if (dan !== 'mawasu' || nokori() < 1) return; auto = 2.0; }
    function mou() { ata = null; spun = 0; vel = 0; setDan('mawasu'); }
    function dasu() {
      var k = kyo(); k.n++; C.oboe('fukubiki', k); ata = TM[oku >= 0 ? oku : erabu()]; oku = -1; auto = 0; vel = 0; spun = 0; C.sumi(); koron = false; owari = nokori() < 1; setDan('deru');
    }
    function miseru() {
      setDan('miseru'); iu(ata['ひとこと'] || ''); kane_n = 0;
      if (ata['鐘']) fb.dasu(S.w / 2, S.h * 0.34, ata['特賞'] ? 70 : 34, ata['特賞'] ? ['#ffe27a', '#fff8ea', '#c23a2a', '#d8a740'] : null);
    }
    function lay(w, h) { var R = cl(Math.min((w - 96) / 2.4, (h - 96 - 124 - 58 - 40 - 124) / 2.1), 66, 150), cy = 124 + 58 + R + 40; return { R: R, cx: R + 22, cy: cy, tY: cy + R * 1.1 }; }
    function ga(g, w, h, t) {
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fde9c8'); gr.addColorStop(0.5, '#f9d9bd'); gr.addColorStop(1, '#efc7b0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      KIT.kumo(g, w * 0.25, 210, w * 0.6, 'rgba(255,255,255,.55)'); KIT.kumo(g, w * 0.85, 300, w * 0.5, 'rgba(255,255,255,.4)');
      g.fillStyle = '#b3402f'; g.fillRect(w * 0.06, 236, 8, 70); g.fillRect(w * 0.06 + 52, 236, 8, 70); g.fillRect(w * 0.06 - 8, 232, 76, 8); g.fillRect(w * 0.06 - 2, 250, 64, 5);
      KIT.matsu(g, w * 0.92, 310, 56, '#3f6b4a'); g.fillStyle = '#6a4a2a'; g.fillRect(w * 0.92 - 4, 310, 8, 40);
    }
    function ban(g, w, y, t) {
      var n = Math.ceil(w / 34) + 1, k, sw = Math.sin(t * 1.3) * 1.5;
      for (k = 0; k < n; k++) { g.fillStyle = k % 2 ? '#fbf6ea' : '#c23a2a'; g.fillRect(k * 34, y, 34, 40); g.beginPath(); g.arc(k * 34 + 17, y + 40, 17, 0, Math.PI); g.fill(); }
      g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, y, w, 6); g.fillStyle = '#8e2318'; g.fillRect(0, y - 8, w, 10);
      g.save(); g.shadowColor = 'rgba(60,20,10,.3)'; g.shadowBlur = 8; g.fillStyle = '#fff8ea'; kaku(g, w / 2 - 62, y + 7, 124, 46, 10); g.fill(); g.restore(); g.strokeStyle = IRO.shu; g.lineWidth = 2; kaku(g, w / 2 - 62, y + 7, 124, 46, 10); g.stroke();
      ji(g, '福引き', w / 2, y + 31 + sw * 0, 32, IRO.shu, { f: KIT.MIN });
    }
    function gara(g, cx, cy, R, th, t) {
      var dx = R * 0.34, dy = -R * 0.2, i, n = 6, Pf = [], Pb = [];
      for (i = 0; i < n; i++) { var a = th + i * Math.PI / 3; Pf.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); Pb.push([cx + dx + Math.cos(a) * R, cy + dy + Math.sin(a) * R]); }
      for (i = 0; i < n; i++) {
        var am = th + (i + 0.5) * Math.PI / 3, nx = Math.cos(am), ny = Math.sin(am), vis = nx * dx + ny * dy; if (vis <= 0) continue;
        var lum = 0.5 - ny * 0.4 - nx * 0.1, j = (i + 1) % n; g.fillStyle = 'rgb(' + Math.round(150 + lum * 70) + ',' + Math.round(96 + lum * 50) + ',' + Math.round(50 + lum * 30) + ')';
        g.beginPath(); g.moveTo(Pf[i][0], Pf[i][1]); g.lineTo(Pf[j][0], Pf[j][1]); g.lineTo(Pb[j][0], Pb[j][1]); g.lineTo(Pb[i][0], Pb[i][1]); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(60,30,10,.45)'; g.lineWidth = 2; g.stroke();
        g.strokeStyle = 'rgba(255,230,190,.25)'; g.lineWidth = 1.3; for (var q = 1; q < 4; q++) { var f = q / 4; g.beginPath(); g.moveTo(lerp(Pf[i][0], Pb[i][0], f), lerp(Pf[i][1], Pb[i][1], f)); g.lineTo(lerp(Pf[j][0], Pb[j][0], f), lerp(Pf[j][1], Pb[j][1], f)); g.stroke(); }
      }
      var gf = g.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R * 1.1); gf.addColorStop(0, '#d9a066'); gf.addColorStop(1, '#a96c38'); g.fillStyle = gf; g.beginPath(); for (i = 0; i < n; i++) { if (i) g.lineTo(Pf[i][0], Pf[i][1]); else g.moveTo(Pf[i][0], Pf[i][1]); } g.closePath(); g.fill(); g.strokeStyle = '#6a3f1c'; g.lineWidth = 3; g.stroke();
      g.strokeStyle = IRO.kin; g.lineWidth = 3; g.beginPath(); for (i = 0; i < n; i++) { var qx = cx + Math.cos(th + i * Math.PI / 3) * R * 0.84, qy = cy + Math.sin(th + i * Math.PI / 3) * R * 0.84; if (i) g.lineTo(qx, qy); else g.moveTo(qx, qy); } g.closePath(); g.stroke();
      for (i = 0; i < n; i++) maru(g, cx + Math.cos(th + i * Math.PI / 3) * R * 0.93, cy + Math.sin(th + i * Math.PI / 3) * R * 0.93, 3.2, '#e6c26a');
      for (i = 0; i < 3; i++) { var sp = th * 0 + i * 2.0944 + th; g.strokeStyle = 'rgba(70,40,15,.25)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(sp) * R * 0.8, cy + Math.sin(sp) * R * 0.8); g.stroke(); }
      var hx = cx + Math.cos(th) * R * 0.62, hy = cy + Math.sin(th) * R * 0.62;
      g.strokeStyle = '#8a5a08'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(hx, hy); g.stroke(); g.strokeStyle = '#e6c26a'; g.lineWidth = 7; g.beginPath(); g.moveTo(cx, cy); g.lineTo(hx, hy); g.stroke();
      maru(g, cx, cy, 15, '#c78f12'); maru(g, cx - 3, cy - 3, 8, '#ffe9a0');
      maru(g, hx + 2, hy + 3, 15, 'rgba(60,30,10,.3)'); var gk = g.createRadialGradient(hx - 4, hy - 4, 2, hx, hy, 15); gk.addColorStop(0, '#d9442f'); gk.addColorStop(1, '#8e2318'); g.fillStyle = gk; g.beginPath(); g.arc(hx, hy, 14, 0, 6.2832); g.fill();
    }
    S.mawasu(function (g, w, h, dt, t) {
      st += dt; var LY = lay(w, h), R = LY.R, cx = LY.cx, cy = LY.cy, tY = LY.tY, spX = cx + R * 0.72, spY = cy + R * 0.82, ex = cx + R * 1.25, ey = tY - 8;
      ga(g, w, h, t); ban(g, w, 124, t);
      g.fillStyle = '#7a5534'; g.fillRect(8, 164, 10, tY - 164); g.fillRect(w - 18, 164, 10, tY - 164);
      g.fillStyle = '#8e2318'; g.fillRect(0, tY + 10, w, h - tY); g.fillStyle = '#fbf6ea'; for (i = 0; i < 6; i++) g.fillRect(i * w / 5 - 16, tY + 14, 20, h - tY); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, tY + 10, w, 12);
      var gt = g.createLinearGradient(0, tY - 6, 0, tY + 14); gt.addColorStop(0, '#b98a58'); gt.addColorStop(1, '#8a5f36'); g.fillStyle = gt; g.fillRect(0, tY - 6, w, 20);
      var py = tY + 26, rock = Math.sin(t * 1.4) * 0.02, pw = Math.min(228, w - 36), kw = D['ことわり'] || ['あそびの 福引きです', '(品物は もらえません)'];
      g.save(); g.translate(w * 0.5, py); g.rotate(rock); g.fillStyle = '#fffdf3'; g.shadowColor = 'rgba(40,10,5,.4)'; g.shadowBlur = 8; g.fillRect(-pw / 2, 0, pw, 94); g.shadowBlur = 0;
      g.strokeStyle = IRO.shu; g.lineWidth = 2.5; g.strokeRect(-pw / 2 + 5, 5, pw - 10, 84);
      ji(g, D['はり紙'] || 'ひとり 3回まで', 0, 27, 25, IRO.shu, { f: KIT.MIN, haba: pw - 30 }); ji(g, kw[0], 0, 55, 16, '#5d4c40', { haba: pw - 30 }); ji(g, kw[1], 0, 76, 16, '#5d4c40', { haba: pw - 30 }); maru(g, 0, 2, 4, '#c23a2a'); g.restore();
      g.fillStyle = '#7a5534'; g.beginPath(); g.moveTo(cx - R * 0.75, tY - 6); g.lineTo(cx - R * 0.5, cy + R * 0.82); g.lineTo(cx - R * 0.1, cy + R * 0.82); g.lineTo(cx - R * 0.1, tY - 6); g.closePath(); g.fill(); g.beginPath(); g.moveTo(cx + R * 0.9, tY - 6); g.lineTo(cx + R * 0.7, cy + R * 0.7); g.lineTo(cx + R * 0.3, cy + R * 0.7); g.lineTo(cx + R * 0.3, tY - 6); g.closePath(); g.fill();
      if (dan === 'mawasu') {
        if (auto > 0) { auto -= dt; var sp = 8 * Math.min(1, (2.0 - auto) / 0.3) * Math.min(1, auto / 0.4 + 0.25); th += sp * dt; spun += sp * dt; }
        else if (!S.osu) { th += vel * dt; spun += Math.abs(vel * dt); vel *= Math.pow(0.12, dt); }
        if (spun >= NEED) dasu();
      } else if (dan === 'deru' || dan === 'miseru') { th += 0.6 * dt * Math.max(0, 1 - st); }
      g.fillStyle = '#7a5534'; g.save(); g.translate(spX, spY); g.rotate(0.55); kaku(g, -6, -12, R * 1.0, 24, 6); g.fill(); g.fillStyle = '#4a2f18'; kaku(g, -2, -8, R * 0.98, 16, 5); g.fill(); g.restore();
      gara(g, cx, cy, R, th, t);
      g.fillStyle = '#c9a36b'; kaku(g, ex - 40, ey - 4, 96, 22, 8); g.fill(); g.fillStyle = '#7a5534'; kaku(g, ex - 36, ey, 88, 16, 6); g.fill(); g.fillStyle = '#e6c590'; kaku(g, ex - 38, ey - 4, 92, 8, 4); g.fill();
      if (dan === 'deru') {
        var u = st / 1.5, bx, by, r = Math.max(14, R * 0.17);
        if (u < 0.45) { var q = ease(u / 0.45); bx = lerp(spX + R * 0.56, ex + 6, q); by = lerp(spY + R * 0.5, ey - r, q); }
        else { var b2 = cl((u - 0.45) / 0.55, 0, 1); bx = lerp(ex + 6, ex + 18, b2); by = ey - r - Math.abs(Math.sin(b2 * 9.4)) * 22 * (1 - b2); if (!koron) { koron = true; pops.push({ s: 'ころん', x: ex + 6, y: ey - 40, t: 0, col: '#fff2cf' }); } }
        tama(g, bx, by, r, ata['色'], t); if (st >= 1.55) miseru();
      }
      if (dan === 'miseru') {
        var k = ease(st / 0.45), cw = w * 0.84, ch = Math.min(h - 228, 420), cxx = w / 2, cyy = 128 + ch / 2;
        g.save(); g.globalAlpha = k; g.translate(cxx, cyy); g.scale(0.85 + 0.15 * k, 0.85 + 0.15 * k);
        g.shadowColor = 'rgba(60,30,10,.35)'; g.shadowBlur = 14; g.fillStyle = '#fffaf0'; kaku(g, -cw / 2, -ch / 2, cw, ch, 20); g.fill(); g.shadowBlur = 0; g.strokeStyle = ata['特賞'] ? '#e9b83c' : IRO.kin; g.lineWidth = ata['特賞'] ? 6 : 3.5; g.stroke();
        ji(g, ata['特賞'] ? '特賞!' : ata['鐘'] ? 'あたり!' : ata['色'] + 'の 玉', 0, -ch / 2 + 36, ata['特賞'] ? 40 : 30, ata['特賞'] ? '#c78f12' : IRO.shu, { f: KIT.MIN, fuchi: ata['特賞'] ? '#fff2cf' : null, fw: 6 });
        tama(g, -cw / 2 + 52, -ch / 2 + 70, 22, ata['色'], t);
        shina(g, ata['絵'], 0, 6 + Math.sin(t * 2.2) * 4, Math.min(1.9, cw / 190), t);
        ji(g, ata['品'], 0, ch / 2 - (owari ? 52 : 38), 22, IRO.sumi, { f: KIT.MIN, haba: cw - 30 }); if (owari) ji(g, D['また明日'] || 'また あした!', 0, ch / 2 - 20, 19, IRO.shu, { f: KIT.MIN });
        g.restore();
        if (ata['鐘']) { var sw = Math.sin(t * 14) * 0.5 * Math.max(0, 1 - st / 2.4); kane(g, w * 0.84, 124 + 100, 1.0, sw); if (kane_n < 3 && st > kane_n * 0.7) { kane_n++; pops.push({ s: 'カランカラン', x: w * 0.5, y: cyy - ch / 2 + 100 + kane_n * 3, t: 0, col: '#ffe27a' }); } }
      }
      if (dan === 'ashita') {
        g.save(); g.translate(cx, cy); g.rotate(-0.06); g.fillStyle = '#fffdf3'; g.shadowColor = 'rgba(60,30,10,.4)'; g.shadowBlur = 8; kaku(g, -R * 0.95, -R * 0.55, R * 1.9, R * 1.1, 10); g.fill(); g.shadowBlur = 0; g.strokeStyle = IRO.shu; g.lineWidth = 3; g.stroke(); ji(g, 'きょうは おしまい', 0, -R * 0.18, 21, IRO.shu, { f: KIT.MIN, haba: R * 1.7 }); ji(g, 'また あした!', 0, R * 0.22, 26, IRO.sumi, { f: KIT.MIN, haba: R * 1.7 }); g.restore();
      }
      if (dan === 'mawasu' && spun < 0.5 && !S.osu && auto <= 0) { var ha = t * 2.2, hr = R * 1.32; g.fillStyle = IRO.shu; g.save(); g.translate(cx + R * 0.17 + Math.cos(ha) * hr, cy - R * 0.1 + Math.sin(ha) * hr); g.rotate(ha + Math.PI / 2); g.beginPath(); g.moveTo(0, -10); g.lineTo(9, 8); g.lineTo(-9, 8); g.closePath(); g.fill(); g.restore(); }
      fb.kaku(g, dt);
      for (i = pops.length - 1; i >= 0; i--) { var p = pops[i]; p.t += dt; if (p.t > 1.0) { pops.splice(i, 1); continue; } g.save(); g.globalAlpha = 1 - ease((p.t - 0.55) / 0.45); ji(g, p.s, p.x, p.y - p.t * 22, 30, p.col, { fuchi: 'rgba(60,30,10,.85)', fw: 6 }); g.restore(); }
    });
    var ang0 = 0, drag = false;
    function gc() { var L = lay(S.w, S.h); return { x: L.cx, y: L.cy, R: L.R }; }
    S.on('down', function (p) { if (dan !== 'mawasu') return; var c = gc(), dx = p.x - c.x, dy = p.y - c.y; if (dx * dx + dy * dy < (c.R * 1.55) * (c.R * 1.55)) { drag = true; auto = 0; vel = 0; ang0 = Math.atan2(dy, dx); } });
    S.on('move', function (p) {
      if (!drag || !p.osu || dan !== 'mawasu') return; var c = gc(), a = Math.atan2(p.y - c.y, p.x - c.x), d = a - ang0; if (d > Math.PI) d -= 6.2832; if (d < -Math.PI) d += 6.2832; ang0 = a;
      th += d; spun += Math.abs(d); vel = d * 40; if (spun >= NEED) { drag = false; dasu(); }
    });
    S.on('up', function () { drag = false; });
    S.test = {
      dan: function () { return dan; }, nokori: nokori, ata: function () { return ata ? ata['品'] : null; },
      mawasu: mawasu, tama: function (n) { oku = n; }, mou: mou,
      zenbu: function () {
        if (dan === 'mawasu') { spun = NEED + 1; dasu(); }
        if (dan === 'deru') { st = 1.6; }
      }
    };
    S.sute(function () { pops = []; });
    if (nokori() < 1) { setDan('ashita'); } else { botan(); iu(); }
  };
})();
