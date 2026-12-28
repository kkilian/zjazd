// Automatyczny realizator transmisji: wybiera ujęcia jak przy prawdziwym wyścigu, sprawdza je, zanim wejdą na antenę, i prowadzi kamerę ręką operatora.
// Ujęcie to funkcja czasu i kolarza, więc przed cięciem można je „przejechać” na przewidywanym torze i odrzucić, gdy wchodzi w ziemię, w ludzi albo nic nie widać.
import * as THREE from 'three';
import { Gromada } from './gromada.js';
import { UJECIA_TLUMU, WAGI_TLUMU, LotWTlum } from './ujecia-tlum.js';
const { sin, cos, tan, atan, atan2, hypot, min, max, abs, sign, exp, floor, round, PI } = Math;
const clamp = (v, a, b) => min(b, max(a, v)), mix = (a, b, t) => a + (b - a) * t, gladko = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, kat = a => atan2(sin(a), cos(a)), RAD = PI / 180;
const fala = (t, z) => sin(t * 1.13 + z) * .5 + sin(t * 2.37 + z * 2.1) * .3 + sin(t * 4.1 + z * 3.7) * .2; // powolna niepewność ręki
const teraz = () => globalThis.performance?.now() || 0, WZROST = 1.78;

// ---------- co zasłania: ziemia plus mapa rzeczy, które na niej stoją (domy, mury, murki, markizy), pionowe tablice i ludzie ----------
export class Zaslony {
  constructor(T, { szczyt, meta, start, finisz = true } = {}) {
    if (!finisz) szczyt = meta = start = 0; /* na przełęczach w środku etapu nie ma bram */ const j = T.j, g = this.g = j.siatki[0], H = T.H[0], D = this.D = new Uint8Array(g.nx * g.nz), dr = this.dr = T.droga, p = {}; this.T = T; this.deski = []; this.plotki = [...(j.bariery || []).map(([st, a, b, d = 0]) => [st, a, b, .65 + d]), ...(j.plotki || []).map(([st, a, b]) => [st, a, b, .7]), ...meta ? [[1, meta - 120, meta + 26, .6], [-1, meta - 120, meta + 26, .6]] : []];
    const kom = (x, z, y) => { const a = round((x - g.x) / g.d), b = round((z - g.z) / g.d); if (a < 0 || b < 0 || a >= g.nx || b >= g.nz) return; const o = b * g.nx + a, h = (y - H[o]) * 10; if (h > D[o]) D[o] = min(255, h); };
    const obok = (s, st, o) => { dr.wez(s, p); const q = st * (p.hw + o); return [p.x - sin(p.th) * q, p.z + cos(p.th) * q, p.y + p.bank * st * p.hw]; };
    for (const [st, a, b, d0 = 0, d1 = d0] of j.mury || []) if (b < dr.n - 2) for (let s = a; s <= b; s += .6) { const [x, z, y] = obok(s, st, .82 + mix(d0, d1, (s - a) / (b - a || 1))); kom(x, z, y + .9); }
    for (const [st, a, b, W] of j.opor || []) if (b < dr.n - 2) for (let s = a; s <= b; s += .6) { const h = W[min(W.length - 1, floor(s - a))] || 0; for (const o of [.85, 1.35]) { const [x, z, y] = obok(s, st, o + .13 * h); kom(x, z, y + h); } }
    for (const w of j.sciany || []) for (let i = 0; i < w.p.length - 1; i++) { const a = w.p[i], b = w.p[i + 1], l = hypot(b[0] - a[0], b[1] - a[1]); for (let d = 0; d <= l; d += .5) { const t = d / (l || 1); kom(mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[3], b[3], t) + (w.m === 2 ? 1.1 : 0)); } }
    for (const [x, z, X, Z, y, nx, nz] of j.markizy || []) for (let t = 0; t <= 1; t += .1) for (const o of [.4, 1.2, 2]) kom(mix(x, X, t) + nx * o, mix(z, Z, t) + nz * o, y + 2.9);
    const dom = (P, gora) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const [x, z] of P) { a = min(a, x); b = max(b, x); c = min(c, z); d = max(d, z); } for (let z = floor(c) - 1; z <= d + 1; z++) for (let x = floor(a) - 1; x <= b + 1; x++) { let w = false, bl = 9; for (let i = 0, k = P.length - 1; i < P.length; k = i++) { const [xi, zi] = P[i], [xk, zk] = P[k], ex = xk - xi, ez = zk - zi, t = clamp(((x - xi) * ex + (z - zi) * ez) / (ex * ex + ez * ez + 1e-9), 0, 1); if (zi > z !== zk > z && x < ex * (z - zi) / ez + xi) w = !w; bl = min(bl, hypot(x - xi - ex * t, z - zi - ez * t)); } if (w || bl < .9) kom(x, z, gora); } };
    for (const b of j.bryly || []) { let y = -1e9; for (let i = 2; i < b.v.length; i += 3) y = max(y, b.v[i]); dom(Array.from({ length: b.nb }, (_, i) => [b.v[i * 3], b.v[i * 3 + 1]]), y); }
    for (const b of j.bud || []) dom(b.pkt, T.wys(...b.pkt[0]) + (b.h || 8));
    const deska = (s, off, pol, y0, y1, th) => { const q = dr.punkt(s, off, {}), t = th ?? q.th; this.deski.push([q.px + sin(t) * pol, q.pz - cos(t) * pol, q.px - sin(t) * pol, q.pz + cos(t) * pol, q.py + y0, q.py + y1]); };
    for (const s of [szczyt, meta, start && start + 9]) if (s) deska(s, 0, dr.wez(s, p).hw + .95, 3.95, 6.4); if (meta && meta - 1000 > (szczyt || 0)) { deska(meta - 1000, 0, dr.wez(meta - 1000, p).hw + .8, 5.3, 6.5); deska(meta - 1000, 0, 1.2, 3.4, 5.5); }
    if (j.mury && j.numery !== undefined) dr.agrafki.forEach((a, i) => { if (a > dr.meta || j.numery + i < 1) return; const w = sign(dr.wez(a, p).k), th = dr.wez(a - 15, p).th; for (const s of [a - 9, a - 3.5, a + 2, a - 14]) deska(s, -w * (dr.wez(s, p).hw + 1.4), .42, .8, 2.1, th); }); for (const [s, o] of j.szewrony || []) deska(s, o, .32, .8, 1.5, dr.wez(s - 14, p).th);
    if (T.d.drzewa?.length) this.sadz(T.d.drzewa);
  }
  // Las: mapa koron co 2 m, od spodu gałęzi do czubka (decymetry nad poziomem morza terenu). Liście zasłaniają, gdy promień idzie przez nie dłużej niż ok. półtora metra.
  sadz(D) {
    const g = this.g, d = 2, nx = Math.ceil(g.nx * g.d / d), nz = Math.ceil(g.nz * g.d / d), G = new Int16Array(nx * nz).fill(-32768), S = new Int16Array(nx * nz).fill(32767), y0 = g.mn, sur = !(D instanceof Float32Array); this.kor = { nx, nz, d, G, S, y0, x: g.x, z: g.z }; let hm = 0; const c = 8, px = Math.ceil(nx * d / c) + 1, pz = Math.ceil(nz * d / c) + 1, m0 = D.length / 4, pn = this.pn = { c, px, pz, gl: new Int32Array(px * pz).fill(-1), nast: new Int32Array(m0), X: new Float32Array(m0), Z: new Float32Array(m0), r: new Float32Array(m0) }; // osobno pnie: korony ich nie widzą
    for (let i = 0; i < D.length; i += 4) { const x = sur ? g.x + D[i] / 16 : D[i], z = sur ? g.z + D[i + 1] / 16 : D[i + 1], H = sur ? D[i + 2] / 200 : D[i + 2], q = D[i + 3], a = (x - g.x) / d, b = (z - g.z) / d; if (a < 2 || b < 2 || a >= nx - 2 || b >= nz - 2 || H < 1.5) continue; hm = max(hm, H); if (q < 3) { const k = i / 4, o = floor((z - g.z) / c) * px + floor((x - g.x) / c); pn.X[k] = x; pn.Z[k] = z; pn.r[k] = H * .0165; pn.nast[k] = pn.gl[o]; pn.gl[o] = k; }
      const R = q === 0 ? clamp(H * .13, 1.1, 3.3) : q === 1 ? clamp(H * .15, 1, 3.4) : q === 2 ? clamp(H * .24, 1.6, 5) : H * .5, od = q === 0 ? .14 : q === 1 ? .34 : q === 2 ? .34 : 0, y = this.T.wys(x, z) - y0, r = Math.ceil(R / d); for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) { const X = floor(a) + u, Z = floor(b) + v, m = hypot((X + .5 - a) * d, (Z + .5 - b) * d) / R; if (m > 1 && (u || v)) continue; const w = min(1, m), o = Z * nx + X, gora = (y + H * (q < 2 ? 1 - .8 * w : 1 - .35 * w * w)) * 10, dol = (y + H * od) * 10; if (gora > G[o]) G[o] = gora; if (dol < S[o]) S[o] = dol; } }
    this.kor.hm = hm;
  }
  korona(x, z, r = 0) { const k = this.kor; if (!k) return -1e9; let m = -32768; for (const [u, v] of r ? [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]] : [[0, 0]]) { const a = floor((x + u - k.x) / k.d), b = floor((z + v - k.z) / k.d); if (a >= 0 && b >= 0 && a < k.nx && b < k.nz) m = max(m, k.G[b * k.nx + a]); } return m === -32768 ? -1e9 : m / 10 + k.y0; }
  // jaką część szerokości kadru zajmują pnie stojące przed kamerą (kierunek `a`, pół kadru `pol`, nie dalej niż `zas` metrów); 9, gdy pień stoi dokładnie przed bohaterem
  pnie(x, z, a, pol, zas) {
    const p = this.pn; if (!p) return 0; const k = this.kor, a0 = max(0, floor((x - zas - k.x) / p.c)), a1 = min(p.px - 1, floor((x + zas - k.x) / p.c)), b0 = max(0, floor((z - zas - k.z) / p.c)), b1 = min(p.pz - 1, floor((z + zas - k.z) / p.c)); let ile = 0;
    for (let b = b0; b <= b1; b++) for (let u = a0; u <= a1; u++) for (let i = p.gl[b * p.px + u]; i >= 0; i = p.nast[i]) { const dx = p.X[i] - x, dz = p.Z[i] - z, d = hypot(dx, dz); if (d > zas) continue; const e = kat(atan2(dz, dx) - a), w = d < p.r[i] * 1.2 ? 1.5 : atan(p.r[i] / d); if (abs(e) < w) return 9; ile += max(0, min(e + w, pol) - max(e - w, -pol)); } return ile / pol / 2;
  }
  spodKorony(x, z) { const k = this.kor; if (!k) return 1e9; const a = floor((x - k.x) / k.d), b = floor((z - k.z) / k.d); if (a < 0 || b < 0 || a >= k.nx || b >= k.nz) return 1e9; const o = b * k.nx + a; return k.G[o] > -32768 ? k.S[o] / 10 + k.y0 : 1e9; } // najniższa gałąź
  wDrzewie(x, y, z) { const k = this.kor; if (!k) return false; const a = floor((x - k.x) / k.d), b = floor((z - k.z) / k.d); if (a < 0 || b < 0 || a >= k.nx || b >= k.nz) return false; const o = b * k.nx + a, h = (y - k.y0) * 10; return h > k.S[o] - 3 && h < k.G[o] + 3; }
  liscie(ax, ay, az, dx, dy, dz, L) { // ile metrów promień idzie przez korony
    const k = this.kor, { nx, nz, G, S } = k, ux = dx / L / k.d, uz = dz / L / k.d, uy = dy / L * 10, x0 = (ax - k.x) / k.d, z0 = (az - k.z) / k.d, h0 = (ay - k.y0) * 10; let ile = 0; for (let d = .4; d < L;) { const a = floor(x0 + ux * d), b = floor(z0 + uz * d); let kr = 1.1; if (a >= 0 && b >= 0 && a < nx && b < nz) { const o = b * nx + a, h = h0 + uy * d; if (h < G[o] && h > S[o]) { if ((ile += kr) > 1.7) return ile; } else if (h > G[o] + 400) kr = 4; } d += kr; } return ile;
  }
  // jaka część nieba jest odsłonięta nad drogą: 0 gęsty las, 1 łąka; co 8 m, liczone raz
  odkryte(s) { if (!this.kor) return 1; const T = this.ods ||= new Map(), i = round(s / 8); let w = T.get(i); if (w === undefined) { const q = this.dr.wez(clamp(i * 8, 1, this.dr.n - 3), {}); let n = 0; for (let a = 0; a < 8; a++) for (const e of [.7, 1.05]) { const f = q.th + a * PI / 4 + (e > 1 ? 0 : PI / 8), c = cos(e) * 60; if (this.czysto(q.x + cos(f) * c, q.y + 1.2 + sin(e) * 60, q.z + sin(f) * c, q.x, q.y + 1.2, q.z)) n++; } T.set(i, w = n / 16); } return w; }
  // wysokość wszystkiego, co stoi w tym miejscu
  gora(x, z) { const g = this.g, a = round((x - g.x) / g.d), b = round((z - g.z) / g.d), h = this.T.wys(x, z); return a < 0 || b < 0 || a >= g.nx || b >= g.nz ? h : h + this.D[b * g.nx + a] * .1; }
  wokol(x, z, r) { return max(this.gora(x, z), this.gora(x + r, z), this.gora(x - r, z), this.gora(x, z + r), this.gora(x, z - r)); }
  // promień od kamery do celu; ostatnie `kon` metrów się nie liczy (kolarz jedzie przy murku, a nie w nim)
  czysto(ax, ay, az, bx, by, bz, kon = 1.1) {
    const dx = bx - ax, dy = by - ay, dz = bz - az, L = hypot(dx, dy, dz), ko = L - kon; for (let d = .3; d < ko;) { const t = d / L, h = ay + dy * t - this.gora(ax + dx * t, az + dz * t); if (h < -.05) return false; d += clamp(h * .55, .55, 14); }
    for (const [x0, z0, x1, z1, y0, y1] of this.deski) { const ex = x1 - x0, ez = z1 - z0, w = dx * ez - dz * ex; if (abs(w) < 1e-6) continue; const t = ((x0 - ax) * ez - (z0 - az) * ex) / w; if (t <= 0 || t * L >= ko) continue; const u = ((x0 - ax) * dz - (z0 - az) * dx) / w; if (u < 0 || u > 1) continue; const y = ay + dy * t; if (y > y0 && y < y1) return false; } return !(this.kor && this.liscie(ax, ay, az, dx, dy, dz, ko) > 1.6);
  }
  // kto z tłumu stoi na drodze promienia; `gdzie(p)`: odległość od osi w chwili, o którą chodzi (w tunelu ludzie się rozstępują)
  ludzie(L, ax, ay, az, bx, by, bz, gdzie = null) {
    if (!L) return true; const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz, l = Math.sqrt(l2) || 1, x0 = min(ax, bx) - 2.5, x1 = max(ax, bx) + 2.5, z0 = min(az, bz) - 2.5, z1 = max(az, bz) + 2.5;
    for (const p of L) { let x = p.x, z = p.z; if (x < x0 || x > x1 || z < z0 || z > z1) continue; if (gdzie && p.tunel) { const q = this.dr.punkt(p.s, p.st * gdzie(p), this._q ||= {}); x = q.px; z = q.pz; } const t = ((x - ax) * dx + (z - az) * dz) / l2; if (t <= 0 || t * l > l - .8) continue; if (abs((x - ax) * dz - (z - az) * dx) / l < .3 && ay + (by - ay) * t < p.y + WZROST * p.skala) return false; } return true;
  }
  // ktoś z pobocza stoi tuż przed obiektywem, w kadrze
  naPierwszym(L, o, a, pol) { if (L) for (const p of L) { const x = p.x - o.x, z = p.z - o.z; if (abs(x) > 8 || abs(z) > 8) continue; const d = hypot(x, z); if (d < 8 && d > .5 && abs(kat(atan2(z, x) - a)) < pol) return true; } return false; }
  blisko(L, x, y, z, r, gdzie = null) { if (L) for (const p of L) { if (abs(p.x - x) > 5 || abs(p.z - z) > 5) continue; let X = p.x, Z = p.z; if (gdzie && p.tunel) { const q = this.dr.punkt(p.s, p.st * gdzie(p), this._q ||= {}); X = q.px; Z = q.pz; } if (hypot(X - x, Z - z) < r && y < p.y + 2.1) return true; } return false; }
}

