# Składa kolarza i rower w jeden plik gry build/gra/m/szosa.dat (trzy dokładności, wagi kości, wykrój stroju w centymetrach, cienie w wierzchołkach).
# Użycie: blender -b -P tools/szosa_kask.py ; .venv/bin/python tools/szosa_model.py
import sys, subprocess, struct, os, json, numpy as np
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; B = D + 'build/szosa/'
if '--blender' in sys.argv:
    import bpy, bmesh; from mathutils import Vector; from mathutils.bvhtree import BVHTree
    w = np.load(B + 'we.npz'); wy = {}
    if 'P' in w.files:  # uproszczenie ciała
        for lod, ile in enumerate(w['ile']):
            bpy.ops.wm.read_factory_settings(use_empty=True); me = bpy.data.meshes.new('c'); me.from_pydata(w['P'].tolist(), [], w['F'].tolist()); o = bpy.data.objects.new('c', me); bpy.context.collection.objects.link(o); o.select_set(True); bpy.context.view_layer.objects.active = o
            g = o.vertex_groups.new(name='w'); [g.add([i], float(x), 'REPLACE') for i, x in enumerate(w['waz'][lod])]
            m = o.modifiers.new('t', 'TRIANGULATE'); bpy.ops.object.modifier_apply(modifier='t'); n = len(o.data.polygons); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, int(ile) / n); m.vertex_group = 'w'; m.vertex_group_factor = 1; m.use_symmetry = True; m.symmetry_axis = 'X'; bpy.ops.object.modifier_apply(modifier='d')
            wy[f'P{lod}'] = np.array([v.co[:] for v in o.data.vertices]); wy[f'F{lod}'] = np.array([p.vertices[:] for p in o.data.polygons]); print('ciało', lod, n, '->', len(wy[f'F{lod}']))
    else:  # cień w zagłębieniach: ile półkuli zasłania sam model w promieniu R
        rng = np.random.default_rng(1); K = rng.normal(size=(56, 3)); K /= np.linalg.norm(K, axis=1)[:, None]
        for g in {f[2:] for f in w.files if f.startswith('p_')}:
            t = BVHTree.FromPolygons(w['zP_' + g].tolist(), w['zF_' + g].tolist()); R = float(w['R_' + g]); a = []
            for p, n in zip(w['p_' + g], w['n_' + g]):
                k = K * np.where(K @ n < 0, -1, 1)[:, None]; s = z = 0.; q = Vector(p + n * .0015)
                for v in k: c = float(v @ n); h = t.ray_cast(q, Vector(v), R)[3]; s += c; z += 0 if h is None else c * (1 - h / R) ** .6
                a.append(1 - z / s)
            wy[g] = np.array(a)
    np.savez(B + 'wy.npz', **wy); sys.exit()
sys.path.insert(0, D + 'tools')
from szosa_cialo import *; import szosa_rower as RO; from scipy.interpolate import PchipInterpolator; from scipy.spatial import cKDTree
def blender(**k): np.savez(B + 'we.npz', **k); r = subprocess.run(['blender', '-b', '--factory-startup', '-P', os.path.abspath(__file__), '--', '--blender'], capture_output=True, text=True); print('\n'.join(l for l in r.stdout.splitlines() if 'ciało' in l or 'Error' in l), r.stderr[-1500:] if 'Error' in r.stderr else ''); return np.load(B + 'wy.npz')
tr = lambda F: np.array(RO.trojkaty(F))
def norm(P, T): n = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); N = np.zeros_like(P); [np.add.at(N, T[:, i], n) for i in range(3)]; return N / (np.linalg.norm(N, axis=1)[:, None] + 1e-12)
# --- ciało: poza spoczynkowa, wygładzony strój na tułowiu ---
P, F, K, W, G, R, T, Q = poza(); F = np.array(F); a = {n: k['a'] for n, k in K.items()}
def wygladz(X, waga, ile):
    e = np.concatenate([F[:, [i, (i + 1) % 4]] for i in range(4)]); st_ = np.bincount(e[:, 0], minlength=len(X)) + np.bincount(e[:, 1], minlength=len(X))
    for k in range(ile):
        s = np.zeros_like(X); np.add.at(s, e[:, 0], X[e[:, 1]]); np.add.at(s, e[:, 1], X[e[:, 0]]); X = X + (s / st_[:, None] - X) * (waga * (.55 if k % 2 == 0 else -.52))[:, None]
    return X
glad = lambda x, a_, b_: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a_) / (b_ - a_), 0, 1))
tul = sum(W[n] for n in K if n in ('root', 'pelvis.L', 'pelvis.R') or n.startswith(('spine', 'breast', 'clavicle', 'shoulder', 'upperleg01'))); wt = np.clip(tul, 0, 1) * glad(P[:, 1], .02, .06) * (1 - glad(P[:, 1], .70, .735))
rowek = np.exp(-(P[:, 0] / .035) ** 2) * (P[:, 2] > .02) * glad(P[:, 1], .05, .10) * (1 - glad(P[:, 1], .24, .30))
for Y in ('P', 'Q'): X = globals()[Y]; X = wygladz(X, wt, 14); globals()[Y] = wygladz(X, rowek, 60) if False else X
# grubość stroju i wypchane kieszenie na krzyżu (żele, radio): przesunięcie po normalnej
TQ = tr(F); NQ0 = norm(Q, TQ); kies = np.exp(-((P[:, 1] - .272) / .055) ** 4) * (P[:, 2] > .0) * sum(np.exp(-((P[:, 0] - x0) / .046) ** 4) for x0 in (-.090, 0, .090)).clip(0, 1); reka_ = sum(W[n] for n in K if n.startswith('upperarm')); Q = Q + NQ0 * (.0022 * np.clip(tul + reka_, 0, 1) * glad(P[:, 1], .04, .07) * (1 - glad(P[:, 1], .69, .72)) + .013 * kies * np.clip(tul, 0, 1))[:, None]
# --- kości gry: ramka spoczynkowa = kolumny osi; tułów i głowa w układzie pozy stojącej ---
SKL = {'miednica': ['root', 'pelvis.L', 'pelvis.R', ('spine05', .5)], 'brzuch': [('spine05', .5), 'spine04', 'spine03'], 'klatka': ['spine02', 'spine01', 'breast.L', 'breast.R'], 'szyja': ['neck01', 'neck02', ('neck03', .4)], 'glowa': [('neck03', .6), 'head']}
for s, z in (('L', 'L'), ('P', 'R')): SKL |= {'obojczyk' + s: ['clavicle.' + z, 'shoulder01.' + z], 'ramie' + s: ['upperarm01.' + z, 'upperarm02.' + z], 'przed' + s: ['lowerarm01.' + z], 'nadg' + s: ['lowerarm02.' + z], 'dlon' + s: ['wrist.' + z] + [f'finger1-{i}.{z}' for i in (1, 2, 3)], 'wsk1' + s: ['finger2-1.' + z], 'wsk2' + s: ['finger2-2.' + z, 'finger2-3.' + z], 'pal1' + s: [f'finger{i}-1.{z}' for i in (3, 4, 5)], 'pal2' + s: [f'finger{i}-{j}.{z}' for i in (3, 4, 5) for j in (2, 3)], 'udo' + s: ['upperleg01.' + z, 'upperleg02.' + z], 'podudzie' + s: ['lowerleg01.' + z, 'lowerleg02.' + z], 'stopa' + s: ['foot.' + z]}
maj = {(x if isinstance(x, str) else x[0]) for l in SKL.values() for x in l}; WK = np.zeros((len(P), len(KOSCI)))
def do(n):  # kość MakeHuman bez własnej kości gry idzie do najbliższego rodzica, który ją ma
    while n not in maj: n = K[n]['r']
    return n
