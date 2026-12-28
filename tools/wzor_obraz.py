#!/usr/bin/env python3
"""Mierzy ujęcia w filmie wzorcowym (dane/wzor/obraz/*.mp4, tylko do oglądania i mierzenia).
  python3 tools/wzor_obraz.py ujecia FILM.mp4 [...]   cięcia, długości, arkusz build/wzor-ujecia-N.jpg (podpis: nr, początek, długość)
  python3 tools/wzor_obraz.py ruch FILM.mp4 od do      drżenie w % wysokości kadru i panorama w szerokościach kadru na sekundę
Trzeba: ffmpeg, numpy, Pillow (.venv). Cięcie = skok histogramu barw w trzech częściach kadru, więc szybka panorama bywa policzona jako cięcie."""
import subprocess, sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
KAT = Path(__file__).resolve().parent.parent

def klatki(plik, w, h, fps, od=None, do=None):
    cz = [] if od is None else ['-ss', str(od), '-t', str(do - od)]
    p = subprocess.Popen(['nice', 'ffmpeg', '-v', 'error', '-threads', '2', *cz, '-i', plik, '-vf', f'fps={fps},scale={w}:{h}', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    while len(b := p.stdout.read(w * h * 3)) == w * h * 3: yield np.frombuffer(b, np.uint8).reshape(h, w, 3)

def ujecia(plik, nr):
    T = np.array(list(klatki(plik, 160, 90, 5))); q = T[:, 13:76].astype(np.int32) >> 5; k = q[..., 0] * 64 + q[..., 1] * 8 + q[..., 2]; n = len(T)  # bez pasków grafiki
    H = np.array([[np.bincount(k[i, :, a:b].ravel(), minlength=512) / ((b - a) * 63) for a, b in ((0, 53), (53, 107), (107, 160))] for i in range(n)]); r = lambda a, b: np.abs(a - b).sum(1).mean() / 2
    D, S = np.zeros(n), np.zeros(n)
    for t in range(3, n - 3): D[t] = r((H[t-3] + H[t-2]) / 2, (H[t+1] + H[t+2]) / 2); S[t] = D[t] - 1.05 * max(r(H[t-3], H[t-2]), r(H[t+1], H[t+2]))
    C = [0]
    for t in range(3, n - 3):
        if S[t] >= S[max(0, t-4):t+5].max() and S[t] > .17 and D[t] > .36 and t - C[-1] >= 5: C.append(t)
    C.append(n); d = np.diff(C) / 5; m = len(d); print(f'{Path(plik).name}: ujęć {m}, średnio {d.mean():.1f} s, mediana {np.median(d):.1f} s, kwantyle 10/25/75/90% {np.round(np.quantile(d, [.1, .25, .75, .9]), 1)}')
    im = Image.new('RGB', (12 * 160, -(-m // 12) * 104)); g = ImageDraw.Draw(im)
    for i in range(m): x, y = i % 12 * 160, i // 12 * 104; im.paste(Image.fromarray(T[(C[i] + C[i+1]) // 2]), (x, y + 14)); g.text((x + 2, y + 1), f'{i} {C[i] / 5:.0f}s dl {d[i]:.1f}', fill=(255, 255, 0))
    im.save(KAT / f'build/wzor-ujecia-{nr}.jpg', quality=86)

def ruch(plik, od, do):  # korelacja fazowa kolejnych klatek; powolny ruch to panorama, reszta to drżenie
    W, H, okno = 256, 96, None; pf = None; X = []
    for a in klatki(plik, W, 144, 25, od, do):
        g = a[26:26 + H].astype(np.float32).mean(2); okno = np.outer(np.hanning(H), np.hanning(W)) if okno is None else okno; f = np.fft.rfft2((g - g.mean()) * okno)
        if pf is not None:
            c = f * np.conj(pf); k = np.fft.irfft2(c / (np.abs(c) + 1e-6), s=g.shape); y, x = divmod(int(k.argmax()), W); s = lambda m, l, z: 0 if abs(m - 2 * l + z) < 1e-9 else float(np.clip(.5 * (m - z) / (m - 2 * l + z), -.5, .5)); X.append(((x if x < W / 2 else x - W) + s(k[y, x-1], k[y, x], k[y, (x+1) % W]), (y if y < H / 2 else y - H) + s(k[y-1, x], k[y, x], k[(y+1) % H, x])))
        pf = f
    X = np.array(X); G = np.stack([np.convolve(X[:, i], np.ones(11) / 11, 'same') for i in (0, 1)], 1); R = (X - G)[8:-8]
    print(f'drżenie x {np.sqrt((R[:, 0] ** 2).mean()) / 1.44:.2f}%  y {np.sqrt((R[:, 1] ** 2).mean()) / 1.44:.2f}% wysokości kadru, panorama {np.abs(G[:, 0]).mean() * 25 / W:.2f} szer./s, pion {np.abs(G[:, 1]).mean() * 25 / 144:.2f} wys./s')

if len(sys.argv) < 3: sys.exit(__doc__)
if sys.argv[1] == 'ruch': ruch(sys.argv[2], float(sys.argv[3]), float(sys.argv[4]))
else: [ujecia(p, i) for i, p in enumerate(sys.argv[2:])]
