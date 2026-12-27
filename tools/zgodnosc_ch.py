# Mierzy, o ile dane swisstopo różnią się od danych Bolzano na wspólnym kawałku: w pionie, w poziomie z rzeźby i w poziomie ze zdjęcia.
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); os.environ['TRASA'] = 'stelvio'; import bz, ch
from scipy.ndimage import gaussian_filter, map_coordinates, gaussian_filter1d
from scipy.optimize import least_squares
print('błąd przeliczenia współrzędnych: %.4f m' % ch.BLAD); ch.DH, ch.PH, ch.PF = 0., (0., 0.), (0., 0.)
dtm, brak = bz.raster('dtm'); B = os.path.expanduser('~/zjazd/build/'); R = np.load(B+'teren/teren.npz')['R']
X, Z = np.meshgrid(np.arange(-1300, -300, 2.5), np.arange(-300, 1200, 2.5)); i, j = bz.pik(X, Z); hb = map_coordinates(dtm, [i, j], order=1, mode='nearest'); jest = map_coordinates((~brak).astype(float), [i, j], order=1, cval=0) > .999
hc = ch.wys(X, Z); ok = jest & np.isfinite(hc); print('wspólny obszar: %.0f ha' % (ok.sum()*2.5**2/1e4)); D = 2.5
hc0 = np.where(np.isfinite(hc), hc, hb); hs = gaussian_filter(hc0, 1.0); gz, gx = np.gradient(hs, D); d = hb-hc; st = np.hypot(gx, gz); m = ok & (np.abs(d) < 6)
# pion i poziom razem: hb(x) = hc(x+p)+DH, liniowo po p (Nuth i Kääb)
def dopas(m):
    p = np.zeros(3)
    for it in range(12):
        h = ch.wys(X, Z, (p[0], p[1])); r = hb-h-p[2]; q = m & np.isfinite(h) & (np.abs(r-np.nanmedian(r[m])) < 2.5*max(.25, 1.48*np.nanmedian(np.abs(r[m]-np.nanmedian(r[m]))))); A = np.c_[gx[q], gz[q], np.ones(q.sum())]; dp = np.linalg.lstsq(A, r[q], rcond=None)[0]; p += dp
        if np.abs(dp).max() < 1e-3: break
    return p, r[q].std(), np.median(np.abs(r[q])), q.sum()
for nazwa, mm in (('całość', m), ('stok 10..35 st.', m & (st > .18) & (st < .7)), ('północ', m & (Z < 450)), ('południe', m & (Z >= 450)), ('wschód', m & (X > -1000)), ('zachód', m & (X <= -1000))):
    if mm.sum() > 500: p, s, med, n = dopas(mm); print('rzeźba, %s: poziomo %.2f m na wschód, %.2f m na południe, pion %.2f m, rozrzut po poprawce %.2f m, mediana %.2f (%d pkt)' % (nazwa, *p, s, med, n))
# zdjęcia: korelacja kawałków 40 m wzdłuż drogi zjazdu
def lum(f, x, z): c = f(x, z); return c.mean(-1)
w = []
for s in range(30, 1500, 30):
    x, z = R[s, 0], R[s, 2]; a = np.arange(-20, 20, .2); XX, ZZ = np.meshgrid(x+a, z+a); A = lum(bz.orto, XX, ZZ); C = lum(ch.orto, XX, ZZ)
    if not (np.isfinite(A).all() and np.isfinite(C).all()): continue
    f = lambda v: (lambda q: (q-q.mean())/q.std())(np.hypot(*np.gradient(gaussian_filter(v, 1.2)))); A, C = f(A)*np.hanning(200)[:, None]*np.hanning(200), f(C)*np.hanning(200)[:, None]*np.hanning(200)
    k = np.fft.fftshift(np.fft.irfft2(np.conj(np.fft.rfft2(A))*np.fft.rfft2(C), A.shape)); k = k[75:126, 75:126]; q = np.unravel_index(k.argmax(), k.shape); w.append((s, (q[1]-25)*.2, (q[0]-25)*.2, (k.max()-k.mean())/k.std()))
w = np.array(w); d_ = w[w[:, 3] > np.percentile(w[:, 3], 40)]; print('zdjęcia:', len(w), 'okien; mediana przesunięcia %.2f m na wschód, %.2f m na południe; ćwiartki wsch. %s, płd. %s' % (*np.median(d_[:, 1:3], 0), np.percentile(d_[:, 1], [25, 75]).round(2), np.percentile(d_[:, 2], [25, 75]).round(2))); print([(int(a), round(b, 1), round(c, 1), round(e, 1)) for a, b, c, e in w])
# wysokość samej drogi
O = np.array([[r[0], r[2]] for r in R[40:1600]]); a = ch.wys(O[:, 0], O[:, 1], tuple(p[:2]*0)); i, j = bz.pik(O[:, 0], O[:, 1]); b = map_coordinates(dtm, [i, j], order=1); q = np.isfinite(a); print('droga zjazdu, wspólne %d m: Bolzano minus swisstopo: mediana %.2f m, ćwiartki %s' % (q.sum(), np.median((b-a)[q]), np.percentile((b-a)[q], [25, 75]).round(2)))
