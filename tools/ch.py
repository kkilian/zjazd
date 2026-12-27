# Dane swisstopo dla przełęczy Stelvio od strony Bormio: swissALTI3D 0,5 m (2023) i SWISSIMAGE 10 cm (2025), po współrzędnych gry x, z (skala 1).
import os, glob, re, numpy as np, rasterio
from rasterio.enums import Resampling
from pyproj import Transformer
from scipy.ndimage import map_coordinates
from droga import LAT0, LON0, MX, MZ
D = os.path.expanduser('~/zjazd/dane/swisstopo/'); T_ = Transformer.from_crs(4326, 2056, always_xy=True); O_ = Transformer.from_crs(2056, 4326, always_xy=True)
# x, z → LV95: na 6 km wystarczy wielomian 2 stopnia (błąd w milimetrach)
A_ = lambda x, z: np.stack([np.ones_like(x), x, z, x*x, x*z, z*z], -1); gx, gz = [q.ravel() for q in np.meshgrid(np.linspace(-5000, 800, 12), np.linspace(-4200, 2000, 12))]; V = np.array(T_.transform(LON0+gx/MX, LAT0-gz/MZ)).T
C_ = np.linalg.lstsq(A_(gx/1000, gz/1000), V, rcond=None)[0]; BLAD = np.abs(A_(gx/1000, gz/1000)@C_-V).max()
# Poprawki do układu danych z Bolzano (tools/zgodnosc_ch.py mierzy je na wspólnym kawałku zbocza i drogi)
DH, PH, PF = .14, (.2, .1), (.2, .1)   # wysokość; przesunięcie wysokości i zdjęcia: o tyle (m, na wschód i na południe) leży ten sam punkt w danych szwajcarskich
def en(x, z, p=(0., 0.)): a = A_((np.asarray(x, float)+p[0])/1000, (np.asarray(z, float)+p[1])/1000)@C_; return a[..., 0], a[..., 1]
def xz_(e, n): lo, la = O_.transform(e, n); return (np.asarray(lo)-LON0)*MX, -(np.asarray(la)-LAT0)*MZ
def _kafle(wz, krok, ile):
    K = {}
    for f in glob.glob(D+wz):
        a, b = map(int, re.search(r'_(\d{4})-(\d{4})_', f).groups()); K[a, b] = [f, None]
    return K, krok, ile
_W, _F = _kafle('swissalti3d_*.tif', .5, 2000), _kafle('swissimage-dop10_*.tif', .2, 5000); _S = _kafle('swisssurface3d-raster_*.tif', .5, 2000); _W2, _F2 = _kafle('2m/swissalti3d_*.tif', 2., 500), _kafle('2m/swissimage-dop10_*.tif', 2., 500)   # dalej od drogi co 2 m
def _daj(Z, k):
    K, _, ile = Z
    if K[k][1] is None:
        with rasterio.open(K[k][0]) as r: a = r.read(out_shape=(r.count, ile, ile), resampling=Resampling.average) if ile != r.width else r.read()
        K[k][1] = a[0].astype(np.float32) if len(a) == 1 else a[:3].transpose(1, 2, 0)
    return K[k][1]
def pusc(): 
    for Z in (_W, _F, _S, _W2, _F2):
        for v in Z[0].values(): v[1] = None
def wys(x, z, p=None, Z=_W):
    """Wysokość w metrach (już w układzie Bolzano), poza kaflami NaN. Interpolacja dwuliniowa, także przez szew kafli."""
    e, n = en(x, z, PH if p is None else p); K, d, ile = Z; c, r = np.atleast_1d(e/d-.5), np.atleast_1d(n/d-.5); o = np.zeros(c.shape); w = np.zeros(c.shape)
    c0, r0 = np.floor(c).astype(int), np.floor(r).astype(int); fc, fr = c-c0, r-r0
    for i, j, q in ((0, 0, (1-fc)*(1-fr)), (1, 0, fc*(1-fr)), (0, 1, (1-fc)*fr), (1, 1, fc*fr)):
        C, R = c0+i, r0+j; ke, kn = C//ile, R//ile
        for a, b in {(int(u), int(v)) for u, v in zip(ke.ravel(), kn.ravel())}:
            if (a, b) not in K: continue
            m = (ke == a) & (kn == b); h = _daj(Z, (a, b))[ile-1-(R[m]-b*ile), C[m]-a*ile]; ok = h > 0; o[m] += np.where(ok, h, 0)*q[m]; w[m] += ok*q[m]
    return np.where(w > .999, o/np.maximum(w, 1e-6)+DH, np.nan).reshape(np.shape(e))
def orto(x, z, Z=_F):
    """Kolor 0..255 (…,3) co 20 cm (albo 2 m), poza kaflami NaN."""
    K, d, ile = Z
    e, n = en(x, z, PF); r = np.full(np.shape(e)+(3,), np.nan, np.float32); ke, kn = np.floor(e/1000).astype(int), np.floor(n/1000).astype(int)
    for a, b in {(int(u), int(v)) for u, v in zip(np.ravel(ke), np.ravel(kn))}:
        if (a, b) not in K: continue
        m = (ke == a) & (kn == b); r[m] = _daj(Z, (a, b))[np.clip(((b*1000+1000-n[m])/d).astype(int), 0, ile-1), np.clip(((e[m]-a*1000)/d).astype(int), 0, ile-1)]
    return r
