# Stelvio 1:1, krok 2: teren z lidaru, droga i murki z tools/os_stelvio.py, mury oporowe, kolor ziemi ze zdjęcia lotniczego.
# Układ: x = wschód, z = południe, y = góra, skala 1.
import os, sys, json, math, glob, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); os.environ['TRASA'] = 'stelvio'
import bz
from droga import K, sampler, xz
from PIL import Image
from scipy.ndimage import gaussian_filter1d, gaussian_filter, median_filter, map_coordinates, distance_transform_edt, binary_dilation, uniform_filter1d
from scipy.spatial import cKDTree
B = os.path.expanduser('~/zjazd/build/'); OUT = B+'teren'; DX = 1.; START = 52.; META = float(os.environ.get('META', 4420)); r = np.random.default_rng(48)
ss = lambda a, b, t: (lambda q: q*q*(3-2*q))(np.clip((t-a)/(b-a), 0, 1))
def fbm(ksz, okr, s):  # szum o zadanym okresie w komórkach
    o = np.zeros(ksz); a = 1
    for k in range(3): v = gaussian_filter(np.random.default_rng(s+k).normal(0, 1, ksz), okr/2**k); o += a*v/v.std(); a *= .5
    return o/1.3
dtm, brak = bz.raster('dtm'); dg = gaussian_filter(dtm, .45)
def wys(x, z, rz=3): i, j = bz.pik(x, z); return map_coordinates(dg, [i, j], order=rz, mode='nearest')
# --- droga ---
O = np.load(OUT+'/os.npz'); Q = O['Q']; s0 = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; u = np.arange(0, s0[-1]-1, 1.); f = lambda v: np.interp(u, s0, v); x, z = f(Q[:, 0]), f(Q[:, 1])
th = np.unwrap(np.arctan2(np.gradient(z), np.gradient(x))); k = gaussian_filter1d(np.gradient(th), 2); asf = gaussian_filter1d(f((O['L']+O['P'])/2), 3); hw = np.clip(asf-.5, 2.1, 4.4); hw[:64] = np.clip(hw[:64], 2.4, 3.2); hw = gaussian_filter1d(hw, 4); A = hw+.5
y = np.mean([wys(x-np.sin(th)*a, z+np.cos(th)*a, 1) for a in (-1.5, -.7, 0, .7, 1.5)], 0); y = gaussian_filter1d(y, 7, mode='nearest'); bank = np.clip(gaussian_filter1d(k, 7)*.75, -.065, .065); R = np.c_[x, y, z]; g = np.gradient(y); i0, i1 = int(START), int(META)
print('trasa %.0f m, %.0f -> %.0f m n.p.m., spadek śr. %.1f%%, największy na 50 m %.1f%%, promień min %.1f m, asfalt %.1f..%.1f m (mediana %.1f)' % (META-START, y[i0], y[i1], (y[i0]-y[i1])/(META-START)*100, -min(g[i:i+50].mean() for i in range(i0, i1-50))*100, 1/np.abs(k[i0:i1]).max(), A[i0:i1].min()*2, A[i0:i1].max()*2, np.median(A[i0:i1])*2))
ap = []; i = 0
while i < len(k):
    if abs(k[i]) > .05:
        j = i
        while j < len(k) and k[j]*k[i] > 0 and abs(k[j]) > .02: j += 1
        if abs(th[min(j, len(k)-1)]-th[max(i-6, 0)]) > 1.9: ap.append(int(i+np.argmax(np.abs(k[i:j]))))
        i = j+1
    else: i += 1
print(len(ap), 'agrafek,', sum(a < META for a in ap), 'do mety:', [(a, round(1/abs(k[a]), 1)) for a in ap if a < META+300])
# po której stronie jest dolina: różnica wysokości 3,5 m za krawędzią asfaltu, z pomiaru
def bok(st, o): return wys(x-np.sin(th)*st*(A+o), z+np.cos(th)*st*(A+o), 1)-y
D = {st: gaussian_filter1d(median_filter(np.mean([bok(st, o) for o in (2.6, 3.4, 4.2)], 0), 9), 3) for st in (-1, 1)}
# --- murki: bloki z cienia na zdjęciu, a gdzie słońce świeciło od drogi, ten sam rytm po stronie doliny ---
bl = [(int(a), f_, t_) for a, f_, t_ in O['bl']]; bl = [(st, float(np.interp(a/.25, np.arange(len(s0)), s0)), float(np.interp(c/.25, np.arange(len(s0)), s0))) for st, a, c in bl]; mury = []; zajete = {st: np.zeros(len(u)+2, bool) for st in (-1, 1)}
dol = {st: D[st] < -.45 for st in (-1, 1)}
for st, a, c in bl:
    m = int((a+c)/2); 
    if c-a < 1.6 or m >= len(u) or (not dol[st][m] and D[-st][m] < D[st][m]-.3) or a < 38: continue
    mury.append([st, round(a, 2), round(c, 2)]); zajete[st][int(a):int(math.ceil(c))+1] = True
