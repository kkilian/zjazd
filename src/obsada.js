// Kto jedzie: numer, nazwisko, kraj i drużyna tak, jak pokazuje je telewizja, licznik i wyniki. Wszyscy i wszystkie drużyny wymyślone.
// Drużyny. kolory: [góra, spodenki, akcent], dobrane do rozróżnienia z helikoptera; różu nie ma żadna, bo róż to numer 73.
// Numery drużyny o indeksie i to i*10+1 … i*10+8 (Traguardo 7: 71-78), dlatego kolejności nie zmieniać.
const d = (nazwa, skrot, kraj, ...kolory) => ({ nazwa, skrot, kraj, kolory });
export const DRUZYNY = [
  d('Lanterna', 'LNT', 'ITA', 0xb9d63a, 0x1c2a16, 0x1c2a16),
  d('Sierra Nova', 'SNV', 'ESP', 0xd8431f, 0x15161b, 0xf4f1e8),
  d('Cafetal', 'CAF', 'COL', 0x2f7d4f, 0x15161b, 0xf4f1e8),
  d('Fjellkraft', 'FJK', 'NOR', 0xe0a80d, 0x15161b, 0x15161b),
  d('Maison Verdier', 'MVR', 'FRA', 0xf6f3ea, 0xb3202a, 0xb3202a),
  d('Polderhuis', 'PHS', 'NED', 0x1f5fb0, 0x15161b, 0xf4f1e8),
  d('Zeewind', 'ZWD', 'BEL', 0x17181c, 0x17181c, 0xf3e11e),
  d('Traguardo', 'TRG', 'ITA', 0xf6f3ea, 0x16233f, 0xf7a8c4),
  d('Eisenwerk', 'EWK', 'AUT', 0x7a3f98, 0x15161b, 0xf4f1e8),
  d('Havnelys', 'HVL', 'DEN', 0x7cc9ea, 0x12325e, 0x12325e),
  d('Litoral Seguros', 'LSG', 'POR', 0x0f9aa0, 0xf4f1e8, 0xf28a1c),
  d('Highmoor', 'HGM', 'GBR', 0x16305c, 0x16305c, 0x57d0f0),
  d('Rotstein', 'RTS', 'SUI', 0xc41230, 0xc41230, 0xf4f1e8),
  d('Kaiserbach', 'KSB', 'GER', 0xf4f1e8, 0x178a4c, 0x178a4c),
  d('Karavanke', 'KRV', 'SLO', 0x55d08c, 0x123a34, 0xf4f1e8),
  d('Bałtyk Stal', 'BLS', 'POL', 0x8a8f98, 0x15161b, 0xe5342b),
  d('Blue Mesa', 'BMS', 'USA', 0x3b34c9, 0xf4f1e8, 0xff7d3a),
  d('Redgum', 'RDG', 'AUS', 0xf47a16, 0xf4f1e8, 0x16233f),
  d('Laguna Vetro', 'LGV', 'ITA', 0xb7a4ee, 0x2a1f4f, 0x2a1f4f),
  d('Grand Large', 'GRL', 'FRA', 0x6d1a36, 0x6d1a36, 0xf2c230),
  d('Txoritoki', 'TXT', 'ESP', 0x17181c, 0xff5a1f, 0xff5a1f),
  d('Dunmore', 'DNM', 'IRL', 0xe9d9a8, 0x5b3a22, 0x5b3a22),
];
const L = [
  { id: 'ty', nr: 73, imie: 'Kuba', nazwisko: 'ZARĘBA', kraj: 'POL', druzyna: 'Traguardo', skrot: 'TRG', gracz: true },
  { id: 'salcedo', nr: 11, nazwisko: 'SALCEDO', kraj: 'ESP', druzyna: 'Sierra Nova', skrot: 'SNV', stare: 'kozica' },
  { id: 'ocampo', nr: 24, nazwisko: 'OCAMPO', kraj: 'COL', druzyna: 'Cafetal', skrot: 'CAF', stare: 'swistak' },
  { id: 'brandvold', nr: 37, nazwisko: 'BRANDVOLD', kraj: 'NOR', druzyna: 'Fjellkraft', skrot: 'FJK', stare: 'kamikadze' },
  { id: 'hoekstra', nr: 52, nazwisko: 'HOEKSTRA', kraj: 'NED', druzyna: 'Polderhuis', skrot: 'PHS', stare: 'kula' },
  { id: 'lindner', nr: 86, nazwisko: 'LINDNER', kraj: 'AUT', druzyna: 'Eisenwerk', skrot: 'EWK', stare: 'zegarek' },
  { id: 'sartori', nr: 78, nazwisko: 'SARTORI', kraj: 'ITA', druzyna: 'Traguardo', skrot: 'TRG', stare: 'winda' },
  { id: 'ekipa1', nr: 75, nazwisko: 'ZORMAN', kraj: 'SLO', druzyna: 'Traguardo', skrot: 'TRG' },
  { id: 'ekipa2', nr: 72, nazwisko: 'GALVANI', kraj: 'ITA', druzyna: 'Traguardo', skrot: 'TRG' },
  { id: 'uciek1', nr: 193, nazwisko: 'MARSAC', kraj: 'FRA', druzyna: 'Grand Large', skrot: 'GRL' },
  { id: 'uciek2', nr: 136, nazwisko: 'HAVLIK', kraj: 'CZE', druzyna: 'Kaiserbach', skrot: 'KSB' },
  { id: 'uciek3', nr: 172, nazwisko: 'CORRIGAN', kraj: 'AUS', druzyna: 'Redgum', skrot: 'RDG' },
];
const bez = t => String(t || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
try { localStorage.removeItem('zjazd.nazwisko'); } catch { /* prywatne okno */ } // zostało po wersji z własnym nazwiskiem
export const TY = L[0], nazwisko = () => TY.nazwisko;
// po id, po samej nazwie albo po obiekcie kolarza z wyścigu
export function osoba(r) {
  const k = typeof r === 'string' ? r : r?.id ?? r?.nazwa; if (r?.gracz || ['ty', 'gracz', 'ja', 'zareba'].includes(bez(k))) return TY;
  const b = bez(k); return L.find(x => x.id === b || x.stare === b || bez(x.nazwisko) === b) || { id: b, nr: '', nazwisko: String(r?.nazwa ?? k ?? '').toUpperCase(), kraj: r?.kraj || '', druzyna: r?.druzyna || '', skrot: '' };
}
// drużyna po indeksie, nazwie, skrócie albo kolarzu
export const druzyna = x => typeof x === 'number' ? DRUZYNY[x] || null : (x = x?.druzyna ?? x?.nazwa ?? x, DRUZYNY.find(t => t.nazwa === x || t.skrot === x) || (typeof x === 'string' ? DRUZYNY.find(t => t.nazwa === osoba(x).druzyna) : null) || null);
export const kolor = k => '#' + (k ?? 0xf6f3ea).toString(16).padStart(6, '0');
// różnica tak, jak na ekranie transmisji: dziesiąte tylko wtedy, gdy coś znaczą
export const roznica = x => { x = Math.max(0, x || 0); return x < 10 ? x.toFixed(1).replace('.', ',') : `${Math.floor(Math.round(x) / 60)}:${String(Math.round(x) % 60).padStart(2, '0')}`; };
const ILE = (n, a, b, c) => `${n} ${n === 1 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c}`, MIEJSC = n => ILE(n, 'miejsce', 'miejsca', 'miejsc');
// skutek decyzji słowami: zwężenie liczy się w miejscach, ucieczka w przewadze, reszta w sekundach
export function skutek(id, v) {
  if (v == null || v === '') return ''; if (typeof v !== 'number') return String(v); const n = Math.abs(v), r = Math.round(n), t = n < 9.95 ? n.toFixed(1).replace('.', ',') + ' s' : n < 59.5 ? r + ' s' : roznica(n);
  if (id === 'zwezenie') return r ? `${MIEJSC(r)} w ${v > 0 ? 'górę' : 'dół'}` : 'bez zmiany miejsca'; if (id === 'ucieczka') return r < 1 ? 'ucieczka złapana' : v > 0 ? `${t} przewagi` : `ucieczka ma ${t}`; return n < .5 ? 'bez różnicy' : `${t} ${v > 0 ? 'zysku' : 'straty'}`;
}
