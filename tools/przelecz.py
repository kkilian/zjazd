# Ucieczka: to, co na podjeździe i na przełęczy stoi pionowo. Mury i fronty z uskoków w rzeźbie co 0,5 m, bryły hoteli z modelu powierzchni swisstopo,
# asfaltowe place z OSM, a znaki, linie, bariery i markizy odczytane ze zdjęcia co 10 cm (metry s to wiersze build/teren-ucieczka/os.npz).
import os, json, numpy as np, ch
from droga import xz
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter1d, median_filter, gaussian_filter
from scipy.spatial import cKDTree, Delaunay
J = json.load(open(os.path.expanduser('~/zjazd/dane/osm/ucieczka-otoczenie.json')))['elements']; OB = {(e['type'], e['id']): e for e in J}
geo = lambda e: np.array([xz(p['lat'], p['lon']) for p in e['geometry']])
OSIE = [[318, 628], [655, 1146], [1300, 1341], [1356, 1380]]                                   # linia środkowa
BARIERY = [[-1, 0, 190, 0], [1, 34, 174, .5], [-1, 1127, 1153, .9]]
SZEWRONY = [[403, -5.4], [412, -5.3], [420.5, -5.5], [430, -5.2], [438, -4.6], [621, 6.6], [630, 6.6], [639, 6.2], [648, 5.1], [656, 5.], [666, 4.7], [676, 4.4], [767, -7.7], [775, -6.2], [784, -4.9], [793, -4.5], [911, 5.], [918, 5.1], [926, 5.5], [937, 4.6], [943, 4.5], [951, 4.4], [958, 4.3]]
GLAZY = [[1413, 11.3], [1424, 9.2], [1440, 8.8], [1450, 8.6], [1460, 7.7], [1470, 6.9], [1480, 6.2], [1490, 5.4], [1500, 4.7], [1510, 3.55], [1517, 3.4]]   # kamienne bloki zaczynają się na skraju placu i dochodzą do drogi
MARKIZY = [[1363.5, 1367.4, 'k'], [1367.6, 1371.4, 'c'], [1372, 1376.4, 'c'], [1376.6, 1381, 'n'], [1381.2, 1386.4, 'c'], [1387, 1390.8, 'k'], [1391, 1395.8, 'k'], [1397, 1400.8, 'k'], [1401, 1404.8, 'k'], [1405, 1408.6, 'k'], [1417, 1421, 'c']]
WZDLUZ = [(-1, 1174, 1290, 3.6, 7.5, 0), (-1, 1313, 1343, 3.9, 6.6, 1), (1, 1292, 1318, 5.8, 8.6, 1), (-1, 1357, 1425, 6.6, 11.2, 2)]     # strona, od, do, gdzie szukać uskoku, rodzaj: 0 kamień, 1 beton, 2 front sklepów
PLACE = [(1200, -4.4, 3.6), (1214, -4.4, 3.8), (1219, -4.3, 6), (1288, -5.8, 7), (1294, -6, 7.4), (1297, -10.5, 7.4), (1314, -10.5, 7.4), (1315, -4.9, 6.9), (1342, -4.9, 6.9), (1345, -8.5, 9), (1352, -8.5, 15), (1384, -9, 14), (1390, -9, 5.6), (1411, -9, 8), (1424, -8, 9), (1436, -7.6, 8.6), (1458, -6.6, 7.8), (1470, -4.4, 6.8), (1492, -3.8, 5.2), (1516, -3.6, 3.4)]
R, TH, U = None, None, None
def ustaw(R_, th): global R, TH, U; R, TH, U = R_, th, np.arange(len(th))
def pkt(s, o): s, o = np.asarray(s, float), np.asarray(o, float); t = np.interp(s, U, TH); return np.stack([np.interp(s, U, R[:, 0])-np.sin(t)*o, np.interp(s, U, R[:, 2])+np.cos(t)*o], -1)
def uskok(P, N, lo, hi, ile=5):
    """Dla punktów P i kierunków N (w stronę wyższą) szuka największego uskoku między lo i hi. Zwraca linię muru, wysokość pod nim i nad nim."""
    q = np.arange(lo-.6, hi+1.01, .1); h = ch.wys(P[:, :1]+N[:, :1]*q, P[:, 1:]+N[:, 1:]*q); d = h[:, 7:]-h[:, :-7]; d = gaussian_filter1d(d, 1, axis=1); w = (q[:-7]+.35 >= lo) & (q[:-7]+.35 <= hi); i = np.where(w)[0][0]+d[:, w].argmax(1); poz = q[i]+.35
    poz = gaussian_filter1d(median_filter(poz, ile, mode='nearest'), 1, mode='nearest'); L = P+N*poz[:, None]; f = lambda o: gaussian_filter1d(median_filter(ch.wys(L[:, 0]+N[:, 0]*o, L[:, 1]+N[:, 1]*o), 3, mode='nearest'), .8, mode='nearest'); return L, f(-.9), f(1.), poz
