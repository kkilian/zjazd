// Automat za kierownicą numeru 73 (Zaręba) w transmisji. Steruje tymi samymi klawiszami co gracz, tylko płynnie: skręt, hamulce, chowanie się, nogi.
// Jedzie jak zawodowiec, ale raz na wyścig podejmuje złą decyzję (blad). Bez grafiki i bez Math.random: to samo ziarno to ten sam przejazd.
import { G, wTlumie } from './fizyka.js';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, f) => a + (b - a) * f, kat = a => Math.atan2(Math.sin(a), Math.cos(a));

// Linia przejazdu: odsunięcie od osi, przy którym ścieżka ma najmniejszą krzywiznę (z zewnątrz, do wierzchołka, na zewnątrz). Raz na trasę, ok. 40 ms.
export function liniaPrzejazdu(dr, szczyt) {
  const N = dr.n, tor = new Float32Array(N), kt = new Float32Array(N), p = {}, h = 2, od = szczyt - 30, n = Math.floor((Math.min(N - 4, dr.meta + 120) - od) / h) + 1, k = new Float64Array(n), m = new Float64Array(n), e = new Float64Array(n).fill(0);
  for (let i = 0; i < n; i++) { dr.wez(od + i * h, p); k[i] = p.k; m[i] = Math.max(.3, p.hw - .95); } e[0] = e[1] = e[2] = 1;
  const J = (a, b) => { let c = 0; for (let i = Math.max(1, a); i <= Math.min(n - 2, b); i++) { const u = 1 - k[i] * e[i], e1 = (e[i + 1] - e[i - 1]) / (2 * h), e2 = (e[i + 1] - 2 * e[i] + e[i - 1]) / (h * h), k1 = (k[i + 1] - k[i - 1]) / (2 * h), g = u * u + e1 * e1, K = (u * (k[i] * u + e2) + e1 * (k1 * e[i] + 2 * k[i] * e1)) / (g * Math.sqrt(g)); c += K * K * Math.sqrt(g) * (u < .2 ? 50 : 1); } return c; };
  const kop = new Float64Array(40); for (const w of [16, 8, 4, 2, 1]) { const st = new Float64Array(n + 2).fill(.5); for (let q = 0; q < 12; q++) for (let c = 3, j = 0; c < n - 2; c += Math.max(1, w >> 1), j++) { if (st[j] < .004) continue;
    const a = Math.max(3, c - w + 1), b = Math.min(n - 2, c + w - 1), j0 = J(a - 1, b + 1); let ok = false; for (let i = a; i <= b; i++) kop[i - a] = e[i];
    for (const zn of [1, -1]) { for (let i = a; i <= b; i++) e[i] = clamp(kop[i - a] + zn * st[j] * (.5 + .5 * Math.cos((i - c) / w * Math.PI)), -m[i], m[i]); if (J(a - 1, b + 1) < j0 - 1e-9) { ok = true; break; } } if (ok) st[j] = Math.min(1, st[j] * 1.3); else { for (let i = a; i <= b; i++) e[i] = kop[i - a]; st[j] *= .5; } } }
  // pod górę jedzie się prawą stroną, w agrafce po zewnętrznej, bo tam jest łagodniej
  const g = new Float32Array(od + 40); for (let s = 0; s < g.length; s++) { dr.wez(s, p); g[s] = clamp(1.05 - p.k * 5, -(p.hw - .9), p.hw - .9); }
  for (let s = 0; s < N; s++) { const x = clamp((s - od) / h, 0, n - 1.001), i = Math.floor(x), dol = mix(e[i], e[i + 1], x - i); if (s >= od + 34) { tor[s] = dol; continue; } let c = 0, w = 0; for (let q = -9; q <= 9; q++) { const t = s + q; if (t >= 0 && t < g.length) { c += g[t]; w++; } } tor[s] = mix(c / w, dol, clamp((s - od - 4) / 30, 0, 1)); }
  // ścieżka na mapie wygładzona bez ścinania zakrętów (dwa razy, z oddaniem różnicy), z niej kierunek i krzywizna: kolarz jedzie jak po sznurku
  const wag = [], R = 9; for (let q = -R; q <= R; q++) wag.push(Math.exp(-q * q / (2 * 3.2 * 3.2)));
  const gl = a => { const o = new Float64Array(N); for (let s = 0; s < N; s++) { let c = 0, w = 0; for (let q = -R; q <= R; q++) { const j = s + q; if (j >= 0 && j < N) { c += a[j] * wag[q + R]; w += wag[q + R]; } } o[s] = c / w; } return o; }, rowno = a => { const g1 = gl(a), g2 = gl(a.map((x, i) => x - g1[i])); return g1.map((x, i) => x + g2[i]); };
  const X = new Float64Array(N), Z = new Float64Array(N); for (let s = 0; s < N; s++) { dr.punkt(Math.min(s, N - 2), tor[s], p); X[s] = p.px; Z[s] = p.pz; } const x = rowno(X), y = rowno(Z), kie = new Float32Array(N); let th = null, K = new Float64Array(N);
  for (let s = 0; s < N; s++) { const a = Math.max(0, s - 2), b = Math.min(N - 1, s + 2), h1 = Math.atan2(y[b] - y[a], x[b] - x[a]); th = th === null ? h1 : th + kat(h1 - th); kie[s] = th; dr.wez(Math.min(s, N - 2), p); tor[s] = clamp((x[s] - p.x) * -Math.sin(p.th) + (y[s] - p.z) * Math.cos(p.th), -(p.hw - .8), p.hw - .8); }
  for (let s = 2; s < N - 2; s++) K[s] = (kie[s + 2] - kie[s - 2]) / Math.max(1, Math.hypot(x[s + 2] - x[s - 2], y[s + 2] - y[s - 2])); K = gl(K).map((v, i) => .5 * v + .5 * K[i]); for (let s = 0; s < N; s++) kt[s] = K[s];
  return { tor, kt, kie };
}

