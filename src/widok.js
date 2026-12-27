// Kierownica, klamki, licznik i przednie koło widziane oczami kolarza.
import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export function budujRower(scena) {
  const g = new THREE.Group(), st = new THREE.Group(); g.rotation.order = 'YXZ'; scena.add(g); g.add(st);
  const owijka = new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: .82 }), guma = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: .7 }), karbon = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: .32, metalness: .35 }), metal = new THREE.MeshStandardMaterial({ color: 0x8f959b, roughness: .28, metalness: .9 }), lakier = new THREE.MeshStandardMaterial({ color: 0xc8324e, roughness: .28, metalness: .15 });
  const osY = .97, osZ = -.50; st.position.set(0, osY, osZ);
  const rura = (pts, r, m, n = 24) => { const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, r, 10), m); o.castShadow = true; return o; };
  const klamki = [];
  st.add(rura([V(-.09, 0, 0), V(.09, 0, 0)], .0158, karbon, 4));
  for (const s of [-1, 1]) {
    st.add(rura([V(s * .08, 0, 0), V(s * .15, 0, -.002), V(s * .195, -.002, -.02), V(s * .207, -.008, -.065), V(s * .212, -.035, -.098), V(s * .216, -.08, -.098), V(s * .22, -.118, -.06), V(s * .222, -.13, -.01), V(s * .224, -.13, .05)], .0162, owijka, 40));
    const h = rura([V(s * .199, -.010, -.028), V(s * .2085, .012, -.095), V(s * .211, .03, -.135), V(s * .211, .052, -.152)], .0195, guma, 16); h.scale.set(1, 1, 1); st.add(h); const gl = new THREE.Mesh(new THREE.SphereGeometry(.0205, 14, 10), guma); gl.position.set(s * .211, .054, -.153); st.add(gl);
    const pv = new THREE.Group(); pv.position.set(s * .212, .022, -.15); pv.add(rura([V(0, 0, 0), V(s * .003, -.03, -.018), V(s * .007, -.075, -.012), V(s * .013, -.115, .008)], .0065, metal, 14)); st.add(pv); klamki.push(pv);
    st.add(rura([V(s * .195, -.006, -.05), V(s * .12, -.045, -.10), V(s * .04, -.06, -.07), V(0, -.16, -.03)], .0024, guma, 20));
  }
  const mostek = rura([V(0, 0, 0), V(0, -.004, .06), V(0, -.012, .115)], .0175, karbon, 8); st.add(mostek); const kap = new THREE.Mesh(new THREE.CylinderGeometry(.019, .021, .05, 18), karbon); kap.position.set(0, -.02, .118); st.add(kap);
  // licznik
  const c = document.createElement('canvas'); c.width = 200; c.height = 280; const x = c.getContext('2d'), tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const lic = new THREE.Group(); lic.position.set(0, .026, -.055); lic.rotation.x = .42; lic.add(new THREE.Mesh(new THREE.BoxGeometry(.056, .012, .086), guma)); const ek = new THREE.Mesh(new THREE.PlaneGeometry(.047, .066), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); ek.rotation.x = -Math.PI / 2; ek.position.y = .0065; lic.add(ek); st.add(lic);
  // koło i widelec
  const kolo = new THREE.Group(); kolo.position.set(0, .34 - osY, -.13); const op = new THREE.Mesh(new THREE.TorusGeometry(.327, .0135, 10, 64), guma), ob = new THREE.Mesh(new THREE.TorusGeometry(.298, .013, 8, 64), karbon); ob.scale.z = .9; op.rotation.y = ob.rotation.y = Math.PI / 2; kolo.add(op, ob); const sz = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; sz.push(V(0, 0, 0), V(0, Math.sin(a) * .29, Math.cos(a) * .29)); } kolo.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(sz), new THREE.LineBasicMaterial({ color: 0x9aa0a5, transparent: true, opacity: .5 }))); op.castShadow = true; st.add(kolo);
  for (const s of [-1, 1]) st.add(rura([V(s * .032, -.24, -.015), V(s * .046, -.42, -.05), V(s * .05, -.63, -.13)], .011, lakier, 10)); st.add(rura([V(0, -.04, .11), V(0, -.24, .0)], .021, lakier, 6)); const ko = new THREE.Mesh(new THREE.BoxGeometry(.085, .04, .035), lakier); ko.position.set(0, -.245, -.015); st.add(ko);
  g.add(rura([V(0, .86, -.38), V(0, .80, .1), V(0, .79, .35)], .018, lakier, 6));
  let ost = 0;
  return { g, st, klamki, kolo, lic: { rysuj(t, r, S) { if (t - ost < .2) return; ost = t; x.fillStyle = '#dfe5dc'; x.fillRect(0, 0, 200, 280); x.fillStyle = '#10140f'; x.textAlign = 'center'; x.font = '700 128px "Barlow Condensed", sans-serif'; x.fillText(Math.round(r.v * 3.6), 100, 118); x.font = '600 26px "Barlow Condensed", sans-serif'; x.fillText('km/h', 100, 146); x.fillRect(14, 160, 172, 2); x.font = '700 54px "Barlow Condensed", sans-serif'; x.fillText((r.spadek * 100).toFixed(0) + '%', 52, 216); x.fillText(Math.round(r.y / S), 142, 216); x.font = '600 22px "Barlow Condensed", sans-serif'; x.fillText('spadek', 52, 244); x.fillText('m n.p.m.', 142, 244); tx.needsUpdate = true; } } };
}