// ---------- przewidywany tor kolarza: gdzie będzie za t sekund ----------
class Tor {
  constructor(dr, vb, szczyt, r) { // r: { s, off, v }
    const n = this.n = 61, h = this.h = .25, S = this.S = new Float32Array(n), O = this.O = new Float32Array(n), W = this.V = new Float32Array(n), q = {}; let { s, off, v } = r;
    for (let i = 0; i < n; i++) { S[i] = s; O[i] = off; W[i] = v; const sp = dr.wez(s, q).spadek, hw = q.hw, gr = vb[min(vb.length - 1, floor(s + 1))] * .86; if (sp < -.02 || s > szczyt) { v = v > gr ? max(gr, v - 5 * h) : min(gr, v + 1.3 * h); const c = clamp(dr.wez(s + 6 + v * .5, q).k * 16, -1, 1) * (hw - 1.1); off += (c - off) * h * .9; } s = min(dr.n - 3, s + v * h); }
  }
  daj(t, F) { const f = clamp(t / this.h, 0, this.n - 1.001), i = floor(f), u = f - i; F.s = mix(this.S[i], this.S[i + 1], u); F.off = mix(this.O[i], this.O[i + 1], u); F.v = mix(this.V[i], this.V[i + 1], u); return F; }
  kiedy(s) { if (s <= this.S[0]) return 0; for (let i = 1; i < this.n; i++) if (this.S[i] >= s) return (i - 1 + (s - this.S[i - 1]) / max(1e-3, this.S[i] - this.S[i - 1])) * this.h; return 99; }
}

const ID = r => r.gracz ? 'ty' : r.id;
// jak ważne jest zdarzenie i po ilu sekundach bieżącego ujęcia wolno dla niego ciąć
const WAGI = { gleba: [10, 1.4], atak: [9, 2.2], blad: [7, 1.8], kontra: [6, 3], szeroko: [6, 2], odciecie: [6, 2.6], bomba: [6, 2.6], styk: [5, 2.4], wyprzedzenie: [5, 3], finisz: [4, 4], zmiana_lidera: [4, 4], odpada: [4, 5], doskok: [4, 5], dziura: [2, 6], peleton: [2, 6] };
const RODZAJ = { motoPrzod: 'moto', zblizenie: 'moto', motoTyl: 'moto', motoBok: 'bok', heliBlisko: 'heli', heliSzeroko: 'heli', heliTlum: 'heli', statyw: 'statyw', przejazd: 'statyw', nisko: 'statyw', tunelNisko: 'statyw', tunelPrzod: 'moto', tunelTyl: 'moto', rowerTyl: 'rower', rowerPrzod: 'rower' };

