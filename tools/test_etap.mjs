// Cały etap bez grafiki: Gavia, Mortirolo i Stelvio z decyzjami po drodze. node tools/test_etap.mjs [ziaren] [od ziarna] [styl] [typ]
// SLAD=co ile sekund (jeden przejazd), DZ=1 dziennik, TELEFON=1 mniejszy peleton. Dwa procesy naraz: drugi z innym „od ziarna”; WY=plik dopisuje wyniki, SUMA=plik[,plik] tylko podlicza.
import fs from 'fs'; import { Rower, KOLARZE, vBezp, G, wTlumie } from '../src/fizyka.js'; import { Wyscig } from '../src/wyscig.js'; import { Peleton } from '../src/peletonik.js'; import { Autopilot } from '../src/autopilot.js'; import * as E from '../src/etap.js'; import { droga, plik, rysunek } from './test_peleton.mjs'; import { Droga } from '../src/fizyka.js';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), kat = a => Math.atan2(Math.sin(a), Math.cos(a)), DR = [droga(1), droga(2)];
{ const { j, d } = plik('teren-ucieczka.dat'); DR.push({ dr: new Droga(d, j.meta, j.agrafki), start: j.start, szczyt: j.szczyt, id: 'ucieczka' }); const D = DR[2]; D.dr.tlum = [{ od: D.szczyt - 170, do: D.szczyt - 12, pol: 1.7 }]; D.vb = Float32Array.from({ length: D.dr.n }, (_, i) => vBezp(D.dr, i)); }
// Człowiek przy klawiaturze: skręt jest albo go nie ma, na wszystko odpowiada z opóźnieniem. `patrzy`: co ile sekund ocenia, gdzie jest miejsce.
export const STYLE = {
  'bez głowy': { o: .36, patrzy: 9, z: .97, sch: false }, przeciętny: { o: .27, patrzy: 1.6, z: 1.06, sch: true }, mądry: { o: .2, patrzy: .6, z: 1.13, sch: true }, automat: { auto: true },
};
const los = z => { let x = 1 + z * 48271 % 2147483645; for (let i = 0; i < 4; i++) x = x * 16807 % 2147483647; return () => (x = x * 16807 % 2147483647) / 2147483647; };
// skręt klawiszem do punktu `L` metrów dalej, w odsunięciu `cel`
const kieruj = (dr, r, cel, L) => { const p = dr.punkt(r.s + L, cel, {}), e = kat(Math.atan2(p.pz - r.z, p.px - r.x) - r.th), f = Math.atan(2 * Math.sin(e) / L * Math.max(r.v * r.v, 5.2) / G) - r.fi; return Math.abs(f) < .06 ? 0 : Math.sign(f); };
// Oczy w peletonie: kto jest na danym pasie i jak daleko.
function pas(w, r, c) { const A = w.A; let d0 = 14, kto = -1; for (let q = A.poz[w.J] - 1; q >= 0; q--) { const j = w.ord[q], d = A.s[j] - r.s; if (d > 14) break; if (d > .6 && Math.abs(A.off[j] - c) < .55 && d < d0) { d0 = d; kto = j; } } return [d0, kto]; }
function bokWolny(w, r, c) { const A = w.A; for (let q = Math.max(0, A.poz[w.J] - 6); q < Math.min(w.ord.length, A.poz[w.J] + 6); q++) { const j = w.ord[q]; if (j === w.J) continue; const d = A.s[j] - r.s; if (Math.abs(d) < 1.8 && (A.off[j] - r.off) * (A.off[j] - c) < 0) return false; if (Math.abs(d) < 1.8 && Math.abs(A.off[j] - c) < .5) return false; } return true; }
function wPeletonie(S, st, w, r, t, rnd) {
  const dr = w.dr, A = w.A, L = Math.max(3.2, r.v * .8), hw = dr.wez(r.s + L, {}).hw - .5, D = w.decyzja, mad = S === STYLE.mądry, sred = S === STYLE.przeciętny, q = { skret: 0, przod: 0, tyl: 0, tuck: false, pedal: .5, calosc: false }, n = r.nogi, poz = w.pozycja, gl = w.doGlownej;
  // odpowiedź na pytanie: mądry patrzy na nogi, miejsce i na to, ile zostało; przeciętny rzuca monetą
  if (D && D !== st.D) { st.D = D; st.dT = t; const T = D.id; st.wola = mad ? (T === 'zwezenie' ? poz > 26 && n > .5 : T === 'ucieczka' ? n > .62 && poz < 34 && rnd() < .6 : T === 'atak' ? n > .5 && w.zGrupy < 14 : T === 'kontra' ? n > .52 && w.zGrupy < 12 && rnd() < .75 : T === 'sartori' ? gl > 5 || n < .2 : false) : sred ? rnd() < .45 : rnd() < .5; st.wola = st.wola ? 'a' : 'b'; }
  const idz = st.wola === 'a' && st.D && t - st.dT > (mad ? .5 : .9), T = st.D?.id, trwa = t - st.dT;
  // ile nóg
  const [dP, kP] = pas(w, r, r.off), slaby = kP >= 0 && A.stan[kP] > 0; let g = .5; // trzymanie klawisza samo pilnuje koła
  if (S === STYLE['bez głowy']) g = t % 23 < 1.2 ? 0 : t % 17 < 3 && n > .3 ? 1 : .5;
  else {
    const luka = dP - 2.7; if (mad) { if (luka > 6 && n > .12) g = .9; else if (luka > 2.2 && n > .35) g = .72; } else if (luka > 1.2 && n > .2) g = luka > 3 ? 1 : .8; if (mad && gl <= 1 && w.zGrupy < (w.akt === 1 ? 22 : 8) && dP < 5 && !idz) g = .5;
    if (idz && T === 'zwezenie' && r.s < w.zw && n > (mad ? .4 : .25)) g = mad ? .82 : 1; if (idz && T === 'ucieczka' && trwa < (mad ? 22 : 14) && n > .25) g = 1; if (idz && T === 'atak' && trwa < 14 && n > .2) g = 1; if (idz && T === 'kontra' && trwa < (mad ? 20 : 12) && n > .22) g = 1;
    if (st.wola === 'b' && T === 'zwezenie' && r.s < w.zw + 40 && dP < 8) g = .5; // kto postanowił oszczędzać, oszczędza
    if (gl > 1.5 && n > .12) g = mad ? (n > .3 || dP > 9 ? .9 : .5) : .8; if (mad && w.akt === 2 && r.s > w.meta - 140 && n > .1) g = 1; if (r.pusto) g = .5;
    if (idz && T === 'sartori' || mad && w.akt === 1 && gl > 3 && n < .5 && w.pomocnik.zostalo > 0 || mad && w.akt === 1 && T === 'zwezenie' && st.wola === 'a' && trwa > 2 && trwa < 3 || mad && w.akt === 2 && gl > 4 && w.ek.some(k => k.jest && !k.zuzyty)) if (t - (st.pom ?? -9) > 4) { st.pom = t; w.pomoc(); }
  }
  // którędy
  if (t > (st.nast ?? 0) || st.cel === undefined) {
    st.nast = t + S.patrzy * (.8 + .4 * rnd()); if (S === STYLE['bez głowy']) st.cel = clamp((rnd() - .5) * 1.4, -hw, hw); else {
      let naj = r.off, k0 = 1e9; const napor = (g > .7 || slaby || gl > 1 || poz > w.ilu * .5 ? 1 : .35); for (let c = -hw; c <= hw + .01; c += .3) { const [d, j] = pas(w, r, c); let k = .35 * Math.abs(c - r.off) + (bokWolny(w, r, c) ? 0 : 5); k -= napor * Math.min(9, d) * .32; if (j >= 0) { if (mad && A.stan[j] === 1) k += 1.6; if (A.stan[j] === 2) k += 2.4; k -= clamp(A.v[j] - r.v, -1, 1) * .8 * (mad ? 1 : .5); if (mad && A.rola[j] === 8 && idz) k -= 1.5; } if (j < 0) k += napor > .9 && g > .7 ? 0 : 2; if (k < k0) { k0 = k; naj = c; } } st.cel = naj;
      if (idz && trwa < 22 && ['ucieczka', 'atak', 'kontra'].includes(T)) { let d0 = 16; for (let i = 0; i < w.J; i++) { const d = A.s[i] - r.s; if (d > .8 && d < d0 && (A.rola[i] === 2 || A.rola[i] === 6)) { d0 = d; st.cel = A.off[i] + (d < 3 ? 0 : clamp(r.off - A.off[i], -.3, .3)); st.nast = t + .3; } } } // za kołem tego, kto odskakuje
      if (w.w2) { const p = w.im.find(x => x.id === w.w2); if (p && p.s > r.s && p.s - r.s < 12) { st.cel = p.off; st.nast = t + .3; } } } }
  if (dP < 1.9 && kP >= 0 && A.v[kP] < r.v - .5) q.tyl = .6; q.pedal = q.tyl ? 0 : g; q.skret = kieruj(dr, r, clamp(st.cel, -hw, hw), L); return q;
}
// Finał: jak w test_wyscig, dwa poziomy jazdy i Sartori, gdy ma jeszcze zmiany.
function naStelvio(S, st, w, r, t, D) {
  const dr = w.dr, pod = r.s < w.szczyt, L = Math.max(pod ? 4 : 5, r.v * .75), c = dr.wez(r.s + L, {}); let cel = 1 + Math.sign(c.k) * Math.min(1, Math.abs(c.k) * 14) * .9; const ry = w.ry, mad = S === STYLE.mądry, sred = S === STYLE.przeciętny;
  if (pod) { let k = null; for (const o of ry) { const d = o.s - r.s; if (d > .5 && d < 9 && o.tryb !== 'zmiana' && (!k || o.s < k.s)) k = o; } if (w.w.tryb === 'ciagnie' && w.w.s > r.s) k = w.w; cel = k ? k.off : clamp(1 - c.k * 5, -1.5, 1.8); }
  const vb = D.vb[Math.floor(r.s + 2)] * S.z * st.forma, kogo = ry.some(o => o.atak && o.s > r.s - 3 && o.s - r.s < 16), doS = w.szczyt - r.s, ucieka = ry.reduce((a, o) => Math.max(a, o.s - r.s), 0), dol = prog => r.v > vb - 1 ? 0 : r.v < r.typ.obroty + 2 && r.nogi > prog && !r.pusto && r.bomba <= 0 ? 1 : .5, AT = { goral: 300, wszechstronny: 270, zjazdowiec: 190 }[r.typ.id]; let ped;
  if (pod) ped = mad ? (doS < AT && r.nogi > .05 || r.nogi > .5 && kogo || ucieka > 14 && r.nogi > .35 ? 1 : .5) : sred ? (r.nogi > .4 && kogo || doS < 260 && r.nogi > .15 ? .85 : .5) : (r.nogi > .5 && t % 40 < 8 ? .8 : t % 23 < 1.5 ? 0 : .5); else ped = mad ? dol(r.s > dr.meta - 1000 ? .02 : .15) : sred ? Math.min(.85, dol(.2)) : r.v > vb - 2 || r.v > 12 ? 0 : .5; if (r.pusto) ped = Math.min(ped, .5);
  if (ped > .6 && pod) { let k = null; for (const o of ry) { const d = o.s - r.s; if (d > .3 && d < 7 && (!k || o.s < k.s)) k = o; } if (k && Math.abs(cel - k.off) < 1.1) cel = k.off + (k.off > 0 ? -1.2 : 1.2); }
  if (pod && w.pomocnik.zostalo > 0 && !w.pomocnik.ciagnie && t - (st.pom ?? -99) > 25 && (mad ? ucieka > 22 || r.nogi < .45 || doS < 330 : sred ? ucieka > 30 || r.nogi < .3 : t > 120)) { st.pom = t; w.pomoc(); }
  cel = clamp(cel, -(c.hw - .7), c.hw - .7); if (wTlumie(dr, r.s + L)) cel = clamp(cel, -.9, .9);
  return { skret: kieruj(dr, r, cel, L), przod: !pod && r.v > vb * 1.05 ? 1 : 0, tyl: !pod && r.v > vb ? 1 : 0, tuck: !pod && S.sch && r.v < vb - 1 && r.v > 10, pedal: ped, calosc: false };
}
export function akt(nr, et, styl, typ, rnd) {
  const D = DR[nr], T = KOLARZE[typ], S = STYLE[styl], w = new (nr < 2 ? Peleton : Wyscig)(D.dr, null, { id: D.id, szczyt: D.szczyt, typ: T, wasko: D.wasko, telefon: !!process.env.TELEFON }), r = new Rower(D.dr, T), we = { skret: 0, przod: 0, tyl: 0, pedal: 0, tuck: false, calosc: false }, kol = [], st = { forma: 1 + (rnd() - .5) * .04 }; w.poz = 0;
  r.reset(D.start); r.typ = w.typ = T; w.stan = structuredClone(et); w.nowy(D.start, r, et.ziarno); const au = S.auto ? new Autopilot(D.dr, { szczyt: D.szczyt, meta: D.dr.meta, ziarno: et.ziarno, typ: T }) : null; let n = 0, ost = 0, up = 0, lezy = 0; const W = { cisza: 0, moc: 0, mN: 0, pel: 0 }; let ostZ = 0, nd = 0;
  while (r.s < D.dr.meta && w.ja.t === null && n < 120 * 1100) {
    const t = n / 120; if (au) w.tyk(r, we, au); else { if (n % 6 === 0) { const q = nr < 2 ? wPeletonie(S, st, w, r, t, rnd) : naStelvio(S, st, w, r, t, D); kol.push([t + S.o, q]); while (kol.length && kol[0][0] <= t) Object.assign(we, kol.shift()[1]); } w.tyk(r, we); if (r.upadek) { if (!lezy) up++; if ((lezy += 1 / 120) > 1.5) { lezy = 0; w.wstan(r); } } } n++;
    if (n % 12 === 0) { w.radio(); while (nd < w.dziennik.length) { const e = w.dziennik[nd++]; if (nr === 2 || WAZNE.has(e.co) && (e.kto === 'ty' || e.komu === 'ty' || !e.s || Math.abs(e.s - r.s) < 60)) { if (t - ostZ > W.cisza) { W.cisza = t - ostZ; W.gdzie = Math.round(r.s); } if (t - ostZ > 1) W.ile = (W.ile || 0) + 1; ostZ = t; } } } if (nr < 2 && n % 12 === 0 && w.glowna) { const v = w.glowna.v, sl = w.sr[Math.floor(w.glowna.s)]; W.moc += v * (G * sl + .049 + .0017 * v * v); W.mN++; }
    if (process.env.SLAD && t > ost) { ost += +process.env.SLAD; if (process.env.RYS && nr === +(process.env.AKT || 1) - 1 && t >= +(process.env.OD || 0)) { const A = w.A, L = []; for (let i = 0; i <= w.J; i++) if (Math.abs(A.s[i] - r.s) < 90) L.push({ s: A.s[i], off: A.off[i], st: A.stan[i], d: A.druz[i], ty: i === w.J, im: i >= w.n && i < w.J }); (w.KL ||= []).push({ czolo: r.s + 86, L }); if (w.KL.length === 26) { fs.writeFileSync(process.env.RYS, rysunek(w, w.KL)); process.exit(); } } console.log(`${t.toFixed(0).padStart(4)}s ${(r.s - D.start).toFixed(0).padStart(5)}m ${(r.v * 3.6).toFixed(0)}km/h ${(w.sr[Math.floor(r.s)] * 100).toFixed(0)}% nogi ${r.nogi.toFixed(2)} ped ${we.pedal.toFixed(1)} kolo ${r.oslona.toFixed(1)} off ${r.off.toFixed(1)}${r.pusto ? ' PUSTO' : ''}${r.bomba > 0 ? ' BOMBA' : ''} ` + (nr < 2 ? `poz ${w.pozycja} ${w.wGrupieGracza} do gł ${w.doGlownej.toFixed(1)} | ` + w.grupy.map(g => `${g.id} ${g.ile} +${g.strata.toFixed(0)}`).join(', ') + (process.env.UC && w.ucK ? ' || uc ' + w.ucK.map(i => `${(w.A.s[i] - r.s).toFixed(0)}m r${w.A.rola[i]} ${w.A.off[i].toFixed(1)}`).join(' ') : '') : `m${w.miejsce} | ` + w.ry.map(a => `${a.nazwa.slice(0, 4)} ${(a.s - r.s).toFixed(0)}m ${a.nogi.toFixed(2)}`).join(' '))); }
  }
  W.cisza = Math.max(W.cisza, n / 120 - ostZ); for (let i = 0; nr === 2 && i < 60 * 40 && w.ry.some(a => a.t === null); i++) w.dalej(r); const wy = w.wynik(); if (process.env.DZ) for (const e of w.dziennik) console.log(`   ${e.t.toFixed(1)} ${e.s} ${e.co} ${e.kto ?? ''} ${e.komu ?? ''} ${typeof e.ile === 'number' ? Math.round(e.ile * 10) / 10 : ''}`);
  return { w, wy, t: n / 120, up, cisza: W.cisza, gdzie: W.gdzie, co: n / 120 / Math.max(1, W.ile || 1), wkg: W.moc / Math.max(1, W.mN), nogi: r.nogi };
}
const WAZNE = new Set(['pytanie', 'decyzja', 'skutek', 'zwezenie', 'puscil', 'odcieci', 'doskok', 'grupa', 'miejsce', 'rampa', 'atak', 'goni', 'dogonil', 'ucieczka', 'zlapani', 'pociag', 'bokiem', 'zmiana', 'odpada', 'ogladaja', 'winda_rusza', 'winda_koniec', 'styk', 'bomba', 'gleba', 'agrafka', 'na_kole', 'roznica', 'premia', 'szeroko', 'lider', 'zmiana_lidera', 'dziura']);
export function etap(styl, typ, ziarno) {
  const rnd = los(ziarno * 31 + styl.length), wy = { styl, typ, z: ziarno, akty: [], droga: [] }; let et = E.nowyEtap(ziarno, KOLARZE[typ]);
  for (let nr = 0; nr < 3; nr++) {
    const we = { nogi: et.nogi, luz: et.luz, sar: et.sartori }, a = akt(nr, et, styl, typ, rnd), po = E.poAkcie(et, a.w); wy.akty.push({ m: a.wy.miejsce, gr: nr < 2 ? po.grupa : null, luz: nr < 2 ? po.luz : a.wy.strata, nogi: +a.nogi.toFixed(2), we, t: Math.round(a.t), cisza: Math.round(a.cisza), gdzie: a.gdzie, co: +a.co.toFixed(1), wkg: +a.wkg.toFixed(2), up: a.up, dz: a.w.slad?.dziury, zw: a.w.slad?.zwezenie }); for (const d of nr < 2 ? a.wy.decyzje : []) wy.droga.push(d.id + ':' + d.wybor);
    if (process.env.SLAD) console.log(`== akt ${nr + 1}: ${JSON.stringify(wy.akty[nr])} ${a.wy.zdanie}`); if (nr === 2) { wy.m = a.wy.miejsce; break; }
    const L = E.wybory(po), S = STYLE[styl], w = S === STYLE.mądry ? (po.luz > 3 ? L.find(x => x.id === 'przod') || L[1] : po.nogi < .45 ? L[0] : rnd() < .5 ? L[0] : L[2] || L[1]) : styl === 'automat' ? L.find(x => x.domyslny) : L[Math.floor(rnd() * L.length)]; wy.droga.push('dolina' + (nr + 1) + ':' + w.id); et = E.miedzy(po, w.id).stan;
  }
  return wy;
}
export function podlicz(W) {
  const sr = (L, f) => L.reduce((a, x) => a + f(x), 0) / Math.max(1, L.length); for (const styl of [...new Set(W.map(x => x.styl))]) for (const typ of [...new Set(W.filter(x => x.styl === styl).map(x => x.typ)), 'razem']) {
    const L = W.filter(x => x.styl === styl && (typ === 'razem' || x.typ === typ)), wy = L.filter(x => x.m === 1), gr = nr => { const o = {}; for (const x of L) o[x.akty[nr].gr] = (o[x.akty[nr].gr] || 0) + 1; return Object.entries(o).map(([k, v]) => `${k} ${Math.round(100 * v / L.length)}%`).join(' '); };
    console.log(`${styl.padEnd(11)} ${typ.padEnd(14)} n${L.length} wygrane ${Math.round(100 * wy.length / L.length)}% podium ${Math.round(100 * L.filter(x => x.m < 4).length / L.length)}% śr. miejsce ${sr(L, x => x.m).toFixed(2)} | Gavia: ${gr(0)}, poz ${sr(L, x => x.akty[0].m).toFixed(0)}, dziur ${sr(L, x => x.akty[0].dz).toFixed(1)}, nogi ${sr(L, x => x.akty[0].nogi).toFixed(2)} | Mortirolo: ${gr(1)}, nogi ${sr(L, x => x.akty[1].we.nogi).toFixed(2)}>${sr(L, x => x.akty[1].nogi).toFixed(2)} | Stelvio wejście: nogi ${sr(L, x => x.akty[2].we.nogi).toFixed(2)} strata ${sr(L, x => x.akty[2].we.luz).toFixed(1)} s | cisza max ${[0, 1, 2].map(i => Math.max(...L.map(x => x.akty[i].cisza))).join('/')} s śr. ${[0, 1, 2].map(i => sr(L, x => x.akty[i].cisza).toFixed(0)).join('/')}, zdarzenie co ${[0, 1, 2].map(i => sr(L, x => x.akty[i].co).toFixed(1)).join('/')} s | czas ${[0, 1, 2].map(i => sr(L, x => x.akty[i].t).toFixed(0)).join('/')} s | W/kg kolarza ${[0, 1].map(i => (sr(L, x => x.akty[i].wkg) * 1.13).toFixed(2)).join('/')}`);
    if (typ === 'razem') { const D = {}; for (const x of wy) for (const d of x.droga) D[d] = (D[d] || 0) + 1; const Z = {}; for (const x of L) for (const d of x.droga) Z[d] = (Z[d] || 0) + 1; console.log('   decyzje (wygrane/razem): ' + Object.keys(Z).sort().map(k => `${k} ${D[k] || 0}/${Z[k]}`).join(', ')); console.log(`   różnych dróg do wygranej: ${new Set(wy.map(x => x.droga.join(' '))).size} z ${wy.length}`); }
  }
}
if (import.meta.url === 'file://' + process.argv[1]) {
  if (process.env.SUMA) podlicz(process.env.SUMA.split(',').flatMap(f => fs.readFileSync(f, 'utf8').trim().split('\n').map(x => JSON.parse(x)))); else {
    const ile = +(process.argv[2] || 40), od = +(process.argv[3] || 1), style = process.argv[4] ? process.argv[4].split(',') : ['bez głowy', 'przeciętny', 'mądry'], typy = process.argv[5] ? process.argv[5].split(',') : Object.keys(KOLARZE), W = []; for (const styl of style) for (let z = od; z < od + ile; z++) { const x = etap(styl, typy[z % typy.length], z); W.push(x); if (process.env.WY) fs.appendFileSync(process.env.WY, JSON.stringify(x) + '\n'); } podlicz(W); }
}
