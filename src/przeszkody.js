// Wszystko, co może wejść pod koła: auta, krowy, kozy, owce i spadające kamienie. Oraz trawa i głazy przy drodze.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const los = (a, b) => a + Math.random() * (b - a), wyb = t => t[Math.floor(Math.random() * t.length)], clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const MODELE = { krowa1: 1, krowa2: 0, krowa3: 1, krowa4: 1, koza: 1, owca: 1, sedan: 1, peugeot: 1, autobus: 1, jelen: 1 }; // 1 = obrócić o 180 stopni
export async function wczytajModele(postep, lista) {
  const L = new GLTFLoader(), o = {};
  await Promise.all(Object.entries(MODELE).filter(([n]) => lista.includes(n)).map(async ([n, obr]) => { const g = await L.loadAsync(`m/${n}.glb`); g.scene.updateMatrixWorld(true); const cz = []; g.scene.traverse(m => { if (!m.isMesh) return; const ge = m.geometry.clone().applyMatrix4(m.matrixWorld); if (obr) ge.rotateY(Math.PI); m.material.metalness = Math.min(m.material.metalness, .3); m.material.envMapIntensity = 1; cz.push([ge, m.material]); }); o[n] = cz; postep?.(); }));
  return o;
}
const chod = { value: 0 };
function nogi(mat, h) { // machanie nogami bez szkieletu: im niżej wierzchołek, tym większy krok
  const m = mat.clone(), u = { uF: { value: 0 }, uA: { value: 0 } }; m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uF, uA;').replace('#include <begin_vertex>', `#include <begin_vertex>
    float nz = clamp(1.-position.y/${(h * .46).toFixed(3)},0.,1.), fz = uF + (position.z<0.?0.:3.14) + (position.x<0.?0.:3.14) + (position.z<0.?0.:.7);
    transformed.z += sin(fz)*nz*uA*${(h * .17).toFixed(3)}; transformed.y += max(0.,cos(fz))*nz*uA*${(h * .05).toFixed(3)};
    float gl = smoothstep(${(-h * .42).toFixed(3)},${(-h * .8).toFixed(3)},position.z); transformed.y += sin(uF*2.)*gl*uA*.03;`); }; m.customProgramCacheKey = () => 'nogi' + h; m.userData.u = u; return m;
}
const AUTA = { sedan: { L: 4.1, W: 1.65, v: 10.5, dz: 'silnik', nazwa: 'Czołówka z autem' }, peugeot: { L: 3.9, W: 1.75, v: 12, dz: 'silnik', nazwa: 'Czołówka z autem' }, autobus: { L: 9.2, W: 2.5, v: 7.5, dz: 'autobus', nazwa: 'Czołówka z autobusem' } };
const ZW = { krowa: { mod: ['krowa1', 'krowa2', 'krowa3', 'krowa4'], h: 1.4, L: 2.3, W: .75, v: .75, dz: ['muu1', 'muu2'], co: 'Krowa', rada: 'Słyszysz dzwonki? Zwolnij.' }, koza: { mod: ['koza'], h: .86, L: 1.2, W: .4, v: 2.3, dz: ['koza'], co: 'Koza', rada: 'Kozy biegają. Patrz, dokąd idą.' }, owca: { mod: ['owca'], h: .76, L: 1.2, W: .5, v: .9, dz: ['owca'], co: 'Owca', rada: 'Omijaj stado od tyłu.' }, jelen: { mod: ['jelen'], h: 1.2, L: 1.5, W: .45, v: 3, dz: [], co: 'Jeleń', rada: 'Za pierwszym zwykle biegnie drugi.' } };

export class Przeszkody {
  constructor(T, scena, modele, tex, dz, telefon, brzeg, tr) {
    Object.assign(this, { tr, brzeg, T, dr: T.droga, scena, modele, dz, telefon, auta: [], zwierz: [], kam: [], strefy: [], pyl: [], q: {}, tA: 0 });
    const g = this.geoK = [0, 1, 2].map(n => { const i = new THREE.IcosahedronGeometry(1, 3), p = i.attributes.position, v = new THREE.Vector3(), a = [...Array(9)].map(() => new THREE.Vector3(los(-1, 1), los(-1, 1), los(-1, 1)).normalize()); for (let k = 0; k < p.count; k++) { v.fromBufferAttribute(p, k).normalize(); let r = 1; for (const c of a) r = Math.min(r, (.66 + n * .05) / Math.max(.2, v.dot(c))); p.setXYZ(k, v.x * r, v.y * r * .8, v.z * r); } i.computeVertexNormals(); return i; });
    this.matK = new THREE.MeshStandardMaterial({ map: tex.skala, normalMap: tex.skalaN, roughness: .95 }); this.matK.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n float sg = dot(diffuseColor.rgb, vec3(.333)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(sg)*vec3(1.03,1.,.95), .7)*1.75;'); };
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c);
    for (let i = 0; i < 46; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: 0xcfc2ab, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scena.add(s); this.pyl.push({ s, t: 9, v: new THREE.Vector3() }); }
    this.zieleń(g); this.nowaGra();
  }
  grunt(x, z, s) { const r = this.dr.rzut(x, z, s, 16), q = this.dr.wez(r.s, this.q); return { off: r.off, s: r.s, y: Math.abs(r.off) < q.hw + .7 ? q.y + q.bank * r.off : this.T.wys(x, z), hw: q.hw }; }
  prosto(s, d = 26) { let m = 0; for (let i = -d; i <= d; i += 4) m = Math.max(m, Math.abs(this.dr.wez(s + i, this.q).k)); return m < .03; }
  nowaGra() {
    for (const l of [this.auta, this.zwierz, this.kam]) { for (const o of l) { this.scena.remove(o.g); o.gl?.stop(); } l.length = 0; } this.strefy.length = 0; this.tA = 4; if (this.tr.pusto) return;
    // stada: rozłożone po trasie, zawsze na prostej, żeby dało się je zobaczyć i wyhamować
    const M = this.dr.meta, plan = this.tr.stada; plan.forEach((r, i) => { const a = 240 + (M - 420) * i / plan.length, b = a + (M - 420) / plan.length - 60; let s = los(a, b); for (let n = 0; n < 40 && !this.prosto(s, 34); n++) s = los(a, b); const ile = r === 'krowa' ? 2 + Math.floor(Math.random() * 3) : r === 'jelen' ? 2 + Math.floor(Math.random() * 2) : 4; for (let n = 0; n < ile; n++) this.dodajZw(r, s + los(-9, 9), n); });
    // kamienie: tam, gdzie nad drogą jest skała
    const kand = []; for (let s = 160; s < M - 120; s += 12) for (const st of [-1, 1]) { const q = this.dr.wez(s, this.q), o = st * (q.hw + 9); if (this.T.wys(q.x - Math.sin(q.th) * o, q.z + Math.cos(q.th) * o) - q.y > 5.5 && this.prosto(s, 16)) kand.push([s, st]); }
    for (let i = 0; i < 6 && kand.length; i++) { const k = wyb(kand); if (this.strefy.every(z => Math.abs(z.s - k[0]) > 260) && this.zwierz.every(z => Math.abs(z.s0 - k[0]) > 60)) this.strefy.push({ s: k[0], st: k[1], poszlo: false }); }
  }
  bryla(n, h) { const g = new THREE.Group(), us = []; for (const [ge, m] of this.modele[n]) { const mt = h ? nogi(m, h) : m; if (h) us.push(mt.userData.u); const o = new THREE.Mesh(ge, mt); o.castShadow = true; o.receiveShadow = !h; g.add(o); } g.rotation.order = 'YXZ'; this.scena.add(g); return { g, us }; }
  // po upadku: zabierz auto, w które się wjechało, i odsuń zwierzęta z toru jazdy
  wznow(s) { for (let i = this.auta.length - 1; i >= 0; i--) { const a = this.auta[i], d = a.s - s; if (d > -20 && d < (a.kier > 0 ? 90 : 45)) { this.scena.remove(a.g); a.gl?.stop(); this.auta.splice(i, 1); } } for (const z of this.zwierz) { const d = z.s - s; if (d > -5 && d < 32) { const st = Math.sign(z.off) || -1; z.off = st * (this.dr.wez(z.s, this.q).hw + .1); z.kier = st; z.obr = 1.45; z.vc = z.v = 0; z.tz = 9; } } for (const k of this.kam) if (k.spi && k.s > s - 5 && k.s < s + 30) k.t = 99; }
  limZw(z, hw) { return this.brzeg[Math.sign(z.off) || 1][Math.floor(z.s)] ? hw + .45 - z.R.L / 2 : hw + 1.1; }
  dodajZw(rod, s, n) { const R = ZW[rod], { g, us } = this.bryla(wyb(R.mod), R.h), st = Math.random() < .5 ? -1 : 1, q = this.dr.wez(s, this.q); const mx = this.brzeg[st][Math.floor(s)] ? q.hw + .4 - R.L / 2 : q.hw + 1.4; this.zwierz.push({ g, us, R, rod, s0: s, s, off: st * los(q.hw * .1, mx), kier: -st, v: 0, vc: 0, f: los(0, 6), tz: los(0, 3), rusz: false, obr: los(-.5, .5), dzw: los(0, 5) }); }
  dodajAuto(b, kam, fw) {
    if (this.tr.pusto) return;
    const wDol = this.auta.filter(a => a.kier > 0).length === 0 && Math.random() < .28, s = b.s + (wDol ? los(190, 320) : los(330, 640)); if (s > this.dr.meta - 90 || s < 130 || this.auta.some(a => Math.abs(a.s - s) < 45)) return;
    const q = this.dr.wez(s, {}), dx = q.x - kam.position.x, dz = q.z - kam.position.z, d = Math.hypot(dx, dz); if (d < 260 && (dx * fw.x + dz * fw.z) / d > .3) return;
    const typ = Math.random() < this.tr.autobus ? 'autobus' : wyb(['sedan', 'peugeot', 'sedan']), A = AUTA[typ], { g } = this.bryla(typ); if (typ !== 'autobus') { const kol = wyb([0xffffff, 0xffe9c9, 0xf3a49a, 0xbfe0c4, 0xffffff]); g.children.forEach(m => { m.material = m.material.clone(); m.material.color.multiply(new THREE.Color(kol)); }); }
    this.auta.push({ g, A, s, kier: wDol ? 1 : -1, v: A.v * .8, gl: this.dz.petla(A.dz), tk: 0 });
  }
  uderz(b, x, z, kat, L, W) { const dx = b.x - x, dz = b.z - z, c = Math.cos(kat), s = Math.sin(kat), a = dx * c + dz * s, p = -dx * s + dz * c; return Math.abs(a) < L / 2 + .45 && Math.abs(p) < W / 2 + .24; }
  klatka(dt, b, kam, fw, gra) {
    if (!gra) dt = 0; b.duch = Math.max(0, (b.duch || 0) - dt); const dr = this.dr, zyje = gra && !b.upadek && !b.duch;
    // auta
    this.tA -= dt; if (this.tA < 0) { this.tA = 1.2; if (this.auta.length < (this.telefon ? 2 : 4)) this.dodajAuto(b, kam, fw); }
    for (let i = this.auta.length - 1; i >= 0; i--) {
      const a = this.auta[i], p = dr.wez(a.s, this.q), ds = a.s - b.s, wPas = a.kier < 0 ? b.off < .1 : false; let vc = Math.min(a.A.v, Math.sqrt(2.1 / Math.max(Math.abs(p.k), .004)));
      const kn = dr.wez(a.s + a.kier * 14, {}).k; vc = Math.min(vc, Math.sqrt(2.6 / Math.max(Math.abs(kn), .004))); if (a.kier < 0 && ds > 0 && ds < 34 && wPas) vc = 1.5; if (a.kier > 0 && ds < 0 && ds > -16) vc = Math.min(vc, b.v * .9); for (const z of this.zwierz) if (Math.abs(z.off) < 4.4 && (z.s - a.s) * a.kier > 0 && (z.s - a.s) * a.kier < 16 + a.A.L / 2) vc = 0; for (const c of this.auta) if (c !== a && c.kier === a.kier && (c.s - a.s) * a.kier > 0 && (c.s - a.s) * a.kier < 16) vc = Math.min(vc, c.v * .9);
      a.v += clamp(vc - a.v, -5 * dt, 2.2 * dt); a.s += a.kier * a.v * dt; const pas = a.kier * (Math.abs(p.k) > .05 ? 1.95 : 1.72), r = a.A.L * .3, A = dr.punkt(a.s + a.kier * r, pas, {}), B = dr.punkt(a.s - a.kier * r, pas, {}), kat = Math.atan2(A.pz - B.pz, A.px - B.px);
      a.g.position.set((A.px + B.px) / 2, (A.py + B.py) / 2 + .02, (A.pz + B.pz) / 2); a.g.rotation.set(Math.atan2(A.py - B.py, 2 * r), -kat - Math.PI / 2, -A.bank * a.kier * .8);
      const d = Math.hypot(a.g.position.x - b.x, a.g.position.z - b.z); a.gl?.ust(clamp(1.1 - d / 75, 0, 1) ** 2 * .9, .85 + a.v / a.A.v * .3 + clamp((ds > 0 ? 1 : -1) * b.v / 140, -.1, .12));
      a.tk -= dt; if (zyje && a.kier < 0 && wPas && ds > 4 && ds < 52 && a.tk < 0) { a.tk = 4; this.dz.graj(a.A.dz === 'autobus' ? 'klaksonbus' : 'klakson', .8); }
      if (zyje && d < 9 && this.uderz(b, a.g.position.x, a.g.position.z, kat, a.A.L, a.A.W)) b.padnij(a.kier < 0 ? a.A.nazwa : a.A.dz === 'autobus' ? 'W tył autobusu' : 'W tył auta', a.kier < 0 ? 'Trzymaj się prawej, zwłaszcza w zakręcie.' : 'Wyprzedzaj na prostej, gdy widzisz drogę.');
      if (ds < -45 || ds > 760 || a.s < 60) { this.scena.remove(a.g); a.gl?.stop(); this.auta.splice(i, 1); }
    }
    // zwierzęta
    let blisko = 999;
    for (const z of this.zwierz) {
      const ds = z.s - b.s; z.g.visible = Math.abs(ds) < 420; if (!z.g.visible) continue; const p = dr.wez(z.s, this.q), lim = this.limZw(z, p.hw); if (ds < 105 && ds > -10) z.rusz = true;
      z.tz -= dt; if (z.tz < 0) { z.tz = los(2.2, 5.5); z.vc = z.rusz && Math.random() < .78 ? z.R.v * los(.7, 1.25) : 0; if (Math.random() < .2) z.obr = los(-.5, .5); } if (Math.abs(z.off) > lim && Math.sign(z.off) === z.kier) { z.kier *= -1; z.vc = 0; z.tz = los(1, 4); }
      z.v += clamp(z.vc - z.v, -1.5 * dt, 1.5 * dt); z.off += z.kier * z.v * Math.cos(z.obr) * dt; z.s += z.v * Math.sin(z.obr) * dt * .6; const P = dr.punkt(z.s, z.off, {}), y = Math.abs(z.off) > p.hw + .5 ? Math.max(P.py - .1, Math.min(P.py + .8, this.T.wys(P.px, P.pz))) : P.py, kat = P.th + z.kier * Math.PI / 2 - z.obr * z.kier;
      let r = -kat - Math.PI / 2 - z.g.rotation.y; r = Math.atan2(Math.sin(r), Math.cos(r)); z.g.rotation.y += dt ? r * Math.min(1, dt * 2.2) : r; z.g.position.set(P.px, y, P.pz); z.f += dt * (z.v / z.R.h * 6.2); for (const u of z.us) { u.uF.value = z.f; u.uA.value = clamp(z.v / z.R.v * 1.1, 0, 1); }
      const d = Math.hypot(P.px - b.x, P.pz - b.z); if (z.rod === 'krowa') blisko = Math.min(blisko, d); z.dzw -= dt; if (zyje && d < 42 && z.dzw < 0) { z.dzw = los(5, 12); this.dz.graj(wyb(z.R.dz), clamp(1 - d / 55, .1, .8), los(.9, 1.1)); }
      if (zyje && d < 3 && this.uderz(b, P.px, P.pz, -z.g.rotation.y - Math.PI / 2, z.R.L, z.R.W)) { b.padnij(z.R.co, z.R.rada); this.dz.graj(wyb(z.R.dz), 1, 1.12); }
    }
    this.dz.poziom('dzwonki', clamp(1.15 - blisko / 95, 0, 1) ** 1.6 * .8);
    // kamienie
    if (zyje) for (const z of this.strefy) if (!z.poszlo && z.s - b.s < 26 + b.v * 3.1 && z.s > b.s + 12) { z.poszlo = true; this.dz.graj('kamienie', .9); const n = 5 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) this.dodajKam(z, i); }
    for (let i = this.kam.length - 1; i >= 0; i--) {
      const k = this.kam[i], g = k.g; if (k.op > 0) { k.op -= dt; continue; }
      if (!k.spi && dt) for (let n = 0; n < 2; n++) { const h = dt / 2, p = g.position; k.v.y -= 9.81 * h; p.addScaledVector(k.v, h); const G = this.grunt(p.x, p.z, k.s); k.s = G.s; const pod = G.y + k.r * .72; if (p.y < pod) { p.y = pod; const e = .7, nx = -(this.grunt(p.x + e, p.z, k.s).y - this.grunt(p.x - e, p.z, k.s).y) / (2 * e), nz = -(this.grunt(p.x, p.z + e, k.s).y - this.grunt(p.x, p.z - e, k.s).y) / (2 * e), l = Math.hypot(nx, 1, nz), vn = (k.v.x * nx + k.v.y + k.v.z * nz) / l; if (vn < 0) { const j = -(1 + (vn < -1 ? .38 : 0)) * vn / l; k.v.x += nx * j; k.v.y += j; k.v.z += nz * j; const t = Math.abs(G.off) < G.hw ? 1.1 : .35; k.v.multiplyScalar(1 - t * h * (vn < -1 ? 6 : 1)); if (vn < -1.6) this.dym(p, k.r, Math.min(1, -vn / 6)); } }
        k.o.set(k.v.z, 0, -k.v.x).multiplyScalar(1 / k.r); const w = k.o.length(); if (w > .05) { k.qd.setFromAxisAngle(k.o.multiplyScalar(1 / w), w * h * .8); g.quaternion.premultiply(k.qd); } }
      k.t += dt; if (k.t > 2 && k.v.length() < .5) k.spi = true; if (k.s < b.s - 60 || k.t > 60) { this.scena.remove(g); this.kam.splice(i, 1); continue; }
      const d = Math.hypot(g.position.x - b.x, g.position.z - b.z); if (zyje && d < k.r + .22 && g.position.y - b.y < 1.7 && g.position.y > b.y - .8) { if (k.r > .15) b.padnij('Kamień', 'Patrz na zbocze i zostaw sobie miejsce.'); else b.trzesie = 1; }
    }
    for (const p of this.pyl) if (p.t < 1) { p.t += dt * .9; p.s.position.addScaledVector(p.v, dt); p.s.material.opacity = (1 - p.t) * .45 * p.m; p.s.scale.setScalar(p.r * (1 + p.t * 3)); if (p.t >= 1) p.s.visible = false; }
    for (const c of this.kepy || []) c.visible = Math.abs(c.userData.s - b.s) < 150 || c.userData.c.distanceToSquared(kam.position) < 95 * 95;
    chod.value += dt;
  }
  dym(p, r, m) { for (let i = 0; i < 2; i++) { const d = this.pyl.find(q => q.t >= 1); if (!d) return; d.t = 0; d.m = m; d.r = r * 1.6; d.s.position.copy(p); d.v.set(los(-.6, .6), los(.2, 1), los(-.6, .6)); d.s.visible = true; } }
  dodajKam(z, i) { const s = z.s + los(-7, 7), q = this.dr.wez(s, {}), o = z.st * (q.hw + los(6.5, 11)), x = q.x - Math.sin(q.th) * o, zz = q.z + Math.cos(q.th) * o, r = i === 0 ? los(.42, .6) : los(.12, .36), g = new THREE.Mesh(wyb(this.geoK), this.matK); g.scale.setScalar(r); g.castShadow = true; g.position.set(x, this.T.wys(x, zz) + los(.4, 2.5), zz); g.quaternion.random(); this.scena.add(g); const w = los(1.5, 3.8) * -z.st; this.kam.push({ g, r, s, t: 0, op: i * los(.05, .22), spi: false, v: new THREE.Vector3(-Math.sin(q.th) * w + los(-.8, .8), 0, Math.cos(q.th) * w + los(-.8, .8)), o: new THREE.Vector3(), qd: new THREE.Quaternion() }); this.dym(g.position, r, .8); }

  // ---------- kępy trawy i głazy wzdłuż drogi ----------
  zieleń(gK) {
    const W = 256, c = document.createElement('canvas'); c.width = c.height = W; const x = c.getContext('2d'); for (let i = 0; i < 46; i++) { const a = W / 2 + los(-56, 56), h = los(90, 236), k = los(-52, 52), sz = los(3, 6.5), j = los(0, 1); const g = x.createLinearGradient(0, W, 0, W - h); g.addColorStop(0, '#46512a'); g.addColorStop(1, j < .3 ? '#c3b471' : j < .7 ? '#8c9c4a' : '#a5ab5e'); x.fillStyle = g; x.beginPath(); x.moveTo(a - sz, W); x.quadraticCurveTo(a - sz * .4 + k * .3, W - h * .55, a + k, W - h); x.quadraticCurveTo(a + sz * .8 + k * .3, W - h * .5, a + sz, W); x.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const P = [], U = [], I = []; for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI, X = Math.cos(a) * .5, Z = Math.sin(a) * .5, b = i * 4; P.push(-X, 0, -Z, X, 0, Z, X, .8, Z, -X, .8, -Z); U.push(0, 0, 1, 0, 1, 1, 0, 1); I.push(b, b + 1, b + 2, b, b + 2, b + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(I);
    const mat = new THREE.MeshStandardMaterial({ map: t, alphaTest: .38, side: THREE.DoubleSide, roughness: 1 }); mat.onBeforeCompile = s => { s.uniforms.uT = chod; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 iw = instanceMatrix[3].xyz; transformed.x += sin(uT*2.1+iw.x*.7+iw.z*.4)*.07*position.y; transformed.z += cos(uT*1.7+iw.z*.8)*.05*position.y;'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;'); };
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), p = new THREE.Vector3(), S = new THREE.Vector3(), K = new THREE.Color(); this.kepy = []; const dr = this.dr, T = this.T, KR = 70, ile = this.telefon ? 130 : this.T.barwa ? 620 : 330, poza = (X, Z, m) => { const g = T.j.siatki[0], u = Math.round((X - g.x) / g.d), v = Math.round((Z - g.z) / g.d); return u >= 0 && v >= 0 && u < g.nx && v < g.nz && T.d.e0[v * g.nx + u] > 20 + m * 4 && !T.plac?.(X, Z); };
    for (let s0 = 0; s0 < dr.n - KR; s0 += KR) {
      const srod = dr.wez(s0 + KR / 2, {}), tr = new THREE.InstancedMesh(g, mat, ile), sk = gK.map(k => new THREE.InstancedMesh(k, this.matK, 26)); let n = 0; const nk = [0, 0, 0];
      const daj = (min, max, poz) => { const s = s0 + Math.random() * KR, q = dr.wez(s, this.q), st = Math.random() < .5 ? -1 : 1, d = min + (max - min) * Math.random() ** 1.8, o = st * (q.hw + d), X = q.x - Math.sin(q.th) * o, Z = q.z + Math.cos(q.th) * o; const r = dr.rzut(X, Z, s, 60); if (Math.abs(r.off) < min + dr.wez(r.s, this.q).hw - .2) return false; for (const a of dr.agrafki) if (Math.abs(a - s) < 160) { const w = dr.rzut(X, Z, 2 * a - s, 40), h = dr.wez(w.s, this.q); if (Math.hypot(h.x - X, h.z - Z) < h.hw + min) return false; } if (T.barwa && !poza(X, Z, [-6, 0, 6].some(q => this.brzeg[st][Math.max(0, Math.floor(s) + q)] === 3) ? this.tr.akt ? 4.5 : 3 : 1.6)) return false; const y = T.wys(X, Z), e = .8, nx = T.wys(X + e, Z) - T.wys(X - e, Z), nz = T.wys(X, Z + e) - T.wys(X, Z - e); p.set(X, y, Z); return poz(Math.hypot(nx, nz) / (2 * e), T.swiatlo(X, Z)); };
      for (let i = 0; i < ile * 2 && n < ile; i++) daj(1.15, 15, (st, sw) => { if ((T.oslona?.(p.x, p.z) || 0) > Math.random() * .7) return; if (st > .95 || (st > .6 && Math.random() < .6)) return; const b = T.barwa?.(p.x, p.z), h = b ? los(.14, .40) : los(.28, .72); if (b && (b[1] - b[2]) / (b[1] + .02) < los(.30, .62)) return; M.compose(p, Q.setFromEuler(E.set(los(-.15, .15), los(0, 6.3), los(-.15, .15))), S.set(h * los(.9, 1.6), h, h * los(.9, 1.6))); tr.setMatrixAt(n, M); const j = (.45 + .55 * sw[0] / 255) * los(.8, 1.15); tr.setColorAt(n++, b ? K.setRGB(b[0] / .30 * j, b[1] / .33 * j, b[2] / .10 * j * .8) : this.tr.las ? K.setRGB(j * los(.50, .68), j * .68, j * .44) : K.setRGB(j * los(.9, 1.15), j, j * .85)); });
      for (let i = 0; i < 90; i++) daj(1.3, 20, (st, sw) => { const v = i % 3; if (nk[v] >= 26 || st > .75) return; const b = T.barwa?.(p.x, p.z), r = Math.random() ** 3 * (b ? .28 : 1.1) + (b ? .06 : .1); if (b && (b[1] - b[2]) / (b[1] + .02) > .55) return; p.y -= r * .25; M.compose(p, Q.random(), S.setScalar(r)); sk[v].setMatrixAt(nk[v], M); const j = .4 + .6 * sw[0] / 255; sk[v].setColorAt(nk[v]++, b ? K.setRGB(b[0] * 1.7 * j, b[1] * 1.7 * j, b[2] * 1.75 * j) : this.tr.las ? K.setRGB(j * .60, j * .60, j * .50) : K.setRGB(j, j * .985, j * .96)); });
      tr.count = n; sk.forEach((m, i) => { m.count = nk[i]; m.castShadow = true; }); for (const m of [tr, ...sk]) { m.receiveShadow = true; m.userData = { s: s0 + KR / 2, c: new THREE.Vector3(srod.x, srod.y, srod.z) }; m.computeBoundingSphere(); m.visible = false; this.scena.add(m); this.kepy.push(m); }
    }
  }
}
