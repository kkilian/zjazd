# Lekki kolarz dla rywali i peletonu: z m/kolarz.glb robi m/kolarz-lekki.glb z dwiema siatkami (bliski ok. 7 tys. trójkątów, daleki ok. 1,3 tys.).
# Upraszcza Blender (część po części), normalne i kolory wracają z pełnego modelu, więc z kilku metrów wygląda prawie tak samo.
# Użycie: .venv/bin/python tools/kolarz_lekki.py
import json, struct, subprocess, sys, os, numpy as np
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; TMP = D + 'build/ucieczka/kolarz/'
if '--blender' in sys.argv:
    import bpy, bmesh
    bpy.ops.wm.read_factory_settings(use_empty=True); w = np.load(TMP + 'we.npz'); wy = {}
    for n in w['nazwy']:
        P, I = w[n + '_P'], w[n + '_I']
        for lod in (0, 1):
            ile = int(w[n + '_ile'][lod])
            if not ile: continue
            me = bpy.data.meshes.new(n); me.from_pydata(P.tolist(), [], I.tolist()); o = bpy.data.objects.new(n, me); bpy.context.collection.objects.link(o)
            bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
            if len(I) > ile: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = ile / len(I); bpy.ops.object.modifier_apply(modifier='d')
            b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.triangulate(b, faces=b.faces); b.to_mesh(o.data); b.free()
            wy[f'{n}_{lod}_P'] = np.array([v.co[:] for v in o.data.vertices]); wy[f'{n}_{lod}_I'] = np.array([p.vertices[:] for p in o.data.polygons]); bpy.data.objects.remove(o)
    np.savez(TMP + 'wy.npz', **wy); sys.exit()

from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
def glb(f):
    b = open(f, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); B = b[28 + n:]; T = {5126: np.float32, 5123: np.uint16, 5125: np.uint32, 5121: np.uint8}; K = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; k = K[a['type']]; r = np.frombuffer(B, T[a['componentType']], a['count'] * k, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, k)
        return r / np.iinfo(r.dtype).max if a.get('normalized') else r
    return {nd['name']: {k: acc(v) for k, v in p['attributes'].items()} | {'I': acc(p['indices']).reshape(-1, 3).astype(int)} for nd in j['nodes'] if 'mesh' in nd for p in j['meshes'][nd['mesh']]['primitives']}
# rodzaj części: czyta go kolarz.js (co się kręci, co dostaje kolor koszulki)
CIALO, SKORA, KASK, SKARPETA, BUT, SPODENKI, RAMA, KOLO, KORBA, STROJ = range(10)
# [składowa: grupa, numer według wielkości], nazwa, rodzaj, ile trójkątów blisko i daleko
CZ = [('kolarz_mat', 0, 'stroj', STROJ, 2150, 430), ('kolarz_mat', 1, 'glowa', SKORA, 380, 50), ('kolarz_mat', 2, 'dlon_p', CIALO, 130, 20), ('kolarz_mat', 3, 'dlon_l', CIALO, 130, 20), ('kolarz_mat', 4, 'lydka_l', SKORA, 170, 30), ('kolarz_mat', 5, 'lydka_p', SKORA, 170, 30),
      ('kolarz_mat', 7, 'skarp_p', SKARPETA, 100, 22), ('kolarz_mat', 8, 'pod_l', CIALO, 60, 0), ('kolarz_mat', 9, 'pod_p', CIALO, 60, 0), ('kolarz_mat', 10, 'skarp_l', SKARPETA, 100, 22), ('kolarz_mat', 11, 'wysc', CIALO, 60, 0), ('kolarz_mat', 12, 'kolnierz', STROJ, 60, 0), ('kolarz_metal', 0, 'wizjer', CIALO, 110, 16),
      ('kolarz_polysk', 0, 'kask', KASK, 480, 110), ('kolarz_polysk', 1, 'but_p', BUT, 190, 40), ('kolarz_polysk', 2, 'but_l', BUT, 190, 40), ('rower_mat', 1, 'siodlo', RAMA, 130, 20), ('rower_mat', 2, 'pad_l', RAMA, 50, 0), ('rower_mat', 3, 'pad_p', RAMA, 50, 0),
      ('rower_metal', 0, 'lancuch', RAMA, 150, 0), ('rower_polysk', 0, 'kokpit', RAMA, 640, 90), ('rower_polysk', 1, 'rama', RAMA, 760, 130), ('rower_polysk', 4, 'widelec', RAMA, 190, 36), ('rower_polysk', 5, 'korby', KORBA, 230, 44), ('rower_polysk', 6, 'przerz', RAMA, 40, 0), ('kolo_polysk', 0, 'obrecz', KOLO, 0, 0)]
