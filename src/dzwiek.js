import { RADIO } from './radio.js';
// Dźwięk liczony na żywo: wiatr, opony, bębenek, hamulce. Nagrania (krowy, auta) dochodzą osobno.
export class Dzwiek {
  m = {}; nr = {};
  start() {
    if (this.c) return this.c.resume(); queueMicrotask(() => this.nagrania(this.lista || ['muu1', 'muu2', 'dzwonki', 'koza', 'owca', 'silnik', 'autobus', 'klakson', 'klaksonbus', 'kamienie', 'gleba'])); const c = this.c = new (window.AudioContext || window.webkitAudioContext)(), n = c.sampleRate * 3, b = this.szum = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let r = 0; for (let i = 0; i < n; i++) { r = r * .97 + (Math.random() * 2 - 1) * .3; d[i] = r; }
    const gl = this.gl = c.createGain(); gl.gain.value = .8; const k = c.createDynamicsCompressor(); gl.connect(k); k.connect(c.destination); this.wyj = c.createGain(); this.wyj.connect(k);
    const tor = (typ, f, q, rate) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; const fl = c.createBiquadFilter(); fl.type = typ; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(gl); s.start(0, Math.random() * 2); return { fl, g }; };
    this.wiatr = tor('bandpass', 420, .5, 1); this.gwizd = tor('bandpass', 1500, 3, 1.3); this.opona = tor('lowpass', 260, .7, .8); this.klocek = tor('bandpass', 2600, 9, 2); this.szur = tor('bandpass', 900, .8, 1.6); this.klik = c.currentTime;
    const q = this.ck = c.createBuffer(1, 220, c.sampleRate), e = q.getChannelData(0); for (let i = 0; i < 220; i++) e[i] = (Math.random() * 2 - 1) * Math.exp(-i / 26);
  }
  klatka(r, gra) {
    const c = this.c; if (!c) return; const t = c.currentTime, v = gra ? r.v : 0, u = (g, x) => g.setTargetAtTime(x, t, .08), w = v / 22;
    u(this.wiatr.g.gain, Math.min(2.1, w * w * (1.45 - .4 * r.tuck) * (1 - .4 * (r.oslona || 0)) * (.86 + .28 * Math.sin(t * 2.3) * Math.sin(t * .71)))); u(this.wiatr.fl.frequency, 300 + v * 34); u(this.gwizd.g.gain, Math.min(.5, w ** 3 * .36)); u(this.gwizd.fl.frequency, 900 + v * 50); u(this.opona.g.gain, Math.min(.7, v / 26)); u(this.klocek.g.gain, gra && v > 1 ? (r.przod * .28 + r.tyl * .12) * Math.min(1, v / 8) : 0); u(this.klocek.fl.frequency, 1700 + v * 45); u(this.szur.g.gain, gra ? Math.min(1.4, (r.blokTyl ? .9 : 0) + r.trzesie * (Math.abs(r.off) > r.p.hw ? 1.1 : 0) + r.otarcie * .8 + (r.poslizg > .4 ? .5 : 0)) : 0);
    if (gra && v > 1.5 && r.moc < 5) { const dt = 1 / Math.min(170, v / 2.1 * 22); this.klik = Math.max(this.klik, t); while (this.klik < t + .05) { const s = c.createBufferSource(); s.buffer = this.ck; const g = c.createGain(); g.gain.value = .10 / (1 + v * .05); s.connect(g); g.connect(this.gl); s.start(this.klik); this.klik += dt; } }
  }
  // świst mijanych rzeczy: krótki szum z jednej strony
  swist(strona, sila, f = 1100) { const c = this.c; if (!c) return; const t = c.currentTime, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = this.szum; fl.type = 'bandpass'; fl.Q.value = 1.1; fl.frequency.setValueAtTime(f * 1.5, t); fl.frequency.exponentialRampToValueAtTime(f * .55, t + .16); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(sila, t + .035); g.gain.exponentialRampToValueAtTime(.0001, t + .19); p.pan.value = strona * .85; s.connect(fl); fl.connect(g); g.connect(p); p.connect(this.gl); s.start(t, Math.random() * 2, .22); }
  // tętno: słychać dopiero, gdy robi się szybko
  serce(sila, bpm) { const c = this.c; if (!c || sila < .03) return; const t = c.currentTime; if (t < (this.sT || 0)) return; this.sT = t + 60 / bpm; for (const [o, m] of [[0, 1], [.13, .62]]) { const q = c.createOscillator(), g = c.createGain(); q.frequency.setValueAtTime(74, t + o); q.frequency.exponentialRampToValueAtTime(38, t + o + .12); g.gain.setValueAtTime(.0001, t + o); g.gain.exponentialRampToValueAtTime(sila * m, t + o + .012); g.gain.exponentialRampToValueAtTime(.0001, t + o + .17); q.connect(g); g.connect(this.gl); q.start(t + o); q.stop(t + o + .2); } }
  async nagrania(lista) { this.b = {}; const c = this.c; await Promise.all(lista.map(async n => { try { this.b[n] = await c.decodeAudioData(await (await fetch(`d/${n}.mp3`)).arrayBuffer()); } catch (e) { console.warn('dźwięk', n, e.message); } })); }
  graj(n, vol = 1, rate = 1) { const c = this.c, b = this.b?.[n]; if (!b) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); g.connect(this.gl); s.start(); }
  petla(n) { const D = this; let s, g; return { ust(v, r) { const b = D.b?.[n]; if (!s) { if (!b || v < .01) return; s = D.c.createBufferSource(); s.buffer = b; s.loop = true; g = D.c.createGain(); g.gain.value = 0; s.connect(g); g.connect(D.gl); s.start(0, Math.random() * b.duration); } g.gain.setTargetAtTime(v, D.c.currentTime, .08); s.playbackRate.setTargetAtTime(r, D.c.currentTime, .1); }, stop() { if (s) { g.gain.setTargetAtTime(0, D.c.currentTime, .1); s.stop(D.c.currentTime + .6); s = null; } } }; }
  poziom(n, v, r = 1) { ((this.tla ??= {})[n] ??= this.petla(n)).ust(v, r); }
  // tłum osobno z lewej i z prawej, im bliżej, tym jaśniejszy
  tlum(l, p) { const c = this.c, b = this.b?.tlum; if (!b) return; if (!this.tl) { if (l + p < .02) return; this.tl = [-.8, .8].map(k => { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), w = c.createStereoPanner(); s.buffer = b; s.loop = true; s.playbackRate.value = k < 0 ? 1 : .97; f.type = 'lowpass'; g.gain.value = 0; w.pan.value = k; s.connect(f); f.connect(g); g.connect(w); w.connect(this.gl); s.start(0, Math.random() * b.duration); return { f, g }; }); } [l, p].forEach((x, i) => { this.tl[i].g.gain.setTargetAtTime(x * x * .9, c.currentTime, .15); this.tl[i].f.frequency.setTargetAtTime(700 + x * 9000, c.currentTime, .15); }); }
  // Mowa. kanal 'radio' (dyrektor) ma pierwszeństwo: komentarz ('tv') łagodnie milknie w pół zdania. bajty: mp3 (ArrayBuffer, Uint8Array) albo gotowy AudioBuffer.
  // Obietnica końca: true = wybrzmiało całe, false = przerwane albo niezagrane (brak dźwięku, radio mówi jeszcze ponad 2,5 s, przyszło nowsze zdanie).
  async glos(bajty, { kanal = 'tv', glosnosc = 1 } = {}) {
    const c = this.c; if (!c || !bajty) return false; const nr = this.nr[kanal] = (this.nr[kanal] || 0) + 1; let b; try { b = await this.dekoduj(bajty); } catch (e) { console.warn('głos', e.message); return false; }
    if (nr !== this.nr[kanal]) return false; const zost = kanal === 'tv' && this.m.radio ? this.m.radio.do - c.currentTime : 0; if (zost > 2.5) return false; return this.powiedz(b, kanal, { po: Math.max(0, zost), glosnosc });
  }
  dekoduj(x) { return x instanceof AudioBuffer ? Promise.resolve(x) : this.c.decodeAudioData(x.buffer ? x.slice().buffer : x.slice(0)); }
  get mowi() { const t = this.c?.currentTime; for (const k of ['radio', 'tv']) if (this.m[k] && t < this.m[k].do) return k; return null; }
  powiedz(b, kanal, { od = 0, dl = b.duration, po = 0, glosnosc = 1 } = {}) {
    const c = this.c, t = c.currentTime + .02 + po; if (kanal === 'radio') this.zamilknij('tv', .3); this.zamilknij(kanal, .08);
    const s = c.createBufferSource(), g = c.createGain(), z = this.m[kanal] = { s, g, do: t + dl }; s.buffer = b; g.gain.value = 1.15 * glosnosc; s.connect(g); g.connect(this.wyj); s.start(t, od, dl);
    this.gl.gain.cancelScheduledValues(t); this.gl.gain.setTargetAtTime(this.cicho ? 0 : .5, t, .05); this.gl.gain.setTargetAtTime(this.cicho ? 0 : .8, t + dl, .25);
    return new Promise(ok => { z.ok = ok; s.onended = () => { if (this.m[kanal] === z) this.m[kanal] = null; ok(true); }; });
  }
  zamilknij(kanal = 'tv', czas = .3) { const z = this.m[kanal], t = this.c?.currentTime; if (!z) return; this.m[kanal] = null; z.g.gain.setTargetAtTime(0, t, czas / 4); z.s.stop(t + czas); z.ok(false); }
  // brzmienie: 'tv' (transmisja), 'jazda' (z siodła), 'meta', 'powtorka'; czas = sekundy przejścia
  scena(nazwa, czas = 1.2) { this.sc = nazwa; this.scT = czas; }
  // krótki dźwięk przełączenia: 'wejscie' (z kanapy w siodło), 'wyjscie' (z powrotem), 'ciecie' (zmiana kamery)
  przejscie(rodzaj) { if (!this.c) return; if (rodzaj !== 'ciecie') this.swist(0, .5, rodzaj === 'wejscie' ? 700 : 1600); }
  mow(klucz) { const b = this.b?.radio, w = RADIO[klucz]; if (this.sc === 'tv') return; /* w transmisji dyrektora nie słychać */ this.trzask(); if (b && w) return this.powiedz(b, 'radio', { od: w[0], dl: w[1], po: .1 }); }
  // trzask słuchawki przed komunikatem z radia
  trzask() { const c = this.c; if (!c) return; const t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.szum; s.playbackRate.value = 2.4; f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 1.4; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5, t + .01); g.gain.setValueAtTime(.5, t + .05); g.gain.exponentialRampToValueAtTime(.0001, t + .13); s.connect(f); f.connect(g); g.connect(this.gl); s.start(t, Math.random() * 2, .16); }
  lup() { const c = this.c; if (!c) return; const s = c.createBufferSource(); s.buffer = this.szum; s.playbackRate.value = .5; const g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; g.gain.setValueAtTime(3, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .9); s.connect(f); f.connect(g); g.connect(this.gl); s.start(0, 0, 1); this.graj('gleba', .9); }
  cisza(x) { this.cicho = x; if (this.gl) { this.gl.gain.cancelScheduledValues(0); this.gl.gain.value = x ? 0 : .8; this.wyj.gain.value = x ? 0 : 1; } }
}
