(function () {
  'use strict';
  var HZ = window.HZ;
  var AT = HZ.atari = { list: [], kazu: { kabe: 0, yuka: 0, kaidan: 0, hashira: 0 } };
  function push(b, kind) { b.kind = kind; AT.list.push(b); AT.kazu[kind] = (AT.kazu[kind] || 0) + 1; }
  AT.kabe = function (x, z, rot, L, D, y0, y1) {
    var c = Math.cos(rot || 0), s = Math.sin(rot || 0);
    push({ x: x, z: z, ux: c, uz: -s, vx: s, vz: c, hx: L / 2, hz: D / 2, y0: y0, y1: y1 }, 'kabe');
  };
  AT.yuka = function (x, z, rot, L, D, y, atsu) {
    var c = Math.cos(rot || 0), s = Math.sin(rot || 0);
    push({ x: x, z: z, ux: c, uz: -s, vx: s, vz: c, hx: L / 2, hz: D / 2, y0: y - (atsu || 0.25), y1: y }, 'yuka');
  };
  AT.hashira = function (x, z, r, y0, y1) { push({ x: x, z: z, ux: 1, uz: 0, vx: 0, vz: 1, hx: r, hz: r, y0: y0, y1: y1 }, 'hashira'); };
  AT.kaidan = function (a, b, w, n, y0) {
    var dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), rot = Math.atan2(-dz, dx);
    for (var k = 0; k < n; k++) {
      var t0 = k / n, t1 = (k + 1) / n, tm = (t0 + t1) / 2, y = a[2] + (b[2] - a[2]) * (k + 1) / n;
      AT.kabe(a[0] + dx * tm, a[1] + dz * tm, rot, L / n + 0.02, w, y0 != null ? y0 : y - 0.6, y);
    }
    AT.kazu.kaidan++;
  };
  AT.sen = function (pts, atsu, y0f, y1f) {
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); if (L < 0.05) continue;
      var n = Math.max(1, Math.ceil(L / 6));
      for (var k = 0; k < n; k++) {
        var tm = (k + 0.5) / n, x = a[0] + dx * tm, z = a[1] + dz * tm;
        AT.kabe(x, z, Math.atan2(-dz, dx), L / n + 0.05, atsu, y0f(x, z), y1f(x, z));
      }
    }
  };
  AT.tsukuru = function (rows) {
    AT.list = []; AT.kazu = { kabe: 0, yuka: 0, kaidan: 0, hashira: 0 };
    rows.forEach(function (row) {
      var def = HZ.buhin.def(row['部品']);
      try {
        if (def.atari) def.atari(row, AT);
        else if (row['あたり'] === 'kabe') hakoAtari(row);
      } catch (e) { console.error('あたり', row.id, e); }
    });
    if (HZ.naka) HZ.naka.atari(AT);
    (HZ.chikei.fenceLines || []).forEach(function (f) {
      var dx = f[3] - f[0], dz = f[5] - f[2], L = Math.hypot(dx, dz); if (L < 0.05) return;
      AT.kabe((f[0] + f[3]) / 2, (f[2] + f[5]) / 2, Math.atan2(-dz, dx), L + 0.02, 0.1, Math.min(f[1], f[4]) - 0.2, Math.max(f[1], f[4]) + 1.0);
    });
    if (HZ.aruku && HZ.aruku.setBoxes) HZ.aruku.setBoxes(AT.list);
    return AT.list.length;
  };
  function hakoAtari(row) {
    var p = HZ.buhin.ichi(row), y0 = HZ.buhin.jimen(row, p[0], p[1]);
    AT.kabe(p[0], p[1], HZ.buhin.muki(row['向き']), row['長さ'] || 2, row['奥行き'] || 2, y0 - 0.5, y0 + (row['高さ'] || 3) + 0.5);
  }
  AT.hakoAtari = hakoAtari;
})();
