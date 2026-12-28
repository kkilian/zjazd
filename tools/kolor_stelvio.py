# Stelvio 1:1, krok 3: kolor ziemi ze zdjęcia lotniczego (Bolzano 2023, 20 cm). Blisko 0,75 m na piksel, szeroko 5 m. Droga, murki i cienie zdjęte.
# TRASA=ucieczka: to samo, a po stronie Bormio zdjęcia swisstopo (blisko co 20 cm, szeroko co 2 m), dopasowane barwą na wspólnym kawałku.
import os, sys, glob, json, math, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); os.environ.setdefault('TRASA', 'stelvio'); import bz; from droga import K, TRASA; UC = TRASA == 'ucieczka'
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter, uniform_filter, distance_transform_edt, label, binary_dilation
B = os.path.expanduser('~/zjazd/build/'); CEL = os.environ.get('CEL', B+'gra/t/'); T = np.load(B+K['teren']+'/teren.npz'); x0, z0, dx, x2, z2, d2 = T['org'][:6]; H, H2, e = T['H'], T['H2'], T['e']
lin = lambda v: np.where(v <= .04045, v/12.92, ((v+.055)/1.055)**2.4); srgb = lambda v: np.where(v <= .0031308, v*12.92, 1.055*np.clip(v, 1e-6, None)**(1/2.4)-.055)
def pobr(I, r, k): return np.stack([map_coordinates(I[..., c], [r, k], order=1, mode='nearest') for c in range(3)], -1)
# szerokie zdjęcie 5 m
W = np.full((2200, 1800, 3), 255, np.uint8)
for f in glob.glob(bz.D+'szer-*.jpg'): E, N = map(int, f[:-4].split('-')[1:]); W[(5158600-N-2750)//5:(5158600-N)//5, (E-610545)//5:(E-610545)//5+600] = np.asarray(Image.open(f).convert('RGB'))
bi = W.min(2) >= 252; lb, n = label(bi); ile = np.bincount(lb.ravel()); bi = bi & (ile[lb] > 4000); bi = binary_dilation(bi, iterations=4); Wl = lin(W/255.).astype(np.float32); print('szerokie: poza prowincją %.0f%%' % (bi.mean()*100))
def szer(x, z): E, N = bz.en(x, z); r, k = (5158600-N)/5-.5, (E-610545)/5-.5; ok = map_coordinates((~bi).astype(np.float32), [r, k], order=1, mode='constant', cval=0); return pobr(Wl, r, k), ok
def normalne(h, d): gy, gx = np.gradient(gaussian_filter(h, 1.2), d); n = np.dstack([-gx, np.ones_like(h), -gy]); return n/np.linalg.norm(n, axis=2)[..., None]
# skąd świeciło słońce na zdjęciu
R2 = 5.; SX, SZ = [(n-1)*d2 for n in H2.shape[::-1]]; X, Z = np.meshgrid(x2+(np.arange(int(SX/R2))+.5)*R2, z2+(np.arange(int(SZ/R2))+.5)*R2); C2, ok2 = szer(X, Z); hh = map_coordinates(H2, [(Z-z2)/d2, (X-x2)/d2], order=1, mode='nearest'); n2 = normalne(hh, R2); lum = C2@np.array([.3, .6, .1])
def slonce(n2, lum, ok2):
    m = (ok2 > .99) & (np.random.default_rng(1).random(lum.shape) < .06); best = []
    for az in range(90, 271, 6):
        for el in range(24, 67, 6):
            a, b = math.radians(az), math.radians(el); s = np.clip(n2[m]@np.array([math.sin(a)*math.cos(b), math.sin(b), -math.cos(a)*math.cos(b)]), 0, 1); best.append((np.corrcoef(s, lum[m])[0, 1], az, el))
    best.sort(reverse=True); AZ, EL = best[0][1:]; print('słońce na zdjęciu: azymut %d, wysokość %d, zgodność %.2f' % (AZ, EL, best[0][0]), best[1:3])
    a, b = math.radians(AZ), math.radians(EL); return AZ, EL, np.array([math.sin(a)*math.cos(b), math.sin(b), -math.cos(a)*math.cos(b)])
AZ, EL, SUN = slonce(n2, lum, ok2)
def zdejmij(C, n, ok, d, SUN=SUN):
    """Zdjęcie ma już w sobie słońce i cień. Gra liczy je sama, więc tu wyrównuję: częściowo według rzeźby, częściowo według jasności okolicy."""
    s = np.clip(n@SUN, 0, 1); C = C/((.30+.70*s/SUN[1])**.55)[..., None]; L = C@np.array([.3, .6, .1]); w = np.maximum(gaussian_filter(ok, 90/d), 1e-3); lo = gaussian_filter(L*ok, 90/d)/w; sr = float(L[ok > .9].mean()); mn = gaussian_filter(L, 3/d)
    cien = np.clip((.55*sr-mn)/(.40*sr), 0, 1); nieb = np.clip((C[..., 2]/np.maximum(C[..., 0], 1e-3)-1.02)/.35, 0, 1)*np.maximum(np.clip(cien*1.5, 0, 1), .35); C = C*(1-nieb[..., None])+(L[..., None]*np.array([1.02, 1., .97]))*nieb[..., None]; return C*np.clip((sr/np.maximum(lo, 1e-3)), .4, 3)[..., None]**.35*(1+1.6*cien)[..., None], sr
def rozjasnij(C, ok, d): # głęboki cień na zdjęciu (skały, budynki) robi z powietrza czarną plamę: podnoszę go do połowy jasności okolicy
    L = C@np.array([.3, .6, .1]); w = np.maximum(gaussian_filter(ok, 25/d), 1e-3); oto = gaussian_filter(L*ok, 25/d)/w; mn = gaussian_filter(L, 1.2/d); g = np.clip(.62*oto/np.maximum(mn, 1e-3), 1, 5)**.9; k = np.clip((g-1)/1.5, 0, 1)[..., None]*.6; return (C*(1-k)+L[..., None]*np.array([1.03, 1., .93])*k)*g[..., None]
def zapisz(C, ok, nazwa, q):
    i = distance_transform_edt(ok < .5, return_distances=False, return_indices=True); C = C[tuple(i)] if (ok < .5).any() else C; im = (np.clip(srgb(C), 0, 1)*255).round().astype(np.uint8); im = np.dstack([im, (np.clip(ok, 0, 1)*255).astype(np.uint8)]); Image.fromarray(im).save(CEL+nazwa, quality=q, method=6, alpha_quality=60); print(nazwa, im.shape, os.path.getsize(CEL+nazwa)//1024, 'KB')
os.makedirs(CEL, exist_ok=True); C2, s2 = zdejmij(C2, n2, ok2, R2)
if UC:
    import ch
    def chszer(x, z):
        c = np.zeros(x.shape+(3,), np.float32); w = np.zeros(x.shape, np.float32)
        for a in (-1.5, 0, 1.5):
            for b in (-1.5, 0, 1.5): v = ch.orto(x+a, z+b, ch._F2); q = np.isfinite(v[..., 0]); c += np.where(q[..., None], lin(np.nan_to_num(v)/255.), 0); w += q
        return (c/np.maximum(w, 1)[..., None]).astype(np.float32), (w > 8.5).astype(np.float32)
    CC, okC = chszer(X, Z); _, _, SUNC = slonce(n2, CC@np.array([.3, .6, .1]), okC); CC, _ = zdejmij(CC, n2, okC, R2, SUNC)
    w = (okC > .5) & (ok2 > .99); PASUJ = np.array([np.median(C2[w][:, c])/np.median(CC[w][:, c]) for c in range(3)]); print('wspólny obszar zdjęć %.0f ha, mnożniki barwy swisstopo → Bolzano' % (w.sum()*R2**2/1e4), PASUJ.round(2)); CC = CC*PASUJ
    q = np.clip(distance_transform_edt(ok2 > .5)*R2/150, 0, 1)*(ok2 > .5); C2 = C2*q[..., None]+CC*(1-q)[..., None]; ok2 = np.where(okC > .5, 1, ok2*q); ok2 = np.minimum(ok2, np.clip(distance_transform_edt(ok2 > .5)*R2/60, 0, 1))
    C2 = rozjasnij(C2.astype(np.float32), ok2.astype(np.float32), R2)
zapisz(C2, ok2, TRASA+'-szeroko.webp', 72)
# blisko: kafle 20 cm rozmyte do 0,8 m
D = .75; sx, sz_ = (H.shape[1]-1)*dx, (H.shape[0]-1)*dx; nx, nz = int(round(sx/D)), int(round(sz_/D)); X, Z = np.meshgrid(x0+(np.arange(nx)+.5)*sx/nx, z0+(np.arange(nz)+.5)*sz_/nz); C = np.zeros((nz, nx, 3), np.float32); jest = np.zeros((nz, nx), np.float32); E, N = bz.en(X, Z)
for f in sorted(glob.glob(bz.D+'orto-*.jpg')):
    a_, b_ = map(int, f[:-4].split('-')[1:]); m = (E >= a_) & (E < a_+400) & (N >= b_) & (N < b_+400)
    if not m.any(): continue
    I = np.asarray(Image.open(f).convert('RGB')); pusty = uniform_filter((I.min(2) >= 253).astype(np.float32), 41) > .97; I = lin(I/255.).astype(np.float32); I = np.stack([uniform_filter(I[..., c], 4) for c in range(3)], -1); r, k = (b_+400-N[m])*5-.5, (E[m]-a_)*5-.5; C[m] = pobr(I, r, k); jest[m] = 1-map_coordinates(pusty.astype(np.float32), [r, k], order=0, mode='nearest')
S, okS = szer(X, Z); d_ = distance_transform_edt(jest > .5)*D; w = np.clip(d_/25, 0, 1); C = C*w[..., None]+S*(1-w[..., None]); ok = np.maximum(w, okS); print('blisko: zdjęcie 20 cm na %.0f%% obszaru, szerokie na %.0f%%' % ((jest > .5).mean()*100, (ok > .5).mean()*100))
if UC: # podjazd: zdjęcie swisstopo z własnym słońcem, zszyte ze zdjęciem Bolzano tam, gdzie zmieniają się dane rzeźby
    from scipy.ndimage import uniform_filter as uf; CC = np.zeros_like(C); okC = np.zeros((nz, nx), np.float32); EE, NN = ch.en(X, Z, ch.PF)
    for kf in sorted(ch._F[0]):
        m = (EE >= kf[0]*1000) & (EE < kf[0]*1000+1000) & (NN >= kf[1]*1000) & (NN < kf[1]*1000+1000)
        if m.any(): I = ch._daj(ch._F, kf); r, k = ((kf[1]*1000+1000-NN[m])*5-.5, (EE[m]-kf[0]*1000)*5-.5); CC[m] = np.stack([lin(map_coordinates(uf(I[..., c], 4), [r, k], order=1, mode='nearest', output=np.float32)/255.) for c in range(3)], -1); okC[m] = 1; ch.pusc()
    wd = map_coordinates(T['wS'], [(Z-z0)/dx, (X-x0)/dx], order=1).astype(np.float32); wd = np.where(okC > .5, wd, 1)
ee = map_coordinates(e, [(Z-z0)/dx, (X-x0)/dx], order=1); mask = ee < 1.3; i = distance_transform_edt(mask, return_distances=False, return_indices=True); F = C[tuple(i)]; F = np.stack([gaussian_filter(F[..., c], 2) for c in range(3)], -1); C = np.where(mask[..., None], F, C)
if UC: F = CC[tuple(i)]; F = np.stack([gaussian_filter(F[..., c], 2) for c in range(3)], -1); CC = np.where(mask[..., None], F, CC)
hh = map_coordinates(H, [(Z-z0)/dx, (X-x0)/dx], order=1); C, s1 = zdejmij(C, normalne(hh, D), ok, D); C = C*(s2/s1)**.0
if UC:
    CC, _ = zdejmij(CC, normalne(hh, D), okC, D, SUNC); v = (jest > .5) & (okC > .5) & (ee > 4); g = np.array([np.median(C[v][:, c])/np.median(CC[v][:, c]) for c in range(3)]); print('blisko: wspólny obszar %.0f ha, mnożniki barwy' % (v.sum()*D**2/1e4), g.round(2)); C = C*wd[..., None]+CC*g*(1-wd)[..., None]; ok = np.maximum(ok*wd, okC); C = rozjasnij(C.astype(np.float32), ok.astype(np.float32), D)
zapisz(C, ok, TRASA+'-blisko.webp', 70); print('średnia jasność blisko %.3f, szeroko %.3f' % (s1, s2))
json.dump(dict(ort=[[float(x0), float(z0), sx, sz_], [float(x2), float(z2), float(int(SX/R2)*R2), float(int(SZ/R2)*R2)]], slonce=[AZ, EL]), open(B+K['teren']+'/kolor.json', 'w'))
for n, w in (('blisko', 1760), ('szeroko', 900)): im = Image.open(CEL+f'{TRASA}-{n}.webp').convert('RGB'); im.resize((w, round(w*im.height/im.width))).save(B+('ucieczka/' if UC else '')+f'kolor-{n}.jpg', quality=88)
