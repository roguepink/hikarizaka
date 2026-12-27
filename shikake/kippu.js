(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var IRO = KIT.IRO, ji = KIT.ji, maru = KIT.maru, kaku = KIT.kaku, ease = KIT.ease, cl = KIT.cl;
  function lerp(a, b, t) { return a + (b - a) * t; }
  function katachi(g, k, x, y, r) {
    var i, a, q; g.beginPath();
    if (k === 'sakana') { g.moveTo(x - r, y); g.quadraticCurveTo(x - r * 0.2, y - r * 0.95, x + r * 0.45, y - r * 0.05); g.lineTo(x + r, y - r * 0.62); g.lineTo(x + r, y + r * 0.62); g.lineTo(x + r * 0.45, y + r * 0.05); g.quadraticCurveTo(x - r * 0.2, y + r * 0.95, x - r, y); }
    else if (k === 'heart') { g.moveTo(x, y + r * 0.95); g.bezierCurveTo(x - r * 1.6, y - r * 0.1, x - r * 0.8, y - r * 1.25, x, y - r * 0.4); g.bezierCurveTo(x + r * 0.8, y - r * 1.25, x + r * 1.6, y - r * 0.1, x, y + r * 0.95); }
    else if (k === 'yama') { g.moveTo(x - r, y + r * 0.8); g.lineTo(x - r * 0.25, y - r * 0.85); g.lineTo(x + r * 0.15, y - r * 0.05); g.lineTo(x + r * 0.45, y - r * 0.5); g.lineTo(x + r, y + r * 0.8); }
    else if (k === 'hana') { for (i = 0; i <= 40; i++) { a = i / 40 * 6.2832; q = r * (0.68 + 0.34 * Math.abs(Math.cos(a * 2.5))); if (i) g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else g.moveTo(x + q, y); } }
    else { for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; q = i % 2 ? r * 0.46 : r; if (i) g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else g.moveTo(x, y - q); } }
    g.closePath();
  }
  function kippuE(g, cx, cy, w, hatsu, eki, ryo, kiri, kata) {
    var h = w * 0.52, s = w / 240, r = 5 * s, nx = w * 0.16, nw = 0, nd = 0, x0 = -w / 2, y0 = -h / 2;
    g.save(); g.translate(cx, cy);
    function path() {
      g.beginPath(); g.moveTo(x0 + r, y0);
      if (kiri > 0) { g.lineTo(nx - nw, y0); g.lineTo(nx, y0 + nd); g.lineTo(nx + nw, y0); }
      g.lineTo(-x0 - r, y0); g.arcTo(-x0, y0, -x0, y0 + r, r); g.lineTo(-x0, -y0 - r); g.arcTo(-x0, -y0, -x0 - r, -y0, r); g.lineTo(x0 + r, -y0); g.arcTo(x0, -y0, x0, -y0 - r, r); g.lineTo(x0, y0 + r); g.arcTo(x0, y0, x0 + r, y0, r); g.closePath();
    }
    g.save(); g.shadowColor = 'rgba(60,30,10,.35)'; g.shadowBlur = 8 * s; g.shadowOffsetY = 3 * s; g.fillStyle = '#f1e2d0'; path(); g.fill(); g.restore();
    var gr = g.createLinearGradient(0, y0, 0, -y0); gr.addColorStop(0, '#f8ecdd'); gr.addColorStop(1, '#ecd8c2'); g.fillStyle = gr; path(); g.fill();
    g.save(); path(); g.clip();
    g.strokeStyle = 'rgba(150,110,70,.10)'; g.lineWidth = 1; var i;
    for (i = 0; i < 9; i++) { g.beginPath(); g.moveTo(x0, y0 + (i + 1) * h / 10 + (i % 2)); g.lineTo(-x0, y0 + (i + 1) * h / 10); g.stroke(); }
    g.fillStyle = '#c9523f'; g.fillRect(x0, y0, w, h * 0.2); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x0, y0, w, h * 0.04);
    ji(g, hatsu + ' から', x0 + 10 * s, y0 + h * 0.1, 14 * s, '#fff6e8', { a: 'left' });
    ji(g, eki + ' ゆき', 0, y0 + h * 0.46, 28 * s, '#3b2a22', { f: KIT.MIN, haba: w - 26 * s });
    ji(g, ryo + '円', 0, y0 + h * 0.76, 34 * s, '#a3281c', { f: KIT.MIN });
    g.strokeStyle = 'rgba(163,40,28,.55)'; g.lineWidth = 1.4 * s; g.strokeRect(x0 + 6 * s, y0 + h * 0.27, w - 12 * s, h * 0.67);
    g.restore();
    g.strokeStyle = 'rgba(120,80,50,.55)'; g.lineWidth = 1.2; path(); g.stroke();
    if (kiri > 0) { katachi(g, kata, w * 0.36, y0 + h * 0.8, w * 0.075 * kiri); g.fillStyle = '#7a5233'; g.fill(); g.strokeStyle = 'rgba(70,40,20,.6)'; g.lineWidth = 1.5; g.stroke(); }
    g.restore();
  }
  function hasamiE(g, x, y, ang, open, len) {
    g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = 'round';
    var k, sg = [-1, 1];
    for (k = 0; k < 2; k++) {
      var d = sg[k], a = d * open * 0.34;
      g.save(); g.rotate(a);
      g.strokeStyle = '#c23a2a'; g.lineWidth = 5; g.beginPath(); g.ellipse(-16, d * -7, 9, 6.5, 0, 0, 6.2832); g.stroke();
      g.fillStyle = '#d7dcde'; g.beginPath(); g.moveTo(-4, 0); g.lineTo(len, d * 1.2); g.lineTo(len - 3, d * 4.2); g.lineTo(-4, d * 5.5); g.closePath(); g.fill();
      g.strokeStyle = '#8b959a'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, d * 1); g.lineTo(len - 4, d * 2.5); g.stroke();
      g.restore();
    }
    maru(g, 0, 0, 3.6, '#7d878b'); g.restore();
  }
  function ekiin(g, sx, hy, hT, hS, nico, bobo, mid) {
    var sy = hy + bobo, kon = '#22335c', konK = '#141f3d', hada = '#f2c9a0';
    g.fillStyle = kon; kaku(g, sx - 62, sy + 36, 124, 260, 26); g.fill();
    g.fillStyle = '#f7efdd'; g.beginPath(); g.moveTo(sx - 16, sy + 36); g.lineTo(sx, sy + 78); g.lineTo(sx + 16, sy + 36); g.closePath(); g.fill();
    g.fillStyle = '#c23a2a'; g.beginPath(); g.moveTo(sx - 5, sy + 48); g.lineTo(sx + 5, sy + 48); g.lineTo(sx + 7, sy + 100); g.lineTo(sx, sy + 108); g.lineTo(sx - 7, sy + 100); g.closePath(); g.fill();
    g.fillStyle = IRO.kin; [96, 128, 160].forEach(function (d) { maru(g, sx - 22, sy + d, 4.5, IRO.kin); maru(g, sx + 22, sy + d, 4.5, IRO.kin); });
    g.fillStyle = 'rgba(255,255,255,.10)'; g.fillRect(sx - 62, sy + 36, 14, 260);
    if (mid) mid();
    var sh = [[sx - 60, sy + 62, hS], [sx + 60, sy + 62, hT]], i;
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (i = 0; i < 2; i++) {
      var p = sh[i], hx = p[2][0], hyy = p[2][1], mx = (p[0] + hx) / 2 + (i ? 18 : -18), my = (p[1] + hyy) / 2 + 12;
      g.strokeStyle = konK; g.lineWidth = 27; g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(mx, my, hx, hyy); g.stroke();
      g.strokeStyle = kon; g.lineWidth = 22; g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(mx, my, hx, hyy); g.stroke();
      maru(g, hx, hyy, 12.5, '#fbfbf8'); g.strokeStyle = 'rgba(120,120,110,.45)'; g.lineWidth = 1; g.beginPath(); g.arc(hx, hyy, 12.5, 0, 6.2832); g.stroke();
    }
    g.fillStyle = hada; g.fillRect(sx - 11, sy + 18, 22, 24);
    maru(g, sx - 32, sy - 2, 7, hada); maru(g, sx + 32, sy - 2, 7, hada);
    var gr = g.createRadialGradient(sx - 8, sy - 14, 4, sx, sy, 36); gr.addColorStop(0, '#fbdcb8'); gr.addColorStop(1, hada);
    g.fillStyle = gr; g.beginPath(); g.ellipse(sx, sy, 32, 35, 0, 0, 6.2832); g.fill();
    maru(g, sx - 19, sy + 8, 6, 'rgba(233,120,110,.35)'); maru(g, sx + 19, sy + 8, 6, 'rgba(233,120,110,.35)');
    g.fillStyle = '#2b2320'; maru(g, sx - 12, sy - 3, 3.4, '#2b2320'); maru(g, sx + 12, sy - 3, 3.4, '#2b2320');
    g.strokeStyle = '#2b2320'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(sx - 19, sy - 12); g.lineTo(sx - 6, sy - 13); g.moveTo(sx + 6, sy - 13); g.lineTo(sx + 19, sy - 12); g.stroke();
    g.strokeStyle = '#8a3a2a'; g.lineWidth = 2.4; g.beginPath(); g.arc(sx, sy + 8, 8 + nico * 5, 0.25, Math.PI - 0.25); g.stroke();
    g.fillStyle = konK; g.beginPath(); g.ellipse(sx, sy - 24, 36, 11, 0, Math.PI, 0); g.fill(); kaku(g, sx - 32, sy - 52, 64, 32, 12); g.fill();
    g.fillStyle = kon; kaku(g, sx - 32, sy - 52, 64, 14, 10); g.fill();
    g.fillStyle = IRO.kin; g.fillRect(sx - 33, sy - 28, 66, 6); maru(g, sx, sy - 39, 6, IRO.kin); maru(g, sx, sy - 39, 3, '#c23a2a');
    g.fillStyle = konK; g.beginPath(); g.ellipse(sx, sy - 21, 38, 7, 0, 0, Math.PI); g.fill();
  }
  HZ.asobiMono.kippu = function (C) {
    var D = C.D['きっぷ'] || {}, EKI = D['駅'] || [{ '名': 'みなと町', '運賃': 190 }, { '名': 'しおかぜ', '運賃': 230 }], HATSU = D['出発'] || 'ひかり坂';
    var S = KIT.hiraku({ dai: D['題'] || C.m['名'], tojita: C.tojita }), wa = KIT.washi('#efe6d2'), pat = null, fb = KIT.fubuki();
    var dan = 'erabu', st = 0, sel = -1, kiri = 0, kitta = false, pops = [], osu = -1;
    function botan() {
      if (dan === 'owari') S.botan([{ t: 'もう一度', f: mou, omo: true, id: 'kippuMou' }, { t: 'とじる', f: function () { S.tojiru(); }, id: 'kippuToji' }]);
      else S.botan([]);
    }
    function setDan(d, ms) { dan = d; st = 0; botan(); S.iu(ms || ''); }
    function erabu(i) {
      if (dan !== 'erabu' || i < 0 || i >= EKI.length) return;
      sel = i; osu = i; kiri = 0; kitta = false; pops = []; setDan('kiru', D['切る前'] || 'パチンと 切るよ');
    }
    function mou() { sel = -1; osu = -1; kiri = 0; kitta = false; pops = []; setDan('erabu', D['案内'] || '行きたい 駅を トン'); }
    function Lm(w, h) {
      var top0 = 128, bottom = h - 24, startH = 44, n = EKI.length, rowH = Math.min(80, (bottom - top0 - 12 - startH) / n), total = startH + rowH * n, top = top0 + Math.max(0, (bottom - top0 - total) / 2);
      return { top: top, startH: startH, rowH: rowH, n: n, lx: 46, bx: 82, bw: w - 82 - 18 };
    }
    function ryo(g, w, h) {
      var L = Lm(w, h), i, y;
      g.fillStyle = 'rgba(253,251,243,.96)'; kaku(g, 12, L.top - 10, w - 24, L.startH + L.rowH * L.n + 18, 18); g.fill(); g.strokeStyle = IRO.kin; g.lineWidth = 3; g.stroke();
      var y0 = L.top + L.startH / 2, y1 = L.top + L.startH + L.rowH * (L.n - 0.5) - 5;
      g.strokeStyle = '#2a6fb0'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(L.lx, y0); g.lineTo(L.lx, y1); g.stroke();
      g.strokeStyle = '#8cc0ea'; g.lineWidth = 3; g.beginPath(); g.moveTo(L.lx - 2, y0); g.lineTo(L.lx - 2, y1); g.stroke();
      maru(g, L.lx, y0, 13, '#c23a2a'); maru(g, L.lx, y0, 8, '#fff8ea'); maru(g, L.lx, y0, 4, '#c23a2a');
      ji(g, HATSU, L.bx, y0, 20, IRO.shu, { a: 'left', f: KIT.MIN }); ji(g, 'いま ここ', w - 24, y0, 16, '#7a5534', { a: 'right' });
      for (i = 0; i < L.n; i++) {
        y = L.top + L.startH + L.rowH * i; var cy = y + L.rowH / 2 - 5, on = osu === i, pu = on ? 0 : Math.sin(S.t * 3 + i * 0.7) * 1.5, rh = L.rowH - 10;
        maru(g, L.lx, cy, 12, on ? IRO.shu : '#22335c'); maru(g, L.lx, cy, 7.5, '#fff8ea');
        g.fillStyle = on ? '#fbd9d2' : '#ffffff'; kaku(g, L.bx - pu, cy - rh / 2 - pu, L.bw + pu * 2, rh + pu * 2, 14); g.fill(); g.strokeStyle = on ? IRO.shu : '#22335c'; g.lineWidth = 2.5; g.stroke();
        ji(g, EKI[i]['名'], L.bx + 14, cy, 23, on ? IRO.shu : '#22335c', { a: 'left', f: KIT.MIN, haba: L.bw - 90 });
        ji(g, EKI[i]['運賃'] + '円', L.bx + L.bw - 12, cy, 21, '#a3281c', { a: 'right', f: KIT.MIN });
      }
    }
    function kaisatsu(g, w, h, dt) {
      var cY = Math.max(Math.round(h * 0.5), 300), topH = Math.round(h * 0.13), sx = w * 0.5, hy = Math.max(190, cY - 112), i;
      g.fillStyle = '#e9dcc2'; g.fillRect(0, 0, w, h); g.fillStyle = pat; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(34,51,92,.10)'; g.fillRect(0, 0, w, cY + 10);
      g.fillStyle = '#b9b3a2'; g.fillRect(0, cY + topH + 30, w, h); g.strokeStyle = 'rgba(80,70,55,.2)'; g.lineWidth = 1.5;
      for (i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, cY + topH + 30 + i * 30); g.lineTo(w, cY + topH + 30 + i * 30); g.stroke(); }
      g.fillStyle = '#5a3a24'; kaku(g, w * 0.04, 128, 112, 36, 8); g.fill(); g.strokeStyle = IRO.kin; g.lineWidth = 2; g.stroke(); ji(g, '改札口', w * 0.04 + 56, 146, 20, '#fff2cf', { f: KIT.MIN });
      var tw = Math.min(250, w - 60), th = tw * 0.52, tx = w / 2, ty = cY + topH * 0.5 + 30, slide = ease((st - 0.1) / 0.7), tyy = lerp(h + th, ty, slide);
      var nPx = tx + tw * 0.36, nPy = ty - th / 2 + th * 0.8, KT = EKI[sel]['形'] || 'hoshi', appr = ease((st - 0.9) / 0.5) * (1 - ease((st - 2.5) / 0.5)), open = st < 1.5 ? 0 : st < 1.85 ? ease((st - 1.5) / 0.35) : st < 2.0 ? 1 - ease((st - 1.85) / 0.15) : 0;
      if (dan === 'owari') { appr = 0; open = 0; }
      if (dan === 'kiru' && st >= 2.0 && !kitta) { kitta = true; pops.push({ s: 'パチン!', x: w * 0.7, y: nPy - th * 1.0, t: 0 }); fb.dasu(nPx, nPy, 22); C.sumi(); S.iu(EKI[sel]['切り口'] || D['駅員'] || 'いってらっしゃい!'); }
      if (kitta) kiri = ease((st - 2.0) / 0.12);
      if (dan === 'kiru' && st > 3.1) setDan('owari', D['駅員'] || 'いってらっしゃい!');
      var off = (1 - appr) * 90, hS = [nPx - 62 - 12 - off, nPy - 26 - 6 - off * 0.5], hT = [sx + 70, cY - 8], bobo = Math.sin(S.t * 1.8) * 1.5;
      if (appr <= 0.001) hS = [sx - 70, cY - 8];
      ekiin(g, sx, hy, hT, hS, kitta ? 1 : 0.4, bobo, null);
      if (appr > 0.001) hasamiE(g, hS[0] + 8, hS[1] + 2, Math.atan2(26, 62), open, 64);
      var gr = g.createLinearGradient(0, cY, 0, cY + topH); gr.addColorStop(0, '#9c7048'); gr.addColorStop(1, '#7d5535');
      g.fillStyle = gr; g.beginPath(); g.moveTo(w * 0.04, cY + topH); g.lineTo(w * 0.1, cY); g.lineTo(w * 0.9, cY); g.lineTo(w * 0.96, cY + topH); g.closePath(); g.fill();
      g.fillStyle = '#d8a740'; g.fillRect(w * 0.04, cY + topH, w * 0.92, 5);
      g.fillStyle = '#6a4529'; g.fillRect(w * 0.05, cY + topH + 5, w * 0.9, h); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(w * 0.05, cY + topH + 5, w * 0.9, 8);
      g.strokeStyle = 'rgba(40,20,10,.3)'; g.lineWidth = 1.5; for (i = 1; i < 5; i++) { g.beginPath(); g.moveTo(w * (0.05 + i * 0.18), cY + topH + 5); g.lineTo(w * (0.05 + i * 0.18), h); g.stroke(); }
      kippuE(g, tx, tyy, tw, HATSU, EKI[sel]['名'], EKI[sel]['運賃'], kiri, KT);
      if (kitta) { var q = cl((st - 2.0) / 1.0, 0, 1), kq = dan === 'owari' ? 1 : q; g.save(); g.globalAlpha = dan === 'owari' ? Math.max(0, 1 - (st - 0.6) / 0.5) : 1; g.translate(lerp(nPx, w * 0.26, ease(kq)), lerp(nPy, cY - 30, ease(kq)) - Math.sin(kq * Math.PI) * 70); g.rotate(kq * 6.2832); katachi(g, KT, 0, 0, lerp(tw * 0.075, 44, ease(kq * 1.6))); g.shadowColor = 'rgba(60,30,10,.4)'; g.shadowBlur = 10; g.fillStyle = '#f8ecdd'; g.fill(); g.shadowBlur = 0; g.strokeStyle = '#c9523f'; g.lineWidth = 4; g.stroke(); g.restore(); }
      if (dan === 'owari') {
        var by = ty + th / 2 + 30; g.fillStyle = 'rgba(251,246,234,.96)'; kaku(g, 16, by - 20, w - 32, 40, 14); g.fill(); g.strokeStyle = IRO.kin; g.lineWidth = 2; g.stroke();
        ji(g, EKI[sel]['ひとこと'] || '', w / 2, by, 17, IRO.sumi, { haba: w - 52 });
      }
      fb.kaku(g, dt);
      for (i = pops.length - 1; i >= 0; i--) { var p = pops[i]; p.t += dt; if (p.t > 0.9) { pops.splice(i, 1); continue; } g.save(); g.globalAlpha = 1 - ease((p.t - 0.5) / 0.4); ji(g, p.s, p.x, p.y - p.t * 20, 38 * (1 + Math.min(1, p.t * 6) * 0.2), '#ffe9a8', { fuchi: 'rgba(40,40,50,.85)', fw: 6 }); g.restore(); }
    }
    S.mawasu(function (g, w, h, dt, t) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); st += dt;
      if (dan === 'erabu') { g.fillStyle = pat; g.fillRect(0, 0, w, h); KIT.kumo(g, w * 0.5, h * 0.1, w * 0.9, 'rgba(216,167,64,.2)'); ryo(g, w, h); return; }
      kaisatsu(g, w, h, dt);
      if (st < 0.3 && dan === 'kiru') { g.fillStyle = 'rgba(253,251,243,' + (1 - st / 0.3) + ')'; g.fillRect(0, 0, w, h); }
    });
    S.on('down', function (p) {
      if (dan !== 'erabu') return;
      var L = Lm(S.w, S.h), i = Math.floor((p.y - (L.top + L.startH)) / L.rowH);
      if (p.y >= L.top + L.startH && i >= 0 && i < L.n) erabu(i);
    });
    S.test = {
      dan: function () { return dan; },
      zenbu: function () {
        if (dan === 'erabu') erabu(2);
        if (dan === 'kiru') st = Math.max(st, 2.05);
      }
    };
    S.sute(function () { pops = []; });
    botan(); S.iu(D['案内'] || '行きたい 駅を トン');
  };
})();
