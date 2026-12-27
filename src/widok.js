// Kierownica, klamki, licznik i przednie koło widziane oczami kolarza.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
import { clone as SkeletonUtilsClone } from 'three/addons/utils/SkeletonUtils.js';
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
  // dłonie: jeden otwarty model lewej dłoni (WebXR generic-hand), zgięty na klamce; prawa to odbicie
  const rece = [], dlonie = { zegnij() {} };
  new GLTFLoader().loadAsync('m/dlon.glb').then(gl => {
    const zrob = s => {
      const kor = new THREE.Group(), arm = s < 0 ? gl.scene : SkeletonUtilsClone(gl.scene), ko = {}; arm.updateMatrixWorld(true); arm.traverse(o => { if (o.isBone || o.name.includes('finger') || o.name.includes('thumb') || o.name === 'wrist') ko[o.name] = o; });
      arm.traverse(o => { if (!o.isMesh) return; o.frustumCulled = false; o.castShadow = true; const p = o.geometry.attributes.position; if (!o.geometry.attributes.color) { const c = new Float32Array(p.count * 3), sk = new THREE.Color(0xd9a07e), re = new THREE.Color(0x17181d), pa = new THREE.Color(0xf08fb2); const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { o.getVertexPosition ? o.getVertexPosition(i, v) : v.fromBufferAttribute(p, i); const k = v.y < -.062 || v.z < -.047 ? sk : v.y > .040 && v.y < .049 ? pa : re; c.set([k.r, k.g, k.b], i * 3); } o.geometry.setAttribute('color', new THREE.BufferAttribute(c, 3)); } o.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .72 }); });
      const Z = new THREE.Vector3(0, 0, 1), PAL = {}; for (const [n, kc] of [['index-finger', [.62, .85, .5]], ['middle-finger', [1.05, 1.25, .7]], ['ring-finger', [1.15, 1.35, .8]], ['pinky-finger', [1.15, 1.35, .8]]]) { const ch = ['phalanx-proximal', 'phalanx-intermediate', 'phalanx-distal', 'tip'].map(k => ko[n + '-' + k]); PAL[n] = { ch, p: ch.map(b => b.position.clone()), q: ch.map(b => b.quaternion.clone()), kc }; }
      const Qa = new THREE.Quaternion(), Qs = new THREE.Quaternion(), d = new THREE.Vector3(); const zeg = (n, dod) => { const P = PAL[n]; Qs.identity(); for (let i = 0; i < 4; i++) { if (i) { d.copy(P.p[i]).sub(P.p[i - 1]).applyQuaternion(Qs); P.ch[i].position.copy(P.ch[i - 1].position).add(d); } if (i < 3) Qs.multiply(Qa.setFromAxisAngle(Z, P.kc[i] + dod * (i === 0 ? .18 : .28))); P.ch[i].quaternion.copy(Qs).multiply(P.q[i]); } };
      for (const n in PAL) zeg(n, 0);
      { const ch = ['metacarpal', 'phalanx-proximal', 'phalanx-distal', 'tip'].map(k => ko['thumb-' + k] || ko['thumb-phalanx-' + k]), p0 = ch.map(b => b.position.clone()), q0 = ch.map(b => b.quaternion.clone()), os = new THREE.Vector3(-.12, 1, .18).normalize(); Qs.identity(); for (let i = 0; i < 4; i++) { if (i) { d.copy(p0[i]).sub(p0[i - 1]).applyQuaternion(Qs); ch[i].position.copy(ch[i - 1].position).add(d); } Qs.multiply(Qa.setFromAxisAngle(os, [-.35, -.55, -.45, 0][i])); ch[i].quaternion.copy(Qs).multiply(q0[i]); } }
      const M = new THREE.Matrix4().makeBasis(V(0, -1, 0), V(0, 0, 1), V(-1, 0, 0)); arm.position.set(0, 0, 0); const wew = new THREE.Group(); wew.applyMatrix4(M); arm.position.set(.034, -.012, -.012); wew.add(arm); kor.add(wew); kor.rotation.set(.30, -.10, .26); kor.position.set(-.205, .066, -.083); const od = new THREE.Group(); od.scale.x = s < 0 ? 1 : -1; od.add(kor);
      // przedramię i rękaw
      const skora = new THREE.MeshStandardMaterial({ color: 0xd3997a, roughness: .7 }), rek = new THREE.MeshStandardMaterial({ color: 0xc8324e, roughness: .85 }); const seg = (a, b, r1, r2, m) => { const l = a.distanceTo(b), o = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, l, 18, 1), m); o.position.copy(a).lerp(b, .5); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); o.scale.z = .86; o.castShadow = true; return o; };
      const n1 = V(-.214, .058, -.034), n2 = V(-.245, .020, .12), n3 = V(-.285, -.02, .30); rece.push(od); od.add(seg(n1, n2, .0265, .036, skora), seg(n2, n3, .036, .045, skora), seg(V(-.262, .003, .20), V(-.33, -.03, .5), .046, .058, rek)); st.add(od); return zeg;
    };
    const lewa = zrob(-1), prawa = zrob(1); dlonie.zegnij = (p, t) => { lewa('index-finger', p); prawa('index-finger', t); };
  }).catch(e => console.warn('dłonie', e));
  let ost = 0;
  return { g, st, klamki, kolo, dlonie, zOczu(t) { for (const r of rece) r.visible = t; }, lic: { rysuj(t, r, S) { if (t - ost < .2) return; ost = t; x.fillStyle = '#dfe5dc'; x.fillRect(0, 0, 200, 280); x.fillStyle = '#10140f'; x.textAlign = 'center'; x.font = '700 128px "Barlow Condensed", sans-serif'; x.fillText(Math.round(r.v * 3.6), 100, 118); x.font = '600 26px "Barlow Condensed", sans-serif'; x.fillText('km/h', 100, 146); x.fillRect(14, 160, 172, 2); x.font = '700 54px "Barlow Condensed", sans-serif'; x.fillText((r.spadek * 100).toFixed(0) + '%', 52, 216); x.fillText(Math.round(r.y / S), 142, 216); x.font = '600 22px "Barlow Condensed", sans-serif'; x.fillText('spadek', 52, 244); x.fillText('m n.p.m.', 142, 244); tx.needsUpdate = true; } } };
}