G = glb(D + 'docs/m/kolarz.glb'); czesci = {}; we = {'nazwy': []}; skl = {}
for g in {c[0] for c in CZ}:
    d = G[g]; q = np.round(d['POSITION'] / 2e-4).astype(int); _, pier, w = np.unique(q, axis=0, return_index=True, return_inverse=True); w = w.ravel(); I = w[d['I']]; m = len(pier); _, l = connected_components(coo_matrix((np.ones(len(I) * 2), (np.r_[I[:, 0], I[:, 1]], np.r_[I[:, 1], I[:, 2]])), shape=(m, m)), directed=False)
    skl[g] = (d, w, pier, I, l, np.argsort(-np.bincount(l[I[:, 0]]), kind='stable'))
for g, nr, n, rodz, a, b in CZ:
    d, w, pier, I, l, kol = skl[g]; t = I[(l[I[:, 0]] == kol[nr])]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]; u, t = np.unique(t, return_inverse=True); v = l[w] == kol[nr]
    czesci[n] = dict(rodz=rodz, P=d['POSITION'][v], N=d['NORMAL'][v], C=d['COLOR_0'][v][:, :3], gl=.34 if 'polysk' in g else .3 if 'metal' in g else .72); we['nazwy'].append(n); we[n + '_P'] = d['POSITION'][pier[u]]; we[n + '_I'] = t.reshape(-1, 3); we[n + '_ile'] = np.array([a, b])
np.savez(TMP + 'we.npz', **we)
if '--bez' not in sys.argv: subprocess.run(['blender', '-b', '--factory-startup', '-P', os.path.abspath(__file__), '--', '--blender'], check=True, stdout=subprocess.DEVNULL)
wy = np.load(TMP + 'wy.npz'); BB = np.array([.27, -.029])

def bryla(P, I, Cc, rodz, gl, N=None): # siatka zrobiona ręcznie: normalne płaskie albo podane
    P, I = np.array(P, float), np.array(I, int)
    if N is None: X = P[I].reshape(-1, 3); n = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); n /= np.linalg.norm(n, axis=1)[:, None] + 1e-9; return X, np.repeat(n, 3, 0), np.arange(len(X)).reshape(-1, 3), np.tile(Cc, (len(X), 1)), rodz, gl
    return P, np.array(N, float), I, np.tile(Cc, (len(P), 1)), rodz, gl
def obrot(prof, z0, seg, Cc, rodz, gl, zamk=False): # profil [x, r] obrócony wokół osi koła
    P, N, I = [], [], []; m = len(prof); prof = np.array(prof, float); q = m if zamk else m - 1
    for k in range(q):
        a, b = prof[k], prof[(k + 1) % m]; t = b - a; nx, nr = -t[1], t[0]; L = np.hypot(nx, nr); nx /= L; nr /= L; o = len(P)
        for i in range(seg + 1):
            f = i / seg * 2 * np.pi; c, s = np.cos(f), np.sin(f)
            for x, r in (a, b): P.append([x, .34 + r * s, z0 + r * c]); N.append([nx, nr * s, nr * c])
        for i in range(seg): e = o + i * 2; I += [[e, e + 1, e + 2], [e + 1, e + 3, e + 2]]
    return bryla(P, I, Cc, rodz, gl, N)
