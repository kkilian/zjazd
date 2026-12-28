// Komentarz transmisji: Marek (sprawozdawca) i Andrzej, dawny kolarz. Teksty są w kwestie.js, tu jest tylko to, kiedy co wolno powiedzieć.
// Dwa rodzaje: rozmowy (`dl`, 15-45 s) płyną, dopóki nic się nie dzieje; wejścia na zdarzenia przerywają je w miejscu cięcia, po czym rozmowa zwykle wraca.
// Warunek jest sprawdzany tuż przed odtworzeniem, a w rozmowie jeszcze raz przy każdym cięciu, więc spóźnione albo nieprawdziwe zdanie po prostu nie pada.
// Nagrania robi tools/komentarz.mjs, leżą w d/komentarz.bin, a spis w glosy.js: klucz: [od bajtu, do bajtu, sekundy, cięcia]; cięcie ze znakiem minus: dalej mówi Andrzej.
import { GLOSY as GLOSY1 } from './glosy.js'; import { GLOSY2 } from './glosy2.js'; import { KWESTIE as KWESTIE1, KWESTIE2, tury, czysto } from './kwestie.js'; import { TEMATY2, TEMATY3, NIE3, stan2, skrotDec, skrotDruz } from './tematy2.js';
const GLOSY = { ...GLOSY1, ...GLOSY2 }; export const KWESTIE = { ...KWESTIE1, ...KWESTIE2 }; // drugi zestaw (akty 1 i 2, przewijania) ma własny plik d/komentarz-2.bin
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const BNS = 3000; // bajtów na sekundę: mp3 o stałych ramkach (24 kb/s, 24 kHz), więc rozmowę da się wznowić od środka

const R5 = ['salcedo', 'ocampo', 'brandvold', 'hoekstra', 'lindner'], W6 = [...R5, 'ty'], GOR = ['salcedo', 'ocampo'], ZJ = ['brandvold', 'hoekstra'], miedzy = (v, a, b) => v >= a && v <= b;
const T = (g, w, war, o = {}) => ({ g, w, war, ...o }), kazdy = (id, f) => id.map(f), odp = (g, war = () => true, o = {}) => T(g, 5, war, { odp: true, ...o });
// rozmowa: od = kiedy wolno zacząć, trwa = co musi być prawdą przez cały czas (domyślnie to samo); (x, i): i to numer wariantu
const R = (g, w, od, trwa, o = {}) => ({ g, w, war: x => od(x, 0), v: od, trwa: trwa || od, dl: true, co: 75, ...o });
const mowiono = (x, ...g) => g.some(q => x.k.kiedy[q] !== undefined), wGrupie = (x, id, m = 30) => x.L.s - x.r(id).s < m, spokoj = x => x.od('atak') > 7, jedzie = x => x.ty.t === null && !x.b.upadek && x.b.bomba <= 0, caly = x => jedzie(x) && x.od('gleba', 'ty') > 60;
const poKrzyku = x => x.od('meta', 'ty') > (x.k.kiedy.metat === undefined ? 11 : 5); // po krzyku na mecie najpierw mówi Andrzej
const PEL = [['pel_45', 42.5, 47.5, 4.5], ['pel_40', 38, 42, 3], ['pel_30', 28, 32, 4.6], ['pel_25', 23.2, 26.8, 3.5], ['pel_20', 18, 21.8, 4.6], ['pel_15', 13.4, 16.6, 5], ['pel_10', 8.2, 11.6, 5]], DOC = [['doc_3', 2.5, 3.6], ['doc_5', 4.3, 6], ['doc_10', 8.6, 11.6], ['doc_20', 17.5, 23]], LUK = [['luk_2', 1.7, 2.4], ['luk_5', 4.4, 5.7], ['luk_10', 9, 11.5]];