zb = {n: 0. for n in maj}
for n in K: zb[do(n)] = zb[do(n)] + W[n]
for i, k in enumerate(KOSCI):
    for x in SKL[k]: n, u = (x, 1.) if isinstance(x, str) else x; WK[:, i] += u * zb[n]
WK /= WK.sum(1)[:, None]; POCZ = {'miednica': 'root', 'brzuch': 'spine04', 'klatka': 'spine02', 'szyja': 'neck01', 'glowa': 'neck03'} | {k: SKL[k][0] for k in KOSCI[5:]}; POCZ |= {'pal1' + s: 'finger3-1.' + z for s, z in (('L', 'L'), ('P', 'R'))} | {'pal2' + s: 'finger3-2.' + z for s, z in (('L', 'L'), ('P', 'R'))}
kosci = []
for k in KOSCI:
    n = POCZ[k]; o = T[n]; s = n[-1]; RR = R[n]
    if k[:-1] == 'ramie': FR = rama(T['lowerarm01.' + s] - o, np.cross(T['lowerarm01.' + s] - o, T['wrist.' + s] - T['lowerarm01.' + s]))
    elif k[:-1] in ('przed', 'nadg'): e = T['lowerarm01.' + s]; FR = rama(T['wrist.' + s] - e, np.cross(e - T['upperarm01.' + s], T['wrist.' + s] - e))
    elif k[:-1] == 'dlon': FR = rama(T['finger3-1.' + s] - o, T['finger2-1.' + s] - T['finger5-1.' + s])
    elif k[:-1] in ('wsk1', 'wsk2', 'pal1', 'pal2'): d = RR @ jd(K[n]['b'] - K[n]['a']); FR = rama(d, np.cross(d, np.cross(T['finger2-1.' + s] - T['finger5-1.' + s], d)) * -1)
    elif k[:-1] in ('udo', 'podudzie'): h, e, w_ = T['upperleg01.' + s], T['lowerleg01.' + s], T['foot.' + s]; z = np.cross(e - h, w_ - e); z = z if z[0] > 0 else -z; FR = rama(e - h if k[:-1] == 'udo' else w_ - e, z)
    elif k[:-1] == 'stopa': FR = rama([0, 0, -1], [1, 0, 0]) if False else RR @ rama((a['toe2-1.' + s] - a[n]) * [1, 0, 1], [1, 0, 0])
    else: FR = RR
    kosci.append(dict(n=k, o=o.tolist(), F=FR.T.ravel().tolist()))  # F: kolejne kolumny ramki
ROW = ['rama', 'kier', 'przod', 'tyl', 'korba', 'pedalL', 'pedalP', 'klamkaL', 'klamkaP', 'kaseta', 'lanP', 'lanT', 'wozek']; NR = {k: i for i, k in enumerate(KOSCI + ROW)}
# --- wykrój: kawałki stroju w centymetrach, każdy w swoim prostokącie obrazu ---
SZER, WYS = 136., 183.; KART = {'przod': (0, 0, 52, 77), 'tyl': (52, 0, 52, 77), 'rekaP': (104, 0, 32, 64), 'rekaL': (104, 64, 32, 64), 'nogaP': (0, 77, 44, 92), 'nogaL': (44, 77, 44, 92), 'kaskP': (88, 128, 32, 14), 'kaskL': (88, 142, 32, 14), 'owijka': (88, 77, 11, 51), 'ramaP': (0, 169, 52, 7), 'ramaL': (52, 169, 52, 7), 'glowa': (88, 156, 48, 13), 'lancuch': (104, 169.5, 32, 6)}
PAL = ['bialy', 'lakier', 'akcent', 'karbon', 'guma', 'owijka', 'metal', 'ciemny', 'srebro', 'skora', 'rekawiczka', 'but', 'podeszwa', 'szklo', 'wlosy', 'bidon', 'nakretka', 'pasek', 'usta', 'obrecz', 'piankakasku', 'skarpeta', 'palec', 'szprycha', 'blok', 'sciegno', 'kaseta', 'kaseta2', 'bokopony', 'pasobr']; pal = lambda n: np.array([(PAL.index(n) * 4 + 2) , 179.5])
BARK, LOK, NAD = a['upperarm01.R'], a['lowerarm01.R'], a['wrist.R']; BIO, KOL, KOS = a['upperleg01.R'], a['lowerleg01.R'], a['foot.R']
def lamana(p, A, B_, C_):  # odległość wzdłuż łamanej i wektor od osi
    l1, l2 = np.linalg.norm(B_ - A), np.linalg.norm(C_ - B_); u1, u2 = (B_ - A) / l1, (C_ - B_) / l2; t1 = (p - A) @ u1; t2 = (p - B_) @ u2; dw = jd(u1 + u2); s = glad((p - B_) @ dw, -.05, .05); t = np.where((p - B_) @ dw < 0, np.minimum(t1, l1 + .03), l1 + t2); os_ = np.where(((p - B_) @ dw)[:, None] < 0, A + t1[:, None] * u1, B_ + t2[:, None] * u2); return t, p - os_, u1 + (u2 - u1) * s[:, None]
