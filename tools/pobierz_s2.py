# Zdjęcie satelitarne Sentinel-2 L2A (Copernicus, 10 m) obu przełęczy: tylko okno wokół granego kawałka, prosto z COG na AWS (earth-search).
import os, sys, numpy as np, rasterio
from rasterio.windows import from_bounds
sys.path.insert(0, os.path.dirname(__file__)); from utm import utm32
C = os.path.expanduser('~/zjazd/dane/sentinel/'); os.makedirs(C, exist_ok=True); os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', GDAL_HTTP_USERAGENT='terrain-fetch/1.0', GDAL_HTTP_MAX_RETRY='4')
SR = {'gavia': (46.318, 10.495, 'PS'), 'mortirolo': (46.2555, 10.2800, 'NS')}; DNI = ['2026/7/S2B_32T%s_20260724_0_L2A']; BOK = 9000
if __name__ == '__main__':
    for n, (la, lo, k) in SR.items():
        E, N = (float(v) for v in utm32(la, lo)); E, N = round(E/20)*20, round(N/20)*20
        for d in DNI:
            u = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/32/T/'+k+'/'+d % k; o = {}
            for b in ('B02', 'B03', 'B04', 'B08', 'B11', 'SCL'):
                with rasterio.open(f'{u}/{b}.tif') as f: o[b] = f.read(1, window=from_bounds(E-BOK, N-BOK, E+BOK, N+BOK, f.transform)); print(n, b, o[b].shape, np.percentile(o[b], [2, 50, 98]), f.crs, flush=True)
            np.savez_compressed(C+f'{n}-{d.split("_")[-3]}.npz', org=np.array([E-BOK, N+BOK]), **o)