export const BLEDY = ['wczesnie', 'tunel', 'zjazd', 'finisz'];
export class Autopilot {
  constructor(dr, { szczyt, meta, ziarno = 1, typ } = {}) { this.dr = dr; this.szczyt = szczyt; this.meta = meta || dr.meta; Object.assign(this, dr.linia ||= liniaPrzejazdu(dr, szczyt)); this.p = {}; this.q = {}; this.nowy(ziarno, typ); }
  los() { return (this.z = this.z * 16807 % 2147483647) / 2147483647; }
  ok(a, b) { return a + (b - a) * this.los(); }
  nowy(ziarno, typ) {
    this.dec = null; this.decNr = -1; this.wola = 'b'; this.decT = 0;
    this.z = 1 + (Math.abs(Math.floor(ziarno)) * 48271 + 11) % 2147483645; for (let i = 0; i < 4; i++) this.los();
    const sz = this.szczyt, me = this.meta, rodzaj = BLEDY[Math.floor(this.los() * 4)], id = typeof typ === 'string' ? typ : typ?.id;
    const s = { wczesnie: sz - this.ok(600, 690), tunel: sz - 290, zjazd: sz + this.ok(900, 1900), finisz: me - this.ok(640, 760) }[rodzaj];
    this.blad = { rodzaj, s: Math.round(s), bylo: false, koniec: false }; this.klasa = { goral: .965, wszechstronny: .975, zjazdowiec: .955 }[id] || .975; this.t = 0; this.dev = 0; this.vd = 0; this.ped = .5; this.chow = 0; this.wst = 0; this.wstT = this.ok(12, 20); this.stoje = 0; this.bieg = 0; this.str = 0; this.strT = 0; this.ham = 0; this.sks = 0; this.gotow = false; this.zach = 1; this.chT = 0;
    this.v = this.profil(5.9 * this.klasa ** 2, 3.3);
  }
  // automat przejmuje rower od gracza w połowie jazdy: zaczyna od tego, co zastał
  siadz(bike, we) { const i = clamp(Math.floor(bike.s), 0, this.dr.n - 2); this.dev = clamp(bike.off - this.tor[i], -2.5, 2.5); this.vd = clamp(bike.v * Math.sin(kat(bike.th - this.kie[i])), -1.3, 1.3); this.sks = we?.skret || 0; this.ped = we?.pedal ?? .5; this.ham = this.chow = this.bieg = 0; this.zach = 1; }
  // prędkość dozwolona w każdym metrze: zakręty z krzywizny linii, przed nimi równe hamowanie
  profil(ay, ham) { const N = this.dr.n, v = new Float32Array(N); let n = 30; for (let i = N - 1; i >= 0; i--) { const k = Math.abs(this.kt[i]); n = Math.min(Math.sqrt(ay / Math.max(k, .0025)), Math.sqrt(n * n + 2 * ham)); v[i] = n; } return v; }

