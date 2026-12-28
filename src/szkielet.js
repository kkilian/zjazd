// Szkielet kolarza na rowerze szosowym: z kilku liczb (postawa, kąt korby, hamulce, skręt) liczy macierze wszystkich kości.
// Nogi i ręce to dwa odcinki rozpięte między stawem a pedałem albo chwytem (IK), reszta to odchylenia od pozy spoczynkowej z pliku.
const BB = [0, .27, -.029], TYL = [0, .34, .37], PRZ = [0, .34, -.629], GLO = [0, .885, -.4155], OSK = [0, .956, .2935], KOR = .1725, ST = Math.PI / 180;
const { sin, cos, sqrt, max, min, hypot } = Math, od = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], il = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], we = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], jd = a => { const l = hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, dod = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], lerp = (a, b, t) => a + (b - a) * t, mix = (a, b, t) => a.map((x, i) => lerp(x, b[i], t));
// macierze 3x3 kolumnami
const mm = (a, b) => { const o = new Array(9); for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o[c * 3 + r] = a[r] * b[c * 3] + a[3 + r] * b[c * 3 + 1] + a[6 + r] * b[c * 3 + 2]; return o; }, mv = (a, v) => [a[0] * v[0] + a[3] * v[1] + a[6] * v[2], a[1] * v[0] + a[4] * v[1] + a[7] * v[2], a[2] * v[0] + a[5] * v[1] + a[8] * v[2]], mt = a => [a[0], a[3], a[6], a[1], a[4], a[7], a[2], a[5], a[8]];
const Rx = k => [1, 0, 0, 0, cos(k), sin(k), 0, -sin(k), cos(k)], Ry = k => [cos(k), 0, -sin(k), 0, 1, 0, sin(k), 0, cos(k)], Rz = k => [cos(k), sin(k), 0, -sin(k), cos(k), 0, 0, 0, 1], JED = Rx(0);
const Ro = (o, k) => { const c = cos(k), s = sin(k), t = 1 - c, [x, y, z] = o; return [t * x * x + c, t * x * y + s * z, t * x * z - s * y, t * x * y - s * z, t * y * y + c, t * y * z + s * x, t * x * z + s * y, t * y * z - s * x, t * z * z + c]; };
const rama = (o, b) => { o = jd(o); b = jd(dod(b, o, -il(b, o))); return [...o, ...b, ...we(o, b)]; };
// Postawy: biodra y z · pochylenie miednicy, brzucha, klatki, karku, głowy względem siedzenia na klamkach (stopnie) · łokieć w bok, w dół, w tył · kolana w bok · barki do przodu
export const POSTAWY = {
  siedzi:   [1.080, .174,  -1,  -2,  -2,  -6,  -9, .52, -.82, .10, -.02, 0],
  dolny:    [1.076, .184,  10,  15,  11,  -5,  -8, .50, -.80, .16, -.02, 1],
  schowany: [1.068, .210,  20,  28,  23,   2,  -5, .28, -.92, .20, -.08, 3],
  stojka:   [1.114, -.050,  0,  -3, -10, -15,  -9, .70, -.64, .22, -.03, 0],
  luz:      [1.080, .180,  -5,  -7, -17, -19,  -6, .55, -.80, .10,  .08, -3],
  triumf:   [1.080, .182, -17, -28, -46, -38, -11, .60, -.30, .60,  .05, -8],
};
// Chwyty prawej ręki: nadgarstek, kierunek dłoni, kierunek od małego palca do wskazującego, dogięcie wskazującego i pozostałych (dwa stawy)
const CHWYTY = { klamki: null, dolny: [[.2310, .8960, -.5010], [-.08, -.20, -1], [-.30, .95, .05], [-14, -44], [16, 14]], gora: [[.118, .9880, -.4640], [.02, -.20, -1], [-1, .16, 0], [26, 20], [2, 0]], wiwat: [[.50, 1.93, -.10], [.34, 1, -.12], [-1, .30, .25], [-14, -28], [-40, -48]] };
// Zębatki kasety i promień podziałowy (m); łańcuch w pliku leży na 52 i 19
export const KASETA = [34, 30, 27, 24, 21, 19, 17, 15, 14, 13, 12, 11], prom = z => .00635 / sin(Math.PI / z), zebX = i => .0190 + i * .00196;
const R52 = .1055, R19 = prom(19), X19 = zebX(5), WOZ = [X19, TYL[1] - .0655, TYL[2] + .0130];
export class Szkielet {
  constructor(j) {
    this.nr = Object.fromEntries([...j.kosci.map(k => k.n), ...j.rower].map((n, i) => [n, i])); this.k = j.kosci; this.o0 = j.kosci.map(k => k.o); this.F0t = j.kosci.map(k => mt(k.F)); this.F0 = j.kosci.map(k => k.F); this.ile = j.kosci.length + j.rower.length;
    const o = n => this.o0[this.nr[n]]; this.bio0 = mix(o('udoL'), o('udoP'), .5); this.gl0 = j.glowa; this.B = {};
    for (const s of 'LP') { const x = s === 'P' ? 1 : -1; this.B[s] = { x, u1: hypot(...od(o('podudzie' + s), o('udo' + s))), u2: hypot(...od(o('stopa' + s), o('podudzie' + s))), r1: hypot(...od(o('przed' + s), o('ramie' + s))), r2: hypot(...od(o('dlon' + s), o('przed' + s))), dl: this.F0[this.nr['dlon' + s]] }; }
    this.b = mix(o('ramieL'), o('ramieP'), .5);
  }
  kosc(out, i, A, o, o0) { const t = od(o, mv(A, o0)); out.set([A[0], A[1], A[2], 0, A[3], A[4], A[5], 0, A[6], A[7], A[8], 0, t[0], t[1], t[2], 1], i * 16); }
  // tęższy albo szczuplejszy: kończyny w poprzek osi, tułów wszerz i w głąb; masa 1 = bez zmian
  budowa(masa, bark = 1) {
    const g = {}; if (Math.abs(masa - 1) + Math.abs(bark - 1) < .004) return null; for (const k of this.k) { const n = k.n.replace(/[LP]$/, ''), F = k.F, w = { miednica: [masa, 1, masa], brzuch: [masa, 1, masa ** 1.3], klatka: [bark * (1 + masa) / 2, 1, masa], ramie: [1, masa, masa], przed: [1, (1 + masa) / 2, (1 + masa) / 2], udo: [1, masa, masa], podudzie: [1, (1 + masa) / 2, (1 + masa) / 2] }[n]; if (w) g[k.n] = mm(F.map((v, i) => v * w[Math.floor(i / 3)]), mt(F)); }
    return g;
  }
  wPoprzek(n, m) { const F = this.F0[this.nr[n]]; return mm(F.map((v, i) => i < 3 ? v : v * m), this.F0t[this.nr[n]]); }
  // p: { postawa: 12 liczb, chwyt: {nazwa: udział}, f korba, kolo, przech (kołysanie ramy), ster, ham:[lewy, prawy], stoi, glowa:[obrót, skłon, przechył], bok, oddech, siodlo }
  licz(p, out) {
    let bu = p.budowa; if (p.siodlo) { const z = Math.min(1, Math.abs(p.zg || 0)) * p.siodlo; bu = { ...bu }; for (const s of 'LP') { bu['nadg' + s] = this.wPoprzek('nadg' + s, 1 - .08 * z); bu['przed' + s] = this.wPoprzek('przed' + s, .96 - .24 * z); bu['ramie' + s] = this.wPoprzek('ramie' + s, .92 - .38 * z); } } // z siodła w przechyle ręka jest tuż przy obiektywie
    const { nr, o0, B } = this, q = p.postawa, S = Rz(p.przech || 0), mo = p.moc ?? .5, K = (n, A, o) => this.kosc(out, nr[n], bu?.[n] ? mm(A, bu[n]) : A, o, o0[nr[n]]), R = (n, A, o, o0_) => this.kosc(out, nr[n], A, o, o0_), st = p.stoi || 0, si = p.siodlo || 0;
    // rower
    R('rama', S, [0, 0, 0], [0, 0, 0]); const Ks = mm(S, Ro(OSK, p.ster || 0)), gl = mv(S, GLO), zK = v => dod(gl, mv(Ks, od(v, GLO))); R('kier', Ks, gl, GLO); R('przod', mm(Ks, Rx(p.kolo || 0)), zK(PRZ), PRZ); R('tyl', mm(S, Rx(p.kolo || 0)), mv(S, TYL), TYL);
    const aP = p.f + 4.712389; R('korba', mm(S, Rx(Math.PI / 2 - aP)), mv(S, BB), BB); for (const s of 'LP') { const x = B[s].x, z0 = [x * .203, .938, -.660]; R('klamka' + s, mm(Ks, Rx(-.26 * (p.ham ? p.ham[x > 0 ? 1 : 0] : 0))), zK(z0), z0); }
    { // napęd: łańcuch na wybranym blacie i zębatce, wózek przerzutki napina resztę
      const b = p.bieg || { r1: R52, x1: 0, r2: R19, x2: X19, kas: 0 }, sk = (o, g, dx) => [[1, 0, 0, 0, g, 0, 0, 0, g], [o[0] + dx, o[1], o[2]]], ust = (n, [A, o], o_) => R(n, mm(S, A), mv(S, o), o_), k1 = [b.x2, TYL[1] - b.r2 - .0269, WOZ[2] + (b.r2 - R19) * .12];
      ust('lanP', sk(BB, b.r1 / R52, b.x1), BB); ust('lanT', sk(TYL, b.r2 / R19, b.x2 - X19), TYL); ust('kaseta', [Rx(b.kas), TYL], TYL); ust('wozek', [Rx(max(-.72, min(.5, 9.5 * (b.r1 - R52 + b.r2 - R19)))), k1], WOZ);
    }
    // tułów: biodra trochę pracują razem z korbą, w stójce wyraźnie
    const kol = (p.kol ?? 1) * (p.rytm ?? 1), fala = sin(aP - .35), si_ = 1 - .75 * si, sa = 1 - st, H = [(p.bok || 0) * .5 + (.024 * st - (.003 + .004 * mo) * sa) * fala * kol * si_, q[0] + (.014 * st * cos(2 * aP + .5) + .0015 * sa * mo * cos(2 * aP)) * kol * si_, q[1] + .012 * st * cos(2 * aP) * kol * si_], Am = mm(Ry((.012 + .020 * mo + .05 * st) * fala * kol), mm(Rz((-.014 - .024 * mo - .030 * st) * fala * kol - (p.zg || 0) * .03), Rx(-q[2] * ST)));
    let oM = dod(H, mv(Am, od(o0[nr.miednica], this.bio0))); const dz = (n, A, r, Ar, or) => dod(or, mv(Ar, od(o0[nr[n]], o0[nr[r]]))), od_ = p.oddech || 0, zg = p.zg || 0;
    const Ab = mm(Rz(-zg * .045), Rx(-(q[3] + od_ * .6) * ST)), Ak = mm(Ry(-(.010 + .018 * mo + .040 * st) * fala * kol - zg * .05), mm(Rz(-zg * .07 + ((p.garb || 0) + (.008 + .016 * mo) * sa - .030 * st) * fala * kol), Rx(-(q[4] - od_) * ST)));
    let oB = dz('brzuch', Ab, 'miednica', Am, oM), oK = dz('klatka', Ak, 'brzuch', Ab, oB); const g = p.glowa || [0, 0, 0], Asz = mm(Ry(g[0] * .45), mm(Rz(g[2] * .5), Rx(-(q[5] + g[1] * .45) * ST))), Agl = mm(Ry(g[0]), mm(Rz(g[2] + .010 * mo * fala * kol), Rx(-(q[6] + g[1] + (.5 * mo + 1.2 * st) * cos(2 * aP) * kol) * ST)));
    const barki = {}; for (const s of 'LP') { const Ao = mm(Ak, Ry(B[s].x * (q[11] + od_ * .5) * ST)), oO = dz('obojczyk' + s, Ao, 'klatka', Ak, oK); barki[s] = { Ao, oO, S: dod(oO, mv(Ao, od(o0[nr['ramie' + s]], o0[nr['obojczyk' + s]]))) }; }
    let As_ = Asz, Ag_ = Agl, Ak_ = Ak; const no = (p.nogi || [0, 0, 0]).map(v => v * si);
    if (si) { // z siodła barki stoją pod okiem i obracają się ze wzrokiem, żeby skraj rękawa nigdy nie wszedł w kadr; biodra i brzuch zostają na siodle, za kadrem
      const m = mix(barki.L.S, barki.P.S, .5), c = mix(m, p.oko, si), Y = Ry(-(p.wzrok || 0) * si), prz = v => dod(c, mv(Y, od(v, m))); oK = prz(oK); Ak_ = mm(Y, Ak); As_ = mm(Y, Asz); Ag_ = mm(Y, Agl); for (const s of 'LP') { barki[s].oO = prz(barki[s].oO); barki[s].S = prz(barki[s].S); barki[s].Ao = mm(Y, barki[s].Ao); } const bi_ = p.biodra || [0, 0, 0]; oM = dod(oM, bi_, si); oB = dod(oB, bi_, si); }
    K('miednica', Am, oM); K('brzuch', Ab, oB); K('klatka', Ak_, oK); const oS = dz('szyja', As_, 'klatka', Ak_, oK); K('szyja', As_, oS); K('glowa', Ag_, dz('glowa', Ag_, 'szyja', As_, oS)); this.okoS = dod(oS, mv(Ag_, od([0, 1.515, -.46], o0[nr.szyja])));
    for (const s of 'LP') {
      // ręka
      const { x, r1, r2, u1, u2, dl } = B[s], { Ao, oO, S: Sb } = barki[s]; K('obojczyk' + s, Ao, oO); let W = [0, 0, 0], o = [0, 0, 0], bo = [0, 0, 0], w1 = 0, w2 = 0, p1 = 0, p2 = 0;
      for (const n in p.chwyt) { const u = p.chwyt[n]; if (u < .001) continue; const c = CHWYTY[n], M = n === 'wiwat' ? JED : Ks, z = v => mv(M, [v[0] * x, v[1], v[2]]); if (!c) { W = dod(W, zK(o0[nr['dlon' + s]]), u); o = dod(o, mv(Ks, dl.slice(0, 3)), u); bo = dod(bo, mv(Ks, dl.slice(3, 6)), u); } else { W = dod(W, n === 'wiwat' ? [c[0][0] * x, c[0][1], c[0][2]] : zK([c[0][0] * x, c[0][1], c[0][2]]), u); o = dod(o, z(c[1]), u); bo = dod(bo, z(c[2]), u); w1 += c[3][0] * u; w2 += c[3][1] * u; p1 += c[4][0] * u; p2 += c[4][1] * u; } }
      if (p.lukChwytu) W = dod(W, [x * .03 * p.lukChwytu, .022 * p.lukChwytu, 0]);
      const Fd = rama(o, bo), Ad = mm(Fd, this.F0t[nr['dlon' + s]]); let d = od(W, Sb), l = hypot(...d); const sk = max(1, l / ((r1 + r2) * .985)), a1 = r1 * sk, a2 = r2 * sk; d = jd(d); const e = (a1 * a1 - a2 * a2 + l * l) / (2 * l), h = sqrt(max(0, a1 * a1 - e * e)), bi = [q[7] * x, q[8], q[9]], pb = jd(dod(bi, d, -il(bi, d))), E = dod(dod(Sb, d, e), pb, h), zz = we(pb, d), zn = il(we(od(E, Sb), od(W, E)), zz) < 0 ? zz.map(v => -v) : zz;
      const rozc = (F, A0) => mm(sk > 1.001 ? F.map((v, i) => i < 3 ? v * sk : v) : F, A0), F1 = rama(od(E, Sb), zn), F2 = rama(od(W, E), zn); K('ramie' + s, rozc(F1, this.F0t[nr['ramie' + s]]), Sb); const A2 = rozc(F2, this.F0t[nr['przed' + s]]); K('przed' + s, A2, E);
      { const u = F2.slice(0, 3), b0 = mv(mm(F2, this.F0t[nr['przed' + s]]), dl.slice(3, 6)), b1 = Fd.slice(3, 6), v0 = jd(dod(b0, u, -il(b0, u))), v1 = jd(dod(b1, u, -il(b1, u))), kt = Math.atan2(il(we(v0, v1), u), il(v0, v1)); K('nadg' + s, mm(Ro(u, kt * .55), A2), dod(E, mv(mm(Ro(u, kt * .55), A2), od(o0[nr['nadg' + s]], o0[nr['przed' + s]])))); }
      K('dlon' + s, Ad, W); const hm = p.ham ? p.ham[x > 0 ? 1 : 0] : 0; for (const [a, b, k1, k2] of [['wsk1', 'wsk2', w1 + hm * 10, w2 + hm * 16], ['pal1', 'pal2', p1, p2]]) { const i1 = nr[a + s], i2 = nr[b + s], Aa = mm(Ad, Ro(this.F0[i1].slice(3, 6), -x * k1 * ST)), oa = dod(W, mv(Ad, od(o0[i1], o0[nr['dlon' + s]]))), Ac = mm(Aa, Ro(this.F0[i2].slice(3, 6), -x * k2 * ST)); K(a + s, Aa, oa); K(b + s, Ac, dod(oa, mv(Aa, od(o0[i2], o0[i1])))); }
      // noga: stopa pochyla się z kątem korby, kolano wynika z długości uda i podudzia
      const a = p.f + (x > 0 ? 4.712389 : 1.570796), pal = (lerp(12, 18, kol) - (9 + 4 * mo) * cos(a - 1.35) * lerp(.35, 1, kol) + 6 * st * sin(a) + (p.pieta || 0)) * ST, As = mm(S, Rx(-(pal - .0997))), pe = mv(S, dod(BB, [x * .127, KOR * cos(a), -KOR * sin(a)])), Wk = dod(pe, mv(As, [-x * .009, .108, .118])); K('stopa' + s, As, Wk); { const e0 = [x * .0705, BB[1], BB[2] - x * KOR]; R('pedal' + s, As, mv(S, dod(BB, [x * .0705, KOR * cos(a), -KOR * sin(a)])), e0); }
      const Hb = dod(oM, mv(Am, od(o0[nr['udo' + s]], o0[nr.miednica]))); d = od(Wk, Hb); l = hypot(...d); const sn = max(1, l / ((u1 + u2) * .992)), b1 = u1 * sn, b2 = u2 * sn; d = jd(d); const en = (b1 * b1 - b2 * b2 + l * l) / (2 * l), hn = sqrt(max(0, b1 * b1 - en * en)), bk = [x * q[10] - zg * .10 * (x * zg > 0 ? 1.6 : .3), .4, -1], pn = jd(dod(bk, d, -il(bk, d))), Kn = dod(dod(dod(Hb, d, en), pn, hn), no); let zk = we(pn, d); if (zk[0] < 0) zk = zk.map(v => -v);
      const noga = (n, A, C, u) => K(n + s, mm(rama(od(C, A), zk).map((v, i) => i < 3 && si ? v * hypot(...od(C, A)) / u : v), this.F0t[nr[n + s]]), A); noga('udo', Hb, Kn, u1); noga('podudzie', Kn, Wk, u2); // z siodła kolana są bliżej kierownicy, więc uda się wydłużają
      if (p.diag) (p.diag[s] = { kolano: Kn, biodro: Hb, lokiec: E, bark: Sb, nadg: W, sn, sk, zgK: 180 - Math.acos(max(-1, min(1, il(jd(od(Hb, Kn)), jd(od(Wk, Kn)))))) / ST, zgL: 180 - Math.acos(max(-1, min(1, il(jd(od(Sb, E)), jd(od(W, E)))))) / ST });
    }
    if (!si) for (let i = 13; i < out.length; i += 16) out[i] += .02; // siatka jezdni leży 2 cm nad punktem drogi (swiat.js), bez tego opony są w nią wcięte
    return out;
  }
}
