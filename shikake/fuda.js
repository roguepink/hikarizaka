(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  function hi() { var d = new Date(); return d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(); }
  function el(tag, par, txt, css) { var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (css) e.style.cssText = css; if (par) par.appendChild(e); return e; }
  function haikei(S, e, ato) {
    var wa = KIT.washi('#f6ecd6'), pat = null, t0 = 0, P = [], pyon = 9;
    S.pon = function (n) { var i; pyon = 0; for (i = 0; i < n && P.length < 40; i++) P.push({ v: e.v === '💊' ? '🩹' : e.v, x: 0, y: 0, vx: KIT.rnd(-190, 190), vy: KIT.rnd(-420, -250), a: 0, w: KIT.rnd(-6, 6), t: -i * 0.06 }); };
    S.on('down', function () { S.pon(2); });
    S.mawasu(function (g, w, h, dt, t) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); g.fillStyle = pat; g.fillRect(0, 0, w, h);
      KIT.kumo(g, w * 0.1, h * 0.2, w * 0.8, 'rgba(216,167,64,.22)'); KIT.kumo(g, w * 0.95, h * 0.86, w * 0.8, 'rgba(34,51,92,.10)');
      var cy = Math.max(150, h * 0.2) + (S.sage || 0), r = Math.min(62, h * 0.085); t0 += dt;
      KIT.maru(g, w / 2, cy, r + 8, '#d8a740'); KIT.maru(g, w / 2, cy, r + 4, '#fffaf0');
      pyon += dt; var hz = Math.max(0, 1 - pyon / 0.7), hy = Math.abs(Math.sin(pyon * 11)) * 16 * hz, hs = Math.sin(pyon * 22) * 0.12 * hz, i, q;
      for (i = P.length - 1; i >= 0; i--) { q = P[i]; q.t += dt; if (q.t < 0) continue; if (q.t > 2.2) { P.splice(i, 1); continue; } q.vy += 900 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.w * dt; if (q.y > r && q.vy > 0) { q.y = r; q.vy *= -0.55; } g.save(); g.globalAlpha = Math.min(1, (2.2 - q.t) * 2); g.translate(w / 2 + q.x, cy + q.y); g.rotate(q.a); KIT.ji(g, q.v, 0, 3, 30, '#2b2320'); g.restore(); }
      g.save(); g.translate(w / 2, cy + Math.sin(t * 1.6) * 2 - hy); g.scale(1 + hs, 1 - hs); KIT.ji(g, e.v || '⭐', 0, 4, r * 1.25, '#2b2320'); g.restore(); if (ato) ato(g, dt);
    });
  }
  function kami(S) { var top = Math.max(150, S.h * 0.2) + (S.sage || 0) + Math.min(62, S.h * 0.085) + 22, k = S.naka(); k._top = top; k.style.cssText = 'top:' + top + 'px;max-height:' + Math.max(120, S.h - top - 96) + 'px;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:flex;flex-direction:column;gap:10px;font-size:17px;line-height:1.75;font-weight:600;word-break:keep-all;overflow-wrap:anywhere'; return k; }
  function gyou(k, lines, css) { (lines || []).forEach(function (t) { el('div', k, t, css || ''); }); }
  HZ.asobiMono.fuda = function (C) {
    var F = (C.D['札'] || {})[C.m['札'] || C.m.id] || { '文': ['……'] }, e = { v: F['絵'] || C.m['絵'] }, S = KIT.hiraku({ dai: F['題'] || C.m['名'], tojita: C.tojita }), k = null, dan = '';
    haikei(S, e);
    function sute() { if (k && k.parentNode) k.parentNode.removeChild(k); k = null; }
    function hajime() {
      sute(); k = kami(S); k.id = 'fudaKami'; dan = 'hajime'; e.v = F['絵'] || C.m['絵'];
      var H = F['日がわり'], kyo = H && H.length ? H[hi() % H.length] : null;
      gyou(k, F['文']);
      if (kyo) { if (F['日がわりの題']) el('div', k, F['日がわりの題'], 'color:#c23a2a;font-size:14px;margin-bottom:-6px'); if (kyo['名']) el('div', k, kyo['名'], 'font-size:21px;font-weight:700;color:#22335c'); gyou(k, kyo['文']); if (kyo['絵']) e.v = kyo['絵']; }
      var E = F['えらぶ'];
      if (E && E.length) { if (F['えらぶの題']) el('div', k, F['えらぶの題'], 'color:#5d4c40;font-size:15px'); E.forEach(function (q, i) { var b = el('button', k, q.t, 'width:100%;text-align:left;border-radius:14px;padding:10px 16px;min-height:52px;line-height:1.4'); b.type = 'button'; b.setAttribute('data-e', i); b.addEventListener('click', function () { kotae(q); }); }); S.botan([]); k.style.bottom = '18px'; }
      else { C.sumi(); S.botan([{ t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'fudaToji' }]); }
    }
    function kotae(q) {
      sute(); k = kami(S); k.id = 'fudaKami'; dan = 'kotae'; if (q['絵']) e.v = q['絵']; S.pon(7);
      el('div', k, q.t, 'color:#c23a2a;font-size:15px'); var A = q['答'], a = Array.isArray(A[0]) ? A[Math.floor(Math.random() * A.length)] : A; gyou(k, a);
      if (F['しめ']) el('div', k, F['しめ'], 'border-top:1.5px solid #d8a740;padding-top:8px;color:#5d4c40;font-size:15px');
      C.sumi(); S.botan([{ t: 'ほかも見る', f: hajime, id: 'fudaMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'fudaToji' }]);
    }
    S.test = { dan: function () { return dan; }, erabu: function (i) { kotae(F['えらぶ'][i]); } };
    hajime();
  };
  HZ.asobiMono.mondai = function (C) {
    var Q = (C.D['問題'] || {})[C.m['問題'] || C.m.id] || { '問': [] }, e = { v: Q['絵'] || C.m['絵'] }, S = KIT.hiraku({ dai: Q['題'] || C.m['名'], tojita: C.tojita }), k = null, dan = '', q = null, mae = -1, SAITEN = Q['採点'] !== false;
    S.sage = 30;
    haikei(S, e);
    function sute() { if (k && k.parentNode) k.parentNode.removeChild(k); k = null; }
    function omote() {
      var P = Q['問'] || [], n = P.length, i = Math.floor(Math.random() * n);
      if (n > 1 && i === mae) i = (i + 1) % n;
      mae = i; q = P[i] || { q: '', a: [''], '正': 0 };
      sute(); k = kami(S); k.id = 'mondaiKami'; k.style.bottom = 'auto'; k.style.maxHeight = Math.max(120, S.h - k._top - 96) + 'px'; dan = 'omote'; e.v = Q['絵'] || C.m['絵'];
      el('div', k, q.q, 'font-size:21px;font-weight:700;line-height:1.6;white-space:pre-line;text-align:center;padding:10px 0');
      S.iu(Q['ひとこと'] || '');
      S.botan([{ t: Q['めくる'] || 'こたえを 見る', f: ura, omo: true, id: 'mondaiMekuru' }]);
    }
    function ura() {
      sute(); k = kami(S); k.id = 'mondaiKami'; k.style.bottom = 'auto'; k.style.maxHeight = Math.max(120, S.h - k._top - 96) + 'px'; dan = 'ura'; e.v = Q['うらの絵'] || '💡'; S.pon(4);
      el('div', k, q.q, 'font-size:15px;color:#5d4c40;white-space:pre-line');
      if (SAITEN) el('div', k, q.a[q['正']], 'font-size:22px;font-weight:700;color:#c23a2a;text-align:center');
      if (q['解']) el('div', k, q['解'], 'white-space:pre-line');
      if (Q['しめ']) el('div', k, Q['しめ'], 'border-top:1.5px solid #d8a740;padding-top:8px;color:#5d4c40;font-size:15px');
      S.iu(Q['うらのひとこと'] || ''); C.sumi();
      S.botan([{ t: Q['もう'] || 'もう1つ', f: omote, id: 'mondaiMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'mondaiToji' }]);
    }
    S.test = { dan: function () { return dan; }, mekuru: ura, mou: omote };
    omote();
  };
})();
