# Blender: kask szosowy z otworami (bryła, wycięcia, uproszczenie do trzech dokładności). Układ głowy z szosa_mh.py. Wynik: build/szosa/kask.npz
import bpy, bmesh, os, sys, numpy as np
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; C = np.array([0, .884, -.056]); bpy.ops.wm.read_factory_settings(use_empty=True)
OS = lambda z: np.where(z < 0, .133, .150)
def pkt(d, gr=0.):  # kierunek -> punkt powłoki; tył wyciągnięty i lekko ścięty
    d = np.asarray(d, float); d = d / np.linalg.norm(d, axis=-1, keepdims=True); x, y, z = d[..., 0], d[..., 1], d[..., 2]; r = (np.abs(x / (.1015 - gr)) ** 2.25 + np.abs(y / (.118 - gr)) ** 2.25 + np.abs(z / (OS(z) - gr)) ** 2.15) ** (-1 / 2.2); q = d * r[..., None]; t = np.clip(q[..., 2] / .15, 0, 1); q[..., 1] += .010 * t ** 1.5 - .004 * np.clip(-q[..., 2] / .13, 0, 1) ** 2; q[..., 0] *= 1 - .20 * t ** 2; return q + C
def brzeg(a):  # dolna krawędź według kierunku: z przodu nad brwiami, nad uchem niżej, na potylicy najniżej
    k = np.degrees(np.abs(np.arctan2(np.sin(a), np.cos(a)))); return np.interp(k, [0, 30, 62, 88, 108, 130, 155, 180], [.898, .893, .880, .884, .879, .860, .846, .842])
def powloka(n, m, gr):
    P = []
    for i in range(n):
        a = i / n * 2 * np.pi; dz = np.linspace(0, 1, m + 1)[1:]; h = brzeg(a) + gr * .15; lo, hi = 0., np.pi * .75
        for _ in range(30): s = (lo + hi) / 2; y = pkt([np.sin(s) * np.sin(a), np.cos(s), -np.sin(s) * np.cos(a)], gr)[1]; lo, hi = (s, hi) if y > h else (lo, s)
        P.append(pkt(np.c_[np.sin(dz * lo) * np.sin(a), np.cos(dz * lo), -np.sin(dz * lo) * np.cos(a)], gr))
    P = np.concatenate(P + [pkt(np.array([[0, 1., 0]]), gr)]); k = n * m; F = [[i * m + j, i * m + j + 1, (i + 1) % n * m + j + 1, (i + 1) % n * m + j] for i in range(n) for j in range(m - 1)] + [[k, i * m, (i + 1) % n * m] for i in range(n)]; return P, F, [i * m + m - 1 for i in range(n)]
def ob(n, P, F): me = bpy.data.meshes.new(n); me.from_pydata([tuple(p) for p in P], [], F); me.update(); o = bpy.data.objects.new(n, me); bpy.context.collection.objects.link(o); b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free(); return o
N, Mm = 72, 26; P1, F1, r1 = powloka(N, Mm, 0); P2, F2, r2 = powloka(N, Mm, .021); k = len(P1); F = F1 + [[i + k for i in f[::-1]] for f in F2] + [[r1[i], r1[(i + 1) % N], r2[(i + 1) % N] + k, r2[i] + k] for i in range(N)]
kask = ob('kask', np.r_[P1, P2], F)
W = [(0, 27, 80, .0105), (25, 22, 90, .0110), (-25, 22, 90, .0110), (49, 20, 84, .0100), (-49, 20, 84, .0100), (71, 30, 72, .0068), (-71, 30, 72, .0068), (12.5, 101, 152, .0085), (-12.5, 101, 152, .0085), (37, 106, 156, .0095), (-37, 106, 156, .0095), (62, 96, 146, .0080), (-62, 96, 146, .0080)]
kier = lambda al, e: np.array([np.sin(al) * np.sin(e), np.cos(al) * np.sin(e), -np.cos(e)])
col = bpy.data.collections.new('w'); bpy.context.scene.collection.children.link(col)
for al, e0, e1, w in W:
    al = np.radians(al); S = []; T = np.linspace(0, 1, 13)
    for t in T:
        e = np.radians(e0 + (e1 - e0) * t); d = kier(al, e); p = pkt(d); q = pkt(kier(al, e + .02)); tg = q - p; tg /= np.linalg.norm(tg); n = np.array(d) / [.1, .118, .14]; n /= np.linalg.norm(n); b = np.cross(tg, n); u = 2 * t - 1; sz = w * max(.10, (1 - abs(u) ** 2.6)) ** .55 * (1.12 - .24 * t if e0 < 95 else 1)
        S.append([p + b * sz * x + n * h for x, h in ((-1.10, .03), (1.10, .03), (.93, 0), (.72, -.035), (-.72, -.035), (-.93, 0))])
    m = 6; P = np.concatenate(S); F = [[i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j] for i in range(len(T) - 1) for j in range(m)] + [list(range(m)), [(len(T) - 1) * m + j for j in range(m)][::-1]]; o = ob('c', P, F); bpy.context.collection.objects.unlink(o); col.objects.link(o)