export class Realizator {
  constructor(T, scena, o = {}) {
    Object.assign(this, { T, scena, dr: o.dr || T.droga, start: o.start || 0, szczyt: o.szczyt ?? 0, meta: o.meta ?? T.droga.meta, telefon: !!o.telefon, _kib: o.kib || null, zrodlo: o }); this.gromadny = o.gromadny ?? !!o.tr?.peleton; this.finisz = o.finisz ?? !this.gromadny; if (this.gromadny) this.gro = new Gromada(this.dr); /* akt z całym peletonem: inne ujęcia, bez premii i mety */ this.Z = new Zaslony(T, this); this.vb = o.wys?.vb || null; this.q = {}; this.q2 = {}; this.o = {}; this.F = {}; this.Fe = {}; this.kogo = [];
    this.poz = new THREE.Vector3(); this.cel = new THREE.Vector3(); this.slonce = new THREE.Vector3(1, 0, 0); // `slonce` podane do swiat.klatka zamiast kierunku roweru stawia cienie tam, gdzie patrzy kamera
    this.wynik = { id: '', rodzaj: 'heli', kto: 'ty', ciecie: false, t: 0, dl: 0 }; this.stat = { ujec: 0, prob: 0, odrz: {}, uciete: 0, zapas: 0, ms: 0, msMax: 0 }; this.asp = 1.78; this.limit = Infinity; this.wcz = 1.9; /* powtórka skraca ujęcia */ this.nowy(o.ziarno || 1);
  }
  get kib() { if (this._kib) return this._kib; const k = this.zrodlo.wys?.kib || globalThis.__gra?.kib; return k && (!k.T || k.T === this.T) ? this._kib = k : null; } // kibice z poprzedniej przełęczy to nie ci
  set kib(k) { this._kib = k; }
  nowy(ziarno = 1) { this.z = 1 + abs(floor(ziarno) * 48271 + 11) % 2147483645; for (let i = 0; i < 4; i++) this.los(); this.zeg = 0; this.poz_ = null; if (this.gro) this.gro.zMety = false; this.skok = true; this.hist = []; this.kolej = []; this.byla = {}; this.byl = {}; this.oddaj(); }
  oddaj() { this.szczelina(false); this.u = null; this.nowe = false; if (this.kam) { this.kam.near = .06; this.kam.updateProjectionMatrix(); this.kam = null; } } // koniec transmisji: tłum i obiektyw wracają do siebie
  los() { return (this.z = this.z * 16807 % 2147483647) / 2147483647; }
  ok(a, b) { return a + (b - a) * this.los(); }
  tasuj(w) { for (let i = w.length; --i > 0;) { const k = floor(this.los() * (i + 1)); [w[i], w[k]] = [w[k], w[i]]; } return w; }

  // ---------- wejścia ----------
  // wpis z dziennika wyścigu: atak tnie prawie od razu, reszta czeka, aż bieżące ujęcie wybrzmi
  zwolnij() { this.oddaj(); for (const k of ['T', 'scena', 'dr', 'Z', 'gro', '_kib', 'zrodlo', 'vb', 'Lb', 'kogo']) this[k] = null; }
  zdarzenie(z) { if (this.gromadny) return this.zdarzenieT(z); const w = WAGI[z.co]; if (!w) return; const kto = z.co === 'blad' ? 'ty' : z.co === 'peleton' ? 'peleton' : z.kto; if (!kto) return; this.kolej = this.kolej.filter(k => k.co !== z.co || k.kto !== kto); this.kolej.push({ co: z.co, kto, p: w[0], po: w[1], do: this.zeg + (w[0] > 5 ? 5 : 3.5) }); }
  // stany wszystkich na tę klatkę; gdy wyścig liczy się dopiero po kamerze, rywale są dociągani o jedną klatkę, inaczej długi obiektyw drży
  stany(wys, bike) {
    const L = this.kogo, ja = wys.ja, brak = ja && bike && !wys.powtorka ? bike.s - ja.s : 0, dk = abs(brak) > 1e-7 && bike.v > .5 ? clamp(brak / bike.v, 0, .06) : 0; let n = 0;
    for (const r of wys.wsz) { if (r.pomocnik && wys.pomocnik?.odpadl) continue; const o = L[n++] ||= {}; if (r.gracz && bike) { o.s = bike.s; o.off = bike.off; o.v = bike.upadek ? 0 : bike.v; o.fi = bike.fi; o.lezy = !!bike.upadek; } else { o.s = r.s + (r.v || 0) * dk; o.off = r.off + (r.vf || 0) * dk; o.v = r.v || 0; o.fi = r.fi || 0; o.lezy = false; } o.id = ID(r); o.r = r; o.gracz = !!r.gracz; o.pomocnik = !!r.pomocnik; o.atak = !!r.atak; o.t = r.t ?? null; }
    L.length = n; if (this.gro) { this.gromadny = !!wys.tlum; if (wys.tlum) this.gro.klatka(this.skok ? 0 : this.dtk ?? .016, wys.tlum, L, wys, this.skok); this.skok = false; } const P = wys.peloton; this.pel = P && P.sek < 90 && P.s > 24 ? { id: 'peleton', s: P.s - 7, off: 0, v: P.v || 5, fi: 0, sek: P.sek, zlapal: P.zlapal } : null; if (!this.vb) { this.vb = wys.vb; if (!this.vb) { this.vb = new Float32Array(this.dr.n); for (let i = 0; i < this.dr.n; i++) this.vb[i] = min(24, Math.sqrt(5.8 / max(abs(this.dr.wez(i, this.q).k), .004))); } }
  }
  znajdz(id) { if (this.gromadny) { const o = this.gro.zbior(id); if (o) return o; if (id?.[0] === 'k' && id[1] >= '0' && id[1] <= '9') return this.gro.jeden(+id.slice(1)); if (id === 'peleton') return this.gro.glowna; } else if (id === 'peleton') return this.pel; if (id === 'gracz') id = 'ty'; return this.kogo.find(o => o.id === id) || null; }
  // dopóki wyścig nie prowadzi dziennika, najważniejsze rzeczy widać po samych stanach
  sledz(wys) { if (wys.dziennik || wys.powtorka) return; const ty = this.znajdz('ty'); for (const o of this.kogo) { const b = this.byl[o.id] ||= {}; if (o.atak && !b.atak) this.zdarzenie({ co: 'atak', kto: o.id }); if (o.lezy && !b.lezy) this.zdarzenie({ co: 'gleba', kto: o.id }); if (o.r.postoj > 0 && !(b.postoj > 0)) this.zdarzenie({ co: 'szeroko', kto: o.id }); if (ty && o !== ty) { const d = o.s - ty.s; if (b.d * d < 0 && abs(d) < 3) this.zdarzenie({ co: 'wyprzedzenie', kto: d > 0 ? o.id : 'ty' }); b.d = d; } b.atak = o.atak; b.lezy = o.lezy; b.postoj = o.r.postoj; } }

  nowyTor(r) { return new Tor(this.dr, this.vb, this.szczyt, r); }

  // ---------- o kim jest ujęcie ----------
  lider() { let n = null; for (const o of this.kogo) if (!o.pomocnik && o.t === null && (!n || o.s > n.s)) n = o; return n; }
  kto() {
    const ty = this.znajdz('ty'), wid = o => o && (!ty || abs(o.s - ty.s) < 400); this.kolej = this.kolej.filter(k => k.do > this.zeg).sort((a, b) => b.p - a.p); this.powod = null;
    for (const k of this.kolej) { const o = this.znajdz(k.kto); if (!wid(o)) continue; this.kolej.splice(this.kolej.indexOf(k), 1); this.powod = k.co; return o; }
    const L = this.lider(), h = this.hist; if (!ty || ty.t !== null) return L || ty; if (h.length > 1 && h.slice(-2).every(x => x.kto !== 'ty')) return ty;
    if (this.pel && this.pel.sek > 3 && this.pel.sek < 45 && !this.pel.zlapal && this.zeg - (this.byla.peleton ?? -20) > 55 && h.length > 3 && this.szczyt - ty.s > 260 && this.los() < .6) { this.byla.peleton = this.zeg; return this.pel; }
    const x = this.los(); if (x < .52) return ty; if (x < .8 && wid(L)) return L; const bl = this.kogo.filter(o => !o.pomocnik && o !== ty && o.t === null && abs(o.s - ty.s) < 45); return bl.length ? bl[floor(this.los() * bl.length)] : ty;
  }
  // kto jedzie razem z nim: środek ważony odległością, więc zmienia się płynnie
  grupa(k, dt = 0) {
    if (this.gromadny) return this.grupaT(k, dt);
    const G = this.G ||= {}, u = dt ? 1 - exp(-dt * 1.4) : 1, d = (n, c) => { G[n] = dt ? G[n] + (c - G[n]) * u : c; }; if (k.id === 'peleton') { Object.assign(G, { ds: -3, of: 0, l: 9, p: 7, sr: -4, t: -16 }); return; }
    let w = 1, ds = 0, of = k.off, s = k.s; const L = this.kogo.filter(o => o !== k && abs(o.s - k.s) < 26).sort((x, y) => x.s - y.s); for (const o of L) { const x = o.s - k.s, m = exp(-((x / 7) ** 2)); w += m; ds += x * m; of += o.off * m; }
    for (const o of L) if (o.s > s && o.s - s < 8) s = o.s; const b = s - k.s; s = k.s; for (let i = L.length; i--;) if (L[i].s < s && s - L[i].s < 8) s = L[i].s; d('ds', ds / w); d('of', of / w); d('l', min(14, (b - s + k.s) / 2)); d('p', b); d('sr', clamp((b + s - k.s) / 2, -9, 9)); d('t', max(s - k.s, -6));
  }
  // chwila widziana przez ujęcie: kolarz, środek i połowa długości jego grupy, droga w tym miejscu
  opisz(F, ms) { const G = this.G, q = this.dr.punkt(F.s, F.off, this.q); F.x = q.px; F.y = q.py; F.z = q.pz; F.th = q.th; F.hw = q.hw; F.spadek = q.spadek; F.ms = ms ?? F.s; F.l = G.l; F.ps = F.ms + G.p; F.ts = F.ms + G.t; let g = this.dr.punkt(F.s + G.ds, (F.off + G.of) / 2, this.q); F.gx = g.px; F.gy = g.py; F.gz = g.pz; g = this.dr.punkt(F.s + G.sr, G.of, this.q); F.mx = g.px; F.my = g.py; F.mz = g.pz; return F; }

