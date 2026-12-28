// Kiedy co mówią komentatorzy w aktach 1 i 2 (Gavia z całym peletonem, Mortirolo z faworytami), a w finale to, co wynika z całego dnia. Silnik jest w komentarz.js, teksty w kwestie.js (KWESTIE2).
// Zasady jak w finale: warunek sprawdzany tuż przed odtworzeniem, w rozmowie także przy każdym cięciu. Czego wyścig nie wystawia, o tym się nie mówi.
import { druzyna } from './obsada.js';
const miedzy = (v, a, b) => v >= a && v <= b, T = (g, w, war, o = {}) => ({ g, w, war, ...o }), kazdy = (L, f) => L.map(f);
const R = (g, w, od, trwa, o = {}) => ({ g, w, war: x => od(x, 0), v: od, trwa: trwa || od, dl: true, co: 0, ...o });
const FAW = ['faworyci', 'peleton'], UC = ['uciek1', 'uciek2', 'uciek3'];
// decyzja po treści id: zwężenie, ucieczka, odpowiedź na atak, kontra, Sartori
export const skrotDec = id => { const t = String(id || '').toLowerCase(); return /zw[eę]|w[aą]sk|miejsc/.test(t) ? 'zw' : /ucie/.test(t) ? 'uc' : /kontr|patrz/.test(t) ? 'ko' : /sart|pomoc/.test(t) ? 'sa' : /atak|ramp|odpow|lider/.test(t) ? 'at' : t; };
export const skrotDruz = k => (typeof k === 'string' && /^[A-Z]{3}$/.test(k) ? k : druzyna(k)?.skrot) || '';

// to, co w tłumie widać inaczej niż w siedmioosobowym finale
export function stan2(x, k, wys, bike) {
  const G = wys.grupy || [], ja = x.ty, moja = wys.wGrupieGracza, n = wys.tlum?.n ? wys.tlum.n + 1 : G.reduce((s, g) => s + g.ile, 0) || 1, fav = G.find(g => FAW.includes(g.id)), uc = G.find(g => g.id === 'ucieczka' && g.ile <= 12), mg = G.find(g => g.id === moja), M = k.m2 ||= { zaT: 0, bylZa: 0, wrT: 1e9 }, dt = Math.max(0, x.zeg - (M.zeg ?? x.zeg)); M.zeg = x.zeg;
  const was = k.akt ? null : wys.zw ?? wys.wasko?.[0] ?? null, cz = fav?.s ?? x.L.s, przed = fav && mg && fav !== mg && fav.s > ja.s ? fav : null, dziura = przed ? (przed.tyl ?? przed.s) - ja.s : 0, za = !!przed && moja !== 'ucieczka';
  if (za) { M.zaT += dt; M.ileZa = mg?.ile ?? 1; } else { if (M.zaT > 3 && moja && moja === fav?.id) { M.bylZa = M.zaT; M.wrT = 0; } M.zaT = 0; } M.wrT += dt;
  if (was !== null) { if (M.czP !== undefined && M.czP < was && cz >= was) M.czT = x.zeg; if (M.tyP !== undefined && M.tyP < was && ja.s >= was) M.wj = { zeg: x.zeg, poz: wys.pozycja, n }; M.czP = cz; M.tyP = ja.s; }
  const nast = G.filter(g => g.s < ja.s && g !== mg).sort((a, b) => b.s - a.s)[0], ileF = fav?.ile ?? 0, D = k.dec, do_ = (wys.dr.meta ?? 1e9) - ja.s;
  return Object.assign(x, { n, G, moja, fav, uc, mg, was, za, zaT: M.zaT, bylZa: M.bylZa, ileZa: M.ileZa ?? 1, wrocil: M.wrT, dziura, wj: M.wj, wjOd: M.wj ? x.zeg - M.wj.zeg : 1e9, czOd: M.czT !== undefined ? x.zeg - M.czT : 1e9, doZw: was === null ? null : was - cz, tyDoZw: was === null ? null : was - ja.s, poz: wys.pozycja ?? x.m, ileF, wFav: !!fav && moja === fav.id, wUc: !!uc && moja === 'ucieczka', trojka: !!uc && UC.every(id => (uc.kto || []).includes(id)), zaNami: nast ? (ja.s - nast.s) / Math.max(2.5, ja.v) : 1e9,
    przewaga: (uc ? wys.przewagaUc : 0) ?? (uc && fav ? Math.max(0, (fav.strata || 0) - (uc.strata || 0)) : 0), wGr: mg && mg.ile > 1 ? (wys.zGrupy ?? 1) / mg.ile : 0, pekla: (x.h(4)?.ileF ?? 0) - ileF, dec: D, doKonca: do_, tydz: ja.v,
    nach: 100 * ((wys.dr.d ? (wys.dr.d[Math.min(wys.dr.n - 1, Math.floor(ja.s) + 6) * 7 + 1] - wys.dr.d[Math.max(0, Math.floor(ja.s) - 6) * 7 + 1]) / 12 : 0)), w: id => (fav?.kto || []).includes(id), spok: x.od('atak') > 8 && x.od('ucieczka') > 8 && (x.od('odcieci') > 7 || x.od('doskok', 'ty') < x.od('odcieci')) && x.od('pytanie') > 9 });
}

