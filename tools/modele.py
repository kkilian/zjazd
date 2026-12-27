# Blender: scala, upraszcza i ustawia model (przód = -Z w grze, środek na ziemi), zmniejsza tekstury, zapisuje GLB.
import bpy, sys, math, os
from mathutils import Matrix, Vector
a = sys.argv[sys.argv.index('--')+1:]; we, wy, dl, tris, tex = a[0], a[1], float(a[2]), int(a[3]), int(a[4]); obrot = float(a[5]) if len(a) > 5 else 0
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=we)
ms = [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)]
dg = bpy.context.evaluated_depsgraph_get(); nowe = []
for o in ms:
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world); n = bpy.data.objects.new('m', me); nowe.append(n)
for n in [o.name for o in bpy.data.objects if not any(o == m for m in nowe)]:
    if n in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects[n])
for n in nowe: bpy.context.collection.objects.link(n); n.select_set(True)
bpy.context.view_layer.objects.active = nowe[0]
if len(nowe) > 1: bpy.ops.object.join()
o = bpy.context.view_layer.objects.active; me = o.data
def bb(): 
    c = [v.co for v in me.vertices]; return Vector(map(min, zip(*c))), Vector(map(max, zip(*c)))
lo, hi = bb(); d = hi-lo
if d.x > d.y: me.transform(Matrix.Rotation(math.radians(90), 4, 'Z'))
if obrot: me.transform(Matrix.Rotation(math.radians(obrot), 4, 'Z'))
lo, hi = bb(); s = dl/(hi.y-lo.y); me.transform(Matrix.Diagonal((s, s, s, 1)) @ Matrix.Translation((-(lo.x+hi.x)/2, -(lo.y+hi.y)/2, -lo.z)))
t0 = sum(len(p.vertices)-2 for p in me.polygons)
if t0 > tris: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris/t0; bpy.ops.object.modifier_apply(modifier='d')
for im in bpy.data.images:
    if im.size[0] > tex or im.size[1] > tex: k = tex/max(im.size); im.scale(max(1, int(im.size[0]*k)), max(1, int(im.size[1]*k)))
bpy.ops.export_scene.gltf(filepath=wy, export_format='GLB', export_image_format=os.environ.get('FMT', 'WEBP'), export_image_quality=82, export_jpeg_quality=82, export_yup=True, export_animations=False)
lo, hi = bb(); print('GOTOWE', os.path.basename(wy), 'trojkaty', t0, '->', sum(len(p.vertices)-2 for p in me.polygons), 'wymiary %.2f %.2f %.2f' % tuple(hi-lo), 'materialy', len(me.materials), '%d KB' % (os.path.getsize(wy)//1024))