PALCE = np.full(len(P), -3.)  # ile centymetrów za końcem rękawiczki leży punkt palca (ujemne: pod rękawiczką)
for s_ in 'LR':
    for q in range(1, 6):
        w_ = sum(W[f'finger{q}-{i}.{s_}'] for i in (1, 2, 3)); i_ = w_ > .5; A0, A1, A2, A3 = (a[f'finger{q}-1.{s_}'], a[f'finger{q}-2.{s_}'], a[f'finger{q}-3.{s_}'], K[f'finger{q}-3.{s_}']['b']); X_ = P[i_]; t2, t3 = (X_ - A1) @ jd(A2 - A1), (X_ - A2) @ jd(A3 - A2); l2 = np.linalg.norm(A2 - A1); dl_ = np.where((X_ - A2) @ jd(jd(A2 - A1) + jd(A3 - A2)) > 0, l2 + t3, t2); PALCE[i_] = (dl_ - (l2 * .95 if q == 1 else l2 * .55)) * 100
def wsp(p):  # współrzędne wykroju punktu ciała (w cm) dla każdego kawałka
    x = np.where(p[:, 0] < 0, -1, 1); m = p * np.c_[x, np.ones(len(p)), np.ones(len(p))]; r = {}
    t, d, u = lamana(m, BARK, LOK, NAD); g = np.array([.70, .62, .35]); g = g - u * (u @ g)[:, None]; g /= np.linalg.norm(g, axis=1)[:, None]; f = np.cross(u, g); f = np.where((f[:, 2] > 0)[:, None], -f, f); r['reka'] = np.c_[np.arctan2((d * f).sum(1), (d * g).sum(1)) * 4.9, t * 100]
    t, d, u = lamana(m, BIO, KOL, KOS); g = np.array([1., 0, .30]); g = g - u * (u @ g)[:, None]; g /= np.linalg.norm(g, axis=1)[:, None]; f = np.cross(u, g); f = np.where((f[:, 2] > 0)[:, None], -f, f); r['noga'] = np.c_[np.arctan2((d * f).sum(1), (d * g).sum(1)) * 6.6, t * 100]
    y = p[:, 1]; A_, B1 = np.interp(y, LAT, LA), np.interp(y, LAT, LB); zc = np.interp(y, LAT, LZ); h = np.arctan2(p[:, 0] / A_, (p[:, 2] - zc) / B1); hh = np.abs(h); luk = lambda q: sum(np.sqrt((A_ * np.cos(q * (i + .5) / 24)) ** 2 + (B1 * np.sin(q * (i + .5) / 24)) ** 2) * q / 24 for i in range(24))
    r['h'] = hh; r['tyl'] = np.c_[np.sign(h) * luk(hh) * 100, y * 100]; r['przod'] = np.c_[-np.sign(h) * luk(np.pi - hh) * 100, y * 100]; return r
LAT = np.arange(.06, .80, .02); LA, LB, LZ = [], [], []
for y in LAT: q = P[(np.abs(P[:, 1] - y) < .014) & (WK[:, :5].sum(1) + WK[:, [NR['obojczykL'], NR['obojczykP'], NR['udoL'], NR['udoP']]].sum(1) * (y > .15) > .6)]; q = q if len(q) > 3 else P[np.abs(P[:, 1] - y) < .014]; LA.append(np.clip(np.abs(q[:, 0]).max(), .06, .185)); LZ.append((q[:, 2].max() + q[:, 2].min()) / 2); LB.append((q[:, 2].max() - q[:, 2].min()) / 2)
def uv_ciala(p, wk, Tt, pc):  # zwraca UV (cm w obrazie) dla rogów trójkątów i klasę materiału trójkąta
    w = wsp(p); c = p[Tt].mean(1); wc = wk[Tt].mean(1); wcs = wsp(c); re = wc[:, [NR[k + s] for s in 'LP' for k in ('ramie', 'przed', 'nadg')]].sum(1); dl = wc[:, [NR[k + s] for s in 'LP' for k in ('dlon', 'wsk1', 'wsk2', 'pal1', 'pal2')]].sum(1); no = wc[:, [NR[k + s] for s in 'LP' for k in ('udo', 'podudzie', 'stopa')]].sum(1); gl = wc[:, [NR['szyja'], NR['glowa']]].sum(1)
    pr = c[:, 0] > 0; k = np.where((c[:, 1] > .805) | (c[:, 1] > .735) & (c[:, 2] < -.088) | (c[:, 1] > .78) & (c[:, 2] < -.070), 9, np.where((dl > .5) & (wcs['reka'][:, 1] > 54.3), 8, np.where((re + dl > .5) & (np.abs(c[:, 0]) > .16), np.where(pr, 2, 3), np.where((wcs['noga'][:, 1] > 9.) & (c[:, 1] < .12), np.where(pr, 4, 5), np.where(wcs['h'] < np.pi / 2, 1, 0))))); u = np.zeros((len(Tt), 3, 2))
    def karta(i, nazwa, xy, okres=None, y0=0.):
        m = k == i; x0, yy0, sz, wy_ = KART[nazwa]; q = xy[Tt[m]].copy()
        if okres: sr = q[:, :1, 0]; q[:, :, 0] -= np.round((q[:, :, 0] - sr) / okres) * okres
        u[m] = np.stack([x0 + np.clip(q[:, :, 0] + sz / 2, .2, sz - .2), yy0 + np.clip(q[:, :, 1] - y0 if y0 is not None else 0, .2, wy_ - .2)], 2)
    gora = lambda q: np.c_[q[:, 0], 84 - q[:, 1]]; karta(0, 'przod', gora(w['przod'])); karta(1, 'tyl', gora(w['tyl'])); ok1, ok2 = 4.9 * 2 * np.pi, 6.6 * 2 * np.pi
    karta(2, 'rekaP', w['reka'], ok1, -9); karta(3, 'rekaL', w['reka'] * [-1, 1], ok1, -9); karta(4, 'nogaP', w['noga'], ok2, 0); karta(5, 'nogaL', w['noga'] * [-1, 1], ok2, 0); u[k >= 8] = pal('skora'); m = k == 9; a_ = np.arctan2(p[:, 0], -(p[:, 2] + .062)) / (2 * np.pi) * 44; q = np.stack([a_, (.93 - p[:, 1]) * 50], 1)[Tt[m]]; q[:, :, 0] -= np.round((q[:, :, 0] - np.arctan2(c[m][:, 0], -(c[m][:, 2] + .062))[:, None] / (2 * np.pi) * 44) / 44) * 44; u[m] = np.stack([88 + np.clip(24 + q[:, :, 0], .15, 47.85), 156 + np.clip(q[:, :, 1], .15, 12.85)], 2); m = k == 8; u[m] = np.stack([PAL.index('palec') * 4 + 2 + np.clip(pc[Tt[m]], -1.6, 1.6), np.full((m.sum(), 3), 179.5)], 2); return u, k