def normalne(L): d = np.gradient(L, axis=0); d /= np.maximum(np.hypot(*d.T), 1e-6)[:, None]; return np.c_[-d[:, 1], d[:, 0]]
def sciany():
    W = []
    for st, a, b, lo, hi, m in WZDLUZ:
        s = np.arange(a, b+.1, 1.5); t = np.interp(s, U, TH); N = np.c_[-np.sin(t), np.cos(t)]*st; L, yd, yg, poz = uskok(pkt(s, 0*s), N, lo, hi); W.append(dict(L=L, N=N, yd=yd, yg=yg, m=m, s=s)); print('  mur przy drodze s %d..%d (%s): od osi %.1f..%.1f m, wysokość %.1f..%.1f m' % (a, b, 'lewa' if st < 0 else 'prawa', poz.min(), poz.max(), (yg-yd).min(), (yg-yd).max()))
    przy = cKDTree(np.concatenate([w['L'] for w in W])); n = 0
    for e in J:
        if e.get('tags', {}).get('barrier') != 'retaining_wall' or e['id'] in (1429793382,): continue
        g = geo(e); d = np.r_[0, np.cumsum(np.hypot(*np.diff(g, axis=0).T))]; q = np.arange(0, d[-1]+.01, 1.) if d[-1] > 3 else np.array([]); 
        if len(q) < 4 or np.hypot(*(g.mean(0)-pkt(1330, 0))) > 260: continue
        P = np.c_[np.interp(q, d, g[:, 0]), np.interp(q, d, g[:, 1])]
        if (przy.query(P)[0] < 2.2).mean() > .5: continue
        N = normalne(gaussian_filter1d(P, 1.5, axis=0, mode='nearest')); r = ch.wys(*(P+N*1.3).T)-ch.wys(*(P-N*1.3).T); N = N if np.nanmedian(r) > 0 else -N; L, yd, yg, poz = uskok(P, N, -1.4, 1.4); ok = yg-yd > .45
        if not np.isfinite(yg+yd).all() or ok.sum() < 4: continue
        i = np.where(ok)[0]; k = slice(i[0], i[-1]+1); W.append(dict(L=L[k], N=N[k], yd=yd[k], yg=np.maximum(yg, yd+.3)[k], m=0 if e['tags'].get('material') == 'stone' else 1, s=None)); n += 1
    print('murów w wiosce z OSM:', n); return W
