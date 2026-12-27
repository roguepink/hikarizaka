(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var IRO = KIT.IRO;
  function rr(g, x, y, w, h, r, fill) { KIT.kaku(g, x, y, w, h, r); g.fillStyle = fill; g.fill(); }
  function lg(g, x0, y0, x1, y1, st) { var q = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < st.length; i += 2) q.addColorStop(st[i], st[i + 1]); return q; }
  var TARGET = 0.7;
  HZ.asobiMono.soda = function (C) {
    var K = (C.D || {})['商店街_ソーダ'] || {}, RS = K['結果'] || {};
    var S = KIT.hiraku({ dai: K['題'] || 'クリームソーダ', tojita: C.tojita }), fb = KIT.fubuki();
    var dan = 'sosogu', L = 0, kt = 0, kind = '', bub = [], bt = 0, kan = 0, wa = KIT.washi('#f6ecd6'), pat = null, hold = 0, AI = K['アイス'] || [{ e: 'kuma', 文: 'アイスが くまに なった!' }], ai = AI[0], mae = -1, okuri = -1, awaT = 0;
    function geo(w, h) { var gH = Math.min(230, h * 0.32), gs = gH / 220, gt = h * 0.37, gb = gt + gH; return { cx: w / 2, gt: gt, gb: gb, gH: gH, gs: gs, tw: 132 * gs, bw: 92 * gs, hin: gH - 16, w: w, h: h }; }
    function surf(G, l) { return G.gb - 14 - Math.min(1, l) * (G.hin - 4); }
    function hajime() {
      dan = 'sosogu'; L = 0; kt = 0; kind = ''; bub = []; kan = 0; hold = 0; S.daiKaeru(K['題'] || 'クリームソーダ'); S.iu(K['ひとこと'] || 'ここまで来たら トン');
      S.botan([{ t: K['ボタン'] || 'トンで とめる', f: ton, omo: true, id: 'sodaTon' }]);
    }
    function ton() {
      if (dan !== 'sosogu' || L < 0.04) return; L = Math.max(0.1, L); dan = 'ice'; kt = 0; S.botan([]); mae = Math.floor(Math.random() * AI.length) === mae ? (mae + 1) % AI.length : Math.floor(Math.random() * AI.length); if (okuri >= 0) mae = okuri; ai = AI[mae];
      kind = Math.abs(L - TARGET) <= 0.1 ? 'ちょうど' : (L < TARGET ? 'すくない' : 'おおい');
      S.iu(KIT.erabu(RS[kind] || ['']));
    }
    function kansei() {
      dan = 'kansei'; kan = 0; S.daiKaeru('できあがり!'); S.iu(ai['文'] || 'できあがり!'); C.sumi(); fb.dasu(S.w / 2, S.h * 0.4, 56);
      S.botan([{ t: 'もう一度 つくる', f: hajime, omo: true, id: 'sodaMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'sodaToji' }]);
    }
    S.on('down', function () { ton(); });
    S.on('key', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !(e.target && e.target.tagName === 'BUTTON')) ton(); });
    function mokume(g, x, y, w, h, base, dark) {
      g.fillStyle = lg(g, 0, y, 0, y + h, [0, base, 1, dark]); g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(70,40,15,.16)'; g.lineWidth = 1.2;
      for (var i = 0; i < 5; i++) { var yy = y + h * (0.1 + i * 0.2); g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy - 3, x + w * 0.6, yy + 4, x + w, yy - 1); g.stroke(); }
    }
    function pathGlass(g, G, ins) { var a = ins || 0; g.beginPath(); g.moveTo(G.cx - G.tw / 2 + a, G.gt); g.lineTo(G.cx + G.tw / 2 - a, G.gt); g.lineTo(G.cx + G.bw / 2 - a, G.gb - 6); g.quadraticCurveTo(G.cx + G.bw / 2 - a, G.gb, G.cx + G.bw / 2 - 8 - a, G.gb); g.lineTo(G.cx - G.bw / 2 + 8 + a, G.gb); g.quadraticCurveTo(G.cx - G.bw / 2 + a, G.gb, G.cx - G.bw / 2 + a, G.gb - 6); g.closePath(); }
    function bin(g, G, th) {
      var mx = G.cx + G.tw * 0.12, my = G.gt - 30 * G.gs; g.save(); g.translate(mx, my); g.rotate(th); var s = 1.1;
      g.fillStyle = 'rgba(50,170,100,.92)'; KIT.kaku(g, -18 * s, -92 * s, 36 * s, 72 * s, 12 * s); g.fill(); KIT.kaku(g, -8 * s, -24 * s, 16 * s, 24 * s, 3 * s); g.fill(); rr(g, -10 * s, -2 * s, 20 * s, 6 * s, 2, '#d9d9d9');
      rr(g, -18 * s, -66 * s, 36 * s, 26 * s, 0, '#fff8ea'); KIT.ji(g, 'SODA', 0, -53 * s, 12 * s, '#2f8f5b', { w: '800', haba: 32 * s }); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-14 * s, -88 * s, 4 * s, 56 * s); g.restore();
    }
    function iceMae(g, r, t) {
      var e = ai.e, d, i;
      if (e === 'dan') { [[0, -r * 1.12, 0.74], [0, -r * 1.94, 0.52]].forEach(function (q, j) { var x = Math.sin(t * 2.4 + j) * r * 0.1 * (j + 1), R = r * q[2]; KIT.maru(g, x, q[1], R, lg(g, 0, q[1] - R, 0, q[1] + R, j ? [0, '#ffe3ea', 1, '#f3a9bb'] : [0, '#e8f7d6', 1, '#b5d98a'])); for (i = 0; i < 6; i++) KIT.maru(g, x + (i - 2.5) * R * 0.36, q[1] + R * 0.72, R * 0.22, j ? '#f9c3d0' : '#cfe9ac'); KIT.maru(g, x - R * 0.35, q[1] - R * 0.4, R * 0.2, 'rgba(255,255,255,.8)', R * 0.12, -0.6); }); return; }
      for (d = -1; d <= 1; d += 2) {
        if (e === 'kuma') { KIT.maru(g, d * r * 0.72, -r * 0.74, r * 0.36, '#6e4226'); KIT.maru(g, d * r * 0.72, -r * 0.74, r * 0.24, '#8a5834'); }
        else if (e === 'usagi') { g.save(); g.translate(d * r * 0.42, -r * 1.3); g.rotate(d * 0.16 + Math.sin(t * 3) * 0.04); rr(g, -r * 0.18, -r * 0.62, r * 0.36, r * 1.2, r * 0.14, '#e8b468'); g.strokeStyle = 'rgba(150,90,30,.5)'; g.lineWidth = 1.6; for (i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(-r * 0.18, i * r * 0.22 + r * 0.1); g.lineTo(r * 0.18, i * r * 0.22 - r * 0.1); g.stroke(); } g.restore(); }
        else if (e === 'neko') { g.fillStyle = '#6e4226'; g.beginPath(); g.moveTo(d * r * 0.98, -r * 0.3); g.lineTo(d * r * 0.92, -r * 1.24); g.lineTo(d * r * 0.24, -r * 0.92); g.closePath(); g.fill(); }
      }
    }
    function iceKao(g, r, t) {
      var e = ai.e, d, k = '#4a2a18', mb = (t % 3) < 0.13 ? 0.15 : 1; if (e === 'dan') return; g.lineCap = 'round';
      if (e === 'pen') { g.fillStyle = '#4a2a18'; g.beginPath(); g.arc(0, 0, r, Math.PI * 1.0, Math.PI * 2); g.quadraticCurveTo(r * 0.6, -r * 0.55, 0, -r * 0.12); g.quadraticCurveTo(-r * 0.6, -r * 0.55, -r, 0); g.fill(); g.fillStyle = '#f0a02c'; g.beginPath(); g.moveTo(-r * 0.2, r * 0.02); g.lineTo(r * 0.2, r * 0.02); g.lineTo(0, r * 0.28); g.closePath(); g.fill(); for (d = -1; d <= 1; d += 2) { KIT.maru(g, d * r * 0.36, -r * 0.2, r * 0.17, '#fff'); } }
      else { KIT.maru(g, 0, r * 0.08, r * 0.1, k, r * 0.07); g.strokeStyle = k; g.lineWidth = 2; for (d = -1; d <= 1; d += 2) { g.beginPath(); g.arc(d * r * 0.1, r * 0.2, r * 0.1, 0.2, 2.9); g.stroke(); } }
      for (d = -1; d <= 1; d += 2) { KIT.maru(g, d * r * 0.36, -r * 0.18, r * 0.09, k, r * 0.11 * mb); KIT.maru(g, d * r * 0.6, r * 0.14, r * 0.14, 'rgba(240,120,120,.45)', r * 0.1); }
    }
    function awa(g, G, t, u) {
      var i, x, y; for (i = 0; i < 13; i++) { x = G.cx + (i - 6) * G.tw * 0.092; y = G.gt + 2 - Math.abs(Math.cos(i * 1.7)) * 9 * G.gs; KIT.maru(g, x, y + Math.sin(t * 2 + i) * 1.5, (8 + (i * 5) % 7) * G.gs * u, 'rgba(240,255,246,.95)'); }
      [[-0.53, 0.42], [0.5, 0.62], [0.36, 0.26]].forEach(function (q) { rr(g, G.cx + G.tw * q[0] - 7 * G.gs, G.gt, 14 * G.gs, (G.gH * q[1]) * u, 7 * G.gs, 'rgba(226,252,236,.93)'); KIT.maru(g, G.cx + G.tw * q[0], G.gt + G.gH * q[1] * u, 9 * G.gs * u, 'rgba(240,255,246,.95)'); });
    }
    function iceDraw(g, G, x, y, r, ys, t) {
      g.save(); g.translate(x, y); iceMae(g, r, t); g.fillStyle = lg(g, 0, -r, 0, r, [0, '#fffaf0', 1, '#f1dfba']); g.beginPath(); g.arc(0, 0, r, 0, 6.3); g.fill();
      for (var i = 0; i < 7; i++) { var a = i / 7 * 6.3 + 0.3; KIT.maru(g, Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.5 + r * 0.5, r * 0.2, '#fff4de'); } g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.ellipse(-r * 0.35, -r * 0.4, r * 0.22, r * 0.14, -0.6, 0, 6.3); g.fill(); iceKao(g, r, t);
      g.restore();
      g.save(); pathGlass(g, G, 5); g.clip(); g.fillStyle = 'rgba(60,200,120,.16)'; g.fillRect(G.cx - G.tw, ys, G.tw * 2, 60); g.restore();
    }
    function cherryDraw(g, x, y, r) {
      g.strokeStyle = '#3f6b4a'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y - r * 0.6); g.quadraticCurveTo(x + r * 0.6, y - r * 2.0, x + r * 1.4, y - r * 2.2); g.stroke();
      g.fillStyle = lg(g, x - r, y - r, x + r, y + r, [0, '#f2574e', 1, '#9e1a1a']); g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(x - r * 0.38, y - r * 0.4, r * 0.25, r * 0.16, -0.6, 0, 6.3); g.fill();
    }
    function bg(g, w, h, G) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); g.fillStyle = pat; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(120,200,150,.10)'; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(80,140,110,.12)'; g.lineWidth = 1; for (var x = 0; x < w; x += 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      var ct = G.gb + 14; mokume(g, 0, ct, w, h - ct, '#c9955a', '#9a6a36'); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, ct, w, 3);
      g.fillStyle = 'rgba(60,30,10,.25)'; g.beginPath(); g.ellipse(G.cx, ct + 4, G.tw * 0.8, 11 * G.gs + 4, 0, 0, 6.3); g.fill(); g.fillStyle = '#fff8ea'; g.beginPath(); g.ellipse(G.cx, ct + 1, G.tw * 0.78, 10 * G.gs + 3, 0, 0, 6.3); g.fill(); g.strokeStyle = '#e9a0a8'; g.lineWidth = 2; g.beginPath(); g.ellipse(G.cx, ct + 1, G.tw * 0.66, 8 * G.gs + 2, 0, 0, 6.3); g.stroke();
    }
    function glassDraw(g, G, t, dt) {
      var ys = surf(G, L), i;
      pathGlass(g, G, 0); g.fillStyle = 'rgba(235,248,252,.38)'; g.fill();
      if (L > 0.005) {
        g.save(); pathGlass(g, G, 5); g.clip();
        g.fillStyle = lg(g, 0, ys, 0, G.gb, [0, '#6fe29a', 0.5, '#33bd72', 1, '#1f8f58']); g.fillRect(G.cx - G.tw, ys, G.tw * 2, G.gb - ys);
        for (i = 0; i < 3; i++) { var iy = G.gb - 40 * G.gs - i * 38 * G.gs + Math.sin(t * 1.4 + i * 2) * 3 * G.gs, ix = G.cx + (i - 1) * 24 * G.gs + Math.sin(t * 1.1 + i) * 4 * G.gs; if (iy > ys + 12) { g.save(); g.translate(ix, iy); g.rotate(Math.sin(t * 0.9 + i) * 0.15 + i * 0.4); var cs = 30 * G.gs; rr(g, -cs / 2, -cs / 2, cs, cs, 6 * G.gs, 'rgba(255,255,255,.32)'); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.6; KIT.kaku(g, -cs / 2, -cs / 2, cs, cs, 6 * G.gs); g.stroke(); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-cs / 2 + 4, -cs / 2 + 4, cs * 0.35, 3); g.restore(); } }
        if (Math.random() < dt * 22 && L > 0.1) bub.push({ x: G.cx + (Math.random() - 0.5) * G.bw * 0.7, y: G.gb - 18, r: (1.2 + Math.random() * 2.4) * G.gs, v: (30 + Math.random() * 40) * G.gs, ph: Math.random() * 6 });
        for (i = bub.length - 1; i >= 0; i--) { var b = bub[i]; b.y -= b.v * dt; b.x += Math.sin(t * 4 + b.ph) * 0.25; if (b.y < ys + 2) { bub.splice(i, 1); continue; } g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.2; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 6.3); g.stroke(); }
        g.restore();
        g.save(); pathGlass(g, G, 5); g.clip(); g.strokeStyle = 'rgba(220,255,235,.85)'; g.lineWidth = 2.4; g.beginPath(); for (var x2 = -G.tw; x2 <= G.tw; x2 += 6) { var yy = ys + Math.sin(t * 3 + x2 * 0.12) * 2.2 * G.gs; if (x2 === -G.tw) g.moveTo(G.cx + x2, yy); else g.lineTo(G.cx + x2, yy); } g.stroke(); g.restore();
      }
    }
    function glassFront(g, G) {
      pathGlass(g, G, 0); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; g.stroke(); pathGlass(g, G, 3); g.strokeStyle = 'rgba(120,170,190,.5)'; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.42)'; g.beginPath(); g.moveTo(G.cx - G.tw / 2 + 10, G.gt + 8); g.lineTo(G.cx - G.tw / 2 + 20, G.gt + 8); g.lineTo(G.cx - G.bw / 2 + 18, G.gb - 24); g.lineTo(G.cx - G.bw / 2 + 11, G.gb - 24); g.closePath(); g.fill();
      rr(g, G.cx - G.bw / 2 + 2, G.gb - 14, G.bw - 4, 14, 6, 'rgba(210,235,245,.75)'); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(G.cx - G.bw / 2 + 8, G.gb - 12, G.bw * 0.3, 3);
    }
    function frame(g, w, h, dt, t) {
      var G = geo(w, h), i, r = 38 * G.gs, cr = 11 * G.gs, ys = surf(G, L), iceY = ys - r * (0.55 + 0.75 * KIT.ease(awaT)), cheY = iceY - r * (ai.e === 'dan' ? 2.3 : 0.86) - cr * 0.6, y0 = G.gt - 130 * G.gs;
      if (dan === 'sosogu') { hold += dt; if (hold > 0.5) { L = Math.min(1, L + dt * 0.25); if (L >= 1) { kt += dt; if (kt > 0.6) ton(); } } }
      else if (dan === 'ice' || dan === 'cherry') { kt += dt; if (dan === 'ice' && kt > 0.85) { dan = 'cherry'; kt = 0; } else if (dan === 'cherry' && kt > 0.8) { dan = 'tame'; kt = 0; } }
      else if (dan === 'tame') { kt += dt; if (kt > 0.35) kansei(); }
      bg(g, w, h, G);
      g.save(); var vs = 1; if (dan === 'kansei') { kan += dt; vs = 1 + 0.2 * KIT.ease(kan / 0.6); g.translate(G.cx, G.gb); g.scale(vs, vs); g.translate(-G.cx, -G.gb); }
      if (dan === 'sosogu') {
        var ly = surf(G, TARGET); g.strokeStyle = 'rgba(194,58,42,.4)'; g.lineWidth = 1.5; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(G.cx - G.tw * 0.62, ly); g.lineTo(G.cx + G.tw * 0.62, ly); g.stroke(); g.setLineDash([]);
      }
      glassDraw(g, G, t, dt);
      if (dan === 'ice' || dan === 'cherry' || dan === 'tame' || dan === 'kansei') {
        var u = dan === 'ice' ? Math.min(1, kt / 0.6) : 1, sq = dan === 'ice' && kt > 0.6 ? Math.sin((kt - 0.6) * 22) * 0.06 * Math.max(0, 1 - (kt - 0.6) / 0.25) : 0;
        var iy = y0 + (iceY - y0) * u * u; iceDraw(g, G, G.cx, iy, r * (1 + sq), ys, t);
        if (dan !== 'ice') { var c = dan === 'cherry' ? Math.min(1, kt / 0.5) : 1, cy2 = y0 + (cheY - y0) * c * c; cherryDraw(g, G.cx, cy2, cr); }
      }
      glassFront(g, G);
      if (kind === 'おおい' && dan !== 'sosogu') { awaT = Math.min(1, awaT + dt * 1.6); awa(g, G, t, KIT.ease(awaT)); } else awaT = 0;
      if (dan === 'kansei') { g.save(); g.translate(G.cx + G.tw * 0.36, G.gt - 22 * G.gs); g.rotate(0.12); for (i = 0; i < 9; i++) rr(g, -4, i * 13 * G.gs, 8, 13 * G.gs + 1, 0, i % 2 ? '#fff8ea' : '#c23a2a'); g.restore(); if (L > 0.9) { g.fillStyle = 'rgba(70,205,125,.85)'; KIT.kaku(g, G.cx + G.tw / 2 - 6, G.gt + 2, 6, (G.gb - G.gt) * Math.min(0.5, kan * 0.6), 3); g.fill(); } }
      if (dan === 'sosogu') {
        var th = hold > 0.5 ? 1.15 : 0.5; bt += (th - bt) * Math.min(1, dt * 7); bin(g, G, bt);
        if (hold > 0.5) { var my2 = G.gt - 30 * G.gs, ysu = surf(G, L); g.fillStyle = 'rgba(80,210,130,.85)'; g.fillRect(G.cx + G.tw * 0.12 - 3, my2, 6, Math.max(0, ysu - my2)); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(G.cx + G.tw * 0.12 - 2, my2, 1.5, Math.max(0, ysu - my2)); }
      }
      g.restore();
      if (dan === 'kansei' && kind === 'ちょうど') { var sp = Math.sin(t * 3); for (i = 0; i < 5; i++) { var a = t * 0.8 + i * 1.26; KIT.ji(g, '✦', G.cx + Math.cos(a) * G.tw * 1.1, G.gt + 40 + Math.sin(a) * 60, 18 + sp * 4, '#d8a740'); } }
      fb.kaku(g, dt);
    }
    S.mawasu(frame);
    S.test = {
      dan: function () { return dan; }, level: function () { return L; }, kind: function () { return kind; },
      step: function (sec) { var n = Math.round(sec * 60), i; for (i = 0; i < n; i++) S._loop1(1 / 60); },
      ton: function () { ton(); }, ice: function (i) { okuri = i; }, setL: function (v) { L = v; },
      seikou: function () { hajime(); S.test.step(0.5 + TARGET / 0.25); ton(); S.test.step(3); return dan + ':' + kind; },
      zenbu: function () { return S.test.seikou(); }
    };
    hajime();
  };
})();
