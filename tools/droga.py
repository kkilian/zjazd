# Skleja drogę SS38 od przełęczy w dół i mierzy ją na prawdziwych wysokościach.
import json, math, os, numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter1d
R = os.path.expanduser('~/zjazd/dane')
LAT0, LON0 = 46.5330, 10.4700
MX = 111320*math.cos(math.radians(LAT0)); MZ = 111132
def xz(lat, lon): return (lon-LON0)*MX, -(lat-LAT0)*MZ
def dem(z):
    fs = [f[:-4].split('_') for f in os.listdir(f'{R}/dem') if f.startswith(f'{z}_')]
    xs = sorted({int(a[1]) for a in fs}); ys = sorted({int(a[2]) for a in fs})
    M = np.zeros((256*len(ys), 256*len(xs)))
    for _, x, y in fs:
        a = np.asarray(Image.open(f'{R}/dem/{z}_{x}_{y}.png').convert('RGB')).astype(float)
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
    W = {w['id']: [(p['lat'], p['lon']) for p in w['geometry']] for w in json.load(open(f'{R}/osm/stelvio.json'))['elements']}
    ends = {}
    for i, g in W.items():
        for p in (g[0], g[-1]): ends.setdefault(p, []).append(i)
    cur = 767626960; g = W[cur][::-1]; path = list(g); used = {cur}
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
