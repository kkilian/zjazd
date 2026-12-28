# Gavia i Mortirolo, krok 2: las. Gdzie rośnie i jak ciemny, mówi Sentinel-2 (10 m) i granice łąk z OSM; pojedyncze drzewa rozstawia losowanie z zachowaniem odstępów.
# Wynik: build/teren-<id>/las.npz: drzewa [x, z, wysokość, gatunek] (0 świerk, 1 modrzew, 2 buk lub kasztan, 3 krzak), C = zwarcie koron co 1 m, siatki koron do cienia.
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from przelecz_osm import *
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.spatial import cKDTree
from PIL import Image, ImageDraw
ID = sys.argv[1]; B = D+'build/'; OUT = B+f'teren-{ID}/'; T = np.load(OUT+'teren.npz'); x0, z0, dx, x2, z2, d2 = T['org'][:6]; H, H2, e, sn, dw, R = (T[q] for q in ('H', 'H2', 'e', 'sn', 'dw', 'R')); nz, nx = H.shape; E0, N0 = srodek(ID); r = np.random.default_rng(11 if ID == 'gavia' else 12); GAV = ID == 'gavia'
ss = lambda a, b, t: (lambda q: q*q*(3-2*q))(np.clip((t-a)/(b-a), 0, 1))
def fbm(ksz, okr, s, ile=3):
    o = np.zeros(ksz); a = 1
    for k in range(ile): v = gaussian_filter(np.random.default_rng(s+k).normal(0, 1, ksz), okr/2**k, mode='wrap'); o += a*v/v.std(); a *= .5
    return o/1.3
S = np.load(D+f'dane/sentinel/{ID}-20260724.npz'); eS, nS = S['org']; S = {b: gaussian_filter(S[b].astype(np.float32)/1e4, .0) for b in ('B02', 'B03', 'B04', 'B08')}
def s2(b, X, Z, rz=3): return map_coordinates(S[b], [(nS-(N0-Z))/10-.5, (X+E0-eS)/10-.5], order=rz, mode='nearest')
def zwarcie(X, Z): # ile koron nad ziemią, 0..1, z jasności i zieleni
    G, Rr, N = (s2(b, X, Z, 1) for b in ('B03', 'B04', 'B08')); nd = (N-Rr)/(N+Rr+1e-6); lo, hi = (.050, .078) if GAV else (.036, .062); return (1-ss(lo, hi, G))*ss(.55, .72, nd)
def maska(warunek, X, Z, d): # wielokąty OSM na siatce
    im = Image.new('L', X.shape[::-1], 0); dr = ImageDraw.Draw(im)
    for g, p in osm(ID):
        if len(p) > 3 and warunek(g) and g['_rola'] != 'inner': dr.polygon([((a-X[0, 0])/d, (b-Z[0, 0])/d) for a, b in p], fill=255)
    return np.asarray(im)/255.
