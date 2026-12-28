// Kto gdzie stoi na przełęczach w środku etapu: dane drogi mówią, gdzie jest zwężenie, gdzie agrafki i gdzie najstromiej, a z tego wychodzi tłum, napisy farbą i tablice.
const los = i => { const x = Math.sin(i * 78.233 + 3.7) * 43758.5453; return x - Math.floor(x); }, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), gladko = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// najstromsze L metrów między a i b: [od, do, średnie nachylenie w %]
export function stromo(dr, a, b, L) { let w = [a, Math.min(b, a + L), 0]; const p = {}; for (let s = a; s <= b - L; s += 5) { const g = (dr.wez(s + L, p).y - dr.wez(s, p).y) / L * 100; if (g > w[2]) w = [s, s + L, g]; } return w; }

// mapa gęstości tłumu 0..1 wzdłuż drogi; wspólna dla ludzi i napisów
export function planAktu(T, tr, start, koniec) {
  const dr = T.droga, j = T.j, las = tr.akt === 2, agr = dr.agrafki.filter(a => a > start - 40 && a < koniec + 80), zw = j.wasko?.[0] > start + 60 && j.wasko[0] < koniec - 100 ? j.wasko[0] : null;
  const rampa = j.rampa || stromo(dr, start + (las ? 220 : 160), Math.max(start + 320, koniec - 70), las ? 240 : 130), f = s => { let g = las ? .07 : .035; for (const a of agr) g = Math.max(g, (las ? .74 : .96) * (1 - gladko(20, 58, Math.abs(s - a)))); if (zw !== null) g = Math.max(g, gladko(zw - 105, zw - 45, s) * (1 - gladko(zw + 4, zw + 34, s))); return Math.max(g, (las ? 1 : .62) * gladko(rampa[0] - 46, rampa[0] + 14, s) * (1 - gladko(rampa[1] - 12, rampa[1] + 46, s))); };
  return { agr, zw, rampa, f };
}

