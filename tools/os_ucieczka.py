# Ucieczka, krok 1: ze zdjęcia swisstopo odczytuje oś i szerokość podjazdu od strony Bormio i skleja je z drogą zjazdu.
# Wynik: build/teren-ucieczka/os.npz, wiersze co 1 m: ogon za startem, podjazd, przełęcz, dalej dokładnie wiersze Stelvio.
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); os.environ['TRASA'] = 'ucieczka'; import droga, ch
from os_stelvio import rozprostuj, brzegi, rowno, DS, m0
from scipy.ndimage import gaussian_filter1d, median_filter
B = os.path.expanduser('~/zjazd/build/'); OUT = B+'teren-ucieczka/'; os.makedirs(OUT, exist_ok=True)
OGON, WSP = 1480., 104      # gdzie zaczyna się asfalt (m poniżej przełęczy po osi OSM) i od którego metra Stelvio droga jest co do liczby ta sama
ss = lambda a, b, t: (lambda q: q*q*(3-2*q))(np.clip((t-a)/(b-a), 0, 1))
def dziury(v, ile): ok = ~np.isnan(v); x = np.arange(len(v)); return gaussian_filter1d(median_filter(np.interp(x, x[ok], v[ok]), int(ile/DS)|1), 2/DS)
def czytaj(Q):
    R, t = rozprostuj(Q, ch.orto); R = np.nan_to_num(R); barwa = R[..., 0]-R[..., 2]; sr = np.median(barwa[:, m0-15:m0+16], 1)[:, None]      # trawa i ziemia są cieplejsze od asfaltu, a czasem tak samo jasne
    (l, _), (p, _) = brzegi(R+(np.clip(barwa-sr-14, 0, 12)*4)[..., None]); return R, t, dziury(l, 17), dziury(p, 17)
def bormio():
    """Droga SS38 od przełęczy w stronę Bormio, sklejona z odcinków OSM."""
    W = {w['id']: [(p['lat'], p['lon']) for p in w['geometry']] for w in json.load(open(os.path.expanduser('~/zjazd/dane/osm/stelvio.json')))['elements'] if w['type'] == 'way'}; P = [W[767626960][-1]]
    for i in (310699113, 801316205, 801048959, 406043336, 537938655, 184815465, 1408911174, 73261783, 1181320300, 172951992, 434566256): g = W[i] if W[i][0] == P[-1] else W[i][::-1]; assert g[0] == P[-1], i; P += g[1:]
    return np.array([droga.xz(*p) for p in P])
