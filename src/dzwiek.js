import { RADIO } from './radio.js';
// Dźwięk. Dwa tory: Równica i Stelvio liczą wiatr, opony i hamulce z szumu (jak zawsze), a etap ma własny graf z warstwami (klasa Etap niżej).
const ogr = (v, a, b) => Math.min(b, Math.max(a, v)), los = (a, b) => a + Math.random() * (b - a);

// Pętla bez szwu: ucina ciszę dodaną przez mp3 i wtapia koniec w początek.
function zapetl(b, x = .25) {
  const hz = b.sampleRate, d0 = b.getChannelData(0); let a = 0, k = d0.length; while (a < k && Math.abs(d0[a]) < 1e-4) a++; while (k > a && Math.abs(d0[k - 1]) < 1e-4) k--;
  const X = Math.min(Math.floor(x * hz), Math.floor((k - a) / 4)), n = k - a - X, w = new AudioBuffer({ length: n, numberOfChannels: b.numberOfChannels, sampleRate: hz });
  for (let c = 0; c < b.numberOfChannels; c++) { const z = b.getChannelData(c), y = w.getChannelData(c); y.set(z.subarray(a, a + n)); for (let i = 0; i < X; i++) { const u = i / X * Math.PI / 2; y[i] = z[a + i] * Math.sin(u) + z[a + n + i] * Math.cos(u); } } return w;
}
const szumowy = (hz, sek, f) => { const b = new AudioBuffer({ length: Math.round(hz * sek), numberOfChannels: 1, sampleRate: hz }); f(b.getChannelData(0), hz); return b; };

