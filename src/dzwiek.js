// Dźwięk liczony na żywo: wiatr, opony, bębenek, hamulce. Nagrania (krowy, auta) dochodzą osobno.
export class Dzwiek {
  start() {
    if (this.c) return this.c.resume(); queueMicrotask(() => this.nagrania(this.lista || ['muu1', 'muu2', 'dzwonki', 'koza', 'owca', 'silnik', 'autobus', 'klakson', 'klaksonbus', 'kamienie', 'gleba'])); const c = this.c = new (window.AudioContext || window.webkitAudioContext)(), n = c.sampleRate * 3, b = this.szum = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let r = 0; for (let i = 0; i < n; i++) { r = r * .97 + (Math.random() * 2 - 1) * .3; d[i] = r; }
    const gl = this.gl = c.createGain(); gl.gain.value = .8; const k = c.createDynamicsCompressor(); gl.connect(k); k.connect(c.destination);
    const tor = (typ, f, q, rate) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; const fl = c.createBiquadFilter(); fl.type = typ; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(gl); s.start(0, Math.random() * 2); return { fl, g }; };
    this.wiatr = tor('bandpass', 420, .5, 1); this.gwizd = tor('bandpass', 1500, 3, 1.3); this.opona = tor('lowpass', 260, .7, .8); this.klocek = tor('bandpass', 2600, 9, 2); this.szur = tor('bandpass', 900, .8, 1.6); this.klik = c.currentTime;
    const q = this.ck = c.createBuffer(1, 220, c.sampleRate), e = q.getChannelData(0); for (let i = 0; i < 220; i++) e[i] = (Math.random() * 2 - 1) * Math.exp(-i / 26);
  }
  klatka(r, gra) {
    const c = this.c; if (!c) return; const t = c.currentTime, v = gra ? r.v : 0, u = (g, x) => g.setTargetAtTime(x, t, .08), w = v / 22;
    u(this.wiatr.g.gain, Math.min(1.5, w * w * (1.25 - .45 * r.tuck))); u(this.wiatr.fl.frequency, 300 + v * 34); u(this.gwizd.g.gain, Math.min(.35, w ** 3 * .3)); u(this.gwizd.fl.frequency, 900 + v * 50); u(this.opona.g.gain, Math.min(.7, v / 26)); u(this.klocek.g.gain, gra && v > 1 ? (r.przod * .28 + r.tyl * .12) * Math.min(1, v / 8) : 0); u(this.klocek.fl.frequency, 1700 + v * 45); u(this.szur.g.gain, gra ? Math.min(1.4, (r.blokTyl ? .9 : 0) + r.trzesie * (Math.abs(r.off) > r.p.hw ? 1.1 : 0) + r.otarcie * .8 + (r.poslizg > .4 ? .5 : 0)) : 0);
    if (gra && v > 1.5 && r.moc < 5) { const dt = 1 / Math.min(170, v / 2.1 * 22); this.klik = Math.max(this.klik, t); while (this.klik < t + .05) { const s = c.createBufferSource(); s.buffer = this.ck; const g = c.createGain(); g.gain.value = .10 / (1 + v * .05); s.connect(g); g.connect(this.gl); s.start(this.klik); this.klik += dt; } }
  }
  async nagrania(lista) { this.b = {}; const c = this.c; await Promise.all(lista.map(async n => { try { this.b[n] = await c.decodeAudioData(await (await fetch(`d/${n}.mp3`)).arrayBuffer()); } catch (e) { console.warn('dźwięk', n, e.message); } })); }
  graj(n, vol = 1, rate = 1) { const c = this.c, b = this.b?.[n]; if (!b) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); g.connect(this.gl); s.start(); }
  petla(n) { const D = this; let s, g; return { ust(v, r) { const b = D.b?.[n]; if (!s) { if (!b || v < .01) return; s = D.c.createBufferSource(); s.buffer = b; s.loop = true; g = D.c.createGain(); g.gain.value = 0; s.connect(g); g.connect(D.gl); s.start(0, Math.random() * b.duration); } g.gain.setTargetAtTime(v, D.c.currentTime, .08); s.playbackRate.setTargetAtTime(r, D.c.currentTime, .1); }, stop() { if (s) { g.gain.setTargetAtTime(0, D.c.currentTime, .1); s.stop(D.c.currentTime + .6); s = null; } } }; }
  poziom(n, v) { ((this.tla ??= {})[n] ??= this.petla(n)).ust(v, 1); }
  lup() { const c = this.c; if (!c) return; const s = c.createBufferSource(); s.buffer = this.szum; s.playbackRate.value = .5; const g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; g.gain.setValueAtTime(3, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .9); s.connect(f); f.connect(g); g.connect(this.gl); s.start(0, 0, 1); this.graj('gleba', .9); }
  cisza(x) { if (this.gl) this.gl.gain.value = x ? 0 : .8; }
}
