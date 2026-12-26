(function () {
  'use strict';
  var N = window.HZ.naka;
  var CH = 3.0, OF = 0.12;
  var B = { machiai: 1, kaisatsu: 2, toire: 4, soto: 8 };
  var J = N.JBIT, ZEN = N.ZEN;
  var SW = { keikou: 0, keikou2: 1, jihanki: 2 };
  function sw(n) { return 2 + SW[n]; }
  function moyou(A) {
    var E = N.e, F = N.FONT;
    A.add('e_yuka', 128, 128, function (g, w, h) {
      E.fill(g, '#cfc8b8', 0, 0, w, h); E.tsubu(g, w, h, 700, '#8f8676', 0.35, 2, 21); E.tsubu(g, w, h, 300, '#f4efe4', 0.5, 2, 22);
      g.fillStyle = 'rgba(90,80,66,0.35)'; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h); g.fillRect(0, h / 2, w, 1.5); g.fillRect(w / 2, 0, 1.5, h);
    }, 0.6);
    A.add('e_koshi', 128, 64, function (g, w, h) { E.tile(g, w, h, 8, 4, '#a9c2b6', '#e6e8e0', 0.08, 31); }, [0.6, 0.3]);
    A.add('e_kabe', 128, 128, function (g, w, h) { E.fill(g, '#f1e9d6', 0, 0, w, h); E.tsubu(g, w, h, 600, '#d6caae', 0.3, 1, 41); }, 1.2);
    A.add('e_tenjou', 128, 128, function (g, w, h) { E.fill(g, '#f6f3ea', 0, 0, w, h); E.tsubu(g, w, h, 300, '#d8d2c6', 0.25, 1, 43); g.fillStyle = 'rgba(120,110,95,0.3)'; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h); }, 0.91);
    A.add('e_kaaten', 64, 128, function (g, w, h) { for (var x = 0; x < w; x++) { var v = 214 + 22 * Math.sin(x / w * Math.PI * 4); g.fillStyle = 'rgb(' + (v - 8 | 0) + ',' + (v | 0) + ',' + (v - 14 | 0) + ')'; g.fillRect(x, 0, 1, h); } }, [0.3, 1.2]);
    A.add('e_unchin', 512, 192, function (g, w, h) {
      E.fill(g, '#fbf8ef', 0, 0, w, h); E.fill(g, '#24405a', 0, 0, w, 30); E.ji(g, 'きっぷうりば  運賃表', w / 2, 22, 18, '#ffffff', { align: 'center' });
      var st = ['みさき', 'みなと町', 'ひかり坂', 'うみの台', 'しおかぜ', 'あおば'], fare = ['260', '190', 'ここ', '190', '230', '300'];
      g.strokeStyle = '#2f8a8c'; g.lineWidth = 8; g.beginPath(); g.moveTo(36, 110); g.lineTo(w - 36, 110); g.stroke();
      st.forEach(function (s, i) {
        var x = 46 + i * (w - 92) / 5, here = s === 'ひかり坂';
        E.maru(g, x, 110, here ? 13 : 9, here ? '#c0392b' : '#ffffff'); g.strokeStyle = '#2f8a8c'; g.lineWidth = 3; g.beginPath(); g.arc(x, 110, here ? 13 : 9, 0, 7); g.stroke();
        E.ji(g, s, x, 82, 15, '#1d2a36', { align: 'center' }); E.ji(g, fare[i], x, 150, here ? 15 : 18, here ? '#c0392b' : '#1d2a36', { align: 'center' });
      });
      E.ji(g, 'こども は はんがく', w - 16, h - 12, 12, '#5a6a78', { align: 'right', w: 500 });
    }, 1, true);
    function jikoku(name, ttl, sub, seed) {
      A.add(name, 192, 256, function (g, w, h) {
        var R = N.rand(seed); E.fill(g, '#fbf8ef', 0, 0, w, h); E.fill(g, '#24405a', 0, 0, w, 40);
        E.ji(g, ttl, w / 2, 26, 18, '#ffffff', { align: 'center' }); E.ji(g, sub, w / 2, 58, 12, '#24405a', { align: 'center' });
        for (var hr = 6; hr <= 22; hr++) {
          var y = 70 + (hr - 6) * 11; g.fillStyle = hr % 2 ? 'rgba(36,64,90,0.06)' : 'rgba(0,0,0,0)'; g.fillRect(4, y - 9, w - 8, 11);
          E.ji(g, String(hr), 22, y, 10, '#24405a', { align: 'center' });
          var n = (hr >= 7 && hr <= 8) || (hr >= 17 && hr <= 18) ? 3 : 2, mm = [];
          for (var k = 0; k < n; k++) mm.push(('0' + Math.floor((k + R() * 0.8) * 60 / n)).slice(-2));
          E.ji(g, mm.join('   '), 44, y, 10, '#1d2a36', {});
        }
      }, 1, true);
    }
    jikoku('e_jikoku_n', '1番のりば', 'みなと町 方面', 51); jikoku('e_jikoku_s', '2番のりば', 'うみの台 方面', 52);
    A.add('e_madoguchi', 192, 96, function (g, w, h) { E.fill(g, '#fbf8ef', 0, 0, w, h); g.strokeStyle = '#c0392b'; g.lineWidth = 3; g.strokeRect(4, 4, w - 8, h - 8); E.ji(g, '窓口の営業は', w / 2, 40, 18, '#1d2a36', { align: 'center' }); E.ji(g, '終了しました', w / 2, 66, 18, '#1d2a36', { align: 'center' }); E.ji(g, 'きっぷは 券売機で', w / 2, 86, 11, '#5a6a78', { align: 'center' }); }, 1, true);
    A.add('e_kippu', 256, 64, function (g, w, h) { E.fill(g, '#24405a', 0, 0, w, h); E.ji(g, 'きっぷうりば', w / 2, 44, 30, '#ffffff', { align: 'center' }); }, 1, true);
    A.add('e_kaisatsu', 256, 64, function (g, w, h) { E.fill(g, '#24405a', 0, 0, w, h); E.ji(g, '改札口  のりば →', w / 2, 44, 28, '#ffffff', { align: 'center' }); }, 1, true);
    A.add('e_home', 256, 64, function (g, w, h) { E.fill(g, '#24405a', 0, 0, w, h); E.ji(g, '↓ ホームへ  1番・2番のりば', w / 2, 42, 22, '#ffffff', { align: 'center' }); }, 1, true);
    A.add('e_toire', 256, 64, function (g, w, h) { E.fill(g, '#f4f2ec', 0, 0, w, h); E.ji(g, 'お手洗い', w / 2, 44, 28, '#1d2a36', { align: 'center' }); }, 1, true);
    function pikuto(name, col, onna) {
      A.add(name, 64, 96, function (g, w, h) {
        E.fill(g, '#f4f2ec', 0, 0, w, h); E.maru(g, w / 2, 24, 10, col); g.fillStyle = col;
        if (onna) { g.beginPath(); g.moveTo(w / 2, 36); g.lineTo(w / 2 + 18, 72); g.lineTo(w / 2 - 18, 72); g.closePath(); g.fill(); g.fillRect(w / 2 - 9, 72, 6, 16); g.fillRect(w / 2 + 3, 72, 6, 16); }
        else { g.fillRect(w / 2 - 12, 36, 24, 32); g.fillRect(w / 2 - 10, 66, 8, 22); g.fillRect(w / 2 + 2, 66, 8, 22); }
      }, 1, true);
    }
    pikuto('e_otoko', '#2f6fae', false); pikuto('e_onna', '#c0453a', true);
    A.add('e_ic', 64, 64, function (g, w, h) { E.fill(g, '#2f6f86', 0, 0, w, h); E.maru(g, w / 2, h / 2, 20, '#5fb3c9'); E.ji(g, 'IC', w / 2, h / 2 + 8, 22, '#ffffff', { align: 'center' }); }, 1, true);
    A.add('e_shusatsu', 128, 64, function (g, w, h) { E.fill(g, '#fbf8ef', 0, 0, w, h); E.ji(g, 'きっぷは', w / 2, 26, 18, '#1d2a36', { align: 'center' }); E.ji(g, 'こちらへ', w / 2, 50, 18, '#c0392b', { align: 'center' }); }, 1, true);
    A.add('e_kenbaiki', 128, 192, function (g, w, h) {
      E.fill(g, '#e9ecec', 0, 0, w, h); E.fill(g, '#24405a', 0, 0, w, 22); E.ji(g, 'きっぷ', w / 2, 16, 13, '#ffffff', { align: 'center' });
      E.fill(g, '#2a3540', 14, 32, w - 28, 62); E.fill(g, '#7fc6d8', 18, 36, w - 36, 54);
      for (var i = 0; i < 6; i++) { E.fill(g, '#fbf8ef', 24 + (i % 3) * 28, 44 + Math.floor(i / 3) * 22, 22, 16); }
      E.fill(g, '#c9ccce', 16, 108, 40, 30); E.fill(g, '#2a2a2a', 26, 120, 20, 4); E.fill(g, '#c9ccce', 72, 108, 40, 30); E.fill(g, '#2a2a2a', 82, 118, 20, 8);
      E.fill(g, '#2a2a2a', 30, 160, 68, 10); E.ji(g, '千円', 36, 104, 9, '#5a6a78', {}); E.ji(g, '硬貨', 80, 104, 9, '#5a6a78', {});
    }, 1, true);
    function poster(name, bg, fg, t1, t2, deco) {
      A.add(name, 128, 176, function (g, w, h) {
        E.fill(g, bg, 0, 0, w, h); deco(g, w, h);
        E.ji(g, t1, w / 2, 30, 16, fg, { align: 'center', max: w - 10 }); E.ji(g, t2, w / 2, h - 12, 11, fg, { align: 'center', max: w - 10 });
      }, 1, true);
    }
    poster('e_poster_a', '#2b4c7e', '#ffe9b0', '夏の みなと祭り', 'ひかり神社 ・ 花火大会', function (g, w, h) {
      [[40, 80, 22, '#f0c43a'], [86, 70, 18, '#e06a8e'], [64, 110, 26, '#9fd0e0']].forEach(function (q) { for (var a = 0; a < 16; a++) { g.strokeStyle = q[3]; g.lineWidth = 2; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[0] + Math.cos(a / 16 * 6.28) * q[2], q[1] + Math.sin(a / 16 * 6.28) * q[2]); g.stroke(); } });
      E.fill(g, '#1d3557', 0, 140, w, 22);
    });
    poster('e_poster_b', '#e9f2f0', '#2f6f6a', '海の町へ ようこそ', '港の朝市  毎週日曜', function (g, w, h) {
      E.fill(g, '#9fd0e0', 0, 44, w, 60); E.fill(g, '#2f8a8c', 0, 104, w, 40); E.maru(g, 96, 66, 12, '#fbe7a8');
      g.fillStyle = '#f2f1ec'; g.fillRect(28, 70, 8, 34); g.fillStyle = '#c8372d'; g.fillRect(28, 64, 8, 8);
    });
    poster('e_poster_c', '#fbf8ef', '#3a5a2a', 'ひかり坂を あるこう', '石段から 海と灯台', function (g, w, h) {
      g.fillStyle = '#bfe0a8'; g.beginPath(); g.moveTo(0, 150); g.lineTo(w, 60); g.lineTo(w, 150); g.fill();
      g.fillStyle = '#d9cbb0'; for (var i = 0; i < 6; i++) g.fillRect(20 + i * 14, 140 - i * 12, 18, 6);
      E.fill(g, '#9fd0e0', 0, 150, w, 12);
    });
    A.add('e_keijiban', 192, 128, function (g, w, h) {
      E.fill(g, '#b9905e', 0, 0, w, h); E.tsubu(g, w, h, 600, '#8a6a40', 0.4, 2, 61);
      var R = N.rand(62), C = ['#fbf8ef', '#f4ecc8', '#e8f0f2', '#fbe2d8'];
      for (var i = 0; i < 7; i++) { var x = 8 + (i % 4) * 46 + R() * 6, y = 8 + Math.floor(i / 4) * 60 + R() * 6; E.fill(g, C[i % 4], x, y, 38, 48); for (var l = 0; l < 5; l++) E.fill(g, 'rgba(60,70,80,0.35)', x + 5, y + 10 + l * 7, 22 + R() * 6, 2); E.maru(g, x + 19, y + 3, 2.5, '#c0392b'); }
    }, 1, true);
    A.add('e_pamph', 128, 64, function (g, w, h) { var C = ['#2f8a8c', '#f0c43a', '#e06a8e', '#5fa05a', '#9fd0e0', '#e8742a', '#fbf8ef', '#24405a']; for (var i = 0; i < 8; i++) { E.fill(g, C[i], i * 16 + 1, 4, 14, h - 8); E.fill(g, 'rgba(255,255,255,0.5)', i * 16 + 3, 10, 10, 4); } }, 1, true);
    A.add('e_mado_soto', 64, 64, function (g, w, h) { E.fill(g, '#cfe0ea', 0, 0, w, h); }, 1, true);
  }
  N.heya.eki = function (S) {
    var A = S.A; moyou(A);
    var R = N.rand(4242);
    function yure(a) { return (R() - 0.5) * 2 * (a || 0.05); }
    var kM = S.heya(B.machiai, 'eki_machiai'), kK = S.heya(B.kaisatsu, 'eki_kaisatsu'), kT = S.heya(B.toire, 'eki_toire');
    function kabe(k, x1, z1, x2, z2, t, holes, o) {
      o = o || {};
      var dx = x2 - x1, dz = z2 - z1, L = Math.sqrt(dx * dx + dz * dz), ry = Math.atan2(-dz, dx), ux = dx / L, uz = dz / L;
      var cuts = [0]; (holes || []).forEach(function (q) { cuts.push(q.s); cuts.push(q.s + q.w); }); cuts.push(L);
      cuts = cuts.filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
      for (var i = 0; i + 1 < cuts.length; i++) {
        var s0 = cuts[i], s1 = cuts[i + 1]; if (s1 - s0 < 0.002) continue;
        var ivs = [[0, CH]], m = (s0 + s1) / 2;
        (holes || []).forEach(function (q) { if (m > q.s && m < q.s + q.w) { var out = []; ivs.forEach(function (iv) { if (q.y1 <= iv[0] || q.y0 >= iv[1]) out.push(iv); else { if (q.y0 > iv[0]) out.push([iv[0], q.y0]); if (q.y1 < iv[1]) out.push([q.y1, iv[1]]); } }); ivs = out; } });
        ivs.forEach(function (iv) {
          [[iv[0], Math.min(iv[1], 1.0), 'e_koshi', '#ffffff'], [Math.max(iv[0], 1.0), iv[1], 'e_kabe', '#ffffff']].forEach(function (p) {
            if (p[1] - p[0] < 0.002) return;
            k.box(x1 + ux * m, p[0], z1 + uz * m, s1 - s0, p[1] - p[0], t, { ry: ry, t: { f: p[2], k: p[2], s: 'e_kabe', tb: 'e_kabe' }, c: p[3], sita: 0, u0: s0 / A.get(p[2]).m[0], v0: p[0] / A.get(p[2]).m[1], nashi: o.nashi || '' });
          });
        });
      }
      var segs = [[0, L]]; (holes || []).forEach(function (q) { if (q.y0 < 0.9) { var out = []; segs.forEach(function (sg) { if (q.s + q.w <= sg[0] || q.s >= sg[1]) out.push(sg); else { if (q.s > sg[0]) out.push([sg[0], q.s]); if (q.s + q.w < sg[1]) out.push([q.s + q.w, sg[1]]); } }); segs = out; } });
      var nx = -uz, nz = ux;
      segs.forEach(function (sg) { var mm = (sg[0] + sg[1]) / 2; [1, -1].forEach(function (sd) { if (o.kata && o.kata !== sd) return; k.box(x1 + ux * mm + nx * sd * (t / 2 + 0.01), 0.98, z1 + uz * mm + nz * sd * (t / 2 + 0.01), sg[1] - sg[0], 0.04, 0.02, { ry: ry, c: '#8f9a92', sita: 0 }); k.box(x1 + ux * mm + nx * sd * (t / 2 + 0.006), 0, z1 + uz * mm + nz * sd * (t / 2 + 0.006), sg[1] - sg[0], 0.08, 0.012, { ry: ry, c: '#6f7a72', sita: 0 }); }); });
    }
    function hole(s, w, y0, y1) { return { s: s, w: w, y0: y0, y1: y1 }; }
    function wakuU(k, fix, a0, a1, y0, y1, along, side) {
      var w = 0.05, d = 0.1, c = '#c9ccc7';
      function bx(a, y, la, h) { if (along === 'v') k.box(fix + side * d / 2, y, a, d, h, la, { c: c, sita: 0.05 }); else k.box(a, y, fix + side * d / 2, la, h, d, { c: c, sita: 0.05 }); }
      bx(a0 - w / 2, y0, w, y1 - y0); bx(a1 + w / 2, y0, w, y1 - y0); bx((a0 + a1) / 2, y1, a1 - a0 + 2 * w, w);
      if (y0 > 0.05) bx((a0 + a1) / 2, y0 - 0.03, a1 - a0 + 2 * w + 0.04, 0.04);
    }
    function yukaTen(k, u0, v0, u1, v1) {
      k.box((u0 + u1) / 2, -0.05, (v0 + v1) / 2, u1 - u0, 0.05, v1 - v0, { t: { t: 'e_yuka', s: 'e_yuka' }, c: '#ffffff', sita: 0, nashi: 'b' });
      k.men((u0 + u1) / 2, CH, (v0 + v1) / 2, u1 - u0, v1 - v0, { muki: 'd', t: 'e_tenjou', ts: 0.91, c: '#ffffff' });
    }
    yukaTen(kM, OF, 3.06, 4.44, 12 - OF);
    yukaTen(kK, 4.56, 7.06, 7 - OF, 12 - OF);
    kabe(kM, OF, 3.06, OF, 12 - OF, 0.02, [hole(5.3 - 3.06, 2.4, 0, 2.2), hole(8.6 - 3.06, 3.0, 0.9, 2.1)], { kata: 1 });
    kabe(kM, OF, 12 - OF, 4.44, 12 - OF, 0.02, [hole(0.9 - OF, 1.6, 1.2, 2.1)], { kata: -1 });
    kabe(kK, 4.56, 12 - OF, 7 - OF, 12 - OF, 0.02, [hole(4.6 - 4.56, 2.0, 0, 2.2)], { kata: -1 });
    kabe(kK, 7 - OF, 7.06, 7 - OF, 12 - OF, 0.02, [hole(8 - 7.06, 3.0, 1.2, 2.2)], { kata: -1 });
    kabe(kM, 4.5, 3.06, 4.5, 12 - OF, 0.12, [hole(4.2 - 3.06, 1.2, 0.95, 1.95), hole(8.4 - 3.06, 2.6, 0, 2.2)]);
    kabe(kK, 4.56, 7.0, 7 - OF, 7.0, 0.12, []);
    kabe(kM, OF, 3.0, 4.44, 3.0, 0.12, []);
    wakuU(kM, OF + 0.01, 5.3, 7.7, 0, 2.2, 'v', 1); wakuU(kM, OF + 0.01, 8.6, 11.6, 0.9, 2.1, 'v', 1);
    wakuU(kM, 12 - OF - 0.01, 0.9, 2.5, 1.2, 2.1, 'u', -1); wakuU(kK, 12 - OF - 0.01, 4.6, 6.6, 0, 2.2, 'u', -1);
    wakuU(kK, 7 - OF - 0.01, 8, 11, 1.2, 2.2, 'v', -1);
    wakuU(kM, 4.44, 8.4, 11.0, 0, 2.2, 'v', -1); wakuU(kK, 4.56, 8.4, 11.0, 0, 2.2, 'v', 1);
    wakuU(kM, 4.44, 4.2, 5.4, 0.95, 1.95, 'v', -1);
    kM.box(4.5, 0.95, 4.8, 0.02, 1.0, 1.2, { c: '#cfe0ea', mat: 'tr', a: 0.35 });
    kM.box(4.56, 0.95, 4.8, 0.02, 1.0, 1.18, { t: 'e_kaaten', c: '#f2f4ee', ts: [0.3, 1.2] });
    kM.box(4.28, 0.9, 4.8, 0.34, 0.05, 1.3, { c: '#b9a98e', sita: 0.1, kage: 0.2 });
    kM.men(4.47, 1.45, 4.85, 0.36, 0.18, { muki: 'l', t: 'e_madoguchi' });
    kM.men(4.43, 2.08, 4.8, 0.76, 0.19, { muki: 'l', t: 'e_kippu' });
    kM.box(4.14, 0, 6.1, 0.6, 1.75, 0.75, { c: '#dfe3e3', t: { l: 'e_kenbaiki', s: 'shiro', tb: 'shiro' }, fit: 'l', kage: true, sita: 0.12 });
    kM.box(4.1, 1.75, 6.1, 0.7, 0.08, 0.8, { c: '#24405a', sita: 0 });
    kM.men(4.435, 2.6, 5.4, 2.1, 0.74, { muki: 'l', t: 'e_unchin' });
    kM.box(4.44, 2.2, 5.4, 0.02, 0.03, 2.2, { c: '#8a8f94' }); kM.box(4.44, 2.97, 5.4, 0.02, 0.03, 2.2, { c: '#8a8f94' });
    [['e_jikoku_n', 7.1], ['e_jikoku_s', 7.85]].forEach(function (q) { kM.box(4.43, 1.25, q[1], 0.02, 0.92, 0.66, { c: '#8a8f94' }); kM.men(4.415, 1.71, q[1], 0.62, 0.86, { muki: 'l', t: q[0] }); });
    kM.men(4.43, 2.45, 9.7, 1.1, 0.27, { muki: 'l', t: 'e_kaisatsu' });
    function bench(k, x, z, L, ry) {
      k.box(x, 0.4, z, L, 0.05, 0.42, { ry: ry, c: '#a07a52', t: { t: 'shiro' }, kage: 0.25 });
      k.box(x, 0, z, L - 0.2, 0.4, 0.06, { ry: ry, c: '#6f6a60' });
      var c = Math.cos(ry), s = Math.sin(ry);
      [-L / 2 + 0.15, L / 2 - 0.15].forEach(function (d) { k.box(x + d * c, 0, z - d * s, 0.06, 0.4, 0.38, { ry: ry, c: '#6f6a60' }); });
    }
    bench(kM, 2.5, 11.62, 3.3, 0);
    bench(kM, 0.36, 9.95, 2.6, Math.PI / 2);
    kM.tsutsu(0.3, 0, 8.35, 0.02, 0.85, { rx: 0.18, c: '#2f6f86', n: 6 });
    kM.box(3.6, 0.45, 11.62, 0.28, 0.24, 0.16, { c: '#d9c9a4', kage: 0.15 });
    kM.box(3.65, 1.25, 3.07, 1.3, 0.9, 0.03, { c: '#6f6a60' });
    kM.men(3.65, 1.7, 3.09, 1.22, 0.82, { muki: 'f', t: 'e_keijiban' });
    [['e_poster_a', 2.95], ['e_poster_b', 3.65]].forEach(function (q) { kM.men(q[0] === 'e_poster_a' ? 2.95 : 3.65, 1.75 + yure(0.02), 12 - OF - 0.012, 0.5, 0.69, { muki: 'k', t: q[0] }); });
    kM.men(0.135, 1.6, 4.3, 0.5, 0.69, { muki: 'r', t: 'e_poster_c' });
    kM.box(0.3, 0, 3.75, 0.34, 1.25, 0.9, { c: '#9aa0a2', kage: 0.2 });
    [0.55, 0.85, 1.15].forEach(function (y) { kM.box(0.48, y - 0.22, 3.75, 0.02, 0.2, 0.84, { t: 'e_pamph', fit: true, c: '#ffffff' }); });
    [['#3f7fbf', 2.0], ['#5fa05a', 2.45], ['#8a8f94', 2.9]].forEach(function (q) { kM.box(q[1], 0, 3.3, 0.4, 0.75, 0.32, { c: '#c9ccce', kage: 0.2 }); kM.box(q[1], 0.75, 3.3, 0.4, 0.05, 0.32, { c: q[0] }); });
    kM.tsutsu(0.3, 0, 8.05, 0.08, 0.5, { c: '#c8352a', n: 10, kage: 0.2 });
    [['e_otoko', 1.0], ['e_onna', 2.4]].forEach(function (q) {
      kM.box(q[1], 0, 3.07, 0.8, 2.0, 0.04, { c: '#b9c2bf', sita: 0.08 });
      kM.men(q[1], 1.55, 3.095, 0.22, 0.33, { muki: 'f', t: q[0] });
      kM.box(q[1] + 0.3, 0.95, 3.1, 0.12, 0.03, 0.03, { c: '#9aa0a2' });
    });
    wakuU(kM, 3.06, 0.6, 1.4, 0, 2.0, 'u', 1); wakuU(kM, 3.06, 2.0, 2.8, 0, 2.0, 'u', 1);
    kM.box(1.7, 2.3, 3.4, 1.1, 0.27, 0.04, { c: '#f4f2ec' }); kM.men(1.7, 2.435, 3.43, 1.0, 0.25, { muki: 'f', t: 'e_toire' });
    [5.4, 9.6].forEach(function (z) { kM.box(2.25, CH - 0.08, z, 0.22, 0.08, 1.3, { c: '#e9ecec' }); kM.box(2.25, CH - 0.1, z, 0.12, 0.02, 1.22, { c: '#ffffff', e: sw('keikou') }); });
    [8.95, 10.4].forEach(function (z, i) {
      kK.box(4.9, 0, z, 0.24, 1.0, 0.3, { c: '#d9dcdc', kage: 0.25 });
      kK.box(4.9, 1.0, z, 0.3, 0.12, 0.34, { c: '#2f6f86', rz: 0 });
      kK.men(4.9, 1.125, z, 0.24, 0.24, { muki: 'u', t: 'e_ic', e: 0.6 });
      kK.box(4.9, 0.85, z + (i ? -0.16 : 0.16), 0.16, 0.08, 0.01, { c: i ? '#e8742a' : '#3fa7a3', e: 0.7 });
    });
    kK.box(4.95, 0, 11.35, 0.32, 0.95, 0.32, { c: '#9aa0a2', kage: 0.2 });
    kK.box(4.95, 0.95, 11.35, 0.34, 0.05, 0.34, { c: '#6f7a72' });
    kK.men(5.12, 0.72, 11.35, 0.24, 0.13, { muki: 'r', t: 'e_shusatsu' });
    kK.men(5.6, 2.45, 12 - OF - 0.02, 1.4, 0.35, { muki: 'k', t: 'e_home' });
    kK.box(5.7, 0, 7.07, 0.8, 2.0, 0.04, { c: '#b9c2bf', sita: 0.08 }); wakuU(kK, 7.06, 5.3, 6.1, 0, 2.0, 'u', 1);
    kK.box(5.4, 0.95, 7.1, 0.03, 0.12, 0.03, { c: '#9aa0a2' });
    kK.men(6.55, 1.6, 7.085, 0.5, 0.69, { muki: 'f', t: 'e_poster_b' });
    kK.tsutsu(6.75, 2.85, 7.3, 0.06, 0.1, { c: '#4a4f55', n: 8 });
    kK.box(5.75, CH - 0.08, 9.6, 0.22, 0.08, 1.3, { c: '#e9ecec' }); kK.box(5.75, CH - 0.1, 9.6, 0.12, 0.02, 1.22, { c: '#ffffff', e: sw('keikou2') });
    var lamps = [
      { p: [2.25, 2.7, 5.4], c: '#eef4ff', i: 1.0, r: 6.0, heya: B.machiai, sw: 'keikou' },
      { p: [2.25, 2.7, 9.6], c: '#eef4ff', i: 1.0, r: 6.0, heya: B.machiai, sw: 'keikou' },
      { p: [5.75, 2.7, 9.6], c: '#eef4ff', i: 1.0, r: 5.0, heya: B.kaisatsu, sw: 'keikou2' },
      { p: [0.6, 1.4, 6.5], mado: 'w', r: 5.5, heya: B.machiai },
      { p: [0.6, 1.6, 10.1], mado: 'w', r: 4.0, heya: B.machiai },
      { p: [1.7, 1.6, 11.4], mado: 's', r: 3.5, heya: B.machiai },
      { p: [6.4, 1.7, 9.5], mado: 'e', r: 4.0, heya: B.kaisatsu },
      { p: [5.6, 1.3, 11.5], mado: 's', r: 3.5, heya: B.kaisatsu }
    ];
    kM.hizashi([[OF, 0.004, 5.4], [OF, 0.004, 7.6], [2.4, 0.004, 8.4], [2.4, 0.004, 6.2]], '#d08a50', J.yuugata);
    kM.hizashi([[OF, 0.004, 8.7], [OF, 0.004, 11.5], [1.9, 0.004, 12 - OF], [1.9, 0.004, 9.4]], '#b07040', J.yuugata);
    kM.hizashi([[OF, 0.004, 5.4], [OF, 0.004, 7.6], [0.9, 0.004, 7.8], [0.9, 0.004, 5.6]], '#8a7a60', J.hiru);
    kM.hizashi([[1.0, 0.004, 12 - OF], [2.4, 0.004, 12 - OF], [2.2, 0.004, 11.2], [1.2, 0.004, 11.2]], '#9a8a70', J.hiru | J.asa);
    function jikan(t) {
      var P = {
        asa: { sora: '#c8cad8', yuka: '#8e8698', k: 0.95, iro: '#fffaf3', sai: 1.08, addK: 1.1, mado: { w: [0.75, 0.8, 0.95, 0.75], s: [0.95, 0.9, 0.8, 0.8], e: [1.0, 0.92, 0.78, 1.0] }, sw: { keikou: 0.55, keikou2: 0.6 } },
        hiru: { sora: '#cdd0de', yuka: '#968ea2', k: 1.0, iro: '#ffffff', sai: 1.06, addK: 0.7, mado: { w: [0.9, 0.92, 1.0, 0.9], s: [0.95, 0.95, 1.0, 0.8], e: [0.9, 0.92, 1.0, 0.8] }, sw: { keikou: 0.5, keikou2: 0.55 } },
        yuugata: { sora: '#a69cc0', yuka: '#7d6a88', k: 0.9, iro: '#fff2e4', sai: 1.1, addK: 1.0, mado: { w: [1.0, 0.66, 0.42, 1.1], s: [0.85, 0.7, 0.6, 0.7], e: [0.6, 0.62, 0.88, 0.6] }, sw: { keikou: 0.85, keikou2: 0.85 } },
        tasogare: { sora: '#68688e', yuka: '#4a4262', k: 0.8, iro: '#f2f2fa', sai: 1.06, addK: 1.0, mado: { w: [0.5, 0.48, 0.75, 0.5], s: [0.45, 0.45, 0.7, 0.4], e: [0.42, 0.45, 0.82, 0.5] }, sw: { keikou: 1.0, keikou2: 1.0 } },
        yoru: { sora: '#5a5e88', yuka: '#3a3a5c', k: 0.75, iro: '#f2f4ff', sai: 1.0, addK: 1.0, mado: { w: [0.22, 0.26, 0.5, 0.4], s: [0.2, 0.24, 0.45, 0.35], e: [0.3, 0.32, 0.5, 0.5] }, sw: { keikou: 1.1, keikou2: 1.1 } }
      };
      return P[t] || P.hiru;
    }
    var kamera = [
      { id: 'eki_machiai', namae: '待合から改札と窓口', pos: [0.8, 1.25, 4.0], mi: [4.5, 1.3, 9.0], fov: { tate: 68, yoko: 54 } },
      { id: 'eki_kaisatsu_naka', namae: '改札から駅前', pos: [5.6, 1.3, 10.0], mi: [-6.0, 1.6, 6.5], fov: { tate: 66, yoko: 52 } }
    ];
    return {
      lamps: lamps, sw: SW, jikan: jikan, kamera: kamera, haikei: [],
      heya: [{ namae: '待合', mi: [2.2, 1.1, 7.5], u: [0.12, 4.44], v: [3.06, 11.88] }, { namae: '改札', mi: [5.7, 1.1, 9.5], u: [4.56, 6.88], v: [7.06, 11.88] }],
      machi: { x: 159, z: -46, memo: '駅舎の床(3.0)に置く。回さない' }
    };
  };
})();
