# Równica 1:1: prawdziwe drzewa z pomiaru koron (NMPT minus NMT), gatunek z koloru na zdjęciu lotniczym, budynki, rzeka, tory i słupy z OSM.
import os, sys, json, math, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); import nmt, mapa_trasy as mt, teren1 as t1
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, maximum_filter, map_coordinates, zoom
O = t1.OUT; T = np.load(O+'/teren.npz'); x0, z0, dx, *_, L, S = T['org']; H = T['H']; R = T['R']; nz, nx = H.shape; dod = json.load(open(O+'/dod.json'))
P = nmt.mozaika('nmpt')[0]; r = np.random.default_rng(11); W, D = (nx-1)*dx, (nz-1)*dx
X, Z = np.meshgrid(x0+np.arange(0, W, 1.), z0+np.arange(0, D, 1.)); rr, cc = t1.pik(X, Z); top = map_coordinates(np.nan_to_num(np.asarray(P), nan=0), [rr, cc], order=1); ziemia = map_coordinates(np.asarray(t1.M), [rr, cc], order=1); C = np.where(top < 50, 0, np.clip(top-ziemia, 0, 45)); print('korony: braki %.2f%%, ponad 4 m %.0f%% obszaru, wysokość 95%% %.0f m' % ((top < 50).mean()*100, (C > 4).mean()*100, np.percentile(C[C > 4], 95)))
# budynki
J = json.load(open(os.path.expanduser('~/zjazd/dane/osm/rownica-otoczenie2.json')))['elements']; tg = lambda e: e.get('tags', {}); geo = lambda e: [(p['lat'], p['lon']) for p in e.get('geometry', [])]; mb = Image.new('L', (X.shape[1], X.shape[0]), 0); dr = ImageDraw.Draw(mb); bud = []; RX = R[:, [0, 2]]
for e in J:
    if e['type'] != 'way' or 'building' not in tg(e) or len(geo(e)) < 4: continue
    p = np.array([mt.xz(q) for q in geo(e)]); dr.polygon([tuple(v) for v in (p-[x0, z0])], fill=255); dr.line([tuple(v) for v in (p-[x0, z0])], fill=255, width=3); c = p.mean(0); q = np.hypot(*(RX-c).T); i = int(q.argmin())
    if q[i] < 170:
        jc, ic = int(c[0]-x0), int(c[1]-z0); w = C[max(0, ic-6):ic+7, max(0, jc-6):jc+7]; h = float(np.percentile(w, 85)) if w.size else 0; bud.append(dict(s=i, d=float(q[i]), h=round(h, 1), n=tg(e).get('name'), pkt=np.round(p, 2).tolist()))
C[np.array(mb) > 0] = 0
# zdjęcie lotnicze 1 px = 1 m
f = os.path.expanduser('~/zjazd/dane/gugik/orto.jpg'); n = np.array([X[0, 0], X[0, -1]]); m = np.array([Z[0, 0], Z[-1, 0]]); bb = f'{t1.LO(n[0])},{t1.LA(m[1])},{t1.LO(n[1])},{t1.LA(m[0])}'
if not os.path.exists(f) or open(f+'.txt').read() != bb: subprocess.run(['curl', '-sS', '-g', '-f', '-m', '90', '-A', 'terrain-fetch/1.0', f'https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/StandardResolution?SERVICE=WMS&REQUEST=GetMap&VERSION=1.1.1&LAYERS=Raster&STYLES=&SRS=EPSG:4326&BBOX={bb}&WIDTH={X.shape[1]}&HEIGHT={X.shape[0]}&FORMAT=image/jpeg', '-o', f], check=True); open(f+'.txt', 'w').write(bb)
F = np.asarray(Image.open(f).convert('RGB')).astype(float); F = np.dstack([gaussian_filter(F[..., i], 1.3) for i in range(3)]); jas = F.mean(2); ziel = F[..., 1]/np.maximum(jas, 1); ciepl = (F[..., 0]-F[..., 2])/np.maximum(jas, 1)
# wierzchołki koron
G = gaussian_filter(C, 1.0); szczyt = (G == maximum_filter(G, size=5)) & (G > 3.2); iz, ix = np.where(szczyt); h = np.maximum(C[iz, ix], G[iz, ix]); o = -h.argsort(kind='stable')[::-1]; o = np.argsort(-h); iz, ix, h = iz[o], ix[o], h[o]
# za gęste szczyty jednej korony odpadają: wysokie drzewo zajmuje więcej miejsca
from scipy.spatial import cKDTree
pt = np.c_[ix, iz].astype(float); t = cKDTree(pt); zyje = np.ones(len(pt), bool); prom = np.clip(1.4+h*.095, 1.8, 4.6)
for i in range(len(pt)):
    if zyje[i]:
        for j in t.query_ball_point(pt[i], prom[i]):
            if j > i: zyje[j] = False