def kola(lod):
    seg = (30, 18)[lod]; cz = [.012, .012, .013]; ka = [.02, .021, .024]; w = []; zp, zt = -.629, .37
    for z, r in ((zp, KOLO), (zt, RAMA)): w.append(obrot([[-.012, .322], [-.006, .338], [.006, .338], [.012, .322]] if not lod else [[-.013, .325], [0, .34], [.013, .325]], z, seg, cz, r, .75))
    w.append(obrot([[-.012, .322], [-.014, .285], [-.004, .252], [.004, .252], [.014, .285], [.012, .322]] if not lod else [[-.013, .325], [-.013, .255], [.013, .255], [.013, .325]], zp, seg, ka, KOLO, .34))
    for x in (-1, 1): w.append(obrot([[x * .013, .322], [x * .03, .03]][::x], zt, seg, ka, RAMA, .34))
    if not lod:
        w.append(obrot([[-.038, .012], [.038, .012]], zp, 8, ka, KOLO, .34)); P, I = [], []
        for i in range(18): f = i / 18 * 2 * np.pi; x = .03 * (-1) ** i; c, s = np.cos(f), np.sin(f); o = len(P); h = .0016; P += [[x - .001, .34 + .012 * s - h * c, zp + .012 * c + h * s], [x + .001, .34 + .012 * s + h * c, zp + .012 * c - h * s], [0, .34 + .255 * s, zp + .255 * c]]; I.append([o, o + 1, o + 2])
        w.append(bryla(P, I, [.05, .05, .055], KOLO, .5))
        # tarcza korby i kaseta
        def tarcza(x, r, y, z, sg, kol, rodz): X = np.array([[x, y, z]] + [[x, y + r * np.sin(f), z + r * np.cos(f)] for f in np.arange(sg) / sg * 2 * np.pi]); return bryla(X, [[0, 1 + i, 1 + (i + 1) % sg] for i in range(sg)], kol, rodz, .32, np.tile([1, 0, 0], (len(X), 1)))
        w.append(tarcza(.05, .112, BB[0], BB[1], 22, [.24, .25, .27], KORBA)); w.append(tarcza(.05, .044, .34, .37, 12, [.2, .2, .22], RAMA))
    return w

def zloz(lod):
    W = []
    for n, d in czesci.items():
        if f'{n}_{lod}_P' not in wy: continue
        P, I = wy[f'{n}_{lod}_P'], wy[f'{n}_{lod}_I']; nor = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); po = np.linalg.norm(nor, axis=1); I, nor = I[po > 1e-9], nor[po > 1e-9] / po[po > 1e-9][:, None]
        T = cKDTree(d['P']); k = min(24, len(d['P'])); dd, ii = T.query(P[I].reshape(-1, 3), k=k); fn = np.repeat(nor, 3, 0); N = d['N'][ii]; zg = np.einsum('ijk,ik->ij', N, fn); w = np.clip(zg - .35, 0, None) * np.exp(-(dd / (dd[:, 3:4] + .004)) ** 2); s = np.einsum('ijk,ij->ik', N, w); L = np.linalg.norm(s, axis=1); s = np.where((L > 1e-4)[:, None], s / (L[:, None] + 1e-9), fn)
        V = I.ravel(); dv, iv = T.query(P, k=min(6, len(d['P']))); wC = np.exp(-(dv / (dv[:, 1:2] + .002)) ** 2) + 1e-9; Cv = np.einsum('ijk,ij->ik', d['C'][iv], wC) / wC.sum(1)[:, None]
        # normalna rozdziela wierzchołek tylko na ostrej krawędzi
        no, Pn, Nn, Cn = np.empty(len(V), int), [], [], []
        for v in range(len(P)):
            r = np.flatnonzero(V == v); g = []
            for i in r:
                q = next((q for q in g if q[0] @ s[i] > .72 * np.linalg.norm(q[0])), None)
                if q is None: g.append([s[i].copy(), [i]])
                else: q[0] += s[i]; q[1].append(i)
            for x, l in g: no[l] = len(Pn); Pn.append(P[v]); Nn.append(x / np.linalg.norm(x)); Cn.append(Cv[v])
        W.append((np.array(Pn), np.array(Nn), no.reshape(-1, 3), np.array(Cn), d['rodz'], d['gl']))
    W += kola(lod); P = np.concatenate([w[0] for w in W]); N = np.concatenate([w[1] for w in W]); C = np.concatenate([w[3] for w in W]); off = np.cumsum([0] + [len(w[0]) for w in W]); I = np.concatenate([w[2] + off[i] for i, w in enumerate(W)]); R = np.concatenate([np.full(len(w[0]), w[4]) for w in W]); GL = np.concatenate([np.full(len(w[0]), w[5]) for w in W])
    # strój zapisany cały jako jasny, razem z cieniami: granicę spodenek rysuje shader, równą linią
    j = C.max(1); w = (R == STROJ) & (j < .2); C = np.where(w[:, None], np.repeat(np.clip(j / .019, .3, 1)[:, None] * .9, 3, 1), C)
    K = np.c_[np.round(P / 2e-4), np.round(N * 24), np.round(C * 60), R, GL * 100].astype(int); _, pier, inv = np.unique(K, axis=0, return_index=True, return_inverse=True); I = inv.ravel()[I]; print('lod', lod, 'trójkątów', len(I), 'wierzchołków', len(pier)); return P[pier], N[pier], np.clip(C[pier], 0, 1), R[pier], GL[pier], I