bpy.context.view_layer.objects.active = kask; kask.select_set(True); md = kask.modifiers.new('b', 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.operand_type = 'COLLECTION'; md.collection = col; md.solver = 'EXACT'; bpy.ops.object.modifier_apply(modifier='b'); print('po wycięciu', len(kask.data.polygons))
GP, GF, _ = powloka(96, 34, 0); GN = GP - C; GN = GN / [.1015, .118, .14] ** np.array(2); GN /= np.linalg.norm(GN, axis=1)[:, None]; wy = {}
for lod, ile in enumerate((3600, 760, 0)):
    if not ile: P1, F1, _ = powloka(10, 3, 0); o = ob('d', P1, F1)
    else:
        o = kask.copy(); o.data = kask.data.copy(); bpy.context.collection.objects.link(o); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        if lod == 0: q = o.modifiers.new('f', 'BEVEL'); q.width = .0012; q.segments = 1; q.limit_method = 'ANGLE'; q.angle_limit = np.radians(48); bpy.ops.object.modifier_apply(modifier='f')
        q = o.modifiers.new('t', 'TRIANGULATE'); bpy.ops.object.modifier_apply(modifier='t'); n = len(o.data.polygons)
        if n > ile: q = o.modifiers.new('d', 'DECIMATE'); q.ratio = ile / n; q.use_symmetry = lod > 0; q.symmetry_axis = 'X'; bpy.ops.object.modifier_apply(modifier='d')
    b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.triangulate(b, faces=b.faces); b.to_mesh(o.data); b.free(); P = np.array([v.co[:] for v in o.data.vertices]); T = np.array([p.vertices[:] for p in o.data.polygons]); s = P[T].mean(1); od = np.linalg.norm(pkt(s - C) - s, axis=1)
    nr = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); nr /= np.linalg.norm(nr, axis=1)[:, None] + 1e-12; X = np.array([s_ for s_ in P1]) if lod == 2 else GP; A = ((s[:, None] - X[None]) ** 2).sum(2); j = A.argmin(1); od = np.sqrt(A.min(1)); zew = (np.einsum('ij,ij->i', nr, GN[j]) > .6) & (od < .006) if lod < 2 else np.ones(len(T), bool)
    if lod < 2: wn = ~zew & (np.einsum('ij,ij->i', nr, GN[j]) < -.5); T, zew = T[~wn], zew[~wn]  # wnętrze, którego i tak nie widać przez głowę
    wy[f'P{lod}'], wy[f'F{lod}'], wy[f'zew{lod}'] = P, T, zew; print('lod', lod, len(T), 'na zewnątrz', int(zew.sum()))
np.savez(D + 'build/szosa/kask.npz', **wy)
