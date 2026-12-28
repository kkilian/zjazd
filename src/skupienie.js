// Skupienie: przytrzymany klawisz spowalnia wyścig i wynosi kamerę nad grupę, tak jak pokazuje ją helikopter transmisji. Rower dalej prowadzi gracz.
import * as THREE from 'three';
import { osoba, kolor, roznica } from './obsada.js';
const PELNE = 6, POWROT = 20, WOLNO = .26, WEJSCIE = .55, ZEJSCIE = .4; // sekundy zegara ściennego; pełny zapas starcza na 6 s patrzenia i wraca w 20 s jazdy
const og = (x, a, b) => Math.max(a, Math.min(b, x)), gladko = u => u * u * (3 - 2 * u);
const p = {}, q = {}, a1 = new THREE.Vector3(), a2 = new THREE.Vector3(), a3 = new THREE.Vector3(), gora = new THREE.Vector3(0, 1, 0), m4 = new THREE.Matrix4(), kw = new THREE.Quaternion();
const STYL = `
#skup{position:fixed;inset:0;pointer-events:none;z-index:6;overflow:hidden}
#skup .t{position:absolute;left:0;top:0;display:flex;align-items:stretch;font:600 17px/1 "Barlow Condensed",sans-serif;color:#f6f3ea;white-space:nowrap;will-change:transform}
#skup .t>*{padding:4px 7px 5px;background:rgba(15,24,45,.86)}#skup .t b{background:#f6f3ea;color:#0f182d;font-weight:700}#skup .t.ty b{background:#f7a8c4}#skup .t u{width:5px;padding:0}#skup .t i{font-style:normal;padding-left:0;opacity:.85;font-variant-numeric:tabular-nums}
#skup .t s{position:absolute;left:0;bottom:-3px;height:3px;padding:0;width:calc(var(--w,1)*100%);background:#f7a8c4}#skup .t s.pusto{background:#e2574c}
#skup .t::after{content:"";position:absolute;left:50%;top:100%;width:1.5px;height:var(--n,14px);background:rgba(246,243,234,.8)}
#skup-k{position:absolute;right:max(26px,env(safe-area-inset-right));top:calc(max(18px,env(safe-area-inset-top)) + 44px);padding:6px 12px 9px;font:600 18px/1.25 "Barlow Condensed",sans-serif;border:0;border-radius:0;background:rgba(15,24,45,.6);color:#f6f3ea;opacity:0;transition:opacity .4s;pointer-events:none;touch-action:none;-webkit-user-select:none;user-select:none}
#skup-k.jest{opacity:1}#skup-k kbd{margin:0 8px 0 0;padding:0 7px;font-size:16px}#skup-k::after{content:"";position:absolute;left:0;bottom:0;height:3px;width:100%;background:#f7a8c4;transform-origin:left;transform:scaleX(var(--z,1))}#skup-k.pusto{color:rgba(246,243,234,.5)}
.dotyk #skup-k.jest{pointer-events:auto;padding:11px 16px 14px;font-size:20px;top:max(14px,env(safe-area-inset-top))}.dotyk #skup-k kbd{display:none}
`;
export class Skupienie {
  constructor({ T, dr, kam, wys, bike, zaslony }) {
    Object.assign(this, { T, dr, kam, wys, bike, Z: zaslony }); this.trzyma = false; this.zapas = 1; this.m = 0; this.t = 0; this.poz = new THREE.Vector3(); this.cel = new THREE.Vector3(); this.kat = 0; this.nowe = true;
    const st = document.createElement('style'); st.textContent = STYL; document.head.append(st); this.el = document.createElement('div'); this.el.id = 'skup'; document.body.append(this.el);
    this.kl = document.createElement('button'); this.kl.id = 'skup-k'; this.kl.innerHTML = '<kbd>Q</kbd>z góry'; this.el.append(this.kl); this.kl.addEventListener('pointerdown', e => { e.preventDefault(); this.kl.setPointerCapture(e.pointerId); this.trzyma = true; }); for (const n of ['pointerup', 'pointercancel']) this.kl.addEventListener(n, () => { this.trzyma = false; });
    this.tab = new Map(); this.wid = false;
  }
  get e() { return gladko(this.m); }
  get tempo() { return 1 - (1 - WOLNO) * this.e; }
  // zegar ścienny: zwolnienie nie może spowalniać samego siebie
  licz(dt, wolno) {
    this.dt = dt; if (!wolno) this.trzyma = false; if (this.trzyma && !this.on && this.zapas > .12) { this.on = true; this.nowe = this.m === 0; } if (!this.trzyma || this.zapas <= 0) { if (this.on && this.zapas <= 0) this.trzyma = false; this.on = false; }
    this.m = og(this.m + (this.on ? dt / WEJSCIE : -dt / ZEJSCIE), 0, 1); this.zapas = og(this.zapas + (this.on ? -dt / PELNE : wolno ? dt / POWROT : 0), 0, 1); this.t += dt;
    this.kl.classList.toggle('jest', wolno); this.kl.classList.toggle('pusto', this.zapas < .12); this.kl.style.setProperty('--z', this.zapas.toFixed(3));
  }
  zgas() { this.m = 0; this.on = this.trzyma = false; this.tablice(0); }
  odNowa() { this.zapas = 1; this.zgas(); }
  // kto liczy się w tej chwili: wszyscy od 35 m z tyłu do 110 m z przodu
  okno() { const s = this.bike.s; let a = s - 4, b = s + 16; for (const r of this.wys.wsz) if (r.t === null && r.s > s - 35 && r.s < s + 110) { a = Math.min(a, r.s); b = Math.max(b, r.s); } return [a, b]; }
  ustawienie(poz, cel, sr, roz, th, kat) {
    const el = .36 + .2 * og(roz / 90, 0, 1), R = 11 + roz * .62, pion = this.kam.aspect < 1 ? 1.4 : 1; this.dr.punkt(sr, 0, p); cel.set(p.px, p.py + .8, p.pz); const a = th + Math.PI + kat, h = Math.cos(el) * R * pion; poz.set(p.px + Math.cos(a) * h, p.py + Math.sin(el) * R * pion, p.pz + Math.sin(a) * h); poz.y = Math.max(poz.y, this.T.wys(poz.x, poz.z) + 3.5); return poz;
  }
  kierunek(a, b) { this.dr.punkt(Math.max(1, a - 6), 0, p); this.dr.punkt(b + 8, 0, q); return Math.atan2(q.pz - p.pz, q.px - p.px); }
  // siodlo: { p, q, fov } policzone w tej klatce
  kamera(siodlo) {
    const e = this.e; if (e <= 0) { if (this.wid) this.tablice(0); return; } const dt = this.dt, b = this.bike, [a, z] = this.okno(), sr = Math.max(b.s + 2, (a + z) / 2), roz = z - a, th = this.kierunek(a, z);
    if (this.nowe) { this.nowe = false; let naj = -1e9; for (const k of [.36, -.36, 0, .8, -.8, 1.3, -1.3]) { this.ustawienie(a1, a2, sr, roz, th, k); let w = -Math.abs(Math.abs(k) - .36); for (const s of [b.s, sr, z, b.s + 25]) { this.dr.punkt(s, 0, q); if (this.Z?.czysto(a1.x, a1.y, a1.z, q.px, q.py + 1.2, q.pz) !== false) w += s === b.s ? 3 : 1; } if (w > naj) { naj = w; this.kat = k; } } this.ustawienie(this.poz, this.cel, sr, roz, th, this.kat); this.th = th; }
    let d = th - this.th; d = Math.atan2(Math.sin(d), Math.cos(d)); this.th += d * (1 - Math.exp(-dt * 1.4)); this.ustawienie(a1, a2, sr, roz, this.th, this.kat); const g = 1 - Math.exp(-dt * 5); this.poz.lerp(a1, g); this.cel.lerp(a2, g); this.poz.y = Math.max(this.poz.y, this.T.wys(this.poz.x, this.poz.z) + 3);
    const K = this.kam, c = Math.cos(b.th), s = Math.sin(b.th); a3.set(b.x - c * 5, b.y + 3.2, b.z - s * 5); a1.copy(siodlo.p).lerp(a3, Math.min(1, e * 2)); a1.lerp(this.poz, gladko(og((e - .25) / .75, 0, 1))); a1.y = Math.max(a1.y, this.T.wys(a1.x, a1.z) + .5); m4.lookAt(this.poz, this.cel, gora); kw.setFromRotationMatrix(m4);
    K.position.copy(a1); K.quaternion.copy(siodlo.q).slerp(kw, e); K.fov = siodlo.fov + ((K.aspect < 1 ? 58 : 44) - siodlo.fov) * e; K.near = .06 + .6 * e * e; K.updateProjectionMatrix(); K.updateMatrixWorld(); this.tablice(og((e - .55) / .35, 0, 1));
  }
  tablice(ile) {
    this.wid = ile > 0; const w = innerWidth, h = innerHeight, b = this.bike, L = []; if (ile > 0) { const dodaj = (id, r, x, y, z, ds, v) => { a1.set(x, y + 2, z).project(this.kam); if (a1.z > 1 || Math.abs(a1.x) > 1.02 || Math.abs(a1.y) > 1.05) return; L.push({ id, r, x: (a1.x * .5 + .5) * w, y: (.5 - a1.y * .5) * h, ds, v }); };
      dodaj('ty', { id: 'ty', gracz: true }, b.x, b.y, b.z, 0, b.v); for (const r of this.wys.wsz) if (r.t === null && Math.abs(r.s - b.s) < 200) { this.dr.punkt(r.s, r.off, q); dodaj(r.id, r, q.px, q.py, q.pz, r.s - b.s, r.v); } }
    const zywe = new Set(L.map(l => l.id)); for (const [id, t] of this.tab) if (!zywe.has(id)) t.style.opacity = 0;
    // etykiety nie wchodzą na siebie: dalsze (wyżej na ekranie) ustępują do góry
    L.sort((m, n) => n.y - m.y); const zaj = []; for (const l of L) { let t = this.tab.get(l.id); if (!t) { const o = osoba(l.r); t = document.createElement('div'); t.className = 't' + (l.id === 'ty' ? ' ty' : ''); t.innerHTML = `<u style="background:${l.id === 'ty' ? '#f7a8c4' : kolor(l.r.kolor)}"></u><b>${o.nr}</b><span></span><i></i><s></s>`; t.children[2].textContent = o.nazwisko; this.el.append(t); this.tab.set(l.id, t); t.sz = t.offsetWidth + (l.id === 'ty' ? 0 : 34); }
      const x = og(l.x - t.sz / 2, 6, w - t.sz - 6); let y = l.y - 40; for (let n = 0; n < 12; n++) { const k = zaj.find(o => x < o.x + o.s + 4 && x + t.sz + 4 > o.x && y < o.y + 28 && y + 28 > o.y); if (!k) break; y = k.y - 29; } zaj.push({ x, y, s: t.sz });
      if (l.id !== 'ty') { const c = `${l.ds >= 0 ? '+' : '−'}${roznica(Math.abs(l.ds) / Math.max(3, l.ds >= 0 ? b.v : l.v))}`; if (t.c !== c) t.children[3].textContent = t.c = c; }
      const no = l.id === 'ty' ? b.nogi : l.r.nogi; t.lastChild.style.setProperty('--w', og(no ?? 1, .03, 1).toFixed(2)); t.lastChild.className = no < .25 ? 'pusto' : ''; t.style.opacity = ile; t.style.setProperty('--n', Math.max(6, l.y - y - 28).toFixed(0) + 'px'); t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
  }
}