  // ---------- katalog ujęć ----------
  // Każda metoda zwraca kandydatów { id, rodzaj, dl, poza(t, F, o), ... }; poza wpisuje kamerę (x, y, z), cel (cx, cy, cz) i wysokość kadru w metrach (E).
  naDrodze(o, s, off, h) { const q = this.dr.punkt(clamp(s, 1, this.dr.n - 3), off, this.q2); o.x = q.px; o.y = q.py + h; o.z = q.pz; }
  naCel(o, F, w, h) { o.cx = mix(F.x, F.gx, w); o.cy = mix(F.y, F.gy, w) + h; o.cz = mix(F.z, F.gz, w); }
  naSrodek(o, F, w, h) { o.cx = mix(F.x, F.mx, w); o.cy = mix(F.y, F.my, w) + h; o.cz = mix(F.z, F.mz, w); } // helikopter widzi całą grupę, nie jednego z niej
  naCzolo(o, F, w, h) { const p = this.dr.punkt(F.s + clamp(F.ps - F.ms, 0, 5) * w, F.off, this.q2); o.cx = p.px; o.cy = p.py + h; o.cz = p.pz; } // z przodu ostrość jest na pierwszych, reszta ciągnie się za nimi
  dalej(o, s, h, w) { const p = this.dr.wez(s, this.q2); o.cx = mix(o.cx, p.x, w); o.cy = mix(o.cy, p.y + h, w); o.cz = mix(o.cz, p.z, w); }
  motoPrzod(C, E = 0) { // przed grupą, patrzy wstecz długim obiektywem
    const zjazd = C.F.s > this.szczyt, D = zjazd ? this.ok(15, 22) : this.ok(9.5, 15), e = E || clamp(2.75 + C.F.l * .2, 2.9, 4.1) * (zjazd ? 1.15 : 1), nad = this.ok(-1.5, 2.5), z = this.ok(0, 9), bl = !!E; return [.6, -.6, 1.6, -1.6].map(b => ({ id: bl ? 'zblizenie' : 'moto-przod', rodzaj: 'moto', dl: bl ? this.ok(6, 10) : this.ok(9, 17), w: 5, drg: 1, fmin: 5, fmax: 30, near: .5, bonus: abs(b) > 1 ? 1 : .95, poza: (t, F, o) => { this.naDrodze(o, F.ps + D + nad * gladko(0, 12, t), clamp(b + fala(t * .5, z) * .2, -F.hw + .5, F.hw - .5), 1.42 + .08 * fala(t * .7, z)); this.naCzolo(o, F, bl || this.limit < 99 ? 0 : .7, bl ? 1.2 : .98); o.E = e * (1 - .12 * gladko(1, 10, t)); } }));
  }
  motoBok(C) { // jedzie obok i powoli przesuwa się wzdłuż grupy
    const zjazd = C.F.s > this.szczyt; return [1, -1].flatMap(st => [[-1.2, 3], [3.4, .8]].map(([a, b]) => ({ id: 'moto-bok', rodzaj: 'bok', dl: this.ok(6, 9), w: 6, drg: .8, fmin: 16, fmax: 46, near: .15, bonus: st * C.F.off < 0 ? 1.1 : .6, poza: (t, F, o) => { const of = st * (F.hw - (zjazd ? .5 : .2)); this.naDrodze(o, F.ms + mix(a, b, gladko(0, 6.5, t)), of, 1.28); if (abs(of - F.off) < 2.4) o.zle = 'ciasno'; this.naCel(o, F, .18, 1); o.E = zjazd ? 3.1 : 2.75; } })));
  }
  motoTyl(C) { // za kolarzem: widać linię i to, co przed nim
    const zjazd = C.F.s > this.szczyt, D = zjazd ? this.ok(7.5, 9.5) : this.ok(6.5, 9), z = this.ok(0, 9); return [-.9, .9, 0].map(b => ({ id: 'moto-tyl', rodzaj: 'moto', dl: this.ok(7, 13), w: 5, drg: .9, fmin: 14, fmax: 42, near: .2, poza: (t, F, o) => { this.naDrodze(o, min(F.ms - D, F.ts - 4.6) + 1.5 * gladko(0, 5, t), clamp(F.off * .4 + b, -F.hw + .5, F.hw - .5), 1.95 + .06 * fala(t * .6, z)); this.naCel(o, F, 0, .95); this.dalej(o, F.s + 5, .8, .22); o.E = zjazd ? 3.9 : 3.3; } }));
  }
  heliBlisko(C) { // z powietrza, ale blisko: grupa i droga pod nią
    const pel = C.k.id === 'peleton', w = [], e = pel ? 17 : clamp(7.5 + C.F.l * 1.05, 8.5, 17); for (const a of [14, -14, 38, -38, 62, -62, 166, -140]) for (const [R, H] of [[62, 25], [58, 32], [80, 38], [46, 40]]) { const om = (this.los() < .5 ? -1 : 1) * this.ok(.012, .03), az = C.F.th + a * RAD, z = this.ok(0, 9); w.push({ id: pel ? 'heli-peleton' : 'heli-blisko', rodzaj: 'heli', dl: this.ok(8, 13), w: 2.4, drg: .06, fmin: 6, fmax: 34, near: 3, luz: 12, heli: true, bonus: this.wSloncu(az) * (abs(a) < 90 ? 1.1 : .9) * (H > 38 ? .55 : 1), poza: (t, F, o) => { const u = az + om * t; o.x = F.hx + cos(u) * R + fala(t * .2, z); o.z = F.hz + sin(u) * R + fala(t * .23, z + 3); o.y = F.hy + H - t * .4; this.naSrodek(o, F, .85, .7); o.E = e * (this.limit < 99 ? mix(.95, .75, gladko(0, 5, t)) : mix(1.6, .88, gladko(.5, 8, t))); } }); } return this.tasuj(w);
  }
  heliSzeroko(C) { // góra, serpentyny, powolne krążenie, na końcu dojazd na grupę
    const w = [], F = { ...C.F }, dl = this.ok(9, 12); for (let i = 0; i < 12; i++) for (const [R, H] of [[120, 48], [170, 75], [240, 95], [200, 45]]) { const az = (i + this.los() * .6) / 12 * 2 * PI, x = F.gx + cos(az) * R, z = F.gz + sin(az) * R, y = F.gy + H; if (y < this.Z.wokol(x, z, 6) + 24 || !this.Z.czysto(x, y, z, F.gx, F.gy + 1.5, F.gz, 3)) continue; const n = this.panorama(x, y, z, F, 46 * RAD); w.push({ az, R, H, om: (this.los() < .5 ? -1 : 1) * this.ok(.012, .02), n, b: (.25 + n.ile) * this.wSloncu(az) * (n.niebo ? 1.25 : .9) }); }
    return w.sort((a, b) => b.b - a.b).slice(0, 5).map(k => { const z = this.ok(0, 9), n = k.n, x0 = F.gx, y0 = F.gy, z0 = F.gz, E0 = 2 * hypot(k.R, k.H) * tan(23 * RAD); return { id: 'heli-szeroko', rodzaj: 'heli', dl, w: 1.7, drg: .05, fmin: 5, fmax: 52, near: 5, luz: 16, heli: true, wf: 1.6, szer: true, poza: (t, F, o) => { const u = k.az + k.om * t, m = gladko(dl * .16, dl * .96, t); o.x = F.hx + cos(u) * k.R + fala(t * .15, z); o.z = F.hz + sin(u) * k.R; o.y = F.hy + k.H - t * .5; this.naSrodek(o, F, .8, .5); o.cx = mix(n.x + F.hx - x0, o.cx, m); o.cy = mix(n.y + F.hy - y0, o.cy, m); o.cz = mix(n.z + F.hz - z0, o.cz, m); /* kadr płynie razem z grupą, więc nie ucieka z niego */ o.E = E0 * (clamp(13 + F.l, 14, 24) / E0) ** m; } }; });
  }
  // ile drogi widać z tego miejsca i gdzie wycelować, żeby w kadrze była i grupa, i serpentyny
  panorama(x, y, z, F, fov) {
    const P = []; let ile = 0, a = 0, n = 0; for (let s = max(4, F.s - 260); s < min(this.dr.n - 4, F.s + 700); s += 32) { const p = this.dr.wez(s, this.q); if (this.Z.czysto(x, y, z, p.x, p.y + .6, p.z, 2)) P.push([p.x, p.y, p.z]); } const d = hypot(F.gx - x, F.gz - z), g = atan2(F.gz - z, F.gx - x), tv = tan(fov / 2), th = this.asp < 1 ? tv * this.asp * 1.8 : tv * 1.6, lim = atan(th);
    for (const p of P) { const u = kat(atan2(p[2] - z, p[0] - x) - g); if (abs(u) < lim * 1.5) { a += u; n++; } } a = clamp(a / (n || 1), -lim * .62, lim * .62); const pt = min(atan2(F.gy - y, d) + atan(tv) * .5, -7 * RAD); for (const p of P) if (abs(tan(kat(atan2(p[2] - z, p[0] - x) - g - a))) < th && abs(tan(atan2(p[1] - y, hypot(p[0] - x, p[2] - z)) - pt)) < tv) ile++; return { ile: ile / 28, niebo: pt + fov / 2 > .02, x: x + cos(g + a) * d, y: y + tan(pt) * d, z: z + sin(g + a) * d };
  }
  wSloncu(az) { const s = this.T.sun, l = hypot(s.x, s.z) || 1; return 1 + .28 * (cos(az) * s.x + sin(az) * s.z) / l; } // kamera od strony słońca nie patrzy w cień
  stoi(id, rodzaj, x, y, z, dl, o) { return { id, rodzaj, dl, w: 4.6, wf: 2.1, drg: .2, fmin: 5, fmax: 50, near: .25, stoi: true, min: .72, poza: (t, F, q) => { q.x = x; q.y = y; q.z = z; this.naCel(q, F, o.gl ?? .3, .95); q.E = o.E * (1 + .05 * F.l); }, ...o }; }
  tablice(x, z) { let n = 0; for (const d of this.Z.deski) if (hypot((d[0] + d[2]) / 2 - x, (d[1] + d[3]) / 2 - z) < 9 && d[5] - d[4] < 1.6) n++; return n ? .55 : 1; } // plecy znaków tuż przed obiektywem psują kadr
  naInnej(x, z, s0) { const d = this.dr.d; for (let i = max(0, floor(s0) - 700); i < min(this.dr.n, s0 + 700); i++) { const D = hypot(d[i * 7] - x, d[i * 7 + 2] - z); if (D < d[i * 7 + 5] + 1) return true; if (D > 40) i += floor(D - 38); } return false; }
  statyw(C) { // na trzech nogach przy agrafce: czeka, panoramuje, odprowadza
    const { tor } = C, w = [], a = this.dr.agrafki.find(x => { const t = tor.kiedy(x); return t > this.wcz && t < 6.2; }); if (a === undefined || a === this.byla.agrafka) return w; const st = sign(this.dr.wez(a, this.q).k) || 1, dl = clamp(tor.kiedy(a) + 2.8, 4.6, 9), E = this.ok(4.4, 5.6);
    for (const [ds, o] of [[0, 2.4], [-7, 3], [8, 3], [0, 5.5], [-14, 4.5], [15, 4.5], [22, 3.2], [0, 9], [26, 6]]) for (const [zn, h] of [[-1, 1.75], [-1, 3.2], [1, 2.6]]) { const q = this.dr.punkt(a + ds, zn * st * (this.dr.wez(a + ds, this.q).hw + o), {}), x = q.px, z = q.pz, gr = this.Z.wokol(x, z, .5), y = max(gr, q.py - 1.5) + h; if (y > q.py + 9 || gr > q.py + 5 || this.naInnej(x, z, a)) continue; w.push(this.stoi('statyw', 'statyw', x, y, z, dl, { E, gl: .5, bonus: (zn < 0 ? 1.15 : .85) * (o < 6 ? 1.1 : 1) * this.tablice(x, z), agrafka: a })); } return this.tasuj(w);
  }
  przejazd(C) { // przy prostej: długo nadjeżdżają, panorama, plecy
    const { tor } = C, w = [], s = tor.daj(this.ok(3.4, 4.4), {}).s, zjazd = s > this.szczyt; for (const st of [1, -1]) for (const [ds, o, h] of [[0, 1.6, 1.4], [6, 2.4, 1.7], [-5, 1.9, 1.5], [10, 3.6, 2.4]]) { const q = this.dr.punkt(s + ds, st * (this.dr.wez(s + ds, this.q).hw + o), {}), y = max(this.Z.wokol(q.px, q.pz, .4), q.py - .6) + h; if (y > q.py + 5) continue; w.push(this.stoi('przejazd', 'statyw', q.px, y, q.pz, tor.kiedy(s + ds) + (zjazd ? 1.6 : 2.2), { E: 3.7, szybko: true, bonus: .95 * this.tablice(q.px, q.pz), w: 6 })); } return this.tasuj(w);
  }
  nisko(C) { // przy samym asfalcie
    const { tor } = C, tP = this.ok(2.8, 3.4), s = tor.daj(tP, {}).s; return [1, -1].map(st => { const q = this.dr.punkt(s, st * (this.dr.wez(s, this.q).hw - .1), {}); return this.stoi('nisko', 'statyw', q.px, q.py + .34, q.pz, tP + .8, { E: 2.6, fmax: 58, near: .06, szybko: true, w: 7, gl: .15, luz: .2, bonus: st * C.F.off < 0 ? 1 : .8 }); });
  }
  // tunel kibiców: nad głowami tyłem do jazdy, zza pleców i nisko w szczelinie, w którą zaraz wjadą
  wTunelu(s, a, b) { return !!this.dr.tlum?.some(q => s > q.od + a && s < q.do + b); }
  tunelPrzod() { const D = this.ok(9.5, 13), h = this.ok(3.05, 3.5), z = this.ok(0, 9), E = this.ok(3.7, 4.5); return [0, .5, -.5].map(b => ({ id: 'tunel-przod', rodzaj: 'moto', dl: this.ok(8, 13), w: 5.5, drg: 1.1, fmin: 12, fmax: 30, near: .3, min: .7, nad: true, poza: (t, F, o) => { this.naDrodze(o, F.ps + D - 1.2 * gladko(0, 5, t), b, h + .08 * fala(t * .8, z)); this.naCzolo(o, F, .75, 1); o.E = E; } })); }
  tunelTyl() { const D = this.ok(3.8, 4.8), z = this.ok(0, 9); return [0, .35, -.35].map(b => ({ id: 'tunel-tyl', rodzaj: 'moto', dl: this.ok(6, 9), w: 5.5, drg: 1.1, fmin: 24, fmax: 46, near: .15, min: .6, nad: true, poza: (t, F, o) => { this.naDrodze(o, F.ms - D, F.off * .5 + b, 2.75 + .06 * fala(t, z)); this.naCel(o, F, 0, 1.15); this.dalej(o, F.s + 6, 1.2, .3); o.E = 3.7; } })); }
  tunelNisko(C) { const { tor } = C, tP = this.ok(3, 3.6), s = tor.daj(tP, {}).s; if (!this.wTunelu(s, 5, -6)) return []; return [1, -1].map(st => { const q = this.dr.punkt(s, st * 1.95, {}); return this.stoi('tunel-nisko', 'statyw', q.px, q.py + .5, q.pz, tP + .7, { E: 2.9, fmax: 60, near: .06, szybko: true, w: 7, gl: .1, luz: .2, min: .28, szczelina: [s - 11, s + 2.2, st], bonus: st * C.F.off < 0 ? 1 : .85 }); }); }
  heliTlum(C) { const w = []; for (const a of [30, -30, 150, -150, 80, -80]) for (const [R, H] of [[34, 30], [48, 40], [26, 42]]) { const az = C.F.th + a * RAD, om = this.ok(-.035, .035); w.push({ id: 'heli-tlum', rodzaj: 'heli', dl: this.ok(6, 9), w: 2.6, drg: .06, fmin: 8, fmax: 40, near: 3, luz: 9, heli: true, bonus: this.wSloncu(az), poza: (t, F, o) => { const u = az + om * t; o.x = F.hx + cos(u) * R; o.z = F.hz + sin(u) * R; o.y = F.hy + H; this.naSrodek(o, F, .6, .7); o.E = mix(15, 11, gladko(.4, 4.5, t)); } }); } return this.tasuj(w); }
  // żuraw za linią: czeka nisko, podnosi się, gdy wpadają
  zuraw(C, s0, id) { const tL = C.tor.kiedy(s0); return [[17, 1.8, 2.9, 4.4, 5], [13, 2, 3.2, 4.8, 5.2], [20, 2.2, 3, 4.8, 5.2], [17, -1.6, 2.9, 4.4, 5], [10, .8, 3.3, 4.8, 5.4], [13, -2, 3.2, 4.8, 5.4]].map(([d, b, h0, h1, E]) => { const hw = this.dr.wez(s0 + d, this.q).hw, q = this.dr.punkt(s0 + d, clamp(b, -hw + .4, hw - .4), {}); return this.stoi(id, 'zuraw', q.px, 0, q.pz, min(9.5, tL + 1.6), { linia: s0, w: 4, near: .3, min: .7, od: tL - 1.9, nad: true, luz: 1.5, fmax: 44, bonus: abs(b) < 1.9 ? 1 : .97, poza: (t, F, o) => { o.x = q.px; o.z = q.pz; o.y = q.py + mix(h0, h1, gladko(tL - 2.4, tL + 1.8, t)); this.naLinie(o, F, s0, d); o.E = E * mix(1.25, 1, gladko(0, tL, t)); } }); }); }
  naLinie(o, F, s0, d) { const p = this.dr.punkt(clamp(F.s, s0 - 28, s0 + d - 8), F.off * .6, this.q2); o.cx = p.px; o.cy = p.py + 1.05; o.cz = p.pz; } // kamera przy kresce czeka na nich i nie obraca się za tymi, którzy już przejechali
  metaBok(C) { const s0 = this.meta, tL = C.tor.kiedy(s0); return [1, -1].flatMap(st => [[7, 0, 2.5], [10, .1, 2.9], [4, 0, 2.4]].map(([d, o, h]) => { const q = this.dr.punkt(s0 + d, st * (this.dr.wez(s0 + d, this.q).hw + o), {}); return this.stoi('meta-linia', 'zuraw', q.px, q.py + h, q.pz, tL + 1.4, { linia: s0, E: 4, min: .6, od: tL - 1.9, nad: true, luz: .8, fmax: 48, poza: (t, F, o) => { o.x = q.px; o.y = q.py + h; o.z = q.pz; this.naLinie(o, F, s0, d + 3); o.E = 4.2; } }); })); }
  // na rowerze: spod siodła wstecz i znad kierownicy do przodu
  rowerTyl(C) { return this.kogo.some(o => o !== C.k && C.k.s - o.s > 2.2 && C.k.s - o.s < 11) ? [{ id: 'rower-tyl', rodzaj: 'rower', dl: this.ok(3.6, 4.8), w: 14, drg: 1.2, fmin: 40, fmax: 64, near: .05, rower: true, poza: (t, F, o) => this.zRoweru(o, F, -.9, .8, -8, .75, 5.4) }] : []; }
  rowerPrzod(C) { return C.F.s > this.szczyt || this.kogo.some(o => o !== C.k && o.s - C.k.s > 2.2 && o.s - C.k.s < 13) ? [{ id: 'rower-przod', rodzaj: 'rower', dl: this.ok(3.8, 5), w: 14, drg: 1.2, fmin: 40, fmax: 66, near: .05, rower: true, poza: (t, F, o) => this.zRoweru(o, F, .92, 1.06, 10, .9, 7) }] : []; }
  zRoweru(o, F, d, h, dal, hc, E) { const c = cos(F.th), s = sin(F.th), fi = F.fi || 0; o.x = F.x + c * d - s * sin(fi) * h; o.z = F.z + s * d + c * sin(fi) * h; o.y = F.y + h * cos(fi) + F.spadek * d; const p = this.dr.wez(F.s + dal, this.q2), k = F.off * .7; o.cx = p.x - sin(p.th) * k; o.cy = p.y + hc; o.cz = p.z + cos(p.th) * k; o.E = E; o.rol = -fi * .85; }