# --- części kolarza poza ciałem: kask, okulary, paski, buty; w układzie pozy stojącej ---
GL = NR['glowa']; na = lambda n, X: (X - a[n]) @ R[n].T + T[n]
def kask(lod):
    d = np.load(B + 'kask.npz'); X, Tt, z = d[f'P{lod}'], d[f'F{lod}'], d[f'zew{lod}']; o = []
    for w, n in ((z, 'zew'), (~z, 'wn')):
        if w.any(): o.append(dict(P=X, T=Tt[w], kos=GL, tr='neck03', kol='kask' if n == 'zew' else 'piankakasku', sz=.30 if n == 'zew' else .85, me=0., kat=38))
    return o
def gladko(x, a, b): return PchipInterpolator(a, b)(x)
def okulary(lod):
    n, m = [(26, 6), (10, 3), (6, 1)][lod]; f = np.linspace(-1.22, 1.22, n + 1); X = []
    for i in range(m + 1):
        v = i / m; g = gladko(np.abs(f), [0, .5, .95, 1.22], [.8835, .8840, .8800, .8745]); d = gladko(np.abs(f), [0, .5, .95, 1.22], [.8380, .8330, .8420, .8560]) + .010 * np.exp(-(f / .20) ** 2); y = d + (g - d) * v; w = 1 + .035 * np.sin(v * np.pi); X.append(np.c_[.0755 * np.sin(f) * w, y, -.066 - .1205 * np.cos(f) * w + .012 * (v - .5)])
    X = np.concatenate(X); Tt = tr([[i * (n + 1) + j, i * (n + 1) + j + 1, (i + 1) * (n + 1) + j + 1, (i + 1) * (n + 1) + j] for i in range(m) for j in range(n)]); o = [dict(P=X, T=np.r_[Tt, Tt[:, ::-1]], kos=GL, tr='neck03', kol='szklo', sz=.12, me=.85, kat=70)]
    if lod < 2:
        g = np.c_[.0765 * np.sin(f) * 1.0, gladko(np.abs(f), [0, .5, .95, 1.22], [.8840, .8845, .8805, .8750]), -.066 - .1215 * np.cos(f) + .006]; L = RO.loft(g, .0019, .0026, [8, 4][lod], 3); o.append(dict(P=L[0], T=tr(L[1]), kos=GL, tr='neck03', kol='karbon', sz=.4, me=0., kat=40))
        for s in (-1, 1): L = RO.loft(np.array([[.0715, .872, -.108], [.0775, .873, -.085], [.0800, .872, -.050], [.0820, .862, -.030]]) * [s, 1, 1], [.0012, .0012], [.0055, .0030], [8, 4][lod], 3); o.append(dict(P=L[0], T=tr(L[1]), kos=GL, tr='neck03', kol='karbon', sz=.4, me=0., kat=40))
    return o
def paski(lod):
    if lod: return []
    TT = tr(F); N = norm(P, TT); kd = cKDTree(P); o = []
    for s in (-1, 1):
        for pts in ([[.077, .884, -.085], [.0765, .855, -.080], [.0735, .822, -.074], [.066, .788, -.072], [.050, .764, -.080], [.026, .750, -.094], [0, .746, -.100]], [[.079, .884, -.010], [.081, .845, -.018], [.0775, .828, -.050], [.0735, .822, -.074]]):
            c = RO.krzywa(np.array(pts) * [s, 1, 1], 22); d, i = kd.query(c, k=8); w = np.exp(-(d / .012) ** 2) + 1e-6; w /= w.sum(1)[:, None]; pn = (P[i] * w[:, :, None]).sum(1); nn = (N[i] * w[:, :, None]).sum(1); nn /= np.linalg.norm(nn, axis=1)[:, None]; h = ((c - pn) * nn).sum(1); c = c + nn * np.maximum(0, .0032 - h)[:, None]; t = np.gradient(c, axis=0); b = np.cross(nn, t); b /= np.linalg.norm(b, axis=1)[:, None]; X = np.concatenate([c - b * .0055, c + b * .0055]); n = len(c); Tt = tr([[j, j + 1, n + j + 1, n + j] for j in range(n - 1)]); o.append(dict(P=X, T=np.r_[Tt, Tt[:, ::-1]], kos=GL, tr='neck03', kol='pasek', sz=.8, me=0., kat=70))
    return o
def kolnierz(zz, f, ys, ps, gr):
    C = P[TH]; m = (C[:, :, 0].mean(1) * zz > .12) & (np.abs(C[:, :, 1].mean(1) + .745) < .06); Tk = TH[m]; A = P[Tk[:, 0]]; E1, E2 = P[Tk[:, 1]] - A, P[Tk[:, 2]] - A; X, Wk = [], []; poprz = None
    for dy, od in ps:
        for i, (a_, y) in enumerate(zip(f, ys + dy)):  # promień poziomy od osi kostki; najdalsze trafienie w skórę
            k = np.array([np.cos(a_), 0, np.sin(a_)]); O = np.array([.2046 * zz, y, -.014]); h = np.cross(k, E2); de = (E1 * h).sum(1); de = np.where(np.abs(de) < 1e-14, 1e-14, de); s_ = O - A; u = (s_ * h).sum(1) / de; q = np.cross(s_, E1); v = q @ k / de; t = (E2 * q).sum(1) / de; ok = (u >= -1e-6) & (v >= -1e-6) & (u + v <= 1 + 1e-6) & (t > 0); j = np.flatnonzero(ok)[t[ok].argmax()]; b = np.array([1 - u[j] - v[j], u[j], v[j]]); N_ = b @ NQ[Tk[j]]; X.append(b @ Q[Tk[j]] + N_ / np.linalg.norm(N_) * (od + gr)); Wk.append(b @ WK[Tk[j]])
    n = len(f); Fk = tr([[i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j] for i in range(len(ps) - 1) for j in range(n)]); return dict(Q=np.array(X), W=np.array(Wk), T=Fk, kol='but', sz=.5, me=0., kat=70, kos=NR['stopa' + ('P' if zz > 0 else 'L')])