export class Dzwiek {
  m = { tv: null, radio: null }; nr = {}; b = {};
  // lista nagrań trasy; na etapie wszystko ściąga i rozkodowuje się zawczasu, żeby pierwsze kliknięcie od razu grało
  set lista(l) { this._l = l; this.etap = l.includes('radio'); if (this.etap) setTimeout(() => this.wczytaj(), 1500); } get lista() { return this._l; }
  start() {
    if (this.c) return this.c.state === 'suspended' && !this.stoi ? this.c.resume() : undefined; const c = this.c = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); this.klik = c.currentTime;
    if (this.etap) { this.e = new Etap(this); this.gl = this.e.w.inne; this.wczytaj(); return; }
    queueMicrotask(() => this.wczytaj()); const n = c.sampleRate * 3, b0 = c.createBuffer(1, n + c.sampleRate / 2, c.sampleRate), d = b0.getChannelData(0); let r = 0; for (let i = 0; i < d.length; i++) { r = r * .97 + (Math.random() * 2 - 1) * .3; d[i] = r; } const b = this.szum = zapetl(b0, .5);
    const gl = this.gl = c.createGain(); gl.gain.value = .8; const k = c.createDynamicsCompressor(), koniec = c.createGain(); koniec.gain.value = .8; /* zapas, żeby przy 70 km/h nic nie trzeszczało */ gl.connect(k); k.connect(koniec); koniec.connect(c.destination); this.wyj = c.createGain(); this.wyj.connect(k);
    const tor = (typ, f, q, rate) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; const fl = c.createBiquadFilter(); fl.type = typ; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(gl); s.start(0, Math.random() * 2); return { fl, g }; };
    this.wiatr = tor('bandpass', 420, .5, 1); this.gwizd = tor('bandpass', 1500, 3, 1.3); this.opona = tor('lowpass', 260, .7, .8); this.klocek = tor('bandpass', 2600, 9, 2); this.szur = tor('bandpass', 900, .8, 1.6);
    const q = this.ck = c.createBuffer(1, 220, c.sampleRate), e = q.getChannelData(0); for (let i = 0; i < 220; i++) e[i] = (Math.random() * 2 - 1) * Math.exp(-i / 26);
  }
  klatka(r, gra) {
    const c = this.c; if (!c) return; if (this.e) return this.e.klatka(r, gra); const t = c.currentTime, v = gra ? r.v : 0, u = (g, x) => g.setTargetAtTime(x, t, .08), w = v / 22;
    u(this.wiatr.g.gain, Math.min(2.1, w * w * (1.45 - .4 * r.tuck) * (1 - .4 * (r.oslona || 0)) * (.86 + .28 * Math.sin(t * 2.3) * Math.sin(t * .71)))); u(this.wiatr.fl.frequency, 300 + v * 34); u(this.gwizd.g.gain, Math.min(.5, w ** 3 * .36)); u(this.gwizd.fl.frequency, 900 + v * 50); u(this.opona.g.gain, Math.min(.7, v / 26)); u(this.klocek.g.gain, gra && v > 1 ? (r.przod * .28 + r.tyl * .12) * Math.min(1, v / 8) : 0); u(this.klocek.fl.frequency, 1700 + v * 45); u(this.szur.g.gain, gra ? Math.min(1.4, (r.blokTyl ? .9 : 0) + r.trzesie * (Math.abs(r.off) > r.p.hw ? 1.1 : 0) + r.otarcie * .8 + (r.poslizg > .4 ? .5 : 0)) : 0);
    if (gra && v > 1.5 && r.moc < 5) { const dt = 1 / Math.min(170, v / 2.1 * 22); this.klik = Math.max(this.klik, t); while (this.klik < t + .05) { const s = c.createBufferSource(); s.buffer = this.ck; const g = c.createGain(); g.gain.value = .10 / (1 + v * .05); s.connect(g); g.connect(this.gl); s.start(this.klik); this.klik += dt; } }
  }
  // świst mijanych rzeczy: krótki szum z jednej strony
  swist(strona, sila, f = 1100) { const c = this.c; if (!c) return; if (this.e) return this.e.mijana(strona, sila, f); const t = c.currentTime, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = this.szum; fl.type = 'bandpass'; fl.Q.value = 1.1; fl.frequency.setValueAtTime(f * 1.5, t); fl.frequency.exponentialRampToValueAtTime(f * .55, t + .16); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(sila, t + .035); g.gain.exponentialRampToValueAtTime(.0001, t + .19); p.pan.value = strona * .85; s.connect(fl); fl.connect(g); g.connect(p); p.connect(this.gl); s.start(t, Math.random() * 2, .22); }
  // tętno: słychać dopiero, gdy robi się szybko
  serce(sila, bpm) { const c = this.c; if (!c || sila < .03) return; if (this.e) return this.e.serce(sila, bpm); const t = c.currentTime; if (t < (this.sT || 0)) return; this.sT = t + 60 / bpm; for (const [o, m] of [[0, 1], [.13, .62]]) { const q = c.createOscillator(), g = c.createGain(); q.frequency.setValueAtTime(74, t + o); q.frequency.exponentialRampToValueAtTime(38, t + o + .12); g.gain.setValueAtTime(.0001, t + o); g.gain.exponentialRampToValueAtTime(sila * m, t + o + .012); g.gain.exponentialRampToValueAtTime(.0001, t + o + .17); q.connect(g); g.connect(this.gl); q.start(t + o); q.stop(t + o + .2); } }
  // --- nagrania ---
  wczytaj() { return this.wczytane ??= (async () => { const L = this.etap ? NAGRANIA : Object.fromEntries((this._l || ['muu1', 'muu2', 'dzwonki', 'koza', 'owca', 'silnik', 'autobus', 'klakson', 'klaksonbus', 'kamienie', 'gleba']).map(n => [n, {}])); if (this.etap) this.syntezy(); await Promise.all(Object.entries(L).map(async ([n, o]) => { try { this.b[n] = await this.rozkoduj(await (await fetch(`d/${n}.mp3`)).arrayBuffer(), o); this.e?.jest(n); } catch (e) { console.warn('dźwięk', n, e.message); } })); })(); }
  // hz: częstotliwość w pamięci (radio i śmigło nie mają góry, więc wystarczy mniej), mono, petla. Bez kontekstu gry, więc działa już przed kliknięciem.
  async rozkoduj(bajty, { hz, mono, petla } = {}) {
    let b; if (hz) { try { b = await new OfflineAudioContext(1, 1, hz).decodeAudioData(bajty.slice(0)); } catch { /* starsza przeglądarka: niżej */ } } b ??= await (this.c || new OfflineAudioContext(1, 1, 44100)).decodeAudioData(bajty);
    if (mono && b.numberOfChannels > 1) { const w = new AudioBuffer({ length: b.length, numberOfChannels: 1, sampleRate: b.sampleRate }), y = w.getChannelData(0), l = b.getChannelData(0), p = b.getChannelData(1); for (let i = 0; i < y.length; i++) y[i] = (l[i] + p[i]) / 2; b = w; } return petla ? zapetl(b, petla) : b;
  }
  graj(n, vol = 1, rate = 1) { if (this.e) return this.e.graj(n, vol, rate); const c = this.c, b = this.b?.[n]; if (!c || !b) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); g.connect(this.gl); s.start(); }
  petla(n) { const D = this; let s, g; return { ust(v, r) { const b = D.c && D.b?.[n]; if (!s) { if (!b || v < .01) return; s = D.c.createBufferSource(); s.buffer = b; s.loop = true; g = D.c.createGain(); g.gain.value = 0; s.connect(g); g.connect(D.gl); s.start(0, Math.random() * b.duration); } g.gain.setTargetAtTime(v, D.c.currentTime, .08); s.playbackRate.setTargetAtTime(r, D.c.currentTime, .1); }, stop() { if (s) { g.gain.setTargetAtTime(0, D.c.currentTime, .1); s.stop(D.c.currentTime + .6); s = null; } } }; }
  poziom(n, v, r = 1) { if (this.e?.poziom(n, v, r)) return; ((this.tla ??= {})[n] ??= this.petla(n)).ust(v, r); }
  // tłum osobno z lewej i z prawej, im bliżej, tym jaśniejszy
  tlum(l, p) { this.e?.tlum(l, p); }

  // --- mowa ---
  // kanal 'radio' (dyrektor) ma pierwszeństwo: komentarz ('tv') łagodnie milknie w pół zdania. bajty: mp3 (ArrayBuffer, Uint8Array) albo gotowy AudioBuffer.
  // Obietnica końca: true = wybrzmiało całe, false = przerwane albo niezagrane (brak dźwięku, radio mówi jeszcze ponad 2,5 s, przyszło nowsze zdanie).
  async glos(bajty, { kanal = 'tv', glosnosc = 1 } = {}) {
    const c = this.c; if (!c || !bajty) return false; const nr = this.nr[kanal] = (this.nr[kanal] || 0) + 1; let b; try { b = await this.dekoduj(bajty); } catch (e) { console.warn('głos', e.message); return false; }
    if (nr !== this.nr[kanal]) return false; const zost = kanal === 'tv' && this.m.radio ? this.m.radio.do - c.currentTime : 0; if (zost > 2.5) return false; return this.powiedz(b, kanal, { po: Math.max(0, zost), glosnosc: glosnosc * wyrownaj(b) });
  }
  dekoduj(x) { return x instanceof AudioBuffer ? Promise.resolve(x) : this.c.decodeAudioData(x.buffer ? x.slice().buffer : x.slice(0)); }
  get mowi() { const t = this.c?.currentTime; for (const k of ['radio', 'tv']) if (this.m[k] && t < this.m[k].do) return k; return null; }
  powiedz(b, kanal, { od = 0, dl = b.duration - od, po = 0, glosnosc = 1 } = {}) {
    const c = this.c, t = c.currentTime + .02 + po; if (kanal === 'radio') this.zamilknij('tv', .35); this.zamilknij(kanal, .08);
    const s = c.createBufferSource(), g = c.createGain(), z = this.m[kanal] = { s, g, od: t, do: t + dl }; s.buffer = b; g.gain.value = glosnosc; s.connect(g); g.connect(this.e ? this.e.tor[kanal] : this.wyj); s.start(t, od, dl); this.e?.przycisz(t, t + dl);
    return new Promise(ok => { z.ok = ok; s.onended = () => { if (this.m[kanal] === z) this.m[kanal] = null; ok(true); }; });
  }
  zamilknij(kanal = 'tv', czas = .35) { const z = this.m[kanal], t = this.c?.currentTime; if (!z) return; this.m[kanal] = null; z.g.gain.setTargetAtTime(0, t, czas / 4); z.s.stop(t + czas); z.ok(false); this.e?.przycisz(t, t + czas * .5); }
  // dyrektor w słuchawce: wycinek z d/radio.mp3; w transmisji (scena 'tv') nie słychać go wcale
  mow(klucz) { const b = this.b.radio, w = RADIO[klucz]; if (!this.c || !b || !w || this.sc === 'tv' || this.sc === 'powtorka') return; this.e?.szelest(0, .05); this.e?.szelest(w[1] + .13, .09); this.e?.otworz(w[1] + .12); return this.powiedz(b, 'radio', { od: w[0], dl: w[1], po: .07 }); }

  // --- sceny etapu ---
  // brzmienie: 'tv' (transmisja), 'jazda' (z siodła), 'meta', 'powtorka'; czas = sekundy przejścia
  scena(nazwa, czas = 1.2) { const bylo = this.sc; this.sc = nazwa; this.e?.scena(nazwa, czas, bylo); }
  // przełączenie to zmiana perspektywy słuchu, nie efekt: przy 'wejscie' własny oddech i serce na kilka sekund wychodzą na wierzch, cięcie kamery jest niesłyszalne
  przejscie(rodzaj, ujecie) { if (rodzaj === 'wejscie') this.e?.wsiadasz(); else if (rodzaj === 'ciecie' && ujecie) this.ujecie(ujecie); }
  // z której kamery patrzy widz ('heli'|'moto'|'bok'|'statyw'|'zuraw'|'rower'): tło powoli idzie za obrazem
  ujecie(rodzaj) { this.uj = rodzaj; }
  // skupienie (przytrzymane Q): e 0..1 co klatkę. Świat odsuwa się i ciemnieje, własny oddech i tętno zostają blisko, z góry dochodzi śmigło i relacja
  skupienie(e) { this.sk = ogr(+e || 0, 0, 1); }
  pauza(tak) { this.stoi = tak; if (this.c) tak ? this.c.suspend() : this.c.resume(); }
  lup() { const c = this.c; if (!c) return; if (this.e) return this.e.lup(); const s = c.createBufferSource(); s.buffer = this.szum; s.playbackRate.value = .5; const g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; g.gain.setValueAtTime(3, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .9); s.connect(f); f.connect(g); g.connect(this.gl); s.start(0, 0, 1); this.graj('gleba', .9); }
  trzask() { this.e?.szelest(0, .05); }
  cisza(x) { this.cicho = x; if (this.e) return this.e.cisza(x); if (this.gl) { this.gl.gain.cancelScheduledValues(0); this.gl.gain.value = x ? 0 : .8; this.wyj.gain.value = x ? 0 : 1; } }

  // --- dźwięki liczone z góry, bez nagrań ---
  syntezy() {
    const HZ = 44100, bial = () => Math.random() * 2 - 1;
    this.b.szum = zapetl(szumowy(HZ, 6.5, d => { let a = 0, b = 0, c = 0; for (let i = 0; i < d.length; i++) { const w = bial(); a = .99765 * a + w * .099046; b = .963 * b + w * .2965164; c = .57 * c + w * 1.0526913; d[i] = (a + b + c + w * .1848) * .09; } }), .5); // szum różowy
    // guma po gruboziarnistym asfalcie: szelest z tysięcy drobnych uderzeń o ziarno
    this.b.grys = zapetl(szumowy(HZ, 4.5, d => { let l = 0, h = 0; for (let i = 0; i < d.length; i++) { const z = Math.random() < .045 ? bial() * los(.4, 1.6) : 0; l += (z * 2.2 + bial() * .16 - l) * .30; h += (l - h) * .035; d[i] = (l - h) * 1.1; } }), .5);
    // łańcuch przy 80 obrotach: 50 ogniw na obrót, każde siada na ząb cichym tyknięciem, mocniej, gdy noga naciska
    const OBR = 60 / 80; this.b.lancuch = szumowy(HZ, OBR * 4, d => { const n = d.length; for (let k = 0; k < 200; k++) { const o = k / 200 * n + los(-40, 40), nac = .55 + .45 * Math.sin(k / 50 * 4 * Math.PI), a = nac * los(.6, 1.2) * (k % 2 ? 1 : .72), f1 = los(2100, 2700), f2 = los(3900, 5200), q = los(.0012, .0022); for (let i = 0; i < 700; i++) { const t = i / HZ, j = (Math.floor(o) + i + n) % n; d[j] += a * Math.exp(-t / q) * (Math.sin(6.283 * f1 * t) * .5 + Math.sin(6.283 * f2 * t) * .35 + bial() * .5) * .34; } } });
    for (const n of ['szum', 'grys', 'lancuch']) this.e?.jest(n);
  }
}

