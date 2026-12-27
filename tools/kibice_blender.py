# Pierwszy krok do kibiców: czyta postacie i ruchy z Microsoft Rocketbox (MIT) i zapisuje je jako zwykłe tablice.
# Użycie: blender -b --factory-startup -P tools/kibice_blender.py -- <katalog rocketbox> <katalog wyjścia> postacie|ruchy
import bpy, sys, os, glob, numpy as np
from mathutils import Matrix
WE, WY, CO = sys.argv[sys.argv.index('--') + 1:][:3]; os.makedirs(WY, exist_ok=True)
STR = lambda s: [f'{s} Clavicle', f'{s} UpperArm', f'{s} Forearm', f'{s} Hand', f'{s} Finger2', f'{s} Finger21', f'{s} Finger0']
KOSCI = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head'] + STR('L') + STR('R') + [f'{s} {b}' for s in 'LR' for b in ('Thigh', 'Calf', 'Foot', 'Toe0')]
def kosc(n): # do której z 28 kości należy waga kości z modelu
    n = n.replace('Bip01 ', '').replace('Bip02 ', '')
    if n in KOSCI: return KOSCI.index(n)
    if n[:2] in ('L ', 'R ') and 'Finger' in n:
        f = n.split('Finger')[1]; return KOSCI.index(f'{n[0]} Finger0' if f[0] == '0' else f'{n[0]} Finger2' if len(f) == 1 else f'{n[0]} Finger21')
    return KOSCI.index('Head') if n.startswith(('R', 'L', 'M')) and 'Bip' not in n else 0
def czysto(f): bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f, use_anim=True); return next(o for o in bpy.data.objects if o.type == 'ARMATURE')
def nazwa(arm, b): return next(p + b for p in ('Bip01 ', 'Bip02 ', '') if p + b in arm.data.bones)

if CO == 'postacie':
    for d in sorted(glob.glob(WE + '/modele/*')):
        n = os.path.basename(d); arm = czysto(f'{d}/{n}_facial.fbx'); arm.data.pose_position = 'REST'; bpy.context.view_layer.update(); W = {}
        for o in [o for o in bpy.data.objects if o.type == 'MESH']:
            m = o.data; M = o.matrix_world; nv = len(m.vertices); co = np.zeros(nv * 3); m.vertices.foreach_get('co', co); A = np.array(M); tr = lambda c: c.reshape(-1, 3) @ A[:3, :3].T
            P = tr(co) + A[:3, 3]; S = {}
            if m.shape_keys:
                b = np.zeros(nv * 3); m.shape_keys.key_blocks[0].data.foreach_get('co', b); P = tr(b) + A[:3, 3]
                for k in m.shape_keys.key_blocks:
                    if k.name.startswith('AK_'): c = np.zeros(nv * 3); k.data.foreach_get('co', c); S[k.name[6:]] = (tr(c) - tr(b)).astype(np.float32)
            m.calc_loop_triangles(); t = m.loop_triangles; nt = len(t); L = np.zeros(nt * 3, int); t.foreach_get('loops', L); V = np.zeros(nt * 3, int); t.foreach_get('vertices', V); mat = np.zeros(nt, int); t.foreach_get('material_index', mat)
            uv = np.zeros(len(m.loops) * 2); m.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)[L]; nr = np.array([m.corner_normals[i].vector[:] for i in L]) @ np.linalg.inv(A[:3, :3]); nr /= np.linalg.norm(nr, axis=1)[:, None] + 1e-12
            wg = np.zeros((nv, 28), np.float32); gr = [kosc(g.name) for g in o.vertex_groups]
            for v in m.vertices:
                for g in v.groups: wg[v.index, gr[g.group]] += g.weight
            W |= {'P': P, 'V': V, 'uv': uv, 'N': nr, 'mat': mat, 'W': wg / wg.sum(1)[:, None].clip(1e-9), 'nazwy': [x.name for x in m.materials]} | {'S_' + k: s for k, s in S.items()}
        R = [arm.matrix_world @ arm.data.bones[nazwa(arm, b)].matrix_local for b in KOSCI]
        W |= {'bE': np.array([(arm.matrix_world @ arm.data.bones[nazwa(arm, b)].matrix_local).translation[:] for b in ('REye', 'LEye')])} | {'bP': np.array([r.translation[:] for r in R]), 'bQ': np.array([r.to_quaternion().normalized()[:] for r in R])}; print('POSTAC', n, len(W['P']), len(W['V']) // 3, W['nazwy'], W['P'].min(0).round(2), W['P'].max(0).round(2)); np.savez_compressed(f'{WY}/{n}.npz', **W)
else:
    for f in sorted(glob.glob(WE + '/anim/*.fbx')):
        n = os.path.basename(f)[:-4]; arm = czysto(f); sc = bpy.context.scene; fps = sc.render.fps; a = arm.animation_data.action; f0, f1 = a.frame_range; Q, P = [], []; T = np.arange(f0, f1 + 1e-3, fps / 15); nz = [nazwa(arm, b) for b in KOSCI]
        for t in T:
            sc.frame_set(int(np.floor(t)), subframe=float(t % 1)); M = [arm.matrix_world @ arm.pose.bones[b].matrix for b in nz]; Q.append([m.to_quaternion().normalized()[:] for m in M]); P.append([m.translation[:] for m in M])
        np.savez_compressed(f'{WY}/ruch_{n}.npz', Q=np.array(Q), P=np.array(P)); P = np.array(P); print('RUCH', n, 'fps', fps, 'klatek', len(T), 'sek', round((f1 - f0) / fps, 2), 'miednica', P[:, 0].min(0).round(2), P[:, 0].max(0).round(2), 'dlon z max', P[:, 9, 2].max().round(2), P[:, 16, 2].max().round(2))