def buty(lod):  # but szosowy: przekroje wzdłuż stopy, osobno cholewka, brzeg podeszwy i spód, do tego kołnierz na kostce, pokrętło i blok
    T_ = np.array([  # z, pół szerokości, środek x, góra, spód
        [.058, .013, .1995, -.782, -.812], [.053, .0235, .1995, -.764, -.822], [.042, .0305, .1998, -.752, -.8275], [.022, .0335, .2002, -.746, -.829], [-.002, .0335, .2010, -.743, -.8285], [-.028, .0335, .2020, -.7425, -.8255], [-.052, .0350, .2035, -.7440, -.8235], [-.076, .0385, .2050, -.7490, -.8245], [-.102, .0435, .2058, -.7580, -.828], [-.128, .0475, .2055, -.7695, -.8315], [-.153, .0490, .2042, -.7800, -.8330], [-.177, .0475, .2022, -.7868, -.8318], [-.198, .0438, .2000, -.7905, -.8285], [-.215, .0380, .1982, -.7935, -.8245], [-.2265, .0295, .1970, -.7975, -.8205], [-.2335, .0170, .1962, -.8035, -.8155]])
    if lod: T_ = T_[[[0, 1, 3, 5, 7, 9, 11, 13, 15], [0, 3, 6, 10, 13, 15]][lod - 1]]
    z, w, xc, g, d = T_.T; n = len(z); fg = np.linspace(0, np.pi, [13, 7, 4][lod]); o = []
    def pas(kat0, e, ob, y0=None):  # kawałek przekroju: superelipsa od brzegu podeszwy w górę albo spód
        X = []
        for i in range(n): c, s = np.cos(kat0), np.sin(kat0); br = d[i] + .0072; h = g[i] - br; X.append(np.c_[xc[i] + w[i] * np.sign(c) * np.abs(c) ** e, br + h * np.abs(s) ** (.86 if 2 < i < n - 4 else .95), np.full(len(kat0), z[i])])
        return np.concatenate(X), len(kat0)
    X, m = pas(fg, .74, 0); gora = tr([[i * m + j, (i + 1) * m + j, (i + 1) * m + j + 1, i * m + j + 1] for i in range(n - 1) for j in range(m - 1)] + [list(range(m)), list(range((n - 1) * m, n * m))[::-1]])
    S = np.array([[xc[i] + a_ * (w[i] + b_), y_ + d[i], z[i] - (0 if 0 < i < n - 1 else np.sign(i - .5) * .0015)] for i in range(n) for a_, b_, y_ in ((1, 0, .0074), (1, .0012, .0060), (1, -.0015, .0010), (.55, 0, -.0006), (-.55, 0, -.0006), (-1, -.0015, .0010), (-1, .0012, .0060), (-1, 0, .0074))]); q = 8
    spod = tr([[i * q + j, (i + 1) * q + j, (i + 1) * q + j + 1, i * q + j + 1] for i in range(n - 1) for j in range(q - 1)] + [list(range(q)), list(range((n - 1) * q, n * q))[::-1]])
    ka = [22, 10, 6][lod]; f = np.arange(ka) / ka * 2 * np.pi  # kołnierz: odsunięty od skarpety o stałą grubość, więc idzie za kostką i nigdy jej nie przecina
    ys = -.7405 + .0085 * np.exp(-(np.angle(np.exp(1j * (f + np.pi / 2))) / .62) ** 2) + .0050 * np.exp(-(np.angle(np.exp(1j * (f - np.pi / 2))) / .60) ** 2)
    ps = [(-.030, -.0070), (-.018, .0018), (-.005, .0042), (-.0012, .0040), (0, .0024), (-.0012, .0004)]; gr = [0, .0012, .003][lod]
    for q_, zz in (('P', 1), ('L', -1)):
        st_ = dict(kos=NR['stopa' + q_], tr='foot.' + ('R' if q_ == 'P' else 'L')); od_ = lambda t_: t_ if zz > 0 else t_[:, ::-1]; L_ = [(X, gora, 'but', .34, 0., 60), (S, spod, 'podeszwa', .36, .1, 40)]
        if not lod:
            nn = jd(np.array([.42, .86, -.28]))
            for yy, zp, ro, r_ in ((-.7590, -.092, 'akcent', .0095), (-.7705, -.120, 'karbon', .0080)): C_ = np.array([.2205 if zp > -.1 else .2235, yy, zp]); W_ = RO.walec(C_ - nn * .004, C_ + nn * .0058, r_, 16, r_ * .88); L_.append((W_[0], tr(W_[1]), ro, .3, .3, 35))
            B_ = RO.loft([[.2045, -.8355, -.0985], [.2050, -.8365, -.1230], [.2045, -.8360, -.1500], [.2040, -.8350, -.1620]], [.0165, .0275, .0225, .0120], [.0040, .0046, .0046, .0035], 10, 3.2); L_.append((B_[0], tr(B_[1]), 'blok', .6, 0., 40)); H_ = RO.loft([[.2000, -.8290, .0420], [.2000, -.8300, .0100]], [.0190, .0170], [.0045, .0040], 8, 3); L_.append((H_[0], tr(H_[1]), 'blok', .75, 0., 40))
        o.append(kolnierz(zz, f, ys, ps, gr))
        for Y, t_, kol_, sz_, me_, ka_ in L_: o.append(dict(P=Y * [zz, 1, 1], T=od_(t_), kol=kol_, sz=sz_, me=me_, kat=ka_, **st_))
    return o
# --- składanie ---
TH = tr(F); NQ = norm(Q, TH); trk = cKDTree(Q[TH].mean(1))
def z_pelnego(X):  # punkt uproszczonej siatki: położenie w pozie stojącej, wagi i normalna z najbliższego miejsca pełnej
    _, I = trk.query(X, k=10); A, B_, C_ = (Q[TH[I][:, :, i]] for i in range(3)); p = X[:, None]; ab, ac, ap = B_ - A, C_ - A, p - A; d00, d01, d11, d20, d21 = (ab * ab).sum(2), (ab * ac).sum(2), (ac * ac).sum(2), (ap * ab).sum(2), (ap * ac).sum(2); m = d00 * d11 - d01 ** 2 + 1e-18; v, w = (d11 * d20 - d01 * d21) / m, (d00 * d21 - d01 * d20) / m; v, w = np.clip(v, 0, 1), np.clip(w, 0, 1); s = np.maximum(1, v + w); v, w = v / s, w / s; u = 1 - v - w; q = A * u[..., None] + B_ * v[..., None] + C_ * w[..., None]; j = ((q - p) ** 2).sum(2).argmin(1); r = np.arange(len(X)); t = TH[I[r, j]]; b = np.c_[u[r, j], v[r, j], w[r, j]]; f = lambda Y: np.einsum('ijk,ij->ik', Y[t], b); N = f(NQ); return f(P), f(WK), N / np.linalg.norm(N, axis=1)[:, None], np.einsum('ij,ij->i', PALCE[t], b)
