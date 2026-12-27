# Stelvio 1:1, krok 1: ze zdjęcia lotniczego 20 cm odczytuje oś, szerokość asfaltu i każdy blok kamiennego murka. Wynik: build/teren/os.npz
import os, sys, json, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); os.environ['TRASA'] = 'stelvio'; import bz
from droga import trasa, xz
from scipy.ndimage import gaussian_filter1d, median_filter, uniform_filter1d
B = os.path.expanduser('~/zjazd/build/'); DS = .25; KON = 7000.; o = np.arange(-8, 8.01, .1); m0 = len(o)//2
def rozprostuj(Q, orto=bz.orto): t = np.arctan2(np.gradient(Q[:, 1]), np.gradient(Q[:, 0])); return orto(Q[:, :1]-np.sin(t)[:, None]*o, Q[:, 1:]+np.cos(t)[:, None]*o), t
def rowno(Q): d = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; q = np.arange(0, d[-1], DS); return np.c_[np.interp(q, d, Q[:, 0]), np.interp(q, d, Q[:, 1])]
def brzegi(R):
    """Od środka na zewnątrz: biała linia (jaśniej) albo cień murka (ciemniej). Zwraca brzeg asfaltu i czy murek, dla lewej i prawej."""
    L = np.nan_to_num(R).mean(2); L = uniform_filter1d(L, 5, axis=0); ref = median_filter(np.median(L[:, m0-15:m0+16], 1), 61); w = []
    for st in (-1, 1):
        D = L[:, m0::st]-ref[:, None]; D = D[:, :81]; zle = np.abs(D) > 24; zle[:, :12] = False; zle &= np.roll(zle, -1, 1); i = np.where(zle.any(1), zle.argmax(1), -1); ok = i > 0; ii = np.clip(i, 0, 78); r = np.arange(len(D)); ciemny = ok & (D[r, ii] < 0)
        kon = ii.copy()
        trwa = ciemny.copy()
        for n in range(1, 24): j = np.clip(ii+n, 0, 80); trwa &= D[r, j] < -30; kon = np.where(trwa, j, kon)   # murek stoi tam, gdzie kończy się jego cień
        w.append((np.where(ok, np.where(ciemny, kon*.1+.05, ii*.1+.22), np.nan), ciemny & (kon-ii >= 3)))
    return w
def dziury(v, ile): ok = ~np.isnan(v); x = np.arange(len(v)); return gaussian_filter1d(median_filter(np.interp(x, x[ok], v[ok]), int(ile/DS)|1), 1.5/DS)
if __name__ == '__main__':
    P = trasa(); W = {w['id']: [xz(p['lat'], p['lon']) for p in w['geometry']] for w in json.load(open(os.path.expanduser('~/zjazd/dane/osm/stelvio.json')))['elements'] if w['type'] == 'way'}
    G = np.array(W[310699113])[::-1]; k = G[0]-G[1]; P = np.r_[[G[0]+k/np.hypot(*k)*25], G[:-1], P]                     # wstecz do placu na przełęczy, żeby za startem też była droga
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; q = np.arange(0, KON, DS); Q = gaussian_filter1d(np.c_[np.interp(q, d, P[:, 0]), np.interp(q, d, P[:, 1])], 5, axis=0, mode='nearest'); Q = rowno(Q)
    for it in range(4):
        R, t = rozprostuj(Q); (l, ml), (p, mp) = brzegi(R); Lb, Pb = dziury(l, 7), dziury(p, 7); c = np.clip((Pb-Lb)/2, -1.2, 1.2); print('przebieg', it, 'odczytane lewo %.0f%% prawo %.0f%%' % ((~np.isnan(l)).mean()*100, (~np.isnan(p)).mean()*100), 'oś przesunięta śr. %.2f m' % np.abs(c).mean(), 'asfalt %.1f..%.1f m, mediana %.2f' % (*np.percentile(Lb+Pb, [2, 98]), np.median(Lb+Pb)), 'murek w cieniu: lewo %.0f%% prawo %.0f%%' % (ml.mean()*100, mp.mean()*100))
        if it < 3: Q = Q+np.c_[-np.sin(t), np.cos(t)]*c[:, None]; Q = rowno(gaussian_filter1d(Q, 4 if it < 2 else 3, axis=0, mode='nearest'))
    # bloki murka: w cieniu murka przerwa świeci jasno
    L = np.nan_to_num(R).mean(2); bl = []
    for st, v, m in ((-1, Lb, ml), (1, Pb, mp)):
        N = len(v); r = np.arange(N); g = np.min([L[r, np.clip((m0+st*(v-w)*10).round().astype(int), 0, 160)] for w in (.25, .4, .55)], 0); lo = median_filter(g, 41); hi = 110; cz = uniform_filter1d(m.astype(float), 41) > .45; pr = cz & (g > np.minimum(lo+26, hi)); s = 0
        while s < N:
            if not cz[s]: s += 1; continue
            e = s
            while e < N and cz[e]: e += 1
            k = [s]+[i for i in range(s+1, e) if pr[i] and not pr[i-1]]+[e]
            for a, b in zip(k, k[1:]):
                while a < b and pr[a]: a += 1
                if b-a >= 4: bl.append((st, a*DS, b*DS))
            s = e
    bl = np.array(bl); dl = bl[:, 2]-bl[:, 1]; print('bloków w cieniu:', len(bl), 'długość mediana %.2f m, 10%%..90%%: %.2f..%.2f' % (np.median(dl), *np.percentile(dl, [10, 90])), 'rozstaw mediana %.2f' % np.median([b[1]-a[1] for a, b in zip(bl, bl[1:]) if a[0] == b[0] and b[1]-a[2] < 1.5]))
    np.savez_compressed(B+'teren/os.npz', bl=bl, Q=Q, L=Lb, P=Pb, ml=ml, mp=mp, R=np.nan_to_num(R).astype(np.uint8))
    from PIL import Image, ImageDraw
    I = np.nan_to_num(R).astype(np.uint8).transpose(1, 0, 2).copy(); 
    for v, s, m in ((Lb, -1, ml), (Pb, 1, mp)):
        j = np.clip((m0+s*v*10).astype(int), 0, 160); I[j, np.arange(len(v))] = np.where(m[:, None], [255, 0, 200], [0, 255, 255])
    for st, a, b in bl: j = m0+int(st*np.interp((a+b)/2/DS, np.arange(len(Lb)), Lb if st < 0 else Pb)*10)+int(st)*6; I[int(np.clip(j, 0, 160)), int(a/DS):int(b/DS)] = [255, 160, 0]
    I[m0, ::6] = [255, 255, 0]; W = Image.new('RGB', (1600, 6*330))
    for n, a in enumerate((330, 940, 1960, 3000, 4500, 6000)): W.paste(Image.fromarray(I[:, a*4:a*4+800]).resize((1600, 322)), (0, n*330))
    W.save(B+'os.jpg', quality=88)
