# Wspólne dla Gavii i Mortirolo: wysokości TINITALY 1.1 (INGV, CC BY 4.0), oś drogi z OSM (ODbL), układ x = wschód, z = południe w metrach UTM 32 od środka mapy.
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from utm import utm32
from scipy.ndimage import map_coordinates, gaussian_filter1d
D = os.path.expanduser('~/zjazd/'); TT = D+'dane/tinitaly/'
KAF = {'w51060': (599950., 5150050.), 'w51055': (549950., 5150050.), 'w51560': (599950., 5200000.)}; _K = {}
def kafel(n):
    if n not in _K:
        import rasterio
        with rasterio.open(f'{TT}{n}/{n}_s10/{n}_s10.tif') as f: _K[n] = f.read(1)
    return _K[n]
def tini(E, N):
    """Wysokość z TINITALY w punktach UTM 32; poza pobranymi kaflami NaN."""
    E, N = np.asarray(E, float), np.asarray(N, float); o = np.full(E.shape, np.nan)
    for n, (e0, n1) in KAF.items():
        a = 600000 if n[-2:] == '60' else 550000; b = 5100000 if n[:4] == 'w510' else 5150000; m = (E >= a) & (E < a+50000) & (N >= b) & (N < b+50000)
        if m.any(): v = map_coordinates(kafel(n), [(n1-N[m])/10-.5, (E[m]-e0)/10-.5], order=3 if m.sum() < 4e6 else 1, mode='nearest', output=np.float64); o[m] = np.where(v < -100, np.nan, v)
    return o
KONF = {
 'gavia': dict(sr=(46.3180, 10.4950)),
 'mortirolo': dict(sr=(46.2555, 10.2800)),
}
def srodek(id): return [float(round(float(v))) for v in utm32(*KONF[id]['sr'])]
def lancuch(ids, odwroc=False, plik='dane/probnik/gm.json'):
    """Skleja drogi OSM w podanej kolejności; zwraca punkty (lat, lon)."""
    W = {w['id']: [(p['lat'], p['lon']) for p in w['geometry']] for w in json.load(open(D+plik))['elements'] if w['type'] == 'way'}; o = []
    for n, i in enumerate(ids):
        g = W[i]
        if n == 0: g = g if g[-1] in (W[ids[1]][0], W[ids[1]][-1]) else g[::-1]
        else: g = g if g[0] == o[-1] else g[::-1]; assert g[0] == o[-1], i
        o += g if n == 0 else g[1:]
    return np.array(o[::-1] if odwroc else o)
def rowno(P, ds=1.): d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; q = np.arange(0, d[-1], ds); return np.c_[np.interp(q, d, P[:, 0]), np.interp(q, d, P[:, 1])]
# Grane kawałki. s w metrach łańcucha OSM: początek pliku, start gry, koniec szerokiej drogi, koniec grania, koniec pliku. slonce = azymut, wysokość.
KAW = {
 'gavia': dict(drogi=[1118092137, 726154477, 727694507, 523482164, 715187525, 672127737, 727488902, 183218617], od=2205., start=2435., zw=2729., meta=3735., do=4045., gmin=.055, gmax=.16, gag=.115, rmin=(8.5, 6.8), slonce=(158., 58.), epos=8.),
 'mortirolo': dict(drogi=[334816477, 1122500669, 1106306701, 1106306700], od=1628., start=1840., zw=None, meta=2790., do=3092., gmin=.07, gmax=.18, gag=.10, rmin=(6.6, 6.6), slonce=(212., 56.), epos=7.),
}
def os_drogi(id): E, N = utm32(*lancuch(KAW[id]['drogi'], plik=f'dane/osm/{id}.json').T); return np.c_[E, N]
def osm(id):
    """Obiekty OSM jako (tagi, [Nx2 x,z względem środka])."""
    e0, n0 = srodek(id); o = []
    for e in json.load(open(D+f'dane/osm/{id}.json'))['elements']:
        gs = [(e['geometry'], None)] if 'geometry' in e else [(m['geometry'], m.get('role')) for m in e.get('members', []) if 'geometry' in m] if e['type'] == 'relation' else [([dict(lat=e['lat'], lon=e['lon'])], None)]
        for g, rola in gs:
            g = [p for p in g if p]
            if g: a, b = utm32([p['lat'] for p in g], [p['lon'] for p in g]); o.append((dict(e.get('tags', {}), _rola=rola, _id=e['id']), np.c_[a-e0, n0-b]))
    return o
