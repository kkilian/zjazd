import bpy, os, glob, math
D = os.path.expanduser('~/zjazd/build/'); bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
sc.render.engine = 'BLENDER_WORKBENCH'; sc.display.shading.color_type = 'TEXTURE'; sc.display.shading.light = 'STUDIO'; sc.render.resolution_x = sc.render.resolution_y = 300; sc.render.film_transparent = True
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; os.makedirs(D+'pm', exist_ok=True)
for f in sorted(glob.glob(D+'gra/m/*.glb')):
    pre = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f); n = [o for o in bpy.data.objects if o not in pre]; r = max(max(o.dimensions) for o in n); h = max(o.dimensions.z for o in n)
    # przód modelu ma patrzeć w -Z gry, czyli +Y w Blenderze; kamera stoi z przodu z prawej
    cam.location = (r*.95, r*1.25, h*.5+r*.45); d = cam.location.copy(); d.z -= h*.45; cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); cam.data.lens = 48
    sc.render.filepath = D+'pm/'+os.path.basename(f)[:-4]+'.png'; bpy.ops.render.render(write_still=True)
    for o in n: bpy.data.objects.remove(o)
