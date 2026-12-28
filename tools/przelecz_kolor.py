# Gavia i Mortirolo, krok 3: barwa ziemi. Sentinel-2 daje prawdziwe barwy łąk i lasu co 10 m, a drobny rysunek (co 0,5 m) powstaje z rzeźby, koron i przekroju drogi:
# łąka, ściółka pod drzewami, mech, skarpy z ziemi i skały, żwirowe pobocze, rów, potok, drogi leśne. Zapis to czyste albedo (sRGB), bez światła i cienia.
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from przelecz_osm import *
from scipy.ndimage import gaussian_filter, map_coordinates, zoom, distance_transform_edt
from scipy.spatial import cKDTree
from PIL import Image
ID = sys.argv[1]; GAV = ID == 'gavia'; B = D+'build/'; OUT = B+f'teren-{ID}/'; CEL = os.environ.get('CEL', B+'gra/t/'); T = np.load(OUT+'teren.npz'); LS = np.load(OUT+'las.npz'); x0, z0, dx, x2, z2, d2 = T['org'][:6]; H, H2 = T['H'], T['H2']; E0, N0 = srodek(ID); DR = LS['drzewa']
ss = lambda a, b, t: (lambda q: q*q*(3-2*q))(np.clip((t-a)/(b-a), 0, 1))
srgb = lambda v: np.where(v <= .0031308, v*12.92, 1.055*np.clip(v, 1e-6, None)**(1/2.4)-.055)
def fbm(ksz, okr, s, ile=3): # okres w pikselach; duże okresy liczone na rzadszej siatce, bo to samo, a szybciej
    o = np.zeros(ksz, np.float32); a = 1.
    for k in range(ile):
        p = okr/2**k; q = max(1, int(p//3)); m = (ksz[0]//q+3, ksz[1]//q+3); v = gaussian_filter(np.random.default_rng(s*31+k).normal(0, 1, m).astype(np.float32), p/q); v /= v.std()
        if q > 1: i, j = np.meshgrid(np.arange(ksz[0], dtype=np.float32)/q, np.arange(ksz[1], dtype=np.float32)/q, indexing='ij'); v = map_coordinates(v, [i, j], order=1)
        o += a*v[:ksz[0], :ksz[1]]; a *= .55
    return o/1.25
S = np.load(D+f'dane/sentinel/{ID}-20260724.npz'); eS, nS = S['org']; S = {b: S[b].astype(np.float32)/1e4 for b in ('B02', 'B03', 'B04', 'B08')}
s2 = lambda b, X, Z, rz=3: map_coordinates(S[b], [(nS-(N0-Z))/10-.5, (X+E0-eS)/10-.5], order=rz, mode='nearest')
def rgb(X, Z): return np.clip(np.stack([s2(b, X, Z) for b in ('B04', 'B03', 'B02')], -1), .004, .6)
def czysto(C): L = C@np.array([.3, .6, .1]); return np.clip(L[..., None]+(C-L[..., None])*1.22, .003, 1)  # odjęta mgiełka: barwy odrobinę pełniejsze
def zapisz(C, nazwa, q): im = (np.clip(srgb(C), 0, 1)*255).round().astype(np.uint8); Image.fromarray(im).save(CEL+nazwa, quality=q, method=6); print(nazwa, im.shape, os.path.getsize(CEL+nazwa)//1024, 'KB', 'średnie albedo', C.mean((0, 1)).round(3)); return im
# --- szeroko, 5 m ---
R2 = 5.; SX, SZ = [(n-1)*d2 for n in H2.shape[::-1]]; X, Z = np.meshgrid(x2+(np.arange(int(SX/R2))+.5)*R2, z2+(np.arange(int(SZ/R2))+.5)*R2); C = czysto(rgb(X, Z)); nd = (s2('B08', X, Z, 1)-s2('B04', X, Z, 1))/(s2('B08', X, Z, 1)+s2('B04', X, Z, 1)+1e-6); G = s2('B03', X, Z, 1); las = ss(.60, .75, nd)*(1-ss(.045, .075, G)); kor = fbm(X.shape, 1.1, 5, 1)*.6+fbm(X.shape, 2.4, 6, 2)*.5; C = C*np.exp(las*kor*.34-.05*las+(1-las)*.09*kor)[..., None]; I2 = zapisz(C.astype(np.float32), ID+'-szeroko.webp', 62)
# --- blisko, 0,5 m ---
P = .5; sx, sz_ = (H.shape[1]-1)*dx, (H.shape[0]-1)*dx; nx, nz = int(sx/P), int(sz_/P); X, Z = np.meshgrid(x0+(np.arange(nx)+.5)*P, z0+(np.arange(nz)+.5)*P); K = (nz, nx); pr = lambda M, rz=1: map_coordinates(M.astype(np.float32), [(Z-z0)/dx, (X-x0)/dx], order=rz, mode='nearest')
e, dw = pr(T['e']), pr(T['dw']); hg = gaussian_filter(H, .7); gy, gx = np.gradient(hg, dx); st = pr(np.hypot(gx, gy)); wyp = pr(gaussian_filter(H, 5)-gaussian_filter(H, 1.2)); C_ = pr(LS['C']); IGL = pr(LS['IGL'])
f = {n: fbm(K, okr/P, i+7, ile) for i, (n, okr, ile) in enumerate((('w', 26, 3), ('m', 7, 3), ('d', 2., 3), ('z', .5, 1), ('m2', 5, 3), ('d2', 1.6, 2)))}
col = lambda *v: np.array(v, np.float32); mix = lambda a, b, t: a*(1-t[..., None])+b*t[..., None]
# łąka: barwa z satelity z miejsc bez koron, rozciągnięta pod drzewa
s2C = czysto(rgb(X[::4, ::4], Z[::4, ::4])); w = (1-ss(.02, .22, map_coordinates(LS['C2'], [(Z[::4, ::4]-LS['corg'][1])/2, (X[::4, ::4]-LS['corg'][0])/2], order=1, mode='nearest')))*ss(3.5, 12, e[::4, ::4])+1e-4; wzor = col(.082, .104, .036) if GAV else col(.090, .112, .036); q = sum(gaussian_filter(w, s_)*a for s_, a in ((3, 1.), (14, .12))); L = np.stack([sum(gaussian_filter(s2C[..., c]*w, s_)*a for s_, a in ((3, 1.), (14, .12))) for c in range(3)], -1)+wzor*.003; L = L/(q+.003)[..., None]; L = np.stack([map_coordinates(L[..., c], [(np.arange(nz)[:, None]*np.ones(nx))/4, (np.ones(nz)[:, None]*np.arange(nx))/4], order=1, mode='nearest') for c in range(3)], -1).astype(np.float32)
lu = L@col(.3, .6, .1); lw = float(wzor@col(.3, .6, .1)); lu2 = np.clip(lw*(lu/lw)**.55, lw*.72, lw*1.6); L = (L/lu[..., None]*.45+wzor/lw*.55)*lu2[..., None] # piksel satelity miesza polanę z cieniem lasu: jasność i odcień ściągnięte do prawdziwej łąki
laka = L*np.exp(.10*f['w']+.13*f['m']+.15*f['d']+.10*f['z'])[..., None]; laka = mix(laka, laka*col(1.24, 1.10, .95), ss(.2, 1.5, f['m2']+.4*f['d'])*.55); laka = mix(laka, laka*col(.68, .84, .72), ss(.5, 1.7, f['m']-.5*f['m2'])*.7)   # wyschnięte i soczyste łaty, kępy
# ściółka: igły pod świerkami, liście pod bukiem i kasztanem, mech i zioła, w prześwitach trawa
igly = col(.088, .062, .040)*np.exp(.18*f['m']+.22*f['d2']+.16*f['z'])[..., None]; liscie = col(.128, .090, .056)*np.exp(.14*f['m2']+.26*f['d2']+.26*f['z'])[..., None]; mech = col(.046, .064, .018)*np.exp(.2*f['d']+.12*f['z'])[..., None]; ziola = col(.050, .088, .026)*np.exp(.24*f['d']+.2*f['z'])[..., None]
sc = mix(liscie, igly, ss(.25, .75, IGL+.18*f['m'])); sc = mix(sc, mech, ss(.1, 1.0, f['m2']+.35*f['d'])*(.62 if GAV else .5)); sc = mix(sc, ziola, ss(.25, 1.1, -f['m']+.4*f['d2']+(.55 if GAV else .15))*(.75 if GAV else .6))
zw = ss(.12, .75, gaussian_filter(C_, 2.5)+.10*f['m']); zw = zw*(.80 if GAV else 1.); ziem = mix(laka, sc, zw)
# skała i goła ziemia na stromym
skala = col(.150, .145, .135)*np.exp(.22*f['m2']+.28*f['d2']+.12*f['z'])[..., None]; skala = mix(skala, col(.085, .085, .070), ss(.3, 1.4, f['d'])*.7); gleba = col(.118, .086, .056)*np.exp(.16*f['d']+.22*f['z'])[..., None]
stR = ss(.98, 1.45, st+.20*f['m2']+.16*f['d']+.10*f['m']); trs = mix(laka*col(.88, .95, .85), ziola, ss(-.2, 1.0, f['m2'])*.6) # na skarpach trawa i zioła, goła ziemia tylko w wyrwach, skała tam, gdzie najstromiej
sk_ = ss(.55, .85, st+.10*f['m'])*ss(24, 9, e); ziem = mix(ziem, trs, sk_*(.75 if GAV else .5)*ss(-.9, .5, f['m']+.4*f['d'])); ziem = mix(ziem, gleba, ss(.62, .95, st+.10*f['d2'])*ss(.35, 1.3, f['m']*.8-f['m2']*.5+.4*f['d'])*(1-stR)*.75*ss(18, 7, e)); ziem = mix(ziem, skala, stR*ss(-1.1, .2, f['m2']+.5*f['m']))
glazy = ss(1.9, 2.3, f['m']*.6+f['d']*.9); ziem = mix(ziem, skala*1.08, glazy*ss(3, 6, e)*(.8 if GAV else .5))
# pobocze: żwir przy asfalcie, wydeptany pas z trawą, rów
zwir = col(.175, .160, .138)*np.exp(.16*f['d2']+.24*f['z'])[..., None]; tr = np.clip(laka*col(.92, .95, .9), 0, 1); pob = mix(zwir, tr, ss(.35, 1.25, e*.55+.42*f['d']+.22*f['d2'])); 
if not GAV: pob = mix(pob, liscie, ss(.2, 1.3, f['m2']+.5*f['d2'])*.55*ss(.3, 1.2, e)); pob = mix(pob, ziola, ss(.3, 1.2, f['m'])*.5*ss(.8, 1.8, e))
ziem = mix(pob, ziem, ss(1.0, 2.6, e+.35*f['d'])); ziem = mix(ziem, ziem*.72, np.exp(-((e-1.2)/.4)**2)*ss(-.6, .8, f['m'])*.8)
# potok: kamienie, w środku woda; drogi leśne: dwie koleiny
ziem = mix(ziem, col(.165, .160, .148)*np.exp(.35*f['d2']+.2*f['z'])[..., None], ss(2.6, 1.2, dw+.5*f['d'])*ss(.8, 2, e)); ziem = mix(ziem, col(.045, .052, .050), ss(.8, .45, dw+.22*f['d2'])*ss(.8, 2, e)*.85)
tor = [rowno(p, .5) for g, p in osm(ID) if len(p) > 1 and g.get('highway') in ('track', 'service', 'residential', 'path', 'unclassified') and g.get('ref') is None and 'Mortirolo' not in g.get('name', '')]; szer = [1.15 if g.get('highway') != 'path' else .3 for g, p in osm(ID) if len(p) > 1 and g.get('highway') in ('track', 'service', 'residential', 'path', 'unclassified') and g.get('ref') is None and 'Mortirolo' not in g.get('name', '')]
pt = np.concatenate(tor); ps = np.concatenate([np.full(len(a), b) for a, b in zip(tor, szer)]); m = (pt[:, 0] > x0) & (pt[:, 0] < x0+sx) & (pt[:, 1] > z0) & (pt[:, 1] < z0+sz_); pt, ps = pt[m], ps[m]
if len(pt): dt, it = cKDTree(pt).query(np.c_[X.ravel(), Z.ravel()], distance_upper_bound=5, workers=4); it = np.minimum(it, len(pt)-1); dt = np.where(np.isfinite(dt), dt, 9).reshape(K); ps = ps[it].reshape(K); kl = ss(.75, .25, np.abs(dt-ps*.75)+.14*f['d']); ziem = mix(ziem, col(.165, .145, .115)*np.exp(.2*f['d2']+.2*f['z'])[..., None], kl*ss(1, 2.5, e)*.85)
bu = json.load(open(OUT+'dod.json'))['bud']; pb = np.concatenate([rowno(np.array(b['pkt']), 1.) for b in bu]) if bu else np.zeros((0, 2))
if len(pb): db = cKDTree(pb).query(np.c_[X.ravel(), Z.ravel()], distance_upper_bound=7)[0]; db = np.where(np.isfinite(db), db, 9).reshape(K); ziem = mix(ziem, col(.150, .132, .105)*np.exp(.2*f['d'])[..., None], ss(3.2, .6, db+.7*f['d'])*.7)
i = distance_transform_edt(e < .2, return_distances=False, return_indices=True); ziem = ziem[tuple(i)]; I1 = zapisz(np.clip(ziem, .012, .5).astype(np.float32), ID+'-blisko.webp', int(os.environ.get('Q', 66)))
json.dump(dict(ort=[[float(x0), float(z0), float(nx*P), float(nz*P)], [float(x2), float(z2), float(int(SX/R2)*R2), float(int(SZ/R2)*R2)]]), open(OUT+'kolor.json', 'w'))
Image.fromarray(I1).resize((nx//2, nz//2)).save(B+f't-{ID}-blisko.jpg', quality=90); Image.fromarray(I2).resize((960, 960)).save(B+f't-{ID}-szeroko.jpg', quality=90)
