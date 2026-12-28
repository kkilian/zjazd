// Transmisja: leci wyścig, numer 73 prowadzi automat, a gracz w dowolnej chwili nurkuje z kamery telewizyjnej w siodło. Skleja realizatora, studio, komentarz i automat.
import { Realizator } from './realizator.js';
import { Autopilot } from './autopilot.js';
import { Studio } from './studio.js';
import { Komentarz } from './komentarz.js';
export const ziarnoDnia = () => { const d = new Date(); return d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(); };

export class Tv {
  // o: T, scena, dr, wys, bike, dz, kam, telefon, start, szczyt, meta, akcje { wejdz, wlacz, oddaj, rozdzial, zmienKolarza }
  constructor(o) {
    Object.assign(this, o); this.lot = null; this.ujecie = null; this.n = 0; this.sam = 0; this.auto = 0; this.ziarno = ziarnoDnia(); this.tryb = 'zapowiedz';
    this.real = new Realizator(o.T, o.scena, o); this.studio = new Studio(o.akcje, o); this.kom = new Komentarz(o.dz); this.pilot = new Autopilot(o.dr, { szczyt: o.szczyt, meta: o.meta, ziarno: this.ziarno, typ: o.wys.typ });
  }
  // następna przełęcz: nowe kamery i automat, ta sama grafika, ten sam komentarz
  przesiadka(o) { this.real.zwolnij?.(); Object.assign(this, o); this.lot = this.ujecie = this.wersja = null; this.n = 0; this.nr = (this.nr || 0) + 1; this.real = new Realizator(o.T, o.scena, this); this.pilot = new Autopilot(o.dr, { szczyt: o.szczyt, meta: o.meta, ziarno: this.ziarno, typ: o.wys.typ }); this.studio.przesiadka ? this.studio.przesiadka(this) : Object.assign(this.studio, { dr: o.dr, start: o.start, szczyt: o.szczyt, meta: o.meta }); this.kom.przesiadka?.(this); }
  // koniec aktu: helikopter odjeżdża, kolarze jadą dalej
  pozegnanie(dt) { this.rozdaj('przewijanie'); if (this.real.pozegnanie) this.real.pozegnanie(dt, this.wys, this.bike, this.kam); else this.ujecie = this.real.klatka(dt, this.wys, this.bike, this.kam); this.kom.klatka?.(dt, this.wys, this.bike, { tryb: 'przewijanie', ujecie: this.ujecie, skup: 0 }); }
  // nowy wyścig: ziarno decyduje o wszystkim, co zrobią rywale i automat
  nowy(ziarno = this.ziarno) { this.ziarno = ziarno; this.n = this.wys.dziennik?.length || 0; this.sam = this.auto = 0; this.lot = null; this.pilot = new Autopilot(this.dr, { szczyt: this.szczyt, meta: this.meta, ziarno, typ: this.wys.typ }); this.wersja = null; const zn = this.nr = (this.nr || 0) + 1; this.wys.wersjaTv?.(ziarno, this.wys.typ, this.tryb === 'zapowiedz' ? 14 : 4)?.then(w => { if (zn !== this.nr) return; if (w.miejsce === 1 && !this.akt_ && (this.tryb === 'zapowiedz' || this.tryb === 'tv' && this.wys.czas < 6)) { this.ziarno++; return this.tryb === 'tv' ? this.akcje.wlacz() : this.akcje.inny(); } /* bez gracza 73 ma przegrać */ this.wersja = w; }); this.real.nowy?.(ziarno); this.kom.nowy?.(ziarno); }
  ustaw(tryb) { this.tryb = tryb; this.studio.tryb?.(tryb); if (tryb !== 'zapowiedz') this.dz.scena?.(tryb, tryb === 'jazda' ? 1.1 : .8); }
  get nurkuje() { return !!this.lot; }
  // z bieżącego ujęcia prosto w siodło; dopóki kamera leci, rower prowadzi automat
  wejdz() { this.lot = this.real.wejscie(this.kam, this.bike); this.dz.przejscie?.('wejscie'); this.pilot.gotow = true; this.wys.przejmij(this.bike); this.ustaw('jazda'); }
  oddaj() { this.lot = null; this.dz.przejscie?.('wyjscie'); this.wys.oddaj(); this.pilot.gotow = false; this.pilot.siadz(this.bike, this.we); this.ustaw('tv'); this.real.nowy?.(this.ziarno); }
  // wołane co klatkę po wyścigu, gdy kamera siodła jest już policzona: albo ją zastępuje, albo do niej dolatuje
  klatka(dt, tryb, siodlo) {
    this.rozdaj(tryb);
    if (tryb === 'tv' || tryb === 'zapowiedz') { this.ujecie = this.real.klatka(dt, this.wys, this.bike, this.kam); if (this.ujecie?.ciecie && tryb === 'tv') this.dz.ujecie?.(this.ujecie.rodzaj); }
    else if (this.lot && !this.lot.klatka(dt, siodlo, this.kam)) this.lot = null; // lot realizatora trzyma w kadrze drogę i kolarza
    this.studio.klatka?.(dt, this.wys, this.bike, this.dr, this.ujecie); if (tryb !== 'zapowiedz') this.kom.klatka?.(dt, this.wys, this.bike, { tryb, ujecie: this.ujecie, skup: this.skup || 0 });
  }
  // wpisy z dziennika wyścigu trafiają do realizatora, studia i komentatorów
  rozdaj(tryb) { const L = this.wys.dziennik; if (L) while (this.n < L.length) { const z = L[this.n++]; this.real.zdarzenie?.(z); this.studio.zdarzenie?.(z); if (tryb !== 'zapowiedz') this.kom.zdarzenie?.(z, this.wys, this.bike); } }
  poMecie(dt) { this.rozdaj('meta'); this.studio.klatka?.(dt, this.wys, this.bike, this.dr, this.ujecie); this.kom.klatka?.(dt, this.wys, this.bike, { tryb: 'meta', ujecie: null }); }
  licz(dt, gracz) { if (gracz) this.sam += dt * this.bike.v; else this.auto += dt * this.bike.v; }
  get udzial() { return this.sam / Math.max(1, this.sam + this.auto); }
}
