(function () {
  'use strict';
  var HZ = window.HZ = window.HZ || {};
  var KIT = HZ.asobiKit = {};
  var IRO = KIT.IRO = { shu: '#c23a2a', shuK: '#8e2318', kon: '#22335c', konK: '#141f3d', kin: '#d8a740', kinA: '#f2d58a', kinari: '#f7efdd', kami: '#fbf6ea', sumi: '#2b2320', cha: '#7a5534', matsu: '#3f6b4a', momo: '#e9a0a8' };
  var GO = KIT.GO = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",sans-serif', MIN = KIT.MIN = '"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif';
  KIT.oboe = function (k, v) {
    try { if (v === undefined) return JSON.parse(localStorage.getItem('hz_shougatsu_' + k) || 'null'); localStorage.setItem('hz_shougatsu_' + k, JSON.stringify(v)); return true; }
    catch (e) { return v === undefined ? null : false; }
  };
  KIT.kyou = function () { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  KIT.moji = function (s) {
    var out = [], i = 0; s = String(s == null ? '' : s);
    while (i < s.length) {
      var c = s.charCodeAt(i), n = (c >= 0xd800 && c < 0xdc00 && i + 1 < s.length) ? 2 : 1, t = s.substr(i, n); i += n;
      var a = t.charCodeAt(0), b = t.charCodeAt(1), tsugi = (a >= 0x300 && a <= 0x36f) || a === 0x3099 || a === 0x309a || (a >= 0xfe00 && a <= 0xfe0f) || a === 0x200d || (a === 0xd83c && b >= 0xdffb && b <= 0xdfff);
      if (out.length && (tsugi || /‍$/.test(out[out.length - 1]))) out[out.length - 1] += t; else out.push(t);
    }
    return out;
  };
  KIT.rnd = function (a, b) { return a + Math.random() * (b - a); };
  KIT.erabu = function (L) { return L[Math.floor(Math.random() * L.length)]; };
  KIT.cl = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  KIT.ease = function (t) { t = KIT.cl(t, 0, 1); return t * t * (3 - 2 * t); };
  var CSS = [
    '#hzAsobi{position:fixed;left:0;top:0;right:0;bottom:0;z-index:60;background:#8e2318;overflow:hidden;color:#2b2320;font-family:' + GO + ';touch-action:none;user-select:none;-webkit-user-select:none}',
    '#hzAsobi *{box-sizing:border-box}',
    '#hzAsobi .haikei{position:absolute;left:0;top:0;width:100%;height:100%}',
    '#hzAsobi .butai{position:absolute;top:0;bottom:0;left:50%;background:#f7efdd;overflow:hidden;box-shadow:0 0 0 3px #d8a740,0 0 40px rgba(0,0,0,.45)}',
    '#hzAsobi .butai>canvas{position:absolute;left:0;top:0;display:block;touch-action:none}',
    '#hzAsobi .ue{position:absolute;left:0;right:0;top:0;padding:max(10px,env(safe-area-inset-top)) 12px 0 14px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;gap:8px}',
    '#hzAsobi .dai{background:#c23a2a;color:#fff8ea;border:2px solid #f2d58a;border-radius:10px;padding:7px 14px 8px;font:700 19px ' + MIN + ';letter-spacing:.08em;box-shadow:0 2px 8px rgba(60,20,10,.3)}',
    '#hzAsobi .tojiru{pointer-events:auto;min-width:92px;height:46px;border-radius:999px;border:2px solid #f2d58a;background:#22335c;color:#fff8ea;font:700 16px ' + GO + ';padding:0 16px;box-shadow:0 2px 8px rgba(20,20,40,.35)}',
    '#hzAsobi .kotoba{position:absolute;left:12px;right:12px;top:calc(max(10px,env(safe-area-inset-top)) + 58px);text-align:center;pointer-events:none}',
    '#hzAsobi .kotoba span{display:inline-block;max-width:100%;background:rgba(251,246,234,.94);border:1.5px solid #d8a740;border-radius:12px;padding:9px 14px;font:700 17px/1.5 ' + GO + ';color:#2b2320;box-shadow:0 2px 8px rgba(60,20,10,.18)}',
    '#hzAsobi .kotoba span:empty{display:none}',
    '#hzAsobi .shita{position:absolute;left:0;right:0;bottom:0;padding:10px 14px max(18px,env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;gap:10px;justify-content:center;pointer-events:none}',
    '#hzAsobi .shita button,#hzAsobi .naka button{pointer-events:auto;min-height:54px;border-radius:999px;border:2px solid #d8a740;background:#fbf6ea;color:#2b2320;font:700 17px ' + GO + ';padding:0 20px;box-shadow:0 3px 0 rgba(120,80,20,.35)}',
    '#hzAsobi .shita button.omo,#hzAsobi .naka button.omo{background:#c23a2a;color:#fff8ea;border-color:#f2d58a;box-shadow:0 3px 0 #7a1c12}',
    '#hzAsobi button:active{transform:translateY(2px)}',
    '#hzAsobi button:disabled{opacity:.45}',
    '#hzAsobi button:focus-visible{outline:3px solid #22335c;outline-offset:2px}',
    '#hzAsobi .naka{position:absolute;left:14px;right:14px;background:#fbf6ea;border:2px solid #d8a740;border-radius:16px;padding:14px;box-shadow:0 6px 24px rgba(60,20,10,.3);font-size:16px;line-height:1.6}',
    '#hzAsobi textarea,#hzAsobi input[type=text]{width:100%;font:16px/1.5 ' + GO + ';color:#2b2320;background:#fff;border:2px solid #cdb98c;border-radius:10px;padding:10px 12px;user-select:text;-webkit-user-select:text;touch-action:manipulation;resize:none}',
    '#hzAsobi textarea:focus{outline:0;border-color:#c23a2a}',
    '#hzAsobi small{font-size:13.5px;color:#5d4c40}'
  ].join('\n');
  function css() { if (document.getElementById('hzAsobiCss')) return; var s = document.createElement('style'); s.id = 'hzAsobiCss'; s.textContent = CSS; document.head.appendChild(s); }
  KIT.washi = function (iro, n) {
    var c = document.createElement('canvas'); c.width = c.height = 256; var g = c.getContext('2d'); g.fillStyle = iro || IRO.kinari; g.fillRect(0, 0, 256, 256);
    var i; for (i = 0; i < (n || 260); i++) { g.strokeStyle = i % 3 ? 'rgba(255,255,255,.28)' : 'rgba(140,100,50,.10)'; g.lineWidth = 0.6 + Math.random() * 0.8; var x = Math.random() * 256, y = Math.random() * 256, a = Math.random() * 6.3, L = 8 + Math.random() * 26; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + 4, y + Math.sin(a) * L * 0.5, x + Math.cos(a + 0.4) * L, y + Math.sin(a + 0.4) * L); g.stroke(); }
    return c;
  };
  function haikei(cv) {
    var w = cv.width = Math.max(2, window.innerWidth), h = cv.height = Math.max(2, window.innerHeight), g = cv.getContext('2d'); g.fillStyle = IRO.shuK; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(242,213,138,.22)'; g.lineWidth = 2; var r = 34;
    for (var y = 0, j = 0; y < h + r * 2; y += r / 2, j++) for (var x = (j % 2) * r; x < w + r * 2; x += r * 2) { g.fillStyle = IRO.shuK; g.beginPath(); g.arc(x, y + r, r, Math.PI, 0); g.fill(); for (var k = 0; k < 3; k++) { g.beginPath(); g.arc(x, y + r, r * (1 - k * 0.3), Math.PI, 0); g.stroke(); } }
  }
  var ima = null;
  KIT.aiteiru = function () { return ima; };
  KIT.hiraku = function (o) {
    if (ima) ima.tojiru();
    css();
    var S = { w: 0, h: 0, t: 0 }, el = document.createElement('div'), raf = 0, last = 0, fn = null, H = {}, dead = false, timers = [], kieru = null;
    el.id = 'hzAsobi'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', o.dai || '');
    function mk(tag, cls, par) { var e = document.createElement(tag); if (cls) e.className = cls; (par || el).appendChild(e); return e; }
    var hk = mk('canvas', 'haikei'), bt = mk('div', 'butai'), cv = mk('canvas', '', bt), ue = mk('div', 'ue', bt), dai = mk('div', 'dai', ue), tj = mk('button', 'tojiru', ue), kt = mk('div', 'kotoba', bt), ks = mk('span', '', kt), st = mk('div', 'shita', bt);
    dai.textContent = o.dai || ''; tj.type = 'button'; tj.textContent = '✕ とじる'; tj.setAttribute('aria-label', 'とじる'); kt.setAttribute('role', 'status');
    S.el = el; S.butai = bt; S.cv = cv; S.g = cv.getContext('2d'); S.shita = st;
    function size() {
      var W = window.innerWidth, Hh = window.innerHeight, w = Math.min(W, Math.max(360, Math.round(Hh * 0.7)), 600); if (W < 480) w = W;
      var d = Math.min(2, window.devicePixelRatio || 1); S.w = w; S.h = Hh; S.d = d;
      bt.style.width = w + 'px'; bt.style.marginLeft = (-w / 2) + 'px'; cv.style.width = w + 'px'; cv.style.height = Hh + 'px'; cv.width = Math.round(w * d); cv.height = Math.round(Hh * d);
      if (W > w) haikei(hk); if (H.size) H.size(S.w, S.h);
    }
    function pt(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, id: e.pointerId, t: performance.now() }; }
    function pd(e) { S.osu = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (er) { } if (H.down) H.down(S.osu); e.preventDefault(); }
    function pm(e) { if (S.osu && e.pointerId !== S.osu.id) return; var p = pt(e); p.osu = !!S.osu; if (H.move) H.move(p); }
    function pu(e) { if (!S.osu || e.pointerId !== S.osu.id) return; var p = pt(e); p.kara = S.osu; S.osu = null; if (H.up) H.up(p); }
    cv.addEventListener('pointerdown', pd); cv.addEventListener('pointermove', pm); cv.addEventListener('pointerup', pu); cv.addEventListener('pointercancel', pu);
    function key(e) { e.stopPropagation(); if (e.key === 'Escape') S.tojiru(); else if (H.key) H.key(e); }
    window.addEventListener('keydown', key, true); window.addEventListener('resize', size);
    tj.addEventListener('click', function () { S.tojiru(); });
    S.on = function (k, f) { H[k] = f; return S; };
    S.hanasu = function () { H.down = H.move = H.up = null; };
    S.iu = function (t) { t = t || ''; if (ks.textContent !== t) ks.textContent = t; };
    S.daiKaeru = function (t) { dai.textContent = t; };
    S.kotobaKakusu = function (on) { kt.style.display = on ? 'none' : ''; };
    S.botan = function (L) { st.innerHTML = ''; (L || []).forEach(function (b) { var e = document.createElement('button'); e.type = 'button'; e.textContent = b.t; if (b.omo) e.className = 'omo'; if (b.id) e.id = b.id; e.addEventListener('click', function () { if (!dead) b.f(e); }); st.appendChild(e); }); };
    S.naka = function (cls) { return mk('div', 'naka' + (cls ? ' ' + cls : ''), bt); };
    S.ato = function (ms, f) { var id = setTimeout(function () { if (!dead) f(); }, ms); timers.push(id); return id; };
    S.mawasu = function (f) { fn = f; };
    S.sute = function (f) { kieru = f; };
    function loop(t) {
      if (dead) return; raf = requestAnimationFrame(loop);
      var dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t; S.t += dt;
      if (fn) { var g = S.g; g.setTransform(S.d, 0, 0, S.d, 0, 0); try { fn(g, S.w, S.h, dt, S.t); } catch (e) { console.error('asobi', e); fn = null; } }
    }
    S.tojiru = function () {
      if (dead) return; dead = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); window.removeEventListener('keydown', key, true); window.removeEventListener('resize', size);
      if (kieru) { try { kieru(); } catch (e) { console.error(e); } }
      var cs = el.querySelectorAll('canvas'); for (var i = 0; i < cs.length; i++) cs[i].width = cs[i].height = 1;
      if (el.parentNode) el.parentNode.removeChild(el); fn = null; H = {}; ima = null; if (o.tojita) o.tojita();
    };
    S._loop1 = function (dt) { S.t += dt; if (fn) { S.g.setTransform(S.d, 0, 0, S.d, 0, 0); fn(S.g, S.w, S.h, dt, S.t); } };
    document.body.appendChild(el); ima = S; size(); raf = requestAnimationFrame(loop);
    return S;
  };
  KIT.ji = function (g, s, x, y, px, col, o) { o = o || {}; g.font = (o.w || '700') + ' ' + px + 'px ' + (o.f || GO); g.textAlign = o.a || 'center'; g.textBaseline = o.b || 'middle'; if (o.haba) { var p = px; while (g.measureText(s).width > o.haba && p > 9) { p -= 1; g.font = (o.w || '700') + ' ' + p + 'px ' + (o.f || GO); } } if (o.fuchi) { g.lineJoin = 'round'; g.lineWidth = o.fw || Math.max(3, px * 0.2); g.strokeStyle = o.fuchi; g.strokeText(s, x, y); } g.fillStyle = col; g.fillText(s, x, y); };
  KIT.maru = function (g, x, y, r, col, ry, rot) { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, Math.max(0, r), Math.max(0, ry == null ? r : ry), rot || 0, 0, 6.2832); g.fill(); };
  KIT.kaku = function (g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  KIT.ume = function (g, x, y, r, col, rot) { g.save(); g.translate(x, y); g.rotate(rot || 0); for (var i = 0; i < 5; i++) { var a = i / 5 * 6.2832; KIT.maru(g, Math.sin(a) * r * 0.55, -Math.cos(a) * r * 0.55, r * 0.46, col || '#e2596a'); } KIT.maru(g, 0, 0, r * 0.2, '#f7d774'); g.strokeStyle = '#f7d774'; g.lineWidth = Math.max(1, r * 0.06); for (i = 0; i < 5; i++) { a = (i + 0.5) / 5 * 6.2832; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(a) * r * 0.45, -Math.cos(a) * r * 0.45); g.stroke(); } g.restore(); };
  KIT.kumo = function (g, x, y, w, col) { g.fillStyle = col; var h = w * 0.09; [[0, 0, 1], [0.12, h * 1.5, 0.66], [-0.16, -h * 1.5, 0.6]].forEach(function (q) { var ww = w * q[2]; KIT.kaku(g, x - ww / 2 + q[0] * w, y + q[1] - h * 0.95, ww, h * 1.9, h); g.fill(); }); };
  KIT.matsu = function (g, x, y, r, col) { g.save(); g.translate(x, y); g.strokeStyle = col || IRO.matsu; g.lineWidth = Math.max(1.4, r * 0.05); g.lineCap = 'round'; for (var i = 0; i < 17; i++) { var a = -Math.PI + i / 16 * Math.PI; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.9); g.stroke(); } KIT.maru(g, 0, 0, r * 0.12, '#7a5534'); g.restore(); };
  KIT.sumi = function (g, kind, x, y, r) { g.save(); g.translate(x, y); g.strokeStyle = 'rgba(28,24,26,.9)'; g.lineWidth = r * 0.34; g.lineCap = 'round'; g.beginPath(); if (kind === 0) g.ellipse(0, 0, r, r * 0.92, 0.2, 0.25, 6.35); else if (kind === 1) { g.moveTo(-r, -r * 0.9); g.lineTo(r, r); g.moveTo(r * 0.95, -r); g.lineTo(-r * 0.9, r * 0.9); } else { g.moveTo(-r * 1.1, r * 0.3); g.quadraticCurveTo(-r * 0.4, -r * 0.8, 0, 0); g.quadraticCurveTo(r * 0.5, r * 0.8, r * 1.1, -r * 0.3); } g.stroke(); g.restore(); };
  KIT.fubuki = function () {
    var P = []; return {
      dasu: function (x, y, n, iro) { iro = iro || ['#c23a2a', '#d8a740', '#f2d58a', '#e9a0a8', '#fff8ea']; for (var i = 0; i < n; i++) { var a = Math.random() * 6.3, v = 60 + Math.random() * 240; P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 160, r: 3 + Math.random() * 5, c: iro[i % iro.length], a: Math.random() * 6, w: Math.random() * 6 - 3, t: 0, L: 1.4 + Math.random() * 1.4 }); } },
      kaku: function (g, dt) { for (var i = P.length - 1; i >= 0; i--) { var p = P[i]; p.t += dt; if (p.t > p.L) { P.splice(i, 1); continue; } p.vy += 260 * dt; p.vx *= 1 - 1.2 * dt; p.vy *= 1 - 0.8 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt; g.save(); g.globalAlpha = Math.min(1, (p.L - p.t) * 2.5); g.translate(p.x, p.y); g.rotate(p.a); g.scale(1, Math.abs(Math.cos(p.a * 2)) * 0.8 + 0.2); g.fillStyle = p.c; g.fillRect(-p.r, -p.r * 0.7, p.r * 2, p.r * 1.4); g.restore(); } }
    };
  };
})();