def zwrot(X, T): return T if np.einsum('ij,ij->i', X[T[:, 0]] - X[T].mean((0, 1)), np.cross(X[T[:, 1]] - X[T[:, 0]], X[T[:, 2]] - X[T[:, 0]])).sum() > 0 else T[:, ::-1]  # ściany na zewnątrz
def rozetnij(X, Tt, kat, N=None):  # normalne z ostrą krawędzią powyżej kąta: zwraca rogi (P, N) na trójkąt
    n = np.cross(X[Tt[:, 1]] - X[Tt[:, 0]], X[Tt[:, 2]] - X[Tt[:, 0]]); L = np.linalg.norm(n, axis=1); ok = L > 1e-12; Tt, n, L = Tt[ok], n[ok], L[ok]; j = n / L[:, None]; q = np.round(X / 2e-5).astype(int); _, inv = np.unique(q, axis=0, return_inverse=True); inv = inv.ravel(); V = inv[Tt].ravel(); kol = np.argsort(V, kind='stable'); O = np.zeros((len(V), 3)); g = np.cos(np.radians(kat)); tn = np.repeat(np.arange(len(Tt)), 3); gr = np.r_[np.flatnonzero(np.r_[True, np.diff(V[kol]) > 0]), len(V)]
    for s, e in zip(gr[:-1], gr[1:]): r = kol[s:e]; t = tn[r]; d = j[t] @ j[t].T > g; o = d.astype(float) @ n[t]; O[r] = o
    return Tt, (O / (np.linalg.norm(O, axis=1)[:, None] + 1e-15)).reshape(-1, 3, 3)
ukryte = lambda c, wc: (c[:, 1] < -.7475 + .2 * np.maximum(0, -(c[:, 2] + .045))) | ((np.abs(c[:, 0]) < .03) & (c[:, 1] > .765) & (c[:, 1] < .815) & (c[:, 2] > -.150) & (c[:, 2] < -.06) & False)
cF = P[TH].mean(1); FB = TH[~ukryte(cF, None)]; ILE = [19500, 3600, 760]
dl = WK[:, [NR[k + s] for s in 'LP' for k in ('dlon', 'wsk1', 'wsk2', 'pal1', 'pal2')]].sum(1); twarz = (P[:, 1] > .775); pod = (P[:, 1] > .905) | (np.abs(P[:, 0]) < .030) & (P[:, 1] > .765) & (P[:, 1] < .815) & (P[:, 2] > -.150) & (P[:, 2] < -.06) | (P[:, 1] > .848) & (P[:, 1] < .885) & (P[:, 2] < -.105); waz = np.array([.12 + .12 * twarz + .75 * pod + .05 * dl, .45 + .35 * twarz + .55 * dl, .5 + .3 * twarz + .5 * dl]).clip(0, 1)  # większa waga = mocniej upraszcza: twarz jest pod kaskiem i okularami
print('trójkąty ciała', len(FB)); dec = blender(P=Q, F=FB, ile=np.array(ILE), waz=waz) if '--bez' not in sys.argv or not os.path.exists(B + 'dec.npz') else np.load(B + 'dec.npz')
if '--bez' not in sys.argv: np.savez(B + 'dec.npz', **{k: dec[k] for k in dec.files})
def zagesc(X, Tt, prog):  # długie krawędzie kończyn, barków i karku dostają środek wysunięty na krzywiznę (Phong), żeby udo i ramię z bliska nie były graniaste
    pA, wk, N, pc = z_pelnego(X); C = [list(pA), list(wk), list(N), list(pc)]; ok = (wk[:, [NR[k + s] for s in 'LP' for k in ('dlon', 'wsk1', 'wsk2', 'pal1', 'pal2')]].sum(1) < .3) & (wk[:, [NR[k + s] for s in 'LP' for k in ('ramie', 'przed', 'udo', 'podudzie')]].sum(1) > .94) & (pA[:, 1] > -.66); sr = {}; X = list(X); W_ = []
    def mid(i, j):
        k = (min(i, j), max(i, j))
        if k not in sr:
            a_, b_ = X[i], X[j]
            if not (ok[i] and ok[j]) or np.linalg.norm(a_ - b_) < prog: sr[k] = -1
            else: m = (a_ + b_) / 2; pr = m - .5 * ((m - a_) @ N[i] * N[i] + (m - b_) @ N[j] * N[j]); sr[k] = len(X); X.append(m + .72 * (pr - m)); [q.append((q[i] + q[j]) / 2) for q in C]
        return sr[k]
    for a_, b_, c_ in Tt.tolist():
        m = [mid(a_, b_), mid(b_, c_), mid(c_, a_)]; v = [a_, b_, c_]; n = sum(x >= 0 for x in m)
        if n == 3: W_ += [[a_, m[0], m[2]], [m[0], b_, m[1]], [m[2], m[1], c_], m]
        elif n == 0: W_.append(v)
        else:
            while not (m[0] >= 0 and m[2] < 0): m = m[1:] + m[:1]; v = v[1:] + v[:1]
            W_ += [[v[0], m[0], v[2]], [m[0], v[1], v[2]]] if n == 1 else [[m[0], v[1], m[1]], [v[0], m[0], m[1]], [v[0], m[1], v[2]]]
    C = [np.array(q) for q in C]; C[2] /= np.linalg.norm(C[2], axis=1)[:, None]; return np.array(X), np.array(W_), C  # cechy środka to średnia z końców: szukanie najbliższego miejsca trafiało w fałdach na drugą stronę
dec = {k: dec[k] for k in (dec.files if hasattr(dec, 'files') else dec)}; dec['P0'], dec['F0'], GESTE = zagesc(dec['P0'], dec['F0'], .0155); print('zagęszczone', len(dec['F0']))
KOL_ROW = {tuple(np.round(getattr(RO, n), 4)): m for n, m in dict(GRANAT='lakier', CARBON='karbon', GUMA='guma', OWIJKA='owijka', BIALY='bidon', ROZ='nakretka', METAL='metal', CIEMNY='ciemny', SREBRO='srebro', BOK='bokopony', PAS='pasobr').items()} | {(.035, .035, .038): 'ciemny'}
SZWY = []
def szwy(Tt, u, k):  # miejsca, gdzie dwie karty obrazu spotykają się na ciele: tam mapa fałd musi wygasnąć, inaczej światło łamie się na krawędzi (cm w obrazie)
    w = {}; o = set()
    for t in np.flatnonzero(k < 6):
        for a_ in range(3): i, j = Tt[t, a_], Tt[t, (a_ + 1) % 3]; w.setdefault((min(i, j), max(i, j)), []).append((u[t, a_], u[t, (a_ + 1) % 3]) if i < j else (u[t, (a_ + 1) % 3], u[t, a_]))
    for q in w.values():
        if len(q) == 2 and np.abs(np.array(q[0]) - np.array(q[1])).max() > .3:
            for A_, B_ in q: [o.add(tuple(np.round(A_ + (B_ - A_) * f).astype(int).tolist())) for f in (0, .5)]
    return sorted(o)
