# PNG z tools/drzewa.py → build/gra/t/drzewa.webp: pod przezroczystym leży kolor sąsiednich liści, żeby z daleka nie robiły się ciemne obwódki.
import sys, os, numpy as np; from PIL import Image
im = np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(np.float32) / 255; a = im[..., 3:]; k = (im[..., :3] ** 2.2) * a; w = a.copy(); poz = [(k, w)]
def pol(x): h, s = x.shape[0] // 2 * 2, x.shape[1] // 2 * 2; x = x[:h, :s]; return (x[::2, ::2] + x[1::2, ::2] + x[::2, 1::2] + x[1::2, 1::2]) / 4
def dwa(x, k): x = np.repeat(np.repeat(x, 2, 0), 2, 1); return np.pad(x, ((0, k.shape[0] - x.shape[0]), (0, k.shape[1] - x.shape[1]), (0, 0)), 'edge')
while min(poz[-1][0].shape[:2]) > 4: poz.append((pol(poz[-1][0]), pol(poz[-1][1])))
K = poz[-1][0] / (poz[-1][1] + 1e-6)
for k0, w0 in poz[-2::-1]: K = dwa(K, k0); K = np.where(w0 > .02, k0 / (w0 + 1e-6), K)
o = np.dstack([np.clip(K, 0, 1) ** (1 / 2.2), a]); O = Image.fromarray((o * 255 + .5).astype(np.uint8), 'RGBA'); O.save(sys.argv[2], quality=int(sys.argv[3]) if len(sys.argv) > 3 else 78, alpha_quality=80, method=6, exact=True); print(O.size, os.path.getsize(sys.argv[2]) // 1024, 'KB')
