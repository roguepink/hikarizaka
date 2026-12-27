(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  function el(tag, par, txt, css) { var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (css) e.style.cssText = css; if (par) par.appendChild(e); return e; }
  function ori(g, s, px, maxW) {
    g.font = '700 ' + px + 'px ' + KIT.GO; var tk = String(s).split(' '), L = [], cur = '', i, t;
    for (i = 0; i < tk.length; i++) { t = cur ? cur + ' ' + tk[i] : tk[i]; if (cur && g.measureText(t).width > maxW) { L.push(cur); cur = tk[i]; } else cur = t; }
    if (cur) L.push(cur); return L;
  }
  var OM = 1.1, OMEGA = 2.2, CH = 2.2, HI = 3.3, KICK = 1.5, GR = 9.8;
  function meter(d) { return (d < 0 ? 'うしろへ ' : '') + Math.abs(Math.round(d * 10) / 10).toFixed(1) + 'メートル'; }
  function ext(r) { return Math.abs(Math.sin(r)) * 13 + Math.abs(Math.cos(r)) * 8; }
  function kutsu(g, x, y, r, sc) {
    g.save(); g.translate(x, y); g.rotate(r); g.scale(sc, sc);
    g.fillStyle = 'rgba(0,0,0,.0)'; g.beginPath(); g.moveTo(-13, 3); g.lineTo(-13, -4); g.quadraticCurveTo(-12, -9, -7, -8.5); g.lineTo(-3, -8); g.quadraticCurveTo(-1, -4, 3, -4.5); g.quadraticCurveTo(10, -5, 13, 0); g.lineTo(13, 3); g.closePath();
    g.fillStyle = '#d8453a'; g.fill(); g.strokeStyle = '#8e2318'; g.lineWidth = 1.2; g.stroke();
    g.fillStyle = '#f7efdd'; KIT.kaku(g, -14, 2.5, 28, 5.5, 2.5); g.fill(); g.strokeStyle = '#9a8660'; g.lineWidth = 1; g.stroke();
    g.fillStyle = '#fbf6ea'; g.beginPath(); g.moveTo(5, -4.4); g.quadraticCurveTo(10, -4.4, 13, 0); g.lineTo(13, 2.6); g.lineTo(5, 2.6); g.closePath(); g.fill();
    g.strokeStyle = '#fbf6ea'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(-2.5, -6); g.lineTo(0.5, -3); g.moveTo(-5, -7.5); g.lineTo(-1.5, -4); g.moveTo(0.5, -7); g.lineTo(2, -4.5); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-8, -2.5, 2.6, 1.2, -0.5, 0, 6.3); g.fill();
    g.restore();
  }
  function ki(g, x, y, s, sway) {
    g.fillStyle = '#7a5534'; g.beginPath(); g.moveTo(x - s * 0.06, y); g.lineTo(x - s * 0.04, y - s * 0.62); g.lineTo(x + s * 0.04, y - s * 0.62); g.lineTo(x + s * 0.07, y); g.closePath(); g.fill();
    var cx = x + sway, cy = y - s * 0.78; KIT.maru(g, cx - s * 0.2, cy + s * 0.06, s * 0.27, '#4f8f4b'); KIT.maru(g, cx + s * 0.2, cy + s * 0.08, s * 0.25, '#4f8f4b'); KIT.maru(g, cx, cy - s * 0.1, s * 0.3, '#5fa257'); KIT.maru(g, cx - s * 0.08, cy - s * 0.17, s * 0.15, '#78b86a');
  }
  HZ.asobiMono.kutsu = function (C) {
    var Q = C.D['外_くつ'] || {}, N = Q['回数'] || 3, K = Q['ことば'] || {}, WX = Q['天気'] || {}, S = KIT.hiraku({ dai: Q['題'] || 'くつとばし', tojita: C.tojita });
    var dan = '', n = 0, rec = [], ts = 0, sh = null, fb = KIT.fubuki(), k = null, blocks = [], mt = 0, best = C.oboe('kutsu') || 0, tenki = '', pv = 0, kakuteiT = 0;
    function amp() { return OM * Math.min(1, 0.42 + 0.3 * ts); }
    function ampD() { return ts < 1.94 ? OM * 0.3 : 0; }
    function theta() { return amp() * Math.sin(OMEGA * ts - 1.5708); }
    function thetaD() { var ph = OMEGA * ts - 1.5708; return ampD() * Math.sin(ph) + amp() * OMEGA * Math.cos(ph); }
    function sute() { if (k && k.parentNode) k.parentNode.removeChild(k); k = null; }
    function kamae() { dan = 'kamae'; sh = null; ts = 0; S.iu((n + 1) + '回め ' + (Q['せつめい'] || 'ふりあがる とちゅうで えいっ!')); S.botan([{ t: '👟 えいっ!', f: function () { nageru(); }, omo: true, id: 'kuEi' }]); }
    function hajime() { sute(); n = 0; rec = []; kamae(); }
    function nageru() {
      if (dan !== 'kamae') return; var th = theta(), v = KICK * CH * thetaD(), vx = v * Math.cos(th), vy = v * Math.sin(th), kind;
      if (th > 0.3 && Math.abs(v) < 1.3) { vy += 5.6 * (1 - Math.abs(v) / 1.3); vx = vx * 0.3; kind = 'ue'; } else kind = v < 0.8 ? 'ushiro' : '';
      sh = { x: CH * Math.sin(th), y: HI - CH * Math.cos(th), vx: vx, vy: vy, r: -th, w: (Math.random() < 0.5 ? -1 : 1) * KIT.rnd(3.5, 8.5), kind: kind, tt: 0, bn: 0, rest: false, goal: 0, rt: 0 };
      dan = 'tobu'; S.iu(''); S.botan([]);
    }
    function kimaru() {
      var d = sh.x, c = Math.cos(sh.r), wx = c > 0.55 ? 'omote' : c < -0.55 ? 'ura' : 'yoko', kind = sh.kind;
      if (!kind) kind = d >= 7 ? 'tooku' : d >= 3.5 ? 'futsuu' : d < 0 ? 'ushiro' : 'chikai'; if (d < 0) kind = 'ushiro';
      sh.wx = wx; sh.goal = wx === 'omote' ? 0 : wx === 'ura' ? Math.PI : (sh.r > 0 ? 1.25 : -1.25); sh.goal += Math.round((sh.r - sh.goal) / 6.2832) * 6.2832; sh.rest = true; sh.rt = 0;
      rec.push(Math.round(d * 10) / 10); tenki = wx; if (d > 8) fb.dasu(S.w * 0.5, S.h * 0.3, 40);
      blocks = [{ s: meter(d), px: 30, col: '#c23a2a' }]; var L = ori(S.cv.getContext('2d'), KIT.erabu(K[kind] || ['']), 19, Math.min(S.w - 40, 340) - 36), i; for (i = 0; i < L.length; i++) blocks.push({ s: L[i], px: 19, col: '#2b2320' });
      L = ori(S.cv.getContext('2d'), WX[wx] || '', 17, Math.min(S.w - 40, 340) - 36); for (i = 0; i < L.length; i++) blocks.push({ s: L[i], px: 17, col: '#22335c', gap: i ? 0 : 6 });
      mt = 0; dan = 'kotoba';
    }
    function owari() {
      dan = 'owari'; sh = null; S.iu(''); var bm = 0, i; for (i = 0; i < rec.length; i++) if (rec[i] > bm) bm = rec[i]; if (bm > best) { best = bm; C.oboe('kutsu', best); }
      var R = Q['けっか'] || {}, t = bm >= 7.5 ? R['遠い'] : bm >= 4.5 ? R['ふつう'] : bm > 0 ? R['近い'] : R['なし'];
      k = S.naka(); k.id = 'kuKami'; k.style.cssText = 'top:' + Math.round(S.h * 0.26) + 'px;bottom:96px;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:flex;flex-direction:column;gap:8px;font-size:17px;line-height:1.7;font-weight:600;text-align:center;word-break:keep-all;overflow-wrap:anywhere';
      el('div', k, 'いちばん 遠く', 'font-size:16px;color:#5d4c40'); el('div', k, meter(bm), 'font-size:36px;line-height:1.2;color:#c23a2a;font-weight:800');
      for (i = 0; i < rec.length; i++) el('div', k, (i + 1) + '回め  ' + meter(rec[i]), 'font-size:17px;color:#22335c'); el('div', k, t || '');
      el('div', k, 'これまでの 一番: ' + meter(best), 'font-size:16px;color:#5d4c40'); if (Q['むかし']) el('div', k, Q['むかし'], 'font-size:16px;color:#5d4c40');
      if (bm >= 7.5) fb.dasu(S.w / 2, S.h * 0.25, 50); C.sumi();
      S.botan([{ t: 'もう一度', f: hajime, id: 'kuMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'kuToji' }]);
    }
    function fukuro(g, x, y, ww, L) {
      var hh = 18, i; for (i = 0; i < L.length; i++) hh += L[i].px * 1.45 + (L[i].gap || 0);
      g.fillStyle = 'rgba(251,246,234,.96)'; KIT.kaku(g, x - ww / 2, y, ww, hh, 16); g.fill(); g.strokeStyle = '#c23a2a'; g.lineWidth = 2; g.stroke();
      var yy = y + 10; for (i = 0; i < L.length; i++) { yy += (L[i].gap || 0); KIT.ji(g, L[i].s, x, yy + L[i].px * 0.72, L[i].px, L[i].col, { haba: ww - 20 }); yy += L[i].px * 1.45; }
    }
    S.mawasu(function (g, w, h, dt, t) {
      var gY = h * 0.74, ox = w * 0.13, ppm = (w * 0.87 - 8) / 10.6, i, x, y, gr;
      function wx(m) { return ox + m * ppm; }
      gr = g.createLinearGradient(0, 0, 0, gY); gr.addColorStop(0, '#8cc4ea'); gr.addColorStop(1, '#eaf3df'); g.fillStyle = gr; g.fillRect(0, 0, w, gY);
      KIT.maru(g, w * 0.82, h * 0.12, 70, 'rgba(255,244,200,.35)'); KIT.maru(g, w * 0.82, h * 0.12, 34, '#fff1b8');
      for (i = 0; i < 3; i++) { x = ((t * (5 + i * 3) + i * 150) % (w + 180)) - 90; KIT.kumo(g, x, h * (0.2 + i * 0.075), 96 + i * 26, 'rgba(255,255,255,.88)'); }
      g.fillStyle = '#b5d3a0'; g.beginPath(); g.moveTo(0, gY - h * 0.1); g.quadraticCurveTo(w * 0.3, gY - h * 0.2, w * 0.55, gY - h * 0.1); g.quadraticCurveTo(w * 0.8, gY - h * 0.03, w, gY - h * 0.12); g.lineTo(w, gY); g.lineTo(0, gY); g.closePath(); g.fill();
      ki(g, w * 0.66, gY - 8, h * 0.23, Math.sin(t * 1.1) * 2.5); ki(g, w * 0.92, gY - 6, h * 0.17, Math.sin(t * 0.9 + 1) * 2); ki(g, w * 0.4, gY - 6, h * 0.12, Math.sin(t * 1.3 + 2) * 1.5);
      for (i = 0; i < 9; i++) KIT.maru(g, w * (i * 0.13 + 0.02), gY - 4, 16 + (i % 3) * 5, i % 2 ? '#4a8a48' : '#58985a', 12 + (i % 3) * 4);
      g.strokeStyle = '#a7886a'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, gY - 22); g.lineTo(w, gY - 22); g.stroke(); g.lineWidth = 3; for (i = 0; i < 16; i++) { g.beginPath(); g.moveTo(i * 28 + 6, gY - 30); g.lineTo(i * 28 + 6, gY - 4); g.stroke(); }
      g.fillStyle = '#6fae55'; g.fillRect(0, gY - 4, w, 14); g.fillStyle = '#e6d3a3'; g.fillRect(0, gY + 8, w, h * 0.1); g.fillStyle = '#d6bf8a'; g.fillRect(0, gY + 8 + h * 0.1, w, h);
      g.strokeStyle = 'rgba(60,110,40,.55)'; g.lineWidth = 1.5; for (i = 0; i < 40; i++) { x = (i * 29.7) % w; var sw = Math.sin(t * 2.2 + i) * 2.2; g.beginPath(); g.moveTo(x, gY + 4); g.lineTo(x + sw, gY - 8 - (i % 3) * 2); g.moveTo(x + 3, gY + 4); g.lineTo(x + 3 + sw, gY - 6); g.stroke(); }
      for (i = 0; i <= 10; i++) { g.strokeStyle = i % 5 === 0 ? 'rgba(194,58,42,.8)' : 'rgba(255,255,255,.9)'; g.lineWidth = i % 5 === 0 ? 3 : 2; g.beginPath(); g.moveTo(wx(i), gY + 8); g.lineTo(wx(i), gY + 8 + h * 0.045); g.stroke(); KIT.ji(g, String(i), wx(i), gY + 8 + h * 0.075, 16, '#5b4630', { fuchi: 'rgba(255,248,230,.9)', fw: 3 }); }
      var pxP = wx(0), pyP = gY - HI * ppm; g.strokeStyle = '#8a929c'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(pxP, pyP); g.lineTo(wx(-1.3), gY); g.moveTo(pxP, pyP); g.lineTo(wx(1.3), gY); g.stroke(); g.strokeStyle = '#6b737d'; g.lineWidth = 3; g.beginPath(); g.moveTo(wx(-0.7), gY - HI * 0.5 * ppm); g.lineTo(wx(0.7), gY - HI * 0.5 * ppm); g.stroke();
      ts += dt; var th = theta(), sx = pxP + CH * Math.sin(th) * ppm, sy = pyP + CH * Math.cos(th) * ppm;
      KIT.maru(g, sx, gY + 4, 20, 'rgba(40,60,30,.2)', 4);
      g.strokeStyle = '#5b636d'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(pxP - 3, pyP); g.lineTo(sx - 3, sy); g.stroke(); g.strokeStyle = '#80888f'; g.beginPath(); g.moveTo(pxP + 3, pyP); g.lineTo(sx + 3, sy); g.stroke();
      g.save(); g.translate(sx, sy); g.rotate(-th); g.fillStyle = '#c28a3c'; KIT.kaku(g, -23, -4, 46, 9, 4); g.fill(); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(-20, -4, 40, 2.5); g.strokeStyle = '#7a5534'; g.lineWidth = 1.4; KIT.kaku(g, -23, -4, 46, 9, 4); g.stroke();
      if (dan === 'kamae') kutsu(g, 0, -4 - 11, 0, 1.55); g.restore();
      g.fillStyle = '#8a929c'; g.beginPath(); g.arc(pxP, pyP, 6, 0, 6.2832); g.fill(); g.fillStyle = '#5b636d'; g.beginPath(); g.arc(pxP, pyP, 2.5, 0, 6.2832); g.fill();
      g.strokeStyle = '#9aa2ab'; g.lineWidth = 7; g.beginPath(); g.moveTo(pxP - 16, pyP); g.lineTo(pxP + 16, pyP); g.stroke();
      for (i = 0; i < rec.length; i++) if (rec[i] > 0) { var fx = wx(Math.min(10.4, rec[i])); g.strokeStyle = '#6b4a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(fx, gY + 2); g.lineTo(fx, gY - 34); g.stroke(); g.fillStyle = ['#c23a2a', '#22335c', '#3f6b4a'][i % 3]; g.beginPath(); g.moveTo(fx, gY - 34); g.lineTo(fx + 15, gY - 29); g.lineTo(fx, gY - 24); g.closePath(); g.fill(); }
      if (sh) {
        if (!sh.rest) {
          var st = 0, ds = 1 / 120, nn = Math.max(1, Math.round(dt / ds)); sh.tt += dt;
          for (st = 0; st < nn && !sh.rest; st++) {
            sh.vy -= GR * ds; sh.x += sh.vx * ds; sh.y += sh.vy * ds; sh.r += sh.w * ds;
            if (sh.y <= 0.05 && sh.vy < 0) { sh.y = 0.05; if (sh.bn < 2 && sh.vy < -1.6) { sh.vy = -sh.vy * 0.25; sh.vx *= 0.4; sh.w *= 0.45; sh.bn++; } else { sh.vy = 0; sh.vx *= 1 - 5 * ds; sh.w *= 1 - 5 * ds; sh.bn = 9; if (Math.abs(sh.vx) < 0.12 && Math.abs(sh.w) < 0.6) kimaru(); } }
            if (sh.x > 10.4) { sh.x = 10.4; sh.vx = 0; }
          }
          if (sh.tt > 5.5 && !sh.rest) { sh.y = 0.05; sh.vx = sh.vy = sh.w = 0; kimaru(); }
        } else { sh.rt += dt; var q = KIT.ease(sh.rt / 0.35); sh.rr = sh.r + (sh.goal - sh.r) * q; }
        var rr = sh.rest ? sh.rr : sh.r, cx = wx(sh.x), cyy = gY - Math.max(0, sh.y) * ppm - ext(rr) * 1.55 + 5; kutsu(g, cx, cyy, rr, 1.55);
        if (sh.rest) { var a = Math.min(1, sh.rt / 0.5), wy = gY - 64 - Math.sin(sh.rt * 3) * 2; g.globalAlpha = a; var wxx = Math.max(24, Math.min(w - 24, cx)); wy -= 10;
          if (sh.wx === 'omote') { g.strokeStyle = '#f2b43a'; g.lineWidth = 3; for (i = 0; i < 8; i++) { var an = i / 8 * 6.2832 + t * 0.5; g.beginPath(); g.moveTo(wxx + Math.cos(an) * 17, wy + Math.sin(an) * 17); g.lineTo(wxx + Math.cos(an) * 25, wy + Math.sin(an) * 25); g.stroke(); } KIT.maru(g, wxx, wy, 12, '#f7c84a'); }
          else if (sh.wx === 'yoko') { KIT.kumo(g, wxx, wy, 56, '#e8edf2'); KIT.kumo(g, wxx + 10, wy + 6, 40, '#cfd8e1'); }
          else { KIT.kumo(g, wxx, wy - 6, 56, '#8e9bab'); g.strokeStyle = '#4f86c6'; g.lineWidth = 3; g.lineCap = 'round'; for (i = 0; i < 3; i++) { var dy = (t * 40 + i * 9) % 22; g.beginPath(); g.moveTo(wxx - 14 + i * 14 - 2, wy + 8 + dy); g.lineTo(wxx - 14 + i * 14 - 5, wy + 16 + dy); g.stroke(); } }
          g.globalAlpha = 1; }
      }
      if (dan === 'kamae') { g.fillStyle = 'rgba(20,31,61,.0)'; }
      if (dan === 'kotoba') { mt += dt; var ww = Math.min(w - 40, 340); g.globalAlpha = Math.min(1, mt / 0.2); fukuro(g, w / 2, h * 0.125, ww, blocks); g.globalAlpha = 1; if (mt > 3.4) { if (n + 1 >= N) { n++; owari(); } else { n++; kamae(); } } }
      fb.kaku(g, dt);
    });
    S.on('down', function () { nageru(); });
    S.sute(function () { sute(); });
    S.test = {
      dan: function () { return dan; }, n: function () { return n; }, rec: function () { return rec; },
      nageru: function (kind) {
        if (kind) { var p = typeof kind === 'number' ? Math.asin(kind) : kind === 'yoi' ? Math.asin(0.45) : kind === 'ushiro' ? 3.1416 - Math.asin(-0.4) : 1.5708; ts = (p + 1.5708) / OMEGA + 12.566 / OMEGA * 2; }
        nageru();
      }
    };
    hajime();
  };
})();
