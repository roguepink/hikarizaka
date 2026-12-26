(function () {
  'use strict';
  var HZ = window.HZ, N = HZ.naka, SN = N.shoutengai, E = N.e;
  function yr(R, a) { return (R() - 0.5) * 2 * (a || 0.02); }
  var PN_ = 0;
  function patchM(M, k, u, v, w, d, c, a, rz) { M.men(k, u, 0.0033 + (PN_++ % 6) * 0.0004, v, w, d, 'ue', { c: c, a: Math.min(0.55, a * 1.9), mat: 'tr', t: 'wa', rz: rz || 0 }); }
  function simiM(M, k, u, yy, v, w, h, muki, c, a) { M.men(k, u, yy, v, w, h, muki, { c: c, a: a, mat: 'tr', t: 'wa' }); }
  function kihonJikan(M, swOn, o) {
    o = o || {};
    return M.spec(function (t) {
      var K = SN.kuuki(t, { kurasa: o.kurasa || 0 });
      K.sw = {}; for (var k in swOn) K.sw[k] = typeof swOn[k] === 'function' ? swOn[k](t) : swOn[k];
      K.mado = { shoumen: SN.toori(t), sora: SN.sora(t) };
      if (o.iro) K.iro = o.iro(t) || K.iro;
      return K;
    }, o.SW);
  }
  N.heya.shoutengai_uoasa = SN.nido(function (S) {
    SN.atlas(S);
    var A = S.A;
    A.add('koori', 128, 128, function (g, w, h) { E.fill(g, '#e6f2f6', 0, 0, w, h); var R = N.rand(7); for (var i = 0; i < 160; i++) { g.fillStyle = 'rgba(' + (R() < 0.5 ? '255,255,255' : '160,200,215') + ',' + (0.4 + R() * 0.5) + ')'; g.fillRect(R() * w, R() * h, 3 + R() * 7, 2 + R() * 5); } }, 0.5);
    A.add('sakana_ita', 256, 192, function (g, w, h) {
      E.fill(g, '#2f4a3a', 0, 0, w, h); E.fill(g, '#8a6a48', 0, 0, w, 6); E.ji(g, '本日の 魚', w / 2, 30, 22, '#f4f0e0', { align: 'center', font: N.FONT_TE });
      ['あじ ………… 1尾 120', 'さば ………… 1尾 300', 'いか ………… 1ぱい 250', 'ぶり 切りみ 2きれ 480', 'あさり ……… 1パック 380', 'さしみ もりあわせ 980'].forEach(function (s, i) { E.ji(g, s, 18, 60 + i * 19, 14, '#efe8d4', { font: N.FONT_TE, w: 600 }); });
    }, 1, true);
    A.add('noren_uo', 128, 112, function (g, w, h) { E.fill(g, '#1f3f6a', 0, 0, w, h); for (var i = 1; i < 3; i++) g.clearRect(i * w / 3 - 1.5, 22, 3, h); E.ji(g, '魚朝', w / 2, h * 0.55, 34, '#f4f0e6', { align: 'center', base: 'middle', font: SN.FONT_M, w: 800 }); }, 1, true);
    A.add('shashin', 64, 48, function (g, w, h) { E.fill(g, '#f4f0e6', 0, 0, w, h); E.fill(g, '#9ac0d8', 4, 4, w - 8, h - 14); E.maru(g, w * 0.35, h * 0.5, 6, '#e8c8a0'); E.maru(g, w * 0.55, h * 0.48, 7, '#e8c8a0'); E.maru(g, w * 0.7, h * 0.55, 4, '#e8c8a0'); }, 1, true);
    var M = SN.mise(S, 'shoutengai_uoasa'), R = N.rand(4411), SW = { mise: 0, sagyou: 1, suisou: 2 };
    var pn_ = 0;
    function patch(k, u, v, w, d, c, a, rz) { M.men(k, u, 0.0033 + (pn_++ % 6) * 0.0004, v, w, d, 'ue', { c: c, a: Math.min(0.55, a * 1.9), mat: 'tr', t: 'wa', rz: rz || 0 }); }
    function kabeSimi(k, u, yy, v, w, h, muki, c, a) { M.men(k, u, yy, v, w, h, muki, { c: c, a: a, mat: 'tr', t: 'wa' }); }
    function sakana(k, u, yb, v, kind, ry, s) {
      s = s || 1; var P = {
        aji: ['#9fb4c0', '#5f7f94', '#e8c24a'], saba: ['#c8d4d8', '#2f5a6a', '#2a3a4a'], iwashi: ['#d8e0e4', '#5a7a90', '#2a4a60'],
        tai: ['#e8a0a0', '#d0403a', '#c8302a'], katsuo: ['#a8b4c0', '#2a3a6a', '#1f2a4a'], ika: ['#f4e8e4', '#e8c8c0', '#e8c8c0'], ebi: ['#f09a4a', '#e0702a', '#e0702a']
      }[kind], L = { aji: 0.15, saba: 0.18, iwashi: 0.1, tai: 0.2, katsuo: 0.26, ika: 0.17, ebi: 0.1 }[kind] * s, W = { aji: 0.034, saba: 0.04, iwashi: 0.024, tai: 0.07, katsuo: 0.06, ika: 0.04, ebi: 0.03 }[kind] * s;
      var du = Math.sin(ry), dv = Math.cos(ry);
      M.tama(k, u, yb + W * 0.7, v, W, W * 0.8, L, { c: P[0], n: 8, ry: ry });
      M.tama(k, u, yb + W * 1.15, v, W * 0.8, W * 0.45, L * 0.9, { c: P[1], n: 7, ry: ry });
      M.tama(k, u + du * L * 0.9, yb + W * 0.7, v + dv * L * 0.9, W * 0.55, W * 0.7, L * 0.2, { c: P[2], n: 5, ry: ry });
      M.tama(k, u - du * L * 0.68 + dv * W * 0.5, yb + W * 0.9, v - dv * L * 0.68 - du * W * 0.5, 0.008, 0.008, 0.008, { c: '#1a1a1a', n: 4 });
      if (kind === 'ika') for (var t = -1; t <= 1; t++) M.tama(k, u + du * L * 0.9 + dv * t * 0.02, yb + W * 0.5, v + dv * L * 0.9 - du * t * 0.02, 0.008, 0.008, 0.07, { c: '#f0dcd4', n: 4, ry: ry });
    }
    var kM = S.heya(1, 'mise'), kC = S.heya(2, 'sagyou');
    M.heya(kM, 'mise', { yuka: 'yuka_nure', kabe: 'tile_shiro', habaki: '#c8c8c0', kabeSide: { oku: { t: 'shikkui' } } });
    SN.keikou(M, kM, 1.8, 3.2, 3.6, 2.7, SW.mise, { c: '#f4faff' }); SN.keikou(M, kM, 4.0, 5.4, 3.6, 2.7, SW.mise, { c: '#f4faff' });
    M.lamp(2.5, 2.2, 3.6, '#e6eef6', 4.2, 0.6, 'mise', 1); M.lamp(4.7, 2.2, 3.6, '#e6eef6', 3.8, 0.55, 'mise', 1);
    M.mado(-0.8, 1.6, 3.6, 'shoumen', 7.0, 1.0, 1);
    M.box(kM, 0.08, 0.22, 0.0, 0.004, 0.2, 7.08, { c: '#4a5054' }); M.men(kM, 0.6, 0.006, 6.25, 1.0, 1.3, 'ue', { c: '#3a4a5a', a: 0.6, mat: 'tr', t: 'wa' }); M.box(kM, 2.2, 6.0, 0.0, 0.004, 2.0, 2.12, { c: '#4a5054' });
    [[0.3, 0.9, 0.62], [0.9, 1.5, 0.82]].forEach(function (d, i) {
      M.box(kM, d[0], d[1], 0, d[2], 0.5, 5.5, { t: 'stain', c: '#ffffff', sita: 0.25 });
      M.box(kM, d[0] + 0.02, d[1] - 0.02, d[2], d[2] + 0.07, 0.55, 5.45, { t: 'koori', c: '#ffffff', sita: 0 });
      var KS = ['aji', 'iwashi', 'saba', 'tai', 'katsuo', 'ika', 'ebi', 'aji', 'iwashi', 'tai', 'saba', 'katsuo', 'ika', 'aji'];
      for (var f = 0; f < 14; f++) {
        var fv = 0.72 + f * 0.355 + yr(R, 0.04), fu = (d[0] + d[1]) / 2 + yr(R, 0.09), kd = KS[(f + i * 4) % 14], ryy = (kd === 'iwashi' || kd === 'aji') && R() < 0.5 ? 1.57 + yr(R, 0.5) : yr(R, 0.45);
        sakana(kM, fu, d[2] + 0.06, fv, kd, ryy, 0.95 + R() * 0.2);
        if (kd === 'iwashi') { sakana(kM, fu + 0.08, d[2] + 0.065, fv + 0.05, 'iwashi', ryy + 0.5, 1); sakana(kM, fu - 0.07, d[2] + 0.065, fv - 0.04, 'iwashi', ryy - 0.4, 1); }
        if (f % 3 === 0) M.men(kM, d[0] - 0.005, d[2] - 0.08, fv, 0.16, 0.08, 'mae', { t: SN.fuda(A, ['あじ', 'さば', 'いか', 'ぶり'][f % 4], { iro: '#c0302a', w: 64, h: 32 }) });
      }
      for (var ic2 = 0; ic2 < 16; ic2++) { var qu = d[0] + 0.05 + R() * 0.4, qv = 0.7 + R() * 4.6; M.box(kM, qu, qu + 0.05, d[2] + 0.04, d[2] + 0.09, qv, qv + 0.06, { c: '#f2fbfd', kado: 0 }); }
      M.box(kM, d[0] - 0.012, d[0] + 0.02, d[2] - 0.01, d[2] + 0.1, 0.48, 5.52, { c: '#c8ccd0', kado: 0.004 }); M.box(kM, d[1] - 0.02, d[1] + 0.012, d[2] - 0.01, d[2] + 0.1, 0.48, 5.52, { c: '#c8ccd0', kado: 0.004 });
      M.box(kM, d[0] - 0.012, d[1] + 0.012, d[2] - 0.01, d[2] + 0.1, 0.48, 0.515, { c: '#c8ccd0', kado: 0.004 }); M.box(kM, d[0] - 0.012, d[1] + 0.012, d[2] - 0.01, d[2] + 0.1, 5.485, 5.52, { c: '#c8ccd0', kado: 0.004 });
      M.box(kM, d[0] - 0.02, d[0] + 0.05, 0.02, 0.07, 0.6, 5.4, { c: '#5a6066', kado: 0.004 });
    });
    [[0.35, 0.12], [1.62, 5.75]].forEach(function (p) { for (var b = 0; b < 3; b++) M.box(kM, p[0], p[0] + 0.64, b * 0.17, b * 0.17 + 0.16, p[1] - 0.17 + yr(R, 0.02), p[1] + 0.17, { c: '#f6f8f8', sita: 0.12 }); });
    for (var tb = 0; tb < 4; tb++) M.box(kM, 2.25, 2.85, tb * 0.05, tb * 0.05 + 0.045, 0.9, 1.3, { c: '#3a7ac0' });
    M.box(kM, 3.58, 4.42, 0.84, 0.88, 4.38, 7.22, { t: 'stain', c: '#ffffff', sita: 0.1, kado: 0.012 });
    M.box(kM, 3.62, 4.38, 0.78, 0.84, 4.42, 7.18, { c: '#9aa0a6', sita: 0.2 });
    [[3.64, 4.46], [4.3, 4.46], [3.64, 7.12], [4.3, 7.12]].forEach(function (p) { M.box(kM, p[0], p[0] + 0.06, 0, 0.78, p[1], p[1] + 0.06, { c: '#b8bec4', kado: 0.006 }); });
    M.box(kM, 3.64, 3.68, 0.5, 0.53, 4.46, 7.18, { c: '#b8bec4', kado: 0.003 }); M.box(kM, 4.32, 4.36, 0.5, 0.53, 4.46, 7.18, { c: '#b8bec4', kado: 0.003 });
    M.box(kM, 3.7, 4.3, 0.88, 0.92, 4.9, 6.0, { c: '#f2ece0' }); M.box(kM, 3.95, 4.05, 0.92, 0.93, 5.1, 5.45, { c: '#d8dce0' });
    M.box(kM, 3.75, 4.15, 0.88, 0.98, 6.4, 6.75, { c: '#e8e8e4' }); M.men(kM, 3.745, 0.95, 6.57, 0.2, 0.05, 'mae', { c: '#2a3a2a', e: 0.6 });
    M.box(kM, 1.8, 3.4, 0, 0.9, 0.08, 0.75, { c: '#f2f2ee', sita: 0.2 }); M.box(kM, 1.82, 3.38, 0.9, 0.93, 0.1, 0.73, { c: '#c8ccd0' });
    M.box(kM, 3.6, 4.4, 0, 1.8, 0.08, 0.75, { t: 'stain', c: '#ffffff', sita: 0.2 });
    M.box(kM, 4.6, 5.8, 0, 1.75, 0.08, 0.72, { c: '#f0f0ec', sita: 0.2 }); M.box(kM, 5.15, 5.2, 0.8, 1.5, 0.72, 0.76, { c: '#8a8e92' });
    M.box(kM, 5.2, 6.0, 0, 0.7, 6.5, 7.2, { c: '#5a6a7a', sita: 0.2 });
    M.box(kM, 5.22, 5.98, 0.7, 1.2, 6.52, 7.18, { t: 'garasu', c: '#a8d8f0', mat: 'tr', a: 0.45 });
    M.box(kM, 5.25, 5.95, 0.7, 1.1, 6.55, 7.15, { c: '#5ab0e0', e: 2 + SW.suisou, mat: 'tr', a: 0.35 });
    for (var bb = 0; bb < 8; bb++) M.tama(kM, 5.3 + R() * 0.6, 0.74, 6.6 + R() * 0.5, 0.04, 0.03, 0.05, { c: ['#c8b098', '#6a5a4a', '#e8d8c0'][bb % 3], n: 6 });
    M.lamp(5.6, 1.0, 6.4, '#7ac8f0', 1.6, 0.6, 'suisou', 1);
    M.men(kM, 2.6, 1.85, 7.17, 1.3, 0.98, 'minami', { t: 'sakana_ita' });
    M.box(kM, 6.3, 6.45, 0, 0.36, 0.2, 0.32, { c: '#f2c230' }); M.box(kM, 6.5, 6.65, 0, 0.36, 0.2, 0.32, { c: '#f2c230' });
    M.box(kM, 6.3, 6.75, 1.55, 1.58, 0.1, 0.13, { c: '#8a8e92' }); M.box(kM, 6.35, 6.7, 0.75, 1.55, 0.12, 0.14, { c: '#3a5a8a' });
    M.tsutsu(kM, 1.3, 0.6, 0.13, 0.16, 0.08, { c: '#3a8a4a', n: 12, rx: Math.PI / 2 });
    M.box(kM, 6.1, 7.4, 0.72, 0.76, 5.4, 7.2, { t: 'ki_akarui', c: '#ffffff', sita: 0.1 });
    M.box(kM, 6.15, 7.35, 0, 0.72, 6.9, 7.18, { c: '#8a6a48' }); M.box(kM, 6.15, 7.35, 0, 0.72, 5.42, 5.5, { c: '#8a6a48' });
    M.box(kM, 6.3, 6.55, 0.76, 0.84, 6.6, 6.85, { c: '#f2ece0' }); M.box(kM, 6.8, 7.1, 0.76, 0.78, 5.8, 6.2, { c: '#3a5a8a' });
    M.box(kM, 7.0, 7.3, 1.2, 1.6, 7.17, 7.2, { c: '#f4f0e6' });
    patch(kM, 2.4, 3.4, 1.6, 1.0, '#9ec2d6', 0.2, 0.3); patch(kM, 1.9, 1.6, 1.0, 0.8, '#9ec2d6', 0.18, -0.4); patch(kM, 4.8, 2.6, 1.4, 0.9, '#9ec2d6', 0.16, 0.2); patch(kM, 2.8, 5.6, 1.0, 0.7, '#9ec2d6', 0.18);
    patch(kM, 3.2, 1.2, 2.0, 1.0, '#3a4046', 0.14); patch(kM, 5.4, 4.4, 1.4, 1.6, '#3a4046', 0.14); patch(kM, 1.8, 6.4, 1.6, 1.0, '#3a4046', 0.16); patch(kM, 0.9, 6.2, 0.9, 1.2, '#dfe8ec', 0.12);
    for (var sc = 0; sc < 14; sc++) M.tama(kM, 0.5 + R() * 3.2, 0.006, 0.7 + R() * 5.2, 0.012, 0.004, 0.012, { c: '#d8e4ea', n: 4, e: 0.15 });
    for (var ic = 0; ic < 10; ic++) { var iu = 0.2 + R() * 2.6, iv = 0.7 + R() * 4.6, isz = 0.03 + R() * 0.04; M.box(kM, iu, iu + isz, 0, 0.02 + isz * 0.5, iv, iv + isz * 1.2, { c: '#eef8fa', kado: 0 }); }
    M.tsutsu(kM, 1.9, 0.0, 3.4, 0.1, 0.006, { c: '#5a6066', n: 10 }); for (var dg = 0; dg < 4; dg++) M.box(kM, 1.82 + dg * 0.05, 1.84 + dg * 0.05, 0.006, 0.011, 3.3, 3.5, { c: '#2f3438', kado: 0 });
    kabeSimi(kM, 2.6, 0.5, 0.11, 1.8, 0.7, 'kita', '#9aa8b0', 0.24); kabeSimi(kM, 5.0, 0.55, 0.11, 1.2, 0.6, 'kita', '#9aa8b0', 0.22); kabeSimi(kM, 4.4, 2.2, 0.11, 1.0, 0.4, 'kita', '#b8a890', 0.2);
    M.box(kM, 3.62, 4.38, 0.19, 0.215, 4.44, 7.16, { c: '#a0a6ac', kado: 0.004 });
    M.box(kM, 3.7, 4.3, 0.215, 0.4, 4.55, 5.2, { c: '#f6f8f8', sita: 0.12, kado: 0.02 }); M.box(kM, 3.7, 4.3, 0.215, 0.4, 5.3, 5.95, { c: '#f6f8f8', sita: 0.12, kado: 0.02 });
    M.tsutsu(kM, 4.0, 0.215, 6.5, 0.14, 0.32, { c: '#3a7ac0', r2: 0.16, n: 10 }); M.tsutsu(kM, 4.0, 0.52, 6.5, 0.15, 0.015, { c: '#2a6ab0', n: 10 });
    M.tsutsu(kM, 3.95, 0.215, 6.9, 0.1, 0.12, { c: '#c8ccd0', r2: 0.12, n: 10 }); M.tama(kM, 3.95, 0.34, 6.9, 0.1, 0.05, 0.1, { c: '#e8e0d0', n: 7 });
    M.box(kM, 3.75, 4.25, 0.04, 0.17, 4.55, 5.3, { c: '#8a6a48', sita: 0.15, kado: 0.01 });
    sakana(kM, 4.0, 0.925, 5.3, 'tai', 0.5, 0.9); sakana(kM, 4.05, 0.925, 5.62, 'aji', -0.4, 1);
    M.tama(kM, 4.18, 0.91, 5.75, 0.025, 0.02, 0.035, { c: '#d0403a', n: 6 }); M.box(kM, 3.8, 3.88, 0.88, 0.89, 5.55, 5.9, { c: '#e8d8d0', kado: 0 });
    M.tsutsu(kM, 3.92, 0.88, 6.1, 0.1, 0.06, { c: '#c8ccd0', r2: 0.12, n: 10 }); for (var gv = 0; gv < 3; gv++) M.tama(kM, 3.9 + gv * 0.03, 0.95 + gv * 0.01, 6.1 + (gv - 1) * 0.03, 0.05, 0.02, 0.04, { c: '#f4b8a0', n: 6 });
    M.tama(kM, 4.2, 0.9, 6.15, 0.05, 0.02, 0.08, { c: '#f0d848', n: 6 }); M.tama(kM, 4.28, 0.9, 6.2, 0.045, 0.02, 0.07, { c: '#f0d848', n: 6, ry: 0.5 });
    M.box(kM, 3.7, 3.74, 0.88, 0.89, 4.5, 4.8, { c: '#a8acb0', kado: 0 });
    M.box(kM, 3.6, 4.4, 1.28, 1.3, 7.1, 7.18, { c: '#4a4e52', kado: 0.004 });
    [3.7, 3.88, 4.06, 4.24].forEach(function (u, i) { M.box(kM, u - 0.015 - i * 0.002, u + 0.015 + i * 0.002, 1.3, 1.3 + 0.22 + i * 0.02, 7.1, 7.115, { c: '#c8ccd0', kado: 0.002 }); M.box(kM, u - 0.014, u + 0.014, 1.05 - i * 0.02, 1.3, 7.1, 7.125, { c: '#7a4a2a', kado: 0.004 }); });
    M.box(kM, 0.7, 1.5, 1.95, 1.98, 7.1, 7.2, { t: 'ki_akarui', c: '#ffffff', sita: 0.1 });
    M.box(kM, 0.95, 1.25, 1.98, 2.18, 7.12, 7.2, { t: 'ki_akarui', c: '#f4e6c8', sita: 0.1 }); M.box(kM, 0.9, 1.3, 2.18, 2.22, 7.1, 7.2, { c: '#5a4a3a', kado: 0.01 });
    M.tsutsu(kM, 0.78, 1.98, 7.14, 0.02, 0.1, { c: '#3a6a3a', n: 5 }); M.tsutsu(kM, 1.42, 1.98, 7.14, 0.02, 0.1, { c: '#3a6a3a', n: 5 }); M.men(kM, 1.1, 2.08, 7.115, 0.1, 0.08, 'minami', { c: '#fbf8ee' });
    [[1.95, 1.9, '#c8302a'], [2.45, 1.82, '#2a5a9a'], [2.95, 1.9, '#c8302a']].forEach(function (f, i) {
      M.men(kM, f[0], 1.6, 0.11 + i * 0.0008, 0.46, 0.78, 'kita', { c: f[2] }); M.tama(kM, f[0], 1.65, 0.118 + i * 0.0008, 0.12, 0.12, 0.002, { c: '#fbf8ee', n: 8 });
      M.men(kM, f[0], 1.24, 0.1115 + i * 0.0008, 0.46, 0.05, 'kita', { c: '#f4e8c0' });
    });
    M.box(kM, 1.8, 3.2, 2.06, 2.075, 0.08, 0.1, { c: '#6a5040', kado: 0.003 });
    M.box(kM, 4.7, 4.72, 1.7, 2.7, 3.0, 3.02, { c: '#c8b08a', kado: 0 });
    for (var hm = 0; hm < 4; hm++) { M.tama(kM, 4.71, 1.55 + hm * 0.0, 3.0 + 0.0, 0.001, 0.001, 0.001, { c: '#c8b08a', n: 3 }); M.tama(kM, 4.71, 1.7 + hm * 0.17, 3.01, 0.1, 0.07, 0.01, { c: ['#c8a66a', '#b88a4a', '#d8b878', '#c0966a'][hm], n: 7 }); }
    M.tsutsu(kM, 5.9, 0.7, 6.55, 0.02, 0.3, { c: '#3a3e42', n: 5 }); M.box(kM, 5.55, 5.6, 0.3, 0.7, 6.6, 6.62, { c: '#2a2e32', kado: 0 });
    for (var bq = 0; bq < 6; bq++) M.tama(kM, 5.75, 0.78 + bq * 0.075, 6.9, 0.012 + bq * 0.002, 0.012, 0.012 + bq * 0.002, { c: '#d8f0ff', n: 5, mat: 'tr', a: 0.6 });
    M.tsutsu(kM, 5.1, 0, 6.2, 0.12, 0.28, { c: '#e8e4d8', r2: 0.14, n: 10 }); M.tsutsu(kM, 5.1, 0.28, 6.2, 0.13, 0.01, { c: '#8a8e92', n: 10 });
    M.box(kM, 6.7, 6.75, 0.76, 0.8, 5.5, 5.8, { c: '#7a4a2a', kado: 0.003 }); for (var ab = 0; ab < 3; ab++) M.box(kM, 6.69, 6.76, 0.77, 0.79, 5.52 + ab * 0.1, 5.54 + ab * 0.1, { c: '#2a2a2a', kado: 0 });
    M.box(kM, 6.9, 7.2, 0.76, 0.8, 6.4, 6.7, { c: '#fbf8ee', kado: 0 }); M.box(kM, 6.95, 7.25, 0.8, 0.82, 6.42, 6.72, { c: '#f2e8d4', kado: 0 });
    M.box(kM, 7.2, 7.38, 0.76, 0.9, 6.8, 7.15, { c: '#5a4a3a', kado: 0.01 }); M.tsutsu(kM, 7.2, 0.86, 6.9, 0.012, 0.025, { c: '#c8a040', n: 5, rz: 1.5708 });
    M.tsutsu(kM, 6.5, 0.76, 5.5, 0.03, 0.06, { c: '#f4f0e6', r2: 0.026, n: 8 }); M.tama(kM, 6.3, 0.2, 6.5, 0.2, 0.05, 0.2, { c: '#6a7aa8', n: 8 });
    M.box(kM, 5.25, 5.5, 0.9, 1.3, 0.1, 0.12, { c: '#2a4a8a', kado: 0.01 }); M.men(kM, 4.6, 1.05, 0.112, 0.4, 0.5, 'kita', { c: '#f4f0e6' });
    M.men(kM, 0.34, 0.22, 5.75, 0.3, 0.12, 'mae', { c: '#c0302a' }); M.men(kM, 0.34, 0.1, 5.75, 0.24, 0.06, 'mae', { c: '#f4f6f6' });
    M.men(kM, 7.48, 1.45, 3.5, 1.8, 0.9, 'mae', { t: 'noren_uo', a: 1 });
    M.men(kM, 7.52, 1.45, 3.5, 1.8, 0.9, 'oku', { t: 'noren_uo', a: 1 });
    M.box(kM, 7.47, 7.5, 1.9, 1.93, 2.55, 4.45, { c: '#6a5040' });
    M.heya(kC, 'sagyou', { yuka: 'yuka_nure', kabe: 'tile_shiro', habaki: '#c8c8c0', kabeSide: { oku: { t: 'shikkui' } } });
    [[8.5, 2.3], [8.5, 5.0], [10.4, 3.6]].forEach(function (p) { SN.keikou(M, kC, p[0], p[0] + 1.3, p[1], 2.7, SW.sagyou, { c: '#f4faff' }); M.lamp(p[0] + 0.65, 2.2, p[1], '#e6eef6', 4.0, 0.55, 'sagyou', 2); });
    patch(kC, 9.5, 3.4, 1.6, 1.0, '#9ec2d6', 0.2, 0.3); patch(kC, 10.6, 5.6, 1.2, 0.8, '#9ec2d6', 0.18, -0.3); patch(kC, 8.4, 4.8, 1.0, 0.7, '#9ec2d6', 0.16); patch(kC, 9.6, 2.9, 2.0, 0.6, '#3a4046', 0.12);
    M.box(kC, 7.9, 11.8, 0, 0.004, 4.85, 5.0, { c: '#4a5054' }); for (var dgs = 0; dgs < 20; dgs++) M.box(kC, 7.95 + dgs * 0.195, 8.1 + dgs * 0.195, 0.004, 0.009, 4.87, 4.98, { c: '#2f3438', kado: 0 });
    M.box(kC, 8.4, 9.5, 0, 1.9, 0.08, 0.85, { c: '#d9dcde', sita: 0.2, kado: 0.01 }); M.box(kC, 8.4, 9.5, 0, 0.1, 0.08, 0.85, { c: '#5a5e62' });
    M.box(kC, 8.95, 8.96, 0.1, 1.9, 0.86, 0.87, { c: '#8a8e92', kado: 0 }); M.box(kC, 8.88, 8.92, 0.95, 1.4, 0.86, 0.9, { c: '#aab0b4', kado: 0.004 }); M.box(kC, 8.99, 9.03, 0.95, 1.4, 0.86, 0.9, { c: '#aab0b4', kado: 0.004 });
    M.box(kC, 8.6, 8.75, 1.55, 1.7, 0.86, 0.875, { c: '#3a4a3a', e: 0.4 });
    M.box(kC, 9.7, 11.0, 0, 0.9, 0.08, 0.8, { c: '#f2f2ee', sita: 0.2 }); M.box(kC, 9.68, 11.02, 0.88, 0.93, 0.06, 0.82, { c: '#c8ccd0', kado: 0.01 });
    M.box(kC, 9.0, 11.4, 0.86, 0.9, 1.7, 2.5, { c: '#c4c8cc', kado: 0.01 });
    [[9.06, 1.76], [11.28, 1.76], [9.06, 2.38], [11.28, 2.38]].forEach(function (q) { M.box(kC, q[0], q[0] + 0.06, 0, 0.86, q[1], q[1] + 0.06, { c: '#a8acb0', kado: 0.004 }); });
    M.box(kC, 9.06, 11.34, 0.3, 0.33, 1.76, 2.44, { c: '#a8acb0', kado: 0.003 });
    M.box(kC, 9.4, 10.1, 0.9, 0.93, 1.9, 2.3, { c: '#f2ece0', kado: 0.01 }); sakana(kC, 9.75, 0.93, 2.1, 'katsuo', 0.4, 1); M.box(kC, 10.3, 10.34, 0.9, 0.915, 2.0, 2.28, { c: '#e8eaec' }); M.box(kC, 10.3, 10.34, 0.915, 0.92, 2.0, 2.2, { c: '#5a5e62' });
    M.box(kC, 10.7, 11.2, 0.9, 1.0, 1.9, 2.3, { c: '#f6f8f8', sita: 0.12, kado: 0.02 }); M.box(kC, 10.72, 11.18, 1.0, 1.02, 1.92, 2.28, { c: '#c0302a', kado: 0 });
    sakana(kC, 10.95, 1.02, 2.1, 'aji', 0.3, 0.9);
    M.box(kC, 8.3, 10.3, 0, 0.85, 6.5, 7.22, { c: '#c4c8cc', kado: 0.01 }); M.box(kC, 8.3, 10.3, 0.85, 0.9, 6.5, 7.22, { c: '#b8bcc0', kado: 0.01 });
    [8.45, 9.4].forEach(function (u) { M.box(kC, u, u + 0.8, 0.78, 0.86, 6.62, 7.1, { c: '#7a8084' }); });
    M.tsutsu(kC, 9.25, 0.9, 7.08, 0.02, 0.34, { c: '#c8ccd0', n: 6 }); M.box(kC, 9.2, 9.3, 1.22, 1.26, 6.98, 7.1, { c: '#c8ccd0' });
    M.tsutsu(kC, 8.15, 1.1, 7.2, 0.19, 0.06, { c: '#2a8a4a', n: 14, rx: Math.PI / 2 }); M.tsutsu(kC, 8.15, 1.1, 7.2, 0.11, 0.07, { c: '#1a5a2a', n: 12, rx: Math.PI / 2 });
    M.box(kC, 8.9, 9.6, 0.2, 0.55, 6.6, 7.1, { c: '#2f6ab0', sita: 0.1 });
    M.box(kC, 11.2, 12.0, 0, 1.5, 3.9, 4.9, { c: '#e6e8ea', sita: 0.2, kado: 0.01 }); M.box(kC, 11.2, 11.24, 0.4, 1.2, 4.0, 4.8, { c: '#aab0b4' }); M.box(kC, 11.19, 11.23, 1.3, 1.45, 4.1, 4.7, { c: '#3a7ac0', e: 0.3 });
    M.box(kC, 11.55, 12.0, 0.0, 1.9, 0.2, 3.4, { c: '#a8acb0', sita: 0.1 });
    for (var sh2 = 0; sh2 < 4; sh2++) { M.box(kC, 11.5, 12.0, 0.3 + sh2 * 0.5, 0.33 + sh2 * 0.5, 0.2, 3.4, { c: '#8a8e92' }); for (var sb = 0; sb < 4; sb++) M.box(kC, 11.55, 11.95, 0.33 + sh2 * 0.5, 0.78 + sh2 * 0.5 - 0.02, 0.28 + sb * 0.78, 0.28 + sb * 0.78 + 0.66, { c: sb % 3 === 2 ? '#3a7ac0' : '#f6f8f8', sita: 0.12, kado: 0.02 }); }
    M.box(kC, 8.1, 8.14, 0.0, 1.1, 5.4, 5.8, { c: '#3a5a8a' }); M.box(kC, 8.1, 8.5, 0.12, 0.15, 5.4, 5.8, { c: '#3a5a8a' }); M.tsutsu(kC, 8.3, 0.0, 5.3, 0.06, 0.04, { c: '#2a2e32', n: 8, rz: 1.5708 }); M.tsutsu(kC, 8.3, 0.0, 5.9, 0.06, 0.04, { c: '#2a2e32', n: 8, rz: 1.5708 });
    M.box(kC, 8.3, 8.6, 0, 0.36, 0.2, 0.32, { c: '#f2c230' }); M.box(kC, 8.3, 8.6, 0, 0.36, 0.4, 0.52, { c: '#f2c230' });
    M.box(kC, 9.6, 10.6, 1.28, 1.3, 7.18, 7.24, { c: '#4a4e52', kado: 0.004 }); [9.75, 9.95, 10.15, 10.35].forEach(function (u) { M.box(kC, u, u + 0.03, 1.02, 1.3, 7.19, 7.215, { c: '#c8ccd0', kado: 0 }); M.box(kC, u, u + 0.03, 0.96, 1.02, 7.19, 7.215, { c: '#5a4030', kado: 0 }); });
    M.box(kC, 11.9, 12.0, 0, 2.05, 5.66, 5.72, { c: '#c9c6bc' }); M.box(kC, 11.9, 12.0, 0, 2.05, 6.78, 6.84, { c: '#c9c6bc' }); M.box(kC, 11.9, 12.0, 2.05, 2.11, 5.66, 6.84, { c: '#c9c6bc' });
    M.box(kC, 11.4, 12.0, 0, 0.03, 5.5, 7.0, { c: '#b9b6ae' });
    return kihonJikan(M, { mise: 1, suisou: 1, sagyou: 1 }, { SW: SW, iro: function (t) { return t === 'yuugata' ? '#fff4e6' : null; } });
  });
  N.heya.shoutengai_yaoya = SN.nido(function (S) {
    SN.atlas(S);
    var A = S.A;
    A.add('shiba', 64, 64, function (g, w, h) { E.fill(g, '#4f9a4a', 0, 0, w, h); E.tsubu(g, w, h, 600, '#7ac06a', 0.6, 1, 4); E.tsubu(g, w, h, 300, '#2f6a2f', 0.5, 1, 7); }, 0.5);
    A.add('danbooru', 64, 64, function (g, w, h) { E.fill(g, '#c8a070', 0, 0, w, h); E.fill(g, '#b08a5a', 0, h * 0.48, w, 4); E.ji(g, 'やさい', w / 2, h * 0.3, 12, '#3a6a3a', { align: 'center', base: 'middle', font: N.FONT, w: 800 }); }, 1, true);
    var M = SN.mise(S, 'shoutengai_yaoya'), R = N.rand(5021), SW = { denkyu: 0, case_: 1 };
    var k = S.heya(1, 'mise');
    M.heya(k, 'mise', { yuka: 'yuka_hai', kabe: 'shikkui', habaki: '#a89a88' });
    M.mado(-0.8, 1.6, 3.2, 'shoumen', 6.5, 1.0, 1);
    [[0.9, 1.6], [2.4, 3.2], [0.9, 4.8], [3.2, 4.4]].forEach(function (p) { SN.denkyu(M, k, p[0], p[1], 2.7, 1.95, SW.denkyu, { kasa: '#3a5a3a' }); M.lamp(p[0], 1.85, p[1], '#ffd9a0', 3.2, 0.75, 'denkyu', 1); });
    var YASAI = [
      { na: '新玉ねぎ', c: ['#f2e6b8', '#e8d8a0'], r: 0.05 }, { na: 'キャベツ', c: ['#9ac86a', '#b8d888'], r: 0.08 }, { na: 'いちご', c: ['#e8303a', '#d82a30'], r: 0.025 },
      { na: 'たけのこ', c: ['#c89a5a', '#a87a40'], r: 0.06, naga: true }, { na: '新じゃが', c: ['#e8c88a', '#d8b070'], r: 0.04 }, { na: 'トマト', c: ['#e8483a'], r: 0.04 },
      { na: 'きゅうり', c: ['#3f7a2f'], r: 0.02, naga: true }, { na: 'にんじん', c: ['#f0802a'], r: 0.025, naga: true }, { na: 'みかん', c: ['#f6a020'], r: 0.04 }
    ];
    function zaru(u, y, v, Y) {
      M.tsutsu(k, u, y, v, 0.17, 0.05, { c: '#c8a46a', r2: 0.2, n: 12 });
      var n = Y.naga ? 6 : 7 + ((R() * 3) | 0), rr = Y.r * 1.35;
      for (var i = 0; i < n; i++) {
        var c = Y.c[(R() * Y.c.length) | 0];
        if (Y.naga) M.tama(k, u + yr(R, 0.09), y + 0.06 + i * 0.018, v + yr(R, 0.07), rr, rr, rr * 3.5, { c: c, n: 6, ry: R() * 3 });
        else M.tama(k, u + yr(R, 0.1), y + 0.04 + rr + (i > 4 ? rr * 1.2 : 0), v + yr(R, 0.1), rr, rr * 0.9, rr, { c: c, n: 6 });
      }
    }
    [[0.15, 1.3, 1], [5.07, 6.22, -1]].forEach(function (s, si) {
      for (var d = 0; d < 3; d++) {
        var ua = 0.2 + d * 0.0, h = 0.5 + d * 0.18, va = s[2] > 0 ? s[0] + d * 0.36 : s[1] - (d + 1) * 0.36 + 0.0, vb = va + 0.4;
        if (s[2] < 0) { va = s[1] - 0.4 - d * 0.36; vb = va + 0.4; } else { va = s[1] - 0.4 - (2 - d) * 0.36; vb = va + 0.4; va = s[0] + d * 0.36; vb = va + 0.38; }
        M.box(k, 0.2, 2.6, 0, h - 0.03, va, vb, { t: 'ki_koi', c: '#ffffff', sita: 0.25 });
        M.box(k, 0.2, 2.6, h - 0.03, h, va, vb, { t: 'shiba', c: '#ffffff', sita: 0 });
        for (var z = 0; z < 5; z++) { var Y = YASAI[(si * 4 + d * 2 + z) % YASAI.length]; zaru(0.45 + z * 0.48, h, (va + vb) / 2, Y); if (d === 0 && z % 2 === 0) M.men(k, 0.19, h - 0.12, (va + vb) / 2, 0.36, 0.13, 'mae', { t: SN.fuda(A, Y.na + ' ' + (100 + (z * 37) % 200), { iro: '#c0302a', w: 128, h: 40 }) }); }
      }
    });
    M.box(k, 1.2, 2.4, 0, 0.75, 2.4, 4.0, { t: 'ki_koi', c: '#ffffff', sita: 0.3 });
    M.box(k, 1.24, 2.36, 0.75, 0.775, 2.46, 3.94, { t: 'shiba', c: '#ffffff', sita: 0 });
    [[1.2, 2.4, 2.4, 2.47], [1.2, 2.4, 3.93, 4.0], [1.2, 1.27, 2.4, 4.0], [2.33, 2.4, 2.4, 4.0]].forEach(function (e) { M.box(k, e[0], e[1], 0.75, 0.84, e[2], e[3], { t: 'ki_koi', c: '#ffffff', sita: 0 }); });
    for (var p = 0; p < 8; p++) { var pu = 1.4 + (p % 2) * 0.5, pv = 2.6 + ((p / 2) | 0) * 0.35; M.box(k, pu - 0.12, pu + 0.12, 0.75, 0.8, pv - 0.08, pv + 0.08, { c: '#f4f4f0' }); for (var q = 0; q < 4; q++) M.tama(k, pu - 0.07 + (q % 2) * 0.12, 0.82, pv - 0.03 + ((q / 2) | 0) * 0.06, 0.025, 0.025, 0.025, { c: '#e8303a', n: 5 }); }
    M.men(k, 1.19, 0.6, 3.2, 0.5, 0.16, 'mae', { t: SN.fuda(A, 'いちご 1パック 380', { iro: '#c0302a', w: 192, h: 48 }) });
    for (var b = 0; b < 3; b++) M.box(k, 3.25, 3.75, b * 0.3, b * 0.3 + 0.29, 0.9 + yr(R, 0.03), 1.4, { t: { mae: 'danbooru', s: 'shiro' }, fit: 'mae', c: '#c8a070', sita: 0.15 });
    M.box(k, 3.8, 5.9, 0, 0.9, 0.08, 0.8, { c: '#f2f2ee', sita: 0.2 }); M.box(k, 3.8, 5.9, 0.9, 1.55, 0.08, 0.2, { c: '#e8e8e4' });
    M.box(k, 3.82, 5.88, 0.9, 1.4, 0.2, 0.78, { t: 'garasu', c: '#d8f0f8', mat: 'tr', a: 0.25 });
    for (var hz = 0; hz < 6; hz++) M.tama(k, 4.0 + hz * 0.32, 0.98, 0.45, 0.1, 0.07, 0.12, { c: ['#5aa04a', '#8ac06a', '#3f8a3f'][hz % 3], n: 6 });
    M.box(k, 3.82, 5.88, 1.5, 1.53, 0.2, 0.25, { c: '#ffffff', e: 2 + SW.case_ });
    M.box(k, 4.4, 5.6, 0, 0.85, 5.3, 6.2, { t: 'ki_koi', c: '#ffffff', sita: 0.2 }); M.box(k, 4.6, 4.95, 0.85, 0.95, 5.5, 5.85, { c: '#e8e8e4' }); M.box(k, 5.1, 5.45, 0.85, 1.0, 5.55, 5.95, { c: '#5a5e62' });
    M.box(k, 3.0, 3.01, 1.55, 2.7, 3.6, 3.61, { c: '#3a3a3a' }); M.tsutsu(k, 3.0, 1.45, 3.6, 0.16, 0.1, { c: '#c8a46a', r2: 0.2, n: 10 });
    var patch = function (kk, u, v, w, d, c, a, rz) { patchM(M, kk, u, v, w, d, c, a, rz); }, simi = function (kk, u, yy, v, w, h, mk, c, a) { simiM(M, kk, u, yy, v, w, h, mk, c, a); };
    patch(k, 2.0, 2.0, 2.2, 1.6, '#6a5a40', 0.16); patch(k, 1.0, 4.2, 1.8, 1.4, '#6a5a40', 0.14); patch(k, 3.8, 3.6, 1.6, 1.4, '#e8e0d0', 0.14, 0.4); patch(k, 4.8, 1.8, 1.4, 1.0, '#7a98a8', 0.18); patch(k, 1.6, 0.9, 1.8, 0.7, '#4a7a3a', 0.14); patch(k, 3.0, 5.2, 1.6, 0.9, '#6a5a40', 0.16);
    for (var lf = 0; lf < 14; lf++) M.tama(k, 0.5 + R() * 4.6, 0.007, 0.5 + R() * 5.4, 0.035 + R() * 0.03, 0.004, 0.022 + R() * 0.02, { c: ['#5aa04a', '#7ab85a', '#c8a858'][lf % 3], n: 5, ry: R() * 3 });
    simi(k, 3.0, 1.1, 0.11, 2.0, 0.9, 'kita', '#b8a890', 0.26); simi(k, 4.8, 1.5, 0.11, 1.4, 1.0, 'kita', '#a8b4b8', 0.18); simi(k, 5.97, 1.2, 3.0, 1.6, 1.0, 'mae', '#b8a890', 0.24);
    for (var cb = 0; cb < 3; cb++) { M.men(k, 3.248, cb * 0.3 + 0.15, 1.15, 0.5, 0.04, 'mae', { c: '#b89050' }); M.men(k, 3.248, cb * 0.3 + 0.2, 1.12, 0.12, 0.08, 'mae', { c: '#3a5a8a', a: 0.8 }); }
    M.box(k, 3.25, 3.4, 0.89, 0.896, 0.9, 1.4, { c: '#d8b080', kado: 0, ryd: 0 }); M.box(k, 3.6, 3.75, 0.89, 0.896, 0.9, 1.4, { c: '#d8b080', kado: 0 });
    for (var bk = 0; bk < 5; bk++) M.tama(k, 3.35 + (bk % 3) * 0.14, 0.93, 1.0 + ((bk / 3) | 0) * 0.15, 0.05, 0.04, 0.05, { c: ['#e8483a', '#f6a020'][bk % 2], n: 6 });
    [[0.15, 1.3, 1], [5.07, 6.22, -1]].forEach(function (s) {
      for (var d = 0; d < 3; d++) {
        var h = 0.5 + d * 0.18, va = s[2] < 0 ? s[1] - 0.4 - d * 0.36 : s[0] + d * 0.36, vb = va + (s[2] < 0 ? 0.4 : 0.38);
        for (var z = 0; z < 5; z++) { var fu = 0.45 + z * 0.48 + 0.14, fv = (va + vb) / 2; M.box(k, fu - 0.004, fu + 0.004, h, h + 0.15, fv - 0.004, fv + 0.004, { c: '#8a6a48', kado: 0 }); M.box(k, fu - 0.035, fu + 0.035, h + 0.12, h + 0.17, fv - 0.003, fv + 0.003, { c: ['#e03a3a', '#f4d03a', '#fbf8ee'][(z + d) % 3], kado: 0 }); }
      }
    });
    [[0.15, 1.3], [5.07, 6.22]].forEach(function (s) { M.box(k, 0.17, 0.23, 0, 0.9, s[0], s[1], { t: 'ki_koi', c: '#ffffff', sita: 0.25 }); M.box(k, 2.57, 2.63, 0, 0.9, s[0], s[1], { t: 'ki_koi', c: '#ffffff', sita: 0.25 }); });
    M.box(k, 3.78, 5.92, 0, 0.06, 0.06, 0.82, { c: '#3a3e42', kado: 0.004 }); M.box(k, 3.8, 5.9, 0.9, 0.93, 0.76, 0.8, { c: '#c8ccd0', kado: 0.004 });
    for (var kb = 0; kb < 5; kb++) M.tama(k, 4.1 + kb * 0.34, 1.02, 0.62, 0.05, 0.04, 0.2, { c: ['#4f9a3f', '#6aaa4a'][kb % 2], n: 7, ry: 1.57 + (kb - 2) * 0.1 });
    for (var wd = 0; wd < 8; wd++) M.tama(k, 3.9 + R() * 1.9, 1.0 + R() * 0.25, 0.77, 0.008, 0.012, 0.004, { c: '#e8f6fa', n: 4, mat: 'tr', a: 0.6 });
    M.tsutsu(k, 4.7, 0.95, 5.95, 0.04, 0.2, { c: '#e8e8e0', n: 8, rz: 1.5708 }); M.tsutsu(k, 5.05, 0.95, 5.5, 0.05, 0.08, { c: '#c8302a', n: 8 });
    M.box(k, 5.12, 5.3, 1.0, 1.015, 5.62, 5.82, { c: '#2a2e32', kado: 0.004 }); M.box(k, 4.5, 4.62, 0.85, 0.9, 5.4, 5.5, { c: '#fbf8ee', kado: 0 });
    M.tama(k, 5.4, 0.97, 5.4, 0.045, 0.05, 0.04, { c: '#f4f0e6', n: 7 }); M.tama(k, 5.4, 1.0, 5.4, 0.03, 0.03, 0.03, { c: '#c8302a', n: 5 }); M.tama(k, 5.4, 1.05, 5.4, 0.03, 0.03, 0.03, { c: '#f4f0e6', n: 6 });
    M.men(k, 5.97, 1.7, 3.0, 0.3, 0.12, 'mae', { t: SN.fuda(A, '朝どれ', { w: 96, h: 40, iro: '#c0302a' }) });
    return kihonJikan(M, { denkyu: function (t) { return t === 'asa' || t === 'hiru' ? 0.7 : 1; }, case_: 1 }, { SW: SW });
  });
  N.heya.shoutengai_shoten = SN.nido(function (S) {
    SN.atlas(S);
    var A = S.A;
    A.add('yuka_ki', 128, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#c8a77c', ita: 4, yoko: true, seed: 9, tsugime: true }); }, 1.6);
    A.add('kids_rug', 128, 128, function (g, w, h) { E.fill(g, '#f6e6a0', 0, 0, w, h); for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) if ((i + j) % 2) E.fill(g, '#9ad0e8', i * 32, j * 32, 32, 32); E.maru(g, 64, 64, 18, '#f08a8a'); }, 1, true);
    var M = SN.mise(S, 'shoutengai_shoten'), R = N.rand(6203), SW = { mise: 0, reji: 1 };
    var k = S.heya(1, 'mise');
    M.heya(k, 'mise', { yuka: 'yuka_ki', kabe: 'shikkui', habaki: '#9a7a5a' });
    [1.8, 4.2, 6.6, 9.0].forEach(function (u) { SN.keikou(M, k, u - 0.6, u + 0.6, 1.4, 2.7, SW.mise); SN.keikou(M, k, u - 0.6, u + 0.6, 4.0, 2.7, SW.mise); M.lamp(u, 2.3, 2.7, '#f6f8ff', 4.2, 0.85, 'mise', 1); });
    M.mado(-0.8, 1.6, 2.7, 'shoumen', 6.0, 1.0, 1);
    var HON = [SN.honSe(A, 'hon_se_a', 12), SN.honSe(A, 'hon_se_b', 47), SN.honSe(A, 'hon_se_c', 83)], honNo = 0;
    function hondana(u0, u1, v0, v1, h, dan, men) {
      SN.tana(M, k, u0, u1, v0, v1, h, dan, { c: '#ffffff', t: 'ki_koi' });
      var along = Math.abs(v1 - v0) < Math.abs(u1 - u0), tana = honNo++;
      for (var d = 0; d < dan; d++) {
        var ya = d === 0 ? 0.08 : d * (h - 0.05) / dan, yb = (d + 1) * (h - 0.05) / dan - 0.03;
        men.forEach(function (mm, mi) {
          var ww = (along ? Math.abs(u1 - u0) : Math.abs(v1 - v0)) - 0.08, hh = yb - ya - 0.01, o = R() * 2, uw = ww / 2.0, vh = hh / (yb - ya);
          var op = { t: HON[(tana + d * 2 + mi) % 3], uv: [[o, 0], [o + uw, 0], [o + uw, vh], [0 + o, vh]] };
          if (along) M.men(k, (u0 + u1) / 2, (ya + yb) / 2, mm === 'minami' ? Math.min(v0, v1) + 0.03 : Math.max(v0, v1) - 0.03, ww, hh, mm, op);
          else M.men(k, mm === 'mae' ? Math.min(u0, u1) + 0.03 : Math.max(u0, u1) - 0.03, (ya + yb) / 2, (v0 + v1) / 2, ww, hh, mm, op);
        });
      }
    }
    hondana(1.0, 8.0, 0.07, 0.42, 2.1, 6, ['kita']);
    hondana(9.7, 10.85, 0.07, 0.42, 2.1, 6, ['kita']);
    hondana(1.0, 8.0, 5.04, 5.39, 2.1, 6, ['minami']);
    hondana(2.5, 7.4, 2.35, 3.1, 1.5, 4, ['minami', 'kita']);
    M.box(k, 2.5, 7.4, 1.5, 1.53, 2.35, 3.1, { t: 'ki_koi', c: '#ffffff' });
    for (var hp = 0; hp < 6; hp++) M.box(k, 2.7 + hp * 0.78, 3.12 + hp * 0.78, 1.53, 1.56, 2.45, 3.0, { t: 'hyoushi', c: '#ffffff', u0: R() });
    M.kage(k, 2.4, 7.5, 2.25, 3.2, 0.3);
    [[3.0, 2.34, 'minami', '店長の おすすめ'], [5.4, 0.43, 'kita', 'こども に 人気'], [6.0, 5.03, 'minami', '学習 参考書']].forEach(function (f) { M.men(k, f[0], 1.55, f[1], 0.42, 0.16, f[2], { t: SN.fuda(A, f[3], { w: 160, h: 48, iro: '#2f5a8a' }) }); });
    M.box(k, 0.3, 0.9, 0, 1.2, 1.8, 3.0, { t: 'ki_koi', c: '#ffffff', sita: 0.2 });
    for (var zr = 0; zr < 3; zr++) M.men(k, 0.29, 0.3 + zr * 0.32, 2.4, 1.15, 0.28, 'mae', { t: 'hyoushi', rz: 0, u0: zr * 0.3 });
    M.box(k, 0.5, 1.3, 0, 0.82, 3.6, 4.8, { t: 'ki_koi', c: '#ffffff', sita: 0.2 });
    for (var hr = 0; hr < 6; hr++) { var hu = 0.66 + (hr % 3) * 0.24, hv = 3.85 + ((hr / 3) | 0) * 0.6; for (var hy = 0; hy < 3; hy++) M.box(k, hu - 0.1, hu + 0.1, 0.82 + hy * 0.025, 0.845 + hy * 0.025, hv - 0.16, hv + 0.16, { t: hy === 2 ? 'hyoushi' : 'shiro', c: hy === 2 ? '#ffffff' : '#f4f0e4', u0: R(), sita: 0.1 }); }
    M.men(k, 1.31, 0.6, 4.2, 0.6, 0.2, 'oku', { t: SN.fuda(A, '新刊 入荷', { w: 160, h: 48, iro: '#c0302a' }) });
    M.box(k, 8.2, 9.2, 0, 0.95, 0.45, 2.0, { t: { mae: 'ki_yoko', s: 'ki_koi', ue: 'ki_akarui' }, c: '#ffffff', sita: 0.2 });
    M.box(k, 8.45, 8.85, 0.95, 1.12, 0.7, 1.05, { c: '#5a5e62' }); M.box(k, 8.3, 8.7, 0.95, 1.0, 1.4, 1.85, { c: '#f2ece0' });
    M.box(k, 8.5, 8.9, 1.3, 1.9, 0.43, 0.45, { c: '#e8d8b0' });
    M.tsutsu(k, 9.55, 0, 1.2, 0.2, 0.48, { c: '#5a4a40', n: 10 });
    M.box(k, 8.2, 9.2, 2.5, 2.52, 0.9, 1.5, { c: '#fffcf0', e: 2 + SW.reji }); M.lamp(8.7, 2.1, 1.2, '#fff0d8', 2.6, 0.7, 'reji', 1);
    M.box(k, 8.6, 10.95, 0.001, 0.008, 3.2, 5.0, { t: 'kids_rug', fit: true, c: '#ffffff', sita: 0 });
    SN.tana(M, k, 8.3, 10.95, 5.05, 5.4, 1.0, 2, { c: '#ffffff', t: 'ki_akarui' });
    for (var kb = 0; kb < 2; kb++) M.men(k, 9.62, 0.3 + kb * 0.46, 5.07, 2.55, 0.4, 'minami', { t: 'hyoushi', u0: kb * 0.5 });
    M.box(k, 10.45, 10.92, 0, 0.45, 3.3, 4.9, { t: 'ki_akarui', c: '#ffffff' });
    for (var eh = 0; eh < 4; eh++) M.box(k, 10.47, 10.9, 0.45, 0.47, 3.4 + eh * 0.37, 3.72 + eh * 0.37, { t: 'hyoushi', u0: R(), c: '#ffffff' });
    [[9.3, 4.4, '#f0a040'], [9.9, 3.6, '#5ab0d8']].forEach(function (c) { M.box(k, c[0] - 0.14, c[0] + 0.14, 0, 0.3, c[1] - 0.14, c[1] + 0.14, { t: 'ki_akarui', c: c[2] }); });
    M.men(k, 10.94, 1.6, 4.1, 0.7, 0.24, 'mae', { t: SN.fuda(A, 'えほん・じどうしょ', { w: 192, h: 48, iro: '#d0506a' }) });
    for (var dbx = 0; dbx < 3; dbx++) M.box(k, 10.3, 10.85, dbx * 0.3, dbx * 0.3 + 0.28, 1.4 + yr(R, 0.04), 2.0, { c: '#c8a070', sita: 0.15 });
    var patch = function (kk, u, v, w, d, c, a, rz) { patchM(M, kk, u, v, w, d, c, a, rz); }, simi = function (kk, u, yy, v, w, h, mk, c, a) { simiM(M, kk, u, yy, v, w, h, mk, c, a); };
    patch(k, 2.2, 1.6, 3.2, 1.2, '#f0d8b0', 0.22, 0.05); patch(k, 4.8, 4.2, 3.4, 1.0, '#f0d8b0', 0.2); patch(k, 1.0, 2.8, 1.2, 1.4, '#f0d8b0', 0.2); patch(k, 5.0, 2.7, 4.0, 1.0, '#6a4a2a', 0.14); patch(k, 3.0, 0.7, 4.0, 0.7, '#6a4a2a', 0.16); patch(k, 6.5, 4.8, 3.0, 0.8, '#6a4a2a', 0.16);
    simi(k, 5.0, 2.3, 0.1, 3.0, 0.5, 'kita', '#c8b890', 0.2); simi(k, 3.0, 2.35, 5.4, 2.0, 0.4, 'minami', '#c8b890', 0.2);
    var BC = ['#c0473b', '#3f6f9f', '#e0b040', '#4f8f5a', '#7a5a9a', '#f0ece0', '#d07a3a', '#2f4f6f', '#a83a5a', '#f2d8a0'];
    [[1.0, 8.0, 0.07, 0.42, 1], [9.7, 10.85, 0.07, 0.42, 1], [1.0, 8.0, 5.04, 5.39, -1]].forEach(function (sh) {
      for (var d = 0; d < 6; d++) {
        var ya = d === 0 ? 0.08 : d * 2.05 / 6, n = 4 + ((R() * 3) | 0);
        for (var b = 0; b < n; b++) {
          var bu = sh[0] + 0.15 + R() * (sh[1] - sh[0] - 0.3), bw = 0.03 + R() * 0.025, bh = 0.2 + R() * 0.08, face = R() < 0.4;
          var v0 = sh[4] > 0 ? 0.24 : 5.2 - 0.16, v1 = sh[4] > 0 ? 0.405 : 5.2 + 0.0;
          if (sh[4] < 0) { v0 = 5.06; v1 = 5.22; }
          if (face) M.box(k, bu - 0.08, bu + 0.08, ya, ya + bh, sh[4] > 0 ? 0.37 : 5.06, sh[4] > 0 ? 0.395 : 5.085, { c: BC[(R() * 10) | 0], sita: 0.1 });
          else M.box(k, bu - bw, bu + bw, ya, ya + bh, v0, v1, { c: BC[(R() * 10) | 0], sita: 0.12, rz: R() < 0.25 ? 0.2 : 0 });
        }
        M.men(k, sh[0] + 0.3 + R() * (sh[1] - sh[0] - 0.6), ya + 0.012, sh[4] > 0 ? 0.405 : 5.045, 0.09, 0.022, sh[4] > 0 ? 'kita' : 'minami', { c: ['#f4f0e0', '#f6e08a', '#cfe6f0'][d % 3] });
      }
    });
    [[6.9, 4.5], [6.9, 4.9]].forEach(function (p) { M.box(k, p[0] - 0.22, p[0] - 0.19, 0, 0.9, p[1] - 0.012, p[1] + 0.012, { c: '#b8bec4', kado: 0.003 }); M.box(k, p[0] + 0.19, p[0] + 0.22, 0, 0.9, p[1] - 0.012, p[1] + 0.012, { c: '#b8bec4', kado: 0.003 }); });
    for (var st = 0; st < 3; st++) M.box(k, 6.68, 7.12, 0.3 + st * 0.25, 0.32 + st * 0.25, 4.45, 4.95, { c: '#d6aa6c', kado: 0.004 });
    for (var bs = 0; bs < 7; bs++) M.box(k, 7.55 + (bs % 2) * 0.02, 7.95 + (bs % 3) * 0.02, bs * 0.045, bs * 0.045 + 0.04, 4.4, 4.75, { c: BC[(bs * 3) % 10], sita: 0.1 });
    for (var zs = 0; zs < 4; zs++) M.box(k, 8.4, 8.85, 0.0 + zs * 0.04, 0.038 + zs * 0.04, 2.3, 2.7, { t: 'hyoushi', c: '#ffffff', u0: zs * 0.2 });
    M.men(k, 8.625, 0.08, 2.5, 0.46, 0.012, 'ue', { c: '#d8b070' });
    M.men(k, 10.98, 1.6, 2.0, 0.5, 0.18, 'mae', { t: SN.fuda(A, 'カバー おかけします', { w: 160, h: 48, iro: '#2f5a8a' }) });
    M.tama(k, 9.3, 0.3, 4.4, 0.07, 0.07, 0.06, { c: '#b8885a', n: 8 }); M.tama(k, 9.3, 0.4, 4.4, 0.05, 0.05, 0.05, { c: '#b8885a', n: 8 }); M.tama(k, 9.26, 0.46, 4.4, 0.016, 0.02, 0.016, { c: '#b8885a', n: 5 }); M.tama(k, 9.34, 0.46, 4.4, 0.016, 0.02, 0.016, { c: '#b8885a', n: 5 });
    SN.kago(M, k, 10.0, 0.0, 3.3, 0.5, 0.4, '#c8a46a'); for (var kz = 0; kz < 5; kz++) M.box(k, 9.82 + kz * 0.07, 9.88 + kz * 0.07, 0.01, 0.3, 3.18, 3.42, { c: BC[(kz * 2 + 1) % 10], rz: (kz - 2) * 0.05 });
    return kihonJikan(M, { mise: 1, reji: function (t) { return t === 'asa' || t === 'hiru' ? 0.5 : 1; } }, { SW: SW });
  });
  N.heya.shoutengai_dagashi = SN.nido(function (S) {
    SN.atlas(S);
    var A = S.A;
    A.add('dagashi', 128, 128, function (g, w, h) { var R = N.rand(41), C = ['#ff5a5a', '#ffd23a', '#3ab0ff', '#7ad04a', '#ff8ad0', '#ff9a2a', '#ffffff', '#a070e0']; E.fill(g, '#f4e8c8', 0, 0, w, h); for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { g.fillStyle = C[(R() * C.length) | 0]; g.fillRect(i * 32 + 2, j * 32 + 4, 28, 26); g.fillStyle = 'rgba(255,255,255,0.75)'; g.fillRect(i * 32 + 6, j * 32 + 10, 18, 5); g.fillStyle = C[(R() * C.length) | 0]; g.beginPath(); g.arc(i * 32 + 16, j * 32 + 22, 5, 0, 7); g.fill(); } }, 0.5);
    A.add('kuji', 64, 96, function (g, w, h) { E.fill(g, '#ffe85a', 0, 0, w, h); E.fill(g, '#e83a3a', 0, 0, w, 18); E.ji(g, 'くじ', w / 2, 10, 13, '#ffffff', { align: 'center', base: 'middle', font: N.FONT, w: 800 }); var R = N.rand(3); for (var i = 0; i < 4; i++) for (var j = 0; j < 5; j++) { g.fillStyle = ['#3ab0ff', '#ff8ad0', '#7ad04a', '#ffffff'][(R() * 4) | 0]; g.fillRect(4 + i * 15, 22 + j * 14, 12, 11); } }, 1, true);
    A.add('kodomo_e', 96, 64, function (g, w, h) { E.fill(g, '#fffef6', 0, 0, w, h); E.maru(g, 30, 30, 14, '#ffd040'); E.fill(g, '#3ab05a', 0, 48, w, 16); E.maru(g, 66, 34, 9, '#f08aa0'); E.fill(g, '#3a7ac0', 62, 42, 8, 10); }, 1, true);
    A.add('ita_kabe', 128, 128, function (g, w, h) { E.mokume(g, w, h, { iro: '#b88e62', ita: 5, seed: 13 }); }, 1.0);
    A.add('furu_tile', 128, 128, function (g, w, h) { E.tile(g, w, h, 6, 6, '#c8bba0', '#9a8e78', 0.12, 31); }, 0.9);
    A.add('stamp', 96, 128, function (g, w, h) { E.fill(g, '#fff8e8', 0, 0, w, h); E.ji(g, 'スタンプ', w / 2, 18, 14, '#d0302a', { align: 'center', font: N.FONT_TE }); E.ji(g, 'カード', w / 2, 34, 12, '#d0302a', { align: 'center', font: N.FONT_TE }); for (var i = 0; i < 3; i++) for (var j = 0; j < 4; j++) { g.strokeStyle = '#c8a070'; g.strokeRect(10 + i * 27, 46 + j * 19, 22, 15); if (i + j * 3 < 5) E.maru(g, 21 + i * 27, 53 + j * 19, 6, '#e85a5a'); } }, 1, true);
    var M = SN.mise(S, 'shoutengai_dagashi'), R = N.rand(7111), SW = { mise: 0, oku: 1, reizou: 2 };
    var k = S.heya(1, 'mise'), kK = S.heya(2, 'koagari');
    M.heya(k, 'mise', { yuka: 'furu_tile', kabe: 'ita_kabe', habaki: '#6a4a30', ch: 2.6 });
    SN.keikou(M, k, 1.6, 2.8, 1.82, 2.6, SW.mise, { c: '#fffaf0' }); M.lamp(2.2, 2.2, 1.82, '#fff2d8', 3.6, 0.7, 'mise', 1);
    M.mado(-0.9, 1.4, 1.82, 'shoumen', 5.5, 1.1, 1);
    [[0.0, 0.55, 'kita'], [3.09, 3.64, 'minami']].forEach(function (s, si) {
      var ua = si ? 0.9 : 0.5;
      for (var d = 0; d < 4; d++) {
        var h = 0.35 + d * 0.38, va = si ? s[1] - 0.14 - d * 0.1 : s[0] + 0.04 + d * 0.0, vb = si ? s[1] - 0.04 : s[0] + 0.55 - d * 0.1;
        if (!si) { va = 0.06; vb = 0.46 - d * 0.08; } else { va = 3.18 + d * 0.08; vb = 3.58; }
        M.box(k, ua, 4.8, h - 0.025, h, va, vb, { t: 'ki_akarui', c: '#ffffff', sita: 0.1 });
        M.box(k, ua + 0.02, 4.78, h, h + 0.12 + (d % 2) * 0.04, va + 0.02, vb - 0.04, { t: { s: 'dagashi', ue: 'dagashi' }, ts: [0.5, 0.5], c: '#ffffff', sita: 0.08, u0: d * 0.25 });
        if (d % 2 === 0) for (var j = 0; j < 4; j++) M.tsutsu(k, ua + 0.5 + j * 1.0, h, (va + vb) / 2, 0.07, 0.2, { c: ['#ff9a9a', '#ffe08a', '#a8e0ff', '#c8f0a0'][j], mat: 'tr', a: 0.7, n: 10 });
      }
      M.box(k, ua, 4.8, 0, 0.35, si ? 3.18 : 0.06, si ? 3.58 : 0.46, { t: 'ki_koi', c: '#ffffff', sita: 0.3 });
    });
    M.box(k, 1.6, 3.6, 0, 0.6, 1.52, 2.12, { t: 'ki_koi', c: '#ffffff', sita: 0.3 });
    M.box(k, 1.62, 3.58, 0.6, 0.72, 1.54, 2.1, { t: { s: 'dagashi', ue: 'dagashi' }, ts: [0.5, 0.5], c: '#ffffff', sita: 0.05 });
    M.kage(k, 1.5, 3.7, 1.42, 2.22, 0.3);
    [[1.2, 1.0], [2.0, 2.6], [2.8, 1.2], [3.6, 2.4], [4.3, 1.6]].forEach(function (p, i) { M.box(k, p[0] - 0.003, p[0] + 0.003, 2.1, 2.6, p[1] - 0.003, p[1] + 0.003, { c: '#5a5a5a' }); M.men(k, p[0], 1.8, p[1], 0.3, 0.45, i % 2 ? 'mae' : 'minami', { t: 'kuji' }); });
    M.tama(k, 3.2, 1.75, 0.9, 0.12, 0.12, 0.12, { c: '#ff6a8a', n: 8 });
    M.box(k, 0.15, 0.85, 0, 0.8, 3.0, 3.6, { c: '#f4f4f0', sita: 0.2 }); M.box(k, 0.17, 0.83, 0.8, 0.86, 3.02, 3.58, { t: 'garasu', c: '#d8f0ff', mat: 'tr', a: 0.3 });
    for (var ai = 0; ai < 6; ai++) M.box(k, 0.25 + (ai % 3) * 0.2, 0.39 + (ai % 3) * 0.2, 0.62, 0.78, 3.1 + ((ai / 3) | 0) * 0.22, 3.26 + ((ai / 3) | 0) * 0.22, { c: ['#3ab0ff', '#ff8ad0', '#ffe08a'][ai % 3] });
    M.box(k, 0.17, 0.83, 0.86, 0.88, 3.02, 3.1, { c: '#ffffff', e: 2 + SW.reizou });
    [[1.4, 1.95], [2.4, 2.05], [3.3, 1.9]].forEach(function (p, i) { M.men(k, p[0], p[1], 0.075 + 0.02, 0.36, 0.24, 'kita', { t: 'kodomo_e', rz: (i - 1) * 0.05 }); });
    M.men(k, 4.4, 1.9, 3.555, 0.3, 0.4, 'minami', { t: 'stamp' });
    M.men(k, 1.5, 2.05, 3.555, 0.55, 0.22, 'minami', { t: SN.fuda(A, 'ひとり 3回まで', { w: 160, h: 56, iro: '#2a5ab0' }) });
    M.heya(kK, 'koagari', { yuka: 'tatami', yukaTs: [0.9, 1.8], kabe: 'kabegami_kiiro', habaki: '#8a6a4a', ch: 2.6, nashi: 'mae' });
    M.box(kK, 5.0, 5.14, 0, 0.35, 0.06, 3.58, { t: 'ki_koi', c: '#ffffff', sita: 0.1 });
    M.box(kK, 6.0, 6.8, 0.35, 0.62, 1.2, 2.3, { t: 'ki_koi', c: '#ffffff', sita: 0.1 }); M.box(kK, 6.05, 6.75, 0.6, 0.64, 1.25, 2.25, { t: 'ki_akarui', c: '#ffffff' });
    M.tsutsu(kK, 6.3, 0.64, 1.5, 0.06, 0.1, { c: '#c8c0a8', n: 10 }); M.box(kK, 6.4, 6.65, 0.64, 0.66, 1.8, 2.1, { c: '#6a4a30' });
    M.box(kK, 7.5, 7.9, 0.35, 0.6, 0.3, 0.6, { c: '#8a5a3a' }); M.men(kK, 7.49, 0.5, 0.45, 0.2, 0.1, 'mae', { c: '#e8d8b0' });
    M.tama(kK, 6.0, 0.4, 2.8, 0.22, 0.05, 0.22, { c: '#b84a5a', n: 8 });
    M.men(kK, 7.95, 1.3, 1.82, 3.4, 1.9, 'mae', { t: 'shiro', c: '#4a3a5a' });
    M.box(kK, 6.2, 6.8, 2.5, 2.53, 1.5, 2.1, { c: '#fff4e0', e: 2 + SW.oku }); M.lamp(6.5, 2.1, 1.8, '#ffd8a0', 3.4, 0.8, 'oku', 2);
    var patch = function (kk, u, v, w, d, c, a, rz) { patchM(M, kk, u, v, w, d, c, a, rz); }, simi = function (kk, u, yy, v, w, h, mk, c, a) { simiM(M, kk, u, yy, v, w, h, mk, c, a); };
    patch(k, 2.4, 1.8, 3.6, 0.9, '#f0e2c0', 0.2); patch(k, 3.6, 0.8, 2.0, 0.6, '#5a4a38', 0.16); patch(k, 1.2, 2.7, 2.0, 0.6, '#5a4a38', 0.16); patch(k, 4.4, 2.2, 1.0, 0.9, '#5a4a38', 0.16);
    for (var ca = 0; ca < 8; ca++) M.tama(k, 0.8 + R() * 3.8, 0.006, 0.7 + R() * 2.2, 0.018, 0.004, 0.012, { c: ['#ff5a5a', '#ffd23a', '#3ab0ff', '#7ad04a'][ca % 4], n: 4 });
    simi(k, 3.0, 1.2, 0.11, 2.4, 0.9, 'kita', '#6a4a30', 0.22); simi(k, 2.5, 1.2, 3.55, 2.0, 0.9, 'minami', '#6a4a30', 0.22);
    [[0.06, 0.46, 1], [3.18, 3.58, -1]].forEach(function (s, si) {
      for (var d = 0; d < 4; d++) {
        var h = 0.35 + d * 0.38, n = 6 + ((R() * 3) | 0);
        for (var b = 0; b < n; b++) {
          var bu = 0.7 + R() * 3.9, bc = ['#ff5a5a', '#ffd23a', '#3ab0ff', '#7ad04a', '#ff8ad0', '#ff9a2a', '#a070e0'][(R() * 7) | 0], bw = 0.04 + R() * 0.06;
          var vv = si ? 3.32 + R() * 0.12 : 0.24 + R() * 0.1;
          if (R() < 0.5) M.box(k, bu, bu + bw, h + 0.12, h + 0.12 + 0.05 + R() * 0.07, vv, vv + 0.06, { c: bc, sita: 0.1, rz: R() < 0.2 ? 0.25 : 0 });
          else M.tsutsu(k, bu, h + 0.12, vv + 0.03, 0.022, 0.08 + R() * 0.05, { c: bc, n: 8 });
        }
        M.box(k, 0.9, 4.78, h, h + 0.025, si ? 3.58 - 0.02 : 0.46 - d * 0.08, si ? 3.58 : 0.5 - d * 0.08, { c: '#f4e8c8', kado: 0 });
        for (var tg = 0; tg < 5; tg++) { var tu = 1.0 + tg * 0.75; M.box(k, tu - 0.004, tu + 0.004, h, h + 0.1, si ? 3.55 : 0.46 - d * 0.08, si ? 3.56 : 0.47 - d * 0.08, { c: '#6a5a4a', kado: 0 }); M.box(k, tu - 0.04, tu + 0.04, h + 0.08, h + 0.12, si ? 3.55 : 0.455 - d * 0.08, si ? 3.565 : 0.47 - d * 0.08, { c: ['#fff04a', '#ff6a8a', '#7ad0ff'][tg % 3], kado: 0 }); }
      }
    });
    for (var rm = 0; rm < 5; rm++) { M.tsutsu(k, 0.3 + (rm % 3) * 0.12, 0.88, 3.1 + ((rm / 3) | 0) * 0.15, 0.025, 0.14, { c: '#bfe8f4', n: 8, mat: 'tr', a: 0.6 }); }
    SN.kago(M, k, 2.6, 0.0, 2.9, 0.4, 0.3, '#c8a46a'); for (var tq = 0; tq < 5; tq++) M.tama(k, 2.5 + (tq % 3) * 0.1, 0.07, 2.85 + ((tq / 3) | 0) * 0.1, 0.045, 0.045, 0.045, { c: ['#ff6a8a', '#ffd23a', '#3ab0ff', '#7ad04a', '#a070e0'][tq], n: 6 });
    M.tsutsu(k, 4.4, 0, 1.3, 0.1, 0.4, { c: '#e8e4d8', n: 10 }); M.tama(k, 4.4, 0.4, 1.3, 0.14, 0.15, 0.14, { c: '#d86a6a', n: 10, mat: 'tr', a: 0.7 });
    M.tama(kK, 6.4, 0.38, 0.9, 0.2, 0.04, 0.2, { c: '#5a7aa0', n: 8 }); M.tsutsu(kK, 6.5, 0.64, 1.9, 0.03, 0.06, { c: '#f4f0e6', r2: 0.026, n: 8 }); M.tsutsu(kK, 6.35, 0.64, 2.05, 0.1, 0.05, { c: '#c8a46a', r2: 0.12, n: 10 });
    for (var mq = 0; mq < 3; mq++) M.tama(kK, 6.32 + mq * 0.05, 0.7, 2.03 + (mq % 2) * 0.05, 0.035, 0.035, 0.035, { c: '#e88a2a', n: 6 });
    M.tsutsu(kK, 7.3, 0.35, 3.1, 0.015, 0.4, { c: '#8a8e92', n: 6 }); M.tsutsu(kK, 7.3, 0.75, 3.1, 0.12, 0.04, { c: '#7a9a7a', n: 10, rx: 1.4 });
    return kihonJikan(M, { mise: 1, reizou: 1, oku: function (t) { return t === 'asa' || t === 'hiru' ? 0.5 : 1; } }, { SW: SW, kurasa: 0.3 });
  });
  N.heya.shoutengai_club = SN.nido(function (S) {
    SN.atlas(S);
    var A = S.A;
    A.add('kagami_ato', 64, 96, function (g, w, h) { E.fill(g, '#fbf9f2', 0, 0, w, h); g.strokeStyle = 'rgba(160,150,130,0.35)'; g.lineWidth = 2; g.strokeRect(2, 2, w - 4, h - 4); E.fill(g, 'rgba(120,110,90,0.5)', w / 2 - 6, 3, 12, 3); E.fill(g, 'rgba(120,110,90,0.5)', w / 2 - 6, h - 6, 12, 3); }, 1, true);
    A.add('kami_ura', 64, 96, function (g, w, h) { E.fill(g, '#e9dfc4', 0, 0, w, h); E.tsubu(g, w, h, 200, '#b8a880', 0.2, 1, 8); E.fill(g, 'rgba(210,190,130,0.85)', 0, 4, 12, 5); E.fill(g, 'rgba(210,190,130,0.85)', w - 12, h - 9, 12, 5); }, 1, true);
    A.add('whiteboard', 192, 112, function (g, w, h) {
      E.fill(g, '#f8fafa', 0, 0, w, h); E.ji(g, 'きょうの もくひょう', 14, 22, 14, '#2a5ab0', { font: N.FONT_TE });
      E.ji(g, '① 商店街の こまりごとを 3つ', 14, 46, 11, '#333', { font: N.FONT_TE, w: 500 }); E.ji(g, '② コロンに きいてみる', 14, 64, 11, '#333', { font: N.FONT_TE, w: 500 }); E.ji(g, '③ じぶんで たしかめる!', 14, 82, 11, '#d0302a', { font: N.FONT_TE, w: 600 });
      E.maru(g, w - 28, h - 26, 12, '#f8d040'); E.maru(g, w - 32, h - 29, 2, '#333'); E.maru(g, w - 24, h - 29, 2, '#333');
    }, 1, true);
    A.add('club_kanban', 192, 48, function (g, w, h) { E.fill(g, '#fffdf4', 0, 0, w, h); var t = ((HZ.S && HZ.S.basho && HZ.S.basho.shoutengai && HZ.S.basho.shoutengai['字'] && HZ.S.basho.shoutengai['字']['クラブ']) || '{町の名前} クラブ').replace(/\{町の名前\}/g, (HZ.S && HZ.S.moji && HZ.S.moji['字'].machi_mei['字']) || 'ひかり坂'); E.ji(g, t, w / 2, h / 2, 20, '#e0603a', { align: 'center', base: 'middle', font: N.FONT_TE, max: w - 12 }); E.maru(g, 12, 12, 4, '#3ab0ff'); E.maru(g, w - 12, 12, 4, '#7ad04a'); }, 1, true);
    A.add('hina_e2', 96, 72, function (g, w, h) { E.fill(g, '#fffef8', 0, 0, w, h); E.fill(g, '#ffe6a0', 0, 0, w, h * 0.6); for (var i = 0; i < 4; i++) { E.maru(g, 16 + i * 22, 44, 8, ['#f0b080', '#e8c8a0', '#f0c8b0', '#d8b090'][i]); E.fill(g, ['#3a7ac0', '#e85a5a', '#5ab05a', '#f0a030'][i], 10 + i * 22, 52, 12, 14); } E.maru(g, w - 14, 14, 7, '#7ad0f0'); }, 1, true);
    A.add('chizu', 192, 128, function (g, w, h) { E.fill(g, '#f8f4e6', 0, 0, w, h); E.fill(g, '#d8c8a8', w / 2 - 10, 10, 20, h - 20); for (var i = 0; i < 8; i++) { E.fill(g, ['#f0b0a0', '#a0c8e8', '#f0e0a0', '#b8e0a8'][i % 4], w / 2 - 50, 14 + i * 13, 36, 11); E.fill(g, ['#a0c8e8', '#f0e0a0', '#b8e0a8', '#f0b0a0'][i % 4], w / 2 + 14, 14 + i * 13, 36, 11); } E.maru(g, w / 2 + 32, 30, 5, '#e83a3a'); E.ji(g, 'しょうてんがい マップ', 8, h - 6, 10, '#5a4a3a', { font: N.FONT_TE }); }, 1, true);
    var M = SN.mise(S, 'shoutengai_club'), R = N.rand(9091), SW = { keikou: 0, koheya: 1 };
    var club = M.row['クラブ'] || 'ep01', ep08 = club !== 'ep01', dai3 = club === 'dai3';
    var k = S.heya(1, 'mise'), kK = S.heya(2, 'koheya');
    M.heya(k, 'mise', { yuka: 'yuka_hai', kabe: 'shikkui', kabeIro: '#f4f2ec', habaki: '#b8b4aa', ch: 2.6 });
    M.heya(kK, 'koheya', { yuka: 'yuka_hai', kabe: 'kabegami_kiiro', habaki: '#b8b4aa', ch: 2.6 });
    [[0.2, 1.55], [3.0, 4.35]].forEach(function (p) { var n = ep08 ? 1 : 3; for (var i = 0; i < n; i++) M.men(k, 0.21, 1.3, p[0] + 0.25 + i * 0.5, 0.48, 1.6, 'oku', { t: 'kami_ura', c: '#ffffff' }); });
    SN.keikou(M, k, 1.2, 2.4, 2.27, 2.6, SW.keikou); SN.keikou(M, k, 3.6, 4.8, 2.27, 2.6, ep08 ? SW.keikou : null, { c: ep08 ? '#fbfdff' : '#c8ccd0' });
    M.box(k, 5.4, 6.6, 2.54, 2.6, 2.18, 2.36, { c: '#e8e8e4' });
    M.lamp(1.8, 2.2, 2.27, '#f4f8ff', 3.8, 0.75, 'keikou', 1); if (ep08) M.lamp(4.2, 2.2, 2.27, '#f4f8ff', 3.5, 0.7, 'keikou', 1);
    M.mado(-0.6, 1.4, 2.27, 'shoumen', 5.0, ep08 ? 0.9 : 0.55, 1);
    for (var m = 0; m < 3; m++) { var mu = 1.6 + m * 1.5; M.men(k, mu, 1.45, 4.48, 0.62, 0.95, 'minami', { t: 'kagami_ato' }); M.box(k, mu - 0.35, mu + 0.35, 0.82, 0.84, 4.38, 4.48, { c: '#e8e4da' }); }
    M.tsutsu(k, 5.6, 0, 3.6, 0.09, 0.01, { c: '#9a9ea2', n: 10 }); M.tsutsu(k, 6.1, 0, 3.6, 0.06, 0.01, { c: '#9a9ea2', n: 10 });
    M.box(k, 0.8, 1.3, 0.4, 0.45, 3.6, 4.5, { c: '#4a5a6a', sita: 0.1 }); M.box(k, 0.82, 0.86, 0, 0.4, 3.65, 4.45, { c: '#8a8e92' }); M.box(k, 1.24, 1.28, 0, 0.4, 3.65, 4.45, { c: '#8a8e92' });
    M.kage(k, 0.7, 1.4, 3.5, 4.6, 0.25);
    [[3.2, 0.1], [5.2, 0.1]].forEach(function (p) { M.men(k, p[0], 1.6, p[1] + 0.03, 0.5, 0.7, 'kita', { c: '#efece2' }); });
    M.box(kK, 9.3, 9.88, 0, 0.82, 0.1, 0.6, { c: '#d8dcde', sita: 0.2 }); M.box(kK, 9.35, 9.83, 0.82, 0.86, 0.12, 0.58, { t: 'stain', c: '#ffffff' });
    M.box(kK, 8.0, 8.65, 0.0, 0.004, 0.1, 0.7, { c: '#cfccc2' });
    M.box(kK, 7.6, 8.4, 2.5, 2.53, 1.8, 2.6, { c: '#fff8e8', e: 2 + SW.koheya }); M.lamp(8.4, 2.1, 2.2, '#fff0d8', 3.2, 0.7, 'koheya', 2);
    M.mado(10.6, 1.5, 3.2, 'sora', 4.0, 0.6, 2);
    if (!ep08) {
      M.box(k, 5.6, 6.1, 0, 0.35, 0.3, 0.8, { c: '#c8a878', sita: 0.2 }); M.box(k, 5.65, 6.05, 0.35, 0.62, 0.35, 0.75, { c: '#d8b888' });
    } else {
      [[1.6, 3.4], [3.42, 5.22]].forEach(function (uu) {
        M.box(k, uu[0], uu[1], 0.7, 0.74, 2.9, 3.5, { c: '#e8e4d8', sita: 0.1 });
        [[uu[0] + 0.06, 2.95], [uu[1] - 0.06, 2.95], [uu[0] + 0.06, 3.45], [uu[1] - 0.06, 3.45]].forEach(function (q) { M.box(k, q[0] - 0.02, q[0] + 0.02, 0, 0.7, q[1] - 0.02, q[1] + 0.02, { c: '#8a8e92' }); });
        M.kage(k, uu[0] - 0.1, uu[1] + 0.1, 2.8, 3.6, 0.25);
      });
      function pipeIsu(u, v, kita) {
        var sv = kita ? 1 : -1;
        M.box(k, u - 0.2, u + 0.2, 0.43, 0.46, v - 0.19, v + 0.19, { c: '#4f72a0' });
        M.box(k, u - 0.2, u + 0.2, 0.62, 0.86, v + sv * 0.2 - 0.015, v + sv * 0.2 + 0.015, { c: '#4f72a0' });
        [[-0.18, -0.17], [0.18, -0.17], [-0.18, 0.17], [0.18, 0.17]].forEach(function (q) { M.box(k, u + q[0] - 0.012, u + q[0] + 0.012, 0, 0.43, v + q[1] - 0.012, v + q[1] + 0.012, { c: '#a8acb0' }); });
        [-0.18, 0.18].forEach(function (q) { M.box(k, u + q - 0.012, u + q + 0.012, 0.43, 0.86, v + sv * 0.19 - 0.012, v + sv * 0.19 + 0.012, { c: '#a8acb0' }); });
        M.kage(k, u - 0.22, u + 0.22, v - 0.22, v + 0.22, 0.2);
      }
      [2.1, 3.0, 3.9, 4.8].forEach(function (u) { pipeIsu(u, 2.5, false); });
      [2.5, 4.3].forEach(function (u) { pipeIsu(u, 3.9, true); });
      M.box(k, 3.95, 3.98, 0.0, 1.9, 0.3, 0.34, { c: '#9aa0a4' }); M.box(k, 5.62, 5.65, 0.0, 1.9, 0.3, 0.34, { c: '#9aa0a4' });
      M.box(k, 3.9, 5.7, 0.85, 1.85, 0.34, 0.38, { c: '#e8eaea' }); M.men(k, 4.8, 1.35, 0.385, 1.72, 0.94, 'kita', { t: 'whiteboard' });
      M.box(k, 3.0, 3.25, 0.74, 0.76, 3.1, 3.25, { c: '#2a2e34' }); M.box(k, 3.05, 3.2, 0.76, 0.95, 3.23, 3.25, { c: '#3a3e44' }); M.men(k, 3.12, 0.86, 3.242, 0.13, 0.16, 'minami', { c: '#8ad0f0', e: 0.8 });
      M.box(k, 3.3, 5.0, 0.0, 0.01, 3.6, 3.63, { c: '#f4f4f0' }); M.box(k, 5.0, 5.25, 0.0, 0.04, 3.55, 3.7, { c: '#f4f4f0' });
      M.men(k, 1.0, 1.7, 4.48, 0.42, 0.32, 'minami', { t: 'hina_e2' });
      M.men(k, 3.6, 2.25, 4.48, 1.3, 0.32, 'minami', { t: 'club_kanban' });
      if (dai3) { M.men(k, 5.4, 1.5, 4.48, 0.9, 0.6, 'minami', { t: 'chizu' }); M.men(k, 4.6, 1.75, 0.075 + 0.04, 0.3, 0.4, 'kita', { t: SN.fuda(A, 'なつまつり\nポスター\nしたがき', { w: 96, h: 128, iro: '#d0502a' }) }); }
    }
    var patch = function (kk, u, v, w, d, c, a, rz) { patchM(M, kk, u, v, w, d, c, a, rz); }, simi = function (kk, u, yy, v, w, h, mk, c, a) { simiM(M, kk, u, yy, v, w, h, mk, c, a); };
    patch(k, 2.4, 2.0, 3.0, 1.4, '#e8dcc0', 0.2, 0.1); patch(k, 5.2, 3.4, 2.0, 1.4, '#5a5448', 0.16); patch(k, 1.2, 0.8, 1.8, 0.8, '#5a5448', 0.18); patch(k, 3.4, 1.0, 2.6, 0.7, '#5a5448', 0.12);
    [[2.0, 3.0], [3.4, 3.0], [4.8, 3.0]].forEach(function (p) { M.tsutsu(k, p[0], 0.0, p[1], 0.17, 0.004, { c: '#8a8678', n: 12, a: 0.5, mat: 'tr' }); });
    simi(k, 2.0, 1.2, 4.5, 3.0, 1.0, 'minami', '#b8b09a', 0.22); simi(k, 4.4, 1.1, 0.11, 2.0, 1.0, 'kita', '#b8b09a', 0.2);
    M.box(k, 6.3, 6.7, 0.9, 1.3, 4.43, 4.5, { c: '#9a9ea2', kado: 0.006 }); M.men(k, 6.5, 1.1, 4.432, 0.3, 0.2, 'minami', { c: '#e8e8e4' });
    M.box(k, 5.9, 5.94, 0.0, 0.9, 4.46, 4.5, { c: '#c8c4b4', kado: 0.002 });
    for (var cw = 0; cw < 3; cw++) M.tama(k, 2.2 + cw * 0.9 + R() * 0.3, 0.006, 3.6 + R() * 0.7, 0.05 + R() * 0.04, 0.004, 0.03, { c: '#b8b09a', n: 5, a: 0.5, mat: 'tr' });
    for (var pp = 0; pp < 6; pp++) M.box(k, 4.0 + pp * 0.3, 4.12 + pp * 0.3, 0.0, 0.003, 1.5 + (pp % 2) * 0.7, 1.6 + (pp % 2) * 0.7, { c: '#f4f2ec', kado: 0, a: 0.5, mat: 'tr' });
    return kihonJikan(M, { keikou: 1, koheya: function (t) { return t === 'asa' || t === 'hiru' ? 0.3 : 0.8; } }, { SW: SW, kurasa: ep08 ? 0 : 0.35 });
  });
})();