// Zdania komentarza przychodzą z różną głośnością: przybliża je do wspólnego poziomu, ale krzyk zostaje głośniejszy od rozmowy.
function wyrownaj(b) { if (b.mowaG) return b.mowaG; const d = b.getChannelData(0), o = Math.floor(b.sampleRate * .05), E = []; for (let i = 0; i + o < d.length; i += o) { let e = 0; for (let j = 0; j < o; j += 3) e += d[i + j] ** 2; E.push(e / o * 3); } const pr = Math.max(...E) * .02, g = E.filter(x => x > pr); return b.mowaG = ogr((.15 / Math.sqrt(g.reduce((a, x) => a + x, 0) / g.length || 1)) ** .75, .35, 2.5); }

// Nagrania etapu: hz w pamięci, petla = sekundy wtopienia.
const NAGRANIA = { radio: { hz: 12000 }, gleba: { hz: 32000, mono: 1 }, bieg: { hz: 44100, mono: 1 }, 'e-wiatr': { hz: 32000, petla: .8 }, 'e-szpaler': { hz: 32000, petla: .5 }, 'e-daleko': { hz: 24000, petla: 1 }, 'e-smiglo': { hz: 24000, petla: .5 }, 'e-motor': { hz: 16000, petla: .5 }, 'e-oddech': { hz: 32000, petla: .12 }, 'e-naped': { hz: 32000, petla: .8 }, 'e-pisk': { hz: 32000, petla: .5 }, 'e-zapadki': { hz: 44100 }, 'e-krzyk1': { hz: 32000 }, 'e-krzyk2': { hz: 32000 }, 'e-krzyk3': { hz: 32000 }, 'e-krzyk4': { hz: 32000 }, 'e-krzyk5': { hz: 32000 }, 'e-krzyk6': { hz: 32000 }, 'e-dzwonek': { hz: 44100 }, 'e-brawa': { hz: 32000 }, 'e-klaksony': { hz: 24000 }, 'e-dzingiel': { hz: 44100 } };
// siodlo, okolica, tv: głośność szyn; przod, bar: komentarz z telewizora przed nosem albo z telewizora w barze przy drodze
const SCENY = { tv: { siodlo: 0, okolica: .45, tv: .82, przod: 1, bar: 0 }, jazda: { siodlo: 1, okolica: 1, tv: 0, przod: 0, bar: 1 }, meta: { siodlo: .3, okolica: 1, tv: .35, przod: .85, bar: 0 }, powtorka: { siodlo: 0, okolica: .3, tv: .7, przod: 1, bar: 0 } };

