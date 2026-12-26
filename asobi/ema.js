(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var MAX = 40, E_NA = ['ひつじ', 'だるま', '富士', '梅'];
  HZ.asobiMono.ema = function (C) {
    var A = C.host, tsugi = null, S = KIT.hiraku({ dai: '絵馬', tojita: function () { C.tojita(tsugi); } });
    var moto = { t: '', e: 0 }, mode = '', ban = 0, panel = null, ta = null, kazu = null, anim = 0, wa = KIT.washi('#f0e2c4'), fb = KIT.fubuki(), kesu = 0, pat = null;
    function seiri(s) { return String(s || '').replace(/[\r\n\t]+/g, ' ').replace(/[\u0000-\u001f\u007f]/g, ''); }
    function narabe() { return A.ema.yomu(); }
    function sutePanel() { if (panel) { panel.parentNode.removeChild(panel); panel = null; ta = null; } }
    function kaku() {
      mode = 'kaku'; sutePanel(); S.iu(''); kesu = 0;
      panel = S.naka(); oku();
      ta = document.createElement('textarea'); ta.id = 'emaji'; ta.rows = 2; ta.value = moto.t; ta.placeholder = '願いを ひとつ、どうぞ'; ta.setAttribute('aria-label', '願い(40字まで)');
      var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:7px;margin:10px 0 6px'; var bs = [];
      E_NA.forEach(function (n, i) { var b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.style.cssText = 'flex:1;min-height:46px;padding:0 4px;font-size:15px;box-shadow:none;touch-action:manipulation'; b.addEventListener('click', function () { moto.e = i; iro(); }); bs.push(b); row.appendChild(b); });
      function iro() { bs.forEach(function (b, i) { b.className = i === moto.e ? 'omo' : ''; b.style.boxShadow = 'none'; }); } iro();
      kazu = document.createElement('div'); kazu.style.cssText = 'text-align:right;font-weight:700;font-size:14px'; var s = document.createElement('small'); s.textContent = 'この端末の中だけに残ります。名前や電話番号は 書かなくて大丈夫。'; s.style.display = 'block';
      panel.appendChild(ta); panel.appendChild(kazu); panel.appendChild(row); panel.appendChild(s);
      ta.addEventListener('input', kazoe); kazoe();
    }
    function kazoe() {
      moto.t = seiri(ta.value); var n = KIT.moji(moto.t).length, ok = n > 0 && moto.t.trim().length > 0 && n <= MAX; kazu.textContent = n + ' / ' + MAX + ' 字' + (n > MAX ? '(' + (n - MAX) + '字 多いです)' : ''); kazu.style.color = n > MAX ? '#c23a2a' : '#5d4c40';
      var L = narabe(); S.botan([{ t: '絵馬を掛ける', f: kakeru, omo: true, id: 'kakeru' }].concat(L.length ? [{ t: '掛けた絵馬(' + L.length + ')', f: miru, id: 'miru' }] : [])); document.getElementById('kakeru').disabled = !ok;
    }
    function kakeru() {
      var t = seiri(ta.value).trim(), m = KIT.moji(t); if (!m.length || m.length > MAX) return; ta.blur();
      var L = narabe(); L.push({ t: t, e: moto.e, d: KIT.kyou() }); A.ema.kaku(L); sutePanel(); mode = 'kakeru'; anim = 0; S.botan([]); S.iu('');
      var ok = narabe().some(function (e) { return e.t === t; });
      S.ato(1700, function () { mode = 'kaketa'; ban = narabe().length - 1; fb.dasu(S.w / 2, S.h * 0.36, 30); S.iu(ok ? '絵馬掛けに 掛かりました。とじると 目の前で見られます' : 'この端末では 覚えられない設定のようです'); S.botan([{ t: '見にいく', f: function () { S.tojiru(); }, omo: true }, { t: 'もう1まい書く', f: function () { moto = { t: '', e: (moto.e + 1) % 4 }; kaku(); } }]); });
    }
    function miru() {
      sutePanel(); mode = 'miru'; var L = narabe(); ban = KIT.cl(ban, 0, L.length - 1); kesu = 0; if (!L.length) { moto = { t: '', e: 0 }; return kaku(); }
      S.iu((ban + 1) + ' まいめ / ' + L.length + ' まい(' + String(L[ban].d || '') + ')');
      S.botan([{ t: '← まえ', f: function () { ban = (ban + L.length - 1) % L.length; miru(); } }, { t: 'つぎ →', f: function () { ban = (ban + 1) % L.length; miru(); } }, { t: 'この絵馬を外す', id: 'hazusu', f: function (b) { if (!kesu) { kesu = 1; b.textContent = 'ほんとうに外す'; b.className = 'omo'; return; } var Q = narabe(); Q.splice(ban, 1); A.ema.kaku(Q); miru(); } }, { t: '新しく書く', f: function () { moto = { t: '', e: 0 }; kaku(); } }]);
    }
    function oku() { if (!panel) return; var se = S.h < 520; panel.style.top = se ? '60px' : Math.round(emaBox().y + emaBox().h + 10) + 'px'; panel.style.bottom = se ? '78px' : ''; panel.style.overflowY = se ? 'auto' : ''; panel.style.touchAction = 'pan-y'; }
    function emaBox() { var w = Math.min(S.w * 0.74, (S.h * (mode === 'kaku' ? 0.29 : 0.42)) / 0.75), h = w * 0.75; return { x: (S.w - w) / 2, y: mode === 'kaku' ? 84 : S.h * 0.25, w: w, h: h }; }
    S.on('size', function () { oku(); });
    S.mawasu(function (g, w, h, dt, t) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); g.fillStyle = pat; g.fillRect(0, 0, w, h); KIT.kumo(g, w * 0.1, h * 0.2, w * 0.8, 'rgba(216,167,64,.22)'); KIT.kumo(g, w * 0.95, h * 0.62, w * 0.8, 'rgba(194,58,42,.12)'); KIT.ume(g, w * 0.9, h * 0.17, 20, '#e2596a', 0.3); KIT.ume(g, w * 0.07, h * 0.55, 15, '#fff8ea', 0.1); KIT.matsu(g, w * 0.05, h * 0.16, 34);
      var b = emaBox(), e = moto, dy = 0, r = Math.sin(t * 1.1) * 0.012;
      if (mode === 'miru' || mode === 'kaketa') { var L = narabe(); e = L[ban] || moto; }
      if (mode !== 'kaku') { g.fillStyle = '#7a5534'; g.fillRect(0, b.y - 34, w, 15); g.fillStyle = '#5a3a20'; g.fillRect(0, b.y - 21, w, 4); }
      if (mode === 'kakeru') { anim += dt; var q = KIT.ease(anim / 1.1); dy = (1 - q) * h * 0.3; r = Math.sin(anim * 9) * 0.12 * Math.max(0, 1 - Math.abs(anim - 1.3)); }
      g.save(); g.translate(b.x + b.w / 2, b.y - 18 + dy); g.rotate(r); g.strokeStyle = '#c23a2a'; g.lineWidth = 4; g.beginPath(); g.moveTo(-3, 0); g.lineTo(-7, 18 + b.h * 0.1); g.moveTo(3, 0); g.lineTo(7, 18 + b.h * 0.1); g.stroke(); g.shadowColor = 'rgba(60,30,10,.35)'; g.shadowBlur = 14; g.shadowOffsetY = 6; A.emaE(g, e, -b.w / 2, 18, b.w, b.h); g.restore();
      fb.kaku(g, dt);
    });
    S.test = { kaku: function (t, e) { moto.e = e || 0; ta.value = t; ta.dispatchEvent(new Event('input')); }, mode: function () { return mode; } };
    if (narabe().length) { ban = narabe().length - 1; miru(); } else kaku();
  };
})();
