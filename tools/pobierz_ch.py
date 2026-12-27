# swisstopo (Open Government Data, źródło: © swisstopo) dla przełęczy Stelvio od strony Bormio i zboczy Umbrail.
# Blisko drogi rzeźba i powierzchnia z dachami co 0,5 m i zdjęcie co 10 cm, dalej jedno i drugie co 2 m. Kafle 1x1 km do dane/swisstopo/, spis przez STAC.
import os, re, json, subprocess, concurrent.futures as cf
D = os.path.expanduser('~/zjazd/dane/swisstopo/'); os.makedirs(D, exist_ok=True)
BLISKO = ['2829-1158', '2830-1157', '2830-1158', '2831-1157', '2831-1158']; BBOX = '10.36,46.50,10.47,46.57'
def curl(u, *a): return subprocess.run(['curl', '-sS', '-g', '-m', '240', '-A', 'terrain-fetch/1.0', *a, u], capture_output=True).stdout
def spis(k):
    u = f'https://data.geo.admin.ch/api/stac/v0.9/collections/ch.swisstopo.{k}/items?bbox={BBOX}&limit=100'; F = []
    while u: j = json.loads(curl(u)); F += j['features']; u = next((l['href'] for l in j.get('links', []) if l['rel'] == 'next'), None)
    naj = {}
    for f in F: n, r, kf = f['id'].split('_')[0], *f['id'].split('_')[-2:]; naj[kf] = max(naj.get(kf, ('', None)), (r, f['assets']), key=lambda v: v[0])
    return naj
Z = []
for k, ost, dok in (('swissalti3d', '2023', '0.5'), ('swissimage-dop10', '2025', '0.1')):
    for kf, (r, a) in spis(k).items():
        for roz in ([dok] if kf in BLISKO else [])+['2']:
            u = [v['href'] for n, v in a.items() if re.search(rf'_{re.escape(kf)}_{re.escape(roz)}_.*\.tif$', n)]
            if u: Z.append((u[0], D+('2m/' if roz == '2' else '')+u[0].split('/')[-1]))
Z += [(next(v['href'] for n, v in a.items() if n.endswith('.tif')), D+next(n for n in a if n.endswith('.tif'))) for kf, (r, a) in spis('swisssurface3d-raster').items() if kf in BLISKO]      # powierzchnia z dachami, 2021
os.makedirs(D+'2m', exist_ok=True)
def we(z):
    if os.path.exists(z[1]) and os.path.getsize(z[1]) > 9999: return 'jest'
    curl(z[0], '-o', z[1]+'.cz'); ok = os.path.exists(z[1]+'.cz') and open(z[1]+'.cz', 'rb').read(2) in (b'II', b'MM')
    if ok: os.replace(z[1]+'.cz', z[1])
    return 'nowy' if ok else 'BŁĄD '+z[0]
with cf.ThreadPoolExecutor(6) as ex: r = list(ex.map(we, Z))
print(len(Z), 'plików, nowych', r.count('nowy'), 'błędy:', [q for q in r if q.startswith('BŁĄD')])
