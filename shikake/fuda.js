(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  function hi() { var d = new Date(); return d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(); }
  function el(tag, par, txt, css) { var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (css) e.style.cssText = css; if (par) par.appendChild(e); return e; }
  function haikei(S, e, ato) {
    var wa = KIT.washi('#f6ecd6'), pat = null, t0 = 0;
    S.mawasu(function (g, w, h, dt, t) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); g.fillStyle = pat; g.fillRect(0, 0, w, h);
      KIT.kumo(g, w * 0.1, h * 0.2, w * 0.8, 'rgba(216,167,64,.22)'); KIT.kumo(g, w * 0.95, h * 0.86, w * 0.8, 'rgba(34,51,92,.10)');
      var cy = Math.max(150, h * 0.2), r = Math.min(62, h * 0.085); t0 += dt;
      KIT.maru(g, w / 2, cy, r + 8, '#d8a740'); KIT.maru(g, w / 2, cy, r + 4, '#fffaf0');
      g.save(); g.translate(w / 2, cy + Math.sin(t * 1.6) * 2); KIT.ji(g, e.v || '⭐', 0, 4, r * 1.25, '#2b2320'); g.restore(); if (ato) ato(g, dt);
    });
  }
  function kami(S) { var top = Math.max(150, S.h * 0.2) + Math.min(62, S.h * 0.085) + 22, k = S.naka(); k.style.cssText = 'top:' + top + 'px;bottom:92px;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:flex;flex-direction:column;gap:10px;font-size:17px;line-height:1.75;font-weight:600;word-break:keep-all;overflow-wrap:anywhere'; return k; }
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
      sute(); k = kami(S); k.id = 'fudaKami'; dan = 'kotae'; if (q['絵']) e.v = q['絵'];
      el('div', k, q.t, 'color:#c23a2a;font-size:15px'); var A = q['答'], a = Array.isArray(A[0]) ? A[Math.floor(Math.random() * A.length)] : A; gyou(k, a);
      if (F['しめ']) el('div', k, F['しめ'], 'border-top:1.5px solid #d8a740;padding-top:8px;color:#5d4c40;font-size:15px');
      C.sumi(); S.botan([{ t: 'ほかも見る', f: hajime, id: 'fudaMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'fudaToji' }]);
    }
    S.test = { dan: function () { return dan; }, erabu: function (i) { kotae(F['えらぶ'][i]); } };
    hajime();
  };
  HZ.asobiMono.mondai = function (C) {
    var Q = (C.D['問題'] || {})[C.m['問題'] || C.m.id] || { '問': [] }, e = { v: Q['絵'] || C.m['絵'] }, S = KIT.hiraku({ dai: Q['題'] || C.m['名'], tojita: C.tojita }), k = null, dan = '', de = [], no = 0, maru = 0, fb = KIT.fubuki(), SAITEN = Q['採点'] !== false;
    haikei(S, e, function (g, dt) { fb.kaku(g, dt); });
    function sute() { if (k && k.parentNode) k.parentNode.removeChild(k); k = null; }
    function hajime() {
      sute(); k = kami(S); k.id = 'mondaiKami'; dan = 'hajime'; e.v = Q['絵'] || C.m['絵']; gyou(k, Q['文']);
      var pool = Q['問'].slice(), n = Math.min(Q['数'] || 3, pool.length); de = []; while (de.length < n) de.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); no = 0; maru = 0;
      S.botan([{ t: Q['はじめ'] || 'やってみる', f: dasu, omo: true, id: 'mondaiHajime' }]);
    }
    function dasu() {
      sute(); k = kami(S); k.id = 'mondaiKami'; dan = 'toi'; e.v = Q['絵'] || C.m['絵']; var q = de[no];
      el('div', k, (SAITEN ? 'だい ' + (no + 1) + ' もん(ぜんぶで ' + de.length + ' もん)' : (Q['見出し'] || 'その') + ' ' + (no + 1) + '(ぜんぶで ' + de.length + ')'), 'color:#c23a2a;font-size:14px'); el('div', k, q.q, 'font-size:19px;font-weight:700;line-height:1.6;white-space:pre-line');
      if (Q['まえ']) el('div', k, Q['まえ'], 'font-size:15px;color:#5d4c40');
      var jun = q.a.map(function (t, i) { return i; }); if (!q['そのまま']) jun.sort(function () { return Math.random() - 0.5; });
      jun.forEach(function (i) { var b = el('button', k, q.a[i], 'width:100%;border-radius:14px;padding:10px 16px;min-height:54px;font-size:18px;line-height:1.4'); b.type = 'button'; b.setAttribute('data-a', i === q['正'] ? 'o' : 'x'); b.addEventListener('click', function () { kotae(q, i); }); });
      S.botan([]); k.style.bottom = '18px';
    }
    function omou(q, i) {
      sute(); k = kami(S); k.id = 'mondaiKami'; dan = 'omou'; e.v = '💭';
      el('div', k, Q['うけ'] || 'きみは、こう 思ったんだね。', 'font-size:15px;color:#c23a2a'); el('div', k, '「' + q.a[i] + '」', 'font-size:19px;font-weight:700;line-height:1.6');
      el('div', k, Q['うけ2'] || 'いい「なんで?」には、考え方が いくつも あります。', 'color:#5d4c40;font-size:15px');
      no++; var tsugi = { t: no < de.length ? (Q['つぎ'] || 'つぎへ') : 'おわり', f: no < de.length ? dasu : kekka, omo: true, id: 'mondaiTsugi' };
      S.botan([{ t: Q['メモ'] || 'メモを 見る', id: 'mondaiMemo', f: function () {
        sute(); k = kami(S); k.id = 'mondaiKami'; dan = 'memo'; e.v = Q['絵'] || C.m['絵'];
        el('div', k, Q['メモの題'] || 'しらべた メモ', 'font-size:15px;color:#c23a2a'); el('div', k, q.q, 'font-size:17px;font-weight:700'); if (q['解']) el('div', k, q['解'], 'white-space:pre-line');
        el('div', k, Q['メモのあと'] || 'ほかにも 理由が あるかも。きみは どう思う?', 'border-top:1.5px solid #d8a740;padding-top:8px;color:#5d4c40;font-size:15px'); S.botan([tsugi]);
      } }, tsugi]);
    }
    function kotae(q, i) {
      if (!SAITEN) return omou(q, i);
      sute(); k = kami(S); k.id = 'mondaiKami'; dan = 'kotae'; var ok = i === q['正']; if (ok) { maru++; e.v = '⭕'; } else e.v = '🤔';
      el('div', k, ok ? 'せいかい!' : 'おしい!', 'font-size:24px;font-weight:700;color:' + (ok ? '#c23a2a' : '#22335c'));
      el('div', k, 'こたえ: ' + q.a[q['正']], 'font-size:18px;font-weight:700'); if (q['解']) el('div', k, q['解'], 'white-space:pre-line');
      no++; S.botan([{ t: no < de.length ? 'つぎの もんだい' : 'けっかを見る', f: no < de.length ? dasu : kekka, omo: true, id: 'mondaiTsugi' }]);
    }
    function kekka() {
      sute(); k = kami(S); k.id = 'mondaiKami'; dan = 'kekka';
      if (!SAITEN) { e.v = Q['絵'] || C.m['絵']; gyou(k, Q['おわり'] || ['きょうの「なんで?」は ここまで。']); if (Q['しめ']) el('div', k, Q['しめ'], 'border-top:1.5px solid #d8a740;padding-top:8px;color:#5d4c40;font-size:15px'); C.sumi(); S.botan([{ t: Q['もう'] || 'もう一度', f: hajime, id: 'mondaiMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'mondaiToji' }]); return; }
      e.v = maru === de.length ? '💮' : (Q['絵'] || C.m['絵']);
      el('div', k, de.length + ' もん中 ' + maru + ' もん せいかい', 'font-size:22px;font-weight:700;color:#22335c');
      var K = Q['けっか'] || {}; el('div', k, maru === de.length ? (K['全部'] || 'ぜんぶ せいかい。すばらしい!') : maru ? (K['少し'] || 'よく考えました。もう一度やると、ちがう問題が出ます。') : (K['なし'] || 'まちがえた所が、いちばん 力になります。'));
      if (Q['しめ']) el('div', k, Q['しめ'], 'border-top:1.5px solid #d8a740;padding-top:8px;color:#5d4c40;font-size:15px');
      if (maru === de.length) fb.dasu(S.w / 2, S.h * 0.3, 40);
      C.sumi(); S.botan([{ t: 'もう一度', f: hajime, id: 'mondaiMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'mondaiToji' }]);
    }
    S.test = { dan: function () { return dan; }, hajime: dasu, seikai: function () { var q = de[no]; kotae(q, q['正']); }, machigai: function () { var q = de[no]; kotae(q, (q['正'] + 1) % q.a.length); }, tsugi: function () { if (no < de.length) dasu(); else kekka(); } };
    hajime();
  };
})();
