// Cały etap królewski: co gracz wnosi z przełęczy na przełęcz i co dzieje się na kilometrach, których nikt nie jedzie. Sam JSON, bez grafiki i bez losowości spoza ziarna.
import { PRZELECZE } from './mapa.js';
const { min, max, round } = Math, clamp = (v, a, b) => min(b, max(a, v)), r1 = x => round(x * 10) / 10, r2 = x => round(x * 100) / 100;
export const AKTY = [{ id: 'gavia', nazwa: 'Passo Gavia', dat: 'teren-gavia.dat' }, { id: 'mortirolo', nazwa: 'Passo del Mortirolo', dat: 'teren-mortirolo.dat' }, { id: 'ucieczka', nazwa: 'Passo dello Stelvio', dat: 'teren-ucieczka.dat' }];
export const PUNKTY = [20, 15, 12, 10, 8, 6]; // premia górska, od pierwszego
const RYW = ['salcedo', 'ocampo', 'brandvold', 'hoekstra', 'lindner'], ZJ = { goral: -.6, wszechstronny: 0, zjazdowiec: 1 }; // kto umie zjeżdżać
const los = (z, n) => { let x = 1 + (Math.floor(z) * 7919 + n * 104729) % 2147483645; for (let i = 0; i < 6; i++) x = x * 16807 % 2147483647; return () => (x = x * 16807 % 2147483647) / 2147483647; };
const idTyp = t => (typeof t === 'string' ? t : t?.id) || 'wszechstronny', kop = o => JSON.parse(JSON.stringify(o));

