# Ostrzejszy wycinek mapy etapu (te same jednostki 0..1000 co w src/mapa.js) wokół podjazdów na Gavię i Mortirolo: build/gra/t/mapa-blisko.webp.
# Obraz: Sentinel-2 cloudless 2016, EOX (CC BY 4.0).
import io, math, os, time, urllib.error, urllib.request
from PIL import Image, ImageEnhance
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); K = D + '/dane/mapa'; SR, BOK, Z = (10.355, 46.372), 8, 12; RAMA = (225, 410, 825, 780); SKALA = 3.4 # RAMA w jednostkach mapy, SKALA px na jednostkę
def kaf(lon, lat, z): n = 2 ** z; return (lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
def pobierz(url, p):
    for n in range(5):
        try: d = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'terrain-fetch/1.0'}), timeout=60).read(); open(p, 'wb').write(d); time.sleep(.3); return
        except urllib.error.HTTPError as e:
            if e.code != 503 or n == 4: raise
            time.sleep(4 * 2 ** n)
cx, cy = kaf(*SR, 11); f = 2 ** (Z - 11); X = [(cx - BOK / 2 + v / 1000 * BOK) * f for v in (RAMA[0], RAMA[2])]; Y = [(cy - BOK / 2 + v / 1000 * BOK) * f for v in (RAMA[1], RAMA[3])]; a, b = int(X[0]), int(Y[0]); im = Image.new('RGB', ((int(X[1]) - a + 1) * 256, (int(Y[1]) - b + 1) * 256))
for x in range(a, int(X[1]) + 1):
    for y in range(b, int(Y[1]) + 1):
        p = f'{K}/{Z}-{x}-{y}.jpg'
        if not os.path.exists(p): pobierz(f'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{Z}/{y}/{x}.jpg', p)
        im.paste(Image.open(io.BytesIO(open(p, 'rb').read())).convert('RGB'), ((x - a) * 256, (y - b) * 256))
im = im.crop([round(v * 256) for v in (X[0] - a, Y[0] - b, X[1] - a, Y[1] - b)]).resize((round((RAMA[2] - RAMA[0]) * SKALA), round((RAMA[3] - RAMA[1]) * SKALA)), Image.LANCZOS); im = ImageEnhance.Color(ImageEnhance.Brightness(im).enhance(.86)).enhance(.9); c = D + '/build/gra/t/mapa-blisko.webp'; im.save(c, quality=48, method=6); print(im.size, os.path.getsize(c) // 1024, 'KB, jednostki mapy', RAMA); im.resize((1020, 629)).save(D + '/build/t-mapa-blisko.jpg')