// Graf etapu: warstwy (w) → szyny (siodlo, okolica, tv) → tło, które ustępuje mowie → wspólny ogranicznik. Mowa idzie obok.
class Etap {
  constructor(D) {
    const c = D.c, G = (g = 1, do_) => { const n = c.createGain(); n.gain.value = g; if (do_) n.connect(do_); return n; }, F = (type, f, q, do_, gain = 0) => { const n = c.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.gain.value = gain; if (do_) n.connect(do_); return n; }; Object.assign(this, { D, c, G, F, b: D.b, petle: {}, hL: 0, hP: 0, krz: [0, 0], ost: {}, odd: 0, wT: -99, zyc: {} });
    // wyjście: łagodne sklejenie, potem ogranicznik z zapasem
    this.koniec = G(.86, c.destination); const lim = c.createDynamicsCompressor(); lim.threshold.value = -5; lim.knee.value = 3; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .12; lim.connect(this.koniec); const klej = c.createDynamicsCompressor(); klej.threshold.value = -15; klej.knee.value = 12; klej.ratio.value = 2; klej.attack.value = .02; klej.release.value = .3; klej.connect(lim); this.suma = G(.72, klej);
    this.tloWyj = G(1, this.suma); this.dolek = F('peaking', 2000, .55, this.tloWyj); this.mowaWyj = G(1, this.suma);
    this.sLP = F('lowpass', 20000, .5, this.dolek); this.tLP = F('lowpass', 20000, .5, this.dolek); this.szyny = { siodlo: G(1, this.sLP), okolica: G(1, this.dolek), tv: G(0, this.tLP) }; this.kLP = F('lowpass', 20000, .5, this.szyny.siodlo); this.kSi = G(1, this.kLP); this.lLP = F('lowpass', 20000, .5, this.szyny.okolica); this.kLu = G(1, this.lLP);
    this.w = {}; for (const [s, L] of Object.entries({ siodlo: ['wiatr', 'opona', 'naped', 'kolo', 'bebenek', 'hamulec', 'szur', 'oddech', 'serce', 'mijane', 'inne'], okolica: ['tlum', 'krzyki', 'smiglo', 'trasa'], tv: ['daleko', 'motor', 'dzingiel'] })) for (const n of L) this.w[n] = G(1, n === 'tlum' || n === 'krzyki' ? this.kLu : s === 'siodlo' && n !== 'oddech' && n !== 'serce' ? this.kSi : this.szyny[s]);
    // mowa: słuchawka w prawym uchu; komentarz raz prosto z telewizora (pasmo i proporcje do tła zmierzone na prawdziwych relacjach: mało dołu, góra przycięta od 5 kHz, tło ok. 16 dB pod głosem), raz z małego głośnika w pomieszczeniu obok
    const pan = (x, do_) => { const n = c.createStereoPanner(); n.pan.value = x; n.connect(do_); return n; }; const rG = pan(.22, G(.44, this.mowaWyj)), zn = c.createWaveShaper(); zn.curve = Float32Array.from({ length: 513 }, (_, i) => Math.tanh((i / 256 - 1) * 2.2) / .976); zn.oversample = '2x'; zn.connect(F('lowpass', 2900, .8, rG)); this.nosna = G(0, F('bandpass', 1900, .8, rG)); const radio = F('highpass', 430, .8, F('peaking', 1700, .9, zn, 4)), tv = G(1); this.przod = G(1, this.mowaWyj); this.bar = G(0, this.mowaWyj); const kom = F('highpass', 185, .75, F('lowshelf', 330, .7, F('highshelf', 4600, .7, F('lowpass', 10000, .6, this.przod), -9), -6)); tv.connect(kom); this.kPr = G(0, this.mowaWyj); tv.connect(this.kPr);
    const gl = F('highpass', 420, .8), gl2 = F('peaking', 1500, .8, null, 5), gl3 = F('lowpass', 3400, .8); tv.connect(gl); gl.connect(gl2); gl2.connect(gl3); gl3.connect(pan(-.3, G(.85, this.bar))); const pok = c.createConvolver(); { const n = Math.floor(c.sampleRate * .28), b = c.createBuffer(2, n, c.sampleRate); for (const k of [0, 1]) { const d = b.getChannelData(k); let l = 0; for (let i = 0; i < n; i++) { l += ((Math.random() * 2 - 1) - l) * .35; d[i] = i < 200 ? 0 : l * Math.exp(-i / n * 6); } } pok.buffer = b; } gl3.connect(pok); pok.connect(G(.55, this.bar)); this.tor = { radio, tv };
    this.szT = c.currentTime; for (const n in D.b) this.jest(n); if (D.sc) this.scena(D.sc, 0);
  }
  // wartość parametru bez zaśmiecania kolejki zdarzeń: tylko gdy naprawdę się zmienia
  u(p, x, tc = .08) { if (p._x !== undefined && Math.abs(x - p._x) <= .0004 + Math.abs(p._x) * .008) return; p._x = x; p.setTargetAtTime(x, this.c.currentTime, tc); }
  zrodlo(n, do_, rate = 1, od = Math.random()) { const s = this.c.createBufferSource(); s.buffer = this.b[n]; s.loop = true; s.playbackRate.value = rate; s.connect(do_); s.start(0, od * s.buffer.duration); return s; }
  // stałe źródła wchodzą, gdy ich nagranie jest gotowe
  jest(n) {
    const { G, F, w, c } = this, P = this.petle; if (P[n]) return; const z = f => { P[n] = 1; f(); };
    if (n === 'szum') z(() => { // wiatr: każde ucho osobno, dudnienie z dołu i szum z góry, oba szarpane powolnym szumem jak prawdziwe zawirowania
      P.uszy = [-1, 1].map(k => { const p = c.createStereoPanner(); p.pan.value = k * .75; p.connect(w.wiatr); const g = G(0, p), dud = F('lowpass', 200, .6, G(1.5, g)), sr = F('bandpass', 700, .45, G(1, g)), gora = F('highpass', 2600, .5, G(.5, g)), s = this.zrodlo('szum', dud, 1 + k * .03); s.connect(sr); s.connect(gora); const m = F('lowpass', 7, .5), gm = G(0, g.gain); m.connect(gm); this.zrodlo('szum', m, .012 + k * .001); return { g, dud, sr, gora, gm, k }; });
      this.pTrz = G(0, w.opona); this.zrodlo('szum', F('lowpass', 95, .8, this.pTrz), .9); this.szurG = G(0, w.szur); this.pSzur = F('bandpass', 1000, .7, this.szurG); this.zrodlo('szum', this.pSzur, 1.3); });
    if (n === 'e-wiatr') z(() => { this.nW = [-1, 1].map(k => { const p = c.createStereoPanner(); p.pan.value = k * .8; p.connect(w.wiatr); const g = G(0, p), f = F('lowpass', 8000, .5, g); return { g, f, k, s: this.zrodlo(n, f, 1 + k * .02, k < 0 ? .1 : .6) }; }); });
    if (n === 'grys') z(() => { this.oG = G(0, w.opona); this.oF = F('lowpass', 4000, .5, this.oG); this.oH = F('highpass', 220, .5, this.oF); this.oS = this.zrodlo(n, this.oH);
      const am = G(.6), hg = G(0, w.hamulec); this.hG = hg; am.connect(hg); this.hF = F('bandpass', 4300, .9, am); const h2 = F('bandpass', 1900, 1.2, G(.5, am)); const s = this.zrodlo(n, this.hF, 1.5); s.connect(h2); const o = this.hO = c.createOscillator(); o.frequency.value = 4; o.connect(G(.32, am.gain)); o.start(); });
    if (n === 'lancuch') z(() => { this.lG = G(0, w.naped); this.lS = this.zrodlo(n, F('highpass', 500, .5, F('lowpass', 6500, .5, this.lG))); const p = c.createStereoPanner(); p.connect(w.kolo); this.kG = G(0, p); this.kS = this.zrodlo(n, F('bandpass', 2100, .4, this.kG), 1.04); });
    if (n === 'e-naped') z(() => { this.nG = G(0, w.naped); this.nS = this.zrodlo(n, this.nG); this.kN = G(0, w.kolo); this.zrodlo(n, F('highpass', 240, .6, F('lowpass', 2600, .5, this.kN)), 1.07); });
    if (n === 'e-zapadki') z(() => this.zapadki());
    if (n === 'e-pisk') z(() => { this.piG = G(0, w.hamulec); this.piS = this.zrodlo(n, this.piG); });
    if (n === 'e-oddech') z(() => { this.odG = G(0, w.oddech); this.odS = this.zrodlo(n, this.odG); });
    if (n === 'e-szpaler') z(() => { const s = c.createChannelSplitter(2); this.zrodlo(n, s); this.tl = [0, 1].map(k => { const p = c.createStereoPanner(); p.pan.value = k ? .7 : -.7; p.connect(w.tlum); const g = G(0, p), f = F('lowpass', 1500, .5, g); s.connect(f, k); return { f, g }; }); });
    if (n === 'e-daleko') z(() => { this.dG = G(0, w.daleko); this.dF = F('lowpass', 9000, .5, F('highshelf', 3200, .7, this.dG, 6)); this.zrodlo(n, this.dF); this.d2 = G(0, w.trasa); this.d2F = F('lowpass', 1400, .5, this.d2); this.zrodlo(n, this.d2F, .97); });
    if (n === 'e-smiglo') z(() => { this.sP = c.createStereoPanner(); this.sP.connect(w.smiglo); this.sG = G(0, this.sP); this.sF = F('lowpass', 900, .4, this.sG); this.sS = this.zrodlo(n, this.sF); });
    if (n === 'e-motor') z(() => { this.mG = G(0, w.motor); this.zrodlo(n, this.mG); });
  }
  // Bębenek: nagrane tyknięcia zapadek ułożone tak gęsto, jak wychodzi z prędkości (18 zębów na obrót koła). Trzy pętle, bo jedna rozciągnięta na całą skalę brzmi jak zabawka.
  zapadki() {
    const b = this.b['e-zapadki'], d = b.getChannelData(0), hz = b.sampleRate, W = Math.floor(hz * .016), Z0 = 18, C = [], E = i => { let e = 0; for (let j = 0; j < 60; j++) e += Math.abs(d[i + j]); return e; }, kand = []; for (let i = 300; i < d.length - W - 60; i += 20) kand.push([E(i) - 2 * E(i - 90), i]); kand.sort((x, y) => y[0] - x[0]); for (const [, i] of kand) { if (C.length > 23) break; if (C.every(q => Math.abs(q - i) > W)) C.push(i); }
    const { F, G } = this, gl = F('lowpass', 5200, .6); gl.connect(this.bG = G(0, this.w.bebenek)); this.kB = G(0, this.w.kolo); const kF = F('lowpass', 3200, .5, this.kB);
    this.beb = [3.6, 7.6, 15.5].map(v0 => { const n = Math.round(hz * 2.1 / v0 * 3), x = new AudioBuffer({ length: n, numberOfChannels: 1, sampleRate: hz }), y = x.getChannelData(0), Z = Array.from({ length: Z0 }, () => [C[Math.floor(Math.random() * C.length)] - 20, los(.6, 1.1), los(-.06, .06)]); for (let k = 0; k < Z0 * 3; k++) { const [i0, a, j] = Z[k % Z0], o = Math.round((k + j) / (Z0 * 3) * n); for (let i = 0; i < W; i++) y[(o + i + n) % n] += d[i0 + i] * a * Math.exp(-i / hz / .004) * Math.min(1, i / 8) * .8; }
      const s = this.c.createBufferSource(), g = G(0, F('lowpass', 5500, .6, gl)), g2 = G(0, kF); s.buffer = x; s.loop = true; s.connect(g); s.connect(g2); s.start(); return { v0, s, g, g2 }; });
  }
  bebenek(v, gl, glK) { if (!this.beb) return; this.u(this.bG.gain, gl, .02); this.u(this.kB.gain, glK, .1); const x = Math.log2(Math.max(v, 1.5) / 3.6) / 1.07; this.beb.forEach((B, i) => { const g = Math.sqrt(Math.max(0, 1 - Math.abs(ogr(x, 0, 2) - i))); this.u(B.g.gain, g, .03); this.u(B.g2.gain, g, .03); this.u(B.s.playbackRate, ogr(v / B.v0, .4, 1.7), .05); }); }