zd = len(mury)
for st in (-1, 1):
    p = dol[st] & ~uniform_filter1d(zajete[st][:len(u)].astype(float), 9).astype(bool); p[:38] = False; s = 0
    while s < len(u):
        if not p[s]: s += 1; continue
        e = s
        while e < len(u) and p[e]: e += 1
        if e-s >= 6:
            n = max(1, round((e-s)/4.7)); d = (e-s)/n
            for q in range(n): mury.append([st, round(s+q*d+.3, 2), round(s+(q+1)*d-.3, 2)])
        s = e
# gdzie cień był za cienki, odczyt zgubił bloki; prawdziwe przerwy (zatoczki, wyłom, koniec nitki) sprawdzone okiem na zdjęciu: build/dziury.py
OTWARTE = [(2310, 2336), (2382, 2397), (2636, 2667), (4009, 4022), (2228, 2237)]; now = []
for st in (-1, 1):
    b = sorted([m for m in mury if m[0] == st], key=lambda m: m[1])
    for p_, q_ in zip(b, b[1:]):
        a, c = p_[2], q_[1]
        if not 2.2 < c-a < 16 or any(lo < (a+c)/2 < hi for lo, hi in OTWARTE): continue
        n = max(1, round((c-a-.5)/4.75)); d = (c-a-.5)/n
        for i in range(n): now.append([st, round(a+.5+i*d, 2), round(a+(i+1)*d, 2)])
mury += now; print('uzupełnione zgubione bloki:', len(now)); mury.sort(key=lambda v: v[1]); print('bloków murka: %d ze zdjęcia, %d dołożonych w tym samym rytmie; do mety %d' % (zd, len(mury)-zd, sum(m[1] < META for m in mury)))
# --- mury oporowe od strony zbocza: z OSM ---
J = json.load(open(os.path.expanduser('~/zjazd/dane/osm/stelvio-otoczenie.json')))['elements']; tr = cKDTree(np.c_[x, z]); op = {st: np.zeros(len(u), bool) for st in (-1, 1)}
for e in J:
    if e.get('tags', {}).get('barrier') not in ('retaining_wall', 'wall'): continue
    g_ = np.array([xz(p['lat'], p['lon']) for p in e['geometry']]); dd = np.r_[0, np.cumsum(np.hypot(*np.diff(g_, axis=0).T))]; q = np.arange(0, dd[-1], .5); g_ = np.c_[np.interp(q, dd, g_[:, 0]), np.interp(q, dd, g_[:, 1])]; di, n = tr.query(g_)
    for (a, b), d_, m in zip(g_, di, n):
        of = -(a-x[m])*np.sin(th[m])+(b-z[m])*np.cos(th[m])
        if d_ < A[m]+3.5: st = 1 if of > 0 else -1; op[st][max(0, m-1):m+2] = True
opor = []
for st in (-1, 1):
    b2 = gaussian_filter1d(median_filter(bok(st, 1.6), 9), 2); v = op[st] | (uniform_filter1d(b2, 9) > 2.35); v &= b2 > .8; v = uniform_filter1d(v.astype(float), 7) > .5; s = 0
    while s < len(u):
        if not v[s]: s += 1; continue
        e = s
        while e < len(u) and v[e]: e += 1
        if e-s > 7: opor.append([st, s, e-1, [round(float(min(3.3, max(.9, b2[q]*1.05))), 2) for q in range(s, e)]])
        s = e
print('mury oporowe od zbocza: %d odcinków, %d m' % (len(opor), sum(o[2]-o[1] for o in opor)))
mm = {st: np.zeros(len(u)) for st in (-1, 1)}; mo = {st: np.zeros(len(u)) for st in (-1, 1)}
for st, a, c in mury: mm[st][int(a):int(math.ceil(c))+1] = 1
for st, a, c, _ in opor: mo[st][a:c+1] = 1
for q in (mm, mo):
    for st in q: q[st] = gaussian_filter1d(uniform_filter1d(q[st], 3), .7)
