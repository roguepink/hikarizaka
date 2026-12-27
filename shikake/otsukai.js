(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  function el(tag, par, txt, css) { var e = document.createElement(tag); if (txt != null) e.textContent = txt; if (css) e.style.cssText = css; if (par) par.appendChild(e); return e; }
  HZ.asobiMono.otsukai = function (C) {
    var O = C.host.otsukai, Q = C.D['おつかい'] || {}, S = KIT.hiraku({ dai: 'おつかい', tojita: C.tojita }), wa = KIT.washi('#f6ecd6'), pat = null, k = null, dan = '', fb = KIT.fubuki(), coin = 0;
    function basho(id) { var r = ''; (C.D['場所'] || []).forEach(function (m) { if (m.id === id) r = m['名']; }); return r; }
    S.mawasu(function (g, w, h, dt, t) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); g.fillStyle = pat; g.fillRect(0, 0, w, h);
      KIT.kumo(g, w * 0.1, h * 0.16, w * 0.8, 'rgba(216,167,64,.22)'); KIT.kumo(g, w * 0.95, h * 0.9, w * 0.8, 'rgba(34,51,92,.10)');
      if (dan === 'owari') {
        coin += dt; for (var i = 0; i < 3; i++) { var p = KIT.ease((coin - i * 0.25) / 0.5), x = w / 2 + (i - 1) * 62, y = h * 0.2 - (1 - p) * 60; g.globalAlpha = p; KIT.maru(g, x, y + 3, 25, 'rgba(60,30,10,.25)'); KIT.maru(g, x, y, 25, '#b0703a'); KIT.maru(g, x, y, 21, '#c98a4a'); KIT.ji(g, '10', x, y + 1, 19, '#7a4a20'); g.globalAlpha = 1; }
      }
      fb.kaku(g, dt);
    });
    function sute() { if (k && k.parentNode) k.parentNode.removeChild(k); k = null; }
    function kami(top) { sute(); k = S.naka(); k.id = 'otsukaiKami'; k.style.cssText = 'top:' + top + 'px;bottom:96px;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;display:flex;flex-direction:column;gap:9px;font-size:17px;line-height:1.75;font-weight:600;word-break:keep-all;overflow-wrap:anywhere'; return k; }
    function memo(o) { var b = el('div', k, null, 'background:#fffdf2;border:1.5px dashed #b9a06a;border-radius:8px;padding:10px 14px;transform:rotate(-1deg);font-size:18px;line-height:2'); el('div', b, 'おつかいメモ', 'font-size:14px;color:#c23a2a'); o.shina.forEach(function (s) { var r = el('div', b, (s.sumi ? '☑ ' : '□ ') + s.e + ' ' + s.n + '(' + basho(s.b) + ')'); if (s.sumi) r.style.color = '#8a7a66'; }); }
    function miru() {
      var o = O.ima();
      if (!o) {
        dan = 'mae'; kami(84); el('div', k, 'テーブルの 上に、メモ用紙と えんぴつが あります。'); el('div', k, '「商店街で、3つ 買ってきてくれる?」'); el('div', k, '帰ってきたら、おだちんは ' + (Q['おだちん'] || 30) + '円。', 'color:#c23a2a');
        el('div', k, 'お店に 近づくと、下に「買う」ボタンが 出ます。メニューの 行き先や スタンプ帳から、お店へ 飛ぶこともできます。', 'font-size:15px;color:#5d4c40');
        S.botan([{ t: 'おつかいに 行く', f: function () { O.hajimeru(); miru(); }, omo: true, id: 'otHajime' }]);
      } else if (o.shina.filter(function (s) { return !s.sumi; }).length) {
        dan = 'tochuu'; kami(84); memo(o); el('div', k, 'まだ 買っていない物が あります。商店街へ どうぞ。', 'font-size:15px;color:#5d4c40');
        S.botan([{ t: 'つづける', f: function () { S.tojiru(); }, omo: true, id: 'otTsuzuki' }, { t: 'おつかいを やめる', f: function () { O.yameru(); miru(); }, id: 'otYame' }]);
      } else {
        dan = 'kaeri'; kami(84); memo(o); el('div', k, 'ぜんぶ そろいました。');
        S.botan([{ t: '「ただいま」', f: owari, omo: true, id: 'otTadaima' }]);
      }
    }
    function owari() {
      O.owari(); dan = 'owari'; coin = 0; kami(Math.max(150, S.h * 0.2) + 56);
      el('div', k, '「おかえり。たすかったよ。ありがとう。」'); el('div', k, 'はい、おだちんの ' + (Q['おだちん'] || 30) + '円。', 'font-size:20px;color:#c23a2a');
      el('div', k, '10円玉が 3まい。だがしやさんへ 行ってみる?', 'font-size:15px;color:#5d4c40');
      fb.dasu(S.w / 2, S.h * 0.2, 40); C.sumi();
      S.botan([{ t: 'もう一度 たのまれる', f: function () { dan = ''; miru(); }, id: 'otMou' }, { t: 'とじる', f: function () { S.tojiru(); }, omo: true, id: 'otToji' }]);
    }
    S.test = { dan: function () { return dan; }, zenbu: function () { var o = O.ima(); if (o) { o.shina.forEach(function (s) { s.sumi = true; }); C.oboe('otsukai', o); } miru(); } };
    miru();
  };
})();