  krok(dt, bike, wys, we) {
    this.t += dt; const dr = this.dr, s = bike.s, v = Math.max(bike.v, .5), pod = s < this.szczyt, p = dr.wez(s, this.p);
    we.skret = we.przod = we.tyl = we.pedal = 0; we.tuck = we.calosc = we.wstan = false; we.wprost = true; if (bike.upadek) return;
    if (!this.blad.bylo && s > this.blad.s) { this.blad.bylo = true; this.bT = this.t; wys?.zdarz?.('blad', this.blad.rodzaj, null, null, s); }
    if (wys?.peletonowy) return this.wPeletonie(dt, bike, wys, we, p, v);
    this.linia(dt, bike, wys, pod, p); this.steruj(bike, v, p, we); if (pod) this.podjazd(dt, bike, wys, we, p); else this.zjazd(dt, bike, wys, we, v);
  }
  // Akty 1 i 2: w peletonie jedzie tak, jak pojechałby na jego miejscu każdy zawodowiec (podpowiada to sam model grupy), a na pytania odpowiada z ziarna.
  wPeletonie(dt, bike, wys, we, p, v) {
    wys.radz = true; const R = wys.podp, A = wys.A, J = wys.J, T = bike.typ, D = wys.decyzja; if (!R) { we.pedal = .5; return; }
    if (D) this.dec = D; if (D && D.nr !== this.decNr) { this.decNr = D.nr; this.wola = this.los() < ({ zwezenie: .6, ucieczka: .25, atak: .5, kontra: .35, sartori: .3 }[D.id] ?? .4) && bike.nogi > .3 ? 'a' : 'b'; this.decT = 0; } if (D && D.wybor === null && this.wola === 'a') { this.decT += dt; if (D.id === 'sartori' && this.decT > 2) wys.pomoc(); }
    const rwie = this.wola === 'a' && this.dec && this.dec.wybor !== 'b' && this.dec.id !== 'sartori' && this.dec.id !== 'zwezenie' && this.dec.zostalo > 0 && this.decT > 1; A.rk[J] = this.dec?.id === 'zwezenie' && this.wola === 'a' ? 22 : wys.akt === 1 ? 38 : 9;
    const i = Math.min(this.dr.n - 2, Math.floor(bike.s)), kr = Math.min(p.hw, this.dr.wez(bike.s + 10, this.q2 ||= {}).hw) - .55, H = wys.pomocnik.ciagnie && wys.im.find(r => r.id === wys.w2), cel = clamp(H && H.s > bike.s + .8 && H.s < bike.s + 9 ? H.off : R.off, -kr, kr) - this.tor[i], a = clamp((cel - this.dev) * 3.2 - 3.4 * this.vd, -2.6, 2.6); this.vd = clamp(this.vd + a * dt, -1.1, 1.1); this.dev += this.vd * dt; this.steruj(bike, v, p, we);
    let f = R.p / Math.max(1, T.tempo / T.waga); if (rwie) f = 1.3; if (bike.pusto) f = Math.min(f, .95); const ped = f <= 1 ? f * .5 : .5 + (f - 1) / T.mocniej * .5; this.ped += (clamp(ped, 0, 1) - this.ped) * Math.min(1, dt * 5); we.pedal = clamp(this.ped, 0, 1); if (v > R.vl + .25) this.hamuj(bike, (v - R.vl) * 1.6, we);
    this.wstT -= dt; if (this.stoje > 0) { this.stoje -= dt; we.wstan = true; } else if (this.wstT <= 0 && p.spadek > .075) { this.stoje = this.ok(3.5, 6); this.wstT = this.stoje + this.ok(14, 24); }
  }
  // gdzie w poprzek: własna linia albo koło przed nosem; zmiany zawsze łagodne
  linia(dt, bike, wys, pod, p) {
    const s = bike.s, i = Math.min(this.dr.n - 2, Math.floor(s)), tl = wTlumie(this.dr, s + 6), kr = Math.min(p.hw - .7, tl ? tl - .55 : 9); let cel = 0, prz = null, d0 = 1e9; this.strT -= dt;
    if (wys) for (const o of wys.wsz) { const d = o.s - s; if (o === wys.ja || o === wys.w && wys.w.tryb !== 'ciagnie') continue; if (d > .4 && d < d0) { d0 = d; prz = o; } } this.prz = d0 < 60 ? prz : null; this.d = d0; const T = this.tor[i];
    if (prz && d0 < (pod ? 9 : 5 + bike.v * .35)) { const o0 = prz.off - this.tor[Math.min(this.dr.n - 2, Math.floor(prz.s))];
      if (this.mijam && (pod || Math.abs(this.kt[Math.min(this.dr.n - 1, i + 14)]) < .05)) { if (this.strT <= 0 || !this.str) { const L = prz.off + kr, P = kr - prz.off; this.str = (P >= L ? 1 : -1) * 1; this.strT = 2; } cel = clamp(prz.off + this.str * 1.15, -kr, kr) - T; }
      else { this.str = 0; cel = pod || d0 < 8 && Math.abs(this.kt[i]) < .05 ? o0 : o0 * .5; } } else if (this.strT <= 0) this.str = 0;
    // kto jedzie obok, ten zostaje obok
    if (wys) for (const o of wys.wsz) { if (o === wys.ja) continue; const d = o.s - s, b = bike.off - o.off; if (Math.abs(d) < 2.2 && Math.abs(b) < 1.1) { const g = o.off + (Math.sign(b) || 1) * .95; if (b > 0) cel = Math.max(cel, g - T); else cel = Math.min(cel, g - T); } }
    cel = clamp(T + cel, -kr, kr) - T; const w = pod ? 1.5 : 1.9, a = clamp((cel - this.dev) * w * w - 2 * w * this.vd, -2.2, 2.2); this.vd = clamp(this.vd + a * dt, -1.3, 1.3); this.dev += this.vd * dt;
  }
  // kierownica: krzywizna linii z wyprzedzeniem i łagodny powrót na nią, więc nic nie drga
  steruj(bike, v, p, we) {
    const s = clamp(bike.s, 2, this.dr.n - 6), v1 = Math.max(v, 2), wy = (a, x) => { const i = Math.min(this.dr.n - 3, Math.floor(x)); return mix(a[i], a[i + 1], x - i); }, L = clamp(v * .6, 3, 11);
    const e = clamp(bike.off - wy(this.tor, s) - this.dev, -1.6, 1.6), psi = kat(bike.th - wy(this.kie, s) - this.vd / v1), kap = wy(this.kt, s + v * .15 + .4) - e / (L * L) - 1.7 * psi / L;
    const fi = Math.atan(clamp(kap, -.29, .29) * Math.max(v * v, 5.2) / G), z = clamp(.16 + v * .075, .2, .832); this.sks += (clamp(fi / z, -1, 1) - this.sks) * .22; we.skret = this.sks;
  }
  hamuj(bike, a, we) { if (a <= .05) return; const x = clamp(a, 0, 6.2); we.przod = Math.min(.72, x * .68 / 7.8); we.tyl = Math.min(.5, x * .32 / 4.6); }