ix, iz, h = ix[zyje], iz[zyje], h[zyje]; x, z = X[0, 0]+ix, Z[0, 0]+iz
dd, ni = cKDTree(RX).query(np.c_[x, z]); hw = T['hw'][ni]; most = np.zeros(len(R), bool)
for a, b in dod['mosty']: most[max(0, int(a)-4):int(b)+5] = True
kor = (dd < hw+1.35) | (most[ni] & (dd < hw+4)); x, z, h, dd, ix, iz = [v[~kor] for v in (x, z, h, dd, ix, iz)]
jj, cp, zz = jas[iz, ix], ciepl[iz, ix], ziel[iz, ix]; prog = np.percentile(jj, 34); iglak = (jj < prog) & (cp < .22) & (h > 5); print('drzew przy i pod koroną drogi odrzucone', int(kor.sum()), '| iglaste %.0f%%' % (iglak.mean()*100))
zost = (dd < 120) | (r.random(len(x)) < np.clip(.62-(dd-120)/1400, .3, .62)); x, z, h, dd, iglak = [v[zost] for v in (x, z, h, dd, iglak)]
# 0 świerk wysoki, 1 świerk z gałęziami do ziemi, 2-3 buk, 4 młode
brzeg = maximum_filter((G < 2).astype(np.uint8), size=9)[iz[zost], ix[zost]] > 0; typ = np.where(iglak, np.where((h > 17) & ~brzeg, 0, 1), np.where(h < 10, 4, np.where(brzeg | (r.random(len(h)) < .35), 3, 2))); skala = np.where(dd > 140, 1.18, 1.)
A = np.c_[np.round((x-x0)*16), np.round((z-z0)*16), np.round(h*skala*200), typ].astype('<u2'); print('drzew', len(A), 'typy', np.bincount(typ).tolist(), 'do 15 m od osi:', int((dd < 15).sum()))
KR = 6.; nmx, nmz = int(W/KR)+1, int(D/KR)+1; las = (gaussian_filter(np.where(C > 4, 1., 0.), 3)[::6, ::6][:nmz, :nmx] > .42); q = np.zeros((nmz, nmx), np.uint8); q[:las.shape[0], :las.shape[1]] = las*255
# rzeka i tory
wo = Image.new('L', (nx, nz), 0); dw = ImageDraw.Draw(wo)
def pier(cz):
    cz = [list(c) for c in cz if c]; o = []
    while cz:
        a = cz.pop()
        while a[0] != a[-1]:
            i = next((i for i, c in enumerate(cz) if a[-1] in (c[0], c[-1])), None)
            if i is None: break
            c = cz.pop(i); a += (c if c[0] == a[-1] else c[::-1])[1:]
        o.append(a)
    return o
for e in J:
    if tg(e).get('natural') != 'water': continue
    for a in ([geo(e)] if e['type'] == 'way' else pier([[(p['lat'], p['lon']) for p in q.get('geometry', [])] for q in e.get('members', []) if q.get('role') != 'inner'])):
        if len(a) > 2: dw.polygon([((v[0]-x0)/dx, (v[1]-z0)/dx) for v in map(mt.xz, a)], fill=255)
tory = [np.round([mt.xz(p) for p in geo(e)], 1).tolist() for e in J if tg(e).get('railway') == 'rail' and e['type'] == 'way']
slupy = []
for e in J:
    if tg(e).get('power') == 'pole' and e['type'] == 'node': p = np.array(mt.xz((e['lat'], e['lon']))); q_ = np.hypot(*(RX-p).T); (q_.min() < 120) and slupy.append([round(float(p[0]), 1), round(float(p[1]), 1)])
xl = next((i for i in [None]), None); LI = [w for w in mt.W if mt.tg(w).get('name') == 'Skalica']; pk = np.array([mt.xz((p['lat'], p['lon'])) for w in LI for p in w['geometry']]); dl, _ = cKDTree(pk).query(RX); lin = int(np.argmax(dl < 6)) if (dl < 6).any() else 10**6
dod.update(linie=lin, tory=tory, slupy=slupy); json.dump(dod, open(O+'/dod.json', 'w')); np.savez_compressed(O+'/las.npz', M=q, KR=KR, drzewa=A, woda=(np.array(wo) > 0).astype(np.uint8)); json.dump(bud, open(O+'/budynki.json', 'w'), ensure_ascii=False)
print('las %.0f%%' % ((q > 0).mean()*100), '| budynków do 170 m:', len(bud), '| woda', int((np.array(wo) > 0).sum()), 'pól | torów', len(tory), '| słupów', len(slupy), '| linie na jezdni od', lin, 'm')
v = Image.fromarray(np.clip(F*.75, 0, 255).astype(np.uint8)); g = ImageDraw.Draw(v); K = {0: (20, 90, 40), 1: (40, 140, 60), 2: (150, 220, 60), 3: (190, 240, 90), 4: (240, 230, 120)}
for a in A[::1]: X_, Z_ = a[0]/16, a[1]/16; g.point((X_, Z_), fill=K[int(a[3])])
g.line([(a-x0, b-z0) for a, b in RX], fill=(255, 30, 90), width=3)
for b in bud: g.polygon([(a-x0, c-z0) for a, c in b['pkt']], outline=(80, 200, 255))
v.save(t1.B+'las1.jpg', quality=88); c = RX[1600]-[x0, z0]; v.crop((int(c[0]-250), int(c[1]-170), int(c[0]+250), int(c[1]+170))).resize((1500, 1020), Image.LANCZOS).save(t1.B+'las1-g.jpg', quality=88)
