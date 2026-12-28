// Świat: teren z prawdziwych wysokości, asfalt, murki i bariery, niebo i światło.
import * as THREE from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { Droga } from './fizyka.js';
import { most, woda, tory, slupy } from './dolina.js';
import { brzegStelvio, murki, tablice } from './mury.js';
import { sciany, hotele } from './przelecz.js';
import { terenLod } from './siatka.js';
import { powietrze, chmury } from './powietrze.js';
import { obraz, obiektyw } from './obraz.js';
import { szczegol } from './szczegol.js';
import { Smiglowiec } from './smiglowiec.js';
const C = THREE.ShaderChunk;
C.fog_fragment = `#ifdef USE_FOG
  float fogFactor = 1.0 - exp( - fogDensity * vFogDepth );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;
const podmien = (t, a, b) => { if (!t.includes(a)) throw new Error('shader: brak ' + a); return t.replace(a, b); };

// Każdy materiał dostaje wypieczone słońce (x) i zacienienie otoczenia (y) z atrybutu aL.
export function wypiecz(mat, vert = '', frag = {}, uni = {}, klucz = '') {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni, chmury.sa ? { uCh: chmury.uCh } : {});
    s.vertexShader = podmien(podmien(s.vertexShader, '#include <common>', '#include <common>\nattribute vec2 aL; varying vec2 vL;' + (chmury.sa ? ' varying float vCh;' : '') + (frag.deklV || '')), '#include <begin_vertex>', '#include <begin_vertex>\nvL = aL;' + vert);
    if (chmury.sa) s.vertexShader = podmien(s.vertexShader, '#include <fog_vertex>', '#include <fog_vertex>\nvCh = chmura(cameraPosition.xz+vFogR.xz);');
    let f = podmien(s.fragmentShader, '#include <common>', '#include <common>\nvarying vec2 vL; float gCien = 1., gAo = 1.;' + (chmury.sa ? ' varying float vCh;' : '') + (frag.dekl || ''));
    f = podmien(f, '#include <lights_fragment_begin>', podmien(C.lights_fragment_begin, 'getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= vL.x * gCien' + (chmury.sa ? ' * vCh' : '') + ';'));
    f = podmien(f, '#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vL.y * gAo; reflectedLight.indirectSpecular *= vL.y * vL.y * gAo;');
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

const SZUM = `
float h21(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float sz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return sz(p)*.5+sz(p*2.13+7.1)*.28+sz(p*4.3-3.7)*.15+sz(p*9.1)*.07; }
vec3 nm(vec4 t){ return t.xyz*2.-1.; }`;

// Kolor ziemi ze zdjęcia lotniczego: blisko 0,75 m na piksel, szeroko 5 m. Przezroczystość = poza zdjęciem.
const ORT = `uniform float uOrt; uniform sampler2D tO0,tO1; uniform vec4 uO0,uO1;
vec4 ortM(vec2 p){ vec2 a=(p-uO0.xy)*uO0.zw, b=(p-uO1.xy)*uO1.zw; vec4 c=texture2D(tO0,vec2(a.x,1.-a.y)), d=texture2D(tO1,vec2(b.x,1.-b.y)); vec2 e=min(a,1.-a), f=min(b,1.-b); d.a*=smoothstep(0.,.02,min(f.x,f.y)); return mix(d,c,smoothstep(0.,.02,min(e.x,e.y))*c.a); }
const vec3 AT=vec3(0.1710,0.1240,0.0273), AP=vec3(0.2990,0.2238,0.1516), AS=vec3(0.2320,0.1461,0.0839);
float szcz(vec2 u){ return dot(texture2D(tSkala,u).rgb,vec3(1.))/dot(AS,vec3(1.)); }`;

const LAS = `uniform float uLas; uniform sampler2D tLas; uniform vec4 uLG;
float lasM(vec2 p){ if (uLas<.5) return 0.; vec2 q=(p-uLG.xy)*uLG.zw; float w=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.); return mix(1., smoothstep(.3,.7,texture2D(tLas,q).r), w); }`;

export function budujSwiat(T, tex, scena, opcje) {
  const swiat = {}, j = T.j, dr = T.droga, tr = opcje.tr, L0 = j.las, tM = new THREE.DataTexture(L0 ? T.d.las : new Uint8Array(1), L0 ? L0.nx : 1, L0 ? L0.nz : 1, THREE.RedFormat); tM.minFilter = tM.magFilter = THREE.LinearFilter; tM.needsUpdate = true;
  const uL = { uLas: { value: L0 ? 1 : 0 }, tLas: { value: tM }, uLG: { value: L0 ? new THREE.Vector4(L0.x - L0.d / 2, L0.z - L0.d / 2, 1 / (L0.nx * L0.d), 1 / (L0.nz * L0.d)) : new THREE.Vector4() } };
  const O = j.ort && tex.ort0, uO = { uOrt: { value: O ? 1 : 0 }, tO0: { value: tex.ort0 || tM }, tO1: { value: tex.ort1 || tM }, uO0: { value: new THREE.Vector4() }, uO1: { value: new THREE.Vector4() } }; if (O) j.ort.forEach(([x, z, w, h], i) => uO['uO' + i].value.set(x, z, 1 / w, 1 / h));
  const zegar = { value: 0 }, uLu = { value: 1 }, sz = j.plac ? szczegol(T, opcje.cien < 2048) : null; if (j.plac) { powietrze(T, opcje.post); obraz.nasycenie = 1.26; }
  // ---------- materiał terenu ----------
  const uT = { tTrawa: { value: tex.trawa }, nTrawa: { value: tex.trawaN }, tSkala: { value: tex.skala }, nSkala: { value: tex.skalaN }, tPiarg: { value: tex.piarg }, nPiarg: { value: tex.piargN }, uS: { value: T.S }, uLu, tLisc: { value: tex.lisc || tex.piarg }, nLisc: { value: tex.liscN || tex.piargN }, ...uL, ...uO, ...sz?.uni }; if (j.plac) { const g = j.plac, m = new THREE.DataTexture(T.d.plac, g.nx, g.nz, THREE.RedFormat); m.minFilter = m.magFilter = THREE.LinearFilter; m.unpackAlignment = 1; m.needsUpdate = true; uT.tLas = { value: m }; uT.tLisc = { value: tex.asfalt }; uT.nLisc = { value: tex.asfaltN }; uT.uPG = { value: new THREE.Vector4(g.x, g.z, 1 / (g.nx * g.d), 1 / (g.nz * g.d)) }; } // bez lasu te trzy miejsca na tekstury są wolne
  const matTeren = wypiecz(new THREE.MeshStandardMaterial({ roughness: .95, metalness: 0 }), '\nvW = position; vNW = normal;', {
    deklV: 'varying vec3 vW; varying vec3 vNW;',
    dekl: `varying vec3 vW; varying vec3 vNW; uniform sampler2D tTrawa,nTrawa,tSkala,nSkala,tPiarg,nPiarg,tLisc,nLisc; uniform float uS, uLu; vec3 gN;` + SZUM + LAS + ORT + (j.plac ? `\nuniform vec4 uPG; float placM(vec2 p){ vec2 q=(p-uPG.xy)*uPG.zw; return step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.)*smoothstep(.35,.65,texture2D(tLas,q).r); }` : '') + (sz ? sz.glsl : ''),
    kolor: `
      vec3 N = normalize(vNW); float dl = vFogDepth*uLu, alt = vW.y/uS;
      float m1 = fb(vW.xz*.011), m2 = fb(vW.xz*.09+4.), m3 = sz(vW.xz*.0023);
      float st = 1.-N.y + (m2-.5)*.16 + (fb(vW.xz*.55+2.)-.5)*.30*(1.-smoothstep(80.,300.,dl));
      float wS = smoothstep(.20,.34,st);
      float wP = clamp(smoothstep(.56,.74, m1*.72+m2*.36 + (alt-2640.)*.00075 + st*.55),0.,1.)*(1.-wS);
      float wl = lasM(vW.xz)*mix(1., smoothstep(.26,.34,m3*.6+m1*.4), smoothstep(700.,1000.,dl)), wL = wl*(1.-wS)*smoothstep(.22,.50,m2*.7+m1*.3); if (uLas > .5) wP = 0.;
      float wT = 1.-wS-wP-wL; vec4 ort = uOrt > .5 ? ortM(vW.xz) : vec4(0.); if (ort.a > .995) { wT = wP = wL = wS = 0.; }
      float blisko = 1.-smoothstep(60.,260.,dl);
      vec3 kol = vec3(0.), nor = vec3(0.);
      vec2 uv = vW.xz;
      if (wT > .01) { vec3 a = texture2D(tTrawa, uv*.21).rgb, b = texture2D(tTrawa, uv*.031+.3).rgb; vec3 t = mix(b, a*(.45+b*2.2), .35+.5*blisko);
        float tg = dot(t,vec3(.333)); t = mix(t, vec3(tg)*vec3(.86,1.06,.52), .72); t *= mix(vec3(.78,.98,.72), vec3(1.22,1.06,.80), smoothstep(.3,.75,m1*.6+m2*.5)); if (uLas > .5) t *= mix(vec3(.80,1.02,.58), vec3(.50,.66,.34), wl); kol += t*1.55*wT; nor += nm(texture2D(nTrawa, uv*.21))*wT*blisko; }
      if (wL > .01) { vec3 a = texture2D(tLisc, uv*.23).rgb, b = texture2D(tLisc, uv*.037+.2).rgb; kol += mix(b, a*(.5+b*1.6), .3+.6*blisko)*1.3*wL; nor += nm(texture2D(nLisc, uv*.23))*wL*blisko; }
      if (wP > .01) { vec3 a = texture2D(tPiarg, uv*.29).rgb, b = texture2D(tPiarg, uv*.043+.7).rgb; float s = dot(mix(b,a,.3+.6*blisko),vec3(.333));
        kol += mix(vec3(.60,.585,.56),vec3(.70,.66,.59),m2)*s*2.05*wP; nor += nm(texture2D(nPiarg, uv*.29))*wP*blisko*1.2; }
      vec3 pertT = vec3(nor.x,0.,nor.y);
      if (wS > .01) { vec3 w = pow(abs(N), vec3(5.)); w /= w.x+w.y+w.z; float k1=.115,k2=.021; vec3 c1=vec3(0.),c2=vec3(0.),p=vec3(0.);
        if(w.x>.05){ c1+=texture2D(tSkala,vW.zy*k1).rgb*w.x; c2+=texture2D(tSkala,vW.zy*k2).rgb*w.x; vec3 q=nm(texture2D(nSkala,vW.zy*k1))*blisko+nm(texture2D(nSkala,vW.zy*k2))*.8; p+=vec3(0.,q.y,q.x)*w.x; }
        if(w.y>.05){ c1+=texture2D(tSkala,vW.xz*k1).rgb*w.y; c2+=texture2D(tSkala,vW.xz*k2).rgb*w.y; vec3 q=nm(texture2D(nSkala,vW.xz*k1))*blisko+nm(texture2D(nSkala,vW.xz*k2))*.8; p+=vec3(q.x,0.,q.y)*w.y; }
        if(w.z>.05){ c1+=texture2D(tSkala,vW.xy*k1).rgb*w.z; c2+=texture2D(tSkala,vW.xy*k2).rgb*w.z; vec3 q=nm(texture2D(nSkala,vW.xy*k1))*blisko+nm(texture2D(nSkala,vW.xy*k2))*.8; p+=vec3(q.x,q.y,0.)*w.z; }
        vec3 c = mix(c2, c1*(.35+c2*2.4), .3+.55*blisko); float g = dot(c,vec3(.333)); c = mix(c, vec3(g)*(uLas > .5 ? vec3(1.02,.82,.60) : vec3(1.02,1.,.97)), uLas > .5 ? .8 : .62);
        c *= mix(vec3(1.22,1.13,1.02), vec3(.92,.95,1.), smoothstep(.35,.65,fb(vec2(vW.y*.055, m1*3.)+vW.xz*.004)));
        kol += c*1.75*wS; pertT += p*wS; }
      if (ort.a > .005) { // zdjęcie daje barwę, tekstury tylko drobny rysunek pod kołami
        vec3 c = ort.rgb; float gz = smoothstep(.34,.60,(c.g-c.b)/(c.g+.02)), sk = smoothstep(.30,.50,st)*(1.-.75*gz); vec3 d = vec3(1.), po = vec3(0.);
        if (blisko > .01) { vec3 dT = texture2D(tTrawa,uv*.23).rgb/AT*(.45+.55*texture2D(tTrawa,uv*.057+.3).rgb/AT), dP = texture2D(tPiarg,uv*.31).rgb/AP*(.4+.6*texture2D(tPiarg,uv*.083+.6).rgb/AP); d = mix(dP,dT,gz); d = mix(pow(mix(vec3(dot(d,vec3(.35,.5,.15))),d,.35),vec3(1.2)),vec3(1.),sk); po = mix(nm(texture2D(nPiarg,uv*.31))*1.2, nm(texture2D(nTrawa,uv*.23)), gz)*(1.-sk)*blisko; po = vec3(po.x,0.,po.y); }
        if (sk > .01) { vec3 w = pow(abs(N), vec3(5.)); w /= w.x+w.y+w.z; float k1=.115,k2=.021,e=0.,bs=1.-smoothstep(250.,1300.,dl); if(w.x>.05){ e+=(szcz(vW.zy*k1)*bs+1.-bs)*szcz(vW.zy*k2)*w.x; vec3 q=nm(texture2D(nSkala,vW.zy*k1))*blisko+nm(texture2D(nSkala,vW.zy*k2))*.8; po+=vec3(0.,q.y,q.x)*w.x*sk; } if(w.y>.05){ e+=(szcz(vW.xz*k1)*bs+1.-bs)*szcz(vW.xz*k2)*w.y; vec3 q=nm(texture2D(nSkala,vW.xz*k1))*blisko+nm(texture2D(nSkala,vW.xz*k2))*.8; po+=vec3(q.x,0.,q.y)*w.y*sk; } if(w.z>.05){ e+=(szcz(vW.xy*k1)*bs+1.-bs)*szcz(vW.xy*k2)*w.z; vec3 q=nm(texture2D(nSkala,vW.xy*k1))*blisko+nm(texture2D(nSkala,vW.xy*k2))*.8; po+=vec3(q.x,q.y,0.)*w.z*sk; } d *= mix(1.,clamp(e,.35,1.9),sk*.85); }
${j.plac ? `        // lipiec w południe: skała szara, każda trawa, także ta wypłowiała na zdjęciu z jesieni, zielona i nasycona
        float sg = ${sz ? 'szczegol(vW.xz)' : '1.'}, jc = dot(c,vec3(.3,.6,.1)), br = (max(c.r,c.g)-c.b)/(max(c.r,c.g)+.02), zi = smoothstep(.16,.42,br)*(1.-.55*smoothstep(.40,.62,st)); vec3 tr = vec3(jc)*mix(vec3(.90,1.06,.38), vec3(.58,1.14,.28), smoothstep(-.06,.10,(c.g-c.r)/(c.g+.02))); c = mix(mix(vec3(jc), c, .75)*vec3(1.03,1.,.97), mix(tr, c*vec3(.88,1.08,.72), .35), zi); c *= pow(clamp(jc/.30,.36,1.9), .86)*mix(.50,.58,zi)*sg; c += vec3(.050,.048,.043)*smoothstep(.13,.0,jc);
        kol = mix(kol, max(c,vec3(.006))*mix(vec3(1.),pow(clamp(d,.18,2.6),vec3(1.3)),.30+.62*blisko)*(.86+.28*m2), ort.a); pertT = mix(pertT, po, ort.a); }
` : `        c = mix(vec3(dot(c,vec3(.3,.6,.1))), c, .95-.10*gz)*vec3(1.,.985,1.02); c *= pow(clamp(dot(c,vec3(.3,.6,.1))/.30,.05,2.), .32); kol = mix(kol, c*mix(vec3(1.),clamp(d,.18,2.6),.30+.62*blisko)*(.86+.28*m2)*.66, ort.a); pertT = mix(pertT, po, ort.a); }
`}${j.plac ? '      if (ort.a < .995) kol = mix(mix(vec3(dot(kol, vec3(.3,.6,.1))), kol, .45)*vec3(1.06,.97,.80)*.92, kol, ort.a); // poza zdjęciem późne lato, tak samo zgaszone jak na nim\n' : ''}      // daleko: lasy w dolinie, śnieg na graniach
      float las = smoothstep(2230.,2080., alt+(m3-.5)*260.+(m1-.5)*120.)*smoothstep(700.,1500.,dl)*(1.-smoothstep(.34,.5,st))*(1.-ort.a); kol = mix(kol, vec3(.030,.052,.026)*(0.7+m2), las*.92);
      if (uLas > .5) { las = 0.; float ko = wl*smoothstep(230.,420.,dl), ci = wl*(1.-ko); gAo = 1.-.42*ci; if (ko > .01) { float bu = fb(vW.xz*.13); vec2 bq = vW.xz*.16; kol = mix(kol, mix(vec3(.022,.042,.014), vec3(.078,.118,.036), bu)*(.75+.5*m3), ko); pertT = mix(pertT, vec3(sz(bq-vec2(.3,0.))-sz(bq+vec2(.3,0.)), 0., sz(bq-vec2(0.,.3))-sz(bq+vec2(0.,.3)))*1.5, ko); } float cd = ci*smoothstep(38.,58.,dl); if (cd > .01) gCien = mix(1., .16+.84*smoothstep(.52,.72,fb(vW.xz*.30)), cd); }
      float sn = smoothstep(2920.,3120., alt+(m1-.5)*420.+(m2-.5)*140. - N.z*120.)*(1.-smoothstep(.30,.52,st+(m2-.5)*.25)); kol = mix(kol, vec3(.86,.90,.96), sn); pertT *= 1.-.85*max(sn,las);
${j.plac ? `      float pc = placM(vW.xz); if (pc > .01) { vec3 a = texture2D(tLisc, uv*.36).rgb, b = texture2D(tLisc, uv*.057+.4).rgb; float g = dot(a,vec3(.333)), gb = dot(b,vec3(.333)); vec3 q = vec3(.245,.243,.24)*mix(1., (.45+g*2.6)*(.6+gb*1.9), .75)*(.84+.30*fb(uv*.11)); float pk = abs(sz(uv*.42+fb(uv*1.7)*1.3)-.5); q = mix(q, vec3(.035), (1.-smoothstep(.004,.012,pk))*step(.56,sz(uv*.07+9.))*(1.-smoothstep(10.,42.,dl))*.35); kol = mix(kol, q, pc); pertT = mix(pertT, vec3(nm(texture2D(nLisc, uv*.36)).xy*.9*(1.-smoothstep(20.,70.,dl)),0.).xzy, pc); }\n` : ''}      diffuseColor.rgb = kol; gN = normalize(N + pertT*.95);`,
    normalna: 'normal = normalize((viewMatrix*vec4(gN,0.)).xyz);',
  }, uT, j.plac ? 'teren-plac' : 'teren');

  // ---------- bliski teren w kaflach ----------
  const lod = j.plac ? terenLod(T, scena, matTeren, normalna, geo, opcje.cien < 2048 ? .75 : 1) : null;
  if (!lod) { const g = j.siatki[0], H = T.H[0], e0 = T.d.e0, l0 = T.d.l0, K = 64, kx = (g.nx - 1) / K, kz = (g.nz - 1) / K, krok = new Uint8Array(kx * kz);
    for (let a = 0; a < kz; a++) for (let b = 0; b < kx; b++) { let m = 255; for (let i = 0; i <= K; i += 2) for (let q = 0; q <= K; q += 2) m = Math.min(m, e0[(a * K + i) * g.nx + b * K + q]); krok[a * kx + b] = m < 76 ? 1 : m < 180 ? 2 : 4; }
    const sas = (a, b) => a < 0 || b < 0 || a >= kz || b >= kx ? 4 : krok[a * kx + b], idx = {};
    for (const k of [1, 2, 4]) { const n = K / k, A = new Uint16Array(n * n * 6); let o = 0; for (let i = 0; i < n; i++) for (let q = 0; q < n; q++) { const p = i * (n + 1) + q; if ((i + q) & 1) A.set([p, p + n + 1, p + 1, p + 1, p + n + 1, p + n + 2], o); else A.set([p, p + n + 1, p + n + 2, p, p + n + 2, p + 1], o); o += 6; } idx[k] = new THREE.BufferAttribute(A, 1); }
    for (let a = 0; a < kz; a++) for (let b = 0; b < kx; b++) {
      const k = krok[a * kx + b], n = K / k + 1, P = new Float32Array(n * n * 3), N = new Int8Array(n * n * 4), L = new Uint8Array(n * n * 2);
      for (let i = 0; i < n; i++) for (let q = 0; q < n; q++) {
        const gi = a * K + i * k, gj = b * K + q * k, o = i * n + q; let h = H[gi * g.nx + gj];
        const kr = (m, wzdluz) => { if (m <= k) return; const w = wzdluz ? q * k : i * k, r = w % m; if (!r) return; const lo = w - r, f = r / m; h = wzdluz ? H[gi * g.nx + b * K + lo] * (1 - f) + H[gi * g.nx + b * K + lo + m] * f : H[(a * K + lo) * g.nx + gj] * (1 - f) + H[(a * K + lo + m) * g.nx + gj] * f; };
        if (i === 0) kr(sas(a - 1, b), true); else if (i === n - 1) kr(sas(a + 1, b), true); if (q === 0) kr(sas(a, b - 1), false); else if (q === n - 1) kr(sas(a, b + 1), false);
        P[o * 3] = g.x + gj * g.d; P[o * 3 + 1] = h; P[o * 3 + 2] = g.z + gi * g.d; normalna(H, g.nx, g.nz, gi, gj, g.d, Math.max(2, k), N, o * 4); L[o * 2] = l0[(gi * g.nx + gj) * 2]; L[o * 2 + 1] = l0[(gi * g.nx + gj) * 2 + 1];
      }
      const m = new THREE.Mesh(geo(P, N, L, idx[k]), matTeren); m.receiveShadow = true; m.matrixAutoUpdate = false; scena.add(m);
    } }
  // ---------- średni i daleki: tylko to, co widać z drogi ----------
  for (const n of [1, 2]) {
    const g = j.siatki[n], w = j.siatki[n - 1], H = T.H[n], W = T.d['w' + n], l = T.d['l' + n], nr = new Int32Array(g.nx * g.nz).fill(-1), t = [0, 0, 0, 0], x1 = w.x + (w.nx - 1) * w.d, z1 = w.z + (w.nz - 1) * w.d;
    let P, N, L, I; const v = (i, q) => { const o = i * g.nx + q; if (nr[o] < 0) { nr[o] = P.length / 3; P.push(g.x + q * g.d, H[o], g.z + i * g.d); normalna(H, g.nx, g.nz, i, q, g.d, 1, t, 0); N.push(t[0], t[1], t[2], 0); L.push(l[o * 2], l[o * 2 + 1]); } return nr[o]; };
    const mt = matTeren.clone(); mt.onBeforeCompile = matTeren.onBeforeCompile; mt.customProgramCacheKey = matTeren.customProgramCacheKey; mt.polygonOffset = true; mt.polygonOffsetFactor = n * 2; mt.polygonOffsetUnits = n * 8;
    const KC = lod ? 48 : 1e5; for (let ci = 0; ci < g.nz - 1; ci += KC) for (let cq = 0; cq < g.nx - 1; cq += KC) { // w jednym kawałku albo, przy rzedniejącym terenie, w kwadratach, żeby nie rysować tego za plecami
    P = []; N = []; L = []; I = []; const ei = Math.min(g.nz - 1, ci + KC), eq = Math.min(g.nx - 1, cq + KC); if (lod) for (let i = ci; i <= ei; i++) nr.fill(-1, i * g.nx + cq, i * g.nx + eq + 1);
    for (let i = ci; i < ei; i++) for (let q = cq; q < eq; q++) { if (!W[i * g.nx + q]) continue; const x = g.x + q * g.d, z = g.z + i * g.d; if (x > w.x + 2 && x + g.d < x1 - 2 && z > w.z + 2 && z + g.d < z1 - 2) continue; const a = v(i, q), b = v(i + 1, q), c = v(i, q + 1), d = v(i + 1, q + 1); I.push(a, b, d, a, d, c); }
    if (!I.length) continue; const m = new THREE.Mesh(geo(new Float32Array(P), new Int8Array(N), new Uint8Array(L), new THREE.BufferAttribute(new Uint32Array(I), 1)), mt); m.frustumCulled = !!lod; m.matrixAutoUpdate = !lod; scena.add(m); }
  }

  // ---------- asfalt ----------
  const matDroga = wypiecz(new THREE.MeshStandardMaterial({ roughness: .86 }), '\nvW = position; vNW = normal; vD = aD;' + (j.plac ? ' vP = aP;' : ''), {
    deklV: 'attribute vec3 aD; varying vec3 vD; varying vec3 vW; varying vec3 vNW;' + (j.plac ? 'attribute float aP; varying float vP;' : ''),
    dekl: (j.plac ? `varying float vP; uniform vec2 uOs[${j.osie.length}];` : '') + 'varying vec3 vD; varying vec3 vW; varying vec3 vNW; uniform sampler2D tAsf,nAsf,tPiarg,nPiarg; uniform float uLin, uKr; vec3 gN; float gR;' + SZUM + LAS,
    kolor: `
      float off = vD.x, s = vD.y, hw = vD.z+uKr, ao = abs(off), dl = vFogDepth; vec2 uv = vW.xz;
      vec3 a = texture2D(tAsf, uv*.36).rgb, b = texture2D(tAsf, uv*.057+.4).rgb; float g = dot(a,vec3(.333)), gb = dot(b,vec3(.333));
      float mk = fb(uv*.35), md = fb(vec2(off*.5, s*.045)), bl = 1.-smoothstep(10.,42.,dl);
      vec3 kol = vec3(.245,.243,.24)*mix(1., (.45+g*2.6)*(.6+gb*1.9), .75);
      kol *= .86+.30*md; float slad = exp(-pow((ao-1.65-sign(ao-1.65)*.0)/.95,2.)); kol *= 1.-.10*slad;
      // łaty i spękania zalane smołą
      vec2 kom = floor(vec2((off+9.)/1.9, s/6.5)); float lat = step(.945, h21(kom+3.1))*(uKr > 0. ? .3 : 1.); vec2 fk = fract(vec2((off+9.)/1.9, s/6.5)); float br = min(min(fk.x,1.-fk.x)*1.9, min(fk.y,1.-fk.y)*6.5);
      kol = mix(kol, kol*.66, lat*smoothstep(.02,.06,br)); kol = mix(kol, vec3(.03), lat*(1.-smoothstep(.02,.05,br))*.8);
      float pk = abs(sz(uv*.42+fb(uv*1.7)*1.3)-.5); kol = mix(kol, vec3(.035), (1.-smoothstep(.004,.012,pk))*step(.56,sz(uv*.07+9.))*bl*(uKr > 0. ? .35 : .85));
      // linie
      float zuz = smoothstep(.28,.52, fb(uv*2.6)+.12), aa = fwidth(off)*.8+.008;
      float kr = 1.-smoothstep(.055+uKr*.03,.055+uKr*.03+aa, abs(ao-(hw-.30))); float sr = uKr > 0. ? 0. : (1.-smoothstep(.05,.05+aa, ao))*step(fract(s/7.5),.42); if (uKr > 0.) zuz = .55+.45*zuz;
${j.plac ? `      { float wOs = 0.; for (int i = 0; i < ${j.osie.length}; i++) wOs = max(wOs, step(uOs[i].x, s)*step(s, uOs[i].y)); sr = wOs*(1.-smoothstep(.065,.065+aa, ao)); kr *= mix(1., step(fract(s*.5),.5), step(.5, vP)); }\n` : ''}      kol = mix(kol, vec3(.74,.735,.71), max(kr,sr)*zuz*.92*step(uLin, s));
      // postrzępiony brzeg w żwir
      float kraw = smoothstep(-.16,.10, ao-hw+(fb(uv*3.1)-.5)*.55); ${j.plac ? 'kraw *= 1.-smoothstep(.4,.6,vP); ' : ''}vec3 zw = texture2D(tPiarg, uv*.33).rgb; zw = mix(zw, vec3(dot(zw,vec3(.333))), .6)*1.5; kol = mix(kol, zw*vec3(1.,.97,.92), kraw);
      if (uLas > .5) { float wl = lasM(uv), li = wl*smoothstep(-1.2,-.1,ao-hw)*smoothstep(.54,.62,fb(uv*5.)); kol = mix(kol, vec3(.17,.105,.05)*(.7+.6*g), li*.8); kol *= mix(vec3(1.), vec3(.66,.58,.46), kraw*wl); gAo = 1.-.30*wl; gCien = mix(1., .16+.84*smoothstep(.50,.72,fb(uv*.26)), wl*smoothstep(38.,58.,dl)); }
      vec3 n1 = nm(texture2D(nAsf, uv*.36)), n2 = nm(texture2D(nPiarg, uv*.33)); vec2 np = mix(n1.xy*.9, n2.xy*1.1, kraw)*(1.-smoothstep(20.,70.,dl));
      diffuseColor.rgb = kol; gN = normalize(normalize(vNW)+vec3(np.x,0.,np.y));`,
    normalna: 'normal = normalize((viewMatrix*vec4(gN,0.)).xyz);',
  }, { ...(j.osie ? { uOs: { value: j.osie.map(q => new THREE.Vector2(...q)) } } : {}), uKr: { value: j.mury ? .48 : 0 }, uLin: { value: j.linie ?? -1 }, tAsf: { value: tex.asfalt }, nAsf: { value: tex.asfaltN }, tPiarg: uT.tPiarg, nPiarg: uT.nPiarg, ...uL }, j.plac ? 'droga-plac' : 'droga');
  const brzeg = j.mury ? brzegStelvio(T) : { '-1': new Uint8Array(dr.n), '1': new Uint8Array(dr.n) }; // 0 nic, 1 murek, 2 bariera, 3 mur oporowy
  { const mr = (st, s) => j.mury && brzeg[st][s] === 1, pr = (h, s) => [-h - (mr(-1, s) ? .62 : 1.35), -h - .5, -h, -h / 2, 0, h / 2, h, h + .5, h + (mr(1, s) ? .62 : 1.35)], n = 9, KW = lod ? 120 : 60, p = {}, na = (j.placy || []).reduce((o, [st, a, b]) => { o[st].fill(1, a, b); return o; }, { '-1': new Uint8Array(dr.n), '1': new Uint8Array(dr.n) });
    for (let s0 = 0; s0 < dr.n - 2; s0 += KW) {
      const m = Math.min(KW, dr.n - 2 - s0) + 1, P = new Float32Array(m * n * 3), N = new Float32Array(m * n * 3), L = new Uint8Array(m * n * 2), D = new Float32Array(m * n * 3), Pl = new Float32Array(m * n), I = [];
      for (let i = 0; i < m; i++) { dr.wez(s0 + i, p); const hw = p.hw, th = p.th, sp = p.spadek; pr(hw, s0 + i).forEach((o, q) => {
        const k = i * n + q, x = p.x - Math.sin(th) * o, z = p.z + Math.cos(th) * o, br = q === 0 || q === n - 1; P[k * 3] = x; P[k * 3 + 1] = p.y + p.bank * Math.max(-hw - .5, Math.min(hw + .5, o)) - (br && !mr(q ? 1 : -1, s0 + i) ? na[q ? 1 : -1][s0 + i] ? .04 : .42 : 0) + .02; Pl[k] = na[q < 4 ? -1 : 1][s0 + i]; P[k * 3 + 2] = z;
        const nx = -Math.cos(th) * sp + Math.sin(th) * p.bank, nz = -Math.sin(th) * sp - Math.cos(th) * p.bank, l = Math.hypot(nx, 1, nz); N[k * 3] = nx / l; N[k * 3 + 1] = 1 / l; N[k * 3 + 2] = nz / l;
        const w = T.swiatlo(x, z); L[k * 2] = w[0]; L[k * 2 + 1] = Math.max(w[1], 150); D[k * 3] = o; D[k * 3 + 1] = s0 + i; D[k * 3 + 2] = hw; if (i < m - 1 && q < n - 1) I.push(k, k + 1, k + n, k + 1, k + n + 1, k + n); }); }
      const g = geo(P, N, L, I); g.setAttribute('aD', new THREE.BufferAttribute(D, 3)); if (j.plac) g.setAttribute('aP', new THREE.BufferAttribute(Pl, 1)); const me = new THREE.Mesh(g, matDroga); me.receiveShadow = true; me.matrixAutoUpdate = false; scena.add(me);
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
    const pot = new Uint8Array(dr.n); for (let s = 0; s < dr.n - 2; s++) { const q = dr.punkt(s, 0, p), o = st * (q.hw + 8), y = T.wys(q.x - Math.sin(q.th) * o, q.z + Math.cos(q.th) * o); pot[s] = q.y - y > 1.5 ? 1 : 0; }
    for (const [a, b] of j.mosty || []) pot.fill(0, Math.floor(a) - 1, Math.ceil(b) + 2);
    for (let s = 1, z = -99; s < dr.n; s++) if (pot[s]) { if (s - z < 16) pot.fill(1, z, s); z = s; }
    for (let s = 0; s < dr.n - 3;) { if (!pot[s]) { s++; continue; } let e = s; while (e < dr.n - 3 && pot[e]) e++;
      if (e - s > 9) for (let a = s; a < e;) { const agr = dr.agrafki.some(q => Math.abs(q - a) < 34), dl = agr ? 34 : 45 + ((a * 7919) % 60), b = Math.min(e, a + dl);
        brzeg[st].fill(2, a, b);
        { pas(a, b, st, [[[.66, .42], [.58, .49]], [[.58, .49], [.58, .55]], [[.58, .55], [.65, .60]], [[.65, .60], [.58, .65]], [[.58, .65], [.58, .71]], [[.58, .71], [.66, .78]]], matBar, .5); for (let c = a; c <= b; c += 3) slupki.push([c, st]); }
        a = b; }
      s = e + 1; }
  }
  { const g = new THREE.BoxGeometry(.09, .95, .12), m = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0x8d9294, roughness: .6, metalness: .5 }), slupki.length), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), e1 = new THREE.Vector3(1, 1, 1); slupki.forEach(([s, st, d = 0], i) => { dr.wez(s, p); const o = st * (p.hw + .74 + d); M.compose(new THREE.Vector3(p.x - Math.sin(p.th) * o, p.y + p.bank * o + .3, p.z + Math.cos(p.th) * o), Q.setFromAxisAngle(Y, -p.th), e1); m.setMatrixAt(i, M); }); m.castShadow = true; m.frustumCulled = false; scena.add(m); }
  for (const [a, b] of j.mosty || []) { for (const st of [-1, 1]) brzeg[st].fill(2, Math.floor(a), Math.ceil(b)); most(T, scena, a, b); }
  if (T.d.woda) woda(T, scena); if (j.tory) tory(T, scena); if (j.slupy) slupy(T, scena);
  swiat.brzeg = brzeg;
  if (j.plac) { const g = j.plac; T.plac = (X, Z) => { const u = Math.floor(X - g.x), v = Math.floor(Z - g.z); return u >= 0 && v >= 0 && u < g.nx && v < g.nz && T.d.plac[v * g.nx + u] > 60; }; } // na asfalcie nie rośnie trawa
  if (O) { // barwa ziemi dla kęp trawy i kamieni przy drodze: ta sama, którą widać pod nimi
    const im = tex.ort0.image, W = 1750, Hh = Math.round(W * im.height / im.width), c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, W, Hh); const D = x.getImageData(0, 0, W, Hh).data, [X0, Z0, sx, sz] = j.ort[0], l = v => (v / 255) ** 2.2;
    T.barwa = (X, Z) => { const o = (Math.min(Hh - 1, Math.max(0, Math.floor((Z - Z0) / sz * Hh))) * W + Math.min(W - 1, Math.max(0, Math.floor((X - X0) / sx * W)))) * 4; return [l(D[o]), l(D[o + 1]), l(D[o + 2])]; }; }

  // ---------- tablice z numerem agrafki ----------
  const ile = dr.agrafki.filter(a => a < dr.meta).length;
  if (j.mury) tablice(T, scena);
  else dr.agrafki.forEach(a => { // polskie tablice prowadzące: białe strzałki na czerwonym
    if (a > dr.meta) return; const w = Math.sign(dr.wez(a, {}).k), c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#c4161c'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#f6f3ea'; x.beginPath(); for (const [u, v] of [[24, 10], [62, 10], [108, 64], [62, 118], [24, 118], [70, 64]]) x.lineTo(w > 0 ? u : 128 - u, v); x.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const th = dr.wez(a - 15, {}).th, ml = [0, 0, 0, 0, 1, 0].map(f => new THREE.MeshStandardMaterial(f ? { map: t, roughness: .5 } : { color: 0x9a9a96 })), sm = new THREE.MeshStandardMaterial({ color: 0x9a9f9f, metalness: .6, roughness: .5 }); for (const s of [a - 9, a - 3, a + 3]) { const q = dr.punkt(s, -w * (dr.wez(s, {}).hw + 1.7), {}), g = new THREE.Group(), tb = new THREE.Mesh(new THREE.BoxGeometry(.85, .85, .04), ml), sl = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, 2, 8), sm); tb.position.y = 1.25; sl.position.set(0, .5, -.05); g.add(tb, sl); g.position.set(q.px, q.py - .1, q.pz); g.rotation.y = -th - Math.PI / 2; g.traverse(o => { o.castShadow = true; }); scena.add(g); } });
  swiat.ileAgrafek = ile;

  // ---------- niebo, słońce ----------
  const nieboM = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false, uniforms: { t: { value: tex.niebo }, obr: { value: opcje.obrot }, jas: { value: opcje.post ? 1.75 : 1 } }, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); }', fragmentShader: `varying vec3 d; uniform sampler2D t; uniform float obr, jas; void main(){ vec3 n = normalize(d); float u = atan(n.z,n.x)/6.2831853+.5+obr; float v = acos(clamp(n.y,-1.,1.))/3.14159265*2048./1100.; vec2 q = vec2(u, 1.-min(v,.995)); vec3 c = texture2D(t, q).rgb; gl_FragColor = vec4(c*jas,1.);
#include <colorspace_fragment>
  }` });
  const kopula = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 32), nieboM); kopula.frustumCulled = false; kopula.renderOrder = -1; scena.add(kopula);
  scena.fog = new THREE.FogExp2(0xa9c2de, tr.las ? 1 / 9000 : 1 / 17000);
  const sun = new THREE.DirectionalLight(j.plac ? 0xfff0d8 : 0xfff1dc, j.plac ? 4.3 : 3.5); sun.castShadow = true; sun.shadow.mapSize.set(opcje.cien, opcje.cien); const sc = sun.shadow.camera; sc.left = sc.bottom = -38; sc.right = sc.top = 38; sc.near = 1; sc.far = 220; sun.shadow.bias = -.0006; sun.shadow.normalBias = .05; scena.add(sun, sun.target, j.plac ? new THREE.HemisphereLight(0xb9d2ff, 0xa39c78, 1.35) : new THREE.HemisphereLight(0xc4d8f4, 0xb3a58e, 1.25)); swiat.sun = sun;
  let recznie = null; const smig = j.plac ? new Smiglowiec(T, scena) : null; swiat.smiglowiec = smig;
  // cel: gdzie jest wyścig (rower gracza); kam.userData.cel, jeśli realizator go ustawi: punkt, na który patrzy. Gdy żadnego nie ma w kadrze, szukam ziemi na osi obiektywu.
  const oko = new THREE.Vector3(), do_ = new THREE.Vector3(), naZiemi = (kam, c) => { const p = kam.position; let d = 6; for (; d < 1400; d *= 1.06) if (T.wys(p.x + oko.x * d, p.z + oko.z * d) > p.y + oko.y * d - 1) break; c.copy(p).addScaledVector(oko, d); return d; };
  const wKadrze = (kam, q) => { if (!q) return 0; const d = do_.set(q.x, q.y, q.z).sub(kam.position).length(); return d > 1 && do_.dot(oko) / d > Math.cos(kam.fov * Math.max(1, kam.aspect) * Math.PI / 360) ? d : 0; };
  let pr = 38; const polCienia = r => { if (r === pr) return; pr = r; sc.left = sc.bottom = -r; sc.right = sc.top = r; sc.updateProjectionMatrix(); };
  swiat.klatka = (kam, przod, t, cel) => {
    zegar.value = t; const gdzie = cel || kam.position; if (j.plac) { obraz.tv = +(recznie ?? kam.fov < (kam.aspect < 1 ? 78 : 61)); /* siodło nigdy nie schodzi poniżej 63 (w pionie 82), transmisja prawie zawsze */ uLu.value = 1 / obiektyw(kam); chmury.klatka(gdzie, t); } lod?.(kam); const c = sun.target.position;
    if (obraz.tv) { // cień tam, gdzie patrzy obiektyw, i tak szeroko, jak widzi
      kam.getWorldDirection(oko); let d = 0; for (const q of [kam.userData.cel, cel]) if (!d && (d = wKadrze(kam, q))) c.set(q.x, q.y, q.z); if (!d) d = naZiemi(kam, c); obraz.ostrosc = d;
      const w = d * Math.tan(kam.fov * Math.PI / 360) * Math.max(1, kam.aspect) * 1.25 + 4; polCienia([12, 18, 27, 38, 56, 84].find(r => r > w) || 110);
    } else { polCienia(38); c.copy(kam.position).addScaledVector(przod, 22); }
    smig?.klatka(t, cel || (obraz.tv ? c : kam.position), przod, kam);
    c.x = Math.round(c.x * 4) / 4; c.y = Math.round(c.y * 4) / 4; c.z = Math.round(c.z * 4) / 4; sun.position.copy(c).addScaledVector(T.sun, 110); };
  swiat.tv = on => { recznie = on; }; swiat.obraz = obraz; // true albo false wymusza, null: według obiektywu
  swiat.zegar = zegar; return swiat;
}

export async function wczytajTekstury(renderer, postep, telefon, tr) {
  const L = new THREE.TextureLoader(), an = Math.min(telefon ? 4 : 8, renderer.capabilities.getMaxAnisotropy()), o = {};
  const lista = { trawa: 'aerial_grass_rock_Diffuse', trawaN: 'aerial_grass_rock_nor_gl', skala: 'rock_face_03_Diffuse', skalaN: 'rock_face_03_nor_gl', piarg: 'rocky_trail_Diffuse', piargN: 'rocky_trail_nor_gl', asfalt: 'asphalt_01_Diffuse', asfaltN: 'asphalt_01_nor_gl', niebo: 'niebo', ...(tr.murki ? { mur: 'mur_stelvio_Diffuse', murN: 'mur_stelvio_nor_gl' } : {}), ...(tr.las ? { lisc: 'brown_mud_leaves_01_Diffuse', liscN: 'brown_mud_leaves_01_nor_gl', koraS: 'pine_bark_Diffuse', koraB: 'bark_brown_02_Diffuse' } : {}) };
  (tr.ort || []).forEach((f, i) => { lista['ort' + i] = f; });
  await Promise.all(Object.entries(lista).map(async ([k, f]) => { const t = await L.loadAsync(`t/${f}.webp`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = an; if (!k.endsWith('N')) t.colorSpace = THREE.SRGBColorSpace; if (k.startsWith('ort')) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; if (k === 'niebo') { t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; } o[k] = t; postep(); }));
  const h = await new HDRLoader().loadAsync('t/niebo_1k.hdr'); h.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer); o.env = pm.fromEquirectangular(h).texture; h.dispose(); pm.dispose(); postep(); return o;
}
