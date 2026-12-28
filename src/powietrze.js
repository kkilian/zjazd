// Powietrze: niebieskawa mgiełka gęstniejąca w dolinie i cienie obłoków płynące po zboczach. Liczby przełęczy (słońce, wysokość) idą przez wspólne zmienne,
// a nie przez tekst cieniowania, bo gracz i jego rower przechodzą z przełęczy na przełęcz razem z gotowymi programami.
import * as THREE from 'three';
const C = THREE.ShaderChunk, f = v => v.toFixed(5), wek = a => `vec3(${a.map(f)})`;
// jedna wartość dla wszystkich materiałów: tablice i obiekty, których three nie powiela, więc zmiana w jednym miejscu zmienia je wszędzie
export const wspolny = (n, v) => { for (const l of Object.values(THREE.ShaderLib)) if (l.uniforms?.fogColor) l.uniforms[n] = { value: v }; return v; };
const uCh = wspolny('uCh', new Float32Array(4)), uPow = wspolny('uPow', new Float32Array([1 / 19000, 2700, 1 / 1300, 0])), uSl = wspolny('uSl', new Float32Array([0, 1, 0]));
// nad samym wyścigiem zawsze świeci słońce: cienie chmur zaczynają się dopiero kawałek dalej
export const chmury = { klatka: (o, t) => { uCh[0] = o.x; uCh[1] = o.z; uCh[2] = t; } };
let gotowe = false;
export function powietrze(T, liniowo) {
  const s = T.sun.clone().normalize(); uSl.set([s.x, s.y, s.z]); uPow[1] = Math.min(2700, T.droga.wez(T.j.start || 0, {}).y / T.S + 700); if (gotowe) return; gotowe = true;
  const ekr = a => liniowo ? a : a.map(v => 1.055 * Math.min(1, v * .92) ** (1 / 2.4) - .055); // bez obróbki obrazu mgła dochodzi już po zamianie na barwy ekranu
  // cień chmury liczony w wierzchołkach (wypiecz w swiat.js): obłok ma setki metrów, a w pikselach kosztował kilka milisekund
  C.fog_pars_vertex = `#ifdef USE_FOG
 varying float vFogDepth; varying vec3 vFogR; uniform vec4 uCh;
 float chH(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
 float chS(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(chH(i),chH(i+vec2(1,0)),f.x),mix(chH(i+vec2(0,1)),chH(i+vec2(1,1)),f.x),f.y); }
 float chmura(vec2 p){ vec2 q=p*.00135+uCh.z*vec2(.0065,.0028)+3.7; float n=chS(q)*.60+chS(q*2.3+5.)*.26+chS(q*5.3+9.)*.14; return 1.-.74*smoothstep(.50,.63,n)*smoothstep(170.,480.,distance(p,uCh.xy)); }
#endif`;
  C.fog_vertex = '#ifdef USE_FOG\n vFogDepth = -mvPosition.z; vFogR = mvPosition.xyz*mat3(viewMatrix);\n#endif';
  C.fog_pars_fragment = `#ifdef USE_FOG
 varying float vFogDepth; varying vec3 vFogR; uniform vec3 fogColor, uSl; uniform vec4 uPow;
#endif`;
  C.fog_fragment = `#ifdef USE_FOG
 { float D=length(vFogR), h=vFogR.y*uPow.z, e=abs(h)<.001 ? 1. : (1.-exp(-h))/h, ta=D*uPow.x*exp(-(cameraPosition.y-uPow.y)*uPow.z)*e; vec3 pr=exp(-ta*vec3(.70,1.,1.45));
   float m=max(0.,dot(vFogR/max(D,.01),uSl)); gl_FragColor.rgb=gl_FragColor.rgb*pr+mix(${wek(ekr([.30, .47, .74]))},${wek(ekr([.62, .70, .80]))},m*m*.8)*(1.-pr);${liniowo ? '\n#ifdef OPAQUE\n gl_FragColor.a=1./(1.+D*.02);\n#endif\n' : ''} }
#endif`;
}
