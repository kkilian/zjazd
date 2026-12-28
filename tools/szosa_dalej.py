# Dwie najprostsze siatki kolarza dla tłumu (ok. 560 i 200 trójkątów): czyta build/gra/m/szosa.dat i dopisuje do niego siatki 3 i 4.
# Użycie po tools/szosa_model.py: lockf -k -t 1500 build/.kolejka-py .venv/bin/python tools/szosa_dalej.py      (SZOSA=plik: inny plik)
import sys, os, json, struct, subprocess, numpy as np
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; B = D + 'build/szosa/'
if '--blender' in sys.argv:
    import bpy
    w = np.load(B + 'dalej-we.npz'); wy = {}
    for i, ile in enumerate(w['ile']):
        bpy.ops.wm.read_factory_settings(use_empty=True); me = bpy.data.meshes.new('c'); me.from_pydata(w['P'].tolist(), [], w['F'].tolist()); me.validate(); o = bpy.data.objects.new('c', me); bpy.context.collection.objects.link(o); o.select_set(True); bpy.context.view_layer.objects.active = o
        m = o.modifiers.new('d', 'DECIMATE'); m.ratio = float(ile) / len(me.polygons); m.use_symmetry = True; m.symmetry_axis = 'X'; m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
        wy[f'P{i}'] = np.array([v.co[:] for v in o.data.vertices]); wy[f'F{i}'] = np.array([p.vertices[:] for p in o.data.polygons]); print('ciało', len(w['F']), '->', len(wy[f'F{i}']))
    np.savez(B + 'dalej-wy.npz', **wy); sys.exit()
PLIK = os.environ.get('SZOSA') or D + 'build/gra/m/szosa.dat'; b = open(PLIK, 'rb').read(); n = struct.unpack('<I', b[:4])[0]; j = json.loads(b[4:4 + n]); dane = b[4 + n:]; TY = {'Int16': '<i2', 'Uint16': '<u2', 'Uint8': 'u1', 'Int8': 'i1'}
buf = lambda q: np.frombuffer(dane, TY[j['bufory'][q][2]], j['bufory'][q][1], j['bufory'][q][0]).astype(float); K = [k['n'] for k in j['kosci']] + j['rower']; NR = {k: i for i, k in enumerate(K)}; PAL = j['paleta']; SW = np.array([j['szer'], j['wys']])
P = buf('poz2').reshape(-1, 3) / 32000 + [0, .85, 0]; UV = buf('uv2').reshape(-1, 2) / 65535 * SW; KI = buf('ki2').reshape(-1, 4).astype(int); KW = buf('kw2').reshape(-1, 4) / 255; MA = buf('mat2').reshape(-1, 3); F = buf('ix2').astype(int).reshape(-1, 3); F = F[j['siatki'][2]['cz'][0]:]  # samo ciało
wag = np.zeros((len(P), len(K))); [np.add.at(wag, (np.arange(len(P)), KI[:, q]), KW[:, q]) for q in range(4)]
r = np.unique(np.round(P * 4000).astype(int), axis=0, return_index=True, return_inverse=True); Pz = P[r[1]]; Fz = r[2].ravel()[F]; Fz = Fz[(Fz[:, 0] != Fz[:, 1]) & (Fz[:, 1] != Fz[:, 2]) & (Fz[:, 0] != Fz[:, 2])]
np.savez(B + 'dalej-we.npz', P=Pz, F=Fz, ile=[430, 150]); w = subprocess.run(['blender', '-b', '--factory-startup', '-P', os.path.abspath(__file__), '--', '--blender'], capture_output=True, text=True); print('\n'.join(l for l in w.stdout.splitlines() if 'ciało' in l or 'Error' in l)); wy = np.load(B + 'dalej-wy.npz')
def najblizej(p, A, B_, C):  # najbliższy punkt każdego trójkąta: odległość i współrzędne barycentryczne (z grubsza, przez rzut i przycięcie)
    e0, e1, v = B_ - A, C - A, p - A; a, b_, c = (e0 * e0).sum(1), (e0 * e1).sum(1), (e1 * e1).sum(1); d, e = (v * e0).sum(1), (v * e1).sum(1); m = a * c - b_ * b_ + 1e-18; s, t = (c * d - b_ * e) / m, (a * e - b_ * d) / m; s, t = np.clip(s, 0, 1), np.clip(t, 0, 1); z = np.maximum(1, s + t); s, t = s / z, t / z; q = A + e0 * s[:, None] + e1 * t[:, None]; return np.linalg.norm(q - p, axis=1), np.stack([1 - s - t, s, t], 1)