  // ---------- próba na sucho ----------
  chwila(u, C, t) { const F = this.Fe, o = this.o; C.tor.daj(t, F); this.opisz(F); F.hx = F.gx; F.hy = F.gy; F.hz = F.gz; F.fi = 0; o.zle = null; o.rol = 0; u.poza(t, F, o); return o; }
  // jedzie ujęciem po przewidywanym torze; zwraca jakość 0..1 albo 0 i zapisuje powód odrzucenia. Gdy psuje się dopiero po dobrych kilku sekundach, skraca ujęcie do dobrej części.
  ocen(u, C) {
    const n = u.szybko ? 13 : max(9, Math.ceil(u.dl / (u.stoi ? .45 : .8)) + 1), dl = u.dl, F = this.Fe, Z = this.Z, L = this.Lb, S = this.stat, gdzie = p => this.rozstep(p, C, F.s), mn = u.stoi || u.rower || this.limit < 99 ? 99 : 5.5; let wid = 0, tlok = 0, a0 = 0, b0 = 0, t0 = 0, i = 0, zle = null, t = 0, slepy = 0; S.prob++;
    for (; i < n; i++) {
      t = dl * i / (n - 1); const o = this.chwila(u, C, t); if (o.zle) { zle = o.zle; break; } const dx = o.cx - o.x, dy = o.cy - o.y, dz = o.cz - o.z, d = hypot(dx, dy, dz), f = clamp(2 * atan(o.E / 2 / d), u.fmin * RAD, u.fmax * RAD); if (u.rower) continue;
      if (o.y < Z.wokol(o.x, o.z, u.heli ? 5 : .35) + (u.luz ?? .55)) { zle = 'ziemia'; break; } if (!u.heli) { if (this.wPlotku(o, F.s)) { zle = 'barierka'; break; } if (!u.szczelina && Z.blisko(L, o.x, o.y, o.z, u.stoi ? 1.1 : .8, gdzie)) { zle = 'ludzie'; break; } }
      for (const r of this.kogo) { const s = F.s + (r === C.k ? 0 : r.s - C.k.s); if (abs(s - F.s) > 60) continue; const q = this.dr.punkt(s, r === C.k ? F.off : r.off, this.q2), l = hypot(q.px - o.x, q.py + .9 - o.y, q.pz - o.z); if (l < (u.szybko ? 1 : u.rodzaj === 'bok' ? 1.9 : 1.55)) { zle = 'kolarz'; break; } if (r !== C.k && !u.szybko && (u.id !== 'moto-przod' || this.limit < 99) && l < d * (this.limit < 99 ? .9 : .55) && ((q.px - o.x) * dx + (q.pz - o.z) * dz) / l / d > cos(f * 1.1)) tlok += 1 / n; } if (zle) break;
      const a = atan2(dz, dx), b = atan2(dy, hypot(dx, dz)); if (i && hypot(kat(a - a0), b - b0) / (t - t0) / (f * 1.78) > (u.szybko ? 2.6 : u.stoi ? 1.3 : .75)) { zle = 'szarpie'; break; } a0 = a; b0 = b; t0 = t;
      if (!u.heli && !u.szczelina && !u.nad && Z.naPierwszym(L, o, a, f * .89)) tlok += 1.4 / n; if (t < u.od) { wid++; continue; } let w = 0; if (d < (u.heli ? 420 : 95)) for (const h of [1.45, .85]) if (Z.czysto(o.x, o.y, o.z, F.x, F.y + h, F.z) && (u.szer || Z.ludzie(L, o.x, o.y, o.z, F.x, F.y + h, F.z, gdzie))) w += .5; slepy = w < .5 ? slepy + dl / (n - 1) : 0; if (slepy && !u.szczelina && (!i || t > mn || slepy > .6)) { zle = 'zaslona'; break; } wid += w; // na żywo pół sekundy zasłonięcia kończy ujęcie
    }
    if (zle) { if (t < mn) { S.odrz[zle] = (S.odrz[zle] || 0) + 1; S.lista?.push(`${this.zeg.toFixed(1)} ${u.id} ${zle}`); return 0; } u.dl = max(mn - .6, t - dl / (n - 1)); S.skr = (S.skr || 0) + 1; } if (u.rower) return .9;
    wid /= i; if (wid < (u.min ?? .85)) { S.odrz.zaslona = (S.odrz.zaslona || 0) + 1; S.lista?.push(`${this.zeg.toFixed(1)} ${u.id} zaslona`); return 0; } return wid * (1 - .45 * min(1, tlok)) * (zle ? .8 + .02 * min(10, u.dl) : 1);
  }
  wPlotku(o, s0) { const q = this.q2; for (const [st, a, b, d] of this.Z.plotki) { if (s0 < a - 70 || s0 > b + 70) continue; let bl = 9, bs = 0; const co = s => { this.dr.wez(s, q); return this.dr.punkt(s, st * (q.hw + d), q); }; for (let s = max(a, s0 - 70); s <= min(b, s0 + 70); s += 3) { co(s); const D = (q.px - o.x) ** 2 + (q.pz - o.z) ** 2; if (D < bl) { bl = D; bs = s; } } if (bl < 9) for (let s = bs - 2; s <= bs + 2; s += .5) { co(s); if (hypot(q.px - o.x, q.pz - o.z) < .45 && o.y < q.py + 1.45) return true; } } return false; }
  rozstep(p, C, s) { const pr = p.prog ?? 7; for (const r of this.kogo) { const d = p.s - (s + (r === C.k ? 0 : r.s - C.k.s)); if (d < pr && d > -1.5) return p.otw; } return p.zam ?? abs(p.off); }

