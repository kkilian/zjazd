// Skupienie: przytrzymany klawisz spowalnia wyścig i wynosi kamerę nad grupę, tak jak pokazuje ją helikopter transmisji. Rower dalej prowadzi gracz.
// W peletonie (`wys.tlum`) widać z góry własne miejsce, wolną drogę do przodu, dziury i to, co czeka na drodze: zwężenie albo rampę.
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
#skup svg{position:absolute;inset:0;width:100%;height:100%}#skup path{fill:none;stroke-linecap:round;stroke-linejoin:round}#skup .ja{stroke:#f7a8c4;stroke-width:3}#skup .dro{stroke:#f7a8c4;stroke-width:4;stroke-dasharray:1 9}#skup .cien{stroke:rgba(15,24,45,.55);stroke-width:7}#skup .dz{stroke:#f6f3ea;stroke-width:2.5}#skup .dzm{stroke:#ff7a5c;stroke-width:3.5}#skup .zw{stroke:#ffd23f;stroke-width:4}
#skup .t.ty i{padding-left:7px}#skup .t.bok::after{display:none}#skup .nic{stroke:rgba(246,243,234,.75);stroke-width:1.5}#skup .m{position:absolute;left:0;top:0;padding:3px 7px 4px;font:600 16px/1.25 "Barlow Condensed",sans-serif;color:#f6f3ea;background:rgba(15,24,45,.86);white-space:nowrap;font-variant-numeric:tabular-nums;will-change:transform}#skup .m.dzm{background:#ff7a5c;color:#0f182d}#skup .m.zw{background:#ffd23f;color:#0f182d}#skup .m.dal{text-align:center}#skup .m.dal::before{content:"";display:block;width:0;height:0;margin:3px auto 2px;border:6px solid transparent;border-top:0;border-bottom-color:#f6f3ea}
#skup-k{position:absolute;right:max(26px,env(safe-area-inset-right));top:calc(max(18px,env(safe-area-inset-top)) + 44px);padding:6px 12px 9px;font:600 18px/1.25 "Barlow Condensed",sans-serif;border:0;border-radius:0;background:rgba(15,24,45,.6);color:#f6f3ea;opacity:0;transition:opacity .4s;pointer-events:none;touch-action:none;-webkit-user-select:none;user-select:none}
#skup-k.jest{opacity:1}#skup-k kbd{margin:0 8px 0 0;padding:0 7px;font-size:16px}#skup-k::after{content:"";position:absolute;left:0;bottom:0;height:3px;width:100%;background:#f7a8c4;transform-origin:left;transform:scaleX(var(--z,1))}#skup-k.pusto{color:rgba(246,243,234,.5)}
.dotyk #skup-k.jest{pointer-events:auto;padding:11px 16px 14px;font-size:20px;top:max(14px,env(safe-area-inset-top))}.dotyk #skup-k kbd{display:none}
`;
export class Skupienie {
  constructor({ T, dr, kam, wys, bike, zaslony }) {
    Object.assign(this, { T, dr, kam, wys, bike, Z: zaslony }); this.trzyma = false; this.zapas = 1; this.m = 0; this.t = 0; this.poz = new THREE.Vector3(); this.cel = new THREE.Vector3(); this.kat = 0; this.nowe = true;
    const st = this.st = document.createElement('style'); st.textContent = STYL; document.head.append(st); this.el = document.createElement('div'); this.el.id = 'skup'; document.body.append(this.el);
    this.kl = document.createElement('button'); this.kl.id = 'skup-k'; this.kl.innerHTML = '<kbd>Q</kbd>z góry'; this.el.append(this.kl); this.kl.addEventListener('pointerdown', e => { e.preventDefault(); this.kl.setPointerCapture(e.pointerId); this.trzyma = true; }); for (const n of ['pointerup', 'pointercancel']) this.kl.addEventListener(n, () => { this.trzyma = false; });
    this.tab = new Map(); this.wid = false; this.sciezka = { n: 0, o: new Float32Array(31) };
  }
  zwolnij() { this.zgas(); this.el.remove(); this.st.remove(); this.tab.clear(); }
  get tlum() { return this.wys.tlum?.n > 0; }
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
  okno() { if (this.tlum) return this.oknoT(); const s = this.bike.s; let a = s - 4, b = s + 16; for (const r of this.wys.wsz) if (r.t === null && r.s > s - 35 && r.s < s + 110) { a = Math.min(a, r.s); b = Math.max(b, r.s); } return [a, b]; }
  ustawienie(poz, cel, sr, roz, th, kat, el = this.tlum ? this.el_ || .8 : .36 + .2 * og(roz / 90, 0, 1)) {
    const R = this.tlum ? 13 + roz * .62 : 11 + roz * .62, pion = this.kam.aspect < 1 ? 1.4 : 1; this.dr.punkt(sr, 0, p); cel.set(p.px, p.py + .8, p.pz); const a = th + Math.PI + kat, h = Math.cos(el) * R * pion; poz.set(p.px + Math.cos(a) * h, p.py + Math.sin(el) * R * pion, p.pz + Math.sin(a) * h); poz.y = Math.max(poz.y, this.T.wys(poz.x, poz.z) + 3.5); return poz;
  }
  kierunek(a, b) { this.dr.punkt(Math.max(1, a - 6), 0, p); this.dr.punkt(b + 8, 0, q); return Math.atan2(q.pz - p.pz, q.px - p.px); }
  // siodlo: { p, q, fov } policzone w tej klatce
  kamera(siodlo) {
    const e = this.e; if (e <= 0) { if (this.wid) this.tablice(0); return; } const dt = this.dt, b = this.bike, [a, z] = this.okno(), sr = this.tlum ? b.s + (z - b.s) * .34 : Math.max(b.s + 2, (a + z) / 2), roz = z - a, th = this.kierunek(a, z);
    if (this.nowe && this.tlum) { this.nowe = false; this.wybierzT(a, z, sr, roz, th); } else if (this.nowe) { this.nowe = false; let naj = -1e9; for (const k of [.36, -.36, 0, .8, -.8, 1.3, -1.3]) { this.ustawienie(a1, a2, sr, roz, th, k); let w = -Math.abs(Math.abs(k) - .36); for (const s of [b.s, sr, z, b.s + 25]) { this.dr.punkt(s, 0, q); if (this.Z?.czysto(a1.x, a1.y, a1.z, q.px, q.py + 1.2, q.pz) !== false) w += s === b.s ? 3 : 1; } if (w > naj) { naj = w; this.kat = k; } } this.ustawienie(this.poz, this.cel, sr, roz, th, this.kat); this.th = th; }
    let d = th - this.th; d = Math.atan2(Math.sin(d), Math.cos(d)); this.th += d * (1 - Math.exp(-dt * 1.4)); this.ustawienie(a1, a2, sr, roz, this.th, this.kat); const g = 1 - Math.exp(-dt * 5); this.poz.lerp(a1, g); this.cel.lerp(a2, g); this.poz.y = Math.max(this.poz.y, this.T.wys(this.poz.x, this.poz.z) + 3);
    const K = this.kam, c = Math.cos(b.th), s = Math.sin(b.th); a3.set(b.x - c * 5, b.y + 3.2, b.z - s * 5); a1.copy(siodlo.p).lerp(a3, Math.min(1, e * 2)); a1.lerp(this.poz, gladko(og((e - .25) / .75, 0, 1))); a1.y = Math.max(a1.y, this.T.wys(a1.x, a1.z) + .5); m4.lookAt(this.poz, this.cel, gora); kw.setFromRotationMatrix(m4);
    K.position.copy(a1); K.quaternion.copy(siodlo.q).slerp(kw, e); K.fov = siodlo.fov + ((K.aspect < 1 ? 58 : 44) - siodlo.fov) * e; K.near = .06 + .6 * e * e; K.updateProjectionMatrix(); K.updateMatrixWorld(); this.tablice(og((e - .55) / .35, 0, 1));
  }
  tablice(ile) {
    if (this.tlum) return this.tabliceT(ile); if (this.svg) this.svg.style.opacity = 0;
    this.wid = ile > 0; const w = innerWidth, h = innerHeight, b = this.bike, L = []; if (ile > 0) { const dodaj = (id, r, x, y, z, ds, v) => { a1.set(x, y + 2, z).project(this.kam); if (a1.z > 1 || Math.abs(a1.x) > 1.02 || Math.abs(a1.y) > 1.05) return; L.push({ id, r, x: (a1.x * .5 + .5) * w, y: (.5 - a1.y * .5) * h, ds, v }); };
      dodaj('ty', { id: 'ty', gracz: true }, b.x, b.y, b.z, 0, b.v); for (const r of this.wys.wsz) if (r.t === null && Math.abs(r.s - b.s) < 200) { this.dr.punkt(r.s, r.off, q); dodaj(r.id, r, q.px, q.py, q.pz, r.s - b.s, r.v); } }
    const zywe = new Set(L.map(l => l.id)); for (const [id, t] of this.tab) if (!zywe.has(id)) t.style.opacity = 0;
    // etykiety nie wchodzą na siebie: dalsze (wyżej na ekranie) ustępują do góry
    L.sort((m, n) => n.y - m.y); const zaj = []; for (const l of L) { let t = this.tab.get(l.id); if (!t) { const o = osoba(l.r); t = document.createElement('div'); t.className = 't' + (l.id === 'ty' ? ' ty' : ''); t.innerHTML = `<u style="background:${l.id === 'ty' ? '#f7a8c4' : kolor(l.r.kolor)}"></u><b>${o.nr}</b><span></span><i></i><s></s>`; t.children[2].textContent = o.nazwisko; this.el.append(t); this.tab.set(l.id, t); t.sz = t.offsetWidth + (l.id === 'ty' ? 0 : 34); }
      const x = og(l.x - t.sz / 2, 6, w - t.sz - 6); let y = l.y - 40; for (let n = 0; n < 12; n++) { const k = zaj.find(o => x < o.x + o.s + 4 && x + t.sz + 4 > o.x && y < o.y + 28 && y + 28 > o.y); if (!k) break; y = k.y - 29; } zaj.push({ x, y, s: t.sz });
      if (l.id !== 'ty') { const c = `${l.ds >= 0 ? '+' : '−'}${roznica(Math.abs(l.ds) / Math.max(3, l.ds >= 0 ? b.v : l.v))}`; if (t.c !== c) t.children[3].textContent = t.c = c; }
      const no = l.id === 'ty' ? b.nogi : l.r.nogi; t.lastChild.style.setProperty('--w', og(no ?? 1, .03, 1).toFixed(2)); t.lastChild.className = no < .25 ? 'pusto' : ''; t.style.opacity = ile; t.style.setProperty('--n', Math.max(6, l.y - y - 28).toFixed(0) + 'px'); t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
  }

  // ---------- cały peleton ----------
  // kto jest obok: posortowani od czoła, z miejscem na drodze; `t`: numer w tablicach tłumu albo nazwany
  zbierzT() {
    const { tlum: T, wsz } = this.wys, b = this.bike, L = this.obok ||= []; let n = 0; const daj = (s, off, v, r) => { if (s < b.s - 30 || s > b.s + 130) return; const o = L[n++] ||= {}; o.s = s; o.off = off; o.v = v; o.r = r; }; for (let i = 0; i < T.n; i++) daj(T.s[i], T.off[i], T.v[i], null); for (const r of wsz) if (!r.gracz && r.t === null && r.jest !== false) daj(r.s, r.off, r.v, r); L.length = n; return L.sort((x, y) => y.s - x.s);
  }
  // od 13 m za sobą do czoła własnej grupy, najdalej 64 m; na wąskim ekranie bliżej
  oknoT() { if (this.nowe) this.b0 = 0; const s = this.bike.s, L = this.zbierzT(), dal = this.kam.aspect < 1 ? 44 : 64; let p = s; for (let i = L.length - 1; i >= 0; i--) if (L[i].s > p) { if (L[i].s - p > 13) break; p = L[i].s; } const b = og(p + 7, s + 28, s + dal); this.b0 = this.b0 && Math.abs(this.b0 - b) < 40 ? this.b0 + (b - this.b0) * (1 - Math.exp(-(this.dt || 0) * 2)) : b; return [s - 13, this.b0]; }
  // skąd widać drogę: w lesie szuka prześwitu, a gdy korony się schodzą, zostaje nisko nad jezdnią za plecami
  wybierzT(a, z, sr, roz, th) {
    let naj = -1e9; const P = [this.bike.s, this.bike.s + 9, sr, (sr + z) / 2, z]; for (const el of [.8, 1.05, 1.3, .55, .3, .17]) for (const k of [.22, -.22, 0, .6, -.6, 1.1, -1.1, 2.6, -2.6]) { if (el < .5 && Math.abs(k) > .3) continue; this.ustawienie(a1, a2, sr, roz, th, k, el); let w = -Math.abs(Math.abs(k) - .22) * .5 - Math.abs(el - .8) * 1.1; if (this.Z?.wDrzewie?.(a1.x, a1.y, a1.z)) w -= 3; P.forEach((s, i) => { this.dr.punkt(s, 0, q); if (this.Z?.czysto(a1.x, a1.y, a1.z, q.px, q.py + 1.2, q.pz) !== false) w += i < 2 ? 1.6 : 1; }); if (w > naj) { naj = w; this.kat = k; this.el_ = el; } }
    this.ustawienie(this.poz, this.cel, sr, roz, th, this.kat); this.th = th;
  }
  // wolna droga do przodu: siatka co metr wzdłuż i co 30 cm w poprzek, najdalsze miejsce, do którego da się dojechać bez przepychania
  drogaT(L) {
    if (!Number.isFinite(this.bike.s + this.bike.off)) { this.sciezka.n = 0; return; }
    const b = this.bike, N = 31, D = .3, sz = m => { const i = Math.min(this.dr.n - 3, Math.floor(b.s + m)), w = this.wys.szer?.[i]; return w ?? this.dr.wez(i, q).hw - .5; }, M = Math.ceil(Math.max(sz(0), sz(15)) / D) + 1, K = 2 * M + 1, C = new Float32Array(N * K).fill(1e9), Z = new Int8Array(N * K), blis = L.filter(o => o.s > b.s - 2 && o.s < b.s + N + 2); let c0 = og(Math.round(b.off / D) + M, 0, K - 1), r = 0, cel = c0; C[c0] = 0;
    for (let m = 1; m < N; m++) { const lim = sz(m); let naj = 1e9, kto = -1; for (let c = 0; c < K; c++) { const o = (c - M) * D; if (Math.abs(o) > lim) continue; let zaj = false; for (const x of blis) { const ds = x.s - b.s - m; if (Math.abs(ds) < 1.75 && Math.abs(x.off - o) < .56 && !(m < 3 && Math.abs(x.off - b.off) < .56 && x.s > b.s && m < x.s - b.s - 1.6)) { zaj = true; break; } } if (zaj) continue; for (let d = -1; d < 2; d++) { const e = c + d; if (e < 0 || e >= K) continue; const w = C[(m - 1) * K + e] + Math.abs(d) * .5 + .02; if (w < C[m * K + c]) { C[m * K + c] = w; Z[m * K + c] = d; } } if (C[m * K + c] < naj) { naj = C[m * K + c]; kto = c; } } if (kto < 0) break; r = m; cel = kto; }
    const W = this.sciezka, st = W.n; W.n = r; for (let m = r, c = cel; m >= 0; m--) { const o = (c - M) * D; W.o[m] = m <= st ? W.o[m] + (o - W.o[m]) * .45 : o; c += Z[m * K + c]; } W.o[0] = b.off;
  }
  tabliceT(ile) {
    this.wid = ile > 0; if (!this.svg) { this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); this.svg.innerHTML = ['cien', 'zw', 'dz', 'dzm', 'dro', 'nic', 'ja'].map(k => `<path class="${k}"/>`).join(''); this.el.prepend(this.svg); this.sc = Object.fromEntries([...this.svg.children].map(e => [e.getAttribute('class'), e])); this.zn = new Map(); }
    this.svg.style.opacity = ile; if (!ile) { for (const t of [...this.tab.values(), ...this.zn.values()]) t.style.opacity = 0; this.lT = 0; return; }
    const w = innerWidth, h = innerHeight, b = this.bike, wys = this.wys, L = this.zbierzT(), dr = this.dr, hw = s => dr.wez(og(s, 1, dr.n - 3), q).hw, pt = (s, off, up = .05) => { dr.punkt(og(s, 1, dr.n - 3), off, p); a1.set(p.px, p.py + up, p.pz).project(this.kam); return a1.z > 1 ? null : [(a1.x * .5 + .5) * w, (.5 - a1.y * .5) * h]; }, lin = P => { let d = '', k = 'M'; for (const x of P) { if (!x) { k = 'M'; continue; } d += `${k}${x[0].toFixed(1)} ${x[1].toFixed(1)}`; k = 'L'; } return d; }, wEk = x => x && x[0] > 14 && x[0] < w - 14 && x[1] > 64 && x[1] < h - 14, zyw = new Set(), zaj = [];
    const klad = (id, x, y, tr, kl = '') => { let t = this.zn.get(id); if (!t) { t = document.createElement('div'); this.el.append(t); this.zn.set(id, t); } if (t.tr !== tr) { t.tr = tr; t.innerHTML = tr; t.className = 'm ' + kl; t.sz = t.offsetWidth; t.wy = t.offsetHeight; } x = og(x, 6, w - t.sz - 6); y = og(y, 6, h - t.wy - 6); zyw.add(id); zaj.push({ x, y, s: t.sz, w: t.wy }); t.style.opacity = ile; t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; };
    // własne miejsce i droga, którą da się jechać do przodu
    this.lT = (this.lT || 0) - (this.dt || 0); if (!(this.lT > 0)) { this.lT = .12; this.drogaT(L); } const W = this.sciezka, kolo = []; for (let i = 0; i <= 18; i++) { const a = i / 9 * Math.PI; kolo.push(pt(b.s + .1 + Math.cos(a) * 1.25, b.off + Math.sin(a) * .62)); } const dro = []; if (W.n > 3) for (let m = 1; m <= W.n; m++) dro.push(pt(b.s + m + .5, (W.o[m] + W.o[Math.max(0, m - 1)] + W.o[Math.min(W.n, m + 1)]) / 3)); const dD = lin(dro); this.sc.ja.setAttribute('d', lin(kolo) + 'Z'); this.sc.dro.setAttribute('d', dD); this.sc.cien.setAttribute('d', dD);
    // dziury: przed własnym kołem zawsze, poza tym dwie największe w kadrze
    const G = []; let prz = b.s, moja = null; for (let i = L.length - 1; i >= 0; i--) { const o = L[i]; if (o.s <= prz) continue; if (o.s - prz > 5.5) G.push([prz, o.s]); prz = o.s; } if (G.length && G[0][0] === b.s) moja = G.shift(); G.sort((x, y) => y[1] - y[0] - x[1] + x[0]); G.length = Math.min(G.length, 2); const kre = ([a, z]) => lin([pt(a + 1, -hw(a + 1)), pt(a + 1, hw(a + 1)), null, pt(z - 1, -hw(z - 1)), pt(z - 1, hw(z - 1))]); let dz = ''; for (const g of G) { const x = pt((g[0] + g[1]) / 2, hw(g[0]) + .6); if (!wEk(x)) continue; dz += kre(g); klad('dz' + G.indexOf(g), x[0] + 8, x[1] - 12, `${Math.round(g[1] - g[0])} m`); } this.sc.dz.setAttribute('d', dz);
    { const x = moja && pt(Math.min(moja[1], b.s + 60) / 2 + b.s / 2, hw(b.s) + .6); this.sc.dzm.setAttribute('d', moja ? kre(moja) : ''); if (wEk(x)) klad('moja', x[0] + 8, x[1] - 12, `dziura ${Math.round(moja[1] - b.s)} m`, 'dzm'); }
    // co czeka na drodze; za krawędzią kadru zostaje strzałka w tamtą stronę
    const dal = [], ws = wys.zw > wys.start + 20 ? wys.zw : this.T.j.wasko?.[0], co = []; if (ws > b.s - 6 && ws < b.s + 400) co.push([ws, 'zwężenie']); for (const r of wys.rampy || []) if (r.od > b.s - 4 && r.od < b.s + 260) { co.push([r.od, `rampa ${Math.round(r.sl * 100)}%`]); break; } co.sort((x, y) => x[0] - y[0]); let dZw = ''; if (co.length) { const [s, naz] = co[0], ile = Math.max(0, Math.round((s - b.s) / 5) * 5), x = pt(s, -hw(s) - .6), tr = ile ? `${naz} za ${ile} m` : naz; if (wEk(x) && s < b.s + 90) { const brz = z => { const P = []; for (let m = -10; m <= 14; m += 3) P.push(pt(s + m, z * hw(s + m))); return lin(P); }; dZw = lin([pt(s, -hw(s)), pt(s, hw(s))]) + (naz === 'zwężenie' ? brz(1) + brz(-1) : ''); klad('zw', x[0] - 130, x[1] - 14, tr, 'zw'); } else dal.push(tr); } this.sc.zw.setAttribute('d', dZw);
    const gr = wys.grupy || [], ja = gr.findIndex(g => g.id === wys.wGrupieGracza), prz1 = ja > 0 ? gr[ja - 1] : null; if (prz1) { const x = pt(prz1.s, 0, 2.2), tr = `${prz1.nazwa} +${roznica(Math.max(0, prz1.s - b.s) / Math.max(3, b.v))}`; if (wEk(x)) klad('gr', x[0] - 60, x[1] - 44, tr); else dal.unshift(tr); }
    if (dal.length) { let k = null; for (let m = 12; m < 150; m += 4) { const x = pt(b.s + m, 0); if (!wEk(x)) break; k = x; } if (k) klad('dal', k[0] - 55, Math.max(8, k[1] - 74), dal.join('<br>'), 'dal'); }
    // nazwani: własna drużyna i najbliżsi, razem najwyżej czterech
    const N = L.filter(o => o.r && o.s > b.s - 14 && o.s < b.s + 70).map(o => ({ id: o.r.id, r: o.r, s: o.s, off: o.off, v: o.v, w: Math.abs(o.s - b.s) - (o.r.pomocnik ? 25 : 0) })).sort((x, y) => x.w - y.w).slice(0, 4); N.unshift({ id: 'ty', r: { id: 'ty', gracz: true }, s: b.s, off: b.off, v: b.v }); const E = []; for (const n of N) { const x = pt(n.s, n.off, 1.9); if (x && x[0] > -20 && x[0] < w + 20 && x[1] > 0 && x[1] < h + 20) E.push(Object.assign(n, { x: x[0], y: x[1] })); } const zyje = new Set(E.map(e => e.id)); for (const [id, t] of this.tab) if (!zyje.has(id)) t.style.opacity = 0; E.sort((m, n) => n.y - m.y);
    const razem = gr.reduce((a, g) => a + (g.ile || 0), 0), pra = (pt(b.s, 1)?.[0] ?? 1) >= (pt(b.s, -1)?.[0] ?? 0) ? 1 : -1; let nic = ''; /* podpisy stoją na poboczu, żeby nie zasłaniać miejsca przed kołem */
    for (const l of E) { const ty = l.id === 'ty', t = this.znakT(l, ty), c = ty ? `${wys.pozycja || 1}. z ${razem || wys.tlum.n}` : `${l.s >= b.s ? '+' : '−'}${Math.abs(l.s - b.s).toFixed(0)} m`; if (t.c !== c) { t.children[3].textContent = t.c = c; t.sz = t.offsetWidth; } const pr = ty ? -1 : 1, kr = pt(l.s, pr * pra * (hw(l.s) + .7)) || [l.x, l.y], x = og(pr > 0 ? Math.max(kr[0], l.x + 20) + 18 : Math.min(kr[0], l.x - 20) - 18 - t.sz, 6, w - t.sz - 6); let y = l.y - 14; for (let n = 0; n < 12; n++) { const k = zaj.find(o => x < o.x + o.s + 4 && x + t.sz + 4 > o.x && y < o.y + o.w + 3 && y + 30 > o.y); if (!k) break; y = k.y - 31; } y = Math.max(6, y); zaj.push({ x, y, s: t.sz, w: 27 }); nic += lin([[l.x + pr * 9, l.y + 6], [pr > 0 ? x : x + t.sz, y + 13]]); const no = ty ? b.nogi : l.r.nogi; t.lastChild.style.setProperty('--w', og(no ?? 1, .03, 1).toFixed(2)); t.lastChild.className = no < .25 ? 'pusto' : ''; t.style.opacity = ile; t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; } this.sc.nic.setAttribute('d', nic);
    for (const [id, t] of this.zn) if (!zyw.has(id)) t.style.opacity = 0;
  }
  znakT(l, ty) { let t = this.tab.get(l.id); if (!t) { const o = osoba(l.r); t = document.createElement('div'); t.className = 't bok' + (ty ? ' ty' : ''); t.innerHTML = `<u style="background:${ty ? '#f7a8c4' : kolor(l.r.kolor)}"></u><b>${o.nr}</b><span>${ty ? '' : o.nazwisko}</span><i></i><s></s>`; if (ty) t.children[2].style.display = 'none'; this.el.append(t); this.tab.set(l.id, t); t.sz = t.offsetWidth; } return t; }
}
