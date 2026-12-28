# Mapa etapu: zdjęcie satelitarne (build/gra/t/mapa.webp), trasa jako ścieżka w kwadracie 0..1000, profil całego etapu i zmierzone podjazdy (src/mapa.js).
# Obraz: Sentinel-2 cloudless 2016, EOX (CC BY 4.0). Trasa: drogi OpenStreetMap przez publiczny OSRM. Wysokości: TINITALY 1.1, INGV (CC BY 4.0). Etap wymyślony, drogi prawdziwe.
import io, json, math, os, sys, urllib.request, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from przelecz_osm import tini, utm32, KAW, os_drogi, rowno
from scipy.ndimage import gaussian_filter1d
from scipy.spatial import cKDTree
from PIL import Image, ImageEnhance
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); K = D + '/dane/mapa'; os.makedirs(K, exist_ok=True); os.makedirs(D + '/build/gra/t', exist_ok=True)
Z, SR, BOK = 11, (10.355, 46.372), 8  # przybliżenie, środek, bok kwadratu w kaflach
def wez(url, plik):
    if not os.path.exists(plik): open(plik, 'wb').write(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'terrain-fetch/1.0'}), timeout=60).read())
    return open(plik, 'rb').read()
def kaf(lon, lat): n = 2 ** Z; return (lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
cx, cy = kaf(*SR); x0, y0 = cx - BOK / 2, cy - BOK / 2; a, b, c, d = int(x0), int(y0), int(x0 + BOK), int(y0 + BOK); im = Image.new('RGB', ((c - a + 1) * 256, (d - b + 1) * 256))
for x in range(a, c + 1):
    for y in range(b, d + 1): im.paste(Image.open(io.BytesIO(wez(f'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{Z}/{y}/{x}.jpg', f'{K}/{Z}-{x}-{y}.jpg'))).convert('RGB'), ((x - a) * 256, (y - b) * 256))
o = [(x0 - a) * 256, (y0 - b) * 256]; im = im.crop((round(o[0]), round(o[1]), round(o[0] + BOK * 256), round(o[1] + BOK * 256))).resize((1600, 1600), Image.LANCZOS)
im = ImageEnhance.Color(ImageEnhance.Brightness(im).enhance(.86)).enhance(.9); im.save(D + '/build/gra/t/mapa.webp', quality=56, method=6); print('mapa.webp', im.size, os.path.getsize(D + '/build/gra/t/mapa.webp') // 1024, 'KB')
# finał: skąd rusza trzecia część gry, gdzie jest przełęcz i meta, prosto z terenu gry (układ droga.py: środek 46.5330, 10.4700)
T = np.load(D + '/build/teren-ucieczka/teren.npz'); dj = json.load(open(D + '/build/teren-ucieczka/dod.json')); RS = T['R'][:, [0, 2]]; mS = float(T['org'][9]); ll = lambda q: (10.4700 + q[0] / (111320 * math.cos(math.radians(46.5330))), 46.5330 - q[1] / 111132); szS, stS = float(dj['szczyt']), float(dj['start'])
M_ = [('Ponte di Legno', (10.5096, 46.2590)), ('Gavia', (10.4877, 46.3435)), ('Bormio', (10.3706, 46.4668)), ('Mazzo', (10.2560, 46.2590)), (None, (10.2598, 46.2517)), (None, (10.2630, 46.2550)), ('Mortirolo', (10.2985, 46.2480)), (None, (10.3390, 46.2130)), ('Edolo', (10.3299, 46.1790)), ('Aprica', (10.1520, 46.1535)), (None, (10.0860, 46.1660)), ('Tirano', (10.1690, 46.2160)), ('Bormio 2', (10.3706, 46.4668)), ('Stelvio', ll(RS[int(szS)])), (None, ll(RS[int(mS)]))]
r = json.loads(wez('https://router.project-osrm.org/route/v1/driving/' + ';'.join(f'{p[0]:.5f},{p[1]:.5f}' for _, p in M_) + '?overview=full&geometries=geojson&continue_straight=true&steps=true', K + '/etap5.json'))['routes'][0]; print('km', round(r['distance'] / 1000, 1), [round(l['distance'] / 1000, 1) for l in r['legs']])
# przebieg co 10 m: współrzędne, km i wysokość drogi; w tunelach prosto między portalami
G, tun, kon = [], [], [0]
for l in r['legs']:
    for s in l['steps']:
        g = s['geometry']['coordinates']; n0 = len(G); G += g if not G else g[1:] if len(g) > 1 else []
        if 'Galleri' in s.get('name', ''): tun.append((max(0, n0 - 1), len(G) - 1))
    kon.append(len(G) - 1)
G = np.array(G); E, N = utm32(G[:, 1], G[:, 0]); dl = np.r_[0, np.cumsum(np.hypot(np.diff(E), np.diff(N)))]; dl *= r['distance'] / dl[-1]; s = np.arange(0, dl[-1], 10.); e_, n_ = np.interp(s, dl, E), np.interp(s, dl, N); h = tini(e_, n_); tG = cKDTree(np.c_[e_, n_])
def przy(E, N, od, do): i = [j for j in tG.query_ball_point((E, N), 90) if od <= s[j] <= do]; return float(s[min(i, key=lambda j: (e_[j] - E) ** 2 + (n_[j] - N) ** 2)])
ga = sorted(przy(*[float(v) for v in utm32(*q)], 0, 20000) for q in ((46.331313, 10.4891441), (46.3274032, 10.48947))); tun_m = [(dl[i], dl[j]) for i, j in tun] + [(ga[0] - 20, ga[1] + 20)]
for a, b in tun_m: m = (s >= a) & (s <= b); h[m] = np.interp(s[m], [a, b], [np.interp(a, s[~m], h[~m]), np.interp(b, s[~m], h[~m])])
zle = ~np.isfinite(h); h[zle] = np.interp(s[zle], s[~zle], h[~zle]); print('tunele (km):', [(round(a / 1000, 1), round(b / 1000, 1)) for a, b in tun_m], 'bez wysokości: %.1f%%' % (zle.mean() * 100)); h = gaussian_filter1d(h, 4)
km = [dl[i] / 1000 for i in kon]; mk = {n: k for (n, _), k in zip(M_, km) if n}; kB = mk['Bormio 2'] # punkty bez nazwy pilnują, żeby trasa szła właściwą drogą, a nie stromym skrótem przez San Matteo
from scipy.optimize import lsq_linear
def wygladz(a, b, maks, mn=-.05, dol=False): # DEM 10 m przy półkach, galeriach i urwiskach daje skoki; droga ich nie ma: najbliższy pomiarom profil, który nie jest stromszy niż droga (odporny na odstające punkty)
    i = np.where((s >= a * 1000) & (s <= b * 1000))[0][::2]; u = (s[i] - s[i[0]]) / 50; n = int(u[-1]) + 2; f = u % 1; I = u.astype(int); g = np.zeros((len(i), n)); q = np.arange(len(i)); g[q, I] = 1 - f; g[q, I + 1] += f; P = np.c_[np.r_[np.zeros((1, n)), np.cumsum((g[1:] + g[:-1]) / 2, 0) * 20], np.ones(len(i))]; W = np.ones(len(i)); d2 = np.zeros((n - 1, n + 1)); d2[np.arange(n - 1), np.arange(n - 1)] = -40; d2[np.arange(n - 1), np.arange(1, n)] = 40
    for _ in range(6): v = lsq_linear(np.r_[P * W[:, None], d2], np.r_[h[i] * W, np.zeros(n - 1)], (np.r_[np.full(n, mn), -1e4], np.r_[np.full(n, maks), 1e4])).x; r_ = P @ v - h[i]; W = 1 / np.sqrt(np.maximum(np.abs(r_), 1.5)) * (np.where(r_ < -4, .25, 1) if dol else 1) # dol: w dolinie teren nad drogą to tunel, nie droga
    print('profil %.1f-%.1f km: DEM minus droga śr. %.1f m, najwięcej %.0f m' % (a, b, np.abs(r_).mean(), np.abs(r_).max())); j = np.arange(i[0], i[-1] + 1); w_ = np.clip(np.minimum(j - j[0], j[-1] - j) / 20, 0, 1); h[j] = h[j] * (1 - w_) + np.interp(s[j], s[i], P @ v) * w_
wygladz(0., mk['Gavia'], .16); wygladz(mk['Mazzo'], mk['Mortirolo'], .18); wygladz(kB, mk['Stelvio'], .14); wygladz(mk['Bormio'], mk['Mazzo'], .04, -.06, True); wygladz(mk['Tirano'] - 14, kB, .055, -.04, True)
def podjazd(id, nazwa, od, wokol, npm, grane):
    i = np.where((s >= (wokol - 1.2) * 1000) & (s <= (wokol + 1.2) * 1000))[0]; j = i[h[i].argmax()]; a = int(round(od * 100)); d = (s[j] - s[a]) / 1000; g = {w: max((h[q + w // 10] - h[q]) / w * 100 for q in range(a, j - w // 10)) for w in (100, 200, 500, 1000)}; print('%-10s od km %.1f (%.0f m) do km %.1f (%.0f m): %.1f km, śr. %.1f%%, najwięcej na 100 m %.1f, 200 m %.1f, 500 m %.1f, 1 km %.1f' % (nazwa, od, h[a], s[j] / 1000, h[j], d, (h[j] - h[a]) / d / 10, *g.values())); return j
utmk = lambda id: rowno(os_drogi(id))
def gr(id, od, do): P = utmk(id); return [przy(*P[int(KAW[id][q])], od * 1000, do * 1000) / 1000 for q in ('start', 'meta')]
gG, gM = gr('gavia', 0, mk['Gavia'] + 1), gr('mortirolo', mk['Mazzo'], mk['Mortirolo'] + 1); ks = mk['Stelvio']; gS = [ks - (szS - stS) / 1000, km[-1]]
W = [('gavia', 'Passo Gavia', .7, mk['Gavia'], 2621, 16, gG), ('mortirolo', 'Passo del Mortirolo', mk['Mazzo'], mk['Mortirolo'], 1852, 18, gM), ('stelvio', 'Passo dello Stelvio', kB, ks, 2757, 14, gS)]; PR = []
for id, nz, od, wok, npm, maks, g in W: j = podjazd(id, nz, od, wok, npm, g); a = int(round(od * 100)); d = (s[j] - s[a]) / 1000; PR.append(dict(id=id, nazwa=nz, wys=npm, od=round(od, 1), do=round(s[j] / 1000, 1), dl=round(d, 1), sr=round((npm - h[a]) / d / 10, 1), maks=maks, grane=[round(q, 2) for q in g])); print(PR[-1], 'od granego kawałka do przełęczy %.1f km' % (s[j] / 1000 - g[1]))
hs = gaussian_filter1d(h, 6); pk = sorted({round(q, 2) for q in np.arange(0, km[-1], .5)} | {p['do'] for p in PR} | {p['od'] for p in PR} | {round(km[-1], 2)}); PROF = [[q, int(round(float(np.interp(q * 1000, s, hs))))] for q in pk]
for p in PR: PROF = [[k, p['wys'] if abs(k - p['do']) < .01 else min(m, p['wys'] - 6) if abs(k - p['do']) < 1 else m] for k, m in PROF]
up = sum(max(0, b[1] - a[1]) for a, b in zip(PROF, PROF[1:])); print('przewyższenie całego etapu ok. %d m, profil %d punktów, długość %.1f km' % (round(up, -1), len(PROF), km[-1]))
q = [((x - x0) / BOK * 1000, (y - y0) / BOK * 1000) for x, y in (kaf(*p) for p in G)]
def dp(L, e):
    if len(L) < 3: return L
    (ax, ay), (bx, by) = L[0], L[-1]; n = math.hypot(bx - ax, by - ay) or 1e-9; m, i = max((abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / n if n > 1e-6 else math.hypot(x - ax, y - ay), i) for i, (x, y) in enumerate(L[1:-1], 1)); return dp(L[:i + 1], e)[:-1] + dp(L[i:], e) if m > e else [L[0], L[-1]]
w = [0]; [w.append(w[-1] + math.dist(q[i - 1], q[i])) for i in range(1, len(q))]; M = [[n, round(q[i][0], 1), round(q[i][1], 1), round(w[i] / w[-1], 4)] for (n, _), i in zip(M_, kon) if n and n != 'Bormio 2']
t = [q[0]]
for i in range(0, len(q) - 1, 400): t += dp(q[i:i + 401], .45)[1:]
num = lambda v: float(v) if isinstance(v, np.floating) else v
js = lambda v: json.dumps(v, default=float, ensure_ascii=False, separators=(',', ':'))
open(D + '/src/mapa.js', 'w').write('// Z tools/mapa.py. TRASA: ścieżka etapu na kwadracie 1000 x 1000 zdjęcia t/mapa.webp. PUNKTY: nazwa, x, y, część ścieżki. PROFIL: [km, m n.p.m.]. PRZELECZE: km od startu etapu, dl w km, sr i maks w %, grane = kawałek, który się jedzie.\nexport const TRASA = \'M' + ' '.join(f'{x:.1f},{y:.1f}' for x, y in t) + '\';\nexport const PUNKTY = ' + js(M) + ';\nexport const PROFIL = ' + js(PROF) + ';\nexport const PRZELECZE = ' + js(PR) + ';\n'); print(len(q), '->', len(t), 'punktów', M)
