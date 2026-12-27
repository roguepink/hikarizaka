(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var IRO = KIT.IRO, ji = KIT.ji, maru = KIT.maru, kaku = KIT.kaku, ease = KIT.ease, cl = KIT.cl, rnd = KIT.rnd;
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ellip(g, x, y, rx, ry, col) { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, 6.2832); g.fill(); }
  function tail(g, x, y, L, hh, col, wag) { g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.lineTo(x - L * 0.2, y - hh + wag); g.quadraticCurveTo(x - L * 0.14, y + wag * 0.3, x - L * 0.2, y + hh + wag); g.closePath(); g.fill(); }
  function eye(g, x, y, r) { maru(g, x, y, r * 1.5, '#fffdf4'); maru(g, x + r * 0.2, y, r, '#1d1a1c'); maru(g, x + r * 0.5, y - r * 0.4, r * 0.35, '#ffffff'); }
  function sakana(g, kata, name, cx, cy, L, c1, c2, t, flip) {
    g.save(); g.translate(cx, cy); if (flip) g.scale(-1, 1); var wag = Math.sin(t * 7) * L * 0.04, i;
    function body(hh, pt) {
      var gr = g.createLinearGradient(0, -hh, 0, hh); gr.addColorStop(0, c1); gr.addColorStop(0.55, c1); gr.addColorStop(0.75, c2); gr.addColorStop(1, c2);
      g.fillStyle = gr; g.beginPath(); g.moveTo(L * 0.5, 0); g.bezierCurveTo(L * 0.4, -hh * 1.15, L * 0.1, -hh * 1.05, -L * 0.3, -hh * (pt || 0.28)); g.lineTo(-L * 0.3, hh * (pt || 0.28)); g.bezierCurveTo(L * 0.1, hh * 1.05, L * 0.4, hh * 1.15, L * 0.5, 0); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(40,30,30,.28)'; g.lineWidth = 1.5; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.38)'; g.lineWidth = Math.max(1.5, L * 0.012); g.beginPath(); g.moveTo(L * 0.34, -hh * 0.35); g.quadraticCurveTo(0, -hh * 0.75, -L * 0.22, -hh * 0.2); g.stroke();
    }
    if (kata === 'ふつう' || kata === 'ほそい' || kata === '大きい') {
      var hh = kata === 'ほそい' ? L * 0.13 : kata === '大きい' ? L * 0.19 : L * 0.2;
      tail(g, -L * 0.3, 0, L, hh * 1.25, c1, wag);
      g.fillStyle = c1; g.beginPath(); g.moveTo(L * 0.18, -hh * 0.95); g.lineTo(-L * 0.04, -hh * 1.65); g.lineTo(-L * 0.2, -hh * 0.7); g.closePath(); g.fill();
      if (kata === '大きい') { g.beginPath(); g.moveTo(-L * 0.2, -hh * 0.7); g.lineTo(-L * 0.26, -hh * 1.35); g.lineTo(-L * 0.3, -hh * 0.4); g.closePath(); g.fill(); }
      body(hh);
      if (name === 'さば') { g.strokeStyle = 'rgba(20,50,70,.55)'; g.lineWidth = L * 0.014; for (i = 0; i < 9; i++) { var x = L * 0.3 - i * L * 0.065; g.beginPath(); g.moveTo(x, -hh * 0.95); g.quadraticCurveTo(x - L * 0.03, -hh * 0.55, x - L * 0.012, -hh * 0.1); g.stroke(); } }
      if (name === 'いわし') { for (i = 0; i < 4; i++) maru(g, L * 0.1 - i * L * 0.08, -hh * 0.2, L * 0.012, 'rgba(30,50,90,.55)'); }
      if (name === 'あじ') { g.strokeStyle = 'rgba(210,170,70,.8)'; g.lineWidth = L * 0.012; g.beginPath(); g.moveTo(L * 0.3, hh * 0.05); g.lineTo(-L * 0.28, hh * 0.05); g.stroke(); }
      if (name === 'くろだい') { g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 1; for (i = 0; i < 12; i++) { g.beginPath(); g.moveTo(L * 0.3 - i * L * 0.05, -hh * 0.6); g.lineTo(L * 0.3 - i * L * 0.05, hh * 0.5); g.stroke(); } }
      g.fillStyle = c2; g.beginPath(); g.moveTo(L * 0.1, hh * 0.35); g.lineTo(-L * 0.04, hh * 0.9); g.lineTo(-L * 0.08, hh * 0.3); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(60,40,40,.3)'; g.lineWidth = 1.5; g.beginPath(); g.arc(L * 0.24, 0, hh * 0.55, -1.0, 1.0); g.stroke();
      eye(g, L * 0.37, -hh * 0.18, Math.max(2.5, L * 0.02));
      g.strokeStyle = 'rgba(80,40,40,.6)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(L * 0.5, hh * 0.05); g.lineTo(L * 0.44, hh * 0.13); g.stroke();
    } else if (kata === 'ずんぐり') {
      var h2 = L * 0.27; tail(g, -L * 0.3, 0, L, h2 * 0.9, c1, wag);
      g.fillStyle = '#9d3a1f'; g.beginPath(); g.moveTo(L * 0.25, -h2 * 0.9); for (i = 0; i < 8; i++) { g.lineTo(L * 0.22 - i * L * 0.06 - L * 0.03, -h2 * 1.7 - (i % 2) * 2); g.lineTo(L * 0.22 - (i + 1) * L * 0.06, -h2 * 0.8); } g.closePath(); g.fill();
      body(h2, 0.35);
      for (i = 0; i < 5; i++) maru(g, L * 0.2 - i * L * 0.1, -h2 * 0.1 + (i % 2) * h2 * 0.35, L * 0.04, 'rgba(120,40,20,.4)');
      g.fillStyle = c1; g.beginPath(); g.moveTo(L * 0.1, h2 * 0.1); g.quadraticCurveTo(-L * 0.12, h2 * 0.9, -L * 0.05, h2 * 0.1); g.closePath(); g.fill();
      eye(g, L * 0.36, -h2 * 0.22, Math.max(3, L * 0.032));
      g.strokeStyle = 'rgba(80,30,30,.7)'; g.lineWidth = 2; g.beginPath(); g.moveTo(L * 0.5, h2 * 0.05); g.quadraticCurveTo(L * 0.42, h2 * 0.35, L * 0.36, h2 * 0.28); g.stroke();
    } else if (kata === 'ひらたい') {
      var rx = L * 0.46, ry = L * 0.27; g.fillStyle = c2; g.beginPath(); g.ellipse(0, 0, rx + 5, ry + 5, 0, 0, 6.2832); g.fill();
      var gr = g.createLinearGradient(0, -ry, 0, ry); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, 6.2832); g.fill();
      g.strokeStyle = 'rgba(40,30,20,.3)'; g.lineWidth = 1.5; g.stroke();
      tail(g, -rx * 0.9, 0, L, ry * 0.45, c1, wag);
      for (i = 0; i < 9; i++) maru(g, -rx * 0.5 + (i % 5) * rx * 0.28, -ry * 0.5 + Math.floor(i / 5) * ry * 0.7 + (i % 2) * 5, L * 0.025, 'rgba(70,50,30,.35)');
      eye(g, rx * 0.62, -ry * 0.2, Math.max(2.5, L * 0.024)); eye(g, rx * 0.5, ry * 0.05, Math.max(2.5, L * 0.024));
      g.strokeStyle = 'rgba(80,50,40,.6)'; g.lineWidth = 1.6; g.beginPath(); g.arc(rx * 0.78, ry * 0.3, L * 0.03, 0.4, 2.4); g.stroke();
    } else if (kata === 'まるい') {
      var R = L * 0.3; g.fillStyle = c1; g.beginPath(); g.moveTo(-R * 0.8, 0); g.lineTo(-R * 1.4, -R * 0.35 + wag); g.lineTo(-R * 1.4, R * 0.35 + wag); g.closePath(); g.fill();
      var gr2 = g.createLinearGradient(0, -R, 0, R); gr2.addColorStop(0, c1); gr2.addColorStop(0.5, c1); gr2.addColorStop(0.58, c2); gr2.addColorStop(1, c2);
      g.fillStyle = gr2; g.beginPath(); g.arc(0, 0, R, 0, 6.2832); g.fill(); g.strokeStyle = 'rgba(60,40,20,.35)'; g.lineWidth = 1.6; g.stroke();
      g.fillStyle = 'rgba(90,60,30,.5)'; for (i = 0; i < 14; i++) { var a = i / 14 * 6.2832; maru(g, Math.cos(a) * R * 0.97, Math.sin(a) * R * 0.97, 2.2, 'rgba(90,60,30,.6)'); }
      for (i = 0; i < 6; i++) maru(g, -R * 0.4 + i * R * 0.16, -R * 0.45 + (i % 2) * R * 0.22, R * 0.07, 'rgba(70,50,30,.4)');
      g.fillStyle = c2; g.beginPath(); g.ellipse(-R * 0.1, R * 0.15, R * 0.22, R * 0.12 + Math.sin(t * 9) * 2, -0.5, 0, 6.2832); g.fill();
      eye(g, R * 0.5, -R * 0.2, Math.max(3, R * 0.11)); g.fillStyle = '#c0605a'; g.beginPath(); g.ellipse(R * 0.93, R * 0.1, R * 0.1, R * 0.07, 0, 0, 6.2832); g.fill();
      maru(g, R * 0.35, R * 0.18, R * 0.1, 'rgba(240,120,110,.4)');
    } else if (kata === 'たこ') {
      var rh = L * 0.28;
      for (i = 0; i < 8; i++) { var bx = -rh * 0.7 + i * rh * 0.2, ph = t * 4 + i; g.strokeStyle = c1; g.lineWidth = rh * 0.17; g.lineCap = 'round'; g.beginPath(); g.moveTo(bx, rh * 0.5); g.bezierCurveTo(bx + Math.sin(ph) * rh * 0.3, rh * 0.95, bx - Math.sin(ph + 1) * rh * 0.4, rh * 1.25, bx + Math.sin(ph + 2) * rh * 0.5, rh * 1.6); g.stroke(); g.strokeStyle = c2; g.lineWidth = rh * 0.05; g.beginPath(); g.moveTo(bx, rh * 0.6); g.bezierCurveTo(bx + Math.sin(ph) * rh * 0.3, rh * 0.95, bx - Math.sin(ph + 1) * rh * 0.4, rh * 1.2, bx + Math.sin(ph + 2) * rh * 0.45, rh * 1.5); g.stroke(); }
      var gr3 = g.createRadialGradient(-rh * 0.3, -rh * 0.7, 2, 0, -rh * 0.2, rh * 1.2); gr3.addColorStop(0, '#e98a72'); gr3.addColorStop(1, c1);
      g.fillStyle = gr3; g.beginPath(); g.ellipse(0, -rh * 0.35, rh * 0.85, rh * 1.0, 0, 0, 6.2832); g.fill(); g.strokeStyle = 'rgba(80,30,20,.3)'; g.lineWidth = 1.5; g.stroke();
      for (i = 0; i < 5; i++) maru(g, -rh * 0.4 + i * rh * 0.2, -rh * 0.7 + (i % 2) * rh * 0.3, rh * 0.06, 'rgba(120,40,30,.35)');
      eye(g, -rh * 0.3, rh * 0.0, rh * 0.13); eye(g, rh * 0.3, rh * 0.0, rh * 0.13);
      g.strokeStyle = 'rgba(90,30,30,.7)'; g.lineWidth = 2; g.beginPath(); g.arc(0, rh * 0.25, rh * 0.14, 0.2, 2.9); g.stroke();
    } else if (kata === 'たいやき') {
      g.scale(L / 200, L / 200); g.lineJoin = 'round'; g.fillStyle = g.createLinearGradient(0, -60, 0, 60); g.fillStyle.addColorStop(0, '#eab567'); g.fillStyle.addColorStop(1, '#b8732c'); g.beginPath(); g.moveTo(96, 6); g.bezierCurveTo(76, -62, -6, -66, -46, -14); g.lineTo(-92, -48); g.quadraticCurveTo(-78, 0, -92, 46); g.lineTo(-46, 16); g.bezierCurveTo(-6, 66, 76, 60, 96, 6); g.closePath(); g.fill(); g.strokeStyle = '#8a4f1c'; g.lineWidth = 5; g.stroke();
      g.lineWidth = 3.4; g.lineCap = 'round'; g.beginPath(); g.arc(34, 2, 34, 1.9, 4.4); g.stroke(); for (i = 0; i < 6; i++) { g.beginPath(); g.arc(4 - (i % 3) * 18, i < 3 ? -12 : 12, 10, 1.9, 4.4); g.stroke(); } g.beginPath(); g.moveTo(-60, -10); g.lineTo(-82, -28); g.moveTo(-60, 10); g.lineTo(-82, 26); g.stroke(); maru(g, 62, -12, 8, '#5a2f10'); maru(g, 64, -14, 2.6, '#fff'); g.beginPath(); g.arc(80, 12, 10, 1.6, 3.4); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 5; for (i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * 34, -72); g.quadraticCurveTo(i * 34 + 10 * Math.sin(t * 3 + i), -88, i * 34, -102); g.stroke(); }
    } else if (kata === 'びん') {
      g.scale(L / 200, L / 200); g.rotate(-0.25 + Math.sin(t * 2) * 0.05); g.fillStyle = '#fff6df'; kaku(g, -52, -20, 92, 40, 8); g.fill(); g.strokeStyle = '#c23a2a'; g.lineWidth = 7; g.beginPath(); g.moveTo(-6, -21); g.lineTo(-6, 21); g.stroke(); g.fillStyle = 'rgba(120,200,190,.45)'; kaku(g, -76, -38, 130, 76, 24); g.fill(); kaku(g, 46, -16, 40, 32, 6); g.fill(); g.strokeStyle = 'rgba(40,120,115,.8)'; g.lineWidth = 4; kaku(g, -76, -38, 130, 76, 24); g.stroke(); kaku(g, 50, -16, 36, 32, 6); g.stroke(); g.fillStyle = '#b98a54'; kaku(g, 80, -13, 22, 26, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,.65)'; kaku(g, -58, -28, 84, 8, 4); g.fill();
    } else if (kata === 'くじら') {
      g.scale(L / 200, L / 200); g.fillStyle = c1; g.beginPath(); g.moveTo(98, 10); g.bezierCurveTo(98, -62, 10, -70, -40, -14); g.quadraticCurveTo(-62, 6, -74, -20); g.quadraticCurveTo(-100, -30, -108, -56 + wag * 8); g.quadraticCurveTo(-84, -58, -74, -44); g.quadraticCurveTo(-66, -60, -44, -62 + wag * 8); g.quadraticCurveTo(-46, -36, -62, -22); g.quadraticCurveTo(-52, 52, 20, 52); g.bezierCurveTo(70, 52, 98, 38, 98, 10); g.closePath(); g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(98, 12); g.quadraticCurveTo(56, 26, -34, 26); g.quadraticCurveTo(-10, 52, 20, 52); g.bezierCurveTo(70, 52, 98, 38, 98, 12); g.closePath(); g.fill(); g.strokeStyle = 'rgba(60,90,120,.4)'; g.lineWidth = 2; for (i = 0; i < 4; i++) { g.beginPath(); g.moveTo(84 - i * 8, 26 + i * 6); g.lineTo(6 - i * 4, 31 + i * 6); g.stroke(); }
      eye(g, 60, -4, 5); maru(g, 50, 10, 7, 'rgba(240,130,130,.5)', 5); g.fillStyle = c1; g.beginPath(); g.ellipse(6, 38, 24, 10, 0.5 + Math.sin(t * 4) * 0.2, 0, 6.2832); g.fill();
      g.strokeStyle = '#a9ddf2'; g.lineWidth = 8; g.lineCap = 'round'; var up = 34 + Math.sin(t * 6) * 8; g.beginPath(); g.moveTo(30, -56); g.quadraticCurveTo(30, -56 - up, 4, -56 - up * 0.8); g.moveTo(30, -56); g.quadraticCurveTo(30, -56 - up, 56, -56 - up * 0.8); g.stroke(); for (i = 0; i < 5; i++) { var dt2 = (t * 1.2 + i * 0.2) % 1; maru(g, 30 + (i - 2) * 22 * (0.6 + dt2 * 0.6), -56 - up + dt2 * 40, 4, 'rgba(169,221,242,' + (1 - dt2) + ')'); }
    } else if (kata === 'ながぐつ') {
      var q = L * 0.4;
      g.fillStyle = '#1f3d27'; g.beginPath(); g.moveTo(-q * 0.7, q * 1.0); g.lineTo(q * 1.15, q * 1.0); g.lineTo(q * 1.15, q * 0.8); g.lineTo(-q * 0.7, q * 0.8); g.closePath(); g.fill();
      g.fillStyle = c1; g.beginPath(); g.moveTo(-q * 0.7, -q * 1.0); g.lineTo(-q * 0.05, -q * 1.0); g.lineTo(-q * 0.05, q * 0.15); g.quadraticCurveTo(q * 0.5, q * 0.1, q * 0.9, q * 0.4); g.quadraticCurveTo(q * 1.2, q * 0.55, q * 1.15, q * 0.85); g.lineTo(-q * 0.7, q * 0.85); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(20,50,30,.5)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = c2; g.beginPath(); g.moveTo(-q * 0.6, -q * 0.9); g.lineTo(-q * 0.4, -q * 0.9); g.lineTo(-q * 0.4, q * 0.7); g.lineTo(-q * 0.6, q * 0.7); g.closePath(); g.fill();
      g.fillStyle = '#2b5636'; g.fillRect(-q * 0.72, -q * 1.04, q * 0.7, q * 0.14);
      for (i = 0; i < 3; i++) { g.strokeStyle = 'rgba(160,210,235,.75)'; g.lineWidth = 2.5; var dx = -q * 0.5 + i * q * 0.25, dy = (t * 40 + i * 17) % 40; g.beginPath(); g.moveTo(dx, -q * 0.9 + dy); g.lineTo(dx, -q * 0.9 + dy + 8); g.stroke(); }
    } else if (kata === 'わかめ') {
      var u = L * 0.38;
      for (i = 0; i < 6; i++) {
        var ox = -u * 0.5 + i * u * 0.2, ph2 = t * 3 + i * 0.9; g.strokeStyle = i % 2 ? c1 : c2; g.lineWidth = u * 0.16; g.lineCap = 'round'; g.beginPath(); g.moveTo(ox, -u * 0.9);
        g.bezierCurveTo(ox + Math.sin(ph2) * u * 0.3, -u * 0.4, ox - Math.sin(ph2 + 1) * u * 0.3, u * 0.1, ox + Math.sin(ph2 + 2) * u * 0.25, u * (0.7 + (i % 3) * 0.15)); g.stroke();
        g.strokeStyle = 'rgba(20,50,30,.5)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(ox, -u * 0.9); g.bezierCurveTo(ox + Math.sin(ph2) * u * 0.3, -u * 0.4, ox - Math.sin(ph2 + 1) * u * 0.3, u * 0.1, ox + Math.sin(ph2 + 2) * u * 0.25, u * (0.7 + (i % 3) * 0.15)); g.stroke();
      }
      g.fillStyle = '#244a30'; g.fillRect(-u * 0.62, -u * 0.98, u * 1.25, u * 0.14);
    }
    g.restore();
  }
  HZ.asobiMono.tsuri = function (C) {
    var D = C.D['つり'] || {}, FS = D['魚'] || [{ '名': 'あじ', '重さ': 1, '色': ['#8fa4b0', '#e9eef0'], '形': 'ふつう', 'ひとこと': 'あじ。' }];
    var S = KIT.hiraku({ dai: D['題'] || C.m['名'], tojita: C.tojita }), fb = KIT.fubuki();
    var dan = 'mae', yotei = 0, st = 0, fish = null, cm = 0, shin = false, okuri = -1, wait = 3, fx = 0, fy = 0, ripples = [], gulls = [], i;
    for (i = 0; i < 3; i++) gulls.push({ x: rnd(0, 400), y: rnd(150, 200), v: rnd(14, 26), p: rnd(0, 6) });
    function tameta() { var a = C.oboe('tsuri'); return a && typeof a === 'object' ? a : {}; }
    function erabu() { var sum = 0, j; for (j = 0; j < FS.length; j++) sum += FS[j]['重さ'] || 1; var r = Math.random() * sum; for (j = 0; j < FS.length; j++) { r -= FS[j]['重さ'] || 1; if (r <= 0) return j; } return 0; }
    function botan() {
      if (dan === 'mae') S.botan([{ t: 'なげる', f: nageru, omo: true, id: 'tsuriNageru' }]);
      else if (dan === 'tsureta' || dan === 'nigeta') S.botan([{ t: 'もう一度', f: nageru, omo: true, id: 'tsuriMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'tsuriToji' }]);
      else S.botan([]);
    }
    function setDan(d, ms) { dan = d; st = 0; botan(); S.iu(ms != null ? ms : (D['ことば'] || {})[d] || ''); }
    function target(w, h) { return { x: w * 0.68, y: Math.max(h * 0.46, 250) }; }
    function nageru() { if (dan !== 'mae' && dan !== 'tsureta' && dan !== 'nigeta') return; fish = null; yotei = erabu(); setDan('nage'); }
    function ton() {
      if (dan === 'matsu') nigeru(D['はやい'] || 'はやすぎた! にげられた');
      else if (dan === 'hikari') tsureta();
    }
    function nigeru(msg) { setDan('nigeta', msg); fish = null; }
    function tsureta() {
      fish = FS[okuri >= 0 ? okuri : yotei]; okuri = -1;
      var a = tameta(), nm = fish['名'], dai = fish['大きさ'];
      cm = dai ? Math.round(rnd(dai[0], dai[1])) : 0; shin = !a[nm]; a[nm] = 1; C.oboe('tsuri', a); C.sumi();
      setDan('tsureta', fish['ひとこと']); ripple(fx, fy, 1);
      if (fish['大物']) fb.dasu(S.w / 2, S.h * 0.4, 50); else if (!fish['はずれ']) fb.dasu(S.w / 2, S.h * 0.4, 16);
    }
    function ripple(x, y, big) { ripples.push({ x: x, y: y, t: 0, big: big }); }
    function nami(g, w, y0, y1, t) {
      var k, x;
      for (k = 0; k < 7; k++) {
        var yy = lerp(y0 + 6, y1, k / 7), amp = 1.5 + k * 0.5; g.strokeStyle = 'rgba(255,255,255,' + (0.1 + k * 0.025) + ')'; g.lineWidth = 1.5 + k * 0.3; g.beginPath();
        for (x = 0; x <= w; x += 12) { var y = yy + Math.sin(x * (0.03 + k * 0.004) + t * (0.9 + k * 0.12) + k * 2) * amp; if (x === 0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke();
      }
    }
    function uki(g, x, y, sink, t, ue) {
      g.save(); g.beginPath(); g.rect(x - 40, y - 90, 80, 90 + (ue ? 60 : 2));
      g.clip();
      var yy = y + sink;
      g.strokeStyle = '#6b4a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, yy - 34); g.lineTo(x, yy - 24); g.stroke();
      g.fillStyle = '#d83b2c'; g.beginPath(); g.ellipse(x, yy - 16, 7, 9, 0, 0, 6.2832); g.fill();
      g.fillStyle = '#fff8ea'; g.beginPath(); g.ellipse(x, yy - 3, 8.5, 7, 0, 0, 6.2832); g.fill();
      g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(x - 2.5, yy - 19, 2, 3.5, 0, 0, 6.2832); g.fill();
      g.restore();
    }
    S.mawasu(function (g, w, h, dt, t) {
      st += dt; var hz = Math.max(Math.round(h * 0.3), 236), qY = h - 150, tip = { x: w * 0.5, y: Math.round(h * 0.36) }, tg = target(w, h), i, a;
      var gr = g.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, '#9fd3ea'); gr.addColorStop(1, '#f8efd9'); g.fillStyle = gr; g.fillRect(0, 0, w, hz);
      maru(g, w * 0.2, hz * 0.55, 30, 'rgba(255,240,200,.55)'); maru(g, w * 0.2, hz * 0.55, 22, '#fff2c0');
      KIT.kumo(g, w * 0.3 + Math.sin(t * 0.1) * 12, hz * 0.4, w * 0.5, 'rgba(255,255,255,.85)'); KIT.kumo(g, w * 0.8 - Math.sin(t * 0.08) * 10, hz * 0.7, w * 0.4, 'rgba(255,255,255,.7)');
      var gs = g.createLinearGradient(0, hz, 0, h); gs.addColorStop(0, '#79c0d1'); gs.addColorStop(0.5, '#3f8aa8'); gs.addColorStop(1, '#245f7e'); g.fillStyle = gs; g.fillRect(0, hz, w, h - hz);
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, hz, w, 2);
      g.fillStyle = 'rgba(80,120,140,.55)'; g.beginPath(); g.moveTo(w * 0.55, hz); g.quadraticCurveTo(w * 0.75, hz - 38, w, hz - 12); g.lineTo(w, hz); g.closePath(); g.fill();
      var bx = w * 0.3 + Math.sin(t * 0.2) * 6; g.fillStyle = '#f4efe3'; g.beginPath(); g.moveTo(bx - 28, hz - 8); g.lineTo(bx + 28, hz - 8); g.lineTo(bx + 20, hz + 2); g.lineTo(bx - 22, hz + 2); g.closePath(); g.fill(); g.fillStyle = '#c23a2a'; g.fillRect(bx - 28, hz - 4, 56, 3); g.fillStyle = '#d8d2c0'; g.fillRect(bx - 6, hz - 17, 12, 9); g.fillStyle = '#7a5534'; g.fillRect(bx + 12, hz - 22, 2, 14);
      nami(g, w, hz, h, t);
      for (i = 0; i < gulls.length; i++) { var u = gulls[i]; u.x += u.v * dt; if (u.x > w + 30) { u.x = -30; u.y = rnd(150, hz - 10); } var fl = Math.sin(t * 5 + u.p) * 5, gy = u.y + Math.sin(t * 0.8 + u.p) * 6; g.strokeStyle = '#fbfbf8'; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(u.x - 11, gy + fl); g.quadraticCurveTo(u.x - 5, gy - 6, u.x, gy); g.quadraticCurveTo(u.x + 5, gy - 6, u.x + 11, gy + fl); g.stroke(); }
      var cx, cy, sink = 0;
      if (dan === 'mae') { cx = tip.x + Math.sin(t * 1.6) * 5; cy = tip.y + 60 + Math.sin(t * 2.3) * 3; }
      else if (dan === 'nage') { var u2 = ease(st / 0.8); cx = lerp(tip.x, tg.x, u2); cy = lerp(tip.y + 60, tg.y, u2) - Math.sin(u2 * Math.PI) * 120; if (st >= 0.8) { ripple(tg.x, tg.y, 1); wait = rnd(1.5, 4); setDan('matsu'); } }
      else { cx = tg.x; cy = tg.y; }
      if (dan === 'matsu') {
        cy += Math.sin(t * 2.4) * 2.2; if (Math.random() < 0.02) ripple(cx, cy, 0);
        if (st >= wait) { setDan('hikari'); ripple(cx, cy, 1); }
      } else if (dan === 'hikari') { sink = ease(st / 0.12) * 26; cy += Math.sin(t * 20) * 1; if (st > 1.6) nigeru(D['おそい'] || 'おそかった! にげられた'); }
      else if (dan === 'nigeta') { cy += Math.sin(t * 2.4) * 2.2; }
      fx = cx; fy = cy;
      var kg = (FS[okuri >= 0 ? okuri : yotei] || {})['かげ'] || 1;
      if (dan === 'matsu' && wait - st < 1.2) { var sx2 = lerp(tg.x - 120, tg.x - 20, ease((st - (wait - 1.2)) / 1.2)); g.fillStyle = 'rgba(20,60,90,.28)'; g.beginPath(); g.ellipse(sx2 - (kg - 1) * 14, tg.y + 16 + (kg - 1) * 9, 28 * kg, 9 * kg, 0, 0, 6.2832); g.fill(); }
      if (dan === 'hikari') { g.fillStyle = 'rgba(20,60,90,.32)'; g.beginPath(); g.ellipse(cx + Math.sin(t * 10) * 3 - (kg - 1) * 8, cy + 18 + (kg - 1) * 9, 30 * kg, 10 * kg, Math.sin(t * 10) * 0.2, 0, 6.2832); g.fill(); }
      for (i = ripples.length - 1; i >= 0; i--) { a = ripples[i]; a.t += dt; if (a.t > 1.1) { ripples.splice(i, 1); continue; } var r1 = a.t * (a.big ? 52 : 30); g.strokeStyle = 'rgba(255,255,255,' + (0.7 * (1 - a.t / 1.1)) + ')'; g.lineWidth = 2; g.beginPath(); g.ellipse(a.x, a.y + 2, r1, r1 * 0.3, 0, 0, 6.2832); g.stroke(); if (a.big) { g.beginPath(); g.ellipse(a.x, a.y + 2, r1 * 0.6, r1 * 0.18, 0, 0, 6.2832); g.stroke(); } }
      if (dan !== 'tsureta') {
        g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(tip.x, tip.y); g.quadraticCurveTo((tip.x + cx) / 2, (tip.y + cy) / 2 + 22, cx, cy + sink - 30); g.stroke();
        uki(g, cx, cy, sink, t, dan === 'mae' || dan === 'nage');
      }
      g.fillStyle = '#b8b5ab'; g.fillRect(0, qY, w, h - qY); g.fillStyle = '#d6d3c8'; g.fillRect(0, qY, w, 14); g.fillStyle = 'rgba(70,70,60,.22)'; g.fillRect(0, qY + 14, w, 4);
      g.strokeStyle = 'rgba(70,70,60,.2)'; g.lineWidth = 2; for (i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0, qY + 14 + i * 34); g.lineTo(w, qY + 14 + i * 34); g.stroke(); }
      for (i = 0; i < 4; i++) { g.beginPath(); g.moveTo(w * (0.15 + i * 0.28), qY + 14); g.lineTo(w * (0.15 + i * 0.28) + (i % 2 ? 10 : -10), h); g.stroke(); }
      g.fillStyle = '#3a3a3c'; kaku(g, w * 0.78, qY + 4, 54, 22, 11); g.fill();
      g.fillStyle = '#5a5a58'; kaku(g, w * 0.5, qY - 22, 26, 28, 5); g.fill(); g.fillStyle = '#797975'; g.fillRect(w * 0.5 - 4, qY - 28, 34, 7);
      (function () {
        var jx = w * 0.82, jy = qY - 30; g.fillStyle = '#e8672a'; kaku(g, jx, jy, 20, 36, 6); g.fill(); kaku(g, jx + 24, jy, 20, 36, 6); g.fill(); g.fillStyle = '#c9521c'; g.fillRect(jx + 18, jy + 6, 8, 26);
        g.fillStyle = '#f4f1e4'; g.fillRect(jx, jy + 12, 20, 4); g.fillRect(jx + 24, jy + 12, 20, 4); g.fillStyle = '#2b2320'; g.fillRect(jx, jy + 24, 44, 3);
      })();
      g.fillStyle = '#4b7ab0'; g.beginPath(); g.moveTo(w * 0.66, qY - 24); g.lineTo(w * 0.66 + 38, qY - 24); g.lineTo(w * 0.66 + 32, qY + 6); g.lineTo(w * 0.66 + 6, qY + 6); g.closePath(); g.fill(); g.strokeStyle = '#2e5282'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#8fc3ea'; g.beginPath(); g.ellipse(w * 0.66 + 19, qY - 24, 19, 4, 0, 0, 6.2832); g.fill();
      g.strokeStyle = '#5a3a24'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(w * 0.08, qY + 22); g.quadraticCurveTo(w * 0.3, tip.y + 120, tip.x, tip.y); g.stroke();
      g.strokeStyle = '#a8794a'; g.lineWidth = 3; g.beginPath(); g.moveTo(w * 0.08, qY + 22); g.quadraticCurveTo(w * 0.3, tip.y + 120, tip.x, tip.y); g.stroke();
      g.fillStyle = '#2b2320'; kaku(g, w * 0.04, qY + 8, 40, 26, 10); g.fill(); maru(g, w * 0.04 + 12, qY + 21, 6, '#c9c2b0');
      if (dan === 'tsureta') {
        var kp = ease(st / 0.5), pw = w * 0.9, px = w * 0.05, py = 152, ph2 = h - 264; if (ph2 < 280) ph2 = 280;
        g.fillStyle = 'rgba(251,246,234,' + (0.98 * kp) + ')'; kaku(g, px, py, pw, ph2, 18); g.fill(); g.strokeStyle = IRO.kin; g.lineWidth = 3; g.stroke();
        ji(g, fish['見出し'] || (fish['はずれ'] ? 'あらら…' : 'つれた!'), w / 2, py + 34, 30, IRO.shu, { f: KIT.MIN });
        var fl2 = fish['形'] === 'ながぐつ' || fish['形'] === 'わかめ' ? 0.46 : 0.62, fy2 = py + ph2 * 0.46 + Math.sin(t * 2) * 5;
        for (i = 0; i < 6; i++) { var an = t * 1.2 + i * 1.05; g.fillStyle = 'rgba(255,230,150,' + (0.4 + 0.3 * Math.sin(t * 3 + i)) + ')'; g.beginPath(); g.arc(w / 2 + Math.cos(an) * w * 0.34, fy2 + Math.sin(an) * 50, 3.2, 0, 6.2832); g.fill(); }
        sakana(g, fish['形'], fish['名'], w / 2, fy2, w * 0.6 * kp * (fish['大物'] ? 1.15 : 1) * (fl2 / 0.62 > 0.8 ? 1 : 0.8), fish['色'][0], fish['色'][1], t, false);
        ji(g, fish['名'], w / 2, py + ph2 - 62, 34, IRO.sumi, { f: KIT.MIN });
        ji(g, cm ? cm + ' センチ' : '', w / 2, py + ph2 - 26, 20, '#5d4c40');
        if (shin) { g.save(); g.translate(px + 56, py + 70); g.rotate(-0.2); g.fillStyle = IRO.shu; kaku(g, -44, -16, 88, 32, 8); g.fill(); ji(g, 'はじめて!', 0, 1, 17, '#fff8ea'); g.restore(); }
      }
      fb.kaku(g, dt);
      if (dan === 'hikari') { var k2 = Math.min(1, st / 0.1); ji(g, '!', cx, cy - 58 - Math.sin(st * 20) * 2, 38 * k2, '#ffe34d', { fuchi: '#b0301f', fw: 6 }); }
    });
    S.on('down', function (p) { if (dan === 'matsu' || dan === 'hikari') ton(); });
    S.on('key', function (e) { if (e.key === ' ' || e.key === 'Enter') { if (dan === 'matsu' || dan === 'hikari') ton(); } });
    S.test = {
      dan: function () { return dan; }, sakana: function () { return fish ? fish['名'] : null; },
      nageru: nageru, ton: ton, uo: function (n) { okuri = n; }, machi: function (s) { wait = s; },
      zenbu: function () {
        if (dan === 'mae' || dan === 'nigeta' || dan === 'tsureta') nageru();
        if (dan === 'nage') { st = 0.79; }
        if (dan === 'matsu') { wait = 0; }
        if (dan === 'hikari') ton();
      }
    };
    S.sute(function () { ripples = []; });
    botan(); S.iu(D['案内'] || '「なげる」を トン');
  };
})();
