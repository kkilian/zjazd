# Rozbiera jodłę z Poly Haven na pojedyncze gałęzie: każda główna gałąź z bocznymi i igłami dostaje numer. Wynik: dane/las/jodla.npz
import json, numpy as np, os, sys
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components; from scipy.spatial import cKDTree
D = (os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/dane/las/fir_sapling_medium/'); G = json.load(open(D + 'fir_sapling_medium.gltf')); B = np.memmap(D + G['buffers'][0]['uri'], np.uint8, 'r')
T = {5121: np.uint8, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; K = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
def acc(i): a = G['accessors'][i]; v = G['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); n = a['count'] * K[a['type']]; return np.frombuffer(B[o:o + n * np.dtype(T[a['componentType']]).itemsize].tobytes(), T[a['componentType']]).reshape(a['count'], -1)
def czesci(P, I): # spójne kawałki siatki po sklejeniu punktów w tym samym miejscu
    q = np.unique(np.round(P * 1e4).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); J = q[I]; n = q.max() + 1; a = np.r_[J[:, 0], J[:, 1]]; b = np.r_[J[:, 1], J[:, 2]]; return connected_components(coo_matrix((np.ones(len(a), np.uint8), (a, b)), (n, n)), False)[1][J[:, 0]]
wy = {}
for nr, m in enumerate(G['meshes']):
    pr = {G['materials'][p['material']]['name'].replace('fir_sapling_medium_', ''): p for p in m['primitives']}; W = {}
    for n in ('branches', 'twigs'): p = pr[n]; W[n] = (acc(p['attributes']['POSITION']), acc(p['attributes']['TEXCOORD_0']), acc(p['indices']).reshape(-1, 3).astype(np.int64), acc(p['attributes']['NORMAL']))
    P, U, I, N = W['branches']; L = czesci(P, I); n = L.max() + 1; pien = -1; inf = []
    for k in range(n):
        v = P[np.unique(I[L == k])]; r = np.hypot(v[:, 0], v[:, 2]); inf.append((k, len(v), r.min(), r.max(), v[:, 1].min(), v[:, 1].max()))
    pien = max(inf, key=lambda t: t[5] - t[4])[0]; tr = P[np.unique(I[L == pien])]
    os_x = lambda y: np.array([np.interp(y, *s) for s in [(np.linspace(0, tr[:, 1].max(), 24), [tr[np.abs(tr[:, 1] - h) < .35][:, c].mean() if (np.abs(tr[:, 1] - h) < .35).any() else 0 for h in np.linspace(0, tr[:, 1].max(), 24)]) for c in (0, 2)]]).T
    gl, bo = [], []
    for k, ile, *_ in inf:
        if k == pien: continue
        v = P[np.unique(I[L == k])]; c = os_x(v[:, 1]); r = np.hypot(v[:, 0] - c[:, 0], v[:, 2] - c[:, 1]); (gl if r.min() < .10 and r.max() > .35 else bo).append(k)
    print(m['name'], 'części', n, 'główne', len(gl), 'boczne', len(bo))
    pk = np.concatenate([P[np.unique(I[L == k])] for k in gl]); et = np.concatenate([[k] * len(np.unique(I[L == k])) for k in gl]); dr = cKDTree(pk); lab = np.full(n, -1); lab[gl] = gl
    for k in bo: v = P[np.unique(I[L == k])]; d, q = dr.query(v); lab[k] = et[q[d.argmin()]]
    fb = lab[L]; vb = P[I].mean(1); d2 = cKDTree(vb[fb >= 0]); Pt, Ut, It, Nt = W['twigs']; Lt = czesci(Pt, It); s = np.bincount(Lt); cc = np.stack([np.bincount(Lt, Pt[It].mean(1)[:, c]) / s for c in range(3)], 1); q = d2.query(cc)[1]; ft = fb[fb >= 0][q][Lt]
    print('  igły: części', len(s), 'gałąź → trójkąty', np.sort(np.bincount(ft[ft >= 0]))[::-1][:20])
    for n2, (a, u, i, f, no) in {'g': (P, U, I, fb, N), 't': (Pt, Ut, It, ft, Nt)}.items(): wy.update({f'{nr}{n2}P': a, f'{nr}{n2}U': u, f'{nr}{n2}I': i, f'{nr}{n2}F': f, f'{nr}{n2}N': no})
np.savez((os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/dane/las/jodla.npz'), **wy)
