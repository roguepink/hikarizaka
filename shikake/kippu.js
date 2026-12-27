(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var IRO = KIT.IRO, ji = KIT.ji, maru = KIT.maru, kaku = KIT.kaku, ease = KIT.ease, cl = KIT.cl;
  function el(tag, par, txt, css) { var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (css) e.style.cssText = css; if (par) par.appendChild(e); return e; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function kippuE(g, cx, cy, w, hatsu, eki, ryo, kiri, bango) {
    var h = w * 0.52, s = w / 240, r = 5 * s, nx = w * 0.16, nw = w * 0.07 * kiri, nd = h * 0.2 * kiri, x0 = -w / 2, y0 = -h / 2;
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
    ji(g, 'おとな', -x0 - 10 * s, y0 + h * 0.1, 14 * s, '#fff6e8', { a: 'right' });
    ji(g, eki + ' ゆき', 0, y0 + h * 0.42, 27 * s, '#3b2a22', { f: KIT.MIN, haba: w - 26 * s });
    ji(g, ryo + '円', 0, y0 + h * 0.72, 34 * s, '#a3281c', { f: KIT.MIN });
    g.strokeStyle = 'rgba(163,40,28,.55)'; g.lineWidth = 1.4 * s; g.strokeRect(x0 + 6 * s, y0 + h * 0.26, w - 12 * s, h * 0.68);
    ji(g, 'No.' + (bango || '0527'), x0 + 12 * s, -y0 - 9 * s, 10.5 * s, 'rgba(90,60,40,.7)', { a: 'left', f: KIT.MIN });
    ji(g, '当日かぎり', -x0 - 12 * s, -y0 - 9 * s, 10.5 * s, 'rgba(90,60,40,.7)', { a: 'right' });
    g.restore();
    g.strokeStyle = 'rgba(120,80,50,.55)'; g.lineWidth = 1.2; path(); g.stroke();
    g.restore();
  }
  function koin(g, x, y, r, v, osu) {
    var cu = v === 10, rr = osu ? r * 0.93 : r;
    maru(g, x, y + 3, rr, 'rgba(60,40,20,.28)');
    var gr = g.createRadialGradient(x - rr * 0.35, y - rr * 0.4, rr * 0.1, x, y, rr); gr.addColorStop(0, cu ? '#e6b07a' : '#f6f8f8'); gr.addColorStop(1, cu ? '#8f5530' : '#9aa4a8');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rr, 0, 6.2832); g.fill();
    g.strokeStyle = cu ? '#7a4526' : '#7d878b'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, rr - 1, 0, 6.2832); g.stroke();
    g.strokeStyle = cu ? 'rgba(255,230,190,.55)' : 'rgba(255,255,255,.7)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, rr - 5, 0, 6.2832); g.stroke();
    if (v === 50) { maru(g, x, y, rr * 0.2, '#3a3f42'); }
    ji(g, String(v), x, v === 50 ? y - rr * 0.52 : y + 1, v === 100 ? 19 : 17, cu ? '#4a2812' : '#4b5357', { f: KIT.MIN, fuchi: cu ? 'rgba(255,225,185,.6)' : 'rgba(255,255,255,.75)', fw: 2 });
  }
  function okaeriWake(n) { var o = [], t = [100, 50, 10], i; for (i = 0; i < t.length; i++) { while (n >= t[i]) { o.push(t[i]); n -= t[i]; } } return o; }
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
    var D = C.D['きっぷ'] || {}, EKI = D['駅'] || [{ '名': 'みなと町', '運賃': 190 }, { '名': 'しおかぜ', '運賃': 230 }], KO = D['コイン'] || [10, 50, 100], HATSU = D['出発'] || 'ひかり坂';
    var S = KIT.hiraku({ dai: D['題'] || C.m['名'], tojita: C.tojita }), wa = KIT.washi('#efe6d2'), pat = null, fb = KIT.fubuki();
    var dan = 'erabu', st = 0, sel = -1, ireta = 0, okaeri = [], tobu = [], pops = [], naka = null, kiri = 0, kitta = false, bango = '0000', hint = 0;
    function fare() { return sel >= 0 ? EKI[sel]['運賃'] : 0; }
    function pending() { var n = 0, i; for (i = 0; i < tobu.length; i++) n += tobu[i].v; return n; }
    function La(w, h) {
      var y0 = 124, y1 = h - 96, A = y1 - y0, L = { y0: y0, y1: y1, w: w, h: h }, y = y0 + 8;
      L.map = { x: 18, y: y, w: w - 36, h: Math.round(A * 0.34) }; y += L.map.h + 6;
      L.scr = { x: 18, y: y, w: w - 36, h: Math.round(A * 0.13) }; y += L.scr.h + 6;
      L.koin = { x: 18, y: y, w: w - 36, h: Math.round(A * 0.2) }; y += L.koin.h + 6;
      L.tray = { x: 18, y: y, w: w - 36, h: y1 - y - 6 };
      L.slot = { x: w / 2, y: L.tray.y + 14 };
      L.mado = { x: 28, y: L.tray.y + 32, w: Math.round(w * 0.56), h: L.tray.h - 40 };
      L.cup = { x: 28 + L.mado.w + 10, y: L.mado.y, w: w - 28 - (28 + L.mado.w + 10) - 10, h: L.mado.h };
      var n = EKI.length + 1, i; L.eki = [];
      for (i = 0; i < n; i++) L.eki.push(L.map.x + 34 + i * (L.map.w - 68) / (n - 1));
      L.semai = L.map.h < 150; L.line = L.semai ? L.map.y + L.map.h / 2 : L.map.y + 28 + (L.map.h - 28) / 2;
      L.coin = []; for (i = 0; i < KO.length; i++) L.coin.push({ v: KO[i], x: w * (0.2 + 0.3 * i), y: L.koin.y + L.koin.h - 34, r: KO[i] === 50 ? 25 : 28 });
      return L;
    }
    function tameta() { var a = C.oboe('kippu'); return Array.isArray(a) ? a : []; }
    function oboeru() { var a = tameta(); a.push({ e: EKI[sel]['名'], r: EKI[sel]['運賃'], d: KIT.kyou() }); if (a.length > 60) a = a.slice(a.length - 60); C.oboe('kippu', a); bango = ('000' + (a.length * 37 + 500)).slice(-4); }
    function botan() {
      var album = { t: '🎫 あつめた きっぷ', f: arubamu, id: 'kippuAlbum' };
      if (dan === 'erabu') S.botan([album]);
      else if (dan === 'ireru') S.botan([{ t: 'もどす', f: modosu, id: 'kippuModosu' }, album]);
      else if (dan === 'toru') S.botan([{ t: 'きっぷを とる', f: toru, omo: true, id: 'kippuToru' }]);
      else if (dan === 'kaisatsu') S.botan([{ t: 'きっぷを わたす', f: watasu, omo: true, id: 'kippuWatasu' }]);
      else if (dan === 'kitta') S.botan([{ t: 'もう1まい 買う', f: mou, omo: true, id: 'kippuMou' }, album, { t: 'とじる', f: function () { S.tojiru(); }, id: 'kippuToji' }]);
      else S.botan([]);
    }
    function iu() {
      var m = { erabu: '行き先を タップして えらぼう', ireru: 'コインを タップして トンと 入れよう', dasu: 'きっぷが でてきます…', toru: 'きっぷを タップして とろう', kaisatsu: 'きっぷを 駅員さんに わたそう', hasami: '駅員さんが 切ってくれます', kitta: D['駅員'] || 'いってらっしゃい!' };
      var t = m[dan] || '';
      if (dan === 'ireru') { var ato = fare() - ireta; t = EKI[sel]['名'] + ' ' + fare() + '円 ・ あと ' + Math.max(0, ato) + '円'; }
      S.iu(t);
    }
    function setDan(d) { dan = d; st = 0; botan(); iu(); }
    function erabu(i) {
      if (dan !== 'erabu' || i < 0 || i >= EKI.length) return;
      sel = i; ireta = 0; okaeri = []; tobu = []; kiri = 0; kitta = false; setDan('ireru');
    }
    function irete(v) {
      if (dan !== 'ireru') return false;
      if (ireta + pending() >= fare()) return false;
      var Lh = La(S.w, S.h), c = null, i; for (i = 0; i < Lh.coin.length; i++) if (Lh.coin[i].v === v) c = Lh.coin[i];
      if (!c) return false;
      tobu.push({ v: v, x0: c.x, y0: c.y, t: 0, r: c.r }); return true;
    }
    function modosu() { if (dan !== 'ireru') return; var n = ireta; ireta = 0; tobu = []; sel = -1; setDan('erabu'); if (n) S.iu(n + '円を もどしました。行き先を えらびなおそう'); }
    function dasu() { okaeri = okaeriWake(ireta - fare()); oboeru(); setDan('dasu'); }
    function toru() { if (dan !== 'toru') return; setDan('kaisatsu'); }
    function watasu() { if (dan !== 'kaisatsu') return; kiri = 0; kitta = false; setDan('hasami'); }
    function mou() { sel = -1; ireta = 0; okaeri = []; setDan('erabu'); }
    function arubamu() {
      if (naka) return;
      var a = tameta(), K = {}, ord = [], i; for (i = 0; i < a.length; i++) { var q = a[i]; if (!K[q.e]) { K[q.e] = { e: q.e, r: q.r, n: 0, d: q.d }; ord.push(K[q.e]); } K[q.e].n++; K[q.e].d = q.d; }
      naka = S.naka(); naka.id = 'kippuNaka'; naka.style.cssText = 'top:124px;bottom:92px;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:flex;flex-direction:column;gap:9px';
      el('div', naka, 'あつめた きっぷ(' + a.length + 'まい)', 'font-weight:700;font-size:19px;color:#22335c');
      if (!ord.length) el('div', naka, 'まだ ありません。きっぷを 買って、駅員さんに 切ってもらおう。');
      ord.forEach(function (o) {
        var c = el('div', naka, '', 'background:#f6e7d6;border:2px solid #c9523f;border-radius:8px;padding:8px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex:none');
        var l = el('div', c, '', 'font-weight:700;font-size:17px;line-height:1.4'); el('div', l, HATSU + ' → ' + o.e); el('div', l, o.r + '円 ・ ' + o.d, 'font-size:15px;color:#5d4c40;font-weight:600');
        el('div', c, '×' + o.n, 'font-weight:700;font-size:20px;color:#a3281c');
      });
      S.botan([{ t: 'もどる', f: function () { if (naka && naka.parentNode) naka.parentNode.removeChild(naka); naka = null; botan(); }, omo: true, id: 'kippuAlbumToji' }]);
    }
    function pop(s, x, y, px, col) { pops.push({ s: s, x: x, y: y, t: 0, px: px || 30, col: col || '#c23a2a' }); }
    function kikai(g, L) {
      var w = L.w;
      g.fillStyle = 'rgba(40,40,50,.25)'; kaku(g, 12, L.y0 - 2, w - 20, L.y1 - L.y0 + 12, 22); g.fill();
      var gr = g.createLinearGradient(0, L.y0, 0, L.y1); gr.addColorStop(0, '#dde5e7'); gr.addColorStop(1, '#bcc8cc');
      g.fillStyle = gr; kaku(g, 8, L.y0 - 6, w - 16, L.y1 - L.y0 + 12, 20); g.fill(); g.strokeStyle = '#7f8e94'; g.lineWidth = 2.5; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.5; kaku(g, 11, L.y0 - 3, w - 22, L.y1 - L.y0 + 6, 17); g.stroke();
      var M = L.map; g.fillStyle = '#fdfbf3'; kaku(g, M.x, M.y, M.w, M.h, 12); g.fill(); g.strokeStyle = '#6f7d83'; g.lineWidth = 2; g.stroke();
      if (!L.semai) ji(g, 'ろせん図', M.x + 12, M.y + 14, 16, '#22335c', { a: 'left' }); var d1 = L.semai ? 21 : 26, d2 = L.semai ? 39 : 46, fp = L.semai ? 14 : 16, hb = L.semai ? Math.min(84, (M.w - 68) / (L.eki.length - 1) * 2 - 6) : 84;
      var lx = L.eki, ly = L.line, n = lx.length, i;
      g.strokeStyle = '#2a6fb0'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(lx[0], ly); g.lineTo(lx[n - 1], ly); g.stroke();
      g.strokeStyle = '#8cc0ea'; g.lineWidth = 3; g.beginPath(); g.moveTo(lx[0], ly - 2); g.lineTo(lx[n - 1], ly - 2); g.stroke();
      for (i = 0; i < n; i++) {
        var up = i % 2 === 1, nm = i === 0 ? HATSU : EKI[i - 1]['名'], isSel = (i - 1) === sel, dim = sel >= 0 && !isSel && i > 0;
        var pu = (dan === 'erabu' && i > 0) ? 1 + Math.sin(S.t * 3 + i) * 0.12 : 1;
        if (i === 0) { maru(g, lx[i], ly, 12, '#c23a2a'); maru(g, lx[i], ly, 7, '#fff8ea'); maru(g, lx[i], ly, 3.5, '#c23a2a'); }
        else { maru(g, lx[i], ly, (isSel ? 13 : 10.5) * pu, isSel ? IRO.shu : '#22335c'); maru(g, lx[i], ly, (isSel ? 8.5 : 6.5) * pu, '#fff8ea'); }
        var col = i === 0 ? IRO.shu : isSel ? IRO.shu : dim ? 'rgba(34,51,92,.45)' : '#22335c', yy = up ? ly - d1 : ly + d1, yf = up ? ly - d2 : ly + d2;
        ji(g, nm, cl(lx[i], M.x + 44, M.x + M.w - 44), yy, fp, col, { haba: hb });
        if (i > 0) ji(g, EKI[i - 1]['運賃'] + '円', cl(lx[i], M.x + 44, M.x + M.w - 44), yf, fp, isSel ? IRO.shu : dim ? 'rgba(122,85,52,.5)' : '#7a5534');
        else ji(g, 'いま ここ', cl(lx[i], M.x + 44, M.x + M.w - 44), yf, fp, IRO.shu);
      }
      var R = L.scr; g.fillStyle = '#102a31'; kaku(g, R.x, R.y, R.w, R.h, 10); g.fill(); g.strokeStyle = '#5b6b72'; g.lineWidth = 3; g.stroke();
      g.fillStyle = 'rgba(160,240,220,.07)'; g.fillRect(R.x + 4, R.y + 4, R.w - 8, R.h * 0.4);
      var c1 = '#bff3e6', c2 = '#ffe9a8';
      if (dan === 'erabu') ji(g, '行き先を えらんでください', w / 2, R.y + R.h / 2, 18, c1, { haba: R.w - 20 });
      else if (dan === 'ireru' || dan === 'dasu') {
        var ato = Math.max(0, fare() - ireta);
        ji(g, EKI[sel]['名'] + '   ' + fare() + '円', w / 2, R.y + R.h * 0.32, 19, c1, { haba: R.w - 20 });
        if (dan === 'ireru') ji(g, 'いれた ' + ireta + '円  /  あと ' + ato + '円', w / 2, R.y + R.h * 0.72, 17, c2, { haba: R.w - 20 });
        else ji(g, okaeri.length ? 'おつり ' + (ireta - fare()) + '円 ・ きっぷが でます' : 'ぴったり! きっぷが でます', w / 2, R.y + R.h * 0.72, 17, c2, { haba: R.w - 20 });
      } else if (dan === 'toru') ji(g, 'きっぷを おとりください', w / 2, R.y + R.h / 2, 18, c2, { haba: R.w - 20 });
      else ji(g, 'ありがとうございました', w / 2, R.y + R.h / 2, 18, c1, { haba: R.w - 20 });
      var K = L.koin; g.fillStyle = '#8f9da3'; kaku(g, K.x, K.y, K.w, K.h, 12); g.fill(); g.fillStyle = '#7d8c92'; kaku(g, K.x + 3, K.y + 3, K.w - 6, K.h - 6, 10); g.fill();
      ji(g, 'コインを タップ', w / 2, K.y + 14, 16, '#f4f7f7');
      for (i = 0; i < L.coin.length; i++) { var c = L.coin[i], ok = dan === 'ireru' && ireta + pending() < fare(); koin(g, c.x, c.y + (ok ? Math.sin(S.t * 4 + i) * 1.5 : 0), c.r, c.v, false); if (!ok) { g.fillStyle = 'rgba(80,90,95,.42)'; g.beginPath(); g.arc(c.x, c.y, c.r, 0, 6.2832); g.fill(); } }
      var T = L.tray; g.fillStyle = '#8f9da3'; kaku(g, T.x, T.y, T.w, T.h, 12); g.fill();
      g.fillStyle = '#1b1d20'; kaku(g, L.slot.x - 60, L.slot.y - 5, 120, 10, 5); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(L.slot.x - 54, L.slot.y - 4, 108, 2);
      ji(g, 'コイン', L.slot.x + 88, L.slot.y, 14, '#f4f7f7');
      var Mo = L.mado; g.fillStyle = '#23262a'; kaku(g, Mo.x, Mo.y, Mo.w, Mo.h, 10); g.fill(); ji(g, 'きっぷ', Mo.x + 34, Mo.y + 13, 15, 'rgba(255,255,255,.55)');
      var Cu = L.cup; g.fillStyle = '#23262a'; kaku(g, Cu.x, Cu.y, Cu.w, Cu.h, 10); g.fill(); ji(g, 'おつり', Cu.x + Cu.w / 2, Cu.y + 13, 15, 'rgba(255,255,255,.55)');
    }
    function kikaiMae(g, L, dt) {
      var i;
      for (i = tobu.length - 1; i >= 0; i--) {
        var f = tobu[i]; f.t += dt; var u = ease(f.t / 0.42), x = lerp(f.x0, L.slot.x, u), y = lerp(f.y0, L.slot.y, u) - Math.sin(u * Math.PI) * 60;
        if (f.t >= 0.42) { tobu.splice(i, 1); ireta += f.v; pop('トン', L.slot.x, L.slot.y + 20, 28, '#f4f7f7'); if (dan === 'ireru') { iu(); if (ireta >= fare()) dasu(); } continue; }
        koin(g, x, y, f.r * (1 - u * 0.35), f.v, false);
      }
      var Mo = L.mado, Cu = L.cup, tw = Math.min(Mo.w - 16, 150);
      if (dan === 'dasu' || dan === 'toru') {
        var go = dan === 'dasu' ? ease((st - 0.9) / 0.9) : 1;
        g.save(); g.beginPath(); g.rect(Mo.x + 2, Mo.y + 2, Mo.w - 4, Mo.h - 4); g.clip();
        var cx = lerp(Mo.x - tw / 2, Mo.x + Mo.w / 2, go), cy = Mo.y + Mo.h / 2 + 8 + (dan === 'toru' ? Math.sin(S.t * 4) * 2 : 0);
        kippuE(g, cx, cy, tw, HATSU, EKI[sel]['名'], EKI[sel]['運賃'], 0, bango); g.restore();
        if (dan === 'toru') { g.strokeStyle = 'rgba(255,233,168,' + (0.5 + Math.sin(S.t * 5) * 0.3) + ')'; g.lineWidth = 3; kaku(g, Mo.x, Mo.y, Mo.w, Mo.h, 10); g.stroke(); }
        g.save(); g.beginPath(); g.rect(Cu.x + 2, Cu.y + 2, Cu.w - 4, Cu.h - 4); g.clip();
        for (i = 0; i < okaeri.length; i++) { var t0 = 0.1 + i * 0.18, k = cl((st - t0) / 0.35, 0, 1), bx = Cu.x + 18 + (i % 4) * 22 + Math.floor(i / 4) * 10, by = Cu.y + Cu.h - 18 - Math.floor(i / 4) * 8, ey = lerp(Cu.y - 20, by, ease(k)); if (st >= t0) koin(g, bx, ey + (k < 1 ? 0 : 0), 11, okaeri[i], false); }
        g.restore();
        if (okaeri.length && st > 0.3) ji(g, (ireta - fare()) + '円', Cu.x + Cu.w / 2, Cu.y + 30, 17, '#ffe9a8');
        if (dan === 'dasu' && st > 2.3) setDan('toru');
      }
      for (i = pops.length - 1; i >= 0; i--) {
        var p = pops[i]; p.t += dt; if (p.t > 0.9) { pops.splice(i, 1); continue; }
        g.save(); g.globalAlpha = 1 - ease((p.t - 0.5) / 0.4); ji(g, p.s, p.x, p.y - p.t * 26, p.px * (1 + Math.min(1, p.t * 6) * 0.2), p.col, { fuchi: 'rgba(40,40,50,.8)', fw: 5 }); g.restore();
      }
    }
    function kaisatsuE(g, L, dt) {
      var w = L.w, h = L.h, cY = Math.round(h * 0.56), topH = Math.round(h * 0.15), sx = w * 0.5, hy = Math.max(L.y0 + 86, Math.round(h * 0.29)), i;
      g.fillStyle = '#e9dcc2'; g.fillRect(0, 0, w, h); g.fillStyle = pat; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(34,51,92,.10)'; g.fillRect(0, 0, w, cY + 10);
      g.fillStyle = '#b9b3a2'; g.fillRect(0, cY + topH + 30, w, h); g.strokeStyle = 'rgba(80,70,55,.2)'; g.lineWidth = 1.5;
      for (i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, cY + topH + 30 + i * 30); g.lineTo(w, cY + topH + 30 + i * 30); g.stroke(); }
      g.fillStyle = '#5a3a24'; kaku(g, w * 0.04, L.y0 + 2, 128, 40, 8); g.fill(); g.strokeStyle = IRO.kin; g.lineWidth = 2; g.stroke(); ji(g, '改札口', w * 0.04 + 64, L.y0 + 22, 22, '#fff2cf', { f: KIT.MIN });
      g.strokeStyle = '#5a3a24'; g.lineWidth = 2; g.beginPath(); g.moveTo(w * 0.04 + 24, L.y0 - 10); g.lineTo(w * 0.04 + 24, L.y0 + 2); g.moveTo(w * 0.04 + 104, L.y0 - 10); g.lineTo(w * 0.04 + 104, L.y0 + 2); g.stroke();
      var tw0 = Math.min(252, w - 70), restX = w / 2, restY = cY + topH * 0.52, holdW = Math.min(212, w - 120), holdX = sx - 6, holdY = hy + 112, tx, ty, tws, a = 0, appr = 0, open = 0, back = 0;
      if (dan === 'kaisatsu') { tx = restX; ty = restY + Math.sin(S.t * 2.2) * 2; tws = tw0; }
      else if (dan === 'hasami') {
        a = ease(st / 0.7); back = ease((st - 2.7) / 0.6);
        appr = ease((st - 0.7) / 0.5) * (1 - ease((st - 2.6) / 0.5));
        open = st < 1.2 ? 0 : st < 1.55 ? ease((st - 1.2) / 0.3) : st < 1.72 ? 1 - ease((st - 1.55) / 0.17) : 0;
        tx = lerp(lerp(restX, holdX, a), restX, back); ty = lerp(lerp(restY, holdY, a), restY, back); tws = lerp(lerp(tw0, holdW, a), tw0, back);
        if (st >= 1.72 && !kitta) { kitta = true; kiri = 0; pop('パチン!', w * 0.75, hy + 8, 40, '#ffe9a8'); fb.dasu(sx, hy + 110, 22); C.sumi(); }
        if (kitta) kiri = ease((st - 1.72) / 0.12);
        if (st > 3.4) setDan('kitta');
      } else { tx = restX; ty = restY; tws = tw0; kiri = 1; }
      var th = tws * 0.52, nPx = tx + tws * 0.16, nPy = ty - th / 2;
      var bobo = Math.sin(S.t * 1.8) * 1.5, nico = dan === 'kitta' ? 1 : 0.3 + (dan === 'hasami' ? 0.5 : 0);
      var hT = [tx + tws / 2 - 16, ty + th / 2 - 4], hS = [sx - 64, cY - 8];
      if (dan === 'hasami') {
        var P = [nPx - 62, nPy - 26], off = (1 - appr) * 90;
        hS = [P[0] - 12 - off, P[1] - 6 - off * 0.5];
      }
      if (dan === 'kaisatsu' || dan === 'kitta') { hT = [sx + 64, cY - 8]; }
      var held = dan === 'hasami' && a >= 1 && back <= 0, kp = function () { kippuE(g, tx, ty, tws, HATSU, EKI[sel]['名'], EKI[sel]['運賃'], (dan === 'kitta' ? 1 : kiri), bango); };
      ekiin(g, sx, hy, hT, hS, nico, bobo, held ? kp : null);
      if (dan === 'hasami') { hasamiE(g, hS[0] + 8, hS[1] + 2, Math.atan2(26, 62), open, 64); }
      var gr = g.createLinearGradient(0, cY, 0, cY + topH); gr.addColorStop(0, '#9c7048'); gr.addColorStop(1, '#7d5535');
      g.fillStyle = gr; g.beginPath(); g.moveTo(w * 0.04, cY + topH); g.lineTo(w * 0.1, cY); g.lineTo(w * 0.9, cY); g.lineTo(w * 0.96, cY + topH); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(70,40,20,.25)'; g.lineWidth = 1.2; for (i = 1; i < 6; i++) { g.beginPath(); g.moveTo(w * (0.07 + i * 0.002), cY + topH * i / 6); g.lineTo(w * (0.93 - i * 0.002), cY + topH * i / 6); g.stroke(); }
      g.fillStyle = '#d8a740'; g.fillRect(w * 0.04, cY + topH, w * 0.92, 5);
      g.fillStyle = '#6a4529'; g.fillRect(w * 0.05, cY + topH + 5, w * 0.9, 80); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(w * 0.05, cY + topH + 5, w * 0.9, 8);
      g.strokeStyle = 'rgba(40,20,10,.3)'; g.lineWidth = 1.5; for (i = 1; i < 5; i++) { g.beginPath(); g.moveTo(w * (0.05 + i * 0.18), cY + topH + 5); g.lineTo(w * (0.05 + i * 0.18), cY + topH + 85); g.stroke(); }
      if (!held) kp();
      if (dan === 'kitta') ji(g, EKI[sel]['ひとこと'] || '', w / 2, cY + topH + 48, 16, '#fff2cf', { haba: w - 40 });
      fb.kaku(g, dt);
    }
    S.mawasu(function (g, w, h, dt, t) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); st += dt; hint += dt;
      var L = La(w, h);
      if (dan === 'kaisatsu' || dan === 'hasami' || dan === 'kitta') { kaisatsuE(g, L, dt); for (var i = pops.length - 1; i >= 0; i--) { var p = pops[i]; p.t += dt; if (p.t > 0.9) { pops.splice(i, 1); continue; } g.save(); g.globalAlpha = 1 - ease((p.t - 0.5) / 0.4); ji(g, p.s, p.x, p.y - p.t * 20, p.px * (1 + Math.min(1, p.t * 6) * 0.2), p.col, { fuchi: 'rgba(40,40,50,.85)', fw: 6 }); g.restore(); } return; }
      g.fillStyle = pat; g.fillRect(0, 0, w, h); KIT.kumo(g, w * 0.5, h * 0.12, w * 0.9, 'rgba(216,167,64,.2)');
      kikai(g, L); kikaiMae(g, L, dt);
    });
    S.on('down', function (p) {
      var L = La(S.w, S.h), i;
      if (naka) return;
      if (dan === 'erabu') {
        var M = L.map; if (p.y < M.y - 6 || p.y > M.y + M.h + 6) return;
        var best = -1, bd = 1e9; for (i = 1; i < L.eki.length; i++) { var d = Math.abs(p.x - L.eki[i]); if (d < bd) { bd = d; best = i - 1; } }
        if (best >= 0 && bd < 40) erabu(best);
      } else if (dan === 'ireru') {
        for (i = 0; i < L.coin.length; i++) { var c = L.coin[i]; if ((p.x - c.x) * (p.x - c.x) + (p.y - c.y) * (p.y - c.y) < 46 * 46) { irete(c.v); break; } }
      } else if (dan === 'toru') {
        var Mo = L.mado; if (p.x > Mo.x - 8 && p.x < Mo.x + Mo.w + 8 && p.y > Mo.y - 8 && p.y < Mo.y + Mo.h + 8) toru();
      } else if (dan === 'kaisatsu') {
        var cY = Math.round(S.h * 0.56); if (p.y > cY - 20 && p.y < cY + Math.round(S.h * 0.16)) watasu();
      }
    });
    S.test = {
      dan: function () { return dan; }, ireta: function () { return ireta; }, okaeri: function () { return okaeri.slice(); },
      erabu: erabu, irete: irete, toru: toru, watasu: watasu,
      tsugi: function () { if (dan === 'dasu') setDan('toru'); else if (dan === 'hasami') { st = 3.5; } },
      zenbu: function () {
        if (dan === 'erabu') erabu(2); if (dan === 'ireru') { ireta = fare() + 20; tobu = []; dasu(); }
        if (dan === 'dasu') setDan('toru'); if (dan === 'toru') toru(); if (dan === 'kaisatsu') watasu();
        if (dan === 'hasami') { st = 1.73; }
      }
    };
    S.sute(function () { naka = null; tobu = []; pops = []; });
    botan(); iu();
  };
})();