KART = j['karty']; naKarcie = lambda u: next((i for i, k in enumerate(KART.values()) if k[0] <= u[0] <= k[0] + k[2] and k[1] <= u[1] <= k[1] + k[3]), 99); karta = np.array([naKarcie(UV[f].mean(0)) for f in F]); nT = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); nT /= np.linalg.norm(nT, axis=1)[:, None] + 1e-12
def cialo(i):
    X, T = wy[f'P{i}'], wy[f'F{i}']; nn = np.cross(X[T[:, 1]] - X[T[:, 0]], X[T[:, 2]] - X[T[:, 0]]); N = np.zeros_like(X); [np.add.at(N, T[:, q], nn) for q in range(3)]; N /= np.linalg.norm(N, axis=1)[:, None] + 1e-12; nn /= np.linalg.norm(nn, axis=1)[:, None] + 1e-12; rog = []
    for t, f in enumerate(T):
        c = X[f].mean(0); d, _ = najblizej(c, P[F[:, 0]], P[F[:, 1]], P[F[:, 2]]); g = np.argmin(d + .05 * (1 - nT @ nn[t])); m = np.flatnonzero(karta == karta[g]) if karta[g] < 99 else np.array([g]); u0 = UV[F[g]].mean(0)
        for v in f:
            d, w_ = najblizej(X[v], P[F[m, 0]], P[F[m, 1]], P[F[m, 2]]); d = d + .02 * np.abs(UV[F[m]].mean(1) - u0).max(1) / 30; h = np.argmin(d); G = F[m[h]]; W = (wag[G] * w_[h][:, None]).sum(0); I = np.argsort(-W)[:4]; W = W[I] / W[I].sum(); rog.append(np.r_[X[v], N[v], (UV[G] * w_[h][:, None]).sum(0), I, W, (MA[G] * w_[h][:, None]).sum(0) / 255])
    return np.array(rog)
pal = lambda q: [PAL.index(q) * 4 + 2, 179.5]; O = lambda *a: np.array(a, float); BB, TYL, PRZ, GLO = O(0, .27, -.029), O(0, .34, .37), O(0, .34, -.629), O(0, .885, -.4155); SIO = O(0, .965, .165)
def rower(i):
    rog = []
    def tr(T, kol, kosc, sz=.5, me=0., cien=.9, srodek=None):  # trójkąty z normalną od środka
        for A in T:
            A = np.array(A); q = np.cross(A[1] - A[0], A[2] - A[0]); q /= np.linalg.norm(q) + 1e-12
            for v in A: m = q if srodek is None else (lambda e: e / (np.linalg.norm(e) + 1e-9))(v - srodek(v)); rog.append(np.r_[v, m, pal(kol), [NR[kosc], 0, 0, 0], [1, 0, 0, 0], cien, sz, me])
    def rura(a, b_, ra, rb, kol, kosc, w=.6, n=3, **k):  # rura o n bokach; w: spłaszczenie wszerz
        a, b_ = O(*a), O(*b_); u = (b_ - a) / np.linalg.norm(b_ - a); s = np.cross(u, O(1, 0, 0)) if abs(u[0]) < .9 else O(0, 1, 0); s /= np.linalg.norm(s); x = np.cross(u, s); f = np.arange(n) / n * 2 * np.pi + np.pi / 2; A, C = [a + ra * (np.sin(t) * s + np.cos(t) * x * w) for t in f], [b_ + rb * (np.sin(t) * s + np.cos(t) * x * w) for t in f]
        T = [q for e in range(n) for q in ((A[e], C[e], C[(e + 1) % n]), (A[e], C[(e + 1) % n], A[(e + 1) % n]))]; c = (a + b_) / 2; T = [t if np.dot(np.cross(np.subtract(t[1], t[0]), np.subtract(t[2], t[0])), np.mean(t, 0) - c - u * np.dot(np.mean(t, 0) - c, u)) > 0 else t[::-1] for t in T]; tr(T, kol, kosc, srodek=lambda v: a + u * np.dot(v - a, u), **k)
    ile = [11, 8][i]; f = np.arange(ile + 1) / ile * 2 * np.pi
    for o, kosc in ((PRZ, 'przod'), (TYL, 'tyl')):
        p = lambda r_, t, x: o + [x, r_ * np.sin(t), r_ * np.cos(t)]
        for a, c in zip(f[:-1], f[1:]):
            for s in (-1, 1):
                T = [(p(.340, a, 0), p(.340, c, 0), p(.268, c, .012 * s)), (p(.340, a, 0), p(.268, c, .012 * s), p(.268, a, .012 * s))] if i else [(p(.338, a, .0), p(.338, c, .0), p(.310, c, .013 * s)), (p(.338, a, .0), p(.310, c, .013 * s), p(.310, a, .013 * s)), (p(.310, a, .013 * s), p(.310, c, .013 * s), p(.270, c, .010 * s)), (p(.310, a, .013 * s), p(.270, c, .010 * s), p(.270, a, .010 * s))]
                for q, t in enumerate(T): t = t if np.cross(np.subtract(t[1], t[0]), np.subtract(t[2], t[0]))[0] * s > 0 else t[::-1]; tr([t], 'guma' if q < 2 and not i else 'obrecz', kosc, sz=.8)
    k = dict(sz=.34); G2, B2, S2 = GLO + [0, -.03, 0], BB + [0, .01, 0], O(0, .80, .155)
    if i: rura(G2, B2, .034, .034, 'lakier', 'rama', .5, **k); rura(G2 + [0, .05, .02], S2, .022, .020, 'lakier', 'rama', .5, **k); rura(B2, SIO, .024, .018, 'lakier', 'rama', .5, **k); rura(B2, TYL, .016, .012, 'karbon', 'rama', 2.2, **k); rura(GLO + [0, -.08, 0], PRZ, .024, .014, 'lakier', 'kier', 2., **k); rura((-.20, .95, -.60), (.20, .95, -.60), .018, .018, 'owijka', 'kier', 1.); return np.array(rog)
    rura(G2, B2, .036, .038, 'lakier', 'rama', .55, 4, **k); rura(G2 + [0, .055, .02], S2, .022, .020, 'lakier', 'rama', .7, **k); rura(B2, SIO - [0, .04, 0], .026, .016, 'lakier', 'rama', .5, **k); rura(GLO + [0, .075, .01], GLO + [0, -.08, -.02], .028, .032, 'lakier', 'rama', .7, 4, **k)
    for s in (-1, 1): rura(S2 + [0, -.10, .02], TYL + [.065 * s, 0, 0], .009, .008, 'akcent', 'rama', .8, **k); rura(B2 + [.02 * s, 0, .03], TYL + [.065 * s, 0, 0], .014, .010, 'lakier', 'rama', .7, **k); rura(GLO + [.02 * s, -.09, -.03], PRZ + [.05 * s, 0, 0], .021, .012, 'lakier', 'kier', .5, **k); rura((.20 * s, .955, -.50), (.205 * s, .95, -.66), .016, .018, 'owijka', 'kier', 1.); rura((.205 * s, .93, -.655), (.215 * s, .84, -.55), .013, .013, 'owijka', 'kier', 1.); rura((.215 * s, .84, -.55), (.215 * s, .83, -.46), .013, .013, 'owijka', 'kier', 1.)
    rura((-.20, .957, -.50), (.20, .957, -.50), .013, .013, 'karbon', 'kier', 1.); rura(GLO + [0, .08, .01], (0, .957, -.50), .018, .016, 'karbon', 'kier', 1.); rura((0, .99, .06), (0, 1.0, .30), .012, .022, 'karbon', 'rama', 3.4, 4); rura((0, .37, -.17), (0, .52, -.24), .036, .034, 'bidon', 'rama', 1., 4); rura((0, .44, .02), (0, .59, .07), .036, .034, 'bidon', 'rama', 1., 4)
    return np.array(rog)