  klatka(r, gra) {
    const c = this.c, t = c.currentTime, u = this.u.bind(this), D = this.D, jedz = gra || D.sc === 'meta' && !r.upadek, v = jedz ? r.v : 0, tc = gra || r.upadek ? .09 : .6, k = D.sk || 0, w = v / 18, os = gra ? r.oslona || 0 : 0, wsi = Math.max(0, 1 - (t - this.wT) / 6), tuck = +r.tuck || 0; this.v = r.v;
    u(this.kSi.gain, 1 - .62 * k); u(this.kLP.frequency, 20000 * (1 - k) ** 3 + 620); u(this.kLu.gain, 1 - .4 * k); u(this.lLP.frequency, 20000 * (1 - k) ** 3 + 1000); u(this.kPr.gain, .35 * k); // skupienie
    // wiatr: rośnie z prędkością jak naprawdę (ok. 5 potęga energii), za kołem gaśnie i robi się głuchy, w zakręcie mocniej w jedno ucho
    const W = Math.min(1.5, w ** 2.5) * (1 - .12 * tuck) * (1 - .72 * os), fi = ogr((r.fi || 0) * .5, -.35, .35);
    if (this.petle.uszy) for (const q of this.petle.uszy) { const g = W * .62 * (1 + q.k * fi); u(q.g.gain, g, tc); u(q.gm.gain, g * (5 + 4 * Math.min(1, w)), tc); u(q.dud.frequency, 110 + 105 * w - 40 * os); u(q.sr.frequency, (420 + 420 * w) * (1 - .5 * os)); u(q.gora.frequency, 2300 + 2600 * os); }
    if (this.nW) for (const q of this.nW) { u(q.g.gain, W * 1.25 * (1 + q.k * fi), tc); u(q.f.frequency, (900 + 6500 * Math.min(1.2, w)) * (1 - .85 * os)); u(q.s.playbackRate, .72 + .33 * Math.min(1.3, w), .3); }
    // opony: szelest rośnie i jaśnieje z prędkością, pobocze i kostka trzęsą
    const pob = gra && Math.abs(r.off) > (r.p?.hw || 9) ? 1 : 0; if (this.oG) { u(this.oG.gain, v < .3 ? 0 : (.32 * Math.min(1.3, w) ** .75) * (1 + 1.6 * pob), tc); u(this.oF.frequency, 1500 + 3600 * Math.min(1.2, w) - 900 * pob); u(this.oS.playbackRate, .62 + .5 * Math.min(1.3, w), .2); }
    if (this.pTrz) { u(this.pTrz.gain, Math.min(1.1, .5 * w * w + (r.trzesie || 0) * w * .5 + pob * 1.2 * Math.min(1, w * 2)) * (gra ? 1 : 0), tc); u(this.szurG.gain, gra ? Math.min(1, (r.blokTyl ? .55 : 0) + pob * (r.trzesie || 0) * .5 + (r.otarcie || 0) * .6 + (r.poslizg > .4 ? .35 : 0)) : 0, .04); u(this.pSzur.frequency, r.blokTyl ? 1500 : 800); }
    // napęd pod nogą, a gdy nogi stoją, terkocze bębenek
    const kreci = gra && r.moc > 8, kad = r.kadencja || 80, moc = ogr((r.moc || 0) / 420, 0, 1.4); if (this.lG) { u(this.lG.gain, kreci ? (.12 + .2 * moc) : 0, .06); u(this.lS.playbackRate, ogr(kad / 80, .55, 1.5), .1); } if (this.nG) { u(this.nG.gain, kreci ? (.10 + .34 * moc) * ogr(1.5 - w, .35, 1) : 0, .08); u(this.nS.playbackRate, ogr(.75 + kad / 320, .7, 1.25), .15); }
    // za kołem: słychać tego z przodu, jego łańcuch pod górę, jego bębenek w dół
    const zjezdza = (r.spadek || 0) < -.025 && v > 8, kolo = os * (r.naKole === null && os < .3 ? 0 : 1) * Math.min(1, v / 3) * (.72 + .22 * Math.sin(t * .83) * Math.sin(t * .31 + 1) + .12 * Math.sin(t * 5.2)); if (this.kG) { u(this.kG.gain, zjezdza ? 0 : kolo * .3, .1); u(this.kS.playbackRate, ogr(v / 5.4, .8, 1.3), .4); } if (this.kN) u(this.kN.gain, kolo * (zjezdza ? .25 : .7), .1);
    this.bebenek(v, gra && v > 1.2 && r.moc < 5 ? .5 : 0, zjezdza ? kolo * .8 : 0);
    // tarcze: szelest falujący z obrotem koła, a przy mocnym dohamowaniu tuż przed zakrętem pisk
    const ham = gra ? ogr((r.przod || 0) * .75 + (r.tyl || 0) * .45, 0, 1) : 0; if (this.hG) { u(this.hG.gain, ham * .85 * v / (v + 4), .035); u(this.hO.frequency, ogr(v / 2.1, .5, 12)); u(this.hF.frequency, 3300 + 90 * v); } if (this.piG) { u(this.piG.gain, ogr((ham - .5) * 2, 0, 1) * ogr((13 - v) / 7, 0, 1) * ogr(v / 2.5, 0, 1) * .2, .07); u(this.piS.playbackRate, .9 + .015 * v, .1); }
    // oddech: zawsze trochę słyszalny, pierwsze sekundy po wejściu w siodło na wierzchu
    if (this.odG) { const o = Math.max(this.odd, .5 * wsi); u(this.odG.gain, jedz ? (.05 + .62 * o ** .8) * ogr(1.5 - v / 16, .3, 1) * (1 + .5 * k) : 0, wsi > .4 ? .3 : .9); u(this.odS.playbackRate, .74 + .36 * o, .5); } if (gra && wsi > .05) this.serce(.9 * wsi, 118);
    // śmigło: krąży, więc zbliża się, oddala i czasem znika; z transmisji widać je częściej, dlatego jest bliżej
    if (this.sG) { const h = D.uj === 'heli' && D.sc !== 'jazda' ? .35 : 0, a = Math.max(.8 * k, ogr(.34 + h + .42 * Math.sin(t / 7.4 + 1) + .27 * Math.sin(t / 3.1), 0, 1)), g = this.smCisza ? 0 : a * a; u(this.sG.gain, g * .55, k ? .15 : .5); u(this.sF.frequency, 350 + 5200 * a * a, k ? .15 : .5); u(this.sP.pan, .75 * Math.sin(t / 11.3), .5); u(this.sS.playbackRate, 1 - .035 * Math.cos(t / 7.4 + 1), .5); }
    // tło transmisji idzie za kamerą powoli, jak realizator dźwięku przesuwający suwaki
    if (this.dG) { const U = { heli: [.6, 6000, 0], moto: [.7, 9000, .6], rower: [.7, 9000, .4], bok: [.95, 11000, .25], statyw: [1.2, 12000, 0], zuraw: [1.1, 12000, 0] }[D.uj] || [1, 11000, .1]; u(this.dG.gain, U[0], .7); u(this.dF.frequency, U[1], .7); if (this.mG) u(this.mG.gain, U[2], .7); u(this.d2.gain, .3 + 1.1 * k, .2); u(this.d2F.frequency, 1400 + 3200 * k); }
    if (gra || D.sc !== 'jazda') this.kibice(t, r.v || 0);
  }
  tlum(l, p) { this.hL = l; this.hP = p; const T = this.tl; if (!T) return; [l, p].forEach((x, i) => { this.u(T[i].g.gain, x ** 1.6 * 1.25, .15); this.u(T[i].f.frequency, 700 + x * x * 11000, .15); }); }
  // pojedynczy ludzie przy drodze: im gęściej, tym częściej ktoś krzyczy prosto w ucho i zostaje z tyłu
  kibice(t, v) { [this.hL, this.hP].forEach((x, i) => { if (x < .25 || t < this.krz[i]) return; if (!this.krz[i]) return this.krz[i] = t + los(.1, 1); this.krz[i] = t + los(.55, 1.5) / x; const n = Math.random() < .22 ? 'e-dzwonek' : 'e-krzyk' + (1 + Math.floor(Math.random() * 6)); if (n === this.ostK) return; this.ostK = n; this.przelot(n, i ? 1 : -1, Math.max(v, 3), (n === 'e-dzwonek' ? .6 : 1) * x, los(.9, 1.1)); }); }
  // źródło stoi przy drodze, a rower je mija: głośność z odległości, strona z kąta, wysokość z Dopplera (podwójnego, bo prawdziwy przy 20 km/h ginie)
  przelot(n, strona, v, glos, rate = 1) { const b = this.b[n], c = this.c; if (!b) return; const t = c.currentTime + .02, dl = b.duration / rate, y = los(1.3, 2.6), x0 = v * dl * los(.35, .75), N = 28, G1 = new Float32Array(N), P1 = new Float32Array(N), F1 = new Float32Array(N), R1 = new Float32Array(N); for (let i = 0; i < N; i++) { const x = x0 - v * dl * i / (N - 1), d = Math.hypot(x, y); G1[i] = glos * 1.5 / Math.max(1.5, d); P1[i] = strona * ogr(y / d * 1.1, .12, .92); F1[i] = 900 + 9500 / (1 + (d / 5) ** 1.5) * (x < 0 ? .6 : 1); R1[i] = rate * (1 + 2 * v * x / d / 343); }
    const s = c.createBufferSource(), f = this.F('lowpass', F1[0], .5), g = this.G(G1[0]), p = c.createStereoPanner(); s.buffer = b; s.connect(f); f.connect(g); g.connect(p); p.connect(this.w.krzyki); g.gain.setValueCurveAtTime(G1, t, dl); p.pan.setValueCurveAtTime(P1, t, dl); f.frequency.setValueCurveAtTime(F1, t, dl); s.playbackRate.setValueCurveAtTime(R1, t, dl); s.start(t); s.stop(t + dl + .1); }
  // słupek, murek, bariera obok ucha: krótkie odbicie własnego szumu, nie efekt
  mijana(strona, sila, f) { const c = this.c, t = c.currentTime; if (!this.b.szum) return; const s = c.createBufferSource(), fl = this.F('bandpass', f * 1.25, .7), g = this.G(0), p = c.createStereoPanner(); s.buffer = this.b.szum; fl.frequency.setTargetAtTime(f * .7, t + .04, .05); g.gain.setTargetAtTime(sila * .9, t, .018); g.gain.setTargetAtTime(0, t + .06, .035); p.pan.value = strona * .85; s.connect(fl); fl.connect(g); g.connect(p); p.connect(this.w.mijane); s.start(t, Math.random() * 5, .3); }
  serce(sila, bpm) { const c = this.c, t = c.currentTime; if (t < (this.sT || 0)) return; this.sT = t + 60 / bpm; for (const [o, m] of [[0, 1], [.15, .55]]) for (const [f, a] of [[56, 1], [104, .32]]) { const q = c.createOscillator(), g = this.G(0, this.w.serce); q.frequency.setValueAtTime(f * 1.25, t + o); q.frequency.exponentialRampToValueAtTime(f * .7, t + o + .13); g.gain.setTargetAtTime(sila * m * a * .3, t + o, .008); g.gain.setTargetAtTime(0, t + o + .04, .035); q.connect(g); q.start(t + o); q.stop(t + o + .3); } }
  // stare wywołania z main.js: oddech dostaje poziom, resztę warstw etap liczy sam. true = obsłużone
  poziom(n, x) { if (n === 'oddech') this.odd = ogr(Math.sqrt(Math.max(0, x)), 0, 1); else if (n === 'smiglo') this.smCisza = x <= 0; else return n === 'lancuch'; return true; }
  graj(n, vol = 1, rate = 1, do_) { if (n === 'gong') { n = 'e-klaksony'; vol = .8; do_ = this.w.trasa; } const b = this.b[n]; if (!b) return; const s = this.c.createBufferSource(), g = this.G(n === 'bieg' ? vol * .6 : vol, do_ || (n === 'gleba' ? this.szyny.okolica : this.w.inne)); s.buffer = b; s.playbackRate.value = rate; s.connect(g); s.start(); return s; }
  lup() { const t = this.c.currentTime, s = this.c.createBufferSource(), g = this.G(0, this.szyny.okolica); if (this.b.szum) { s.buffer = this.b.szum; s.playbackRate.value = .5; s.connect(this.F('lowpass', 320, .7, g)); g.gain.setValueAtTime(2.6, t); g.gain.setTargetAtTime(0, t + .03, .12); s.start(t, 0, 1.5); } this.graj('gleba', 1); }
  // szelest nośnej przed komunikatem i po nim, jak w prawdziwej słuchawce
  szelest(po, dl) { const c = this.c, t = c.currentTime + po; if (!this.b.szum) return; const s = c.createBufferSource(), g = this.G(0); s.buffer = this.b.szum; s.playbackRate.value = 1.6; s.connect(this.F('bandpass', 2100, .9, g)); g.connect(this.tor.radio); g.gain.setTargetAtTime(.22, t, .004); g.gain.setTargetAtTime(0, t + dl, .012); s.start(t, Math.random() * 4, dl + .1); }

