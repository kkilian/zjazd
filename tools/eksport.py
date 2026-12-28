# Wypieka słońce i cień otoczenia, sprawdza widoczność z drogi, pakuje teren do jednego pliku.
import numpy as np, os, json, math, gzip
from scipy.ndimage import map_coordinates, binary_dilation, gaussian_filter
B = os.path.expanduser('~/zjazd/build/'); from droga import K; T = np.load(B+K['teren']+'/teren.npz'); x0, z0, dx, x2, z2, d2, x3, z3, d3, L, S = T['org']
SIATKI = [(T['H'], x0, z0, dx), (T['H2'], x2, z2, d2), (T['H3'], x3, z3, d3)]
AZ, EL = K['az'], K.get('el', 46.); a, e = math.radians(AZ), math.radians(EL); sun = np.array([math.sin(a)*math.cos(e), math.sin(e), -math.cos(a)*math.cos(e)])
def wys(x, z):
    r = None
    for H, ox, oz, d in reversed(SIATKI):
        i, j = (z-oz)/d, (x-ox)/d; h = map_coordinates(H, [i, j], order=1, mode='nearest'); m = (i >= 0) & (j >= 0) & (i <= H.shape[0]-1) & (j <= H.shape[1]-1)
        r = h if r is None else np.where(m, h, r)
    return r
def swiatlo(H, ox, oz, d, krok):
    h = H[::krok, ::krok]; X, Z = np.meshgrid(ox+np.arange(h.shape[1])*d*krok, oz+np.arange(h.shape[0])*d*krok); X, Z, h0 = X.ravel(), Z.ravel(), h.ravel()+.4
    def horyzont(ax, az_, kroki): 
        m = np.full(h0.shape, -9.)
        for t in kroki: np.maximum(m, (wys(X+ax*t, Z+az_*t)-h0)/t, out=m)
        return m
    c = math.hypot(sun[0], sun[2]); m = horyzont(sun[0]/c, sun[2]/c, np.geomspace(d*1.2, 9000 if d < 50 else 20000, 34)); v = np.clip((math.tan(e)-m)/.10+.35, 0, 1)
    ao = 0
    for f in np.arange(8)*np.pi/4: ao = ao+1-np.sin(np.arctan(np.clip(horyzont(np.cos(f), np.sin(f), np.geomspace(d*1.5, d*90, 9)), 0, 9)))
    r = [np.clip(q.reshape(h.shape), 0, 1) for q in (v, ao/8)]
    return [map_coordinates(q, np.meshgrid(np.arange(H.shape[0])/krok, np.arange(H.shape[1])/krok, indexing='ij'), order=1, mode='nearest') for q in r]
R = T['R']
def widac(H, ox, oz, d, krok=3):
    h = H[::krok, ::krok]; X, Z = np.meshgrid(ox+np.arange(h.shape[1])*d*krok, oz+np.arange(h.shape[0])*d*krok); w = np.zeros(h.shape, bool)
    for p, o in [(p, o) for o in (4, *K.get('heli', ())) for p in R[np.linspace(0, int(L), K.get('oczu', 16)).astype(int)]]: # oko: siodło, a w transmisji także śmigłowiec
        i = np.where(~w.ravel())[0]; x, z, y = X.ravel()[i], Z.ravel()[i], h.ravel()[i]+d*.6; ok = np.ones(len(i), bool)
        for t in 1-np.geomspace(.004, .97, 26): ok &= wys(p[0]+(x-p[0])*t, p[2]+(z-p[2])*t) < p[1]+o+(y-p[1]-o)*t+d*.15
        w.ravel()[i[ok]] = True
    w = binary_dilation(w, iterations=2); return np.repeat(np.repeat(w, krok, 0), krok, 1)[:H.shape[0], :H.shape[1]]
buf, opis = b'', []
def dodaj(n, arr):
    global buf
    buf += b'\0'*(-len(buf) % 4); opis.append(dict(n=n, o=len(buf), t=str(arr.dtype), k=list(arr.shape))); buf += arr.tobytes()
