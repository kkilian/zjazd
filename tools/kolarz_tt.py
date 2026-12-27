# Blender: kolarz i rower Traguardo do gry. Wejście: części jako JSON (pozycja, normalna, AO, kolor, tekstura), wyjście: jeden lekki GLB.
# Kolor stroju i cienie idą w wierzchołki, układ wykroju (UV) nie wchodzi do pliku. Logo to osobne naklejki.
import bpy, bmesh, json, sys, os, glob, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
WE, WY = sys.argv[sys.argv.index('--')+1:][:2]; bpy.ops.wm.read_factory_settings(use_empty=True)
cz = {}
for f in sorted(glob.glob(WE+'/*.json')):
    d = json.load(open(f)); n = d['n']
    if n in ('podloga', ''): continue
    d['P'] = np.array(d['P'], float).reshape(-1, 3); d['I'] = np.array(d['I'], int).reshape(-1, 3); cz[n] = d
op = cz['rower_opony']['P']; zs = np.sort(op[:, 2]); g = np.diff(zs); i = int(g.argmax()); pr = zs[i+1:]; ty = zs[:i+1]
sr = (ty.max()-ty.min()); s = .68/sr; zt, zp = (ty.max()+ty.min())/2, (pr.max()+pr.min())/2; y0 = op[:, 1].min(); x0 = (op[:, 0].max()+op[:, 0].min())/2
print('skala %.3f, koło %.3f, rozstaw osi %.3f m' % (s, sr, (zp-zt)*s))
gra = lambda P: np.c_[-(P[:, 0]-x0)*s, (P[:, 1]-y0)*s, -(P[:, 2]-zt)*s+.37]
def lin(c): return np.where(c <= .04045, c/12.92, ((c+.055)/1.055)**2.4)
def kolor(d):
    n = len(d['P']); c = np.tile(np.array(d['kolor'] or [1, 1, 1], float), (n, 1))
    if d.get('tex') and 'znak' not in d['n'] and 'napis' not in d['n']:
        im = bpy.data.images.load(WE+'/'+d['tex']); w, h = im.size; px = np.array(im.pixels[:]).reshape(h, w, 4); U = np.array(d['U']).reshape(-1, 2); y = U[:, 1] if d['flipY'] else 1-U[:, 1]
        t = px[np.clip((y*h).astype(int), 0, h-1), np.clip((U[:, 0]*w).astype(int), 0, w-1)]; c = c*lin(t[:, :3])
    ao = np.array(d['A'] or [1]*n, float); ao = ao/255 if ao.max() > 1.5 else ao; return np.c_[c*(.35+.65*ao)[:, None], np.ones(n)]
def siatka(n, P, I, C=None, U=None):
    me = bpy.data.meshes.new(n); me.from_pydata(P.tolist(), [], I.tolist()); me.update()
    if C is not None: a = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', C.astype(np.float32).ravel())
    if U is not None: l = me.uv_layers.new(name='UVMap'); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi); l.data.foreach_set('uv', U[vi].astype(np.float32).ravel())
    o = bpy.data.objects.new(n, me); bpy.context.collection.objects.link(o); return o
def uprosc(o, ile, ostre=None):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.remove_doubles(b, verts=b.verts, dist=.0002); b.to_mesh(o.data); b.free()
    t = len(o.data.polygons)
    if t > ile: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = ile/t; bpy.ops.object.modifier_apply(modifier='d')
    (bpy.ops.object.shade_smooth_by_angle(angle=math.radians(ostre)) if ostre else bpy.ops.object.shade_smooth()); return o