  // ---------- cięcie ----------
  // co teraz pasuje; liczby to szanse
  plan(C) {
    const s = C.k.s, sz = this.szczyt, p = this.powod, kon = this.meta - s < 900 ? 1.4 : 1, sek = this.zeg - (this.byla.szeroko ?? -9); if (C.k.id === 'peleton') return [['heliBlisko', 1]]; if (!this.hist.length) return [['heliSzeroko', 9], ['heliBlisko', .1]];
    if (p === 'gleba' || p === 'szeroko') return [['motoTyl', 2], ['heliBlisko', 1.5], ['motoPrzod', 1], ['motoBok', 1]]; if (this.wTunelu(s, -12, -2)) return [['tunelPrzod', 3.4], ['heliTlum', 2], ['tunelTyl', 1.6], ['tunelNisko', 1]];
    if (p === 'atak' || p === 'kontra') return s < sz ? [['motoPrzod', 4], ['motoTyl', 1.8], ['motoBok', .9], ['heliBlisko', .3]] : [['motoTyl', 3], ['motoPrzod', 3], ['heliBlisko', 1]];
    if (s < sz) return [['motoPrzod', 5.5], ['zblizenie', 3], ['statyw', 2.2], ['motoTyl', 2.6], ['heliBlisko', .45], ['heliSzeroko', sek > 60 ? 2 : 0], ['motoBok', 1.8], ['przejazd', .7], ['nisko', .15], ['rowerTyl', .15]];
    return [['motoPrzod', 5], ['statyw', 4.5], ['motoTyl', 3.4], ['heliBlisko', .8 * kon], ['heliSzeroko', sek > 55 ? 2.6 * kon : 0], ['przejazd', 1.8], ['zblizenie', 1.6], ['motoBok', 1.3], ['rowerPrzod', .4], ['nisko', .15], ['rowerTyl', .15]];
  }
  kandydaci(n, C) { return n === 'zblizenie' ? this.motoPrzod(C, this.ok(2, 2.4)) : n === 'premia' ? this.zuraw(C, this.szczyt, 'zuraw-premia') : n === 'metaCzolo' ? this.zuraw(C, this.meta, 'zuraw-meta') : this[n](C); }
  tnij(k, plan = null) {
    const t0 = teraz(); if (this.gromadny) return this.tnijT(k, plan); k ||= this.kto() || this.kogo[0]; this.k = k; this.grupa(k); const tor = this.torDla?.(k) || new Tor(this.dr, this.vb, this.szczyt, k), C = { k, tor, F: this.opisz(tor.daj(0, this.F)) }, h = this.hist, pt = [0, .14, .28, .42, .57, .71, .85, 1].map(x => { const q = tor.daj(x * 14.9, {}); return this.dr.punkt(q.s, 0, {}); }); this.Lb = this.kib?.L?.filter(p => pt.some(q => (p.x - q.px) ** 2 + (p.z - q.pz) ** 2 < 5600)); /* widzowie w zasięgu ujęcia */ const ost = h[h.length - 1], prz = h[h.length - 2]; let naj = null, jn = 0;
    const L = (plan || this.plan(C)).filter(x => x[1] > 0).map(([n, w]) => ({ n, w: w * (ost?.n === n ? n === 'motoPrzod' && ost.kto !== k.id ? .35 : .06 : 1) * (prz?.n === n && n !== 'motoPrzod' ? .5 : 1) * (!plan && ost?.rodzaj === RODZAJ[n] ? .65 : 1) * this.ok(.35, 1) })).sort((a, b) => b.w - a.w);
    for (const { n } of L) { let lep = null, jl = 0; for (const u of this.kandydaci(n, C).slice(0, 16)) { u.dl = min(u.dl, this.limit); let j = this.ocen(u, C); if (!j) continue; j *= (u.bonus || 1) * this.ciag(u, C); if (j > jl) { jl = j; lep = u; } if (j > 1) break; } if (lep) { lep.n = n; if (jl > jn) { jn = jl; naj = lep; } if (jl > .62) { naj = lep; break; } } }
    if (!naj) { this.stat.zapas++; naj = this.awaryjne(C); } this.wejdz(naj, C); const ms = teraz() - t0; this.stat.ms += ms; this.stat.msMax = max(this.stat.msMax, ms);
  }
  // ciągłość: nie dwa podobne kadry pod rząd i nie przez oś jazdy bez ujęcia pośredniego
  ciag(u, C) { const o = this.chwila(u, C, 0), dx = o.x - o.cx, dz = o.z - o.cz, az = kat(atan2(dz, dx) - this.Fe.th), bok = abs(sin(az)) > .4 && !u.heli ? sign(sin(az)) : 0; u.E0 = o.E; if (!this.hist.length || this.azT === undefined) return 1; const r = o.E / this.ET; return (abs(kat(az - this.azT)) < .5 && r > .55 && r < 1.8 ? .35 : 1) * (bok && this.bokT && bok !== this.bokT ? .5 : 1); }
  awaryjne(C) { const az = C.F.th + 2.6; return { id: 'heli-z-gory', rodzaj: 'heli', n: 'heliBlisko', dl: 4.5, w: 2.4, drg: .3, fmin: 6, fmax: 40, near: 3, heli: true, luz: 8, E0: 13, poza: (t, F, o) => { o.x = F.hx + cos(az) * 26; o.z = F.hz + sin(az) * 26; o.y = F.hy + 62; this.naCel(o, F, .6, .7); o.E = 13; } }; }
  wejdz(u, C) {
    this.szczelina(false); this.u = u; u.t = 0; this.niew = 0; this.nowe = true; this.stat.ujec++; this.hist.push({ n: u.n, id: u.id, rodzaj: u.rodzaj, kto: C.k.id }); if (this.hist.length > 12) this.hist.shift(); if (u.szer) this.byla.szeroko = this.zeg; if (u.agrafka) this.byla.agrafka = u.agrafka; if (u.szczelina) { this.szcz = u.szczelina; this.szczelina(true); }
    // tempo montażu: przed premią i metą krócej, a przed agrafką tak, żeby zdążyć na statyw
    const s = C.k.s, sz = this.szczyt; if (u.stoi || u.szer || this.limit < 99 || this.gromadny) return; if (s < sz && s > sz - 260 || s > this.meta - 520) u.dl = max(4.5, u.dl * .75); if (s < sz) return; const a = this.dr.agrafki.find(x => C.tor.kiedy(x) > 8); if (a && this.los() < .6) { const d = C.tor.kiedy(a) - 3.8; if (d > 4.5 && d < u.dl) u.dl = d; }
  }
  // kibice przed niską kamerą robią miejsce; po ujęciu wracają na swoje
  szczelina(tak) { const L = this.szcz && this.kib?.L, z = this.szcz; if (!L) return; for (const p of L) if (p.tunel) { if (tak && p.s > z[0] && p.s < z[1] && (p.st === z[2] || p.s > z[1] - 5)) { p.zam0 = p.zam; p.zam = max(p.zam, 2.45); p.off = p.st * max(abs(p.off), 2.3); } else if (!tak && p.zam0 !== undefined) { p.zam = p.zam0; p.zam0 = undefined; } } if (!tak) this.szcz = null; }
  // chwile, na które realizator czeka cały dzień: premia i meta
  termin(zapas = 0, pytam = false) { // `zapas`: ile sekund wcześniej wolno, gdy poprzednie ujęcie i tak się kończy; `pytam`: tylko sprawdza, czy to już blisko
    const u = this.u, ty = this.znajdz('ty'), L = this.lider(), sek = (o, s) => (s - o.s) / max(1, o.v); for (const [nazwa, s, plan, od] of [['premia', this.szczyt, [['premia', 1]], 3.7], ['meta', this.meta, [['metaCzolo', 1.6], ['metaBok', 1]], 5.2]]) for (const o of new Set([L, ty])) {
      if (!o || o.s > s || o.v < 1) continue; const e = sek(o, s), kl = nazwa + (o === ty ? 'Ty' : ''); if (e > od + zapas || e < .9 || this.byla[kl]) continue;
      if (o === ty && o !== L && this.byla[nazwa] && u?.rodzaj === 'zuraw' && u.t < u.dl) { if (e < 3.2) { u.dl = max(u.dl, u.t + e + 1.4); if (this.k.s > s + 5) { this.byla[kl] = true; this.k = ty; } } continue; } // ta sama kamera doczeka 73, ale najpierw pierwszy mija kreskę
      if (pytam) return true; this.byla[kl] = true; if (o === ty) this.byla[nazwa] = true; else if (ty && sek(ty, s) - e < 1.6) this.byla[nazwa + 'Ty'] = true; this.powod = nazwa; this.tnij(o, plan); return true; } return false;
  }