while len(j['siatki']) > 3: i = len(j['siatki']) - 1; j['siatki'].pop(); [j['bufory'].pop(f'{q}{i}', None) for q in ('poz', 'nor', 'uv', 'ki', 'kw', 'mat', 'ix')]
dane = dane[:max(o + l * np.dtype(TY[t]).itemsize for o, l, t in j['bufory'].values())]
def bufor(n, A): global dane; dane += b'\0' * (-len(dane) % 4); j['bufory'][n] = [len(dane), int(A.size), {'i2': 'Int16', 'u2': 'Uint16', 'u1': 'Uint8', 'i1': 'Int8'}[A.dtype.str[1:]]]; dane += A.tobytes()
for i in (0, 1):
    R, C = rower(i), cialo(i); X = np.r_[R, C]; W8 = np.floor(X[:, 12:16] * 255 + .5); W8[:, 0] += 255 - W8.sum(1); Z = np.c_[np.round((X[:, :3] - [0, .85, 0]) * 32000), np.round(X[:, 3:6] * 126), np.round(X[:, 6:8] / SW * 65535), X[:, 8:12] * (W8 > 0), W8, np.round(X[:, 16:19] * 255)].astype(int); _, pi, inv = np.unique(Z, axis=0, return_index=True, return_inverse=True); I = inv.ravel().reshape(-1, 3); Z = Z[pi]; q = i + 3
    bufor(f'poz{q}', Z[:, :3].astype('<i2')); bufor(f'nor{q}', Z[:, 3:6].astype('i1')); bufor(f'uv{q}', Z[:, 6:8].astype('<u2')); bufor(f'ki{q}', Z[:, 8:12].astype('u1')); bufor(f'kw{q}', Z[:, 12:16].astype('u1')); bufor(f'mat{q}', Z[:, 16:19].astype('u1')); bufor(f'ix{q}', I.astype('<u2').ravel()); j['siatki'].append(dict(n=len(Z), tr=len(I), cz=[len(R) // 3, len(C) // 3, 0])); print('siatka', q, 'trójkątów', len(I), '(rower', len(R) // 3, 'ciało', len(C) // 3, ') wierzchołków', len(Z))
h = json.dumps(j, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); open(PLIK, 'wb').write(struct.pack('<I', len(h)) + h + dane); print('szosa.dat', (len(h) + len(dane)) // 1024, 'KB')
