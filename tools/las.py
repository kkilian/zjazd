# Równica: z granic lasu, polan i budynków w OSM robi mapę pokrycia terenu (0 polana, 255 las) i listę budynków przy drodze.
import json, os, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
os.environ.setdefault('TRASA', 'rownica'); from droga import xz, K
B = os.path.expanduser('~/zjazd/build/'); T = np.load(B+K['teren']+'/teren.npz'); x0, z0, dx, x2, z2, d2, x3, z3, d3, L, S = T['org']; H = T['H']; R = T['R']
D = json.load(open(os.path.expanduser('~/zjazd/dane/osm/rownica-otoczenie.json')))['elements']; W = {e['id']: e for e in D if e['type'] == 'way'}
KR = 6.; nx, nz = int((H.shape[1]-1)*dx/KR)+1, int((H.shape[0]-1)*dx/KR)+1; im = Image.new('L', (nx, nz), 0); dr = ImageDraw.Draw(im)
def pt(g): return [((x*S-x0)/KR, (z*S-z0)/KR) for x, z in (xz(p['lat'], p['lon']) for p in g)]
def pier(cz):  # skleja kawałki relacji w pierścienie
    cz = [[(p['lat'], p['lon']) for p in c] for c in cz if c]; o = []
    while cz:
        r = cz.pop()
        while r[0] != r[-1]:
            i = next((i for i, c in enumerate(cz) if r[-1] in (c[0], c[-1])), None)
            if i is None: break
            c = cz.pop(i); r += (c if c[0] == r[-1] else c[::-1])[1:]
        o.append([dict(lat=a, lon=b) for a, b in r])
    return o
t = lambda e: e.get('tags', {}); las = lambda e: t(e).get('landuse') == 'forest' or t(e).get('natural') == 'wood'
for e in D:
    if las(e) and e['type'] == 'relation':
        m = e.get('members', [])
        for rola, k in (('outer', 255), ('inner', 0)):
            for p in pier([q.get('geometry') for q in m if q.get('role') == rola]):
                if len(p) > 2: dr.polygon(pt(p), fill=k)
for e in D:
    if las(e) and e['type'] == 'way' and len(e['geometry']) > 2: dr.polygon(pt(e['geometry']), fill=255)
for e in D:
    if e['type'] == 'way' and len(e.get('geometry', [])) > 2 and (t(e).get('landuse') in ('meadow', 'grass', 'farmland', 'residential') or t(e).get('natural') == 'grassland'): dr.polygon(pt(e['geometry']), fill=0)
M = np.array(im); bud = []
for e in D:
    if e['type'] == 'way' and 'building' in t(e):
        p = np.array([xz(q['lat'], q['lon']) for q in e['geometry']])*S; c = p.mean(0); d = np.hypot(R[:, 0]-c[0], R[:, 2]-c[1]); i = int(d.argmin())
        if d[i] < 130: bud.append(dict(n=t(e).get('name'), rodz=t(e)['building'], s=i, d=round(float(d[i]), 1), pole=round(float(abs(np.sum(p[:-1, 0]*p[1:, 1]-p[1:, 0]*p[:-1, 1]))/2/S/S)), pkt=np.round(p, 2).tolist()))
np.savez_compressed(B+K['teren']+'/las.npz', M=M, KR=KR); json.dump(bud, open(B+K['teren']+'/budynki.json', 'w'), ensure_ascii=False)
s = np.arange(0, int(L), 25); wart = [M[int((R[i, 2]-z0)/KR), int((R[i, 0]-x0)/KR)] for i in s]
print('mapa', M.shape, 'las %.0f%% obszaru' % (100*(M > 0).mean())); print('przy drodze:', ''.join('#' if w else '.' for w in wart)); print('budynków do 130 m:', len(bud))
for b in sorted(bud, key=lambda b: b['s'])[:40]: print(b['s'], b['d'], b['rodz'], b['n'], b['pole'], 'm2')
v = Image.fromarray(M).convert('RGB'); q = ImageDraw.Draw(v); q.line([((x-x0)/KR, (z-z0)/KR) for x, z in R[:, [0, 2]]], fill=(255, 90, 40), width=2)
for b in bud: q.polygon([((x-x0)/KR, (z-z0)/KR) for x, z in b['pkt']], fill=(80, 160, 255))
v.resize((v.width*3, v.height*3)).save(B+'las-mapa.png')
