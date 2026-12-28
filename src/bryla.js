// Proste modele z brył: kolor w wierzchołkach, wszystko scalone w jedną siatkę.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export { mergeGeometries };
export const kolor = (g, f) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const P = g.attributes.position, C = new Float32Array(P.count * 3), s = [0, 0, 0]; for (let i = 0; i < P.count; i += 3) { for (let k = 0; k < 3; k++) s[k] = (P.getComponent(i, k) + P.getComponent(i + 1, k) + P.getComponent(i + 2, k)) / 3; const c = typeof f === 'function' ? f(...s) : f; for (let k = 0; k < 3; k++) C.set(c, (i + k) * 3); } g.setAttribute('color', new THREE.BufferAttribute(C, 3)); return g; };
export const pret = (a, b, r, r1 = r, n = 7) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), l = A.distanceTo(B), g = new THREE.CylinderGeometry(r1, r, l, n, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())); return g.translate(...A.add(B).multiplyScalar(.5).toArray()); };
export const pudlo = (w, h, d, x, y, z, c) => kolor(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c);
// profil boczny (x do przodu, y w górę) wyciągnięty na szerokość, z zaokrąglonymi krawędziami
export const profil = (P, sz, c, r = .05) => { const s = new THREE.Shape(P.map(p => new THREE.Vector2(...p))); return kolor(new THREE.ExtrudeGeometry(s, { depth: sz - 2 * r, bevelEnabled: r > 0, bevelThickness: r, bevelSize: r, bevelOffset: -r, bevelSegments: 2, curveSegments: 4 }).translate(0, 0, -(sz - 2 * r) / 2), c); };
export const kolo = (r, sz, x, y, z) => [kolor(new THREE.CylinderGeometry(r, r, sz, 18).rotateX(Math.PI / 2).translate(x, y, z), [.018, .018, .02]), kolor(new THREE.CylinderGeometry(r * .62, r * .62, sz + .02, 12).rotateX(Math.PI / 2).translate(x, y, z), [.34, .35, .37])];
