// Transmisja: leci wyścig, numer 73 prowadzi automat, a gracz w dowolnej chwili nurkuje z kamery telewizyjnej w siodło. Skleja realizatora, studio, komentarz i automat.
import * as THREE from 'three';
import { Realizator } from './realizator.js';
import { Autopilot } from './autopilot.js';
import { Studio } from './studio.js';
import { Komentarz } from './komentarz.js';
const mieszaj = u => u * u * u * (u * (u * 6 - 15) + 10), v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), q1 = new THREE.Quaternion();
export const ziarnoDnia = () => { const d = new Date(); return d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(); };

export class Tv {
  // o: T, scena, dr, wys, bike, dz, kam, telefon, start, szczyt, meta, akcje { wejdz, wlacz, oddaj, rozdzial, zmienKolarza }
  constructor(o) {
    Object.assign(this, o); this.lot = null; this.ujecie = null; this.n = 0; this.sam = 0; this.auto = 0; this.ziarno = ziarnoDnia(); this.tryb = 'zapowiedz';
    this.real = new Realizator(o.T, o.scena, o); this.studio = new Studio(o.akcje, o); this.kom = new Komentarz(o.dz); this.pilot = new Autopilot(o.dr, { szczyt: o.szczyt, meta: o.meta, ziarno: this.ziarno, typ: o.wys.typ });
  }
  // nowy wyścig: ziarno decyduje o wszystkim, co zrobią rywale i automat
  nowy(ziarno = this.ziarno) { this.ziarno = ziarno; this.n = this.wys.dziennik?.length || 0; this.sam = this.auto = 0; this.lot = null; this.pilot = new Autopilot(this.dr, { szczyt: this.szczyt, meta: this.meta, ziarno, typ: this.wys.typ }); this.wersja = null; const zn = this.nr = (this.nr || 0) + 1; this.wys.wersjaTv(ziarno, this.wys.typ, this.tryb === 'zapowiedz' ? 14 : 4).then(w => { if (zn !== this.nr) return; if (w.miejsce === 1 && (this.tryb === 'zapowiedz' || this.tryb === 'tv' && this.wys.czas < 6)) { this.ziarno++; return this.tryb === 'tv' ? this.akcje.wlacz() : this.akcje.inny(); } /* bez gracza 73 ma przegrać */ this.wersja = w; }); this.real.nowy?.(ziarno); this.kom.nowy?.(ziarno); }
  ustaw(tryb) { this.tryb = tryb; this.studio.tryb?.(tryb); if (tryb !== 'zapowiedz') this.dz.scena?.(tryb, tryb === 'jazda' ? 1.1 : .8); }
  get nurkuje() { return !!this.lot; }
  // z bieżącego ujęcia prosto w siodło; dopóki kamera leci, rower prowadzi automat
  wejdz(dl = 1.25) { this.lot = { t: 0, dl, od: this.kam.position.clone(), kw: this.kam.quaternion.clone(), fov: this.kam.fov }; this.dz.przejscie?.('wejscie'); this.pilot.gotow = true; this.wys.przejmij(this.bike); this.ustaw('jazda'); }
  oddaj() { this.lot = null; this.dz.przejscie?.('wyjscie'); this.wys.oddaj(); this.pilot.gotow = false; this.pilot.siadz(this.bike, this.we); this.ustaw('tv'); this.real.nowy?.(this.ziarno); }
  // wołane co klatkę po wyścigu, gdy kamera siodła jest już policzona: albo ją zastępuje, albo do niej dolatuje
  klatka(dt, tryb, siodlo) {
    this.rozdaj(tryb);
    if (tryb === 'tv' || tryb === 'zapowiedz') { this.ujecie = this.real.klatka(dt, this.wys, this.bike, this.kam); if (this.ujecie?.ciecie && tryb === 'tv') this.dz.ujecie?.(this.ujecie.rodzaj); }
    else if (this.lot) { const l = this.lot; l.t += dt; const u = Math.min(1, l.t / l.dl), e = mieszaj(u), K = this.kam; // łuk: najpierw nad kolarza, potem w dół, z tyłu do przodu
      v1.set(this.bike.x - Math.cos(this.bike.th) * 5, this.bike.y + 3.2, this.bike.z - Math.sin(this.bike.th) * 5); v2.copy(l.od).lerp(v1, Math.min(1, e * 1.25)); v2.lerp(siodlo.p, mieszaj(Math.max(0, (u - .45) / .55))); v2.y = Math.max(v2.y, this.T.wys(v2.x, v2.z) + .9 * (1 - u) + .3);
      q1.copy(l.kw).slerp(siodlo.q, Math.min(1, e * 1.15)); K.position.copy(v2); K.quaternion.copy(q1); K.near = .06; K.fov = l.fov + (siodlo.fov - l.fov) * e; K.updateProjectionMatrix(); if (u >= 1) this.lot = null; }
    this.studio.klatka?.(dt, this.wys, this.bike, this.dr, this.ujecie); if (tryb !== 'zapowiedz') this.kom.klatka?.(dt, this.wys, this.bike, { tryb, ujecie: this.ujecie, skup: this.skup || 0 });
  }
  // wpisy z dziennika wyścigu trafiają do realizatora, studia i komentatorów
  rozdaj(tryb) { const L = this.wys.dziennik; if (L) while (this.n < L.length) { const z = L[this.n++]; this.real.zdarzenie?.(z); this.studio.zdarzenie?.(z); if (tryb !== 'zapowiedz') this.kom.zdarzenie?.(z, this.wys, this.bike); } }
  poMecie(dt) { this.rozdaj('meta'); this.studio.klatka?.(dt, this.wys, this.bike, this.dr, this.ujecie); this.kom.klatka?.(dt, this.wys, this.bike, { tryb: 'meta', ujecie: null }); }
  licz(dt, gracz) { if (gracz) this.sam += dt * this.bike.v; else this.auto += dt * this.bike.v; }
  get udzial() { return this.sam / Math.max(1, this.sam + this.auto); }
}
