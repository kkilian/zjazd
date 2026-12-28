# Gavia i Mortirolo, krok 4: słońce, cień gór i zacienienie (cień drzew liczy gra w src/korony.js), widoczność z drogi i z helikoptera; pakuje wszystko do build/gra/teren-<id>.dat (ten sam format co teren-ucieczka.dat).
import os, sys, json, math, gzip, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from przelecz_osm import KAW, D
from scipy.ndimage import map_coordinates, binary_dilation, gaussian_filter1d
ID = sys.argv[1]; B = D+'build/'; IN = B+f'teren-{ID}/'; T = np.load(IN+'teren.npz'); LS = np.load(IN+'las.npz'); x0, z0, dx, x2, z2, d2, x3, z3, d3, META, S = T['org']
SIATKI = [(T['H'], x0, z0, dx), (T['H2'], x2, z2, d2), (T['H3'], x3, z3, d3)]; AZ, EL = KAW[ID]['slonce']; a, el = math.radians(AZ), math.radians(EL); sun = np.array([math.sin(a)*math.cos(el), math.sin(el), -math.cos(a)*math.cos(el)]); R = T['R']; ss = lambda a, b, t: (lambda q: q*q*(3-2*q))(np.clip((t-a)/(b-a), 0, 1))
def wys(x, z):
    r = None
    for H, ox, oz, d in reversed(SIATKI):
        i, j = (z-oz)/d, (x-ox)/d; h = map_coordinates(H, [i, j], order=1, mode='nearest'); m = (i >= 0) & (j >= 0) & (i <= H.shape[0]-1) & (j <= H.shape[1]-1); r = h if r is None else np.where(m, h, r)
    return r
def swiatlo(H, ox, oz, d, krok):
    h = H[::krok, ::krok]; X, Z = np.meshgrid(ox+np.arange(h.shape[1])*d*krok, oz+np.arange(h.shape[0])*d*krok); X, Z, h0 = X.ravel(), Z.ravel(), h.ravel()+.4
    def horyzont(ax, az_, kroki):
        m = np.full(h0.shape, -9.)
        for t in kroki: np.maximum(m, (wys(X+ax*t, Z+az_*t)-h0)/t, out=m)
        return m
    c = math.hypot(sun[0], sun[2]); m = horyzont(sun[0]/c, sun[2]/c, np.geomspace(d*1.2, 9000 if d < 50 else 20000, 30)); v = np.clip((math.tan(el)-m)/.10+.35, 0, 1); ao = 0
    for f in np.arange(8)*np.pi/4: ao = ao+1-np.sin(np.arctan(np.clip(horyzont(np.cos(f), np.sin(f), np.geomspace(d*1.5, d*90, 9)), 0, 9)))
    r = [np.clip(q.reshape(h.shape), 0, 1) for q in (v, ao/8)]; return [map_coordinates(q, np.meshgrid(np.arange(H.shape[0])/krok, np.arange(H.shape[1])/krok, indexing='ij'), order=1, mode='nearest') for q in r]
def widac(H, ox, oz, d, krok=3):
    h = H[::krok, ::krok]; X, Z = np.meshgrid(ox+np.arange(h.shape[1])*d*krok, oz+np.arange(h.shape[0])*d*krok); w = np.zeros(h.shape, bool)
    for p, o in [(p, o) for o in (4, 60, 220) for p in R[np.linspace(0, len(R)-1, 18).astype(int)]]: # oko: siodło i śmigłowiec
        i = np.where(~w.ravel())[0]; x, z, y = X.ravel()[i], Z.ravel()[i], h.ravel()[i]+d*.6; ok = np.ones(len(i), bool)
        for t in 1-np.geomspace(.004, .97, 26): ok &= wys(p[0]+(x-p[0])*t, p[2]+(z-p[2])*t) < p[1]+o+(y-p[1]-o)*t+d*.15
        w.ravel()[i[ok]] = True
    w = binary_dilation(w, iterations=2); return np.repeat(np.repeat(w, krok, 0), krok, 1)[:H.shape[0], :H.shape[1]]
