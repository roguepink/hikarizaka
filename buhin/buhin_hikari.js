(function () {
  'use strict';
  var HZ = window.HZ;
  var HK = HZ.hikari = {};
  var NK = 12;
  var U = HK.U = {
    uKumi: { value: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    uMadoWari: { value: 0 },
    uAnime: { value: 1 }, uKageIro: { value: new THREE.Color('#8a93ad') }, uKageIro2: { value: new THREE.Color('#8a93ad') }, uKageShiro: { value: 0 }, uHikariIro: { value: new THREE.Color('#ffffff') }, uSakai: { value: 0.15 },
    uTaiyou: { value: 0.2 }, uSoraMax: { value: 0.2 },
    uMokei: { value: 0 }, uMokeiIro: { value: [] },
    uNuri: { value: 0 }, uIroIro: { value: [] }, uOkuFar: { value: 1500 },
    uJikan: { value: 0 },
    uTd: { value: [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)] }, uTdK: { value: 0 }, uJimenAge: { value: 0 },
    uTou: { value: new THREE.Vector4(0, 0, 0, 0) }, uTouY: { value: new THREE.Vector2(0, 1) }, uOkunai: { value: 0 },
    uKuuki: { value: new THREE.Color('#d8e6ee') }, uKuukiL: { value: 1400 }, uKuukiMax: { value: 0.8 }, uKuukiKara: { value: 150 }, uKageSai: { value: 1.2 },
    uMadoHeya: { value: 2 }, uHeyaTex: { value: null }, uYoru: { value: 0 },
    uSoraUe: { value: new THREE.Color('#7db6e6') }, uSoraShita: { value: new THREE.Color('#dcecf3') },
    uAlphaHi: { value: 0 }
  };
  for (var i = 0; i < 11; i++) { U.uMokeiIro.value.push(new THREE.Color('#f0eee8')); U.uIroIro.value.push(new THREE.Color('#888888')); }
  var NURI = { anime: 0, kage: 1, iro: 2, okuyuki: 3, sen: 4 };
  HK.NURI = NURI;
  var VERT_HEAD = 'attribute vec3 hikari;\nvarying vec3 vHik;\nvarying vec3 vWp;\nvarying vec3 vWn;\nvarying vec2 vHzUv;\n';
  var VERT_BODY = [
    '#include <project_vertex>',
    'vHik = vec3(hikari.x, hikari.y > 1.5 ? hikari.y / 255.0 : hikari.y, hikari.z); vHzUv = uv;',
    '{ vec4 hwp = vec4(transformed, 1.0);',
    '#ifdef USE_INSTANCING',
    '  hwp = instanceMatrix * hwp;',
    '#endif',
    '  vWp = (modelMatrix * hwp).xyz; vWn = normalize(mat3(modelMatrix) * objectNormal); }'].join('\n');
  var FRAG_HEAD = [
    'varying vec3 vHik; varying vec3 vWp; varying vec3 vWn; varying vec2 vHzUv;',
    'uniform float uKumi[' + NK + ']; uniform float uMadoWari;',
    'uniform float uAnime; uniform vec3 uKageIro; uniform vec3 uKageIro2; uniform float uKageShiro; uniform vec3 uHikariIro; uniform float uSakai; uniform float uTaiyou; uniform float uSoraMax;',
    'uniform float uMokei; uniform vec3 uMokeiIro[11]; uniform float uNuri; uniform vec3 uIroIro[11]; uniform float uOkuFar;',
    'uniform float uOkunai; uniform vec4 uTou; uniform vec2 uTouY; uniform vec4 uTd[2]; uniform float uTdK; uniform float uJimenAge;',
    'uniform vec3 uKuuki; uniform float uKuukiL; uniform float uKuukiMax; uniform float uKuukiKara; uniform float uKageSai;',
    'vec3 hzSai(vec3 c, float s){ float l = dot(c, vec3(0.299, 0.587, 0.114)); return max(mix(vec3(l), c, s), 0.0); }',
    'uniform float uMadoHeya; uniform sampler2D uHeyaTex; uniform float uYoru; uniform vec3 uSoraUe; uniform vec3 uSoraShita; uniform float uAlphaHi;',
    'float hzHash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }',
    'float hzLum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }',
    'float hzMuraH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float hzMura(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hzMuraH(i), hzMuraH(i + vec2(1.0, 0.0)), f.x), mix(hzMuraH(i + vec2(0.0, 1.0)), hzMuraH(i + vec2(1.0, 1.0)), f.x), f.y); }',
    'vec3 hzHeya(vec2 lc, vec2 ex, vec3 d, float ta, float mise, float tomo, float yoru, float kagu, vec3 skyR, out float wakuOut){',
    '  float RW = max(ex.x + 1.4, 3.2), x0 = -0.5 * (RW - ex.x), x1 = ex.x + 0.5 * (RW - ex.x);',
    '  float y0 = ex.y > 1.7 ? -0.05 : -0.85, y1 = y0 + 2.45, DEP = 3.4 + 1.2 * fract(ta * 5.3);',
    '  vec3 o = vec3(lc, 0.0);',
    '  if (abs(d.x) < 1e-4) d.x = 1e-4; if (abs(d.y) < 1e-4) d.y = 1e-4;',
    '  float tx = d.x > 0.0 ? (x1 - o.x) / d.x : (x0 - o.x) / d.x;',
    '  float ty = d.y > 0.0 ? (y1 - o.y) / d.y : (y0 - o.y) / d.y;',
    '  float tz = -DEP / d.z;',
    '  float t = min(min(tx, ty), tz); vec3 hp = o + d * t;',
    '  float kind = mise > 0.5 ? 2.0 : floor(fract(ta * 3.71) * 4.0);',
    '  float deep = clamp(-hp.z / DEP, 0.0, 1.0);',
    '  vec3 wall = texture2D(uHeyaTex, vec2((kind + 0.04) / 4.0, 0.93)).rgb;',
    '  vec3 ic;',
    '  if (t == tz) { ic = texture2D(uHeyaTex, vec2((kind + clamp((hp.x - x0) / (x1 - x0), 0.01, 0.99)) / 4.0, 0.5 + 0.5 * clamp((hp.y - y0) / (y1 - y0), 0.01, 0.99))).rgb; }',
    '  else if (t == tx) { ic = wall * (d.x > 0.0 ? 0.82 : 0.92); }',
    '  else if (d.y < 0.0) {',
    '    if (kind == 1.0) { vec2 f = fract(vec2(hp.x / 0.9, -hp.z / 1.8)); ic = vec3(0.62, 0.60, 0.30) * (min(f.x, f.y) < 0.04 ? 0.7 : 1.0); }',
    '    else { float b = step(0.5, fract(hp.x * 1.7 + floor(-hp.z * 0.7) * 0.37)); ic = mix(vec3(0.42, 0.25, 0.12), vec3(0.50, 0.31, 0.16), b); }',
    '  } else {',
    '    ic = vec3(0.86, 0.85, 0.80);',
    '    float lamp = 1.0 - smoothstep(0.28, 0.36, length(vec2(hp.x - ex.x * 0.5, hp.z + DEP * 0.5)));',
    '    ic = mix(ic, tomo > 0.5 ? vec3(2.2, 2.0, 1.6) : vec3(0.95), lamp);',
    '  }',
    '  if (kagu > 0.5) {',
    '    float fz = DEP * (0.45 + 0.2 * fract(ta * 9.1)); float tf = -fz / d.z;',
    '    if (tf < t) {',
    '      vec3 fp = o + d * tf; float fu = (fp.x - x0 - 0.2) / (x1 - x0 - 0.4); float fv = (fp.y - y0) / 1.75;',
    '      if (fu > 0.0 && fu < 1.0 && fv > 0.0 && fv < 1.0) {',
    '        float k2 = mise > 0.5 ? 2.0 : floor(fract(ta * 17.3) * 4.0); vec4 ft = texture2D(uHeyaTex, vec2((k2 + fu) / 4.0, fv * 0.5));',
    '        if (ft.a > 0.5) { ic = ft.rgb; deep = fz / DEP; }',
    '      }',
    '    }',
    '  }',
    '  if (tomo > 0.5) ic *= vec3(1.08, 1.02, 0.92) * mix(1.05, 0.78, deep);',
    '  else ic *= mix(vec3(0.58, 0.58, 0.60) * mix(1.0, 0.70, deep), vec3(0.05, 0.06, 0.10), yoru);',
    '  if (mise < 0.5) {',
    '    float tc = -0.12 / d.z; vec2 cp = lc + d.xy * tc; float cx = cp.x / max(ex.x, 0.1);',
    '    float cl = 0.08 + 0.28 * fract(ta * 23.7), cr = 0.08 + 0.28 * fract(ta * 31.3);',
    '    float r4 = fract(ta * 41.9);',
    '    vec3 cc = r4 < 0.3 ? vec3(0.90, 0.86, 0.72) : (r4 < 0.5 ? vec3(0.55, 0.70, 0.82) : (r4 < 0.7 ? vec3(0.66, 0.78, 0.58) : (r4 < 0.85 ? vec3(0.92, 0.70, 0.68) : vec3(0.80, 0.72, 0.86))));',
    '    float fold = 0.86 + 0.14 * sin(cx * 60.0 + ta * 9.0);',
    '    float lace = fract(ta * 53.1) > 0.78 ? 0.42 : 0.0;',
    '    float cov = (cx < cl || cx > 1.0 - cr) ? 1.0 : lace;',
    '    ic = mix(ic, cc * fold * mix(vec3(0.82), vec3(0.06, 0.07, 0.11), yoru), cov);',
    '  }',
    '  float fres = 0.08 + 0.55 * pow(1.0 - abs(d.z), 4.0);',
    '  ic = mix(ic, skyR, fres * (tomo > 0.5 ? 0.25 : 1.0));',
    '  vec2 fe = min(lc, ex - lc); float wk = step(min(fe.x, fe.y), 0.045);',
    '  if (ex.x > 1.0) wk = max(wk, step(abs(lc.x - ex.x * 0.5), 0.022));',
    '  wakuOut = wk;',
    '  return ic;',
    '}'].join('\n') + '\n';
  var FRAG_COLOR = [
    '#include <color_fragment>',
    '{ if (uNuri < 0.5 && uMokei < 0.5 && vWn.y > 0.9) {',
    '    float dm = length(vWp - cameraPosition); float mu = (hzMura(vWp.xz * 0.13) - 0.5) * 0.075 + (hzMura(vWp.xz * 0.035 + 7.3) - 0.5) * 0.11;',
    '    float mu2 = (hzMura(vWp.xz * 0.31 + 3.7) - 0.5) * 0.085; float mk = (mu + mu2) * (1.0 - smoothstep(150.0, 400.0, dm));',
    '    diffuseColor.rgb *= vec3(1.0 + mk * 2.6, 1.0 + mk * 2.0, 1.0 + mk * 1.3); } }',
    '{ int kd = int(vHik.z + 0.5); kd = clamp(kd, 0, 10);',
    '  if (uMokei > 0.5) diffuseColor.rgb = uMokeiIro[kd];',
    '  if (uNuri > 1.5 && uNuri < 2.5) diffuseColor.rgb = uIroIro[kd]; }'].join('\n');
  var FRAG_END = [
    'float hzHi = 1.0;',
    '{',
    '  float lumD = hzLum(diffuseColor.rgb) + 1e-4;',
    '  float sunF = uTaiyou > 1e-4 ? hzLum(reflectedLight.directDiffuse) / (lumD * uTaiyou) : 0.0;',
    '  float skyF = uSoraMax > 1e-4 ? clamp(hzLum(reflectedLight.indirectDiffuse) / (lumD * uSoraMax), 0.0, 1.0) : 1.0;',
    '  hzHi = uTaiyou > 1e-4 ? smoothstep(uSakai - 0.04, uSakai + 0.04, sunF) : 0.0;',
    '  if (uAnime > 0.5 && uNuri < 1.5) {',
    '    vec3 base = diffuseColor.rgb * mix(0.86, 1.0, skyF);',
    '    vec3 lit = base * uHikariIro * mix(0.95, 1.03, clamp(sunF, 0.0, 1.0));',
    '    vec3 hzKg = uKageIro;',
    '    if (uKageShiro > 0.001) { float hzMx = max(base.r, max(base.g, base.b)) + 1e-4; float hzCh = (hzMx - min(base.r, min(base.g, base.b))) / hzMx; hzKg = mix(uKageIro, uKageIro2, uKageShiro * (1.0 - smoothstep(0.10, 0.24, hzCh))); }',
    '    outgoingLight = mix(hzSai(base * hzKg, uKageSai), lit, hzHi) + totalEmissiveRadiance;',
    '    { float upF = smoothstep(0.86, 0.97, vWn.y) * (1.0 - hzHi); float dnF = smoothstep(0.65, 0.93, -vWn.y);',
    '      if (uJimenAge > 0.001 && upF > 0.001) { vec3 tg = hzSai(base * mix(uKageIro, vec3(0.88, 0.88, 0.9), 0.55), 1.0) * 1.35 + vec3(0.016, 0.014, 0.01); outgoingLight = mix(outgoingLight, max(tg, outgoingLight), clamp(uJimenAge * upF, 0.0, 1.0)); }',
    '      if (dnF > 0.001) { float mr = hzMura(vWp.xz * 0.45 + vWp.y * 0.3 + 11.0) - 0.5; float mr2 = hzMura(vWp.xz * 1.6 + 5.0) - 0.5;',
    '        vec3 tn = base * mix(vec3(0.97, 0.94, 0.9), uKageIro, 0.30) * (1.04 + mr * 0.30 + mr2 * 0.12) * mix(1.0, 0.45, uYoru);',
    '        outgoingLight = mix(outgoingLight, tn + totalEmissiveRadiance, dnF * 0.8 * (1.0 - hzHi)); } }',
    '    if (uTdK > 0.001) {',
    '      float tdA = (uTd[0].z > 0.01 ? 1.0 - smoothstep(uTd[0].z * 0.9, uTd[0].z * 1.25, length(vWp.xz - uTd[0].xy)) : 0.0);',
    '      float tdB = (uTd[1].z > 0.01 ? 1.0 - smoothstep(uTd[1].z * 0.9, uTd[1].z * 1.25, length(vWp.xz - uTd[1].xy)) : 0.0);',
    '      outgoingLight = mix(outgoingLight, lit + totalEmissiveRadiance, clamp(uTdK * max(tdA, tdB) * (1.0 - hzHi), 0.0, 0.9));',
    '    }',
    '  }',
    '  if (uNuri > 0.5 && uNuri < 1.5) outgoingLight = vec3(mix(0.32, 1.0, hzHi));',
    '  int kumi = int(vHik.x + 0.5); float tane = vHik.y; float on = 0.0; int kd2 = int(vHik.z + 0.5);',
    '  if (kumi > 0 && kumi < ' + NK + ') on = uKumi[kumi];',
    '  if (kumi == 1) on *= step(tane, uMadoWari);',
    '  vec2 hzEx = floor(vHzUv) * 0.1; vec2 hzLc = fract(vHzUv) * hzEx; bool hzMado = kd2 == 9 && hzEx.x > 0.05 && hzEx.y > 0.05;',
    '  bool hzKaaten = hzMado && (kumi == 1 || kumi == 2) && uYoru > 0.2 && uNuri < 0.5 && uMokei < 0.5;',
    '  if (hzKaaten) {',
    '    float k1 = fract(tane * 5.17), k2 = fract(tane * 11.3);',
    '    vec3 ck = k1 < 0.4 ? vec3(0.52, 0.46, 0.40) : k1 < 0.75 ? vec3(0.42, 0.46, 0.50) : vec3(0.50, 0.40, 0.38);',
    '    ck *= mix(1.0, 0.30, uYoru) * (0.85 + 0.15 * sin(hzLc.x * (9.0 + 5.0 * k2) + k2 * 6.0));',
    '    ck *= mix(uKageIro, uHikariIro, hzHi) * 0.9 + 0.1;',
    '    vec2 fk = min(hzLc, hzEx - hzLc); float wkk = 1.0 - smoothstep(0.03, 0.06, min(fk.x, fk.y));',
    '    outgoingLight = mix(ck, vec3(0.70, 0.72, 0.74) * mix(uKageIro, uHikariIro, hzHi) * mix(1.0, 0.35, uYoru), wkk);',
    '  }',
    '  if (!hzKaaten && hzMado && uMadoHeya > 0.5 && uNuri < 0.5 && uMokei < 0.5 && (kumi == 1 || kumi == 2 || kumi == 5)) {',
    '    vec3 Nw = normalize(vWn); vec3 Rw = normalize(vec3(Nw.z, 0.0, -Nw.x) + vec3(1e-5, 0.0, 0.0)); vec3 Uw = vec3(0.0, 1.0, 0.0);',
    '    vec3 wd = normalize(vWp - cameraPosition); vec3 dl = vec3(dot(wd, Rw), dot(wd, Uw), dot(wd, Nw));',
    '    if (dl.z < -0.02) {',
    '      vec3 Rf = reflect(wd, Nw); vec3 skyR = mix(uSoraShita, uSoraUe, clamp(Rf.y * 1.6, 0.0, 1.0)) * smoothstep(-0.25, 0.25, Rf.y);',
    '      float mise = kumi == 5 ? 1.0 : 0.0; float tomo = (kumi == 5 && on > 0.3) ? 1.0 : 0.0;',
    '      float wk = 0.0;',
    '      vec3 ic = hzHeya(hzLc, hzEx, dl, tane, mise, tomo, uYoru, uMadoHeya > 1.5 ? 1.0 : 0.0, skyR, wk);',
    '      vec3 sash = vec3(0.70, 0.72, 0.74) * mix(uKageIro, uHikariIro, hzHi);',
    '      float far = smoothstep(70.0, 220.0, length(vWp - cameraPosition));',
    '      vec3 nara = mix(mix(vec3(0.30, 0.31, 0.34), vec3(0.04, 0.05, 0.08), uYoru), skyR, 0.45);',
    '      if (tomo > 0.5) nara = vec3(0.95, 0.90, 0.78);',
    '      ic = mix(ic, nara, far * 0.85); wk *= 1.0 - far;',
    '      outgoingLight = mix(ic, sash, wk);',
    '      if (kumi == 5) on = 0.0;',
    '    }',
    '  }',
    '  if (on > 0.001 && uNuri < 0.5) {',
    '    vec3 glow = diffuseColor.rgb;',
    '    if (kumi == 1 || kumi == 2) {',
    '      float t1 = fract(tane * 7.31), t2 = fract(tane * 13.7), t3 = fract(tane * 3.17);',
    '      vec3 c = t1 < 0.58 ? vec3(1.0, 0.85, 0.54) : t1 < 0.86 ? vec3(0.95, 0.93, 0.86) : t1 < 0.95 ? vec3(0.94, 0.76, 0.48) : vec3(0.62, 0.74, 0.98);',
    '      if (kumi == 2) c = vec3(1.0, 0.80, 0.46) * 1.12;',
    '      float xx = hzMado ? hzLc.x : (vWp.x + vWp.z);',
    '      float hida = 0.84 + 0.16 * sin(xx * (8.0 + 8.0 * t3) + t2 * 6.0);',
    '      float yy = hzMado ? hzLc.y / max(hzEx.y, 0.1) : 0.5;',
    '      float nijimi = 0.88 + 0.16 * (1.0 - abs(yy - 0.55) * 1.6);',
    '      float br = (kumi == 2) ? 1.08 : (0.62 + 0.38 * t2);',
    '      glow = c * hida * br * nijimi;',
    '      if (hzMado) { vec2 fe = min(hzLc, hzEx - hzLc); if (min(fe.x, fe.y) < 0.045) glow = vec3(0.30, 0.30, 0.34); }',
    '    }',
    '    outgoingLight = mix(outgoingLight, glow, clamp(on, 0.0, 1.0));',
    '  }',
    '  if (uNuri > 1.5 && uNuri < 2.5) outgoingLight = diffuseColor.rgb;',
    '  if (uNuri < 0.5) {',
    '    float dd = length(vWp - cameraPosition);',
    '    float kf = min(uKuukiMax, 1.0 - exp(-max(dd - uKuukiKara, 0.0) / uKuukiL)) * (on > 0.3 ? 0.4 : 1.0) * (1.0 - 0.55 * uOkunai);',
    '    outgoingLight = mix(outgoingLight, uKuuki, kf);',
    '    if (uTou.w > 0.001 && uOkunai < 0.5) {',
    '      float tin = 1.0 - smoothstep(uTou.z * 0.9, uTou.z * 1.15, length(vWp.xz - uTou.xy));',
    '      float tkf = uTou.w * (0.65 + 0.35 * smoothstep(6.0, 40.0, vWp.y - uTouY.x)) * tin * (on > 0.3 ? 0.35 : 1.0) * smoothstep(4.0, 8.0, vWp.y - uTouY.x) * smoothstep(35.0, 110.0, dd);',
    '      outgoingLight = mix(outgoingLight, uKuuki, clamp(tkf, 0.0, 0.8));',
    '    }',
    '  }',
    '  if (uNuri > 2.5 && uNuri < 3.5) { float dd2 = length(vWp - cameraPosition); outgoingLight = vec3(1.0 - clamp(log(1.0 + dd2) / log(1.0 + uOkuFar), 0.0, 1.0)); }',
    '}',
    '#include <opaque_fragment>',
    '#ifndef HZ_SUKERU',
    'if (uAlphaHi > 0.5) gl_FragColor.a = 0.6 + 0.4 * hzHi;',
    '#endif'].join('\n');
  HK.patch = function (mat) {
    if (mat.userData.hzPatched) return mat;
    mat.userData.hzPatched = true;
    mat.fog = false;
    var suke = !!mat.transparent;
    if (suke) { mat.defines = mat.defines || {}; mat.defines.HZ_SUKERU = 1; }
    mat.onBeforeCompile = function (sh) {
      for (var k in U) sh.uniforms[k] = U[k];
      sh.vertexShader = VERT_HEAD + sh.vertexShader.replace('#include <project_vertex>', VERT_BODY);
      sh.fragmentShader = FRAG_HEAD + sh.fragmentShader.replace('#include <color_fragment>', FRAG_COLOR).replace('#include <opaque_fragment>', FRAG_END);
    };
    mat.customProgramCacheKey = function () { return 'hz2' + (suke ? 's' : ''); };
    return mat;
  };
  HK.attr = function (geom, kind) {
    var n = geom.attributes.position.count, a = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) a[i * 3 + 2] = kind || 0;
    geom.setAttribute('hikari', new THREE.BufferAttribute(a, 3));
  };
  var YORU = { asa: 0, hiru: 0, yuugata: 0.25, tasogare: 0.85, yoru: 1 };
  HK.jikan = function (T, kurai, sun, hemi) {
    var A = T['明かり'] || {}, K = A['組'] || {};
    for (var i = 1; i < NK; i++) U.uKumi.value[i] = +(K[String(i)] || 0);
    U.uMadoWari.value = A['窓が灯っている割合'] || 0;
    if (kurai) { U.uMadoWari.value = 0; }
    var KG = T['影'] || {};
    U.uKageIro.value.set(KG['色'] || '#8a93ad'); U.uKageIro2.value.set(KG['白の影の色'] || KG['色'] || '#8a93ad'); U.uKageShiro.value = KG['白の影の強さ'] || 0; U.uHikariIro.value.set(KG['光の色'] || '#ffffff');
    U.uSakai.value = KG['境目'] != null ? KG['境目'] : 0.15;
    U.uYoru.value = T['夜らしさ'] != null ? T['夜らしさ'] : (YORU[T.id] || 0);
    var KU = T['空気の遠近'] || {}, SO = T['空'] || {};
    U.uKuuki.value.set(KU['色'] || SO['地平'] || (T['霧'] && T['霧']['色']) || '#d8e6ee');
    U.uKuukiL.value = KU['距離'] || 1400; U.uKuukiMax.value = KU['いちばん'] != null ? KU['いちばん'] : 0.8;
    U.uJimenAge.value = KG['地面の影の持ち上げ'] != null ? KG['地面の影の持ち上げ'] : 0;
    U.uTdK.value = HK._tdOn && KG['灯台の持ち上げ'] != null ? KG['灯台の持ち上げ'] : 0;
    U.uTou.value.w = HK._touOn && KU['タワー'] != null ? KU['タワー'] : 0;
    U.uKuukiKara.value = KU['から'] != null ? KU['から'] : 150; U.uKageSai.value = KG['彩度'] != null ? KG['彩度'] : 1.2;
    if (SO['中']) U.uSoraUe.value.set(SO['中']); if (SO['地平']) U.uSoraShita.value.set(SO['地平']);
    if (sun) {
      var c = sun.color, l = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
      U.uTaiyou.value = sun.intensity > 0.02 ? l * sun.intensity / Math.PI : 0;
    }
    if (hemi) {
      var a = hemi.color, b = hemi.groundColor;
      U.uSoraMax.value = Math.max(0.299 * a.r + 0.587 * a.g + 0.114 * a.b, 0.299 * b.r + 0.587 * b.g + 0.114 * b.b) * hemi.intensity / Math.PI;
    }
  };
  HK.okunai = function (on) { U.uOkunai.value = on ? 1 : 0; };
  HK.setTower = function (x, z, r, y0, h) { U.uTou.value.x = x; U.uTou.value.y = z; U.uTou.value.z = r; U.uTouY.value.set(y0, h); HK._touOn = true; };
  HK.setToudai = function (list) { list.slice(0, 2).forEach(function (t, i) { U.uTd.value[i].set(t[0], t[1], t[2], 1); }); HK._tdOn = list.length > 0; };
  HK.setMokei = function (on, iro) {
    U.uMokei.value = on ? 1 : 0;
    if (iro) {
      var keys = ['地面', '擁壁', '道', '階段', '建物', '屋根', '水', '木', '小物', '建物', '小物'];
      keys.forEach(function (k, i) { U.uMokeiIro.value[i].set(iro[k] || '#f0eee8'); });
      U.uMokeiIro.value[1].set(iro['擁壁']); U.uMokeiIro.value[9].set('#c9cbcc');
    }
  };
  HK.IRO = ['#9a8f6a', '#7d6b5a', '#5c5c66', '#a07850', '#e8e0d0', '#b04030', '#3070c0', '#40a040', '#e0a020', '#40c0c0', '#ff40ff'];
  HK.setNuri = function (name) {
    U.uNuri.value = NURI[name] || 0;
    HK.IRO.forEach(function (c, i) { U.uIroIro.value[i].set(c); });
  };
  HK.setAnime = function (on) { U.uAnime.value = on ? 1 : 0; };
  HK.heya = function (v) { U.uMadoHeya.value = v === false ? 0 : v === '家具なし' ? 1 : 2; };
  HK.setAlphaHi = function (on) { U.uAlphaHi.value = on ? 1 : 0; };
  function heyaTex() {
    var c = document.createElement('canvas'); c.width = 1024; c.height = 512;
    var g = c.getContext('2d');
    function R(x, y, w, h, col) { g.fillStyle = col; g.fillRect(x, y, w, h); }
    function C(x, y, r, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    R(0, 0, 256, 256, '#ece0c8'); R(0, 206, 256, 50, '#e0d1b4'); R(0, 202, 256, 4, '#c9b48e');
    R(28, 64, 74, 54, '#8a6a48'); R(33, 69, 64, 44, '#a8cfe0'); R(33, 96, 64, 17, '#7fa86a');
    C(152, 58, 15, '#fbf8f0'); g.strokeStyle = '#6a5a48'; g.lineWidth = 2; g.beginPath(); g.arc(152, 58, 15, 0, 7); g.stroke();
    R(186, 64, 54, 192, '#c4a073'); R(191, 69, 44, 182, '#d4b386'); R(224, 160, 6, 6, '#7a6040');
    R(256, 0, 256, 256, '#e6dbbd'); R(256, 0, 256, 48, '#8c6c48');
    for (var i = 0; i < 4; i++) { R(258 + i * 63, 50, 60, 206, '#efe5c8'); R(258 + i * 63, 50, 60, 4, '#6b4e30'); R(258 + i * 63, 50, 3, 206, '#b89a72');
      C(288 + i * 63, 150, 16, 'rgba(120,150,110,.45)'); R(284 + i * 63 + 18, 140, 4, 18, '#7a6040'); }
    for (var k = 0; k < 8; k++) R(262 + k * 31, 10, 18, 28, '#b89a72');
    R(512, 0, 256, 256, '#f0ede6');
    for (var ty = 92; ty < 168; ty += 12) for (var tx = 512; tx < 768; tx += 12) R(tx + 1, ty + 1, 10, 10, '#d4e3e4');
    R(512, 28, 256, 62, '#cfb08a'); for (var m = 0; m < 5; m++) R(516 + m * 51, 32, 46, 54, '#dcc09a');
    R(512, 168, 256, 88, '#c9a378'); for (var n = 0; n < 5; n++) R(516 + n * 51, 174, 46, 78, '#d8b68a');
    R(600, 58, 80, 34, '#bcc1c5'); R(560, 158, 140, 12, '#9aa0a5');
    R(768, 0, 256, 256, '#d4e8f0');
    R(790, 68, 96, 188, '#b38a60'); var cols = ['#d86a62', '#e8c25e', '#5e9ad2', '#74b874', '#a884c8', '#e8925a'];
    for (var s = 0; s < 4; s++) { R(794, 74 + s * 44, 88, 38, '#8a6440'); for (var b = 0; b < 9; b++) R(796 + b * 9.5, 80 + s * 44 + (b % 3), 8, 32 - (b % 3), cols[(b + s) % 6]); }
    R(920, 48, 70, 92, '#fbf3dc'); R(926, 54, 58, 52, '#eea862'); C(955, 76, 14, '#ffffff');
    g.clearRect(0, 256, 1024, 256);
    R(20, 420, 200, 70, '#b8645c'); R(20, 390, 200, 40, '#a2524c'); R(10, 400, 24, 90, '#a2524c'); R(206, 400, 24, 90, '#a2524c'); R(30, 490, 10, 12, '#4a3020'); R(200, 490, 10, 12, '#4a3020');
    R(236, 330, 6, 172, '#555'); g.fillStyle = '#f2dea6'; g.beginPath(); g.moveTo(222, 340); g.lineTo(256, 340); g.lineTo(246, 300); g.lineTo(232, 300); g.fill();
    R(300, 450, 150, 52, '#6b4a2e'); R(318, 360, 114, 80, '#25292e'); R(322, 364, 106, 72, '#34404e'); R(370, 440, 10, 10, '#25292e');
    R(470, 470, 26, 32, '#b0653e'); g.fillStyle = '#548a44'; for (var p = 0; p < 7; p++) { g.beginPath(); g.ellipse(483 + Math.sin(p) * 14, 440 - p * 8, 12, 20, p, 0, 7); g.fill(); }
    R(560, 420, 150, 12, '#9c6b40'); R(570, 432, 8, 70, '#7a5230'); R(692, 432, 8, 70, '#7a5230');
    R(540, 380, 8, 122, '#7a5230'); R(540, 440, 34, 8, '#7a5230'); R(568, 448, 6, 54, '#7a5230');
    R(720, 380, 8, 122, '#7a5230'); R(694, 440, 34, 8, '#7a5230'); R(694, 448, 6, 54, '#7a5230');
    R(620, 400, 24, 20, '#e8e8e0');
    R(800, 410, 140, 10, '#c49a64'); R(806, 420, 10, 82, '#9a7448'); R(924, 420, 10, 82, '#9a7448'); R(800, 330, 140, 8, '#c49a64'); R(800, 330, 8, 80, '#c49a64'); R(932, 330, 8, 80, '#c49a64');
    R(950, 400, 40, 10, '#4072b0'); R(950, 340, 8, 70, '#4072b0'); R(956, 410, 6, 92, '#555'); R(980, 410, 6, 92, '#555');
    R(870, 380, 30, 30, '#c03a40');
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }
  U.uHeyaTex.value = heyaTex();
})();