# --- siatka bliska ---
m = 140.; x0, z0 = np.floor(x.min()-m), np.floor(z.min()-m); nx, nz = [int(math.ceil((a+m-b)/DX/64)*64)+1 for a, b in ((x.max(), x0), (z.max(), z0))]; X, Z = np.meshgrid(x0+np.arange(nx)*DX, z0+np.arange(nz)*DX); H0 = wys(X, Z).astype(np.float32); print('siatka', nx, nz)
ff = np.arange(0, len(u)-1, .25); RF = np.c_[np.interp(ff, u, x), np.interp(ff, u, z)]; P = np.c_[X.ravel(), Z.ravel()]; d1, near = cKDTree(RF).query(P, workers=4); d1 = d1.reshape(X.shape); near = near.reshape(X.shape); sn = ff[near]
bo = -(X-RF[near, 0])*np.sin(np.interp(sn, u, th))+(Z-RF[near, 1])*np.cos(np.interp(sn, u, th)); AA = np.interp(sn, u, A); e = d1-AA; pl = np.interp(sn, u, y)+np.interp(sn, u, bank)*np.clip(bo, -AA-.4, AA+.4)
DD = np.where(bo < 0, np.interp(sn, u, D[-1]), np.interp(sn, u, D[1]))
# druga noga agrafki obok: przejście między nogami, stromo przy górnej
bl_ = np.where((e < 15).ravel())[0]; ng = np.searchsorted(ap, ff); e2 = np.full(X.size, 99., np.float32); y2 = np.zeros(X.size, np.float32); moj = ng[near.ravel()[bl_]]
for n in range(len(ap)+1):
    w = np.where(ng == n)[0]; c = np.abs(moj-n) == 1
    if not c.any() or not len(w): continue
    q = bl_[c]; dn, ix = cKDTree(RF[w]).query(P[q], distance_upper_bound=22); ok = np.isfinite(dn); q, dn, ix = q[ok], dn[ok], w[ix[ok]]; en = dn-np.interp(ff[ix], u, A); far = np.abs(ff[ix]-sn.ravel()[q]) > 14; q, en, ix = q[far], en[far], ix[far]; b = en < e2[q]; e2[q[b]] = en[b]; y2[q[b]] = np.interp(ff[ix[b]], u, y)