const g = x => x.akt === 0, m = x => x.akt === 1, dec = (x, d, w, od = 0, doo = 9) => !!x.dec[d] && x.dec[d].wybor === w && miedzy(x.zeg - x.dec[d].zeg, od, doo) && x.dec[d].akt === x.akt, druz = (x, s) => x.od('pociag', s) < 7, zyje = x => !x.b.upadek;
export const TEMATY2 = [
  // rozmowy
  R('g_otw', 7, x => g(x) && x.wiek < 9 && (x.moja === 'peleton' || !x.moja) && !x.uc && (x.doZw === null || x.doZw > 120), x => x.wiek < 45 && !x.uc && (x.doZw === null || x.doZw > 20)),
  R('m_otw', 7, (x, i) => m(x) && x.wiek < 9 && (i !== 1 || !!x.uc && x.ileF > 20), x => x.wiek < 45 && x.od('atak') > 4),
  R('g_poz', 3.6, x => g(x) && x.wiek > 8 && x.spok && (x.doZw === null || x.doZw < 60), x => x.spok), R('g_droga', 2.3, x => g(x) && x.wiek > 25 && x.spok, x => x.od('atak') > 4), R('g_uc', 4.2, x => x.trojka && !x.wUc && x.od('ucieczka') > 7 && x.od('atak') > 7 && x.od('pytanie') > 9, x => x.trojka),
  R('m_temp', 3.1, x => m(x) && x.wiek > 14 && x.spok && miedzy(x.tydz, 2.5, 4.3), x => x.spok), R('m_droga', 2.2, x => m(x) && x.wiek > 22 && x.spok, x => x.od('atak') > 4),
  // dawne rozmowy, które pasują do całego etapu, podzielone między akty, żeby drugiemu i finałowi zostało o czym mówić
  R('zar', 2.5, (x, i) => i === (g(x) ? 1 : 2) && x.wiek > 30 && x.spok && zyje(x), x => x.spok, { r: ['stare', 14] }), R('trag', 2.1, (x, i) => g(x) && i !== 2 && x.wiek > 30 && x.spok, x => x.spok, { r: ['stare', 14] }),
  R('lin', 2.3, x => m(x) &&  x.wiek > 25 && x.spok && x.w('lindner') && !x.ile('atak', 'lindner') && x.r('lindner')?.bomba <= 0, x => x.w('lindner'), { r: ['stare', 14] }), R('kib', 2.2, (x, i) => g(x) && i === 2 && x.wiek > 60 && x.spok && !x.wUc && zyje(x), x => x.spok, { r: ['stare', 14] }), R('oca', 2.1, x => g(x) &&  x.wiek > 25 && x.spok && x.w('ocampo') && x.r('ocampo')?.bomba <= 0, x => x.w('ocampo'), { r: ['stare', 14] }), R('jedz', 1.8, x => x.wiek > (g(x) ? 230 : 40) && x.spok, x => x.spok, { r: ['stare', 14] }),
  ...['sal', 'bra'].map((k, i) => { const id = ['salcedo', 'brandvold'][i]; return R(k, 2 - i * .3, x => m(x) && x.wiek > 25 && x.spok && x.w(id) && x.od('atak', id) > 25 && x.r(id)?.bomba <= 0, x => x.w(id), { r: ['stare', 14] }); }), R('sart', 2.4, (x, i) => m(x) && i === 1 && x.wiek > 20 && x.spok && x.W.w?.jest && !x.W.pomocnik?.ciagnie && x.W.pomocnik?.sartori > 0 && x.dec.sa?.wybor !== 'a', x => !x.W.pomocnik?.ciagnie, { r: ['stare', 14] }),
  // zwężenie
  T('g_przed', 5.6, x => g(x) && x.doZw !== null && miedzy(x.doZw, 35, 240), { j: 1 }), T('g_waz', 6.6, x => g(x) && x.czOd < 5, { j: 1 }),
  T('g_w1', 5.7, x => g(x) && x.wjOd < 9 && x.wj.poz <= 20 && x.n > 60 && !x.wUc, { kto: 'ty', j: 1, r: ['c73', 14] }), T('g_w3', 5.7, x => g(x) && x.wjOd < 9 && x.wj.poz >= x.wj.n * .45, { kto: 'ty', j: 1, r: ['c73', 14] }),
  // ucieczka
  T('g_ods', 7, x => g(x) && x.od('ucieczka') < 4.5, { j: 1, v: (x, i) => i === 1 ? x.czOd < 60 || x.was === null : [x.ost('ucieczka')?.kto].flat().includes('uciek1') && x.dec.uc?.wybor !== 'a' }), T('g_zlap', 5.6, x => g(x) && x.od('zlapani') < 5 && !x.uc && x.ile('ucieczka') > 0, { j: 1 }),
  T('uc_60', 3.5, x => x.uc && !x.wUc && miedzy(x.przewaga, 56, 68) && x.przewaga > (x.h(8)?.przew ?? 1e9), { r: ['uc', 60], gora: 1 }), T('uc_120', 3.6, x => m(x) && x.uc && !x.wUc && miedzy(x.przewaga, 112, 130), { r: ['uc', 60], gora: 1 }), T('uc_180', 3.6, x => m(x) && x.uc && !x.wUc && miedzy(x.przewaga, 172, 198), { r: ['uc', 60], gora: 1 }),
  // pociągi i zmiany
  T('poc_sierra', 4.3, x => druz(x, 'SNV') && x.w('salcedo'), { r: ['poc', 32] }), T('poc_eisen', 4.3, x => druz(x, 'EWK') && x.w('lindner'), { r: ['poc', 32] }), T('poc_cafe', 4.3, x => druz(x, 'CAF') && x.w('ocampo'), { r: ['poc', 32] }), T('poc_trag', 4.9, x => druz(x, 'TRG') && !x.wUc, { r: ['poc', 32], j: 1 }), T('poc_x', 3.6, x => x.od('pociag') < 5 && !['SNV', 'EWK', 'CAF', 'TRG'].includes(x.ost('pociag')?.kto) && x.ile('pociag') > 1 && x.ileF > 25, { r: ['poc', 32] }), T('zmiana', 3.4, x => x.od('zmiana') < 3 && x.ile('zmiana') > 1, { r: ['poc', 14] }),
  // dziury
  T('puscil', 5.8, x => (x.od('puscil') < 3 || x.od('odcieci', 'ty') < 3) && !x.wUc && !x.za && zyje(x), { kto: 'ty', j: 1, co: 45, r: ['dz', 11], v: (x, i) => i === 2 || x.od('puscil') < 3 }), T('odcieci', 5.3, x => (x.pekla >= 8 || x.za && x.zaT < 5) && !x.wUc, { j: 1, co: 55, r: ['dz', 11], v: (x, i) => i === 2 || x.pekla >= 14 }),
  T('k_zw_a', 6.1, x => g(x) && dec(x, 'zw', 'a', 8, 150) && x.pekla >= 8 && x.wFav && x.wjOd < 200 && x.wj.poz <= 40, { kto: 'ty', j: 1 }), T('k_zw_b', 6.1, x => g(x) && dec(x, 'zw', 'b', 8, 170) && x.za && x.zaT > 2 && x.zaT < 25, { kto: 'ty', j: 1 }),
  T('spaw', 6.2, x => x.od('doskok', 'ty') < 4 && x.ost('doskok', 'ty')?.ile > 4 && (x.wrocil > 12 || x.ileZa < 3) && x.wFav, { kto: 'ty', j: 1, co: 60 }), T('wraca', 6.2, x => x.wrocil < 6 && x.bylZa > 5 && x.wFav && x.od('atak', 'ty') > 12, { kto: 'ty', j: 1, co: 60 }), T('za_dz', 4.7, x => x.za && x.zaT > 11 && miedzy(x.dziura, 5, 90), { kto: 'ty', j: 1, co: 80, r: ['dz', 11] }),
  // droga i miejsce
  T('rampa_16', 4.7, x => x.od('rampa') < 5 && miedzy(x.ost('rampa')?.ile, 14.5, 17.2), { j: 1 }), T('rampa_18', 4.7, x => x.od('rampa') < 5 && x.ost('rampa')?.ile > 17.2, { j: 1 }),
  T('poz_3', 3.8, x => x.wFav && x.ileF > 12 && x.wGr > .9 && x.wiek > 15 && x.h(5)?.wGr > .85, { kto: 'ty', j: 1, co: 80, r: ['c73', 25], gora: 1 }), T('przes', 5.1, x => x.wFav && (x.od('miejsce', 'ty', 'gora') < 3 || x.h(6)?.poz - x.poz >= Math.max(5, x.n * .06)) && x.od('puscil') > 6, { kto: 'ty', j: 1, co: 70, r: ['c73', 20] }),
  T('prze', 5.6, x => x.przej && miedzy(x.wP, 2, 24) && zyje(x) && x.b.moc > x.tempo * 1.12 && x.h(3) && x.ty.v - x.h(3).v > .5, { kto: 'ty', stare: 1, r: ['c73', 14], v: (x, i) => i !== 3 }),
  // selekcja
  T('m_12', 4.4, x => m(x) && miedzy(x.ileF, 11, 16) && x.wiek > 20 && !x.ile2('m_8') && !x.ile2('m_8z'), { j: 1, gora: 1 }), T('m_8z', 6.1, x => m(x) && miedzy(x.ileF, 7, 8) && x.wFav, { j: 1, kto: 'ty', r: ['osm', 999] }), T('m_8', 5, x => m(x) && miedzy(x.ileF, 7, 8) && !x.wFav && !x.wUc, { r: ['osm', 999] }),
  ...kazdy(['hoekstra', 'brandvold', 'salcedo', 'ocampo', 'lindner'], id => T('ods_' + id, 5, x => x.od('odpada', id) < 9 && !x.w(id) && !!x.fav && (x.r(id)?.s ?? 1e9) < x.fav.s && x.od('atak', id) > 14, { kto: id, r: ['ods', 6] })),
  T('ods_ty', 6.3, x => m(x) && (x.od('odpada', 'ty') < 5 || miedzy(x.zaT, 1.5, 7)) && x.za && !dec(x, 'at', 'b', 0, 14), { kto: 'ty', j: 1, co: 70, v: (x, i) => i === 1 || x.zaNami < 40 }),
  // ataki
  T('ma_salcedo', 7, x => m(x) && x.od('atak', 'salcedo') < 3 && x.nach > 12, { kto: 'salcedo', j: 1 }), T('ma_ocampo', 7, x => m(x) && x.od('atak', 'ocampo') < 3, { kto: 'ocampo', j: 1 }), T('ma_lindner', 7, x => m(x) && x.od('atak', 'lindner') < 3, { kto: 'lindner', j: 1 }), T('ma_ty', 7.1, x => m(x) && x.od('atak', 'ty') < 3 && x.wFav && x.w('salcedo') && !dec(x, 'at', 'a', -1, 6), { kto: 'ty', j: 1 }),
  ...kazdy(['salcedo', 'ocampo'], id => T('atak_' + id, 6.9, x => x.od('atak', id) < 3, { kto: id, j: 1, stare: 1, v: (x, i) => id !== 'salcedo' || i !== 1 || m(x) && x.ile('atak') === 1 })), T('atak_ty', 6.9, x => x.od('atak', 'ty') < 3 && x.wFav && !dec(x, 'at', 'a', -1, 6), { kto: 'ty', j: 1, stare: 1, v: (x, i) => i !== 2 }), T('ma_x', 6.7, x => m(x) && x.od('atak') < 3 && x.ile('atak') === 1, { j: 1 }),
  T('kontra', 6.7, x => x.od('atak') < 3.5 && x.ile('atak') > 1 && x.od('dogonil') < 9, { j: 1, co: 60 }), T('patrza', 5.2, x => m(x) && (x.od('ogladaja') < 6 || x.kPyt.ko && x.zeg - x.kPyt.ko < 6) && x.od('atak') > 3, { j: 1, co: 50 }), T('doszli', 5, x => m(x) && x.od('dogonil') < 3 && x.od('atak') > 4, { j: 1, stare: 1, v: (x, i) => i === 1 || x.wiek > 40 }),
  T('bomba_ty', 6, x => x.od('bomba', 'ty') < 4 && x.b.bomba > 1, { kto: 'ty', stare: 1, j: 1 }), T('kolo', 2.9, x => x.kolo > 7 && x.wFav && x.wiek > 40, { kto: 'ty', stare: 1, r: ['c73', 40] }),
  // decyzje i ich skutek
  T('d_zw_a', 6.2, x => dec(x, 'zw', 'a') && (x.tyDoZw === null || x.tyDoZw > 5), { kto: 'ty', j: 1 }), T('d_zw_b', 5.9, x => dec(x, 'zw', 'b') && (x.tyDoZw === null || x.tyDoZw > 5), { kto: 'ty', j: 1 }), T('d_uc_a', 7.2, x => dec(x, 'uc', 'a', 0, 90) && x.uc && (x.od('grupa', 'ty', 'ucieczka') < 8 || !x.wUc && x.poz <= x.uc.ile + 1 && (x.uc.tyl ?? x.uc.s) - x.ty.s < 20), { kto: 'ty', j: 1 }), T('d_uc_b', 6, x => dec(x, 'uc', 'b', 0, 16) && x.od('ucieczka') < 30 && !x.wUc, { kto: 'ty', j: 1 }),
  T('d_at_a', 7.2, x => dec(x, 'at', 'a', 0, 7) && (!x.za || x.dziura < 14), { kto: 'ty', j: 1 }), T('d_at_b', 6.2, x => dec(x, 'at', 'b', 0, 11) && x.tydz > 1.5, { kto: 'ty', j: 1 }), T('d_ko_b', 5.6, x => dec(x, 'ko', 'b', 0, 10) && x.wFav && x.od('atak') > 3, { kto: 'ty', j: 1 }), T('d_sa_a', 6.5, x => dec(x, 'sa', 'a', 0, 9), { kto: 'ty', j: 1 }), T('d_sa_b', 5.6, x => dec(x, 'sa', 'b', 0, 10) && !x.W.pomocnik?.odpadl && !x.W.pomocnik?.ciagnie, { kto: 'ty', j: 1 }),
  T('k_at_a', 5.9, x => m(x) && dec(x, 'at', 'a', 18, 150) && x.ile2('d_at_a') && x.za && x.zaT < x.zeg - x.dec.at.zeg && (x.b.nogi < .15 || x.b.bomba > 0), { kto: 'ty', j: 1 }), T('k_at_b', 6.3, x => m(x) && dec(x, 'at', 'b', 14, 130) && x.wFav && (x.wrocil < 8 && x.bylZa > 3 || x.od('dogonil') < 8), { kto: 'ty', j: 1 }),
];
// finał: to, co zostało z całego dnia; `pam` to decyzje z poprzednich aktów tej samej jazdy
const pod = x => x.pod && x.tyPod && x.ty.t === null && zyje(x), p = (x, d) => x.pam?.[d]?.wybor;
export const TEMATY3 = [
  R('s_otw', 7.4, x => x.wiek < 9 && x.pod && x.doSz > 850 && miedzy(x.pel, 38, 50) && x.sek < 6 && x.rozp < 40 && !x.W.pomocnik.odpadl, x => x.pod && x.wiek < 50 && x.rozp < 40 && x.sek < 8, { r: ['otw', 999] }),
  T('s_gavia', 5.7, x => (p(x, 'zw') === 'a' || p(x, 'uc') === 'a') && pod(x) && x.wiek > 40 && x.b.nogi < .4 && x.b.bomba <= 0 && x.m > 1 && x.od('atak') > 4, { kto: 'ty', j: 1, r: ['pam', 45] }), T('s_at_a', 5.4, x => p(x, 'at') === 'a' && x.ile2('d_at_a') && pod(x) && x.wiek > 25 && x.od('atak') > 4, { kto: 'ty', j: 1, r: ['pam', 45] }), T('s_at_b', 5.4, x => p(x, 'at') === 'b' && x.ile2('d_at_b') && pod(x) && x.wiek > 25 && x.m <= 4 && x.sek < 3.5 && x.od('atak') > 4, { kto: 'ty', j: 1, r: ['pam', 45] }),
  T('s_sa_b', 5.6, x => p(x, 'sa') === 'b' && pod(x) && miedzy(x.od('winda_rusza'), 4, 16) && x.W.pomocnik.ciagnie, { kto: 'ty', j: 1, r: ['pam', 45] }), T('metag', 6.7, x => (p(x, 'zw') === 'a' || p(x, 'uc') === 'a') && x.nMin < .3 && x.m > 1 && x.m < 6 && x.sek < 25 && !x.ile('blad') && miedzy(x.od('meta', 'ty'), 4, 22), { kto: 'ty' }),
];
// dawne warianty, które kłócą się z całym etapem: 168 km, ucieczka „od rana”, „w południe prawie sześć minut”
export const NIE3 = new Set(['otw_2', 'otw_3', 'pel_20_2']);