// Temat: grupa kwestii, ważność 1..10, warunek na stan wyścigu. Bez `co` pada raz na wyścig.
// po: grupy, które mogą paść zaraz potem; odp: pada tylko wtedy; j: pada też, gdy jedzie gracz (ważność od 6 pada zawsze); kto: o kim mowa; r: [rodzina, sekund przerwy]; co: powrót po tylu sekundach; v: warunek wariantu; cisza: tyle sekund potem nic nie mówią
const TEMATY = [
  // rozmowy na podjeździe
  R('otw', 7, x => x.wiek < 9 && x.pod && x.doSz > 850 && miedzy(x.pel, 40, 50), x => x.pod && !x.W.pomocnik.odpadl && x.wiek < 50 && x.rozp < 40, { co: 0 }),
  R('sklad', 2.8, x => x.pod && x.wiek < 95 && x.rozp < 45 && !x.W.pomocnik.odpadl && spokoj(x) && x.doSz > 330, x => x.rozp < 70 && !x.W.pomocnik.odpadl && spokoj(x), { co: 0 }),
  R('takt', 3.4, (x, i) => x.pod && x.wiek > 15 && x.rozp < 45 && spokoj(x) && miedzy(x.doSz, 330, 880) && (i === 1 ? !x.ile('atak') : i === 2 ? !x.ile('atak', 'salcedo') && x.L.s < x.sz - 500 && wGrupie(x, 'salcedo') : i === 3 ? x.L.id !== 'ty' && x.rozp < 30 && !x.W.pomocnik.ciagnie && x.od('atak') > 14 : true)),
  R('droga', 2.2, (x, i) => x.wiek > 12 && (i === 1 ? x.pod && x.uj === 'heli' && x.doSz > 330 : i === 2 ? x.doMety > 1500 && spokoj(x) : x.doMety > 1500), (x, i) => i !== 1 || x.pod),
  R('wys', 2, x => x.pod && x.wiek > 25 && x.doSz > 300 && spokoj(x)), R('budka', 2, x => x.pod && x.wiek > 25 && x.doSz > 260 && spokoj(x), x => x.doMety > 700),
  R('sart', 2.4, (x, i) => x.pod && x.wiek > 25 && !x.W.pomocnik.odpadl && !x.W.pomocnik.ciagnie && x.W.pomocnik.zostalo > 1 && spokoj(x) && x.doSz > (i === 1 ? 380 : 280)),
  R('kib', 2.4, (x, i) => x.pod && x.wiek > 25 && spokoj(x) && (i === 2 ? x.doSz > 240 : miedzy(x.doSz, 350, 800)), (x, i) => i === 2 ? x.doMety > 700 : x.L.s < x.tun),
  R('sal', 2.1, x => x.pod && x.wiek > 25 && spokoj(x) && x.doSz > 280 && wGrupie(x, 'salcedo', 40) && x.r('salcedo').bomba <= 0, x => x.r('salcedo').bomba <= 0 && x.od('odpada', 'salcedo') > 20),
  R('lin', 2.5, x => x.pod && x.wiek > 25 && spokoj(x) && x.doSz > 260 && wGrupie(x, 'lindner', 45) && !x.ile('atak', 'lindner') && x.r('lindner').bomba <= 0, x => x.pod && x.r('lindner').bomba <= 0),
  R('oca', 2, x => x.wiek > 25 && spokoj(x) && x.doMety > 1500 && x.r('ocampo').bomba <= 0, x => x.r('ocampo').bomba <= 0 && x.r('ocampo').t === null),
  R('pelr', 2.6, x => x.pod && x.wiek > 40 && x.pel > 20 && spokoj(x) && x.doSz > 240, x => !x.W.peloton.zlapal && x.pel > 14),
  // rozmowy, które pasują wszędzie
  R('zar', 2.5, (x, i) => jedzie(x) && caly(x) && x.wiek > 18 && x.tyDoMety > 1200 && (i !== 1 || x.tyPod) && !x.W.peloton.zlapal, jedzie), R('trag', 2, (x, i) => x.wiek > 25 && x.doMety > 1100 && spokoj(x) && caly(x) && !x.W.peloton.zlapal, x => !x.W.peloton.zlapal),
  R('ortler', 1.9, x => x.wiek > 30 && x.doMety > 1400 && spokoj(x), x => x.doMety > 500), R('jedz', 1.8, x => x.wiek > 30 && x.doMety > 1300 && spokoj(x), x => x.doMety > 500),
  // rozmowy na zjeździe
  R('zjw', 4.4, x => !x.pod && x.zostalo === 14 && (x.J[2].s > x.sz || x.L.s > x.sz + 60), x => !x.pod, { co: 0 }), R('ser', 2.3, (x, i) => !x.pod && x.L.s > x.sz + 60 && x.doMety > 2300 && (i !== 2 || x.uj === 'heli'), x => !x.pod && x.doMety > 900),
  R('tech', 2.2, (x, i) => !x.pod && x.L.s > x.sz + 150 && x.doMety > (i === 3 ? 2600 : 1200), x => x.doMety > 500, { co: 50 }), ...kazdy(['hoe', 'bra'], g => R(g, 2.2, x => !x.pod && x.L.s > x.sz + 100 && x.doMety > 1200 && x.r(ZJ[+(g === 'hoe')]).t === null && x.za(x.r(ZJ[+(g === 'hoe')])) < 25, x => !x.pod && x.r(ZJ[+(g === 'hoe')]).t === null)),
  R('tren', 2.4, x => !x.tyPod && caly(x) && x.tyDoMety > 1200, jedzie), R('mama', 2.4, x => !x.tyPod && caly(x) && x.tyDoMety > 1200, caly), R('dobrze', 2.6, x => !x.tyPod && caly(x) && x.ty.s > x.sz + 700 && x.tyDoMety > 900 && x.W.klasa >= 1 && x.od('szeroko', 'ty') > 45 && !x.ile('blad', 'zjazd') && x.h(15) && x.sek - x.h(15).sek < .4, x => caly(x) && x.od('szeroko', 'ty') > 45),
  R('typ', 2.1, x => !x.pod && miedzy(x.doMety, 1200, 3800) && x.lukaM < 70, x => x.doMety > 500), R('moze', 2.9, x => !x.tyPod && caly(x) && x.m < 3 && x.sek < 3 && miedzy(x.tyDoMety, 850, 3000), x => caly(x) && x.m < 3 && x.sek < 5), R('kon', 2.5, x => !x.pod && miedzy(x.doMety, 900, 3300), x => x.doMety > 520), R('tuz', 4.2, x => !x.pod && x.zostalo > 0 && miedzy(x.doMety, 540, 880), x => x.doMety > 400),
  R('pelz', 2.3, x => !x.pod && miedzy(x.doMety, 1100, 3900) && x.pel > 14 && x.h(20) && x.h(20).pel - x.pel > 1, x => !x.W.peloton.zlapal), R('sam', 2.6, x => !x.pod && x.L.id !== 'ty' && x.luka > 3 && x.lukaM > 40 && x.doMety > 1000 && x.L.s > x.sz + 200, x => x.luka > 2.2 && x.doMety > 500), R('para', 2.6, x => !x.pod && x.lukaM < 7 && x.L.s - x.J[2].s > 18 && miedzy(x.doMety, 1100, 4000), x => x.lukaM < 14 && x.L.s - x.J[2].s > 10 && x.doMety > 700),
  R('goni', 2.8, x => !x.tyPod && caly(x) && miedzy(x.m, 2, 4) && miedzy(x.sek, 2.5, 11) && x.tyDoMety > 1100, x => jedzie(x) && x.m > 1 && x.sek < 14 && x.sek > 1), R('prow', 3, x => !x.tyPod && x.m === 1 && jedzie(x) && x.lidOd > 6 && miedzy(x.tyDoMety, 900, 3900), x => x.m === 1 && jedzie(x)),
  // rozmowy na mecie
  R('wyg', 4, (x, i) => x.m === 1 && x.ty.t !== null && poKrzyku(x) && (i !== 3 || mowiono(x, 'mama') && mowiono(x, 'wyg')), null, { co: 4 }), R('drugi', 4, x => x.m === 2 && x.ty.t !== null && x.sek < 7 && x.od('meta', 'ty') > 4), R('dalej', 3.9, x => x.m > 1 && x.ty.t !== null && !x.W.peloton.zlapal && x.od('meta', 'ty') > 4 && !(x.m === 2 && x.sek < 7)),
  T('konec', 3.5, x => x.ty.t !== null && x.od('meta', 'ty') > 26, { cisza: 6 }),
  // peleton i Sartori
  ...PEL.map(([g, a, b, w]) => T(g, w, x => miedzy(x.pel, a, b) && x.doMety > 350 && x.wiek > 22 && !x.W.peloton.zlapal, { r: ['pel', 30], j: b < 22 })),
  ...kazdy(R5, id => T('zlap_' + id, 4, x => x.r(id).wP && x.r(id).t === null && !x.pod && x.doMety > 1050, { kto: id, r: ['zlap', 20] })), T('zlap_ty', 6, x => x.W.peloton.zlapal && x.ty.t === null && x.doMety > 0, { kto: 'ty' }),
  T('win1', 6, x => x.od('winda_rusza') < 7 && x.W.w.tryb === 'ciagnie' && x.b.hol > .3 && x.ile('winda_rusza') === 1, { j: 1, kto: 'ty' }), T('win2', 5.5, x => x.od('winda_rusza') < 7 && x.W.w.tryb === 'ciagnie' && x.b.hol > .3 && x.ile('winda_rusza') > 1, { j: 1, kto: 'ty', co: 40 }), T('wink', 5, x => x.od('winda_koniec') < 5 && x.W.pomocnik.odpadl, { j: 1 }), T('winw', 6, x => x.od('gleba', 'ty') < 14 && (x.W.w.czeka || x.od('winda_rusza') < 4), { j: 1 }),
  T('winn', 4, x => x.k.kaprys < .5 && x.tyPod && x.b.nogi > .15 && miedzy(x.tyDoSz, 190, 390) && x.W.pomocnik.zostalo === 3 && !x.W.pomocnik.ciagnie && !x.W.pomocnik.odpadl && Math.abs(x.W.w.s - x.ty.s) < 14 && x.m > 1, { kto: 'ty', kryt: 1 }),
  // spokojnie pod górę
  ...kazdy(W6, id => T('prow_' + id, 3, x => x.L.id === id && x.lidOd > (id === 'ty' ? 9 : 5) && x.pod && x.doSz > 200 && x.wiek > 25 && spokoj(x) && x.rozp < 45, { kto: id, r: ['prow', 30], co: id === 'ty' ? 50 : undefined })), T('stromo', 4.6, x => miedzy(x.L.s, x.stromo - 40, x.stromo + 20) && !x.r('salcedo').atak && wGrupie(x, 'salcedo', 25) && spokoj(x)),
  T('kolo', 3.1, x => x.tyPod && x.kolo > 5 && x.m > 1 && x.tyDoSz > 220 && x.wiek > 25, { j: 1, co: 60, kto: 'ty', r: ['c73', 25] }), T('ostatni', 3.4, x => x.tyPod && x.m === 6 && x.rozp < 32 && x.wiek > 25 && x.tyDoSz > 330, { j: 1, kto: 'ty', r: ['c73', 25] }),
  // ataki pod górę
  ...kazdy(R5, id => T('atak_' + id, 7, x => x.od('atak', id) < 2.8 && !mowiono(x, 'atak_' + id) && x.r(id).s < x.tun - 140, { kto: id, po: ['daleko_', 'luka'] })), ...kazdy(GOR, id => T('atak2_' + id, 7, x => x.od('atak', id) < 2.8 && mowiono(x, 'atak_' + id) && x.r(id).s < x.tun - 140 && !(x.L.id === id && x.lukaM > 8), { kto: id, co: 25, po: ['luka'] })), ...kazdy(GOR, id => T('ataktl_' + id, 7, x => x.od('atak', id) < 2.8 && miedzy(x.tun - x.r(id).s, 5, 140) && !(x.L.id === id && x.lukaM > 5), { kto: id })),
  T('atak_ty', 7, x => x.od('atak', 'ty') < 2.8 && !mowiono(x, 'atak_ty', 'bwcz') && !x.W.pomocnik.ciagnie && x.ty.s < x.tun - 140 && x.od('blad', 'wczesnie') > 6, { kto: 'ty', po: ['daleko'] }), T('atak2_ty', 7, x => x.od('atak', 'ty') < 2.8 && mowiono(x, 'atak_ty', 'bwcz') && !x.W.pomocnik.ciagnie && x.ty.s < x.tun - 140 && x.b.nogi > .25, { kto: 'ty', co: 25 }), T('ataktl_ty', 7, x => x.od('atak', 'ty') < 2.8 && miedzy(x.tun - x.ty.s, 5, 140) && x.m > 1, { kto: 'ty' }),
  T('bwcz', 7.5, x => x.od('blad', 'wczesnie') < 5 && x.tyDoSz > 350, { kto: 'ty', kryt: 1 }), odp('daleko', x => x.tyDoSz > 480, { kto: 'ty' }), T('bwczs', 5, x => x.kryt && !x.przej && x.ile('blad', 'wczesnie') > 0 && x.od('blad', 'wczesnie') > 16 && x.tyPod && x.m > 1 && x.sek > 1.2 && x.b.nogi < .35, { kto: 'ty' }),
  T('luka', 5, x => x.pod && x.L.id !== 'ty' && miedzy(x.od('atak', x.L.id), 3, 11) && miedzy(x.lukaM, 6, 40) && x.od('kontra') > 6, { r: ['at', 6], co: 30 }), T('rosnie', 4.6, x => x.pod && x.L.id !== 'ty' && x.od('atak', x.L.id) < 30 && !x.L.stojka && x.h(6) && x.h(6).lid === x.L.id && x.lukaM > 14 && x.lukaM - x.h(6).lukaM > 4, { r: ['at', 6], co: 30 }),
  ...kazdy(R5, id => T('kontra_' + id, 6, x => x.od('kontra', id) < 2.5 && x.r(id).s < x.sz && x.r(id).tryb === 'goni', { kto: id, r: ['kontra', 4] })), T('kontra_ty', 6, x => x.tyPod && x.atakujacy && x.atakujacy.id !== 'ty' && miedzy(x.od('atak', x.atakujacy.id), 1.5, 7) && x.b.naKole === x.atakujacy.nazwa && x.kolo > 1, { kto: 'ty', co: 30, r: ['kontra', 4] }),
  T('doszli', 5, x => x.pod && x.od('doskok') < 3 && x.atakujacy && !x.atakujacy.atak && x.od('atak') < 45 && x.J[2].s > x.L.s - 9, { co: 40, j: 1 }),
  // odpadanie i odcięcie
  ...kazdy(W6, id => T('odp_' + id, id === 'ty' ? 6 : 5, x => x.od('odpada', id) < 4 && x.r(id).s < x.sz && x.za(x.r(id)) > 1.3 && x.od('atak', id) > 14, { kto: id, co: id === 'ty' ? 40 : undefined, r: ['odp', 5], j: 1 })), ...kazdy(W6, id => T('bomba_' + id, 6, x => x.od('bomba', id) < 4 && x.r(id).bomba > 1 && x.r(id).s < x.sz && x.za(x.r(id)) < 25, { kto: id, co: id === 'ty' ? 30 : undefined })),
  T('pusto', 4.6, x => x.tyPod && x.b.nogi < .06 && x.b.bomba <= 0 && x.b.glebia < .1 && x.wiek > 30, { j: 1, kto: 'ty' }),
  // zwężenie i premia
  T('tunp', 5.5, x => miedzy(x.tun - x.L.s, 60, 185) && x.od('atak') > 5), T('tylu', 5.6, x => miedzy(x.tun - x.ty.s, 75, 150) && x.m > 3 && x.sek < 9, { j: 1, kto: 'ty', kryt: 1 }), T('btun', 6, x => x.od('blad', 'tunel') < 9 && x.ty.s < x.tun && x.m > 2, { kto: 'ty', kryt: 1 }),
  ...kazdy(W6, id => T('tun_' + id, 6.5, x => x.od('tunel', id) < 3.5 && x.ost('tunel', id)?.ile === 1, { kto: id })), T('sto', 8, x => miedzy(x.doSz, 78, 108)), T('dwaj', 8, x => miedzy(x.doSz, 10, 74) && x.lukaM < 2.6),
  ...kazdy(W6, id => T('prem_' + id, 9, x => x.od('premia', id) < 3 && x.ost('premia', id)?.ile === 1, { kto: id })), ...[2, 3, 4, 5, 6].map(k => T('szm_' + k, 6, x => x.od('premia', 'ty') < 6 && x.ost('premia', 'ty')?.ile === k && (k > 3 || x.sek < 12), { kto: 'ty' })),
  // zjazd
  ...kazdy(ZJ, id => T('atakz_' + id, 6, x => x.od('atak', id) < 3 && miedzy(x.r(id).s, x.sz, x.sz + 650), { kto: id })), ...kazdy(W6, id => T('szer_' + id, id === 'ty' ? 7 : 6.5, x => x.od('szeroko', id) < 2.6 && (id !== 'ty' || !x.b.upadek && x.ty.s > x.sz) && Math.min(Math.abs(x.r(id).s - x.ty.s), x.L.s - x.r(id).s) < 160, { kto: id, co: id === 'ty' ? 20 : undefined })),
  T('gl', 9, x => x.b.upadek && x.od('gleba', 'ty') < 2.6 && x.ile('gleba', 'ty') === 1, { kto: 'ty' }), T('gl2', 9, x => x.b.upadek && x.od('gleba', 'ty') < 2.6 && x.ile('gleba', 'ty') === 2, { kto: 'ty' }), T('glp', 7.6, x => miedzy(x.od('gleba', 'ty'), 1.5, 14) && !x.b.upadek && x.ty.v > 1.5, { kto: 'ty' }), T('styk', 5, x => x.od('styk', 'ty') < 2.4 && !x.b.upadek, { kto: 'ty', j: 1 }),
  ...kazdy(R5, id => T('wyp_' + id, 6, x => x.od('wyprzedzenie', 'ty', id) < 3 && x.r(id).s < x.ty.s - 1 && x.wiek > 15 && !(id === 'brandvold' && x.tyPod) && !(x.m === 1 && x.zeg - (x.k.kiedy.lid_ty ?? -99) < 14), { kto: 'ty', r: ['wyp', 8], po: ['srodek'] })), T('wypb', 6, x => x.tyPod && x.od('wyprzedzenie', 'ty', 'brandvold') < 3 && x.r('brandvold').s < x.ty.s - 1 && x.wiek > 15, { kto: 'ty', r: ['wyp', 8] }), odp('srodek', x => !x.tyPod && x.agr(x.ty.s) < 40 && x.wewn > 0),
  ...kazdy(R5, id => T('str_' + id, 5, x => x.od('wyprzedzenie', id, 'ty') < 3 && x.r(id).s > x.ty.s + 1 && x.wiek > 20 && x.od('atak', id) > 4 && (id !== 'hoekstra' || !x.tyPod), { kto: 'ty', r: ['wyp', 8], j: 1 })), ...[2, 3, 4].map(k => T('mjs_' + k, 4, x => x.m === k && x.tyDoMety > 420 && x.od('wyprzedzenie', 'ty') < 12 && x.h(14)?.m > k && x.h(2)?.m === k, { kto: 'ty', j: 1, r: ['poz', 14] })),
  ...kazdy(R5, id => T('lid_' + id, 6, x => !x.pod && x.od('zmiana_lidera', id) < 6 && x.L.id === id && x.od('premia') > 8 && x.doMety > 430, { kto: id, r: ['lid', 9] })), ...kazdy(W6, id => T('flid_' + id, 8.7, x => x.od('zmiana_lidera', id) < 2 && x.L.id === id && miedzy(x.doMety, 45, 430), { kto: id, co: 12 })), T('lid_ty', 7, x => x.od('zmiana_lidera', 'ty') < 9 && x.m === 1 && x.wiek > 20 && x.od('atak', 'ty') > 5 && x.tyDoMety > 430, { kto: 'ty', co: 40, r: ['lid', 9] }),
  ...LUK.map(([g, a, b]) => T(g, 3.6, x => !x.pod && miedzy(x.luka, a, b) && x.doMety > 700 && x.L.s > x.sz + 250, { r: ['gap', 24] })), ...DOC.map(([g, a, b]) => T(g, 4.6, x => !x.tyPod && x.m > 1 && x.ty.t === null && miedzy(x.sek, a, b) && x.doMety > (g === 'doc_10' ? 1200 : 700) && x.ty.s > x.sz + 300, { r: ['gap', 24], kto: 'ty', j: 1 })),
  T('odr', 4.8, x => x.wP > 14 && x.ty.s > x.sz + 790 && !x.tyPod && x.m > 1 && x.h(15) && x.h(15).sek - x.sek > 1.2 && x.sek > .8 && x.h(15).s > x.sz && x.od('szeroko', x.L.id) > 18 && x.h(15).lid === x.L.id, { kto: 'ty', j: 1, co: 60, r: ['tr', 40] }), T('trac', 4, x => x.ty.s > x.sz + 790 && x.tyDoMety > 900 && x.m > 1 && x.h(15) && x.sek - x.h(15).sek > 1.5 && x.h(15).s > x.sz && x.od('gleba', 'ty') > 25 && x.od('szeroko', 'ty') > 20 && x.h(15).lid === x.L.id && x.ty.t === null, { kto: 'ty', j: 1, r: ['tr', 40] }),
  T('bzj', 5, x => miedzy(x.od('blad', 'zjazd'), .5, 25) && !x.tyPod && !x.przej, { kto: 'ty', kryt: 1 }), T('widzi', 5, x => x.prz && !x.tyPod && miedzy(x.prz.s - x.ty.s, 4, 13) && x.h(7)?.przM > 18, { kto: 'ty', j: 1, r: ['poz', 14] }), T('cien', 3.2, x => !x.tyPod && x.doMety > 1100 && x.b.oslona > .55 && x.ty.v > 14, { kto: 'ty', j: 1 }),
  T('v70', 3.4, x => !x.pod && x.doMety > 900 && x.widac?.v > 19.3, { j: 1 }), T('agr7', 4.6, x => x.zostalo === 7 && x.poAgr < 70 && !x.pod), T('agr4', 4, x => x.zostalo === 4 && x.poAgr < 90),
  // Zaręba zmienia jazdę (gracz wszedł w siodło albo oddał prowadzenie)
  T('prze', 6, x => x.przej && x.ty.t === null && !x.b.upadek && (miedzy(x.wP, 2, 40) && x.m < x.przej.m || miedzy(x.wP, 2, 22) && x.b.moc > x.tempo * 1.14 && x.h(3) && x.ty.v - x.h(3).v > (x.tyPod ? .5 : 1.5)), { kto: 'ty', r: ['wyp', 5], v: (x, i) => i !== 3 || x.m < x.przej.m && x.przej.m > 3 }), T('przh', 5, x => !x.tyPod && x.przej && x.wP > 12 && x.przej.klasa < .975 && x.W.klasa > x.przej.klasa + .05, { kto: 'ty', j: 1 }), T('przz', 5, x => x.przej && miedzy(x.wP, 6, 60) && x.tyPod && !x.b.upadek && x.b.bomba <= 0 && x.od('gleba', 'ty') > 15 && x.ty.v < 2.6 && x.h(6)?.v > 3.7, { kto: 'ty', j: 1 }),
  T('odszcz', 5, x => x.m === 1 && x.kryt && x.przej && miedzy(x.doMety, 450, 2600) && x.lidOd > 10, { kto: 'ty', j: 1 }), T('dwajza', 4, x => x.m === 1 && !x.tyPod && ZJ.includes(x.J[1].id) && ZJ.includes(x.J[2].id) && x.lidOd > 6 && x.ty.t === null, { kto: 'ty', j: 1, r: ['poz', 12] }), T('czolo', 4, x => x.m === 1 && miedzy(x.doMety, 1050, 3300) && x.lidOd > 14, { kto: 'ty', j: 1, r: ['poz', 12] }),
  // końcówka
  T('km3', 5.9, x => miedzy(x.doMety, 2860, 3010)), T('km2', 5.9, x => miedzy(x.doMety, 1870, 2010)), T('km1', 8, x => miedzy(x.doMety, 890, 1005)), T('kmg_a', 5, x => miedzy(x.doMety, 520, 860) && x.luka < 1.2 && x.za(x.J[2]) < 3, { r: ['kmg', 99] }), T('kmg_b', 5, x => miedzy(x.doMety, 480, 860) && miedzy(x.luka, 1.2, 2.6), { r: ['kmg', 99] }), T('kmg_c', 5, x => miedzy(x.doMety, 480, 860) && x.luka > 4, { r: ['kmg', 99] }),
  T('km73', 5.5, x => x.m === 2 && miedzy(x.tyDoMety, 560, 930) && x.sek < 6, { kto: 'ty', j: 1, v: (x, i) => i === 1 ? x.sek < 1.1 : x.sek >= 1.1 }), T('pros', 7, x => x.zostalo === 0 && miedzy(x.doMety, 360, 475)), T('fsam', 7, x => x.luka > 5 && miedzy(x.doMety, 60, 260), { r: ['fin', 6] }), T('fdwo', 8, x => x.luka < 1 && x.za(x.J[2]) > 2.2 && miedzy(x.doMety, 60, 430), { r: ['fin', 6] }), T('ftrz', 8, x => x.za(x.J[2]) < 1.5 && miedzy(x.doMety, 60, 430), { r: ['fin', 6] }),
  T('f73g', 8.5, x => x.m === 2 && x.lukaM < 7 && Math.abs(x.ty.off - x.L.off) > .7 && x.ty.v > x.L.v + .3 && miedzy(x.tyDoMety, 60, 330), { kto: 'ty' }), T('f73z', 8.5, x => x.m === 2 && miedzy(x.lukaM, 3, 26) && x.h(2) && x.h(2).lid === x.L.id && x.h(2).lukaM - x.lukaM > 2 && miedzy(x.tyDoMety, 60, 280), { kto: 'ty' }), ...kazdy(R5, id => T('f100_' + id, 8.4, x => x.L.id === id && miedzy(x.doMety, 78, 130), { kto: id })), T('f73p', 8.5, x => x.m === 1 && miedzy(x.tyDoMety, 78, 130), { kto: 'ty' }), T('f73u', 9, x => x.m === 1 && miedzy(x.tyDoMety, 14, 72) && x.luka < 1.6 && x.ty.t === null, { kto: 'ty' }),
  T('bfin', 8, x => x.od('blad', 'finisz') < 5 && x.ty.t === null && x.tyDoMety > 330, { kto: 'ty', kryt: 1 }),
  // meta
  T('metas_ty', 10.5, x => x.od('meta', 'ty') < 2.5 && x.m === 1 && (x.D.t === null ? x.me - x.D.s < 2.6 : x.D.t - x.ty.t < .2), { kto: 'ty', r: ['meta', 99], po: ['metat'] }), T('meta_ty', 10, x => x.od('meta', 'ty') < 3 && x.m === 1, { kto: 'ty', r: ['meta', 99], po: ['metat'] }), odp('metat', x => x.m === 1 && x.ty.t !== null, { czekaj: 1.2 }),
  ...kazdy(R5, id => T('meta_' + id, 10, x => x.od('meta', id) < 3 && x.J[0].id === id, { kto: id, r: ['meta', 99], po: ['metas'] })), odp('metas', x => x.J[1].t !== null && x.J[1].t - x.J[0].t < .15), ...[2, 3, 4, 5, 6].map(k => T('metam_' + k, 8, x => x.od('meta', 'ty') < 9 && x.m === k && !x.W.peloton.zlapal, { kto: 'ty' })), T('metam_p', 8, x => x.od('meta', 'ty') < 9 && x.m > 1 && x.W.peloton.zlapal, { kto: 'ty' }),
  ...['wczesnie', 'tunel', 'zjazd', 'finisz'].map(k => T('metae_' + k, 5, x => x.ile('blad', k) > 0 && !x.przej && x.m > 1 && miedzy(x.od('meta', 'ty'), 4, 18), { kto: 'ty' })),
];
TEMATY.push(...TEMATY3); TEMATY.find(q => q.g === 'otw').r = ['otw', 999]; for (const q of TEMATY) if (q.po) q.po = q.po.filter(g => KWESTIE[g]);

