# Kibice na podjeździe: z postaci i ruchów Microsoft Rocketbox (MIT) robi m/kibice.dat (siatki w 4 stopniach, kości, ruchy) i m/kibice.webp (jeden wspólny obraz).
# Kolejno: 1. blender -b --factory-startup -P tools/kibice_blender.py -- dane/rocketbox dane/rocketbox/wynik postacie (i drugi raz: ruchy)
#          2. npm install --prefix <katalog MO> meshoptimizer;  3. .venv/bin/python tools/kibice.py <katalog MO> [siatki] [obraz]
import sys, os, glob, json, gzip, struct, subprocess, numpy as np
from PIL import Image
from scipy import ndimage as nd
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; R = D + 'dane/rocketbox/'; WY = R + 'wynik/'; MO = sys.argv[1]; CO = sys.argv[2:] or ['siatki', 'obraz']
# postać: [góra ubrania: prostokąty w obrazie ciała /480 i warunek na kolor], [dół], średnio jaki kolor miała
skora = lambda c: (c[..., 0] > .42) & (c[..., 0] - c[..., 2] > .16) & (c[..., 0] > c[..., 1] * 1.12)
bez = lambda c: ~skora(c); wsz = lambda c: np.ones(c.shape[:2], bool); lum = lambda c: c @ [.3, .59, .11]
NOGI = [[0, 0, 146, 203], [334, 0, 480, 203]]
POSTACIE = {
  'Male_Adult_01': ([[150, 0, 330, 445], [0, 203, 152, 302], [328, 203, 480, 302]], bez, [[0, 0, 147, 122], [333, 0, 480, 122]], wsz),
  'Male_Adult_04': ([[135, 0, 350, 398], [0, 203, 152, 402], [330, 203, 480, 402]], lambda c: lum(c) < .27, NOGI, wsz),
  'Male_Adult_05': ([[130, 0, 352, 408]], lambda c: (lum(c) > .30) & (c[..., 0] > c[..., 1] * 1.05), NOGI, wsz),
  'Male_Adult_16': ([[150, 0, 330, 425], [0, 203, 152, 281], [328, 203, 480, 281]], bez, NOGI, wsz),
  'Male_Adult_17': ([[145, 0, 335, 480], [0, 203, 150, 372], [330, 203, 480, 372]], lambda c: c[..., 2] > c[..., 0] * 1.6 + .05, NOGI, wsz),
  'Sports_Male_04': ([[150, 0, 330, 415]], bez, [[0, 0, 146, 92], [334, 0, 480, 92]], wsz),
  'Female_Adult_08': ([[158, 0, 322, 372]], bez, [[0, 283, 142, 480], [320, 283, 480, 480]], lambda c: c[..., 2] > c[..., 0] * .95),
  'Female_Adult_12': ([[0, 125, 480, 238], [152, 0, 328, 480]], lambda c: (lum(c) < .24) & (np.ptp(c, axis=-1) < .09), [[0, 235, 152, 354], [328, 235, 480, 354]], lambda c: (lum(c) < .42) & (c[..., 2] > c[..., 0])),
  'Female_Adult_17': ([[128, 0, 342, 432]], lambda c: c[..., 1] > c[..., 0] * 1.1, [[0, 263, 160, 480], [320, 263, 480, 480]], lambda c: c[..., 2] > c[..., 0]),
  'Sports_Female_02': ([[150, 0, 330, 392]], lambda c: bez(c) & (np.ptp(c, axis=-1) < .10), [[0, 247, 152, 480], [324, 247, 480, 480]], wsz),
}
NAZWY = list(POSTACIE); KC, KG, KO = 512, 512, 256 # boki kafli: ciało, głowa, włosy
ATL = (KC * 5, KC * 2 + KG * 2 + KO)
def kafel(i, m): return (i % 5 * KC, i // 5 * KC, KC) if m == 0 else (i % 5 * KG, 2 * KC + i // 5 * KG, KG) if m == 1 else (i * KO, 2 * KC + 2 * KG, KO)
LOD = [dict(cialo=2100, glowa=1300, wlosy=260), dict(cialo=820, glowa=420, wlosy=110), dict(razem=420), dict(razem=130, wagi=[.1, .1, .1, .05, .05])]
def strefy(n): # 0 nic, 1 góra, 2 dół ubrania; w rozdzielczości 1024
    c = np.asarray(Image.open(glob.glob(f'{R}modele/{n}/*_body_color.tga')[0]).convert('RGB').resize((1024, 1024), Image.LANCZOS), np.float32) / 255; g, wg, d, wd = POSTACIE[n]; m = np.zeros((1024, 1024), np.uint8); f = 1024 / 480
    for nr, pr, w in ((2, d, wd), (1, g, wg)):
        ok = nd.binary_opening(nd.binary_closing(w(c), iterations=2), iterations=1)
        for x0, y0, x1, y1 in pr: s = np.s_[int(y0 * f):int(y1 * f), int(x0 * f):int(x1 * f)]; m[s] = np.where(ok[s], nr, m[s])
    return c, m
def okt(n): # normalna w dwóch bajtach
    n = n / (np.abs(n).sum(1)[:, None] + 1e-9); a = n[:, :2].copy(); z = n[:, 2] < 0; s = np.where(n[:, :2] >= 0, 1, -1); a[z] = ((1 - np.abs(n[:, 1::-1])) * s)[z]; return np.clip(np.round(a * 127), -127, 127).astype(np.int8)

dane, blok = [], []; off = 0
def dodaj(n, a): # tablice idą planarnie (bajt po bajcie), bo tak gzip widzi powtórki
    global off
    a = np.ascontiguousarray(a); b = np.frombuffer(a.tobytes(), np.uint8).reshape(-1, a.dtype.itemsize).T.tobytes() if a.dtype.itemsize > 1 else a.tobytes(); dane.append(dict(n=n, t=str(a.dtype), k=list(a.shape), o=off)); blok.append(b); off += len(b)
rozn = lambda a: np.diff(a.astype(np.int32), axis=0, prepend=np.zeros((1,) + a.shape[1:], np.int32))
def zz(a, t): a = a.astype(np.int64); u = (a << 1) ^ (a >> 63); assert u.max() < 2 ** (8 * np.dtype(t).itemsize), u.max(); return u.astype(t) # małe liczby dodatnie i ujemne

if 'siatki' in CO:
    TMP = WY + 'upr/'; os.makedirs(TMP, exist_ok=True); [os.remove(f) for f in glob.glob(TMP + '*')]; Z = {}
    for i, n in enumerate(NAZWY):
        w = np.load(f'{WY}{n}.npz'); S = lambda **k: sum(w['S_' + a] * v for a, v in k.items()); LP = lambda a, v: {a + 'Left': v, a + 'Right': v}
        mina = S(**LP('MouthSmile', .42), **LP('CheekSquint', .35), **LP('EyeSquint', .15), **LP('MouthUpperUp', .10)); krzyk = S(JawOpen=.62, BrowInnerUp=.45, **LP('MouthSmile', .50), **LP('CheekSquint', .4), **LP('MouthUpperUp', .42), **LP('BrowOuterUp', .5), **LP('MouthLowerDown', .30)) - mina
        P = w['P'] + mina; V, uv, N, mat = w['V'], w['uv'], w['N'], np.repeat(w['mat'], 3); po = np.array([0 if 'body' in q else 1 if 'head' in q else 2 for q in w['nazwy']])[mat]
        # wierzchołek = miejsce + uv + normalna; blisko leżące normalne tego samego miejsca sklejają się
        kl = np.c_[V, np.round(uv * 4096), po, np.round(N * 3)].astype(np.int64); _, pier, odw = np.unique(kl, axis=0, return_index=True, return_inverse=True); odw = odw.ravel(); Nw = np.zeros((len(pier), 3)); np.add.at(Nw, odw, N); Nw /= np.linalg.norm(Nw, axis=1)[:, None] + 1e-9; Vw, uw, mw = V[pier], uv[pier] % 1.0, po[pier]
        I = odw.reshape(-1, 3); m3 = mw[I[:, 0]]; cz = [I[m3 == k] for k in range(3)]; A = np.c_[Nw, uw * [1, 1]].astype(np.float32); Pw = P[Vw].astype(np.float32)
        json.dump(dict(n=n, nv=len(pier), czesci=[(q, len(c)) for q, c in zip(('cialo', 'glowa', 'wlosy'), cz)], lod=LOD), open(f'{TMP}{n}.we.json', 'w')); open(f'{TMP}{n}.we.bin', 'wb').write(Pw.tobytes() + A.tobytes() + b''.join(c.astype(np.uint32).tobytes() for c in cz))
        Z[n] = dict(P=Pw, N=Nw, uv=uw, m=mw, W=w['W'][Vw], K=krzyk[Vw], bP=w['bP'], bQ=w['bQ'], bE=w['bE'])
    subprocess.run(['node', D + 'tools/kibice_upr.mjs', TMP, MO], check=True); post = []
    for i, n in enumerate(NAZWY):
        z = Z[n]; ile = json.load(open(f'{TMP}{n}.wy.json')); X = np.fromfile(f'{TMP}{n}.wy.bin', np.uint32); L = np.split(X, np.cumsum(ile)[:-1]); _, st = strefy(n)
        kol = np.full(len(z['P']), -1); u, pier = np.unique(X, return_index=True); kol[u[np.argsort(pier)]] = np.arange(len(u)); w = np.argsort(pier); w = u[w]
        # klasa trójkąta: 0 bez zmian, 1 góra ubrania, 2 dół, 3 skóra i twarz, 4 włosy z przezroczystością
        def klasy(I): T = I.reshape(-1, 3); c = z['uv'][T].mean(1); m = z['m'][T[:, 0]]; s = st[np.clip(((1 - c[:, 1]) * 1024).astype(int), 0, 1023), np.clip((c[:, 0] * 1024).astype(int), 0, 1023)]; rog = np.array([st[np.clip(((1 - z['uv'][T[:, k], 1]) * 1024).astype(int), 0, 1023), np.clip((z['uv'][T[:, k], 0] * 1024).astype(int), 0, 1023)] for k in range(3)] + [s, s]); g = (rog == 1).sum(0); d = (rog == 2).sum(0); return np.where(m == 1, 3, np.where(m == 2, 4, np.where((g == 0) & (d == 0), 0, np.where(g >= d, 1, 2)))).astype(np.uint8)
        P = z['P'][w]; q = np.c_[P[:, 0], P[:, 2], P[:, 1]]; nn = z['N'][w]; nn = np.c_[nn[:, 0], nn[:, 2], nn[:, 1]] # w grze: x w lewo postaci, y w górę, z w tył; przód patrzy na -z
        q[:, 0] *= -1; nn[:, 0] *= -1 # obrót zamiast odbicia (układ gry jest prawoskrętny)
        dodaj(f'P{i}', zz(rozn(np.round(q * 15000)), np.uint16)); dodaj(f'N{i}', okt(nn)); m = z['m'][w]; T = np.array([kafel(i, k) for k in range(3)])[m]; at = (T[:, :2] + np.c_[z['uv'][w][:, 0], 1 - z['uv'][w][:, 1]] * T[:, 2:]) / ATL; dodaj(f'U{i}', np.round(at * 65535).astype(np.uint16))
        W = z['W'][w]; b = np.argsort(-W, axis=1)[:, :3]; v = np.take_along_axis(W, b, 1); v /= v.sum(1)[:, None]; v = np.round(v * 255).astype(int); v[:, 0] = 255 - v[:, 1] - v[:, 2]; b = np.where(v == 0, b[:, :1], b); dodaj(f'B{i}', b.astype(np.uint8).T); dodaj(f'W{i}', v[:, 1:].astype(np.uint8).T)
        K = z['K'][w]; K = np.c_[-K[:, 0], K[:, 2], K[:, 1]]; dodaj(f'K{i}', np.clip(np.round(K * 2500), -127, 127).astype(np.int8).T)
        for l, I in enumerate(L): dodaj(f'I{i}_{l}', zz(rozn(kol[I].reshape(-1, 3)), np.uint16)); dodaj(f'C{i}_{l}', klasy(I))
        bp = z['bP']; bq = z['bQ']; e = z['bE'].mean(0); post.append(dict(n=n, nv=len(w), k=int('Female' in n), oczy=np.round([-e[0], e[2], e[1]], 4).tolist(), bP=np.round(np.c_[-bp[:, 0], bp[:, 2], bp[:, 1]], 5).tolist(), bQ=np.round(np.c_[-bq[:, 1], bq[:, 3], bq[:, 2], bq[:, 0]], 6).tolist())); print(n, 'w', len(w), 'tr', [len(x) // 3 for x in L], 'krzyk max', np.abs(K).max().round(3), 'klasy', np.bincount(klasy(L[0]), minlength=5))
    # ruchy: [plik, od, do (sekundy), rodzaj]
    RUCHY = [('m_claphands_01', .6, 4.5, 'klask'), ('m_claphands_02', 1.0, 7.2, 'klask'), ('f_claphands_01', .9, 6.2, 'klask'), ('f_claphands_02', 1.0, 9.0, 'klask'), ('m_cheer_01', 2.4, 7.0, 'dopinguje'), ('m_cheer_01', 11.3, 19.2, 'dopinguje'), ('m_cheer_02', .5, 9.5, 'szal'), ('m_cheer_02', 9.7, 20.0, 'szal'), ('m_cheer_04', .8, 3.8, 'rece'), ('m_cheer_05', .5, 3.0, 'dopinguje'), ('m_cheer_05', 3.7, 5.8, 'dopinguje'), ('f_cheer_01', 1.0, 7.0, 'dopinguje'), ('f_cheer_02', .8, 8.0, 'szal'), ('f_cheer_02', 8.4, 16.2, 'szal'), ('f_cheer_05', .8, 4.7, 'dopinguje'),
             ('m_wave_01', .7, 1.9, 'macha'), ('m_wave_02', 1.0, 4.9, 'rece'), ('f_wave_01', 1.1, 2.3, 'macha'), ('f_wave_02', 1.2, 6.5, 'rece'), ('m_idle_look_around_01', 0, 4.6, 'stoi'), ('m_idle_neutral_01', 2, 7.5, 'stoi'), ('f_idle_look_around_01', 0, 4.4, 'stoi'), ('f_idle_neutral_02', 2, 7, 'stoi'), ('m_run_fast_01', 0, 9, 'bieg'), ('m_run_neutral_01', 0, 9, 'bieg'), ('f_run_neutral_01', 0, 9, 'bieg')]
    ru = []
    for i, (f, a, b, r) in enumerate(RUCHY):
        w = np.load(f'{WY}ruch_{f}.npz'); Q, P = w['Q'], w['P'][:, 0]; k0, k1 = int(a * 15), min(len(Q), int(b * 15) + 1)
        if r == 'bieg': krok = (P[-1, 1] - P[0, 1]) / (len(Q) - 1); P = P - np.outer(np.arange(len(Q)), [0, krok, 0]); v = abs(krok) * 15
        Q, P = Q[k0:k1], P[k0:k1].copy(); P[:, :2] -= P[0, :2] if r != 'bieg' else P[:, :2].mean(0); Q = np.stack([-Q[..., 1], Q[..., 3], Q[..., 2], Q[..., 0]], -1); s = np.ones(Q.shape[1])
        for t in range(1, len(Q)): z = np.sign((Q[t] * Q[t - 1]).sum(-1)); z[z == 0] = 1; Q[t] *= z[:, None]
        q = np.round(Q * 4000).astype(int); dodaj(f'Q{i}', zz(np.diff(q, axis=0, prepend=0), np.uint16).transpose(1, 2, 0)); dodaj(f'R{i}', zz(rozn(np.round(np.c_[-P[:, 0], P[:, 2], P[:, 1]] * 5000)), np.uint16).T); ru.append(dict(n=f, r=r, ile=len(Q), **({'v': round(float(v), 2)} if r == 'bieg' else {})))
    kosci = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 8, 9, 10, 9, 3, 13, 14, 15, 16, 17, 16, 0, 20, 21, 22, 0, 24, 25, 26]; h = json.dumps(dict(kosci=kosci, postacie=post, ruchy=ru, dane=dane), separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); g = gzip.compress(struct.pack('<I', len(h)) + h + b''.join(blok), 9); open(D + 'build/gra/m/kibice.dat', 'wb').write(g); print('kibice.dat', round(len(g) / 1e3), 'KB, klatek ruchu', sum(r['ile'] for r in ru))
    roz = {}
    for q, b in zip(dane, blok): k = q['n'][0]; roz.setdefault(k, []).append(b)
    print({k: round(len(gzip.compress(b''.join(v), 9)) / 1e3) for k, v in roz.items()})

if 'obraz' in CO:
    A = np.zeros((ATL[1], ATL[0], 4), np.float32); A[..., 3] = 1; lin = lambda c: c ** 2.2
    for i, n in enumerate(NAZWY):
        c, st = strefy(n)
        for s in (1, 2): # ubranie: jasność bez koloru, średnia zawsze ta sama, kolor daje gra
            m = st == s
            if not m.any(): continue
            L = lin(c) @ [.2126, .7152, .0722]; sr = np.exp(np.log(L[m] + .004).mean()); x = np.clip((L / sr) * .22, 0, .95) ** (1 / 2.2); c[m] = x[m][:, None]
        mk = nd.gaussian_filter((st > 0).astype(np.float32), .8); x, y, k = kafel(i, 0); w = lambda a, k: np.asarray(Image.fromarray(np.uint8(np.clip(a, 0, 1) * 255)).resize((k, k), Image.LANCZOS), np.float32) / 255; A[y:y + k, x:x + k, :3] = w(c, k); A[y:y + k, x:x + k, 3] = 1 - .6 * w(mk, k)
        h = Image.open(glob.glob(f'{R}modele/{n}/*_head_color.tga')[0]).convert('RGB').resize((KG, KG), Image.LANCZOS); x, y, k = kafel(i, 1); A[y:y + k, x:x + k, :3] = np.asarray(h, np.float32) / 255
        f = glob.glob(f'{R}modele/{n}/*_opacity_color.tga')
        if f: # włosy: kolor rozlany pod przezroczystość, żeby brzegi nie były czarne
            o = np.asarray(Image.open(f[0]).convert('RGBA').resize((1024, 1024), Image.LANCZOS), np.float32) / 255; j = nd.distance_transform_edt(o[..., 3] < .5, return_distances=False, return_indices=True); o[..., :3] = o[..., :3][j[0], j[1]]; o = np.stack([w(o[..., q], KO) for q in range(4)], -1); x, y, k = kafel(i, 2); A[y:y + k, x:x + k] = o; A[y:y + k, x:x + k, 3] = np.clip(o[..., 3] * 1.15, 0, 1)
    # tło kafli: kolor z najbliższego miejsca, bo dalsze poziomy obrazu mieszają sąsiadów
    ciemne = nd.binary_opening(A[..., :3].max(-1) < .02, iterations=2); j = nd.distance_transform_edt(ciemne, return_distances=False, return_indices=True); A[..., :3] = A[..., :3][j[0], j[1]]
    im = Image.fromarray(np.uint8(np.round(np.clip(A, 0, 1) * 255)), 'RGBA'); im.save(D + 'build/gra/m/kibice.webp', quality=74, alpha_quality=70, method=6, exact=True); print('kibice.webp', im.size, round(os.path.getsize(D + 'build/gra/m/kibice.webp') / 1e3), 'KB')
