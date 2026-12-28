// Tłum oczami realizatora: kto z kim jedzie, gdzie będzie za kilka sekund, kto kogo zasłania i ilu widać w kadrze.
// Czyta tablice `wys.tlum`, nazwanych i `wys.grupy`. Nic nie rysuje i nie trzyma niczego poza sobą.
const { min, max, abs, hypot, atan2, atan, tan, sin, cos, exp, floor, PI } = Math, clamp = (v, a, b) => min(b, max(a, v)), kat = a => atan2(sin(a), cos(a));
const DZIURA = 13, KROKI = 16; // m, od których zaczyna się następna grupa; ile sekund naprzód

export class Gromada {
  constructor(dr) { this.dr = dr; this.q = {}; this.n = 0; this.ord = []; this.grupy = []; this.sl = []; this.nr = 0; this.kol = {}; this.m = 0; }
  // co klatkę: tablice tłumu i lista nazwanych { id, s, off, v }; `skok`: nowy wyścig albo powtórka, bez wygładzania
  klatka(dt, tl, L, wys, skok = false) {
    const m = this.m = tl.n, n = m + L.length; this.tl = tl; this.L = L; if (n !== this.n) { this.n = n; for (const k of ['S', 'O', 'V']) this[k] = new Float32Array(n); this.ord = Array.from({ length: n }, (_, i) => i); skok = true; }
    const { S, O, V, ord } = this; S.set(tl.s); O.set(tl.off); V.set(tl.v); for (let i = 0; i < L.length; i++) { S[m + i] = L[i].t != null && !this.zMety ? -1e4 : L[i].s; /* zMety: w pożegnaniu liczą się też ci, którzy minęli już premię, z 73 włącznie */ O[m + i] = L[i].off; V[m + i] = L[i].v; }
    if (skok) ord.sort((a, b) => S[b] - S[a]); else for (let i = 1; i < n; i++) { const x = ord[i], s = S[x]; let k = i - 1; while (k >= 0 && S[ord[k]] < s) { ord[k + 1] = ord[k]; k--; } ord[k + 1] = x; }
    // grupy liczone z samych odstępów
    const G = this.grupy; let g = 0, a = 0; for (let i = 1; i <= n; i++) if (i === n || S[ord[i - 1]] - S[ord[i]] > DZIURA) { const o = G[g++] ||= {}; o.a = a; o.b = i; o.ile = i - a; o.s = S[ord[a]]; o.t = S[ord[i - 1]]; o.cs = S[ord[a + (o.ile > 3 ? 1 : 0)]]; o.ob = null; a = i; if (i < n && S[ord[i]] < 0) break; } G.length = g;
    // bohater ujęcia to przez cały czas ta sama grupa, choćby wyścig nazwał ją inaczej: łączy ją miejsce i liczebność
    const K = this.sl, P = []; if (skok) K.length = 0; for (const o of G) for (const c of K) { const d = abs(o.cs - c.s); if (d < 45) { const j = d + 16 * abs(Math.log((o.ile + 2) / (c.ile + 2))); if (j < 48) P.push([j, o, c]); } } P.sort((x, y) => x[0] - y[0]); for (const c of K) c.jest = false; for (const [, o, c] of P) if (!o.ob && !c.jest) { o.ob = c; c.jest = true; }
    for (const o of G) { let c = o.ob; const nowy = !c; if (nowy) { K.push(c = o.ob = { id: 'g' + ++this.nr, zbior: true, fi: 0, jest: true, t: null }); } const k = min(o.ile, 6), u = nowy ? 1 : 1 - exp(-dt * 1.2); let v = 0, of = 0; for (let i = 0; i < k; i++) { const x = ord[o.a + i]; v += V[x] / k; of += O[x] / k; } c.v = nowy ? v : c.v + (v - c.v) * u; c.off = nowy ? of : c.off + (of - c.off) * u; c.s = nowy ? o.cs : c.s + c.v * dt + (o.cs - c.s - c.v * dt) * u; c.cs = o.cs; c.czolo = o.s; c.ogon = o.t; c.ile = o.ile; c.g = o; c.naz = null; o.id = c.id; }
    for (let i = K.length; i--;) if (!K[i].jest) K.splice(i, 1);
    let gl = G[0]; for (const o of G) if (o.ile > gl.ile) gl = o; for (const w of wys.grupy || []) { let naj = null, d0 = 40; for (const o of G) if (!o.ob.naz) { const d = w.s > o.s + 3 ? w.s - o.s : w.s < o.t - 3 ? o.t - w.s : 0; if (d < d0 || d === d0 && naj && o.ile > naj.ile) { d0 = d; naj = o; } } if (naj) naj.ob.naz = w.id; }
    this.glowna = gl.ob;
  }
  siadz() { for (const c of this.sl) c.s = c.cs; } // przy cięciu nie ma czego wygładzać
  zbior(id) { return this.sl.find(o => o.id === id || o.naz === id) || null; }
  // kolarz bez nazwiska jako bohater ujęcia
  jeden(i) { if (!(i >= 0 && i < this.m)) return null; const o = this.kol[i] ||= { id: 'k' + i, nr: i, tlum: true, t: null }; o.s = this.S[i]; o.off = this.O[i]; o.v = this.V[i]; o.fi = this.tl.fi?.[i] || 0; o.stan = this.tl.stan?.[i] || 0; return o; }
  // w której grupie jest ktoś na metrze s
  gdzie(s) { let n = null, d0 = 1e9; for (const o of this.grupy) { const d = s > o.s ? s - o.s : s < o.t ? o.t - s : 0; if (d < d0) { d0 = d; n = o; } } return n && n.ob; }
  ktory(x) { const i = this.L.findIndex(r => r === x || r.id === x?.id); return x?.tlum ? x.nr : i < 0 ? -1 : this.m + i; }