B = b''; J = dict(asset=dict(version='2.0'), scene=0, scenes=[dict(nodes=[0, 1])], nodes=[], meshes=[], accessors=[], bufferViews=[], materials=[dict(name='m')])
def dodaj(a, ct, typ, cel, norm=False, mm=False):
    global B; a = np.ascontiguousarray(a); B += b'\0' * (-len(B) % 4); J['bufferViews'].append(dict(buffer=0, byteOffset=len(B), byteLength=a.nbytes, target=cel, **({'byteStride': a.strides[0]} if cel == 34962 else {}))); B += a.tobytes(); q = dict(bufferView=len(J['bufferViews']) - 1, componentType=ct, count=len(a) if typ != 'SCALAR' else a.size, type=typ)
    if norm: q['normalized'] = True
    if mm: q['min'] = a.min(0).tolist(); q['max'] = a.max(0).tolist()
    J['accessors'].append(q); return len(J['accessors']) - 1
for lod, n in enumerate(('bliski', 'daleki')):
    P, N, C, R, GL, I = zloz(lod); a4 = lambda x: np.c_[x, np.zeros(len(x), x.dtype)]
    at = dict(POSITION=dodaj(P.astype('<f4'), 5126, 'VEC3', 34962, mm=True), NORMAL=dodaj(a4(np.round(N * 127).astype(np.int8)), 5120, 'VEC3', 34962, True), COLOR_0=dodaj(a4(np.round(np.sqrt(C) * 255).astype(np.uint8)), 5121, 'VEC3', 34962, True), _CZESC=dodaj(np.c_[R, np.round(GL * 100), R * 0, R * 0].astype(np.uint8), 5121, 'VEC4', 34962))
    J['meshes'].append(dict(name=n, primitives=[dict(attributes=at, indices=dodaj(I.astype('<u2').ravel(), 5123, 'SCALAR', 34963), material=0)])); J['nodes'].append(dict(name=n, mesh=lod))
B += b'\0' * (-len(B) % 4); J['buffers'] = [dict(byteLength=len(B))]; js = json.dumps(J, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4); wyj = struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(B)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(B), b'BIN\0') + B
os.makedirs(D + 'build/gra/m', exist_ok=True); open(D + 'build/gra/m/kolarz-lekki.glb', 'wb').write(wyj); print('kolarz-lekki.glb', len(wyj) // 1024, 'KB')
