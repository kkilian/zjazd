# Wysokości: AWS Terrain Tiles (terrarium). Bliski teren z14, daleki z11.
import math, os, sys, urllib.request, concurrent.futures as cf
def tile(lat, lon, z):
    n = 2**z
    return ((lon+180)/360*n, (1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n)
TR = os.environ.get('TRASA'); ROW = TR == 'rownica'
JOBS = {14: (49.660, 18.775, 49.766, 18.915), 11: (49.49, 18.50, 49.93, 19.19)} if ROW else {14: (46.480, 10.390, 46.585, 10.560), 11: (46.288, 10.115, 46.778, 10.825)} if TR == 'ucieczka' else {14: (46.480, 10.430, 46.570, 10.560), 11: (46.288, 10.115, 46.778, 10.825)}
out = os.path.expanduser('~/zjazd/dane/dem'+('-rownica' if ROW else '-ucieczka' if TR == 'ucieczka' else '')); os.makedirs(out, exist_ok=True)
def get(j):
    z, x, y = j
    p = f'{out}/{z}_{x}_{y}.png'
    if not os.path.exists(p):
        r = urllib.request.Request(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png', headers={'User-Agent': 'terrain-fetch/1.0'})
        open(p, 'wb').write(urllib.request.urlopen(r, timeout=60).read())
    return p
jobs = []
for z, (s, w, n, e) in JOBS.items():
    x0, y0 = tile(n, w, z); x1, y1 = tile(s, e, z)
    jobs += [(z, x, y) for x in range(int(x0), int(x1)+1) for y in range(int(y0), int(y1)+1)]
with cf.ThreadPoolExecutor(8) as ex: r = list(ex.map(get, jobs))
print(len(r), 'kafli', sum(map(os.path.getsize, r))//1024, 'KB')