  podjazd(dt, bike, wys, we, p) {
    const s = bike.s, sz = this.szczyt, B = this.blad, d = this.d, prz = this.prz, tu = sz - 170, ng = bike.nogi; let cel = .5, calosc = false; this.mijam = false;
    const ucieka = B.rodzaj === 'wczesnie' && B.bylo && !B.koniec;
    if (ucieka) { // za wcześnie: rusza sam, daleko od premii, i jedzie, aż nogi się skończą
      const t = this.t - this.bT; this.mijam = true; if (t < 9 || bike.glebia > 0 && bike.glebia < .75) calosc = true; else cel = 1; if (bike.nogi <= 0 && t > 9 && !this.dno) { this.dno = true; } if (this.dno && bike.glebia < .7 && bike.bomba <= 0) calosc = true; if (bike.bomba > 0) { B.koniec = true; }
    } else if (prz && d > 3.4 && d < 45 && !(B.rodzaj === 'tunel' && B.bylo)) { // nie gubi koła, dopóki ma z czego
      const g = (d - 3.2) * .10 + (prz.v - bike.v) * .28; if (g > 0 && ng > .3) cel = clamp(.5 + g, .5, ng > .55 ? .95 : .75); this.mijam = prz.v < bike.v - .8 && d < 7 || prz.slaby && d < 7;
    }
    if (B.rodzaj === 'tunel' && B.bylo && s < tu + 60) cel = .46; // przesypia: siedzi z tyłu z pełnymi nogami
    else if (!ucieka && s > tu - 90 && ng > .12) { cel = Math.max(cel, B.rodzaj === 'wczesnie' ? .5 : .82); this.mijam ||= s < tu - 5; }
    // w telewizji to nie jest jego dzień: na czele nie pracuje i puszcza innych na koła, chyba że właśnie sam ucieka
    if (wys && !ucieka) { let q = -1e9; for (const r of wys.ry) q = Math.max(q, r.s); if (s > q - 2.5 && s > wys.start + 60) { cel = Math.min(cel, B.rodzaj === 'tunel' && B.bylo ? .36 : .43); this.mijam = false; } else if (B.rodzaj === 'tunel' && B.bylo) this.mijam = false; }
    if (bike.pusto) cel = Math.min(cel, .5); this.ped += (cel - this.ped) * Math.min(1, dt * 2.5); we.pedal = clamp(this.ped, 0, 1); we.calosc = calosc;
    // na stromym co jakiś czas wstaje, tylko dla odmiany mięśni
    this.wstT -= dt; if (this.stoje > 0) { this.stoje -= dt; we.wstan = true; } else if (this.wstT <= 0 && p.spadek > .075 && d > 2.6) { this.stoje = this.ok(3.5, 6); this.wstT = this.stoje + this.ok(14, 24); }
    if (prz && d < 2.6 && prz.v < bike.v - .3 && Math.abs(prz.off - bike.off) < .8) this.hamuj(bike, (bike.v - prz.v) * 1.5, we);
  }

