// Świat: teren z prawdziwych wysokości, asfalt, murki i bariery, niebo i światło.
import * as THREE from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { Droga } from './fizyka.js';
import { szumTekstura, SZUM_T } from './szum.js';
import { brzegStelvio, murki, tablice } from './mury.js';
import { sciany, hotele } from './przelecz.js';
import { terenLod } from './siatka.js';
import { powietrze, chmury } from './powietrze.js';
import { bezLasu } from './korony.js';
import { obraz, obiektyw } from './obraz.js';
import { szczegol } from './szczegol.js';
import { Smiglowiec } from './smiglowiec.js';
const C = THREE.ShaderChunk;
const podmien = (t, a, b) => { if (!t.includes(a)) throw new Error('shader: brak ' + a); return t.replace(a, b); };

// Każdy materiał dostaje wypieczone słońce (x) i zacienienie otoczenia (y) z atrybutu aL.
export function wypiecz(mat, vert = '', frag = {}, uni = {}, klucz = '') {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = podmien(podmien(s.vertexShader, '#include <common>', '#include <common>\nattribute vec2 aL; varying vec2 vL;' + ' varying float vCh;' + (frag.deklV || '')), '#include <begin_vertex>', '#include <begin_vertex>\nvL = aL;' + vert);
    s.vertexShader = podmien(s.vertexShader, '#include <fog_vertex>', '#include <fog_vertex>\nvCh = chmura(cameraPosition.xz+vFogR.xz);');
    let f = podmien(s.fragmentShader, '#include <common>', '#include <common>\nvarying vec2 vL; float gCien = 1., gAo = 1.;' + ' varying float vCh;' + (frag.dekl || ''));
    f = podmien(f, '#include <lights_fragment_begin>', podmien(C.lights_fragment_begin, 'getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= vL.x * gCien * vCh;'));
    f = podmien(f, '#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vL.y * gAo; reflectedLight.indirectSpecular *= vL.y * vL.y * gAo;');
    // matowa ziemia: rozmyte odbicie nieba to prawie to samo co jego średnia, którą cieniowanie i tak zna, a osobne odbicie kosztowało na terenie 3,5 ms
    if (frag.matowe) f = podmien(f, '#include <lights_fragment_maps>', '#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )\n { vec3 ni = getIBLIrradiance( geometryNormal ); irradiance += ni; radiance += ni*RECIPROCAL_PI; }\n#endif');
    if (frag.kolor) f = podmien(f, '#include <map_fragment>', frag.kolor);
    if (frag.normalna) f = podmien(f, '#include <normal_fragment_maps>', frag.normalna);
    s.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => klucz || 'wyp'; return mat;
}

export class Teren {
  static async wczytaj(url) {
    const r = await fetch(url); if (!r.ok) throw new Error('teren ' + r.status);
    const raw = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), n = new Uint32Array(raw, 0, 1)[0], j = JSON.parse(new TextDecoder().decode(new Uint8Array(raw, 4, n))), d = {};
    for (const q of j.dane) d[q.n] = new ({ uint16: Uint16Array, uint8: Uint8Array, float32: Float32Array })[q.t](raw, 4 + n + q.o, q.k.reduce((a, b) => a * b, 1));
    return new Teren(j, d);
  }
  constructor(j, d) {
    this.j = j; this.d = d; this.sun = new THREE.Vector3(...j.sun); this.S = j.S;
    this.H = j.siatki.map((g, i) => { const h = new Float32Array(g.nx * g.nz), k = (g.mx - g.mn) / 65535; let u = d['h' + i]; if (!u) { const r = d['r' + i], n = h.length, nx = g.nx; u = new Uint16Array(n); for (let a = 0; a < n; a++) { const z = r[a] << 8 | r[n + a], q = (z >>> 1) ^ -(z & 1), x = a % nx; u[a] = q + (x ? u[a - 1] : 0) + (a >= nx ? u[a - nx] - (x ? u[a - nx - 1] : 0) : 0); } } for (let a = 0; a < u.length; a++) h[a] = g.mn + u[a] * k; return h; });
    this.droga = new Droga(d.droga, j.meta, j.agrafki);
  }
  wys(x, z) {
    let g = this.j.siatki[0], i = 0, a = (x - g.x) / g.d, b = (z - g.z) / g.d;
    if (a < 0 || b < 0 || a >= g.nx - 1 || b >= g.nz - 1) { g = this.j.siatki[1]; i = 1; a = Math.min(g.nx - 1.01, Math.max(0, (x - g.x) / g.d)); b = Math.min(g.nz - 1.01, Math.max(0, (z - g.z) / g.d)); }
    const u = Math.floor(a), v = Math.floor(b), p = a - u, q = b - v, H = this.H[i], o = v * g.nx + u;
    return (H[o] * (1 - p) + H[o + 1] * p) * (1 - q) + (H[o + g.nx] * (1 - p) + H[o + g.nx + 1] * p) * q;
  }
  swiatlo(x, z) { const g = this.j.siatki[0], u = Math.min(g.nx - 1, Math.max(0, Math.round((x - g.x) / g.d))), v = Math.min(g.nz - 1, Math.max(0, Math.round((z - g.z) / g.d))), o = (v * g.nx + u) * 2; return [this.d.l0[o], this.d.l0[o + 1]]; }
}

function normalna(H, nx, nz, i, j, d, r, out, o) {
  const a = Math.max(0, j - r), b = Math.min(nx - 1, j + r), c = Math.max(0, i - r), e = Math.min(nz - 1, i + r);
  const gx = (H[i * nx + b] - H[i * nx + a]) / ((b - a) * d), gz = (H[e * nx + j] - H[c * nx + j]) / ((e - c) * d), l = 127 / Math.hypot(gx, 1, gz);
  out[o] = -gx * l; out[o + 1] = l; out[o + 2] = -gz * l;
}
const geo = (pos, nor, l, idx) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, nor instanceof Int8Array ? 4 : 3, nor instanceof Int8Array)); g.setAttribute('aL', new THREE.BufferAttribute(l, 2, true)); g.setIndex(idx); g.computeBoundingSphere(); return g; };

