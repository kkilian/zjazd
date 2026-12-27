// Rozmycie od prędkości: smugi rozchodzą się z punktu, w który jedziesz. Środek, dłonie i licznik zostają ostre.
import * as THREE from 'three';
export class Post {
  constructor() {
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); this.k = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new THREE.Scene(); this.v = new THREE.Vector3(); this.sila = 0;
    this.m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: this.rt.texture }, c: { value: new THREE.Vector2(.5, .5) }, s: { value: 0 }, asp: { value: 1.6 }, rol: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy,0.,1.); }', fragmentShader: `varying vec2 u; uniform sampler2D t; uniform vec2 c; uniform float s, asp, rol;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec2 d = u-c; float r = length(d*vec2(asp,1.)); vec2 q = (u-vec2(.5,-.05))*vec2(asp*.95,1.05); float reka = smoothstep(.30,.52,length(q)); float w = smoothstep(.16,.95,r)*s*reka;
  vec3 k = vec3(0.); if (w < .002) k = texture2D(t,u).rgb; else { float j = h(gl_FragCoord.xy)-.5; for (int i=0;i<10;i++) { float a = (float(i)+j)/9.-.5; k += min(texture2D(t, u - d*w*a).rgb, vec3(6.)); } k /= 10.; }
  vec2 e = u-.5; k *= 1.-dot(e,e)*(.30+.5*s); float g = dot(k,vec3(.2126,.7152,.0722)); k = mix(vec3(g), k, 1.10); gl_FragColor = vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }); this.sc.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m));
  }
  rozmiar(R) { const w = R.domElement.width, h = R.domElement.height; this.rt.setSize(w, h); this.m.uniforms.asp.value = w / h; }
  rysuj(R, sc, kam, b, jedzie, zTylu = 0) {
    const cel = jedzie && !b.upadek ? Math.min(.30, Math.max(0, (b.v - 7) / 16) * .26) * (1 - .45 * zTylu) : 0; this.sila += (cel - this.sila) * .08; const v = this.v.set(Math.cos(b.th), b.spadek * .8, Math.sin(b.th)).multiplyScalar(60).add(kam.position).project(kam); const u = this.m.uniforms; if (v.z < 1) u.c.value.set(Math.min(1.1, Math.max(-.1, v.x * .5 + .5)), Math.min(.9, Math.max(.2, v.y * .5 + .5))); u.s.value = this.sila;
    R.setRenderTarget(this.rt); R.render(sc, kam); R.setRenderTarget(null); R.render(this.sc, this.k);
  }
}