  // ---------- jedna klatka ----------
  klatka(dt, wys, bike, kam) {
    dt = min(dt, .1); this.dtk = dt; this.zeg += dt; if (!wys.powtorka) this.ostTv = wys.czas; /* kiedy ostatnio szła transmisja: z niej pożegnanie zaczyna się cięciem, z siodła lotem */ this.kam = kam; this.asp = kam.aspect || 1.78; this.stany(wys, bike); this.sledz(wys); const w = this.wynik, zywo = !wys.powtorka; let u = this.u;
    if (this.gromadny) { if (zywo) this.kiedyT(u); else if (!u) this.tnij(); } else if (zywo) { if (!u || !this.termin()) { const kon = !u || u.t >= u.dl; if (kon && u && this.termin(u.stoi || this.niew > 0 ? 2.6 : .8)) ; else if (kon && u && !u.stoi && !(this.niew > 0) && this.termin(2.6, true)) u.dl = u.t + .1; /* kreska za chwilę: ujęcie z drogi trwa, żuraw nie patrzy na pustą szosę */ else if (kon) this.tnij(); else { const k = this.kolej.find(k => k.p >= 5 && (this.stat.ujec > 1 && this.hist.length > 1 || u.t > 5) && u.t > (k.p < 9 ? max(k.po, u.szer ? u.dl * .75 : 6) : u.szer ? 4.5 : k.p < 10 && this.zeg - (this.zd ?? -99) < 16 ? 5.5 : k.po) && u.rodzaj !== 'zuraw' && u.n !== 'tunelNisko' && k.do > this.zeg && this.znajdz(k.kto)); if (k) { const o = this.znajdz(k.kto); if (k.p < 10 && abs(o.s - this.k.s) < (u.stoi ? 14 : u.heli ? 18 : 7) && !u.szer) { this.kolej = this.kolej.filter(x => x !== k); if (k.p > 6 && o !== this.k && !u.stoi) { this.k = o; u.dl = max(u.dl, u.t + 5); } } else if (!this.termin(2.6, true)) { this.zd = this.zeg; /* następne cięcie na atak nie wcześniej niż po pełnym ujęciu */ this.tnij(); } } } } } else if (!u) this.tnij();
    const nowe = this.nowe; this.nowe = false; u = this.u; if (zywo && u.linia && !nowe && !this.k.gracz) for (const r of this.kogo) if (r.s > this.k.s && r.s < u.linia + 4 && r.s - this.k.s < 25 && this.k.s < u.linia) this.k = r; /* przed kreską kamera trzyma tego, kto prowadzi, a nie tego, kto prowadził przy cięciu */ const k = this.znajdz(this.k.id) || (this.k = this.znajdz('ty') || this.kogo[0]); this.prowadz(nowe ? 0 : dt, u, k, kam, nowe); u.t += dt; w.id = u.id; w.rodzaj = u.rodzaj; w.kto = this.gromadny ? this.nazwijT(k) : k.id; w.grupa = k.zbior ? k.id : null; w.ciecie = nowe; w.t = u.t; w.dl = u.dl; return w;
  }
  // operator: kamera jedzie, głowica goni cel z lekkim spóźnieniem, zoom poprawia kadr
  prowadz(dt, u, k, kam, nowe) {
    const F = this.F, o = this.o, S = this.sm ||= {}, P = this.poz, T = this.zeg, z = u.zi ??= this.los() * 50; this.grupa(k, dt); F.v = k.v; if (nowe) { S.s = k.s; S.v = k.v; S.kto = k; S.luz = 5; S.bok = S.dal = 0; } else { if (S.kto !== k) { S.kto = k; S.luz = 5 + abs(k.s - S.s); S.bok = F.off - k.off; S.dal = F.s + F.v * dt - k.s; } S.bok *= exp(-dt * 1.1); S.dal *= exp(-dt * 1.1); S.luz = max(5, S.luz - dt * 2); S.v += (k.v - S.v) * min(1, dt * 1.6); S.s = clamp(S.s + (S.v + (k.s - S.s) * .9) * dt, k.s - S.luz, k.s + S.luz); } F.s = k.s + S.dal; F.off = k.off + S.bok; /* obiektyw przechodzi na nowego bohatera płynnie */ this.opisz(F, S.s); F.fi = k.fi;
    // helikopter leci za środkiem grupy, ale ciężko: nie skacze za każdym zakrętem
    if (nowe) { S.hx = F.gx; S.hy = F.gy; S.hz = F.gz; S.hvx = cos(F.th) * k.v; S.hvz = sin(F.th) * k.v; } else if (dt > 0) { S.hvx += ((F.gx - S.gx) / dt - S.hvx) * min(1, dt * .7); S.hvz += ((F.gz - S.gz) / dt - S.hvz) * min(1, dt * .7); S.hx += (S.hvx + (F.gx - S.hx) * .55) * dt; S.hz += (S.hvz + (F.gz - S.hz) * .55) * dt; S.hy += (F.gy - S.hy) * min(1, dt * 1.2); } S.gx = F.gx; S.gz = F.gz; F.hx = S.hx; F.hy = S.hy; F.hz = S.hz;
    o.zle = null; o.rol = 0; u.poza(u.t, F, o); if (!u.rower) { const br = (u.heli ? max(this.Z.wokol(o.x, o.z, 4) + 7, this.Z.korona(o.x, o.z, 4) + 4) : this.Z.gora(o.x, o.z) + .3) - o.y; S.pod = max(0, br, nowe ? 0 : (S.pod || 0) - dt * 2); o.y += S.pod; } // siatka bezpieczeństwa, gdyby pojechali inaczej, niż przewidywał tor
    if (nowe || u.stoi || u.rower) { P.set(o.x, o.y, o.z); S.ox = o.x; S.oy = o.y; S.oz = o.z; S.po = 0; } else if (dt > 0) { const g = min(1, dt * 9), c = min(1, dt * 4), pierwsza = S.po++ < 1; for (const a of 'xyz') { const v = 'v' + a, n = 'o' + a, d = (o[a] - S[n]) / dt; S[v] = pierwsza ? d : S[v] + (d - S[v]) * g; S[n] = o[a]; P[a] += S[v] * dt + (o[a] - P[a]) * c; } }
    if (!u.rower) P.y = max(P.y, this.Z.gora(P.x, P.z) + .3); // wygładzony ruch też nie wchodzi w ziemię
    const dx = o.cx - P.x, dy = o.cy - P.y, dz = o.cz - P.z, d = hypot(dx, dy, dz) || 1, lf = Math.log(clamp(2 * atan(o.E * (1 + .03 * fala(T * .5, z)) / 2 / d), u.fmin * RAD, u.fmax * RAD)); S.lf = nowe ? lf : S.lf + (lf - S.lf) * (1 - exp(-dt * (u.wf || 3.2))); const tv = tan(exp(S.lf) / 2) * max(1, 1.78 / this.asp) ** .5, th = tv * this.asp; // w pionie kadr rośnie w górę, a w bok zostaje tyle, ile trzeba
    // kompozycja: przed kolarzem jest miejsce, nad głową mało
    const a = atan2(dz, dx), b = atan2(dy, hypot(dx, dz)), wek = -sin(a) * cos(F.th) + cos(a) * sin(F.th), kx = (u.rower ? 0 : -.26 * clamp(this.asp / 1.5, .4, 1) * Math.tanh(wek * 1.6) * (u.szer ? gladko(.4, .8, u.t / u.dl) : 1)) + .03 * fala(T * .45, z + 5), ky = (u.heli ? 0 : -.04) + .025 * fala(T * .4, z + 9), ca = a - atan(kx * th), cb = b - atan(ky * tv);
    if (nowe) { S.a = ca; S.b = cb; S.va = S.vb = 0; S.na = 0; } else if (dt > 0) { const w = u.w || 5, n = Math.ceil(dt * w / .25), h = dt / n, pr = u.stoi ? 9 : 2.5; let ra = kat(ca - S.ca) / dt, rb = (cb - S.cb) / dt; if (abs(ra) > pr) ra = S.va; if (abs(rb) > pr) rb = S.vb; if (S.na++ < 1) { S.va = S.fa = ra; S.vb = S.fb = rb; } const gl = u.szybko ? 1 : min(1, dt * (u.heli ? 1.6 : u.stoi ? 5 : 3)); ra = S.fa += (ra - S.fa) * gl; rb = S.fb += (rb - S.fb) * gl; /* ręka operatora nie powtarza każdego ruchu kolarza */ for (let i = 0; i < n; i++) { S.va += (w * w * kat(ca - S.a) + 1.7 * w * (ra * .94 - S.va)) * h; S.vb += (w * w * (cb - S.b) + 1.7 * w * (rb * .94 - S.vb)) * h; S.a += S.va * h; S.b += S.vb * h; } } S.ca = ca; S.cb = cb;
    // drżenie w jednostkach kadru, więc długi obiektyw drży tak samo jak krótki
    const dj = tv * u.drg * min(1, .35 + (u.stoi || u.heli ? 0 : k.v / 14)), ja = dj * (.010 * fala(T * 1.3, z) + .003 * sin(T * 31 + z) * sin(T * 5.3)), jb = dj * (.009 * fala(T * 1.5, z + 2) + .0085 * sin(T * 37 + z) * sin(T * 6.1 + 1)), rol = o.rol || (u.rodzaj === 'moto' || u.rodzaj === 'bok' ? .008 * fala(T * .6, z + 7) : 0); S.rol = nowe ? rol : S.rol + (rol - S.rol) * min(1, dt * 7);
    kam.position.copy(P); kam.rotation.order = 'YXZ'; kam.rotation.set(S.b + jb, -(S.a + ja) - PI / 2, S.rol); kam.fov = 2 * atan(tv) / RAD; kam.near = u.near; kam.updateProjectionMatrix(); kam.updateMatrixWorld?.();
    if (u.naCel) this.cel.set(o.cx, o.cy, o.cz); else this.cel.set(F.x, F.y + .9, F.z); this.slonce.copy(this.cel).sub(P).multiplyScalar(1 / 22); this.azT = kat(atan2(-dz, -dx) - F.th); this.ET = 2 * d * tan(exp(S.lf) / 2); this.bokT = abs(sin(this.azT)) > .4 && !u.heli ? sign(sin(this.azT)) : 0;
    if (dt > 0 && u.rodzaj === 'bok' && u.t > 3 && u.dl > u.t) for (const r of this.kogo) if (r !== k && abs(r.s - k.s) < 9) { const q = this.dr.punkt(r.s, r.off, this.q2); if (hypot(q.px - P.x, q.py + .9 - P.y, q.pz - P.z) < 1.5) { u.dl = u.t; break; } }
    // coś jednak zasłoniło na dłużej: realizator ucina
    if (dt > 0 && !u.rower && !u.szczelina && !(u.t < u.od) && (this.co = ((this.co || 0) + 1) % 4) === 0) { let w = 0; if (u.naCel === 'waz') w = 2; else if (u.naCel) w = this.Z.czysto(P.x, P.y, P.z, o.cx, o.cy, o.cz, 2) ? 2 : 0; else for (const h of [1.45, .85]) if (this.Z.czysto(P.x, P.y, P.z, F.x, F.y + h, F.z) && (u.heli || this.Z.ludzie(this.kib?.L, P.x, P.y, P.z, F.x, F.y + h, F.z))) w++; this.widac = w / 2; this.niew = w ? max(0, this.niew - dt * 8) : this.niew + dt * 4; if (this.niew > (u.nad || u.stoi ? .8 : .5) && u.dl > u.t) { u.dl = u.t; this.stat.uciete++; } }
  }

