# Skleja kafle GUGiK co 1 m: teren (NMT) i korony/dachy (NMPT). Zwraca funkcje po współrzędnych geograficznych.
import glob, os, re, numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates
from pobierz_nmt import pl92
D = os.path.expanduser('~/zjazd/dane/gugik/')
def asc(f):
    b = open(f, 'rb').read(); i = b.index(b'ncols'); g = {}; p = i
    while True:
        k = b.index(b'\n', p); l = b[p:k].split()
        if l[0][:1].isdigit() or l[0][:1] == b'-': break
        g[l[0].decode().lower()] = float(l[1]); p = k+1
    k = b.find(b'\n--wcs', p); v = np.array(b[p:k if k > 0 else None].split(), np.float32); n, m = int(g['nrows']), int(g['ncols']); return v[:n*m].reshape(n, m), g.get('nodata_value')
def mozaika(t):
    f = {tuple(map(int, re.findall(r'-(\d+)-(\d+)\.', q)[0])): q for q in glob.glob(D+t+'-[0-9]*')}; e0, n0 = min(k[0] for k in f), min(k[1] for k in f); e1, n1 = max(k[0] for k in f)+1000, max(k[1] for k in f)+1000
    c = D+t+'.npy'
    if os.path.exists(c) and os.path.getmtime(c) > max(os.path.getmtime(q) for q in f.values()): return np.load(c, mmap_mode='r'), e0, n1
    M = np.full((n1-n0, e1-e0), np.nan, np.float32)
    for (e, n), q in f.items(): a, nd = asc(q) if q.endswith('asc') else (np.array(Image.open(q), np.float32), None); a = np.where((a < 50) | (a > 2600), np.nan, a); M[n1-n-1000:n1-n, e-e0:e-e0+1000] = a[:1000, :1000]
    np.save(c, M); return M, e0, n1
pl92v = np.vectorize(pl92)
def geo(t):
    M, e0, n1 = mozaika(t)
    def f(lat, lon, rzad=1):
        E, N = pl92v(lat, lon); return map_coordinates(M, [n1-N-.5, E-e0-.5], order=rzad, mode='nearest')
    return f