if __name__ == '__main__':
    P = bormio(); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; S = np.load(B+'teren/teren.npz'); Rs = S['R'][:, [0, 2]]
    a = np.arange(OGON, 6, -1.); Q = np.r_[np.c_[np.interp(a, d, P[:, 0]), np.interp(a, d, P[:, 1])], Rs[70:160]]; Q = rowno(gaussian_filter1d(rowno(Q), 8, axis=0, mode='nearest'))
    for it in range(5):
        R, t, Lb, Pb = czytaj(Q); c = np.clip((Pb-Lb)/2, -1.2, 1.2); print('przebieg', it, 'oś przesunięta śr. %.2f m' % np.abs(c).mean(), 'asfalt %.1f..%.1f m, mediana %.2f' % (*np.percentile(Lb+Pb, [2, 98]), np.median(Lb+Pb)))
        if it == 4: break
        q = Q+np.c_[-np.sin(t), np.cos(t)]*c[:, None]; g1, g2 = [gaussian_filter1d(q, w/DS, axis=0, mode='nearest') for w in (1.2, 6)]; s = np.arange(len(Q))*DS; w = (ss(1235, 1260, s)*(1-ss(1465, 1490, s)))[:, None]; Q = rowno(g1*(1-w)+g2*w)      # między hotelami ludzie i stragany zasłaniają brzegi, więc tam oś jest gładsza
    # sklejenie: na 40 m przed WSP oś przechodzi w oś Stelvio
    i = np.hypot(*(Q-Rs[WSP]).T).argmin(); n = i-int(45/DS); s = np.arange(len(Q))*DS; sst = WSP-(i-np.arange(len(Q)))*DS; cel = np.c_[np.interp(sst, np.arange(len(Rs)), Rs[:, 0]), np.interp(sst, np.arange(len(Rs)), Rs[:, 1])]; w = ss(WSP-32, WSP-4, sst)[:, None]; od = np.hypot(*(Q-cel).T)
    print('oś zjazdu w obu zdjęciach (Stelvio %d..%d m): różnica śr. %.2f m, największa %.2f m' % (WSP, WSP+40, od[i:i+160].mean(), od[i:i+160].max())); J = Q*(1-w)+cel*w; J = np.r_[J[:i], Rs[WSP:WSP+1]]; dl = np.r_[0, np.cumsum(np.hypot(*np.diff(J, axis=0).T))]; n = int(round(dl[-1])); q = np.linspace(0, dl[-1], n+1); XZ = np.r_[np.c_[np.interp(q, dl, J[:, 0]), np.interp(q, dl, J[:, 1])][:-1], Rs[WSP:]]
    przes = n-WSP; asf = np.interp(np.arange(n), s*n/dl[-1], (Lb+Pb)/2); u = np.arange(n); w = ss(1236, 1256, u)*(1-ss(przes+60, przes+90, u)); asf = asf*(1-w)+3.45*w; print('przes', przes, 'rozstaw wierszy %.4f m' % (dl[-1]/n))
    np.savez_compressed(OUT+'os.npz', XZ=XZ, asf=asf, przes=przes, R=R.astype(np.uint8), L=Lb, P=Pb, Q=Q)
    from PIL import Image, ImageDraw
    I = R.astype(np.uint8).transpose(1, 0, 2).copy()
    for v, st in ((Lb, -1), (Pb, 1)): j = np.clip((m0+st*v*10).astype(int), 0, 160); I[j, np.arange(len(v))] = [0, 255, 255]
    I[m0, ::6] = [255, 255, 0]; n = int(np.ceil(I.shape[1]/800)); W = Image.new('RGB', (1600, n*330)); D = ImageDraw.Draw(W)
    for k in range(n):
        g = I[:, k*800:(k+1)*800]; W.paste(Image.fromarray(g).resize((g.shape[1]*2, 322)), (0, k*330))
        for m in range(0, 200, 20): D.text((m*8+2, k*330+2), str(k*200+m), fill=(255, 255, 0))
    W.save(B+'ucieczka/os.jpg', quality=88)
    # przełęcz z góry
    x0, z0, x1, z1 = -1450, 300, -1150, 560; X, Z = np.meshgrid(np.arange(x0, x1, .2), np.arange(z0, z1, .2)); W = Image.fromarray(np.nan_to_num(ch.orto(X, Z)).astype(np.uint8)); D = ImageDraw.Draw(W); px = lambda p: [((a-x0)*5, (b-z0)*5) for a, b in p]; th = np.arctan2(np.gradient(XZ[:, 1]), np.gradient(XZ[:, 0])); A = np.r_[asf, S['hw'][WSP:]+.5]
    for st in (-1, 1): D.line(px(XZ[:przes+200]+(np.c_[-np.sin(th), np.cos(th)]*(st*A)[:, None])[:przes+200]), fill=(0, 255, 255), width=2)
    for m in range(1100, przes+200, 20): p = px(XZ[m:m+1])[0]; D.ellipse([p[0]-3, p[1]-3, p[0]+3, p[1]+3], fill=(255, 0, 80)); D.text((p[0]+6, p[1]-6), str(m), fill=(255, 255, 0))
    for e in json.load(open(B+'../dane/osm/stelvio-otoczenie.json'))['elements']:
        if 'geometry' in e and ('building' in e.get('tags', {}) or 'barrier' in e.get('tags', {})): D.line(px([droga.xz(p['lat'], p['lon']) for p in e['geometry']]), fill=(255, 140, 0) if 'building' in e['tags'] else (255, 0, 255), width=2)
    W.save(B+'ucieczka/przelecz.jpg', quality=88)
