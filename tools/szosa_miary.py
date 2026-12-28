# obwody ciała w centymetrach (przekroje prostopadłe do kości), do strojenia sylwetki
import numpy as np
from scipy.spatial import ConvexHull
def obwod(P, w, A, B, t):
    u = (B - A) / np.linalg.norm(B - A); c = A + (B - A) * t; q = P[w > .5]; d = (q - c) @ u; q = q[np.abs(d) < .018]; q = q - np.outer((q - c) @ u, u); e1 = np.cross(u, [0, .1, 1]); e1 /= np.linalg.norm(e1); e2 = np.cross(u, e1); X = np.c_[(q - c) @ e1, (q - c) @ e2]; return ConvexHull(X).area * 100
def miary(P, K, W):
    a = {n: k['a'] for n, k in K.items()}; b = {n: k['b'] for n, k in K.items()}; s = lambda *n: sum(W[x] for x in n); r = {}
    tul = s(*[n for n in K if n.startswith(('spine', 'root', 'pelvis', 'breast', 'clavicle', 'shoulder'))]); y = lambda h: (np.array([0, h, 0]), np.array([0, h + .1, 0]))
    r['wzrost'] = np.ptp(P[:, 1]) * 100; r['barki stawy'] = abs(a['upperarm01.R'][0]) * 200; r['barki szer'] = np.ptp(P[np.abs(P[:, 1] - a['upperarm01.R'][1]) < .03][:, 0]) * 100 if False else np.ptp(P[(np.abs(P[:, 1] - a['upperarm01.R'][1] + .02) < .02) & (np.abs(P[:, 0]) < .30)][:, 0]) * 100
    r['klatka'] = obwod(P, tul, *y(a['upperarm01.R'][1] - .13), 0); r['pas'] = min(obwod(P, tul, *y(h), 0) for h in np.arange(.14, .32, .02)); r['biodra'] = max(obwod(P, tul + s('upperleg01.L', 'upperleg01.R'), *y(h), 0) for h in a['upperleg01.R'][1] + np.arange(-.05, .08, .02))
    r['szyja'] = obwod(P, s('neck01', 'neck02', 'neck03'), a['neck01'], b['neck03'], .55)
    z = '.R'; r['udo g'] = obwod(P, s('upperleg01' + z, 'upperleg02' + z), a['upperleg01' + z], a['lowerleg01' + z], .35); r['udo śr'] = obwod(P, s('upperleg01' + z, 'upperleg02' + z), a['upperleg01' + z], a['lowerleg01' + z], .6); r['kolano'] = obwod(P, s('upperleg01' + z, 'upperleg02' + z, 'lowerleg01' + z), a['upperleg01' + z], a['lowerleg01' + z], 1.); r['łydka'] = max(obwod(P, s('lowerleg01' + z, 'lowerleg02' + z), a['lowerleg01' + z], a['foot' + z], t) for t in (.2, .25, .3, .35)); r['kostka'] = obwod(P, s('lowerleg01' + z, 'lowerleg02' + z, 'foot' + z), a['lowerleg01' + z], a['foot' + z], .88)
    r['ramię'] = max(obwod(P, s('upperarm01' + z, 'upperarm02' + z), a['upperarm01' + z], a['lowerarm01' + z], t) for t in (.45, .55, .65)); r['przedramię'] = max(obwod(P, s('lowerarm01' + z, 'lowerarm02' + z), a['lowerarm01' + z], a['wrist' + z], t) for t in (.15, .25, .35)); r['nadgarstek'] = obwod(P, s('lowerarm01' + z, 'lowerarm02' + z, 'wrist' + z), a['lowerarm01' + z], a['wrist' + z], .93)
    L = lambda i, j: np.linalg.norm(a[i + z] - a[j + z]) * 100; r['udo dł'] = L('upperleg01', 'lowerleg01'); r['podudzie dł'] = L('lowerleg01', 'foot'); r['ramię dł'] = L('upperarm01', 'lowerarm01'); r['przedr dł'] = L('lowerarm01', 'wrist'); return r
if __name__ == '__main__':
    from szosa_mh import *
    P, F, K, W, G, _ = wczytaj(dod=DOD); print({k: round(float(v), 1) for k, v in miary(P, K, W).items()})