  // gdzie będą za 0, 1, ... 15 s; w grupie wszyscy tempem grupy, kto puścił koło, swoim. `skad(i, t)`: prawdziwe miejsce z zapisu.
  przewidz(s0, skad = null, tyl = 170, przod = 260) {
    const { S, O, V, ord, dr, q, m, tl } = this, I = this.I ||= []; I.length = 0; this.wsp ||= new Float32Array(this.n); for (const g of this.grupy) { const v = g.ob?.v || 5; for (let r = g.a; r < g.b; r++) { const i = ord[r]; if (S[i] < s0 - tyl || S[i] > s0 + przod) continue; I.push(i); this.wsp[i] = i < m && tl.stan?.[i] >= 2 || i >= m && abs(V[i] - v) > .8 ? V[i] : v; } }
    const k = I.length; if (!this.X || this.X.length < k * KROKI) for (const a of ['X', 'Y', 'Z']) this[a] = new Float32Array((k + 20) * KROKI); const { X, Y, Z } = this; this.k = k; for (let t = 0; t < KROKI; t++) for (let j = 0; j < k; j++) { const i = I[j], w = skad?.(i, t); if (w) dr.punkt(max(1, w.s), w.off, q); else dr.punkt(max(1, S[i] + this.wsp[i] * t), O[i], q); const o = t * k + j; X[o] = q.px; Y[o] = q.py; Z[o] = q.pz; }
  }
  // najmniejsza odległość obiektywu od czyjejś piersi za t sekund
  blisko(x, y, z, t, pomin = -1) { const { X, Y, Z, k, I } = this, a = min(KROKI - 2, floor(t)), u = min(1, t - a), p = a * k, r = p + k; let d0 = 1e9; for (let j = 0; j < k; j++) { if (I[j] === pomin) continue; const dx = X[p + j] + (X[r + j] - X[p + j]) * u - x, dz = Z[p + j] + (Z[r + j] - Z[p + j]) * u - z; if (abs(dx) > 5 || abs(dz) > 5) continue; const dy = max(0, y - (Y[p + j] + (Y[r + j] - Y[p + j]) * u) - 1.35, Y[p + j] + .4 - y), d = hypot(dx, dy, dz); if (d < d0) d0 = d; } return d0; }
  // czy ktoś jedzie między obiektywem a celem
  zaslania(x, y, z, cx, cy, cz, t, pomin = -1) {
    const { X, Y, Z, I, k } = this, a = min(KROKI - 2, floor(t)), u = min(1, t - a), p = a * k, r = p + k, dx = cx - x, dz = cz - z, l2 = dx * dx + dz * dz || 1, l = Math.sqrt(l2); for (let j = 0; j < k; j++) { if (I[j] === pomin) continue; const ex = X[p + j] + (X[r + j] - X[p + j]) * u - x, ez = Z[p + j] + (Z[r + j] - Z[p + j]) * u - z, w = (ex * dx + ez * dz) / l2; if (w <= .02 || w * l > l - .7) continue; if (abs(ex * dz - ez * dx) / l < .27) { const h = y + (cy - y) * w - Y[p + j] - (Y[r + j] - Y[p + j]) * u; if (h > .1 && h < 1.62) return true; } } return false;
  }
  // ilu kolarzy jest w kadrze (co któryś sprawdzany, czy nie za drzewem); f: kąt pionowy w radianach
  wKadrze(o, f, asp, t, Zas = null, co = 3) {
    const { X, Y, Z, k } = this, a = min(KROKI - 1, Math.round(t)) * k, dx = o.cx - o.x, dy = o.cy - o.y, dz = o.cz - o.z, dh = hypot(dx, dz), az = atan2(dz, dx), el = atan2(dy, dh), tv = tan(f / 2) * .96, th = tv * asp; let ile = 0, spr = 0, wid = 0; for (let j = 0; j < k; j++) { const ex = X[a + j] - o.x, ey = Y[a + j] + .9 - o.y, ez = Z[a + j] - o.z, r = kat(atan2(ez, ex) - az); if (abs(r) > 1.2 || abs(tan(r)) > th || abs(tan(atan2(ey, hypot(ex, ez)) - el)) > tv) continue; ile++; if (Zas && ile % co === 0) { spr++; if (Zas.czysto(o.x, o.y, o.z, X[a + j], Y[a + j] + 1.2, Z[a + j])) wid++; } } return spr ? ile * wid / spr : ile;
  }
  // z góry: czy przez drzewa naprawdę widać co najmniej `ile` osób i większość tych, którzy są w kadrze
  widacZGory(o, f, asp, t, Zas, ile, czesc) {
    const { X, Y, Z, k } = this, a = min(KROKI - 1, Math.round(t)) * k, dh = hypot(o.cx - o.x, o.cz - o.z), az = atan2(o.cz - o.z, o.cx - o.x), el = atan2(o.cy - o.y, dh), tv = tan(f / 2) * .92, th = tv * asp, L = this._wk ||= []; L.length = 0; for (let j = 0; j < k; j++) { const ex = X[a + j] - o.x, ez = Z[a + j] - o.z, r = kat(atan2(ez, ex) - az); if (abs(r) > 1.2 || abs(tan(r)) > th || abs(tan(atan2(Y[a + j] + .9 - o.y, hypot(ex, ez)) - el)) > tv) continue; L.push(a + j); }
    if (L.length < ile) return false; const co = Math.max(1, floor(L.length / 14)); let n = 0, spr = 0; for (let i = 0; i < L.length; i += co) { const j = L[i]; spr++; if (Zas.czysto(o.x, o.y, o.z, X[j], Y[j] + 1.2, Z[j], .5)) n++; } return n * co >= ile && n / spr >= czesc;
  }
}