const PO = /^(meta|wyg|drugi|dalej|konec|wroc)/; // za metą już tylko o wyniku
// ile ciszy przed kolejnym wejściem, zależnie od ważności: w transmisji prawie nic, w siodle dużo
const cisza = (w, j) => w >= 8 ? .05 : j ? w >= 7 ? .3 : w >= 6 ? 3 : 9 : w >= 6 ? .15 : w >= 4 ? .45 : .8;

export class Komentarz {
  constructor(dz, { plik = 'd/komentarz.bin' } = {}) { this.dz = dz; this.plik = plik; this.plik2 = plik.replace('.bin', '-2.bin'); this.akt = 2; this.pam = {}; this.dec = {}; this.il = {}; try { this.il = JSON.parse(localStorage.getItem('zjazd.komentarz2') || '{}'); } catch { /* bez pamięci */ } this.x = { k: this }; this.zegar = () => performance.now() / 1000; this.nowy(1); if (typeof window !== 'undefined') setTimeout(() => this.laduj(), 1500); }
  // cały plik w pamięci to mp3, rozkodowuje się tylko to, co zaraz zagra; to, co leży na początku pliku, można mówić, zanim dojdzie reszta
  async laduj() {
    if (this.akt < 2 && !this.b2) await this.sciagnij(2); if (!this.b) await this.sciagnij(1); // w aktach 1 i 2 najpierw ich własny plik, potem duży
  }
  async sciagnij(n) {
    const B = n > 1 ? 'b2' : 'b', J = n > 1 ? 'jest2' : 'jest', L = 'laduje' + n; if (this[B] || this[L]) return; this[L] = true; const ile = Math.max(0, ...Object.values(n > 1 ? GLOSY2 : GLOSY1).map(g => g[1])); if (!ile) return;
    try { const r = await fetch(n > 1 ? this.plik2 : this.plik); if (!r.ok) throw new Error(r.status); const c = r.body.getReader(), b = new Uint8Array(ile); let m = 0; this[B] = b; this[J] = 0; for (;;) { const { done, value } = await c.read(); if (done) break; b.set(value.subarray(0, ile - m), m); this[J] = m = Math.min(ile, m + value.length); } } catch (e) { console.warn('komentarz', e.message); this[L] = false; this[B] = null; if (n > 1) this.akt2Brak = true; }
  }
  // następna przełęcz tego samego etapu: zostaje pamięć decyzji i to, co już padło
  przesiadka(o) { this.ustawAkt(o?.wys?.id ?? o?.tr?.id); }
  ustawAkt(id) { const a = id === 'gavia' ? 0 : id === 'mortirolo' ? 1 : 2; if (a !== this.akt) { this.akt = a; this.agr = null; if (typeof window !== 'undefined') this.laduj(); } }
  nowy(ziarno = 1) {
    this.z = 1 + Math.abs(Math.floor(ziarno) * 48271 + 11) % 2147483645; for (let i = 0; i < 4; i++) this.los(); this.kaprys = this.los(); this.zeg = this.rz = 0; this.ost = null; this.tik = -1; this.sk = 0; this.skG = null; this.skN = {}; this.slysz = {}; if (this.ciag) this.pam = { ...this.pam, ...this.dec }; else { this.pam = {}; this.byly = new Set(); } this.ciag = false; this.dec = {}; this.kPyt = {}; this.m2 = null; this.nMin = 1; this.agr = null; this.kiedy = {}; this.rodz = {}; this.zd = []; this.his = []; this.hT = 0; this.mowa = null; this.wroc = null; this.ostKon = -9; this.ostR = -99; this.ostMost = -99; this.oddech = 0; this.odp = null; this.ostKto = null; this.lid = null; this.kolo = this.czub = 0; this.przej = null; this.kryt = false; this.ciszaDo = 0; this.napis = null; this.przew = null; const S = this.skr; if (S && !S.koniec && this.zegar() < S.do) { this.mowa = { k: S.k, w: 8, od: 0, do: Math.min(20, S.do - this.zegar()), koniec: false, dl: false, sek: 9, skad: 0 }; S.M = this.mowa; } /* spięcie z przewijania kończy się już na podjeździe: waga 8, więc wejście w siodło go nie ucina, a dyrektor czeka */ else this.dz?.zamilknij?.('tv');
  }
  los() { return (this.z = this.z * 16807 % 2147483647) / 2147483647; }
  cisza() { this.mowa = null; this.odp = null; this.wroc = null; this.napis = null; this.ostKon = this.rz; this.dz?.zamilknij?.('tv'); }