def wytnij(H, X, Z, W):
    """Krata 1 m rozmywa pionowy uskok w rampę. Przed murem ma być płasko, a rampa schowana za nim."""
    for w in W:
        d = np.r_[0, np.cumsum(np.hypot(*np.diff(w['L'], axis=0).T))]; q = np.arange(0, d[-1], .4); f = lambda v: np.interp(q, d, v); L = np.c_[f(w['L'][:, 0]), f(w['L'][:, 1])]; N = np.c_[f(w['N'][:, 0]), f(w['N'][:, 1])]; yd, yg = f(w['yd']), f(w['yg'])
        i0, i1, j0, j1 = [int(v) for v in (L[:, 1].min()-Z[0, 0]-4, L[:, 1].max()-Z[0, 0]+5, L[:, 0].min()-X[0, 0]-4, L[:, 0].max()-X[0, 0]+5)]; x, z = X[i0:i1, j0:j1], Z[i0:i1, j0:j1]; o, n = cKDTree(L).query(np.c_[x.ravel(), z.ravel()]); v = np.c_[x.ravel(), z.ravel()]-L[n]; sd = (v*N[n]).sum(1); bok = np.abs(v[:, 0]*N[n, 1]-v[:, 1]*N[n, 0]); h = H[i0:i1, j0:j1].ravel().copy(); m = bok < .7
        lo = m & (sd > -1.7) & (sd < .45); hi = m & (sd >= .45) & (sd < 1.4); h[lo] = np.minimum(h[lo], yd[n][lo]); h[hi] = np.maximum(h[hi], yg[n][hi]-.02); H[i0:i1, j0:j1] = h.reshape(x.shape)
    return H
def oddaj_sciany(W): return [dict(m=w['m'], p=[[round(float(v), 2) for v in (*L, a-.4, b, *N)] for L, N, a, b in zip(w['L'], w['N'], w['yd'], w['yg'])]) for w in W]
def markizy(W):
    f = next(w for w in W if w['m'] == 2); o = []
    for a, b, k in MARKIZY: g = lambda s, v: float(np.interp(s, f['s'], v)); o.append([round(v, 2) for v in (g(a, f['L'][:, 0]), g(a, f['L'][:, 1]), g(b, f['L'][:, 0]), g(b, f['L'][:, 1]), g((a+b)/2, f['yd']), -g((a+b)/2, f['N'][:, 0]), -g((a+b)/2, f['N'][:, 1]))]+[k])
    return o
