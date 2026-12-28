# Ucieczka, ostrość z powietrza: sama jasność szczegółu ze zdjęć lotniczych, podzielona przez to, co widać na zwykłej teksturze (128 = bez zmian).
# szczegol-*.webp: kafle 512 px co 0,27 m wzdłuż drogi i agrafek (8 na arkusz). dal.webp: zbocza dookoła co 2 m. Barwę nadal daje ucieczka-blisko i ucieczka-szeroko.
import os, sys, json, glob, math, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); os.environ['TRASA'] = 'ucieczka'; import bz, ch; from droga import K
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt, binary_dilation
B = os.path.expanduser('~/zjazd/build/'); CEL = os.environ.get('CEL', B+'gra/t/'); T = np.load(B+K['teren']+'/teren.npz'); x0, z0, dx, x2, z2, d2 = T['org'][:6]; H, e, R = T['H'], T['e'], T['R']
lin = lambda v: np.where(v <= .04045, v/12.92, ((v+.055)/1.055)**2.4); W = np.array([.3, .6, .1])
def jasnosc(X, Z): # zdjęcie 20 cm: Bolzano na zjeździe, swisstopo na podjeździe, ten sam szew co w barwie
    a = lin(np.nan_to_num(bz.orto(X, Z), nan=-1)/255.)@W; b = lin(np.nan_to_num(ch.orto(X, Z), nan=-1)/255.)@W; w = map_coordinates(T['wS'], [(Z-z0)/dx, (X-x0)/dx], order=1, mode='nearest'); return a, b, w
def stosunek(L, ok, s): # szczegół jaśniejszy lub ciemniejszy od otoczenia; poza zdjęciem 1
    w = np.maximum(gaussian_filter(ok.astype(np.float32), s), 1e-3); lo = gaussian_filter(np.where(ok, L, 0).astype(np.float32), s)/w; return np.where(ok, (L+.012)/(lo+.012), 1.)
N, BR, M = 512, 8, .27; BOK = (N-2*BR)*M; nx, nz = math.ceil((H.shape[1]-1)*dx/BOK), math.ceil((H.shape[0]-1)*dx/BOK); blisko = np.zeros((nz, nx), bool)
for x, z in R[::4][:, [0, 2]]:
    for a in (-55, 0, 55):
        for b in (-55, 0, 55):
            i, j = int((z+a-z0)//BOK), int((x+b-x0)//BOK)
            if 0 <= i < nz and 0 <= j < nx: blisko[i, j] = True
L_ = [(i, j) for i in range(nz) for j in range(nx) if blisko[i, j]]; print('kafli', len(L_), 'z', nx*nz, 'po %.0f m' % BOK)
for f in glob.glob(CEL+'szczegol-*.webp'): os.remove(f)
NA = 8; SIG = 1.5; suma = 0; spis = [-1]*(nx*nz)
for a in range(0, len(L_), NA):
    ark = np.full((2*N, 4*N), 128, np.uint8)
    for k, (i, j) in enumerate(L_[a:a+NA]):
        P = 32; g = (np.arange(-P, N+P)+.5-BR)*M; X, Z = np.meshgrid(x0+j*BOK+g, z0+i*BOK+g); A, C, w = jasnosc(X, Z); D = np.ones_like(A); da, dc = [stosunek(q, q > 0, SIG/M)**1.2*stosunek(q, q > 0, .40/M)**.9 for q in (A, C)]
        w = np.where(A <= 0, 0, np.where(C <= 0, 1, w)); D = da*w+dc*(1-w); ee = map_coordinates(e, [(Z-z0)/dx, (X-x0)/dx], order=1, mode='nearest'); D = 1+(D-1)*np.clip((ee-.8)/1.6, 0, 1) # pod asfaltem i poboczem nic
        ark[k//4*N:k//4*N+N, k % 4*N:k % 4*N+N] = np.clip(np.sqrt(np.clip(D, 0, 4))*128, 0, 255)[P:-P, P:-P].round().astype(np.uint8); spis[i*nx+j] = a+k
    f = CEL+'szczegol-%d.webp' % (a//NA); Image.fromarray(ark).save(f, quality=int(os.environ.get('Q', 42)), method=6); suma += os.path.getsize(f); ch.pusc() if a % 32 == 0 else None
print('arkusze', math.ceil(len(L_)/NA), suma//1024, 'KB')
# zbocza dookoła: Bolzano co 1 m, po stronie szwajcarskiej i włoskiej na zachodzie swisstopo co 2 m
XD, ZD, SD, WD, KD = -3000., -2200., 6400., 4800., 2.; X, Z = np.meshgrid(XD+(np.arange(int(SD/KD))+.5)*KD, ZD+(np.arange(int(WD/KD))+.5)*KD); E, NN = bz.en(X, Z); L = np.zeros(X.shape, np.float32)
for f in glob.glob(bz.D+'sred-*.jpg'):
    a, b = map(int, f[:-4].split('-')[1:]); m = (E >= a+2) & (E < a+1998) & (NN >= b+2) & (NN < b+1998); I = np.asarray(Image.open(f).convert('RGB')); g = np.where(I.min(2) >= 252, -1, gaussian_filter((lin(I/255.)@W).astype(np.float32), .8)); L[m] = map_coordinates(g, [b+2000-NN[m]-.5, E[m]-a-.5], order=1)
zle = binary_dilation(L <= 0, iterations=3); s = stosunek(L, ~zle, 8/KD); c = np.nan_to_num(ch.orto(X, Z, ch._F2), nan=-1); c = np.where(c[..., 0] < 0, -1, lin(np.maximum(c, 0)/255.)@W); s = np.where(zle, stosunek(c, c > 0, 8/KD), s)
im = np.clip(np.sqrt(np.clip(s, 0, 4))*128, 0, 255).round().astype(np.uint8); Image.fromarray(im).save(CEL+'dal.webp', quality=50, method=6); print('dal', im.shape, os.path.getsize(CEL+'dal.webp')//1024, 'KB', 'poza zdjęciem %.0f%%' % ((zle & (c < 0)).mean()*100))
json.dump(dict(szczegol=dict(x=float(x0), z=float(z0), bok=BOK, nx=nx, nz=nz, n=N, brzeg=BR, ile=len(L_), spis=spis), dal=[XD, ZD, SD, WD]), open(B+K['teren']+'/szczegol.json', 'w'))