  zdarzenie(z, wys, bike) {
    if (z.co === 'bokiem') z = { ...z, komu: wys.korS }; /* którą stroną drogi */ if (z.co === 'pociag' || z.co === 'zmiana') z = { ...z, kto: skrotDruz(z.kto) }; else if (z.co === 'pytanie') this.kPyt[skrotDec(z.kto)] = this.zeg; else if (z.co === 'decyzja') this.dec[skrotDec(z.kto)] = { wybor: z.komu, zeg: this.zeg, akt: this.akt }; else if (z.co === 'oddanie' || z.co === 'przejecie') this.kPyt = {};
    this.zd.push({ co: z.co, kto: z.kto, komu: z.komu, ile: z.ile, zeg: this.zeg }); if (z.co === 'oddanie') this.przej = null; if (z.co === 'wyprzedzenie' && z.kto === 'ty') { const r = wys.jada.find(r => r.id === z.komu); this.wewn = r ? Math.sign(wys.dr.wez(wys.ja.s, {}).k) * Math.sign(wys.ja.off - r.off) : 0; }
    if (z.co === 'przejecie') { this.przej = { zeg: this.zeg, m: wys.miejsce, poz: wys.pozycja, klasa: wys.klasa, sek: this.x.sek || 0 }; this.odp = this.wroc = null; if (this.mowa && this.mowa.w < 8) this.cisza(); }
  }

