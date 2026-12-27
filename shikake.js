(function () {
  'use strict';
  var HZ = window.HZ; if (!HZ || !window.THREE) return;
  var KORON_E = "url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABwCAMAAACpQZdgAAABgFBMVEVgW2etmmDi19Hc6NehY2eXp6vhl5bZyaxhdo8NIU84Umu4+/c+iZ/dyXOr1rLLs2DcvMJ2dnaUsMNSkp6h3e5lrcAAfwB//3+qupj//6r/f///v/8A/wBmmWYA//9VqqrV3dXBysKqqlUAAAD0/Pyz9Pqr6fjP+vyO1/P+/v2Ey/F8x/GW4/VPmKkUKVT0tq0cMVz0+fZutseMxtNpp7cdM2Hp8+v76ohZpbXz+PPt9O7v9fDx9/IuRm8kOWd4xNM7VIPJ6O2l2+6KuclBWYmzxtaP0tzm7OWumFHW6NXOxsxwmKtHjKJKaYir1dxLiJn+85Bwsr2qqqogNV3m7edvh5bS1dG/v7/j6efDtJTT2tHU6ea2/7Z80vFviaPp13gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO7AmYAAAAYHRSTlP///gd/////////wX//wf//wL/////AgIHAwIEAQUBA0SpAwD9/////wP/////////0P////8z//+tT3CP/////////////y//Ev//////////A/9S//8FGf8OEwP///9ckyRxAAAKWUlEQVR42q2aCVvbuhKGlaSUpaX7cs7d73Uk20ls4gVwQhaykAAhQKFQaGn7///FGa2WHCeQC+pTAon9evg0M5JmQNZyw3WNl0WXoiXJlnXT3Ns5sqwdeFnMRkuS3VYZRtBosJemdfdE6LduKSgbo7nAbrSc0Y1yZuy47lOgXWsnSy43rD+fBr1Hade31/C1uHrL2N/nSrIcms1h4fVhYfW2UDh8zhR5UvTu+ebh69/nr28Xi70E+l93fBYLv89h7J4XVulPe09htTC6XNg836XjsMh+dOeZ/XD0C+EfxcLvXY7m89iyHo0WTl0sbO6KcbjC2DfW58ehXesPFomHv893FXt1UUQugX7F0a83hSCrvwsrHP3tiQShHg3gzcNC4ZZN5PixVsP9TR7bp2eF1+dCDJr+LtxHo13uIb2zg2Jhd7Nwb/JDS7v1BAReOTy8FuQ96+KxIQORwVCDCf16K+RozE8hy3gIS3u99z0to/6wnmApcN3vjBbHWrKGhHrx2AXMdUvuVz6HmtE7j13R3TsOYJO4khrdcBeT70HLrOaOm3tcj1Oeov77n5Jllaz/G82542ZLLeM9z+bfFL+Ov6dPXhZNb/ux0zJ2BwNtEoPWTrqNWgZNb8lwy7YdD4w3gr0buPLtUmgGbphYGNgb0Rf9fWr6MjnEBNtiYJucEfG9Dh/PiRuUa/KPVsZcPkYee7Ez/L1/5rJRnsnNQOMKLCa1WujVaoSxsQGHbWWOKChnM9rIgp1umHhsvIf/SRjVpPXK8BxR0Oy+LjDAJEoA+CU6JT0YhJDTKIw978tISjM3NtGcpUQY7IRAOe2JX1+qYNunXzwvrOnwYCajoEVkJwGurVzEHEBPHF2W7HJjoP/OczIlM/DZoKf5HlAMB7F7kRfXNHiGjWazvVA5PPvSKwsZMGhMxJzSbxU+9MK5bJRLBpO9hCgdbeZx8KockT2JDpJ4zhw2mtGZGdc9i/SgoG/RV4xn4dFZN2Xrc4mypwlG/uKRshHOIIluNUcLep+KIq4ObtLYQekSFShy4lGFjewEMKyRUzhQiRcrdgN2tBn0nRKakTP5rWxSUzYEPr02Tthkmlt5gb7gcrAZTBL7wWiAM3eJY8VWcgv0izslR/xAsmQ7THGuNw95Ay38jpK7TA1MDDRegCZOH9IL8bqSLT0Q8Tm8kWTnPfMNgu+12WAT7Lx0JPuI2420nSJ1Ay/iZPIAspLbAVFw6El0i+/lESOPpdFhzEKMeqwEE4zvYTsOY8dKbtf9rNDSaOcl4WSbw20b3zM0dh9CXndAxNYVabQXMrLNjCX4AUND22Eizf5B1Ua6e3Dv4GI8CCwDh7OJN9KdBKnzDzU6YmRsL5y7+WhldoOjXetIGO14PDU/nKmjmdlS7RvAIk2PMBTeoW7n0TOXbotH1KTZHxOW1/lEIqEHRXh0IalpaDK4Wpuczony+GwtJrZptuPVsEiAgHatkjA6ioXREj1o+76/7l/l2RvV19d9/zK2M4p0uSLBK8tFYgmgeSky0bHvd3z07pd/Zs+S/bUV5Hfq/i+RW4FccdhEqvyHuNTMqYlBjsAov00PGX40w25fwQfA7vixMpuiK17qfkhJzfyDpOwNv173KaHnTzPrC37nF9kzO/BwgiW6ovkIVEmQ9SkQ8RJraIIH8OvWfQSfHfidfsbo6foxfLAGl1z6E4lmZseR8mxkvRKzGA+A7Cj01N+uA3vt+qC97g/MJEXaPjq+XvG3L+GKDQMdhmIe34LzyYBJRhqa3s3QdHT8iYke0Q867IK6f9nHPItUqnD3IBZilwAtfY9uaVI0TGKdje3t7Y7/y0RH/uUlvM3IdT/S0RXpImNAi1xNAwY7OrpNxfYp3L8y0QP27ja1GvxvgIVf86AR8bgD6K8GusbQBNCdadsXZpuC0A8ZmaKH7fvRNXpOcYTZ9O72tENvpgjqvKbWguxvD/cBXdPRItSbCo0z6H69PWQz6YOmVM6Mh0CwUKU7w/3tClmEtmfQeGP9V3ENJml7f8jCwgiZqb+/T2eifXzQbhOlh0RT9lfdasLQNbFPnKy/K6+02+394ZAmCjMaB4Dehw+H5XLnJNWDoT+kWo9NtGDDL93+NQTA/rB92Z/JfBvb7LP22nS7nxrNk0iKlomPHkxkbqRmD/x1sHg47PgrmMWnPk7rIBT86/jvsIHuJhq6JNERoCsSDftpmq7pbL3jiwnW8XYEngkfdgYiXiQ6/CjQRyrQYbsOOxRSSc2GvchkbTqd9BmT2c1XM/4AMpluTCc07fU1Mkm6HB1cAPp/KvPBZRXK7l8fF7e2iteEL38chSKbrF1he+W9viQQuPTNm+ODSnbhbZj5mlB0xekfb4lxzXKxWHM2EBsbkbai91bFlW8qGd9rmauMg4lTrVQOJPn5ljZ3NnpGB0Iq5gFdlJduHXOju3InAuVhtTbSvUIGvbXVm0E/u7K1HdlqFs22lGxrxqz+I0gVqVWA/UZeX9T2DfbVs+cw0IpN5L6aECXd1sGM1Gwf0pKKwOJGza6IO44J0ZdhjiY4JSv2G07GkdxjtwS6KdwvTABdoePDwcHBaZ8YaFAEyBNbA0Ow9Oml0j9wLFwP1pgLc8934jAfoUOLS/kAcoXQBBtgNn7+/CkuVv4R3GV3qslHCID5bLqJnQFr8YLVJLbUJrgpzX7pMEmqVcHuk7nDINPTDC0ZEP3sSNHut0CeGXnYVKsUnkZvzjAMhqxK6yKeVDq4+Js6y8htMBzAmCScPQ9ey2hRg0HdIzFPjgztyonE0Qm1SKIVvDZfYkGm50K5bw/e6udGddiNY8quKnbFUDQjhE7G6VG6mZ4bpdpckpDwwFF4Z+GQ5PREGrzQDtKysMCdOyI8cqoPgFMw9WU7ApfGZpUIGU0XJvfLisEWwqQPSH+oKfIoPaG3MkULaGCoqkVXsqvVDFyNKlvogIQF+USRgx9m0YJK0lS1lq7QpDo7OJg5PWt12FQGOzpxZistaVnrm+hDcReMmJtVc4ewWRZKINFr9Tit1Yu0qnVDq/J95CHH7MyQueK2yDuwe2YzaKtDXU6dzz0KFJt4nsPhlQxbTaCoT45Okg9pLe6V6+ZXJxWb1T1DmS10tPI5wng4POlircqXX52kU8nZUhRIKFikImE6T808Rrg3JzU1geXAnVdTpXZ/b2g15i6FmzmJ5SFRDCbw+Ugr1gZH5l+LZOvXL3Q2hccVM+0Je/EoPpHgXJtzqu6fWmbZHcrrcdcxKhmkH0FJP3SMin7raHHV3bI+u2l5XBX1oQeRxGEYdrvwJWadCCfTiMjpQ6Ccrsx4pndCaqNuGCd0wAOctFoiuyfjnO5JXsvH+vdeXsPHKC0YxdHWq7yeD8rvU6XtJK1VYGBTcGPOHynl9sD+kemuzbY3tO5dc15/Dc3vCX6d+XOh2dFozm85okWdzJ29YBE32NtZ1MtE9/Rfx/Po0CT9tLBJurhtzG+EPyprBNoDgkZrr8laxi8e1eyWZr39XiqVdsbjUunom9mtfkyL3nUzFHfmnVz0X3QeAxMmn8lJAAAAAElFTkSuQmCC)";
  var KORON_CSS = 'body #hzAsobi.skK .kotoba span{position:relative;text-align:left;padding:8px 14px 8px 54px;min-height:46px;border-radius:16px}' +
    'body #hzAsobi.skK .kotoba span:before{content:"";position:absolute;left:7px;top:50%;width:40px;height:40px;margin-top:-22px;background:' + KORON_E + ' center/contain no-repeat}' +
    'body #skToast.shita{top:auto;bottom:calc(84px + env(safe-area-inset-bottom,0px))}#skToast.koron span{word-break:keep-all;overflow-wrap:anywhere}#skToast.koron i{border:0;border-radius:0;transform:none;background:' + KORON_E + ' center/contain no-repeat;color:transparent}';
  var koronAtta = false;
  var T = THREE, B = null, D = null, BTN = null, CHIP = null, MBTN = null, HUD = null, near = null, nearOt = null, akeru = false, yonda = {}, PTS = null, tt = 0, acc = 0, L = [], BO = null;
  var SK = HZ.shikake = { ready: false };
  var FONT = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif', KEY = 'hz_machi_';
  function $(i) { return document.getElementById(i); }
  function el(tag, cls, par, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (par) par.appendChild(e); return e; }
  function oboe(k, v) {
    try { if (v === undefined) return JSON.parse(localStorage.getItem(KEY + k) || 'null'); if (v === null) localStorage.removeItem(KEY + k); else localStorage.setItem(KEY + k, JSON.stringify(v)); return true; }
    catch (e) { return v === undefined ? null : false; }
  }
  SK.oboe = oboe;
  function kyou() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  SK.kyou = kyou;
  function css() {
    var s = el('style'); s.textContent = [
      '#skBtn{position:absolute;left:50%;transform:translateX(-50%);bottom:max(206px,calc(env(safe-area-inset-bottom) + 206px));border:2px solid #f7e2ae;border-radius:999px;background:var(--gold,#e3c27a);color:#1a1408;font:700 19px ' + FONT + ';padding:15px 26px;min-height:58px;max-width:calc(100vw - 28px);white-space:nowrap;box-shadow:0 4px 18px rgba(0,0,0,.45);z-index:5}',
      '#skBtn[hidden],#skChip[hidden],#skHud[hidden],#skToast[hidden]{display:none!important}',
      'body.photo #skBtn,body.photo #skChip,body.photo #skHud,body.photo #skToast{display:none!important}',
      'body.nozoku #skChip,body.nozoku #skHud,body.nozoku #top,body.nozoku #pad,body.nozoku #mini,body.nozoku #hint{display:none!important}',
      'body.nozoku #skToast{top:auto;bottom:max(120px,calc(env(safe-area-inset-bottom) + 120px))}',
      '#skChip{position:absolute;right:max(12px,env(safe-area-inset-right));top:calc(max(10px,env(safe-area-inset-top)) + 50px);z-index:4;border-radius:999px;border:1.5px solid #f7e2ae;background:rgba(26,20,48,.82);color:#f7e2ae;font:700 14px ' + FONT + ';padding:8px 13px;min-height:40px;box-shadow:0 2px 10px rgba(0,0,0,.35)}',
      '#skHud{position:absolute;left:max(12px,env(safe-area-inset-left));top:calc(max(10px,env(safe-area-inset-top)) + 62px);z-index:4;max-width:62vw;border-radius:14px;border:1.5px solid #f7e2ae;background:rgba(255,250,240,.95);color:#2b2320;font:700 13.5px/1.5 ' + FONT + ';padding:7px 11px;box-shadow:0 2px 10px rgba(0,0,0,.3);text-align:left}',
      '#skHud s{color:#8a7a66}',
      '#skToast{position:absolute;left:50%;top:calc(max(10px,env(safe-area-inset-top)) + 104px);transform:translateX(-50%);z-index:70;pointer-events:none;max-width:calc(100vw - 28px);border-radius:16px;border:2px solid #c23a2a;background:#fffaf0;color:#2b2320;font:700 16px/1.5 ' + FONT + ';padding:10px 16px 10px 12px;box-shadow:0 6px 22px rgba(0,0,0,.4);width:max-content;display:flex;align-items:center;gap:10px;transition:opacity .4s}',
      '#skToast i{flex:none;width:44px;height:44px;border-radius:50%;border:3px solid #c23a2a;color:#c23a2a;font:700 22px/38px ' + FONT + ';text-align:center;font-style:normal;transform:rotate(-12deg)}',
      '#skCho{position:fixed;left:0;top:0;right:0;bottom:0;z-index:55;background:rgba(20,14,30,.72);display:flex;align-items:center;justify-content:center;font-family:' + FONT + '}',
      '#skCho .kami{position:relative;width:min(520px,calc(100vw - 20px));max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto;-webkit-overflow-scrolling:touch;background:#fbf6ea;color:#2b2320;border:3px solid #d8a740;border-radius:18px;padding:16px 14px max(16px,env(safe-area-inset-bottom));box-shadow:0 10px 40px rgba(0,0,0,.5)}',
      '#skCho h2{margin:0 96px 2px 4px;font-size:21px;letter-spacing:.06em}',
      'body #hzAsobi .dai{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}', 'body #hzAsobi .tojiru{flex:none;white-space:nowrap}',
      'body #hzAsobi .kotoba span{word-break:keep-all;overflow-wrap:anywhere}', '#skCho h2{white-space:nowrap}',
      KORON_CSS,
      '@media (max-width:359px){body #hzAsobi .dai{font-size:16px;letter-spacing:.02em;padding:7px 10px 8px}body #hzAsobi .kotoba span{font-size:15px;padding:7px 10px}#skCho h2{font-size:18px;letter-spacing:0}#skCho .masu button{font-size:11px;letter-spacing:-.03em;padding:8px 1px 6px}#skCho .masu{gap:6px}}',
      '#skCho .kazu{margin:0 4px 10px;font-size:15px;color:#5d4c40;font-weight:700}',
      '#skCho .kazu b{color:#c23a2a;font-size:20px}',
      '#skCho .tojiru{position:absolute;right:12px;top:12px;min-width:88px;height:44px;border-radius:999px;border:2px solid #f2d58a;background:#22335c;color:#fff8ea;font:700 15px ' + FONT + '}',
      '#skCho .masu{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}',
      '#skCho .masu button{position:relative;min-height:92px;border-radius:14px;border:2px dashed #cdb98c;background:#fffdf6;color:#5d4c40;font:700 13px/1.35 ' + FONT + ';padding:8px 3px 6px;word-break:keep-all;overflow-wrap:anywhere;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}',
      '#skCho .masu button span{font-size:28px;line-height:1.1;filter:grayscale(1);opacity:.45}',
      '#skCho .masu button.sumi{border:2px solid #d8a740;background:#fff7e0;color:#2b2320}',
      '#skCho .masu button.sumi span{filter:none;opacity:1}',
      '#skCho .masu button.sumi:after{content:"済";position:absolute;right:5px;top:5px;width:24px;height:24px;border-radius:50%;border:2px solid #c23a2a;color:#c23a2a;font:700 13px/20px ' + FONT + ';transform:rotate(-14deg);background:rgba(255,250,240,.9)}',
      '#skCho h3{margin:14px 4px 6px;font-size:14px;color:#22335c;letter-spacing:.08em;border-left:4px solid #d8a740;padding-left:8px}',
      '#skCho p{margin:10px 4px 0;font-size:14px;line-height:1.7;color:#5d4c40}',
      '#skCho .sho{margin:0 0 12px;border:2px solid #c23a2a;border-radius:14px;background:#fff;padding:10px 12px;text-align:center;font-weight:700;font-size:16px;line-height:1.6}',
      '#skCho .sho b{display:block;font-size:22px;color:#c23a2a;letter-spacing:.1em}',
      '#skNozoku{position:fixed;left:0;top:0;right:0;bottom:0;z-index:50;pointer-events:none;background:radial-gradient(circle at 50% 46%,rgba(0,0,0,0) 0,rgba(0,0,0,0) min(40vw,34vh),rgba(8,8,14,.96) calc(min(40vw,34vh) + 6px))}',
      '#skNozoku button{pointer-events:auto;position:absolute;left:50%;transform:translateX(-50%);bottom:max(40px,calc(env(safe-area-inset-bottom) + 40px));min-height:56px;border-radius:999px;border:2px solid #f7e2ae;background:#e3c27a;color:#1a1408;font:700 18px ' + FONT + ';padding:0 26px;white-space:nowrap}',
      '#skNozoku div{position:absolute;left:0;right:0;top:max(18px,env(safe-area-inset-top));text-align:center;color:#f7e2ae;font:700 16px/1.6 ' + FONT + '}'
    ].join('\n'); document.head.appendChild(s);
  }
  function g(x, z) { return HZ.chikei.H(x, z); }
  function ashi(m) { return m.y == null ? g(m.x, m.z) : m.y; }
  function yawTo(x, z, tx, tz) { return Math.atan2(-(tx - x), -(tz - z)); }
  function deru(m) {
    if (m['お正月だけ'] && window.HZ_OWARI) return false;
    if (m['ふだんだけ'] && !window.HZ_OWARI) return false;
    return true;
  }
  function P(id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  function stamps() { var s = oboe('stamp'); return s && typeof s === 'object' && !Array.isArray(s) ? s : {}; }
  function kazu() { var s = stamps(), n = 0; L.forEach(function (m) { if (m['スタンプ'] !== false && deru(m) && s[m.id]) n++; }); return n; }
  function zenbu() { var n = 0; L.forEach(function (m) { if (m['スタンプ'] !== false && deru(m)) n++; }); return n; }
  function shogo() { var n = kazu(), t = D['称号'] || [], r = ''; t.forEach(function (q) { if (n >= q[0]) r = q[1]; }); if (n >= zenbu() && D['全部の称号']) r = D['全部の称号']; return r; }
  var toastT = 0;
  function toast(mark, txt, ms, cls) {
    var t = $('skToast'); if (!t) { t = el('div', '', document.body); t.id = 'skToast'; t.setAttribute('role', 'status'); el('i', '', t); el('span', '', t); }
    t.className = (cls || '') + ($('hzAsobi') ? ' shita' : ''); t.firstChild.textContent = mark; t.lastChild.textContent = txt; t.hidden = false; t.style.opacity = 1;
    clearTimeout(toastT); toastT = setTimeout(function () { t.style.opacity = 0; toastT = setTimeout(function () { t.hidden = true; }, 450); }, ms || 3400);
  }
  SK.toast = toast;
  SK.oshita = function (id) {
    var m = P(id); if (!m || m['スタンプ'] === false) return false; var s = stamps(); if (s[id]) return false;
    s[id] = kyou(); oboe('stamp', s); var n = kazu(), N = zenbu();
    toast('済', 'スタンプ!「' + m['名'] + '」(' + n + ' / ' + N + ')' + (n === N ? ' ぜんぶ そろいました!' : ''), n === N ? 6000 : 3400);
    chip(); iro(); return true;
  };
  function chip() { var t = '📖 ' + kazu() + ' / ' + zenbu(); if (CHIP) CHIP.textContent = t; if (MBTN) MBTN.textContent = '📖 スタンプ帳(' + kazu() + ' / ' + zenbu() + ')'; }
  function cho() {
    if ($('skCho') || akeru) return; var menu = $('menu'); if (menu) { menu.hidden = true; var mb = $('menuBtn'); if (mb) mb.setAttribute('aria-expanded', 'false'); }
    B.tomeru(true);
    var o = el('div', '', document.body), k = el('div', 'kami', o), s = stamps(), n = kazu(), N = zenbu(); o.id = 'skCho'; var ts = $('skToast'); if (ts) ts.hidden = true; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'スタンプ帳');
    el('h2', '', k, 'ひかり坂 スタンプ帳'); var tj = el('button', 'tojiru', k, '✕ とじる'); tj.type = 'button';
    var kz = el('div', 'kazu', k); kz.appendChild(document.createTextNode('あつめた スタンプ ')); el('b', '', kz, String(n)); kz.appendChild(document.createTextNode(' / ' + N + (shogo() ? ' ・ ' + shogo() : '')));
    if (n >= N && D['全部のことば']) { var sh = el('div', 'sho', k); el('b', '', sh, D['全部の称号'] || ''); sh.appendChild(document.createTextNode(D['全部のことば'])); }
    var kumi = {}, ms = null;
    L.forEach(function (m) {
      if (m['スタンプ'] === false || !deru(m)) return; var kn = m['くみ'] || 'ほか';
      if (!kumi[kn]) { el('h3', '', k, kn); kumi[kn] = el('div', 'masu', k); } ms = kumi[kn];
      var b = el('button', s[m.id] ? 'sumi' : '', ms); b.type = 'button'; b.setAttribute('data-sk', m.id); el('span', '', b, m['絵'] || '⭐'); b.appendChild(document.createTextNode(String(m['名']).replace(/(屋さん|やさん|の店|ベーカリー|売り場)$/, '\u200b$1').replace(/([(「])/g, '\u200b$1')));
      b.setAttribute('aria-label', m['名'] + (s[m.id] ? '(スタンプずみ)へ行く' : 'へ行く'));
      b.addEventListener('click', function () { toji(); SK.tobu(m.id); });
    });
    el('p', '', k, 'ますを押すと、その場所の近くへ飛びます。近づくと 下にボタンが出ます。スタンプは この端末の中だけに 残ります。');
    function toji() { if (o.parentNode) o.parentNode.removeChild(o); B.tomeru(false); window.removeEventListener('keydown', key, true); }
    function key(e) { if (e.key === 'Escape') { e.stopPropagation(); toji(); } }
    window.addEventListener('keydown', key, true); tj.addEventListener('click', toji); o.addEventListener('click', function (e) { if (e.target === o) toji(); });
    SK._choToji = toji;
  }
  SK.cho = cho;
  SK.tobu = function (id) {
    var m = P(id); if (!m) return false; var t = (m['立つ'] || [m.x, m.z]).slice(), mi = m['見る'] || [m.x, m.z], y = ashi(m), r = (m['近さ'] || 2) * 0.7, d = Math.hypot(t[0] - m.x, t[1] - m.z);
    if (d > r) { t[0] = m.x + (t[0] - m.x) * r / d; t[1] = m.z + (t[1] - m.z) * r / d; }
    var f = HZ.aruku.floorAt(t[0], t[1], y + 0.6); if (f == null) f = y;
    var same = Math.abs(mi[0] - t[0]) + Math.abs(mi[1] - t[1]) < 0.05;
    HZ.aruku.place(t[0], t[1], same ? HZ.aruku.pos().yaw : yawTo(t[0], t[1], mi[0], mi[1]), f, 0); B.hint(m['名']); B.kaku(); return true;
  };
  function shirushiE() {
    var c = document.createElement('canvas'), q = c.getContext('2d'); c.width = c.height = 64;
    var r = q.createRadialGradient(32, 32, 2, 32, 32, 30); r.addColorStop(0, 'rgba(255,244,200,.95)'); r.addColorStop(0.45, 'rgba(255,214,110,.5)'); r.addColorStop(1, 'rgba(255,200,80,0)'); q.fillStyle = r; q.fillRect(0, 0, 64, 64);
    q.fillStyle = '#fff6d8'; q.strokeStyle = '#b8862a'; q.lineWidth = 2.5; q.beginPath(); q.moveTo(32, 9); q.quadraticCurveTo(35, 29, 55, 32); q.quadraticCurveTo(35, 35, 32, 55); q.quadraticCurveTo(29, 35, 9, 32); q.quadraticCurveTo(29, 29, 32, 9); q.closePath(); q.fill(); q.stroke();
    var t = new T.CanvasTexture(c); if (T.SRGBColorSpace) t.colorSpace = T.SRGBColorSpace; return t;
  }
  function shirushi() {
    var n = L.length, p = new Float32Array(n * 3), c = new Float32Array(n * 3), ge = new T.BufferGeometry();
    ge.setAttribute('position', new T.BufferAttribute(p, 3)); ge.setAttribute('color', new T.BufferAttribute(c, 3));
    PTS = new T.Points(ge, new T.PointsMaterial({ map: shirushiE(), size: 0.62, sizeAttenuation: true, transparent: true, depthWrite: false, vertexColors: true, fog: false, alphaTest: 0.02 }));
    PTS.frustumCulled = false; PTS.renderOrder = 19; PTS.name = '町のしかけの しるし'; B.scene.add(PTS); oku(0); iro();
  }
  function oku(t) { var p = PTS.geometry.attributes.position.array; L.forEach(function (m, i) { var on = deru(m) && m['しるし'] !== false && near !== m, q = m['しるしの所']; p[i * 3] = q ? q[0] : m.x; p[i * 3 + 1] = on ? ashi(m) + (m['しるしの高さ'] || 2.05) + Math.sin(t * 2.2 + i * 1.7) * 0.07 : -999; p[i * 3 + 2] = q ? q[1] : m.z; }); PTS.geometry.attributes.position.needsUpdate = true; }
  function iro() { if (!PTS) return; var c = PTS.geometry.attributes.color.array, s = stamps(); L.forEach(function (m, i) { var d = s[m.id] ? 0.55 : 1; c[i * 3] = d; c[i * 3 + 1] = d; c[i * 3 + 2] = s[m.id] ? 0.75 : 1; }); PTS.geometry.attributes.color.needsUpdate = true; if (B) B.kaku(); }
  SK.hiraku = function (id) {
    var m = P(id); if (!m || akeru || !deru(m)) return Promise.resolve(false);
    if (BUILTIN[m['中身']]) { BUILTIN[m['中身']](m); return Promise.resolve(true); }
    akeru = true; BTN.hidden = true; var menu = $('menu'); if (menu) menu.hidden = true;
    var fs = ['asobi/kit.js'].concat(m['読む'] || []).filter(function (f) { return !yonda[f]; });
    return HZ.sekkei.scripts(fs).then(function () {
      fs.forEach(function (f) { yonda[f] = 1; });
      var f = HZ.asobiMono && HZ.asobiMono[m['中身'] || m.id]; if (!f) throw new Error('しかけが読めない: ' + id);
      B.tomeru(true);
      f({ m: m, D: D, host: SK, oboe: oboe, sumi: function () { return SK.oshita(m.id); }, tojita: function () { akeru = false; B.tomeru(false); near = null; hud(); } });
      var as = $('hzAsobi'), KO = D['コロン']; if (as && KO && KO['出す']) as.classList.add('skK');
      return true;
    }).catch(function (e) { console.error(e); akeru = false; B.tomeru(false); B.hint('読みこめませんでした。もう一度どうぞ'); return false; });
  };
  SK.akeru = function () { return akeru; };
  var BUILTIN = {
    bouenkyou: function (m) {
      if ($('skNozoku')) return; var cam = B.camera, f0 = cam.fov, o = el('div', '', document.body), p0 = HZ.aruku.pos(); o.id = 'skNozoku';
      var kt = el('div', '', o); el('span', '', kt, m['ことば'] || ''); el('br', '', kt); el('span', '', kt, '画面を なぞって 見まわせます'); var b = el('button', '', o, 'のぞくのを やめる'); b.type = 'button';
      if (m['見る']) HZ.aruku.look(yawTo(p0.x, p0.z, m['見る'][0], m['見る'][1]), m['上下'] == null ? 0 : m['上下']);
      cam.fov = m['画角'] || 13; cam.updateProjectionMatrix(); BTN.hidden = true; akeru = true; B.kaku(); document.body.classList.add('nozoku'); SK.oshita(m.id);
      function yame() { document.body.classList.remove('nozoku'); cam.fov = f0; cam.updateProjectionMatrix(); if (o.parentNode) o.parentNode.removeChild(o); akeru = false; near = null; BO = null; B.kaku(); }
      b.addEventListener('click', yame); BO = { m: m, x: p0.x, z: p0.z, yame: yame };
    },
    jikan: function (m) {
      var b = document.querySelector('[data-group="time"] [data-time="' + m['時間'] + '"]'); if (b) b.click();
      if (m['見る']) { var p = HZ.aruku.pos(); HZ.aruku.look(yawTo(p.x, p.z, m['見る'][0], m['見る'][1]), m['上下'] == null ? 0.04 : m['上下']); }
      var menu = $('menu'); if (menu) menu.hidden = true; B.hint(m['ことば'] || ''); B.kaku(); SK.oshita(m.id);
    },
    shashin: function (m) {
      if (m['見る']) { var p = HZ.aruku.pos(); HZ.aruku.look(yawTo(p.x, p.z, m['見る'][0], m['見る'][1]), m['上下'] == null ? 0 : m['上下']); }
      SK.oshita(m.id); setTimeout(function () { var b = $('photoBtn'); if (b) b.click(); }, 900);
    }
  };
  function ot() { var o = oboe('otsukai'); return o && Array.isArray(o.shina) ? o : null; }
  function otNokori(o) { return o.shina.filter(function (s) { return !s.sumi; }); }
  SK.otsukai = {
    ima: ot,
    hajimeru: function () {
      var Q = D['おつかい']; if (!Q) return null; var pool = Q['品'].filter(function (s) { var m = P(s[0]); return m && deru(m); }), sh = [], i;
      while (sh.length < (Q['いくつ'] || 3) && pool.length) { i = Math.floor(Math.random() * pool.length); sh.push({ b: pool[i][0], n: pool[i][1], e: pool[i][2] || '🛒', sumi: false }); pool = pool.filter(function (s) { return s[0] !== sh[sh.length - 1].b; }); }
      var o = { d: kyou(), shina: sh }; oboe('otsukai', o); hud(); return o;
    },
    yameru: function () { oboe('otsukai', null); hud(); },
    kau: function (id) { var o = ot(), ok = null; if (!o) return null; o.shina.forEach(function (s) { if (!ok && s.b === id && !s.sumi) { s.sumi = true; ok = s; } }); if (ok) { oboe('otsukai', o); hud(); var n = otNokori(o).length; toast(ok.e, ok.n + ' を買いました。' + (n ? 'あと ' + n + 'つ' : 'ぜんぶ そろいました。家へ帰りましょう'), 3600); } return ok; },
    owari: function () { var o = ot(); if (!o || otNokori(o).length) return false; oboe('otsukai', null); var k = (oboe('okane') || 0) + ((D['おつかい'] || {})['おだちん'] || 30); oboe('okane', k); oboe('otsukaiKai', (oboe('otsukaiKai') || 0) + 1); hud(); return true; }
  };
  function hud() {
    if (!HUD) return; var o = ot(); if (!o) { HUD.hidden = true; return; }
    HUD.hidden = false; HUD.innerHTML = ''; HUD.appendChild(document.createTextNode('📝 おつかい')); el('br', '', HUD);
    o.shina.forEach(function (s) { var m = P(s.b), t = s.e + ' ' + s.n + '(' + (m ? m['名'] : '') + ')'; if (s.sumi) el('s', '', HUD, t); else HUD.appendChild(document.createTextNode(t)); el('br', '', HUD); });
    if (!otNokori(o).length) HUD.appendChild(document.createTextNode('🏠 家へ帰る'));
  }
  function tick(dt, view) {
    tt += dt; var p = HZ.aruku.pos(), walk = view === 'walk', redraw = false;
    if (walk && !koronAtta && tt > 1.5) { koronAtta = true; var KO = D['コロン']; if (KO && KO['出す'] && KO['はじめ'] && !oboe('koron')) { oboe('koron', 1); toast('', KO['はじめ'], 7000, 'koron'); } }
    if (BO) { if (Math.hypot(p.x - BO.x, p.z - BO.z) > 1.2 || !walk) BO.yame(); return false; }
    var asobiNear = HZ.asobi && HZ.asobi.info && (HZ.asobi.info().near || HZ.asobi.akeru());
    var best = null, bd = 1e9, o = ot(), bo = null;
    if (walk && !akeru && !asobiNear) L.forEach(function (m) {
      if (!deru(m) || m['初詣']) return; var d = Math.hypot(p.x - m.x, p.z - m.z), r = m['近さ'] || 2;
      if (d < r && Math.abs(p.foot - ashi(m)) < 2.2 && d / r < bd) { bd = d / r; best = m; }
    });
    if (best && o) o.shina.forEach(function (s) { if (!bo && s.b === best.id && !s.sumi) bo = s; });
    if (best !== near || bo !== nearOt) { near = best; nearOt = bo; if (near) BTN.textContent = bo ? '🛒 ' + bo.n + ' を買う' : near['ボタン']; }
    var intro = $('intro'), menu = $('menu'), hide = !near || akeru || (menu && !menu.hidden) || (intro && !intro.hidden && intro.style.display !== 'none') || !!$('skCho'); if (BTN.hidden !== hide) BTN.hidden = hide;
    if (PTS) { var vis = walk; if (PTS.visible !== vis) { PTS.visible = vis; redraw = true; }
      if (vis) { acc += dt; if (acc > 0.066) { acc = 0; var chikai = false, c = B.camera.position; for (var i = 0; i < L.length; i++) if (Math.abs(L[i].x - c.x) < 34 && Math.abs(L[i].z - c.z) < 34) { chikai = true; break; } if (chikai) { oku(tt); redraw = true; } } } }
    if (!hatsu && HZ.asobi && HZ.asobi.ready && HZ.asobi.hiraku) {
      hatsu = true; var h0 = HZ.asobi.hiraku;
      HZ.asobi.hiraku = function (id) { var r = h0.apply(HZ.asobi, arguments); L.forEach(function (m) { if (m['初詣'] && m['初詣'].indexOf(id) >= 0) setTimeout(function () { SK.oshita(m.id); }, 900); }); return r; };
    }
    return redraw;
  }
  var hatsu = false;
  function osu() { if (!near) return; if (nearOt) { SK.otsukai.kau(near.id); nearOt = null; near = null; return; } SK.hiraku(near.id); }
  SK.info = function () { return { ready: SK.ready, basho: L.length, near: near ? near.id : null, btn: BTN && !BTN.hidden ? BTN.textContent : null, akeru: akeru, stamp: kazu(), zenbu: zenbu(), otsukai: ot(), nozoku: !!BO }; };
  SK.list = function () { return L.map(function (m) { return { id: m.id, x: m.x, z: m.z, y: ashi(m), deru: deru(m), na: m['名'], hatsu: !!m['初詣'] }; }); };
  var matsu = setInterval(function () {
    if (!window.HZ_READY || !window.HZ_API || !window.HZ_API.butai) return; clearInterval(matsu);
    B = window.HZ_API.butai();
    HZ.sekkei.getJSON('shikake/shikake.json').then(function (j) {
      D = SK.D = j; L = (j['場所'] || []).filter(function (m) { return m && m.id && typeof m.x === 'number' && typeof m.z === 'number'; }); css();
      BTN = el('button', '', document.body); BTN.id = 'skBtn'; BTN.type = 'button'; BTN.hidden = true; BTN.addEventListener('click', osu);
      CHIP = el('button', '', document.body); CHIP.id = 'skChip'; CHIP.type = 'button'; CHIP.setAttribute('aria-label', 'スタンプ帳をひらく'); CHIP.addEventListener('click', cho);
      HUD = el('div', '', document.body); HUD.id = 'skHud'; HUD.hidden = true;
      var menu = $('menu'); if (menu) { MBTN = el('button'); MBTN.type = 'button'; MBTN.id = 'skMenu'; MBTN.style.cssText = 'min-height:46px;border-radius:14px;background:#fffaf0;color:#1a1430;font-weight:700;width:100%;border:2px solid var(--gold,#e3c27a)'; MBTN.addEventListener('click', cho); menu.insertBefore(MBTN, menu.firstChild); }
      chip(); hud(); shirushi();
      HZ.ugoku = HZ.ugoku || []; HZ.ugoku.push(tick); SK.ready = true; B.kaku();
    }).catch(function (e) { console.error('shikake', e); });
  }, 200);
})();
