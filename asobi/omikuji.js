(function () {
  'use strict';
  var HZ = window.HZ, KIT = HZ.asobiKit; HZ.asobiMono = HZ.asobiMono || {};
  var KJ = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  function kan(n) { return n < 10 ? KJ[n] : (n < 20 ? '' : KJ[Math.floor(n / 10)]) + '十' + (n % 10 ? KJ[n % 10] : ''); }
  HZ.asobiMono.omikuji = function (C) {
    var A = C.host, L = C.D['おみくじ'], tsugi = null, S = KIT.hiraku({ dai: 'おみくじ', tojita: function () { C.tojita(tsugi); } });
    var mode = '', furi = 0, ang = 0, va = 0, off = 0, bou = 0, no = null, honban = false, kami = null, oshi = null, wa = KIT.washi('#f3e6ca'), pat = null, fb = KIT.fubuki(), saigo = -1, musubiT = 0, oto = [];
    function sute() { if (kami) { kami.parentNode.removeChild(kami); kami = null; } }
    function hajime() {
      sute(); mode = 'furu'; furi = 0; bou = 0; no = null; var K = KIT.oboe('mikuji'), kyou = KIT.kyou(); honban = !(K && K.d === kyou);
      S.daiKaeru(honban ? '今日の本番' : 'もう一度'); S.iu(honban ? '今日の1回目です。筒を ふってください' : '筒を ふってください');
      var b = [{ t: '筒をふる', f: function () { furuT(130); }, omo: true, id: 'furu' }]; if (!honban) b.push({ t: '今日の本番を見る', f: function () { miseru(K.no, '今日の本番', true); } }); var M = KIT.oboe('mochi') || []; if (M.length) b.push({ t: '持ち帰った紙(' + M.length + ')', f: function () { mochikaeri(M.length - 1); } }); S.botan(b);
    }
    function furuT(n) { if (mode !== 'furu') return; va += (ang > 0 ? -1 : 1) * 9; furi += n; }
    function deru() {
      mode = 'bou'; bou = 0; S.botan([]); var i; do { i = Math.floor(Math.random() * L.length); } while (i === saigo); saigo = i; no = L[i]['番'];
      if (honban) KIT.oboe('mikuji', { d: KIT.kyou(), no: no });
      S.iu('出てきました。第' + kan(no) + '番'); S.ato(1900, function () { miseru(no, honban ? '今日の本番' : 'もう一度'); if (L[i]['運'] === '大吉') fb.dasu(S.w / 2, S.h * 0.4, 50); });
    }
    function D(par, t, css) { var e = document.createElement('div'); if (t != null) e.textContent = t; if (css) e.style.cssText = css; par.appendChild(e); return e; }
    function miseru(n, midashi, mi) {
      var o = null; L.forEach(function (q) { if (q['番'] === n) o = q; }); if (!o) return; no = n; sute(); mode = 'kami'; S.iu(''); S.daiKaeru(midashi);
      var ura = o['運'] === '凶' ? '#22335c' : '#c23a2a'; kami = S.naka('kami'); kami.id = 'mikujiKami';
      kami.style.cssText = 'top:74px;bottom:' + 96 + 'px;left:12px;right:12px;padding:10px 10px 8px;border-color:' + ura + ';display:flex;flex-direction:column;touch-action:pan-x pan-y;font-family:' + KIT.MIN + ';';
      var ue = D(kami, null, 'flex:1;min-height:0;writing-mode:vertical-rl;-webkit-writing-mode:vertical-rl;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;align-items:stretch;');
      var h1 = D(ue, null, 'display:flex;align-items:center;justify-content:space-between;border:2px solid ' + ura + ';border-radius:8px;padding:12px 4px;color:' + ura + ';'); D(h1, 'ひかり神社 おみくじ', 'font-size:14px;font-weight:700;color:#5d4c40'); D(h1, o['運'], 'font-size:46px;font-weight:700;letter-spacing:.14em;line-height:1.15'); D(h1, '第' + kan(n) + '番', 'font-size:17px;font-weight:700');
      var ut = D(ue, null, 'padding:8px 2px;font-size:18px;font-weight:700;line-height:1.55;color:#2b2320;'); D(ut, o['うた'][0], ''); D(ut, o['うた'][1], 'padding-top:2.2em');
      var km = D(ue, null, 'border-right:1.5px solid ' + ura + ';padding:4px 5px 4px 0;font-size:' + (S.h < 720 ? 16 : 18) + 'px;line-height:' + (S.w < 380 ? 1.44 : 1.5) + ';'); o['項目'].forEach(function (k) { var r = D(km, null, 'white-space:nowrap'); var a = document.createElement('b'); a.textContent = k[0]; a.style.cssText = 'color:' + ura + ';display:inline-block;height:6.5em;'; r.appendChild(a); r.appendChild(document.createTextNode(k[1])); });
      D(kami, o['ひとこと'], 'border-top:1.5px solid ' + ura + ';margin-top:8px;padding-top:8px;font:700 16px/1.6 ' + KIT.GO + ';color:#2b2320');
      for (var px = 18; px >= 11; px--) { km.style.fontSize = px + 'px'; ut.style.fontSize = Math.min(18, px + 1) + 'px'; if (px < 14) h1.children[1].style.fontSize = '30px'; if (ue.scrollWidth <= ue.clientWidth && ue.scrollHeight <= ue.clientHeight) break; }
      if (mi) S.botan([{ t: 'もどる', f: hajime }]);
      else S.botan([{ t: '結ぶ', f: musubu, omo: true, id: 'musubu' }, { t: '持ち帰る', f: function () { var M = KIT.oboe('mochi') || []; M.push({ d: KIT.kyou(), no: no }); KIT.oboe('mochi', M.slice(-30)); ato('大事に 持ち帰ります。いつでも ここで読み返せます'); }, id: 'mochikaeru' }]);
    }
    function mochikaeri(i) { var M = KIT.oboe('mochi') || []; if (!M.length) return hajime(); i = (i + M.length) % M.length; miseru(M[i].no, String(M[i].d), true); S.botan([{ t: '← まえ', f: function () { mochikaeri(i - 1); } }, { t: 'つぎ →', f: function () { mochikaeri(i + 1); } }, { t: 'もどる', f: hajime }]); }
    function musubu() { sute(); mode = 'musubu'; musubiT = 0; S.botan([]); S.iu('きゅっと 結びます'); S.ato(1700, function () { A.musubi.fueru(no); ato('結び所に 結びました。赤いすじの紙が あなたの分です(' + A.musubi.yomu().length + '本)'); }); }
    function ato(t) { sute(); mode = mode === 'musubu' ? 'musubi' : 'owari'; S.iu(t); S.botan([{ t: 'もう一度 引く', f: hajime, omo: true, id: 'mouichido' }, { t: 'どんど焼きへ', f: function () { tsugi = 'dondo'; S.tojiru(); } }]); }
    S.on('down', function (p) { oshi = p; }); S.on('move', function (p) { if (!oshi || mode !== 'furu') return; var dx = p.x - oshi.x, dy = p.y - oshi.y; va += (dx + dy * 0.6) * 0.05; furi += Math.min(34, Math.abs(dx) + Math.abs(dy)); oshi = p; }); S.on('up', function (p) { if (oshi && p.kara && Math.abs(p.x - p.kara.x) + Math.abs(p.y - p.kara.y) < 10) furuT(130); oshi = null; });
    S.on('key', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !(e.target && e.target.tagName === 'BUTTON')) furuT(130); });
    S.mawasu(function (g, w, h, dt, t) {
      if (!pat) pat = g.createPattern(wa, 'repeat'); g.fillStyle = pat; g.fillRect(0, 0, w, h); KIT.kumo(g, w * 0.05, h * 0.26, w * 0.9, 'rgba(216,167,64,.25)'); KIT.kumo(g, w, h * 0.74, w * 0.9, 'rgba(34,51,92,.12)'); KIT.ume(g, w * 0.88, h * 0.24, 24, '#e2596a', 0.2); KIT.ume(g, w * 0.1, h * 0.7, 18, '#e9a0a8', 0.5); KIT.matsu(g, w * 0.93, h * 0.8, 44);
      if (mode === 'kami') { fb.kaku(g, dt); return; }
      if (mode === 'musubu' || mode === 'musubi' || mode === 'owari') {
        var cy = h * 0.45; if (mode === 'owari') { g.save(); g.translate(w / 2, cy); g.rotate(-0.08); g.fillStyle = '#c23a2a'; KIT.kaku(g, -70, -88, 140, 190, 14); g.fill(); g.strokeStyle = '#f2d58a'; g.lineWidth = 3; g.stroke(); KIT.ji(g, 'お', 0, -36, 38, '#f2d58a', { f: KIT.MIN }); KIT.ji(g, '守', 0, 14, 38, '#f2d58a', { f: KIT.MIN }); g.strokeStyle = '#fff8ea'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -88); g.quadraticCurveTo(-34, -130, 0, -132); g.quadraticCurveTo(34, -130, 0, -88); g.stroke(); g.restore(); return; }
        musubiT += dt; for (var r = 0; r < 3; r++) { g.strokeStyle = '#8a6a44'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, cy - 90 + r * 90); g.quadraticCurveTo(w / 2, cy - 78 + r * 90, w, cy - 90 + r * 90); g.stroke(); for (var k = 0; k < 9; k++) { if (r === 1 && k === 4) continue; musubime(g, w * (0.06 + k * 0.11), cy - 84 + r * 90, 0.75, k * 0.4 + r, 1); } }
        musubime(g, w / 2, cy + 6 - (1 - KIT.ease(musubiT / 0.9)) * -120, 1.5, Math.sin(t * 2) * 0.3, KIT.ease((musubiT - 0.5) / 0.9), true); return;
      }
      va += (-ang * 90 - va * 5) * dt; ang = KIT.cl(ang + va * dt, -0.5, 0.5); if (mode === 'furu' && furi > 620) deru();
      var s = Math.min(w / 390, h / 760) * 1.15, cx = w / 2 + ang * 40, y = h * 0.45; if (mode === 'bou') { bou += dt; off += ((bou > 0.15 ? 1 : 0) - off) * Math.min(1, dt * 6); } else off *= 1 - Math.min(1, dt * 6);
      if (mode === 'furu' && Math.abs(va) > 2.4 && Math.random() < dt * 8) oto.push({ x: cx + KIT.rnd(-100, 100), y: y - 130 * s + KIT.rnd(-30, 60), t: 0 });
      g.save(); g.translate(cx, y); g.rotate(ang * 0.7 + off * 2.45); g.scale(s, s);
      if (mode === 'bou') { var ql = KIT.ease((bou - 0.55) / 0.5) * 120; g.fillStyle = '#e8cf9c'; g.fillRect(-9, -112 - ql, 18, 140); g.fillStyle = '#c23a2a'; g.fillRect(-9, -112 - ql, 18, 12); g.save(); g.translate(0, -52 - ql); var M = kan(no).split(''); M.forEach(function (c, i) { g.save(); g.translate(0, (i - (M.length - 1) / 2) * 19 - 16); if (off > 0.5) g.rotate(0); KIT.ji(g, c, 0, 0, 16, '#2b2320', { f: KIT.MIN }); g.restore(); }); g.restore(); }
      var gr = g.createLinearGradient(-70, 0, 70, 0); gr.addColorStop(0, '#6e2015'); gr.addColorStop(0.26, '#a83022'); gr.addColorStop(0.27, '#d2483a'); gr.addColorStop(0.72, '#c23a2a'); gr.addColorStop(0.73, '#8e2318'); gr.addColorStop(1, '#5e180f'); g.fillStyle = gr; g.beginPath(); g.moveTo(-66, -112); g.lineTo(66, -112); g.lineTo(66, 128); g.lineTo(34, 146); g.lineTo(-34, 146); g.lineTo(-66, 128); g.fill();
      g.fillStyle = '#7a4c28'; g.beginPath(); g.moveTo(-66, -112); g.lineTo(-34, -130); g.lineTo(34, -130); g.lineTo(66, -112); g.lineTo(34, -96); g.lineTo(-34, -96); g.fill(); KIT.maru(g, 0, -113, 12, '#1e1008', 8); g.strokeStyle = '#d8a740'; g.lineWidth = 5; [-92, 108].forEach(function (yy) { g.beginPath(); g.moveTo(-66, yy - 8); g.lineTo(-34, yy + 9); g.lineTo(34, yy + 9); g.lineTo(66, yy - 8); g.stroke(); });
      g.fillStyle = '#fbf6ea'; KIT.kaku(g, -27, -68, 54, 156, 6); g.fill(); ['お', 'み', 'く', 'じ'].forEach(function (c, i) { KIT.ji(g, c, 0, -46 + i * 37, 31, '#2b2320', { f: KIT.MIN }); }); g.restore();
      for (var i = oto.length - 1; i >= 0; i--) { var o = oto[i]; o.t += dt; if (o.t > 0.6) { oto.splice(i, 1); continue; } g.globalAlpha = 1 - o.t / 0.6; KIT.ji(g, i % 2 ? 'じゃら' : 'しゃか', o.x, o.y - o.t * 30, 22, '#c23a2a', { f: KIT.MIN, fuchi: '#fff8ea' }); g.globalAlpha = 1; }
      if (mode === 'furu') { var p = KIT.cl(furi / 620, 0, 1), bw = w * 0.5; g.fillStyle = 'rgba(43,35,32,.14)'; KIT.kaku(g, w / 2 - bw / 2, h * 0.71, bw, 12, 6); g.fill(); if (p > 0.03) { g.fillStyle = '#d8a740'; KIT.kaku(g, w / 2 - bw / 2, h * 0.71, bw * p, 12, 6); g.fill(); } }
      fb.kaku(g, dt);
    });
    function musubime(g, x, y, s, a, p, aka) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(a) * 0.08); g.fillStyle = '#fffdf6'; g.strokeStyle = '#cbb99a'; g.lineWidth = 1.4; [[-1, 0.4], [1, 0.36]].forEach(function (q) { g.save(); g.rotate(q[0] * q[1] * p); g.beginPath(); g.rect(-7, 0, 14, 46 + (1 - p) * 30); g.fill(); g.stroke(); g.restore(); }); KIT.kaku(g, -12, -11, 24, 20, 6); g.fill(); g.stroke(); if (aka) { g.fillStyle = '#c23a2a'; g.fillRect(-3, -11, 6, 20); } g.restore(); }
    S.test = { mode: function () { return mode; }, furu: function () { furuT(300); }, no: function () { return no; }, honban: function () { return honban; }, miseru: miseru };
    hajime();
  };
})();
