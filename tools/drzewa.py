# Gałęzie drzew na przełęcze: układa prawdziwe gałęzie (jodła z Poly Haven, pocięta w drzewa_etykiety.py) i ulistnione gałęzie z liści ambientCG w siatce i fotografuje je z góry w równym świetle.
# blender -b --python tools/drzewa.py -- wyjście.png lista.json ; lista: { cell: [w, h], kol, wier, co: [{ t: 'jodla', nr, gal } | { t: 'modrzew'|'buk'|'kasztan'|'susz', z }] }
import bpy, sys, os, json, math, numpy as np
D = (os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/dane/las/'); A = sys.argv[sys.argv.index('--') + 1:]; J = json.load(open(A[1])); bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
def obraz(p, kol=True): im = bpy.data.images.load(D + p, check_existing=True); im.colorspace_settings.name = 'sRGB' if kol else 'Non-Color'; return im
def material(n, dif, alfa=None, barwa=(1, 1, 1), nas=1, przes=.35):
    m = bpy.data.materials.new(n); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.clear(); out = N.new('ShaderNodeOutputMaterial')
    if dif: t = N.new('ShaderNodeTexImage'); t.image = obraz(dif); h = N.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = nas; L.new(t.outputs[0], h.inputs['Color']); mn = N.new('ShaderNodeMix'); mn.data_type = 'RGBA'; mn.blend_type = 'MULTIPLY'; mn.inputs[0].default_value = 1; L.new(h.outputs[0], mn.inputs[6]); vc = N.new('ShaderNodeVertexColor'); vc.layer_name = 'kol'; m2 = N.new('ShaderNodeMix'); m2.data_type = 'RGBA'; m2.blend_type = 'MULTIPLY'; m2.inputs[0].default_value = 1; m2.inputs[7].default_value = (*barwa, 1); L.new(vc.outputs[0], m2.inputs[6]); L.new(m2.outputs[2], mn.inputs[7]); k = mn.outputs[2]
    else: vc = N.new('ShaderNodeVertexColor'); vc.layer_name = 'kol'; k = vc.outputs[0]
    d = N.new('ShaderNodeBsdfDiffuse'); L.new(k, d.inputs[0]); q = d.outputs[0]
    if przes: tl = N.new('ShaderNodeBsdfTranslucent'); L.new(k, tl.inputs[0]); mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = przes; L.new(q, mx.inputs[1]); L.new(tl.outputs[0], mx.inputs[2]); q = mx.outputs[0]
    if alfa: a = N.new('ShaderNodeTexImage'); a.image = obraz(alfa, False); tr = N.new('ShaderNodeBsdfTransparent'); g = N.new('ShaderNodeMath'); g.operation = 'GREATER_THAN'; g.inputs[1].default_value = .5; L.new(a.outputs[0], g.inputs[0]); mx = N.new('ShaderNodeMixShader'); L.new(g.outputs[0], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(q, mx.inputs[2]); q = mx.outputs[0]
    L.new(q, out.inputs[0]); return m
def siatka(P, U, I, mat, kol=None):
    m = bpy.data.meshes.new('g'); m.vertices.add(len(P)); m.vertices.foreach_set('co', P.astype(np.float32).ravel()); m.loops.add(I.size); m.loops.foreach_set('vertex_index', I.ravel().astype(np.int32)); m.polygons.add(len(I)); m.polygons.foreach_set('loop_start', (np.arange(len(I)) * 3).astype(np.int32))
    if U is not None: l = m.uv_layers.new(name='u'); u = U[I.ravel()].copy(); l.data.foreach_set('uv', u.astype(np.float32).ravel())
    c = m.color_attributes.new('kol', 'FLOAT_COLOR', 'POINT'); k = np.ones((len(P), 4), np.float32); k[:, :3] = 1 if kol is None else kol; c.data.foreach_set('color', k.ravel()); m.materials.append(mat); m.update(); m.validate(); o = bpy.data.objects.new('g', m); S.collection.objects.link(o); return o
F = {}
def jodla(nr, gal):
    if not F: F['z'] = np.load(D + 'jodla.npz'); q = 'fir_sapling_medium/textures/fir_sapling_medium_'; F['g'] = material('kora', q + 'branches_diff_1k.jpg', przes=0); F['t'] = material('igly', q + 'twigs_diff_1k.jpg', przes=.25)
    Z = F['z']; r = []; f = Z[f'{nr}gF']; ids, il = np.unique(Z[f'{nr}tF'][Z[f'{nr}tF'] >= 0], return_counts=True); k = ids[np.argsort(-il)][gal]
    for n in 'gt': I = Z[f'{nr}{n}I'][Z[f'{nr}{n}F'] == k]; u, J = np.unique(I, return_inverse=True); r.append((Z[f'{nr}{n}P'][u][:, [0, 2, 1]] * [1, -1, 1], Z[f'{nr}{n}U'][u] * [1, -1] + [0, 1], J.reshape(-1, 3), F[n])) # y w górę → z w górę
    return r
def uloz(cz, szczyt=False): # gałąź wzdłuż +x od pnia, płasko; zwraca część i wymiary
    P = np.concatenate([c[0] for c in cz]); r = np.hypot(P[:, 0], P[:, 1])
    if szczyt: R = np.array([[0, 0, 1], [1, 0, 0], [0, 1, 0]], float); b = np.array([0, 0, P[:, 2].min()]); Q = (P - b) @ R.T
    else: b = P[r <= np.quantile(r, .01)].mean(0); u = P[r >= np.quantile(r, .97)].mean(0) - b; u /= np.linalg.norm(u); W = P - b; W = W - np.outer(W @ u, u); e, V = np.linalg.eigh(W.T @ W); n = V[:, 1]; n = n if n[2] > 0 else -n; w, v = V[:, 2], None; n = min((V[:, 0], V[:, 1], V[:, 2]), key=lambda q: (abs(q @ u) > .5, W.var(0) @ (q ** 2))); n = n - u * (n @ u); n /= np.linalg.norm(n); n = n if n[2] > 0 else -n; v = np.cross(n, u); R = np.stack([u, v, n]); Q = (P - b) @ R.T
    mn, mx = np.quantile(Q, .001, 0), np.quantile(Q, .999, 0); o = 0; r = []
    for c in cz: r.append((Q[o:o + len(c[0])], *c[1:])); o += len(c[0])
    return r, mn, mx
if __name__ == '__main__':
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); w, h = J['cell']; K, Wi = J['kol'], J['wier']; wym = []
    for i, c in enumerate(J['co']):
        if not c: wym.append(None); continue
        if c['t'] == 'jodla' and 'zlep' in c: # gęsta gałąź: kilka prawdziwych rozchylonych wokół nasady
            cz = []
            for nr, gal, kat, sk, z in c['zlep']: f = math.radians(kat); Ro = np.array([[math.cos(f), -math.sin(f), 0], [math.sin(f), math.cos(f), 0], [0, 0, 1]]) * sk; q, a, b = uloz(jodla(nr, gal)); g = q[0][0]; b0 = g[g[:, 0] <= np.quantile(g[:, 0], .03)].mean(0); q = [(P - b0, *r) for P, *r in q]; cz += [(P @ Ro.T + [0, 0, z], *r) for P, *r in q]
        elif c['t'] in ('jodla', 'czubek'): cz = jodla(c['nr'], c['gal'])
        else: import drzewa_liscie as dl; cz = dl.zrob(c, material, D)
        cz, mn, mx = uloz(cz, c['t'] == 'czubek') if c['t'] in ('jodla', 'czubek') and 'zlep' not in c else (cz, *(lambda P: (P.min(0), P.max(0)))(np.concatenate([q[0] for q in cz])))
        szer = 2 * max(abs(mn[1]), abs(mx[1])); dl_ = mx[0] - min(0, mn[0]); s = min(w * .97 / dl_, h * .97 / szer); X = (i % K) * w + 3 - min(0, mn[0]) * s; Y = -((i // K) + .5) * h
        for P, U, I, m, *kol in cz: Q = P * s; Q[:, 0] += X; Q[:, 1] += Y; siatka(Q / 100, U, I, m, kol[0] if kol else None)
        wym.append([round(float(v), 3) for v in (w / s, h / s, mx[2] - mn[2])])
    cam = bpy.data.cameras.new('k'); cam.type = 'ORTHO'; cam.clip_end = 1000; cam.ortho_scale = max(w * K, h * Wi) / 100; o = bpy.data.objects.new('k', cam); S.collection.objects.link(o); o.location = (w * K / 200, -h * Wi / 200, 200); S.camera = o
    W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; bg = W.node_tree.nodes.get('Background') or W.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 1
    S.render.engine = 'CYCLES'; S.cycles.samples = J.get('probki', 24); S.cycles.use_denoising = False; S.cycles.max_bounces = 4; S.cycles.transparent_max_bounces = 24; S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'; S.render.resolution_x = w * K; S.render.resolution_y = h * Wi; S.render.filepath = os.path.abspath(A[0]); S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'; bpy.ops.render.render(write_still=True)
    print('WYMIARY', json.dumps(wym))
