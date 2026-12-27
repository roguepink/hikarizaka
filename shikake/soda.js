(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var IRO = KIT.IRO;
  function rr(g, x, y, w, h, r, fill) { KIT.kaku(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); }
  function lg(g, x0, y0, x1, y1, st) { var q = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < st.length; i += 2) q.addColorStop(st[i], st[i + 1]); return q; }
  var TARGET = 0.62;
  HZ.asobiMono.soda = function (C) {
    var K = (C.D || {})['商店街_ソーダ'] || {}, V = K['ひとこと'] || {}, ST = K['ステップ'] || ['ソーダを そそぐ', 'アイスを のせる', 'さくらんぼを のせる'];
    var S = KIT.hiraku({ dai: K['題'] || 'クリームソーダ', tojita: C.tojita }), fb = KIT.fubuki();
    var dan = 'sosogu', L = 0, hold = false, spill = false, ov = 0, q = [0, 0, 0], tS = 0, ph = [0.7, 2.1], drop = null, ice = null, cherry = null, wt = 0, wf = null, kan = 0, bub = [], pourT = 0, click0 = 0, kasu = '', force = null, bt = 0;
    var wa = KIT.washi('#f6ecd6'), pat = null;
    function geo(w, h) { var gH = Math.min(230, h * 0.32), gs = gH / 220, gt = h * 0.37, gb = gt + gH; return { cx: w / 2, gt: gt, gb: gb, gH: gH, gs: gs, tw: 132 * gs, bw: 92 * gs, hin: gH - 16, w: w, h: h }; }
    function surf(G) { return G.gb - 14 - Math.min(1, L) * (G.hin - 4); }
    function iw(G, y) { var u = KIT.cl((y - G.gt) / (G.gb - 14 - G.gt), 0, 1); return (G.tw / 2 - 5) + ((G.bw / 2 - 5) - (G.tw / 2 - 5)) * u; }
    function later(sec, f) { wt = sec; wf = f; }
    function setStep(n) { S.daiKaeru((K['題'] || 'クリームソーダ') + ' ' + (n + 1) + '/3'); S.iu(n === 0 ? 'おしている間 そそぐよ。線で はなそう' : (n === 1 ? 'ゆれる アイスを ねらって トン!' : 'さくらんぼも ねらって トン!')); }
    function hajime() {
      dan = 'sosogu'; L = 0; hold = false; spill = false; ov = 0; q = [0, 0, 0]; tS = 0; drop = null; ice = null; cherry = null; wt = 0; wf = null; kan = 0; bub = []; pourT = 0; force = null; setStep(0);
      S.botan([{ t: 'おして そそぐ', f: function () { if (performance.now() - click0 > 400) pourT = Math.max(pourT, 0.3); }, omo: true, id: 'sodaOsu' }]); var b = S.shita.querySelector('#sodaOsu');
      if (b) { b.style.touchAction = 'none'; b.addEventListener('pointerdown', function () { push(true); }); b.addEventListener('pointerup', function () { push(false); }); b.addEventListener('pointercancel', function () { push(false); }); b.addEventListener('pointerleave', function () { push(false); }); }
    }
    function push(on) { if (dan !== 'sosogu') return; if (on) { hold = true; click0 = performance.now(); } else if (hold) { hold = false; click0 = performance.now(); owari1(); } }
    function owari1() {
      if (dan !== 'sosogu' || L < 0.04) return; dan = 'tame'; S.botan([]); var d = Math.abs(L - TARGET); q[0] = spill ? 0 : (d < 0.04 ? 2 : (d < 0.12 ? 1 : 0));
      S.iu(spill ? 'あふれた!' : (q[0] === 2 ? 'ぴったり!' : (L < TARGET ? 'ちょっと すくなめ' : 'ちょっと おおめ')));
      later(0.9, function () { dan = 'ice'; tS = 0; setStep(1); botanTon(); });
    }
    function botanTon() { S.botan([{ t: 'トン!', f: ton, omo: true, id: 'sodaTon' }]); }
    function sx(G, n) { return G.cx + G.tw * 0.8 * Math.sin((n === 1 ? 2.3 : 3.1) * tS + ph[n - 1]); }
    function ton(f) {
      if ((dan !== 'ice' && dan !== 'cherry') || drop) return; var G = geo(S.w, S.h), n = dan === 'ice' ? 1 : 2, x = (f === true) ? G.cx : sx(G, n);
      if (force != null) x = force; drop = { n: n, x: x, y: G.gt - 70 * G.gs - (n === 2 ? 30 : 0), vy: 0, st: 0 }; S.botan([]);
    }
    function tochaku(G) {
      var d = drop, n = d.n, dx;
      if (n === 1) {
        var ys = surf(G), r = 38 * G.gs, half = iw(G, ys);
        if (Math.abs(d.x - G.cx) < half + r * 0.2) { var ix = KIT.cl(d.x, G.cx - (half - r * 0.55), G.cx + (half - r * 0.55)); dx = Math.abs(d.x - G.cx) / (G.tw / 2); q[1] = dx < 0.25 ? 2 : (dx < 0.6 ? 1 : 0); ice = { x: ix, on: true, r: r }; }
        else { var side = d.x > G.cx ? 1 : -1; ice = { x: G.cx + side * (G.tw / 2 + r + 14), on: false, r: r }; q[1] = 0; }
      } else {
        var rc = 11 * G.gs, ys2 = surf(G);
        if (ice && ice.on) { dx = (d.x - ice.x) / ice.r; if (Math.abs(dx) < 0.9) { q[2] = Math.abs(dx) < 0.35 ? 2 : (Math.abs(dx) < 0.8 ? 1 : 0); cherry = { x: d.x, on: 'ice', r: rc }; } else { var s2 = dx > 0 ? 1 : -1; q[2] = 0; cherry = { x: ice.x + s2 * (ice.r + 6), on: 'off', r: rc, s: s2 }; } }
        else { var dd = Math.abs(d.x - G.cx); if (dd < G.tw * 0.3) { q[2] = 1; cherry = { x: d.x, on: 'liq', r: rc }; } else { q[2] = 0; cherry = { x: d.x > G.cx ? G.cx + G.tw / 2 + 24 : G.cx - G.tw / 2 - 24, on: 'off', r: rc, s: d.x > G.cx ? 1 : -1 }; } }
      }
      drop = null; d.st = 0;
      if (n === 1) { dan = 'tame'; later(0.8, function () { dan = 'cherry'; tS = 0; setStep(2); botanTon(); }); }
      else { dan = 'tame'; later(0.8, kansei); }
    }
    function kansei() {
      dan = 'kansei'; kan = 0; var tot = q[0] + q[1] + q[2], c = spill ? 'こぼれ' : (tot >= 5 ? 'すごい' : (q[0] === 0 && L < TARGET - 0.12 ? 'すくない' : 'いい'));
      kasu = KIT.erabu(V[c] || ['できあがり!']); S.daiKaeru('できあがり!'); S.iu(kasu); C.sumi(); if (c === 'すごい') fb.dasu(S.w / 2, S.h * 0.42, 60);
      S.botan([{ t: 'もう一度 つくる', f: hajime, omo: true, id: 'sodaMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'sodaToji' }]);
    }
    S.on('down', function () { if (dan === 'sosogu') push(true); else if (dan === 'ice' || dan === 'cherry') ton(); });
    S.on('up', function () { push(false); });
    S.on('key', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !(e.target && e.target.tagName === 'BUTTON')) { if (dan === 'sosogu') pourT = Math.max(pourT, 0.3); else ton(); } });
    function mokume(g, x, y, w, h, base, dark) {
      g.fillStyle = lg(g, 0, y, 0, y + h, [0, base, 1, dark]); g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(70,40,15,.16)'; g.lineWidth = 1.2;
      for (var i = 0; i < 5; i++) { var yy = y + h * (0.1 + i * 0.2); g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy - 3, x + w * 0.6, yy + 4, x + w, yy - 1); g.stroke(); }
    }
    function pathGlass(g, G, ins) { var a = ins || 0; g.beginPath(); g.moveTo(G.cx - G.tw / 2 + a, G.gt); g.lineTo(G.cx + G.tw / 2 - a, G.gt); g.lineTo(G.cx + G.bw / 2 - a, G.gb - 6); g.quadraticCurveTo(G.cx + G.bw / 2 - a, G.gb, G.cx + G.bw / 2 - 8 - a, G.gb); g.lineTo(G.cx - G.bw / 2 + 8 + a, G.gb); g.quadraticCurveTo(G.cx - G.bw / 2 + a, G.gb, G.cx - G.bw / 2 + a, G.gb - 6); g.closePath(); }
    function bg(g, w, h, G) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); g.fillStyle = pat; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(120,200,150,.10)'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(80,140,110,.12)'; g.lineWidth = 1; for (var x = 0; x < w; x += 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      var ct = G.gb + 14; mokume(g, 0, ct, w, h - ct, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, ct, w, 3);
      for (var i = 0; i < w / 26; i++) { g.fillStyle = i % 2 ? 'rgba(194,58,42,.0)' : 'rgba(255,248,234,.0)'; }
      g.fillStyle = 'rgba(60,30,10,.25)'; g.beginPath(); g.ellipse(G.cx, ct + 4, G.tw * 0.8, 11 * G.gs + 4, 0, 0, 6.3); g.fill(); g.fillStyle = '#fff8ea'; g.beginPath(); g.ellipse(G.cx, ct + 1, G.tw * 0.78, 10 * G.gs + 3, 0, 0, 6.3); g.fill(); g.strokeStyle = '#e9a0a8'; g.lineWidth = 2; g.beginPath(); g.ellipse(G.cx, ct + 1, G.tw * 0.66, 8 * G.gs + 2, 0, 0, 6.3); g.stroke();
    }
    function bin(g, G, th) {
      var mx = G.cx + G.tw * 0.12, my = G.gt - 30 * G.gs; g.save(); g.translate(mx, my); g.rotate(th); var s = 1.1;
      g.fillStyle = 'rgba(50,170,100,.92)'; KIT.kaku(g, -18 * s, -92 * s, 36 * s, 72 * s, 12 * s); g.fill(); KIT.kaku(g, -8 * s, -24 * s, 16 * s, 24 * s, 3 * s); g.fill(); rr(g, -10 * s, -2 * s, 20 * s, 6 * s, 2, '#d9d9d9');
      rr(g, -18 * s, -66 * s, 36 * s, 26 * s, 0, '#fff8ea'); KIT.ji(g, 'SODA', 0, -53 * s, 12 * s, '#2f8f5b', { w: '800', haba: 32 * s }); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-14 * s, -88 * s, 4 * s, 56 * s); g.restore();
    }
    function hyoumen(g, G, ys, t) {
      var a = 2.2 * G.gs; g.beginPath(); g.moveTo(G.cx - G.tw, ys + 4); var x; for (x = -G.tw; x <= G.tw; x += 6) g.lineTo(G.cx + x, ys + Math.sin(t * 3 + x * 0.12) * a); g.lineTo(G.cx + G.tw, ys + 4); g.closePath();
    }
    function glassDraw(g, G, t, dt, vs) {
      var ys = surf(G), i, r;
      pathGlass(g, G, 0); g.fillStyle = 'rgba(235,248,252,.38)'; g.fill();
      if (L > 0.005) {
        g.save(); pathGlass(g, G, 5); g.clip();
        g.fillStyle = lg(g, 0, ys, 0, G.gb, [0, '#6fe29a', 0.5, '#33bd72', 1, '#1f8f58']); g.fillRect(G.cx - G.tw, ys, G.tw * 2, G.gb - ys);
        for (i = 0; i < 3; i++) { var iy = G.gb - 40 * G.gs - i * 38 * G.gs + Math.sin(t * 1.4 + i * 2) * 3 * G.gs, ix = G.cx + (i - 1) * 24 * G.gs + Math.sin(t * 1.1 + i) * 4 * G.gs; if (iy > ys + 12) { g.save(); g.translate(ix, iy); g.rotate(Math.sin(t * 0.9 + i) * 0.15 + i * 0.4); var cs = 30 * G.gs; rr(g, -cs / 2, -cs / 2, cs, cs, 6 * G.gs, 'rgba(255,255,255,.32)'); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.6; KIT.kaku(g, -cs / 2, -cs / 2, cs, cs, 6 * G.gs); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-cs / 2 + 4, -cs / 2 + 4, cs * 0.35, 3); g.restore(); } }
        if (Math.random() < dt * 22 && L > 0.1) bub.push({ x: G.cx + (Math.random() - 0.5) * G.bw * 0.7, y: G.gb - 18, r: (1.2 + Math.random() * 2.4) * G.gs, v: (30 + Math.random() * 40) * G.gs, ph: Math.random() * 6 });
        for (i = bub.length - 1; i >= 0; i--) { var b = bub[i]; b.y -= b.v * dt; b.x += Math.sin(t * 4 + b.ph) * 0.25; if (b.y < ys + 2) { bub.splice(i, 1); continue; } g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.2; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 6.3); g.stroke(); }
        g.restore();
        g.save(); hyoumen(g, G, ys, t); g.clip(); g.restore();
        g.save(); pathGlass(g, G, 5); g.clip(); g.strokeStyle = 'rgba(220,255,235,.85)'; g.lineWidth = 2.4; g.beginPath(); for (var x2 = -G.tw; x2 <= G.tw; x2 += 6) { var yy = ys + Math.sin(t * 3 + x2 * 0.12) * 2.2 * G.gs; if (x2 === -G.tw) g.moveTo(G.cx + x2, yy); else g.lineTo(G.cx + x2, yy); } g.stroke(); g.restore();
      }
      if (ice && ice.on) iceDraw(g, G, ice.x, ys - ice.r * 0.55, ice.r, ys);
      if (cherry && cherry.on === 'ice' && ice) cherryDraw(g, cherry.x, ys - ice.r * 0.55 - ice.r * 0.78 - cherry.r * 0.6, cherry.r);
      if (cherry && cherry.on === 'liq') cherryDraw(g, cherry.x, ys - cherry.r * 0.3, cherry.r);
      pathGlass(g, G, 0); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; g.stroke(); pathGlass(g, G, 3); g.strokeStyle = 'rgba(120,170,190,.5)'; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.42)'; g.beginPath(); g.moveTo(G.cx - G.tw / 2 + 10, G.gt + 8); g.lineTo(G.cx - G.tw / 2 + 20, G.gt + 8); g.lineTo(G.cx - G.bw / 2 + 18, G.gb - 24); g.lineTo(G.cx - G.bw / 2 + 11, G.gb - 24); g.closePath(); g.fill();
      rr(g, G.cx - G.bw / 2 + 2, G.gb - 14, G.bw - 4, 14, 6, 'rgba(210,235,245,.75)'); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(G.cx - G.bw / 2 + 8, G.gb - 12, G.bw * 0.3, 3);
      if (dan === 'kansei') { g.save(); g.translate(G.cx + G.tw * 0.36, G.gt - 22 * G.gs); g.rotate(0.12); for (i = 0; i < 9; i++) { rr(g, -4, i * 13 * G.gs, 8, 13 * G.gs + 1, 0, i % 2 ? '#fff8ea' : '#c23a2a'); } g.rotate(-0.12); g.restore(); }
      if (spill) { var pu = Math.min(1, ov / 1.0); g.fillStyle = 'rgba(70,205,125,.8)'; g.beginPath(); g.ellipse(G.cx, G.gb + 14, G.tw * (0.55 + pu * 0.32), 7 * G.gs + 2, 0, 0, 6.3); g.fill(); g.fillStyle = 'rgba(70,205,125,.85)'; KIT.kaku(g, G.cx + G.tw / 2 - 6, G.gt + 2, 7, (G.gb - G.gt) * Math.min(1, pu * 1.4), 3); g.fill(); }
    }
    function iceDraw(g, G, x, y, r, ys) {
      g.save(); g.translate(x, y); KIT.maru(g, 0, r * 0.4, r, 'rgba(0,0,0,.0)'); g.fillStyle = lg(g, 0, -r, 0, r, [0, '#fffaf0', 1, '#f1dfba']); g.beginPath(); g.arc(0, 0, r, 0, 6.3); g.fill();
      for (var i = 0; i < 7; i++) { var a = i / 7 * 6.3 + 0.3; KIT.maru(g, Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.5 + r * 0.5, r * 0.2, '#fff4de'); } g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.ellipse(-r * 0.35, -r * 0.4, r * 0.22, r * 0.14, -0.6, 0, 6.3); g.fill();
      g.restore();
      g.save(); pathGlass(g, G, 5); g.clip(); g.fillStyle = 'rgba(60,200,120,.16)'; g.fillRect(G.cx - G.tw, ys, G.tw * 2, 60); g.restore();
    }
    function cherryDraw(g, x, y, r) {
      g.strokeStyle = '#3f6b4a'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y - r * 0.6); g.quadraticCurveTo(x + r * 0.6, y - r * 2.0, x + r * 1.4, y - r * 2.2); g.stroke();
      g.fillStyle = lg(g, x - r, y - r, x + r, y + r, [0, '#f2574e', 1, '#9e1a1a']); g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(x - r * 0.38, y - r * 0.4, r * 0.25, r * 0.16, -0.6, 0, 6.3); g.fill();
    }
    function scoop(g, G, x, y, r, t) {
      g.save(); g.translate(x, y); g.strokeStyle = '#b8bcc4'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(r * 0.4, r * 0.2); g.lineTo(r * 2.4, -r * 1.2); g.stroke(); g.strokeStyle = '#e8ebf0'; g.lineWidth = 3; g.beginPath(); g.moveTo(r * 0.4, r * 0.1); g.lineTo(r * 2.4, -r * 1.3); g.stroke();
      g.fillStyle = lg(g, 0, 0, 0, r * 0.8, [0, '#cfd3da', 1, '#8e939c']); g.beginPath(); g.ellipse(0, r * 0.45, r * 0.95, r * 0.5, 0, 0, 6.3); g.fill(); iceDraw(g, G, 0, 0, r, 9999); g.restore();
    }
    function pinset(g, x, y, r) { g.strokeStyle = '#a0a4ac'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - r * 1.4, y - 70); g.lineTo(x - r * 0.5, y - r * 0.2); g.moveTo(x + r * 1.4, y - 70); g.lineTo(x + r * 0.5, y - r * 0.2); g.stroke(); rr(g, x - r * 1.6, y - 78, r * 3.2, 10, 4, '#7a7f88'); }
    function frame(g, w, h, dt, t) {
      var G = geo(w, h), i;
      if (wt > 0) { wt -= dt; if (wt <= 0 && wf) { var f = wf; wf = null; f(); } }
      if (dan === 'sosogu') {
        var pour = hold || pourT > 0; if (pourT > 0) pourT -= dt;
        if (pour) { L += dt * 0.34; if (L >= 1) { L = 1; spill = true; ov += dt; if (ov > 0.7) { hold = false; owari1(); } } }
      }
      if (dan === 'ice' || dan === 'cherry') { if (!drop) tS += dt; }
      if (spill && dan !== 'sosogu') ov = Math.min(1.5, ov + dt);
      if (drop) { var d = drop, n = d.n; d.vy += 1500 * dt; d.y += d.vy * dt; var ys = surf(G), land = n === 1 ? (Math.abs(d.x - G.cx) < iw(G, ys) + 38 * G.gs * 0.2 ? ys - 38 * G.gs * 0.55 : G.gb + 6 - 38 * G.gs * 0.4) : (ice && ice.on && Math.abs(d.x - ice.x) < ice.r * 0.9 ? ys - ice.r * 0.55 - ice.r * 0.78 - 11 * G.gs * 0.6 : (Math.abs(d.x - G.cx) < G.tw * 0.3 ? ys - 3 : G.gb + 8 - 11 * G.gs)); if (d.y >= land) { d.y = land; tochaku(G); } }
      bg(g, w, h, G);
      g.save(); var vs = 1; if (dan === 'kansei') { kan += dt; vs = 1 + 0.22 * KIT.ease(kan / 0.6); g.translate(G.cx, G.gb); g.scale(vs, vs); g.translate(-G.cx, -G.gb); }
      if (dan === 'sosogu') {
        var ly = G.gb - 14 - TARGET * (G.hin - 4); g.strokeStyle = '#c23a2a'; g.lineWidth = 3; g.setLineDash([7, 5]); g.beginPath(); g.moveTo(G.cx - iw(G, ly) - 4, ly); g.lineTo(G.cx + iw(G, ly) + 40, ly); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#c23a2a'; g.beginPath(); g.moveTo(G.cx + iw(G, ly) + 6, ly); g.lineTo(G.cx + iw(G, ly) + 18, ly - 7); g.lineTo(G.cx + iw(G, ly) + 18, ly + 7); g.fill(); KIT.ji(g, 'ここまで', G.cx + iw(G, ly) + 58, ly - 18, 17, '#c23a2a', { fuchi: 'rgba(255,248,234,.95)' });
      }
      glassDraw(g, G, t, dt, vs);
      if (drop) { if (drop.n === 1) iceDraw(g, G, drop.x, drop.y, 38 * G.gs, 9999); else cherryDraw(g, drop.x, drop.y, 11 * G.gs); }
      else if (dan === 'ice') scoop(g, G, sx(G, 1), G.gt - 70 * G.gs, 38 * G.gs, t);
      else if (dan === 'cherry') { var cx2 = sx(G, 2), cyy = G.gt - 70 * G.gs - 30; pinset(g, cx2, cyy, 11 * G.gs); cherryDraw(g, cx2, cyy, 11 * G.gs); }
      if (ice && !ice.on) iceDraw(g, G, ice.x, G.gb + 10 - ice.r * 0.3, ice.r, 9999);
      if (cherry && cherry.on === 'off') cherryDraw(g, cherry.x, (ice && ice.on ? surf(G) - ice.r * 0.55 : G.gb + 8) + (ice && ice.on ? ice.r * 1.5 : 0) - cherry.r * 0.2, cherry.r);
      if (dan === 'sosogu') {
        var th = (hold || pourT > 0) ? 1.15 : 0.5; bt += (th - bt) * Math.min(1, dt * 7); bin(g, G, bt);
        if (hold || pourT > 0) { var my2 = G.gt - 30 * G.gs, ysu = surf(G); g.fillStyle = 'rgba(80,210,130,.85)'; g.fillRect(G.cx + G.tw * 0.12 - 3, my2, 6, Math.max(0, ysu - my2)); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(G.cx + G.tw * 0.12 - 2, my2, 1.5, Math.max(0, ysu - my2)); }
      }
      g.restore();
      if (dan === 'kansei') {
        var ct = G.gb + 14, nm = ['ソーダ', 'アイス', 'さくらんぼ'], mk = ['△', '○', '◎'];
        for (i = 0; i < 3; i++) { var xx = w * (0.18 + i * 0.32); KIT.ji(g, nm[i], xx, ct + 56, 16, IRO.sumi, { haba: w * 0.3 }); KIT.ji(g, mk[q[i]], xx, ct + 88, 30, q[i] === 2 ? '#c23a2a' : (q[i] === 1 ? IRO.kon : '#7a5534')); }
        var sp = Math.sin(t * 3); if (q[0] + q[1] + q[2] >= 5 && !spill) for (i = 0; i < 5; i++) { var a = t * 0.8 + i * 1.26; KIT.ji(g, '✦', G.cx + Math.cos(a) * G.tw * 1.1, G.gt + 40 + Math.sin(a) * 60, 18 + sp * 4, '#d8a740'); }
      }
      fb.kaku(g, dt);
    }
    S.mawasu(frame);
    S.test = {
      dan: function () { return dan; }, level: function () { return L; }, q: function () { return q.slice(); },
      oku: function (sec) { hold = true; var n = Math.round(sec * 60), i; for (i = 0; i < n && dan === 'sosogu'; i++) S._loop1(1 / 60); push(false); },
      ton: function (f) { ton(f); }, step: function (sec) { var n = Math.round(sec * 60), i; for (i = 0; i < n; i++) S._loop1(1 / 60); },
      seikou: function () { hajime(); S.test.oku(TARGET / 0.34); S.test.step(1.2); S.test.ton(true); S.test.step(1.6); S.test.ton(true); S.test.step(1.6); return dan; }
    };
    hajime();
  };
})();