export function nowyEtap(ziarno, typ) {
  return { ziarno, typ: idTyp(typ), akt: 0, nogi: 1, zapas: 1, miejsce: null, z: null, grupa: 'peleton', strata: 0, luz: 0, grupy: [], przewagaUcieczki: 0, gorskie: {}, ekipa: ['ekipa1', 'ekipa2'], sartori: 3, ucieczka: ['uciek1', 'uciek2', 'uciek3'], rywale: Object.fromEntries(RYW.map(id => [id, { nogi: 1, przed: 0, forma: 0 }])), historia: [] };
}
// `luz` to sekundy za grupą faworytów (ujemne: przed nią), `strata` to sekundy do czoła wyścigu.
export function poAkcie(stan, wys) {
  const s = kop(stan), w = wys.wynik(), nr = s.akt; if (nr >= 2) { s.historia.push({ akt: AKTY[2].id, miejsce: w.miejsce, z: w.z ?? 7, strata: r1(max(0, w.strata ?? 0)), grupa: null, premia: w.premiaMiejsce && w.premiaMiejsce <= 6 ? { miejsce: w.premiaMiejsce, pkt: PUNKTY[w.premiaMiejsce - 1] } : null, decyzje: [] }); s.akt = 3; return s; }
  const uc = wys.przewagaUc || 0, luz = w.strata; Object.assign(s, { nogi: r2(w.nogi), zapas: r2(w.nogi), miejsce: w.miejsce, z: w.z, grupa: w.grupa, luz: r1(luz), strata: r1(max(0, uc + luz)), przewagaUcieczki: r1(uc), sartori: nr === 1 ? wys.pomocnik.sartori : 3 });
  s.grupy = wys.grupy.slice(0, 5).map(g => ({ id: g.id, nazwa: g.nazwa, ile: g.ile, strata: r1(g.strata), kto: g.kto.slice(0, 8) })); if (nr === 0) s.ekipa = wys.ek.filter(r => r.jest && !r.zuzyty).map(r => r.id); s.ucieczka = wys.uc.filter(r => r.jest && r.s > (wys.glowna?.s ?? 0) - 5).map(r => r.id);
  for (const r of wys.ry) s.rywale[r.id] = { nogi: r2(r.nogi), przed: r1(clamp((r.s - wys.ja.s) / max(2.5, wys.ja.v), -90, 90)), forma: 0 };
  const pkt = w.miejsce <= 6 ? { miejsce: w.miejsce, pkt: PUNKTY[w.miejsce - 1] } : null; if (pkt) s.gorskie.ty = (s.gorskie.ty || 0) + pkt.pkt;
  s.historia.push({ akt: AKTY[nr].id, miejsce: w.miejsce, z: w.z, strata: s.strata, grupa: w.grupa, premia: pkt, zdanie: w.zdanie, decyzje: w.decyzje.map(d => ({ id: d.id, wybor: d.wybor, nazwa: d.nazwa, skutek: opis(d) })) }); s.akt = nr + 1; return s;
}
const miejsc = n => n === 1 ? '1 miejsce' : n < 5 ? `${n} miejsca` : `${n} miejsc`, sek = n => `${round(Math.abs(n))} s`;
function opis(d) {
  const x = d.skutek; if (x == null) return ''; if (d.id === 'zwezenie') return Math.abs(x) < 2 ? 'bez zmian' : x > 0 ? `${miejsc(round(x))} zysku` : `${miejsc(round(-x))} straty`;
  if (d.id === 'ucieczka') return Math.abs(x) < 2 ? 'ucieczka złapana' : x > 0 ? `${sek(x)} przewagi` : `ucieczka ma ${sek(x)}`; if (Math.abs(x) < 1.5) return 'bez różnicy'; return x > 0 ? `${sek(x)} zysku` : `${sek(x)} straty`;
}
// Decyzja na zjazd i dolinę: najwyżej trzy wyjścia, każde za coś.
export function wybory(s) {
  const za = s.luz > 3, przed = s.grupa === 'ucieczka' || s.luz < -4, st = s.akt === 2;
  const jedz = { id: 'jedz', nazwa: 'Jeść i pić', skutek: za ? 'więcej nóg, grupa nie poczeka' : przed ? 'więcej nóg, mniej przewagi' : 'więcej nóg, start z tyłu grupy' };
  const zjazd = { id: 'zjazd', nazwa: 'Zjazd na całość', skutek: za ? 'odrabiasz na zjeździe, ryzyko' : 'kilka sekund przewagi, ryzyko' };
  const przod = za ? { id: 'przod', nazwa: st ? 'Sartori ciągnie doliną' : 'Koledzy ciągną doliną', skutek: st ? 'mniejsza strata, zostaje mniej jego zmian' : 'mniejsza strata, nie będzie ich na Mortirolo' } : { id: 'przod', nazwa: 'Do przodu przed podjazdem', skutek: 'dobre miejsce, trochę nóg' };
  const L = [jedz, zjazd]; if (!za || (st ? s.sartori > 0 : s.ekipa.length > 0)) L.push(przod); (za && L[2] ? L[2] : s.nogi < .35 || !za ? jedz : zjazd).domyslny = true; return L;
}
// Zjazd z przełęczy, dolina i dojazd pod następną. Kto był z tyłu, w dolinie dochodzi, ale płaci za to nogami; ucieczka dostaje swoje minuty i potem je oddaje.
export function miedzy(stan, wybor) {
  const s = kop(stan), R = los(s.ziarno, s.akt * 31 + ({ jedz: 1, zjazd: 2, przod: 3 }[wybor] || 0)), G = los(s.ziarno, s.akt * 31 + 17), ok = (a, b, r = G) => a + (b - a) * r(), na = s.akt, [A, B] = [PRZELECZE[na - 1], PRZELECZE[na]], km = f => r1(A.do + (B.od - A.do) * f), K = [], hist = s.historia[s.historia.length - 1], za = s.luz > 3, uc = s.grupa === 'ucieczka' || s.luz < -4;
  let luz = s.luz, nogi = clamp((na === 1 ? .56 : .5) + .36 * s.nogi, .4, .95); const pu = max(s.przewagaUcieczki, 5) + (na === 1 ? ok(95, 150) : ok(20, 60)), gr = (...L) => L.filter(g => g.ile > 0).map(g => ({ ...g, strata: r1(max(0, g.strata)) })), ryz = ZJ[s.typ] ?? 0;
  let zysk = 0, pech = null; if (wybor === 'zjazd') { const x = R(); if (x < .13 - .05 * ryz) { pech = R() < .5 ? 'gleba' : 'defekt'; zysk = -ok(14, 26, R); nogi -= .05; } else { zysk = ok(6, 13, R) + 4 * ryz; nogi -= .05; } } else if (wybor === 'jedz') { nogi += .09; zysk = za ? -ok(1, 4, R) : 0; } else if (wybor === 'przod') { nogi -= za ? .02 : .05; zysk = za ? ok(10, 17, R) : 0; if (za) { if (na === 1) s.ekipa = s.ekipa.slice(1); else s.sartori = max(0, s.sartori - 1); } }
  if (na === 1) {
    // 55 km: ucieczka rośnie do paru minut i topnieje pod Mortirolo, w peletonie zostają ci, którzy dali radę na Gavii
    const kon = clamp(ok(36, 66) + (uc ? zysk * .6 : 0), 12, 95); if (uc) { s.grupa = pech ? 'faworyci' : 'ucieczka'; luz = pech ? 0 : -kon; nogi -= .06; } else { luz = za ? clamp(luz * .75 - 2 - zysk * .8, 0, 60) : pech ? max(0, -zysk - 8) : 0; if (za) nogi -= .05; s.grupa = luz > 3 ? 'poscig' : 'faworyci'; }
    s.przewagaUcieczki = r1(kon); s.miejsceStart = s.grupa !== 'faworyci' ? null : wybor === 'przod' ? round(ok(3, 7, R)) : wybor === 'zjazd' && !pech ? round(ok(6, 11, R)) : round(clamp(9 + (s.miejsce || 40) / 14 + ok(0, 5, R), 9, 20));
    const po = (p, ile, l = max(0, luz)) => ({ grupy: gr({ id: 'ucieczka', ile: s.grupa === 'ucieczka' ? 7 : 6, strata: 0 }, { id: 'peleton', ile, strata: p }, { id: 'poscig', ile: l > 3 ? 9 : 0, strata: p + l }) });
    K.push({ km: km(.06), co: 'premia', kto: s.ucieczka[0] || 'uciek1', ...po(max(8, pu * .4), 92, max(0, s.luz)) }, pech ? { km: km(.24), co: pech, kto: 'ty', ile: round(-zysk) } : wybor === 'zjazd' ? { km: km(.24), co: 'zjazd', ile: round(max(2, zysk)) } : { km: km(.3), co: 'bufet' }, { km: km(.5), co: 'przewaga', kto: s.ucieczka, ile: round(pu), ...po(pu, 84) });
    if (za && luz <= 3) K.push({ km: km(.72), co: 'dojechal', kto: 'ty' }); K.push({ km: km(.78), co: 'tempo', kto: G() < .5 ? 'Sierra Nova' : 'Eisenwerk', ...po((pu + kon) / 2, 71) }, { km: km(.97), co: 'dolina', ile: round(max(0, pu - kon)), ...po(kon, 34) });
  } else {
    // 96 km przez Aprikę i Tirano: ucieczka dnia ginie, w dolinie robi się grupa faworytów, a kto był za nią, goni z kilkoma innymi
    if (uc) { luz = pech ? 4 : clamp((luz + 10) * .75 - zysk * .4, -18, 0); nogi -= luz < -2 ? .06 : .02; /* kilka sekund ze szczytu nic nie znaczy przez 96 km doliny: grupa dojeżdża */ } else { luz = za ? clamp(luz * .8 - 1 - zysk * .7, 0, 45) : pech ? max(0, -zysk - 6) : wybor === 'zjazd' ? -zysk * .5 : 0; if (za) nogi -= .05; if (wybor === 'przod' && !za) nogi += .02; const tyl = clamp(((s.miejsce || 5) - 12) * .5, 0, 12) * (wybor === 'przod' ? .35 : wybor === 'zjazd' && !pech ? .65 : 1); luz = max(luz, tyl > 1.5 ? tyl : luz); /* kto na szczycie był w ogonie grupy, ten u stóp Stelvio też jest z tyłu */ }
    const ciezko = G() < .26, dzien = ciezko ? ok(-.18, -.13) : 0; // mniej więcej co czwarty etap zostawia faworytów zajechanych; do tego każdy ma swój dzień, a komu skończyły się nogi, ten pęka na podjeździe (`peka`: w którym miejscu)
    for (const id of RYW) { const r = s.rywale[id], z1 = -(r.przed + stan.luz), str = z1 > 6 ? clamp(z1 * .5 - 4 + ok(-2, 2), 0, 22) : z1 < -6 ? -clamp(-z1 * .35 - 1, 0, 8) : 0; /* z1: ile sekund rywal był za grupą faworytów */ const n = clamp(.6 + .34 * r.nogi - (str > 2 ? .06 : 0) + ok(-.03, .03), .5, .96); const pek = G() < (ciezko ? .45 : .24) + (.72 - n) * .4, a = ok(-.09, -.05), b = ok(0, .07), gdzie = ok(.35, .85); s.rywale[id] = { nogi: r2(n), przed: r1(luz - str), forma: round((dzien + (pek ? a : b) + (n - .75) * .16) * 1000) / 1000, peka: pek ? r2(gdzie) : 0 }; } // dzień konia i dzień kryzysu są prawdziwe, a kto na Mortirolo jechał na całość, ten na Stelvio jest wolniejszy
    s.grupa = luz > 3 ? 'poscig' : luz < -2 ? 'ucieczka' : 'faworyci'; const kto = s.ucieczka.length ? s.ucieczka : ['uciek1']; s.ucieczka = []; s.przewagaUcieczki = 0; const n = RYW.filter(id => Math.abs(s.rywale[id].przed - luz) < 3).length, l = max(0, luz), p = max(0, -luz), po = (u, ll, ile = 3) => ({ grupy: gr({ id: 'ucieczka', ile: u > 0 ? ile : 0, strata: 0 }, { id: 'faworyci', ile: n + 4 + (l > 3 || p > 2 ? 0 : 1), strata: u }, { id: 'poscig', ile: ll > 3 ? 5 : 0, strata: u + ll }) });
    K.push({ km: km(.05), co: 'grupa', ile: n * 2 + 7, ...po(uc ? -stan.luz : stan.przewagaUcieczki * .7, max(0, stan.luz), 4) }, pech ? { km: km(.13), co: pech, kto: 'ty', ile: round(-zysk) } : wybor === 'zjazd' ? { km: km(.13), co: 'zjazd', ile: round(max(2, zysk)) } : { km: km(.16), co: 'bufet' }, { km: km(.62), co: 'zlapani', kto, ...po(p, l) });
    if (za || luz > 3) K.push(luz <= 3 ? { km: km(.8), co: 'dojechal', kto: 'ty' } : { km: km(.8), co: 'strata', kto: 'ty', ile: round(luz) }); K.push({ km: km(.95), co: 'tempo', kto: G() < .5 ? 'Sierra Nova' : 'Cafetal', ...po(p, l) });
  }
  const w = wybory(stan).find(x => x.id === wybor); if (hist && w) hist.decyzje.push({ id: 'dolina', wybor, nazwa: w.nazwa[0].toLowerCase() + w.nazwa.slice(1), skutek: pech ? `${pech === 'gleba' ? 'upadek' : 'defekt'}, ${sek(zysk)} straty` : wybor === 'jedz' ? 'więcej nóg' : zysk > 1 ? `${sek(zysk)} zysku` : 'dobre miejsce' });
  Object.assign(s, { nogi: r2(clamp(nogi, .35, .97)), zapas: r2(clamp(nogi, .35, .97)), luz: r1(luz), strata: r1(max(0, luz + (na === 1 && s.grupa !== 'ucieczka' ? s.przewagaUcieczki : 0))), wybor, grupy: K[K.length - 1].grupy }); return { stan: s, kronika: K };
}
// Typowe wejście w akt wybrany z menu: przeciętny dzień kogoś, kto jechał rozsądnie.
export function stanDla(akt, ziarno, typ) {
  const s = nowyEtap(ziarno, typ), G = los(ziarno, 991); if (akt < 1) return s; const h = (id, m, z) => ({ akt: id, miejsce: m, z, strata: 0, grupa: id === 'gavia' ? 'peleton' : 'faworyci', premia: null, decyzje: [] });
  Object.assign(s, { akt: 1, nogi: .55, miejsce: 24 + round(G() * 14), z: 150, przewagaUcieczki: 20 }); for (const id of RYW) s.rywale[id] = { nogi: .8, przed: 0, forma: 0 }; const m = miedzy(s, 'jedz').stan; m.historia = [h('gavia', s.miejsce, 150)]; if (akt < 2) return m;
  Object.assign(m, { akt: 2, nogi: .45, miejsce: 5, z: 36, grupa: 'faworyci', luz: 0, przewagaUcieczki: 12, ekipa: [] }); for (const id of RYW) m.rywale[id] = { nogi: .5 + .2 * G(), przed: G() < .25 ? -r1(8 + G() * 14) : 0, forma: 0 }; const k = miedzy(m, 'jedz').stan; k.historia = [m.historia[0], h('mortirolo', 5, 36)]; return k;
}