  zjazd(dt, bike, wys, we, v) {
    const s = bike.s, N = this.dr.n - 1, B = this.blad, i = Math.min(N, Math.floor(s + v * .13)), me = this.meta, T = bike.typ, prz = this.prz, d = this.d; let vt = this.v[i];
    // Bez gracza numer 73 nie wygrywa: gdy prowadzi albo jest tuż za czołem, jedzie zachowawczo, a goniący dostają swoją szansę.
    if (wys) { let q = -1e9; for (const r of wys.ry) q = Math.max(q, r.t !== null ? 1e4 : r.s); const pr = s - q, kon = s > me - 1300; this.zach += ((pr > 0 ? (kon ? .7 : pr > 60 ? .8 : .87) : pr > -18 ? (kon ? .82 : .93) : pr > -45 ? (kon ? .9 : .97) : pr < -140 ? 1.04 : 1) - this.zach) * Math.min(1, dt * .8); vt *= this.zach; }
    // błąd na zjeździe: w kilku agrafkach z rzędu hamuje za wcześnie i za mocno
    const boi = B.rodzaj === 'zjazd' && B.bylo && s < B.s + 1150; if (boi) vt = Math.min(vt, this.v[Math.min(N, Math.floor(s + v * .13 + 14))]) * .84; else if (B.rodzaj === 'zjazd' && B.bylo) B.koniec = true;
    if (this.gotow) vt = Math.min(vt, this.v[Math.min(N, Math.floor(s + v * .9))]) * .94; // zaraz siada gracz: automat zostawia mu zapas
    // za kimś: wolniejszego mija na prostej, w agrafce trzyma odstęp
    let vk = 99; this.mijam = false; if (prz && prz.t === null || prz && prz.t !== undefined) { const bok = Math.abs(prz.off - bike.off), od = 2.6 + v * .16; if (d < 26 && prz.v < v + .5 && vt > prz.v + 1.5) this.mijam = true; if (d < 14 && bok < .85) vk = Math.max(0, prz.v + (d - od) * .75); }
    const cel = Math.min(vt, vk), jd = Math.min(N, i + 4), sp = (this.v[jd] ** 2 - this.v[i] ** 2) / (2 * Math.max(1, jd - i)), a0 = -G * Math.sin(Math.atan(bike.spadek)) - .5 * (T ? T.cda : .29) * v * v / (T ? T.waga : 80) - .05;
    const chce = v > cel - .35 ? a0 + (vk < vt ? 0 : Math.max(0, -sp)) + (v - cel) * 1.9 : 0; this.ham += (Math.max(0, chce) - this.ham) * Math.min(1, dt * (chce > this.ham ? 9 : 12)); if (this.ham > .25) this.hamuj(bike, this.ham, we);
    const luz = cel - v, prosto = Math.abs(bike.fi) < .3 && Math.abs(this.kt[Math.min(N, i + 6)]) < .06;
    // finisz: w wersji z błędem rusza o wiele za wcześnie i na ostatnich metrach nie ma czym jechać
    const fin = B.rodzaj === 'finisz' && B.bylo, kon = s > me - (B.rodzaj === 'finisz' ? 0 : 330); let ped = 0;
    if (luz > (this.bieg ? .4 : 1.3) && prosto && v < (T?.obroty || 14) + 1.5 && this.ham < .25) { this.bieg = 1; ped = this.zach < .95 && s > me - 700 ? (this.zach < .8 ? 0 : .5) : fin || kon ? 1 : bike.nogi > .45 ? .85 : .5; if (this.zach > .85 && (fin && bike.nogi > 0 || fin && bike.glebia > 0 && bike.glebia < .9)) we.calosc = v < (T?.obroty || 14) + 2; } else this.bieg = 0;
    this.ped += (ped - this.ped) * Math.min(1, dt * (ped ? 5 : 14)); we.pedal = this.ped > .05 ? this.ped : 0;
    // chowanie się: na prostej, spokojnie, nie na sekundę
    this.chT -= dt; const ch0 = this.chow; if (this.chT <= 0 || vt < v) this.chow = this.chow > 0 ? (luz < .5 || !prosto && Math.abs(bike.fi) > .36 ? 0 : 1) : luz > 1.6 && prosto && v > (T?.obroty || 14) + 1.5 ? 1 : 0; if (this.chow !== ch0) this.chT = 1.3; we.tuck = !!this.chow; if (we.tuck) we.pedal = 0;
  }
}