  stan(wys, bike, tryb, uj) {
    const x = this.x, k = this, t = wys.czas, sz = wys.szczyt, me = wys.dr.meta, ja = wys.ja, J = [...wys.jada].sort((a, b) => (a.t ?? 1e9) - (b.t ?? 1e9) || b.s - a.s), L = J[0], D = J[1];
    const za = (r, p = L) => r === p ? 0 : p.t !== null && r.t !== null ? r.t - p.t : Math.max(0, t - wys.kiedy(p, Math.min(r.s, me))); if (this.lid?.id !== L.id) this.lid = { id: L.id, zeg: this.zeg };
    const A = this.agr ||= wys.dr.agrafki.filter(a => a <= me), zj = A.filter(a => a > sz && a > L.s), prz = A.filter(a => a <= L.s).pop(), m = J.indexOf(ja) + 1, przed = m > 1 && J[m - 2].t === null ? J[m - 2] : null, kto = uj?.kto?.id ?? uj?.kto;
    const pas = (co, q, komu) => z => z.co === co && (q === undefined || z.kto === q) && (komu === undefined || z.komu === komu);
    return Object.assign(x, { t, sz, me, J, L, D, ty: ja, b: bike, W: wys, m, za, zeg: this.zeg, wiek: this.zeg, tempo: wys.typ.tempo, j: tryb === 'jazda', uj: uj?.rodzaj, kto, widac: tryb === 'jazda' ? ja : wys.wsz.find(r => r.id === kto),
      pod: L.s < sz, tyPod: ja.s < sz, doSz: sz - L.s, tyDoSz: sz - ja.s, doMety: L.t !== null ? -1 : me - L.s, tyDoMety: me - ja.s, tun: wys.tunel ?? sz - 170, stromo: wys.stromo ?? sz - 500, sek: za(ja), luka: za(D), lukaM: L.s - D.s, akt: this.akt, dec: this.dec, pam: this.pam, kPyt: this.kPyt, rozp: L.s - (J[5] || J.at(-1)).s, pel: this.akt < 2 ? 99 : t - wys.kiedy(L, Math.max(0, wys.peloton.s)), prz: przed, zostalo: zj.length, poAgr: L.s - (prz ?? -1e4), lidOd: this.zeg - this.lid.zeg,
      kolo: this.kolo, czub: this.czub, przej: this.przej, wP: this.przej ? this.zeg - this.przej.zeg : 1e9, kryt: this.kryt, ostKto: this.ostKto, wewn: this.wewn, atakujacy: wys.jada.find(r => r.id === [...this.zd].reverse().find(z => z.co === 'atak')?.kto),
      r: id => wys.jada.find(r => r.id === id), miejsce: id => J.findIndex(r => r.id === id) + 1, agr: s => Math.min(...A.map(a => Math.abs(a - s))), h: n => { const q = this.his; let w = null; for (let i = q.length - 1; i >= 0; i--) if (this.zeg - q[i].zeg >= n - .3) { w = q[i]; break; } return w && this.zeg - w.zeg < n + 2.5 ? w : null; },
      od: (co, q, komu) => { for (let i = k.zd.length - 1; i >= 0; i--) if (pas(co, q, komu)(k.zd[i])) return k.zeg - k.zd[i].zeg; return 1e9; }, ile2: g => [...k.byly].filter(b => b.startsWith(g + '_')).length, ile: (co, q) => k.zd.filter(pas(co, q)).length, ost: (co, q) => k.zd.filter(pas(co, q)).pop() });
  }