def zloz(lod):
    rogi = []  # P, N, uv, kosci, wagi, sz, me, kol, grupa (0 rower, 1 kończyny, 2 tułów z głową)
    def dod(X, N, uv, kI, kW, sz, me, grp, kol=1.): n = len(X); rogi.append([X.reshape(-1, 3), N.reshape(-1, 3), np.broadcast_to(uv, (n, 3, 2)).reshape(-1, 2), np.broadcast_to(kI, (n, 3, 4)).reshape(-1, 4), np.broadcast_to(kW, (n, 3, 4)).reshape(-1, 4), np.broadcast_to(np.reshape(sz, (-1, 1)), (n, 3)).ravel(), np.broadcast_to(np.reshape(me, (-1, 1)), (n, 3)).ravel(), np.broadcast_to(kol, (n, 3, 3)).reshape(-1, 3), np.broadcast_to(np.reshape(grp, (-1, 1)), (n, 3)).ravel()])
    X, Tt = dec[f'P{lod}'], dec[f'F{lod}']; pA, wk, N, pc = z_pelnego(X) if lod else GESTE; u, k = uv_ciala(pA, wk, Tt, pc); c = pA[Tt].mean(1); wc = wk[Tt].mean(1); I4 = np.argsort(-wk, 1)[:, :4]; W4 = np.take_along_axis(wk, I4, 1); W4 = W4 / W4.sum(1)[:, None]
    if not lod: SZWY.extend(szwy(Tt, u, k))
    gw = k == 9; wl = gw & (c[:, 1] > .893)
    # grupy w kolejności rysowania: 0 rower, 1 ręce i nogi, 2 tułów, głowa i kask; miednica idzie z nogami, bo z siodła widać uda
    sz = np.where(gw | (k == 8), .55, .74); sz[wl] = .9; sz[k == 8] = .74; grp = np.where(gw | (k == 0) | (k == 1), 2, 1); grp[(grp == 2) & ~gw & (wc[:, [NR['udoL'], NR['udoP'], NR['miednica']]].sum(1) > .5)] = 1; dod(X[Tt], N[Tt], u, I4[Tt], W4[Tt], sz, 0., grp)
    for d in kask(lod) + okulary(lod) + paski(lod) + buty(lod):
        Xq = d['Q'] if 'Q' in d else na(d['tr'], d['P']); Tt, N = rozetnij(Xq, d['T'] if d['kol'] in ('kask', 'piankakasku', 'szklo', 'pasek', 'nic') else zwrot(Xq, d['T']), d['kat'])
        if d['kol'] == 'kask': pp = d['P'][Tt]; pr = pp[:, :, 0].mean(1) > 0; x0 = np.where(pr, KART['kaskP'][0], KART['kaskL'][0])[:, None]; y0 = np.where(pr, KART['kaskP'][1], KART['kaskL'][1])[:, None]; zz = np.where(pr[:, None], -pp[:, :, 2] - .056, pp[:, :, 2] + .056); uv = np.stack([x0 + 16 + zz * 100, y0 + .5 + (1.004 - pp[:, :, 1]) * 78], 2)
        else: uv = pal(d['kol'])
        if 'W' in d: I_ = np.argsort(-d['W'], 1)[:, :4]; W_ = np.take_along_axis(d['W'], I_, 1); I_, W_ = I_[Tt], (W_ / W_.sum(1)[:, None])[Tt]
        else: I_, W_ = [d['kos'], 0, 0, 0], [1, 0, 0, 0]
        dod(Xq[Tt], N, uv, I_, W_, d['sz'], d['me'], 2 if d['kos'] == GL else 1)
    for d in RO.rower(lod):
        Tt, N = rozetnij(d['P'], tr(d['F']) if d.get('w') else zwrot(d['P'], tr(d['F'])), d['kat'] if lod < 2 else 60); n = d['n']; X = d['P']; kol = 1.
        if n == 'dolna': o0, o1 = np.array([0, .287, -.052]), RO.GLO + RO.OSK * .125 + [0, 0, .012]; t_ = jd(o1 - o0); p_ = np.array([0, -t_[2], t_[1]]) * -1; p_ = p_ if p_[1] > 0 else -p_; e = np.stack([(X - o0) @ t_ * 100, np.clip((X - o0) @ p_ * 100, -3.2, 3.2)], 1)[Tt]; pr = X[Tt][:, :, 0].mean(1) > 0; uv = np.where(pr[:, None, None], np.stack([np.clip(e[:, :, 0] + 1, .3, 51.7), 172.5 - e[:, :, 1]], 2), np.stack([52 + np.clip(51 - e[:, :, 0], .3, 51.7), 172.5 - e[:, :, 1]], 2))
        elif n == 'owijka': m_ = d['m']; c_ = X[:len(X) // m_ * m_].reshape(-1, m_, 3).mean(1); dl_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c_, axis=0), axis=1))] * 100; j_ = Tt % m_; i_ = np.minimum(Tt // m_, len(c_) - 1); j_ = np.where((j_.max(1) - j_.min(1) > m_ / 2)[:, None] & (j_ < m_ / 2), j_ + m_, j_); uv = np.stack([88.3 + j_ / m_ * 10.4, 77.3 + dl_[i_]], 2)
        elif n == 'tabliczka': k_ = KART['tyl']; uv = np.array([[k_[0] + k_[2] / 2 + 7.2 + a_ * 5.1, 56.4 - b_ * 4.0] for a_, b_ in d['uv']])[Tt]
        elif n == 'lancuch': uv = np.stack([104.5 + d['s'] / 137. * 31, 172.5 + d['q'] * 2.4], 1)[Tt]
        elif n == 'widelec': f = np.clip((.60 - X[:, 1]) / .16, 0, 1); f = f * f * (3 - 2 * f); uv = np.stack([PAL.index('lakier') * 4 + 2 + 4 * f, np.full(len(f), 179.5)], 1)[Tt]
        else: kl = np.array([KOL_ROW.get(tuple(np.round(x, 4)), None) or ('kaseta2' if n == 'kaseta' and x[0] < .4 else 'kaseta' if n == 'kaseta' else 'obrecz' if n == 'obrecz' else 'szprycha' if n == 'szprychy' else 'metal' if d['me'] > .7 else 'ciemny') for x in d['kol']]); uv = np.array([pal(x) for x in kl])[Tt]; uv[:] = uv[:, :1]
        w2 = d.get('w2', np.zeros(len(X)))[Tt]; dod(X[Tt], N, uv, [NR[d['kosc']], NR[d.get('kosc2', d['kosc'])], 0, 0], np.stack([1 - w2, w2, 0 * w2, 0 * w2], 2), d['sz'], d['me'], 0)
    r = [np.concatenate([q[i] for q in rogi]) for i in range(9)]; X, N = r[0], r[1]; return r
L = [zloz(i) for i in range(3)]; dane = {}
for i, r in enumerate(L):  # cienie: osobno ciało i rower, żeby ruchome nogi nie zostawiały śladu na ramie
    row = r[3][:, 0] >= len(KOSCI); q = np.unique(np.round(np.c_[r[0] * 2e3, r[1] * 6]).astype(int), axis=0, return_index=True, return_inverse=True); r.append(q)
    for n, m, R_ in (('c', ~row, .09), ('r', row, .05)): j = q[1][m[q[1]]]; Tz = np.arange(len(L[1][0])).reshape(-1, 3); zr = L[1][3][:, 0] >= len(KOSCI); Zt = Tz[(zr if n == 'r' else ~zr)[::3]]; dane |= {f'p_{n}{i}': r[0][j], f'n_{n}{i}': r[1][j], f'zP_{n}{i}': L[1][0], f'zF_{n}{i}': Zt, f'R_{n}{i}': R_}
ao = blender(**dane); wyj = b''; hd = dict(kosci=kosci, rower=ROW, szer=SZER, wys=WYS, karty=KART, paleta=PAL, glowa=T['head'].tolist(), szwy=np.array(SZWY).ravel().tolist(), siatki=[], bufory={})
def bufor(n, A): global wyj; wyj += b'\0' * (-len(wyj) % 4); hd['bufory'][n] = [len(wyj), int(A.size), {'i2': 'Int16', 'u2': 'Uint16', 'u1': 'Uint8', 'i1': 'Int8', 'u4': 'Uint32'}[A.dtype.str[1:]]]; wyj += A.tobytes()
for i, r in enumerate(L):
    X, N, UV, KI, KW, SZ, ME, KO, GR, q = r; A = np.ones(len(X)); s = np.ones(len(q[0])); row = KI[:, 0] >= len(KOSCI)
    for n, m in (('c', ~row), ('r', row)): s[m[q[1]]] = ao[f'{n}{i}']
    A = s[q[2].ravel()]; A = np.clip(.30 + .70 * A ** 1.15, 0, 1); A = np.where(np.abs(UV[:, 0] - pal('bidon')[0]) + np.abs(UV[:, 1] - 179.5) < .5, np.maximum(A, .82), A); nk = np.array([k[:-1] for k in KOSCI if 1] + ['-'] * 40)[np.minimum(KI[:, 0], len(KOSCI) + 39)]; A = np.maximum(A, np.where(np.isin(nk, ['ramie', 'przed', 'nadg', 'obojczyk']) | np.isin(KI[:, 0], [NR['klatka'], NR['brzuch']]), .90, np.where(np.isin(nk, ['podudzie', 'stopa']) | np.isin(KI[:, 0], [NR[k] for k in ('szyja', 'glowa', 'korba', 'lanP', 'lanT', 'wozek')]), .80, np.where(np.isin(nk, ['dlon', 'wsk1', 'wsk2', 'pal1', 'pal2']), .66, np.where(KI[:, 0] == NR['kaseta'], .34, 0))))); A = np.maximum(A, .82 * np.any([(UV[:, 0] >= KART[n][0]) & (UV[:, 0] <= KART[n][0] + KART[n][2]) & (UV[:, 1] > KART[n][1] + 34) & (UV[:, 1] <= KART[n][1] + KART[n][3]) for n in ('nogaP', 'nogaL')], 0)); W8 = np.floor(KW * 255 + .5); W8[:, 0] += 255 - W8.sum(1)
    Z = np.c_[np.round((X - [0, .85, 0]) * 32000), np.round(N * 126), np.round(UV / [SZER, WYS] * 65535), KI * (W8 > 0), W8, np.round(A * 255), np.round(SZ * 255), np.round(ME * 255)].astype(int); Zg = np.c_[Z[:, :3], np.round(Z[:, 3:6] / 6), Z[:, 6:]]; _, pi, inv = np.unique(Zg, axis=0, return_index=True, return_inverse=True); I = inv.ravel().reshape(-1, 3); g = GR[::3]; ok = (I[:, 0] != I[:, 1]) & (I[:, 1] != I[:, 2]) & (I[:, 0] != I[:, 2]); I, g = I[ok], g[ok]; o = np.argsort(g, kind='stable'); I = I[o]; Z = Z[pi]
    pr = np.unique(I.ravel(), return_index=True); kolej = pr[0][np.argsort(pr[1])]; mp = np.empty(len(Z), int); mp[kolej] = np.arange(len(kolej)); Z = Z[kolej]; I = mp[I]
    bufor(f'poz{i}', Z[:, :3].astype('<i2')); bufor(f'nor{i}', Z[:, 3:6].astype('i1')); bufor(f'uv{i}', Z[:, 6:8].astype('<u2')); bufor(f'ki{i}', Z[:, 8:12].astype('u1')); bufor(f'kw{i}', Z[:, 12:16].astype('u1')); bufor(f'mat{i}', Z[:, 16:19].astype('u1')); bufor(f'ix{i}', I.astype('<u2').ravel()); cz = [int((g == q_).sum()) for q_ in range(3)]; hd['siatki'].append(dict(n=len(Z), tr=len(I), cz=cz)); print('lod', i, 'trójkątów', len(I), 'rower, kończyny, tułów', cz, 'wierzchołków', len(Z))
j = json.dumps(hd, separators=(',', ':')).encode(); j += b' ' * (-(len(j)) % 4); open(os.environ.get('SZOSA') or D + 'build/gra/m/szosa.dat', 'wb').write(struct.pack('<I', len(j)) + j + wyj); print('szosa.dat', (len(j) + len(wyj)) // 1024, 'KB'); np.savez(B + 'pod.npz', P=L[0][0], F=np.arange(len(L[0][0])).reshape(-1, 3), C=np.sqrt(np.abs(np.random.default_rng(3).random((200, 3))[(L[0][2][:, 0] // 4 + 34 * (L[0][2][:, 1] // 60)).astype(int) % 200])))
np.savez(B + 'pod1.npz', P=L[1][0], F=np.arange(len(L[1][0])).reshape(-1, 3)); np.savez(B + 'pod2.npz', P=L[2][0], F=np.arange(len(L[2][0])).reshape(-1, 3))
