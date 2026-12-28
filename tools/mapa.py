# Mapa etapu na otwarcie transmisji: zdjęcie satelitarne (build/gra/t/mapa.webp) i trasa jako ścieżka w kwadracie 0..1000 (src/mapa.js).
# Obraz: Sentinel-2 cloudless 2016, EOX (CC BY 4.0). Trasa: drogi OpenStreetMap przez publiczny OSRM. Etap wymyślony, drogi prawdziwe.
import io, json, math, os, urllib.request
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
# Bormio, Gavia, Ponte di Legno, Edolo, Monno, Mortirolo, Mazzo, Tirano, Bormio, Stelvio i meta 4,4 km niżej po stronie Prato
P = [(10.3706, 46.4668), (10.4877, 46.3435), (10.5096, 46.2590), (10.3299, 46.1790), (10.3390, 46.2130), (10.2985, 46.2480), (10.2560, 46.2590), (10.1690, 46.2160), (10.3706, 46.4668), (10.4530, 46.5285), (10.4665, 46.5330)]
r = json.loads(wez('https://router.project-osrm.org/route/v1/driving/' + ';'.join(f'{x},{y}' for x, y in P) + '?overview=full&geometries=geojson&continue_straight=true', K + '/trasa.json'))['routes'][0]; print('km', round(r['distance'] / 1000, 1), [round(l['distance'] / 1000, 1) for l in r['legs']])
q = [((x - x0) / BOK * 1000, (y - y0) / BOK * 1000) for x, y in (kaf(*p) for p in r['geometry']['coordinates'])]
def dp(L, e):
    if len(L) < 3: return L
    (ax, ay), (bx, by) = L[0], L[-1]; n = math.hypot(bx - ax, by - ay) or 1e-9; m, i = max((abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / n if n > 1e-6 else math.hypot(x - ax, y - ay), i) for i, (x, y) in enumerate(L[1:-1], 1)); return dp(L[:i + 1], e)[:-1] + dp(L[i:], e) if m > e else [L[0], L[-1]]
w = [0]; [w.append(w[-1] + math.dist(q[i - 1], q[i])) for i in range(1, len(q))]
def gdzie(p, od=0): x, y = kaf(*p); x, y = (x - x0) / BOK * 1000, (y - y0) / BOK * 1000; i = min(range(od, len(q)), key=lambda i: math.dist(q[i], (x, y))); return i, x, y
M, od = [], 0
for n, k in (('Bormio', 0), ('Gavia', 1), ('Mortirolo', 5), ('Tirano', 7), ('Stelvio', 9)): od, x, y = gdzie(P[k], od); M.append([n, round(q[od][0], 1), round(q[od][1], 1), round(w[od] / w[-1], 4)])
s = [q[0]]
for i in range(0, len(q) - 1, 400): s += dp(q[i:i + 401], .45)[1:]
open(D + '/src/mapa.js', 'w').write('// Z tools/mapa.py: trasa etapu na kwadracie 1000 x 1000 zdjęcia t/mapa.webp. Punkty: nazwa, x, y, część trasy.\nexport const TRASA = \'M' + ' '.join(f'{x:.1f},{y:.1f}' for x, y in s) + '\';\nexport const PUNKTY = ' + json.dumps(M, ensure_ascii=False) + ';\n'); print(len(q), '->', len(s), 'punktów', M)