  // wołane co klatkę; tryb: 'tv' | 'jazda' | 'meta' | 'powtorka'; skup 0..1: podgląd z góry w jazdzie; dt może być zwolnione, mowę liczy zegar prawdziwy
  klatka(dt, wys, bike, { tryb = 'tv', ujecie, skup = 0 } = {}) {
    const teraz = this.zegar(), dr = this.ost === null ? dt : Math.min(.25, teraz - this.ost); this.ost = teraz; if (!wys || !(dt > 0)) return; this.ustawAkt(wys.id); if (typeof window !== 'undefined' && (!this.b || this.akt < 2 && !this.b2) && !((this.proba_ -= dr) > 0)) { this.proba_ = 4; this.laduj(); } if (tryb === 'przewijanie') return this.przewijanie(wys, bike); this.zeg += dt; this.rz += dr; const M = this.mowa; if (M && (M.koniec || this.rz > M.do)) this.koniecMowy(M);
    this.kolo = bike.oslona > .5 ? this.kolo + dt : 0; if (this.rz - this.tik < .08) return; this.tik = this.rz; const x = this.stan(wys, bike, tryb, ujecie); if (this.akt < 2) stan2(x, this, wys, bike); else if (x.tyPod && x.wiek > 5) this.nMin = Math.min(this.nMin, bike.nogi ?? 1); x.nMin = this.nMin; const uz = this.zeg - (this.ostZeg ?? 0); this.ostZeg = this.zeg; this.czub = x.m === 1 && x.tyPod ? this.czub + uz : 0;
    if (this.zeg >= this.hT) { this.hT = this.zeg + 1; this.his.push({ zeg: this.zeg, m: x.m, sek: x.sek, luka: x.luka, lukaM: x.lukaM, lid: x.L.id, pel: x.pel, v: x.ty.v, s: x.ty.s, przM: x.prz ? x.prz.s - x.ty.s : 1e9, poz: x.poz, wGr: x.wGr, ileF: x.ileF, przew: x.przewaga }); if (this.his.length > 60) this.his.shift(); }
    if (skup < .3) this.sk = 0; else if (skup > .6 && !this.sk) this.sk = 1; if (this.sk || skup > .3) { if (this.sk === 1 && !this.mowa && this.dz?.mowi !== 'radio') { this.sk = 2; this.zGory(x); } x.skup = true; } else x.skup = false;
    if (this.mowa?.dl) this.rozmowa(this.mowa, x); else this.wybierz(x);
  }
  koniecMowy(M) {
    this.mowa = null; this.napis = null; this.ostKon = this.rz; this.oddech = M.dl ? .5 + this.los() * 1.6 : this.los() * .7; if (M.dl) this.ostR = this.rz; if (M.cisza && !M.przerwane) this.ciszaDo = this.rz + M.cisza;
    if (M.dl && M.przerwane) this.odloz(M, M.ciecia.filter(c => Math.abs(c) <= this.rz - M.od + M.skad).length); // radio albo coś innego ucięło w pół zdania: wracamy do początku tej wypowiedzi
  }
  get zajety() { return !!this.mowa && !this.mowa.dl && this.mowa.w >= 8; } // krzyczą: dyrektor za metą czeka, aż skończą
  get spina() { return !!this.mowa && this.mowa === this.skr?.M && this.rz < this.mowa.do; } // kończą zdanie z przewijania: dyrektor czeka te parę sekund
  // --- rozmowa: w każdym cięciu wolno ją przerwać, a trzeba, gdy przestała być prawdą albo zaraz będzie kreska ---
  rozmowa(M, x) {
    const p = this.rz - M.od + M.skad, c = M.ciecia[M.i], doC = c === undefined ? M.sek - p : Math.abs(c) - p, naj = this.kandydat(x, M); if (naj && naj.q.w >= 7 && doC > (naj.q.w >= 8 ? .25 : .9)) { this.odloz(M, M.i); this.utnij(); return this.powiedz(naj.q, naj.v, x); }
    if (c === undefined || doC > .02) return; const kr = this.doKreski(x), dalej = Math.abs(M.ciecia[M.i + 1] ?? M.sek) - Math.abs(c); M.i++;
    if (naj) { this.odloz(M, M.i); this.utnij(); return this.powiedz(naj.q, naj.v, x); } if (x.j || !M.trwa(x, M.nr) || dalej > kr - 1.3) { this.utnij(); if (!x.j) this.odloz(M, M.i); }
  }
  utnij() { this.ostR = this.rz; this.mowa = null; this.napis = null; this.ostKon = this.rz; this.oddech = .3; this.dz?.zamilknij?.('tv', .14); }
  // wraca się od ostatniego cięcia; jeśli z tej wypowiedzi padło już więcej niż chwila, to od następnego, żeby nikt nie powtarzał tego samego zdania
  odloz(M, i, p = this.rz - M.od + M.skad) { const c = n => n ? Math.abs(M.ciecia[n - 1] ?? M.sek) : 0; if (p - c(i) > 1.2) i++; if (M.sek - c(i) > 5 && M.wrocil < 2) this.wroc = { n: M.wrocil, q: M.temat, v: M.v, i, c: c(i), kto: i ? M.ciecia[i - 1] < 0 ? 'A' : 'M' : M.v.kto, rz: this.rz }; }
  doKreski(x) { if (this.akt < 2) return Math.max(0, x.me - x.ty.s) / Math.max(2, x.ty.v) + 6; /* tu nie ma kreski, tylko przejście do przewijania */ return Math.min(x.doMety > 0 ? x.doMety / Math.max(4, x.L.v) : 99, x.doSz > 0 ? x.doSz / Math.max(3, x.L.v) : 99); } // sekundy do kreski na mecie i na premii