  otworz(dl) { const t = this.c.currentTime, g = this.nosna.gain; if (!this.nZ && this.b.szum) this.nZ = this.zrodlo('szum', this.nosna, 1.5); g.cancelScheduledValues(t); g.setTargetAtTime(.05, t, .02); g.setTargetAtTime(0, t + dl, .03); }

  // --- mowa i sceny ---
  // tło ustępuje mowie: trochę całe, a mocniej tam, gdzie są spółgłoski; w tłumie głębiej
  przycisz(od, do_) { const g = this.tloWyj.gain, q = this.dolek.gain, h = Math.max(this.hL, this.hP), t = this.D.sc === 'tv' || this.D.sc === 'powtorka'; g.cancelScheduledValues(od); q.cancelScheduledValues(od); g.setTargetAtTime(t ? .8 : .6 - .22 * h, od, .07); q.setTargetAtTime(t ? -3 - 4 * h : -8 - 4 * h, od, .07); g.setTargetAtTime(1, do_ + .1, .35); q.setTargetAtTime(0, do_ + .1, .35); }
  // zmiana sceny: szerokość i góra telewizora zapadają się do środka, a z siodła otwiera się wszystko, co własne
  scena(n, czas, bylo) {
    const S = SCENY[n] || SCENY.jazda, t = this.c.currentTime, T = (p, x, od = 0, k = 3.5) => { p.cancelScheduledValues(t); czas > .02 ? p.setTargetAtTime(x, t + od * czas, czas / k) : p.setValueAtTime(x, t); }, zam = n === 'jazda';
    T(this.szyny.tv.gain, S.tv, zam ? .15 : 0, zam ? 5 : 3); T(this.tLP.frequency, S.tv ? 20000 : 450, 0, 5); T(this.szyny.siodlo.gain, S.siodlo, zam ? .25 : 0, 3); T(this.sLP.frequency, S.siodlo ? 20000 : 300, zam ? .35 : 0, 2.5); T(this.szyny.okolica.gain, S.okolica); T(this.przod.gain, S.przod, 0, 4); T(this.bar.gain, S.bar, 0, 4);
    if (n === 'tv' && !this.zyc.dz) { this.zyc.dz = 1; this.dzingiel(); } if (n === 'meta' && bylo !== 'meta') this.graj('e-brawa', .8, 1, this.w.trasa);
  }
  dzingiel() { const t = this.c.currentTime; if (this.b['e-dzingiel']) this.graj('e-dzingiel', .7, 1, this.w.dzingiel); else this.D.wczytaj().then(() => { if (this.c.currentTime - t < 2 && this.D.sc === 'tv') this.graj('e-dzingiel', .7, 1, this.w.dzingiel); }); }
  wsiadasz() { this.wT = this.c.currentTime; }
  cisza(x) { this.koniec.gain.setTargetAtTime(x ? 0 : .86, this.c.currentTime, .03); }
}
