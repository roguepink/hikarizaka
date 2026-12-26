(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit, IRO = KIT.IRO; HZ.asobiMono = HZ.asobiMono || {};
  HZ.asobiMono.omairi = function (C) {
    var tsugi = null, S = KIT.hiraku({ dai: 'お参り', tojita: function () { C.tojita(tsugi); } });
    var bg = null, dan = 'saisen', tm = 0, coin = null, rope = { a: 0, v: 0, n: 0, x: 0 }, bow = 0, bowT = 0, rei = 0, clap = 0, claps = 0, wa = [], awase = 0, me = 0, oshi = null, fb = KIT.fubuki(), panel = null, owari = false;
    function iku(id) { tsugi = id; S.tojiru(); }
    function haikei(w, h) {
      bg = document.createElement('canvas'); bg.width = Math.round(w * S.d); bg.height = Math.round(h * 1.5 * S.d); var g = bg.getContext('2d'); g.scale(S.d, S.d);
      var i, x, gr = g.createLinearGradient(0, 0, 0, h * 0.3); gr.addColorStop(0, '#8fb9dc'); gr.addColorStop(1, '#f3e3c8'); g.fillStyle = gr; g.fillRect(0, 0, w, h * 1.5);
      KIT.kumo(g, w * 0.2, h * 0.07, w * 0.6, 'rgba(255,250,238,.8)'); KIT.kumo(g, w * 0.92, h * 0.13, w * 0.5, 'rgba(242,213,138,.55)');
      g.fillStyle = '#3a2418'; g.fillRect(0, h * 0.27, w, h * 0.42); gr = g.createRadialGradient(w / 2, h * 0.45, 10, w / 2, h * 0.45, w * 0.6); gr.addColorStop(0, 'rgba(255,196,96,.75)'); gr.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = gr; g.fillRect(0, h * 0.27, w, h * 0.42);
      for (i = 0; i < 9; i++) { x = w * (0.06 + i * 0.11); g.strokeStyle = 'rgba(80,46,24,.9)'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, h * 0.3); g.lineTo(x, h * 0.62); g.stroke(); } for (i = 0; i < 4; i++) { g.lineWidth = 4; g.beginPath(); g.moveTo(0, h * (0.36 + i * 0.075)); g.lineTo(w, h * (0.36 + i * 0.075)); g.stroke(); }
      for (i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#f6eedd' : '#5a3a78'; g.beginPath(); g.moveTo(w * i / 7, h * 0.29); g.lineTo(w * (i + 1) / 7, h * 0.29); g.lineTo(w * (i + 1) / 7, h * 0.36); g.quadraticCurveTo(w * (i + 0.5) / 7, h * 0.385, w * i / 7, h * 0.36); g.fill(); }
      [0.045, 0.955].forEach(function (q) { gr = g.createLinearGradient(w * (q - 0.05), 0, w * (q + 0.05), 0); gr.addColorStop(0, '#8e2318'); gr.addColorStop(0.4, '#d2483a'); gr.addColorStop(1, '#8e2318'); g.fillStyle = gr; g.fillRect(w * (q - 0.05), h * 0.2, w * 0.1, h * 0.52); g.fillStyle = '#e8ddc8'; g.fillRect(w * (q - 0.055), h * 0.7, w * 0.11, h * 0.03); });
      g.fillStyle = '#b53626'; g.fillRect(0, h * 0.235, w, h * 0.045); g.fillStyle = '#d8a740'; g.fillRect(0, h * 0.277, w, 4);
      g.fillStyle = '#4c5a50'; g.beginPath(); g.moveTo(-20, h * 0.2); g.quadraticCurveTo(w / 2, h * 0.03, w + 20, h * 0.2); g.lineTo(w + 20, h * 0.245); g.quadraticCurveTo(w / 2, h * 0.1, -20, h * 0.245); g.fill(); g.strokeStyle = '#36423a'; g.lineWidth = 2; for (i = 0; i < 26; i++) { x = w * (i / 25); var yy = h * (0.115 + Math.pow(Math.abs(i / 25 - 0.5) * 2, 2) * 0.085); g.beginPath(); g.moveTo(x, yy); g.lineTo(x, yy + h * 0.043); g.stroke(); }
      g.strokeStyle = '#d8a740'; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, h * 0.245); g.quadraticCurveTo(w / 2, h * 0.1, w + 20, h * 0.245); g.stroke();
      g.lineCap = 'round'; for (i = 0; i < 40; i++) { var t = i / 39, sx = w * (0.1 + 0.8 * t), sy = h * (0.262 + 0.035 * Math.sin(t * Math.PI)), rr = h * (0.008 + 0.012 * Math.sin(t * Math.PI)); g.strokeStyle = i % 2 ? '#d9bd7c' : '#c3a25c'; g.lineWidth = w * 0.03; g.beginPath(); g.moveTo(sx - 4, sy - rr); g.lineTo(sx + 5, sy + rr); g.stroke(); }
      [0.22, 0.38, 0.62, 0.78].forEach(function (q) { var X = w * q, Y = h * (0.275 + 0.035 * Math.sin((q - 0.1) / 0.8 * Math.PI)), a = w * 0.026; g.fillStyle = '#fffdf6'; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + a, Y); g.lineTo(X + a, Y + a * 1.3); g.lineTo(X + a * 2, Y + a * 1.3); g.lineTo(X + a * 0.8, Y + a * 3.6); g.lineTo(X + a * 0.9, Y + a * 2.3); g.lineTo(X - a * 0.3, Y + a * 2.3); g.closePath(); g.fill(); });
      for (i = 0; i < 3; i++) { g.fillStyle = ['#c9bda6', '#b9ad97', '#aa9e8a'][i]; g.fillRect(0, h * (0.69 + i * 0.035), w, h * 0.036); g.fillStyle = 'rgba(60,45,30,.25)'; g.fillRect(0, h * (0.722 + i * 0.035), w, 3); }
      gr = g.createLinearGradient(0, h * 0.79, 0, h * 1.5); gr.addColorStop(0, '#b8ab96'); gr.addColorStop(1, '#8d8375'); g.fillStyle = gr; g.fillRect(0, h * 0.79, w, h * 0.75); g.strokeStyle = 'rgba(80,65,50,.35)'; g.lineWidth = 2; for (i = 0; i < 7; i++) { var y1 = h * (0.79 + Math.pow(i / 6, 1.5) * 0.7); g.beginPath(); g.moveTo(0, y1); g.lineTo(w, y1); g.stroke(); } for (i = -5; i <= 5; i++) { g.beginPath(); g.moveTo(w / 2 + i * w * 0.13, h * 0.79); g.lineTo(w / 2 + i * w * 0.42, h * 1.5); g.stroke(); }
      var bx = w * 0.2, bw = w * 0.6, by = h * 0.625, bh = h * 0.115; g.fillStyle = 'rgba(40,25,15,.35)'; g.fillRect(bx - 8, by + bh - 4, bw + 16, 14); g.fillStyle = '#7a4c28'; g.fillRect(bx, by + h * 0.03, bw, bh - h * 0.03); g.fillStyle = '#99653a'; g.beginPath(); g.moveTo(bx + 10, by); g.lineTo(bx + bw - 10, by); g.lineTo(bx + bw + 6, by + h * 0.034); g.lineTo(bx - 6, by + h * 0.034); g.fill();
      g.fillStyle = '#2f1c10'; for (i = 0; i < 8; i++) { g.fillRect(bx + 18 + i * (bw - 36) / 8, by + 4, (bw - 36) / 8 - 6, h * 0.022); } g.strokeStyle = '#d8a740'; g.lineWidth = 3; g.strokeRect(bx + 2, by + h * 0.036, bw - 4, bh - h * 0.038); KIT.ji(g, '奉 納', w / 2, by + bh * 0.66, Math.min(30, h * 0.036), '#f2d58a', { f: KIT.MIN });
    }
    S.on('size', haikei); haikei(S.w, S.h);
    function susumu(d) {
      dan = d; tm = 0;
      if (d === 'saisen') { S.iu('5円玉を、上へ はらって さい銭箱へ'); S.botan([]); coin = { x: S.w / 2, y: S.h * 0.87, f: 0 }; }
      if (d === 'suzu') { S.iu('緒を 左右にふって、鈴を鳴らします'); S.botan([]); rope.n = 0; }
      if (d === 'rei') { S.iu(rei ? 'もう一度、ふかく おじぎ' : 'おじぎを2回。指を 下へ なぞります'); S.botan([{ t: 'おじぎする', f: ojigi, omo: true, id: 'rei' }]); }
      if (d === 'hakushu') { S.iu(claps ? 'もう一度、ぱん' : '手を2回 打ちます。画面をトン'); S.botan([{ t: '手を打つ', f: utsu, omo: true, id: 'te' }]); }
      if (d === 'negai') { S.iu(''); S.botan([]); negai(); }
      if (d === 'saigo') { S.iu('さいごに もう一度、ふかく おじぎ'); S.botan([{ t: 'おじぎする', f: ojigi, omo: true, id: 'rei' }]); }
      if (d === 'owari') { owari = true; S.iu('お参りできました。よい一年を'); fb.dasu(S.w / 2, S.h * 0.4, 46); S.botan([{ t: '絵馬を書く', f: function () { iku('ema'); }, omo: true }, { t: 'おみくじを引く', f: function () { iku('omikuji'); } }, { t: 'どんど焼きへ', f: function () { iku('dondo'); } }]); }
    }
    function nageru() { if (dan === 'saisen' && coin && !coin.f) { coin.f = 0.001; coin.x0 = coin.x; coin.y0 = coin.y; S.iu('ちゃりん'); } }
    function ojigi() { if (bowT > 0 || (dan !== 'rei' && dan !== 'saigo')) return; bowT = 0.001; S.botan([]); S.iu(''); }
    function utsu() { if (dan !== 'hakushu' || clap > 0) return; clap = 0.001; claps++; }
    function negai() {
      panel = S.naka(); panel.style.top = '15%'; var p = document.createElement('div'); p.textContent = '願い事を 心の中で どうぞ。書かなくても 大丈夫です。'; p.style.cssText = 'font-weight:700;font-size:17px;margin-bottom:8px';
      var t = document.createElement('textarea'); t.rows = 2; t.id = 'negaiji'; t.setAttribute('aria-label', '願い事(書かなくてもよい)'); t.placeholder = '(書いても、とじると消えます)'; var s = document.createElement('small'); s.textContent = '書いたことは どこにも残りません。送られもしません。';
      panel.appendChild(p); panel.appendChild(t); panel.appendChild(s); S.botan([{ t: '願いました', f: function () { t.blur(); panel.parentNode.removeChild(panel); panel = null; susumu('saigo'); }, omo: true, id: 'negatta' }]);
    }
    S.on('down', function (p) { oshi = { x: p.x, y: p.y, x0: p.x, y0: p.y, t: p.t }; if (dan === 'hakushu') utsu(); });
    S.on('move', function (p) { if (!oshi) return; if (dan === 'suzu') { var dx = p.x - oshi.x; rope.v += dx * 0.011; rope.n += Math.min(40, Math.abs(dx)); oshi.x = p.x; } if (dan === 'saisen' && coin && !coin.f) { coin.x = KIT.cl(p.x, S.w * 0.2, S.w * 0.8); coin.y = Math.min(S.h * 0.95, Math.max(S.h * 0.74, p.y)); } });
    S.on('up', function (p) { if (!oshi) return; var dy = p.y - oshi.y0, dx = p.x - oshi.x0; if (dan === 'saisen' && (dy < -20 || Math.abs(dx) + Math.abs(dy) < 12)) nageru(); else if (dan === 'saisen' && coin && !coin.f) coin.y = S.h * 0.87; if (dan === 'suzu' && Math.abs(dx) < 10) { rope.v += (rope.a > 0 ? -1 : 1) * 1.8; rope.n += 95; } if ((dan === 'rei' || dan === 'saigo') && dy > 40) ojigi(); oshi = null; });
    S.on('key', function (e) { if (e.key !== ' ' && e.key !== 'Enter') return; if (e.target && /BUTTON|TEXTAREA/.test(e.target.tagName)) return; if (dan === 'saisen') nageru(); else if (dan === 'suzu') { rope.v += 2; rope.n += 110; } else if (dan === 'hakushu') utsu(); else ojigi(); });
    function te(g, x, y, s, m, kage) {
      g.save(); g.translate(x, y); g.scale(s * m, s); g.fillStyle = '#26386a'; g.beginPath(); g.moveTo(-26, 60); g.lineTo(30, 60); g.lineTo(96, 260); g.lineTo(-6, 260); g.fill(); g.fillStyle = '#e9dcc4'; g.beginPath(); g.moveTo(-24, 52); g.lineTo(28, 50); g.lineTo(33, 68); g.lineTo(-26, 70); g.fill();
      g.fillStyle = '#f0c6a0'; g.strokeStyle = '#c08a62'; g.lineWidth = 2.4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-18, 56); g.bezierCurveTo(-24, 20, -22, -20, -16, -62); g.bezierCurveTo(-13, -96, 3, -98, 6, -64); g.bezierCurveTo(12, -40, 24, -10, 24, 18); g.bezierCurveTo(25, 34, 22, 46, 20, 56); g.closePath(); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(-6, 26); g.bezierCurveTo(-26, 16, -30, -8, -24, -24); g.bezierCurveTo(-18, -32, -10, -24, -11, -12); g.bezierCurveTo(-10, 0, 0, 8, 6, 20); g.fill(); g.stroke(); g.strokeStyle = 'rgba(192,138,98,.6)'; g.beginPath(); g.moveTo(-6, -84); g.quadraticCurveTo(-4, -50, 2, -20); g.stroke();
      if (kage) { g.fillStyle = 'rgba(120,60,40,.12)'; g.beginPath(); g.ellipse(4, 10, 16, 40, 0, 0, 7); g.fill(); } g.restore();
    }
    S.mawasu(function (g, w, h, dt, t) {
      tm += dt;
      if (bowT > 0) { bowT += dt; bow = bowT < 0.8 ? KIT.ease(bowT / 0.8) : bowT < 1.4 ? 1 : 1 - KIT.ease((bowT - 1.4) / 0.8); if (bowT > 2.2) { bowT = 0; bow = 0; if (dan === 'saigo') susumu('owari'); else { rei++; susumu(rei < 2 ? 'rei' : 'hakushu'); } } }
      g.drawImage(bg, 0, -bow * h * 0.46, w, h * 1.5);
      var oy = -bow * h * 0.46;
      rope.v += (-rope.a * 26 - rope.v * 1.5) * dt; rope.a = KIT.cl(rope.a + rope.v * dt, -0.55, 0.55);
      var bx = w / 2 + rope.a * 26, by = h * 0.31 + oy, R = Math.min(w * 0.075, 36), ex = w / 2 + rope.a * h * 0.42, ey = h * 0.615 + oy;
      g.lineCap = 'round'; var i, n = 22; for (i = 0; i < n; i++) { var q = i / n, q2 = (i + 1) / n, X = bx + (ex - bx) * q * q, X2 = bx + (ex - bx) * q2 * q2; g.strokeStyle = i % 2 ? '#fff8ea' : '#c8352e'; g.lineWidth = w * 0.036; g.beginPath(); g.moveTo(X, by + R + (ey - by - R) * q); g.lineTo(X2, by + R + (ey - by - R) * q2); g.stroke(); }
      KIT.maru(g, ex, ey, w * 0.032, '#d8a740'); g.strokeStyle = '#c8352e'; g.lineWidth = 3; for (i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(ex + i * 3, ey + 6); g.lineTo(ex + i * 5 + rope.a * 20, ey + h * 0.045); g.stroke(); }
      var gr = g.createRadialGradient(bx - R * 0.4, by - R * 0.4, 2, bx, by, R * 1.1); gr.addColorStop(0, '#fff2c0'); gr.addColorStop(0.5, '#d8a740'); gr.addColorStop(1, '#8a5f1c'); KIT.maru(g, bx, by, R, gr); g.fillStyle = '#4a3010'; g.fillRect(bx - R * 0.7, by + R * 0.3, R * 1.4, 4); KIT.maru(g, bx, by + R * 0.36, 5, '#4a3010');
      if (dan === 'suzu') {
        if (Math.abs(rope.v) > 1.6 && Math.random() < dt * 9) wa.push({ x: bx, y: by, t: 0, c: '#f2d58a', j: 'しゃらん' });
        if (rope.n > 460) { rope.n = -1e9; S.iu('しゃん、しゃん。いい音がしたつもりで'); S.ato(900, function () { susumu('rei'); }); }
        if (tm > 0.4 && !oshi && rope.n >= 0 && rope.n < 60) { var ph = Math.sin(t * 3); KIT.ji(g, ph > 0 ? '→' : '←', ex + ph * w * 0.12, ey - h * 0.06, 34, '#fff8ea', { fuchi: '#8e2318' }); }
      }
      if (dan === 'saisen' && coin) {
        var cx = coin.x, cy = coin.y, cr = Math.min(38, w * 0.09), fl = 1;
        if (coin.f) { coin.f += dt / 0.75; var f = Math.min(1, coin.f); cx = coin.x0 + (w / 2 + (coin.x0 - w / 2) * 0.4 - coin.x0) * f; cy = coin.y0 + (h * 0.635 - coin.y0) * f - Math.sin(f * Math.PI) * h * 0.2; cr *= 1 - f * 0.68; fl = Math.abs(Math.cos(f * 14)) * 0.9 + 0.1; if (coin.f >= 1) { wa.push({ x: cx, y: cy, t: 0, c: '#f2d58a', j: 'ちゃりん' }); coin = null; S.ato(700, function () { susumu('suzu'); }); } }
        else { cy += Math.sin(t * 2.4) * 5; var ay = cy - cr - 26 - (t % 1.2) * 20; KIT.ji(g, '↑', cx, ay, 32, '#fff8ea', { fuchi: '#8e2318' }); }
        g.save(); g.translate(cx, cy); g.scale(1, fl); KIT.maru(g, 0, 3, cr, '#8f6a20'); KIT.maru(g, 0, 0, cr, '#e2bd58'); g.strokeStyle = '#a87f2c'; g.lineWidth = cr * 0.08; g.beginPath(); g.arc(0, 0, cr * 0.86, 0, 7); g.stroke(); KIT.maru(g, 0, 0, cr * 0.24, '#6a4a1c'); KIT.ji(g, '五', 0, -cr * 0.55, cr * 0.36, '#7a5a1c'); KIT.ji(g, '円', 0, cr * 0.56, cr * 0.36, '#7a5a1c'); g.restore();
      }
      if (clap > 0) { clap += dt; if (clap > 0.2 && clap - dt <= 0.2) wa.push({ x: w / 2, y: h * 0.72, t: 0, c: '#fff8ea', j: 'ぱん' }); if (clap > 0.75) { clap = 0; susumu(claps < 2 ? 'hakushu' : 'negai'); } }
      var aw = dan === 'hakushu' ? (clap > 0 ? (clap < 0.2 ? KIT.ease(clap / 0.2) : claps >= 2 ? 1 : 1 - KIT.ease((clap - 0.25) / 0.4)) : 0) : (dan === 'negai' ? 1 : 0); awase += (aw - awase) * Math.min(1, dt * 24);
      if (dan === 'hakushu' || dan === 'negai') { var s = Math.min(1.25, w / 330), gap = (1 - awase) * w * 0.17 + 12 * s, hy = h * (dan === 'negai' ? 0.74 : 0.72); g.save(); te(g, w / 2 - gap, hy, s, -1); te(g, w / 2 + gap, hy, s, 1); g.restore(); }
      me += ((dan === 'negai' ? 1 : 0) - me) * Math.min(1, dt * 2.5); if (me > 0.01) { gr = g.createRadialGradient(w / 2, h * 0.6, h * 0.12, w / 2, h * 0.6, h * 0.75); gr.addColorStop(0, 'rgba(30,16,30,0)'); gr.addColorStop(1, 'rgba(30,16,30,' + (0.78 * me) + ')'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (i = 0; i < 14; i++) { var qx = (i * 137.5) % w, qy = h - ((t * 26 + i * 71) % h); KIT.maru(g, qx, qy, 2 + i % 3, 'rgba(255,220,140,' + (0.55 * me) + ')'); } }
      for (i = wa.length - 1; i >= 0; i--) { var W = wa[i]; W.t += dt; if (W.t > 0.9) { wa.splice(i, 1); continue; } g.globalAlpha = 1 - W.t / 0.9; g.strokeStyle = W.c; g.lineWidth = 4; g.beginPath(); g.arc(W.x, W.y, 14 + W.t * 110, 0, 7); g.stroke(); KIT.ji(g, W.j, W.x + (i % 2 ? 58 : -58), W.y - 24 - W.t * 40, 24, '#c23a2a', { f: KIT.MIN, fuchi: '#fff8ea' }); g.globalAlpha = 1; }
      if (dan !== 'owari' && dan !== 'negai') { var L = ['saisen', 'suzu', 'rei', 'hakushu', 'negai', 'saigo'], k = L.indexOf(dan); for (i = 0; i < 6; i++) KIT.ume(g, w / 2 + (i - 2.5) * 24, h - (S.shita.firstChild ? 104 : 26), 9, i <= k ? '#c23a2a' : 'rgba(255,248,234,.75)'); }
      fb.kaku(g, dt);
    });
    S.test = { dan: function () { return dan; }, nageru: nageru, furu: function () { rope.v += 2; rope.n += 200; }, ojigi: ojigi, utsu: utsu, negatta: function () { document.getElementById('negatta').click(); } };
    susumu('saisen');
  };
})();