  // --- przewijanie: jedno spięcie, co się stało, a po wyborze gracza jedno zdanie o nim. Klatek wtedy nie ma (świat się wymienia), więc liczy się tylko sam dźwięk. ---
  przewijanie(wys, bike) {
    if (this.przew) return; this.przew = true; this.ciag = true; this.wroc = this.odp = null; const x = this.stan(wys, bike, 'tv', null); if (this.akt < 2) stan2(x, this, wys, bike); const str = x.fav ? (x.mg?.strata ?? 0) - (x.fav.strata ?? 0) : 0;
    this.kol = (wys.ek || []).filter(r => r.jest && !r.zuzyty).length; this.zaG = !x.wUc && (x.za || str > 6);
    this.ostG = this.akt > 1 ? null : this.akt ? this.zaG ? 'p2_t' : 'p2_f' : x.wUc ? 'p1_u' : this.zaG ? 'p1_t' : 'p1_f'; if (this.ostG) this.spiecie(this.ostG, this.mowa && !this.mowa.dl ? Math.max(0, this.mowa.do - this.rz) : 0); else this.skr = null;
  }
  // kronika: to, co oddaje miedzy() z etap.js; bez niej nie wiadomo, czy zjazd na całość nie skończył się w rowie, więc o nim się milczy
  poWyborze(id, kronika) {
    if (this.przew === null) return; const pech = kronika?.some(z => z.co === 'gleba' || z.co === 'defekt'), przewaga = this.akt === 0 && this.ostG !== 'p1_u' ? kronika?.find(z => z.co === 'przewaga')?.ile ?? 0 : 0, kiedy = () => this.skr && !this.skr.koniec ? Math.max(0, this.skr.do - this.zegar()) + .25 : .1;
    const g = id === 'zjazd' ? kronika && !pech && 'pw_zjazd' : id === 'przod' && this.zaG ? this.akt === 0 && this.kol > 1 && 'pw_ciagna' : 'pw_' + id; if (g && KWESTIE2[g]) this.spiecie(g, kiedy());
    const u = miedzy(przewaga, 110, 135) ? 'uc_120' : miedzy(przewaga, 168, 195) ? 'uc_180' : null; if (u && kiedy() < 6) this.spiecie(u, kiedy());
  }
  // po ilu sekundach zacząć; późniejsze spięcie czeka, aż wybrzmi poprzednie
  spiecie(g, po) {
    const k = g + '_1'; if (this.byly.has(k) || !this.ma(k)) return; this.byly.add(k); const S = this.skr = { k, do: this.zegar() + po + this.sek({ k, w: KWESTIE2[g][0] }) + .3, koniec: false }; if (!po || this.mowa?.dl) this.utnij();
    const mow = () => { if (this.proba) return this.proba({ k, w: KWESTIE2[g][0] }, S.do - this.zegar(), { w: 5 }, this.x); this.dz?.glos?.(this.bajty(k), { kanal: 'tv', glosnosc: 1 })?.then?.(() => { S.koniec = true; if (S.M) S.M.koniec = true; }); }; po > .05 && !this.proba ? setTimeout(mow, po * 1000) : mow();
  }

  // gracz w siodle przytrzymał podgląd z góry: jedno krótkie zdanie o sytuacji i nic więcej do końca podglądu
  zGory(x) {
    if (this.akt < 2) { const q = TEMATY2.filter(q => q.gora && q.war(x)).map(q => ({ q, v: this.wariant(q, x) })).filter(o => o.v).sort((a, b) => b.q.w - a.q.w)[0]; return q && this.powiedz({ ...q.q, w: 7 }, q.v, x); }
    const K = [], d = (g, w, r) => KWESTIE[g] && K.push({ g, w, r }), okno = (T, v) => T.find(q => miedzy(v, q[1], q[2])); for (const r of x.W.ry) { if (x.pod && x.od('odpada', r.id) < 10 && x.za(r) > 1.3 && x.od('atak', r.id) > 14) d('odp_' + r.id, 4.5); if (x.pod && r.bomba > 1 && x.od('bomba', r.id) < 10) d('bomba_' + r.id, 4.5); }
    if (x.pod) d('prow_' + x.L.id, x.lidOd < 15 ? 4 : 3); else if (x.lidOd < 25 || x.L.id === 'lindner') d('lid_' + x.L.id, 4); else if (x.m === 1) d('czolo', 3); const p = !x.W.peloton.zlapal && x.doMety > 350 && okno(PEL, x.pel), c = x.m > 1 && okno(DOC, x.sek), l = okno(LUK, x.luka); if (p) d(p[0], 3, ['pel', 30]); if (c) d(c[0], 3, ['gap', 24]); if (l) d(l[0], 2.5, ['gap', 24]);
    let naj = null, np = -1; for (const q of K) { if (q.g === this.skG) continue; KWESTIE[q.g].forEach((t, i) => { const k = `${q.g}_${i + 1}`, n = this.slysz[k]; if (!this.ma(k) || n !== undefined && this.rz - n < 25) return; const o = q.w - (this.skN[q.g] || 0) * .9 + this.los(); if (o > np) { np = o; naj = { q, v: this.zWariantu(q.g, i) }; } }); }
    if (naj) { this.skG = naj.q.g; this.skN[naj.q.g] = (this.skN[naj.q.g] || 0) + 1; this.powiedz({ g: naj.q.g, w: 7, r: naj.q.r }, naj.v, x); }
  }