stroj = [n for n in cz if n.startswith('tt_') and 'znak' not in n]
SP = np.concatenate([gra(cz[n]['P']) for n in stroj]); off = np.cumsum([0]+[len(cz[n]['P']) for n in stroj]); SI = np.concatenate([cz[n]['I']+off[k] for k, n in enumerate(stroj)]); bv = BVHTree.FromPolygons([Vector(p) for p in SP], SI.tolist())
ILE = {'tt_': .20, 'skora': 5200, 'rekawice': 1500, 'skarpety': 700, 'kask': 2400, 'wysciolka': 250, 'wizjer': 700, 'pasek': 150, 'podeszwa_l': 350, 'podeszwa_p': 350, 'but_l': 1100, 'but_p': 1100, 'rower_rama': 4200, 'rower_widelec': 1000, 'rower_kokpit': 4200, 'rower_naped': 1800, 'rower_korby': 900, 'rower_guma': 1300}
MAT = {'mat': (.72, 0), 'polysk': (.34, .05), 'metal': (.3, .85)}; mats = {}
for k, (r, m) in MAT.items(): q = bpy.data.materials.new(k); q.use_nodes = True; p = q.node_tree.nodes['Principled BSDF']; p.inputs['Roughness'].default_value = r; p.inputs['Metallic'].default_value = m; mats[k] = q
def jaki(n): return 'metal' if n in ('rower_naped', 'wizjer', 'tt_suwak') else 'polysk' if n in ('kask', 'rower_rama', 'rower_widelec', 'rower_kokpit', 'rower_korby', 'rower_kola') or n.startswith('but') else 'mat'
grupy = {}
for n, d in cz.items():
    if 'znak' in n or 'napis' in n: continue
    P, I, C = gra(d['P']), d['I'], kolor(d)
    if n == 'skora': # skóra schowana pod strojem wypada
        N = np.array(d['N']).reshape(-1, 3)*[-1, 1, -1]; kr = np.array([bv.ray_cast(Vector(p-v*.004), Vector(v), .05)[0] is not None for p, v in zip(P, N)]); I = I[~kr[I].all(1)]; print('skóra zakryta %.0f%%' % (kr.mean()*100))
    if n in ('rower_opony', 'rower_kola'): # przednie koło osobno, bo się kręci
        przod = P[I][:, :, 2].mean(1) < -.13
        for czesc, w in (('kolo', przod), ('rower', ~przod)): o = uprosc(siatka(n+czesc, P, I[w], C), 1500 if n == 'rower_opony' else 2200, 40); o.data.materials.append(mats[jaki(n)]); grupy.setdefault((czesc, jaki(n)), []).append(o)
        continue
    ile = int(len(I)*ILE['tt_']) if n.startswith('tt_') else ILE[n]; o = uprosc(siatka(n, P, I, C), max(60, ile), 40 if n.startswith('rower') else None); o.data.materials.append(mats[jaki(n)]); grupy.setdefault(('rower' if n.startswith('rower') else 'kolarz', jaki(n)), []).append(o)
gotowe = []
for (g_, m), l in grupy.items():
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in l]; bpy.context.view_layer.objects.active = l[0]; bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; o.name = o.data.name = f'{g_}_{m}'; gotowe.append(o)
# naklejki: napisy z kasku i koła jak w oryginale, na plecach nowa
def naklejka(n, P, I, U): o = siatka(n, P, I, None, U); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth(); gotowe.append(o)
for n in ('tt_znak_kask_l', 'tt_znak_kask_p', 'rower_napis'): d = cz[n]; U = np.array(d['U']).reshape(-1, 2); U = U if not d['flipY'] else np.c_[U[:, 0], 1-U[:, 1]]; naklejka('znak_'+('rower' if 'rower' in n else n[-1]), gra(d['P']), d['I'], np.c_[U[:, 0], 1-U[:, 1]])
print('strój x %.2f..%.2f y %.2f..%.2f z %.2f..%.2f' % tuple(np.c_[SP.min(0), SP.max(0)].ravel()))
# plecy: rzut z tyłu i z góry (tak patrzy kamera); napis w poprzek
SN = np.concatenate([np.array(cz[n]['N']).reshape(-1, 3)*[-1, 1, -1] for n in stroj]); kier = np.array([0, .42, .9075]); gora = np.array([0, .9075, -.42]); # rzut z miejsca kamery, więc z tyłu napis nie jest spłaszczony
SZ, SR = .325, float(os.environ.get('PLECY', '.75')); a = SP@gora; pas = (SN@kier > .25) & np.array([not n.startswith('tt_rekaw') for k, n in enumerate(stroj) for _ in range(off[k+1]-off[k])])
sr_a = a[pas].min()+SR*(a[pas].max()-a[pas].min()); U = np.c_[SP[:, 0]/SZ+.5, (a-sr_a)/(SZ*130/1100*1.3)+.5]; w = pas[SI].all(1) & (np.abs(U[SI][:, :, 0]-.5) < .62).all(1) & (np.abs(U[SI][:, :, 1]-.5) < 1.6).any(1); idx = np.unique(SI[w]); mp = -np.ones(len(SP), int); mp[idx] = range(len(idx)); print('plecy: trójkątów', int(w.sum())); naklejka('znak_plecy', (SP+SN*.004)[idx], mp[SI[w]], U[idx])
bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=WY, export_format='GLB', export_yup=False, export_animations=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False)
print('GOTOWE', sum(len(o.data.polygons) for o in gotowe), 'trójkątów', os.path.getsize(WY)//1024, 'KB', [(o.name, len(o.data.polygons)) for o in gotowe], 'oś przednia z=%.3f' % (-(zp-zt)*s+.37))
