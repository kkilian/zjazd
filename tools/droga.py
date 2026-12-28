# Skleja drogę SS38 od przełęczy w dół i mierzy ją na prawdziwych wysokościach.
import json, math, os, numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter1d
R = os.path.expanduser('~/zjazd/dane')
# Każda trasa: środek mapy, łańcuch dróg z OSM (od góry w dół) i liczby do pieczenia terenu.
KONF = {
 'stelvio': dict(lat=46.5330, lon=10.4700, osm='stelvio.json', dem='dem', teren='teren', dat='teren.dat', start=767626960, S=1., koniec=4420., hw=3.3, spadek=(-.12, -.035), sciana=7.5, nasyp=3.2, szum=1., az=126., delta=True),
 'ucieczka': dict(lat=46.5330, lon=10.4700, osm='stelvio.json', dem='dem-ucieczka', teren='teren-ucieczka', dat='teren-ucieczka.dat', start=767626960, S=1., az=185., el=57., delta=True, oczu=24, heli=(60, 220)),   # podjazd od Bormio + zjazd ze Stelvio, ten sam układ
 'rownica': dict(lat=49.7130, lon=18.8450, osm='rownica.json', dem='dem-rownica', teren='teren-rownica', dat='teren-rownica.dat', lancuch=[371686671, 54584092, 13932911, 61896195], S=1.25, koniec=3480., hw=2.95, spadek=(-.15, -.02), sciana=2.6, nasyp=2.4, szum=.45, az=205.),
}
TRASA = os.environ.get('TRASA', 'stelvio'); K = KONF[TRASA]
LAT0, LON0 = K['lat'], K['lon']
MX = 111320*math.cos(math.radians(LAT0)); MZ = 111132
def xz(lat, lon): return (lon-LON0)*MX, -(lat-LAT0)*MZ
def dem(z):
    fs = [f[:-4].split('_') for f in os.listdir(f'{R}/{K["dem"]}') if f.startswith(f'{z}_')]
    xs = sorted({int(a[1]) for a in fs}); ys = sorted({int(a[2]) for a in fs})
    M = np.zeros((256*len(ys), 256*len(xs)))
    for _, x, y in fs:
        a = np.asarray(Image.open(f'{R}/{K["dem"]}/{z}_{x}_{y}.png').convert('RGB')).astype(float)
        i, j = ys.index(int(y))*256, xs.index(int(x))*256
        M[i:i+256, j:j+256] = a[..., 0]*256+a[..., 1]+a[..., 2]/256-32768
    return M, xs[0], ys[0]
def sampler(z):
    M, x0, y0 = dem(z); n = 2**z
    def f(x, zz):
        lon = LON0+np.asarray(x)/MX; lat = np.radians(LAT0-np.asarray(zz)/MZ)
        px = ((lon+180)/360*n-x0)*256-.5; py = ((1-np.arcsinh(np.tan(lat))/np.pi)/2*n-y0)*256-.5
        return map_coordinates(M, [py, px], order=1, mode='nearest')
    return f
def trasa():
    W = {w['id']: [(p['lat'], p['lon']) for p in w['geometry']] for w in json.load(open(f'{R}/osm/{K["osm"]}'))['elements'] if w['type'] == 'way'}
    if 'lancuch' in K:
        path = []
        for n, i in enumerate(K['lancuch']):
            h = W[i]
            if n == 0: h = h if h[-1] in (W[K['lancuch'][1]][0], W[K['lancuch'][1]][-1]) else h[::-1]
            else: h = h if h[0] == path[-1] else h[::-1]; assert h[0] == path[-1], i
            path += h if n == 0 else h[1:]
        return np.array([xz(*p) for p in path])
    ends = {}
    for i, g in W.items():
        for p in (g[0], g[-1]): ends.setdefault(p, []).append(i)
    cur = K['start']; g = W[cur][::-1]; path = list(g); used = {cur}
    while True:
        nx = [i for i in ends[path[-1]] if i not in used]
        if not nx: break
        i = nx[0]; used.add(i); h = W[i]
        path += (h if h[0] == path[-1] else h[::-1])[1:]
    P = np.array([xz(*p) for p in path]); return P
if __name__ == '__main__':
    P = trasa(); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]
    s = np.arange(0, d[-1], 2.); Q = np.c_[np.interp(s, d, P[:, 0]), np.interp(s, d, P[:, 1])]
    Q = gaussian_filter1d(Q, 1.5, axis=0, mode='nearest')
    h = gaussian_filter1d(sampler(14)(Q[:, 0], Q[:, 1]), 20)
    t = np.unwrap(np.arctan2(*np.diff(Q, axis=0).T[::-1])); k = np.gradient(gaussian_filter1d(t, 2))/2
    print('dlugosc', round(d[-1]), 'm; wysokosc', round(h[0]), '->', round(h[-1]))
    hp = []; i = 0
    while i < len(k):
        if abs(k[i]) > .045:
            j = i
            while j < len(k) and abs(k[j]) > .025 and k[j]*k[i] > 0: j += 1
            a = t[min(j, len(t)-1)]-t[max(i-3, 0)]
            if abs(a) > 2: hp.append((s[(i+j)//2], round(math.degrees(a)), round(1/np.abs(k[i:j]).max(), 1), round(h[(i+j)//2])))
            i = j+1
        else: i += 1
    print(len(hp), 'agrafek'); [print(*x) for x in hp]
    for a in range(0, len(h)-1, 250): b = min(a+250, len(h)-1); print(int(s[a]), 'm', round(h[a]), 'npm, spadek %.1f%%' % ((h[b]-h[a])/(s[b]-s[a])*100))