  // najlepsze wejście w tej chwili; M: trwająca wypowiedź, w którą trzeba by wejść
  kandydat(x, M) {
    const cicho = this.rz - this.ostKon, O = this.odp && this.rz < this.odp.do ? this.odp : null, radio = x.j && (this.dz?.mowi === 'radio' || x.W.kom?.length && x.t - x.W.ostR > 6.4), kr = this.doKreski(x); let naj = null, np = -1; const dyr = this.dz?.mowi === 'radio', po = x.ty.t !== null && this.akt > 1; if (dyr && O) O.do = Math.max(O.do, this.rz + 2.5); // odpowiedź poczeka, aż dyrektor skończy
    for (const q of this.akt < 2 ? TEMATY2 : TEMATY) {
      const w = q.w, jest = !!O && O.g.includes(q.g); if (q.odp && !jest || q.dl && (M || x.j) || dyr && w < 10 || po && !PO.test(q.g)) continue; if (x.j && !q.j && !jest && w < 6) continue; if (M && !M.dl && !(w >= 8 && w > M.w && (M.w < 7 || w >= 9) && (w >= 9 || this.rz - M.od > .6))) continue; if (M?.dl && w < 4.5) continue; if (radio && w < 8 || this.rz < this.ciszaDo && w < 7 || x.skup && w < 8) continue;
      if (!M && cicho < (jest ? q.czekaj || .2 : cisza(w, x.j) + (w < 6 ? this.oddech : 0))) continue; const bylo = this.kiedy[q.g]; if (bylo !== undefined && (!q.co || this.zeg - bylo < q.co)) continue; if (q.r && this.zeg - (this.rodz[q.r[0]] ?? -1e9) < q.r[1]) continue; if (!q.dl && !q.war(x)) continue;
      let p = w + (jest ? 2.2 - O.g.indexOf(q.g) * .25 : 0) + (q.kto && q.kto === x.kto ? .7 : 0) + this.los() * .8; const v = this.wariant(q, x); if (!v) continue; if (q.dl) { p += (this.rz - this.ostR < 25 ? 0 : 2.4) - Math.min(2, .5 * (this.il[v.k] || 0)); if (Math.min(this.sek(v), Math.abs(this.ciecia(v)[1] ?? 99)) + 1.5 > kr) continue; } else if (w < 9 && this.sek(v) + (w < 8 ? 1 : .3) > kr) continue; /* musi się skończyć przed kreską, krzyk ma przed sobą ciszę */ if (p > np) { naj = { q, v }; np = p; }
    }
    return naj;
  }
  wybierz(x) {
    const naj = this.kandydat(x, this.mowa), W = this.wroc; if (W && !this.mowa && !x.j && (!naj || naj.q.w < (W.most ? 7 : 4))) { // nic pilnego: wracamy do przerwanej rozmowy, zwykle ze słowem przejścia
      const kr = this.doKreski(x), ile = Math.abs(this.ciecia(W.v)[W.i] ?? W.v.sek) - W.c; if (this.rz - W.rz > 32 || !W.q.trwa(x, W.v.nr) || ile + 2.5 > kr) this.wroc = null; else if (this.rz - this.ostKon < (W.most ? .15 : .5 + this.oddech * .5)) return; else { if (!W.most && ile + 6 < kr && this.rz - W.rz > 7 && this.rz - this.ostMost > 70 && this.los() < .7) { W.most = true; this.ostMost = this.rz; const g = 'wroc_' + W.kto, v = this.wariant({ g }, x); if (v) return this.powiedz({ g, w: 4 }, v, x); } this.wroc = null; return this.powiedz(W.q, W.v, x, W); } }
    if (naj) this.powiedz(naj.q, naj.v, x);
  }
  // najrzadziej słyszany wariant, także z poprzednich wyścigów
  wariant(q, x) {
    let naj = null, n = 1e9; const w = KWESTIE[q.g]; if (q.stare && w.filter((_, i) => !this.byly.has(`${q.g}_${i + 1}`)).length < 2) return null; /* w akcie 1 i 2 zostawia coś na finał */ for (let i = 0; i < w.length; i++) { const k = `${q.g}_${i + 1}`; if (this.byly.has(k) && !(q.co && w.length === 1 && !q.dl && this.akt > 1) || this.akt > 1 && NIE3.has(k) || q.v && !q.v(x, i + 1) || !this.ma(k)) continue; const p = (this.il[k] || 0) + this.los() * .9; if (p < n) { n = p; naj = i; } } return naj === null ? null : this.zWariantu(q.g, naj);
  }
  zWariantu(g, i) { const k = `${g}_${i + 1}`, w = KWESTIE[g][i]; return { k, nr: i + 1, w, kto: w.trim()[0], sek: this.sek({ k, w }) }; }
  sek(v) { return GLOSY[v.k]?.[2] ?? v.w.length / 15; }
  ciecia(v) { const g = GLOSY[v.k]; if (g) return g[3] || []; let t = 0; const L = tury(v.w), C = []; L.forEach((l, i) => { const b = czysto(l.t).length / 14.6 + .25; t += b; if (i < L.length - 1 && !/--$/.test(l.t)) C.push(+(L[i + 1].kto === 'A' ? -t : t).toFixed(2)); }); return C; } // bez nagrań: na oko, do symulacji
  ma(k) { const g = GLOSY[k]; return this.proba ? true : !!g && (GLOSY2[k] ? !!this.b2 && g[1] <= this.jest2 : !!this.b && g[1] <= this.jest); }
  bajty(k, skad = 0) { const g = GLOSY[k]; return (GLOSY2[k] ? this.b2 : this.b).slice(g[0] + Math.floor(skad * BNS / 72) * 72, g[1]); }
  powiedz(q, v, x, W) {
    const skad = W?.c || 0, sek = v.sek - skad, M = this.mowa = { k: v.k, w: q.w, od: this.rz, do: this.rz + sek + .5, koniec: false, cisza: q.cisza, dl: !!q.dl, sek: v.sek, skad, v, nr: v.nr, temat: q, trwa: q.trwa, ciecia: q.dl ? this.ciecia(v) : [], i: W?.i || 0, wrocil: W ? (W.n || 0) + 1 : 0 }; if (this.wroc && q.g === this.wroc.q.g && !W) this.wroc = null;
    this.byly.add(v.k); this.slysz[v.k] = this.rz; this.kiedy[q.g] = this.zeg; if (q.r) this.rodz[q.r[0]] = this.zeg + sek; if (q.kryt) this.kryt = true; if (q.kto) this.ostKto = q.kto; this.odp = q.po?.length ? { g: q.po, do: this.rz + sek + 3.2 } : null; this.napis = { tekst: czysto(v.w.trim().replace(/^[MA]: /gm, '').replace(/\n/g, ' ')), kto: v.kto === 'M' ? 'Marek' : 'Andrzej', klucz: v.k };
    if (!W) { this.il[v.k] = (this.il[v.k] || 0) + 1; try { localStorage.setItem('zjazd.komentarz2', JSON.stringify(this.il)); } catch { /* trudno */ } }
    if (this.proba) return this.proba(v, sek, q, x, W); if (q.w >= 10) this.dz?.zamilknij?.('radio', .15); /* krzyk na mecie nie czeka na dyrektora */ const o = this.dz?.glos?.(this.bajty(v.k, skad), { kanal: 'tv', glosnosc: x.j ? (q.w >= 9 ? .95 : x.skup ? .9 : .6) : 1 }); // przerwane przez radio albo ważniejsze zdanie: wolne od razu; bez dźwięku liczy się sam czas
    o?.then?.(cale => { M.przerwane = !cale; if (cale || this.dz.mowi) M.koniec = true; });
  }
}
