# Tekstury -> webp (Pillow, bo ffmpeg tutaj nie ma kodera webp)
import os, sys, glob; from PIL import Image; from concurrent.futures import ThreadPoolExecutor
Image.MAX_IMAGE_PIXELS = None; D = os.path.expanduser('~/zjazd/'); O = D+'build/gra/t/'; os.makedirs(O, exist_ok=True)
def t(f):
    im = Image.open(f).convert('RGB'); im = im.resize((1024, 1024), Image.LANCZOS) if im.width != 1024 else im; n = os.path.basename(f)[:-4]; im.save(O+n+'.webp', quality=88 if 'nor' in n else 80, method=4); return n, os.path.getsize(O+n+'.webp')//1024
def niebo():
    im = Image.open(D+'dane/poly/niebo/niebo_8k.jpg').convert('RGB').resize((4096, 2048), Image.LANCZOS).crop((0, 0, 4096, 1100)); im.save(O+'niebo.webp', quality=84, method=4); return 'niebo', os.path.getsize(O+'niebo.webp')//1024
with ThreadPoolExecutor(4) as e: a = e.submit(niebo); print(*e.map(t, glob.glob(D+'dane/poly/tex/*_Diffuse.jpg')+glob.glob(D+'dane/poly/tex/*_nor_gl.jpg')), a.result(), sep='\n')
# mur na Stelvio: castle_wall_slates zszarzony, bo prawdziwy jest z szarego łupka
import numpy as np
v = np.asarray(Image.open(D+'dane/poly/tex/castle_wall_slates_Diffuse.jpg').convert('RGB'))/255.; a = np.where(v <= .04045, v/12.92, ((v+.055)/1.055)**2.4); g = a*.38+(a@np.array([.3, .6, .1]))[..., None]*np.array([1., .99, .97])*.62
Image.fromarray((np.clip(1.055*np.clip(g, 1e-6, None)**(1/2.4)-.055, 0, 1)*255).astype(np.uint8)).save(O+'mur_stelvio_Diffuse.webp', quality=80, method=6); Image.open(D+'dane/poly/tex/castle_wall_slates_nor_gl.jpg').convert('RGB').save(O+'mur_stelvio_nor_gl.webp', quality=88, method=6)
