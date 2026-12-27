(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  function el(tag, par, txt, css) { var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (css) e.style.cssText = css; if (par) par.appendChild(e); return e; }
  function ori(g, s, px, maxW) {
    g.font = '700 ' + px + 'px ' + KIT.GO; var tk = String(s).split(' '), L = [], cur = '', i, t;
    for (i = 0; i < tk.length; i++) { t = cur ? cur + ' ' + tk[i] : tk[i]; if (cur && g.measureText(t).width > maxW) { L.push(cur); cur = tk[i]; } else cur = t; }
    if (cur) L.push(cur); return L;
  }
  function pent(g, x, y, r, a) { g.beginPath(); for (var i = 0; i < 5; i++) { var q = a + i / 5 * 6.2832; if (i) g.lineTo(x + Math.cos(q) * r, y + Math.sin(q) * r); else g.moveTo(x + Math.cos(q) * r, y + Math.sin(q) * r); } g.closePath(); g.fill(); }
  function tama(g, x, y, r, rot) {
    KIT.maru(g, x, y, r, '#fbfbf8'); g.save(); g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.clip(); g.fillStyle = '#26262c';
    pent(g, x + Math.cos(rot) * r * 0.28, y + Math.sin(rot * 0.8) * r * 0.26, r * 0.34, rot);
    for (var i = 0; i < 5; i++) { var a = rot + i / 5 * 6.2832; pent(g, x + Math.cos(a) * r * 0.98, y + Math.sin(a) * r * 0.98, r * 0.27, a + 1); }
    var gr = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(0.55, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(60,60,80,.38)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
    g.strokeStyle = 'rgba(40,40,50,.5)'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.stroke();
  }
  HZ.asobiMono.pk = function (C) {
    var Q = C.D['外_PK'] || {}, N = Q['本数'] || 5, K = Q['ことば'] || {}, BQ = Q['板'] || {}, S = KIT.hiraku({ dai: Q['題'] || 'PK', tojita: C.tojita });
    var dan = '', n = 0, atari = 0, sumiN = 0, kekka = [], ph = 0, frozen = false, ball = null, net = 0, nx = 0, ny = 0, flash = 0, fb = KIT.fubuki(), k = null, moji = '', mt = 0, saikou = C.oboe('pk') || 0, gw0 = 0, i;
    function geo(w, h) { return { x0: w * 0.12, x1: w * 0.88, t: h * 0.34, b: h * 0.58 }; }
    function bw(w) { return w * ((BQ['はば'] || 0.2) - n * (BQ['せまく'] || 0.012)); }
    function bpos(w, h) { var G = geo(w, h), amp = (G.x1 - G.x0) / 2 - bw(w) / 2 - 6; return w / 2 + amp * (0.82 * Math.sin(ph) + 0.18 * Math.sin(ph * 1.7 + 1)); }
    function sute() { if (k && k.parentNode) k.parentNode.removeChild(k); k = null; }
    function kamae() { dan = 'kamae'; ball = null; frozen = false; ph = Math.random() * 6; S.iu((n + 1) + '本目 ' + (Q['せつめい'] || 'ゴールの中を タッチ!')); S.botan([]); }
    function hajime() { sute(); n = 0; atari = 0; sumiN = 0; kekka = []; kamae(); }
    function nageru(tx, ty) {
      if (dan !== 'kamae') return; var w = S.w, h = S.h, G = geo(w, h), gh = G.b - G.t, gw = G.x1 - G.x0, bxn = bpos(w, h), J = BQ['ブレ'] || 9, bh = gh * 0.55, bww = bw(w), kind;
      ty = Math.max(h * 0.22, Math.min(h * 0.9, ty)); tx = Math.max(6, Math.min(w - 6, tx));
      var ex = tx + KIT.rnd(-J, J), ey = ty + KIT.rnd(-J, J), ire = ex > G.x0 + 3 && ex < G.x1 - 3 && ey > G.t + 3 && ey < G.b - 3;
      if (!ire) kind = 'hazure';
      else if (Math.abs(tx - bxn) <= bww / 2 + 6 && ty >= G.b - bh - 6) kind = 'save';
      else if ((tx < G.x0 + gw * 0.2 || tx > G.x1 - gw * 0.2) && (ty < G.t + gh * 0.3 || ty > G.b - gh * 0.3)) kind = 'sumi';
      else kind = 'goal';
      frozen = true; ball = { t: 0, kind: kind, ex: ex, ey: ey, dir: ex < w / 2 ? -1 : 1, T: 0.62, T2: 0.55, hitDone: false }; dan = 'tobu'; S.iu(''); S.botan([]);
    }
    function owatta() {
      var b = ball.kind, ok = b === 'goal' || b === 'sumi'; n++; kekka.push(ok); if (ok) atari++; if (b === 'sumi') sumiN++;
      moji = KIT.erabu(K[b] || ['']); mt = 0; dan = 'kotoba';
    }
    function owari() {
      dan = 'owari'; ball = null; S.iu(''); if (atari > saikou) { saikou = atari; C.oboe('pk', saikou); }
      var R = Q['けっか'] || {}, t = atari >= N ? R['全部'] : atari >= Math.ceil(N * 0.6) ? R['多い'] : atari >= 1 ? R['少し'] : R['なし'];
      k = S.naka(); k.id = 'pkKami'; k.style.cssText = 'top:' + Math.round(S.h * 0.3) + 'px;bottom:96px;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:flex;flex-direction:column;gap:10px;font-size:17px;line-height:1.75;font-weight:600;text-align:center;word-break:keep-all;overflow-wrap:anywhere';
      el('div', k, N + '本中', 'font-size:16px;color:#5d4c40'); el('div', k, atari + '本', 'font-size:44px;line-height:1.2;color:#c23a2a;font-weight:800');
      el('div', k, kekka.map(function (o) { return o ? '○' : '×'; }).join(' '), 'font-size:22px;letter-spacing:.2em;color:#22335c'); el('div', k, t || '');
      if (sumiN) el('div', k, 'ナイスコース ' + sumiN + '本', 'font-size:16px;color:#22335c'); el('div', k, 'これまでの 一番: ' + saikou + '本', 'font-size:16px;color:#5d4c40');
      if (atari >= N) fb.dasu(S.w / 2, S.h * 0.25, 60); C.sumi();
      S.botan([{ t: 'もう一度', f: hajime, id: 'pkMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'pkToji' }]);
    }
    function ami(g, G, w, h) {
      var ix = w * 0.05, T = G.t + h * 0.025, B = G.b - h * 0.045, cols = 14, rows = 7, ii, jj, pts = [], a = net, x, y, d, f;
      for (jj = 0; jj <= rows; jj++) { pts[jj] = []; for (ii = 0; ii <= cols; ii++) {
        x = G.x0 + ix + (G.x1 - G.x0 - ix * 2) * ii / cols; y = T + (B - T) * jj / rows; d = Math.sqrt((x - nx) * (x - nx) + (y - ny) * (y - ny)); f = a * Math.exp(-d * d / 9000) * Math.sin(S.t * 24 - d * 0.04);
        pts[jj][ii] = [x + (x - nx) * f * 0.06, y + f * 14]; } }
      g.fillStyle = 'rgba(20,40,20,.18)'; g.beginPath(); g.moveTo(G.x0, G.t); g.lineTo(G.x1, G.t); g.lineTo(G.x1 - ix, B); g.lineTo(G.x0 + ix, B); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.62)'; g.lineWidth = 1;
      for (jj = 0; jj <= rows; jj++) { g.beginPath(); for (ii = 0; ii <= cols; ii++) { if (ii) g.lineTo(pts[jj][ii][0], pts[jj][ii][1]); else g.moveTo(pts[jj][ii][0], pts[jj][ii][1]); } g.stroke(); }
      for (ii = 0; ii <= cols; ii++) { g.beginPath(); for (jj = 0; jj <= rows; jj++) { if (jj) g.lineTo(pts[jj][ii][0], pts[jj][ii][1]); else g.moveTo(pts[jj][ii][0], pts[jj][ii][1]); } g.stroke(); }
      g.strokeStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.moveTo(G.x0, G.t); g.lineTo(pts[0][0][0], pts[0][0][1]); g.lineTo(pts[rows][0][0], pts[rows][0][1]); g.lineTo(G.x0, G.b); g.moveTo(G.x1, G.t); g.lineTo(pts[0][cols][0], pts[0][cols][1]); g.lineTo(pts[rows][cols][0], pts[rows][cols][1]); g.lineTo(G.x1, G.b); g.stroke();
    }
    function itaE(g, x, w, h, G) {
      var bww = bw(w), bh = (G.b - G.t) * 0.55, y0 = G.b - bh + 4, cx = x, cy = y0 + bh * 0.46, r, kk;
      KIT.maru(g, x, G.b + 3, bww * 0.55, 'rgba(20,40,20,.28)', 7);
      g.fillStyle = '#5a5f66'; g.beginPath(); g.moveTo(x - bww * 0.3, G.b + 3); g.lineTo(x + bww * 0.3, G.b + 3); g.lineTo(x + bww * 0.2, G.b - 7); g.lineTo(x - bww * 0.2, G.b - 7); g.closePath(); g.fill();
      g.fillStyle = 'rgba(0,0,0,.18)'; KIT.kaku(g, x - bww / 2 + 4, y0 + 5, bww, bh, 9); g.fill();
      g.fillStyle = '#f7efdd'; KIT.kaku(g, x - bww / 2, y0, bww, bh, 9); g.fill(); g.strokeStyle = '#c23a2a'; g.lineWidth = 4; g.stroke();
      g.fillStyle = '#c23a2a'; g.save(); KIT.kaku(g, x - bww / 2, y0, bww, bh, 9); g.clip(); g.fillRect(x - bww / 2, y0, bww, bh * 0.14); g.restore();
      for (kk = 4; kk >= 1; kk--) { r = Math.min(bww, bh) * 0.1 * kk; KIT.maru(g, cx, cy, r, kk % 2 ? '#c23a2a' : '#fbf6ea'); }
      if (flash > 0) { g.globalAlpha = Math.min(1, flash); g.fillStyle = '#fff'; KIT.kaku(g, x - bww / 2, y0, bww, bh, 9); g.fill(); g.globalAlpha = 1; }
    }
    S.mawasu(function (g, w, h, dt, t) {
      var G = geo(w, h), gh = G.b - G.t, gw = G.x1 - G.x0, gr, x, y, ii, bxn, r0 = w * 0.05;
      gr = g.createLinearGradient(0, 0, 0, h * 0.2); gr.addColorStop(0, '#8fc6ea'); gr.addColorStop(1, '#d7ecf5'); g.fillStyle = gr; g.fillRect(0, 0, w, h * 0.2);
      for (ii = 0; ii < 3; ii++) { x = ((t * (6 + ii * 3) + ii * 170) % (w + 160)) - 80; KIT.kumo(g, x, h * (0.075 + ii * 0.03), 90 + ii * 24, 'rgba(255,255,255,.86)'); }
      g.fillStyle = '#4e8a52'; for (ii = 0; ii < 9; ii++) { KIT.maru(g, w * (ii * 0.13 + 0.03), h * 0.19, w * 0.05, '#5f9a5c', w * 0.035); }
      gr = g.createLinearGradient(0, h * 0.2, 0, h * 0.26); gr.addColorStop(0, '#6fb0d0'); gr.addColorStop(1, '#4f95bc'); g.fillStyle = gr; g.fillRect(0, h * 0.2, w, h * 0.07);
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.5; for (ii = 0; ii < 9; ii++) { x = ((ii * 53 + t * 14 * (1 + ii % 3 * 0.3)) % (w + 40)) - 20; y = h * (0.21 + (ii % 4) * 0.012); g.beginPath(); g.moveTo(x, y); g.lineTo(x + 14, y); g.stroke(); }
      gr = g.createLinearGradient(0, h * 0.25, 0, h * 0.32); gr.addColorStop(0, '#78b25a'); gr.addColorStop(1, '#5d9a46'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, h * 0.262); g.quadraticCurveTo(w * 0.5, h * 0.238, w, h * 0.258); g.lineTo(w, h * 0.32); g.lineTo(0, h * 0.32); g.closePath(); g.fill();
      g.fillStyle = '#4f9a48'; g.fillRect(0, h * 0.31, w, h - h * 0.31);
      for (ii = 0; ii < 12; ii++) { var ya = G.b + (h - G.b) * Math.pow(ii / 12, 1.7), yb = G.b + (h - G.b) * Math.pow((ii + 1) / 12, 1.7); g.fillStyle = ii % 2 ? '#5aa853' : '#479245'; g.fillRect(0, ya, w, yb - ya + 1); }
      g.fillStyle = '#438a42'; g.fillRect(0, h * 0.31, w, G.b - h * 0.31);
      g.strokeStyle = 'rgba(30,90,30,.35)'; g.lineWidth = 1.5; for (ii = 0; ii < 26; ii++) { x = (ii * 37.3) % w; y = h * 0.33 + ((ii * 91) % 100) / 100 * (h * 0.25); var sw = Math.sin(t * 2 + ii) * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + sw, y - 7); g.moveTo(x + 3, y); g.lineTo(x + 3 + sw, y - 9); g.stroke(); }
      g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, G.b); g.lineTo(w, G.b); g.stroke(); g.lineWidth = 3;
      g.beginPath(); g.moveTo(G.x0 - w * 0.07, G.b); g.lineTo(-w * 0.04, h * 0.7); g.lineTo(w * 1.04, h * 0.7); g.lineTo(G.x1 + w * 0.07, G.b); g.stroke();
      g.beginPath(); g.ellipse(w / 2, h * 0.86, w * 0.02, h * 0.008, 0, 0, 6.2832); g.fillStyle = '#fff'; g.fill();
      ami(g, G, w, h); net = Math.max(0, net - dt * 0.9); flash = Math.max(0, flash - dt * 3);
      if (!frozen) ph += (BQ['はじめ'] || 1.6) * (1 + n * (BQ['ふえる'] || 0.55) / (BQ['はじめ'] || 1.6)) * dt;
      bxn = bpos(w, h); itaE(g, bxn, w, h, G);
      g.fillStyle = 'rgba(20,40,20,.22)'; g.fillRect(G.x0 + 6, G.b, gw, 7);
      g.fillStyle = '#f4f4ee'; g.fillRect(G.x0 - 4, G.t - 4, 8, gh + 8); g.fillRect(G.x1 - 4, G.t - 4, 8, gh + 8); g.fillRect(G.x0 - 4, G.t - 4, gw + 8, 8);
      g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(G.x0 + 2, G.t - 4, 2, gh + 8); g.fillRect(G.x1 + 2, G.t - 4, 2, gh + 8); g.fillRect(G.x0 - 4, G.t + 2, gw + 8, 2);
      var bx = w / 2, by = h * 0.86, bs = 1, rot = 0, alpha = 1;
      if (dan === 'kamae') { by += Math.sin(t * 2.2) * 2; }
      if (dan === 'tobu' && ball) {
        ball.t += dt; var p = Math.min(1, ball.t / ball.T), q;
        if (p < 1) { bx = w / 2 + (ball.ex - w / 2) * p; by = h * 0.86 + (ball.ey - h * 0.86) * p - Math.sin(p * Math.PI) * h * 0.1; bs = 1 - 0.55 * p; rot = p * 14; }
        else {
          q = Math.min(1, (ball.t - ball.T) / ball.T2); rot = 14 + q * 3; var b = ball.kind;
          if (!ball.hitDone) { ball.hitDone = true; if (b === 'goal' || b === 'sumi') { net = 1; nx = ball.ex; ny = ball.ey; fb.dasu(ball.ex, ball.ey, b === 'sumi' ? 30 : 16); } else if (b === 'save') flash = 1; }
          if (b === 'goal' || b === 'sumi') { bx = ball.ex + (w / 2 - ball.ex) * 0.2 * q; by = ball.ey + q * q * (G.b - h * 0.05 - ball.ey); bs = 0.45 - 0.05 * q; }
          else if (b === 'save') { bx = ball.ex + ball.dir * 70 * q; by = ball.ey - Math.sin(q * Math.PI) * 40 + q * q * (G.b + 50 - ball.ey); bs = 0.45 + 0.12 * q; }
          else { bx = ball.ex + (ball.ex - w / 2) * 0.3 * q; by = ball.ey - q * h * 0.07; bs = 0.45 - 0.15 * q; alpha = 1 - q * 0.8; }
          if (q >= 1) owatta();
        }
      }
      if (dan === 'kamae' || dan === 'tobu' || dan === 'kotoba') {
        if (dan === 'kotoba' && ball) {   } else {
          g.globalAlpha = alpha; KIT.maru(g, bx, Math.min(h * 0.9, by + r0 * bs * 0.9), r0 * bs * 0.9, 'rgba(20,50,20,.25)', r0 * bs * 0.25); tama(g, bx, by, r0 * bs, rot); g.globalAlpha = 1; }
      }
      if (dan !== 'owari') for (ii = 0; ii < N; ii++) { var cx = 30, cy = h * 0.64 + ii * 32; KIT.maru(g, cx, cy, 13, 'rgba(20,31,61,.78)'); if (ii < kekka.length) KIT.ji(g, kekka[ii] ? '○' : '×', cx, cy + 1, 17, kekka[ii] ? '#f2d58a' : '#e9a0a8'); else if (ii === n) KIT.maru(g, cx, cy, 5, '#f7efdd'); }
      if (dan === 'kotoba') {
        mt += dt; var a2 = Math.min(1, mt / 0.15), ww = Math.min(w - 40, 340), L = ori(g, moji, 19, ww - 28), ph2 = 20 + L.length * 27;
        g.globalAlpha = a2; g.fillStyle = 'rgba(251,246,234,.96)'; KIT.kaku(g, w / 2 - ww / 2, h * 0.45, ww, ph2, 16); g.fill(); g.strokeStyle = '#c23a2a'; g.lineWidth = 2; g.stroke();
        for (ii = 0; ii < L.length; ii++) KIT.ji(g, L[ii], w / 2, h * 0.45 + 23 + ii * 27, 19, '#2b2320', { haba: ww - 24 });
        g.globalAlpha = 1; if (mt > 1.2) { if (n >= N) owari(); else kamae(); }
      }
      fb.kaku(g, dt);
    });
    S.on('down', function (p) { nageru(p.x, p.y); });
    S.sute(function () { sute(); });
    S.test = {
      dan: function () { return dan; }, n: function () { return n; }, atari: function () { return atari; },
      nageru: function (tx, ty) { var w = S.w, h = S.h, G = geo(w, h); if (tx == null) { var bxn = bpos(w, h); tx = bxn < w / 2 ? G.x1 - 40 : G.x0 + 40; ty = G.t + (G.b - G.t) * 0.3; } nageru(tx, ty); },
      board: function () { return bpos(S.w, S.h); }
    };
    hajime();
  };
})();
