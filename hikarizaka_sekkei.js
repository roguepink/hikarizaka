(function () {
  'use strict';
  var HZ = window.HZ = window.HZ || {};
  var SK = HZ.sekkei = {};
  SK.BAN = 2;
  function getJSON(path, nashiOK) {
    return fetch(path).then(function (r) {
      if (!r.ok) { if (nashiOK) return null; throw new Error(path + ' が読めない'); }
      return r.json();
    }).catch(function (e) { if (nashiOK) return null; throw e; });
  }
  SK.getJSON = getJSON;
  function ichiran(S) {
    var out = [];
    (S.machi['建物'] || []).forEach(function (r) { out.push(r); });
    Object.keys(S.basho).forEach(function (k) { (S.basho[k]['建物'] || []).forEach(function (r) { out.push(r); }); });
    (S.okimono && S.okimono['置き物'] || []).forEach(function (r) { out.push(r); });
    (S.tashi || []).forEach(function (r) { out.push(r); });
    return out;
  }
  function fukai(a, b) { Object.keys(b).forEach(function (k) { var v = b[k]; if (v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object') fukai(a[k], v); else a[k] = v; }); return a; }
  function kasaneru(S, K) {
    (K['直し'] || []).forEach(function (n) {
      var tbl = null, f = n['ファイル'] || '';
      if (f.indexOf('basho/') === 0) { var b = S.basho[f.replace('basho/', '').replace('.json', '')]; tbl = b && b['建物']; }
      else if (f === 'okimono.json') tbl = S.okimono && S.okimono['置き物'];
      else if (f === 'ie.json') tbl = S.ie && S.ie['家'];
      else if (f === 'hikarizaka.json') tbl = S.machi['建物'];
      if (!tbl) { console.warn('差しかえ: 表がない', f); return; }
      if (n['足す']) { tbl.push(n['足す']); return; }
      for (var i = 0; i < tbl.length; i++) {
        if (tbl[i].id !== n.id) continue;
        if (n['消す']) { tbl.splice(i, 1); return; }
        var c = n['かえる'] || {};
        Object.keys(c).forEach(function (k) { tbl[i][k] = c[k]; });
        return;
      }
      console.warn('差しかえ: 行がない', n.id);
    });
    if (K['季節']) S.kisetsu = K['季節'];
    if (K['冬']) S.fuyu = true;
    if (K['色'] && S.iro) Object.keys(K['色']).forEach(function (g) { var a = S.iro[g] = S.iro[g] || {}, b = K['色'][g]; if (b && typeof b === 'object') Object.keys(b).forEach(function (k) { a[k] = b[k]; }); });
    if (K['空の天気']) S.soraTenki = K['空の天気'];
    (K['時間を足す'] || []).forEach(function (n) {
      var L = S.jikan && S.jikan['時間']; if (!L) return;
      var moto = L.filter(function (t) { return t.id === n['もと']; })[0]; if (!moto) { console.warn('差しかえ: もとの時間がない', n['もと']); return; }
      var t2 = fukai(JSON.parse(JSON.stringify(moto)), n['かえる'] || {}); t2.id = n.id; if (!t2['中の時間']) t2['中の時間'] = n['もと'];
      for (var i = 0; i < L.length; i++) if (L[i].id === n.id) { L[i] = t2; return; }
      L.push(t2);
    });
    (K['カメラを足す'] || []).forEach(function (c) { if (S.cameras && S.cameras['カメラ']) S.cameras['カメラ'].push(c); });
    (K['部品ファイル'] || []).forEach(function (f) { (S.kawariJS = S.kawariJS || []).push(f); }); if (K['字'] && S.moji && S.moji['字']) Object.keys(K['字']).forEach(function (k) { S.moji['字'][k] = K['字'][k]; });
    if (K['中の差しかえ']) { S.nakaKawari = S.nakaKawari || {}; Object.keys(K['中の差しかえ']).forEach(function (id) { var o = S.nakaKawari[id] = S.nakaKawari[id] || {}; Object.keys(K['中の差しかえ'][id]).forEach(function (n) { o[n] = K['中の差しかえ'][id][n]; }); }); }
  }
  SK.yomu = function (o) {
    o = o || {};
    var base = o.base || '';
    var S = { base: base, basho: {}, naka: {}, kawari: [], tashi: [], kisetsu: '5月', keikoku: [] };
    return getJSON(base + 'hikarizaka.json').then(function (machi) {
      S.machi = machi;
      var ban = machi['版'] || 1;
      if (ban !== SK.BAN) S.keikoku.push('設計図の版が ' + ban + '(このプログラムは第' + SK.BAN + '版)');
      if (o.ban && o.ban !== ban) S.keikoku.push('名指しの版 ' + o.ban + ' と ちがう(設計図は第' + ban + '版)');
      var F = machi['ファイル'];
      var names = ['chikei', 'michi', 'shikichi', 'ie', 'okimono', 'basho_hyou', 'iro', 'jikan', 'moji', 'hinshitsu', 'cameras'];
      var files = [F['地形'], F['道'], F['敷地'], F['家'], F['置き物'], F['場所'], F['色'], F['時間'], F['字'], F['品質'], F['カメラ']];
      var nashiOK = [false, false, true, true, true, false, false, false, false, false, false];
      return Promise.all(files.map(function (f, i) { return getJSON(base + f, nashiOK[i]); })).then(function (res) {
        names.forEach(function (n, i) { S[n] = res[i]; });
        var bl = (S.basho_hyou['場所'] || []);
        return Promise.all(bl.map(function (b) { return getJSON(base + b['設計図'], true); })).then(function (bs) {
          bl.forEach(function (b, i) { S.basho[b.id] = bs[i] || { '建物': [] }; });
        });
      });
    }).then(function () {
      var ks = (S.machi['ふだんの差しかえ'] || []).concat(o.kawari || []);
      return Promise.all(ks.map(function (k) { return getJSON(base + 'kawari/' + k + '.json', true); })).then(function (rs) {
        var tasu = [];
        rs.forEach(function (K) { ((K && K['一緒に出す']) || []).forEach(function (id) { if (ks.indexOf(id) < 0 && tasu.indexOf(id) < 0) tasu.push(id); }); });
        return Promise.all(tasu.map(function (k) { return getJSON(base + 'kawari/' + k + '.json', true); })).then(function (rs2) {
          rs2.forEach(function (K, i) { if (K) { kasaneru(S, K); S.kawari.push(tasu[i]); } else S.keikoku.push('差しかえがない: ' + tasu[i]); });
          rs.forEach(function (K, i) { if (K) { kasaneru(S, K); S.kawari.push(ks[i]); } else S.keikoku.push('差しかえがない: ' + ks[i]); });
        });
      });
    }).then(function () {
      var ts = o.tashimono || [];
      return Promise.all(ts.map(function (t) { return getJSON(base + 'tashimono/' + t + '.json', true); })).then(function (rs) {
        var js = [];
        rs.forEach(function (T, i) {
          if (!T) { S.keikoku.push('足し物がない: ' + ts[i]); return; }
          (T['建物'] || []).forEach(function (r) { r._tashi = ts[i]; S.tashi.push(r); });
          (T['部品ファイル'] || []).forEach(function (f) { js.push(f); });
        });
        S.tashiJS = js;
      });
    }).then(function () {
      var list = [];
      ichiran(S).forEach(function (r) { (r['中'] || []).forEach(function (f) { list.push([r, f]); }); });
      return Promise.all(list.map(function (p) { return getJSON(base + p[1], true); })).then(function (rs) {
        rs.forEach(function (N, i) { if (!N) return; N._tatemono = list[i][0]; S.naka[N.id] = N; });
        Object.keys(S.nakaKawari || {}).forEach(function (id) { var N = S.naka[id]; if (!N) return; var d = N['差しかえ'] = N['差しかえ'] || {}; Object.keys(S.nakaKawari[id]).forEach(function (n) { d[n] = S.nakaKawari[id][n]; }); });
      });
    }).then(function () {
      S.zenbu = ichiran(S);
      S.byId = {};
      S.zenbu.forEach(function (r) { if (r.id) { if (S.byId[r.id]) S.keikoku.push('id が重なる: ' + r.id); S.byId[r.id] = r; } });
      S.roadById = {};
      (S.michi['道'] || []).forEach(function (r) { S.roadById[r.id] = r; });
      return S;
    });
  };
  SK.scripts = function (list) {
    return list.reduce(function (p, src) {
      return p.then(function () {
        return new Promise(function (res) {
          var s = document.createElement('script'); s.src = src; s.onload = function () { res(); };
          s.onerror = function () { console.warn('部品ファイルが読めない', src); res(); };
          document.head.appendChild(s);
        });
      });
    }, Promise.resolve());
  };
  SK.moji = function (S, v) {
    if (typeof v !== 'string' || v.indexOf('moji:') !== 0) return v || '';
    var M = S.moji['字'], d = M[v.slice(5)];
    if (!d) return '';
    var name = (M['machi_mei'] && M['machi_mei']['字']) || '';
    return String(d['字']).replace(/\{町の名前\}/g, name);
  };
})();