buf, opis, zak = [], [], []; ile = 0
def dodaj(n, arr):
    global ile
    b = arr.tobytes(); dop = b'\0'*(-ile % 4); buf.append(dop+b); ile += len(dop); opis.append(dict(n=n, o=ile, t=str(arr.dtype), k=list(arr.shape))); ile += len(b)
for n, (H, ox, oz, d) in enumerate(SIATKI):
    mn, mx = float(H.min()), float(H.max()); h16 = np.round((H-mn)/(mx-mn)*65535).astype(np.uint16); kw = 2 if n == 0 else 1; h16 = (h16//kw)*kw; q = h16.astype(np.int64); r_ = q.copy(); r_[1:, 1:] = q[1:, 1:]-q[1:, :-1]-q[:-1, 1:]+q[:-1, :-1]; r_[0, 1:] = np.diff(q[0]); r_[1:, 0] = np.diff(q[:, 0]); z_ = r_.astype(np.int16).astype(np.int32); z_ = ((z_ << 1) ^ (z_ >> 15)) & 0xffff; dodaj(f'r{n}', np.concatenate([(z_ >> 8).astype(np.uint8).ravel(), (z_ & 255).astype(np.uint8).ravel()]))
    v, ao = swiatlo(H, ox, oz, d, 2 if n == 0 else 1)
    dodaj(f'l{n}', (np.dstack([v*255, ao*255]).astype(np.uint8)//8)*8); zak.append(dict(x=ox, z=oz, d=d, nx=H.shape[1], nz=H.shape[0], mn=mn, mx=mx))
    if n: w = widac(H, ox, oz, d); print('siatka', n, 'widoczne %.0f%%' % (w.mean()*100)); dodaj(f'w{n}', w.astype(np.uint8))
dodaj('e0', np.clip(T['e']*4+20, 0, 255).astype(np.uint8)); dodaj('droga', np.c_[R, T['th'], T['k'], T['hw'], T['bank']].astype('<f4'))
DR = LS['drzewa'].astype(np.float32).copy(); DR[:, :3] = np.round(DR[:, :3]*16)/16; DR = DR[np.lexsort((DR[:, 0], np.floor(DR[:, 1]/24)))]; dodaj('drzewa', DR.astype('<f4'))
C = LS['C'][::4, ::4]; C = C[:C.shape[0]//4*4, :C.shape[1]//4*4]; dodaj('gaj', (np.clip(C, 0, 1)*255).astype(np.uint8)); dodaj('plac', np.zeros((4, 4), np.uint8))
dod = json.load(open(IN+'dod.json')); dod.update(ort=json.load(open(IN+'kolor.json'))['ort'], plac=dict(x=float(x0), z=float(z0), d=1, nx=4, nz=4), gaj=dict(x=float(x0), z=float(z0), d=4., nx=C.shape[1], nz=C.shape[0]), albedo=1, kraw=.2, sciolka=dict(gavia=.4, mortirolo=.9)[ID], doSzczytu=dict(gavia=9200, mortirolo=7200)[ID]) # reszta podjazdu z tools/mapa.py
st = gaussian_filter1d(np.gradient(R[:, 1]), 6); mx = st[int(dod['start']):int(META)].max(); s0, od, best = None, 0, (0, 0)
for s in range(int(dod['start']), int(META)+1): # najdłuższy odcinek prawie tak stromy jak najstromszy
    if st[s] > mx-.012 and s < META: od = s if s0 is None else od; s0 = od
    elif s0 is not None: best = max(best, (s-s0, -s0)); s0 = None
dod['rampa'] = [-best[1], best[0]-best[1]]; print('rampa', dod['rampa'], 'najwięcej %.1f%%' % (mx*100))
j = dict(**dod, siatki=zak, sun=sun.tolist(), S=1., meta=float(META), agrafki=[int(q) for q in T['ap']], dane=opis); h = json.dumps(j).encode(); h += b' '*(-len(h) % 4); raw = np.uint32(len(h)).tobytes()+h+b''.join(buf); f = os.environ.get('CEL_DAT', B+'gra/')+f'teren-{ID}.dat'; open(f, 'wb').write(gzip.compress(raw, 9)); print(f'teren-{ID}.dat', os.path.getsize(f)//1024, 'KB', {q['n']: len(gzip.compress(b_, 6))//1024 for q, b_ in zip(opis, buf)})
