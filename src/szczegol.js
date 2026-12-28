// Ostrość ziemi w Ucieczce: jasność szczegółu ze zdjęć lotniczych nakładana na zwykłą teksturę. Wzdłuż drogi kafle co 0,3 m, na zboczach dookoła co 2 m.
// Dociąga się po starcie, po kawałku, i wyłania się powoli; dopóki jej nie ma, mnoży przez jeden.
import * as THREE from 'three';
export function szczegol(T, telefon) {
  const J = T.j.szczegol, D = T.j.dal; if (!J || !D) return null; const { n, brzeg, ile } = J, warstwy = telefon ? 1 : ile, bok = telefon ? 1 : n;
  const zero = new THREE.DataTexture(new Uint8Array([128]), 1, 1, THREE.RedFormat); zero.needsUpdate = true;
  const A = new THREE.DataArrayTexture(new Uint8Array(bok * bok * warstwy).fill(128), bok, bok, warstwy); A.format = THREE.RedFormat; A.minFilter = THREE.LinearMipmapLinearFilter; A.magFilter = THREE.LinearFilter; A.generateMipmaps = true; A.anisotropy = 4; A.unpackAlignment = 1; A.needsUpdate = true;
  const sila = new THREE.Vector2(0, 0), uni = { tSz: { value: A }, tDal: { value: zero }, uSz: { value: new THREE.Vector3(J.x, J.z, 1 / J.bok) }, uDal: { value: new THREE.Vector4(D[0], D[1], 1 / D[2], 1 / D[3]) }, uSzI: { value: J.spis }, uSzS: { value: sila } }, k = 1 - 2 * brzeg / n;
  const glsl = `uniform mediump sampler2DArray tSz; uniform sampler2D tDal; uniform vec3 uSz; uniform vec4 uDal; uniform vec2 uSzS; uniform float uSzI[${J.nx * J.nz}];
float szczegol(vec2 p){ vec2 a=(p-uO0.xy)*uO0.zw, e=min(a,1.-a), b=(p-uDal.xy)*uDal.zw, f=min(b,1.-b); float nw=smoothstep(0.,.02,min(e.x,e.y)), d=1.; vec2 bx=dFdx(b)*vec2(1.,-1.), by=dFdy(b)*vec2(1.,-1.); if (nw < 1.) { d=textureGrad(tDal,vec2(b.x,1.-b.y),bx,by).r*1.9922; d=mix(1.,d*d,(1.-nw)*smoothstep(0.,.02,min(f.x,f.y))*uSzS.y); }
 vec2 q=(p-uSz.xy)*uSz.z, w=floor(q), gx=dFdx(q)*${k.toFixed(6)}, gy=dFdy(q)*${k.toFixed(6)}; if (nw > 0. && w.x >= 0. && w.y >= 0. && w.x < ${J.nx}. && w.y < ${J.nz}.) { float i=uSzI[int(w.y)*${J.nx}+int(w.x)]; if (i > -.5) { float s=textureGrad(tSz,vec3((q-w)*${k.toFixed(6)}+${(brzeg / n).toFixed(6)},i),gx,gy).r*1.9922; d*=mix(1.,s*s,nw*uSzS.x); } } return clamp(d,.22,2.6); }`;
  let koniec = false; const czekaj = ms => new Promise((o, n) => setTimeout(() => koniec ? n(null) : o(), ms)), obraz = async f => { const r = await fetch('t/' + f); if (!r.ok) throw new Error(f + ' ' + r.status); return createImageBitmap(await r.blob()); };
  (async () => { // po jednym arkuszu, z oddechem, żeby jazda nie szarpnęła
    await czekaj(900); { const b = await obraz('dal.webp'), t = new THREE.Texture(b); t.format = THREE.RedFormat; t.flipY = false; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = telefon ? 2 : 4; t.needsUpdate = true; uni.tDal.value = t; for (let i = 1; i <= 20; i++) { sila.y = i / 20; await czekaj(30); } }
    if (telefon) return; const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true });
    for (let a = 0; a < ile; a += 8) { const b = await obraz(`szczegol-${a / 8}.webp`); for (let i = a; i < Math.min(ile, a + 8); i++) { x.drawImage(b, -(i % 4) * n, -((i % 8) >> 2) * n); const P = x.getImageData(0, 0, n, n).data, o = i * n * n, W = A.image.data; for (let u = 0; u < n * n; u++) W[o + u] = P[u * 4]; A.addLayerUpdate(i); await czekaj(16); } b.close(); }
    A.needsUpdate = true; for (let i = 1; i <= 30; i++) { sila.x = i / 30; await czekaj(30); }
  })().catch(e => e && console.warn('szczegół terenu', e.message));
  return { uni, glsl, zwolnij: () => { koniec = true; for (const t of [A, uni.tDal.value]) t.dispose(); A.image.data = null; } };
}