RB = 260 # las sięga jeszcze tyle poza bliską siatkę, coraz rzadszy
gx, gz = np.meshgrid(np.arange(x0-RB, x0+nx+RB, 2.), np.arange(z0-RB, z0+nz+RB, 2.)); lak = maska(lambda g: g.get('landuse') in ('meadow', 'farmland', 'residential') or g.get('natural') in ('grassland',), gx, gz, 2.); lak = gaussian_filter(lak, 1.2); C2 = zwarcie(gx+fbm(gx.shape, 5, 5)*2.5, gz+fbm(gx.shape, 5, 15)*2.5)
C2 = np.clip(C2*(1-.92*ss(.35, .75, lak))+(0 if GAV else .75)*(1-ss(.1, .4, lak))*(1-C2)*ss(.075, .05, s2('B03', gx, gz, 1)), 0, 1)
wC = lambda x, z: map_coordinates(C2, [(np.asarray(z)-gz[0, 0])/2, (np.asarray(x)-gx[0, 0])/2], order=1, mode='nearest')
# czego las nie zarasta: domy, drogi leśne, ścieżki
pr = []; [pr.append(rowno(p, .7)) for g, p in osm(ID) if len(p) > 1 and ('building' in g or (g.get('highway') and g['highway'] not in ('path', 'footway')))]; pr = np.concatenate(pr); tP = cKDTree(pr); tR = cKDTree(R[:, [0, 2]])
we = lambda M, x, z: map_coordinates(M, [(z-z0)/dx, (x-x0)/dx], order=1, mode='constant', cval=60.)
sz = fbm(gx.shape, 9, 31); wsz = lambda x, z: map_coordinates(sz, [(z-gz[0, 0])/2, (x-gx[0, 0])/2], order=1, mode='nearest')
n = 130000; X = r.uniform(gx[0, 0]+4, gx[0, -1]-4, n); Z = r.uniform(gz[0, 0]+4, gz[-1, 0]-4, n); d = tR.query(np.c_[X, Z])[0]; c = wC(X, Z); ee = we(e, X, Z); ee = np.where(ee > 59, d-3, ee); dp = tP.query(np.c_[X, Z])[0]; ds = we(dw, X, Z)
poza = (X < x0+3) | (X > x0+nx-4) | (Z < z0+3) | (Z > z0+nz-4); od = np.where(d < 75, 3.5 if not GAV else 4.2, np.where(d < 190, 6.0, 7.6)); od = np.where(poza, 9.5, od)*(1.45-.55*c) # odstęp między pniami
p = c**1.3+(.012 if GAV else .006); jest = r.random(n) < p; iglak = wsz(X, Z)+r.normal(0, .55, n)
if GAV: G = s2('B03', X, Z, 1); modrz = (G-.0515)/.009+wsz(X, Z)*.6+r.normal(0, .6, n) > 0; gat = np.where(modrz, 1, 0)
else: alt = map_coordinates(H2, [(Z-z2)/d2, (X-x2)/d2], order=1); gat = np.where(iglak+(alt-1010)/160 > .05, 0, 2); gat = np.where((gat == 0) & (r.random(n) < .10), 1, gat)
wys = {0: (18, 4.5), 1: (17, 3.6), 2: (17.5, 3.4)}; h = np.array([r.normal(*wys[g]) for g in gat]) if GAV else np.array([r.normal(wys[g][0]+(3.5 if g == 0 else 0), wys[g][1]) for g in gat]); h = np.clip(h*(.72+.28*c), 5, 29); mlode = r.random(n) < (.20 if GAV else .14); h = np.where(mlode, h*r.uniform(.22, .55, n), h)
minE = np.where(gat == 2, .95, np.where(h < 9, 1.5, 2.3)) if not GAV else np.where(h < 7, 1.7, 2.9); jest &= (ee > minE) & (dp > 3.2) & (ds > 1.6)
kol = np.argsort(np.where(jest, d+r.uniform(0, 30, n), 1e9)); kol = kol[:jest.sum()]; kom = {}; wyb = []; KM = 6.
for i in kol: # odstępy: pień nie wchodzi w pień
    a, b = int(X[i]//KM), int(Z[i]//KM); q = od[i]*(.62 if mlode[i] else 1); ok = True; z_ = int(np.ceil(q/KM))
    for u in range(a-z_, a+z_+1):
        for v in range(b-z_, b+z_+1):
            for j in kom.get((u, v), ()):
                if (X[i]-X[j])**2+(Z[i]-Z[j])**2 < q*q: ok = False; break
            if not ok: break
        if not ok: break
    if ok: kom.setdefault((a, b), []).append(i); wyb.append(i)
wyb = np.array(wyb); DR = np.c_[X, Z, h, gat][wyb]; dal = poza[wyb] | (d[wyb] > 190); DR[dal & (DR[:, 3] < 3), 2] *= 1.12
# podszyt: brzeg drogi, dziury w koronach, na Gavii kosodrzewina i jałowce na łąkach
m = 60000; s_ = r.uniform(0, len(R)-2, m); i = s_.astype(int); st = r.choice([-1, 1], m); o = T['hw'][i]+.5+(.75 if not GAV else 1.25)+np.abs(r.normal(0, 1, m))**1.5*4.5; kx = R[i, 0]-np.sin(T['th'][i])*st*o; kz = R[i, 2]+np.cos(T['th'][i])*st*o; ck = wC(kx, kz); ek = we(e, kx, kz); wk = r.random(m) < (np.where(ek < 9, .62, .32)*(.25+.75*ck) if not GAV else (.20*ck+.10)); wk &= (ek > (.8 if not GAV else 1.3)) & (tP.query(np.c_[kx, kz])[0] > 2) & (we(dw, kx, kz) > 1.) & (wsz(kx*2, kz*2)+r.normal(0, .6, m) > (-.5 if not GAV else .15)); kx, kz, ek = kx[wk], kz[wk], ek[wk]; hk = np.clip(r.gamma(3., .5, len(kx)) if not GAV else r.gamma(3., .36, len(kx)), .45, 3.4); hk = np.minimum(hk, .55+ek*.75)
q = []; km = {}
for i in range(len(kx)):
    a, b = int(kx[i]//2), int(kz[i]//2); o = .75+hk[i]*.42; ok = all((kx[i]-kx[j])**2+(kz[i]-kz[j])**2 > o*o for u in (a-1, a, a+1) for v in (b-1, b, b+1) for j in km.get((u, v), ()))
    if ok: km.setdefault((a, b), []).append(i); q.append(i)
q = q[:9000 if not GAV else 4500]; DR = np.r_[DR, np.c_[kx[q], kz[q], hk[q], np.full(len(q), 3.)]]
DR = DR.astype(np.float32); print(ID, 'drzew', len(DR), 'gatunki', np.bincount(DR[:, 3].astype(int)), 'do 12 m od asfaltu', int((we(e, DR[:, 0], DR[:, 1]) < 12).sum()), 'najbliżej asfaltu: drzewo %.2f, krzak %.2f' % (we(e, *DR[DR[:, 3] < 3][:, :2].T).min(), we(e, *DR[DR[:, 3] == 3][:, :2].T).min()))
# korony na siatce co 1 m: dół, góra i gęstość, do cienia i do ściółki
DOL, GORA, GES = np.full(H.shape, 1e4, np.float32), np.full(H.shape, -1e4, np.float32), np.zeros(H.shape, np.float32)
PR = {0: (.17, .12), 1: (.17, .22), 2: (.27, .38), 3: (.55, .0)} # promień i dół korony względem wysokości
for a, b, hh, g in DR:
    rk, od_ = PR[int(g)]; rk = rk*hh+.3; i0, i1, j0, j1 = int(b-z0-rk), int(b-z0+rk)+2, int(a-x0-rk), int(a-x0+rk)+2
    if i0 < 0 or j0 < 0 or i1 >= nz or j1 >= nx: continue
    zz, xx = np.mgrid[i0:i1, j0:j1]; q = np.hypot(xx-(a-x0), zz-(b-z0))/rk; m_ = q < 1; y = H[int(round(b-z0)), int(round(a-x0))]
    if g < 2: gr, dl = y+hh*(1-q*(1-od_)), np.full(q.shape, y+hh*od_) # stożek
    else: w = np.sqrt(np.clip(1-q*q, 0, 1)); sr = y+hh*(1+od_)/2; pl = hh*(1-od_)/2; gr, dl = sr+pl*w, sr-pl*w
    s = np.s_[i0:i1, j0:j1]; GORA[s] = np.where(m_, np.maximum(GORA[s], gr), GORA[s]); DOL[s] = np.where(m_, np.minimum(DOL[s], dl), DOL[s]); GES[s] = np.where(m_, np.maximum(GES[s], (.22, .13, .24, .5)[int(g)]), GES[s])
C = gaussian_filter((GES > 0).astype(np.float32), 1.5); igl = np.zeros(H.shape, np.float32); g_ = DR[(DR[:, 3] < 2)]; ii, jj = np.round(g_[:, 1]-z0).astype(int), np.round(g_[:, 0]-x0).astype(int); m_ = (ii > 0) & (jj > 0) & (ii < nz) & (jj < nx); np.add.at(igl, (ii[m_], jj[m_]), 1); li = np.zeros(H.shape, np.float32); g_ = DR[(DR[:, 3] == 2)]; ii, jj = np.round(g_[:, 1]-z0).astype(int), np.round(g_[:, 0]-x0).astype(int); m_ = (ii > 0) & (jj > 0) & (ii < nz) & (jj < nx); np.add.at(li, (ii[m_], jj[m_]), 1); igl, li = gaussian_filter(igl, 4), gaussian_filter(li, 4); IGL = igl/(igl+li+1e-4)
np.savez_compressed(OUT+'las.npz', drzewa=DR, C=C, IGL=IGL.astype(np.float32), DOL=DOL, GORA=GORA, GES=GES, C2=C2.astype(np.float32), corg=np.array([gx[0, 0], gz[0, 0], 2.]))
im = np.zeros(H.shape+(3,), np.uint8); im[...] = (C*160)[..., None]; im[e < 0] = [230, 90, 40]; I = Image.fromarray(im); dr = ImageDraw.Draw(I); [dr.point((a-x0, b-z0), fill=[(60, 255, 90), (190, 255, 60), (255, 190, 60), (90, 200, 255)][int(g)]) for a, b, _, g in DR]; I.save(B+f't-{ID}-las.png')
