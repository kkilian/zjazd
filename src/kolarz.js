// Kolarz i rower Traguardo. Z siodła widać sam rower, z tyłu (agrafki, upadki) całość z logo na plecach, kasku i kole.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
let wzor = null; const V0 = new THREE.Color();
const obraz = async n => { const i = new Image(); i.src = `t/${n}.webp`; await i.decode(); return i; };
function znak(i, kolor) { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); if (kolor) { x.globalCompositeOperation = 'source-in'; x.fillStyle = kolor; x.fillRect(0, 0, c.width, c.height); } const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export async function wczytajKolarza() { const [gl, kask, rower, plecy] = await Promise.all([new GLTFLoader().loadAsync('m/kolarz.glb'), obraz('znak-kask'), obraz('znak-rower'), obraz('znak-plecy')]); wzor = { gl: gl.scene, kask, rower, plecy }; return wzor; }
// stroj: kolor koszulki i skarpet; bez niego zostaje biały z konfiguratora
export function zrobKolarza(rodzic, stroj = null) {
  const g = new THREE.Group(), r = new THREE.Group(), czl = new THREE.Group(), kolo = new THREE.Group(), kask = znak(wzor.kask), tex = { znak_l: kask, znak_p: kask, znak_rower: znak(wzor.rower), znak_plecy: znak(wzor.plecy, stroj ? '#f6f3ea' : null) }; g.add(r, czl); rodzic.add(g); kolo.position.set(0, .34, -.629); r.add(kolo);
  for (const o0 of wzor.gl.children) { const o = o0.clone(); o.traverse(m => { if (!m.isMesh) return; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; if (tex[o.name]) { m.material = new THREE.MeshStandardMaterial({ map: tex[o.name], transparent: true, depthWrite: false, roughness: .55, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }); m.castShadow = false; return; } m.material = m.material.clone(); m.material.vertexColors = true;
      if (stroj && o.name === 'kolarz_mat') { const G = m.geometry = m.geometry.clone(), c = G.attributes.color, p = G.attributes.position, n = new Float32Array(c.count * 3), S = new THREE.Color(stroj); for (let i = 0; i < c.count; i++) { V0.setRGB(c.getX(i), c.getY(i), c.getZ(i)); const mx = Math.max(V0.r, V0.g, V0.b), mn = Math.min(V0.r, V0.g, V0.b); if (mx > .12 && (mx - mn) / mx < .16) V0.multiply(S); n.set([V0.r, V0.g, V0.b], i * 3); } G.setAttribute('color', new THREE.BufferAttribute(n, 3)); } });
    if (o.name.startsWith('kolo')) { o.position.sub(kolo.position); kolo.add(o); } else (o.name.startsWith('rower') || o.name === 'znak_rower' ? r : czl).add(o); }
  let zg = 0; return { g, rower: r, czlowiek: czl, zMna(t) { czl.visible = t; }, klatka(dt, b) { kolo.rotation.x -= b.v / .34 * dt; zg += (THREE.MathUtils.clamp(b.fi * 2.2, -1, 1) - zg) * Math.min(1, dt * 6); czl.position.x = zg * .018; czl.rotation.z = -zg * .045; } };
}