opis_las = np.load(B+K['teren']+'/las.npz').files if os.path.exists(B+K['teren']+'/las.npz') else []; zak = []
DELTA = 'drzewa' in opis_las or K.get('delta')
for n, (H, ox, oz, d) in enumerate(SIATKI):
    mn, mx = float(H.min()), float(H.max()); h16 = np.round((H-mn)/(mx-mn)*65535).astype(np.uint16)
    if DELTA:
        if n == 0: h16 = (h16//4)*4 if (mx-mn)/65535*4 < .035 else h16
        r_ = h16.astype(np.int64); r_[1:, 1:] = h16.astype(np.int64)[1:, 1:]-h16.astype(np.int64)[1:, :-1]-h16.astype(np.int64)[:-1, 1:]+h16.astype(np.int64)[:-1, :-1]; r_[0, 1:] = np.diff(h16[0].astype(np.int64)); r_[1:, 0] = np.diff(h16[:, 0].astype(np.int64)); z_ = r_.astype(np.int16).astype(np.int32); z_ = ((z_ << 1) ^ (z_ >> 15)) & 0xffff; dodaj(f'r{n}', np.concatenate([(z_ >> 8).astype(np.uint8).ravel(), (z_ & 255).astype(np.uint8).ravel()]))
    else: dodaj(f'h{n}', h16.astype('<u2'))
    v, ao = swiatlo(H, ox, oz, d, 2 if n == 0 else 1)
    dodaj(f'l{n}', (np.dstack([v*255, ao*255]).astype(np.uint8)//(8 if DELTA else 1))*(8 if DELTA else 1)); zak.append(dict(x=ox, z=oz, d=d, nx=H.shape[1], nz=H.shape[0], mn=mn, mx=mx))
    if n: w = widac(H, ox, oz, d); print('siatka', n, 'widoczne %.0f%%' % (w.mean()*100)); dodaj(f'w{n}', w.astype(np.uint8))
e8 = np.clip(T['e']*4+20, 0, 255).astype(np.uint8); dodaj('e0', e8)
dodaj('droga', np.c_[R, T['th'], T['k'], T['hw'], T['bank']].astype('<f4'))
dod = {}
if os.path.exists(B+K['teren']+'/las.npz'):
    q = np.load(B+K['teren']+'/las.npz'); dodaj('las', q['M'].astype(np.uint8)); dod = dict(las=dict(x=float(x0), z=float(z0), d=float(q['KR']), nx=q['M'].shape[1], nz=q['M'].shape[0]), bud=[dict(s=b['s'], pkt=b['pkt'], **({'h': b['h']} if 'h' in b else {})) for b in json.load(open(B+K['teren']+'/budynki.json'))])
if os.path.exists(B+K['teren']+'/dod.json'):
    dod.update(json.load(open(B+K['teren']+'/dod.json')))
    if 'drzewa' in opis_las: dodaj('drzewa', q['drzewa'].astype('<u2')); dodaj('woda', q['woda'])
if 'plac' in dod: dodaj('plac', np.load(B+K['teren']+'/plac.npy'))
if os.path.exists(B+K['teren']+'/kolor.json'): dod.update(ort=json.load(open(B+K['teren']+'/kolor.json'))['ort'])
if os.path.exists(B+K['teren']+'/szczegol.json'): dod.update(json.load(open(B+K['teren']+'/szczegol.json')))
j = dict(**dod, siatki=zak, sun=sun.tolist(), S=float(S), meta=float(L), agrafki=[int(q) for q in T['ap']], dane=opis)
h = json.dumps(j).encode(); h += b' '*(-len(h) % 4); raw = np.uint32(len(h)).tobytes()+h+buf
open(B+'gra/'+K['dat'], 'wb').write(gzip.compress(raw, 9)); print(K['dat'], os.path.getsize(B+'gra/'+K['dat'])//1024, 'KB')