  // ---------- przejście z transmisji w siodło ----------
  // Lot zaczyna się dokładnie w bieżącym kadrze { p, q, fov }; .klatka(dt, siodlo { p, q, fov }, kam) → true, dopóki leci. Z wysoka schodzi łukiem nad ziemią, sprzed kolarza przechodzi nad głowami i siada od tyłu.
  wejscie(kam, bike, dl) { this.szczelina(false); this.kam = null; if (this.gromadny && this.gro?.tl) return new LotWTlum(this, bike, kam, dl); return new Wejscie(this.Z, bike || this.F, kam, dl, this.kib?.L); }
}

Object.assign(Realizator.prototype, UJECIA_TLUMU); Realizator.WAGI_TLUMU = WAGI_TLUMU;

const V = () => new THREE.Vector3(), nM = new THREE.Matrix4(), nQ = new THREE.Quaternion(), nO = new THREE.Vector3(0, 1, 0), nA = V(), nB = V();
class Wejscie {
  constructor(Z, b, kam, dl, L = null) {
    this.Z = Z; this.b = b; this.p = kam.position.clone(); this.q = kam.quaternion.clone(); this.fov = kam.fov; this.near = kam.near; const d = this.d = this.p.distanceTo(nA.set(b.x, b.y + 1, b.z)); this.t = 0;
    const c = cos(b.th), s = sin(b.th), rx = this.p.x - b.x, rz = this.p.z - b.z, wb = -rx * s + rz * c; this.st = abs(wb) > .8 ? sign(wb) : b.off > 0 ? -1 : 1; this.przed = rx * c + rz * s > -1; this.dl = dl || clamp(1.1 + d / 260 + (this.przed ? .3 : 0), 1.15, 1.7); this.gora = this.p.y - b.y; this.pod = [0, 0];
    for (let i = 0; i < 6; i++) { let z1 = 0, z2 = 0; for (let k = 1; k < 14; k++) { const u = k / 14, P = this.punkt(u, nB), gr = Z.wokol(P.x, P.z, .6), br = max(gr + .7, Z.blisko(L, P.x, P.y, P.z, .7) ? gr + 2.4 : 0) - P.y; if (u < .93 && br > 0) { if (u < .5) z1 = max(z1, br); else z2 = max(z2, br); } } if (!z1 && !z2) break; this.pod[0] += z1 * 1.9 + z2 * .5; this.pod[1] += z2 * 1.9 + z1 * .4; }
  }
  // krzywa od kamery do siodła, jej koniec jedzie razem z rowerem
  punkt(u, P, S = null) {
    const { b, p, d, pod } = this, c = cos(b.th), s = sin(b.th), x = S ? S.x : b.x, y = S ? S.y : b.y + 1.42, z = S ? S.z : b.z, hz = hypot(p.x - x, p.z - z), l = clamp(3 + d * .14, 3.5, 20), h = clamp(.9 + this.gora * .16 + d * .02, .9, 15), bok = this.przed ? this.st * .9 : 0, m = this.przed ? .45 : .5;
    const x1 = mix(p.x, x, m) - s * bok, z1 = mix(p.z, z, m) + c * bok, y1 = (this.przed ? max(p.y - this.gora * .25, y + 3.6) : mix(p.y, y, .12) + (hz > 40 ? 2 : .6)) + pod[0], x2 = x - c * l - s * bok * .8, y2 = y + h + (this.przed ? 1 : 0) - (b.spadek || 0) * l + pod[1], z2 = z - s * l + c * bok * .8, v = 1 - u, A = v * v * v, B = 3 * v * v * u, C = 3 * v * u * u, D = u * u * u; return P.set(A * p.x + B * x1 + C * x2 + D * x, A * p.y + B * y1 + C * y2 + D * y, A * p.z + B * z1 + C * z2 + D * z);
  }
  klatka(dt, siodlo, kam) {
    this.t += dt; const u = min(1, this.t / this.dl), w = mix(u * u * u * (u * (u * 6 - 15) + 10), 1 - (1 - u) ** 2.2, .3), P = this.punkt(w, kam.position, siodlo.p), b = this.b, k = 2 + 9 * w; if (w < .97) P.y = max(P.y, this.Z.gora(P.x, P.z) + .45); // rusza od razu, wyhamowuje na siodle
    nA.set(b.x + cos(b.th) * k, b.y + 1.15 + (b.spadek || 0) * k, b.z + sin(b.th) * k); nQ.setFromRotationMatrix(nM.lookAt(P, nA, nO)); kam.quaternion.copy(this.q).slerp(nQ, gladko(0, this.przed ? .58 : .4, w)).slerp(siodlo.q, gladko(.62, .98, w)); kam.fov = mix(this.fov, siodlo.fov, gladko(0, .6, w)); kam.near = u < 1 ? max(.06, mix(this.near, .06, gladko(.1, .7, w))) : .06; kam.updateProjectionMatrix(); return u < 1;
  }
}
