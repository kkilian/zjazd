// Rozmycie od prędkości: smugi rozchodzą się z punktu, w który jedziesz. Środek, dłonie i licznik zostają ostre.
// W ujęciach telewizyjnych tego nie ma; zamiast tego obraz kamery: tło za kolarzem mięknie na długim obiektywie, kontury są lekko wyostrzone, w cieniach odrobina ziarna.
import * as THREE from 'three';
import { obraz } from './obraz.js';
export class Post {
  constructor() {
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, resolveDepthBuffer: false }); this.k = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new THREE.Scene(); this.v = new THREE.Vector3(); this.sila = 0; obraz.post = this;
    this.m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: this.rt.texture }, c: { value: new THREE.Vector2(.5, .5) }, s: { value: 0 }, asp: { value: 1.6 }, rol: { value: 0 }, tv: { value: 0 }, px: { value: new THREE.Vector2() }, ogn: { value: new THREE.Vector2(1, 0) }, z: { value: 0 }, nas: { value: 1.10 }, jas: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy,0.,1.); }', fragmentShader: `varying vec2 u; uniform sampler2D t; uniform vec2 c; uniform float s, asp, rol, tv, z, nas, jas; uniform vec2 px, ogn;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec2 d = u-c; float r = length(d*vec2(asp,1.)); vec2 q = (u-vec2(.5,-.05))*vec2(asp*.95,1.05); float reka = smoothstep(.30,.52,length(q)); float w = smoothstep(.16,.95,r)*s*reka;
  vec3 k = vec3(0.); if (w < .002) k = texture2D(t,u).rgb; else { float j = h(gl_FragCoord.xy)-.5; for (int i=0;i<10;i++) { float a = (float(i)+j)/9.-.5; k += min(texture2D(t, u - d*w*a).rgb, vec3(6.)); } k /= 10.; }
  if (tv > .5) { float a = texture2D(t,u).a, m = clamp((ogn.x-a*1.02)*ogn.y,0.,7.); // przezroczystość niesie odległość: 1 przy obiektywie, 0 na horyzoncie
    if (m > .6) { vec4 q = vec4(k,1.)*.6; float j = h(gl_FragCoord.xy)*6.28; for (int i=1;i<=14;i++) { float f = float(i)*2.39996+j; vec4 e = texture2D(t, u+vec2(cos(f),sin(f))*sqrt(float(i)/14.)*m*px); q += vec4(min(e.rgb,vec3(5.)),1.)*smoothstep(.0,.7,(ogn.x-e.a*1.02)*ogn.y); } k = q.rgb/q.a; }
    else { vec3 e = texture2D(t,u+vec2(px.x,0.)).rgb+texture2D(t,u-vec2(px.x,0.)).rgb+texture2D(t,u+vec2(0.,px.y)).rgb+texture2D(t,u-vec2(0.,px.y)).rgb; k = max(k+(min(k,vec3(2.))-min(e*.25,vec3(2.)))*.32, vec3(0.)); }
    k = k*.985+vec3(.0045,.0055,.0075); }
  vec2 e = u-.5; k *= 1.-dot(e,e)*(tv > .5 ? .10 : .30+.5*s); float g = dot(k,vec3(.2126,.7152,.0722)); k = mix(vec3(g), k, nas); gl_FragColor = vec4(k*jas,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
  if (tv > .5) gl_FragColor.rgb += (h(gl_FragCoord.xy+z)-.5)*.026*(1.-.6*gl_FragColor.g);
}` }); this.sc.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m));
  }
  rozmiar(R) { const w = R.domElement.width, h = R.domElement.height; this.rt.setSize(w, h); this.wys = h; this.m.uniforms.px.value.set(1 / w, 1 / h); this.m.uniforms.asp.value = w / h; }
  rysuj(R, sc, kam, b, jedzie, zTylu = 0) {
    const cel = jedzie && !b.upadek ? Math.min(.30, Math.max(0, (b.v - 7) / 16) * .26) * (1 - .45 * zTylu) : 0; this.sila = obraz.tv ? 0 : this.sila + (cel - this.sila) * .08; const v = this.v.set(Math.cos(b.th), b.spadek * .8, Math.sin(b.th)).multiplyScalar(60).add(kam.position).project(kam); const u = this.m.uniforms; if (v.z < 1) u.c.value.set(Math.min(1.1, Math.max(-.1, v.x * .5 + .5)), Math.min(.9, Math.max(.2, v.y * .5 + .5))); u.s.value = this.sila; u.tv.value = obraz.tv; u.nas.value = obraz.nasycenie; u.jas.value = obraz.jasnosc; if (obraz.tv) { const o = obraz.ostrosc || 60; u.z.value = (u.z.value + 7.31) % 97; u.ogn.value.set(1 / (1 + o / 50), .45 * obraz.lupa ** 2 * (this.wys / 810)); }
    R.setRenderTarget(this.rt); R.render(sc, kam); R.setRenderTarget(null); R.render(this.sc, this.k);
  }
}