def bryly(droga_xz, A):
    """Hotele i reszta zabudowy: obrys z OSM, dach z modelu powierzchni 0,5 m, kolor dachu ze zdjęcia."""
    tr = cKDTree(droga_xz); o = []
    for e in J:
        if e['type'] != 'way' or 'building' not in e.get('tags', {}) or 'geometry' not in e or e['id'] == 233835058: continue
        g = geo(e)[:-1]; dl = np.hypot(*(np.roll(g, -1, 0)-g).T); g = g[dl > .25]
        if len(g) < 3: continue
        if np.sum(g[:, 0]*np.roll(g[:, 1], -1)-np.roll(g[:, 0], -1)*g[:, 1]) < 0: g = g[::-1]
        dl = np.hypot(*(np.roll(g, -1, 0)-g).T); im = Image.new('L', (int((np.ptp(g[:, 0])+4)*5), int((np.ptp(g[:, 1])+4)*5))); o0 = g.min(0)-2; ImageDraw.Draw(im).polygon([tuple((p-o0)*5) for p in g], fill=1); M = np.array(im)
        wn = lambda p: M[np.clip(((p[:, 1]-o0[1])*5).astype(int), 0, M.shape[0]-1), np.clip(((p[:, 0]-o0[0])*5).astype(int), 0, M.shape[1]-1)] > 0
        B_ = [];
        for p, q, l in zip(g, np.roll(g, -1, 0), dl): n = max(1, int(round(l/2.2))); B_ += [p+(q-p)*i/n for i in range(n)]
        B_ = np.array(B_); a, b = np.meshgrid(np.arange(g[:, 0].min(), g[:, 0].max(), 1.6), np.arange(g[:, 1].min(), g[:, 1].max(), 1.6)); I = np.c_[a.ravel(), b.ravel()]; I = I[wn(I)]; I = I[cKDTree(B_).query(I)[0] > .9] if len(I) else I
        def dach(p): return np.nanmedian([ch.wys(p[:, 0]+a, p[:, 1]+b, Z=ch._S) for a in (-.5, 0, .5) for b in (-.5, 0, .5)], 0)
        v = np.array([b-a for a, b in zip(np.roll(B_, 1, 0), np.roll(B_, -1, 0))]); nw = np.c_[-v[:, 1], v[:, 0]]; nw /= np.maximum(np.hypot(*nw.T), .01)[:, None]; hb = dach(B_+nw*.9); gr = ch.wys(*(B_-nw*.7).T)
        if not np.isfinite(hb).all() or not np.isfinite(gr).all(): continue
        hi = dach(I) if len(I) else np.zeros(0); h = np.r_[hb, hi]; wy = np.percentile(h, 60)-np.median(gr)
        if wy < 1.9: continue
        d, n = tr.query(B_); 
        if (d < A[n]+.6).any(): print('  UWAGA: budynek', e['id'], 'wchodzi na drogę'); continue
        V = np.r_[B_, I]; tri = Delaunay(V).simplices; tri = tri[wn(V[tri].mean(1))]; p, q = V[tri[:, 1]]-V[tri[:, 0]], V[tri[:, 2]]-V[tri[:, 0]]; s_ = p[:, 0]*q[:, 1]-p[:, 1]*q[:, 0]; tri = tri[np.abs(s_) > .02]; s_ = s_[np.abs(s_) > .02]; tri[s_ > 0] = tri[s_ > 0][:, ::-1]      # do góry
        kol = np.nanmedian([ch.orto(V[:, 0]+a, V[:, 1]+b) for a in (-.8, 0, .8) for b in (-.8, 0, .8)], 0); sr = np.median(kol, 0); kol = np.clip(kol, sr*.7, 255)
        o.append(dict(s=int(tr.query(g.mean(0))[1]), nb=len(B_), w=round(float(wy), 1), y0=round(float(np.median(gr)), 2), g=np.round(gr-.5, 2).tolist(), v=np.round(np.c_[V, h], 2).ravel().tolist(), t=tri.ravel().tolist(), c=np.round(kol).astype(int).ravel().tolist(), id=e['id'], n=e['tags'].get('name', '')))
    print('budynków z dachem z pomiaru:', len(o), 'punktów', sum(len(b['v'])//3 for b in o), [(b['n'] or b['id'], b['w'], b['s']) for b in o if b['s'] > 1200 and b['s'] < 1600]); return o
def plac():
    """Maska asfaltowych placów i ulic wioski, 1 piksel = 1 m (pokrycie 0..255)."""
    x0, z0, nx, nz, K = -1500, 330, 340, 420, 6; im = Image.new('L', (nx*K, nz*K)); D = ImageDraw.Draw(im); px = lambda p: [((a-x0)*K, (b-z0)*K) for a, b in p]
    for e in J:
        t = e.get('tags', {}); 
        if 'geometry' not in e: continue
        g = geo(e)
        if t.get('amenity') == 'parking' and e['id'] not in (1429793373, 1445417327): D.polygon(px(g), fill=255)
        if t.get('highway') in ('service', 'unclassified') and t.get('surface', 'asphalt') == 'asphalt':
            w = 2.7 if t['highway'] == 'service' else 3.4; D.line(px(g), fill=255, width=int(2*w*K), joint='curve')
    s = np.arange(PLACE[0][0], PLACE[-1][0]+.1, 1.); a, b, c = np.array(PLACE, float).T; D.polygon(px(np.r_[pkt(s, np.interp(s, a, b)), pkt(s, np.interp(s, a, c))[::-1]]), fill=255)
    M = np.asarray(im, np.float32).reshape(nz, K, nx, K).mean((1, 3)); return dict(x=x0, z=z0, d=1, nx=nx, nz=nz), M.round().astype(np.uint8)
def glazy(koniec, hw):
    s0, o = np.array(GLAZY).T; W = []; a = s0[0]
    while a+4.4 < koniec: b = a+4.4; f = lambda s: round(float(np.interp(s, s0, o)-np.interp(s, U, hw)-.55), 2); W.append([1, round(a, 2), round(b, 2), max(0, f(a)), max(0, f(b))]); a = b+.55
    return W