e2 = e2.reshape(X.shape); y2 = y2.reshape(X.shape); ep = np.maximum(e, 0)
MV = np.where(bo < 0, np.interp(sn, u, mm[-1]), np.interp(sn, u, mm[1])); MO = np.where(bo < 0, np.interp(sn, u, mo[-1]), np.interp(sn, u, mo[1]))*(1-MV); skok = ss(-.7, .5, e)*MV+ss(1.3, 2.3, e)*MO+ss(np.where(DD > 0, 1.15, .7), np.where(DD > 0, 2.4, 1.2), e)*(1-MV-MO)   # murek zasłania uskok, więc teren może spaść już pod nim
spad = pl+DD*(ss(.75, 1.9, e)*(1-MV)+MV*(.55+.45*ss(.5, 3.5, e))); H = H0.copy(); d_ = DD < -.8; g_ = DD > 1.1
H = np.where(d_, np.minimum(H0, spad), H); H = np.where(g_, np.maximum(H0, pl+DD*ss(.9, 2.1, e)*.85), H); H = np.where(e > 5, H0, H*(1-ss(3, 5, e))+H0*ss(3, 5, e))
gora = pl >= y2; eg, ed = np.where(gora, ep, np.maximum(e2, 0)), np.where(gora, np.maximum(e2, 0), ep); yg, yd = np.where(gora, pl, y2), np.where(gora, y2, pl); t = ed/np.maximum(eg+ed, .1); MG = np.where(gora, MV, 1); mied = yd+(yg-yd)*(ss(.0, 1., t)*.35+.65*(1-MG)*ss(.55, 1., 1-np.clip(eg-.6, 0, 9)/np.maximum(np.minimum(eg+ed, 6), 1)))
wsp = 1-ss(4.5, 9, eg+ed); H = H*(1-wsp)+np.where(wsp > 0, mied, 0)*wsp
H = np.where(e < 2.4, pl*(1-skok)+H*skok, H); st_ = np.clip(np.hypot(*np.gradient(H0, DX)), 0, 1.5); szum = fbm(H.shape, 3.2, 3)*.13+fbm(H.shape, 1.1, 9)*.05; H = H+ss(1.6, 5, e)*np.minimum(1, e2/6).clip(0, 1)*szum*(.5+st_*1.6)
H = np.where(e < .75, np.minimum(H, pl-.12), H); dr = e < -.3; print('droga względem pomiaru: śr. %.2f m, najwięcej %.2f m' % (np.abs((pl-H0)[dr]).mean(), np.abs((pl-H0)[dr]).max()))
# --- średnia siatka: lidar co 10 m, poza prowincją ogólna mapa z poprawioną wysokością; daleka: ogólna mapa ---
d10 = np.array(Image.open(bz.D+'dtm10.tif'), np.float32); zle = d10 < 100; WX, WZ, RS = 1900., 900., 4800.
p10 = lambda a, c: bz.pik(a, c, 'dtm10')
dem14, dem11 = sampler(14), sampler(11); a = np.arange(int(RS*2/16)+1)*16.; A2, B2 = np.meshgrid(WX-RS+a, WZ-RS+a); G2 = dem14(A2, B2); i, j = p10(A2, B2); dob = distance_transform_edt(~zle); w = map_coordinates(dob.astype(np.float32), [i, j], order=1, mode='constant', cval=0); V = map_coordinates(np.where(zle, 0, d10), [i, j], order=1, mode='nearest')
jest = w > 4; roz = np.where(jest, V-G2, 0); mm = gaussian_filter(jest.astype(float), 12); dl = distance_transform_edt(~jest, return_distances=False, return_indices=True); popr = gaussian_filter((V-G2)[tuple(dl)], 10); popr = np.clip(popr, -40, 40); t = ss(4, 24, w); H2 = V*t+(G2+popr)*(1-t); print('średnia siatka: lidar na %.0f%% obszaru, poprawka mapy ogólnej śr. %.1f m' % (jest.mean()*100, np.abs((V-G2)[jest]).mean()))
a = np.arange(int(54000/90)+1)*90.; A3, B3 = np.meshgrid(-27000+a, -27000+a); H3 = dem11(A3, B3)
br = np.minimum(np.minimum(X-X[0, 0], X[0, -1]-X), np.minimum(Z-Z[0, 0], Z[-1, 0]-Z)); m2 = map_coordinates(H2, [(Z-B2[0, 0])/16, (X-A2[0, 0])/16], order=1); H = np.where(e < 2, H, H*ss(0, 50, br)+m2*(1-ss(0, 50, br)))
np.savez_compressed(OUT+'/teren.npz', H=H.astype(np.float32), H2=H2.astype(np.float32), H3=H3.astype(np.float32), e=(e-.5+.5).astype(np.float32), R=R, th=th, k=k, hw=hw, bank=bank, ap=np.array(ap), org=np.array([x0, z0, DX, A2[0, 0], B2[0, 0], 16, A3[0, 0], B3[0, 0], 90, META, 1.]))
# --- budynki: obrysy z OSM, wysokość z lidaru (dach minus grunt) ---
dsm, _ = bz.raster('dsm'); bud = []; za = 0
for e_ in J:
    if 'building' not in e_.get('tags', {}) or 'geometry' not in e_: continue
    g_ = [xz(p['lat'], p['lon']) for p in e_['geometry']]; c = np.mean(g_[:-1], 0); di, n = tr.query(c)
    if di > 420: continue
    a_, b_ = np.meshgrid(np.linspace(*np.percentile(np.array(g_)[:, 0], [15, 85]), 6), np.linspace(*np.percentile(np.array(g_)[:, 1], [15, 85]), 6)); i, j = bz.pik(a_, b_); h_ = float(np.percentile((map_coordinates(dsm, [i, j], order=1)-map_coordinates(dtm, [i, j], order=1)), 80)); zm = h_ > 2.4; za += zm; bud.append(dict(s=int(n), pkt=[[round(float(q), 1) for q in p] for p in g_], h=round(h_, 1) if zm else 5.))
print('budynków', len(bud), 'z wysokością z lidaru', za)
json.dump(dict(start=START, mury=mury, opor=opor, bud=bud, numery=1), open(OUT+'/dod.json', 'w'))
def cien(H, dx, az=140, el=42): gy, gx = np.gradient(H, dx); n = np.dstack([-gx, np.ones_like(H), -gy]); n /= np.linalg.norm(n, axis=2)[..., None]; a, b = math.radians(az), math.radians(el); return (np.clip(n@np.array([math.sin(a)*math.cos(b), math.sin(b), -math.cos(a)*math.cos(b)]), 0, 1)*235+15).astype(np.uint8)
im = np.dstack([cien(H, DX)]*3); im[e < 0] = [230, 90, 40]; Image.fromarray(im).save(B+'st-bliski.jpg', quality=88); Image.fromarray(cien(H2, 16)).save(B+'st-sredni.jpg')
q = int((x[1400]-x0)/DX), int((z[1400]-z0)/DX); Image.fromarray(im[max(0, q[1]-170):q[1]+170, max(0, q[0]-260):q[0]+260]).resize((1560, 1020)).save(B+'st-detal.jpg', quality=88)