export function rozstawAkt(k) { // k: Kibice
  const { dr, start, telefon, tr, T } = k, koniec = Math.min(k.szczyt, k.meta), rz = telefon ? .5 : 1, L = i => los(i * 1.37 + 5), hw = s => dr.wez(s, k._h ||= {}).hw, plan = k.plan = planAktu(T, tr, start, koniec), { agr, rampa, zw, f } = plan, las = tr.akt === 2; let n = 0;
  k.t0 = rampa[0]; k.t1 = rampa[1]; k.finisz = []; k.bieg = [];
  // drzewa: nikt nie stoi w pniu
  if (T.d.drzewa) { const P = k.pnie = new Map(), D = T.d.drzewa; for (let i = 0; i < D.length; i += 4) { const q = Math.round(D[i] / 2) + ',' + Math.round(D[i + 1] / 2); (P.get(q) || P.set(q, []).get(q)).push(D[i], D[i + 1]); } }
  // szpaler: trzy rzędy tuż za krawędzią asfaltu. Jezdnia zostaje wolna na całą szerokość, bo jedzie nią grupa.
  for (let s = Math.max(8, start - 60); s < Math.min(dr.n - 6, koniec + 45);) { const g = f(s), krok = 1.12 - .34 * g; for (const st of [-1, 1]) { const b = k.brzeg(s, st); for (let r = 0; r < 3; r++) { n++; if (g < .3 || L(n) > [.95 * g + .05, g * .82, g * .55 - .06][r]) continue; const o = .34 + r * .56 + L(n + .2) * .24, si = s + (L(n + .4) - .5) * krok * .5; if (r === 0 && (!b || !k.pobocze(si, st, o))) continue; k.dodaj(si, st * (hw(s) + o), { r: .45, tyl: r, droga: r === 0, ges: g > .6 }); } } s += krok / rz; }
  // gdzie nie ma tłumu: pojedynczo i w parach, czasem rodzina z autem
  for (let s = start - 80; s < koniec + 60; s += las ? 13 : 17) { n++; if (f(s) > .3 || L(n) > (las ? .62 : .7)) continue; const st = L(n + .3) < .5 ? -1 : 1, ile = 1 + Math.floor(L(n + .8) ** 1.6 * 4), o0 = .7 + L(n + .6) ** 2 * 3; for (let i = 0; i < ile; i++) { n++; for (const q of [st, -st]) if (k.dodaj(s + (L(n) - .5) * 5, q * (hw(s) + o0 + L(n + .5) * .9), { r: .6 })) break; } }
  // agrafki od środka i wyżej na łące albo między pniami
  for (const a of agr) { const w = Math.sign(dr.wez(a, {}).k); for (let i = 0; i < (las ? 12 : 22) * rz; i++) { n++; k.dodaj(a + (L(n) - .5) * 34, w * (hw(a) + .7 + L(n + .5) * 3), { r: .55 }); } for (let i = 0; i < (las ? 18 : 46) * rz; i++) { n++; k.dodaj(a + (L(n) - .5) * 60, -w * (hw(a) + 1.8 + L(n + .5) ** 1.4 * 7), { r: .55, dalej: true }); } }
  for (let s = start - 100; s < koniec + 60; s += (las ? 16 : 11) / rz) { n++; if (L(n) > .3 + .5 * f(s)) continue; const st = L(n + .3) < .5 ? -1 : 1, o0 = 3.5 + L(n + .6) ** 1.6 * (las ? 9 : 24), ile = 1 + Math.floor(L(n + .8) * 3.5); for (let i = 0; i < ile; i++) { n++; k.dodaj(s + (L(n) - .5) * 4, st * (hw(s) + o0 + (L(n + .5) - .5) * 3), { r: .55, dalej: true }); } }
  // raca przy wejściu na rampę i na ostatniej agrafce
  for (const [s, st, kol] of [[rampa[0] - 4, 1, [.78, .10, .07]], ...(agr.length ? [[agr[agr.length - 1] + 3, -Math.sign(dr.wez(agr[agr.length - 1], {}).k), [.88, .33, .10]]] : [])]) for (const d of [0, 1.5, -1.5, 3, -3, 4.5, 6, -6]) if (k.dodaj(s + d, st * (hw(s + d) + .9), { rola: 'raca', kolor: kol, r: .4 })) break;
  // biegnący: tylko tam, gdzie przez cały bieg jest pobocze, i cały czas poza asfaltem
  const bieg = las ? [[rampa[0] + 40, 1, 'flaga', 4.6], [rampa[0] + 120, -1, 'doping', 4.4]] : [[rampa[0] + 10, 1, 'doping', 4.8]]; for (const [s0, st0, rola, pr] of bieg) szukaj: for (const st of [st0, -st0]) for (const d of [0, 6, -6, 12, -12, 20, -20, 30]) { const s = s0 + d; let ok = true; for (let i = 0; i < 24 && ok; i += 3) ok = k.brzeg(s + i, st) && k.pobocze(s + i, st, 1) && k.wolnyPien(s + i, st * (hw(s + i) + .8), 1.1); if (!ok) continue; const p = k.dodaj(s, st * (hw(s) + .85), { rola, droga: true, r: .3, biegacz: { pr, stan: 0, dl: 0, max: 15 + 5 * los(s), pobocze: .8 } }); if (p) { k.bieg.push(p); break szukaj; } }
}

// farba na asfalcie: [s, numer rysunku, przesunięcie, szerokość, długość]; nazwiska obsady tam, gdzie stoją ludzie
export function planFarby(T, tr, start, koniec, ile) { const { f } = planAktu(T, tr, start, koniec), W = []; let ost = -1; for (let s = start + 26, i = 0; s < koniec - 8; i++) { const g = f(s); if (los(i * 3.3) < .25 + g) { let r = Math.floor(los(i * 5.1 + tr.akt * 17) * ile); if (r === ost) r = (r + 5) % ile; ost = r; W.push([s, r, (los(i + 9) - .5) * 1.8, 3.2 + los(i + 4) * 1.4, 3 + los(i + 2) * .9]); } s += 9 + (1 - g) * 44 + los(i + 1) * 10; } return W; }