const HASZ = `
float h21(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
`, SZUM = HASZ + `
float sz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return sz(p)*.5+sz(p*2.13+7.1)*.28+sz(p*4.3-3.7)*.15+sz(p*9.1)*.07; }
vec3 nm(vec4 t){ return t.xyz*2.-1.; }`, SZUM_L = HASZ + SZUM_T + 'vec3 nm(vec4 t){ return t.xyz*2.-1.; }';

// Kolor ziemi ze zdjęcia lotniczego: blisko 0,75 m na piksel, szeroko 5 m. Przezroczystość = poza zdjęciem.
const ORT = `uniform float uOrt; uniform sampler2D tO0,tO1; uniform vec4 uO0,uO1;
vec4 ortM(vec2 p){ vec2 a=(p-uO0.xy)*uO0.zw, b=(p-uO1.xy)*uO1.zw; vec4 c=texture2D(tO0,vec2(a.x,1.-a.y)), d=texture2D(tO1,vec2(b.x,1.-b.y)); vec2 e=min(a,1.-a), f=min(b,1.-b); d.a*=smoothstep(0.,.02,min(f.x,f.y)); return mix(d,c,smoothstep(0.,.02,min(e.x,e.y))*c.a); }
const vec3 AT=vec3(0.1710,0.1240,0.0273), AP=vec3(0.2990,0.2238,0.1516), AS=vec3(0.2320,0.1461,0.0839);
float szcz(vec2 u){ return dot(texture2D(tSkala,u).rgb,vec3(1.))/dot(AS,vec3(1.)); }
// drobna warstwa skały tylko tam, gdzie ją widać
vec3 skN(vec2 p, float b){ vec3 q = nm(texture2D(nSkala,p*.021))*.8; if (b > .004) q += nm(texture2D(nSkala,p*.115))*b; return q; }
float skB(vec2 p, float b){ float q = szcz(p*.021); if (b > .004) q *= szcz(p*.115)*b+1.-b; return q; }`;

export function budujSwiat(T, tex, scena, opcje) {
  const swiat = {}, j = T.j, plac = j.plac?.nx > 8 ? j.plac : null, /* nowe przełęcze mają w pliku pustą zaślepkę 4 × 4 */ dr = T.droga, tr = opcje.tr, las = !!(tr.las && T.d.drzewa), wLesie = las ? { ZIEMIA: 1 } : { BEZ_LASU: 1 }, tM = new THREE.DataTexture(new Uint8Array(1), 1, 1, THREE.RedFormat); tM.needsUpdate = true; if (!las) bezLasu();
  const O = j.ort && tex.ort0, uO = { uOrt: { value: O ? 1 : 0 }, tO0: { value: tex.ort0 || tM }, tO1: { value: tex.ort1 || tM }, uO0: { value: new THREE.Vector4() }, uO1: { value: new THREE.Vector4() } }; if (O) j.ort.forEach(([x, z, w, h], i) => uO['uO' + i].value.set(x, z, 1 / w, 1 / h));
  const zegar = { value: 0 }, uLu = { value: 1 }, sz = j.szczegol ? szczegol(T, opcje.cien < 2048) : null; powietrze(T, opcje.post); obraz.nasycenie = 1.26;
  // ---------- materiał terenu ----------
  const uT = { tTrawa: { value: tex.trawa }, nTrawa: { value: tex.trawaN }, tSkala: { value: tex.skala }, nSkala: { value: tex.skalaN }, tPiarg: { value: tex.piarg }, nPiarg: { value: tex.piargN }, uS: { value: T.S }, uLu, tLisc: { value: tex.lisc || tex.piarg }, nLisc: { value: tex.liscN || tex.piargN }, ...uO, ...sz?.uni }, uSzum = las ? { tSzum: { value: szumTekstura(opcje.cien < 2048) } } : {}; Object.assign(uT, uSzum); if (plac) { const g = plac, m = new THREE.DataTexture(T.d.plac, g.nx, g.nz, THREE.RedFormat); m.minFilter = m.magFilter = THREE.LinearFilter; m.unpackAlignment = 1; m.needsUpdate = true; uT.tLas = { value: m }; uT.tLisc = { value: tex.asfalt }; uT.nLisc = { value: tex.asfaltN }; uT.uPG = { value: new THREE.Vector4(g.x, g.z, 1 / (g.nx * g.d), 1 / (g.nz * g.d)) }; } // bez lasu te trzy miejsca na tekstury są wolne
  const matTeren = wypiecz(new THREE.MeshStandardMaterial({ roughness: .95, metalness: 0 }), '\nvW = position; vNW = normal;', {
    deklV: 'varying vec3 vW; varying vec3 vNW;',
    dekl: `varying vec3 vW; varying vec3 vNW; uniform sampler2D tTrawa,nTrawa,tSkala,nSkala,tPiarg,nPiarg,tLisc,nLisc; uniform float uS, uLu; vec3 gN;` + (las ? SZUM_L : SZUM) + ORT + (plac ? ` uniform sampler2D tLas;\nuniform vec4 uPG; float placM(vec2 p){ vec2 q=(p-uPG.xy)*uPG.zw; return step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.)*smoothstep(.35,.65,texture2D(tLas,q).r); }` : '') + (sz ? sz.glsl : ''),
    kolor: `
      vec3 N = normalize(vNW); float dl = vFogDepth*uLu, alt = vW.y/uS;
      float m1 = fb(vW.xz*.011), m2 = fb(vW.xz*.09+4.), m3 = sz(vW.xz*.0023);
      float st = 1.-N.y + (m2-.5)*.16 + (fb(vW.xz*.55+2.)-.5)*.30*(1.-smoothstep(80.,300.,dl));
      float wS = smoothstep(.20,.34,st);
      float wP = clamp(smoothstep(.56,.74, m1*.72+m2*.36 + (alt-2640.)*.00075 + st*.55),0.,1.)*(1.-wS);
      float wT = 1.-wS-wP; vec4 ort = uOrt > .5 ? ortM(vW.xz) : vec4(0.); if (ort.a > .995) { wT = wP = wS = 0.; }
      float blisko = 1.-smoothstep(60.,260.,dl);
      vec3 kol = vec3(0.), nor = vec3(0.);
      vec2 uv = vW.xz;
      if (wT > .01) { vec3 a = texture2D(tTrawa, uv*.21).rgb, b = texture2D(tTrawa, uv*.031+.3).rgb; vec3 t = mix(b, a*(.45+b*2.2), .35+.5*blisko);
        float tg = dot(t,vec3(.333)); t = mix(t, vec3(tg)*vec3(.86,1.06,.52), .72); t *= mix(vec3(.78,.98,.72), vec3(1.22,1.06,.80), smoothstep(.3,.75,m1*.6+m2*.5)); kol += t*1.55*wT; nor += nm(texture2D(nTrawa, uv*.21))*wT*blisko; }
      if (wP > .01) { vec3 a = texture2D(tPiarg, uv*.29).rgb, b = texture2D(tPiarg, uv*.043+.7).rgb; float s = dot(mix(b,a,.3+.6*blisko),vec3(.333));
        kol += mix(vec3(.60,.585,.56),vec3(.70,.66,.59),m2)*s*2.05*wP; nor += nm(texture2D(nPiarg, uv*.29))*wP*blisko*1.2; }
      vec3 pertT = vec3(nor.x,0.,nor.y);
      if (wS > .01) { vec3 w = pow(abs(N), vec3(5.)); w /= w.x+w.y+w.z; float k1=.115,k2=.021; vec3 c1=vec3(0.),c2=vec3(0.),p=vec3(0.);
        if(w.x>.05){ c1+=texture2D(tSkala,vW.zy*k1).rgb*w.x; c2+=texture2D(tSkala,vW.zy*k2).rgb*w.x; vec3 q=skN(vW.zy,blisko); p+=vec3(0.,q.y,q.x)*w.x; }
        if(w.y>.05){ c1+=texture2D(tSkala,vW.xz*k1).rgb*w.y; c2+=texture2D(tSkala,vW.xz*k2).rgb*w.y; vec3 q=skN(vW.xz,blisko); p+=vec3(q.x,0.,q.y)*w.y; }
        if(w.z>.05){ c1+=texture2D(tSkala,vW.xy*k1).rgb*w.z; c2+=texture2D(tSkala,vW.xy*k2).rgb*w.z; vec3 q=skN(vW.xy,blisko); p+=vec3(q.x,q.y,0.)*w.z; }
        vec3 c = mix(c2, c1*(.35+c2*2.4), .3+.55*blisko); float g = dot(c,vec3(.333)); c = mix(c, vec3(g)*vec3(1.02,1.,.97), .62);
        c *= mix(vec3(1.22,1.13,1.02), vec3(.92,.95,1.), smoothstep(.35,.65,fb(vec2(vW.y*.055, m1*3.)+vW.xz*.004)));
        kol += c*1.75*wS; pertT += p*wS; }
      if (ort.a > .005) { // zdjęcie daje barwę, tekstury tylko drobny rysunek pod kołami
        vec3 c = ort.rgb; float gz = smoothstep(.34,.60,(c.g-c.b)/(c.g+.02)), sk = smoothstep(.30,.50,st)*(1.-.75*gz); vec3 d = vec3(1.), po = vec3(0.);
        if (blisko > .01) { vec3 dT = texture2D(tTrawa,uv*.23).rgb/AT*(.45+.55*texture2D(tTrawa,uv*.057+.3).rgb/AT), dP = texture2D(tPiarg,uv*.31).rgb/AP*(.4+.6*texture2D(tPiarg,uv*.083+.6).rgb/AP); d = mix(dP,dT,gz); d = mix(pow(mix(vec3(dot(d,vec3(.35,.5,.15))),d,.35),vec3(1.2)),vec3(1.),sk); po = mix(nm(texture2D(nPiarg,uv*.31))*1.2, nm(texture2D(nTrawa,uv*.23)), gz)*(1.-sk)*blisko; po = vec3(po.x,0.,po.y); }
        if (sk > .01) { vec3 w = pow(abs(N), vec3(5.)); w /= w.x+w.y+w.z; float e=0.,bs=1.-smoothstep(250.,1300.,dl); if(w.x>.05){ e+=skB(vW.zy,bs)*w.x; vec3 q=skN(vW.zy,blisko); po+=vec3(0.,q.y,q.x)*w.x*sk; } if(w.y>.05){ e+=skB(vW.xz,bs)*w.y; vec3 q=skN(vW.xz,blisko); po+=vec3(q.x,0.,q.y)*w.y*sk; } if(w.z>.05){ e+=skB(vW.xy,bs)*w.z; vec3 q=skN(vW.xy,blisko); po+=vec3(q.x,q.y,0.)*w.z*sk; } d *= mix(1.,clamp(e,.35,1.9),sk*.85); }
${j.albedo ? `        float sg = ${sz ? 'szczegol(vW.xz)' : '1.'}; c *= sg; // zdjęcie to już gotowe albedo\n` : `        // lipiec w południe: skała szara, każda trawa, także ta wypłowiała na zdjęciu z jesieni, zielona i nasycona
        float sg = ${sz ? 'szczegol(vW.xz)' : '1.'}, jc = dot(c,vec3(.3,.6,.1)), br = (max(c.r,c.g)-c.b)/(max(c.r,c.g)+.02), zi = smoothstep(.16,.42,br)*(1.-.55*smoothstep(.40,.62,st)); vec3 tr = vec3(jc)*mix(vec3(.90,1.06,.38), vec3(.58,1.14,.28), smoothstep(-.06,.10,(c.g-c.r)/(c.g+.02))); c = mix(mix(vec3(jc), c, .75)*vec3(1.03,1.,.97), mix(tr, c*vec3(.88,1.08,.72), .35), zi); c *= pow(clamp(jc/.30,.36,1.9), .86)*mix(.50,.58,zi)*sg; c += vec3(.050,.048,.043)*smoothstep(.13,.0,jc);
`}        kol = mix(kol, max(c,vec3(.006))*mix(vec3(1.),pow(clamp(d,.18,2.6),vec3(1.3)),.30+.62*blisko)*(.86+.28*m2), ort.a); pertT = mix(pertT, po, ort.a); }
      if (ort.a < .995) kol = mix(mix(vec3(dot(kol, vec3(.3,.6,.1))), kol, .45)*vec3(1.06,.97,.80)*.92, kol, ort.a); // poza zdjęciem późne lato, tak samo zgaszone jak na nim
      // daleko: lasy w dolinie, śnieg na graniach
      float las = smoothstep(2230.,2080., alt+(m3-.5)*260.+(m1-.5)*120.)*smoothstep(700.,1500.,dl)*(1.-smoothstep(.34,.5,st))*(1.-ort.a); kol = mix(kol, vec3(.030,.052,.026)*(0.7+m2), las*.92);
      float sn = smoothstep(2920.,3120., alt+(m1-.5)*420.+(m2-.5)*140. - N.z*120.)*(1.-smoothstep(.30,.52,st+(m2-.5)*.25)); kol = mix(kol, vec3(.86,.90,.96), sn); pertT *= 1.-.85*max(sn,las);
${plac ? `      float pc = placM(vW.xz); if (pc > .01) { vec3 a = texture2D(tLisc, uv*.36).rgb, b = texture2D(tLisc, uv*.057+.4).rgb; float g = dot(a,vec3(.333)), gb = dot(b,vec3(.333)); vec3 q = vec3(.245,.243,.24)*mix(1., (.45+g*2.6)*(.6+gb*1.9), .75)*(.84+.30*fb(uv*.11)); float pk = abs(sz(uv*.42+fb(uv*1.7)*1.3)-.5); q = mix(q, vec3(.035), (1.-smoothstep(.004,.012,pk))*step(.56,sz(uv*.07+9.))*(1.-smoothstep(10.,42.,dl))*.35); kol = mix(kol, q, pc); pertT = mix(pertT, vec3(nm(texture2D(nLisc, uv*.36)).xy*.9*(1.-smoothstep(20.,70.,dl)),0.).xzy, pc); }\n` : ''}${las ? `      { float os = koronyM(vW.xz).r, ws = smoothstep(.22,.62,os+(m2-.5)*.45+(sz(vW.xz*1.7)-.5)*.25)*(1.-smoothstep(.52,.76,st))*${(j.sciolka ?? 1).toFixed(3)}; // pod drzewami zdjęcie z góry pokazuje korony, więc na ziemi leży ściółka: igły, liście, mech
        if (ws > .01) { vec3 a = texture2D(tLisc, uv*.31).rgb, b = texture2D(tLisc, uv*.047+.2).rgb, SR = vec3(.138,.096,.034), q = vec3(.074,.056,.034)*mix(vec3(1.), a/SR, .25+.70*blisko)*(.55+.45*dot(b,vec3(.333))/.089); float me = smoothstep(.52,.72,fb(uv*.23+3.)*.6+fb(uv*1.1)*.4); q = mix(q, vec3(.060,.085,.028)*(.5+q.g*4.), me*.75); kol = mix(kol, q, ws); pertT = mix(pertT, vec3(nm(texture2D(nLisc, uv*.31)).xy*blisko*1.3,0.).xzy, ws); } }\n` : ''}      diffuseColor.rgb = kol; gN = normalize(N + pertT*.95);`,
    normalna: 'normal = normalize((viewMatrix*vec4(gN,0.)).xyz);', matowe: 1,
  }, uT, 'teren' + !!plac + !!sz + las + !!j.albedo + (j.sciolka ?? 1)); matTeren.defines = { ...matTeren.defines, ...wLesie };

  // ---------- bliski teren w kaflach ----------
  const lod = terenLod(T, scena, matTeren, normalna, geo, opcje.cien < 2048 ? .75 : 1);
  // ---------- średni i daleki: tylko to, co widać z drogi ----------
  for (const n of [1, 2]) {
    const g = j.siatki[n], w = j.siatki[n - 1], H = T.H[n], W = T.d['w' + n], l = T.d['l' + n], nr = new Int32Array(g.nx * g.nz).fill(-1), t = [0, 0, 0, 0], x1 = w.x + (w.nx - 1) * w.d, z1 = w.z + (w.nz - 1) * w.d;
    let P, N, L, I; const v = (i, q) => { const o = i * g.nx + q; if (nr[o] < 0) { nr[o] = P.length / 3; P.push(g.x + q * g.d, H[o], g.z + i * g.d); normalna(H, g.nx, g.nz, i, q, g.d, 1, t, 0); N.push(t[0], t[1], t[2], 0); L.push(l[o * 2], l[o * 2 + 1]); } return nr[o]; };
    const mt = matTeren.clone(); mt.onBeforeCompile = matTeren.onBeforeCompile; mt.customProgramCacheKey = matTeren.customProgramCacheKey; mt.defines = matTeren.defines; mt.polygonOffset = true; mt.polygonOffsetFactor = n * 2; mt.polygonOffsetUnits = n * 8;
    const KC = 48; for (let ci = 0; ci < g.nz - 1; ci += KC) for (let cq = 0; cq < g.nx - 1; cq += KC) { // w kwadratach, żeby nie rysować tego za plecami
    P = []; N = []; L = []; I = []; const ei = Math.min(g.nz - 1, ci + KC), eq = Math.min(g.nx - 1, cq + KC); for (let i = ci; i <= ei; i++) nr.fill(-1, i * g.nx + cq, i * g.nx + eq + 1);
    for (let i = ci; i < ei; i++) for (let q = cq; q < eq; q++) { if (!W[i * g.nx + q]) continue; const x = g.x + q * g.d, z = g.z + i * g.d; if (x > w.x + 2 && x + g.d < x1 - 2 && z > w.z + 2 && z + g.d < z1 - 2) continue; const a = v(i, q), b = v(i + 1, q), c = v(i, q + 1), d = v(i + 1, q + 1); I.push(a, b, d, a, d, c); }
    if (!I.length) continue; const m = new THREE.Mesh(geo(new Float32Array(P), new Int8Array(N), new Uint8Array(L), new THREE.BufferAttribute(new Uint32Array(I), 1)), mt); m.matrixAutoUpdate = false; scena.add(m); }
  }

  // ---------- asfalt ----------
  const osie = j.osie?.length ? j.osie : [[-9, -8]], matDroga = wypiecz(new THREE.MeshStandardMaterial({ roughness: .86 }), '\nvW = position; vNW = normal; vD = aD; vP = aP;', {
    deklV: 'attribute vec3 aD; varying vec3 vD; varying vec3 vW; varying vec3 vNW; attribute float aP; varying float vP;',
    dekl: `varying float vP; uniform vec2 uOs[${osie.length}];` + 'varying vec3 vD; varying vec3 vW; varying vec3 vNW; uniform sampler2D tAsf,nAsf,tPiarg,nPiarg,tLisc; uniform float uLin, uKr; vec3 gN; float gR;' + (las ? SZUM_L : SZUM), matowe: 1,
    kolor: `
      float off = vD.x, s = vD.y, hw = vD.z+uKr, ao = abs(off), dl = vFogDepth; vec2 uv = vW.xz;
      vec3 a = texture2D(tAsf, uv*.36).rgb, b = texture2D(tAsf, uv*.057+.4).rgb; float g = dot(a,vec3(.333)), gb = dot(b,vec3(.333));
      float md = fb(vec2(off*.5, s*.045)), bl = 1.-smoothstep(10.,42.,dl);
      vec3 kol = vec3(.245,.243,.24)*mix(1., (.45+g*2.6)*(.6+gb*1.9), .75);
      kol *= .86+.30*md; float slad = exp(-pow((ao-1.65-sign(ao-1.65)*.0)/.95,2.)); kol *= 1.-.10*slad;
      // łaty i spękania zalane smołą
      vec2 kom = floor(vec2((off+9.)/1.9, s/6.5)); float lat = step(.945, h21(kom+3.1))*(uKr > 0. ? .3 : 1.); vec2 fk = fract(vec2((off+9.)/1.9, s/6.5)); float br = min(min(fk.x,1.-fk.x)*1.9, min(fk.y,1.-fk.y)*6.5);
      kol = mix(kol, kol*.66, lat*smoothstep(.02,.06,br)); kol = mix(kol, vec3(.03), lat*(1.-smoothstep(.02,.05,br))*.8);
      if (bl > .004 && sz(uv*.07+9.) > .56) { float pk = abs(sz(uv*.42+fb(uv*1.7)*1.3)-.5); kol = mix(kol, vec3(.035), (1.-smoothstep(.004,.012,pk))*bl*(uKr > 0. ? .35 : .85)); }
      // linie
      float zuz = smoothstep(.28,.52, fb(uv*2.6)+.12), aa = fwidth(off)*.8+.008;
      float kr = 1.-smoothstep(.055+uKr*.03,.055+uKr*.03+aa, abs(ao-(hw-.30))); float sr = uKr > 0. ? 0. : (1.-smoothstep(.05,.05+aa, ao))*step(fract(s/7.5),.42); if (uKr > 0.) zuz = .55+.45*zuz;
      { float wOs = 0.; for (int i = 0; i < ${osie.length}; i++) wOs = max(wOs, step(uOs[i].x, s)*step(s, uOs[i].y)); sr = wOs*(1.-smoothstep(.065,.065+aa, ao)); kr *= mix(1., step(fract(s*.5),.5), step(.5, vP)); }
      kol = mix(kol, vec3(.74,.735,.71), max(kr,sr)*zuz*.92*step(uLin, s));
      // postrzępiony brzeg w żwir
      float kraw = smoothstep(${j.albedo ? '-.02,.16' : '-.16,.10'}, ao-hw+(fb(uv*3.1)-.5)*.55); kraw *= 1.-smoothstep(.4,.6,vP); if (kraw > .004) { vec3 zw = texture2D(tPiarg, uv*.33).rgb; zw = mix(zw, vec3(dot(zw,vec3(.333))), .6)*${j.albedo ? '.8' : '1.5'}; kol = mix(kol, zw*vec3(1.,.97,.92), kraw); }
${las ? `      float os = koronyM(uv).r; if (os > .25) { float li = smoothstep(.25,.7,os)*smoothstep(-1.5,.0,ao-hw+(fb(uv*.6)-.5)*1.3)*smoothstep(.50,.60,fb(uv*5.)); vec3 sc = texture2D(tLisc, uv*.31).rgb; kol = mix(kol, sc*vec3(.60,.60,.75), max(li*.85, kraw*smoothstep(.3,.6,os))); kol *= 1.-.22*smoothstep(.4,.9,os)*(.6+.4*fb(uv*.5)); } // igły i liście zbite na poboczu, asfalt pod koronami nigdy do końca nie wysycha\n` : ''}      vec2 np = vec2(0.); if (dl < 70.) { np = nm(texture2D(nAsf, uv*.36)).xy*.9; if (kraw > .004) np = mix(np, nm(texture2D(nPiarg, uv*.33)).xy*1.1, kraw); np *= 1.-smoothstep(20.,70.,dl); }
      diffuseColor.rgb = kol; gN = normalize(normalize(vNW)+vec3(np.x,0.,np.y));`,
    normalna: 'normal = normalize((viewMatrix*vec4(gN,0.)).xyz);',
  }, { uOs: { value: osie.map(q => new THREE.Vector2(...q)) }, uKr: { value: j.kraw ?? .48 }, uLin: { value: j.linie ?? -1 }, tAsf: { value: tex.asfalt }, nAsf: { value: tex.asfaltN }, tPiarg: uT.tPiarg, nPiarg: uT.nPiarg, tLisc: uT.tLisc, ...uSzum }, 'droga' + osie.length + las + !!j.albedo); matDroga.defines = { ...matDroga.defines, ...wLesie };
  const brzeg = j.mury ? brzegStelvio(T) : { '-1': new Uint8Array(dr.n), '1': new Uint8Array(dr.n) }; // 0 nic, 1 murek, 2 bariera, 3 mur oporowy
  { const mr = (st, s) => j.mury && brzeg[st][s] === 1, pr = (h, s) => [-h - (mr(-1, s) ? .62 : 1.35), -h - .5, -h, -h / 2, 0, h / 2, h, h + .5, h + (mr(1, s) ? .62 : 1.35)], n = 9, KW = 120, p = {}, na = (j.placy || []).reduce((o, [st, a, b]) => { o[st].fill(1, a, b); return o; }, { '-1': new Uint8Array(dr.n), '1': new Uint8Array(dr.n) });
    for (let s0 = 0; s0 < dr.n - 2; s0 += KW) {
      const m = Math.min(KW, dr.n - 2 - s0) + 1, P = new Float32Array(m * n * 3), N = new Float32Array(m * n * 3), L = new Uint8Array(m * n * 2), D = new Float32Array(m * n * 3), Pl = new Float32Array(m * n), I = [];
      for (let i = 0; i < m; i++) { dr.wez(s0 + i, p); const hw = p.hw, th = p.th, sp = p.spadek; pr(hw, s0 + i).forEach((o, q) => {
        const k = i * n + q, x = p.x - Math.sin(th) * o, z = p.z + Math.cos(th) * o, br = q === 0 || q === n - 1; P[k * 3] = x; P[k * 3 + 1] = p.y + p.bank * Math.max(-hw - .5, Math.min(hw + .5, o)) - (br && !mr(q ? 1 : -1, s0 + i) ? na[q ? 1 : -1][s0 + i] ? .04 : .42 : 0) + .02; Pl[k] = na[q < 4 ? -1 : 1][s0 + i]; P[k * 3 + 2] = z;
        const nx = -Math.cos(th) * sp + Math.sin(th) * p.bank, nz = -Math.sin(th) * sp - Math.cos(th) * p.bank, l = Math.hypot(nx, 1, nz); N[k * 3] = nx / l; N[k * 3 + 1] = 1 / l; N[k * 3 + 2] = nz / l;
        const w = T.swiatlo(x, z); L[k * 2] = w[0]; L[k * 2 + 1] = Math.max(w[1], 150); D[k * 3] = o; D[k * 3 + 1] = s0 + i; D[k * 3 + 2] = hw; if (i < m - 1 && q < n - 1) I.push(k, k + 1, k + n, k + 1, k + n + 1, k + n); }); }
      const g = geo(P, N, L, I); g.setAttribute('aD', new THREE.BufferAttribute(D, 3)); g.setAttribute('aP', new THREE.BufferAttribute(Pl, 1)); const me = new THREE.Mesh(g, matDroga); me.receiveShadow = true; me.matrixAutoUpdate = false; scena.add(me);
    } }

  // ---------- murki i bariery po stronie przepaści ----------
  const matMur = wypiecz(new THREE.MeshStandardMaterial({ map: tex.mur || null, normalMap: tex.murN || null, roughness: .95, shadowSide: THREE.DoubleSide, color: new THREE.Color(1.2, 1.18, 1.16), normalScale: new THREE.Vector2(.7, .7), vertexColors: !!j.mury }), '', {}, {}, 'mur');
  const matBar = wypiecz(new THREE.MeshStandardMaterial({ color: 0xb4b9bb, roughness: .42, metalness: .75, side: THREE.DoubleSide }), '', {}, {}, 'bar');
  const slupki = [], p = {};
  const pas = (a, b, st, prof, mat, uv) => { // prof: lista ścianek [[o,h],[o,h]]
    const P = [], N = [], L = [], U = [], I = []; for (const [A, B] of prof) { const baza = P.length / 3, dlg = Math.hypot(A[0] - B[0], A[1] - B[1]); for (let s = a; s <= b; s++) { dr.wez(s, p); const w = []; for (const q of [A, B]) { const o = st * (p.hw + q[0]), x = p.x - Math.sin(p.th) * o, z = p.z + Math.cos(p.th) * o; w.push([x, p.y + p.bank * o + q[1], z]); P.push(...w[w.length - 1]); const l = T.swiatlo(p.x - Math.sin(p.th) * st * p.hw, p.z + Math.cos(p.th) * st * p.hw); L.push(l[0], l[1]); }
      const on = st * (B[1] - A[1]), hn = B[0] - A[0]; N.push(...[0, 1].flatMap(() => [Math.sin(p.th) * on / dlg, hn / dlg, -Math.cos(p.th) * on / dlg])); U.push(s * uv, A[1] * uv + A[0], s * uv, B[1] * uv + B[0]);
      if (s < b) { const k = baza + (s - a) * 2; if (st < 0) I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); else I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } }
    const g = geo(new Float32Array(P), new Float32Array(N), new Uint8Array(L), I); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U), 2)); const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; scena.add(m);
  };
  if (j.mury) { murki(T, scena, matMur, matTeren); if (j.sciany) sciany(T, scena, matMur, matTeren, wypiecz); if (j.bryly) hotele(T, scena);
    for (const [st, a, b, d] of j.bariery || []) { pas(a, b, st, [[[.66, .42], [.58, .49]], [[.58, .49], [.58, .55]], [[.58, .55], [.65, .60]], [[.65, .60], [.58, .65]], [[.58, .65], [.58, .71]], [[.58, .71], [.66, .78]]].map(q => q.map(([o, h]) => [o + d, h])), matBar, .5); for (let c = a; c <= b; c += 3) slupki.push([c, st, d]); } }
  else for (const st of [-1, 1]) {
    const pot = new Uint8Array(dr.n); for (let s = 0; s < dr.n - 2; s++) { const q = dr.punkt(s, 0, p), o = st * (q.hw + 8), y = T.wys(q.x - Math.sin(q.th) * o, q.z + Math.cos(q.th) * o); pot[s] = q.y - y > (tr.akt ? 3.4 : 1.5) ? 1 : 0; }
    for (let s = 1, z = -99; s < dr.n; s++) if (pot[s]) { if (s - z < 16) pot.fill(1, z, s); z = s; }
    for (let s = 0; s < dr.n - 3;) { if (!pot[s]) { s++; continue; } let e = s; while (e < dr.n - 3 && pot[e]) e++;
      if (e - s > 9) for (let a = s; a < e;) { const agr = dr.agrafki.some(q => Math.abs(q - a) < 34), dl = agr ? 34 : 45 + ((a * 7919) % 60), b = Math.min(e, a + dl);
        brzeg[st].fill(2, a, b); (j.bariery ||= []).push([st, a, b, 0]); /* ludzie i realizator też mają o niej wiedzieć */
        { pas(a, b, st, [[[.66, .42], [.58, .49]], [[.58, .49], [.58, .55]], [[.58, .55], [.65, .60]], [[.65, .60], [.58, .65]], [[.58, .65], [.58, .71]], [[.58, .71], [.66, .78]]], matBar, .5); for (let c = a; c <= b; c += 3) slupki.push([c, st]); }
        a = b; }
      s = e + 1; }
  }
  { const g = new THREE.BoxGeometry(.09, .95, .12), m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0x8d9294, roughness: .6, metalness: .5 }), slupki.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), e1 = new THREE.Vector3(1, 1, 1); slupki.forEach(([s, st, d = 0], i) => { dr.wez(s, p); const o = st * (p.hw + .74 + d); M.compose(new THREE.Vector3(p.x - Math.sin(p.th) * o, p.y + p.bank * o + .3, p.z + Math.cos(p.th) * o), Q.setFromAxisAngle(Y, -p.th), e1); m.setMatrixAt(i, M); }); m.castShadow = true; m.frustumCulled = false; scena.add(m); }
  swiat.brzeg = brzeg;
  if (plac) { const g = plac; T.plac = (X, Z) => { const u = Math.floor(X - g.x), v = Math.floor(Z - g.z); return u >= 0 && v >= 0 && u < g.nx && v < g.nz && T.d.plac[v * g.nx + u] > 60; }; } // na asfalcie nie rośnie trawa
  if (O) { // barwa ziemi dla kęp trawy i kamieni przy drodze: ta sama, którą widać pod nimi
    const im = tex.ort0.image, W = 1750, Hh = Math.round(W * im.height / im.width), c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, W, Hh); const D = x.getImageData(0, 0, W, Hh).data, [X0, Z0, sx, sz] = j.ort[0], l = v => (v / 255) ** 2.2;
    T.barwa = (X, Z) => { const o = (Math.min(Hh - 1, Math.max(0, Math.floor((Z - Z0) / sz * Hh))) * W + Math.min(W - 1, Math.max(0, Math.floor((X - X0) / sx * W)))) * 4; return [l(D[o]), l(D[o + 1]), l(D[o + 2])]; }; }

  // ---------- tablice z numerem agrafki ----------
  const ile = dr.agrafki.filter(a => a < dr.meta).length;
  if (j.mury && j.numery !== undefined) tablice(T, scena);
  swiat.ileAgrafek = ile;

  // ---------- niebo, słońce ----------
  const nieboM = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false, uniforms: { t: { value: tex.niebo }, obr: { value: opcje.obrot }, jas: { value: opcje.post ? 1.75 : 1 } }, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); }', fragmentShader: `varying vec3 d; uniform sampler2D t; uniform float obr, jas; void main(){ vec3 n = normalize(d); float u = atan(n.z,n.x)/6.2831853+.5+obr; float v = acos(clamp(n.y,-1.,1.))/3.14159265*2048./1100.; vec2 q = vec2(u, 1.-min(v,.995)); vec3 c = texture2D(t, q).rgb; gl_FragColor = vec4(c*jas,1.);
#include <colorspace_fragment>
  }` });
  const kopula = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 32), nieboM); kopula.frustumCulled = false; kopula.renderOrder = -1; scena.add(kopula);
  scena.fog = new THREE.FogExp2(0xa9c2de, 1 / 17000);
  const sun = new THREE.DirectionalLight(0xfff0d8, 4.3); sun.castShadow = true; sun.shadow.mapSize.set(opcje.cien, opcje.cien); const sc = sun.shadow.camera; sc.left = sc.bottom = -38; sc.right = sc.top = 38; sc.near = 1; sc.far = 220; sun.shadow.bias = -.0006; sun.shadow.normalBias = .05; scena.add(sun, sun.target, new THREE.HemisphereLight(0xb9d2ff, 0xa39c78, 1.35)); swiat.sun = sun;
  let recznie = null; const smig = new Smiglowiec(T, scena); swiat.smiglowiec = smig;
  // cel: gdzie jest wyścig (rower gracza); kam.userData.cel, jeśli realizator go ustawi: punkt, na który patrzy. Gdy żadnego nie ma w kadrze, szukam ziemi na osi obiektywu.
  const oko = new THREE.Vector3(), do_ = new THREE.Vector3(), naZiemi = (kam, c) => { const p = kam.position; let d = 6; for (; d < 1400; d *= 1.06) if (T.wys(p.x + oko.x * d, p.z + oko.z * d) > p.y + oko.y * d - 1) break; c.copy(p).addScaledVector(oko, d); return d; };
  const wKadrze = (kam, q) => { if (!q) return 0; const d = do_.set(q.x, q.y, q.z).sub(kam.position).length(); return d > 1 && do_.dot(oko) / d > Math.cos(kam.fov * Math.max(1, kam.aspect) * Math.PI / 360) ? d : 0; };
  let pr = 38; const polCienia = r => { if (r === pr) return; pr = r; sc.left = sc.bottom = -r; sc.right = sc.top = r; sc.updateProjectionMatrix(); };
  swiat.klatka = (kam, przod, t, cel) => {
    zegar.value = t; const gdzie = cel || kam.position; { obraz.tv = +(recznie ?? kam.fov < (kam.aspect < 1 ? 78 : 61)); /* siodło nigdy nie schodzi poniżej 63 (w pionie 82), transmisja prawie zawsze */ uLu.value = 1 / obiektyw(kam); chmury.klatka(gdzie, t); } lod(kam); const c = sun.target.position;
    if (obraz.tv) { // cień tam, gdzie patrzy obiektyw, i tak szeroko, jak widzi
      kam.getWorldDirection(oko); let d = 0; for (const q of [kam.userData.cel, cel]) if (!d && (d = wKadrze(kam, q))) c.set(q.x, q.y, q.z); if (!d) d = naZiemi(kam, c); obraz.ostrosc = d; obraz.gdzie = c;
      const w = d * Math.tan(kam.fov * Math.PI / 360) * Math.max(1, kam.aspect) * 1.25 + 4; polCienia([12, 18, 27, 38, 56, 84].find(r => r > w) || 110);
    } else { polCienia(38); c.copy(kam.position).addScaledVector(przod, 22); }
    { const cel_ = T.oslona ? 1 + .42 * ((T.oslona(c.x, c.z) + T.oslona(gdzie.x, gdzie.z)) / 2) : 1; obraz.jasnosc += (cel_ - obraz.jasnosc) * (Math.abs(t - (swiat.t0 ?? -9)) > .5 ? 1 : .03); swiat.t0 = t; } // oko i kamera przyzwyczajają się do cienia lasu
    smig?.klatka(t, cel || (obraz.tv ? c : kam.position), przod, kam);
    c.x = Math.round(c.x * 4) / 4; c.y = Math.round(c.y * 4) / 4; c.z = Math.round(c.z * 4) / 4; sun.position.copy(c).addScaledVector(T.sun, 110); };
  swiat.tv = on => { recznie = on; }; swiat.obraz = obraz; // true albo false wymusza, null: według obiektywu
  swiat.zwolnij = () => { sz?.zwolnij(); smig?.zwolnij?.(); obraz.gdzie = null; obraz.jasnosc = 1; T.barwa = T.plac = T.oslona = T.slonce = null; };
  swiat.zegar = zegar; return swiat;
}

let nieboOdb = null; // odbicie nieba liczone raz na całą grę: jest wspólne dla aktów, a robione od nowa zostawało w pamięci karty po każdym z nich
export async function wczytajTekstury(renderer, postep, telefon, tr) {
  const L = new THREE.TextureLoader(), an = Math.min(telefon ? 4 : 8, renderer.capabilities.getMaxAnisotropy()), o = {};
  const lista = { trawa: 'aerial_grass_rock_Diffuse', trawaN: 'aerial_grass_rock_nor_gl', skala: 'rock_face_03_Diffuse', skalaN: 'rock_face_03_nor_gl', piarg: 'rocky_trail_Diffuse', piargN: 'rocky_trail_nor_gl', asfalt: 'asphalt_01_Diffuse', asfaltN: 'asphalt_01_nor_gl', niebo: 'niebo', ...(tr.murki ? { mur: 'mur_stelvio_Diffuse', murN: 'mur_stelvio_nor_gl' } : {}), ...(tr.las ? { lisc: 'sciolka', liscN: 'sciolka_n', kora: 'kora', drzewa: 'drzewa' } : {}) };
  (tr.ort || []).forEach((f, i) => { lista['ort' + i] = f; });
  await Promise.all(Object.entries(lista).map(async ([k, f]) => { const t = await L.loadAsync(`t/${f}.webp`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = tr.las ? Math.min(an, /^asfalt$/.test(k) ? 8 : /^(asfaltN|ort)/.test(k) ? 4 : 2) : an; if (!k.endsWith('N')) t.colorSpace = THREE.SRGBColorSpace; if (k.startsWith('ort')) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; if (k === 'niebo') { t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; } o[k] = t; postep(); }));
  if (!nieboOdb) { const h = await new HDRLoader().loadAsync('t/niebo_1k.hdr'); h.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer); nieboOdb = pm.fromEquirectangular(h).texture; h.dispose(); pm.dispose(); } o.env = nieboOdb; postep(); return o;
}
